// เทียบตำแหน่งบรรทัดต่อบรรทัด ระหว่างหน้ากระดาษเว็บกับ PDF ของ Word
// ใช้หาว่าความคลาดเคลื่อนสะสมมาจากระยะบรรทัด หรือระยะห่างระหว่างย่อหน้า
// ใช้: node preview/drift.mjs 20 1
import { chromium } from 'playwright'
import http from 'http'
import fs from 'fs'
import path from 'path'

const PDF_DIR = 'C:/tmp/wordpdf'
const WEB_PORT = process.env.PORT || 5173
// ชี้ไปเว็บจริงได้ด้วย SITE=https://research.uru.ac.th
const SITE = process.env.SITE || `http://localhost:${process.env.PORT || 5173}`
const PORT = 7200 + (process.pid % 400)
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
// รวมชิ้นข้อความที่อยู่บรรทัดเดียวกันเข้าด้วยกัน
const rows = new Map()
for (const it of tc.items) {
  if (!it.str.trim()) continue
  const y = +((vp.height - it.transform[5]) * K).toFixed(2)
  const key = Math.round(y * 5)
  if (!rows.has(key)) rows.set(key, { y, s: '' })
  rows.get(key).s += it.str
}
window.__out = [...rows.values()].sort((a, b) => a.y - b.y)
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

const form = process.argv[2]
const pageNo = Number(process.argv[3] || 1)
const b = await chromium.launch()

const wp = await b.newPage()
await wp.goto(`http://localhost:${PORT}/?f=${form}&p=${pageNo}`, { waitUntil: 'load' })
await wp.waitForFunction(() => document.title === 'done', null, { timeout: 60000 })
const word = await wp.evaluate(() => window.__out)
await wp.close()

const ep = await b.newPage({ viewport: { width: 1200, height: 1500 } })
await ep.goto(`${SITE}/aimentor/preview.html?form=${form}&raw=1`,
              { waitUntil: 'networkidle', timeout: 30000 })
await ep.waitForTimeout(900)
const web = await ep.evaluate(n => {
  const pg = [...document.querySelectorAll('.gen-page')].find(p => Number(p.dataset.page) === n)
  if (!pg) return []
  const wide = parseFloat(pg.style.getPropertyValue('--paper-w')) || 21
  const box = pg.getBoundingClientRect()
  const perCm = box.width / wide
  const rows = new Map()
  const walker = document.createTreeWalker(pg, NodeFilter.SHOW_TEXT)
  let node
  while ((node = walker.nextNode())) {
    if (!node.nodeValue.trim()) continue
    const r = document.createRange()
    r.selectNodeContents(node)
    for (const q of r.getClientRects()) {
      if (!q.height) continue
      const y = (q.bottom - box.top) / perCm
      const key = Math.round(y * 5)
      if (!rows.has(key)) rows.set(key, { y: +y.toFixed(2), s: '' })
      rows.get(key).s += node.nodeValue
    }
  }
  return [...rows.values()].sort((a, b) => a.y - b.y)
}, pageNo)
await ep.close()
await b.close()
srv.close()

const norm = s => s.replace(/[\s.…_]/g, '').slice(0, 14)
console.log(`ใบ ${form} หน้า ${pageNo}  (Word ${word.length} บรรทัด / เว็บ ${web.length} บรรทัด)`)
console.log('  #  Word y | เว็บ y  ต่าง | ข้อความ Word / ข้อความเว็บ')
const n = Math.max(word.length, web.length)
for (let k = 0; k < n; k++) {
  const w = word[k], m = web[k]
  const d = w && m ? +(m.y - w.y).toFixed(2) : null
  console.log(`${String(k).padStart(3)} ${String(w ? w.y : '-').padStart(6)} | ` +
              `${String(m ? m.y : '-').padStart(6)} ${d === null ? '     ' : ((d >= 0 ? '+' : '') + d).padStart(6)} | ` +
              `${(w ? w.s : '').replace(/\s+/g, ' ').slice(0, 30).padEnd(30)} / ` +
              `${(m ? m.s : '').replace(/\s+/g, ' ').slice(0, 30)}`)
}
