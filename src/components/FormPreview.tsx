import { useEffect, useRef, useState } from 'react'

interface FormPreviewProps {
  /** ที่อยู่ไฟล์ .docx ของแบบฟอร์ม */
  docxUrl: string
  /** ความกว้างของรูปย่อ */
  width?: number
}

/**
 * รูปย่อหน้าแรกของแบบฟอร์มหนึ่งใบ
 *
 * ชื่อแบบฟอร์มหลายใบคล้ายกันมาก ("สวพ.01 ข้อเสนอโครงการวิจัย" มีทั้งทุนภายใน
 * ทุน FF และทุนส่วนตัว) อ่านชื่ออย่างเดียวแยกไม่ออกว่าใบไหนคือใบที่ต้องการ
 *
 * เรนเดอร์จากไฟล์ .docx ตรง ๆ ในเบราว์เซอร์ — เดิมให้เซิร์ฟเวอร์แปลงเป็น PDF ก่อน
 * แต่ต้องพึ่ง Word หรือ LibreOffice บนเครื่อง จึงเลิกใช้ทางนั้นแล้ว
 */
function FormPreview({ docxUrl, width = 220 }: FormPreviewProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading')
  const [pages, setPages] = useState(0)
  const height = Math.round(width * Math.SQRT2)

  useEffect(() => {
    let cancelled = false
    const controller = new AbortController()
    setStatus('loading')
    setPages(0)
    hostRef.current?.replaceChildren()

    const draw = async () => {
      const host = hostRef.current
      if (!host) return

      const response = await fetch(docxUrl, { signal: controller.signal })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const buffer = await response.arrayBuffer()
      if (cancelled) return

      const { renderAsync } = await import('docx-preview')
      if (cancelled) return

      await renderAsync(buffer, host, undefined, {
        className: 'docx',
        inWrapper: true,
        breakPages: true,
        renderHeaders: true,
        renderFooters: true,
        ignoreLastRenderedPageBreak: true,
        experimental: true,
        useBase64URL: true,
        renderChanges: false,
        renderComments: false
      })
      if (cancelled) return

      const all = [...host.querySelectorAll<HTMLElement>('.docx-wrapper > section')]
      if (!all.length) throw new Error('ไม่พบหน้าเอกสาร')
      all.slice(1).forEach((section) => section.remove())

      const first = all[0]
      const scale = Math.min(1, width / first.offsetWidth)
      const thumb = document.createElement('div')
      thumb.className = 'form-preview-thumb'
      thumb.style.width = `${width}px`
      thumb.style.height = `${Math.min(first.offsetHeight * scale, height)}px`
      first.replaceWith(thumb)
      thumb.appendChild(first)
      first.style.transform = `scale(${scale})`
      first.style.transformOrigin = 'top left'

      setPages(all.length)
      setStatus('ready')
    }

    draw().catch((error) => {
      if (cancelled) return
      console.error('เรนเดอร์ตัวอย่างแบบฟอร์มไม่สำเร็จ', error)
      setStatus('failed')
    })

    return () => {
      cancelled = true
      controller.abort()
    }
  }, [docxUrl, width, height])

  return (
    <div className="form-preview">
      {status === 'loading' && (
        <div className="form-preview-skeleton" style={{ width: `${width}px`, height: `${height}px` }} />
      )}
      {status === 'failed' && (
        <div className="form-preview-skeleton is-failed" style={{ width: `${width}px`, height: `${height}px` }}>
          เปิดตัวอย่างไม่ได้
        </div>
      )}

      {/* ระหว่างเรนเดอร์ ซ่อนแบบที่ยังวัดขนาดได้ (display:none จะวัดได้ 0 แล้วย่อรูปไม่ได้) */}
      <div
        ref={hostRef}
        className={`form-preview-pages${status === 'ready' ? '' : ' is-hidden'}`}
      />

      {pages > 1 && <div className="form-preview-count">{pages} หน้า</div>}
    </div>
  )
}

export default FormPreview
