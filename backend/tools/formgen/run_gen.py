"""สั่งสร้างหน้ากระดาษเว็บของเอกสารที่เหลือทั้งหมด แล้วเขียนไฟล์ .tsx ลงโปรเจกต์"""

import difflib
import json
import re
import os
import sys

sys.path.insert(0, r'C:\tmp')
sys.stdout.reconfigure(encoding='utf-8')

# ตัวสแกนช่องกรอกอยู่ใน backend ส่วน python-docx อยู่ใน venv ของ backend
# ใส่ให้เอง จะได้รันจากโฟลเดอร์นี้ได้เลยโดยไม่ต้องตั้ง PYTHONPATH
HERE = os.path.dirname(os.path.abspath(__file__))
BACKEND = os.path.abspath(os.path.join(HERE, '..', '..'))
if BACKEND not in sys.path:
    sys.path.insert(0, BACKEND)
_VENV_PACKAGES = os.path.join(BACKEND, 'venv', 'Lib', 'site-packages')
if os.path.isdir(_VENV_PACKAGES) and _VENV_PACKAGES not in sys.path:
    sys.path.append(_VENV_PACKAGES)

import gen_forms as G
from docx import Document
from form_fields import _walk, fix_thai_pua

# โฟลเดอร์ไฟล์ .docx ต้นฉบับของ สวพ. ตั้งทับได้ด้วยตัวแปรสภาพแวดล้อม FORMGEN_ROOT
# เอกสารชุดนี้โหลดจาก API ของ สวพ. ได้ (/api/forms -> download_url)
# ค่าตั้งต้นคือ sources/ ข้างไฟล์นี้ ซึ่ง check_forms.py โหลดไฟล์ล่าสุดจาก API มาเก็บไว้ที่ sources/api
ROOT = os.environ.get('FORMGEN_ROOT') or os.path.join(HERE, 'sources')
# เดิมเขียนเป็น path ของเครื่อง Windows ตายตัว รันบนเครื่องอื่นไฟล์จะไปลงโฟลเดอร์แปลก ๆ
# ชื่อ "C:\Users\..." ข้างสคริปต์แทน หน้าเว็บไม่ได้ของใหม่โดยไม่มีอะไรเตือน
# จึงคิดจากตำแหน่งสคริปต์ (backend/tools/formgen) ขึ้นไปหา src ของโปรเจกต์ ตั้งทับได้ด้วย FORMGEN_OUT
OUT = os.environ.get('FORMGEN_OUT') or os.path.normpath(
    os.path.join(HERE, '..', '..', '..', 'src', 'components', 'forms', 'generated'))

