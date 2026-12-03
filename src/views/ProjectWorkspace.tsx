import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { DocumentTypeIcon } from '../components/DocumentTypeIcon'
import {
  ArrowLeftIcon,
  ChatBubbleIcon,
  CopyIcon,
  FolderOpenIcon,
  LinkIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon,
  UsersIcon
} from '../components/Icons'
import ProjectLiveBar from '../components/ProjectLiveBar'
import { useAppDialog } from '../hooks/useAppDialog'
import { useChatOutlet } from '../hooks/useChatOutlet'
import * as chatApi from '../services/chatApi'
import SkillRichText from '../skills/SkillRichText'
import type {
  InviteUserCandidate,
  ProjectFolder,
  ProjectItem,
  ProjectMember,
  ProjectPresence
} from '../types'

const PRESENCE_POLL_MS = 5000
const HEARTBEAT_MS = 10000
const DOCS_POLL_MS = 5000

function projectShareUrl(projectId: number) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  return `${window.location.origin}${base}/projects/${projectId}`
}

/** route: /projects/:projectId — ห้องทำงานกลุ่ม: แชท + ไฟล์ + ผู้ร่วม + สถานะสด */
function ProjectWorkspace() {
  const { chat, auth, openChatSession, openDocument, triggerProjectFileInput, openPrompt } =
    useChatOutlet()
  const dialog = useAppDialog()
  const { projectId } = useParams()
  const navigate = useNavigate()
  const [newChatText, setNewChatText] = useState('')
  const [subTab, setSubTab] = useState<'chats' | 'sources' | 'people'>('chats')
  const [isCreating, setIsCreating] = useState(false)
  const [members, setMembers] = useState<ProjectMember[]>([])
  const [presence, setPresence] = useState<ProjectPresence[]>([])
  const [membersLoading, setMembersLoading] = useState(false)
  const [inviteQuery, setInviteQuery] = useState('')
  const [inviteResults, setInviteResults] = useState<InviteUserCandidate[]>([])
  const [inviteSearching, setInviteSearching] = useState(false)
  const [selectedIds, setSelectedIds] = useState<number[]>([])
  const [inviteBusy, setInviteBusy] = useState(false)
  const [collabApiMissing, setCollabApiMissing] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)
  const [accessDenied, setAccessDenied] = useState('')
  const [resolvedProject, setResolvedProject] = useState<ProjectItem | null>(null)
  const [currentFolderId, setCurrentFolderId] = useState<number | null>(null)
  const searchAbortRef = useRef<AbortController | null>(null)

  const listed = chat.projects.find((p) => String(p.id) === projectId) || null
  const project = listed || resolvedProject
  const docs = project ? chat.projectDocs[project.id] || [] : []
  const folders: ProjectFolder[] = project ? chat.projectFolders[project.id] || [] : []
  const currentFolder = currentFolderId
    ? folders.find((folder) => folder.id === currentFolderId) || null
    : null
  const childFolders = folders.filter((folder) => (folder.parent_id ?? null) === currentFolderId)
  const visibleDocs = docs.filter((doc) => (doc.folderId ?? null) === currentFolderId)
  const isOwner = project?.is_owner !== false && project?.role !== 'collaborator'
  const numericId = Number(projectId)

  const loadMembers = useCallback(async () => {
    if (!project || collabApiMissing) return
    setMembersLoading(true)
    try {
      setMembers(await chatApi.listProjectMembers(project.id))
    } catch (err) {
      if (chatApi.isEndpointMissing(err)) {
        setCollabApiMissing(true)
        return
      }
      console.error(err)
    } finally {
      setMembersLoading(false)
    }
  }, [project?.id, collabApiMissing])

  const loadPresence = useCallback(async () => {
    if (!project || collabApiMissing) return
    try {
      setPresence(await chatApi.listProjectPresence(project.id))
    } catch (err) {
      if (chatApi.isEndpointMissing(err)) setCollabApiMissing(true)
    }
  }, [project?.id, collabApiMissing])

  const beat = useCallback(async () => {
    if (!project || collabApiMissing) return
    const activity = subTab === 'sources' ? 'files' : 'viewing'
    const detail =
      subTab === 'chats'
        ? 'ดูห้องแชท'
        : subTab === 'sources'
          ? 'ดูไฟล์'
          : 'ดูสมาชิกกลุ่ม'
    try {
      await chatApi.upsertProjectPresence(project.id, activity, detail)
    } catch (err) {
      if (chatApi.isEndpointMissing(err)) setCollabApiMissing(true)
    }
  }, [project?.id, subTab, collabApiMissing])

  useEffect(() => {
    setCollabApiMissing(false)
    setAccessDenied('')
    setResolvedProject(null)
    setPresence([])
    setMembers([])
    setCurrentFolderId(null)
  }, [projectId])

  // เปิดจากลิงก์แชร์ — ถ้ายังไม่อยู่ในรายการ bootstrap ให้ถาม API (เฉพาะสมาชิกกลุ่ม)
  useEffect(() => {
    if (!chat.isInitialized || listed || !Number.isFinite(numericId) || numericId <= 0) return
    let cancelled = false
    ;(async () => {
      try {
        const row = await chatApi.getProject(numericId)
        if (cancelled) return
        setResolvedProject(row)
        await chat.reloadBootstrap()
      } catch (err) {
        if (cancelled) return
        if (chatApi.isEndpointMissing(err)) {
          setAccessDenied('ไม่พบโปรเจกต์นี้ หรือเซิร์ฟเวอร์ยังไม่อัปเดต')
          return
        }
        const detail =
          (err as { response?: { data?: { detail?: string }; status?: number } })?.response?.data
            ?.detail || 'โปรเจกต์นี้เป็นกลุ่มเฉพาะผู้ที่ถูกเชิญเท่านั้น'
        setAccessDenied(String(detail))
      }
    })()
    return () => {
      cancelled = true
    }
  }, [chat.isInitialized, listed, numericId])

  useEffect(() => {
    if (!project) return
    void chat.loadProjectDocuments(project.id)
    void loadMembers()
  }, [project?.id])

  // สมาชิกทุกคนเห็นไฟล์ชุดเดียวกัน — รีเฟรชเป็นระยะตอนอยู่แท็บไฟล์
  useEffect(() => {
    if (!project || subTab !== 'sources') return
    void chat.loadProjectDocuments(project.id, { quiet: true })
    const poll = window.setInterval(() => {
      void chat.loadProjectDocuments(project.id, { quiet: true })
    }, DOCS_POLL_MS)
    return () => window.clearInterval(poll)
  }, [project?.id, subTab])

  useEffect(() => {
    if (!project || collabApiMissing) return
    void beat()
    void loadPresence()
    const heart = window.setInterval(() => void beat(), HEARTBEAT_MS)
    const poll = window.setInterval(() => void loadPresence(), PRESENCE_POLL_MS)
    return () => {
      window.clearInterval(heart)
      window.clearInterval(poll)
    }
  }, [project?.id, beat, loadPresence, collabApiMissing])

  useEffect(() => {
    if (!project || !isOwner || subTab !== 'people' || collabApiMissing) return
    const q = inviteQuery.trim()
    searchAbortRef.current?.abort()
    if (q.length < 1) {
      setInviteResults([])
      setInviteSearching(false)
      return
    }
    const controller = new AbortController()
    searchAbortRef.current = controller
    setInviteSearching(true)
    const timer = window.setTimeout(() => {
      void chatApi
        .searchProjectInviteUsers(project.id, q, controller.signal)
        .then((rows) => {
          if (!controller.signal.aborted) setInviteResults(rows)
        })
        .catch((err) => {
          if (chatApi.isRequestCanceled(err)) return
          if (chatApi.isEndpointMissing(err)) {
            setCollabApiMissing(true)
            return
          }
          console.error(err)
        })
        .finally(() => {
          if (!controller.signal.aborted) setInviteSearching(false)
        })
    }, 250)
    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [inviteQuery, project?.id, isOwner, subTab, collabApiMissing])

  if (!chat.isInitialized) {
    return (
      <div className="chat-history-loading">
        <div className="typing-dot-container">
          <span className="typing-dot"></span>
          <span className="typing-dot"></span>
          <span className="typing-dot"></span>
        </div>
        <span className="chat-loading-text">กำลังโหลดโปรเจกต์...</span>
      </div>
    )
  }

  if (accessDenied) {
    return (
      <div className="project-workspace">
        <button type="button" className="workspace-back-btn" onClick={() => navigate('/projects')}>
          <ArrowLeftIcon />
          <span>กลับไปรายการโปรเจกต์</span>
        </button>
        <div className="join-project-card">
          <span className="workspace-title-icon"><FolderOpenIcon /></span>
          <h1 className="join-project-title">เข้ากลุ่มโปรเจกต์ไม่ได้</h1>
          <p className="join-project-error">{accessDenied}</p>
          <p className="join-project-status">
            โปรเจกต์นี้เป็นแบบกลุ่ม — เปิดได้เฉพาะหัวหน้าโครงการและผู้ที่ถูกแอดเข้าแล้ว
          </p>
          <button type="button" className="btn-pill-primary" onClick={() => navigate('/projects')}>
            กลับไปรายการโปรเจกต์
          </button>
        </div>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="chat-history-loading">
        <div className="typing-dot-container">
          <span className="typing-dot"></span>
          <span className="typing-dot"></span>
          <span className="typing-dot"></span>
        </div>
        <span className="chat-loading-text">กำลังเปิดโปรเจกต์...</span>
      </div>
    )
  }

  const sessions = chat.projectSessions[project.id] || []
  const shareUrl = projectShareUrl(project.id)

  const createChat = async (rawName?: string, initialMessage?: string) => {
    if (isCreating) return
    const name = String(rawName || '').trim() || 'แชทใหม่'
    setIsCreating(true)
    try {
      await chat.createProjectSession(project.id, name, initialMessage)
    } finally {
      setIsCreating(false)
    }
  }

  const handleCreateFromInput = () => {
    const text = newChatText.trim()
    if (!text) return
    setNewChatText('')
    void createChat(text, text)
  }

  const toggleSelected = (id: number, alreadyMember: boolean) => {
    if (alreadyMember) return
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const copyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopiedLink(true)
      window.setTimeout(() => setCopiedLink(false), 2000)
    } catch {
      await dialog.alert({ title: 'คัดลอกลิงก์', message: shareUrl })
    }
  }

  const addSelectedMembers = async () => {
    if (!selectedIds.length || inviteBusy) return
    setInviteBusy(true)
    try {
      const result = await chatApi.addProjectMembers(project.id, selectedIds)
      setSelectedIds([])
      setInviteQuery('')
      setInviteResults([])
      await loadMembers()
      await chat.reloadBootstrap()
      if (result.added.length === 0) {
        await dialog.alert({
          title: 'ไม่ได้เพิ่มใคร',
          message: 'คนที่เลือกเป็นผู้ร่วมอยู่แล้ว หรือไม่พบบัญชีในระบบ'
        })
      }
    } catch (err) {
      console.error(err)
      await dialog.alert({
        title: 'เพิ่มผู้ร่วมไม่สำเร็จ',
        message: 'ลองใหม่อีกครั้ง หรือตรวจว่าเป็นหัวหน้าโครงการ'
      })
    } finally {
      setInviteBusy(false)
    }
  }

  return (
    <div className="project-workspace">
      <header className="workspace-head">
        <button
          type="button"
          className="workspace-back-btn"
          onClick={() => navigate('/projects')}
        >
          <ArrowLeftIcon />
          <span>กลับไปรายการโปรเจกต์</span>
        </button>

        <div className="workspace-title">
          <span className="workspace-title-icon"><FolderOpenIcon /></span>
          <span className="workspace-title-text">{project.name}</span>
        </div>

        <div className="workspace-title-meta">
          <span className="project-role-badge sm muted">กลุ่ม</span>
          {!isOwner && <span className="project-role-badge">ผู้ร่วม</span>}
          <button
            type="button"
            className="btn-pill-secondary sm"
            onClick={() => void copyShareLink()}
            title="คัดลอกลิงก์โปรเจกต์สำหรับสมาชิกกลุ่ม"
          >
            <LinkIcon />
            {copiedLink ? 'คัดลอกแล้ว' : 'แชร์ลิงก์'}
          </button>
          {isOwner && (
            <button
              type="button"
              className="btn-pill-secondary sm"
              onClick={() =>
                openPrompt({
                  title: 'เปลี่ยนชื่อโปรเจกต์',
                  placeholder: 'พิมพ์ชื่อโปรเจกต์ใหม่',
                  value: project.name,
                  onConfirm: (name) => {
                    void chat.updateProject(project.id, name)
                  }
                })
              }
            >
              เปลี่ยนชื่อ
            </button>
          )}
          {!collabApiMissing && (
            <ProjectLiveBar
              presence={presence}
              selfDisplayName={auth.welcome?.full_name || auth.user?.full_name || undefined}
            />
          )}
        </div>
      </header>

      <div className="workspace-new-chat ui-search-field">
        <span className="ui-search-field__icon"><PlusIcon /></span>
        <input
          type="text"
          placeholder="ตั้งชื่อห้องแชทใหม่ แล้วกด Enter"
          value={newChatText}
          onChange={(e) => setNewChatText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== 'Enter') return
            handleCreateFromInput()
          }}
          disabled={isCreating}
          className="ui-search-field__input"
          autoComplete="off"
        />
        <button
          type="button"
          className="workspace-new-chat-submit"
          disabled={isCreating || !newChatText.trim()}
          onClick={handleCreateFromInput}
        >
          สร้างแชท
        </button>
      </div>

      <div className="workspace-tabs">
        <button
          type="button"
          className={`workspace-tab ${subTab === 'chats' ? 'active' : ''}`}
          onClick={() => setSubTab('chats')}
        >
          ห้องแชท ({sessions.length})
        </button>
        <button
          type="button"
          className={`workspace-tab ${subTab === 'sources' ? 'active' : ''}`}
          onClick={() => setSubTab('sources')}
        >
          ไฟล์ในโปรเจกต์ ({docs.length})
        </button>
        <button
          type="button"
          className={`workspace-tab ${subTab === 'people' ? 'active' : ''}`}
          onClick={() => {
            setSubTab('people')
            void loadMembers()
          }}
        >
          กลุ่ม ({members.length || project.member_count || 1})
        </button>
      </div>

      <div className="workspace-tab-content">
        {subTab === 'chats' ? (
          sessions.length === 0 ? (
            <div className="workspace-empty">
              <div className="workspace-empty-title">ยังไม่มีห้องแชท</div>
              <div className="workspace-empty-desc">
                สมาชิกในกลุ่มเห็นห้องแชทและไฟล์ชุดเดียวกัน
              </div>
              <button
                type="button"
                className="btn-pill-primary"
                disabled={isCreating}
                onClick={() => void createChat('แชทใหม่')}
              >
                สร้างห้องแชทแรก
              </button>
            </div>
          ) : (
            <div className="workspace-chat-list">
              {sessions.map((sess) => (
                <div
                  key={sess.id}
                  onClick={() => {
                    void chatApi.upsertProjectPresence(project.id, 'chatting', sess.name)
                    openChatSession(sess)
                  }}
                  className="workspace-chat-item dropdown-item-hover"
                >
                  <span className="workspace-chat-icon"><ChatBubbleIcon /></span>
                  <span className="workspace-chat-copy">
                    <span className="workspace-chat-name" title={sess.name}>
                      <SkillRichText text={sess.name} mode="title" />
                    </span>
                    <span
                      className={`workspace-chat-folder ${
                        sess.context_folder_name ? 'is-bound' : 'is-all'
                      }`}
                      title={
                        sess.context_folder_name
                          ? `ห้องนี้จำกัดใช้โฟลเดอร์ «${sess.context_folder_name}»`
                          : 'ห้องนี้ใช้ไฟล์โปรเจกต์ทั้งหมด'
                      }
                    >
                      {sess.context_folder_name
                        ? `โฟลเดอร์ · ${sess.context_folder_name}`
                        : 'ไฟล์ทั้งหมด'}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      void dialog
                        .confirm({
                          title: 'ลบห้องแชท',
                          message: `ลบห้องแชท “${sess.name}” หรือไม่?`,
                          confirmLabel: 'ลบ',
                          danger: true
                        })
                        .then((ok) => {
                          if (ok) void chat.deleteSession(sess.id)
                        })
                    }}
                    className="icon-btn delete-project-btn-hover"
                    title="ลบห้องแชท"
                  >
                    <TrashIcon />
                  </button>
                </div>
              ))}
            </div>
          )
        ) : subTab === 'sources' ? (
          <div className="workspace-sources">
            <div className="workspace-sources-header">
              <div className="workspace-sources-copy">
                <span className="workspace-sources-label">
                  {currentFolder ? currentFolder.name : 'ไฟล์ในโปรเจกต์'}
                </span>
                <span className="workspace-sources-hint">
                  สมาชิกทุกคนอัปโหลดและเห็นไฟล์ชุดนี้ร่วมกัน — ใช้ได้ทุกห้องแชทในโปรเจกต์
                </span>
              </div>
              <div className="workspace-sources-actions">
                <button
                  type="button"
                  className="workspace-sources-add is-secondary"
                  onClick={() => {
                    openPrompt({
                      title: currentFolder
                        ? `สร้างโฟลเดอร์ใน “${currentFolder.name}”`
                        : 'สร้างโฟลเดอร์ในโปรเจกต์',
                      placeholder: 'ชื่อโฟลเดอร์ เช่น แบบฟอร์ม / เอกสารอ้างอิง',
                      value: '',
                      onConfirm: (name) => {
                        void chat.createProjectFolder(project.id, name, currentFolderId)
                      }
                    })
                  }}
                  title="สร้างโฟลเดอร์"
                >
                  <FolderOpenIcon />
                  สร้างโฟลเดอร์
                </button>
                <button
                  type="button"
                  className="workspace-sources-add"
                  onClick={() => triggerProjectFileInput(project.id, currentFolderId)}
                  title="เพิ่มไฟล์เข้าโปรเจกต์ — สมาชิกทุกคนอัปได้"
                >
                  <PlusIcon />
                  เพิ่มไฟล์
                </button>
              </div>
            </div>

            <div className="workspace-folder-bar">
              <button
                type="button"
                className={`workspace-folder-crumb ${currentFolderId == null ? 'is-here' : ''}`}
                onClick={() => setCurrentFolderId(null)}
              >
                รากโปรเจกต์
              </button>
              {currentFolder && (
                <>
                  <span className="workspace-folder-sep">/</span>
                  <span className="workspace-folder-crumb is-here">{currentFolder.name}</span>
                  <button
                    type="button"
                    className="workspace-folder-action"
                    onClick={() => {
                      openPrompt({
                        title: 'เปลี่ยนชื่อโฟลเดอร์',
                        placeholder: 'ชื่อโฟลเดอร์ใหม่',
                        value: currentFolder.name,
                        onConfirm: (name) => {
                          void chat.renameProjectFolder(project.id, currentFolder.id, name)
                        }
                      })
                    }}
                  >
                    เปลี่ยนชื่อ
                  </button>
                  <button
                    type="button"
                    className="workspace-folder-action is-danger"
                    onClick={() => {
                      void dialog
                        .confirm({
                          title: 'ลบโฟลเดอร์',
                          message: `ลบโฟลเดอร์ “${currentFolder.name}” หรือไม่? ไฟล์ข้างในจะย้ายกลับรากโปรเจกต์`,
                          confirmLabel: 'ลบโฟลเดอร์',
                          danger: true
                        })
                        .then((ok) => {
                          if (!ok) return
                          void chat.deleteProjectFolder(project.id, currentFolder.id).then(() => {
                            setCurrentFolderId(null)
                          })
                        })
                    }}
                  >
                    ลบโฟลเดอร์
                  </button>
                </>
              )}
            </div>

            {chat.isProjectDocsLoading && docs.length === 0 && folders.length === 0 ? (
              <div className="workspace-empty workspace-sources-empty">
                <div className="workspace-empty-desc">กำลังโหลดไฟล์...</div>
              </div>
            ) : childFolders.length === 0 && visibleDocs.length === 0 ? (
              <div className="workspace-empty workspace-sources-empty">
                <div className="workspace-empty-title">
                  {currentFolder ? 'โฟลเดอร์นี้ว่าง' : 'ยังไม่มีไฟล์'}
                </div>
                <div className="workspace-empty-desc">
                  {currentFolder
                    ? 'อัปโหลด Word หรือ PDF เข้าโฟลเดอร์นี้ — สมาชิกกลุ่มและทุกห้องแชทเห็นร่วมกัน'
                    : 'สร้างโฟลเดอร์หรืออัปโหลดไฟล์งานของโปรเจกต์นี้ได้เลย สมาชิกทุกคนเห็นและใช้ร่วมกัน'}
                </div>
                <div className="workspace-sources-empty-actions">
                  <button
                    type="button"
                    className="btn-pill-secondary"
                    onClick={() => {
                      openPrompt({
                        title: 'สร้างโฟลเดอร์ในโปรเจกต์',
                        placeholder: 'ชื่อโฟลเดอร์',
                        value: '',
                        onConfirm: (name) => {
                          void chat.createProjectFolder(project.id, name, currentFolderId)
                        }
                      })
                    }}
                  >
                    สร้างโฟลเดอร์
                  </button>
                  <button
                    type="button"
                    className="btn-pill-primary"
                    onClick={() => triggerProjectFileInput(project.id, currentFolderId)}
                  >
                    อัปโหลดไฟล์
                  </button>
                </div>
              </div>
            ) : (
              <div className="workspace-file-grid">
                {childFolders.map((folder) => (
                  <div
                    key={`folder-${folder.id}`}
                    onClick={() => setCurrentFolderId(folder.id)}
                    className="workspace-file-item is-folder dropdown-item-hover"
                  >
                    <span className="workspace-folder-icon"><FolderOpenIcon /></span>
                    <span className="workspace-file-meta">
                      <span className="workspace-file-name">{folder.name}</span>
                      <span className="workspace-file-sub">
                        {folder.file_count || 0} ไฟล์
                        {folder.created_by_name ? ` · สร้างโดย ${folder.created_by_name}` : ''}
                      </span>
                    </span>
                  </div>
                ))}
                {visibleDocs.map((doc) => (
                  <div
                    key={doc.filename}
                    onClick={() => openDocument(doc)}
                    className="workspace-file-item dropdown-item-hover"
                  >
                    <DocumentTypeIcon filename={doc.filename} />
                    <span className="workspace-file-meta">
                      <span className="workspace-file-name">{doc.filename}</span>
                      {doc.uploadedByName && (
                        <span className="workspace-file-sub">อัปโดย {doc.uploadedByName}</span>
                      )}
                    </span>
                    {folders.length > 0 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          const choices = [
                            { id: null as number | null, label: 'รากโปรเจกต์' },
                            ...folders.map((folder) => ({
                              id: folder.id as number | null,
                              label: folder.name
                            }))
                          ].filter((row) => row.id !== currentFolderId)
                          openPrompt({
                            title: `ย้าย “${doc.filename}” ไปโฟลเดอร์`,
                            placeholder: 'พิมพ์ชื่อโฟลเดอร์ หรือ รากโปรเจกต์',
                            value: '',
                            onConfirm: (value) => {
                              const needle = value.trim().toLowerCase()
                              const hit =
                                choices.find((row) => row.label.toLowerCase() === needle) ||
                                choices.find((row) => row.label.toLowerCase().includes(needle))
                              if (!hit) {
                                void dialog.alert({
                                  title: 'ไม่พบโฟลเดอร์',
                                  message: `พิมพ์ชื่อโฟลเดอร์ให้ตรง เช่น ${choices
                                    .map((row) => row.label)
                                    .join(', ')}`
                                })
                                return
                              }
                              void chat.moveProjectDocument(project.id, doc.filename, hit.id)
                            }
                          })
                        }}
                        className="icon-btn sm"
                        title="ย้ายไปโฟลเดอร์"
                      >
                        <FolderOpenIcon />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        void dialog
                          .confirm({
                            title: 'ลบไฟล์',
                            message: `ลบไฟล์ “${doc.filename}” จากโปรเจกต์หรือไม่?`,
                            confirmLabel: 'ลบ',
                            danger: true
                          })
                          .then((ok) => {
                            if (ok) void chat.deleteProjectDocument(project.id, doc.filename)
                          })
                      }}
                      className="icon-btn sm delete-project-btn-hover"
                      title="ลบไฟล์"
                    >
                      <TrashIcon />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="workspace-people">
            {collabApiMissing && (
              <div className="share-panel">
                <div className="share-panel-title">เซิร์ฟเวอร์ยังไม่อัปเดต API ผู้ร่วม</div>
                <div className="share-panel-hint">
                  ให้คัดลอก backend ล่าสุดไปเซิร์ฟเวอร์ แล้วรัน{' '}
                  <code>backend\sync-collab-api.cmd</code>
                </div>
              </div>
            )}

            {!collabApiMissing && (
              <div className="share-panel">
                <div className="share-panel-header">
                  <span className="share-panel-icon"><LinkIcon /></span>
                  <div>
                    <div className="share-panel-title">ลิงก์โปรเจกต์กลุ่ม</div>
                    <div className="share-panel-hint">
                      ส่งให้สมาชิกที่ถูกแอดแล้วเพื่อเปิดโปรเจกต์นี้ — คนนอกกลุ่มเปิดไม่ได้
                    </div>
                  </div>
                </div>
                <div className="share-panel-row">
                  <input className="share-link-input" readOnly value={shareUrl} />
                  <button
                    type="button"
                    className="btn-pill-primary sm"
                    onClick={() => void copyShareLink()}
                  >
                    <CopyIcon />
                    {copiedLink ? 'คัดลอกแล้ว' : 'คัดลอก'}
                  </button>
                </div>
              </div>
            )}

            {isOwner && !collabApiMissing && (
              <div className="share-panel">
                <div className="share-panel-header">
                  <span className="share-panel-icon"><UsersIcon /></span>
                  <div>
                    <div className="share-panel-title">แอดสมาชิกเข้ากลุ่ม</div>
                    <div className="share-panel-hint">
                      ค้นหาจากชื่อหรืออีเมลของบัญชีในระบบ แล้วติ๊กเลือก — เฉพาะคนที่แอดแล้วถึงจะเปิดลิงก์ได้
                    </div>
                  </div>
                </div>

                <div className="ui-search-field invite-search">
                  <span className="ui-search-field__icon"><SearchIcon /></span>
                  <input
                    type="search"
                    className="ui-search-field__input"
                    placeholder="ค้นหาชื่อ หรืออีเมล..."
                    value={inviteQuery}
                    onChange={(e) => setInviteQuery(e.target.value)}
                    autoComplete="off"
                  />
                </div>

                {inviteQuery.trim() && (
                  <div className="invite-results">
                    {inviteSearching ? (
                      <div className="workspace-empty-desc">กำลังค้นหา...</div>
                    ) : inviteResults.length === 0 ? (
                      <div className="workspace-empty-desc">
                        ไม่พบบัญชีในระบบที่ตรงกับ “{inviteQuery.trim()}”
                      </div>
                    ) : (
                      inviteResults.map((row) => {
                        const checked = selectedIds.includes(row.id)
                        return (
                          <label
                            key={row.id}
                            className={`invite-row ${row.already_member ? 'disabled' : ''} ${checked ? 'selected' : ''}`}
                          >
                            <input
                              type="checkbox"
                              checked={checked || row.already_member}
                              disabled={row.already_member}
                              onChange={() => toggleSelected(row.id, row.already_member)}
                            />
                            <span className="people-avatar">{(row.name || '?').slice(0, 1)}</span>
                            <span className="people-row-text">
                              <span className="people-name">{row.name}</span>
                              <span className="people-meta">
                                {row.email || 'ไม่มีอีเมล'}
                                {row.username ? ` · @${row.username}` : ''}
                                {row.already_member ? ' · อยู่ในกลุ่มแล้ว' : ''}
                              </span>
                            </span>
                          </label>
                        )
                      })
                    )}
                  </div>
                )}

                <button
                  type="button"
                  className="btn-pill-primary"
                  disabled={inviteBusy || selectedIds.length === 0}
                  onClick={() => void addSelectedMembers()}
                >
                  {inviteBusy
                    ? 'กำลังเพิ่ม...'
                    : selectedIds.length
                      ? `แอด ${selectedIds.length} คนเข้ากลุ่ม`
                      : 'เลือกคนแล้วกดแอด'}
                </button>
              </div>
            )}

            <div className="people-section">
              <div className="people-section-title">
                <UsersIcon />
                <span>สมาชิกในกลุ่ม</span>
              </div>
              {membersLoading && members.length === 0 ? (
                <div className="workspace-empty-desc">กำลังโหลด...</div>
              ) : (
                <div className="people-list">
                  {members.map((m) => {
                    const live = presence.find((p) => p.user_id === m.user_id)
                    const isSelf = auth.user && auth.user.id === m.user_id
                    const displayName = isSelf
                      ? (
                          auth.welcome?.full_name ||
                          auth.user?.full_name ||
                          m.name
                        )
                      : m.name
                    const liveText = live
                      ? (live.detail || live.label || 'ออนไลน์')
                      : 'ออฟไลน์'
                    return (
                      <div key={m.user_id} className={`people-row ${live ? 'live' : ''}`}>
                        <div className="people-row-main">
                          <span className={`people-avatar ${live ? 'online' : ''}`}>
                            {(displayName || '?').slice(0, 1)}
                          </span>
                          <div className="people-row-text">
                            <span className="people-name">
                              {displayName}
                              {isSelf ? ' (คุณ)' : ''}
                            </span>
                            <span className="people-meta">
                              {m.role === 'owner' ? 'หัวหน้าโครงการ' : 'ผู้ร่วม'}
                              {m.email ? ` · ${m.email}` : ''}
                              {` · ${liveText}`}
                            </span>
                          </div>
                        </div>
                        {isOwner && m.role !== 'owner' && (
                          <button
                            type="button"
                            className="icon-btn sm delete-project-btn-hover"
                            title="ลบออกจากกลุ่ม"
                            onClick={() => {
                              void dialog
                                .confirm({
                                  title: 'ลบออกจากกลุ่ม',
                                  message: `ลบ “${m.name}” ออกจากโปรเจกต์นี้หรือไม่?`,
                                  confirmLabel: 'ลบ',
                                  danger: true
                                })
                                .then(async (ok) => {
                                  if (!ok) return
                                  await chatApi.removeProjectMember(project.id, m.user_id)
                                  await loadMembers()
                                  await chat.reloadBootstrap()
                                })
                            }}
                          >
                            <TrashIcon />
                          </button>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProjectWorkspace
