// อ่านข้อความใน PDF ของ Word พร้อมตำแหน่งและความกว้างจริง (เซนติเมตร)
// ใช้ดูว่าบรรทัดหนึ่งกว้างเท่าไร Word ตัดคำที่ไหน และตัวอักษรขนาดเท่าไร
// ใช้: node preview/textitems.mjs 20 1 "\\.\\.\\."     (กรองด้วย regex ได้)
import { chromium } from 'playwright'
import http from 'http'
import fs from 'fs'
import path from 'path'

const PDF_DIR = 'C:/tmp/wordpdf'
const PORT = 7000 + (process.pid % 500)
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
const page = await doc.getPage(Number(q.get('p') || 1))
const vp = page.getViewport({ scale: 1 })
const tc = await page.getTextContent()
const K = 2.54 / 72
window.__out = tc.items.filter(it => it.str.trim()).map(it => ({
  s: it.str,
  x: +(it.transform[4] * K).toFixed(2),
  y: +((vp.height - it.transform[5]) * K).toFixed(2),
  w: +(it.width * K).toFixed(2),
  size: +Math.hypot(it.transform[2], it.transform[3]).toFixed(1),
}))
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

const [form, page, filter] = process.argv.slice(2)
const b = await chromium.launch()
const p = await b.newPage()
p.on('pageerror', e => console.log('ERR', e.message.slice(0, 120)))
await p.goto(`http://localhost:${PORT}/?f=${form}&p=${page || 1}`, { waitUntil: 'load' })
await p.waitForFunction(() => document.title === 'done', null, { timeout: 60000 })
const items = await p.evaluate(() => window.__out)
const re = filter ? new RegExp(filter) : null
for (const it of items) {
  if (re && !re.test(it.s)) continue
  console.log(`x=${String(it.x).padStart(6)} y=${String(it.y).padStart(6)} ` +
              `กว้าง=${String(it.w).padStart(6)} ${String(it.size).padStart(5)}pt  ` +
              JSON.stringify(it.s.slice(0, 60)))
}
await b.close()
srv.close()
