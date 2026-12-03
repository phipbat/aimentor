import type { FormField } from '../types'

/**
 * ตารางข้อมูลในแบบฟอร์ม (คณะผู้วิจัย แผนงาน งบประมาณ) ต้องให้ผู้ใช้ตรวจในแชทก่อนใส่ลงเอกสาร
 *
 * ช่อง kind=cell เท่านั้นที่เป็นตารางกรอกจริง ช่อง in_table อย่างเดียวมักเป็นแค่ตารางจัดหน้า
 * ของ Word ถ้าดึงไปทั้งก้อน หัวข้อเขียนเนื้อหาจะหาย แล้ว AI จะได้รายการ id ยาวจนตอบมั่ว
 */

export interface FormTableGroup {
  title: string
  fields: FormField[]
}

export interface FormTableDraft {
  title: string
  columns: string[]
  rows: string[][]
  values: Record<string, string>
}

const ROW_MARK = /แถวที่\s*(\d+)/
const COL_MARK = /ช่องที่\s*(\d+)/
const MONTH_TICK = /^(?:เดือน\s*)?(?:[1-9]|1[0-2]|[๑-๙]|๑[๐-๒])$/
const FENCE_RE = /```(?:formtable|formfields)\s*[\s\S]*?```/gi

/** ตารางหนึ่งชุดไม่เกินนี้ แผนงานปีละแถว (~16 ช่อง) ถ้ายัดทั้งแผ่น AI จะข้ามและเดา */
const MAX_TABLE = 16

function captionOf(field: FormField): string {
  return (field.context || '').replace(/\s+/g, ' ').trim()
}

function cleanLabel(field: FormField): string {
  return (field.label || '').replace(/\s+/g, ' ').trim()
}

function tableTitle(fields: FormField[], year = 0): string {
  const caption = fields.map(captionOf).find((text) => text.length >= 3)
  if (caption && !/^\d+$/.test(caption) && caption !== 'ตาราง') {
    return year > 1 ? `${caption.slice(0, 60)} ปีที่ ${year}` : caption.slice(0, 80)
  }
  const months = fields.filter((field) => MONTH_TICK.test(cleanLabel(field))).length
  if (months >= 8) return year ? `แผนการดำเนินงาน ปีที่ ${year}` : 'แผนการดำเนินงาน'
  if (fields.some((field) => /ปี|กิจกรรม/.test(cleanLabel(field)))) {
    return year ? `แผนการดำเนินงาน ปีที่ ${year}` : 'แผนการดำเนินงาน'
  }
  const label = fields.find((field) => !/^(?:ช่องกรอกที่\s*)?\d+$/.test(cleanLabel(field)))?.label
  return label ? label.slice(0, 50) : 'ตารางในเอกสาร'
}

/** ช่องนี้เป็นช่องในตารางข้อมูลของเอกสาร — ไม่นับช่องที่แค่บังเอิญอยู่ในตารางจัดหน้า */
export function isTableField(field: FormField | undefined | null): boolean {
  if (!field || field.kind === 'checkbox') return false
  if (field.kind === 'cell') return true
  const label = field.label || ''
  return Boolean(field.in_table) && (ROW_MARK.test(label) || COL_MARK.test(label))
}

/** หัวข้อนี้เป็นตารางที่ต้องเสนอในแชทก่อนใส่ลงเอกสาร */
export function isTableTopic(fields: FormField[]): boolean {
  if (fields.length < 2) return false
  const table = fields.filter(isTableField).length
  return table >= 2 && table / fields.length >= 0.5
}

function labelsOf(fields: FormField[]): string[] {
  return fields.map(cleanLabel)
}

/**
 * ตารางแผนงานมักซ้ำชุดคอลัมน์เดิมทุกปี (เดือน 1-12 + ร้อยละ หรือ ปี/กิจกรรม/ผลผลิต)
 * แยกเป็นชุดละปี ไม่งั้นหัวข้อเดียวกินทั้งแผ่น แล้วระบบข้ามไปข้อถัดไป
 */
