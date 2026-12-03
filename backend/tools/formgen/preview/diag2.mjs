import { chromium } from 'playwright'
const b = await chromium.launch()
for (const i of [6, 8, 12, 29, 30]) {
  const p = await b.newPage({ viewport: { width: 1200, height: 1500 } })
  await p.goto(`http://localhost:5173/aimentor/preview.html?form=${i}&raw=1`, { waitUntil: 'networkidle' })
  await p.waitForTimeout(1800)
  const out = await p.evaluate(() => {
    const res = []
    document.querySelectorAll('.paper-page').forEach((pg, n) => {
      const cs = getComputedStyle(pg)
      const right = pg.getBoundingClientRect().right - parseFloat(cs.paddingRight)
      const avail = pg.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
      if (!(pg.textContent || '').trim()) { res.push({ page: n, what: 'หน้าว่างเปล่า', over: 0, text: '' }); return }
      for (const el of pg.querySelectorAll('p, table')) {
        const r = el.getBoundingClientRect()
        if (r.right > right + 4) {
          res.push({
            page: n, what: el.tagName,
            over: +(((r.right - right) / 96 * 2.54)).toFixed(2),
            w: +((r.width / 96 * 2.54).toFixed(2)),
            avail: +((avail / 96 * 2.54).toFixed(2)),
            text: (el.textContent || '').trim().slice(0, 34)
          })
        }
      }
    })
    return res
  })
  console.log(`--- form ${i} ---`)
  for (const o of out.slice(0, 4)) console.log('   ', JSON.stringify(o, null, 0))
  await p.close()
}
await b.close()
