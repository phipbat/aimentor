import { useState, useRef, useEffect, useMemo } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDialog } from './useAppDialog'
import * as chatApi from '../services/chatApi'
import type {
  AiMode,
  AutofillProgress,
  ChatSession,
  DocItem,
  FormField,
  FormSchema,
  FormTopicScope,
  Message,
  ProjectFolder,
  ProjectItem
} from '../types'

const normalizeAiMode = (value?: string | null): AiMode =>
  String(value || '').trim().toLowerCase() === 'docs' ? 'docs' : 'general'
import { canWriteFormValue,cleanAnswerText,containsCjk,filterFormFillChoices,formatFileUploadMessage,getSearchQueryFromMessage,getUploadedFilename,isChatFillerText,isIncompleteFormValue,isLongContentField,isPageLengthField,isPageLengthTopic,isSubstantialFormValue,isThaiOnlyProseTopic,isTitleLikeField,parseDocumentStats,parseMessageChoices,peelFieldEnvelope,sanitizeFormContent,stripCjk,stripEnglishFromThaiProse} from '../utils/messageFormat'
import {
  pageLengthInstruction,
  parsePageLengthChoice,
  type PageLengthChoice
} from '../utils/pageLength'
import { formatObjectivePicks, formatObjectiveText, isObjectiveField, isObjectiveLabel } from '../utils/objectiveFormat'
import {
  extractScopedValuesFromReply,
  isBilingualChoice,
  isFormQuestionText,
  looksLikeMultiFieldDump,
  parseAnswerPicks,
  parseLangPairFromText,
  resolveLangPairChoices,
  splitInlineThaiEnglish
} from '../utils/answerFields'
import {
  bindDraftToFields,
  draftFromValues,
  draftHasData,
  groupTableFields,
  isTableField,
  isTableTopic,
  parseFormTables,
  skeletonDraftFromFields,
  stripFormMeta
} from '../utils/formTables'
import {
  buildFormTopics,
  displayFieldLabel,
  headerValuesFrom,
  isContinuationField,
  isDiagramTopic,
  isLangPairTopic,
  isProjectTitleField,
  isProjectTitleTopic,
  projectTitlePairLabels,
  topicCompletionFieldIds
} from '../components/forms/questionHints'
import type { DirectoryPerson } from '../components/forms/questionHints'
import { findPaperForm } from '../components/forms'

/** ที่เก็บนักวิจัยที่รู้รวมไว้ (สูงสุด 3 คน) ใช้เติมหัวหนังสือ + บริบท AI */
const PROFILES_KEY = 'aimentor_profiles'
/** คีย์เก่า — อ่านครั้งเดียวแล้วย้ายมาเป็นรายการ */
const LEGACY_PROFILE_KEY = 'aimentor_profile'
const MAX_TEAM_RESEARCHERS = 3

function normalizePersonName(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, ' ')
}

function personKey(person: Pick<DirectoryPerson, 'full_name' | 'display_name'>) {
  return normalizePersonName(person.full_name || person.display_name || '')
}

function readStoredProfiles(): DirectoryPerson[] {
  try {
    const raw = localStorage.getItem(PROFILES_KEY)
    if (raw) {
      const rows = JSON.parse(raw) as DirectoryPerson[]
      if (Array.isArray(rows)) {
        return rows
          .filter((row) => row && (row.display_name || row.full_name))
          .slice(0, MAX_TEAM_RESEARCHERS)
      }
    }
    const legacy = localStorage.getItem(LEGACY_PROFILE_KEY)
    if (legacy) {
      const person = JSON.parse(legacy) as DirectoryPerson
      if (person?.display_name || person?.full_name) return [person]
    }
  } catch {
    // โหมดส่วนตัวเขียน/อ่าน localStorage ไม่ได้
  }
  return []
}

/**
 * ชื่อห้องแชทก่อนที่ระบบจะตั้งชื่อให้จากข้อความแรก
 *
 * ห้องที่สร้างไว้ก่อนเปลี่ยนมาใช้ชื่อไทยยังชื่อ "New Chat" อยู่ในฐานข้อมูล
 * การเช็คว่า "ยังไม่ได้ตั้งชื่อ" จึงต้องรับทั้งสองแบบ (ฝั่ง backend ก็เช็คคู่เดียวกัน)
 */
const DEFAULT_SESSION_NAME = 'แชทใหม่'
const isUnnamedSession = (name: string) => name === DEFAULT_SESSION_NAME || name === 'New Chat'

const CONNECTION_ERROR =
  'ขออภัยครับ ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ Backend ได้ โปรดตรวจสอบว่าคุณได้รัน Python server หรือยัง'

const flattenProjectSessions = (byProject: Record<number, ChatSession[]>): ChatSession[] =>
  Object.values(byProject ?? {}).flat()

