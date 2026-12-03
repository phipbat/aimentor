import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import * as chatApi from '../services/chatApi'
import type { ImagePreset, ImageSuggestion, ImageSuggestionChart } from '../services/chatApi'
import { buildChartDataUrl, buildDiagramFromSuggestion } from '../utils/diagramImage'
import { XIcon } from './Icons'

type View = 'research' | 'equipment' | 'edit'
type BusyPhase = 'idle' | 'research' | 'diagram' | 'chart' | 'photo' | 'equipment'

type DiagramDraft = {
  kind: 'diagram'
  label: string
  template: string
  nodes: string[]
}

type ChartDraft = {
  kind: 'chart'
  label: string
  chart: ImageSuggestionChart
}

type EditableDraft = DiagramDraft | ChartDraft

const DIAGRAM_TEMPLATES: { id: string; label: string }[] = [
  { id: 'framework', label: 'กรอบแนวคิด' },
  { id: 'flow', label: 'ขั้นตอน / Flow' },
  { id: 'scope', label: 'ขอบเขต' },
  { id: 'system', label: 'ระบบ' },
  { id: 'cycle', label: 'วงจร' },
  { id: 'timeline', label: 'ไทม์ไลน์' },
  { id: 'layers', label: 'ชั้นงาน' },
  { id: 'org', label: 'โครงสร้างองค์กร' },
  { id: 'swot', label: 'SWOT' },
  { id: 'pdca', label: 'PDCA' }
]

interface FormImagePadProps {
  title: string
  projectTitle?: string
  facultyHint?: string
  researcherName?: string
  researcherId?: number | null
  initial?: string
  /** เปิดโหมด research โดยตรงจากแชท (ค่าเก่า diagram/plan ฯลฯ ยังรับได้) */
  initialTab?: 'plan' | 'equipment' | 'diagram' | 'edit' | 'research'
  onSave: (dataUrl: string) => void
  onClose: () => void
}

const MODE_LABEL: Record<ImageSuggestion['mode'], string> = {
  diagram: 'แผนภาพ',
  photo: 'รูปจริง',
  chart: 'กราฟ'
}

const PHOTO_KINDS = new Set([
  'equipment', 'circuit', 'system', 'lab', 'iso3d', '3d', 'model',
  'field', 'agriculture', 'classroom', 'media', 'education'
])

const FALLBACK_EQUIPMENT: ImagePreset[] = [
  { id: 'oscilloscope', label: 'ออสซิลโลสโคป', group: 'ไฟฟ้า · อิเล็กทรอนิกส์', kind: 'equipment', idea: 'digital oscilloscope on laboratory bench' },
  { id: 'multimeter', label: 'มัลติมิเตอร์', group: 'ไฟฟ้า · อิเล็กทรอนิกส์', kind: 'equipment', idea: 'digital multimeter measuring electronic circuit' },
  { id: 'plc-panel', label: 'แผงควบคุม PLC', group: 'ไฟฟ้า · อิเล็กทรอนิกส์', kind: 'equipment', idea: 'industrial PLC control panel with wiring and HMI display' },
  { id: '3d-printer', label: 'เครื่องพิมพ์ 3D', group: 'เครื่องกล · ผลิต', kind: 'equipment', idea: 'desktop FDM 3D printer printing a mechanical part' },
  { id: 'microscope', label: 'กล้องจุลทรรศน์', group: 'วิทยาศาสตร์ · แล็บ', kind: 'lab', idea: 'research laboratory optical microscope' },
  { id: 'iot-kit', label: 'ชุดทดลอง IoT / บอร์ดไมโครคอนโทรลเลอร์', group: 'คอมพิวเตอร์ · IT', kind: 'equipment', idea: 'microcontroller development board with sensors on anti-static mat' },
  { id: 'field-plot', label: 'แปลงทดลองทางการเกษตร', group: 'เกษตรศาสตร์', kind: 'field', idea: 'agricultural experimental field plots with labeled research sections' },
  { id: 'teaching-kit', label: 'สื่อการสอน / ชุดกิจกรรม', group: 'ครุศาสตร์', kind: 'classroom', idea: 'neat formal teaching materials and activity kit on a classroom desk' }
]

const PHASE_COPY: Record<Exclude<BusyPhase, 'idle'>, { title: string; hint: string }> = {
  research: {
    title: 'กำลังค้นหาภาพตามหัวข้อ…',
    hint: 'ดึงบริบทนักวิจัย / ความรู้ AI / เว็บ เพื่อเสนอแนวทาง'
  },
  diagram: {
    title: 'กำลังวาดแผนภาพ…',
    hint: 'สร้างแผนภาพคมชัดในระบบ ไม่ผ่าน AI Images'
  },
  chart: {
    title: 'กำลังสร้างกราฟ…',
    hint: 'วาดแผนภูมิประกอบผลงานวิจัย'
  },
  photo: {
    title: 'กำลังสร้างรูปจริง…',
    hint: 'ใช้เวลาประมาณ 10–60 วินาที อย่าปิดหน้าต่าง'
  },
  equipment: {
    title: 'กำลังเจนรูปอุปกรณ์…',
    hint: 'ใช้เวลาประมาณ 10–60 วินาที อย่าปิดหน้าต่าง'
  }
}

