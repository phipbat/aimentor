// วัดว่า Word ใช้ระยะบรรทัดเดี่ยวกี่เท่าของขนาดตัวอักษร ในแต่ละใบ
//
// ระยะบรรทัดเดี่ยวของ Word = ความสูงธรรมชาติของฟอนต์ ซึ่งต่างกันไปตามฟอนต์
// เอกสารของ สวพ. ใช้ทั้ง TH SarabunPSK และ TH SarabunIT๙ ค่าจึงไม่เท่ากัน
// วัดจากระยะระหว่างบรรทัดที่ขนาดตัวอักษรเท่ากันและอยู่ติดกัน แล้วเอาค่าที่พบบ่อยสุด
//
// ใช้: node preview/lineratio.mjs            (ทุกใบที่มี PDF)
import { chromium } from 'playwright'
import http from 'http'
import fs from 'fs'
import path from 'path'

const PDF_DIR = 'C:/tmp/wordpdf'
const PORT = 7450 + (process.pid % 200)
const ROOT = process.cwd()

const srv = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0])
  if (url === '/') {
    res.writeHead(200, { 'content-type': 'text/html' })
    return res.end(`<!doctype html><meta charset="utf-8"><body><script type="module">
import * as pdfjs from '/lib/pdf.mjs'
pdfjs.GlobalWorkerOptions.workerSrc = '/lib/pdf.worker.mjs'
const q = new URLSearchParams(location.search)
const doc = await pdfjs.getDocument({ url: '/pdf/' + q.get('f') + '.pdf' }).promise
const out = []
for (let n = 1; n <= doc.numPages; n++) {
  const page = await doc.getPage(n)
  const vp = page.getViewport({ scale: 1 })
  const items = (await page.getTextContent()).items
    .filter(it => (it.str || '').trim())
    .map(it => ({ y: vp.height - it.transform[5], pt: it.height }))
  // รวมเป็นบรรทัด: ชิ้นที่อยู่ระดับเดียวกัน (ห่างไม่เกิน 2pt) คือบรรทัดเดียวกัน
  items.sort((a, b) => a.y - b.y)
  const rows = []
  for (const it of items) {
    const last = rows[rows.length - 1]
    if (last && Math.abs(last.y - it.y) < 2) { last.pt = Math.max(last.pt, it.pt); continue }
    rows.push({ y: it.y, pt: it.pt })
  }
  for (let i = 1; i < rows.length; i++) {
    const gap = rows[i].y - rows[i - 1].y
    const pt = rows[i].pt
    // เอาเฉพาะคู่ที่ขนาดเท่ากันและห่างกันไม่เกินสองบรรทัด กันย่อหน้าที่เว้นห่าง
    if (Math.abs(rows[i].pt - rows[i - 1].pt) > 0.4) continue
    if (gap < pt * 0.9 || gap > pt * 1.8) continue
    out.push(+(gap / pt).toFixed(3))
  }
}
window.__out = out
document.title = 'done'
</script></body>`)
  }
  let file = null
  if (url.startsWith('/pdf/')) file = path.join(PDF_DIR, url.slice(5))
  else if (url.startsWith('/lib/')) file = path.join(ROOT, 'node_modules/pdfjs-dist/build', url.slice(5))
  if (!file || !fs.existsSync(file)) { res.writeHead(404); return res.end('no') }
  res.writeHead(200, { 'content-type': path.extname(file) === '.mjs' ? 'text/javascript' : 'application/pdf' })
  fs.createReadStream(file).pipe(res)
})
await new Promise(r => srv.listen(PORT, r))

let forms = process.argv.slice(2)
if (!forms.length) {
  forms = fs.readdirSync(PDF_DIR).filter(n => n.endsWith('.pdf'))
            .map(n => n.replace('.pdf', '')).sort((a, b) => a - b)
}

const b = await chromium.launch()
for (const f of forms) {
  const p = await b.newPage()
  await p.goto(`http://localhost:${PORT}/?f=${f}`, { waitUntil: 'load' })
  await p.waitForFunction(() => document.title === 'done', null, { timeout: 60000 })
  const vals = await p.evaluate(() => window.__out)
  await p.close()
  if (!vals.length) { console.log(`${String(f).padStart(2)} ไม่มีข้อมูล`); continue }
  // ค่าที่พบบ่อยสุด ปัดเป็นช่วงละ 0.02
  const bins = {}
  for (const v of vals) {
    const k = (Math.round(v / 0.02) * 0.02).toFixed(2)
    bins[k] = (bins[k] || 0) + 1
  }
  const top = Object.entries(bins).sort((a, c) => c[1] - a[1])[0]
  const sorted = [...vals].sort((a, c) => a - c)
  console.log(`${String(f).padStart(2)}  พบบ่อยสุด x${top[0]} (${top[1]}/${vals.length} คู่)` +
              `  มัธยฐาน x${sorted[Math.floor(sorted.length / 2)].toFixed(3)}`)
}
await b.close()
srv.close()
