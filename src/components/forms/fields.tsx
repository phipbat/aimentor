import type { CSSProperties, ReactNode } from 'react'
import PaperFill from './PaperFill'
import type { PaperFormProps } from './types'

/**
 * ตัวช่วยที่ใช้ร่วมกันของหน้ากระดาษที่เขียนเป็น HTML เอง
 *
 * ทุกค่าที่ส่งเข้าฟังก์ชันพวกนี้ต้องคัดมาจากไฟล์ .docx ของ สวพ. โดยตรง
 * ทั้งขนาดกระดาษ ระยะขอบ และรหัสช่องกรอก ห้ามกะเอาเอง เพราะรหัสช่อง
 * (f000 / g000 / t000) คือสิ่งที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * ถ้าใส่ผิด ค่าที่กรอกจะไปลงผิดตำแหน่งตอนเขียนกลับลงไฟล์ Word
 */

/** ขนาดกระดาษกับระยะขอบของแต่ละใบ อ่านจาก section ของไฟล์ต้นฉบับ */
export function pageStyle(
  width: string,
  height: string,
  top: string,
  right: string,
  bottom: string,
  left: string,
  fontSize = '16pt'
): CSSProperties {
  return {
    '--paper-w': width,
    '--paper-h': height,
    '--paper-mt': top,
    '--paper-mr': right,
    '--paper-mb': bottom,
    '--paper-ml': left,
    '--paper-fs': fontSize,
    fontSize
  } as CSSProperties
}

export interface FieldKit {
  /** ช่องกรอกบรรทัดเดียว ตรงกับจุดไข่ปลาหรือช่องว่างในไฟล์ */
  fill: (id: string, width: string, align?: 'left' | 'center') => ReactNode
  /** พื้นที่เขียนยาว ใช้กับย่อหน้าที่ต้นฉบับเว้นทั้งบรรทัดไว้ */
  area: (id: string, minHeight?: string) => ReactNode
  /** ช่องติ๊ก ทรงตามต้นฉบับ — สี่เหลี่ยมกับวงกลมใช้คนละความหมายในแบบฟอร์มราชการ */
  tick: (id: string, shape?: 'box' | 'circle') => ReactNode
}

export function fieldKit({ values, onChange, isReadonly, onCommit, projectTitle, facultyHint }: PaperFormProps): FieldKit {
  // ช่องที่ขึ้นต้นด้วย x_ คือช่องที่ต้นฉบับไม่มีจุดยึด เขียนกลับลงไฟล์ Word ไม่ได้
  // ต้องให้เห็นด้วยตาว่าต่างจากช่องปกติ ไม่งั้นผู้ใช้จะนึกว่ากรอกแล้วได้ทุกช่อง
  const local = (id: string) => (id.startsWith('x_') ? ' weblocal' : '')

  // ช่องบรรทัดเดียวยืดลงเองเมื่อข้อความยาวเกินช่อง (ดู PaperFill.tsx)
  // ใส่รูป/แผนภาพเปิดจากแถบเครื่องมือ ไม่ใช้ดับเบิลคลิก
  const fill = (id: string, width: string, align: 'left' | 'center' = 'left') => (
    <PaperFill
      key={id}
      id={id}
      value={values[id] ?? ''}
      width={width}
      align={align}
      isReadonly={isReadonly}
      isLocal={id.startsWith('x_')}
      onChange={onChange}
      onCommit={onCommit}
      projectTitle={projectTitle}
      facultyHint={facultyHint}
      allowImage
    />
  )

  const area = (id: string, minHeight = '1.6cm') => (
    <textarea
      className={`paper-area${local(id)}${(values[id] ?? '').trim() ? '' : ' is-empty'}`}
      style={{ minHeight }}
      value={values[id] ?? ''}
      onChange={(e) => onChange(id, e.target.value)}
      onBlur={(e) => onCommit?.(id, e.target.value)}
      readOnly={isReadonly}
      aria-label={id}
    />
  )

  // ต้นฉบับเขียนเป็นวงเล็บว่างให้กาเอง จึงเขียนกลับเป็นเครื่องหมายถูกในวงเล็บนั้น
  const tick = (id: string, shape: 'box' | 'circle' = 'box') => (
    <label className={`paper-tick ${shape}${local(id)}`}>
      <input
        type="checkbox"
        checked={(values[id] ?? '').trim() !== ''}
        onChange={(e) => onChange(id, e.target.checked ? '✓' : '')}
        disabled={isReadonly}
        aria-label={id}
      />
    </label>
  )

  return { fill, area, tick }
}