function splitRepeatingCycles(bunch: FormField[]): FormField[][] {
  const labels = labelsOf(bunch)
  for (let len = 8; len <= 20; len++) {
    if (bunch.length < len * 2) continue
    const pattern = labels.slice(0, len)
    let repeats = 1
    let pos = len
    while (
      pos + len <= labels.length &&
      labels.slice(pos, pos + len).every((label, index) => label === pattern[index])
    ) {
      repeats += 1
      pos += len
    }
    if (repeats < 2 || pos < bunch.length * 0.75) continue
    const chunks: FormField[][] = []
    for (let i = 0; i < repeats; i++) chunks.push(bunch.slice(i * len, (i + 1) * len))
    const tail = bunch.slice(pos)
    if (tail.length >= 2) chunks.push(tail)
    else if (tail.length && chunks.length) {
      chunks[chunks.length - 1] = bunch.slice((repeats - 1) * len)
    }
    return chunks
  }
  return [bunch]
}

function splitByRowMark(bunch: FormField[]): FormField[][] {
  const groups = new Map<number, FormField[]>()
  for (const field of bunch) {
    const row = Number(ROW_MARK.exec(field.label || '')?.[1] || 0)
    if (!row) return [bunch]
    const list = groups.get(row) || []
    list.push(field)
    groups.set(row, list)
  }
  if (groups.size < 2) return [bunch]
  const rows = [...groups.entries()].sort((a, b) => a[0] - b[0]).map(([, fields]) => fields)
  const chunks: FormField[][] = []
  let current: FormField[] = []
  for (const row of rows) {
    if (current.length && current.length + row.length > MAX_TABLE) {
      chunks.push(current)
      current = []
    }
    current.push(...row)
  }
  if (current.length) chunks.push(current)
  return chunks.length ? chunks : [bunch]
}

function capSize(bunch: FormField[]): FormField[][] {
  if (bunch.length <= MAX_TABLE) return [bunch]
  const byRow = splitByRowMark(bunch)
  if (byRow.length > 1) return byRow.flatMap((chunk) => capSize(chunk))
  const out: FormField[][] = []
  for (let i = 0; i < bunch.length; i += MAX_TABLE) out.push(bunch.slice(i, i + MAX_TABLE))
  return out
}

/**
 * รวมช่องตารางที่อยู่ติดกันเป็นก้อนละตาราง ตามคำบรรยายเหนือตาราง (context)
 * ตารางคนละก้อนห้ามปนกัน แม้ย่อหน้าจะใกล้กัน
 */
export function groupTableFields(fields: FormField[]): FormTableGroup[] {
  const cells = fields
    .filter(isTableField)
    .slice()
    .sort((a, b) => a.paragraph_index - b.paragraph_index || a.occurrence - b.occurrence)

  const bunches: FormField[][] = []
  let current: FormField[] = []
  let caption = ''
  for (const field of cells) {
    const next = captionOf(field)
    const previous = current[current.length - 1]
    const jumped = Boolean(previous && field.paragraph_index - previous.paragraph_index > 8)
    const changed = Boolean(next && caption && next !== caption)
    if (current.length && (jumped || changed)) {
      bunches.push(current)
      current = []
    }
    current.push(field)
    if (next) caption = next
  }
  if (current.length) bunches.push(current)

  const groups: FormTableGroup[] = []
  for (const bunch of bunches) {
    if (bunch.length < 2) continue
    const parts = splitRepeatingCycles(bunch).flatMap(capSize).filter((part) => part.length >= 2)
    const manyYears = parts.length > 1 && parts.every((part) =>
      part.filter((field) => MONTH_TICK.test(cleanLabel(field))).length >= 8
      || part.some((field) => /^(ปี|กิจกรรม)$/.test(cleanLabel(field)))
    )
    parts.forEach((part, index) => {
      groups.push({
        title: tableTitle(part, manyYears ? index + 1 : 0),
        fields: part
      })
    })
  }
  return groups
}

