"""เครื่องมืออ่านและแก้ไขไฟล์ Word ที่รักษารูปแบบเดิมของเอกสารไว้

แยกออกมาเป็นโมดูลของตัวเองเพราะมีกับดักของ python-docx อยู่สองเรื่องที่
ถ้าเขียนแบบตรงไปตรงมาจะพังเงียบ ๆ ทั้งคู่

1. doc.paragraphs คืนเฉพาะย่อหน้าระดับบนสุด ไม่รวมย่อหน้าที่อยู่ในตาราง
   แบบฟอร์มราชการวางเนื้อหาไว้ในตารางเกินครึ่งฉบับ การอ่านด้วยวิธีนั้น
   จึงได้ข้อความไม่ถึงครึ่งโดยไม่มีสัญญาณเตือนอะไรเลย

2. การเขียนทับด้วย paragraph.text = "..." จะลบ run ทั้งหมดในย่อหน้านั้นทิ้ง
   แล้วสร้าง run ใหม่อันเดียวที่ไม่มีรูปแบบใด ๆ ฟอนต์ ขนาด ตัวหนา ตัวเอียง
   หายหมดทุกย่อหน้าที่ถูกแก้ เอกสารจึงออกมาหน้าตาไม่เหมือนต้นฉบับ
"""

import re

from docx.document import Document as DocxDocument
from docx.oxml.ns import qn
from docx.oxml.table import CT_Tbl
from docx.oxml.text.paragraph import CT_P
from docx.table import Table, _Cell
from docx.text.paragraph import Paragraph


def iter_block_items(parent):
    """ไล่ย่อหน้ากับตารางตามลำดับที่ปรากฏจริงในเอกสาร

    python-docx แยก doc.paragraphs กับ doc.tables ออกจากกัน พอเอามาต่อกันเอง
    ลำดับจะสลับไปหมด ต้องอ่านจาก XML ตรง ๆ ถึงจะได้ลำดับตามต้นฉบับ
    """
    if isinstance(parent, DocxDocument):
        element = parent.element.body
    elif isinstance(parent, _Cell):
        element = parent._tc
    else:
        return

    yield from _iter_children(element, parent)


def _iter_children(element, parent):
    # content control (w:sdt) ห่อย่อหน้าและตารางไว้ข้างใน ต้องเปิดเข้าไปอ่านด้วย
    # ไม่งั้นเนื้อหาทั้งก้อนหายเงียบ ๆ ทั้งตอนสแกนช่องกรอกและตอนสร้างหน้ากระดาษ
    # (ข้อเสนอโครงการวิจัย ทุนส่วนตัว — ตารางผู้รับผิดชอบกับข้อ 2-3 อยู่ใน content control ทั้งหมด)
    for child in element.iterchildren():
        if isinstance(child, CT_P):
            yield Paragraph(child, parent)
        elif isinstance(child, CT_Tbl):
            yield Table(child, parent)
        elif child.tag == qn("w:sdt"):
            content = child.find(qn("w:sdtContent"))
            if content is not None:
                yield from _iter_children(content, parent)


def _cell_text(cell) -> str:
    """ข้อความในช่องตารางหนึ่งช่อง รองรับตารางซ้อนตาราง"""
    parts = []
    for block in iter_block_items(cell):
        if isinstance(block, Paragraph):
            if block.text.strip():
                parts.append(block.text.strip())
        else:
            nested = _table_text(block)
            if nested:
                parts.append(nested)
    return " ".join(parts)


def _table_text(table: Table) -> str:
    """ตารางหนึ่งตาราง คั่นช่องด้วย | เพื่อให้ AI เห็นว่าอะไรอยู่คอลัมน์ไหน"""
    lines = []
    for row in table.rows:
        try:
            cells = [_cell_text(cell) for cell in row.cells]
        except (IndexError, ValueError):
            # แถวที่มีการผสานช่องแบบซับซ้อนอาจอ่านไม่ได้ ข้ามไปดีกว่าให้พังทั้งไฟล์
            continue
        if any(cells):
            lines.append(" | ".join(cells))
    return "\n".join(lines)


