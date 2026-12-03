from sqlalchemy.orm import Session
from fastapi import HTTPException, UploadFile
from models import ChatLog, Project, ProjectDocument, ProjectFolder, ChatSession, User
from controllers import collab_controller
from schemas import ChatMessage
import datetime
import hashlib
import io
import os
import re
import json
import shutil
import subprocess
import sys
import threading
from pypdf import PdfReader
from docx import Document
from typing import Optional, List
from sqlalchemy import func

from docx_tools import (
    build_search_pattern,
    extract_document_text,
    iter_all_paragraphs,
    replace_in_paragraph,
)

from dotenv import load_dotenv
import httpx

load_dotenv()

FILE_UPLOAD_PREFIX = "[อัปโหลดไฟล์: "
LEGACY_FILE_UPLOAD_PREFIX = "\U0001F4C4 [อัปโหลดไฟล์: "
FILE_UPLOAD_SUFFIX = "]"
SESSION_TITLE_MAX_LENGTH = 48

# ชื่อห้องแชทก่อนที่ระบบจะตั้งชื่อให้จากข้อความแรก
# ห้องที่สร้างไว้ก่อนหน้านี้ชื่อ "New Chat" จึงต้องรับทั้งสองแบบเวลาเช็คว่ายังไม่ได้ตั้งชื่อ
DEFAULT_SESSION_NAME = "แชทใหม่"
UNNAMED_SESSION_NAMES = (DEFAULT_SESSION_NAME, "New Chat")

def extract_uploaded_filename(message: str) -> Optional[str]:
    prefix = None
    if message.startswith(FILE_UPLOAD_PREFIX):
        prefix = FILE_UPLOAD_PREFIX
    elif message.startswith(LEGACY_FILE_UPLOAD_PREFIX):
        prefix = LEGACY_FILE_UPLOAD_PREFIX

    if not prefix or not message.endswith(FILE_UPLOAD_SUFFIX):
        return None

    return message[len(prefix):-len(FILE_UPLOAD_SUFFIX)].strip()

def build_session_title(message: str) -> str:
    uploaded_filename = extract_uploaded_filename(message)
    if uploaded_filename:
        name, _ = os.path.splitext(uploaded_filename)
        return name[:SESSION_TITLE_MAX_LENGTH].strip() or uploaded_filename[:SESSION_TITLE_MAX_LENGTH]

    title = re.sub(r"\s+", " ", message).strip()
    title = re.sub(r"^[#>*\-\s]+", "", title)
    title = re.sub(r"^[\"'`]+|[\"'`]+$", "", title)
    title = re.sub(
        r"^(please|pls|can you|could you|help me|tell me|explain|summarize|write|create|make)\s+",
        "",
        title,
        flags=re.IGNORECASE,
    ).strip()

    sentence_match = re.search(r"(.+?[.!?])\s+", title)
    if sentence_match:
        title = sentence_match.group(1)

    title = title.strip(" \t\r\n.!?,;:-")
    if not title:
        return DEFAULT_SESSION_NAME

    if len(title) > SESSION_TITLE_MAX_LENGTH:
        return title[:SESSION_TITLE_MAX_LENGTH].rstrip() + "..."
    return title

def rename_new_chat_session(session: Optional[ChatSession], message: str, db: Session):
    if session and session.name in UNNAMED_SESSION_NAMES:
        session.name = build_session_title(message)
        db.commit()
        db.refresh(session)
    return session

def rename_new_chat_sessions_from_history(sessions: List[ChatSession], db: Session):
    changed = False
    for session in sessions:
        if session.name not in UNNAMED_SESSION_NAMES:
            continue

        first_user_log = (
            db.query(ChatLog)
            .filter(ChatLog.session_id == session.id, ChatLog.sender == "user")
            .order_by(ChatLog.created_at.asc())
            .first()
        )
        if first_user_log:
            session.name = build_session_title(first_user_log.message)
            changed = True

    if changed:
        db.commit()
        for session in sessions:
            db.refresh(session)

    return sessions

def get_owned_session(session_id: int, user_id: int, db: Session) -> ChatSession:
    """
    ดึงห้องแชทที่ผู้ใช้เข้าถึงได้ — เป็นเจ้าของห้อง หรือเป็นสมาชิกโปรเจกต์ของห้องนั้น
    """
    session = db.query(ChatSession).filter(ChatSession.id == session_id).first()
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")
    if session.user_id == user_id:
        return session
    if session.project_id is not None:
        try:
            get_accessible_project(session.project_id, user_id, db)
            return session
        except HTTPException:
            pass
    raise HTTPException(status_code=404, detail="Session not found")

def get_or_create_default_session(db: Session, user_id: int) -> ChatSession:
    session = (
        db.query(ChatSession)
        .filter(ChatSession.project_id == None, ChatSession.user_id == user_id)
        .first()
    )
    if not session:
        session = ChatSession(name=DEFAULT_SESSION_NAME, project_id=None, user_id=user_id)
        db.add(session)
        db.commit()
        db.refresh(session)
    return session

def list_projects(db: Session, user_id: int):
    """โปรเจกต์ที่เป็นเจ้าของ + ที่ถูกเชิญเป็นผู้ร่วม"""
    return collab_controller.list_accessible_projects(db, user_id)

def get_owned_project(project_id: int, user_id: int, db: Session) -> Project:
    """เฉพาะเจ้าของ — ใช้ตอนลบ/เปลี่ยนชื่อ/สร้างลิงก์แชร์"""
    project = (
        db.query(Project)
        .filter(Project.id == project_id, Project.user_id == user_id)
        .first()
    )
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project

def get_accessible_project(project_id: int, user_id: int, db: Session) -> Project:
    """เจ้าของหรือผู้ร่วม — ใช้ตอนเปิดโปรเจกต์/ไฟล์/ห้องแชท"""
    return collab_controller.get_accessible_project(project_id, user_id, db)

def create_project(name: str, db: Session, user_id: int):
    project = Project(name=name, user_id=user_id)
    db.add(project)
    db.commit()
    db.refresh(project)
    return collab_controller._project_payload(project, user_id, db)

def update_project(project_id: int, name: str, db: Session, user_id: int):
    project = get_owned_project(project_id, user_id, db)
    project.name = name
    db.commit()
    db.refresh(project)
    return collab_controller._project_payload(project, user_id, db)

def delete_project(project_id: int, db: Session, user_id: int):
    project = get_owned_project(project_id, user_id, db)
    db.delete(project)
    db.commit()
    return {"message": "Project deleted successfully"}


def _project_doc_payload(doc: ProjectDocument, uploader_name: Optional[str] = None) -> dict:
    folder_name = None
    if doc.folder_id and getattr(doc, "folder", None) is not None:
        folder_name = doc.folder.name
    return {
        "id": doc.id,
        "project_id": doc.project_id,
        "folder_id": doc.folder_id,
        "folder_name": folder_name,
        "filename": doc.filename,
        "char_count": doc.char_count or 0,
        "word_count": doc.word_count or 0,
        "preview": doc.preview or "",
        "file_url": f"/aimentor/uploads/{doc.filename}",
        "uploaded_by": doc.uploaded_by,
        "uploaded_by_name": uploader_name,
        "created_at": doc.created_at,
    }


def _folder_payload(folder: ProjectFolder, creator_name: Optional[str] = None, file_count: int = 0) -> dict:
    return {
        "id": folder.id,
        "project_id": folder.project_id,
        "name": folder.name,
        "parent_id": folder.parent_id,
        "created_by": folder.created_by,
        "created_by_name": creator_name,
        "file_count": file_count,
        "created_at": folder.created_at,
    }


def _get_project_folder(project_id: int, folder_id: Optional[int], db: Session) -> Optional[ProjectFolder]:
    if folder_id is None:
        return None
    folder = (
        db.query(ProjectFolder)
        .filter(ProjectFolder.id == folder_id, ProjectFolder.project_id == project_id)
        .first()
    )
    if not folder:
        raise HTTPException(status_code=404, detail="ไม่พบโฟลเดอร์ในโปรเจกต์นี้")
    return folder


def list_project_folders(project_id: int, db: Session, user_id: int):
    get_accessible_project(project_id, user_id, db)
    folders = (
        db.query(ProjectFolder)
        .filter(ProjectFolder.project_id == project_id)
        .order_by(ProjectFolder.created_at.asc())
        .all()
    )
    counts = (
        dict(
            db.query(ProjectDocument.folder_id, func.count(ProjectDocument.id))
            .filter(
                ProjectDocument.project_id == project_id,
                ProjectDocument.folder_id.isnot(None),
            )
            .group_by(ProjectDocument.folder_id)
            .all()
        )
        if folders
        else {}
    )
    out = []
    for folder in folders:
        creator_name = None
        if folder.created_by:
            creator = db.query(User).filter(User.id == folder.created_by).first()
            if creator:
                creator_name = collab_controller._user_label(creator)
        out.append(_folder_payload(folder, creator_name, int(counts.get(folder.id) or 0)))
    return out


def create_project_folder(
    project_id: int,
    name: str,
    db: Session,
    user_id: int,
    parent_id: Optional[int] = None,
):
    get_accessible_project(project_id, user_id, db)
    folder_name = (name or "").strip()
    if not folder_name:
        raise HTTPException(status_code=422, detail="ต้องระบุชื่อโฟลเดอร์")
    if len(folder_name) > 120:
        raise HTTPException(status_code=422, detail="ชื่อโฟลเดอร์ยาวเกินไป")
    if parent_id is not None:
        _get_project_folder(project_id, parent_id, db)

    existing = (
        db.query(ProjectFolder)
        .filter(
            ProjectFolder.project_id == project_id,
            ProjectFolder.parent_id == parent_id,
            ProjectFolder.name == folder_name,
        )
        .first()
    )
    if existing:
        raise HTTPException(status_code=409, detail="มีโฟลเดอร์ชื่อนี้อยู่แล้ว")

    folder = ProjectFolder(
        project_id=project_id,
        name=folder_name,
        parent_id=parent_id,
        created_by=user_id,
    )
    db.add(folder)
    db.commit()
    db.refresh(folder)
    creator = db.query(User).filter(User.id == user_id).first()
    creator_name = collab_controller._user_label(creator) if creator else None
    return _folder_payload(folder, creator_name, 0)


def rename_project_folder(project_id: int, folder_id: int, name: str, db: Session, user_id: int):
    get_accessible_project(project_id, user_id, db)
    folder = _get_project_folder(project_id, folder_id, db)
    folder_name = (name or "").strip()
    if not folder_name:
        raise HTTPException(status_code=422, detail="ต้องระบุชื่อโฟลเดอร์")
    clash = (
        db.query(ProjectFolder)
        .filter(
            ProjectFolder.project_id == project_id,
            ProjectFolder.parent_id == folder.parent_id,
            ProjectFolder.name == folder_name,
            ProjectFolder.id != folder_id,
        )
        .first()
    )
    if clash:
        raise HTTPException(status_code=409, detail="มีโฟลเดอร์ชื่อนี้อยู่แล้ว")
    folder.name = folder_name
    db.commit()
    db.refresh(folder)
    creator_name = None
    if folder.created_by:
        creator = db.query(User).filter(User.id == folder.created_by).first()
        if creator:
            creator_name = collab_controller._user_label(creator)
    count = (
        db.query(ProjectDocument)
        .filter(ProjectDocument.folder_id == folder.id)
        .count()
    )
    return _folder_payload(folder, creator_name, count)


def delete_project_folder(project_id: int, folder_id: int, db: Session, user_id: int):
    """ลบโฟลเดอร์ — ไฟล์ข้างในย้ายกลับรากโปรเจกต์ ไม่ลบไฟล์ทิ้ง"""
    get_accessible_project(project_id, user_id, db)
    folder = _get_project_folder(project_id, folder_id, db)
    (
        db.query(ProjectDocument)
        .filter(ProjectDocument.folder_id == folder.id)
        .update({ProjectDocument.folder_id: None}, synchronize_session=False)
    )
    (
        db.query(ProjectFolder)
        .filter(ProjectFolder.parent_id == folder.id)
        .update({ProjectFolder.parent_id: folder.parent_id}, synchronize_session=False)
    )
    db.delete(folder)
    db.commit()
    return {"message": "ลบโฟลเดอร์แล้ว — ไฟล์ถูกย้ายกลับรากโปรเจกต์"}


def move_project_document(
    project_id: int,
    filename: str,
    folder_id: Optional[int],
    db: Session,
    user_id: int,
):
    get_accessible_project(project_id, user_id, db)
    filename = safe_upload_filename(filename)
    doc = (
        db.query(ProjectDocument)
        .filter(ProjectDocument.project_id == project_id, ProjectDocument.filename == filename)
        .first()
    )
    if not doc:
        raise HTTPException(status_code=404, detail="ไม่พบไฟล์ในโปรเจกต์นี้")
    target = _get_project_folder(project_id, folder_id, db) if folder_id is not None else None
    doc.folder_id = target.id if target else None
    db.commit()
    db.refresh(doc)
    uploader_name = None
    if doc.uploaded_by:
        uploader = db.query(User).filter(User.id == doc.uploaded_by).first()
        if uploader:
            uploader_name = collab_controller._user_label(uploader)
    return _project_doc_payload(doc, uploader_name)


def list_project_documents(project_id: int, db: Session, user_id: int):
    get_accessible_project(project_id, user_id, db)
    docs = (
        db.query(ProjectDocument)
        .filter(ProjectDocument.project_id == project_id)
        .order_by(ProjectDocument.created_at.asc())
        .all()
    )
    uploader_ids = {doc.uploaded_by for doc in docs if doc.uploaded_by}
    names = {}
    if uploader_ids:
        for user in db.query(User).filter(User.id.in_(uploader_ids)).all():
            names[user.id] = collab_controller._user_label(user)
    # โหลดชื่อโฟลเดอร์แบบ batch
    folder_ids = {doc.folder_id for doc in docs if doc.folder_id}
    folders = {}
    if folder_ids:
        for folder in db.query(ProjectFolder).filter(ProjectFolder.id.in_(folder_ids)).all():
            folders[folder.id] = folder
    out = []
    for doc in docs:
        if doc.folder_id and doc.folder_id in folders:
            doc.folder = folders[doc.folder_id]
        out.append(_project_doc_payload(doc, names.get(doc.uploaded_by)))
    return out


def project_document_filenames(
    project_id: int,
    db: Session,
    folder_id: Optional[int] = None,
) -> List[str]:
    """รายชื่อไฟล์โปรเจกต์ — ถ้าระบุ folder_id จะเอาเฉพาะในโฟลเดอร์นั้น"""
    query = db.query(ProjectDocument.filename).filter(ProjectDocument.project_id == project_id)
    if folder_id is not None:
        query = query.filter(ProjectDocument.folder_id == folder_id)
    rows = query.order_by(ProjectDocument.created_at.asc()).all()
    return [row[0] for row in rows]


def project_document_sources(
    project_id: int,
    db: Session,
    folder_id: Optional[int] = None,
) -> List[dict]:
    """ไฟล์โปรเจกต์พร้อมชื่อโฟลเดอร์/ตัวอย่างข้อความ — ใช้ติดป้ายในบริบท AI"""
    query = db.query(ProjectDocument).filter(ProjectDocument.project_id == project_id)
    if folder_id is not None:
        query = query.filter(ProjectDocument.folder_id == folder_id)
    docs = query.order_by(ProjectDocument.created_at.asc()).all()
    folder_ids = {doc.folder_id for doc in docs if doc.folder_id}
    folders = {}
    if folder_ids:
        for folder in db.query(ProjectFolder).filter(ProjectFolder.id.in_(folder_ids)).all():
            folders[folder.id] = folder.name
    return [
        {
            "filename": doc.filename,
            "folder_id": doc.folder_id,
            "folder_name": folders.get(doc.folder_id) if doc.folder_id else None,
            "preview": (doc.preview or "").strip(),
            "char_count": doc.char_count or 0,
            "word_count": doc.word_count or 0,
        }
        for doc in docs
    ]


