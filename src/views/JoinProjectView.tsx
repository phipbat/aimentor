import { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { FolderOpenIcon } from '../components/Icons'
import { useChatOutlet } from '../hooks/useChatOutlet'
import * as chatApi from '../services/chatApi'

/** route: /projects/join/:token — เข้าโปรเจกต์ผ่านลิงก์เชิญ */
function JoinProjectView() {
  const { token } = useParams()
  const navigate = useNavigate()
  const { chat } = useChatOutlet()
  const [error, setError] = useState('')
  const [status, setStatus] = useState('กำลังเข้าร่วมโปรเจกต์...')

  useEffect(() => {
    if (!token) return
    let cancelled = false
    ;(async () => {
      try {
        const result = await chatApi.joinProjectByToken(token)
        if (cancelled) return
        setStatus(
          result.already_member
            ? `คุณอยู่ในโปรเจกต์ “${result.project_name}” แล้ว`
            : `เข้าร่วม “${result.project_name}” แล้ว`
        )
        await chat.reloadBootstrap()
        if (!cancelled) navigate(`/projects/${result.project_id}`, { replace: true })
      } catch (err) {
        if (cancelled) return
        const detail =
          (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ||
          'ลิงก์เชิญไม่ถูกต้องหรือหมดอายุแล้ว'
        setError(String(detail))
      }
    })()
    return () => {
      cancelled = true
    }
  }, [token])

  if (!token) {
    return <Navigate to="/projects" replace />
  }

  return (
    <div className="project-workspace join-project-view">
      <div className="join-project-card">
        <span className="workspace-title-icon"><FolderOpenIcon /></span>
        <h1 className="join-project-title">เชิญร่วมโปรเจกต์</h1>
        {error ? (
          <>
            <p className="join-project-error">{error}</p>
            <button type="button" className="btn-pill-primary" onClick={() => navigate('/projects')}>
              กลับไปรายการโปรเจกต์
            </button>
          </>
        ) : (
          <p className="join-project-status">{status}</p>
        )}
      </div>
    </div>
  )
}

export default JoinProjectView
