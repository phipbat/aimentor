import { chromium } from 'playwright'
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1200, height: 1200 } })
await p.goto('http://localhost:5173/aimentor/preview.html?form=0&raw=1', { waitUntil: 'networkidle' })
await p.waitForTimeout(2500)
const rows = await p.evaluate(() => {
  const out = []
  const ps = [...document.querySelectorAll('.paper-page p')]
  for (const el of ps) {
    const t = (el.textContent || '').trim()
    if (!/ทุนวิจัยสำหรับ|ทุนวิจัยมุ่งเป้า|ทุนวิจัยด้าน|ทุนวิจัยสถาบัน|โครงการใหม่|โครงการเดิม/.test(t)) continue
    const cs = getComputedStyle(el)
    const first = el.firstElementChild || el.firstChild
    const r = first && first.getBoundingClientRect ? first.getBoundingClientRect() : el.getBoundingClientRect()
    out.push({ t: t.slice(0, 22), x: Math.round(r.left), pad: cs.paddingLeft, ind: cs.textIndent })
  }
  return out
})
console.table(rows)
await b.close()