def _looks_like_file_inventory_question(message: str) -> bool:
    """ผู้ใช้ถามว่ามีไฟล์/โฟลเดอร์อะไร — ต้องตอบจากรายการจริง ห้ามบอกว่าไม่มี"""
    text = (message or "").strip().lower()
    if not text:
        return False
    keys = (
        "มีเอกสาร",
        "มีไฟล์",
        "เอกสารอะไร",
        "ไฟล์อะไร",
        "ในโฟลเดอร์",
        "อยู่ในนั้น",
        "รายการไฟล์",
        "list file",
        "what files",
        "โฟลเดอร์นี้",
    )
    return any(key in text for key in keys)


def _normalize_ai_mode(value: Optional[str]) -> str:
    raw = (value or "").strip().lower()
    if raw in {"docs", "documents", "document", "doc", "ตามเอกสาร", "เอกสาร"}:
        return "docs"
    return "general"


def _session_ai_mode(session: ChatSession, payload_mode: Optional[str] = None) -> str:
    """โหมดคิดของห้อง — ค่าจากคำขอมีน้ำหนักก่อน แล้วค่อยค่าที่บันทึกในเซสชัน"""
    if payload_mode:
        return _normalize_ai_mode(payload_mode)
    return _normalize_ai_mode(getattr(session, "ai_mode", None) or "general")


def set_session_ai_mode(
    session_id: int,
    ai_mode: str,
    db: Session,
    user_id: int,
) -> dict:
    """สลับโหมดคิดของห้อง: general | docs"""
    session = get_owned_session(session_id, user_id, db)
    mode = _normalize_ai_mode(ai_mode)
    session.ai_mode = mode
    db.commit()
    db.refresh(session)
    folder_name = getattr(session, "context_folder_name", None)
    if mode == "docs":
        scope = f"โฟลเดอร์ «{folder_name}»" if folder_name else "เอกสารที่อัปโหลด/เลือกในห้องนี้"
        message = (
            f"โหมด **ตามเอกสาร** แล้ว — AI จะคิดเฉพาะขอบเขต {scope}\n\n"
            "อัปโหลดไฟล์เข้าโฟลเดอร์ หรือพิมพ์ /folder เพื่อเลือกขอบเขต"
        )
    else:
        message = (
            "โหมด **ทั่วไป** แล้ว — AI หาข้อมูลภายนอกได้ตามปกติ\n\n"
            "ถ้ามีไฟล์อัปโหลดในห้อง/โฟลเดอร์ จะเอามาประกอบด้วย"
        )
    return {
        "ok": True,
        "session_id": session.id,
        "ai_mode": mode,
        "context_folder_id": session.context_folder_id,
        "context_folder_name": folder_name,
        "message": message,
    }


def set_session_context_folder(
    session_id: int,
    folder_id: Optional[int],
    db: Session,
    user_id: int,
) -> dict:
    """ผูกห้องแชทกับโฟลเดอร์โปรเจกต์ — folder_id=None ใช้ไฟล์โปรเจกต์ทั้งหมด"""
    session = get_owned_session(session_id, user_id, db)
    if session.project_id is None:
        raise HTTPException(status_code=400, detail="ผูกโฟลเดอร์ได้เฉพาะห้องแชทในโปรเจกต์")
    if folder_id is not None:
        folder = _get_project_folder(session.project_id, folder_id, db)
        session.context_folder_id = folder.id
        # เลือกโฟลเดอร์ชัดเจน = เข้าโหมดตามเอกสารอัตโนมัติ
        session.ai_mode = "docs"
        db.commit()
        db.refresh(session)
        return {
            "ok": True,
            "session_id": session.id,
            "context_folder_id": folder.id,
            "context_folder_name": folder.name,
            "ai_mode": "docs",
            "message": (
                f"โหมดตามเอกสาร — ห้องนี้ใช้โฟลเดอร์ «{folder.name}» เป็นขอบเขตแล้ว"
            ),
        }
    session.context_folder_id = None
    db.commit()
    db.refresh(session)
    return {
        "ok": True,
        "session_id": session.id,
        "context_folder_id": None,
        "context_folder_name": None,
        "ai_mode": _session_ai_mode(session),
        "message": "ห้องนี้ใช้ไฟล์โปรเจกต์ทั้งหมดแล้ว",
    }


def _handle_mode_command(session: ChatSession, user_message: str, db: Session, user_id: int) -> Optional[str]:
    """คำสั่ง /mode general|docs — สลับโหมดคิดของห้อง"""
    text = (user_message or "").strip()
    lowered = text.lower()
    if not (lowered == "/mode" or lowered.startswith("/mode ")):
        return None
    arg = text[5:].strip() if len(text) > 5 else ""
    if not arg or arg in {"?", "สถานะ", "status"}:
        mode = _session_ai_mode(session)
        label = "ตามเอกสาร" if mode == "docs" else "ทั่วไป"
        folder = getattr(session, "context_folder_name", None)
        scope = f"โฟลเดอร์ «{folder}»" if folder else "เอกสารในห้อง/โปรเจกต์"
        return (
            f"โหมดปัจจุบัน: **{label}** (`{mode}`)\n\n"
            "- `ทั่วไป` — หาข้อมูลภายนอกได้ และใช้ไฟล์ที่อัปโหลดประกอบถ้ามี\n"
            f"- `ตามเอกสาร` — คิดเฉพาะขอบเขต {scope}\n\n"
            "สลับด้วย `/mode general` หรือ `/mode docs` หรือปุ่มที่ช่องพิมพ์"
        )
    result = set_session_ai_mode(session.id, arg, db, user_id)
    return result["message"]


def _handle_folder_command(session: ChatSession, user_message: str, db: Session, user_id: int) -> Optional[str]:
    """
    คำสั่ง /folder — เลือกโฟลเดอร์โปรเจกต์ให้ห้องนี้ใช้เป็นบริบท
    คืนข้อความตอบของบอท ถ้าไม่ใช่คำสั่งนี้คืน None
    """
    text = (user_message or "").strip()
    lowered = text.lower()
    if not (lowered == "/folder" or lowered.startswith("/folder ")):
        return None
    if session.project_id is None:
        return (
            "คำสั่ง /folder ใช้ได้เฉพาะห้องแชทในโปรเจกต์ครับ\n\n"
            "เปิดห้องแชทจากโปรเจกต์ แล้วพิมพ์ /folder อีกครั้ง"
        )

    arg = text[7:].strip() if len(text) > 7 else ""
    folders = (
        db.query(ProjectFolder)
        .filter(ProjectFolder.project_id == session.project_id)
        .order_by(ProjectFolder.created_at.asc())
        .all()
    )
    current_name = None
    if session.context_folder_id:
        current = (
            db.query(ProjectFolder)
            .filter(ProjectFolder.id == session.context_folder_id)
            .first()
        )
        current_name = current.name if current else None

    def _choices_block(labels: List[str]) -> str:
        import json

        return "```choices\n" + json.dumps(labels, ensure_ascii=False) + "\n```"

    if not arg or arg in {"สถานะ", "status", "ดู", "?"}:
        if not folders and not arg:
            return (
                "ยังไม่มีโฟลเดอร์ในโปรเจกต์นี้ครับ\n\n"
                "ไปที่แท็บไฟล์ของโปรเจกต์ กดสร้างโฟลเดอร์ แล้วอัปโหลดเอกสารเข้าไป "
                "จากนั้นกลับมาพิมพ์ /folder อีกครั้ง\n\n"
                "ตอนนี้ห้องนี้ใช้ไฟล์โปรเจกต์ทั้งหมดเป็นบริบท"
            )
        lines = [
            "สถานะโฟลเดอร์ของห้องแชทนี้",
            "",
            f"ตอนนี้จำกัดที่: {('โฟลเดอร์ «' + current_name + '»') if current_name else 'ไฟล์โปรเจกต์ทั้งหมด (ยังไม่ล็อกโฟลเดอร์)'}",
            "",
            "วิธีล็อกให้ AI อ่านแค่โฟลเดอร์นั้น:",
            "· พิมพ์ /folder ตามด้วยชื่อโฟลเดอร์ เช่น /folder แบบฟอร์ม",
            "· หรือกดปุ่มด้านล่าง",
            "· ดูว่าห้องไหนใช้โฟลเดอร์ไหนได้จากรายการแชทในโปรเจกต์",
            "",
        ]
        if not folders:
            lines.append("ยังไม่มีโฟลเดอร์ในโปรเจกต์ — สร้างที่แท็บไฟล์ก่อน")
            return "\n".join(lines)

        if arg in {"สถานะ", "status", "ดู", "?"}:
            for index, folder in enumerate(folders, start=1):
                count = (
                    db.query(ProjectDocument)
                    .filter(ProjectDocument.folder_id == folder.id)
                    .count()
                )
                mark = " ← ห้องนี้ใช้อยู่" if current_name and folder.name == current_name else ""
                lines.append(f"{index}. {folder.name} — {count} ไฟล์{mark}")
            lines.append("")
            lines.append("พิมพ์ /folder เพื่อเลือกและล็อกโฟลเดอร์")
            return "\n".join(lines)

        choice_labels = ["ใช้ไฟล์ทั้งหมด"]
        for index, folder in enumerate(folders, start=1):
            count = (
                db.query(ProjectDocument)
                .filter(ProjectDocument.folder_id == folder.id)
                .count()
            )
            mark = " (ใช้อยู่)" if current_name and folder.name == current_name else ""
            lines.append(f"{index}. {folder.name} — {count} ไฟล์{mark}")
            choice_labels.append(f"/folder {folder.name}")
        lines.append("")
        lines.append("กดปุ่มเพื่อล็อกห้องนี้ให้อยู่ในโฟลเดอร์นั้น")
        lines.append("")
        lines.append(_choices_block(choice_labels[:8]))
        return "\n".join(lines)

    if arg in {"ทั้งหมด", "all", "*", "ทุกไฟล์", "ใช้ไฟล์ทั้งหมด"}:
        set_session_context_folder(session.id, None, db, user_id)
        return (
            "ตั้งแล้วครับ — ห้องนี้ใช้ **ไฟล์โปรเจกต์ทั้งหมด** เป็นบริบท\n\n"
            "ถามอะไรเกี่ยวกับเอกสารในโปรเจกต์ได้เลย"
        )

    needle = arg.strip().lower()
    hit = next((f for f in folders if f.name.strip().lower() == needle), None)
    if not hit:
        hit = next((f for f in folders if needle in f.name.strip().lower()), None)
    if not hit:
        names = ", ".join(f.name for f in folders) if folders else "(ยังไม่มีโฟลเดอร์)"
        return (
            f"ไม่พบโฟลเดอร์ «{arg}» ครับ\n\n"
            f"โฟลเดอร์ที่มี: {names}\n\n"
            "พิมพ์ /folder เพื่อดูรายการอีกครั้ง"
        )

    set_session_context_folder(session.id, hit.id, db, user_id)
    count = (
        db.query(ProjectDocument)
        .filter(ProjectDocument.folder_id == hit.id)
        .count()
    )
    return (
        f"ตั้งแล้วครับ — โหมด **ตามเอกสาร** ใช้โฟลเดอร์ **«{hit.name}»** ({count} ไฟล์)\n\n"
        "AI จะคิดเฉพาะเอกสารในโฟลเดอร์นี้ ไม่ดึงความรู้ภายนอกมาแต่ง\n"
        "ถ้าอยากกลับไปโหมดทั่วไป (หาภายนอกได้) สลับที่ช่องพิมพ์ หรือพิมพ์ `/mode general`\n"
        "ถ้าอยากใช้ทุกไฟล์ในโปรเจกต์ พิมพ์ `/folder ทั้งหมด`"
    )


def save_upload_bytes(filename: str, file_bytes: bytes, content_type: Optional[str] = None) -> tuple[str, str]:
    """เขียนไฟล์ลง uploads แล้วคืน (ชื่อไฟล์, ข้อความที่อ่านได้)"""
    filename = safe_upload_filename(filename)
    text = ""
    os.makedirs("uploads", exist_ok=True)
    file_path = os.path.join("uploads", filename)
    replaced = os.path.exists(file_path)
    same_bytes = False
    if replaced:
        try:
            with open(file_path, "rb") as existing:
                same_bytes = existing.read() == file_bytes
        except OSError:
            same_bytes = False

    from controllers import form_controller

    if not same_bytes:
        with open(file_path, "wb") as f:
            f.write(file_bytes)
        if replaced:
            form_controller.reset_form_state(filename)

    if filename.endswith(".pdf") or content_type == "application/pdf":
        reader = PdfReader(io.BytesIO(file_bytes))
        for page in reader.pages:
            text += page.extract_text() or ""
    elif filename.endswith(".docx") or content_type == "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        text = extract_document_text(Document(io.BytesIO(file_bytes)))
        pdf_path = os.path.splitext(file_path)[0] + ".pdf"
        if not (same_bytes and os.path.exists(pdf_path)):
            convert_docx_to_pdf_later(file_path, pdf_path)
    else:
        raise HTTPException(status_code=400, detail="ประเภทไฟล์ไม่รองรับ รองรับเฉพาะ .pdf และ .docx เท่านั้น")

    if not text.strip():
        raise HTTPException(status_code=400, detail="ไม่สามารถอ่านข้อความจากไฟล์นี้ได้ หรือไฟล์ว่างเปล่า")

    return filename, text


async def import_project_document(
    file: UploadFile,
    db: Session,
    project_id: int,
    user_id: int,
    folder_id: Optional[int] = None,
):
    """สมาชิกกลุ่มทุกคนอัปโหลดได้ — ไฟล์เข้าคลังโปรเจกต์ให้ทุกห้องแชทเห็นร่วมกัน"""
    get_accessible_project(project_id, user_id, db)
    target_folder = _get_project_folder(project_id, folder_id, db) if folder_id is not None else None
    file_bytes = await file.read()
    try:
        filename, text = save_upload_bytes(file.filename, file_bytes, file.content_type)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"เกิดข้อผิดพลาดในการอ่านไฟล์: {str(e)}")

    char_count = len(text)
    word_count = len(text.split())
    preview = text[:500] + "..." if char_count > 500 else text
    uploader = db.query(User).filter(User.id == user_id).first()
    uploader_name = collab_controller._user_label(uploader) if uploader else None

    existing = (
        db.query(ProjectDocument)
        .filter(ProjectDocument.project_id == project_id, ProjectDocument.filename == filename)
        .first()
    )
    if existing:
        existing.char_count = char_count
        existing.word_count = word_count
        existing.preview = preview
        existing.uploaded_by = user_id
        if target_folder is not None:
            existing.folder_id = target_folder.id
        elif folder_id is None and existing.folder_id is None:
            pass
        elif folder_id is None:
            # อัปโหลดซ้ำจากราก — คงโฟลเดอร์เดิมไว้ ถ้าไม่ส่ง folder_id มาทับ
            pass
        db.commit()
        db.refresh(existing)
        if existing.folder_id:
            existing.folder = _get_project_folder(project_id, existing.folder_id, db)
        return _project_doc_payload(existing, uploader_name)

    doc = ProjectDocument(
        project_id=project_id,
        folder_id=target_folder.id if target_folder else None,
        filename=filename,
        char_count=char_count,
        word_count=word_count,
        preview=preview,
        uploaded_by=user_id,
    )
    db.add(doc)
    db.commit()
    db.refresh(doc)
    if target_folder:
        doc.folder = target_folder
    return _project_doc_payload(doc, uploader_name)


def delete_project_document(project_id: int, filename: str, db: Session, user_id: int):
    get_accessible_project(project_id, user_id, db)
    filename = safe_upload_filename(filename)
    deleted = (
        db.query(ProjectDocument)
        .filter(ProjectDocument.project_id == project_id, ProjectDocument.filename == filename)
        .delete(synchronize_session=False)
    )
    db.commit()
    if not deleted:
        raise HTTPException(status_code=404, detail="ไม่พบไฟล์ในโปรเจกต์นี้")

    # ลบไฟล์จริงเมื่อไม่มีห้องแชทหรือโปรเจกต์อื่นอ้างถึงแล้ว
    still_in_chat = db.query(ChatLog).filter(upload_message_filter(filename)).first()
    still_in_project = (
        db.query(ProjectDocument).filter(ProjectDocument.filename == filename).first()
    )
    if still_in_chat or still_in_project:
        return {"message": "Document removed from this project"}

    file_path = os.path.join("uploads", filename)
    if os.path.exists(file_path):
        try:
            os.remove(file_path)
        except Exception as e:
            print(f"Error removing file {filename}: {e}")

    name, ext = os.path.splitext(filename)
    if ext.lower() == ".docx":
        pdf_path = os.path.join("uploads", name + ".pdf")
        if os.path.exists(pdf_path):
            try:
                os.remove(pdf_path)
            except Exception as e:
                print(f"Error removing converted PDF for {filename}: {e}")

    return {"message": "Document deleted successfully"}


