import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import '../css/paper.css'
import type { PaperFormProps } from './forms'
import { avoidFloatingImages, fitFills } from './forms/fitInline'
import { markEmptyRows } from './forms/markEmptyRows'
import { fitTextboxes } from './forms/fitTextboxes'
import { clearPrintPlan, planPrint, printPageRule } from './forms/printPaginate'
import { applyLayout, readBaseMargins, type Margins } from './forms/applyLayout'
import TableRowAdder from './forms/TableRowAdder'
import FormatPanel from './FormatPanel'
import type { FormLayout, ProjectPresence } from '../types'
import { presenceColor, presenceInitial } from '../utils/presenceColors'

interface PaperFormViewerProps extends PaperFormProps {
  Component: React.ComponentType<PaperFormProps>
  /** ช่องของหัวข้อที่กำลังกรอกอยู่ — วงไว้ให้เห็นว่าตอนนี้ถึงข้อไหน (ดู FormTopics.tsx) */
  scopeFieldIds?: string[]
  /** ผู้ใช้เอาเคอร์เซอร์ไปจิ้มช่องไหน — ให้ฝั่งแชทย้ายไปคุยเรื่องข้อนั้น */
  onFieldPick?: (fieldId: string) => void
  /** ชื่อไฟล์ที่เปิดอยู่ — เปลี่ยนแล้วต้องสแกนตารางใหม่ */
  formKey?: string
  /** รูปแบบเอกสารที่ผู้ใช้ตั้งไว้ (ฟอนต์ ขนาด ระยะบรรทัด ขอบ จุดขึ้นหน้าใหม่) */
  layout?: FormLayout
  /** ส่งมาถึงจะมีปุ่มจัดรูปแบบ */
  onLayoutChange?: (layout: FormLayout) => void
  /** ผู้ร่วมที่กำลังกรอกเอกสารใบนี้ — โชว์บนหน้ากระดาษแบบเรียลไทม์ */
  peerPresence?: ProjectPresence[]
}

const ZOOM_STEPS = [50, 75, 100, 125, 150]
const DEFAULT_ZOOM = 75

/**
 * กรอบแสดงหน้ากระดาษที่เขียนเป็น HTML เอง พร้อมย่อ/ขยายให้พอดีแผงด้านขวา
 *
 * หน้ากระดาษกว้าง 210mm ตายตัวตามของจริง แผงด้านข้างแคบกว่านั้นมาก
 * จึงต้องย่อด้วย transform ไม่ใช่ปล่อยให้เนื้อหาไหลใหม่ เพราะถ้าไหลใหม่
 * ตำแหน่งบรรทัดจะไม่ตรงกับเอกสารจริงอีกต่อไป
 */
