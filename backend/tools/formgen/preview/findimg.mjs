// อ่านตำแหน่งรูปจาก PDF ที่ Word ส่งออกมา เอาจากคำสั่งวาดตรง ๆ (หน่วยเซนติเมตรจากมุมบนซ้าย)
// แม่นกว่าการไล่หาพิกเซลเข้ม เพราะตัวหนังสือก็เข้มเหมือนกันจนแยกไม่ออก
// ใช้: node preview/findimg.mjs 2          (ทุกหน้าของใบ 2)
//      node preview/findimg.mjs 2 1        (เฉพาะหน้า 1)
import { chromium } from 'playwright'
import http from 'http'
import fs from 'fs'
import path from 'path'

const PDF_DIR = 'C:/tmp/wordpdf'
const PORT = 7600 + (process.pid % 300)
const ROOT = process.cwd()

const srv = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0])
  if (url === '/') {
    res.writeHead(200, { 'content-type': 'text/html' })
    return res.end(`<!doctype html><meta charset="utf-8"><body><script type="module">
import * as pdfjs from '/lib/pdf.mjs'
pdfjs.GlobalWorkerOptions.workerSrc = '/lib/pdf.worker.mjs'
const OPS = pdfjs.OPS
const q = new URLSearchParams(location.search)
const doc = await pdfjs.getDocument({ url: '/pdf/' + q.get('f') + '.pdf' }).promise

const mul = (m, n) => [
  m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1],
  m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5],
]

const want = q.get('p') ? [Number(q.get('p'))] : [...Array(doc.numPages).keys()].map(n => n + 1)
const out = []
for (const n of want) {
  const page = await doc.getPage(n)
  const vp = page.getViewport({ scale: 1 })
  const list = await page.getOperatorList()
  let ctm = [1, 0, 0, 1, 0, 0]
  const stack = []
  const hits = []
  for (let i = 0; i < list.fnArray.length; i++) {
    const fn = list.fnArray[i], args = list.argsArray[i]
    if (fn === OPS.save) stack.push(ctm.slice())
    else if (fn === OPS.restore) ctm = stack.pop() || [1, 0, 0, 1, 0, 0]
    else if (fn === OPS.transform) ctm = mul(ctm, args)
    else if (fn === OPS.paintImageXObject || fn === OPS.paintJpegXObject ||
             fn === OPS.paintImageXObjectRepeat || fn === OPS.paintInlineImageXObject) {
      // รูปวาดลงในกรอบหนึ่งหน่วย ขนาดจริงจึงอ่านจากเมทริกซ์ได้เลย
      const w = Math.abs(ctm[0]) || Math.abs(ctm[1])
      const h = Math.abs(ctm[3]) || Math.abs(ctm[2])
      const left = ctm[4], bottom = Math.min(ctm[5], ctm[5] + ctm[3])
      hits.push({
        x: +(left / 72 * 2.54).toFixed(2),
        y: +((vp.height - bottom - h) / 72 * 2.54).toFixed(2),
        w: +(w / 72 * 2.54).toFixed(2),
        h: +(h / 72 * 2.54).toFixed(2),
      })
    }
  }
  out.push({ page: n, paper: [+(vp.width / 72 * 2.54).toFixed(2), +(vp.height / 72 * 2.54).toFixed(2)], imgs: hits })
}
window.__out = out
document.title = 'done'
</script></body>`)
  }
  let file = null
  if (url.startsWith('/pdf/')) file = path.join(PDF_DIR, url.slice(5))
  else if (url.startsWith('/lib/')) file = path.join(ROOT, 'node_modules/pdfjs-dist/build', url.slice(5))
  if (!file || !fs.existsSync(file)) { res.writeHead(404); return res.end('no') }
  // เบราว์เซอร์ปฏิเสธโมดูล ES ที่ไม่ได้ประกาศชนิดเป็นจาวาสคริปต์
  res.writeHead(200, { 'content-type': path.extname(file) === '.mjs' ? 'text/javascript' : 'application/pdf' })
  fs.createReadStream(file).pipe(res)
})
await new Promise(r => srv.listen(PORT, r))

const form = process.argv[2]
const page = process.argv[3]
const b = await chromium.launch()
const p = await b.newPage()
p.on('pageerror', e => console.log('ERR', e.message.slice(0, 140)))
await p.goto(`http://localhost:${PORT}/?f=${form}` + (page ? `&p=${page}` : ''), { waitUntil: 'load' })
await p.waitForFunction(() => document.title === 'done', null, { timeout: 60000 })
const out = await p.evaluate(() => window.__out)
for (const pg of out) {
  if (!pg.imgs.length) continue
  console.log(`  หน้า ${pg.page} กระดาษ ${pg.paper[0]}x${pg.paper[1]}cm`)
  for (const im of pg.imgs) console.log(`     x=${im.x} y=${im.y} ${im.w}x${im.h} cm`)
}
await b.close()
srv.close()
