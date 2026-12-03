import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { EditIcon, FolderOpenIcon, SearchIcon, TrashIcon, XIcon } from '../components/Icons'
import { useAppDialog } from '../hooks/useAppDialog'
import { useChatOutlet } from '../hooks/useChatOutlet'

const formatThaiDate = (createdAt: string) => {
  if (!createdAt) return '-'
  const date = new Date(createdAt)
  if (Number.isNaN(date.getTime())) return '-'
  return date.toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' })
}

/** route: /projects — หน้ารวมโปรเจกต์ทั้งหมด */
function ProjectsDashboard() {
  const { chat, openPrompt } = useChatOutlet()
  const dialog = useAppDialog()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const visibleProjects = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return chat.projects
    return chat.projects.filter((p) => p.name.toLowerCase().includes(q))
  }, [chat.projects, search])

  const handleCreate = () => {
    openPrompt({
      title: 'สร้างโปรเจกต์ใหม่',
      placeholder: 'เช่น ทุนวิจัยภายใน ปี 2569',
      onConfirm: (name) => {
        void chat.createProject(name)
      }
    })
  }

  return (
    <div className="projects-dashboard">
      <div className="dashboard-header">
        <div className="dashboard-heading">
          <h1 className="dashboard-title">โปรเจกต์</h1>
          <p className="dashboard-subtitle">
            รวมงานวิจัยเป็นโฟลเดอร์ พร้อมห้องแชทและไฟล์ในแต่ละโปรเจกต์
          </p>
        </div>
        <div className="dashboard-actions">
          <div className="ui-search-field dashboard-search">
            <span className="ui-search-field__icon"><SearchIcon /></span>
            <input
              type="search"
              placeholder="ค้นหาโปรเจกต์..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="ui-search-field__input"
              autoComplete="off"
            />
            {search.trim() && (
              <button
                type="button"
                className="ui-search-field__clear"
                onClick={() => setSearch('')}
                aria-label="ล้างคำค้น"
              >
                <XIcon />
              </button>
            )}
          </div>
          <button type="button" className="btn-pill-primary" onClick={handleCreate}>
            สร้างโปรเจกต์
          </button>
        </div>
      </div>

      <div className="dashboard-summary">
        มีทั้งหมด {chat.projects.length} โปรเจกต์
        {search.trim() ? ` · พบ ${visibleProjects.length} รายการ` : ''}
      </div>

      <div className="projects-table">
        <div className="projects-table-header">
          <span>ชื่อโปรเจกต์</span>
          <span>จำนวนแชท</span>
          <span>สร้างเมื่อ</span>
          <span className="projects-table-col-action">จัดการ</span>
        </div>

        <div className="projects-table-body">
          {visibleProjects.map((project) => {
            const chatCount = (chat.projectSessions[project.id] || []).length
            return (
              <div
                key={project.id}
                onClick={() => navigate(`/projects/${project.id}`)}
                className="projects-table-row dropdown-item-hover"
              >
                <div className="projects-table-name">
                  <span className="projects-table-icon"><FolderOpenIcon /></span>
                  <span className="projects-table-name-text">{project.name}</span>
                  {project.role === 'collaborator' || project.is_owner === false ? (
                    <span className="project-role-badge sm">ผู้ร่วม</span>
                  ) : (project.member_count || 1) > 1 ? (
                    <span className="project-role-badge sm muted">
                      {project.member_count} คน
                    </span>
                  ) : null}
                </div>
                <div className="projects-table-date">
                  {chatCount > 0 ? `${chatCount} ห้อง` : 'ยังไม่มีห้องแชท'}
                </div>
                <div className="projects-table-date">{formatThaiDate(project.created_at)}</div>
                <div className="projects-table-actions" onClick={(e) => e.stopPropagation()}>
                  {project.role !== 'collaborator' && project.is_owner !== false && (
                    <>
                      <button
                        type="button"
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
                        className="icon-btn delete-project-btn-hover"
                        title="เปลี่ยนชื่อ"
                      >
                        <EditIcon />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          void dialog
                            .confirm({
                              title: 'ลบโปรเจกต์',
                              message: `ลบโปรเจกต์ “${project.name}” และห้องแชททั้งหมดในโปรเจกต์นี้หรือไม่?`,
                              confirmLabel: 'ลบ',
                              danger: true
                            })
                            .then((ok) => {
                              if (ok) void chat.deleteProject(project.id)
                            })
                        }}
                        className="icon-btn delete-project-btn-hover"
                        title="ลบโปรเจกต์"
                      >
                        <TrashIcon />
                      </button>
                    </>
                  )}
                </div>
              </div>
            )
          })}

          {visibleProjects.length === 0 && (
            <div className="projects-table-empty">
              {search.trim() ? (
                <>ไม่พบโปรเจกต์ที่ตรงกับ “{search.trim()}”</>
              ) : (
                <>
                  <div className="projects-empty-title">ยังไม่มีโปรเจกต์</div>
                  <div className="projects-empty-desc">
                    สร้างโปรเจกต์เพื่อจัดกลุ่มแชทและไฟล์งานวิจัยไว้ด้วยกัน
                  </div>
                  <button type="button" className="btn-pill-primary" onClick={handleCreate}>
                    สร้างโปรเจกต์แรก
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProjectsDashboard
