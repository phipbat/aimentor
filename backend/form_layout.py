"""ใส่คำสั่งจัดหน้าให้ไฟล์ Word ที่กรอกแล้ว ก่อนบันทึก

ที่มาของปัญหา
    ต้นฉบับของ สวพ. จัดหน้าไว้พอดีกับตอนที่ยังว่าง พอกรอกเนื้อหาหลายย่อหน้า (หลักการและเหตุผล
    วัตถุประสงค์ ฯลฯ) เอกสารยาวขึ้น Word ไหลเนื้อหาใหม่ทั้งเล่ม แล้วจุดตัดหน้าไปตกผิดที่
    ทดลองกับ สวพ.01 ทุนภายใน: จาก 14 หน้าเป็น 16 หน้า และ
      - "ตัวอย่างการเขียน" ค้างท้ายหน้า 14 ส่วนตัวอย่างไปอยู่หน้า 15
      - "ส่วนที่ 5 ประวัตินักวิจัย" ค้างอยู่ท้ายหน้า 15 คนเดียว
    เพราะต้นฉบับไม่ได้บอก Word ว่าหัวข้อต้องอยู่หน้าเดียวกับเนื้อหาข้างล่าง

ทำไมไม่คำนวณจุดตัดหน้าเอง
    ความสูงของบรรทัดใน Word ขึ้นกับฟอนต์และการตัดคำภาษาไทยของ Word เอง คำนวณจากฝั่งเราไม่แม่น
    จึงใส่ "กฎ" ให้ Word ตัดสินใจเองแทน — กฎเหล่านี้คือตัวเลือกมาตรฐานของ Word อยู่แล้ว
      keep_with_next   ย่อหน้านี้ต้องอยู่หน้าเดียวกับย่อหน้าถัดไป
      keep_together    ห้ามตัดกลางย่อหน้า
      cantSplit        ห้ามตัดกลางแถวตาราง
    ถ้าก้อนที่ผูกไว้ยาวเกินหนึ่งหน้า Word จะไม่สนกฎนั้นเอง ไม่มีเนื้อหาหาย

ใส่เฉพาะเนื้อหาหลัก (ไม่เข้าไปในตารางหรือกล่องข้อความ) และไม่แตะขนาดตัวอักษรหรือระยะห่าง
"""

from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.table import Table
from docx.text.paragraph import Paragraph

from docx_tools import iter_block_items
from form_fields import CHECKBOX_RE, COLON_END_RE, PART_RE, SIGN_RE, _all_red, _starts_bold, fix_thai_pua

# หัวข้อยาวกว่านี้คือย่อหน้าเนื้อหา ไม่ใช่หัวข้อ
HEADING_CHARS = 90
# คำบรรยายสีแดงสั้น ๆ เหนือรูปหรือตาราง ("ตัวอย่างการเขียน")
CAPTION_CHARS = 40
# บรรทัดว่างคั่นระหว่างหัวข้อกับเนื้อหาได้ไม่เกินนี้ ถ้าเว้นมากกว่านี้ถือว่าเป็นคนละก้อน
BLANK_GAP = 3
# กลุ่มลงนาม: ย่อหน้าสั้นก่อนและหลังบรรทัด "ลงนาม" ที่ต้องอยู่หน้าเดียวกัน
SIGN_BEFORE = 4
SIGN_AFTER = 5
SIGN_LINE_CHARS = 70
# แถวตารางที่มีย่อหน้ามากกว่านี้อาจสูงเกินหน้า ห้ามตัดไม่ได้ ไม่งั้นเกิดหน้าเปล่าก่อนตาราง
TALL_ROW_PARAGRAPHS = 15

# ลำดับลูกของ <w:trPr> ตาม schema ของ Word — cantSplit ต้องมาก่อนพวกนี้
# ถ้าใส่ผิดลำดับ Word บางรุ่นเปิดไฟล์แล้วแจ้งว่าไฟล์เสีย
_AFTER_CANT_SPLIT = ("w:trHeight", "w:tblHeader", "w:tblCellSpacing", "w:jc", "w:hidden",
                     "w:ins", "w:del", "w:trPrChange")


def _text(paragraph: Paragraph) -> str:
    return fix_thai_pua(paragraph.text).strip()


def _has_drawing(paragraph: Paragraph) -> bool:
    return bool(paragraph._p.xpath("./w:r/w:drawing | ./w:r/w:pict"))


def _starts_with_tick(block) -> bool:
    """ย่อหน้าตัวเลือกที่ขึ้นต้นด้วยช่องติ๊ก — สัญลักษณ์ Wingdings (w:sym) หรือตัวอักษร ☐ ○"""
    if not isinstance(block, Paragraph):
        return False
    for run in block._p.xpath("./w:r"):
        for node in run:
            if node.tag == qn("w:sym"):
                return True
            if node.tag == qn("w:t") and (node.text or "").strip():
                return CHECKBOX_RE.match((node.text or "").lstrip()) is not None
    return False


