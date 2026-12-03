import type { FormField } from '../../types'
import { groupTableFields } from '../../utils/formTables'

/**
 * แปลงช่องกรอกในเอกสารเป็นคำถามสำหรับถามผู้ใช้ในห้องแชท
 *
 * ชื่อช่องที่ตัวสแกนคืนมาเป็นข้อความในเอกสารดิบ ๆ ("ส่วนราชการ คณะ/หน่วยงาน")
 * ขึ้นเป็นคำถามเฉย ๆ ผู้ใช้ต้องเดาเองว่าต้องตอบอะไร จึงแปลงเป็นประโยคคำถามก่อน
 * แล้วรวมช่องที่อยู่ติดกันในเอกสารเป็นหัวข้อเดียว ไม่งั้นจะได้คำถาม 39-75 ข้อต่อใบ
 */

/** ตัวเลือกในฟอร์มราชการเขียนแบบ "( ) ก  ( ) ข" */
const OPTION_RE = /\(\s*\)\s*([^()]{1,40})/g

/** ชนิดข้อมูลที่เดาได้จากชื่อช่อง ใช้ทั้งตั้งคำถามและหาตัวเลือกซ้ำ */
export type FieldKindGuess =
  | 'date' | 'year' | 'money' | 'person' | 'unit' | 'phone' | 'duration' | 'other'

const KIND_WORDS: [FieldKindGuess, string[]][] = [
  ['date', ['วันที่', 'ลงวันที่']],
  ['year', ['พ.ศ', 'ปีงบประมาณ', 'ประจำปี']],
  ['money', ['บาท', 'งบประมาณ', 'จำนวนเงิน']],
  ['person', ['ข้าพเจ้า', 'ชื่อ-สกุล', 'หัวหน้าโครงการ', 'นักวิจัย', 'ผู้เสนอ', 'คณบดี']],
  ['unit', ['ส่วนราชการ', 'หน่วยงาน', 'สังกัด', 'คณะ']],
  ['phone', ['โทร']],
  ['duration', ['ระยะเวลา', 'งวดที่']]
]

export function guessKind(field: FormField): FieldKindGuess {
  const label = field.label || ''
  for (const [kind, words] of KIND_WORDS) {
    if (words.some((word) => label.includes(word))) return kind
  }
  return 'other'
}

/** หัวข้อที่มักใส่แผนภาพ/รูปประกอบ (ขอบเขต กรอบแนวคิด ฯลฯ) */
export function isDiagramTopic(topic: { title: string; fields?: FormField[] }): boolean {
  const blob = `${topic.title} ${(topic.fields || []).map((f) => f.label || '').join(' ')}`
  return /ขอบเขต|กรอบแนวคิด|แผนภาพ|conceptual\s*framework|framework\s*diagram|แผนภูมิ/i.test(blob)
}

/** ตัวเลือกที่พิมพ์ไว้ในฟอร์มเอง */
function optionsInDocument(field: FormField): string[] {
  const blob = `${field.label || ''} ${field.context || ''}`
  const found: string[] = []
  for (const match of blob.matchAll(OPTION_RE)) {
    // ตัดจุดไข่ปลาที่เป็นช่องกรอกท้ายตัวเลือกทิ้ง เหลือแต่ตัวคำ
    const text = match[1].replace(/[.…_\s]+$/, '').trim()
    if (text && text.length <= 30 && !found.includes(text)) found.push(text)
  }
  return found.length >= 2 ? found : []
}

