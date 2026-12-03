// การอ่าน/เขียนรูปแบบข้อความในแชท — เดิมโค้ดชุดนี้ถูกก็อปไว้ทั้งใน hook และ view
// ทำให้เคยหลุดไม่ตรงกันมาแล้ว จึงรวมมาไว้ที่เดียว

/** รูปแบบที่ backend บันทึกลงฐานข้อมูลจริง */
const FILE_UPLOAD_PREFIX = '[อัปโหลดไฟล์: '
/** รูปแบบเก่าที่เคยมีอิโมจินำหน้า เก็บไว้เพื่อให้อ่านประวัติแชทเดิมในฐานข้อมูลได้ */
const LEGACY_FILE_UPLOAD_PREFIX = '\u{1F4C4} [อัปโหลดไฟล์: '
const FILE_UPLOAD_SUFFIX = ']'

/** สร้างข้อความ "อัปโหลดไฟล์" ให้ตรงกับรูปแบบที่ backend ใช้ */
export function formatFileUploadMessage(filename: string): string {
  return `${FILE_UPLOAD_PREFIX}${filename}${FILE_UPLOAD_SUFFIX}`
}

/** คืนชื่อไฟล์ถ้าข้อความนี้คือข้อความอัปโหลดไฟล์ ไม่ใช่ก็คืน null */
export function getUploadedFilename(text: string): string | null {
  const prefix = text.startsWith(FILE_UPLOAD_PREFIX)
    ? FILE_UPLOAD_PREFIX
    : text.startsWith(LEGACY_FILE_UPLOAD_PREFIX)
      ? LEGACY_FILE_UPLOAD_PREFIX
      : null

  if (!prefix || !text.endsWith(FILE_UPLOAD_SUFFIX)) {
    return null
  }
  return text.substring(prefix.length, text.length - FILE_UPLOAD_SUFFIX.length).trim()
}

/**
 * บล็อกโค้ดที่เป็น "คำสั่งถึงระบบ" ไม่ใช่คำตอบที่คนอ่าน
 *
 * ฝั่ง backend ตัดทิ้งก่อนส่งกลับแล้ว ที่นี่ตัดซ้ำเพื่อประวัติแชทเก่าที่บันทึก JSON ไว้แล้ว
 * จะได้ไม่มี JSON โผล่ในห้องแชทอีกเลย
 */
// ตัดเฉพาะบล็อกระบบ/โค้ดดิบ — คง choices / sources / formtable / formfields ไว้ให้ parse
const SYSTEM_BLOCK_RE =
  /```(?:edit_docx|json|javascript|js|typescript|ts|python|py|html|xml|yaml|yml)\s*\n?[\s\S]*?```/gi

/** อาร์เรย์สตริงจาก JSON — ใช้เป็นปุ่มคำถามแนะนำ */
function asChoiceList(parsed: unknown): string[] | null {
  if (!Array.isArray(parsed) || !parsed.length) return null
  if (!parsed.every((item) => typeof item === 'string' || typeof item === 'number')) return null
  const choices = parsed.map((item) => String(item).trim()).filter(Boolean)
  return choices.length ? choices : null
}

/** แกะอาร์เรย์ตัวเลือกจากเนื้อ fence — ทน JSON ตัดกลาง / ว่าง / ใส่คอมมาท้าย */
function parseChoicePayload(payload: string): string[] | null {
  let body = String(payload || '').trim()
  if (!body) return null

  // ตัดคอมเมนต์ / บรรทัดนำที่ไม่ใช่ JSON
  body = body.replace(/^[\s\S]*?(\[[\s\S]*)$/m, '$1').trim()
  if (!body.startsWith('[')) {
    // ไม่มีวงเล็บ — ดึงเฉพาะสตริงในเครื่องหมายคำพูด
    const quoted = [...body.matchAll(/"((?:\\.|[^"\\])*)"/g)].map((m) => {
      try {
        return JSON.parse(`"${m[1]}"`) as string
      } catch {
        return m[1]
      }
    }).filter(Boolean)
    return quoted.length ? quoted : null
  }

  const attempts = [body]
  // ปิดอาร์เรย์ที่ตัดค้าง + ตัดคอมมาท้ายก่อน ]
  if (!/\]\s*$/.test(body)) {
    attempts.push(body.replace(/,\s*$/, '') + ']')
  }
  attempts.push(body.replace(/,\s*\]\s*$/, ']'))

  for (const attempt of attempts) {
    try {
      const list = asChoiceList(JSON.parse(attempt))
      if (list) return list
    } catch {
      // ลองตัวถัดไป
    }
  }

  // กู้จากสตริงในเครื่องหมายคำพูดแม้ JSON พัง
  const quoted = [...body.matchAll(/"((?:\\.|[^"\\])*)"/g)].map((m) => {
    try {
      return JSON.parse(`"${m[1]}"`) as string
    } catch {
      return m[1]
    }
  }).filter(Boolean)
  return quoted.length ? quoted : null
}

/** เอาบล็อกคำสั่งของระบบ / JSON ดิบ ที่ไม่ใช่คำตอบคนอ่าน ออกจากแชท */
export function stripSystemBlocks(text: string): string {
  let raw = text || ''
  // เก็บ ```json ที่เป็น sources/choices ไว้ก่อนตัด json ทิ้ง
  raw = raw.replace(/```json\s*([\s\S]*?)```/gi, (_full, body: string) => {
    const trimmed = String(body || '').trim()
    try {
      const parsed = JSON.parse(trimmed)
      if (Array.isArray(parsed) && parsed.length) {
        if (parsed.every((item) => typeof item === 'string')) {
          return `\`\`\`choices\n${trimmed}\n\`\`\``
        }
        if (
          parsed.some(
            (row) =>
              row &&
              typeof row === 'object' &&
              'n' in row &&
              ('file' in row || 'label' in row || 'url' in row || 'note' in row)
          )
        ) {
          return `\`\`\`sources\n${trimmed}\n\`\`\``
        }
      }
    } catch {
      // ไม่ใช่ JSON ใช้ได้ — ตัดทิ้งด้านล่าง
    }
    return ''
  })
  raw = raw.replace(SYSTEM_BLOCK_RE, '')
  // fence ไม่ระบุภาษา แต่ข้างในเป็นออบเจ็กต์ระบบ (ไม่ตัดอาร์เรย์คำถามแนะนำ)
  raw = raw.replace(/```\s*\n?\s*\{[\s\S]*?```/g, '')
  // JSON ก้อนเปล่าที่หลุดมาโดยไม่มี fence (เช่น {"replacements":...})
  raw = raw.replace(/^\s*\{\s*"(?:replacements|columns|values|search|id|field_id)"[\s\S]*?\}\s*$/gm, '')
  raw = raw.replace(/^\s*\{[^{}\n]*"(?:search|replace)"[^{}\n]*\}\s*,?\s*$/gm, '')
  return raw.replace(/\n{3,}/g, '\n\n').trim()
}

