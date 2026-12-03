// ถ่ายภาพเฉพาะหน้าที่มีรูป เพื่อดูว่าตราครุฑ/ตรามหาวิทยาลัยวางตรงกับต้นฉบับไหม
// ใช้: node preview/imgshot.mjs 0 2 9 26 ...   (ไม่ใส่เลข = ทุกใบที่มีรูป)
import { chromium } from 'playwright'
import fs from 'fs'

const PORT = process.env.PORT || 5173
// ชี้ไปเว็บจริงได้ด้วย SITE=https://research.uru.ac.th
const SITE = process.env.SITE || `http://localhost:${process.env.PORT || 5173}`
const OUT = 'C:/tmp/imgshot'
fs.mkdirSync(OUT, { recursive: true })

const want = process.argv.slice(2).map(Number)
const list = want.length ? want : [...Array(37).keys()]

const b = await chromium.launch()
for (const i of list) {
  const p = await b.newPage({ viewport: { width: 1100, height: 1500 } })
  try {
    await p.goto(`${SITE}/aimentor/preview.html?form=${i}&raw=1`,
                 { waitUntil: 'networkidle', timeout: 25000 })
    await p.waitForTimeout(1200)

    // หน้าไหนบ้างที่มีรูป และรูปนั้นโหลดขึ้นจริงไหม
    const info = await p.evaluate(() => {
      const pages = [...document.querySelectorAll('.gen-page')]
      const out = []
      pages.forEach((pg, n) => {
        const imgs = [...pg.querySelectorAll('img')]
        if (!imgs.length) return
        out.push({
          page: n,
          imgs: imgs.map(im => ({
            src: im.getAttribute('src').split('/').pop(),
            ok: im.complete && im.naturalWidth > 0,
            pos: getComputedStyle(im).position,
            box: (() => {
              const r = im.getBoundingClientRect()
              const q = pg.getBoundingClientRect()
              return { x: +(r.left - q.left).toFixed(0), y: +(r.top - q.top).toFixed(0),
                       w: +r.width.toFixed(0), h: +r.height.toFixed(0) }
            })(),
          })),
        })
      })
      return { title: document.title, pages: pages.length, hits: out }
    })

    const bad = info.hits.flatMap(h => h.imgs).filter(im => !im.ok)
    console.log(`${String(i).padStart(2)} ${info.title.slice(0, 44).padEnd(44)} ` +
                `หน้า=${info.pages} รูป=${info.hits.flatMap(h => h.imgs).length}` +
                (bad.length ? `  โหลดไม่ขึ้น: ${bad.map(x => x.src).join(',')}` : ''))
    for (const h of info.hits) {
      for (const im of h.imgs) {
        console.log(`      p${h.page} ${im.src.padEnd(12)} ${im.pos.padEnd(8)} ` +
                    `x=${im.box.x} y=${im.box.y} ${im.box.w}x${im.box.h}`)
      }
      const el = (await p.$$('.gen-page'))[h.page]
      await el.screenshot({ path: `${OUT}/${i}_p${h.page}.png` })
    }
  } catch (e) {
    console.log(`${String(i).padStart(2)} พัง: ${e.message.slice(0, 70)}`)
  }
  await p.close()
}
await b.close()
