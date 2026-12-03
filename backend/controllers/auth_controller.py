"""
ระบบสมัครสมาชิก / เข้าสู่ระบบ
รหัสผ่านเก็บเป็น bcrypt hash เท่านั้น ไม่เก็บรหัสจริงลงฐานข้อมูล
ตัว token เป็น JWT อายุ 7 วัน ฝั่งเบราว์เซอร์เก็บไว้ใน localStorage
"""
import datetime
import os
import re
import secrets
from typing import Optional

import bcrypt
import jwt
from dotenv import load_dotenv
from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from database import get_db
from models import User

load_dotenv()

JWT_ALGORITHM = "HS256"
TOKEN_EXPIRE_DAYS = 7
# bcrypt รับรหัสผ่านได้สูงสุด 72 ไบต์ ยาวกว่านั้นมันจะตัดทิ้งเงียบ ๆ
MAX_PASSWORD_BYTES = 72
MIN_PASSWORD_LENGTH = 6

# ปิดการสมัครสมาชิกได้ด้วย ALLOW_REGISTRATION=false ใน .env หลังสร้างบัญชีครบแล้ว
ALLOW_REGISTRATION = os.getenv("ALLOW_REGISTRATION", "true").strip().lower() != "false"


def get_default_budget_usd():
    """
    งบค่า AI ที่ผู้ใช้ใหม่ได้รับ หน่วยเป็นดอลลาร์ ตั้งใน .env เช่น
      DEFAULT_USER_BUDGET_USD=1
    ไม่ตั้งหรือตั้งเป็นค่าว่าง = ไม่จำกัด (เหมือนพฤติกรรมเดิมก่อนมีระบบโควตา)
    """
    raw = os.getenv("DEFAULT_USER_BUDGET_USD", "").strip()
    if not raw:
        return None
    try:
        return float(raw)
    except ValueError:
        print(f"DEFAULT_USER_BUDGET_USD is not a number ({raw!r}), treating as unlimited")
        return None

_SECRET_FILE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), ".jwt_secret")


def _load_jwt_secret() -> str:
    """
    ใช้ JWT_SECRET จาก .env ถ้าตั้งไว้
    ถ้าไม่ได้ตั้ง จะสุ่มขึ้นมาแล้วเก็บลงไฟล์ .jwt_secret เพื่อให้ค่าคงเดิมหลัง restart
    (ถ้าสุ่มใหม่ทุกครั้งที่รีสตาร์ต ผู้ใช้ทุกคนจะหลุด login ทันที)
    """
    secret = os.getenv("JWT_SECRET", "").strip()
    if secret:
        return secret

    if os.path.exists(_SECRET_FILE):
        with open(_SECRET_FILE, "r", encoding="utf-8") as f:
            saved = f.read().strip()
        if saved:
            return saved

    generated = secrets.token_urlsafe(48)
    try:
        with open(_SECRET_FILE, "w", encoding="utf-8") as f:
            f.write(generated)
        print(f"JWT: created a new signing key at {_SECRET_FILE}")
    except Exception as e:
        print(f"JWT: could not save the signing key ({e}). Users will be logged out on restart.")
    return generated


JWT_SECRET = _load_jwt_secret()
bearer_scheme = HTTPBearer(auto_error=False)


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(password: str, password_hash: str) -> bool:
    try:
        return bcrypt.checkpw(password.encode("utf-8"), password_hash.encode("utf-8"))
    except ValueError:
        # hash ในฐานข้อมูลเสียรูปแบบ ให้ถือว่ารหัสผ่านไม่ถูกต้อง
        return False


