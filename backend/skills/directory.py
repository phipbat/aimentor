"""คุยกับ API ฐานข้อมูลผู้เชี่ยวชาญ มรอ. ล้างข้อมูล แคช และค้นหา"""
import base64
import html
import os
import re
import threading
import time
import unicodedata
from typing import Optional

import httpx
from dotenv import load_dotenv
from fastapi import HTTPException

load_dotenv()

from skills.config import (
    CACHE_TTL_SECONDS,
    EXPERT_API_BASE,
    EXPERT_PROFILE_URL,
    MAX_FIELD_CHARS,
    MAX_ITEMS_PER_GROUP,
    MIN_MEANINGFUL_CHARS,
    PROFILE_CACHE_TTL_SECONDS,
    API_DOWN_BACKOFF_SECONDS,
    REQUEST_CONNECT_TIMEOUT,
    REQUEST_TIMEOUT,
    RESEARCH_WORDS,
    THAI_TITLES,
    WORK_GROUPS,
    _ANY_TAG,
    _CONTROL_CHARS,
    _PERSON_TITLE,
    _TAG_WITH_BODY,
    _WHITESPACE,
    _ZERO_WIDTH,
)
from skills.education import sort_education, split_course

# ทะเบียน 1200 กว่าคนโหลดครั้งเดียวแล้วใช้ซ้ำ ไม่ต้องยิง API ใหม่ทุกข้อความ
_directory_lock = threading.Lock()
_directory_cache = {"loaded_at": 0.0, "people": []}
_profile_cache = {}
# ต่อ API ไม่ได้แล้วข้ามไปจนถึงเวลานี้ ไม่ให้ทุก request ไปรอ timeout ซ้ำ
_api_down_until = 0.0


def _get_token() -> str:
    token = os.getenv("URU_EXPERT_API_TOKEN", "").strip()
    if not token:
        raise HTTPException(status_code=503, detail="ยังไม่ได้ตั้งค่า URU_EXPERT_API_TOKEN ในไฟล์ .env")
    return token


def clean_text(value, limit: int = MAX_FIELD_CHARS) -> str:
    """ข้อมูลจากฐานนักวิจัยมี HTML ปนมาจริง ต้องถอดทิ้งก่อนส่งออกหรือส่งเข้า AI"""
    if value is None:
        return ""
    text = str(value)
    text = _TAG_WITH_BODY.sub(" ", text)
    text = _ANY_TAG.sub(" ", text)
    text = html.unescape(text)
    text = _ANY_TAG.sub(" ", text)
    # ต้องล้างอักขระล่องหนก่อนยุบช่องว่าง ไม่งั้นช่องว่างที่มันคั่นไว้จะเหลือค้าง
    text = unicodedata.normalize("NFC", text)
    text = _ZERO_WIDTH.sub("", text)
    text = _CONTROL_CHARS.sub(" ", text)
    text = _WHITESPACE.sub(" ", text).strip()
    if len(text) > limit:
        text = text[:limit].rstrip() + "..."
    return text


def normalize_name(value: str) -> str:
    """ตัดคำนำหน้าและช่องว่างซ้ำออก เพื่อให้ 'ผศ.ดร. สมหญิง  รักเรียน' เทียบกับ 'สมหญิง รักเรียน' ได้ (ชื่อสมมุติ)"""
    text = _WHITESPACE.sub(" ", clean_text(value, 200)).strip()
    changed = True
    while changed:
        changed = False
        for title in THAI_TITLES:
            if text.startswith(title):
                text = text[len(title):].lstrip(" .")
                changed = True
                break
    return text.strip()


