// วัดความสูงจริงของทุกบล็อกบนหน้าเว็บ แล้วคำนวณว่าควรตัดหน้าตรงไหน
//
// ต้องรันกับไฟล์ที่สร้างด้วย `python run_gen.py --flow` (หน้าเดียวยาว ตารางไม่ตัด)
// ผลลัพธ์เขียนไว้ที่ C:/tmp/pageplan.json แล้วสั่ง `python run_gen.py` อีกรอบ
// เพื่อสร้างไฟล์จริงตามผังนี้
//
// ทำไมต้องวัดจากเบราว์เซอร์: ความสูงบรรทัดจริงขึ้นกับฟอนต์ที่เรนเดอร์ การตัดคำ
// และการห่อบรรทัดของช่องกรอก คำนวณล่วงหน้าให้ตรงไม่ได้
import { chromium } from 'playwright'
import fs from 'fs'

const PORT = process.env.PORT || 5173
// ชี้ไปเว็บจริงได้ด้วย SITE=https://research.uru.ac.th
const SITE = process.env.SITE || `http://localhost:${process.env.PORT || 5173}`
const OUT = 'C:/tmp/pageplan.json'
// เผื่อไว้กันบล็อกสุดท้ายล้นเพราะปัดเศษ (เซนติเมตร)
const SLACK = 0.12
// ล้นเกินขอบกระดาษเท่านี้ถึงจะยอมจัดหน้าใหม่ (เซนติเมตร)
//
// จุดตัดหน้าที่ไม่ตรงกับต้นฉบับเห็นชัดกว่าหน้าที่ยาวเกินไปเล็กน้อยมาก
// เนื้อหาไปโผล่ผิดหน้าเลย ส่วนหน้าที่ยาวเกินสองสามเซนติเมตรแค่แผ่นกระดาษยาวขึ้น
// วัดผลทั้งสามแบบแล้ว (จำนวนหน้าตรงต้นฉบับ / รูปที่วางตรงตำแหน่ง)
//     จัดหน้าใหม่ทุกใบ   21-25 จาก 37 ใบ / รูปตรง 38 เพี้ยน 8
//     เกณฑ์ 3 ซม.        30 จาก 37 ใบ    / รูปตรง 44 เพี้ยน 1
//     เกณฑ์ 8 ซม.        32 จาก 37 ใบ    / รูปตรง 46 เพี้ยน 0   <- ใช้ค่านี้
// ที่เกิน 8 ซม. คือใบที่มีตารางยาวคาบหลายหน้า ซึ่งต้องตัดกลางตารางจริง ๆ
const OVER = Number(process.env.OVER || 8.0)

// REPACK=1 = เลิกเคารพจุดขึ้นหน้าของ Word แล้วอัดเนื้อหาให้เต็มหน้าไปเลย
//
// ใช้ตอนที่ต้องการ "ไม่มีหน้าโหวง" มากกว่าความตรงกับต้นฉบับ ผลข้างเคียงคือ
// ตราครุฑ/ตรามหาวิทยาลัยที่เกาะกับย่อหน้าอาจเลื่อนไปคนละที่กับ Word
// ต้องวัดด้วย preview/imgcompare.mjs ทุกครั้งหลังเปิดโหมดนี้
const REPACK = process.env.REPACK === '1'

// หน้าที่มีเนื้อหาสูงไม่ถึงเท่านี้ถือว่า "กำพร้า" ควรยกไปรวมกับหน้าก่อน (เซนติเมตร)
//
// เช่น สวพ.09 มีหน้าที่มีแค่บรรทัด "ลงชื่อ ... คณบดี" อยู่บรรทัดเดียว
// ทั้งที่หน้าก่อนเหลือที่ว่างครึ่งแผ่น อ่านแล้วเหมือนเอกสารตกหล่น
const ORPHAN = Number(process.env.ORPHAN || 6.0)

const b = await chromium.launch()
const plans = {}

