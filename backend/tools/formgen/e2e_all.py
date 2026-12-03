"""ตรวจทุกใบว่ารหัสช่องกรอกใน .tsx ตรงกับไฟล์ .docx จริง และเขียนค่ากลับได้จริง

ทำไมต้องตรวจ
    หน้ากระดาษผูกกับไฟล์ Word ด้วยรหัสช่อง (f000/g000/t000) ถ้ารหัสไม่ตรง
    ค่าที่ผู้ใช้กรอกจะไปลงผิดช่อง ซึ่งมองไม่เห็นจากหน้าเว็บเลย
"""

import os
import re
import shutil
import sys

SP = os.path.join(r'C:\Users\phipb\OneDrive\Desktop\aimentor\backend\venv\Lib', 'site-packages')
sys.path.insert(0, SP)
sys.path.insert(0, r'C:\Users\phipb\OneDrive\Desktop\aimentor\backend')
sys.path.insert(0, r'C:\tmp')
sys.stdout.reconfigure(encoding='utf-8')

from run_gen import DOCS, find

SRC = r'C:\Users\phipb\OneDrive\Desktop\aimentor\src\components\forms'
WORK = r'C:\tmp\e2e'
UPLOADS = os.path.join(WORK, 'uploads')

USE = re.compile(r"(?:fill|tick|area|field|check|f)\('([a-zA-Z0-9_]+)'")


def ids_in(tsx_path):
    seen, order = set(), []
    for m in USE.finditer(open(tsx_path, encoding='utf-8').read()):
        if m.group(1) not in seen:
            seen.add(m.group(1))
            order.append(m.group(1))
    return order


def main():
    shutil.rmtree(WORK, ignore_errors=True)
    os.makedirs(UPLOADS)

    jobs = []
    for item in DOCS:
        docx, name = item[0], item[1]
        jobs.append((os.path.join(SRC, 'generated', f'{name}.tsx'), docx, find(docx)))

    for _, docx, path in jobs:
        target = os.path.join(UPLOADS, docx)
        if not os.path.exists(target):
            shutil.copyfile(path, target)

    os.chdir(WORK)
    from controllers import form_controller as fc

    bad = 0
    total_ids = total_real = 0
    for tsx, docx, _ in jobs:
        name = os.path.splitext(os.path.basename(tsx))[0]
        ids = ids_in(tsx)
        schema = fc.get_form_schema(docx, refresh=True)
        real = {f['id'] for f in schema['fields']}
        # ช่องที่ถูกแตกเป็นท่อน (f012_s2) เขียนกลับผ่านช่องเดิม ไม่ใช่ช่องที่หายไป
        def owner(i):
            found = re.match(r'^(.+)_s\d+$', i)
            return found.group(1) if found else i

        web_only = [i for i in ids if i.startswith('x_') or owner(i) not in real]
        writable = [i for i in ids if owner(i) in real]
        missing = [i for i in ids if not i.startswith('x_') and owner(i) not in real]

        # เขียนค่าทดสอบกลับลง Word
        test_vals = {i: f'T{n}' for n, i in enumerate(writable)}
        result = fc.save_form_values(docx, test_vals)
        applied = result.get('applied', 0)
        # ท่อนของช่องเดียวกันถูกต่อกลับเป็นค่าเดียว จึงนับเป็นช่องเดียวตอนเทียบ
        expect = len({owner(i) for i in writable})

        total_ids += len(ids)
        total_real += len(writable)
        ok = not missing and applied == expect
        if not ok:
            bad += 1
            print(f'FAIL {name:28} missing={missing[:5]} applied={applied}/{expect}')
        else:
            print(f'OK   {name:28} ช่อง {len(ids):3} | เขียนกลับได้ {len(writable):3} | เฉพาะเว็บ {len(web_only):2}')

    print(f'\n{len(jobs)} ใบ | ช่องทั้งหมด {total_ids} | เขียนกลับลงไฟล์ Word ได้ {total_real}')
    print('สรุป: ผ่านหมด' if bad == 0 else f'สรุป: ล้มเหลว {bad} ใบ')
    if bad:
        sys.exit(1)


if __name__ == '__main__':
    main()
