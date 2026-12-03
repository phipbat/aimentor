// ทดสอบครบวงจรบนเว็บจริง: อ่านช่องกรอก -> พิมพ์ค่า -> บันทึกลงไฟล์ Word -> อ่านกลับ
//    node preview/prodsave.mjs
import { chromium } from 'playwright'

const BASE = process.env.URU_BASE || 'https://research.uru.ac.th/aimentor'
const OUT = 'C:/tmp/prod'

const b = await chromium.launch()
const ctx = await b.newContext({ viewport: { width: 1500, height: 1050 },
                                 storageState: `${OUT}/session.json` })
const p = await ctx.newPage()
p.on('pageerror', e => console.log('  ERR', e.message.slice(0, 110)))

await p.goto(`${BASE}/chat`, { waitUntil: 'networkidle', timeout: 60000 })
await p.waitForTimeout(4000)

const name = await p.evaluate(() => {
  const el = [...document.querySelectorAll('*')]
    .find(e => e.children.length === 0 && /\.docx$/.test((e.textContent || '').trim()))
  return el ? el.textContent.trim() : null
})
console.log('เอกสารที่เปิดอยู่:', name)
if (!name) { await b.close(); process.exit(1) }

const api = u => `/aimentor/api/chat/document/${encodeURIComponent(u)}`

// แอปยืนยันตัวตนด้วย Bearer token ใน localStorage ไม่ใช่คุกกี้
const token = await p.evaluate(() => {
  for (const k of Object.keys(localStorage)) {
    const v = localStorage.getItem(k)
    if (v && v.split('.').length === 3) return v
  }
  return null
})
console.log('token:', token ? 'มี' : 'ไม่มี')
const AUTH = { Authorization: `Bearer ${token}` }

// 1. อ่าน schema
const schema = await p.evaluate(async ([n, base, auth]) => {
  const r = await fetch(`${base}/fields`, { headers: auth })
  if (!r.ok) return { status: r.status, body: (await r.text()).slice(0, 150) }
  const j = await r.json()
  return { status: r.status, fields: (j.fields || []).length,
           values: Object.keys(j.values || {}).length,
           first: (j.fields || []).slice(0, 3).map(f => `${f.id}:${f.kind}`) }
}, [name, api(name), AUTH])
console.log('1) อ่านช่องกรอก:', JSON.stringify(schema))

if (schema.status !== 200) { await b.close(); process.exit(1) }

// 2. บันทึกค่าทดสอบ
const stamp = 'ทดสอบระบบ ' + new Date().toISOString().slice(11, 19)
const saved = await p.evaluate(async ([base, text, auth]) => {
  const r = await fetch(`${base}/fields`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...auth },
    body: JSON.stringify({ values: { f000: text } }),
  })
  return { status: r.status, body: (await r.text()).slice(0, 200) }
}, [api(name), stamp, AUTH])
console.log('2) บันทึกลงไฟล์ Word:', JSON.stringify(saved))

// 3. อ่านกลับดูว่าค่าติดไหม
const back = await p.evaluate(async ([base, auth]) => {
  const r = await fetch(`${base}/fields?refresh=true`, { headers: auth })
  const j = await r.json()
  return { f000: (j.values || {}).f000 }
}, [api(name), AUTH])
console.log('3) อ่านค่ากลับมา:', JSON.stringify(back))

// 4. ล้างค่าที่เพิ่งเขียนไป ไม่ทิ้งขยะไว้ในไฟล์
await p.evaluate(async ([base, auth]) => {
  await fetch(`${base}/fields`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...auth },
    body: JSON.stringify({ values: { f000: '' } }),
  })
}, [api(name), AUTH])
console.log('4) ล้างค่าทดสอบออกแล้ว')

// ป้ายแท็บนับช่อง
await p.reload({ waitUntil: 'networkidle' })
await p.waitForTimeout(4000)
const tab = await p.$$eval('button', els => els
  .map(e => (e.textContent || '').replace(/\s+/g, ' ').trim())
  .filter(t => /กรอกฟอร์ม/.test(t)))
console.log('5) ป้ายแท็บ:', JSON.stringify(tab))

await b.close()
