/**
 * จุดตัดหน้าตอนพิมพ์ — ขึ้นแผ่นใหม่ตรงที่ต้นฉบับ Word ขึ้นหน้าใหม่ ไม่ย่อตัวหนังสือ
 *
 * บนจอเอกสารทั้งใบเป็นแผ่นเดียวยาว ถ้าปล่อยให้เบราว์เซอร์ตัดเองจะตัดตรงไหนก็ได้ที่เต็มแผ่น
 * เคยลองให้ระบบเลือกจุดตัดเองและย่อ 85-95% ให้แผ่นเต็ม แต่ผลพิมพ์แบ่งหน้าไม่ตรงต้นฉบับ
 * ผู้ใช้ต้องการให้เหมือน Word จึงตัดตามรอยต่อหน้าเดิมอย่างเดียว
 *
 * รอยต่อหน้า Word ติดไว้ที่บล็อกสุดท้ายของแต่ละหน้าเป็น data-section-end ตั้งแต่ตอนสร้างฟอร์ม
 *
 * ปัญหาที่ตามมาคือเนื้อหาบนเว็บสูงกว่าใน Word ราว 5% (วัด สวพ.09: บรรทัดสุดท้ายใน Word อยู่ 27.0cm
 * บนเว็บ 28.6cm) หน้า Word ที่เต็มพอดีจึงล้นไม่กี่บรรทัดไปเป็นแผ่นเกือบเปล่า
 * ส่วนที่สูงเกินมาจากบรรทัดว่างกับระยะห่างย่อหน้าเป็นหลัก ตัวหนังสือสูงใกล้เคียงกัน
 * จึงแก้สองชั้น โดยไม่แตะขนาดตัวหนังสือ
 *   1. ขอบบน-ล่างของกระดาษใช้ค่าจากต้นฉบับใบนั้น (เดิมตั้ง 1.5cm ทุกใบ บางใบ Word ตั้ง 0.75cm)
 *   2. หน้าไหนยังล้น หดบรรทัดว่างของหน้านั้นก่อน ยังไม่พอค่อยหดระยะห่างระหว่างย่อหน้า
 *   3. กล่องลงนามท้ายหน้าไม่ต้องกันที่ให้ทั้งใบ และถูกตัดตรงขอบแผ่นเหมือนที่ Word ทำ
 *
 * ผลลัพธ์ติดเป็น attribute ไว้ให้ @media print ใน paper.css
 *   data-print-break    ขึ้นแผ่นใหม่ก่อนบล็อกนี้
 *   data-print-skip     บรรทัดว่างที่ปิดท้ายหน้า Word — มองไม่เห็นอยู่แล้ว
 *                       แต่ถ้าล้นขอบล่างจะกลายเป็นแผ่นเปล่าหนึ่งแผ่น
 *   data-print-squeeze  บรรทัดว่างที่หดความสูงลงเป็น --print-h
 *   data-print-tight    ย่อหน้าที่หดระยะห่างบน-ล่างลงเป็น --print-mt / --print-mb
 *   data-print-loose    ย่อหน้าที่เลิกกันที่ให้กล่องลงนาม (บนจอยังกันอยู่)
 *   data-print-clip     กล่องที่ถูกตัดตรงขอบแผ่น เหลือสูง --print-clip-h
 *   --print-lead        เว้นบนให้ตราที่ยื่นขึ้นไปเหนือย่อหน้าหัวแผ่น ไม่งั้นครึ่งบนของตราไปโผล่ท้ายแผ่นก่อน
 */

