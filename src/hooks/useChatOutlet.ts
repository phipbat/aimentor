import { useOutletContext } from 'react-router-dom'
import type { ChatSession, DocItem } from '../types'
import type { useAuth } from './useAuth'
import type { useChat } from './useChat'
import type { useFormPreview } from './useFormPreview'

interface PromptConfig {
  title: string
  placeholder: string
  value?: string
  onConfirm: (value: string) => void
  onSuggest?: (
    query: string
  ) => Promise<Array<{ value: string; label: string; detail?: string }>>
}

/** ของที่ ChatLayout เตรียมไว้ให้ route ลูกใช้ */
export interface ChatOutletContext {
  chat: ReturnType<typeof useChat>
  auth: ReturnType<typeof useAuth>
  formPreview: ReturnType<typeof useFormPreview>
  openChatSession: (session: ChatSession) => void
  openDocument: (doc: DocItem) => void
  triggerFileInput: () => void
  /** อัปโหลดเข้าคลังไฟล์โปรเจกต์ (ไม่ต้องเปิดห้องแชท) — ส่ง folderId เพื่อเก็บในโฟลเดอร์ */
  triggerProjectFileInput: (projectId: number, folderId?: number | null) => void
  openPrompt: (config: PromptConfig) => void
}

export function useChatOutlet() {
  return useOutletContext<ChatOutletContext>()
}
