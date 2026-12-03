import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchDocumentText, getErrorMessage } from '../services/chatApi'

interface DocxViewerProps {
  /** ที่อยู่ไฟล์ .docx ตัวจริง */
  url: string
  /** ชื่อไฟล์บนเซิร์ฟเวอร์ ใช้ขอ HTML สำรองเมื่อเรนเดอร์ในเบราว์เซอร์ไม่ผ่าน */
  filename?: string
  /** คำค้นจากอ้างอิงในแชท — ไฮไลต์ในเอกสาร */
  highlightQuery?: string
  /** คำสำรอง (label / note) ถ้าคำหลักไม่เจอในไฟล์ */
  highlightHints?: string[]
  /** แจ้งผลว่าไฮไลต์เจอหรือไม่ */
  onHighlightResult?: (found: boolean) => void
}

/** 'fallback' คือเรนเดอร์ในเบราว์เซอร์ไม่ได้ เลยใช้ HTML ที่เซิร์ฟเวอร์แปลงมาให้แทน */
type ViewerStatus = 'loading' | 'ready' | 'failed' | 'fallback'
/** 'fit' คือย่อให้พอดีความกว้างแผง ส่วนตัวเลขคือเปอร์เซ็นต์ที่ผู้ใช้เลือกเอง */
type Zoom = 'fit' | number

const ZOOM_STEPS = [50, 75, 100, 125, 150, 200]
// เปิดเอกสารที่ 75% ให้ตรงกับหน้ากระดาษแบบฟอร์ม (PaperFormViewer) — กด "พอดีความกว้าง" ได้ตามเดิม
const DEFAULT_ZOOM = 75

function clearCiteMarks(host: HTMLElement) {
  host.querySelectorAll('mark.docx-cite-mark').forEach((mark) => {
    const parent = mark.parentNode
    if (!parent) return
    parent.replaceChild(document.createTextNode(mark.textContent || ''), mark)
    parent.normalize()
  })
  host.querySelectorAll('.docx-cite-block').forEach((el) => {
    el.classList.remove('docx-cite-block')
  })
}

const THAI_STOP = new Set([
  'ของ', 'และ', 'ใน', 'ที่', 'การ', 'เป็น', 'ให้', 'กับ', 'หรือ', 'จาก', 'นี้', 'นั้น',
  'ได้', 'มี', 'เพื่อ', 'ตาม', 'บน', 'โดย', 'ส่วน', 'หัวข้อ', 'เรื่อง', 'สำหรับ', 'อย่าง'
])

