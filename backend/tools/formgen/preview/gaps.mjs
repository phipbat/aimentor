// หาหน้าที่มีช่องโหว่ — เนื้อหาเริ่มช้าไป (ว่างหัวหน้า) หรือจบเร็วไป (ว่างท้ายหน้า)
//
// ใช้ดูว่าการจัดหน้าตามที่ Word ตัดไว้ ทำให้หน้าไหนโล่งผิดปกติบ้าง
// ใช้: node preview/gaps.mjs            (ทุกใบ)
//      node preview/gaps.mjs 5          (เฉพาะใบ 5 โชว์ทุกหน้า)
import { chromium } from 'playwright'

const PORT = process.env.PORT || 5173
// ชี้ไปเว็บจริงได้ด้วย SITE=https://research.uru.ac.th
const SITE = process.env.SITE || `http://localhost:${process.env.PORT || 5173}`
// ช่องว่างเกินเท่านี้ถือว่าผิดสังเกต (เซนติเมตร)
const HOLE = 4.0

const only = process.argv.slice(2).map(Number)
const forms = only.length ? only : [...Array(37).keys()]

const b = await chromium.launch()
let flagged = 0, total = 0

for (const i of forms) {
  const p = await b.newPage({ viewport: { width: 1200, height: 1500 } })
  try {
    await p.goto(`${SITE}/aimentor/preview.html?form=${i}&raw=1`,
                 { waitUntil: 'networkidle', timeout: 25000 })
    await p.waitForTimeout(800)
    const rows = await p.evaluate(() => {
      return [...document.querySelectorAll('.gen-page')].map((pg, n) => {
        const box = pg.getBoundingClientRect()
        const wide = parseFloat(pg.style.getPropertyValue('--paper-w')) || 21
        const tall = parseFloat(pg.style.getPropertyValue('--paper-h')) || 29.7
        const top = parseFloat(pg.style.getPropertyValue('--paper-mt')) || 0
        const bottom = parseFloat(pg.style.getPropertyValue('--paper-mb')) || 0
        const perCm = box.width / wide

        let first = Infinity, last = 0
        const walker = document.createTreeWalker(pg, NodeFilter.SHOW_TEXT)
        let node
        while ((node = walker.nextNode())) {
          if (!node.nodeValue.trim()) continue
          const r = document.createRange()
          r.selectNodeContents(node)
          const q = r.getBoundingClientRect()
          if (!q.height) continue
          first = Math.min(first, (q.top - box.top) / perCm)
          last = Math.max(last, (q.bottom - box.top) / perCm)
        }
        for (const el of pg.querySelectorAll('input, img, table, .gen-textbox')) {
          const q = el.getBoundingClientRect()
          if (!q.height) continue
          first = Math.min(first, (q.top - box.top) / perCm)
          last = Math.max(last, (q.bottom - box.top) / perCm)
        }
        if (!isFinite(first)) return null
        return {
          n: n + 1,
          head: +(first - top).toFixed(1),          // ว่างหัวหน้า
          foot: +(tall - bottom - last).toFixed(1), // ว่างท้ายหน้า
          tall: +tall.toFixed(1),
        }
      }).filter(Boolean)
    })

    total += rows.length
    // หน้าสุดท้ายของเอกสารจบไม่เต็มหน้าเป็นเรื่องปกติ ไม่นับว่าโล่งผิดสังเกต
    const body = rows.slice(0, -1)
    const bad = body.filter(r => r.head > HOLE || r.foot > HOLE)
    if (bad.length || only.length) {
      flagged += bad.length
      console.log(`=== ใบ ${i}  (${rows.length} หน้า)`)
      for (const r of (only.length ? rows : bad)) {
        const mark = (r.head > HOLE || r.foot > HOLE) ? '!' : ' '
        console.log(`   ${mark} หน้า ${String(r.n).padStart(2)}  ว่างหัวหน้า ${String(r.head).padStart(5)}  ว่างท้ายหน้า ${String(r.foot).padStart(5)} cm`)
      }
    }
  } catch (e) {
    console.log(`${String(i).padStart(2)} พัง: ${e.message.slice(0, 70)}`)
  }
  await p.close()
}
await b.close()
console.log(flagged ? `\nหน้าที่โล่งผิดสังเกต ${flagged}/${total} หน้า` : `\nไม่มีหน้าไหนโล่งผิดสังเกต (${total} หน้า)`)
