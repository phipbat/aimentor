import { chromium } from 'playwright'
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1400, height: 1200 } })
await p.goto('http://localhost:5173/aimentor/preview.html?form=0&raw=1', { waitUntil: 'networkidle' })
await p.waitForTimeout(2500)
const r = await p.evaluate(() => {
  const page = document.querySelector('.paper-page')
  const cs = getComputedStyle(page)
  const left = page.getBoundingClientRect().left + parseFloat(cs.paddingLeft)
  const right = page.getBoundingClientRect().right - parseFloat(cs.paddingRight)
  const out = []
  for (const el of page.querySelectorAll('p')) {
    const t = (el.textContent || '').trim()
    if (!/^\(ภาษาไทย\)|^\(ภาษาอังกฤษ\)/.test(t)) continue
    const i = el.querySelector('input')
    if (!i) continue
    const rc = i.getBoundingClientRect()
    out.push({
      t: t.slice(0, 14),
      start_cm: +((rc.left - left) / 96 * 2.54).toFixed(2),
      end_cm: +((rc.right - left) / 96 * 2.54).toFixed(2),
      w_cm: +(rc.width / 96 * 2.54).toFixed(2),
      margin_cm: +((right - rc.right) / 96 * 2.54).toFixed(2)
    })
  }
  return out
})
console.table(r)
await b.close()
