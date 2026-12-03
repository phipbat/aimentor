import type { FormLayout } from '../../types'

/**
 * ใส่รูปแบบที่ผู้ใช้ตั้งจากแผงจัดรูปแบบลงหน้ากระดาษบนจอ — ให้เห็นผลก่อนดาวน์โหลด
 *
 * หน้ากระดาษที่ generate มากำหนดขนาดตัวอักษรกับระยะบรรทัดเป็น inline style ทุกย่อหน้า
 * (ค่าจากไฟล์ Word) CSS ภายนอกทับไม่ได้ จึงจำค่าเดิมไว้ใน data-base-* แล้วคูณสัดส่วนเอง
 * เรียกซ้ำกี่รอบก็คำนวณจากค่าเดิมเสมอ ไม่คูณทบ
 *
 * ใช้สัดส่วนเดียวกับที่ backend/form_style.py ใช้กับไฟล์ Word
 * แต่ Word ตัดบรรทัดภาษาไทยคนละแบบกับเบราว์เซอร์ ภาพบนจอจึงเป็นตัวอย่างใกล้เคียง ไม่ใช่หน้าจริงของ Word
 */

export interface Margins {
  top: number
  right: number
  bottom: number
  left: number
}

const FALLBACK_FONTS = "'TH SarabunPSK', 'TH Sarabun New', 'Sarabun', sans-serif"
const SINGLE_LINE = 1.331
const MARGIN_VARS: [keyof Margins, string][] = [
  ['top', '--paper-mt'],
  ['right', '--paper-mr'],
  ['bottom', '--paper-mb'],
  ['left', '--paper-ml'],
]

function parseLength(value: string): { amount: number; unit: string } | null {
  const found = /^\s*(-?\d*\.?\d+)\s*([a-z%]*)\s*$/i.exec(value || '')
  return found ? { amount: parseFloat(found[1]), unit: found[2] } : null
}

const round = (value: number) => Math.round(value * 100) / 100

/** ขอบกระดาษตามต้นฉบับ (ซม.) ของหน้ากระดาษแผ่นแรก */
export function readBaseMargins(root: HTMLElement | null): Margins | null {
  const page = root?.querySelector<HTMLElement>('.gen-page')
  if (!page) return null
  const margins = {} as Margins
  for (const [side, name] of MARGIN_VARS) {
    const raw = page.dataset[`base${side}`] ?? page.style.getPropertyValue(name)
    const length = parseLength(raw)
    if (!length) return null
    margins[side] = round(length.unit === 'mm' ? length.amount / 10 : length.amount)
  }
  return margins
}

export function applyLayout(root: HTMLElement | null, layout?: FormLayout | null): void {
  if (!root) return
  const options = layout ?? {}
  const scale = options.fontScale ?? 1
  const spacing = options.lineSpacing ?? 1
  const breaks = new Set(options.pageBreaks ?? [])

  // ฟอนต์ที่ไม่มีในเครื่องผู้ใช้จะตกไปใช้ TH SarabunPSK ที่เว็บโหลดไว้ ไฟล์ Word ยังได้ชื่อฟอนต์ที่เลือก
  root.style.setProperty(
    '--doc-font',
    options.fontFamily ? `'${options.fontFamily}', ${FALLBACK_FONTS}` : FALLBACK_FONTS
  )
  root.classList.toggle('fill-bold', Boolean(options.fillBold))
  root.classList.toggle('fill-italic', Boolean(options.fillItalic))
  root.classList.toggle('fill-underline', Boolean(options.fillUnderline))

  for (const page of Array.from(root.querySelectorAll<HTMLElement>('.gen-page'))) {
    for (const [side, name] of MARGIN_VARS) {
      const key = `base${side}`
      if (page.dataset[key] === undefined) page.dataset[key] = page.style.getPropertyValue(name)
      const chosen = options.margins?.[side]
      page.style.setProperty(name, chosen !== undefined && chosen !== null ? `${chosen}cm` : page.dataset[key] || '')
    }
    page.style.setProperty('--paper-line', String(round(SINGLE_LINE * spacing * 1000) / 1000))

    const styled = [page, ...Array.from(page.querySelectorAll<HTMLElement>('[style]'))]
    for (const element of styled) {
      if (element.dataset.baseFs === undefined) element.dataset.baseFs = element.style.fontSize
      if (element.dataset.baseLh === undefined) element.dataset.baseLh = element.style.lineHeight

      const size = parseLength(element.dataset.baseFs)
      element.style.fontSize = size ? `${round(size.amount * scale)}${size.unit}` : element.dataset.baseFs

      const line = parseLength(element.dataset.baseLh)
      if (!line) {
        element.style.lineHeight = element.dataset.baseLh
      } else if (!line.unit) {
        // ระยะบรรทัดเป็นเท่าของขนาดตัวอักษร ขนาดใหม่ถูกนับให้แล้ว คูณแค่ระยะห่าง
        element.style.lineHeight = String(round(line.amount * spacing))
      } else {
        // ระยะบรรทัดตายตัว (pt) ต้องขยายตามตัวอักษรด้วย ไม่งั้นบรรทัดทับกัน
        element.style.lineHeight = `${round(line.amount * scale * spacing)}${line.unit}`
      }
    }

    for (const block of Array.from(page.querySelectorAll<HTMLElement>(':scope > [data-pi]'))) {
      block.toggleAttribute('data-user-break', breaks.has(Number(block.dataset.pi)))
    }
  }
}
