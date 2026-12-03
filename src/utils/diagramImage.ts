import type { DiagramTemplate, DiagramType } from './diagramCatalog'

/** สร้างแผนภาพตามชนิดที่เลือกเป็น PNG data URL */

export function buildScopeDiagramDataUrl(projectTitle: string, topicTitle = 'ขอบเขตโครงการ'): string {
  return renderDiagram({
    title: projectTitle || topicTitle,
    subtitle: 'แผนภาพขอบเขตโครงการ',
    template: 'scope',
    nodes: ['ประชากร/กลุ่มเป้าหมาย', 'พื้นที่ศึกษา', 'ระยะเวลา', 'ตัวแปร/เนื้อหา', 'ข้อจำกัด']
  })
}

export function buildDiagramDataUrl(opts: {
  projectTitle?: string
  type: DiagramType
  groupLabel?: string
}): string {
  return renderDiagram({
    title: fitLabel((opts.projectTitle || opts.type.label).trim(), 58),
    subtitle: fitLabel([opts.groupLabel, opts.type.label].filter(Boolean).join(' · '), 70),
    template: opts.type.template,
    nodes: (opts.type.nodes || []).map((n) => fitLabel(n, 42))
  })
}

/** แผนภาพกรอบแนวคิดจากแผน — แสดงชื่อกล่อง + รายการอุปกรณ์ในแต่ละกล่อง */
export function buildFrameworkPlanDataUrl(opts: {
  title?: string
  summary?: string
  boxes: Array<{ label: string; equipment?: string[] }>
}): string {
  const canvas = document.createElement('canvas')
  canvas.width = 1100
  canvas.height = 680
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  const w = canvas.width
  const h = canvas.height
  const font = '"Sarabun", "Thonburi", "CordiaUPC", "Cordia New", sans-serif'
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, w, h)
  ctx.strokeStyle = '#d8dbe3'
  ctx.lineWidth = 1
  ctx.strokeRect(18, 18, w - 36, h - 36)

  ctx.fillStyle = '#0f2744'
  ctx.fillRect(18, 18, w - 36, 72)
  ctx.fillStyle = '#ffffff'
  ctx.font = `bold 20px ${font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(fitLabel(opts.title || 'กรอบแนวคิดการวิจัย', 58), w / 2, 42, w - 80)
  ctx.font = `13px ${font}`
  ctx.fillStyle = '#d7e3f4'
  ctx.fillText(fitLabel(opts.summary || 'แผนอุปกรณ์ตามกล่องแนวคิด', 70), w / 2, 66, w - 80)

  const boxes = opts.boxes.slice(0, 5)
  const n = Math.max(boxes.length, 1)
  const gap = 22
  const bw = Math.min(210, (w - 80 - gap * (n - 1)) / n)
  const bh = 360
  const total = n * bw + (n - 1) * gap
  let x = (w - total) / 2
  const y = 118
  const accents = ['#2f6fed', '#0d9488', '#b45309', '#7c3aed', '#be123c']

  boxes.forEach((item, i) => {
    // เงา + กล่อง
    ctx.fillStyle = 'rgba(15, 39, 68, 0.06)'
    roundRect(ctx, x + 3, y + 4, bw, bh, 12)
    ctx.fill()
    ctx.fillStyle = '#ffffff'
    ctx.strokeStyle = '#1f3a5f'
    ctx.lineWidth = 1.6
    roundRect(ctx, x, y, bw, bh, 12)
    ctx.fill()
    ctx.stroke()

    // หัวกล่องแนวคิด
    ctx.fillStyle = accents[i % accents.length]
    ctx.beginPath()
    roundRect(ctx, x, y, bw, 56, 12)
    ctx.fill()
    ctx.fillRect(x, y + 28, bw, 28)

    ctx.fillStyle = '#ffffff'
    ctx.font = `600 14px ${font}`
    ctx.textAlign = 'center'
    wrapText(ctx, fitLabel(item.label, 40), x + bw / 2, y + 28, bw - 16, 16, 2)

    ctx.font = `12px ${font}`
    ctx.fillStyle = '#334155'
    const eqs = (item.equipment || []).slice(0, 7)
    if (!eqs.length) {
      ctx.textAlign = 'center'
      ctx.fillText('— ยังไม่ระบุอุปกรณ์ —', x + bw / 2, y + 100)
    } else {
      eqs.forEach((eq, ei) => {
        const ey = y + 78 + ei * 38
        ctx.fillStyle = '#f7f9fc'
        ctx.strokeStyle = '#c5d0e0'
        ctx.lineWidth = 1
        roundRect(ctx, x + 12, ey - 14, bw - 24, 32, 8)
        ctx.fill()
        ctx.stroke()
        ctx.fillStyle = '#132033'
        ctx.textAlign = 'center'
        wrapText(ctx, fitLabel(eq, 36), x + bw / 2, ey + 2, bw - 36, 14, 2)
      })
    }

    if (i < boxes.length - 1) {
      arrow(ctx, x + bw + 2, y + bh / 2, x + bw + gap - 2, y + bh / 2)
    }
    x += bw + gap
  })

  ctx.fillStyle = '#5b6472'
  ctx.font = `12px ${font}`
  ctx.textAlign = 'left'
  ctx.fillText('แผนกรอบแนวคิด + อุปกรณ์ต่อกล่อง (ก่อนสร้างรูปจริง)', 36, h - 28)

  return canvas.toDataURL('image/png')
}

const FONT = '"Sarabun", "Thonburi", "CordiaUPC", "Cordia New", sans-serif'

/** ตัดข้อความให้สั้นพอดีกล่อง — ตัดที่ช่องว่าง/เครื่องหมาย ไม่ตัดกลางคำ */
function fitLabel(text: string, max = 36): string {
  const raw = String(text || '').replace(/\s+/g, ' ').trim()
  if (!raw) return ''
  if (raw.length <= max) return raw
  const slice = raw.slice(0, max)
  const breakAt = Math.max(
    slice.lastIndexOf(' '),
    slice.lastIndexOf('/'),
    slice.lastIndexOf('-'),
    slice.lastIndexOf('·')
  )
  const cut = breakAt > max * 0.45 ? slice.slice(0, breakAt) : slice
  return `${cut.trim()}…`
}

function renderDiagram(opts: {
  title: string
  subtitle: string
  template: DiagramTemplate
  nodes: string[]
}): string {
  const canvas = document.createElement('canvas')
  canvas.width = 1100
  canvas.height = 680
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  const w = canvas.width
  const h = canvas.height

  // พื้นหลังงานวิจัย — ขาวสะอาด มีกรอบบาง
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, w, h)
  ctx.strokeStyle = '#d8dbe3'
  ctx.lineWidth = 1
  ctx.strokeRect(18, 18, w - 36, h - 36)

  // แถบหัวภาพแบบรูปในวิทยานิพนธ์
  ctx.fillStyle = '#0f2744'
  ctx.fillRect(18, 18, w - 36, 72)
  ctx.fillStyle = '#ffffff'
  ctx.font = `bold 20px ${FONT}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const title = fitLabel(opts.title || 'แผนภาพประกอบข้อเสนอโครงการ', 58)
  ctx.fillText(title, w / 2, 42, w - 80)
  ctx.font = `13px ${FONT}`
  ctx.fillStyle = '#d7e3f4'
  const subtitle = fitLabel(opts.subtitle || 'ภาพประกอบอย่างเป็นทางการ', 70)
  ctx.fillText(subtitle, w / 2, 66, w - 80)

  // คำบรรยายรูปด้านล่าง
  ctx.fillStyle = '#5b6472'
  ctx.font = `12px ${FONT}`
  ctx.textAlign = 'left'
  ctx.fillText('ภาพประกอบสำหรับแบบฟอร์มข้อเสนอโครงการวิจัย', 36, h - 28)
  ctx.textAlign = 'right'
  ctx.fillText('Figure · Academic research proposal', w - 36, h - 28)

  const nodes = (opts.nodes.length ? opts.nodes : ['องค์ประกอบ 1', 'องค์ประกอบ 2', 'องค์ประกอบ 3'])
    .map((n) => fitLabel(n, 42))
  drawTemplate(ctx, opts.template, nodes, w, h)
  return canvas.toDataURL('image/png')
}

