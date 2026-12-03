"""สร้างรูปประกอบแบบฟอร์มวิจัย — วางแผนกรอบแนวคิด → อุปกรณ์ต่อกล่อง → เจนรูปใส่กรอบ"""

from __future__ import annotations

import base64
import json
import os
import re
import time
from typing import Any, Optional

import httpx
from dotenv import load_dotenv
from fastapi import HTTPException

from controllers import gpt_controller

load_dotenv()

OPENAI_IMAGES_URL = "https://api.openai.com/v1/images/generations"
# GPT Image models คืน b64 โดยตรง — อย่าใส่ response_format (จะได้ 400)
DEFAULT_IMAGE_MODEL = "gpt-image-1.5"
# ลำดับสำรองเมื่อโมเดลหลักใช้ไม่ได้ / โควตาเต็ม
FALLBACK_IMAGE_MODELS = ("gpt-image-1.5", "dall-e-3")


def _api_key() -> str:
    key = (os.getenv("OPENAI_API_KEY") or "").strip()
    if not key:
        raise HTTPException(status_code=503, detail="ยังไม่ได้ตั้ง OPENAI_API_KEY")
    return key


def _image_model() -> str:
    return (os.getenv("OPENAI_IMAGE_MODEL") or DEFAULT_IMAGE_MODEL).strip()


def _is_dalle_model(model: str) -> bool:
    return model.lower().startswith("dall-e")


def _build_images_payload(model: str, prompt: str, *, size: str = "1024x1024") -> dict:
    """ประกอบ body ตามตระกูลโมเดล — DALL·E กับ GPT Image คนละพารามิเตอร์"""
    payload: dict = {
        "model": model,
        "prompt": prompt,
        "size": size,
        "n": 1,
    }
    if _is_dalle_model(model):
        # DALL·E-3 รองรับ 1024x1024 | 1792x1024 | 1024x1792
        # บางบัญชี/รุ่น API ไม่รับ response_format แล้ว — ไม่ส่งไป (รับ url แล้วดาวน์โหลด)
        if size not in ("1024x1024", "1792x1024", "1024x1792"):
            payload["size"] = "1024x1024"
        payload["quality"] = "standard"
    else:
        # GPT Image — ห้ามส่ง response_format
        if size not in ("1024x1024", "1536x1024", "1024x1536", "auto"):
            payload["size"] = "1024x1024"
        payload["output_format"] = "png"
        payload["quality"] = "medium"
    return payload


def _normalize_boxes(raw_boxes: Any) -> list[dict]:
    """แปลงรายการกล่องแนวคิดให้เป็นรูปแบบมาตรฐาน"""
    boxes: list[dict] = []
    if not isinstance(raw_boxes, list):
        return boxes
    for i, item in enumerate(raw_boxes[:8]):
        if not isinstance(item, dict):
            continue
        label = re.sub(r"\s+", " ", str(item.get("label") or item.get("name") or "").strip())[:80]
        if not label:
            continue
        equipment_raw = item.get("equipment") or item.get("devices") or item.get("tools") or []
        if isinstance(equipment_raw, str):
            equipment_raw = re.split(r"[,/|、]|และ|กับ", equipment_raw)
        equipment: list[str] = []
        if isinstance(equipment_raw, list):
            for eq in equipment_raw:
                name = re.sub(r"\s+", " ", str(eq or "").strip())[:60]
                if name and name not in equipment:
                    equipment.append(name)
        role = re.sub(r"\s+", " ", str(item.get("role") or "").strip())[:40]
        boxes.append({
            "id": str(item.get("id") or f"b{i + 1}"),
            "label": label,
            "role": role,
            "equipment": equipment[:6],
        })
    return boxes


