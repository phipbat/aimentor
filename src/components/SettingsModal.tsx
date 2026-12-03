import { useEffect, useState } from 'react'
import type { AuthUser } from '../types'
import type { TokenUsage } from '../types'
import { CheckIcon, SearchIcon, SettingsIcon, ShieldIcon, UserIcon, XIcon } from './Icons'
import * as chatApi from '../services/chatApi'

interface SettingsModalProps {
  user: AuthUser | null
  onClose: () => void
}

const formatNumber = (value: number) => value.toLocaleString('en-US')

const formatUsd = (value: number) => {
  if (value === 0) return '$0.00'
  if (value < 0.01) return `$${value.toFixed(4)}`
  return `$${value.toFixed(2)}`
}

function SettingsModal({ user, onClose }: SettingsModalProps) {
  const [activeTab, setActiveTab] = useState<'general' | 'account' | 'usage' | 'password'>('general')
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('aimentor_theme') as 'dark' | 'light') || 'dark'
  })
  const [lang, setLang] = useState<string>(() => {
    return localStorage.getItem('aimentor_lang') || 'th'
  })

  const [usage, setUsage] = useState<TokenUsage | null>(null)
  const [usageError, setUsageError] = useState('')

  const handleThemeChange = (newTheme: 'dark' | 'light') => {
    setTheme(newTheme)
    localStorage.setItem('aimentor_theme', newTheme)
    if (newTheme === 'light') {
      document.body.classList.add('light-mode')
    } else {
      document.body.classList.remove('light-mode')
    }
  }

  const handleLangChange = (newLang: string) => {
    setLang(newLang)
    localStorage.setItem('aimentor_lang', newLang)
  }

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
      chatApi.saveToken(result.access_token)
      setSuccess('เปลี่ยนรหัสผ่านเรียบร้อยแล้ว')
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
    } catch (err) {
      setError(chatApi.getErrorMessage(err, 'ไม่สามารถเปลี่ยนรหัสผ่านได้ กรุณาลองใหม่อีกครั้ง'))
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="modal-backdrop center-modal-backdrop" onClick={onClose}>
      <div className="modal-content claude-settings-dialog" onClick={(e) => e.stopPropagation()}>
        {/* Left Sidebar Menu */}
        <div className="claude-settings-sidebar">
          <div className="claude-settings-sidebar-header">
            <span className="search-placeholder-icon"><SearchIcon /></span>
            <input type="text" placeholder="ค้นหาการตั้งค่า" className="claude-settings-search" />
          </div>

          <div className="claude-settings-nav-section">
            <div className="claude-nav-group-label">การตั้งค่า</div>
            <button
              type="button"
              className={`claude-nav-item ${activeTab === 'general' ? 'active' : ''}`}
              onClick={() => setActiveTab('general')}
            >
              <span className="claude-nav-icon"><SettingsIcon /></span>
              ทั่วไป
            </button>
            <button
              type="button"
              className={`claude-nav-item ${activeTab === 'account' ? 'active' : ''}`}
              onClick={() => setActiveTab('account')}
            >
              <span className="claude-nav-icon"><UserIcon /></span>
              บัญชีผู้ใช้
            </button>
            <button
              type="button"
              className={`claude-nav-item ${activeTab === 'usage' ? 'active' : ''}`}
              onClick={() => setActiveTab('usage')}
            >
              <span className="claude-nav-icon"><ShieldIcon /></span>
              การใช้งาน Token
            </button>
            <button
              type="button"
              className={`claude-nav-item ${activeTab === 'password' ? 'active' : ''}`}
              onClick={() => setActiveTab('password')}
            >
              <span className="claude-nav-icon"><ShieldIcon /></span>
              เปลี่ยนรหัสผ่าน
            </button>
          </div>
        </div>

        {/* Right Main Content Panel */}
        <div className="claude-settings-main">
          <button className="claude-close-btn" onClick={onClose} aria-label="ปิดการตั้งค่า">
            <XIcon />
          </button>

          <div className="claude-settings-content-body">
            {activeTab === 'general' && (
              <div className="claude-tab-pane">
                <h3 className="claude-pane-title">ทั่วไป</h3>
                
                <div className="claude-profile-section">
                  <div className="claude-avatar-row">
                    <div className="claude-avatar-left">
                      <div className="claude-field-title">รูปโปรไฟล์</div>
                      <div className="claude-field-desc">รูปแทนตัวของคุณในระบบห้องแชท</div>
                    </div>
                    <div className="claude-user-avatar-circle">
                      {(user?.username || 'U').charAt(0).toUpperCase()}
                    </div>
                  </div>

                  <div className="claude-field-group">
                    <label className="claude-field-title">ชื่อผู้ใช้งาน</label>
                    <input type="text" readOnly value={user?.username || '-'} className="claude-input readonly" />
                  </div>

                  <div className="claude-field-group">
                    <label className="claude-field-title">อีเมล</label>
                    <input
                      type="text"
                      readOnly
                      value={user?.email || 'ยังไม่ได้ระบุอีเมล'}
                      className="claude-input readonly"
                    />
                  </div>

                  <div className="claude-divider" />

                  <h4 className="claude-subhead">การแสดงผลและภาษา</h4>
                  
                  <div className="claude-pref-row">
                    <div>
                      <div className="claude-field-title">ธีมการแสดงผล</div>
                      <div className="claude-field-desc">เลือกรูปแบบธีมสำหรับพื้นที่ทำงานของคุณ</div>
                    </div>
                    <div className="claude-theme-selector">
                      <button
                        type="button"
                        className={`theme-btn ${theme === 'dark' ? 'active' : ''}`}
                        onClick={() => handleThemeChange('dark')}
                      >
                        ธีมมืด (Dark)
                      </button>
                      <button
                        type="button"
                        className={`theme-btn ${theme === 'light' ? 'active' : ''}`}
                        onClick={() => handleThemeChange('light')}
                      >
                        ธีมสว่าง (Light)
                      </button>
                    </div>
                  </div>

                  <div className="claude-pref-row">
                    <div>
                      <div className="claude-field-title">ภาษาในการตอบกลับ</div>
                      <div className="claude-field-desc">ภาษาหลักสำหรับคำตอบและการสรุปผลของ AI</div>
                    </div>
                    <select
                      className="claude-select"
                      value={lang}
                      onChange={(e) => handleLangChange(e.target.value)}
                    >
                      <option value="th">ภาษาไทย</option>
                      <option value="en">อังกฤษ (สหรัฐฯ)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'account' && (
              <div className="claude-tab-pane">
                <h3 className="claude-pane-title">รายละเอียดบัญชี</h3>
                
                <div className="claude-profile-section">
                  <div className="claude-field-group">
                    <label className="claude-field-title">ชื่อผู้ใช้งาน</label>
                    <input type="text" readOnly value={user?.username || '-'} className="claude-input readonly" />
                  </div>

                  <div className="claude-field-group">
                    <label className="claude-field-title">อีเมล</label>
                    <input
                      type="text"
                      readOnly
                      value={user?.email || 'ยังไม่ได้ระบุอีเมล'}
                      className="claude-input readonly"
                    />
                    {!user?.email && (
                      <span className="claude-field-hint">
                        บัญชีนี้สมัครก่อนระบบเพิ่มช่องอีเมล จึงยังไม่มีข้อมูลส่วนนี้
                      </span>
                    )}
                  </div>

                  <div className="claude-divider" />

                  <div className="claude-field-group">
                    <label className="claude-field-title">โควตาการใช้งาน</label>
                    <div className="claude-account-badge">
                      {usage
                        ? usage.budget_usd === null
                          ? 'ไม่จำกัดโควตาการใช้งาน'
                          : `จำกัดที่ ${formatUsd(usage.budget_usd)} ใช้ไปแล้ว ${formatUsd(usage.estimated_cost_usd)}`
                        : 'กำลังโหลด...'}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'usage' && (
              <div className="claude-tab-pane">
                <h3 className="claude-pane-title">การใช้งาน Token และโควตา</h3>
                <section className="settings-card">
                  <p className="settings-card-desc">
                    สรุปปริมาณการใช้งาน Token และค่าใช้จ่ายโดยประมาณสำหรับบัญชีของคุณ
                  </p>

                  {usageError && <div className="settings-alert error">{usageError}</div>}

                  {usage ? (
                    <>
                      <div className="usage-grid">
                        <div className="usage-box">
                          <span className="usage-label">เดือนนี้</span>
                          <span className="usage-value">{formatUsd(usage.month_cost_usd)}</span>
                          <span className="usage-sub">{formatNumber(usage.month_tokens)} ทรอยด์</span>
                        </div>
                        <div className="usage-box">
                          <span className="usage-label">รวมทั้งหมด</span>
                          <span className="usage-value">{formatUsd(usage.estimated_cost_usd)}</span>
                          <span className="usage-sub">{formatNumber(usage.total_tokens)} ทรอยด์</span>
                        </div>
                        <div className="usage-box">
                          <span className="usage-label">จำนวนคำตอบที่สร้าง</span>
                          <span className="usage-value">{formatNumber(usage.reply_count)}</span>
                          <span className="usage-sub">
                            {usage.untracked_replies > 0 ? `+${usage.untracked_replies} รายการก่อนหน้า` : 'บันทึกครบถ้วน'}
                          </span>
                        </div>
                      </div>

                      {usage.budget_usd !== null && (
                        <div className="budget-panel">
                          <div className="budget-head">
                            <span className="budget-label">โควตารายเดือน</span>
                            <span className="budget-figure">
                              {formatUsd(usage.month_cost_usd)} <small>/ {formatUsd(usage.budget_usd)}</small>
                            </span>
                          </div>

                          {(() => {
                            const ratio = Math.min(100, Math.max(0, (usage.month_cost_usd / usage.budget_usd) * 100))
                            const isDepleted = usage.remaining_usd !== null && usage.remaining_usd <= 0
                            const isWarning = ratio >= 80

                            return (
                              <>
                                <div className="budget-bar">
                                  <div
                                    className={`budget-bar-fill ${
                                      isDepleted ? 'depleted' : isWarning ? 'warning' : ''
                                    }`}
                                    style={{ width: `${ratio}%` }}
                                  />
                                </div>

                                <p className={`budget-note ${isDepleted ? 'depleted' : ''}`}>
                                  {isDepleted ? (
                                    <>
                                      คุณใช้โควตารายเดือนครบจำนวนแล้ว ({formatUsd(usage.budget_usd)}). 
                                      กรุณาติดต่อผู้ดูแลระบบหากต้องการเพิ่มวงเงิน
                                    </>
                                  ) : (
                                    <>
                                      คงเหลือ <strong>{formatUsd(usage.remaining_usd ?? 0)}</strong> ในเดือนนี้ 
                                      (ประมาณ {formatNumber(usage.remaining_tokens ?? 0)} ทรอยด์).
                                    </>
                                  )}
                                </p>
                              </>
                            )
                          })()}
                        </div>
                      )}
                    </>
                  ) : (
                    !usageError && <div className="settings-placeholder">กำลังโหลดข้อมูลการใช้งาน...</div>
                  )}
                </section>
              </div>
            )}

            {activeTab === 'password' && (
              <div className="claude-tab-pane">
                <h3 className="claude-pane-title">เปลี่ยนรหัสผ่าน</h3>
                
                <div className="claude-profile-section">
                  <form onSubmit={handleChangePassword} className="settings-form">
                    {error && <div className="settings-alert error">{error}</div>}
                    {success && (
                      <div className="settings-alert success">
                        <CheckIcon /> {success}
                      </div>
                    )}

                    <div className="claude-field-group">
                      <label className="claude-field-title" htmlFor="currentPassword">รหัสผ่านปัจจุบัน</label>
                      <input
                        id="currentPassword"
                        type="password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="claude-input"
                        placeholder="กรอกรหัสผ่านเดิมของคุณ"
                        required
                      />
                    </div>

                    <div className="claude-field-group">
                      <label className="claude-field-title" htmlFor="newPassword">รหัสผ่านใหม่</label>
                      <input
                        id="newPassword"
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="claude-input"
                        placeholder="อย่างน้อย 6 ตัวอักษร"
                        required
                        minLength={6}
                      />
                    </div>

                    <div className="claude-field-group">
                      <label className="claude-field-title" htmlFor="confirmPassword">ยืนยันรหัสผ่านใหม่</label>
                      <input
                        id="confirmPassword"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="claude-input"
                        placeholder="กรอกรหัสผ่านใหม่อีกครั้ง"
                        required
                      />
                    </div>

                    <div className="settings-btn-row">
                      <button type="submit" className="settings-submit-btn-emerald" disabled={isSaving}>
                        {isSaving ? 'กำลังบันทึก...' : 'อัปเดตรหัสผ่าน'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SettingsModal
