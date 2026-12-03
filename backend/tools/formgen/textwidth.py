# -*- coding: utf-8 -*-
"""วัดความกว้างข้อความจริงจากไฟล์ฟอนต์ TH SarabunPSK

ทำไมต้องวัด
    ช่องกรอกท้ายบรรทัดเคยกำหนดความกว้างเป็น "เต็มพื้นที่พิมพ์ลบ 0.3 ซม." โดยไม่สนว่า
    มีข้อความนำหน้าอยู่เท่าไร บรรทัดอย่าง "ตำแหน่ง................." จึงกว้างเกินหน้ากระดาษ
    แล้วตัดลงบรรทัดใหม่ ทั้งที่ใน Word อยู่บรรทัดเดียว พอสะสมหลายบรรทัดหน้าก็ยาวเกิน

วิธีวัด
    อ่านตาราง cmap (format 4/12) กับ hmtx ของไฟล์ .ttf ตรง ๆ ไม่ต้องพึ่งไลบรารีนอก
    สระและวรรณยุกต์ไทยเป็นกลิฟแบบ mark ความกว้างศูนย์อยู่แล้วในฟอนต์ จึงไม่ต้องดักเอง
"""
import os
import struct

FONT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                        '..', '..', '..', 'public', 'fonts', 'th-sarabun-psk')
REGULAR = os.path.normpath(os.path.join(FONT_DIR, 'THSarabunPSK.ttf'))
BOLD = os.path.normpath(os.path.join(FONT_DIR, 'THSarabunPSK-Bold.ttf'))

# 1 นิ้ว = 72 pt = 2.54 cm
PT_PER_CM = 72 / 2.54


def _tables(data: bytes) -> dict:
    count = struct.unpack('>H', data[4:6])[0]
    out = {}
    for i in range(count):
        at = 12 + i * 16
        tag = data[at:at + 4].decode('latin-1')
        offset, length = struct.unpack('>II', data[at + 8:at + 16])
        out[tag] = (offset, length)
    return out


def _cmap(data: bytes, at: int) -> dict:
    """ตารางแปลงรหัสยูนิโคดเป็นหมายเลขกลิฟ — รับ format 4 กับ 12"""
    count = struct.unpack('>H', data[at + 2:at + 4])[0]
    best = None
    for i in range(count):
        rec = at + 4 + i * 8
        platform, encoding, offset = struct.unpack('>HHI', data[rec:rec + 8])
        # เอาตารางแบบยูนิโคดเต็มก่อน แล้วค่อยลดหลั่นลงมา
        score = {(3, 10): 3, (3, 1): 2, (0, 4): 3, (0, 3): 2}.get((platform, encoding), 1)
        if best is None or score > best[0]:
            best = (score, at + offset)
    if best is None:
        return {}

    sub = best[1]
    fmt = struct.unpack('>H', data[sub:sub + 2])[0]
    out = {}
    if fmt == 4:
        seg2 = struct.unpack('>H', data[sub + 6:sub + 8])[0]
        segs = seg2 // 2
        ends = struct.unpack('>%dH' % segs, data[sub + 14:sub + 14 + seg2])
        starts_at = sub + 16 + seg2
        starts = struct.unpack('>%dH' % segs, data[starts_at:starts_at + seg2])
        deltas_at = starts_at + seg2
        deltas = struct.unpack('>%dh' % segs, data[deltas_at:deltas_at + seg2])
        ranges_at = deltas_at + seg2
        ranges = struct.unpack('>%dH' % segs, data[ranges_at:ranges_at + seg2])
        for i in range(segs):
            for code in range(starts[i], min(ends[i], 0xFFFF) + 1):
                if ranges[i] == 0:
                    gid = (code + deltas[i]) & 0xFFFF
                else:
                    at_g = ranges_at + i * 2 + ranges[i] + (code - starts[i]) * 2
                    if at_g + 2 > len(data):
                        continue
                    gid = struct.unpack('>H', data[at_g:at_g + 2])[0]
                    if gid:
                        gid = (gid + deltas[i]) & 0xFFFF
                if gid:
                    out[code] = gid
    elif fmt == 12:
        groups = struct.unpack('>I', data[sub + 12:sub + 16])[0]
        for i in range(groups):
            g = sub + 16 + i * 12
            first, last, gid = struct.unpack('>III', data[g:g + 12])
            for n, code in enumerate(range(first, last + 1)):
                out[code] = gid + n
    return out


class Font:
    """ความกว้างตัวอักษรของฟอนต์หนึ่งไฟล์ (หน่วยเป็นส่วนของ em)"""

    def __init__(self, path: str):
        data = open(path, 'rb').read()
        t = _tables(data)

        head = t['head'][0]
        self.upm = struct.unpack('>H', data[head + 18:head + 20])[0] or 1000

        hhea = t['hhea'][0]
        self.num_metrics = struct.unpack('>H', data[hhea + 34:hhea + 36])[0]

        self.hmtx = t['hmtx'][0]
        self.data = data
        self.map = _cmap(data, t['cmap'][0])
        self._cache = {}

    def advance(self, ch: str) -> float:
        """ความกว้างของอักขระหนึ่งตัว เป็นสัดส่วนของขนาดตัวอักษร"""
        hit = self._cache.get(ch)
        if hit is not None:
            return hit

        gid = self.map.get(ord(ch))
        if gid is None:
            # ไม่มีในฟอนต์ ให้เดาว่ากว้างเท่าช่องว่าง ดีกว่าคิดเป็นศูนย์
            gid = self.map.get(0x20)
        if gid is None:
            self._cache[ch] = 0.5
            return 0.5

        index = min(gid, self.num_metrics - 1)
        at = self.hmtx + index * 4
        width = struct.unpack('>H', self.data[at:at + 2])[0] / self.upm
        self._cache[ch] = width
        return width


_FONTS = {}


def _font(bold: bool) -> Font:
    path = BOLD if bold else REGULAR
    if path not in _FONTS:
        _FONTS[path] = Font(path)
    return _FONTS[path]


def width_cm(text: str, size_pt: float, bold: bool = False) -> float:
    """ความกว้างของข้อความเมื่อพิมพ์ด้วยขนาดที่กำหนด หน่วยเซนติเมตร"""
    if not text:
        return 0.0
    try:
        font = _font(bold)
    except Exception:
        # อ่านฟอนต์ไม่ได้ ใช้ค่าประมาณกลาง ๆ ดีกว่าพัง
        return len(text) * 0.5 * size_pt / PT_PER_CM
    total = sum(font.advance(ch) for ch in text)
    return total * size_pt / PT_PER_CM


if __name__ == '__main__':
    import sys
    sys.stdout.reconfigure(encoding='utf-8')
    for sample in ('ตำแหน่ง', 'หน่วยงานที่สังกัด', 'ข้าพเจ้า', 'บันทึกข้อความ', '.' * 10):
        print(f'{sample!r:28} {width_cm(sample, 16):.3f} cm ที่ 16pt')
