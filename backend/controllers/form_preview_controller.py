"""รูปตัวอย่างหน้าแรกของแบบฟอร์มในเมนูเลือกเอกสาร

หน้าเว็บเคยเรนเดอร์ไฟล์ .docx เองด้วย docx-preview แต่ไลบรารีตัวนั้นไม่ได้คำนวณ
การแบ่งหน้าแบบ Word เนื้อหาหน้าแรกจึงยาวเกินกระดาษจริงหลายเท่า รูปย่อที่ได้เลย
ถูกตัดกลางตารางกลางบรรทัดจนดูไม่ออกว่าเอกสารหน้าตาอย่างไร

ที่นี่แปลงเป็น PDF ด้วยตัวแปลงตัวเดียวกับที่ใช้ตอนผู้ใช้อัปโหลดเอกสาร
หน้าที่ได้จึงแบ่งเหมือนเปิดใน Word เป๊ะ แล้วเก็บไฟล์ไว้ใช้ซ้ำ เพราะแบบฟอร์ม
ของ สวพ. ไม่ได้เปลี่ยนบ่อย ไม่ต้องแปลงใหม่ทุกครั้งที่เปิดเมนู
"""
import os
import time

import httpx
from fastapi import HTTPException
from fastapi.responses import FileResponse

FORMS_API = "https://research.uru.ac.th/api/forms"
PREVIEW_DIR = os.path.join("uploads", "_form_previews")
# แปลงใหม่เมื่อไฟล์เก่ากว่าเจ็ดวัน เผื่อ สวพ. แก้แบบฟอร์มโดยไม่เปลี่ยนรหัส
CACHE_SECONDS = 7 * 24 * 60 * 60


def _pdf_path(form_id: int) -> str:
    return os.path.join(PREVIEW_DIR, f"{form_id}.pdf")


def _is_fresh(path: str) -> bool:
    if not os.path.exists(path) or os.path.getsize(path) < 1000:
        return False
    return (time.time() - os.path.getmtime(path)) < CACHE_SECONDS


def build_preview(form_id: int) -> str:
    """คืน path ของ PDF ตัวอย่าง แปลงให้ก่อนถ้ายังไม่มี"""
    from controllers.chat_controller import convert_docx_to_pdf

    pdf_path = _pdf_path(form_id)
    if _is_fresh(pdf_path):
        return pdf_path

    os.makedirs(PREVIEW_DIR, exist_ok=True)
    docx_path = os.path.join(PREVIEW_DIR, f"{form_id}.docx")

    try:
        # ใช้ httpx เพราะเป็นตัวที่มีอยู่ใน venv ของเซิร์ฟเวอร์อยู่แล้ว (requests ไม่มี)
        response = httpx.get(f"{FORMS_API}/{form_id}/download", timeout=60, follow_redirects=True)
        response.raise_for_status()
    except Exception as err:
        print(f"โหลดแบบฟอร์ม {form_id} จาก สวพ. ไม่สำเร็จ: {err}")
        raise HTTPException(status_code=502, detail="โหลดไฟล์แบบฟอร์มจากต้นทางไม่สำเร็จ")

    with open(docx_path, "wb") as fp:
        fp.write(response.content)

    ok = convert_docx_to_pdf(docx_path, pdf_path)
    # ไฟล์ .docx เก็บไว้ก็ไม่ได้ใช้ต่อ ลบทิ้งกันโฟลเดอร์บวม
    try:
        os.remove(docx_path)
    except OSError:
        pass

    if not ok:
        # เครื่องนี้ไม่มีทั้ง Word และ LibreOffice — หน้าเว็บจะถอยไปเรนเดอร์ .docx เองแทน
        raise HTTPException(status_code=503, detail="เครื่องนี้แปลงเอกสารเป็น PDF ไม่ได้")

    return pdf_path


def preview_response(form_id: int) -> FileResponse:
    path = build_preview(form_id)
    return FileResponse(
        path,
        media_type="application/pdf",
        headers={"Cache-Control": "public, max-age=86400"},
    )