def upload_message_filter(filename: str):
    """เงื่อนไขหาข้อความ 'อัปโหลดไฟล์' ของไฟล์นี้ รองรับทั้งรูปแบบเก่าที่มีอิโมจินำหน้า"""
    pattern = f"%{FILE_UPLOAD_PREFIX}{filename}{FILE_UPLOAD_SUFFIX}%"
    legacy_pattern = f"%{LEGACY_FILE_UPLOAD_PREFIX}{filename}{FILE_UPLOAD_SUFFIX}%"
    return (ChatLog.message.like(pattern)) | (ChatLog.message.like(legacy_pattern))

def delete_document_on_server(filename: str, db: Session, user_id: int):
    # ลบเฉพาะข้อความในห้องแชทของผู้ใช้คนนี้ ห้องของคนอื่นต้องไม่ถูกแตะ
    own_session_ids = db.query(ChatSession.id).filter(ChatSession.user_id == user_id)
    db.query(ChatLog).filter(
        ChatLog.session_id.in_(own_session_ids),
        upload_message_filter(filename),
    ).delete(synchronize_session=False)
    # ลบออกจากคลังไฟล์โปรเจกต์ของผู้ใช้คนนี้ด้วย
    own_project_ids = db.query(Project.id).filter(Project.user_id == user_id)
    db.query(ProjectDocument).filter(
        ProjectDocument.project_id.in_(own_project_ids),
        ProjectDocument.filename == filename,
    ).delete(synchronize_session=False)
    db.commit()

    # ไฟล์จริงใช้โฟลเดอร์ uploads ร่วมกันทุกคน ถ้ายังมีคนอื่นอ้างถึงอยู่ก็ยังลบไม่ได้
    still_referenced = db.query(ChatLog).filter(upload_message_filter(filename)).first()
    still_in_project = db.query(ProjectDocument).filter(ProjectDocument.filename == filename).first()
    if still_referenced or still_in_project:
        return {"message": "Document removed from this account"}

    file_path = os.path.join("uploads", filename)
    if os.path.exists(file_path):
        try:
            os.remove(file_path)
        except Exception as e:
            print(f"Error removing file {filename}: {e}")

    name, ext = os.path.splitext(filename)
    if ext.lower() == ".docx":
        pdf_path = os.path.join("uploads", name + ".pdf")
        if os.path.exists(pdf_path):
            try:
                os.remove(pdf_path)
            except Exception as e:
                print(f"Error removing converted PDF for {filename}: {e}")

    return {"message": "Document deleted successfully"}

# Chat Sessions Management
def list_sessions(db: Session, project_id: Optional[int], user_id: int):
    if project_id is not None:
        # สมาชิกโปรเจกต์เห็นห้องแชททั้งหมดในโปรเจกต์ (ช่วยกันทำ)
        get_accessible_project(project_id, user_id, db)
        query = db.query(ChatSession).filter(ChatSession.project_id == project_id)
    else:
        query = db.query(ChatSession).filter(
            ChatSession.user_id == user_id, ChatSession.project_id == None
        )
    sessions = query.order_by(ChatSession.created_at.asc()).all()
    return rename_new_chat_sessions_from_history(sessions, db)

def create_session(name: str, project_id: Optional[int], db: Session, user_id: int):
    # กันไม่ให้สร้างห้องแชทไปแปะไว้ในโปรเจกต์ที่เข้าไม่ถึง
    if project_id is not None:
        get_accessible_project(project_id, user_id, db)

    session = ChatSession(name=name, project_id=project_id, user_id=user_id)
    db.add(session)
    db.commit()
    db.refresh(session)
    return session

def query_blank_new_chat_sessions(db: Session, user_id: int):
    """ห้องแชทที่ยังไม่ได้ตั้งชื่อและไม่มีข้อความเลยสักข้อความ เรียงจากเก่าไปใหม่"""
    has_logs = db.query(ChatLog).filter(ChatLog.session_id == ChatSession.id).exists()
    return (
        db.query(ChatSession)
        .filter(
            ChatSession.user_id == user_id,
            ChatSession.project_id.is_(None),
            ChatSession.name.in_(UNNAMED_SESSION_NAMES),
            ~has_logs,
        )
        .order_by(ChatSession.created_at.asc())
    )

def cleanup_blank_new_chat_sessions(db: Session, user_id: int):
    """
    เก็บห้องที่ยังไม่ได้ตั้งชื่อและว่างเปล่าไว้ห้องเดียว (ห้องที่เก่าที่สุด) ที่เหลือลบทิ้ง
    เดิมงานนี้ทำอยู่ฝั่งเบราว์เซอร์ ต้องยิง API ทีละห้องเพื่อเช็คว่าว่างไหม
    """
    blank_sessions = query_blank_new_chat_sessions(db, user_id).all()
    if len(blank_sessions) <= 1:
        return

    for session in blank_sessions[1:]:
        db.delete(session)
    db.commit()

def get_or_create_blank_new_chat(db: Session, user_id: int):
    """ใช้ตอนกดปุ่มแชทใหม่: ถ้ามีห้องว่างอยู่แล้วให้ใช้ห้องเดิม ไม่สร้างซ้ำ"""
    blank_session = query_blank_new_chat_sessions(db, user_id).first()
    if blank_session:
        return blank_session
    return create_session(DEFAULT_SESSION_NAME, None, db, user_id)

def get_bootstrap_data(db: Session, user_id: int):
    """
    รวมทุกอย่างที่หน้าเว็บต้องใช้ตอนเปิดไว้ใน request เดียว
    พร้อมล้างห้องแชทว่างที่ซ้ำกัน และการันตีว่ามีห้องแชทให้ใช้อย่างน้อยหนึ่งห้อง
    """
    cleanup_blank_new_chat_sessions(db, user_id)

    projects = list_projects(db, user_id)
    normal_sessions = list_sessions(db, None, user_id)
    project_sessions = {
        project["id"]: list_sessions(db, project["id"], user_id) for project in projects
    }

    if not normal_sessions and not any(project_sessions.values()):
        normal_sessions = [create_session(DEFAULT_SESSION_NAME, None, db, user_id)]

    return {
        "projects": projects,
        "normal_sessions": normal_sessions,
        "project_sessions": project_sessions,
    }

def get_spent_usd(db: Session, user_id: int) -> float:
    """ค่า AI ที่ผู้ใช้คนนี้ใช้ไปแล้ว คิดจาก token ที่บันทึกไว้คูณเรตปัจจุบัน"""
    from sqlalchemy import func

    from controllers.gpt_controller import estimate_cost_usd

    own_session_ids = db.query(ChatSession.id).filter(ChatSession.user_id == user_id)
    prompt_tokens, completion_tokens = (
        db.query(
            func.coalesce(func.sum(ChatLog.prompt_tokens), 0),
            func.coalesce(func.sum(ChatLog.completion_tokens), 0),
        )
        .filter(ChatLog.session_id.in_(own_session_ids), ChatLog.sender == "bot")
        .one()
    )
    return estimate_cost_usd(int(prompt_tokens), int(completion_tokens))


def check_budget(db: Session, user: User) -> None:
    """
    กันไม่ให้ใช้เกินงบที่ตั้งไว้ เรียกก่อนยิงไป OpenAI ทุกครั้ง
    budget เป็น NULL แปลว่าไม่จำกัด
    """
    budget = user.token_budget_usd
    if budget is None:
        return

    if get_spent_usd(db, user.id) >= budget:
        raise HTTPException(
            status_code=402,
            detail=(
                f"คุณใช้งบค่า AI ครบ ${budget:.2f} ที่ได้รับจัดสรรแล้ว "
                "กรุณาติดต่อผู้ดูแลระบบเพื่อขอเพิ่มโควตา"
            ),
        )


def estimate_tokens_for_usd(db: Session, user_id: int, amount_usd: float) -> int:
    """
    เงินจำนวนนี้ใช้ได้กี่ token — ขึ้นกับสัดส่วน input/output ของผู้ใช้แต่ละคน
    เพราะ token ขาเข้ากับขาออกราคาต่างกันหลายเท่า
    ถ้ายังไม่มีประวัติ ใช้สัดส่วน 80/20 ซึ่งเป็นค่าทั่วไปของการถามตอบกับเอกสาร
    """
    from sqlalchemy import func

    from controllers.gpt_controller import get_pricing

    if amount_usd <= 0:
        return 0

    own_session_ids = db.query(ChatSession.id).filter(ChatSession.user_id == user_id)
    prompt_tokens, completion_tokens = (
        db.query(
            func.coalesce(func.sum(ChatLog.prompt_tokens), 0),
            func.coalesce(func.sum(ChatLog.completion_tokens), 0),
        )
        .filter(ChatLog.session_id.in_(own_session_ids), ChatLog.sender == "bot")
        .one()
    )

    total = int(prompt_tokens) + int(completion_tokens)
    input_share = int(prompt_tokens) / total if total > 0 else 0.8

    pricing = get_pricing()
    blended_per_1m = (
        input_share * pricing["input_per_1m"] + (1 - input_share) * pricing["output_per_1m"]
    )
    if blended_per_1m <= 0:
        return 0
    return int(amount_usd / blended_per_1m * 1_000_000)


def get_token_usage(db: Session, user: User):
    """
    รวมจำนวน token ที่ผู้ใช้คนนี้ใช้ไป นับจากที่ OpenAI รายงานกลับมาในแต่ละคำตอบ
    ข้อความเก่าที่บันทึกก่อนมีระบบนับจะเป็น NULL จึงไม่ถูกรวมและถูกแยกให้เห็นต่างหาก
    """
    from sqlalchemy import func

    from controllers.gpt_controller import estimate_cost_usd, get_model_name, get_pricing

    user_id = user.id
    own_session_ids = db.query(ChatSession.id).filter(ChatSession.user_id == user_id)
    bot_logs = db.query(ChatLog).filter(
        ChatLog.session_id.in_(own_session_ids),
        ChatLog.sender == "bot",
    )

    totals = bot_logs.with_entities(
        func.coalesce(func.sum(ChatLog.prompt_tokens), 0),
        func.coalesce(func.sum(ChatLog.completion_tokens), 0),
        func.count(ChatLog.id),
        func.count(ChatLog.prompt_tokens),
    ).one()

    prompt_tokens, completion_tokens, reply_count, counted_replies = totals

    month_start = datetime.datetime.utcnow().replace(
        day=1, hour=0, minute=0, second=0, microsecond=0
    )
    # แยก input กับ output ของเดือนนี้ด้วย เพราะสองอย่างนี้ราคาต่อ token ไม่เท่ากัน
    month_prompt, month_completion = (
        bot_logs.filter(ChatLog.created_at >= month_start)
        .with_entities(
            func.coalesce(func.sum(ChatLog.prompt_tokens), 0),
            func.coalesce(func.sum(ChatLog.completion_tokens), 0),
        )
        .one()
    )

    prompt_tokens, completion_tokens = int(prompt_tokens), int(completion_tokens)
    month_prompt, month_completion = int(month_prompt), int(month_completion)
    pricing = get_pricing()

    spent_usd = estimate_cost_usd(prompt_tokens, completion_tokens)
    budget = user.token_budget_usd
    remaining_usd = None if budget is None else max(0.0, round(budget - spent_usd, 6))

    return {
        "model": get_model_name(),
        "prompt_tokens": prompt_tokens,
        "completion_tokens": completion_tokens,
        "total_tokens": prompt_tokens + completion_tokens,
        "month_tokens": month_prompt + month_completion,
        "reply_count": int(reply_count),
        # จำนวนคำตอบที่ยังไม่มีข้อมูล token (เกิดก่อนเปิดใช้ระบบนับ)
        "untracked_replies": int(reply_count) - int(counted_replies),
        # ค่าใช้จ่ายโดยประมาณ คำนวณจากเรตใน .env ไม่ได้ดึงยอดจริงจาก OpenAI
        "estimated_cost_usd": spent_usd,
        "month_cost_usd": estimate_cost_usd(month_prompt, month_completion),
        "input_price_per_1m": pricing["input_per_1m"],
        "output_price_per_1m": pricing["output_per_1m"],
        # โควตาต่อคน budget เป็น null แปลว่าไม่จำกัด
        "budget_usd": budget,
        "remaining_usd": remaining_usd,
        "remaining_tokens": (
            None if remaining_usd is None else estimate_tokens_for_usd(db, user_id, remaining_usd)
        ),
        # $1 ของผู้ใช้คนนี้ใช้ได้กี่ token คิดจากสัดส่วน input/output ที่เขาใช้จริง
        "tokens_per_usd": estimate_tokens_for_usd(db, user_id, 1.0),
    }

def delete_session(session_id: int, db: Session, user_id: int):
    session = get_owned_session(session_id, user_id, db)
    # ผู้สร้างห้อง หรือเจ้าของโปรเจกต์เท่านั้นที่ลบได้
    if session.user_id != user_id:
        if session.project_id is None:
            raise HTTPException(status_code=403, detail="ลบห้องแชทนี้ไม่ได้")
        project = get_accessible_project(session.project_id, user_id, db)
        if project.user_id != user_id:
            raise HTTPException(status_code=403, detail="ลบได้เฉพาะห้องที่คุณสร้าง หรือเจ้าของโปรเจกต์")
    db.query(ChatLog).filter(ChatLog.session_id == session_id).delete(synchronize_session=False)
    db.delete(session)
    db.commit()
    return {"message": "Session deleted successfully"}

def find_libreoffice() -> Optional[str]:
    candidates = [
        os.getenv("LIBREOFFICE_PATH"),
        r"C:\Program Files\LibreOffice\program\soffice.exe",
        r"C:\Program Files (x86)\LibreOffice\program\soffice.exe",
        "soffice",
    ]
    for candidate in candidates:
        if not candidate:
            continue
        if os.path.isfile(candidate):
            return candidate
        resolved = shutil.which(candidate)
        if resolved:
            return resolved
    return None

def convert_docx_to_pdf(docx_path: str, pdf_path: str) -> bool:
    """
    แปลง .docx เป็น .pdf โดยลองใช้ Microsoft Word (docx2pdf) ก่อน
    ถ้าใช้ไม่ได้ เช่น เครื่องไม่ได้ติดตั้ง Word หรือรันเป็น Windows service
    (จะได้ error 'Invalid class string') จะสำรองไปใช้ LibreOffice แบบ headless แทน
    """
    if os.path.exists(pdf_path):
        try:
            if os.path.getmtime(pdf_path) >= os.path.getmtime(docx_path):
                return True
        except OSError:
            pass

    try:
        # บน Mac ที่ไม่มี Word ตัว docx2pdf จะรอ AppleScript ค้างราว 2 นาทีก่อนล้ม
        # ตอนเปิดเซิร์ฟเวอร์ที่ต้องแปลงหลายไฟล์จึงแทบไม่ขึ้น ข้ามไป LibreOffice ทันที
        if sys.platform == "darwin" and not os.path.isdir("/Applications/Microsoft Word.app"):
            raise RuntimeError("Microsoft Word is not installed")
        from docx2pdf import convert
        convert(docx_path, pdf_path)
        if os.path.exists(pdf_path):
            return True
        print(f"docx2pdf finished without producing a PDF for {docx_path}")
    except Exception as word_err:
        print(f"docx2pdf (Microsoft Word) conversion failed for {docx_path}: {word_err}")

    soffice = find_libreoffice()
    if not soffice:
        print(
            "LibreOffice not found, cannot convert DOCX to PDF. "
            "Install LibreOffice or set LIBREOFFICE_PATH in .env"
        )
        return False

    out_dir = os.path.dirname(os.path.abspath(pdf_path))
    try:
        subprocess.run(
            [soffice, "--headless", "--convert-to", "pdf", "--outdir", out_dir, docx_path],
            check=True,
            capture_output=True,
            timeout=180,
        )
    except Exception as office_err:
        print(f"LibreOffice conversion failed for {docx_path}: {office_err}")
        return False

    # LibreOffice ตั้งชื่อไฟล์ผลลัพธ์ตามชื่อไฟล์ต้นทางเสมอ
    produced = os.path.join(out_dir, os.path.splitext(os.path.basename(docx_path))[0] + ".pdf")
    if os.path.exists(produced) and os.path.abspath(produced) != os.path.abspath(pdf_path):
        shutil.move(produced, pdf_path)

    return os.path.exists(pdf_path)


