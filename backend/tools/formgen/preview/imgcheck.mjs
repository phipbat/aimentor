// เทียบตำแหน่งรูปบนหน้ากระดาษเว็บ กับตำแหน่งจริงใน PDF ที่ Word ส่งออกมา
// ทั้งสองฝั่งวัดเป็นเซนติเมตรจากมุมบนซ้ายของกระดาษ จึงเทียบกันได้ตรง ๆ
//
// ต้องเตรียมก่อน
//   python scratchpad/topdf.py <เลขใบ...>   -> C:/tmp/wordpdf/<เลขใบ>.pdf
//   python scratchpad/dump_sizes.py         -> C:/tmp/imgsizes.json
// ใช้: node preview/imgcheck.mjs 2 9 29 ...   (ไม่ใส่เลข = ทุกใบที่มี PDF)
import { chromium } from 'playwright'
import http from 'http'
import fs from 'fs'
import path from 'path'

const PDF_DIR = 'C:/tmp/wordpdf'
const WEB_PORT = process.env.PORT || 5173
// ชี้ไปเว็บจริงได้ด้วย SITE=https://research.uru.ac.th
const SITE = process.env.SITE || `http://localhost:${process.env.PORT || 5173}`
const PORT = 7300 + (process.pid % 300)
const ROOT = process.cwd()
// ยอมให้คลาดได้เท่านี้ ต่ำกว่านี้คือความต่างของการปัดเศษ ไม่ใช่ความผิดพลาด
const TOL = 0.35
// ขนาดต่างกันได้เท่านี้ถึงจะถือว่าเป็นรูปเดียวกัน
const SIZE_TOL = 0.2

