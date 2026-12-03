"""บันทึกไฟล์ Word ที่ผู้ใช้แก้อิสระในหน้าเว็บ

ตัวแก้ไขคือ SuperDoc รันในเบราว์เซอร์ทั้งหมด (src/components/OfficeEditor.tsx)
เปิด .docx จาก /uploads แก้ได้แบบ Word แล้วส่งไฟล์ .docx ที่แก้แล้วกลับมาที่นี่
backend ไม่ต้องติดตั้งเซิร์ฟเวอร์เอกสารเพิ่ม (เคยลอง ONLYOFFICE แล้วติด Smart App Control
และชนพอร์ต 8000 บนเครื่อง dev)

ไฟล์ที่ถูกแก้อิสระจะติดป้าย manual_edit ใน sidecar เพราะการบันทึกช่องกรอกสร้างไฟล์ใหม่จากต้นฉบับ
ถ้าไม่มีป้ายนี้ การแก้ไขอิสระจะหายเงียบ ๆ ตอนผู้ใช้กดบันทึกช่องกรอกครั้งถัดไป (ดู form_controller)
"""

import io
import os
import zipfile

from docx import Document
from fastapi import HTTPException

from controllers import form_controller

MAX_DOCX_BYTES = 50 * 1024 * 1024


def _validate_docx(content: bytes) -> None:
    """กันไฟล์เสีย/ไฟล์อื่นไปเขียนทับเอกสารจริง — ต้องเป็น zip ที่มี word/document.xml และ python-docx เปิดได้"""
    if not content:
        raise HTTPException(status_code=400, detail="ไม่ได้รับไฟล์ที่แก้ไข")
    if len(content) > MAX_DOCX_BYTES:
        raise HTTPException(status_code=413, detail="ไฟล์ใหญ่เกิน 50MB")
    try:
        with zipfile.ZipFile(io.BytesIO(content)) as archive:
            names = set(archive.namelist())
        if "word/document.xml" not in names or "[Content_Types].xml" not in names:
            raise ValueError("ไม่มี word/document.xml")
        Document(io.BytesIO(content))
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(status_code=400, detail="ไฟล์ที่ส่งมาไม่ใช่ไฟล์ Word (.docx) ที่ถูกต้อง")


def save_edited_docx(filename: str, content: bytes) -> dict:
    name = form_controller._safe_name(filename)
    path = form_controller._docx_path(name)
    _validate_docx(content)
    # เก็บต้นฉบับไว้ก่อนเขียนทับครั้งแรก ไม่งั้นช่องกรอกจะถูกสแกนจากไฟล์ที่แก้ไปแล้ว
    form_controller.ensure_template(name)

    temp = path + ".edit.tmp"
    with open(temp, "wb") as f:
        f.write(content)
    try:
        os.replace(temp, path)
    except PermissionError:
        os.remove(temp)
        raise HTTPException(status_code=409, detail="ไฟล์นี้เปิดค้างอยู่ในโปรแกรมอื่น ปิดไฟล์แล้วลองบันทึกอีกครั้ง")
    form_controller.mark_manual_edit(name)

    # PDF ที่แปลงไว้ตอนอัปโหลดเป็นฉบับก่อนแก้ ลบทิ้งให้แปลงใหม่ตอนถูกเรียกใช้
    pdf = os.path.splitext(path)[0] + ".pdf"
    if os.path.exists(pdf):
        try:
            os.remove(pdf)
        except OSError as e:
            print(f"ลบ PDF ฉบับเก่าไม่ได้ {pdf}: {e}")

    from controllers import version_controller
    version = version_controller.save_version(name, "แก้ไขอิสระแบบ Word")

    stored = form_controller._read_sidecar(name) or {}
    return {"filename": name, "manual_edit": stored.get("manual_edit"), "version": version}
