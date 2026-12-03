// ตรวจแบบฟอร์มที่เปิดอยู่จริงในแอป ว่าหน้ากระดาษ ช่องกรอก และการบันทึกทำงานครบ
//    node preview/prodform1.mjs
import { chromium } from 'playwright'
import fs from 'fs'

const BASE = process.env.URU_BASE || 'https://research.uru.ac.th/aimentor'
const OUT = 'C:/tmp/prod'
fs.mkdirSync(OUT, { recursive: true })

const b = await chromium.launch()
const ctx = await b.newContext({ viewport: { width: 1500, height: 1000 },
                                 storageState: `${OUT}/session.json` })
const p = await ctx.newPage()
p.on('pageerror', e => console.log('  ERR', e.message.slice(0, 110)))
const calls = []
p.on('response', r => {
  const u = r.url()
  if (u.includes('/api/')) calls.push(`${r.status()} ${u.replace(BASE, '')}`)
})

await p.goto(`${BASE}/chat`, { waitUntil: 'networkidle', timeout: 60000 })
await p.waitForTimeout(4000)

// ชื่อไฟล์ที่เปิดอยู่
const docName = await p.evaluate(() => {
  const el = [...document.querySelectorAll('*')]
    .find(e => /\.docx$/.test((e.textContent || '').trim()) && e.children.length === 0)
  return el ? el.textContent.trim() : null
})
console.log('เอกสารที่เปิดอยู่:', docName)

// เรียก API schema ตรง ๆ
if (docName) {
  const schema = await p.evaluate(async name => {
    const r = await fetch(`/aimentor/api/chat/document/${encodeURIComponent(name)}/fields`,
                          { credentials: 'include' })
    if (!r.ok) return { status: r.status, body: (await r.text()).slice(0, 200) }
    const j = await r.json()
    return {
      status: r.status,
      fields: (j.fields || []).length,
      values: Object.keys(j.values || {}).length,
      kinds: [...new Set((j.fields || []).map(f => f.kind))],
      first: (j.fields || []).slice(0, 3).map(f => `${f.id}:${f.kind}`),
    }
  }, docName)
  console.log('API ช่องกรอก:', JSON.stringify(schema))
}

const tabs = await p.$$eval('button', els => els
  .map(e => (e.textContent || '').replace(/\s+/g, ' ').trim())
  .filter(t => /กรอกฟอร์ม|ดูตัวอย่าง/.test(t)))
console.log('แท็บ:', JSON.stringify(tabs))

const paper = await p.evaluate(() => ({
  pages: document.querySelectorAll('.gen-page').length,
  fills: document.querySelectorAll('.paper-fill').length,
  areas: document.querySelectorAll('.paper-area').length,
  ticks: document.querySelectorAll('.paper-tick').length,
  readonly: document.querySelectorAll('.paper-fill[readonly]').length,
}))
console.log('หน้ากระดาษ:', JSON.stringify(paper))

// ลองพิมพ์ลงช่องแรก แล้วดูว่าตัวนับขยับไหม
const first = p.locator('.paper-fill:not([readonly])').first()
if (await first.count()) {
  await first.fill('ทดสอบ')
  await p.waitForTimeout(1200)
  const after = await p.$$eval('button', els => els
    .map(e => (e.textContent || '').replace(/\s+/g, ' ').trim())
    .filter(t => /กรอกฟอร์ม/.test(t)))
  console.log('แท็บหลังพิมพ์:', JSON.stringify(after))
  await first.fill('')
} else {
  console.log('ไม่มีช่องกรอกที่พิมพ์ได้ (อาจอยู่แท็บดูตัวอย่าง)')
}

await p.screenshot({ path: `${OUT}/30-form.png` })
console.log('\nเรียก API:', [...new Set(calls)].slice(0, 12).join('\n  '))
await b.close()
