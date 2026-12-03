// ไล่ทุกใบ หาจุดที่เนื้อหาชนหรือทะลุเส้นขอบช่องตาราง
//
// ช่องกรอกมีเส้นใต้อยู่ที่ฐานบรรทัดพอดี ถ้าบรรทัดสุดท้ายชิดขอบล่างของช่อง
// เส้นใต้จะไปทับเส้นขอบ เห็นเป็นเส้นประโผล่ออกมานอกกรอบ
import { chromium } from 'playwright'

const PORT = process.env.PORT || 5173
// ชี้ไปเว็บจริงได้ด้วย SITE=https://research.uru.ac.th
const SITE = process.env.SITE || `http://localhost:${process.env.PORT || 5173}`
// ห่างจากขอบน้อยกว่านี้ถือว่าชน (เซนติเมตร)
// เส้นใต้ช่องกรอกห่างจากเส้นขอบน้อยกว่านี้ = มองเห็นเป็นเส้นซ้อนกัน (เซนติเมตร)
const GAP = Number(process.env.GAP || 0.05)

const b = await chromium.launch()
let bad = 0, hits = 0

for (let i = 0; i < 37; i++) {
  const p = await b.newPage({ viewport: { width: 1200, height: 1500 } })
  try {
    await p.goto(`${SITE}/aimentor/preview.html?form=${i}&raw=1`,
                 { waitUntil: 'networkidle', timeout: 30000 })
    await p.waitForTimeout(700)
    const rows = await p.evaluate(gap => {
      const out = []
      document.querySelectorAll('.gen-page').forEach((pg, n) => {
        const wide = parseFloat(pg.style.getPropertyValue('--paper-w')) || 21
        const box = pg.getBoundingClientRect()
        const perCm = box.width / wide
        pg.querySelectorAll('td, th').forEach(td => {
          const cb = td.getBoundingClientRect()
          const cs = getComputedStyle(td)
          // วัดถึง "เส้นขอบ" จริง ไม่ใช่ขอบกล่องเนื้อหา — ระยะเว้นในช่องยังนับเป็นที่ว่าง
          const edgeB = parseFloat(cs.borderBottomWidth) || 0
          const edgeR = parseFloat(cs.borderRightWidth) || 0
          td.querySelectorAll('input, textarea').forEach(el => {
            const q = el.getBoundingClientRect()
            if (!q.height) return
            // ช่องที่เต็มช่องตาราง (gen-cell) ไม่มีเส้นใต้ ชนขอบได้ตามปกติ
            const line = getComputedStyle(el).borderBottomStyle
            if (line === 'none' || line === 'hidden') return
            const below = (q.bottom - (cb.bottom - edgeB)) / perCm
            const right = (q.right - (cb.right - edgeR)) / perCm
            // ชนได้เฉพาะด้านที่มีเส้นขอบจริง ตารางแบบ .plain ใช้จัดวางเฉย ๆ ไม่มีเส้น
            // ถ้าไม่แยกด้าน จะรายงานว่า "ชนขอบ" ทั้งที่ด้านนั้นไม่มีขอบอยู่เลย
            if ((edgeB && below > -gap) || (edgeR && right > -gap)) {
              out.push({ n: n + 1, kind: el.tagName.toLowerCase(),
                         below: +below.toFixed(2), right: +right.toFixed(2),
                         id: el.getAttribute('aria-label') || '' })
            }
          })
        })
      })
      return out
    }, GAP)

    if (rows.length) {
      bad++
      hits += rows.length
      const worst = rows.sort((a, b) => (b.below + b.right) - (a.below + a.right))[0]
      const pages = [...new Set(rows.map(r => r.n))].join(',')
      console.log(`ใบ ${String(i).padStart(2)} ชนขอบ ${rows.length} จุด (หน้า ${pages}) ` +
                  `แย่สุด ${worst.id} ล่าง ${worst.below} ขวา ${worst.right}`)
    }
  } catch (e) {
    console.log(`${String(i).padStart(2)} พัง: ${e.message.slice(0, 60)}`)
  }
  await p.close()
}
await b.close()
console.log(bad ? `\nใบที่มีเนื้อหาชนขอบตาราง ${bad} ใบ รวม ${hits} จุด`
                : '\nไม่มีเนื้อหาชนขอบตาราง')
