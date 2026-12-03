import { chromium } from 'playwright'
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1200, height: 1200 }, deviceScaleFactor: 2 })
await p.goto('http://localhost:5173/aimentor/preview.html?form=0&raw=1', { waitUntil: 'networkidle' })
await p.waitForTimeout(2500)
await p.screenshot({ path: '/tmp/crop.png', clip: { x: 250, y: 150, width: 760, height: 700 } })
await b.close()
