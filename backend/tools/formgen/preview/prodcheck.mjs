// เข้าเว็บจริงของ สวพ. ล็อกอินที่ /login แล้วสำรวจรายการแบบฟอร์มในห้องแชท
//
// รหัสผ่านรับทาง environment ไม่เก็บลงไฟล์
//    URU_USER="..." URU_PASS="..." node preview/prodcheck.mjs
import { chromium } from 'playwright'
import fs from 'fs'

const BASE = process.env.URU_BASE || 'https://research.uru.ac.th/aimentor'
const USER = process.env.URU_USER || ''
const PASS = process.env.URU_PASS || ''
const OUT = 'C:/tmp/prod'
fs.mkdirSync(OUT, { recursive: true })

const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1500, height: 1000 } })
p.on('pageerror', e => console.log('ERR', e.message.slice(0, 120)))

await p.goto(`${BASE}/login`, { waitUntil: 'networkidle', timeout: 60000 })
await p.waitForTimeout(2000)
await p.screenshot({ path: `${OUT}/10-login.png` })

const user = p.locator('input[autocomplete="username"], .auth-input').first()
const pass = p.locator('input[type="password"]').first()
if (!(await user.count()) || !(await pass.count())) {
  console.log('ไม่เจอฟอร์มล็อกอิน url =', p.url())
  await b.close()
  process.exit(1)
}
await user.fill(USER)
await pass.fill(PASS)
await p.locator('form.auth-form button[type="submit"], form.auth-form button').first().click()
await p.waitForTimeout(6000)
console.log('หลังล็อกอิน url =', p.url())
await p.screenshot({ path: `${OUT}/11-chat.png` })

if (!p.url().includes('/chat')) {
  const msg = await p.locator('.auth-error, [class*=error]').first()
    .textContent().catch(() => '')
  console.log('ยังไม่เข้าห้องแชท ข้อความที่ขึ้น:', (msg || '(ไม่มี)').trim().slice(0, 120))
  await b.close()
  process.exit(1)
}

// เปิดเมนูเอกสาร แล้วเก็บรายชื่อทั้งหมด
const docs = await p.evaluate(() => {
  const out = []
  document.querySelectorAll('button, li, a, [role="option"]').forEach(el => {
    const t = (el.textContent || '').replace(/\s+/g, ' ').trim()
    if (/สวพ|แบบฟอร์ม|รายงาน|หนังสือ|ใบสำคัญ/.test(t) && t.length < 140) out.push(t)
  })
  return [...new Set(out)]
})
console.log(`\nเอกสารที่เห็นทันที ${docs.length} รายการ`)
docs.slice(0, 60).forEach((d, i) => console.log(`  ${i + 1}. ${d}`))

// ปุ่มทั้งหมดในหน้า ไว้หาทางเข้าเมนูเอกสาร
const buttons = await p.$$eval('button', els => els
  .map(e => (e.textContent || '').replace(/\s+/g, ' ').trim())
  .filter(Boolean).slice(0, 40))
console.log('\nปุ่มในห้องแชท:', JSON.stringify(buttons))

await p.context().storageState({ path: `${OUT}/session.json` })
console.log('\nเก็บ session ไว้ที่', `${OUT}/session.json`)
await b.close()
