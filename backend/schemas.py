from pydantic import BaseModel, Field
from typing import Optional, List, Dict
from datetime import datetime

# ---- Auth ----
class UserRegister(BaseModel):
    full_name: str = Field(min_length=2, max_length=255)
    email: str = Field(max_length=255)
    password: str = Field(min_length=6)

class UserLogin(BaseModel):
    email: str
    password: str

class FullNameUpdate(BaseModel):
    full_name: str = Field(min_length=2, max_length=255)

class UserResponse(BaseModel):
    id: int
    username: str
    email: Optional[str] = None
    full_name: Optional[str] = None

    model_config = {"from_attributes": True}

class AuthResponse(BaseModel):
    access_token: str
    user: UserResponse

class WelcomeResponse(BaseModel):
    """
    คำทักทาย + ข้อมูลผู้เชี่ยวชาญแบบแยกฟิลด์ (ไม่ใช่ข้อความยาวก้อนเดียว)
    หน้าแชทจะได้จัดเป็นรายการสวย ๆ เองได้ตามต้องการ
    """
    greeting: str
    # เจอตัวจริงในฐานข้อมูลผู้เชี่ยวชาญ มรอ. ไหม — ไม่เจอก็ยังทักทายได้ แค่ไม่มีฟิลด์ข้างล่างให้โชว์
    found: bool
    full_name: Optional[str] = None
    position: Optional[str] = None
    faculty: Optional[str] = None
    unit: Optional[str] = None
    # ชื่อมหาวิทยาลัยแบบเต็ม ไม่ย่อ — ฐานข้อมูลนี้เป็นของมหาวิทยาลัยราชภัฏอุตรดิตถ์ที่เดียว
    university: Optional[str] = None
    interests: List[str] = []
    total_works: int = 0
    profile_url: Optional[str] = None

class PasswordChange(BaseModel):
    current_password: str
    new_password: str = Field(min_length=6)

class ResearcherBrief(BaseModel):
    """นักวิจัยหนึ่งคนจากชุดรู้รวม (สูงสุด 3) ที่หน้าเว็บส่งมากับข้อความแชท"""
    users_id: Optional[int] = None
    full_name: Optional[str] = None
    display_name: Optional[str] = None


class ChatMessage(BaseModel):
    message: str
    session_id: int
    # ค่าที่กำลังกรอกบนหน้าเว็บ ยังไม่บันทึกลงไฟล์ก็ส่งมาได้
    # AI จะได้เห็นชื่อโครงการทันทีที่ผู้ใช้พิมพ์ ไม่ต้องรอให้กดบันทึกก่อน
    form_filename: Optional[str] = None
    form_values: Optional[Dict[str, str]] = None
    # นักวิจัยที่ผู้ใช้ยืนยันจากทะเบียนแล้ว — ดึงผลงานตรง users_id ไม่เดาจากชื่อล็อกอิน
    researcher_id: Optional[int] = None
    researcher_name: Optional[str] = None
    # ชุดรู้รวมทั้งหมด (คนแรก = หัวหน้า คนอื่น = ผู้ร่วม) — Skills แพ็กผลงานทุกคนให้ AI
    researchers: Optional[List[ResearcherBrief]] = None
    # โหมดคิด: general = ภายนอก+ไฟล์ | docs = เฉพาะเอกสารที่เลือกในห้องนี้
    ai_mode: Optional[str] = None

class ChatSessionCreate(BaseModel):
    name: str
    project_id: Optional[int] = None

class ChatSessionResponse(BaseModel):
    id: int
    name: str
    project_id: Optional[int] = None
    context_folder_id: Optional[int] = None
    context_folder_name: Optional[str] = None
    ai_mode: Optional[str] = "general"
    created_at: Optional[datetime] = None

    model_config = {"from_attributes": True}

class ProjectCreate(BaseModel):
    name: str

class ProjectRename(BaseModel):
    id: int
    name: str

class ProjectResponse(BaseModel):
    id: int
    name: str
    created_at: Optional[datetime] = None
    is_owner: bool = True
    role: str = "owner"
    share_token: Optional[str] = None
    member_count: int = 1

    model_config = {"from_attributes": True}


class ProjectDocumentResponse(BaseModel):
    id: int
    project_id: int
    filename: str
    char_count: int = 0
    word_count: int = 0
    preview: Optional[str] = None
    file_url: Optional[str] = None
    folder_id: Optional[int] = None
    folder_name: Optional[str] = None
    uploaded_by: Optional[int] = None
    uploaded_by_name: Optional[str] = None
    created_at: Optional[datetime] = None

    model_config = {"from_attributes": True}


class ProjectFolderResponse(BaseModel):
    id: int
    project_id: int
    name: str
    parent_id: Optional[int] = None
    created_by: Optional[int] = None
    created_by_name: Optional[str] = None
    file_count: int = 0
    created_at: Optional[datetime] = None

    model_config = {"from_attributes": True}


class BootstrapResponse(BaseModel):
    """ข้อมูลทั้งหมดที่หน้าเว็บต้องใช้ตอนเปิดครั้งแรก รวมไว้ใน request เดียว"""
    projects: List[ProjectResponse]
    normal_sessions: List[ChatSessionResponse]
    project_sessions: Dict[int, List[ChatSessionResponse]]
