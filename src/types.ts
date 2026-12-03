// ชนิดข้อมูลที่ใช้ร่วมกันระหว่าง service, hook และ view

export interface AuthUser {
  id: number
  username: string
  email?: string | null
  full_name?: string | null
}

/** สิ่งที่ /api/auth/login และ /api/auth/register คืนกลับมา */
export interface AuthResult {
  access_token: string
  user: AuthUser
}

/** สิ่งที่ GET /api/auth/welcome คืนมา — แยกฟิลด์ไว้ หน้าแชทจัดเป็นรายการเองได้ */
export interface WelcomeInfo {
  greeting: string
  /** เจอตัวจริงในฐานข้อมูลผู้เชี่ยวชาญ มรอ. ไหม — ไม่เจอก็ยังทักทายได้ แค่ไม่มีฟิลด์ข้างล่าง */
  found: boolean
  full_name?: string | null
  position?: string | null
  faculty?: string | null
  unit?: string | null
  /** ชื่อมหาวิทยาลัยแบบเต็ม ไม่ย่อ */
  university?: string | null
  interests: string[]
  total_works: number
  profile_url?: string | null
}

/** สรุปการใช้ token ที่ GET /api/usage คืนมา */
export interface TokenUsage {
  model: string
  prompt_tokens: number
  completion_tokens: number
  total_tokens: number
  month_tokens: number
  reply_count: number
  /** คำตอบเก่าที่ยังไม่มีข้อมูล token เพราะเกิดก่อนเปิดใช้ระบบนับ */
  untracked_replies: number
  /** ค่าใช้จ่ายโดยประมาณ คิดจากเรตที่ตั้งไว้ใน .env ไม่ใช่ยอดจริงจาก OpenAI */
  estimated_cost_usd: number
  month_cost_usd: number
  input_price_per_1m: number
  output_price_per_1m: number
  /** โควตาต่อคน หน่วยดอลลาร์ — null แปลว่าไม่จำกัด */
  budget_usd: number | null
  remaining_usd: number | null
  remaining_tokens: number | null
  /** $1 ใช้ได้กี่ token คิดจากสัดส่วน input/output ที่ผู้ใช้คนนี้ใช้จริง */
  tokens_per_usd: number
}

export interface Message {
  sender: 'user' | 'bot'
  text: string
}

export interface DocItem {
  filename: string
  charCount: number
  wordCount: number
  preview: string
  fileUrl?: string
  fullText?: string
  /** โฟลเดอร์ในโปรเจกต์ (null = ราก) */
  folderId?: number | null
  folderName?: string | null
  uploadedBy?: number | null
  uploadedByName?: string | null
}

/** โฟลเดอร์จัดกลุ่มไฟล์ในโปรเจกต์ — ทุกห้องแชทในโปรเจกต์ใช้ร่วมกัน */
export interface ProjectFolder {
  id: number
  project_id: number
  name: string
  parent_id?: number | null
  created_by?: number | null
  created_by_name?: string | null
  file_count?: number
  created_at?: string | null
}

export interface ProjectItem {
  id: number
  name: string
  created_at: string
  is_owner?: boolean
  role?: 'owner' | 'collaborator' | string
  share_token?: string | null
  member_count?: number
}

export interface ProjectMember {
  user_id: number
  name: string
  email?: string | null
  role: string
  joined_at?: string | null
}

/** บัญชีในระบบที่หัวหน้าโครงการค้นหาเพื่อเชิญเป็นผู้ร่วม */
export interface InviteUserCandidate {
  id: number
  username: string
  full_name?: string | null
  email?: string | null
  name: string
  already_member: boolean
}

export interface ProjectPresence {
  user_id: number
  name: string
  activity: string
  detail?: string | null
  filename?: string | null
  topic?: string | null
  field_id?: string | null
  label: string
  is_self: boolean
  last_seen?: string | null
}

export interface ProjectShareLink {
  project_id: number
  project_name: string
  share_token: string
  path: string
}

export interface JoinProjectResult {
  project_id: number
  project_name: string
  role: string
  already_member: boolean
}

/** โหมดคิดของห้องแชท */
export type AiMode = 'general' | 'docs'

export interface ChatSession {
  id: number
  name: string
  project_id: number | null
  /** โฟลเดอร์โปรเจกต์ที่ห้องนี้ใช้เป็นบริบท AI — null = ไฟล์โปรเจกต์ทั้งหมด */
  context_folder_id?: number | null
  context_folder_name?: string | null
  /** general = ภายนอก+ไฟล์ | docs = เฉพาะเอกสารที่เลือก */
  ai_mode?: AiMode | string | null
  created_at: string
}

/** ข้อมูลก้อนเดียวที่ GET /api/bootstrap คืนมาตอนเปิดหน้าเว็บ */
export interface BootstrapData {
  projects: ProjectItem[]
  normal_sessions: ChatSession[]
  project_sessions: Record<number, ChatSession[]>
}

export interface ChatReply {
  reply: string
  doc_updated?: boolean
  updated_filename?: string
  /** คืนเมื่อใช้คำสั่ง /folder — อัปเดตสถานะโฟลเดอร์ของห้อง */
  context_folder_id?: number | null
  context_folder_name?: string | null
  /** คืนเมื่อสลับโหมดคิด */
  ai_mode?: AiMode | string | null
}

export interface UploadResult {
  filename: string
  file_url: string
  reply: string
}

