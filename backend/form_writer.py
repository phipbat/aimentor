"""เขียนค่าที่กรอกกลับลงไฟล์ .docx โดยชี้ตำแหน่งจาก schema ของ form_fields.py

ทำไมไม่ใช้ apply_docx_replacements ของเดิม
    ตัวเดิมค้นด้วย "ข้อความ" แล้วแทนที่ทุกจุดที่เจอในทั้งไฟล์ ซึ่งใช้กับแบบฟอร์มไม่ได้
    เพราะจุดไข่ปลาชุดเดียวกันโผล่ซ้ำได้หลายสิบจุด (ในฟอร์ม สวพ.01 ข้อความ "............"
    ปรากฏ 25 ครั้ง) กรอกช่องเดียวจะไปเขียนทับอีก 24 ช่องพร้อมกัน

    ตัวนี้ชี้ด้วย paragraph_index + occurrence จึงโดนช่องเดียวตามที่สั่งเสมอ
"""

import base64
import os
import re
import tempfile
from copy import deepcopy
from typing import Optional

from docx import Document
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm
from docx.text.paragraph import Paragraph
from docx.text.run import Run

from form_fields import (BLANK_RE, CHECKBOX_RE, GAP_RE, fix_thai_pua, is_red_run,
                         iter_form_paragraphs)
from form_layout import apply_layout_hints
from form_style import apply_document_style, fill_style


def _apply_fill_style(run_element, style: Optional[dict]) -> None:
    """ตัวหนา/ตัวเอียง/ขีดเส้นใต้ ที่ผู้ใช้เลือกให้ข้อความที่กรอก (ดู form_style.fill_style)"""
    if not style:
        return
    run = Run(run_element, None)
    if style.get("bold"):
        run.bold = True
    if style.get("italic"):
        run.italic = True
    if style.get("underline"):
        run.underline = True


def _runs(paragraph) -> list:
    """ทุก run ของย่อหน้าตามลำดับจริง รวม run ที่อยู่ในลิงก์

    paragraph.runs ของ python-docx ข้าม run ในลิงก์ (w:hyperlink) แต่ paragraph.text ที่ตัวสแกน
    ใช้นับลำดับช่องนับรวมไว้ ถ้าตัวเขียนไม่รวมด้วย ลำดับช่องในย่อหน้านั้นจะนับไม่ตรงกัน
    (FF71 "สาขา OECD หลัก ......" จุดไข่ปลาอยู่ในลิงก์ เขียนค่าไม่ลง)
    """
    return [Run(element, paragraph) for element in paragraph._p.xpath("./w:r | ./w:hyperlink/w:r")]


def _run_spans(runs):
    """ตำแหน่งเริ่ม-จบของแต่ละ run เทียบกับข้อความรวมของย่อหน้า"""
    spans = []
    position = 0
    for run in runs:
        length = len(run.text)
        spans.append((position, position + length))
        position += length
    return spans


def _pad(text: str, start: int, end: int, value: str) -> str:
    """เว้นวรรคให้ค่าที่กรอก ถ้ามันไปติดกับตัวอักษรข้างเคียง

    ในต้นฉบับ จุดไข่ปลาทำหน้าที่เป็นตัวคั่นไปในตัว พอแทนที่ด้วยค่าสั้น ๆ
    "……ปี……เดือน" จะกลายเป็น "2ปี6เดือน" อ่านไม่ออก
    """
    if not value:
        return value
    before = text[start - 1] if start > 0 else " "
    after = text[end] if end < len(text) else " "
    head = "" if before.isspace() else " "
    tail = "" if after.isspace() else " "
    return f"{head}{value}{tail}"


# การจัดบรรทัดที่ "ยืดให้เต็มบรรทัด" — ทั้งสามแบบยืดช่องไฟจนตัวอักษรห่างผิดปกติ
# ถ้าบรรทัดมีเนื้อหาไม่เต็ม (thaiDistribute ยืดทีละตัวอักษร หนักสุดในเอกสารไทย)
_STRETCH_ALIGN = {"both", "distribute", "thaiDistribute"}


def unjustify(paragraph) -> None:
    """ย่อหน้าที่กรอกค่าลงไปแล้ว ห้ามจัดบรรทัดแบบยืดเต็มบรรทัด

    ต้นฉบับตั้ง w:jc="thaiDistribute" ไว้ ซึ่งพอดีตอนที่บรรทัดเต็มไปด้วยจุดไข่ปลา
    แต่พอแทนจุดด้วยค่าที่กรอกซึ่งสั้นกว่า บรรทัดเหลือที่ว่างเยอะ Word เลยยืดช่องไฟ
    ระหว่างตัวอักษรไทยจนอ่านเป็น "ฟ ไ ก ฟ ไ ก   ภ า ย ใ ต้ แ ผ น ง า น"
    (เห็นชัดมากในไฟล์ Word ที่ดาวน์โหลดไป)

    หน้ากรอกฟอร์มบนเว็บตัด justify ทิ้งด้วยเหตุผลเดียวกันอยู่แล้ว (ดู render_paragraph
    ใน gen_forms.py) ไฟล์ที่ดาวน์โหลดจึงต้องทำเหมือนกัน ไม่งั้นสองฝั่งหน้าตาคนละอย่าง

    แตะเฉพาะย่อหน้าที่เขียนค่าลงไปจริง ย่อหน้าที่ยังเป็นจุดไข่ปลาเต็มบรรทัดไม่ต้องแก้
    """
    props = paragraph._p.find(qn("w:pPr"))
    if props is None:
        return
    jc = props.find(qn("w:jc"))
    if jc is None or jc.get(qn("w:val")) not in _STRETCH_ALIGN:
        return
    jc.set(qn("w:val"), "left")


