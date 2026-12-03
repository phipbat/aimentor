"""สร้างหน้ากระดาษเว็บ (.tsx) จากไฟล์ .docx ของ สวพ. โดยอ่านค่าจริงจากไฟล์ทั้งหมด

ทำไมต้องสร้างด้วยสคริปต์ ไม่เขียนมือ
    เอกสารที่เหลือมี 28 ใบ รวมกว่าร้อยหน้า A4 การเขียนมือทุกใบนอกจากช้าแล้ว
    ยังต้องกะความกว้างช่องกรอกเอาเองซึ่งไม่ตรงกับต้นฉบับ
    สคริปต์นี้อ่านค่าจากไฟล์ .docx ตรง ๆ ทุกอย่าง — ขนาดกระดาษ ระยะขอบ
    ขนาดฟอนต์ การจัดย่อหน้า ระยะเยื้อง ความกว้างของจุดไข่ปลา และโครงตาราง
    ผลที่ได้จึงตรงกับต้นฉบับมากกว่าที่กะเอง

ผลลัพธ์เป็นไฟล์ .tsx จริงในโปรเจกต์ แก้ต่อด้วยมือได้ ไม่ได้เรนเดอร์ตอนรัน
"""

import json
import os
import re
import sys
import unicodedata

SP = os.path.join(r'C:\Users\phipb\OneDrive\Desktop\aimentor\backend\venv\Lib', 'site-packages')
sys.path.insert(0, SP)
sys.path.insert(0, r'C:\Users\phipb\OneDrive\Desktop\aimentor\backend')

from lxml import etree

from docx import Document
from docx.table import Table
from docx.text.paragraph import Paragraph
from docx_tools import iter_block_items
from form_fields import (BLANK_RE, CHECKBOX_RE, GAP_RE, detect_form_fields, document_fingerprint,
                         fix_thai_pua)
from textwidth import width_cm

EMU_PER_CM = 360000

# ระยะบรรทัด "เดี่ยว" ของ Word = ความสูงธรรมชาติของฟอนต์ ไม่ใช่ 1.0 เท่าของขนาดตัวอักษร
# ถ้าใช้ 1.0 ตามที่ CSS ให้มา เนื้อหาจะเตี้ยกว่าต้นฉบับราวหนึ่งในสี่ แล้วหน้าจะไม่ตรงกันทั้งใบ
#
# ค่าของ TH SarabunPSK อ่านจากตาราง hhea ของไฟล์ .ttf โดยตรง
# (ascender 844 + descender 457 + lineGap 30) / 1000 = 1.331
# ส่วนรุ่นอื่นไม่มีไฟล์ฟอนต์ในเครื่อง จึงวัดจาก PDF ที่ Word ส่งออกเอง
# ด้วย preview/lineratio.mjs — เอกสารที่ใช้ IT๙ ให้ x1.28 ทุกใบอย่างสม่ำเสมอ
FONT_LINE = {
    'th sarabunpsk': 1.331,
    'th sarabunit๙': 1.28,
    'th sarabunit9': 1.28,
    'th sarabun new': 1.28,
}
SINGLE_LINE = 1.331


def doc_single_line(doc: Document) -> float:
    """ระยะบรรทัดเดี่ยวของเอกสารนี้ ตัดสินจากฟอนต์ที่ใช้มากที่สุด

    ดู w:cs ก่อนเพราะเป็นฟอนต์ของอักษรไทย ซึ่งเป็นตัวกำหนดความสูงบรรทัดจริง
    """
    from collections import Counter
    from docx.oxml.ns import qn

    used = Counter()
    try:
        for node in doc.element.body.iter(qn('w:rFonts')):
            name = node.get(qn('w:cs')) or node.get(qn('w:ascii'))
            if name:
                used[name.strip().lower()] += 1
    except Exception:
        return SINGLE_LINE

    for name, _ in used.most_common():
        if name in FONT_LINE:
            return FONT_LINE[name]
    return SINGLE_LINE

# ที่เก็บรูปที่ดึงออกมาจาก .docx — vite เสิร์ฟโฟลเดอร์ public ที่ path /aimentor/
# คิดจากตำแหน่งไฟล์นี้ (backend/tools/formgen) ไม่ใช้ path ของเครื่อง Windows ตายตัว
# ไม่งั้นรันบนเครื่องอื่นรูปจะไปลงโฟลเดอร์ชื่อ "C:/Users/..." ข้างสคริปต์ หน้าเว็บหารูปไม่เจอ
IMG_ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)),
                                         '..', '..', '..', 'public', 'form-images'))
IMG_WEB = '/aimentor/form-images'


# ---------------------------------------------------------------- ขนาดและระยะ

def cm(value, default=None):
    if value is None:
        return default
    return round(value / EMU_PER_CM, 3)


def pt(value, default=None):
    if value is None:
        return default
    return round(value / 12700, 1)


# ความกว้างของอักขระหนึ่งตัวเทียบกับขนาดฟอนต์ วัดจากฟอนต์ TH SarabunPSK จริง
# ในเบราว์เซอร์ ไม่ใช่ค่าประมาณ (วัดจากสตริง 100 ตัวแล้วหารเฉลี่ย)
#
# ตัวที่สำคัญที่สุดคือ … (U+2026) ซึ่งเป็นจุดไข่ปลาตัวเดียวกว้างเท่าสามจุด
# แบบฟอร์ม สวพ. ใช้ตัวนี้เป็นหลัก ของเดิมไม่รู้จักเลยนับเป็นช่องว่าง 0.25
# ทำให้ความกว้างช่องกรอกออกมาได้แค่ราวครึ่งเดียวของต้นฉบับ
# จุดไข่ปลาที่ยาวพอจะเป็นเส้นให้เขียน (ไม่ใช่จุดสามจุดท้ายประโยค)
# วงเล็บไว้ให้ re.split คืนตัวจุดมาด้วย ไม่งั้นจุดหายไปทั้งชุด
DOT_RUN_RE = re.compile(r'([.…．]{4,})')

CHAR_WIDTH = {'dot': 0.162, 'ellipsis': 0.479, 'underscore': 0.352, 'space': 0.216}
TAB_PT = 36.0          # แท็บมาตรฐานของ Word = 1.27cm
MIN_FIELD_PT = 36.0    # ~1.27cm — อย่าขยายช่องสั้นเกินจริง ไม่งั้นบรรทัดเลื่อน
MIN_DATE_PT = 115.0    # ช่องวันที่ท้ายหัวบันทึกข้อความ ต้องพอเขียน "20 สิงหาคม 2569"
# เพดานความกว้างช่อง เผื่อไว้กันค่าประหลาด — ต้องไม่ต่ำกว่าความกว้างพื้นที่พิมพ์
# ของกระดาษที่กว้างที่สุดที่ใช้ (Letter ขอบ 2.54 = 16.5cm) ไม่งั้นเส้นเต็มบรรทัด
# ของทุกใบจะสั้นกว่าต้นฉบับหนึ่งเซนติเมตรครึ่ง
MAX_FIELD_CM = 20.0
# ระยะขอบในของช่องตารางที่ paper.css ตั้งไว้ (1pt 3pt) แปลงเป็นเซนติเมตร
CELL_PAD_CM = 3 / 28.35

# ตารางที่กว้างถึงสัดส่วนนี้ของพื้นที่พิมพ์ ถือว่าเป็นตารางเนื้อหาที่ตั้งใจให้เต็มหน้า
# จึงยืดให้เต็ม ต่ำกว่านี้คือตารางเล็กที่ใช้จัดวาง (บล็อกลงนาม ฯลฯ) ต้องคงขนาดเดิม
TABLE_FILL_MIN = 0.7


def field_width(placeholder: str, size_pt: float, floor: float = MIN_FIELD_PT,
                trailing: bool = False, room: float = None) -> str:
    """ความกว้างช่องกรอก คิดจากความยาวของจุดไข่ปลา/ช่องว่างจริงในต้นฉบับ

    room คือที่ว่างที่เหลือบนบรรทัดนั้น (เซนติเมตร) ช่องต้องไม่กว้างเกินนี้
    ไม่งั้นมันจะดันตัวเองลงบรรทัดใหม่ ทั้งที่ต้นฉบับอยู่บรรทัดเดียว
    """
    size = size_pt or 16.0
    total = 0.0
    dots = 0
    for ch in placeholder:
        if ch == '\t':
            total += TAB_PT
        elif ch in '._＿…．':
            if ch in '_＿':
                key, weight = 'underscore', 1
            elif ch == '…':
                # จุดไข่ปลาตัวเดียวนี้กินที่เท่าจุดธรรมดาสามตัว ต้องนับเป็นสามด้วย
                # ไม่งั้นเกณฑ์ "ยาวพอให้กรอกจริง" (dots >= 8) จะไม่เข้าเงื่อนไข
                key, weight = 'ellipsis', 3
            else:
                key, weight = 'dot', 1
            total += size * CHAR_WIDTH[key]
            dots += weight
        else:
            total += size * CHAR_WIDTH['space']
    # ขยายขั้นต่ำเฉพาะช่องที่ต้นฉบับยาวพอให้กรอกจริง ไม่ขยายช่องสั้นจนเพี้ยน layout
    if dots >= 8 or (floor >= MIN_DATE_PT and total > 0):
        total = max(total, floor)
    elif total > 0:
        total = max(total, min(floor, total * 1.15))
    value = min(total / 28.35, MAX_FIELD_CM)
    # กว้างเกินพื้นที่พิมพ์ไม่ได้อยู่แล้ว
    content_w = float(_CTX.get('content_w_cm') or 16.0)

    # ใน Word เส้นประคือตัวอักษรที่ตัดข้ามบรรทัดได้ แต่ช่องกรอกบนเว็บเป็น inline-block
    # ที่ตัดไม่ได้ ช่องที่กว้างเกือบเต็มบรรทัดแต่อยู่กลางประโยคจึงดันตัวเองลงบรรทัดใหม่
    # ทิ้งช่องโหว่ไว้ แล้ว justify ก็ยืดช่องโหว่นั้นจนอ่านไม่ออก
    #
    # แต่ช่องที่อยู่ท้ายย่อหน้าไม่มีปัญหานั้น และต้นฉบับตั้งใจให้ลากยาวจนสุดขอบขวา
    # (เทียบกับ PDF ของ สวพ.01 แล้ว เส้น "(ภาษาไทย) ....." ยาวเต็มบรรทัดจริง)
    # ถ้าไปจำกัดด้วยจะสั้นกว่าต้นฉบับอย่างเห็นได้ชัด
    limit = content_w - 0.3 if trailing else content_w * 0.62
    if room is not None:
        # เผื่อไว้ 0.15 ซม. กันการปัดเศษของเบราว์เซอร์ทำให้ตกบรรทัด
        limit = min(limit, room - 0.15)
    value = min(value, max(limit, 1.0))
    return f'{value:.2f}cm'



def field_natural_cm(placeholder: str, size_pt: float) -> float:
    """ความกว้างของจุดไข่ปลาชุดนี้ตามจริง ก่อนถูกบีบให้พอดีบรรทัด (เซนติเมตร)

    ใช้ตัดสินว่าต้นฉบับเว้นที่ไว้กี่บรรทัด ถ้าเกินหนึ่งบรรทัดต้องเป็นช่องหลายบรรทัด
    """
    size = size_pt or 16.0
    total = 0.0
    for ch in placeholder:
        if ch == '\t':
            total += TAB_PT
        elif ch in '._＿…．':
            key = ('underscore' if ch in '_＿' else
                   'ellipsis' if ch == '…' else 'dot')
            total += size * CHAR_WIDTH[key]
        else:
            total += size * CHAR_WIDTH['space']
    return total / 28.35


def split_field_cm(natural: float, room_left: float, room_w: float) -> list:
    """แบ่งความกว้างช่องออกเป็นท่อนละบรรทัด คืนรายการความกว้าง (เซนติเมตร)

    คืนท่อนเดียวถ้าไม่ต้องแบ่ง ท่อนแรกเติมบรรทัดปัจจุบันให้เต็ม ท่อนกลางเต็มบรรทัด
    ท่อนสุดท้ายเป็นเศษที่เหลือ เผื่อขอบไว้เล็กน้อยกันเบราว์เซอร์ปัดเศษแล้วไม่ยอมตัดบรรทัด
    """
    edge = 0.12
    room_left = max(room_left, 1.0)
    if natural <= room_left + 0.5:
        return [min(natural, room_left)]

    parts = [max(room_left - edge, 1.0)]
    left = natural - parts[0]
    line = max(room_w - edge, 2.0)
    # กันไว้ไม่ให้ยาวเกินหนึ่งหน้ากระดาษ เอกสารบางใบเว้นจุดไว้เป็นร้อยตัว
    while left > line and len(parts) < 14:
        parts.append(line)
        left -= line
    if left >= 0.5:
        parts.append(round(left, 2))
    elif left > 0:
        parts[-1] = round(parts[-1] + left, 2)
    return [round(p, 2) for p in parts]


def num(value) -> str:
    """เลขที่อ่านง่าย ตัดศูนย์ท้ายทิ้ง"""
    return f'{round(float(value), 2):g}'


# ---------------------------------------------------------------- อ่านโครงสร้าง

ALIGN = {0: 'left', 1: 'center', 2: 'right', 3: 'justify'}

# ที่ว่างที่กันไว้ให้กล่องข้อความ ใช้ถอดออกตอนที่กล่องไม่ได้อยู่ท้ายหน้า
SPACER_RE = re.compile(r'<span className="gen-tbspace".*?/>')

# ย่อหน้าว่างที่ติดกันได้มากที่สุดในหนึ่งช่วง — เกินนี้ตัดทิ้ง
#
# ต้นฉบับบางใบเว้นไว้เป็นสิบย่อหน้า (สวพ.02 หน้าพิจารณากลั่นกรอง เว้น 10 ย่อหน้า
# = 6.6 ซม. ก่อนหัวเรื่อง) Word แสดงตามนั้นจริง แต่บนจอกลายเป็นกระดาษเปล่าครึ่งหน้า
# นี่คือจุดเดียวที่ตั้งใจให้ต่างจากต้นฉบับ ตั้งเป็น 0 ถ้าอยากได้เหมือน Word เป๊ะ
BLANK_RUN = 4

# บริบทเอกสารตอน gen — ขนาดตัวอักษรหลัก / ระยะบรรทัดตั้งต้นจาก docDefaults
_CTX = {
    'body_pt': 16.0,
    'line_mult': 1.0,
    'space_after_pt': 0.0,
    'content_w_cm': 16.0,
}


def _apply_size(node, out: dict) -> None:
    """อ่านขนาดตัวอักษรจาก w:rPr หนึ่งตัว — ใช้ w:szCs ก่อนเพราะเอกสารเป็นภาษาไทย

    Word เก็บขนาดไว้สองค่า w:sz ใช้กับอักษรละติน ส่วน w:szCs ใช้กับอักษร
    complex script ซึ่งรวมภาษาไทย เอกสารของ สวพ. ตั้งสองค่านี้ไม่เท่ากันบ่อย
    """
    from docx.oxml.ns import qn
    if node is None:
        return
    for tag in ('w:szCs', 'w:sz'):
        el = node.find(qn(tag))
        if el is not None:
            out['body_pt'] = int(el.get(qn('w:val'))) / 2
            return


def _apply_spacing(node, out: dict) -> None:
    """อ่าน w:spacing หนึ่งตัวลงในค่าตั้งต้น (ตัวที่มาทีหลังทับตัวก่อนหน้า)"""
    from docx.oxml.ns import qn
    if node is None:
        return
    after = node.get(qn('w:after'))
    if after is not None:
        out['space_after_pt'] = int(after) / 20  # twips → pt
    line = node.get(qn('w:line'))
    rule = node.get(qn('w:lineRule'))
    if line is not None and (rule is None or rule == 'auto'):
        out['line_mult'] = round(int(line) / 240.0, 3)


def read_doc_defaults(doc: Document) -> dict:
    """ค่าตั้งต้นของเอกสาร — ขนาดตัว / ระยะบรรทัด / ระยะเว้นท้ายย่อหน้า

    ลำดับที่ Word ใช้คือ docDefaults ก่อน แล้วสไตล์ Normal ทับ
    ไฟล์ของ สวพ. เขียน docDefaults ไว้ after=8pt line=1.08 แต่สไตล์ Normal
    สั่ง after=0 line=single ทับไว้อีกที ถ้าอ่านแค่ docDefaults ทุกย่อหน้า
    จะได้ระยะเว้นเกินมา 8pt สะสมทั้งหน้าแล้วเลื่อนไปเกือบ 10 ซม.
    """
    from docx.oxml.ns import qn
    out = {'body_pt': 16.0, 'line_mult': 1.0, 'space_after_pt': 0.0}
    try:
        root = doc.styles.element
        df = root.find(qn('w:docDefaults'))
        if df is not None:
            rPr = df.find(qn('w:rPrDefault'))
            if rPr is not None:
                _apply_size(rPr.find(qn('w:rPr')), out)
            pPr = df.find(qn('w:pPrDefault'))
            if pPr is not None:
                p = pPr.find(qn('w:pPr'))
                if p is not None:
                    _apply_spacing(p.find(qn('w:spacing')), out)

        # สไตล์ Normal คือค่าตั้งต้นของย่อหน้าที่ไม่ได้ระบุสไตล์ ทับ docDefaults
        for style in root.findall(qn('w:style')):
            name = style.find(qn('w:name'))
            is_default = style.get(qn('w:default')) in ('1', 'true')
            if not (is_default and style.get(qn('w:type')) == 'paragraph'):
                if name is None or name.get(qn('w:val')) != 'Normal':
                    continue
            pPr = style.find(qn('w:pPr'))
            if pPr is not None:
                _apply_spacing(pPr.find(qn('w:spacing')), out)
            _apply_size(style.find(qn('w:rPr')), out)
            break
    except Exception:
        pass
    return out


def body_font_pt(doc: Document) -> float:
    """ขนาดตัวอักษรที่ใช้บ่อยสุดในเอกสาร (มัก 16pt) — ใช้เป็นค่าตั้งต้นหน้ากระดาษ"""
    from collections import Counter
    counts = Counter()
    for par in doc.paragraphs:
        for run in par.runs:
            if not (run.text or '').strip():
                continue
            if run.font.size is not None:
                counts[round(run.font.size.pt, 1)] += 1
    if counts:
        return counts.most_common(1)[0][0]
    return float(_CTX.get('body_pt') or 16.0)


def style_chain(par: Paragraph):
    """สไตล์ย่อหน้า → ฐาน → ฐานของฐาน (List Paragraph สืบทอด Normal เป็นต้น)"""
    chain = []
    style = par.style
    seen = set()
    while style is not None and id(style) not in seen:
        seen.add(id(style))
        chain.append(style)
        try:
            style = style.base_style
        except Exception:
            break
    return chain