def create_access_token(user: User) -> str:
    now = datetime.datetime.now(datetime.timezone.utc)
    payload = {
        "sub": str(user.id),
        "username": user.username,
        "iat": now,
        "exp": now + datetime.timedelta(days=TOKEN_EXPIRE_DAYS),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


def build_auth_response(user: User) -> dict:
    return {
        "access_token": create_access_token(user),
        "user": {
            "id": user.id,
            "username": user.username,
            "email": user.email,
            "full_name": user.full_name,
        },
    }


def validate_password(password: str):
    if len(password) < MIN_PASSWORD_LENGTH:
        raise HTTPException(
            status_code=400,
            detail=f"รหัสผ่านต้องมีอย่างน้อย {MIN_PASSWORD_LENGTH} ตัวอักษร",
        )
    if len(password.encode("utf-8")) > MAX_PASSWORD_BYTES:
        raise HTTPException(status_code=400, detail="รหัสผ่านยาวเกินไป")


def validate_email(email: str) -> str:
    """เช็คแค่รูปแบบพอ ไม่จำกัดว่าต้องเป็น gmail เพราะบุคลากรส่วนใหญ่ใช้อีเมล @uru.ac.th"""
    email = email.strip().lower()
    if not email:
        raise HTTPException(status_code=400, detail="กรุณากรอกอีเมล")
    if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[a-z]{2,}", email):
        raise HTTPException(status_code=400, detail="รูปแบบอีเมลไม่ถูกต้อง")
    return email


# ชื่อ-นามสกุลบังคับเป็นภาษาไทย — อนุญาตตัวอักษรไทย วรรณยุกต์ ช่องว่าง และขีด/จุดคั่นชื่อ
_THAI_NAME_CHARS = re.compile(r"^[\u0E00-\u0E7F\s.\-]+$")
_HAS_THAI = re.compile(r"[\u0E00-\u0E7F]")


def validate_full_name(full_name: str) -> str:
    full_name = re.sub(r"\s+", " ", full_name or "").strip()
    if len(full_name) < 2:
        raise HTTPException(status_code=400, detail="กรุณากรอกชื่อ-นามสกุล")
    if not _HAS_THAI.search(full_name):
        raise HTTPException(status_code=400, detail="กรุณากรอกชื่อ-นามสกุลเป็นภาษาไทย")
    if re.search(r"[A-Za-z]", full_name):
        raise HTTPException(status_code=400, detail="ชื่อ-นามสกุลต้องเป็นภาษาไทยเท่านั้น ไม่ใส่ภาษาอังกฤษ")
    if not _THAI_NAME_CHARS.fullmatch(full_name):
        raise HTTPException(status_code=400, detail="ชื่อ-นามสกุลใช้ได้เฉพาะตัวอักษรไทย")
    return full_name


# ชื่อมหาวิทยาลัยแบบเต็ม ห้ามย่อเป็น "มรอ." หรือ "มหาลัย" ตอนโชว์ในหน้าเว็บ
URU_FULL_NAME = "มหาวิทยาลัยราชภัฏอุตรดิตถ์"


def build_welcome_details(full_name: str) -> dict:
    """
    ทักทายด้วยชื่อ แล้วลองค้นในฐานข้อมูลผู้เชี่ยวชาญ มรอ. ว่าเจอตัวจริงไหม
    คืนเป็นฟิลด์แยก ไม่ใช่ข้อความก้อนเดียว หน้าแชทจะได้จัดเป็นรายการสวย ๆ เองได้
    (ชื่อเต็ม, ตำแหน่ง/คณะ/มหาวิทยาลัย, ความเชี่ยวชาญทุกด้านไม่ตัดทอน, จำนวนผลงานวิจัย)
    ค้นไม่เจอ หรือ API มีปัญหา (ยังไม่ตั้ง token, เน็ตล่ม ฯลฯ) ก็ยังทักทายได้ปกติ
    แค่ไม่มีฟิลด์ข้างล่างให้โชว์ — ฟีเจอร์นี้เป็นของเสริม ห้ามทำให้หน้าแชทพังหรือใช้งานไม่ได้
    """
    greeting = f"ยินดีต้อนรับ {full_name}"
    try:
        from skills.directory import lookup_by_name

        result = lookup_by_name(full_name)
    except Exception as ex:
        print(f"build_welcome_details: expert lookup skipped ({ex})")
        result = {"found": False}

    if not result.get("found"):
        return {"greeting": greeting, "found": False, "full_name": full_name, "interests": [], "total_works": 0}

    portfolio = result["portfolio"]
    profile = portfolio["profile"]
    return {
        "greeting": greeting,
        "found": True,
        # ใช้ชื่อตามที่บันทึกไว้ในฐานข้อมูลผู้เชี่ยวชาญ (สะกดถูกต้องตามทางการ) แทนชื่อที่ผู้ใช้พิมพ์เอง
        "full_name": profile.get("full_name") or full_name,
        "position": profile.get("position") or None,
        "faculty": profile.get("faculty") or None,
        "unit": profile.get("unit") or None,
        "university": URU_FULL_NAME,
        # แสดงทั้งหมดที่มี ไม่ตัดเหลือแค่บางรายการ
        "interests": portfolio.get("interests") or [],
        "total_works": portfolio.get("total_works") or 0,
        "profile_url": profile.get("profile_url") or None,
    }


def welcome_info_for_user(user: User, db: Optional[Session] = None) -> dict:
    """
    คำทักทายของผู้ใช้ที่ login อยู่ตอนนี้ — หน้าแชทเรียกทุกครั้งที่เปิดแชทว่าง
    (ไม่ใช่แค่ตอนสมัครสมาชิกใหม่) จะได้เห็นข้อมูลผลงานวิจัยล่าสุดเสมอ ไม่ใช่ค่าเก่าค้างไว้
    บัญชีเก่าที่สมัครไว้ก่อนมีช่องชื่อ-นามสกุล (full_name ยังว่าง) ไม่ควรเอา username
    (สร้างจากอีเมล ไม่ใช่ชื่อจริง) ไปค้นฐานผู้เชี่ยวชาญ เพราะมีแต่จะจับคู่ผิดคน
    ถ้าเจอชื่อไทยในทะเบียน แต่ใน users.full_name ยังเป็นอังกฤษ จะอัปเดตเป็นชื่อไทยให้เอง
    """
    if not user.full_name:
        return {
            "greeting": f"ยินดีต้อนรับ {user.username}",
            "found": False,
            "interests": [],
            "total_works": 0,
        }
    info = build_welcome_details(user.full_name)
    thai = (info.get("full_name") or "").strip()
    if (
        db is not None
        and info.get("found")
        and thai
        and _HAS_THAI.search(thai)
        and (not user.full_name or not _HAS_THAI.search(user.full_name))
    ):
        user.full_name = thai
        db.commit()
        db.refresh(user)
        info["greeting"] = f"ยินดีต้อนรับ {thai}"
    return info


def update_full_name(user: User, full_name: str, db: Session) -> dict:
    """แก้ชื่อ-นามสกุลในบัญชี (บังคับภาษาไทย) — ใช้โชว์ในกลุ่มโปรเจกต์"""
    full_name = validate_full_name(full_name)
    user.full_name = full_name
    db.commit()
    db.refresh(user)
    return build_auth_response(user)


def display_name_from_email(email: str, db: Session) -> str:
    """
    ชื่อที่โชว์ในระบบ (คอลัมน์ username) สร้างจากส่วนหน้าเครื่องหมาย @ ของอีเมล
    ผู้ใช้ไม่ได้ตั้งเองแล้ว เพราะ login ใช้อีเมลอย่างเดียว แต่ยังต้องมีค่าไว้โชว์ในแถบข้าง
    คอลัมน์นี้ unique ถ้าชื่อซ้ำกับคนที่สมัครไว้ก่อน จึงต่อเลขท้ายให้
    """
    # เหลือที่ไว้ต่อเลขท้ายด้วย คอลัมน์ยาวได้ไม่เกิน 64 ตัวอักษร
    base = re.sub(r"[^a-z0-9._-]+", "", email.split("@")[0].lower())[:56] or "user"
    name = base
    suffix = 2
    while db.query(User).filter(User.username == name).first():
        name = f"{base}{suffix}"
        suffix += 1
    return name


def register_user(full_name: str, email: str, password: str, db: Session) -> dict:
    if not ALLOW_REGISTRATION:
        raise HTTPException(status_code=403, detail="ระบบปิดรับสมัครสมาชิกใหม่")

    full_name = validate_full_name(full_name)
    email = validate_email(email)
    validate_password(password)

    if db.query(User).filter(User.email == email).first():
        raise HTTPException(status_code=409, detail="อีเมลนี้ถูกใช้สมัครไปแล้ว")

    user = User(
        username=display_name_from_email(email, db),
        email=email,
        full_name=full_name,
        password_hash=hash_password(password),
        token_budget_usd=get_default_budget_usd(),
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    # ไม่ต้องค้นฐานผู้เชี่ยวชาญตรงนี้ หน้าแชทจะเรียก GET /api/auth/welcome เองทันทีหลังสมัครเสร็จ
    return build_auth_response(user)


def login_user(email: str, password: str, db: Session) -> dict:
    identifier = email.strip().lower()
    user = db.query(User).filter(User.email == identifier).first()

    # บัญชีที่สมัครไว้ตอนระบบยังให้ login ด้วยชื่อผู้ใช้ อาจยังไม่มีอีเมลในฐานข้อมูล
    # (รวมบัญชีแอดมินจาก migrate_auth.py ที่ไม่ได้ตั้ง ADMIN_EMAIL)
    # ถ้าสิ่งที่กรอกมาไม่ใช่อีเมลอยู่แล้ว ให้ลองเทียบกับชื่อผู้ใช้ด้วย จะได้ไม่ถูกล็อกออกจากระบบ
    if not user and "@" not in identifier:
        user = db.query(User).filter(User.username == identifier).first()

    # ตอบข้อความเดียวกันทั้งกรณีไม่มีบัญชีและรหัสผิด จะได้ไม่บอกใบ้ว่ามีอีเมลนี้อยู่จริง
    if not user or not verify_password(password, user.password_hash):
        raise HTTPException(status_code=401, detail="อีเมลหรือรหัสผ่านไม่ถูกต้อง")
    return build_auth_response(user)


def change_password(user: User, current_password: str, new_password: str, db: Session) -> dict:
    if not verify_password(current_password, user.password_hash):
        raise HTTPException(status_code=400, detail="รหัสผ่านเดิมไม่ถูกต้อง")

    validate_password(new_password)
    if verify_password(new_password, user.password_hash):
        raise HTTPException(status_code=400, detail="รหัสผ่านใหม่ต้องไม่ซ้ำกับรหัสผ่านเดิม")

    user.password_hash = hash_password(new_password)
    db.commit()
    # ออก token ใหม่ให้ด้วย เครื่องที่กำลังใช้อยู่จะได้ไม่หลุดออกจากระบบ
    return {"message": "เปลี่ยนรหัสผ่านเรียบร้อยแล้ว", "access_token": create_access_token(user)}


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(bearer_scheme),
    db: Session = Depends(get_db),
) -> User:
    """Dependency ของทุก endpoint ที่ต้อง login — คืน User หรือโยน 401"""
    unauthorized = HTTPException(
        status_code=401,
        detail="กรุณาเข้าสู่ระบบ",
        headers={"WWW-Authenticate": "Bearer"},
    )
    if credentials is None:
        raise unauthorized

    try:
        payload = jwt.decode(credentials.credentials, JWT_SECRET, algorithms=[JWT_ALGORITHM])
    except jwt.PyJWTError:
        raise unauthorized

    user = db.query(User).filter(User.id == int(payload.get("sub", 0))).first()
    if not user:
        raise unauthorized
    return user