function columnName(field: FormField): string {
  const label = (field.label || '').replace(/\s+/g, ' ').trim()
  const withoutRow = label.replace(/\s*[-–—]?\s*แถวที่\s*\d+\s*/, ' ').replace(/\s+/g, ' ').trim()
  return withoutRow || label || field.id
}

/**
 * สร้างตารางตรวจทานจากค่าที่ AI เสนอ — ถ้ามีแถว/คอลัมน์ในฉบับร่างใช้ตามนั้น
 * ถ้ามีแต่ values ให้จัดแถวจากป้าย "แถวที่ N" ของช่องในเอกสาร
 */
export function draftToGrid(draft: FormTableDraft, fields: FormField[]): { columns: string[]; rows: string[][] } {
  if (draft.columns.length && draft.rows.length) {
    return { columns: draft.columns, rows: draft.rows }
  }

  const byId = new Map(fields.map((field) => [field.id, field]))
  const entries = Object.entries(draft.values).filter(([, value]) => String(value || '').trim())
  const numbered = entries
    .map(([id, value]) => {
      const field = byId.get(id)
      const row = Number(ROW_MARK.exec(field?.label || '')?.[1] || 0)
      const col = Number(COL_MARK.exec(field?.label || '')?.[1] || 0)
      return { id, value: String(value).trim(), field, row, col }
    })

  if (numbered.some((item) => item.row > 0)) {
    const nameOf = (item: (typeof numbered)[number]) => (item.field ? columnName(item.field) : item.id)
    const rowNums = [...new Set(numbered.map((item) => item.row || 1))].sort((a, b) => a - b)
    const columns: string[] = []
    for (const item of numbered.slice().sort((a, b) => a.col - b.col)) {
      const name = nameOf(item)
      if (!columns.includes(name)) columns.push(name)
    }
    if (!columns.length) columns.push('ค่า')
    const rows = rowNums.map((row) => {
      const inRow = numbered.filter((item) => (item.row || 1) === row)
      return columns.map((col) => inRow.find((item) => nameOf(item) === col)?.value || '')
    })
    return { columns, rows }
  }

  return {
    columns: ['ช่อง', 'ค่าที่เสนอ'],
    rows: entries.map(([id, value]) => [byId.get(id)?.label || id, String(value).trim()])
  }
}

/** สร้างฉบับร่างจากค่าที่ AI กรอกมาทั้งชุด (ใช้ตอนกดให้ AI กรอกเลย แล้วยกตารางออกมาให้ตรวจ) */
export function draftFromValues(group: FormTableGroup, values: Record<string, string>): FormTableDraft | null {
  const picked: Record<string, string> = {}
  for (const field of group.fields) {
    const value = String(values[field.id] || '').trim()
    if (value) picked[field.id] = value
  }
  if (!Object.keys(picked).length) return null
  const grid = draftToGrid({ title: group.title, columns: [], rows: [], values: picked }, group.fields)
  return { title: group.title, columns: grid.columns, rows: grid.rows, values: picked }
}

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  return value.map((item) => String(item ?? '').trim())
}

function asRows(value: unknown, keepEmpty = false): string[][] {
  if (!Array.isArray(value)) return []
  const rows = value
    .map((row) => (Array.isArray(row) ? row.map((cell) => String(cell ?? '').trim()) : []))
  return keepEmpty ? rows.filter((row) => row.length > 0) : rows.filter((row) => row.some((cell) => cell))
}

function asValues(value: unknown): Record<string, string> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {}
  const out: Record<string, string> = {}
  for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
    const text = String(item ?? '').trim()
    if (key && text) out[key] = text
  }
  return out
}

function jsonToDraft(raw: string): FormTableDraft | null {
  try {
    const data = JSON.parse(raw.trim())
    if (!data || typeof data !== 'object') return null
    const values = asValues(data.values)
    const columns = asStringArray(data.columns)
    // โครงว่าง (columns + แถว —) ต้องรับได้ — โชว์ตารางก่อนแล้วค่อยใส่ค่า
    const rows = asRows(data.rows, Boolean(columns.length))
    if (!Object.keys(values).length && !rows.length && !columns.length) return null
    return {
      title: String(data.title || '').trim() || 'ตารางในเอกสาร',
      columns,
      rows,
      values
    }
  } catch {
    return null
  }
}

