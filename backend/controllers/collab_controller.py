"""ผู้ร่วมโปรเจกต์ + ลิงก์แชร์ + สถานะว่าใครกำลังทำอะไร"""
from __future__ import annotations

import datetime
import json
import re
import secrets
from typing import Optional

from fastapi import HTTPException
from sqlalchemy.orm import Session

from models import Project, ProjectMember, ProjectPresence, User

PRESENCE_TTL_SECONDS = 45
ACTIVITY_LABELS = {
    "viewing": "ดูโปรเจกต์",
    "chatting": "คุยแชท",
    "files": "ดูไฟล์",
    "editing": "กำลังกรอกเอกสาร",
}
_HAS_THAI = re.compile(r"[\u0E00-\u0E7F]")


def _user_label(user: User) -> str:
    """
    โชว์ชื่อไทยเป็นหลัก — ถ้า full_name ในฐานยังเป็นอังกฤษ
    ให้ลองดึงชื่อไทยจากทะเบียนผู้เชี่ยวชาญ มรอ. (ค้นได้ทั้งชื่อไทยและ en_name)
    """
    name = (user.full_name or "").strip()
    if name and _HAS_THAI.search(name):
        return name

    lookup_keys = []
    if name:
        lookup_keys.append(name)
    # ชื่ออังกฤษจากอีเมล เช่น phipbat.phetbaen → ลองค้นทะเบียน
    email = (user.email or "").strip()
    if email and "@" in email:
        local = email.split("@", 1)[0].replace(".", " ").replace("_", " ").strip()
        if local and local.lower() not in {k.lower() for k in lookup_keys}:
            lookup_keys.append(local)

    for key in lookup_keys:
        try:
            from skills.directory import lookup_by_name

            result = lookup_by_name(key)
            if not result.get("found"):
                continue
            thai = (
                (result.get("portfolio") or {}).get("profile") or {}
            ).get("full_name") or ""
            thai = str(thai).strip()
            if thai and _HAS_THAI.search(thai):
                return thai
        except Exception:
            continue

    return name or (user.username or f"ผู้ใช้ {user.id}").strip()


def is_project_owner(project: Project, user_id: int) -> bool:
    return project.user_id == user_id


def is_project_member(db: Session, project_id: int, user_id: int) -> bool:
    return (
        db.query(ProjectMember.id)
        .filter(ProjectMember.project_id == project_id, ProjectMember.user_id == user_id)
        .first()
        is not None
    )


def get_accessible_project(project_id: int, user_id: int, db: Session) -> Project:
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="ไม่พบโปรเจกต์")
    if is_project_owner(project, user_id) or is_project_member(db, project_id, user_id):
        return project
    raise HTTPException(status_code=403, detail="คุณไม่ใช่สมาชิกของโปรเจกต์นี้")


def accessible_project_ids(db: Session, user_id: int) -> list[int]:
    owned = [row[0] for row in db.query(Project.id).filter(Project.user_id == user_id).all()]
    shared = [
        row[0]
        for row in db.query(ProjectMember.project_id).filter(ProjectMember.user_id == user_id).all()
    ]
    return sorted(set(owned + shared))


def list_accessible_projects(db: Session, user_id: int) -> list[dict]:
    ids = accessible_project_ids(db, user_id)
    if not ids:
        return []
    projects = (
        db.query(Project)
        .filter(Project.id.in_(ids))
        .order_by(Project.created_at.asc())
        .all()
    )
    return [_project_payload(project, user_id, db) for project in projects]


def _project_payload(project: Project, user_id: int, db: Session) -> dict:
    return {
        "id": project.id,
        "name": project.name,
        "created_at": project.created_at,
        "is_owner": is_project_owner(project, user_id),
        "role": "owner" if is_project_owner(project, user_id) else "collaborator",
        "share_token": project.share_token if is_project_owner(project, user_id) else None,
        "member_count": 1
        + db.query(ProjectMember)
        .filter(ProjectMember.project_id == project.id)
        .count(),
    }


def ensure_share_token(project: Project, db: Session) -> str:
    if project.share_token:
        return project.share_token
    for _ in range(8):
        token = secrets.token_urlsafe(12)
        exists = db.query(Project.id).filter(Project.share_token == token).first()
        if not exists:
            project.share_token = token
            db.commit()
            db.refresh(project)
            return token
    raise HTTPException(status_code=500, detail="สร้างลิงก์แชร์ไม่สำเร็จ")


