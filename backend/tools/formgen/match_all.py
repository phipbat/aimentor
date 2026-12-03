"""ตรวจว่าชื่อไฟล์ทุกไฟล์เทียบไปเจอหน้ากระดาษที่ถูกใบ และไม่มีใบไหนชนกัน"""

import ast
import os
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

FORMS = r'C:\Users\phipb\OneDrive\Desktop\aimentor\src\components\forms'
ROOT = r'C:\Users\phipb\OneDrive\Desktop\test'

ENTRY = re.compile(
    r"match:\s*(\[[^\]]*\])\s*,\s*"
    r"(?:exclude:\s*(\[[^\]]*\])\s*,\s*)?"
    r"title:\s*'((?:[^'\\]|\\.)*)'\s*,\s*"
    r"Component:\s*(?:lazy\(\(\)\s*=>\s*import\('\./(\w+)'\)\)|(\w+))",
    re.S,
)


def load(path):
    text = open(path, encoding='utf-8').read()
    out = []
    for m in ENTRY.finditer(text):
        words = ast.literal_eval(m.group(1).replace('\u2018', "'"))
        exclude = ast.literal_eval(m.group(2)) if m.group(2) else []
        out.append((words, exclude, m.group(4) or m.group(5)))
    return out


order = load(os.path.join(FORMS, 'index.ts')) + load(os.path.join(FORMS, 'generated', 'index.ts'))
print(f'ทะเบียนทั้งหมด {len(order)} ใบ\n')


def find(filename):
    compact = re.sub(r'\s+', '', filename)
    hits = []
    for words, exclude, name in order:
        if all(w in compact for w in words) and not any(e in compact for e in exclude):
            hits.append(name)
    return hits


unmatched, multi = [], []
seen = {}
for cat in sorted(os.listdir(ROOT)):
    d = os.path.join(ROOT, cat)
    if not os.path.isdir(d):
        continue
    for fn in sorted(os.listdir(d)):
        if not fn.lower().endswith('.docx'):
            continue
        hits = find(fn)
        if not hits:
            unmatched.append((cat, fn))
        else:
            seen.setdefault(hits[0], []).append(fn)
            if len(hits) > 1:
                multi.append((fn, hits))

print(f'ไฟล์ที่เทียบเจอ {sum(len(v) for v in seen.values())} | เทียบไม่เจอ {len(unmatched)}')
if unmatched:
    print('\nเทียบไม่เจอ:')
    for cat, fn in unmatched:
        print(f'   [{cat}] {fn}')

if multi:
    print('\nชนกันมากกว่าหนึ่งใบ (ระบบจะหยิบตัวแรก):')
    for fn, hits in multi:
        print(f'   {fn[:60]}  ->  {hits}')
else:
    print('\nไม่มีใบชนกัน')

never = [name for _, _, name in order if name not in seen]
if never:
    print('\nใบที่ไม่มีไฟล์ไหนเทียบถึงเลย:')
    for n in never:
        print('  ', n)
