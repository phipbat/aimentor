// เรนเดอร์ PDF ที่ Word ส่งออกมาเป็นภาพ ใช้เป็นของจริงตอนเทียบตำแหน่งรูป
// ใช้: node preview/wordshot.mjs 29 1        (ใบที่ 29 หน้า 1)
//      node preview/wordshot.mjs 29          (ทุกหน้าที่มีรูป -> หน้า 1 อย่างเดียว)
import { chromium } from 'playwright'
import http from 'http'
import fs from 'fs'
import path from 'path'

const PDF_DIR = 'C:/tmp/wordpdf'
const OUT = 'C:/tmp/wordshot'
const PORT = 7790 + (process.pid % 200)
fs.mkdirSync(OUT, { recursive: true })

const ROOT = process.cwd()
const TYPES = { '.mjs': 'text/javascript', '.pdf': 'application/pdf', '.html': 'text/html' }

const srv = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0])
  let file
  if (url.startsWith('/pdf/')) file = path.join(PDF_DIR, url.slice(5))
  else if (url.startsWith('/lib/')) file = path.join(ROOT, 'node_modules/pdfjs-dist/build', url.slice(5))
  else file = null

  if (url === '/') {
    res.writeHead(200, { 'content-type': 'text/html' })
    return res.end(`<!doctype html><meta charset="utf-8"><body style="margin:0">
<canvas id="c"></canvas><script type="module">
import * as pdfjs from '/lib/pdf.mjs'
pdfjs.GlobalWorkerOptions.workerSrc = '/lib/pdf.worker.mjs'
const q = new URLSearchParams(location.search)
const doc = await pdfjs.getDocument({ url: '/pdf/' + q.get('f') + '.pdf' }).promise
const page = await doc.getPage(Number(q.get('p') || 1))
const vp = page.getViewport({ scale: Number(q.get('s') || 1.6) })
const c = document.getElementById('c')
c.width = vp.width; c.height = vp.height
await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise
document.title = 'done:' + doc.numPages
</script></body>`)
    return
  }
  if (!file || !fs.existsSync(file)) { res.writeHead(404); return res.end('no') }
  res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' })
  fs.createReadStream(file).pipe(res)
})
await new Promise(r => srv.listen(PORT, r))

const form = process.argv[2]
const pages = process.argv.slice(3).map(Number)
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1400, height: 1900 } })
p.on('pageerror', e => console.log('ERR', e.message.slice(0, 120)))

for (const n of pages.length ? pages : [1]) {
  await p.goto(`http://localhost:${PORT}/?f=${form}&p=${n}`, { waitUntil: 'load' })
  await p.waitForFunction(() => document.title.startsWith('done'), null, { timeout: 40000 })
  const total = (await p.title()).split(':')[1]
  const out = `${OUT}/${form}_p${n}.png`
  await p.locator('#c').screenshot({ path: out })
  console.log(`ใบ ${form} หน้า ${n}/${total} -> ${out}`)
}
await b.close()
srv.close()
