/** สิ่งที่หน้ากระดาษที่เขียนเองแต่ละใบต้องรับเข้าไป */
export interface PaperFormProps {
  values: Record<string, string>
  onChange: (fieldId: string, value: string) => void
  isReadonly?: boolean
  /** พิมพ์เสร็จแล้วออกจากช่อง — ใช้ตอนชื่อโครงการตั้งแล้วให้ AI ไปหาข้อมูลต่อ */
  onCommit?: (fieldId: string, value: string) => void
  /** ชื่อโครงการ — ใช้ตอนสร้างแผนภาพขอบเขต/กรอบแนวคิด */
  projectTitle?: string
  /** คณะ/สังกัด — เปิดเมนูสร้างรูปแล้วเลือกกลุ่มคณะให้อัตโนมัติ */
  facultyHint?: string
}
