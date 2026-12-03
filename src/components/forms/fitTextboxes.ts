/**
 * กันไม่ให้กล่องข้อความท้ายหนังสือราชการถูกตัดหายหรือไปทับเนื้อหาอื่น
 *
 * ที่มาของปัญหา
 *   กล่องลงนาม (เรียน คณบดี / เรียน ผู้อำนวยการฯ) ในไฟล์ Word เป็น text box
 *   ผูกกับย่อหน้า วัดระยะแบบ relativeFrom="paragraph" ตัวสร้างจึงวางเป็น
 *   position:absolute เทียบกับย่อหน้านั้น พร้อมกำหนดความสูงตายตัวตามขนาดรูปทรง
 *   ซึ่งตรงตามต้นฉบับแล้ว แต่เกิดของหายสามชั้น
 *
 *     1. เนื้อในกล่องสูงกว่ากล่อง — บรรทัด "วันที่...../...../....." ถูกกล่องตัด
 *     2. กล่องยื่นพ้นขอบล่างของแผ่น แล้วโดน overflow:hidden ของแผ่นตัดอีกที
 *     3. กล่องวางแบบ absolute จึงไม่กินที่ในกระแสเอกสาร เนื้อหาบรรทัดถัดไป
 *        จึงไหลขึ้นมาทับกล่อง (เห็นชัดมากตอนทำเอกสารเป็นหน้าเดียวยาว)
 *
 * ทำไมไม่เลื่อนกล่องขึ้นให้พอดีขอบ
 *   ลองแล้วกล่องไปทับบรรทัด "ผู้เสนอโครงการวิจัย" ที่อยู่เหนือมัน ต้นเหตุคือเนื้อหา
 *   ทั้งก้อนอยู่ต่ำเกิน ไม่ใช่กล่องวางผิดที่ ขยับแค่กล่องจึงสร้างปัญหาใหม่ทับของเดิม
 *
 * จึงยืดให้พอดีแทน กล่องยืดตามเนื้อใน ย่อหน้ายืดตามกล่อง แล้วแผ่นยืดตามย่อหน้า
 * ไม่มีอะไรหายและไม่มีอะไรทับกัน
 *
 * ทำไมต้องแก้ตรงนี้ ไม่ใช่ที่ gen_forms.py
 *   ตัวสร้างไม่รู้ว่าเนื้อในกล่องจะตัดเป็นกี่บรรทัดหลังเบราว์เซอร์จัดหน้าเสร็จ
 *   มีแต่ตอนเรนเดอร์จริงเท่านั้นที่วัดได้
 */

/** เผื่อเศษการปัดของเบราว์เซอร์ ต่ำกว่านี้ไม่ต้องยืด (พิกเซล) */
const SLACK = 1