def _fetch_json(url: str) -> dict:
    global _api_down_until
    if time.time() < _api_down_until:
        raise HTTPException(status_code=502, detail="เชื่อมต่อฐานข้อมูลนักวิจัยไม่สำเร็จ โปรดลองใหม่อีกครั้ง")
    try:
        timeout = httpx.Timeout(REQUEST_TIMEOUT, connect=REQUEST_CONNECT_TIMEOUT)
        with httpx.Client(timeout=timeout) as client:
            res = client.get(url)
    except Exception as ex:
        _api_down_until = time.time() + API_DOWN_BACKOFF_SECONDS
        print(f"URU expert API connection failed: {ex}")
        raise HTTPException(status_code=502, detail="เชื่อมต่อฐานข้อมูลนักวิจัยไม่สำเร็จ โปรดลองใหม่อีกครั้ง")

    # ต้นทางส่ง 404 เมื่อไม่มีคนนี้จริง ต้องส่งต่อเป็น 404 ไม่ใช่ 502 ที่แปลว่าระบบมีปัญหา
    if res.status_code == 404:
        raise HTTPException(status_code=404, detail="ไม่พบนักวิจัยรายนี้ในฐานข้อมูล")
    if res.status_code != 200:
        print(f"URU expert API error (Status {res.status_code}) for {url.split('?')[0]}")
        raise HTTPException(status_code=502, detail="ฐานข้อมูลนักวิจัยตอบกลับผิดปกติ โปรดลองใหม่อีกครั้ง")
    try:
        data = res.json()
    except Exception as ex:
        print(f"URU expert API returned non-JSON: {ex}")
        raise HTTPException(status_code=502, detail="ฐานข้อมูลนักวิจัยส่งข้อมูลที่อ่านไม่ได้กลับมา")
    _api_down_until = 0.0
    return data


def _display_name(prefix: str, full_name: str) -> str:
    """ประกอบคำนำหน้ากับชื่อให้อ่านออก 'นางสมหญิง' เขียนติดกันได้ แต่ 'ว่าที่ร้อยตรี' ต้องเว้นวรรค (ชื่อสมมุติ)"""
    if not prefix or not re.search(r"[ก-๙A-Za-z]", prefix):
        return full_name
    if prefix.endswith(".") or prefix in ("นาย", "นาง", "นางสาว"):
        return f"{prefix}{full_name}"
    return f"{prefix} {full_name}"


def expert_profile_url(users_id) -> str:
    """ลิงก์หน้าโปรไฟล์เต็มบน expert.uru.ac.th — ใช้ base64 ของ users_id ตามระบบจริง
    ตัวอย่าง: users_id 588 → https://expert.uru.ac.th/resume/NTg4
    """
    if users_id is None or users_id == "":
        return ""
    try:
        token = base64.b64encode(str(int(users_id)).encode("ascii")).decode("ascii").rstrip("=")
    except (TypeError, ValueError):
        return ""
    return f"{EXPERT_PROFILE_URL}/{token}"


def _shape_person(profile: dict) -> Optional[dict]:
    """คัดเฉพาะฟิลด์ที่ใช้จริง จงใจไม่เอา id_card tel mobile ออกมาเพราะเป็นข้อมูลส่วนบุคคล"""
    first = clean_text(profile.get("th_firstname"), 120)
    last = clean_text(profile.get("th_lastname"), 120)
    full_name = f"{first} {last}".strip()
    if not full_name:
        return None
    en_name = f"{clean_text(profile.get('en_firstname'), 120)} {clean_text(profile.get('en_lastname'), 120)}".strip()
    prefix = clean_text(profile.get("prefix"), 60)
    users_id = profile.get("users_id")
    return {
        "users_id": users_id,
        "prefix": prefix,
        "full_name": full_name,
        "display_name": _display_name(prefix, full_name),
        "en_name": en_name,
        "position": clean_text(profile.get("pname"), 160),
        "faculty": clean_text(profile.get("dname"), 200),
        "unit": clean_text(profile.get("unit_name"), 200),
        "picture_url": clean_text(profile.get("picture_url"), 300),
        "profile_url": expert_profile_url(users_id),
        "_search_key": normalize_name(full_name),
        "_last_name": last,
    }