def eff_pf(par: Paragraph, attr: str):
    """ค่าจัดย่อหน้าที่ Word ใช้จริง — ตรงย่อหน้าก่อน แล้วค่อยไล่สไตล์"""
    value = getattr(par.paragraph_format, attr, None)
    if value is not None:
        return value
    for style in style_chain(par):
        try:
            value = getattr(style.paragraph_format, attr, None)
        except Exception:
            value = None
        if value is not None:
            return value
    return None


def eff_alignment(par: Paragraph):
    align = par.alignment
    if align is not None:
        return align
    for style in style_chain(par):
        try:
            align = style.paragraph_format.alignment
        except Exception:
            align = None
        if align is not None:
            return align
    return None


def xml_line_height(par: Paragraph):
    """ระยะบรรทัดจาก w:spacing ใน XML โดยตรง (แม่นกว่า API ของ python-docx)"""
    from docx.oxml.ns import qn
    try:
        pPr = par._p.pPr
        if pPr is None:
            return None
        sp = pPr.find(qn('w:spacing'))
        if sp is None:
            return None
        line = sp.get(qn('w:line'))
        if line is None:
            return None
        rule = sp.get(qn('w:lineRule')) or 'auto'
        line_i = int(line)
        if rule == 'auto':
            # 240 = single, 360 = 1.5, 480 = double
            # ตัวคูณของ Word อิงความสูงธรรมชาติของฟอนต์ ต้องแปลงเป็นหน่วยของ CSS ก่อน
            mult = line_i / 240.0
            return num(mult * float(_CTX.get('single_line') or SINGLE_LINE))
        # exact / atLeast — ค่าเป็น twips (1/20 pt)
        return f'{num(line_i / 20)}pt'
    except Exception:
        return None


def xml_space_after_pt(par: Paragraph):
    """space after จาก XML — แยก 0 ชัดเจนกับ 'ไม่มีค่า'"""
    from docx.oxml.ns import qn
    try:
        pPr = par._p.pPr
        if pPr is None:
            return None
        sp = pPr.find(qn('w:spacing'))
        if sp is None or sp.get(qn('w:after')) is None:
            return None
        return int(sp.get(qn('w:after'))) / 20
    except Exception:
        return None


def xml_space_before_pt(par: Paragraph):
    from docx.oxml.ns import qn
    try:
        pPr = par._p.pPr
        if pPr is None:
            return None
        sp = pPr.find(qn('w:spacing'))
        if sp is None or sp.get(qn('w:before')) is None:
            return None
        return int(sp.get(qn('w:before'))) / 20
    except Exception:
        return None


def paragraph_tab_stops(par: Paragraph) -> list:
    """ตำแหน่งแท็บที่ย่อหน้านี้ตั้งไว้เอง (เซนติเมตร เรียงจากน้อยไปมาก)

    ไม่รวมแท็บชนิด clear ซึ่งเป็นการยกเลิกตำแหน่งที่สืบทอดมา
    """
    out = []
    pPr = par._p.find(_w('pPr'))
    tabs = pPr.find(_w('tabs')) if pPr is not None else None
    if tabs is None:
        return out
    for node in tabs.findall(_w('tab')):
        if node.get(_w('val')) == 'clear':
            continue
        try:
            out.append(round(int(node.get(_w('pos'))) / 567.0, 3))
        except (TypeError, ValueError):
            continue
    return sorted(set(out))


def default_tab_cm(doc) -> float:
    """ระยะแท็บมาตรฐานของเอกสาร (w:defaultTabStop) — ไม่ได้ตั้งไว้ใช้ 1.27 ซม."""
    cached = _CTX.get('default_tab')
    if cached is not None:
        return cached
    value = 1.27
    try:
        settings = doc.settings.element
        node = settings.find(_w('defaultTabStop'))
        if node is not None:
            value = round(int(node.get(_w('val'))) / 567.0, 3) or 1.27
    except Exception:
        pass
    _CTX['default_tab'] = value
    return value


def para_style(par: Paragraph, look):
    """สไตล์ของย่อหน้า รวมค่าที่สืบทอดจากสไตล์ Word (เยื้อง List Paragraph ฯลฯ)"""
    style = {}

    align = eff_alignment(par)
    if align is not None:
        name = ALIGN.get(int(align))
        # THAI_JUSTIFY (7) กับ JUSTIFY ให้ผลเดียวกันบนเว็บ
        if name is None and int(align) in (4, 5, 6, 7, 8, 9):
            name = 'justify'
        if name and name != 'left':
            style['textAlign'] = name

    first_len = eff_pf(par, 'first_line_indent')
    left_len = eff_pf(par, 'left_indent')
    right_len = eff_pf(par, 'right_indent')
    first = cm(first_len.emu if first_len is not None else None)
    left = cm(left_len.emu if left_len is not None else None)
    right = cm(right_len.emu if right_len is not None else None)
    if first:
        style['textIndent'] = f'{num(first)}cm'
    # ระยะเยื้องติดลบคือการล้ำออกนอกขอบ padding ติดลบใช้ไม่ได้ ต้องเป็น margin
    if left:
        style['marginLeft' if left < 0 else 'paddingLeft'] = f'{num(left)}cm'
    if right:
        style['marginRight' if right < 0 else 'paddingRight'] = f'{num(right)}cm'

    shading = para_fill_color(par)
    if shading:
        style['background'] = shading
        # ระยะเยื้องติดลบทำด้วย margin ติดลบ ซึ่งดันแถบสีล้นออกนอกช่องตาราง
        # Word ตัดสีที่ขอบช่องเสมอ ในช่องตารางจึงต้องทิ้งระยะเยื้องติดลบไป
        if para_in_table(par):
            for key in ('marginLeft', 'marginRight'):
                if style_cm(style.get(key)) < 0:
                    style.pop(key, None)

    before = xml_space_before_pt(par)
    if before is None:
        before_len = par.paragraph_format.space_before
        before = pt(before_len.emu if before_len is not None else None)
    after = xml_space_after_pt(par)
    if after is None:
        after_len = par.paragraph_format.space_after
        if after_len is not None:
            after = pt(after_len.emu)
        elif not para_in_table(par):
            # docDefaults เฉพาะย่อหน้านอกตาราง — ในตารางจะพองช่องเละ
            after = float(_CTX.get('space_after_pt') or 0)
        else:
            after = 0
    if before:
        style['marginTop'] = f'{num(before)}pt'
    if after:
        style['marginBottom'] = f'{num(after)}pt'

    # ระยะบรรทัด — อ่านจาก XML ก่อน ตรงกับ Word เป๊ะ (240=single)
    single = float(_CTX.get('single_line') or SINGLE_LINE)
    lh = xml_line_height(par)
    if lh is None:
        # ในตาราง / ไม่มีค่า — ใช้ single ไม่ดึง Multiple 1.08 ของ Normal
        if para_in_table(par):
            lh = num(single)
        else:
            line = par.paragraph_format.line_spacing
            rule = par.paragraph_format.line_spacing_rule
            if line is not None:
                try:
                    rule_i = int(rule) if rule is not None else None
                except Exception:
                    rule_i = None
                if rule_i == 1:
                    lh = num(1.5 * single)
                elif rule_i == 5:
                    lh = num(float(line) * single)
                elif rule_i in (2, 3, 4):
                    # exact / atLeast เป็นค่าพอยต์ตายตัว ไม่ใช่ตัวคูณ ใช้ตามนั้นได้เลย
                    try:
                        lh = f'{num(line.pt)}pt'
                    except Exception:
                        lh = num(float(line) * single)
                else:
                    lh = num(single)
            else:
                mult = float(_CTX.get('line_mult') or 1)
                lh = num(mult * single)
    if lh:
        style['lineHeight'] = lh

    style.update(look_style(look))
    return style


THAI_RANGE = ('฀', '๿')


def is_thai(text: str) -> bool:
    return any(THAI_RANGE[0] <= ch <= THAI_RANGE[1] for ch in text or '')


def inherited_complex_pt(par) -> float | None:
    """ขนาดอักษร complex script (w:szCs) ที่ย่อหน้านี้สืบทอดมาจากสไตล์

    ข้อความไทยที่ run ไม่ได้ตั้ง w:szCs เอง Word จะไล่หาจากสไตล์แล้วค่อยถึง docDefaults
    ไม่ได้ตกไปใช้ w:sz (ซึ่งเป็นขนาดของอักษรละติน) — กล่องลงนามของ สวพ.02 ตั้ง
    w:sz=36 (18pt) พร้อม <w:cs/> แต่ Word แสดงที่ 14pt ตามสไตล์ตั้งต้น (szCs=28)
    ถ้าอ่าน w:sz หัวกล่องสองใบที่ควรเท่ากันจะออกมาใหญ่ไม่เท่ากัน
    """
    from docx.oxml.ns import qn
    for style in style_chain(par):
        element = getattr(style, 'element', None)
        if element is None:
            continue
        props = element.find(qn('w:rPr'))
        node = props.find(qn('w:szCs')) if props is not None else None
        if node is not None and node.get(qn('w:val')):
            return round(int(node.get(qn('w:val'))) / 2, 1)

    doc = _CTX.get('doc')
    try:
        defaults = doc.styles.element.find(qn('w:docDefaults'))
        props = defaults.find(qn('w:rPrDefault')).find(qn('w:rPr'))
        node = props.find(qn('w:szCs'))
        if node is not None and node.get(qn('w:val')):
            return round(int(node.get(qn('w:val'))) / 2, 1)
    except Exception:
        pass
    return None


def run_font_size_pt(run, par) -> float | None:
    """ขนาดตัวอักษรของ run — อ่านจาก XML เท่านั้น

    ห้ามใช้ run.font.size ของ python-docx เพราะมันสืบทอด Normal 11pt
    มาทั้งที่ต้นฉบับไม่ได้ตั้งขนาด ทำให้ตัวเลขในตารางกลายเป็น 11pt แทน 16pt

    Word เก็บขนาดไว้สองค่า: w:sz ใช้กับอักษรละติน ส่วน w:szCs ใช้กับอักษร
    "complex script" ซึ่งรวมภาษาไทย เอกสารของ สวพ. ตั้งสองค่านี้ไม่เท่ากันบ่อย
    (เช่น sz 20pt / szCs 14pt) ถ้าเลือกค่ามากสุดแบบเดิม ข้อความไทยจะใหญ่เกินจริง
    หนึ่งในสาม แล้วดันหน้ายาวเกินกระดาษไปเกือบสิบเซนติเมตร
    """
    from docx.oxml.ns import qn
    try:
        rPr = run._r.rPr
        if rPr is not None:
            latin = rPr.find(qn('w:sz'))
            complex_ = rPr.find(qn('w:szCs'))
            # <w:cs/> คือ run ที่ Word ถือว่าเป็น complex script (ข้อความไทยติดป้ายนี้ไว้)
            as_complex = is_thai(run.text) or rPr.find(qn('w:cs')) is not None
            if as_complex:
                if complex_ is not None:
                    return round(int(complex_.get(qn('w:val'))) / 2, 1)
                # ไม่ได้ตั้งเอง ต้องสืบทอด szCs จากสไตล์ ไม่ใช่ตกไปใช้ w:sz ของอักษรละติน
                inherited = inherited_complex_pt(par)
                if inherited is not None:
                    return inherited
            pick = latin if latin is not None else complex_
            if pick is not None:
                return round(int(pick.get(qn('w:val'))) / 2, 1)
    except Exception:
        pass
    # ไม่ได้ระบุขนาดเอง ให้สืบทอดจากสไตล์ตามลำดับที่ Word ใช้ — รวมสไตล์ Normal ด้วย
    # (เดิมข้าม Normal แล้วไปใช้ "ขนาดที่พบบ่อยที่สุดในเอกสาร" ซึ่งไม่ใช่กติกาของ Word
    #  ใน สวพ.13 ทำให้ข้อความ 16pt กลายเป็น 20pt แล้วหน้ายาวเกินไป 9 ซม.)
    for style in style_chain(par):
        if style.font.size is not None:
            return round(style.font.size.pt, 1)
    return float(_CTX.get('normal_pt') or _CTX.get('body_pt') or 16.0)


def para_in_table(par: Paragraph) -> bool:
    el = par._p.getparent()
    while el is not None:
        tag = el.tag if isinstance(el.tag, str) else ''
        if tag.endswith('}tc'):
            return True
        el = el.getparent()
    return False


def run_color(run, par):
    """สีตัวอักษรของ run ถ้าไม่ได้กำหนดไว้เองจะไล่หาจาก style ที่สืบทอดมา

    ในแบบฟอร์ม สวพ.01 มีข้อความสีแดง 175 run (คำกำกับอย่าง "กำหนดไม่เกิน 5 คำ")
    ถ้าไม่อ่านสีมาด้วย ข้อความเตือนพวกนี้จะกลายเป็นสีดำเหมือนเนื้อความปกติ
    """
    def rgb_of(font):
        color = font.color
        if color is None:
            return None
        try:
            value = color.rgb
        except (AttributeError, ValueError):
            return None
        return str(value) if value else None

    value = rgb_of(run.font)
    if value is None:
        for style in style_chain(par):
            value = rgb_of(style.font)
            if value:
                break
    if not value:
        return None
    value = value.upper()
    # ดำสนิทคือค่าปกติอยู่แล้ว ไม่ต้องเขียน inline style ให้ไฟล์ใหญ่ขึ้นเปล่า ๆ
    return None if value in ('000000', 'AUTO') else '#' + value.lower()


def run_look(run, par):
    """หน้าตาของ run หนึ่งตัว — ขนาด หนา เอียง ขีดเส้นใต้ สี"""
    size = run_font_size_pt(run, par)
    bold = run.bold
    if bold is None:
        for style in style_chain(par):
            if style.font.bold is not None:
                bold = style.font.bold
                break
    italic = run.italic
    if italic is None:
        for style in style_chain(par):
            if style.font.italic is not None:
                italic = style.font.italic
                break
    underline = run.underline
    return (size, bool(bold), bool(italic), bool(underline), run_color(run, par))


def look_style(look) -> dict:
    size, bold, italic, underline, color = look
    style = {}
    if size:
        style['fontSize'] = f'{num(size)}pt'
    if bold:
        style['fontWeight'] = 700
    if italic:
        style['fontStyle'] = 'italic'
    if underline:
        style['textDecoration'] = 'underline'
    if color:
        style['color'] = color
    return style


def run_map(par: Paragraph):
    """ช่วงตัวอักษรของแต่ละ run กับหน้าตาของมัน และหน้าตาที่ใช้มากที่สุด

    ต้องดูเป็น run ไม่ใช่ทั้งย่อหน้า เพราะแบบฟอร์มราชการชอบพิมพ์หัวข้อตัวหนา
    แล้วต่อด้วยเนื้อความตัวธรรมดาในย่อหน้าเดียวกัน ถ้าเอาแค่ค่าของย่อหน้า
    ตัวหนาจะหายไปทั้งหมด
    """
    spans, position, weight = [], 0, {}
    for run in par.runs:
        length = len(run.text)
        if not length:
            continue
        look = run_look(run, par)
        spans.append((position, position + length, look))
        weight[look] = weight.get(look, 0) + len(run.text.strip())
        position += length

    if not weight:
        # ย่อหน้าว่างยังกินความสูงหนึ่งบรรทัด ซึ่งคิดจากขนาดของเครื่องหมายจบย่อหน้า
        return spans, (mark_font_size_pt(par), False, False, False, None)
    dominant = max(weight.items(), key=lambda kv: (kv[1], kv[0][0] or 0))[0]
    return spans, dominant


def mark_font_size_pt(par: Paragraph):
    """ขนาดตัวอักษรของเครื่องหมายจบย่อหน้า (w:pPr/w:rPr/w:sz) — ใช้กับย่อหน้าว่าง

    ไม่มีค่าก็ไล่ขึ้นไปตามสายสไตล์ ถ้ายังไม่เจอค่อยคืน None ให้ไปใช้ค่าของหน้า
    """
    from docx.oxml.ns import qn
    try:
        pPr = par._p.pPr
        if pPr is not None:
            rPr = pPr.find(qn('w:rPr'))
            if rPr is not None:
                for tag in ('w:szCs', 'w:sz'):
                    node = rPr.find(qn(tag))
                    if node is not None:
                        return int(node.get(qn('w:val'))) / 2
    except Exception:
        pass
    try:
        for style in style_chain(par):
            if style.font.size is not None:
                return style.font.size.pt
    except Exception:
        pass
    return None


def look_at(spans, index, fallback):
    for start, end, look in spans:
        if start <= index < end:
            return look
    return fallback


# ---------------------------------------------------------------- แปลงเป็น JSX

ESCAPES = {'\\': '\\\\', "'": "\\'", '\n': '\\n', '\r': ''}


def js_string(text: str) -> str:
    out = []
    for ch in text:
        if ch in ESCAPES:
            out.append(ESCAPES[ch])
        elif ch == '\t':
            out.append('\\t')
        elif unicodedata.category(ch) == 'Co':
            # อักขระ Private Use Area ของฟอนต์ Wingdings แสดงบนเว็บไม่ได้
            out.append('\\u2610')
        else:
            out.append(ch)
    return "'" + ''.join(out) + "'"


def style_literal(style: dict) -> str:
    if not style:
        return ''
    parts = []
    for key, value in style.items():
        parts.append(f'{key}: {value!r}' if isinstance(value, str) else f'{key}: {value}')
    return '{{ ' + ', '.join(parts) + ' }}'


def is_standalone_mark(text: str, start: int, end: int) -> bool:
    """ติ๊กที่อยู่กลางคำไทย/ตัวอักษรต้องไม่กลายเป็นช่องกด
    ไม่งั้นคำว่า "ประจำปีงบประมาณ" จะถูกหั่นเป็น "ประจำป" + ช่องติ๊ก + "งบประมาณ"
    """
    before = text[start - 1] if start > 0 else ' '
    after = text[end] if end < len(text) else ' '

    def wordy(ch: str) -> bool:
        if ch.isalnum():
            return True
        # อักษรไทย + สระ/วรรณยุกต์
        return '\u0e00' <= ch <= '\u0e7f'

    return not (wordy(before) and wordy(after))


# ------------------------------------------------------- เลขข้อและบุลเล็ตของ Word
#
# python-docx ไม่ใส่เลขข้อกับบุลเล็ตมาใน paragraph.text เพราะ Word ไม่ได้เก็บไว้
# ในตัวย่อหน้า แต่เก็บเป็นกฎอยู่ใน numbering.xml แล้วค่อยเรนเดอร์ตอนเปิดไฟล์
#
# ถ้าไม่อ่านส่วนนี้ หัวข้อ "1. ประเภททุนวิจัย" จะเหลือแค่ "ประเภททุนวิจัย"
# และช่องติ๊กหน้าตัวเลือกจะหายทั้งหมด — ในฟอร์ม สวพ.01 ใบเดียวหายไป 46 จุด

