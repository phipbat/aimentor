import { chromium } from 'playwright'
const idx = process.argv[2] ?? '10'
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1400, height: 1200 } })
await p.goto(`http://localhost:5173/aimentor/preview.html?form=${idx}&raw=1`, { waitUntil: 'networkidle' })
await p.waitForTimeout(2500)
const info = await p.evaluate(() => {
  const page = document.querySelector('.paper-page')
  const cs = getComputedStyle(page)
  const contentW = page.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
  const rows = []
  for (const el of page.querySelectorAll('p')) {
    const inputs = [...el.querySelectorAll('input')]
    if (inputs.length < 2) continue
    const ps = getComputedStyle(el)
    const sumFields = inputs.reduce((a, i) => a + i.getBoundingClientRect().width, 0)
    // จำนวนบรรทัดที่ใช้จริง เทียบกับความสูงหนึ่งบรรทัด
    const lh = parseFloat(ps.lineHeight) || parseFloat(ps.fontSize) * 1.2
    rows.push({
      text: (el.textContent || '').trim().slice(0, 26),
      fields: inputs.length,
      sumFields_cm: +(sumFields / 96 * 2.54).toFixed(2),
      contentW_cm: +(contentW / 96 * 2.54).toFixed(2),
      lines: Math.round(el.getBoundingClientRect().height / lh),
      align: ps.textAlign,
      ws: ps.whiteSpace
    })
  }
  return { contentW_cm: +(contentW / 96 * 2.54).toFixed(2), rows }
})
console.log('ความกว้างเนื้อหาในหน้ากระดาษ:', info.contentW_cm, 'cm')
console.table(info.rows)
await b.close()
