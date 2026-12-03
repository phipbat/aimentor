"""คลังตัวอย่างข้อเสนอโครงการจาก info.uru.ac.th

ใช้เป็นแบบอย่างการเขียนชื่อโครงการ / โทนยื่นทุน ตามประเภททุน
มี API จริง 3 ชุด: FF71, ภายในปี 2569, ทุนส่วนตัว
ทุนภายนอกนอกเหนือจาก FF ยังไม่มีคลังตัวอย่าง
"""
from __future__ import annotations

import os
import re
import threading
import time
from pathlib import Path
from typing import Optional
from urllib.parse import urlencode

import httpx
from dotenv import load_dotenv

# ชี้ .env ของ backend ตรง ๆ — กัน find_dotenv() พังตอนรันจาก context แปลก
load_dotenv(Path(__file__).resolve().parents[1] / ".env")

from skills.config import REQUEST_CONNECT_TIMEOUT, REQUEST_TIMEOUT

PROPOSALS_API_BASE = os.getenv(
    "URU_PROPOSALS_API_BASE",
    "https://info.uru.ac.th/research/api/proposals",
).rstrip("/")

# key → path ท้าย URL + ชื่อที่โชว์ใน prompt
PROPOSAL_CORPORA = {
    "ff71": {
        "path": "ff71",
        "label": "แบบฟอร์มข้อเสนอโครงการวิจัย FF71 (ทุน Fundamental Fund)",
        "match": ("FF71", "FF", "Fundamental", "ภายนอก"),
    },
    "internal": {
        "path": "internal-2569",
        "label": "แบบฟอร์มข้อเสนอโครงการวิจัย (ภายใน) ปี 2569",
        "match": ("ภายใน", "2569"),
    },
    "private": {
        "path": "private",
        "label": "ข้อเสนอโครงการวิจัย (ทุนส่วนตัว)",
        "match": ("ส่วนตัว",),
    },
}

CACHE_TTL_SECONDS = 21600
# error/ว่างจาก API — อย่าแคชยาว 6 ชม. ไม่งั้นแก้ token แล้วยังโชว์ว่าง
ERROR_CACHE_TTL_SECONDS = 120
_cache_lock = threading.Lock()
_cache: dict[str, dict] = {}


def _token() -> str:
    return (
        os.getenv("URU_PROPOSALS_API_TOKEN", "").strip()
        or os.getenv("URU_EXPERT_API_TOKEN", "").strip()
    )


def _cache_ttl(entry: dict) -> int:
    if entry.get("error") or not entry.get("items"):
        return ERROR_CACHE_TTL_SECONDS
    return CACHE_TTL_SECONDS


def detect_fund_key(filename: str) -> Optional[str]:
    """แมปชื่อไฟล์แบบฟอร์ม → คลังตัวอย่างที่ตรงประเภททุน

    ลำดับสำคัญ: ส่วนตัว / FF71 / ภายใน มาก่อนคำกว้างอย่าง "ภายนอก"
    ทุนภายนอกที่ไม่ใช่ FF → ไม่มีคลัง (คืน None)
    """
    name = (filename or "").replace(" ", "")
    if not name:
        return None
    if "ส่วนตัว" in name:
        return "private"
    if "FF71" in name.upper() or re.search(r"(?<![A-Za-z])FF(?![A-Za-z])", name, re.I):
        return "ff71"
    if "ภายใน" in name or "2569" in name:
        return "internal"
    # ภายนอกทั่วไป (ไม่ใช่ FF) — ยังไม่มี API ตัวอย่าง
    if "ภายนอก" in name:
        return None
    return None


