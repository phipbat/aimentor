import ChatComposer from '../components/ChatComposer'
import ChatMessages from '../components/ChatMessages'
import FormImagePad from '../components/FormImagePad'
import { useChatOutlet } from '../hooks/useChatOutlet'

/** route: /chat — รายการข้อความ + ช่องพิมพ์ */
function ChatView() {
  const {
    chat,
    auth,
    formPreview,
    openDocument,
    triggerFileInput,
    triggerProjectFileInput
  } = useChatOutlet()
  const projectId = chat.activeSession?.project_id ?? null

  return (
    <>
      <ChatMessages
        messages={chat.messages}
        documents={chat.uploadedDocs}
        isLoading={chat.isLoading}
        isReady={chat.isInitialized && !chat.isHistoryLoading}
        messagesEndRef={chat.messagesEndRef}
        onOpenDocument={openDocument}
        onOpenCitation={chat.openCitation}
        onAskChoice={chat.handleSend}
        formScope={chat.formScope}
        formFields={chat.formSchema?.fields}
        formValues={chat.formValues}
        onFillFromMessage={chat.fillScopeFromText}
        onApplyTable={chat.applyFormTable}
        onNextTopic={chat.formScope ? () => chat.nextFormTopic() : undefined}
        welcome={auth.welcome}
      />
      <ChatComposer
        value={chat.inputValue}
        onChange={chat.setInputValue}
        onSubmit={(e) => {
          void chat.handleSend(e)
        }}
        onAttach={triggerFileInput}
        onAttachToProject={
          projectId != null ? () => triggerProjectFileInput(projectId) : undefined
        }
        projectFolders={projectId != null ? chat.projectFolders[projectId] || [] : []}
        contextFolderId={chat.activeSession?.context_folder_id ?? null}
        contextFolderName={chat.activeSession?.context_folder_name ?? null}
        onPickFolder={
          projectId != null
            ? (name) => {
                void chat.bindSessionFolderByQuery(name)
              }
            : undefined
        }
        aiMode={
          String(chat.activeSession?.ai_mode || '').toLowerCase() === 'docs' ? 'docs' : 'general'
        }
        onAiModeChange={(mode) => {
          void chat.setAiMode(mode)
        }}
        onOpenForm={formPreview.open}
        isLoading={chat.isLoading}
      />
      {chat.imagePad && (
        <FormImagePad
          title={chat.imagePad.title}
          initialTab={chat.imagePad.initialTab || 'research'}
          projectTitle={(() => {
            const fields = chat.formSchema?.fields || []
            const entries = Object.entries(chat.formValues)
              .map(([id, val]) => {
                const field = fields.find((f) => f.id === id)
                const label = field?.label || ''
                const value = String(val || '').trim()
                return { label, value }
              })
              .filter((row) => row.value && /ชื่อโครงการ/.test(row.label))
            // เริ่มจากชื่อโครงการภาษาไทยก่อน แล้วค่อยอังกฤษ / ค่าอื่น
            const thai = entries.find((row) => /ไทย|thai|\(ภาษาไทย\)/i.test(row.label))
            if (thai?.value) return thai.value
            const anyTitle = entries.find((row) => !/อังกฤษ|english/i.test(row.label))
            return anyTitle?.value || entries[0]?.value || ''
          })()}
          facultyHint={chat.profile?.faculty || chat.profile?.unit || ''}
          researcherName={chat.profile?.full_name || chat.profile?.display_name || ''}
          researcherId={chat.profile?.users_id ?? null}
          onClose={chat.closeImagePad}
          onSave={chat.saveImagePad}
        />
      )}
    </>
  )
}

export default ChatView
