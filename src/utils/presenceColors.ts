/** สี avatar ผู้ร่วม — ให้ตรงกันทั้ง facepile / เอกสาร / หัวข้อ */
const COLORS = ['#3d5a4a', '#4a3d5a', '#5a4a3d', '#3d4a5a', '#4a5a3d', '#5a3d4a', '#2f4f4f', '#4f3f2f']

export function presenceColor(userId: number) {
  return COLORS[Math.abs(userId) % COLORS.length]
}

export function presenceInitial(name: string) {
  return ((name || '?').trim().slice(0, 1) || '?')
}