def _fetch_corpus(key: str) -> dict:
    meta = PROPOSAL_CORPORA[key]
    now = time.time()
    with _cache_lock:
        hit = _cache.get(key)
        if hit and now - hit["loaded_at"] < _cache_ttl(hit):
            return hit

    token = _token()
    if not token:
        packed = {"loaded_at": now, "label": meta["label"], "items": [], "error": "missing_token"}
        with _cache_lock:
            _cache[key] = packed
        return packed

    url = f"{PROPOSALS_API_BASE}/{meta['path']}?{urlencode({'token': token})}"
    try:
        with httpx.Client(
            timeout=httpx.Timeout(REQUEST_TIMEOUT, connect=REQUEST_CONNECT_TIMEOUT)
        ) as client:
            response = client.get(url)
            if response.status_code in (401, 403):
                packed = {
                    "loaded_at": now,
                    "label": meta["label"],
                    "items": [],
                    "total": 0,
                    "error": f"auth_{response.status_code}",
                }
                print(
                    f"proposal corpus {key}: API ปฏิเสธ token ({response.status_code}) "
                    "— ตรวจ URU_PROPOSALS_API_TOKEN"
                )
                with _cache_lock:
                    _cache[key] = packed
                return packed
            response.raise_for_status()
            payload = response.json()
    except Exception as exc:
        print(f"proposal corpus {key} fetch failed: {exc}")
        packed = {"loaded_at": now, "label": meta["label"], "items": [], "error": str(exc)}
        with _cache_lock:
            _cache[key] = packed
        return packed

    rows = payload.get("data") if isinstance(payload, dict) else []
    items = []
    for row in rows or []:
        if not isinstance(row, dict):
            continue
        title_th = str(row.get("title_th") or "").strip()
        title_en = str(row.get("title_eng") or "").strip()
        if len(title_th) < 8:
            continue
        items.append(
            {
                "title_th": title_th,
                "title_en": title_en,
                "budget": row.get("budget"),
                "status": str(row.get("status") or "").strip(),
                "fundname": str(row.get("fundname") or "").strip(),
                "fundshort": str(row.get("fundshort") or "").strip(),
                "form": str(row.get("form") or "").strip(),
                "researcher_name": str(row.get("researcher_name") or "").strip(),
                "facultyname": str(row.get("facultyname") or "").strip(),
                "year": str(row.get("createyear") or payload.get("year") or "").strip(),
            }
        )

    packed = {
        "loaded_at": now,
        "label": payload.get("label") or meta["label"],
        "year": payload.get("year"),
        "total": payload.get("total") if payload.get("total") is not None else len(items),
        "items": items,
        "error": None,
    }
    with _cache_lock:
        _cache[key] = packed
    return packed


def _score(item: dict, project_title: str) -> int:
    """คะแนนความใกล้ชื่อโครงการปัจจุบัน — ใช้จัดลำดับตัวอย่าง ไม่ใช่เกณฑ์ตัดทิ้ง"""
    title = (project_title or "").strip().lower()
    if not title:
        return 0
    blob = f"{item.get('title_th') or ''} {item.get('title_en') or ''}".lower()
    score = 0
    for token in re.findall(r"[ก-๙a-z0-9]{3,}", title):
        if token in blob:
            score += 1
    return score


