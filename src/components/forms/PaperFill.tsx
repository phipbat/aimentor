import { useLayoutEffect, useRef, useState } from 'react'
import FormImagePad from '../FormImagePad'
import { isImageFormValue } from '../../utils/messageFormat'

interface PaperFillProps {
  id: string
  value: string
  width: string
  align: 'left' | 'center'
  isReadonly?: boolean
  /** ช่องนี้เขียนกลับลงไฟล์ Word ไม่ได้ (รหัสขึ้นต้นด้วย x_) */
  isLocal?: boolean
  onChange: (id: string, value: string) => void
  onCommit?: (id: string, value: string) => void
  /** ชื่อโครงการ — ใช้ตอนสร้างแผนภาพ */
  projectTitle?: string
  /** คณะ/สังกัด — เปิดเมนูสร้างรูปแล้วเลือกกลุ่มให้อัตโนมัติ */
  facultyHint?: string
  /** อนุญาตวาด/สร้างรูปในช่องนี้ (ขอบเขต กรอบแนวคิด) */
  allowImage?: boolean
}

/**
 * ช่องกรอกบรรทัดเดียวบนหน้ากระดาษ — ยืดลงเองเมื่อข้อความยาวเกินหนึ่งบรรทัด
 *
 * เดิมเป็น <input> ซึ่งความกว้างตายตัวตามต้นฉบับ พอพิมพ์ยาวเกินช่อง ข้อความจะเลื่อน
 * หายไปทางซ้ายจนอ่านไม่เห็นว่ากรอกอะไรไว้ ต้องลากเคอร์เซอร์ไล่อ่านทีละส่วน
 * ชื่อโครงการวิจัยภาษาไทยยาวเกินช่อง 11 ซม. แทบทุกใบ จึงเจอปัญหานี้ตั้งแต่ช่องแรก
 *
 * เปลี่ยนเป็น <textarea> ที่สูงหนึ่งบรรทัดตอนว่าง แล้วยืดลงทีละบรรทัดตามเนื้อหา
 * ความกว้างยังเท่าต้นฉบับเป๊ะ ตำแหน่งทุกอย่างในบรรทัดจึงไม่ขยับ
 *
 * ถ้าค่าเป็นรูป (data URL / ไฟล์) แสดงภาพแทน textarea — กดเพื่อวาดหรือสร้างใหม่ได้
 */
/**
 * คำที่กว้างที่สุดในข้อความล้นพื้นที่เนื้อหาของช่องกี่พิกเซล (0 = ทุกคำพอดีช่อง)
 *
 * textarea คืน scrollWidth เท่าความกว้างตัวเองเสมอ และ scrollWidth ปัดเป็นจำนวนเต็ม
 * ปีสี่หลักกว้าง 30.9px ในช่องที่เหลือพื้นที่ 30px ล้นไม่ถึงพิกเซลเลยวัดไม่เจอ
 * จึงวัดความกว้างจริงทีละคำด้วย span ที่ฟอนต์เดียวกัน
 * ตัดคำภาษาไทยด้วย Intl.Segmenter แบบเดียวกับที่เบราว์เซอร์ใช้ขึ้นบรรทัด
 * ชื่อโครงการยาว ๆ จะถูกวัดเป็นคำ ๆ ไม่ใช่ทั้งก้อน ช่องจึงไม่ถูกขยายโดยไม่จำเป็น
 */
function wordOverflow(el: HTMLTextAreaElement, value: string): number {
  const parent = el.parentElement
  if (!parent) return 0
  const cs = getComputedStyle(el)
  const words = typeof Intl !== 'undefined' && 'Segmenter' in Intl
    ? [...new Intl.Segmenter('th', { granularity: 'word' }).segment(value)].map((s) => s.segment)
    : value.split(/\s+/)
  const probe = document.createElement('span')
  for (const prop of ['font-family', 'font-size', 'font-weight', 'font-style', 'letter-spacing']) {
    probe.style.setProperty(prop, cs.getPropertyValue(prop))
  }
  probe.style.setProperty('position', 'absolute')
  probe.style.setProperty('visibility', 'hidden')
  probe.style.setProperty('white-space', 'pre')
  parent.appendChild(probe)
  let widest = 0
  for (const word of words) {
    if (!word.trim()) continue
    probe.textContent = word
    widest = Math.max(widest, probe.getBoundingClientRect().width)
  }
  probe.remove()
  // วัดด้วย getBoundingClientRect ได้ค่าหลังย่อ (หน้ากระดาษถูกย่อด้วย transform) ต้องคืนเป็นหน่วยของช่อง
  const scale = el.getBoundingClientRect().width / el.offsetWidth || 1
  const content = el.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0)
  return Math.max(0, widest / scale - content)
}

