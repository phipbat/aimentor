// ทะเบียนสกิลของช่องแชท — ต้องตรงกับ backend/skills/config.py
// (NAME_COMMANDS + UNIT_COMMANDS + DOC_COMMANDS)
export interface Skill {
  name: string
  desc: string
  group: string
}

export const CHAIN_GROUP = 'ข้อมูลเฉพาะด้าน'
export const DOC_GROUP = 'จัดการเอกสาร'

export const SKILLS: Skill[] = [
  { name: '/user', desc: 'ประวัติและผลงานทั้งหมดของบุคลากร มรอ.', group: 'ค้นหาบุคลากร' },
  { name: '/expert', desc: 'รายชื่อบุคลากรตามคณะหรือตำแหน่ง', group: 'ค้นหาบุคลากร' },
  { name: '/profile', desc: 'ประวัติ การศึกษา ความเชี่ยวชาญ', group: CHAIN_GROUP },
  { name: '/research', desc: 'โครงการวิจัยและแหล่งทุน', group: CHAIN_GROUP },
  { name: '/journal', desc: 'บทความตีพิมพ์ในวารสาร', group: CHAIN_GROUP },
  { name: '/proceeding', desc: 'บทความในการประชุมวิชาการ', group: CHAIN_GROUP },
  { name: '/book', desc: 'หนังสือและตำรา', group: CHAIN_GROUP },
  { name: '/patent', desc: 'สิทธิบัตรและอนุสิทธิบัตร', group: CHAIN_GROUP },
  { name: '/award', desc: 'รางวัลและการเชิดชูเกียรติ', group: CHAIN_GROUP },
  { name: '/academic', desc: 'ผลงานวิชาการและผลงานรับใช้สังคม', group: CHAIN_GROUP },
  { name: '/lecture', desc: 'งานบรรยายและวิทยากร', group: CHAIN_GROUP },
  { name: '/all', desc: 'ดูข้อมูลทุกหมวดทั้งหมด', group: CHAIN_GROUP },
  { name: '/summarize', desc: 'สรุปบทความและงานวิจัยเชิงลึก', group: DOC_GROUP },
  { name: '/proofread', desc: 'ตรวจแก้คำผิดและปรับภาษาทางการ', group: DOC_GROUP },
  { name: '/translate', desc: 'แปลเอกสารวิชาการ ไทย ⇄ อังกฤษ', group: DOC_GROUP },
  { name: '/format', desc: 'จัดรูปแบบเอกสารและอ้างอิง', group: DOC_GROUP },
  {
    name: '/folder',
    desc: 'เลือกโฟลเดอร์โปรเจกต์ให้ห้องนี้ใช้เป็นบริบท AI',
    group: DOC_GROUP
  },
]

export const MENU_SKILLS: Skill[] = SKILLS

/** ต่อท้ายชื่อคนได้เฉพาะหมวดข้อมูล — สกิลเอกสารใช้แยกต่างหาก */
export const CHAINABLE_SKILLS: Skill[] = SKILLS.filter((skill) => skill.group === CHAIN_GROUP)

export const isDocSkill = (skillCommand: string) =>
  /^\/(summarize|proofread|translate|format|folder)$/i.test(skillCommand)

const NAME_COMMANDS = '(?:user|profile|research|journal|proceeding|book|patent|award|academic|lecture|all)'
const NAME_ONLY_PATTERN = new RegExp(`^/${NAME_COMMANDS}$`, 'i')
/** ชื่อคนอยู่หลังคำสั่งแรก หยุดก่อน / ตัวถัดไป */
const EXPERT_COMMAND_PATTERN = new RegExp(`^/${NAME_COMMANDS}\\s+([^/]+?)(?:\\s+/|$)`, 'i')
const TYPING_COMMAND_PATTERN = /(^|\s)(\/[^\s/]*)\s*$/
/** พิมพ์ / อย่างเดียวทั้งช่อง = เปิดเมนูไอคอนทั้งหมด */
const ROOT_SLASH_OPEN = /^\/\s*$/
const SKILL_NAMES =
  'user|expert|profile|research|journal|proceeding|book|patent|award|academic|lecture|all|summarize|proofread|translate|format|folder'

