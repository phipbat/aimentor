"""สกิลจัดการเอกสารในแชท — /summarize /proofread /translate /format

คำสั่งเหล่านี้มีในเมนู Skills ของฝั่งเว็บมานาน แต่เดิมส่งเข้า GPT เปล่า ๆ
ไม่มีคำสั่งระบบชัดเจน จึงทำงานไม่ครบ ไฟล์นี้เติมบริบทให้ทุกคำสั่ง
"""
from __future__ import annotations

from typing import Optional

DOC_COMMANDS = (
    "/summarize",
    "/proofread",
    "/translate",
    "/format",
)

# /Skills หรือ /skills = เปิดเมนูรวม (ฝั่งเว็บจัดการ) — ถ้าส่งเข้าแชทให้สอนวิธีใช้
SKILLS_HUB_COMMANDS = ("/skills", "/Skills")

_DOC_HELP = {
    "/summarize": (
        "ผู้ใช้เรียกสกิล /summarize — สรุปเอกสารหรือข้อความที่แนบมา "
        "ถ้ามีไฟล์อัปโหลดในห้องนี้ ให้สรุปจากเนื้อหาไฟล์นั้นเป็นหลัก "
        "จัดเป็นหัวข้อสั้น อ่านง่าย ภาษาไทย เป็นมิตรทางวิชาการ "
        "ห้ามแต่งข้อเท็จจริงที่ไม่มีในเอกสาร "
        "ถ้ายังไม่มีไฟล์/ข้อความให้สรุป ให้ขอให้อัปโหลดหรือวางข้อความก่อน "
        "ท้ายคำตอบแนบ choices [\"สรุปสั้นกว่านี้\",\"สรุปละเอียดขึ้น\",\"แปลสรุปเป็นอังกฤษ\"] ได้"
    ),
    "/proofread": (
        "ผู้ใช้เรียกสกิล /proofread — ตรวจแก้ภาษาและคำผิดในเอกสาร/ข้อความ "
        "ถ้ามีไฟล์อัปโหลด ให้ตรวจจากเนื้อหานั้น "
        "ชี้จุดที่ควรแก้ พร้อมข้อความที่แนะนำแทน จัดเป็นรายการชัดเจน "
        "คงความหมายเดิม โทนภาษายื่นทุน/วิชาการ "
        "ห้ามเปลี่ยนสาระสำคัญเอง "
        "ถ้ายังไม่มีข้อความ ให้ขอให้อัปโหลดหรือวางข้อความก่อน "
        "ท้ายคำตอบแนบ choices [\"แก้ทั้งก้อนให้เลย\",\"เน้นจุดผิดพลาด\",\"ตรวจโทนทางการ\"] ได้"
    ),
    "/translate": (
        "ผู้ใช้เรียกสกิล /translate — แปลเอกสารวิชาการ ไทย ⇄ อังกฤษ "
        "ถ้าผู้ใช้ระบุทิศทางแล้วให้ตามนั้น ถ้าไม่ระบุให้ดูภาษาต้นทางแล้วแปลไปอีกฝั่ง "
        "คงศัพท์เทคนิคและชื่อเฉพาะให้ถูกต้อง "
        "ถ้ามีไฟล์อัปโหลด ให้แปลจากเนื้อหานั้น (สรุปหรือแปลทีละส่วนถ้ายาวมาก) "
        "ถ้ายังไม่มีข้อความ ให้ขอให้อัปโหลดหรือวางข้อความก่อน "
        "ท้ายคำตอบแนบ choices [\"แปลไทย→อังกฤษ\",\"แปลอังกฤษ→ไทย\",\"แปลแบบย่อ\"] ได้"
    ),
    "/format": (
        "ผู้ใช้เรียกสกิล /format — จัดรูปแบบเอกสารและอ้างอิงให้เป็นทางการ "
        "ช่วยจัดย่อหน้า หัวข้อ การอ้างอิง (APA/รูปแบบยื่นทุนไทย) และความสม่ำเสมอของภาษา "
        "ถ้ามีไฟล์อัปโหลด ให้จัดจากเนื้อหานั้น "
        "ถ้าเป็นรายการอ้างอิง ให้ตรวจว่ามีผู้แต่ง ปี ชื่อเรื่อง แหล่ง และลิงก์/DOI เมื่อมี "
        "ถ้ายังไม่มีข้อความ ให้ขอให้อัปโหลดหรือวางข้อความก่อน "
        "ท้ายคำตอบแนบ choices [\"จัดอ้างอิง APA\",\"จัดหัวข้อ/ย่อหน้า\",\"ตรวจลิงก์อ้างอิง\"] ได้"
    ),
}


