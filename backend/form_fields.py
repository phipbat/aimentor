"""สแกนหา "ช่องกรอก" ในแบบฟอร์ม .docx แล้วคืนเป็น schema สำหรับสร้างฟอร์มเว็บ

ที่มาของโมดูลนี้
    เดิมการกรอกแบบฟอร์มให้ AI เดาเอาเองว่าข้อความไหนในไฟล์คือช่องที่ต้องแทน
    (ดู system_instruction ใน chat_controller.create_chat_message) ซึ่งพลาดบ่อย
    จนต้องมีข้อความแก้ตัวว่า "หาข้อความอ้างอิงที่ระบุมาไม่พบในเอกสาร"

    โมดูลนี้กลับด้าน: อ่านช่องกรอกออกมาจากไฟล์จริงก่อน แล้วค่อยให้คนหรือ AI
    เติมค่าลงช่องที่ระบบรู้จักอยู่แล้ว ข้อความที่ใช้ค้นจึงคัดมาจากเอกสารตรง ๆ
    ไม่ใช่สิ่งที่เดาขึ้นมา

ข้อควรรู้เรื่องความซ้ำ
    ในแบบฟอร์มจริง จุดไข่ปลาชุดเดียวกันโผล่ซ้ำได้หลายสิบจุด (เช่น "............"
    พบ 25 ครั้งในฟอร์ม สวพ.01) การค้นด้วยข้อความอย่างเดียวจึงไม่พอ
    ทุกฟิลด์จึงพก paragraph_index กับ occurrence ไว้ระบุตำแหน่งให้ชี้ชัดจุดเดียว

โมดูลนี้อ่านอย่างเดียว ไม่แก้ไฟล์ ตัวเขียนกลับต้องใช้ iter_form_paragraphs()
เป็นตัวไล่ย่อหน้า ไม่งั้น paragraph_index จะชี้ผิดตำแหน่ง
"""

import hashlib
import re
from typing import Iterator, Optional

from docx.document import Document as DocxDocument
from docx.oxml.ns import qn
from docx.table import Table, _Cell
from docx.text.paragraph import Paragraph

from docx_tools import iter_block_items

# ช่องเว้นสำหรับกรอก: จุด จุดไข่ปลา หรือขีดล่าง ติดกันตั้งแต่ 3 ตัวขึ้นไป
# ต้อง 3 ตัวขึ้นไป ไม่ใช่ 2 ไม่งั้นจะไปกิน ".." ที่เป็นเครื่องหมายวรรคตอนปกติ
BLANK_RE = re.compile(r"[.…．]{3,}|[_＿]{3,}")

# ช่องติ๊กในแบบฟอร์มราชการ มาได้หลายอักขระมากเพราะแต่ละคนพิมพ์คนละฟอนต์
#
# ช่วง U+F000-U+F8FF คือ Private Use Area ที่ Word ใช้เก็บสัญลักษณ์ของฟอนต์
# Wingdings/Symbol ช่องติ๊กในฟอร์ม สวพ.01 เก็บมาแบบนี้จริง (U+F70A, U+F70B, U+F712)
# ถ้าไม่ดักช่วงนี้ไว้จะมองไม่เห็นช่องติ๊กเลยสักช่อง
CHECKBOX_CHARS = "☐☑☒⬜□▢◻◼\U0001f5c6✔✓○⭘"
# ตัดช่วง U+F700-U+F71F ออก เพราะเป็นสระ/วรรณยุกต์ไทยของฟอนต์รุ่นเก่า ไม่ใช่สัญลักษณ์
CHECKBOX_RE = re.compile("[" + CHECKBOX_CHARS + "\\uf000-\\uf6ff\\uf720-\\uf8ff]")

# ช่องเว้นอีกแบบ: เว้นด้วยช่องว่างยาวหรือแท็บ ไม่ได้ขีดจุดไข่ปลาไว้
#
# แบบฟอร์มอย่าง สวพ.05 เว้นที่กรอกแบบนี้ทั้งหน้า ("ส่วนราชการ คณะ<25 ช่องว่าง>มหาวิทยาลัย")
# ถ้าจับแต่จุดไข่ปลาจะมองไม่เห็นช่องพวกนี้เลย
#
# ต้อง 3 ตัวขึ้นไป ไม่งั้นจะไปกินช่องว่างระหว่างคำปกติ
#
# ยกเว้นช่องว่างสองตัวที่ "ท้ายย่อหน้า" ซึ่งรับไว้ด้วย เพราะหัวบันทึกข้อความ
# ลงท้ายว่า "โทร.  " (เคาะสองที) แล้ว Word ลากเส้นต่อไปจนสุดขอบขวาด้วยรูปเส้น
# ไม่ใช่ช่องว่าง ถ้าไม่รับไว้จะไม่มีช่องให้กรอกเบอร์โทรเลยสักใบ
# ตัวที่รับเพิ่มอยู่ท้ายสุดของย่อหน้าเสมอ ลำดับ (occurrence) ของช่องเดิมจึงไม่เลื่อน
GAP_RE = re.compile(r"[  ]{3,}|	+|[  ]{2}(?=$)")

# ต้นฉบับเขียนกำกับไว้เองว่าช่องนี้ควรเป็นรายการให้เลือก
SELECT_HINT_RE = re.compile(r"\(\s*เป็น\s*dropdown[^)]*\)")

# คำที่บอกว่าช่องนี้ต้องพิมพ์ยาว ควรเป็น textarea ไม่ใช่ input บรรทัดเดียว
LONG_TEXT_WORDS = ("รายละเอียด", "คำอธิบาย", "อธิบาย", "เหตุผล", "ประโยชน์ที่คาดว่า")

# หน่วยนับที่ฟอร์มไทยเขียนไว้ "หลัง" ช่องกรอก เช่น "ระยะเวลา ...... ปี ...... เดือน"
# ต้องรู้จักไว้ ไม่งั้นช่องที่สองจะถูกตั้งชื่อว่า "ปี" ทั้งที่มันคือช่องกรอกจำนวนเดือน
# ช่องว่างท้ายย่อหน้าปกติคือการจัดหน้า ไม่ใช่ช่องกรอก ยกเว้นย่อหน้าที่จบด้วยคำพวกนี้
# ในหัวบันทึกข้อความ "วันที่" กับ "โทร." ถูกทิ้งท้ายไว้ให้เขียนต่อเสมอ
TAIL_LABEL_WORDS = ("วันที่", "โทร.", "โทร", "เลขที่", "ที่")

UNIT_WORDS = (
    "ปี", "เดือน", "วัน", "สัปดาห์", "ชั่วโมง", "นาที",
    "บาท", "คน", "ครั้ง", "ระดับ", "รายการ", "แห่ง", "ชิ้น",
    "เปอร์เซ็นต์", "%",
)

# ป้ายกำกับที่ลากมาทั้งดุ้นจะยาวเกินไป ตัดให้เหลือเท่าที่อ่านรู้เรื่อง
MAX_LABEL_CHARS = 90