# ชื่อคอมโพเนนต์ ชื่อที่แสดง และคำที่ใช้เทียบชื่อไฟล์
# ลำดับในลิสต์นี้คือลำดับที่ระบบใช้เทียบ ใบที่เจาะจงกว่าต้องมาก่อน
DOCS = [
    # --- สวพ.01 ข้อเสนอ (ต้องมาก่อนหนังสือนำส่ง / FF) ---
    ('สวพ. 01 แบบฟอร์มข้อเสนอโครงการวิจัย (ภายใน) ปี 2569.docx',
     'Sawapo01ProposalIn', 'สวพ. 01 ข้อเสนอโครงการวิจัย (ทุนภายใน)',
     ['สวพ.01', 'ข้อเสนอโครงการวิจัย', 'ภายใน']),
    # สวพ. เปลี่ยนชื่อไฟล์จาก "(ภายนอก) FF" เป็น "FF71" (ก.ย. 2569) คำเทียบต้องรับได้ทั้งสองชื่อ
    # ไฟล์ชื่อเก่าที่ผู้ใช้เคยเปิดไว้ในแอปยังมีอยู่
    ('สวพ. 01 แบบฟอร์มข้อเสนอโครงการวิจัย FF71.docx',
     'Sawapo01ProposalFF', 'สวพ. 01 ข้อเสนอโครงการวิจัย (ทุน FF)',
     ['สวพ.01', 'ข้อเสนอโครงการวิจัย', 'FF']),
    ('แบบฟอร์ม สวพ.01 ขอหนังสือนำส่งข้อเสนอโครงการวิจัย (แหล่งทุนภายนอก).docx',
     'Sawapo01SubmitOut', 'สวพ. 01 ขอหนังสือนำส่งข้อเสนอโครงการวิจัย (ทุนภายนอก)',
     ['สวพ.01', 'ขอหนังสือนำส่ง']),

    # --- สวพ.02 ---
    ('แบบฟอร์ม สวพ.02 หนังสือขอความอนุเคราะห์ดำเนินการจัดทำเอกสารประกอบการทำสัญญาโครงการวิจัย (แหล่งทุนภายนอก).docx',
     'Sawapo02ContractOut', 'สวพ. 02 ขอจัดทำเอกสารประกอบการทำสัญญา (ทุนภายนอก)',
     ['สวพ.02', 'ทำสัญญา']),
    ('สวพ.02 บันทึกส่งข้อเสนอโครงการวิจัย (ภายนอก).docx',
     'Sawapo02SubmitFF', 'สวพ. 02 บันทึกส่งข้อเสนอโครงการวิจัย (ทุน FF)',
     ['สวพ.02', 'บันทึกส่งข้อเสนอ']),
    ('สวพ.02 ส่งข้อเสนอโครงการวิจัย.docx',
     'Sawapo02SubmitIn', 'สวพ. 02 ส่งข้อเสนอโครงการวิจัย (ทุนภายใน)',
     ['สวพ.02ส่งข้อเสนอ']),

    # --- สวพ.03 ---
    ('แบบฟอร์ม สวพ.03 แบบการจัดทำรายงานกิจกรรมเบื้องต้น (Inception Report).docx',
     'Sawapo03InceptionOut', 'สวพ. 03 รายงานกิจกรรมเบื้องต้น (ทุนภายนอก)',
     ['แบบฟอร์มสวพ.03']),
    ('สวพ.03 แบบการจัดทำรายงานกิจกรรมเบื้องต้น (Inception Report).docx',
     'Sawapo03InceptionIn', 'สวพ. 03 รายงานกิจกรรมเบื้องต้น (ทุนภายใน/FF)',
     ['สวพ.03', 'แบบการจัดทำรายงาน'], ['แบบฟอร์มสวพ.03']),

    # --- สวพ.04 ---
    ('แบบฟอร์ม สวพ.04 หนังสือขอความอนุเคราะห์โอนเงินโครงการวิจัย งวดที่ 1 (แหล่งทุนภายนอก).docx',
     'Sawapo04Transfer1', 'สวพ. 04 ขอความอนุเคราะห์โอนเงินงวดที่ 1 (ทุนภายนอก)',
     ['สวพ.04', 'งวดที่1']),
    ('สวพ.04 ส่งรายงานความก้าวหน้างานวิจัย.docx',
     'Sawapo04Progress', 'สวพ. 04 ส่งรายงานความก้าวหน้างานวิจัย (ทุนภายใน/FF)',
     ['สวพ.04', 'ความก้าวหน้า']),

    # --- สวพ.05 ---
    ('แบบฟอร์ม สวพ.05 หนังสือขอความอนุเคราะห์โอนเงินโครงการวิจัย งวดที่ 2 (แหล่งทุนภายนอก).docx',
     'Sawapo05Transfer2', 'สวพ. 05 ขอความอนุเคราะห์โอนเงินงวดที่ 2 (ทุนภายนอก)',
     ['สวพ.05', 'งวดที่2']),
    ('สวพ.05 ส่ง (ร่าง) รายงานการวิจัยฉบับสมบูรณ์.docx',
     'Sawapo05DraftIn', 'สวพ. 05 ส่ง (ร่าง) รายงานการวิจัยฉบับสมบูรณ์ (ทุนภายใน/FF)',
     ['สวพ.05', 'ส่ง(ร่าง)']),

    # --- สวพ.06 ---
    ('แบบฟอร์ม สวพ.06 หนังสือขอความอนุเคราะห์โอนเงินโครงการวิจัย งวดที่ 3 และเงินอุดหนุน 10% (แหล่งทุนภายนอก).docx',
     'Sawapo06Transfer3', 'สวพ. 06 ขอความอนุเคราะห์โอนเงินงวดที่ 3 และอุดหนุน 10% (ทุนภายนอก)',
     ['สวพ.06', 'งวดที่3']),
    ('สวพ.06 ส่ง (ร่าง) รายงานวิจัยฉบับสมบูรณ์แก้ไขตามผลประเมิน.docx',
     'Sawapo06ReviseIn', 'สวพ. 06 ส่ง (ร่าง) รายงานฉบับสมบูรณ์แก้ไขตามผลประเมิน (ทุนภายใน/FF)',
     ['สวพ.06', 'แก้ไขตามผลประเมิน']),

    # --- สวพ.07 ---
    ('แบบฟอร์ม สวพ.07 ส่ง (ร่าง) รายงานการวิจัยฉบับสมบูรณ์ (1).docx',
     'Sawapo07DraftOut', 'สวพ. 07 ขอส่ง (ร่าง) รายงานวิจัยฉบับสมบูรณ์ (ทุนภายนอก)',
     ['สวพ.07', '(ร่าง)']),
    ('สวพ.07 ส่งรายงานการวิจัยฉบับสมบูรณ์.docx',
     'Sawapo07FinalIn', 'สวพ. 07 ส่งรายงานการวิจัยฉบับสมบูรณ์ (ทุนภายใน/FF)',
     ['สวพ.07', 'ส่งรายงานการวิจัยฉบับสมบูรณ์']),

    # --- สวพ.08 ---
    ('แบบฟอร์ม สวพ.08 ส่ง (ร่าง) รายงานวิจัยฉบับสมบูรณ์แก้ไขตามผลประเมิน.docx',
     'Sawapo08ReviseOut', 'สวพ. 08 ส่ง (ร่าง) รายงานฉบับสมบูรณ์แก้ไขตามผลประเมิน (ทุนภายนอก)',
     ['สวพ.08', 'แก้ไขตามผลประเมิน']),
    ('สวพ. 08 แบบขอขยายเวลาการดำเนินงานวิจัย.docx',
     'Sawapo08ExtendFF', 'สวพ. 08 ขอขยายเวลาการดำเนินงานวิจัย (ทุน FF)',
     ['สวพ.08', 'แบบขอขยายเวลา']),
    ('สวพ.08 ขอขยายระยะเวลาการดำเนินงานวิจัย.docx',
     'Sawapo08ExtendIn', 'สวพ. 08 ขอขยายระยะเวลาการดำเนินงานวิจัย (ทุนภายใน)',
     ['สวพ.08', 'ขอขยายระยะเวลา']),

    # --- สวพ.09 / 10 / 11 / 12 / 13 ---
    ('แบบฟอร์ม สวพ.09 ส่งรายงานการวิจัยฉบับสมบูรณ์.docx',
     'Sawapo09FinalOut', 'สวพ. 09 ส่งรายงานการวิจัยฉบับสมบูรณ์ (ทุนภายนอก)',
     ['สวพ.09', 'ส่งรายงานการวิจัยฉบับสมบูรณ์']),
    ('สวพ.09 ขอเปลี่ยนแปลงการดำเนินงานวิจัย.docx',
     'Sawapo09ChangeIn', 'สวพ. 09 ขอเปลี่ยนแปลงการดำเนินงานวิจัย (ทุนภายใน/FF)',
     ['สวพ.09', 'เปลี่ยนแปลง']),
    ('แบบฟอร์ม สวพ.10 แบบขอขยายเวลาการดำเนินงานวิจัย.docx',
     'Sawapo10Extend', 'สวพ. 10 ขอขยายเวลาการดำเนินงานวิจัย (ทุนภายนอก)',
     ['สวพ.10']),
    ('แบบฟอร์ม สวพ.11 ขอเปลี่ยนแปลงการดำเนินงานวิจัย.docx',
     'Sawapo11ChangeOut', 'สวพ. 11 ขอเปลี่ยนแปลงการดำเนินงานวิจัย (ทุนภายนอก)',
     ['สวพ.11']),
    ('แบบฟอร์ม สวพ.12 หนังสือแจ้งโอนเงินอุดหนุน 10% ของโครงการวิจัย (แหล่งทุนภายนอก).docx',
     'Sawapo12TransferOut', 'สวพ. 12 แจ้งโอนเงินอุดหนุนสถาบัน 10% (ทุนภายนอก)',
     ['สวพ.12']),
    ('แบบฟอร์ม สวพ.13 หนังสือขอปิดโครงการวิจัย และขอปิดบัญชีโครงการวิจัย (แหล่งทุนภายนอก).docx',
     'Sawapo13CloseOut', 'สวพ. 13 ขอปิดโครงการวิจัยและปิดบัญชี (ทุนภายนอก)',
     ['สวพ.13']),

    # --- อื่น ๆ ---
    ('แบบฟอร์มขอทำสัญญาวิจัย (ทุนส่วนตัว).docx',
     'PrivateContractForm', 'แบบฟอร์มขอทำสัญญาวิจัย (ทุนส่วนตัว)', ['ขอทำสัญญาวิจัย']),
    ('ข้อเสนอโครงการวิจัย (ทุนส่วนตัว).docx',
     'PrivateProposalForm', 'ข้อเสนอโครงการวิจัย (ทุนส่วนตัว)',
     ['ข้อเสนอโครงการวิจัย(ทุนส่วนตัว)']),
    ('แบบฟอร์มการใช้ประโยชน์จากงานวิจัย.docx',
     'ResearchUtilizationForm', 'แบบฟอร์มการใช้ประโยชน์จากงานวิจัย',
     ['การใช้ประโยชน์จากงานวิจัย']),
    ('แบบฟอร์มหน้าปกรายงานวิจัยฉบับสมบูรณ์ (ทุน FF).docx',
     'FFReportCoverForm', 'หน้าปกรายงานวิจัยฉบับสมบูรณ์ (ทุน FF)',
     ['หน้าปกรายงานวิจัย']),
    ('แบบฟอร์มรายงานฉบับสมบูรณ์.docx',
     'FullReportForm', 'แบบฟอร์มรายงานฉบับสมบูรณ์', ['แบบฟอร์มรายงานฉบับสมบูรณ์']),
    ('แบบฟอร์มหนังสือยืนยันการเผยแพร่ผลงานและเป็นผู้ประดิษฐ์.docx',
     'InventorConfirmForm', 'หนังสือยืนยันการเผยแพร่ผลงานและเป็นผู้ประดิษฐ์',
     ['ยืนยันการเผยแพร่ผลงาน']),
    ('แบบฟอร์มสรุปหลักฐาน-เอกสาร ประกอบการนำส่งผลผลิต.docx',
     'EvidenceSummaryForm', 'แบบฟอร์มสรุปหลักฐาน/เอกสาร ประกอบการนำส่งผลผลิต',
     ['สรุปหลักฐาน']),
    ('ฟอร์มรับทราบนโยบายไม่ขยายเวลา.docx',
     'NoExtendAckForm', 'ฟอร์มรับทราบนโยบายไม่ขยายเวลา (ทุน FF)',
     ['รับทราบนโยบายไม่ขยายเวลา']),
    ('ใบสำคัญรับเงิน FF.docx',
     'ReceiptFFForm', 'ใบสำคัญรับเงิน (ทุน FF)', ['ใบสำคัญรับเงิน']),

    ('แบบเสนอชื่อผู้ที่สมควรได้รับรางวัล นักจัดการงานวิจัยดีเด่น มหาวิทยาลัยราชภัฏอุตรดิตถ์ ประจำปีการศึกษา 2568.docx',
     'AwardManagerForm', 'แบบเสนอชื่อรางวัลนักจัดการงานวิจัยดีเด่น 2568',
     ['เสนอชื่อ', 'นักจัดการงานวิจัยดีเด่น']),
    ('แบบเสนอชื่อผู้ที่สมควรได้รับรางวัล นักวิจัยดีเด่น มหาวิทยาลัยราชภัฏอุตรดิตถ์ ประจำปีการศึกษา 2568.docx',
     'AwardResearcherForm', 'แบบเสนอชื่อรางวัลนักวิจัยดีเด่น 2568',
     ['เสนอชื่อ', 'นักวิจัยดีเด่น']),
    ('แบบเสนอชื่อผู้ที่สมควรได้รับรางวัล ผลงานวิจัยดีเด่น มหาวิทยาลัยราชภัฏอุตรดิตถ์ ประจำปีการศึกษา 2568.docx',
     'AwardOutstandingWorkForm', 'แบบเสนอชื่อรางวัลผลงานวิจัยดีเด่น 2568',
     ['เสนอชื่อ', 'ผลงานวิจัยดีเด่น']),
]