export function useChat() {
  const dialog = useAppDialog()
  const [messages, setMessages] = useState<Message[]>([])
  const [projects, setProjects] = useState<ProjectItem[]>([])
  const [normalSessions, setNormalSessions] = useState<ChatSession[]>([])
  const [projectSessions, setProjectSessions] = useState<Record<number, ChatSession[]>>({})
  const [activeSession, setActiveSession] = useState<ChatSession | null>(null)
  const [expandedProjects, setExpandedProjects] = useState<Record<number, boolean>>({})

  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [isInitialized, setIsInitialized] = useState(false)
  const [isHistoryLoading, setIsHistoryLoading] = useState(true)

  const navigate = useNavigate()

  // Document Monitor States
  const [selectedDocName, setSelectedDocName] = useState<string | null>(null)
  // เนื้อหาเต็มของเอกสารที่โหลดมาแล้ว เก็บเป็น state เพราะรายการเอกสารคำนวณจากค่านี้ด้วย
  const [fullTexts, setFullTexts] = useState<Record<string, string>>({})
  const [rightSidebarOpen, setRightSidebarOpen] = useState(false)
  const [reloadCounter, setReloadCounter] = useState(0)
  /** ไฟล์คลังโปรเจกต์ — คีย์เป็น project id */
  const [projectDocs, setProjectDocs] = useState<Record<number, DocItem[]>>({})
  const [projectFolders, setProjectFolders] = useState<Record<number, ProjectFolder[]>>({})
  const [isProjectDocsLoading, setIsProjectDocsLoading] = useState(false)

  // ---- แบบฟอร์มที่กรอกบนเว็บได้ ----
  const [formSchema, setFormSchema] = useState<FormSchema | null>(null)
  const [formValues, setFormValues] = useState<Record<string, string>>({})
  // ฟอนต์ ขนาด ระยะบรรทัด ขอบกระดาษ จุดขึ้นหน้าใหม่ — บันทึกไปพร้อมค่าที่กรอก
  const [formLayout, setFormLayout] = useState<NonNullable<FormSchema['layout']>>({})
  const [isFormLoading, setIsFormLoading] = useState(false)
  const [isFormSaving, setIsFormSaving] = useState(false)
  // ความคืบหน้าตอน AI ทยอยกรอก — null คือไม่ได้กำลังกรอก
  const [autofillProgress, setAutofillProgress] = useState<AutofillProgress | null>(null)
  const [formNotice, setFormNotice] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false)

  const initStartedRef = useRef(false)
  const creatingNewChatRef = useRef(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Filtering based on search query
  const filteredNormalSessions = normalSessions.filter((sess) =>
    sess.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredProjects = projects.filter((proj) => {
    const matchesProj = proj.name.toLowerCase().includes(searchQuery.toLowerCase())
    const pSessions = projectSessions[proj.id] || []
    const matchesSession = pSessions.some((sess) =>
      sess.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    return matchesProj || matchesSession
  })

  // ---- ค่าที่คำนวณจาก messages ตอน render ----
  // ทั้งสามตัวนี้เคยเก็บเป็น state แล้วอัปเดตผ่าน useEffect ซึ่งทำให้ render ซ้อนรอบ
  // ตอนนี้คำนวณสด ๆ แทน ค่าจึงตรงกับ messages เสมอโดยไม่ต้องรอ effect

  /** รายการเอกสารที่อัปโหลดในห้องแชท อ่านจากประวัติแชท */
  const sessionDocs = useMemo<DocItem[]>(() => {
    const docs: DocItem[] = []
    for (let i = 0; i < messages.length; i++) {
      const filename = messages[i].sender === 'user' ? getUploadedFilename(messages[i].text) : null
      if (!filename) continue

      const nextMsg = messages[i + 1]
      const stats =
        nextMsg?.sender === 'bot'
          ? parseDocumentStats(nextMsg.text)
          : { charCount: 0, wordCount: 0, preview: '' }

      docs.push({
        filename,
        ...stats,
        fileUrl: chatApi.uploadFileUrl(filename),
        fullText: fullTexts[filename]
      })
    }
    return docs
  }, [messages, fullTexts])

  /** ไฟล์โปรเจกต์ของห้องที่เปิดอยู่ (ถ้ามี) */
  const activeProjectDocs = useMemo<DocItem[]>(() => {
    const projectId = activeSession?.project_id
    if (projectId == null) return []
    return (projectDocs[projectId] || []).map((doc) => ({
      ...doc,
      fullText: fullTexts[doc.filename] ?? doc.fullText
    }))
  }, [activeSession?.project_id, projectDocs, fullTexts])

  /** รวมไฟล์ห้องแชท + ไฟล์โปรเจกต์ (ไม่ซ้ำชื่อ) ให้แผงเอกสาร/AI เห็นครบ */
  const uploadedDocs = useMemo<DocItem[]>(() => {
    const byName = new Map<string, DocItem>()
    for (const doc of activeProjectDocs) byName.set(doc.filename, doc)
    for (const doc of sessionDocs) byName.set(doc.filename, doc)
    return Array.from(byName.values())
  }, [activeProjectDocs, sessionDocs])

  /** เอกสารที่เปิดอยู่ ถ้ายังไม่ได้เลือกหรือไฟล์ที่เลือกหายไปแล้ว ให้ใช้ไฟล์ล่าสุด */
  const activeDoc = useMemo<DocItem | null>(() => {
    const basename = (path: string) => path.replace(/^.*[/\\]/, '')
    if (selectedDocName) {
      const fromChat = uploadedDocs.find(
        (doc) => doc.filename === selectedDocName || basename(doc.filename) === basename(selectedDocName)
      )
      if (fromChat) return fromChat
      for (const docs of Object.values(projectDocs)) {
        const found = docs.find(
          (doc) => doc.filename === selectedDocName || basename(doc.filename) === basename(selectedDocName)
        )
        if (found) {
          return { ...found, fullText: fullTexts[found.filename] ?? found.fullText }
        }
      }
      // อ้างอิงชี้ไฟล์ที่ยังไม่อยู่ในรายการ — เปิดผ่าน URL อัปโหลดได้เลย
      return {
        filename: selectedDocName,
        charCount: 0,
        wordCount: 0,
        preview: '',
        fileUrl: chatApi.uploadFileUrl(basename(selectedDocName)),
        fullText: fullTexts[selectedDocName]
      }
    }
    if (uploadedDocs.length === 0) return null
    return uploadedDocs[uploadedDocs.length - 1]
  }, [uploadedDocs, selectedDocName, projectDocs, fullTexts])

  /** อ้างอิงที่เปิดจากแชท — ใช้ไฮไลต์หัวข้อในเอกสารอ้างอิง + กลับไปเอกสารที่กำลังทำ */
  const [citationFocus, setCitationFocus] = useState<{
    filename: string
    query: string
    n: number
    label: string
    note?: string | null
    messageIndex: number
    relatedNs: number[]
    /** เอกสารที่กำลังกรอก/เปิดอยู่ก่อนกดอ้างอิง */
    returnFilename: string | null
  } | null>(null)

  /** คำค้นสำหรับไฮไลต์ในเอกสาร — อ้างอิงจากแชทมาก่อน ไม่งั้นเอาจากข้อความผู้ใช้ */
  const pdfSearchQuery = useMemo(() => {
    if (citationFocus) {
      return (
        citationFocus.label ||
        citationFocus.query ||
        citationFocus.note ||
        ''
      ).trim()
    }
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].sender !== 'user') continue
      const query = getSearchQueryFromMessage(messages[i].text)
      if (query) return query
    }
    return ''
  }, [messages, citationFocus])

  const openCitation = (req: {
    filename: string
    query: string
    n: number
    label: string
    note?: string | null
    messageIndex: number
    relatedNs: number[]
  }) => {
    const working = formSchema?.filename || selectedDocName || null
    const query = (req.label || req.query || req.note || '').trim()
    setCitationFocus({
      ...req,
      query,
      returnFilename: working
    })
    setSelectedDocName(req.filename)
    setRightSidebarOpen(true)
  }

  /** ออกจากเอกสารอ้างอิง กลับไปเอกสารที่กำลังทำ */
  const returnToCitationChat = () => {
    const backTo = citationFocus?.returnFilename || formSchema?.filename || null
    setCitationFocus(null)
    if (backTo) {
      setSelectedDocName(backTo)
      setRightSidebarOpen(true)
      return
    }
    setRightSidebarOpen(false)
  }

  const clearCitationFocus = () => {
    const backTo = citationFocus?.returnFilename || formSchema?.filename || null
    setCitationFocus(null)
    if (backTo) setSelectedDocName(backTo)
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const appendErrorMessage = (error: unknown, fallback: string) => {
    console.error(fallback, error)
    const detail = chatApi.getErrorMessage(error, fallback)
    setMessages((prev) => [...prev, { sender: 'bot', text: `**ข้อผิดพลาด:** ${detail}` }])
  }

  /** เลือกเอกสารที่จะแสดงในแผงขวา เนื้อหาเต็มของ .docx มี effect ตามโหลดให้เอง */
  const selectDocument = (doc: DocItem) => {
    setSelectedDocName(doc.filename)
  }

  // ---- Data loading ----

  const loadNormalSessions = async (): Promise<ChatSession[]> => {
    try {
      const sessions = await chatApi.fetchNormalSessions()
      setNormalSessions(sessions)
      return sessions
    } catch (err) {
      console.error('Failed to fetch normal sessions:', err)
      return []
    }
  }

  const loadProjectSessions = async (projectId: number): Promise<ChatSession[]> => {
    try {
      const sessions = await chatApi.fetchProjectSessions(projectId)
      setProjectSessions((prev) => ({ ...prev, [projectId]: sessions }))
      return sessions
    } catch (err) {
      console.error(`Failed to fetch sessions for project ${projectId}:`, err)
      return []
    }
  }

  const loadBootstrap = async () => {
    const data = await chatApi.fetchBootstrap()
    setProjects(data.projects)
    setNormalSessions(data.normal_sessions)
    setProjectSessions(data.project_sessions ?? {})
    return data
  }

  /** เลือกห้องแชท พร้อมกางโปรเจกต์ต้นสังกัดใน sidebar ให้ด้วย */
  const activateSession = (session: ChatSession | null) => {
    setActiveSession(session)
    if (session && session.project_id !== null) {
      setExpandedProjects((prev) => ({ ...prev, [session.project_id as number]: true }))
    }
  }

  /** ดึงชื่อห้องที่ backend เพิ่งตั้งให้อัตโนมัติหลังข้อความแรก */
  const refreshActiveSessionName = async (session: ChatSession) => {
    if (!isUnnamedSession(session.name)) return

    const sessions =
      session.project_id === null
        ? await loadNormalSessions()
        : await loadProjectSessions(session.project_id)

    const updated = sessions.find((s) => s.id === session.id)
    if (updated) setActiveSession(updated)
  }

  // ---- Effects ----

  useEffect(() => {
    scrollToBottom()
  }, [messages, isLoading])

  // ห้องในโปรเจกต์ต้องโหลดคลังไฟล์โปรเจกต์มาด้วย เพื่อให้แผงเอกสาร/บริบท AI ครบ
  useEffect(() => {
    const projectId = activeSession?.project_id
    if (projectId == null) return
    void loadProjectDocuments(projectId)
  }, [activeSession?.project_id])

  // .docx ที่ไม่มีหน้ากระดาษสำเร็จรูป ต้องแปลงเนื้อหา — ใบที่มี PaperForm ข้ามได้ (mammoth ช้ามาก)
  useEffect(() => {
    const filename = activeDoc?.filename
    if (!filename?.endsWith('.docx') || activeDoc?.fullText) return
    if (findPaperForm(filename)) return

    // ถ้าผู้ใช้สลับไฟล์ก่อนโหลดเสร็จ ให้ทิ้งผลลัพธ์ของไฟล์เก่าไป
    let cancelled = false
    chatApi
      .fetchDocumentText(filename)
      .then((fullText) => {
        if (!cancelled) setFullTexts((prev) => ({ ...prev, [filename]: fullText }))
      })
      .catch((error) => console.error('Failed to fetch document full text:', error))

    return () => {
      cancelled = true
    }
  }, [activeDoc?.filename, activeDoc?.fullText])

  useEffect(() => {
    if (activeSession) {
      localStorage.setItem('activeSessionId', activeSession.id.toString())
    }
  }, [activeSession?.id])

  // โหลดข้อมูลทั้งหมดตอนเปิดหน้าเว็บ (request เดียว)
  useEffect(() => {
    const init = async () => {
      if (initStartedRef.current) return
      initStartedRef.current = true

      try {
        const data = await loadBootstrap()
        // ห้องแชทปกติมาก่อนเสมอ ถ้าไม่มีค่อยตกไปใช้ห้องแรกในโปรเจกต์
        const allSessions = [...data.normal_sessions, ...flattenProjectSessions(data.project_sessions)]

        const savedSessionIdStr = localStorage.getItem('activeSessionId')
        const savedSessionId = savedSessionIdStr ? parseInt(savedSessionIdStr, 10) : null
        const matchedSession =
          savedSessionId !== null ? allSessions.find((sess) => sess.id === savedSessionId) ?? null : null

        activateSession(matchedSession ?? allSessions[0] ?? null)
      } catch (err) {
        // 401 คือ token หมดอายุ ซึ่ง interceptor พาไปหน้า login ให้แล้ว ไม่ต้องโยน error แดงให้ตกใจ
        if (chatApi.isUnauthorized(err)) {
          console.info('เซสชันหมดอายุ กำลังพากลับไปหน้าเข้าสู่ระบบ')
        } else {
          console.error('Failed to initialize session:', err)
        }
      } finally {
        setIsInitialized(true)
      }
    }
    init()
  }, [])

  // โหลดประวัติแชทเมื่อสลับห้อง
  useEffect(() => {
    const loadHistory = async () => {
      if (!activeSession) {
        if (isInitialized) setIsHistoryLoading(false)
        return
      }

      // ไม่ navigate ที่นี่ ไม่งั้นการเปิด URL /projects ตรง ๆ จะถูกเด้งกลับหน้าแชททันที
      // เคลียร์ messages พอ รายการเอกสารกับไฟล์ที่เปิดอยู่คำนวณต่อจากตรงนี้เอง
      setIsHistoryLoading(true)
      setMessages([])
      setSelectedDocName(null)
      setRightSidebarOpen(false)

      // หน่วง loader ขั้นต่ำ 750ms ให้การสลับห้องดูลื่นแบบ ChatGPT
      const minLoaderDelay = new Promise((resolve) => setTimeout(resolve, 750))

      try {
        const [history] = await Promise.all([chatApi.fetchHistory(activeSession.id), minLoaderDelay])
        if (history) setMessages(history)
      } catch (error) {
        console.error('Failed to load chat history:', error)
      } finally {
        setIsHistoryLoading(false)
      }
    }
    loadHistory()
  }, [activeSession?.id])

  // ---- Projects ----

  const createProject = async (name: string) => {
    const trimmed = String(name || '').trim()
    if (!trimmed) return null
    try {
      const project = await chatApi.createProject(trimmed)
      setProjects((prev) => (prev.some((p) => p.id === project.id) ? prev : [...prev, project]))
      setProjectSessions((prev) => ({ ...prev, [project.id]: prev[project.id] || [] }))
      setExpandedProjects((prev) => ({ ...prev, [project.id]: true }))
      navigate(`/projects/${project.id}`)
      return project
    } catch (err) {
      console.error('Failed to create project:', err)
      return null
    }
  }

  const deleteProject = async (id: number) => {
    try {
      const wasViewingDeletedProject = activeSession?.project_id === id
      const onDeletedWorkspace = window.location.pathname.includes(`/projects/${id}`)
      await chatApi.deleteProject(id)
      const data = await loadBootstrap()

      if (wasViewingDeletedProject) {
        // bootstrap การันตีว่ามีห้องแชทเหลืออย่างน้อยหนึ่งห้องเสมอ
        activateSession(data.normal_sessions[0] ?? flattenProjectSessions(data.project_sessions)[0] ?? null)
      }
      if (onDeletedWorkspace || wasViewingDeletedProject) {
        navigate('/projects')
      }
    } catch (err) {
      console.error('Failed to delete project:', err)
    }
  }

  const updateProject = async (id: number, name: string) => {
    const trimmed = String(name || '').trim()
    if (!trimmed) return
    try {
      await chatApi.renameProject(id, trimmed)
      setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, name: trimmed } : p)))
      await loadBootstrap()
    } catch (err) {
      console.error('Failed to update project:', err)
    }
  }

  // ---- Sessions ----

  const createProjectSession = async (projectId: number, name = DEFAULT_SESSION_NAME, initialMessage?: string) => {
    try {
      const session = await chatApi.createSession(name, projectId)
      await loadProjectSessions(projectId)
      setActiveSession(session)
      setExpandedProjects((prev) => ({ ...prev, [projectId]: true }))
      setRightSidebarOpen(false)
      setMessages(initialMessage ? [{ sender: 'user', text: initialMessage }] : [])
      navigate('/chat')

      if (!initialMessage) return

      setIsLoading(true)
      try {
        const data = await chatApi.sendMessage(initialMessage, session.id)
        const botReply = data.reply || 'ขออภัยครับ เกิดข้อผิดพลาดในการดึงข้อมูลการตอบกลับ'
        setMessages((prev) => [...prev, { sender: 'bot', text: botReply }])
      } catch (error) {
        appendErrorMessage(error, CONNECTION_ERROR)
      } finally {
        setIsLoading(false)
      }
    } catch (err) {
      console.error('Failed to create project session:', err)
    }
  }

  const deleteSession = async (sessionId: number) => {
    try {
      // ต้องจำไว้ก่อนลบ เพราะหลัง refresh state จะเปลี่ยนไปแล้ว
      const deletedActiveSession = activeSession?.id === sessionId ? activeSession : null

      await chatApi.deleteSession(sessionId)
      const data = await loadBootstrap()

      if (!deletedActiveSession) return

      const deletedProjId = deletedActiveSession.project_id
      if (deletedProjId !== null) {
        const siblingSessions = data.project_sessions?.[deletedProjId] ?? []
        if (siblingSessions.length > 0) {
          setActiveSession(siblingSessions[0])
        } else {
          // ลบห้องสุดท้ายของโปรเจกต์ไปแล้ว ย้อนกลับไปหน้าโปรเจกต์นั้น
          setActiveSession(null)
          setMessages([])
          setSelectedDocName(null)
          navigate(`/projects/${deletedProjId}`)
        }
        return
      }

      activateSession(data.normal_sessions[0] ?? flattenProjectSessions(data.project_sessions)[0] ?? null)
    } catch (err) {
      console.error('Failed to delete session:', err)
    }
  }

  const handleNewChat = async () => {
    if (creatingNewChatRef.current) return
    creatingNewChatRef.current = true

    try {
      // backend จะคืนห้องว่างเดิมถ้ามีอยู่แล้ว ไม่ต้องไล่เช็คทีละห้องจากฝั่งนี้
      const session = await chatApi.createNewChat()
      setNormalSessions((prev) => (prev.some((s) => s.id === session.id) ? prev : [...prev, session]))
      setActiveSession(session)
      setRightSidebarOpen(false)
      navigate('/chat')
    } catch (err) {
      console.error('Failed to create new chat session:', err)
    } finally {
      creatingNewChatRef.current = false
    }
  }

  // ---- Documents ----

  const loadProjectDocuments = async (projectId: number, opts?: { quiet?: boolean }) => {
    if (!opts?.quiet) setIsProjectDocsLoading(true)
    try {
      const docs = await chatApi.fetchProjectDocuments(projectId)
      setProjectDocs((prev) => ({ ...prev, [projectId]: docs }))
      try {
        const folders = await chatApi.fetchProjectFolders(projectId)
        setProjectFolders((prev) => ({ ...prev, [projectId]: folders }))
      } catch (folderErr) {
        // เซิร์ฟเวอร์เก่ายังไม่มี /folders — ใช้ไฟล์รากได้ตามเดิม ไม่ต้อง spam error
        if (!chatApi.isEndpointMissing(folderErr) && !opts?.quiet) {
          console.warn('Failed to fetch project folders:', folderErr)
        }
      }
      return docs
    } catch (err) {
      console.error(`Failed to fetch documents for project ${projectId}:`, err)
      return projectDocs[projectId] || []
    } finally {
      if (!opts?.quiet) setIsProjectDocsLoading(false)
    }
  }

  const createProjectFolder = async (
    projectId: number,
    name: string,
    parentId?: number | null
  ) => {
    try {
      const folder = await chatApi.createProjectFolder(projectId, name, parentId)
      setProjectFolders((prev) => {
        const existing = prev[projectId] || []
        if (existing.some((row) => row.id === folder.id)) return prev
        return { ...prev, [projectId]: [...existing, folder] }
      })
      return folder
    } catch (err) {
      console.error('Failed to create project folder:', err)
      const missing = chatApi.isEndpointMissing(err)
      await dialog.alert({
        title: missing ? 'เซิร์ฟเวอร์ยังไม่อัปเดต' : 'สร้างโฟลเดอร์ไม่สำเร็จ',
        message: missing
          ? 'API โฟลเดอร์ยังไม่มีบนเซิร์ฟเวอร์ — คัดลอก backend ล่าสุดไปแล้วรัน backend\\sync-collab-api.cmd'
          : chatApi.getErrorMessage(err, 'สร้างโฟลเดอร์ไม่สำเร็จ')
      })
      return null
    }
  }

  const renameProjectFolder = async (projectId: number, folderId: number, name: string) => {
    try {
      const folder = await chatApi.renameProjectFolder(projectId, folderId, name)
      setProjectFolders((prev) => ({
        ...prev,
        [projectId]: (prev[projectId] || []).map((row) => (row.id === folderId ? folder : row))
      }))
      setProjectDocs((prev) => ({
        ...prev,
        [projectId]: (prev[projectId] || []).map((doc) =>
          doc.folderId === folderId ? { ...doc, folderName: folder.name } : doc
        )
      }))
      return folder
    } catch (err) {
      console.error('Failed to rename project folder:', err)
      await dialog.alert({
        title: 'เปลี่ยนชื่อไม่สำเร็จ',
        message: chatApi.getErrorMessage(err, 'เปลี่ยนชื่อโฟลเดอร์ไม่สำเร็จ')
      })
      return null
    }
  }

  const deleteProjectFolder = async (projectId: number, folderId: number) => {
    try {
      await chatApi.deleteProjectFolder(projectId, folderId)
      setProjectFolders((prev) => ({
        ...prev,
        [projectId]: (prev[projectId] || []).filter((row) => row.id !== folderId)
      }))
      setProjectDocs((prev) => ({
        ...prev,
        [projectId]: (prev[projectId] || []).map((doc) =>
          doc.folderId === folderId ? { ...doc, folderId: null, folderName: null } : doc
        )
      }))
    } catch (err) {
      console.error('Failed to delete project folder:', err)
      await dialog.alert({
        title: 'ลบโฟลเดอร์ไม่สำเร็จ',
        message: chatApi.getErrorMessage(err, 'ลบโฟลเดอร์ไม่สำเร็จ')
      })
    }
  }

  const uploadProjectDocument = async (
    projectId: number,
    file: File,
    folderId?: number | null
  ) => {
    if (file.size > 10 * 1024 * 1024) {
      await dialog.alert({
        title: 'ไฟล์ใหญ่เกินไป',
        message: 'ขนาดไฟล์ใหญ่เกินไป จำกัดไม่เกิน 10MB'
      })
      return null
    }
    try {
      const doc = await chatApi.uploadProjectDocument(projectId, file, folderId)
      setProjectDocs((prev) => {
        const existing = prev[projectId] || []
        const without = existing.filter((item) => item.filename !== doc.filename)
        return { ...prev, [projectId]: [...without, doc] }
      })
      // อัปเดตจำนวนไฟล์ในโฟลเดอร์
      if (folderId != null) {
        setProjectFolders((prev) => ({
          ...prev,
          [projectId]: (prev[projectId] || []).map((folder) =>
            folder.id === folderId
              ? { ...folder, file_count: (folder.file_count || 0) + 1 }
              : folder
          )
        }))
      }
      return doc
    } catch (err) {
      console.error('Failed to upload project document:', err)
      await dialog.alert({
        title: 'อัปโหลดไม่สำเร็จ',
        message: chatApi.getErrorMessage(err, 'อัปโหลดไฟล์เข้าโปรเจกต์ไม่สำเร็จ')
      })
      return null
    }
  }

  /** ค้น/เลือกโฟลเดอร์จากชื่อที่พิมพ์ — ใช้กับช่องค้นหาแบบหา user */
  const bindSessionFolderByQuery = async (query: string) => {
    const q = query.trim()
    if (!q || /^(ทั้งหมด|all|\*|ทุกไฟล์|ใช้ไฟล์ทั้งหมด)$/i.test(q)) {
      return bindSessionFolder(null)
    }
    const session = activeSession
    if (!session?.project_id) {
      await dialog.alert({
        title: 'ใช้ได้เฉพาะในโปรเจกต์',
        message: 'เปิดห้องแชทในโปรเจกต์ก่อน แล้วค่อยเลือกโฟลเดอร์'
      })
      return null
    }
    const folders = projectFolders[session.project_id] || []
    const needle = q.toLowerCase()
    const hit =
      folders.find((row) => row.name.trim().toLowerCase() === needle) ||
      folders.find((row) => row.name.trim().toLowerCase().includes(needle))
    if (hit) return bindSessionFolder(hit.id, hit.name)
    // ไม่เจอในรายการฝั่งเว็บ — ส่งคำสั่งให้ backend หาต่อ
    await handleSendRef.current(`/folder ${q}`)
    return {
      ok: true as const,
      context_folder_id: null,
      context_folder_name: q,
      message: `กำลังตั้งโฟลเดอร์ «${q}» ผ่านคำสั่ง /folder`
    }
  }

  /** ผูกห้องแชทปัจจุบันกับโฟลเดอร์โปรเจกต์ — AI อ่านไฟล์ในโฟลเดอร์นั้น */
  const bindSessionFolder = async (
    folderId: number | null,
    folderName?: string | null
  ) => {
    const session = activeSession
    if (!session?.project_id) {
      await dialog.alert({
        title: 'ใช้ได้เฉพาะในโปรเจกต์',
        message: 'เปิดห้องแชทในโปรเจกต์ก่อน แล้วค่อยเลือกโฟลเดอร์'
      })
      return null
    }
    const folders = projectFolders[session.project_id] || []
    const resolvedName =
      (folderName || '').trim() ||
      (folderId != null
        ? folders.find((row) => row.id === folderId)?.name || ''
        : '')

    const applyLocal = (
      nextId: number | null,
      nextName: string | null,
      message: string,
      nextMode?: string | null
    ) => {
      const patched = {
        ...session,
        context_folder_id: nextId,
        context_folder_name: nextName,
        ai_mode: nextMode ? normalizeAiMode(nextMode) : nextId != null ? 'docs' : session.ai_mode
      }
      setActiveSession(patched)
      setProjectSessions((prev) => ({
        ...prev,
        [session.project_id as number]: (prev[session.project_id as number] || []).map((row) =>
          row.id === patched.id ? patched : row
        )
      }))
      setMessages((prev) => [...prev, { sender: 'bot', text: message }])
      setFormNotice(message)
      return {
        ok: true as const,
        context_folder_id: nextId,
        context_folder_name: nextName,
        ai_mode: patched.ai_mode,
        message
      }
    }

    // เซิร์ฟเวอร์เก่ายังไม่มี API — ใช้คำสั่ง /folder ในแชทแทน
    const fallbackViaChat = async () => {
      const command =
        folderId == null || !resolvedName
          ? '/folder ทั้งหมด'
          : `/folder ${resolvedName}`
      await handleSendRef.current(command)
      return {
        ok: true as const,
        context_folder_id: folderId,
        context_folder_name: folderId == null ? null : resolvedName || null,
        message: 'ใช้คำสั่ง /folder ในแชทแล้ว'
      }
    }

    try {
      const result = await chatApi.setSessionContextFolder(session.id, folderId)
      return applyLocal(
        result.context_folder_id,
        result.context_folder_name,
        result.message,
        result.ai_mode
      )
    } catch (err) {
      if (chatApi.isEndpointMissing(err)) {
        return fallbackViaChat()
      }
      // API พังแต่มีชื่อโฟลเดอร์ — ลองคำสั่งแชทก่อน แล้วค่อยแจ้ง error
      if (resolvedName || folderId == null) {
        try {
          return await fallbackViaChat()
        } catch {
          // ปล่อยไปแจ้ง error ด้านล่าง
        }
      }
      await dialog.alert({
        title: 'ตั้งโฟลเดอร์ไม่สำเร็จ',
        message: chatApi.getErrorMessage(
          err,
          'ตั้งโฟลเดอร์ของห้องแชทไม่สำเร็จ — ลองพิมพ์ /folder ชื่อโฟลเดอร์ ในแชท'
        )
      })
      return null
    }
  }

  /** สลับโหมดคิดของห้อง: general | docs */
  const setAiMode = async (mode: AiMode) => {
    const session = activeSession
    if (!session) {
      await dialog.alert({
        title: 'ยังไม่มีห้องแชท',
        message: 'เปิดหรือสร้างห้องแชทก่อน แล้วค่อยสลับโหมด'
      })
      return null
    }
    const next = normalizeAiMode(mode)
    const apply = (message: string) => {
      const patched = { ...session, ai_mode: next }
      setActiveSession(patched)
      if (session.project_id != null) {
        setProjectSessions((prev) => ({
          ...prev,
          [session.project_id as number]: (prev[session.project_id as number] || []).map((row) =>
            row.id === patched.id ? patched : row
          )
        }))
      } else {
        setNormalSessions((prev) => prev.map((row) => (row.id === patched.id ? patched : row)))
      }
      setMessages((prev) => [...prev, { sender: 'bot', text: message }])
      setFormNotice(message)
      return { ok: true as const, ai_mode: next, message }
    }

    try {
      const result = await chatApi.setSessionAiMode(session.id, next)
      return apply(result.message)
    } catch (err) {
      if (chatApi.isEndpointMissing(err)) {
        // เซิร์ฟเวอร์เก่ายังไม่มี API — อัปเดต local แล้วใช้คำสั่ง /mode ในแชท
        const patched = { ...session, ai_mode: next }
        setActiveSession(patched)
        if (session.project_id != null) {
          setProjectSessions((prev) => ({
            ...prev,
            [session.project_id as number]: (prev[session.project_id as number] || []).map((row) =>
              row.id === patched.id ? patched : row
            )
          }))
        } else {
          setNormalSessions((prev) => prev.map((row) => (row.id === patched.id ? patched : row)))
        }
        await handleSendRef.current(`/mode ${next}`)
        return { ok: true as const, ai_mode: next, message: 'ใช้คำสั่ง /mode ในแชทแล้ว' }
      }
      await dialog.alert({
        title: 'สลับโหมดไม่สำเร็จ',
        message: chatApi.getErrorMessage(err, 'ลองพิมพ์ /mode general หรือ /mode docs ในแชท')
      })
      return null
    }
  }

  const moveProjectDocument = async (
    projectId: number,
    filename: string,
    folderId: number | null
  ) => {
    try {
      const doc = await chatApi.moveProjectDocument(projectId, filename, folderId)
      setProjectDocs((prev) => ({
        ...prev,
        [projectId]: (prev[projectId] || []).map((row) =>
          row.filename === filename ? doc : row
        )
      }))
      void loadProjectDocuments(projectId, { quiet: true })
      return doc
    } catch (err) {
      console.error('Failed to move project document:', err)
      await dialog.alert({
        title: 'ย้ายไฟล์ไม่สำเร็จ',
        message: chatApi.getErrorMessage(err, 'ย้ายไฟล์ไม่สำเร็จ')
      })
      return null
    }
  }

  const deleteProjectDocument = async (projectId: number, filename: string) => {
    try {
      await chatApi.deleteProjectDocument(projectId, filename)
      setProjectDocs((prev) => ({
        ...prev,
        [projectId]: (prev[projectId] || []).filter((doc) => doc.filename !== filename)
      }))
      if (selectedDocName === filename) setSelectedDocName(null)
      void loadProjectDocuments(projectId, { quiet: true })
    } catch (err) {
      console.error('Failed to delete project document:', err)
      await dialog.alert({
        title: 'ลบไม่สำเร็จ',
        message: 'ไม่สามารถลบไฟล์จากโปรเจกต์ได้'
      })
    }
  }

  const deleteDocument = async (filename: string) => {
    try {
      await chatApi.deleteDocument(filename)
      if (selectedDocName === filename) {
        setSelectedDocName(null)
      }
      // โหลดประวัติแชทใหม่ รายการเอกสารจะหายตามไปเอง
      if (activeSession) {
        setMessages(await chatApi.fetchHistory(activeSession.id))
        if (activeSession.project_id != null) {
          setProjectDocs((prev) => ({
            ...prev,
            [activeSession.project_id as number]: (prev[activeSession.project_id as number] || []).filter(
              (doc) => doc.filename !== filename
            )
          }))
        }
      }
    } catch (err) {
      console.error('Failed to delete document:', err)
      await dialog.alert({
        title: 'ลบไม่สำเร็จ',
        message: 'ไม่สามารถลบไฟล์ได้ โปรดลองอีกครั้ง'
      })
    }
  }

  // ---- แบบฟอร์ม ----

  // ไฟล์ที่สั่งสแกนล่าสุด — คำตอบของไฟล์เก่าที่มาช้ากว่าต้องถูกทิ้ง ไม่งั้น schema ของใบก่อนหน้า
  // จะมาทับใบที่เปิดอยู่ แล้วค่าที่กรอกจะถูกเขียนลงไฟล์ผิดใบตอนกดบันทึก
  /**
   * นักวิจัยที่รู้รวมไว้ สูงสุด 3 คน
   * คนแรก = หัวหน้าโครงการ ใช้เติมหัวหนังสือ / ส่ง researcher_id ให้ AI
   * คนที่ 2–3 = ผู้ร่วม แสดงในแชทและจำไว้ในเครื่อง
   */
  const [profiles, setProfiles] = useState<DirectoryPerson[]>(() => readStoredProfiles())
  const profile = profiles[0] || null
  const profilesRef = useRef<DirectoryPerson[]>(profiles)
  profilesRef.current = profiles

  const announceSkillsTeamBind = (next: DirectoryPerson[]) => {
    if (!next.length) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text:
            'Skills รู้รวมถูกเคลียร์แล้วครับ — AI จะไม่ใช้ชุดนักวิจัยชุดเดิมจนกว่าจะรู้รวมใหม่'
        }
      ])
      setFormNotice('Skills รู้รวมว่างแล้ว')
      return
    }
    const lines = next.map(
      (row, index) =>
        `${index + 1}. ${row.display_name || row.full_name}` +
        `${index === 0 ? ' — หัวหน้า · Skills หลัก (/user /profile /research …)' : ' — ผู้ร่วม · Skills ร่วมแน่น'}`
    )
    setMessages((prev) => [
      ...prev,
      {
        sender: 'bot',
        text: [
          `Skills รู้รวมแน่นแล้ว (${next.length}/${MAX_TEAM_RESEARCHERS})`,
          'แพ็กข้อมูลนักวิจัยชุดนี้ให้ AI ใหม่แล้ว ทุกคำตอบจะอิงชุดปัจจุบัน',
          '',
          ...lines,
          '',
          'ถ้าเพิ่ม/ลบผู้ร่วม ระบบจะรวมแน่น Skills ใหม่อัตโนมัติ'
        ].join('\n')
      }
    ])
    setFormNotice(`Skills รู้รวมแน่น ${next.length}/${MAX_TEAM_RESEARCHERS} คน`)
  }

  const persistProfiles = (next: DirectoryPerson[], announce = true) => {
    const clipped = next.slice(0, MAX_TEAM_RESEARCHERS)
    profilesRef.current = clipped
    setProfiles(clipped)
    try {
      localStorage.setItem(PROFILES_KEY, JSON.stringify(clipped))
      localStorage.removeItem(LEGACY_PROFILE_KEY)
    } catch {
      // โหมดส่วนตัวของเบราว์เซอร์เขียน localStorage ไม่ได้ — ใช้ได้ต่อในรอบนี้ก็พอ
    }
    if (announce) announceSkillsTeamBind(clipped)
  }

  const forgetProfile = () => {
    persistProfiles([])
  }

  const removeDirectoryPerson = (person: DirectoryPerson) => {
    const key = personKey(person)
    persistProfiles(profilesRef.current.filter((row) => personKey(row) !== key))
  }

  /**
   * หัวข้อที่กำลังกรอกอยู่ตอนนี้ และหัวข้อที่ถามไปแล้ว (ฟีเจอร์สโคปหัวข้อ)
   *
   * เอกสารหนึ่งใบมีหลายสิบช่อง ถ้าถามรวดเดียวผู้ใช้ตามไม่ทันว่าตอบเรื่องอะไรอยู่
   * จึงล็อกไว้ทีละหัวข้อ: หน้ากระดาษวงช่องของหัวข้อนั้นไว้ และคำตอบในแชท
   * มีปุ่มโอนลงช่องได้ทันที ส่วนหัวข้อที่ถามไปแล้วติดป้ายไว้กันถามซ้ำ
   */
  const [formScope, setFormScope] = useState<FormTopicScope | null>(null)
  const [askedTopics, setAskedTopics] = useState<string[]>([])
  /** หัวข้อล่าสุดที่เคอร์เซอร์ไปหยุดอยู่ — กันยิงคำถามซ้ำตอนโฟกัสรัว ๆ (ดู focusFormField) */
  const lastFocusTopicRef = useRef<string | null>(null)
  /** ชื่อโครงการที่สั่ง AI ไปหาข้อมูลแล้ว กันยิงซ้ำตอนเบลอช่องเดิม */
  const lastProjectTitleRef = useRef('')
  const formValuesRef = useRef<Record<string, string>>({})
  formValuesRef.current = formValues
  const formLayoutRef = useRef<NonNullable<FormSchema['layout']>>({})
  formLayoutRef.current = formLayout
  const formSchemaRef = useRef<FormSchema | null>(null)
  formSchemaRef.current = formSchema
  const formScopeRef = useRef<FormTopicScope | null>(null)
  formScopeRef.current = formScope
  /** รุ่นค่าในฟอร์ม — กันบันทึกอัตโนมัติทับค่าที่พิมพ์ใหม่กว่า */
  const formEditGenRef = useRef(0)
  const formSavingGenRef = useRef(0)
  // ปุ่มหัวข้อ/คลิกช่องเรียกถามผ่าน ref — ประกาศก่อนฟังก์ชันอื่นที่ต้องยิงแชท
  const handleSendRef = useRef<(e?: FormEvent | string) => Promise<void> | void>(() => {})
  // กันยิง /api/chat ซ้อนกัน (เคยพวยพุ่งหลายสิบรอบ ตอบวนมั่ว)
  const chatInflightRef = useRef(false)
  // แผงวาด/สร้างรูปจากปุ่มในแชท
  const [imagePad, setImagePad] = useState<{
    fieldId: string
    title: string
    initialTab?: 'plan' | 'equipment' | 'diagram' | 'edit' | 'research'
  } | null>(null)
  /** ความยาวหน้าที่ผู้ใช้เลือกต่อหัวข้อวิชาการ (ครึ่งหน้า / 1 / 1-2 / 1-3) */
  const pageLengthByTopicRef = useRef<Record<string, PageLengthChoice>>({})
  /** กันวน nudge ความยาวหน้าซ้ำในหัวข้อเดียวกัน */
  const pageLengthNudgeRef = useRef<Record<string, boolean>>({})
  /** หัวข้อที่เพิ่งถามไปแล้ว — กันยิง "ขอกรอกส่วน" ซ้ำซ้อนจนแชทซ้ำ */
  const askedTopicAtRef = useRef<Record<string, number>>({})
  /** ยืนยันชื่อแล้วรอภาษาอังกฤษจาก AI — พอครบคู่จะไปข้อถัดไปเอง */
  const pendingPairAdvanceRef = useRef<string | null>(null)
  /** กันวนขอ choices คู่ภาษาซ้ำไม่จบ เมื่อ AI ตอบมาแล้ว parse ไม่ได้ */
  const langPairRetryRef = useRef<Record<string, number>>({})

  const formRequestRef = useRef('')
  // แผงขวากับอัปโหลดเรียกสแกนพร้อมกันได้ — ใช้ promise เดียวกัน กันล้าง schema ทับกันแล้วแชทไม่เริ่มถาม
  const formLoadInflightRef = useRef<{ filename: string; promise: Promise<FormSchema | null> } | null>(null)

  /** สแกนช่องกรอกของเอกสารที่เปิดอยู่ เรียกตอนผู้ใช้สลับไปแท็บกรอกฟอร์ม */
  const loadFormSchema = async (filename: string, refresh = false) => {
    if (!refresh && formLoadInflightRef.current?.filename === filename) {
      return formLoadInflightRef.current.promise
    }

    formRequestRef.current = filename
    setIsFormLoading(true)
    setFormNotice('')
    // ล้างของใบก่อนหน้าทันทีที่สลับไฟล์ ไม่งั้นค่าที่กรอกของใบเก่าจะไปโผล่บนหน้ากระดาษของใบใหม่
    formSchemaRef.current = null
    setFormSchema(null)
    setFormValues({})
    setFormLayout({})
    // สโคปหัวข้อเป็นของเอกสารใบนั้น เปลี่ยนไฟล์แล้วต้องเริ่มใหม่
    setFormScope(null)
    lastFocusTopicRef.current = null
    lastProjectTitleRef.current = ''
    pageLengthByTopicRef.current = {}
    pageLengthNudgeRef.current = {}
    langPairRetryRef.current = {}
    setAskedTopics([])

    const promise = (async (): Promise<FormSchema | null> => {
      try {
        const schema = await chatApi.fetchFormSchema(filename, refresh)
        if (formRequestRef.current !== filename) return null
        // อัปเดต ref ทันที — หลังอัปโหลดจะถาม AI ก่อน re-render ถ้าใช้แค่ state จะส่งไปโดยไม่มีฟอร์ม
        formSchemaRef.current = schema
        setFormSchema(schema)
        // ค่าที่เคยเอาคำถาม/ซอง "ชื่อช่อง:… ค่า:…" ของ AI ไปยัด ต้องแกะหรือทิ้งตอนโหลด
        const cleaned: Record<string, string> = {}
        for (const [id, raw] of Object.entries(schema.values ?? {})) {
          const value = String(raw || '').trim()
          if (!value) continue
          const field = schema.fields.find((item) => item.id === id)
          const pageLike = isPageLengthTopic(field?.label) || isLongContentField(field)
          const peeled = cleanAnswerText(value, { preserveParagraphs: pageLike })
          if (
            peeled &&
            !isFormQuestionText(peeled) &&
            !isIncompleteFormValue(peeled) &&
            !isChatFillerText(peeled) &&
            !/ชื่อช่อง\s*[:：]/.test(peeled)
          ) {
            cleaned[id] = peeled
          }
        }
        setFormValues(cleaned)
        setFormLayout(schema.layout ?? {})
        return schema
      } catch (error) {
        if (formRequestRef.current !== filename) return null
        console.error('โหลดช่องกรอกไม่สำเร็จ:', error)
        formSchemaRef.current = null
        setFormSchema(null)
        setFormNotice(chatApi.getErrorMessage(error, 'อ่านช่องกรอกจากเอกสารนี้ไม่ได้'))
        return null
      } finally {
        if (formRequestRef.current === filename) setIsFormLoading(false)
        if (formLoadInflightRef.current?.filename === filename) formLoadInflightRef.current = null
      }
    })()

    formLoadInflightRef.current = { filename, promise }
    return promise
  }

  const changeFormValue = (fieldId: string, value: string) => {
    const next = { ...formValuesRef.current, [fieldId]: value }
    formValuesRef.current = next
    formEditGenRef.current += 1
    setFormValues(next)
    scheduleAutoSave()
  }

  const changeFormLayout = (layout: NonNullable<FormSchema['layout']>) => {
    formLayoutRef.current = layout
    formEditGenRef.current += 1
    setFormLayout(layout)
    scheduleAutoSave()
  }

  /**
   * ก่อนเปิดตัวแก้ไข Word อิสระ — เขียนค่าที่กรอกลงไฟล์ก่อน ผู้ใช้จะได้แก้ต่อจากฉบับที่กรอกครบ
   * ไฟล์ที่เคยแก้อิสระไว้แล้วเปิดต่อได้เลย ไม่บันทึกช่องกรอกทับ
   */
  const prepareOfficeEdit = async () => {
    if (!formSchema || formSchema.manual_edit) return true
    setIsFormSaving(true)
    setFormNotice('')
    try {
      const result = await chatApi.saveFormValues(
        formSchema.filename,
        { ...formValuesRef.current },
        { ...formLayoutRef.current }
      )
      if (result.values) {
        formValuesRef.current = result.values
        setFormValues(result.values)
      }
      return true
    } catch (error) {
      setFormNotice(chatApi.getErrorMessage(error, 'บันทึกค่าที่กรอกก่อนเปิดตัวแก้ไขไม่สำเร็จ'))
      return false
    } finally {
      setIsFormSaving(false)
    }
  }

  /**
   * ไฟล์บนเซิร์ฟเวอร์เปลี่ยนไปแล้วโดยไม่ได้ผ่านการกรอกฟอร์ม (กู้คืนเวอร์ชัน)
   * ต้องโหลดช่องกรอกใหม่ และดันตัวนับให้ตัวแสดงผล .docx/.pdf ดึงไฟล์ใหม่ด้วย
   */
  const reloadDocument = async (filename: string, notice = '') => {
    await loadFormSchema(filename)
    setReloadCounter((prev) => prev + 1)
    setFormNotice(notice)
  }

  const finishOfficeEdit = async (filename: string, saved: boolean) => {
    await loadFormSchema(filename)
    setReloadCounter((prev) => prev + 1)
    setFormNotice(saved ? 'บันทึกการแก้ไขอิสระลงไฟล์ Word แล้ว' : 'ปิดตัวแก้ไขแล้ว ไม่ได้บันทึกการแก้ไข')
  }

  /**
   * เขียนค่าที่กรอกลงไฟล์ Word — ถ้าไฟล์ถูกแก้ไขอิสระไว้ ถามผู้ใช้ก่อนสร้างใหม่จากต้นฉบับ
   * คืน null ถ้าผู้ใช้เลือกไม่ทับ
   */
  const writeFormFile = async () => {
    const schema = formSchemaRef.current
    if (!schema) return null
    const values = { ...formValuesRef.current }
    const layout = { ...formLayoutRef.current }
    try {
      return await chatApi.saveFormValues(schema.filename, values, layout)
    } catch (error) {
      if (!chatApi.isConflict(error)) throw error
      const confirmed = await dialog.confirm({
        title: 'บันทึกทับไฟล์',
        message:
          'ไฟล์นี้ถูกแก้ไขอิสระแบบ Word ไว้แล้ว\n' +
          'ถ้าบันทึกช่องกรอก ระบบจะสร้างไฟล์ใหม่จากต้นฉบับ และการแก้ไขอิสระทั้งหมดจะหาย\n\n' +
          'ต้องการบันทึกทับหรือไม่?',
        confirmLabel: 'บันทึกทับ',
        danger: true
      })
      if (!confirmed) return null
      const result = await chatApi.saveFormValues(schema.filename, values, layout, true)
      setFormSchema((prev) => (prev ? { ...prev, manual_edit: null } : prev))
      return result
    }
  }

  /** เขียนค่าที่กรอกลงไฟล์ Word จริง */
  const saveFormValues = async (options?: { quiet?: boolean }) => {
    if (!formSchemaRef.current) return
    const startedGen = formEditGenRef.current
    formSavingGenRef.current = startedGen
    setIsFormSaving(true)
    if (!options?.quiet) setFormNotice('')
    try {
      const result = await writeFormFile()
      if (!result) {
        if (!options?.quiet) {
          setFormNotice('ยังไม่ได้บันทึก — ไฟล์ที่แก้ไขอิสระไว้ยังอยู่ครบ')
        }
        return
      }
      // ถ้าผู้ใช้พิมพ์ต่อระหว่างรอเซิร์ฟเวอร์ — ห้ามทับค่าบนจอด้วยผลบันทึกเก่า
      const stale = formEditGenRef.current !== startedGen
      if (!stale && result.values) {
        formValuesRef.current = result.values
        setFormValues(result.values)
      }
      // quiet = ไม่รีโหลดแผง (รีโหลดแล้วช่องว่าง/โฟกัสหายตอนพิมพ์)
      if (!options?.quiet) {
        setReloadCounter((prev) => prev + 1)
      }
      setFormNotice(
        options?.quiet
          ? stale
            ? 'บันทึกอัตโนมัติแล้ว (มีแก้ไขใหม่รอเซฟรอบถัดไป)'
            : `บันทึกอัตโนมัติแล้ว ${result.applied} ช่อง`
          : `บันทึกลงไฟล์ Word แล้ว ${result.applied} ช่อง`
      )
      // ถ้ามีพิมพ์เพิ่มระหว่างเซฟ — จัดคิวเซฟอีกรอบ
      if (stale) scheduleAutoSave()
    } catch (error) {
      setFormNotice(chatApi.getErrorMessage(error, 'บันทึกลงไฟล์ Word ไม่สำเร็จ'))
    } finally {
      setIsFormSaving(false)
    }
  }

  const autoSaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const scheduleAutoSave = () => {
    if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current)
    autoSaveTimerRef.current = setTimeout(() => {
      void saveFormValues({ quiet: true })
    }, 2500)
  }

  useEffect(() => {
    return () => {
      if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current)
    }
  }, [])

  /** บันทึกค่าล่าสุดลงไฟล์ก่อน แล้วดาวน์โหลด .docx ที่กรอกแล้วลงเครื่อง */
  const downloadFormDocx = async () => {
    if (!formSchema) return
    setIsFormSaving(true)
    setFormNotice('')
    try {
      // ไฟล์ที่แก้ไขอิสระไว้ดาวน์โหลดตามที่แก้เลย ห้ามบันทึกช่องกรอกก่อน ไม่งั้นการแก้ไขอิสระหาย
      const edited = Boolean(formSchema.manual_edit)
      const result = edited
        ? null
        : await chatApi.saveFormValues(
            formSchema.filename,
            { ...formValuesRef.current },
            { ...formLayoutRef.current }
          )
      if (result?.values) {
        formValuesRef.current = result.values
        setFormValues(result.values)
        setReloadCounter((prev) => prev + 1)
      }

      // ตอน dev ไฟล์มาจาก uvicorn คนละ origin กับหน้าเว็บ แอตทริบิวต์ download ใช้ข้าม origin ไม่ได้
      // (เบราว์เซอร์จะเปิดไฟล์แทนบันทึก และตั้งชื่อตาม URL) จึงดึงมาเป็น blob ก่อนแล้วค่อยสั่งบันทึก
      // ?t= กันเบราว์เซอร์หยิบไฟล์ฉบับก่อนบันทึกจาก cache
      const response = await fetch(`${chatApi.uploadFileUrl(formSchema.filename)}?t=${Date.now()}`)
      if (!response.ok) throw new Error(`ดาวน์โหลดไม่สำเร็จ (${response.status})`)
      const url = URL.createObjectURL(await response.blob())
      const link = document.createElement('a')
      link.href = url
      link.download = formSchema.filename
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 1000)

      setFormNotice(
        result
          ? `ดาวน์โหลดไฟล์ Word แล้ว (กรอกลงไฟล์ ${result.applied} ช่อง)`
          : 'ดาวน์โหลดไฟล์ Word ที่แก้ไขอิสระไว้แล้ว'
      )
    } catch (error) {
      setFormNotice(chatApi.getErrorMessage(error, 'ดาวน์โหลดไฟล์ Word ไม่สำเร็จ'))
    } finally {
      setIsFormSaving(false)
    }
  }

  const formatPersonSummary = (person: DirectoryPerson) => {
    const lines = [
      `ชื่อ: ${person.display_name || person.full_name || '-'}`,
      person.position ? `ตำแหน่ง: ${person.position}` : '',
      `หน่วยงาน: ${person.faculty || person.unit || 'ไม่ระบุ'}`,
      person.users_id ? `รหัสในทะเบียน: ${person.users_id}` : ''
    ].filter(Boolean)
    return lines.join('\n')
  }

  /**
   * เติม/รู้รวมนักวิจัยจากทะเบียน — สูงสุด 3 คน
   * คนแรกเติมหัวหนังสือ คนถัดไปเพิ่มเป็นผู้ร่วมแล้วแจ้งข้อมูลที่ดึงได้กลับในแชท
   */
  const applyDirectoryPerson = async (person: DirectoryPerson) => {
    if (!formSchema) return
    const key = personKey(person)
    const already = profiles.some((row) => personKey(row) === key)
    if (already) {
      setFormNotice(`มี “${person.display_name}” ในรายการรู้รวมแล้ว`)
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: [
            `มี **${person.display_name}** ในรายการรู้รวมอยู่แล้วครับ`,
            '',
            formatPersonSummary(person),
            '',
            `ตอนนี้รู้รวม ${profiles.length}/${MAX_TEAM_RESEARCHERS} คน`
          ].join('\n')
        }
      ])
      return
    }

    if (profiles.length >= MAX_TEAM_RESEARCHERS) {
      setFormNotice(`รู้รวมได้สูงสุด ${MAX_TEAM_RESEARCHERS} คน`)
      await dialog.alert({
        title: 'รู้รวมเต็มแล้ว',
        message: `เพิ่มได้สูงสุด ${MAX_TEAM_RESEARCHERS} คน — ลบคนใดคนหนึ่งก่อนแล้วค่อยเพิ่มใหม่`
      })
      return
    }

    const isFirst = profilesRef.current.length === 0
    const next = [...profilesRef.current, person]

    let filled = 0
    let values: Record<string, string> = {}
    if (isFirst) {
      values = headerValuesFrom(formSchema.fields, person, formValues)
      filled = Object.keys(values).length
      if (filled) setFormValues((prev) => ({ ...prev, ...values }))
    }

    const labels = new Map(formSchema.fields.map((f) => [f.id, f.label]))
    const teamLines = next.map(
      (row, index) =>
        `${index + 1}. ${row.display_name}${index === 0 ? ' (หัวหน้าโครงการ)' : ' (ผู้ร่วม)'}`
    )

    // แจ้งข้อมูลที่ดึงได้ + Skills รวมแน่นชุดใหม่ในข้อความเดียว
    setMessages((prev) => [
      ...prev,
      {
        sender: 'bot',
        text: [
          isFirst
            ? `รู้รวมนักวิจัยคนแรกแล้วครับ — **${person.display_name}**`
            : `เพิ่มผู้ร่วมเข้าสู่รู้รวมแล้วครับ — **${person.display_name}**`,
          '',
          'ข้อมูลที่ดึงจากทะเบียน:',
          formatPersonSummary(person),
          '',
          isFirst
            ? filled
              ? [
                  `เติมหัวหนังสือให้แล้ว ${filled} ช่อง`,
                  ...Object.keys(values).map((id) => `- ${labels.get(id) || id}`)
                ].join('\n')
              : 'ช่องหัวหนังสือที่เกี่ยวข้องมีค่าอยู่แล้ว จึงไม่ได้เขียนทับ'
            : 'ไม่ได้เขียนทับหัวหนังสือ — คนแรกยังเป็นหัวหน้าโครงการ',
          '',
          `Skills รู้รวมแน่นแล้ว (${next.length}/${MAX_TEAM_RESEARCHERS})`,
          'แพ็กข้อมูลชุดนี้ให้ AI ใหม่แล้ว — คำตอบจะอิงหัวหน้าและผู้ร่วมทุกคน',
          ...teamLines,
          '',
          next.length < MAX_TEAM_RESEARCHERS
            ? `กด “รู้รวม” อีกครั้งเพื่อเพิ่มคนอื่นได้ (เหลืออีก ${MAX_TEAM_RESEARCHERS - next.length} คน)`
            : `รู้รวมครบ ${MAX_TEAM_RESEARCHERS} คนแล้ว`,
          '',
          'ช่อง "โทร." กับ "ที่" (เลขหนังสือ) ทะเบียนไม่เปิดเผย ต้องกรอกเองครับ'
        ].join('\n')
      }
    ])

    persistProfiles(next, false)
    setFormNotice(
      isFirst
        ? filled
          ? `Skills รู้รวมแน่น · เติมหัวหนังสือ ${filled} ช่อง`
          : `Skills รู้รวมแน่น · ${person.display_name}`
        : `Skills รู้รวมแน่น ${next.length}/${MAX_TEAM_RESEARCHERS} · เพิ่ม ${person.display_name}`
    )

    if (isFirst) {
      const topics = resolveTopics()
      const topic =
        topics.find((item) => item.title === formScopeRef.current?.title) || topics[0]
      if (topic && activeSession) {
        lockTopic(topic)
        formValuesRef.current = { ...formValuesRef.current, ...values }
        setIsFormSaving(false)
        void handleSendRef.current(askTextFor(topic, formSchema))
      }
    }
  }

  /**
   * ค้นทะเบียนแล้วรู้รวมคนนั้น — เจอหลายคนให้เลือกก่อน
   */
  const fillHeaderFromDirectory = async (name: string) => {
    if (!formSchema) {
      setFormNotice('เปิดแบบฟอร์มก่อน แล้วค่อยกดรู้รวม')
      return
    }
    const query = name.trim()
    if (!query) return
    setIsFormSaving(true)
    setFormNotice('กำลังดึงข้อมูลจากทะเบียนนักวิจัย...')
    try {
      const people = await chatApi.searchExperts(query)

      if (!people.length) {
        setFormNotice(`ไม่พบ “${query}” ในทะเบียน`)
        setMessages((prev) => [
          ...prev,
          {
            sender: 'bot',
            text: `ไม่พบ "${query}" ในทะเบียนนักวิจัย มรอ. ลองพิมพ์ชื่อ-นามสกุลให้ครบดูครับ`
          }
        ])
        return
      }

      const needle = normalizePersonName(query)
      const exact = people.find(
        (p) =>
          normalizePersonName(p.full_name) === needle ||
          normalizePersonName(p.display_name) === needle
      )

      if (!exact && people.length > 1) {
        const choices = people.slice(0, 5).map((p) => `ใช้ข้อมูลของ ${p.full_name}`)
        setFormNotice(`พบ ${people.length} คนใกล้เคียง — เลือกในแชท`)
        setMessages((prev) => [
          ...prev,
          {
            sender: 'bot',
            text: [
              `พบ ${people.length} คนที่ชื่อใกล้เคียง "${query}" เลือกคนที่จะรู้รวมก่อนครับ`,
              '',
              ...people.slice(0, 5).map(
                (p, i) =>
                  `${i + 1}. ${p.display_name} — ${p.position || '-'} · ${p.faculty || p.unit || 'ไม่ระบุหน่วยงาน'}`
              ),
              '',
              '```choices',
              JSON.stringify(choices),
              '```'
            ].join('\n')
          }
        ])
        return
      }

      await applyDirectoryPerson(exact || people[0])
    } catch (error) {
      setFormNotice(chatApi.getErrorMessage(error, 'ดึงข้อมูลจากทะเบียนนักวิจัยไม่สำเร็จ'))
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: chatApi.getErrorMessage(error, 'ดึงข้อมูลจากทะเบียนนักวิจัยไม่สำเร็จ')
        }
      ])
    } finally {
      setIsFormSaving(false)
    }
  }

  const expertToDirectoryPerson = (expert: {
    users_id?: number
    full_name: string
    display_name: string
    position: string
    faculty: string
    unit: string
  }): DirectoryPerson => ({
    users_id: expert.users_id,
    full_name: expert.full_name,
    display_name: expert.display_name || expert.full_name,
    position: expert.position || '',
    faculty: expert.faculty || '',
    unit: expert.unit || ''
  })

  /** ค้นทะเบียนด้วยชื่อ — เจอตรงชื่อก่อน ไม่งั้นเอาอันดับแรก */
  const resolveDirectoryPerson = async (name: string): Promise<DirectoryPerson | null> => {
    const query = name.trim()
    if (!query) return null
    const people = await chatApi.searchExperts(query)
    if (!people.length) return null
    const needle = normalizePersonName(query)
    const exact = people.find(
      (p) =>
        normalizePersonName(p.full_name) === needle ||
        normalizePersonName(p.display_name) === needle
    )
    return expertToDirectoryPerson(exact || people[0])
  }

  /**
   * รู้รวมจากสมาชิกกลุ่มโปรเจกต์ — หัวหน้าก่อน แล้วผู้ร่วม ตามลำดับในกลุ่ม
   * ดึงทะเบียนนักวิจัยของแต่ละคน แล้วแพ็ก Skills สูงสุด 3 คน
   */
  const fillFromProjectGroup = async (projectId: number) => {
    if (!formSchema) {
      setFormNotice('เปิดแบบฟอร์มก่อน แล้วค่อยกดรู้รวม')
      return
    }
    setIsFormSaving(true)
    setFormNotice('กำลังรู้รวมจากสมาชิกกลุ่มโปรเจกต์...')
    try {
      const members = await chatApi.listProjectMembers(projectId)
      if (!members.length) {
        setFormNotice('ยังไม่มีสมาชิกในกลุ่มโปรเจกต์')
        setMessages((prev) => [
          ...prev,
          {
            sender: 'bot',
            text: 'ยังไม่มีสมาชิกในกลุ่มโปรเจกต์นี้ครับ — แอดผู้ร่วมที่หน้าโปรเจกต์ก่อน แล้วค่อยกดรู้รวม'
          }
        ])
        return
      }

      const before = profilesRef.current
      const seen = new Set(before.map(personKey))
      const next = [...before]
      const added: DirectoryPerson[] = []
      const already: string[] = []
      const missing: string[] = []

      for (const member of members) {
        if (next.length >= MAX_TEAM_RESEARCHERS) break
        const name = (member.name || '').trim()
        if (!name) {
          missing.push(member.email || `ผู้ใช้ ${member.user_id}`)
          continue
        }
        let person: DirectoryPerson | null = null
        try {
          person = await resolveDirectoryPerson(name)
        } catch {
          missing.push(name)
          continue
        }
        if (!person) {
          missing.push(name)
          continue
        }
        const key = personKey(person)
        if (seen.has(key)) {
          already.push(person.display_name)
          continue
        }
        seen.add(key)
        next.push(person)
        added.push(person)
      }

      if (!added.length) {
        const lines = [
          'รู้รวมจากกลุ่มโปรเจกต์แล้วครับ — ไม่มีคนใหม่ให้เพิ่ม',
          already.length ? `อยู่ในรายการอยู่แล้ว: ${already.join(', ')}` : '',
          missing.length
            ? `ไม่พบในทะเบียนนักวิจัย: ${missing.join(', ')}`
            : '',
          `ตอนนี้รู้รวม ${before.length}/${MAX_TEAM_RESEARCHERS} คน`
        ].filter(Boolean)
        setFormNotice(
          before.length
            ? `รู้รวมจากกลุ่มครบแล้ว (${before.length}/${MAX_TEAM_RESEARCHERS})`
            : 'ไม่พบสมาชิกกลุ่มในทะเบียนนักวิจัย'
        )
        setMessages((prev) => [...prev, { sender: 'bot', text: lines.join('\n') }])
        return
      }

      const wasEmpty = before.length === 0
      let filled = 0
      let values: Record<string, string> = {}
      if (wasEmpty && next[0]) {
        values = headerValuesFrom(formSchema.fields, next[0], formValues)
        filled = Object.keys(values).length
        if (filled) setFormValues((prev) => ({ ...prev, ...values }))
      }

      const labels = new Map(formSchema.fields.map((f) => [f.id, f.label]))
      const teamLines = next.map(
        (row, index) =>
          `${index + 1}. ${row.display_name}${index === 0 ? ' (หัวหน้าโครงการ)' : ' (ผู้ร่วม)'}`
      )
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: [
            `รู้รวมจากสมาชิกกลุ่มโปรเจกต์แล้วครับ — เพิ่ม ${added.length} คน`,
            '',
            'ดึงจากกลุ่ม:',
            ...added.map((row) => `- ${row.display_name}`),
            already.length ? `\nมีอยู่แล้ว: ${already.join(', ')}` : '',
            missing.length
              ? `\nไม่พบในทะเบียน: ${missing.join(', ')}`
              : '',
            '',
            wasEmpty
              ? filled
                ? [
                    `เติมหัวหนังสือให้แล้ว ${filled} ช่อง`,
                    ...Object.keys(values).map((id) => `- ${labels.get(id) || id}`)
                  ].join('\n')
                : 'ช่องหัวหนังสือที่เกี่ยวข้องมีค่าอยู่แล้ว จึงไม่ได้เขียนทับ'
              : 'ไม่ได้เขียนทับหัวหนังสือ — คนแรกยังเป็นหัวหน้าโครงการ',
            '',
            `Skills รู้รวมแน่นแล้ว (${next.length}/${MAX_TEAM_RESEARCHERS})`,
            ...teamLines,
            '',
            members.length > MAX_TEAM_RESEARCHERS
              ? `กลุ่มมี ${members.length} คน — รู้รวมได้สูงสุด ${MAX_TEAM_RESEARCHERS} คน (หัวหน้า + ผู้ร่วมตามลำดับ)`
              : '',
            'ช่อง "โทร." กับ "ที่" (เลขหนังสือ) ทะเบียนไม่เปิดเผย ต้องกรอกเองครับ'
          ]
            .filter((line) => line !== '')
            .join('\n')
        }
      ])

      persistProfiles(next, false)
      setFormNotice(
        `Skills รู้รวมจากกลุ่ม · ${next.length}/${MAX_TEAM_RESEARCHERS} คน` +
          (filled ? ` · เติมหัวหนังสือ ${filled} ช่อง` : '')
      )

      if (wasEmpty) {
        const topics = resolveTopics()
        const topic =
          topics.find((item) => item.title === formScopeRef.current?.title) || topics[0]
        if (topic && activeSession) {
          lockTopic(topic)
          formValuesRef.current = { ...formValuesRef.current, ...values }
          setIsFormSaving(false)
          void handleSendRef.current(askTextFor(topic, formSchema))
        }
      }
    } catch (error) {
      setFormNotice(chatApi.getErrorMessage(error, 'รู้รวมจากกลุ่มโปรเจกต์ไม่สำเร็จ'))
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: chatApi.getErrorMessage(error, 'รู้รวมจากกลุ่มโปรเจกต์ไม่สำเร็จ')
        }
      ])
    } finally {
      setIsFormSaving(false)
    }
  }

  /**
   * ปุ่มข้อ 1 "รู้รวม"
   * - อยู่ในโปรเจกต์ → ดึงจากสมาชิกกลุ่มอัตโนมัติ
   * - นอกโปรเจกต์ → คืน 'need-name' ให้หน้าเว็บเปิดช่องค้นชื่อ
   */
  const fillOwnDirectoryData = async (
    _ownName?: string | null
  ): Promise<'done' | 'need-name' | 'need-form' | 'full'> => {
    if (!formSchema) {
      setFormNotice('เปิดแบบฟอร์มก่อน แล้วค่อยกดรู้รวม')
      return 'need-form'
    }
    if (profiles.length >= MAX_TEAM_RESEARCHERS) {
      setFormNotice(`รู้รวมครบ ${MAX_TEAM_RESEARCHERS} คนแล้ว`)
      await dialog.alert({
        title: 'รู้รวมเต็มแล้ว',
        message: `เพิ่มได้สูงสุด ${MAX_TEAM_RESEARCHERS} คน — ลบคนใดคนหนึ่งก่อนแล้วค่อยเพิ่มใหม่`
      })
      return 'full'
    }

    const projectId = activeSession?.project_id
    if (projectId != null) {
      await fillFromProjectGroup(projectId)
      return 'done'
    }
    return 'need-name'
  }

  /**
   * เริ่มถาม-ตอบเรื่องแบบฟอร์มในห้องแชท
   *
   * แตกช่องกรอกในเอกสารเป็นหัวข้อ แล้วโพสต์เป็นข้อความของผู้ช่วยพร้อมบล็อก
   * ```choices ซึ่งหน้าแชทเรนเดอร์เป็นปุ่มคำถามแนะนำอยู่แล้ว
   *
   * ไม่ต้องเรียก AI ตรงนี้ หัวข้อทั้งหมดมาจาก schema ที่สแกนไว้แล้ว
   * ขึ้นทันทีและไม่เปลืองโควตา ส่วนคำตอบที่ผู้ใช้พิมพ์ตอบในแชท ตอนกดให้ AI
   * กรอกให้ backend จะอ่านจากประวัติแชทของห้องนี้เองอยู่แล้ว
   */
  /**
   * เติมหัวหนังสือให้อัตโนมัติตอนเปิดฟอร์ม — ชื่อ ตำแหน่ง คณะ/หน่วยงาน และวันที่
   *
   * ชื่อ/ตำแหน่ง/คณะ มาจากทะเบียนนักวิจัยที่รู้รวมไว้แล้ว (ปุ่ม "รู้รวม" คนแรก)
   * ส่วนวันที่เป็นวันนี้ ไม่ต้องพึ่ง API เลย จึงเติมได้เสมอแม้ยังไม่เคยยืนยันตัวตน
   *
   * เติมเฉพาะช่องที่ยังว่าง ไม่เขียนทับสิ่งที่ผู้ใช้พิมพ์เองหรือที่บันทึกไว้ในไฟล์แล้ว
   * (headerValuesFrom ข้ามช่องที่มีค่าอยู่แล้วให้ในตัว)
   */
  const autoFilledRef = useRef('')
  useEffect(() => {
    if (!formSchema || isFormLoading) return
    if (autoFilledRef.current === formSchema.filename) return
    autoFilledRef.current = formSchema.filename

    // ยังไม่เคยยืนยันตัวตน ก็ยังเติมวันที่ให้ได้ — ส่งค่าว่างไปให้จับคู่เฉพาะช่องวันที่
    const person = profile || { display_name: '', position: '', faculty: '', unit: '' }
    const values = headerValuesFrom(formSchema.fields, person, formSchema.values || {})
    const ids = Object.keys(values)
    if (!ids.length) return

    setFormValues((prev) => {
      const next = { ...prev }
      for (const id of ids) {
        if (!String(next[id] || '').trim()) next[id] = values[id]
      }
      return next
    })
    const labels = new Map(formSchema.fields.map((field) => [field.id, field.label]))
    setFormNotice(
      `เติมให้อัตโนมัติ ${ids.length} ช่อง (${ids.map((id) => labels.get(id) || id).slice(0, 3).join(', ')}` +
      `${ids.length > 3 ? ' ฯลฯ' : ''}) — แก้ได้ที่หน้ากระดาษ`
    )
  }, [formSchema, isFormLoading, profile])

  /** หัวข้อทั้งหมดของเอกสารที่เปิดอยู่ — คำนวณจาก schema ไม่ต้องเรียก AI */
  const formTopics = useMemo(
    () => (formSchema ? buildFormTopics(formSchema.fields) : []),
    [formSchema]
  )

  /** หัวข้อจาก state หรือคำนวณใหม่จาก schema ใน ref (หลังโหลดฟอร์ม state อาจยังไม่ทัน) */
  const resolveTopics = () => {
    if (formTopics.length) return formTopics
    const fields = formSchemaRef.current?.fields
    return fields?.length ? buildFormTopics(fields) : []
  }

  /**
   * ข้อความที่ส่งเข้าแชทเวลาเริ่มกรอกหัวข้อหนึ่ง
   *
   * ชื่อหัวข้ออย่างเดียวกำกวมเกินไป — หัวข้อชื่อ "(ภาษาไทย)" AI ไม่มีทางรู้ว่าเป็นชื่อโครงการ
   * หรือคำสำคัญ แล้วจะเดาผิดหรือลอกจุดไข่ปลาในเอกสารกลับมาเป็นคำตอบ
   * จึงแนบชื่อช่องในหัวข้อนั้นไปด้วย ผู้ใช้อ่านแล้วก็รู้ว่าต้องเตรียมข้อมูลอะไรบ้าง
   */
  /**
   * ข้อความสั้นที่โชว์ในแชทตอนเริ่มถามหัวข้อ
   *
   * ห้ามยัดคำสั่งยาวเรื่อง API/formfields ลงข้อความผู้ใช้ — คนอ่านไม่เข้าใจและต้องพิมพ์เยอะ
   * กติกายาวอยู่ใน system prompt ฝั่ง backend แล้ว พอเห็น "ขอกรอกส่วน" ก็ทำงานตามวงจรกรอก
   */
  /** ข้อความสั้นที่คนอ่านในแชท — รายละเอียดคำสั่งอยู่ใน askTextFor ส่งให้ AI อย่างเดียว */
  const askDisplayFor = (topic: { title: string }) => `ขอกรอกส่วน "${topic.title}"`

  const askTextFor = (topic: { title: string; fields: FormField[] }, schema?: FormSchema | null) => {
    const active = schema || formSchemaRef.current || formSchema
    const titleField = active?.fields.find((item) => isProjectTitleField(item))
    const title = titleField ? String(formValuesRef.current[titleField.id] || '').trim() : ''
    const needChoices =
      ' — ข้อความคุยกับผู้ใช้ตอบสั้น 1 ประโยค แล้วเสนอแนวทาง 3 แบบใน choices ทันที ' +
      'จากข้อมูลนักวิจัยและค่าที่กรอกแล้ว ให้ต่อเนื่อง ห้ามถามให้พิมพ์เอง ห้ามโปรดระบุ ' +
      '(เมื่อผู้ใช้เลือกแล้ว ค่าที่ลงเอกสารต้องยาวตามมาตรฐานหัวข้อนั้น — หัวข้อเนื้อหาหน้า ๆ ต้องหลายย่อหน้า)'
    // วัตถุประสงค์: เขียนข้อ 1.1–1.n ในเนื้อความครั้งเดียว — ห้ามยัดซ้ำใน choices (เคยโชว์ซ้ำสองชุด)
    const objectiveNavChoices =
      ' — เขียนวัตถุประสงค์ครบในเนื้อความครั้งเดียวเป็นข้อ 1.1 1.2 1.3 … ' +
      'ท้ายคำตอบแนบ choices ["ยืนยันค่านี้","ปรับใหม่อีกแบบ","ไปข้อถัดไป"] เท่านั้น ' +
      'ห้ามใส่เนื้อหาวัตถุประสงค์ซ้ำใน choices ห้ามเสนอ 3 แบบ '
    if (isTableTopic(topic.fields)) {
      const durationField = active?.fields.find((item) => /ระยะเวลาโครงการ\s*\(ปี\)/.test(item.label || ''))
      const yearsRaw = durationField ? String(formValuesRef.current[durationField.id] || '').trim() : ''
      const years = Math.max(1, Math.min(6, Number(yearsRaw.replace(/[^\d]/g, '')) || 1))
      const isPlan = /แผนการดำเนินงาน/.test(topic.title)
      // หัวข้อตารางถูกแยกชุดแล้ว (เช่น ปีละหัวข้อ) — ส่งเฉพาะช่องของหัวข้อนี้ ห้ามยัดตารางอื่นปน
      const listedFields = topic.fields
      const listing = listedFields.map((field) => `${field.id} | ${field.label}`).join('\n')
      const hasTableData = listedFields.some((field) => String(formValuesRef.current[field.id] || '').trim())
      const planHint = isPlan
        ? ` (หัวข้อนี้กรอกเฉพาะตารางนี้เท่านั้น` +
          (years > 1 ? ` จากระยะเวลาโครงการ ${years} ปี` : '') +
          ' — ห้ามรวมปีอื่น/ตารางอื่นในคำตอบเดียวกัน)'
        : ' (กรอกเฉพาะตารางนี้เท่านั้น — ห้ามรวมตารางอื่น)'
      if (!hasTableData) {
        return (
          `ขอกรอกส่วน "${topic.title}" ซึ่งเป็นตารางในเอกสาร` +
          (title ? ` (ต่อจากชื่อโครงการ "${title}")` : '') +
          planHint +
          ' — ขั้นที่ 1: สร้างโครงตารางให้เห็นก่อนเท่านั้น แนบ ```formtable หนึ่งก้อนของตารางนี้ ที่มี columns + rows เป็นโครงว่าง (ใส่ — ในช่อง) values เป็น {} ' +
          'ห้ามใส่ข้อมูลจริงรอบนี้ ห้ามข้าม formtable ห้ามแนบตารางอื่นปน ' +
          'ท้ายคำตอบแนบ choices ["ใส่ข้อมูลลงตาราง","ปรับโครงตาราง","ไปข้อถัดไป"]' +
          `\n\n\`\`\`formfields\n${listing}\n\`\`\``
        )
      }
      return (
        `ขอกรอกส่วน "${topic.title}" ซึ่งเป็นตารางในเอกสาร` +
        (title ? ` (ต่อจากชื่อโครงการ "${title}")` : '') +
        planHint +
        ' — ขั้นที่ 2: ใส่ข้อมูลจริงลงตารางนี้เท่านั้น แล้วแนบ formtable หนึ่งก้อน โดย values ใช้ id จาก formfields ให้ครบ ' +
        'ห้ามค่าตัวอย่าง ห้ามข้ามตาราง ห้ามยัดหลายช่องรวมเป็นข้อความเดียว ห้ามแนบตารางปีอื่น/ตารางอื่นปน ' +
        `\n\n\`\`\`formfields\n${listing}\n\`\`\``
      )
    }
    if (isLangPairTopic(topic.fields)) {
      const listing = topic.fields
        .slice(0, 8)
        .map((field) => `${field.id} | ${displayFieldLabel(field, topic.fields)}`)
        .join('\n')
      const pair = isProjectTitleTopic(topic.fields)
        ? projectTitlePairLabels(topic.fields)
        : null
      const thaiLabel = pair?.thai || displayFieldLabel(topic.fields[0], topic.fields)
      const engLabel =
        pair?.english ||
        displayFieldLabel(topic.fields[1] || topic.fields[0], topic.fields)
      // ยังเป็น choices 3 ข้อเหมือนเดิม — แต่ละข้อต้องมีไทย+อังกฤษในปุ่มเดียว
      return (
        `ขอกรอกส่วน "${topic.title}"` +
        (title && !isProjectTitleTopic(topic.fields) ? ` (ต่อจากชื่อโครงการ "${title}")` : '') +
        ' — ข้อความคุยสั้น 1 ประโยค แล้วเสนอแนวทาง 3 แบบใน ```choices``` ทันที ' +
        'สำคัญ: ทุก choice ต้องมีทั้งภาษาไทยและภาษาอังกฤษในข้อความเดียว คั่นด้วย || ' +
        `รูปแบบบังคับของแต่ละ choice: "${thaiLabel}: ... || ${engLabel}: ..." ` +
        'ทั้งคู่ใน choice เดียวกันต้องความหมายตรงกัน ' +
        'ชื่อภาษาอังกฤษต้องเป็นภาษาอังกฤษล้วน (A-Z) เท่านั้น ห้ามมีอักษรจีน/ญี่ปุ่น/เกาหลี ' +
        'ห้าม choice ที่มีแต่ภาษาไทย ห้ามแยกเป็นคนละปุ่ม ห้ามโปรดระบุ ห้ามไปหัวข้ออื่น ' +
        'ห้ามตอบเป็นรายการเลขในเนื้อความแทน choices ' +
        'ห้ามใช้ choices ยืนยันค่านี้/ปรับใหม่อีกแบบ/ไปข้อถัดไป ในรอบนี้ ' +
        'ห้ามข้ามไปหัวข้ออื่นเอง' +
        `\n\n\`\`\`formfields\n${listing}\n\`\`\``
      )
    }
    // ส่งรายชื่อช่องของหัวข้อนี้ทุกครั้ง — กัน AI ไปกรอกคนละหัวข้อ
    const listing = topic.fields
      .slice(0, 24)
      .map((field) => `${field.id} | ${field.label}`)
      .join('\n')
    const fieldBlock = listing ? `\n\n\`\`\`formfields\n${listing}\n\`\`\`` : ''

    if (isDiagramTopic(topic)) {
      return (
        `ขอกรอกส่วน "${topic.title}"` +
        (title ? ` (ต่อจากชื่อโครงการ "${title}")` : '') +
        ' — หัวข้อนี้อาจเป็นข้อความหรือแผนภาพ ' +
        'ตอบสั้น 1 ประโยค แล้วแนบ choices พอดี 3 ข้อแบบนี้เท่านั้น: ' +
        '["สร้างแผนภาพ", "เขียนเป็นข้อความ", "วาด/อัปโหลดรูป"] ' +
        'ห้ามยาว ห้ามข้ามหัวข้อ ห้ามใส่ค่าลงช่องนอก formfields' +
        fieldBlock
      )
    }
    const objectiveRule = isObjectiveLabel(topic.title)
      ? ' วัตถุประสงค์ต้องเขียนเป็นข้อ 1.1 1.2 1.3 ขึ้นต้นด้วย "เพื่อ..." ' +
        'รูปแบบบังคับ: "1.1 เพื่อ..." "1.2 เพื่อ..." "1.3 เพื่อ..." ' +
        'ห้ามใช้เลข 1. 2. 3. 4. แบบรายการทั่วไป ห้ามจุดไข่ปลา ...... ' +
        'ถ้ามีหลายช่องใน formfields ให้ใส่ข้อละช่องตามลำดับ 1.1/1.2/1.3 '
      : ''
    const refsRule = /เอกสารอ้างอิง|บรรณานุกรม|references?/i.test(topic.title)
      ? ' เอกสารอ้างอิงจัดเป็นข้อ 1. 2. 3. … ประมาณ 8–15 รายการ ' +
        'ใช้ผลงานนักวิจัยในฐานที่เกี่ยวกับโครงการก่อน ' +
        'และเอกสารในโฟลเดอร์โปรเจกต์ที่ห้องนี้ผูกไว้ถ้ามี ' +
        'ทุกรายการต้องมีลิงก์ URL หรือ DOI ท้ายรายการเสมอ ' +
        'ถ้าแหล่งจากฐานมีลิงก์ให้คัดลอกลิงก์นั้นมาใส่ ' +
        'ถ้าเป็นเอกสารภายนอกใส่ https://doi.org/... หรือ URL สำนักพิมพ์/ฐานข้อมูลที่ทราบจริง ' +
        'รูปแบบ: "1. ผู้แต่ง. (ปี). ชื่อเรื่อง. แหล่ง. Available: https://doi.org/10.xxxx/yyyy" ' +
        'ห้ามเขียน Available: https://... ห้ามรายการที่ไม่มีลิงก์จริง ' +
        'ห้ามแต่งลิงก์ปลอม ห้ามแต่งผลงานในฐานที่ไม่มี ' +
        'ถ้ามีหลายช่องใน formfields ให้กระจายรายการต่อเนื่องทุกช่อง '
      : ''
    const docsModeNow = normalizeAiMode(activeSession?.ai_mode) === 'docs'
    const citeRule = docsModeNow
      ? ' โหมดตามเอกสาร: อ้างอิงในแชททุกข้อ — ' +
        'ข้อความคุยใส่ [n] ท้ายทุกข้อ/ย่อหน้า ' +
        'และแนบ ```sources``` ครบ (file=ชื่อไฟล์จริง) ' +
        'แต่บรรทัดชื่อช่อง: ค่า ที่ลงเอกสารต้องไม่มี [n]/sources '
      : ' ถ้าใช้ข้อมูลจากเอกสาร ให้อ้างอิงในแชทด้วย [n] + ```sources``` ' +
        'ค่าในแบบฟอร์มห้ามใส่ [n] '
    // หัวข้อบรรยาย (วัตถุประสงค์ ขอบเขต ฯลฯ) — ภาษาไทยอย่างเดียว ห้ามถาม/แปลอังกฤษ
    const thaiOnlyRule =
      !isLangPairTopic(topic.fields) &&
      (isThaiOnlyProseTopic(topic.title) ||
        isObjectiveLabel(topic.title) ||
        isLongContentField({ label: topic.title }) ||
        isPageLengthTopic(topic.title))
        ? ' เขียนเป็นภาษาไทยอย่างเดียวเท่านั้น ' +
          'ห้ามแปลเป็นภาษาอังกฤษ ห้ามมีคู่ไทย+อังกฤษ ห้ามถามว่าต้องการไทยหรืออังกฤษ ' +
          'ห้ามใส่ English translation หรือ || ภาษาอังกฤษ '
        : ''
    // ความยาว: ใช้ค่าที่เคยเลือกไว้ หรือค่าเริ่มต้น 1 หน้า — ห้ามถามครึ่งหน้า/1/1-2/1-3 วนซ้ำ
    const wantsPageLength =
      !isObjectiveLabel(topic.title) && !refsRule && isPageLengthTopic(topic.title)
    const lengthChoice = pageLengthByTopicRef.current[topic.title] || (wantsPageLength ? 'one' : null)
    if (wantsPageLength && lengthChoice) {
      pageLengthByTopicRef.current[topic.title] = lengthChoice
    }
    const pageRule = wantsPageLength && lengthChoice
      ? ' ' + pageLengthInstruction(lengthChoice, topic.fields.length) +
        ' ห้ามถามความยาวหน้าอีก ห้ามเสนอ choices ครึ่งหน้า/1 หน้า/1-2 หน้า/1-3 หน้า '
      : ''
    const choiceRule = isObjectiveLabel(topic.title) ? objectiveNavChoices : needChoices
    if (title) {
      return (
        `ขอกรอกส่วน "${topic.title}" (ต่อจากชื่อโครงการ "${title}")` +
        choiceRule +
        objectiveRule +
        refsRule +
        citeRule +
        thaiOnlyRule +
        pageRule +
        ' ห้ามใส่ค่าลงช่องนอก formfields ของหัวข้อนี้' +
        fieldBlock
      )
    }
    return (
      `ขอกรอกส่วน "${topic.title}"` +
      choiceRule +
      objectiveRule +
      refsRule +
      citeRule +
      thaiOnlyRule +
      pageRule +
      ' ห้ามใส่ค่าลงช่องนอก formfields ของหัวข้อนี้' +
      fieldBlock
    )
  }

  /** ช่องแรกของหัวข้อปัจจุบันที่ยังว่าง (หรือช่องแรก) — ใช้ใส่รูป */
  const firstScopeFieldId = () => {
    const scope = formScopeRef.current
    if (!scope?.fieldIds?.length) return null
    return (
      scope.fieldIds.find((id) => !String(formValuesRef.current[id] || '').trim())
      || scope.fieldIds[0]
    )
  }

  const projectTitleValue = () => {
    const schema = formSchemaRef.current
    if (!schema) return ''
    const field = schema.fields.find((item) => isProjectTitleField(item))
    return field ? String(formValuesRef.current[field.id] || '').trim() : ''
  }

  /** โชว์สั้นในแชทเมื่อข้อความ outbound เป็นคำสั่งระบบของหัวข้อ */
  const shortAskDisplay = (raw: string) => {
    const match = raw.match(/^ขอกรอกส่วน\s*"([^"]+)"/)
    if (!match) return raw
    if (
      raw.includes('```formfields') ||
      raw.includes('ตอบสั้น 1 ประโยค') ||
      raw.includes('ซึ่งเป็นตารางในเอกสาร')
    ) {
      return askDisplayFor({ title: match[1] })
    }
    return raw
  }

  /**
   * ล็อกหัวข้อบนหน้ากระดาษให้ตรงกับที่กำลังคุยในแชท — อัปเดต ref ทันทีก่อนส่งข้อความ
   * (เคย setState อย่างเดียว แล้วแชทกับวงฟ้าหลุดจากกันเพราะ ref ยังเป็นข้อเก่า)
   */
  const lockTopic = (topic: { title: string; fields: FormField[] }, at = -1) => {
    // วงฟ้าเฉพาะช่องหลัก — ไม่ไฮไลต์ "ช่องกรอกที่ N" ว่าง ๆ ให้ดูพัง
    const highlightIds = topicCompletionFieldIds(topic.fields)
    const scope = {
      title: topic.title,
      fieldIds: highlightIds.length ? highlightIds : topic.fields.map((field) => field.id)
    }
    formScopeRef.current = scope
    setFormScope(scope)
    setAskedTopics((prev) => (prev.includes(topic.title) ? prev : [...prev, topic.title]))
    lastFocusTopicRef.current = topic.title
    const total = resolveTopics().length
    const index = at >= 0 ? at : resolveTopics().findIndex((item) => item.title === topic.title)
    setFormNotice(
      `ข้อ ${index + 1}/${total || '?'}: ${topic.title} — กรอกให้ครบแล้วกดไปข้อถัดไป`
    )
  }

  /**
   * หัวข้อนี้ถามไปแล้วและยังมี choices ให้กดอยู่ — กันถามซ้ำ
   * เมนูหลังเลือกค่า (ไปข้อถัดไป/ปรับใหม่) ไม่นับ — ต้องถามต่อหรือปรับใหม่ได้
   */
  const hasRecentAskForTopic = (title: string) => {
    const askedAt = askedTopicAtRef.current[title] || 0
    if (!askedAt || Date.now() - askedAt > 180_000) return false
    const topic = resolveTopics().find((item) => item.title === title)
    const fields = topic?.fields || []
    const recentBot = [...messages].reverse().find((item) => item.sender === 'bot')
    if (!recentBot) return false
    const raw = parseMessageChoices(recentBot.text).choices
    if (!raw?.length) return false
    const isActionMenu = raw.every((choice) =>
      /^(ไปข้อถัดไป|ยืนยันค่านี้|ปรับใหม่|ใส่ข้อมูลลงตาราง|ปรับโครงตาราง|ใส่ตารางนี้ลงเอกสาร)/.test(
        String(choice || '').trim()
      )
    )
    // เมนูยืนยัน/ไปต่อ — ไม่บล็อกการถามต่อหรือปรับใหม่
    if (isActionMenu) return false
    if (fields.length && isLangPairTopic(fields)) {
      return resolveLangPairChoices(recentBot.text, raw, fields).length >= 2
    }
    return raw.length >= 2
  }

  /**
   * จุดเดียวที่ย้ายหัวข้อ: วงช่องบนฟอร์ม + ถามในแชท ให้ไปด้วยกันเสมอ
   *
   * ask = false ใช้ตอนข้อความ "ขอกรอกส่วน" ถูกส่งเข้า handleSend อยู่แล้ว จะได้ไม่ยิงซ้ำ
   * force = true ใช้ตอนกดไปข้อถัดไป — ถามใหม่เสมอ ไม่กันซ้ำ/ไม่ติดคิวเก่า
   */
  const scopeFormTopic = (title: string, ask = true, force = false) => {
    const topics = resolveTopics()
    const at = topics.findIndex((item) => item.title === title)
    const topic = topics[at]
    if (!topic) {
      setFormNotice(`ไม่พบหัวข้อ "${title}" — ลองเปิดแผงหัวข้อแล้วกด "ถามข้อนี้" อีกครั้ง`)
      return
    }
    lockTopic(topic, at)
    if (!ask) return
    if (!force && hasRecentAskForTopic(topic.title)) {
      setFormNotice(`หัวข้อ "${topic.title}" มีตัวเลือกอยู่แล้ว — เลือกจากปุ่มด้านล่างได้เลย`)
      return
    }
    // ตัดคิวรอข้อเดิมก่อนถามข้อใหม่ กันแชทค้างไม่ตอบ
    chatInflightRef.current = false
    setIsLoading(false)
    delete askedTopicAtRef.current[topic.title]
    void handleSendRef.current(askTextFor(topic, formSchemaRef.current))
  }

  const clearFormScope = () => {
    formScopeRef.current = null
    setFormScope(null)
  }

  /** หัวข้อที่ช่องนี้สังกัดอยู่ */
  const topicOfField = (fieldId: string) =>
    resolveTopics().find((topic) => topic.fields.some((field) => field.id === fieldId))

  /**
   * คลิก/แท็บช่องบนหน้ากระดาษ — ย้ายวงฟ้าอย่างเดียว ไม่ยิงถามซ้ำ
   * (เคยถามทุกครั้งที่จิ้มช่อง แชทกับวงฟ้าเด้งไปมาจนไม่นิ่ง)
   */
  const focusFormField = (fieldId: string) => {
    const topic = topicOfField(fieldId)
    if (!topic) return
    if (formScopeRef.current?.title === topic.title) return
    lockTopic(topic)
  }

  /**
   * ไปหัวข้อถัดไปในลำดับเดียวกับที่อยู่ในเอกสาร — ล็อก + ถามต่อเนื่องเสมอ
   */
  const nextFormTopic = (from?: string) => {
    const topics = resolveTopics()
    if (!topics.length) {
      setFormNotice('ยังไม่มีหัวข้อในแบบฟอร์มนี้')
      return false
    }
    const fromTitle = from ?? formScopeRef.current?.title
    let at = topics.findIndex((topic) => topic.title === fromTitle)
    // scope หลุดชื่อไม่ตรง — หาจาก fieldIds ที่ล็อกไว้
    if (at < 0 && formScopeRef.current?.fieldIds?.length) {
      const ids = new Set(formScopeRef.current.fieldIds)
      at = topics.findIndex((topic) => topic.fields.some((field) => ids.has(field.id)))
    }
    if (at < 0) at = 0
    const current = topics[at]
    // ก่อนไปต่อ — แยกชื่อไทย (English) ที่ยังปนในช่องไทยออกให้เรียบร้อย
    if (current && isLangPairTopic(current.fields)) {
      const thaiField = current.fields.find(
        (field) => /ไทย|thai/i.test(field.label || '') && !/อังกฤษ|english/i.test(field.label || '')
      )
      const blob = thaiField ? String(formValuesRef.current[thaiField.id] || '') : ''
      const inline = splitInlineThaiEnglish(blob)
      if (inline) {
        const picks = extractScopedValuesFromReply(`${inline.thai} (${inline.english})`, current.fields)
        if (picks.length) writePicksToForm(picks, { overwrite: true, scopeTitle: current.title })
      }
    }
    if (current) delete askedTopicAtRef.current[current.title]
    const next = topics[at + 1]
    if (!next) {
      setFormNotice('กรอกครบทุกหัวข้อแล้ว — ระบบบันทึกอัตโนมัติแล้ว ตรวจทานได้เลย')
      clearFormScope()
      return false
    }
    setFormNotice(`ไปข้อถัดไป: ${next.title}`)
    // force ถามข้อใหม่ทันที — ไม่ให้ติด hasRecentAsk / inflight
    scopeFormTopic(next.title, true, true)
    return true
  }

  /** ข้อปัจจุบันครบช่องหลักแล้ว — บอกอย่างเดียว ไม่เลื่อนวงฟ้าเอง (กันเด้งข้อ) */
  const notifyIfTopicComplete = (fieldIds: string[], values: Record<string, string>, title: string) => {
    if (!fieldIds.length) return
    if (formScopeRef.current?.title && formScopeRef.current.title !== title) return
    const schema = formSchemaRef.current
    const topics = resolveTopics()
    const topic = topics.find((item) => item.title === title)
    const requiredIds = topic ? topicCompletionFieldIds(topic.fields) : fieldIds
    const ready = requiredIds.every((id) => {
      const field = schema?.fields.find((item) => item.id === id)
      return isSubstantialFormValue(String(values[id] || ''), field, title)
    })
    if (!ready) return
    const at = topics.findIndex((item) => item.title === title)
    const next = topics[at + 1]
    if (!next) {
      setFormNotice('กรอกครบทุกหัวข้อแล้ว — ระบบบันทึกอัตโนมัติแล้ว ตรวจทานได้เลย')
      return
    }
    setFormNotice(`ข้อ "${title}" ครบแล้ว — กด "ไปข้อถัดไป" เมื่อพร้อม`)
  }

  /**
   * เขียนค่ารายช่องลงฟอร์มทันที — คำตอบ AI ต้องลงเอกสารเอง ไม่รอให้กดปุ่ม
   */
  const writePicksToForm = (
    picks: { fieldId: string; value: string; label?: string }[],
    options?: { overwrite?: boolean; advance?: boolean; allowIds?: string[]; scopeTitle?: string }
  ) => {
    const schema = formSchemaRef.current || formSchema
    const scope = formScopeRef.current
    if (!schema || !picks.length) return 0
    // อนุญาตช่องจาก scope หรือจากหัวข้อที่ส่งมา — กันค่าไม่ลงเพราะ scope หลุดชั่วคราว
    const topicIds = options?.scopeTitle
      ? resolveTopics().find((item) => item.title === options.scopeTitle)?.fields.map((field) => field.id)
      : undefined
    const allowed = new Set(options?.allowIds || scope?.fieldIds || topicIds || [])
    if (!allowed.size) {
      // สุดท้ายยอมให้ลงช่องตาม picks เลย ถ้า schema มีช่องนั้นจริง
      for (const pick of picks) {
        if (schema.fields.some((field) => field.id === pick.fieldId)) allowed.add(pick.fieldId)
      }
    }
    if (!allowed.size) return 0
    const current = formValuesRef.current
    const nextValues = { ...current }
    let wrote = 0
    // ติด label จาก schema ให้จัดเลขวัตถุประสงค์ได้แม้ AI ไม่ส่งชื่อช่องมา
    const labeled = picks.map((pick) => {
      const field = schema.fields.find((item) => item.id === pick.fieldId)
      return { ...pick, label: pick.label || field?.label || '' }
    })
    const scopeIsObjective = isObjectiveLabel(options?.scopeTitle || scope?.title)
    const normalized = (scopeIsObjective || labeled.some((p) => isObjectiveLabel(p.label)))
      ? formatObjectivePicks(labeled, { force: scopeIsObjective })
      : labeled
    for (const pick of normalized) {
      if (!allowed.has(pick.fieldId)) continue
      if (!options?.overwrite && String(current[pick.fieldId] || '').trim()) continue
      const field = schema.fields.find((item) => item.id === pick.fieldId)
      const raw = String(pick.value || '')
      const scopeTitleHint = options?.scopeTitle || scope?.title
      // เนื้อหายาว / ความสำคัญ ฯลฯ ต้องเก็บย่อหน้า — อย่ายุบเป็นบรรทัดเดียวบนฟอร์ม
      const pageLike =
        isPageLengthTopic(scopeTitleHint) ||
        isPageLengthTopic(field?.label) ||
        isLongContentField(field) ||
        isPageLengthField(field)
      // formatObjectivePicks จัดเลข 1.1/1.2 แล้ว — อย่า formatObjectiveText ซ้ำทีละช่อง (จะกลายเป็น 1.1 หมด)
      let value = scopeIsObjective || isObjectiveField(field)
        ? cleanAnswerText(raw, { preserveParagraphs: true }) || raw.trim()
        : cleanAnswerText(raw, { preserveParagraphs: pageLike })
      // หัวข้อบรรยาย — เหลือภาษาไทยอย่างเดียว ตัดคำแปลอังกฤษที่ AI ยัดมา
      const thaiOnlyScope =
        isThaiOnlyProseTopic(scopeTitleHint) ||
        isObjectiveLabel(scopeTitleHint) ||
        isThaiOnlyProseTopic(field?.label) ||
        (isLongContentField(field) && !isTitleLikeField(field) && !/เอกสารอ้างอิง|บรรณานุกรม|references?/i.test(field?.label || ''))
      if (thaiOnlyScope) value = stripEnglishFromThaiProse(value)
      // ชื่ออังกฤษ/ข้อความฟอร์ม — ตัดอักษรจีนออก ห้ามลงเอกสาร
      if (containsCjk(value)) value = stripCjk(value)
      // แกะซองอีกครั้งก่อนตัดทิ้ง — กันเนื้อหาดีถูก reject เพราะยังมี ชื่อช่อง:/ค่า:
      if (/ชื่อช่อง\s*[:：]/.test(value) || /(?:^|\n)\s*(?:\d+[.)]\s*)?ค่า\s*[:：]\s*/m.test(value)) {
        value = sanitizeFormContent(peelFieldEnvelope(value))
        if (thaiOnlyScope) value = stripEnglishFromThaiProse(value)
        if (containsCjk(value)) value = stripCjk(value)
      }
      if (!value || isFormQuestionText(value) || isIncompleteFormValue(value) || isChatFillerText(value)) continue
      if (containsCjk(value)) continue
      // ห้ามให้ซองระบบ/คำคุย AI / คำถามแชท / ปุ่มความยาวหน้า หลุดลงเอกสาร
      if (/ชื่อช่อง\s*[:：]/.test(value) || /(?:^|\n)\s*(?:\d+[.)]\s*)?ค่า\s*[:：]\s*/m.test(value)) continue
      if (parsePageLengthChoice(value) || /^(ครึ่งหน้า|1\s*หน้า|1-2\s*หน้า|1-3\s*หน้า)$/.test(value.trim())) continue
      if (/เลือกความยาว|ก่อนเขียน|แนบ choices|ขอกรอกส่วน/.test(value)) continue
      if (/ยืนยัน(?:ข้อมูล|ค่า)?(?:นี้)?(?:ไหม|หรือไม่)?/.test(value) && value.length < 200) continue
      if (/^(คุณต้องการ|ต้องการให้|โปรดเลือก|กรุณาเลือก|ช่วยเลือก)/.test(value.trim()) && value.length < 220) {
        continue
      }
      // เมนูตัวเลือกแชททั้งก้อน — ห้ามลงเอกสาร
      if (
        /เขียนเป็นข้อความ/.test(value) &&
        /สร้างแผนภาพ|สร้างรูป/.test(value) &&
        /วาด|อัปโหลดรูป/.test(value) &&
        value.length < 280
      ) {
        continue
      }
      if (/^(เขียนเป็นข้อความ|สร้างแผนภาพ|วาด\/?อัปโหลดรูป)$/i.test(value.trim())) continue
      if (!canWriteFormValue(value, field)) continue
      nextValues[pick.fieldId] = value
      wrote += 1
    }
    if (!wrote) {
      setFormNotice('มีคำตอบแล้วแต่ยังจับลงช่องไม่ได้ — ลองกดยืนยันค่านี้หรือเลือกจากปุ่มอีกครั้ง')
      return 0
    }
    formValuesRef.current = nextValues
    setFormValues(nextValues)
    scheduleAutoSave()
    setFormNotice(
      wrote === 1
        ? `ใส่ลงเอกสารแล้ว 1 ช่อง`
        : `ใส่ลงเอกสารแล้ว ${wrote} ช่อง`
    )
    const scopeTitle = options?.scopeTitle || scope?.title
    const scopeIds = options?.allowIds || scope?.fieldIds
    // ค่าลงแล้วค้างข้อเดิม — บอกเมื่อครบ ห้ามเลื่อนวงฟ้าเอง
    if (scopeTitle && scopeIds?.length) {
      notifyIfTopicComplete(scopeIds, nextValues, scopeTitle)
    }
    return wrote
  }

  /** คำตอบนี้เป็นเมนูถามความยาวหน้า — ต้องข้ามแล้วเขียนเนื้อหาเลย */
  const isPageLengthAskReply = (reply: string) => {
    const parsed = parseMessageChoices(stripFormMeta(reply))
    const plain = sanitizeFormContent(parsed.cleanedText)
    const choices = parsed.choices || []
    const pageChoices = choices.filter((c) => Boolean(parsePageLengthChoice(c)))
    if (pageChoices.length >= 2 && pageChoices.length === choices.length) return true
    if (
      /เลือกความยาว|ก่อนเขียน|ยาวกี่หน้า|กี่หน้า|ครึ่งหน้า|1-2\s*หน้า|1-3\s*หน้า/.test(plain) &&
      plain.length < 400
    ) {
      return true
    }
    return false
  }

  /** เมนูเลือกวิธีกรอก (ข้อความ/แผนภาพ/วาดรูป) — ห้ามยัดลงเอกสาร */
  const isDiagramMenuReply = (reply: string) => {
    const raw = String(reply || '')
    const parsed = parseMessageChoices(stripFormMeta(raw))
    const choices = (parsed.choices || []).map((item) => String(item || '').trim())
    const menuHits = choices.filter((item) =>
      /สร้างแผนภาพ|สร้างรูป(?:ภาพ)?|เขียนเป็นข้อความ|วาด\/?อัปโหลดรูป/i.test(item)
    )
    const plain = sanitizeFormContent(parsed.cleanedText)
    // มีเนื้อหาจริงยาวพอ — ไม่ใช่เมนู (เคยบล็อกขอบเขตทั้งก้อนจนช่องว่าง)
    if (plain.length >= 120 && menuHits.length < 2) return false
    if (plain.length >= 200) return false
    // เช็คก่อน sanitize — ไม่งั้นรายการเมนูถูกตัดแล้วตรวจไม่เจอ
    const rawHasMenu =
      /เขียนเป็นข้อความ/.test(raw) &&
      /สร้างแผนภาพ|สร้างรูป(?:ภาพ)?/.test(raw) &&
      /วาด(?:\/?อัปโหลดรูป|รูป)|อัปโหลดรูป/.test(raw) &&
      raw.replace(/\s+/g, ' ').trim().length < 500
    if (rawHasMenu && plain.length < 120) return true
    if (menuHits.length >= 2 && plain.length < 120) return true
    return (
      /เขียนเป็นข้อความ/.test(plain) &&
      /สร้างแผนภาพ|สร้างรูป/.test(plain) &&
      /วาด|อัปโหลดรูป/.test(plain) &&
      plain.length < 200
    )
  }

  /**
   * โอนข้อความจากแชทลงช่องกรอกของหัวข้อที่สโคปไว้
   *
   * ไม่ได้ระบุช่องมา = ลงช่องแรกของหัวข้อที่ยังว่าง ถ้าเต็มหมดแล้วลงช่องแรก
   * (ผู้ใช้เลือกช่องเองได้จากรายการช่องในปุ่ม)
   */
  const fillScopeFromText = (text: string, fieldId?: string) => {
    const scope = formScopeRef.current
    if (!scope) return
    const topic = resolveTopics().find((item) => item.title === scope.title)
    if (isDiagramMenuReply(text) || isPageLengthAskReply(text)) {
      setFormNotice('นี่เป็นเมนูในแชท ไม่ใช่คำตอบ — เลือกปุ่มแล้วรอเนื้อหาจริงก่อนใส่ลงเอกสาร')
      return
    }

    // ข้อความทั้งก้อนมีหลายบรรทัด "ชื่อช่อง: ค่า" — ใส่ลงเอกสารก่อน แม้ท้ายข้อความจะมีคำถาม
    if (!fieldId) {
      const scopeFields = (formSchemaRef.current?.fields || []).filter((field) =>
        scope.fieldIds.includes(field.id)
      )
      const picks = parseAnswerPicks(text, scopeFields)
      if (picks.length) {
        if (writePicksToForm(picks)) return
      }
    }

    const targetField = fieldId
      ? formSchemaRef.current?.fields.find((item) => item.id === fieldId)
      : topic?.fields.find((item) => isLongContentField(item) || isPageLengthField(item)) || topic?.fields[0]
    const value = cleanAnswerText(text, {
      preserveParagraphs:
        isPageLengthTopic(scope.title) ||
        isObjectiveLabel(scope.title) ||
        isLongContentField(targetField) ||
        isPageLengthField(targetField)
    })
    if (!value) {
      setFormNotice('ข้อความนี้ไม่มีเนื้อหาจะกรอก (เป็นจุดไข่ปลาหรือช่องว่าง) ลองพิมพ์ข้อมูลจริงมาได้เลย')
      return
    }
    if (isFormQuestionText(value) || isIncompleteFormValue(value)) {
      setFormNotice(
        'นี่ยังไม่ใช่คำตอบสมบูรณ์ (เช่น มีคำว่าโปรดระบุ) — เลือกจากปุ่มในแชทหรือพิมพ์คำตอบเต็ม ๆ ก่อนค่อยใส่ลงเอกสาร'
      )
      return
    }
    // ข้อความก้อนที่ยังเป็นคำคุย AI — ห้ามยัดลงฟอร์ม
    if (isChatFillerText(value) || looksLikeMultiFieldDump(value)) {
      if (looksLikeMultiFieldDump(value) && topic) {
        const recovered = parseAnswerPicks(value, topic.fields)
        if (recovered.length) {
          writePicksToForm(recovered, { overwrite: true })
          return
        }
      }
      setFormNotice('ข้อความนี้เป็นคำคุยในแชท ไม่ใช่ค่าที่จะลงเอกสาร — เลือกจากปุ่มค่าที่แยกช่องแล้ว')
      return
    }
    // คู่ไทย/อังกฤษ — ถ้า choice มีครบทั้งคู่ใส่ลงฟอร์มเลย ไม่เช่นนั้นให้ AI เสนอ choices คู่ภาษาใหม่
    if (!fieldId && topic && isLangPairTopic(topic.fields)) {
      const pairPicks = parseLangPairFromText(text, topic.fields)
      if (pairPicks.length >= 2) {
        writePicksToForm(pairPicks, { overwrite: true })
        return
      }
      setFormNotice('กำลังขอ choices ที่เป็นคู่ไทย+อังกฤษ...')
      void handleSendRef.current(text)
      return
    }
    const target = fieldId
      || scope.fieldIds.find((id) => !String(formValuesRef.current[id] || '').trim())
      || scope.fieldIds[0]
    if (!target) return
    const field = formSchemaRef.current?.fields.find((item) => item.id === target)
    // ตัวเลือกสั้นมากค่อยส่งไปขยาย — คำตอบที่ใช้เขียนได้แล้วต้องลงฟอร์มทันที
    if (!canWriteFormValue(value, field) && !isSubstantialFormValue(value, field, scope.title)) {
      setFormNotice(
        isPageLengthTopic(scope.title)
          ? 'หัวข้อนี้ต้องเขียนยาวเป็นหน้า ๆ — กำลังขยายให้เต็มก่อนใส่ลงเอกสาร'
          : 'ตัวเลือกนี้ยังสั้นไป จะขยายเป็นคำตอบเต็มของหัวข้อนี้ก่อนค่อยใส่ลงเอกสาร'
      )
      void handleSendRef.current(text)
      return
    }
    writePicksToForm([{ fieldId: target, value, label: field?.label }], { overwrite: true })
  }

  const startFormInterview = async (schema?: FormSchema | null, askFirst = false) => {
    // กัน onClick ส่ง MouseEvent เข้ามาเป็นอาร์กิวเมนต์แรก
    const active = (schema && Array.isArray((schema as FormSchema).fields) ? schema : null) || formSchema
    if (!active) return
    const topics = buildFormTopics(active.fields)
    if (!topics.length) {
      setFormNotice('เอกสารนี้ไม่มีช่องให้กรอก')
      return
    }

    // ลงชื่อ/วันที่ท้ายฟอร์ม — เติมเงียบ ๆ ไม่ต้องถามเป็นขั้นในแชท
    if (profile) {
      const auto = headerValuesFrom(active.fields, profile, formValuesRef.current)
      if (Object.keys(auto).length) {
        const next = { ...formValuesRef.current, ...auto }
        formValuesRef.current = next
        setFormValues(next)
      }
    }

    // ใช้กับทุกแบบฟอร์ม — ไม่โชว์รายการทุกส่วนในแชท เริ่มถามข้อแรกเลย
    if (askFirst) {
      // สวพ.01 FF ฯลฯ หัวข้อแรกอาจเป็นชื่อหน่วยงาน — เริ่มที่ชื่อโครงการก่อนถ้ามี
      // ไม่งั้นเลือกชื่อแล้วค่าไม่ลงเอกสารเพราะล็อกอยู่คนละข้อ
      const titleAt = topics.findIndex((item) => isProjectTitleTopic(item.fields))
      const startAt = titleAt >= 0 ? titleAt : 0
      const first = topics[startAt]
      askedTopicAtRef.current = {}
      lockTopic(first, startAt)
      await handleSendRef.current(askTextFor(first, active))
      return
    }
    // ไม่มี askFirst = แค่ล็อกข้อแรกให้วงฟ้าพร้อม รอผู้ใช้กดถามเอง
    const titleAt = topics.findIndex((item) => isProjectTitleTopic(item.fields))
    lockTopic(topics[titleAt >= 0 ? titleAt : 0], titleAt >= 0 ? titleAt : 0)
  }

  /**
   * ให้ AI เติมค่าให้ ยังไม่เขียนลงไฟล์จนกว่าผู้ใช้จะกดบันทึก
   *
   * backend ตอบค่ามาทีเดียวทั้งชุด แต่ถ้าใส่ลงฟอร์มพร้อมกันหมด ผู้ใช้จะเห็นแค่
   * ตัวหนังสือโผล่เต็มหน้าในพริบตา ไม่รู้ว่า AI เติมอะไรไปบ้างตรงไหน
   * จึงทยอยใส่ทีละช่องตามลำดับที่ช่องอยู่ในเอกสาร พร้อมรายงานว่าถึงช่องไหนแล้ว
   */
  const autofillForm = async (answers?: Record<string, string>) => {
    if (!formSchema) return
    setIsFormSaving(true)
    setFormNotice('')
    try {
      const result = await chatApi.autofillFormValues(
        formSchema.filename,
        activeSession?.id ?? null,
        answers ?? formValuesRef.current
      )
      const entries = Object.entries(result.values ?? {})
      const tableIds = new Set(formSchema.fields.filter(isTableField).map((field) => field.id))
      const direct = entries.filter(([id]) => !tableIds.has(id))
      const tableHits = Object.fromEntries(entries.filter(([id]) => tableIds.has(id)))

      if (direct.length) {
        // เรียงตามลำดับช่องในเอกสาร ไม่ใช่ลำดับที่ AI ตอบกลับมา
        // ไม่งั้นภาพจะกระโดดขึ้นลงมั่วจนตามไม่ทัน
        const order = new Map(formSchema.fields.map((field, index) => [field.id, index]))
        const labels = new Map(formSchema.fields.map((field) => [field.id, field.label]))
        direct.sort((a, b) => (order.get(a[0]) ?? 1e9) - (order.get(b[0]) ?? 1e9))

        // ฟอร์มใหญ่สุดมีสามร้อยกว่าช่อง ถ้าหน่วงช่องละ 100ms จะรอครึ่งนาที
        // จึงคุมให้ทั้งชุดจบในราวห้าวินาที แต่ไม่เร็วจนมองไม่ทัน
        const step = Math.max(25, Math.min(180, Math.round(5000 / direct.length)))

        for (let i = 0; i < direct.length; i++) {
          const [fieldId, value] = direct[i]
          setAutofillProgress({
            total: direct.length,
            done: i,
            fieldId,
            label: labels.get(fieldId) || fieldId
          })
          setFormValues((prev) => ({ ...prev, [fieldId]: value }))
          await new Promise((done) => setTimeout(done, step))
        }
        setAutofillProgress({ total: direct.length, done: direct.length, fieldId: null, label: '' })
      }

      const drafts = groupTableFields(formSchema.fields)
        .map((group) => draftFromValues(group, tableHits))
        .filter((draft): draft is NonNullable<typeof draft> => Boolean(draft))
      if (drafts.length) {
        const blocks = drafts.map((draft) => {
          const cell = (value: string) => value.replace(/\|/g, '/')
          const header = draft.columns.length ? `| ${draft.columns.map(cell).join(' | ')} |` : ''
          const rule = draft.columns.length ? `| ${draft.columns.map(() => '---').join(' | ')} |` : ''
          const body = draft.rows.map((row) => `| ${row.map(cell).join(' | ')} |`).join('\n')
          return [
            `ตาราง **${draft.title}** — ตรวจแล้วกดใส่ลงเอกสาร`,
            header, rule, body,
            '',
            '```formtable',
            JSON.stringify({
              title: draft.title,
              columns: draft.columns,
              rows: draft.rows,
              values: draft.values
            }),
            '```',
            '',
            '```choices',
            JSON.stringify(['ใส่ตารางนี้ลงเอกสาร']),
            '```'
          ].filter((line) => line !== '').join('\n')
        })
        setMessages((prev) => [...prev, { sender: 'bot', text: blocks.join('\n\n') }])
      }

      const tableNote = drafts.length
        ? ` มีตาราง ${drafts.length} ชุดรอตรวจในแชทก่อนใส่ลงเอกสาร`
        : ''
      setFormNotice((result.message || '') + tableNote)
    } catch (error) {
      setFormNotice(chatApi.getErrorMessage(error, 'ให้ AI กรอกให้ไม่สำเร็จ'))
      setAutofillProgress(null)
    } finally {
      setIsFormSaving(false)
      // ค้างแถบ "เสร็จแล้ว" ไว้แป๊บหนึ่ง ผู้ใช้จะได้เห็นว่ากรอกครบกี่ช่อง
      window.setTimeout(() => setAutofillProgress(null), 1600)
    }
  }

  // ---- Chat ----

  /**
   * โอนบรรทัด "ชื่อช่อง: ค่า" จากคำตอบ AI ลงฟอร์มให้เลย
   * ช่องที่ผู้ใช้กรอกแล้วไม่ทับ — แล้วถ้าหัวข้อปัจจุบันเต็มก็เดินไปข้อถัดไป
   */
  /**
   * ใส่ตารางที่ตรวจในแชทแล้วลงเอกสาร — ยังไม่เขียนลงไฟล์จนกว่าจะกดบันทึก
   */
  const applyFormTable = (values: Record<string, string>, title?: string, advance = false) => {
    if (!formSchema) return 0
    // รับเฉพาะช่องของหัวข้อตารางที่เปิดอยู่ กันค่าปีหนึ่งไปลงปีอื่นหรือตารางอื่น
    const scope = formScopeRef.current
    const topic = resolveTopics().find((item) => item.title === scope?.title)
    const allowed = new Set(
      scope?.fieldIds?.length
        ? scope.fieldIds
        : topic?.fields.filter(isTableField).map((field) => field.id)
          || formSchema.fields.filter(isTableField).map((field) => field.id)
    )
    const incoming: Record<string, string> = {}
    for (const [id, raw] of Object.entries(values)) {
      const value = String(raw || '').trim()
      if (!value || !allowed.has(id)) continue
      incoming[id] = value
    }
    const count = Object.keys(incoming).length
    if (!count) {
      setFormNotice('ตารางนี้ยังไม่มีค่าที่จะใส่ลงเอกสาร หรือ id ช่องไม่ตรงกับหัวข้อนี้')
      return 0
    }
    const nextValues = { ...formValuesRef.current, ...incoming }
    formValuesRef.current = nextValues
    setFormValues(nextValues)
    scheduleAutoSave()
    setFormNotice(`ใส่ตาราง${title ? ` "${title}"` : ''} ลงเอกสารแล้ว ${count} ช่อง`)
    // ใส่แล้วให้ผู้ใช้กดไปข้อถัดไปเอง — กันข้ามข้อตอนตารางหลายชุดติดกัน
    if (advance && scope?.title) {
      window.setTimeout(() => nextFormTopic(scope.title), 0)
    }
    return count
  }

  /** จับฉบับร่างเข้าตารางย่อยที่ตรงชื่อ — กันค่าของตารางหนึ่งไปลงอีกตาราง */
  const fieldsForTableDraft = (draft: { title: string }, pool: FormField[]) => {
    const groups = groupTableFields(pool)
    if (groups.length <= 1) return pool
    const needle = String(draft.title || '').replace(/^ตาราง:\s*/i, '').trim().toLowerCase()
    const hit = groups.find((group) => {
      const title = group.title.replace(/^ตาราง:\s*/i, '').trim().toLowerCase()
      return Boolean(needle && title && (title.includes(needle) || needle.includes(title)))
    })
    return hit?.fields || pool
  }

  /** กด "ใส่ตารางนี้ลงเอกสาร" — เขียนค่าจาก formtable ล่าสุดลงช่องจริง */
  const applyTableReply = (reply: string) => {
    const schema = formSchemaRef.current || formSchema
    const scope = formScopeRef.current
    if (!schema || !scope) return 0
    const topic = resolveTopics().find((item) => item.title === scope.title)
    const pool = topic?.fields?.length
      ? topic.fields
      : schema.fields.filter((field) => scope.fieldIds.includes(field.id))
    if (!isTableTopic(pool)) return 0
    const { drafts } = parseFormTables(reply, true)
    let wrote = 0
    for (const draft of drafts) {
      if (!draftHasData(draft)) continue
      const bound = bindDraftToFields(draft, fieldsForTableDraft(draft, pool))
      if (Object.keys(bound).length < 1) continue
      wrote += applyFormTable(bound, draft.title, false)
    }
    if (wrote) {
      setFormNotice(`ใส่ตารางลงเอกสารแล้ว ${wrote} ช่อง — กดไปข้อถัดไปเมื่อพร้อม`)
    }
    return wrote
  }

  /**
   * ตารางจากคำตอบ AI — โชว์ในแชทให้ตรวจก่อน ห้ามยัดลงเอกสารเอง
   * ถ้า AI ไม่แนบ formtable จะแทรกโครงว่างให้เห็นตารางก่อน แล้วค่อยให้ใส่ข้อมูล
   */
  const ensureTableVisible = (reply: string) => {
    const schema = formSchemaRef.current || formSchema
    const scope = formScopeRef.current
    if (!schema || !scope) return 0
    const topic = resolveTopics().find((item) => item.title === scope.title)
    const pool = topic?.fields?.length
      ? topic.fields
      : schema.fields.filter((field) => scope.fieldIds.includes(field.id))
    if (!isTableTopic(pool)) return 0
    const { drafts } = parseFormTables(reply, true)
    const withData = drafts.filter(draftHasData)
    if (withData.length) {
      setFormNotice(
        withData.length > 1
          ? `มีตารางในแชท ${withData.length} ชุด — ตรวจทีละชุดแล้วกดใส่ลงเอกสาร`
          : 'มีตารางในแชทแล้ว — ตรวจแล้วกด "ใส่ลงเอกสาร" ก่อนไปข้อถัดไป'
      )
      return withData.length
    }
    if (drafts.length) {
      setFormNotice(
        drafts.length > 1
          ? `โครงตาราง ${drafts.length} ชุดพร้อมแล้ว — เลือก "ใส่ข้อมูลลงตาราง"`
          : 'โครงตารางพร้อมแล้ว — เลือก "ใส่ข้อมูลลงตาราง" เพื่อกรอกค่าจริง'
      )
      return drafts.length
    }
    // ไม่มี formtable เลย — แทรกโครงว่างทีละตารางย่อย (ไม่ยัดรวมเป็นก้อนเดียว)
    const groups = groupTableFields(pool)
    const skeletons = (groups.length ? groups : [{ title: topic?.title || scope.title, fields: pool }])
      .map((group) => skeletonDraftFromFields(group.fields, group.title))
      .filter((item): item is NonNullable<typeof item> => Boolean(item))
    if (!skeletons.length) {
      setFormNotice('หัวข้อนี้เป็นตาราง แต่ยังสร้างโครงไม่สำเร็จ — ลองกดถามหัวข้อนี้อีกครั้ง')
      return 0
    }
    const blocks = skeletons.map((skeleton) =>
      [
        `ตาราง **${skeleton.title}** — โครงว่างให้เห็นก่อน แล้วค่อยใส่ข้อมูล`,
        '',
        '```formtable',
        JSON.stringify(skeleton),
        '```'
      ].join('\n')
    )
    const block = [
      ...blocks,
      '',
      '```choices',
      JSON.stringify(['ใส่ข้อมูลลงตาราง', 'ปรับโครงตาราง', 'ไปข้อถัดไป']),
      '```'
    ].join('\n\n')
    setMessages((prev) => [...prev, { sender: 'bot', text: block }])
    setFormNotice(
      skeletons.length > 1
        ? `สร้างโครงตาราง ${skeletons.length} ชุดให้แล้ว — กรอกทีละตาราง`
        : 'สร้างโครงตารางให้แล้ว — กด "ใส่ข้อมูลลงตาราง" เมื่อพร้อม'
    )
    return skeletons.length
  }

  /** ปุ่มเมนูเดินต่อ/ยืนยัน — ไม่ใช่ค่าเนื้อหาที่จะลงฟอร์ม */
  const isNavChoice = (choice: string) => {
    const text = String(choice || '').trim()
    if (!text) return true
    if (/^(ไปข้อถัดไป|ข้อถัดไป|ปรับใหม่|ปรับใหม่อีกแบบ|สร้างแผนภาพ|เขียนเป็นข้อความ|วาด\/?อัปโหลดรูป)$/i.test(text)) {
      return true
    }
    // "ยืนยันค่านี้" / "ยืนยันวัตถุประสงค์นี้" / "ยืนยันตามนี้"
    if (/^ยืนยัน/.test(text)) return true
    return false
  }

  /** คำตอบบอทยังเป็นชุดตัวเลือกให้กด — ห้ามยัดลงฟอร์มเอง */
  const replyWaitsForUserPick = (reply: string, topic?: { title: string; fields: FormField[] } | null) => {
    if (!reply) return false
    if (isPageLengthAskReply(reply) || isDiagramMenuReply(reply)) return true
    const parsed = parseMessageChoices(stripFormMeta(reply))
    const rawChoices = (parsed.choices || []).map((item) => String(item || '').trim()).filter(Boolean)
    const answerChoices = rawChoices.filter((choice) => !isNavChoice(choice))
    if (topic && isLangPairTopic(topic.fields)) {
      // คู่ภาษา: มีตั้งแต่ 2 แนวทางให้เลือก = รอผู้ใช้กดเท่านั้น ห้ามใส่เอง
      const usable = resolveLangPairChoices(reply, rawChoices, topic.fields).filter(
        (choice) => !containsCjk(choice)
      )
      if (usable.length >= 2) return true
      if (answerChoices.length >= 2) return true
      // แม้ choices พัง ถ้าเนื้อความมีหลายคู่ไทย||อังกฤษ ก็ยังถือว่ารอเลือก
      const bodyPairs = (parsed.cleanedText || '')
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => /\|\|/.test(line) || /\(.*[A-Za-z]{4,}.*\)/.test(line))
      if (bodyPairs.length >= 2) return true
      // หัวข้อคู่ภาษา — ไม่ยัดจากคำตอบบอทอัตโนมัติเด็ดขาด (ใส่ได้แค่ตอนผู้ใช้กด choice)
      return true
    }
    if (answerChoices.length >= 2) {
      // ก้อนวัตถุประสงค์ทั้งชุดใน choices = ไม่ใช่ตัวเลือกจริง — ลงจากเนื้อความได้เลย
      const objectiveDump = answerChoices.every(
        (c) => (/1\.1\s+/.test(c) && /1\.2\s+/.test(c)) || (/^1\.\d+\s+เพื่อ/.test(c) && c.length > 60)
      )
      if (objectiveDump && topic && isObjectiveLabel(topic.title)) return false
      return true
    }
    return false
  }

  /**
   * ใส่ค่าจากข้อความบอทลงเอกสารเมื่อผู้ใช้กดยืนยัน / หลัง AI ตอบ
   */
  const commitReplyToForm = (reply: string, options?: { overwrite?: boolean }) => {
    const schema = formSchemaRef.current || formSchema
    if (!schema) return 0
    // เมนูแชท — ห้ามลงเอกสารก่อนแยกช่องใด ๆ
    if (isPageLengthAskReply(reply) || isDiagramMenuReply(reply)) return 0
    const topics = resolveTopics()
    const scope = formScopeRef.current
    const topic = scope ? topics.find((item) => item.title === scope.title) : undefined

    if (topic && isTableTopic(topic.fields)) {
      return applyTableReply(reply)
    }

    if (!scope && !topic) return 0
    const scopedFields = topic?.fields?.length
      ? topic.fields
      : schema.fields.filter((field) => scope!.fieldIds.includes(field.id))
    const scopeTitle = scope?.title || topic?.title || ''

    // คู่ภาษา / ชื่อโครงการ — ใส่ได้เฉพาะคำตอบเดี่ยวที่ผู้ใช้เลือกแล้ว
    // ถ้ายังเป็นชุด 3 แนวทาง ห้ามดึงข้อแรกยัดลงฟอร์ม
    if (topic && isLangPairTopic(topic.fields)) {
      if (replyWaitsForUserPick(reply, topic)) return 0
      const extracted = extractScopedValuesFromReply(reply, scopedFields)
      if (extracted.length) {
        return writePicksToForm(extracted, {
          overwrite: options?.overwrite ?? true,
          scopeTitle,
          allowIds: scopedFields.map((field) => field.id)
        })
      }
    }

    const scopedPicks = parseAnswerPicks(reply, scopedFields)
    if (scopedPicks.length) {
      return writePicksToForm(scopedPicks, {
        overwrite: options?.overwrite ?? true,
        scopeTitle,
        allowIds: scopedFields.map((field) => field.id)
      })
    }

    // มีป้ายหลายช่องรวมก้อนเดียว — พยายามแยก
    const prose = sanitizeFormContent(parseMessageChoices(stripFormMeta(reply)).cleanedText)
    if (looksLikeMultiFieldDump(prose)) {
      const recovered = parseAnswerPicks(prose, scopedFields)
      if (recovered.length) {
        return writePicksToForm(recovered, {
          overwrite: true,
          scopeTitle,
          allowIds: scopedFields.map((field) => field.id)
        })
      }
    }

    // เนื้อหายาว / ความสำคัญ / วัตถุประสงค์ — ไม่มีป้ายช่องก็ต้องลงช่องหลัก
    // แต่ห้ามยัดคำถาม/ข้อความคุยแชทลงเอกสาร
    const primary =
      scopedFields.find((field) => isLongContentField(field) || isPageLengthField(field)) ||
      scopedFields.find((field) => !isContinuationField(field)) ||
      scopedFields[0]
    if (primary && (isLongContentField(primary) || isPageLengthField(primary) || isObjectiveLabel(scopeTitle) || isPageLengthTopic(scopeTitle) || isThaiOnlyProseTopic(scopeTitle))) {
      const pageLike =
        isPageLengthTopic(scopeTitle) ||
        isLongContentField(primary) ||
        isPageLengthField(primary) ||
        isObjectiveLabel(scopeTitle)
      let value = isObjectiveLabel(scopeTitle) || isObjectiveField(primary)
        ? formatObjectiveText(prose) || cleanAnswerText(prose)
        : cleanAnswerText(prose, { preserveParagraphs: pageLike })
      // ตัดบรรทัดถามที่ยังหลุดมาอีกชั้น
      value = String(value || '')
        .split('\n')
        .filter((line) => {
          const t = line.replace(/\s+/g, ' ').trim()
          if (!t) return true
          if (/[?？]/.test(t) && t.length < 220) return false
          if (/(ไหม|หรือไม่|อะไร|อย่างไร)(คะ|ครับ|ค่ะ)?\s*$/.test(t) && t.length < 220) return false
          if (/^(คุณ|ท่าน|ช่วย|กรุณา|โปรด|ต้องการ(?:ให้|ยืนยัน))/.test(t) && t.length < 200) return false
          if (/ยืนยัน(?:ข้อมูล|ค่า)?(?:นี้)?(?:ไหม|หรือไม่)?/.test(t) && t.length < 160) return false
          return true
        })
        .join('\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim()
      // ตัดชุดวัตถุประสงค์ซ้ำในข้อความเดียวกัน (1.1–1.n โผล่สองรอบ)
      if (isObjectiveLabel(scopeTitle) || isObjectiveField(primary)) {
        value = dedupeObjectiveBlocks(value)
      }
      if (
        value &&
        value.length >= 40 &&
        !isFormQuestionText(value) &&
        !isIncompleteFormValue(value) &&
        !isChatFillerText(value) &&
        canWriteFormValue(value, primary)
      ) {
        // กระจายทีละข้อ/ย่อหน้าไปช่องต่อท้าย — กันช่องว่างโชว์วงฟ้า
        const lines = value
          .split(/\n+/)
          .map((line) => line.trim())
          .filter(Boolean)
        const shouldSplit =
          lines.length >= 2 &&
          scopedFields.length >= 2 &&
          (isObjectiveLabel(scopeTitle) || isPageLengthTopic(scopeTitle) || isThaiOnlyProseTopic(scopeTitle))
        const picks = shouldSplit
          ? scopedFields.slice(0, Math.min(scopedFields.length, lines.length)).map((field, i) => ({
              fieldId: field.id,
              value: lines[i],
              label: field.label
            }))
          : [{ fieldId: primary.id, value, label: primary.label }]
        if (picks.length >= 2 && lines.length > picks.length) {
          const last = picks[picks.length - 1]
          last.value = [last.value, ...lines.slice(picks.length)].join('\n')
        }
        return writePicksToForm(picks, {
          overwrite: options?.overwrite ?? true,
          scopeTitle,
          allowIds: scopedFields.map((field) => field.id)
        })
      }
    }

    return 0
  }

  /** ตัดบล็อควัตถุประสงค์ที่ซ้ำในข้อความเดียว (1.1…1.n โผล่สองรอบ) */
  function dedupeObjectiveBlocks(text: string): string {
    const lines = String(text || '')
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean)
    if (lines.length < 4) return text
    const numbered = lines.filter((line) => /^1\.\d+\s+/.test(line))
    if (numbered.length < 4) return text
    // ถ้ามี 1.1 สองครั้ง — เก็บชุดแรกถึงก่อน 1.1 รอบสอง
    const firstIdx = lines.findIndex((line) => /^1\.1\s+/.test(line))
    if (firstIdx < 0) return text
    const secondIdx = lines.findIndex((line, i) => i > firstIdx && /^1\.1\s+/.test(line))
    if (secondIdx < 0) return text
    return lines.slice(firstIdx, secondIdx).join('\n')
  }

  /**
   * หลัง AI ตอบ — ใส่เฉพาะค่าที่แยกช่องได้ชัด (ชื่อช่อง: ค่า) ลงเอกสารทันที
   * ตัดคำคุย/ซองระบบออกแล้ว ห้ามยัดข้อความคุยทั้งก้อนลงช่อง
   */
  const applyReplyToForm = (reply: string) => {
    const schema = formSchemaRef.current || formSchema
    if (!schema) return
    const scope = formScopeRef.current
    const topic = scope
      ? resolveTopics().find((item) => item.title === scope.title)
      : undefined

    if (topic && isTableTopic(topic.fields)) {
      ensureTableVisible(reply)
      return
    }
    // ยังมีตัวให้เลือก / คู่ภาษา — ห้ามใส่ลงฟอร์มก่อนผู้ใช้กด
    if (replyWaitsForUserPick(reply, topic)) return
    const parsed = parseMessageChoices(stripFormMeta(reply))
    const plain = sanitizeFormContent(parsed.cleanedText)
    // คำถามสั้น ๆ อย่างเดียว — ไม่ลงฟอร์ม / แต่เนื้อหายาวให้ลง
    if (isFormQuestionText(plain) && plain.length < 360) return
    const wrote = commitReplyToForm(reply, { overwrite: true })
    if (wrote) {
      setFormNotice(`ใส่ลงเอกสารแล้ว ${wrote} ช่อง`)
    }
  }

  const handleSend = async (e?: FormEvent | string) => {
    if (e && typeof e !== 'string') {
      e.preventDefault()
    }
    const text = typeof e === 'string' ? e.trim() : inputValue.trim()
    if (!text || !activeSession) return
    // กำลังรอ AI อยู่ — ห้ามยิงซ้อน (เคยทำให้ตอบวนมั่วหลายสิบรอบ)
    // อนุญาตเมนูเดินต่อ/ปรับใหม่ระหว่างรอ เพื่อไม่ให้ flow ขาด
    if (
      chatInflightRef.current &&
      !/^(ไปข้อถัดไป|ข้อถัดไป|ยืนยันค่านี้|ปรับใหม่)/i.test(text)
    ) {
      setFormNotice('กำลังรอคำตอบก่อน เดี๋ยวค่อยกดต่อได้')
      return
    }

    // ปุ่มหลังอัปโหลดแบบฟอร์ม — เริ่มถามกรอกทีละหัวข้อเลย
    if (/^เริ่มกรอกแบบฟอร์มนี้$/.test(text)) {
      if (typeof e !== 'string') setInputValue('')
      if (!formSchema) {
        setFormNotice('กำลังโหลดช่องกรอก ลองกดอีกครั้งในซักครู่')
        return
      }
      await startFormInterview(formSchema, true)
      return
    }

    if (/^(ดึงข้อมูลจากทะเบียนนักวิจัย|รู้รวมจากทะเบียนนักวิจัย)$/.test(text)) {
      if (typeof e !== 'string') setInputValue('')
      setMessages((prev) => [...prev, { sender: 'user', text }])
      setFormNotice('กด “1 รู้รวม” ที่แผงขวา เพื่อค้นและเพิ่มนักวิจัย (สูงสุด 3 คน)')
      return
    }

    // ผู้ใช้กดปุ่มเลือกคนจากทะเบียน ("ใช้ข้อมูลของ ...") — ต้องเอาไปเติมหัวหนังสือ
    // ไม่ใช่ส่งเข้า AI เป็นข้อความธรรมดา เดิมกดแล้วเงียบ ไม่มีอะไรเกิดขึ้น
    // ชื่อที่ค้นแล้วเจอหลายคน (เช่น "พิพัฒน์" เจอสองคน) จึงเติมข้อมูลไม่ได้เลยสักครั้ง
    const chosen = text.match(/^ใช้ข้อมูลของ\s+(.+)$/)
    if (chosen) {
      setMessages((prev) => [...prev, { sender: 'user', text }])
      if (typeof e !== 'string') setInputValue('')
      await fillHeaderFromDirectory(chosen[1].trim())
      return
    }

    // ไปข้ออื่นได้เฉพาะคำสั่งชัด ๆ — ห้ามจับเลขเปล่า ("2") เพราะคำตอบจริงมักเป็นตัวเลข
    // (ระยะเวลา 2 ปี, งบ 3 แสน) แล้วระบบเอาไปข้ามข้อกลางคัน
    const topicsNow = resolveTopics()
    if (topicsNow.length) {
      const jump = text.match(/^ข้อ\s*(\d{1,2})\.?$/)
      const forward = /^(ต่อ|ต่อไป|ถัดไป|ข้อถัดไป|ไปข้อถัดไป|next)$/i.test(text)
      // รับทุกแบบที่ AI ใส่มา: ยืนยันค่านี้ / ยืนยันตามนี้ / ยืนยันแล้ว
      const confirmStay = /^ยืนยัน/.test(text)
      // รับทั้ง "ปรับใหม่อีกแบบ" / "ปรับใหม่เล็กน้อย" / "ปรับใหม่" จาก AI
      const reviseAgain = /^ปรับใหม่/.test(text) || /^ปรับตารางใหม่/.test(text)
      const putTable = /^ใส่ตารางนี้ลงเอกสาร/.test(text)
      const target = jump ? topicsNow[Number(jump[1]) - 1] : null
      if (putTable) {
        setMessages((prev) => [...prev, { sender: 'user', text }])
        if (typeof e !== 'string') setInputValue('')
        const last = [...messages].reverse().find((item) => item.sender === 'bot')
        if (last) {
          const wrote = applyTableReply(last.text)
          if (!wrote) setFormNotice('ตารางนี้ยังจับ id ช่องไม่ตรง หรือยังไม่มีค่าให้ใส่')
        } else {
          setFormNotice('ยังไม่มีตารางในแชทให้ใส่ลงเอกสาร')
        }
        return
      }
      if (confirmStay) {
        // ยืนยัน = ใช้ค่าที่ผู้ใช้เลือกไว้แล้วในฟอร์ม / หรือรับเนื้อหาในข้อความบอท
        setMessages((prev) => [...prev, { sender: 'user', text }])
        if (typeof e !== 'string') setInputValue('')
        const scope = formScopeRef.current
        const topic = scope ? topicsNow.find((item) => item.title === scope.title) : undefined
        // ข้ามข้อความเตือนที่ไม่มี choices — หาบอทที่มีเนื้อหา/ตัวเลือกล่าสุด
        const last = [...messages].reverse().find((item) => {
          if (item.sender !== 'bot') return false
          if (/ยังไม่ได้เลือก|ยังจับค่าจากคำตอบก่อนหน้าไม่ได้/.test(item.text)) return false
          return true
        })
        let wrote = 0
        if (last && topic) {
          const requiredNow = topicCompletionFieldIds(topic.fields)
          const filledNow = requiredNow.filter((id) => String(formValuesRef.current[id] || '').trim())
          if (filledNow.length >= requiredNow.length && requiredNow.length) {
            wrote = filledNow.length
          } else if (isLangPairTopic(topic.fields) && replyWaitsForUserPick(last.text, topic) && !filledNow.length) {
            // คู่ภาษาที่ยังมีหลายแนวทาง — ต้องกดปุ่มค่าก่อน ห้ามยืนยันเปล่า
            // ไม่สร้างข้อความบอทใหม่ (เคยทำให้เมนูตัวเลือกหาย)
            setFormNotice('ยังไม่ได้เลือกตัวเลือก — กดปุ่มค่าด้านบนก่อน แล้วค่อยยืนยัน')
            return
          } else if (isLangPairTopic(topic.fields)) {
            const thaiField = topic.fields.find(
              (field) => /ไทย|thai/i.test(field.label || '') && !/อังกฤษ|english/i.test(field.label || '')
            )
            const blob = thaiField ? String(formValuesRef.current[thaiField.id] || '') : ''
            const inline = splitInlineThaiEnglish(blob)
            let picks = inline
              ? extractScopedValuesFromReply(`${inline.thai} (${inline.english})`, topic.fields)
              : []
            if (picks.length < 2) {
              picks = extractScopedValuesFromReply(last.text, topic.fields)
            }
            if (picks.length) wrote = writePicksToForm(picks, { overwrite: true, scopeTitle: topic.title })
          } else {
            // เนื้อหาในบอท (วัตถุประสงค์/ย่อหน้า) + ปุ่มยืนยัน* = ใส่ลงฟอร์มได้เลย
            wrote = commitReplyToForm(last.text, { overwrite: true })
          }
        } else if (last) {
          wrote = commitReplyToForm(last.text, { overwrite: true })
        }
        const required = topic ? topicCompletionFieldIds(topic.fields) : (scope?.fieldIds || [])
        const filledIds = required.filter((id) => String(formValuesRef.current[id] || '').trim())
        const ready = Boolean(required.length && filledIds.length >= required.length)

        // คู่ภาษา: มีไทยแล้วแต่อังกฤษยังว่าง — ขออังกฤษรอบเดียว แล้วไปต่อเอง
        if (topic && isLangPairTopic(topic.fields) && filledIds.length >= 1 && !ready) {
          const thaiField = topic.fields.find(
            (field) => /ไทย|thai/i.test(field.label || '') && !/อังกฤษ|english/i.test(field.label || '')
          )
          const engField = topic.fields.find((field) => /อังกฤษ|english/i.test(field.label || ''))
          const thaiVal = thaiField ? String(formValuesRef.current[thaiField.id] || '').trim() : ''
          if (thaiVal && engField) {
            const pair = isProjectTitleTopic(topic.fields)
              ? projectTitlePairLabels(topic.fields)
              : null
            const thaiLabel = pair?.thai || thaiField?.label || 'ภาษาไทย'
            const engLabel = pair?.english || engField.label || 'ภาษาอังกฤษ'
            pendingPairAdvanceRef.current = topic.title
            setFormNotice('ใส่ชื่อไทยแล้ว — กำลังเติมภาษาอังกฤษให้ครบคู่')
            void handleSendRef.current(
              `ผู้ใช้ยืนยันค่าภาษาไทยของหัวข้อ "${topic.title}" แล้ว: "${thaiVal}". ` +
                `ตอบสองบรรทัดเท่านั้น ห้ามถามยืนยันซ้ำ:\n` +
                `${thaiLabel}: ${thaiVal}\n` +
                `${engLabel}: <แปลเป็นภาษาอังกฤษให้ถูกต้อง สั้น กระชับ>\n` +
                `ท้ายคำตอบแนบ choices ["ไปข้อถัดไป","ปรับใหม่อีกแบบ"] เท่านั้น`
            )
            return
          }
        }

        if (ready || wrote > 0) {
          pendingPairAdvanceRef.current = null
          setFormNotice('ยืนยันแล้ว — ไปข้อถัดไปเลย')
          nextFormTopic()
          return
        }

        // ดึงค่าไม่ได้ — ถามชุดตัวเลือกใหม่ ไม่วนเมนูค้าง
        if (topic) {
          delete askedTopicAtRef.current[topic.title]
          setMessages((prev) => [
            ...prev,
            {
              sender: 'bot',
              text: 'ยังจับค่าจากคำตอบก่อนหน้าไม่ได้ครับ — กำลังเสนอตัวเลือกใหม่ให้เลือก'
            }
          ])
          setFormNotice('กำลังขอตัวเลือกใหม่ให้เลือก')
          void handleSendRef.current(askTextFor(topic, formSchemaRef.current))
          return
        }
        setFormNotice('ยังใส่ลงเอกสารไม่ได้ — ลองปรับใหม่อีกแบบ')
        return
      }
      // แผนภาพ / วาดรูป / อัปโหลด — ไม่ส่งเข้า AI ให้มั่ว
      const wantDiagram = /^(สร้างแผนภาพ|สร้างรูปภาพ|สร้างรูป)(ขอบเขต)?$/i.test(text)
      const wantDraw = /^(วาด|วาดรูป|อัปโหลดรูป|วาด\/อัปโหลดรูป)(\/อัปโหลดรูป)?$/i.test(text)
      const wantTextScope = /^เขียนเป็นข้อความ$/i.test(text)
      if ((wantDiagram || wantDraw || wantTextScope) && formScopeRef.current) {
        setMessages((prev) => [...prev, { sender: 'user', text }])
        if (typeof e !== 'string') setInputValue('')
        const topic = topicsNow.find((item) => item.title === formScopeRef.current?.title)
        const fieldId = firstScopeFieldId()
        if ((wantDiagram || wantDraw) && fieldId) {
          // เปิดแผง research ตามหัวข้อ — เสนอแผนภาพ/รูปจริง/กราฟ ทุกศาสตร์
          setImagePad({
            fieldId,
            title: topic?.title || 'สร้างรูปในเอกสาร',
            initialTab: 'research'
          })
          setMessages((prev) => [
            ...prev,
            {
              sender: 'bot',
              text:
                'เปิดแผงสร้างภาพแล้วครับ — ระบบจะ research ตามหัวข้องานวิจัย ' +
                'แล้วเสนอแผนภาพ · รูปจริง · กราฟ ให้เลือก\n\n' +
                '```choices\n["เขียนเป็นข้อความ","ไปข้อถัดไป","ปรับใหม่อีกแบบ"]\n```'
            }
          ])
          setFormNotice('กำลังเสนอภาพตามหัวข้อในแผงที่เปิดอยู่')
          return
        }
        if (wantTextScope && topic) {
          // ขอข้อความเต็มในเนื้อความ — ลงเอกสารได้เลย ไม่ยัด 3 แบบสั้นใน choices จนช่องว่าง
          void handleSendRef.current(
            `ขอกรอกส่วน "${topic.title}"` +
              (projectTitleValue() ? ` (ต่อจากชื่อโครงการ "${projectTitleValue()}")` : '') +
              ' — เขียนเนื้อหาภาษาไทยพร้อมใช้ลงเอกสารเลย (หลายย่อหน้าตามมาตรฐานหัวข้อ) ' +
              'ท้ายคำตอบแนบ choices ["ยืนยันค่านี้","ปรับใหม่อีกแบบ","ไปข้อถัดไป"] เท่านั้น ' +
              'ห้ามเสนอ 3 แบบสั้นใน choices ห้ามแปลอังกฤษ ห้ามถามเรื่องรูป'
          )
          return
        }
      }
      if (reviseAgain && formScopeRef.current) {
        // ให้ AI เสนอ choices ใหม่ของหัวข้อปัจจุบัน ไม่ข้ามข้อ
        setMessages((prev) => [...prev, { sender: 'user', text }])
        if (typeof e !== 'string') setInputValue('')
        const topic = topicsNow.find((item) => item.title === formScopeRef.current?.title)
        if (topic) {
          // คู่ภาษา: เคลียร์ช่องก่อนขอชุดใหม่ — กันค่าเก่าที่ยังไม่ใช่ข้อที่เลือกค้างในฟอร์ม
          if (isLangPairTopic(topic.fields)) {
            const cleared = { ...formValuesRef.current }
            for (const field of topic.fields) cleared[field.id] = ''
            formValuesRef.current = cleared
            setFormValues(cleared)
          }
          delete askedTopicAtRef.current[topic.title]
          chatInflightRef.current = false
          setIsLoading(false)
          void handleSendRef.current(askTextFor(topic, formSchemaRef.current))
          return
        }
      }
      if (target || forward) {
        setMessages((prev) => [...prev, { sender: 'user', text }])
        if (typeof e !== 'string') setInputValue('')
        if (target) {
          scopeFormTopic(target.title, true, true)
        } else {
          nextFormTopic()
        }
        return
      }
    }

    // ผู้ใช้กดปุ่มหัวข้อในแชท ("ขอกรอกส่วน ...") — ล็อกวงฟ้า + ขยายเป็นข้อความถาม
    // ให้ฟอร์มกับแชทชี้หัวข้อเดียวกันก่อนยิง AI
    let displayText = text
    let outbound = text
    // ปุ่มสั้น "ขอกรอกส่วน ..." — ขยายเป็นคำสั่งถามเต็ม แล้วส่ง AI
    const picked = text.match(/^ขอกรอกส่วน\s*"([^"]+)"\s*$/)
    if (picked) {
      const title = picked[1]
      const topic = topicsNow.find((item) => item.title === title)
      if (topic) {
        lockTopic(topic)
        if (hasRecentAskForTopic(topic.title)) {
          if (typeof e !== 'string') setInputValue('')
          setFormNotice('หัวข้อนี้มีตัวเลือกอยู่แล้ว — เลือกจากปุ่มด้านล่างได้เลย')
          return
        }
        askedTopicAtRef.current[topic.title] = Date.now()
        outbound = askTextFor(topic, formSchemaRef.current)
        displayText = askDisplayFor(topic)
      }
    } else if (/^ขอกรอกส่วน\s*"/.test(text)) {
      // คำสั่งเต็มจาก askTextFor / scopeFormTopic — ส่งต่อเสมอ ไม่กันซ้ำตรงนี้
      const scoped = text.match(/^ขอกรอกส่วน\s*"([^"]+)"/)
      if (scoped) {
        const title = scoped[1]
        const topic = topicsNow.find((item) => item.title === title)
        if (topic) {
          lockTopic(topic)
          askedTopicAtRef.current[topic.title] = Date.now()
        }
      }
      displayText = shortAskDisplay(text)
      outbound = text
    } else if (formScopeRef.current) {
      // กดตัวเลือกสั้น ๆ ตอนล็อกหัวข้ออยู่ = ให้ AI ขยายแล้วใส่ลงเอกสารของข้อนี้เท่านั้น
      // ห้ามเดาว่าเป็นชื่อโครงการจากคำว่า "วิจัย/พัฒนา" แล้วแย่งวงฟ้ากลับไปข้อชื่อ
      const scope = formScopeRef.current
      const topic = topicsNow.find((item) => item.title === scope.title)
      // กด choice คู่ไทย+อังกฤษ → ใส่เฉพาะข้อที่กด (ทับของเก่า) ห้ามเหลือข้ออื่นค้างในฟอร์ม
      if (topic && isLangPairTopic(topic.fields)) {
        const pairPicks = parseLangPairFromText(text, topic.fields)
        if (pairPicks.length >= 2) {
          if (typeof e !== 'string') setInputValue('')
          // เคลียร์ช่องหัวข้อนี้ก่อน แล้วใส่เฉพาะคู่ที่เลือก — กันค่าที่ถูกยัดก่อนกดค้างอยู่
          const cleared = { ...formValuesRef.current }
          for (const field of topic.fields) {
            cleared[field.id] = ''
          }
          formValuesRef.current = cleared
          setFormValues(cleared)
          const wrote = writePicksToForm(pairPicks, {
            overwrite: true,
            scopeTitle: topic.title,
            allowIds: topic.fields.map((field) => field.id)
          })
          if (!wrote) {
            setMessages((prev) => [
              ...prev,
              { sender: 'user', text },
              {
                sender: 'bot',
                text: [
                  'ยังใส่ลงเอกสารไม่ได้ครับ — ลองเลือกข้ออื่น หรือปรับใหม่อีกแบบ',
                  '',
                  '```choices',
                  JSON.stringify(['ปรับใหม่อีกแบบ', 'ไปข้อถัดไป']),
                  '```'
                ].join('\n')
              }
            ])
            setFormNotice('ยังใส่ลงเอกสารไม่ได้ — ลองเลือกข้ออื่น หรือกดปรับใหม่อีกแบบ')
            return
          }
          const thaiVal = pairPicks.find((pick) => /ไทย|thai|\bTH\b/i.test(pick.label))?.value
            || pairPicks[0]?.value
          const engVal = pairPicks.find((pick) => /อังกฤษ|english|\bEN\b/i.test(pick.label))?.value
            || pairPicks[1]?.value
          // เคลียร์ asked — ให้กดปรับใหม่/ถามต่อได้ทันที ไม่ติดสถานะเก่า
          delete askedTopicAtRef.current[topic.title]
          setMessages((prev) => [
            ...prev,
            { sender: 'user', text },
            {
              sender: 'bot',
              text: [
                'ใส่ค่าไทยและอังกฤษลงเอกสารแล้วครับ',
                thaiVal ? `- ไทย: ${thaiVal}` : '',
                engVal ? `- EN: ${engVal}` : '',
                '',
                'เลือกต่อได้เลย',
                '',
                '```choices',
                JSON.stringify(['ไปข้อถัดไป', 'ปรับใหม่อีกแบบ', 'ยืนยันค่านี้']),
                '```'
              ].filter(Boolean).join('\n')
            }
          ])
          setFormNotice('ใส่ไทยและอังกฤษแล้ว — กด "ไปข้อถัดไป" เมื่อพร้อม')
          return
        }
        if (containsCjk(text)) {
          setMessages((prev) => [
            ...prev,
            { sender: 'user', text },
            {
              sender: 'bot',
              text: [
                'ตัวเลือกนี้มีอักษรจีนครับ — เลือกข้ออื่น หรือกดปรับใหม่อีกแบบ',
                '',
                '```choices',
                JSON.stringify(['ปรับใหม่อีกแบบ', 'ไปข้อถัดไป']),
                '```'
              ].join('\n')
            }
          ])
          setFormNotice('ตัวเลือกมีอักษรจีน — เลือกข้ออื่น หรือกดปรับใหม่อีกแบบ')
          return
        }
      }
      // ถ้าผู้ใช้กดปุ่มความยาวที่ค้างจากแชทเก่า — จำค่าแล้วเขียนเนื้อหาเลย ห้ามวนถามซ้ำ
      const lengthPick = parsePageLengthChoice(text)
      if (
        topic &&
        lengthPick &&
        isPageLengthTopic(topic.title) &&
        !isObjectiveLabel(topic.title) &&
        !/เอกสารอ้างอิง|บรรณานุกรม|references?/i.test(topic.title)
      ) {
        pageLengthByTopicRef.current[topic.title] = lengthPick
        setMessages((prev) => [...prev, { sender: 'user', text }])
        if (typeof e !== 'string') setInputValue('')
        setFormNotice(`ใช้ความยาว "${text}" — กำลังเขียนเนื้อหาลงหัวข้อนี้`)
        await handleSendRef.current(askTextFor(topic))
        return
      }
      if (topic && isTableTopic(topic.fields) && /ใส่ข้อมูล|กรอกตาราง|ปรับโครงตาราง/i.test(text)) {
        const listing = topic.fields
          .slice(0, 40)
          .map((field) => `${field.id} | ${field.label}`)
          .join('\n')
        const fillNow = /ใส่ข้อมูล|กรอกตาราง/i.test(text)
        outbound = fillNow
          ? (
            `หัวข้อที่กำลังกรอกคือ "${scope.title}" ซึ่งเป็นตารางในเอกสาร. ` +
            'ขั้นที่ 2: ใส่ข้อมูลจริงครบทุกช่อง แล้วแนบ ```formtable โดย values ใช้ id จาก formfields ให้ครบ ' +
            'ห้ามโครงว่าง ห้ามค่าตัวอย่าง ห้ามยัดหลายช่องรวมข้อความเดียว ' +
            'ท้ายคำตอบแนบ choices ["ใส่ตารางนี้ลงเอกสาร","ปรับใหม่อีกแบบ","ไปข้อถัดไป"]' +
            `\n\n\`\`\`formfields\n${listing}\n\`\`\``
          )
          : (
            `หัวข้อที่กำลังกรอกคือ "${scope.title}" ซึ่งเป็นตารางในเอกสาร. ` +
            'ปรับโครงตารางว่างใหม่ แนบ ```formtable (columns + rows เป็น — , values {}) ให้เห็นตารางก่อน ' +
            'ห้ามใส่ข้อมูลจริงรอบนี้ ท้ายคำตอบแนบ choices ["ใส่ข้อมูลลงตาราง","ปรับโครงตาราง","ไปข้อถัดไป"]' +
            `\n\n\`\`\`formfields\n${listing}\n\`\`\``
          )
      } else if (topic && isLangPairTopic(topic.fields)) {
        const pair = isProjectTitleTopic(topic.fields)
          ? projectTitlePairLabels(topic.fields)
          : null
        const thaiLabel = pair?.thai || displayFieldLabel(topic.fields[0], topic.fields)
        const engLabel =
          pair?.english ||
          displayFieldLabel(topic.fields[1] || topic.fields[0], topic.fields)
        // ผู้ใช้เลือกไอเดียภาษาเดียว / ขอชุดใหม่ → เสนอ choices 3 ข้อที่เป็นคู่ภาษา
        outbound =
          `หัวข้อที่กำลังกรอกคือ "${scope.title}". ผู้ใช้เลือก/ตอบว่า: "${text}". ` +
          'เสนอแนวทาง 3 แบบใน ```choices``` ทันที ' +
          `ทุก choice ต้องมีทั้งไทยและอังกฤษ คั่นด้วย || รูปแบบ: "${thaiLabel}: ... || ${engLabel}: ..." ` +
          'ทั้งคู่ความหมายตรงกัน ห้าม choice ภาษาเดียว ห้ามยืนยันค่านี้ในรอบนี้'
      } else {
        const longish = Boolean(topic?.fields.some((field) => isLongContentField(field)))
        const isObjective = isObjectiveLabel(scope.title)
        const pageLike = isPageLengthTopic(scope.title)
        const refsLike = /เอกสารอ้างอิง|บรรณานุกรม|references?/i.test(scope.title)
        const chosenLen = pageLengthByTopicRef.current[scope.title]
        const thaiOnly =
          isThaiOnlyProseTopic(scope.title) || isObjective || (longish && !refsLike)
        const lengthRule = isObjective
          ? 'ขยายเป็นวัตถุประสงค์ 2-4 ข้อ รูปแบบ "1.1 เพื่อ..." "1.2 เพื่อ..." "1.3 เพื่อ..." ' +
            'ห้ามใช้เลข 1. 2. 3. แบบรายการทั่วไป ห้ามจุดไข่ปลา '
          : refsLike
            ? 'ขยายเป็นเอกสารอ้างอิง 8–15 ข้อ รูปแบบ ' +
              '"1. ผู้แต่ง. (ปี). ชื่อเรื่อง. แหล่ง. Available: https://doi.org/10.xxxx/yyyy" ' +
              'ทุกรายการต้องมี URL หรือ DOI จริงท้ายรายการเสมอ ' +
              'ใช้ผลงานนักวิจัยในฐานก่อนพร้อมคัดลอกลิงก์จากฐาน ถ้ายังไม่พอเติมภายนอก ' +
              'ห้ามเขียน Available: https://... ห้ามรายการไม่มีลิงก์ ห้ามแต่งลิงก์ปลอม '
            : pageLike
              ? (chosenLen
                  ? pageLengthInstruction(chosenLen, topic?.fields.length || 1)
                  : 'ขยายเป็นเนื้อหายื่นทุนหลายย่อหน้า คั่นด้วย \\n\\n เยื้องต้นย่อหน้าด้วย 　　 ')
              : longish
                ? 'ขยายเป็นข้อความยื่นทุนหลายประโยค/หลายย่อหน้าให้พอใช้จริง ห้ามสั้นเกิน ' +
                  'คั่นย่อหน้าด้วย \\n\\n '
                : 'ตอบค่าสั้นเป๊ะตามชนิดช่อง (วันที่/ปี/ชื่อ/ตัวเลข) ห้ามยาวหลายประโยค ' +
                  'ถ้าหัวข้อมีหลายช่องต้องตอบแยกบรรทัด ชื่อช่อง: ค่า ทีละช่อง ห้ามรวมหลายช่องในข้อความเดียว '
        outbound =
          `หัวข้อที่กำลังกรอกคือ "${scope.title}". ผู้ใช้เลือก/ตอบว่า: "${text}". ` +
          lengthRule +
          (thaiOnly
            ? 'เขียนภาษาไทยอย่างเดียว ห้ามแปลอังกฤษ ห้ามถามไทย/อังกฤษ ห้ามมี || English '
            : '') +
          'แล้วตอบเป็นบรรทัด ชื่อช่อง: ค่า ให้ครบทุกช่องของหัวข้อนี้เท่านั้น ' +
          (normalizeAiMode(activeSession?.ai_mode) === 'docs'
            ? 'อ้างอิงในแชท: ข้อความคุยใส่ [n] ทุกข้อ + ```sources``` ' +
              'แต่ค่าชื่อช่อง: … ที่ลงเอกสารห้ามมี [n]/sources '
            : 'ถ้าใช้เอกสาร ให้อ้างในแชทด้วย [n]+```sources``` — ค่าในฟอร์มห้ามมี [n] ') +
          (isObjective ? 'ถ้ามีหลายช่องให้ใส่ข้อละช่องเรียง 1.1/1.2/1.3 ' : '') +
          (pageLike
            ? 'ค่าในแต่ละช่องต้องเป็นหลายย่อหน้าจริง คั่น \\n\\n เยื้อง 　　 ต้นย่อหน้า '
            : '') +
          (refsLike ? 'ตรวจก่อนส่งว่าทุกรายการมี Available: URL จริง (ห้าม https://...) ' : '') +
          'ใช้ชื่อช่องเป๊ะตามเอกสาร ห้ามพูดถึงหรือชวนไปหัวข้ออื่น ห้ามใส่ (โปรดระบุ) ' +
          'ท้ายคำตอบแนบ choices ["ยืนยันค่านี้","ปรับใหม่อีกแบบ","ไปข้อถัดไป"]'
      }
      displayText = text
    }

    setMessages((prev) => [...prev, { sender: 'user', text: displayText }])
    if (typeof e !== 'string') {
      setInputValue('')
    }
    chatInflightRef.current = true
    setIsLoading(true)

    try {
      // ใช้ ref — หลังอัปโหลดถามทันที state formSchema ยังไม่ทัน re-render
      const liveSchema = formSchemaRef.current || formSchema
      const teamNow = profilesRef.current
      const data = await chatApi.sendMessage(
        outbound,
        activeSession.id,
        liveSchema ? { filename: liveSchema.filename, values: formValuesRef.current } : undefined,
        // คนแรก = หัวหน้า · ส่งทั้งชุดรู้รวมให้ Skills แพ็กผลงานทุกคนให้ AI
        teamNow[0] || null,
        teamNow,
        normalizeAiMode(activeSession.ai_mode)
      )
      const botReply = data.reply || 'ขออภัยครับ เกิดข้อผิดพลาดในการดึงข้อมูลการตอบกลับ'
      setMessages((prev) => [...prev, { sender: 'bot', text: botReply }])

      // คำสั่ง /folder หรือ /mode — อัปเดตสถานะห้อง
      if (
        activeSession &&
        (Object.prototype.hasOwnProperty.call(data, 'context_folder_id') ||
          Object.prototype.hasOwnProperty.call(data, 'context_folder_name') ||
          Object.prototype.hasOwnProperty.call(data, 'ai_mode'))
      ) {
        const nextFolderId =
          data.context_folder_id === undefined ? activeSession.context_folder_id : data.context_folder_id
        const nextFolderName =
          data.context_folder_name === undefined
            ? activeSession.context_folder_name
            : data.context_folder_name
        const nextMode =
          data.ai_mode === undefined ? activeSession.ai_mode : normalizeAiMode(data.ai_mode)
        const patched = {
          ...activeSession,
          context_folder_id: nextFolderId ?? null,
          context_folder_name: nextFolderName ?? null,
          ai_mode: nextMode
        }
        setActiveSession(patched)
        if (activeSession.project_id != null) {
          setProjectSessions((prev) => ({
            ...prev,
            [activeSession.project_id as number]: (prev[activeSession.project_id as number] || []).map(
              (row) => (row.id === patched.id ? patched : row)
            )
          }))
        } else {
          setNormalSessions((prev) => prev.map((row) => (row.id === patched.id ? patched : row)))
        }
      }

      // AI วนถาม ½/1/1-2/1-3 หน้า → ตัดลูป ใช้ 1 หน้าแล้วเขียนเนื้อหาทันที
      const scopeNow = formScopeRef.current
      const topicNow = scopeNow
        ? resolveTopics().find((item) => item.title === scopeNow.title)
        : undefined
      if (
        topicNow &&
        isPageLengthAskReply(botReply) &&
        isPageLengthTopic(topicNow.title) &&
        !isObjectiveLabel(topicNow.title) &&
        !/เอกสารอ้างอิง|บรรณานุกรม|references?/i.test(topicNow.title) &&
        !pageLengthNudgeRef.current[topicNow.title]
      ) {
        pageLengthNudgeRef.current[topicNow.title] = true
        pageLengthByTopicRef.current[topicNow.title] =
          pageLengthByTopicRef.current[topicNow.title] || 'one'
        setFormNotice('ข้ามเมนูความยาวหน้า — ใช้ 1 หน้า แล้วเขียนเนื้อหาลงหัวข้อนี้')
        chatInflightRef.current = false
        setIsLoading(false)
        await handleSendRef.current(askTextFor(topicNow, formSchemaRef.current))
        return
      }

      applyReplyToForm(botReply)

      // รอยืนยันคู่ภาษา — ใส่ได้เฉพาะตอนบอทตอบคู่เดียวที่แปลมา ไม่ใช่ชุด 3 ตัวเลือก
      if (pendingPairAdvanceRef.current && topicNow) {
        const pendingTitle = pendingPairAdvanceRef.current
        if (topicNow.title === pendingTitle && isLangPairTopic(topicNow.fields)) {
          if (!replyWaitsForUserPick(botReply, topicNow)) {
            const picks = extractScopedValuesFromReply(botReply, topicNow.fields)
            if (picks.length) {
              writePicksToForm(picks, { overwrite: true, scopeTitle: topicNow.title })
            }
          }
          const required = topicCompletionFieldIds(topicNow.fields)
          const ready = required.every((id) => String(formValuesRef.current[id] || '').trim())
          if (ready) {
            pendingPairAdvanceRef.current = null
            setFormNotice('ครบคู่ภาษาแล้ว — ไปข้อถัดไปเลย')
            chatInflightRef.current = false
            setIsLoading(false)
            nextFormTopic()
            return
          }
        }
      }

      // หลังตอบแล้วต้องมีปุ่มเดินต่อเสมอ — กันแชทขาดช่วง/ไม่ไปข้อถัดไป
      if (topicNow && formScopeRef.current) {
        const rawChoices = parseMessageChoices(botReply).choices || []
        const hasNav = rawChoices.some((choice) => isNavChoice(String(choice || '').trim()))
        if (isLangPairTopic(topicNow.fields)) {
          const usable = resolveLangPairChoices(botReply, rawChoices, topicNow.fields)
            .filter((choice) => !containsCjk(choice) && isBilingualChoice(choice, topicNow.fields))
          // มีคู่ภาษาให้เลือกแล้ว — ไม่ต้องแทรกเมนูทับ
          if (usable.length >= 2) {
            langPairRetryRef.current[topicNow.title] = 0
          } else {
            const tries = langPairRetryRef.current[topicNow.title] || 0
            if (tries < 1) {
              // ขอชุดใหม่เงียบ ๆ ครั้งเดียว — กันข้อความ "ยังไม่มีตัวเลือก…" ที่ไม่ช่วย
              langPairRetryRef.current[topicNow.title] = tries + 1
              const pair = isProjectTitleTopic(topicNow.fields)
                ? projectTitlePairLabels(topicNow.fields)
                : null
              const thaiLabel = pair?.thai || displayFieldLabel(topicNow.fields[0], topicNow.fields)
              const engLabel =
                pair?.english ||
                displayFieldLabel(topicNow.fields[1] || topicNow.fields[0], topicNow.fields)
              setFormNotice('กำลังขอตัวเลือกชื่อไทย+อังกฤษใหม่…')
              chatInflightRef.current = false
              setIsLoading(false)
              await handleSendRef.current(
                `หัวข้อที่กำลังกรอกคือ "${topicNow.title}". ` +
                  'รอบก่อน choices ใช้ไม่ได้ — เสนอแนวทาง 3 แบบใน ```choices``` ทันที ' +
                  `ทุก choice ต้องมีทั้งไทยและอังกฤษ คั่นด้วย || รูปแบบ: "${thaiLabel}: ... || ${engLabel}: ..." ` +
                  'ทั้งคู่ความหมายตรงกัน ห้าม choice ภาษาเดียว ห้ามยืนยันค่านี้ในรอบนี้'
              )
              return
            }
            if (!hasNav) {
              setMessages((prev) => [
                ...prev,
                {
                  sender: 'bot',
                  text: [
                    'เลือกต่อได้เลยครับ — กดปรับใหม่อีกแบบเพื่อขอชื่อใหม่ หรือไปข้อถัดไป',
                    '',
                    '```choices',
                    JSON.stringify(['ปรับใหม่อีกแบบ', 'ไปข้อถัดไป']),
                    '```'
                  ].join('\n')
                }
              ])
            }
          }
        } else if (!hasNav) {
          // กรองเมนูความยาวหน้าออกแล้วอาจไม่เหลือปุ่ม — เติมเมนูเดินต่อให้เสมอ
          const usableAfterFilter = filterFormFillChoices(rawChoices)
          if (!usableAfterFilter.length) {
            setMessages((prev) => [
              ...prev,
              {
                sender: 'bot',
                text: [
                  'เลือกต่อได้เลยครับ',
                  '',
                  '```choices',
                  JSON.stringify(['ไปข้อถัดไป', 'ปรับใหม่อีกแบบ', 'ยืนยันค่านี้']),
                  '```'
                ].join('\n')
              }
            ])
          }
        }
      }

      await refreshActiveSessionName(activeSession)

      // AI แก้ไฟล์ Word ให้ ล้าง cache ทิ้ง เดี๋ยว effect โหลดเนื้อหาใหม่ให้เอง
      if (data.doc_updated && data.updated_filename) {
        const updatedFilename = data.updated_filename
        setFullTexts((prev) => {
          const next = { ...prev }
          delete next[updatedFilename]
          return next
        })
        setReloadCounter((prev) => prev + 1)
      }
    } catch (error) {
      appendErrorMessage(error, CONNECTION_ERROR)
    } finally {
      chatInflightRef.current = false
      setIsLoading(false)
    }
  }

  handleSendRef.current = handleSend

  /**
   * พิมพ์ชื่อโครงการเสร็จแล้วออกจากช่อง — ให้ AI เอาชื่อนั้นไปหาข้อมูลใน มรอ. และภายนอก
   * แล้วแนะนำข้อถัดไปให้ต่อเนื่อง ไม่ยิงซ้ำถ้าชื่อเดิมยังไม่เปลี่ยน
   */
  const commitFormValue = (fieldId: string, value: string) => {
    if (!formSchema || isLoading) return
    const field = formSchema.fields.find((item) => item.id === fieldId)
    if (!isProjectTitleField(field)) return
    const title = value.trim()
    if (title.length < 8) return
    if (lastProjectTitleRef.current === title) return
    lastProjectTitleRef.current = title
    const topic = topicOfField(fieldId)
    if (topic) {
      setFormScope({ title: topic.title, fieldIds: topic.fields.map((item) => item.id) })
      setAskedTopics((prev) => (prev.includes(topic.title) ? prev : [...prev, topic.title]))
      lastFocusTopicRef.current = topic.title
    }
    void handleSend(
      `ชื่อโครงการวิจัยคือ "${title}" ` +
        'ช่วยหาข้อมูลที่เกี่ยวข้องทั้งในฐานนักวิจัยของมหาวิทยาลัย (ภายใน) ' +
        'และองค์ความรู้ภายนอกในสาขานี้ แล้วแนะนำค่าที่ควรกรอกต่อในหัวข้อถัดไป ' +
        'ให้สอดคล้องกับชื่อนี้ไปเรื่อย ๆ ตอบเป็นบรรทัด ชื่อช่อง: ค่า ด้วย'
    )
  }

  const handleFileUpload = async (file: File) => {
    if (!file || !activeSession) return

    if (file.size > 10 * 1024 * 1024) {
      await dialog.alert({
        title: 'ไฟล์ใหญ่เกินไป',
        message: 'ขนาดไฟล์ใหญ่เกินไป จำกัดไม่เกิน 10MB'
      })
      return
    }

    setIsLoading(true)
    setMessages((prev) => [...prev, { sender: 'user', text: formatFileUploadMessage(file.name) }])

    try {
      const data = await chatApi.uploadDocument(file, activeSession.id)
      const botReply = data.reply || 'วิเคราะห์ไฟล์สำเร็จ'
      setMessages((prev) => [...prev, { sender: 'bot', text: botReply }])

      await refreshActiveSessionName(activeSession)

      // ไฟล์ใหม่จะโผล่ใน uploadedDocs เองเพราะมันคำนวณจาก messages
      setSelectedDocName(file.name)
      setRightSidebarOpen(true)
      setSidebarOpen(false)

      // แบบฟอร์ม .docx — โหลดช่องกรอกแล้วเริ่มถามทีละหัวข้อเลย ไม่ค้างที่คำถามเอกสารทั่วไป
      if (file.name.toLowerCase().endsWith('.docx')) {
        const schema = await loadFormSchema(file.name)
        if (schema?.fields?.length) await startFormInterview(schema, true)
      }
    } catch (error) {
      appendErrorMessage(error, 'ขออภัยครับ เกิดข้อผิดพลาดในการอัปโหลดและวิเคราะห์ไฟล์')
    } finally {
      setIsLoading(false)
    }
  }

  /** เปิดแบบฟอร์มเข้าห้องแชท (ไฟล์ในเครื่องก่อน ไม่งั้นค่อยดึง สวพ.) แล้วให้ AI ถามต่อ */
  const importResearchForm = async (formId: number, title?: string) => {
    if (!activeSession) return false

    setIsLoading(true)

    try {
      const data = await chatApi.importResearchForm(formId, activeSession.id, title)

      /*
       * ต้องรอให้สำเร็จก่อนถึงค่อยขึ้นข้อความไฟล์
       * ถ้าขึ้นล่วงหน้าแล้วค่อยเก็บออกตอนพลาด จะไม่ทัน เพราะรายการเอกสารคำนวณจาก messages
       * พอ render รอบนั้นระบบจะยิงไปโหลดเนื้อหาของไฟล์ที่ยังไม่มีจริงทันที ได้ 404 ค้างในคอนโซล
       *
       * ใช้ชื่อไฟล์ที่ backend ตอบกลับมา ไม่ใช่ชื่อที่เดาเอง เพราะฝั่งนั้นมีการล้างชื่อไฟล์
       * ถ้าใช้คนละชื่อกัน แผงเอกสารจะหาไฟล์นี้ไม่เจอแล้วไปเปิดไฟล์อื่นแทน
       */
      setMessages((prev) => [
        ...prev,
        { sender: 'user', text: formatFileUploadMessage(data.filename) },
        { sender: 'bot', text: data.reply || 'เปิดแบบฟอร์มเรียบร้อยแล้ว' }
      ])

      void refreshActiveSessionName(activeSession)
      setSelectedDocName(data.filename)
      setRightSidebarOpen(true)
      setSidebarOpen(false)
      setIsLoading(false)

      // โหลดช่อง + ถามข้อแรกต่อหลังเปิดแผงแล้ว ไม่บล็อกปุ่ม/การปิดแผงตัวอย่าง
      void (async () => {
        const schema = await loadFormSchema(data.filename)
        if (schema?.fields?.length) await startFormInterview(schema, true)
      })()
      return true
    } catch (error) {
      appendErrorMessage(error, 'ขออภัยครับ ดึงแบบฟอร์มเข้าห้องแชทไม่สำเร็จ')
      return false
    } finally {
      setIsLoading(false)
    }
  }

  return {
    // สถานะหน้าจอ
    sidebarOpen, setSidebarOpen,
    isInitialized,

    // ข้อความในแชท
    messages,
    inputValue, setInputValue,
    isLoading,
    isHistoryLoading,
    messagesEndRef,
    handleSend,
    scrollToBottom,

    // ห้องแชท
    activeSession, setActiveSession,
    normalSessions,
    filteredNormalSessions,
    handleNewChat,
    deleteSession,

    // โปรเจกต์
    projects,
    filteredProjects,
    projectSessions,
    expandedProjects, setExpandedProjects,
    createProject,
    updateProject,
    deleteProject,
    createProjectSession,
    reloadBootstrap: loadBootstrap,

    // เอกสาร
    uploadedDocs,
    sessionDocs,
    activeDoc,
    selectDocument,
    deleteDocument,
    handleFileUpload,
    importResearchForm,
    projectDocs,
    projectFolders,
    isProjectDocsLoading,
    loadProjectDocuments,
    createProjectFolder,
    renameProjectFolder,
    deleteProjectFolder,
    uploadProjectDocument,
    moveProjectDocument,
    bindSessionFolder,
    bindSessionFolderByQuery,
    setAiMode,
    deleteProjectDocument,
    rightSidebarOpen, setRightSidebarOpen,
    pdfSearchQuery,
    citationFocus,
    openCitation,
    returnToCitationChat,
    clearCitationFocus,
    reloadCounter,

    // แบบฟอร์มที่กรอกบนเว็บ
    formSchema,
    formValues,
    formLayout,
    isFormLoading,
    isFormSaving,
    formNotice,
    loadFormSchema,
    changeFormValue,
    commitFormValue,
    changeFormLayout,
    prepareOfficeEdit,
    finishOfficeEdit,
    reloadDocument,
    saveFormValues,
    downloadFormDocx,
    autofillForm,
    autofillProgress,
    startFormInterview,
    imagePad,
    openImageTool: () => {
      const topics = formSchemaRef.current ? buildFormTopics(formSchemaRef.current.fields) : []
      const scope = formScopeRef.current
      const scopedTopic = scope
        ? topics.find((item) => item.title === scope.title)
        : null
      const diagramTopic =
        scopedTopic && isDiagramTopic(scopedTopic)
          ? scopedTopic
          : topics.find((item) => isDiagramTopic(item))
      const topic = scopedTopic || diagramTopic || topics[0]
      const fieldId =
        (scope?.fieldIds || []).find((id) => {
          const field = formSchemaRef.current?.fields.find((item) => item.id === id)
          return field && field.kind !== 'checkbox'
        }) ||
        topic?.fields.find((field) => field.kind !== 'checkbox')?.id ||
        formSchemaRef.current?.fields.find((field) => field.kind !== 'checkbox')?.id
      if (!fieldId) {
        setFormNotice('ยังไม่มีช่องให้ใส่รูป — เปิดแบบฟอร์มก่อน')
        return
      }
      if (topic) {
        setFormScope({
          title: topic.title,
          fieldIds: topic.fields.map((field) => field.id)
        })
      }
      setImagePad({
        fieldId,
        title: topic?.title || 'ใส่รูป/แผนภาพในเอกสาร',
        initialTab: 'research'
      })
      setRightSidebarOpen(true)
      setFormNotice('เปิดแผงใส่รูป/แผนภาพแล้ว — เลือกรูปแล้วจะลงช่องที่ล็อกไว้')
    },
    closeImagePad: () => setImagePad(null),
    saveImagePad: (dataUrl: string) => {
      if (!imagePad) return
      writePicksToForm([{ fieldId: imagePad.fieldId, value: dataUrl }], { overwrite: true })
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text:
            'ใส่รูปลงเอกสารแล้วครับ\n\n' +
            '```choices\n["ยืนยันค่านี้","สร้างแผนภาพ","ไปข้อถัดไป"]\n```'
        }
      ])
      setImagePad(null)
    },
    profile,
    profiles,
    forgetProfile,
    removeDirectoryPerson,
    formTopics,
    formScope,
    askedTopics,
    scopeFormTopic,
    clearFormScope,
    fillScopeFromText,
    applyFormTable,
    focusFormField,
    nextFormTopic,
    fillHeaderFromDirectory,
    fillOwnDirectoryData,
    maxTeamResearchers: MAX_TEAM_RESEARCHERS,

    // ค้นหา
    searchQuery, setSearchQuery,
    isSearchModalOpen, setIsSearchModalOpen
  }
}
