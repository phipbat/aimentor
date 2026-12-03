// แบบฟอร์มเอกสารทุนวิจัยจากเว็บ สวพ. (research.uru.ac.th/api/forms)
import axios from 'axios'

export interface ResearchForm {
  id: number
  code: string | null
  title: string
  category: string
  category_label: string
  file_type: string
  file_size: number | null
  file_available: boolean
  fillable: boolean
  page_url: string
  download_url: string
}

/*
 * ต้องสร้าง instance แยก ห้ามใช้ axios ตัวหลัก เพราะตัวหลักตั้ง baseURL ไปที่ backend
 * ของ AI Mentor และมี interceptor ที่เจอ 401 แล้วเด้งผู้ใช้ออกไปหน้า login
 * ซึ่งไม่ควรทำงานกับ API ของเว็บ สวพ. ที่เป็นคนละระบบกัน
 *
 * production: AI Mentor อยู่ที่ research.uru.ac.th/aimentor ส่วน API อยู่ที่ราก
 *             ใช้ path สัมพัทธ์ได้เลยเพราะโดเมนเดียวกัน
 * dev:        vite proxy ส่ง /api ต่อไปให้ research.uru.ac.th
 */
const client = axios.create({ baseURL: '/api', timeout: 20000 })

/** รายละเอียดฟอร์มหนึ่งใบ มีเนื้อหาในไฟล์กับช่องที่ต้องกรอกเพิ่มมาจากรายการปกติ */
export interface ResearchFormDetail extends ResearchForm {
  content: string | null
  fields: string[]
  content_note: string | null
}

/*
 * รายการจาก API รวมคู่มือกับเอกสารอ้างอิงมาด้วย ไม่ใช่แบบฟอร์มให้กรอกทั้งหมด
 * (คู่มือการใช้ระบบ ORIIS/UDRS, คู่มือการเขียนรายงาน, นิยามประเภทผลผลิต)
 * ของพวกนี้เป็น .pdf กับ .doc รุ่นเก่า ซึ่งระบบเปิดเป็นหน้ากระดาษให้กรอกไม่ได้
 * ถ้าปล่อยไว้ในเมนู ผู้ใช้จะกดเข้าไปแล้วเจอหน้าเปล่า
 *
 * ห้ามใช้ฟิลด์ fillable ของ API เป็นตัวตัดสิน — คู่มือ .doc ก็ถูกทำเครื่องหมาย
 * ว่ากรอกได้เหมือนกัน
 */
const FILLABLE_TYPES = new Set(['docx'])

export function isFillableForm(form: ResearchForm): boolean {
  if (!FILLABLE_TYPES.has((form.file_type || '').toLowerCase())) return false
  // เผื่อวันหน้ามีคู่มือที่บันทึกเป็น .docx ก็ยังไม่ใช่แบบฟอร์มให้กรอกอยู่ดี
  return !/^\s*คู่มือ/.test(form.title || '')
}

/*
 * ตอนนี้เปิดให้เลือกเฉพาะ "แบบฟอร์มข้อเสนอโครงการวิจัย" ของแต่ละหมวดทุน
 *
 * รายการเต็มจาก สวพ. มีสี่สิบกว่าใบ (บันทึกนำส่ง ขอขยายเวลา ขอโอนเงิน ฯลฯ)
 * ซึ่งยังไม่เปิดใช้ จึงกรองออกไปก่อน เหลือเฉพาะใบข้อเสนอโครงการวิจัยจริง ๆ
 *
 * ต้องตัดใบที่เป็น "หนังสือนำส่งข้อเสนอ" ออกด้วย ชื่อมันมีคำว่าข้อเสนอโครงการวิจัย
 * เหมือนกัน แต่เป็นบันทึกข้อความสำหรับส่งเรื่อง ไม่ใช่ตัวข้อเสนอที่ผู้วิจัยกรอกเนื้อหา
 *
 * ถ้าจะเปิดใบอื่นเพิ่ม แก้ที่ PROPOSAL_ONLY / COVER_LETTER ตรงนี้ที่เดียว
 * (ตั้ง PROPOSAL_ONLY = false เพื่อกลับไปแสดงทุกใบเหมือนเดิม)
 */
const PROPOSAL_ONLY = true
const PROPOSAL_TITLE = /ข้อเสนอโครงการวิจัย/
const COVER_LETTER = /^(แบบฟอร์ม\s*)?(สวพ\.?\s*\d+\s*)?(บันทึก)?(ขอหนังสือนำส่ง|หนังสือนำส่ง|ส่ง)/

export function isProposalForm(form: ResearchForm): boolean {
  const title = (form.title || '').trim()
  if (!PROPOSAL_TITLE.test(title)) return false
  // ตัดคำว่า "สวพ. 01" กับ "แบบฟอร์ม" นำหน้าออกก่อน แล้วค่อยดูว่าขึ้นต้นด้วยคำของบันทึกนำส่งไหม
  const bare = title.replace(/^แบบฟอร์ม\s*/, '').replace(/^สวพ\.?\s*\d+\s*/, '').trim()
  return !COVER_LETTER.test(bare)
}

