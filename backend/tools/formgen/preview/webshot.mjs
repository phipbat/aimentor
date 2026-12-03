// ถ่ายภาพหน้ากระดาษเว็บทีละหน้า ไว้เทียบกับ PDF ที่ Word ส่งออก
// ใช้: node preview/webshot.mjs <เลขใบ> <หน้าที่ นับจาก 1> <ไฟล์ปลายทาง>
import { chromium } from 'playwright'

const PORT = process.env.PORT || 5173
// ชี้ไปเว็บจริงได้ด้วย SITE=https://research.uru.ac.th
const SITE = process.env.SITE || `http://localhost:${process.env.PORT || 5173}`
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1100, height: 1600 } })
await p.goto(`${SITE}/aimentor/preview.html?form=${process.argv[2]}&raw=1`,
             { waitUntil: 'networkidle', timeout: 30000 })
await p.waitForTimeout(1000)
const pages = await p.$$('.gen-page')
const n = Number(process.argv[3] || 1) - 1
if (!pages[n]) {
  console.log(`ไม่มีหน้าที่ ${n + 1} (มีทั้งหมด ${pages.length} หน้า)`)
} else {
  await pages[n].screenshot({ path: process.argv[4] })
  console.log('ok', process.argv[4])
}
await b.close()
