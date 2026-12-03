# -*- coding: utf-8 -*-
"""เทียบข้อความระหว่างไฟล์ .docx ต้นฉบับ กับหน้ากระดาษเว็บที่เรนเดอร์จริง

ใช้หาว่ามีข้อความไหน หาย เกิน หรือเพี้ยน ในใบไหนบ้าง โดยไม่ต้องเปิดดูทีละใบ

วิธีใช้
    1. node preview/dumpweb.mjs      (ต้องรัน vite อยู่) -> C:/tmp/webtext.json
    2. python compare_text.py
"""
import io
import json
import os
import re
import sys
import unicodedata

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, r'C:\Users\phipb\OneDrive\Desktop\aimentor\backend\venv\Lib\site-packages')
sys.path.insert(0, r'C:\Users\phipb\OneDrive\Desktop\aimentor\backend')
sys.stdout.reconfigure(encoding='utf-8')

from docx import Document

from form_fields import _walk, fix_thai_pua
from run_gen import DOCS, ROOT
import gen_forms as G

WEB = json.load(io.open(r'C:\tmp\webtext.json', encoding='utf-8'))

# สิ่งที่ไม่ต้องเทียบ เพราะเป็นที่เว้นให้กรอก ไม่ใช่ข้อความของเอกสาร
# จุดเดี่ยว ๆ ท้ายคำก็เป็นที่เว้นให้กรอกเหมือนกัน ต้องตัดด้วย
BLANKS = re.compile(r'[.…．_＿]+')
SPACES = re.compile(r'\s+')
# อักขระสัญลักษณ์ที่ฝั่งเว็บกลายเป็นช่องติ๊ก จึงไม่มีตัวอักษรให้เทียบ
MARKS = re.compile('[☐☑☒❑□■▢◻◼▪▫'
                   '○●⭕⭘•✔✓❖♦➤'
                   '-]')


# ต้นฉบับบางใบพิมพ์ตกสระอี ("ปงบประมาณ") ตัวสร้างหน้ากระดาษแก้ให้ถูกตอน generate
# เวลาเทียบจึงต้องนับว่าตรงกัน ไม่ใช่นับเป็นข้อความหาย
BROKEN_THAI = ()


def norm(text: str) -> str:
    # ใช้ตัวคืนภาษาไทยตัวเดียวกับที่ generator ใช้ จะได้เทียบบนฐานเดียวกัน
    text = fix_thai_pua(unicodedata.normalize('NFC', text or ''))
    for bad, good in BROKEN_THAI:
        text = text.replace(bad, good)
    text = BLANKS.sub(' ', text)
    text = MARKS.sub(' ', text)
    text = SPACES.sub('', text)
    return text


def docx_lines(path: str) -> list:
    """ข้อความรายย่อหน้าของ .docx (ตัดย่อหน้าว่างและย่อหน้าที่เหลือแต่ที่เว้นกรอก)"""
    doc = Document(path)
    out = []
    for spot in _walk(doc):
        t = norm(spot.paragraph.text)
        if t:
            out.append(t)
    return out


def find_source(name: str):
    """หาไฟล์ .docx ต้นฉบับของคอมโพเนนต์นี้จากตาราง DOCS ใน run_gen"""
    for row in DOCS:
        if row[1] == name:
            import glob
            rel = row[0]
            full = os.path.join(ROOT, rel)
            if os.path.isfile(full):
                return full
            # ไฟล์จริงอยู่ในโฟลเดอร์ย่อยตามหมวดทุน ต้องไล่หาทั้งต้นไม้
            hits = glob.glob(os.path.join(ROOT, '**', rel), recursive=True)
            return hits[0] if hits else None
    return None


def missing_lines(lines: list, haystack: str) -> list:
    """ย่อหน้าไหนของ .docx ที่หาข้อความไม่เจอในหน้าเว็บเลย

    เทียบทีละย่อหน้าไม่สนลำดับ เพราะตารางที่มีช่องผสานถูกเรนเดอร์คนละลำดับ
    กับตอนไล่ย่อหน้า ซึ่งไม่ใช่ความผิดพลาด
    """
    return [t for t in lines if t not in haystack]


def main():
    rows = []
    for index, row in enumerate(DOCS):
        name = row[1]
        path = find_source(name)
        web = WEB.get(str(index), '')
        if not path:
            rows.append((index, name, 'ไม่เจอไฟล์ต้นฉบับ', 0, 0))
            continue

        lines = docx_lines(path)
        w = norm(web)
        miss = missing_lines(lines, w)
        rows.append((index, name, '', len(miss), 0))
        if miss:
            print(f'--- {index:2} {name}  ({len(miss)}/{len(lines)} ย่อหน้าหาย)')
            for t in miss[:5]:
                print(f'      {t[:70]}')

    print()
    clean = [r for r in rows if not r[2] and r[3] == 0 and r[4] == 0]
    print(f'ตรงกันสนิท {len(clean)}/{len(rows)} ใบ')
    bad = [r for r in rows if r[2] or r[3] or r[4]]
    if bad:
        print('ใบที่ต้องดู:', ', '.join(str(r[0]) for r in bad))


if __name__ == '__main__':
    main()