/** ประโยคคำถามของช่องนี้ — ถ้าชื่อช่องยาวอยู่แล้วก็ใช้ตามนั้น ไม่ต้องดัดให้เยิ่นเย้อ */
export function toQuestion(field: FormField): string {
  const label = (field.label || '')
    // ช่องติ๊กในฟอร์มเขียนเป็น "( ) เป็นไปตามแผน ( ) ล่าช้ากว่าแผน"
    // วงเล็บเปล่าไม่มีความหมายตอนอ่านเป็นคำถาม และตัวเลือกไปอยู่ในปุ่มแนะนำแล้ว
    .replace(/\(\s*\)/g, ' ')
    .replace(/[.…_]{3,}/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (!label) return 'กรอกข้อมูลส่วนนี้'
  if (optionsInDocument(field).length) return `เลือก: ${label}`

  switch (guessKind(field)) {
    case 'date':
      // ป้ายมีคำว่าวันที่อยู่แล้ว ไม่ต้องต่อ "วันที่เท่าไร" — ชื่อหัวข้อจะยาวและดูมั่ว
      return /วันที่|เดือน|พ\.?\s*ศ/.test(label) ? label : `${label} — วันที่เท่าไร`
    case 'year':
      return /ปี|พ\.?\s*ศ/.test(label) ? label : `${label} — ปีอะไร`
    case 'money':
      return `${label} — เป็นเงินเท่าไร`
    case 'person':
      return `${label} — ชื่ออะไร`
    case 'unit':
      return `${label} — สังกัดไหน`
    case 'phone':
      return `${label} — เบอร์อะไร`
    default:
      return label
  }
}

// ---------------------------------------------------------------------------
// แตกช่องกรอกในเอกสารเป็น "หัวข้อคำถาม" สำหรับถามผู้ใช้ในห้องแชท
// ---------------------------------------------------------------------------

/** กี่ช่องต่อหนึ่งหัวข้อ — มากกว่านี้หัวข้อเดียวจะกินเนื้อหาหลายเรื่องปนกัน */
const PER_TOPIC = 4

/** ย่อหน้าห่างกันเกินนี้ถือว่าคนละส่วนของเอกสาร ต้องแยกเป็นหัวข้อใหม่ */
const PARAGRAPH_GAP = 2

/** ยอมให้หัวข้อโตเกินเพดานได้เท่านี้ ตอนยุบกลุ่มที่ตั้งชื่อไม่ได้เข้ามารวม */
const MERGE_SLACK = 1

/** ช่องที่เป็นบรรทัดต่อของหัวข้อเดิม ไม่ใช่หัวข้อใหม่ */
const GENERIC_LABEL = /^ช่องกรอกที่\s*\d+$/

/**
 * หัวข้อใหม่ในแบบฟอร์มราชการมักขึ้นต้นด้วยเลขข้อ / ดอกจันบังคับ
 * ถ้าไม่แยกตรงนี้ วงฟ้าจะคร่อมหลายข้อ (เช่น สวพ.01 FF รวมงบหลายช่องเป็นก้อนเดียว)
 */
const SECTION_HEAD_RE = /^\s*(?:\*+\s*)?(?:\d+|[๐-๙]+)(?:\.\d+)*[.)]?\s+/

/**
 * ป้ายที่บอกแค่ "รูปแบบของค่า" ไม่ได้บอกว่าเป็นเรื่องอะไร
 *
 * "(ภาษาไทย)" ใช้เป็นชื่อหัวข้อไม่ได้ เพราะมีทั้งชื่อโครงการ คำสำคัญ และสาขาวิจัย
 * ที่ใช้ป้ายเดียวกัน ถ้าตั้งเป็นชื่อหัวข้อ ทั้งผู้ใช้และ AI จะไม่รู้ว่ากำลังกรอกเรื่องอะไรอยู่
 * ต้องข้ามไปใช้ข้อความหัวข้อจริงที่อยู่เหนือช่องแทน
 */
const FORMAT_ONLY_LABEL = /^[(（]?\s*(ภาษา)?\s*(ไทย|อังกฤษ|thai|english)\s*[)）]?$/i

/** ช่องชื่อโครงการภาษาไทย — พอพิมพ์เสร็จให้ AI เอาชื่อนี้ไปหาข้อมูลต่อ */
export function isProjectTitleField(field: { label?: string; context?: string } | null | undefined): boolean {
  if (!field) return false
  const label = field.label || ''
  const blob = `${label} ${field.context || ''}`
  if (!/ชื่อโครงการ/.test(blob)) return false
  if (/อังกฤษ|english/i.test(label)) return false
  return /ไทย|thai/i.test(label) || /ชื่อโครงการ/.test(label)
}

/** ป้ายคู่ภาษา — รวม (TH)/(EN) ของทุนส่วนตัว ไม่ใช่แค่ (ภาษาไทย)/(ภาษาอังกฤษ) */
const LANG_TAG = /\s*[(（]?\s*(?:ภาษา)?\s*(?:ไทย|อังกฤษ|thai|english|TH|EN)\s*[)）]?\s*$/i

/**
 * ชื่อช่องที่โชว์ให้คนกับ AI อ่าน
 *
 * ทุนส่วนตัวเคยสแกนช่องอังกฤษผิดเป็น "มหาวิทยาลัยราชภัฏอุตรดิตถ์ (ภาษาอังกฤษ)"
 * ถ้าส่งป้ายนั้นเข้าแชท AI จะเอาชื่อ มรอ. ไปใส่เป็นชื่อโครงการ
 */
export function displayFieldLabel(field: FormField, siblings: FormField[] = []): string {
  let label = (field.label || '').replace(/\s+/g, ' ').trim()
  if (!label) return field.id
  // กันป้ายผิดจากสแกน/ฟอนต์ที่อ่าน EN เป็น CN — คำสำคัญต้องเป็น TH/EN เท่านั้น
  if (/คำสำคัญ|keyword/i.test(label)) {
    label = label.replace(/\(\s*CN\s*\)/gi, '(EN)').replace(/\bCN\b/g, 'EN')
  }
  const isEnglish = /อังกฤษ|english|\bEN\b/i.test(label)
  const looksUniversity = /^มหาวิทยาลัย/.test(label) || /ราชภัฏอุตรดิตถ์/.test(label)
  if (isEnglish && (looksUniversity || FORMAT_ONLY_LABEL.test(label))) {
    const thai = siblings.find((item) => item.id !== field.id && isProjectTitleField(item))
    if (thai) {
      const base = (thai.label || '').replace(LANG_TAG, '').trim() || 'ชื่อโครงการวิจัย'
      return `${base} (ภาษาอังกฤษ)`
    }
    if (looksUniversity || FORMAT_ONLY_LABEL.test(label)) {
      return 'ชื่อโครงการวิจัย (ภาษาอังกฤษ)'
    }
  }
  return label
}