def replace_nth_match(paragraph, pattern, index: int, value: str, pad: bool = True,
                      style: Optional[dict] = None) -> bool:
    """แทนช่องเว้นลำดับที่ index ในย่อหน้านี้ด้วยค่าที่กรอก โดยไม่ทำลายรูปแบบ

    ยัดข้อความใหม่ไว้ใน run แรกที่ทับกับช่วงที่เจอ เพื่อให้ได้ฟอนต์และขนาดของ
    ข้อความเดิมตรงจุดนั้น แล้วตัดส่วนที่เหลือออกจาก run อื่น — วิธีเดียวกับ
    replace_in_paragraph ใน docx_tools แต่เจาะจงช่องเดียว
    """
    runs = _runs(paragraph)
    if not runs:
        return False

    text = "".join(run.text for run in runs)
    matches = list(pattern.finditer(text))
    if index < 0 or index >= len(matches):
        return False

    start, end = matches[index].span()
    replacement = _pad(text, start, end, value) if pad else value

    written = False
    for position, (run_start, run_end) in enumerate(_run_spans(runs)):
        if run_end <= start or run_start >= end:
            continue

        run = runs[position]
        local_start = max(start, run_start) - run_start
        local_end = min(end, run_end) - run_start
        head = run.text[:local_start]
        tail = run.text[local_end:]

        if written:
            run.text = head + tail
        elif style:
            # ผู้ใช้เลือกรูปแบบให้ข้อความที่กรอก แยกค่าที่กรอกออกมาเป็น run ของตัวเอง
            # ไม่งั้นตัวหนาจะไปติดข้อความของแบบฟอร์มที่อยู่ run เดียวกันด้วย
            run.text = head
            middle, after = deepcopy(run._r), deepcopy(run._r)
            run._r.addnext(middle)
            middle.addnext(after)
            Run(middle, run._parent).text = replacement
            Run(after, run._parent).text = tail
            _apply_fill_style(middle, style)
            written = True
        else:
            run.text = head + replacement + tail
            written = True

    return written


def replace_nth_blank(paragraph, index: int, value: str, style: Optional[dict] = None) -> bool:
    """แทนจุดไข่ปลาลำดับที่ index"""
    return replace_nth_match(paragraph, BLANK_RE, index, value, style=style)


def replace_nth_gap(paragraph, index: int, value: str, style: Optional[dict] = None) -> bool:
    """แทนช่องที่เว้นด้วยช่องว่างยาวหรือแท็บ ลำดับที่ index

    ต้องเว้นวรรครอบค่าที่กรอกเหมือนกัน เพราะช่องว่างที่ถูกแทนไปคือตัวคั่นคำเดิม
    ถ้าไม่เว้น "คณะ<ช่องว่าง>มหาวิทยาลัย" จะกลายเป็น "คณะวิทยาศาสตร์มหาวิทยาลัย"
    """
    return replace_nth_match(paragraph, GAP_RE, index, value, style=style)


def write_into_empty(paragraph, value: str, style: Optional[dict] = None) -> bool:
    """เติมข้อความลงย่อหน้าว่างในช่องตาราง

    ช่องพวกนี้ไม่มีข้อความเดิมให้แทนที่ จึงต้องเขียนลง run แรกถ้ามี
    (เพื่อรักษาฟอนต์ที่ตั้งไว้) ถ้าไม่มีเลยค่อยสร้าง run ใหม่
    """
    runs = paragraph.runs
    if runs:
        runs[0].text = value
        for run in runs[1:]:
            run.text = ""
        _apply_fill_style(runs[0]._r, style)
        return True

    _apply_fill_style(paragraph.add_run(value)._r, style)
    return True


# รูปแบบตัวอักษรของหัวข้อที่ไม่ควรติดมากับเนื้อหา — เนื้อหาเป็นตัวธรรมดาสีดำ
_HEADING_ONLY_RUN_PROPS = ("w:color", "w:b", "w:bCs", "w:i", "w:iCs", "w:u", "w:highlight", "w:shd")
# รูปแบบย่อหน้าของหัวข้อที่ไม่ควรติดมา — ถ้าติด numbering มา เนื้อหาทุกบรรทัดจะกลายเป็นข้อใหม่
_HEADING_ONLY_PAR_PROPS = ("w:numPr", "w:keepNext", "w:outlineLvl", "w:ind", "w:rPr")