def plan_framework(
    *,
    project_title: str = "",
    topic: str = "",
    faculty: str = "",
    hint: str = "",
) -> dict:
    """ขั้นที่ 1: วางแผนกรอบแนวคิด — แต่ละกล่องใช้อุปกรณ์อะไรบ้าง"""
    title = re.sub(r"\s+", " ", (project_title or topic or "").strip())[:200]
    faculty = re.sub(r"\s+", " ", (faculty or "").strip())[:80]
    hint = re.sub(r"\s+", " ", (hint or "").strip())[:400]
    if not title and not hint:
        raise HTTPException(status_code=422, detail="ใส่ชื่อโครงการหรือหัวข้อก่อนวางแผนกรอบแนวคิด")

    preset_names = ", ".join(p["label"] for p in EQUIPMENT_PRESETS[:14])
    system = (
        "คุณเป็นผู้ช่วยออกแบบกรอบแนวคิดการวิจัยสำหรับข้อเสนอโครงการไทย "
        "ตอบเป็น JSON เท่านั้น ไม่มี markdown\n"
        "รูปแบบ: "
        '{"title":"ชื่อกรอบสั้นๆ","summary":"สรุป 1 ประโยค",'
        '"boxes":[{"id":"b1","label":"ชื่อกล่องแนวคิด","role":"input|process|output|context",'
        '"equipment":["อุปกรณ์1","อุปกรณ์2"]}]}\n'
        "กฎ: มี 3–6 กล่อง ตามลำดับซ้าย→ขวาหรือบน→ล่างของกรอบแนวคิด "
        "แต่ละกล่องระบุอุปกรณ์/เครื่องมือจริงที่ต้องใช้ 1–4 ชิ้น ให้เฉพาะเจาะจง "
        "(เช่น มัลติมิเตอร์, รีเลย์หน่วงเวลา, แหล่งจ่ายไฟ DC, เซนเซอร์, PLC) "
        "อย่าใส่ซอฟต์แวร์ล้วนๆ ถ้าไม่จำเป็น "
        f"ถ้าเกี่ยวข้องกับไฟฟ้า/อิเล็กฯ อาจเลือกจาก: {preset_names}"
    )
    user = (
        f"ชื่อโครงการ/หัวข้อ: {title or '-'}\n"
        f"คณะ/สาขา: {faculty or '-'}\n"
        f"คำใบ้เพิ่ม: {hint or '-'}\n"
        "ช่วยวางแผนกรอบแนวคิดว่าแต่ละกล่องใช้อุปกรณ์อะไรบ้าง"
    )
    text, _usage = gpt_controller.query_gpt_with_usage(
        system,
        [{"role": "user", "content": user}],
    )
    if not text or text.startswith("คำเตือน:") or text.startswith("ขออภัย"):
        raise HTTPException(status_code=502, detail=text or "วางแผนกรอบแนวคิดไม่สำเร็จ")

    parsed = _parse_json_object(text)
    boxes = _normalize_boxes(parsed.get("boxes"))
    if len(boxes) < 2:
        # fallback แผนพื้นฐานถ้าโมเดลตอบไม่ครบ
        boxes = [
            {"id": "b1", "label": "ตัวแปรต้น / อินพุต", "role": "input", "equipment": ["เซนเซอร์", "แหล่งจ่ายไฟทดลอง"]},
            {"id": "b2", "label": "กระบวนการควบคุม", "role": "process", "equipment": ["มัลติมิเตอร์", "รีเลย์หน่วงเวลา", "แผงควบคุม"]},
            {"id": "b3", "label": "ผลลัพธ์ / ตัวแปรตาม", "role": "output", "equipment": ["จอแสดงผล", "อุปกรณ์วัดผล"]},
        ]
    return {
        "title": str(parsed.get("title") or title or "กรอบแนวคิดการวิจัย")[:120],
        "summary": str(parsed.get("summary") or "")[:240],
        "boxes": boxes,
    }


def _parse_json_object(text: str) -> dict:
    raw = (text or "").strip()
    if raw.startswith("```"):
        raw = re.sub(r"^```(?:json)?\s*", "", raw)
        raw = re.sub(r"\s*```$", "", raw)
    try:
        data = json.loads(raw)
        return data if isinstance(data, dict) else {}
    except json.JSONDecodeError:
        match = re.search(r"\{[\s\S]*\}", raw)
        if not match:
            return {}
        try:
            data = json.loads(match.group(0))
            return data if isinstance(data, dict) else {}
        except json.JSONDecodeError:
            return {}


def build_framework_image_prompt(
    *,
    boxes: list[dict],
    plan_title: str = "",
    project_title: str = "",
    faculty: str = "",
) -> str:
    """ประกอบ prompt จากแผน: เน้นรูปอุปกรณ์จริงในแต่ละกล่อง — ตัวหนังสือบนกล่องสั้นมากและคม"""
    lines = []
    for i, box in enumerate(boxes[:8], start=1):
        eq = ", ".join(box.get("equipment") or []) or "related lab tools"
        role = box.get("role") or "concept"
        short = str(box.get("label") or f"Box{i}")[:28]
        lines.append(
            f"Panel {i} ({role}): short label \"{short}\"; show ONLY photorealistic equipment photos: {eq}."
        )
    layout = " → ".join(str(b.get("label") or f"Box{i}")[:20] for i, b in enumerate(boxes[:8], start=1))
    return (
        "Official Thai university research conceptual framework figure for a funding proposal. "
        "Clean white academic layout, thin black borders, formal thesis appendix style, "
        "NOT cartoon, no clipart, no watermark, no UI chrome, no handwriting, no gibberish. "
        "Horizontal row of 3–6 rectangular panels connected by simple arrows. "
        f"Flow: {layout}. "
        "Each panel: one short readable label at top (max 4 Thai/English words), "
        "and below it ONLY clear photorealistic photos of the listed physical equipment. "
        "Do not invent extra text. Do not fill panels with paragraphs. "
        + " ".join(lines)
        + (f" Title bar: {plan_title[:60]}. " if plan_title else "")
        + (f" Project context (do not render long text): {project_title[:80]}. " if project_title else "")
    )


