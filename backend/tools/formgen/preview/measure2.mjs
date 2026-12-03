import { chromium } from 'playwright'
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1200, height: 1200 } })
await p.goto('http://localhost:5173/aimentor/preview.html?form=0&raw=1', { waitUntil: 'networkidle' })
await p.waitForTimeout(2500)
const rows = await p.evaluate(() => {
  const page = document.querySelector('.paper-page')
  const base = page.getBoundingClientRect().left + parseFloat(getComputedStyle(page).paddingLeft)
  const out = []
  for (const el of page.querySelectorAll('p')) {
    const t = (el.textContent || '').trim()
    if (!/ทุนวิจัยสำหรับ|ทุนวิจัยมุ่งเป้า|ทุนวิจัยด้าน|ทุนวิจัยสถาบัน/.test(t)) continue
    const cs = getComputedStyle(el)
    const box = el.querySelector('input')
    out.push({
      t: t.slice(0, 16),
      boxX_cm: box ? +((box.getBoundingClientRect().left - base) / 96 * 2.54).toFixed(2) : null,
      pad: cs.paddingLeft, ind: cs.textIndent, ws: cs.whiteSpace
    })
  }
  return out
})
console.table(rows)
await b.close()