# รุ่นของรูปแบบ schema — เพิ่มเลขทุกครั้งที่ตัวสแกนหาช่องชนิดใหม่ได้
# ไฟล์ .fields.json ที่เก็บไว้ก่อนหน้าจะถูกสแกนใหม่ (ค่าที่กรอกไว้ยังอยู่ครบ)
# 2 = เพิ่มช่องเนื้อหาหัวข้อ (s000)
# 3 = เพิ่มช่องต่อท้ายป้าย "โครงการ :" (l000) และช่องในแถวตารางที่ว่างทั้งแถว (r000)
# 4 = ลายนิ้วมือเอกสารนับเฉพาะโครงสร้าง ไม่นับถ้อยคำ (ดู document_fingerprint)
# 5 = ดอกจันสีแดง (ช่องบังคับ) ไม่นับเป็นคำแนะนำ และป้าย "หมายเหตุ:" ที่มีคำอธิบายตามมาไม่ใช่ช่องกรอก
# 6 = บุลเล็ต (จุด/สี่เหลี่ยม) ไม่นับเป็นเลขข้อ — บรรทัดตัวเลือกไม่ใช่หัวข้อให้เขียน
# 7 = หัวบันทึกข้อความมีช่องกรอกเบอร์โทร (ท้ายบรรทัดเคาะสองที) รหัสชุด t เลื่อนหนึ่งช่อง
# 9 = อ่านเนื้อหาใน content control (w:sdt) ด้วย — ทุนส่วนตัวได้ตาราง/ข้อ 2-3 คืน
#     สวพ.01 สามใบเลิกเติมพื้นที่เขียนใต้ "พื้นที่ที่ได้รับประโยชน์" เพราะต้นฉบับมีเนื้อหาอยู่แล้ว
# 10 = อ่านหัวตารางใน w:sdt กลางย่อหน้า (ปี/กิจกรรมของแผนดำเนินงานทุนส่วนตัว)
#     เติมช่องที่เคยหายต่อท้ายชุด c ห้ามแทรกกลางคัน ไม่งั้น id เดิมเลื่อนทั้งใบ
SCHEMA_VERSION = 10

# ---- ป้ายชื่อที่ลงท้ายด้วยทวิภาค แต่ไม่มีที่ให้เขียนต่อ ----
# สวพ.03/07/09 เขียน "โครงการ :" "งบประมาณที่ได้รับ :" ไว้เปล่า ๆ ไม่มีจุดไข่ปลาตามหลัง
# (ตรวจทั้งชุดเจอ 28 จุดใน 4 ใบ)
COLON_END_RE = re.compile(r"[:：]\s*$")
COLON_LABEL_CHARS = 60

# ---- หัวข้อที่ให้เขียนเนื้อหา แต่ต้นฉบับไม่มีที่ให้กรอก ----
# ข้อเสนอโครงการเขียนแค่หัวข้อตัวหนากับคำแนะนำสีแดง เช่น "วัตถุประสงค์ (ระบุเป็นข้อ)"
# ไม่มีจุดไข่ปลาให้จับ ตัวสแกนเดิมจึงมองไม่เห็น ทั้งที่เป็นส่วนที่ต้องเขียนมากที่สุด
# (ตรวจทั้ง 37 ใบ เจอราว 27 หัวข้อใน 4 ใบ)
PROMPT_WORDS_RE = re.compile(
    r"\(\s*(?:ระบุ|โปรด|กรุณา|แสดง|อธิบาย|เฉพาะ|ไม่เกิน|สรุป)|คำสำคัญ|คำอธิบาย|ความสอดคล้อง"
)
# หัว "ส่วนที่ 2 ข้อมูลโครงการวิจัย" เป็นชื่อหมวด ไม่ใช่หัวข้อให้เขียน
PART_RE = re.compile(r"^\s*ส่วนที่\s*[0-9๐-๙]")
# หัวข้อที่ไม่มีคำแนะนำ ยอมรับเป็นที่ให้เขียนเฉพาะหัวข้อมีเลขข้อที่สั้น และเว้นที่ไว้ใต้ตัวเอง
# ไม่มีเลขข้อคือหัวหนังสือ คำบรรยายรูป หรือ "เรื่อง ..." ของบันทึกข้อความ (เจอ 17 จุดใน 10 ใบ)
SECTION_TITLE_CHARS = 60
# เลขข้อที่พิมพ์ไว้ในข้อความเอง ("2.6 ระเบียบวิธีวิจัย" "1. ผู้รับผิดชอบ")
NUMBERED_RE = re.compile(r"^\s*[0-9๐-๙]+(?:\.[0-9๐-๙]+)*\s*[.)]")
NUMBER_PREFIX_RE = re.compile(r"^\s*[0-9๐-๙]+(?:\.[0-9๐-๙]+)*\s*[.)]?\s*")
# ย่อหน้าที่มีแต่เลขข้อ ("1." "2.") คือบรรทัดที่เว้นไว้ให้เขียนเป็นข้อ ๆ ไม่ใช่เนื้อหา
MARKER_ONLY_RE = re.compile(r"^\s*(?:[0-9๐-๙]+\s*[.)]|\(\s*[0-9๐-๙]+\s*\)|[-–•●○▪])\s*$")
# บรรทัดลงนามเป็นที่เซ็นด้วยมือ ไม่ใช่ที่ให้พิมพ์เนื้อหา
SIGN_RE = re.compile(r"ลงนาม|ลงชื่อ|ลายมือชื่อ")

# เลขข้อ/บุลเล็ตที่นำหน้าป้ายกำกับ ตัดทิ้งเพราะฟอร์มเว็บมีเลขลำดับของตัวเองอยู่แล้ว
_LEADING_MARKER_RE = re.compile(r"^\s*(?:[0-9๐-๙]+\s*[.)\]]|[-•●○▪–—*]|\([0-9๐-๙]+\))\s*")
_WHITESPACE_RE = re.compile(r"\s+")


# สระและวรรณยุกต์ไทยที่ฟอนต์รุ่นเก่าเก็บไว้ในช่วง Private Use Area
# ถอดรหัสจากบริบทในไฟล์จริงของ สวพ. ทีละตัว เช่น "เป\uf712น" คือ "เป็น"
THAI_PUA = {
    "\uf702": "\u0e35",  # ี  (ประจำป\uf702งบประมาณ -> ประจำปีงบประมาณ)
    "\uf70a": "\u0e48",  # ่  (ใหม\uf70a -> ใหม่)
    "\uf70b": "\u0e49",  # ้  (ให\uf70b -> ให้)
    "\uf712": "\u0e47",  # ็  (เป\uf712น -> เป็น)
}

# ตัวที่เหลือในช่วงนี้เป็นวรรณยุกต์ที่ถูกย้ายไปต่อท้ายคำ ซ้ำกับที่มีอยู่แล้ว
# ตัดทิ้งดีกว่าใส่ซ้ำ (เช่น "วิทยาศาสตร์\uf70e" ที่มี ์ อยู่แล้ว)
THAI_PUA_DROP = "".join(chr(c) for c in range(0xF700, 0xF720))


def fix_thai_pua(text: str) -> str:
    """คืนตัวอักษรไทยจากรหัส PUA — แทนแบบตัวต่อตัว ความยาวไม่เปลี่ยน"""
    if not text:
        return text
    out = []
    for ch in text:
        if ch in THAI_PUA:
            out.append(THAI_PUA[ch])
        elif ch in THAI_PUA_DROP:
            # แทนด้วยช่องว่างเพื่อรักษาความยาว ตำแหน่งช่องกรอกจะได้ไม่เลื่อน
            out.append(" ")
        else:
            out.append(ch)
    return "".join(out)