/** นักวิจัยหนึ่งคนจากฐานข้อมูลผู้เชี่ยวชาญ มรอ. ใช้ตอนเลือกชื่อในเมนู /user */
export interface ExpertBrief {
  users_id: number
  prefix: string
  full_name: string
  display_name: string
  en_name: string
  position: string
  faculty: string
  unit: string
  picture_url: string
  profile_url: string
}

export type ViewName =
  | 'chat'
  | 'projects_dashboard'
  | 'project_workspace'
  | 'settings'
  | 'help'

/** ช่องกรอกหนึ่งช่องที่ระบบสแกนเจอในแบบฟอร์ม .docx */
/** ความคืบหน้าตอน AI ทยอยกรอกฟอร์มให้ — null คือไม่ได้กำลังกรอกอยู่ */
export interface AutofillProgress {
  /** จำนวนช่องที่ AI ตอบกลับมาทั้งหมด */
  total: number
  /** กรอกไปแล้วกี่ช่อง */
  done: number
  /** ช่องที่กำลังกรอกอยู่ตอนนี้ — null ตอนกรอกครบแล้ว */
  fieldId: string | null
  /** ชื่อช่องที่กำลังกรอก ไว้ขึ้นให้ผู้ใช้อ่าน */
  label: string
}

export interface FormField {
  id: string
  label: string
  kind: 'text' | 'textarea' | 'select' | 'checkbox' | 'cell' | 'section' | 'label' | 'gap'
  /** ลำดับย่อหน้าในเอกสาร ใช้คู่กับ occurrence เพื่อชี้ช่องให้ตรงจุดเดียว */
  paragraph_index: number
  /** ช่องที่เท่าไรในย่อหน้านั้น เริ่มจาก 0 */
  occurrence: number
  /** ข้อความจริงในไฟล์ที่จะถูกแทน เช่น จุดไข่ปลา */
  placeholder: string
  /** ข้อความทั้งย่อหน้า ใช้ตรวจว่าจับคู่กับจุดในหน้าเว็บถูกตัวไหม */
  context: string
  in_table: boolean
  placeholder_is_unique: boolean
  boxes?: number
}

/** หัวข้อที่กำลังกรอกอยู่ตอนนี้ — ใช้วงช่องบนหน้ากระดาษและรับคำตอบจากแชทลงช่อง */
export interface FormTopicScope {
  title: string
  /** รหัสช่องกรอกทั้งหมดของหัวข้อนี้ เรียงตามที่อยู่ในเอกสาร */
  fieldIds: string[]
}

/** เอกสารหนึ่งฉบับที่ถูกเก็บไว้ตอนกดบันทึก ย้อนกลับมาได้ */
export interface DocumentVersion {
  /** รหัสเวอร์ชัน = เวลาที่บันทึก (20260922-153012) เรียงตามเวลาได้ในตัว */
  id: string
  saved_at: string
  /** บันทึกย่อว่าเวอร์ชันนี้มาจากการกดอะไร เช่น "บันทึกช่องกรอก" */
  note: string
  /** จำนวนช่องที่มีค่าในเวอร์ชันนั้น */
  filled: number
  size: number
  manual_edit?: string | null
}

/** ผลการสแกนแบบฟอร์มหนึ่งใบ พร้อมค่าที่เคยกรอกไว้ */
export interface FormSchema {
  filename: string
  /** ต้นฉบับที่ยังไม่ถูกกรอก หน้าเว็บต้องเรนเดอร์จากตัวนี้เสมอ */
  template_url: string
  fields: FormField[]
  values: Record<string, string>
  stats?: Record<string, unknown>
  /** ลายนิ้วมือของไฟล์ต้นฉบับ (form_fields.document_fingerprint) ใช้เทียบกับหน้ากระดาษที่สร้างไว้ */
  fingerprint?: string | null
  /** รูปแบบเอกสารที่ผู้ใช้ตั้งไว้ครั้งก่อน */
  layout?: FormLayout | null
  /** เวลาที่ไฟล์ถูกแก้ไขอิสระแบบ Word (ONLYOFFICE) ครั้งล่าสุด — null คือยังไม่เคย */
  manual_edit?: string | null
}

/**
 * รูปแบบเอกสารที่ผู้ใช้ตั้งจากแผง "จัดรูปแบบ" — มีผลทั้งหน้าเว็บและไฟล์ Word ที่ดาวน์โหลด
 * ค่าที่ไม่ได้ตั้งคือ "ตามต้นฉบับ" (backend/form_style.py เป็นตัวใช้ค่าพวกนี้กับไฟล์ Word)
 */
export interface FormLayout {
  /** ฟอนต์ทั้งเอกสาร */
  fontFamily?: string
  /** ย่อ/ขยายตัวอักษรทั้งเอกสารเป็นสัดส่วน 1 = ตามต้นฉบับ */
  fontScale?: number
  /** ระยะห่างบรรทัดเป็นสัดส่วน 1 = ตามต้นฉบับ */
  lineSpacing?: number
  /** ระยะขอบกระดาษ (ซม.) null = ตามต้นฉบับ */
  margins?: { top: number; right: number; bottom: number; left: number } | null
  /** ลำดับย่อหน้า (data-pi) ที่ต้องขึ้นหน้าใหม่ */
  pageBreaks?: number[]
  fillBold?: boolean
  fillItalic?: boolean
  fillUnderline?: boolean
}