def get_project_summary(project_id: int, user_id: int, db: Session) -> dict:
    """เปิดลิงก์โปรเจกต์ — ได้เฉพาะหัวหน้าหรือผู้ที่ถูกแอดเข้ากลุ่มแล้ว"""
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="ไม่พบโปรเจกต์นี้")
    if not (is_project_owner(project, user_id) or is_project_member(db, project_id, user_id)):
        raise HTTPException(
            status_code=403,
            detail="โปรเจกต์นี้เป็นกลุ่มเฉพาะผู้ที่ถูกเชิญเท่านั้น — ให้หัวหน้าโครงการแอดบัญชีคุณเข้ามาก่อน",
        )
    return _project_payload(project, user_id, db)


def get_share_link(project_id: int, user_id: int, db: Session) -> dict:
    project = get_accessible_project(project_id, user_id, db)
    if not is_project_owner(project, user_id):
        raise HTTPException(status_code=403, detail="มีแค่เจ้าของโปรเจกต์ที่สร้างลิงก์แชร์ได้")
    token = ensure_share_token(project, db)
    return {
        "project_id": project.id,
        "project_name": project.name,
        "share_token": token,
        "path": f"/projects/join/{token}",
    }


def regenerate_share_link(project_id: int, user_id: int, db: Session) -> dict:
    project = get_accessible_project(project_id, user_id, db)
    if not is_project_owner(project, user_id):
        raise HTTPException(status_code=403, detail="มีแค่เจ้าของโปรเจกต์ที่สร้างลิงก์แชร์ได้")
    project.share_token = None
    db.commit()
    return get_share_link(project_id, user_id, db)


def join_project_by_token(token: str, user_id: int, db: Session) -> dict:
    token = (token or "").strip()
    if not token:
        raise HTTPException(status_code=422, detail="ต้องระบุโทเคนเชิญ")
    project = db.query(Project).filter(Project.share_token == token).first()
    if not project:
        raise HTTPException(status_code=404, detail="ลิงก์เชิญไม่ถูกต้องหรือหมดอายุแล้ว")

    if is_project_owner(project, user_id):
        return {
            "project_id": project.id,
            "project_name": project.name,
            "role": "owner",
            "already_member": True,
        }

    existing = (
        db.query(ProjectMember)
        .filter(ProjectMember.project_id == project.id, ProjectMember.user_id == user_id)
        .first()
    )
    if existing:
        return {
            "project_id": project.id,
            "project_name": project.name,
            "role": existing.role,
            "already_member": True,
        }

    member = ProjectMember(project_id=project.id, user_id=user_id, role="collaborator")
    db.add(member)
    db.commit()
    return {
        "project_id": project.id,
        "project_name": project.name,
        "role": "collaborator",
        "already_member": False,
    }


def list_members(project_id: int, user_id: int, db: Session) -> list[dict]:
    project = get_accessible_project(project_id, user_id, db)
    rows = []
    if project.user_id:
        owner = db.query(User).filter(User.id == project.user_id).first()
        if owner:
            rows.append(
                {
                    "user_id": owner.id,
                    "name": _user_label(owner),
                    "email": owner.email,
                    "role": "owner",
                    "joined_at": project.created_at,
                }
            )
    members = (
        db.query(ProjectMember, User)
        .join(User, User.id == ProjectMember.user_id)
        .filter(ProjectMember.project_id == project_id)
        .order_by(ProjectMember.joined_at.asc())
        .all()
    )
    for member, user in members:
        rows.append(
            {
                "user_id": user.id,
                "name": _user_label(user),
                "email": user.email,
                "role": member.role,
                "joined_at": member.joined_at,
            }
        )
    return rows


def remove_member(project_id: int, member_user_id: int, user_id: int, db: Session) -> dict:
    project = get_accessible_project(project_id, user_id, db)
    if not is_project_owner(project, user_id):
        raise HTTPException(status_code=403, detail="มีแค่เจ้าของโปรเจกต์ที่ลบผู้ร่วมได้")
    if member_user_id == project.user_id:
        raise HTTPException(status_code=400, detail="ลบเจ้าของโปรเจกต์ไม่ได้")
    deleted = (
        db.query(ProjectMember)
        .filter(ProjectMember.project_id == project_id, ProjectMember.user_id == member_user_id)
        .delete(synchronize_session=False)
    )
    db.query(ProjectPresence).filter(
        ProjectPresence.project_id == project_id, ProjectPresence.user_id == member_user_id
    ).delete(synchronize_session=False)
    db.commit()
    if not deleted:
        raise HTTPException(status_code=404, detail="ไม่พบผู้ร่วมคนนี้")
    return {"message": "ลบผู้ร่วมแล้ว"}


