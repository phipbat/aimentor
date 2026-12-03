import { chromium } from 'playwright'
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1200, height: 1500 } })
await p.goto('http://localhost:5173/aimentor/preview.html?form=8&raw=1', { waitUntil: 'networkidle' })
await p.waitForTimeout(1800)
const out = await p.evaluate(() => {
  const pg = document.querySelector('.paper-page')
  const cs = getComputedStyle(pg)
  const right = pg.getBoundingClientRect().right - parseFloat(cs.paddingRight)
  for (const el of pg.querySelectorAll('p')) {
    const r = el.getBoundingClientRect()
    if (r.right > right + 4) {
      const s = getComputedStyle(el)
      return {
        html: el.outerHTML.slice(0, 260),
        cls: el.className,
        w: s.width, pad: s.paddingLeft, ind: s.textIndent,
        parent: el.parentElement.tagName + '.' + el.parentElement.className,
        parentW: getComputedStyle(el.parentElement).width
      }
    }
  }
  return 'ไม่เจอ'
})
console.log(out)
await b.close()
