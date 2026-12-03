"""ฟอร์มเว็บของแบบฟอร์มทุนวิจัย — สแกนช่องกรอก เก็บค่า และเขียนกลับลงไฟล์ Word

แยกจาก chat_controller เพราะเป็นคนละเรื่องกับบทสนทนา และไฟล์นั้นยาวเกิน 900 บรรทัดแล้ว

schema กับค่าที่กรอกเก็บเป็นไฟล์ JSON วางคู่กับ .docx ในโฟลเดอร์ uploads
จงใจไม่เก็บลงฐานข้อมูล จะได้ไม่ต้องเพิ่ม migration อีกใบ และไฟล์ย้ายเครื่องไปพร้อมกันได้
"""

import datetime
import json
import os
import re
import shutil
from typing import Optional

from docx import Document
from fastapi import HTTPException
from sqlalchemy.orm import Session

from form_fields import SCHEMA_VERSION, detect_form_fields, document_fingerprint, summarize
from form_style import clean_layout
from form_writer import fill_document
from models import User

UPLOAD_DIR = "uploads"
SIDECAR_SUFFIX = ".fields.json"
# ต้นฉบับที่ยังไม่ถูกกรอก เก็บแยกไว้เพราะหน้าเว็บต้องเรนเดอร์จากตัวนี้เสมอ
#
# ถ้าเรนเดอร์จากไฟล์ที่กรอกไปแล้ว เส้นประของช่องที่กรอกจะหายไป ลำดับช่องที่เหลือ
# จึงเลื่อน แล้วช่องกรอกบนหน้าเว็บจะไปวางผิดตำแหน่งทั้งหมดตอนเปิดครั้งถัดไป
TEMPLATE_DIR = os.path.join(UPLOAD_DIR, "_templates")


_TITLE_LABEL = re.compile(r"ชื่อโครงการ")
_TITLE_THAI = re.compile(r"ไทย|thai", re.I)


def extract_project_title(filenames: list, live_filename: Optional[str] = None, live_values: Optional[dict] = None) -> str:
    """ดึงชื่อโครงการภาษาไทยจากค่าที่กรอก ใช้เป็นแกนให้ AI หาข้อมูลต่อ"""
    names = []
    if live_filename:
        names.append(live_filename)
    names.extend(name for name in (filenames or []) if name not in names)

    for filename in names:
        if not str(filename).lower().endswith(".docx"):
            continue
        try:
            schema = get_form_schema(filename)
        except Exception:
            continue
        values = dict(schema.get("values") or {})
        if live_filename and filename == live_filename and isinstance(live_values, dict):
            values.update({str(k): str(v) for k, v in live_values.items() if str(v or "").strip()})
        thai = ""
        fallback = ""
        for field in schema.get("fields") or []:
            label = field.get("label") or ""
            blob = f"{label} {field.get('context') or ''}"
            if not _TITLE_LABEL.search(blob):
                continue
            text = str(values.get(field.get("id"), "") or "").strip()
            if not text:
                continue
            if re.search(r"อังกฤษ|english", label, re.I):
                continue
            if _TITLE_THAI.search(label) or "ภาษาไทย" in label:
                thai = text
                break
            if not fallback:
                fallback = text
        if thai or fallback:
            return thai or fallback
    return ""


def _safe_name(filename: str) -> str:
    """ชื่อไฟล์มาจาก URL ต้องกันไม่ให้ ../ พาไปอ่านไฟล์นอกโฟลเดอร์ uploads"""
    base = os.path.basename(str(filename or "").replace("\\", "/")).strip()
    base = re.sub(r'[<>:"/\\|?*\x00-\x1f]', "_", base).strip(". ")
    if not base:
        raise HTTPException(status_code=400, detail="ชื่อไฟล์ไม่ถูกต้อง")
    return base


def _docx_path(filename: str) -> str:
    name = _safe_name(filename)
    if not name.lower().endswith(".docx"):
        raise HTTPException(status_code=400, detail="รองรับเฉพาะไฟล์ Word (.docx) เท่านั้น")

    path = os.path.join(UPLOAD_DIR, name)
    if not os.path.exists(path):
        raise HTTPException(status_code=404, detail="ไม่พบเอกสารนี้บนเซิร์ฟเวอร์")
    return path


def _sidecar_path(filename: str) -> str:
    return os.path.join(UPLOAD_DIR, _safe_name(filename) + SIDECAR_SUFFIX)


def _template_path(filename: str) -> str:
    return os.path.join(TEMPLATE_DIR, _safe_name(filename))


