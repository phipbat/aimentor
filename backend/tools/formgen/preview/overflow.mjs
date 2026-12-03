// ตรวจว่าหน้าไหนสูงเกินกระดาษที่ประกาศไว้บ้าง
//
// .gen-page ใช้ min-height ไม่ใช่ height ตายตัว หน้าที่เนื้อหาเยอะจึงยืดออกเงียบ ๆ
// วัดด้วย scrollHeight เทียบ getBoundingClientRect จึงไม่มีวันเจอ ต้องเทียบกับ
// ความสูงกระดาษที่เขียนไว้ใน --paper-h แทน
import { chromium } from 'playwright'

const PORT = process.env.PORT || 5173
// ชี้ไปเว็บจริงได้ด้วย SITE=https://research.uru.ac.th
const SITE = process.env.SITE || `http://localhost:${process.env.PORT || 5173}`
// เกินได้เท่านี้ถือว่าปัดเศษ (เซนติเมตร)
const TOL = 0.15

const b = await chromium.launch()
let bad = 0, pages = 0

for (let i = 0; i < 37; i++) {
  const p = await b.newPage({ viewport: { width: 1200, height: 1500 } })
  try {
    await p.goto(`${SITE}/aimentor/preview.html?form=${i}&raw=1`,
                 { waitUntil: 'networkidle', timeout: 25000 })
    await p.waitForTimeout(800)
    const r = await p.evaluate(tol => {
      const out = []
      const all = [...document.querySelectorAll('.gen-page')]
      all.forEach((pg, n) => {
        const want = parseFloat(pg.style.getPropertyValue('--paper-h')) || 29.7
        const wide = parseFloat(pg.style.getPropertyValue('--paper-w')) || 21
        const box = pg.getBoundingClientRect()
        const perCm = box.width / wide
        const got = box.height / perCm
        if (got - want <= tol) return
        // เนื้อหาจริงจบตรงไหน — ถ้าจบก่อนขอบล่าง ส่วนที่เกินคือย่อหน้าว่างท้ายหน้า
        let ink = 0
        const walker = document.createTreeWalker(pg, NodeFilter.SHOW_TEXT)
        let node
        while ((node = walker.nextNode())) {
          if (!node.nodeValue.trim()) continue
          const r = document.createRange()
          r.selectNodeContents(node)
          const q = r.getBoundingClientRect()
          if (q.height) ink = Math.max(ink, (q.bottom - box.top) / perCm)
        }
        for (const el of pg.querySelectorAll('input, textarea, img, table')) {
          const q = el.getBoundingClientRect()
          if (q.height) ink = Math.max(ink, (q.bottom - box.top) / perCm)
        }
        out.push({ n, want: +want.toFixed(1), got: +got.toFixed(1), ink: +ink.toFixed(1) })
      })
      return { pages: all.length, out }
    }, TOL)
    pages += r.pages
    if (r.out.length) {
      bad++
      console.log(`${String(i).padStart(2)} ` +
                  r.out.map(o => `p${o.n + 1} กล่อง ${o.got} เนื้อหาจบ ${o.ink} (กระดาษ ${o.want})`).join('  '))
    }
  } catch (e) {
    console.log(`${String(i).padStart(2)} พัง: ${e.message.slice(0, 70)}`)
    bad++
  }
  await p.close()
}
await b.close()
console.log(bad ? `\nใบที่หน้าสูงเกินกระดาษ ${bad} ใบ (ทั้งหมด ${pages} หน้า)`
                : `\nทุกหน้าอยู่ในกระดาษ (${pages} หน้า)`)