def write_section(paragraphs: list, field: dict, value: str, style: Optional[dict] = None) -> bool:
    """เขียนเนื้อหาของหัวข้อ (ช่องชนิด section) เป็นย่อหน้าใหม่ใต้หัวข้อนั้น

    หัวข้อพวกนี้ในต้นฉบับไม่มีที่ให้แทนที่ มีแค่หัวข้อตัวหนากับคำแนะนำสีแดง
    จึงแทรกย่อหน้าใหม่ต่อจากคำแนะนำ บรรทัดละหนึ่งย่อหน้า ใช้ฟอนต์และขนาดเดียวกับหัวข้อ
    แต่เป็นตัวธรรมดาสีดำ และเยื้องบรรทัดแรกแบบเอกสารราชการ

    คำแนะนำสีแดงของหัวข้อที่กรอกแล้วถูกลบออก เพราะเป็นข้อความบอกวิธีกรอก
    ไม่ใช่เนื้อหาที่ต้องส่ง หัวข้อที่ยังไม่กรอกเก็บคำแนะนำไว้ตามเดิม
    """
    anchor_at = field["paragraph_index"]
    heading_at = field.get("heading_index", anchor_at)
    if anchor_at >= len(paragraphs) or heading_at >= len(paragraphs):
        return False

    text_value = str(value)
    # วัตถุประสงค์: บังคับเลขข้อ 1. 2. 3. ก่อนเขียนลงเอกสาร
    label = str(field.get("label") or "")
    if "วัตถุประสงค์" in label:
        try:
            from objective_format import format_objective_text

            formatted = format_objective_text(text_value)
            if formatted:
                text_value = formatted
        except Exception as err:
            print(f"format objective section skipped: {err}")

    lines = text_value.replace("\r\n", "\n").split("\n")
    while lines and not lines[-1].strip():
        lines.pop()
    if not lines:
        return False

    anchor = paragraphs[anchor_at]
    heading = paragraphs[heading_at]
    sample = next((run for run in heading.runs if run.text.strip() and not is_red_run(run)), None)

    after = anchor._p
    for line in lines:
        element = OxmlElement("w:p")
        if heading._p.pPr is not None:
            props = deepcopy(heading._p.pPr)
            for tag in _HEADING_ONLY_PAR_PROPS:
                for child in props.findall(qn(tag)):
                    props.remove(child)
            element.append(props)

        run = OxmlElement("w:r")
        if sample is not None and sample._r.rPr is not None:
            run_props = deepcopy(sample._r.rPr)
            for tag in _HEADING_ONLY_RUN_PROPS:
                for child in run_props.findall(qn(tag)):
                    run_props.remove(child)
            run.append(run_props)
        text = OxmlElement("w:t")
        text.set(qn("xml:space"), "preserve")
        text.text = line.rstrip()
        run.append(text)
        _apply_fill_style(run, style)
        element.append(run)

        after.addnext(element)
        after = element
        written = Paragraph(element, anchor._parent)
        written.paragraph_format.first_line_indent = Cm(1.27)
        # เนื้อหาที่เขียนใหม่ลอก pPr มาจากหัวข้อ ซึ่งมักตั้ง thaiDistribute ไว้
        # แบบนั้นยืดช่องไฟ "ทุกบรรทัดรวมบรรทัดสุดท้าย" บรรทัดปิดท้ายย่อหน้าจะห่างผิดปกติ
        unjustify(written)

    # ลบคำแนะนำหลังแทรกเสร็จ — ย่อหน้าใหม่เกาะอยู่ข้างหลังแล้ว ลบตัวที่มันต่อท้ายได้ปลอดภัย
    for index in (field.get("guide_indexes") or []) + (field.get("slot_indexes") or []):
        if index < len(paragraphs):
            element = paragraphs[index]._p
            if element.getparent() is not None:
                element.getparent().remove(element)
    for run in list(heading.runs):
        if is_red_run(run):
            run._r.getparent().remove(run._r)
    return True


