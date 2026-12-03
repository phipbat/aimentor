// ดึงข้อความที่หน้าเว็บแสดงจริงของทุกใบ ออกมาเป็น JSON เพื่อเอาไปเทียบกับ .docx
import { chromium } from 'playwright'
import fs from 'fs'

const PORT = process.env.PORT || 5173
// ชี้ไปเว็บจริงได้ด้วย SITE=https://research.uru.ac.th
const SITE = process.env.SITE || `http://localhost:${process.env.PORT || 5173}`
const b = await chromium.launch()
const out = {}
for (let i = 0; i < 37; i++) {
  const p = await b.newPage({ viewport: { width: 1100, height: 900 } })
  try {
    await p.goto(`${SITE}/aimentor/preview.html?form=${i}&raw=1`, { waitUntil: 'networkidle', timeout: 25000 })
    await p.waitForTimeout(1400)
    out[i] = await p.evaluate(() => {
      // เอาข้อความทั้งหน้าตามลำดับใน DOM ห้ามเลือกเฉพาะแท็ก p/td/th
      // ย่อหน้าที่มีกล่องข้อความถูกสร้างเป็น <div> (เพราะ <p> ซ้อน <p> ไม่ได้)
      // ถ้าเลือกตามชื่อแท็ก ข้อความพวกนั้นจะหายไปทั้งที่หน้าเว็บแสดงอยู่จริง
      const parts = []
      document.querySelectorAll('.paper-page').forEach(pg => parts.push(pg.textContent || ''))
      return parts.join('\n')
    })
  } catch (e) { out[i] = '' }
  await p.close()
}
await b.close()
fs.writeFileSync('C:/tmp/webtext.json', JSON.stringify(out))
console.log('เขียน webtext.json แล้ว', Object.keys(out).length, 'ใบ')