/** หัวข้อนี้คือคู่ชื่อโครงการไทย/อังกฤษ */
export function isProjectTitleTopic(fields: FormField[]): boolean {
  return fields.some((field) => isProjectTitleField(field))
}

/** ช่องชื่อโครงการภาษาอังกฤษในกลุ่มเดียวกับช่องไทย */
export function isProjectTitleEnglishField(field: { label?: string; context?: string } | null | undefined): boolean {
  if (!field) return false
  const label = field.label || ''
  const blob = `${label} ${field.context || ''}`
  // ป้ายเต็ม หรือป้ายสั้น "(ภาษาอังกฤษ)" ที่ context/หัวข้อบอกว่าเป็นชื่อโครงการ
  if (/อังกฤษ|english|\bEN\b/i.test(label)) {
    if (/ชื่อโครงการ/.test(blob)) return true
    if (FORMAT_ONLY_LABEL.test(label.trim()) && /ชื่อโครงการ/.test(field.context || '')) return true
  }
  return false
}

/**
 * ป้ายไทย/อังกฤษตามช่องจริงของใบนั้น
 *
 * แต่ละใบตั้งชื่อช่องไม่เหมือนกัน ("ชื่อโครงการวิจัยเดี่ยว" / "ชื่อโครงการวิจัย")
 * ถ้าสั่ง AI ด้วยป้ายกลาง ๆ จับคู่ลงช่องพลาด ค่าไม่ลงเอกสาร
 */
export function projectTitlePairLabels(fields: FormField[]): { thai: string; english: string } {
  const thai = fields.find((field) => isProjectTitleField(field))
  const english =
    fields.find((field) => isProjectTitleEnglishField(field)) ||
    fields.find((field) => /อังกฤษ|english|\bEN\b/i.test(field.label || ''))
  return {
    thai: thai ? displayFieldLabel(thai, fields) : 'ชื่อโครงการวิจัย (ภาษาไทย)',
    english: english ? displayFieldLabel(english, fields) : 'ชื่อโครงการวิจัย (ภาษาอังกฤษ)'
  }
}

/** บรรทัดต่อของหัวข้อเนื้อหา — ไม่บังคับต้องมีค่าถึงจะไปข้อถัดไปได้ */
export function isContinuationField(field: { label?: string } | null | undefined): boolean {
  return /^ช่องกรอกที่\s*\d+$/.test(field?.label || '')
}

/**
 * ช่องที่ต้องมีค่าถึงถือว่าหัวข้อนี้ตอบเสร็จ
 *
 * ทุนส่วนตัวมี textarea ต่อท้ายหัวข้อเป็น "ช่องกรอกที่ N" ว่าง ๆ
 * ถ้าบังคับครบทุกช่อง วงฟ้าจะค้างข้อเดิมตลอดแม้ตอบช่องหลักแล้ว
 */
export function topicCompletionFieldIds(fields: FormField[]): string[] {
  // แผนหลายปีรวมเป็นข้อเดียว — ถือว่าครบเมื่อปีแรกมีค่าพอ ไม่งั้นค้างรอกรอกปี 2-6
  const tableCells = fields.filter((field) => field.kind === 'cell' || field.in_table)
  if (tableCells.length > 20 && /แผน|เดือน|ร้อยละ|กิจกรรม/.test(fields.map((f) => f.label || '').join(' '))) {
    return tableCells.slice(0, 15).map((field) => field.id)
  }
  const primary = fields.filter((field) => !isContinuationField(field))
  return (primary.length ? primary : fields).map((field) => field.id)
}

/** หัวข้อหนึ่งข้อ = ช่องกรอกกลุ่มหนึ่งที่อยู่ติดกันในเอกสาร */
export interface FormTopic {
  title: string
  fields: FormField[]
}

/**
 * ข้อความนี้ใช้เป็นชื่อหัวข้อได้ไหม
 *
 * label ที่ตัวสแกนคืนมาบางอันเป็นเศษเครื่องหมายล้วน เช่น "(" หรือ "๑."
 * ซึ่งขึ้นเป็นคำถามแล้วผู้ใช้อ่านไม่รู้เรื่องว่าถามอะไร
 */
