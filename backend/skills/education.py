"""แยกชื่อวุฒิ สาขา และหมายเหตุ ออกจากช่อง course ที่ต้นทางกรอกมาเป็นข้อความอิสระ

ต้นทางไม่มีช่อง "สาขา" แยกต่างหาก ทุกอย่างถูกพิมพ์รวมกันในช่องเดียวและรูปแบบไม่เหมือนกันสักคน
เช่น 'ปรัชญาดุษฎีบัณฑิต (ปร.ด.) สาขาวิชาการบริหารการเกษตร' / 'วศ.ม. (วิศวกรรมอาหาร)' / 'วิศวกรรมคอมพิวเตอร์'
โมดูลนี้จึงแยกให้เป็นฟิลด์ที่มีป้ายกำกับชัดเจน ก่อนส่งเข้า prompt จะได้ไม่ปนกันจนอ่านไม่รู้เรื่อง
"""
import re

# ชื่อวุฒิเต็มลงท้ายด้วยคำเหล่านี้เสมอ ใช้แยกชื่อวุฒิออกจากชื่อสาขา
DEGREE_ENDINGS = ("ดุษฎีบัณฑิต", "มหาบัณฑิต", "บัณฑิต")
DEGREE_PREFIXES = ("ประกาศนียบัตร", "อนุปริญญา", "ปริญญา")

# อักษรย่อวุฒิไทย เช่น ปร.ด. วศ.ม. ค.บ. บางเรคคอร์ดลืมจุดท้ายจึงทำให้จุดสุดท้ายไม่บังคับ
_THAI_ABBR = re.compile(r"^[ก-๙]{1,6}\.(?:[ก-๙]{1,6}\.?)?$")
# อักษรย่อวุฒิอังกฤษ เช่น Ph.D. M.Sc. D.A.Arts หรือแบบไม่มีจุดอย่าง MTCSOL
_EN_ABBR = re.compile(r"^(?:[A-Za-z]{1,5}\.){1,3}[A-Za-z]{0,8}\.?$|^[A-Z]{2,10}$")
# มีจุดตั้งแต่ต้นคำและไม่มีช่องว่าง ถือเป็นอักษรย่อ เช่น ป.วิชาชีพสัตวแพทย์
_DOTTED_HEAD = re.compile(r"^[^\s.]{1,4}\.[^\s]+$")

# วงเล็บที่เป็นเกียรตินิยมไม่ใช่ชื่อสาขา ถ้าเอาไปใส่ช่องสาขาจะกลายเป็นข้อมูลผิด
_HONOR_WORDS = ("เกียรตินิยม", "honor", "honour")

# คำนำหน้าที่บอกว่าข้อความถัดไปคือสาขา ตัดทิ้งได้เพราะติดป้าย "สาขา:" ให้อยู่แล้ว
# เรียงยาวไปสั้น ไม่งั้น "สาขา" จะกิน "สาขาวิชาเอก" เหลือ "เอก"
_MAJOR_MARKERS = ("สาขาวิชาเอก", "สาขาวิชา", "แขนงวิชา", "วิชาเอก", "สาขา", "major in", "Major in")

# ลำดับวุฒิเผื่อกรณีต้นทางไม่ได้ส่งเลข degree มา จะได้ยังเรียงถูก
_LEVEL_RANK = {
    "ปริญญาเอก": 4,
    "ปริญญาโท": 3,
    "ปริญญาตรี": 2,
    "อนุปริญญา": 1,
    "ต่ำกว่าปริญญาตรี": 1,
}


def _is_abbrev(token: str) -> bool:
    if not token or " " in token or len(token) > 40:
        return False
    return bool(_THAI_ABBR.match(token) or _EN_ABBR.match(token) or _DOTTED_HEAD.match(token))


def _is_degree_name(token: str) -> bool:
    return token.endswith(DEGREE_ENDINGS) or token.startswith(DEGREE_PREFIXES)


def strip_major_marker(text: str) -> str:
    out = (text or "").strip()
    changed = True
    while changed:
        changed = False
        for marker in _MAJOR_MARKERS:
            if out.startswith(marker):
                out = out[len(marker):].lstrip(" :-")
                changed = True
                break
    return out.strip(" -:;,.")


def _extract_parens(text: str):
    """แยกข้อความในวงเล็บออกจากข้อความนอกวงเล็บ

    เขียนเองแทน regex เพราะข้อมูลจริงมีวงเล็บซ้อนวงเล็บ เช่น
    'วท.ม. (เทคโนโลยีการจัดการระบบสารสนเทศ (การจัดการสารสนเทศสิ่งแวดล้อม))'
    ซึ่ง regex แบบ \\(([^)]*)\\) จะตัดผิดตำแหน่งจนสาขาเพี้ยน
    """
    outside, groups = [], []
    depth, start = 0, 0
    for index, char in enumerate(text):
        if char == "(":
            if depth == 0:
                start = index + 1
            depth += 1
        elif char == ")" and depth:
            depth -= 1
            if depth == 0:
                groups.append(text[start:index])
                outside.append(" ")
        elif depth == 0:
            outside.append(char)
    if depth:
        # วงเล็บเปิดค้างไม่ได้ปิด เอาส่วนที่เหลือมาเป็นกลุ่มหนึ่งดีกว่าทิ้ง
        groups.append(text[start:])
    return "".join(outside), groups


def split_course(course: str) -> dict:
    """แยก course หนึ่งบรรทัดออกเป็นชื่อวุฒิ สาขา และหมายเหตุ"""
    text = (course or "").strip()
    if not text:
        return {"degree_name": "", "major": "", "note": ""}

    abbrs, paren_majors, notes = [], [], []
    outside, groups = _extract_parens(text)
    for group in groups:
        # ห้ามตัดจุดท้ายทิ้ง ไม่งั้นอักษรย่ออย่าง ปร.ด. จะเหลือ ปร.ด
        inner = group.strip(" ,;")
        if not inner:
            continue
        if any(word in inner.lower() for word in _HONOR_WORDS):
            notes.append(inner)
        elif _is_abbrev(inner):
            abbrs.append(inner)
        else:
            paren_majors.append(strip_major_marker(inner) or inner)

    # อ่านจากซ้ายไปขวา พอเจอคำที่ไม่ใช่ชื่อวุฒิแล้วถือว่าที่เหลือทั้งหมดคือสาขา
    names, rest = [], []
    for token in outside.split():
        if rest:
            rest.append(token)
        elif _is_abbrev(token):
            abbrs.append(token)
        elif _is_degree_name(token):
            names.append(token)
        else:
            rest.append(token)

    tail = strip_major_marker(" ".join(rest))
    if tail and paren_majors:
        major = f"{tail} ({', '.join(paren_majors)})"
    else:
        major = tail or ", ".join(paren_majors)

    name = " ".join(names).strip()
    abbr = " ".join(dict.fromkeys(abbrs)).strip()
    if name and abbr:
        degree_name = f"{name} ({abbr})"
    else:
        degree_name = name or abbr

    return {"degree_name": degree_name, "major": major, "note": ", ".join(notes)}


def _year_number(value: str) -> int:
    digits = re.search(r"\d{4}", str(value or ""))
    return int(digits.group()) if digits else 0


def education_rank(item: dict) -> tuple:
    """คีย์สำหรับเรียงวุฒิจากสูงลงต่ำ ต้นทางส่งมาไม่เรียงเสมอไป"""
    rank = item.get("degree_rank") or _LEVEL_RANK.get(item.get("level", ""), 0)
    return (-rank, -_year_number(item.get("year")))


def sort_education(education: list) -> list:
    return sorted(education, key=education_rank)
