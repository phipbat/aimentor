"""จัดรูปแบบข้อความวัตถุประสงค์ให้เป็นข้อ 1. 2. 3. ทุกเอกสาร"""

from __future__ import annotations

import re

OUTLINE_NUM_RE = re.compile(r"^\s*\d+(?:\.\d+){1,}\s+")
SIMPLE_NUM_RE = re.compile(r"^\s*(?:ข้อ\s*)?\d+\s*[\.\)\-–—:：]\s*")
ELLIPSIS_RE = re.compile(r"^[.．…\s_\-–—]+$")
OBJECTIVE_LABEL_RE = re.compile(r"วัตถุประสงค์")


def is_objective_label(label: str | None) -> bool:
    return bool(OBJECTIVE_LABEL_RE.search(label or ""))


def is_objective_field(field: dict | None) -> bool:
    if not field:
        return False
    label = str(field.get("label") or "")
    if is_objective_label(label):
        return True
    return bool(re.match(r"^ช่องกรอกที่\s*\d+$", label))


def _strip_leading_number(line: str) -> str:
    body = re.sub(r"\*\*", "", line or "").strip()
    body = OUTLINE_NUM_RE.sub("", body)
    body = SIMPLE_NUM_RE.sub("", body)
    body = re.sub(r"^ข้อ\s*\d+\s*", "", body).strip()
    return body


def format_objective_text(text: str) -> str:
    """จัดข้อความในช่องเดียวเป็นข้อ 1. 2. 3. — ตัดเลขโครงเอกสารและจุดเปล่า"""
    raw = (text or "").replace("\r\n", "\n").strip()
    if not raw:
        return ""
    lines = [ln.strip() for ln in raw.split("\n") if ln.strip() and not ELLIPSIS_RE.match(ln.strip())]
    out: list[str] = []
    for line in lines:
        body = _strip_leading_number(line)
        if not body or ELLIPSIS_RE.match(body):
            continue
        out.append(f"{len(out) + 1}. {body}")
    return "\n".join(out)


def format_objective_values(values: dict, fields: list[dict]) -> dict:
    """จัดเลขวัตถุประสงค์ในชุดค่าที่ AI กรอก — ทั้งช่องเดียวและหลายช่องต่อเนื่อง"""
    if not values or not fields:
        return values
    by_id = {f["id"]: f for f in fields}
    # จัดช่องที่เป็นวัตถุประสงค์ชัดเจน
    for field_id, value in list(values.items()):
        field = by_id.get(field_id)
        if field and is_objective_label(field.get("label")):
            formatted = format_objective_text(str(value or ""))
            if formatted:
                values[field_id] = formatted

    # หลายช่องต่อกันใต้หัวข้อวัตถุประสงค์ (ทุนส่วนตัว: f007 + ช่องกรอกที่…)
    # เรียงตามลำดับ fields แล้วใส่ 1. 2. 3. ข้ามช่อง
    objective_ids: list[str] = []
    saw_objective = False
    for field in fields:
        label = str(field.get("label") or "")
        fid = field["id"]
        if fid not in values:
            if is_objective_label(label):
                saw_objective = True
            continue
        if is_objective_label(label):
            saw_objective = True
            objective_ids.append(fid)
            continue
        if saw_objective and re.match(r"^ช่องกรอกที่\s*\d+$", label):
            objective_ids.append(fid)
        elif saw_objective and not re.match(r"^ช่องกรอกที่\s*\d+$", label):
            # พ้นบล็อกวัตถุประสงค์แล้ว
            break

    if len(objective_ids) >= 2:
        n = 1
        for fid in objective_ids:
            body = _strip_leading_number(str(values.get(fid) or "").split("\n")[0])
            if not body or ELLIPSIS_RE.match(body):
                continue
            values[fid] = f"{n}. {body}"
            n += 1
    return values
