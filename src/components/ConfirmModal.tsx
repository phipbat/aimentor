import { XIcon } from './Icons'

interface ConfirmModalProps {
  title: string
  message: string
  confirmLabel: string
  cancelLabel?: string
  danger?: boolean
  onConfirm: () => void
  onCancel: () => void
}

/** กล่องแจ้งเตือน / ยืนยัน แทน window.alert และ window.confirm */
function ConfirmModal({
  title,
  message,
  confirmLabel,
  cancelLabel,
  danger,
  onConfirm,
  onCancel
}: ConfirmModalProps) {
  return (
    <div className="search-modal-backdrop" onClick={onCancel}>
      <div
        className="search-modal-content input-modal-content confirm-modal-content"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-modal-title"
      >
        <div className="search-modal-header">
          <span className="search-modal-title" id="confirm-modal-title">
            {title}
          </span>
          <button
            type="button"
            className="search-modal-close-btn"
            onClick={onCancel}
            aria-label="ปิดหน้าต่าง"
          >
            <XIcon />
          </button>
        </div>

        <p className="confirm-modal-message">{message}</p>

        <div className="input-modal-actions">
          {cancelLabel && (
            <button type="button" onClick={onCancel} className="btn-modal-cancel dropdown-item-hover">
              {cancelLabel}
            </button>
          )}
          <button
            type="button"
            className={danger ? 'btn-modal-danger' : 'btn-modal-confirm'}
            onClick={onConfirm}
            autoFocus
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal
