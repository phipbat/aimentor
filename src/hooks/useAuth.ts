import { useCallback, useEffect, useState } from 'react'
import * as chatApi from '../services/chatApi'
import type { AuthResult, AuthUser, WelcomeInfo } from '../types'

/**
 * สถานะการเข้าสู่ระบบของทั้งแอป เรียกที่ App.tsx ที่เดียว
 * token เก็บไว้ใน localStorage ตัว chatApi จะแนบไปกับทุก request ให้เอง
 */
export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null)
  // มี token เก่าอยู่ก็ต้องรอเช็คก่อนว่ายังใช้ได้ไหม ระหว่างนั้นยังไม่ต้องเด้งไปหน้า login
  const [isChecking, setIsChecking] = useState(() => Boolean(chatApi.getToken()))
  // คำทักทาย + ข้อมูลผู้เชี่ยวชาญ มรอ. (ถ้าเจอ) แยกเป็นฟิลด์ — โชว์ในหน้าว่างของแชทใหม่
  const [welcome, setWelcome] = useState<WelcomeInfo | null>(null)

  const logout = useCallback(() => {
    chatApi.clearToken()
    setUser(null)
    setWelcome(null)
  }, [])

  // token หมดอายุระหว่างใช้งาน -> เตะออกทันที
  useEffect(() => {
    chatApi.setUnauthorizedHandler(() => setUser(null))
  }, [])

  useEffect(() => {
    if (!chatApi.getToken()) return

    let cancelled = false
    chatApi
      .fetchMe()
      .then((me) => {
        if (!cancelled) setUser(me)
      })
      .catch(() => {
        chatApi.clearToken()
      })
      .finally(() => {
        if (!cancelled) setIsChecking(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  // มีผู้ใช้พร้อมใช้งานแล้ว ไม่ว่าจะเพิ่งล็อกอิน/สมัครใหม่ หรือเปิดแอปมาด้วย token เดิม
  // -> ไปขอคำทักทายมาโชว์ทุกครั้ง จะได้เห็นข้อมูลผลงานวิจัยล่าสุดเสมอ ไม่ใช่แค่ตอนสมัครครั้งแรก
  useEffect(() => {
    if (!user) return

    let cancelled = false
    chatApi
      .fetchWelcome()
      .then((info) => {
        if (cancelled) return
        setWelcome(info)
        // ถ้า welcome ได้ชื่อไทยจากทะเบียน ให้อัปเดตโชว์ใน UI ทันที
        const thai = (info.full_name || '').trim()
        if (thai && /[\u0E00-\u0E7F]/.test(thai)) {
          setUser((prev) => (prev ? { ...prev, full_name: thai } : prev))
        }
      })
      .catch(() => {})

    return () => {
      cancelled = true
    }
  }, [user?.id])

  const applyResult = (result: AuthResult) => {
    chatApi.saveToken(result.access_token)
    setUser(result.user)
  }

  const login = async (email: string, password: string) => {
    applyResult(await chatApi.login(email, password))
  }

  const register = async (fullName: string, email: string, password: string) => {
    applyResult(await chatApi.register(fullName, email, password))
  }

  const updateFullName = async (fullName: string) => {
    applyResult(await chatApi.updateFullName(fullName))
  }

  return { user, isChecking, login, register, logout, welcome, updateFullName }
}