export async function fetchForms(signal?: AbortSignal): Promise<ResearchForm[]> {
  const { data } = await client.get('/forms', { signal })
  const rows = (data?.data ?? []) as ResearchForm[]
  const fillable = rows.filter(isFillableForm)
  return PROPOSAL_ONLY ? fillable.filter(isProposalForm) : fillable
}

export async function fetchFormDetail(id: number, signal?: AbortSignal): Promise<ResearchFormDetail> {
  const { data } = await client.get(`/forms/${id}`, { signal })
  return data?.data as ResearchFormDetail
}

/**
 * จับกลุ่มตามหมวดทุน จงใจไม่เทียบกับรายการก่อนหน้าเหมือนเมนูสกิล
 * เพราะถ้า API ส่งลำดับสลับหมวดมาเมื่อไร หัวข้อหมวดจะขึ้นซ้ำรัวไปหมด
 */
export function groupByCategory(forms: ResearchForm[]): [string, ResearchForm[]][] {
  const groups = new Map<string, ResearchForm[]>()
  for (const form of forms) {
    const label = form.category_label || 'อื่น ๆ'
    const bucket = groups.get(label)
    if (bucket) bucket.push(form)
    else groups.set(label, [form])
  }
  return [...groups]
}

/**
 * ตัด URL เต็มที่ API ส่งมาให้เหลือเฉพาะ path
 *
 * production อยู่โดเมนเดียวกันจึงเหมือนกัน แต่ตอน dev ต้องเป็น path สัมพัทธ์
 * ถึงจะวิ่งผ่าน proxy ของ vite ได้ ถ้าใช้ URL เต็มจะโดน CORS บล็อกตอน fetch
 */
export function toApiPath(url: string): string {
  try {
    const parsed = new URL(url, window.location.origin)
    return parsed.pathname + parsed.search
  } catch {
    return url
  }
}

/**
 * ตัดรหัสฟอร์มที่ซ้ำอยู่หน้าชื่อออก
 *
 * ต้นทางเก็บชื่อไว้แบบมีรหัสนำหน้าอยู่แล้ว ("สวพ.01" + "สวพ. 01 แบบฟอร์มข้อเสนอ...")
 * ถ้าเอามาแสดงคู่กันตรง ๆ จะอ่านเจอรหัสเดิมสองรอบติดกัน
 *
 * เทียบแบบไม่สนช่องว่าง เพราะบางรายการเขียน "สวพ.01" บางรายการเขียน "สวพ. 01"
 */
export function titleWithoutCode(title: string, code: string | null): string {
  const clean = (title || '').trim()
  const target = (code || '').replace(/\s+/g, '')
  if (!target) return clean

  // ย่อชื่อให้ไม่มีช่องว่าง พร้อมจำว่าอักษรแต่ละตัวมาจากตำแหน่งไหนของชื่อจริง
  let compact = ''
  const positions: number[] = []
  for (let index = 0; index < clean.length; index++) {
    if (/\s/.test(clean[index])) continue
    compact += clean[index]
    positions.push(index)
  }

  const at = compact.indexOf(target)
  // ยอมให้รหัสอยู่ลึกได้นิดหน่อย เพราะบางชุดเขียนว่า "แบบฟอร์ม สวพ.01 ..."
  // แต่ไม่ไล่ทั้งชื่อ ไม่งั้นรหัสที่ถูกอ้างกลางประโยคจะโดนตัดไปด้วย
  if (at < 0 || at > 10) return clean

  const from = positions[at]
  const to = positions[at + target.length - 1]
  const result = (clean.slice(0, from) + ' ' + clean.slice(to + 1))
    .replace(/\s+/g, ' ')
    .replace(/^[\s\-:.–—]+/, '')
    // ตัดรหัสออกแล้วเหลือ "แบบฟอร์ม ..." ลอยอยู่ ซึ่งซ้ำกับหัวข้อของเมนูอยู่แล้ว
    // ตัดเฉพาะตอนมีช่องว่างคั่น ชื่อที่เขียนติดกันอย่าง "แบบฟอร์มข้อเสนอ" ยังอยู่ครบ
    .replace(/^แบบฟอร์ม\s+/, '')
    .trim()

  // ถ้าตัดแล้วไม่เหลืออะไร แปลว่าชื่อมีแค่รหัส คืนของเดิมไปดีกว่าได้ช่องว่าง
  return result || clean
}

/** ขนาดไฟล์อ่านง่าย ๆ ไว้บอกผู้ใช้ก่อนกดโหลด */
export function formatFileSize(bytes: number | null): string {
  if (!bytes || bytes < 1) return ''
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