def _is_blank(block) -> bool:
    return isinstance(block, Paragraph) and not _text(block) and not _has_drawing(block)


def _is_heading(paragraph: Paragraph) -> bool:
    """หัวข้อที่ต้องติดกับเนื้อหาข้างล่าง"""
    text = _text(paragraph)
    if not text or len(text) > HEADING_CHARS:
        return False
    if PART_RE.match(text):
        return True
    if _all_red(paragraph):
        return len(text) <= CAPTION_CHARS
    return _starts_bold(paragraph) or bool(COLON_END_RE.search(text))


def _keep_with_following(blocks: list, index: int) -> None:
    """ผูกย่อหน้าที่ index กับเนื้อหาชิ้นถัดไป รวมบรรทัดว่างที่คั่นอยู่"""
    step = index + 1
    blanks = []
    while step < len(blocks) and _is_blank(blocks[step]) and len(blanks) <= BLANK_GAP:
        blanks.append(blocks[step])
        step += 1
    if step >= len(blocks) or len(blanks) > BLANK_GAP:
        return
    for paragraph in [blocks[index]] + blanks:
        paragraph.paragraph_format.keep_with_next = True


def _short_or_blank(block) -> bool:
    return isinstance(block, Paragraph) and len(_text(block)) <= SIGN_LINE_CHARS and not PART_RE.match(_text(block))


def _keep_signature(blocks: list, index: int) -> None:
    """บรรทัดลงนามกับ (ชื่อ) ตำแหน่ง วันที่ รอบ ๆ ต้องอยู่หน้าเดียวกัน"""
    start = index
    while start - 1 >= 0 and index - (start - 1) <= SIGN_BEFORE and _short_or_blank(blocks[start - 1]):
        start -= 1
    end = index
    while end + 1 < len(blocks) and (end + 1) - index <= SIGN_AFTER and _short_or_blank(blocks[end + 1]):
        end += 1
    # ตัดบรรทัดว่างหัว-ท้ายกลุ่มออก ไม่ต้องลากช่องว่างไปด้วย
    while start < index and _is_blank(blocks[start]):
        start += 1
    while end > index and _is_blank(blocks[end]):
        end -= 1
    for position in range(start, end + 1):
        blocks[position].paragraph_format.keep_together = True
        if position < end:
            blocks[position].paragraph_format.keep_with_next = True


def _cant_split(row) -> None:
    props = row._tr.get_or_add_trPr()
    if props.find(qn("w:cantSplit")) is not None:
        return
    element = OxmlElement("w:cantSplit")
    for tag in _AFTER_CANT_SPLIT:
        later = props.find(qn(tag))
        if later is not None:
            later.addprevious(element)
            return
    props.append(element)


def apply_layout_hints(doc) -> None:
    """ใส่กฎจัดหน้าให้ทั้งเอกสาร เรียกซ้ำได้ ผลเท่าเดิม"""
    blocks = list(iter_block_items(doc))

    for index, block in enumerate(blocks):
        if not isinstance(block, Paragraph) or not _text(block):
            continue
        following = next((b for b in blocks[index + 1:index + 2 + BLANK_GAP] if not _is_blank(b)), None)

        if _is_heading(block):
            _keep_with_following(blocks, index)
        elif following is not None and _starts_with_tick(following) and not _starts_with_tick(block):
            # คำถามที่ตามด้วยตัวเลือกช่องติ๊ก ("6.1 ความสอดคล้อง..." แล้วเป็น ☐ ... ☐ ...)
            # ไม่ใช่ตัวหนา กฎหัวข้อจึงไม่จับ แต่ถ้าแยกหน้าจะเหลือคำถามลอยอยู่ท้ายหน้าเหมือนกัน
            _keep_with_following(blocks, index)
        elif following is not None and len(_text(block)) <= CAPTION_CHARS and (
                isinstance(following, Table) or (isinstance(following, Paragraph) and _has_drawing(following))):
            # คำบรรยายสั้น ๆ เหนือตารางหรือรูป
            _keep_with_following(blocks, index)

        if SIGN_RE.search(_text(block)) and len(_text(block)) <= SIGN_LINE_CHARS:
            _keep_signature(blocks, index)

    for table in doc.element.body.iter(qn("w:tbl")):
        for tr in table.findall(qn("w:tr")):
            if len(tr.findall(".//" + qn("w:p"))) > TALL_ROW_PARAGRAPHS:
                continue
            _cant_split(_Row(tr))


class _Row:
    """ห่อ <w:tr> ให้ใช้กับ _cant_split ได้ทั้งตารางชั้นนอกและตารางซ้อนในช่อง"""

    def __init__(self, tr):
        self._tr = tr
