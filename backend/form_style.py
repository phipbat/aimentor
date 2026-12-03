"""ปรับรูปแบบทั้งเอกสารตามที่ผู้ใช้ตั้งไว้บนหน้าเว็บ ก่อนบันทึกไฟล์ Word

ผู้ใช้เลือกได้จากแผง "จัดรูปแบบ" บนหน้ากระดาษ (FormatPanel.tsx)
    fontFamily      เปลี่ยนฟอนต์ทั้งเอกสาร
    fontScale       ย่อ/ขยายตัวอักษรทั้งเอกสารเป็นสัดส่วน (1 = ตามต้นฉบับ)
    lineSpacing     ระยะห่างบรรทัดเป็นสัดส่วน (1 = ตามต้นฉบับ)
    margins         ระยะขอบกระดาษ บน/ขวา/ล่าง/ซ้าย (ซม.)
    pageBreaks      ลำดับย่อหน้า (ตาม iter_form_paragraphs) ที่ต้องขึ้นหน้าใหม่
    fillBold/Italic/Underline   รูปแบบของข้อความที่ผู้ใช้กรอก (ใช้ใน form_writer)

ทำไมย่อ/ขยายเป็นสัดส่วน ไม่ใช่ตั้งขนาดตายตัว
    แบบฟอร์มใช้หลายขนาดปนกัน หัวเรื่อง 20pt เนื้อหา 16pt หมายเหตุ 14pt ถ้าตั้งเป็นขนาดเดียว
    หัวเรื่องจะเล็กเท่าเนื้อหา คูณเป็นสัดส่วนจึงคงลำดับความสำคัญของข้อความไว้ได้

ฟอนต์สัญลักษณ์ (Wingdings/Symbol) ไม่ถูกเปลี่ยน — ช่องติ๊กและบุลเล็ตเก็บเป็นรหัสของฟอนต์นั้น
ถ้าเปลี่ยนฟอนต์ ช่องสี่เหลี่ยมจะกลายเป็นตัวอักษรมั่ว ๆ
"""

from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm

# ฟอนต์ที่ยอมให้เลือก — ต้องตรงกับรายการใน FormatPanel.tsx
FONTS = ("TH SarabunPSK", "TH SarabunIT๙", "TH Sarabun New", "Angsana New", "Cordia New", "Browallia New")
SYMBOL_FONTS = ("wingdings", "wingdings 2", "wingdings 3", "symbol", "webdings")
FONT_SCALE_RANGE = (0.7, 1.5)
LINE_SPACING_RANGE = (0.7, 2.0)
MARGIN_RANGE_CM = (0.0, 6.0)
SIDES = ("top", "right", "bottom", "left")
_THEME_FONT_ATTRS = ("w:asciiTheme", "w:hAnsiTheme", "w:eastAsiaTheme", "w:cstheme")


def clean_layout(raw) -> dict:
    """กรองค่าที่ส่งมาจากหน้าเว็บ เก็บเฉพาะค่าที่ใช้ได้และต่างจากต้นฉบับ"""
    if not isinstance(raw, dict):
        return {}
    layout = {}

    font = str(raw.get("fontFamily") or "").strip()
    if font in FONTS:
        layout["fontFamily"] = font

    for key, (low, high) in (("fontScale", FONT_SCALE_RANGE), ("lineSpacing", LINE_SPACING_RANGE)):
        try:
            value = float(raw.get(key))
        except (TypeError, ValueError):
            continue
        if low <= value <= high and abs(value - 1) > 0.001:
            layout[key] = round(value, 3)

    margins = raw.get("margins")
    if isinstance(margins, dict):
        try:
            sides = {side: float(margins[side]) for side in SIDES}
        except (KeyError, TypeError, ValueError):
            sides = None
        if sides and all(MARGIN_RANGE_CM[0] <= value <= MARGIN_RANGE_CM[1] for value in sides.values()):
            layout["margins"] = {side: round(value, 2) for side, value in sides.items()}

    breaks = raw.get("pageBreaks")
    if isinstance(breaks, list):
        numbers = sorted({int(item) for item in breaks
                          if isinstance(item, (int, float)) and not isinstance(item, bool) and item >= 0})
        if numbers:
            layout["pageBreaks"] = numbers[:500]

    for key in ("fillBold", "fillItalic", "fillUnderline"):
        if raw.get(key) is True:
            layout[key] = True
    return layout


def fill_style(layout) -> dict:
    """รูปแบบของข้อความที่ผู้ใช้กรอก {bold, italic, underline}"""
    layout = layout or {}
    return {name: True for name, key in (("bold", "fillBold"), ("italic", "fillItalic"),
                                         ("underline", "fillUnderline")) if layout.get(key)}


def _roots(doc) -> list:
    """ส่วนของไฟล์ที่มีรูปแบบตัวอักษร: เนื้อหา สไตล์ numbering และหัว/ท้ายกระดาษ"""
    roots = [doc.element.body, doc.styles.element]
    try:
        roots.append(doc.part.numbering_part.element)
    except Exception:
        pass
    for section in doc.sections:
        for part in (section.header, section.footer, section.first_page_header,
                     section.first_page_footer, section.even_page_header, section.even_page_footer):
            try:
                # _has_definition ไม่สร้างหัวกระดาษใหม่ ต่างจาก _element ที่สร้างให้ถ้ายังไม่มี
                if part._has_definition:
                    roots.append(part._element)
            except Exception:
                continue
    return roots


