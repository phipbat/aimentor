"""อ่านคำสั่งที่ผู้ใช้พิมพ์ เช่น /user สมหญิง รักเรียน /research แล้วแปลว่าต้องดึงข้อมูลหมวดไหน

ชื่อในตัวอย่างทุกที่ในไฟล์นี้เป็นชื่อสมมุติ ไม่ใช่ชื่อบุคคลจริงในฐานข้อมูล
"""
from skills.config import DOC_COMMANDS, EXPERT_COMMANDS, NAME_COMMANDS, SELECTOR_COMMANDS, WORK_GROUPS
from skills.directory import clean_text

# ป้ายไทยของแต่ละสกิล — ใช้กำชับ AI ให้ตอบตรงหมวดที่เลือก
COMMAND_LABELS = {
    "/user": "ประวัติและผลงานทั้งหมด",
    "/profile": "ประวัติ การศึกษา ความเชี่ยวชาญ",
    "/research": "โครงการวิจัยและแหล่งทุน",
    "/journal": "บทความตีพิมพ์ในวารสาร",
    "/proceeding": "บทความในการประชุมวิชาการ",
    "/book": "หนังสือและตำรา",
    "/patent": "สิทธิบัตรและอนุสิทธิบัตร",
    "/award": "รางวัลและการเชิดชูเกียรติ",
    "/academic": "ผลงานวิชาการและผลงานรับใช้สังคม",
    "/lecture": "งานบรรยายและวิทยากร",
    "/all": "ทุกหมวดผลงาน",
    "/expert": "รายชื่อบุคลากรตามสังกัด",
}


def _is_command_token(lowered: str, index: int, command: str) -> bool:
    before_ok = index == 0 or lowered[index - 1].isspace()
    after = index + len(command)
    after_ok = after == len(lowered) or lowered[after].isspace()
    return before_ok and after_ok


def parse_expert_command(message: str):
    """แยกคำสั่งทั้งชุดในข้อความเดียว เช่น '/user สมหญิง รักเรียน /research' คืน [(คำสั่ง, ข้อความตามหลัง), ...]"""
    text = (message or "").strip()
    if not text.startswith("/"):
        return None

    lowered = text.lower()
    hits = []
    for command in EXPERT_COMMANDS:
        start = 0
        while True:
            index = lowered.find(command, start)
            if index < 0:
                break
            # ต้องเป็นคำเดี่ยว ๆ ไม่งั้น /user จะไปโดนจับใน /username
            if _is_command_token(lowered, index, command):
                hits.append((index, command))
            start = index + 1

    if not hits or hits[0][0] != 0 and not any(i == 0 for i, _ in hits):
        return None

    # จุดตัดสกิลเอกสารที่แทรกกลางข้อความ — ไม่ให้อาร์กิวเมนต์ของ /journal กินคำว่า /translate
    cut_points = set()
    for command in DOC_COMMANDS:
        start = 0
        while True:
            index = lowered.find(command, start)
            if index < 0:
                break
            if _is_command_token(lowered, index, command):
                cut_points.add(index)
            start = index + 1

    hits.sort()
    segments = []
    for order, (index, command) in enumerate(hits):
        arg_start = index + len(command)
        next_hit = hits[order + 1][0] if order + 1 < len(hits) else len(text)
        # ตัดก่อนสกิลเอกสารที่อยู่ระหว่างคำสั่งนี้กับคำสั่งถัดไป
        mid_cuts = [p for p in cut_points if arg_start <= p < next_hit]
        arg_end = min(mid_cuts + [next_hit])
        raw_arg = text[arg_start:arg_end]
        # ตัดเศษคำสั่งเอกสารที่หลงเหลือในอาร์กิวเมนต์
        for doc in DOC_COMMANDS:
            raw_arg = raw_arg.replace(doc, " ").replace(doc.upper(), " ")
        segments.append((command, clean_text(raw_arg, 200)))
    return segments


def selected_section_commands(segments: list) -> list:
    """รายการสกิลหมวดข้อมูลที่ผู้ใช้เลือก (ไม่รวม /user ที่ใช้แค่เลือกคน)"""
    return [c for c, _a in segments if c in NAME_COMMANDS and c not in SELECTOR_COMMANDS]


def resolve_command_groups(segments: list):
    """รวมกลุ่มข้อมูลจากคำสั่งทั้งชุด /user มีหน้าที่เลือกคนเท่านั้น หมวดข้อมูลมาจากคำสั่งที่ต่อท้าย"""
    # /user เป็นตัวเลือกคน ไม่ใช่ตัวกำหนดหมวด ไม่งั้น /user ชื่อ /profile จะถูกดึงกลับไปเป็นทุกหมวด
    sections = selected_section_commands(segments)
    if not sections:
        return None
    # /all คือขอครบทุกหมวดที่ฐานข้อมูลมี ต้องชนะคำสั่งเจาะจงที่พิมพ์มาด้วยกัน
    if "/all" in sections:
        return tuple(key for key, _label in WORK_GROUPS)

    groups = []
    for command in sections:
        groups.extend(NAME_COMMANDS[command] or ())
    return tuple(dict.fromkeys(groups))


def describe_selected_skills(segments: list) -> str:
    """ข้อความกำชับว่าผู้ใช้เลือกสกิลอะไรบ้าง"""
    sections = selected_section_commands(segments)
    if not sections:
        return "ผู้ใช้เลือก /user — ให้สรุปประวัติและผลงานภาพรวมอย่างเป็นระเบียบ"
    labels = [f"{cmd} ({COMMAND_LABELS.get(cmd, cmd)})" for cmd in sections]
    return "ผู้ใช้เลือกสกิล: " + ", ".join(labels)
