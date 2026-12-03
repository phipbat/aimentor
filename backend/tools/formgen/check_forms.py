"""ตรวจว่าแบบฟอร์มบนเว็บ สวพ. มีใบใหม่ ใบที่ถูกแก้ หรือใบที่หายไป เทียบกับหน้ากระดาษในระบบ

ใช้
    python check_forms.py           รายงานอย่างเดียว
    python check_forms.py --regen   สร้างหน้ากระดาษใหม่ให้ใบที่ต้นฉบับถูกแก้ แล้วตรวจซ้ำ

ทำไมต้องมี
    หน้ากระดาษบนเว็บสร้างจากไฟล์ .docx รุ่นหนึ่ง รหัสช่องกรอกทุกช่องผูกกับลำดับย่อหน้าของรุ่นนั้น
    ถ้า สวพ. แก้ไฟล์บนเว็บแล้วไม่มีใครสร้างหน้ากระดาษใหม่ ค่าที่ผู้ใช้กรอกจะไปลงผิดที่ในไฟล์ Word
    (สวพ.02 ทุน FF เคยค้างรุ่นเก่า ช่องติ๊ก "มี/ไม่มี" ไปติ๊กย่อหน้าอื่น)
    ตอนใช้งานจริงหน้าเว็บกันไว้แล้ว — ลายนิ้วมือไม่ตรงจะไม่ใช้หน้ากระดาษนั้น (ดู DocumentPanel.tsx)
    แต่ผู้ใช้จะได้ช่องกรอกแบบสแกนอัตโนมัติที่หน้าตาไม่สวยเท่า สคริปต์นี้มีไว้ให้รู้ตัวแล้วสร้างใหม่

วิธีตรวจ
    1. ขอรายการจาก API แล้วเทียบวันอัปโหลดกับขนาดไฟล์กับที่จำไว้ใน forms_state.json
       ใบที่ไม่เปลี่ยนไม่ต้องโหลด — API ตอบ 429 ถ้าโหลดติดกันหลายสิบไฟล์
    2. ใบใหม่หรือใบที่เปลี่ยน โหลดมาเก็บที่ sources/api แล้วคำนวณลายนิ้วมือ
    3. หาหน้ากระดาษที่หน้าเว็บจะหยิบมาใช้กับชื่อไฟล์นั้น (กติกาเดียวกับ findPaperForm)
       แล้วเทียบกับลายนิ้วมือที่เขียนไว้ในหัวไฟล์หน้ากระดาษ (.tsx)

ผลลัพธ์ (exit code)
    0 = ทุกใบตรงกัน   1 = มีใบที่ต้องจัดการ   2 = ติดต่อ API ไม่ได้
"""

import json
import os
import re
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

import run_gen as R  # ตั้ง sys.path ให้ backend/venv และรู้จักรายการเอกสาร (DOCS)
from docx import Document
from form_fields import SCHEMA_VERSION, document_fingerprint

API = os.environ.get('FORMS_API') or 'https://research.uru.ac.th/api/forms'
SOURCES = os.path.join(R.ROOT, 'api')
STATE = os.path.join(R.HERE, 'forms_state.json')
USER_AGENT = 'Mozilla/5.0 (AI Mentor form check)'
PAUSE_SECONDS = 4


def fetch_list() -> list:
    request = urllib.request.Request(API, headers={'User-Agent': USER_AGENT})
    with urllib.request.urlopen(request, timeout=30) as response:
        data = json.load(response)
    return data['data'] if isinstance(data, dict) else data


def is_form(item: dict) -> bool:
    """กติกาเดียวกับ isFillableForm ในหน้าเว็บ — คู่มือกับ .pdf/.doc ไม่ใช่แบบฟอร์มให้กรอก"""
    return (item.get('file_type') or '').lower() == 'docx' \
        and bool(item.get('file_available')) \
        and not re.match(r'^\s*คู่มือ', item.get('title') or '')