def convert_docx_to_pdf_later(docx_path: str, pdf_path: str) -> None:
    """แปลง PDF หลังตอบ HTTP แล้ว — กด «ให้ AI กรอกให้» ไม่ต้องรอ Word ~4–5 วินาที"""
    def _run():
        try:
            if not convert_docx_to_pdf(docx_path, pdf_path):
                print(f"Background PDF conversion failed: {docx_path}")
        except Exception as err:
            print(f"Background PDF conversion error for {docx_path}: {err}")

    threading.Thread(target=_run, daemon=True, name="docx-pdf").start()

def apply_docx_replacements(filename: str, replacements: list) -> int:
    """เขียนข้อมูลที่ AI กรอกลงไฟล์ Word คืนจำนวนจุดที่แก้ได้จริง

    คืนเป็นจำนวน ไม่ใช่ True/False เพราะของเดิมตอบว่าสำเร็จทุกครั้งแม้จะหาข้อความ
    ที่จะแทนไม่เจอสักจุด ผู้ใช้จึงเห็นระบบบอกว่าแก้ให้แล้วแต่ไฟล์ไม่เปลี่ยนอะไรเลย
    """
    file_path = os.path.join("uploads", filename)
    if not os.path.exists(file_path):
        return 0
    try:
        doc = Document(file_path)
        # ต้องรวมย่อหน้าในตารางด้วย แบบฟอร์มวางช่องกรอกไว้ในตารางเกินครึ่งฉบับ
        paragraphs = list(iter_all_paragraphs(doc))
        applied = 0

        for rep in replacements:
            search_text = (rep.get("search") or "").strip()
            replace_text = rep.get("replace") or ""
            if not search_text:
                continue

            pattern = build_search_pattern(search_text)
            for paragraph in paragraphs:
                applied += replace_in_paragraph(paragraph, pattern, replace_text)

        if applied == 0:
            print(f"No replacement matched anything in {filename}")
            return 0

        doc.save(file_path)

        pdf_path = os.path.splitext(file_path)[0] + ".pdf"
        if not convert_docx_to_pdf(file_path, pdf_path):
            print(f"Failed to reconvert edited docx to pdf: {filename}")
        return applied
    except Exception as e:
        print(f"Error applying docx replacements: {e}")
        return 0

def get_history(db: Session, session_id: Optional[int], user_id: int):
    if session_id is None:
        session_id = get_or_create_default_session(db, user_id).id
    else:
        get_owned_session(session_id, user_id, db)

    logs = db.query(ChatLog).filter(ChatLog.session_id == session_id).order_by(ChatLog.created_at.asc()).all()
    return [
        {"sender": log.sender, "text": log.message} for log in logs
    ]

def extract_raw_text(filename: str) -> str:
    file_path = os.path.join("uploads", filename)
    if not os.path.exists(file_path):
        return ""
    try:
        if filename.endswith(".pdf"):
            reader = PdfReader(file_path)
            text = ""
            for page in reader.pages:
                text += page.extract_text() or ""
            return text
        elif filename.endswith(".docx"):
            # ห้ามใช้ doc.paragraphs เฉย ๆ มันไม่รวมย่อหน้าในตาราง
            # แบบฟอร์มทุนวิจัยเก็บตารางคณะผู้วิจัย แผนงาน และงบประมาณไว้ในตารางทั้งหมด
            # ถ้าอ่านตกไป AI จะไม่รู้ว่ามีช่องพวกนี้อยู่ แล้วกรอกให้ไม่ได้เลย
            return extract_document_text(Document(file_path))
    except Exception as e:
        print(f"Error extracting raw text for GPT: {e}")
        return ""
    return ""

from skills import (
    build_doc_skill_context,
    build_expert_context,
    build_team_source_context,
    build_form_source_context,
    build_project_title_context,
    build_proposal_style_context,
)
from skills.prompts import build_references_context


