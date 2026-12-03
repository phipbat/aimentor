// เทียบการจัดหน้ากับ Word: แต่ละหน้าเริ่ม/จบด้วยบรรทัดเดียวกันไหม
// และเนื้อหาเริ่มที่ความสูงเท่ากันไหม (ช่องว่างบนหัวหน้าที่โผล่มาเกิน)
//
// ไม่นับหัวกระดาษกับท้ายกระดาษของ Word (เลขหน้า ฯลฯ) เพราะฝั่งเว็บยังไม่เรนเดอร์ส่วนนั้น
// จึงตัดข้อความที่อยู่นอกพื้นที่พิมพ์ออกก่อนเทียบ
//
// ต้องเตรียมก่อน: python scratchpad/topdf.py 0 1 2 ...  -> C:/tmp/wordpdf/<เลข>.pdf
// ใช้: node preview/pagecheck.mjs            (ทุกใบที่มี PDF)
//      node preview/pagecheck.mjs 0 -v       (-v = โชว์ทุกหน้า)
import { chromium } from 'playwright'
import http from 'http'
import fs from 'fs'
import path from 'path'

const PDF_DIR = 'C:/tmp/wordpdf'
const WEB_PORT = process.env.PORT || 5173
// ชี้ไปเว็บจริงได้ด้วย SITE=https://research.uru.ac.th
const SITE = process.env.SITE || `http://localhost:${process.env.PORT || 5173}`
const PORT = 7100 + (process.pid % 300)
const ROOT = process.cwd()
// เนื้อหาเริ่มต่างกันเกินนี้ถือว่าหัวหน้ามีช่องว่างเกิน (เซนติเมตร)
const TOL = 1.0

