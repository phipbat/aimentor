/**
 * ปรับของในบรรทัดหลังเบราว์เซอร์จัดหน้าเสร็จ — เส้นจุดช่องกรอก กับตราที่ลอยทับหัวเรื่อง
 *
 * ทำไมต้องแก้ตอนเรนเดอร์ ไม่ใช่ใน gen_forms.py
 *   ความกว้างเส้นจุดกับตำแหน่งตราอ่านมาจากไฟล์ Word ตรง ๆ แต่ฟอนต์บนเว็บกว้างไม่เท่าใน Word
 *   บรรทัดที่ใน Word พอดีขอบ บนเว็บจึงเหลือที่ไม่พอ ตรวจทั้ง 38 ใบเจอ
 *     - เส้นจุดล้นขอบขวา 10 เส้น (ใบสำคัญรับเงิน "ข้าพเจ้า....เลขประจำตัวประชาชน....")
 *     - เส้นจุดตกไปขึ้นบรรทัดใหม่อยู่คนเดียว 9 เส้น
 *     - ตรามหาวิทยาลัยทับคำว่า "หนังสือยืนยัน..." ในหัวเรื่อง
 *   มีแต่ตอนวัดของจริงที่รู้ว่าบรรทัดเหลือที่เท่าไร
 *
 * ทุกฟังก์ชันล้างค่าที่เคยตั้งไว้ก่อนวัดเสมอ เรียกซ้ำกี่รอบก็ได้ผลเท่าเดิม
 */

const CM = 96 / 2.54
/** เส้นจุดที่สั้นกว่านี้เขียนอะไรไม่ได้ จึงไม่หดให้เล็กกว่านี้ */
const MIN_FILL = 1 * CM
/** ช่องว่าง (g/t) ที่แคบกว่านี้คือระยะเว้นระหว่างคำในต้นฉบับ ไม่ใช่ที่ให้กรอก */
const SPACER_MAX = 1 * CM
/** ตราหรือโลโก้ประจำหัวหนังสือ — รูปใหญ่กว่านี้คือลายน้ำหรือภาพประกอบที่ตั้งใจวางหลังข้อความ */
const LOGO_MAX = 4 * CM

/** อัตราย่อของแผงด้านขวา (transform) — ค่าที่วัดได้เป็นพิกัดหลังย่อ ต้องหารกลับก่อนตั้งค่า */
const scaleOf = (el: HTMLElement) => el.getBoundingClientRect().width / el.offsetWidth || 1

function textRects(host: HTMLElement): DOMRect[] {
  const rects: DOMRect[] = []
  const range = document.createRange()
  const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT)
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.textContent?.trim()) continue
    range.selectNodeContents(node)
    rects.push(...Array.from(range.getClientRects()))
  }
  return rects
}

/**
 * ตราที่ลอยทับข้อความในย่อหน้าเดียวกัน — ดันข้อความให้พ้นตรา
 *
 * ใน Word ตราวางแบบลอยไม่ห่อข้อความเหมือนกัน แต่หัวเรื่องบรรทัดแรกสั้นพอจะไม่ถึงตรา
 * บนเว็บตัวอักษรกว้างกว่า หัวเรื่องจึงยาวไปถึงตราแล้วถูกทับ
 */
export function avoidFloatingImages(root: HTMLElement | null): void {
  if (!root) return
  const images = Array.from(root.querySelectorAll<HTMLImageElement>('.gen-page .gen-p > img'))
    .filter((img) => img.style.position === 'absolute')

  for (const img of images) {
    const host = img.parentElement as HTMLElement
    if (host.dataset.floatPadLeft === undefined) {
      host.dataset.floatPadLeft = host.style.paddingLeft
      host.dataset.floatPadRight = host.style.paddingRight
    }
    host.style.paddingLeft = host.dataset.floatPadLeft
    host.style.paddingRight = host.dataset.floatPadRight || ''
  }

  for (const img of images) {
    const host = img.parentElement as HTMLElement
    const scale = scaleOf(host)
    const box = img.getBoundingClientRect()
    if (!box.width || box.width / scale > LOGO_MAX) continue

    const hit = textRects(host).some((r) =>
      r.right > box.left && r.left < box.right && r.bottom > box.top && r.top < box.bottom)
    if (!hit) continue

    const hostBox = host.getBoundingClientRect()
    const gap = 0.25 * CM
    // ตราอยู่ครึ่งซ้ายดันข้อความไปทางขวา อยู่ครึ่งขวาก็กันที่ด้านขวาแทน
    if (box.left + box.width / 2 < hostBox.left + hostBox.width / 2) {
      host.style.paddingLeft = `${(box.right - hostBox.left) / scale + gap}px`
    } else {
      host.style.paddingRight = `${(hostBox.right - box.left) / scale + gap}px`
    }
  }
}

