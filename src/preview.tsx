/**
 * หน้าเทียบหน้ากระดาษที่ generate มา กับไฟล์ Word ต้นฉบับ — ใช้ตอนพัฒนาเท่านั้น
 *
 *   /aimentor/preview.html?form=0          หน้ากระดาษที่ generate (แท็บ "กรอกฟอร์ม")
 *   /aimentor/preview.html?form=0&docx=1   ไฟล์ .docx ตัวจริง (แท็บ "ดูเอกสารที่กรอกแล้ว")
 *   /aimentor/preview.html?form=0&both=1   วางคู่กันเพื่อหาจุดที่จัดหน้าไม่ตรงกัน
 *   /aimentor/preview.html?forms=1         กล่องเลือกแบบฟอร์ม (ปกติต้อง login ถึงจะเห็น)
 *   /aimentor/preview.html?autofill=N      จำลอง AI ทยอยกรอกใบที่ N ดูแถบความคืบหน้า
 *   /aimentor/preview.html?panel=<ชื่อไฟล์>  ดูแผงเอกสารกับแถบขั้นตอนกรอกฟอร์ม
 *
 * ไม่ต้อง login และไม่แตะฐานข้อมูล จะได้ดูหน้ากระดาษได้เร็ว ๆ ตอนไล่แก้เลย์เอาต์
 * โหมด docx ต้องรัน C:/tmp/docxsrv.mjs ควบคู่ เพื่อเสิร์ฟไฟล์ต้นฉบับข้ามพอร์ต
 */