def format_proposal_examples(
    filename: str,
    project_title: str = "",
    limit: int = 4,
) -> str:
    """ข้อความแนบ prompt: ตัวอย่างการเขียนจากคลังข้อเสนอจริงตามประเภททุนของใบนี้"""
    key = detect_fund_key(filename)
    if key is None:
        if filename and ("ภายนอก" in filename.replace(" ", "") or "สวพ" in filename):
            return (
                "\n\nคลังตัวอย่างข้อเสนอ: ทุนภายนอกนอกเหนือจาก FF "
                "ยังไม่มี API ตัวอย่างการเขียน "
                "ให้ยึดโทนยื่นทุนภายนอกทั่วไปและข้อมูลนักวิจัย/ค่าที่กรอกแล้วเท่านั้น "
                "ห้ามยืมโครงสร้างจากทุน FF ภายใน หรือส่วนตัวมาปน\n"
            )
        return ""

    corpus = _fetch_corpus(key)
    label = corpus.get("label") or PROPOSAL_CORPORA[key]["label"]
    items = list(corpus.get("items") or [])
    if corpus.get("error") == "missing_token":
        return (
            f"\n\nคลังตัวอย่างข้อเสนอ ({label}): ยังไม่ได้ตั้ง URU_PROPOSALS_API_TOKEN "
            "ให้เขียนตามโทนทุนนี้จากข้อมูลนักวิจัยและค่าที่กรอกแล้วเท่านั้น\n"
        )
    if str(corpus.get("error") or "").startswith("auth_"):
        return (
            f"\n\nคลังตัวอย่างข้อเสนอ ({label}): token ไม่มีสิทธิ์ดึงคลังนี้ "
            "ให้เขียนตามโทนทุนนี้จากข้อมูลนักวิจัยและค่าที่กรอกแล้ว "
            "ห้ามยืมตัวอย่างจากประเภททุนอื่น\n"
        )
    if corpus.get("error"):
        return (
            f"\n\nคลังตัวอย่างข้อเสนอ ({label}): ดึง API ไม่สำเร็จชั่วคราว "
            "ให้เขียนตามโทนทุนนี้จากข้อมูลนักวิจัยและค่าที่กรอกแล้ว "
            "ห้ามยืมตัวอย่างจากประเภททุนอื่น\n"
        )
    if not items:
        return (
            f"\n\nคลังตัวอย่างข้อเสนอ ({label}): ตอนนี้ยังไม่มีรายการตัวอย่างใน API "
            f"(total={corpus.get('total', 0)}) "
            "ให้เขียนตามโทนทุนนี้จากข้อมูลนักวิจัยและค่าที่กรอกแล้ว "
            "ห้ามยืมตัวอย่างจากประเภททุนอื่น\n"
        )

    ranked = sorted(items, key=lambda row: _score(row, project_title), reverse=True)
    picked = ranked[: max(1, min(limit, len(ranked)))]

    lines = [
        f"\n\nคลังตัวอย่างการเขียนข้อเสนอจาก API จริง — {label}",
        f"จำนวนในคลัง {corpus.get('total', len(items))} รายการ"
        + (f" ปี {corpus.get('year')}" if corpus.get("year") else "")
        + " ใช้เป็นแบบอย่างโทน/โครงสร้างเท่านั้น",
        "กติกา:",
        "- ดูแบบอย่างโทนทุนนี้ แล้วเขียนของโครงการปัจจุบันเอง",
        "- ชื่อโครงการให้กระชับหนึ่งบรรทัด — แต่หัวข้อเนื้อหา"
        "(ความสำคัญ วรรณกรรม วิธีวิจัย ทฤษฎี อ้างอิง ประโยชน์) "
        "ให้ยาวระดับครึ่งหน้าถึงหนึ่งหน้าตามมาตรฐานยื่นทุน",
        "- ห้ามลอกชื่อโครงการ งบประมาณ หรือรายชื่อนักวิจัยจากตัวอย่าง",
        "- ห้ามปนโทนทุนอื่น",
        "- ชื่อไทยและอังกฤษต้องคู่กัน ความหมายตรงกัน",
        "===== ตัวอย่างจากคลัง (เริ่ม) =====",
    ]
    for index, item in enumerate(picked, start=1):
        budget = item.get("budget")
        budget_text = f"{budget:,} บาท" if isinstance(budget, (int, float)) else "-"
        lines.append(
            f"{index}. ชื่อไทย: {item['title_th']}\n"
            f"   ชื่ออังกฤษ: {item.get('title_en') or '(ไม่มีในคลัง)'}\n"
            f"   คณะ: {item.get('facultyname') or '-'} | งบประมาณตัวอย่าง: {budget_text}"
            + (f" | สถานะ: {item['status']}" if item.get("status") else "")
        )
    lines.append("===== ตัวอย่างจากคลัง (จบ) =====\n")
    return "\n".join(lines)
