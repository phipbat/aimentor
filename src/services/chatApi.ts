// ที่เดียวที่คุยกับ backend — ถ้า endpoint เปลี่ยน แก้แค่ไฟล์นี้ไฟล์เดียว
import axios from 'axios'
import type {
  AuthResult,
  AuthUser,
  BootstrapData,
  ChatReply,
  ChatSession,
  DocItem,
  ProjectFolder,
  DocumentVersion,
  ExpertBrief,
  FormSchema,
  InviteUserCandidate,
  JoinProjectResult,
  Message,
  ProjectItem,
  ProjectMember,
  ProjectPresence,
  ProjectShareLink,
  TokenUsage,
  UploadResult,
  WelcomeInfo
} from '../types'

// Dev ยิงตรงไปที่ uvicorn, production ยิงผ่าน IIS ที่ subpath /aimentor
export const API_BASE_URL = import.meta.env.DEV ? 'http://127.0.0.1:8000' : '/aimentor'
axios.defaults.baseURL = API_BASE_URL

/**
 * ชื่อไฟล์ต้อง encode ก่อนต่อเป็น URL เสมอ
 *
 * ชื่อแบบฟอร์มบางใบมี % อยู่ในชื่อ (เช่น "เงินอุดหนุน 10%") ถ้าใส่ดิบ ๆ เบราว์เซอร์
 * จะอ่านเป็นรหัส escape ที่ไม่สมบูรณ์ แล้วชี้ไปผิดไฟล์หรือไม่ก็พังทั้ง URL
 */
export const uploadFileUrl = (filename: string) =>
  `${API_BASE_URL}/uploads/${encodeURIComponent(filename)}`

/** request ที่ถูกยกเลิกเองไม่ใช่ error จริง ต้องแยกออกไม่ให้ไปขึ้นข้อความเตือนผู้ใช้ */
export const isRequestCanceled = (error: unknown) => axios.isCancel(error)

/** 404 ของ endpoint แปลว่า backend บนเครื่องนั้นยังไม่ได้อัปเดต ไม่ใช่ว่าค้นแล้วไม่เจอ */
export const isEndpointMissing = (error: unknown) =>
  axios.isAxiosError(error) && error.response?.status === 404

/** 401 แปลว่า token หมดอายุหรือบัญชีถูกลบ interceptor เด้งไปหน้า login ให้แล้ว ไม่ใช่ error ที่ต้องแจ้ง */
export const isUnauthorized = (error: unknown) =>
  axios.isAxiosError(error) && error.response?.status === 401

/** ดึงข้อความ error ที่อ่านรู้เรื่องออกมาจาก error ของ axios */
export function getErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data
    const detail = data && typeof data === 'object' ? (data as { detail?: unknown }).detail : undefined
    if (typeof detail === 'string' && detail.trim()) {
      // Starlette/FastAPI คืน "Not Found" เป็นข้อความดิบ — แปลให้ผู้ใช้เข้าใจ
      if (/^not\s*found$/i.test(detail.trim())) return fallback
      return detail
    }

    // 422 ของ FastAPI ส่ง detail มาเป็น array ของ error รายฟิลด์ ต้องดึงแต่ข้อความออกมา
    // ถ้าปล่อยเป็น object ไป React จะ crash ตอนเอาไปแสดงผล
    if (Array.isArray(detail)) {
      const messages = detail.map((item) => item?.msg).filter(Boolean)
      if (messages.length) return messages.join(', ')
    }

    if (typeof data === 'string' && data.trim()) {
      if (/^not\s*found$/i.test(data.trim())) return fallback
      // กัน HTML 404 ทั้งหน้า
      if (data.length < 200 && !data.includes('<')) return data
    }

    if (error.response?.status === 404) {
      const path = String(error.config?.url || '')
      if (/generate-image|image-presets|suggest-images|plan-framework|generate-framework/.test(path)) {
        return (
          'เซิร์ฟเวอร์ยังไม่มีระบบสร้างภาพ (API 404) — ' +
          'ต้องอัปเดต backend บนเครื่องเซิร์ฟเวอร์แล้วรีสตาร์ทบริการ AiMentorAPI'
        )
      }
      return fallback
    }
    return error.message || fallback
  }
  return fallback
}