W_NS = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'


def _w(tag: str) -> str:
    return '{%s}%s' % (W_NS, tag)


# บุลเล็ตของ Word เก็บเป็นอักขระในฟอนต์สัญลักษณ์ (Wingdings/Symbol) ซึ่งอยู่ในช่วง
# Private Use Area อ่านตรง ๆ จะได้กล่องว่าง ต้องแปลงเป็นตัวอักษร Unicode ที่หน้าตาตรงกัน
# ทรงของช่องติ๊กตามต้นฉบับ วงกลมกับสี่เหลี่ยมใช้คนละความหมายในแบบฟอร์มราชการ
ROUND_TICKS = '\u25cb\u2b55\u25cf\u2b58'


SYMBOL_BULLETS = {
    '\uf0a7': '\u25aa', '\uf0b7': '\u2022', '\uf0a8': '\u2751',
    '\uf06f': '\u25a1', '\uf0fc': '\u2714', '\uf0fe': '\u2611',
    '\uf0a1': '\u25cf', '\uf09f': '\u25cb', '\uf0d8': '\u27a4',
    '\uf0e0': '\u2192', '\uf076': '\u2756', '\uf075': '\u2666',
    '\uf02d': '\u2013', '\uf0b2': '\u2612', '\uf0a4': '\u25a0',
}

# ช่องที่ผู้ใช้ต้องกาเอง ต่างจากบุลเล็ตประดับอย่างจุดกลมที่เป็นแค่จุดนำสายตา
TICKABLE_BULLETS = '\u25a1\u2751\u2610\u25cb\u2b58\u2b55\u25cf\u2714\u2611\u2612'

THAI_DIGITS = '\u0e50\u0e51\u0e52\u0e53\u0e54\u0e55\u0e56\u0e57\u0e58\u0e59'


def _roman(value: int) -> str:
    table = ((1000, 'm'), (900, 'cm'), (500, 'd'), (400, 'cd'), (100, 'c'), (90, 'xc'),
             (50, 'l'), (40, 'xl'), (10, 'x'), (9, 'ix'), (5, 'v'), (4, 'iv'), (1, 'i'))
    out = ''
    for weight, sign in table:
        while value >= weight:
            out += sign
            value -= weight
    return out


def format_counter(value: int, fmt: str) -> str:
    """แปลงตัวเลขลำดับตามรูปแบบที่ Word กำหนดไว้ในแต่ละระดับ"""
    if value < 1:
        value = 1
    if fmt == 'decimalZero':
        return '%02d' % value
    if fmt in ('upperLetter', 'lowerLetter'):
        letters = ''
        n = value
        while n > 0:
            n, rem = divmod(n - 1, 26)
            letters = chr(ord('A') + rem) + letters
        return letters if fmt == 'upperLetter' else letters.lower()
    if fmt in ('upperRoman', 'lowerRoman'):
        roman = _roman(value)
        return roman.upper() if fmt == 'upperRoman' else roman
    if fmt == 'thaiNumbers':
        return ''.join(THAI_DIGITS[int(d)] for d in str(value))
    if fmt == 'thaiLetters':
        base = '\u0e01\u0e02\u0e04\u0e07\u0e08\u0e09\u0e0a\u0e0b\u0e0c\u0e0d'
        return base[(value - 1) % len(base)]
    return str(value)


def read_numbering(doc) -> dict:
    """กฎการนับเลขทุกชุดในเอกสาร คืน {numId: {ilvl: {...}}}"""
    try:
        part = doc.part.numbering_part
    except (KeyError, AttributeError, ValueError, NotImplementedError):
        # เอกสารที่ไม่มีรายการลำดับเลย python-docx จะพยายามสร้าง part ใหม่แล้วโยน
        # NotImplementedError ออกมา ไม่ใช่ความผิดพลาด แค่แปลว่าไม่มีอะไรให้อ่าน
        return {}

    root = part.element
    abstracts = {}
    for abstract in root.findall(_w('abstractNum')):
        levels = {}
        for lvl in abstract.findall(_w('lvl')):
            ilvl = int(lvl.get(_w('ilvl')) or 0)
            fmt = lvl.find(_w('numFmt'))
            text = lvl.find(_w('lvlText'))
            start = lvl.find(_w('start'))
            # ระยะเยื้องของระดับนี้ Word วางเลขข้อไว้ที่ (left - hanging)
            # แล้วให้ข้อความเริ่มที่ left พอดี ไม่ได้ใช้แท็บมาตรฐาน
            ind = lvl.find(_w('pPr'))
            ind = ind.find(_w('ind')) if ind is not None else None
            hanging = 0
            if ind is not None:
                try:
                    hanging = int(ind.get(_w('hanging')) or 0)
                except (TypeError, ValueError):
                    hanging = 0
            levels[ilvl] = {
                'fmt': (fmt.get(_w('val')) if fmt is not None else 'decimal') or 'decimal',
                'text': (text.get(_w('val')) if text is not None else '') or '',
                'start': int(start.get(_w('val'))) if start is not None else 1,
                # twips -> cm (1 นิ้ว = 1440 twips = 2.54cm)
                'hanging_cm': round(hanging / 1440 * 2.54, 3),
            }
        abstracts[abstract.get(_w('abstractNumId'))] = levels

    numbering = {}
    for num in root.findall(_w('num')):
        ref = num.find(_w('abstractNumId'))
        if ref is None:
            continue
        levels = dict(abstracts.get(ref.get(_w('val')), {}))
        # lvlOverride ให้บางชุดเริ่มนับใหม่หรือเปลี่ยนรูปแบบเฉพาะตัว
        for override in num.findall(_w('lvlOverride')):
            ilvl = int(override.get(_w('ilvl')) or 0)
            lvl = override.find(_w('lvl'))
            start = override.find(_w('startOverride'))
            if lvl is not None:
                fmt = lvl.find(_w('numFmt'))
                text = lvl.find(_w('lvlText'))
                merged = dict(levels.get(ilvl, {'fmt': 'decimal', 'text': '', 'start': 1}))
                if fmt is not None:
                    merged['fmt'] = fmt.get(_w('val')) or merged['fmt']
                if text is not None:
                    merged['text'] = text.get(_w('val')) or merged['text']
                levels[ilvl] = merged
            if start is not None and ilvl in levels:
                levels[ilvl] = dict(levels[ilvl], start=int(start.get(_w('val')) or 1))
        numbering[num.get(_w('numId'))] = levels
    return numbering


def paragraph_numbering(par):
    """(numId, ilvl) ของย่อหน้านี้ หรือ None ถ้าไม่ได้อยู่ในรายการลำดับ"""
    pr = par._p.find(_w('pPr'))
    if pr is None:
        return None
    numPr = pr.find(_w('numPr'))
    if numPr is None:
        return None
    num = numPr.find(_w('numId'))
    if num is None or (num.get(_w('val')) or '0') == '0':
        return None
    ilvl = numPr.find(_w('ilvl'))
    return num.get(_w('val')), (int(ilvl.get(_w('val')) or 0) if ilvl is not None else 0)


def list_marker(par):
    """ข้อความนำหน้าย่อหน้าที่ Word เรนเดอร์ให้ เช่น 1. หรือ สี่เหลี่ยมช่องติ๊ก

    นับต่อเนื่องทั้งเอกสารผ่าน _CTX['num_counters'] และรีเซ็ตระดับที่ลึกกว่า
    ทุกครั้งที่ระดับบนขยับ ตามพฤติกรรมจริงของ Word
    """
    found = paragraph_numbering(par)
    if not found:
        return '', 0

    num_id, ilvl = found
    levels = _CTX.get('numbering', {}).get(num_id)
    if not levels or ilvl not in levels:
        return '', 0

    level = levels[ilvl]
    counters = _CTX.setdefault('num_counters', {})

    width = level.get('hanging_cm') or 0

    if level['fmt'] == 'bullet':
        raw = level['text'] or '\u2022'
        return ''.join(SYMBOL_BULLETS.get(ch, ch) for ch in raw), width

    key = (num_id, ilvl)
    counters[key] = counters.get(key, level['start'] - 1) + 1
    # ระดับที่ลึกกว่าต้องเริ่มนับใหม่เมื่อระดับบนขยับ
    for other in list(counters):
        if other[0] == num_id and other[1] > ilvl:
            counters.pop(other)

    marker = level['text'] or ('%' + str(ilvl + 1) + '.')
    for depth in range(9):
        token = '%' + str(depth + 1)
        if token not in marker:
            continue
        if depth == ilvl:
            value = counters[key]
        else:
            value = counters.get((num_id, depth), levels.get(depth, {}).get('start', 1))
        fmt = levels.get(depth, level)['fmt']
        marker = marker.replace(token, format_counter(value, fmt))
    return marker, width


# ------------------------------------------------- สัญลักษณ์ที่แทรกด้วย Insert Symbol
#
# ช่องติ๊กในแบบฟอร์มส่วนใหญ่ไม่ใช่ตัวอักษรธรรมดา แต่เป็น <w:sym> ที่อ้างฟอนต์
# Wingdings พร้อมรหัสอักขระ ซึ่ง paragraph.text ของ python-docx ข้ามทิ้งทั้งหมด
# ในฟอร์ม สวพ.01 มี 16 ตัว หายไปหมดโดยไม่มีอะไรเตือน

def sym_to_char(font: str, code: str) -> str:
    """แปลงรหัสอักขระของฟอนต์สัญลักษณ์เป็นตัวอักษร Unicode ที่หน้าตาตรงกัน"""
    try:
        point = int(code, 16)
    except (TypeError, ValueError):
        return ''
    # Word เขียนรหัสไว้ในช่วง Private Use (F0xx) เทียบเท่ากับ 0x20-0xFF ของฟอนต์นั้น
    low = point - 0xF000 if point >= 0xF000 else point
    name = (font or '').strip().lower()

    if name == 'wingdings 2':
        # เทียบกับ PDF ที่ export จาก Word จริงแล้วทีละตัว
        return {
            0x2A: '\u2610',  # ช่องติ๊กสี่เหลี่ยม
            0x2B: '\u2611', 0x2C: '\u2612',
            0x33: '\u25a1',
            0x50: '\u25cf',
            0x99: '\u25cb',  # วงกลมโปร่ง — ข้อ "ลักษณะโครงการวิจัย" ใช้ตัวนี้
            0x9F: '\u25cb',
            0xA3: '\u2610',  # ช่องติ๊กอีกแบบ — ข้อ "มีการใช้สัตว์ทดลอง"
        }.get(low, '\u2610')
    if name == 'wingdings':
        return {
            0x6F: '\u25a1', 0xA8: '\u2751', 0xFC: '\u2714', 0xFE: '\u2611',
            0xA7: '\u25aa', 0xB7: '\u2022',
            0xA1: '\u2b55',  # วงกลมเส้นหนา — ข้อ "โครงการยื่นเสนอขอรับทุน"
        }.get(low, '\u25a1')
    if name.startswith('symbol'):
        return {0xB7: '\u2022', 0xD8: '\u00d7', 0xB0: '\u00b0'}.get(low, '')
    # ฟอนต์อื่นที่ไม่รู้จัก ถือว่าเป็นช่องติ๊กไว้ก่อน ดีกว่าหายไปเฉย ๆ
    return '\u25a1'


def paragraph_symbols(par):
    """ตำแหน่งและตัวอักษรของทุก <w:sym> ในย่อหน้า

    ตำแหน่งนับเป็นจำนวนตัวอักษรของ <w:t> ที่มาก่อนหน้า จึงตรงกับ index
    ใน par.text พอดี ทำให้เอาไปแทรกร่วมกับช่องกรอกได้โดยไม่ทำให้ offset เพี้ยน
    """
    out, position = [], 0
    for run in par._p.findall(_w('r')):
        for node in run:
            if node.tag == _w('t'):
                position += len(node.text or '')
            elif node.tag == _w('sym'):
                char = sym_to_char(node.get(_w('font')), node.get(_w('char')))
                if char:
                    out.append((position, char))
            elif node.tag == _w('tab'):
                position += 1
            elif node.tag in (_w('br'), _w('cr')):
                position += 1
    return out


# ------------------------------------------------------------------ รูปในเอกสาร
#
# ตราครุฑ ตราหน่วยงาน และลายเซ็น ฝังมาในไฟล์ .docx ที่ word/media/
# ถ้าไม่ดึงออกมา หัวบันทึกข้อความจะไม่มีตราครุฑ ซึ่งเป็นส่วนที่ขาดไม่ได้ของหนังสือราชการ
#
# รูปพวกนี้ส่วนใหญ่เป็นแบบลอย (wp:anchor) ใน Word แต่บนเว็บวางแทรกในบรรทัด
# ตำแหน่งที่ได้จึงใกล้เคียง ไม่เป๊ะ 100% — ยอมได้เพราะดีกว่ารูปหายไปทั้งใบ

A_NS = 'http://schemas.openxmlformats.org/drawingml/2006/main'
WP_NS = 'http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing'
R_NS = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
MC_NS = 'http://schemas.openxmlformats.org/markup-compatibility/2006'


def _a(tag):
    return '{%s}%s' % (A_NS, tag)


def _wp(tag):
    return '{%s}%s' % (WP_NS, tag)


WPS_NS = 'http://schemas.microsoft.com/office/word/2010/wordprocessingShape'


def _wps(tag):
    return '{%s}%s' % (WPS_NS, tag)


def extract_images(doc, out_dir: str, web_base: str) -> dict:
    """คัดไฟล์รูปทุกตัวในเอกสารออกมาไว้ในโฟลเดอร์เว็บ คืน {rId: ที่อยู่บนเว็บ}"""
    import shutil

    mapping = {}
    part = doc.part
    for rid, rel in list(part.rels.items()):
        target = str(getattr(rel, 'target_ref', '') or '')
        if 'media/' not in target:
            continue
        try:
            blob = rel.target_part.blob
        except Exception:
            continue

        name = target.split('/')[-1]
        os.makedirs(out_dir, exist_ok=True)
        dest = os.path.join(out_dir, name)
        with open(dest, 'wb') as f:
            f.write(blob)

        # เบราว์เซอร์เปิด .wmf/.emf ไม่ได้ ต้องแปลงเป็น .png ก่อน
        # ตราครุฑของหนังสือราชการบางใบเก็บเป็น .wmf ถ้าข้ามทิ้ง หัวหนังสือจะไม่มีตรา
        if name.lower().rsplit('.', 1)[-1] in ('wmf', 'emf'):
            converted = convert_metafile(dest)
            if not converted:
                continue
            name = os.path.basename(converted)
        mapping[rid] = f'{web_base}/{name}'
    return mapping


# powershell -Command ไม่ผูกอาร์กิวเมนต์ให้ $args ต้องฝังที่อยู่ไฟล์ลงในคำสั่งเอง
METAFILE_PS = (
    "Add-Type -AssemblyName System.Drawing; "
    "$m = New-Object System.Drawing.Imaging.Metafile '%s'; "
    "$b = New-Object System.Drawing.Bitmap $m.Width, $m.Height; "
    "$g = [System.Drawing.Graphics]::FromImage($b); "
    "$g.Clear([System.Drawing.Color]::White); "
    "$g.DrawImage($m, (New-Object System.Drawing.Rectangle 0,0,$b.Width,$b.Height)); "
    "$g.Dispose(); "
    "$b.Save('%s', [System.Drawing.Imaging.ImageFormat]::Png); "
    "$b.Dispose(); $m.Dispose()"
)


def convert_metafile(path: str) -> str:
    """แปลง .wmf/.emf เป็น .png ด้วย System.Drawing ของวินโดวส์ คืนที่อยู่ไฟล์ใหม่

    ใช้ PowerShell เพราะเป็นตัวเดียวในเครื่องที่อ่านเมตาไฟล์ของ Word ได้
    วาดที่ขนาดตรรกะของไฟล์เอง ไม่ขยาย เพราะข้างในเป็นบิตแมปขาวดำความละเอียดต่ำ
    ขยายแล้วขอบจะหยักกว่าเดิม
    """
    import subprocess

    out = os.path.splitext(path)[0] + '.png'
    # ในสตริงเดี่ยวของ PowerShell เครื่องหมาย ' หนีด้วยการพิมพ์ซ้ำสองตัว
    script = METAFILE_PS % (path.replace("'", "''"), out.replace("'", "''"))
    try:
        subprocess.run(['powershell', '-NoProfile', '-Command', script],
                       check=True, capture_output=True, timeout=60)
    except Exception:
        return ''
    if not os.path.isfile(out):
        return ''
    os.remove(path)
    return out


def anchor_spot(node):
    """ตำแหน่งของรูปลอย คืน None ถ้าเป็นรูปแทรกในบรรทัดธรรมดา

    Word วางรูปลอยด้วยระยะจากขอบ (posOffset) หรือด้วยการจัดชิด (align)
    ค่าที่อ้างอิงเป็น column กับ margin ซึ่งทั้งคู่คือขอบพื้นที่พิมพ์ จึงใช้ค่าเดียวกันได้
    """
    anchor = node.find(_wp('anchor'))
    if anchor is None:
        return None

    def read(tag):
        holder = anchor.find(_wp(tag))
        if holder is None:
            return None, None
        offset = holder.find(_wp('posOffset'))
        if offset is not None:
            try:
                return float(offset.text) / EMU_PER_CM, None
            except (TypeError, ValueError):
                return None, None
        align = holder.find(_wp('align'))
        return None, (align.text if align is not None else None)

    left, halign = read('positionH')
    top, _ = read('positionV')
    # จัดชิดแนวตั้งแบบ inside/top คือชิดบนย่อหน้า ซึ่งเท่ากับระยะศูนย์
    if top is None:
        top = 0.0
    return {
        'left': left,
        'align': {'center': 'center', 'right': 'right',
                  'outside': 'right'}.get(halign or ''),
        'top': top,
        'behind': anchor.get('behindDoc') == '1',
    }


