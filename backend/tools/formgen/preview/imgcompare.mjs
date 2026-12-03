// เทียบตำแหน่งรูปทุกใบ ระหว่างหน้ากระดาษเว็บกับ PDF ที่ Word ส่งออกเอง
//
// ต้องมี PDF อยู่ที่ C:/tmp/wordpdf/<เลขใบ>.pdf ก่อน (สร้างด้วย scratchpad/topdf.py)
// ใช้: node preview/imgcompare.mjs
//
// จับคู่รูปด้วยขนาด (กว้าง x สูง) เพราะลำดับในไฟล์ PDF ไม่ตรงกับลำดับใน DOM
import { chromium } from 'playwright'
import http from 'http'
import fs from 'fs'
import path from 'path'

const PDF_DIR = 'C:/tmp/wordpdf'
const WEB_PORT = process.env.PORT || 5173
// ชี้ไปเว็บจริงได้ด้วย SITE=https://research.uru.ac.th
const SITE = process.env.SITE || `http://localhost:${process.env.PORT || 5173}`
const PORT = 7100 + (process.pid % 400)
const ROOT = process.cwd()
// ต่างกันเกินนี้ถือว่าวางผิดจุด (เซนติเมตร)
const TOL = Number(process.env.TOL || 1.0)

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
  let ctm = [1,0,0,1,0,0]
  const stack = []
  for (let i = 0; i < list.fnArray.length; i++) {
    const fn = list.fnArray[i], args = list.argsArray[i]
    if (fn === OPS.save) stack.push(ctm.slice())
    else if (fn === OPS.restore) ctm = stack.pop() || [1,0,0,1,0,0]
    else if (fn === OPS.transform) ctm = mul(ctm, args)
    else if (fn === OPS.paintImageXObject || fn === OPS.paintJpegXObject ||
             fn === OPS.paintImageXObjectRepeat || fn === OPS.paintInlineImageXObject) {
      const w = Math.abs(ctm[0]) || Math.abs(ctm[1])
      const h = Math.abs(ctm[3]) || Math.abs(ctm[2])
      const bottom = Math.min(ctm[5], ctm[5] + ctm[3])
      out.push({ page: n,
        x: +(ctm[4]/72*2.54).toFixed(2), y: +((vp.height-bottom-h)/72*2.54).toFixed(2),
        w: +(w/72*2.54).toFixed(2), h: +(h/72*2.54).toFixed(2) })
    }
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

const only = process.argv.slice(2).map(Number)
const list = only.length ? only : [...Array(37).keys()]
const b = await chromium.launch()
let okCount = 0, badCount = 0, missCount = 0, extraCount = 0

for (const i of list) {
  if (!fs.existsSync(path.join(PDF_DIR, `${i}.pdf`))) continue

  const wp = await b.newPage()
  await wp.goto(`http://localhost:${PORT}/?f=${i}`, { waitUntil: 'load' })
  await wp.waitForFunction(() => document.title === 'done', null, { timeout: 90000 })
  const word = await wp.evaluate(() => window.__out)
  await wp.close()

  const ep = await b.newPage({ viewport: { width: 1200, height: 1500 } })
  let web = []
  try {
    await ep.goto(`${SITE}/aimentor/preview.html?form=${i}&raw=1`,
                  { waitUntil: 'networkidle', timeout: 30000 })
    await ep.waitForTimeout(900)
    web = await ep.evaluate(() => {
      const res = []
      for (const pg of document.querySelectorAll('.gen-page')) {
        const wide = parseFloat(pg.style.getPropertyValue('--paper-w')) || 21
        const box = pg.getBoundingClientRect()
        const perCm = box.width / wide
        for (const im of pg.querySelectorAll('img')) {
          const r = im.getBoundingClientRect()
          res.push({ page: Number(pg.dataset.page || 0),
                     src: im.getAttribute('src').split('/').pop(),
                     ok: im.complete && im.naturalWidth > 0,
                     x: +((r.left - box.left) / perCm).toFixed(2),
                     y: +((r.top - box.top) / perCm).toFixed(2),
                     w: +(r.width / perCm).toFixed(2), h: +(r.height / perCm).toFixed(2) })
        }
      }
      return res
    })
  } catch (e) {
    console.log(`${String(i).padStart(2)} พัง: ${e.message.slice(0, 60)}`)
  }
  await ep.close()

  // Word วางรูปทับกันสองใบที่จุดเดียวเป็นเรื่องปกติ ยุบให้เหลือใบเดียวก่อนเทียบ
  const seen = new Set()
  const wordU = word.filter(w => {
    // ปัดตำแหน่งก่อนเทียบ Word วาดรูปเดียวกันซ้อนกันสองใบโดยเยื้องกันเศษมิลลิเมตร
    const r = v => Math.round(v * 5) / 5
    const k = `${w.page}|${r(w.x)}|${r(w.y)}|${r(w.w)}`
    if (seen.has(k)) return false
    seen.add(k)
    return true
  })

  const left = [...wordU]
  const lines = []
  for (const m of web) {
    // จับคู่กับรูปขนาดใกล้กันที่สุดในหน้าเดียวกัน
    let best = -1, bestScore = 1e9
    left.forEach((w, k) => {
      if (w.page !== m.page) return
      const score = Math.abs(w.w - m.w) + Math.abs(w.h - m.h)
      if (score < bestScore) { bestScore = score; best = k }
    })
    if (best < 0 || bestScore > 0.6) {
      lines.push(`     เว็บมีเกิน  ${m.src} หน้า ${m.page} ${m.w}x${m.h} ที่ ${m.x},${m.y}`)
      extraCount++
      continue
    }
    const w = left.splice(best, 1)[0]
    const dx = +(m.x - w.x).toFixed(2), dy = +(m.y - w.y).toFixed(2)
    if (!m.ok) lines.push(`     รูปโหลดไม่ขึ้น ${m.src}`)
    if (Math.abs(dx) > TOL || Math.abs(dy) > TOL) {
      lines.push(`     ${m.src.padEnd(12)} หน้า ${m.page} เว็บ ${m.x},${m.y}  Word ${w.x},${w.y}` +
                 `  ต่าง ${dx >= 0 ? '+' : ''}${dx},${dy >= 0 ? '+' : ''}${dy}`)
      badCount++
    } else okCount++
  }
  for (const w of left) {
    lines.push(`     เว็บขาด    หน้า ${w.page} ${w.w}x${w.h} ที่ ${w.x},${w.y}`)
    missCount++
  }
  if (lines.length) {
    console.log(`ใบ ${String(i).padStart(2)}  (Word ${wordU.length} รูป / เว็บ ${web.length} รูป)`)
    lines.forEach(l => console.log(l))
  }
}
await b.close()
srv.close()
console.log(`\nตรงตำแหน่ง ${okCount} รูป | เพี้ยนเกิน ${TOL}cm ${badCount} | เว็บขาด ${missCount} | เว็บเกิน ${extraCount}`)