def ensure_template(filename: str) -> str:
    """เก็บสำเนาต้นฉบับไว้ครั้งแรกที่เปิดฟอร์ม แล้วคืน path ของมัน

    เรียกซ้ำได้ ถ้ามีอยู่แล้วจะไม่เขียนทับ ไม่งั้นต้นฉบับจะกลายเป็นไฟล์ที่กรอกไปแล้ว
    """
    source = _docx_path(filename)
    template = _template_path(filename)

    if not os.path.exists(template):
        os.makedirs(TEMPLATE_DIR, exist_ok=True)
        shutil.copyfile(source, template)
    return template


def template_url(filename: str) -> str:
    """ที่อยู่ของต้นฉบับสำหรับให้หน้าเว็บโหลดไปเรนเดอร์"""
    return f"/aimentor/uploads/_templates/{_safe_name(filename)}"


_LANG_TAG = re.compile(
    r"\s*[(（]?\s*(?:ภาษา)?\s*(?:ไทย|อังกฤษ|thai|english)\s*[)）]?\s*$",
    re.IGNORECASE,
)


def _repair_title_labels(fields: list) -> list:
    """แก้ป้ายช่องอังกฤษที่เคยสแกนผิดเป็นชื่อมหาวิทยาลัย โดยไม่เปลี่ยน id"""
    fixed = []
    for index, field in enumerate(fields):
        label = str(field.get("label") or "")
        if not re.search(r"อังกฤษ|english", label, re.I):
            fixed.append(field)
            continue
        if not (label.startswith("มหาวิทยาลัย") or "ราชภัฏอุตรดิตถ์" in label):
            fixed.append(field)
            continue
        base = "ชื่อโครงการวิจัย"
        for previous in reversed(fields[max(0, index - 6):index]):
            prev = str(previous.get("label") or "")
            if "ชื่อโครงการ" not in prev:
                continue
            base = _LANG_TAG.sub("", prev).strip() or base
            break
        fixed.append({**field, "label": f"{base} (ภาษาอังกฤษ)"})
    return fixed


def _read_sidecar(filename: str) -> Optional[dict]:
    path = _sidecar_path(filename)
    if not os.path.exists(path):
        return None
    try:
        with open(path, "r", encoding="utf-8") as f:
            data = json.load(f)
        return data if isinstance(data, dict) else None
    except Exception as e:
        print(f"อ่านไฟล์ schema ไม่ได้ {path}: {e}")
        return None


