import { formatFileSize, titleWithoutCode, toApiPath } from '../services/formsApi'
import type { ResearchForm, ResearchFormDetail } from '../services/formsApi'
import DocxViewer from './DocxViewer'
import PaperFormViewer from './PaperFormViewer'
import { findPaperForm } from './forms'
import { DownloadIcon, SparkleIcon, XIcon } from './Icons'

interface FormPanelProps {
  form: ResearchForm | null
  detail: ResearchFormDetail | null
  isLoading: boolean
  hasFailed: boolean
  isImporting: boolean
  onFill: (form: ResearchForm) => void
  onClose: () => void
}

/**
 * แผงแสดงแบบฟอร์มทุนวิจัยฝั่งขวา ใช้ที่เดียวกับแผงเอกสารที่อัปโหลด
 *
 * เบราว์เซอร์เปิดไฟล์ .docx เองไม่ได้ จึงแสดงข้อความที่ API แกะมาให้แทน
 * ผู้ใช้จะได้อ่านฟอร์มได้ทันทีโดยไม่ต้องโหลดไฟล์ไปเปิดใน Word ก่อน
 */
/** ไม่มีอะไรให้แก้ในหน้าตัวอย่าง ผู้ใช้ยังไม่ได้ดึงฟอร์มเข้าห้องแชท */
const NO_VALUES: Record<string, string> = {}
const noop = () => {}

function FormPanel({ form, detail, isLoading, hasFailed, isImporting, onFill, onClose }: FormPanelProps) {
  const meta = detail ?? form

  /* หน้าตัวอย่างต้องใช้ตัวเรนเดอร์เดียวกับตอนกรอก ไม่งั้นผู้ใช้เห็นเอกสารคนละหน้าตา
     สองรอบติดกัน — docx-preview จัดหน้าไม่ตรงกับ Word (ตราครุฑทับหัวเรื่อง
     บรรทัดตัดผิดที่) ส่วนหน้ากระดาษที่สร้างจากไฟล์ต้นฉบับตรงกว่ามาก
     เทียบชื่อด้วยรหัสฟอร์มต่อชื่อเรื่อง เพราะทะเบียนเทียบจากชื่อไฟล์ */
  const paperForm = form ? findPaperForm(`${form.code ?? ''}${form.title ?? ''}`) : null
  // ตัวเรนเดอร์ Word คุมพื้นที่เลื่อนของตัวเองอยู่แล้ว แผงจึงต้องยกที่ให้เต็มความกว้าง
  const showsDocument =
    !isLoading && !hasFailed && Boolean(paperForm || (detail?.file_available && detail?.file_type === 'docx'))

  return (
    <aside className={`right-panel ${form ? '' : 'collapsed'}`}>
      <div className="right-panel-header">
        {/* รหัสฟอร์มไปโชว์เป็นป้ายในแถบข้อมูลอยู่แล้ว ตรงหัวจึงเอาออกไม่ให้ซ้ำ */}
        <span className="right-panel-filename">
          {form ? titleWithoutCode(form.title, form.code) : 'แบบฟอร์ม'}
        </span>
        <button className="close-panel-btn" onClick={onClose} aria-label="ปิดแผงแบบฟอร์ม">
          <XIcon />
        </button>
      </div>

      <div className={`right-panel-body ${showsDocument ? 'no-padding' : ''}`}>
        {meta && (
          <div className="form-preview-meta">
            <span className="form-preview-tag">{meta.category_label}</span>
            {meta.code && <span className="form-preview-tag">{meta.code}</span>}
            <span className="form-preview-tag">
              {[meta.file_type.toUpperCase(), formatFileSize(meta.file_size)].filter(Boolean).join(' · ')}
            </span>
            {meta.file_available && (
              <>
                <a
                  className="form-preview-download"
                  href={meta.download_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <DownloadIcon />
                  ดาวน์โหลด
                </a>

                {meta.file_type === 'docx' && (
                  <button
                    type="button"
                    className="form-preview-fill"
                    onClick={() => onFill(meta)}
                    disabled={isImporting}
                  >
                    <SparkleIcon />
                    {isImporting ? 'กำลังเปิดเอกสาร...' : 'ให้ AI กรอกให้'}
                  </button>
                )}
              </>
            )}
          </div>
        )}

        {isLoading && <div className="no-docs-message">กำลังเปิดแบบฟอร์ม...</div>}

        {!isLoading && hasFailed && (
          <div className="no-docs-message">เปิดแบบฟอร์มไม่สำเร็จ ลองใหม่อีกครั้ง</div>
        )}

        {/* .docx เรนเดอร์ให้เหมือน Word ได้ ส่วนชนิดอื่นทำได้แค่บอกให้ไปดาวน์โหลด */}
        {/* มีหน้ากระดาษที่สร้างจากไฟล์ต้นฉบับแล้ว ใช้ตัวนั้นก่อนเสมอ
            ไม่ต้องรอโหลดรายละเอียดจาก API ด้วย เพราะเนื้อหาอยู่ในตัวคอมโพเนนต์แล้ว */}
        {!isLoading && !hasFailed && paperForm && (
          <PaperFormViewer
            key={paperForm.title}
            Component={paperForm.Component}
            values={NO_VALUES}
            onChange={noop}
            isReadonly
          />
        )}

        {!isLoading && !hasFailed && !paperForm && detail && (
          detail.file_available && detail.file_type === 'docx' ? (
            <DocxViewer url={toApiPath(detail.download_url)} />
          ) : (
            <div className="no-docs-message">
              {detail.content_note || 'อ่านเนื้อหาไฟล์นี้อัตโนมัติไม่ได้ กดดาวน์โหลดเพื่อเปิดดูแทน'}
            </div>
          )
        )}
      </div>
    </aside>
  )
}

export default FormPanel
