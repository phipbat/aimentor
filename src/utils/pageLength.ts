/**
 * ความยาวเนื้อหาหัวข้อวิชาการ — ให้ผู้ใช้เลือกก่อนเขียน
 * ครึ่งหน้า / 1 หน้า / 1-2 หน้า / 1-3 หน้า
 *
 * หลายหน้า = กระจายลงช่องต่อเนื่อง (ช่องกรอกที่ N) คนละหน้า
 * แต่เล่าเรื่องต่อเนื่องกัน ไม่เริ่มหัวข้อใหม่
 */

export type PageLengthChoice = 'half' | 'one' | 'oneTwo' | 'oneThree'

export const PAGE_LENGTH_OPTIONS: {
  id: PageLengthChoice
  label: string
  pages: number
  /** ประมาณจำนวนตัวอักษรต่อหน้า (ภาษาไทยยื่นทุน) */
  charsPerPage: number
}[] = [
  { id: 'half', label: 'ครึ่งหน้า', pages: 1, charsPerPage: 900 },
  { id: 'one', label: '1 หน้า', pages: 1, charsPerPage: 1800 },
  { id: 'oneTwo', label: '1-2 หน้า', pages: 2, charsPerPage: 1700 },
  { id: 'oneThree', label: '1-3 หน้า', pages: 3, charsPerPage: 1600 }
]

const LABEL_TO_ID = new Map(
  PAGE_LENGTH_OPTIONS.flatMap((item) => [
    [item.label, item.id] as const,
    [item.label.replace(/-/g, '–'), item.id] as const,
    [item.label.replace(/-/g, '—'), item.id] as const
  ])
)

export function parsePageLengthChoice(text: string): PageLengthChoice | null {
  const raw = String(text || '').replace(/\s+/g, ' ').trim()
  if (!raw) return null
  if (LABEL_TO_ID.has(raw)) return LABEL_TO_ID.get(raw) || null
  if (/^ครึ่งหน้า$/i.test(raw) || /^½\s*หน้า$/i.test(raw)) return 'half'
  if (/^1\s*หน้า$/i.test(raw) || /^หนึ่งหน้า$/i.test(raw)) return 'one'
  if (/^1\s*[-–—]\s*2\s*หน้า$/i.test(raw) || /^1\s*ถึง\s*2\s*หน้า$/i.test(raw) || /1-2\s*หน้า/.test(raw)) {
    return 'oneTwo'
  }
  if (/^1\s*[-–—]\s*3\s*หน้า$/i.test(raw) || /^1\s*ถึง\s*3\s*หน้า$/i.test(raw) || /1-3\s*หน้า/.test(raw)) {
    return 'oneThree'
  }
  return null
}

export function pageLengthMeta(choice: PageLengthChoice) {
  return PAGE_LENGTH_OPTIONS.find((item) => item.id === choice) || PAGE_LENGTH_OPTIONS[1]
}

/** ข้อความสั่ง AI ตามความยาวที่เลือก + จำนวนช่องที่มี */
export function pageLengthInstruction(
  choice: PageLengthChoice,
  fieldCount: number
): string {
  const meta = pageLengthMeta(choice)
  const pages = Math.min(meta.pages, Math.max(1, fieldCount))
  const chars = meta.charsPerPage
  if (pages <= 1) {
    return (
      `เขียนยาวประมาณ${meta.label} A4 (~${chars} ตัวอักษร) ภาษาทางการยื่นทุน ` +
      'แบ่งเป็นหลายย่อหน้าชัดเจน คั่นด้วยบรรทัดว่าง (\\n\\n) ' +
      'แต่ละย่อหน้าขึ้นต้นด้วยเยื้องสองช่องเต็มวรรค (　　) ' +
      'ห้ามจบแค่ 2-3 ประโยค ห้ามจุดไข่ปลา '
    )
  }
  return (
    `เขียนต่อเนื่อง ${pages} หน้า (ประมาณหน้าละ ${chars} ตัวอักษร รวม ~${chars * pages}) ` +
    `กระจายลงช่องใน formfields ตามลำดับ: ช่องที่ 1 = หน้า 1, ช่องที่ 2 = หน้า 2` +
    (pages >= 3 ? ', ช่องที่ 3 = หน้า 3' : '') +
    ' — เนื้อหาต้องเล่าต่อเนื่องกัน ไม่เริ่มหัวข้อใหม่ในแต่ละหน้า ' +
    'หน้าถัดไปต่อประโยค/ย่อหน้าจากหน้าก่อน ' +
    'แต่ละช่องแบ่งหลายย่อหน้า คั่นด้วย \\n\\n และขึ้นต้นย่อหน้าด้วย 　　 ' +
    'ห้ามยัดทั้งชุดลงช่องเดียว ห้ามจุดไข่ปลา '
  )
}

export const PAGE_LENGTH_CHOICE_LABELS = PAGE_LENGTH_OPTIONS.map((item) => item.label)