def _write_sidecar(filename: str, data: dict) -> None:
    try:
        with open(_sidecar_path(filename), "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=1)
    except Exception as e:
        print(f"บันทึกไฟล์ schema ไม่ได้ {filename}: {e}")


def get_form_schema(filename: str, refresh: bool = False) -> dict:
    """ช่องกรอกทั้งหมดของเอกสารนี้ สแกนครั้งแรกครั้งเดียวแล้วเก็บไว้ใช้ซ้ำ

    สแกนจากต้นฉบับที่ยังไม่ถูกกรอกเสมอ ตำแหน่งช่องจึงคงที่ตลอดอายุของเอกสาร
    ไม่ว่าจะกรอกไปแล้วกี่รอบ
    """
    template = ensure_template(filename)
    # อ่านไฟล์ข้างเคียงเสมอ แม้สั่ง refresh — refresh คือ "สแกนช่องใหม่"
    # ไม่ใช่ "ลบค่าที่กรอกไว้" ถ้าไม่อ่านไว้ ค่าที่ผู้ใช้กรอกจะหายทั้งหมด
    stored = _read_sidecar(filename)
    # schema ที่สแกนด้วยตัวสแกนรุ่นเก่าไม่มีช่องชนิดใหม่ (เช่นเนื้อหาหัวข้อ) ต้องสแกนใหม่
    outdated = (stored or {}).get("version") != SCHEMA_VERSION
    cached = None if refresh or outdated else stored

    if cached and isinstance(cached.get("fields"), list):
        fields = _repair_title_labels(list(cached["fields"]))
        if fields != cached["fields"]:
            cached = {**cached, "fields": fields}
            _write_sidecar(filename, cached)
        # ไฟล์ที่สแกนไว้ก่อนมีลายนิ้วมือ คำนวณเพิ่มครั้งเดียวแล้วเก็บไว้
        fingerprint = cached.get("fingerprint")
        if not fingerprint:
            try:
                fingerprint = document_fingerprint(Document(template))
                _write_sidecar(filename, {**cached, "fingerprint": fingerprint})
            except Exception as e:
                print(f"คำนวณลายนิ้วมือเอกสารไม่สำเร็จ {filename}: {e}")
        return {
            "filename": _safe_name(filename),
            "template_url": template_url(filename),
            "fields": fields,
            "values": cached.get("values") or {},
            "stats": cached.get("stats") or {},
            # หน้าเว็บเทียบกับหน้ากระดาษที่สร้างไว้ ถ้าไม่ตรงจะไม่ใช้หน้ากระดาษนั้น
            "fingerprint": fingerprint,
            # ฟอนต์ ขนาด ระยะบรรทัด ขอบกระดาษ จุดขึ้นหน้าใหม่ ที่ผู้ใช้ตั้งไว้ครั้งก่อน
            "layout": cached.get("layout") or {},
            # เวลาที่ไฟล์ถูกแก้อิสระด้วย ONLYOFFICE ครั้งล่าสุด (None = ยังไม่เคย)
            "manual_edit": cached.get("manual_edit"),
        }

    try:
        doc = Document(template)
        fields = detect_form_fields(doc)
        stats = summarize(fields, doc)
        fingerprint = document_fingerprint(doc, fields)
    except Exception as e:
        print(f"สแกนแบบฟอร์มไม่สำเร็จ {filename}: {e}")
        raise HTTPException(status_code=400, detail="อ่านช่องกรอกจากเอกสารนี้ไม่ได้")

    values = (stored or {}).get("values") or {}
    # สแกนใหม่ต้องไม่ทิ้งรูปแบบที่ผู้ใช้ตั้งไว้ เหมือนที่ไม่ทิ้งค่าที่กรอก
    layout = (stored or {}).get("layout") or {}
    manual_edit = (stored or {}).get("manual_edit")
    _write_sidecar(filename, {
        "version": SCHEMA_VERSION, "fields": fields, "values": values, "stats": stats,
        "fingerprint": fingerprint, "layout": layout, "manual_edit": manual_edit,
    })

    return {
        "filename": _safe_name(filename),
        "template_url": template_url(filename),
        "fields": fields,
        "values": values,
        "stats": stats,
        "fingerprint": fingerprint,
        "layout": layout,
        "manual_edit": manual_edit,
    }


def reset_form_state(filename: str) -> None:
    """ล้างสถานะของเอกสารชื่อนี้ทิ้ง — เรียกตอนมีไฟล์ใหม่ถูกอัปโหลดมาทับชื่อเดิม

    ไฟล์ที่อัปโหลดใหม่ใช้ชื่อเดิม (safe_upload_filename ไม่เติมเลขต่อท้าย) จึงเขียนทับ
    uploads/<ชื่อ>.docx แต่ของข้างเคียงยังเป็นของไฟล์เก่า
      - <ชื่อ>.fields.json  ค่าที่เคยกรอกไว้ + ป้ายแก้ไขอิสระ
      - _templates/<ชื่อ>   สำเนาต้นฉบับที่ใช้เรนเดอร์หน้ากระดาษและใช้เป็นฐานตอนบันทึก

    ถ้าไม่ล้าง ผู้ใช้ที่หยิบแบบฟอร์มใบเดิมมาทำฉบับใหม่ (คนละห้องแชท หรือคนละคน)
    จะเปิดมาเจอข้อมูลที่คนก่อนกรอกไว้ ทั้งที่ควรได้ฟอร์มเปล่า
    และหน้ากระดาษจะถูกเรนเดอร์จากต้นฉบับของไฟล์เก่าด้วย

    เวอร์ชันที่ผู้ใช้เคยกดบันทึกไว้ไม่ถูกลบ แต่ย้ายไปเก็บต่างหาก เพราะเป็นของเอกสารคนละฉบับ
    """
    from controllers import version_controller
    version_controller.archive_versions(filename)

    for path in (_sidecar_path(filename), _template_path(filename)):
        if not os.path.exists(path):
            continue
        try:
            os.remove(path)
        except OSError as e:
            print(f"ล้างสถานะฟอร์มเดิมไม่สำเร็จ {path}: {e}")


def clear_form_values(filename: str) -> None:
    """ล้างเฉพาะค่าที่กรอก — คง schema/fingerprint ไว้ ไม่ต้องสแกนช่องใหม่ (เร็วตอนเปิดใบเดิมซ้ำ)"""
    stored = _read_sidecar(filename)
    if not stored:
        return
    stored["values"] = {}
    stored["manual_edit"] = None
    _write_sidecar(filename, stored)


def mark_manual_edit(filename: str) -> None:
    """ติดป้ายว่าไฟล์นี้ถูกแก้อิสระแล้ว (เรียกจาก office_controller หลังเขียนไฟล์ที่แก้ทับ)"""
    stored = _read_sidecar(filename) or {}
    stored["manual_edit"] = datetime.datetime.now().isoformat(timespec="seconds")
    _write_sidecar(filename, stored)


SEGMENT_RE = re.compile(r"^(.+)_s(\d+)$")


def merge_segments(values: dict) -> dict:
    """ต่อค่าของช่องที่ถูกแตกเป็นท่อนกลับเป็นช่องเดียว

    หน้ากระดาษเว็บแตกจุดไข่ปลาที่ยาวข้ามบรรทัดออกเป็นหลายช่อง (f012, f012_s2, ...)
    เพราะช่องกรอกตัดข้ามบรรทัดไม่ได้ แต่ในไฟล์ Word มันคือช่องเดียว
    ต้องต่อกลับก่อนเขียน ไม่งั้นค่าท่อนที่สองเป็นต้นไปจะหายไปเฉย ๆ
    """
    if not isinstance(values, dict):
        return values

    base = {}
    parts = {}
    for key, value in values.items():
        found = SEGMENT_RE.match(str(key))
        if found:
            parts.setdefault(found.group(1), []).append((int(found.group(2)), value))
        else:
            base[key] = value

    for owner, items in parts.items():
        pieces = [str(base.get(owner) or "").strip()]
        pieces += [str(v or "").strip() for _, v in sorted(items)]
        joined = " ".join(p for p in pieces if p)
        # ไม่มีท่อนไหนถูกกรอกเลย = ช่องนี้ยังว่าง ต้องไม่ไปเขียนช่องว่างทับต้นฉบับ
        if joined:
            base[owner] = joined
        else:
            base.pop(owner, None)
    return base


def save_form_values(filename: str, values: dict, layout: Optional[dict] = None,
                     overwrite_manual: bool = False) -> dict:
    """สร้างไฟล์ Word ใหม่จากต้นฉบับ + ค่าที่กรอกทั้งหมด

    ไม่ได้แก้ไฟล์เดิมทับไปเรื่อย ๆ แต่คัดต้นฉบับมาใหม่แล้วกรอกทุกช่องรวดเดียว
    กดบันทึกกี่ครั้งผลลัพธ์ก็เหมือนเดิม และแก้ค่าที่เคยกรอกไปแล้วได้ด้วย
    """
    if not isinstance(values, dict):
        raise HTTPException(status_code=422, detail="ต้องส่งค่าที่กรอกมาเป็นอ็อบเจกต์")

    schema = get_form_schema(filename)
    # ไฟล์ที่ถูกแก้อิสระด้วย ONLYOFFICE — บันทึกช่องกรอกคือคัดต้นฉบับมาใหม่ การแก้ไขอิสระจะหายหมด
    # ต้องให้ผู้ใช้ยืนยันก่อน (หน้าเว็บส่ง overwrite_manual มาเมื่อผู้ใช้กดยืนยันแล้ว)
    if schema.get("manual_edit") and not overwrite_manual:
        raise HTTPException(
            status_code=409,
            detail="ไฟล์นี้ถูกแก้ไขอิสระแบบ Word ไว้ การบันทึกช่องกรอกจะสร้างไฟล์ใหม่จากต้นฉบับ และการแก้ไขอิสระจะหาย",
        )
    template = ensure_template(filename)
    target = os.path.join(UPLOAD_DIR, _safe_name(filename))
    # ไม่ได้ส่งรูปแบบมา (เช่นตัวเรียกเก่า) ใช้ที่เคยตั้งไว้ ไม่ใช่ล้างทิ้ง
    layout = clean_layout(layout) if layout is not None else (schema.get("layout") or {})

    merged = {**schema["values"]}
    values = merge_segments(values)
    for key, value in values.items():
        text = str(value or "").strip()
        if text:
            merged[key] = text
        else:
            # ส่งค่าว่างมา = ขอล้างช่องนั้น ต้นฉบับจะกลับมาเป็นเส้นประตามเดิม
            merged.pop(key, None)

    try:
        shutil.copyfile(template, target)
        applied = fill_document(target, schema["fields"], merged, layout)
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail="ไม่พบเอกสารนี้บนเซิร์ฟเวอร์")
    except Exception as e:
        print(f"เขียนค่าลงแบบฟอร์มไม่สำเร็จ {filename}: {e}")
        raise HTTPException(status_code=500, detail="บันทึกลงไฟล์ Word ไม่สำเร็จ")

    _write_sidecar(filename, {
        "version": SCHEMA_VERSION,
        "fields": schema["fields"],
        "values": merged,
        "stats": schema.get("stats") or {},
        "fingerprint": schema.get("fingerprint"),
        "layout": layout,
    })

    # เก็บผลของการบันทึกครั้งนี้ไว้เป็นเวอร์ชัน ย้อนกลับมาได้ถ้ากรอกทับของเดิมไปแล้ว
    # นำเข้าตรงนี้เพราะ version_controller เรียกใช้โมดูลนี้ ถ้านำเข้าด้านบนจะวนกัน
    from controllers import version_controller
    version = version_controller.save_version(filename, "บันทึกช่องกรอก")

    return {
        "filename": _safe_name(filename),
        "applied": applied,
        "requested": len(merged),
        "values": merged,
        "layout": layout,
        "version": version,
    }