/** แหล่งอ้างอิงที่ AI แนบมา — ไฟล์ในโปรเจกต์หรือลิงก์ภายนอก */
export type MessageSource = {
  n: number
  label: string
  file: string | null
  url: string | null
  note: string | null
}

/**
 * URL จริงที่เปิดได้ — ตัดของปลอมที่ AI ลอกจากตัวอย่าง เช่น https://... /
 */
export function isRealHttpUrl(value: string | null | undefined): boolean {
  const raw = String(value || '').trim()
  if (!/^https?:\/\/.+/i.test(raw)) return false
  if (/https?:\/\/\.\.\.\/?/i.test(raw)) return false
  if (/^https?:\/\/(?:example\.com|localhost)(?:\/|$)/i.test(raw)) return false
  // โดเมนต้องมีจุดจริง (doi.org / researchgate.net) ไม่ใช่แค่ https://...
  try {
    const host = new URL(raw).hostname
    return Boolean(host) && host.includes('.') && !/^\.+$/.test(host)
  } catch {
    return false
  }
}

/** ข้อความสั้นสำหรับโชว์ลิงก์ภายนอก */
export function shortExternalLinkLabel(url: string): string {
  try {
    const host = new URL(url).hostname.replace(/^www\./i, '')
    return host || 'ลิงก์ภายนอก'
  } catch {
    return 'ลิงก์ภายนอก'
  }
}

/** ตัดลิงก์ปลอม https://... ที่ AI ลอกจากตัวอย่างออกจากข้อความแชท */
export function scrubPlaceholderUrls(text: string): string {
  return String(text || '')
    .replace(/Available:\s*https?:\/\/\.\.\.\/?/gi, 'Available: (ยังไม่มีลิงก์จริง)')
    .replace(/https?:\/\/\.\.\.\/?/gi, '')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function normalizeSourceRows(parsed: unknown): MessageSource[] {
  if (!Array.isArray(parsed)) return []
  const rows: MessageSource[] = []
  parsed.forEach((row, index) => {
    if (!row || typeof row !== 'object') return
    const n = Number((row as { n?: unknown }).n)
    const label = String((row as { label?: unknown }).label || '').trim()
    const file = String((row as { file?: unknown }).file || '').trim() || null
    const rawUrl = String((row as { url?: unknown }).url || '').trim()
    const url = isRealHttpUrl(rawUrl) ? rawUrl : null
    const note = String((row as { note?: unknown }).note || '').trim() || null
    if (!label && !file && !url) return
    rows.push({
      n: Number.isFinite(n) && n > 0 ? n : index + 1,
      label: label || file || url || `แหล่งที่ ${index + 1}`,
      file,
      url,
      note
    })
  })
  // คงทุกรายการตาม n — ถ้าซ้ำ n แต่คนละไฟล์/โน้ต ให้เก็บทั้งคู่
  return rows
}

/** แกะอาร์เรย์แหล่งอ้างอิงจากเนื้อ fence — ทน JSON ตัดกลาง / คอมมาท้าย / null */
function parseSourcesPayload(payload: string): MessageSource[] {
  let body = String(payload || '').trim()
  if (!body) return []
  // ตัดคำนำหน้า / โค้ดปน
  body = body.replace(/^[\s\S]*?(\[[\s\S]*)$/m, '$1').trim()
  body = body
    .replace(/,\s*([\]}])/g, '$1')
    .replace(/\bNone\b/g, 'null')
    .replace(/\bTrue\b/g, 'true')
    .replace(/\bFalse\b/g, 'false')
  const attempts = [body]
  if (body.startsWith('[') && !/\]\s*$/.test(body)) {
    attempts.push(body.replace(/,\s*$/, '') + ']')
  }
  attempts.push(body.replace(/,\s*\]\s*$/, ']'))
  for (const attempt of attempts) {
    try {
      const rows = normalizeSourceRows(JSON.parse(attempt))
      if (rows.length) return rows
    } catch {
      // ลองตัวถัดไป
    }
  }
  // กู้แบบหลวม: ดึง object ทีละก้อนที่มี "n"
  const loose: unknown[] = []
  const objRe = /\{[^{}]*"n"\s*:\s*\d+[^{}]*\}/g
  let m: RegExpExecArray | null
  while ((m = objRe.exec(body)) !== null) {
    try {
      loose.push(JSON.parse(m[0].replace(/,\s*([\]}])/g, '$1').replace(/\bNone\b/g, 'null')))
    } catch {
      // ignore
    }
  }
  return normalizeSourceRows(loose)
}

function looksLikeSourceRows(rows: MessageSource[]): boolean {
  return rows.some((row) => row.file || row.url || (row.n > 0 && row.label))
}

/** สร้างรายการอ้างอิงจากเครื่องหมาย [1] ในข้อความ เมื่อบล็อก sources หาย */
function synthesizeSourcesFromCitations(text: string): MessageSource[] {
  const nums = new Set<number>()
  const re = /[\[［]\s*(\d{1,2})(?:\s*[,，]\s*\d{1,2})*\s*[\]］]/g
  let match: RegExpExecArray | null
  while ((match = re.exec(text || '')) !== null) {
    const chunk = match[0]
    for (const part of chunk.match(/\d{1,2}/g) || []) {
      const n = Number(part)
      if (n > 0 && n < 50) nums.add(n)
    }
  }
  if (!nums.size) return []
  // ดึงชื่อไฟล์ .docx/.pdf ที่เอ่ยในข้อความ เป็นตัวเลือก
  const files = [...(text || '').matchAll(/([\w\-./()]+\.(?:docx|pdf|doc))/gi)].map((row) => row[1])
  const uniqueFiles = [...new Set(files.map((name) => name.replace(/^.*[/\\]/, '')))]
  return [...nums]
    .sort((a, b) => a - b)
    .map((n, index) => ({
      n,
      label: `แหล่งอ้างอิง [${n}]`,
      file: uniqueFiles[index] || uniqueFiles[0] || null,
      url: null,
      note: null
    }))
}

