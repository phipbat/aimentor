from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from controllers import auth_controller
from database import get_db
from models import User
from schemas import AuthResponse, FullNameUpdate, PasswordChange, UserLogin, UserRegister, UserResponse, WelcomeResponse

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.get("/config")
def get_auth_config():
    """หน้า login ใช้ค่านี้ตัดสินใจว่าจะโชว์ปุ่มสมัครสมาชิกหรือไม่"""
    return {"allow_registration": auth_controller.ALLOW_REGISTRATION}


@router.post("/register", response_model=AuthResponse)
def register(payload: UserRegister, db: Session = Depends(get_db)):
    return auth_controller.register_user(payload.full_name, payload.email, payload.password, db)


@router.post("/login", response_model=AuthResponse)
def login(payload: UserLogin, db: Session = Depends(get_db)):
    return auth_controller.login_user(payload.email, payload.password, db)


@router.get("/me", response_model=UserResponse)
def get_me(user: User = Depends(auth_controller.get_current_user)):
    """เบราว์เซอร์เรียกตอนเปิดหน้าเว็บ เพื่อเช็คว่า token ที่เก็บไว้ยังใช้ได้อยู่ไหม"""
    return user


@router.get("/welcome", response_model=WelcomeResponse)
def get_welcome(
    db: Session = Depends(get_db),
    user: User = Depends(auth_controller.get_current_user),
):
    """
    คำทักทายของผู้ใช้คนนี้ หน้าแชทเรียกทุกครั้งที่เปิดแชทว่าง (ไม่ใช่แค่ตอนสมัครสมาชิกใหม่)
    เผื่อข้อมูลผลงานวิจัยในฐานผู้เชี่ยวชาญมีอัปเดต จะได้เห็นของล่าสุดเสมอ
    """
    return auth_controller.welcome_info_for_user(user, db)


@router.post("/full-name", response_model=AuthResponse)
def update_full_name(
    payload: FullNameUpdate,
    db: Session = Depends(get_db),
    user: User = Depends(auth_controller.get_current_user),
):
    """แก้ชื่อ-นามสกุล (ภาษาไทย) ที่โชว์ในกลุ่มโปรเจกต์"""
    return auth_controller.update_full_name(user, payload.full_name, db)


@router.post("/change-password")
def change_password(
    payload: PasswordChange,
    db: Session = Depends(get_db),
    user: User = Depends(auth_controller.get_current_user)
):
    return auth_controller.change_password(
        user, payload.current_password, payload.new_password, db
    )
