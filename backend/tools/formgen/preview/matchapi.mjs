// เช็คว่าฟอร์มทุกใบที่ API ของ สวพ. ส่งมา จับคู่กับหน้ากระดาษที่สร้างไว้ได้ไหม
import fs from 'fs'

const src = fs.readFileSync('src/components/forms/generated/index.ts', 'utf8')
const forms = [...src.matchAll(/\{\s*match:\s*\[([^\]]*)\](?:,\s*exclude:\s*\[([^\]]*)\])?,\s*title:\s*'([^']+)'/g)]
  .map(m => ({
    match: [...m[1].matchAll(/'([^']*)'/g)].map(x => x[1]),
    exclude: m[2] ? [...m[2].matchAll(/'([^']*)'/g)].map(x => x[1]) : [],
    title: m[3]
  }))
console.log('หน้ากระดาษในทะเบียน:', forms.length)

const res = await fetch('https://research.uru.ac.th/api/forms')
const api = (await res.json()).data || []
console.log('ฟอร์มจาก API      :', api.length, '\n')

const find = (s) => {
  const c = (s || '').replace(/\s+/g, '')
  return forms.find(f => f.match.every(w => c.includes(w)) && !f.exclude.some(w => c.includes(w)))
}

let ok = 0, miss = []
for (const f of api) {
  const key = `${f.code ?? ''}${f.title ?? ''}`
  const hit = find(key)
  if (hit) ok++
  else miss.push(`${f.code ?? '-'} | ${f.title}`)
}
console.log(`จับคู่ได้ ${ok}/${api.length}`)
if (miss.length) { console.log('\nยังจับคู่ไม่ได้:'); miss.forEach(m => console.log('  ', m)) }
