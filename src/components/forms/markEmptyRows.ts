/**
 * ตารางในแบบฟอร์มมีแถวว่างเผื่อไว้หลายแถว (ผู้ร่วมวิจัย แผนงาน งบประมาณ)
 * บนจอที่เป็นแผ่นเดียวยาว แถวพวกนั้นทำให้ตารางดูเหมือนยังไม่มีข้อมูล
 *
 * กติกา: นับเฉพาะค่าที่ผู้ใช้กรอกในช่อง ป้ายตั้งต้นในช่อง (หัวหน้าโครงการ / ชื่อหมวดงบ)
 * ไม่ใช่ข้อมูลจริง เหลือแถวว่างแถวแรกหลังข้อมูลล่าสุดให้พิมพ์ต่อ
 * แถวหัวตารางกับแถวรวมไม่ยุบ
 *
 * ทำที่ DOM หลังเรนเดอร์ เพราะหน้ากระดาษเป็น JSX ตายตัวจากไฟล์ Word
 * พิมพ์กับไฟล์ Word ที่ export ไม่โดนกฎนี้ (CSS อยู่ใน @media screen)
 */

const FOOT_RE = /^\s*(รวม(?:ทั้งสิ้น)?|ทั้งหมด|สุทธิ)\s*$/

function staticText(row: HTMLTableRowElement): string[] {
  return [...row.querySelectorAll('.gen-p')]
    .filter((p) => !p.querySelector('.paper-fill, .paper-area, .paper-tick'))
    .map((p) => (p.textContent || '').replace(/\s+/g, ' ').trim())
    .filter(Boolean)
}

function hasUserValue(row: HTMLTableRowElement): boolean {
  if (row.querySelector('.paper-fill:not(.is-empty), .paper-area:not(.is-empty)')) return true
  for (const el of row.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea, select')) {
    if (el instanceof HTMLInputElement && el.type === 'checkbox') {
      if (el.checked) return true
      continue
    }
    if (el.value.trim()) return true
  }
  return false
}

function kindOf(row: HTMLTableRowElement): 'head' | 'foot' | 'filled' | 'empty' {
  if ([...row.cells].some((cell) => cell.tagName === 'TH')) return 'head'
  if (staticText(row).some((text) => FOOT_RE.test(text))) return 'foot'
  return hasUserValue(row) ? 'filled' : 'empty'
}

function markGroup(rows: HTMLTableRowElement[]): void {
  const kinds = rows.map(kindOf)
  let lastFilled = -1
  kinds.forEach((kind, index) => {
    if (kind === 'filled') lastFilled = index
  })

  let keptEmpty = false
  rows.forEach((row, index) => {
    const kind = kinds[index]
    row.dataset.row = kind
    if (kind !== 'empty') {
      delete row.dataset.rowKeep
      return
    }
    // แถวว่างหลังข้อมูลล่าสุดเหลือแถวเดียวให้พิมพ์ แถวว่างก่อนหน้านั้นซ่อน
    if (!keptEmpty && index > lastFilled) {
      row.dataset.rowKeep = '1'
      keptEmpty = true
      return
    }
    delete row.dataset.rowKeep
  })
}

export function markEmptyRows(root: HTMLElement | null): void {
  if (!root) return
  root.querySelectorAll<HTMLTableElement>('table.gen-table').forEach((table) => {
    if (table.classList.contains('plain')) return
    const body = table.tBodies[0]
    if (!body) return

    const original: HTMLTableRowElement[] = []
    const extras: HTMLTableRowElement[] = []
    for (const row of body.rows) {
      if (row.classList.contains('gen-extra-row')) extras.push(row)
      else original.push(row)
    }
    markGroup(original)
    markGroup(extras)
  })
}