def generate_framework_from_plan(
    *,
    boxes: list[dict] | None = None,
    plan_title: str = "",
    project_title: str = "",
    faculty: str = "",
) -> dict:
    """ขั้นที่ 2: เจนภาพอุปกรณ์ตามแผน แล้วจัดใส่ในกรอบแนวคิด"""
    normalized = _normalize_boxes(boxes or [])
    if len(normalized) < 2:
        raise HTTPException(status_code=422, detail="ต้องมีอย่างน้อย 2 กล่องในแผนกรอบแนวคิด")
    for box in normalized:
        if not box.get("equipment"):
            raise HTTPException(
                status_code=422,
                detail=f"กล่อง \"{box['label']}\" ยังไม่มีอุปกรณ์ — ระบุอุปกรณ์ก่อนสร้างภาพ",
            )

    prompt = build_framework_image_prompt(
        boxes=normalized,
        plan_title=plan_title,
        project_title=project_title,
        faculty=faculty,
    )
    # แนวนอนเหมาะกับกรอบแนวคิด
    return _generate_from_prompt(prompt, size="1536x1024")


def _generate_from_prompt(prompt: str, *, size: str = "1024x1024") -> dict:
    primary = _image_model()
    models_to_try: list[str] = []
    for name in (primary, *FALLBACK_IMAGE_MODELS):
        if name and name not in models_to_try:
            models_to_try.append(name)

    headers = {
        "Authorization": f"Bearer {_api_key()}",
        "Content-Type": "application/json",
    }

    last_error = None
    try:
        with httpx.Client(timeout=120.0) as client:
            for model in models_to_try:
                # รูปเดี่ยวใช้อัตราส่วนสี่เหลี่ยม — กรอบแนวคิดแนวนอนใช้ size ที่ส่งมา
                use_size = size
                if _is_dalle_model(model) and use_size not in ("1024x1024", "1792x1024", "1024x1792"):
                    use_size = "1024x1024"
                payload = _build_images_payload(model, prompt, size=use_size)

                for attempt in range(3):
                    res = client.post(OPENAI_IMAGES_URL, json=payload, headers=headers)
                    if res.status_code == 200:
                        data = res.json()
                        items = data.get("data") or []
                        if not items:
                            raise HTTPException(status_code=502, detail="บริการสร้างภาพไม่ส่งรูปกลับมา")
                        item = items[0]
                        b64 = item.get("b64_json")
                        if not b64 and item.get("url"):
                            img = client.get(item["url"], timeout=60.0)
                            if img.status_code != 200:
                                raise HTTPException(status_code=502, detail="ดาวน์โหลดรูปที่สร้างไม่สำเร็จ")
                            b64 = base64.b64encode(img.content).decode("ascii")
                        if not b64:
                            raise HTTPException(status_code=502, detail="รูปแบบตอบกลับของบริการสร้างภาพไม่รองรับ")
                        mime = "image/png"
                        fmt = (data.get("output_format") or payload.get("output_format") or "png").lower()
                        if fmt in ("jpeg", "jpg"):
                            mime = "image/jpeg"
                        elif fmt == "webp":
                            mime = "image/webp"
                        return {
                            "data_url": f"data:{mime};base64,{b64}",
                            "prompt": prompt,
                            "model": model,
                            "revised_prompt": item.get("revised_prompt") or "",
                        }

                    last_error = f"{res.status_code}: {res.text[:300]}"
                    print(f"OpenAI Images error ({model}): {last_error}")
                    body = (res.text or "").lower()

                    # พารามิเตอร์เก่า — ตัดแล้วลองโมเดลเดิมต่อ
                    if res.status_code == 400 and "response_format" in body and "response_format" in payload:
                        payload.pop("response_format", None)
                        continue
                    if res.status_code == 400 and "output_format" in body and "output_format" in payload:
                        payload.pop("output_format", None)
                        continue
                    if res.status_code == 400 and "quality" in body and "quality" in payload:
                        payload.pop("quality", None)
                        continue
                    if res.status_code == 400 and "size" in body and payload.get("size") != "1024x1024":
                        payload["size"] = "1024x1024"
                        continue
                    # โมเดลไม่มี / ไม่รองรับ — ไปโมเดลถัดไป
                    if res.status_code == 400 and (
                        "model" in body or "invalid_value" in body or "does not exist" in body
                    ):
                        break
                    if res.status_code in (429, 500, 502, 503) and attempt < 2:
                        time.sleep(2 * (attempt + 1))
                        continue
                    if res.status_code == 429:
                        # โควตาโมเดลนี้เต็ม — ลองโมเดลอื่นก่อน
                        break
                    break
    except HTTPException:
        raise
    except Exception as err:
        print(f"OpenAI Images connection failed: {err}")
        raise HTTPException(status_code=502, detail="เชื่อมต่อบริการสร้างภาพไม่สำเร็จ")

    detail = last_error or "unknown"
    if "billing" in detail.lower() or "quota" in detail.lower():
        raise HTTPException(status_code=502, detail="โควตาสร้างภาพหมดหรือยังไม่เปิดสิทธิ์ Images ในบัญชี OpenAI")
    raise HTTPException(
        status_code=502,
        detail=f"สร้างภาพไม่สำเร็จ ({detail})",
    )