function coercePhotoKind(raw?: string): string {
  const key = String(raw || 'equipment').trim().toLowerCase()
  if (PHOTO_KINDS.has(key)) return key
  return 'equipment'
}

/** ตัดชื่อโครงการให้สั้น — ใช้ในหัวเรื่องเท่านั้น ไม่ยัดลงทุกกล่อง */
function shortProjectLabel(project: string, max = 42): string {
  const raw = String(project || '').replace(/\s+/g, ' ').trim()
  if (!raw) return 'โครงการวิจัย'
  if (raw.length <= max) return raw
  // ตัดที่ช่องว่าง / เครื่องหมายใกล้ลิมิต — กันคำติดคำเกิน
  const slice = raw.slice(0, max)
  const sp = Math.max(
    slice.lastIndexOf(' '),
    slice.lastIndexOf('/'),
    slice.lastIndexOf('-'),
    slice.lastIndexOf('(')
  )
  const cut = sp > max * 0.45 ? slice.slice(0, sp) : slice
  return `${cut.trim()}…`
}

/**
 * กล่องแผนภาพใช้คำสั้นแบบงานวิจัยจริง
 * ชื่อโครงการยาวไปอยู่หัวภาพ ไม่ยัดซ้ำในทุกกล่อง (เคยทำให้ตัวหนังสือล้น)
 */
function nodesFromProject(_project: string, template: string, section = ''): string[] {
  const sec = String(section || '')
  if (template === 'framework') {
    return ['ตัวแปรต้น / ปัจจัยนำเข้า', 'กระบวนการ / การดำเนินงาน', 'ตัวแปรตาม / ผลที่วัด', 'ผลลัพธ์ที่คาดหวัง']
  }
  if (template === 'scope') {
    if (/วัตถุประสงค์/.test(sec)) {
      return ['ประชากร / กลุ่มเป้าหมาย', 'ขอบเขตเนื้อหา', 'ระยะเวลา', 'พื้นที่ศึกษา', 'ข้อจำกัด']
    }
    return ['ประชากร / กลุ่มเป้าหมาย', 'พื้นที่ศึกษา', 'ระยะเวลา', 'ขอบเขตเนื้อหา', 'ข้อจำกัด']
  }
  if (template === 'flow') {
    return ['ศึกษาเอกสารและงานวิจัย', 'ออกแบบเครื่องมือ', 'เก็บรวบรวมข้อมูล', 'วิเคราะห์ข้อมูล', 'สรุปและอภิปรายผล']
  }
  return ['ขั้นเตรียมการ', 'ดำเนินงาน', 'ติดตามผล', 'สรุปผล']
}

/** ชุดสำรองเมื่อ API ยังไม่พร้อม / ล้ม — ยังเลือกสร้างภาพได้ และผูกกับชื่อโครงการ */
function localFallbackSuggestions(project: string, section: string): ImageSuggestion[] {
  const title = (project || section || 'โครงการวิจัย').slice(0, 60)
  const short = shortProjectLabel(title, 36)
  return [
    {
      id: 'local-scope',
      mode: 'diagram',
      label: `ขอบเขต: ${short}`,
      blurb: 'ประชากร พื้นที่ เวลา ตัวแปร ข้อจำกัด ตามชื่อโครงการ',
      reason: `สร้างจากชื่อโครงการ "${short}"`,
      template: 'scope',
      nodes: nodesFromProject(title, 'scope', section)
    },
    {
      id: 'local-framework',
      mode: 'diagram',
      label: `กรอบแนวคิด: ${short}`,
      blurb: 'ตัวแปรต้น → กระบวนการ → ผลลัพธ์ ตามงานวิจัยนี้',
      reason: `ประกอบกรอบแนวคิดของ "${short}"`,
      template: 'framework',
      nodes: nodesFromProject(title, 'framework', section)
    },
    {
      id: 'local-flow',
      mode: 'diagram',
      label: `ขั้นตอนดำเนินงาน: ${short}`,
      blurb: 'ลำดับวิธีวิจัยตามโครงการ',
      reason: `ผูกกับโครงการ "${short}"`,
      template: 'flow',
      nodes: nodesFromProject(title, 'flow', section)
    },
    {
      id: 'local-photo',
      mode: 'photo',
      label: `เครื่องมือ/ฉากของ ${short}`,
      blurb: 'รูปประกอบบริบทงานวิจัยตามชื่อโครงการ',
      reason: 'แสดงบริบทจริงของสาขาโครงการ',
      kind: 'equipment',
      idea: `photorealistic research tools and study context for Thai research project titled: ${title}`
    },
    {
      id: 'local-chart',
      mode: 'chart',
      label: `ตัวชี้วัดของ ${short}`,
      blurb: 'แผนภูมิประกอบผลตามโครงการ',
      reason: `ใช้กับผลของ "${short}"`,
      chart: {
        type: 'bar',
        title: `ตัวชี้วัด: ${shortProjectLabel(title, 40)}`,
        labels: ['ก่อน', 'ระหว่าง', 'หลัง'],
        values: [40, 65, 80]
      }
    }
  ]
}

/**
 * แผงใส่รูปในแบบฟอร์ม — research ตามหัวข้อ + เมนูอุปกรณ์ด่วน
 */