const SIZES = JSON.parse(fs.readFileSync('C:/tmp/imgsizes.json', 'utf-8'))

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
  m[0]*n[0]+m[2]*n[1], m[1]*n[0]+m[3]*n[1],
  m[0]*n[2]+m[2]*n[3], m[1]*n[2]+m[3]*n[3],
  m[0]*n[4]+m[2]*n[5]+m[4], m[1]*n[4]+m[3]*n[5]+m[5],
]
const out = []
for (let n = 1; n <= doc.numPages; n++) {
  const page = await doc.getPage(n)
  const vp = page.getViewport({ scale: 1 })
  const list = await page.getOperatorList()
  let ctm = [1, 0, 0, 1, 0, 0]
  const stack = [], hits = []
  for (let i = 0; i < list.fnArray.length; i++) {
    const fn = list.fnArray[i], args = list.argsArray[i]
    if (fn === OPS.save) stack.push(ctm.slice())
    else if (fn === OPS.restore) ctm = stack.pop() || [1, 0, 0, 1, 0, 0]
    else if (fn === OPS.transform) ctm = mul(ctm, args)
    else if (fn === OPS.paintImageXObject || fn === OPS.paintJpegXObject ||
             fn === OPS.paintImageXObjectRepeat || fn === OPS.paintInlineImageXObject) {
      const w = Math.abs(ctm[0]) || Math.abs(ctm[1])
      const h = Math.abs(ctm[3]) || Math.abs(ctm[2])
      const bottom = Math.min(ctm[5], ctm[5] + ctm[3])
      hits.push({
        x: +(ctm[4] / 72 * 2.54).toFixed(2),
        y: +((vp.height - bottom - h) / 72 * 2.54).toFixed(2),
        w: +(w / 72 * 2.54).toFixed(2), h: +(h / 72 * 2.54).toFixed(2),
      })
    }
  }
  // ต้นฉบับบางใบวางรูปซ้อนกันสองใบที่ตำแหน่งเดียวกัน ใน Word เห็นเป็นใบเดียว
  const seen = new Set()
  out.push(hits.filter(im => {
    const key = [Math.round(im.x * 2), Math.round(im.y * 2)].join()
    if (seen.has(key)) return false
    seen.add(key)
    return true
  }))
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
let problems = 0, checked = 0

for (const f of forms) {
  if (!fs.existsSync(path.join(PDF_DIR, `${f}.pdf`))) {
    console.log(`${String(f).padStart(2)} ไม่มี PDF อ้างอิง`)
    continue
  }
  // ขนาดของรูปที่มีจริงในไฟล์ ใช้กรองกล่องสี่เหลี่ยมที่ Word วาดแทนอักขระที่ฟอนต์ไม่มี
  // ซึ่ง pdf.js รายงานว่าเป็นรูปเหมือนกัน
  const real = SIZES[f] || []
  const isReal = im => real.some(([w, h]) =>
    Math.abs(w - im.w) < SIZE_TOL && Math.abs(h - im.h) < SIZE_TOL)

  const wp = await b.newPage()
  await wp.goto(`http://localhost:${PORT}/?f=${f}`, { waitUntil: 'load' })
  await wp.waitForFunction(() => document.title === 'done', null, { timeout: 60000 })
  const wordRaw = await wp.evaluate(() => window.__out)
  await wp.close()

  const p = await b.newPage({ viewport: { width: 1100, height: 1500 } })
  await p.goto(`${SITE}/aimentor/preview.html?form=${f}&raw=1`,
               { waitUntil: 'networkidle', timeout: 25000 })
  await p.waitForTimeout(900)
  const web = await p.evaluate(() => {
    return [...document.querySelectorAll('.gen-page')].map(pg => {
      const q = pg.getBoundingClientRect()
      // เอกสารหลายใบเป็นกระดาษ Letter (21.59cm) ไม่ใช่ A4 ต้องอ่านความกว้างจริงจาก style
      // ไม่ใช่สมมติว่า 21cm ไม่งั้นทุกค่าที่วัดได้จะเพี้ยนไป 2.8%
      const cmWide = parseFloat(pg.style.getPropertyValue('--paper-w')) || 21
      const perCm = q.width / cmWide
      return [...pg.querySelectorAll('img')].map(im => {
        const r = im.getBoundingClientRect()
        return { x: +((r.left - q.left) / perCm).toFixed(2),
                 y: +((r.top - q.top) / perCm).toFixed(2),
                 w: +(r.width / perCm).toFixed(2), h: +(r.height / perCm).toFixed(2),
                 src: im.getAttribute('src').split('/').pop() }
      })
    })
  })
  await p.close()

  // หน้าเว็บข้ามหน้าที่ว่างเปล่า จึงจับคู่ตามลำดับ "หน้าที่มีรูป" แทนเลขหน้าจริง
  const wordPages = wordRaw.map(h => h.filter(isReal)).filter(h => h.length)
  const webPages = web.filter(h => h.length)
  const lines = []
  let bad = 0

  const n = Math.max(wordPages.length, webPages.length)
  for (let i = 0; i < n; i++) {
    const left = (wordPages[i] || []).slice()
    for (const B of webPages[i] || []) {
      // จับคู่กับรูปฝั่ง Word ที่ขนาดใกล้กันและอยู่ใกล้ที่สุด ลำดับใน PDF ไม่ตรงกับลำดับใน DOM
      let best = -1, bestD = 1e9
      left.forEach((W, k) => {
        if (Math.abs(W.w - B.w) > SIZE_TOL || Math.abs(W.h - B.h) > SIZE_TOL) return
        const d = Math.hypot(W.x - B.x, W.y - B.y)
        if (d < bestD) { bestD = d; best = k }
      })
      if (best < 0) {
        bad++
        lines.push(`   ! ${(B.src || '').padEnd(12)} เว็บมี x=${B.x} y=${B.y} ${B.w}x${B.h}cm ` +
                   `แต่ Word ไม่มีรูปขนาดใกล้กันในหน้านี้ (Word: ${(wordPages[i] || []).map(W => W.w + 'x' + W.h).join(' ') || 'ไม่มีเลย'})`)
        continue
      }
      const W = left.splice(best, 1)[0]
      const dx = Math.abs(W.x - B.x), dy = Math.abs(W.y - B.y)
      const off = dx > TOL || dy > TOL
      if (off) bad++
      lines.push(`   ${off ? '!' : ' '} ${(B.src || '').padEnd(12)} ` +
                 `Word x=${W.x} y=${W.y} | เว็บ x=${B.x} y=${B.y} | ต่าง ${dx.toFixed(2)},${dy.toFixed(2)}`)
    }
    for (const W of left) {
      bad++
      lines.push(`   ! Word มี x=${W.x} y=${W.y} ${W.w}x${W.h}cm แต่เว็บไม่มี`)
    }
  }

  checked++
  problems += bad
  console.log(`=== ใบ ${f}${bad ? '' : '  ตรง'}`)
  for (const line of lines) console.log(line)
}
await b.close()
srv.close()
console.log(problems ? `\nจุดที่ยังไม่ตรง ${problems} จุด (ตรวจ ${checked} ใบ)`
                     : `\nตำแหน่งรูปตรงกับ Word ทุกจุด (ตรวจ ${checked} ใบ)`)
