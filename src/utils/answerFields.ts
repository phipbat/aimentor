import type { FormField } from '../types'
import { displayFieldLabel } from '../components/forms/questionHints'
import {
  cleanAnswerText,
  containsCjk,
  isChatFillerText,
  isIncompleteFormValue,
  sanitizeFormContent,
  stripCjk
} from './messageFormat'

/** ค่าที่แกะได้จากคำตอบหนึ่งบรรทัด พร้อมช่องที่มันน่าจะลง */
export interface AnswerPick {
  fieldId: string
  /** ป้ายของช่องตามเอกสาร ใช้แสดงบนปุ่ม */
  label: string
  value: string
}

/**
 * ข้อความนี้เป็นคำถามของ AI / คำสั่งระบบ — ห้ามลงฟอร์ม
 *
 * เคยเอา "คุณกำลังสนใจทำงานวิจัยเกี่ยวกับอะไรคะ?" ไปยัดในช่องชื่อโครงการ
 */
export function isFormQuestionText(value: string): boolean {
  // ตัดประโยคชวนยืนยันท้ายคำตอบออกก่อนตัดสิน — เนื้อหายาวมักจบด้วย "ยืนยันไหมครับ?"
  let raw = sanitizeFormContent(value || '')
    .replace(/\n+/g, '\n')
    .replace(
      /\n?\s*(?:คุณ)?(?:ต้องการ)?(?:ให้)?(?:ผม)?ยืนยัน(?:ข้อมูล|ค่า)?(?:นี้)?(?:ไหม|หรือไม่)?(?:ครับ|ค่ะ|คะ)?\s*[?？]?\s*$/i,
      ''
    )
    .trim()
  if (!raw) return true
  // ถ้ายังมีบรรทัดถามโผล่ปนในเนื้อหา — นับว่าเป็นคำถาม/ข้อความแชท ห้ามลงเอกสารทั้งก้อน
  const lines = raw.split('\n').map((line) => line.replace(/\s+/g, ' ').trim()).filter(Boolean)
  const questionLines = lines.filter(
    (line) =>
      /[?？]/.test(line) ||
      /(ไหม|หรือไม่|อะไร|อย่างไร|แค่ไหน|กี่หน้า)(คะ|ครับ|ค่ะ)?\s*$/.test(line) ||
      /^(คุณ|ท่าน|ช่วย|กรุณา|โปรด|ขอ(?:ทราบ|ถาม)|ต้องการ(?:ให้|ยืนยัน))/.test(line) ||
      /ยืนยัน(?:ข้อมูล|ค่า)?(?:นี้)?(?:ไหม|หรือไม่)?/.test(line)
  )
  // คำถามสั้นทั้งก้อน หรือคำถามปนเกินครึ่ง — ห้ามลง
  if (questionLines.length && questionLines.length >= Math.ceil(lines.length * 0.5)) return true
  if (questionLines.length && raw.replace(/\s+/g, ' ').trim().length < 160) return true

  const flat = raw.replace(/\s+/g, ' ').trim()
  if (!flat) return true
  if (isIncompleteFormValue(flat)) return true
  if (isChatFillerText(flat)) return true
  // เมนู/คำถามความยาวหน้า — ห้ามลงฟอร์มเด็ดขาด
  if (/เลือกความยาว|ก่อนเขียน|กี่หน้า|ยาวกี่หน้า|ครึ่งหน้า|1-2\s*หน้า|1-3\s*หน้า/.test(flat) && flat.length < 320) {
    return true
  }
  if (/^(ครึ่งหน้า|1\s*หน้า|1\s*[-–—]\s*2\s*หน้า|1\s*[-–—]\s*3\s*หน้า|1-2\s*หน้า|1-3\s*หน้า)$/i.test(flat)) {
    return true
  }
  // เมนูเลือกวิธีกรอกขอบเขต/แผนภาพ — ห้ามลงเอกสาร
  if (
    /เขียนเป็นข้อความ/.test(flat) &&
    /สร้างแผนภาพ|สร้างรูป/.test(flat) &&
    /วาด|อัปโหลดรูป/.test(flat) &&
    flat.length < 500
  ) {
    return true
  }
  if (/^(?:\d+[.)]\s*)?(?:เขียนเป็นข้อความ|สร้างแผนภาพ|สร้างรูป|วาด\/?อัปโหลดรูป)\s*$/i.test(flat)) {
    return true
  }
  // เนื้อหาวิชาการยาวจริง (หลังตัดบรรทัดถามแล้ว) — อนุญาตลงฟอร์ม
  const contentOnly = lines.filter((line) => !questionLines.includes(line)).join(' ').trim()
  if (contentOnly.length >= 120 && questionLines.length === 0) return false
  if (contentOnly.length >= 180) return false

  if (flat.length >= 40 && !/[?？]/.test(flat)) {
    // วัตถุประสงค์: "1. เพื่อ..." / "1.3 เพื่อ..." / "เพื่อ..."
    if (/^(?:\d+(?:\.\d+)*[.)]\s*)?เพื่อ/.test(flat)) return false
    if (!/(ไหม|หรือไม่|อะไร|อย่างไร|กี่หน้า)(คะ|ครับ|ค่ะ)?\s*$/.test(flat)) {
      if (!/^(คุณ|ท่าน|ช่วยบอก|กรุณา|โปรด|ขอ(?:ทราบ|ถาม)|ต้องการให้)/.test(flat)) return false
    }
  }
  if (/[?？]/.test(flat)) return true
  if (/(ไหม|หรือไม่|อะไร|อย่างไร|แค่ไหน|กี่หน้า)(คะ|ครับ|ค่ะ)?\s*$/.test(flat)) return true
  if (/^(คุณ|ท่าน|ช่วย|กรุณา|โปรด|ขอ(?:ทราบ|ถาม)|ต้องการให้)/.test(flat)) return true
  if (/สนใจทำงานวิจัยเกี่ยวกับ|บอกเล่าถึง|สามารถบอก|ถามสั้น|ต้องการให้เขียน/.test(flat)) return true
  if (/^ขอกรอกส่วน\s*"/.test(flat)) return true
  if (/รอบแรกยังไม่รู้|ห้ามตอบเป็นบรรทัด|ห้ามลอกชื่อช่อง|แนบ choices/.test(flat)) return true
  if (/^(ยืนยันค่านี้|ปรับใหม่อีกแบบ|ไปข้อถัดไป|ยืนยันตามนี้)/.test(flat)) return true
  return false
}

