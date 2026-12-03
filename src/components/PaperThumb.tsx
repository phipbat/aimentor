import { Suspense, useLayoutEffect, useRef, useState } from 'react'
import type { ComponentType } from 'react'
import '../css/paper.css'
import type { PaperFormProps } from './forms'
import { avoidFloatingImages, fitFills } from './forms/fitInline'
import { markEmptyRows } from './forms/markEmptyRows'
import { fitTextboxes } from './forms/fitTextboxes'

interface PaperThumbProps {
  /** หน้ากระดาษที่สร้างจากไฟล์ .docx ต้นฉบับ (ดู forms/generated) */
  Component: ComponentType<PaperFormProps>
  /** ความกว้างของรูปย่อ */
  width?: number
}

const NO_VALUES: Record<string, string> = {}
const noop = () => {}

/**
 * รูปย่อหน้าแรกจากหน้ากระดาษที่ gen_forms.py สร้างจากไฟล์ Word ของ สวพ.
 *
 * แม่นกว่าเรนเดอร์ .docx ในเบราว์เซอร์ (docx-preview) มาก เพราะระยะเยื้อง แท็บ
 * และความกว้างช่องกรอกอ่านมาจากไฟล์ต้นฉบับแล้ว ไม่ต้องพึ่งตัวแปลง PDF บนเครื่องด้วย
 * หน้ากระดาษกว้าง 21cm ตายตัว จึงย่อด้วย transform แล้วตัดเหลือความสูงหนึ่งหน้า A4
 */
function PaperThumb({ Component, width = 220 }: PaperThumbProps) {
  const innerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)
  const [pages, setPages] = useState(0)
  const height = Math.round(width * Math.SQRT2)

  // หน้ากระดาษเป็น lazy component วาดเสร็จทีหลัง ต้องรอจนมี .paper-page ก่อนวัดขนาด
  // แล้วจัดกล่องข้อความ ตาราง และเส้นจุดชุดเดียวกับ PaperFormViewer ไม่งั้นกล่องที่ Word
  // วางลอยไว้จะไปกองผิดที่ (เช่นตารางผู้รับผิดชอบของแบบฟอร์มทุนส่วนตัวหล่นไปท้ายหน้า)
  useLayoutEffect(() => {
    const inner = innerRef.current
    if (!inner) return
    const run = () => {
      const page = inner.querySelector<HTMLElement>('.paper-page')
      if (!page || !page.offsetWidth) return
      setScale(width / page.offsetWidth)
      // data-wp คือเลขหน้าตามที่ Word แบ่งไว้ ตัวสุดท้ายจึงเท่ากับจำนวนหน้าทั้งเล่ม
      const wordPages = [...inner.querySelectorAll<HTMLElement>('[data-wp]')].map((el) => Number(el.dataset.wp) || 0)
      setPages(wordPages.length ? Math.max(...wordPages) : 0)
      markEmptyRows(inner)
      avoidFloatingImages(inner)
      fitFills(inner)
      fitTextboxes(inner)
    }
    run()
    // เฝ้าแค่ childList — fitTextboxes แก้ style.top ถ้าเฝ้า attributes ด้วยจะปลุกตัวเองวนไม่จบ
    const observer = new MutationObserver(run)
    observer.observe(inner, { childList: true, subtree: true })
    // ฟอนต์ไทยโหลดตามมาทีหลัง ความกว้างตัวอักษรเปลี่ยน ต้องจัดใหม่อีกรอบ
    document.fonts?.ready.then(run).catch(() => {})
    document.fonts?.addEventListener('loadingdone', run)
    return () => {
      observer.disconnect()
      document.fonts?.removeEventListener('loadingdone', run)
    }
  }, [Component, width])

  return (
    <div className="form-preview">
      {!scale && (
        <div className="form-preview-skeleton" style={{ width: `${width}px`, height: `${height}px` }} />
      )}
      <div
        className={`form-preview-thumb paper-thumb${scale ? '' : ' is-measuring'}`}
        style={{ width: `${width}px`, height: `${height}px` }}
        aria-hidden="true"
      >
        <div ref={innerRef} className="paper-thumb-inner" style={{ transform: `scale(${scale || 1})` }}>
          <Suspense fallback={null}>
            <Component values={NO_VALUES} onChange={noop} isReadonly />
          </Suspense>
        </div>
      </div>
      {pages > 1 && <div className="form-preview-count">{pages} หน้า</div>}
    </div>
  )
}

export default PaperThumb
