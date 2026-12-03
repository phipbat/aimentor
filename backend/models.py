from sqlalchemy import Column, Float, Integer, String, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship
import datetime
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(64), unique=True, nullable=False, index=True)
    # nullable เพราะบัญชีที่สมัครก่อนมีช่องอีเมลยังไม่มีค่า บังคับกรอกเฉพาะตอนสมัครใหม่
    email = Column(String(255), nullable=True, index=True)
    # ชื่อ-นามสกุลจริงที่ผู้ใช้กรอกตอนสมัคร (คนละตัวกับ username ที่สร้างจากอีเมล)
    # nullable เพราะบัญชีที่สมัครไว้ก่อนเพิ่มช่องนี้ยังไม่มีค่า
    full_name = Column(String(255), nullable=True)
    password_hash = Column(String(255), nullable=False)
    # งบค่า AI ต่อคน หน่วยเป็นดอลลาร์ NULL = ไม่จำกัด
    # ผู้ใช้ที่สมัครใหม่จะได้ค่าตาม DEFAULT_USER_BUDGET_USD ใน .env
    token_budget_usd = Column(Float, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    # ลบผู้ใช้แล้วโปรเจกต์และห้องแชทของเขาถูกลบตามไปด้วย
    projects = relationship("Project", back_populates="owner", cascade="all, delete-orphan")
    chat_sessions = relationship("ChatSession", back_populates="owner", cascade="all, delete-orphan")

class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    # nullable เพื่อให้ข้อมูลเดิมที่สร้างก่อนมีระบบ login ยังอ่านได้ระหว่างรัน migrate
    user_id = Column(Integer, ForeignKey('users.id', ondelete='CASCADE'), nullable=True, index=True)
    # โทเคนลิงก์เชิญผู้ร่วม — คนที่มีลิงก์กดเข้าแล้ว login ได้เป็นผู้ร่วม
    share_token = Column(String(64), unique=True, nullable=True, index=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    # Relationship to ChatSessions
    owner = relationship("User", back_populates="projects")
    chat_sessions = relationship("ChatSession", back_populates="project", cascade="all, delete-orphan")
    documents = relationship("ProjectDocument", back_populates="project", cascade="all, delete-orphan")
    folders = relationship("ProjectFolder", back_populates="project", cascade="all, delete-orphan")
    members = relationship("ProjectMember", back_populates="project", cascade="all, delete-orphan")
    presence = relationship("ProjectPresence", back_populates="project", cascade="all, delete-orphan")


class ProjectFolder(Base):
    """โฟลเดอร์ในโปรเจกต์ — จัดกลุ่มไฟล์ให้ทุกห้องแชทในโปรเจกต์ใช้ร่วมกัน"""
    __tablename__ = "project_folders"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey('projects.id', ondelete='CASCADE'), nullable=False, index=True)
    name = Column(String(255), nullable=False)
    parent_id = Column(
        Integer, ForeignKey('project_folders.id', ondelete='CASCADE'), nullable=True, index=True
    )
    created_by = Column(Integer, ForeignKey('users.id', ondelete='SET NULL'), nullable=True, index=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    project = relationship("Project", back_populates="folders")
    parent = relationship("ProjectFolder", remote_side=[id], backref="children")
    creator = relationship("User")
    documents = relationship("ProjectDocument", back_populates="folder")


class ProjectDocument(Base):
    """ไฟล์ที่ผูกกับโปรเจกต์ — ใช้เป็นบริบท AI ของทุกห้องแชทในโปรเจกต์นี้"""
    __tablename__ = "project_documents"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey('projects.id', ondelete='CASCADE'), nullable=False, index=True)
    folder_id = Column(
        Integer, ForeignKey('project_folders.id', ondelete='SET NULL'), nullable=True, index=True
    )
    filename = Column(String(255), nullable=False)
    char_count = Column(Integer, nullable=False, default=0)
    word_count = Column(Integer, nullable=False, default=0)
    preview = Column(Text, nullable=True)
    uploaded_by = Column(Integer, ForeignKey('users.id', ondelete='SET NULL'), nullable=True, index=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    project = relationship("Project", back_populates="documents")
    folder = relationship("ProjectFolder", back_populates="documents")
    uploader = relationship("User")


class ProjectMember(Base):
    """ผู้ร่วมโปรเจกต์ — เข้าผ่านลิงก์แชร์ ช่วยคุยแชท/ไฟล์ร่วมกับเจ้าของ"""
    __tablename__ = "project_members"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey('projects.id', ondelete='CASCADE'), nullable=False, index=True)
    user_id = Column(Integer, ForeignKey('users.id', ondelete='CASCADE'), nullable=False, index=True)
    role = Column(String(32), nullable=False, default="collaborator")
    joined_at = Column(DateTime, default=datetime.datetime.utcnow)

    project = relationship("Project", back_populates="members")
    user = relationship("User")


class ProjectPresence(Base):
    """สถานะเรียลไทม์ว่าใครอยู่ในโปรเจกต์และกำลังทำอะไร"""
    __tablename__ = "project_presence"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey('projects.id', ondelete='CASCADE'), nullable=False, index=True)
    user_id = Column(Integer, ForeignKey('users.id', ondelete='CASCADE'), nullable=False, index=True)
    # viewing | chatting | files | editing
    activity = Column(String(32), nullable=False, default="viewing")
    detail = Column(String(255), nullable=True)
    last_seen = Column(DateTime, default=datetime.datetime.utcnow, index=True)

    project = relationship("Project", back_populates="presence")
    user = relationship("User")

class ChatSession(Base):
    __tablename__ = "chat_sessions"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    project_id = Column(Integer, ForeignKey('projects.id', ondelete='CASCADE'), nullable=True)
    user_id = Column(Integer, ForeignKey('users.id', ondelete='CASCADE'), nullable=True, index=True)
    # โฟลเดอร์โปรเจกต์ที่ห้องนี้ใช้เป็นหลัก — NULL = ใช้ไฟล์โปรเจกต์ทั้งหมด
    context_folder_id = Column(
        Integer, ForeignKey('project_folders.id', ondelete='SET NULL'), nullable=True, index=True
    )
    # โหมดคิดของห้อง: general = ภายนอก+ไฟล์ถ้ามี | docs = คิดเฉพาะเอกสารที่เลือก
    ai_mode = Column(String(16), nullable=False, default="general")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    # Relationships
    owner = relationship("User", back_populates="chat_sessions")
    project = relationship("Project", back_populates="chat_sessions")
    context_folder = relationship("ProjectFolder")
    chat_logs = relationship("ChatLog", back_populates="session", cascade="all, delete-orphan")

    @property
    def context_folder_name(self):
        folder = getattr(self, "context_folder", None)
        return folder.name if folder is not None else None

class ChatLog(Base):
    __tablename__ = "chat_logs"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(Integer, ForeignKey('chat_sessions.id', ondelete='CASCADE'), nullable=False)
    sender = Column(String(50), nullable=False)  # 'user' or 'bot'
    message = Column(Text, nullable=False)
    # จำนวน token ที่ OpenAI รายงานกลับมาของคำตอบนี้ เก็บเฉพาะแถวของ bot
    # ข้อความเก่าที่บันทึกไว้ก่อนมีระบบนับจะเป็น NULL
    prompt_tokens = Column(Integer, nullable=True)
    completion_tokens = Column(Integer, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    # Relationship to ChatSession
    session = relationship("ChatSession", back_populates="chat_logs")