import { Suspense, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './css/paper.css'
import './css/chat.css'
import DocxViewer from './components/DocxViewer'
import AutofillBar from './components/AutofillBar'
import DocumentPanel from './components/DocumentPanel'
import FormsModal from './components/FormsModal'
import { GENERATED_FORMS } from './components/forms/generated'
import { avoidFloatingImages, fitFills } from './components/forms/fitInline'
import { markEmptyRows } from './components/forms/markEmptyRows'
import { fitTextboxes } from './components/forms/fitTextboxes'
import { planPrint, printPageRule } from './components/forms/printPaginate'
import type { AutofillProgress, FormSchema } from './types'

// ให้สคริปต์ตรวจผลพิมพ์ (Playwright) เรียกจัดหน้าแบบเดียวกับปุ่มพิมพ์ได้
Object.assign(window, { planPrint, printPageRule })

const params = new URLSearchParams(window.location.search)
const wanted = params.get('form') || ''
const raw = params.get('raw') === '1'
const docxOnly = params.get('docx') === '1'
const both = params.get('both') === '1'
const formsOnly = params.get('forms') === '1'
const autofillDemo = params.get('autofill')
const panelDoc = params.get('panel')

/** ชื่อไฟล์ต้นฉบับที่ generator เขียนกำกับไว้ในหัวไฟล์ .tsx */
const SOURCES: Record<string, string> = {
  'สวพ. 01 ข้อเสนอโครงการวิจัย (ทุนภายใน)':
    'สวพ. 01 แบบฟอร์มข้อเสนอโครงการวิจัย (ภายใน) ปี 2569.docx',
  'สวพ. 01 ข้อเสนอโครงการวิจัย (ทุน FF)':
    'สวพ. 01 แบบฟอร์มข้อเสนอโครงการวิจัย (ภายนอก) FF.docx',
  'สวพ. 05 ขอความอนุเคราะห์โอนเงินงวดที่ 2 (ทุนภายนอก)':
    'แบบฟอร์ม สวพ.05 หนังสือขอความอนุเคราะห์โอนเงินโครงการวิจัย งวดที่ 2 (แหล่งทุนภายนอก).docx',
  'สวพ. 02 ส่งข้อเสนอโครงการวิจัย (ทุนภายใน)':
    'สวพ.02 ส่งข้อเสนอโครงการวิจัย.docx',
  'สวพ. 04 ส่งรายงานความก้าวหน้างานวิจัย (ทุนภายใน/FF)':
    'สวพ.04 ส่งรายงานความก้าวหน้างานวิจัย.docx'
}

function Preview() {
  const [values, setValues] = useState<Record<string, string>>({})
  const paperRef = useRef<HTMLDivElement>(null)
  const onChange = (id: string, value: string) =>
    setValues((prev) => ({ ...prev, [id]: value }))

  // ต้องดึงกล่องลงนามที่ล้นขอบล่างกลับเหมือนกับที่ PaperFormViewer ทำ
  // ไม่งั้นตัวตรวจที่ยิงมาหน้านี้จะวัดได้คนละอย่างกับที่ผู้ใช้เห็นในแอปจริง
  useEffect(() => {
    const el = paperRef.current
    if (!el) return
    const run = () => {
      markEmptyRows(el)
      avoidFloatingImages(el)
      fitFills(el)
      fitTextboxes(el)
    }
    run()
    const observer = new MutationObserver(run)
    observer.observe(el, { childList: true, subtree: true })
    document.fonts?.ready.then(run).catch(() => {})
    document.fonts?.addEventListener('loadingdone', run)
    return () => {
      observer.disconnect()
      document.fonts?.removeEventListener('loadingdone', run)
    }
  }, [values])

  // ตัวเลขคือ index เสมอ ห้ามเอาไปเทียบกับชื่อ ไม่งั้น "10" จะไปเจอฟอร์มที่ชื่อมี "10%"
  const form = /^\d+$/.test(wanted)
    ? GENERATED_FORMS[Number(wanted)] ?? GENERATED_FORMS[0]
    : GENERATED_FORMS.find((f) => f.title.includes(wanted)) ?? GENERATED_FORMS[0]

  const Component = form.Component
  const source = SOURCES[form.title]
  const docxUrl = source ? `http://localhost:7801/${encodeURIComponent(source)}` : ''

  const paper = (
    <div ref={paperRef}>
      <Suspense fallback={<div style={{ color: '#fff', padding: 20 }}>กำลังโหลด...</div>}>
        <Component values={values} onChange={onChange} />
      </Suspense>
    </div>
  )

  const docx = docxUrl ? (
    <div style={{ height: '100vh' }}>
      <DocxViewer url={docxUrl} />
    </div>
  ) : (
    <div style={{ color: '#fff', padding: 20 }}>ยังไม่ได้ผูกชื่อไฟล์ต้นฉบับของใบนี้</div>
  )

  return (
    <div>
      {!raw && (
        <div
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, zIndex: 10,
            background: '#111', color: '#eee', font: '13px system-ui', padding: '6px 10px'
          }}
        >
          {GENERATED_FORMS.map((f, i) => (
            <a
              key={f.title}
              href={`?form=${i}${docxOnly ? '&docx=1' : ''}${both ? '&both=1' : ''}`}
              style={{ color: f === form ? '#4fbcc3' : '#aaa', marginRight: 10, textDecoration: 'none' }}
            >
              {i}
            </a>
          ))}
          <span style={{ marginLeft: 12 }}>{form.title}</span>
          <a href={`?form=${wanted}`} style={{ color: '#aaa', marginLeft: 16 }}>paper</a>
          <a href={`?form=${wanted}&docx=1`} style={{ color: '#aaa', marginLeft: 8 }}>docx</a>
          <a href={`?form=${wanted}&both=1`} style={{ color: '#aaa', marginLeft: 8 }}>both</a>
        </div>
      )}

      <div style={{ paddingTop: raw ? 0 : 34 }}>
        {both ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <div data-side="paper">{paper}</div>
            <div data-side="docx">{docx}</div>
          </div>
        ) : docxOnly ? (
          docx
        ) : (
          paper
        )}
      </div>
    </div>
  )
}