def extract_document_text(doc) -> str:
    """ข้อความทั้งฉบับ รวมตารางและหัวกระดาษท้ายกระดาษ"""
    lines = []

    for section in doc.sections:
        for part in (section.header, section.footer):
            for paragraph in part.paragraphs:
                if paragraph.text.strip():
                    lines.append(paragraph.text.strip())

    for block in iter_block_items(doc):
        if isinstance(block, Paragraph):
            if block.text.strip():
                lines.append(block.text)
        else:
            table = _table_text(block)
            if table:
                lines.append(table)

    return "\n".join(lines)


def iter_all_paragraphs(doc):
    """ทุกย่อหน้าที่แก้ไขได้ ทั้งในเนื้อเอกสาร ในตาราง และในหัว/ท้ายกระดาษ"""
    def walk(parent):
        for block in iter_block_items(parent):
            if isinstance(block, Paragraph):
                yield block
            else:
                for row in block.rows:
                    try:
                        cells = list(row.cells)
                    except (IndexError, ValueError):
                        continue
                    for cell in cells:
                        yield from walk(cell)

    yield from walk(doc)

    for section in doc.sections:
        for part in (section.header, section.footer):
            yield from part.paragraphs
            for table in part.tables:
                for row in table.rows:
                    for cell in row.cells:
                        yield from walk(cell)


def _run_spans(runs):
    """ตำแหน่งเริ่ม-จบของแต่ละ run เทียบกับข้อความรวมของย่อหน้า"""
    spans = []
    position = 0
    for run in runs:
        length = len(run.text)
        spans.append((position, position + length))
        position += length
    return spans


def replace_in_paragraph(paragraph: Paragraph, pattern: re.Pattern, replacement: str) -> int:
    """แทนที่ข้อความในย่อหน้าโดยไม่ทำลายรูปแบบของ run ที่มีอยู่

    Word ตัดข้อความหนึ่งประโยคออกเป็นหลาย run ได้ตามใจ (แค่ตรวจคำสะกดก็ตัดแล้ว)
    ข้อความที่ต้องการหาจึงมักคาบเกี่ยวหลาย run การไล่แทนทีละ run จึงหาไม่เจอ

    วิธีนี้ประกอบข้อความเต็มขึ้นมาหาก่อน แล้วค่อยเขียนผลลัพธ์กลับลงไป
    โดยยัดข้อความใหม่ไว้ใน run แรกที่ทับกับช่วงที่เจอ เพื่อให้ผลลัพธ์
    ได้ฟอนต์และขนาดของข้อความเดิมตรงจุดนั้นไป แล้วตัดส่วนที่เหลือออกจาก run อื่น
    """
    runs = paragraph.runs
    if not runs:
        return 0

    text = "".join(run.text for run in runs)
    matches = list(pattern.finditer(text))
    if not matches:
        return 0

    # ไล่จากท้ายมาหน้า ตำแหน่งของคู่ที่อยู่ก่อนหน้าจะได้ไม่เลื่อนตามความยาวที่เปลี่ยนไป
    for match in reversed(matches):
        start, end = match.span()
        if start == end:
            continue

        spans = _run_spans(runs)
        written = False
        for index, (run_start, run_end) in enumerate(spans):
            if run_end <= start or run_start >= end:
                continue

            run = runs[index]
            local_start = max(start, run_start) - run_start
            local_end = min(end, run_end) - run_start
            head = run.text[:local_start]
            tail = run.text[local_end:]

            if written:
                run.text = head + tail
            else:
                run.text = head + replacement + tail
                written = True

    return len(matches)


def build_search_pattern(search_text: str) -> re.Pattern:
    """สร้างรูปแบบค้นหาที่ยืดหยุ่นพอจะเจอข้อความจริงในแบบฟอร์ม

    แบบฟอร์มเว้นช่องให้กรอกด้วยจุดไข่ปลารัว ๆ ซึ่งจำนวนจุดไม่เคยตรงกับที่ AI พิมพ์มา
    และช่องว่างในเอกสารมักเป็นหลายตัวติดกันหรือเป็นตัวขึ้นบรรทัดใหม่
    ถ้าเทียบแบบตรงตัวเป๊ะ ๆ จะหาไม่เจอเกือบทุกครั้ง
    """
    parts = []
    for chunk in re.split(r"([.…]{2,}|\s+)", search_text):
        if not chunk:
            continue
        if re.fullmatch(r"[.…]{2,}", chunk):
            parts.append(r"[.…]+")
        elif chunk.isspace():
            parts.append(r"\s+")
        else:
            parts.append(re.escape(chunk))
    return re.compile("".join(parts) or re.escape(search_text))
