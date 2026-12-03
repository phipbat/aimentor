"""แก้ข้อความหัวข้อที่อักขระ Wingdings ในไฟล์ Word กินตัวอักษรไทยไป"""
from pathlib import Path

ROOT = Path(r'C:\Users\phipb\OneDrive\Desktop\aimentor\src\components\forms\generated')

# คู่ (ผิด, ถูก) — เกิดจากอักขระ PUA/ติ๊กแทรกกลางคำในต้นฉบับ .docx
FIXES = [
    ("ประจำปงบประมาณ", "ประจำปีงบประมาณ"),
    ("รายงานโครงการวิจัยฉบับสมบูรณ'}{tick('x_chk3_0')}", "รายงานโครงการวิจัยฉบับสมบูรณ์'}"),
    ("รายงานโครงการวิจัยฉบับสมบูรณ'}{tick('x_chk23_0')}", "รายงานโครงการวิจัยฉบับสมบูรณ์'}"),
    (
        "จากกองทุนสงเสริมวิทยาศาสตร์'}{tick('x_chk112_1')}{' วิจัยและนวัตกรรม'",
        "จากกองทุนส่งเสริมวิทยาศาสตร์ วิจัยและนวัตกรรม'",
    ),
    (
        "จากกองทุนสงเสริมวิทยาศาสตร์'}{tick('x_chk20_1')}{' วิจัยและนวัตกรรม'",
        "จากกองทุนส่งเสริมวิทยาศาสตร์ วิจัยและนวัตกรรม'",
    ),
    (
        "จากกองทุนสงเสริมวิทยาศาสตร์'}{tick('x_chk43_1')}{' วิจัยและนวัตกรรม'",
        "จากกองทุนส่งเสริมวิทยาศาสตร์ วิจัยและนวัตกรรม'",
    ),
]

# หลังลบ tick ออกจากหัวข้อ บางไฟล์อาจเหลือ `tick` ที่ไม่ได้ใช้ — ตัดออก
UNUSED_TICK = "const { fill, tick } = fieldKit(props)"
USED_FILL_ONLY = "const { fill } = fieldKit(props)"

changed = 0
for path in sorted(ROOT.glob('*.tsx')):
    text = path.read_text(encoding='utf-8')
    orig = text
    for bad, good in FIXES:
        text = text.replace(bad, good)
    if "tick('" not in text and UNUSED_TICK in text:
        text = text.replace(UNUSED_TICK, USED_FILL_ONLY)
    if text != orig:
        path.write_text(text, encoding='utf-8', newline='\n')
        print('fixed', path.name)
        changed += 1

print('done', changed, 'files')
