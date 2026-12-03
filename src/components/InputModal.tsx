import { useEffect, useRef, useState } from 'react'
import { XIcon } from './Icons'
import type { PromptSuggestion } from '../hooks/usePromptDialog'

interface InputModalProps {
  title: string
  placeholder: string
  value: string
  onChange: (value: string) => void
  onConfirm: (value?: string) => void
  onClose: () => void
  /** ค้นรายชื่อขึ้นมาให้เลือกระหว่างพิมพ์ — ไม่ส่งมาก็เป็นช่องกรอกธรรมดาเหมือนเดิม */
  onSuggest?: (query: string) => Promise<PromptSuggestion[]>
}

/** กล่องกรอกข้อความแทน window.prompt เช่น ตอนสร้าง/เปลี่ยนชื่อโปรเจกต์ */
function InputModal({ title, placeholder, value, onChange, onConfirm, onClose, onSuggest }: InputModalProps) {
  const [list, setList] = useState<PromptSuggestion[]>([])
  const [searching, setSearching] = useState(false)
  // ผู้ใช้เลือกจากรายการแล้ว ไม่ต้องค้นซ้ำด้วยค่าที่เพิ่งใส่ลงไป
  const pickedRef = useRef('')

  /**
   * ค้นรายชื่อระหว่างพิมพ์
   *
   * หน่วงไว้ก่อนยิง เพราะพิมพ์ทีละตัวอักษรจะยิงค้นทุกครั้ง ทะเบียนมีพันกว่าคน
   * และต้องทิ้งผลของคำค้นเก่าที่กลับมาช้ากว่า ไม่งั้นรายการกระพริบสลับไปมา
   */
  useEffect(() => {
    if (!onSuggest) return
    const query = value.trim()
    if (query === pickedRef.current) return
    if (query.length < 2) {
      setList([])
      return
    }
    let dropped = false
    setSearching(true)
    const timer = window.setTimeout(() => {
      onSuggest(query)
        .then((rows) => {
          if (!dropped) setList(rows.slice(0, 8))
        })
        .catch(() => {
          if (!dropped) setList([])
        })
        .finally(() => {
          if (!dropped) setSearching(false)
        })
    }, 250)
    return () => {
      dropped = true
      window.clearTimeout(timer)
    }
  }, [value, onSuggest])

  // เลือกจากรายชื่อ = ตัดสินใจแล้ว ยืนยันให้เลยไม่ต้องกดปุ่มซ้ำ
  const pick = (item: PromptSuggestion) => {
    pickedRef.current = item.value
    setList([])
    onChange(item.value)
    onConfirm(item.value)
  }

  return (
    <div className="search-modal-backdrop" onClick={onClose}>
      <div className="search-modal-content input-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="search-modal-header">
          <span className="search-modal-title">{title}</span>
          <button className="search-modal-close-btn" onClick={onClose} aria-label="ปิดหน้าต่าง">
            <XIcon />
          </button>
        </div>

        {title === 'สร้างโปรเจกต์ใหม่' && (
          <p className="input-modal-desc">
            โปรเจกต์จะรวบรวมแชท ไฟล์ และคำแนะนำเฉพาะต่าง ๆ ไว้ในที่เดียว
            <br />
            เพื่อการทำงานอย่างต่อเนื่อง หรือเพื่อความเป็นระเบียบเรียบร้อย
          </p>
        )}

        <form
          className="input-modal-form"
          onSubmit={(e) => {
            e.preventDefault()
            onConfirm()
          }}
        >
          <div className="ui-search-field input-modal-field">
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={placeholder}
              className="ui-search-field__input"
              autoFocus
              autoComplete="off"
            />
          </div>

          {onSuggest && (list.length > 0 || searching) && (
            <div className="input-modal-suggest" role="listbox">
              {searching && !list.length && <div className="input-modal-suggest-empty">กำลังค้น...</div>}
              {list.map((item) => (
                <button
                  key={item.value + (item.detail || '')}
                  type="button"
                  className="input-modal-suggest-item"
                  onClick={() => pick(item)}
                >
                  <span className="input-modal-suggest-name">{item.label}</span>
                  {item.detail && <span className="input-modal-suggest-detail">{item.detail}</span>}
                </button>
              ))}
            </div>
          )}
          <div className="input-modal-actions">
            <button type="button" onClick={onClose} className="btn-modal-cancel dropdown-item-hover">
              ยกเลิก
            </button>
            <button type="submit" className="btn-modal-confirm">
              ยืนยัน
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default InputModal
