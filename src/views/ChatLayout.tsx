import { useMemo, useRef, useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import '../css/chat.css'
import '../css/page.css'
import type { useAuth } from '../hooks/useAuth'
import { useChat } from '../hooks/useChat'
import type { ChatOutletContext } from '../hooks/useChatOutlet'
import { useFormPreview } from '../hooks/useFormPreview'
import { useProjectPresence, type PresenceBeat } from '../hooks/useProjectPresence'
import { usePromptDialog } from '../hooks/usePromptDialog'
import type { ChatSession, DocItem, ViewName } from '../types'
import DocumentPanel from '../components/DocumentPanel'
import FormPanel from '../components/FormPanel'
import HelpModal from '../components/HelpModal'
import * as chatApi from '../services/chatApi'
import InputModal from '../components/InputModal'
import { SidebarToggleIcon } from '../components/Icons'
import MainHeader from '../components/MainHeader'
import SearchModal from '../components/SearchModal'
import SettingsModal from '../components/SettingsModal'
import Sidebar from '../components/Sidebar'

/** ดึง id โปรเจกต์จาก URL — อ่านจาก pathname เองเพราะ useParams() ใน layout
 *  จะยังไม่เห็น param ของ route ลูก */
function projectIdFromPath(pathname: string): string | null {
  if (pathname.startsWith('/projects/join/')) return null
  const id = pathname.match(/^\/projects\/([^/]+)/)?.[1] ?? null
  if (!id || id === 'join') return null
  return id
}

/** แปลง URL ปัจจุบันเป็นชื่อหน้าจอ เพื่อให้ sidebar รู้ว่าควรแสดงอะไร */
function viewFromPath(pathname: string): ViewName {
  if (pathname.startsWith('/projects/join/')) return 'projects_dashboard'
  if (projectIdFromPath(pathname)) return 'project_workspace'
  if (pathname.startsWith('/projects')) return 'projects_dashboard'
  if (pathname.startsWith('/settings')) return 'settings'
  if (pathname.startsWith('/help')) return 'help'
  return 'chat'
}

interface ChatLayoutProps {
  auth: ReturnType<typeof useAuth>
}

/**
 * โครงหน้าจอที่ใช้ร่วมกันทุก route — sidebar, header, แผงเอกสาร และ modal
 * ตัว useChat() ถูกเรียกที่นี่ที่เดียว แล้วส่งต่อให้ route ลูกผ่าน outlet context
 */
function ChatLayout({ auth }: ChatLayoutProps) {
  const chat = useChat()
  const formPreview = useFormPreview()
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false)
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false)
  const prompt = usePromptDialog()
  const navigate = useNavigate()
  const location = useLocation()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const projectFileInputRef = useRef<HTMLInputElement>(null)
  const projectUploadIdRef = useRef<number | null>(null)
  const projectUploadFolderRef = useRef<number | null>(null)

  const currentView = viewFromPath(location.pathname)
  const projectId = projectIdFromPath(location.pathname)
  const activeProject =
    chat.projects.find((project) => String(project.id) === projectId) ?? null
  const chatProjectId = chat.activeSession?.project_id ?? null
  // แผงขวามีที่เดียว เปิดแบบฟอร์มอยู่ต้องพับแผงเอกสารเก็บ ไม่งั้นสองแผงแย่งที่กัน
  const isDocumentPanelOpen = chat.rightSidebarOpen && !formPreview.form
  const isRightPanelOpen = isDocumentPanelOpen || Boolean(formPreview.form)

  const presenceBeat: PresenceBeat | null = useMemo(() => {
    if (chatProjectId == null) return null
    const filename = chat.activeDoc?.filename || chat.formSchema?.filename || null
    // ล็อกหัวข้อไว้แล้ว = บอกกลุ่มว่าอยู่ข้อไหน แม้พับแผงเอกสารอยู่
    if (chat.formScope) {
      return {
        activity: 'editing',
        detail: chat.formScope.title,
        filename,
        topic: chat.formScope.title,
        field_id: chat.formScope.fieldIds[0] || null
      }
    }
    if (isDocumentPanelOpen && filename) {
      return {
        activity: 'files',
        detail: 'กำลังดูเอกสาร',
        filename,
        topic: null,
        field_id: null
      }
    }
    if (currentView === 'chat') {
      return {
        activity: 'chatting',
        detail: chat.activeSession?.name || 'แชท',
        filename,
        topic: null,
        field_id: null
      }
    }
    return null
  }, [
    chatProjectId,
    isDocumentPanelOpen,
    chat.formScope,
    chat.activeDoc?.filename,
    chat.formSchema?.filename,
    currentView,
    chat.activeSession?.name
  ])

  const projectPresence = useProjectPresence(
    chatProjectId,
    presenceBeat,
    chatProjectId != null &&
      (currentView === 'chat' || isDocumentPanelOpen || Boolean(chat.formScope))
  )

  const triggerFileInput = () => fileInputRef.current?.click()

  const triggerProjectFileInput = (id: number, folderId?: number | null) => {
    projectUploadIdRef.current = id
    projectUploadFolderRef.current = folderId ?? null
    projectFileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      chat.handleFileUpload(file)
      e.target.value = ''
    }
  }

  const handleProjectFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    const id = projectUploadIdRef.current
    const folderId = projectUploadFolderRef.current
    if (file && id != null) {
      void chat.uploadProjectDocument(id, file, folderId)
    }
    e.target.value = ''
    projectUploadIdRef.current = null
    projectUploadFolderRef.current = null
  }

  const openChatSession = (session: ChatSession) => {
    chat.setActiveSession(session)
    navigate('/chat')
  }

  const openDocument = (doc: DocItem) => {
    chat.selectDocument(doc)
    chat.setRightSidebarOpen(true)
    // เปิดเอกสารแล้วพับแถบซ้ายอัตโนมัติ ให้พื้นที่ดูเอกสารกว้างขึ้น
    chat.setSidebarOpen(false)
  }

  const outletContext: ChatOutletContext = {
    chat,
    auth,
    formPreview,
    openChatSession,
    openDocument,
    triggerFileInput,
    triggerProjectFileInput,
    openPrompt: prompt.openPrompt
  }

  // แผงขวามีที่เดียว เปิดแบบฟอร์มอยู่ต้องพับแผงเอกสารเก็บ ไม่งั้นสองแผงแย่งที่กัน
  return (
    <div className={`chat-layout ${isRightPanelOpen ? 'right-open' : ''}`}>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".pdf,.docx"
        className="hidden-file-input"
      />
      <input
        type="file"
        ref={projectFileInputRef}
        onChange={handleProjectFileChange}
        accept=".pdf,.docx"
        className="hidden-file-input"
      />

      <Sidebar
        isOpen={chat.sidebarOpen}
        onClose={() => chat.setSidebarOpen(false)}
        currentView={currentView}
        activeProject={activeProject}
        activeSession={chat.activeSession}
        projects={chat.projects}
        projectSessions={chat.projectSessions}
        filteredNormalSessions={chat.filteredNormalSessions}
        userName={
          auth.welcome?.full_name ||
          auth.user?.full_name ||
          auth.user?.username ||
          ''
        }
        userEmail={auth.user?.email}
        onNewChat={chat.handleNewChat}
        onOpenSearch={() => {
          chat.setSearchQuery('')
          chat.setIsSearchModalOpen(true)
        }}
        onOpenProjectsDashboard={() => navigate('/projects')}
        onSelectProject={(project) => navigate(`/projects/${project.id}`)}
        onOpenSettings={() => setIsSettingsModalOpen(true)}
        onOpenHelp={() => setIsHelpModalOpen(true)}
        onCreateProjectSession={(id) => chat.createProjectSession(id)}
        onSelectSession={openChatSession}
        onDeleteSession={chat.deleteSession}
        onLogout={auth.logout}
      />

      <div className="main-area">
        {/* หน้าโปรเจกต์มีหัวของตัวเองแล้ว — ไม่ต้องเว้นแถบ AI Mentor ค้างด้านบน */}
        {currentView === 'chat' && (
          <MainHeader
            isSidebarOpen={chat.sidebarOpen}
            onOpenSidebar={() => chat.setSidebarOpen(true)}
            documents={chat.uploadedDocs}
            isDocumentPanelOpen={chat.rightSidebarOpen}
            onSelectDocument={openDocument}
            onDeleteDocument={chat.deleteDocument}
            projectPresence={projectPresence}
            selfDisplayName={
              auth.welcome?.full_name || auth.user?.full_name || undefined
            }
            projectId={chatProjectId}
            projectFolders={
              chatProjectId != null ? chat.projectFolders[chatProjectId] || [] : []
            }
            contextFolderId={chat.activeSession?.context_folder_id ?? null}
            contextFolderName={chat.activeSession?.context_folder_name ?? null}
            aiMode={
              String(chat.activeSession?.ai_mode || '').toLowerCase() === 'docs' ? 'docs' : 'general'
            }
            onSearchFolder={
              chat.activeSession && chatProjectId != null
                ? () => {
                    chat.setInputValue('/folder ')
                  }
                : undefined
            }
            onBindFolder={
              chat.activeSession && chatProjectId != null
                ? (folderId) => {
                    void chat.bindSessionFolder(folderId)
                  }
                : undefined
            }
            onUploadToProject={
              chatProjectId != null
                ? (folderId) => triggerProjectFileInput(chatProjectId, folderId)
                : undefined
            }
            onCreateProjectFolder={
              chatProjectId != null
                ? () => {
                    prompt.openPrompt({
                      title: 'สร้างโฟลเดอร์ในโปรเจกต์',
                      placeholder: 'ชื่อโฟลเดอร์ เช่น แบบฟอร์ม / เอกสารอ้างอิง',
                      value: '',
                      onConfirm: (name) => {
                        void chat.createProjectFolder(chatProjectId, name)
                      }
                    })
                  }
                : undefined
            }
          />
        )}

        {/* ตอนพับ sidebar ในหน้าโปรเจกต์ ยังต้องมีปุ่มเปิดกลับ */}
        {currentView !== 'chat' && !chat.sidebarOpen && (
          <div className="project-page-topbar">
            <button
              type="button"
              className="sidebar-toggle-btn"
              onClick={() => chat.setSidebarOpen(true)}
              aria-label="เปิดแถบด้านข้าง"
            >
              <SidebarToggleIcon />
            </button>
          </div>
        )}

        <div className="chat-body">
          <Outlet context={outletContext} />
        </div>

        <footer className="disclaimer">
          AI Mentor เป็นผู้ช่วยด้วย AI สำหรับงานวิจัยและงานเอกสาร คำตอบอาจคลาดเคลื่อนได้
          กรุณาตรวจสอบกับเอกสารต้นฉบับก่อนนำไปใช้อ้างอิง
        </footer>
      </div>

      <DocumentPanel
        activeDoc={chat.activeDoc}
        isOpen={isDocumentPanelOpen}
        pdfSearchQuery={chat.pdfSearchQuery}
        reloadCounter={chat.reloadCounter}
        onClose={() => chat.setRightSidebarOpen(false)}
        formSchema={chat.formSchema}
        formValues={chat.formValues}
        isFormLoading={chat.isFormLoading}
        isFormSaving={chat.isFormSaving}
        formNotice={chat.formNotice}
        onLoadForm={chat.loadFormSchema}
        onChangeFormValue={chat.changeFormValue}
        onCommitFormValue={chat.commitFormValue}
        onDownloadForm={chat.downloadFormDocx}
        citationFocus={chat.citationFocus}
        onReturnToCitationChat={chat.returnToCitationChat}
        onClearCitationFocus={chat.clearCitationFocus}
        formLayout={chat.formLayout}
        onChangeFormLayout={chat.changeFormLayout}
        onDocumentRestored={chat.reloadDocument}
        autofillProgress={chat.autofillProgress}
        onStartInterview={() => { void chat.startFormInterview(undefined, true) }}
        onOpenImageTool={chat.openImageTool}
        formTopics={chat.formTopics}
        formScope={chat.formScope}
        onFormFieldPick={chat.focusFormField}
        askedTopics={chat.askedTopics}
        onScopeTopic={chat.scopeFormTopic}
        onClearScope={chat.clearFormScope}
        projectPresence={projectPresence}
        profile={chat.profile}
        profiles={chat.profiles}
        onForgetProfile={chat.forgetProfile}
        onRemoveDirectoryPerson={chat.removeDirectoryPerson}
        maxTeamResearchers={chat.maxTeamResearchers}
        directoryFromProject={chat.activeSession?.project_id != null}
        onFillFromDirectory={() => {
          // โปรเจกต์ → ดึงจากสมาชิกกลุ่ม / นอกโปรเจกต์ → ค้นชื่อจากทะเบียน
          const ownName =
            auth.welcome?.full_name ||
            auth.user?.full_name ||
            ''
          const count = chat.profiles.length
          const maxTeam = chat.maxTeamResearchers
          void chat.fillOwnDirectoryData(ownName).then((result) => {
            if (result !== 'need-name') return
            prompt.openPrompt({
              title:
                count === 0
                  ? 'รู้รวมนักวิจัย (คนแรก = หัวหน้าโครงการ)'
                  : `รู้รวมนักวิจัยเพิ่ม (ตอนนี้ ${count}/${maxTeam})`,
              placeholder: 'พิมพ์ชื่อ-นามสกุล เพื่อค้นจากทะเบียน',
              value: count === 0 ? ownName : '',
              onSuggest: async (query) => {
                const people = await chatApi.searchExperts(query)
                return people.map((person) => ({
                  value: person.full_name,
                  label: person.display_name || person.full_name,
                  detail: [person.position, person.faculty || person.unit]
                    .filter(Boolean)
                    .join(' · ')
                }))
              },
              onConfirm: (name) => {
                void chat.fillHeaderFromDirectory(name)
              }
            })
          })
        }}
      />

      <FormPanel
        form={formPreview.form}
        detail={formPreview.detail}
        isLoading={formPreview.isLoading}
        hasFailed={formPreview.hasFailed}
        isImporting={chat.isLoading}
        onFill={async (form) => {
          // ส่งชื่อไปด้วย จะได้เปิดจากไฟล์ในเครื่องทันที ไม่รอโหลดจากเว็บ สวพ.
          if (await chat.importResearchForm(form.id, form.title)) {
            formPreview.close()
          }
        }}
        onClose={formPreview.close}
      />

      {isSettingsModalOpen && (
        <SettingsModal
          user={auth.user}
          onClose={() => setIsSettingsModalOpen(false)}
        />
      )}

      {isHelpModalOpen && (
        <HelpModal
          onClose={() => setIsHelpModalOpen(false)}
        />
      )}

      {chat.isSearchModalOpen && (
        <SearchModal
          searchQuery={chat.searchQuery}
          onSearchQueryChange={chat.setSearchQuery}
          filteredNormalSessions={chat.filteredNormalSessions}
          projects={chat.projects}
          projectSessions={chat.projectSessions}
          activeSession={chat.activeSession}
          onSelectSession={(session) => {
            openChatSession(session)
            chat.setIsSearchModalOpen(false)
          }}
          onNewChat={() => {
            chat.handleNewChat()
            chat.setIsSearchModalOpen(false)
          }}
          onClose={() => chat.setIsSearchModalOpen(false)}
        />
      )}

      {prompt.dialog && (
        <InputModal
          title={prompt.dialog.title}
          placeholder={prompt.dialog.placeholder}
          onSuggest={prompt.dialog.onSuggest}
          value={prompt.dialog.value}
          onChange={prompt.changeValue}
          onConfirm={prompt.confirm}
          onClose={prompt.close}
        />
      )}
    </div>
  )
}

export default ChatLayout