function PaperFill({
  id,
  value,
  width,
  align,
  isReadonly,
  isLocal,
  onChange,
  onCommit,
  projectTitle,
  facultyHint,
  allowImage
}: PaperFillProps) {
  const ref = useRef<HTMLTextAreaElement>(null)
  const [padOpen, setPadOpen] = useState(false)
  const [multiline, setMultiline] = useState(false)
  const asImage = isImageFormValue(value)

  // ต้องวัดหลังเบราว์เซอร์จัดหน้าแล้วแต่ก่อนวาดจริง ไม่งั้นจะเห็นช่องกระพริบตอนยืด
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || asImage) return
    // ช่องแคบกว่าคำเดียว (ช่อง "พ.ศ." กว้าง 0.91 ซม. แต่ปีมีสี่หลัก) textarea จะหักกลางคำ
    // ได้ "256" กับ "9" คนละบรรทัด ซึ่ง Word ไม่มีทางทำแบบนั้น
    // จึงวัดแบบห้ามหักกลางคำ ถ้ายังล้นแปลว่ามีคำที่ยาวกว่าช่อง ให้ขยายช่องพอดีคำนั้น
    // ข้อความยาวที่ตัดตามคำได้ (ชื่อโครงการภาษาไทย) ไม่ล้นในการวัดนี้ ช่องจึงกว้างเท่าต้นฉบับเหมือนเดิม
    // min-width ของช่องแม่ที่ถูกรวมกับช่องเศษ (mergeSegmentFills ใน fitInline.ts) ใช้ตัวเดียวกัน
    // ล้างเฉพาะค่าที่ตัวนี้ตั้งเอง ไม่งั้นความกว้างที่รวมไว้หายทุกครั้งที่พิมพ์ แล้วความสูงคิดจากช่องที่แคบลง
    if (el.dataset.wordFit) {
      el.style.minWidth = ''
      delete el.dataset.wordFit
    }
    if (value) {
      const overflow = wordOverflow(el, value)
      if (overflow > 0) {
        // ไม่ให้กว้างเกินย่อหน้า (max-width: 100% ใน paper.css ใช้ขอบเดียวกัน)
        const room = el.closest<HTMLElement>('.gen-p, td')?.clientWidth || Infinity
        // +2 เผื่อที่ให้เคอร์เซอร์ของ textarea ไม่งั้นพิมพ์ต่อท้ายแล้วหักบรรทัดอีก
        const need = Math.min(Math.ceil(el.offsetWidth + overflow) + 2, room)
        if (need > el.offsetWidth) {
          el.style.minWidth = `${need}px`
          el.dataset.wordFit = '1'
        }
      }
    }
    // ล้างความสูงเดิมก่อนวัด ไม่งั้น scrollHeight จะค้างค่าสูงสุดที่เคยเป็น ลบบรรทัดแล้วไม่หดกลับ
    el.style.height = 'auto'
    const nextHeight = el.scrollHeight
    el.style.height = `${nextHeight}px`
    // สูงเกินหนึ่งบรรทัด → จัดขอบบน แล้วดันเนื้อหาด้านล่างลงแบบ Word
    const oneLine =
      parseFloat(getComputedStyle(el).minHeight) ||
      parseFloat(getComputedStyle(el).lineHeight) ||
      nextHeight
    setMultiline(nextHeight > oneLine + 1)
  }, [value, width, asImage])

  if (asImage) {
    const src = value.startsWith('/uploads/')
      ? `/aimentor${value}`
      : value.startsWith('uploads/')
        ? `/aimentor/${value}`
        : value
    return (
      <>
        <button
          type="button"
          className={`paper-fill-image${isLocal ? ' weblocal' : ''}`}
          style={{ width }}
          onClick={() => !isReadonly && setPadOpen(true)}
          aria-label={id}
          title={isReadonly ? 'รูปในช่องนี้' : 'กดเพื่อแก้รูป'}
        >
          <img src={src} alt="" />
        </button>
        {padOpen && (
          <FormImagePad
            title="แก้ไขรูปในเอกสาร"
            projectTitle={projectTitle}
            facultyHint={facultyHint}
            initial={value.startsWith('data:') ? value : undefined}
            onClose={() => setPadOpen(false)}
            onSave={(dataUrl) => {
              onChange(id, dataUrl)
              onCommit?.(id, dataUrl)
              setPadOpen(false)
            }}
          />
        )}
      </>
    )
  }

  return (
    <>
      <textarea
        ref={ref}
        rows={1}
        className={`paper-fill${align === 'left' ? ' left' : ''}${isLocal ? ' weblocal' : ''}${value.trim() ? '' : ' is-empty'}${multiline ? ' is-multiline' : ''}`}
        style={{ width }}
        value={value}
        onChange={(e) => onChange(id, e.target.value)}
        onBlur={(e) => onCommit?.(id, e.target.value)}
        readOnly={isReadonly}
        aria-label={id}
        title={allowImage ? 'ใส่รูป/แผนภาพได้จากแถบเครื่องมือ' : undefined}
      />
    </>
  )
}

export default PaperFill
