import { useState } from 'react'
import { XIcon } from './Icons'

const LANG_KEY = 'aimentor_lang'

interface LanguageModalProps {
  onClose: () => void
}

/** เลือกภาษา UI — แทน alert ภาษาปัจจุบันของเบราว์เซอร์ */
function LanguageModal({ onClose }: LanguageModalProps) {
  const [lang, setLang] = useState(() => localStorage.getItem(LANG_KEY) || 'th')

  const select = (next: string) => {
    setLang(next)
    localStorage.setItem(LANG_KEY, next)
  }

  return (
    <div className="search-modal-backdrop" onClick={onClose}>
      <div
        className="search-modal-content input-modal-content confirm-modal-content"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="language-modal-title"
      >
        <div className="search-modal-header">
          <span className="search-modal-title" id="language-modal-title">
            ภาษา
          </span>
          <button
            type="button"
            className="search-modal-close-btn"
            onClick={onClose}
            aria-label="ปิดหน้าต่าง"
          >
            <XIcon />
          </button>
        </div>

        <p className="confirm-modal-message">เลือกภาษาหลักของแอปและคำตอบของ AI</p>

        <div className="language-modal-options">
          <button
            type="button"
            className={`language-modal-option ${lang === 'th' ? 'active' : ''}`}
            onClick={() => select('th')}
          >
            ภาษาไทย
          </button>
          <button
            type="button"
            className={`language-modal-option ${lang === 'en' ? 'active' : ''}`}
            onClick={() => select('en')}
          >
            English (US)
          </button>
        </div>

        <div className="input-modal-actions">
          <button type="button" className="btn-modal-confirm" onClick={onClose}>
            ตกลง
          </button>
        </div>
      </div>
    </div>
  )
}

export default LanguageModal
