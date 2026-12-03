// เทียบความกว้างข้อความระหว่างฟอนต์บนเว็บกับที่ Word วัดไว้จริง
// ถ้าต่างกันมาก แปลว่าบรรทัดบนเว็บจะตัดคำคนละที่กับต้นฉบับทั้งเอกสาร
import { chromium } from 'playwright'

const PORT = process.env.PORT || 5173
// ชี้ไปเว็บจริงได้ด้วย SITE=https://research.uru.ac.th
const SITE = process.env.SITE || `http://localhost:${process.env.PORT || 5173}`
const CASES = [
  // [ข้อความ, ขนาด pt, กว้างที่ Word วัดได้ (cm)]
  ['หัวหน้าโครงการวิจัย', 16, 2.95],
  ['เรียน ผู้อำนวยการสถาบันวิจัยและพัฒนา', 14, 5.24],
  ['หัวหน้าหน่วยจัดการงานวิจัย', 14, 3.65],
  ['เรียน คณบดี', 14, 1.62],
  ['วันที่............./.............../...............', 14, 4.27],
  ['คณะ.........................................................', 14, 5.81],
  ['.'.repeat(57), 14, 4.53],
  ['.'.repeat(59), 16, 5.27],
  ['บันทึกข้อความ', 26, 3.62],
]

const b = await chromium.launch()
const p = await b.newPage()
await p.goto(`${SITE}/aimentor/preview.html?form=0&raw=1`,
             { waitUntil: 'networkidle', timeout: 30000 })
await p.waitForTimeout(1200)

const out = await p.evaluate(cases => {
  const probe = document.createElement('span')
  probe.style.cssText = "position:absolute;visibility:hidden;white-space:pre;" +
                        "font-family:'TH SarabunPSK','TH Sarabun New','Sarabun',sans-serif;"
  document.body.appendChild(probe)
  const cm = px => px / 96 * 2.54
  return cases.map(([text, pt, want]) => {
    probe.style.fontSize = pt + 'pt'
    probe.textContent = text
    const got = cm(probe.getBoundingClientRect().width)
    return { text: text.slice(0, 22), pt, want, got: +got.toFixed(2),
             ratio: +(got / want).toFixed(3) }
  })
}, CASES)

for (const r of out) {
  console.log(`${String(r.pt).padStart(3)}pt  Word ${String(r.want).padStart(5)}  ` +
              `เว็บ ${String(r.got).padStart(5)}  x${r.ratio}  ${JSON.stringify(r.text)}`)
}
const avg = out.reduce((s, r) => s + r.ratio, 0) / out.length
console.log(`\nเฉลี่ย เว็บกว้างเป็น ${avg.toFixed(3)} เท่าของ Word`)
await b.close()
