// ตรวจว่าเมนูแบบฟอร์มเหลือเฉพาะใบที่กรอกได้จริง ไม่มีคู่มือปน
import { chromium } from 'playwright'
const PORT = process.env.PORT || 5173
const b = await chromium.launch()
const p = await b.newPage()
const raw = await (await p.goto(`http://localhost:${PORT}/api/forms`)).json()
const all = raw.data || []
const isFillable = f => (f.file_type || '').toLowerCase() === 'docx' && !/^\s*คู่มือ/.test(f.title || '')
const keep = all.filter(isFillable)
const drop = all.filter(f => !isFillable(f))
console.log(`ทั้งหมด ${all.length} -> เหลือ ${keep.length} ตัดออก ${drop.length}`)
for (const f of drop) console.log(`  ตัด  ${f.file_type.padEnd(5)} ${f.title.slice(0, 62)}`)
await b.close()