const CM = 96 / 2.54
/** ขอบล่างที่แคบที่สุดที่เครื่องพิมพ์ทั่วไปยังพิมพ์ถึง */
const MIN_MARGIN = 0.5 * CM
/** เผื่อเศษปัดของเบราว์เซอร์ตอนตัดหน้าจริง */
const SAFETY = 0.2 * CM
/** บรรทัดว่างหดได้เหลือไม่ต่ำกว่าสัดส่วนนี้ ต่ำกว่านี้ย่อหน้าชิดกันจนอ่านยาก */
const MIN_BLANK = 0.25
/** ระยะห่างย่อหน้าหดได้เหลือไม่ต่ำกว่าสัดส่วนนี้ ต่ำกว่านี้หัวข้อกับเนื้อหาจะติดกันจนอ่านยาก */
const MIN_GAP = 0.4
/** กล่องลงนามที่ถูกขอบแผ่นตัด ต้องเหลือไม่น้อยกว่าสัดส่วนนี้ถึงจะยอมให้ตัด */
const KEEP_BOX = 0.4

export interface PrintPlan {
  breaks: number
  /** หน้า Word ที่ต้องหดบรรทัดว่างถึงจะลงแผ่น */
  squeezed: number
  /** หน้า Word ที่หดบรรทัดว่างแล้วก็ยังล้น — ส่วนเกินจะไหลไปแผ่นถัดไป */
  overflowing: number
}

export function clearPrintPlan(root: HTMLElement | null): void {
  if (!root) return
  root.querySelectorAll<HTMLElement>('[data-print-loose]').forEach((el) => el.removeAttribute('data-print-loose'))
  root.querySelectorAll<HTMLElement>('[data-print-clip]').forEach((el) => {
    el.removeAttribute('data-print-clip')
    el.style.removeProperty('--print-clip-h')
  })
  root.querySelectorAll<HTMLElement>('[data-print-break]').forEach((el) => {
    el.removeAttribute('data-print-break')
    el.style.removeProperty('--print-lead')
  })
  root.querySelectorAll<HTMLElement>('[data-print-squeeze]').forEach((el) => {
    el.removeAttribute('data-print-squeeze')
    el.style.removeProperty('--print-h')
  })
  root.querySelectorAll<HTMLElement>('[data-print-tight]').forEach((el) => {
    el.removeAttribute('data-print-tight')
    el.style.removeProperty('--print-mt')
    el.style.removeProperty('--print-mb')
  })
  root.querySelectorAll('[data-print-skip]').forEach((el) => el.removeAttribute('data-print-skip'))
}

function toPx(length: string): number {
  const value = parseFloat(length)
  if (length.endsWith('mm')) return (value / 10) * CM
  if (length.endsWith('in')) return value * 96
  if (length.endsWith('px')) return value
  return value * CM
}

/** ขอบบน-ล่างของกระดาษตอนพิมพ์ ตามต้นฉบับ Word ของใบนั้น (px) */
function margins(page: HTMLElement) {
  const top = toPx(page.style.getPropertyValue('--paper-mt').trim() || '1.5cm')
  const bottom = toPx(page.style.getPropertyValue('--paper-mb').trim() || '1.5cm')
  return { top: Math.max(top, MIN_MARGIN), bottom: Math.max(bottom, MIN_MARGIN) }
}

/**
 * กฎ @page ของใบนี้ — ขนาดกระดาษและขอบบน-ล่างตามต้นฉบับ
 *
 * ขอบซ้าย-ขวามาจาก padding ของหน้ากระดาษอยู่แล้ว จึงเป็น 0
 * แผ่นแรกไม่มีขอบบนเพราะ padding บนของหน้ากระดาษทำหน้าที่แทน
 * ถ้าไม่บอกขนาด Chrome เลือกแนวนอนให้เอง และแบบฟอร์มมีทั้ง Letter กับ A4
 */
export function printPageRule(root: HTMLElement | null): string {
  const page = root?.querySelector<HTMLElement>('.paper-page')
  const width = page?.style.getPropertyValue('--paper-w').trim()
  const height = page?.style.getPropertyValue('--paper-h').trim()
  if (!page || !width || !height) return ''
  const { top, bottom } = margins(page)
  return `@page { size: ${width} ${height}; margin: ${top}px 0 ${bottom}px; } @page :first { margin-top: 0; }`
}

const isBlank = (el: HTMLElement) =>
  el.classList.contains('gen-blank') &&
  !el.querySelector('input, textarea, img, table, .gen-textbox, .gen-shape')