def _english_context(text: str, limit: int = 120) -> str:
    """ตัดอักษรไทยออกจาก context ใน prompt รูป — ลดโอกาสโดน filter / วาดตัวหนังสือไทย"""
    raw = re.sub(r"\s+", " ", (text or "").strip())
    # เหลือแค่ละติน ตัวเลข และเครื่องหมายพื้นฐาน
    cleaned = re.sub(r"[^\x20-\x7E]+", " ", raw)
    cleaned = re.sub(r"\s+", " ", cleaned).strip()
    return cleaned[:limit]


def build_photo_prompt(
    *,
    kind: str,
    label: str,
    idea: str,
    project_title: str = "",
    faculty: str = "",
) -> str:
    """ประกอบ prompt ให้ได้รูปทางการ เหมาะยื่นข้อเสนอโครงการวิจัย"""
    idea = re.sub(r"\s+", " ", (idea or "").strip())[:500]
    # ถ้า idea เป็นไทยล้วน ให้ใช้ label อังกฤษ / ค่าสำรอง
    if not idea or re.search(r"[ก-๙]", idea):
        idea = _english_context(label) or "scientific laboratory research equipment"
    title = _english_context(project_title, 100)
    faculty = _english_context(faculty, 60)
    label = re.sub(r"\s+", " ", (label or "").strip())[:120]

    # ห้ามให้โมเดลวาดตัวหนังสือในภาพ — เป็นสาเหตุตัวอักษรเพี้ยน/ไม่วิชาการ
    no_text = (
        "ABSOLUTE RULE: no text, no letters, no numbers, no labels, no captions, "
        "no watermarks, no logos, no UI chrome anywhere in the image. "
    )
    base_formal = (
        "Official academic research apparatus photograph for a Thai university research proposal. "
        "Clean white or light studio background, neutral lighting, high detail, sharp focus, "
        "no cartoon, no clipart, photorealistic catalog style. "
        + no_text
    )

    if kind in ("equipment", "circuit", "system", "lab"):
        subject = idea or _english_context(label) or "scientific laboratory equipment"
        return (
            base_formal
            + f"Photorealistic photograph of real physical equipment only: {subject}. "
            "Product datasheet photo, suitable as an apparatus figure in an engineering thesis. "
            + (f"Research field context only, do not render any writing: {title}. " if title else "")
            + (f"Faculty context: {faculty}. " if faculty else "")
        )

    if kind in ("iso3d", "3d", "model"):
        subject = idea or label or "engineering prototype"
        return (
            base_formal
            + f"Photorealistic 3D render of a real physical prototype only: {subject}. "
            "Studio product visualization, accurate materials, not toy-like. "
            + no_text
        )

    if kind in ("field", "agriculture"):
        subject = idea or label or "experimental field plot"
        return (
            base_formal
            + f"Photorealistic documentary photo of {subject} for agricultural research. "
            "Natural daylight, research site documentation, no people faces. "
            + no_text
        )

    if kind in ("classroom", "media", "education"):
        subject = idea or label or "teaching media and classroom materials"
        return (
            base_formal
            + f"Photorealistic photo of educational materials / teaching aids: {subject}. "
            "Neat desk arrangement, methodology figure style. "
            + no_text
        )

    # ไดอะแกรม/ไอเดียอิสระ — ไม่ให้ AI วาดแผนภาพ (ตัวหนังสือพัง) ให้เป็นรูปอุปกรณ์/บริบทอย่างเดียว
    subject = idea or label or "research laboratory apparatus"
    return (
        base_formal
        + f"Photorealistic photo of real research equipment or study context only: {subject}. "
        "Do NOT draw diagrams, charts, boxes, arrows, or any writing. "
        + no_text
        + (f"Project context (do not render as text): {title}. " if title else "")
    )


# ชนิดที่อนุญาตให้เจนรูป AI — เฉพาะอุปกรณ์/ฉากจริง ไม่ใช่ไดอะแกรมตัวหนังสือ
_ALLOWED_PHOTO_KINDS = {
    "equipment", "circuit", "system", "lab", "iso3d", "3d", "model",
    "field", "agriculture", "classroom", "media", "education",
}


