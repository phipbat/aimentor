import type { ComponentType } from 'react'
import { GENERATED_FORMS } from './generated'
import type { PaperFormProps } from './types'

/**
 * ทะเบียนแบบฟอร์มหน้ากระดาษ
 *
 * ทุกใบสร้างจากไฟล์ .docx ด้วย gen_forms.py (GENERATED_FORMS)
 * เทียบชื่อไฟล์แบบไม่สนช่องว่าง เพราะชื่อที่ สวพ. ตั้งมาเขียนไม่เหมือนกันทุกใบ
 *
 * ต้องเทียบหลายคำพร้อมกัน ไม่ใช่คำเดียว เพราะเลขแบบฟอร์มซ้ำกันข้ามหมวด
 * เช่น "สวพ.01" มีทั้งข้อเสนอโครงการวิจัยทุนภายใน ทุน FF และหนังสือนำส่งของทุนภายนอก
 */
export interface PaperForm {
  /** ทุกคำต้องปรากฏในชื่อไฟล์ (ตัดช่องว่างออกแล้ว) ถึงจะถือว่าตรงใบนี้ */
  match: string[]
  /** ถ้ามีคำใดคำหนึ่งในนี้ปรากฏในชื่อไฟล์ ให้ข้ามใบนี้ (กันชนข้ามหมวด) */
  exclude?: string[]
  title: string
  /** ลายนิ้วมือของต้นฉบับที่ใช้สร้างหน้ากระดาษ (gen_forms.py เขียนไว้) */
  source?: string
  Component: ComponentType<PaperFormProps>
}

const ALL_FORMS: PaperForm[] = [...GENERATED_FORMS]

function matchesForm(compact: string, form: { match: string[]; exclude?: string[] }): boolean {
  if (!form.match.every((word) => compact.includes(word))) return false
  if (form.exclude?.some((word) => compact.includes(word))) return false
  return true
}

export function findPaperForm(filename: string): PaperForm | null {
  const compact = (filename || '').replace(/\s+/g, '')
  return ALL_FORMS.find((form) => matchesForm(compact, form)) ?? null
}

export type { PaperFormProps }
