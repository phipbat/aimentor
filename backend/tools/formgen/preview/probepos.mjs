// วัดตำแหน่งจริงของกล่องย่อหน้าและรูปในหน้าแรก เพื่อหาว่าค่าคลาดเคลื่อนมาจากไหน
// ใช้: node preview/probepos.mjs 15 1
import { chromium } from 'playwright'

const PORT = process.env.PORT || 5173
// ชี้ไปเว็บจริงได้ด้วย SITE=https://research.uru.ac.th
const SITE = process.env.SITE || `http://localhost:${process.env.PORT || 5173}`
const form = process.argv[2]
const page = Number(process.argv[3] || 1) - 1

const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1200, height: 1500 } })
await p.goto(`${SITE}/aimentor/preview.html?form=${form}&raw=1`,
             { waitUntil: 'networkidle', timeout: 30000 })
await p.waitForTimeout(900)

const out = await p.evaluate(n => {
  const pg = document.querySelectorAll('.gen-page')[n]
  const wide = parseFloat(pg.style.getPropertyValue('--paper-w')) || 21
  const box = pg.getBoundingClientRect()
  const perCm = box.width / wide
  const cs = getComputedStyle(pg)
  const cm = v => +(v / perCm).toFixed(2)
  const res = {
    paddingTop: +(parseFloat(cs.paddingTop) / perCm).toFixed(2),
    paddingLeft: +(parseFloat(cs.paddingLeft) / perCm).toFixed(2),
    blocks: [],
  }
  ;[...pg.children].slice(0, 6).forEach((el, k) => {
    const r = el.getBoundingClientRect()
    const s = getComputedStyle(el)
    res.blocks.push({
      k, tag: el.tagName.toLowerCase(),
      top: cm(r.top - box.top), h: cm(r.height),
      marginTop: +(parseFloat(s.marginTop) / perCm).toFixed(2),
      lineHeight: s.lineHeight, fontSize: s.fontSize,
      text: (el.textContent || '').trim().slice(0, 24),
      imgs: [...el.querySelectorAll('img')].map(im => {
        const q = im.getBoundingClientRect()
        return { top: cm(q.top - box.top), left: cm(q.left - box.left),
                 fromPar: cm(q.top - r.top), styleTop: im.style.top }
      }),
    })
  })
  return res
}, page)

console.log(`ขอบกระดาษ บน ${out.paddingTop}cm ซ้าย ${out.paddingLeft}cm`)
for (const bl of out.blocks) {
  console.log(`#${bl.k} ${bl.tag} บน ${bl.top} สูง ${bl.h} marginTop ${bl.marginTop} ` +
              `lh ${bl.lineHeight} fs ${bl.fontSize}  ${JSON.stringify(bl.text)}`)
  for (const im of bl.imgs) {
    console.log(`      รูป: บนหน้า ${im.top} ซ้าย ${im.left} ` +
                `ห่างจากย่อหน้า ${im.fromPar} (style top ${im.styleTop})`)
  }
}
await b.close()