function isUsableTitle(text: string): boolean {
  if (!text || GENERIC_LABEL.test(text)) return false
  if (FORMAT_ONLY_LABEL.test(text.trim())) return false
  // ต้องมีตัวอักษรจริงอย่างน้อยสามตัว ไม่นับวงเล็บ จุด ตัวเลข ช่องว่าง
  return (text.match(/[ก-๛a-zA-Z]/g) || []).length >= 3
}

/** ชื่อหัวข้อของกลุ่มนี้ — คืน null ถ้าหาจากตัวมันเองไม่ได้ */
function titleOf(group: FormField[]): string | null {
  const named = group.find((field) => isUsableTitle(field.label))
  if (named) return toQuestion(named)
  const context = group.find((field) => isUsableTitle(field.context || ''))
  if (context) return (context.context || '').replace(/\s+/g, ' ').trim().slice(0, 60)
  return null
}

/**
 * แตกช่องกรอกทั้งเอกสารเป็นหัวข้อคำถาม
 *
 * ฟอร์มจริงมี 39-75 ช่อง ถ้าถามทีละช่องผู้ใช้ต้องตอบเป็นร้อยครั้ง
 * จึงรวมช่องที่อยู่ติดกันในเอกสารเป็นหัวข้อเดียว วัดจากฟอร์มจริง 17 ใบ
 * ได้ 157 หัวข้อ เฉลี่ยใบละ 9 ข้อ (น้อยสุด 3 มากสุด 17)
 */
/** คู่ชื่อโครงการไทย/อังกฤษต้องอยู่หัวข้อเดียว ห้ามปนช่องอื่น */
function isTitlePairField(field: FormField): boolean {
  return isProjectTitleField(field) || isProjectTitleEnglishField(field)
}

/** สเต็มป้ายหลังตัดแท็กภาษา — ใช้จับคู่ไทย/อังกฤษและแยกข้อที่ชื่อต่างกัน */
function labelStem(raw: string): string {
  return (raw || '').replace(LANG_TAG, '').replace(/\s+/g, '').toLowerCase()
}

/** แท็กภาษาของป้ายช่อง — ใช้จับคู่ไทย/อังกฤษแม้สเต็มว่าง เช่น "(ภาษาไทย)" */
function langTagOf(raw: string): 'th' | 'en' | null {
  if (/อังกฤษ|english|\bEN\b/i.test(raw)) return 'en'
  if (/ไทย|thai|\bTH\b/i.test(raw)) return 'th'
  return null
}

/** ช่องคู่ภาษาเดียวกัน (ชื่อโครงการ / คำสำคัญ) — ห้ามแยกคนละหัวข้อ */
function isLangPairBuddy(left: FormField, right: FormField): boolean {
  // ชื่อโครงการไทย + ช่องอังกฤษติดกัน (แม้ป้ายอังกฤษเหลือแค่ "(ภาษาอังกฤษ)")
  if (isProjectTitleField(left) && /อังกฤษ|english|\bEN\b/i.test(right.label || '')) return true
  if (isProjectTitleField(right) && /อังกฤษ|english|\bEN\b/i.test(left.label || '')) return true
  if (isTitlePairField(left) && isTitlePairField(right)) return true
  const a = left.label || ''
  const b = right.label || ''
  if (!LANG_TAG.test(a) || !LANG_TAG.test(b)) return false
  const langA = langTagOf(a)
  const langB = langTagOf(b)
  // คนละภาษาในคู่เดียวกัน — รวมถึงป้ายเหลือแต่ "(ภาษาไทย)/(ภาษาอังกฤษ)" หรือ (TH)/(EN)
  if (langA && langB && langA !== langB) {
    const sa = labelStem(a)
    const sb = labelStem(b)
    if ((!sa && !sb) || (sa && sa === sb)) return true
    // สเต็มข้างหนึ่งว่าง (ป้ายสั้น) อีกข้างมีคำว่าชื่อโครงการ/คำสำคัญ — ถือว่าคู่กัน
    if ((!sa || !sb) && (/ชื่อโครงการ|คำสำคัญ|keyword/i.test(a + b))) return true
  }
  const sa = labelStem(a)
  const sb = labelStem(b)
  return Boolean(sa && sa === sb && sa.length >= 3)
}

/** หัวข้อที่เป็นคู่ไทย+อังกฤษ — เฉพาะชื่อโครงการ / คำสำคัญ เท่านั้น
 *  หัวข้อเนื้อหาอื่น (ขอบเขต วัตถุประสงค์ ฯลฯ) ห้ามถามคู่ภาษา
 */
export function isLangPairTopic(fields: FormField[]): boolean {
  if (fields.length < 2) return false
  if (isProjectTitleTopic(fields)) return true
  const meaningful = fields.filter((field) => !isContinuationField(field) && !isIgnorableCompanion(field))
  if (meaningful.length !== 2) return false
  const blob = meaningful.map((field) => field.label || '').join(' ')
  // ไม่ใช่ชื่อโครงการ/คำสำคัญ — ไม่ถือเป็นคู่ภาษา แม้ป้ายมี (ไทย)/(อังกฤษ)
  if (!/ชื่อโครงการ|คำสำคัญ|keyword/i.test(blob)) return false
  return isLangPairBuddy(meaningful[0], meaningful[1])
}

