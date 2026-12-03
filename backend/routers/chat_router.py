from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from typing import Optional, List
from sqlalchemy.orm import Session
from database import Base, get_db
from models import User
from schemas import ChatMessage, ProjectCreate, ProjectResponse, ChatSessionCreate, ChatSessionResponse, ProjectRename, BootstrapResponse
from controllers import chat_controller, collab_controller, form_controller, version_controller, image_gen
from controllers.auth_controller import get_current_user
from pydantic import BaseModel


class PresencePayload(BaseModel):
    activity: str = "viewing"
    detail: Optional[str] = None
    filename: Optional[str] = None
    topic: Optional[str] = None
    field_id: Optional[str] = None


class AddMembersPayload(BaseModel):
    user_ids: List[int]

# ทุก endpoint ในไฟล์นี้ต้องแนบ token ที่ได้จาก /api/auth/login ไม่งั้นได้ 401
router = APIRouter(tags=["chat"], dependencies=[Depends(get_current_user)])

# Bootstrap: ดึงโปรเจกต์และห้องแชททั้งหมดที่หน้าเว็บต้องใช้ตอนเปิดในครั้งเดียว
@router.get("/api/bootstrap", response_model=BootstrapResponse)
def get_bootstrap(db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    return chat_controller.get_bootstrap_data(db, user.id)

# Project Management Endpoints
@router.get("/api/projects", response_model=List[ProjectResponse])
def get_projects(db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    return chat_controller.list_projects(db, user.id)

@router.post("/api/projects", response_model=ProjectResponse)
def create_project(payload: ProjectCreate, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    return chat_controller.create_project(payload.name, db, user.id)

@router.post("/api/projects/rename", response_model=ProjectResponse)
def rename_project(payload: ProjectRename, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    return chat_controller.update_project(payload.id, payload.name, db, user.id)

@router.post("/api/projects/delete/{project_id}")
def delete_project(project_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    return chat_controller.delete_project(project_id, db, user.id)


# ---- ผู้ร่วมโปรเจกต์ + ลิงก์แชร์ + สถานะออนไลน์ ----
@router.get("/api/projects/{project_id}")
def get_project(
    project_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)
):
    """เปิดลิงก์โปรเจกต์ — เฉพาะหัวหน้าหรือผู้ที่ถูกแอดเข้ากลุ่ม"""
    return collab_controller.get_project_summary(project_id, user.id, db)


@router.get("/api/projects/{project_id}/share")
def get_project_share_link(
    project_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)
):
    return collab_controller.get_share_link(project_id, user.id, db)


@router.post("/api/projects/{project_id}/share/regenerate")
def regenerate_project_share_link(
    project_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)
):
    return collab_controller.regenerate_share_link(project_id, user.id, db)


@router.post("/api/projects/join/{token}")
def join_project(
    token: str, db: Session = Depends(get_db), user: User = Depends(get_current_user)
):
    return collab_controller.join_project_by_token(token, user.id, db)


@router.get("/api/projects/{project_id}/members")
def get_project_members(
    project_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)
):
    return collab_controller.list_members(project_id, user.id, db)


@router.get("/api/projects/{project_id}/members/search")
def search_project_invite_users(
    project_id: int,
    q: str = "",
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    """ค้นหาบัญชีในระบบ (ชื่อ / อีเมล) เพื่อให้หัวหน้าโครงการเชิญเป็นผู้ร่วม"""
    return collab_controller.search_users_for_invite(project_id, user.id, db, q=q)


@router.post("/api/projects/{project_id}/members/add")
def add_project_members(
    project_id: int,
    payload: AddMembersPayload,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    return collab_controller.add_members(project_id, payload.user_ids, user.id, db)


@router.post("/api/projects/{project_id}/members/{member_user_id}/remove")
def remove_project_member(
    project_id: int,
    member_user_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    return collab_controller.remove_member(project_id, member_user_id, user.id, db)


@router.post("/api/projects/{project_id}/presence")
def upsert_project_presence(
    project_id: int,
    payload: PresencePayload,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    return collab_controller.upsert_presence(
        project_id,
        user.id,
        db,
        activity=payload.activity,
        detail=payload.detail,
        filename=payload.filename,
        topic=payload.topic,
        field_id=payload.field_id,
    )


@router.get("/api/projects/{project_id}/presence")
def get_project_presence(
    project_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)
):
    return collab_controller.list_presence(project_id, user.id, db)


@router.get("/api/projects/{project_id}/folders")
def get_project_folders(
    project_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)
):
    """โฟลเดอร์ในโปรเจกต์ — สมาชิกกลุ่มทุกคนเห็นและใช้ร่วมกันทุกห้องแชท"""
    return chat_controller.list_project_folders(project_id, db, user.id)


@router.post("/api/projects/{project_id}/folders")
def create_project_folder(
    project_id: int,
    payload: dict,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    name = (payload or {}).get("name")
    parent_id = (payload or {}).get("parent_id")
    return chat_controller.create_project_folder(
        project_id, str(name or ""), db, user.id, parent_id=parent_id
    )


@router.post("/api/projects/{project_id}/folders/{folder_id}/rename")
def rename_project_folder(
    project_id: int,
    folder_id: int,
    payload: dict,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    return chat_controller.rename_project_folder(
        project_id, folder_id, str((payload or {}).get("name") or ""), db, user.id
    )


@router.post("/api/projects/{project_id}/folders/{folder_id}/delete")
def delete_project_folder(
    project_id: int,
    folder_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    return chat_controller.delete_project_folder(project_id, folder_id, db, user.id)


@router.get("/api/projects/{project_id}/documents")
def get_project_documents(
    project_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)
):
    """รายการไฟล์ของโปรเจกต์ — สมาชิกทุกคนเห็น ใช้เป็นบริบท AI ของทุกห้องแชท"""
    return chat_controller.list_project_documents(project_id, db, user.id)


@router.post("/api/projects/{project_id}/documents")
async def upload_project_document(
    project_id: int,
    file: UploadFile = File(...),
    folder_id: Optional[int] = Form(None),
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    """สมาชิกกลุ่มทุกคนอัปโหลดได้ — ใส่ folder_id ได้ถ้าจะเก็บในโฟลเดอร์"""
    return await chat_controller.import_project_document(
        file, db, project_id, user.id, folder_id=folder_id
    )


@router.post("/api/projects/{project_id}/documents/move")
def move_project_document(
    project_id: int,
    payload: dict,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    filename = (payload or {}).get("filename")
    if not filename:
        raise HTTPException(status_code=422, detail="ต้องระบุ filename")
    folder_id = (payload or {}).get("folder_id", None)
    return chat_controller.move_project_document(
        project_id, filename, folder_id, db, user.id
    )


@router.post("/api/projects/{project_id}/documents/delete")
def delete_project_document(
    project_id: int,
    payload: dict,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    filename = payload.get("filename")
    if not filename:
        raise HTTPException(status_code=422, detail="ต้องระบุ filename")
    return chat_controller.delete_project_document(project_id, filename, db, user.id)


# Chat Session Management Endpoints
@router.get("/api/sessions", response_model=List[ChatSessionResponse])
def get_sessions(project_id: Optional[int] = None, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    return chat_controller.list_sessions(db, project_id, user.id)

@router.post("/api/sessions", response_model=ChatSessionResponse)
def create_session(payload: ChatSessionCreate, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    return chat_controller.create_session(payload.name, payload.project_id, db, user.id)

# ปุ่ม New chat: คืนห้องว่างที่มีอยู่แล้วถ้ามี ไม่งั้นค่อยสร้างใหม่
@router.post("/api/sessions/new-chat", response_model=ChatSessionResponse)
def create_new_chat(db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    return chat_controller.get_or_create_blank_new_chat(db, user.id)

@router.delete("/api/sessions/{session_id}")
def delete_session(session_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    return chat_controller.delete_session(session_id, db, user.id)


@router.post("/api/sessions/{session_id}/context-folder")
def set_session_context_folder(
    session_id: int,
    payload: dict,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    """ผูกห้องแชทกับโฟลเดอร์โปรเจกต์ — AI อ่านไฟล์ในโฟลเดอร์นั้นเป็นหลัก"""
    folder_id = (payload or {}).get("folder_id", None)
    return chat_controller.set_session_context_folder(session_id, folder_id, db, user.id)


@router.post("/api/sessions/{session_id}/ai-mode")
def set_session_ai_mode(
    session_id: int,
    payload: dict,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    """สลับโหมดคิด: general = ภายนอก+ไฟล์ | docs = เฉพาะเอกสารที่เลือก"""
    ai_mode = (payload or {}).get("ai_mode", "general")
    return chat_controller.set_session_ai_mode(session_id, ai_mode, db, user.id)


# Chat and Document Endpoints
@router.get("/api/chat/history")
def get_chat_history(session_id: Optional[int] = None, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    return chat_controller.get_history(db, session_id, user.id)

@router.post("/api/chat")
def chat(payload: ChatMessage, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    return chat_controller.create_chat_message(payload, db, user)

@router.post("/api/chat/upload")
async def upload_file(
    file: UploadFile = File(...),
    session_id: Optional[int] = Form(None),
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):
    return await chat_controller.import_document(file, db, session_id, user.id)

@router.post("/api/chat/import-form")
def import_form(
    payload: dict,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):
    """ดึงแบบฟอร์มทุนวิจัยเข้ามาเป็นเอกสารในห้องแชท เพื่อให้ AI กรอกข้อมูลให้ได้"""
    try:
        form_id = int(payload.get("form_id"))
    except (TypeError, ValueError):
        raise HTTPException(status_code=422, detail="ต้องระบุ form_id เป็นตัวเลข")

    session_id = payload.get("session_id")
    title = payload.get("title")
    return chat_controller.import_research_form(
        form_id, db, session_id, user.id, title=title if isinstance(title, str) else None
    )

@router.get("/api/usage")
def get_usage(db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    """จำนวน token และโควตาคงเหลือของผู้ใช้คนนี้ แสดงในหน้า Settings"""
    return chat_controller.get_token_usage(db, user)

@router.get("/api/chat/document/{filename}")
def get_document(filename: str):
    return chat_controller.get_document_content(filename)


# ---- แบบฟอร์มที่กรอกบนเว็บได้ ----
@router.get("/api/chat/document/{filename}/fields")
def get_document_fields(filename: str, refresh: bool = False):
    """ช่องกรอกทั้งหมดในเอกสารนี้ พร้อมค่าที่เคยกรอกไว้"""
    return form_controller.get_form_schema(filename, refresh=refresh)


@router.post("/api/chat/document/{filename}/fields")
def save_document_fields(filename: str, payload: dict):
    """เขียนค่าที่กรอกลงไฟล์ Word จริง"""
    # layout = ฟอนต์ ขนาด ระยะบรรทัด ขอบกระดาษ จุดขึ้นหน้าใหม่ จากแผงจัดรูปแบบบนหน้ากระดาษ
    # overwrite_manual = ผู้ใช้ยืนยันแล้วว่ายอมให้การแก้ไขอิสระ (ONLYOFFICE) ถูกทับ
    return form_controller.save_form_values(
        filename, payload.get("values") or {}, payload.get("layout"),
        overwrite_manual=payload.get("overwrite_manual") is True,
    )


@router.get("/api/chat/document/{filename}/versions")
def list_document_versions(filename: str):
    """เวอร์ชันที่เคยกดบันทึกไว้ของเอกสารนี้"""
    return version_controller.list_versions(filename)


@router.post("/api/chat/document/{filename}/versions/{version_id}/restore")
def restore_document_version(filename: str, version_id: str):
    """เอาเวอร์ชันที่เลือกกลับมาเป็นไฟล์ปัจจุบัน (สภาพปัจจุบันถูกเก็บเป็นเวอร์ชันก่อนเสมอ)"""
    return version_controller.restore_version(filename, version_id)


@router.post("/api/chat/document/{filename}/autofill")
def autofill_document_fields(
    filename: str,
    payload: dict,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    """ให้ AI เติมค่าลงช่องที่ระบบสแกนไว้แล้ว ยังไม่เขียนลงไฟล์จนกว่าจะกดบันทึก

    answers = ค่าที่ผู้ใช้เพิ่งตอบผ่านตัวช่วยถามทีละส่วน ยังไม่ได้บันทึกลงไฟล์
    """
    session_id = payload.get("session_id")
    answers = payload.get("answers") or {}
    return form_controller.autofill_form(filename, db, user, session_id, answers)

@router.post("/api/chat/document/delete")
def delete_document(payload: dict, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    filename = payload.get("filename")
    return chat_controller.delete_document_on_server(filename, db, user.id)


@router.get("/api/chat/image-presets")
def list_image_presets():
    """เมนูอุปกรณ์/เครื่องมือสำเร็จรูป ให้จิ้มแล้วสร้างรูปจริงใส่แบบฟอร์ม"""
    return {"presets": image_gen.list_equipment_presets()}


@router.post("/api/chat/plan-framework")
def plan_framework(payload: dict, user: User = Depends(get_current_user)):
    """ขั้นที่ 1: วางแผนกรอบแนวคิด — แต่ละกล่องใช้อุปกรณ์อะไร"""
    return image_gen.plan_framework(
        project_title=str(payload.get("project_title") or ""),
        topic=str(payload.get("topic") or ""),
        faculty=str(payload.get("faculty") or ""),
        hint=str(payload.get("hint") or ""),
    )


@router.post("/api/chat/generate-framework-image")
def generate_framework_image(payload: dict, user: User = Depends(get_current_user)):
    """ขั้นที่ 2: เจนรูปอุปกรณ์ตามแผน แล้วจัดใส่ในกรอบแนวคิด"""
    return image_gen.generate_framework_from_plan(
        boxes=payload.get("boxes") or [],
        plan_title=str(payload.get("plan_title") or ""),
        project_title=str(payload.get("project_title") or ""),
        faculty=str(payload.get("faculty") or ""),
    )


@router.post("/api/chat/generate-image")
def generate_form_image(payload: dict, user: User = Depends(get_current_user)):
    """สร้างรูปทางการหรือรูปอุปกรณ์จริงจากเมนู / ไอเดียที่พิมพ์"""
    return image_gen.generate_research_image(
        kind=str(payload.get("kind") or "idea"),
        label=str(payload.get("label") or ""),
        idea=str(payload.get("idea") or ""),
        project_title=str(payload.get("project_title") or ""),
        faculty=str(payload.get("faculty") or ""),
    )


@router.post("/api/chat/suggest-images")
def suggest_images(payload: dict, user: User = Depends(get_current_user)):
    """Research ตามหัวข้อโครงการแล้วเสนอแผนภาพ / รูปจริง / กราฟ (ทุกศาสตร์)"""
    researcher_id = payload.get("researcher_id")
    try:
        rid = int(researcher_id) if researcher_id not in (None, "") else None
    except (TypeError, ValueError):
        rid = None
    return image_gen.suggest_images_for_topic(
        project_title=str(payload.get("project_title") or ""),
        section_title=str(payload.get("section_title") or ""),
        faculty=str(payload.get("faculty") or ""),
        hint=str(payload.get("hint") or ""),
        researcher_name=str(payload.get("researcher_name") or ""),
        researcher_id=rid,
    )