def generate_research_image(
    *,
    kind: str = "idea",
    label: str = "",
    idea: str = "",
    project_title: str = "",
    faculty: str = "",
) -> dict:
    """เรียก OpenAI Images แล้วคืน data URL + prompt ที่ใช้

    บล็อกชนิดไดอะแกรม/ไอเดียอิสระที่ทำให้ได้ตัวหนังสือเพี้ยน — ให้ใช้แผนภาพ canvas ฝั่งหน้าเว็บแทน
    """
    idea_text = re.sub(r"\s+", " ", (idea or "").strip())
    label_text = re.sub(r"\s+", " ", (label or "").strip())
    title_text = re.sub(r"\s+", " ", (project_title or "").strip())
    if not idea_text and not label_text:
        # ถอยใช้ชื่อโครงการ — กัน 422 ตอน suggestion ส่ง kind มาแต่ไม่มี idea
        idea_text = title_text or "research laboratory equipment"
    if not idea_text:
        idea_text = label_text
    if not label_text:
        label_text = idea_text[:80]

    # ชนิดแปลก/เก่าจาก suggestion (idea/photo/diagram) → ถอยเป็น equipment ไม่ 422
    kind_key = (kind or "equipment").strip().lower()
    _KIND_ALIASES = {
        "idea": "equipment",
        "photo": "equipment",
        "image": "equipment",
        "picture": "equipment",
        "diagram": "equipment",
        "chart": "equipment",
        "framework": "equipment",
        "scope": "equipment",
        "flow": "equipment",
    }
    kind_key = _KIND_ALIASES.get(kind_key, kind_key)
    if kind_key not in _ALLOWED_PHOTO_KINDS:
        kind_key = "equipment"

    prompt = build_photo_prompt(
        kind=kind_key,
        label=label_text,
        idea=idea_text,
        project_title=title_text,
        faculty=faculty,
    )
    return _generate_from_prompt(prompt, size="1024x1024")


# เมนูอุปกรณ์สำเร็จรูป — ผู้ใช้จิ้มแล้วเจนรูปจริงได้ทันที
EQUIPMENT_PRESETS: list[dict] = [
    {
        "id": "oscilloscope",
        "label": "ออสซิลโลสโคป",
        "group": "ไฟฟ้า · อิเล็กทรอนิกส์",
        "kind": "equipment",
        "idea": "digital oscilloscope on laboratory bench",
    },
    {
        "id": "multimeter",
        "label": "มัลติมิเตอร์",
        "group": "ไฟฟ้า · อิเล็กทรอนิกส์",
        "kind": "equipment",
        "idea": "digital multimeter measuring electronic circuit",
    },
    {
        "id": "plc-panel",
        "label": "แผงควบคุม PLC",
        "group": "ไฟฟ้า · อิเล็กทรอนิกส์",
        "kind": "equipment",
        "idea": "industrial PLC control panel with wiring and HMI display",
    },
    {
        "id": "power-supply",
        "label": "แหล่งจ่ายไฟทดลอง",
        "group": "ไฟฟ้า · อิเล็กทรอนิกส์",
        "kind": "equipment",
        "idea": "laboratory DC power supply unit",
    },
    {
        "id": "3d-printer",
        "label": "เครื่องพิมพ์ 3D",
        "group": "เครื่องกล · ผลิต",
        "kind": "equipment",
        "idea": "desktop FDM 3D printer printing a mechanical part",
    },
    {
        "id": "cnc",
        "label": "เครื่อง CNC / กลึง",
        "group": "เครื่องกล · ผลิต",
        "kind": "equipment",
        "idea": "CNC milling machine in a workshop",
    },
    {
        "id": "prototype-3d",
        "label": "ชิ้นงานต้นแบบ 3D",
        "group": "เครื่องกล · ผลิต",
        "kind": "iso3d",
        "idea": "photorealistic 3D printed mechanical prototype assembly on white studio background",
    },
    {
        "id": "robot-arm",
        "label": "แขนกลอุตสาหกรรม",
        "group": "เครื่องกล · ผลิต",
        "kind": "equipment",
        "idea": "industrial robotic arm in a laboratory setting",
    },
    {
        "id": "microscope",
        "label": "กล้องจุลทรรศน์",
        "group": "วิทยาศาสตร์ · แล็บ",
        "kind": "lab",
        "idea": "research laboratory optical microscope",
    },
    {
        "id": "spectrophotometer",
        "label": "สเปกโตรโฟโตมิเตอร์",
        "group": "วิทยาศาสตร์ · แล็บ",
        "kind": "lab",
        "idea": "laboratory spectrophotometer instrument",
    },
    {
        "id": "server-rack",
        "label": "ตู้เซิร์ฟเวอร์ / เครือข่าย",
        "group": "คอมพิวเตอร์ · IT",
        "kind": "equipment",
        "idea": "network server rack with switches in a clean IT room",
    },
    {
        "id": "iot-kit",
        "label": "ชุดทดลอง IoT / บอร์ดไมโครคอนโทรลเลอร์",
        "group": "คอมพิวเตอร์ · IT",
        "kind": "equipment",
        "idea": "microcontroller development board with sensors on anti-static mat",
    },
    {
        "id": "teaching-kit",
        "label": "สื่อการสอน / ชุดกิจกรรม",
        "group": "ครุศาสตร์",
        "kind": "classroom",
        "idea": "neat formal teaching materials and activity kit on a classroom desk",
    },
    {
        "id": "projector-class",
        "label": "ห้องเรียนพร้อมโปรเจกเตอร์",
        "group": "ครุศาสตร์",
        "kind": "classroom",
        "idea": "formal classroom with projector screen and learning materials",
    },
    {
        "id": "field-plot",
        "label": "แปลงทดลองทางการเกษตร",
        "group": "เกษตรศาสตร์",
        "kind": "field",
        "idea": "agricultural experimental field plots with labeled research sections",
    },
    {
        "id": "soil-lab",
        "label": "อุปกรณ์วิเคราะห์ดิน/พืช",
        "group": "เกษตรศาสตร์",
        "kind": "lab",
        "idea": "soil and plant analysis equipment on laboratory table",
    },
    {
        "id": "survey-tool",
        "label": "เครื่องมือเก็บข้อมูลภาคสนาม",
        "group": "สังคม · ชุมชน",
        "kind": "equipment",
        "idea": "field research interview toolkit and tablet for community survey",
    },
    {
        "id": "health-device",
        "label": "เครื่องมือวัดทางสุขภาพ",
        "group": "สุขภาพ",
        "kind": "equipment",
        "idea": "clinical measurement devices blood pressure monitor and pulse oximeter on white table",
    },
]


