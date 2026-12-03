import { useEffect, useMemo, useRef, useState } from 'react'
import type {
  AutofillProgress,
  DocItem,
  FormField,
  FormSchema,
  FormTopicScope,
  ProjectPresence
} from '../types'
import AutofillBar from './AutofillBar'
import DocxFormViewer from './DocxFormViewer'
import PaperFormViewer from './PaperFormViewer'
import DocumentVersions from './DocumentVersions'
import FormTopics from './FormTopics'
import { findPaperForm } from './forms'
import type { FormLayout } from '../types'
import DocxViewer from './DocxViewer'
import { templateFileUrl } from '../services/chatApi'
import { ChevronDownIcon, DownloadIcon, XIcon } from './Icons'

const TOOLS_OPEN_KEY = 'aimentor_doc_tools_open'

type PanelTab = 'form' | 'document'

interface DocumentPanelProps {
  activeDoc: DocItem | null
  isOpen: boolean
  pdfSearchQuery: string
  reloadCounter: number
  onClose: () => void
  /** แบบฟอร์มที่กรอกบนเว็บได้ — null แปลว่ายังไม่ได้สแกนหรือสแกนไม่ได้ */
  formSchema: FormSchema | null
  formValues: Record<string, string>
  isFormLoading: boolean
  isFormSaving: boolean
  formNotice: string
  onLoadForm: (filename: string) => void
  /** กู้คืนเวอร์ชันแล้ว ไฟล์บนเซิร์ฟเวอร์เปลี่ยน ต้องโหลดใหม่ทั้งฟอร์มและตัวแสดงผล */
  onDocumentRestored: (filename: string, notice?: string) => void
  onChangeFormValue: (fieldId: string, value: string) => void
  /** พิมพ์เสร็จแล้วออกจากช่อง — ชื่อโครงการใช้สั่ง AI ไปหาข้อมูลต่อ */
  onCommitFormValue?: (fieldId: string, value: string) => void
  /** บันทึกค่าล่าสุดลงไฟล์ แล้วดาวน์โหลด .docx ที่กรอกแล้วลงเครื่อง */
  onDownloadForm: () => void
  /** สถานะอ้างอิงจากแชท — โชว์แบนเนอร์ไฮไลต์ + ลิงก์กลับแชท */
  citationFocus?: {
    filename: string
    query: string
    n: number
    label: string
    note?: string | null
    relatedNs: number[]
  } | null
  onReturnToCitationChat?: () => void
  onClearCitationFocus?: () => void
  /** ฟอนต์ ขนาด ระยะบรรทัด ขอบกระดาษ จุดขึ้นหน้าใหม่ — ไม่ส่งมาจะไม่มีแผงจัดรูปแบบ */
  formLayout?: FormLayout
  onChangeFormLayout?: (layout: FormLayout) => void
  /** เริ่มถาม-ตอบเรื่องแบบฟอร์มในห้องแชท */
  onStartInterview: () => void
  /** เปิดแผงใส่รูป/แผนภาพ (แทนดับเบิลคลิกที่ช่อง) */
  onOpenImageTool?: () => void
  /** หัวข้อทั้งหมดของเอกสาร พร้อมสถานะสโคป (ดู FormTopics.tsx) */
  formTopics: { title: string; fields: FormField[] }[]
  formScope: FormTopicScope | null
  /** ผู้ใช้จิ้มช่องบนหน้ากระดาษ — ให้ฝั่งแชทย้ายไปคุยเรื่องข้อนั้น */
  onFormFieldPick?: (fieldId: string) => void
  askedTopics: string[]
  onScopeTopic: (title: string) => void
  onClearScope: () => void
  /** รู้รวมนักวิจัยจากทะเบียน (สูงสุด 3 คน) */
  onFillFromDirectory: () => void
  /** อยู่ในแชทโปรเจกต์ — รู้รวมดึงจากสมาชิกกลุ่มแทนการพิมพ์ชื่อ */
  directoryFromProject?: boolean
  /** คนแรกใช้เติมหัวหนังสือ คนอื่นเป็นผู้ร่วม */
  profile?: { display_name: string; position: string; faculty: string; unit: string } | null
  profiles?: Array<{
    display_name: string
    position: string
    faculty: string
    unit: string
    full_name?: string
  }>
  onForgetProfile?: () => void
  onRemoveDirectoryPerson?: (person: {
    display_name: string
    position: string
    faculty: string
    unit: string
    full_name?: string
  }) => void
  maxTeamResearchers?: number
  /** ความคืบหน้าตอน AI ทยอยกรอก — null คือไม่ได้กำลังกรอก */
  autofillProgress: AutofillProgress | null
  /** สมาชิกกลุ่มที่กำลังอยู่ในโปรเจกต์ — ใช้โชว์บนเอกสารว่าใครอยู่ข้อไหน */
  projectPresence?: ProjectPresence[]
}

