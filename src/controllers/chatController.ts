import { useState, useRef, useEffect } from 'react'
import type { FormEvent } from 'react'
import axios from 'axios'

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
}

export interface ProjectItem {
  id: number
  name: string
  created_at: string
}

export interface ChatSession {
  id: number
  name: string
  project_id: number | null
  created_at: string
}

// Configure base URL dynamically for Development vs Production (IIS subdirectory)
const API_BASE_URL = import.meta.env.DEV ? 'http://127.0.0.1:8000' : '/aimentor'
axios.defaults.baseURL = API_BASE_URL

const FILE_UPLOAD_PREFIX = '📄 [อัปโหลดไฟล์: '
const LEGACY_FILE_UPLOAD_PREFIX = '[อัปโหลดไฟล์: '
const FILE_UPLOAD_SUFFIX = ']'

function getUploadedFilename(text: string): string | null {
  if (text.startsWith(FILE_UPLOAD_PREFIX) && text.endsWith(FILE_UPLOAD_SUFFIX)) {
    return text.substring(FILE_UPLOAD_PREFIX.length, text.length - FILE_UPLOAD_SUFFIX.length).trim()
  }
  if (text.startsWith(LEGACY_FILE_UPLOAD_PREFIX) && text.endsWith(FILE_UPLOAD_SUFFIX)) {
    return text.substring(LEGACY_FILE_UPLOAD_PREFIX.length, text.length - FILE_UPLOAD_SUFFIX.length).trim()
  }
  return null
}

