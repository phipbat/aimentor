// ไล่เปิดแบบฟอร์มทุกใบบนเว็บจริง แล้วตรวจว่าหน้ากระดาษขึ้นถูกไหม
//
// ต้องล็อกอินเก็บ session ไว้ก่อนด้วย preview/prodcheck.mjs
//    node preview/prodforms.mjs
import { chromium } from 'playwright'
import fs from 'fs'

const BASE = process.env.URU_BASE || 'https://research.uru.ac.th/aimentor'
const OUT = 'C:/tmp/prod'
const STATE = `${OUT}/session.json`

const b = await chromium.launch()
const ctx = await b.newContext({ viewport: { width: 1500, height: 1000 }, storageState: STATE })
const p = await ctx.newPage()
p.on('pageerror', e => console.log('  ERR', e.message.slice(0, 110)))

await p.goto(`${BASE}/chat`, { waitUntil: 'networkidle', timeout: 60000 })
await p.waitForTimeout(3000)

// เปิดแผงเอกสารด้านขวา
const panel = p.locator('button:has-text("เอกสาร")').first()
if (await panel.count()) {
  await panel.click()
  await p.waitForTimeout(2500)
}
await p.screenshot({ path: `${OUT}/20-panel.png` })

// รายชื่อแบบฟอร์มที่ระบบมีให้เลือก — ลองหาจาก API ก่อน
const list = await p.evaluate(async () => {
  const tries = ['/aimentor/api/chat/forms', '/aimentor/api/forms',
                 '/aimentor/api/chat/documents', '/aimentor/api/documents']
  for (const url of tries) {
    try {
      const r = await fetch(url, { credentials: 'include' })
      if (!r.ok) continue
      const j = await r.json()
      return { url, kind: Array.isArray(j) ? 'array' : Object.keys(j).slice(0, 8), sample: JSON.stringify(j).slice(0, 400) }
    } catch (e) { /* ลองตัวถัดไป */ }
  }
  return null
})
console.log('API รายการเอกสาร:', list ? `${list.url} -> ${list.sample}` : 'ไม่เจอ')

const buttons = await p.$$eval('button', els => els
  .map(e => (e.textContent || '').replace(/\s+/g, ' ').trim())
  .filter(Boolean).slice(0, 45))
console.log('\nปุ่มหลังเปิดแผงเอกสาร:', JSON.stringify(buttons))

const info = await p.evaluate(() => ({
  pages: document.querySelectorAll('.gen-page').length,
  fills: document.querySelectorAll('.paper-fill').length,
  areas: document.querySelectorAll('.paper-area').length,
  ticks: document.querySelectorAll('.paper-tick').length,
  imgs: [...document.querySelectorAll('.gen-page img')]
    .map(i => ({ src: i.getAttribute('src').split('/').pop(), ok: i.complete && i.naturalWidth > 0 })),
  docx: document.querySelectorAll('.docx-wrapper, .docx').length,
}))
console.log('\nสถานะหน้ากระดาษ:', JSON.stringify(info))

await b.close()