def download(item: dict) -> str:
    """โหลดไฟล์มาเก็บใน sources/api คืนชื่อไฟล์จริง

    ชื่อไฟล์ภาษาไทยอยู่ใน filename* ของ Content-Disposition เท่านั้น ตัว filename ธรรมดาตัดไทยทิ้ง
    โดน 429 ให้รอแล้วลองใหม่ ส่วน 500 คือเซิร์ฟเวอร์ สวพ. โหลดไฟล์นั้นไม่ได้เอง ลองซ้ำก็ไม่ช่วย
    """
    last = None
    for attempt in range(3):
        time.sleep(PAUSE_SECONDS * (attempt + 1))
        request = urllib.request.Request(item['download_url'], headers={'User-Agent': USER_AGENT})
        try:
            with urllib.request.urlopen(request, timeout=60) as response:
                disposition = response.headers.get('Content-Disposition') or ''
                body = response.read()
        except urllib.error.HTTPError as error:
            last = error
            if error.code != 429:
                break
            continue
        found = re.search(r"filename\*=utf-8''([^;]+)", disposition, re.I)
        if not found:
            raise RuntimeError('ไม่มีชื่อไฟล์ใน Content-Disposition')
        name = urllib.parse.unquote(found.group(1))
        os.makedirs(SOURCES, exist_ok=True)
        with open(os.path.join(SOURCES, name), 'wb') as fh:
            fh.write(body)
        return name
    raise last or RuntimeError('โหลดไม่สำเร็จ')


def load_state() -> dict:
    try:
        with open(STATE, encoding='utf-8') as fh:
            return json.load(fh)
    except (OSError, ValueError):
        return {}


def save_state(state: dict) -> None:
    with open(STATE, 'w', encoding='utf-8', newline='\n') as fh:
        json.dump(state, fh, ensure_ascii=False, indent=1, sort_keys=True)


def check() -> dict:
    items = [item for item in fetch_list() if is_form(item)]
    state = load_state()

    result = {'ok': [], 'stale': [], 'new': [], 'unreachable': [], 'same_name': []}
    used = set()
    fingerprints_by_name = {}
    for item in items:
        key = str(item['id'])
        known = state.get(key) or {}
        local = os.path.join(SOURCES, known['filename']) if known.get('filename') else None
        unchanged = (local and os.path.exists(local)
                     and known.get('uploaded_at') == item.get('uploaded_at')
                     and known.get('file_size') == item.get('file_size'))

        if unchanged and known.get('schema') == SCHEMA_VERSION and known.get('fingerprint'):
            filename, fingerprint = known['filename'], known['fingerprint']
        else:
            if unchanged:
                # ไฟล์ไม่เปลี่ยน แต่วิธีคำนวณลายนิ้วมือเปลี่ยน คำนวณใหม่จากไฟล์ที่มีอยู่ ไม่ต้องโหลด
                filename = known['filename']
            else:
                print(f'   โหลด: {item["title"][:60]}')
                try:
                    filename = download(item)
                except Exception as error:
                    result['unreachable'].append((item, str(error)[:60]))
                    # โหลดไม่ได้ก็ยังรู้ว่าใบนี้ยังอยู่บนเว็บ ใช้ชื่อเรื่องหาหน้ากระดาษแทนชื่อไฟล์
                    doc = R.paper_form_for(f"{item.get('code') or ''}{item.get('title') or ''}")
                    if doc:
                        used.add(doc[1])
                    continue
            fingerprint = document_fingerprint(Document(os.path.join(SOURCES, filename)))
            state[key] = {
                'filename': filename, 'fingerprint': fingerprint, 'title': item.get('title'),
                'uploaded_at': item.get('uploaded_at'), 'file_size': item.get('file_size'),
                'schema': SCHEMA_VERSION,
            }

        # ไฟล์ชื่อซ้ำกันคนละหมวดทุน (สวพ.03 ทุนภายใน/ทุน FF) เก็บใน sources ได้แค่ไฟล์เดียว
        # ถ้าโครงสร้างต่างกันด้วย ต้องรู้ไว้ เพราะหน้ากระดาษใบเดียวจะใช้ได้แค่รุ่นเดียว
        previous = fingerprints_by_name.setdefault(filename, fingerprint)
        if previous != fingerprint:
            result['same_name'].append((item, filename))

        doc = R.paper_form_for(filename)
        if doc is None:
            result['new'].append((item, filename))
            continue
        used.add(doc[1])
        built = R.built_from(os.path.join(R.OUT, f'{doc[1]}.tsx'))
        if built != fingerprint:
            result['stale'].append((item, doc[1], built, fingerprint))
        else:
            result['ok'].append(doc[1])

    save_state(state)
    wordpages = json.load(open(os.path.join(R.HERE, 'wordpages.json'), encoding='utf-8'))
    result['no_page_map'] = [doc[1] for doc in R.DOCS
                             if doc[0] not in wordpages and R.WORDPAGE_ALIASES.get(doc[0]) not in wordpages]
    result['unused'] = [doc for doc in R.DOCS if doc[1] not in used]
    return result