AUTOFILL_SYSTEM = (
    "คุณคือผู้ช่วยกรอกแบบฟอร์มทุนวิจัยของมหาวิทยาลัยราชภัฏอุตรดิตถ์\n"
    "ระบบจะให้รายการช่องกรอกที่สแกนมาจากไฟล์จริง พร้อมเนื้อหาเอกสาร บทสนทนา "
    "และข้อมูลจาก API ฐานนักวิจัย มรอ.\n"
    "หน้าที่ของคุณคือเติมค่าให้ครบทุกช่องที่มีข้อมูลรองรับจริง และแต่งขึ้นเองให้น้อยที่สุด\n\n"
    "กติกาที่ต้องทำตามอย่างเคร่งครัด\n"
    "1. ตอบกลับเป็น JSON อ็อบเจกต์เดียวเท่านั้น รูปแบบ {\"f000\": \"ค่าที่กรอก\", \"f003\": \"...\"}\n"
    "   ห้ามมีข้อความอื่นนอกอ็อบเจกต์ ห้ามครอบด้วยบล็อกโค้ด\n"
    "2. ใช้เฉพาะ id ที่อยู่ในรายการช่องกรอกที่ให้มา ห้ามคิด id ขึ้นเอง\n"
    "3. มีข้อมูลในบล็อก API ผู้ใช้กรอก หรือเอกสารแล้ว ให้ใส่ให้ครบช่องที่เกี่ยวข้อง "
    "ช่องไหนไม่มีข้อมูลจริงเท่านั้นที่ข้าม ห้ามใส่ค่าว่าง ห้ามใส่ขีด และห้ามเดา\n"
    "4. ห้ามแต่งชื่อคน ชื่อโครงการ ตัวเลขงบประมาณ วันที่ วิธีวิจัย หรือรายละเอียดโครงการ "
    "ขึ้นมาเอง ถ้าไม่มีในข้อมูลที่ให้\n"
    "5. ช่องสั้นบนเส้นประให้กระชับพอวางได้ ส่วนช่องเนื้อหาให้ครบและเป็นภาษาทางการ\n"
    "6. ช่องชนิด section / เนื้อหายาว "
    "(ความสำคัญและที่มา หลักการและเหตุผล ทฤษฎี สมมุติฐาน กรอบแนวคิด "
    "ทบทวนวรรณกรรม วิธีการดำเนินการวิจัย ประโยชน์ที่คาดว่าจะได้รับ) "
    "เขียนยาวประมาณ 1 หน้าหลายย่อหน้า (ห้ามถามความยาวหน้า) "
    "คั่นย่อหน้าด้วย \\n\\n เยื้องต้นย่อหน้าด้วย 　　 "
    "ถ้ามีหลายช่องต่อเนื่องให้กระจายเนื้อหาต่อกันหน้าละช่อง\n"
    "6.2 ช่องเอกสารอ้างอิง: จัดเป็นข้อ 1. 2. 3. … ประมาณ 8–15 รายการ "
    "ใช้ผลงานนักวิจัยในฐานที่เกี่ยวกับโครงการก่อน "
    "รูปแบบ: ผู้แต่ง. (ปี). ชื่อเรื่อง. แหล่ง. Available: https://doi.org/10.xxxx/yyyy "
    "ห้ามเขียน Available: https://... "

    "ทุกรายการต้องมี URL/DOI — ห้ามรายการไร้ลิงก์ ห้ามแต่งลิงก์ปลอม\n"
    "6.1 ช่องวัตถุประสงค์ต้องเขียนเป็นข้อ 1. 2. 3. ขึ้นต้นด้วยคำว่า เพื่อ... "
    "เริ่มนับใหม่จาก 1 เสมอ ห้ามใช้เลขโครงเอกสารเช่น 1.1 1.1.2 6.1 "
    "ห้ามจุดไข่ปลา ...... ถ้ามีหลายช่องต่อเนื่องให้ใส่ข้อละช่อง "
    "ช่องอื่นที่โจทย์ให้เป็นข้อให้เขียน 1. 2. 3. ใช้เฉพาะข้อมูลที่มีจริง\n"
    "7. ถ้ามีชื่อโครงการแล้ว ให้ใช้ชื่อนั้นเป็นแกนของทั้งเล่ม "
    "ใช้ข้อมูลจาก API ฐานนักวิจัยและค่าที่กรอกแล้วเป็นหลัก ห้ามเริ่มเรื่องใหม่\n"
    "8. ค่าที่ลงเอกสารต้องสมบูรณ์เท่านั้น ห้ามใส่ (โปรดระบุ) กรุณาระบุ "
    "โปรดระบุ ... TBD หรือข้อความให้ผู้ใช้ไปกรอกเอง — ช่องที่ยังไม่รู้จริงให้ข้าม\n"
)