def write_after_label(paragraph, value: str, style: Optional[dict] = None) -> bool:
    """ต่อค่าที่กรอกท้ายป้ายชื่อที่ลงท้ายด้วยทวิภาค ("โครงการ :" -> "โครงการ : ชื่อโครงการ")

    ป้ายมักเป็นตัวหนา ค่าที่กรอกเป็นตัวธรรมดาสีดำ ฟอนต์และขนาดเดียวกับป้าย
    ค่าหลายบรรทัดขึ้นบรรทัดใหม่ในย่อหน้าเดียวกัน (w:br) ไม่แตกเป็นย่อหน้าใหม่
    """
    lines = str(value).replace("\r\n", "\n").split("\n")
    while lines and not lines[-1].strip():
        lines.pop()
    sample = next((run for run in reversed(_runs(paragraph)) if run.text.strip()), None)
    if not lines or sample is None:
        return False
    # ต้นฉบับบางป้ายเว้นวรรคหลังทวิภาคไว้แล้ว ("โครงการ : ") ไม่ต้องเติมซ้ำ
    lead = "" if paragraph.text[-1:].isspace() else " "

    run = OxmlElement("w:r")
    if sample._r.rPr is not None:
        props = deepcopy(sample._r.rPr)
        for tag in _HEADING_ONLY_RUN_PROPS:
            for child in props.findall(qn(tag)):
                props.remove(child)
        run.append(props)
    for number, line in enumerate(lines):
        if number:
            run.append(OxmlElement("w:br"))
        text = OxmlElement("w:t")
        text.set(qn("xml:space"), "preserve")
        text.text = (lead if number == 0 else "") + line.rstrip()
        run.append(text)
    _apply_fill_style(run, style)
    sample._r.addnext(run)
    return True


# ---- ช่องติ๊ก ----
# หน้าเว็บตั้งรหัสช่องติ๊กจากตำแหน่งในไฟล์ (ดู render_paragraph ใน gen_forms.py)
#   x_chk<ย่อหน้า>_<ลำดับ>  ตัวอักษร ☐ ในข้อความ ลำดับนับตาม CHECKBOX_RE
#   x_sym<ย่อหน้า>_<ลำดับ>  สัญลักษณ์ที่แทรกด้วย Insert Symbol (<w:sym>)
#   x_num<ย่อหน้า>          บุลเล็ตช่องติ๊กที่มาจาก numbering
# เดิมตัวเขียนข้ามช่องติ๊กทั้งหมด ผู้ใช้ติ๊กบนเว็บแล้วดาวน์โหลดไปก็ยังเป็นช่องว่าง
TICK_RE = re.compile(r"^x_(chk|sym)(\d+)_(\d+)$")
NUM_TICK_RE = re.compile(r"^x_num(\d+)$")
ROUND_MARKS = "○⭕⭘◯●"
CHECKED_BOX = "☑"
CHECKED_ROUND = "◉"
# รหัสใน Wingdings: 0xFE = ช่องสี่เหลี่ยมมีเครื่องหมายถูก, 0xA4 = วงกลมมีจุดกลาง
WINGDINGS_BOX = 0xF0FE
WINGDINGS_ROUND = 0xF0A4


def _symbol_low(code: str):
    try:
        point = int(code, 16)
    except (TypeError, ValueError):
        return None
    return point - 0xF000 if point >= 0xF000 else point


def _counted_symbol(font: str, code: str) -> bool:
    """<w:sym> ตัวนี้ถูกนับลำดับบนหน้าเว็บไหม — ต้องตรงกับ paragraph_symbols ของ gen_forms.py

    ตัวสร้างข้ามสัญลักษณ์ของฟอนต์ Symbol ที่มันไม่รู้จัก ถ้าตัวเขียนนับรวมไปด้วย
    ลำดับจะเลื่อน แล้วติ๊กไปลงผิดช่อง
    """
    low = _symbol_low(code)
    if low is None:
        return False
    name = (font or "").strip().lower()
    if name.startswith("symbol"):
        return low in (0xB7, 0xD8, 0xB0)
    return True


def _round_symbol(font: str, code: str) -> bool:
    low = _symbol_low(code)
    name = (font or "").strip().lower()
    if name == "wingdings 2":
        return low in (0x50, 0x99, 0x9F)
    if name == "wingdings":
        return low == 0xA1
    return False


def tick_symbol(paragraph, order: int) -> bool:
    """เปลี่ยน <w:sym> ลำดับที่ order เป็นช่องที่ติ๊กแล้ว (ใช้ Wingdings ทุกกรณี ไม่ต้องเดาตารางอักขระของฟอนต์เดิม)"""
    count = 0
    for run in paragraph._p.findall(qn("w:r")):
        for node in run:
            if node.tag != qn("w:sym"):
                continue
            font, code = node.get(qn("w:font")), node.get(qn("w:char"))
            if not _counted_symbol(font, code):
                continue
            if count == order:
                node.set(qn("w:font"), "Wingdings")
                node.set(qn("w:char"), "%04X" % (WINGDINGS_ROUND if _round_symbol(font, code) else WINGDINGS_BOX))
                return True
            count += 1
    return False