export function useChatController() {
  const [messages, setMessages] = useState<Message[]>([])
  const [projects, setProjects] = useState<ProjectItem[]>([])
  const [normalSessions, setNormalSessions] = useState<ChatSession[]>([])
  const [projectSessions, setProjectSessions] = useState<Record<number, ChatSession[]>>({})
  const [activeSession, setActiveSession] = useState<ChatSession | null>(null)
  const [expandedProjects, setExpandedProjects] = useState<Record<number, boolean>>({})

  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [currentView, setCurrentView] = useState<'chat' | 'projects_dashboard' | 'project_workspace'>('chat')
  
  // Document Monitor States
  const [uploadedDocs, setUploadedDocs] = useState<DocItem[]>([])
  const [activeDoc, setActiveDoc] = useState<DocItem | null>(null)
  const [rightSidebarOpen, setRightSidebarOpen] = useState(false)
  const [pdfSearchQuery, setPdfSearchQuery] = useState('')
  const [reloadCounter, setReloadCounter] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false)

  const initStartedRef = useRef(false)
  const creatingNewChatRef = useRef(false)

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

  // Cache to store loaded full text to prevent state resets
  const fullTextsRef = useRef<Record<string, string>>({})
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  // Keyword extraction for automatic PDF text highlighting
  const getSearchQueryFromMessage = (text: string): string => {
    if (!text) return ""
    let clean = text.trim()
    const patternsToStrip = [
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
    for (const pattern of patternsToStrip) {
      clean = clean.replace(pattern, "")
    }
    return clean.trim()
  }

  // Auto-extract search query when a new user message is sent
  useEffect(() => {
    if (messages.length > 0) {
      const lastMsg = messages[messages.length - 1]
      if (lastMsg.sender === 'user') {
        const query = getSearchQueryFromMessage(lastMsg.text)
        if (query) {
          setPdfSearchQuery(query)
        }
      }
    }
  }, [messages])

  // Scroll to bottom when messages or loading state changes
  useEffect(() => {
    scrollToBottom()
  }, [messages, isLoading])

  // Parse chat history to construct uploaded documents list
  useEffect(() => {
    const docs: DocItem[] = []
    for (let i = 0; i < messages.length; i++) {
      const msg = messages[i]
      const filename = msg.sender === 'user' ? getUploadedFilename(msg.text) : null
      if (filename) {
        const fileUrl = `${API_BASE_URL}/uploads/${filename}`
        
        const nextMsg = messages[i + 1]
        let charCount = 0
        let wordCount = 0
        let preview = ''
        
        if (nextMsg && nextMsg.sender === 'bot') {
          const charMatch = nextMsg.text.match(/จำนวนตัวอักษร:\s*([\d,]+)/)
          if (charMatch) charCount = parseInt(charMatch[1].replace(/,/g, ''), 10)
          
          const wordMatch = nextMsg.text.match(/จำนวนคำ:\s*([\d,]+)/)
          if (wordMatch) wordCount = parseInt(wordMatch[1].replace(/,/g, ''), 10)
          
          const previewMatch = nextMsg.text.match(/```text\n([\s\S]*?)\n```/)
          if (previewMatch) preview = previewMatch[1]
        }
        
        const fullText = fullTextsRef.current[filename]
        docs.push({ filename, charCount, wordCount, preview, fileUrl, fullText })
      }
    }
    setUploadedDocs(docs)
    
    if (docs.length > 0) {
      const hasActive = docs.some(d => d.filename === activeDoc?.filename)
      if (!hasActive) {
        const firstDoc = docs[docs.length - 1]
        setActiveDoc(firstDoc)
        if (firstDoc.filename.endsWith('.docx') && !firstDoc.fullText) {
          selectDocument(firstDoc)
        }
      }
    } else {
      setActiveDoc(null)
    }
  }, [messages])

  // Load normal sessions
  const loadNormalSessions = async () => {
    try {
      const res = await axios.get('/api/sessions')
      setNormalSessions(res.data)
      return res.data
    } catch (err) {
      console.error('Failed to fetch normal sessions:', err)
      return []
    }
  }

  const isBlankNewChatSession = async (session: ChatSession) => {
    if (session.project_id !== null || session.name !== 'New Chat') {
      return false
    }

    try {
      const res = await axios.get(`/api/chat/history?session_id=${session.id}`)
      return Array.isArray(res.data) && res.data.length === 0
    } catch (err) {
      console.error(`Failed to inspect session ${session.id}:`, err)
      return false
    }
  }

  const findReusableBlankNormalSession = async (sessions: ChatSession[] = normalSessions) => {
    for (const session of sessions) {
      if (await isBlankNewChatSession(session)) {
        return session
      }
    }
    return null
  }

  const removeDuplicateBlankNewChats = async (sessions: ChatSession[]) => {
    const newChatSessions = sessions.filter(
      (session) => session.project_id === null && session.name === 'New Chat'
    )

    if (newChatSessions.length <= 1) {
      return sessions
    }

    const nextSessions: ChatSession[] = []
    const sessionIdsToDelete: number[] = []
    let keptBlankNewChat = false

    for (const session of sessions) {
      if (session.project_id !== null || session.name !== 'New Chat') {
        nextSessions.push(session)
        continue
      }

      const isBlank = await isBlankNewChatSession(session)
      if (!isBlank || !keptBlankNewChat) {
        nextSessions.push(session)
        if (isBlank) {
          keptBlankNewChat = true
        }
        continue
      }

      sessionIdsToDelete.push(session.id)
    }

    if (sessionIdsToDelete.length > 0) {
      await Promise.all(
        sessionIdsToDelete.map((sessionId) =>
          axios.delete(`/api/sessions/${sessionId}`)
        )
      )
      setNormalSessions(nextSessions)
    }

    return nextSessions
  }

  // Load project-specific sessions
  const loadProjectSessions = async (projectId: number) => {
    try {
      const res = await axios.get(`/api/sessions?project_id=${projectId}`)
      setProjectSessions(prev => ({ ...prev, [projectId]: res.data }))
      return res.data
    } catch (err) {
      console.error(`Failed to fetch sessions for project ${projectId}:`, err)
      return []
    }
  }

  // Load projects
  const loadProjects = async () => {
    try {
      const res = await axios.get('/api/projects')
      setProjects(res.data)
      for (const proj of res.data) {
        await loadProjectSessions(proj.id)
      }
      return res.data
    } catch (err) {
      console.error('Failed to fetch projects:', err)
      return []
    }
  }

  // Track if initialization is complete
  const [isInitialized, setIsInitialized] = useState(false)

  // Save activeSession to localStorage when it changes
  useEffect(() => {
    if (activeSession) {
      localStorage.setItem('activeSessionId', activeSession.id.toString())
    }
  }, [activeSession?.id])

  // Fetch initial data on mount
  useEffect(() => {
    const init = async () => {
      if (initStartedRef.current) return
      initStartedRef.current = true

      try {
        let norms = await loadNormalSessions()
        norms = await removeDuplicateBlankNewChats(norms)
        const projs = await loadProjects()
        
        const savedSessionIdStr = localStorage.getItem('activeSessionId')
        const savedSessionId = savedSessionIdStr ? parseInt(savedSessionIdStr, 10) : null
        let matchedSession: ChatSession | null = null

        if (savedSessionId !== null) {
          matchedSession = norms.find((s: ChatSession) => s.id === savedSessionId) || null
          if (!matchedSession) {
            for (const proj of projs) {
              const res = await axios.get(`/api/sessions?project_id=${proj.id}`)
              const foundSess = res.data.find((s: ChatSession) => s.id === savedSessionId)
              if (foundSess) {
                matchedSession = foundSess
                setExpandedProjects(prev => ({ ...prev, [proj.id]: true }))
                break
              }
            }
          }
        }

        if (matchedSession) {
          setActiveSession(matchedSession)
        } else if (norms.length > 0) {
          setActiveSession(norms[0])
        } else {
          // Fallback: search for first session in any project
          let found = false
          for (const p of projs) {
            const res = await axios.get(`/api/sessions?project_id=${p.id}`)
            if (res.data.length > 0) {
              setActiveSession(res.data[0])
              setExpandedProjects(prev => ({ ...prev, [p.id]: true }))
              found = true
              break
            }
          }
          if (!found) {
            await handleNewChat()
          }
        }
      } catch (err) {
        console.error('Failed to initialize session:', err)
      } finally {
        setIsInitialized(true)
      }
    }
    init()
  }, [])

  // Load chat history when activeSession changes
  const [isHistoryLoading, setIsHistoryLoading] = useState(true)

  useEffect(() => {
    const loadHistory = async () => {
      if (!activeSession) {
        if (isInitialized) {
          setIsHistoryLoading(false)
        }
        return
      }
      setIsHistoryLoading(true)
      setCurrentView('chat')
      setMessages([])
      setUploadedDocs([])
      setActiveDoc(null)
      setRightSidebarOpen(false)
      
      // Enforce a minimum of 750ms loader time for a smooth ChatGPT-style transition
      const minLoaderDelay = new Promise(resolve => setTimeout(resolve, 750))
      
      try {
        const [response] = await Promise.all([
          axios.get(`/api/chat/history?session_id=${activeSession.id}`),
          minLoaderDelay
        ])
        if (response.data) {
          setMessages(response.data)
        }
      } catch (error) {
        console.error('Failed to load chat history:', error)
      } finally {
        setIsHistoryLoading(false)
      }
    }
    loadHistory()
  }, [activeSession?.id])

  const createProject = async (name: string) => {
    try {
      const res = await axios.post('/api/projects', { name })
      setProjects((prev) => [...prev, res.data])
    } catch (err) {
      console.error('Failed to create project:', err)
    }
  }

  const deleteProject = async (id: number) => {
    try {
      await axios.post(`/api/projects/delete/${id}`)
      await loadProjects()
      if (activeSession?.project_id === id) {
        const norms = await loadNormalSessions()
        if (norms.length > 0) {
          setActiveSession(norms[0])
        } else {
          handleNewChat()
        }
      }
    } catch (err) {
      console.error('Failed to delete project:', err)
    }
  }

  const updateProject = async (id: number, name: string) => {
    try {
      await axios.post('/api/projects/rename', { id, name })
      await loadProjects()
    } catch (err) {
      console.error('Failed to update project:', err)
    }
  }

  const deleteDocument = async (filename: string) => {
    try {
      await axios.post('/api/chat/document/delete', { filename })
      setUploadedDocs((prev) => prev.filter((d) => d.filename !== filename))
      if (activeDoc && activeDoc.filename === filename) {
        setActiveDoc(null)
      }
      if (activeSession) {
        const res = await axios.get(`/api/chat/history?session_id=${activeSession.id}`)
        if (res.data) {
          setMessages(res.data)
        }
      }
    } catch (err) {
      console.error('Failed to delete document:', err)
      alert('ไม่สามารถลบไฟล์ได้ โปรดลองอีกครั้ง')
    }
  }

  const createProjectSession = async (projectId: number, name: string = "New Chat", initialMessage?: string) => {
    try {
      const res = await axios.post('/api/sessions', {
        name,
        project_id: projectId
      })
      await loadProjectSessions(projectId)
      setActiveSession(res.data)
      setExpandedProjects(prev => ({ ...prev, [projectId]: true }))
      setRightSidebarOpen(false)
      setCurrentView('chat')

      if (initialMessage) {
        setMessages([{ sender: 'user', text: initialMessage }])
        setIsLoading(true)
        try {
          const response = await axios.post('/api/chat', { 
            message: initialMessage,
            session_id: res.data.id
          })
          const botReply = response.data.reply || 'ขออภัยครับ เกิดข้อผิดพลาดในการดึงข้อมูลการตอบกลับ'
          setMessages((prev) => [...prev, { sender: 'bot', text: botReply }])
        } catch (error) {
          console.error('Error sending initial message:', error)
          let errorMsg = 'ขออภัยครับ ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ Backend ได้ โปรดตรวจสอบว่าคุณได้รัน Python server หรือยัง'
          if (axios.isAxiosError(error)) {
            errorMsg = error.response?.data?.detail || error.message || errorMsg
          }
          setMessages((prev) => [
            ...prev,
            { sender: 'bot', text: `**ข้อผิดพลาด:** ${errorMsg}` }
          ])
        } finally {
          setIsLoading(false)
        }
      } else {
        setMessages([])
      }
    } catch (err) {
      console.error('Failed to create project session:', err)
    }
  }

  const deleteSession = async (sessionId: number) => {
    try {
      await axios.delete(`/api/sessions/${sessionId}`)

      setNormalSessions(prev => prev.filter(sess => sess.id !== sessionId))
      setProjectSessions(prev => {
        const next: Record<number, ChatSession[]> = {}
        for (const [projectId, sessions] of Object.entries(prev)) {
          next[Number(projectId)] = sessions.filter(sess => sess.id !== sessionId)
        }
        return next
      })

      const norms: ChatSession[] = await loadNormalSessions()
      const refreshedProjectSessions: ChatSession[] = []
      for (const proj of projects) {
        const sessions = await loadProjectSessions(proj.id)
        refreshedProjectSessions.push(...sessions)
      }
      
      if (activeSession?.id === sessionId) {
        const deletedProjId = activeSession.project_id
        if (deletedProjId !== null) {
          const siblingSessions = (projectSessions[deletedProjId] || []).filter(s => s.id !== sessionId)
          if (siblingSessions.length > 0) {
            setActiveSession(siblingSessions[0])
          } else {
            setActiveSession(null)
            setMessages([])
            setUploadedDocs([])
            setActiveDoc(null)
            setCurrentView('project_workspace')
          }
        } else {
          if (norms.length > 0) {
            setActiveSession(norms[0])
          } else if (refreshedProjectSessions.length > 0) {
            setActiveSession(refreshedProjectSessions[0])
            if (refreshedProjectSessions[0].project_id !== null) {
              setExpandedProjects(prev => ({ ...prev, [refreshedProjectSessions[0].project_id as number]: true }))
            }
          } else {
            const res = await axios.post('/api/sessions', {
              name: "New Chat",
              project_id: null
            })
            setNormalSessions([res.data])
            setActiveSession(res.data)
            setMessages([])
            setUploadedDocs([])
            setActiveDoc(null)
          }
        }
      }
    } catch (err) {
      console.error('Failed to delete session:', err)
    }
  }

  const handleNewChat = async () => {
    if (creatingNewChatRef.current) return
    creatingNewChatRef.current = true

    try {
      const reusableSession = await findReusableBlankNormalSession()
      if (reusableSession) {
        setActiveSession(reusableSession)
        setRightSidebarOpen(false)
        setCurrentView('chat')
        return
      }

      const res = await axios.post('/api/sessions', {
        name: "New Chat",
        project_id: null
      })
      setNormalSessions(prev => [...prev, res.data])
      setActiveSession(res.data)
      setRightSidebarOpen(false)
      setCurrentView('chat')
    } catch (err) {
      console.error('Failed to create new chat session:', err)
    } finally {
      creatingNewChatRef.current = false
    }
  }

  const selectDocument = async (doc: DocItem) => {
    setActiveDoc(doc)
    if (doc.filename.endsWith('.docx')) {
      const cachedFullText = fullTextsRef.current[doc.filename]
      if (cachedFullText) {
        setActiveDoc({ ...doc, fullText: cachedFullText })
        return
      }
      try {
        const response = await axios.get(`/api/chat/document/${encodeURIComponent(doc.filename)}`)
        const fullText = response.data.text
        fullTextsRef.current[doc.filename] = fullText
        const updatedDoc = { ...doc, fullText }
        setActiveDoc(updatedDoc)
        setUploadedDocs((prev) => 
          prev.map((d) => d.filename === doc.filename ? updatedDoc : d)
        )
      } catch (error) {
        console.error('Failed to fetch document full text:', error)
      }
    }
  }

  const handleSend = async (e?: FormEvent | string) => {
    if (e && typeof e !== 'string') {
      e.preventDefault()
    }
    const text = typeof e === 'string' ? e.trim() : inputValue.trim()
    if (!text || !activeSession) return

    setMessages((prev) => [...prev, { sender: 'user', text }])
    if (typeof e !== 'string') {
      setInputValue('')
    }
    setIsLoading(true)

    try {
      const response = await axios.post('/api/chat', { 
        message: text,
        session_id: activeSession.id
      })
      const botReply = response.data.reply || 'ขออภัยครับ เกิดข้อผิดพลาดในการดึงข้อมูลการตอบกลับ'
      setMessages((prev) => [...prev, { sender: 'bot', text: botReply }])

      if (activeSession.name === 'New Chat') {
        const norms = await loadNormalSessions()
        const projsess = (activeSession.project_id !== null) ? await loadProjectSessions(activeSession.project_id) : []
        const allSessions = [...norms, ...projsess]
        const updatedSess = allSessions.find(s => s.id === activeSession.id)
        if (updatedSess) {
          setActiveSession(updatedSess)
        }
      }

      if (response.data.doc_updated && response.data.updated_filename) {
        delete fullTextsRef.current[response.data.updated_filename]
        setReloadCounter(prev => prev + 1)
        if (activeDoc && activeDoc.filename === response.data.updated_filename) {
          selectDocument({ ...activeDoc, fullText: undefined })
        }
      }
    } catch (error) {
      console.error('Error fetching chat response:', error)
      let errorMsg = 'ขออภัยครับ ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ Backend ได้ โปรดตรวจสอบว่าคุณได้รัน Python server หรือยัง'
      if (axios.isAxiosError(error)) {
        errorMsg = error.response?.data?.detail || error.message || errorMsg
      }
      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: `**ข้อผิดพลาด:** ${errorMsg}` }
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleFileUpload = async (file: File) => {
    if (!file || !activeSession) return

    if (file.size > 10 * 1024 * 1024) {
      alert('ขนาดไฟล์ใหญ่เกินไป จำกัดไม่เกิน 10MB')
      return
    }

    setIsLoading(true)
    setMessages((prev) => [...prev, { sender: 'user', text: `${FILE_UPLOAD_PREFIX}${file.name}${FILE_UPLOAD_SUFFIX}` }])

    const formData = new FormData()
    formData.append('file', file)
    formData.append('session_id', activeSession.id.toString())

    try {
      const response = await axios.post('/api/chat/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })
      const botReply = response.data.reply || 'วิเคราะห์ไฟล์สำเร็จ'
      setMessages((prev) => [...prev, { sender: 'bot', text: botReply }])

      if (activeSession.name === 'New Chat') {
        if (activeSession.project_id === null) {
          const norms = await loadNormalSessions()
          const updated = norms.find((s: ChatSession) => s.id === activeSession.id)
          if (updated) setActiveSession(updated)
        } else {
          const projsess = await loadProjectSessions(activeSession.project_id)
          const updated = projsess.find((s: ChatSession) => s.id === activeSession.id)
          if (updated) setActiveSession(updated)
        }
      }
      
      const charMatch = botReply.match(/จำนวนตัวอักษร:\s*([\d,]+)/)
      const charCount = charMatch ? parseInt(charMatch[1].replace(/,/g, ''), 10) : 0
      
      const wordMatch = botReply.match(/จำนวนคำ:\s*([\d,]+)/)
      const wordCount = wordMatch ? parseInt(wordMatch[1].replace(/,/g, ''), 10) : 0
      
      const previewMatch = botReply.match(/```text\n([\s\S]*?)\n```/)
      const preview = previewMatch ? previewMatch[1] : ''
      const fileUrl = response.data.file_url || `${API_BASE_URL}/uploads/${file.name}`
      
      const newDoc = { filename: file.name, charCount, wordCount, preview, fileUrl }
      setActiveDoc(newDoc)
      setRightSidebarOpen(true)
      
      selectDocument(newDoc)
    } catch (error) {
      console.error('Error uploading file:', error)
      let errorMsg = 'ขออภัยครับ เกิดข้อผิดพลาดในการอัปโหลดและวิเคราะห์ไฟล์'
      if (axios.isAxiosError(error)) {
        errorMsg = error.response?.data?.detail || error.message || errorMsg
      }
      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: `**ข้อผิดพลาด:** ${errorMsg}` }
      ])
    } finally {
      setIsLoading(false)
    }
  }

  return {
    messages,
    inputValue,
    isLoading,
    sidebarOpen,
    uploadedDocs,
    activeDoc,
    rightSidebarOpen,
    messagesEndRef,
    setInputValue,
    setSidebarOpen,
    selectDocument,
    setRightSidebarOpen,
    handleSend,
    handleNewChat,
    handleFileUpload,
    scrollToBottom,
    pdfSearchQuery,
    setPdfSearchQuery,
    reloadCounter,
    projects,
    activeSession,
    setActiveSession,
    createProject,
    deleteProject,
    updateProject,
    deleteDocument,
    normalSessions,
    projectSessions,
    expandedProjects,
    setExpandedProjects,
    createProjectSession,
    deleteSession,
    searchQuery,
    setSearchQuery,
    filteredNormalSessions,
    filteredProjects,
    isSearchModalOpen,
    setIsSearchModalOpen,
    isHistoryLoading,
    isInitialized,
    currentView,
    setCurrentView
  }
}