# ความยาวที่รับจาก AI — ช่องทั่วไปอยู่บนเส้นประบรรทัดเดียว
# หัวข้อเนื้อหาหน้า ๆ (ความสำคัญ วรรณกรรม วิธีวิจัย ฯลฯ) ต้องรองรับหลายพันตัวอักษร
MAX_VALUE_CHARS = 500
MAX_SECTION_CHARS = 12000

_LONG_CONTENT_LABEL = re.compile(
    r"วัตถุประสงค์|ทบทวนวรรณกรรม|สารสนเทศ|วิธี(?:การ)?(?:ดำเนิน)?(?:การ)?วิจัย|"
    r"ระเบียบวิธี|กรอบแนวคิด|กรอบการวิจัย|ทฤษฎี|สมมุ?ติฐาน|ความสำคัญ|ที่มาของปัญหา|"
    r"หลักการและเหตุผล|เอกสารอ้างอิง|ขอบเขต|ประโยชน์ที่คาดว่าจะได้รับ|แผน(?:การ)?ดำเนินงาน"
)


def _is_long_content_field(field: dict) -> bool:
    """ช่องเนื้อหายาว — ต้องรับข้อความหลายย่อหน้า/เป็นหน้า ไม่ตัดที่ 500 ตัวอักษร"""
    kind = field.get("kind") or ""
    label = str(field.get("label") or "")
    if kind == "section":
        return True
    if kind == "label" and field.get("input") == "textarea":
        return True
    if kind == "textarea":
        return True
    if re.match(r"^ช่องกรอกที่\s*\d+$", label):
        return True
    return bool(_LONG_CONTENT_LABEL.search(label))


