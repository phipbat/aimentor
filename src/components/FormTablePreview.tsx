import { useEffect, useState } from 'react'
import type { FormField } from '../types'
import { bindDraftToFields, draftToGrid, type FormTableDraft } from '../utils/formTables'

/**
 * ตารางที่ AI เสนอในแชท ให้ตรวจก่อนใส่ลงเอกสาร
 *
 * ค่ายังไม่เขียนลงฟอร์มจนกว่าจะกดยืนยัน — ตารางในแบบฟอร์มราชการมีหลายคอลัมน์
 * ถ้าใส่ลงหน้ากระดาษทันที ผู้ใช้ตามไม่ทันว่า AI เติมอะไรไปบ้าง
 * (ยกเว้นระบบ auto-apply แล้ว — ปุ่มจะขึ้นว่าใส่แล้วทันที)
 */
function FormTablePreview({ draft, fields, values, onApply, onNext }: {
  draft: FormTableDraft
  fields: FormField[]
  values?: Record<string, string>
  onApply: (values: Record<string, string>, title: string) => void
  onNext?: () => void
}) {
  const grid = draftToGrid(draft, fields)
  const bound = bindDraftToFields(draft, fields)
  const boundIds = Object.keys(bound)
  const alreadyInForm = Boolean(
    boundIds.length &&
    boundIds.every((id) => String(values?.[id] || '').trim() === bound[id])
  )
  const [applied, setApplied] = useState(alreadyInForm)
  useEffect(() => {
    if (alreadyInForm) setApplied(true)
  }, [alreadyInForm])

  const hasRealData = boundIds.length > 0 || grid.rows.some((row) =>
    row.some((cell) => {
      const text = String(cell || '').trim()
      return text && text !== '—'
    })
  )
  const count = boundIds.length || grid.rows.reduce(
    (sum, row) => sum + row.filter((cell) => String(cell || '').trim() && String(cell).trim() !== '—').length, 0
  )

  return (
    <div className="form-draft">
      <div className="form-draft-head">
        <span className="form-draft-title">{draft.title}</span>
        <span className="form-draft-hint">
          {applied
            ? 'ใส่ลงเอกสารแล้ว — ตรวจบนหน้ากระดาษได้'
            : hasRealData
              ? 'ตรวจตารางนี้ก่อนใส่ลงเอกสาร'
              : 'โครงตารางว่าง — กดใส่ข้อมูลลงตารางก่อน'}
        </span>
      </div>
      <div className="form-draft-scroll">
        <table className="form-draft-table">
          {grid.columns.length > 0 && (
            <thead>
              <tr>
                {grid.columns.map((col) => (
                  <th key={col}>{col}</th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {(grid.rows.length ? grid.rows : [['—']]).map((row, index) => (
              <tr key={index}>
                {(row.length ? row : ['']).map((cell, col) => (
                  <td key={col}>{cell || '—'}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="form-draft-actions">
        <button
          type="button"
          className="msg-fill-btn"
          disabled={applied || !boundIds.length || !hasRealData}
          onClick={() => {
            onApply(bound, draft.title)
            setApplied(true)
          }}
        >
          {applied ? 'ใส่ลงเอกสารแล้ว' : hasRealData ? `ใส่ลงเอกสาร (${count} ช่อง)` : 'รอใส่ข้อมูลก่อน'}
        </button>
        {applied && onNext && (
          <button type="button" className="msg-fill-btn is-next" onClick={onNext}>
            ไปข้อถัดไป
          </button>
        )}
        {!hasRealData && (
          <span className="form-draft-hint">เห็นโครงแล้ว — เลือก "ใส่ข้อมูลลงตาราง" ในแชท</span>
        )}
        {hasRealData && !boundIds.length && (
          <span className="form-draft-hint">ยังจับ id ช่องไม่ตรง — กดปรับตารางใหม่</span>
        )}
      </div>
    </div>
  )
}

export default FormTablePreview