// ---- Token ----
const TOKEN_STORAGE_KEY = 'aimentor_token'

export const getToken = () => localStorage.getItem(TOKEN_STORAGE_KEY)
export const saveToken = (token: string) => localStorage.setItem(TOKEN_STORAGE_KEY, token)
export const clearToken = () => localStorage.removeItem(TOKEN_STORAGE_KEY)

// แนบ token ไปกับทุก request ให้อัตโนมัติ จะได้ไม่ต้องใส่เองทีละที่
axios.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

let unauthorizedHandler: (() => void) | null = null

/** ให้ useAuth มาลงทะเบียนไว้ว่าจะทำอะไรเมื่อ token ใช้ไม่ได้แล้ว */
export const setUnauthorizedHandler = (handler: () => void) => {
  unauthorizedHandler = handler
}

// token หมดอายุหรือถูกลบบัญชี -> ล้างทิ้งแล้วเด้งกลับหน้า login
// ยกเว้น endpoint ของ auth เอง เพราะ 401 ตรงนั้นแปลว่า "รหัสผ่านผิด" ไม่ใช่ "หมดอายุ"
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url ?? ''
    if (error.response?.status === 401 && !url.startsWith('/api/auth/')) {
      clearToken()
      unauthorizedHandler?.()
    }
    return Promise.reject(error)
  }
)

// ---- Auth ----
export const fetchAuthConfig = async (): Promise<{ allow_registration: boolean }> =>
  (await axios.get('/api/auth/config')).data

export const login = async (email: string, password: string): Promise<AuthResult> =>
  (await axios.post('/api/auth/login', { email, password })).data

export const register = async (
  fullName: string,
  email: string,
  password: string
): Promise<AuthResult> =>
  (await axios.post('/api/auth/register', { full_name: fullName, email, password })).data

/** ใช้ตอนเปิดหน้าเว็บ เพื่อเช็คว่า token ที่เก็บไว้ยังใช้ได้อยู่ไหม */
export const fetchMe = async (): Promise<AuthUser> => (await axios.get('/api/auth/me')).data

/** คำทักทาย + ข้อมูลผู้เชี่ยวชาญของผู้ใช้ที่ login อยู่ — เรียกใหม่ทุกครั้งที่เข้าแชท จะได้เห็นข้อมูลล่าสุดเสมอ */
export const fetchWelcome = async (): Promise<WelcomeInfo> =>
  (await axios.get('/api/auth/welcome')).data

/** backend ออก token ใหม่มาให้ด้วย เครื่องที่ใช้อยู่จะได้ไม่หลุดออกจากระบบ */
export const updateFullName = async (fullName: string): Promise<AuthResult> =>
  (await axios.post('/api/auth/full-name', { full_name: fullName })).data

export const changePassword = async (
  currentPassword: string,
  newPassword: string
): Promise<{ message: string; access_token: string }> =>
  (await axios.post('/api/auth/change-password', {
    current_password: currentPassword,
    new_password: newPassword
  })).data

// ---- Bootstrap ----
export const fetchBootstrap = async (): Promise<BootstrapData> =>
  (await axios.get('/api/bootstrap')).data

// ---- Sessions ----
export const fetchNormalSessions = async (): Promise<ChatSession[]> =>
  (await axios.get('/api/sessions')).data

export const fetchProjectSessions = async (projectId: number): Promise<ChatSession[]> =>
  (await axios.get(`/api/sessions?project_id=${projectId}`)).data

export const createSession = async (name: string, projectId: number | null): Promise<ChatSession> =>
  (await axios.post('/api/sessions', { name, project_id: projectId })).data

/** backend จะคืนห้องว่างเดิมถ้ามีอยู่แล้ว ไม่สร้างซ้ำ */
export const createNewChat = async (): Promise<ChatSession> =>
  (await axios.post('/api/sessions/new-chat')).data

export const deleteSession = async (sessionId: number): Promise<void> => {
  await axios.delete(`/api/sessions/${sessionId}`)
}

