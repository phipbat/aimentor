// เทียบหน้าต่อหน้าว่าเนื้อหาบนเว็บจบสูงต่ำตรงกับที่ Word จัดไว้ไหม
//
// ต้องมีไฟล์วัดฝั่ง Word ก่อน: node preview/inkextent.mjs   -> C:/tmp/wordink.json
// แล้วค่อย:                    node preview/comparepages.mjs
//
// อ่านหมายเลขหน้าของ Word จาก data-page ที่ generator ติดไว้ จึงเทียบได้ตรงหน้า
// แม้เว็บจะข้ามหน้าเปล่าไป
import { chromium } from 'playwright'
import fs from 'fs'

const PORT = process.env.PORT || 5173
// ชี้ไปเว็บจริงได้ด้วย SITE=https://research.uru.ac.th
const SITE = process.env.SITE || `http://localhost:${process.env.PORT || 5173}`
// ต่างกันเกินนี้ถือว่าผิดจริง ไม่ใช่เรื่องฟอนต์กับการปัดเศษ (เซนติเมตร)
const TOL = Number(process.env.TOL || 1.5)

const word = JSON.parse(fs.readFileSync('C:/tmp/wordink.json', 'utf8'))
const only = process.argv.slice(2).map(Number)
const list = only.length ? only : [...Array(37).keys()]

const b = await chromium.launch()
const rows = []

for (const i of list) {
  const p = await b.newPage({ viewport: { width: 1200, height: 1500 } })
  let web = []
  try {
    await p.goto(`${SITE}/aimentor/preview.html?form=${i}&raw=1`,
                 { waitUntil: 'networkidle', timeout: 30000 })
    await p.waitForTimeout(800)
    web = await p.evaluate(() => {
      return [...document.querySelectorAll('.gen-page')].map(pg => {
        const wide = parseFloat(pg.style.getPropertyValue('--paper-w')) || 21
        const tall = parseFloat(pg.style.getPropertyValue('--paper-h')) || 29.7
        const box = pg.getBoundingClientRect()
        const perCm = box.width / wide
        let top = 1e9, bottom = 0
        const note = (q) => {
          if (!q.height && !q.width) return
          top = Math.min(top, (q.top - box.top) / perCm)
          bottom = Math.max(bottom, (q.bottom - box.top) / perCm)
        }
        const walker = document.createTreeWalker(pg, NodeFilter.SHOW_TEXT)
        let node
        while ((node = walker.nextNode())) {
          if (!node.nodeValue.trim()) continue
          const r = document.createRange()
          r.selectNodeContents(node)
          note(r.getBoundingClientRect())
        }
        for (const el of pg.querySelectorAll('input, textarea, img, table')) note(el.getBoundingClientRect())
        return {
          page: Number(pg.dataset.page || 0),
          paper: +tall.toFixed(1),
          box: +(box.height / perCm).toFixed(1),
          top: top > 1e8 ? null : +top.toFixed(1),
          bottom: +bottom.toFixed(1),
        }
      })
    })
  } catch (e) {
    console.log(`${String(i).padStart(2)} พัง: ${e.message.slice(0, 70)}`)
  }
  await p.close()

  const ref = word[String(i)] || []
  for (const w of web) {
    const r = ref.find(x => x.page === w.page)
    if (!r || r.bottom == null || w.top == null) continue
    const dBottom = +(w.bottom - r.bottom).toFixed(1)
    const dTop = +(w.top - r.top).toFixed(1)
    rows.push({ i, page: w.page, paper: w.paper, box: w.box,
                web: w.bottom, word: r.bottom, d: dBottom, dTop })
  }
}
await b.close()

const bad = rows.filter(r => Math.abs(r.d) > TOL)
const over = rows.filter(r => r.box - r.paper > 0.15)

console.log(`เทียบได้ ${rows.length} หน้า`)
console.log(`\nเนื้อหาจบต่างจาก Word เกิน ${TOL}cm: ${bad.length} หน้า`)
for (const r of bad.sort((a, b) => Math.abs(b.d) - Math.abs(a.d)).slice(0, 30)) {
  console.log(`  ใบ ${String(r.i).padStart(2)} หน้า ${r.page}: ` +
              `เว็บจบ ${r.web} / Word จบ ${r.word} (ต่าง ${r.d > 0 ? '+' : ''}${r.d}cm)` +
              (Math.abs(r.dTop) > TOL ? `  บนต่าง ${r.dTop}` : ''))
}
console.log(`\nกล่องหน้าสูงเกินกระดาษ: ${over.length} หน้า`)
for (const r of over.sort((a, b) => (b.box - b.paper) - (a.box - a.paper)).slice(0, 20)) {
  console.log(`  ใบ ${String(r.i).padStart(2)} หน้า ${r.page}: กล่อง ${r.box} / กระดาษ ${r.paper}`)
}
