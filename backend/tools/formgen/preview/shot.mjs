import { chromium } from 'playwright'
const idx = process.argv[2] ?? '0'
const out = process.argv[3] ?? '/tmp/form.png'
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1100, height: 1600 }, deviceScaleFactor: 1.5 })
const errs = []
p.on('console', m => { if (m.type() === 'error') errs.push(m.text()) })
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message))
await p.goto(`http://localhost:5173/aimentor/preview.html?form=${idx}&raw=1&docx=1`, { waitUntil: 'networkidle' })
await p.waitForTimeout(2500)
const pages = await p.locator('.paper-page').count()
const title = await p.evaluate(() => document.querySelector('.paper-page')?.textContent?.slice(0,60) ?? 'ว่าง')
console.log('paper-page:', pages, '| ขึ้นต้น:', JSON.stringify(title))
if (errs.length) console.log('errors:', errs.slice(0,5))
await p.screenshot({ path: out, fullPage: false })
await b.close()