def list_equipment_presets() -> list[dict]:
    return EQUIPMENT_PRESETS


_ALLOWED_DIAGRAM_TEMPLATES = {
    "scope", "framework", "flow", "er", "cycle", "layers", "timeline",
    "system", "classroom", "circuit", "iso3d", "network", "org", "swot",
    "pdca", "lab", "field", "media",
}
_ALLOWED_CHART_TYPES = {"bar", "line", "pie"}


def _fetch_web_snippets(query: str, limit: int = 5) -> list[str]:
    """ค้นเว็บเบา ๆ — ล้มเหลวได้ ไม่บล็อก flow หลัก"""
    q = re.sub(r"\s+", " ", (query or "").strip())[:160]
    if len(q) < 4:
        return []
    snippets: list[str] = []
    try:
        url = "https://api.duckduckgo.com/"
        params = {"q": q, "format": "json", "no_html": 1, "skip_disambig": 1}
        with httpx.Client(timeout=8.0, follow_redirects=True) as client:
            resp = client.get(url, params=params)
            if resp.status_code != 200:
                return []
            data = resp.json() if resp.content else {}
        abstract = str(data.get("AbstractText") or "").strip()
        if abstract:
            snippets.append(abstract[:280])
        related = data.get("RelatedTopics") or []
        if isinstance(related, list):
            for item in related:
                if len(snippets) >= limit:
                    break
                if isinstance(item, dict):
                    text = str(item.get("Text") or "").strip()
                    if text:
                        snippets.append(text[:220])
                    topics = item.get("Topics")
                    if isinstance(topics, list):
                        for sub in topics:
                            if len(snippets) >= limit:
                                break
                            if isinstance(sub, dict):
                                t2 = str(sub.get("Text") or "").strip()
                                if t2:
                                    snippets.append(t2[:220])
    except Exception as ex:
        print(f"image suggest web search skipped: {ex}")
    return snippets[:limit]


def _researcher_context_brief(researcher_name: str = "", researcher_id: Optional[int] = None) -> str:
    """ดึงบริบทนักวิจัยสั้น ๆ — ล้มเหลวได้"""
    try:
        from skills.prompts import build_form_source_context
        raw = build_form_source_context(researcher_name or "", researcher_id)
        return re.sub(r"\s+", " ", (raw or "").strip())[:1200]
    except Exception as ex:
        print(f"image suggest researcher context skipped: {ex}")
        return ""


