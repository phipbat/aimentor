import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useAppDialog } from '../hooks/useAppDialog'
import * as chatApi from '../services/chatApi'

/**
 * ตัวแก้ไข Word อิสระเต็มจอ — ฝัง SuperDoc (npm: superdoc) ที่รันในเบราว์เซอร์ทั้งหมด
 *
 * เคาะ Enter ลากคลุมทำตัวหนา จัดหน้า แทรกตาราง ได้แบบ Word เพราะแก้ไฟล์ .docx ตัวจริง
 * กด "บันทึกและปิด" แล้ว export เป็น .docx ส่งกลับไปเขียนทับไฟล์บนเซิร์ฟเวอร์ (office_controller.py)
 *
 * ใช้ build แบบ dist-cdn (โหลดเป็น <script>) ไม่ import ผ่าน Vite เพราะรุ่น ES ดึง Vue/jsdom/yjs
 * และโหลด engine แบบ dynamic import ที่ Vite จัดการ worker ไม่ได้ ไฟล์ทั้งหมดเสิร์ฟจากเว็บเราเอง
 * ที่ /vendor (ดู superdocVendor ใน vite.config.ts) — ไม่มี request ออกนอกเว็บ
 *
 * SuperDoc ใช้ license AGPL-3.0 (มีรุ่นเชิงพาณิชย์) ต้องเช็กกับมหาวิทยาลัยก่อนเปิดใช้งานจริง
 */

interface SuperDocInstance {
  export: (params?: Record<string, unknown>) => Promise<Blob | Blob[]>
  destroy: () => void
}

declare global {
  interface Window {
    /** build dist-cdn ใส่คลาส SuperDoc ไว้ที่ window.SuperDoc ตรง ๆ (ไม่ใช่ object ที่มี .SuperDoc ข้างใน) */
    SuperDoc?: new (config: Record<string, unknown>) => SuperDocInstance
    SUPERDOC_ENGINE_CDN_BASE_URL?: string
  }
}

interface OfficeEditorProps {
  filename: string
  /** saved = ไฟล์บนเซิร์ฟเวอร์ถูกเขียนทับด้วยฉบับที่แก้แล้ว */
  onClose: (saved: boolean) => void
}

type Phase = 'loading' | 'ready' | 'saving' | 'error'

const VENDOR = `${import.meta.env.BASE_URL}vendor`

/** ฟอนต์ในช่องเลือกฟอนต์ของแถบเครื่องมือ — ตระกูลสารบรรณมาก่อนเพราะแบบฟอร์ม สวพ. ใช้ตัวนี้ทั้งหมด */
const THAI_FONTS = [
  'TH SarabunPSK',
  'TH SarabunIT๙',
  'TH Sarabun New',
  'Angsana New',
  'Cordia New',
  'Arial',
  'Times New Roman'
].map((family) => ({ label: family, key: family, props: { style: { fontFamily: family } } }))
const DOCX_MIME = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
let loadingSuperDoc: Promise<void> | null = null

function loadSuperDoc(): Promise<void> {
  if (typeof window.SuperDoc === 'function') return Promise.resolve()
  if (loadingSuperDoc) return loadingSuperDoc
  // ตัว engine และ worker โหลดจากเว็บเราเอง ค่าเริ่มต้นของ SuperDoc คือ cdn.jsdelivr.net
  window.SUPERDOC_ENGINE_CDN_BASE_URL = new URL(`${VENDOR}/superdoc-engine`, window.location.origin).href
  loadingSuperDoc = new Promise((resolve, reject) => {
    if (!document.querySelector('link[data-superdoc]')) {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = `${VENDOR}/superdoc/superdoc.min.css`
      link.dataset.superdoc = 'true'
      document.head.appendChild(link)
    }
    const script = document.createElement('script')
    script.src = `${VENDOR}/superdoc/superdoc.min.js`
    script.async = true
    script.onload = () =>
      typeof window.SuperDoc === 'function' ? resolve() : reject(new Error('ไม่พบตัวแก้ไข SuperDoc'))
    script.onerror = () => {
      loadingSuperDoc = null
      script.remove()
      reject(new Error('โหลดตัวแก้ไข Word ไม่ได้'))
    }
    document.head.appendChild(script)
  })
  return loadingSuperDoc
}

