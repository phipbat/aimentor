import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { AimentorLogo } from '../components/Icons'
import type { useAuth } from '../hooks/useAuth'
import * as chatApi from '../services/chatApi'

type Mode = 'login' | 'register'

interface LoginViewProps {
  auth: ReturnType<typeof useAuth>
}

/** route: /login — หน้าเข้าสู่ระบบลอยป๊อบอัพทับหน้าแชทจริงของระบบ (Real Chat Workspace Overlay) */
function LoginView({ auth }: LoginViewProps) {
  const [mode, setMode] = useState<Mode>('login')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [allowRegistration, setAllowRegistration] = useState(false)

  const cardRef = useRef<HTMLDivElement>(null)

  // GSAP Entrance Animation
  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 24, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'power3.out' }
      )
    }
  }, [mode])

  // เช็คระบบว่าแอดมินเปิดรับสมัครสมาชิกหรือไม่
  useEffect(() => {
    let cancelled = false
    chatApi
      .fetchAuthConfig()
      .then((config) => {
        if (!cancelled) setAllowRegistration(config.allow_registration)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  const switchMode = (next: Mode) => {
    setMode(next)
    setError('')
    setFullName('')
    setPassword('')
    setConfirmPassword('')
  }

  const isRegister = mode === 'register'
  // เทียบตอนพิมพ์เพื่อบอกทันทีว่ารหัสไม่ตรง จะได้ไม่ต้องกดส่งก่อนถึงจะรู้
  const passwordMismatch = isRegister && confirmPassword.length > 0 && password !== confirmPassword

  const isThaiFullName = (value: string) => {
    const name = value.replace(/\s+/g, ' ').trim()
    if (name.length < 2) return false
    if (!/[\u0E00-\u0E7F]/.test(name)) return false
    if (/[A-Za-z]/.test(name)) return false
    return /^[\u0E00-\u0E7F\s.\-]+$/.test(name)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim() || !password) return
    if (isRegister && !fullName.trim()) return

    if (isRegister && !isThaiFullName(fullName)) {
      setError('ชื่อ-นามสกุลต้องเป็นภาษาไทยเท่านั้น')
      return
    }

    if (isRegister && password !== confirmPassword) {
      setError('รหัสผ่านทั้งสองช่องไม่ตรงกัน')
      return
    }

    setIsSubmitting(true)
    setError('')
    try {
      if (mode === 'login') {
        await auth.login(email.trim(), password)
      } else {
        await auth.register(fullName.trim(), email.trim(), password)
      }
    } catch (err) {
      setError(chatApi.getErrorMessage(err, 'เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ กรุณาลองใหม่อีกครั้ง'))
      setIsSubmitting(false)
    }
  }

  return (
    <div className="auth-modal-overlay">
      <div className="auth-card glass-modal" ref={cardRef}>
        <Link to="/" className="auth-brand" title="กลับหน้าแรก">
          <AimentorLogo />
          <span className="auth-brand-name">AI Mentor</span>
        </Link>

        <h1 className="auth-title">{isRegister ? 'สร้างบัญชีใหม่' : 'ยินดีต้อนรับกลับมาสู่บทสนทนา'}</h1>
        <p className="auth-subtitle">
          {isRegister
            ? 'กรอกอีเมลและรหัสผ่านเพื่อเริ่มใช้งาน AI Mentor'
            : 'กรอกอีเมลและรหัสผ่านเพื่อกลับเข้าสู่บทสนทนาของคุณ'}
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {isRegister && (
            <label className="auth-field">
              <span className="auth-label">ชื่อ-นามสกุล (Full Name) — ภาษาไทย</span>
              <input
                type="text"
                className="auth-input"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                autoComplete="name"
                placeholder="เช่น สมหญิง รักเรียน"
                lang="th"
                autoFocus
                required
              />
              <span className="auth-hint">
                กรอกเป็นภาษาไทยเท่านั้น ใช้ค้นหาผลงานวิจัยจากฐานข้อมูลผู้เชี่ยวชาญ มรอ.
              </span>
            </label>
          )}

          <label className="auth-field">
            <span className="auth-label">อีเมล (Email)</span>
            <input
              type="email"
              className="auth-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              placeholder="example@gmail.com"
              autoFocus={!isRegister}
              required
            />
            {isRegister && (
              <span className="auth-hint">ใช้อีเมลจริงที่ติดต่อได้ เช่น Gmail หรืออีเมลของมหาวิทยาลัย</span>
            )}
          </label>

          <label className="auth-field">
            <span className="auth-label">รหัสผ่าน (Password)</span>
            <input
              type="password"
              className="auth-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              minLength={isRegister ? 6 : undefined}
              required
            />
            {isRegister && <span className="auth-hint">ต้องมีความยาวอย่างน้อย 6 ตัวอักษร</span>}
          </label>

          {isRegister && (
            <label className="auth-field">
              <span className="auth-label">ยืนยันรหัสผ่าน (Confirm Password)</span>
              <input
                type="password"
                className={`auth-input ${passwordMismatch ? 'auth-input-invalid' : ''}`}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="new-password"
                minLength={6}
                required
              />
              {passwordMismatch && <span className="auth-hint auth-hint-error">รหัสผ่านไม่ตรงกัน</span>}
            </label>
          )}

          {error && <div className="auth-error">{error}</div>}

          <button
            type="submit"
            className="auth-submit"
            disabled={isSubmitting || passwordMismatch}
          >
            {isSubmitting ? 'กำลังดำเนินการ...' : isRegister ? 'สร้างบัญชีสมาชิก' : 'เข้าสู่ระบบ'}
          </button>
        </form>

        {allowRegistration && (
          <div className="auth-switch">
            {isRegister ? 'มีบัญชีอยู่แล้วใช่ไหม?' : 'ยังไม่มีบัญชีใช่ไหม?'}
            <button
              type="button"
              className="auth-switch-btn"
              onClick={() => switchMode(isRegister ? 'login' : 'register')}
            >
              {isRegister ? 'เข้าสู่ระบบ' : 'สมัครสมาชิกฟรี'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default LoginView
