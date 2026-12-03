import { useCallback, useEffect, useRef, useState } from 'react'
import { isRequestCanceled } from '../services/chatApi'
import { fetchFormDetail } from '../services/formsApi'
import type { ResearchForm, ResearchFormDetail } from '../services/formsApi'

/**
 * แบบฟอร์มที่กำลังเปิดดูอยู่ในแผงด้านขวา
 *
 * แยกออกมาจาก useChat เพราะไม่เกี่ยวกับบทสนทนาหรือไฟล์ที่ผู้ใช้อัปโหลด
 * ข้อมูลมาจาก API ของเว็บ สวพ. คนละระบบกัน
 */
export function useFormPreview() {
  const [form, setForm] = useState<ResearchForm | null>(null)
  const [detail, setDetail] = useState<ResearchFormDetail | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [hasFailed, setHasFailed] = useState(false)
  const requestRef = useRef<AbortController | null>(null)

  const open = useCallback((next: ResearchForm) => {
    // กดสลับฟอร์มเร็ว ๆ แล้วคำขอเก่ามาถึงทีหลัง จะทับเนื้อหาของฟอร์มที่เพิ่งเลือก
    requestRef.current?.abort()
    const controller = new AbortController()
    requestRef.current = controller

    setForm(next)
    setDetail(null)
    setHasFailed(false)
    setIsLoading(true)

    fetchFormDetail(next.id, controller.signal)
      .then((data) => {
        setDetail(data)
        setIsLoading(false)
      })
      .catch((error) => {
        if (isRequestCanceled(error)) return
        setHasFailed(true)
        setIsLoading(false)
      })
  }, [])

  const close = useCallback(() => {
    requestRef.current?.abort()
    setForm(null)
    setDetail(null)
    setHasFailed(false)
    setIsLoading(false)
  }, [])

  useEffect(() => () => requestRef.current?.abort(), [])

  return { form, detail, isLoading, hasFailed, open, close }
}
