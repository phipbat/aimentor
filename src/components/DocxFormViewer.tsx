import { useCallback, useEffect, useRef, useState, type FocusEvent, type FormEvent } from 'react'
import type { FormField, ProjectPresence } from '../types'
import { presenceColor, presenceInitial } from '../utils/presenceColors'

interface DocxFormViewerProps {
  /** ต้นฉบับที่ยังไม่ถูกกรอก ต้องเป็นตัวนี้เสมอ ไม่ใช่ไฟล์ที่กรอกไปแล้ว */
  url: string
  fields: FormField[]
  values: Record<string, string>
  onChangeValue: (fieldId: string, value: string) => void
  onCommit?: (fieldId: string, value: string) => void
  isReadonly?: boolean
  /** ช่องของหัวข้อที่กำลังกรอก — วงฟ้าเหมือนหน้ากระดาษ */
  scopeFieldIds?: string[]
  /** จิ้มช่องแล้วให้แชทย้ายไปคุยข้อนั้น */
  onFieldPick?: (fieldId: string) => void
  /** ผู้ร่วมที่กำลังกรอกเอกสารใบนี้ */
  peerPresence?: ProjectPresence[]
}

type ViewerStatus = 'loading' | 'ready' | 'failed'
type Zoom = 'fit' | number

const ZOOM_STEPS = [50, 75, 100, 125, 150, 200]

/** ต้องตรงกับ BLANK_RE ใน backend/form_fields.py ไม่งั้นช่องจะจับคู่ไม่ตรงกัน */
const BLANK = /[.…．]{3,}|[_＿]{3,}/g

function textNodesUnder(root: Element): Text[] {
  const out: Text[] = []
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) out.push(walker.currentNode as Text)
  return out
}

/**
 * วางช่องกรอกทับเส้นประในย่อหน้าเดียว
 *
 * ทำไมต้องรวมข้อความทั้งย่อหน้าก่อน: Word ตัดข้อความออกเป็นหลาย run ได้ตามใจ
 * เส้นประเส้นเดียวจึงมักถูกหั่นเป็นหลาย span พอดูทีละ span จะเจอจุดไม่ถึงสามตัว
 * แล้วหาไม่เจอ หรือไม่ก็นับเป็นหลายช่องจนลำดับเคลื่อนไปทั้งเอกสาร
 * (ปัญหาเดียวกับที่ replace_in_paragraph ฝั่ง Python แก้ไว้)
 */
function injectIntoParagraph(
  paragraph: Element,
  nextField: () => FormField | undefined,
  makeInput: (field: FormField) => HTMLElement
) {
  const nodes = textNodesUnder(paragraph)
  if (!nodes.length) return

  const text = nodes.map((n) => n.nodeValue ?? '').join('')
  BLANK.lastIndex = 0
  const matches = [...text.matchAll(BLANK)]
  if (!matches.length) return

  // จองฟิลด์จากซ้ายไปขวาก่อน เพราะลำดับต้องตรงกับที่ backend สแกนมา
  const assigned = matches.map(() => nextField())

  const spans: [number, number][] = []
  let position = 0
  for (const node of nodes) {
    const length = (node.nodeValue ?? '').length
    spans.push([position, position + length])
    position += length
  }

  // แทนจากขวามาซ้าย ตำแหน่งของช่องที่อยู่ก่อนหน้าจะได้ไม่เลื่อน
  for (let i = matches.length - 1; i >= 0; i--) {
    const field = assigned[i]
    if (!field) continue

    const start = matches[i].index ?? 0
    const end = start + matches[i][0].length
    let placed = false

    for (let j = 0; j < nodes.length; j++) {
      const [nodeStart, nodeEnd] = spans[j]
      if (nodeEnd <= start || nodeStart >= end) continue

      const node = nodes[j]
      const value = node.nodeValue ?? ''
      const localStart = Math.max(start, nodeStart) - nodeStart
      const localEnd = Math.min(end, nodeEnd) - nodeStart
      const parent = node.parentNode
      if (!parent) continue

      if (!placed) {
        const tail = value.slice(localEnd)
        node.nodeValue = value.slice(0, localStart)
        const input = makeInput(field)
        parent.insertBefore(input, node.nextSibling)
        if (tail) parent.insertBefore(document.createTextNode(tail), input.nextSibling)
        placed = true
      } else {
        node.nodeValue = value.slice(0, localStart) + value.slice(localEnd)
      }
    }
  }
}

/**
 * เอกสาร Word ที่เรนเดอร์เป็นหน้าเว็บให้เหมือนต้นฉบับ แล้วพิมพ์ลงตรงเส้นประได้เลย
 *
 * ต่อยอดจาก DocxViewer โดยเพิ่มขั้นตอนวางช่องกรอกทับเส้นประหลังเรนเดอร์เสร็จ
 */
