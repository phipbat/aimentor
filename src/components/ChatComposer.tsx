import { useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent, KeyboardEvent } from 'react'
import { AttachIcon, FolderOpenIcon, FormsIcon, SendIcon, SlashSquareIcon, XIcon } from './Icons'
import FormsModal from './FormsModal'
import { isEndpointMissing, isRequestCanceled, searchExperts } from '../services/chatApi'
import {
  applySkillToInput,
  beginChainInput,
  buildSkillInput,
  deriveSkillMenu,
  isDocSkill,
  MAX_CHAINED_SKILLS,
  needsExpertName,
  parseSkillInput
} from '../skills/expertSkills'
import { SkillIcon, skillLabel } from '../skills/skillIcons'
import type { ResearchForm } from '../services/formsApi'
import type { AiMode, ExpertBrief, ProjectFolder } from '../types'

interface ChatComposerProps {
  value: string
  onChange: (value: string) => void
  onSubmit: (e?: FormEvent | string) => void
  onAttach: () => void
  /** อยู่ในแชทโปรเจกต์ — อัปไฟล์เข้าคลังโปรเจกต์ให้ทุกคน/ทุกห้องใช้ร่วมกัน */
  onAttachToProject?: () => void
  /** โฟลเดอร์โปรเจกต์ — โชว์รายการแบบเลือกนักวิจัย */
  projectFolders?: ProjectFolder[]
  contextFolderId?: number | null
  contextFolderName?: string | null
  onPickFolder?: (folderName: string) => void
  /** โหมดคิด: general | docs */
  aiMode?: AiMode
  onAiModeChange?: (mode: AiMode) => void
  onOpenForm: (form: ResearchForm) => void
  isLoading: boolean
}

type FolderPickRow = {
  value: string
  label: string
  detail: string
  id: number | null
}

