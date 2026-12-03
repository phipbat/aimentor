import { useEffect, useId, useRef, useState } from 'react'
import type { ProjectPresence } from '../types'
import { presenceColor, presenceInitial } from '../utils/presenceColors'

interface ProjectLiveBarProps {
  presence: ProjectPresence[]
  compact?: boolean
  selfDisplayName?: string
}

/** ข้อความสถานะที่อ่านรู้เรื่อง — อยู่ข้อไหน / ทำอะไร */
export function presenceActivityText(row: ProjectPresence): string {
  const topic = (row.topic || '').trim()
  const file = (row.filename || '').replace(/^.*[/\\]/, '').trim()
  if (row.activity === 'editing' && topic) return `กำลังกรอกข้อ «${topic}»`
  if (row.activity === 'editing') return 'กำลังกรอกเอกสาร'
  if (row.activity === 'files' && file) return `กำลังดูเอกสาร «${file}»`
  if (row.activity === 'files') return 'กำลังดูเอกสาร'
  if (row.activity === 'chatting') {
    const chat = (row.detail || '').trim()
    // ชื่อห้องมักเป็นชื่อแบบฟอร์มยาว — ไม่โชว์เป็น «คุย สวพ.01…»
    if (
      chat &&
      chat.length <= 28 &&
      !/\.docx$/i.test(chat) &&
      !chat.includes('แบบฟอร์ม') &&
      !/^สวพ\.?/i.test(chat)
    ) {
      return `กำลังคุยแชท «${chat}»`
    }
    return 'กำลังคุยในแชท'
  }
  return (row.label || row.detail || 'อยู่ในโปรเจกต์').trim()
}

function displayName(row: ProjectPresence, selfDisplayName?: string) {
  if (row.is_self) {
    const thai = (selfDisplayName || '').trim()
    return thai || 'คุณ'
  }
  return (row.name || 'สมาชิก').trim()
}

/** Facepile — วงกลมทับกัน กดแล้วโชว์ว่าใครอยู่ข้อไหน */
function ProjectLiveBar({
  presence,
  compact = false,
  selfDisplayName
}: ProjectLiveBarProps) {
  const online = presence.filter((p) => p.user_id != null)
  const others = online.filter((p) => !p.is_self)
  const self = online.find((p) => p.is_self)
  const rows = [...(self ? [self] : []), ...others]
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const panelId = useId()

  useEffect(() => {
    if (!open) return
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('mousedown', onPointer)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('mousedown', onPointer)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (online.length === 0) return null
  if (compact && others.length === 0) return null
  if (!compact && others.length === 0) return null

  const visible = rows.slice(0, compact ? 3 : 5)
  const extra = Math.max(0, rows.length - visible.length)

  return (
    <div
      className={`presence-facepile ${compact ? 'compact' : ''} ${open ? 'open' : ''}`}
      ref={rootRef}
    >
      <button
        type="button"
        className="presence-facepile-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        title={
          others.length === 1
            ? `${displayName(others[0], selfDisplayName)} · ${presenceActivityText(others[0])}`
            : `${others.length} คนกำลังอยู่ด้วย`
        }
        onClick={() => setOpen((v) => !v)}
      >
        <span className="presence-facepile-stack">
          {visible.map((row) => (
            <span
              key={row.user_id}
              className={`presence-face ${row.is_self ? 'self' : ''}`}
              style={{ background: presenceColor(row.user_id) }}
            >
              {presenceInitial(displayName(row, selfDisplayName))}
              <span className="presence-face-dot" />
            </span>
          ))}
          {extra > 0 && <span className="presence-face more">+{extra}</span>}
        </span>
        {!compact && (
          <span className="presence-facepile-caption">
            {others.length} คนออนไลน์
          </span>
        )}
      </button>

      {open && (
        <div className="presence-facepile-panel" id={panelId} role="dialog">
          <div className="presence-facepile-panel-title">ใครอยู่ข้อไหนบ้าง</div>
          <ul className="presence-facepile-list">
            {rows.map((row) => (
              <li key={row.user_id}>
                <span
                  className={`presence-face sm ${row.is_self ? 'self' : ''}`}
                  style={{ background: presenceColor(row.user_id) }}
                >
                  {presenceInitial(displayName(row, selfDisplayName))}
                  <span className="presence-face-dot" />
                </span>
                <span className="presence-facepile-meta">
                  <span className="presence-facepile-name">
                    {row.is_self ? 'คุณ' : displayName(row, selfDisplayName)}
                  </span>
                  <span className="presence-facepile-activity">
                    {presenceActivityText(row)}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default ProjectLiveBar