def tick_char(paragraph, order: int) -> bool:
    """เปลี่ยนตัวอักษรช่องติ๊กลำดับที่ order ในข้อความเป็นช่องที่ติ๊กแล้ว"""
    runs = _runs(paragraph)
    joined = fix_thai_pua("".join(run.text for run in runs))
    matches = list(CHECKBOX_RE.finditer(joined))
    if order >= len(matches):
        return False
    at = matches[order].start()

    position = 0
    for run in runs:
        text = run.text
        if not position <= at < position + len(text):
            position += len(text)
            continue
        local = at - position
        char = text[local]
        if 0xF000 <= ord(char) <= 0xF8FF:
            # อักขระของฟอนต์สัญลักษณ์ (Wingdings/Wingdings 2) รหัสเดียวกันคนละฟอนต์ได้คนละรูป
            # แยกตัวนี้ออกมาเป็น run ของตัวเองแล้วบังคับฟอนต์ Wingdings จะได้รูปที่แน่นอน
            round_mark = (ord(char) - 0xF000) in (0x9F, 0xA1, 0xA2, 0xA3)
            run.text = text[:local]
            middle, tail = deepcopy(run._r), deepcopy(run._r)
            run._r.addnext(middle)
            middle.addnext(tail)
            mark = Run(middle, run._parent)
            mark.text = chr(WINGDINGS_ROUND if round_mark else WINGDINGS_BOX)
            mark.font.name = "Wingdings"
            mark._r.get_or_add_rPr().get_or_add_rFonts().set(qn("w:cs"), "Wingdings")
            Run(tail, run._parent).text = text[local + 1:]
        else:
            glyph = CHECKED_ROUND if char in ROUND_MARKS else CHECKED_BOX
            run.text = text[:local] + glyph + text[local + 1:]
        return True
    return False


def tick_numbering(doc, paragraph) -> bool:
    """บุลเล็ตช่องติ๊กจาก numbering — สร้างชุดเลขข้อใหม่ให้ย่อหน้านี้ย่อหน้าเดียวที่บุลเล็ตเป็นช่องติ๊กแล้ว

    บุลเล็ตไม่ได้อยู่ในย่อหน้า แต่อยู่ในกฎของ numbering ที่ใช้ร่วมกันหลายย่อหน้า
    ถ้าแก้กฎเดิม ทุกตัวเลือกในรายการจะถูกติ๊กพร้อมกันหมด
    """
    props = paragraph._p.pPr
    num_props = props.numPr if props is not None else None
    if num_props is None or num_props.numId is None:
        return False
    num_id = str(num_props.numId.val)
    level = num_props.ilvl.val if num_props.ilvl is not None else 0
    try:
        root = doc.part.numbering_part.element
    except Exception:
        return False

    num = next((n for n in root.findall(qn("w:num")) if n.get(qn("w:numId")) == num_id), None)
    ref = num.find(qn("w:abstractNumId")) if num is not None else None
    if ref is None:
        return False
    abstract_id = ref.get(qn("w:val"))

    source = None
    for override in num.findall(qn("w:lvlOverride")):
        if int(override.get(qn("w:ilvl")) or 0) == level and override.find(qn("w:lvl")) is not None:
            source = override.find(qn("w:lvl"))
    if source is None:
        abstract = next((a for a in root.findall(qn("w:abstractNum"))
                         if a.get(qn("w:abstractNumId")) == abstract_id), None)
        if abstract is not None:
            source = next((l for l in abstract.findall(qn("w:lvl"))
                           if int(l.get(qn("w:ilvl")) or 0) == level), None)
    if source is None:
        return False

    lvl = deepcopy(source)
    text = lvl.find(qn("w:lvlText"))
    if text is None:
        return False
    old = text.get(qn("w:val")) or ""
    round_mark = any(ch in ROUND_MARKS or ch in "" for ch in old)
    text.set(qn("w:val"), chr(WINGDINGS_ROUND if round_mark else WINGDINGS_BOX))
    run_props = lvl.find(qn("w:rPr"))
    if run_props is None:
        run_props = OxmlElement("w:rPr")
        lvl.append(run_props)
    fonts = run_props.find(qn("w:rFonts"))
    if fonts is None:
        fonts = OxmlElement("w:rFonts")
        run_props.insert(0, fonts)
    for attr in ("ascii", "hAnsi", "cs", "eastAsia"):
        fonts.set(qn("w:" + attr), "Wingdings")

    new_id = str(max(int(n.get(qn("w:numId")) or 0) for n in root.findall(qn("w:num"))) + 1)
    new_num = OxmlElement("w:num")
    new_num.set(qn("w:numId"), new_id)
    new_ref = OxmlElement("w:abstractNumId")
    new_ref.set(qn("w:val"), abstract_id)
    new_num.append(new_ref)
    override = OxmlElement("w:lvlOverride")
    override.set(qn("w:ilvl"), str(level))
    override.append(lvl)
    new_num.append(override)
    root.append(new_num)
    num_props.numId.val = int(new_id)
    return True