/** แผงแสดงเอกสารฝั่งขวา — .docx กรอกลงบนหน้าเอกสารได้เลย */
function DocumentPanel({
  activeDoc,
  isOpen,
  pdfSearchQuery,
  reloadCounter,
  onClose,
  formSchema,
  formValues,
  isFormLoading,
  isFormSaving,
  formNotice,
  onLoadForm,
  onDocumentRestored,
  onChangeFormValue,
  onCommitFormValue,
  onDownloadForm,
  citationFocus = null,
  onReturnToCitationChat,
  onClearCitationFocus,
  formLayout,
  onChangeFormLayout,
  autofillProgress,
  onStartInterview,
  onOpenImageTool,
  formTopics,
  formScope,
  projectPresence = [],
  onFormFieldPick,
  askedTopics,
  onScopeTopic,
  onClearScope,
  onFillFromDirectory,
  directoryFromProject = false,
  profile,
  profiles = [],
  onForgetProfile,
  onRemoveDirectoryPerson,
  maxTeamResearchers = 3
}: DocumentPanelProps) {
  const team = profiles.length ? profiles : profile ? [profile] : []
  const filename = activeDoc?.filename ?? ''
  const isPdf = filename.toLowerCase().endsWith('.pdf')
  const isDocx = filename.toLowerCase().endsWith('.docx')
  const docPeers = useMemo(() => {
    const basename = (path: string) => path.replace(/^.*[/\\]/, '')
    return projectPresence.filter((row) => {
      if (row.is_self) return false
      // มีหัวข้อ/ช่อง = โชว์บนรายการหัวข้อทันที แม้ activity ยังเป็น chatting
      if (row.topic || row.field_id) {
        if (!filename || !row.filename) return true
        return basename(row.filename) === basename(filename)
      }
      if (row.activity !== 'editing' && row.activity !== 'files') return false
      if (!filename || !row.filename) return Boolean(row.filename)
      return basename(row.filename) === basename(filename)
    })
  }, [projectPresence, filename])

  const [tab, setTab] = useState<PanelTab>('form')
  const [highlightFound, setHighlightFound] = useState<boolean | null>(null)
  const [toolsOpen, setToolsOpen] = useState(() => {
    try {
      return localStorage.getItem(TOOLS_OPEN_KEY) !== '0'
    } catch {
      return true
    }
  })
  const toggleTools = () => {
    setToolsOpen((was) => {
      const next = !was
      try {
        localStorage.setItem(TOOLS_OPEN_KEY, next ? '1' : '0')
      } catch {
        // โหมดส่วนตัวเขียน localStorage ไม่ได้ — จำได้แค่รอบนี้
      }
      return next
    })
  }

  // .pdf เปิดด้วยตัวอ่านของเบราว์เซอร์ได้เลย ส่วน .docx เรนเดอร์เองในหน้าเว็บ
  const iframeSrc = isPdf ? activeDoc?.fileUrl : null

  // เปิดไฟล์ Word ใบใหม่ ให้ไปสแกนช่องกรอกให้เลย จะได้กรอกได้ทันที
  //
  // จำไฟล์ที่สั่งสแกนไปแล้วไว้เอง ไม่ดูจาก formSchema อย่างเดียว เพราะระหว่างสแกน formSchema เป็น null
  // ถ้าใช้แค่ formSchema เป็นเงื่อนไข มันจะสั่งสแกนซ้ำอีกรอบทันที
  const requestedRef = useRef('')
  useEffect(() => {
    if (!isOpen || !isDocx || !filename) return
    if (requestedRef.current === filename || formSchema?.filename === filename) return
    requestedRef.current = filename
    onLoadForm(filename)
    // onLoadForm เปลี่ยนทุก render ของ useChat จงใจไม่ใส่ไว้ใน deps
  }, [isOpen, isDocx, filename, formSchema?.filename])

  useEffect(() => {
    setTab('form')
  }, [filename])

  // เปิดอ้างอิงจากแชท → ไปแท็บดูเอกสารเพื่อไฮไลต์หัวข้อ
  useEffect(() => {
    if (citationFocus) {
      setTab('document')
      setHighlightFound(null)
    } else {
      setHighlightFound(null)
    }
  }, [citationFocus?.n, citationFocus?.filename, citationFocus?.query])

  // แบบฟอร์มที่เขียนหน้ากระดาษไว้เองเป็น HTML ให้หน้าตาตรงกับ Word มากกว่าตัวเรนเดอร์อัตโนมัติ
  //
  // แต่หน้ากระดาษสร้างจากไฟล์ต้นฉบับรุ่นหนึ่ง ถ้าไฟล์ที่เปิดอยู่เป็นคนละรุ่น (สวพ. แก้ไฟล์บนเว็บ
  // แล้วยังไม่ได้สร้างหน้ากระดาษใหม่) รหัสช่องจะชี้ผิดย่อหน้า ค่าที่กรอกไปลงผิดที่ในไฟล์ Word
  // จึงไม่ใช้หน้ากระดาษนั้น แล้วใช้ช่องกรอกที่สแกนจากไฟล์จริงแทน ซึ่งตรงกับไฟล์เสมอ
  // ใบที่ยังไม่มีลายนิ้วมือ (หน้ากระดาษรุ่นก่อนมีระบบนี้) ใช้ได้ตามเดิม
  const matchedPaper = isDocx ? findPaperForm(filename) : null
  const paperOutdated = Boolean(
    matchedPaper?.source &&
      formSchema?.filename === filename &&
      formSchema.fingerprint &&
      formSchema.fingerprint !== matchedPaper.source
  )
  const paperForm = paperOutdated ? null : matchedPaper
  // ระหว่างสแกนใบใหม่ formSchema กับค่าที่กรอกยังเป็นของใบก่อนหน้า ห้ามเอามาแสดงหรือบันทึก
  // (เคยทำให้เปิดใบใหม่แล้วยังเห็นเอกสารใบเดิม และค่าที่กรอกไปลงไฟล์ผิดใบ)
  const schemaReady = Boolean(formSchema) && formSchema?.filename === filename
  const hasForm = isDocx && schemaReady && (Boolean(paperForm) || Boolean(formSchema?.fields?.length))
  const showsForm = hasForm && tab === 'form'
  const filledCount = Object.values(formValues).filter((v) => String(v || '').trim()).length
  const fillableCount = formSchema?.fields.filter((f) => f.kind !== 'checkbox').length ?? 0

  // บอกขั้นถัดไปเป็นประโยคเดียว ผู้ใช้จะได้ไม่ต้องเดาว่าปุ่มไหนต้องกดก่อน
  const stepHint = !filledCount
    ? 'ยังไม่ได้กรอกอะไรเลย — เริ่มจากกดปุ่ม 1 หรือ 2 หรือพิมพ์ลงบนหน้ากระดาษได้เลย'
    : filledCount < fillableCount
      ? `กรอกแล้ว ${filledCount}/${fillableCount} ช่อง — ระบบบันทึกอัตโนมัติ`
      : `กรอกครบ ${filledCount} ช่องแล้ว — ตรวจความถูกต้องแล้วกดดาวน์โหลด Word ได้เลย`

  return (
    <aside className={`right-panel ${isOpen ? '' : 'collapsed'}`}>
      <div className="right-panel-header">
        <span className="right-panel-filename">{activeDoc?.filename || 'แผงเอกสาร'}</span>
        <div className="right-panel-actions">
          {/* เอกสารที่กรอกแล้วต้องเอาออกไปใช้งานต่อได้ ไม่งั้นกรอกเสร็จก็ติดอยู่ในเว็บ
              download ใส่ชื่อไฟล์ไว้ด้วย ไม่งั้นเบราว์เซอร์จะตั้งชื่อตาม URL ที่ถูก encode มา */}
          {activeDoc?.fileUrl && (
            <a
              className="panel-download-btn"
              href={activeDoc.fileUrl}
              download={activeDoc.filename}
              title="ดาวน์โหลดเอกสาร"
              aria-label="ดาวน์โหลดเอกสาร"
            >
              <DownloadIcon />
            </a>
          )}
          <button className="close-panel-btn" onClick={onClose} aria-label="ปิดแผงเอกสาร">
            <XIcon />
          </button>
        </div>
      </div>

      {hasForm && (
        <div className="doc-panel-tabs">
          <button
            type="button"
            className={`doc-panel-tab ${tab === 'form' ? 'active' : ''}`}
            onClick={() => setTab('form')}
          >
            กรอกฟอร์ม
            <span className="doc-panel-tab-count">
              {filledCount}/{fillableCount}
            </span>
          </button>
          <button
            type="button"
            className={`doc-panel-tab ${tab === 'document' ? 'active' : ''}`}
            onClick={() => setTab('document')}
          >
            ดูตัวอย่างก่อนพิมพ์
          </button>
          {showsForm && (
            <button
              type="button"
              className={`doc-tools-toggle ${toolsOpen ? '' : 'is-closed'}`}
              onClick={toggleTools}
              aria-expanded={toolsOpen}
              title={toolsOpen ? 'พับแถบเครื่องมือ' : 'แสดงแถบเครื่องมือ'}
            >
              เครื่องมือ
              <ChevronDownIcon />
            </button>
          )}
        </div>
      )}

      {showsForm && toolsOpen && (
        <div className="doc-form-steps">
          {/* เรียงเป็นขั้นตอนพร้อมเลขกำกับ ผู้ใช้จะได้รู้ว่าต้องกดอะไรก่อนหลัง และกดข้ามได้ถ้าไม่ต้องใช้ */}
          <div className="doc-form-hint">{stepHint}</div>

          {/* สองกลุ่ม: ซ้ายคือขั้นตอนกรอก ขวาคือบันทึก/เอาไฟล์ออก แผงแคบแล้วกลุ่มขวาขึ้นบรรทัดใหม่ทั้งก้อน
              ไม่กระจายปนกันจนดูรก */}
          <div className="doc-form-actions">
            <div className="doc-form-group">
              <button
                type="button"
                className="step-btn"
                onClick={onFillFromDirectory}
                disabled={isFormSaving || team.length >= maxTeamResearchers}
                title={
                  directoryFromProject
                    ? `ดึงจากสมาชิกกลุ่มโปรเจกต์ แล้วรู้รวมสูงสุด ${maxTeamResearchers} คน — คนแรก = หัวหน้า`
                    : `ค้นทะเบียนนักวิจัยแล้วรู้รวมได้สูงสุด ${maxTeamResearchers} คน — คนแรกเติมหัวหนังสือ`
                }
              >
                <span className="step-no">1</span>
                {directoryFromProject ? 'รู้รวมจากกลุ่ม' : 'รู้รวม'}
                {team.length ? ` (${team.length}/${maxTeamResearchers})` : ''}
              </button>

              {team.length > 0 && (
                <div className="doc-profile-list">
                  {team.map((person, index) => (
                    <span
                      key={`${person.display_name}-${index}`}
                      className="doc-profile"
                      title={`${person.position || ''} ${person.faculty || person.unit || ''}`.trim()}
                    >
                      {index === 0 ? 'หัวหน้า' : `ร่วม ${index}`}: {person.display_name}
                      {onRemoveDirectoryPerson && (
                        <button
                          type="button"
                          className="doc-profile-clear"
                          onClick={() => onRemoveDirectoryPerson(person)}
                        >
                          ลบ
                        </button>
                      )}
                    </span>
                  ))}
                  {onForgetProfile && team.length > 1 && (
                    <button type="button" className="doc-profile-clear" onClick={onForgetProfile}>
                      ล้างทั้งหมด
                    </button>
                  )}
                </div>
              )}

              <button
                type="button"
                className="step-btn"
                onClick={onStartInterview}
                disabled={isFormSaving}
                title="เริ่มถามข้อแรกในแชท แล้วตอบทีละข้อได้เลย"
              >
                <span className="step-no">2</span>
                ตอบคำถามในแชท
              </button>

              {onOpenImageTool && (
                <button
                  type="button"
                  className="step-btn"
                  onClick={onOpenImageTool}
                  disabled={isFormSaving}
                  title="เปิดแผงค้นหา/สร้างแผนภาพหรือรูปใส่ลงช่องที่ล็อกไว้"
                >
                  <span className="step-no">3</span>
                  ใส่รูป/แผนภาพ
                </button>
              )}

              {/* ล็อกทีละหัวข้อ — หน้ากระดาษจะวงช่องของหัวข้อนั้นไว้ และคำตอบในแชทโอนลงช่องได้ */}
              <FormTopics
                topics={formTopics}
                values={formValues}
                scope={formScope}
                asked={askedTopics}
                disabled={isFormSaving}
                onScope={onScopeTopic}
                onClear={onClearScope}
                peers={docPeers}
              />
            </div>

            <div className="doc-form-group is-output">
              <span className="doc-autosave-hint" title="ระบบบันทึกลงไฟล์ให้อัตโนมัติเมื่อมีการกรอก">
                {isFormSaving ? 'กำลังบันทึก…' : 'บันทึกอัตโนมัติ'}
              </span>

              {/* ทุกครั้งที่บันทึก เซิร์ฟเวอร์เก็บสำเนาไว้เป็นเวอร์ชัน เปิดดูย้อนหลังและกู้คืนได้ */}
              <DocumentVersions
                filename={filename}
                reloadKey={reloadCounter}
                disabled={isFormSaving}
                onRestored={(name) => onDocumentRestored(name, 'กู้คืนเอกสารเป็นเวอร์ชันที่เลือกแล้ว')}
              />

              {/* ดาวน์โหลดจะบันทึกค่าล่าสุดก่อนแล้วค่อยดึงไฟล์ */}
              <button
                type="button"
                className="btn-pill-primary sm doc-download-btn"
                onClick={onDownloadForm}
                disabled={isFormSaving}
              >
                <DownloadIcon />
                ดาวน์โหลด Word
              </button>
            </div>
          </div>

          {formSchema?.filename === filename && formSchema.manual_edit && (
            <div className="doc-form-notice">
              ไฟล์นี้ถูกแก้ไขอิสระแบบ Word แล้ว — ดาวน์โหลด Word จะได้ไฟล์ที่แก้ไว้
              แต่ถ้ามีการบันทึกช่องกรอกอัตโนมัติ ระบบจะสร้างไฟล์ใหม่จากต้นฉบับและการแก้ไขอิสระจะหาย
            </div>
          )}

          {paperOutdated && (
            <div className="doc-form-notice">
              ไฟล์นี้เป็นรุ่นที่ สวพ. แก้ไขใหม่ หน้ากระดาษในระบบยังเป็นรุ่นเก่า
              จึงแสดงช่องกรอกจากไฟล์จริงแทน ค่าที่กรอกจะลงไฟล์ Word ถูกตำแหน่ง
            </div>
          )}

          {formNotice && !autofillProgress && (
            <div className="doc-form-notice">{formNotice}</div>
          )}
        </div>
      )}

      {citationFocus && (
        <div className="citation-focus-bar">
          <div className="citation-focus-copy">
            <span className="citation-focus-n">อ้างอิง [{citationFocus.n}]</span>
            <span className="citation-focus-file">
              จากไฟล์ · {citationFocus.filename || activeDoc?.filename || 'ไม่ระบุไฟล์'}
            </span>
            <span className="citation-focus-label">
              ประเด็น: {citationFocus.label || citationFocus.query || 'ไม่ระบุหัวข้อ'}
            </span>
            {citationFocus.note && citationFocus.note !== citationFocus.label && (
              <span className="citation-focus-query">รายละเอียด: {citationFocus.note}</span>
            )}
            {citationFocus.relatedNs.length > 1 && (
              <span className="citation-focus-related">
                เกี่ยวข้อง [{citationFocus.relatedNs.join('] [')}]
              </span>
            )}
            {highlightFound === true && (
              <span className="citation-focus-status is-ok">
                พบในเอกสาร — ไฮไลต์สีเหลืองแล้ว
              </span>
            )}
            {highlightFound === false && (
              <span className="citation-focus-status is-miss">
                ไม่พบข้อความตรงกับหัวข้อนี้ในไฟล์ — เปิดเอกสารต้นทางให้แล้ว ตรวจจากเนื้อหาที่เกี่ยวข้อง
              </span>
            )}
            {highlightFound == null && (
              <span className="citation-focus-query">กำลังค้นหาและไฮไลต์ในเอกสาร…</span>
            )}
          </div>
          <div className="citation-focus-actions">
            {onReturnToCitationChat && (
              <button
                type="button"
                className="citation-focus-btn"
                onClick={onReturnToCitationChat}
                title="กลับไปเอกสารที่กำลังทำ"
              >
                กลับไปเอกสาร
              </button>
            )}
            {onClearCitationFocus && (
              <button type="button" className="citation-focus-btn is-muted" onClick={onClearCitationFocus}>
                ปิด
              </button>
            )}
          </div>
        </div>
      )}

      {showsForm && autofillProgress && (
        <AutofillBar progress={autofillProgress} />
      )}


      <div className={`right-panel-body ${isPdf || isDocx ? 'no-padding' : ''}`}>
        {!activeDoc ? (
          <div className="no-docs-message">ไม่มีเอกสารที่เปิดแสดงในขณะนี้</div>
        ) : iframeSrc ? (
          <div className="pdf-viewer-container">
            <iframe
              key={`${activeDoc.filename}-${reloadCounter}`}
              src={`${iframeSrc}${
                pdfSearchQuery ? `#search=${encodeURIComponent(pdfSearchQuery)}&` : '#'
              }zoom=75&toolbar=1`}
              width="100%"
              height="100%"
              title={activeDoc.filename}
              className="pdf-iframe"
            />
          </div>
        ) : citationFocus && isDocx && activeDoc.fileUrl ? (
          /* อ้างอิงต้องเปิดตัวดูเอกสาร+ไฮไลต์ทันที ห้ามไปค้างที่หน้าโหลดฟอร์ม */
          <DocxViewer
            key={`${activeDoc.filename}-cite-${reloadCounter}-${citationFocus.n}-${pdfSearchQuery}`}
            url={activeDoc.fileUrl}
            filename={activeDoc.filename}
            highlightQuery={pdfSearchQuery}
            highlightHints={[citationFocus.label, citationFocus.note || '', citationFocus.query].filter(Boolean)}
            onHighlightResult={setHighlightFound}
          />
        ) : isDocx && !schemaReady && isFormLoading ? (
          <div className="no-docs-message">กำลังหาช่องกรอกในเอกสาร...</div>
        ) : hasForm && paperForm && !(tab === 'document' && formSchema?.manual_edit) ? (
          /* ไฟล์ที่แก้ไขอิสระแล้วไม่ตรงกับหน้ากระดาษ แท็บดูตัวอย่างจึงแสดงไฟล์จริงแทน (ตกไปใช้ DocxViewer) */
          /* สองแท็บใช้ตัวเรนเดอร์เดียวกัน ต่างกันแค่แก้ได้กับแก้ไม่ได้
             ถ้าให้แท็บดูตัวอย่างไปใช้ docx-preview จะจัดหน้าคนละแบบกับตอนกรอก
             เพราะ docx-preview แบ่งหน้าไม่ตรงกับ Word จริง (เทียบกับ PDF แล้วยัดเกินหน้า) */
          <PaperFormViewer
            key={`${filename}-paper-${tab}`}
            Component={paperForm.Component}
            values={formValues}
            onChange={onChangeFormValue}
            onCommit={tab === 'form' ? onCommitFormValue : undefined}
            isReadonly={tab === 'document'}
            layout={formLayout}
            // แท็บดูตัวอย่างก่อนพิมพ์แสดงรูปแบบที่ตั้งไว้ แต่แก้ได้เฉพาะแท็บกรอกฟอร์ม
            onLayoutChange={tab === 'form' ? onChangeFormLayout : undefined}
            scopeFieldIds={tab === 'form' ? formScope?.fieldIds : undefined}
            onFieldPick={tab === 'form' ? onFormFieldPick : undefined}
            peerPresence={tab === 'form' ? docPeers : []}
            formKey={formSchema?.filename ?? ''}
            projectTitle={
              Object.entries(formValues).find(([id, val]) => {
                const label = formSchema?.fields.find((f) => f.id === id)?.label || ''
                return /ชื่อโครงการ/.test(label) && /ไทย|thai/i.test(label) && String(val || '').trim()
              })?.[1]
              || Object.entries(formValues).find(([id, val]) => {
                const label = formSchema?.fields.find((f) => f.id === id)?.label || ''
                return /ชื่อโครงการ/.test(label) && String(val || '').trim()
              })?.[1]
            }
            facultyHint={profile?.faculty || profile?.unit || ''}
          />
        ) : showsForm && formSchema ? (
          <DocxFormViewer
            key={`${formSchema.filename}-form`}
            url={templateFileUrl(formSchema.filename)}
            fields={formSchema.fields}
            values={formValues}
            onChangeValue={onChangeFormValue}
            onCommit={onCommitFormValue}
            scopeFieldIds={formScope?.fieldIds}
            onFieldPick={onFormFieldPick}
            peerPresence={docPeers}
          />
        ) : isDocx && activeDoc.fileUrl ? (
          <DocxViewer
            key={`${activeDoc.filename}-${reloadCounter}-${pdfSearchQuery}`}
            url={activeDoc.fileUrl}
            filename={activeDoc.filename}
            highlightQuery={pdfSearchQuery}
          />
        ) : (
          <div
            className="docx-page-view"
            dangerouslySetInnerHTML={{
              __html:
                activeDoc.fullText ||
                (activeDoc.preview
                  ? `<pre class="docx-preview-pre">${activeDoc.preview}</pre>`
                  : 'กำลังโหลดเนื้อหาตัวเต็ม...')
            }}
          />
        )}
      </div>

    </aside>
  )
}

export default DocumentPanel
