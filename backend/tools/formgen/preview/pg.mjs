import { chromium } from 'playwright'
const PORT = process.env.PORT || 5173
// ชี้ไปเว็บจริงได้ด้วย SITE=https://research.uru.ac.th
const SITE = process.env.SITE || `http://localhost:${process.env.PORT || 5173}`
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1100, height: 1500 }, deviceScaleFactor: 2 })
await p.goto(`${SITE}/aimentor/preview.html?form=${process.argv[2]}&raw=1`, { waitUntil: 'networkidle' })
await p.waitForTimeout(2000)
const pages = p.locator('.paper-page')
await pages.nth(Number(process.argv[3] || 0)).screenshot({ path: process.argv[4] })
await b.close()
