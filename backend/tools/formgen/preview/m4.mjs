import { chromium } from 'playwright'
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1400, height: 800 } })
await p.goto('http://localhost:5173/aimentor/preview.html?form=0&raw=1', { waitUntil: 'networkidle' })
await p.waitForTimeout(2500)
const r = await p.evaluate(() => {
  const probe = document.createElement('span')
  probe.style.cssText = "font-family:'TH SarabunPSK';font-size:16pt;white-space:pre;position:absolute;visibility:hidden"
  document.body.appendChild(probe)
  const measure = (txt) => { probe.textContent = txt; return probe.getBoundingClientRect().width }
  const px16pt = 16 * 96 / 72
  return {
    fontLoaded: document.fonts.check("16pt 'TH SarabunPSK'"),
    dot: +(measure('.'.repeat(100)) / 100 / px16pt).toFixed(4),
    underscore: +(measure('_'.repeat(100)) / 100 / px16pt).toFixed(4),
    space: +(measure(' '.repeat(100)) / 100 / px16pt).toFixed(4),
    ellipsis: +(measure('…'.repeat(100)) / 100 / px16pt).toFixed(4)
  }
})
console.log(r)
await b.close()