function OfficeEditor({ filename, onClose }: OfficeEditorProps) {
  const dialog = useAppDialog()
  const toolbarRef = useRef<HTMLDivElement>(null)
  const docRef = useRef<HTMLDivElement>(null)
  const editorRef = useRef<SuperDocInstance | null>(null)
  const [phase, setPhase] = useState<Phase>('loading')
  const [message, setMessage] = useState('')

  useEffect(() => {
    let cancelled = false
    const toolbar = toolbarRef.current
    const host = docRef.current

    const open = async () => {
      try {
        await loadSuperDoc()
        // ?t= กันเบราว์เซอร์หยิบไฟล์ฉบับก่อนบันทึกจาก cache
        const response = await fetch(`${chatApi.uploadFileUrl(filename)}?t=${Date.now()}`)
        if (!response.ok) throw new Error(`โหลดไฟล์ไม่สำเร็จ (${response.status})`)
        const file = new File([await response.blob()], filename, { type: DOCX_MIME })
        if (cancelled || !toolbar || !host || !window.SuperDoc) return

        // SuperDoc วาดตัวเองลงใน element ที่ให้ไป จึงสร้าง element ลูกเองนอก React
        // ไม่งั้น React จะสับสนตอนถอดคอมโพเนนต์
        const id = `superdoc-${Date.now()}`
        const toolbarHolder = document.createElement('div')
        toolbarHolder.id = `${id}-toolbar`
        toolbar.appendChild(toolbarHolder)
        const docHolder = document.createElement('div')
        docHolder.id = `${id}-document`
        host.appendChild(docHolder)

        editorRef.current = new window.SuperDoc({
          selector: `#${docHolder.id}`,
          toolbar: `#${toolbarHolder.id}`,
          // รายการฟอนต์ตั้งต้นของ SuperDoc มีแต่ฟอนต์ฝรั่ง แบบฟอร์มราชการไทยใช้ตระกูลสารบรรณ
          // ใส่ไว้ให้เลือกได้ และให้แถบเครื่องมือรู้จักฟอนต์ที่เอกสารใช้อยู่
          ui: { toolbar: { fontOptions: THAI_FONTS, fonts: THAI_FONTS } },
          document: file,
          documentMode: 'editing',
          // ค่าเริ่มต้นส่งข้อมูลการเปิดเอกสารไปที่ ingest.superdoc.dev — เอกสารของมหาวิทยาลัยต้องไม่ออกไปไหน
          telemetry: { enabled: false },
          onReady: () => {
            if (!cancelled) setPhase('ready')
          },
          onException: (payload: unknown) => {
            console.error('SuperDoc:', payload)
            if (cancelled) return
            setMessage('ตัวแก้ไขเปิดเอกสารนี้ไม่ได้')
            setPhase('error')
          }
        })
      } catch (error) {
        if (cancelled) return
        setMessage(error instanceof Error ? error.message : 'เปิดตัวแก้ไขไม่สำเร็จ')
        setPhase('error')
      }
    }
    open()

    return () => {
      cancelled = true
      try {
        editorRef.current?.destroy()
      } catch {
        // ถอดตัวแก้ไขที่เปิดไม่สำเร็จ ไม่ต้องทำอะไรต่อ
      }
      editorRef.current = null
      if (toolbar) toolbar.innerHTML = ''
      if (host) host.innerHTML = ''
    }
  }, [filename])

  const finish = async () => {
    if (!editorRef.current) return
    setPhase('saving')
    setMessage('')
    try {
      let docx = await editorRef.current.export({ exportType: ['docx'], triggerDownload: false })
      if (Array.isArray(docx)) docx = docx[0]
      await chatApi.saveOfficeDocx(filename, docx)
      onClose(true)
    } catch (error) {
      setMessage(chatApi.getErrorMessage(error, error instanceof Error ? error.message : 'บันทึกไม่สำเร็จ'))
      setPhase('ready')
    }
  }

  const closeWithoutSaving = async () => {
    if (phase === 'ready') {
      const ok = await dialog.confirm({
        title: 'ปิดโดยไม่บันทึก',
        message: 'สิ่งที่แก้ไว้ในหน้านี้จะหายทั้งหมด ต้องการปิดหรือไม่?',
        confirmLabel: 'ปิดโดยไม่บันทึก',
        danger: true
      })
      if (!ok) return
    }
    onClose(false)
  }

  return createPortal(
    <div className="office-overlay" role="dialog" aria-modal="true" aria-label="แก้ไขอิสระแบบ Word">
      <div className="office-bar">
        <span className="office-title">แก้ไขอิสระแบบ Word — {filename}</span>
        {message && <span className={`office-message ${phase === 'error' ? 'is-error' : ''}`}>{message}</span>}
        <button type="button" className="office-close" onClick={closeWithoutSaving} disabled={phase === 'saving'}>
          ปิดโดยไม่บันทึก
        </button>
        {phase !== 'error' && (
          <button type="button" className="btn-pill-primary sm" onClick={finish} disabled={phase !== 'ready'}>
            {phase === 'saving' ? 'กำลังบันทึก...' : 'บันทึกและปิด'}
          </button>
        )}
      </div>
      <div ref={toolbarRef} className="office-toolbar" />
      <div className="office-frame">
        <div ref={docRef} className="office-doc" />
        {phase === 'loading' && <div className="office-loading">กำลังเปิดตัวแก้ไข Word...</div>}
      </div>
    </div>,
    document.body
  )
}

export default OfficeEditor