def load_directory(force: bool = False) -> list:
    """ทะเบียนนักวิจัยทั้งหมด แคชไว้ 6 ชั่วโมงเพราะข้อมูลไม่ได้เปลี่ยนบ่อย"""
    with _directory_lock:
        fresh = time.time() - _directory_cache["loaded_at"] < CACHE_TTL_SECONDS
        if _directory_cache["people"] and fresh and not force:
            return _directory_cache["people"]

        payload = _fetch_json(f"{EXPERT_API_BASE}/all?token={_get_token()}")
        people = []
        for row in payload.get("data") or []:
            person = _shape_person((row or {}).get("profile") or {})
            if person and person["users_id"] is not None:
                people.append(person)

        if not people:
            raise HTTPException(status_code=502, detail="ฐานข้อมูลนักวิจัยไม่ส่งรายชื่อกลับมา")

        _directory_cache["people"] = people
        _directory_cache["loaded_at"] = time.time()
        print(f"URU expert directory loaded: {len(people)} people")
        return people


def _public(person: dict) -> dict:
    return {k: v for k, v in person.items() if not k.startswith("_")}


def search_experts(query: str, limit: int = 10) -> list:
    """ค้นจากชื่อ นามสกุล หรือชื่ออังกฤษ เรียงให้ชื่อที่ตรงเป๊ะขึ้นก่อน"""
    needle = normalize_name(query)
    if len(needle) < 2:
        raise HTTPException(status_code=400, detail="กรุณาระบุชื่ออย่างน้อย 2 ตัวอักษร")

    compact_needle = needle.replace(" ", "")
    scored = []
    for person in load_directory():
        key = person["_search_key"]
        compact_key = key.replace(" ", "")
        if key == needle:
            score = 0
        elif compact_key == compact_needle:
            score = 1
        elif compact_key.startswith(compact_needle):
            score = 2
        elif compact_needle in compact_key:
            score = 3
        elif compact_needle in person["en_name"].lower().replace(" ", ""):
            score = 4
        else:
            continue
        scored.append((score, len(key), person))

    scored.sort(key=lambda row: (row[0], row[1]))
    return [_public(person) for _, _, person in scored[:limit]]


def find_expert_in_text(message: str) -> Optional[dict]:
    """หาชื่อ-นามสกุลเต็มในข้อความแชท ใช้ชื่อเต็มเท่านั้นกันชื่อต้นสั้น ๆ ไปชนคำทั่วไป"""
    if not message:
        return None
    haystack = _WHITESPACE.sub(" ", message)
    compact_haystack = haystack.replace(" ", "")

    best = None
    for person in load_directory():
        key = person["_search_key"]
        if " " not in key:
            continue
        compact_key = key.replace(" ", "")
        if len(compact_key) < 6:
            continue
        if key in haystack or compact_key in compact_haystack:
            if best is None or len(compact_key) > len(best["_search_key"].replace(" ", "")):
                best = person
    return best


def looks_like_person_research_question(message: str) -> bool:
    """เดาว่ากำลังถามถึงผลงานของ 'คน' คนหนึ่ง ใช้ตอนหาชื่อไม่เจอ จะได้กัน AI แต่งผลงานขึ้นมาเอง"""
    text = clean_text(message, 1000)
    if not text:
        return False
    lowered = text.lower()
    has_topic = any(word in text or word in lowered for word in RESEARCH_WORDS)
    return has_topic and bool(_PERSON_TITLE.search(text))


def search_by_unit(query: str, limit: int = 25) -> list:
    """หารายชื่อคนจากชื่อคณะ หน่วยงาน หรือตำแหน่ง ใช้ทะเบียนที่แคชไว้ ไม่ต้องยิง API เพิ่ม"""
    needle = clean_text(query, 200).lower()
    if len(needle) < 2:
        raise HTTPException(status_code=400, detail="กรุณาระบุชื่อคณะหรือหน่วยงานอย่างน้อย 2 ตัวอักษร")

    matches = []
    for person in load_directory():
        haystack = " ".join((person["faculty"], person["unit"], person["position"])).lower()
        if needle in haystack:
            matches.append(person)
    return [_public(p) for p in matches[:limit]]


def find_expert_candidates_in_text(message: str, limit: int = 8) -> list:
    """คนพิมพ์แค่ชื่อต้นหรือแค่นามสกุลบ่อยมาก หาคนที่ใกล้เคียงมาให้เลือกแทนที่จะเงียบไป"""
    text = clean_text(message, 1000)
    if not text:
        return []
    compact_text = text.replace(" ", "")

    matches = []
    for person in load_directory():
        first, _, last = person["_search_key"].partition(" ")
        for part in (last, first):
            if len(part) >= 3 and part in compact_text:
                matches.append(person)
                break
        if len(matches) > limit:
            return []
    return [_public(person) for person in matches]


