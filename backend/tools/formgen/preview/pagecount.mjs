// เทียบจำนวนหน้าของหน้ากระดาษเว็บกับจำนวนหน้าจริงใน PDF ที่ Word ส่งออก
// ต้องมี C:/tmp/wordink.json ก่อน (สร้างด้วย preview/inkextent.mjs)
import { chromium } from 'playwright'
import fs from 'fs'

const PORT = process.env.PORT || 5173
// ชี้ไปเว็บจริงได้ด้วย SITE=https://research.uru.ac.th
const SITE = process.env.SITE || `http://localhost:${process.env.PORT || 5173}`
const word = JSON.parse(fs.readFileSync('C:/tmp/wordink.json', 'utf8'))

const b = await chromium.launch()
let same = 0
const rows = []
for (let i = 0; i < 37; i++) {
  const p = await b.newPage({ viewport: { width: 1200, height: 1500 } })
  let web = 0, blank = 0
  try {
    await p.goto(`${SITE}/aimentor/preview.html?form=${i}&raw=1`,
                 { waitUntil: 'networkidle', timeout: 30000 })
    await p.waitForTimeout(700)
    const r = await p.evaluate(() => {
      const pages = [...document.querySelectorAll('.gen-page')]
      // หน้าที่แทบไม่มีอะไร (ต่ำกว่า 2cm) นับแยก จะได้รู้ว่าเกิดหน้าโล่งขึ้นไหม
      return {
        n: pages.length,
        thin: pages.filter(pg => {
          const wide = parseFloat(pg.style.getPropertyValue('--paper-w')) || 21
          const box = pg.getBoundingClientRect()
          const perCm = box.width / wide
          let low = 0
          for (const el of pg.querySelectorAll('p, table, img, input, textarea')) {
            const q = el.getBoundingClientRect()
            if (q.height && (el.textContent || '').trim()) low = Math.max(low, (q.bottom - box.top) / perCm)
          }
          return low < 2
        }).length,
      }
    })
    web = r.n; blank = r.thin
  } catch (e) { web = -1 }
  await p.close()

  // Word: นับเฉพาะหน้าที่มีเนื้อหาจริง
  // หน้าที่มีแต่เศษเส้นบาง ๆ (สูงไม่ถึง 1 ซม.) ฝั่งเว็บตัดทิ้งอยู่แล้ว ไม่ใช่ความต่าง
  const pages = word[String(i)] || []
  const wordN = pages.filter(x => x.bottom != null && x.top != null
                                  && x.bottom - x.top >= 1).length
  const ok = web === wordN
  if (ok) same++
  rows.push({ i, web, wordN, blank, ok })
}
await b.close()

for (const r of rows) {
  if (r.ok && !r.blank) continue
  console.log(`ใบ ${String(r.i).padStart(2)}  เว็บ ${String(r.web).padStart(3)} หน้า / ` +
              `Word ${String(r.wordN).padStart(3)} หน้า` +
              (r.ok ? '' : `   ต่าง ${r.web - r.wordN}`) +
              (r.blank ? `   หน้าแทบว่าง ${r.blank}` : ''))
}
console.log(`\nจำนวนหน้าตรงกัน ${same}/37 ใบ`)