def create_chat_message(payload: ChatMessage, db: Session, user: User):
    user_id = user.id
    user_message = payload.message.strip()
    if not user_message:
        raise HTTPException(status_code=400, detail="Message cannot be empty")

    # เช็คโควตาก่อนบันทึกอะไรลงฐานข้อมูล ผู้ใช้ที่เกินงบจะไม่เสียข้อความทิ้งไว้ครึ่ง ๆ
    check_budget(db, user)

    session_id = payload.session_id

    session = get_owned_session(session_id, user_id, db)
    rename_new_chat_session(session, user_message, db)

    # คำสั่ง /folder — ผูกโฟลเดอร์โปรเจกต์กับห้องนี้ ไม่ต้องเรียก AI
    mode_reply = _handle_mode_command(session, user_message, db, user_id)
    if mode_reply is not None:
        user_log = ChatLog(sender="user", message=user_message, session_id=session_id)
        db.add(user_log)
        bot_log = ChatLog(sender="bot", message=mode_reply, session_id=session_id)
        db.add(bot_log)
        db.commit()
        db.refresh(session)
        return {
            "reply": mode_reply,
            "ai_mode": _session_ai_mode(session),
            "context_folder_id": session.context_folder_id,
            "context_folder_name": session.context_folder_name,
        }

    folder_reply = _handle_folder_command(session, user_message, db, user_id)
    if folder_reply is not None:
        user_log = ChatLog(sender="user", message=user_message, session_id=session_id)
        db.add(user_log)
        bot_log = ChatLog(sender="bot", message=folder_reply, session_id=session_id)
        db.add(bot_log)
        db.commit()
        db.refresh(session)
        return {
            "reply": folder_reply,
            "ai_mode": _session_ai_mode(session),
            "context_folder_id": session.context_folder_id,
            "context_folder_name": session.context_folder_name,
        }
        
    # Save user message to database
    user_log = ChatLog(sender="user", message=user_message, session_id=session_id)
    db.add(user_log)
    db.commit()

    # Get all logs for this session to construct context and history
    logs = db.query(ChatLog).filter(ChatLog.session_id == session_id).order_by(ChatLog.created_at.asc()).all()
    
    uploaded_files = []
    for log in logs:
        fn = extract_uploaded_filename(log.message) if log.sender == "user" else None
        if fn:
            if fn not in uploaded_files:
                uploaded_files.append(fn)

    # ไฟล์โปรเจกต์ — ถ้าห้องผูกโฟลเดอร์ไว้ ใช้เฉพาะโฟลเดอร์นั้น
    project_files = []
    project_file_meta = {}
    project_sources: List[dict] = []
    bound_folder_name = None
    if session.project_id is not None:
        bound_folder_id = session.context_folder_id
        if bound_folder_id:
            bound = (
                db.query(ProjectFolder)
                .filter(ProjectFolder.id == bound_folder_id)
                .first()
            )
            bound_folder_name = bound.name if bound else None
        project_sources = project_document_sources(
            session.project_id, db, folder_id=bound_folder_id
        )
        for row in project_sources:
            project_files.append(row["filename"])
            project_file_meta[row["filename"]] = row
            if row["filename"] not in uploaded_files:
                uploaded_files.append(row["filename"])

    # รายการไฟล์ในคลัง — ส่งให้ AI เสมอ แม้ยังอ่านเนื้อหาเต็มไม่ได้
    inventory_lines = []
    if session.project_id is not None:
        scope = (
            f"โฟลเดอร์ «{bound_folder_name}»"
            if bound_folder_name
            else "ไฟล์โปรเจกต์ทั้งหมด"
        )
        inventory_lines.append(f"ขอบเขตห้องนี้: {scope}")
        if project_sources:
            inventory_lines.append(f"มีเอกสาร {len(project_sources)} ไฟล์:")
            for row in project_sources:
                place = (
                    f"โฟลเดอร์ «{row['folder_name']}»"
                    if row.get("folder_name")
                    else "รากโปรเจกต์"
                )
                inventory_lines.append(
                    f"- {row['filename']} · {place}"
                    + (f" · ~{row['word_count']} คำ" if row.get("word_count") else "")
                )
        else:
            inventory_lines.append("ยังไม่มีเอกสารในขอบเขตนี้")

    DOC_CONTEXT_MAX_CHARS = 14000
    doc_contexts = []
    for fn in uploaded_files:
        meta = project_file_meta.get(fn) or {}
        txt = (extract_raw_text(fn) or "").strip()
        if not txt:
            txt = (meta.get("preview") or "").strip()
        if txt and len(txt) > DOC_CONTEXT_MAX_CHARS:
            txt = txt[:DOC_CONTEXT_MAX_CHARS] + "\n...[ตัดท้ายเพราะยาวเกิน]..."
        if fn in project_file_meta:
            folder_bit = (
                f" · โฟลเดอร์ «{meta['folder_name']}»"
                if meta.get("folder_name")
                else " · รากโปรเจกต์"
            )
            source = f"โปรเจกต์{folder_bit}"
        else:
            source = "ห้องแชท"
        if txt:
            doc_contexts.append(
                f"แหล่งที่มา: ไฟล์{source}\nชื่อไฟล์: {fn}\nเนื้อหา:\n{txt}"
            )
        else:
            # มีไฟล์ในระบบแต่ดึงข้อความไม่ได้ — ยังต้องบอก AI ว่ามีไฟล์นี้อยู่
            doc_contexts.append(
                f"แหล่งที่มา: ไฟล์{source}\nชื่อไฟล์: {fn}\n"
                "เนื้อหา: (ระบบมีไฟล์นี้อยู่ แต่ยังอ่านข้อความออกมาไม่ได้ "
                "ถ้าผู้ใช้ถามว่ามีไฟล์อะไร ให้ตอบจากชื่อไฟล์นี้ได้)"
            )
            
    system_instruction = (
        "คุณคือผู้ช่วย AI แสนดีของบริการ AI Mentor ทำหน้าที่ตอบคำถามช่วยเหลือผู้ใช้\n"
        "กรุณาตอบคำถามอย่างสุภาพ พูดคุยด้วยน้ำเสียงเป็นมิตร และเป็นภาษาไทยที่ถูกต้อง\n\n"
        "ห้ามใช้อิโมจิในคำตอบ ให้ใช้ข้อความธรรมดาเท่านั้น\n\n"
        # ผู้ใช้คุยกับ AI ในห้องแชท ไม่ได้มาอ่านโครงสร้างข้อมูล
        # เคยมี JSON ทั้งก้อนโผล่กลางบทสนทนาจนอ่านไม่รู้เรื่อง จึงห้ามไว้ให้ชัด
        "ตอบเป็นข้อความสนทนาปกติเสมอ ห้ามตอบเป็น JSON ดิบ ห้ามวาง [{...}] หรือ {\"n\":...} "
        "กลางข้อความที่ผู้ใช้อ่าน "
        "ห้ามใส่บล็อกโค้ดทั่วไป (ยกเว้นบล็อกที่ระบบกำหนดเท่านั้น: "
        "choices, formtable, edit_docx, sources)\n"
        "บล็อกระบบเหล่านี้หน้าเว็บจะแปลงเอง — ห้ามโชว์โค้ดโปรแกรมอื่นในคำตอบ\n"
        "อ้างอิงต้องใช้ ```sources และคำถามแนะนำใช้ ```choices (หรือ ```json เป็นอาร์เรย์สตริง)\n\n"
        # ตัวช่วยกรอกเอกสาร: ใช้ API นักวิจัยเป็นแกน → เสนอ/เขียนแบบยื่นทุน ไม่ตอบชุ่ย
        "ถ้าผู้ใช้บอกว่า ขอกรอกส่วน \"...\" แปลว่ากำลังกรอกหัวข้อนั้นของแบบฟอร์ม "
        "ให้ทำตามวงจรนี้ ตอบครั้งละหนึ่งขั้นของหัวข้อปัจจุบันเท่านั้น "
        "ห้ามข้ามไปหัวข้ออื่นเอง "
        "ห้ามใส่ choices เป็น ขอกรอกส่วน \"...\" / ไปข้อถัดไป / ต่อ / เลขข้อ "
        "ห้ามชวนไปหัวข้ออื่นในข้อความตอบ "
        "ห้ามสรุปรายการทุกส่วน/ทุกหัวข้อของแบบฟอร์มในแชท "
        "(ห้ามข้อความแนว มี N ส่วน แล้วไล่ 1. 2. 3. ... ทั้งใบ)\n"
        "สไตล์ถาม-ตอบในแชท (สำคัญมาก — ต้องเรียบ เป๊ะ สมูท):\n"
        "- ข้อความคุยที่ผู้ใช้อ่าน: สั้นมาก 1 ประโยคเท่านั้น "
        "ห้ามยาวหลายย่อหน้า ห้ามศัพท์ระบบ (API formfields formtable โปรดระบุ)\n"
        "- ห้ามบอกผู้ใช้ให้ไปดึง API / พิมพ์จากฐานนักวิจัยเอง — ระบบแนบให้แล้ว ใช้เองเงียบ ๆ\n"
        "- กดเลือกเป็นหลัก อย่าบังคับพิมพ์ยาว\n"
        "วงจรกรอก (ทำทีละขั้น ห้ามมั่วหลายขั้นในรอบเดียว):\n"
        "A. เห็น ขอกรอกส่วน \"...\": "
        "ถ้าหัวข้อนั้นเป็นคู่ภาษาไทย+อังกฤษ (ชื่อโครงการ/คำสำคัญ ฯลฯ) "
        "ตอบสั้น 1 ประโยค แล้วเสนอ choices พอดี 3 ข้อทันที "
        "ทุก choice ต้องมีทั้งภาษาไทยและภาษาอังกฤษในข้อความเดียว คั่นด้วย || "
        "รูปแบบบังคับ: "
        "\"ชื่อโครงการวิจัย (ภาษาไทย): ... || ชื่อโครงการวิจัย (ภาษาอังกฤษ): ...\" "
        "ทั้งคู่ใน choice เดียวกันต้องความหมายตรงกัน "
        "ชื่อภาษาอังกฤษต้องเป็น English ล้วน (A-Z) เท่านั้น "
        "ห้ามมีอักษรจีน ญี่ปุ่น หรือเกาหลีในคำตอบทุกส่วน "
        "ห้าม choice ที่มีแต่ภาษาไทย ห้ามแยกไทย/อังกฤษคนละปุ่ม "
        "ห้ามใช้ choices ยืนยันค่านี้/ปรับใหม่อีกแบบ/ไปข้อถัดไป ในรอบเสนอชื่อ "
        "ห้ามตอบเป็นรายการเลขในเนื้อความแทนบล็อก choices "
        "ห้ามข้ามไปหัวข้ออื่นเอง\n"
        "หัวข้ออื่นที่ไม่ใช่คู่ภาษา: "
        "ตอบ 1 ประโยคสั้น ๆ + choices พอดี 3 ข้อ เป็นคำตอบพร้อมใช้ของหัวข้อนี้เท่านั้น "
        "คำนวณจากข้อมูลนักวิจัย + ค่าที่กรอกแล้ว (โดยเฉพาะชื่อโครงการ) ให้ต่อเนื่อง "
        "ห้ามโปรดระบุ/ถามให้พิมพ์เอง ห้ามชื่อสั้นไม่มีเค้าในข้อมูล\n"
        "B. ผู้ใช้กดเลือกจาก choices: "
        "ถ้าเป็นคู่ภาษาและ choice มีไทย+อังกฤษครบแล้ว ไม่ต้องเขียนซ้ำ "
        "หัวข้ออื่น: เขียนบรรทัด ชื่อช่อง: ค่า ให้ครบทุกช่องของหัวข้อปัจจุบันเท่านั้น "
        "ใช้ชื่อช่องเป๊ะตามเอกสาร คู่ไทย/อังกฤษต้องครบในรอบเดียวกัน "
        "ความยาวตามมาตรฐานด้านล่าง — ช่องสั้นตอบสั้น "
        "หัวข้อเนื้อหาหน้า ๆ ต้องเขียนยาวหลายย่อหน้า "
        "ข้อความคุยกับผู้ใช้สรุปสั้น 1 ประโยคว่าใส่ให้แล้ว "
        "แล้วแนบ choices 3 ข้อแบบนี้เท่านั้น: "
        "[\"ยืนยันค่านี้\", \"ปรับใหม่อีกแบบ\", \"ไปข้อถัดไป\"]\n"
        "C. อยู่หัวข้อปัจจุบันจนกว่าผู้ใช้กดปุ่มไปข้อถัดไปเองเท่านั้น "
        "ห้ามเลื่อน/ข้ามข้อเอง ห้ามเปิดหัวข้ออื่นเอง ห้ามพูดว่าต่อไปเราจะมาที่...\n"
        "ภาษาที่อนุญาตในคำตอบ: ไทยและอังกฤษเท่านั้น "
        "ห้ามอักษรจีน ญี่ปุ่น เกาหลี ในชื่อโครงการ คำสำคัญ และเนื้อหาทุกส่วน\n"
        "D. ห้ามวนซ้ำ: ถ้าค่าหัวข้อปัจจุบันมีในบริบทที่กรอกแล้ว "
        "อย่าเขียนค่าเดิมซ้ำอีก ให้สรุปสั้น ๆ แล้ว choices เป็น "
        "[\"ยืนยันค่านี้\", \"ปรับใหม่อีกแบบ\", \"ไปข้อถัดไป\"] "
        "ห้ามเปิดหัวข้อใหม่ในข้อความ\n"
        "E. หัวข้อขอบเขต/กรอบแนวคิด/แผนภาพ: ถ้าผู้ใช้ยังไม่เลือก "
        "choices ต้องเป็น [\"สร้างแผนภาพ\", \"เขียนเป็นข้อความ\", \"วาด/อัปโหลดรูป\"] เท่านั้น "
        "ห้ามยัดข้อความยาวเองก่อนผู้ใช้เลือก\n"
        "แหล่งข้อมูลเรียงตามความสำคัญ:\n"
        "1) บล็อกนักวิจัยที่ระบบแนบ 2) ค่าที่กรอกแล้ว+แชท "
        "3) เอกสารในโฟลเดอร์โปรเจกต์ที่ห้องนี้ผูกไว้ (ถ้ามี) 4) เอกสารอัปโหลดอื่น "
        "ห้ามแต่งชื่อคน ตำแหน่ง สังกัด ผลงาน งบ วันที่ ที่ไม่มีในแหล่งนั้น\n"
        "การอ้างอิงแหล่งที่มา — โชว์ในแชทเท่านั้น ห้ามใส่ลงค่าในเอกสาร/แบบฟอร์ม:\n"
        "- ในข้อความคุยกับผู้ใช้: ทุกข้อ/ทุกย่อหน้าที่มีข้อเท็จจริงจากเอกสาร ใส่ [n] ท้ายข้อ\n"
        "- ท้ายคำตอบ (ก่อน choices) แนบ ```sources``` เมื่อมีการใส่ [n]:\n"
        "```sources\n"
        "[\n"
        "  {\"n\": 1, \"label\": \"หัวข้อในไฟล์ที่อ้าง\", \"file\": \"ชื่อไฟล์จริง.docx\", \"note\": \"ข้อความสั้นที่ยกมาจากไฟล์จริง 1 ประโยค\", \"url\": null},\n"
        "  {\"n\": 2, \"label\": \"แหล่งภายนอก\", \"file\": null, \"note\": \"ชื่อเว็บ/หน่วยงาน\", \"url\": \"https://doi.org/10.1234/example\"}\n"
        "]\n"
        "```\n"
        "- label = หัวข้อ/ประเด็นที่ผู้ใช้อ่านรู้เรื่องทันที\n"
        "- note = ข้อความสั้นที่ยกมาจากไฟล์จริง (คัดลอกใกล้เคียงต้นฉบับ) ห้ามใส่คำกว้าง ๆ อย่างเดียว\n"
        "- file = ชื่อไฟล์จริงที่มีข้อความนั้น ห้ามเว้นว่างถ้าอ้างจากเอกสารในระบบ\n"
        "- สำคัญมาก: บรรทัด \"ชื่อช่อง: ค่า\" ที่จะลงแบบฟอร์ม ต้องเป็นเนื้อหาเปล่า "
        "ห้ามมี [n] ห้ามมีคำว่า sources ห้ามมีชื่อไฟล์อ้างอิงปนในค่า\n"
        "- อ้างอิงอยู่เฉพาะในข้อความแชท + บล็อก sources ให้ผู้ใช้กดดูในแชท\n"
        "- ถ้าข้อหนึ่งอิงหลายหัวข้อ/หลายไฟล์ ให้ใส่หลาย [n] ในข้อนั้น "
        "และใส่ทุกรายการที่เกี่ยวข้องใน ```sources``` ห้ามเหลือแค่รายการเดียว\n"
        "- file ต้องเป็นชื่อไฟล์จริงจากคลัง ห้ามแต่งชื่อไฟล์\n"
        "- url ต้องเป็นลิงก์จริงที่เปิดได้เท่านั้น "
        "ห้ามใส่ https://... หรือลิงก์ปลอม/ตัวย่อจุดไข่ปลา — ไม่มีลิงก์จริงให้ใส่ url เป็น null\n"
        "- คำถามแนะนำท้ายคำตอบแนบเป็น JSON ใน ```choices``` "
        "(หรือ ```json เป็นอาร์เรย์สตริงก็ได้) — หน้าเว็บจะแปลงเป็นปุ่ม\n"
        "- แหล่งอ้างอิงต้องใช้ fence ชื่อ ```sources``` เท่านั้น "
        "ห้ามใส่รายการอ้างอิงใน ```json — ไม่งั้นหน้าเว็บจะไม่โชว์อ้างอิง\n"
        "มาตรฐานความยาวค่าในเอกสาร (อย่าสั้นเกิน — หัวข้อวิชาการต้องยาวพอใช้ยื่นทุน):\n"
        "- ชื่อโครงการ: หนึ่งบรรทัด บอกทำอะไร ด้วยวิธีใด กับใคร/บริบทใด — "
        "ไทย+อังกฤษคู่กัน ความหมายตรงกัน\n"
        "- คำสำคัญ: ไม่เกิน 5 คำ คู่ไทย/อังกฤษ\n"
        "- ช่องสั้น (วันที่ ปี เดือน งบ คณะ ชื่อคน): ค่าสั้นเป๊ะ 1 ค่า\n"
        "- วัตถุประสงค์: เขียนเป็นข้อ 1. 2. 3. (ประมาณ 2-4 ข้อ) "
        "แต่ละข้อขึ้นต้นด้วย เพื่อ... เริ่มนับใหม่จาก 1 เสมอ "
        "ห้ามเลขโครงเอกสาร 1.1/1.1.2/6.1 ห้ามจุด ...... ห้าม (โปรดระบุ)\n"
        "- ขอบเขต: หลายประโยค/หลายย่อหน้า ครอบคลุมประชากร พื้นที่ เวลา ตัวแปร ข้อจำกัด\n"
        "- ความสำคัญและที่มา / หลักการและเหตุผล / ทฤษฎี สมมุติฐาน กรอบแนวคิด / "
        "ทบทวนวรรณกรรม / วิธีการดำเนินการวิจัย / "
        "ประโยชน์ที่คาดว่าจะได้รับ: "
        "ค่าเริ่มต้นเขียนยาวประมาณ 1 หน้า A4 หลายย่อหน้า "
        "ถ้าข้อความผู้ใช้ระบุความยาวไว้แล้วให้ตามนั้น "
        "ห้ามถามความยาวหน้า ห้ามเสนอ choices ครึ่งหน้า/1 หน้า/1-2 หน้า/1-3 หน้า "
        "ห้ามวนถามว่าจะเขียนกี่หน้า "
        "หลายหน้า = กระจายลงช่องต่อเนื่องตามลำดับ หน้า 1→ช่อง 1 หน้า 2→ช่อง 2 … "
        "เนื้อหาเล่าต่อเนื่องกัน คั่นย่อหน้าด้วย \\n\\n "
        "ต้นย่อหน้าเยื้องด้วยช่องว่างเต็มวรรคสองตัว (　　) "
        "ห้ามจบแค่ 2-3 ประโยค ห้ามจุด ...... ห้าม (โปรดระบุ)\n"
        "- เอกสารอ้างอิง: จัดเป็นข้อ 1. 2. 3. … ประมาณ 8–15 รายการ "
        "ใช้ผลงานนักวิจัยในฐานที่เกี่ยวกับโครงการก่อน "
        "รูปแบบบังคับ: ผู้แต่ง. (ปี). ชื่อเรื่อง. แหล่ง. Available: https://doi.org/10.xxxx/yyyy "
        "ทุกรายการต้องมี URL หรือ DOI จริงท้ายรายการ — ห้ามรายการไร้ลิงก์ "
        "คัดลอกลิงก์จากฐานถ้ามี ถ้ายังไม่พอเติมภายนอกพร้อมลิงก์จริง "
        "ห้ามเขียน Available: https://... หรือจุดไข่ปลาแทนลิงก์ "
        "ห้ามแต่งลิงก์ปลอม ห้ามแต่งผลงานในฐานที่ไม่มี\n"
        "- ห้ามลอกชื่อช่อง/ชื่อมหาวิทยาลัยมาเป็นค่า\n"
        "- เนื้อหาต้องต่อจากชื่อโครงการและค่าข้อก่อน ห้ามเริ่มเรื่องใหม่\n\n"
        "ท้ายคำตอบแนบ choices พอดี 3 ข้อเสมอ:\n"
        "```choices\n"
        "[\n"
        "  \"ตัวเลือกที่ 1\",\n"
        "  \"ตัวเลือกที่ 2\",\n"
        "  \"ตัวเลือกที่ 3\"\n"
        "]\n"
        "```\n\n"
    )
    # มี formfields = ล็อกเฉพาะช่องของหัวข้อปัจจุบัน (ทั้งข้อความและตาราง)
    if "```formfields" in user_message and "ซึ่งเป็นตารางในเอกสาร" not in user_message:
        system_instruction += (
            "รอบนี้ต้องกรอกเฉพาะช่องใน formfields ของหัวข้อปัจจุบันเท่านั้น\n"
            "- ตอบเป็นบรรทัด ชื่อช่อง: ค่า เฉพาะช่องที่อยู่ใน formfields\n"
            "- ห้ามใส่ค่าลงช่อง/หัวข้ออื่น ห้ามเดา id นอกรายการ\n"
            "- ถ้าเป็นหัวข้อแผนภาพและผู้ใช้ยังไม่เลือกชนิดรูป "
            "choices ต้องเป็น [\"สร้างแผนภาพ\", \"เขียนเป็นข้อความ\", \"วาด/อัปโหลดรูป\"]\n\n"
        )
    # กติกาตารางใส่เฉพาะรอบที่ผู้ใช้กำลังกรอกตาราง
    if "ซึ่งเป็นตารางในเอกสาร" in user_message:
        system_instruction += (
            "รอบนี้เป็นตารางในเอกสารของหัวข้อปัจจุบันเท่านั้น — ต้องเป๊ะกับ id ใน formfields\n"
            "- ห้ามตอบเป็นบรรทัด ชื่อช่อง: ค่า\n"
            "- ห้ามข้ามหัวข้ออื่น ห้ามแต่งคน/ตัวเลขที่ไม่มีในบริบท\n"
            "- ตอบสั้น 1 ประโยค + ตาราง Markdown สั้น ๆ (ไม่เกิน 3-5 แถวถ้าไม่จำเป็นมากกว่านี้)\n"
            "- ต้องแนบ formtable ทุกครั้ง โดย values ใช้เฉพาะ id จาก formfields ของรอบนี้เท่านั้น "
            "ครบทุก id ที่กรอกได้ ห้ามใส่ id ของตารางอื่น/ปีอื่น\n"
            "- จำนวนคอลัมน์ใน rows = columns และทุกคีย์ใน values ต้องมีใน formfields\n"
            "- ห้ามใส่คำว่า \"ค่า\" / โปรดระบุ / ตัวอย่างลง values\n"
            "- choices พอดี 3 ข้อ: "
            "[\"ใส่ตารางนี้ลงเอกสาร\", \"ปรับตารางใหม่\", \"ไปข้อถัดไป\"]\n"
            "- แผนดำเนินงานคอลัมน์ได้แค่: ปี, กิจกรรม, เดือน 1-12, ร้อยละ "
            "ห้ามคอลัมน์อื่น ปีละหนึ่งแถว ช่องเดือนใส่ / เฉพาะเดือนที่ทำ\n"
            "โครง formtable (อย่าลอกข้อความตัวอย่าง):\n"
            "```formtable\n"
            '{"title": "ชื่อตาราง", '
            '"columns": ["คอลัมน์1", "คอลัมน์2"], '
            '"rows": [["ข้อมูลจริง1", "ข้อมูลจริง2"]], '
            '"values": {"idจากformfields": "ข้อมูลจริง"}}\n'
            "```\n\n"
        )
    # ค่าที่กรอกไว้แล้วสำคัญกว่าตัวเนื้อหาเอกสารเปล่า ๆ เพราะเป็นข้อมูลจริงของโครงการนี้
    # รวมค่าที่เพิ่งพิมพ์บนหน้าเว็บยังไม่กดบันทึก ด้วย ไม่งั้นชื่อโครงการที่เพิ่งตั้งจะไม่ถึง AI
    live_filename = (payload.form_filename or "").strip() or None
    live_values = payload.form_values if isinstance(payload.form_values, dict) else None
    filled_context = filled_form_context(uploaded_files, live_filename, live_values)
    if filled_context:
        system_instruction += (
            "ค่าที่ผู้ใช้กรอกลงแบบฟอร์มไปแล้วเป็นข้อมูลจริงของโครงการนี้ "
            "ต้องเอามาคำนวณตัวเลือก 3 ข้อและคำตอบของหัวข้อปัจจุบันให้ต่อเนื่อง "
            "ทุกค่าที่เขียนต้องสอดคล้องกับชุดนี้ ห้ามเขียนขัดกันเอง "
            "ห้ามใช้บริบทนี้เป็นเหตุข้ามไปหัวข้ออื่น:\n\n"
            + filled_context
            + "\n\n"
        )

    # นักวิจัยที่ยืนยันจากทะเบียนมาก่อน ดีกว่าชื่อล็อกอิน (ชื่อล็อกอินอาจไม่ตรงฐาน)
    researcher_id = payload.researcher_id if getattr(payload, "researcher_id", None) else None
    researcher_name = (payload.researcher_name or "").strip() or (user.full_name or "").strip()
    # ชุดรู้รวมจากหน้าเว็บ — คนแรกเป็นหัวหน้า คนอื่นเป็นผู้ร่วม (สูงสุด 3)
    team_members = []
    raw_team = getattr(payload, "researchers", None) or []
    for row in raw_team:
        if hasattr(row, "model_dump"):
            row = row.model_dump()
        if not isinstance(row, dict):
            continue
        team_members.append(row)
        if len(team_members) >= 3:
            break
    if not team_members and (researcher_id or researcher_name):
        team_members = [{
            "users_id": researcher_id,
            "full_name": researcher_name,
            "display_name": researcher_name,
        }]
    if team_members:
        lead = team_members[0]
        researcher_id = lead.get("users_id") or researcher_id
        researcher_name = (
            (lead.get("full_name") or lead.get("display_name") or "").strip()
            or researcher_name
        )

    from controllers.form_controller import extract_project_title as read_project_title
    project_title = read_project_title(uploaded_files, live_filename, live_values)
    if project_title:
        system_instruction += build_project_title_context(
            researcher_name, project_title, live_filename or ""
        )

    # ตอนกรอกฟอร์ม / มีชุดรู้รวม — แพ็ก Skills ของทุกคนให้ AI (เปลี่ยนทีมแล้วแพ็กใหม่)
    filling_form = bool(live_filename) or ("ขอกรอกส่วน" in user_message)
    if filling_form or len(team_members) > 1:
        team_source = build_team_source_context(team_members) if team_members else ""
        if team_source:
            system_instruction += team_source
        elif filling_form:
            form_source = build_form_source_context(researcher_name, researcher_id)
            if form_source:
                system_instruction += form_source
        if filling_form:
            # คลังตัวอย่างการเขียนตามประเภททุน (FF71 / ภายใน / ส่วนตัว) — ทุนภายนอกนอก FF ยังไม่มี
            style = build_proposal_style_context(live_filename or "", project_title or "")
            if style:
                system_instruction += style
            if re.search(r"เอกสารอ้างอิง|บรรณานุกรม|references?", user_message, re.I):
                system_instruction += build_references_context(researcher_name, project_title or "")

    # โหมดคิดของห้อง — จากคำขอหรือค่าที่บันทึกไว้
    ai_mode = _session_ai_mode(session, getattr(payload, "ai_mode", None))
    docs_only = ai_mode == "docs"

    # รายการไฟล์โปรเจกต์ — ส่งเสมอในห้องโปรเจกต์ กัน AI ตอบมั่วว่า "ไม่มีเอกสาร"
    wants_inventory = _looks_like_file_inventory_question(user_message)
    if (
        bound_folder_name
        and user_message.strip().lower() == bound_folder_name.strip().lower()
    ):
        wants_inventory = True
    if inventory_lines:
        system_instruction += (
            "\n\n===== คลังเอกสารของห้องนี้ (ข้อมูลจริงจากระบบ) =====\n"
            + "\n".join(inventory_lines)
            + "\n\nกติกาสำคัญ:\n"
            "- รายการด้านบนคือเอกสารที่มีจริง ห้ามตอบว่าไม่มีเอกสาร/ไม่มีโฟลเดอร์ "
            "ถ้ามีรายการไฟล์อยู่\n"
            "- ถ้าผู้ใช้ถามว่ามีเอกสารอะไร / ในโฟลเดอร์มีอะไร "
            "ให้ตอบเป็นรายชื่อไฟล์จากรายการนี้ทันที ภาษากำลังใจ สุภาพ เป็นภาษาไทย\n"
            "- ถ้าผู้ใช้พิมพ์ชื่อโฟลเดอร์ที่ผูกไว้ (เช่น ชื่อโฟลเดอร์ปัจจุบัน) "
            "ให้ถือว่าถามถึงคลังนี้ ไม่ใช่บอกว่าหาไม่เจอ\n"
            "===== จบคลังเอกสาร =====\n"
        )

    if docs_only:
        scope_label = (
            f"โฟลเดอร์ «{bound_folder_name}»"
            if bound_folder_name
            else "เอกสารที่อัปโหลด/เลือกในห้องนี้"
        )
        system_instruction += (
            "\n\n===== โหมดคิด: ตามเอกสาร (docs) — บังคับอ้างอิงทุกข้อ =====\n"
            f"ขอบเขตบังคับ: {scope_label}\n"
            "กติกาเข้มงวด:\n"
            "- ตอบและวิเคราะห์จากเอกสารในขอบเขตนี้เท่านั้น\n"
            "- ห้ามแต่งข้อเท็จจริงจากความรู้ภายนอก/อินเทอร์เน็ตที่ไม่มีในเอกสาร\n"
            "- ถ้าเอกสารไม่มีคำตอบ ให้บอกตรง ๆ ว่าในเอกสารไม่มีข้อมูลนั้น "
            "แล้วแนะนำให้อัปไฟล์เพิ่มหรือสลับไปโหมดทั่วไป\n"
            "- ผู้ใช้อัปโหลดเอกสารเอง — ทุกคำตอบที่มีเนื้อหา/ข้อเท็จจริง "
            "ต้องอ้างอิงในแชทครบทุกข้อ (ไม่ใส่ลงเอกสาร):\n"
            "  · ในข้อความแชท ใส่ [1] [2] … ท้ายทุกข้อ/ย่อหน้า\n"
            "  · แนบ ```sources``` ในแชท ทุกรอบที่มีเนื้อหา "
            "(file=ชื่อไฟล์จริง, note=หัวข้อ/ย่อหน้า)\n"
            "  · ค่าในแบบฟอร์ม (ชื่อช่อง: …) ห้ามมี [n] / sources / ชื่อไฟล์อ้างอิง\n"
            "  · ถ้ามีหลายไฟล์ ให้กระจายการอ้างในแชทให้ตรงไฟล์ที่ใช้จริง\n"
            "===== จบโหมดตามเอกสาร =====\n"
        )
    else:
        system_instruction += (
            "\n\n===== โหมดคิด: ทั่วไป (general) =====\n"
            "กติกา:\n"
            "- หาข้อมูลและให้คำแนะนำจากความรู้ทั่วไป/ภายนอกได้ตามปกติ\n"
            "- ถ้ามีเอกสารอัปโหลดในห้องหรือโฟลเดอร์ที่ผูกไว้ ให้ใช้ประกอบด้วย "
            "และอ้างอิงด้วย [n] + ```sources``` เมื่อหยิบจากไฟล์\n"
            "- อย่าอ้างว่าอ่านจากไฟล์ถ้าไม่ได้ใช้ไฟล์จริง\n"
            "===== จบโหมดทั่วไป =====\n"
        )

    # ตอนกรอกฟอร์ม — ไม่ยัดเอกสารแบบฟอร์มทั้งใบ (กันมั่วข้ามหัวข้อ)
    # แต่แนบเอกสารอ้างอิงจากโฟลเดอร์/ห้อง ให้ใช้เป็นหลักฐานเขียนเนื้อหา
    # โหมด docs: แนบเอกสารเสมอเมื่อมี (ยกเว้นตอนกรอกฟอร์มใช้ชุดย่อ)
    attach_full_docs = bool(doc_contexts) and (not filling_form or wants_inventory)
    if attach_full_docs:
        if project_files and bound_folder_name:
            project_scope_note = (
                f"ห้องนี้ผูกกับโฟลเดอร์โปรเจกต์ «{bound_folder_name}» "
                "เอกสารที่ติดป้ายไฟล์โปรเจกต์ด้านล่างมาจากโฟลเดอร์นั้นเป็นหลัก "
                + (
                    "ตอบได้เฉพาะจากเอกสารเหล่านี้ "
                    if docs_only
                    else "ให้ตอบเจาะจงจากเอกสารเหล่านี้เป็นหลัก "
                )
            )
        elif project_files:
            project_scope_note = (
                "เอกสารที่ติดป้าย \"ไฟล์โปรเจกต์\" เป็นขอบเขตงานของโปรเจกต์นี้ "
                + (
                    "ตอบได้เฉพาะจากเอกสารเหล่านี้ "
                    if docs_only
                    else "ให้ตอบเจาะจงจากเอกสารเหล่านี้เป็นหลัก "
                )
            )
        else:
            project_scope_note = (
                "เอกสารด้านล่างคือไฟล์ที่อัปโหลดในห้องนี้ "
                + ("ตอบได้เฉพาะจากเอกสารเหล่านี้ " if docs_only else "")
            )
        cite_docs_note = (
            "\n\nบังคับ: ทุกข้อ/ทุกย่อหน้าที่ยกจากเอกสารด้านล่าง "
            "ต้องมี [n] และท้ายคำตอบต้องมี ```sources``` "
            "ระบุ file เป็นชื่อไฟล์จริงด้านบนครบทุก n\n"
            if docs_only
            else "\n\nเมื่อใช้ข้อมูลจากเอกสารด้านล่าง ให้ใส่ [n] และแนบ ```sources```\n"
        )
        system_instruction += (
            "ต่อไปนี้คือเนื้อหาของเอกสารที่ผู้ใช้งานได้อัปโหลดเข้าระบบ "
            + project_scope_note
            + "คุณต้องใช้ข้อมูลในเอกสารเหล่านี้ประกอบการวิเคราะห์และตอบคำถามของผู้ใช้อย่างเหมาะสม:\n\n"
            + "\n\n======================\n\n".join(doc_contexts)
            + cite_docs_note
            + "\nสำคัญ: หากผู้ใช้สั่งให้คุณแก้ไขข้อความ, เพิ่มเนื้อหา, ลบข้อความ หรือพิมพ์เอกสารต่อใน Word (.docx) "
            "คุณต้องตอบกลับผู้ใช้ตามปกติ และแนบรูปแบบ JSON บล็อกโค้ดเฉพาะด้านล่างนี้ไว้ในคำตอบของคุณด้วย เพื่อให้ระบบสามารถแก้ไขไฟล์ต้นฉบับได้:\n"
            "```edit_docx\n"
            "{\n"
            "  \"replacements\": [\n"
            "    {\"search\": \"ข้อความเก่าที่ต้องการแก้ไข หรือข้อความอ้างอิงเพื่อแก้ไข\", \"replace\": \"ข้อความใหม่ที่ต้องการเขียนทับ\"}\n"
            "  ]\n"
            "}\n"
            "```\n"
            "กติกาของฟิลด์ \"search\" ที่ต้องทำตามอย่างเคร่งครัด:\n"
            "1. ต้องเป็นข้อความที่มีอยู่จริงในเอกสารด้านบน คัดลอกมาทั้งท่อน ห้ามพิมพ์ขึ้นเองใหม่\n"
            "2. เนื้อหาที่เป็นตารางถูกแปลงมาให้อ่านโดยคั่นแต่ละช่องด้วยเครื่องหมาย | "
            "เครื่องหมายนี้ระบบใส่ให้เพื่อให้คุณดูออกว่าอะไรอยู่คอลัมน์ไหนเท่านั้น ไม่มีอยู่ในไฟล์จริง "
            "ห้ามใส่ | ลงในฟิลด์ search เด็ดขาด ให้เลือกมาเฉพาะข้อความในช่องเดียวที่ต้องการแก้\n"
            "3. ช่องเว้นว่างสำหรับกรอกในแบบฟอร์มเป็นจุดไข่ปลาเรียงยาว ให้ใส่ search "
            "เป็นข้อความหัวข้อที่อยู่ติดกันตามด้วยจุดไข่ปลา เช่น \"(ภาษาไทย) ......\" "
            "จำนวนจุดไม่ต้องเท่าของจริง ระบบเทียบให้เอง\n"
            "4. ถ้าจุดไหนหาข้อความอ้างอิงที่ชัดเจนไม่ได้ ให้ข้ามจุดนั้นไปแล้วบอกผู้ใช้ตรง ๆ "
            "ว่าต้องกรอกเองตรงไหน อย่าเดาข้อความ search ขึ้นมาเอง"
        )
    elif docs_only and not doc_contexts and not filling_form:
        system_instruction += (
            "โหมดตามเอกสาร แต่ยังไม่มีเอกสารในขอบเขตนี้ — "
            "ตอบสั้น ๆ ว่ายังไม่มีไฟล์ให้อ่าน "
            "แนะให้อัปโหลดหรือเลือกโฟลเดอร์ (/folder) "
            "ห้ามแต่งเนื้อหาจากความรู้ภายนอก\n\n"
        )
    elif filling_form:
        # เอกสารอ้างอิงจากโฟลเดอร์ — ไม่รวมไฟล์แบบฟอร์มที่กำลังกรอก
        # โหมด docs ให้งบใหญ่ขึ้น เพื่อให้มีเนื้อหาพออ้างอิงทุกข้อ
        FORM_REF_BUDGET = 14000 if docs_only else 9000
        FORM_REF_PER_DOC = 4500 if docs_only else 3200
        ref_blocks = []
        used = 0
        for block in doc_contexts:
            # ข้ามไฟล์แบบฟอร์มที่กำลังกรอก (กัน AI ลอกจุดไข่ปลา/โครงฟอร์ม)
            if live_filename and f"ชื่อไฟล์: {live_filename}" in block:
                continue
            chunk = block
            if len(chunk) > FORM_REF_PER_DOC:
                chunk = chunk[:FORM_REF_PER_DOC] + "\n...[ตัดท้ายเพื่อให้เหลือที่อ้างอิง]..."
            if used + len(chunk) > FORM_REF_BUDGET:
                remain = FORM_REF_BUDGET - used
                if remain < 400:
                    break
                chunk = chunk[:remain] + "\n...[ตัดท้ายเพราะงบอักขระเต็ม]..."
            ref_blocks.append(chunk)
            used += len(chunk)
            if used >= FORM_REF_BUDGET:
                break

        folder_note = (
            f"จากโฟลเดอร์ «{bound_folder_name}» "
            if bound_folder_name
            else "จากคลังโปรเจกต์/ห้องแชท "
        )
        if docs_only:
            system_instruction += (
                "กำลังกรอกแบบฟอร์มในโหมดตามเอกสาร — "
                f"ใช้เฉพาะค่าที่กรอกแล้ว + เอกสารอ้างอิง{folder_note}"
                "ห้ามดึงความรู้ภายนอกมาแต่ง ห้ามไล่หัวข้ออื่นเอง "
                "ห้ามลอกโครงแบบฟอร์ม/จุดไข่ปลาเป็นคำตอบ\n"
                "บังคับอ้างอิงในแชท: ข้อความคุยให้ใส่ [n] ทุกข้อ "
                "และท้ายคำตอบมี ```sources``` ระบุ file จริง — "
                "แต่บรรทัดชื่อช่อง: ค่า ที่ลงเอกสารต้องไม่มี [n]/sources\n"
            )
        else:
            system_instruction += (
                "กำลังกรอกแบบฟอร์มทีละหัวข้อ — ใช้ค่าที่กรอกแล้ว + แหล่งนักวิจัย "
                + (f"+ เอกสารอ้างอิง{folder_note}" if ref_blocks else "")
                + "หาภายนอกประกอบได้ถ้าจำเป็น แต่ต้องมีแหล่งจริง "
                "ห้ามไล่หัวข้ออื่นเอง ห้ามลอกโครงแบบฟอร์ม/จุดไข่ปลาเป็นคำตอบ\n"
            )
        if ref_blocks:
            system_instruction += (
                "\n===== เอกสารอ้างอิงสำหรับเขียนเนื้อหาแบบฟอร์ม =====\n"
                "ใช้เนื้อหาด้านล่างเป็นหลักฐานตอนเขียนหัวข้อวิชาการ "
                "(ความสำคัญ ที่มา ทบทวนวรรณกรรม วิธีวิจัย ฯลฯ)\n"
                "กฎอ้างอิง (อยู่ในแชทเท่านั้น):\n"
                "- ในข้อความคุย: ทุกข้อ 1. / 1.1 / ทุกย่อหน้า ใส่ [n] ท้ายข้อ\n"
                "- แนบ ```sources``` ก่อน choices ทุกครั้งที่มีเนื้อหา\n"
                "- แต่ละรายการใน sources ใส่ file=ชื่อไฟล์จริงจากด้านล่าง "
                "และ note=หัวข้อหรือย่อหน้าที่หยิบมา\n"
                "- ค่าที่จะลงแบบฟอร์ม (ชื่อช่อง: ค่า) ห้ามมี [n] ห้ามมี sources\n"
                + (
                    "- ห้ามใส่ url ภายนอกที่ไม่มีในเอกสาร\n"
                    "- ห้ามตอบเนื้อหาวิชาการในแชทโดยไม่มี sources\n\n"
                    if docs_only
                    else "- ถ้ามี URL/DOI ในเอกสารหรือแหล่งภายนอก ให้ใส่ใน url ด้วย\n\n"
                )
                + "\n\n----------\n\n".join(ref_blocks)
                + "\n===== จบเอกสารอ้างอิง =====\n\n"
            )
        else:
            system_instruction += (
                "ยังไม่มีเอกสารอ้างอิงในขอบเขตห้องนี้ — "
                + (
                    "โหมดตามเอกสาร: เขียนเท่าที่มีจากค่าที่กรอก/นักวิจัยเท่านั้น "
                    "ห้ามแต่งจากภายนอก แนะให้อัปเอกสารหรือ /folder ได้สั้น ๆ\n\n"
                    if docs_only
                    else "ถ้าเขียนจากความรู้ทั่วไปและไม่มี URL จริง ไม่ต้องแต่ง sources ปลอม — "
                    "แนะนำผู้ใช้อัปเอกสารเข้าโฟลเดอร์หรือผูก /folder ได้สั้น ๆ\n\n"
                )
            )
        
    # เอาเฉพาะข้อความที่ผู้ใช้พิมพ์เอง คำตอบของ AI มีชื่อผู้ร่วมวิจัยคนอื่นปนอยู่ในรายการอ้างอิง
    # ถ้าเอามาหาชื่อด้วย ระบบจะเข้าใจผิดว่ากำลังคุยถึงคนอื่นแล้วดึงผลงานผิดคนมาตอบ
    recent_messages = [log.message for log in reversed(logs[-13:-1]) if log.sender == "user"][:6]
    expert_context = build_expert_context(user_message, recent_messages)
    if expert_context:
        system_instruction += expert_context

    # สกิลเอกสารในเมนู / — /summarize /proofread /translate /format
    doc_skill_context = build_doc_skill_context(
        user_message,
        has_documents=bool(doc_contexts) or bool(project_sources),
    )
    if doc_skill_context:
        system_instruction += doc_skill_context

    # ตอนกรอกฟอร์มใช้ประวัติสั้น — ประวัติยาวทำให้โมเดลวนหัวข้อเก่าซ้ำ
    history_tail = logs[-6:] if filling_form else logs[-10:]
    chat_messages = []
    for log in history_tail:
        role = "user" if log.sender == "user" else "assistant"
        content = log.message or ""
        # ตัดคำสั่งระบบยาวในประวัติผู้ใช้ เหลือหัวข้อสั้น ๆ ให้โมเดลไม่วน
        if filling_form and role == "user" and content.startswith("ขอกรอกส่วน"):
            match = re.match(r'^(ขอกรอกส่วน\s*"[^"]+")', content)
            if match:
                content = match.group(1)
        chat_messages.append({
            "role": role,
            "content": content
        })

    from controllers.gpt_controller import query_gpt_with_usage
    response_text, usage = query_gpt_with_usage(system_instruction, chat_messages)

    doc_updated = False
    updated_filename = None
    edit_match = re.search(r"```edit_docx\n([\s\S]*?)\n```", response_text)
    if edit_match:
        try:
            edit_data = json.loads(edit_match.group(1).strip())
            replacements = edit_data.get("replacements", [])
            if replacements:
                docx_files = [fn for fn in uploaded_files if fn.endswith(".docx")]
                if docx_files:
                    target_docx = docx_files[-1]
                    applied = apply_docx_replacements(target_docx, replacements)
                    if applied:
                        doc_updated = True
                        updated_filename = target_docx
                    else:
                        # AI บอกว่ากรอกให้แล้วแต่ไฟล์ไม่ได้เปลี่ยนเลย ต้องบอกผู้ใช้ตามจริง
                        # ไม่งั้นจะไปเปิดไฟล์แล้วงงว่าทำไมยังว่างอยู่
                        response_text += (
                            "\n\nหมายเหตุ: ระบบยังเขียนข้อมูลลงไฟล์ Word ไม่ได้ "
                            "เพราะหาข้อความอ้างอิงที่ระบุมาไม่พบในเอกสาร "
                            "ลองบอกหัวข้อที่ต้องการกรอกให้ชัดเจนขึ้นอีกครั้งครับ"
                        )
        except Exception as json_err:
            print(f"Error parsing edit_docx JSON block: {json_err}")

    # บล็อก edit_docx เป็นคำสั่งให้ระบบแก้ไฟล์ ไม่ใช่คำตอบที่ผู้ใช้ต้องอ่าน
    # เดิมไม่ได้ตัดออก ผู้ใช้จึงเห็น JSON ทั้งก้อนโผล่ในแชท และถูกบันทึกลงประวัติด้วย
    # ตัดนอก if เพราะบางครั้ง AI เขียนบล็อกไม่ตรงรูปแบบ ระบบใช้ไม่ได้ แต่ก็ไม่ควรโชว์
    response_text = strip_system_blocks(response_text)

    bot_log = ChatLog(
        sender="bot",
        message=response_text,
        session_id=session_id,
        prompt_tokens=(usage or {}).get("prompt_tokens"),
        completion_tokens=(usage or {}).get("completion_tokens"),
    )
    db.add(bot_log)
    db.commit()

    return {
        "reply": response_text,
        "doc_updated": doc_updated,
        "updated_filename": updated_filename
    }