export function planPrint(root: HTMLElement | null): PrintPlan | null {
  if (!root) return null
  clearPrintPlan(root)

  // เอกสารที่ยังแบ่งหน้าตาม Word อยู่แล้ว (หลาย .gen-page) มีรอยต่อหน้าของตัวเอง ไม่ต้องจัด
  const pages = root.querySelectorAll<HTMLElement>('.gen-page')
  if (pages.length !== 1) return null
  const page = pages[0]
  const pageBox = page.getBoundingClientRect()
  // แผงด้านขวาย่อด้วย transform ต้องหารกลับเป็นพิกัดจริงของหน้ากระดาษ
  const scale = pageBox.height / page.offsetHeight || 1
  const y = (clientY: number) => (clientY - pageBox.top) / scale

  /** ขอบบนที่วาดจริงกับขอบล่างที่วาดจริง รวมรูปลอยและกล่องข้อความที่ยื่นออกนอกบล็อก */
  const extent = (el: HTMLElement) => {
    const box = el.getBoundingClientRect()
    let top = box.top
    let bottom = box.bottom
    el.querySelectorAll('*').forEach((child) => {
      const r = child.getBoundingClientRect()
      if (!r.height) return
      top = Math.min(top, r.top)
      bottom = Math.max(bottom, r.bottom)
    })
    return { top: y(top), bottom: y(bottom), boxTop: y(box.top) }
  }

  const blocks = Array.from(page.children).filter(
    (el): el is HTMLElement => el instanceof HTMLElement && !el.classList.contains('gen-head')
  )
  const skipBlankRun = (group: HTMLElement[]) => {
    for (let k = group.length - 1; k >= 0 && isBlank(group[k]); k--) group[k].setAttribute('data-print-skip', '')
  }

  // แบ่งบล็อกเป็นหน้า Word
  const groups: HTMLElement[][] = [[]]
  blocks.forEach((el, k) => {
    // จุดขึ้นหน้าใหม่ที่ผู้ใช้เลือกเองจากแผงจัดรูปแบบ (applyLayout ติด data-user-break ไว้)
    if (el.hasAttribute('data-user-break') && groups[groups.length - 1].length) groups.push([])
    groups[groups.length - 1].push(el)
    if (el.dataset.sectionEnd === '1' && k + 1 < blocks.length) groups.push([])
  })

  // กล่องลงนามท้ายหน้า Word ยื่นพ้นขอบล่างแล้วถูกตัดครึ่ง (ดู สวพ.02 หน้า 1 ของต้นฉบับ)
  // บนจอเราต้องกันที่ไว้ให้ทั้งใบ (fitTextboxes ตั้ง min-height) ไม่งั้นเนื้อหาหน้าถัดไป
  // ซึ่งอยู่บนแผ่นยาวแผ่นเดียวกันจะไหลขึ้นมาทับกล่อง
  //
  // ตอนพิมพ์ไม่ต้องกัน เพราะหน้าถัดไปขึ้นแผ่นใหม่อยู่แล้ว ที่กันไว้จึงกลายเป็นที่ว่าง
  // เปล่า ๆ ท้ายแผ่นราว 3-5 ซม. ดันเนื้อหาล้นไปเป็นแผ่นเพิ่ม (สวพ.02 ได้ 6 แผ่นแทนที่จะเป็น 5)
  // ปล่อยเฉพาะกล่องที่ไม่มีเนื้อหาอื่นตามหลังในหน้าเดียวกัน ไม่งั้นบรรทัดถัดไปจะทับกล่องจริง ๆ
  const loosened: { el: HTMLElement; kept: string }[] = []
  groups.forEach((group) => {
    for (let k = group.length - 1; k >= 0; k--) {
      const el = group[k]
      if (isBlank(el)) continue
      if (!el.style.minHeight || !el.querySelector('.gen-textbox')) break
      el.setAttribute('data-print-loose', '')
      loosened.push({ el, kept: el.style.minHeight })
      el.style.minHeight = ''
    }
  })

  const sheet = toPx(page.style.getPropertyValue('--paper-h').trim())
  const { top: marginTop, bottom: marginBottom } = margins(page)
  let squeezed = 0
  let overflowing = 0

  groups.forEach((group, g) => {
    skipBlankRun(group)
    const shown = group.filter((el) => !el.hasAttribute('data-print-skip'))
    if (!shown.length) return

    let start = 0
    if (g > 0) {
      const head = shown[0]
      head.setAttribute('data-print-break', '')
      // margin บนของบล็อกหัวแผ่นยังพิมพ์อยู่หลังตัดหน้าแบบบังคับ เพิ่มเฉพาะเมื่อตรายื่นขึ้นไปเกินนั้น
      const { top, boxTop } = extent(head)
      const margin = parseFloat(getComputedStyle(head).marginTop) || 0
      const lead = Math.max(margin, boxTop - top)
      if (lead > margin + 1) head.style.setProperty('--print-lead', `${lead}px`)
      start = boxTop - lead
    }

    const end = Math.max(...shown.map((el) => extent(el).bottom))
    const room = (g === 0 ? sheet - marginBottom : sheet - marginTop - marginBottom) - SAFETY
    let over = end - start - room

    if (over > 0) {
      let helped = false

      // 1. หดบรรทัดว่างก่อน — เป็นที่ว่างล้วน ไม่มีตัวหนังสือให้เสีย
      const blanks = shown.filter(isBlank).map((el) => ({ el, height: el.getBoundingClientRect().height / scale }))
      const spare = blanks.reduce((sum, blank) => sum + blank.height, 0)
      if (spare > 1) {
        const use = Math.min(over, spare * (1 - MIN_BLANK))
        const blankRatio = 1 - use / spare
        blanks.forEach(({ el, height }) => {
          el.setAttribute('data-print-squeeze', '')
          el.style.setProperty('--print-h', `${height * blankRatio}px`)
        })
        over -= use
        helped = true
      }

      // 2. ยังล้นอยู่ หดระยะห่างระหว่างย่อหน้าของหน้านี้ลงบ้าง
      //
      // ระยะห่างย่อหน้าเป็นอีกส่วนที่เว็บสูงกว่า Word (Word วัดจาก spacing before/after
      // ที่คิดรวมกับ line-height คนละแบบกับเบราว์เซอร์) หน้าหนึ่งมักมีเหลือ 2-3 ซม.
      // หดแค่ระยะห่าง ไม่แตะขนาดตัวหนังสือ เอกสารราชการจึงยังเป็นฟอนต์ขนาดเดิม
      //
      // ไม่แตะ margin บนของบล็อกหัวแผ่น เพราะ --print-lead ใช้ค่านั้นวางตราครุฑ
      if (over > 0) {
        const gaps = shown
          .filter((el) => !isBlank(el))
          .map((el, index) => {
            const css = getComputedStyle(el)
            const top = index === 0 ? 0 : parseFloat(css.marginTop) || 0
            const bottom = parseFloat(css.marginBottom) || 0
            return { el, top, bottom, keepTop: index === 0 ? parseFloat(css.marginTop) || 0 : 0 }
          })
          .filter((gap) => gap.top + gap.bottom > 0)
        const slack = gaps.reduce((sum, gap) => sum + gap.top + gap.bottom, 0)
        if (slack > 1) {
          const use = Math.min(over, slack * (1 - MIN_GAP))
          const gapRatio = 1 - use / slack
          gaps.forEach(({ el, top, bottom, keepTop }) => {
            el.setAttribute('data-print-tight', '')
            el.style.setProperty('--print-mt', `${keepTop + top * gapRatio}px`)
            el.style.setProperty('--print-mb', `${bottom * gapRatio}px`)
          })
          over -= use
          helped = true
        }
      }

      if (helped) squeezed++
      if (over > SAFETY) overflowing++
    }
  })

  // ---- ตัดกล่องลงนามตรงขอบแผ่น ----
  //
  // Chrome หั่นกล่อง position:absolute ที่คาบเกี่ยวสองแผ่นเป็นสองท่อน ก้นกล่องจึงไปโผล่
  // หัวแผ่นถัดไป ส่วน Word ตัดทิ้งไปเลย (เทียบ สวพ.02 หน้า 1-2 ของต้นฉบับ)
  //
  // ต้องวัดในสภาพ "หลังหด" จริง ๆ จึงใส่ค่าที่วางแผนไว้เป็น inline style ชั่วคราวก่อนวัด
  // แล้วค่อยถอดออก — คำนวณย้อนจากสัดส่วนไม่ได้ เพราะ margin ของย่อหน้าที่ติดกันยุบรวมกัน
  // (margin collapsing) การบวกตรง ๆ จึงได้ระยะที่เลื่อนขึ้นเกินจริง แล้วตัดกล่องผิดที่
  const temp: { el: HTMLElement; prop: string; was: string }[] = []
  const hold = (el: HTMLElement, prop: string, value: string) => {
    temp.push({ el, prop, was: el.style.getPropertyValue(prop) })
    el.style.setProperty(prop, value)
  }
  page.querySelectorAll<HTMLElement>('[data-print-skip]').forEach((el) => hold(el, 'display', 'none'))
  page.querySelectorAll<HTMLElement>('[data-print-squeeze]').forEach((el) =>
    hold(el, 'height', el.style.getPropertyValue('--print-h')))
  page.querySelectorAll<HTMLElement>('[data-print-tight]').forEach((el) => {
    hold(el, 'margin-top', el.style.getPropertyValue('--print-mt'))
    hold(el, 'margin-bottom', el.style.getPropertyValue('--print-mb'))
  })
  page.querySelectorAll<HTMLElement>('[data-print-break][style*="--print-lead"]').forEach((el) =>
    hold(el, 'margin-top', el.style.getPropertyValue('--print-lead')))

  groups.forEach((group, g) => {
    const shown = group.filter((el) => !el.hasAttribute('data-print-skip'))
    if (!shown.length) return
    const edge = (g === 0 ? 0 : y(shown[0].getBoundingClientRect().top))
      + (g === 0 ? sheet - marginBottom : sheet - marginTop - marginBottom) - SAFETY
    shown.forEach((el) => {
      if (!el.hasAttribute('data-print-loose')) return
      const cuts: { box: HTMLElement; left: number }[] = []
      let worst = 1
      el.querySelectorAll<HTMLElement>('.gen-textbox').forEach((box) => {
        const rect = box.getBoundingClientRect()
        const height = rect.height / scale
        const left = Math.max(edge - y(rect.top), 0)
        if (y(rect.top) + height <= edge + SAFETY) return
        cuts.push({ box, left })
        worst = Math.min(worst, left / Math.max(height, 1))
      })
      // เหลือกล่องน้อยเกินไป = ตัดจนไม่เหลือที่ให้เซ็น (เคยเหลือ 1.6 จาก 7 ซม.)
      // กรณีนี้ยอมเสียกระดาษเพิ่มหนึ่งแผ่นดีกว่า กันที่ให้กล่องทั้งใบเหมือนเดิม
      if (worst < KEEP_BOX) {
        el.removeAttribute('data-print-loose')
        const held = loosened.find((item) => item.el === el)
        if (held) el.style.minHeight = held.kept
        return
      }
      cuts.forEach(({ box, left }) => {
        box.setAttribute('data-print-clip', '')
        box.style.setProperty('--print-clip-h', `${left}px`)
      })
    })
  })

  temp.reverse().forEach(({ el, prop, was }) => {
    if (was) el.style.setProperty(prop, was)
    else el.style.removeProperty(prop)
  })

  // คืนความสูงที่กันไว้ให้กล่องลงนามบนจอ ส่วนตอนพิมพ์ใช้ data-print-loose ใน paper.css แทน
  loosened.forEach(({ el, kept }) => { el.style.minHeight = kept })

  return { breaks: groups.length - 1, squeezed, overflowing }
}