def paragraph_images(par):
    """รูปในย่อหน้านี้ คืน [{at, rid, cx, cy, float}]

    at นับแบบเดียวกับ paragraph_symbols คือจำนวนตัวอักษรของ <w:t> ที่มาก่อน
    จะได้แทรกร่วมกับช่องกรอกได้โดยไม่ทำให้ offset ของช่องกรอกเพี้ยน
    float เป็น None ถ้ารูปแทรกในบรรทัด ถ้าลอยจะเป็นตำแหน่งจาก anchor_spot
    """
    out, position = [], 0
    for run in par._p.findall(_w('r')):
        for node in run:
            tag = node.tag
            if tag == _w('t'):
                position += len(node.text or '')
                continue
            if tag == _w('tab'):
                position += 1
                continue
            if tag in (_w('br'), _w('cr')):
                position += 1
                continue
            if tag != _w('drawing'):
                continue

            # ข้าม mc:Fallback ที่เป็นสำเนา VML ของรูปเดียวกัน ไม่งั้นได้รูปซ้ำสองใบ
            blips = node.findall('.//' + _a('blip'))
            if not blips:
                continue
            rid = blips[0].get('{%s}embed' % R_NS)
            if not rid:
                continue

            ext = node.find('.//' + _wp('extent'))
            if ext is None:
                continue
            try:
                cx = int(ext.get('cx')) / EMU_PER_CM
                cy = int(ext.get('cy')) / EMU_PER_CM
            except (TypeError, ValueError):
                continue
            # สูงศูนย์คือเส้นขีดหรือรูปทรง ไม่ใช่รูปภาพ
            if cy <= 0.01 or cx <= 0.01:
                continue
            # a:xfrm rot เก็บเป็นหกหมื่นส่วนขององศา
            turn = 0.0
            xfrm = node.find('.//' + _a('xfrm'))
            if xfrm is not None and xfrm.get('rot'):
                try:
                    turn = round(int(xfrm.get('rot')) / 60000.0, 1) % 360
                except (TypeError, ValueError):
                    turn = 0.0

            out.append({'at': position, 'rid': rid,
                        'cx': round(cx, 2), 'cy': round(cy, 2),
                        'turn': turn, 'float': anchor_spot(node)})

    # ต้นฉบับบางใบวางรูปลอยซ้อนทับกันสองอันที่ตำแหน่งเดียวกัน ใน Word เห็นเป็นอันเดียว
    # แต่บนเว็บที่วางแทรกในบรรทัดจะกลายเป็นสองอันเรียงกัน ต้องรวมให้เหลืออันเดียว
    unique, seen = [], set()
    for item in out:
        key = (item['at'], item['rid'])
        if key in seen:
            continue
        seen.add(key)
        unique.append(item)
    return unique


def style_cm(value) -> float:
    """ค่าสไตล์ที่เป็นสตริงความยาว -> เซนติเมตร (อย่างอื่นคืนศูนย์)"""
    text = str(value or '').strip()
    for unit, per_cm in (('cm', 1.0), ('pt', 72 / 2.54), ('px', 96 / 2.54)):
        if text.endswith(unit):
            try:
                return float(text[:-len(unit)]) / per_cm
            except ValueError:
                return 0.0
    return 0.0


def float_image_tag(src: str, cx: float, cy: float, spot: dict,
                    shift: float, turn: float = 0.0, rise: float = 0.0) -> str:
    """รูปลอยของ Word -> <img> ที่วางตำแหน่งสัมบูรณ์ในย่อหน้า

    shift คือระยะเยื้องซ้ายแบบ margin ติดลบของย่อหน้า ต้องหักออกเพราะ Word
    วัดจากขอบพื้นที่พิมพ์ แต่ CSS วัดจากขอบกล่องย่อหน้า
    (ระยะเยื้องแบบบวกใช้ padding ซึ่งไม่ขยับกล่อง จึงไม่ต้องหัก)

    rise คือระยะเว้นด้านบนของย่อหน้า ต้องหักออกเช่นกัน เพราะ Word นับขอบบนของ
    ย่อหน้า "ก่อน" ระยะเว้น ส่วน CSS นับที่ขอบกล่องซึ่งอยู่หลังระยะเว้นไปแล้ว
    (วัดจาก PDF ของ Word: ใบ สวพ.02 ขอบบน 2.50 เว้นบน 0.92 ตราครุฑอยู่ที่ 2.50)
    """
    css = {'position': 'absolute',
           'width': '%scm' % num(cx), 'height': '%scm' % num(cy)}
    if spot['align'] == 'center':
        css['left'] = '50%'
        css['marginLeft'] = '%scm' % num(-cx / 2)
    elif spot['align'] == 'right':
        css['right'] = '0'
    else:
        css['left'] = '%scm' % num((spot['left'] or 0.0) - shift)
    css['top'] = '%scm' % num(spot['top'] - rise)
    if turn:
        # Word หมุนรอบจุดกึ่งกลางกรอบเดิม เท่ากับ transform-origin ตั้งต้นของ CSS
        css['transform'] = 'rotate(%sdeg)' % num(turn)
    if spot['behind']:
        # Word วางไว้หลังข้อความ ถ้าไม่กันไว้ ตราครุฑจะทับคำว่า "บันทึกข้อความ"
        css['zIndex'] = -1
    return '<img src=%s alt="" style=%s />' % (js_string(src), style_literal(css))


def _shape_border(wsp) -> str:
    """เส้นขอบของรูปทรง -> ค่า CSS border หรือสตริงว่างถ้าไม่มีเส้น"""
    ln = wsp.find('.//' + _a('ln'))
    if ln is None:
        return '1px solid #000'
    if ln.find(_a('noFill')) is not None:
        return ''
    width_emu = ln.get('w')
    try:
        pt = max(int(width_emu) / 12700.0, 0.5) if width_emu else 0.75
    except (TypeError, ValueError):
        pt = 0.75
    return '%spt solid #000' % num(pt)


def _shape_fill(wsp, doc) -> str:
    """สีพื้นของกล่องข้อความ — 'transparent' ถ้าต้นฉบับไม่ได้ใส่สีไว้

    ห้ามเดาเป็นขาว กล่องที่วางทับกรอบสีจะกลายเป็นแถบขาวคาดกลางกรอบ
    """
    props = wsp.find(_wps('spPr'))
    if props is None:
        return 'transparent'
    if props.find(_a('noFill')) is not None:
        return 'transparent'
    fill = resolve_color(props.find(_a('solidFill')), doc)
    if fill:
        return fill
    style = wsp.find(_wps('style'))
    if style is not None:
        fill = resolve_color(style.find(_a('fillRef')), doc)
        if fill:
            return fill
    return 'transparent'


def _shape_insets(wsp) -> tuple:
    """ระยะขอบในของกล่อง (ซ้าย บน ขวา ล่าง) หน่วยเซนติเมตร

    ค่าตั้งต้นของ Word คือ 0.1 นิ้วด้านข้าง 0.05 นิ้วบนล่าง
    """
    body = wsp.find('.//' + _wps('bodyPr'))
    fallback = (0.254, 0.127, 0.254, 0.127)
    if body is None:
        return fallback
    out = []
    for key, default in zip(('lIns', 'tIns', 'rIns', 'bIns'), fallback):
        raw = body.get(key)
        try:
            out.append(int(raw) / EMU_PER_CM if raw is not None else default)
        except (TypeError, ValueError):
            out.append(default)
    return tuple(out)


def paragraph_textboxes(par):
    """กล่องข้อความที่ผูกกับย่อหน้านี้ คืน [{spot, cx, cy, border, pads, blocks}]

    ต้องไล่เข้า mc:Choice เอง และห้ามอ่าน mc:Fallback ซึ่งเป็นสำเนา VML ของ
    กล่องเดียวกัน ไม่งั้นจะได้กรอบซ้อนกันสองชั้น
    """
    out = []
    seen = set()
    for drawing in par._p.iter(_w('drawing')):
        # ข้ามอันที่อยู่ใน Fallback
        parent = drawing.getparent()
        skip = False
        while parent is not None:
            if parent.tag == '{%s}Fallback' % MC_NS:
                skip = True
                break
            parent = parent.getparent()
        if skip:
            continue

        for wsp in drawing.iter(_wps('wsp')):
            body = wsp.find('.//' + _w('txbxContent'))
            if body is None:
                continue
            key = id(body)
            if key in seen:
                continue
            seen.add(key)

            node = drawing.find(_wp('anchor'))
            if node is None:
                node = drawing.find(_wp('inline'))
            if node is None:
                continue
            ext = node.find(_wp('extent'))
            if ext is None:
                continue
            try:
                cx = int(ext.get('cx')) / EMU_PER_CM
                cy = int(ext.get('cy')) / EMU_PER_CM
            except (TypeError, ValueError):
                continue

            out.append({
                'spot': anchor_spot(drawing) or {'left': 0.0, 'align': None,
                                                 'top': 0.0, 'behind': False},
                'cx': round(cx, 2), 'cy': round(cy, 2),
                'border': _shape_border(wsp),
                'fill': _shape_fill(wsp, _CTX.get('doc')),
                'pads': _shape_insets(wsp),
                'body': body,
            })
    return out


# ---------------------------------------------------------- รูปทรงตกแต่ง

# ชื่อสีในธีมที่ Word ใช้เรียกสลับกันไปมา ต้องแปลงให้เป็นชื่อเดียวก่อนค้นในธีม
SCHEME_ALIAS = {'bg1': 'lt1', 'bg2': 'lt2', 'tx1': 'dk1', 'tx2': 'dk2'}


def theme_colors(doc) -> dict:
    """ตารางสีของธีมเอกสาร {ชื่อ: RRGGBB} — ไม่มีธีมก็คืนค่าว่าง"""
    cached = _CTX.get('theme')
    if cached is not None:
        return cached

    colors = {}
    try:
        for rel in doc.part.package.iter_parts():
            if 'theme' not in str(rel.partname):
                continue
            root = etree.fromstring(rel.blob)
            scheme = root.find('.//' + _a('clrScheme'))
            if scheme is None:
                continue
            for node in scheme:
                name = node.tag.split('}')[-1]
                srgb = node.find(_a('srgbClr'))
                sys_c = node.find(_a('sysClr'))
                if srgb is not None:
                    colors[name] = srgb.get('val')
                elif sys_c is not None:
                    colors[name] = sys_c.get('lastClr')
            break
    except Exception:
        pass

    _CTX['theme'] = colors
    return colors


def _mix(value: int, factor: float, toward: int) -> int:
    return max(0, min(255, round(value + (toward - value) * factor)))


def resolve_color(holder, doc) -> str | None:
    """สีจากโหนด a:solidFill / a:lnRef ฯลฯ -> '#RRGGBB' (คืน None ถ้าอ่านไม่ได้)

    รองรับ srgbClr, sysClr, schemeClr พร้อมตัวปรับความสว่าง lumMod/lumOff
    ซึ่งเป็นตัวที่ทำให้กรอบสีเทาอ่อนของ สวพ.04 เป็น #F2F2F2 ไม่ใช่ขาวล้วน
    """
    if holder is None:
        return None

    node = None
    for tag in ('srgbClr', 'sysClr', 'schemeClr'):
        node = holder.find(_a(tag))
        if node is not None:
            break
    if node is None:
        return None

    kind = node.tag.split('}')[-1]
    if kind == 'srgbClr':
        hexed = node.get('val')
    elif kind == 'sysClr':
        hexed = node.get('lastClr')
    else:
        name = node.get('val') or ''
        hexed = theme_colors(doc).get(SCHEME_ALIAS.get(name, name))
    if not hexed or len(hexed) != 6:
        return None

    red, green, blue = (int(hexed[i:i + 2], 16) for i in (0, 2, 4))

    def pct(tag):
        found = node.find(_a(tag))
        try:
            return int(found.get('val')) / 100000.0 if found is not None else None
        except (TypeError, ValueError):
            return None

    # lumMod/lumOff ของ Word: คูณความสว่างแล้วบวกส่วนที่เหลือเข้าหาขาว
    mod, off = pct('lumMod'), pct('lumOff')
    if mod is not None:
        red, green, blue = (_mix(c, 1 - mod, 0) for c in (red, green, blue))
    if off is not None:
        red, green, blue = (_mix(c, off, 255) for c in (red, green, blue))
    shade, tint = pct('shade'), pct('tint')
    if shade is not None:
        red, green, blue = (_mix(c, 1 - shade, 0) for c in (red, green, blue))
    if tint is not None:
        red, green, blue = (_mix(c, 1 - tint, 255) for c in (red, green, blue))

    return '#%02X%02X%02X' % (red, green, blue)


def paragraph_shapes(par, doc):
    """รูปทรงที่ไม่มีข้อความในย่อหน้านี้ คืน [{spot, cx, cy, kind, fill, line}]

    prst="line" ที่วางนอนคือเส้นของหัวบันทึกข้อความ ("ส่วนราชการ....โทร....")
    Word วาดไว้เป็นรูปเส้น ไม่ใช่จุดไข่ปลาที่เป็นตัวอักษร จึงต้องวาดตามพิกัดจริง
    คืนเป็น kind='rule' แล้วให้ render_shape วาดด้วยลายจุดชุดเดียวกับช่องกรอก
    ช่องกรอกในย่อหน้าที่มีเส้นพวกนี้จะไม่วาดเส้นของตัวเอง (ดู .has-rule ใน paper.css)
    ไม่งั้นได้เส้นสองชั้นเหลื่อมกัน
    """
    out, seen = [], set()
    for drawing in par._p.iter(_w('drawing')):
        parent, skip = drawing.getparent(), False
        while parent is not None:
            if parent.tag == '{%s}Fallback' % MC_NS:
                skip = True
                break
            parent = parent.getparent()
        if skip:
            continue

        for wsp in drawing.iter(_wps('wsp')):
            if wsp.find('.//' + _w('txbxContent')) is not None:
                continue
            geom = wsp.find('.//' + _a('prstGeom'))
            kind = geom.get('prst') if geom is not None else ''
            if not kind:
                continue
            if id(wsp) in seen:
                continue
            seen.add(id(wsp))

            # lxml ถือว่า element ที่ไม่มีลูกเป็นเท็จ ใช้ or ตรง ๆ ไม่ได้
            node = drawing.find(_wp('anchor'))
            if node is None:
                node = drawing.find(_wp('inline'))
            ext = node.find(_wp('extent')) if node is not None else None
            if ext is None:
                continue
            try:
                cx = int(ext.get('cx')) / EMU_PER_CM
                cy = int(ext.get('cy')) / EMU_PER_CM
            except (TypeError, ValueError):
                continue
            # เส้นที่สูงเกือบศูนย์คือเส้นนอนของหัวบันทึกข้อความ ไม่ใช่กรอบรูปทรง
            is_rule = kind in ('line', 'straightConnector1') and cy <= 0.15
            if is_rule:
                # เส้นสั้นจิ๋วมักเป็นเศษที่ค้างในไฟล์ ไม่ใช่เส้นให้เขียน
                if cx <= 0.5:
                    continue
            elif kind in ('line', 'straightConnector1'):
                # เส้นแนวตั้ง/เส้นเฉียง ยังไม่มีในแบบฟอร์มชุดนี้ ข้ามไว้ก่อน
                continue
            elif cx <= 0.05 or cy <= 0.05:
                continue

            props = wsp.find(_wps('spPr'))
            style = wsp.find(_wps('style'))

            fill = None
            if props is not None:
                if props.find(_a('noFill')) is None:
                    fill = resolve_color(props.find(_a('solidFill')), doc)
                    if fill is None and style is not None:
                        fill = resolve_color(style.find(_a('fillRef')), doc)

            line, width = None, 0.75
            ln = props.find(_a('ln')) if props is not None else None
            if ln is not None and ln.find(_a('noFill')) is None:
                line = resolve_color(ln.find(_a('solidFill')), doc)
                if line is None and style is not None:
                    line = resolve_color(style.find(_a('lnRef')), doc)
                try:
                    width = round(int(ln.get('w')) / 12700.0, 2) or 0.75
                except (TypeError, ValueError):
                    width = 0.75

            if is_rule:
                # เส้นหัวบันทึกไม่มีสีกำกับในไฟล์ ใช้สีเดียวกับตัวอักษร
                dash = props.find('.//' + _a('prstDash')) if props is not None else None
                out.append({
                    'spot': anchor_spot(drawing) or {'left': 0.0, 'align': None,
                                                     'top': 0.0, 'behind': True},
                    'cx': round(cx, 2), 'cy': 0.0, 'kind': 'rule',
                    'fill': None, 'line': line or '#000', 'width': width,
                    'dash': (dash.get('val') if dash is not None else '') or 'solid',
                })
                continue

            if not fill and not line:
                continue

            out.append({
                'spot': anchor_spot(drawing) or {'left': 0.0, 'align': None,
                                                 'top': 0.0, 'behind': True},
                'cx': round(cx, 2), 'cy': round(cy, 2),
                'kind': kind, 'fill': fill, 'line': line, 'width': width,
            })
    return out


def render_shape(shape: dict, indent: str, rise: float = 0.0) -> str:
    """รูปทรงหนึ่งอัน -> <div> วางตำแหน่งสัมบูรณ์ ไม่มีเนื้อหาข้างใน

    rise คือระยะเว้นด้านบนของย่อหน้าที่รูปทรงเกาะอยู่ ต้องหักออกเหมือนรูปลอย
    """
    # เส้นของหัวบันทึกข้อความ — ลายจุดมาจาก paper.css ชุดเดียวกับเส้นของช่องกรอก
    # ถ้าวาดด้วย border-dotted ตรงนี้ จุดจะคนละขนาดกับเส้นอื่นในใบเดียวกัน
    if shape['kind'] == 'rule':
        css = {
            'position': "'absolute'",
            'left': "'%scm'" % num(shape['spot']['left'] or 0.0),
            'top': "'%scm'" % num(shape['spot']['top'] - rise),
            'width': "'%scm'" % num(shape['cx']),
        }
        style = '{{ ' + ', '.join(f'{k}: {v}' for k, v in css.items()) + ' }}'
        solid = ' solid' if shape.get('dash', 'solid') == 'solid' else ''
        return f'{indent}<span className="gen-rule{solid}" style={style} />'

    css = {
        'position': "'absolute'",
        'width': "'%scm'" % num(shape['cx']),
        'height': "'%scm'" % num(shape['cy']),
        'top': "'%scm'" % num(shape['spot']['top'] - rise),
    }
    if shape['spot']['align'] == 'center':
        css['left'] = "'50%'"
        css['marginLeft'] = "'%scm'" % num(-shape['cx'] / 2)
    elif shape['spot']['align'] == 'right':
        css['right'] = "'0'"
    else:
        css['left'] = "'%scm'" % num(shape['spot']['left'] or 0.0)

    if shape['kind'] == 'ellipse':
        css['borderRadius'] = "'50%'"
    elif shape['kind'].startswith('round'):
        # ค่ามุมตั้งต้นของ Word คือหนึ่งในหกของด้านที่สั้นกว่า
        css['borderRadius'] = "'%scm'" % num(min(shape['cx'], shape['cy']) / 6)
    if shape['fill']:
        css['background'] = "'%s'" % shape['fill']
    if shape['line']:
        css['border'] = "'%spt solid %s'" % (num(shape['width']), shape['line'])
    css['boxSizing'] = "'border-box'"
    # รูปทรงเป็นของตกแต่ง ห้ามบังการคลิกช่องกรอกที่อยู่ข้างใต้
    css['pointerEvents'] = "'none'"
    if shape['spot']['behind']:
        css['zIndex'] = -1

    style = '{{ ' + ', '.join(f'{k}: {v}' for k, v in css.items()) + ' }}'
    return f'{indent}<div className="gen-shape" style={style} />'


