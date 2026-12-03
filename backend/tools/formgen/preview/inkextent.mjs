// วัดว่าเนื้อหาในแต่ละหน้าของ PDF ที่ Word ส่งออก เริ่มและจบที่เซนติเมตรที่เท่าไร
// ใช้เทียบกับฝั่งเว็บ ว่าหน้าที่สูงเกินกระดาษเป็นเพราะเราเรนเดอร์สูงเกินจริงหรือไม่
// ใช้: node preview/inkextent.mjs            (ทุกใบที่มี PDF)
//      node preview/inkextent.mjs 5 8 12     (เฉพาะที่ระบุ)
import { chromium } from 'playwright'
import http from 'http'
import fs from 'fs'
import path from 'path'

const PDF_DIR = 'C:/tmp/wordpdf'
const PORT = 7300 + (process.pid % 400)
const ROOT = process.cwd()

const srv = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0])
  if (url === '/') {
    res.writeHead(200, { 'content-type': 'text/html' })
    return res.end(`<!doctype html><meta charset="utf-8"><body style="margin:0">
<canvas id="c"></canvas><script type="module">
import * as pdfjs from '/lib/pdf.mjs'
pdfjs.GlobalWorkerOptions.workerSrc = '/lib/pdf.worker.mjs'
const q = new URLSearchParams(location.search)
const doc = await pdfjs.getDocument({ url: '/pdf/' + q.get('f') + '.pdf' }).promise
const c = document.getElementById('c')
const ctx = c.getContext('2d', { willReadFrequently: true })
const out = []
for (let n = 1; n <= doc.numPages; n++) {
  const page = await doc.getPage(n)
  const vp = page.getViewport({ scale: 1.5 })
  c.width = vp.width; c.height = vp.height
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height)
  await page.render({ canvasContext: ctx, viewport: vp }).promise
  const base = page.getViewport({ scale: 1 })
  const cmH = base.height / 72 * 2.54, cmW = base.width / 72 * 2.54
  const d = ctx.getImageData(0, 0, c.width, c.height).data
  let top = -1, bottom = -1
  for (let y = 0; y < c.height; y++) {
    let ink = false
    for (let x = 0; x < c.width; x++) {
      const i = (y * c.width + x) * 4
      if (d[i] < 240 || d[i + 1] < 240 || d[i + 2] < 240) { ink = true; break }
    }
    if (!ink) continue
    if (top < 0) top = y
    bottom = y
  }
  const perCm = c.height / cmH
  out.push({ page: n, paper: +cmH.toFixed(1), wide: +cmW.toFixed(1),
             top: top < 0 ? null : +(top / perCm).toFixed(1),
             bottom: bottom < 0 ? null : +((bottom + 1) / perCm).toFixed(1) })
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

const want = process.argv.slice(2).length
  ? process.argv.slice(2)
  : fs.readdirSync(PDF_DIR).filter(f => f.endsWith('.pdf'))
      .map(f => f.replace('.pdf', '')).sort((a, b) => a - b)

const b = await chromium.launch()
const all = {}
for (const f of want) {
  const p = await b.newPage()
  p.on('pageerror', e => console.log('ERR', f, e.message.slice(0, 90)))
  await p.goto(`http://localhost:${PORT}/?f=${f}`, { waitUntil: 'load' })
  await p.waitForFunction(() => document.title === 'done', null, { timeout: 120000 })
  all[f] = await p.evaluate(() => window.__out)
  await p.close()
}
fs.writeFileSync('C:/tmp/wordink.json', JSON.stringify(all, null, 1))
for (const [f, pages] of Object.entries(all)) {
  console.log(`ใบ ${f}  กระดาษ ${pages[0].wide}x${pages[0].paper}cm  ` +
              pages.map(p => `p${p.page}:${p.top ?? '-'}..${p.bottom ?? '-'}`).join(' '))
}
await b.close()
srv.close()
