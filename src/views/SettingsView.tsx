import { useEffect, useState } from 'react'
import { CheckIcon, LogoutIcon, SettingsIcon, SparkleIcon } from '../components/Icons'
import { useAppDialog } from '../hooks/useAppDialog'
import { useChatOutlet } from '../hooks/useChatOutlet'
import * as chatApi from '../services/chatApi'
import type { TokenUsage } from '../types'

const formatNumber = (value: number) => value.toLocaleString('en-US')

/** ยอดน้อย ๆ ต้องโชว์ทศนิยมเยอะกว่า ไม่งั้นทุกอย่างจะกลายเป็น $0.00 หมด */
const formatUsd = (value: number) => {
  if (value === 0) return '$0.00'
  if (value < 0.01) return `$${value.toFixed(4)}`
  return `$${value.toFixed(2)}`
}

/** route: /settings — ข้อมูลบัญชี ปริมาณการใช้ token และการเปลี่ยนรหัสผ่าน */
function SettingsView() {
  const { auth } = useChatOutlet()
  const dialog = useAppDialog()
  const [usage, setUsage] = useState<TokenUsage | null>(null)
  const [usageError, setUsageError] = useState('')

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    let cancelled = false
    chatApi
      .fetchUsage()
      .then((data) => {
        if (!cancelled) setUsage(data)
      })
      .catch((err) => {
        if (!cancelled) setUsageError(chatApi.getErrorMessage(err, 'โหลดข้อมูลการใช้งานไม่สำเร็จ'))
      })
    return () => {
      cancelled = true
    }
  }, [])

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (newPassword !== confirmPassword) {
      setError('รหัสผ่านใหม่ทั้งสองช่องไม่ตรงกัน')
      return
    }

    setIsSaving(true)
    try {
      const result = await chatApi.changePassword(currentPassword, newPassword)
      // backend ออก token ใหม่มาให้ ต้องเก็บทับตัวเดิมไม่งั้นจะโดนเตะออกตอน request ถัดไป
      chatApi.saveToken(result.access_token)
      setSuccess('เปลี่ยนรหัสผ่านเรียบร้อยแล้ว')
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
    } catch (err) {
      setError(chatApi.getErrorMessage(err, 'เปลี่ยนรหัสผ่านไม่สำเร็จ กรุณาลองใหม่อีกครั้ง'))
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="page-scroll">
      <div className="page-container">
        <header className="page-header">
          <span className="page-header-icon"><SettingsIcon /></span>
          <div>
            <h1 className="page-title">ตั้งค่า</h1>
            <p className="page-subtitle">จัดการบัญชีและดูปริมาณการใช้งานของคุณ</p>
          </div>
        </header>

        <section className="settings-card">
          <h2 className="settings-card-title">บัญชีผู้ใช้</h2>
          <dl className="settings-info">
            <div className="settings-info-row">
              <dt>ชื่อ-นามสกุล</dt>
              <dd>{auth.welcome?.full_name || auth.user?.full_name || '-'}</dd>
            </div>
            <div className="settings-info-row">
              <dt>ชื่อผู้ใช้</dt>
              <dd>{auth.user?.username || '-'}</dd>
            </div>
            <div className="settings-info-row">
              <dt>อีเมล</dt>
              <dd>{auth.user?.email || '-'}</dd>
            </div>
          </dl>

          <FullNameEditor
            currentName={auth.user?.full_name || auth.welcome?.full_name || ''}
            onSave={async (name) => {
              await auth.updateFullName(name)
            }}
          />
        </section>

        <section className="settings-card">
          <h2 className="settings-card-title">
            <span className="settings-title-icon"><SparkleIcon /></span>
            ปริมาณการใช้ token
          </h2>
          <p className="settings-card-desc">
            token คือหน่วยที่โมเดล AI ใช้คิดค่าบริการ ทุกคำตอบจะนับทั้งเนื้อหาเอกสารและ
            ประวัติการสนทนาที่ต้องอ่าน รวมกับข้อความที่ตอบกลับมา
          </p>

          {usageError && <div className="settings-alert error">{usageError}</div>}

          {!usage && !usageError && <div className="settings-placeholder">กำลังโหลดข้อมูลการใช้งาน...</div>}

          {usage && (
            <>
              {usage.budget_usd !== null && usage.remaining_usd !== null && (
                <div className="budget-panel">
                  <div className="budget-head">
                    <span className="budget-label">วงเงินของคุณ</span>
                    <span className="budget-figure">
                      {formatUsd(usage.estimated_cost_usd)}
                      <small> จาก {formatUsd(usage.budget_usd)}</small>
                    </span>
                  </div>

                  <div className="budget-bar">
                    <div
                      className={`budget-bar-fill ${
                        usage.remaining_usd <= 0
                          ? 'depleted'
                          : usage.estimated_cost_usd / usage.budget_usd >= 0.8
                            ? 'warning'
                            : ''
                      }`}
                      style={{
                        width: `${Math.min(
                          100,
                          (usage.estimated_cost_usd / usage.budget_usd) * 100
                        )}%`
                      }}
                    />
                  </div>

                  {usage.remaining_usd > 0 ? (
                    <p className="budget-note">
                      เหลืออีก {formatUsd(usage.remaining_usd)} — ราว{' '}
                      <strong>{formatNumber(usage.remaining_tokens ?? 0)} token</strong>
                      ตามสัดส่วนการอ่านและเขียนที่ใช้อยู่ตอนนี้
                    </p>
                  ) : (
                    <p className="budget-note depleted">
                      ใช้วงเงินครบแล้ว ติดต่อผู้ดูแลระบบเพื่อเติมวงเงิน
                    </p>
                  )}
                </div>
              )}

              <div className="usage-grid">
                <div className="usage-box">
                  <span className="usage-label">token ทั้งหมด</span>
                  <strong className="usage-value">{formatNumber(usage.total_tokens)}</strong>
                  <span className="usage-sub">{formatUsd(usage.estimated_cost_usd)}</span>
                </div>
                <div className="usage-box">
                  <span className="usage-label">เดือนนี้</span>
                  <strong className="usage-value">{formatNumber(usage.month_tokens)}</strong>
                  <span className="usage-sub">{formatUsd(usage.month_cost_usd)}</span>
                </div>
                <div className="usage-box">
                  <span className="usage-label">จำนวนคำตอบของ AI</span>
                  <strong className="usage-value">{formatNumber(usage.reply_count)}</strong>
                  <span className="usage-sub">นับตั้งแต่เริ่มใช้งาน</span>
                </div>
              </div>

              <dl className="settings-info">
                <div className="settings-info-row">
                  <dt>token ขาเข้า (ส่วนที่ AI อ่าน)</dt>
                  <dd>
                    {formatNumber(usage.prompt_tokens)}
                    <span className="settings-info-note">
                      ${usage.input_price_per_1m} / 1M
                    </span>
                  </dd>
                </div>
                <div className="settings-info-row">
                  <dt>token ขาออก (ส่วนที่ AI เขียน)</dt>
                  <dd>
                    {formatNumber(usage.completion_tokens)}
                    <span className="settings-info-note">
                      ${usage.output_price_per_1m} / 1M
                    </span>
                  </dd>
                </div>
                <div className="settings-info-row">
                  <dt>ค่าใช้จ่ายโดยประมาณ</dt>
                  <dd>{formatUsd(usage.estimated_cost_usd)}</dd>
                </div>
                <div className="settings-info-row">
                  <dt>เงิน 1 ดอลลาร์ได้กี่ token</dt>
                  <dd>~{formatNumber(usage.tokens_per_usd)} token</dd>
                </div>
                <div className="settings-info-row">
                  <dt>โมเดลที่ใช้</dt>
                  <dd>{usage.model}</dd>
                </div>
              </dl>

              <p className="settings-footnote">
                ค่าใช้จ่ายนี้คำนวณจากอัตราด้านบน เป็นตัวเลขประมาณการ ไม่ใช่ยอดจริงจาก OpenAI
                ยอดที่ถูกเรียกเก็บจริงให้ดูที่หน้าบิลของ OpenAI
                {usage.untracked_replies > 0 && (
                  <>
                    {' '}
                    และยังไม่รวมคำตอบ {formatNumber(usage.untracked_replies)} ครั้งแรก ๆ
                    ที่ส่งไปก่อนระบบจะเริ่มเก็บสถิติการใช้งาน
                  </>
                )}
              </p>
            </>
          )}
        </section>

        <section className="settings-card">
          <h2 className="settings-card-title">เปลี่ยนรหัสผ่าน</h2>
          <p className="settings-card-desc">
            ตั้งอย่างน้อย 6 ตัวอักษร และอย่าใช้รหัสผ่านซ้ำกับบริการอื่น
          </p>

          <form className="settings-form" onSubmit={handleChangePassword}>
            <label className="settings-field">
              <span className="settings-label">รหัสผ่านปัจจุบัน</span>
              <input
                type="password"
                className="settings-input"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </label>

            <label className="settings-field">
              <span className="settings-label">รหัสผ่านใหม่</span>
              <input
                type="password"
                className="settings-input"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                autoComplete="new-password"
                minLength={6}
                required
              />
            </label>

            <label className="settings-field">
              <span className="settings-label">ยืนยันรหัสผ่านใหม่</span>
              <input
                type="password"
                className="settings-input"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                minLength={6}
                required
              />
            </label>

            {error && <div className="settings-alert error">{error}</div>}
            {success && (
              <div className="settings-alert success">
                <span className="settings-alert-icon"><CheckIcon /></span>
                {success}
              </div>
            )}

            <div className="settings-actions">
              <button type="submit" className="btn-pill-primary" disabled={isSaving}>
                {isSaving ? 'กำลังบันทึก...' : 'เปลี่ยนรหัสผ่าน'}
              </button>
            </div>
          </form>
        </section>

        <section className="settings-card">
          <h2 className="settings-card-title">ออกจากระบบ</h2>
          <p className="settings-card-desc">
            ออกจากระบบเฉพาะเครื่องนี้ ห้องแชท เอกสาร และโปรเจกต์ยังอยู่ครบเหมือนเดิม
          </p>
          <div className="settings-actions">
            <button
              type="button"
              className="btn-danger-outline"
              onClick={() => {
                void dialog
                  .confirm({
                    title: 'ออกจากระบบ',
                    message: 'ต้องการออกจากระบบ AI Mentor ใช่ไหม',
                    confirmLabel: 'ออกจากระบบ',
                    danger: true
                  })
                  .then((ok) => {
                    if (ok) auth.logout()
                  })
              }}
            >
              <LogoutIcon />
              ออกจากระบบ
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}