def write_ticks(doc, paragraphs: list, values: dict) -> int:
    """ติ๊กช่องที่ผู้ใช้ติ๊กไว้บนหน้าเว็บ คืนจำนวนที่ติ๊กสำเร็จ"""
    done = 0
    for key, value in values.items():
        if not str(value or "").strip():
            continue
        found = TICK_RE.match(str(key))
        numbered = NUM_TICK_RE.match(str(key))
        if found:
            index, order = int(found.group(2)), int(found.group(3))
            # รหัส 8000 ขึ้นไปคือหัวกระดาษ/กล่องข้อความ ไม่อยู่ในลำดับย่อหน้าของเนื้อหา
            if index >= len(paragraphs):
                continue
            write = tick_char if found.group(1) == "chk" else tick_symbol
            done += bool(write(paragraphs[index], order))
        elif numbered:
            index = int(numbered.group(1))
            if index < len(paragraphs):
                done += bool(tick_numbering(doc, paragraphs[index]))
    return done


# รหัสช่องของแถวที่ผู้ใช้เพิ่มเองบนหน้าเว็บ เช่น c007__r2 = ช่อง c007 ของแถวที่เพิ่มลำดับที่ 2
EXTRA_ROW_RE = re.compile(r"^(.+?)__r(\d+)$")


def _row_of(paragraph) -> Optional[object]:
    """แถว <w:tr> ที่ย่อหน้านี้อยู่ — คืน None ถ้าย่อหน้าไม่ได้อยู่ในตาราง"""
    node = paragraph._p.getparent()
    while node is not None and node.tag != qn("w:tr"):
        node = node.getparent()
    return node


def _clear_cell_text(cell_el) -> None:
    """ล้างข้อความในช่อง เหลือย่อหน้าเปล่าไว้หนึ่งอันพร้อมรูปแบบเดิม"""
    paragraphs = cell_el.findall(qn("w:p"))
    for extra in paragraphs[1:]:
        cell_el.remove(extra)
    if not paragraphs:
        return
    first = paragraphs[0]
    for run in first.findall(qn("w:r")):
        first.remove(run)


def append_extra_rows(doc, fields: list, values: dict, style: Optional[dict] = None) -> int:
    """แตกแถวใหม่ในตารางตามที่ผู้ใช้กดเพิ่มบนหน้าเว็บ แล้วเขียนค่าลงไป

    หน้าเว็บส่งค่ามาด้วยรหัส <ช่องต้นแบบ>__r<ลำดับแถว> เพราะแถวพวกนี้ไม่มีอยู่ในไฟล์ต้นฉบับ
    จึงไม่มี paragraph_index ให้ชี้เหมือนช่องอื่น ที่นี่จึงหาแถวต้นแบบจากช่องต้นแบบ
    แล้วคัดลอกทั้งแถว (ได้เส้นขอบ ความกว้างคอลัมน์ และรูปแบบตัวอักษรเท่าเดิม) ต่อท้ายตาราง

    ต้องเรียกหลังเขียนช่องอื่นเสร็จแล้ว เพราะการเพิ่มแถวทำให้ลำดับย่อหน้าทั้งไฟล์เลื่อน
    """
    by_id = {f["id"]: f for f in fields}
    # รวบค่าของแต่ละแถว: {(รหัสช่องต้นแบบแรกของแถว, ลำดับแถว): {รหัสต้นแบบ: ค่า}}
    rows: dict = {}
    for key, value in values.items():
        match = EXTRA_ROW_RE.match(str(key))
        if not match or not str(value or "").strip():
            continue
        base, order = match.group(1), int(match.group(2))
        if base not in by_id:
            continue
        rows.setdefault(order, {})[base] = str(value)

    if not rows:
        return 0

    paragraphs = list(iter_form_paragraphs(doc))
    applied = 0

    for order in sorted(rows):
        # ช่องที่ส่งมาพร้อมกันอาจอยู่คนละแถวหรือคนละตาราง (ผู้ใช้กดเพิ่มหลายตารางในใบเดียว)
        # จึงต้องจับกลุ่มตามแถวต้นแบบก่อน ไม่งั้นช่องของตารางอื่นจะถูกมองข้ามไปทั้งหมด
        groups: dict = {}
        for base, value in rows[order].items():
            pindex = by_id[base].get("paragraph_index")
            if pindex is None or pindex >= len(paragraphs):
                continue
            template = _row_of(paragraphs[pindex])
            if template is None:
                continue
            groups.setdefault(id(template), (template, {}))[1][base] = value

        for template, cells in groups.values():
            new_row = deepcopy(template)
            # แถวสำเนายังมีข้อความของแถวต้นแบบติดมา ต้องล้างก่อนแล้วค่อยเขียนค่าใหม่
            cell_elements = new_row.findall(qn("w:tc"))
            for cell_el in cell_elements:
                _clear_cell_text(cell_el)

            # ต่อท้ายตารางเสมอ แถวที่เพิ่มทีหลังจึงอยู่ล่างกว่า ตรงลำดับกับบนหน้าเว็บ
            template.getparent().append(new_row)

            # เขียนค่าลงช่องตามลำดับคอลัมน์ของช่องต้นแบบในแถวนั้น
            template_cells = template.findall(qn("w:tc"))
            for base, value in cells.items():
                base_par_index = by_id[base].get("paragraph_index")
                if base_par_index is None or base_par_index >= len(paragraphs):
                    continue
                base_cell = paragraphs[base_par_index]._p.getparent()
                try:
                    column = template_cells.index(base_cell)
                except ValueError:
                    continue
                if column >= len(cell_elements):
                    continue
                target = cell_elements[column].findall(qn("w:p"))
                if not target:
                    continue
                if write_into_empty(Paragraph(target[0], None), value, style):
                    applied += 1

    return applied


