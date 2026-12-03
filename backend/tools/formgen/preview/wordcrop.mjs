// ตัดภาพเฉพาะบางส่วนของ PDF ที่ Word ส่งออกมา ไว้ดูว่าตรงพิกัดนั้นคืออะไร
// ใช้: node preview/wordcrop.mjs 29 1 6 16 21 24     (ใบ 29 หน้า 1 x 6-16cm y 21-24cm)
import { chromium } from 'playwright'
import http from 'http'
import fs from 'fs'
import path from 'path'

const PDF_DIR = 'C:/tmp/wordpdf'
const OUT = 'C:/tmp/wordcrop'
const PORT = 7000 + (process.pid % 300)
const ROOT = process.cwd()
fs.mkdirSync(OUT, { recursive: true })

const srv = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0])
  if (url === '/') {
    res.writeHead(200, { 'content-type': 'text/html' })
    return res.end(`<!doctype html><meta charset="utf-8"><body style="margin:0">
<canvas id="c"></canvas><canvas id="d"></canvas><script type="module">
import * as pdfjs from '/lib/pdf.mjs'
pdfjs.GlobalWorkerOptions.workerSrc = '/lib/pdf.worker.mjs'
const q = new URLSearchParams(location.search)
const doc = await pdfjs.getDocument({ url: '/pdf/' + q.get('f') + '.pdf' }).promise
const page = await doc.getPage(Number(q.get('p') || 1))
const scale = 3
const vp = page.getViewport({ scale })
const c = document.getElementById('c')
c.width = vp.width; c.height = vp.height
c.style.display = 'none'
await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise
const base = page.getViewport({ scale: 1 })
const perCm = c.width / (base.width / 72 * 2.54)
const [x0, x1, y0, y1] = ['x0', 'x1', 'y0', 'y1'].map(k => Number(q.get(k)))
const d = document.getElementById('d')
d.width = Math.round((x1 - x0) * perCm); d.height = Math.round((y1 - y0) * perCm)
d.getContext('2d').drawImage(c, Math.round(x0 * perCm), Math.round(y0 * perCm),
                             d.width, d.height, 0, 0, d.width, d.height)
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

const [f, p, x0, x1, y0, y1] = process.argv.slice(2)
const b = await chromium.launch()
const pg = await b.newPage({ viewport: { width: 1600, height: 1200 } })
pg.on('pageerror', e => console.log('ERR', e.message.slice(0, 120)))
await pg.goto(`http://localhost:${PORT}/?f=${f}&p=${p}&x0=${x0}&x1=${x1}&y0=${y0}&y1=${y1}`,
              { waitUntil: 'load' })
await pg.waitForFunction(() => document.title === 'done', null, { timeout: 60000 })
const out = `${OUT}/${f}_p${p}_${x0}-${x1}_${y0}-${y1}.png`
await pg.locator('#d').screenshot({ path: out })
console.log(out)
await b.close()
srv.close()