function drawTemplate(
  ctx: CanvasRenderingContext2D,
  template: DiagramTemplate,
  nodes: string[],
  w: number,
  h: number
) {
  const top = 118
  const areaH = h - 170

  switch (template) {
    case 'scope':
      drawScope(ctx, nodes, w, top)
      break
    case 'framework':
      drawRowFlow(ctx, nodes, w, top + 70, 210, 100)
      break
    case 'flow':
      drawFlowVertical(ctx, nodes, w, top, areaH)
      break
    case 'er':
      drawEr(ctx, nodes, w, top)
      break
    case 'cycle':
      drawCycle(ctx, nodes, w / 2, top + areaH / 2, Math.min(200, areaH / 2 - 10))
      break
    case 'layers':
      drawLayers(ctx, nodes, w, top)
      break
    case 'timeline':
      drawTimeline(ctx, nodes, w, top + 90)
      break
    case 'system':
    case 'network':
      drawSystem(ctx, nodes, w, top)
      break
    case 'classroom':
    case 'media':
      drawClassroom(ctx, nodes, w, top)
      break
    case 'circuit':
      drawCircuit(ctx, nodes, w, top)
      break
    case 'iso3d':
      drawIso3d(ctx, nodes, w, top)
      break
    case 'org':
      drawOrg(ctx, nodes, w, top)
      break
    case 'swot':
      drawSwot(ctx, nodes, w, top)
      break
    case 'pdca':
      drawCycle(ctx, nodes.slice(0, 4), w / 2, top + areaH / 2, 175)
      break
    case 'lab':
      drawFlowVertical(ctx, nodes, w, top, areaH)
      break
    case 'field':
      drawField(ctx, nodes, w, top)
      break
    default:
      drawRowFlow(ctx, nodes, w, top + 60, 200, 96)
  }
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  bw: number,
  bh: number,
  r = 10
) {
  const radius = Math.min(r, bw / 2, bh / 2)
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + bw, y, x + bw, y + bh, radius)
  ctx.arcTo(x + bw, y + bh, x, y + bh, radius)
  ctx.arcTo(x, y + bh, x, y, radius)
  ctx.arcTo(x, y, x + bw, y, radius)
  ctx.closePath()
}