def render_textbox(box: dict, par: Paragraph, indent: str, rise: float = 0.0) -> str:
    """กล่องข้อความหนึ่งกล่อง -> <div> วางตำแหน่งสัมบูรณ์พร้อมเนื้อในข้างใน

    เนื้อในใช้ตัวเรนเดอร์ย่อหน้าตัวเดียวกับเนื้อหาหลัก แต่ไม่มีช่องกรอก
    เพราะ form_fields ไม่สแกนกล่องข้อความ เขียนค่ากลับลงไฟล์ Word ไม่ได้
    """
    from docx.text.paragraph import Paragraph as _Par

    _CTX['tb_seq'] = _CTX.get('tb_seq', 0) + 1
    base = 9000 + _CTX['tb_seq'] * 100

    left_pad, top_pad, right_pad, bottom_pad = box['pads']
    spot = box['spot']
    css = {
        'position': 'absolute',
        'width': '%scm' % num(box['cx']),
        'height': '%scm' % num(box['cy']),
        'top': '%scm' % num(spot['top'] - rise),
        'padding': '%scm %scm %scm %scm' % (num(top_pad), num(right_pad),
                                            num(bottom_pad), num(left_pad)),
        'boxSizing': "'border-box'",
        'overflow': "'hidden'",
        'background': "'%s'" % box.get('fill', 'transparent'),
    }
    if spot['align'] == 'center':
        css['left'] = '50%'
        css['marginLeft'] = '%scm' % num(-box['cx'] / 2)
    elif spot['align'] == 'right':
        css['right'] = '0'
    else:
        css['left'] = '%scm' % num(spot['left'] or 0.0)
    if box['border']:
        css['border'] = box['border']

    # ค่าที่เป็นสตริง CSS ต้องมีเครื่องหมายคำพูดใน JSX
    for key in ('position', 'width', 'height', 'top', 'left', 'right',
                'marginLeft', 'padding', 'border'):
        if key in css and not str(css[key]).startswith("'"):
            css[key] = "'%s'" % css[key]

    inner = []
    for index, child in enumerate(box['body']):
        if child.tag != _w('p'):
            continue
        inner.append(render_paragraph(_Par(child, par._parent), base + index,
                                      {}, indent + '  '))

    style = '{{ ' + ', '.join(f'{k}: {v}' for k, v in css.items()) + ' }}'
    body = ('\n' + '\n'.join(inner) + '\n' + indent) if inner else ''
    return f'{indent}<div className="gen-textbox" style={style}>{body}</div>'


def render_paragraph(par: Paragraph, index: int, fields_by_par: dict, indent: str) -> str:
    """ย่อหน้าหนึ่งย่อหน้า พร้อมช่องกรอกที่อยู่ในย่อหน้านั้น"""
    # คืนสระ/วรรณยุกต์ไทยจากรหัส PUA ก่อนทุกอย่าง — แทนตัวต่อตัวความยาวเท่าเดิม
    # ตำแหน่งช่องกรอกที่คำนวณจาก offset จึงไม่เลื่อน
    text = fix_thai_pua(par.text)
    spans, dominant = run_map(par)
    style = para_style(par, dominant)
    # สีต้องอยู่ที่ run เท่านั้น ไม่งั้นข้อความดำในย่อหน้าที่มีแดงเยอะจะติดแดงไปด้วย
    style.pop('color', None)

    # เลขข้อกับบุลเล็ตที่ Word เรนเดอร์ให้ ต้องดึงก่อนเช็คย่อหน้าว่าง
    # เพราะบางย่อหน้าไม่มีข้อความเลย มีแต่ช่องติ๊กที่มาจาก numbering
    marker, marker_w = list_marker(par)

    # รูปก็ต้องดึงก่อนเช็คย่อหน้าว่างด้วยเหตุผลเดียวกัน — ย่อหน้าที่มีแต่ตราครุฑ
    # หรือตรามหาวิทยาลัยไม่มีข้อความเลยสักตัว ถ้าเช็คก่อนรูปจะหายไปทั้งใบ
    images = _CTX.get('images') or {}
    inline_images, floating = [], []
    for image in paragraph_images(par):
        src = images.get(image['rid'])
        if not src:
            continue
        if image['float'] is None:
            inline_images.append((image['at'], src, image['cx'], image['cy']))
        else:
            floating.append((src, image['cx'], image['cy'],
                             image['float'], image.get('turn') or 0.0))

    # กล่องข้อความก็ลอยอยู่เหนือย่อหน้าเหมือนรูป และมีเนื้อหาของตัวเอง
    boxes = paragraph_textboxes(par)
    # รูปทรงตกแต่ง (กรอบมุมมน วงรี) ลอยเหมือนกันแต่ไม่มีเนื้อหา
    shapes = paragraph_shapes(par, _CTX.get('doc'))

    def shape_tags(pad: str) -> str:
        return ''.join('\n' + render_shape(shape, pad, rise_cm) for shape in shapes)

    def textbox_tags(pad: str) -> str:
        if not boxes:
            return ''
        # ไม่กันที่ให้กล่อง — Word เองก็ปล่อยให้กล่องลงนามยื่นเลยขอบล่างแล้วตัดทิ้ง
        # (สวพ.02 ทุนภายใน หน้า 1 กล่องจบที่ 30.7 ซม. บนกระดาษสูง 27.94 ซม.)
        # ถ้ากันที่ไว้ แผ่นกระดาษบนจอจะยาวกว่ากระดาษจริงหลายเซนติเมตร
        # ส่วนที่ล้นถูกตัดด้วย overflow ของ .gen-page ใน paper.css
        return '\n' + '\n'.join(render_textbox(box, par, pad, rise_cm)
                                 for box in boxes)

    # เส้นหัวบันทึกข้อความ วาดเป็น <span> ซึ่งอยู่ใน <p> ได้ จึงไม่ต้องเปลี่ยนเป็น div
    rules = [s for s in shapes if s['kind'] == 'rule']

    # กล่องข้อความมี <p> อยู่ข้างใน ซึ่งซ้อนใน <p> ไม่ได้ตามกติกาของ HTML
    # เบราว์เซอร์จะดีดออกมาแล้วเนื้อหาหลังกล่องหายไปทั้งท่อน
    # ย่อหน้าที่มีกล่องจึงต้องออกเป็น <div> แทน (คลาสเดิม สไตล์เหมือนกันทุกอย่าง)
    box_tag = 'div' if (boxes or len(shapes) > len(rules)) else 'p'

    # ระยะเว้นด้านบนของย่อหน้า ต้องหักออกจากตำแหน่งของทุกอย่างที่ลอยเกาะย่อหน้านี้
    rise_cm = style_cm(style.get('marginTop'))

    def float_tags(shift: float) -> str:
        return ''.join(float_image_tag(src, cx, cy, spot, shift, turn, rise_cm)
                       for src, cx, cy, spot, turn in floating)

    def anchored(base: dict) -> dict:
        """สไตล์ย่อหน้าที่ต้องรองรับรูป กล่องข้อความ หรือรูปทรงที่ลอยทับอยู่"""
        if not floating and not boxes and not shapes:
            return base
        style = dict(base)
        style['position'] = 'relative'
        if any(spot['behind'] for _, _, _, spot, _ in floating):
            # รูปที่อยู่หลังข้อความใช้ zIndex ติดลบ ต้องมีชั้นซ้อนของตัวเองมาคุม
            # ไม่งั้นมันจะมุดลงไปหลังพื้นขาวของหน้ากระดาษจนมองไม่เห็น
            style['isolation'] = 'isolate'
        return style

    if not text.strip() and not marker and not inline_images and not boxes:
        # ช่องตารางที่เว้นว่างไว้ให้กรอก ต้องมีช่องกรอกเต็มความกว้างของช่อง
        # ไม่งั้นตารางงบประมาณกับตารางคณะผู้วิจัยจะกรอกไม่ได้เลยสักช่อง
        cell = next((f for f in fields_by_par.get(index, []) if f.get('kind') == 'cell'), None)
        if cell:
            cell_style = anchored(style)
            attrs = ' style=' + style_literal(cell_style) if cell_style else ''
            body = float_tags(style_cm(style.get('marginLeft'))) + shape_tags(indent) + textbox_tags(indent)
            return (f'{indent}<{box_tag} className="gen-p gen-cell"{attrs}>{body}'
                    "{fill(%s, '100%%', 'left')}</%s>" % (js_string(cell['id']), box_tag))

        # ย่อหน้าว่างในต้นฉบับคือระยะห่างจริง ต้องเก็บไว้ ไม่งั้นตำแหน่งเลื่อนทั้งหน้า
        # แต่ระยะเยื้องซ้าย/ขวาไม่มีความหมายกับย่อหน้าที่ไม่มีข้อความ และบางใบตั้งเป็น
        # ค่าติดลบไว้ ทำให้กล่องยื่นออกนอกขอบกระดาษทั้งที่มองไม่เห็นอะไร
        blank_style = {k: v for k, v in style.items()
                       if k not in ('marginLeft', 'marginRight', 'paddingLeft',
                                    'paddingRight', 'textIndent')}
        blank_style = anchored(blank_style)
        attrs = ' style=' + style_literal(blank_style) if blank_style else ''
        if floating or boxes or shapes:
            # ระยะเยื้องถูกตัดไปแล้วข้างบน รูปจึงวัดจากขอบพื้นที่พิมพ์ได้ตรง ๆ
            body = float_tags(0.0) + shape_tags(indent) + textbox_tags(indent)
            return (f'{indent}<{box_tag} className="gen-p gen-blank"{attrs}>'
                    f'{body}</{box_tag}>')
        return f'{indent}<p className="gen-p gen-blank"{attrs} />'

    marks = []
    for field in fields_by_par.get(index, []):
        pattern = GAP_RE if field['id'][0] in 'gt' else BLANK_RE
        matches = list(pattern.finditer(text))
        if field['occurrence'] < len(matches):
            marks.append((matches[field['occurrence']].span(), field['id'], field['placeholder']))

    # ช่องติ๊กในต้นฉบับเป็นตัวอักษรเฉย ๆ กดไม่ได้ ทำให้กดได้บนเว็บ
    # แต่เขียนกลับลงไฟล์ Word ไม่ได้ จึงใช้รหัส x_ ที่ระบบรู้ว่าเป็นช่องเฉพาะเว็บ
    # รับเฉพาะตัวที่อยู่เดี่ยว ๆ ไม่แทรกกลางคำ
    for order, box in enumerate(CHECKBOX_RE.finditer(text)):
        if any(a <= box.start() < b for (a, b), _, _ in marks):
            continue
        if not is_standalone_mark(text, box.start(), box.end()):
            continue
        shape = 'circle' if box.group() in ROUND_TICKS else 'box'
        marks.append((box.span(), f'x_chk{index}_{order}', shape))

    # รูปแทรกในบรรทัดไม่มีตัวอักษรใน par.text จึงเป็นจุดกว้างศูนย์เหมือน w:sym
    for at, src, cx, cy in inline_images:
        marks.append(((at, at), None, ('img', src, cx, cy)))

    # สัญลักษณ์จาก Insert Symbol ไม่มีตัวอักษรใน par.text จึงเป็นจุดกว้างศูนย์
    # แทรกเข้าไปได้โดยไม่ทำให้ตำแหน่งของช่องกรอกอื่นเลื่อน
    for order, (at, char) in enumerate(paragraph_symbols(par)):
        if any(a <= at < b for (a, b), _, _ in marks):
            continue
        if char in TICKABLE_BULLETS:
            shape = 'circle' if char in ROUND_TICKS else 'box'
            marks.append(((at, at), f'x_sym{index}_{order}', shape))
        else:
            marks.append(((at, at), None, char))

    marks.sort(key=lambda m: (m[0][0], m[0][1]))

    stops = paragraph_tab_stops(par)
    tab_cm = default_tab_cm(_CTX.get('doc'))

    def tab_gap() -> float:
        """ระยะที่แท็บตัวนี้ต้องเดินไป จากตำแหน่งปัจจุบันถึงตำแหน่งแท็บถัดไป"""
        at = cursor_cm % room_w if cursor_cm > room_w else cursor_cm
        for stop in stops:
            if stop > at + 0.02:
                return stop - at

        # ยืนอยู่ที่ตำแหน่งแท็บสุดท้ายที่ย่อหน้าตั้งไว้พอดี = แท็บที่กดต่อจากนี้ไม่เดินต่อ
        #
        # แบบฟอร์มราชการชอบกดแท็บรัวหลายตัวติดกันเพื่อดันเส้นเซ็นชื่อไปทางขวา
        # เช่น สวพ.06 กับ สวพ.08 มีแท็บ 5 ตัว แต่ตั้ง tab stop ไว้จุดเดียวที่ 8.00cm
        # เทียบกับ PDF ที่ Word ส่งออก: Word วางเส้นไว้ที่ 8.00cm (10.55cm นับจากขอบซ้าย)
        # ไม่ใช่ 11.43cm ที่ได้จากการไล่ default stop ต่อไปอีกสี่ช่อง
        #
        # เช็คว่า "อยู่ที่ stop พอดี" ไม่ใช่แค่ "เลย stop มาแล้ว" เพราะกรณีอย่าง
        # "เรื่อง<แท็บ>ขอความอนุเคราะห์ฯ" ตัวอักษรดันตำแหน่งเลยจุดที่ตั้งไว้มาเอง
        # แท็บตัวนั้นยังต้องเดินตามระยะมาตรฐาน ไม่งั้นสองคำจะชนกัน
        if stops and abs(at - stops[-1]) <= 0.02:
            return 0.0

        # เลยตำแหน่งที่ตั้งไว้แล้ว หรือไม่ได้ตั้งไว้ ใช้ระยะมาตรฐานของเอกสาร
        step = tab_cm or 1.27
        rest = at % step
        # เศษที่ใกล้ศูนย์ "หรือใกล้เต็มช่อง" แปลว่ายืนอยู่ตรงตำแหน่งแท็บพอดี ต้องเดินเต็มช่อง
        #
        # ต้องเช็คฝั่งใกล้เต็มช่องด้วย เพราะทศนิยมลอยตัวทำให้ 6.35 % 1.27 ได้
        # 1.2699999999999996 แทนที่จะเป็น 0 สูตรเดิมจึงคืนระยะ 4e-16 คือแท็บตัวนั้น
        # หายไปเงียบ ๆ เส้นเซ็นชื่อของ สวพ.02 เลยขยับซ้ายจาก 10.16cm มาอยู่ที่ 8.89cm
        if rest <= 0.02 or step - rest <= 0.02:
            return step
        return step - rest

    def emit_text(start_at, stop_at):
        """ข้อความช่วงหนึ่ง ตัดตามขอบ run เพื่อไม่ให้ตัวหนา/ขนาดที่ต่างกันหายไป

        แท็บถูกแทนด้วยกล่องกว้างเท่าระยะจริง และเดินตัวนับตำแหน่งไปด้วย
        ตัวเรียกจึงไม่ต้องบวกความกว้างของช่วงนี้เองอีก
        """
        nonlocal cursor_cm
        out, cursor = [], start_at
        while cursor < stop_at:
            look = look_at(spans, cursor, dominant)
            step = cursor + 1
            while step < stop_at and look_at(spans, step, dominant) == look:
                step += 1
            piece = text[cursor:step]
            # ทิ้งอักขระ PUA/ติ๊กที่แทรกกลางคำ — อย่าแสดง ☐ กลางหัวข้อ
            cleaned = []
            for i, ch in enumerate(piece):
                abs_i = cursor + i
                if CHECKBOX_RE.fullmatch(ch) and not is_standalone_mark(text, abs_i, abs_i + 1):
                    continue
                cleaned.append(ch)
            piece = ''.join(cleaned)
            if not piece:
                cursor = step
                continue
            extra = {k: v for k, v in look_style(look).items() if style.get(k) != v}
            look_pt = look[0] or dom_pt
            look_bold = bool(look[1])

            # ตัดที่แท็บ เพื่อแทนแต่ละตัวด้วยกล่องกว้างเท่าระยะที่ต้องเดินจริง
            for part in re.split(r'(\t)', piece):
                if not part:
                    continue
                if part == '\t':
                    gap = tab_gap()
                    out.append("<span style={{ display: 'inline-block',"
                               " width: '%scm' }} />" % num(gap))
                    cursor_cm += gap
                    continue
                # จุดไข่ปลาที่ไม่ได้กลายเป็นช่องกรอก (ส่วนใหญ่อยู่ในกล่องลงนาม)
                # วาดด้วยลายจุดชุดเดียวกับช่องกรอก ไม่ปล่อยเป็นตัวอักษร
                #
                # ถ้าปล่อยเป็นตัวอักษร ขนาดจุดจะเปลี่ยนไปตามขนาดฟอนต์ของ run นั้น
                # ในกล่องลงนามใบเดียวมีทั้ง 18pt และ 14pt (จุดกว้าง 3.9px กับ 3.0px)
                # ส่วนเส้นที่อื่นเป็นลายจุดคงที่ 3px ในใบเดียวกันจึงเห็นเส้นสามขนาด
                # กว้างเท่าเดิมทุกจุด บรรทัดจึงตัดที่เดิม
                for chunk in DOT_RUN_RE.split(part):
                    if not chunk:
                        continue
                    if DOT_RUN_RE.fullmatch(chunk):
                        span = field_natural_cm(chunk, look_pt)
                        out.append('<span className="gen-dots" style={{ width:'
                                   " '%scm' }} />" % num(span))
                        cursor_cm += span
                        continue
                    literal = '{' + js_string(chunk) + '}'
                    out.append(f'<span style={style_literal(extra)}>{literal}</span>'
                               if extra else literal)
                    cursor_cm += width_cm(chunk, look_pt, look_bold)
            cursor = step
        return ''.join(out)

    # ช่องสุดท้ายที่ไม่มีข้อความตามหลัง = ช่องท้ายบรรทัด ลากยาวได้เต็มพื้นที่
    last_mark_at = max((m[0][0] for m in marks), default=-1)

    pieces, last = [], 0

    # ตำแหน่งแนวนอนที่เดินไปพร้อมกับการประกอบย่อหน้า ใช้บอกว่าเหลือที่บนบรรทัดเท่าไร
    # ต้องรู้ก่อนกำหนดความกว้างช่องกรอก ไม่งั้นช่องจะดันตัวเองลงบรรทัดใหม่
    page_w = float(_CTX.get('content_w_cm') or 16.0)
    room_w = max(page_w
                 - style_cm(style.get('paddingLeft')) - style_cm(style.get('marginLeft'))
                 - style_cm(style.get('paddingRight')) - style_cm(style.get('marginRight')),
                 3.0)
    dom_pt = dominant[0] or float(_CTX.get('body_pt') or 16.0)
    dom_bold = bool(dominant[1])
    cursor_cm = max(style_cm(style.get('textIndent')), 0.0)

    def line_room() -> float:
        """ที่ว่างที่เหลือบนบรรทัดปัจจุบัน — ข้อความที่ยาวเกินหนึ่งบรรทัดจะวนรอบ"""
        used = cursor_cm % room_w if cursor_cm > room_w else cursor_cm
        return max(room_w - used, 1.0)

    def next_blank_natural(after_stop: int):
        """ช่องกรอกตัวถัดไปในย่อหน้าเดียวกัน ถ้าคั่นด้วยช่องว่างล้วน คืนความกว้างของมัน

        คืน None ถ้ามีข้อความคั่น หรือตัวถัดไปไม่ใช่ช่องกรอกที่ลากเส้นได้
        (ช่องติ๊ก รูป สัญลักษณ์) เพราะพวกนั้นไม่ได้ไหลต่อกันแบบจุดไข่ปลา
        """
        for (begin, _), nid, holder in marks:
            if begin < after_stop:
                continue
            if text[after_stop:begin].strip():
                return None
            if not nid or nid.startswith('x_') or not isinstance(holder, str):
                return None
            if holder in ('box', 'circle'):
                return None
            return field_natural_cm(holder, dom_pt)
        return None

    def rule_end(at_cm: float) -> float:
        """ขอบขวาของเส้นที่ Word วาดคลุมตำแหน่งนี้ไว้ คืน 0 ถ้าไม่มีเส้นคลุมอยู่

        ช่องท้ายบรรทัดต้องลากไปจบตรงปลายเส้นพอดี ไม่งั้นพื้นที่กรอกกับเส้นที่เห็น
        จะคนละขนาดกัน (ต้นฉบับลากถึงขอบขวา แต่ช่องกว้างตามจำนวนช่องว่างที่เคาะไว้)
        """
        for rule in rules:
            left = rule['spot']['left'] or 0.0
            if left - 0.3 <= at_cm <= left + rule['cx']:
                return left + rule['cx']
        return 0.0

    def next_mark_at(after_at: int) -> int:
        """ตำแหน่งเริ่มของ mark ตัวถัดไป ใช้ตัดข้อความที่อยู่ระหว่างสองช่อง"""
        for (begin, _), _, _ in marks:
            if begin > after_at:
                return begin
        return len(text)

    # รูปลอยวางทับย่อหน้า ไม่กินที่ในบรรทัด จึงต้องอยู่นอกลำดับข้อความ
    if floating:
        pieces.append(float_tags(style_cm(style.get('marginLeft'))))
    if shapes or boxes:
        pieces.append(shape_tags(indent) + textbox_tags(indent))

    if marker:
        if marker.strip() in TICKABLE_BULLETS:
            # ช่องติ๊กที่มาจาก numbering ไม่มีตัวอักษรในไฟล์ให้เขียนทับ
            # จึงเป็นช่องเฉพาะเว็บ (x_) เหมือนช่องติ๊กที่เป็นตัวอักษร
            shape = 'circle' if marker.strip() in ROUND_TICKS else 'box'
            pieces.append('{tick(%s, %s)}' % (js_string('x_num%d' % index), js_string(shape)))
        else:
            # กล่องกว้างเท่าระยะ hanging ของ Word ข้อความจึงเริ่มตรงตำแหน่งเดียวกับต้นฉบับ
            # ใช้แท็บไม่ได้ เพราะระยะแท็บของเบราว์เซอร์ไม่ใช่ระยะที่ Word ใช้จริง
            if marker_w:
                box = "{{ display: 'inline-block', width: '%scm' }}" % num(marker_w)
                pieces.append('<span style=%s>{%s}</span>' % (box, js_string(marker)))
                cursor_cm += marker_w
            else:
                pieces.append('{' + js_string(marker + ' ') + '}')
                cursor_cm += width_cm(marker + ' ', dom_pt, dom_bold)

    for (start_at, stop_at), fid, placeholder in marks:
        if start_at < last:
            continue
        pieces.append(emit_text(last, start_at))
        if fid is None and isinstance(placeholder, tuple) and placeholder[0] == 'img':
            _, src, cx, cy = placeholder
            pieces.append(
                '<img src=%s alt="" style={{ width: \'%scm\', height: \'%scm\','
                ' verticalAlign: \'middle\' }} />' % (js_string(src), num(cx), num(cy))
            )
        elif fid is None:
            # สัญลักษณ์ที่ไม่ใช่ช่องติ๊ก เช่น จุดนำสายตา แสดงเป็นตัวอักษรเฉย ๆ
            pieces.append('{' + js_string(placeholder) + '}')
        elif placeholder in ('box', 'circle'):
            pieces.append('{tick(%s, %s)}' % (js_string(fid), js_string(placeholder)))
            # ช่องติ๊กกว้างราวหนึ่งตัวอักษรบวกระยะห่างสองข้าง
            cursor_cm += dom_pt * 1.1 / 28.35
        else:
            size = look_at(spans, start_at, dominant)[0]
            # ช่องท้ายบรรทัด (t) คือช่องวันที่ ต้นฉบับเว้นไว้แค่ไม่กี่ตัว แต่ต้องเขียนวันที่เต็ม
            floor = MIN_DATE_PT if fid[0] == 't' else MIN_FIELD_PT
            trailing = start_at == last_mark_at and not text[stop_at:].strip()
            # ข้อความที่ตามหลังช่องบนบรรทัดเดียวกันก็กินที่ ต้องเผื่อไว้ด้วย
            # ไม่งั้นตัวปิดวงเล็บหรือคำสั้น ๆ ท้ายบรรทัดจะถูกดันตกไปบรรทัดใหม่
            after = text[stop_at:next_mark_at(start_at)]

            # ต้นฉบับเว้นที่ไว้กว้างกว่าหนึ่งบรรทัด = เป็นบล็อกให้เขียน ไม่ใช่ช่องเติมคำ
            # ต้องเป็นช่องหลายบรรทัดสูงเท่าที่ต้นฉบับเว้นไว้ ไม่งั้นที่เขียนหายไปเป็นบรรทัด
            natural = field_natural_cm(placeholder, size)
            # ใช้ได้เฉพาะช่องสุดท้ายของย่อหน้า เพราะช่องหลายบรรทัดเป็นบล็อกเต็มความกว้าง
            # ถ้ายังมีช่องอื่นตามหลัง ช่องพวกนั้นจะถูกดันไปกองต่อท้ายแบบกระจัดกระจาย
            # (สวพ.03 คำว่า "เดือนที่ 2" เคยหลุดไปอยู่กลางหน้า)
            # ข้อความที่ตามหลังไม่เป็นไร มันจะขึ้นบรรทัดใหม่ ซึ่งใกล้เคียงกับที่ Word ทำ
            if start_at == last_mark_at and natural > room_w + 0.5:
                rows = max(2, min(int(natural / room_w + 0.5), 12))
                high = rows * (size * float(_CTX.get('single_line') or 1.331)) / 28.35
                pieces.append("{area(%s, '%scm')}" % (js_string(fid), num(high)))
                cursor_cm = 0.0
                last = stop_at
                continue

            # กันข้อความสั้น ๆ ท้ายช่อง (วงเล็บปิด คำเดียว) ตกบรรทัด — แต่ถ้าข้อความ
            # ยาวกว่านี้มันขึ้นบรรทัดใหม่อยู่แล้ว ไม่ควรมากินที่ของช่อง
            tail_cm = width_cm(after, dom_pt, dom_bold)
            room_left = line_room() - min(tail_cm, 2.5)

            # ที่เหลือบนบรรทัดนี้แคบกว่าที่ต้นฉบับเว้นไว้มาก แปลว่าช่องจะตกไปบรรทัดใหม่
            # ซึ่งมีที่เต็มบรรทัด ต้องคิดความกว้างจากบรรทัดใหม่ ไม่ใช่บีบให้เหลือนิดเดียว
            if natural > room_left and room_left < room_w * 0.5:
                cursor_cm = 0.0
                room_left = room_w - min(tail_cm, 2.5)

            # ยาวเกินที่เหลือบนบรรทัดอยู่ดี — แตกเป็นท่อนละบรรทัดแบบที่ Word ตัดจุด
            # ท่อนสุดท้ายเป็นเศษ ข้อความที่ตามมาจึงต่อท้ายได้เหมือนต้นฉบับ
            parts = split_field_cm(natural, room_left, room_w)
            if len(parts) > 1:
                for order, part in enumerate(parts):
                    seg = fid if order == 0 else '%s_s%d' % (fid, order + 1)
                    align = ", 'left'" if part >= 6 else ''
                    pieces.append("{fill(%s, '%.2fcm'%s)}"
                                  % (js_string(seg), part, align))
                cursor_cm = parts[-1]
                last = stop_at
                continue

            # ถ้าตัวถัดไปเป็นจุดไข่ปลาที่คั่นด้วยช่องว่างล้วน ไม่มีข้อความให้ต้องกันที่
            # ช่องนี้จึงลากเต็มบรรทัดได้เหมือนช่องท้ายย่อหน้า ไม่ต้องติดเพดาน 62%
            # (เพดานนั้นมีไว้กันช่องกลางประโยคดันข้อความที่ตามมาตกบรรทัด)
            fills_line = next_blank_natural(stop_at) is not None

            # ความกว้างขั้นต่ำต้องไม่กินที่จนบรรทัดตกเพิ่ม — ในช่องตารางแคบ ๆ
            # การดันช่องสั้นให้กว้าง 1.27 ซม. ทำให้บรรทัดยาวเกินช่องแล้วตกบรรทัด
            # (สวพ.02 บรรทัด "วันที่..../..../...." ในช่องลงนาม กลายเป็นสามบรรทัด
            #  แล้วบรรทัดที่สามไปคร่อมเส้นขอบล่างของช่อง)
            room_floor = max(room_left, 0.6) * 0.5 * 28.35
            fit_floor = min(floor, room_floor)

            width = field_width(placeholder, size, fit_floor,
                                trailing or fills_line, room_left)

            # ช่องที่ต้นฉบับเว้นไว้ด้วยแท็บ ต้องกว้างเท่าระยะที่แท็บเดินจริง
            # ไม่งั้นคำที่อยู่หลังแท็บ (เช่น "วันที่") ขยับมาชิดซ้ายกว่าต้นฉบับหลายเซนติเมตร
            if '\t' in placeholder:
                width = '%scm' % num(max(tab_gap(), 0.3))

            # ช่องท้ายบรรทัดในแถวที่ Word วาดเส้นไว้ ลากให้จบตรงปลายเส้นพอดี
            if trailing:
                edge = rule_end(cursor_cm)
                if edge > cursor_cm + 0.3:
                    width = '%scm' % num(edge - cursor_cm)

            # ช่องถัดไปเป็นจุดไข่ปลาที่คั่นด้วยช่องว่างล้วน และรวมกันแล้วเกินบรรทัด
            # แปลว่ามันต้องตกไปบรรทัดใหม่แน่ ๆ เส้นนี้จึงลากจนสุดบรรทัดเหมือนต้นฉบับ
            # ไม่งั้นจะเหลือที่ว่างค้างท้ายบรรทัดแล้วเห็นเป็นเส้นสั้นยาวสลับกัน
            cursor_cm += float(width[:-2])
            # ช่องยาว ๆ คือบรรทัดให้เขียนข้อความ ชิดซ้ายอ่านง่ายกว่าจัดกลาง
            align = ", 'left'" if float(width[:-2]) >= 6 else ''
            pieces.append("{fill(%s, '%s'%s)}" % (js_string(fid), width, align))
        last = stop_at
    pieces.append(emit_text(last, len(text)))

    body = ''.join(pieces)

    # ย่อหน้าที่จัดขอบสองข้างและมีช่องกรอก ต้องเปลี่ยนเป็นชิดซ้าย
    # ใน Word เส้นประเป็นตัวอักษรที่ตัดข้ามบรรทัดได้ ช่องว่างจึงไม่ถูกยืด
    # แต่ช่องกรอกบนเว็บเป็น inline-block ที่ตัดไม่ได้ พอตกไปบรรทัดใหม่
    # justify จะยืดข้อความที่เหลือจนห่างผิดปกติ ("1.        ชื่อโครงการวิจัย")
    # ย่อหน้าที่จัดกึ่งกลางหรือชิดขวาไม่มีปัญหานี้ ห้ามไปแตะ
    if style.get('textAlign') == 'justify' and '{fill(' in body:
        del style['textAlign']

    style = anchored(style)
    attrs = ' style=' + style_literal(style) if style else ''
    # has-rule = แถวนี้มีเส้นที่ Word วาดไว้แล้ว ช่องกรอกจึงห้ามวาดเส้นของตัวเองซ้ำ
    klass = 'gen-p has-rule' if rules else 'gen-p'
    return f'{indent}<{box_tag} className="{klass}"{attrs}>{body}</{box_tag}>'


