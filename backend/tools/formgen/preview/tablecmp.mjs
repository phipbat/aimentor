// เทียบตารางบนหน้าเว็บกับที่นับได้จากไฟล์ .docx ว่าแถว/คอลัมน์ครบไหม
// ต้องมี C:/tmp/wordtables.json ก่อน (สร้างด้วย scratchpad/counttables.py)
import { chromium } from 'playwright'
import fs from 'fs'

const PORT = process.env.PORT || 5173
// ชี้ไปเว็บจริงได้ด้วย SITE=https://research.uru.ac.th
const SITE = process.env.SITE || `http://localhost:${process.env.PORT || 5173}`
const want = JSON.parse(fs.readFileSync('C:/tmp/wordtables.json', 'utf8'))

const b = await chromium.launch()
let bad = 0

for (let i = 0; i < 37; i++) {
  const p = await b.newPage({ viewport: { width: 1200, height: 1500 } })
  let web = null
  try {
    await p.goto(`${SITE}/aimentor/preview.html?form=${i}&raw=1`,
                 { waitUntil: 'networkidle', timeout: 30000 })
    await p.waitForTimeout(700)
    web = await p.evaluate(() => {
      // ตารางที่ถูกตัดข้ามหน้าจะถูกสร้างซ้ำหลายก้อน ต้องรวมแถวของทุกก้อน
      // แต่หัวตารางถูกทำซ้ำด้วย จึงนับ "แถวทั้งหมด" ไว้เทียบแบบหลวม ๆ
      const tables = [...document.querySelectorAll('table.gen-table')]
      return tables.map(t => ({
        rows: t.querySelectorAll(':scope > tbody > tr').length,
        cols: Math.max(...[...t.querySelectorAll(':scope > tbody > tr')].map(tr =>
          [...tr.children].reduce((n, c) => n + (c.colSpan || 1), 0))),
        cells: t.querySelectorAll(':scope > tbody > tr > *').length,
      }))
    })
  } catch (e) {
    console.log(`${String(i).padStart(2)} พัง: ${e.message.slice(0, 60)}`)
  }
  await p.close()
  if (!web) continue

  const ref = want[String(i)] || []
  const webRows = web.reduce((n, t) => n + t.rows, 0)
  const wordRows = ref.reduce((n, t) => n + t.rows, 0)
  const webCols = web.map(t => t.cols).join(',')
  const wordCols = ref.map(t => t.cols).join(',')

  // ตารางที่ถูกตัดข้ามหน้าทำให้จำนวนก้อนไม่เท่ากัน แต่จำนวนแถวรวมต้องไม่ขาด
  const short = wordRows - webRows
  if (web.length < ref.length || short > 0) {
    bad++
    console.log(`ใบ ${String(i).padStart(2)}  ตาราง เว็บ ${web.length} / Word ${ref.length}` +
                `   แถวรวม เว็บ ${webRows} / Word ${wordRows}` +
                (short > 0 ? `  ขาด ${short} แถว` : ''))
    console.log(`      คอลัมน์ เว็บ [${webCols}] / Word [${wordCols}]`)
  }
}
await b.close()
console.log(bad ? `\nใบที่ตารางไม่ครบ ${bad} ใบ` : '\nตารางครบทุกใบ')