export function fitTextboxes(root: HTMLElement | null): void {
  if (!root) return

  for (const page of Array.from(root.querySelectorAll<HTMLElement>('.gen-page'))) {
    const inside = Array.from(page.querySelectorAll<HTMLElement>('.gen-textbox'))

    // ล้างค่าที่เคยยืดไว้ก่อนวัดเสมอ ไม่งั้นรอบถัดไปจะวัดจากของที่ยืดแล้วและทบไปเรื่อย
    page.style.minHeight = ''
    for (const box of inside) {
      const kept = box.dataset.fitHeight
      if (kept === undefined) box.dataset.fitHeight = box.style.height
      else box.style.height = kept
      box.style.minHeight = ''
      const host = box.offsetParent as HTMLElement | null
      if (host && host !== page) host.style.minHeight = ''
    }
    if (!inside.length) continue

    // 1. เนื้อในสูงเกินกล่อง — บีบระยะห่างระหว่างย่อหน้าในกล่องก่อน
    //
    //    Word จัดเนื้อในลงกล่องได้พอดีตามความสูงที่ตั้งไว้ ส่วนที่เกินมาบนเว็บคือระยะห่าง
    //    ย่อหน้า (space before/after) ที่กว้างกว่าของ Word — กล่องลงนาม สวพ.05 ที่ต้นฉบับ
    //    สูง 7.96cm บนเว็บต้องใช้ 9.05cm ซึ่งเกินมาจากระยะห่าง 40pt พอดี
    //
    //    ถ้าไม่บีบ กล่องจะสูงกว่าต้นฉบับราวหนึ่งเซนติเมตร แล้วยื่นพ้นขอบล่างของแผ่นจนโดนตัด
    //    ทั้งที่ใน Word ยังอยู่ในหน้าครบทั้งกล่อง
    for (const box of inside) {
      const kids = Array.from(box.querySelectorAll<HTMLElement>('.gen-p'))
      for (const kid of kids) {
        if (kid.dataset.boxMt === undefined) {
          kid.dataset.boxMt = kid.style.marginTop
          kid.dataset.boxMb = kid.style.marginBottom
        }
        kid.style.marginTop = kid.dataset.boxMt
        kid.style.marginBottom = kid.dataset.boxMb || ''
      }
      // margin ของย่อหน้าที่ติดกันยุบรวมกัน การบวกตรง ๆ จึงได้ที่ว่างเกินจริง
      // ค่อย ๆ บีบทีละรอบจนพอดีแทนการคำนวณครั้งเดียว
      for (let round = 0; round < 3; round++) {
        const over = box.scrollHeight - box.clientHeight
        if (over <= SLACK) break
        const margins = kids.map((kid) => {
          const css = getComputedStyle(kid)
          return { kid, top: parseFloat(css.marginTop) || 0, bottom: parseFloat(css.marginBottom) || 0 }
        })
        const spare = margins.reduce((sum, m) => sum + m.top + m.bottom, 0)
        if (spare <= 1) break
        const ratio = Math.max(0, 1 - over / spare)
        for (const m of margins) {
          if (m.top) m.kid.style.marginTop = `${m.top * ratio}px`
          if (m.bottom) m.kid.style.marginBottom = `${m.bottom * ratio}px`
        }
      }
    }

    // 2. บีบจนสุดแล้วยังไม่พอ ค่อยยืดกล่อง — ตั้ง min-height ไว้เท่าความสูงเดิมจาก Word
    //    กล่องจึงโตได้อย่างเดียว ไม่หดลงมาเล็กกว่าที่ต้นฉบับกำหนด
    for (const box of inside) {
      if (box.scrollHeight <= box.clientHeight + SLACK) continue
      box.style.minHeight = box.dataset.fitHeight || ''
      box.style.height = 'auto'
    }

    // 3. กล่องที่วางเรียงแถวเดียวกันต้องสูงเท่ากัน
    //    กล่องลงนามซ้าย-ขวาใน Word สูงเท่ากัน ถ้าปล่อยให้ต่างคนต่างยืดตามเนื้อใน
    //    ก้นกล่องจะไม่ตรงกัน ดูเหมือนวางเบี้ยว ทั้งที่ต้นฉบับเสมอกัน
    const byRow = new Map<number, HTMLElement[]>()
    for (const box of inside) {
      // ปัดตำแหน่งบนลงเป็นช่วง 8px กล่องที่เริ่มระดับเดียวกันจะตกกลุ่มเดียวกัน
      const key = Math.round(box.getBoundingClientRect().top / 8)
      const row = byRow.get(key)
      if (row) row.push(box)
      else byRow.set(key, [box])
    }
    for (const row of byRow.values()) {
      if (row.length < 2) continue
      const tallest = Math.max(...row.map((box) => box.offsetHeight))
      for (const box of row) box.style.height = `${tallest}px`
    }

    // 4. ย่อหน้าที่กล่องเกาะอยู่ต้องสูงพอจะครอบกล่องไว้ทั้งใบ
    //    ไม่งั้นบรรทัดถัดไปไหลขึ้นมาทับ เพราะกล่อง absolute ไม่กินที่ในกระแสเอกสาร
    const room = new Map<HTMLElement, number>()
    for (const box of inside) {
      const host = box.offsetParent as HTMLElement | null
      if (!host || host === page) continue
      const need = box.offsetTop + box.offsetHeight
      room.set(host, Math.max(room.get(host) || 0, need))
    }
    for (const [host, need] of room) {
      if (host.offsetHeight < need - SLACK) host.style.minHeight = `${need}px`
    }

    // 5. แผ่นยืดตามเนื้อหา — ต้องวัดหลังข้อบน ๆ เพราะเพิ่งดันอะไรลงไปหลายอย่าง
    //
    // ต้องไล่ทุก element ไม่ใช่เฉพาะกล่อง เพราะการดันย่อหน้าให้สูงขึ้นในข้อ 4
    // ผลักเนื้อหาที่อยู่ถัดไปลงไปด้วย บางใบจึงมีบรรทัดธรรมดาโผล่พ้นขอบแผ่น
    const pageBox = page.getBoundingClientRect()
    if (!pageBox.height) continue

    let over = 0
    for (const el of Array.from(page.querySelectorAll<HTMLElement>('*'))) {
      const q = el.getBoundingClientRect()
      if (!q.height) continue
      over = Math.max(over, q.bottom - pageBox.bottom)
    }
    if (over <= SLACK) continue

    // แผงด้านขวาย่อกระดาษด้วย transform ค่าที่วัดได้จึงเป็นพิกัดหลังย่อ
    // ต้องหารกลับเป็นพิกัดจริงก่อนเอาไปตั้งความสูง ไม่งั้นยืดน้อยกว่าที่ควร
    const toLayout = page.offsetHeight / pageBox.height
    page.style.minHeight = `${page.offsetHeight + over * toLayout}px`
  }
}