/** ผูกห้องแชทกับโฟลเดอร์โปรเจกต์ — AI อ่านไฟล์ในโฟลเดอร์นั้น */
export const setSessionContextFolder = async (
  sessionId: number,
  folderId: number | null
): Promise<{
  ok: boolean
  context_folder_id: number | null
  context_folder_name: string | null
  ai_mode?: string
  message: string
}> =>
  (await axios.post(`/api/sessions/${sessionId}/context-folder`, { folder_id: folderId })).data

export const setSessionAiMode = async (
  sessionId: number,
  aiMode: 'general' | 'docs'
): Promise<{
  ok: boolean
  ai_mode: string
  context_folder_id: number | null
  context_folder_name: string | null
  message: string
}> =>
  (await axios.post(`/api/sessions/${sessionId}/ai-mode`, { ai_mode: aiMode })).data

// ---- Projects ----
export const createProject = async (name: string): Promise<ProjectItem> =>
  (await axios.post('/api/projects', { name })).data

export const renameProject = async (id: number, name: string): Promise<void> => {
  await axios.post('/api/projects/rename', { id, name })
}

export const deleteProject = async (id: number): Promise<void> => {
  await axios.post(`/api/projects/delete/${id}`)
}

export const getProject = async (projectId: number): Promise<ProjectItem> =>
  (await axios.get(`/api/projects/${projectId}`)).data

export const getProjectShareLink = async (projectId: number): Promise<ProjectShareLink> =>
  (await axios.get(`/api/projects/${projectId}/share`)).data

export const regenerateProjectShareLink = async (projectId: number): Promise<ProjectShareLink> =>
  (await axios.post(`/api/projects/${projectId}/share/regenerate`)).data

export const joinProjectByToken = async (token: string): Promise<JoinProjectResult> =>
  (await axios.post(`/api/projects/join/${encodeURIComponent(token)}`)).data

export const listProjectMembers = async (projectId: number): Promise<ProjectMember[]> =>
  (await axios.get(`/api/projects/${projectId}/members`)).data

export const searchProjectInviteUsers = async (
  projectId: number,
  q: string,
  signal?: AbortSignal
): Promise<InviteUserCandidate[]> =>
  (await axios.get(`/api/projects/${projectId}/members/search`, {
    params: { q },
    signal
  })).data

export const addProjectMembers = async (
  projectId: number,
  userIds: number[]
): Promise<{ added: InviteUserCandidate[]; skipped: unknown[]; member_count: number }> =>
  (await axios.post(`/api/projects/${projectId}/members/add`, { user_ids: userIds })).data

export const removeProjectMember = async (projectId: number, memberUserId: number): Promise<void> => {
  await axios.post(`/api/projects/${projectId}/members/${memberUserId}/remove`)
}

export const upsertProjectPresence = async (
  projectId: number,
  activity: string,
  detail?: string | null,
  extra?: { filename?: string | null; topic?: string | null; field_id?: string | null }
): Promise<void> => {
  await axios.post(`/api/projects/${projectId}/presence`, {
    activity,
    detail: detail || null,
    filename: extra?.filename || null,
    topic: extra?.topic || null,
    field_id: extra?.field_id || null
  })
}

export const listProjectPresence = async (projectId: number): Promise<ProjectPresence[]> =>
  (await axios.get(`/api/projects/${projectId}/presence`)).data

// ---- Chat ----
export const fetchHistory = async (sessionId: number): Promise<Message[]> =>
  (await axios.get(`/api/chat/history?session_id=${sessionId}`)).data

export const sendMessage = async (
  message: string,
  sessionId: number,
  form?: { filename: string; values: Record<string, string> },
  researcher?: { users_id?: number; full_name?: string; display_name?: string } | null,
  /** ชุดรู้รวมทั้งหมด — Skills แพ็กผลงานทุกคนให้ AI */
  researchers?: Array<{ users_id?: number; full_name?: string; display_name?: string }> | null,
  /** โหมดคิด: general | docs */
  aiMode?: 'general' | 'docs' | null
): Promise<ChatReply> => {
  const filled = form
    ? Object.fromEntries(Object.entries(form.values).filter(([, value]) => String(value || '').trim()))
    : undefined
  const team = (researchers?.length ? researchers : researcher ? [researcher] : [])
    .slice(0, 3)
    .map((row) => ({
      users_id: row.users_id || undefined,
      full_name: (row.full_name || '').trim() || undefined,
      display_name: (row.display_name || '').trim() || undefined
    }))
    .filter((row) => row.users_id || row.full_name || row.display_name)
  const lead = team[0]
  const name = (lead?.full_name || lead?.display_name || '').trim()
  return (
    await axios.post('/api/chat', {
      message,
      session_id: sessionId,
      form_filename: form?.filename,
      form_values: filled && Object.keys(filled).length ? filled : undefined,
      researcher_id: lead?.users_id || undefined,
      researcher_name: name || undefined,
      researchers: team.length ? team : undefined,
      ai_mode: aiMode || undefined
    })
  ).data
}