for (let i = 0; i < 37; i++) {
  const p = await b.newPage({ viewport: { width: 1200, height: 1500 } })
  try {
    await p.goto(`${SITE}/aimentor/preview.html?form=${i}&raw=1`,
                 { waitUntil: 'networkidle', timeout: 25000 })
    await p.waitForTimeout(700)

    const data = await p.evaluate(() => {
      const pg = document.querySelector('.gen-page')
      if (!pg) return null
      const box = pg.getBoundingClientRect()
      const wide = parseFloat(pg.style.getPropertyValue('--paper-w')) || 21
      const tall = parseFloat(pg.style.getPropertyValue('--paper-h')) || 29.7
      const top = parseFloat(pg.style.getPropertyValue('--paper-mt')) || 0
      const bottom = parseFloat(pg.style.getPropertyValue('--paper-mb')) || 0
      const perCm = box.width / wide
      const origin = box.top + top * perCm

      const blocks = [...pg.children].map(el => {
        const r = el.getBoundingClientRect()
        // ย่อหน้าว่างล้วน — ตัวสร้างไฟล์ตัดทิ้งถ้าค้างอยู่ท้ายหน้า ตอนวางแผนจึงต้อง
        // ไม่นับความสูงของมันเป็นตัวดันหน้า ไม่งั้นหน้าจะจบเร็วแล้วเหลือช่องโหว่
        const blank = el.classList.contains('gen-blank')
          && !el.querySelector('table, img, .gen-textbox')
        // กล่องลงนามท้ายหนังสือ — สูงหลายเซนติเมตรและต้องจบหน้าตรงนั้น
        let boxes = 0
        for (const bx of el.querySelectorAll('.gen-textbox')) {
          boxes = Math.max(boxes, bx.getBoundingClientRect().height / perCm)
        }
        // ที่ว่างที่กันไว้ให้กล่องลงนาม ไม่ใช่ความสูงของเนื้อหาจริง
        // Word วางกล่องล้ำเข้าไปในขอบล่างกระดาษได้ ตอนดูว่าหน้าล้นไหมจึงต้องหักออก
        let spacer = 0
        for (const sp of el.querySelectorAll('.gen-tbspace')) {
          spacer = Math.max(spacer, sp.getBoundingClientRect().height / perCm)
        }
        const item = {
          top: (r.top - origin) / perCm,
          bottom: (r.bottom - origin) / perCm,
          // ขอบล่างที่ไม่นับที่ว่างของกล่องลงนาม
          bare: (r.bottom - origin) / perCm - spacer,
          blank,
          boxes,
          // เลขหน้าที่ Word จัดไว้ ใช้เป็นจุดตัดหลัก
          wp: Number(el.dataset.wp || 0),
          table: el.tagName === 'TABLE',
          // รูปลอยวางตำแหน่งเทียบกับย่อหน้าที่มันเกาะอยู่ ยกข้ามหน้าแล้วจะเลื่อนตาม
          img: el.tagName === 'IMG' || !!el.querySelector('img'),
          rows: [],
        }
        if (item.table) {
          // แถวของตาราง ไว้ตัดกลางตารางเมื่อยาวเกินหนึ่งหน้า
          item.rows = [...el.querySelectorAll(':scope > tbody > tr')].map(tr => {
            const q = tr.getBoundingClientRect()
            return { top: (q.top - origin) / perCm, bottom: (q.bottom - origin) / perCm }
          })
        }
        return item
      })
      // sheet = ที่ว่างตั้งแต่ขอบบนถึงขอบล่างของแผ่นกระดาษ (รวมขอบล่าง)
      return { blocks, content: tall - top - bottom, bottom, sheet: tall - top }
    })

    if (!data) { console.log(`${String(i).padStart(2)} ไม่มีหน้ากระดาษ`); await p.close(); continue }

    const { blocks, content, bottom } = data
    const limit = content - SLACK
    // กล่องลงนามของหนังสือราชการยื่นลงไปในขอบล่างกระดาษได้ (เทียบกับ PDF ของ Word
    // แล้วกล่องจบที่ 27.5 ซม. ทั้งที่พื้นที่พิมพ์จบที่ 25.4 ซม.) จึงให้โควตาเพิ่ม
    const boxLimit = limit + bottom * 0.85

    // ตัดตามที่ Word ตัด แล้ววัดว่าหน้าไหนล้นไหม ถ้าไม่ล้นสักหน้าก็ไม่ต้องมีผัง
    // ปล่อยให้ตัวสร้างไฟล์ใช้จุดตัดของ Word ตรง ๆ ซึ่งตรงกับต้นฉบับกว่า
    // เกณฑ์คือ "เลยขอบล่างของกระดาษ" ไม่ใช่ "เลยพื้นที่พิมพ์"
    // Word เองก็ให้กล่องลงนามกับเชิงอรรถล้ำเข้าไปในขอบล่างเป็นปกติ
    // ถ้าใช้พื้นที่พิมพ์เป็นเกณฑ์ จะเหมาว่าเกือบทุกใบต้องจัดหน้าใหม่
    const sheet = data.sheet
    const needsPlan = (() => {
      const tall = new Map()   // เลขหน้าของ Word -> ความสูงที่เนื้อหากินไปจริง
      let mark = 0, floor = 0
      for (const block of blocks) {
        const wp = block.wp || mark || 1
        if (wp !== mark) { mark = wp; floor = block.top }
        tall.set(wp, Math.max(tall.get(wp) || 0, block.bare - floor))
      }
      let worst = 0
      for (const [, high] of tall) worst = Math.max(worst, high)
      const over = worst - sheet
      if (REPACK) {
        console.log(`${String(i).padStart(2)} REPACK: อัดเนื้อหาให้เต็มหน้า`)
        return true
      }
      if (over > OVER) {
        console.log(`${String(i).padStart(2)} ตัดตาม Word แล้วล้น ${over.toFixed(1)}cm -> จัดหน้าใหม่`)
        return true
      }
      if (over > 0) {
        console.log(`${String(i).padStart(2)} ล้น ${over.toFixed(1)}cm ยอมได้ ใช้จุดตัดของ Word`)
      }
      return false
    })()

    // ---- ยุบหน้าที่มีเนื้อหานิดเดียวขึ้นไปรวมกับหน้าก่อน ----
    //
    // ทำแยกจากตัวจัดหน้าใหม่ทั้งใบ เพราะตัวนั้นอัดเนื้อหาจนกระดาษยาวเป็นม้วน
    // ตรงนี้แค่ย้ายเนื้อหาขึ้นไปในที่ว่างที่มีอยู่แล้ว ไม่สร้างหน้าที่ยาวเกินกระดาษ
    const foldOrphans = () => {
      const order = []
      const group = new Map()
      let mark = 0
      blocks.forEach((block, index) => {
        const wp = block.wp || mark || 1
        if (!group.has(wp)) { group.set(wp, []); order.push(wp) }
        mark = wp
        group.get(wp).push(index)
      })
      if (order.length < 2) return null

      // ความสูงที่แต่ละหน้าใช้จริง วัดจากบล็อกที่มีเนื้อหา ไม่นับย่อหน้าว่าง
      const span = new Map()
      for (const wp of order) {
        const all = group.get(wp)
        const real = all.filter(n => !blocks[n].blank)
        // วัดจากบล็อกแรกที่มีเนื้อหา ไม่ใช่บล็อกแรกของหน้า
        // เพราะย่อหน้าว่างที่ค้างต้นหน้าจะถูกตัดทิ้งตอนสร้างไฟล์จริงอยู่แล้ว
        // ถ้านับรวมไปด้วย หน้าจะดูสูงกว่าที่เป็นจริงแล้วยุบไม่ลง
        span.set(wp, real.length
          ? Math.max(...real.map(n => blocks[n].bare)) - blocks[real[0]].top
          : 0)
      }

      const merged = new Set()
      const used = new Map(order.map(wp => [wp, span.get(wp)]))
      for (let j = 1; j < order.length; j++) {
        const wp = order[j]
        const high = span.get(wp)
        if (high <= 0 || high > ORPHAN) continue
        // มีรูปหรือกล่องลงนามอยู่ = ตำแหน่งผูกกับย่อหน้า ยกขึ้นแล้วจะเพี้ยน ไม่ยุ่ง
        if (group.get(wp).some(n => blocks[n].img || blocks[n].boxes >= 4)) continue
        // หาหน้าปลายทางที่ยังไม่ถูกยุบไปเอง
        let k = j - 1
        while (k >= 0 && merged.has(order[k])) k--
        if (k < 0) continue
        const host = order[k]
        if (used.get(host) + high > limit) continue
        merged.add(wp)
        used.set(host, used.get(host) + high)
      }
      if (!merged.size) return null

      // ไล่เลขหน้าใหม่ หน้าที่ถูกยุบใช้เลขเดียวกับหน้าที่มันไปรวมด้วย
      const renum = new Map()
      let no = 0
      let host = 1
      for (const wp of order) {
        if (merged.has(wp)) { renum.set(wp, host); continue }
        no += 1
        renum.set(wp, no)
        host = no
      }
      const plan = []
      mark = 0
      for (const block of blocks) {
        const wp = block.wp || mark || 1
        mark = wp
        plan.push(renum.get(wp))
      }
      return { assign: plan, splits: {}, folded: merged.size, pages: no }
    }

    if (!needsPlan) {
      const fold = foldOrphans()
      if (fold) {
        plans[i] = { assign: fold.assign, splits: fold.splits }
        console.log(`${String(i).padStart(2)} ยุบหน้ากำพร้า ${fold.folded} หน้า -> เหลือ ${fold.pages} หน้า`)
      } else {
        console.log(`${String(i).padStart(2)} ตัดตาม Word ได้เลย ไม่ต้องมีผัง`)
      }
      await p.close()
      continue
    }

    const assign = []
    const splits = {}
    const own = []      // ความสูงของบล็อก รวมระยะห่างจากบล็อกก่อนหน้า
    const fill = []     // ความสูงที่ใช้ไปของแต่ละหน้า
    let page = 1
    let used = 0        // ความสูงที่ใช้ไปแล้วบนหน้านี้ (ไม่รวมย่อหน้าว่างที่ค้างท้าย)
    let held = 0        // ความสูงของย่อหน้าว่างที่ค้างอยู่ ยังไม่รู้ว่าจะได้ใช้ไหม
    let edge = 0        // ขอบล่างของบล็อกก่อนหน้า ใช้หาระยะห่างระหว่างบล็อก
    let seal = false    // บล็อกก่อนหน้าปิดหน้าไปแล้ว (กล่องลงนามต้องจบหน้าตรงนั้น)
    let lastWp = 0      // เลขหน้าของ Word ที่บล็อกก่อนหน้าอยู่

    blocks.forEach((block, index) => {
      const gap = Math.max(0, block.top - edge)
      const high = block.bottom - block.top
      own[index] = gap + high
      edge = block.bottom

      if (block.blank) {
        // ต้นฉบับขึ้นหน้าใหม่ตรงบรรทัดว่างนี้ แปลว่าบรรทัดว่างที่ตามมาคือ "ช่วงบน"
        // ที่ผู้เขียนตั้งใจเว้นไว้ของหน้าใหม่ ไม่ใช่เศษที่ล้นมาจากหน้าก่อน
        // ต้องขึ้นหน้าใหม่ตรงนี้และนับความสูงด้วย ไม่งั้นตราหน่วยงานของหน้าใหม่
        // (เช่น ใบสำคัญรับเงินของ สวพ.05) จะลอยขึ้นไปติดขอบบนกระดาษ
        if (!REPACK && block.wp > 0 && lastWp > 0 && block.wp === lastWp + 1 && used > 0) {
          fill[page] = used
          page += 1
          used = high
          held = 0
          lastWp = block.wp
          assign.push(page)
          return
        }
        // ย่อหน้าว่างพักไว้ก่อน ถ้ามีเนื้อหาตามมาบนหน้าเดียวกันค่อยนับรวม
        held += gap + high
        assign.push(page)
        return
      }

      // กล่องลงนามต้องอยู่หน้าเดียวกับหนังสือของมันเสมอ ห้ามตัดหน้าคั่น
      // (ใน Word เองกล่องก็ถูกขอบล่างกระดาษตัด ไม่ได้ย้ายไปหน้าถัดไป)
      // ยอมให้หน้าสูงเกินกระดาษนิดหน่อยดีกว่าปล่อยให้กล่องหลุดไปอยู่กับหัวข้ออื่น
      // ข้อยกเว้นนี้ต้องมีเพดาน ไม่งั้นพอเจอบล็อกที่มีกล่องลงนามติดกันยาว ๆ
      // จะไม่ตัดหน้าเลยสักครั้ง (ใบ 35 เคยได้ 27 บล็อกกองอยู่หน้าเดียว สูง 35 ซม.)
      const stay = block.boxes >= 4 && used + held + gap + high <= boxLimit
      const room = stay ? boxLimit : limit

      // ไม่บังคับตัดตามเลขหน้าของ Word ตรงนี้ — ลองแล้วจุดตัดแย่ลง เพราะรอบวัด
      // ยึดตารางยาวไว้เป็นก้อนเดียว เลขหน้าจึงกระโดด
      // ผังนี้ถูกใช้เฉพาะใบที่ตัดตาม Word แล้วล้นอยู่แล้ว (ดู needsPlan ข้างล่าง)
      if (block.wp) lastWp = block.wp
      if (!stay && used > 0 && (seal || used + held + gap + high > room)) {
        fill[page] = used
        page += 1
        used = high
        held = 0
      } else {
        // ย่อหน้าว่างที่ค้างอยู่ "ต้นหน้า" ถูกตัวสร้างไฟล์ตัดทิ้ง จึงไม่ต้องนับ
        // ถ้านับ หน้าที่นำหน้าด้วยบรรทัดว่างยาว ๆ จะถูกคิดว่าเต็มทั้งที่ยังโล่ง
        used += (used > 0 ? held : 0) + gap + high
        held = 0
      }
      seal = false
      assign.push(page)

      // กล่องลงนามท้ายหนังสือปิดหน้าเสมอ — เนื้อหาของหัวข้อถัดไปห้ามตามมาบนหน้าเดียวกัน
      // เพราะกล่องเป็นของลอยที่วางทับ ไม่ได้ดันเนื้อหาลง จะไปซ้อนกันมั่ว
      if (block.boxes >= 4) seal = true

      // ตารางที่สูงเกินหน้า ต้องตัดกลางตารางแบบที่ Word ทำ
      if (block.table && block.rows.length > 1 && used > limit) {
        const before = used - high
        let room = limit - before
        let base = 0                    // ขอบบนของก้อนปัจจุบัน วัดจากหัวตาราง
        const marks = []
        for (let r = 0; r < block.rows.length; r++) {
          const low = block.rows[r].bottom - block.top
          if (low - base > room && r > 0) {
            marks.push(r)
            base = block.rows[r].top - block.top
            room = limit
          }
        }
        if (marks.length) {
          splits[index] = marks
          page += marks.length
          used = high - base
        }
      }
    })

    fill[page] = used

    // ---- เก็บกวาดหัวข้อที่ค้างท้ายหน้า ----
    // หัวข้อสั้น ๆ ที่ตกอยู่ท้ายหน้าโดยเนื้อหาไปอยู่หน้าถัดไป อ่านแล้วสะดุด
    // ถ้าหน้าถัดไปยังมีที่พอ ให้ยกหัวข้อนั้นตามลงไปด้วย
    const STUB_MAX = 4.0     // ความสูงรวมของหัวข้อที่ยอมยกตาม (ซม.)
    const STUB_COUNT = 3     // ยกได้ไม่เกินกี่บล็อก
    for (let at = 1; at < blocks.length; at++) {
      if (assign[at] === assign[at - 1] || blocks[at].blank) continue
      // กล่องลงนามควรอยู่กับหนังสือของมัน ไม่ใช่ลากหนังสือตามลงมา
      if (blocks[at].boxes >= 4) continue
      const target = assign[at]

      // ไล่ย้อนข้ามย่อหน้าว่างท้ายหน้าก่อน แล้วเก็บบล็อกที่มีเนื้อหา
      let k = at - 1
      while (k >= 0 && blocks[k].blank && assign[k] === target - 1) k--
      const stub = []
      let sum = 0
      while (k >= 0 && assign[k] === target - 1 && !blocks[k].blank
             && stub.length < STUB_COUNT && sum + own[k] <= STUB_MAX
             && blocks[k].boxes < 4) {
        stub.unshift(k)
        sum += own[k]
        k--
      }
      // ต้องเหลือเนื้อหาบนหน้าเดิม และหน้าใหม่ต้องรับไหว
      const rest = stub.length && blocks.slice(0, stub[0])
        .some((b, n) => assign[n] === target - 1 && !b.blank)
      if (!stub.length || !rest || fill[target] + sum > limit) continue
      for (const n of stub) assign[n] = target
      for (let n = stub[stub.length - 1] + 1; n < at; n++) assign[n] = target
      fill[target - 1] -= sum
      fill[target] += sum
    }

    plans[i] = { assign, splits }
    const cut = Object.keys(splits).length
    console.log(`${String(i).padStart(2)} บล็อก ${String(blocks.length).padStart(4)}  -> ${String(page).padStart(3)} หน้า` +
                (cut ? `  ตัดตาราง ${cut} ก้อน` : ''))
  } catch (e) {
    console.log(`${String(i).padStart(2)} พัง: ${e.message.slice(0, 70)}`)
  }
  await p.close()
}

await b.close()
fs.writeFileSync(OUT, JSON.stringify(plans))
console.log(`\nเขียนผังหน้าแล้ว ${Object.keys(plans).length} ใบ -> ${OUT}`)
console.log('ขั้นต่อไป: python run_gen.py')