# ไฟล์ที่ สวพ. เปลี่ยนชื่อ แต่ Word ยังไม่เคยนับหน้าให้ชื่อใหม่ ใช้เลขหน้าของชื่อเดิมไปก่อน
# build_pagemap จับคู่ย่อหน้าตามลำดับข้อความ ย่อหน้าที่เพิ่มหรือหายไปจึงไม่ทำให้พังทั้งใบ
# ชื่อไฟล์ที่ สวพ. เปลี่ยน แต่เนื้อในยังเป็นเอกสารเดียวกัน จึงใช้เลขหน้าของชื่อเดิมได้
#
# ห้ามใส่ไฟล์ที่เนื้อในเปลี่ยนไปด้วย — เคยจับ FF71 ไว้กับ "(ภายนอก) FF" ทั้งที่คนละฉบับ
# (FF71 มี 2124 ย่อหน้า 33 หน้า ส่วนของเดิม 736 ย่อหน้า) การจับคู่ย่อหน้าเลยติดแค่ 11%
# รอยต่อหน้าหายไปเก้าจุด แล้วตอนพิมพ์เบราว์เซอร์ไปตัดหน้าเองมั่ว ๆ
# ถ้าไฟล์ไหนยังไม่มีเลขหน้าของตัวเอง ปล่อยให้ run_gen เตือนว่า "ยังไม่มีเลขหน้าจาก Word"
# แล้วรัน wordpages.py ดีกว่าเอาของใบอื่นมาใช้แทน
WORDPAGE_ALIASES = {}


def paper_form_for(name: str):
    """ใบในรายการ DOCS ที่หน้าเว็บจะหยิบมาใช้กับชื่อไฟล์นี้ — กติกาเดียวกับ findPaperForm"""
    compact = re.sub(r'\s+', '', name or '')
    for doc in DOCS:
        banned = doc[4] if len(doc) > 4 else []
        if all(word in compact for word in doc[3]) and not any(word in compact for word in banned):
            return doc
    return None


# ตัวอักษรที่ใช้เทียบว่าย่อหน้าสองฝั่งคืออันเดียวกัน — ไทย อังกฤษ ตัวเลข เท่านั้น
KEEP_RE = re.compile(r'[^\u0e01-\u0e5ba-zA-Z0-9]+')


def match_key(text: str) -> str:
    """ข้อความที่ตัดสิ่งที่สองฝั่งอ่านไม่เหมือนกันออกแล้ว

    Word นับช่องติ๊กกับสัญลักษณ์เป็นตัวอักษร ("( แผนงาน 1") แต่ python-docx ข้ามไป
    ("แผนงาน 1") ถ้าเทียบดิบ ๆ จะจับคู่ไม่ติดแล้วเลขหน้าเพี้ยนทั้งช่วง
    """
    return KEEP_RE.sub('', fix_thai_pua(text or ''))