/** ผลผลิต/ผลลัพธ์/ผลกระทบ — รวมเป็นข้อเดียว ไม่ถามทีละบรรทัด */
function isOutcomeField(field: FormField): boolean {
  // ห้ามใช้ \b หลังคำไทย — JS มองว่าไม่ใช่ขอบคำแล้วจับไม่ติด
  return /^(?:\d+\s*)?(ผลผลิต|ผลลัพธ์|ผลกระทบ)/.test((field.label || '').trim())
}

/**
 * ช่องระยะเวลา / วันเริ่ม-สิ้นสุด / วัน-เดือน-ปี — ถามทีละช่อง
 *
 * เคยรวมเป็นก้อนเดียวแล้ว AI ยัดทั้งชุดลงช่องแรก ("2 ปี ... 1 มกราคม ...")
 */
function isScheduleField(field: FormField): boolean {
  const label = field.label || ''
  return /ระยะเวลาโครงการ|วันที่เริ่มต้น|วันที่สิ้นสุด/.test(label)
}

/** ช่องวัน / เดือน / พ.ศ. ที่ต้องแยกสเต็ป ห้ามคลุมดำทั้งบรรทัด */
function isDatePartField(field: FormField): boolean {
  const label = field.label || ''
  if (isLetterDateDay(label) || isLetterDate(label) || isYearSlot(label)) return true
  const letters = label.replace(/[^ก-๛a-zA-Z]/g, '')
  return /^(เดือน|month)$/i.test(letters) || letters === 'วันที่เดือน' || letters === 'ลงวันที่เดือน'
}

/** ช่องสั้นที่มีป้ายของตัวเอง — ห้ามยุบรวมกับข้อข้างเคียง (โลโก้ / ช่องใกล้กัน 3 ข้อ) */
function isSoloStepField(field: FormField): boolean {
  if (isContinuationField(field) || isIgnorableCompanion(field)) return false
  if (isScheduleField(field) || isDatePartField(field)) return true
  if (isTitlePairField(field)) return false
  const label = (field.label || '').trim()
  if (!isUsableTitle(label)) return false
  // เนื้อหายาว / หัวข้อใหญ่ยังรวมต่อช่องได้
  if (field.kind === 'section' || field.kind === 'textarea') return false
  return label.length <= 40
}

/** ลงชื่อ/วันที่ท้ายฟอร์ม — เติมอัตโนมัติ ไม่ต้องถามในแชท */
function isAutofillOnlyField(field: FormField): boolean {
  const label = (field.label || '').replace(/\s+/g, ' ').trim()
  if (/^ลงชื่อ/.test(label)) return true
  const letters = label.replace(/[^ก-๛a-zA-Z]/g, '')
  return letters === 'วันที่' || letters === 'วันที่เดือน' || letters === 'ลงวันที่' || letters === 'ลงวันที่เดือน' || /^พศ$/.test(letters)
}

function isPlanOpsTitle(title: string): boolean {
  return /แผนการดำเนินงาน/.test(title)
}

function isTotalTableTopic(topic: FormTopic): boolean {
  if (/ตาราง:\s*รวม/.test(topic.title)) return true
  return topic.fields.length > 0 && topic.fields.every((field) => /^รวม/.test((field.label || '').trim()))
}

function isIgnorableCompanion(field: FormField): boolean {
  if (field.kind === 'gap') return true
  const label = (field.label || '').replace(/\s+/g, ' ').trim()
  return !label || label === '(' || FORMAT_ONLY_LABEL.test(label)
}

function topicMeaningfulFields(topic: FormTopic): FormField[] {
  return topic.fields.filter((field) => !isIgnorableCompanion(field))
}

/**
 * รวมหัวข้อที่แตกมั่ว / ไร้ค่าถาม — ตัดแถวรวม, ตัดลงชื่อวันที่
 *
 * ตารางแผนหลายปี / ตารางคนละก้อน ต้องแยกหัวข้อ — รวมปีเดียวทำให้ AI กรอกติด
 * และในแชทเห็นตารางได้แค่อันเดียว
 */
