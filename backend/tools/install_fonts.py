"""ติดตั้งฟอนต์ตระกูลสารบรรณให้เครื่องที่แปลง .docx เป็น .pdf

ทำไมต้องมี
    แบบฟอร์ม สวพ. ตั้งฟอนต์ไว้เป็น "TH SarabunIT๙" ถ้าเครื่องไม่มีฟอนต์นี้ Word จะเอา
    Browallia New มาใช้แทน ซึ่งตัวอักษรกว้างกว่า TH Sarabun ราว 7% และจุดไข่ปลากว้างกว่า 11%
    (วัดจากไฟล์จริง: จุด 0.1812 em เทียบกับ 0.162 em)

    ผลคือ PDF ที่ได้ตัดบรรทัดคนละที่กับหน้ากรอกฟอร์มบนเว็บ ซึ่งใช้ TH SarabunPSK ตัวจริง
    ที่แนบมากับเว็บ (public/fonts/th-sarabun-psk) เอกสารใบเดียวกันจึงหน้าตาคนละอย่าง
    พอติดตั้งฟอนต์แล้ว ทั้งสองฝั่งตัดบรรทัดตรงกันทุกบรรทัด

    ต้องรันบน "เครื่องที่แปลงไฟล์" — เครื่อง dev และเครื่องเซิร์ฟเวอร์ IIS
    (ดู convert_docx_to_pdf ใน backend/controllers/chat_controller.py)

TH SarabunIT๙ คือ TH SarabunPSK ที่เปลี่ยนเลขอารบิกเป็นเลขไทย ความกว้างตัวอักษรเท่ากันทุกตัว
สคริปต์นี้จึงทำสำเนา PSK แล้วเปลี่ยนชื่อในตาราง name เป็น IT๙ — วิธีเดียวกับที่ index.css
ประกาศ @font-face ให้ IT๙ ใช้ไฟล์ PSK อยู่แล้ว

ใช้
    python install_fonts.py            ติดตั้งให้ผู้ใช้ปัจจุบัน (ไม่ต้องเป็นแอดมิน)
    python install_fonts.py --machine  ติดตั้งให้ทั้งเครื่อง (ต้องรันแบบ Run as administrator)
    python install_fonts.py --check    ดูว่าเครื่องนี้มีฟอนต์อะไรแล้วบ้าง ไม่ติดตั้งอะไร
"""

import os
import shutil
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
PROJECT = os.path.abspath(os.path.join(HERE, '..', '..'))
SOURCE_DIR = os.path.join(PROJECT, 'public', 'fonts', 'th-sarabun-psk')
IT9 = 'TH SarabunIT\u0E59'

# ชื่อไฟล์ต้นฉบับ -> (ชื่อไฟล์ที่ติดตั้ง, ชื่อที่ลงทะเบียน, สไตล์)
PSK_FILES = [
    ('THSarabunPSK.ttf', 'THSarabunPSK.ttf', 'TH SarabunPSK (TrueType)', 'Regular'),
    ('THSarabunPSK-Bold.ttf', 'THSarabunPSK-Bold.ttf', 'TH SarabunPSK Bold (TrueType)', 'Bold'),
]
IT9_FILES = [
    ('THSarabunPSK.ttf', 'THSarabunIT9.ttf', f'{IT9} (TrueType)', 'Regular'),
    ('THSarabunPSK-Bold.ttf', 'THSarabunIT9-Bold.ttf', f'{IT9} Bold (TrueType)', 'Bold'),
]


def _venv_packages() -> str:
    return os.path.join(PROJECT, 'backend', 'venv', 'Lib', 'site-packages')


def rename_family(src: str, dest: str, family: str, style: str) -> None:
    """สำเนาไฟล์ฟอนต์แล้วเปลี่ยนชื่อตระกูลในตาราง name (ความกว้างตัวอักษรไม่เปลี่ยน)"""
    packages = _venv_packages()
    if os.path.isdir(packages) and packages not in sys.path:
        sys.path.append(packages)
    from fontTools.ttLib import TTFont

    font = TTFont(src)
    table = font['name']
    # ชื่อฝั่ง Mac (platform 1) เก็บเลขไทยไม่ได้ ตัดทิ้ง วินโดวส์อ่านฝั่ง platform 3 อยู่แล้ว
    table.names = [rec for rec in table.names if rec.platformID == 3]
    full = family if style == 'Regular' else f'{family} {style}'
    postscript = 'THSarabunIT9' + ('' if style == 'Regular' else '-Bold')
    for rec in table.names:
        if rec.nameID == 1:
            rec.string = family
        elif rec.nameID == 2:
            rec.string = style
        elif rec.nameID == 4:
            rec.string = full
        elif rec.nameID == 6:
            rec.string = postscript
        elif rec.nameID == 16:
            rec.string = family
        elif rec.nameID == 17:
            rec.string = style
    font.save(dest)