class _Located:
    """ย่อหน้าหนึ่งย่อหน้า พร้อมบอกว่ามันนั่งอยู่ช่องไหนของตารางไหน

    ต้องรู้ตำแหน่งในตาราง เพราะแบบฟอร์มวางป้ายกำกับไว้คนละช่องกับช่องกรอกเป็นเรื่องปกติ
    เช่น ช่องซ้ายเขียน "ชื่อโครงการ" ช่องขวาเป็นจุดไข่ปลาว่าง ๆ
    ถ้าดูแต่ย่อหน้าตัวเอง จะได้ป้ายกำกับว่างเปล่า
    """

    __slots__ = ("paragraph", "row_texts", "col", "header_texts", "cell_id")

    def __init__(self, paragraph, row_texts=None, col=None, header_texts=None, cell_id=None):
        self.paragraph = paragraph
        self.row_texts = row_texts or []
        self.col = col
        self.header_texts = header_texts or []
        # ตัวตนจริงของช่องตาราง ช่องที่ผสานกันจะได้ค่าเดียวกันทุกคอลัมน์ที่มันกิน
        self.cell_id = cell_id


def _cell_plain_text(cell: _Cell, *, include_sdt: bool = False) -> str:
    """ข้อความในช่องตาราง

    หัวคอลัมน์ "ปี(งบประมาณ)" / "กิจกรรม" ของทุนส่วนตัวถูกห่อด้วย content control
    กลางย่อหน้า (w:p > w:sdt) — paragraph.text ของ python-docx อ่านไม่เห็น
    include_sdt=True จะรวมข้อความใน sdt ด้วย ใช้ตอนเติมช่องที่เคยหาย
    ห้ามเปิดตอนสแกนรอบแรก ไม่งั้นลำดับ c000 เลื่อนทั้งใบ
    """
    parts = [p.text.strip() for p in cell.paragraphs if p.text.strip()]
    if parts:
        return " ".join(parts)
    if not include_sdt:
        return ""
    texts = [node.text for node in cell._tc.findall(".//" + qn("w:t")) if node.text]
    return "".join(texts).strip()


def _walk(parent, row_texts=None, col=None, header_texts=None, cell_id=None,
          rows=None) -> Iterator[_Located]:
    """ไล่ย่อหน้าทั้งเอกสารตามลำดับจริง พร้อมพกบริบทของตารางติดไปด้วย

    rows คือตัวนับแถวที่เดินต่อเนื่องทั้งเอกสาร ใช้ประกอบเป็นกุญแจของช่องตาราง
    ห้ามใช้ id() ของ element เป็นกุญแจ เพราะ lxml สร้าง proxy ใหม่ได้เรื่อย ๆ
    และที่อยู่หน่วยความจำถูกใช้ซ้ำ ทำให้ช่องคนละช่องชนกันแบบสุ่ม
    """
    if rows is None:
        rows = [0]

    for block in iter_block_items(parent):
        if isinstance(block, Paragraph):
            yield _Located(block, row_texts, col, header_texts, cell_id)
            continue

        if not isinstance(block, Table):
            continue

        # แถวแรกของตารางมักเป็นหัวคอลัมน์ เก็บไว้ใช้เป็นป้ายกำกับสำรอง
        try:
            header = [_cell_plain_text(c) for c in block.rows[0].cells]
        except (IndexError, ValueError):
            header = []

        for row in block.rows:
            try:
                cells = list(row.cells)
            except (IndexError, ValueError):
                # แถวที่ผสานช่องแบบซับซ้อนอ่านไม่ได้ ข้ามไปดีกว่าให้พังทั้งไฟล์
                continue

            texts = [_cell_plain_text(c) for c in cells]
            rows[0] += 1
            row_uid = rows[0]

            # ช่องที่ผสานแนวนอน python-docx คืนอ็อบเจกต์เดิมซ้ำหลายคอลัมน์
            # เทียบด้วย is กับตัวที่อยู่ในลิสต์เดียวกัน ปลอดภัยกว่าใช้ id()
            first_col = []
            for index, cell in enumerate(cells):
                at = index
                for prev in range(index):
                    if cells[prev]._tc is cell._tc:
                        at = first_col[prev]
                        break
                first_col.append(at)

            for index, cell in enumerate(cells):
                yield from _walk(cell, texts, index, header, (row_uid, first_col[index]), rows)


def _clean_label(text: str) -> str:
    label = _WHITESPACE_RE.sub(" ", fix_thai_pua(text) or "").strip()
    label = SELECT_HINT_RE.sub("", label).strip()
    label = _LEADING_MARKER_RE.sub("", label)
    # จุดไข่ปลาที่ค้างอยู่หน้า/หลังป้ายกำกับ ไม่ใช่ตัวป้าย
    label = BLANK_RE.sub(" ", label)
    label = _WHITESPACE_RE.sub(" ", label).strip(" :：-–—\t")

    if len(label) > MAX_LABEL_CHARS:
        # เอาท้ายไว้ ไม่ใช่หัว เพราะคำที่ติดช่องกรอกคือคำที่บอกว่าช่องนี้คืออะไร
        label = "..." + label[-MAX_LABEL_CHARS:].lstrip()
    return label


# ป้ายที่บอกแค่ "ภาษาของค่า" ไม่ได้บอกว่าเป็นชื่อของอะไร
# แบบฟอร์มวิจัยใช้ "(ภาษาไทย)/(ภาษาอังกฤษ)" ซ้ำหลายข้อ ทั้งชื่อโครงการ คำสำคัญ และสาขาวิจัย
# ถ้าปล่อยให้เป็นชื่อช่องลอย ๆ ทั้งผู้ใช้และ AI จะไม่รู้ว่ากำลังกรอกข้อไหนอยู่
_LANG_ONLY_RE = re.compile(
    r"^[(（]?\s*(?:ภาษา)?\s*(?:ไทย|อังกฤษ|thai|english)\s*[)）]?$",
    re.IGNORECASE,
)


def _is_lang_only(text: str) -> bool:
    return bool(_LANG_ONLY_RE.match((text or "").strip()))


_LANG_TAG_RE = re.compile(
    r"\s*[(（]?\s*(?:ภาษา)?\s*(?:ไทย|อังกฤษ|thai|english)\s*[)）]?\s*$",
    re.IGNORECASE,
)


def _strip_language_tag(text: str) -> str:
    return _LANG_TAG_RE.sub("", text or "").strip(" :：-–—")


def _language_field_base(fields: list, heading: str) -> str:
    """หาชื่อหมวดสำหรับช่อง (ภาษาอังกฤษ) — ห้ามใช้ชื่อมหาวิทยาลัยบนหน้าปกแทนชื่อโครงการ"""
    for previous in reversed(fields[-8:]):
        label = previous.get("label") or ""
        if not re.search(r"ชื่อโครงการ|คำสำคัญ|keywords|สาขา", label, re.I):
            continue
        base = _strip_language_tag(label)
        if base and not _is_lang_only(base):
            return base
    base = _strip_language_tag(heading) if heading else ""
    if base and not base.startswith("มหาวิทยาลัย"):
        return base
    return ""


def _is_unit(text: str) -> bool:
    """ข้อความสั้น ๆ นี้เป็นหน่วยนับ ไม่ใช่ชื่อช่องกรอก ใช่ไหม"""
    return _clean_label(text) in UNIT_WORDS