function coalesceInterviewTopics(topics: FormTopic[]): FormTopic[] {
  const out: FormTopic[] = []

  for (const topic of topics) {
    if (isTotalTableTopic(topic)) continue
    const meaningful = topicMeaningfulFields(topic)
    if (meaningful.length && meaningful.every(isAutofillOnlyField)) continue

    // ตารางแผนงานปีที่ 1 / ปีที่ 2 … คงแยกหัวข้อตามที่ groupTableFields ผ่าไว้แล้ว
    if (isPlanOpsTitle(topic.title) || /^ตาราง:/.test(topic.title)) {
      out.push({
        title: topic.title.startsWith('ตาราง:') ? topic.title : `ตาราง: ${topic.title}`,
        fields: [...topic.fields]
      })
      continue
    }

    const last = out[out.length - 1]
    const lastFields = last ? topicMeaningfulFields(last) : []
    const curFields = meaningful.length ? meaningful : topic.fields
    // ระยะเวลา/วันเดือนปี — ห้ามยุบรวม (ต้องทีละสเต็ป)
    if (last && lastFields.length && lastFields.every(isOutcomeField) && curFields.every(isOutcomeField)) {
      last.fields.push(...topic.fields)
      last.title = 'ผลผลิต ผลลัพธ์ และผลกระทบ'
      continue
    }
    let title = topic.title
    if (curFields.length >= 2 && curFields.every(isOutcomeField)) {
      title = 'ผลผลิต ผลลัพธ์ และผลกระทบ'
    } else if (
      topic.fields.length >= 2 &&
      topic.fields[1] &&
      isLangPairBuddy(topic.fields[0], topic.fields[1])
    ) {
      title = (topic.fields[0].label || '').replace(LANG_TAG, '').replace(/\s+/g, ' ').trim() || topic.title
    } else if (curFields.length === 1 && (isScheduleField(curFields[0]) || isDatePartField(curFields[0]))) {
      title = toQuestion(curFields[0])
    }
    out.push({ title, fields: [...topic.fields] })
  }
  return out
}

export function buildFormTopics(fields: FormField[]): FormTopic[] {
  const tables = groupTableFields(fields)
  const tableIds = new Set(tables.flatMap((table) => table.fields.map((field) => field.id)))

  const usable = fields
    .filter((field) => field.kind !== 'checkbox' && !tableIds.has(field.id))
    .slice()
    .sort((a, b) =>
      a.paragraph_index - b.paragraph_index || a.occurrence - b.occurrence)

  // 1. ตัดเป็นกลุ่มตามระยะห่างของย่อหน้า / เลขข้อ / ชนิดช่อง
  //    สวพ.01 ภายใน+FF เคยรวมหลายข้อในวงฟ้าเดียว แล้วข้ามข้อตอนกรอก
  const groups: FormField[][] = []
  let group: FormField[] = []
  for (const field of usable) {
    const previous = group[group.length - 1]
    const gap = previous ? field.paragraph_index - previous.paragraph_index : 0
    const jumped = Boolean(previous && gap > PARAGRAPH_GAP)
    // คู่ไทย+อังกฤษ / ผลผลิตชุด — รวมได้ / ระยะเวลา+วันเดือนปี — แยกทีละช่อง
    const keepLangPair = Boolean(previous && isLangPairBuddy(previous, field))
    const keepOutcome = Boolean(previous && isOutcomeField(previous) && isOutcomeField(field))
    const keepTogether = keepLangPair || keepOutcome
    const soloBreak = Boolean(
      !keepTogether &&
      previous &&
      (isSoloStepField(previous) || isSoloStepField(field) || isScheduleField(previous) || isScheduleField(field) ||
        isDatePartField(previous) || isDatePartField(field))
    )
    const stemBreak = Boolean(
      !keepTogether &&
      previous &&
      isUsableTitle(previous.label || '') &&
      isUsableTitle(field.label || '') &&
      labelStem(previous.label || '') !== labelStem(field.label || '') &&
      labelStem(previous.label || '').length >= 3 &&
      labelStem(field.label || '').length >= 3
    )
    const numberedBreak = Boolean(
      !keepTogether &&
      group.length &&
      SECTION_HEAD_RE.test(field.label || '') &&
      !SECTION_HEAD_RE.test(previous?.label || '')
    )
    const sectionBreak = Boolean(
      !keepTogether &&
      group.length &&
      (field.kind === 'section' || previous?.kind === 'section')
    )
    const titleBreak = Boolean(
      group.length &&
      !keepTogether &&
      (
        (isTitlePairField(field) && previous && !isTitlePairField(previous)) ||
        (!isTitlePairField(field) && previous && isTitlePairField(previous))
      )
    )
    const newSection = Boolean(
      !keepTogether &&
      group.length &&
      isUsableTitle(field.label || '') &&
      previous &&
      gap > 0 &&
      !FORMAT_ONLY_LABEL.test((field.label || '').trim())
    )
    if (
      !keepTogether &&
      (soloBreak || stemBreak || group.length >= PER_TOPIC || jumped || numberedBreak || sectionBreak || titleBreak || newSection)
    ) {
      if (group.length) groups.push(group)
      group = []
    }
    group.push(field)
  }
  if (group.length) groups.push(group)

  // 2. กลุ่มที่ตั้งชื่อจากตัวเองไม่ได้ (มีแต่จุดไข่ปลา) ไม่ใช่หัวข้อของตัวเอง
  //    เป็นหางของหัวข้อก่อนหน้า ยุบเข้าไปถ้ายังมีที่พอ — ห้ามยุบเข้าคู่ชื่อโครงการ
  const packed: FormField[][] = []
  for (const current of groups) {
    const last = packed[packed.length - 1]
    const lastIsTitle = Boolean(last?.some(isTitlePairField))
    const currentIsTitle = current.some(isTitlePairField)
    if (
      titleOf(current) === null &&
      last &&
      !lastIsTitle &&
      !currentIsTitle &&
      last.length + current.length <= PER_TOPIC + MERGE_SLACK
    ) {
      last.push(...current)
    } else {
      packed.push(current)
    }
  }

  // 3. ตั้งชื่อ — ที่ยังไม่มีชื่อให้สืบจากหัวข้อก่อนหน้า
  //    (สวพ.06 มีพื้นที่เขียนต่อยาว ๆ หลายกลุ่มติดกันที่ไม่มีชื่อเลยสักช่อง)
  const textTopics: FormTopic[] = []
  let lastNamed = ''
  for (const fieldsInGroup of packed) {
    const own = titleOf(fieldsInGroup)
    if (own) lastNamed = own
    textTopics.push({
      fields: fieldsInGroup,
      title: own || (lastNamed ? `เขียนต่อ: ${lastNamed}` : 'ข้อมูลเพิ่มเติม')
    })
  }

  // ตารางทั้งก้อนเป็นหัวข้อเดียว ไม่งั้นถูกผ่าตามเพดาน 6 ช่องแล้วเสนอไม่เป็นตาราง
  const tableTopics: FormTopic[] = tables.map((table) => ({
    title: `ตาราง: ${table.title}`,
    fields: table.fields
  }))

  const ordered = [...textTopics, ...tableTopics].sort((a, b) => {
    const left = a.fields[0]?.paragraph_index ?? 0
    const right = b.fields[0]?.paragraph_index ?? 0
    return left - right
  })
  // รวมแผนหลายปี / ตัดแถวรวม+ลงชื่อวันที่ — ถามเฉพาะข้อที่มีค่า
  return coalesceInterviewTopics(ordered)
}

