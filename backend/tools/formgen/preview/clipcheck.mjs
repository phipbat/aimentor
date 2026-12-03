// หาจุดที่เนื้อหาล้นออกนอกขอบขวาของกระดาษจนถูกตัดหาย
//
// .paper-page ตั้ง overflow-x: hidden ไว้ ข้อความที่กว้างเกินจึงหายไปเงียบ ๆ
// ผู้ใช้เห็นบรรทัดขาดครึ่งโดยไม่มีอะไรบอก
import { chromium } from 'playwright'

const PORT = process.env.PORT || 5173
// ชี้ไปเว็บจริงได้ด้วย SITE=https://research.uru.ac.th
const SITE = process.env.SITE || `http://localhost:${process.env.PORT || 5173}`
// ล้นเกินนี้ถือว่าผิด (เซนติเมตร) — เผื่อเศษการปัดของเบราว์เซอร์
const TOL = Number(process.env.TOL || 0.15)

const b = await chromium.launch()
let bad = 0, worst = 0

for (let i = 0; i < 37; i++) {
  const p = await b.newPage({ viewport: { width: 1200, height: 1500 } })
  try {
    await p.goto(`${SITE}/aimentor/preview.html?form=${i}&raw=1`,
                 { waitUntil: 'networkidle', timeout: 30000 })
    await p.waitForTimeout(700)
    const rows = await p.evaluate(tol => {
      const out = []
      document.querySelectorAll('.gen-page').forEach((pg, n) => {
        const wide = parseFloat(pg.style.getPropertyValue('--paper-w')) || 21
        const box = pg.getBoundingClientRect()
        const perCm = box.width / wide
        const cs = getComputedStyle(pg)
        // ขอบขวาของพื้นที่พิมพ์ วัดจากขอบซ้ายของแผ่น
        const right = (box.width - parseFloat(cs.paddingRight)) / perCm
        // ข้อความที่อยู่ในกล่องข้อความถูกกล่องตัดอยู่แล้ว เหมือนที่ Word ทำ
        // ไม่ใช่ปัญหา ต้องนับเฉพาะที่ถูกขอบกระดาษตัด
        const inBox = node => {
          let el = node.nodeType === 1 ? node : node.parentElement
          while (el && el !== pg) {
            if (el.classList && el.classList.contains('gen-textbox')) return true
            el = el.parentElement
          }
          return false
        }
        const note = (q, what, owner) => {
          if (!q.width || !q.height) return
          if (owner && inBox(owner)) return
          const at = (q.right - box.left) / perCm
          if (at - right > tol) out.push({ n, over: +(at - right).toFixed(2), what })
        }
        const walker = document.createTreeWalker(pg, NodeFilter.SHOW_TEXT)
        let node
        while ((node = walker.nextNode())) {
          const raw = node.nodeValue
          const text = raw.trim()
          if (!text) continue
          // วัดถึงตัวอักษรที่เห็นตัวสุดท้ายเท่านั้น ช่องว่างกับแท็บท้ายบรรทัด
          // ยื่นเลยขอบได้ตามปกติของ CSS แต่มองไม่เห็น ไม่ใช่ข้อความถูกตัด
          const end = raw.replace(/\s+$/, '').length
          if (!end) continue
          const r = document.createRange()
          r.setStart(node, 0)
          r.setEnd(node, end)
          for (const q of r.getClientRects()) note(q, text.slice(0, 34), node)
        }
        for (const el of pg.querySelectorAll('table, input, textarea, img')) {
          note(el.getBoundingClientRect(), '<' + el.tagName.toLowerCase() + '>', el)
        }
      })
      return out
    }, TOL)

    if (rows.length) {
      bad++
      const top = rows.sort((a, b) => b.over - a.over)
      worst = Math.max(worst, top[0].over)
      const pages = [...new Set(top.map(r => r.n + 1))].join(',')
      console.log(`ใบ ${String(i).padStart(2)} ล้นขวา ${rows.length} จุด (หน้า ${pages}) ` +
                  `มากสุด ${top[0].over}cm`)
      for (const r of top.slice(0, 3)) {
        console.log(`      หน้า ${r.n + 1} เกิน ${r.over}cm  ${JSON.stringify(r.what)}`)
      }
    }
  } catch (e) {
    console.log(`${String(i).padStart(2)} พัง: ${e.message.slice(0, 60)}`)
  }
  await p.close()
}
await b.close()
console.log(bad ? `\nใบที่มีเนื้อหาล้นขอบขวา ${bad} ใบ (มากสุด ${worst.toFixed(2)}cm)`
                : '\nไม่มีเนื้อหาล้นขอบขวา')