def _shape_works(items, fields: tuple) -> list:
    """ตัดรายการที่เหลือแต่ขยะหลังล้าง HTML ทิ้ง เพราะในฐานมีเรคคอร์ดสแปมปนอยู่จริง"""
    shaped = []
    for item in (items or [])[:MAX_ITEMS_PER_GROUP]:
        if not isinstance(item, dict):
            continue
        name = clean_text(item.get("name"))
        if len(name) < MIN_MEANINGFUL_CHARS:
            continue
        row = {"name": name, "year": clean_text(item.get("year"), 20)}
        for field in fields:
            value = clean_text(item.get(field), 200)
            if value:
                row[field] = value
        shaped.append(row)
    shaped.sort(key=lambda row: row["year"], reverse=True)
    return shaped


def _to_int(value) -> int:
    try:
        return int(str(value).strip())
    except (TypeError, ValueError):
        return 0


def _shape_education(row) -> Optional[dict]:
    """แยก course ที่ต้นทางกรอกรวมกันมา ให้เป็นชื่อวุฒิกับสาขาที่มีป้ายกำกับชัดเจน"""
    if not isinstance(row, dict):
        return None
    course = clean_text(row.get("course"), 300)
    level = clean_text(row.get("name"), 60)
    university = clean_text(row.get("university"), 200)
    if not (course or level or university):
        return None
    parsed = split_course(course)
    return {
        "level": level,
        "degree_rank": _to_int(row.get("degree")),
        "degree_name": parsed["degree_name"],
        "major": parsed["major"],
        "note": parsed["note"],
        "university": university,
        "year": clean_text(row.get("year"), 20),
        "course": course,
    }


def get_expert_portfolio(users_id: int) -> dict:
    """ผลงานทั้งหมดของนักวิจัยหนึ่งคน ล้าง HTML และตัด id_card ออกแล้ว"""
    cached = _profile_cache.get(users_id)
    if cached and time.time() - cached["loaded_at"] < PROFILE_CACHE_TTL_SECONDS:
        return cached["data"]

    payload = _fetch_json(f"{EXPERT_API_BASE}/{users_id}?token={_get_token()}")
    data = payload.get("data") or {}
    person = _shape_person(data.get("profile") or {})
    if not person:
        raise HTTPException(status_code=404, detail="ไม่พบนักวิจัยรายนี้ในฐานข้อมูล")

    works = {}
    summary = {}
    for key, _label in WORK_GROUPS:
        extra = ("url",) if key in ("journals", "proceedings") else ("link",) if key in ("patents", "hsps", "academics") else ("rtn", "lname")
        works[key] = _shape_works(data.get(key), extra)
        summary[key] = len(works[key])

    result = {
        "profile": _public(person),
        "interests": list(dict.fromkeys(
            clean_text(i.get("name"), 200)
            for i in (data.get("interests") or [])
            if isinstance(i, dict) and clean_text(i.get("name"), 200)
        )),
        # เรียงจากวุฒิสูงสุดลงมาตั้งแต่ต้นทาง ต้นทางส่งมาสลับลำดับอยู่บ่อย ๆ
        "education": sort_education([
            row for row in (_shape_education(e) for e in (data.get("education") or [])) if row
        ]),
        "work_experience": [
            {
                "position": clean_text(w.get("position"), 200),
                "workplace": clean_text(w.get("workplace"), 200),
                "year_start": clean_text(w.get("year_start"), 20),
                "year_end": clean_text(w.get("year_end"), 20),
            }
            for w in (data.get("workEx") or [])
        ],
        "works": works,
        "summary": summary,
        "total_works": sum(summary.values()),
        "source": "ฐานข้อมูลผู้เชี่ยวชาญ มหาวิทยาลัยราชภัฏอุตรดิตถ์",
    }
    _profile_cache[users_id] = {"loaded_at": time.time(), "data": result}
    return result


