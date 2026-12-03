// ไล่เปิดหน้ากระดาษทุกใบ แล้วรายงานจุดที่น่าจะมีปัญหา
import { chromium } from 'playwright'
import fs from 'fs'

const OUT = 'C:/tmp/sweep'
fs.mkdirSync(OUT, { recursive: true })

const b = await chromium.launch()
const rows = []

for (let i = 0; i < 37; i++) {
  const p = await b.newPage({ viewport: { width: 1200, height: 1500 } })
  const errs = []
  p.on('pageerror', e => errs.push(e.message.slice(0, 90)))
  p.on('console', m => { if (m.type() === 'error' && !/createRoot/.test(m.text())) errs.push(m.text().slice(0, 90)) })

  let r = { i, title: '', pages: 0, fields: 0, cells: 0, ticks: 0, overflow: 0, empty: 0, err: '' }
  try {
    await p.goto(`http://localhost:5173/aimentor/preview.html?form=${i}&raw=1`, { waitUntil: 'networkidle', timeout: 25000 })
    await p.waitForTimeout(1800)
    r = { ...r, ...await p.evaluate(() => {
      const pages = [...document.querySelectorAll('.paper-page')]
      let overflow = 0, empty = 0
      for (const pg of pages) {
        const cs = getComputedStyle(pg)
        const right = pg.getBoundingClientRect().right - parseFloat(cs.paddingRight)
        // เนื้อหาล้นออกนอกขอบกระดาษ = จัดหน้าเพี้ยน
        for (const el of pg.querySelectorAll('p, table')) {
          if (el.getBoundingClientRect().right > right + 4) { overflow++; break }
        }
        if (!(pg.textContent || '').trim()) empty++
      }
      return {
        pages: pages.length,
        fields: document.querySelectorAll('.paper-fill').length,
        cells: document.querySelectorAll('.gen-cell input').length,
        ticks: document.querySelectorAll('.paper-tick input').length,
        overflow, empty
      }
    }) }
    r.title = await p.title()
    await p.screenshot({ path: `${OUT}/f${String(i).padStart(2, '0')}.png` })
  } catch (e) {
    r.err = String(e.message).slice(0, 70)
  }
  if (errs.length) r.err = (r.err + ' | ' + errs[0]).trim()
  rows.push(r)
  await p.close()
}
await b.close()

console.table(rows.map(r => ({ i: r.i, pages: r.pages, fields: r.fields, cells: r.cells, ticks: r.ticks, ล้นขอบ: r.overflow, หน้าว่าง: r.empty, err: r.err })))
const bad = rows.filter(r => r.err || r.pages === 0 || r.fields === 0 || r.overflow > 0 || r.empty > 0)
console.log('\nใบที่ต้องดู:', bad.length ? bad.map(r => r.i).join(', ') : 'ไม่มี')