function PaperFormViewer({ Component, values, onChange, isReadonly, onCommit, layout, onLayoutChange, scopeFieldIds,
                          onFieldPick, formKey = '', projectTitle, facultyHint, peerPresence = [] }: PaperFormViewerProps & {
  projectTitle?: string
  facultyHint?: string
}) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const zoomRef = useRef<HTMLDivElement>(null)
  // เปิดมาที่ 75% เสมอ ไม่ใช่พอดีความกว้าง (แผงกว้างปกติจะได้ราว 92% ใหญ่เกินจนต้องเลื่อนมาก)
  // ยังกดปุ่ม "พอดีความกว้าง" กลับไปได้
  const [zoom, setZoom] = useState<'fit' | number>(DEFAULT_ZOOM)
  const [fitScale, setFitScale] = useState(1)
  const [showFormat, setShowFormat] = useState(false)
  const [breakMode, setBreakMode] = useState(false)
  const [baseMargins, setBaseMargins] = useState<Margins | null>(null)
  const canFormat = Boolean(onLayoutChange)

  // โหมดเลือกจุดขึ้นหน้าใหม่: กดที่ย่อหน้าบนหน้ากระดาษเพื่อสลับ ต้องดักก่อนช่องกรอกได้รับคลิก
  // ไม่งั้นกดโดนช่องกรอกแล้วเคอร์เซอร์ไปอยู่ในช่องแทน
  const togglePageBreak = (event: React.MouseEvent) => {
    if (!breakMode || !onLayoutChange) return
    const block = (event.target as HTMLElement).closest<HTMLElement>('.gen-page > [data-pi]')
    if (!block) return
    event.preventDefault()
    event.stopPropagation()
    const index = Number(block.dataset.pi)
    const chosen = new Set(layout?.pageBreaks ?? [])
    if (chosen.has(index)) chosen.delete(index)
    else chosen.add(index)
    onLayoutChange({ ...(layout ?? {}), pageBreaks: chosen.size ? [...chosen].sort((a, b) => a - b) : undefined })
  }

  /**
   * จิ้มช่องไหนบนหน้ากระดาษ = สั่งให้บทสนทนาย้ายมาที่ข้อนั้น
   *
   * รหัสช่องอยู่ใน aria-label ของ input/textarea อยู่แล้ว (ดู forms/*.tsx)
   * จึงอ่านจากตรงนั้นได้เลย ไม่ต้องเดินหา schema ซ้ำ
   * ดักที่ระดับกรอบเดียว ไม่ต้องผูก handler ทีละช่องในฟอร์มทุกใบ
   * และดักที่โฟกัสอย่างเดียว (ไม่เอา onClick ด้วย) เพราะคลิกครั้งเดียวจะยิงซ้ำสองรอบ
   * ระหว่างนั้นสโคปยังเป็นค่าเดิม เลยส่งคำถามเข้าแชทซ้ำ
   */
  const pickField = (event: React.SyntheticEvent) => {
    if (!onFieldPick || breakMode) return
    const input = (event.target as HTMLElement)
      .closest<HTMLElement>('input[aria-label], textarea[aria-label], select[aria-label]')
    const id = input?.getAttribute('aria-label')
    if (id) onFieldPick(id)
  }

  /**
   * จำนวนแถวที่ผู้ใช้เพิ่มในแต่ละตาราง
   *
   * เก็บปนไปกับค่าที่กรอก (คีย์ __rows) เพราะจะได้ถูกบันทึกลงไฟล์ข้างเคียงและกู้คืน
   * พร้อมค่าอื่นโดยไม่ต้องเพิ่มช่องทางเก็บใหม่ ฝั่ง backend ไม่รู้จักคีย์นี้จึงข้ามไปเอง
   */
  const extraRows = useMemo<Record<string, number>>(() => {
    try {
      return JSON.parse(values.__rows || '{}')
    } catch {
      return {}
    }
  }, [values.__rows])

  const setRowCount = (tableKey: string, count: number) => {
    const next = { ...extraRows }
    if (count > 0) next[tableKey] = count
    else delete next[tableKey]
    onChange('__rows', Object.keys(next).length ? JSON.stringify(next) : '')
  }

  const scale = zoom === 'fit' ? fitScale : zoom / 100

  const measure = useCallback(() => {
    const scroll = scrollRef.current
    const page = zoomRef.current?.querySelector<HTMLElement>('.paper-page')
    if (!scroll || !page) return

    const available = scroll.clientWidth - 24
    const pageWidth = page.offsetWidth
    if (available <= 0 || !pageWidth) return

    setFitScale(Math.min(1, available / pageWidth))
  }, [])

  useEffect(() => {
    const scroll = scrollRef.current
    if (!scroll) return

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(scroll)
    return () => observer.disconnect()
  }, [measure])

  // ย่อด้วย transform ไม่ทำให้กล่องหดตาม ต้องบอกความสูงจริงหลังย่อเอง
  // ไม่งั้นจะเหลือที่ว่างค้างอยู่ใต้เอกสารเท่ากับส่วนที่ย่อไป
  useEffect(() => {
    const zoomEl = zoomRef.current
    if (!zoomEl) return
    zoomEl.style.setProperty('--paper-scale', String(scale))
    zoomEl.style.height = `${zoomEl.scrollHeight * scale}px`
  }, [scale, values, layout])

  // กล่องลงนามท้ายหนังสือยื่นพ้นขอบล่างแล้วโดนตัดหาย ต้องดึงกลับหลังจัดหน้าเสร็จ
  //
  // หน้ากระดาษโหลดแบบ lazy จึงยังไม่อยู่ใน DOM ตอน effect นี้ทำงานรอบแรก
  // ต้องเฝ้าดูจนกว่าจะขึ้นจริงถึงจะวัดได้ (เฝ้าแค่ childList ไม่เฝ้า attributes
  // ไม่งั้นการแก้ style.top ของ fitTextboxes จะปลุกตัวเองวนไม่จบ)
  useEffect(() => {
    const zoomEl = zoomRef.current
    if (!zoomEl) return
    // ตราต้องจัดก่อน เพราะดันข้อความหัวเรื่องแล้วบรรทัดเปลี่ยน เส้นจุดกับกล่องข้อความวัดทีหลัง
    const run = () => {
      // วัดอัตราย่อก่อนเสมอ — หน้ากระดาษโหลดแบบ lazy ตอน effect ของ measure ทำงานรอบแรก
      // มันยังไม่อยู่ใน DOM (measure จึงถอยออกไปเฉย ๆ) และ ResizeObserver เฝ้าแค่กล่องเลื่อน
      // ซึ่งขนาดไม่เปลี่ยนตอนหน้ากระดาษโผล่ อัตราย่อเลยค้างที่ 1 จนกว่าจะมีอะไรมาขยับ DOM
      // ผลคือเอกสารขึ้นมาใหญ่เกินแผงก่อน แล้วพอกด "ให้ AI กรอก" ถึงหดวูบลงมาพอดีความกว้าง
      // เหมือนตัวหนังสือเล็กลงเอง
      measure()
      // รูปแบบที่ผู้ใช้ตั้งต้องมาก่อนทุกอย่าง ขนาดตัวอักษรกับขอบกระดาษเปลี่ยนตำแหน่งทุกบรรทัด
      applyLayout(zoomEl, layout)
      markEmptyRows(zoomEl)
      avoidFloatingImages(zoomEl)
      fitFills(zoomEl)
      fitTextboxes(zoomEl)
      zoomEl.style.setProperty('--paper-scale', String(scale))
      zoomEl.style.height = `${zoomEl.scrollHeight * scale}px`
    }
    run()
    const observer = new MutationObserver(run)
    observer.observe(zoomEl, { childList: true, subtree: true })
    // ฟอนต์ไทยโหลดตามมาทีหลัง ความสูงบรรทัดขยับ ต้องวัดใหม่อีกรอบ
    document.fonts?.ready.then(run).catch(() => {})
    // ฟอนต์บางน้ำหนักโหลดตอนถูกใช้ครั้งแรก หลัง fonts.ready ไปแล้ว ตัวอักษรกว้างขึ้น
    // เส้นจุดที่วัดไว้ก่อนหน้านั้นเลยล้นขอบขวา (ใบสำคัญรับเงิน สวพ.04) ต้องวัดใหม่เมื่อโหลดเสร็จ
    document.fonts?.addEventListener('loadingdone', run)
    return () => {
      observer.disconnect()
      document.fonts?.removeEventListener('loadingdone', run)
    }
  }, [values, scale, layout, measure])

  /** ล้างของค้างจากการพิมพ์ครั้งก่อนให้หมด ไม่ว่าจะค้างอยู่ที่เอกสารใบไหน */
  const clearPrintState = useCallback(() => {
    document.querySelectorAll('.print-target').forEach((el) => {
      el.classList.remove('print-target')
      clearPrintPlan(el as HTMLElement)
    })
    clearPrintPlan(zoomRef.current)
    // กฎ @page ผูกกับขนาดกระดาษของใบที่พิมพ์ ถ้าทิ้งไว้ ใบถัดไปที่เป็นคนละขนาด
    // (Letter 21.59cm กับ A4 21cm) จะถูกพิมพ์ด้วยขนาดของใบเก่า
    document.getElementById('paper-print-size')?.remove()
  }, [])

  // วงช่องของหัวข้อที่กำลังกรอก + ป้ายผู้ร่วมที่อยู่ข้ออื่นบนเอกสารแบบเรียลไทม์
  useEffect(() => {
    const zoomEl = zoomRef.current
    if (!zoomEl) return
    const wanted = new Set(scopeFieldIds || [])
    const mark = () => {
      zoomEl.querySelectorAll('.is-scoped').forEach((el) => el.classList.remove('is-scoped'))
      zoomEl.querySelectorAll('[data-scope-now]').forEach((el) => el.removeAttribute('data-scope-now'))
      zoomEl.querySelectorAll('[data-peer-now]').forEach((el) => {
        el.removeAttribute('data-peer-now')
        el.removeAttribute('data-peer-color')
        el.removeAttribute('data-peer-initial')
      })
      if (wanted.size) {
        let first = true
        wanted.forEach((id) => {
          zoomEl.querySelectorAll(`[aria-label="${CSS.escape(id)}"]`).forEach((el) => {
            el.classList.add('is-scoped')
            if (first) {
              el.closest('.gen-p')?.setAttribute('data-scope-now', 'ตอนนี้ถึงข้อนี้')
              first = false
            }
          })
        })
      }
      peerPresence.forEach((peer) => {
        const fieldId = peer.field_id
        if (!fieldId) return
        const el = zoomEl.querySelector(`[aria-label="${CSS.escape(fieldId)}"]`)
        const host = (el?.closest('.gen-p') || el?.parentElement) as HTMLElement | null
        if (!host) return
        host.setAttribute('data-peer-now', peer.name)
        host.setAttribute('data-peer-initial', presenceInitial(peer.name))
        host.style.setProperty('--peer-color', presenceColor(peer.user_id))
      })
    }
    mark()
    const observer = new MutationObserver(mark)
    observer.observe(zoomEl, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [scopeFieldIds, values, peerPresence])

  // เลื่อนหน้ากระดาษไปหาหัวข้อที่เพิ่งล็อก ผู้ใช้จะได้เห็นทันทีว่าอยู่ตรงไหน
  useEffect(() => {
    const first = scopeFieldIds?.[0]
    if (!first) return
    const el = zoomRef.current?.querySelector(`[aria-label="${CSS.escape(first)}"]`)
    el?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }, [scopeFieldIds])

  // พิมพ์เฉพาะหน้ากระดาษ ไม่ใช่ทั้งหน้าแอป
  //
  // window.print() พิมพ์ทุกอย่างบนจอ — แถบซ้าย ห้องแชท แถบเครื่องมือ — ออกมาเป็นแผ่นเดียว
  // จึงติดป้าย print-target ให้กล่องเอกสารของตัวนี้ แล้ว @media print ใน paper.css
  // จะซ่อนทุกกิ่งที่ไม่ได้พาไปถึงป้ายนี้ (ถอดป้ายทิ้งหลังพิมพ์เสร็จ)
  const markForPrint = useCallback(() => {
    const zoomEl = zoomRef.current
    if (!zoomEl) return
    // ล้างป้ายกับแผนหน้าของการพิมพ์ครั้งก่อนให้หมดก่อน แล้วค่อยจับจองเป็นของใบนี้
    clearPrintState()
    zoomEl.classList.add('print-target')
    // เลือกจุดตัดหน้าเอง ไม่ปล่อยให้เบราว์เซอร์ตัดกลางกลุ่มลงนาม (ดู printPaginate.ts)
    planPrint(zoomEl)

    // ขนาดกระดาษตอนพิมพ์ต้องตรงกับใบนั้น ๆ ไม่ปล่อยให้เบราว์เซอร์เดา
    // ถ้าไม่บอก Chrome เลือกแนวนอนให้เอง เอกสารเลยเบียดซ้ายครึ่งแผ่น
    // และแบบฟอร์มมีสองขนาด (Letter 21.59cm 20 ใบ, A4 21cm 17 ใบ) บังคับขนาดเดียว
    // ทุกใบไม่ได้ ใบ Letter จะโดนตัดขอบขวา
    // ขอบบน-ล่างก็ต้องตามใบนั้นด้วย ไม่งั้นหน้า Word ที่เต็มพอดีจะล้นไปแผ่นถัดไป (ดู printPaginate.ts)
    let sheet = document.getElementById('paper-print-size')
    if (!sheet) {
      sheet = document.createElement('style')
      sheet.id = 'paper-print-size'
      document.head.appendChild(sheet)
    }
    sheet.textContent = printPageRule(zoomEl)
  }, [clearPrintState])

  const printDocument = () => {
    markForPrint()
    window.print()
  }

  useEffect(() => {
    // กด Ctrl+P เองก็ต้องได้เฉพาะเอกสารเหมือนกัน
    //
    // เดิมข้ามการวางแผนใหม่ถ้ามีตัวไหนติดป้ายอยู่แล้ว ซึ่งพลาดเวลาผู้ใช้เปิดหน้าต่างพิมพ์
    // ค้างไว้แล้วไปเปิดเอกสารใบใหม่ — afterprint ไม่เกิด ป้ายของใบเก่าจึงค้าง
    // พอสั่งพิมพ์ใบใหม่เลยได้แผนหน้าและขนาดกระดาษของใบเก่า
    // ตอนนี้ถ้าป้ายที่ค้างอยู่ไม่ใช่เอกสารที่แสดงอยู่จริง ให้ล้างแล้ววางแผนใหม่เสมอ
    const before = () => {
      if (document.querySelector('.print-target') === zoomRef.current) return
      markForPrint()
    }
    window.addEventListener('beforeprint', before)
    window.addEventListener('afterprint', clearPrintState)
    return () => {
      window.removeEventListener('beforeprint', before)
      window.removeEventListener('afterprint', clearPrintState)
      clearPrintState()
    }
  }, [markForPrint, clearPrintState])

  const changeZoom = (direction: 1 | -1) => {
    const current = Math.round(scale * 100)
    const next =
      direction === 1
        ? ZOOM_STEPS.find((step) => step > current)
        : [...ZOOM_STEPS].reverse().find((step) => step < current)
    if (next) setZoom(next)
  }

  return (
    <div className="docx-viewer">
      <div className="docx-viewer-toolbar">
        <button type="button" onClick={() => changeZoom(-1)} aria-label="ย่อ">−</button>
        <span className="docx-viewer-zoom">{Math.round(scale * 100)}%</span>
        <button type="button" onClick={() => changeZoom(1)} aria-label="ขยาย">+</button>
        <button
          type="button"
          className={zoom === 'fit' ? 'is-active' : ''}
          onClick={() => setZoom('fit')}
        >
          พอดีความกว้าง
        </button>
        <button type="button" onClick={printDocument}>พิมพ์ / บันทึก PDF</button>
        {canFormat && (
          <button
            type="button"
            className={showFormat ? 'is-active' : ''}
            onClick={() => {
              if (!showFormat) setBaseMargins(readBaseMargins(zoomRef.current))
              else setBreakMode(false)
              setShowFormat(!showFormat)
            }}
          >
            จัดรูปแบบ
          </button>
        )}
      </div>

      {canFormat && showFormat && onLayoutChange && (
        <FormatPanel
          layout={layout ?? {}}
          onChange={onLayoutChange}
          breakMode={breakMode}
          onBreakModeChange={setBreakMode}
          baseMargins={baseMargins}
        />
      )}

      <div ref={scrollRef} className="paper-scroll">
        <div
          ref={zoomRef}
          className={`paper-zoom${breakMode && canFormat ? ' break-mode' : ''}`}
          onClickCapture={togglePageBreak}
          onFocusCapture={pickField}
        >
          {/* หน้ากระดาษที่สร้างจากไฟล์ .docx โหลดแยกทีละใบ ไม่ได้มากับ bundle หลัก */}
          <Suspense fallback={<div className="no-docs-message">กำลังเปิดหน้ากระดาษ...</div>}>
            <Component
              values={values}
              onChange={onChange}
              isReadonly={isReadonly}
              onCommit={isReadonly ? undefined : onCommit}
              projectTitle={projectTitle}
              facultyHint={facultyHint}
            />
          </Suspense>

          {/* ปุ่มเพิ่มแถวของตารางรายการ ต้องอยู่หลัง Suspense เพราะต้องรอให้ตารางเรนเดอร์ก่อน */}
          <TableRowAdder
            host={zoomRef.current}
            formKey={formKey}
            values={values}
            onChange={onChange}
            isReadonly={isReadonly}
            extraRows={extraRows}
            onAddRow={(key) => setRowCount(key, (extraRows[key] ?? 0) + 1)}
            onRemoveRow={(key) => setRowCount(key, Math.max(0, (extraRows[key] ?? 0) - 1))}
          />
        </div>
      </div>
    </div>
  )
}

export default PaperFormViewer