def report(result: dict) -> bool:
    print(f"\nตรงกับต้นฉบับล่าสุด {len(result['ok'])} ไฟล์")

    if result['stale']:
        print(f"\n[ต้องสร้างหน้ากระดาษใหม่] โครงสร้างต้นฉบับบนเว็บ สวพ. เปลี่ยน {len(result['stale'])} ไฟล์")
        print('   ระหว่างนี้ผู้ใช้ที่เปิดไฟล์เหล่านี้จะได้ช่องกรอกแบบสแกนอัตโนมัติแทนหน้ากระดาษ')
        for item, name, built, current in result['stale']:
            print(f"   - {name}  ({item['title'][:50]})  หน้ากระดาษ {built or 'ไม่มีลายนิ้วมือ'} -> ต้นฉบับ {current}")
        print('   แก้: python check_forms.py --regen')

    if result['new']:
        print(f"\n[ใบใหม่ ยังไม่มีหน้ากระดาษ] {len(result['new'])} ไฟล์ — ผู้ใช้ยังกรอกได้ด้วยช่องแบบสแกนอัตโนมัติ")
        for item, filename in result['new']:
            print(f"   - {item['title']}  (ไฟล์ {filename})")
        print('   ถ้าต้องการหน้ากระดาษ เพิ่มแถวในรายการ DOCS ของ run_gen.py')
        print('     (ชื่อไฟล์, ชื่อคอมโพเนนต์, ชื่อที่แสดง, [คำที่ต้องมีในชื่อไฟล์ทุกคำ])')
        print('   ถ้าเป็นไฟล์ที่ สวพ. แค่เปลี่ยนชื่อ ให้แก้ชื่อไฟล์/คำเทียบของแถวเดิมแทน')
        print('   แล้วรัน python run_gen.py --single --only <ชื่อคอมโพเนนต์> และ python check_forms.py อีกรอบ')

    if result['same_name']:
        print(f"\n[ชื่อไฟล์ซ้ำแต่โครงสร้างต่างกัน] {len(result['same_name'])} ไฟล์ — หน้ากระดาษใบเดียวตรงได้แค่รุ่นเดียว")
        for item, filename in result['same_name']:
            print(f"   - {item['category_label']}: {filename}")

    if result['unused']:
        print(f"\n[ไม่มีไฟล์บนเว็บ สวพ. ใช้หน้ากระดาษนี้แล้ว] {len(result['unused'])} ใบ — ไม่กระทบใคร พิจารณาลบออกจาก DOCS")
        for doc in result['unused']:
            print(f'   - {doc[1]}  ({doc[0]})')

    if result['unreachable']:
        print(f"\n[โหลดไม่ได้] {len(result['unreachable'])} ไฟล์ — ตรวจรอบหน้า")
        for item, error in result['unreachable']:
            print(f"   - {item['title'][:60]}  ({error})")

    if result['no_page_map']:
        print(f"\n[ยังไม่มีเลขหน้าจาก Word] {', '.join(result['no_page_map'])} — ตอนพิมพ์จะไม่ตัดหน้าตามต้นฉบับ")

    return bool(result['stale'] or result['new'])


def main():
    try:
        result = check()
    except Exception as error:
        print(f'ติดต่อ API ของ สวพ. ไม่ได้: {error}')
        sys.exit(2)

    needs_action = report(result)

    if '--regen' in sys.argv and result['stale']:
        names = ','.join(sorted({name for _, name, _, _ in result['stale']}))
        print(f'\nสร้างหน้ากระดาษใหม่: {names}')
        subprocess.run([sys.executable, os.path.join(R.HERE, 'run_gen.py'), '--single', '--only', names],
                       cwd=R.HERE, check=True)
        result = check()
        needs_action = report(result)

    sys.exit(1 if needs_action else 0)


if __name__ == '__main__':
    main()