def installed() -> dict:
    """ฟอนต์ตระกูลสารบรรณที่ลงทะเบียนไว้ในเครื่องนี้ {ชื่อที่ลงทะเบียน: ที่อยู่ไฟล์}"""
    import winreg

    found = {}
    for root, path in ((winreg.HKEY_LOCAL_MACHINE, r'SOFTWARE\Microsoft\Windows NT\CurrentVersion\Fonts'),
                       (winreg.HKEY_CURRENT_USER, r'SOFTWARE\Microsoft\Windows NT\CurrentVersion\Fonts')):
        try:
            key = winreg.OpenKey(root, path)
        except OSError:
            continue
        with key:
            for i in range(winreg.QueryInfoKey(key)[1]):
                name, value, _ = winreg.EnumValue(key, i)
                if 'sarabun' in name.lower():
                    found[name] = value
    return found


def install(machine: bool) -> int:
    import winreg

    if not os.path.isdir(SOURCE_DIR):
        print(f'ไม่พบโฟลเดอร์ฟอนต์ต้นทาง {SOURCE_DIR}')
        return 1

    if machine:
        target_dir = os.path.join(os.environ.get('WINDIR', r'C:\Windows'), 'Fonts')
        root, path = winreg.HKEY_LOCAL_MACHINE, r'SOFTWARE\Microsoft\Windows NT\CurrentVersion\Fonts'
    else:
        target_dir = os.path.join(os.environ['LOCALAPPDATA'], 'Microsoft', 'Windows', 'Fonts')
        root, path = winreg.HKEY_CURRENT_USER, r'SOFTWARE\Microsoft\Windows NT\CurrentVersion\Fonts'
    os.makedirs(target_dir, exist_ok=True)

    try:
        key = winreg.CreateKey(root, path)
    except PermissionError:
        print('เขียนทะเบียนไม่ได้ — ถ้าใช้ --machine ต้องเปิดหน้าต่างคำสั่งแบบ Run as administrator')
        return 1

    with key:
        for src_name, out_name, reg_name, style in PSK_FILES + IT9_FILES:
            src = os.path.join(SOURCE_DIR, src_name)
            if not os.path.isfile(src):
                print(f'ข้าม {out_name} — ไม่มีไฟล์ต้นทาง {src_name}')
                continue
            dest = os.path.join(target_dir, out_name)
            try:
                if out_name.startswith('THSarabunIT9'):
                    rename_family(src, dest, IT9, style)
                else:
                    shutil.copyfile(src, dest)
                # ลงทะเบียนเป็นที่อยู่เต็มเสมอ — ฟอนต์ของผู้ใช้ไม่ได้อยู่ในโฟลเดอร์ Fonts ของระบบ
                winreg.SetValueEx(key, reg_name, 0, winreg.REG_SZ, dest)
                print(f'ติดตั้งแล้ว: {reg_name}')
            except PermissionError:
                print(f'เขียนไฟล์ไม่ได้: {dest} (ไฟล์ถูกใช้งานอยู่ หรือไม่มีสิทธิ์)')
                return 1

    print('\nโปรแกรมที่เปิดค้างไว้ (Word, เบราว์เซอร์) ต้องปิดแล้วเปิดใหม่ถึงจะเห็นฟอนต์')
    return 0


def main() -> int:
    if os.name != 'nt':
        print('สคริปต์นี้ใช้กับวินโดวส์เท่านั้น')
        return 1

    if '--check' in sys.argv:
        found = installed()
        if not found:
            print('เครื่องนี้ยังไม่มีฟอนต์ตระกูลสารบรรณ — Word จะเอา Browallia New มาใช้แทน')
            print('แล้ว PDF ที่แปลงออกมาจะตัดบรรทัดคนละที่กับหน้ากรอกฟอร์มบนเว็บ')
            return 1
        for name, path in sorted(found.items()):
            mark = '' if os.path.isfile(path) or os.path.isfile(
                os.path.join(os.environ.get('WINDIR', r'C:\Windows'), 'Fonts', path)) else '  (ไม่พบไฟล์!)'
            print(f'  {name} -> {path}{mark}')
        need = [IT9]
        missing = [n for n in need if not any(n in k for k in found)]
        if missing:
            print('\nยังขาด:', ', '.join(missing))
            return 1
        return 0

    return install('--machine' in sys.argv)


if __name__ == '__main__':
    raise SystemExit(main())