def _label_from_neighbours(spot: _Located, previous_text: str) -> str:
    """หาป้ายกำกับจากรอบข้าง ใช้ตอนย่อหน้าตัวเองมีแต่จุดไข่ปลาล้วน ๆ"""
    # 1) ช่องตารางที่อยู่ทางซ้ายในแถวเดียวกัน
    if spot.col is not None:
        for index in range(spot.col - 1, -1, -1):
            candidate = _clean_label(spot.row_texts[index] if index < len(spot.row_texts) else "")
            if candidate:
                return candidate

        # 2) หัวคอลัมน์ของคอลัมน์เดียวกัน
        if spot.col < len(spot.header_texts):
            candidate = _clean_label(spot.header_texts[spot.col])
            if candidate:
                return candidate

    # 3) ย่อหน้าก่อนหน้าที่มีข้อความ
    return _clean_label(previous_text)


def _guess_kind(label: str, raw_paragraph_text: str, blank: str) -> str:
    if SELECT_HINT_RE.search(raw_paragraph_text):
        return "select"
    if any(word in label for word in LONG_TEXT_WORDS):
        return "textarea"
    # ช่องยาวมากในต้นฉบับ แปลว่าเขาเผื่อที่ให้เขียนยาว
    if len(blank) >= 40:
        return "textarea"
    return "text"


def detect_form_fields(doc: DocxDocument) -> list:
    """คืนรายการช่องกรอกทั้งหมดที่หาเจอในเอกสาร

    แต่ละช่องระบุตำแหน่งด้วย paragraph_index + occurrence ซึ่งอ้างอิงลำดับ
    ที่ได้จาก iter_form_paragraphs() ของโมดูลนี้ ต้องใช้ตัวเดียวกันตอนเขียนกลับ
    ไม่งั้นเลขย่อหน้าจะเพี้ยน
    """
    fields = []
    gaps = []
    tails = []
    cells = []
    seen_cells = set()
    placeholder_counts = {}
    previous_text = ""
    # หัวข้อที่ประกาศไว้ล่าสุด — ย่อหน้าที่เป็นข้อความล้วน ไม่มีช่องให้กรอก
    # เช่น "2. ชื่อโครงการวิจัยเดี่ยว" ที่อยู่เหนือช่อง (ภาษาไทย) กับ (ภาษาอังกฤษ)
    heading = ""
    spots = list(_walk(doc))

    for pindex, spot in enumerate(spots):
        text = spot.paragraph.text
        if not text.strip():
            # ช่องตารางที่เว้นว่างไว้ให้กรอก ไม่มีจุดไข่ปลาให้จับเหมือนที่อื่น
            # ตารางงบประมาณกับตารางคณะผู้วิจัยเว้นแบบนี้ทั้งตาราง ถ้าไม่รับไว้
            # ผู้ใช้จะกรอกตารางไม่ได้เลยสักช่อง
            cell = _empty_cell_field(spot, pindex, seen_cells, len(cells))
            if cell:
                cells.append(cell)
            continue

        matches = list(BLANK_RE.finditer(text))
        checkboxes = list(CHECKBOX_RE.finditer(text))

        # ข้อความที่คั่นอยู่ระหว่างช่องเว้นแต่ละช่อง segments[i] คือส่วนที่อยู่หน้าช่องที่ i
        segments = BLANK_RE.split(text)
        # หัวย่อหน้า ใช้เป็นชื่อหมวดร่วมของทุกช่องในย่อหน้านี้
        section = _clean_label(segments[0]) if segments else ""

        for occurrence, match in enumerate(matches):
            head = _clean_label(segments[occurrence]) if occurrence < len(segments) else ""
            tail = _clean_label(segments[occurrence + 1]) if occurrence + 1 < len(segments) else ""

            # ช่องที่สองเป็นต้นไปที่มีแต่หน่วยนำหน้า แปลว่าหน่วยนั้นเป็นของช่องก่อนหน้า
            # ตัวมันเองต้องยืมชื่อหมวดจากหัวย่อหน้ามาใช้แทน
            label = section if (occurrence > 0 and (not head or _is_unit(head))) else head
            if not label:
                label = _label_from_neighbours(spot, previous_text)
            if not label:
                label = f"ช่องกรอกที่ {len(fields) + 1}"

            # หน่วยนับเขียนไว้หลังช่อง ต่อท้ายชื่อไว้จะได้รู้ว่าต้องกรอกเป็นอะไร
            if _is_unit(tail):
                label = f"{label} ({tail})"

            # ป้ายที่บอกแค่ภาษา ให้เอาหัวข้อที่ประกาศไว้ก่อนหน้ามานำหน้า
            # ได้ "ชื่อโครงการวิจัยเดี่ยว (ภาษาไทย)" แทน "(ภาษาไทย)" ที่ไม่บอกอะไรเลย
            #
            # ทุนส่วนตัววาง "มหาวิทยาลัยราชภัฏอุตรดิตถ์" เหนือชื่อโครงการ
            # ถ้าใช้ heading จากหน้านั้นตรง ๆ ช่องอังกฤษจะกลายเป็น
            # "มหาวิทยาลัยราชภัฏอุตรดิตถ์ (ภาษาอังกฤษ)" แล้ว AI จะเอาชื่อ มรอ. ไปใส่เป็นชื่อโครงการ
            if _is_lang_only(label):
                base = _language_field_base(fields, heading)
                if base:
                    label = f"{base} {label}"

            blank = match.group()
            placeholder_counts[blank] = placeholder_counts.get(blank, 0) + 1

            fields.append({
                "id": f"f{len(fields):03d}",
                "label": label,
                "kind": _guess_kind(label, text, blank),
                "paragraph_index": pindex,
                "occurrence": occurrence,
                # ข้อความจริงในไฟล์ ไม่ใช่สิ่งที่เดาขึ้นมา
                "placeholder": blank,
                "context": _WHITESPACE_RE.sub(" ", text).strip()[:200],
                "in_table": spot.col is not None,
            })

            # ช่องชื่อโครงการ/คำสำคัญ ตั้งเป็นหัวข้อแม่ของช่องภาษาถัดไปทันที
            # ไม่รอหัวข้อย่อหน้าเปล่า ซึ่งบนหน้าปกมักเป็นชื่อมหาวิทยาลัย
            topic_base = _strip_language_tag(label)
            if topic_base and re.search(r"ชื่อโครงการ|คำสำคัญ|keywords|สาขา", topic_base, re.I):
                heading = topic_base

        # ---- ช่องที่เว้นด้วยช่องว่างยาวหรือแท็บ ----
        # ใช้ id คนละชุด (g000) เพื่อไม่ให้ลำดับ f000 ของช่องจุดไข่ปลาเลื่อนตาม
        # ซึ่งจะทำให้หน้ากระดาษที่เขียนผูก id ไว้แล้วชี้ผิดช่องทั้งใบ
        if not matches:
            # เอาช่องว่างที่อยู่หัวและท้ายย่อหน้าออกก่อน พวกนั้นคือการจัดย่อหน้า ไม่ใช่ช่องกรอก
            body_start = len(text) - len(text.lstrip(" 	 "))
            body_end = len(text.rstrip(" 	 "))

            # occurrence ต้องนับจากช่องว่างทุกช่องในย่อหน้า ไม่ใช่เฉพาะช่องที่รับไว้
            # เพราะตัวเขียนกลับ (replace_nth_gap) มันนับทุกช่อง ถ้านับคนละฐาน
            # ค่าที่กรอกจะไปลงผิดช่องทั้งย่อหน้า
            for gap_index, gap in enumerate(GAP_RE.finditer(text)):
                if gap.start() < body_start:
                    continue
                is_tail = gap.end() > body_end

                head = _clean_label(text[:gap.start()])
                if is_tail and not head.endswith(TAIL_LABEL_WORDS):
                    continue
                tail = _clean_label(text[gap.end():])
                # ต้องมีข้อความนำหน้าจริง ๆ ไม่งั้นเป็นแค่ช่องว่างจัดหน้า
                if not head:
                    continue

                label = head
                if _is_unit(tail):
                    label = f"{label} ({tail})"

                bucket = tails if is_tail else gaps
                bucket.append({
                    "id": f"t{len(tails):03d}" if is_tail else f"g{len(gaps):03d}",
                    "label": label,
                    "kind": "gap",
                    "paragraph_index": pindex,
                    "occurrence": gap_index,
                    "placeholder": gap.group(),
                    "context": _WHITESPACE_RE.sub(" ", text).strip()[:200],
                    "in_table": spot.col is not None,
                    "placeholder_is_unique": False,
                })

        if checkboxes and not matches:
            label = _clean_label(text) or _label_from_neighbours(spot, previous_text)
            fields.append({
                "id": f"f{len(fields):03d}",
                "label": label or f"ช่องติ๊กที่ {len(fields) + 1}",
                "kind": "checkbox",
                "paragraph_index": pindex,
                "occurrence": 0,
                "placeholder": checkboxes[0].group(),
                "context": _WHITESPACE_RE.sub(" ", text).strip()[:200],
                "in_table": spot.col is not None,
                "boxes": len(checkboxes),
            })

        previous_text = text
        # ย่อหน้าที่ไม่มีช่องกรอกเลยคือหัวข้อหรือคำอธิบาย เก็บไว้เป็นหัวข้อแม่ของช่องถัด ๆ ไป
        # (ย่อหน้าที่มีช่องกรอกเป็นบรรทัดของช่องนั้นเอง ไม่ใช่หัวข้อ)
        if not BLANK_RE.search(text) and not CHECKBOX_RE.search(text):
            candidate = _clean_label(text)
            if candidate and not _is_lang_only(candidate) and not _is_unit(candidate):
                heading = candidate

    # ทำเครื่องหมายว่าข้อความช่องไหนซ้ำกับที่อื่น เพื่อเตือนว่าห้ามค้นด้วยข้อความอย่างเดียว
    for field in fields:
        field["placeholder_is_unique"] = placeholder_counts.get(field["placeholder"], 0) == 1

    # ช่องแบบเว้นวรรคต่อท้าย ไม่ปนกับ f000 เพื่อให้ลำดับเดิมคงที่
    # ช่องตารางว่างก็ใช้ id คนละชุด (c000) ด้วยเหตุผลเดียวกัน
    # ช่องเนื้อหาหัวข้อ (s000) มาทีหลังสุด ต้องรู้ก่อนว่าย่อหน้าไหนมีช่องอื่นอยู่แล้ว
    found = fields + gaps + tails + cells
    found += _label_fields(spots, found)
    found += _row_fields(spots, found)
    found += _append_sdt_header_cells(spots, found)
    return found + _section_fields(spots, found)