def shd_fill(holder) -> str | None:
    """สีพื้นจาก w:shd ที่อยู่ใน holder (tcPr หรือ pPr) — ไม่มีหรือ auto คืน None"""
    if holder is None:
        return None
    try:
        from docx.oxml.ns import qn
        shd = holder.find(qn('w:shd'))
        if shd is None:
            return None
        fill = shd.get(qn('w:fill'))
        if not fill or fill.lower() in ('auto', 'ffffff'):
            return None
        return f'#{fill.lstrip("#")}'
    except Exception:
        return None


def cell_fill_color(cell) -> str | None:
    """สีพื้นหลังช่องจาก w:shd (เช่นหัวตาราง BDD6EE) — ไม่มีหรือ auto คืน None"""
    try:
        return shd_fill(cell._tc.tcPr)
    except Exception:
        return None


def para_fill_color(par: Paragraph) -> str | None:
    """สีพื้นหลังที่ตั้งไว้ระดับย่อหน้า

    Word วาดทับสีของช่องตาราง แถว "รวมเงินทั้งสิ้น" ของใบสำคัญรับเงินตั้งช่องเป็น
    เขียวแต่ตั้งย่อหน้าเป็นส้ม สิ่งที่เห็นจริงคือส้ม
    """
    try:
        return shd_fill(par._p.find(_w('pPr')))
    except Exception:
        return None


def table_col_widths_cm(table: Table) -> list:
    """ความกว้างคอลัมน์จาก tblGrid (หน่วย DXA → cm) — ใช้ล็อกสัดส่วนตารางให้ตรง Word

    ถ้าผลรวมกว้างกว่าพื้นที่กระดาษ (ขอบซ้าย–ขวา) จะย่อสัดส่วนให้พอดีหน้า
    ไม่งั้นตารางล้นขอบ / เส้นขาด / ดูเหมือนถูกตัดครึ่ง
    """
    from docx.oxml.ns import qn
    try:
        grid = table._tbl.tblGrid
    except Exception:
        return []
    if grid is None:
        return []
    widths = []
    for col in grid.gridCol_lst:
        raw = col.get(qn('w:w'))
        if raw is None:
            continue
        # DXA = 1/20 pt ; 1 cm ≈ 567 DXA
        widths.append(int(raw) / 567.0)
    if not widths:
        return []
    total = sum(widths)
    content_w = float(_CTX.get('content_w_cm') or 16.0)
    # เหลือนิดหน่อยกันเส้นขอบ / ความคลาดเคลื่อน
    fit = max(content_w - 0.05, 1.0)
    if total > fit:
        scale = fit / total
        widths = [w * scale for w in widths]
    elif total >= fit * TABLE_FILL_MIN:
        # ตารางเนื้อหาที่กว้างเกือบเต็มอยู่แล้ว ให้ยืดจนเต็มพื้นที่พิมพ์
        #
        # Word ตั้ง tblW เป็น auto ไว้เยอะมาก แล้วปล่อยความกว้างตามที่คนลากไว้
        # ตอนพิมพ์ลงกระดาษดูไม่ออก แต่บนจอเห็นชัดว่าตารางจบก่อนขอบขวา
        # (สารบัญของ สวพ.04 กว้าง 14.65cm ในพื้นที่ 17.05cm ขาดไป 2.4cm)
        #
        # ยืดเฉพาะตัวที่กว้างเกินเกณฑ์อยู่แล้ว ตารางเล็ก ๆ ที่ใช้จัดวางบล็อกลงนาม
        # (เช่นตาราง 8.22cm ในใบเดียวกัน) ต้องคงขนาดเดิม ไม่งั้นจะกลายเป็นยืดผิดรูป
        scale = fit / total
        widths = [w * scale for w in widths]
    return [round(w, 3) for w in widths]


def table_has_visible_borders(table: Table) -> bool:
    """ตารางข้อมูลมีเส้นขอบหรือไม่

    tblBorders ที่เขียนไว้ในตารางเองมีน้ำหนักมากกว่าสไตล์เสมอ ต้องดูก่อน
    ตารางที่ใช้สไตล์ "Table Grid" แต่สั่ง none ไว้ทุกด้าน Word ไม่วาดเส้นให้
    (กรอบวางโลโก้บนหน้าปกเป็นแบบนี้ ถ้าดูสไตล์ก่อนจะมีเส้นตารางโผล่มาเกิน)
    """
    from docx.oxml.ns import qn
    try:
        tblPr = table._tbl.tblPr
        borders = tblPr.find(qn('w:tblBorders')) if tblPr is not None else None
    except Exception:
        borders = None

    if borders is not None:
        edges = [edge.get(qn('w:val')) for edge in borders]
        if edges:
            return any(val and val not in ('nil', 'none') for val in edges)

    style_name = (table.style.name if table.style is not None else '') or ''
    return 'Grid' in style_name or ('Table' in style_name and 'Normal' not in style_name)


# ชนิดเส้นของ Word -> ชนิดเส้นของ CSS (ที่เหลือใช้ solid)
BORDER_STYLE = {
    'dashed': 'dashed', 'dashSmallGap': 'dashed', 'dotted': 'dotted',
    'double': 'double', 'thickThinSmallGap': 'double',
}


