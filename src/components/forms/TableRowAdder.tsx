import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import PaperFill from './PaperFill'

interface TableRowAdderProps {
  /** กรอบที่หน้ากระดาษถูกเรนเดอร์อยู่ */
  host: HTMLElement | null
  /** เปลี่ยนค่าเมื่อสลับไปเอกสารใบอื่น ใช้สั่งให้สแกนตารางใหม่ */
  formKey: string
  /** ค่าที่กรอกไว้ทั้งหมดของเอกสารใบนี้ */
  values: Record<string, string>
  onChange: (id: string, value: string) => void
  isReadonly?: boolean
  /** จำนวนแถวที่ผู้ใช้เพิ่มไว้ต่อหนึ่งตาราง */
  extraRows: Record<string, number>
  onAddRow: (tableKey: string) => void
  onRemoveRow: (tableKey: string) => void
}

/** ตารางที่เพิ่มแถวได้ พร้อมข้อมูลของแถวต้นแบบที่จะเอาไปทำแถวใหม่ */
interface GrowableTable {
  key: string
  tbody: HTMLTableSectionElement
  slot: HTMLElement
  /** รหัสช่องกรอกของแต่ละคอลัมน์ในแถวต้นแบบ ('' คือคอลัมน์ที่ไม่มีช่องกรอก) */
  columns: string[]
  /** ข้อความในคอลัมน์ลำดับ (เช่น "1.") ของแถวต้นแบบ ไว้เดาเลขลำดับของแถวใหม่ */
  firstCellText: string
}

/** รหัสช่องของแถวที่ผู้ใช้เพิ่มเอง — ฝั่ง backend อ่านรูปแบบนี้แล้วไปแตกแถวใหม่ในไฟล์ Word */
export const extraRowId = (baseId: string, row: number) => `${baseId}__r${row}`

/**
 * ปุ่มเพิ่ม/ลบแถวของตารางในหน้ากระดาษ พร้อมแถวที่เพิ่มเข้ามา
 *
 * ตารางในแบบฟอร์มของ สวพ. ตีเส้นมาตายตัว เช่นรายชื่อผู้ร่วมวิจัยมีสามบรรทัด
 * หรือรายการงบประมาณมีห้าบรรทัด ทั้งที่งานจริงมีมากกว่านั้นได้เสมอ
 * เดิมผู้ใช้ต้องยัดหลายรายการลงบรรทัดเดียวหรือไปแก้ในไฟล์ Word เอง
 *
 * หน้ากระดาษถูกสร้างเป็น JSX ตายตัวจากไฟล์ .docx (gen_forms.py) จึงแทรกแถวตรง ๆ ไม่ได้
 * ที่นี่จึงหาตารางที่ "แถวสุดท้ายเป็นแถวกรอกล้วน" แล้วต่อแถวใหม่เข้าไปใน tbody เดิม
 * ด้วย portal ของ React — React จึงยังดูแล lifecycle ให้ ไม่ใช่การยัด DOM ดิบ
 */
function TableRowAdder({
  host,
  formKey,
  values,
  onChange,
  isReadonly,
  extraRows,
  onAddRow,
  onRemoveRow
}: TableRowAdderProps) {
  const [tables, setTables] = useState<GrowableTable[]>([])

  useEffect(() => {
    if (!host) {
      setTables([])
      return
    }

    const scan = () => {
      const found: GrowableTable[] = []
      host.querySelectorAll<HTMLTableElement>('table.gen-table').forEach((table, index) => {
        // ตารางที่ต้นฉบับใช้จัดหน้าเฉย ๆ (ไม่มีเส้น) ไม่ใช่ตารางรายการ
        if (table.classList.contains('plain')) return
        const tbody = table.tBodies[0]
        const rows = [...table.rows]
        const last = rows[rows.length - 1]
        if (!tbody || !last || rows.length < 2) return

        const cells = [...last.cells]
        const columns = cells.map(
          (cell) => cell.querySelector('[aria-label]')?.getAttribute('aria-label') || ''
        )
        // ต้องมีช่องกรอกอย่างน้อยสองคอลัมน์ถึงจะนับว่าเป็นตารางรายการที่เพิ่มแถวได้
        // ตารางที่มีช่องเดียว (เช่นกรอบลายเซ็น) เพิ่มแถวไปก็ไม่มีความหมาย
        if (columns.filter(Boolean).length < 2) return

        const slot = document.createElement('div')
        slot.className = 'gen-table-tools'
        table.after(slot)

        found.push({
          key: `t${index}:${columns.filter(Boolean)[0]}`,
          tbody,
          slot,
          columns,
          firstCellText: cells[0]?.textContent?.trim() ?? ''
        })
      })
      setTables(found)
      return found
    }

    const found = scan()
    return () => {
      found?.forEach((table) => table.slot.remove())
    }
  }, [host, formKey])

  if (!tables.length) return null

  return (
    <>
      {tables.map((table) => {
        const count = extraRows[table.key] ?? 0
        return (
          <div key={table.key}>
            {/* แถวที่เพิ่มเข้าไปใน tbody เดิม จึงได้เส้นขอบและความกว้างคอลัมน์เท่าแถวอื่น */}
            {createPortal(
              <>
                {Array.from({ length: count }, (_, row) => (
                  <tr key={row} className="gen-extra-row">
                    {table.columns.map((baseId, col) => (
                      <td key={col}>
                        {baseId ? (
                          <p className="gen-p gen-cell">
                            <PaperFill
                              id={extraRowId(baseId, row + 1)}
                              value={values[extraRowId(baseId, row + 1)] ?? ''}
                              width="100%"
                              align="left"
                              isReadonly={isReadonly}
                              onChange={onChange}
                            />
                          </p>
                        ) : null}
                      </td>
                    ))}
                  </tr>
                ))}
              </>,
              table.tbody
            )}

            {createPortal(
              <div className="gen-table-actions">
                <button
                  type="button"
                  className="gen-row-btn"
                  onClick={() => onAddRow(table.key)}
                  disabled={isReadonly}
                >
                  + เพิ่มแถว
                </button>
                {count > 0 && (
                  <button
                    type="button"
                    className="gen-row-btn is-remove"
                    onClick={() => onRemoveRow(table.key)}
                    disabled={isReadonly}
                  >
                    − ลบแถวสุดท้าย
                  </button>
                )}
              </div>,
              table.slot
            )}
          </div>
        )
      })}
    </>
  )
}

export default TableRowAdder