/** แยกบล็อก ```sources (หรือ JSON อ้างอิงดิบ) ออกจากคำตอบ — ให้โชว์เป็นลิงก์อ้างอิงกดได้ */
export function parseMessageSources(text: string): {
  cleanedText: string
  sources: MessageSource[]
} {
  let raw = text || ''
  let sources: MessageSource[] = []

  // รองรับ sources / source / citations
  const fenced = raw.match(/```(?:sources?|citations?)\s*([\s\S]*?)```/i)
  if (fenced) {
    sources = parseSourcesPayload(fenced[1])
    if (sources.length) raw = raw.replace(fenced[0], '')
  }

  // AI บางครั้งห่อแหล่งอ้างอิงด้วย ```json
  if (!sources.length) {
    const jsonFenceRe = /```json\s*([\s\S]*?)```/gi
    let jsonMatch: RegExpExecArray | null
    while ((jsonMatch = jsonFenceRe.exec(raw)) !== null) {
      const rows = parseSourcesPayload(jsonMatch[1])
      if (looksLikeSourceRows(rows)) {
        sources = rows
        raw = raw.replace(jsonMatch[0], '')
        break
      }
    }
  }

  // fence ไม่ระบุภาษา แต่ข้างในเป็นอาร์เรย์อ้างอิง
  if (!sources.length) {
    const bareFence = raw.match(/```\s*(\[\s*\{[\s\S]*?"n"\s*:\s*\d+[\s\S]*?\})\s*```/i)
    if (bareFence) {
      const rows = parseSourcesPayload(bareFence[1])
      if (looksLikeSourceRows(rows)) {
        sources = rows
        raw = raw.replace(bareFence[0], '')
      }
    }
  }

  // AI บางครั้งวาง JSON อ้างอิงเปล่า ๆ โดยไม่มี fence
  if (!sources.length) {
    const bare = raw.match(/\[\s*\{\s*"n"\s*:\s*\d+[\s\S]*?\}\s*\]/)
    if (bare) {
      sources = parseSourcesPayload(bare[0])
      if (sources.length) raw = raw.replace(bare[0], '')
    }
  }

  // ยังไม่มีบล็อก แต่มี [1][2] แบบอ้างอิง — สร้างรายการให้อย่างน้อยโชว์ได้
  if (!sources.length && /[\[［]\s*\d{1,2}\s*[\]］]/.test(raw)) {
    sources = synthesizeSourcesFromCitations(raw)
  }

  return {
    cleanedText: raw.replace(/\n{3,}/g, '\n\n').trim(),
    sources
  }
}

/** อักษรจีน/ญี่ปุ่น/เกาหลี — ชื่อโครงการอังกฤษต้องไม่มี */
const CJK_RE = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uac00-\ud7af]/

export function containsCjk(text: string): boolean {
  return CJK_RE.test(String(text || ''))
}

/** ตัดอักษรจีนออก เหลือไทย/อังกฤษ/ตัวเลข/เครื่องหมาย */
export function stripCjk(text: string): string {
  return String(text || '')
    .replace(CJK_RE, '')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\s+([,.;:!?])/g, '$1')
    .trim()
}

