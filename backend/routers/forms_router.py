"""แบบฟอร์มของ สวพ. — ส่วนที่ไม่ต้องล็อกอิน

แบบฟอร์มพวกนี้ดาวน์โหลดจากเว็บ สวพ. ได้โดยไม่ต้องล็อกอินอยู่แล้ว จึงไม่ต้องบังคับ token
และที่สำคัญกว่านั้นคือ ถ้าให้ endpoint นี้ต้องใช้ token เมื่อ token หมดอายุ
หน้าเว็บจะเด้งผู้ใช้ออกไปหน้า login ทันทีที่เปิดเมนูเลือกแบบฟอร์ม ทั้งที่แค่จะดูรูปตัวอย่าง
"""
from fastapi import APIRouter

from controllers import form_preview_controller

router = APIRouter(tags=["forms"])


@router.get("/api/forms/{form_id}/preview.pdf")
def get_form_preview(form_id: int):
    """PDF ตัวอย่างของแบบฟอร์ม ใช้วาดรูปย่อหน้าแรกในเมนูเลือกเอกสาร

    ถ้าเครื่องนี้แปลงเอกสารไม่ได้จะตอบ 503 แล้วหน้าเว็บถอยไปเรนเดอร์ไฟล์ .docx เอง
    """
    return form_preview_controller.preview_response(form_id)