function box(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  bw: number,
  bh: number,
  label: string,
  fill = '#f7f9fc',
  stroke = '#1f3a5f',
  accent = '#2f6fed'
) {
  // เงาบาง ๆ ให้อ่านเป็นรูปวิชาการ ไม่ใช่กล่องเส้นดิบ
  ctx.save()
  ctx.fillStyle = 'rgba(15, 39, 68, 0.06)'
  roundRect(ctx, x + 3, y + 4, bw, bh, 10)
  ctx.fill()
  ctx.restore()

  ctx.fillStyle = fill
  ctx.strokeStyle = stroke
  ctx.lineWidth = 1.6
  roundRect(ctx, x, y, bw, bh, 10)
  ctx.fill()
  ctx.stroke()

  // แถบสีด้านบนกล่อง (งานวิจัย / thesis figure)
  ctx.fillStyle = accent
  ctx.fillRect(x + 1, y + 1, bw - 2, 6)

  ctx.fillStyle = '#132033'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  // ปรับขนาดฟอนต์ตามความยาวข้อความ
  const text = fitLabel(label, 48)
  const fontSize = text.length > 34 ? 13 : text.length > 24 ? 14 : 15
  ctx.font = `600 ${fontSize}px ${FONT}`
  wrapText(ctx, text, x + bw / 2, y + bh / 2 + 2, bw - 22, fontSize + 4, 4)
}

function arrow(ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number) {
  ctx.strokeStyle = '#35557a'
  ctx.fillStyle = '#35557a'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(x1, y1)
  ctx.lineTo(x2, y2)
  ctx.stroke()
  const angle = Math.atan2(y2 - y1, x2 - x1)
  ctx.beginPath()
  ctx.moveTo(x2, y2)
  ctx.lineTo(x2 - 10 * Math.cos(angle - 0.4), y2 - 10 * Math.sin(angle - 0.4))
  ctx.lineTo(x2 - 10 * Math.cos(angle + 0.4), y2 - 10 * Math.sin(angle + 0.4))
  ctx.closePath()
  ctx.fill()
}

