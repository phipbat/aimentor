# -*- coding: utf-8 -*-
"""นับแถว/คอลัมน์ของทุกตารางในไฟล์ .docx ไว้ให้ preview/tablecmp.mjs เอาไปเทียบ"""
import os, sys, json, io
sys.path.insert(0, r'C:\Users\phipb\OneDrive\Desktop\aimentor\backend\tools\formgen')
sys.path.insert(0, r'C:\Users\phipb\OneDrive\Desktop\aimentor\backend\venv\Lib\site-packages')
sys.path.insert(0, r'C:\Users\phipb\OneDrive\Desktop\aimentor\backend')
sys.stdout.reconfigure(encoding='utf-8')
from run_gen import DOCS, find
from docx import Document
from docx.table import Table
from docx_tools import iter_block_items


def walk_tables(parent):
    """ตารางระดับบนสุด (ไม่นับตารางซ้อนในช่อง เพราะฝั่งเว็บก็นับแยกอยู่แล้ว)"""
    out = []
    for block in iter_block_items(parent):
        if isinstance(block, Table):
            out.append(block)
    return out


data = {}
for i, row in enumerate(DOCS):
    doc = Document(find(row[0]))
    info = []
    for table in walk_tables(doc):
        try:
            cols = max(len(list(r.cells)) for r in table.rows)
        except (IndexError, ValueError):
            cols = len(table.columns)
        info.append({'rows': len(table.rows), 'cols': cols})
    data[str(i)] = info
    if info:
        print(f'{i:3} {row[1]:26} ตาราง {len(info)} '
              f'แถวรวม {sum(t["rows"] for t in info)}')

json.dump(data, io.open(r'C:\tmp\wordtables.json', 'w', encoding='utf-8'))
print('\nเขียน wordtables.json แล้ว')
