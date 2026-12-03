// เทียบว่าเนื้อหาแต่ละหน้าเริ่มสูงต่ำตรงกับต้นฉบับไหม
// หน้าที่เว้นช่องว่างด้านบนเกินไป ผู้ใช้เลื่อนแล้วเห็นกระดาษเปล่าครึ่งหน้า
//
// ต้องมี C:/tmp/wordink.json ก่อน (สร้างด้วย preview/inkextent.mjs)
import { chromium } from 'playwright'
import fs from 'fs'

const PORT = process.env.PORT || 5173
// ชี้ไปเว็บจริงได้ด้วย SITE=https://research.uru.ac.th
const SITE = process.env.SITE || `http://localhost:${process.env.PORT || 5173}`
const TOL = Number(process.env.TOL || 1.5)
const word = JSON.parse(fs.readFileSync('C:/tmp/wordink.json', 'utf8'))

const b = await chromium.launch()
const rows = []

for (let i = 0; i < 37; i++) {
  const p = await b.newPage({ viewport: { width: 1200, height: 1500 } })
  try {
    await p.goto(`${SITE}/aimentor/preview.html?form=${i}&raw=1`,
                 { waitUntil: 'networkidle', timeout: 30000 })
    await p.waitForTimeout(700)
    const web = await p.evaluate(() => {
      return [...document.querySelectorAll('.gen-page')].map(pg => {
        const wide = parseFloat(pg.style.getPropertyValue('--paper-w')) || 21
        const box = pg.getBoundingClientRect()
        const perCm = box.width / wide
        let top = 1e9
        const note = q => { if (q.height) top = Math.min(top, (q.top - box.top) / perCm) }
        const walker = document.createTreeWalker(pg, NodeFilter.SHOW_TEXT)
        let node
        while ((node = walker.nextNode())) {
          if (!node.nodeValue.trim()) continue
          const r = document.createRange()
          r.selectNodeContents(node)
          note(r.getBoundingClientRect())
        }
        for (const el of pg.querySelectorAll('table, img, input, textarea')) note(el.getBoundingClientRect())
        return { page: Number(pg.dataset.page || 0), top: top > 1e8 ? null : +top.toFixed(1) }
      })
    })
    const ref = word[String(i)] || []
    for (const w of web) {
      const r = ref.find(x => x.page === w.page)
      if (!r || r.top == null || w.top == null) continue
      rows.push({ i, page: w.page, web: w.top, word: r.top, d: +(w.top - r.top).toFixed(1) })
    }
  } catch (e) {
    console.log(`${String(i).padStart(2)} พัง: ${e.message.slice(0, 60)}`)
  }
  await p.close()
}
await b.close()

const bad = rows.filter(r => Math.abs(r.d) > TOL)
console.log(`เทียบได้ ${rows.length} หน้า | ต่างเกิน ${TOL}cm: ${bad.length} หน้า\n`)
for (const r of bad.sort((a, b) => Math.abs(b.d) - Math.abs(a.d)).slice(0, 25)) {
  const how = r.d > 0 ? 'เว้นเกิน' : 'ชิดบนเกิน'
  console.log(`  ใบ ${String(r.i).padStart(2)} หน้า ${String(r.page).padStart(2)}: ` +
              `เว็บเริ่ม ${r.web} / Word เริ่ม ${r.word}  ${how} ${Math.abs(r.d)}cm`)
}