/** ของที่อยู่ก่อนหน้าช่องกรอกในบรรทัด ข้ามช่องว่างเปล่า ๆ ที่ไม่มีตัวอักษร */
function previousInline(node: Node): Node | null {
  let prev = node.previousSibling
  while (prev && prev.nodeType === Node.TEXT_NODE && !prev.textContent?.trim()) prev = prev.previousSibling
  return prev
}

function lastRect(node: Node): DOMRect | null {
  let rects: DOMRect[]
  if (node.nodeType === Node.TEXT_NODE) {
    const range = document.createRange()
    range.selectNodeContents(node)
    rects = Array.from(range.getClientRects())
  } else {
    rects = Array.from((node as Element).getClientRects())
  }
  return rects.filter((r) => r.width).pop() || null
}

/**
 * เส้นจุดช่องกรอกให้อยู่ในบรรทัดของมัน
 *
 *   1. ช่องว่างแคบ ๆ (g/t ต่ำกว่า 1cm) ที่ยังไม่มีค่า ไม่ต้องขีดเส้น — มันคือช่องไฟระหว่างคำ
 *      เช่นช่องว่าง 4 ตัวคั่นบรรทัดหัวเรื่อง ถ้าขีดเส้นจะเห็นขีดสั้น ๆ โผล่กลางหัวเรื่อง
 *      ยังเป็นช่องอยู่ ถ้ามีค่าถูกกรอกเข้ามา (เช่น AI เติม) จะกลับมาแสดงเส้นเอง
 *   2. ล้นขอบขวา — หดเท่าที่ล้น
 *   3. ตกไปขึ้นบรรทัดใหม่ทั้งที่บรรทัดก่อนยังพอมีที่ — หดให้พอดีที่เหลือบนบรรทัดก่อน
 *
 * ใช้ max-width ไม่แตะ width เพราะ width เป็นของ React (ค่าจาก Word) ถ้าทับกันจะเด้งกลับตอนเรนเดอร์ใหม่
 */
/** ช่องเศษที่ตัวสร้างฟอร์มแตกไว้ เช่น f000_s2 คือหางของ f000 */
const SEGMENT_RE = /^(.+)_s\d+$/

/**
 * ยุบช่องเศษเข้ากับช่องแม่
 *
 * ตอนที่ช่องกรอกยังเป็น <input> ข้อความตัดบรรทัดไม่ได้ ตัวสร้างฟอร์มจึงแตกจุดไข่ปลา
 * ที่ยาวข้ามบรรทัดในไฟล์ Word ออกเป็นหลายช่อง (f000 + f000_s2) ให้ไปคนละบรรทัดได้
 * ตอนนี้ช่องเดียวตัดบรรทัดเองได้แล้ว ช่องเศษจึงเหลือเป็นกล่องเล็ก ๆ ลอยต่อท้ายเปล่า ๆ
 *
 * รวมความกว้างของเศษกลับเข้าช่องแม่แล้วซ่อนเศษทิ้ง ผู้ใช้เห็นช่องเดียวยาวเท่าของจริง
 * (ฝั่ง backend ต่อค่าของช่องที่ถูกแตกกลับเป็นช่องเดียวอยู่แล้ว ดู merge_segments)
 */