function drawScope(ctx: CanvasRenderingContext2D, nodes: string[], w: number, top: number) {
  const items = nodes.slice(0, 5)
  const hubW = 300
  const hubH = 78
  const hubX = (w - hubW) / 2
  const hubY = top + 8
  box(ctx, hubX, hubY, hubW, hubH, 'ขอบเขตของโครงการวิจัย', '#eef4ff', '#1f3a5f', '#0f2744')

  const pad = 48
  const gap = 16
  const n = Math.max(items.length, 1)
  const bw = Math.min(188, (w - pad * 2 - gap * (n - 1)) / n)
  const bh = 100
  const total = n * bw + (n - 1) * gap
  const startX = (w - total) / 2
  const y = top + 170
  const accents = ['#2f6fed', '#0d9488', '#b45309', '#7c3aed', '#be123c']
  items.forEach((label, i) => {
    const x = startX + i * (bw + gap)
    box(ctx, x, y, bw, bh, label, '#ffffff', '#1f3a5f', accents[i % accents.length])
    arrow(ctx, hubX + hubW / 2, hubY + hubH + 2, x + bw / 2, y - 2)
  })
}

function drawRowFlow(
  ctx: CanvasRenderingContext2D,
  nodes: string[],
  w: number,
  y: number,
  bw: number,
  bh: number
) {
  const n = Math.min(nodes.length, 5)
  const gap = 28
  const useBw = Math.min(bw, (w - 80 - (n - 1) * gap) / n)
  const total = n * useBw + (n - 1) * gap
  let x = (w - total) / 2
  const accents = ['#2f6fed', '#0d9488', '#b45309', '#7c3aed', '#be123c']
  for (let i = 0; i < n; i += 1) {
    box(ctx, x, y, useBw, bh, nodes[i], '#ffffff', '#1f3a5f', accents[i % accents.length])
    if (i < n - 1) arrow(ctx, x + useBw + 2, y + bh / 2, x + useBw + gap - 2, y + bh / 2)
    x += useBw + gap
  }
}

function drawFlowVertical(
  ctx: CanvasRenderingContext2D,
  nodes: string[],
  w: number,
  top: number,
  areaH: number
) {
  const n = Math.min(nodes.length, 6)
  const bw = 360
  const gap = 22
  const bh = Math.min(72, (areaH - (n - 1) * gap) / n)
  const x = (w - bw) / 2
  let y = top
  const accents = ['#2f6fed', '#0d9488', '#b45309', '#7c3aed', '#be123c', '#334155']
  for (let i = 0; i < n; i += 1) {
    box(ctx, x, y, bw, bh, nodes[i], '#ffffff', '#1f3a5f', accents[i % accents.length])
    if (i < n - 1) arrow(ctx, w / 2, y + bh + 2, w / 2, y + bh + gap - 2)
    y += bh + gap
  }
}