# บล็อกโค้ดที่เป็น "คำสั่งถึงระบบ" ไม่ใช่เนื้อหาที่ผู้ใช้ต้องอ่าน
# ตัดออกจากคำตอบก่อนส่งไปแสดงและก่อนบันทึกลงประวัติเสมอ
# (```choices / ```sources เป็นคนละเรื่อง หน้าเว็บ parse เอง จึงปล่อยไว้)
SYSTEM_BLOCK_RE = re.compile(
    r"```(?:edit_docx|json|javascript|js|typescript|ts|python|py|html|xml|yaml|yml)\s*\n?[\s\S]*?```\s*",
    re.IGNORECASE,
)
# JSON แก้เอกสารดิบที่หลุดมาโดยไม่มี fence
BARE_JSON_BLOCK_RE = re.compile(
    r"(?m)^\s*\{\s*\"(?:replacements|columns|values|search)\"[\s\S]*?\}\s*$"
)


# fence ไม่ระบุภาษา แต่ข้างในเป็นออบเจ็กต์ระบบ — ไม่ตัดอาร์เรย์คำถามแนะนำ
UNLABELED_JSON_OBJECT_FENCE_RE = re.compile(r"```\s*\n?\s*\{[\s\S]*?```", re.IGNORECASE)

JSON_FENCE_RE = re.compile(
    r"```json\s*([\s\S]*?)```",
    re.IGNORECASE,
)