def _normalize_suggestions(raw: Any, *, project_title: str, section_title: str) -> list[dict]:
    rows = raw if isinstance(raw, list) else []
    out: list[dict] = []
    for i, item in enumerate(rows[:8]):
        if not isinstance(item, dict):
            continue
        mode = str(item.get("mode") or "").strip().lower()
        if mode not in ("diagram", "photo", "chart"):
            continue
        label = re.sub(r"\s+", " ", str(item.get("label") or "").strip())[:80]
        if not label:
            continue
        blurb = re.sub(r"\s+", " ", str(item.get("blurb") or "").strip())[:160]
        reason = re.sub(r"\s+", " ", str(item.get("reason") or "").strip())[:220]
        sid = re.sub(r"[^a-zA-Z0-9_\-]", "", str(item.get("id") or f"s{i + 1}"))[:40] or f"s{i + 1}"
        entry: dict[str, Any] = {
            "id": sid,
            "mode": mode,
            "label": label,
            "blurb": blurb,
            "reason": reason,
        }
        if mode == "diagram":
            template = str(item.get("template") or "flow").strip().lower()
            if template not in _ALLOWED_DIAGRAM_TEMPLATES:
                template = "flow"
            nodes_raw = item.get("nodes") or []
            nodes: list[str] = []
            if isinstance(nodes_raw, list):
                for n in nodes_raw[:8]:
                    name = re.sub(r"\s+", " ", str(n or "").strip())[:48]
                    if name:
                        nodes.append(name)
            if len(nodes) < 2:
                nodes = ["อินพุต", "กระบวนการ", "ผลลัพธ์"]
            entry["template"] = template
            entry["nodes"] = nodes
        elif mode == "photo":
            idea = re.sub(r"\s+", " ", str(item.get("idea") or label).strip())[:280]
            kind = str(item.get("kind") or "equipment").strip().lower()
            if kind not in _ALLOWED_PHOTO_KINDS:
                kind = "equipment"
            entry["idea"] = idea
            entry["kind"] = kind
        else:
            chart = item.get("chart") if isinstance(item.get("chart"), dict) else {}
            ctype = str((chart or {}).get("type") or item.get("chart_type") or "bar").strip().lower()
            if ctype not in _ALLOWED_CHART_TYPES:
                ctype = "bar"
            labels_raw = (chart or {}).get("labels") or item.get("labels") or []
            values_raw = (chart or {}).get("values") or item.get("values") or []
            labels: list[str] = []
            values: list[float] = []
            if isinstance(labels_raw, list):
                for lb in labels_raw[:8]:
                    name = re.sub(r"\s+", " ", str(lb or "").strip())[:32]
                    if name:
                        labels.append(name)
            if isinstance(values_raw, list):
                for v in values_raw[:8]:
                    try:
                        values.append(float(v))
                    except (TypeError, ValueError):
                        continue
            if len(labels) < 2:
                labels = ["กลุ่ม A", "กลุ่ม B", "กลุ่ม C"]
            if len(values) < len(labels):
                values = (values + [10, 20, 15, 25, 12, 18])[: len(labels)]
            else:
                values = values[: len(labels)]
            entry["chart"] = {"type": ctype, "labels": labels, "values": values, "title": label}
        out.append(entry)

    if len(out) >= 3:
        return out

    # fallback ทุกศาสตร์ — ไม่ยึดวิศวะ/คอม
    title = project_title or section_title or "โครงการวิจัย"
    return [
        {
            "id": "fb-scope",
            "mode": "diagram",
            "label": "แผนภาพขอบเขตโครงการ",
            "blurb": "ประชากร พื้นที่ เวลา ตัวแปร ข้อจำกัด",
            "reason": f"เหมาะกับหัวข้อเอกสาร: {section_title or 'ขอบเขต'}",
            "template": "scope",
            "nodes": ["ประชากร/กลุ่มเป้าหมาย", "พื้นที่ศึกษา", "ระยะเวลา", "ตัวแปร/เนื้อหา", "ข้อจำกัด"],
        },
        {
            "id": "fb-framework",
            "mode": "diagram",
            "label": "กรอบแนวคิดการวิจัย",
            "blurb": "ตัวแปรต้น → กระบวนการ → ผลลัพธ์",
            "reason": f"ใช้ประกอบกรอบแนวคิดของงาน \"{title[:40]}\"",
            "template": "framework",
            "nodes": ["ตัวแปรต้น", "กระบวนการ", "ตัวแปรตาม", "ผลลัพธ์"],
        },
        {
            "id": "fb-flow",
            "mode": "diagram",
            "label": "แผนผังขั้นตอนดำเนินงาน",
            "blurb": "ลำดับขั้นตอนวิจัย",
            "reason": "ใช้กับวิธีวิจัยหรือแผนดำเนินงาน",
            "template": "flow",
            "nodes": ["ศึกษาเอกสาร", "ออกแบบเครื่องมือ", "เก็บข้อมูล", "วิเคราะห์", "สรุปผล"],
        },
        {
            "id": "fb-photo",
            "mode": "photo",
            "label": "ฉาก/เครื่องมือที่เกี่ยวข้อง",
            "blurb": "รูปประกอบบริบทงานวิจัย",
            "reason": "แสดงบริบทจริงของสาขาโครงการ",
            "kind": "equipment",
            "idea": f"realistic research context tools for project: {title[:80]}",
        },
        {
            "id": "fb-chart",
            "mode": "chart",
            "label": "กราฟเปรียบเทียบข้อมูลตัวอย่าง",
            "blurb": "แผนภูมิแท่งประกอบผล",
            "reason": "ใช้เมื่อหัวข้อเกี่ยวกับผลสำรวจหรือตัวชี้วัด",
            "chart": {
                "type": "bar",
                "title": "ตัวอย่างตัวชี้วัด",
                "labels": ["ก่อน", "ระหว่าง", "หลัง"],
                "values": [40, 65, 80],
            },
        },
    ]