/** ดูกล่องเลือกแบบฟอร์มโดยไม่ต้อง login — หน้าแชทจริงอยู่หลังการยืนยันตัวตน */
function FormsPreview() {
  const [open, setOpen] = useState(true)
  // ครอบ div ไว้เสมอ ให้โครงเหมือนในแอปจริงที่กล่องอยู่ใน .input-section
  // ถ้าปล่อยให้กล่องเป็นลูกโดยตรงของ root แล้วสลับไปมา React จะถอด node ผิดตัว
  return (
    <div style={{ padding: 24 }}>
      <button type="button" onClick={() => setOpen(true)}>เปิดกล่องเลือกแบบฟอร์ม</button>
      {open && (
        <FormsModal
          onSelect={(form) => {
            console.log('เลือก:', form.code, form.title)
            setOpen(false)
          }}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  )
}

/**
 * จำลองการทยอยกรอกของ AI เพื่อดูแถบความคืบหน้ากับการไฮไลต์ช่อง
 * ของจริงต้อง login แล้วเรียก AI ซึ่งช้าและเปลืองโควตา จึงป้อนข้อความปลอมแทน
 */
function AutofillPreview() {
  const [values, setValues] = useState<Record<string, string>>({})
  const [progress, setProgress] = useState<AutofillProgress | null>(null)
  const paperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = paperRef.current
    if (!el) return
    const run = () => {
      markEmptyRows(el)
      avoidFloatingImages(el)
      fitFills(el)
      fitTextboxes(el)
    }
    run()
    const observer = new MutationObserver(run)
    observer.observe(el, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [values])

  const start = async () => {
    const el = paperRef.current
    if (!el) return
    const ids = [...el.querySelectorAll('[aria-label]')]
      .map((node) => node.getAttribute('aria-label') || '')
      .filter((id) => /^[fgtcs]/.test(id))
    if (!ids.length) return

    const step = Math.max(25, Math.min(180, Math.round(5000 / ids.length)))
    for (let i = 0; i < ids.length; i++) {
      setProgress({ total: ids.length, done: i, fieldId: ids[i], label: `ช่อง ${ids[i]}` })
      setValues((prev) => ({ ...prev, [ids[i]]: 'ทดสอบข้อความ' }))
      await new Promise((done) => setTimeout(done, step))
    }
    setProgress({ total: ids.length, done: ids.length, fieldId: null, label: '' })
    window.setTimeout(() => setProgress(null), 1600)
  }

  const index = /^\d+$/.test(autofillDemo || '') ? Number(autofillDemo) : 20
  const Component = (GENERATED_FORMS[index] ?? GENERATED_FORMS[0]).Component

  return (
    <div style={{ background: '#343541', minHeight: '100vh' }}>
      <div style={{ padding: 12 }}>
        <button type="button" onClick={start} disabled={!!progress}>
          {progress ? 'กำลังกรอก...' : 'จำลอง AI กรอกให้'}
        </button>
      </div>
      {progress && <AutofillBar progress={progress} />}
      <div ref={paperRef}>
        <Suspense fallback={<div style={{ color: '#fff', padding: 20 }}>กำลังโหลด...</div>}>
          <Component values={values} onChange={(id, v) => setValues((p) => ({ ...p, [id]: v }))} />
        </Suspense>
      </div>
    </div>
  )
}

/** ดูแผงเอกสารกับแถบขั้นตอนกรอกฟอร์มโดยไม่ต้อง login */
function PanelPreview() {
  const [schema, setSchema] = useState<FormSchema | null>(null)
  const [layout, setLayout] = useState<NonNullable<FormSchema['layout']>>({})
  const [values, setValues] = useState<Record<string, string>>({})

  useEffect(() => {
    const url = `http://127.0.0.1:8000/uploads/${encodeURIComponent(panelDoc || '')}.fields.json`
    fetch(url)
      .then((r) => r.json())
      .then((data) =>
        setSchema({ filename: panelDoc || '', template_url: '', fields: data.fields || [], values: {} }))
      .catch(() => setSchema(null))
  }, [])

  return (
    <div className="chat-layout right-open" style={{ height: '100vh' }}>
      <DocumentPanel
        activeDoc={{ filename: panelDoc || '', charCount: 0, wordCount: 0, preview: '' }}
        isOpen
        pdfSearchQuery=""
        reloadCounter={0}
        onClose={() => {}}
        formSchema={schema}
        formValues={values}
        isFormLoading={!schema}
        isFormSaving={false}
        formNotice=""
        onLoadForm={() => {}}
        onDocumentRestored={(name) => console.log('กู้คืนเวอร์ชันแล้ว', name)}
        formTopics={[]}
        formScope={null}
        askedTopics={[]}
        onScopeTopic={(title) => console.log('ล็อกหัวข้อ', title)}
        onClearScope={() => console.log('เลิกล็อกหัวข้อ')}
        onChangeFormValue={(id, v) => setValues((p) => ({ ...p, [id]: v }))}
        onDownloadForm={() => console.log('ดาวน์โหลด Word')}
        formLayout={layout}
        onChangeFormLayout={setLayout}
        autofillProgress={null}
        onStartInterview={() => console.log('ถามตอบในแชท')}
        onFillFromDirectory={() => console.log('ดึงจากทะเบียน')}
      />
    </div>
  )
}

createRoot(document.getElementById('root')!).render(
  panelDoc !== null ? <PanelPreview />
    : autofillDemo !== null ? <AutofillPreview />
    : formsOnly ? <FormsPreview />
    : <Preview />
)