/** ค่าที่ AI ลอกชื่อช่อง/ชื่อมหาวิทยาลัย/คำถามมาใส่ — ห้ามลงฟอร์ม */
function isEchoValue(value: string, field: FormField, fields: FormField[]): boolean {
  const raw = (value || '').replace(/\s+/g, ' ').trim()
  if (!raw) return true
  if (isIncompleteFormValue(raw)) return true
  if (isFormQuestionText(raw)) return true
  const key = normalize(raw)
  if (!key) return true
  if (key === normalize(field.label) || key === normalize(displayFieldLabel(field, fields))) return true
  if (fields.some((item) => key === normalize(item.label) || key === normalize(displayFieldLabel(item, fields)))) {
    return true
  }
  // ชื่อ มรอ. อย่างเดียวไม่ใช่ชื่อโครงการทั้งไทยและอังกฤษ
  if (/มหาวิทยาลัยราชภัฏอุตรดิตถ์|uttaradit\s*rajabhat/i.test(raw) && raw.length < 80) {
    return true
  }
  return false
}

/**
 * บรรทัดที่เป็น "ป้าย: ค่า"
 *
 * AI ตอบหลายช่องรวดเดียวเป็นรายการแบบนี้เสมอ
 *   - (ภาษาไทย): แอพผัก
 *   - **(ภาษาอังกฤษ)**: Vegetable App
 *   1. ชื่อโครงการ: ...
 * จึงตัดสัญลักษณ์หัวข้อกับตัวหนาออกก่อน แล้วค่อยแยกที่เครื่องหมายคั่นตัวแรก
 */
const LINE_RE = /^\s*(?:[-•*]|\d+[.)])?\s*(.+?)\s*[:：]\s*(.+?)\s*$/

