import { chromium } from 'playwright'
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1400, height: 1400 }, deviceScaleFactor: 2 })
await p.goto('http://localhost:5173/aimentor/preview.html?form=10&raw=1', { waitUntil: 'networkidle' })
await p.waitForTimeout(2500)
await p.addStyleTag({ content: '.gen-p:has(.paper-fill){text-align:left !important}' })
await p.waitForTimeout(400)
const lines = await p.evaluate(() => {
  const out = []
  for (const el of document.querySelectorAll('.paper-page p')) {
    if (el.querySelectorAll('input').length < 2) continue
    const cs = getComputedStyle(el)
    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2
    out.push(Math.round(el.getBoundingClientRect().height / lh))
  }
  return out
})
console.log('บรรทัดหลังปิด justify:', lines.join(', '))
await p.screenshot({ path: '/tmp/nojustify.png', clip: { x: 250, y: 330, width: 800, height: 560 } })
await b.close()