/** สร้างชุดคำค้นหลายแบบ — หัวข้อไทยใน Word มักไม่ตรงเป๊ะกับ note ของ AI */
function buildHighlightCandidates(primary: string, hints: string[] = []): string[] {
  const out: string[] = []
  const push = (raw: string) => {
    const text = String(raw || '')
      .replace(/\s+/g, ' ')
      .replace(/^["'“”‘’]+|["'“”‘’]+$/g, '')
      .trim()
    if (text.length < 2) return
    if (!out.includes(text)) out.push(text)
  }

  push(primary)
  for (const hint of hints) push(hint)

  for (const item of [...out]) {
    push(item.replace(/^ส่วน\s*/u, ''))
    push(item.replace(/^หัวข้อ\s*/u, ''))
    push(item.replace(/^เรื่อง\s*/u, ''))
    push(item.replace(/\s*\(\s*(?:ภาษา)?(?:ไทย|อังกฤษ|thai|english)\s*\)\s*$/iu, ''))
  }

  for (const item of [...out]) {
    if (item.length > 18) {
      push(item.slice(0, 18))
      push(item.slice(0, 12))
    }
    if (item.length > 8) push(item.slice(0, 8))
  }

  // ยาวก่อน — ตรงหัวข้อเต็มได้ก่อนค่อยย่อ
  return out.sort((a, b) => b.length - a.length)
}

function extractKeywords(primary: string, hints: string[] = []): string[] {
  const blob = [primary, ...hints].join(' ')
  const parts = blob
    .split(/[\s,./\\|:;_+()[\]{}「」『』"“”‘’\-–—]+/u)
    .map((part) => part.trim())
    .filter((part) => part.length >= 3 && !THAI_STOP.has(part))
  const uniq: string[] = []
  for (const part of parts) {
    if (!uniq.includes(part)) uniq.push(part)
  }
  // เติมชิ้นย่อยจากหัวข้อยาว เช่น "ขอบเขตของโครงการวิจัย" → "ขอบเขต" "โครงการวิจัย"
  for (const cand of buildHighlightCandidates(primary, hints)) {
    if (cand.length >= 4 && cand.length <= 12 && !uniq.includes(cand)) uniq.push(cand)
  }
  return uniq
}

function paintBlock(el: Element | null) {
  if (!el || !(el instanceof HTMLElement)) return
  el.classList.add('docx-cite-block')
  el.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

function markRangeInHost(
  spans: { node: Text; start: number; end: number }[],
  matchStart: number,
  matchLen: number
): HTMLElement | null {
  const matchEnd = matchStart + matchLen
  const ops: { node: Text; localStart: number; localEnd: number }[] = []
  for (const span of spans) {
    if (span.end <= matchStart || span.start >= matchEnd) continue
    const localStart = Math.max(0, matchStart - span.start)
    const localEnd = Math.min(span.node.nodeValue?.length || 0, matchEnd - span.start)
    if (localEnd <= localStart) continue
    ops.push({ node: span.node, localStart, localEnd })
  }
  if (!ops.length) return null

  let firstMark: HTMLElement | null = null
  for (let i = ops.length - 1; i >= 0; i -= 1) {
    const op = ops[i]
    const text = op.node.nodeValue || ''
    const before = text.slice(0, op.localStart)
    const mid = text.slice(op.localStart, op.localEnd)
    const after = text.slice(op.localEnd)
    const mark = document.createElement('mark')
    mark.className = 'docx-cite-mark'
    mark.textContent = mid
    const parent = op.node.parentNode
    if (!parent) continue
    const frag = document.createDocumentFragment()
    if (before) frag.appendChild(document.createTextNode(before))
    frag.appendChild(mark)
    if (after) frag.appendChild(document.createTextNode(after))
    parent.replaceChild(frag, op.node)
    firstMark = mark
  }
  return firstMark
}

/** ไฮไลต์ทั้งย่อหน้า/หัวข้อที่คะแนนคำสำคัญสูงสุด */
function highlightBestBlock(host: HTMLElement, keywords: string[]): boolean {
  if (!keywords.length) return false
  const blocks = [
    ...host.querySelectorAll<HTMLElement>('p, h1, h2, h3, h4, h5, h6, li, td, th, div.docx_body > div')
  ]
  let best: { el: HTMLElement; score: number } | null = null
  for (const el of blocks) {
    const text = (el.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase()
    if (text.length < 4) continue
    let score = 0
    for (const kw of keywords) {
      const needle = kw.toLowerCase()
      if (needle.length < 3) continue
      if (text.includes(needle)) score += needle.length * (needle.length >= 5 ? 2 : 1)
    }
    if (score <= 0) continue
    if (!best || score > best.score) best = { el, score }
  }
  if (!best || best.score < 4) return false
  paintBlock(best.el)
  // ไฮไลต์คำสำคัญในย่อหน้านั้นด้วย
  for (const kw of keywords.sort((a, b) => b.length - a.length).slice(0, 4)) {
    const walker = document.createTreeWalker(best.el, NodeFilter.SHOW_TEXT)
    const nodes: Text[] = []
    let node = walker.nextNode() as Text | null
    while (node) {
      if (node.nodeValue) nodes.push(node)
      node = walker.nextNode() as Text | null
    }
    let haystack = ''
    const spans: { node: Text; start: number; end: number }[] = []
    for (const textNode of nodes) {
      const start = haystack.length
      haystack += textNode.nodeValue || ''
      spans.push({ node: textNode, start, end: haystack.length })
    }
    const at = haystack.toLowerCase().indexOf(kw.toLowerCase())
    if (at >= 0) markRangeInHost(spans, at, kw.length)
  }
  return true
}

/**
 * ไฮไลต์ข้อความข้าม text node ได้ (docx-preview แยกรัน Word เป็นโหนดเล็ก ๆ)
 * ถ้าไม่เจอตรง ๆ จะไฮไลต์ทั้งย่อหน้าที่ใกล้เคียงที่สุด
 */
function highlightTextInHost(host: HTMLElement, query: string, hints: string[] = []): boolean {
  clearCiteMarks(host)
  const candidates = buildHighlightCandidates(query, hints)
  const keywords = extractKeywords(query, hints)
  if (!candidates.length && !keywords.length) return false

  const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT)
  const nodes: Text[] = []
  let node = walker.nextNode() as Text | null
  while (node) {
    if ((node.nodeValue || '').length) nodes.push(node)
    node = walker.nextNode() as Text | null
  }
  if (!nodes.length) return false

  let haystack = ''
  const spans: { node: Text; start: number; end: number }[] = []
  for (const textNode of nodes) {
    const start = haystack.length
    haystack += textNode.nodeValue || ''
    spans.push({ node: textNode, start, end: haystack.length })
  }

  const lower = haystack.toLowerCase()
  let matchStart = -1
  let matchLen = 0
  for (const cand of candidates) {
    const at = lower.indexOf(cand.toLowerCase())
    if (at >= 0) {
      matchStart = at
      matchLen = cand.length
      break
    }
  }

  // ลองแบบยุบช่องว่าง — หัวข้อใน Word มีช่องว่างแทรกจาก tab/run
  if (matchStart < 0) {
    const compactHay: { ch: string; index: number }[] = []
    for (let i = 0; i < haystack.length; i += 1) {
      const ch = haystack[i]
      if (/\s/.test(ch)) continue
      compactHay.push({ ch: ch.toLowerCase(), index: i })
    }
    const compactStr = compactHay.map((row) => row.ch).join('')
    for (const cand of candidates) {
      const needle = cand.replace(/\s+/g, '').toLowerCase()
      if (needle.length < 2) continue
      const at = compactStr.indexOf(needle)
      if (at < 0) continue
      matchStart = compactHay[at].index
      matchLen = compactHay[at + needle.length - 1].index - matchStart + 1
      break
    }
  }

  if (matchStart >= 0 && matchLen > 0) {
    const firstMark = markRangeInHost(spans, matchStart, matchLen)
    if (firstMark) {
      const block =
        firstMark.closest('p, h1, h2, h3, h4, h5, h6, li, td, th') || firstMark.parentElement
      paintBlock(block)
      return true
    }
  }

  // ไม่เจอประโยคตรง — ไฮไลต์ย่อหน้าที่มีคำสำคัญใกล้เคียง
  return highlightBestBlock(host, keywords)
}

function scheduleHighlight(
  host: HTMLElement,
  query: string,
  hints: string[],
  cancelled: () => boolean,
  onResult?: (found: boolean) => void
) {
  const delays = [0, 120, 350, 800, 1600]
  let done = false
  let reported = false
  for (const delay of delays) {
    window.setTimeout(() => {
      if (cancelled() || done) return
      if (highlightTextInHost(host, query, hints)) {
        done = true
        if (!reported) {
          reported = true
          onResult?.(true)
        }
        return
      }
      // รอบสุดท้ายแล้วยังไม่เจอ
      if (delay === delays[delays.length - 1] && !reported) {
        reported = true
        onResult?.(false)
      }
    }, delay)
  }
}

function FallbackDocHtml({
  html,
  highlightQuery,
  highlightHints,
  onHighlightResult
}: {
  html: string
  highlightQuery: string
  highlightHints: string[]
  onHighlightResult?: (found: boolean) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const host = ref.current
    if (!host || !highlightQuery.trim()) {
      onHighlightResult?.(false)
      return
    }
    let dead = false
    scheduleHighlight(host, highlightQuery, highlightHints, () => dead, onHighlightResult)
    return () => {
      dead = true
    }
  }, [html, highlightQuery, highlightHints, onHighlightResult])
  return (
    <>
      <div className="docx-field-warning">
        เบราว์เซอร์เรนเดอร์ไฟล์นี้ไม่ได้ จึงแสดงเนื้อหาที่เซิร์ฟเวอร์แปลงให้แทน
        หน้าตาจะไม่ตรงกับ Word ทั้งหมด
      </div>
      <div className="docx-viewer-scroll">
        <div
          ref={ref}
          className="docx-page-view"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </>
  )
}

/**
 * แสดงไฟล์ .docx ให้หน้าตาเหมือนเปิดใน Word โดยเรนเดอร์ในเบราว์เซอร์
 *
 * ระบบเดิมแสดงเอกสารด้วยการแปลงเป็น PDF ที่เซิร์ฟเวอร์ ซึ่งต้องมี Word หรือ
 * LibreOffice ติดตั้งไว้ ถ้าไม่มีแผงจะขึ้นเป็นหน้าว่าง วิธีนี้จึงไม่พึ่งเซิร์ฟเวอร์เลย
 */
function DocxViewer({
  url,
  filename,
  highlightQuery = '',
  highlightHints = [],
  onHighlightResult
}: DocxViewerProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const hostRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<ViewerStatus>('loading')
  const [errorText, setErrorText] = useState('')
  const [fallbackHtml, setFallbackHtml] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [zoom, setZoom] = useState<Zoom>(DEFAULT_ZOOM)
  const [fitScale, setFitScale] = useState(1)
  const hintsKey = highlightHints.join('\u0001')
  const onHighlightResultRef = useRef(onHighlightResult)
  onHighlightResultRef.current = onHighlightResult

  const scale = zoom === 'fit' ? fitScale : zoom / 100

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let cancelled = false
    setStatus('loading')
    setZoom(DEFAULT_ZOOM)
    setErrorText('')
    setFallbackHtml('')
    host.replaceChildren()

    const render = async () => {
      try {
        const response = await fetch(url)
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const buffer = await response.arrayBuffer()
        if (cancelled) return

        // โหลดตอนใช้จริงเท่านั้น ไลบรารีตัวนี้ใหญ่ ไม่ควรถ่วงเวลาเปิดหน้าแรก
        const { renderAsync } = await import('docx-preview')
        if (cancelled) return

        await renderAsync(buffer, host, undefined, {
          className: 'docx',
          inWrapper: true,
          breakPages: true,
          renderHeaders: true,
          renderFooters: true,
          ignoreLastRenderedPageBreak: true,
          // แบบฟอร์มราชการวางช่องกรอกด้วย tab stop ล้วน ๆ ถ้าไม่เปิดโหมดนี้
          // ทุก tab จะกลายเป็นช่องว่างความกว้างเท่ากันหมด เส้นประกับหัวข้อจึงเลื่อนหนีกันทั้งหน้า
          experimental: true,
          // ฝังรูปเป็น data URL ไม่งั้นตราครุฑกับโลโก้จะหายไปเพราะ blob URL ถูกเพิกถอนหลังเรนเดอร์
          useBase64URL: true,
          // ฟอร์มบางใบมีประวัติแก้ไขติดมา ถ้าเรนเดอร์ด้วยจะเห็นข้อความซ้อนทับของเก่า
          renderChanges: false,
          renderComments: false
        })
        if (cancelled) return

        setStatus('ready')
        if (highlightQuery.trim()) {
          scheduleHighlight(
            host,
            highlightQuery,
            highlightHints,
            () => cancelled,
            (found) => onHighlightResultRef.current?.(found)
          )
        } else {
          onHighlightResultRef.current?.(false)
        }
      } catch (error) {
        if (cancelled) return
        console.error('เรนเดอร์ไฟล์ docx ไม่สำเร็จ', error)
        setErrorText(error instanceof Error ? error.message : String(error))

        // เรนเดอร์ในเบราว์เซอร์ไม่ผ่าน ลองขอ HTML ที่เซิร์ฟเวอร์แปลงให้แทน
        // ไม่ได้หน้าตาเหมือน Word เป๊ะ แต่ยังอ่านเนื้อหาได้ ดีกว่าขึ้นหน้าว่าง
        if (!filename) {
          setStatus('failed')
          return
        }
        try {
          const html = await fetchDocumentText(filename)
          if (cancelled) return
          setFallbackHtml(html)
          setStatus(html ? 'fallback' : 'failed')
        } catch (fallbackError) {
          if (cancelled) return
          setErrorText(getErrorMessage(fallbackError, 'อ่านเนื้อหาเอกสารไม่ได้'))
          setStatus('failed')
        }
      }
    }

    void render()
    return () => {
      cancelled = true
    }
    // hintsKey แทนอาร์เรย์ — กัน effect ยิงซ้ำทุก render
  }, [url, filename, attempt, highlightQuery, hintsKey])

  /** หน้ากระดาษกว้างเท่า A4 จริง แผงด้านข้างแคบกว่านั้น ต้องรู้อัตราย่อที่พอดีไว้เป็นค่าเริ่มต้น */
  const measure = useCallback(() => {
    const host = hostRef.current
    const scroll = scrollRef.current
    if (!host || !scroll) return

    const page = host.querySelector<HTMLElement>('.docx-wrapper > section')
    const wrapper = host.querySelector<HTMLElement>('.docx-wrapper')
    if (!page || !wrapper) return

    // clientWidth รวม padding มาด้วย ถ้าไม่หักออกจะคำนวณได้กว้างเกินจริง
    // หน้ากระดาษจะล้นออกไปเท่ากับ padding พอดี แล้วโดนตัดขอบ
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
    // เฝ้าที่กรอบเลื่อน ไม่ใช่ที่ตัวเอกสาร เพราะขนาดเอกสารถูกกำหนดจากผลวัดนี้อีกที
    // ถ้าไปเฝ้าตัวเอกสารจะวนเรียกตัวเองไม่จบ
    const observer = new ResizeObserver(measure)
    observer.observe(scroll)
    return () => observer.disconnect()
  }, [status, measure])

  /** ย่อด้วย transform ไม่ทำให้กล่องหดตาม ต้องบอกขนาดจริงหลังย่อเองทั้งกว้างและสูง */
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

  return (
    <div className="docx-viewer">
      {status === 'loading' && <div className="no-docs-message">กำลังเปิดเอกสาร...</div>}
      {status === 'failed' && (
        <div className="no-docs-message docx-viewer-error">
          <p>แสดงเอกสารไม่สำเร็จ</p>
          {errorText && <p className="docx-viewer-error-detail">{errorText}</p>}
          <div className="docx-viewer-error-actions">
            <button type="button" onClick={() => setAttempt((n) => n + 1)}>ลองใหม่</button>
            <span>หรือกดดาวน์โหลดเพื่อเปิดด้วย Word</span>
          </div>
        </div>
      )}

      {status === 'fallback' && (
        <FallbackDocHtml
          html={fallbackHtml}
          highlightQuery={highlightQuery}
          highlightHints={highlightHints}
          onHighlightResult={(found) => onHighlightResultRef.current?.(found)}
        />
      )}

      {status === 'ready' && (
        <div className="docx-viewer-toolbar">
          <button type="button" onClick={() => changeZoom(-1)} aria-label="ย่อ">
            −
          </button>
          <span className="docx-viewer-zoom">{Math.round(scale * 100)}%</span>
          <button type="button" onClick={() => changeZoom(1)} aria-label="ขยาย">
            +
          </button>
          <button
            type="button"
            className={zoom === 'fit' ? 'is-active' : ''}
            onClick={() => setZoom('fit')}
          >
            พอดีความกว้าง
          </button>
          <button
            type="button"
            className={zoom === 100 ? 'is-active' : ''}
            onClick={() => setZoom(100)}
          >
            ขนาดจริง
          </button>
        </div>
      )}

      <div ref={scrollRef} className="docx-viewer-scroll" hidden={status !== 'ready'}>
        <div ref={hostRef} className="docx-viewer-host" />
      </div>
    </div>
  )
}

export default DocxViewer