function FormImagePad({
  title,
  projectTitle,
  facultyHint,
  researcherName,
  researcherId,
  initial,
  initialTab,
  onSave,
  onClose
}: FormImagePadProps) {
  const startView: View =
    initial || initialTab === 'edit'
      ? 'edit'
      : initialTab === 'equipment'
        ? 'equipment'
        : 'research'
  const [view, setView] = useState<View>(startView)
  const [topic, setTopic] = useState(projectTitle || '')
  const [hint, setHint] = useState('')
  const [customIdea, setCustomIdea] = useState('')
  const [domain, setDomain] = useState('')
  const [suggestions, setSuggestions] = useState<ImageSuggestion[]>([])
  const [presets, setPresets] = useState<ImagePreset[]>(FALLBACK_EQUIPMENT)
  const [busyPhase, setBusyPhase] = useState<BusyPhase>('idle')
  const [elapsedSec, setElapsedSec] = useState(0)
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const [autoRan, setAutoRan] = useState(false)
  const [pendingPreview, setPendingPreview] = useState<string | null>(
    initial?.startsWith('data:image/') ? initial : null
  )
  const [draft, setDraft] = useState<EditableDraft | null>(null)
  const [showEditor, setShowEditor] = useState(true)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const busy = busyPhase !== 'idle'

  // บังคับเริ่มจากชื่อโครงการวิจัยในฟอร์ม — อัปเดตตามค่าล่าสุด
  useEffect(() => {
    if (projectTitle?.trim()) setTopic(projectTitle.trim())
  }, [projectTitle])

  useEffect(() => {
    let cancelled = false
    chatApi.fetchImagePresets()
      .then((rows) => {
        if (cancelled) return
        setPresets(rows?.length ? rows : FALLBACK_EQUIPMENT)
      })
      .catch(() => {
        if (!cancelled) setPresets(FALLBACK_EQUIPMENT)
      })
    return () => { cancelled = true }
  }, [])

  useEffect(() => {
    if (!busy) {
      setElapsedSec(0)
      return
    }
    setElapsedSec(0)
    const id = window.setInterval(() => setElapsedSec((s) => s + 1), 1000)
    return () => window.clearInterval(id)
  }, [busy])

  useEffect(() => {
    if (view !== 'edit' || !pendingPreview) return
    const frame = requestAnimationFrame(() => paintDataUrl(pendingPreview))
    return () => cancelAnimationFrame(frame)
  }, [view, pendingPreview])

  useEffect(() => {
    if (autoRan || initial || view !== 'research') return
    if (!(topic || projectTitle || title).trim()) return
    setAutoRan(true)
    void runSuggest()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const paintDataUrl = (dataUrl: string) => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || !dataUrl) return
    const img = new Image()
    img.onload = () => {
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      const scale = Math.min(canvas.width / img.width, canvas.height / img.height)
      const w = img.width * scale
      const h = img.height * scale
      ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h)
    }
    img.onerror = () => {
      setError('แสดงรูปตัวอย่างไม่สำเร็จ — ลองสร้างใหม่หรืออัปโหลดแทน')
    }
    img.src = dataUrl
  }

  const showEdit = (dataUrl: string, nextDraft?: EditableDraft | null) => {
    if (nextDraft !== undefined) setDraft(nextDraft)
    setPendingPreview(dataUrl)
    setView('edit')
    setShowEditor(Boolean(nextDraft))
    setError('')
  }

  const renderDiagramDraft = (next: DiagramDraft) => {
    const nodes = next.nodes.map((n) => n.trim()).filter(Boolean)
    if (nodes.length < 2) {
      setError('แผนภาพต้องมีอย่างน้อย 2 กล่อง')
      return ''
    }
    return buildDiagramFromSuggestion({
      projectTitle: topic || projectTitle,
      label: next.label.trim() || 'แผนภาพประกอบงานวิจัย',
      template: next.template || 'flow',
      nodes
    })
  }

  const renderChartDraft = (next: ChartDraft) => {
    const labels = (next.chart.labels || []).map((l) => String(l || '').trim())
    const values = (next.chart.values || []).map((v) => Number(v) || 0)
    const usable = labels
      .map((label, i) => ({ label, value: values[i] ?? 0 }))
      .filter((row) => row.label)
    if (!usable.length) {
      setError('กราฟต้องมีอย่างน้อย 1 รายการ')
      return ''
    }
    return buildChartDataUrl({
      title: next.chart.title || next.label,
      type: next.chart.type || 'bar',
      labels: usable.map((r) => r.label),
      values: usable.map((r) => r.value),
      projectTitle: topic || projectTitle
    })
  }

  const applyDraft = (next: EditableDraft = draft!) => {
    if (!next) return
    setBusyPhase(next.kind === 'diagram' ? 'diagram' : 'chart')
    setError('')
    try {
      const dataUrl = next.kind === 'diagram' ? renderDiagramDraft(next) : renderChartDraft(next)
      if (!dataUrl) return
      setDraft(next)
      setPendingPreview(dataUrl)
      setStatus(next.kind === 'diagram'
        ? 'อัปเดตแผนภาพแล้ว — แก้กล่องได้อีก หรือกดใส่ลงเอกสาร'
        : 'อัปเดตกราฟแล้ว — แก้ค่าได้อีก หรือกดใส่ลงเอกสาร')
    } finally {
      setBusyPhase('idle')
    }
  }

  const requireProjectTitle = (): string => {
    const project = (topic || projectTitle || '').trim()
    if (project.length >= 3) return project
    setError('กรอกชื่อโครงการวิจัยในแบบฟอร์มก่อน — ระบบจะสร้างภาพตามชื่องานนั้น')
    return ''
  }

  const startBlankDiagram = (template = 'framework') => {
    const project = requireProjectTitle()
    if (!project) return
    const short = shortProjectLabel(project, 36)
    const next: DiagramDraft = {
      kind: 'diagram',
      label: template === 'framework'
        ? `กรอบแนวคิด: ${short}`
        : template === 'scope'
          ? `ขอบเขต: ${short}`
          : `ขั้นตอน: ${short}`,
      template,
      nodes: nodesFromProject(project, template, title)
    }
    const dataUrl = renderDiagramDraft(next)
    if (!dataUrl) return
    showEdit(dataUrl, next)
    setStatus(`สร้างจากชื่อโครงการ “${short}” แล้ว — ปรับกล่องให้ตรงงานได้`)
  }

  const startBlankChart = () => {
    const project = requireProjectTitle()
    if (!project) return
    const short = shortProjectLabel(project, 36)
    const next: ChartDraft = {
      kind: 'chart',
      label: `ตัวชี้วัด: ${short}`,
      chart: {
        type: 'bar',
        title: `ตัวชี้วัดของ ${short}`,
        labels: ['ก่อน', 'ระหว่าง', 'หลัง'],
        values: [40, 65, 80]
      }
    }
    const dataUrl = renderChartDraft(next)
    if (!dataUrl) return
    showEdit(dataUrl, next)
    setStatus(`สร้างกราฟจากโครงการ “${short}” แล้ว — แก้ค่าให้ตรงผลงานได้`)
  }

  const runSuggest = async () => {
    const project = requireProjectTitle()
    if (!project) return
    setBusyPhase('research')
    setError('')
    setStatus(`กำลัง research ตามชื่อโครงการ: ${shortProjectLabel(project, 48)}…`)
    try {
      const result = await chatApi.suggestImages({
        project_title: project,
        section_title: title,
        faculty: facultyHint || '',
        hint: hint.trim(),
        researcher_name: researcherName || '',
        researcher_id: researcherId ?? null
      })
      setDomain(result.domain || '')
      setSuggestions(result.suggestions || [])
      const src = result.sources
      const bits = [
        src?.has_researcher ? 'มีข้อมูลนักวิจัย' : null,
        src?.web_count ? `เว็บ ${src.web_count} รายการ` : null,
        src?.fallback ? 'ใช้ชุดสำรอง' : null
      ].filter(Boolean)
      setStatus(
        result.suggestions?.length
          ? `พบ ${result.suggestions.length} แนวทาง` +
            (result.domain ? ` · สาขา: ${result.domain}` : '') +
            (bits.length ? ` (${bits.join(' · ')})` : '')
          : 'ยังไม่มีข้อเสนอ — ลองใส่คำใบ้แล้วค้นใหม่'
      )
    } catch (err) {
      const fallback = localFallbackSuggestions(project || title, title)
      setSuggestions(fallback)
      setDomain('ทั่วไป')
      if (chatApi.isEndpointMissing(err)) {
        setError('')
        setStatus(`ใช้ชุดสำรอง ${fallback.length} แนวทาง — รีสตาร์ท backend แล้วลองค้นใหม่เพื่อ research จริง`)
      } else {
        setError(chatApi.getErrorMessage(err, 'ค้นหาภาพตามหัวข้อไม่สำเร็จ — ใช้ชุดสำรองชั่วคราว'))
        setStatus(`เสนอชุดสำรอง ${fallback.length} แนวทางให้เลือกได้ก่อน`)
      }
    } finally {
      setBusyPhase('idle')
    }
  }

  const generatePhoto = async (payload: {
    kind?: string
    label?: string
    idea?: string
    phase?: BusyPhase
  }) => {
    const project = (topic || projectTitle || '').trim()
    // idea ต้องเป็นภาษาอังกฤษล้วน — กัน content filter / ตัวหนังสือไทยในภาพ
    let ideaBase = String(payload.idea || '').trim()
    if (!ideaBase || /[ก-๙]/.test(ideaBase)) {
      const label = String(payload.label || ideaBase || 'research equipment').trim()
      ideaBase =
        `photorealistic photograph of real physical research equipment: ${label}. ` +
        'Clean laboratory or field research setting, sharp focus, no text, no labels, no watermark.'
    }
    if (ideaBase.length < 2) {
      setError('ระบุชื่ออุปกรณ์หรือไอเดียรูปก่อนสร้าง')
      return
    }
    setBusyPhase(payload.phase || 'photo')
    setError('')
    setStatus(`กำลังสร้างรูปจริง: ${payload.label || 'อุปกรณ์'}… (ประมาณ 15–60 วินาที)`)
    try {
      const result = await chatApi.generateFormImage({
        kind: coercePhotoKind(payload.kind),
        label: payload.label || ideaBase.slice(0, 80),
        idea: ideaBase,
        // ส่งชื่อโครงการแยก — ไม่ยัดไทยลง prompt หลัก
        project_title: project,
        faculty: facultyHint
      })
      if (!result?.data_url?.startsWith('data:image/')) {
        throw new Error('บริการสร้างภาพไม่ส่งรูปกลับมา')
      }
      showEdit(result.data_url, null)
      setStatus(
        result.model
          ? `สร้างรูปจริงแล้ว (${result.model}) — ตรวจทานแล้วกดใส่ลงเอกสาร`
          : 'สร้างรูปจริงแล้ว — ตรวจทานแล้วกดใส่ลงเอกสาร'
      )
    } catch (err) {
      // ไม่ถอยเป็นแผนภาพอัตโนมัติแล้ว — รูปจริงต้องเป็นรูปจริง
      const detail = chatApi.getErrorMessage(err, 'สร้างรูปจริงไม่สำเร็จ')
      setError(detail)
      if (chatApi.isEndpointMissing(err)) {
        setStatus('แผนภาพยังใช้ได้จากแท็บ Research — รูปจริงต้องอัปเดต backend บนเซิร์ฟเวอร์ก่อน')
      } else {
        setStatus('ลองกดเมนูอุปกรณ์อีกครั้ง หรืออัปโหลดรูปจริงแทน')
      }
      setView((prev) => (prev === 'edit' ? prev : 'equipment'))
    } finally {
      setBusyPhase('idle')
    }
  }

  const applySuggestion = async (item: ImageSuggestion) => {
    setError('')
    setStatus(`กำลังสร้าง: ${item.label}…`)
    try {
      if (item.mode === 'diagram') {
        setBusyPhase('diagram')
        const project = (topic || projectTitle || '').trim()
        const template = item.template || 'flow'
        const rawNodes = (item.nodes || [])
          .map((n) => shortProjectLabel(String(n || '').trim(), 42))
          .filter(Boolean)
        // ถ้า suggestion ไม่มีกล่อง / กล่องยาวผิดปกติ (มักแปะชื่อโครงการเต็ม) → ใช้ป้ายมาตรฐานงานวิจัย
        const looksLikeTitleDump = rawNodes.some((n) => n.length > 40 && /พัฒนา|โครงการ|ขอบเขต:/.test(n))
        const nodes = (rawNodes.length >= 2 && !looksLikeTitleDump
          ? rawNodes
          : nodesFromProject(project || item.label, template, title)
        ).slice(0, 8)
        const next: DiagramDraft = {
          kind: 'diagram',
          label: item.label.includes(shortProjectLabel(project, 20)) || !project
            ? item.label
            : `${item.label}: ${shortProjectLabel(project, 32)}`,
          template,
          nodes
        }
        const dataUrl = renderDiagramDraft(next)
        if (!dataUrl) throw new Error('สร้างแผนภาพไม่สำเร็จ')
        showEdit(dataUrl, next)
        setStatus('แผนภาพพร้อมแล้ว — แก้ชื่อกล่องได้ หรือกดใส่ลงเอกสาร')
      } else if (item.mode === 'chart') {
        setBusyPhase('chart')
        const chart = item.chart || {
          type: 'bar' as const,
          title: item.label,
          labels: ['ก่อน', 'ระหว่าง', 'หลัง'],
          values: [40, 65, 80]
        }
        const next: ChartDraft = {
          kind: 'chart',
          label: item.label,
          chart: {
            type: chart.type || 'bar',
            title: chart.title || item.label,
            labels: chart.labels?.length ? chart.labels : ['ก่อน', 'ระหว่าง', 'หลัง'],
            values: chart.values?.length ? chart.values : [40, 65, 80]
          }
        }
        const dataUrl = renderChartDraft(next)
        if (!dataUrl) throw new Error('สร้างกราฟไม่สำเร็จ')
        showEdit(dataUrl, next)
        setStatus('กราฟพร้อมแล้ว — แก้ป้าย/ค่าได้ หรือกดใส่ลงเอกสาร')
      } else {
        await generatePhoto({
          kind: item.kind,
          label: item.label,
          idea: item.idea || item.label,
          phase: 'photo'
        })
        return
      }
    } catch (err) {
      setError(chatApi.getErrorMessage(err, 'สร้างภาพไม่สำเร็จ'))
      setStatus('')
    } finally {
      setBusyPhase('idle')
    }
  }

  const pickEquipment = (preset: ImagePreset) => {
    void generatePhoto({
      kind: preset.kind,
      label: preset.label,
      idea: preset.idea || preset.label,
      phase: 'equipment'
    })
  }

  const saveCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    onSave(canvas.toDataURL('image/png'))
  }

  const onUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file || !file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = () => {
      const dataUrl = String(reader.result || '')
      if (dataUrl) {
        showEdit(dataUrl, null)
        setStatus('อัปโหลดรูปแล้ว — กดใส่ลงเอกสารได้')
      }
    }
    reader.readAsDataURL(file)
  }

  const updateDiagramNode = (index: number, value: string) => {
    setDraft((prev) => {
      if (!prev || prev.kind !== 'diagram') return prev
      const nodes = [...prev.nodes]
      nodes[index] = value
      return { ...prev, nodes }
    })
  }

  const addDiagramNode = () => {
    setDraft((prev) => {
      if (!prev || prev.kind !== 'diagram') return prev
      if (prev.nodes.length >= 8) return prev
      return { ...prev, nodes: [...prev.nodes, `กล่อง ${prev.nodes.length + 1}`] }
    })
  }

  const removeDiagramNode = (index: number) => {
    setDraft((prev) => {
      if (!prev || prev.kind !== 'diagram') return prev
      if (prev.nodes.length <= 2) return prev
      return { ...prev, nodes: prev.nodes.filter((_, i) => i !== index) }
    })
  }

  const updateChartRow = (index: number, patch: { label?: string; value?: number }) => {
    setDraft((prev) => {
      if (!prev || prev.kind !== 'chart') return prev
      const labels = [...(prev.chart.labels || [])]
      const values = [...(prev.chart.values || [])]
      if (patch.label !== undefined) labels[index] = patch.label
      if (patch.value !== undefined) values[index] = patch.value
      return { ...prev, chart: { ...prev.chart, labels, values } }
    })
  }

  const addChartRow = () => {
    setDraft((prev) => {
      if (!prev || prev.kind !== 'chart') return prev
      const labels = [...(prev.chart.labels || [])]
      const values = [...(prev.chart.values || [])]
      if (labels.length >= 8) return prev
      labels.push(`รายการ ${labels.length + 1}`)
      values.push(50)
      return { ...prev, chart: { ...prev.chart, labels, values } }
    })
  }

  const removeChartRow = (index: number) => {
    setDraft((prev) => {
      if (!prev || prev.kind !== 'chart') return prev
      const labels = (prev.chart.labels || []).filter((_, i) => i !== index)
      const values = (prev.chart.values || []).filter((_, i) => i !== index)
      if (!labels.length) return prev
      return { ...prev, chart: { ...prev.chart, labels, values } }
    })
  }

  const presetGroups = useMemo(() => {
    const map = new Map<string, ImagePreset[]>()
    for (const item of presets) {
      const list = map.get(item.group) || []
      list.push(item)
      map.set(item.group, list)
    }
    return [...map.entries()]
  }, [presets])

  const phaseMeta = busyPhase === 'idle' ? null : PHASE_COPY[busyPhase]

  return createPortal(
    <div
      className="form-image-pad-backdrop"
      role="dialog"
      aria-modal="true"
      aria-busy={busy}
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget && !busy) onClose()
      }}
    >
      <div className="form-image-pad form-image-pad-wide" onClick={(e) => e.stopPropagation()}>
        <div className="form-image-pad-head">
          <div>
            <div className="form-image-pad-title">{title}</div>
            <div className="form-image-pad-sub">
              เริ่มจากชื่อโครงการวิจัย แล้วสร้างแผนภาพ/รูป/กราฟให้ตรงกับงานนั้น
            </div>
          </div>
          <button
            type="button"
            className="form-image-pad-close"
            onClick={onClose}
            disabled={busy}
            aria-label="ปิด"
          >
            <XIcon />
          </button>
        </div>

        {view !== 'edit' && (
          <div className="form-image-tabs">
            <button
              type="button"
              className={view === 'research' ? 'is-on' : ''}
              disabled={busy}
              onClick={() => setView('research')}
            >
              Research ตามหัวข้อ
            </button>
            <button
              type="button"
              className={view === 'equipment' ? 'is-on' : ''}
              disabled={busy}
              onClick={() => setView('equipment')}
            >
              เมนูอุปกรณ์
            </button>
            <label className="form-image-pad-upload">
              อัปโหลดรูป
              <input type="file" accept="image/*" hidden onChange={onUpload} disabled={busy} />
            </label>
          </div>
        )}

        {!busy && status && <div className="form-image-status">{status}</div>}
        {error && <div className="form-image-error">{error}</div>}

        {view === 'research' && (
          <div className="form-image-scroll form-image-plan">
            <div className="form-image-idea">
              <label className="form-image-idea-label" htmlFor="research-topic">
                1) ชื่อโครงการวิจัย (จุดเริ่มสร้างภาพ)
              </label>
              <input
                id="research-topic"
                className="form-image-idea-input"
                value={topic}
                disabled={busy}
                placeholder="ดึงจากช่องชื่อโครงการในแบบฟอร์ม — หรือพิมพ์ชื่อโครงการ"
                onChange={(e) => setTopic(e.target.value)}
              />
              {projectTitle?.trim() && topic.trim() === projectTitle.trim() && (
                <div className="form-image-card-meta" style={{ marginTop: 4 }}>
                  ใช้ชื่อโครงการจากแบบฟอร์มแล้ว · ส่วนเอกสาร: {title || '-'}
                </div>
              )}
              <label className="form-image-idea-label" htmlFor="research-hint">
                2) คำใบ้เพิ่ม (ถ้ามี) ให้ภาพตรงสาขางานมากขึ้น
              </label>
              <textarea
                id="research-hint"
                className="form-image-idea-input"
                rows={2}
                value={hint}
                disabled={busy}
                placeholder="เช่น เน้นเกษตร สุขภาพชุมชน สื่อการสอน…"
                onChange={(e) => setHint(e.target.value)}
              />
              <button
                type="button"
                className="form-image-pad-save is-block"
                disabled={busy}
                onClick={() => void runSuggest()}
              >
                ค้นหาและเสนอภาพตามหัวข้อ
              </button>
              <div className="form-image-quick-create">
                <div className="form-image-section-title">หรือสร้างเองทันที</div>
                <div className="form-image-pad-tools">
                  <button type="button" disabled={busy} onClick={() => startBlankDiagram('framework')}>
                    + กรอบแนวคิด
                  </button>
                  <button type="button" disabled={busy} onClick={() => startBlankDiagram('flow')}>
                    + แผนผังขั้นตอน
                  </button>
                  <button type="button" disabled={busy} onClick={() => startBlankDiagram('scope')}>
                    + ขอบเขตโครงการ
                  </button>
                  <button type="button" disabled={busy} onClick={startBlankChart}>
                    + กราฟเปรียบเทียบ
                  </button>
                </div>
              </div>
            </div>

            {suggestions.length > 0 && (
              <div className="form-image-suggestions">
                {domain && (
                  <div className="form-image-section-title">สาขาที่ระบบเดา: {domain}</div>
                )}
                <div className="form-image-section-title">เลือกแนวทางเพื่อสร้างภาพ</div>
                <div className="form-image-grid">
                  {suggestions.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="form-image-card"
                      disabled={busy}
                      onClick={() => void applySuggestion(item)}
                    >
                      <span className="form-image-card-mode">{MODE_LABEL[item.mode]}</span>
                      <span className="form-image-card-title">{item.label}</span>
                      {item.blurb && <span className="form-image-card-meta">{item.blurb}</span>}
                      {item.reason && (
                        <span className="form-image-card-reason">{item.reason}</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {view === 'equipment' && (
          <div className="form-image-scroll">
            <div className="form-image-idea">
              <label className="form-image-idea-label" htmlFor="equipment-custom-idea">
                พิมพ์ชื่ออุปกรณ์แล้วเจนรูป
              </label>
              <div className="form-image-pad-tools" style={{ alignItems: 'stretch' }}>
                <input
                  id="equipment-custom-idea"
                  className="form-image-idea-input"
                  style={{ minHeight: 0, height: 42, flex: 1 }}
                  value={customIdea}
                  disabled={busy}
                  placeholder="เช่น ออสซิลโลสโคป, แผง PLC, กล้องจุลทรรศน์"
                  onChange={(e) => setCustomIdea(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key !== 'Enter') return
                    e.preventDefault()
                    const idea = customIdea.trim()
                    if (idea.length < 2) return
                    void generatePhoto({ kind: 'equipment', label: idea, idea, phase: 'equipment' })
                  }}
                />
                <button
                  type="button"
                  className="form-image-pad-save"
                  disabled={busy || customIdea.trim().length < 2}
                  onClick={() => {
                    const idea = customIdea.trim()
                    if (idea.length < 2) return
                    void generatePhoto({ kind: 'equipment', label: idea, idea, phase: 'equipment' })
                  }}
                >
                  เจนรูปอุปกรณ์
                </button>
              </div>
            </div>
            {presetGroups.map(([groupName, items]) => (
              <div key={groupName} className="form-image-section">
                <div className="form-image-section-title">{groupName}</div>
                <div className="form-image-grid">
                  {items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="form-image-card"
                      disabled={busy}
                      onClick={() => pickEquipment(item)}
                    >
                      <span className="form-image-card-title">{item.label}</span>
                      <span className="form-image-card-meta">สร้างรูปอุปกรณ์เดี่ยว</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {view === 'edit' && (
          <>
            <div className="form-image-pad-tools">
              <button type="button" onClick={() => setView('research')} disabled={busy}>
                ← กลับไป Research
              </button>
              <button type="button" onClick={() => setView('equipment')} disabled={busy}>
                เมนูอุปกรณ์
              </button>
              {draft && (
                <button
                  type="button"
                  className={showEditor ? 'is-on' : ''}
                  disabled={busy}
                  onClick={() => setShowEditor((v) => !v)}
                >
                  {showEditor ? 'ซ่อนตัวแก้ไข' : 'แก้ไขภาพ'}
                </button>
              )}
              <label className="form-image-pad-upload">
                อัปโหลดรูป
                <input type="file" accept="image/*" hidden onChange={onUpload} disabled={busy} />
              </label>
            </div>

            {draft && showEditor && draft.kind === 'diagram' && (
              <div className="form-image-editor">
                <div className="form-image-section-title">แก้ไขแผนภาพ</div>
                <label className="form-image-idea-label" htmlFor="diagram-title">ชื่อแผนภาพ</label>
                <input
                  id="diagram-title"
                  className="form-image-idea-input"
                  style={{ minHeight: 0, height: 40 }}
                  value={draft.label}
                  disabled={busy}
                  onChange={(e) => setDraft({ ...draft, label: e.target.value })}
                />
                <label className="form-image-idea-label" htmlFor="diagram-template">รูปแบบ</label>
                <select
                  id="diagram-template"
                  className="form-image-idea-input"
                  style={{ minHeight: 0, height: 40 }}
                  value={draft.template}
                  disabled={busy}
                  onChange={(e) => setDraft({ ...draft, template: e.target.value })}
                >
                  {DIAGRAM_TEMPLATES.map((item) => (
                    <option key={item.id} value={item.id}>{item.label}</option>
                  ))}
                </select>
                <div className="form-image-section-title">กล่องในแผนภาพ</div>
                <div className="form-image-editor-list">
                  {draft.nodes.map((node, index) => (
                    <div key={`node-${index}`} className="form-image-editor-row">
                      <span className="form-image-editor-index">{index + 1}</span>
                      <input
                        className="form-image-idea-input"
                        style={{ minHeight: 0, height: 38 }}
                        value={node}
                        disabled={busy}
                        onChange={(e) => updateDiagramNode(index, e.target.value)}
                      />
                      <button
                        type="button"
                        className="form-image-plan-box-remove"
                        disabled={busy || draft.nodes.length <= 2}
                        onClick={() => removeDiagramNode(index)}
                      >
                        ลบ
                      </button>
                    </div>
                  ))}
                </div>
                <div className="form-image-pad-tools">
                  <button type="button" disabled={busy || draft.nodes.length >= 8} onClick={addDiagramNode}>
                    + เพิ่มกล่อง
                  </button>
                  <button
                    type="button"
                    className="form-image-pad-save"
                    disabled={busy}
                    onClick={() => applyDraft(draft)}
                  >
                    อัปเดตภาพ
                  </button>
                </div>
              </div>
            )}

            {draft && showEditor && draft.kind === 'chart' && (
              <div className="form-image-editor">
                <div className="form-image-section-title">แก้ไขกราฟ</div>
                <label className="form-image-idea-label" htmlFor="chart-title">ชื่อกราฟ</label>
                <input
                  id="chart-title"
                  className="form-image-idea-input"
                  style={{ minHeight: 0, height: 40 }}
                  value={draft.chart.title || draft.label}
                  disabled={busy}
                  onChange={(e) => setDraft({
                    ...draft,
                    label: e.target.value,
                    chart: { ...draft.chart, title: e.target.value }
                  })}
                />
                <label className="form-image-idea-label" htmlFor="chart-type">ชนิดกราฟ</label>
                <select
                  id="chart-type"
                  className="form-image-idea-input"
                  style={{ minHeight: 0, height: 40 }}
                  value={draft.chart.type || 'bar'}
                  disabled={busy}
                  onChange={(e) => setDraft({
                    ...draft,
                    chart: {
                      ...draft.chart,
                      type: e.target.value as ImageSuggestionChart['type']
                    }
                  })}
                >
                  <option value="bar">แท่ง (Bar)</option>
                  <option value="line">เส้น (Line)</option>
                  <option value="pie">วงกลม (Pie)</option>
                </select>
                <div className="form-image-section-title">รายการข้อมูล</div>
                <div className="form-image-editor-list">
                  {(draft.chart.labels || []).map((label, index) => (
                    <div key={`chart-${index}`} className="form-image-editor-row">
                      <span className="form-image-editor-index">{index + 1}</span>
                      <input
                        className="form-image-idea-input"
                        style={{ minHeight: 0, height: 38 }}
                        value={label}
                        disabled={busy}
                        placeholder="ชื่อรายการ"
                        onChange={(e) => updateChartRow(index, { label: e.target.value })}
                      />
                      <input
                        className="form-image-idea-input form-image-editor-value"
                        style={{ minHeight: 0, height: 38 }}
                        type="number"
                        value={draft.chart.values?.[index] ?? 0}
                        disabled={busy}
                        onChange={(e) => updateChartRow(index, { value: Number(e.target.value) || 0 })}
                      />
                      <button
                        type="button"
                        className="form-image-plan-box-remove"
                        disabled={busy || (draft.chart.labels || []).length <= 1}
                        onClick={() => removeChartRow(index)}
                      >
                        ลบ
                      </button>
                    </div>
                  ))}
                </div>
                <div className="form-image-pad-tools">
                  <button
                    type="button"
                    disabled={busy || (draft.chart.labels || []).length >= 8}
                    onClick={addChartRow}
                  >
                    + เพิ่มรายการ
                  </button>
                  <button
                    type="button"
                    className="form-image-pad-save"
                    disabled={busy}
                    onClick={() => applyDraft(draft)}
                  >
                    อัปเดตภาพ
                  </button>
                </div>
              </div>
            )}

            <canvas
              ref={canvasRef}
              width={960}
              height={560}
              className="form-image-pad-canvas"
            />
            <div className="form-image-pad-actions">
              <button type="button" className="form-image-pad-cancel" onClick={onClose} disabled={busy}>
                ยกเลิก
              </button>
              {draft && (
                <button
                  type="button"
                  className="form-image-pad-cancel"
                  disabled={busy}
                  onClick={() => applyDraft(draft)}
                >
                  อัปเดตภาพ
                </button>
              )}
              <button
                type="button"
                className="form-image-pad-save"
                onClick={saveCanvas}
                disabled={busy || !pendingPreview}
              >
                ใส่ลงเอกสาร
              </button>
            </div>
          </>
        )}

        {busy && phaseMeta && (
          <div className="form-image-loading" role="status" aria-live="polite">
            <div className="form-image-spinner" aria-hidden="true" />
            <div className="form-image-loading-title">{phaseMeta.title}</div>
            <div className="form-image-loading-hint">{phaseMeta.hint}</div>
            <div className="form-image-loading-time">ผ่านไป {elapsedSec} วินาที</div>
            {(busyPhase === 'photo' || busyPhase === 'equipment') && (
              <div className="form-image-loading-bar" aria-hidden="true">
                <span style={{ width: `${Math.min(92, 12 + elapsedSec * 3)}%` }} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>,
    document.body
  )
}

export default FormImagePad
