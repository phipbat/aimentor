import { useEffect, useRef, useState } from 'react'
import { useAppDialog } from '../hooks/useAppDialog'
import type { ChatSession, ProjectItem, ViewName } from '../types'
import {
  AimentorLogo,
  ChatBubbleIcon,
  ChevronDownIcon,
  FolderOpenIcon,
  GlobeIcon,
  HelpIcon,
  LogoutIcon,
  NewChatIcon,
  PlusIcon,
  ProjectsIcon,
  SearchIcon,
  SettingsIcon,
  SidebarToggleIcon,
  TrashIcon
} from './Icons'
import LanguageModal from './LanguageModal'
import SkillRichText from '../skills/SkillRichText'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  currentView: ViewName
  activeProject: ProjectItem | null
  activeSession: ChatSession | null
  projects: ProjectItem[]
  projectSessions: Record<number, ChatSession[]>
  filteredNormalSessions: ChatSession[]
  userName: string
  userEmail?: string | null
  onNewChat: () => void
  onOpenSearch: () => void
  onOpenProjectsDashboard: () => void
  onSelectProject: (project: ProjectItem) => void
  onOpenSettings: () => void
  onOpenHelp: () => void
  onCreateProjectSession: (projectId: number) => void
  onSelectSession: (session: ChatSession) => void
  onDeleteSession: (sessionId: number) => void
  onLogout: () => void
}