def build_pagemap(walk_texts, word_pars, in_table=None, cells=None):
    """หาว่าย่อหน้าไหนอยู่หน้าไหน โดยยึดจากที่ Word จัดหน้าไว้จริง

    นับตรง ๆ ไม่ได้เพราะสองฝั่งนับไม่เท่ากัน — python-docx คืนช่องตารางที่ผสาน
    ซ้ำหลายครั้ง ส่วน Word นับเครื่องหมายจบแถวเป็นย่อหน้าด้วย (ในฟอร์ม สวพ.01 FF
    ต่างกันถึง 98 ย่อหน้า)

    จึงเทียบเป็นลำดับ ไม่ใช่เทียบทีละข้อความ สองฝั่งคือเอกสารเดียวกันเรียงเหมือนกัน
    ต่างแค่บางรายการที่ฝั่งหนึ่งมีเกิน ตำแหน่งในลำดับจึงบอกได้ว่าย่อหน้าซ้ำตัวไหน
    คือตัวไหน ซึ่งการปักหมุดด้วยข้อความไม่ซ้ำทำไม่ได้ — เอกสารที่มีหน้าปกสองหน้า
    ข้อความเหมือนกันหมด จะไม่มีหมุดบนหน้าที่สองเลยสักตัว

    ปิด autojunk เพราะบรรทัดว่างมีเยอะมาก ถ้าเปิดไว้จะถูกเหมาว่าเป็นขยะแล้วไม่จับคู่
    """
    web = [match_key(text) for text in walk_texts]
    word = [match_key(text) for _, text in word_pars]

    found = [None] * len(web)
    matcher = difflib.SequenceMatcher(None, web, word, autojunk=False)
    for at_web, at_word, size in matcher.get_matching_blocks():
        for step in range(size):
            found[at_web + step] = word_pars[at_word + step][0]

    # ย่อหน้าที่จับคู่ไม่ได้ ให้ใช้หน้าเดียวกับย่อหน้าก่อนหน้า
    #
    # นอกตาราง ลำดับหน้าต้องเดินหน้าอย่างเดียว กันการจับคู่ผิดที่ชี้ย้อนกลับ
    # แต่ในตารางห้ามบังคับ เพราะ Word ไล่ทีละช่องไม่ใช่ทีละบรรทัด ตารางสองคอลัมน์
    # ที่คาบสองหน้าจึงมีลำดับแบบ 2 2 3 3 แล้วย้อนกลับมา 2 2 3 3 ของคอลัมน์ถัดไป
    #
    # ในตารางยังคิดทีละช่องด้วย เพราะย่อหน้าต้นช่องที่จับคู่ไม่ได้ (เช่นรายการติ๊ก
    # ที่มีสัญลักษณ์นำหน้า) ต้องใช้หน้าของย่อหน้าถัดไปในช่องเดียวกัน ไม่ใช่หน้าของ
    # ช่องก่อนหน้าซึ่งจบไปที่หน้าถัดไปแล้ว
    total = len(found)
    flags = in_table or [False] * total
    seats = cells or [None] * total

    pages, current, last = [], 1, 1
    at = 0
    while at < total:
        if not flags[at] or seats[at] is None:
            page = found[at]
            if page is not None and page >= current:
                current = page
            pages.append(current)
            last = current
            at += 1
            continue

        stop = at
        while stop < total and seats[stop] == seats[at]:
            stop += 1

        opening = next((found[k] for k in range(at, stop) if found[k] is not None), None)
        running = opening if opening is not None else last
        for k in range(at, stop):
            page = found[k] if found[k] is not None else running
            running = page
            current = max(current, page)
            pages.append(page)
        last = running
        at = stop
    return pages


def find(filename):
    """หาไฟล์ต้นฉบับจากโฟลเดอร์หมวดทุน

    เรียงชื่อโฟลเดอร์ก่อนค้นเสมอ เพราะบางชื่อไฟล์มีอยู่สองหมวด
    (สวพ.03 มีทั้งของทุนภายในและทุน FF ต่างกันแค่คำสะกด) ถ้าไม่เรียง
    ผลจะขึ้นกับลำดับที่ระบบไฟล์คืนมา แล้วหน้ากระดาษจะเปลี่ยนไปมาโดยไม่มีสาเหตุ
    """
    if not os.path.isdir(ROOT):
        raise FileNotFoundError(
            'ไม่มีโฟลเดอร์ต้นฉบับ %s — ตั้ง FORMGEN_ROOT ให้ชี้ไปที่เก็บไฟล์ .docx' % ROOT)
    for cat in sorted(os.listdir(ROOT)):
        path = os.path.join(ROOT, cat, filename)
        if os.path.exists(path):
            return path
    raise FileNotFoundError(filename)


FINGERPRINT_RE = re.compile(r'ลายนิ้วมือต้นฉบับ ([0-9a-f]{12})')


def built_from(tsx_path: str):
    """ลายนิ้วมือของต้นฉบับที่หน้ากระดาษไฟล์นี้สร้างมา (gen_forms.py เขียนไว้ในหัวไฟล์)

    ต้องอ่านจากไฟล์ .tsx ไม่ใช่คำนวณจากต้นฉบับที่มีอยู่ตอนนี้ — ถ้าต้นฉบับถูกแก้แล้ว
    แต่หน้ากระดาษยังไม่ได้สร้างใหม่ ค่าที่คำนวณได้จะบอกว่าตรงกันทั้งที่ไม่ตรง
    """
    try:
        with open(tsx_path, encoding='utf-8') as fh:
            head = fh.read(4000)
    except OSError:
        return None
    found = FINGERPRINT_RE.search(head)
    return found.group(1) if found else None


