// ดูและลบบทสนทนาที่สร้างไว้ตอนทดสอบบนเว็บจริง
//    node preview/prodclean.mjs           = ดูรายการอย่างเดียว
//    node preview/prodclean.mjs --delete  = ลบรายการที่ชื่อตรงกับ MATCH
import { chromium } from 'playwright'

const BASE = process.env.URU_BASE || 'https://research.uru.ac.th/aimentor'
const OUT = 'C:/tmp/prod'
const MATCH = process.env.MATCH || 'สวพ.02 ส่งข้อเสนอโครงการวิจัย'
const DO_DELETE = process.argv.includes('--delete')

const b = await chromium.launch()
const ctx = await b.newContext({ viewport: { width: 1500, height: 1000 },
                                 storageState: `${OUT}/session.json` })
const p = await ctx.newPage()
p.on('pageerror', e => console.log('  ERR', e.message.slice(0, 110)))

await p.goto(`${BASE}/chat`, { waitUntil: 'networkidle', timeout: 60000 })
await p.waitForTimeout(3500)

const list = () => p.evaluate(() => {
  const out = []
  document.querySelectorAll('aside button, aside li, [class*=sidebar] button').forEach(el => {
    const t = (el.textContent || '').replace(/\s+/g, ' ').trim()
    if (t && t.length < 90) out.push(t)
  })
  return [...new Set(out)]
})

console.log('บทสนทนาในบัญชีตอนนี้:')
;(await list()).forEach((c, i) => console.log(`  ${i + 1}. ${c}`))

if (!DO_DELETE) {
  console.log('\n(ดูอย่างเดียว — ใส่ --delete ถ้าจะลบ)')
  await b.close()
  process.exit(0)
}

// ปุ่มถังขยะอยู่ในรายการบทสนทนา ต้องเอาเมาส์ไปวางก่อนถึงจะกดได้
let removed = 0
for (let round = 0; round < 6; round++) {
  const row = p.locator(`aside :text("${MATCH}")`).first()
  if (!(await row.count())) break
  await row.hover()
  await p.waitForTimeout(400)
  const bin = row.locator('xpath=ancestor-or-self::*[self::li or self::div][1]')
    .locator('button').last()
  if (!(await bin.count())) break
  await bin.click()
  await p.waitForTimeout(1200)
  // บางระบบมีกล่องยืนยัน
  const yes = p.locator('button:has-text("ลบ"), button:has-text("ยืนยัน")').last()
  if (await yes.count()) {
    await yes.click()
    await p.waitForTimeout(1500)
  }
  removed += 1
}
console.log(`\nลบไป ${removed} รายการ`)
console.log('เหลืออยู่:')
;(await list()).forEach((c, i) => console.log(`  ${i + 1}. ${c}`))
await p.screenshot({ path: `${OUT}/40-clean.png` })
await b.close()
