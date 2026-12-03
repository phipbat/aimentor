import { chromium } from 'playwright'
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1300, height: 1800 } })
p.on('pageerror', e => console.log('ERR', e.message))
await p.goto('http://localhost:7789/?p=' + (process.argv[3] ?? '1'), { waitUntil: 'load' })
await p.waitForFunction(() => document.title === 'done', null, { timeout: 30000 })
await p.locator('#c').screenshot({ path: process.argv[2] ?? '/tmp/orig05.png' })
await b.close()