function Sidebar({
  isOpen,
  onClose,
  currentView,
  activeProject,
  activeSession,
  projects,
  projectSessions,
  filteredNormalSessions,
  userName,
  userEmail,
  onNewChat,
  onOpenSearch,
  onOpenProjectsDashboard,
  onSelectProject,
  onOpenSettings,
  onOpenHelp,
  onCreateProjectSession,
  onSelectSession,
  onDeleteSession,
  onLogout
}: SidebarProps) {
  const dialog = useAppDialog()
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [isLanguageOpen, setIsLanguageOpen] = useState(false)
  const footerRef = useRef<HTMLDivElement>(null)

  // คลิกที่อื่นหรือกด Escape แล้วให้เมนูปิด
  useEffect(() => {
    if (!isUserMenuOpen) return

    const handlePointerDown = (event: MouseEvent) => {
      if (!footerRef.current?.contains(event.target as Node)) {
        setIsUserMenuOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsUserMenuOpen(false)
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isUserMenuOpen])

  /** ปิดเมนูก่อนเสมอ ไม่งั้นมันจะค้างเปิดอยู่หลังเปลี่ยนหน้า */
  const runAndClose = (action: () => void) => () => {
    setIsUserMenuOpen(false)
    action()
  }

  // ถ้ากำลังอยู่ในบริบทของโปรเจกต์ ให้ sidebar แสดงห้องแชทของโปรเจกต์นั้นแทนห้องปกติ
  const sidebarProjectId =
    currentView === 'project_workspace' && activeProject
      ? activeProject.id
      : currentView === 'chat' && activeSession?.project_id
        ? activeSession.project_id
        : null

  const sessions =
    sidebarProjectId !== null
      ? projectSessions[sidebarProjectId] || []
      : currentView === 'projects_dashboard'
        ? []
        : filteredNormalSessions

  const emptyMessage =
    sidebarProjectId !== null
      ? 'ยังไม่มีห้องแชทในโปรเจกต์นี้'
      : currentView === 'projects_dashboard'
        ? 'เลือกโปรเจกต์เพื่อดูห้องแชท'
        : 'ยังไม่มีประวัติการแชท'

  return (
    <aside className={`sidebar ${isOpen ? '' : 'collapsed'}`}>
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <AimentorLogo />
          <span className="sidebar-brand-name">AI Mentor</span>
        </div>
        <button className="sidebar-toggle-btn" onClick={onClose}>
          <SidebarToggleIcon />
        </button>
      </div>

      <div className="sidebar-menu">
        <button type="button" className="sidebar-nav-btn" onClick={onNewChat}>
          <span className="menu-icon"><NewChatIcon /></span>
          แชทใหม่
        </button>

        <button
          type="button"
          className="sidebar-nav-btn"
          onClick={onOpenSearch}
          title="ค้นหาบทสนทนา"
        >
          <span className="menu-icon"><SearchIcon /></span>
          ค้นหาบทสนทนา
        </button>

        <button
          type="button"
          className={`sidebar-nav-btn ${currentView === 'projects_dashboard' || currentView === 'project_workspace' ? 'active' : ''}`}
          onClick={onOpenProjectsDashboard}
          title="โปรเจกต์"
        >
          <span className="menu-icon"><ProjectsIcon /></span>
          โปรเจกต์
        </button>

        <div className="projects-section">
          <div className="projects-header">
            <span className="projects-title">
              {currentView === 'projects_dashboard'
                ? 'รายการโปรเจกต์'
                : sidebarProjectId !== null
                  ? 'แชทในโปรเจกต์'
                  : 'บทสนทนา'}
            </span>
            {sidebarProjectId !== null && (
              <button
                type="button"
                className="add-project-btn"
                onClick={() => onCreateProjectSession(sidebarProjectId)}
                title="สร้างแชทใหม่ในโปรเจกต์"
              >
                <PlusIcon />
              </button>
            )}
          </div>

          <div className="projects-list">
            {currentView === 'projects_dashboard' ? (
              <>
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className={`project-item ${activeProject?.id === project.id ? 'active' : ''}`}
                    onClick={() => onSelectProject(project)}
                  >
                    <span className="project-icon"><FolderOpenIcon /></span>
                    <span className="project-name" title={project.name}>{project.name}</span>
                  </div>
                ))}
                {projects.length === 0 && (
                  <div className="no-projects-found">ยังไม่มีโปรเจกต์ — กดสร้างในหน้าหลัก</div>
                )}
              </>
            ) : (
              <>
                {sessions.map((sess) => (
                  <div
                    key={sess.id}
                    className={`project-item ${activeSession?.id === sess.id ? 'active' : ''}`}
                    onClick={() => onSelectSession(sess)}
                  >
                    <span className="project-icon"><ChatBubbleIcon /></span>
                    <span className="project-session-copy">
                      <span className="project-name" title={sess.name}>
                        <SkillRichText text={sess.name} mode="title" />
                      </span>
                      {sess.project_id != null && (
                        <span
                          className={`project-session-folder ${
                            sess.context_folder_name ? 'is-bound' : 'is-all'
                          }`}
                          title={
                            sess.context_folder_name
                              ? `จำกัดโฟลเดอร์ «${sess.context_folder_name}»`
                              : 'ใช้ไฟล์โปรเจกต์ทั้งหมด'
                          }
                        >
                          {sess.context_folder_name
                            ? `โฟลเดอร์ · ${sess.context_folder_name}`
                            : 'ไฟล์ทั้งหมด'}
                        </span>
                      )}
                    </span>
                    <button
                      type="button"
                      className="delete-project-btn"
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
                            if (ok) onDeleteSession(sess.id)
                          })
                      }}
                      title="ลบห้องแชท"
                    >
                      <TrashIcon />
                    </button>
                  </div>
                ))}
                {sessions.length === 0 && emptyMessage && (
                  <div className="no-projects-found">{emptyMessage}</div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <div className="sidebar-footer" ref={footerRef}>
        {isUserMenuOpen && (
          <div className="user-menu" role="menu">
            <div className="user-menu-profile-header">
              <div className="user-menu-name">{userName}</div>
              {userEmail && <div className="user-menu-email">{userEmail}</div>}
            </div>

            <button
              type="button"
              role="menuitem"
              className={`user-menu-item ${currentView === 'settings' ? 'active' : ''}`}
              onClick={runAndClose(onOpenSettings)}
            >
              <span className="menu-icon"><SettingsIcon /></span>
              <span className="menu-label">การตั้งค่า</span>
            </button>

            <button
              type="button"
              role="menuitem"
              className="user-menu-item"
              onClick={runAndClose(() => setIsLanguageOpen(true))}
            >
              <span className="menu-icon"><GlobeIcon /></span>
              <span className="menu-label">ภาษา</span>
              <span className="menu-arrow">›</span>
            </button>

            <button
              type="button"
              role="menuitem"
              className={`user-menu-item ${currentView === 'help' ? 'active' : ''}`}
              onClick={runAndClose(onOpenHelp)}
            >
              <span className="menu-icon"><HelpIcon /></span>
              <span className="menu-label">ช่วยเหลือและแนะนำ</span>
            </button>

            <div className="user-menu-divider" />

            <button
              type="button"
              role="menuitem"
              className="user-menu-item danger"
              onClick={runAndClose(() => {
                void dialog
                  .confirm({
                    title: 'ออกจากระบบ',
                    message: 'คุณต้องการออกจากระบบ AI Mentor ใช่หรือไม่?',
                    confirmLabel: 'ออกจากระบบ',
                    danger: true
                  })
                  .then((ok) => {
                    if (ok) onLogout()
                  })
              })}
            >
              <span className="menu-icon"><LogoutIcon /></span>
              <span className="menu-label">ออกจากระบบ</span>
            </button>
          </div>
        )}

        <button
          type="button"
          className={`sidebar-user ${isUserMenuOpen ? 'open' : ''}`}
          onClick={() => setIsUserMenuOpen((open) => !open)}
          aria-haspopup="menu"
          aria-expanded={isUserMenuOpen}
        >
          <span className="sidebar-user-avatar">{userName.charAt(0).toUpperCase()}</span>
          <span className="sidebar-user-name" title={userName}>{userName}</span>
          <span className="sidebar-user-caret"><ChevronDownIcon /></span>
        </button>
      </div>

      {isLanguageOpen && <LanguageModal onClose={() => setIsLanguageOpen(false)} />}
    </aside>
  )
}

export default Sidebar
