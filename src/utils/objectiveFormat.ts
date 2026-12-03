/**
 * จัดรูปแบบข้อความวัตถุประสงค์ให้เป็นข้อ 1.1 1.2 1.3
 * ตามโครงเอกสารวิจัย (ไม่ใช้ 1. 2. 3. แบบรายการทั่วไป)
 */

const OUTLINE_NUM_RE = /^\s*\d+(?:\.\d+){1,}\s+/
const SIMPLE_NUM_RE = /^\s*(?:ข้อ\s*)?\d+\s*[\.\)\-–—:：]\s*/
const ELLIPSIS_RE = /^[.．…\s_\-–—]+$/

export function isObjectiveLabel(label?: string | null): boolean {
  return /วัตถุประสงค์/.test(label || '')
}

/** หัวข้อ/ช่องที่ควรจัดเลขเป็นข้อวัตถุประสงค์ */
export function isObjectiveField(field?: { label?: string; kind?: string } | null): boolean {
  if (!field) return false
  // เฉพาะช่องที่ป้ายบอกว่าเป็นวัตถุประสงค์ — ห้ามจับ "ช่องกรอกที่ N" ทั้งเอกสาร
  // (ขอบเขต/ทฤษฎี ก็สแกนเป็นช่องกรอกที่ N จะโดนจัดเป็น 1.1 โดยผิด)
  return isObjectiveLabel(field.label)
}

function stripLeadingNumber(line: string): string {
  let body = (line || '').replace(/\*\*/g, '').trim()
  // ตัดเลขโครงเอกสารก่อน (1.1.2) แล้วค่อยตัดเลขข้อธรรมดา (1. / 1))
  body = body.replace(OUTLINE_NUM_RE, '')
  body = body.replace(SIMPLE_NUM_RE, '')
  body = body.replace(/^ข้อ\s*\d+\s*/u, '').trim()
  return body
}

/** เลขข้อวัตถุประสงค์: 1.1, 1.2, 1.3 … */
function objectiveNumber(index: number): string {
  return `1.${index}`
}

/** จัดข้อความวัตถุประสงค์ในช่องเดียว → 1.1 …\n1.2 … */
export function formatObjectiveText(text: string): string {
  const raw = (text || '').replace(/\r\n/g, '\n').trim()
  if (!raw) return ''
  const lines = raw
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !ELLIPSIS_RE.test(line))
  if (!lines.length) return ''

  const out: string[] = []
  for (const line of lines) {
    const body = stripLeadingNumber(line)
    if (!body || ELLIPSIS_RE.test(body)) continue
    out.push(`${objectiveNumber(out.length + 1)} ${body}`)
  }
  return out.join('\n')
}

/**
 * จัดเลขข้ามหลายช่อง (เช่น f007/f008/f009) ให้เรียง 1.1 1.2 1.3 ต่อเนื่อง
 * ถ้ามีช่องเดียวที่มีหลายบรรทัด ให้ใช้ formatObjectiveText แทน
 *
 * @param force บังคับจัดเลขทุกช่องใน picks (ตอนสโคปหัวข้อวัตถุประสงค์ — ป้ายอาจเป็น "ช่องกรอกที่ N")
 */
export function formatObjectivePicks(
  picks: Array<{ fieldId: string; value: string; label?: string }>,
  options?: { force?: boolean }
): Array<{ fieldId: string; value: string; label?: string }> {
  const related = options?.force
    ? picks.filter((p) => String(p.value || '').trim())
    : picks.filter(
        (p) => isObjectiveLabel(p.label) || looksLikeObjectiveItem(p.value)
      )
  if (!related.length) return picks

  // ช่องเดียวหลายบรรทัด → จัดในช่องนั้นเลย
  if (related.length === 1) {
    const only = related[0]
    const formatted = formatObjectiveText(only.value)
    return picks.map((pick) =>
      pick.fieldId === only.fieldId ? { ...pick, value: formatted } : pick
    )
  }

  const ids = new Set(related.map((p) => p.fieldId))
  let n = 1
  return picks.map((pick) => {
    if (!ids.has(pick.fieldId)) return pick
    const body = stripLeadingNumber(String(pick.value || '').replace(/\r\n/g, '\n').split('\n')[0] || '')
    if (!body || ELLIPSIS_RE.test(body)) return { ...pick, value: '' }
    const value = `${objectiveNumber(n)} ${body}`
    n += 1
    return { ...pick, value }
  })
}

function looksLikeObjectiveItem(value: string): boolean {
  const v = (value || '').trim()
  if (!v) return false
  if (/^เพื่อ/.test(v)) return true
  if (OUTLINE_NUM_RE.test(v)) return true
  if (/^\d+\s*[\.\)]\s*เพื่อ/.test(v)) return true
  return false
}
