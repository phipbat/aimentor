// ดูบทสนทนา/เอกสารที่มีอยู่ในบัญชีบนเว็บจริง เพื่อเปิดใบที่ต้องการตรวจ
//    node preview/prodsessions.mjs
import { chromium } from 'playwright'

const BASE = process.env.URU_BASE || 'https://research.uru.ac.th/aimentor'
const OUT = 'C:/tmp/prod'

const b = await chromium.launch()
const ctx = await b.newContext({ viewport: { width: 1500, height: 1000 },
                                 storageState: `${OUT}/session.json` })
const p = await ctx.newPage()
p.on('pageerror', e => console.log('  ERR', e.message.slice(0, 110)))

await p.goto(`${BASE}/chat`, { waitUntil: 'networkidle', timeout: 60000 })
await p.waitForTimeout(3500)

// รายชื่อบทสนทนาในแถบซ้าย
const chats = await p.evaluate(() => {
  const out = []
  document.querySelectorAll('aside button, aside li, nav button, [class*=sidebar] button')
    .forEach(el => {
      const t = (el.textContent || '').replace(/\s+/g, ' ').trim()
      if (t && t.length < 90) out.push(t)
    })
  return [...new Set(out)]
})
console.log('บทสนทนา/เมนูซ้าย:')
chats.forEach((c, i) => console.log(`  ${i + 1}. ${c}`))

// เอกสารทั้งหมดที่ผูกกับบัญชี
const docs = await p.evaluate(async () => {
  for (const url of ['/aimentor/api/chat/sessions', '/aimentor/api/bootstrap']) {
    try {
      const r = await fetch(url, { credentials: 'include' })
      if (!r.ok) continue
      const j = await r.json()
      const text = JSON.stringify(j)
      const hits = [...text.matchAll(/"([^"]*\.docx)"/g)].map(m => m[1])
      return { url, docs: [...new Set(hits)] }
    } catch (e) { /* ลองตัวถัดไป */ }
  }
  return null
})
console.log('\nเอกสารในบัญชี:', docs ? JSON.stringify(docs.docs, null, 1) : 'อ่านไม่ได้')

await b.close()
