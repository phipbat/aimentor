import { useState } from 'react'

interface PromptDialogState {
  title: string
  placeholder: string
  value: string
  onConfirm: (value: string) => void
  /** ค้นรายชื่อขึ้นมาให้เลือกระหว่างพิมพ์ (ไม่ส่งมา = ไม่มีรายการแนะนำ) */
  onSuggest?: (query: string) => Promise<PromptSuggestion[]>
}

/** หนึ่งรายการในรายชื่อที่ขึ้นมาให้เลือก */
export interface PromptSuggestion {
  /** ค่าที่จะถูกใส่ลงช่องเมื่อเลือก */
  value: string
  /** บรรทัดบน เช่น ชื่อ-สกุล */
  label: string
  /** บรรทัดล่าง เช่น คณะ/ตำแหน่ง */
  detail?: string
}

/**
 * จัดการกล่องกรอกข้อความที่ใช้แทน window.prompt
 * เดิมกระจายเป็น state 5 ตัวอยู่ใน view
 */
export function usePromptDialog() {
  const [dialog, setDialog] = useState<PromptDialogState | null>(null)

  const openPrompt = (config: Omit<PromptDialogState, 'value'> & { value?: string }) =>
    setDialog({ value: '', ...config })

  const changeValue = (value: string) =>
    setDialog((prev) => (prev ? { ...prev, value } : prev))

  /**
   * ยืนยันค่าในช่อง — ส่ง override มาได้ตอนผู้ใช้เลือกจากรายชื่อแนะนำ
   *
   * ต้องรับค่ามาตรง ๆ เพราะ setState ยังไม่ทันอัปเดตตอนคลิกเลือก
   * ถ้าอ่านจาก dialog.value จะได้ข้อความที่พิมพ์ค้างไว้ ไม่ใช่ชื่อที่เพิ่งเลือก
   */
  const confirm = (override?: string) => {
    if (!dialog) return
    const trimmed = (override ?? dialog.value).trim()
    if (trimmed) dialog.onConfirm(trimmed)
    setDialog(null)
  }

  const close = () => setDialog(null)

  return { dialog, openPrompt, changeValue, confirm, close }
}
