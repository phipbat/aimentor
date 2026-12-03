"""ค่าคงที่และทะเบียนคำสั่งของสกิลค้นนักวิจัย แก้ที่นี่ที่เดียวแล้วมีผลทุกไฟล์"""
import os
import re

EXPERT_API_BASE = os.getenv("URU_EXPERT_API_BASE", "https://expert.uru.ac.th/api/experts").rstrip("/")
# หน้าโปรไฟล์จริงอยู่ที่ /resume/<base64(users_id)> เช่น id 588 → NTg4
# ห้ามใช้ /expert/profile/{id} — เปิดแล้วได้ 404
EXPERT_PROFILE_URL = os.getenv("URU_EXPERT_PROFILE_URL", "https://expert.uru.ac.th/resume").rstrip("/")
CACHE_TTL_SECONDS = 21600
PROFILE_CACHE_TTL_SECONDS = 3600
# เดิมรอ 45 วินาที ตอนเทสโลคอล expert.uru.ac.th ต่อไม่ถึงแล้วทุกหน้า/ทุกแชทค้างทั้งนาที
REQUEST_TIMEOUT = 8.0
REQUEST_CONNECT_TIMEOUT = 2.0
# ต่อไม่ถึงแล้วไม่ยิงซ้ำทันที กันเปิดหน้าแล้วรอ timeout รอบแล้วรอบเล่า
API_DOWN_BACKOFF_SECONDS = 120

# ข้อมูลในฐานนี้ผู้ใช้พิมพ์เข้ามาเอง ต้องจำกัดความยาวกันคนกรอกยาวผิดปกติจนเปลือง token
MAX_FIELD_CHARS = 700
MAX_ITEMS_PER_GROUP = 80
MIN_MEANINGFUL_CHARS = 8

# เรียงจากยาวไปสั้น เพราะตัดจากหน้าสุด ถ้าสั้นมาก่อนจะกิน "รองศาสตราจารย์" เหลือ "รอง"
THAI_TITLES = (
    "ศาสตราจารย์เกียรติคุณ", "รองศาสตราจารย์", "ผู้ช่วยศาสตราจารย์", "ศาสตราจารย์",
    "ว่าที่ร้อยตรีหญิง", "ว่าที่ร้อยตรี", "นางสาว", "อาจารย์", "คุณครู",
    "ผศ.ดร.", "รศ.ดร.", "ศ.ดร.", "ผศ.", "รศ.", "ศ.", "ดร.", "น.ส.",
    "นาย", "นาง", "คุณ", "ครู",
)

# ชื่อกลุ่มผลงานที่ใช้แสดงผลและใช้เขียนลง prompt
WORK_GROUPS = (
    ("research", "งานวิจัย"),
    ("journals", "บทความตีพิมพ์ในวารสาร"),
    ("proceedings", "บทความในการประชุมวิชาการ"),
    ("books", "หนังสือและตำรา"),
    ("patents", "สิทธิบัตรและอนุสิทธิบัตร"),
    ("academics", "ผลงานทางวิชาการอื่น"),
    ("hsps", "ผลงานรับใช้สังคม"),
    ("awards", "รางวัลและการเชิดชูเกียรติ"),
    ("lecturers", "งานบรรยายและวิทยากร"),
)

# ที่ยกเข้า prompt เอาเฉพาะผลงานวิจัย ตัดงานบรรยายออกเพราะบางคนมีเป็นร้อยรายการและไม่ใช่คำตอบที่ถูกถาม
PROMPT_GROUPS = tuple(g for g in WORK_GROUPS if g[0] != "lecturers")

# แบ่งโควตาความยาวให้ทุกกลุ่มตามน้ำหนักนี้ กลุ่มที่คนถามบ่อยได้ที่มากกว่า แต่ทุกกลุ่มต้องได้ที่อย่างน้อยหนึ่งรายการ
PROMPT_GROUP_WEIGHTS = {"research": 3, "journals": 2, "proceedings": 2}

_TAG_WITH_BODY = re.compile(r"<(script|style|iframe|object|embed)\b[^>]*>.*?</\1>", re.I | re.S)
_ANY_TAG = re.compile(r"<[^>]*>")
_WHITESPACE = re.compile(r"\s+")

# ข้อมูลจริงมีอักขระกว้างศูนย์ (U+200B) ปนมาจากการคัดลอกข้อความจาก Word
# เช่นคำว่า ปรัชญาดุษฎีบัณฑิต ที่มีอักขระล่องหนคั่นระหว่างพยางค์
# แต่ \s ของ Python ไม่นับว่าเป็นช่องว่าง มันจึงรอดมาทุกด่านจนสาขาแสดงผลเพี้ยน
# และทำให้ค้นชื่อคณะไม่เจอทั้งที่ตัวอักษรดูเหมือนกันเป๊ะ
_ZERO_WIDTH = re.compile(
    "[" + "\u00ad\u200b\u200c\u200d\u200e\u200f"
          + "\u2060\u2061\u2062\u2063\u2064\ufeff" + "]"
)
# อักขระควบคุมที่หลงมา แทนด้วยช่องว่าง ไม่ลบทิ้ง ไม่งั้นคำสองคำจะติดกัน
_CONTROL_CHARS = re.compile(
    "[" + "\u0000-\u0008\u000b\u000c\u000e-\u001f"
          + "\u007f-\u009f\u202a-\u202e" + "]"
)

# ต้องมีช่องว่างหรือจุดเริ่มข้อความนำหน้า ไม่งั้น "ทำนาย" จะถูกนับว่าเจอคำนำหน้า "นาย"
_PERSON_TITLE = re.compile(r"(?:^|[\s(\[\"'.,\-])(?:" + "|".join(re.escape(t) for t in THAI_TITLES) + r")")
RESEARCH_WORDS = ("วิจัย", "ผลงาน", "ตีพิมพ์", "บทความ", "เชี่ยวชาญ", "นักวิจัย", "สิทธิบัตร", "ตำรา", "research", "publication")

# คำสั่งที่รับชื่อคน ค่าคือกลุ่มผลงานที่จะดึง None = เอาทุกกลุ่ม, () = เอาแต่ประวัติไม่เอาผลงาน
NAME_COMMANDS = {
    "/user": None,
    "/profile": (),
    "/research": ("research",),
    "/journal": ("journals",),
    "/proceeding": ("proceedings",),
    "/book": ("books",),
    "/patent": ("patents",),
    "/award": ("awards",),
    "/academic": ("academics", "hsps"),
    "/lecture": ("lecturers",),
    "/all": None,
}

# /user ใช้เลือกว่าจะดูของใคร ส่วนหมวดข้อมูลปล่อยให้คำสั่งที่ต่อท้ายเป็นคนกำหนด
SELECTOR_COMMANDS = ("/user",)

# คำสั่งที่รับชื่อคณะหรือหน่วยงาน แล้วคืนรายชื่อคนในสังกัดนั้น
UNIT_COMMANDS = ("/expert",)

EXPERT_COMMANDS = tuple(NAME_COMMANDS) + UNIT_COMMANDS

# สกิลจัดการเอกสารในเมนู Skills (ฝั่งเว็บ) — ต้องมีคำสั่งระบบรองรับใน doc_skills.py
DOC_COMMANDS = (
    "/summarize",
    "/proofread",
    "/translate",
    "/format",
)