_IMAGE_DATA_RE = re.compile(
    r"^data:image/(png|jpe?g|webp|gif|svg\+xml);base64,(.+)$", re.I | re.S
)
_IMAGE_PATH_RE = re.compile(
    r"^/?(?:aimentor/)?uploads/form-imgs/.+\.(png|jpe?g|webp|gif|svg)$", re.I
)


def is_image_value(value: str) -> bool:
    raw = (value or "").strip()
    return bool(_IMAGE_DATA_RE.match(raw) or _IMAGE_PATH_RE.match(raw))


def _resolve_image_bytes(value: str) -> Optional[tuple[bytes, str]]:
    """คืน (bytes, ส่วนขยาย) ของรูปจาก data URL หรือ path ใน uploads"""
    raw = (value or "").strip()
    match = _IMAGE_DATA_RE.match(raw)
    if match:
        ext = match.group(1).lower().replace("jpeg", "jpg").replace("svg+xml", "svg")
        try:
            return base64.b64decode(match.group(2)), ext
        except Exception:
            return None
    path_match = _IMAGE_PATH_RE.match(raw)
    if path_match:
        rel = raw.lstrip("/")
        if rel.startswith("aimentor/"):
            rel = rel[len("aimentor/"):]
        full = rel if os.path.isabs(rel) else rel
        if not os.path.exists(full):
            full = os.path.join(os.getcwd(), full)
        if os.path.exists(full):
            with open(full, "rb") as f:
                return f.read(), path_match.group(1).lower().replace("jpeg", "jpg")
    return None


def insert_image_in_paragraph(paragraph, value: str, width_cm: float = 14.0) -> bool:
    """แทรกรูปแทนจุดไข่ปลาในย่อหน้า — ใช้กับช่องขอบเขต/กรอบแนวคิดที่เป็นแผนภาพ"""
    resolved = _resolve_image_bytes(value)
    if not resolved:
        return False
    data, ext = resolved
    # ล้างข้อความจุดไข่ปลาในย่อหน้าก่อน แล้วใส่รูป
    for run in list(_runs(paragraph)):
        run.text = ""
    try:
        with tempfile.NamedTemporaryFile(suffix=f".{ext}", delete=False) as tmp:
            tmp.write(data)
            tmp_path = tmp.name
        paragraph.add_run().add_picture(tmp_path, width=Cm(width_cm))
        try:
            os.unlink(tmp_path)
        except OSError:
            pass
        return True
    except Exception as err:
        print(f"insert image into paragraph failed: {err}")
        return False