def is_red_run(run) -> bool:
    """ข้อความสีแดง — แบบฟอร์ม สวพ. ใช้สีแดงเขียนคำแนะนำว่าต้องกรอกอะไร"""
    try:
        color = run.font.color
        rgb = color.rgb if color is not None and color.type is not None else None
    except Exception:
        return False
    if rgb is None:
        return False
    return rgb[0] >= 0xB0 and rgb[1] <= 0x50 and rgb[2] <= 0x50


def _text_runs(paragraph: Paragraph) -> list:
    return [run for run in paragraph.runs if run.text.strip()]


def _all_red(paragraph: Paragraph) -> bool:
    runs = _text_runs(paragraph)
    return bool(runs) and all(is_red_run(run) for run in runs)


def _starts_bold(paragraph: Paragraph) -> bool:
    runs = _text_runs(paragraph)
    if not runs:
        return False
    if runs[0].bold is not None:
        return bool(runs[0].bold)
    style = paragraph.style
    return bool(style is not None and style.font.bold)


def _list_format(paragraph: Paragraph) -> Optional[str]:
    """รูปแบบของรายการที่ย่อหน้านี้อยู่ (decimal, thaiNumbers, bullet, ...) หรือ None ถ้าหาไม่ได้"""
    props = paragraph._p.pPr
    numbering = props.numPr if props is not None else None
    if numbering is None or numbering.numId is None:
        return None
    try:
        root = paragraph.part.numbering_part.element
    except Exception:
        return None
    level = numbering.ilvl.val if numbering.ilvl is not None else 0
    abstract = root.xpath(f'./w:num[@w:numId="{numbering.numId.val}"]/w:abstractNumId/@w:val')
    if not abstract:
        return None
    formats = root.xpath(
        f'./w:abstractNum[@w:abstractNumId="{abstract[0]}"]/w:lvl[@w:ilvl="{level}"]/w:numFmt/@w:val'
    )
    return formats[0] if formats else None


def _is_numbered(paragraph: Paragraph) -> bool:
    """ย่อหน้ามีเลขข้อ — จาก numbering ของ Word (ย่อหน้าเองหรือสไตล์) หรือพิมพ์เลขไว้เอง

    บุลเล็ต (จุด สี่เหลี่ยม) ไม่นับ — บรรทัดตัวเลือกอย่าง "ไม่เป็นโครงการ Multi-Year Promised Grant"
    ของ FF71 ใช้บุลเล็ต ถ้านับเป็นเลขข้อ บรรทัดตัวเลือกที่เว้นว่างไว้ใต้ตัวจะกลายเป็นหัวข้อให้เขียน
    """
    props = paragraph._p.pPr
    if props is not None and props.numPr is not None:
        return _list_format(paragraph) != "bullet"
    style = paragraph.style
    style_props = style.element.pPr if style is not None else None
    if style_props is not None and style_props.numPr is not None:
        return True
    # ดอกจันนำหน้าเลขข้อ ("*6. พื้นที่...") คือเครื่องหมายช่องบังคับของ FF71 ไม่ใช่ส่วนของเลขข้อ
    return bool(NUMBERED_RE.match(fix_thai_pua(paragraph.text).lstrip("* ")))