// ---------------------------------------------------------------------------
// เติมหัวบันทึกข้อความจากทะเบียนนักวิจัย มรอ.
// ---------------------------------------------------------------------------

const THAI_MONTHS = [
  'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
  'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
]

/** วันนี้ในรูปแบบไทย เช่น "4 กันยายน 2569" */
export function todayThai(): string {
  const now = new Date()
  return `${now.getDate()} ${THAI_MONTHS[now.getMonth()]} ${now.getFullYear() + 543}`
}

/**
 * ช่องนี้คือ "วันที่ของหนังสือ" ที่หัวบันทึกข้อความใช่ไหม
 *
 * ห้ามจับแค่คำว่า "วันที่" ลอย ๆ เพราะฟอร์มเต็มไปด้วยวันที่ของเรื่องอื่น
 * ที่ไม่ใช่วันนี้ — "กำหนดส่งงานวิจัยภายในวันที่" "ทำสัญญาทุนวิจัยวันที่"
 * "สิ้นสุดวันที่" "ตั้งแต่วันที่" ถ้าเติมวันนี้ลงไปคือกรอกข้อมูลผิดให้ผู้ใช้
 *
 * วันที่ของหนังสือมีชื่อช่องสั้น ๆ เท่านั้น: "วันที่" หรือ "ที่ / วันที่"
 */
function isLetterDate(label: string): boolean {
  const letters = label.replace(/[^ก-๛a-zA-Z]/g, '')
  return letters === 'วันที่' || letters === 'ลงวันที่' || letters === 'ที่วันที่'
}

/**
 * ช่อง "วัน" ของบรรทัดวันที่ที่ต้นฉบับแยกไว้สามช่อง — "วันที่ ...... เดือน ...... พ.ศ. ......"
 *
 * ตัวสแกนตั้งชื่อช่องแรกว่า "วันที่ (เดือน)" เพราะมีคำว่า "เดือน" ตามหลังช่อง
 * ต้องเทียบให้ตรงทั้งก้อน ไม่ใช่แค่มีคำว่า "วันที่" อยู่ ไม่งั้นจะไปโดนช่วงเวลาของโครงการด้วย
 * ("ตั้งแต่วันที่ ... ถึง วันที่ ...") ซึ่งไม่ใช่วันที่ของหนังสือ ห้ามเติมวันนี้ลงไป
 */
function isLetterDateDay(label: string): boolean {
  const letters = label.replace(/[^ก-๛a-zA-Z]/g, '')
  return letters === 'วันที่เดือน' || letters === 'ลงวันที่เดือน'
}

/** ช่อง "พ.ศ." ที่ปิดท้ายบรรทัดวันที่ */
function isYearSlot(label: string): boolean {
  return /^พ\.?\s*ศ\.?$/.test(label.replace(/[^ก-๛.\s]/g, '').trim())
}

