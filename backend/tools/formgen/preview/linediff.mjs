// เทียบตำแหน่งบรรทัดทีละบรรทัดระหว่าง Word กับเว็บ ของหน้าเดียว
// ใช้หาว่าระยะห่างที่เกินมาสะสมตรงบรรทัดไหน
// ใช้: node preview/linediff.mjs 20 1        (ใบ 20 หน้า 1)
import { chromium } from 'playwright'
import http from 'http'
import fs from 'fs'
import path from 'path'

const PDF_DIR = 'C:/tmp/wordpdf'
const WEB_PORT = process.env.PORT || 5173
// ชี้ไปเว็บจริงได้ด้วย SITE=https://research.uru.ac.th
const SITE = process.env.SITE || `http://localhost:${process.env.PORT || 5173}`
const PORT = 7900 + (process.pid % 90)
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
window.__out = (await page.getTextContent()).items
  .filter(it => (it.str || '').trim())
  // height ของ pdf.js คือขนาดตัวอักษรจริงหน่วยพอยต์ ใช้เทียบขนาดกับฝั่งเว็บได้
  .map(it => ({ s: it.str, x: it.transform[4] / 72 * 2.54,
                y: (vp.height - it.transform[5]) / 72 * 2.54,
                pt: Math.round(it.height * 10) / 10 }))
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

function toLines(items) {
  const rows = []
  for (const it of [...items].sort((a, b) => a.y - b.y || a.x - b.x)) {
    const row = rows[rows.length - 1]
    if (row && Math.abs(row.y - it.y) < 0.18) { row.parts.push(it); continue }
    rows.push({ y: it.y, parts: [it] })
  }
  return rows.map(r => ({
    y: +r.y.toFixed(2),
    pt: r.parts[0].pt,
    s: r.parts.sort((a, b) => a.x - b.x).map(p => p.s).join('').replace(/\s+/g, ' ').trim(),
  })).filter(r => r.s)
}

const key = s => s.replace(/[.…．_＿·\s]/g, '').slice(0, 14)

const [f, pageNo] = process.argv.slice(2)
const b = await chromium.launch()

const wp = await b.newPage()
await wp.goto(`http://localhost:${PORT}/?f=${f}&p=${pageNo || 1}`, { waitUntil: 'load' })
await wp.waitForFunction(() => document.title === 'done', null, { timeout: 60000 })
const word = toLines(await wp.evaluate(() => window.__out))
await wp.close()

const p = await b.newPage({ viewport: { width: 1100, height: 1500 } })
await p.goto(`${SITE}/aimentor/preview.html?form=${f}&raw=1`,
             { waitUntil: 'networkidle', timeout: 25000 })
await p.waitForTimeout(800)
const web = toLines(await p.evaluate(n => {
  const pg = document.querySelectorAll('.gen-page')[n]
  const box = pg.getBoundingClientRect()
  const perCm = box.width / (parseFloat(pg.style.getPropertyValue('--paper-w')) || 21)
  const walker = document.createTreeWalker(pg, NodeFilter.SHOW_TEXT)
  const hits = []
  let node
  while ((node = walker.nextNode())) {
    if (!node.nodeValue.trim()) continue
    const r = document.createRange()
    r.selectNodeContents(node)
    const q = r.getBoundingClientRect()
    if (!q.height) continue
    const fs = parseFloat(getComputedStyle(node.parentElement).fontSize)
    hits.push({ s: node.nodeValue, x: (q.left - box.left) / perCm, y: (q.top - box.top) / perCm,
                pt: Math.round(fs / 96 * 72 * 10) / 10 })
  }
  return hits
}, Number(pageNo || 1) - 1))
await p.close()
await b.close()
srv.close()

// จับคู่บรรทัดที่ข้อความตรงกัน แล้วดูว่าระยะห่างจากบรรทัดก่อนหน้าต่างกันเท่าไร
const used = new Set()
const pairs = []
for (const W of word) {
  const k = key(W.s)
  if (!k) continue
  const j = web.findIndex((B, i) => !used.has(i) && key(B.s) === k)
  if (j < 0) continue
  used.add(j)
  pairs.push({ w: W, b: web[j] })
}

console.log(`จับคู่ได้ ${pairs.length}/${word.length} บรรทัด`)
console.log('ระยะจากบรรทัดก่อนหน้า (Word -> เว็บ)   ส่วนต่างสะสม')
let prev = null
for (const pr of pairs) {
  const gapW = prev ? pr.w.y - prev.w.y : 0
  const gapB = prev ? pr.b.y - prev.b.y : 0
  const drift = pr.b.y - pr.w.y
  const flag = Math.abs(gapB - gapW) > 0.25 ? ' <<<' : ''
  console.log(`  ${gapW.toFixed(2).padStart(5)} -> ${gapB.toFixed(2).padStart(5)}` +
              `  ขนาด ${String(pr.w.pt).padStart(4)}/${String(pr.b.pt).padStart(4)}pt` +
              `  สะสม ${drift >= 0 ? '+' : ''}${drift.toFixed(2)}  ${pr.w.s.slice(0, 36)}${flag}`)
  prev = pr
}