// ---- Usage ----
export const fetchUsage = async (): Promise<TokenUsage> => (await axios.get('/api/usage')).data

// ---- Documents ----
export const uploadDocument = async (file: File, sessionId: number): Promise<UploadResult> => {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('session_id', sessionId.toString())

  const res = await axios.post('/api/chat/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return res.data
}

/** ดึงแบบฟอร์มทุนวิจัยเข้ามาเป็นเอกสารในห้องแชท ไฟล์จะถูกโหลดฝั่ง backend ไม่ผ่านเบราว์เซอร์ */
export const importResearchForm = async (
  formId: number,
  sessionId: number,
  title?: string
): Promise<UploadResult> =>
  (await axios.post('/api/chat/import-form', {
    form_id: formId,
    session_id: sessionId,
    ...(title ? { title } : {})
  })).data

export const fetchDocumentText = async (filename: string): Promise<string> =>
  (await axios.get(`/api/chat/document/${encodeURIComponent(filename)}`)).data.text

export const deleteDocument = async (filename: string): Promise<void> => {
  await axios.post('/api/chat/document/delete', { filename })
}

type ProjectDocRow = {
  filename: string
  char_count?: number
  word_count?: number
  preview?: string
  file_url?: string
  folder_id?: number | null
  folder_name?: string | null
  uploaded_by?: number | null
  uploaded_by_name?: string | null
}

const mapProjectDoc = (row: ProjectDocRow): DocItem => ({
  filename: row.filename,
  charCount: row.char_count ?? 0,
  wordCount: row.word_count ?? 0,
  preview: row.preview ?? '',
  fileUrl: uploadFileUrl(row.filename),
  folderId: row.folder_id ?? null,
  folderName: row.folder_name ?? null,
  uploadedBy: row.uploaded_by ?? null,
  uploadedByName: row.uploaded_by_name ?? null
})

/** ไฟล์ที่ผูกกับโปรเจกต์ (ไม่ผูกห้องแชท) — สมาชิกทุกคนเห็น AI ในทุกห้องใช้ร่วมกัน */
export const fetchProjectDocuments = async (projectId: number): Promise<DocItem[]> => {
  const rows = (await axios.get(`/api/projects/${projectId}/documents`)).data as ProjectDocRow[]
  return rows.map(mapProjectDoc)
}

export const fetchProjectFolders = async (projectId: number): Promise<ProjectFolder[]> =>
  (await axios.get(`/api/projects/${projectId}/folders`)).data

export const createProjectFolder = async (
  projectId: number,
  name: string,
  parentId?: number | null
): Promise<ProjectFolder> =>
  (await axios.post(`/api/projects/${projectId}/folders`, {
    name,
    parent_id: parentId ?? null
  })).data

export const renameProjectFolder = async (
  projectId: number,
  folderId: number,
  name: string
): Promise<ProjectFolder> =>
  (await axios.post(`/api/projects/${projectId}/folders/${folderId}/rename`, { name })).data

export const deleteProjectFolder = async (projectId: number, folderId: number): Promise<void> => {
  await axios.post(`/api/projects/${projectId}/folders/${folderId}/delete`)
}

export const uploadProjectDocument = async (
  projectId: number,
  file: File,
  folderId?: number | null
): Promise<DocItem> => {
  const formData = new FormData()
  formData.append('file', file)
  if (folderId != null) formData.append('folder_id', String(folderId))
  const res = await axios.post(`/api/projects/${projectId}/documents`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return mapProjectDoc(res.data)
}

export const moveProjectDocument = async (
  projectId: number,
  filename: string,
  folderId: number | null
): Promise<DocItem> => {
  const row = (
    await axios.post(`/api/projects/${projectId}/documents/move`, {
      filename,
      folder_id: folderId
    })
  ).data as ProjectDocRow
  return mapProjectDoc(row)
}

export const deleteProjectDocument = async (
  projectId: number,
  filename: string
): Promise<void> => {
  await axios.post(`/api/projects/${projectId}/documents/delete`, { filename })
}

// ---- Experts ----
export const searchExperts = async (q: string, signal?: AbortSignal): Promise<ExpertBrief[]> =>
  (await axios.get('/api/experts/search', { params: { q, limit: 6 }, signal })).data.results

// ---- Form filling ----
/** ช่องกรอกทั้งหมดของแบบฟอร์มนี้ พร้อมค่าที่เคยกรอกไว้ */
/**
 * ต้นฉบับที่ยังไม่ถูกกรอก ใช้เรนเดอร์หน้าเอกสารสำหรับกรอก
 *
 * ประกอบ URL ฝั่งนี้เหมือน uploadFileUrl ไม่ใช้ค่าที่ backend ส่งมา เพราะ backend
 * เขียน path เป็น /aimentor/... ซึ่งถูกเฉพาะตอน production ที่ IIS rewrite ให้
 * ส่วนตอน dev เรายิงตรงไปที่ uvicorn ซึ่ง mount ไฟล์ไว้ที่ /uploads เฉย ๆ
 */
export const templateFileUrl = (filename: string) =>
  `${API_BASE_URL}/uploads/_templates/${encodeURIComponent(filename)}`

export const fetchFormSchema = async (filename: string, refresh = false): Promise<FormSchema> =>
  (await axios.get(`/api/chat/document/${encodeURIComponent(filename)}/fields`, {
    params: refresh ? { refresh: true } : undefined
  })).data

/** บันทึกค่าลงไฟล์ Word จริง ส่งค่าว่างมาเพื่อล้างช่องนั้นได้ */
export const saveFormValues = async (
  filename: string,
  values: Record<string, string>,
  /** ฟอนต์ ขนาด ระยะบรรทัด ขอบกระดาษ จุดขึ้นหน้าใหม่ — ไม่ส่งมา = ใช้ที่เคยตั้งไว้ */
  layout?: FormSchema['layout'],
  /** ผู้ใช้ยืนยันแล้วว่ายอมให้ไฟล์ที่แก้ไขอิสระไว้ถูกสร้างใหม่จากต้นฉบับ */
  overwriteManual = false
): Promise<{ filename: string; applied: number; values: Record<string, string>; layout?: FormSchema['layout'] }> =>
  (
    await axios.post(`/api/chat/document/${encodeURIComponent(filename)}/fields`, {
      values,
      layout,
      overwrite_manual: overwriteManual
    })
  ).data

/** 409 จากการบันทึกช่องกรอก = ไฟล์ถูกแก้ไขอิสระไว้ ต้องถามผู้ใช้ก่อนทับ */
export const isConflict = (error: unknown) =>
  axios.isAxiosError(error) && error.response?.status === 409

// ---- ตัวแก้ไข Word อิสระ (SuperDoc) ----

/** ส่งไฟล์ .docx ที่แก้ในตัวแก้ไขกลับไปเขียนทับไฟล์บนเซิร์ฟเวอร์ */
export const saveOfficeDocx = async (
  filename: string,
  docx: Blob
): Promise<{ filename: string; manual_edit?: string | null }> => {
  const form = new FormData()
  form.append('file', docx, filename)
  return (await axios.post(`/api/office/save/${encodeURIComponent(filename)}`, form)).data
}

/** เวอร์ชันที่เคยกดบันทึกไว้ของเอกสารนี้ ใหม่สุดอยู่บนสุด */
export const listDocumentVersions = async (
  filename: string
): Promise<{ filename: string; versions: DocumentVersion[] }> =>
  (await axios.get(`/api/chat/document/${encodeURIComponent(filename)}/versions`)).data

/** เอาเวอร์ชันที่เลือกกลับมาเป็นไฟล์ปัจจุบัน — สภาพปัจจุบันถูกเก็บเป็นเวอร์ชันก่อนเสมอ */
export const restoreDocumentVersion = async (
  filename: string,
  versionId: string
): Promise<{ filename: string; restored: string; values: Record<string, string> }> =>
  (await axios.post(
    `/api/chat/document/${encodeURIComponent(filename)}/versions/${encodeURIComponent(versionId)}/restore`
  )).data

/** ให้ AI เติมค่าให้ ยังไม่เขียนลงไฟล์จนกว่าผู้ใช้จะกดบันทึก */
export const autofillFormValues = async (
  filename: string,
  sessionId: number | null,
  /** ค่าที่ผู้ใช้เพิ่งตอบผ่านตัวช่วยถามทีละส่วน ยังไม่ได้บันทึกลงไฟล์
      ต้องส่งไปด้วย ไม่งั้น backend จะถือว่าช่องพวกนั้นยังว่างแล้ว AI เขียนทับ */
  answers?: Record<string, string>
): Promise<{ values: Record<string, string>; filled: number; message: string }> =>
  (await axios.post(`/api/chat/document/${encodeURIComponent(filename)}/autofill`, {
    session_id: sessionId,
    answers: answers ?? {}
  })).data

export interface ImagePreset {
  id: string
  label: string
  group: string
  kind: string
  idea: string
}

export interface FrameworkBox {
  id: string
  label: string
  role?: string
  equipment: string[]
}

export interface FrameworkPlan {
  title: string
  summary: string
  boxes: FrameworkBox[]
}

/** เมนูอุปกรณ์สำเร็จรูปสำหรับใส่ในแบบฟอร์ม */
export const fetchImagePresets = async (): Promise<ImagePreset[]> =>
  (await axios.get('/api/chat/image-presets')).data.presets ?? []

/** ขั้นที่ 1: วางแผนกรอบแนวคิด + อุปกรณ์ต่อกล่อง */
export const planFramework = async (payload: {
  project_title?: string
  topic?: string
  faculty?: string
  hint?: string
}): Promise<FrameworkPlan> =>
  (await axios.post('/api/chat/plan-framework', payload, { timeout: 90000 })).data

/** ขั้นที่ 2: เจนรูปอุปกรณ์ตามแผนใส่ในกรอบแนวคิด */
export const generateFrameworkImage = async (payload: {
  boxes: FrameworkBox[]
  plan_title?: string
  project_title?: string
  faculty?: string
}): Promise<{ data_url: string; prompt: string; model: string }> =>
  (await axios.post('/api/chat/generate-framework-image', payload, { timeout: 180000 })).data

/** สร้างรูปจริง (อุปกรณ์ / 3D / จากไอเดียที่พิมพ์) */
export const generateFormImage = async (payload: {
  kind?: string
  label?: string
  idea?: string
  project_title?: string
  faculty?: string
}): Promise<{ data_url: string; prompt: string; model: string }> =>
  (await axios.post('/api/chat/generate-image', payload, { timeout: 180000 })).data

export type ImageSuggestionMode = 'diagram' | 'photo' | 'chart'

export interface ImageSuggestionChart {
  type: 'bar' | 'line' | 'pie'
  labels: string[]
  values: number[]
  title?: string
}

export interface ImageSuggestion {
  id: string
  mode: ImageSuggestionMode
  label: string
  blurb: string
  reason: string
  template?: string
  nodes?: string[]
  kind?: string
  idea?: string
  chart?: ImageSuggestionChart
}

export interface SuggestImagesResult {
  domain: string
  suggestions: ImageSuggestion[]
  sources?: { web_count?: number; has_researcher?: boolean; fallback?: boolean }
}

/** Research ตามหัวข้อแล้วเสนอแผนภาพ / รูปจริง / กราฟ */
export const suggestImages = async (payload: {
  project_title?: string
  section_title?: string
  faculty?: string
  hint?: string
  researcher_name?: string
  researcher_id?: number | null
}): Promise<SuggestImagesResult> =>
  (await axios.post('/api/chat/suggest-images', payload, { timeout: 90000 })).data