def fill_document(path: str, fields: list, values: dict, layout: Optional[dict] = None) -> int:
    """กรอกค่าลงไฟล์ .docx คืนจำนวนช่องที่เขียนสำเร็จ

    fields  คือ schema ที่ได้จาก form_fields.detect_form_fields()
    values  คือ {field_id: ข้อความที่กรอก} เฉพาะช่องที่มีค่าเท่านั้นที่ถูกเขียน
    layout  คือรูปแบบเอกสารที่ผู้ใช้ตั้งบนหน้าเว็บ ผ่าน form_style.clean_layout มาแล้ว
    """
    layout = layout or {}
    style = fill_style(layout)
    if not os.path.exists(path):
        raise FileNotFoundError(path)

    filled = {
        f["id"]: str(values[f["id"]])
        for f in fields
        if f["id"] in values and str(values[f["id"]]).strip() != ""
    }
    ticked = any(
        (TICK_RE.match(str(key)) or NUM_TICK_RE.match(str(key))) and str(value or "").strip()
        for key, value in values.items()
    )
    # แถวตารางที่ผู้ใช้เพิ่มเองใช้รหัสที่ไม่มีใน schema (ดู append_extra_rows)
    # ถ้าไม่นับด้วย เอกสารที่กรอกเฉพาะแถวใหม่จะถูกมองว่าไม่มีอะไรให้เขียนแล้วออกไปตั้งแต่ต้น
    has_extra_rows = any(
        EXTRA_ROW_RE.match(str(key)) and str(value or "").strip()
        for key, value in values.items()
    )
    if not filled and not ticked and not layout and not has_extra_rows:
        return 0

    doc = Document(path)
    paragraphs = list(iter_form_paragraphs(doc))

    by_paragraph = {}
    sections = []
    labels = []
    for field in fields:
        if field["id"] not in filled:
            continue
        # ช่องติ๊กยังไม่รองรับ มันไม่ใช่การแทนที่จุดไข่ปลา
        if field.get("kind") == "checkbox":
            continue
        # เนื้อหาหัวข้อแทรก/ลบย่อหน้า ต้องทำหลังช่องอื่นเขียนเสร็จ (ดูท้ายฟังก์ชัน)
        if field.get("kind") == "section":
            sections.append(field)
            continue
        # ป้าย "โครงการ :" ไม่มีจุดไข่ปลาให้แทน ต่อค่าท้ายป้ายแทน
        if field.get("kind") == "label":
            labels.append(field)
            continue
        by_paragraph.setdefault(field["paragraph_index"], []).append(field)

    applied = 0
    for pindex, group in by_paragraph.items():
        if pindex >= len(paragraphs):
            # ไฟล์ถูกแก้โครงสร้างหลังสแกน schema เก่าใช้ไม่ได้แล้ว
            continue

        paragraph = paragraphs[pindex]

        # ช่องที่เป็นรูปภาพ (แผนภาพขอบเขต ฯลฯ) — แทรกรูปแทนข้อความ
        image_fields = [f for f in group if is_image_value(filled.get(f["id"], ""))]
        if image_fields:
            # ใส่รูปช่องแรกของย่อหน้าพอ (ช่องต่อมักเป็นบรรทัดจุดไข่ปลาต่อ)
            if insert_image_in_paragraph(paragraph, filled[image_fields[0]["id"]]):
                applied += 1
                unjustify(paragraph)
            continue

        # ช่องตารางว่างมีช่องเดียวต่อหนึ่งย่อหน้า เติมข้อความลงไปตรง ๆ ได้เลย
        for field in [f for f in group if f.get("kind") == "cell"]:
            if write_into_empty(paragraph, filled[field["id"]], style):
                applied += 1

        # ไล่จากช่องท้ายมาหน้า ลำดับของช่องก่อนหน้าจะได้ไม่เลื่อนตามที่แทนไปแล้ว
        # ช่องจุดไข่ปลากับช่องเว้นวรรคนับลำดับกันคนละชุด จึงต้องแยกกลุ่มก่อนเรียง
        wrote_here = False
        for kind in ("gap", "blank"):
            same = [f for f in group
                    if f.get("kind") != "cell"
                    and (f.get("kind") == "gap") == (kind == "gap")]
            for field in sorted(same, key=lambda f: -f["occurrence"]):
                write = replace_nth_gap if kind == "gap" else replace_nth_blank
                if write(paragraph, field["occurrence"], filled[field["id"]], style):
                    applied += 1
                    wrote_here = True

        # เขียนค่าลงไปแล้วบรรทัดสั้นกว่าเดิม ต้องเลิกยืดเต็มบรรทัด ไม่งั้นตัวอักษรห่างผิดปกติ
        if wrote_here:
            unjustify(paragraph)

    for field in labels:
        if field["paragraph_index"] < len(paragraphs) and write_after_label(
                paragraphs[field["paragraph_index"]], filled[field["id"]], style):
            applied += 1
            unjustify(paragraphs[field["paragraph_index"]])

    # ช่องติ๊กต้องทำก่อนแทรก/ลบย่อหน้าของเนื้อหาหัวข้อ ลำดับย่อหน้าจะได้ยังตรงกับหน้าเว็บ
    applied += write_ticks(doc, paragraphs, values)

    # รายการ paragraphs จับอ็อบเจกต์ย่อหน้าไว้ตั้งแต่ก่อนแก้ แทรกหรือลบย่อหน้าตรงนี้
    # จึงไม่ทำให้ตำแหน่งของหัวข้ออื่นเลื่อน
    for field in sections:
        if write_section(paragraphs, field, filled[field["id"]], style):
            applied += 1

    # แถวตารางที่ผู้ใช้กดเพิ่มบนหน้าเว็บ ต้องทำท้ายสุดเพราะทำให้ลำดับย่อหน้าเลื่อนทั้งไฟล์
    applied += append_extra_rows(doc, fields, values, style)

    if applied or layout:
        # ฟอนต์ ขนาด ระยะบรรทัด ขอบกระดาษ และจุดขึ้นหน้าใหม่ ที่ผู้ใช้ตั้งไว้ (ดู form_style.py)
        # ต้องทำก่อนกฎจัดหน้า เพราะกฎจัดหน้าดูจากข้อความ ไม่ได้ดูขนาด
        apply_document_style(doc, layout, paragraphs)
        # เนื้อหาที่เพิ่มเข้าไปทำให้ Word ไหลหน้าใหม่ทั้งเล่ม ใส่กฎให้หัวข้อไม่ค้างท้ายหน้า
        # และกลุ่มลงนาม/แถวตารางไม่ขาดข้ามหน้า (ดู form_layout.py)
        apply_layout_hints(doc)
        doc.save(path)
    return applied