/** ช่องพิมพ์ข้อความด้านล่างจอ พร้อมปุ่มแนบไฟล์ ปุ่มเรียกสกิล และปุ่มส่ง */
function ChatComposer({
  value,
  onChange,
  onSubmit,
  onAttach,
  onAttachToProject,
  projectFolders = [],
  contextFolderId = null,
  contextFolderName = null,
  onPickFolder,
  aiMode = 'general',
  onAiModeChange,
  onOpenForm,
  isLoading
}: ChatComposerProps) {
  const [isSkillMenuOpen, setIsSkillMenuOpen] = useState(false)
  const [isFormsMenuOpen, setIsFormsMenuOpen] = useState(false)
  const [isAttachMenuOpen, setIsAttachMenuOpen] = useState(false)
  const [highlight, setHighlight] = useState(0)
  const [experts, setExperts] = useState<ExpertBrief[]>([])
  const [isSearchingExperts, setIsSearchingExperts] = useState(false)
  const [searchFailed, setSearchFailed] = useState(false)
  const [isFeatureOffline, setIsFeatureOffline] = useState(false)
  const [offerChainAfterName, setOfferChainAfterName] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const parts = parseSkillInput(value)
  const {
    typingCommand,
    commandStart,
    isChaining,
    expertQuery,
    isSearchingByName,
    filteredSkills,
    isCommandComplete,
    isIconMenuOpen,
    isChainMenuOpen
  } = deriveSkillMenu(value)

  const isFolderMode =
    Boolean(onPickFolder) &&
    /^\/folder$/i.test(parts.head || '') &&
    !parts.trailingPartial &&
    parts.trails.length === 0

  const folderQuery = isFolderMode ? parts.text.trim().toLowerCase() : ''

  const folderRows: FolderPickRow[] = useMemo(() => {
    if (!onPickFolder) return []
    const rows: FolderPickRow[] = [
      {
        id: null,
        value: 'ทั้งหมด',
        label: 'ไฟล์โปรเจกต์ทั้งหมด',
        detail:
          contextFolderId == null
            ? 'ใช้อยู่ · ไม่ล็อกโฟลเดอร์'
            : 'ไม่ล็อกโฟลเดอร์ · ใช้ทุกไฟล์ในโปรเจกต์'
      },
      ...projectFolders.map((folder) => ({
        id: folder.id,
        value: folder.name,
        label: folder.name,
        detail:
          `${folder.file_count || 0} ไฟล์` +
          (folder.id === contextFolderId ? ' · ใช้อยู่' : '')
      }))
    ]
    if (!folderQuery) return rows
    return rows.filter(
      (row) =>
        row.label.toLowerCase().includes(folderQuery) ||
        row.value.toLowerCase().includes(folderQuery)
    )
  }, [onPickFolder, projectFolders, contextFolderId, folderQuery])

  const showChainGrid = isChainMenuOpen || offerChainAfterName
  const chainSkills = showChainGrid
    ? filteredSkills.length
      ? filteredSkills
      : deriveSkillMenu(beginChainInput(value)).filteredSkills
    : filteredSkills

  const menuSkills = showChainGrid ? chainSkills : filteredSkills
  const items = isFolderMode
    ? folderRows
    : isSearchingByName
      ? experts
      : menuSkills
  const activeIndex = Math.min(highlight, Math.max(items.length - 1, 0))
  const showMenu =
    isSkillMenuOpen &&
    (isFolderMode ||
      isSearchingByName ||
      menuSkills.length > 0 ||
      isIconMenuOpen ||
      showChainGrid)

  useEffect(() => {
    if (!isSearchingByName || isFeatureOffline || isFolderMode) return
    const controller = new AbortController()
    const timer = setTimeout(() => {
      setIsSearchingExperts(true)
      setSearchFailed(false)
      searchExperts(expertQuery, controller.signal)
        .then((rows) => {
          setExperts(rows)
          setIsSearchingExperts(false)
        })
        .catch((error) => {
          if (isRequestCanceled(error)) return
          setExperts([])
          setSearchFailed(true)
          setIsFeatureOffline(isEndpointMissing(error))
          setIsSearchingExperts(false)
        })
    }, 250)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [expertQuery, isSearchingByName, isFeatureOffline, isFolderMode])

  useEffect(() => {
    if (!isSkillMenuOpen && !isFormsMenuOpen && !isAttachMenuOpen) return
    const handleClickOutside = (e: MouseEvent) => {
      if (sectionRef.current?.contains(e.target as Node)) return
      setIsSkillMenuOpen(false)
      setIsFormsMenuOpen(false)
      setIsAttachMenuOpen(false)
      setOfferChainAfterName(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isSkillMenuOpen, isFormsMenuOpen, isAttachMenuOpen])

  // พิมพ์ / หรือเริ่มต่อสกิล → เปิดเมนูอัตโนมัติ
  useEffect(() => {
    if (isIconMenuOpen || isChainMenuOpen) {
      setIsSkillMenuOpen(true)
      setOfferChainAfterName(false)
    }
  }, [isIconMenuOpen, isChainMenuOpen])

  // เข้าโหมด /folder — เปิดรายการโฟลเดอร์ทันที
  useEffect(() => {
    if (isFolderMode) {
      setIsSkillMenuOpen(true)
      setOfferChainAfterName(false)
      setHighlight(0)
    }
  }, [isFolderMode, folderQuery])

  const openChainMenu = (nextValue: string) => {
    const parsed = parseSkillInput(nextValue)
    if (parsed.trails.includes('/all') || parsed.trails.length >= MAX_CHAINED_SKILLS) {
      onChange(
        buildSkillInput({
          head: parsed.head,
          text: parsed.text,
          trails: parsed.trails,
          trailingPartial: ''
        })
      )
      setIsSkillMenuOpen(false)
      setOfferChainAfterName(false)
      return
    }
    onChange(beginChainInput(nextValue))
    setIsSkillMenuOpen(true)
    setOfferChainAfterName(true)
    setHighlight(0)
    inputRef.current?.focus()
  }

  const beginFolderMode = () => {
    onChange('/folder ')
    setIsSkillMenuOpen(true)
    setIsFormsMenuOpen(false)
    setIsAttachMenuOpen(false)
    setOfferChainAfterName(false)
    setHighlight(0)
    inputRef.current?.focus()
  }

  const handleSelectFolder = (row: FolderPickRow) => {
    onChange('')
    setIsSkillMenuOpen(false)
    setOfferChainAfterName(false)
    onPickFolder?.(row.value)
  }

  const handleSelectSkill = (skillCommand: string) => {
    const current = parseSkillInput(value)
    const trailCount = current.trails.length
    if ((isChaining || showChainGrid || current.head) && trailCount >= MAX_CHAINED_SKILLS) {
      setIsSkillMenuOpen(false)
      setOfferChainAfterName(false)
      return
    }

    // สกิลแรกจากเมนูรวม
    if (!current.head && (isIconMenuOpen || !isChaining)) {
      if (skillCommand === '/folder' && onPickFolder) {
        beginFolderMode()
        return
      }
      if (skillCommand === '/expert') {
        onChange('/expert ')
        setHighlight(0)
        setIsSkillMenuOpen(false)
        setOfferChainAfterName(false)
        inputRef.current?.focus()
        return
      }
      onChange(applySkillToInput(value, commandStart, skillCommand))
      setHighlight(0)
      if (isDocSkill(skillCommand)) {
        setIsSkillMenuOpen(false)
        setOfferChainAfterName(false)
        inputRef.current?.focus()
        return
      }
      setIsSkillMenuOpen(needsExpertName(skillCommand))
      setOfferChainAfterName(false)
      inputRef.current?.focus()
      return
    }

    // ต่อสกิลท้ายชื่อ
    const next = applySkillToInput(value, commandStart, skillCommand)
    const nextParts = parseSkillInput(next)
    setHighlight(0)

    if (skillCommand === '/all' || nextParts.trails.includes('/all')) {
      onChange(next)
      setOfferChainAfterName(false)
      setIsSkillMenuOpen(false)
      inputRef.current?.focus()
      return
    }
    if (nextParts.trails.length < MAX_CHAINED_SKILLS) {
      onChange(beginChainInput(next))
      setOfferChainAfterName(true)
      setIsSkillMenuOpen(true)
    } else {
      onChange(next)
      setOfferChainAfterName(false)
      setIsSkillMenuOpen(false)
    }
    inputRef.current?.focus()
  }

  const handleSelectExpert = (expert: ExpertBrief) => {
    const next = buildSkillInput({
      head: parts.head || '/user',
      text: expert.full_name,
      trails: parts.trails,
      trailingPartial: ''
    })
    openChainMenu(next)
  }

  const handleSlashClick = () => {
    setIsFormsMenuOpen(false)
    if (!value.trim()) {
      onChange('/')
      setIsSkillMenuOpen(true)
      setOfferChainAfterName(false)
      inputRef.current?.focus()
      return
    }
    openChainMenu(value)
  }

  const handleFormsClick = () => {
    setIsSkillMenuOpen(false)
    setOfferChainAfterName(false)
    setIsFormsMenuOpen((open) => !open)
  }

  const handleClearChip = (skillName: string) => {
    if (skillName === parts.head) {
      const leftover = parts.text.trim()
      onChange(leftover ? `${leftover} ` : '')
      setIsSkillMenuOpen(false)
      setOfferChainAfterName(false)
      inputRef.current?.focus()
      return
    }
    const nextTrails = parts.trails.filter((t) => t !== skillName)
    onChange(
      buildSkillInput({
        head: parts.head,
        text: parts.text,
        trails: nextTrails,
        trailingPartial: ''
      })
    )
    inputRef.current?.focus()
  }

  const handleClearAllSkills = () => {
    const leftover = parts.text.trim()
    onChange(leftover ? `${leftover} ` : '')
    setIsSkillMenuOpen(false)
    setOfferChainAfterName(false)
    inputRef.current?.focus()
  }

  const showInputChips = Boolean(parts.head) && !isIconMenuOpen
  const inputDisplayValue = showInputChips ? parts.text : value

  const handleInputChange = (next: string) => {
    setHighlight(0)
    setOfferChainAfterName(false)

    if (!showInputChips) {
      onChange(next)
      setIsSkillMenuOpen(next.trimStart().startsWith('/') || next.includes(' /'))
      return
    }

    const slashIdx = next.search(/(?:^|\s)\//)
    if (slashIdx >= 0 && !isFolderMode) {
      const textBefore = next.slice(0, slashIdx).trim()
      const partial = next.slice(slashIdx).trim()
      const rebuilt = buildSkillInput({
        head: parts.head,
        text: textBefore,
        trails: parts.trails,
        trailingPartial: partial.startsWith('/') ? partial.split(/\s+/)[0] : '/'
      })
      onChange(rebuilt)
      setIsSkillMenuOpen(true)
      return
    }

    onChange(
      buildSkillInput({
        head: parts.head,
        text: next.trim(),
        trails: parts.trails,
        trailingPartial: ''
      })
    )
    if (isFolderMode) {
      setIsSkillMenuOpen(true)
      return
    }
    setIsSkillMenuOpen(next.trim().length >= 2)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setIsSkillMenuOpen(false)
      setIsFormsMenuOpen(false)
      setOfferChainAfterName(false)
      if (parts.trailingPartial) {
        onChange(
          buildSkillInput({
            head: parts.head,
            text: parts.text,
            trails: parts.trails,
            trailingPartial: ''
          })
        )
      }
      return
    }

    if (e.key === 'Enter' && showChainGrid && !isSearchingByName && !isFolderMode && menuSkills.length === 0) {
      return
    }

    if (!isSkillMenuOpen || !items.length) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHighlight((index) => (index + 1) % items.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHighlight((index) => (index - 1 + items.length) % items.length)
    } else if (e.key === 'Enter') {
      if (isCommandComplete && !isSearchingByName && !isFolderMode && !showChainGrid) {
        setIsSkillMenuOpen(false)
        return
      }
      e.preventDefault()
      if (isFolderMode) {
        handleSelectFolder(folderRows[activeIndex])
      } else if (isSearchingByName) {
        handleSelectExpert(experts[activeIndex])
      } else {
        handleSelectSkill(menuSkills[activeIndex].name)
      }
    }
  }

  const cleanedValue = () =>
    buildSkillInput({
      head: parts.head,
      text: parts.text,
      trails: parts.trails,
      trailingPartial: ''
    }).trim()

  const doneChaining = () => {
    setIsSkillMenuOpen(false)
    setOfferChainAfterName(false)
    if (parts.trailingPartial) onChange(`${cleanedValue()} `)
    inputRef.current?.focus()
  }

  const canSend = Boolean(cleanedValue()) && !isLoading && !isFolderMode

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (isFolderMode && folderRows[activeIndex]) {
      handleSelectFolder(folderRows[activeIndex])
      return
    }
    const text = cleanedValue()
    if (!text) return
    setIsSkillMenuOpen(false)
    setOfferChainAfterName(false)
    onSubmit(text)
    onChange('')
  }

  return (
    <div className="input-section" ref={sectionRef}>
      {isFormsMenuOpen && (
        <FormsModal
          onSelect={(form) => {
            onOpenForm(form)
            setIsFormsMenuOpen(false)
          }}
          onClose={() => setIsFormsMenuOpen(false)}
        />
      )}

      {showMenu && (
        <div className={`skill-popup-menu ${isIconMenuOpen || showChainGrid ? 'is-hub' : ''}`}>
          <div className="skill-popup-header">
            {isFolderMode
              ? 'เลือกโฟลเดอร์ที่ต้องการ'
              : isSearchingByName
                ? 'เลือกนักวิจัยที่ต้องการ'
                : showChainGrid
                  ? 'ต่อสกิล — เลือกหมวดที่ต้องการดู'
                  : isIconMenuOpen
                    ? 'Skills ทั้งหมด — เลือกสกิลจากไอคอน'
                    : 'เรียกใช้งานสกิล (Skills)'}
          </div>

          {!isFolderMode && !isSearchingByName && isCommandComplete && isDocSkill(typingCommand) && (
            <div className="skill-empty-note">
              กด Enter เพื่อใช้สกิล — แนบไฟล์หรือวางข้อความต่อท้ายได้
            </div>
          )}
          {!isFolderMode && !isSearchingByName && isCommandComplete && typingCommand === '/expert' && (
            <div className="skill-empty-note">พิมพ์ชื่อคณะหรือตำแหน่งต่อท้าย เช่น คณะครุศาสตร์</div>
          )}
          {!isFolderMode && !isSearchingByName && showChainGrid && (
            <div className="skill-empty-note skill-chain-note">
              <span>
                {parts.trails.length >= MAX_CHAINED_SKILLS
                  ? 'ครบโควตาสกิลต่อท้ายแล้ว'
                  : `เลือกได้อีก ${MAX_CHAINED_SKILLS - parts.trails.length} สกิล`}
              </span>
              <button type="button" className="skill-chain-done-btn" onClick={doneChaining}>
                พร้อมส่ง
              </button>
            </div>
          )}
          {!isFolderMode && !isSearchingByName && isIconMenuOpen && !showChainGrid && (
            <div className="skill-empty-note">กดไอคอนสกิล หรือพิมพ์คำสั่ง เช่น /user</div>
          )}

          {isFolderMode && !folderRows.length && (
            <div className="skill-empty-note">
              {projectFolders.length === 0
                ? 'ยังไม่มีโฟลเดอร์ในโปรเจกต์ — สร้างที่แท็บไฟล์ก่อน'
                : 'ไม่พบโฟลเดอร์ที่ชื่อใกล้เคียง'}
            </div>
          )}

          {isSearchingByName && !items.length && (
            <div className="skill-empty-note">
              {isSearchingExperts && 'กำลังค้นหา...'}
              {!isSearchingExperts && isFeatureOffline && 'ระบบค้นนักวิจัยยังไม่เปิดใช้งานบนเซิร์ฟเวอร์นี้'}
              {!isSearchingExperts && searchFailed && !isFeatureOffline && 'เชื่อมต่อฐานข้อมูลนักวิจัยไม่ได้ ลองใหม่อีกครั้ง'}
              {!isSearchingExperts && !searchFailed && 'ไม่พบชื่อนี้ในฐานข้อมูล ลองพิมพ์เฉพาะนามสกุล'}
            </div>
          )}

          {isFolderMode ? (
            <div className="skill-popup-list">
              {folderRows.map((row, index) => (
                <button
                  key={`${row.id ?? 'all'}-${row.value}`}
                  type="button"
                  className={`skill-item-btn ${index === activeIndex ? 'active' : ''}`}
                  onMouseEnter={() => setHighlight(index)}
                  onClick={() => handleSelectFolder(row)}
                >
                  <span className="skill-item-row">
                    <span className="skill-icon">
                      <FolderOpenIcon />
                    </span>
                    <span className="skill-item-text">
                      <span className="skill-command-name">{row.label}</span>
                      <span className="skill-command-desc">{row.detail}</span>
                    </span>
                  </span>
                </button>
              ))}
            </div>
          ) : isSearchingByName ? (
            <div className="skill-popup-list">
              {experts.map((expert, index) => (
                <button
                  key={expert.users_id}
                  type="button"
                  className={`skill-item-btn ${index === activeIndex ? 'active' : ''}`}
                  onMouseEnter={() => setHighlight(index)}
                  onClick={() => handleSelectExpert(expert)}
                >
                  <span className="skill-item-row">
                    <SkillIcon name="/user" />
                    <span className="skill-item-text">
                      <span className="skill-command-name">{expert.display_name}</span>
                      <span className="skill-command-desc">
                        {[expert.position, expert.faculty].filter(Boolean).join(' · ') || 'ไม่ระบุสังกัด'}
                      </span>
                    </span>
                  </span>
                </button>
              ))}
            </div>
          ) : isIconMenuOpen || showChainGrid ? (
            <div className="skill-icon-grid">
              {menuSkills.map((skill, index) => (
                <button
                  key={skill.name}
                  type="button"
                  className={`skill-icon-tile ${index === activeIndex ? 'active' : ''}`}
                  title={`${skill.name} — ${skill.desc}`}
                  onMouseEnter={() => setHighlight(index)}
                  onClick={() => handleSelectSkill(skill.name)}
                >
                  <SkillIcon name={skill.name} />
                  <span className="skill-icon-tile-name">{skillLabel(skill.name)}</span>
                </button>
              ))}
            </div>
          ) : isCommandComplete && menuSkills.length === 1 ? (
            <div className="skill-popup-list">
              <button
                type="button"
                className="skill-item-btn active"
                onClick={() => handleSelectSkill(menuSkills[0].name)}
              >
                <span className="skill-item-row">
                  <SkillIcon name={menuSkills[0].name} />
                  <span className="skill-item-text">
                    <span className="skill-command-name">{menuSkills[0].name}</span>
                    <span className="skill-command-desc">{menuSkills[0].desc}</span>
                  </span>
                </span>
              </button>
            </div>
          ) : (
            <div className="skill-popup-list">
              {menuSkills.map((skill, index) => (
                <div key={skill.name} className="skill-popup-row">
                  {skill.group !== menuSkills[index - 1]?.group && (
                    <div className="skill-popup-group">{skill.group}</div>
                  )}
                  <button
                    type="button"
                    className={`skill-item-btn ${index === activeIndex ? 'active' : ''}`}
                    onMouseEnter={() => setHighlight(index)}
                    onClick={() => handleSelectSkill(skill.name)}
                  >
                    <span className="skill-item-row">
                      <SkillIcon name={skill.name} />
                      <span className="skill-item-text">
                        <span className="skill-command-name">{skill.name}</span>
                        <span className="skill-command-desc">{skill.desc}</span>
                      </span>
                    </span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {onAiModeChange && (
        <div className="composer-mode-bar" role="group" aria-label="โหมดคิดของ AI">
          <button
            type="button"
            className={`composer-mode-btn ${aiMode === 'general' ? 'is-on' : ''}`}
            onClick={() => onAiModeChange('general')}
            title="หาข้อมูลภายนอกได้ และใช้ไฟล์ที่อัปโหลดประกอบถ้ามี"
            disabled={isLoading}
          >
            ทั่วไป
          </button>
          <button
            type="button"
            className={`composer-mode-btn ${aiMode === 'docs' ? 'is-on' : ''}`}
            onClick={() => {
              onAiModeChange('docs')
              if (onPickFolder && !contextFolderName) beginFolderMode()
            }}
            title="คิดเฉพาะเอกสารที่อัปโหลด/เลือกในห้องนี้"
            disabled={isLoading}
          >
            ตามเอกสาร
          </button>
          {aiMode === 'docs' && onPickFolder && (
            <button
              type="button"
              className="composer-mode-scope"
              onClick={beginFolderMode}
              title="เลือกโฟลเดอร์ขอบเขต"
              disabled={isLoading}
            >
              <FolderOpenIcon />
              <span>{contextFolderName ? `«${contextFolderName}»` : 'เลือกโฟลเดอร์'}</span>
            </button>
          )}
        </div>
      )}

      <form onSubmit={handleFormSubmit} className="chat-input-container">
        <div className="composer-tools">
          <div className="composer-attach">
            <button
              type="button"
              className="composer-tool-btn"
              onClick={() => {
                if (onAttachToProject) {
                  setIsAttachMenuOpen((was) => !was)
                  setIsSkillMenuOpen(false)
                  setIsFormsMenuOpen(false)
                  return
                }
                onAttach()
              }}
              title={onAttachToProject ? 'แนบไฟล์หรืออัปเข้าโปรเจกต์' : 'อัปโหลดไฟล์ Word หรือ PDF'}
            >
              <AttachIcon />
            </button>
            {isAttachMenuOpen && onAttachToProject && (
              <div className="composer-attach-menu" role="menu">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setIsAttachMenuOpen(false)
                    onAttachToProject()
                  }}
                >
                  อัปเข้าโปรเจกต์
                  <span>ทุกคนและทุกห้องแชทเห็นร่วมกัน</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setIsAttachMenuOpen(false)
                    onAttach()
                  }}
                >
                  แนบในแชทนี้
                  <span>เฉพาะห้องแชทปัจจุบัน</span>
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            className={`composer-tool-btn ${isFormsMenuOpen ? 'active' : ''}`}
            onClick={handleFormsClick}
            title="แบบฟอร์มเอกสารทุนวิจัย"
          >
            <FormsIcon />
          </button>

          {onPickFolder && (
            <button
              type="button"
              className={`composer-tool-btn ${isFolderMode ? 'active' : ''}`}
              onClick={beginFolderMode}
              title="เลือกโฟลเดอร์ให้ห้องนี้"
            >
              <FolderOpenIcon />
            </button>
          )}

          <button
            type="button"
            className={`composer-tool-btn ${isSkillMenuOpen && !isFolderMode ? 'active' : ''}`}
            onClick={handleSlashClick}
            title={parts.head ? 'ต่อสกิลเพิ่ม' : 'เปิด Skills (/)'}
          >
            <SlashSquareIcon />
          </button>
        </div>

        <div className={`chat-input-field-wrap ${showInputChips ? 'has-chip' : ''}`}>
          {showInputChips && parts.head && (
            <button
              type="button"
              className="skill-input-tag"
              onClick={() => handleClearChip(parts.head!)}
              title={`ลบสกิล ${parts.head}`}
            >
              <SkillIcon name={parts.head} />
              <span className="skill-input-tag-x" aria-hidden="true">
                <XIcon />
              </span>
            </button>
          )}
          <input
            ref={inputRef}
            type="text"
            value={inputDisplayValue}
            onChange={(e) => handleInputChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              isFolderMode
                ? 'พิมพ์ชื่อโฟลเดอร์ หรือเลือกจากรายการ'
                : showInputChips
                  ? parts.text
                    ? 'พิมพ์ / เพื่อต่อสกิล หรือกดปุ่มสกิล'
                    : 'พิมพ์ชื่อ หรือเลือกจากรายการ'
                  : 'ถามอะไรก็ได้ หรือพิมพ์ / เพื่อเปิดสกิล'
            }
            disabled={isLoading}
            className="chat-input-field"
          />
          {showInputChips && parts.trails.length > 0 && (
            <span className="skill-input-trails">
              {parts.trails.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  className="skill-input-tag is-trail"
                  onClick={() => handleClearChip(chip)}
                  title={`ลบ ${chip}`}
                >
                  <SkillIcon name={chip} />
                  <span className="skill-input-tag-x" aria-hidden="true">
                    <XIcon />
                  </span>
                </button>
              ))}
            </span>
          )}
          {showInputChips && (
            <button
              type="button"
              className="skill-input-clear"
              onClick={handleClearAllSkills}
              title="ล้างสกิลทั้งหมด"
            >
              <XIcon />
            </button>
          )}
        </div>

        <button type="submit" className="send-btn" disabled={!canSend && !isFolderMode} title="ส่ง">
          <SendIcon />
        </button>
      </form>
    </div>
  )
}

export default ChatComposer
