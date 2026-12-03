import type { ReactNode } from 'react'

/** ไอคอนเล็ก ๆ ตามชื่อสกิล — ใช้ในเมนู / และชิปสกิล */
function Glyph({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

const ICONS: Record<string, ReactNode> = {
  '/Skills': (
    <Glyph>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </Glyph>
  ),
  '/user': (
    <Glyph>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </Glyph>
  ),
  '/expert': (
    <Glyph>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </Glyph>
  ),
  '/profile': (
    <Glyph>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="9" cy="10" r="2.5" />
      <path d="M5 18c1.2-2.2 2.8-3.2 4-3.2S11.8 15.8 13 18" />
      <line x1="15" y1="9" x2="19" y2="9" />
      <line x1="15" y1="13" x2="19" y2="13" />
    </Glyph>
  ),
  '/research': (
    <Glyph>
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
      <path d="M8 11h6M11 8v6" />
    </Glyph>
  ),
  '/journal': (
    <Glyph>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      <line x1="9" y1="7" x2="16" y2="7" />
      <line x1="9" y1="11" x2="16" y2="11" />
    </Glyph>
  ),
  '/proceeding': (
    <Glyph>
      <path d="M3 6h18" />
      <path d="M5 6v13a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6" />
      <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
      <line x1="9" y1="11" x2="15" y2="11" />
      <line x1="9" y1="15" x2="13" y2="15" />
    </Glyph>
  ),
  '/book': (
    <Glyph>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v15H6.5" />
      <path d="M12 2v15" />
    </Glyph>
  ),
  '/patent': (
    <Glyph>
      <circle cx="12" cy="9" r="5" />
      <path d="M9 13.5 8 22l4-2 4 2-1-8.5" />
    </Glyph>
  ),
  '/award': (
    <Glyph>
      <circle cx="12" cy="8" r="5" />
      <path d="M8.5 12.5 7 22l5-2.5L17 22l-1.5-9.5" />
    </Glyph>
  ),
  '/academic': (
    <Glyph>
      <path d="M22 10 12 5 2 10l10 5 10-5z" />
      <path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
    </Glyph>
  ),
  '/lecture': (
    <Glyph>
      <path d="M12 1a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
      <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
      <line x1="12" y1="19" x2="12" y2="22" />
    </Glyph>
  ),
  '/all': (
    <Glyph>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12h8M12 8v8" />
    </Glyph>
  ),
  '/summarize': (
    <Glyph>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="12" y2="17" />
    </Glyph>
  ),
  '/proofread': (
    <Glyph>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </Glyph>
  ),
  '/translate': (
    <Glyph>
      <circle cx="12" cy="12" r="9" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <path d="M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z" />
    </Glyph>
  ),
  '/format': (
    <Glyph>
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="14" y2="12" />
      <line x1="4" y1="17" x2="17" y2="17" />
      <path d="M17 10l3 2-3 2" />
    </Glyph>
  ),
  '/folder': (
    <Glyph>
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </Glyph>
  )
}

export function SkillIcon({ name, className }: { name: string; className?: string }) {
  const key = name.startsWith('/') ? name : `/${name}`
  const normalized = key.toLowerCase() === '/skills' ? '/Skills' : key
  return (
    <span className={className || 'skill-icon'} data-skill={normalized}>
      {ICONS[normalized] || ICONS['/user']}
    </span>
  )
}

export function skillLabel(name: string) {
  return name.replace(/^\//, '')
}