def _user_brief(user: User, *, already_member: bool = False) -> dict:
    return {
        "id": user.id,
        "username": user.username,
        "full_name": (user.full_name or "").strip() or None,
        "email": (user.email or "").strip() or None,
        "name": _user_label(user),
        "already_member": already_member,
    }


def search_users_for_invite(
    project_id: int,
    user_id: int,
    db: Session,
    q: str = "",
    limit: int = 20,
) -> list[dict]:
    """
    หัวหน้าโครงการค้นหาบัญชีที่สมัครในระบบแล้วเท่านั้น (ชื่อ / username / อีเมล)
    ไม่รวมคนภายนอกที่ยังไม่มีรหัสเข้าใช้งาน
    """
    project = get_accessible_project(project_id, user_id, db)
    if not is_project_owner(project, user_id):
        raise HTTPException(status_code=403, detail="มีแค่หัวหน้าโครงการที่เชิญผู้ร่วมได้")

    query = (q or "").strip()
    if len(query) < 1:
        return []

    member_ids = {
        row[0]
        for row in db.query(ProjectMember.user_id)
        .filter(ProjectMember.project_id == project_id)
        .all()
    }
    if project.user_id:
        member_ids.add(project.user_id)

    like = f"%{query}%"
    rows = (
        db.query(User)
        .filter(
            (User.full_name.like(like))
            | (User.username.like(like))
            | (User.email.like(like))
        )
        .order_by(User.full_name.asc(), User.username.asc())
        .limit(max(1, min(limit, 50)))
        .all()
    )
    return [
        _user_brief(user, already_member=user.id in member_ids)
        for user in rows
        if user.id != user_id  # ไม่โชว์ตัวหัวหน้าเองในรายการเชิญ
    ]


def add_members(
    project_id: int,
    member_user_ids: list[int],
    user_id: int,
    db: Session,
) -> dict:
    """หัวหน้าโครงการติ๊กเลือกบัญชีในระบบแล้วเพิ่มเป็นผู้ร่วม"""
    project = get_accessible_project(project_id, user_id, db)
    if not is_project_owner(project, user_id):
        raise HTTPException(status_code=403, detail="มีแค่หัวหน้าโครงการที่เชิญผู้ร่วมได้")

    ids = sorted({int(uid) for uid in (member_user_ids or []) if uid})
    if not ids:
        raise HTTPException(status_code=422, detail="ต้องเลือกอย่างน้อย 1 คน")

    existing = {
        row[0]
        for row in db.query(ProjectMember.user_id)
        .filter(ProjectMember.project_id == project_id)
        .all()
    }
    added = []
    skipped = []
    for uid in ids:
        if uid == project.user_id:
            skipped.append({"user_id": uid, "reason": "เป็นหัวหน้าโครงการอยู่แล้ว"})
            continue
        if uid in existing:
            skipped.append({"user_id": uid, "reason": "เป็นผู้ร่วมอยู่แล้ว"})
            continue
        target = db.query(User).filter(User.id == uid).first()
        if not target:
            skipped.append({"user_id": uid, "reason": "ไม่พบบัญชีในระบบ"})
            continue
        db.add(ProjectMember(project_id=project.id, user_id=uid, role="collaborator"))
        added.append(_user_brief(target, already_member=True))

    if added:
        db.commit()
    return {
        "added": added,
        "skipped": skipped,
        "member_count": 1
        + db.query(ProjectMember).filter(ProjectMember.project_id == project_id).count(),
    }


def _pack_presence_detail(
    detail: Optional[str] = None,
    filename: Optional[str] = None,
    topic: Optional[str] = None,
    field_id: Optional[str] = None,
) -> Optional[str]:
    """เก็บสถานะเอกสารเป็น JSON ในคอลัมน์ detail — ไม่ต้อง migrate คอลัมน์ใหม่"""
    plain = (detail or "").strip()
    file_name = (filename or "").strip()
    topic_name = (topic or "").strip()
    field = (field_id or "").strip()
    if not (file_name or topic_name or field):
        return plain[:255] or None
    payload = {"v": 1}
    if plain:
        payload["d"] = plain[:100]
    if file_name:
        payload["f"] = file_name[-80:]
    if topic_name:
        payload["t"] = topic_name[:100]
    if field:
        payload["i"] = field[:40]
    packed = json.dumps(payload, ensure_ascii=False)
    return packed[:255]


def _unpack_presence_detail(raw: Optional[str]) -> dict:
    text = (raw or "").strip()
    if text.startswith("{"):
        try:
            data = json.loads(text)
            if isinstance(data, dict) and data.get("v") == 1:
                return {
                    "detail": (data.get("d") or data.get("t") or "").strip() or None,
                    "filename": (data.get("f") or "").strip() or None,
                    "topic": (data.get("t") or "").strip() or None,
                    "field_id": (data.get("i") or "").strip() or None,
                }
        except Exception:
            pass
    return {"detail": text or None, "filename": None, "topic": None, "field_id": None}


def upsert_presence(
    project_id: int,
    user_id: int,
    db: Session,
    activity: str = "viewing",
    detail: Optional[str] = None,
    filename: Optional[str] = None,
    topic: Optional[str] = None,
    field_id: Optional[str] = None,
) -> dict:
    get_accessible_project(project_id, user_id, db)
    activity = (activity or "viewing").strip().lower()
    if activity not in ACTIVITY_LABELS:
        activity = "viewing"
    packed = _pack_presence_detail(detail, filename, topic, field_id)
    now = datetime.datetime.utcnow()
    row = (
        db.query(ProjectPresence)
        .filter(ProjectPresence.project_id == project_id, ProjectPresence.user_id == user_id)
        .first()
    )
    if row:
        row.activity = activity
        row.detail = packed
        row.last_seen = now
    else:
        row = ProjectPresence(
            project_id=project_id,
            user_id=user_id,
            activity=activity,
            detail=packed,
            last_seen=now,
        )
        db.add(row)
    db.commit()
    return {"ok": True, "activity": activity, "detail": packed}


def list_presence(project_id: int, user_id: int, db: Session) -> list[dict]:
    get_accessible_project(project_id, user_id, db)
    cutoff = datetime.datetime.utcnow() - datetime.timedelta(seconds=PRESENCE_TTL_SECONDS)
    rows = (
        db.query(ProjectPresence, User)
        .join(User, User.id == ProjectPresence.user_id)
        .filter(ProjectPresence.project_id == project_id, ProjectPresence.last_seen >= cutoff)
        .order_by(ProjectPresence.last_seen.desc())
        .all()
    )
    out = []
    for presence, user in rows:
        meta = _unpack_presence_detail(presence.detail)
        detail = meta.get("detail")
        topic = meta.get("topic")
        filename = meta.get("filename")
        field_id = meta.get("field_id")
        base = ACTIVITY_LABELS.get(presence.activity, "กำลังใช้งาน")
        # หัวข้อฟอร์มสำคัญที่สุด — บอกกลุ่มว่าอยู่ข้อไหน
        if topic:
            label = f"กำลังกรอกข้อ «{topic}»"
        elif presence.activity == "chatting":
            # ชื่อห้องแชทมักเป็นชื่อไฟล์ยาว — ไม่โชว์เป็น «คุย แบบฟอร์ม…»
            chat_name = (detail or "").strip()
            if chat_name and len(chat_name) <= 28 and "แบบฟอร์ม" not in chat_name and not chat_name.lower().endswith(".docx"):
                label = f"กำลังคุยแชท «{chat_name}»"
            else:
                label = "กำลังคุยในแชท"
        elif presence.activity in {"editing", "files"} and filename:
            label = f"กำลังดูเอกสาร «{filename.split('/')[-1]}»"
        elif detail:
            label = detail
        else:
            label = base
        out.append(
            {
                "user_id": user.id,
                "name": _user_label(user),
                "activity": presence.activity,
                "detail": detail,
                "filename": filename,
                "topic": topic,
                "field_id": field_id,
                "label": label,
                "is_self": user.id == user_id,
                "last_seen": presence.last_seen,
            }
        )
    return out