def autofill_form(
    filename: str,
    db: Session,
    user: User,
    session_id: Optional[int] = None,
    answers: Optional[dict] = None,
) -> dict:
    """ให้ AI เติมค่าลงช่องที่ระบบรู้จักอยู่แล้ว

    ต่างจากกลไก edit_docx เดิมตรงที่ AI ไม่ต้องเดาว่าข้อความไหนในไฟล์คือช่องกรอก
    มันได้รายการช่องพร้อม id มาแล้ว หน้าที่เหลือคือเติมค่าอย่างเดียว

    answers คือค่าที่ผู้ใช้เพิ่งตอบในแชทหรือพิมพ์บนหน้าเว็บ ยังไม่ได้บันทึกลงไฟล์
    ต้องนับเป็นช่องที่กรอกแล้ว ไม่งั้น AI จะเขียนทับคำตอบของผู้ใช้
    """
    from controllers.chat_controller import check_budget, extract_raw_text
    from controllers.gpt_controller import query_gpt_with_usage

    check_budget(db, user)

    schema = get_form_schema(filename)
    fields = schema["fields"]
    if not fields:
        return {"values": {}, "filled": 0, "message": "ไม่พบช่องกรอกในเอกสารนี้"}

    known = {f["id"] for f in fields}
    given = {
        str(key): str(value).strip()
        for key, value in (answers if isinstance(answers, dict) else {}).items()
        if str(key) in known and str(value or "").strip()
    }

    # ยกมาเฉพาะช่องที่ยังว่าง ช่องที่กรอกไปแล้วไม่ต้องให้ AI คิดซ้ำ ประหยัด token ด้วย
    pending = [
        f for f in fields
        if f["id"] not in given and not str(schema["values"].get(f["id"], "")).strip()
    ]
    if not pending:
        return {"values": {}, "filled": 0, "message": "กรอกครบทุกช่องแล้ว"}

    # หัวข้อที่ต้องเขียนเนื้อหา คำแนะนำสีแดงคือโจทย์ ต้องให้ AI เห็นครบ ไม่ตัดเหลือ 100 ตัว
    listing = "\n".join(
        f"{f['id']} | {f['label']} | ชนิด: {f['kind']} | บริบท: "
        f"{f['context'][:600] if f['kind'] == 'section' else f['context'][:100]}"
        for f in pending
        if f["kind"] != "checkbox"
    )

    document_text = extract_raw_text(_safe_name(filename))[:8000]

    context_messages = []
    if session_id is not None:
        from models import ChatLog, ChatSession

        owns = (
            db.query(ChatSession)
            .filter(ChatSession.id == session_id, ChatSession.user_id == user.id)
            .first()
        )
        if owns:
            logs = (
                db.query(ChatLog)
                .filter(ChatLog.session_id == session_id, ChatLog.sender == "user")
                .order_by(ChatLog.created_at.desc())
                .limit(8)
                .all()
            )
            context_messages = [log.message for log in reversed(logs)][-8:]

    prompt = (
        f"ช่องกรอกที่ต้องเติม (รูปแบบ: id | ชื่อช่อง | ชนิด | บริบท)\n{listing}\n\n"
        f"===== เนื้อหาเอกสาร (เริ่ม) =====\n{document_text}\n===== เนื้อหาเอกสาร (จบ) =====\n"
    )
    if given:
        # ผู้ใช้ตอบมาเองกับมือผ่านตัวช่วยถามทีละส่วน เป็นข้อมูลที่แน่นอนที่สุด
        # ต้องบอกชัดว่าห้ามกรอกช่องพวกนี้ซ้ำ ไม่งั้น AI จะเขียนทับคำตอบของผู้ใช้
        labels = {f["id"]: f["label"] for f in fields}
        prompt += (
            "\n===== ผู้ใช้กรอกมาแล้ว (ถือเป็นข้อมูลจริง ห้ามกรอกช่องเหล่านี้ซ้ำ) =====\n"
            + "\n".join(f"- {labels.get(k, k)}: {v[:300]}" for k, v in given.items())
            + "\nใช้ข้อมูลข้างบนเป็นหลักในการเติมช่องที่เหลือให้สอดคล้องกัน\n"
        )

    try:
        from skills.prompts import (
            build_form_source_context,
            build_project_title_context,
            build_proposal_style_context,
        )

        saved = dict(schema.get("values") or {})
        saved.update(given)
        title = extract_project_title([filename], filename, saved)
        extra = build_project_title_context(user.full_name or "", title, filename) if title else ""
        if extra:
            prompt += extra
        source = build_form_source_context(user.full_name or "")
        if source:
            prompt += source
        style = build_proposal_style_context(filename, title or "")
        if style:
            prompt += style
        # ถ้ามีช่องเอกสารอ้างอิงในรายการที่ต้องเติม — แนบแหล่งจากผลงานนักวิจัย+ลิงก์
        if any(re.search(r"เอกสารอ้างอิง|บรรณานุกรม", f.get("label") or "") for f in pending):
            from skills.prompts import build_references_context

            prompt += build_references_context(user.full_name or "", title or "")
    except Exception as err:
        print(f"autofill project context skipped: {err}")
    if context_messages:
        prompt += (
            "\nสิ่งที่ผู้ใช้เคยพิมพ์ในห้องแชทนี้ ใช้เป็นข้อมูลประกอบการกรอก\n"
            + "\n".join(f"- {m[:300]}" for m in context_messages)
        )
    prompt += "\n\nตอบเป็น JSON อ็อบเจกต์เดียวตามกติกา"

    reply, usage = query_gpt_with_usage(AUTOFILL_SYSTEM, [{"role": "user", "content": prompt}])

    values = _parse_autofill_reply(
        reply,
        {f["id"] for f in pending},
        {f["id"] for f in pending if _is_long_content_field(f)},
    )
    try:
        from objective_format import format_objective_values

        values = format_objective_values(values, fields)
    except Exception as err:
        print(f"format objectives skipped: {err}")
    return {
        "values": values,
        "filled": len(values),
        "message": (
            f"AI กรอกให้ {len(values)} ช่อง ตรวจสอบแล้วกดบันทึกได้เลย"
            if values
            else "AI ยังไม่มีข้อมูลพอจะกรอกช่องไหนได้ ลองบอกรายละเอียดโครงการในห้องแชทก่อน"
        ),
        "usage": usage,
    }