PLAN_FILE = r'C:\tmp\pageplan.json'


def read_plans() -> dict:
    """ผังหน้าที่วัดจากเบราว์เซอร์ (สร้างด้วย preview/measure_pages.mjs)

    ไม่มีไฟล์ก็ทำงานได้ แค่กลับไปตัดหน้าตามที่ Word บอกเหมือนเดิม
    """
    try:
        return json.load(open(PLAN_FILE, encoding='utf-8'))
    except Exception:
        return {}


def main():
    # --single (เดิมชื่อ --flow) = ทั้งเอกสารเป็นแผ่นเดียวยาวต่อเนื่อง ไม่แบ่งหน้า
    #
    # นี่คือโหมดที่ใช้จริงตอนนี้ ผู้ใช้ต้องการให้เลื่อนอ่านรวดเดียวไม่มีรอยต่อ
    # ตอนพิมพ์เบราว์เซอร์ตัดหน้าให้เองตามกฎใน @media print ของ paper.css
    #
    # โหมดแบ่งหน้าตาม Word (ไม่ใส่ธง) ยังใช้ได้อยู่ ต้องมี C:/tmp/pageplan.json
    # จาก preview/measure_pages.mjs ซึ่งเรียกโหมดนี้ไปวัดความสูงก่อนเช่นกัน
    flow = '--flow' in sys.argv or '--single' in sys.argv
    plans = {} if flow else read_plans()
    wordpages = json.load(open(os.path.join(HERE, 'wordpages.json'), encoding='utf-8'))
    # --only A,B  สร้างใหม่เฉพาะบางใบ (ชื่อคอมโพเนนต์) ใบอื่นเก็บหน้ากระดาษเดิมไว้
    # --index     ไม่สร้างหน้ากระดาษเลย เขียนแค่ทะเบียน index.ts ใหม่
    only = set(sys.argv[sys.argv.index('--only') + 1].split(',')) if '--only' in sys.argv else None
    index_only = '--index' in sys.argv
    os.makedirs(OUT, exist_ok=True)

    entries = []
    for index, item in enumerate(DOCS):
        filename, name, title, match = item[0], item[1], item[2], item[3]
        exclude = item[4] if len(item) > 4 else None
        target = os.path.join(OUT, f'{name}.tsx')
        if index_only or (only is not None and name not in only):
            entries.append((name, title, match, exclude, built_from(target)))
            continue
        try:
            path = find(filename)
        except FileNotFoundError:
            # เซิร์ฟเวอร์ สวพ. โหลดบางไฟล์ไม่ได้เป็นช่วง ๆ (แบบฟอร์มสรุปหลักฐานตอบ 500)
            # เก็บหน้ากระดาษเดิมไว้ ดีกว่าหยุดทั้งชุด
            print(f' -- ไม่มีต้นฉบับ ใช้หน้ากระดาษเดิม  {name}')
            entries.append((name, title, match, exclude, built_from(target)))
            continue
        spots = list(_walk(Document(path)))
        walk_texts = [spot.paragraph.text for spot in spots]
        in_table = [spot.col is not None for spot in spots]
        # คีย์ของช่องตาราง: แถวไหน คอลัมน์ไหน (spots ถูกถือไว้ทั้งลิสต์ id จึงคงที่)
        cells = [(id(spot.row_texts), spot.col) if spot.col is not None else None
                 for spot in spots]
        pages_key = filename if filename in wordpages else WORDPAGE_ALIASES.get(filename)
        if pages_key in wordpages:
            pagemap = build_pagemap(walk_texts, wordpages[pages_key], in_table, cells)
        else:
            # ใบใหม่ที่ Word ยังไม่เคยนับหน้าให้ — ทั้งใบนับเป็นหน้าเดียว ใช้กรอกได้ปกติ
            # แต่ตอนพิมพ์จะไม่ตัดหน้าตามต้นฉบับ รัน wordpages.py แล้วสร้างใหม่อีกรอบถึงจะได้
            print(f' -- ยังไม่มีเลขหน้าจาก Word (รัน wordpages.py)  {name}')
            pagemap = [1] * max(len(spots), 1)
        code = G.generate(path, name, title, pagemap,
                          plan=plans.get(str(index)), flow=flow)
        with open(target, 'w', encoding='utf-8', newline='\n') as fh:
            fh.write(code)
        entries.append((name, title, match, exclude, built_from(target)))
        print(f'{max(pagemap):>2} หน้า  {len(code.splitlines()):>4} บรรทัด  {name}')

    # โหลดแบบ lazy ทีละใบ ไม่งั้นผู้ใช้ต้องดาวน์โหลดหน้ากระดาษทั้ง 27 ใบ
    # ตั้งแต่เปิดเว็บ ทั้งที่เปิดดูทีละใบเท่านั้น
    def _row(n, t, m, ex, src):
        bits = ["match: [%s]" % ', '.join(repr(w) for w in m)]
        if ex:
            bits.append("exclude: [%s]" % ', '.join(repr(w) for w in ex))
        bits.append("title: %r" % t)
        if src:
            bits.append("source: %r" % src)
        bits.append("Component: lazy(() => import('./%s'))" % n)
        return "  { " + ", ".join(bits) + " },"
    rows = '\n'.join(_row(*entry) for entry in entries)
    index = f'''import {{ lazy }} from 'react'
import type {{ ComponentType }} from 'react'
import type {{ PaperFormProps }} from '../types'

/**
 * หน้ากระดาษที่สร้างจากไฟล์ .docx ด้วยสคริปต์ gen_forms.py
 *
 * ค่าทุกอย่างในไฟล์พวกนี้ — ข้อความ ขนาดกระดาษ ระยะขอบ ขนาดฟอนต์ ระยะเยื้อง
 * และความกว้างช่องกรอก — อ่านมาจากไฟล์ต้นฉบับของ สวพ. โดยตรง
 *
 * ลำดับในลิสต์นี้สำคัญ ระบบหยิบใบแรกที่ชื่อไฟล์เข้าเงื่อนไขครบทุกคำ
 * ใบที่เจาะจงกว่าจึงต้องอยู่ก่อน เช่น "แบบฟอร์มสวพ.03" ต้องมาก่อน "สวพ.03"
 */
export interface GeneratedForm {{
  match: string[]
  exclude?: string[]
  title: string
  /** ลายนิ้วมือของต้นฉบับที่ใช้สร้าง ถ้าไฟล์ที่ผู้ใช้เปิดไม่ตรง หน้าเว็บจะไม่ใช้หน้ากระดาษนี้ */
  source?: string
  Component: ComponentType<PaperFormProps>
}}

export const GENERATED_FORMS: GeneratedForm[] = [
{rows}
]
'''
    with open(os.path.join(OUT, 'index.ts'), 'w', encoding='utf-8', newline='\n') as fh:
        fh.write(index)
    print(f'\nเขียนแล้ว {len(entries)} ใบ')


if __name__ == '__main__':
    main()
    # แก้หัวข้อที่อักขระ Wingdings ใน .docx กินตัวอักษรไทย
    import runpy
    runpy.run_path(os.path.join(os.path.dirname(__file__), '_fix_broken_thai.py'))
