// หาว่าอะไรทำให้หน้าสูงเกินกระดาษ — ไล่ดูบล็อกลูกของหน้าเรียงตามความสูง
// ใช้: node preview/tallest.mjs 35 2
import { chromium } from 'playwright'

const PORT = process.env.PORT || 5173
// ชี้ไปเว็บจริงได้ด้วย SITE=https://research.uru.ac.th
const SITE = process.env.SITE || `http://localhost:${process.env.PORT || 5173}`
const [f, pageNo] = process.argv.slice(2)

const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1100, height: 1500 } })
await p.goto(`${SITE}/aimentor/preview.html?form=${f}&raw=1`,
             { waitUntil: 'networkidle', timeout: 25000 })
await p.waitForTimeout(800)

const out = await p.evaluate(n => {
  const pg = document.querySelectorAll('.gen-page')[n]
  const box = pg.getBoundingClientRect()
  const perCm = box.width / (parseFloat(pg.style.getPropertyValue('--paper-w')) || 21)
  const want = parseFloat(pg.style.getPropertyValue('--paper-h')) || 29.7
  const kids = [...pg.children].map(el => {
    const r = el.getBoundingClientRect()
    return {
      tag: el.tagName.toLowerCase() + '.' + (el.className || '').split(' ').join('.'),
      top: +((r.top - box.top) / perCm).toFixed(2),
      h: +(r.height / perCm).toFixed(2),
      rows: el.tagName === 'TABLE' ? el.querySelectorAll('tr').length : 0,
      text: (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 46),
    }
  })
  return { total: +(box.height / perCm).toFixed(2), want, kids }
}, Number(pageNo || 1) - 1)
await b.close()

console.log(`ใบ ${f} หน้า ${pageNo}: สูง ${out.total}cm / กระดาษ ${out.want}cm`)
for (const k of [...out.kids].sort((a, c) => c.h - a.h).slice(0, 12)) {
  console.log(`  ${String(k.h).padStart(6)}cm  บน ${String(k.top).padStart(6)}  ` +
              `${k.tag.slice(0, 26).padEnd(26)} ${k.rows ? 'แถว ' + k.rows + '  ' : ''}${k.text}`)
}