def _parse_autofill_reply(reply: str, allowed_ids: set, long_ids: Optional[set] = None) -> dict:
    """แกะ JSON ที่ AI ตอบมา ทิ้ง id ที่ไม่มีอยู่จริงและค่าที่ว่างเปล่า"""
    text = (reply or "").strip()

    # เผื่อ AI ครอบด้วยบล็อกโค้ดมาแม้จะสั่งห้ามไว้แล้ว
    fenced = re.search(r"```(?:json)?\s*([\s\S]*?)```", text)
    if fenced:
        text = fenced.group(1).strip()

    if not text.startswith("{"):
        brace = text.find("{")
        if brace < 0:
            print(f"AI ตอบไม่เป็น JSON: {text[:200]}")
            return {}
        text = text[brace:]

    try:
        data = json.loads(text)
    except Exception as e:
        print(f"แกะ JSON จาก AI ไม่ได้: {e} | {text[:200]}")
        return {}

    if not isinstance(data, dict):
        return {}

    values = {}
    for key, value in data.items():
        if key not in allowed_ids:
            continue
        if isinstance(value, (int, float)):
            value = str(value)
        if not isinstance(value, str):
            continue
        value = _sanitize_form_chat_noise(value)
        # ขีดหรือจุดคือ AI บอกว่าไม่รู้ ไม่ใช่ค่าที่กรอกจริง
        if not value or value.strip("-–—.… ") == "":
            continue
        # "(โปรดระบุ)" / กรุณาระบุ = ยังไม่ใช่คำตอบ ห้ามลงเอกสาร
        compact = re.sub(r"\s+", " ", value)
        if re.fullmatch(r"\(?\s*(โปรด|กรุณา)?\s*ระบุ[^0-9A-Za-zก-๙]{0,12}\)?", compact):
            continue
        if len(compact) < 80 and re.search(r"(โปรด|กรุณา)\s*ระบุ", compact):
            continue
        if re.fullmatch(r"(?i)\(?\s*(please\s+)?specify\s*\)?|TBD|TODO", compact):
            continue
        # คำคุยแชท / ปุ่ม choices หลุดมา
        if re.fullmatch(r"(ยืนยันค่านี้|ปรับใหม่อีกแบบ|ไปข้อถัดไป|ข้อถัดไป)", compact):
            continue
        if len(compact) < 100 and re.search(r"ใส่ให้แล้ว|กรอกให้แล้ว|ตามนี้ครับ|ดังนี้ค่ะ", compact):
            continue
        limit = MAX_SECTION_CHARS if long_ids and key in long_ids else MAX_VALUE_CHARS
        values[key] = value[:limit]
    return values


