// อัปโหลดไฟล์ .docx หนึ่งไฟล์ขึ้นเว็บจริง แล้วถ่ายภาพหน้ากระดาษที่ระบบเรนเดอร์
//    node preview/produpload.mjs "<path ไฟล์ .docx>" [ชื่อภาพ]
import { chromium } from 'playwright'
import fs from 'fs'
import path from 'path'

const BASE = process.env.URU_BASE || 'https://research.uru.ac.th/aimentor'
const OUT = 'C:/tmp/prod'
const FILE = process.argv[2]
const TAG = process.argv[3] || 'doc'
fs.mkdirSync(OUT, { recursive: true })

if (!FILE || !fs.existsSync(FILE)) {
  console.log('ไม่เจอไฟล์:', FILE)
  process.exit(1)
}

const b = await chromium.launch()
const ctx = await b.newContext({ viewport: { width: 1500, height: 1050 },
                                 storageState: `${OUT}/session.json` })
const p = await ctx.newPage()
p.on('pageerror', e => console.log('  ERR', e.message.slice(0, 110)))

await p.goto(`${BASE}/chat`, { waitUntil: 'networkidle', timeout: 60000 })
await p.waitForTimeout(3000)

// ช่องอัปโหลดซ่อนอยู่หลังปุ่ม + ใส่ไฟล์เข้าไปตรง ๆ ได้เลย
const input = p.locator('input[type="file"]').first()
if (!(await input.count())) {
  console.log('ไม่เจอช่องอัปโหลดไฟล์')
  await b.close()
  process.exit(1)
}
await input.setInputFiles(FILE)
console.log('อัปโหลด', path.basename(FILE), 'แล้ว รอระบบอ่านไฟล์...')
await p.waitForTimeout(20000)
await p.screenshot({ path: `${OUT}/${TAG}-01-chat.png` })

// เปิดแผงเอกสารแล้วเข้าแท็บกรอกฟอร์ม
for (const label of ['เอกสาร', 'กรอกฟอร์ม']) {
  const btn = p.locator(`button:has-text("${label}")`).first()
  if (await btn.count()) {
    await btn.click()
    await p.waitForTimeout(2500)
  }
}
await p.waitForTimeout(2000)

const info = await p.evaluate(() => {
  const pages = [...document.querySelectorAll('.gen-page')]
  return {
    pages: pages.length,
    fills: document.querySelectorAll('.paper-fill').length,
    areas: document.querySelectorAll('.paper-area').length,
    imgs: [...document.querySelectorAll('.gen-page img')]
      .map(i => ({ src: i.getAttribute('src').split('/').pop(),
                   ok: i.complete && i.naturalWidth > 0 })),
    tall: pages.map(pg => {
      const wide = parseFloat(pg.style.getPropertyValue('--paper-w')) || 21
      const want = parseFloat(pg.style.getPropertyValue('--paper-h')) || 29.7
      const box = pg.getBoundingClientRect()
      return { got: +(box.height / (box.width / wide)).toFixed(1), want }
    }),
  }
})
console.log('หน้ากระดาษบนเว็บจริง:', JSON.stringify(info))

const pages = await p.$$('.gen-page')
for (let i = 0; i < Math.min(pages.length, 5); i++) {
  await pages[i].screenshot({ path: `${OUT}/${TAG}-p${i + 1}.png` })
}
console.log('ถ่ายภาพ', Math.min(pages.length, 5), 'หน้า ไว้ที่', OUT)
await b.close()
