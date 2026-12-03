import type { FormLayout } from '../types'
import type { Margins } from './forms/applyLayout'

/**
 * แผงจัดรูปแบบเอกสาร — ฟอนต์ ขนาด ระยะบรรทัด ขอบกระดาษ ตัวหนา/เอียง/ขีดเส้นใต้ และจุดขึ้นหน้าใหม่
 *
 * ค่าที่ตั้งมีผลทั้งหน้าเว็บ (applyLayout.ts) และไฟล์ Word ตอนกดบันทึก/ดาวน์โหลด (form_style.py)
 * รายการฟอนต์ต้องตรงกับ FONTS ใน backend/form_style.py ฟอนต์นอกรายการ backend จะไม่รับ
 */

interface FormatPanelProps {
  layout: FormLayout
  onChange: (layout: FormLayout) => void
  breakMode: boolean
  onBreakModeChange: (active: boolean) => void
  /** ขอบกระดาษตามต้นฉบับ ใช้เป็นค่าเริ่มเมื่อผู้ใช้แก้ขอบด้านใดด้านหนึ่ง */
  baseMargins: Margins | null
}

const FONTS = ['TH SarabunPSK', 'TH SarabunIT๙', 'TH Sarabun New', 'Angsana New', 'Cordia New', 'Browallia New']
const SCALES = [0.85, 0.9, 0.95, 1, 1.05, 1.1, 1.2]
const SPACINGS = [0.85, 0.9, 1, 1.15, 1.3, 1.5]
const SIDES: [keyof Margins, string][] = [
  ['top', 'บน'],
  ['bottom', 'ล่าง'],
  ['left', 'ซ้าย'],
  ['right', 'ขวา'],
]

const percent = (value: number) => `${Math.round(value * 100)}%`

function FormatPanel({ layout, onChange, breakMode, onBreakModeChange, baseMargins }: FormatPanelProps) {
  const update = (patch: Partial<FormLayout>) => onChange({ ...layout, ...patch })
  const breaks = layout.pageBreaks ?? []

  const setMargin = (side: keyof Margins, raw: string) => {
    const current = layout.margins ?? baseMargins
    if (!current) return
    const amount = parseFloat(raw)
    if (Number.isNaN(amount) || amount < 0 || amount > 6) return
    update({ margins: { ...current, [side]: amount } })
  }

  return (
    <div className="format-panel">
      <div className="format-group">
        <label>
          ฟอนต์
          <select
            value={layout.fontFamily ?? ''}
            onChange={(e) => update({ fontFamily: e.target.value || undefined })}
          >
            <option value="">ตามต้นฉบับ</option>
            {FONTS.map((font) => (
              <option key={font} value={font}>{font}</option>
            ))}
          </select>
        </label>

        <label>
          ขนาดตัวอักษร
          <select
            value={layout.fontScale ?? 1}
            onChange={(e) => update({ fontScale: Number(e.target.value) === 1 ? undefined : Number(e.target.value) })}
          >
            {SCALES.map((scale) => (
              <option key={scale} value={scale}>{scale === 1 ? 'ตามต้นฉบับ' : percent(scale)}</option>
            ))}
          </select>
        </label>

        <label>
          ระยะบรรทัด
          <select
            value={layout.lineSpacing ?? 1}
            onChange={(e) => update({ lineSpacing: Number(e.target.value) === 1 ? undefined : Number(e.target.value) })}
          >
            {SPACINGS.map((spacing) => (
              <option key={spacing} value={spacing}>{spacing === 1 ? 'ตามต้นฉบับ' : `${spacing} เท่า`}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="format-group">
        <span>ข้อความที่กรอก</span>
        <button
          type="button"
          className={`format-toggle ${layout.fillBold ? 'is-active' : ''}`}
          onClick={() => update({ fillBold: !layout.fillBold || undefined })}
          aria-pressed={Boolean(layout.fillBold)}
          title="ตัวหนา"
          aria-label="ตัวหนา"
        >
          <b>B</b>
        </button>
        <button
          type="button"
          className={`format-toggle ${layout.fillItalic ? 'is-active' : ''}`}
          onClick={() => update({ fillItalic: !layout.fillItalic || undefined })}
          aria-pressed={Boolean(layout.fillItalic)}
          title="ตัวเอียง"
          aria-label="ตัวเอียง"
        >
          <i>I</i>
        </button>
        <button
          type="button"
          className={`format-toggle ${layout.fillUnderline ? 'is-active' : ''}`}
          onClick={() => update({ fillUnderline: !layout.fillUnderline || undefined })}
          aria-pressed={Boolean(layout.fillUnderline)}
          title="ขีดเส้นใต้"
          aria-label="ขีดเส้นใต้"
        >
          <u>U</u>
        </button>
      </div>

      <div className="format-group">
        <span>ขอบกระดาษ (ซม.)</span>
        {SIDES.map(([side, label]) => (
          <label key={side}>
            {label}
            <input
              type="number"
              min={0}
              max={6}
              step={0.1}
              value={layout.margins?.[side] ?? baseMargins?.[side] ?? ''}
              disabled={!baseMargins && !layout.margins}
              onChange={(e) => setMargin(side, e.target.value)}
            />
          </label>
        ))}
        {layout.margins && (
          <button type="button" className="format-link" onClick={() => update({ margins: undefined })}>
            ตามต้นฉบับ
          </button>
        )}
      </div>

      <div className="format-group">
        <button
          type="button"
          className={`format-toggle wide ${breakMode ? 'is-active' : ''}`}
          onClick={() => onBreakModeChange(!breakMode)}
        >
          {breakMode ? 'เสร็จแล้ว' : 'เลือกจุดขึ้นหน้าใหม่'}
        </button>
        <span className="format-note">
          {breakMode
            ? 'กดที่หัวข้อหรือย่อหน้าบนหน้ากระดาษ เพื่อให้ขึ้นหน้าใหม่ตรงนั้น กดซ้ำเพื่อยกเลิก'
            : `ขึ้นหน้าใหม่ ${breaks.length} จุด`}
        </span>
        {breaks.length > 0 && (
          <button type="button" className="format-link" onClick={() => update({ pageBreaks: undefined })}>
            ล้างทั้งหมด
          </button>
        )}
      </div>

      <div className="format-footer">
        <span className="format-note">
          มีผลกับไฟล์ Word เมื่อกดบันทึกหรือดาวน์โหลด — ฟอนต์บนหน้าเว็บใช้ฟอนต์ที่มีในเครื่อง
          และ Word ตัดบรรทัดต่างจากเว็บเล็กน้อย
        </span>
        <button type="button" className="format-link" onClick={() => onChange({})}>
          คืนค่าตามต้นฉบับทั้งหมด
        </button>
      </div>
    </div>
  )
}

export default FormatPanel
