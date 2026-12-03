import { lazy } from 'react'
import type { ComponentType } from 'react'
import type { PaperFormProps } from '../types'

/**
 * หน้ากระดาษที่สร้างจากไฟล์ .docx ด้วยสคริปต์ gen_forms.py
 *
 * ค่าทุกอย่างในไฟล์พวกนี้ — ข้อความ ขนาดกระดาษ ระยะขอบ ขนาดฟอนต์ ระยะเยื้อง
 * และความกว้างช่องกรอก — อ่านมาจากไฟล์ต้นฉบับของ สวพ. โดยตรง
 *
 * ลำดับในลิสต์นี้สำคัญ ระบบหยิบใบแรกที่ชื่อไฟล์เข้าเงื่อนไขครบทุกคำ
 * ใบที่เจาะจงกว่าจึงต้องอยู่ก่อน เช่น "แบบฟอร์มสวพ.03" ต้องมาก่อน "สวพ.03"
 */
export interface GeneratedForm {
  match: string[]
  exclude?: string[]
  title: string
  /** ลายนิ้วมือของต้นฉบับที่ใช้สร้าง ถ้าไฟล์ที่ผู้ใช้เปิดไม่ตรง หน้าเว็บจะไม่ใช้หน้ากระดาษนี้ */
  source?: string
  Component: ComponentType<PaperFormProps>
}