def cell_border_css(cell) -> dict:
    """เส้นขอบที่ตั้งไว้ที่ตัวช่องเอง (w:tcBorders) -> สไตล์ CSS ของช่องนั้น

    บางเอกสารตั้ง tblBorders เป็น none ทุกด้าน แล้วไปวาดเส้นทีละช่องแทน
    ถ้าไม่อ่านตรงนี้ ตารางจะออกมาไม่มีเส้นเลยทั้งที่ต้นฉบับมี
    """
    from docx.oxml.ns import qn

    out = {}
    try:
        tcPr = cell._tc.tcPr
        borders = tcPr.find(qn('w:tcBorders')) if tcPr is not None else None
    except Exception:
        borders = None
    if borders is None:
        return out

    for side, key in (('top', 'borderTop'), ('left', 'borderLeft'),
                      ('bottom', 'borderBottom'), ('right', 'borderRight')):
        node = borders.find(qn('w:' + side))
        if node is None:
            continue
        val = node.get(qn('w:val'))
        if not val or val in ('nil', 'none'):
            out[key] = 'none'
            continue
        try:
            # w:sz นับเป็นหนึ่งในแปดของพอยต์
            pt = max(int(node.get(qn('w:sz')) or 4) / 8.0, 0.5)
        except (TypeError, ValueError):
            pt = 0.5
        color = node.get(qn('w:color')) or 'auto'
        color = '#000' if color.lower() in ('auto', '') else '#' + color.lstrip('#')
        out[key] = '%spt %s %s' % (num(pt), BORDER_STYLE.get(val, 'solid'), color)
    return out


def table_indent_cm(table: Table) -> float:
    """ระยะเยื้องซ้ายของตารางจาก tblInd (หน่วย DXA -> cm)"""
    from docx.oxml.ns import qn
    try:
        tblPr = table._tbl.tblPr
        node = tblPr.find(qn('w:tblInd')) if tblPr is not None else None
        if node is None or node.get(qn('w:type')) not in (None, 'dxa'):
            return 0.0
        return int(node.get(qn('w:w')) or 0) / 567.0
    except Exception:
        return 0.0


def build_table(table: Table, counter, fields_by_par: dict, indent: str,
                page_of=None) -> tuple:
    """โครงตาราง คืน (หัวตาราง, แถว, ท้ายตาราง, ตัวนับ)

    counter ต้องเดินให้ตรงกับ _walk ของ form_fields เป๊ะ ๆ รวมช่องที่ผสาน
    ซึ่ง python-docx คืนซ้ำมาหลายครั้ง ไม่งั้น paragraph_index จะชี้ผิดย่อหน้า

    สำคัญ: ใช้ object ของ _tc เป็นคีย์ ไม่ใช้ id(_tc)
    เพราะ id() ของอ็อบเจ็กต์ที่ถูก GC ไปแล้วอาจถูก recycle ทำให้ใส่ rowSpan ผิด

    ย่อหน้าในช่องถูกแยกเก็บตามหน้าที่ Word จัดไว้ (page_of) เพื่อให้ตัดตาราง
    คาบหน้าได้ถึงกลางแถว ถ้าไม่ส่ง page_of มา ทุกย่อหน้าจะอยู่กลุ่มเดียวกัน
    (ใช้กับตารางซ้อนในช่อง ซึ่งตัดหน้าไม่ได้อยู่แล้ว)
    """
    # ตารางที่ใช้จัดหน้าเฉย ๆ ไม่มีเส้นขอบ ต้องแยกจากตารางข้อมูลจริง
    css = 'gen-table' if table_has_visible_borders(table) else 'gen-table plain'

    col_widths = table_col_widths_cm(table)
    table_attrs = ''
    colgroup = []
    if col_widths:
        total = round(sum(col_widths), 3)
        content_w = float(_CTX.get('content_w_cm') or 16.0)
        left_cm = table_indent_cm(table)
        # ตารางที่ Word ตั้งไว้แคบกว่าหน้ากระดาษชัดเจน ต้องคงความกว้างจริงไว้
        # ถ้ายืดเต็มหน้า เนื้อในช่อง (เช่นโลโก้ที่จัดกึ่งกลาง) จะเลื่อนไปหลายเซนติเมตร
        if total < content_w - 0.5:
            style = {'tableLayout': 'fixed', 'width': '%scm' % num(total)}
            if left_cm:
                style['marginLeft'] = '%scm' % num(left_cm)
            table_attrs = ' style=' + style_literal(style)
        else:
            # ใช้ % ของความกว้างตาราง + width 100% ของพื้นที่หน้า — ไม่ล้นขอบ
            table_attrs = (
                " style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}"
            )
        colgroup.append(f'{indent}  <colgroup>')
        for w in col_widths:
            pct = round(100.0 * w / total, 2) if total else 0
            colgroup.append(f'{indent}    <col style={{{{ width: \'{num(pct)}%\' }}}} />')
        colgroup.append(f'{indent}  </colgroup>')

    head = [f'{indent}<table className="{css}"{table_attrs}>'] + colgroup + [f'{indent}  <tbody>']
    tail = [f'{indent}  </tbody>', f'{indent}</table>']

    rows = []
    for r_index, row in enumerate(table.rows):
        try:
            cells = list(row.cells)
        except (IndexError, ValueError):
            continue

        entries = []
        c_index = 0
        while c_index < len(cells):
            cell = cells[c_index]
            span = 1
            while c_index + span < len(cells) and cells[c_index + span]._tc is cell._tc:
                span += 1

            # ที่ว่างสำหรับช่องกรอกในช่องนี้ = ความกว้างคอลัมน์ที่ครอบ ลบระยะขอบใน
            # ต้องสลับค่าใน _CTX ชั่วคราว เพราะ field_width อ่านจากที่นั่น
            outer_w = _CTX.get('content_w_cm')
            if col_widths:
                span_w = sum(col_widths[c_index:c_index + span])
            else:
                span_w = float(outer_w or 16.0)
            _CTX['content_w_cm'] = max(span_w - CELL_PAD_CM * 2, 1.2)

            by_page = {}
            try:
                for block in iter_block_items(cell):
                    if isinstance(block, Paragraph):
                        page = page_of(counter[0]) if page_of else None
                        body = render_paragraph(block, counter[0], fields_by_par,
                                                indent + '        ')
                        by_page.setdefault(page, []).append(body)
                        counter[0] += 1
                    elif isinstance(block, Table):
                        page = page_of(counter[0]) if page_of else None
                        sub, counter = render_table(block, counter, fields_by_par,
                                                    indent + '        ')
                        by_page.setdefault(page, []).append(sub)
            finally:
                _CTX['content_w_cm'] = outer_w

            # ช่องที่ผสานแนวนอน python-docx คืนซ้ำ span ครั้ง ตัวนับต้องเดินตาม
            for _ in range(span - 1):
                for block in iter_block_items(cell):
                    if isinstance(block, Paragraph):
                        counter[0] += 1

            attrs = []
            if span > 1:
                attrs.append(f'colSpan={{{span}}}')
            fill = cell_fill_color(cell)
            # แถวแรกของตารางข้อมูล = หัวตาราง (แม้ Word ไม่ใส่สีพื้น)
            # ตาราง plain ใช้จัดหน้า ไม่บังคับเป็น th
            is_header = bool(fill) or (r_index == 0 and 'plain' not in css)

            look = {}
            if fill:
                look['backgroundColor'] = fill
            # เส้นที่ตั้งไว้ที่ตัวช่องเอง ต้องชนะเส้นตั้งต้นของตาราง
            look.update(cell_border_css(cell))
            if look:
                attrs.append('style=' + style_literal(look))

            entries.append({
                'tc': cell._tc,
                'tag': 'th' if is_header else 'td',
                'attrs': (' ' + ' '.join(attrs)) if attrs else '',
                'pages': by_page,
            })
            c_index += span

        rows.append({'cells': entries})

    return head, rows, tail, counter


def emit_rows(rows, indent: str, wanted=None) -> list:
    """แปลงแถวเป็นบรรทัด HTML เลือกเฉพาะหน้าที่ต้องการ

    แถวที่กินหลายหน้าจะกลายเป็นหลาย <tr> ช่องไหนไม่มีเนื้อหาในหน้านั้นก็เว้นว่างไว้
    rowSpan คิดแยกรายหน้า เพราะช่องที่ผสานข้ามหน้าต้องขึ้นกรอบใหม่ในหน้าถัดไป
    """
    out = []
    seen = {}   # (ช่อง, หน้า) -> [ตำแหน่งบรรทัด, จำนวนแถว, แท็ก]
    for row in rows:
        pages = sorted({p for cell in row['cells'] for p in cell['pages']},
                       key=lambda x: (x is None, x))
        if not pages:
            pages = [None]
        if wanted is not None:
            pages = [p for p in pages if p in wanted]
        if not pages:
            continue

        for page in pages:
            out.append(f'{indent}    <tr>')
            for cell in row['cells']:
                key = (cell['tc'], page)
                prev = seen.get(key)
                if prev is not None:
                    # ช่องเดียวกันโผล่ในแถวถัดมา = ผสานแนวตั้ง
                    prev[1] += 1
                    continue
                seen[key] = [len(out), 1, cell['tag']]
                out.append(f'{indent}      <{cell["tag"]}{cell["attrs"]}>')
                body = cell['pages'].get(page)
                out.extend(body or [f'{indent}        <p className="gen-p gen-blank" />'])
                out.append(f'{indent}      </{cell["tag"]}>')
            out.append(f'{indent}    </tr>')

    # เติม rowSpan ให้ช่องที่ผสานแนวตั้งจริง ๆ เท่านั้น
    for meta in seen.values():
        line_no, count, tag = meta
        if count > 1 and f'<{tag}' in out[line_no]:
            out[line_no] = out[line_no].replace(f'<{tag}', f'<{tag} rowSpan={{{count}}}', 1)
    return out


def render_table(table: Table, counter, fields_by_par: dict, indent: str) -> tuple:
    """ตารางทั้งก้อนเป็นสตริงเดียว — ใช้กับตารางซ้อนที่อยู่ในช่อง ตัดหน้าไม่ได้อยู่แล้ว"""
    head, rows, tail, counter = build_table(table, counter, fields_by_par, indent)
    return '\n'.join(head + emit_rows(rows, indent) + tail), counter


def table_page_parts(table: Table, counter, fields_by_par: dict, indent: str,
                     page_of, whole: bool = False) -> tuple:
    """ตารางแยกเป็นก้อนละหน้า คืน ([(หน้า, เนื้อหา), ...], ตัวนับ)

    Word ตัดตารางยาวแล้วเดินต่อหน้าใหม่ ถ้าไม่ทำตาม หน้านั้นจะสูงเกินกระดาษ
    และย่อหน้าว่างที่เหลือจะถูกดันไปกองอยู่หัวหน้าถัดไป

    ทุกก้อนซ้ำ <table> กับ <colgroup> ใหม่ เพื่อให้สัดส่วนคอลัมน์และเส้นขอบเหมือนกัน
    """
    head, rows, tail, counter = build_table(table, counter, fields_by_par, indent, page_of)
    pages = sorted({p for r in rows for c in r['cells'] for p in c['pages']
                    if p is not None})
    # whole = เอาทั้งตารางเป็นก้อนเดียว (รอบวัดความสูง และรอบใช้ผังที่วัดได้)
    # ตารางจะถูกตัดตามผลวัดทีหลังด้วย split_table_html แทน
    if whole or not pages:
        page = pages[0] if pages else page_of(counter[0])
        return [(page, '\n'.join(head + emit_rows(rows, indent) + tail))], counter

    parts = []
    for page in pages:
        body = emit_rows(rows, indent, {page})
        if body:
            parts.append((page, '\n'.join(head + body + tail)))
    return parts, counter


ROW_RE = re.compile(r'^(\s*)<tr>$')


def split_table_html(body: str, starts) -> list:
    """ตัดตารางหนึ่งก้อนออกเป็นหลายก้อนตามแถวที่กำหนด

    starts คือดัชนีแถวที่ให้เริ่มก้อนใหม่ ทุกก้อนได้หัวตาราง <table>/<colgroup>
    ชุดเดิมไปด้วย เส้นขอบกับสัดส่วนคอลัมน์จึงเหมือนกันทั้งหมด
    """
    lines = body.split('\n')
    spans = []          # (บรรทัดเริ่ม, บรรทัดจบ) ของแต่ละ <tr>
    depth = 0
    at = None
    for index, line in enumerate(lines):
        text = line.strip()
        if text == '<tr>':
            if depth == 0:
                at = index
            depth += 1
        elif text == '</tr>':
            depth -= 1
            if depth == 0 and at is not None:
                spans.append((at, index + 1))
                at = None
    if not spans or not starts:
        return [body]

    head = lines[:spans[0][0]]
    tail = lines[spans[-1][1]:]
    marks = sorted({0} | {n for n in starts if 0 < n < len(spans)})

    parts = []
    for order, first in enumerate(marks):
        last = marks[order + 1] if order + 1 < len(marks) else len(spans)
        rows = []
        for row in spans[first:last]:
            rows.extend(lines[row[0]:row[1]])
        if rows:
            parts.append('\n'.join(head + rows + tail))
    return parts or [body]


# ---------------------------------------------------------------- ทั้งเอกสาร

def with_label_fill(body: str, par: Paragraph, field: dict) -> str:
    """เติมเส้นกรอกท้ายป้ายที่ลงท้ายด้วยทวิภาค ยาวถึงสุดบรรทัด

    ความกว้างคิดจากที่เหลือบนบรรทัดหลังตัวป้าย ถ้าเหลือไม่ถึง 3cm ให้เส้นยาว 3cm
    แล้วปล่อยให้ตกไปบรรทัดใหม่ ดีกว่าเส้นสั้นจนเขียนไม่ได้
    """
    close = body.rfind('</')
    if close < 0:
        return body
    _, dominant = run_map(par)
    style = para_style(par, dominant)
    size = dominant[0] or float(_CTX.get('body_pt') or 16.0)
    used = width_cm(fix_thai_pua(par.text).rstrip(), size, bool(dominant[1]))
    room = (float(_CTX.get('content_w_cm') or 16.0) - used
            - style_cm(style.get('marginLeft')) - style_cm(style.get('paddingLeft'))
            - max(style_cm(style.get('textIndent')), 0.0) - 0.8)
    width = max(room, 3.0)
    return (body[:close]
            + "{' '}{fill(%s, '%scm', 'left')}" % (js_string(field['id']), num(width))
            + body[close:])


def unwrap_inline_sdt(doc) -> int:
    """แกะ content control ที่อยู่กลางย่อหน้า (w:p > w:sdt > w:r) ออกเหลือแต่ run ข้างใน

    python-docx คืนเฉพาะ run ที่เป็นลูกตรงของย่อหน้า ข้อความในตัวควบคุมจึงหายจากหน้ากระดาษ
    เช่นหัวตารางผู้รับผิดชอบและข้อ 2-3 ของข้อเสนอโครงการวิจัย (ทุนส่วนตัว)
    แก้แค่สำเนาในหน่วยความจำของตัวสร้างหน้ากระดาษ ไม่ได้บันทึกกลับไฟล์ .docx
    """
    from docx.oxml.ns import qn
    count = 0
    while True:
        inline = [s for s in doc.element.body.iter(qn('w:sdt')) if s.getparent().tag == qn('w:p')]
        if not inline:
            return count
        for sdt in inline:
            content = sdt.find(qn('w:sdtContent'))
            parent = sdt.getparent()
            position = parent.index(sdt)
            for offset, child in enumerate(list(content) if content is not None else []):
                parent.insert(position + offset, child)
            parent.remove(sdt)
            count += 1


def walk_blocks(parent, counter, fields_by_par, indent, page_of, chunks, whole=False):
    """ไล่บล็อกระดับบนสุด แล้วตัดหน้าใหม่ตามที่ Word แบ่งจริง

    ตารางที่คาบสองหน้าจะถูกแยกเป็นก้อนละหน้าตามที่ Word ตัด ไม่ยัดไว้หน้าเดียว
    """
    for block in iter_block_items(parent):
        if isinstance(block, Paragraph):
            page = page_of(counter[0])
            own = fields_by_par.get(counter[0], [])
            body = render_paragraph(block, counter[0], fields_by_par, indent)
            # ลำดับย่อหน้า (เดียวกับ paragraph_index ของ form_fields) ให้หน้าเว็บเลือกจุดขึ้นหน้าใหม่ได้
            # ตัวเขียนไฟล์ Word ใส่ "ขึ้นหน้าใหม่" ให้ย่อหน้าลำดับเดียวกัน (ดู form_style.py)
            body = FIRST_TAG_RE.sub(lambda m: m.group(1) + ' data-pi="%d"' % counter[0], body, count=1)
            # ป้าย "โครงการ :" ที่ต้นฉบับไม่มีที่ให้กรอก (ช่อง l000) — เส้นกรอกต่อท้ายป้ายในบรรทัดเดียวกัน
            for field in own:
                if field.get('kind') == 'label' and field.get('input') != 'textarea':
                    body = with_label_fill(body, block, field)
            chunks.append((page, body))
            # หัวข้อที่ต้องเขียนเนื้อหา (s000) และป้ายรายละเอียดยาว (l000 ชนิด textarea)
            # วางพื้นที่เขียนต่อจากย่อหน้านั้น ตรงกับที่ตัวเขียนกลับใส่เนื้อหาลงไฟล์ Word
            # แยกเป็นบล็อกของตัวเอง ไม่ยัดไว้ในย่อหน้า เพราะอาจเป็นย่อหน้าเลขข้อ
            # ที่มีระยะเยื้องแบบแขวนอยู่ พื้นที่เขียนจะเยื้องตามจนแคบ
            for field in own:
                long_label = field.get('kind') == 'label' and field.get('input') == 'textarea'
                if field.get('kind') == 'section' or long_label:
                    chunks.append((page, "%s<div className=\"gen-p gen-section\">{area(%s, %s)}</div>"
                                   % (indent, js_string(field['id']),
                                      js_string('2cm' if long_label else '3cm'))))
            counter[0] += 1
        elif isinstance(block, Table):
            parts, counter = table_page_parts(block, counter, fields_by_par, indent,
                                              page_of, whole)
            chunks.extend(parts)
    return counter


HEADER = '''import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * %(title)s
 *
 * สร้างจากไฟล์ %(source)s ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ %(fingerprint)s — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ %(paper)s ขอบ บน%(mt)s ขวา%(mr)s ล่าง%(mb)s ซ้าย%(ml)s
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('%(w)s', '%(h)s', '%(mt)s', '%(mr)s', '%(mb)s', '%(ml)s', '%(fs)s')

function %(name)s(props: PaperFormProps) {
  const { %(kit)s } = fieldKit(props)

  return (
    <>
'''

FOOTER = '''    </>
  )
}

export default %(name)s
'''