export interface SkillMenuState {
  typingCommand: string
  commandStart: number
  isChaining: boolean
  expertQuery: string
  isSearchingByName: boolean
  filteredSkills: Skill[]
  isCommandComplete: boolean
  /** พิมพ์ / อย่างเดียวทั้งช่อง — แสดงสกิลทั้งหมดเป็นไอคอน */
  isIconMenuOpen: boolean
  /** กำลังต่อสกิลท้ายชื่อ — โชว์กริดไอคอนหมวดต่อได้ */
  isChainMenuOpen: boolean
  activeSkillChip: string | null
}

export function normalizeSkillName(rawName: string): string {
  const key = rawName.startsWith('/') ? rawName : `/${rawName}`
  const found = MENU_SKILLS.find((s) => s.name.toLowerCase() === key.toLowerCase())
  return found?.name || key
}

/** โครงช่องพิมพ์: /user ชื่อ /journal /research → ลำดับถูกต้องตอนประกอบกลับ */
export interface SkillInputParts {
  head: string | null
  text: string
  trails: string[]
  /** กำลังพิมพ์ / หรือ /jou ต่อท้าย */
  trailingPartial: string
}

export function parseSkillInput(value: string): SkillInputParts {
  const raw = String(value || '')
  const tokens: Array<{ type: 'skill' | 'text'; value: string }> = []
  const re = new RegExp(`\\/(${SKILL_NAMES})(?=\\s|$)`, 'gi')
  let last = 0
  let match: RegExpExecArray | null
  while ((match = re.exec(raw)) !== null) {
    if (match.index > last) {
      const chunk = raw.slice(last, match.index).trim()
      if (chunk) tokens.push({ type: 'text', value: chunk })
    }
    tokens.push({ type: 'skill', value: normalizeSkillName(match[0]) })
    last = match.index + match[0].length
  }
  if (last < raw.length) {
    const chunk = raw.slice(last)
    if (chunk.trim() || chunk.endsWith(' ') || chunk.endsWith('/')) {
      tokens.push({ type: 'text', value: chunk })
    }
  }

  if (!tokens.some((t) => t.type === 'skill')) {
    return { head: null, text: raw, trails: [], trailingPartial: '' }
  }

  const head = tokens.find((t) => t.type === 'skill')?.value || null
  const afterHead = tokens.slice(tokens.findIndex((t) => t.type === 'skill') + 1)

  const trails: string[] = []
  const textBits: string[] = []
  let trailingPartial = ''

  for (const token of afterHead) {
    if (token.type === 'skill') {
      trails.push(token.value)
      continue
    }
    const piece = token.value
    const partialMatch = piece.match(/(^|\s)(\/[^\s/]*)$/)
    if (partialMatch && !new RegExp(`^/(?:${SKILL_NAMES})$`, 'i').test(partialMatch[2])) {
      trailingPartial = partialMatch[2]
      const before = piece.slice(0, piece.length - partialMatch[2].length).trim()
      if (before) textBits.push(before)
    } else {
      const cleaned = piece.trim()
      if (cleaned) textBits.push(cleaned)
    }
  }

  // กรณีท้ายเป็น " /" หรือ "/" อย่างเดียวหลังชื่อ
  if (!trailingPartial) {
    const trailSlash = raw.match(/(?:\s|^)(\/)\s*$/)
    if (trailSlash) trailingPartial = '/'
  }

  return {
    head,
    text: textBits.join(' ').trim(),
    trails,
    trailingPartial
  }
}