const srv = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0])
  if (url === '/') {
    res.writeHead(200, { 'content-type': 'text/html' })
    return res.end(`<!doctype html><meta charset="utf-8"><body><script type="module">
import * as pdfjs from '/lib/pdf.mjs'
pdfjs.GlobalWorkerOptions.workerSrc = '/lib/pdf.worker.mjs'
const q = new URLSearchParams(location.search)
const top = Number(q.get('mt') || 0), bottom = Number(q.get('mb') || 0)
const doc = await pdfjs.getDocument({ url: '/pdf/' + q.get('f') + '.pdf' }).promise
const out = []
for (let n = 1; n <= doc.numPages; n++) {
  const page = await doc.getPage(n)
  const vp = page.getViewport({ scale: 1 })
  const tallCm = vp.height / 72 * 2.54
  const items = (await page.getTextContent()).items
    .filter(it => (it.str || '').trim())
    .map(it => ({ s: it.str, x: it.transform[4] / 72 * 2.54,
                  y: (vp.height - it.transform[5]) / 72 * 2.54 }))
    // ตัดหัวกระดาษกับท้ายกระดาษออก (เลขหน้า "สวพ. 01" ฯลฯ) ฝั่งเว็บยังไม่เรนเดอร์ส่วนนั้น
    // เผื่อไว้แค่ 0.2cm พอกันบรรทัดแรกหลุด มากกว่านี้หัวกระดาษจะเล็ดลอดเข้ามา
    .filter(it => it.y > top - 0.2 && it.y < tallCm - bottom + 0.2)
  out.push({ page: n, tall: +tallCm.toFixed(2), items })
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

// รวมชิ้นข้อความที่อยู่ระดับเดียวกันให้เป็นบรรทัดเดียว pdf.js แตกบรรทัดเป็นหลายชิ้น
function toLines(items) {
  const rows = []
  for (const it of [...items].sort((a, b) => a.y - b.y || a.x - b.x)) {
    const row = rows[rows.length - 1]
    if (row && Math.abs(row.y - it.y) < 0.18) { row.parts.push(it); continue }
    rows.push({ y: it.y, parts: [it] })
  }
  return rows.map(r => ({
    y: +r.y.toFixed(2),
    s: r.parts.sort((a, b) => a.x - b.x).map(p => p.s).join('').trim(),
  })).filter(r => r.s)
}

// \u0e40\u0e2a\u0e49\u0e19\u0e1b\u0e23\u0e30\u0e43\u0e19\u0e15\u0e49\u0e19\u0e09\u0e1a\u0e31\u0e1a\u0e01\u0e31\u0e1a\u0e0a\u0e48\u0e2d\u0e07\u0e01\u0e23\u0e2d\u0e01\u0e1a\u0e19\u0e40\u0e27\u0e47\u0e1a\u0e04\u0e37\u0e2d\u0e02\u0e2d\u0e07\u0e2d\u0e22\u0e48\u0e32\u0e07\u0e40\u0e14\u0e35\u0e22\u0e27\u0e01\u0e31\u0e19 \u0e15\u0e31\u0e14\u0e17\u0e34\u0e49\u0e07\u0e17\u0e31\u0e49\u0e07\u0e04\u0e39\u0e48\u0e01\u0e48\u0e2d\u0e19\u0e40\u0e17\u0e35\u0e22\u0e1a
const norm = s => (s || '').replace(/[.\u2026\uff0e_\uff3f\u00b7\s]/g, '').slice(0, 22)

// ข้อความหัว/ท้ายกระดาษของแต่ละใบ (จาก scratchpad/dump_headers.py)
// ฝั่งเว็บยังไม่เรนเดอร์ส่วนนี้ ถ้าไม่ตัดออกจะรายงานว่าบรรทัดแรกไม่ตรงทุกหน้า
const HEADERS = fs.existsSync('C:/tmp/headers.json')
  ? JSON.parse(fs.readFileSync('C:/tmp/headers.json', 'utf-8')) : {}

const args = process.argv.slice(2)
const verbose = args.includes('-v')
let forms = args.filter(a => a !== '-v')
if (!forms.length) {
  forms = fs.readdirSync(PDF_DIR).filter(n => n.endsWith('.pdf'))
            .map(n => n.replace('.pdf', '')).sort((a, b) => a - b)
}

const b = await chromium.launch()
const report = []

for (const f of forms) {
  // ฝั่งเว็บก่อน เพราะต้องใช้ขอบกระดาษไปกรองหัว/ท้ายของฝั่ง Word
  const p = await b.newPage({ viewport: { width: 1100, height: 1500 } })
  await p.goto(`${SITE}/aimentor/preview.html?form=${f}&raw=1`,
               { waitUntil: 'networkidle', timeout: 25000 })
  await p.waitForTimeout(800)
  const webRaw = await p.evaluate(() => {
    const pages = [...document.querySelectorAll('.gen-page')]
    const first = pages[0]
    const cm = k => parseFloat(first.style.getPropertyValue(k)) || 0
    return {
      mt: cm('--paper-mt'), mb: cm('--paper-mb'), tall: cm('--paper-h') || 29.7,
      pages: pages.map(pg => {
        const box = pg.getBoundingClientRect()
        // คิดสเกลจากความกว้าง ห้ามใช้ความสูง — หน้าที่เนื้อหาล้นจะยืดสูงขึ้น
        // ถ้าใช้ความสูงมาหาร ค่าที่วัดได้จะถูกบีบจนดูเหมือนทุกอย่างอยู่ในกระดาษ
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
          hits.push({ s: node.nodeValue, x: (q.left - box.left) / perCm,
                      y: (q.top - box.top) / perCm })
        }
        // ช่องกรอกไม่ใช่ข้อความ แต่มันคือเส้นประของต้นฉบับ ต้องนับเป็นเนื้อหาด้วย
        // ไม่งั้นบรรทัดที่มีแต่เส้นประจะหายไป แล้วบรรทัดท้ายหน้าจะเทียบไม่ตรง
        for (const el of pg.querySelectorAll('input, .paper-tick')) {
          const q = el.getBoundingClientRect()
          if (!q.height) continue
          hits.push({ s: '·', x: (q.left - box.left) / perCm,
                      y: (q.top - box.top) / perCm })
        }
        return hits
      }),
    }
  })
  await p.close()

  const wp = await b.newPage()
  await wp.goto(`http://localhost:${PORT}/?f=${f}&mt=${webRaw.mt}&mb=${webRaw.mb}`,
                { waitUntil: 'load' })
  await wp.waitForFunction(() => document.title === 'done', null, { timeout: 60000 })
  const wordRaw = await wp.evaluate(() => window.__out)
  await wp.close()

  const heads = (HEADERS[f] || []).map(t => t.replace(/\s/g, ''))
  const isHeader = s => {
    const t = s.replace(/\s/g, '')
    // เลขหน้าเดี่ยว ๆ ก็เป็นท้ายกระดาษเหมือนกัน (1, -๒-, หน้า 3)
    if (/^[-–—]?[0-9๐-๙]{1,3}[-–—]?$/.test(t)) return true
    return heads.some(h => h && (t === h || t.startsWith(h)))
  }
  const word = wordRaw.map(w => toLines(w.items).filter(l => !isHeader(l.s)))
                      .filter(l => l.length)
  const web = webRaw.pages.map(toLines)

  const lines = []
  let bad = 0
  for (let i = 0; i < Math.max(word.length, web.length); i++) {
    const W = word[i], B = web[i]
    // หน้าที่ไม่มีข้อความเลย (มีแต่รูปหรือช่องกรอก) เทียบบรรทัดไม่ได้ ข้ามไป
    if (!W || !B || !W.length || !B.length) {
      if (W && B) continue
      bad++
      lines.push(`   ! หน้า ${i + 1} มีข้างเดียว (${W ? 'Word' : 'เว็บ'})`)
      continue
    }
    const dTop = B[0].y - W[0].y
    const sameFirst = norm(W[0].s) === norm(B[0].s)
    const sameLast = norm(W[W.length - 1].s) === norm(B[B.length - 1].s)
    // ระยะจากบรรทัดแรกถึงบรรทัดสุดท้าย เทียบได้ตรง ๆ เมื่อสองฝั่งมีเนื้อหาชุดเดียวกัน
    // (ค่า y ดิบเทียบไม่ได้ เพราะฝั่ง Word วัดที่เส้นฐานตัวอักษร ฝั่งเว็บวัดที่ขอบบนกล่อง)
    const spanW = W[W.length - 1].y - W[0].y
    const spanB = B[B.length - 1].y - B[0].y
    const stretch = spanW > 1 ? spanB / spanW : null
    const off = Math.abs(dTop) > TOL || !sameFirst || !sameLast
    if (off) bad++
    if (off || verbose) {
      lines.push(`   ${off ? '!' : ' '} หน้า ${i + 1}  เริ่มที่ Word ${W[0].y} / เว็บ ${B[0].y}` +
                 (sameFirst && sameLast && stretch
                   ? `  สูง Word ${spanW.toFixed(1)} / เว็บ ${spanB.toFixed(1)}cm (x${stretch.toFixed(2)})`
                   : '') +
                 (Math.abs(dTop) > TOL ? `  (ต่าง ${dTop > 0 ? '+' : ''}${dTop.toFixed(2)}cm)` : '') +
                 (sameFirst ? '' : `\n        บรรทัดแรกต่าง: Word "${W[0].s.slice(0, 42)}" | เว็บ "${B[0].s.slice(0, 42)}"`) +
                 (sameLast ? '' : `\n        บรรทัดท้ายต่าง: Word "${W[W.length - 1].s.slice(0, 42)}" | เว็บ "${B[B.length - 1].s.slice(0, 42)}"`))
    }
  }
  report.push({ f, bad, pages: Math.max(word.length, web.length), lines })
}
await b.close()
srv.close()

let total = 0, totalPages = 0
for (const r of report) {
  total += r.bad
  totalPages += r.pages
  if (r.bad || verbose) {
    console.log(`=== ใบ ${r.f}  (${r.bad}/${r.pages} หน้าไม่ตรง)`)
    for (const l of r.lines) console.log(l)
  }
}
console.log(total ? `\nรวม ${total}/${totalPages} หน้าที่ยังไม่ตรง`
                  : `\nการจัดหน้าตรงกับ Word ครบ ${totalPages} หน้า`)