function mergeSegmentFills(root: HTMLElement): void {
  const fills = Array.from(
    root.querySelectorAll<HTMLTextAreaElement | HTMLInputElement>('.gen-page .paper-fill[aria-label]')
  )
  const byId = new Map(fills.map((fill) => [fill.getAttribute('aria-label') || '', fill]))

  for (const fill of fills) {
    const id = fill.getAttribute('aria-label') || ''
    const owner = SEGMENT_RE.exec(id)?.[1]
    if (!owner) continue
    const head = byId.get(owner)
    // เศษที่ไม่ได้อยู่ย่อหน้าเดียวกับช่องแม่ไม่ใช่หางของบรรทัดเดียวกัน ปล่อยไว้ตามเดิม
    if (!head || head.closest('.gen-p') !== fill.closest('.gen-p')) continue
    // ล้างค่าที่เคยตั้งไว้ก่อน เรียกซ้ำกี่รอบก็ได้ผลเท่าเดิม
    fill.style.display = ''
    head.style.minWidth = ''

    // วัดจากของจริงทั้งคู่ ไม่อ่าน style.width ของช่องแม่ เพราะบางจังหวะของการเรนเดอร์
    // ค่านั้นยังว่างอยู่ แล้วจะได้ความกว้างผิดไปทั้งช่อง
    const scale = scaleOf(fill)
    const extra = fill.getBoundingClientRect().width / scale
    const own = head.getBoundingClientRect().width / scaleOf(head)
    if (!extra || !own) continue
    // ขยายด้วย min-width ไม่แตะ width เพราะ width เป็นของ React (ค่าจาก Word)
    // ถ้าเขียนทับกันจะเด้งกลับทุกครั้งที่เรนเดอร์ใหม่
    head.style.minWidth = `${Math.round(own + extra)}px`
    fill.style.display = 'none'
  }
}

export function fitFills(root: HTMLElement | null): void {
  if (!root) return
  // ต้องยุบช่องเศษก่อนวัดอย่างอื่น เพราะความกว้างของช่องแม่เปลี่ยนไป
  mergeSegmentFills(root)
  // ช่องกรอกเป็น <textarea> แล้ว (ยืดลงได้เมื่อข้อความยาว ดู PaperFill.tsx)
  // ถ้ายังเลือกเฉพาะ input ทั้งฟังก์ชันนี้จะไม่เจออะไรเลย เส้นจุดล้นขอบและช่องว่างไม่ถูกยุบ
  const fills = Array.from(
    root.querySelectorAll<HTMLTextAreaElement | HTMLInputElement>('.gen-page .paper-fill')
  ).filter((fill) => !fill.closest('td, .gen-textbox'))

  for (const fill of fills) {
    fill.style.maxWidth = ''
    fill.classList.remove('is-spacer')
    fill.removeAttribute('tabindex')
  }

  for (const fill of fills) {
    const para = fill.closest<HTMLElement>('.gen-p')
    const box = fill.getBoundingClientRect()
    if (!para || !box.width) continue
    const scale = scaleOf(fill)

    if (/^[gt]/.test(fill.getAttribute('aria-label') || '') && !fill.value && box.width / scale < SPACER_MAX) {
      fill.classList.add('is-spacer')
      fill.tabIndex = -1
      continue
    }

    // ขอบขวาที่ใช้ได้จริงคือขอบที่แคบกว่าระหว่างย่อหน้ากับหน้ากระดาษ
    // ย่อหน้าบางอันตั้ง margin ขวาติดลบตามต้นฉบับ กว้างเลยขอบกระดาษไปแล้ว (ใบสำคัญรับเงิน สวพ.04)
    const page = para.closest<HTMLElement>('.gen-page')
    const paraBox = para.getBoundingClientRect()
    let right = paraBox.right - (parseFloat(getComputedStyle(para).paddingRight) || 0) * scale
    if (page) {
      const pageRight = page.getBoundingClientRect().right - (parseFloat(getComputedStyle(page).paddingRight) || 0) * scale
      right = Math.min(right, pageRight)
    }

    if (box.right > right + 1) {
      const width = (box.width - (box.right - right)) / scale - 2
      // ล้นขอบกระดาษแย่กว่าเส้นสั้น ยอมให้เหลือได้ถึงครึ่งเซนติเมตร (ช่อง "พ.ศ...." ท้ายบรรทัดวันที่)
      if (width >= MIN_FILL / 2) fill.style.maxWidth = `${width}px`
      continue
    }

    const before = previousInline(fill)
    const last = before && lastRect(before)
    // ของก่อนหน้าอยู่บรรทัดเดียวกันอยู่แล้ว ไม่ได้ตกบรรทัด
    if (!last || last.bottom > box.top + 2) continue
    const room = (right - last.right) / scale - 4
    if (room < MIN_FILL) continue
    fill.style.maxWidth = `${room}px`
    // หดแล้วยังไม่ขึ้นไปบรรทัดก่อน (มีอย่างอื่นขวางอยู่) ถอยกลับ ไม่ทิ้งเส้นสั้นไว้เปล่า ๆ
    if (fill.getBoundingClientRect().top >= box.top - 1) fill.style.maxWidth = ''
  }
}