/**
 * โครงตารางว่างจากช่องในเอกสาร — โชว์ในแชทก่อนให้ AI/ผู้ใช้ใส่ค่า
 *
 * บางรอบ AI ไม่แนบ formtable เลย ผู้ใช้จึงไม่เห็นตาราง ทั้งที่หัวข้อเป็นตาราง
 */
export function skeletonDraftFromFields(fields: FormField[], title = 'ตารางในเอกสาร'): FormTableDraft | null {
  const cells = fields.filter(isTableField)
  if (cells.length < 2) return null
  const named = title || tableTitle(cells)
  const withRows = cells.map((field) => ({
    field,
    row: Number(ROW_MARK.exec(field.label || '')?.[1] || 0),
    col: Number(COL_MARK.exec(field.label || '')?.[1] || 0)
  }))
  if (withRows.some((item) => item.row > 0)) {
    const columns: string[] = []
    for (const item of withRows.slice().sort((a, b) => a.col - b.col)) {
      const name = columnName(item.field)
      if (!columns.includes(name)) columns.push(name)
    }
    if (!columns.length) columns.push('ค่า')
    const rowNums = [...new Set(withRows.map((item) => item.row || 1))].sort((a, b) => a - b)
    const rows = rowNums.map((row) => {
      const inRow = withRows.filter((item) => (item.row || 1) === row)
      return columns.map((col) => (inRow.some((item) => columnName(item.field) === col) ? '—' : ''))
    })
    return { title: named, columns, rows, values: {} }
  }
  return {
    title: named,
    columns: ['ช่อง', 'ค่า'],
    rows: cells.map((field) => [columnName(field), '—']),
    values: {}
  }
}

/** ฉบับร่างมีข้อมูลจริงพอใส่ลงเอกสารไหม (ไม่นับโครงว่าง/ขีด) */
export function draftHasData(draft: FormTableDraft): boolean {
  const realValues = Object.values(draft.values || {}).filter((value) => cleanCellValue(value))
  if (realValues.length) return true
  return (draft.rows || []).some((row) =>
    row.some((cell) => {
      const text = String(cell || '').trim()
      return text && text !== '—' && !isPlaceholderValue(text)
    })
  )
}

function parseMarkdownTable(text: string): { columns: string[]; rows: string[][] } | null {
  const lines = (text || '').split(/\r?\n/).map((line) => line.trim()).filter((line) => line.startsWith('|'))
  if (lines.length < 2) return null
  const split = (line: string) => line.replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim())
  const columns = split(lines[0]).filter(Boolean)
  const body = lines.slice(1).filter((line) => !/^[\s|:-]+$/.test(line))
  const rows = body.map(split).filter((row) => row.some((cell) => cell && !/^-+$/.test(cell)))
  if (!columns.length || !rows.length) return null
  return { columns, rows }
}