def _section_fields(spots: list, found: list) -> list:
    """หัวข้อที่ให้เขียนเนื้อหาแต่ไม่มีช่องกรอก คืนเป็นช่องชนิด section

    หัวข้อ   = ย่อหน้าที่ขึ้นต้นด้วยตัวหนา อยู่นอกตาราง และไม่ได้เป็นสีแดงทั้งย่อหน้า
               (เลขข้อ "1." "2." มาจาก numbering ของ Word ไม่อยู่ในข้อความ จับจากเลขไม่ได้)
    ใต้หัวข้อ = ย่อหน้าถัดลงไปจนถึงหัวข้อถัดไป ต้องมีแต่คำแนะนำสีแดงกับบรรทัดว่างเท่านั้น

    ข้ามหัวข้อที่
      - มีตาราง หรือมีช่องกรอกอยู่แล้วก่อนถึงหัวข้อถัดไป (เช่น "4.5 ระดับความพร้อม"
        ที่มีหัวข้อย่อย TRL/SRL พร้อมจุดไข่ปลาอยู่ข้างใต้)
      - มีข้อความสีดำใต้หัวข้อ — คือตัวเลือกหรือคำนิยาม ไม่ใช่ที่ให้เขียน
      - ไม่มีคำแนะนำเลย และไม่ได้เว้นบรรทัดว่างไว้ — คือหัวหมวดที่มีหัวข้อย่อยตามมาทันที
        (เช่น "การประเมินตนเอง")

    ตำแหน่งที่ใช้เขียน (paragraph_index) คือย่อหน้าสุดท้ายของคำแนะนำ หรือตัวหัวข้อเองถ้าไม่มี
    เนื้อหาจะถูกแทรกเป็นย่อหน้าใหม่ต่อจากตรงนั้น (ดู form_writer.write_section)
    """
    kinds_at = {}
    for field in found:
        kinds_at.setdefault(field["paragraph_index"], set()).add(field["kind"])
    total = len(spots)

    def is_heading(index: int) -> bool:
        spot = spots[index]
        text = spot.paragraph.text
        if spot.col is not None or not text.strip():
            return False
        if PART_RE.match(fix_thai_pua(text)):
            return False
        return _starts_bold(spot.paragraph) and not _all_red(spot.paragraph)

    sections = []
    for head in range(total):
        if head in kinds_at or not is_heading(head):
            continue

        body = []
        blocked = False
        index = head + 1
        while index < total:
            spot = spots[index]
            text = spot.paragraph.text
            if spot.col is not None:
                blocked = True
                break
            if text.strip() and (is_heading(index) or PART_RE.match(fix_thai_pua(text))):
                # หัวข้อถัดไปที่มีช่องกรอกอยู่ในตัว ("(ภาษาไทย) ......" ตัวหนาใต้ "ชื่อโครงการ")
                # คือที่กรอกของหัวข้อนี้ ไม่ใช่หัวข้อใหม่ที่ทิ้งหัวข้อนี้ไว้เปล่า ๆ
                if index in kinds_at:
                    blocked = True
                break
            red = _all_red(spot.paragraph)
            # ช่องว่างสองตัวกลางประโยคคำแนะนำสีแดง ("Logical Framework  ของ") ถูกนับเป็นช่อง g
            # ไปด้วย มันไม่ใช่ที่ให้กรอกจริง ไม่ต้องถือว่าหัวข้อนี้มีช่องกรอกแล้ว
            if index in kinds_at and not (red and kinds_at[index] <= {"gap"}):
                blocked = True
                break
            if not text.strip():
                body.append((index, "blank"))
            elif red:
                body.append((index, "guide"))
            elif MARKER_ONLY_RE.match(fix_thai_pua(text)):
                body.append((index, "slot"))
            else:
                body.append((index, "text"))
            index += 1

        kinds = {kind for _, kind in body}
        if blocked or "text" in kinds:
            continue

        heading = spots[head].paragraph
        guides = [i for i, kind in body if kind == "guide"]
        slots = [i for i, kind in body if kind == "slot"]
        inline_hint = "".join(run.text for run in heading.runs if is_red_run(run))
        title = _WHITESPACE_RE.sub(
            " ", fix_thai_pua("".join(run.text for run in heading.runs if not is_red_run(run)))
        ).strip()
        hint = _WHITESPACE_RE.sub(
            " ", fix_thai_pua(" ".join([inline_hint] + [spots[i].paragraph.text for i in guides]))
        ).strip()
        # ดอกจันสีแดงหน้าหัวข้อ ("*2. ชื่อโครงการ") คือเครื่องหมายช่องบังคับ ไม่ใช่คำแนะนำว่าต้องเขียนอะไร
        # (FF71 ใส่ทุกหัวข้อ ถ้านับเป็นคำแนะนำ ตัวเลือกอย่าง "ไม่เป็นโครงการ Multi-Year" ก็กลายเป็นหัวข้อ)
        if len(re.sub(r"[^ก-๛A-Za-z]", "", hint)) < 2:
            hint = ""

        if SIGN_RE.search(title):
            continue
        asks = bool(hint) or bool(PROMPT_WORDS_RE.search(fix_thai_pua(heading.text)))
        room = "blank" in kinds or "slot" in kinds
        if not asks and not (_is_numbered(heading) and len(title) <= SECTION_TITLE_CHARS and room):
            continue

        label = _clean_label(NUMBER_PREFIX_RE.sub("", title)) or f"หัวข้อที่ {len(sections) + 1}"
        sections.append({
            "id": f"s{len(sections):03d}",
            "label": label,
            "kind": "section",
            "paragraph_index": max(guides + slots) if guides or slots else head,
            "occurrence": 0,
            # ไม่มีข้อความเดิมให้แทน ตัวเขียนกลับจะแทรกย่อหน้าใหม่ใต้หัวข้อ
            "placeholder": "",
            # คำแนะนำสีแดงคือสิ่งที่บอกว่าต้องเขียนอะไร AI ต้องเห็นทั้งหมด
            "context": f"{title} {hint}".strip()[:600],
            "hint": hint[:600],
            "in_table": False,
            "placeholder_is_unique": False,
            "heading_index": head,
            "guide_indexes": guides,
            # บรรทัด "1." "2." ที่เว้นไว้ ถูกลบทิ้งตอนเขียนเนื้อหา ไม่งั้นเลขข้อเปล่าค้างอยู่เหนือเนื้อหา
            "slot_indexes": slots,
        })
    return sections


def _label_fields(spots: list, found: list) -> list:
    """ป้ายชื่อที่ลงท้ายด้วย ":" แล้วไม่มีอะไรตามหลัง คืนเป็นช่องชนิด label (l000)

    ข้ามป้ายที่มีเส้นให้เขียนอยู่บรรทัดถัดไปแล้ว เช่น "วัตถุประสงค์ของโครงการ:"
    ที่ตามด้วยจุดไข่ปลาทั้งบรรทัด — ช่องจุดไข่ปลานั้นคือที่กรอกของป้ายนี้อยู่แล้ว
    ป้ายที่เป็นรายละเอียดยาว ("รายละเอียดของผลผลิต อันดับที่ 1:") ให้เป็นกล่องหลายบรรทัด
    """
    taken = {field["paragraph_index"] for field in found}
    labels = []
    for index, spot in enumerate(spots):
        if spot.col is not None or index in taken:
            continue
        text = fix_thai_pua(spot.paragraph.text).strip()
        if not text or len(text) > COLON_LABEL_CHARS or not COLON_END_RE.search(text):
            continue
        if _all_red(spot.paragraph):
            continue

        following = next((k for k in range(index + 1, len(spots))
                          if spots[k].col is not None or spots[k].paragraph.text.strip()), None)
        if following is not None and spots[following].col is None:
            # ย่อหน้าถัดไปขึ้นต้นด้วยจุดไข่ปลา = มีเส้นให้เขียนอยู่ใต้ป้ายแล้ว
            # ต้องดูแค่ต้นย่อหน้า เพราะบางใบต่อหัวข้อถัดไปไว้ในย่อหน้าเดียวกับเส้น
            # ("……… แผนการดำเนินกิจกรรม..." ใต้ "วัตถุประสงค์ของโครงการ:" ของ สวพ.03)
            after = fix_thai_pua(spots[following].paragraph.text)
            leading = BLANK_RE.match(after.lstrip())
            if leading and leading.start() == 0:
                continue
            # ตามด้วยข้อความธรรมดาที่ไม่ใช่ป้ายอีกอัน = หัวคำอธิบาย ("หมายเหตุ:" แล้วเป็นรายการเงื่อนไข)
            # ป้ายที่เป็นช่องกรอกจริงตามด้วยป้ายถัดไป บรรทัดว่าง หรือย่อหน้าที่มีช่องกรอก
            if following not in taken and not COLON_END_RE.search(after.strip()):
                continue

        label = _clean_label(text)
        if not label:
            continue
        labels.append({
            "id": f"l{len(labels):03d}",
            "label": label,
            "kind": "label",
            # หน้าเว็บเลือกเส้นบรรทัดเดียวหรือกล่องหลายบรรทัดจากค่านี้
            "input": "textarea" if any(word in label for word in LONG_TEXT_WORDS) else "text",
            "paragraph_index": index,
            "occurrence": 0,
            # ไม่มีข้อความเดิมให้แทน ตัวเขียนกลับจะต่อค่าท้ายทวิภาค
            "placeholder": "",
            "context": _WHITESPACE_RE.sub(" ", text)[:200],
            "in_table": False,
            "placeholder_is_unique": False,
        })
    return labels