export function buildSkillInput(parts: {
  head?: string | null
  text?: string
  trails?: string[]
  trailingPartial?: string
}): string {
  const bits: string[] = []
  if (parts.head) bits.push(parts.head)
  const text = (parts.text || '').trim()
  if (text) bits.push(text)
  for (const trail of parts.trails || []) bits.push(trail)
  const partial = (parts.trailingPartial || '').trim()
  if (partial) {
    // partial เป็น / หรือ /jou — ต่อท้ายด้วยช่องว่างคั่น
    return `${bits.join(' ')}${bits.length ? ' ' : ''}${partial}`.replace(/\s+/g, ' ')
  }
  if (!bits.length) return ''
  return `${bits.join(' ')} `
}

export function deriveSkillMenu(value: string): SkillMenuState {
  const parts = parseSkillInput(value)
  const commandMatch = value.match(TYPING_COMMAND_PATTERN)
  const typingCommand = commandMatch?.[2] ?? ''
  const commandStart = commandMatch ? commandMatch.index! + commandMatch[1].length : -1

  const hasHeadContent = Boolean(parts.head && (parts.text || parts.trails.length))
  const isChaining =
    Boolean(parts.head) &&
    (Boolean(parts.trailingPartial) ||
      (Boolean(commandMatch && commandMatch[1] !== '') && Boolean(typingCommand)))

  const expertQuery = value.match(EXPERT_COMMAND_PATTERN)?.[1].trim() ?? ''
  // ค้นชื่อเฉพาะตอนยังไม่ต่อสกิลท้าย
  const isSearchingByName =
    !typingCommand &&
    !parts.trailingPartial &&
    parts.trails.length === 0 &&
    expertQuery.length >= 2

  const isIconMenuOpen = ROOT_SLASH_OPEN.test(value)
  const isChainMenuOpen =
    !isIconMenuOpen &&
    Boolean(parts.head) &&
    (parts.trailingPartial === '/' ||
      (isChaining && typingCommand === '/') ||
      (hasHeadContent && parts.trailingPartial.startsWith('/') && parts.trailingPartial.length <= 1))

  const used = new Set(
    [parts.head, ...parts.trails].filter(Boolean).map((s) => String(s).toLowerCase())
  )

  let filteredSkills: Skill[] = []
  if (isIconMenuOpen) {
    filteredSkills = SKILLS
  } else if (isChainMenuOpen || (isChaining && typingCommand)) {
    const q = (parts.trailingPartial || typingCommand || '/').toLowerCase()
    filteredSkills = CHAINABLE_SKILLS.filter((skill) => {
      if (used.has(skill.name.toLowerCase())) return false
      return skill.name.toLowerCase().startsWith(q === '/' ? '/' : q)
    })
  } else if (typingCommand) {
    const q = typingCommand.toLowerCase()
    filteredSkills = MENU_SKILLS.filter((skill) => skill.name.toLowerCase().startsWith(q))
  }

  const isCommandComplete = filteredSkills.some(
    (skill) => skill.name.toLowerCase() === typingCommand.toLowerCase()
  )

  return {
    typingCommand,
    commandStart,
    isChaining,
    expertQuery,
    isSearchingByName,
    filteredSkills,
    isCommandComplete,
    isIconMenuOpen,
    isChainMenuOpen,
    activeSkillChip: parts.head
  }
}

export function applySkillToInput(value: string, commandStart: number, skillCommand: string) {
  if (ROOT_SLASH_OPEN.test(value)) return `${skillCommand} `

  const parts = parseSkillInput(value)
  // ต่อสกิลท้ายชื่อ — เก็บ head + text เดิม แล้วเพิ่ม trail
  if (parts.head && (parts.trailingPartial || parts.text || parts.trails.length)) {
    // /all = ดูทุกหมวด → ลบสกิลต่อท้ายอื่นทั้งหมด เหลือแค่ /all
    if (skillCommand === '/all') {
      return buildSkillInput({
        head: parts.head,
        text: parts.text,
        trails: ['/all'],
        trailingPartial: ''
      })
    }
    // เลือกสกิลอื่นตอนมี /all อยู่ → เอา /all ออก แล้วใส่สกิลใหม่แทน
    const withoutAll = parts.trails.filter((t) => t !== '/all')
    if (!withoutAll.includes(skillCommand) && skillCommand !== parts.head) {
      return buildSkillInput({
        head: parts.head,
        text: parts.text,
        trails: [...withoutAll, skillCommand],
        trailingPartial: ''
      })
    }
    return buildSkillInput({
      head: parts.head,
      text: parts.text,
      trails: withoutAll,
      trailingPartial: ''
    })
  }

  const prefix = commandStart >= 0 ? value.slice(0, commandStart) : ''
  return prefix + skillCommand + ' '
}

