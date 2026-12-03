// หาว่าบล็อกไหนในหน้าทำให้หน้าสูงเกินกระดาษ
// ใช้: node preview/tallblocks.mjs 20        (ทุกหน้าของใบ 20)
//      node preview/tallblocks.mjs 20 1      (เฉพาะหน้าที่ 1 นับจาก 1)
import { chromium } from 'playwright'

const PORT = process.env.PORT || 5173
// ชี้ไปเว็บจริงได้ด้วย SITE=https://research.uru.ac.th
const SITE = process.env.SITE || `http://localhost:${process.env.PORT || 5173}`
const form = process.argv[2]
const only = process.argv[3] ? Number(process.argv[3]) : null

const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1200, height: 1500 } })
await p.goto(`${SITE}/aimentor/preview.html?form=${form}&raw=1`,
             { waitUntil: 'networkidle', timeout: 30000 })
await p.waitForTimeout(900)

const out = await p.evaluate(only => {
  const res = []
  const pages = [...document.querySelectorAll('.gen-page')]
  pages.forEach((pg, n) => {
    if (only && n + 1 !== only) return
    const wide = parseFloat(pg.style.getPropertyValue('--paper-w')) || 21
    const tall = parseFloat(pg.style.getPropertyValue('--paper-h')) || 29.7
    const box = pg.getBoundingClientRect()
    const perCm = box.width / wide
    const blocks = [...pg.children].map((el, k) => {
      const r = el.getBoundingClientRect()
      // ลูกที่ยื่นต่ำสุด บอกว่ากล่องลอยยื่นเลยบล็อกไปแค่ไหน
      let deep = r.bottom
      for (const kid of el.querySelectorAll('*')) {
        const q = kid.getBoundingClientRect()
        if (q.height) deep = Math.max(deep, q.bottom)
      }
      return {
        k,
        tag: el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).split(' ').slice(-1) : ''),
        top: +((r.top - box.top) / perCm).toFixed(1),
        h: +(r.height / perCm).toFixed(2),
        mt: +(parseFloat(getComputedStyle(el).marginTop) / perCm).toFixed(2),
        mb: +(parseFloat(getComputedStyle(el).marginBottom) / perCm).toFixed(2),
        deep: +((deep - box.top) / perCm).toFixed(1),
        text: (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40),
      }
    })
    res.push({ page: n + 1, wordPage: pg.dataset.page, paper: tall,
               box: +(box.height / perCm).toFixed(1), blocks })
  })
  return res
}, only)

for (const pg of out) {
  const over = pg.box - pg.paper
  console.log(`หน้า ${pg.page} (Word ${pg.wordPage}) กล่อง ${pg.box} / กระดาษ ${pg.paper}` +
              (over > 0.15 ? `  เกิน ${over.toFixed(1)}cm` : ''))
  for (const bl of pg.blocks) {
    const flag = bl.deep > pg.paper + 0.15 ? '  <-- ยื่นเลยกระดาษ' : ''
    if (process.env.ALL !== '1' && bl.h < 0.9 && !flag) continue
    console.log(`   #${String(bl.k).padStart(3)} ${bl.tag.padEnd(18)} ` +
                `บน ${String(bl.top).padStart(5)} สูง ${String(bl.h).padStart(5)} มบ ${String(bl.mt).padStart(4)} มล ${String(bl.mb).padStart(4)} ` +
                `ล่างสุด ${String(bl.deep).padStart(5)}  ${bl.text}${flag}`)
  }
}
await b.close()