def _row_fields(spots: list, found: list) -> list:
    """ช่องในแถวตารางที่ว่างทั้งแถว ซึ่งไม่มีหัวคอลัมน์หรือช่องข้าง ๆ บอกชื่อ (r000)

    ตาราง "16. งบประมาณของโครงการวิจัย" ของทุนส่วนตัวไม่มีหัวตาราง เว้นแถวว่างไว้ 4 แถว
    แล้วมีแถว "รวม" ปิดท้าย ตัวสแกนช่องตารางเดิมต้องมีป้ายกำกับถึงจะรับ แถวพวกนี้จึงกรอกไม่ได้เลย

    รับเฉพาะตารางที่มีข้อความอยู่ที่ไหนสักแห่ง ตารางที่ว่างทั้งตารางคือตารางจัดวางหน้า
    (เช่นช่องวางรูปใน สวพ.04) ไม่ใช่ที่ให้กรอก
    ชื่อช่องใช้ย่อหน้าก่อนตาราง + ลำดับแถว/ช่อง เพราะไม่มีป้ายอื่นให้ใช้
    """
    taken = {field["paragraph_index"] for field in found}
    tables = {}
    for index, spot in enumerate(spots):
        if spot.col is not None and spot.cell_id is not None:
            # รายการหัวตารางถูกสร้างใหม่ตารางละหนึ่งชุด ใช้ตัวตนของมันแยกตารางได้
            tables.setdefault(id(spot.header_texts), []).append((index, spot))

    rows = []
    seen = set()
    for cells in tables.values():
        if not any(spot.paragraph.text.strip() for _, spot in cells):
            continue
        # แถวที่มีช่องกรอกอยู่แล้วบางช่อง ตัวสแกนเดิมจัดการแล้ว ช่องว่างที่เหลือคือช่องผสาน
        # ของหัวตารางหลายชั้น (ตารางรายงานผลผลิตของ สวพ.03) ไม่ใช่ที่ให้กรอกเพิ่ม
        filled_rows = {spot.cell_id[0] for index, spot in cells if index in taken}

        first = cells[0][0]
        caption = next((fix_thai_pua(spots[k].paragraph.text) for k in range(first - 1, -1, -1)
                        if spots[k].col is None and spots[k].paragraph.text.strip()), "")
        caption = _clean_label(NUMBER_PREFIX_RE.sub("", caption)) or "ตาราง"

        order = {}
        for index, spot in cells:
            row = spot.cell_id[0]
            order.setdefault(row, len(order) + 1)
            if any(text.strip() for text in spot.row_texts):
                continue
            if index in taken or spot.cell_id in seen or row in filled_rows:
                continue
            seen.add(spot.cell_id)
            rows.append({
                "id": f"r{len(rows):03d}",
                "label": f"{caption} - แถวที่ {order[row]} ช่องที่ {spot.cell_id[1] + 1}",
                "kind": "cell",
                "paragraph_index": index,
                "occurrence": 0,
                "placeholder": "",
                "context": caption[:200],
                "in_table": True,
                "placeholder_is_unique": False,
            })
    return rows


def _empty_cell_field(spot: _Located, pindex: int, seen: set, order: int,
                      header_texts: list | None = None):
    """ช่องตารางว่างที่มีหัวคอลัมน์หรือช่องข้าง ๆ บอกว่ามันคือช่องอะไร

    รับเฉพาะย่อหน้าแรกของช่องที่ว่างทั้งช่องเท่านั้น ย่อหน้าว่างอื่นในช่องเดียวกัน
    คือระยะห่าง ไม่ใช่ช่องกรอกเพิ่ม
    """
    if spot.col is None:
        return None

    # ช่องที่ผสานกันถูกคืนซ้ำหลายคอลัมน์ ต้องนับเป็นช่องเดียว ไม่งั้นจะแจก id
    # ให้ช่องที่ตัวสร้างหน้ากระดาษไม่ได้วาด แล้วค่าที่กรอกจะหายไปเฉย ๆ
    key = spot.cell_id if spot.cell_id is not None else (id(spot.row_texts), spot.col)
    if key in seen:
        return None

    own = spot.row_texts[spot.col] if spot.col < len(spot.row_texts) else ""
    if own.strip():
        return None

    headers = header_texts if header_texts is not None else spot.header_texts
    header = headers[spot.col] if spot.col < len(headers) else ""
    neighbour = ""
    for index in range(spot.col - 1, -1, -1):
        candidate = spot.row_texts[index] if index < len(spot.row_texts) else ""
        if candidate.strip():
            neighbour = candidate
            break

    label = _clean_label(neighbour) or _clean_label(header)
    if not label:
        return None

    seen.add(key)
    column = _clean_label(header)
    if column and column != label:
        label = f"{label} - {column}"

    return {
        "id": f"c{order:03d}",
        "label": label,
        "kind": "cell",
        "paragraph_index": pindex,
        "occurrence": 0,
        # ไม่มีข้อความเดิมให้แทน ตัวเขียนกลับจะเติมข้อความลงในย่อหน้าว่างนี้แทน
        "placeholder": "",
        "context": _WHITESPACE_RE.sub(" ", " | ".join(t for t in spot.row_texts if t.strip()))[:200],
        "in_table": True,
        "placeholder_is_unique": False,
    }


_PLAN_COL_RE = re.compile(r"ปี\s*\(?\s*งบ|กิจกรรม")
_MONTH_NUM_RE = re.compile(r"^(?:[1-9]|1[0-2])$")


def _is_month_header_row(spot: _Located) -> bool:
    """แถวหัวของตารางแผนงานมีเลขเดือน 1-12 เป็นข้อความในช่อง — ไม่ใช่ช่องกรอก"""
    texts = spot.row_texts or []
    months = sum(1 for text in texts if _MONTH_NUM_RE.match((text or "").strip()))
    return months >= 8


