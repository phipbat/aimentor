import { useEffect, useState } from 'react'
import { isRequestCanceled } from '../services/chatApi'
import { fetchForms, formatFileSize, groupByCategory, titleWithoutCode } from '../services/formsApi'
import type { ResearchForm } from '../services/formsApi'

interface FormsMenuProps {
  onSelect: (form: ResearchForm) => void
}

/** รายการแบบฟอร์มทุนวิจัยจากเว็บ สวพ. กดแล้วเปิดดูในแผงด้านขวา */
function FormsMenu({ onSelect }: FormsMenuProps) {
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

  return (
    <div className="skill-popup-menu">
      <div className="skill-popup-header">แบบฟอร์มเอกสารทุนวิจัย</div>

      {isLoading && <div className="skill-empty-note">กำลังโหลดรายการแบบฟอร์ม...</div>}
      {!isLoading && hasFailed && (
        <div className="skill-empty-note">เชื่อมต่อฐานข้อมูลแบบฟอร์มไม่ได้ ลองใหม่อีกครั้ง</div>
      )}
      {!isLoading && !hasFailed && !forms.length && (
        <div className="skill-empty-note">ยังไม่มีแบบฟอร์มในระบบ</div>
      )}

      {groupByCategory(forms).map(([label, group]) => (
        <div key={label}>
          <div className="skill-popup-group">{label}</div>

          {group.map((form) => {
            // รหัสฟอร์มขึ้นบรรทัดบนอยู่แล้ว ชื่อจึงต้องตัดรหัสที่ซ้ำออก
            const name = form.code || titleWithoutCode(form.title, form.code)
            const description = form.code ? titleWithoutCode(form.title, form.code) : ''
            const size = formatFileSize(form.file_size)

            if (!form.file_available) {
              // ไฟล์หายจากเซิร์ฟเวอร์ต้นทางจริง ๆ บอกตรง ๆ ดีกว่าให้กดแล้วเจอ error
              return (
                <div key={form.id} className="skill-item-btn form-item is-disabled" title={form.title}>
                  <span className="form-item-head">
                    <span className="skill-command-name">{name}</span>
                    <span className="skill-command-meta">ไม่มีไฟล์</span>
                  </span>
                  {description && <span className="skill-command-desc">{description}</span>}
                </div>
              )
            }

            return (
              <button
                key={form.id}
                type="button"
                className="skill-item-btn form-item"
                onClick={() => onSelect(form)}
                title={form.title}
              >
                {/* รหัสกับป้ายไฟล์อยู่แถวเดียวกัน ช่องจะได้ไม่สูงเกินจำเป็น */}
                <span className="form-item-head">
                  <span className="skill-command-name">{name}</span>
                  <span className="skill-command-meta">
                    <span className="form-chip">{form.file_type.toUpperCase()}</span>
                    {size && <span className="form-size">{size}</span>}
                  </span>
                </span>
                {description && <span className="skill-command-desc">{description}</span>}
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )
}

export default FormsMenu