def lookup_by_name(name: str) -> dict:
    """หาชื่อแล้วดึงผลงานให้เลย ถ้าเจอหลายคนคืนรายชื่อให้ผู้ใช้เลือกแทน"""
    matches = search_experts(name, limit=8)
    if not matches:
        return {"found": False, "query": name, "matches": []}
    if len(matches) > 1 and normalize_name(matches[0]["full_name"]) != normalize_name(name):
        return {"found": False, "query": name, "matches": matches}
    return {"found": True, "query": name, "portfolio": get_expert_portfolio(matches[0]["users_id"])}


def _title_needles(title: str) -> set:
    """ชิ้นคำจากชื่อโครงการ ใช้เทียบกับชื่อผลงานในฐานนักวิจัย

    ชื่อไทยมักไม่มีช่องว่าง จึงใช้ทั้งคำอังกฤษที่ยาวพอ และท่อนอักษรไทยติดกัน
    ไม่ใช้คำสั้น ๆ อย่าง 'การ' 'และ' เพราะจะไปชนผลงานทุกชิ้น
    """
    text = clean_text(title, 400).lower()
    if not text:
        return set()
    latin = {word for word in re.findall(r"[a-z]{4,}", text) if word not in {"with", "from", "that", "this"}}
    compact = re.sub(r"[^ก-๙a-z0-9]+", "", text)
    chunks = set()
    for size in (6, 8):
        for index in range(0, max(0, len(compact) - size + 1), 3):
            piece = compact[index:index + size]
            if re.search(r"[ก-๙]", piece):
                chunks.add(piece)
    return latin | chunks


def _work_link(item: dict) -> str:
    """ลิงก์ผลงานจากฐาน (url ของวารสาร/proceedings หรือ link ของสิทธิบัตร ฯลฯ)"""
    for key in ("url", "link"):
        value = clean_text(item.get(key), 300)
        if value and re.search(r"https?://|www\.|doi\.org", value, re.I):
            return value
        if value and ("/" in value or "." in value):
            return value
    return ""


def related_works_for_title(portfolio: dict, title: str, limit: int = 8) -> list:
    """ผลงานในพอร์ตที่ชื่อใกล้กับชื่อโครงการ เรียงจากใกล้สุด"""
    needles = _title_needles(title)
    if not needles or not portfolio:
        return []
    scored = []
    for key, label in WORK_GROUPS:
        for item in portfolio.get("works", {}).get(key) or []:
            hay = _title_needles(item.get("name") or "")
            score = len(needles & hay)
            if score >= 2:
                scored.append((score, label, item))
    scored.sort(key=lambda row: -row[0])
    seen = set()
    picked = []
    for _score, label, item in scored:
        name = item.get("name") or ""
        if name in seen:
            continue
        seen.add(name)
        picked.append({
            "group": label,
            "name": name,
            "year": item.get("year") or "",
            "url": _work_link(item),
        })
        if len(picked) >= limit:
            break
    return picked


def citation_works_for_title(portfolio: dict, title: str, limit: int = 12) -> list:
    """ผลงานที่ใช้เป็นเอกสารอ้างอิงได้ — ใกล้ชื่อโครงการก่อน แล้วตามด้วยวารสาร/proceedings ล่าสุด

    คืนรายการพร้อมลิงก์ถ้ามีในฐาน เพื่อให้หัวข้อเอกสารอ้างอิงอ้างผลงานจริงของนักวิจัยได้
    """
    if not portfolio:
        return []
    related = related_works_for_title(portfolio, title, limit=limit)
    seen = {item["name"] for item in related}
    picked = list(related)

    # เติมด้วยผลงานตีพิมพ์ล่าสุดของนักวิจัยเอง แม้ชื่อไม่ใกล้กันมาก — ยังอ้างต่อยอดได้
    for key, label in WORK_GROUPS:
        if key not in ("journals", "proceedings", "researches", "books"):
            continue
        for item in portfolio.get("works", {}).get(key) or []:
            name = item.get("name") or ""
            if not name or name in seen:
                continue
            seen.add(name)
            picked.append({
                "group": label,
                "name": name,
                "year": item.get("year") or "",
                "url": _work_link(item),
            })
            if len(picked) >= limit:
                return picked
    return picked