def _set_font(props, font: str) -> None:
    fonts = props.find(qn("w:rFonts"))
    if fonts is not None:
        current = (fonts.get(qn("w:ascii")) or fonts.get(qn("w:cs")) or "").strip().lower()
        if current in SYMBOL_FONTS:
            return
    else:
        fonts = OxmlElement("w:rFonts")
        style = props.find(qn("w:rStyle"))
        # rFonts ต้องอยู่ต่อจาก rStyle ตามลำดับ schema ไม่งั้น Word บางรุ่นแจ้งว่าไฟล์เสีย
        if style is not None:
            style.addnext(fonts)
        else:
            props.insert(0, fonts)
    for attr in _THEME_FONT_ATTRS:
        # ฟอนต์จากธีมมีสิทธิ์เหนือชื่อฟอนต์ที่ตั้งตรง ๆ ต้องเอาออก
        if fonts.get(qn(attr)) is not None:
            del fonts.attrib[qn(attr)]
    for attr in ("w:ascii", "w:hAnsi", "w:cs", "w:eastAsia"):
        fonts.set(qn(attr), font)


def _scale_size(props, scale: float) -> None:
    for tag in ("w:sz", "w:szCs"):
        size = props.find(qn(tag))
        if size is None:
            continue
        try:
            value = int(size.get(qn("w:val")))
        except (TypeError, ValueError):
            continue
        size.set(qn("w:val"), str(max(2, int(round(value * scale)))))


def _scale_spacing(props, spacing: float, scale: float) -> bool:
    """คูณระยะบรรทัด คืน True ถ้าย่อหน้านี้กำหนดระยะบรรทัดไว้เอง

    lineRule=auto เป็นเท่าของบรรทัดเดี่ยว ขนาดตัวอักษรใหม่ถูกนับให้เองแล้ว คูณแค่ระยะห่าง
    exact/atLeast เป็นความสูงตายตัว ต้องคูณขนาดตัวอักษรด้วย ไม่งั้นตัวอักษรที่ขยายจะถูกตัดหัวท้าย
    """
    element = props.find(qn("w:spacing"))
    line = element.get(qn("w:line")) if element is not None else None
    if line is None:
        return False
    rule = element.get(qn("w:lineRule")) or "auto"
    factor = spacing if rule == "auto" else spacing * scale
    if abs(factor - 1) > 0.001:
        element.set(qn("w:line"), str(max(1, int(round(int(line) * factor)))))
    return True


def _defaults(doc, kind: str):
    """<w:rPr> หรือ <w:pPr> ของ docDefaults สร้างให้ถ้ายังไม่มี"""
    styles = doc.styles.element
    defaults = styles.find(qn("w:docDefaults"))
    if defaults is None:
        defaults = OxmlElement("w:docDefaults")
        styles.insert(0, defaults)
    holder_tag, props_tag = ("w:rPrDefault", "w:rPr") if kind == "run" else ("w:pPrDefault", "w:pPr")
    holder = defaults.find(qn(holder_tag))
    if holder is None:
        holder = OxmlElement(holder_tag)
        if kind == "run":
            defaults.insert(0, holder)
        else:
            defaults.append(holder)
    props = holder.find(qn(props_tag))
    if props is None:
        props = OxmlElement(props_tag)
        holder.append(props)
    return props


def apply_document_style(doc, layout, paragraphs: list) -> None:
    """ใส่รูปแบบทั้งเอกสาร paragraphs คือรายการจาก iter_form_paragraphs ของต้นฉบับ"""
    layout = layout or {}
    font = layout.get("fontFamily")
    scale = float(layout.get("fontScale") or 1)
    spacing = float(layout.get("lineSpacing") or 1)

    if font or abs(scale - 1) > 0.001:
        if font:
            _set_font(_defaults(doc, "run"), font)
        for root in _roots(doc):
            for props in root.iter(qn("w:rPr")):
                if font:
                    _set_font(props, font)
                if abs(scale - 1) > 0.001:
                    _scale_size(props, scale)

    if abs(spacing - 1) > 0.001 or abs(scale - 1) > 0.001:
        default_props = _defaults(doc, "paragraph")
        has_default_line = _scale_spacing(default_props, spacing, scale)
        for root in (doc.element.body, doc.styles.element):
            for props in root.iter(qn("w:pPr")):
                if props is default_props:
                    continue
                _scale_spacing(props, spacing, scale)
        if not has_default_line and abs(spacing - 1) > 0.001:
            # ย่อหน้าที่ไม่ได้กำหนดระยะบรรทัดเองใช้บรรทัดเดี่ยวของ Word (240) ตั้งค่าตั้งต้นให้แทน
            element = default_props.find(qn("w:spacing"))
            if element is None:
                element = OxmlElement("w:spacing")
                default_props.append(element)
            element.set(qn("w:line"), str(int(round(240 * spacing))))
            element.set(qn("w:lineRule"), "auto")

    margins = layout.get("margins")
    if margins:
        for section in doc.sections:
            section.top_margin = Cm(margins["top"])
            section.right_margin = Cm(margins["right"])
            section.bottom_margin = Cm(margins["bottom"])
            section.left_margin = Cm(margins["left"])

    for index in layout.get("pageBreaks") or []:
        if index < len(paragraphs):
            paragraphs[index].paragraph_format.page_break_before = True