/** ตัดของที่ไม่เกี่ยวกับการเทียบชื่อออก เหลือแต่ตัวอักษรกับตัวเลข */
const normalize = (text: string) =>
  (text || '')
    .replace(/\*\*/g, '')
    .replace(/[()（）\s.·,:："'"']/g, '')
    .toLowerCase()

/**
 * แกะคำตอบของ AI ออกเป็นค่ารายช่อง
 *
 * ปัญหาเดิม: AI ตอบมาทีเดียวสองสามค่า ("(ภาษาไทย): แอพผัก" กับ "(ภาษาอังกฤษ): Vegetable App")
 * แต่ปุ่มโอนลงฟอร์มยัดข้อความทั้งก้อน — รวมคำอธิบายกับคำชวนคุยท้ายข้อความ — ลงช่องเดียว
 * ผู้ใช้ได้ทั้งย่อหน้าไปนั่งอยู่ในช่องชื่อโครงการ
 *
 * ที่นี่จับคู่ป้ายในคำตอบกับป้ายของช่องในหัวข้อที่ล็อกไว้ ได้ค่าไหนตรงช่องไหนก็เสนอแยกเป็นปุ่ม
 * คืนรายการว่างเมื่อจับคู่ไม่ได้ ผู้เรียกจะได้ถอยไปใช้พฤติกรรมเดิม (ใส่ทั้งข้อความ)
 */
/**
 * ข้อความนี้เป็นก้อนที่ AI ยัดหลายช่องรวมกัน — ห้ามลงช่องเดียว
 * เช่น "ชื่อช่อง: ระยะเวลา... ค่า: 2 ปี ชื่อช่อง: วันที่เริ่มต้น ค่า: ..."
 */
export function looksLikeMultiFieldDump(text: string): boolean {
  const raw = String(text || '')
  if (!raw.trim()) return false
  const named = raw.match(/ชื่อช่อง\s*[:：]/g)
  if (named && named.length >= 2) return true
  // มีซองชื่อช่อง+ค่า อย่างน้อยหนึ่งชุด — ห้ามยัดทั้งซองลงช่อง (ต้องแกะค่าก่อน)
  if (/ชื่อช่อง\s*[:：]/.test(raw) && /ค่า\s*[:：]/.test(raw)) return true
  return false
}

export function parseAnswerPicks(text: string, fields: FormField[]): AnswerPick[] {
  if (!text || !fields.length) return []

  const byLabel = new Map<string, FormField>()
  const remember = (raw: string, field: FormField) => {
    const key = normalize(raw)
    if (!key) return
    if (byLabel.has(key) && byLabel.get(key)?.id !== field.id) byLabel.set(key, null as unknown as FormField)
    else if (!byLabel.has(key)) byLabel.set(key, field)
  }
  for (const field of fields) {
    remember(field.label, field)
    remember(displayFieldLabel(field, fields), field)
  }

  /** ไทย/อังกฤษ จากป้าย — ใช้จับคู่ชื่อโครงการ/คำสำคัญที่ป้ายสั้นกว่าช่องจริง */
  const langOf = (raw: string): 'th' | 'en' | null => {
    if (/อังกฤษ|english|\bEN\b/i.test(raw)) return 'en'
    if (/ไทย|thai|\bTH\b/i.test(raw)) return 'th'
    return null
  }

  /**
   * ตัดคำที่ฟอร์มแต่ละใบใส่ต่างกันในชื่อเดียวกัน
   * เช่น "ชื่อโครงการวิจัยเดี่ยว" กับ "ชื่อโครงการวิจัย" ที่ AI ตอบมา
   */
  const stemKey = (raw: string) =>
    normalize(raw).replace(/เดี่ยว|และนวัตกรรม|นวัตกรรม|keyword|keywords/gi, '')

  /**
   * หาช่องจากป้ายในคำตอบ
   *
   * AI มักตอบด้วยป้ายสั้นกว่าชื่อช่องจริง ("ชื่อโครงการวิจัย (ภาษาไทย)" แทน
   * "ชื่อโครงการวิจัยเดี่ยว (ภาษาไทย)") จึงยอมให้ตรงแบบลงท้าย / stem / ชนิด+ภาษา
   * แต่ต้องเข้าได้ช่องเดียวเท่านั้น เข้าได้หลายช่องคือเดาไม่ออก
   */
  const findField = (raw: string): FormField | undefined => {
    const key = normalize(raw)
    if (!key) return undefined
    const exact = byLabel.get(key)
    if (exact) return exact

    const near = fields.filter((field) => {
      const label = normalize(field.label)
      const shown = normalize(displayFieldLabel(field, fields))
      return label.endsWith(key) || shown.endsWith(key) || key.endsWith(label) || key.endsWith(shown)
    })
    if (near.length === 1) return near[0]

    const stem = stemKey(raw)
    if (stem) {
      const byStem = fields.filter((field) => {
        const label = stemKey(field.label)
        const shown = stemKey(displayFieldLabel(field, fields))
        return label === stem || shown === stem
      })
      if (byStem.length === 1) return byStem[0]
    }

    const lang = langOf(raw)
    if (!lang) return undefined
    const wantTitle = /ชื่อโครงการ/.test(raw)
    const wantKeyword = /คำสำคัญ|keyword/i.test(raw)
    // "(ภาษาไทย): ..." โดยไม่มีคำว่าชื่อโครงการ — ถ้าในหัวข้อนี้มีช่องภาษานั้นช่องเดียวให้จับได้
    const soft = fields.filter((field) => {
      const blob = `${field.label || ''} ${displayFieldLabel(field, fields)}`
      if (langOf(blob) !== lang) return false
      if (wantTitle) return /ชื่อโครงการ/.test(blob)
      if (wantKeyword) return /คำสำคัญ|keyword/i.test(blob)
      // ป้ายสั้นเหลือแต่ภาษาก็ได้ เมื่อในกลุ่มที่ส่งมามีช่องภาษานั้นช่องเดียว
      return true
    })
    return soft.length === 1 ? soft[0] : undefined
  }

  const pushPick = (
    picks: AnswerPick[],
    used: Set<string>,
    field: FormField,
    rawValue: string
  ) => {
    if (used.has(field.id)) return
    const value = cleanAnswerText(rawValue, {
      preserveParagraphs: /ช่องกรอกที่|วัตถุประสงค์|ความสำคัญ|ทฤษฎี|วรรณกรรม|วิธี|อ้างอิง|ประโยชน์|ขอบเขต|หลักการ|กรอบ/.test(
        field.label || ''
      )
    })
    if (!value || isEchoValue(value, field, fields)) return
    if (looksLikeMultiFieldDump(value)) return
    used.add(field.id)
    picks.push({
      fieldId: field.id,
      label: displayFieldLabel(field, fields),
      value
    })
  }

  /** บรรทัดนี้เป็นป้ายช่องใหม่หรือไม่ (รวมกรณี "ป้าย:" แล้วขึ้นบรรทัดใหม่เขียนค่า) */
  const matchLabelLine = (line: string): { field: FormField; inline: string } | null => {
    const found = LINE_RE.exec(line)
    if (found) {
      // ตัดคำนำ "ชื่อช่อง" ที่ AI ชอบพิมพ์ซ้ำ
      const label = found[1].replace(/^\s*ชื่อช่อง\s*/i, '').trim()
      const field = findField(label)
      if (!field) return null
      return { field, inline: found[2] }
    }
    // "ป้ายช่อง:" อย่างเดียว — ค่าอยู่บรรทัดถัดไป (หัวข้อเนื้อหาหน้า ๆ มักเป็นแบบนี้)
    const labelOnly = /^\s*(?:[-•*]|\d+[.)])?\s*(.+?)\s*[:：]\s*$/.exec(line)
    if (!labelOnly) return null
    const label = labelOnly[1].replace(/^\s*ชื่อช่อง\s*/i, '').trim()
    const field = findField(label)
    if (!field) return null
    return { field, inline: '' }
  }

  const picks: AnswerPick[] = []
  const used = new Set<string>()

  // รูปแบบก้อนเดียว: "ชื่อช่อง: A ค่า: 1" / "1. ชื่อช่อง: A\n2. ค่า: …" — แยกก่อนไล่ทีละบรรทัด
  const dumpRe =
    /(?:^|\n)\s*(?:\d+[.)]\s*)?ชื่อช่อง\s*[:：]\s*([^:：\n]+?)\s*(?:\n\s*)?(?:\d+[.)]\s*)?ค่า\s*[:：]\s*/gi
  const dumpMatches = [...String(text || '').matchAll(dumpRe)]
  if (dumpMatches.length >= 1) {
    for (let d = 0; d < dumpMatches.length; d += 1) {
      const match = dumpMatches[d]
      const label = String(match[1] || '').replace(/^\s*ชื่อช่อง\s*/i, '').trim()
      const start = (match.index || 0) + match[0].length
      const end = d + 1 < dumpMatches.length ? (dumpMatches[d + 1].index || text.length) : text.length
      const rawValue = text
        .slice(start, end)
        .replace(/\s*(?:\d+[.)]\s*)?ชื่อช่อง\s*[:：][\s\S]*$/i, '')
        .replace(/\n\s*```[\s\S]*$/m, '')
        .trim()
      const field = findField(label)
      if (field) pushPick(picks, used, field, rawValue)
    }
    if (picks.length) return picks
  }

  const lines = text.replace(/\r\n/g, '\n').split('\n')
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    // จบเมื่อเจอบล็อก choices / formfields
    if (/^\s*```(?:choices|formfields|formtable)/i.test(line)) break

    const matched = matchLabelLine(line)
    if (!matched || used.has(matched.field.id)) {
      i += 1
      continue
    }

    const chunks: string[] = []
    if (matched.inline.trim()) chunks.push(matched.inline.trim())
    i += 1
    // เก็บบรรทัดต่อเนื่องเป็นค่าของช่องนี้ จนถึงป้ายช่องถัดไปหรือบล็อกระบบ
    while (i < lines.length) {
      const next = lines[i]
      if (/^\s*```(?:choices|formfields|formtable)/i.test(next)) break
      if (matchLabelLine(next)) break
      chunks.push(next)
      i += 1
    }

    pushPick(picks, used, matched.field, chunks.join('\n').trim())
  }
  return picks
}

/**
 * แกะตัวเลือกคู่ภาษาจากข้อความ choice เดียว
 *
 * รูปแบบที่รองรับ:
 * - "ชื่อไทย || English title"
 * - "ไทย: ... | อังกฤษ: ..."
 * - "ชื่อโครงการวิจัย (ภาษาไทย): ... || ชื่อโครงการวิจัย (ภาษาอังกฤษ): ..."
 * - สองบรรทัด ป้าย: ค่า
 */
/**
 * แยก "ชื่อไทย (English Title)" ที่ AI ชอบยัดในบรรทัดเดียว
 * คืน null ถ้าไม่ใช่รูปแบบนี้
 */
export function splitInlineThaiEnglish(text: string): { thai: string; english: string } | null {
  const raw = String(text || '').replace(/\s+/g, ' ').trim()
  if (!raw || !/[ก-๙]/.test(raw) || !/[A-Za-z]/.test(raw)) return null
  // ใช้วงเล็บท้ายสุด — กันชื่อไทยมีวงเล็บย่อย และรองรับชื่ออังกฤษยาว
  const open = raw.lastIndexOf('(')
  const close = raw.lastIndexOf(')')
  if (open < 8 || close <= open) return null
  const thai = raw
    .slice(0, open)
    .replace(/^ชื่อโครงการ(?:วิจัย)?[^:：]*[:：]\s*/i, '')
    .trim()
  const english = raw.slice(open + 1, close).replace(/\s+/g, ' ').trim()
  if (((thai.match(/[ก-๙]/g) || []).length < 8) || english.length < 8) return null
  if (!/^[A-Za-z]/.test(english) || ((english.match(/[A-Za-z]/g) || []).length < 8)) return null
  // ฝั่งอังกฤษต้องไม่มีไทยปน
  if (((english.match(/[ก-๙]/g) || []).length) > 0) return null
  return { thai, english }
}

export function parseLangPairFromText(text: string, fields: FormField[]): AnswerPick[] {
  const raw = String(text || '').replace(/\r\n/g, '\n').trim()
  if (!raw || fields.length < 2) return []

  // มีป้ายช่องครบ — ใช้ตัวแกะมาตรฐาน แล้วแยกไทย(อังกฤษ) ในค่าถ้ายังปน
  const labeled = parseAnswerPicks(raw.replace(/\s*\|\|\s*/g, '\n').replace(/\s*\|\s*/g, '\n'), fields)
  const hasTh = labeled.some((pick) => /ไทย|thai|\bTH\b/i.test(pick.label))
  const hasEn = labeled.some((pick) => /อังกฤษ|english|\bEN\b/i.test(pick.label))
  if (hasTh && hasEn) {
    return labeled.map((pick) => {
      if (!/ไทย|thai|\bTH\b/i.test(pick.label)) return pick
      const split = splitInlineThaiEnglish(pick.value)
      return split ? { ...pick, value: split.thai } : pick
    })
  }

  const thaiField =
    fields.find((field) => /ไทย|thai|\bTH\b/i.test(field.label || '') && !/อังกฤษ|english/i.test(field.label || '')) ||
    fields.find((field) => /ไทย|thai|\bTH\b/i.test(displayFieldLabel(field, fields)))
  const englishField =
    fields.find((field) => /อังกฤษ|english|\bEN\b/i.test(field.label || '')) ||
    fields.find((field) => /อังกฤษ|english|\bEN\b/i.test(displayFieldLabel(field, fields)))
  if (!thaiField || !englishField) return []

  const splitPair = (left: string, right: string): AnswerPick[] => {
    const a = stripCjk(cleanAnswerText(left))
    const b = stripCjk(cleanAnswerText(right))
    if (!a || !b) return []
    if (isFormQuestionText(a) || isFormQuestionText(b)) return []
    const aThai = ((a.match(/[ก-๙]/g) || []).length) >= ((a.match(/[A-Za-z]/g) || []).length)
    const thaiVal = aThai ? a : b
    let engVal = aThai ? b : a
    // ฝั่งอังกฤษต้องเป็น Latin เป็นหลัก — ถ้ายังมีจีนหรือไม่มีตัวอักษรอังกฤษ ให้ตัดทิ้ง
    engVal = stripCjk(engVal)
    if (!/[A-Za-z]/.test(engVal) || containsCjk(engVal)) return []
    return [
      { fieldId: thaiField.id, label: displayFieldLabel(thaiField, fields), value: thaiVal },
      { fieldId: englishField.id, label: displayFieldLabel(englishField, fields), value: engVal }
    ]
  }

  // "ชื่อไทย (English Title)" ในบรรทัดเดียว — รูปแบบที่พบบ่อยสุด
  const inline = splitInlineThaiEnglish(raw.replace(/^ชื่อโครงการ[^:：]*[:：]\s*/i, ''))
  if (inline) return splitPair(inline.thai, inline.english)
  for (const line of raw.split('\n').map((item) => item.trim()).filter(Boolean)) {
    const fromLine = splitInlineThaiEnglish(line.replace(/^[-•*\d.)\s]+/, '').replace(/^ชื่อโครงการ[^:：]*[:：]\s*/i, ''))
    if (fromLine) return splitPair(fromLine.thai, fromLine.english)
  }

  // "ไทย: ... | อังกฤษ: ..." หรือสลับฝั่ง
  const tagged = raw.match(
    /(?:ไทย|thai|th)\s*[:：]\s*(.+?)\s*[|｜/]\s*(?:อังกฤษ|english|en)\s*[:：]\s*(.+)$/i
  ) || raw.match(
    /(?:อังกฤษ|english|en)\s*[:：]\s*(.+?)\s*[|｜/]\s*(?:ไทย|thai|th)\s*[:：]\s*(.+)$/i
  )
  if (tagged) {
    const firstIsThai = /ไทย|thai|th/i.test(tagged[0].slice(0, 12))
    return firstIsThai ? splitPair(tagged[1], tagged[2]) : splitPair(tagged[2], tagged[1])
  }

  // แยกด้วย || หรือ | ตรงกลาง
  const parts = raw.split(/\s*\|\|\s*/).filter(Boolean)
  if (parts.length === 2) return splitPair(parts[0], parts[1])
  const pipe = raw.split(/\s*\|\s*/).filter(Boolean)
  if (pipe.length === 2) return splitPair(pipe[0], pipe[1])

  // สองบรรทัดไม่มีป้าย — บนไทย ล่างอังกฤษ (หรือสลับตามสคริปต์)
  const lines = raw.split('\n').map((line) => line.trim()).filter(Boolean)
  if (lines.length === 2 && !lines.some((line) => /[:：]/.test(line))) {
    return splitPair(lines[0], lines[1])
  }

  return []
}

/** ตัวเลือกนี้มีทั้งไทยและอังกฤษครบคู่หรือยัง */
export function isBilingualChoice(text: string, fields: FormField[]): boolean {
  return parseLangPairFromText(text, fields).length >= 2
}

/**
 * ดึงค่าที่จะใส่ลงหัวข้อจากข้อความบอทตอนกดยืนยัน
 *
 * AI มักตอบ "ชื่อโครงการ: ..." ไทยอย่างเดียว หรือคู่ || — ต้องจับให้ได้
 * ไม่งั้นกดยืนยันแล้ววน "ยังใส่ลงเอกสารไม่ได้"
 */
export function extractScopedValuesFromReply(reply: string, fields: FormField[]): AnswerPick[] {
  if (!reply || !fields.length) return []

  const pair = parseLangPairFromText(reply, fields)
  if (pair.length >= 2) return pair

  const cleaned = String(reply || '')
    .replace(/```(?:choices|formfields|formtable|edit_docx)[\s\S]*?```/gi, '')
    .replace(/\r\n/g, '\n')
  const plain = cleaned.replace(/\*\*/g, '').trim()

  const labeled = parseAnswerPicks(plain.replace(/\s*\|\|\s*/g, '\n'), fields)
  if (labeled.length) return labeled

  // ลองทีละ choice ในบล็อก choices
  const choiceBlock = /```choices\s*([\s\S]*?)```/i.exec(reply)?.[1] || ''
  try {
    const parsed = JSON.parse(choiceBlock.trim()) as unknown
    if (Array.isArray(parsed)) {
      for (const item of parsed) {
        const fromChoice = parseLangPairFromText(String(item || ''), fields)
        if (fromChoice.length >= 2) return fromChoice
      }
    }
  } catch {
    /* ไม่ใช่ JSON — ข้าม */
  }

  const thaiField =
    fields.find((field) => /ไทย|thai|\bTH\b/i.test(field.label || '') && !/อังกฤษ|english/i.test(field.label || '')) ||
    fields.find((field) => /ชื่อโครงการ/.test(field.label || '') && !/อังกฤษ|english/i.test(field.label || ''))
  const engField =
    fields.find((field) => /อังกฤษ|english|\bEN\b/i.test(field.label || '')) ||
    fields.find((field) => /ชื่อโครงการ/.test(field.label || '') && /อังกฤษ|english/i.test(field.label || ''))

  const picks: AnswerPick[] = []
  const push = (field: FormField | undefined, raw: string) => {
    if (!field) return
    let value = cleanAnswerText(raw)
    if (!value || isFormQuestionText(value) || isEchoValue(value, field, fields)) return
    // กันยัด "ไทย (English)" ทั้งก้อนลงช่องไทย
    const inline = splitInlineThaiEnglish(value)
    if (inline) {
      if (field.id === thaiField?.id) value = inline.thai
      else if (field.id === engField?.id) value = inline.english
      else if (/ไทย|thai/i.test(field.label || '')) value = inline.thai
      else if (/อังกฤษ|english/i.test(field.label || '')) value = inline.english
      if (inline && field.id === thaiField?.id && engField) {
        if (!picks.some((pick) => pick.fieldId === engField.id)) {
          picks.push({
            fieldId: engField.id,
            label: displayFieldLabel(engField, fields),
            value: inline.english
          })
        }
      }
    } else if (/ไทย|thai/i.test(field.label || '') && /[A-Za-z]{8,}/.test(value)) {
      // ตัดหางอังกฤษที่ปนมาโดยไม่มีวงเล็บ
      value = value.replace(/\s+[A-Za-z][A-Za-z0-9 ,./&'\-–—:]{10,}\s*$/, '').trim()
    }
    if (!value) return
    if (picks.some((pick) => pick.fieldId === field.id)) return
    picks.push({ fieldId: field.id, label: displayFieldLabel(field, fields), value })
  }

  // สแกนทั้งข้อความหา "ไทย (English)" ก่อน — ตรงกับที่ AI ตอบในแชท
  for (const line of plain.split('\n').map((item) => item.trim()).filter(Boolean)) {
    const inline = splitInlineThaiEnglish(
      line.replace(/^[-•*\d.)\s]+/, '').replace(/^ชื่อโครงการ[^:：]*[:：]\s*/i, '')
    )
    if (inline) {
      push(thaiField, inline.thai)
      push(engField, inline.english)
      if (picks.length >= 2) return picks
    }
  }

  // "ชื่อโครงการ: ..." / "ชื่อโครงการวิจัย (ภาษาไทย): ..."
  const thaiLine =
    plain.match(/ชื่อโครงการ(?:วิจัย)?(?:เดี่ยว)?\s*(?:[(（]?\s*(?:ภาษา)?\s*ไทย\s*[)）])?\s*[:：]\s*(.+)/i)?.[1] ||
    plain.match(/(?:^|\n)\s*[(（]?\s*(?:ภาษา)?\s*ไทย\s*[)）]?\s*[:：]\s*(.+)/im)?.[1]
  if (thaiLine) {
    push(thaiField, thaiLine.split('\n')[0])
  }

  const engLine =
    plain.match(/ชื่อโครงการ(?:วิจัย)?(?:เดี่ยว)?\s*(?:[(（]?\s*(?:ภาษา)?\s*อังกฤษ\s*[)）])?\s*[:：]\s*(.+)/i)?.[1] ||
    plain.match(/(?:^|\n)\s*[(（]?\s*(?:ภาษา)?\s*อังกฤษ\s*[)）]?\s*[:：]\s*(.+)/im)?.[1] ||
    plain.match(/(?:English(?:\s*title)?|EN)\s*[:：]\s*(.+)/i)?.[1]
  if (engLine) {
    push(engField, stripCjk(engLine.split('\n')[0]))
  }

  // ยังไม่มีไทย — เอาบรรทัดภาษาไทยยาวแรกที่ไม่ใช่คำถาม
  if (!picks.some((pick) => pick.fieldId === thaiField?.id)) {
    const line = plain
      .split('\n')
      .map((item) => item.replace(/^[-•*\d.)\s]+/, '').trim())
      .find(
        (item) =>
          ((item.match(/[ก-๙]/g) || []).length >= 12) &&
          !/ยืนยัน|ต้องการ|ปรับใหม่|ไปข้อ|ครับ|ค่ะ|เสนอ|เลือก/.test(item)
      )
    if (line) push(thaiField, line.replace(/^ชื่อโครงการ[^:：]*[:：]\s*/i, ''))
  }

  if (picks.length >= 2) return picks
  if (picks.length === 1) return picks
  return parseLangPairFromText(plain, fields)
}

/** ตัดป้ายช่องออก เหลือแต่ค่า สำหรับโชว์บนปุ่ม Choice */
function stripChoiceLabel(raw: string): string {
  return String(raw || '')
    .replace(/^\s*(?:ชื่อช่อง\s*[:：]\s*)?/i, '')
    .replace(
      /^\s*(?:ชื่อโครงการวิจัย(?:เดี่ยว)?|คำสำคัญ|keywords?)\s*[(（]?\s*(?:ภาษา)?\s*(?:ไทย|อังกฤษ|thai|english|TH|EN)\s*[)）]?\s*[:：]\s*/i,
      ''
    )
    .replace(/^\s*[(（]?\s*(?:ภาษา)?\s*(?:ไทย|อังกฤษ|thai|english|TH|EN)\s*[)）]?\s*[:：]\s*/i, '')
    .trim()
}

/**
 * แยกข้อความ choice เป็นไทย/อังกฤษ สำหรับแสดงผล
 * คืน null ถ้าไม่ใช่คู่ภาษา
 */
export function splitBilingualChoice(text: string): { thai: string; english: string } | null {
  const raw = stripCjk(String(text || '')).trim()
  if (!raw || containsCjk(raw)) return null

  if (/\|\|/.test(raw)) {
    const [left, right] = raw.split(/\s*\|\|\s*/, 2)
    const a = stripChoiceLabel(left || '')
    const b = stripChoiceLabel(right || '')
    if (!a || !b) return null
    const aThai = ((a.match(/[ก-๙]/g) || []).length) >= ((a.match(/[A-Za-z]/g) || []).length)
    const thai = aThai ? a : b
    const english = stripCjk(aThai ? b : a)
    if (!thai || !english || !/[A-Za-z]/.test(english)) return null
    return { thai, english }
  }

  // "ไทย: ... | อังกฤษ: ..."
  const tagged = raw.match(
    /(?:ไทย|thai|th)\s*[:：]\s*(.+?)\s*[|｜/]\s*(?:อังกฤษ|english|en)\s*[:：]\s*(.+)$/i
  )
  if (tagged) {
    const thai = stripChoiceLabel(tagged[1])
    const english = stripChoiceLabel(tagged[2])
    if (thai && english) return { thai, english }
  }

  return null
}

/**
 * ดึงบรรทัดตัวเลือกคู่ภาษาจากเนื้อคำตอบ AI
 *
 * AI มักเขียนไทย+อังกฤษในเนื้อความเป็น "1. ชื่อไทย || English"
 * แต่บล็อก ```choices``` ใส่แค่ชื่อไทย — ปุ่มเลยโชว์ภาษาเดียว
 */
export function extractBilingualChoiceLines(text: string): string[] {
  if (!text) return []
  const options: string[] = []
  const body = String(text)
    .replace(/```(?:choices|formfields|formtable|edit_docx)[\s\S]*?```/gi, '')
    .replace(/\r\n/g, '\n')

  for (const line of body.split('\n')) {
    const found = /^\s*(?:[-•*]|\d+[.)])\s*(.+?)\s*$/.exec(line)
    if (!found) continue
    // ตัดอักษรจีนออกก่อน แล้วค่อยรับเป็นตัวเลือก
    const value = stripCjk(found[1].replace(/\*\*/g, '')).trim()
    if (!value || !/\|\|/.test(value) || containsCjk(value)) continue
    const [left, right] = value.split(/\s*\|\|\s*/)
    if (!left?.trim() || !right?.trim()) continue
    const hasThai = /[ก-๙]/.test(left + right)
    const hasLatin = /[A-Za-z]/.test(left + right)
    if (!hasThai || !hasLatin) continue
    if (!options.includes(value)) options.push(value)
  }
  return options.slice(0, 3)
}

/**
 * สร้างรายการ choices สำหรับหัวข้อคู่ภาษา
 *
 * ใช้บรรทัดไทย||อังกฤษจากเนื้อความเป็นหลัก ถ้า choices จาก AI เป็นภาษาเดียว
 * จะจับคู่จากเนื้อความ — กดปุ่มแล้วได้ทั้งสองภาษา
 */
export function resolveLangPairChoices(
  messageText: string,
  rawChoices: string[] | null | undefined,
  fields: FormField[]
): string[] {
  const fromBody = extractBilingualChoiceLines(messageText)
  if (fromBody.length >= 2) return fromBody

  const source = (rawChoices || [])
    .map((item) => stripCjk(String(item || '')).trim())
    .filter((item) => item && !containsCjk(item))
  if (!source.length) return fromBody

  const enriched = source.map((choice) => {
    if (isBilingualChoice(choice, fields)) return choice
    const thaiKey = choice.split(/\s*\|\|\s*/)[0].trim()
    const hit = fromBody.find((line) => {
      const left = line.split(/\s*\|\|\s*/)[0].trim()
      return left === thaiKey || left.includes(thaiKey) || thaiKey.includes(left)
    })
    return hit || choice
  })

  const bilingual = enriched.filter((choice) => isBilingualChoice(choice, fields) && !containsCjk(choice))
  if (bilingual.length >= 2) return bilingual.slice(0, 3)
  if (fromBody.length) return fromBody
  return enriched.filter((choice) => !containsCjk(choice)).slice(0, 3)
}

/** บรรทัดที่เป็นรายการตัวเลือก เช่น "1. SmartHome AI" หรือ "- แอพผัก" */
const OPTION_RE = /^\s*(?:[-•*]|\d+[.)])\s*(.+?)\s*$/

/**
 * แกะ "ไอเดียให้เลือก" ที่ AI เสนอมาเป็นรายการ
 *
 * ตอนผู้ใช้ยังคิดไม่ออก AI จะเสนอมาเป็นข้อ ๆ ("1. SmartHome AI / 2. HealthWatch AI")
 * ซึ่งไม่มีชื่อช่องกำกับ parseAnswerPicks จึงจับไม่ได้ ผู้ใช้ต้องพิมพ์ชื่อที่เลือกซ้ำเอง
 * ที่นี่เก็บเฉพาะข้อที่สั้นพอจะเป็นค่าในช่อง ไม่ใช่ประโยคอธิบายที่บังเอิญขึ้นต้นด้วยขีด
 *
 * ต้องมีอย่างน้อยสองข้อถึงจะนับว่าเป็นตัวเลือกให้เลือก ข้อเดียวคือการยกตัวอย่างเฉย ๆ
 */
export function parseAnswerOptions(text: string): string[] {
  if (!text) return []

  const options: string[] = []
  for (const line of text.split(/\r?\n/)) {
    const found = OPTION_RE.exec(line)
    if (!found) continue
    // บรรทัดที่มี "ป้าย: ค่า" เป็นของ parseAnswerPicks ไม่ใช่ตัวเลือกลอย ๆ
    if (/[:：]/.test(found[1])) continue
    const value = cleanAnswerText(found[1].replace(/\*\*/g, ''))
    // ยาวเกินนี้คือคำอธิบาย ไม่ใช่ค่าที่จะกรอกลงช่อง
    if (!value || value.length > 120) continue
    if (isFormQuestionText(value)) continue
    if (/^(ครึ่งหน้า|1\s*หน้า|1\s*[-–—]\s*2\s*หน้า|1\s*[-–—]\s*3\s*หน้า|1-2\s*หน้า|1-3\s*หน้า)$/i.test(value)) {
      continue
    }
    if (!options.includes(value)) options.push(value)
  }
  return options.length >= 2 ? options : []
}