function FullNameEditor({
  currentName,
  onSave
}: {
  currentName: string
  onSave: (name: string) => Promise<void>
}) {
  const [name, setName] = useState(currentName)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    setName(currentName)
  }, [currentName])

  const isThaiName = (value: string) => {
    const text = value.replace(/\s+/g, ' ').trim()
    if (text.length < 2) return false
    if (!/[\u0E00-\u0E7F]/.test(text)) return false
    if (/[A-Za-z]/.test(text)) return false
    return /^[\u0E00-\u0E7F\s.\-]+$/.test(text)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    const trimmed = name.replace(/\s+/g, ' ').trim()
    if (!isThaiName(trimmed)) {
      setError('ชื่อ-นามสกุลต้องเป็นภาษาไทยเท่านั้น')
      return
    }
    setSaving(true)
    try {
      await onSave(trimmed)
      setSuccess('บันทึกชื่อ-นามสกุลแล้ว')
    } catch (err) {
      setError(chatApi.getErrorMessage(err, 'บันทึกชื่อไม่สำเร็จ'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="settings-form" onSubmit={handleSave} style={{ marginTop: 16 }}>
      <label className="auth-field">
        <span className="auth-label">แก้ชื่อ-นามสกุล (ภาษาไทย)</span>
        <input
          type="text"
          className="auth-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="เช่น พิพัฒน์ เพ็ชรแบน"
          lang="th"
          autoComplete="name"
        />
        <span className="auth-hint">ชื่อนี้จะโชว์ในกลุ่มโปรเจกต์และรายชื่อผู้ร่วม</span>
      </label>
      {error && <div className="settings-alert error">{error}</div>}
      {success && (
        <div className="settings-alert success">
          <span className="settings-alert-icon"><CheckIcon /></span>
          {success}
        </div>
      )}
      <div className="settings-actions">
        <button type="submit" className="btn-pill-primary" disabled={saving}>
          {saving ? 'กำลังบันทึก...' : 'บันทึกชื่อ'}
        </button>
      </div>
    </form>
  )
}

export default SettingsView
