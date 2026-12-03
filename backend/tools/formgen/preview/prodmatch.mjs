// เทียบไฟล์ที่เว็บจริงเสิร์ฟ กับไฟล์ที่ build จากโค้ดในเครื่อง
//
// vite ตั้งชื่อไฟล์จากแฮชของเนื้อหา ถ้าชื่อตรงกันแปลว่าเนื้อในตรงกันแน่นอน
// ใช้ยืนยันว่าเซิร์ฟเวอร์รันโค้ดชุดเดียวกับที่ตรวจในเครื่องไปแล้ว
import fs from 'fs'
import path from 'path'
import crypto from 'crypto'

const BASE = process.env.URU_BASE || 'https://research.uru.ac.th/aimentor'
const DIST = process.env.DIST || 'dist/assets'

const local = fs.readdirSync(DIST).filter(f => f.endsWith('.js') || f.endsWith('.css'))
// เอาเฉพาะก้อนของหน้ากระดาษแบบฟอร์ม กับก้อนหลัก
const want = local.filter(f => /^(index|Sawapo|Award|FF|Full|Inventor|Private|Receipt|Research|Evidence|NoExtend)/.test(f))

let same = 0, diff = 0, missing = 0
const rows = []

for (const file of want.sort()) {
  const url = `${BASE}/assets/${file}`
  let ok = false, note = ''
  try {
    const res = await fetch(url)
    if (res.status === 200) {
      const body = Buffer.from(await res.arrayBuffer())
      const here = fs.readFileSync(path.join(DIST, file))
      const a = crypto.createHash('sha256').update(body).digest('hex')
      const c = crypto.createHash('sha256').update(here).digest('hex')
      ok = a === c
      note = ok ? '' : `ต่าง (เซิร์ฟเวอร์ ${body.length}b / เครื่อง ${here.length}b)`
      // เซิร์ฟเวอร์อาจส่ง index.html แทนเมื่อหาไฟล์ไม่เจอ
      if (body.slice(0, 20).toString().includes('<!doctype')) {
        ok = false
        note = 'เซิร์ฟเวอร์ส่งหน้า index.html กลับมา = ไม่มีไฟล์นี้'
      }
    } else {
      note = `HTTP ${res.status}`
    }
  } catch (e) {
    note = e.message.slice(0, 50)
  }
  if (ok) same++
  else if (note.includes('ไม่มีไฟล์') || note.startsWith('HTTP')) missing++
  else diff++
  rows.push({ file, ok, note })
}

for (const r of rows) {
  if (!r.ok) console.log(`  ต่าง  ${r.file}  ${r.note}`)
}
console.log(`\nไฟล์ที่เทียบ ${rows.length} ก้อน | ตรงกัน ${same} | ต่าง ${diff} | ไม่มีบนเซิร์ฟเวอร์ ${missing}`)
console.log(same === rows.length
  ? 'เซิร์ฟเวอร์รันโค้ดชุดเดียวกับที่ตรวจในเครื่องทุกไฟล์'
  : 'มีไฟล์ที่ไม่ตรง ต้อง deploy ใหม่')
