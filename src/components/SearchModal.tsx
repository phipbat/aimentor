import type { ChatSession, ProjectItem } from '../types'
import { ChatBubbleIcon, NewChatIcon, SearchIcon, XIcon } from './Icons'
import SkillRichText from '../skills/SkillRichText'

interface SearchModalProps {
  searchQuery: string
  onSearchQueryChange: (value: string) => void
  filteredNormalSessions: ChatSession[]
  projects: ProjectItem[]
  projectSessions: Record<number, ChatSession[]>
  activeSession: ChatSession | null
  onSelectSession: (session: ChatSession) => void
  onNewChat: () => void
  onClose: () => void
}

/** กล่องค้นหาห้องแชททั้งหมด ทั้งห้องปกติและห้องที่อยู่ในโปรเจกต์ */
function SearchModal({
  searchQuery,
  onSearchQueryChange,
  filteredNormalSessions,
  projects,
  projectSessions,
  activeSession,
  onSelectSession,
  onNewChat,
  onClose
}: SearchModalProps) {
  const q = searchQuery.trim().toLowerCase()
  const matchesQuery = (name: string) => !q || name.toLowerCase().includes(q)

  const projectMatches = projects.flatMap((proj) =>
    (projectSessions[proj.id] || [])
      .filter((sess) => matchesQuery(sess.name) || matchesQuery(proj.name))
      .map((sess) => ({ project: proj, session: sess }))
  )

  return (
    <div className="search-modal-backdrop" onClick={onClose}>
      <div className="search-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="search-modal-header">
          <span className="search-modal-title">ค้นหาห้องแชท</span>
          <button className="search-modal-close-btn" onClick={onClose} aria-label="ปิดการค้นหา">
            <XIcon />
          </button>
        </div>

        <div className="ui-search-field search-modal-input-container">
          <span className="ui-search-field__icon"><SearchIcon /></span>
          <input
            type="search"
            placeholder="พิมพ์ชื่อห้องแชท หรือโปรเจกต์..."
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            className="ui-search-field__input"
            autoFocus
            autoComplete="off"
          />
          {searchQuery && (
            <button
              type="button"
              className="ui-search-field__clear"
              onClick={() => onSearchQueryChange('')}
              aria-label="ล้างคำค้น"
            >
              <XIcon />
            </button>
          )}
        </div>

        <button className="modal-new-chat-btn" onClick={onNewChat}>
          <span className="menu-icon"><NewChatIcon /></span>
          แชทใหม่
        </button>

        <div className="search-modal-results">
          <div className="results-section-title">ผลการค้นหา</div>
          <div className="results-list">
            {filteredNormalSessions.map((sess) => (
              <div
                key={`sess-${sess.id}`}
                className={`results-item ${activeSession?.id === sess.id ? 'active' : ''}`}
                onClick={() => onSelectSession(sess)}
              >
                <span className="project-icon"><ChatBubbleIcon /></span>
                <span className="project-name" title={sess.name}>
                  <SkillRichText text={sess.name} mode="title" />
                </span>
              </div>
            ))}

            {projectMatches.map(({ project, session }) => (
              <div
                key={`sess-${session.id}`}
                className={`results-item ${activeSession?.id === session.id ? 'active' : ''}`}
                onClick={() => onSelectSession(session)}
              >
                <span className="project-icon"><ChatBubbleIcon /></span>
                <span className="project-name" title={`${project.name} > ${session.name}`}>
                  {project.name} &gt; <SkillRichText text={session.name} mode="title" />
                </span>
              </div>
            ))}

            {filteredNormalSessions.length === 0 && projectMatches.length === 0 && (
              <div className="no-results-found">ไม่พบห้องแชท</div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchModal
