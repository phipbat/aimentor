"""เส้นทางของตัวแก้ไข Word อิสระ (SuperDoc ในเบราว์เซอร์) — รายละเอียดดู controllers/office_controller.py"""
from fastapi import APIRouter, Depends, File, UploadFile

from controllers import office_controller
from controllers.auth_controller import get_current_user

router = APIRouter(tags=["office"], dependencies=[Depends(get_current_user)])


@router.post("/api/office/save/{filename}")
async def office_save(filename: str, file: UploadFile = File(...)):
    """รับไฟล์ .docx ที่แก้ในตัวแก้ไขมาเขียนทับไฟล์ใน uploads"""
    # อ่านเกินขีดจำกัดไป 1 ไบต์ ตัวตรวจจะได้รู้ว่าไฟล์ใหญ่เกิน โดยไม่ต้องอ่านทั้งไฟล์เข้าหน่วยความจำ
    content = await file.read(office_controller.MAX_DOCX_BYTES + 1)
    return office_controller.save_edited_docx(filename, content)