def read_page_header(section):
    """ส่วนหัวกระดาษ คืน (ย่อหน้าที่ต้องวาด, ระยะจากขอบบนcm, ความสูงcm)

    เอาชุดแรกที่มีข้อความจริง — ใบที่ตั้งหัวเฉพาะหน้าแรกไว้ จะไม่มีข้อความใน
    ส่วนหัวปกติ และกลับกัน ถ้าไม่เลือกแบบนี้จะได้หัวเปล่ามาแทนหัวจริง
    """
    holders = [h for h in (section.first_page_header, section.header) if h is not None]
    for holder in holders:
        pars = [p for p in holder.paragraphs if p.text.strip()]
        if not pars:
            continue
        gap = section.header_distance
        gap = cm(gap.emu) if gap is not None else 1.25
        single = float(_CTX.get('single_line') or 1.331)
        height = 0.0
        for par in pars:
            _, dominant = run_map(par)
            size = dominant[0] or _CTX.get('body_pt') or 16.0
            height += size * single / 72 * 2.54
            # ระยะเว้นบน/ล่างของย่อหน้าในส่วนหัวก็กินที่จริง ถ้าไม่นับ เนื้อหาจะเริ่ม
            # สูงกว่าต้นฉบับราวสามมิลลิเมตร แล้วตราครุฑจะไปเฉี่ยวบรรทัด "ส่วนราชการ"
            style = para_style(par, dominant)
            height += style_cm(style.get('marginTop')) + style_cm(style.get('marginBottom'))
        return pars, gap, height
    return [], 0.0, 0.0


# แท็กเปิดตัวแรกของบล็อก ใช้แทรก data-wp ตอนสร้างไฟล์รอบวัด
FIRST_TAG_RE = re.compile(r'^(\s*<[A-Za-z][A-Za-z0-9]*)')


def apply_page_plan(chunks, plan) -> list:
    """เอาผังหน้าที่วัดได้มาแทนเลขหน้าของ Word คืน [(หน้าใหม่, เนื้อหา, หน้าของ Word)]

    assign บอกว่าบล็อกที่เท่าไรอยู่หน้าไหน ส่วน splits บอกว่าตารางก้อนไหน
    ต้องตัดที่แถวใดบ้าง ก้อนที่ตัดออกมาจะไล่หน้าถัดกันไปทีละหน้า

    เลขหน้าเดิมของ Word ต้องติดไปด้วย เพราะตอนตัดบรรทัดว่างต้นหน้าต้องรู้ว่า
    จุดตัดนั้นมาจากต้นฉบับหรือมาจากการวัดความสูง
    """
    assign = plan.get('assign') or []
    splits = {int(k): v for k, v in (plan.get('splits') or {}).items()}

    out = []
    for index, (word_page, body) in enumerate(chunks):
        page = assign[index] if index < len(assign) else (out[-1][0] if out else 1)
        rows = splits.get(index)
        if rows:
            for step, part in enumerate(split_table_html(body, rows)):
                out.append((page + step, part, word_page))
        else:
            out.append((page, body, word_page))
    return out


def generate(path: str, name: str, title: str, pagemap, plan=None, flow=False):
    """สร้างหน้ากระดาษเว็บของเอกสารหนึ่งใบ

    flow=True  คืนไฟล์แบบหน้าเดียวยาว ตารางไม่ตัด — ใช้ตอนวัดความสูงรอบแรก
    plan       ผังหน้าที่วัดได้ {'assign': [เลขหน้าของแต่ละบล็อก],
                                'splits': {ดัชนีบล็อก: [แถวที่ขึ้นก้อนใหม่]}}
               ถ้าไม่ส่งมาจะใช้จุดตัดหน้าของ Word ตามเดิม
    """
    doc = Document(path)
    section = doc.sections[0]

    defaults = read_doc_defaults(doc)
    body_pt = body_font_pt(doc)
    # ถ้าในเอกสารมีตัว 16pt เป็นหลัก ให้ใช้ค่านั้น ไม่ใช่ docDefaults 11–12pt
    _CTX['body_pt'] = body_pt
    # ขนาดที่สไตล์ Normal ประกาศไว้ ใช้เป็นค่าสืบทอดของย่อหน้าที่ไม่ระบุขนาดเอง
    _CTX['normal_pt'] = defaults['body_pt']
    # ระยะบรรทัดเดี่ยวขึ้นกับฟอนต์ที่เอกสารนี้ใช้ ไม่ใช่ค่าเดียวทุกใบ
    _CTX['single_line'] = doc_single_line(doc)
    # กฎการนับเลขข้อ/บุลเล็ต ต้องโหลดใหม่ทุกใบ และล้างตัวนับไม่ให้ค้างจากใบก่อน
    _CTX['numbering'] = read_numbering(doc)
    _CTX['num_counters'] = {}
    # รูปในเอกสารคัดออกมาไว้ใน public/form-images/<ชื่อคอมโพเนนต์>/
    # ตัวแปลสีของรูปทรงต้องอ่านธีมจากเอกสารใบนี้ ล้างของใบก่อนออกก่อน
    _CTX['doc'] = doc
    _CTX['name'] = name
    _CTX.pop('theme', None)
    _CTX['images'] = extract_images(doc, os.path.join(IMG_ROOT, name), IMG_WEB + '/' + name)
    _CTX['line_mult'] = defaults['line_mult']
    _CTX['space_after_pt'] = defaults['space_after_pt']
    _CTX['content_w_cm'] = max(
        cm(section.page_width.emu) - cm(section.left_margin.emu) - cm(section.right_margin.emu),
        8.0,
    )

    fields = detect_form_fields(doc)
    fields_by_par = {}
    for f in fields:
        fields_by_par.setdefault(f['paragraph_index'], []).append(f)

    # ต้องทำหลังสแกนช่องกรอกเท่านั้น — ตัวสแกนกับตัวเขียนกลับของ backend ไม่ได้แกะ
    # ถ้าแกะก่อน ลำดับช่องว่าง/ช่องติ๊กในย่อหน้าอาจเลื่อน ลายนิ้วมือจะไม่ตรงกับ backend
    unwrap_inline_sdt(doc)

    # Word บอกหน้าของแต่ละย่อหน้ามา ใช้ตัดหน้าให้ตรงกับตอนพิมพ์จริง
    def page_of(index):
        return pagemap[index] if index < len(pagemap) else (pagemap[-1] if pagemap else 1)

    # ตอนวัดความสูง กับตอนใช้ผังที่วัดได้ ต้องให้ลำดับบล็อกเหมือนกันเป๊ะ
    # จึงไม่ตัดตารางตาม Word ทั้งสองรอบ ตารางจะถูกตัดตามผลวัดทีหลังแทน
    # (ห้ามทำด้วยการยัดให้ page_of คืน 1 — เลขหน้าของ Word จะหายไปด้วย
    #  แล้วตัววัดจะไม่รู้ว่าต้นฉบับตัดหน้าตรงไหน)
    chunks = []
    walk_blocks(doc, [0], fields_by_par, '        ', page_of, chunks,
                whole=bool(flow or plan))

    # ย่อหน้าที่มีรูปลอยหรือกล่องข้อความทับอยู่ไม่ใช่ย่อหน้าเปล่า แม้ไม่มีตัวอักษร
    #
    # ต้องดูที่แท็กเปิดของก้อนนั้นจริง ๆ ห้ามค้นคำว่า gen-blank แบบสตริงย่อย
    # เพราะย่อหน้าที่มีกล่องข้อความข้างในก็มีย่อหน้าว่างของตัวเองอยู่ด้วย
    # แล้วจะถูกเหมาว่าเป็นย่อหน้าเปล่าจนถูกตัดทิ้งไปทั้งก้อน
    def is_empty(item: str) -> bool:
        head = item.lstrip()
        if not head.startswith('<p className="gen-p gen-blank"'):
            return False
        return not any(tag in item for tag in ('<table', '<img', '<div'))

    while chunks and is_empty(chunks[-1][1]):
        chunks.pop()

    # ย่อช่วงย่อหน้าว่างที่ติดกันยาวเกินไป (ดู BLANK_RUN)
    #
    # ห้ามย่อช่วงที่มีรูปลอย/กล่อง/รูปทรงตามมา เพราะของพวกนั้นวางตำแหน่งเทียบกับ
    # ย่อหน้าที่มันเกาะอยู่ ถ้าย่อหน้าเลื่อนขึ้น ตราหน่วยงานก็เลื่อนตามไปคนละที่กับ Word
    if BLANK_RUN:
        # หน้าไหนมีรูป/กล่อง/รูปทรง ห้ามย่อทั้งหน้า — ของพวกนั้นวางตำแหน่งเทียบกับ
        # ย่อหน้าที่มันเกาะอยู่ ถ้าย่อหน้าเลื่อนขึ้น ตราหน่วยงานก็เลื่อนตามไปคนละที่กับ Word
        #
        # ข้อห้ามนี้ใช้เฉพาะตอนแบ่งหน้า เพราะรูปต้องไปตกตรงตำแหน่งเดิมของหน้านั้น
        # พอเป็นแผ่นเดียวยาว รูปไหลตามย่อหน้าที่มันเกาะอยู่ ไม่มีรอยต่อหน้าให้หลุด
        # ถ้ายังห้ามอยู่ ใบที่มีกล่องลงนามจะเก็บบรรทัดว่างไว้ครบ (สวพ.03 เว้น 10 บรรทัด
        # = 11cm กลางเอกสาร) กลายเป็นกระดาษโล่งคั่นกลางโดยไม่มีเหตุผล
        keep_pages = set() if flow else {
            page for page, body in chunks
            if any(tag in body for tag in ('<img', 'gen-shape', 'gen-textbox'))}

        trimmed, run = [], 0
        for page, body in chunks:
            if is_empty(body):
                run += 1
                if run > BLANK_RUN and page not in keep_pages:
                    continue
            else:
                run = 0
            trimmed.append((page, body))
        chunks = trimmed

    if flow:
        # หน้าเดียวยาว ๆ ติดเลขหน้าของ Word ไว้กับทุกบล็อก
        # ตัววัดความสูงจะได้รู้ว่าต้นฉบับตัดหน้าตรงไหน
        #
        # และทำเครื่องหมายบล็อกสุดท้ายก่อนที่ต้นฉบับจะขึ้นหน้าใหม่ไว้ด้วย
        # จุดนั้นคือรอยต่อระหว่าง "ส่วน" ของเอกสาร (จบหนังสือ -> เริ่มหน้าปกรายงาน)
        # ตอนแบ่งหน้า รอยต่อหน้าทำหน้าที่คั่นให้อยู่แล้ว พอรวมเป็นแผ่นเดียวต้องเว้นเอง
        # ไม่งั้นส่วนใหม่ไปติดท้ายส่วนก่อนจนดูอัดกันเป็นพืด
        #
        # ใส่เป็น margin-bottom ของบล็อกก่อนหน้า ไม่ใช่ margin-top ของบล็อกใหม่
        # เพราะรูปลอยคำนวณตำแหน่งจาก margin-top ของย่อหน้าที่มันเกาะอยู่
        # (ดู rise ใน float_image_tag) ถ้าไปแก้ค่านั้นทีหลัง ตราหน่วยงานจะเลื่อน
        marked = []
        for index, (page, body) in enumerate(chunks):
            attrs = ' data-wp="%d"' % page
            if index + 1 < len(chunks) and chunks[index + 1][0] != page:
                attrs += ' data-section-end="1"'
            marked.append(
                (1, FIRST_TAG_RE.sub(lambda m: m.group(1) + attrs, body, count=1), page))
        chunks = marked
    elif plan:
        chunks = apply_page_plan(chunks, plan)
    else:
        chunks = [(page, body, page) for page, body in chunks]

    # ตัดย่อหน้าว่างที่ค้างอยู่หัวหน้าใหม่
    #
    # ใน Word ย่อหน้าว่างพวกนี้ทำหน้าที่ดันเนื้อหาลงมาในกระแสเดียวกัน แต่พอมันไปตกอยู่
    # ต้นหน้าใหม่ ก็เหลือแค่ช่องว่างโล่งใต้หัวกระดาษ ผู้ใช้เลื่อนมาเจอแล้วเหมือนหน้าไม่ต่อกัน
    # (สวพ.06 หน้า 3 ว่างอยู่ 3.5cm ก่อนถึงบรรทัด "ลงชื่อ ... ผู้จ่ายเงิน")
    #
    # ต้องทำ "หลัง" จัดหน้าเสร็จเสมอ เพราะผังหน้าอาจยุบหน้าที่มีเนื้อหานิดเดียว
    # ขึ้นไปรวมกับหน้าก่อน ถ้าตัดตั้งแต่ยังไม่ยุบ บรรทัดว่างที่เคยคั่นสองบล็อกจะหายไป
    # แล้วลายเซ็นสองอันไปกองติดกัน (สวพ.09 "หัวหน้าหน่วยจัดการงานวิจัย" ชน "คณบดี")
    #
    # ตัดทุกหน้ายกเว้นหน้าแรก ซึ่งช่องว่างด้านบนเป็นระยะขอบกระดาษจริง ไม่ใช่ของค้าง
    if chunks and not flow:
        first_page = chunks[0][0]
        cleaned, current, dropping = [], None, False
        for item in chunks:
            page, body = item[0], item[1]
            if page != current:
                current = page
                dropping = page != first_page
            if dropping:
                if is_empty(body):
                    continue
                dropping = False
            cleaned.append(item)
        chunks = cleaned

    # จัดกลุ่มเป็นหน้า แต่ละหน้าเก็บทั้งเนื้อหาและเลขหน้าของ Word รายบล็อก
    pages = []
    current, marks, page_no = [], [], None
    for page, body, word_page in chunks:
        if page_no is None:
            page_no = page
        if page != page_no:
            pages.append((page_no, current, marks))
            current, marks, page_no = [], [], page
        current.append(body)
        marks.append(word_page)
    if current:
        pages.append((page_no, current, marks))

    body_text = chr(10).join(item[1] for item in chunks)
    used = [k for k in ('fill', 'area', 'tick') if f'{k}(' in body_text]

    # Word ดันเนื้อหาหลักลงมาให้พ้นส่วนหัวเสมอ ขอบบนที่ใช้จริงจึงเป็นค่าที่มากกว่า
    # ระหว่างขอบบนที่ตั้งไว้ กับตำแหน่งท้ายของส่วนหัว
    head_pars, head_gap, head_height = read_page_header(section)
    top_margin = cm(section.top_margin.emu)
    body_top = max(top_margin, head_gap + head_height) if head_pars else top_margin

    head_block = ''
    if head_pars:
        drawn = [render_paragraph(par, 8000 + n, {}, '          ')
                 for n, par in enumerate(head_pars)]
        head_block = ('        <div className="gen-head" style={{ top: %s }}>\n'
                      % js_string('%scm' % num(head_gap))
                      + '\n'.join(drawn) + '\n        </div>')

    head = HEADER % dict(
        title=title, source=os.path.basename(path), name=name, kit=', '.join(used) or 'fill',
        fingerprint=document_fingerprint(doc, fields),
        paper=f'{num(cm(section.page_width.emu))}x{num(cm(section.page_height.emu))}cm',
        w=f'{num(cm(section.page_width.emu))}cm', h=f'{num(cm(section.page_height.emu))}cm',
        mt=f'{num(body_top)}cm', mr=f'{num(cm(section.right_margin.emu))}cm',
        mb=f'{num(cm(section.bottom_margin.emu))}cm', ml=f'{num(cm(section.left_margin.emu))}cm',
        fs=f'{num(body_pt)}pt')

    body = []
    previous_wp = None
    for number, (word_page, page, page_marks) in enumerate(pages):
        # ย่อหน้าว่างที่ค้างอยู่ท้ายหน้าถูกกลืนไปกับรอยต่อหน้าใน Word อยู่แล้ว
        # ถ้าเก็บไว้ กล่องหน้ากระดาษบนเว็บจะยืดยาวเกินกระดาษจริงหลายเซนติเมตร
        while page and is_empty(page[-1]):
            page.pop()

        # ย่อหน้าว่างที่ค้างอยู่ "ต้นหน้า" ของหน้าที่สองเป็นต้นไป มีสองแบบ
        #   เศษที่ล้นมาจากหน้าก่อน — Word แสดงไว้จริง แต่บนจอกลายเป็นช่องโหว่ใหญ่
        #     เกือบหนึ่งในสามของหน้า ทำให้ผู้ใช้หาเนื้อหาไม่เจอ จึงตัดทิ้ง
        #   ช่วงบนที่ต้นฉบับตั้งใจเว้น — เช่น สวพ.05 หน้า 2 (ใบสำคัญรับเงิน)
        #     เว้นไว้ราวสี่เซนติเมตรก่อนตรามหาวิทยาลัย ต้องเก็บไว้
        #
        # แยกได้จากเลขหน้าของ Word: ถ้าบล็อกแรกของหน้านี้อยู่คนละหน้ากับบล็อก
        # สุดท้ายของหน้าก่อน แปลว่าต้นฉบับขึ้นหน้าใหม่ตรงนี้เอง ไม่ใช่เศษล้น
        started_here = bool(page_marks) and page_marks[0] != previous_wp
        if number and not started_here:
            while page and is_empty(page[0]):
                page.pop(0)
                page_marks.pop(0)

        # ที่ว่างที่กันไว้ให้กล่องข้อความ จำเป็นเฉพาะกล่องท้ายหน้า ซึ่งถ้าไม่กันไว้
        # จะยื่นออกไปนอกขอบกระดาษ ส่วนกล่องที่มีเนื้อหาตามหลังอยู่แล้ว Word ก็วาง
        # ทับเนื้อหานั้น ไม่ได้ดันอะไรลง จึงไม่ต้องกันที่ (กันไว้จะทำให้หน้ายืดเกินจริง)
        #
        # รอบวัดความสูง (flow) ห้ามถอด เพราะทั้งเอกสารอยู่หน้าเดียว ทุกกล่องจะถูก
        # นับว่า "ไม่ใช่ท้ายหน้า" แล้วความสูงที่วัดได้จะน้อยกว่าของจริงหลายเซนติเมตร
        if not flow:
            for at in range(len(page) - 1):
                page[at] = SPACER_RE.sub('', page[at])

        # หน้าที่มีแต่ย่อหน้าว่าง = กระดาษเปล่า ผู้ใช้เลื่อนผ่านแล้วงงว่าทำไมไม่มีอะไร
        if not page:
            continue
        # หน้าแรกไม่ได้อยู่หลังรอยต่อหน้า Word จึงใส่ระยะเว้นด้านบนให้ย่อหน้าแรกตามปกติ
        # ส่วนหน้าถัดไป Word กลืนระยะเว้นนั้นไปกับรอยต่อหน้า (ดู .gen-first ใน paper.css)
        body.append('      <div className="paper-page gen-page%s" '
                    'data-page="%d" style={PAGE}>'
                    % (' gen-first' if not body else '', word_page))
        body.extend(page)
        # ส่วนหัววางแบบ absolute จึงไม่กินที่ในสายเนื้อหา และต้องอยู่ท้ายสุด
        # เพื่อไม่ให้ไปเป็น :first-child แทนย่อหน้าแรกจริงของหน้า
        if head_block:
            body.append(head_block)
        body.append('      </div>')
        if page_marks:
            previous_wp = page_marks[-1]

    return head + '\n'.join(body) + '\n' + FOOTER % dict(name=name)
