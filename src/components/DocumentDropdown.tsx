import { useEffect, useMemo, useRef, useState } from 'react'
import { useAppDialog } from '../hooks/useAppDialog'
import type { DocItem, ProjectFolder } from '../types'
import { FileTextIcon, FolderOpenIcon, PlusIcon, TrashIcon } from './Icons'

interface DocumentDropdownProps {
  documents: DocItem[]
  isPanelOpen: boolean
  onSelectDocument: (doc: DocItem) => void
  /** ลบไฟล์ออกจากห้องแชทและจากเซิร์ฟเวอร์ */
  onDeleteDocument?: (filename: string) => void
  /** อยู่ในแชทโปรเจกต์ — โชว์โฟลเดอร์ + อัปเข้าคลังโปรเจกต์ */
  projectId?: number | null
  projectFolders?: ProjectFolder[]
  onUploadToProject?: (folderId?: number | null) => void
  onCreateFolder?: () => void
  contextFolderId?: number | null
  onSearchFolder?: () => void
  onBindFolder?: (folderId: number | null) => void
}

/** ปุ่ม "เอกสาร (n ไฟล์)" บน header — แยกโฟลเดอร์โปรเจกต์ถ้ามี */
function DocumentDropdown({
  documents,
  isPanelOpen,
  onSelectDocument,
  onDeleteDocument,
  projectId = null,
  projectFolders = [],
  onUploadToProject,
  onCreateFolder,
  contextFolderId = null,
  onSearchFolder,
  onBindFolder
}: DocumentDropdownProps) {
  const dialog = useAppDialog()
  const [isOpen, setIsOpen] = useState(false)
  const [folderFilter, setFolderFilter] = useState<number | 'all' | 'root'>('all')
  const boxRef = useRef<HTMLDivElement>(null)
  const inProject = projectId != null

  useEffect(() => {
    if (!isOpen) return
    const onDown = (e: MouseEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) setIsOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [isOpen])

  useEffect(() => {
    setFolderFilter('all')
  }, [projectId])

  const groups = useMemo(() => {
    const byFolder = new Map<string, DocItem[]>()
    for (const doc of documents) {
      if (folderFilter === 'root' && doc.folderId != null) continue
      if (typeof folderFilter === 'number' && doc.folderId !== folderFilter) continue
      const key = doc.folderName?.trim() || ''
      const list = byFolder.get(key) || []
      list.push(doc)
      byFolder.set(key, list)
    }
    const named = Array.from(byFolder.entries())
      .filter(([name]) => name)
      .sort(([a], [b]) => a.localeCompare(b, 'th'))
    const root = byFolder.get('') || []
    return { named, root }
  }, [documents, folderFilter])

  if (documents.length === 0 && !inProject) return null

  const renderDocs = (docs: DocItem[]) =>
    docs.length === 0 ? (
      <div className="doc-dropdown-empty">ยังไม่มีไฟล์ในกลุ่มนี้</div>
    ) : (
      docs.map((doc) => (
        <div key={doc.filename} className="doc-dropdown-item">
          <button
            type="button"
            className="doc-dropdown-open"
            onClick={() => {
              onSelectDocument(doc)
              setIsOpen(false)
            }}
            title={doc.filename}
          >
            <span className="doc-dropdown-open-name">{doc.filename}</span>
            {doc.uploadedByName && (
              <span className="doc-dropdown-open-sub">อัปโดย {doc.uploadedByName}</span>
            )}
          </button>

          {onDeleteDocument && (
            <button
              type="button"
              className="doc-dropdown-delete"
              title="ลบไฟล์นี้"
              aria-label={`ลบ ${doc.filename}`}
              onClick={(e) => {
                e.stopPropagation()
                void dialog
                  .confirm({
                    title: 'ลบไฟล์',
                    message: `ลบไฟล์ “${doc.filename}” ใช่หรือไม่`,
                    confirmLabel: 'ลบ',
                    danger: true
                  })
                  .then((ok) => {
                    if (ok) onDeleteDocument(doc.filename)
                  })
              }}
            >
              <TrashIcon />
            </button>
          )}
        </div>
      ))
    )

  const hasFolders = groups.named.length > 0 || projectFolders.length > 0

  return (
    <div className="doc-dropdown-container" ref={boxRef}>
      <button
        type="button"
        className={`monitor-toggle-btn ${isPanelOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        title={inProject ? 'ไฟล์โปรเจกต์และเอกสารในแชท' : 'แผงเอกสาร'}
      >
        <FileTextIcon />
        <span className="monitor-toggle-label">
          {inProject ? `ไฟล์โปรเจกต์ (${documents.length})` : `เอกสาร (${documents.length} ไฟล์)`}
        </span>
      </button>

      {isOpen && (
        <div className="doc-dropdown-menu is-wide">
          {inProject && (onUploadToProject || onCreateFolder) && (
            <div className="doc-dropdown-block">
              <div className="doc-dropdown-toolbar">
                {onUploadToProject && (
                  <button
                    type="button"
                    className="doc-dropdown-action"
                    onClick={() => {
                      const folderId =
                        typeof folderFilter === 'number' ? folderFilter : null
                      onUploadToProject(folderId)
                      setIsOpen(false)
                    }}
                  >
                    <PlusIcon />
                    <span>อัปเข้าโปรเจกต์</span>
                  </button>
                )}
                {onCreateFolder && (
                  <button
                    type="button"
                    className="doc-dropdown-action is-secondary"
                    onClick={() => {
                      onCreateFolder()
                      setIsOpen(false)
                    }}
                  >
                    <FolderOpenIcon />
                    <span>สร้างโฟลเดอร์</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {inProject && projectFolders.length > 0 && (
            <div className="doc-dropdown-block">
              <div className="doc-dropdown-block-label">ดูไฟล์ใน</div>
              <div className="doc-dropdown-chips">
                <button
                  type="button"
                  className={`doc-folder-chip ${folderFilter === 'all' ? 'is-on' : ''}`}
                  onClick={() => setFolderFilter('all')}
                >
                  ทั้งหมด
                </button>
                <button
                  type="button"
                  className={`doc-folder-chip ${folderFilter === 'root' ? 'is-on' : ''}`}
                  onClick={() => setFolderFilter('root')}
                >
                  รากโปรเจกต์
                </button>
                {projectFolders.map((folder) => (
                  <button
                    key={folder.id}
                    type="button"
                    className={`doc-folder-chip ${folderFilter === folder.id ? 'is-on' : ''} ${
                      contextFolderId === folder.id ? 'is-bound' : ''
                    }`}
                    onClick={() => setFolderFilter(folder.id)}
                    title={`${folder.file_count || 0} ไฟล์`}
                  >
                    {folder.name}
                    {contextFolderId === folder.id ? ' · ใช้อยู่' : ''}
                  </button>
                ))}
              </div>
            </div>
          )}

          {inProject && (onBindFolder || onSearchFolder) && (
            <div className="doc-dropdown-block">
              <div className="doc-dropdown-block-head">
                <span className="doc-dropdown-block-label">บริบท AI ของห้องนี้</span>
                {onSearchFolder && (
                  <button
                    type="button"
                    className="doc-dropdown-text-btn"
                    onClick={() => {
                      setIsOpen(false)
                      onSearchFolder()
                    }}
                  >
                    <FolderOpenIcon />
                    ค้นหาโฟลเดอร์
                  </button>
                )}
              </div>
              {onBindFolder && (
                <div className="doc-dropdown-chips">
                  <button
                    type="button"
                    className={`doc-folder-chip ${contextFolderId == null ? 'is-on' : ''}`}
                    onClick={() => {
                      onBindFolder(null)
                      setIsOpen(false)
                    }}
                  >
                    ไฟล์โปรเจกต์ทั้งหมด
                  </button>
                  {projectFolders.map((folder) => (
                    <button
                      key={`bind-${folder.id}`}
                      type="button"
                      className={`doc-folder-chip ${
                        contextFolderId === folder.id ? 'is-on is-bound' : ''
                      }`}
                      onClick={() => {
                        onBindFolder(folder.id)
                        setIsOpen(false)
                      }}
                    >
                      ใช้โฟลเดอร์ «{folder.name}»
                    </button>
                  ))}
                </div>
              )}
              <p className="doc-dropdown-hint">
                พิมพ์ /folder ในแชท หรือกดค้นหา เพื่อล็อกโฟลเดอร์ให้ AI
              </p>
            </div>
          )}

          <div className="doc-dropdown-block is-files">
            {documents.length === 0 ? (
              <div className="doc-dropdown-empty">
                {inProject
                  ? 'ยังไม่มีไฟล์ในโปรเจกต์ — กด “อัปเข้าโปรเจกต์” เพื่อให้ทุกคนและทุกห้องแชทใช้ร่วมกัน'
                  : 'ยังไม่มีเอกสาร'}
              </div>
            ) : hasFolders ? (
              <>
                {groups.named.map(([name, docs]) => (
                  <div key={name} className="doc-dropdown-group">
                    <div className="doc-dropdown-section-title">
                      <FolderOpenIcon />
                      <span>โฟลเดอร์ · {name}</span>
                    </div>
                    {renderDocs(docs)}
                  </div>
                ))}
                {groups.root.length > 0 && (
                  <div className="doc-dropdown-group">
                    <div className="doc-dropdown-section-title">
                      {inProject ? 'รากโปรเจกต์ / แชทนี้' : 'ไฟล์โปรเจกต์ / แชท'}
                    </div>
                    {renderDocs(groups.root)}
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="doc-dropdown-group">
                  <div className="doc-dropdown-section-title">เอกสาร Word</div>
                  {renderDocs(groups.root.filter((d) => d.filename.endsWith('.docx')))}
                </div>
                <div className="doc-dropdown-group">
                  <div className="doc-dropdown-section-title">เอกสาร PDF</div>
                  {renderDocs(groups.root.filter((d) => d.filename.endsWith('.pdf')))}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default DocumentDropdown