def _sanitize_form_chat_noise(text: str) -> str:
    """ตัดคำคุย AI / บล็อก choices ที่หลุดมากับค่าช่อง"""
    raw = (text or "").replace("\r\n", "\n").strip()
    if not raw:
        return ""
    raw = re.sub(r"```(?:choices|formfields|formtable|edit_docx)[\s\S]*?```", "", raw, flags=re.I)
    kept = []
    for line in raw.split("\n"):
        t = re.sub(r"\s+", " ", line).strip()
        if not t:
            continue
        if re.fullmatch(r"(ยืนยันค่านี้|ปรับใหม่อีกแบบ|ไปข้อถัดไป|ข้อถัดไป|สร้างแผนภาพ|เขียนเป็นข้อความ)", t):
            continue
        if len(t) < 120 and re.match(
            r"^(ผม|ฉัน|ดิฉัน)?\s*(ได้)?\s*(ใส่|กรอก|จัดทำ|เขียน).{0,40}(ให้แล้ว|เรียบร้อย|ดังนี้|ตามนี้)",
            t,
        ):
            continue
        if len(t) < 160 and re.search(r"\bAI\b", t) and re.search(r"ตอบ|ช่วย|สร้าง|เขียนให้|ใส่ให้", t):
            continue
        kept.append(line.rstrip())
    return "\n".join(kept).strip()