function drawEr(ctx: CanvasRenderingContext2D, nodes: string[], w: number, top: number) {
  const ents = nodes.slice(0, 3)
  const rel = fitLabel(nodes[3] || 'ความสัมพันธ์', 24)
  const bw = 210
  const gap = 36
  const total = ents.length * bw + (ents.length - 1) * gap
  const startX = (w - total) / 2
  ents.forEach((n, i) => {
    const x = startX + i * (bw + gap)
    box(ctx, x, top + 30, bw, 90, n, '#ffffff', '#1f3a5f', '#2f6fed')
  })
  const cx = w / 2
  const cy = top + 240
  ctx.fillStyle = '#eef4ff'
  ctx.strokeStyle = '#1f3a5f'
  ctx.lineWidth = 1.6
  ctx.beginPath()
  ctx.moveTo(cx, cy - 44)
  ctx.lineTo(cx + 78, cy)
  ctx.lineTo(cx, cy + 44)
  ctx.lineTo(cx - 78, cy)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = '#132033'
  ctx.font = `600 14px ${FONT}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(rel, cx, cy)
  ents.forEach((_, i) => {
    const x = startX + i * (bw + gap) + bw / 2
    arrow(ctx, x, top + 120, cx + (i - (ents.length - 1) / 2) * 36, cy - 44)
  })
}

function drawCycle(
  ctx: CanvasRenderingContext2D,
  nodes: string[],
  cx: number,
  cy: number,
  r: number
) {
  const n = Math.min(nodes.length, 6)
  const accents = ['#2f6fed', '#0d9488', '#b45309', '#7c3aed', '#be123c', '#334155']
  ctx.strokeStyle = '#c5d0e0'
  ctx.lineWidth = 10
  ctx.beginPath()
  ctx.arc(cx, cy, r - 55, 0, Math.PI * 2)
  ctx.stroke()
  ctx.strokeStyle = '#2f6fed'
  ctx.lineWidth = 2.5
  ctx.setLineDash([8, 8])
  ctx.beginPath()
  ctx.arc(cx, cy, r - 55, 0, Math.PI * 2)
  ctx.stroke()
  ctx.setLineDash([])
  for (let i = 0; i < n; i += 1) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n
    const x = cx + Math.cos(a) * r - 78
    const y = cy + Math.sin(a) * r - 36
    box(ctx, x, y, 156, 72, nodes[i], '#ffffff', '#1f3a5f', accents[i % accents.length])
  }
}

function drawLayers(ctx: CanvasRenderingContext2D, nodes: string[], w: number, top: number) {
  const n = Math.min(nodes.length, 5)
  const bw = 560
  const x = (w - bw) / 2
  const accents = ['#0f2744', '#1f3a5f', '#2f6fed', '#0d9488', '#b45309']
  for (let i = 0; i < n; i += 1) {
    const shrink = i * 36
    box(
      ctx,
      x + shrink / 2,
      top + i * 78,
      bw - shrink,
      64,
      nodes[i],
      '#ffffff',
      '#1f3a5f',
      accents[i % accents.length]
    )
  }
}

function drawTimeline(ctx: CanvasRenderingContext2D, nodes: string[], w: number, y: number) {
  const n = Math.min(nodes.length, 6)
  const left = 90
  const right = w - 90
  ctx.strokeStyle = '#2f6fed'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(left, y)
  ctx.lineTo(right, y)
  ctx.stroke()
  for (let i = 0; i < n; i += 1) {
    const x = left + ((right - left) * i) / Math.max(n - 1, 1)
    ctx.fillStyle = '#ffffff'
    ctx.strokeStyle = '#2f6fed'
    ctx.lineWidth = 2.5
    ctx.beginPath()
    ctx.arc(x, y, 8, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
    box(ctx, x - 78, y + 28, 156, 72, nodes[i], '#ffffff', '#1f3a5f', '#2f6fed')
  }
}

function drawSystem(ctx: CanvasRenderingContext2D, nodes: string[], w: number, top: number) {
  const mid = nodes.slice(1, -1)
  box(ctx, 56, top + 140, 180, 88, nodes[0] || 'อินพุต', '#eef4ff', '#1f3a5f', '#2f6fed')
  box(
    ctx,
    w - 236,
    top + 140,
    180,
    88,
    nodes[nodes.length - 1] || 'เอาต์พุต',
    '#ecfdf5',
    '#1f3a5f',
    '#0d9488'
  )
  mid.forEach((n, i) => {
    const x = 300 + (i % 2) * 220
    const y = top + 50 + Math.floor(i / 2) * 130
    box(ctx, x, y, 190, 78, n)
  })
  arrow(ctx, 236, top + 184, 300, top + 184)
  arrow(ctx, w - 300, top + 184, w - 236, top + 184)
}

function drawClassroom(ctx: CanvasRenderingContext2D, nodes: string[], w: number, top: number) {
  box(ctx, w / 2 - 120, top + 20, 240, 78, nodes[0] || 'ผู้สอน', '#eef4ff', '#1f3a5f', '#0f2744')
  const rest = nodes.slice(1)
  rest.forEach((n, i) => {
    const cols = Math.min(rest.length, 3)
    const bw = 210
    const gap = 24
    const total = cols * bw + (cols - 1) * gap
    const row = Math.floor(i / cols)
    const col = i % cols
    const x = (w - total) / 2 + col * (bw + gap)
    box(ctx, x, top + 140 + row * 110, bw, 78, n, '#ffffff', '#1f3a5f', '#2f6fed')
    arrow(ctx, w / 2, top + 98, x + bw / 2, top + 140 + row * 110)
  })
}

function drawCircuit(ctx: CanvasRenderingContext2D, nodes: string[], w: number, top: number) {
  ctx.strokeStyle = '#c5d0e0'
  ctx.lineWidth = 1.5
  roundRect(ctx, 48, top + 16, w - 96, 240, 14)
  ctx.stroke()
  ctx.fillStyle = '#5b6472'
  ctx.font = `12px ${FONT}`
  ctx.textAlign = 'left'
  ctx.fillText('แผนผังระบบควบคุม / วงจรอย่างเป็นทางการ', 64, top + 40)
  drawRowFlow(ctx, nodes, w, top + 70, 160, 78)
}

function drawIso3d(ctx: CanvasRenderingContext2D, nodes: string[], w: number, top: number) {
  const cx = w / 2
  const cy = top + 200
  ctx.fillStyle = '#e8eef8'
  ctx.strokeStyle = '#1f3a5f'
  ctx.lineWidth = 1.6
  ctx.beginPath()
  ctx.moveTo(cx, cy - 100)
  ctx.lineTo(cx + 120, cy - 34)
  ctx.lineTo(cx + 120, cy + 78)
  ctx.lineTo(cx, cy + 144)
  ctx.lineTo(cx - 120, cy + 78)
  ctx.lineTo(cx - 120, cy - 34)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(cx, cy - 100)
  ctx.lineTo(cx, cy + 12)
  ctx.lineTo(cx + 120, cy + 78)
  ctx.moveTo(cx, cy + 12)
  ctx.lineTo(cx - 120, cy + 78)
  ctx.stroke()
  nodes.slice(0, 4).forEach((n, i) => {
    const right = i % 2 === 1
    const x = right ? w - 280 : 60
    const y = top + 24 + Math.floor(i / 2) * 100
    box(ctx, x, y, 210, 72, n, '#ffffff', '#1f3a5f', '#2f6fed')
  })
}

function drawOrg(ctx: CanvasRenderingContext2D, nodes: string[], w: number, top: number) {
  box(ctx, w / 2 - 120, top + 10, 240, 72, nodes[0] || 'ศูนย์กลาง', '#eef4ff', '#1f3a5f', '#0f2744')
  const rest = nodes.slice(1)
  rest.forEach((n, i) => {
    const bw = 190
    const gap = 20
    const total = rest.length * bw + (rest.length - 1) * gap
    const x = (w - total) / 2 + i * (bw + gap)
    box(ctx, x, top + 150, bw, 78, n)
    arrow(ctx, w / 2, top + 82, x + bw / 2, top + 150)
  })
}

function drawSwot(ctx: CanvasRenderingContext2D, nodes: string[], w: number, top: number) {
  const labels = nodes.length >= 4 ? nodes.slice(0, 4) : ['จุดแข็ง (S)', 'จุดอ่อน (W)', 'โอกาส (O)', 'อุปสรรค (T)']
  const bw = 300
  const bh = 130
  const accents = ['#2f6fed', '#b45309', '#0d9488', '#be123c']
  const positions = [
    [w / 2 - bw - 14, top + 24],
    [w / 2 + 14, top + 24],
    [w / 2 - bw - 14, top + 24 + bh + 18],
    [w / 2 + 14, top + 24 + bh + 18]
  ] as const
  labels.forEach((n, i) => {
    const [x, y] = positions[i]
    box(ctx, x, y, bw, bh, n, '#ffffff', '#1f3a5f', accents[i])
  })
}

function drawField(ctx: CanvasRenderingContext2D, nodes: string[], w: number, top: number) {
  ctx.strokeStyle = '#c5d0e0'
  ctx.lineWidth = 1.5
  roundRect(ctx, 70, top + 16, w - 140, 360, 14)
  ctx.stroke()
  ctx.fillStyle = '#f7f9fc'
  roundRect(ctx, 72, top + 18, w - 144, 356, 12)
  ctx.fill()
  const cols = 2
  nodes.slice(0, 4).forEach((n, i) => {
    const col = i % cols
    const row = Math.floor(i / cols)
    const bw = 300
    const x = (w - (bw * 2 + 40)) / 2 + col * (bw + 40)
    const y = top + 50 + row * 150
    box(ctx, x, y, bw, 100, n, '#ffffff', '#1f3a5f', '#2f6fed')
  })
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxW: number,
  lineH: number,
  maxLines = 4
) {
  const raw = String(text || '').replace(/\s+/g, ' ').trim()
  if (!raw) return

  // ตัดเป็นชิ้นที่ช่องว่าง / เครื่องหมายก่อน แล้วค่อยตัดทีละตัวอักษร (ภาษาไทย)
  const tokens = raw.split(/(\s+|\/|·|-)/).filter(Boolean)
  const lines: string[] = []
  let line = ''

  const pushLine = (next: string) => {
    if (line) lines.push(line)
    line = next
  }

  for (const token of tokens) {
    const candidate = line + token
    if (ctx.measureText(candidate).width <= maxW) {
      line = candidate
      continue
    }
    const breakLong = (value: string) => {
      let piece = ''
      for (const ch of [...value]) {
        const t = piece + ch
        if (ctx.measureText(t).width > maxW && piece) {
          lines.push(piece)
          piece = ch
        } else piece = t
      }
      return piece
    }
    if (!line) {
      line = breakLong(token)
    } else {
      pushLine(token.replace(/^\s+/, ''))
      if (ctx.measureText(line).width > maxW) {
        line = breakLong(line)
      }
    }
  }
  if (line) lines.push(line.trim())

  const visible = lines.slice(0, maxLines).map((l, i) => {
    if (i < maxLines - 1 || lines.length <= maxLines) return l.trim()
    // บรรทัดสุดท้ายถ้ายังมีข้อความเหลือ — ใส่ … ที่ขอบคำ
    const clipped = l.trim()
    if (lines.length <= maxLines) return clipped
    let out = clipped
    while (out.length > 1 && ctx.measureText(`${out}…`).width > maxW) {
      out = out.slice(0, -1)
    }
    return `${out}…`
  })

  const start = y - ((visible.length - 1) * lineH) / 2
  visible.forEach((l, i) => ctx.fillText(l, x, start + i * lineH))
}

const CHART_COLORS = ['#0b57d0', '#0d9488', '#b45309', '#7c3aed', '#be123c', '#334155']

/** วาดกราฟแท่ง/เส้น/วงกลมเป็น PNG data URL (ตัวหนังสือคม ไม่ใช้ AI Images) */
export function buildChartDataUrl(opts: {
  title?: string
  type: 'bar' | 'line' | 'pie'
  labels: string[]
  values: number[]
  projectTitle?: string
}): string {
  const canvas = document.createElement('canvas')
  canvas.width = 1100
  canvas.height = 680
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  const w = canvas.width
  const h = canvas.height
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, w, h)
  ctx.strokeStyle = '#d8dbe3'
  ctx.lineWidth = 1
  ctx.strokeRect(18, 18, w - 36, h - 36)

  ctx.fillStyle = '#0f2744'
  ctx.fillRect(18, 18, w - 36, 72)
  const title = fitLabel(opts.title || 'กราฟประกอบงานวิจัย', 58)
  const subtitle = fitLabel(opts.projectTitle || '', 70)
  ctx.fillStyle = '#ffffff'
  ctx.font = `bold 20px ${FONT}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(title, w / 2, 42, w - 80)
  if (subtitle) {
    ctx.font = `13px ${FONT}`
    ctx.fillStyle = '#d7e3f4'
    ctx.fillText(subtitle, w / 2, 66, w - 100)
  }

  const labels = (opts.labels || []).slice(0, 8)
  const values = (opts.values || []).slice(0, labels.length)
  if (labels.length < 1 || values.length < 1) {
    ctx.fillStyle = '#888888'
    ctx.font = '16px "Sarabun", sans-serif'
    ctx.fillText('ยังไม่มีข้อมูลกราฟ', w / 2, h / 2)
    return canvas.toDataURL('image/png')
  }

  const plotTop = 118
  const plotBottom = h - 56
  const plotLeft = 90
  const plotRight = w - 70
  const plotW = plotRight - plotLeft
  const plotH = plotBottom - plotTop
  const maxV = Math.max(...values, 1)

  if (opts.type === 'pie') {
    const cx = w / 2
    const cy = (plotTop + plotBottom) / 2
    const radius = Math.min(plotW, plotH) * 0.32
    const total = values.reduce((a, b) => a + b, 0) || 1
    let angle = -Math.PI / 2
    values.forEach((v, i) => {
      const slice = (v / total) * Math.PI * 2
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.arc(cx, cy, radius, angle, angle + slice)
      ctx.closePath()
      ctx.fillStyle = CHART_COLORS[i % CHART_COLORS.length]
      ctx.fill()
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = 2
      ctx.stroke()
      angle += slice
    })
    // legend
    labels.forEach((lb, i) => {
      const lx = 70
      const ly = plotTop + 10 + i * 28
      ctx.fillStyle = CHART_COLORS[i % CHART_COLORS.length]
      ctx.fillRect(lx, ly, 14, 14)
      ctx.fillStyle = '#222222'
      ctx.font = '13px "Sarabun", sans-serif'
      ctx.textAlign = 'left'
      ctx.textBaseline = 'middle'
      ctx.fillText(`${lb} (${values[i]})`, lx + 22, ly + 7, 280)
    })
    return canvas.toDataURL('image/png')
  }

  // axes
  ctx.strokeStyle = '#333333'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(plotLeft, plotTop)
  ctx.lineTo(plotLeft, plotBottom)
  ctx.lineTo(plotRight, plotBottom)
  ctx.stroke()

  if (opts.type === 'bar') {
    const gap = 16
    const barW = Math.min(70, (plotW - gap * (labels.length + 1)) / labels.length)
    const totalBars = labels.length * barW + (labels.length - 1) * gap
    let x = plotLeft + (plotW - totalBars) / 2
    labels.forEach((lb, i) => {
      const bh = (values[i] / maxV) * (plotH - 20)
      const y = plotBottom - bh
      ctx.fillStyle = CHART_COLORS[i % CHART_COLORS.length]
      ctx.fillRect(x, y, barW, bh)
      ctx.strokeStyle = '#111111'
      ctx.lineWidth = 1
      ctx.strokeRect(x, y, barW, bh)
      ctx.fillStyle = '#222222'
      ctx.font = '12px "Sarabun", sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(String(values[i]), x + barW / 2, y - 10)
      ctx.fillText(fitLabel(lb, 14), x + barW / 2, plotBottom + 18, barW + 24)
      x += barW + gap
    })
  } else {
    // line
    const step = plotW / Math.max(labels.length - 1, 1)
    const points = values.map((v, i) => ({
      x: plotLeft + i * step,
      y: plotBottom - (v / maxV) * (plotH - 20)
    }))
    ctx.strokeStyle = CHART_COLORS[0]
    ctx.lineWidth = 2.5
    ctx.beginPath()
    points.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p.x, p.y)
      else ctx.lineTo(p.x, p.y)
    })
    ctx.stroke()
    points.forEach((p, i) => {
      ctx.fillStyle = CHART_COLORS[0]
      ctx.beginPath()
      ctx.arc(p.x, p.y, 5, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#222222'
      ctx.font = '12px "Sarabun", sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(String(values[i]), p.x, p.y - 14)
      ctx.fillText(fitLabel(labels[i], 14), p.x, plotBottom + 18, step)
    })
  }

  return canvas.toDataURL('image/png')
}

/** สร้างแผนภาพจาก template + nodes โดยตรง (จาก suggestion research) */
export function buildDiagramFromSuggestion(opts: {
  projectTitle?: string
  label: string
  template: DiagramTemplate | string
  nodes: string[]
}): string {
  const template = (opts.template || 'flow') as DiagramTemplate
  const cleanNodes = (opts.nodes || [])
    .map((n) => fitLabel(String(n || '').trim(), 42))
    .filter(Boolean)
  return renderDiagram({
    title: fitLabel((opts.projectTitle || opts.label).trim(), 58),
    subtitle: fitLabel(opts.label, 70),
    template: _ALLOWED_TEMPLATES.has(template) ? template : 'flow',
    nodes: cleanNodes.length ? cleanNodes : ['อินพุต', 'กระบวนการ', 'ผลลัพธ์']
  })
}

const _ALLOWED_TEMPLATES = new Set<DiagramTemplate>([
  'scope', 'framework', 'flow', 'er', 'cycle', 'layers', 'timeline',
  'system', 'classroom', 'circuit', 'iso3d', 'network', 'org', 'swot',
  'pdca', 'lab', 'field', 'media'
])