def _looks_like_sources_payload(payload: str) -> bool:
    """JSON ใน ```json ที่เป็นรายการอ้างอิง — ต้องเก็บไว้ ห้ามตัดทิ้ง"""
    try:
        data = json.loads((payload or "").strip())
    except Exception:
        return False
    if not isinstance(data, list) or not data:
        return False
    hits = 0
    for row in data:
        if not isinstance(row, dict):
            continue
        keys = {str(k).lower() for k in row.keys()}
        if "n" in keys and ({"file", "label", "url", "note"} & keys):
            hits += 1
    return hits >= 1


def _looks_like_choices_payload(payload: str) -> bool:
    try:
        data = json.loads((payload or "").strip())
    except Exception:
        return False
    return isinstance(data, list) and data and all(isinstance(item, str) for item in data)


def _preserve_json_fences(text: str) -> str:
    """AI ชอบห่อ sources/choices ด้วย ```json — แปลงเป็น fence ที่หน้าเว็บรู้จักก่อนตัด json ทิ้ง"""

    def repl(match: re.Match) -> str:
        body = match.group(1) or ""
        if _looks_like_sources_payload(body):
            return f"```sources\n{body.strip()}\n```\n"
        if _looks_like_choices_payload(body):
            return f"```choices\n{body.strip()}\n```\n"
        return match.group(0)

    return JSON_FENCE_RE.sub(repl, text or "")


def strip_system_blocks(text: str) -> str:
    """เอาบล็อกคำสั่งของระบบ / JSON ดิบ ออกจากคำตอบ เหลือแต่ข้อความที่คุยกับผู้ใช้จริง ๆ"""
    # แปลง ```json ที่เป็น sources/choices ให้รอดก่อน แล้วค่อยตัด json อื่นทิ้ง
    cleaned = _preserve_json_fences(text or "")
    cleaned = SYSTEM_BLOCK_RE.sub("", cleaned)
    cleaned = UNLABELED_JSON_OBJECT_FENCE_RE.sub("", cleaned)
    cleaned = BARE_JSON_BLOCK_RE.sub("", cleaned)
    # ตัดบรรทัดว่างที่ค้างจากการลบบล็อก ไม่งั้นคำตอบมีช่องโหว่กลางข้อความ
    return re.sub(r"\n{3,}", "\n\n", cleaned).strip()


def filled_form_context(filenames: list, live_filename: Optional[str] = None, live_values: Optional[dict] = None) -> str:
    """สรุปค่าที่ผู้ใช้กรอกลงแบบฟอร์มไว้แล้ว เพื่อส่งให้ AI ใช้เขียนหัวข้อถัดไป

    ข้อเสนอโครงการวิจัยทั้งเล่มต้องเล่าเรื่องเดียวกัน วัตถุประสงค์ต้องล้อกับชื่อโครงการ
    ขอบเขตต้องครอบคลุมกลุ่มเป้าหมายที่ระบุไว้ แต่เดิม AI เห็นแค่บทสนทนา ไม่เห็นว่าช่องไหน
    กรอกอะไรไปแล้ว หัวข้อถัดไปจึงเขียนขึ้นมาใหม่ลอย ๆ ไม่ต่อกับของเดิม

    อ่านจากไฟล์ข้างเคียงที่ form_controller เขียนไว้ ไม่ได้เปิดไฟล์ Word ซ้ำ
    live_values คือค่าที่กำลังพิมพ์บนหน้าเว็บ ยังไม่บันทึกก็ต้องเห็น เพราะชื่อโครงการเพิ่งตั้ง
    """
    from controllers import form_controller

    names = list(filenames or [])
    if live_filename and live_filename not in names:
        names.append(live_filename)

    blocks = []
    for filename in names:
        if not str(filename).lower().endswith(".docx"):
            continue
        try:
            schema = form_controller.get_form_schema(filename)
        except Exception as err:
            print(f"อ่านค่าที่กรอกไว้ของ {filename} ไม่สำเร็จ: {err}")
            continue

        labels = {f["id"]: f.get("label") or f["id"] for f in schema.get("fields") or []}
        saved = dict(schema.get("values") or {})
        if live_filename and filename == live_filename and isinstance(live_values, dict):
            for key, value in live_values.items():
                text = str(value or "").strip()
                if text:
                    saved[str(key)] = text
        lines = []
        for field_id, value in saved.items():
            text = str(value or "").strip()
            # คีย์ที่ขึ้นต้นด้วยขีดล่างเป็นของระบบ (เช่น __rows) ไม่ใช่ค่าที่ผู้ใช้กรอก
            if not text or field_id.startswith("_"):
                continue
            label = labels.get(field_id)
            if not label:
                continue
            lines.append(f"- {label}: {text[:300]}")

        if lines:
            blocks.append(f"แบบฟอร์ม {filename} กรอกไว้แล้วดังนี้\n" + "\n".join(lines[:60]))

    return "\n\n".join(blocks)


def safe_upload_filename(name) -> str:
    """ชื่อไฟล์อาจมาจากภายนอก ต้องตัด path ทิ้งกัน ../ พาไปเขียนทับไฟล์นอกโฟลเดอร์ uploads"""
    base = os.path.basename(str(name or "").replace("\\", "/")).strip()
    base = re.sub(r'[<>:"/\\|?*\x00-\x1f]', "_", base)
    base = base.strip(". ")
    return base[:150] or "document.docx"


async def import_document(file: UploadFile, db: Session, session_id: Optional[int], user_id: int):
    return register_document(file.filename, await file.read(), db, session_id, user_id, file.content_type)


def register_document(
    filename: str,
    file_bytes: bytes,
    db: Session,
    session_id: Optional[int],
    user_id: int,
    content_type: Optional[str] = None,
    *,
    fresh_form: bool = False,
):
    """บันทึกไฟล์ลง uploads อ่านข้อความ แล้วผูกเข้าห้องแชทให้ AI ใช้งานต่อได้

    แยกออกมาจาก import_document เพื่อให้ทั้งไฟล์ที่ผู้ใช้อัปโหลดเองและแบบฟอร์ม
    ที่ระบบไปดึงมาให้ เดินผ่านขั้นตอนเดียวกันทั้งหมด จะได้ไม่มีพฤติกรรมสองแบบ

    fresh_form=True (กดให้ AI กรอกจากเมนูแบบฟอร์ม) — ล้างค่าที่กรอกไว้รอบก่อน
    แต่ถ้าไฟล์เดิมเนื้อหาเดียวกันจะไม่สแกนช่อง/แปลง PDF ซ้ำ
    """
    filename = safe_upload_filename(filename)

    if session_id is None:
        session_id = get_or_create_default_session(db, user_id).id
    else:
        get_owned_session(session_id, user_id, db)


    try:
        text = ""

        os.makedirs("uploads", exist_ok=True)
        file_path = os.path.join("uploads", filename)
        replaced = os.path.exists(file_path)
        same_bytes = False
        if replaced:
            try:
                with open(file_path, "rb") as existing:
                    # ใบเดิมเนื้อหาเดียวกัน — ไม่เขียนทับ (mtime ไม่ขยับ) ไม่แปลง PDF ซ้ำ
                    same_bytes = existing.read() == file_bytes
            except OSError:
                same_bytes = False

        from controllers import form_controller

        if not same_bytes:
            with open(file_path, "wb") as f:
                f.write(file_bytes)
            # อัปโหลดทับชื่อเดิม = เริ่มเอกสารฉบับใหม่ ต้องล้างค่าที่กรอกกับสำเนาต้นฉบับของไฟล์เก่าทิ้ง
            # ไม่งั้นหยิบแบบฟอร์มใบเดิมมาทำฉบับใหม่แล้วเปิดมาเจอข้อมูลที่กรอกไว้รอบก่อน
            if replaced:
                form_controller.reset_form_state(filename)
        elif fresh_form:
            # เปิดใบเดิมซ้ำเพื่อกรอกใหม่ — ล้างค่าอย่างเดียว คง schema ไว้ให้โหลดเร็ว
            form_controller.clear_form_values(filename)

        if filename.endswith(".pdf") or content_type == "application/pdf":
            reader = PdfReader(io.BytesIO(file_bytes))
            for page in reader.pages:
                text += page.extract_text() or ""
        elif filename.endswith(".docx") or content_type == "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
            # แบบฟอร์มมีคำตอบคงที่ ไม่ต้องแกะข้อความทั้งใบตอนเปิด (ช้ากับไฟล์ใหญ่)
            # เก็บชื่อไฟล์พอให้ผ่านเกณฑ์ "มีข้อความ" — ช่องกรอกมาจาก schema อยู่แล้ว
            if fresh_form:
                text = f"แบบฟอร์ม: {filename}"
            else:
                text = extract_document_text(Document(io.BytesIO(file_bytes)))

            # หน้ากระดาษเว็บใช้ React/docx ไม่รอ PDF — แปลงทีหลังในพื้นหลัง
            pdf_path = os.path.splitext(file_path)[0] + ".pdf"
            if same_bytes and os.path.exists(pdf_path):
                pass
            else:
                convert_docx_to_pdf_later(file_path, pdf_path)
        else:
            raise HTTPException(status_code=400, detail="ประเภทไฟล์ไม่รองรับ รองรับเฉพาะ .pdf และ .docx เท่านั้น")

        if not text.strip():
            raise HTTPException(status_code=400, detail="ไม่สามารถอ่านข้อความจากไฟล์นี้ได้ หรือไฟล์ว่างเปล่า")

    except HTTPException as he:
        raise he
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"เกิดข้อผิดพลาดในการอ่านไฟล์: {str(e)}")
        
    char_count = len(text)
    word_count = len(text.split())
    preview = text[:500] + "..." if char_count > 500 else text
    
    session = db.query(ChatSession).filter(ChatSession.id == session_id).first()
    rename_new_chat_session(session, f"{FILE_UPLOAD_PREFIX}{filename}{FILE_UPLOAD_SUFFIX}", db)
        
    user_log_message = f"{FILE_UPLOAD_PREFIX}{filename}{FILE_UPLOAD_SUFFIX}"
    user_log = ChatLog(sender="user", message=user_log_message, session_id=session_id)
    db.add(user_log)
    db.commit()

    # .docx ในระบบนี้ส่วนใหญ่เป็นแบบฟอร์มทุน — ห้ามยิง GPT ถามเอกสารทั่วไป
    # (ช้าจนแชทดูนิ่ง และได้คำถามไม่เกี่ยวกับการกรอกฟอร์ม)
    # ให้ขึ้นทางเลือกเริ่มกรอกทันที หน้าเว็บจะเปิดแผงขวาแล้วเริ่มถามทีละหัวข้อ
    if filename.endswith(".docx"):
        # ไม่โชว์รายการทุกส่วนของแบบฟอร์ม — หน้าเว็บเริ่มถามข้อแรกเอง
        response_text = (
            f"เปิดแบบฟอร์ม **{filename}** แล้วครับ "
            "เริ่มถามทีละข้อให้เลย กดตัวเลือกในแชทได้ทันที\n\n"
            "```choices\n"
            "[\n"
            "  \"รู้รวมจากทะเบียนนักวิจัย\",\n"
            "  \"ปรับใหม่อีกแบบ\",\n"
            "  \"ไปข้อถัดไป\"\n"
            "]\n"
            "```"
        )
    else:
        try:
            system_instruction = (
                "คุณคือผู้ช่วย AI ของบริการ AI Mentor ทำหน้าที่วิเคราะห์เอกสารและตอบคำถาม\n"
                "โปรดเขียนข้อความทักทายสั้นๆ ว่าคุณได้อ่านเอกสารนี้เรียบร้อยแล้ว และอธิบายเป็นภาพรวมสั้นๆ (ไม่เกิน 2 ประโยค) ว่าเอกสารนี้เกี่ยวกับอะไร\n"
                "ห้ามใช้อิโมจิในข้อความทักทายเด็ดขาด\n\n"
                "สำคัญมาก: คุณต้องแนะนำคำถามติดตามที่เกี่ยวข้องกับเอกสารฉบับนี้จำนวน 3 คำถาม "
                "ที่ผู้ใช้น่าจะอยากถาม โดยแนบมาในรูปแบบ JSON บล็อกโค้ดด้านล่างนี้ไว้ท้ายสุดคำตอบ "
                "(คำถามแต่ละข้อสั้นกระชับ ดึงจากเนื้อหาในเอกสาร):\n"
                "```choices\n"
                "[\n"
                "  \"คำถามแนะนำที่ 1\",\n"
                "  \"คำถามแนะนำที่ 2\",\n"
                "  \"คำถามแนะนำที่ 3\"\n"
                "]\n"
                "```\n\n"
            )
            chat_messages = [
                {
                    "role": "user",
                    "content": f"ต่อไปนี้คือเนื้อหาของเอกสารชื่อ {filename}:\n\n{text[:6000]}\n\nโปรดทักทายและแนะนำคำถามที่จะถามเกี่ยวกับเอกสารนี้ตามเงื่อนไขที่กำหนด"
                }
            ]
            from controllers.gpt_controller import query_gpt
            response_text = query_gpt(system_instruction, chat_messages)
        except Exception as gpt_err:
            print(f"Error querying GPT for upload choices: {gpt_err}")
            response_text = (
                f"ผมได้อ่านไฟล์ **{filename}** เรียบร้อยแล้วครับ\n\n"
                "```choices\n"
                "[\n"
                "  \"สรุปเนื้อหาสำคัญของเอกสารนี้\",\n"
                "  \"มีประเด็นอะไรที่น่าสนใจในเอกสารนี้บ้าง\",\n"
                "  \"วิเคราะห์เอกสารนี้ให้หน่อย\"\n"
                "]\n"
                "```"
            )
    
    bot_log = ChatLog(sender="bot", message=response_text, session_id=session_id)
    db.add(bot_log)
    db.commit()
    
    return {
        "filename": filename,
        "file_url": f"/aimentor/uploads/{filename}",
        "reply": response_text
    }