export const GENERATED_FORMS: GeneratedForm[] = [
  { match: ['สวพ.01', 'ข้อเสนอโครงการวิจัย', 'ภายใน'], title: 'สวพ. 01 ข้อเสนอโครงการวิจัย (ทุนภายใน)', source: '95de6991c76f', Component: lazy(() => import('./Sawapo01ProposalIn')) },
  { match: ['สวพ.01', 'ข้อเสนอโครงการวิจัย', 'FF'], title: 'สวพ. 01 ข้อเสนอโครงการวิจัย (ทุน FF)', source: 'aa5b30464802', Component: lazy(() => import('./Sawapo01ProposalFF')) },
  { match: ['สวพ.01', 'ขอหนังสือนำส่ง'], title: 'สวพ. 01 ขอหนังสือนำส่งข้อเสนอโครงการวิจัย (ทุนภายนอก)', source: 'c6583bfafe8e', Component: lazy(() => import('./Sawapo01SubmitOut')) },
  { match: ['สวพ.02', 'ทำสัญญา'], title: 'สวพ. 02 ขอจัดทำเอกสารประกอบการทำสัญญา (ทุนภายนอก)', source: 'de750760ed9a', Component: lazy(() => import('./Sawapo02ContractOut')) },
  { match: ['สวพ.02', 'บันทึกส่งข้อเสนอ'], title: 'สวพ. 02 บันทึกส่งข้อเสนอโครงการวิจัย (ทุน FF)', source: '0798e60c7783', Component: lazy(() => import('./Sawapo02SubmitFF')) },
  { match: ['สวพ.02ส่งข้อเสนอ'], title: 'สวพ. 02 ส่งข้อเสนอโครงการวิจัย (ทุนภายใน)', source: '50996278a815', Component: lazy(() => import('./Sawapo02SubmitIn')) },
  { match: ['แบบฟอร์มสวพ.03'], title: 'สวพ. 03 รายงานกิจกรรมเบื้องต้น (ทุนภายนอก)', source: '091f35dd7a8e', Component: lazy(() => import('./Sawapo03InceptionOut')) },
  { match: ['สวพ.03', 'แบบการจัดทำรายงาน'], exclude: ['แบบฟอร์มสวพ.03'], title: 'สวพ. 03 รายงานกิจกรรมเบื้องต้น (ทุนภายใน/FF)', source: '765dc61a2833', Component: lazy(() => import('./Sawapo03InceptionIn')) },
  { match: ['สวพ.04', 'งวดที่1'], title: 'สวพ. 04 ขอความอนุเคราะห์โอนเงินงวดที่ 1 (ทุนภายนอก)', source: 'dfe7cee777ff', Component: lazy(() => import('./Sawapo04Transfer1')) },
  { match: ['สวพ.04', 'ความก้าวหน้า'], title: 'สวพ. 04 ส่งรายงานความก้าวหน้างานวิจัย (ทุนภายใน/FF)', source: 'b5bd89a7acaf', Component: lazy(() => import('./Sawapo04Progress')) },
  { match: ['สวพ.05', 'งวดที่2'], title: 'สวพ. 05 ขอความอนุเคราะห์โอนเงินงวดที่ 2 (ทุนภายนอก)', source: '7f863f415a04', Component: lazy(() => import('./Sawapo05Transfer2')) },
  { match: ['สวพ.05', 'ส่ง(ร่าง)'], title: 'สวพ. 05 ส่ง (ร่าง) รายงานการวิจัยฉบับสมบูรณ์ (ทุนภายใน/FF)', source: 'e77b3ac513d2', Component: lazy(() => import('./Sawapo05DraftIn')) },
  { match: ['สวพ.06', 'งวดที่3'], title: 'สวพ. 06 ขอความอนุเคราะห์โอนเงินงวดที่ 3 และอุดหนุน 10% (ทุนภายนอก)', source: '0bfb97734584', Component: lazy(() => import('./Sawapo06Transfer3')) },
  { match: ['สวพ.06', 'แก้ไขตามผลประเมิน'], title: 'สวพ. 06 ส่ง (ร่าง) รายงานฉบับสมบูรณ์แก้ไขตามผลประเมิน (ทุนภายใน/FF)', source: '4a608955e033', Component: lazy(() => import('./Sawapo06ReviseIn')) },
  { match: ['สวพ.07', '(ร่าง)'], title: 'สวพ. 07 ขอส่ง (ร่าง) รายงานวิจัยฉบับสมบูรณ์ (ทุนภายนอก)', source: 'a5eeef61f6ee', Component: lazy(() => import('./Sawapo07DraftOut')) },
  { match: ['สวพ.07', 'ส่งรายงานการวิจัยฉบับสมบูรณ์'], title: 'สวพ. 07 ส่งรายงานการวิจัยฉบับสมบูรณ์ (ทุนภายใน/FF)', source: '31426b46a5ea', Component: lazy(() => import('./Sawapo07FinalIn')) },
  { match: ['สวพ.08', 'แก้ไขตามผลประเมิน'], title: 'สวพ. 08 ส่ง (ร่าง) รายงานฉบับสมบูรณ์แก้ไขตามผลประเมิน (ทุนภายนอก)', source: 'c6854a1bac12', Component: lazy(() => import('./Sawapo08ReviseOut')) },
  { match: ['สวพ.08', 'แบบขอขยายเวลา'], title: 'สวพ. 08 ขอขยายเวลาการดำเนินงานวิจัย (ทุน FF)', source: 'f80bcecce6b2', Component: lazy(() => import('./Sawapo08ExtendFF')) },
  { match: ['สวพ.08', 'ขอขยายระยะเวลา'], title: 'สวพ. 08 ขอขยายระยะเวลาการดำเนินงานวิจัย (ทุนภายใน)', source: '826f1c8a6d29', Component: lazy(() => import('./Sawapo08ExtendIn')) },
  { match: ['สวพ.09', 'ส่งรายงานการวิจัยฉบับสมบูรณ์'], title: 'สวพ. 09 ส่งรายงานการวิจัยฉบับสมบูรณ์ (ทุนภายนอก)', source: '60a945f65065', Component: lazy(() => import('./Sawapo09FinalOut')) },
  { match: ['สวพ.09', 'เปลี่ยนแปลง'], title: 'สวพ. 09 ขอเปลี่ยนแปลงการดำเนินงานวิจัย (ทุนภายใน/FF)', source: 'f09acd2b8cb6', Component: lazy(() => import('./Sawapo09ChangeIn')) },
  { match: ['สวพ.10'], title: 'สวพ. 10 ขอขยายเวลาการดำเนินงานวิจัย (ทุนภายนอก)', source: '826f1c8a6d29', Component: lazy(() => import('./Sawapo10Extend')) },
  { match: ['สวพ.11'], title: 'สวพ. 11 ขอเปลี่ยนแปลงการดำเนินงานวิจัย (ทุนภายนอก)', source: 'd383c7a1a32b', Component: lazy(() => import('./Sawapo11ChangeOut')) },
  { match: ['สวพ.12'], title: 'สวพ. 12 แจ้งโอนเงินอุดหนุนสถาบัน 10% (ทุนภายนอก)', source: '438e00bf8350', Component: lazy(() => import('./Sawapo12TransferOut')) },
  { match: ['สวพ.13'], title: 'สวพ. 13 ขอปิดโครงการวิจัยและปิดบัญชี (ทุนภายนอก)', source: '3110793dfdd0', Component: lazy(() => import('./Sawapo13CloseOut')) },
  { match: ['ขอทำสัญญาวิจัย'], title: 'แบบฟอร์มขอทำสัญญาวิจัย (ทุนส่วนตัว)', source: '1dd6a3f36577', Component: lazy(() => import('./PrivateContractForm')) },
  { match: ['ข้อเสนอโครงการวิจัย(ทุนส่วนตัว)'], title: 'ข้อเสนอโครงการวิจัย (ทุนส่วนตัว)', source: '237ceaced37d', Component: lazy(() => import('./PrivateProposalForm')) },
  { match: ['การใช้ประโยชน์จากงานวิจัย'], title: 'แบบฟอร์มการใช้ประโยชน์จากงานวิจัย', source: 'cec6b505f928', Component: lazy(() => import('./ResearchUtilizationForm')) },
  { match: ['หน้าปกรายงานวิจัย'], title: 'หน้าปกรายงานวิจัยฉบับสมบูรณ์ (ทุน FF)', source: '09876cf014f6', Component: lazy(() => import('./FFReportCoverForm')) },
  { match: ['แบบฟอร์มรายงานฉบับสมบูรณ์'], title: 'แบบฟอร์มรายงานฉบับสมบูรณ์', source: 'b0f6bbfbd5e5', Component: lazy(() => import('./FullReportForm')) },
  { match: ['ยืนยันการเผยแพร่ผลงาน'], title: 'หนังสือยืนยันการเผยแพร่ผลงานและเป็นผู้ประดิษฐ์', source: '46e0ad96dd88', Component: lazy(() => import('./InventorConfirmForm')) },
  { match: ['สรุปหลักฐาน'], title: 'แบบฟอร์มสรุปหลักฐาน/เอกสาร ประกอบการนำส่งผลผลิต', Component: lazy(() => import('./EvidenceSummaryForm')) },
  { match: ['รับทราบนโยบายไม่ขยายเวลา'], title: 'ฟอร์มรับทราบนโยบายไม่ขยายเวลา (ทุน FF)', source: 'b69210c76ddf', Component: lazy(() => import('./NoExtendAckForm')) },
  { match: ['ใบสำคัญรับเงิน'], title: 'ใบสำคัญรับเงิน (ทุน FF)', source: '5e1c8d19b988', Component: lazy(() => import('./ReceiptFFForm')) },
  { match: ['เสนอชื่อ', 'นักจัดการงานวิจัยดีเด่น'], title: 'แบบเสนอชื่อรางวัลนักจัดการงานวิจัยดีเด่น 2568', source: '926d6e1cda92', Component: lazy(() => import('./AwardManagerForm')) },
  { match: ['เสนอชื่อ', 'นักวิจัยดีเด่น'], title: 'แบบเสนอชื่อรางวัลนักวิจัยดีเด่น 2568', source: '5875bb749021', Component: lazy(() => import('./AwardResearcherForm')) },
  { match: ['เสนอชื่อ', 'ผลงานวิจัยดีเด่น'], title: 'แบบเสนอชื่อรางวัลผลงานวิจัยดีเด่น 2568', source: '6671597d4e3f', Component: lazy(() => import('./AwardOutstandingWorkForm')) },
]