/** ตัด fence ระบบที่เหลือหลัง parse choices/sources — ห้ามโชว์ JSON ดิบในแชท */
function stripDisplayFences(text: string): string {
  return (text || '')
    .replace(/```(?:formfields|formtable|choices|sources|edit_docx|json)\s*[\s\S]*?```/gi, '')
    .replace(/```\s*\n?\s*[\{\[][\s\S]*?```/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

/**
 * แยกปุ่มคำถามแนะนำจากคำตอบ AI
 * รองรับ ```choices / ```json (อาร์เรย์สตริง) / JSON อาร์เรย์เปล่า ๆ ท้ายข้อความ
 */
export function parseMessageChoices(text: string): { cleanedText: string; choices: string[] | null } {
  // ตัด sources ออกก่อน — โชว์แยกเป็นลิงก์อ้างอิง ไม่ให้โผล่เป็นโค้ดดิบ
  let raw = parseMessageSources(text).cleanedText
  let choices: string[] | null = null

  // ไม่บังคับขึ้นบรรทัดใหม่ก่อนปิด fence — AI ชอบปิด ``` ติดท้ายบรรทัด
  const choicesFence = raw.match(/```choices\s*([\s\S]*?)```/i)
  if (choicesFence) {
    choices = parseChoicePayload(choicesFence[1])
    if (choices) raw = raw.replace(choicesFence[0], '')
    else if (!String(choicesFence[1] || '').trim()) {
      // fence ว่าง — ตัดทิ้งเงียบ ๆ ไม่ error
      raw = raw.replace(choicesFence[0], '')
    }
  }

  // AI บางครั้งห่อคำถามแนะนำด้วย ```json แทน ```choices
  if (!choices) {
    const jsonFence = raw.match(/```json\s*([\s\S]*?)```/i)
    if (jsonFence) {
      choices = parseChoicePayload(jsonFence[1])
      if (choices) raw = raw.replace(jsonFence[0], '')
    }
  }

  // อาร์เรย์สตริงเปล่า ๆ ท้ายคำตอบ (ไม่มี fence)
  if (!choices) {
    const bare = raw.match(/\[\s*"[\s\S]*?"\s*(?:,\s*"[\s\S]*?"\s*)*\]\s*$/)
    if (bare) {
      choices = parseChoicePayload(bare[0])
      if (choices) raw = raw.replace(bare[0], '')
    }
  }

  const cleanedText = stripDisplayFences(stripSystemBlocks(raw))
  return { cleanedText, choices }
}

/**
 * ตอนล็อกหัวข้ออยู่ ตัดปุ่มที่ชวนข้ามข้ออัตโนมัติ
 *
 * เหลือ "ขอกรอกส่วน ..." ไว้ — เป็นปุ่มเลือกหัวข้อที่ผู้ใช้กดเอง
 * ถ้าตัดทิ้ง พอคลิกช่องบนกระดาษแล้ว formScope ถูกตั้ง ปุ่มเริ่มสัมภาษณ์จะหาย
 * กดแล้ว AI ไม่ถามต่อ
 */
export function filterFormFillChoices(choices: string[]): string[] {
  const filtered = choices.filter((choice) => {
    const text = String(choice || '').trim()
    if (!text) return false
    // ตัดอักษรจีนทั้งก้อน — ชื่อโครงการ/คำสำคัญต้องไทย+อังกฤษเท่านั้น
    if (containsCjk(text)) return false
    // อนุญาต "ไปข้อถัดไป" / "ยืนยัน…" ให้กดเดินต่อได้ — ตัดแค่ข้าม/เลขข้อลอย ๆ
    if (/^(ข้าม(ข้อ)?|next)(\s|$)/i.test(text)) return false
    if (/^(ต่อ|ต่อไป|ถัดไป)(\s|$)/i.test(text) && !/ข้อ/.test(text)) return false
    if (/^ข้อ\s*\d{1,2}\.?$/.test(text)) return false
    // ตัดเมนูความยาวหน้าทิ้ง — เคยวนถามครึ่งหน้า/1/1-2/1-3 จนแชทพัง
    if (/^(ครึ่งหน้า|1\s*หน้า|1\s*[-–—]\s*2\s*หน้า|1\s*[-–—]\s*3\s*หน้า|1-2\s*หน้า|1-3\s*หน้า)$/i.test(text)) {
      return false
    }
    // ตัดก้อนวัตถุประสงค์ทั้งชุดใน choices — เคยโชว์ซ้ำกับเนื้อความ
    if (/1\.1\s+/.test(text) && /1\.2\s+/.test(text)) return false
    if (/^1\.\d+\s+เพื่อ/.test(text) && text.length > 80) return false
    return true
  })
  // เก็บปุ่มยืนยัน/ไปต่อไว้เสมอ แม้มีตัวเลือกเนื้อหาครบ 3 แล้ว
  const nav = filtered.filter((c) => /^ยืนยัน/.test(c) || /^(ไปข้อถัดไป|ปรับใหม่อีกแบบ|ปรับใหม่)/.test(c))
  const content = filtered.filter((c) => !nav.includes(c))
  const merged = [...content.slice(0, 3), ...nav]
  // ไม่เกิน 5 ปุ่ม — เนื้อหา 3 + เมนูเดินต่อ
  return merged.filter((c, i, arr) => arr.indexOf(c) === i).slice(0, 5)
}

/**
 * แกะซอง "ชื่อช่อง: … ค่า: …" เหลือแต่เนื้อหาหลัง ค่า:
 *
 * AI ชอบห่อคำตอบแบบนี้แล้วระบบเคยยัดทั้งซองลงฟอร์ม
 * เช่น "ชื่อช่อง: ความสำคัญ… ค่า: การพัฒนา…" → ต้องเหลือแค่ "การพัฒนา…"
 */
export function peelFieldEnvelope(text: string): string {
  let raw = (text || '').replace(/\r\n/g, '\n').trim()
  if (!raw || isImageFormValue(raw)) return raw

  // หลายชุดในข้อความเดียว — ถ้ามีชุดเดียวเอาค่านั้น ถ้าหลายชุดคืนดิบให้ตัวแยกช่องจัดการ
  const marker =
    /(?:^|\n)\s*(?:\d+[.)]\s*)?ชื่อช่อง\s*[:：]\s*[^:：\n]+?\s*(?:\n\s*)?(?:\d+[.)]\s*)?ค่า\s*[:：]\s*/gi
  const matches = [...raw.matchAll(marker)]
  if (matches.length >= 1) {
    const parts: string[] = []
    for (let i = 0; i < matches.length; i += 1) {
      const match = matches[i]
      const start = (match.index || 0) + match[0].length
      const end = i + 1 < matches.length ? (matches[i + 1].index || raw.length) : raw.length
      const part = raw
        .slice(start, end)
        .replace(/\n\s*```[\s\S]*$/m, '')
        .replace(/\s*(?:ยืนยันค่านี้|ปรับใหม่อีกแบบ|ไปข้อถัดไป).*$/im, '')
        .trim()
      if (part) parts.push(part)
    }
    if (parts.length === 1) return parts[0]
    if (parts.length > 1) return parts.join('\n\n')
  }

  // ซองในบรรทัดเดียวโดยไม่มีคำว่าชื่อช่องซ้ำ: "ค่า: เนื้อหา…"
  if (/ชื่อช่อง\s*[:：]/.test(raw) && /ค่า\s*[:：]/.test(raw)) {
    const after = raw.split(/ค่า\s*[:：]\s*/i).slice(1).join('ค่า: ').trim()
    if (after) return after
  }

  // ตัดคำนำ "ชื่อช่อง: ป้าย" ที่โผล่ต้นค่าโดยไม่มี ค่า:
  raw = raw.replace(/^(?:\d+[.)]\s*)?ชื่อช่อง\s*[:：]\s*[^\n]{1,80}\s*(?:\n+|$)/i, '').trim()
  return raw
}

/**
 * ตัดเครื่องหมายอ้างอิง [1] [2] และบล็อก sources ออก — อ้างอิงโชว์ในแชทอย่างเดียว ห้ามลงเอกสาร
 */
export function stripChatCitations(text: string): string {
  let raw = String(text || '')
  raw = raw.replace(/```sources\s*\n[\s\S]*?```/gi, '')
  // ตัด [1] [2] [1,2] [1][2] ท้ายประโยค/ข้อ — เหลือเนื้อหาเปล่า
  raw = raw.replace(/\s*[\[［]\s*\d+(?:\s*[,，]\s*\d+)*\s*[\]］]/g, '')
  raw = raw.replace(/[ \t]{2,}/g, ' ')
  raw = raw.replace(/[ \t]+\n/g, '\n')
  return raw.replace(/\n{3,}/g, '\n\n').trim()
}

/**
 * ตัดคำคุยของ AI / คำสั่งระบบ / ป้าย choices ออกจากข้อความก่อนลงฟอร์ม
 *
 * เคยมี "ผมใส่ให้แล้วครับ" "ยืนยันค่านี้ได้เลย" หรือคำว่า AI หลุดไปนั่งในช่องเอกสาร
 */
export function sanitizeFormContent(text: string): string {
  let raw = peelFieldEnvelope(text || '')
  raw = raw.replace(/\r\n/g, '\n').trim()
  if (!raw) return ''
  if (isImageFormValue(raw)) return raw

  // ตัดบล็อกระบบที่หลุดมา + อ้างอิงแชท (sources / [n])
  raw = raw
    .replace(/```(?:choices|formfields|formtable|edit_docx|sources)[\s\S]*?```/gi, '')
    .replace(/```[\s\S]*?```/g, '')
    .trim()
  raw = stripChatCitations(raw)

  const dropLine = (line: string) => {
    const t = line.replace(/\s+/g, ' ').trim()
    // เก็บบรรทัดว่างไว้ — ใช้คั่นย่อหน้าบนฟอร์ม ห้ามยุบเนื้อหายาวเป็นก้อนเดียว
    if (!t) return false
    if (/^(ยืนยันค่านี้|ปรับใหม่อีกแบบ|ปรับใหม่|ไปข้อถัดไป|ข้อถัดไป|สร้างแผนภาพ|เขียนเป็นข้อความ|วาด\/?อัปโหลดรูป|ใส่ข้อมูลลงตาราง|ปรับโครงตาราง|ใส่ตารางนี้ลงเอกสาร|ยืนยันตามนี้)$/i.test(t)) {
      return true
    }
    // รายการเมนูตัวเลือกแชทที่ AI ยัดลงเอกสาร (1. เขียนเป็นข้อความ …)
    if (/^\d+[.)]\s*(เขียนเป็นข้อความ|สร้างแผนภาพ|สร้างรูป|วาด\/?อัปโหลดรูป|ยืนยันค่านี้|ปรับใหม่อีกแบบ|ไปข้อถัดไป)\s*$/i.test(t)) {
      return true
    }
    if (/^(choices|formfields|formtable)\b/i.test(t)) return true
    if (/^[-•*]\s*(ยืนยัน|ปรับใหม่|ไปข้อ|สร้างแผน|เขียนเป็น|วาด|ใส่ข้อมูล|ใส่ตาราง)/i.test(t)) return true
    // บรรทัดซองระบบ — ห้ามลงฟอร์ม
    if (/^(?:\d+[.)]\s*)?ชื่อช่อง\s*[:：]/i.test(t)) return true
    if (/^(?:\d+[.)]\s*)?ค่า\s*[:：]\s*$/i.test(t)) return true
    // ประโยคถาม / ชวนคุยในแชท — ห้ามลงเอกสาร
    if (/[?？]/.test(t) && t.length < 220) return true
    if (/(ไหม|หรือไม่|อะไร|อย่างไร|แค่ไหน|กี่หน้า)(คะ|ครับ|ค่ะ)?\s*$/.test(t) && t.length < 220) {
      return true
    }
    if (/^(คุณ|ท่าน|ช่วย|กรุณา|โปรด|ขอ(?:ทราบ|ถาม)|ต้องการ(?:ให้|ยืนยัน)|อยากให้)/.test(t) && t.length < 200) {
      return true
    }
    if (/ยืนยัน(?:ข้อมูล|ค่า)?(?:นี้)?(?:ไหม|หรือไม่)?/.test(t) && t.length < 160) return true
    // ประโยคคุยแชทล้วน ๆ
    if (/^(ผม|ฉัน|ดิฉัน|ข้าพเจ้า)?\s*(ได้)?\s*(ใส่|กรอก|จัดทำ|เขียน|สรุป|เสนอ|เตรียม).{0,40}(ให้แล้ว|เรียบร้อย|ดังนี้|ตามนี้)/i.test(t) && t.length < 120) {
      return true
    }
    if (/^(ได้เลย|ครับผม|ค่ะ|คะ)\s*[,:]?\s*(ผม|ฉัน)?\s*(ขอ)?\s*(เสนอ|แนะนำ|ช่วย)/i.test(t) && t.length < 140) {
      return true
    }
    if (/^(จากข้อมูล|จากชื่อโครงการ|จากที่กรอก|ตาม(?:ที่|ข้อมูล)).{0,50}(ดังนี้|ตามนี้|เสนอ|แนะนำ)/i.test(t) && t.length < 160) {
      return true
    }
    if (/^(ดังนี้|ตามนี้|นี่คือ|ต่อไปนี้คือ|สามารถเลือก|หากต้องการปรับ|ถ้าต้องการแก้|เลือกแนวทาง|แนวทางที่เสนอ).{0,50}$/i.test(t)) {
      return true
    }
    if (/^(คุณต้องการ|ต้องการให้|อยากให้ผม|ให้ผมช่วย|ช่วยเลือก|โปรดเลือก|กรุณาเลือก)/i.test(t) && t.length < 120) {
      return true
    }
    if (/เลือกความยาว|ก่อนเขียน|ยาวกี่หน้า|กี่หน้า(?:คะ|ครับ|ค่ะ)?/.test(t) && t.length < 160) {
      return true
    }
    if (/^(ครึ่งหน้า|1\s*หน้า|1\s*[-–—]\s*2\s*หน้า|1\s*[-–—]\s*3\s*หน้า|1-2\s*หน้า|1-3\s*หน้า)$/i.test(t)) {
      return true
    }
    if (/^(ครับ|ค่ะ|คะ|จ้า)\s*$/i.test(t)) return true
    if (/\b(ChatGPT|OpenAI|Claude|Gemini)\b/i.test(t) && t.length < 160) return true
    if (/\bAI\b/.test(t) && /ตอบ|ช่วย|สร้าง|เขียนให้|ใส่ให้/.test(t) && t.length < 160) return true
    if (/^ขอกรอกส่วน\s*"/.test(t)) return true
    if (/ห้ามใส่ค่าลงช่อง|formfields|ใช้ชื่อช่องเป๊ะ|ท้ายคำตอบแนบ/.test(t)) return true
    return false
  }

  const kept = raw
    .split('\n')
    .map((line) => line.trimEnd())
    .filter((line) => !dropLine(line))

  let out = kept.join('\n').replace(/\n{3,}/g, '\n\n').trim()

  // ตัดประโยคเปิดท้ายที่ติดอยู่ในบรรทัดเดียวกับเนื้อหา
  out = out
    .replace(/^(?:\d+[.)]\s*)?(?:ชื่อช่อง\s*[:：]\s*.+?\s*)?(?:ค่า\s*[:：]\s*)/i, '')
    .replace(/^(ผม|ฉัน|ดิฉัน)?\s*(ได้)?\s*(ใส่|กรอก|จัดทำ|เขียน|ขอเสนอ|เสนอ).{0,80}(ดังนี้|ตามนี้)\s*[:：]?\s*/i, '')
    .replace(/^(จาก(?:ข้อมูล|ชื่อโครงการ|ที่กรอก).{0,60}[:：]\s*)/i, '')
    .replace(/\s*(ยืนยันค่านี้|ปรับใหม่อีกแบบ|ไปข้อถัดไป)\s*$/i, '')
    // ตัดประโยคชวนยืนยันท้ายคำตอบ — เคยทำให้เนื้อหายาวถูกมองเป็นคำถามแล้วไม่ลงฟอร์ม
    .replace(
      /\n?\s*(?:คุณ)?(?:ต้องการ)?(?:ให้)?(?:ผม)?ยืนยัน(?:ข้อมูล|ค่า)?(?:นี้)?(?:ไหม|หรือไม่)?(?:ครับ|ค่ะ|คะ)?\s*[?？]?\s*$/i,
      ''
    )
    .replace(/\s*(ครับ|ค่ะ|คะ)\s*$/g, (m, _p, _offset, whole) => {
      // ตัดครับ/ค่ะ ท้ายประโยคคุยสั้นเท่านั้น ไม่ตัดท้ายย่อหน้าวิชาการยาว
      return String(whole).length < 100 ? '' : m
    })
    .trim()

  // ถ้ายังเหลือซองชื่อช่อง/ค่า อยู่ต้นข้อความ — แกะซ้ำอีกครั้ง
  if (/ชื่อช่อง\s*[:：]/.test(out) && /ค่า\s*[:：]/.test(out)) {
    out = peelFieldEnvelope(out)
  }

  return out
}

/** ข้อความทั้งก้อนเป็นคำคุย AI / ปุ่มแชท / ซองระบบ — ห้ามลงฟอร์ม */
export function isChatFillerText(value: string): boolean {
  const peeled = peelFieldEnvelope(value || '')
  const raw = sanitizeFormContent(peeled).replace(/\s+/g, ' ').trim()
  if (!raw) return true
  // ยังเหลือซองชื่อช่อง/ค่า = ยังไม่ได้แกะเนื้อหา
  if (/ชื่อช่อง\s*[:：]/.test(raw) && /ค่า\s*[:：]/.test(raw)) return true
  if (/^(?:ชื่อช่อง|ค่า)\s*[:：]/i.test(raw)) return true
  if (/^(ยืนยันค่านี้|ปรับใหม่อีกแบบ|ไปข้อถัดไป|ข้อถัดไป|ใส่ข้อมูลลงตาราง|ใส่ตารางนี้ลงเอกสาร)$/i.test(raw)) {
    return true
  }
  if (raw.length < 80 && /ใส่ให้แล้ว|กรอกให้แล้ว|เรียบร้อยแล้ว|ตามนี้ครับ|ดังนี้ค่ะ/.test(raw)) return true
  if (raw.length < 120 && /^(ผม|ฉัน|ดิฉัน).{0,40}(เสนอ|แนะนำ|ช่วย|จัดให้)/.test(raw)) return true
  if (raw.length < 120 && /เลือกแนวทาง|แนวทางที่|สามารถเลือกได้|หากต้องการปรับ/.test(raw)) return true
  if (raw.length < 100 && /\bAI\b/.test(raw) && /ช่วย|ตอบ|เขียน|สร้าง/.test(raw)) return true
  if (raw.length < 40 && /^(ครับ|ค่ะ|คะ|ได้เลย|โอเค|ok|okay)\b/i.test(raw)) return true
  // เมนูวิธีกรอก (ข้อความ/แผนภาพ/วาด) — ห้ามลงเอกสาร
  if (
    /เขียนเป็นข้อความ/.test(raw) &&
    /สร้างแผนภาพ|สร้างรูป/.test(raw) &&
    /วาด|อัปโหลดรูป/.test(raw) &&
    raw.length < 500
  ) {
    return true
  }
  return false
}

/**
 * ค่าที่ยังไม่ใช่คำตอบจริง — ห้ามลงเอกสาร
 *
 * AI มักยัด "(โปรดระบุ)" / "กรุณาระบุ" ลงช่องแทนการถามในแชท
 * ค่าพวกนี้ต้องถูกถามเป็น choices ไม่ใช่เขียนลงฟอร์ม
 */
export function isIncompleteFormValue(value: string): boolean {
  const raw = (value || '')
    .replace(/[.．…_\-–—]{3,}/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (!raw) return true
  if (/^(ค่า|ค่าที่จะกรอก|value|values?|example|sample|n\/?a|null|undefined|\.\.\.|…|—|-|TBD|TODO)$/i.test(raw)) {
    return true
  }
  // ทั้งข้อความเป็นคำสั่งให้ระบุ หรือมีแต่เครื่องหมายวงเล็บโปรดระบุ
  if (/^\(?\s*(โปรด|กรุณา)?\s*ระบุ[^ก-๙a-zA-Z0-9]{0,12}\)?$/i.test(raw)) return true
  if (/^\(?\s*(please\s+)?specify\s*\)?$/i.test(raw)) return true
  if (/^\(?\s*ระบุเพิ่มเติม\s*\)?$/i.test(raw)) return true
  if (/^\(?\s*รอข้อมูล\s*\)?$/i.test(raw)) return true
  // มี "โปรดระบุ/กรุณาระบุ" ปนในคำตอบสั้น ๆ = ยังไม่สมบูรณ์
  if (raw.length < 80 && /(โปรด|กรุณา)\s*ระบุ/.test(raw)) return true
  if (raw.length < 80 && /please\s+specify/i.test(raw)) return true
  return false
}

/** ช่องชื่อโครงการ / คำสำคัญ — ค่าสั้นได้ แต่ไทยกับอังกฤษต้องคู่กัน */
export function isTitleLikeField(field: { label?: string } | null | undefined): boolean {
  const label = field?.label || ''
  return /ชื่อโครงการ|คำสำคัญ|keywords/i.test(label)
}

/**
 * หัวข้อบรรยายที่ยื่นทุนเป็นภาษาไทยอย่างเดียว
 * (วัตถุประสงค์ ขอบเขต ความสำคัญ ฯลฯ — ไม่ใช่ชื่อโครงการ/คำสำคัญที่มีช่องไทย+อังกฤษ)
 */
export function isThaiOnlyProseTopic(title?: string | null): boolean {
  const t = title || ''
  if (!t.trim()) return false
  if (/ชื่อโครงการ|คำสำคัญ|keyword/i.test(t)) return false
  // อ้างอิงมักมีชื่อเรื่องภาษาอังกฤษ + URL — ห้ามตัดอังกฤษทิ้ง
  if (/เอกสารอ้างอิง|บรรณานุกรม|references?/i.test(t)) return false
  return (
    /วัตถุประสงค์|ขอบเขต|ความสำคัญ|ที่มาของปัญหา|หลักการและเหตุผล|ทบทวนวรรณกรรม|สารสนเทศ|ทฤษฎี|สมมุ?ติฐาน|กรอบแนวคิด|กรอบการวิจัย|วิธี(?:การ)?(?:ดำเนิน)?(?:การ)?วิจัย|ระเบียบวิธี|ประโยชน์ที่คาดว่าจะได้รับ|ผลผลิต|ผลลัพธ์|ผลกระทบ|แผน(?:การ)?ดำเนินงาน/.test(
      t
    )
  )
}

/**
 * ตัดคำแปลภาษาอังกฤษที่ AI ยัดต่อท้ายเนื้อหาไทยในหัวข้อบรรยาย
 * คงศัพท์เทคนิคสั้น ๆ ในประโยคไทยไว้
 */
export function stripEnglishFromThaiProse(text: string): string {
  if (!text) return ''
  const lines = String(text)
    .replace(/\r\n/g, '\n')
    .split('\n')
  const kept: string[] = []
  for (const line of lines) {
    const t = line.replace(/\s+/g, ' ').trim()
    if (!t) {
      kept.push(line)
      continue
    }
    // บรรทัดป้าย/คำแปลอังกฤษทั้งก้อน
    if (/^(?:\d+[.)]\s*)?(?:ภาษา)?อังกฤษ\s*[:：]/i.test(t)) continue
    if (/^(?:\d+[.)]\s*)?(?:English(?:\s*(?:title|version|translation))?|EN)\s*[:：]/i.test(t)) continue
    if (/^(?:\d+[.)]\s*)?\(\s*(?:ภาษา)?อังกฤษ\s*\)\s*[:：]?/i.test(t)) continue
    const latin = (t.match(/[A-Za-z]/g) || []).length
    const thai = (t.match(/[ก-๙]/g) || []).length
    // ย่อหน้าอังกฤษล้วน (แปลซ้ำ) — ตัดทิ้ง แต่คง URL/DOI
    if (latin >= 36 && thai < 6 && !/https?:\/\/|doi\.org/i.test(t)) continue
    // ตัดหางวงเล็บแปลอังกฤษท้ายบรรทัดไทย
    let cleaned = line.replace(/\s*[\(（]\s*[A-Z][A-Za-z0-9 ,./&'\-–—:]{14,}\s*[\)）]\s*$/g, '')
    // ตัด " || English ..." ที่ปนมาจาก choice คู่ภาษา
    cleaned = cleaned.replace(/\s*\|\|\s*[A-Za-z][\s\S]*$/g, '')
    kept.push(cleaned)
  }
  return kept
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

/** ช่องเนื้อหายาวในแบบฟอร์มวิจัย — ต้องได้ข้อความพอใช้ยื่นทุน ไม่ใช่ประโยคเดียว */
export function isLongContentField(field: { kind?: string; label?: string } | null | undefined): boolean {
  if (!field) return false
  const label = field.label || ''
  // ทุนส่วนตัวสแกนชื่อโครงการเป็น textarea — ห้ามถือว่าเป็นย่อหน้าเนื้อหา
  if (isTitleLikeField(field)) return false
  if (field.kind === 'section') return true
  // บรรทัดต่อของหัวข้อเนื้อหา ("ช่องกรอกที่ N") นับเป็นเนื้อหายาว
  if (/^ช่องกรอกที่\s*\d+$/.test(label)) return true
  return /วัตถุประสงค์|ทบทวนวรรณกรรม|วิธี(?:การ)?(?:ดำเนิน)?(?:การ)?วิจัย|กรอบแนวคิด|ทฤษฎี|สมมุ?ติฐาน|ความสำคัญ|หลักการและเหตุผล|เอกสารอ้างอิง|ขอบเขต|ประโยชน์ที่คาดว่าจะได้รับ|แผน(?:การ)?ดำเนินงาน/.test(label)
}

/**
 * หัวข้อที่นักวิจัยเขียนกันเป็นหน้า ๆ (ไม่ใช่แค่ 2-3 บรรทัด)
 * เช่น ความสำคัญ ทฤษฎี/กรอบ วรรณกรรม วิธีวิจัย อ้างอิง ประโยชน์
 */
export function isPageLengthTopic(title?: string | null): boolean {
  const t = title || ''
  return /ความสำคัญ|ที่มาของปัญหา|หลักการและเหตุผล|ทบทวนวรรณกรรม|สารสนเทศ|ทฤษฎี|สมมุ?ติฐาน|กรอบแนวคิด|กรอบการวิจัย|วิธี(?:การ)?(?:ดำเนิน)?(?:การ)?วิจัย|ระเบียบวิธี|เอกสารอ้างอิง|ประโยชน์ที่คาดว่าจะได้รับ/.test(t)
}

export function isPageLengthField(field?: { kind?: string; label?: string } | null): boolean {
  if (!field) return false
  if (isTitleLikeField(field)) return false
  // วัตถุประสงค์ยังเป็นข้อสั้น ๆ — ไม่บังคับหน้า
  if (/วัตถุประสงค์/.test(field.label || '')) return false
  if (/ขอบเขต/.test(field.label || '')) return false
  return isPageLengthTopic(field.label) || field.kind === 'section'
}

/** ค่าเป็นรูปภาพที่แนบ/วาด/สร้างไว้ในช่อง (data URL หรือไฟล์ใน uploads) */
export function isImageFormValue(value: string): boolean {
  const raw = (value || '').trim()
  if (!raw) return false
  if (/^data:image\/(png|jpe?g|webp|gif|svg\+xml);base64,/i.test(raw)) return true
  if (/^\/?(aimentor\/)?uploads\/form-imgs\/.+\.(png|jpe?g|webp|gif|svg)$/i.test(raw)) return true
  return false
}

/**
 * ค่าลงฟอร์มได้หรือยัง (เกณฑ์รับเข้า — อย่าเข้มจนคำตอบชัด ๆ แล้วไม่ลงเอกสาร)
 *
 * แยกจาก isSubstantialFormValue ที่ใช้ตัดสินว่าหัวข้อ "ครบแล้ว"
 */
export function canWriteFormValue(
  value: string,
  field?: { kind?: string; label?: string } | null
): boolean {
  const raw = (value || '')
    .replace(/[.．…_\-–—]{3,}/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (isImageFormValue(raw)) return true
  if (isIncompleteFormValue(raw)) return false
  if (isTitleLikeField(field)) return raw.length >= 8
  if (isLongContentField(field) || isPageLengthField(field)) return raw.length >= 24
  return raw.length >= 2
}

/**
 * ค่ายาวพอจะถือว่าหัวข้อครบแล้วหรือยัง
 *
 * ชื่อโครงการไทย/อังกฤษสั้นได้
 * หัวข้อเนื้อหาหน้า ๆ ควรยาวหลายย่อหน้า — แต่ใช้เกณฑ์นี้แค่ตอนเช็คว่าครบ ไม่ใช่ตอนเขียนลงฟอร์ม
 */
export function isSubstantialFormValue(
  value: string,
  field?: { kind?: string; label?: string } | null,
  topicTitle?: string | null
): boolean {
  const raw = (value || '')
    .replace(/[.．…_\-–—]{3,}/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (isImageFormValue(raw)) return true
  if (isIncompleteFormValue(raw)) return false
  if (isTitleLikeField(field)) return raw.length >= 12
  const pageTopic = isPageLengthTopic(topicTitle) || isPageLengthField(field)
  // หัวข้อแบบหน้า: อย่างน้อยประมาณหนึ่งย่อหน้ายื่นทุน
  if (pageTopic) return raw.length >= 180
  // วัตถุประสงค์/ขอบเขต
  if (isLongContentField(field)) return raw.length >= 40
  return raw.length >= 2
}

/**
 * ล้างคำตอบก่อนเอาไปใส่ช่องกรอก
 *
 * เอกสารต้นฉบับเขียนช่องว่างเป็นจุดไข่ปลา บางครั้ง AI ลอกกลับมาทั้งแถว
 * ถ้าปล่อยผ่านจะได้จุดเปล่า ๆ ไปนั่งอยู่ในฟอร์มแทนเนื้อหาจริง
 * คืนค่าว่างแปลว่าข้อความนี้ไม่มีเนื้อหาพอจะกรอก
 *
 * preserveParagraphs = เก็บขึ้นบรรทัดใหม่ (หัวข้อเขียนเป็นหน้า ๆ)
 */
export function cleanAnswerText(
  text: string,
  options?: { preserveParagraphs?: boolean }
): string {
  const incoming = (text || '').trim()
  // รูปภาพต้องเก็บ data URL / path ไว้ทั้งก้อน ห้ามตัดจุดหรือย่อ
  if (isImageFormValue(incoming)) return incoming
  // แกะซองชื่อช่อง/ค่า + ตัดคำคุย AI ก่อนเสมอ — ลงฟอร์มได้แค่เนื้อหา
  const raw = sanitizeFormContent(incoming)
  if (!raw || isChatFillerText(raw)) return ''
  // กันซองหลุดรอด: ถ้ายังมี "ชื่อช่อง"/"ค่า:" ปนอยู่ ห้ามลง
  if (/ชื่อช่อง\s*[:：]/.test(raw) || /(?:^|\n)\s*(?:\d+[.)]\s*)?ค่า\s*[:：]\s*/m.test(raw)) {
    const again = sanitizeFormContent(peelFieldEnvelope(raw))
    if (!again || isChatFillerText(again) || /ชื่อช่อง\s*[:：]/.test(again)) return ''
    return finalizeClean(again, options)
  }
  return finalizeClean(raw, options)
}

/**
 * จัดย่อหน้าวิชาการ — คั่นด้วยบรรทัดว่าง และเยื้องต้นย่อหน้าแบบเอกสารไทย
 *
 * AI มักคืนก้อนเดียวหรือขึ้นบรรทัดเดี่ยว ๆ ไม่มีย่อหน้า
 * บนหน้ากระดาษเลยดูแน่น ไม่เป็นทางการ
 */
export function formatProseParagraphs(text: string): string {
  let raw = (text || '').replace(/\r\n/g, '\n').replace(/\*\*/g, '').trim()
  if (!raw) return ''
  raw = raw.replace(/[.．…_\-–—]{3,}/g, ' ')

  // รายการเลขข้อ / อ้างอิง — เก็บทีละบรรทัด ห้ามยุบรวมบรรทัดเดียว
  const lines = raw.split('\n').map((line) => line.replace(/[ \t\u00a0]+/g, ' ').trim())
  const listLines = lines.filter((line) => /^\d+[.)]\s+\S/.test(line) || /^[-•*]\s+\S/.test(line))
  if (listLines.length >= 2 && listLines.length >= Math.ceil(lines.filter(Boolean).length * 0.6)) {
    return lines.filter(Boolean).join('\n')
  }

  let paras = raw
    .split(/\n\s*\n/)
    .map((block) => block.replace(/[ \t\u00a0]+/g, ' ').replace(/\n+/g, ' ').trim())
    .filter(Boolean)

  // มีขึ้นบรรทัดเดี่ยว ๆ แต่ละบรรทัดยาวพอ — ถือเป็นย่อหน้า (AI มักไม่เว้นบรรทัดว่าง)
  if (paras.length === 1) {
    const soft = lines.filter(Boolean)
    if (soft.length >= 2 && soft.every((line) => line.length >= 60)) {
      paras = soft.map((line) => line.replace(/[ \t\u00a0]+/g, ' ').trim()).filter(Boolean)
    }
  }

  // ก้อนเดียวยาวเกิน — ผ่าตามเครื่องหมายจบประโยค + คำเชื่อมย่อหน้าภาษาไทย
  if (paras.length === 1 && paras[0].length >= 280) {
    const thaiBreak =
      /(?<=[.!?。])\s+(?=[ก-๙A-Z“"(0-9])|(?<=[ก-๙A-Za-z0-9”")])\s+(?=(?:นอกจากนี้|นอกจาก(?:จะ|นี้)?|ดังนั้น|ทั้งนี้|อย่างไรก็ตาม|สำหรับการวิจัย|ในการวิจัย(?:นี้)?|จาก(?:ปัญหา|สถานการณ์)|ในปัจจุบัน|อนึ่ง|อีก(?:ทั้ง|ประการ)|ด้วยเหตุนี้|จากเหตุผลดังกล่าว))/g
    const sentences = paras[0]
      .split(thaiBreak)
      .map((s) => s.trim())
      .filter(Boolean)
    if (sentences.length >= 2) {
      const grouped: string[] = []
      // ประโยคสั้นมากต่อท้ายย่อหน้าก่อน — ยาวพอให้ขึ้นย่อหน้าใหม่
      for (const sentence of sentences) {
        const last = grouped[grouped.length - 1]
        if (last && (last.length < 120 || sentence.length < 70)) {
          grouped[grouped.length - 1] = `${last} ${sentence}`
        } else {
          grouped.push(sentence)
        }
      }
      if (grouped.length >= 2) paras = grouped
    }
  }

  const indent = '　　'
  return paras
    .map((p) => {
      const body = p.replace(/^[　\s]+/, '').trim()
      if (!body) return ''
      if (/^\d+[.)]\s*/.test(body) || /^[-•*]\s*/.test(body)) return body
      return `${indent}${body}`
    })
    .filter(Boolean)
    .join('\n\n')
}

function finalizeClean(
  raw: string,
  options?: { preserveParagraphs?: boolean }
): string {
  let clean: string
  if (options?.preserveParagraphs) {
    clean = formatProseParagraphs(raw)
  } else {
    clean = raw
      .replace(/\*\*/g, '')
      .replace(/[.．…_\-–—]{3,}/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  }
  if (isIncompleteFormValue(clean) || isChatFillerText(clean)) return ''
  if (/ชื่อช่อง\s*[:：]/.test(clean)) return ''
  return (clean.match(/[ก-๛a-zA-Z0-9]/g) || []).length >= 2 ? clean : ''
}

const QUESTION_PATTERNS_TO_STRIP = [
  /คืออะไร(ครับ|ค่ะ|คะ)?/g,
  /อยู่ตรงไหน(ครับ|ค่ะ|คะ)?/g,
  /อยู่ไหน(ครับ|ค่ะ|คะ)?/g,
  /มีอะไรบ้าง(ครับ|ค่ะ|คะ)?/g,
  /มีค่าเท่าไหร่(ครับ|ค่ะ|คะ)?/g,
  /เท่าไหร่(ครับ|ค่ะ|คะ)?/g,
  /กี่บาท(ครับ|ค่ะ|คะ)?/g,
  /หาคำว่า/g,
  /ค้นหาคำว่า/g,
  /ไฮไลต์คำว่า/g,
  /ค้นหา/g,
  /หา/g,
  /หน่อย(ครับ|ค่ะ|คะ)?/g,
  /\?/g
]

/** ตัดคำถามทิ้งให้เหลือแต่คำสำคัญ เอาไปไฮไลต์ในไฟล์ PDF */
export function getSearchQueryFromMessage(text: string): string {
  if (!text) return ''
  let clean = text.trim()
  for (const pattern of QUESTION_PATTERNS_TO_STRIP) {
    clean = clean.replace(pattern, '')
  }
  return clean.trim()
}

/** ดึงสถิติเอกสารออกจากข้อความตอบกลับของบอท */
export function parseDocumentStats(text: string) {
  const charMatch = text.match(/จำนวนตัวอักษร:\s*([\d,]+)/)
  const wordMatch = text.match(/จำนวนคำ:\s*([\d,]+)/)
  const previewMatch = text.match(/```text\n([\s\S]*?)\n```/)

  return {
    charCount: charMatch ? parseInt(charMatch[1].replace(/,/g, ''), 10) : 0,
    wordCount: wordMatch ? parseInt(wordMatch[1].replace(/,/g, ''), 10) : 0,
    preview: previewMatch ? previewMatch[1] : ''
  }
}