function DocxFormViewer({
  url,
  fields,
  values,
  onChangeValue,
  onCommit,
  isReadonly,
  scopeFieldIds,
  onFieldPick,
  peerPresence = []
}: DocxFormViewerProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const hostRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<ViewerStatus>('loading')
  const [zoom, setZoom] = useState<Zoom>('fit')
  const [fitScale, setFitScale] = useState(1)
  const [placedCount, setPlacedCount] = useState(0)

  // ค่าล่าสุดอ่านผ่าน ref ไม่งั้นต้องเรนเดอร์เอกสารใหม่ทุกครั้งที่พิมพ์
  const valuesRef = useRef(values)
  valuesRef.current = values
  const onChangeRef = useRef(onChangeValue)
  onChangeRef.current = onChangeValue
  const onCommitRef = useRef(onCommit)
  onCommitRef.current = onCommit
  const onFieldPickRef = useRef(onFieldPick)
  onFieldPickRef.current = onFieldPick

  const scale = zoom === 'fit' ? fitScale : zoom / 100
  const fillableCount = fields.filter((f) => f.kind !== 'checkbox').length

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let cancelled = false
    setStatus('loading')
    setZoom('fit')
    setPlacedCount(0)
    host.replaceChildren()

    const render = async () => {
      try {
        const response = await fetch(url)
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

        // ช่อง section คือพื้นที่เขียนยาวที่ต้นฉบับไม่มีเส้นประ — ห้ามไปกินคิวของช่องจุดไข่ปลา
        // ไม่งั้นรหัสช่องเลื่อนทั้งเอกสาร และหัวข้อเนื้อหา (วัตถุประสงค์ ฯลฯ) จะไม่มีกรอบให้พิมพ์
        const blankFields = fields.filter((f) => f.kind !== 'checkbox' && f.kind !== 'section')
        const sectionFields = fields.filter((f) => f.kind === 'section')
        let cursor = 0
        const nextField = () => blankFields[cursor++]

        const wireField = (el: HTMLInputElement | HTMLTextAreaElement, field: FormField) => {
          el.classList.add('docx-field-input')
          el.dataset.fieldId = field.id
          el.value = valuesRef.current[field.id] ?? ''
          el.title = field.label
          // ใช้รหัสช่องเป็น aria-label ให้วงฟ้า/จิ้มช่องทำงานแบบเดียวกับหน้ากระดาษ
          el.setAttribute('aria-label', field.id)
          if (isReadonly) el.readOnly = true
        }

        const makeInput = (field: FormField) => {
          const input = document.createElement('input')
          input.type = 'text'
          wireField(input, field)
          // กว้างตามความยาวเส้นประเดิม หน้ากระดาษจะได้ไม่เพี้ยนไปจากต้นฉบับ
          const width = Math.max(6, Math.min(field.placeholder.length || 12, 70))
          input.style.width = `${width}ch`
          return input
        }

        // ข้ามหัวและท้ายกระดาษ ตัวสแกนฝั่ง backend ไม่ได้อ่านส่วนนั้น
        const paragraphs = [...host.querySelectorAll('p')].filter(
          (p) => !p.closest('header, footer')
        )
        for (const paragraph of paragraphs) {
          injectIntoParagraph(paragraph, nextField, makeInput)
        }

        // วางกรอบเขียนยาวใต้ย่อหน้าหัวข้อ — ใบที่ไม่มีหน้ากระดาษจะได้ช่องวัตถุประสงค์/หลักการฯ ด้วย
        let sectionPlaced = 0
        for (const field of sectionFields) {
          const anchor = paragraphs[field.paragraph_index]
          if (!anchor) continue
          const area = document.createElement('textarea')
          area.rows = 4
          area.classList.add('docx-section-input')
          wireField(area, field)
          anchor.insertAdjacentElement('afterend', area)
          sectionPlaced += 1
        }

        setPlacedCount(cursor + sectionPlaced)
        setStatus('ready')
      } catch (error) {
        if (cancelled) return
        console.error('เรนเดอร์แบบฟอร์มไม่สำเร็จ', error)
        setStatus('failed')
      }
    }

    void render()
    return () => {
      cancelled = true
    }
    // จงใจไม่ใส่ values ไว้ใน deps ไม่งั้นเอกสารจะถูกเรนเดอร์ใหม่ทุกตัวอักษรที่พิมพ์
  }, [url, fields, isReadonly])

  // ค่าที่มาจากที่อื่น (เช่น AI กรอกให้) ต้องเด้งขึ้นในช่องด้วย โดยไม่เรนเดอร์เอกสารใหม่
  useEffect(() => {
    const host = hostRef.current
    if (!host || status !== 'ready') return

    for (const input of host.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('.docx-field-input')) {
      const next = values[input.dataset.fieldId ?? ''] ?? ''
      // ไม่แตะช่องที่ผู้ใช้กำลังพิมพ์อยู่ ไม่งั้นเคอร์เซอร์จะกระโดด
      if (input !== document.activeElement && input.value !== next) {
        input.value = next
      }
    }
  }, [values, status])

  // วงฟ้าหัวข้อที่กำลังกรอก + ป้ายผู้ร่วมบนเอกสารแบบเรียลไทม์
  useEffect(() => {
    const host = hostRef.current
    if (!host || status !== 'ready') return
    const wanted = new Set(scopeFieldIds || [])
    const mark = () => {
      host.querySelectorAll('.is-scoped').forEach((el) => el.classList.remove('is-scoped'))
      host.querySelectorAll('[data-scope-now]').forEach((el) => el.removeAttribute('data-scope-now'))
      host.querySelectorAll('[data-peer-now]').forEach((el) => {
        el.removeAttribute('data-peer-now')
        el.removeAttribute('data-peer-color')
        el.removeAttribute('data-peer-initial')
      })
      if (wanted.size) {
        let first = true
        wanted.forEach((id) => {
          host.querySelectorAll(`[data-field-id="${CSS.escape(id)}"]`).forEach((el) => {
            el.classList.add('is-scoped')
            if (first) {
              el.closest('p')?.setAttribute('data-scope-now', 'ตอนนี้ถึงข้อนี้')
              first = false
            }
          })
        })
      }
      peerPresence.forEach((peer) => {
        const fieldId = peer.field_id
        if (!fieldId) return
        const el = host.querySelector(`[data-field-id="${CSS.escape(fieldId)}"]`)
        const para = (el?.closest('p') || el?.parentElement) as HTMLElement | null
        if (!para) return
        para.setAttribute('data-peer-now', peer.name)
        para.setAttribute('data-peer-initial', presenceInitial(peer.name))
        para.style.setProperty('--peer-color', presenceColor(peer.user_id))
      })
    }
    mark()
    const observer = new MutationObserver(mark)
    observer.observe(host, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [scopeFieldIds, values, status, peerPresence])

  useEffect(() => {
    const first = scopeFieldIds?.[0]
    if (!first || status !== 'ready') return
    const el = hostRef.current?.querySelector(`[data-field-id="${CSS.escape(first)}"]`)
    el?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }, [scopeFieldIds, status])

  const handleInput = (e: FormEvent<HTMLDivElement>) => {
    const target = e.target as HTMLInputElement
    const fieldId = target.dataset?.fieldId
    if (fieldId) onChangeRef.current(fieldId, target.value)
  }

  const handleBlur = (e: FocusEvent<HTMLDivElement>) => {
    const target = e.target as HTMLInputElement
    const fieldId = target.dataset?.fieldId
    if (fieldId) onCommitRef.current?.(fieldId, target.value)
  }

  const handleFocus = (e: FocusEvent<HTMLDivElement>) => {
    const target = e.target as HTMLInputElement
    const fieldId = target.dataset?.fieldId
    if (fieldId) onFieldPickRef.current?.(fieldId)
  }

  const measure = useCallback(() => {
    const host = hostRef.current
    const scroll = scrollRef.current
    if (!host || !scroll) return

    const page = host.querySelector<HTMLElement>('.docx-wrapper > section')
    if (!page) return

    const style = window.getComputedStyle(scroll)
    const available =
      scroll.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
    const pageWidth = page.offsetWidth
    if (available <= 0 || !pageWidth) return

    setFitScale(Math.min(1, available / pageWidth))
  }, [])

  useEffect(() => {
    const scroll = scrollRef.current
    if (!scroll || status !== 'ready') return

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(scroll)
    return () => observer.disconnect()
  }, [status, measure])

  useEffect(() => {
    const host = hostRef.current
    if (!host || status !== 'ready') return

    const wrapper = host.querySelector<HTMLElement>('.docx-wrapper')
    if (!wrapper) return

    host.style.setProperty('--docx-scale', String(scale))
    host.style.width = `${wrapper.scrollWidth * scale}px`
    host.style.height = `${wrapper.scrollHeight * scale}px`
  }, [scale, status])

  const changeZoom = (direction: 1 | -1) => {
    const current = Math.round(scale * 100)
    const next =
      direction === 1
        ? ZOOM_STEPS.find((step) => step > current)
        : [...ZOOM_STEPS].reverse().find((step) => step < current)
    if (next) setZoom(next)
  }

  const isMisaligned = status === 'ready' && placedCount !== fillableCount

  return (
    <div className="docx-viewer">
      {status === 'loading' && <div className="no-docs-message">กำลังเปิดแบบฟอร์ม...</div>}
      {status === 'failed' && (
        <div className="no-docs-message">
          แสดงแบบฟอร์มไม่สำเร็จ กดดาวน์โหลดเพื่อเปิดด้วย Word แทน
        </div>
      )}

      {status === 'ready' && (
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
          <span className="docx-field-count">{placedCount} ช่องกรอก</span>
        </div>
      )}

      {isMisaligned && (
        <div className="docx-field-warning">
          วางช่องกรอกได้ {placedCount} ช่อง จากที่สแกนเจอ {fillableCount} ช่อง
          บางช่องอาจไม่ตรงตำแหน่ง ตรวจสอบก่อนบันทึก
        </div>
      )}

      <div
        ref={scrollRef}
        className="docx-viewer-scroll"
        hidden={status !== 'ready'}
        onInput={handleInput}
        onBlur={handleBlur}
        onFocus={handleFocus}
      >
        <div ref={hostRef} className="docx-viewer-host" />
      </div>
    </div>
  )
}

export default DocxFormViewer
