import { useEffect, useRef } from 'react'
import type { AutofillProgress } from '../types'
import { SparkleIcon } from './Icons'

interface AutofillBarProps {
  progress: AutofillProgress
}

/**
 * แถบบอกความคืบหน้าตอน AI ทยอยกรอกฟอร์มให้ พร้อมพาสายตาไปที่ช่องที่กำลังกรอก
 *
 * ถ้าไม่มีตัวนี้ ค่าจะโผล่เต็มเอกสารพร้อมกันในพริบตา ผู้ใช้ไม่รู้ว่า AI เติมอะไร
 * ตรงไหนไปบ้าง แล้วต้องไล่อ่านทั้งฉบับเองเพื่อตรวจ
 *
 * ตัวเรนเดอร์ฟอร์มมีสองแบบ และติดรหัสช่องไว้คนละที่
 *   หน้ากระดาษที่ generate ไว้ (PaperFormViewer) -> aria-label   (ดู fields.tsx)
 *   ตัวสำรองที่วางช่องทับไฟล์ .docx (DocxFormViewer) -> data-field-id
 * ต้องหาให้ครบทั้งสองแบบ ไม่งั้นฟอร์มที่ยังไม่มีหน้ากระดาษจะไม่มีไฮไลต์เลย
 */

/** ช่องกรอกของช่องรหัสนี้ ไม่ว่าจะเรนเดอร์ด้วยตัวไหน */
function findField(fieldId: string): HTMLElement | null {
  const id = CSS.escape(fieldId)
  return document.querySelector<HTMLElement>(
    `[data-field-id="${id}"], .paper-page [aria-label="${id}"]`
  )
}
function AutofillBar({ progress }: AutofillBarProps) {
  const markedRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    // ถอดไฮไลต์ของช่องก่อนหน้าเสมอ ไม่งั้นจะค้างสว่างทั้งฟอร์ม
    if (markedRef.current) {
      markedRef.current.classList.remove('is-autofilling')
      markedRef.current = null
    }
    if (!progress.fieldId) return

    const el = findField(progress.fieldId)
    if (!el) return

    el.classList.add('is-autofilling')
    markedRef.current = el

    // เลื่อนตามเฉพาะตอนที่ช่องหลุดออกนอกจอ ถ้าเลื่อนทุกช่องหน้าจะกระตุกตลอดเวลา
    const box = el.getBoundingClientRect()
    const outOfView = box.top < 80 || box.bottom > window.innerHeight - 80
    if (outOfView) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [progress.fieldId])

  // ถอดไฮไลต์ทิ้งตอนแถบหายไป ไม่งั้นช่องสุดท้ายจะค้างสว่าง
  useEffect(() => () => {
    markedRef.current?.classList.remove('is-autofilling')
  }, [])

  const percent = progress.total
    ? Math.round((progress.done / progress.total) * 100)
    : 0
  const isDone = !progress.fieldId

  return (
    <div className="autofill-bar" role="status" aria-live="polite">
      <div className="autofill-bar-head">
        <span className={`autofill-bar-icon ${isDone ? '' : 'is-busy'}`}>
          <SparkleIcon />
        </span>
        <span className="autofill-bar-text">
          {isDone ? (
            <>AI กรอกครบ <b>{progress.total}</b> ช่องแล้ว ตรวจแล้วกดบันทึกลงไฟล์ Word ได้เลย</>
          ) : (
            <>กำลังกรอก: <b>{progress.label}</b></>
          )}
        </span>
        <span className="autofill-bar-count">
          {progress.done}/{progress.total}
        </span>
      </div>
      <div className="autofill-bar-track">
        <div
          className={`autofill-bar-fill ${isDone ? 'is-done' : ''}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}

export default AutofillBar
