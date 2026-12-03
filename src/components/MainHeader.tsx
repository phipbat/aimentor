import type { AiMode, DocItem, ProjectFolder, ProjectPresence } from '../types'
import DocumentDropdown from './DocumentDropdown'
import { SidebarToggleIcon } from './Icons'
import ProjectLiveBar from './ProjectLiveBar'

interface MainHeaderProps {
  isSidebarOpen: boolean
  onOpenSidebar: () => void
  documents: DocItem[]
  isDocumentPanelOpen: boolean
  onSelectDocument: (doc: DocItem) => void
  onDeleteDocument: (filename: string) => void
  /** สมาชิกกลุ่มที่กำลังอยู่ในโปรเจกต์เดียวกันตอนคุยแชท */
  projectPresence?: ProjectPresence[]
  selfDisplayName?: string
  projectId?: number | null
  projectFolders?: ProjectFolder[]
  onUploadToProject?: (folderId?: number | null) => void
  onCreateProjectFolder?: () => void
  /** โฟลเดอร์ที่ห้องแชทนี้ผูกไว้ให้ AI อ่าน */
  contextFolderId?: number | null
  contextFolderName?: string | null
  aiMode?: AiMode
  /** เปิดช่องค้นหาโฟลเดอร์แบบหา user */
  onSearchFolder?: () => void
  onBindFolder?: (folderId: number | null) => void
}

/** แถบบนสุด: ปุ่มเปิด sidebar (ตอนที่มันถูกพับ) ชื่อแอป และเมนูเอกสาร */
function MainHeader({
  isSidebarOpen,
  onOpenSidebar,
  documents,
  isDocumentPanelOpen,
  onSelectDocument,
  onDeleteDocument,
  projectPresence = [],
  selfDisplayName,
  projectId = null,
  projectFolders = [],
  onUploadToProject,
  onCreateProjectFolder,
  contextFolderId = null,
  contextFolderName = null,
  aiMode = 'general',
  onSearchFolder,
  onBindFolder
}: MainHeaderProps) {
  const hasOthers = projectPresence.some((p) => !p.is_self)
  const docsMode = aiMode === 'docs'

  return (
    <header className="main-header">
      <div className="header-left">
        {!isSidebarOpen && (
          <button className="sidebar-toggle-btn" onClick={onOpenSidebar}>
            <SidebarToggleIcon />
          </button>
        )}
        <span className="model-selector">AI Mentor</span>
      </div>

      {hasOthers && (
        <div className="header-presence">
          <ProjectLiveBar
            presence={projectPresence}
            compact
            selfDisplayName={selfDisplayName}
          />
        </div>
      )}

      <div className="header-right">
        {projectId != null && (
          <button
            type="button"
            className={`header-folder-chip ${docsMode || contextFolderName ? '' : 'is-all'}`}
            title={
              docsMode
                ? 'โหมดตามเอกสาร — คลิกเพื่อเลือกโฟลเดอร์ขอบเขต'
                : 'โหมดทั่วไป — คลิกเพื่อเลือกโฟลเดอร์ (จะเข้าโหมดตามเอกสาร)'
            }
            onClick={() => onSearchFolder?.()}
          >
            {docsMode
              ? contextFolderName
                ? `ตามเอกสาร · ${contextFolderName}`
                : 'ตามเอกสาร · เลือกโฟลเดอร์'
              : contextFolderName
                ? `ทั่วไป · ${contextFolderName}`
                : 'ทั่วไป'}
          </button>
        )}
        <DocumentDropdown
          documents={documents}
          isPanelOpen={isDocumentPanelOpen}
          onSelectDocument={onSelectDocument}
          onDeleteDocument={onDeleteDocument}
          projectId={projectId}
          projectFolders={projectFolders}
          onUploadToProject={onUploadToProject}
          onCreateFolder={onCreateProjectFolder}
          contextFolderId={contextFolderId}
          onSearchFolder={onSearchFolder}
          onBindFolder={onBindFolder}
        />
      </div>
    </header>
  )
}

export default MainHeader