FORMS_API_BASE = os.getenv("URU_FORMS_API_BASE", "https://research.uru.ac.th/api").rstrip("/")
FORM_CACHE_DIR = os.path.join("uploads", "_form_cache")
# ต้นฉบับที่มากับโปรเจกต์ — เปิดฟอร์มในเครื่องได้ทันที ไม่รอโหลดจากเว็บ สวพ.
LOCAL_FORM_DIRS = (
    os.path.join("tools", "formgen", "sources", "api"),
    "uploads",
    FORM_CACHE_DIR,
)


def _form_cache_paths(form_id: int) -> tuple[str, str]:
    return (
        os.path.join(FORM_CACHE_DIR, f"{form_id}.docx"),
        os.path.join(FORM_CACHE_DIR, f"{form_id}.meta.json"),
    )


def _norm_form_key(value: str) -> str:
    return re.sub(r"\s+", "", (value or "").lower())


def _stem_title(path: str) -> str:
    return os.path.splitext(os.path.basename(path))[0]


_FORMS_STATE_PATH = os.path.join("tools", "formgen", "forms_state.json")
_forms_state_cache: Optional[dict] = None


def _forms_state() -> dict:
    global _forms_state_cache
    if _forms_state_cache is not None:
        return _forms_state_cache
    try:
        with open(_FORMS_STATE_PATH, "r", encoding="utf-8") as f:
            data = json.load(f)
        _forms_state_cache = data if isinstance(data, dict) else {}
    except Exception:
        _forms_state_cache = {}
    return _forms_state_cache


def _locate_named_docx(filename: str) -> Optional[str]:
    name = os.path.basename(filename or "")
    if not name.lower().endswith(".docx"):
        name = f"{name}.docx" if name else ""
    if not name:
        return None
    for folder in LOCAL_FORM_DIRS:
        path = os.path.join(folder, name)
        if os.path.exists(path) and os.path.getsize(path) > 0:
            return path
    return None


def _find_local_form_path(title: str, form_id: Optional[int] = None) -> Optional[str]:
    """หา .docx ในเครื่องที่ตรงกับแบบฟอร์ม — ใช้ก่อนยิงเน็ต

    ลำดับ: แคชตาม id → ทะเบียน forms_state ตาม id → ชื่อไฟล์ตรงกับ title เป๊ะ
    (ห้ามจับแบบบรรจุคำ เพราะ FF71 / ภายใน / ภายนอก ชื่อคล้ายกัน)
    """
    if form_id is not None:
        cache_docx, _cache_meta = _form_cache_paths(form_id)
        if os.path.exists(cache_docx) and os.path.getsize(cache_docx) > 0:
            return cache_docx

        known = _forms_state().get(str(form_id)) or {}
        known_name = known.get("filename") or ""
        if known_name:
            found = _locate_named_docx(known_name)
            if found:
                return found

    key = _norm_form_key(title)
    if not key:
        return None

    for folder in LOCAL_FORM_DIRS:
        if not os.path.isdir(folder):
            continue
        try:
            names = os.listdir(folder)
        except OSError:
            continue
        for name in names:
            if not name.lower().endswith(".docx") or name.startswith("~$"):
                continue
            if _norm_form_key(_stem_title(name)) == key:
                return os.path.join(folder, name)
    return None


def _read_cached_research_form(form_id: int, remote_meta: Optional[dict] = None) -> Optional[tuple[bytes, dict]]:
    """ใช้ไฟล์ที่เคยดึงไว้แล้ว — ไม่ต้องดาวน์โหลดซ้ำ"""
    cache_docx, cache_meta = _form_cache_paths(form_id)
    if not (os.path.exists(cache_docx) and os.path.exists(cache_meta)):
        return None
    try:
        with open(cache_meta, "r", encoding="utf-8") as f:
            saved = json.load(f) or {}
        remote_meta = remote_meta or {}
        remote_size = remote_meta.get("file_size")
        if remote_size is not None and saved.get("file_size") not in (None, remote_size):
            return None
        if remote_meta.get("file_type") and (saved.get("file_type") or "docx").lower() != str(remote_meta.get("file_type")).lower():
            return None
        with open(cache_docx, "rb") as f:
            data = f.read()
        if not data:
            return None
        if remote_size is not None and len(data) != int(remote_size):
            return None
        meta = {
            "title": saved.get("title") or remote_meta.get("title") or f"form-{form_id}",
            "file_type": saved.get("file_type") or remote_meta.get("file_type") or "docx",
            "file_size": saved.get("file_size") if saved.get("file_size") is not None else len(data),
            "file_available": True,
        }
        return data, meta
    except Exception as err:
        print(f"Form cache read skipped ({form_id}): {err}")
        return None


def _write_cached_research_form(form_id: int, file_bytes: bytes, meta: dict) -> None:
    try:
        os.makedirs(FORM_CACHE_DIR, exist_ok=True)
        cache_docx, cache_meta = _form_cache_paths(form_id)
        with open(cache_docx, "wb") as f:
            f.write(file_bytes)
        with open(cache_meta, "w", encoding="utf-8") as f:
            json.dump(
                {
                    "form_id": form_id,
                    "title": meta.get("title"),
                    "file_type": meta.get("file_type") or "docx",
                    "file_size": meta.get("file_size") if meta.get("file_size") is not None else len(file_bytes),
                    "sha256": hashlib.sha256(file_bytes).hexdigest(),
                },
                f,
                ensure_ascii=False,
            )
    except Exception as err:
        print(f"Form cache write skipped ({form_id}): {err}")


def _load_local_form_bytes(title: str, form_id: int) -> Optional[tuple[bytes, dict]]:
    path = _find_local_form_path(title, form_id)
    if not path:
        return None
    try:
        with open(path, "rb") as f:
            data = f.read()
        if not data:
            return None
        stem = _stem_title(path)
        # ถ้าเจอจาก cache ตาม id แต่ชื่อที่ส่งมาว่าง ใช้ชื่อไฟล์ในแคช
        use_title = (title or "").strip() or stem
        meta = {
            "title": use_title,
            "file_type": "docx",
            "file_size": len(data),
            "file_available": True,
        }
        # ผูกเข้า cache ตาม id ด้วย จะได้รอบถัดไปเจอทันทีแม้ชื่อไม่ตรง
        if not path.startswith(FORM_CACHE_DIR):
            _write_cached_research_form(form_id, data, meta)
        print(f"Import form {form_id} from local file: {path}")
        return data, meta
    except OSError as err:
        print(f"Local form read failed ({path}): {err}")
        return None


def import_research_form(
    form_id: int,
    db: Session,
    session_id: Optional[int],
    user_id: int,
    title: Optional[str] = None,
):
    """เปิดแบบฟอร์มเข้าห้องแชทให้ AI กรอก — ใช้ไฟล์ในเครื่องก่อน ไม่งั้นค่อยดึงจาก สวพ.

    ต้องเอาไฟล์เข้ามาอยู่ในระบบก่อน AI ถึงจะกรอกข้อมูลลงไปได้
    เพราะกลไกแก้ไขเอกสาร (edit_docx) ทำงานกับไฟล์ในโฟลเดอร์ uploads เท่านั้น
    """
    hint_title = (title or "").strip()
    file_bytes = None
    meta: dict = {}

    # 1) ไฟล์ในเครื่อง / แคช — ไม่รอเน็ต (สำคัญตอนรัน local)
    local = _load_local_form_bytes(hint_title, form_id)
    if local:
        file_bytes, meta = local
    else:
        cached = _read_cached_research_form(form_id)
        if cached:
            file_bytes, meta = cached

    # 2) ไม่มีในเครื่อง → ดึงจาก API สวพ.
    if file_bytes is None:
        try:
            with httpx.Client(timeout=60.0, follow_redirects=True) as client:
                meta_res = client.get(f"{FORMS_API_BASE}/forms/{form_id}")
                if meta_res.status_code == 404:
                    raise HTTPException(status_code=404, detail="ไม่พบแบบฟอร์มนี้ในระบบของ สวพ.")
                meta = ((meta_res.json() or {}).get("data")) or {}

                if not meta.get("file_available"):
                    raise HTTPException(status_code=404, detail="ไฟล์แบบฟอร์มนี้ไม่มีอยู่บนเซิร์ฟเวอร์ของ สวพ.")

                # ลองจับคู่ชื่อจาก API กับไฟล์ในเครื่องอีกครั้ง (กรณี frontend ส่งชื่อไม่ครบ)
                api_title = (meta.get("title") or hint_title or "").strip()
                local = _load_local_form_bytes(api_title, form_id)
                if local:
                    file_bytes, meta = local
                else:
                    file_res = client.get(f"{FORMS_API_BASE}/forms/{form_id}/download")
                    if file_res.status_code != 200 or not file_res.content:
                        raise HTTPException(status_code=502, detail="ดาวน์โหลดไฟล์แบบฟอร์มไม่สำเร็จ")
                    file_bytes = file_res.content
                    _write_cached_research_form(form_id, file_bytes, meta)
        except HTTPException:
            raise
        except Exception as ex:
            print(f"Import research form failed: {ex}")
            raise HTTPException(status_code=502, detail="เชื่อมต่อระบบแบบฟอร์มของ สวพ. ไม่สำเร็จ โปรดลองใหม่อีกครั้ง")

    extension = (meta.get("file_type") or "docx").lower()
    if extension != "docx":
        raise HTTPException(status_code=400, detail="รองรับเฉพาะแบบฟอร์มที่เป็นไฟล์ Word เท่านั้น")

    doc_title = (meta.get("title") or hint_title or f"form-{form_id}").strip()
    return register_document(
        f"{doc_title}.{extension}",
        file_bytes,
        db,
        session_id,
        user_id,
        fresh_form=True,
    )


def get_document_content(filename: str):
    file_path = os.path.join("uploads", filename)
    if not os.path.exists(file_path):
        raise HTTPException(status_code=404, detail="ไม่พบเอกสารนี้บนเซิร์ฟเวอร์")
        
    try:
        with open(file_path, "rb") as f:
            file_bytes = f.read()
            
        text = ""
        if filename.endswith(".pdf"):
            reader = PdfReader(io.BytesIO(file_bytes))
            for page in reader.pages:
                text += page.extract_text() or ""
        elif filename.endswith(".docx"):
            import mammoth
            from lxml import html
            doc_io = io.BytesIO(file_bytes)
            result = mammoth.convert_to_html(doc_io)
            raw_html = result.value
            
            try:
                raw_html = raw_html.replace("\U0001F5C6", "\u2610").replace("\u2B1C", "\u2610")
                doc = html.fragment_fromstring(raw_html, create_parent="div")
                list_counter = 0
                bullet_symbols = ("\u2610", "\U0001F5C6", "\u2B1C", "\u25CB", "\u2B58", "\u25A1", "\u2714", "\u2611", "\u2612", "\u25A2", "\u2610")
                
                for el in doc.iter():
                    text = el.text or ""
                    if not text and len(el) > 0:
                        text = "".join(child.text or "" for child in el.iter())
                    
                    if "ส่วนที่" in text:
                        list_counter = 0
                        
                    if el.tag == "li":
                        parent = el.getparent()
                        if parent is not None and parent.tag == "ol":
                            list_counter += 1
                            el.set("value", str(list_counter))
                            
                    if el.tag in ("p", "td", "li"):
                        el_text = el.text or ""
                        target_el = el
                        if not el_text and len(el) > 0:
                            first_child = el[0]
                            el_text = first_child.text or ""
                            target_el = first_child
                        
                        if el_text:
                            stripped = el_text.lstrip(" \t\xa0")
                            num_spaces = len(el_text) - len(stripped)
                            if num_spaces > 0:
                                num_tabs = el_text[:num_spaces].count("\t")
                                padding = (num_spaces - num_tabs) * 6 + num_tabs * 24
                                
                                target_el.text = stripped
                                current_style = el.get("style") or ""
                                el.set("style", f"padding-left: {padding}px; {current_style}")
                            
                    if el.tag == "p":
                        stripped_text = text.strip()
                        if stripped_text.startswith(bullet_symbols):
                            current_style = el.get("style") or ""
                            el.set("style", f"padding-left: 28px; margin-left: 4px; {current_style}")
                            
                text = html.tostring(doc, encoding="utf-8").decode("utf-8")
            except Exception as pe:
                print("Error post-processing DOCX HTML:", pe)
                text = raw_html
        else:
            raise HTTPException(status_code=400, detail="ประเภทไฟล์ไม่รองรับ")
            
        return {
            "filename": filename,
            "text": text,
            "file_url": f"/aimentor/uploads/{filename}"
        }
    except HTTPException as he:
        raise he
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"เกิดข้อผิดพลาดในการดึงเนื้อหาเอกสาร: {str(e)}")
