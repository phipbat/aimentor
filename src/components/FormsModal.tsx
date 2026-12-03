import { useEffect, useMemo, useState } from 'react'
import { isRequestCanceled } from '../services/chatApi'
import { fetchForms, formatFileSize, groupByCategory, titleWithoutCode, toApiPath } from '../services/formsApi'
import type { ResearchForm } from '../services/formsApi'
import FormPreview from './FormPreview'
import PaperThumb from './PaperThumb'
import { findPaperForm } from './forms'
import { XIcon } from './Icons'

interface FormsModalProps {
  onSelect: (form: ResearchForm) => void
  onClose: () => void
}

/**
 * แผงเลือกแบบฟอร์มทุนวิจัยของ สวพ. ชิดขอบขวาของจอ
 *
 * เดิมเป็นกล่องกลางจอที่มีช่องค้นหากับการ์ดชื่อเรียงเป็นตาราง แต่รายการที่เปิดใช้จริง
 * มีไม่กี่ใบ กล่องกว้าง ๆ จึงเหลือที่ว่างเปล่ากลางหน้า และชื่อหลายใบก็คล้ายกันจนแยกไม่ออก
 * ตอนนี้แสดงเป็นรูปย่อหน้าแรกของแต่ละใบเรียงลงมา กดที่รูปได้เลย — เห็นของจริงแล้วเลือกถูกใบ
 */
function FormsModal({ onSelect, onClose }: FormsModalProps) {
  const [forms, setForms] = useState<ResearchForm[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasFailed, setHasFailed] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    fetchForms(controller.signal)
      .then((rows) => {
        setForms(rows)
        setIsLoading(false)
      })
      .catch((error) => {
        if (isRequestCanceled(error)) return
        setForms([])
        setHasFailed(true)
        setIsLoading(false)
      })
    return () => controller.abort()
  }, [])

  // Escape ต้องปิดได้เสมอ ไม่งั้นแผงค้างแล้วผู้ใช้หาทางออกไม่เจอ
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const groups = useMemo(() => groupByCategory(forms), [forms])
  const total = forms.length

  return (
    <div className="forms-modal-backdrop" onClick={onClose}>
      <div
        className="forms-modal"
        role="dialog"
        aria-label="แบบฟอร์มเอกสารทุนวิจัย"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="forms-modal-head">
          <div>
            <div className="forms-modal-title">แบบฟอร์มเอกสารทุนวิจัย</div>
            <div className="forms-modal-sub">
              {isLoading ? 'กำลังโหลด...' : `${total} แบบฟอร์ม`}
            </div>
          </div>
          <button
            type="button"
            className="forms-modal-close"
            onClick={onClose}
            aria-label="ปิด"
          >
            <XIcon />
          </button>
        </div>

        <div className="forms-modal-body">
          {isLoading && <div className="forms-modal-note">กำลังโหลดรายการแบบฟอร์ม...</div>}
          {!isLoading && hasFailed && (
            <div className="forms-modal-note">เชื่อมต่อฐานข้อมูลแบบฟอร์มไม่ได้ ลองใหม่อีกครั้ง</div>
          )}
          {!isLoading && !hasFailed && !total && (
            <div className="forms-modal-note">ยังไม่มีแบบฟอร์มในระบบ</div>
          )}

          {groups.map(([label, group]) => (
            <section key={label} className="forms-modal-group">
              <h3 className="forms-modal-group-title">
                {label}
                <span className="forms-modal-group-count">{group.length}</span>
              </h3>

              <div className="forms-thumb-list">
                {group.map((form) => {
                  const name = titleWithoutCode(form.title, form.code)
                  const size = formatFileSize(form.file_size)
                  const paperForm = findPaperForm(`${form.code ?? ''}${form.title ?? ''}`)

                  // ไฟล์หายจากเซิร์ฟเวอร์ต้นทางจริง บอกตรง ๆ ดีกว่าให้กดแล้วเจอ error
                  if (!form.file_available) {
                    // ไม่ใส่ title — ชื่อเต็มโชว์เป็นตัวหนังสือในการ์ดอยู่แล้ว ทูลทิปของเบราว์เซอร์
                    // เป็นกล่องดำลอยนอกดีไซน์ ตัดคำครึ่ง ๆ แถมตำแหน่งไม่ตรงกับการ์ดอีกต่างหาก
                    return (
                      <div key={form.id} className="forms-thumb is-disabled">
                        <div className="forms-thumb-missing">ไม่มีไฟล์</div>
                        <span className="forms-thumb-name">{form.code || name}</span>
                      </div>
                    )
                  }

                  return (
                    <button
                      key={form.id}
                      type="button"
                      className="forms-thumb"
                      onClick={() => onSelect(form)}
                    >
                      {/* ใบที่มีหน้ากระดาษสร้างจาก .docx ต้นฉบับแล้วใช้ตัวนั้น (จัดหน้าตรงกับ Word)
                          เทียบชื่อแบบเดียวกับ FormPanel ใบที่ยังไม่มีค่อยเรนเดอร์ .docx ในเบราว์เซอร์แทน */}
                      {paperForm ? (
                        <PaperThumb Component={paperForm.Component} width={220} />
                      ) : (
                        <FormPreview docxUrl={toApiPath(form.download_url)} width={220} />
                      )}
                      <span className="forms-thumb-name">{form.code || name}</span>
                      {form.code && <span className="forms-thumb-sub">{name}</span>}
                      {size && <span className="forms-thumb-size">{size}</span>}
                    </button>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}

export default FormsModal
