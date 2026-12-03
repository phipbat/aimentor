"""เวอร์ชันของเอกสาร — เก็บสำเนาไว้ทุกครั้งที่กดบันทึก และกู้คืนกลับมาได้

ทำไมต้องมี
    ทุกทางที่บันทึกเอกสารล้วนเขียนทับไฟล์เดิม
      - บันทึกช่องกรอก (save_form_values) คัดต้นฉบับมาใหม่แล้วกรอกทับทั้งใบ
      - แก้ไขอิสระแบบ Word (save_edited_docx) เขียนทับด้วยไฟล์ที่ผู้ใช้แก้
    ของที่เคยกรอกไว้รอบก่อนจึงหายไปเลย ไม่มีทางย้อนกลับ

    ที่นี่เก็บ "ผลของการบันทึกแต่ละครั้ง" ไว้เป็นเวอร์ชันแยกของเอกสารแต่ละใบ
    ทั้งตัวไฟล์ .docx และค่าที่กรอก/รูปแบบที่ตั้งไว้ตอนนั้น กู้คืนแล้วได้เหมือนเดิมทั้งชุด

เก็บที่ไหน
    uploads/_versions/<ชื่อไฟล์>/<รหัสเวอร์ชัน>.docx   ตัวเอกสาร
    uploads/_versions/<ชื่อไฟล์>/<รหัสเวอร์ชัน>.json   ค่าที่กรอก รูปแบบ และบันทึกย่อ

    รหัสเวอร์ชันคือเวลาที่บันทึก (20260922-153012) เรียงตามเวลาได้ในตัว
    ไม่ลบเวอร์ชันเก่าทิ้งเอง — ของที่ผู้ใช้กดบันทึกไว้ ต้องให้ผู้ใช้เป็นคนตัดสินใจลบ
"""

import json
import os
import shutil
from datetime import datetime
from typing import Optional

from fastapi import HTTPException

from controllers import form_controller

VERSION_DIR = os.path.join(form_controller.UPLOAD_DIR, "_versions")


def _folder(filename: str, make: bool = False) -> str:
    path = os.path.join(VERSION_DIR, form_controller._safe_name(filename))
    if make:
        os.makedirs(path, exist_ok=True)
    return path


def _new_id(folder: str) -> str:
    """รหัสเวอร์ชันจากเวลาปัจจุบัน กันชนกันถ้าบันทึกสองครั้งในวินาทีเดียว"""
    stamp = datetime.now().strftime("%Y%m%d-%H%M%S")
    version_id = stamp
    serial = 1
    while os.path.exists(os.path.join(folder, version_id + ".docx")):
        serial += 1
        version_id = f"{stamp}-{serial}"
    return version_id


def _meta_of(folder: str, version_id: str) -> dict:
    path = os.path.join(folder, version_id + ".json")
    try:
        with open(path, "r", encoding="utf-8") as f:
            data = json.load(f)
        return data if isinstance(data, dict) else {}
    except Exception:
        return {}


def save_version(filename: str, note: str = "") -> Optional[dict]:
    """เก็บไฟล์ที่เพิ่งบันทึกไว้เป็นเวอร์ชันใหม่ คืนข้อมูลเวอร์ชันนั้น

    คืน None ถ้าเก็บไม่ได้ — การเก็บเวอร์ชันห้ามทำให้การบันทึกของผู้ใช้ล้มเหลว
    """
    try:
        source = form_controller._docx_path(filename)
        folder = _folder(filename, make=True)
        version_id = _new_id(folder)
        shutil.copyfile(source, os.path.join(folder, version_id + ".docx"))

        stored = form_controller._read_sidecar(filename) or {}
        values = stored.get("values") or {}
        meta = {
            "id": version_id,
            "saved_at": datetime.now().isoformat(timespec="seconds"),
            "note": str(note or "")[:120],
            "filled": len([v for v in values.values() if str(v).strip()]),
            "size": os.path.getsize(source),
            "values": values,
            "layout": stored.get("layout") or {},
            "manual_edit": stored.get("manual_edit"),
        }
        with open(os.path.join(folder, version_id + ".json"), "w", encoding="utf-8") as f:
            json.dump(meta, f, ensure_ascii=False, indent=1)
        return _public(meta)
    except Exception as e:
        print(f"เก็บเวอร์ชันของ {filename} ไม่สำเร็จ: {e}")
        return None


def _public(meta: dict) -> dict:
    """ข้อมูลเวอร์ชันที่ส่งให้หน้าเว็บ — ไม่ต้องส่งค่าที่กรอกทั้งก้อนไปด้วย"""
    return {
        "id": meta.get("id", ""),
        "saved_at": meta.get("saved_at", ""),
        "note": meta.get("note", ""),
        "filled": meta.get("filled", 0),
        "size": meta.get("size", 0),
        "manual_edit": meta.get("manual_edit"),
    }