def suggest_images_for_topic(
    *,
    project_title: str = "",
    section_title: str = "",
    faculty: str = "",
    hint: str = "",
    researcher_name: str = "",
    researcher_id: Optional[int] = None,
) -> dict:
    """Research ตามหัวข้อแล้วเสนอแผนภาพ / รูปจริง / กราฟ — ใช้ได้ทุกศาสตร์"""
    title = re.sub(r"\s+", " ", (project_title or "").strip())[:200]
    section = re.sub(r"\s+", " ", (section_title or "").strip())[:120]
    faculty = re.sub(r"\s+", " ", (faculty or "").strip())[:80]
    hint = re.sub(r"\s+", " ", (hint or "").strip())[:400]
    if not title and not section and not hint:
        raise HTTPException(status_code=422, detail="ใส่ชื่อโครงการหรือหัวข้อส่วนเอกสารก่อนค้นหาภาพ")

    search_q = " ".join(p for p in [title or section, faculty, "research figure diagram"] if p)
    web_snippets = _fetch_web_snippets(search_q, limit=5)
    researcher_brief = _researcher_context_brief(researcher_name, researcher_id)

    system = (
        "คุณเป็นผู้ช่วยออกแบบภาพประกอบข้อเสนอโครงการวิจัยไทย ครอบคลุมทุกศาสตร์ "
        "(เกษตร ครุ สาธารณสุข สังคม บริหาร วิทยาศาสตร์ วิศวะ IT มนุษยศาสตร์ ฯลฯ) "
        "ห้ามยึดแค่คอมพิวเตอร์หรือวิศวกรรม\n"
        "ตอบเป็น JSON เท่านั้น ไม่มี markdown\n"
        "รูปแบบ: "
        '{"domain":"สาขาที่เดา","suggestions":['
        '{"id":"s1","mode":"diagram|photo|chart","label":"ชื่อสั้น",'
        '"blurb":"คำอธิบายสั้น","reason":"ทำไมเหมาะกับหัวข้อนี้",'
        '"template":"scope|framework|flow|er|cycle|layers|timeline|system|classroom|circuit|network|org|swot|pdca|lab|field|media",'
        '"nodes":["กล่อง1","กล่อง2"],'
        '"kind":"equipment|lab|field|classroom|system",'
        '"idea":"English photo prompt without text in image",'
        '"chart":{"type":"bar|line|pie","labels":["A","B"],"values":[10,20]}}'
        "]}\n"
        "กฎ: เสนอ 5–8 ข้อ ผสม mode ให้ครบทั้ง diagram, photo, chart อย่างน้อยอย่างละ 1 "
        "เลือกชนิดตามหัวข้อส่วนเอกสาร (ขอบเขต→scope, กรอบแนวคิด→framework, วิธีวิจัย→flow, "
        "ผลสำรวจ→chart, แล็บ/ภาคสนาม→photo) "
        "nodes 2–6 ข้อเป็นภาษาไทยสั้น "
        "idea ของ photo ต้องเป็นฉาก/อุปกรณ์จริง ห้ามมีตัวหนังสือในภาพ "
        "chart ใช้ตัวเลขสมเหตุสมผลตามบริบท (ตัวอย่างได้)"
    )
    user_parts = [
        f"ชื่อโครงการ: {title or '-'}",
        f"หัวข้อส่วนในเอกสาร: {section or '-'}",
        f"คณะ/สังกัด: {faculty or '-'}",
        f"คำใบ้: {hint or '-'}",
    ]
    if researcher_brief:
        user_parts.append(f"บริบทนักวิจัยในระบบ: {researcher_brief}")
    if web_snippets:
        user_parts.append("ข้อมูลจากเว็บ (สรุปสั้น):\n- " + "\n- ".join(web_snippets))
    user_parts.append("ช่วยเสนอภาพประกอบที่เหมาะกับหัวข้อนี้")

    text, _usage = gpt_controller.query_gpt_with_usage(
        system,
        [{"role": "user", "content": "\n".join(user_parts)}],
    )
    if not text or text.startswith("คำเตือน:") or text.startswith("ขออภัย"):
        suggestions = _normalize_suggestions([], project_title=title, section_title=section)
        return {
            "domain": faculty or "ทั่วไป",
            "suggestions": suggestions,
            "sources": {
                "web_count": len(web_snippets),
                "has_researcher": bool(researcher_brief),
                "fallback": True,
            },
        }

    parsed = _parse_json_object(text)
    suggestions = _normalize_suggestions(
        parsed.get("suggestions"),
        project_title=title,
        section_title=section,
    )
    domain = re.sub(r"\s+", " ", str(parsed.get("domain") or faculty or "ทั่วไป").strip())[:80]
    return {
        "domain": domain or "ทั่วไป",
        "suggestions": suggestions,
        "sources": {
            "web_count": len(web_snippets),
            "has_researcher": bool(researcher_brief),
            "fallback": False,
        },
    }