def _append_sdt_header_cells(spots: list, found: list) -> list:
    """เติมช่องปี/กิจกรรมของตารางแผนงานที่หัวคอลัมน์อยู่ใน content control

    รอบแรกมองไม่เห็นหัว จึงไม่มีช่องให้กรอก AI เอาชื่อกิจกรรมไปยัดในช่องเดือน
    ใช้ id ต่อจาก c103 (c104+) ให้ตรงกับหน้ากระดาษที่ gen ไว้แล้ว ห้ามแทรกกลางคัน
    """
    taken = {field["paragraph_index"] for field in found}
    seen = set()
    for field in found:
        if not str(field.get("id", "")).startswith("c"):
            continue
        pi = field.get("paragraph_index")
        if isinstance(pi, int) and 0 <= pi < len(spots):
            spot = spots[pi]
            key = spot.cell_id if spot.cell_id is not None else (id(spot.row_texts), spot.col)
            seen.add(key)

    headers_by_id: dict[int, list] = {}
    pending = []
    for pindex, spot in enumerate(spots):
        if spot.col is None or pindex in taken:
            continue
        if spot.paragraph.text.strip():
            continue
        if _is_month_header_row(spot):
            continue

        header_id = id(spot.header_texts)
        if header_id not in headers_by_id:
            rebuilt = list(spot.header_texts)
            for other in spots:
                if other.header_texts is not spot.header_texts or other.col is None:
                    continue
                raw = other.paragraph.text.strip()
                if not raw:
                    texts = [
                        node.text for node in other.paragraph._p.findall(".//" + qn("w:t"))
                        if node.text
                    ]
                    raw = "".join(texts).strip()
                if raw and other.col < len(rebuilt) and not str(rebuilt[other.col] or "").strip():
                    rebuilt[other.col] = raw
            headers_by_id[header_id] = rebuilt

        # order ชั่วคราว — จะตั้ง id จริงตอนรับเฉพาะคอลัมน์แผนงาน
        field = _empty_cell_field(
            spot, pindex, seen, 0,
            header_texts=headers_by_id.get(header_id)
        )
        if not field or not _PLAN_COL_RE.search(field["label"] or ""):
            continue
        pending.append(field)

    # หน้ากระดาษ PrivateProposal ผูกปี/กิจกรรมไว้ที่ c104..c115 (6 แถว × 2)
    start = 104
    pending = pending[:12]
    for offset, field in enumerate(pending):
        field["id"] = f"c{start + offset:03d}"
    return pending


def document_fingerprint(doc: DocxDocument, fields: Optional[list] = None) -> str:
    """ลายนิ้วมือของโครงสร้างเอกสาร ใช้ตรวจว่าหน้ากระดาษบนเว็บสร้างจากไฟล์รุ่นเดียวกันไหม

    รหัสช่องกรอกทุกชนิดผูกกับลำดับย่อหน้า ถ้า สวพ. แก้ไฟล์ต้นฉบับบนเว็บจนย่อหน้าเลื่อน
    ค่าที่กรอกบนหน้ากระดาษจะไปลงผิดที่ในไฟล์ Word โดยไม่มีอะไรเตือน
    (สวพ.02 ทุน FF เคยค้างรุ่นเก่า ช่องติ๊ก "มี/ไม่มี" ชี้เลื่อนไป 3 ย่อหน้า)

    นับเฉพาะสิ่งที่กำหนดตำแหน่งช่อง: จำนวนและลำดับย่อหน้า ตาราง สัญลักษณ์ช่องติ๊ก numbering
    และตำแหน่งของทุกช่องที่ตัวสแกนหาเจอ — ไม่นับถ้อยคำ
    สวพ.03 ของทุนภายในกับทุน FF ต่างกันแค่คำสะกด "เบื้อต้น/เบื้องต้น" ถ้านับถ้อยคำด้วย
    ใบหนึ่งจะถูกตัดสินว่าไม่ตรงหน้ากระดาษทั้งที่ช่องทุกช่องอยู่ที่เดิม

    ตัวสร้างหน้ากระดาษ (gen_forms.py) กับ backend ต้องใช้ฟังก์ชันนี้ตัวเดียวกัน
    """
    spots = list(_walk(doc))
    if fields is None:
        fields = detect_form_fields(doc)

    digest = hashlib.sha1()
    digest.update(f"{len(spots)}\n".encode("utf-8"))
    for index, spot in enumerate(spots):
        element = spot.paragraph._p
        symbols = sum(1 for run in element.findall(qn("w:r")) for node in run if node.tag == qn("w:sym"))
        boxes = len(CHECKBOX_RE.findall(fix_thai_pua(spot.paragraph.text)))
        numbered = int(element.pPr is not None and element.pPr.numPr is not None)
        digest.update(f"{index}|{spot.col}|{symbols}|{boxes}|{numbered}\n".encode("utf-8"))
    for field in sorted(fields, key=lambda f: f["id"]):
        digest.update(
            f"{field['id']}|{field['kind']}|{field['paragraph_index']}|{field['occurrence']}\n".encode("utf-8")
        )
    return digest.hexdigest()[:12]


def iter_form_paragraphs(doc: DocxDocument) -> Iterator[Paragraph]:
    """ลำดับย่อหน้าที่ paragraph_index อ้างถึง — ตัวเขียนกลับต้องใช้ตัวนี้เท่านั้น"""
    for spot in _walk(doc):
        yield spot.paragraph


def count_empty_labelled_cells(doc: DocxDocument) -> int:
    """ช่องตารางที่ว่างเปล่าแต่มีหัวคอลัมน์กำกับ = ช่องกรอกที่ไม่มีจุดไข่ปลาให้จับ

    ตารางอย่างคณะผู้วิจัยหรือตารางงบประมาณเว้นช่องไว้เฉย ๆ ไม่ได้ใส่จุดไข่ปลา
    detector ตัวนี้จึงมองไม่เห็น นับไว้ให้รู้ว่ายังขาดอีกเท่าไรก่อนตัดสินใจทำต่อ
    """
    seen = set()
    empty = 0

    for spot in _walk(doc):
        if spot.col is None:
            continue

        key = (id(spot.row_texts), spot.col)
        if key in seen:
            continue
        seen.add(key)

        own = spot.row_texts[spot.col] if spot.col < len(spot.row_texts) else ""
        if own.strip():
            continue

        header = spot.header_texts[spot.col] if spot.col < len(spot.header_texts) else ""
        neighbour = spot.row_texts[spot.col - 1] if spot.col > 0 else ""
        if header.strip() or neighbour.strip():
            empty += 1

    return empty


def summarize(fields: list, doc: Optional[DocxDocument] = None) -> dict:
    """สรุปผลการสแกน ใช้ดูคร่าว ๆ ว่าฟอร์มใบนี้พร้อมทำเป็นฟอร์มเว็บแค่ไหน"""
    by_kind = {}
    for field in fields:
        by_kind[field["kind"]] = by_kind.get(field["kind"], 0) + 1

    generic = sum(1 for f in fields if f["label"].startswith(("ช่องกรอกที่", "ช่องติ๊กที่")))
    stats = {
        "total": len(fields),
        "by_kind": by_kind,
        "unlabelled": generic,
        "duplicate_placeholder": sum(1 for f in fields if not f["placeholder_is_unique"]),
        "in_table": sum(1 for f in fields if f["in_table"]),
    }
    if doc is not None:
        stats["empty_cells_not_detected"] = count_empty_labelled_cells(doc)
    return stats
