// ตรวจตารางทุกใบว่ากว้างพอดีกระดาษไหม — ไม่ล้นขอบ และไม่หดจนแคบผิดปกติ
// ใช้ยืนยันหลังแก้เรื่องความกว้างตาราง ว่าไม่มีใบไหนเสียหาย
import { chromium } from 'playwright'

const PORT = process.env.PORT || 5173
// ชี้ไปเว็บจริงได้ด้วย SITE=https://research.uru.ac.th
const SITE = process.env.SITE || `http://localhost:${process.env.PORT || 5173}`
const b = await chromium.launch()
let bad = 0, total = 0

for (let i = 0; i < 37; i++) {
  const p = await b.newPage({ viewport: { width: 1200, height: 1500 } })
  try {
    await p.goto(`${SITE}/aimentor/preview.html?form=${i}&raw=1`,
                 { waitUntil: 'networkidle', timeout: 25000 })
    await p.waitForTimeout(700)
    const r = await p.evaluate(() => {
      const out = []
      let n = 0
      document.querySelectorAll('.gen-page').forEach((pg, page) => {
        const box = pg.getBoundingClientRect()
        const cs = getComputedStyle(pg)
        const inner = { left: box.left + parseFloat(cs.paddingLeft),
                        right: box.right - parseFloat(cs.paddingRight) }
        // ตารางซ้อนในช่องไม่ต้องนับ มันวัดเทียบช่องแม่ ไม่ใช่เทียบหน้ากระดาษ
        pg.querySelectorAll('table.gen-table').forEach(t => {
          if (t.parentElement.closest('table')) return
          n++
          const q = t.getBoundingClientRect()
          const over = Math.max(0, inner.left - q.left) + Math.max(0, q.right - inner.right)
          const frac = q.width / (inner.right - inner.left)
          if (over > 3 || frac < 0.15) {
            out.push({ page, over: Math.round(over), frac: +frac.toFixed(2) })
          }
        })
      })
      return { n, out }
    })
    total += r.n
    if (r.out.length) {
      bad++
      console.log(`${String(i).padStart(2)} ` +
                  r.out.map(o => `p${o.page} ล้น=${o.over}px กว้าง=${Math.round(o.frac * 100)}%`).join('  '))
    }
  } catch (e) {
    bad++
    console.log(`${String(i).padStart(2)} พัง: ${e.message.slice(0, 70)}`)
  }
  await p.close()
}
await b.close()
console.log(bad ? `\nใบที่ต้องดู ${bad} ใบ (ตารางทั้งหมด ${total})`
                : `\nตารางทั้งหมด ${total} ตาราง อยู่ในกรอบกระดาษครบ`)
