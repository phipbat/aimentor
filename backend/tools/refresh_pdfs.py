"""แปลง .pdf ตัวอย่างในโฟลเดอร์ uploads ใหม่จากไฟล์ .docx ที่คู่กัน

ทำไมต้องมี
    แท็บ "ดูเอกสารที่กรอกแล้ว" แสดง .pdf ที่แปลงไว้ตอนอัปโหลด ถ้าตอนนั้นเครื่องยังไม่มี
    ฟอนต์ตระกูลสารบรรณ Word จะใช้ Browallia New แทน ตัวอักษรกว้างกว่าราว 7%
    ไฟล์ที่แปลงไว้แล้วจึงตัดบรรทัดคนละที่กับหน้ากรอกฟอร์มบนเว็บ และไม่แก้ตัวเองจนกว่า
    จะมีการบันทึกฟอร์มใบนั้นอีกครั้ง (ตอนบันทึกระบบแปลงใหม่ให้อยู่แล้ว)

    รัน backend/tools/install_fonts.py ก่อนเสมอ ไม่งั้นแปลงใหม่ก็ได้ผลเดิม

ใช้
    python refresh_pdfs.py           แปลงใหม่ทุกไฟล์ที่มี .docx คู่กัน
    python refresh_pdfs.py --check   บอกว่ามีกี่ไฟล์ที่จะถูกแปลงใหม่ ไม่แตะไฟล์
"""

import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
BACKEND = os.path.abspath(os.path.join(HERE, '..'))
UPLOADS = os.path.join(BACKEND, 'uploads')
if BACKEND not in sys.path:
    sys.path.insert(0, BACKEND)
_PACKAGES = os.path.join(BACKEND, 'venv', 'Lib', 'site-packages')
if os.path.isdir(_PACKAGES) and _PACKAGES not in sys.path:
    sys.path.append(_PACKAGES)


def pairs() -> list:
    """[(ที่อยู่ .docx, ที่อยู่ .pdf)] ของไฟล์ที่แปลงใหม่ได้"""
    out = []
    for name in sorted(os.listdir(UPLOADS)):
        if not name.lower().endswith('.docx') or name.startswith('~$'):
            continue
        docx = os.path.join(UPLOADS, name)
        pdf = os.path.splitext(docx)[0] + '.pdf'
        out.append((docx, pdf))
    return out


def main() -> int:
    if not os.path.isdir(UPLOADS):
        print(f'ไม่พบโฟลเดอร์ {UPLOADS}')
        return 1

    todo = pairs()
    if '--check' in sys.argv:
        missing = [p for _, p in todo if not os.path.isfile(p)]
        print(f'ไฟล์ .docx ทั้งหมด {len(todo)} ใบ, ยังไม่มี .pdf คู่กัน {len(missing)} ใบ')
        for docx, pdf in todo:
            mark = 'ยังไม่มี' if not os.path.isfile(pdf) else 'มีแล้ว'
            print(f'  {mark}  {os.path.basename(docx)[:60]}')
        return 0

    # นำเข้าทีหลัง เพราะดึง Word ผ่าน COM ซึ่งช้าและไม่จำเป็นตอน --check
    from controllers.chat_controller import convert_docx_to_pdf

    done = failed = 0
    for docx, pdf in todo:
        if convert_docx_to_pdf(docx, pdf):
            done += 1
            print(f'  แปลงแล้ว {os.path.basename(docx)[:60]}', flush=True)
        else:
            failed += 1
            print(f'  ไม่สำเร็จ {os.path.basename(docx)[:60]}', flush=True)
    print(f'\nเสร็จ {done} ใบ, ไม่สำเร็จ {failed} ใบ')
    return 1 if failed else 0


if __name__ == '__main__':
    raise SystemExit(main())