def archive_versions(filename: str) -> None:
    """ย้ายเวอร์ชันของไฟล์เก่าไปเก็บไว้ต่างหาก — เรียกตอนมีไฟล์ใหม่อัปโหลดทับชื่อเดิม

    ไฟล์ใหม่คนละฉบับกับของเดิม ถ้าปล่อยไว้ รายการเวอร์ชันของเอกสารใหม่จะโชว์ฉบับ
    ที่คนก่อนบันทึกไว้ ซึ่งไม่ใช่ของใบนี้ — แต่ไม่ลบทิ้ง เพราะเป็นของที่ผู้ใช้กดบันทึกไว้เอง
    """
    folder = _folder(filename)
    if not os.path.isdir(folder) or not os.listdir(folder):
        return
    stamp = datetime.now().strftime("%Y%m%d-%H%M%S")
    try:
        os.rename(folder, f"{folder}__เก่า-{stamp}")
    except OSError as e:
        print(f"ย้ายเวอร์ชันเก่าของ {filename} ไม่สำเร็จ: {e}")


def list_versions(filename: str) -> dict:
    """เวอร์ชันทั้งหมดของเอกสารนี้ ใหม่สุดอยู่บนสุด"""
    folder = _folder(filename)
    if not os.path.isdir(folder):
        return {"filename": form_controller._safe_name(filename), "versions": []}

    out = []
    for name in os.listdir(folder):
        if not name.endswith(".docx"):
            continue
        version_id = name[: -len(".docx")]
        meta = _meta_of(folder, version_id)
        meta.setdefault("id", version_id)
        if not meta.get("saved_at"):
            stamp = os.path.getmtime(os.path.join(folder, name))
            meta["saved_at"] = datetime.fromtimestamp(stamp).isoformat(timespec="seconds")
        out.append(_public(meta))

    out.sort(key=lambda item: item["id"], reverse=True)
    return {"filename": form_controller._safe_name(filename), "versions": out}


def restore_version(filename: str, version_id: str) -> dict:
    """เอาเวอร์ชันที่เลือกกลับมาเป็นไฟล์ปัจจุบัน

    เก็บสภาพปัจจุบันไว้เป็นเวอร์ชันก่อนเสมอ กดกู้คืนผิดใบก็ย้อนกลับได้
    """
    safe_id = os.path.basename(str(version_id or ""))
    folder = _folder(filename)
    source = os.path.join(folder, safe_id + ".docx")
    if not safe_id or not os.path.isfile(source):
        raise HTTPException(status_code=404, detail="ไม่พบเวอร์ชันนี้ของเอกสาร")

    save_version(filename, "ก่อนกู้คืนเวอร์ชันอื่น")

    target = form_controller._docx_path(filename)
    temp = target + ".restore.tmp"
    try:
        shutil.copyfile(source, temp)
        os.replace(temp, target)
    except PermissionError:
        if os.path.exists(temp):
            os.remove(temp)
        raise HTTPException(status_code=409, detail="ไฟล์นี้เปิดค้างอยู่ในโปรแกรมอื่น ปิดไฟล์แล้วลองอีกครั้ง")
    except Exception as e:
        if os.path.exists(temp):
            os.remove(temp)
        print(f"กู้คืนเวอร์ชัน {safe_id} ของ {filename} ไม่สำเร็จ: {e}")
        raise HTTPException(status_code=500, detail="กู้คืนเวอร์ชันไม่สำเร็จ")

    # ค่าที่กรอกกับรูปแบบต้องกลับไปเป็นของเวอร์ชันนั้นด้วย ไม่งั้นหน้าเว็บจะโชว์ค่าของรอบล่าสุด
    meta = _meta_of(folder, safe_id)
    stored = form_controller._read_sidecar(filename) or {}
    if stored:
        stored["values"] = meta.get("values") or {}
        stored["layout"] = meta.get("layout") or {}
        if meta.get("manual_edit") is None:
            stored.pop("manual_edit", None)
        else:
            stored["manual_edit"] = meta.get("manual_edit")
        form_controller._write_sidecar(filename, stored)

    # PDF ที่แปลงไว้เป็นของฉบับก่อนกู้คืน ลบทิ้งให้แปลงใหม่ตอนถูกเรียกดู
    pdf = os.path.splitext(target)[0] + ".pdf"
    if os.path.exists(pdf):
        try:
            os.remove(pdf)
        except OSError as e:
            print(f"ลบ PDF ฉบับเก่าไม่ได้ {pdf}: {e}")

    return {
        "filename": form_controller._safe_name(filename),
        "restored": safe_id,
        "values": meta.get("values") or {},
        "layout": meta.get("layout") or {},
    }