/** ข้อมูลคนหนึ่งจากทะเบียนนักวิจัย เท่าที่ API ยอมเปิดเผย */
export interface DirectoryPerson {
  display_name: string
  position: string
  faculty: string
  unit: string
  /** มีตอนดึงจาก API จริง — ใช้ดึงผลงานตรง users_id ไม่ต้องค้นชื่อซ้ำ */
  users_id?: number
  full_name?: string
}

/**
 * จับคู่ข้อมูลจากทะเบียนเข้ากับช่องหัวบันทึกข้อความ
 *
 * เติมเฉพาะช่องที่ยังว่างและตรวจค่าได้จริงเท่านั้น
 *   คณะ/หน่วยงาน/ส่วนราชการ/สังกัด -> faculty (ถ้าไม่มีใช้ unit)
 *   ข้าพเจ้า/ชื่อ/หัวหน้าโครงการ   -> display_name
 *   ตำแหน่ง                        -> position
 *   วันที่                          -> วันนี้
 *
 * "โทร." กับ "ที่" (เลขหนังสือ) เติมไม่ได้ — ทะเบียนตั้งใจไม่เปิดเบอร์โทรออกมา
 * (ดูคอมเมนต์ใน backend/skills/directory.py) ส่วนเลขหนังสือเป็นของหน่วยงานผู้ออก
 * ไม่มีใน API ไหนเลย ต้องให้ผู้ใช้กรอกเอง
 */
export function headerValuesFrom(
  fields: FormField[],
  person: DirectoryPerson,
  current: Record<string, string>
): Record<string, string> {
  const unit = person.faculty || person.unit
  const out: Record<string, string> = {}
  const now = new Date()

  // บรรทัดวันที่ที่ต้นฉบับแยกเป็นสามช่อง ต้องเติมแยกช่องด้วย
  // ถ้ายัด "22 กันยายน 2569" ลงช่องแรกช่องเดียว จะได้ "วันที่ 22 กันยายน 2569 เดือน ...... พ.ศ. ......"
  // ซึ่งอ่านไม่ได้เรื่องและอีกสองช่องว่างค้างไว้
  const ordered = [...fields].sort(
    (a, b) => a.paragraph_index - b.paragraph_index || a.occurrence - b.occurrence)
  const dateParts = new Map<string, string>()
  for (let i = 0; i < ordered.length - 1; i++) {
    const day = ordered[i]
    if (!isLetterDateDay(day.label || '')) continue
    const month = ordered[i + 1]
    const year = ordered[i + 2]
    if (!month || month.paragraph_index !== day.paragraph_index) continue
    // ต้องมีช่อง พ.ศ. ปิดท้ายในย่อหน้าเดียวกัน ถึงจะมั่นใจว่าเป็นชุดวัน-เดือน-ปีจริง
    if (!year || year.paragraph_index !== day.paragraph_index || !isYearSlot(year.label || '')) continue
    dateParts.set(day.id, String(now.getDate()))
    dateParts.set(month.id, THAI_MONTHS[now.getMonth()])
    dateParts.set(year.id, String(now.getFullYear() + 543))
    i += 2
  }

  for (const field of fields) {
    if (field.kind === 'checkbox') continue
    if ((current[field.id] || '').trim()) continue

    const label = field.label || ''
    // บรรทัด "เรียน ..." คือผู้รับหนังสือ ไม่ใช่หน่วยงานของผู้ส่ง
    // เผอิญมีคำว่า "หน่วยงาน" อยู่ในนั้นด้วย ถ้าไม่กันไว้จะเติมผิดความหมาย
    if (/^เรียน/.test(label.trim())) continue

    // ช่องท้ายบรรทัดหัวบันทึกข้อความยืมชื่อทั้งบรรทัดมาเป็นป้าย เช่น
    // "ส่วนราชการ คณะ/หน่วยงาน โทร." ซึ่งจริง ๆ คือช่องเบอร์โทร ไม่ใช่ช่องหน่วยงาน
    // ทะเบียนตั้งใจไม่เปิดเบอร์โทรอยู่แล้ว จึงต้องข้าม ไม่ใช่เอาชื่อคณะไปใส่แทน
    if (/(โทร\.?|โทรศัพท์)\s*$/.test(label.trim())) continue

    if (unit && /ส่วนราชการ|หน่วยงาน|สังกัด|^คณะ|\bคณะ\//.test(label)) {
      out[field.id] = unit
    } else if (person.display_name && /ข้าพเจ้า|ชื่อ-สกุล|หัวหน้าโครงการ|ผู้เสนอ|^ลงชื่อ/.test(label)) {
      out[field.id] = person.display_name
    } else if (person.position && /ตำแหน่ง/.test(label)) {
      out[field.id] = person.position
    } else if (dateParts.has(field.id)) {
      out[field.id] = dateParts.get(field.id) as string
    } else if (isLetterDate(label)) {
      out[field.id] = todayThai()
    }
  }
  return out
}