/** เริ่มโหมดต่อสกิลโดยไม่ล้างข้อความเดิม */
export function beginChainInput(value: string): string {
  const parts = parseSkillInput(value)
  if (!parts.head) {
    const trimmed = value.trim()
    return trimmed ? `${trimmed} /` : '/'
  }
  return buildSkillInput({
    head: parts.head,
    text: parts.text,
    trails: parts.trails,
    trailingPartial: '/'
  })
}

export const needsExpertName = (skillCommand: string) => NAME_ONLY_PATTERN.test(skillCommand)

const SKILL_TOKEN_RE = new RegExp(`\\/(${SKILL_NAMES})(?=\\s|$)`, 'gi')

export type SkillMessagePart =
  | { type: 'skill'; skill: string }
  | { type: 'text'; text: string }

/** แยกข้อความเป็นชิ้น ๆ — สกิลเป็นไอคอน */
export function tokenizeSkillMessage(text: string): SkillMessagePart[] {
  const raw = String(text || '')
    .replace(/\/skills\b/gi, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim()
  if (!raw) return [{ type: 'text', text: String(text || '') }]

  const parts: SkillMessagePart[] = []
  let last = 0
  const re = new RegExp(SKILL_TOKEN_RE.source, 'gi')
  let match: RegExpExecArray | null
  while ((match = re.exec(raw)) !== null) {
    if (match.index > last) {
      const chunk = raw.slice(last, match.index)
      if (chunk.trim() || chunk.includes('\n')) {
        parts.push({ type: 'text', text: chunk.replace(/^\s+/, ' ').replace(/\s+$/, ' ') })
      }
    }
    parts.push({ type: 'skill', skill: normalizeSkillName(match[0]) })
    last = match.index + match[0].length
  }
  if (last < raw.length) {
    const chunk = raw.slice(last)
    if (chunk.trim()) parts.push({ type: 'text', text: chunk.trim() })
  }
  if (!parts.some((p) => p.type === 'skill')) {
    return [{ type: 'text', text: raw }]
  }
  return parts.filter((p) => p.type === 'skill' || (p.type === 'text' && p.text.trim()))
}

export function parseSkillMessage(text: string): { skill: string; rest: string } | null {
  const parts = tokenizeSkillMessage(text)
  const first = parts.find((p) => p.type === 'skill')
  if (!first || first.type !== 'skill') return null
  const rest = parts
    .slice(parts.indexOf(first) + 1)
    .map((p) => (p.type === 'skill' ? p.skill : p.text))
    .join(' ')
    .trim()
  return { skill: first.skill, rest }
}

export function parseSkillChoice(choice: string): string | null {
  const raw = String(choice || '').trim()
  if (!raw.startsWith('/')) return null
  const found = MENU_SKILLS.find((s) => s.name.toLowerCase() === raw.toLowerCase())
  return found?.name || null
}

/** @deprecated ใช้ parseSkillInput แทน — เก็บไว้ให้โค้ดเก่าเรียกได้ */
export function splitSkillChips(value: string): { chips: string[]; rest: string } {
  const parts = parseSkillInput(value)
  const chips = [parts.head, ...parts.trails].filter(Boolean) as string[]
  return { chips, rest: parts.text }
}

/** สกิลต่อท้ายได้ไม่เกิน 4 อัน (รวมสกิลหลักเป็น 5) */
export const MAX_CHAINED_SKILLS = 4