def parse_doc_command(message: str) -> Optional[tuple[str, str]]:
    """คืน (คำสั่ง, ข้อความตามหลัง) ถ้าขึ้นต้นด้วยสกิลเอกสาร"""
    text = (message or "").strip()
    if not text.startswith("/"):
        return None
    lowered = text.lower()
    for command in DOC_COMMANDS:
        if lowered == command or lowered.startswith(command + " "):
            arg = text[len(command):].strip()
            return command, arg
    return None


def build_skills_hub_context(user_message: str) -> str:
    """เมื่อผู้ใช้พิมพ์ /Skills เปล่า ๆ — สอนรายการสกิลทั้งหมด"""
    text = (user_message or "").strip()
    lowered = text.lower()
    if lowered not in ("/skills",) and not lowered.startswith("/skills "):
        return ""
    # ถ้ามีข้อความต่อท้ายที่ไม่ใช่เว้นว่างอย่างเดียว ให้ปล่อยสกิลอื่นจัดการ
    rest = text[7:].strip() if lowered.startswith("/skills") else ""
    if rest:
        return ""
    return (
        "\n\n===== เมนู Skills =====\n"
        "ผู้ใช้เปิด /Skills เพื่อดูสกิลทั้งหมด "
        "ให้อธิบายสั้น ๆ เป็นภาษาไทยว่ามีสกิลอะไรบ้าง และวิธีใช้:\n"
        "- /user ชื่อ นามสกุล — ดูประวัติและผลงานบุคลากร\n"
        "- /expert ชื่อคณะ — รายชื่อตามสังกัด\n"
        "- /profile /research /journal /proceeding /book /patent /award /academic /lecture /all "
        "— ดูเฉพาะหมวด (ต่อท้ายชื่อคนได้)\n"
        "- /summarize /proofread /translate /format — จัดการเอกสารที่อัปโหลด\n"
        "- /folder — เลือกโฟลเดอร์โปรเจกต์ให้ห้องแชทนี้ใช้เป็นบริบท "
        "(เช่น /folder แบบฟอร์ม หรือ /folder ทั้งหมด)\n"
        "แนะนำให้พิมพ์ / แล้วเลือกจากเมนู หรือพิมพ์ /Skills แล้วเว้นวรรคเพื่อเปิดไอคอนสกิลทั้งหมด "
        "ท้ายคำตอบแนบ choices "
        '["/user","/expert","/folder","/Skills"] ได้\n'
        "===== จบเมนู Skills =====\n"
    )


def build_doc_skill_context(user_message: str, has_documents: bool = False) -> str:
    """แนบคำสั่งระบบเมื่อผู้ใช้เรียกสกิลเอกสาร หรือ /Skills"""
    hub = build_skills_hub_context(user_message)
    if hub:
        return hub

    parsed = parse_doc_command(user_message)
    if not parsed:
        return ""
    command, argument = parsed
    guide = _DOC_HELP.get(command)
    if not guide:
        return ""

    lines = [
        f"\n\n===== สกิลเอกสาร {command} =====",
        guide,
    ]
    if has_documents:
        lines.append(
            "ในห้องนี้มีไฟล์อัปโหลดแล้ว — ใช้เนื้อหาเอกสารที่ระบบแนบใน prompt เป็นแหล่งหลัก"
        )
    else:
        lines.append(
            "ยังไม่มีไฟล์ในห้องนี้ — ถ้าผู้ใช้ไม่ได้วางข้อความต่อท้ายคำสั่ง "
            "ให้ขออัปโหลด Word/PDF หรือวางข้อความก่อนทำสกิล"
        )
    if argument:
        # ตัดคำสั่งออกแล้วเหลือโจทย์เพิ่ม เช่น /translate เป็นอังกฤษ
        lines.append(f'ข้อความ/โจทย์เพิ่มจากผู้ใช้: "{argument[:500]}"')
    lines.append("===== จบสกิลเอกสาร =====\n")
    return "\n".join(lines)