const normalize = (text: string) =>
  (text || '').replace(/[()（）\s.·,:："'"'-]/g, '').toLowerCase()

/** ค่าตัวอย่างที่ AI ลอกจาก prompt เช่น "ค่า" / "(โปรดระบุ)" — ห้ามลงเอกสาร */
const PLACEHOLDER_VALUE = /^(ค่า|ค่าที่จะกรอก|value|values?|example|sample|n\/?a|null|undefined|\.\.\.|…|—|-|TBD|TODO)$/i

function isPlaceholderValue(value: string): boolean {
  const text = String(value || '').replace(/\s+/g, ' ').trim()
  if (!text) return true
  if (PLACEHOLDER_VALUE.test(text)) return true
  if (/^\(?\s*(โปรด|กรุณา)?\s*ระบุ[^ก-๙a-zA-Z0-9]{0,12}\)?$/i.test(text)) return true
  if (/^\(?\s*(please\s+)?specify\s*\)?$/i.test(text)) return true
  if (text.length < 80 && /(โปรด|กรุณา)\s*ระบุ/.test(text)) return true
  return false
}

function cleanCellValue(value: unknown): string {
  const text = String(value ?? '').trim()
  if (!text || isPlaceholderValue(text)) return ''
  return text
}

function findDraftCol(colIndex: Map<string, number>, ...names: string[]): number | undefined {
  for (const name of names) {
    const key = normalize(name)
    if (key && colIndex.has(key)) return colIndex.get(key)
  }
  for (const name of names) {
    const key = normalize(name)
    if (!key) continue
    const soft = [...colIndex.entries()].filter(([col]) => col.includes(key) || key.includes(col))
    if (soft.length === 1) return soft[0][1]
  }
  return undefined
}

/**
 * จับฉบับร่างแผนงาน (ปี/กิจกรรม/เดือน/ร้อยละ) เข้าช่องเอกสาร
 *
 * AI มักส่งคอลัมน์คนละแบบ เช่น "ชื่อกิจกรรม, ระยะเวลา, ร้อยละ, งบประมาณ"
 * ถ้าจับตามลำดับ ชื่อกิจกรรมจะไปลงช่องเดือน "1" แล้วตัวหนังสือตั้งในช่องแคบ
 */
function bindPlanDraft(
  draft: FormTableDraft,
  cells: FormField[],
  colIndex: Map<string, number>
): Record<string, string> | null {
  const months = cells.filter((field) => MONTH_TICK.test(cleanLabel(field)))
  if (months.length < 8) return null

  const yearField = cells.find((field) => /ปี/.test(field.label || '') && !/ร้อยละ/.test(field.label || ''))
  const activityField = cells.find((field) => {
    const label = cleanLabel(field)
    return label === 'กิจกรรม' || (/กิจกรรม/.test(label) && !/ร้อยละ|ปี/.test(label))
  })
  const percentField = cells.find((field) => /ร้อยละ|%/.test(field.label || ''))

  const activityCol = findDraftCol(colIndex, 'กิจกรรม', 'ชื่อกิจกรรม', 'activity', 'งาน')
  const percentCol = findDraftCol(colIndex, 'ร้อยละ', 'ร้อยละของกิจกรรม', '%', 'percent')
  const yearCol = findDraftCol(colIndex, 'ปี', 'ปีงบประมาณ', 'ปีที่', 'year')
  const durationCol = findDraftCol(colIndex, 'ระยะเวลา', 'ระยะเวลาเดือน', 'เดือน', 'duration')

  // ฉบับร่างไม่มีคอลัมน์กิจกรรม/ร้อยละแบบแผนงาน — ให้ตัวจับทั่วไปทำงานต่อ
  if (activityCol === undefined && percentCol === undefined && yearCol === undefined) return null

  const out: Record<string, string> = {}
  const row = draft.rows[0] || []

  if (yearField && yearCol !== undefined) {
    const value = cleanCellValue(row[yearCol])
    if (value) out[yearField.id] = value
  }
  if (activityField && activityCol !== undefined) {
    const value = cleanCellValue(row[activityCol])
    if (value) out[activityField.id] = value
  }
  if (percentField && percentCol !== undefined) {
    const value = cleanCellValue(row[percentCol])
    if (value) out[percentField.id] = value
  }

  // ระยะเวลาเป็นจำนวนเดือนหรือช่วง "1-3" → ติ๊กช่องเดือน ไม่ใส่ชื่อกิจกรรมลงไป
  if (durationCol !== undefined) {
    const raw = cleanCellValue(row[durationCol])
    const marked = new Set<number>()
    const range = raw.match(/(\d{1,2})\s*[-–—ถึง]\s*(\d{1,2})/)
    if (range) {
      const from = Math.min(12, Math.max(1, Number(range[1])))
      const to = Math.min(12, Math.max(1, Number(range[2])))
      for (let month = Math.min(from, to); month <= Math.max(from, to); month++) marked.add(month)
    } else {
      const count = Number(raw.replace(/[^\d]/g, ''))
      if (count >= 1 && count <= 12) {
        for (let month = 1; month <= count; month++) marked.add(month)
      }
      for (const hit of raw.matchAll(/\b([1-9]|1[0-2])\b/g)) marked.add(Number(hit[1]))
    }
    for (const field of months) {
      const month = Number(cleanLabel(field).replace(/^เดือน\s*/, ''))
      if (marked.has(month)) out[field.id] = '/'
    }
  }

  return Object.keys(out).length ? out : null
}

/**
 * จับค่าในฉบับร่างเข้ากับช่องของหัวข้อนี้เท่านั้น
 *
 * รับเฉพาะ id ที่อยู่ใน fields ของหัวข้อปัจจุบัน
 * ถ้า values เป็นคำว่า "ค่า" (ลอกจากตัวอย่าง prompt) ให้ทิ้งแล้วใช้แถว Markdown แทน
 */
export function bindDraftToFields(draft: FormTableDraft, fields: FormField[]): Record<string, string> {
  const cells = fields
    .filter(isTableField)
    .slice()
    .sort((a, b) => a.paragraph_index - b.paragraph_index || a.occurrence - b.occurrence)
  const known = new Set(cells.map((field) => field.id))
  if (!cells.length) return {}

  const fromValues: Record<string, string> = {}
  for (const [id, raw] of Object.entries(draft.values || {})) {
    const value = cleanCellValue(raw)
    if (value && known.has(id)) fromValues[id] = value
  }

  const fromRows = (): Record<string, string> => {
    if (!draft.rows.length) return {}
    if (!cells.some((field) => ROW_MARK.test(field.label || ''))) return {}
    const out: Record<string, string> = {}
    for (const field of cells) {
      const row = Number(ROW_MARK.exec(field.label || '')?.[1] || 0) - 1
      const col = Number(COL_MARK.exec(field.label || '')?.[1] || 0) - 1
      if (row < 0) continue
      const value = cleanCellValue(col >= 0 ? draft.rows[row]?.[col] : draft.rows[row]?.[0])
      if (value) out[field.id] = value
    }
    return out
  }

  /** รวมค่า — id จาก values ชนะ แล้วเติมช่องที่ยังว่างจากแถว Markdown */
  const prefer = (...parts: Record<string, string>[]) => {
    const out: Record<string, string> = {}
    for (const part of parts) {
      for (const [id, value] of Object.entries(part)) {
        if (!out[id] && value) out[id] = value
      }
    }
    // values ที่ AI ส่งมาทับช่องเดียวกันเสมอ
    return { ...out, ...fromValues }
  }

  const rowMapped = fromRows()
  if (Object.keys(fromValues).length || Object.keys(rowMapped).length) {
    const merged = prefer(rowMapped, fromValues)
    // มี id ตรงจาก values พอใช้แล้ว — ไม่ต้องรอครบตาราง
    if (Object.keys(fromValues).length) return merged
    if (Object.keys(rowMapped).length) return merged
  }

  if (draft.columns.length && draft.rows.length) {
    const out: Record<string, string> = {}
    const colIndex = new Map<string, number>()
    draft.columns.forEach((col, index) => {
      const key = normalize(col)
      if (key && !colIndex.has(key)) colIndex.set(key, index)
    })

    // ตารางแผนงาน: ปี + กิจกรรม + เดือน 1-12 + ร้อยละ — ห้ามเอาชื่อกิจกรรมไปลงช่องเดือน
    const planBound = bindPlanDraft(draft, cells, colIndex)
    if (planBound && Object.keys(planBound).length) return prefer(planBound)

    // ตารางแผนงานมักเป็น 1 แถวต่อหัวข้อปี — จับคอลัมน์กับป้ายช่องทีละช่องในหัวข้อนี้
    const row = draft.rows[0] || []
    for (const field of cells) {
      const label = normalize(field.label)
      if (!label) continue
      // ช่องเดือนชื่อแค่ "1".."12" — ห้าม soft-match กับคอลัมน์อื่น เช่น "ร้อยละ1"
      const isMonth = MONTH_TICK.test(cleanLabel(field))
      let index = colIndex.get(label)
      if (index === undefined && !isMonth) {
        const soft = [...colIndex.entries()].filter(([key]) => label === key || label.endsWith(key) || key.endsWith(label))
        if (soft.length === 1) index = soft[0][1]
      }
      if (index === undefined) continue
      const value = cleanCellValue(row[index])
      if (value) out[field.id] = value
    }
    if (Object.keys(out).length) return prefer(out)

    // หลายแถว: แถวที่ i ของฉบับร่าง = กลุ่มช่องที่มี "แถวที่ i+1" หรือชิ้นที่ i ของชุดคอลัมน์ซ้ำ
    if (draft.rows.length > 1) {
      const byRow = new Map<number, FormField[]>()
      for (const field of cells) {
        const marked = Number(ROW_MARK.exec(field.label || '')?.[1] || 0)
        const bucket = marked > 0 ? marked - 1 : -1
        if (bucket < 0) continue
        const list = byRow.get(bucket) || []
        list.push(field)
        byRow.set(bucket, list)
      }
      if (byRow.size) {
        for (const [rowAt, rowFields] of byRow) {
          const data = draft.rows[rowAt] || []
          rowFields.forEach((field, index) => {
            const col = Number(COL_MARK.exec(field.label || '')?.[1] || 0) - 1
            const value = cleanCellValue(data[col >= 0 ? col : index])
            if (value) out[field.id] = value
          })
        }
        if (Object.keys(out).length) return prefer(out)
      }
    }
  }

  // จับตามลำดับช่องในหัวข้อ กับแถวเดียวที่มีจำนวนช่องเท่ากันเท่านั้น
  if (draft.rows.length === 1 && draft.rows[0].length === cells.length) {
    const out: Record<string, string> = {}
    cells.forEach((field, index) => {
      const value = cleanCellValue(draft.rows[0][index])
      if (value) out[field.id] = value
    })
    if (Object.keys(out).length) return prefer(out)
  }

  return fromValues
}

/** ตัดบล็อกระบบออกจากข้อความที่คนอ่าน — id ช่องกับ JSON ไม่ใช่คำตอบ */
export function stripFormMeta(text: string): string {
  return (text || '').replace(FENCE_RE, '').replace(/\n{3,}/g, '\n\n').trim()
}

function draftsFromText(text: string, allowMarkdown = false): FormTableDraft[] {
  const drafts: FormTableDraft[] = []
  const re = /```formtable\s*([\s\S]*?)```/gi
  let match: RegExpExecArray | null
  while ((match = re.exec(text || '')) !== null) {
    const draft = jsonToDraft(match[1])
    if (draft) drafts.push(draft)
  }
  const wantsTable = allowMarkdown || /ใส่ตารางนี้ลงเอกสาร|ซึ่งเป็นตารางในเอกสาร|```formtable/i.test(text || '')
  if (!drafts.length && wantsTable) {
    const table = parseMarkdownTable(stripFormMeta(text))
    if (table) {
      drafts.push({
        title: 'ตารางในเอกสาร',
        columns: table.columns,
        rows: table.rows,
        values: {}
      })
    }
  }
  return drafts
}

/**
 * แกะทุกบล็อก ```formtable ในคำตอบ AI (กดให้กรอกทั้งใบอาจได้หลายตารางในข้อความเดียว)
 */
export function parseFormTables(
  text: string,
  allowMarkdown = false
): { cleanedText: string; drafts: FormTableDraft[] } {
  const drafts = draftsFromText(text, allowMarkdown)
  return { cleanedText: stripFormMeta(text), drafts }
}

export function parseFormTable(text: string): { cleanedText: string; draft: FormTableDraft | null } {
  const { cleanedText, drafts } = parseFormTables(text)
  return { cleanedText, draft: drafts[0] || null }
}
