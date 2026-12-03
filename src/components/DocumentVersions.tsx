import { useEffect, useRef, useState } from 'react'
import { useAppDialog } from '../hooks/useAppDialog'
import * as chatApi from '../services/chatApi'
import type { DocumentVersion } from '../types'

/**
 * รายการเวอร์ชันของเอกสาร — ทุกครั้งที่กดบันทึก เซิร์ฟเวอร์เก็บสำเนาไว้หนึ่งชุด
 *
 * ก่อนหน้านี้การบันทึกทุกทางเขียนทับไฟล์เดิม ของที่กรอกไว้รอบก่อนจึงหายเลย
 * ที่นี่เปิดดูย้อนหลังแล้วกดกู้คืนกลับมาได้ (ดู version_controller.py)
 *
 * กู้คืนแล้วสภาพปัจจุบันถูกเก็บเป็นเวอร์ชันก่อนเสมอ กดผิดใบก็ย้อนกลับได้อีกที
 */

interface DocumentVersionsProps {
  filename: string
  /** ให้เปิดรายการใหม่เมื่อมีการบันทึกเพิ่ม (ส่งตัวนับที่เปลี่ยนทุกครั้งที่บันทึก) */
  reloadKey: number
  disabled?: boolean
  /** กู้คืนสำเร็จแล้ว ให้ผู้เรียกโหลดฟอร์มของไฟล์นี้ใหม่ */
  onRestored: (filename: string) => void
}

function timeText(iso: string): string {
  const at = new Date(iso)
  if (Number.isNaN(at.getTime())) return iso
  return at.toLocaleString('th-TH', {
    day: 'numeric', month: 'short', year: '2-digit', hour: '2-digit', minute: '2-digit'
  })
}

function DocumentVersions({ filename, reloadKey, disabled, onRestored }: DocumentVersionsProps) {
  const dialog = useAppDialog()
  const [open, setOpen] = useState(false)
  const [versions, setVersions] = useState<DocumentVersion[] | null>(null)
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const boxRef = useRef<HTMLDivElement>(null)

  // เปลี่ยนไฟล์ = รายการของใบเก่าใช้ไม่ได้แล้ว ต้องปิดและล้างทิ้ง
  useEffect(() => {
    setOpen(false)
    setVersions(null)
    setError('')
  }, [filename])

  useEffect(() => {
    if (!open) return
    let cancelled = false
    setError('')
    chatApi
      .listDocumentVersions(filename)
      .then((data) => {
        if (!cancelled) setVersions(data.versions || [])
      })
      .catch((e) => {
        if (!cancelled) setError(chatApi.getErrorMessage(e, 'อ่านรายการเวอร์ชันไม่สำเร็จ'))
      })
    return () => {
      cancelled = true
    }
  }, [open, filename, reloadKey])

  // คลิกที่อื่นแล้วปิด — รายการเป็นแผงลอย ไม่ใช่หน้าต่างที่ต้องกดปิดเอง
  useEffect(() => {
    if (!open) return
    const away = (event: MouseEvent) => {
      if (!boxRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', away)
    return () => document.removeEventListener('mousedown', away)
  }, [open])

  const restore = async (version: DocumentVersion) => {
    const when = timeText(version.saved_at)
    const ok = await dialog.confirm({
      title: 'กู้คืนเวอร์ชัน',
      message:
        `กู้คืนเอกสารกลับไปเป็นฉบับ ${when}?\n\n` +
        'ฉบับปัจจุบันจะถูกเก็บเป็นเวอร์ชันไว้ให้ ย้อนกลับมาได้',
      confirmLabel: 'กู้คืน'
    })
    if (!ok) return
    setBusy(version.id)
    setError('')
    try {
      await chatApi.restoreDocumentVersion(filename, version.id)
      setOpen(false)
      onRestored(filename)
    } catch (e) {
      setError(chatApi.getErrorMessage(e, 'กู้คืนเวอร์ชันไม่สำเร็จ'))
    } finally {
      setBusy('')
    }
  }

  return (
    <div className="doc-versions" ref={boxRef}>
      <button
        type="button"
        className="step-btn"
        onClick={() => setOpen((was) => !was)}
        disabled={disabled}
        title="ฉบับที่เคยกดบันทึกไว้ของเอกสารนี้ — เปิดดูย้อนหลังและกู้คืนได้"
      >
        เวอร์ชันที่บันทึกไว้
      </button>

      {open && (
        <div className="doc-versions-list" role="dialog" aria-label="เวอร์ชันที่บันทึกไว้">
          {error && <div className="doc-versions-error">{error}</div>}
          {!versions && !error && <div className="doc-versions-empty">กำลังโหลด...</div>}
          {versions && !versions.length && (
            <div className="doc-versions-empty">ยังไม่มีเวอร์ชันที่บันทึกไว้ — เมื่อระบบบันทึกอัตโนมัติจะเก็บให้</div>
          )}
          {versions?.map((version, index) => (
            <div key={version.id} className="doc-version">
              <div className="doc-version-main">
                <span className="doc-version-when">{timeText(version.saved_at)}</span>
                {index === 0 && <span className="doc-version-tag">ล่าสุด</span>}
                <span className="doc-version-note">{version.note}</span>
              </div>
              <div className="doc-version-side">
                <span className="doc-version-filled">กรอก {version.filled} ช่อง</span>
                <button
                  type="button"
                  className="doc-version-restore"
                  onClick={() => restore(version)}
                  disabled={Boolean(busy)}
                >
                  {busy === version.id ? 'กำลังกู้คืน...' : 'กู้คืน'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default DocumentVersions
