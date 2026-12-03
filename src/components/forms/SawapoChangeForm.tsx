import { fieldKit, pageStyle } from './fields'
import type { PaperFormProps } from './types'

/**
 * ขอเปลี่ยนแปลงการดำเนินงานวิจัย — 1 หน้า A4
 *
 * ไฟล์ต้นฉบับสองใบนี้ข้อความเหมือนกันทุกตัวอักษร ต่างกันบรรทัดเดียวคือตำแหน่งผู้ลงนาม
 *   สวพ.09 (ทุนภายใน / FF)  ลงท้ายว่า "หัวหน้าโครงการวิจัย"
 *   สวพ.11 (ทุนภายนอก)      ลงท้ายว่า "นักวิจัย"
 * จึงใช้หน้ากระดาษเดียวกัน ส่งบทบาทเข้ามาแทนที่จะเขียนซ้ำสองไฟล์
 *
 * กระดาษ 21.59x27.94cm ขอบ บน1.75 ขวา2.0 ล่าง0.75 ซ้าย2.54 (อ่านจากไฟล์)
 * ข้อ ๒ กับ ๓ ต้นฉบับพิมพ์วงเล็บว่างไว้เฉย ๆ ไม่มีจุดยึดให้เขียนกลับ
 * จึงเป็นช่องเฉพาะบนเว็บ (x_) ส่วนข้อ ๑ กับ ๔ เขียนกลับลงไฟล์ได้
 */
const PAGE = pageStyle('21.59cm', '27.94cm', '1.75cm', '2cm', '0.75cm', '2.54cm')

function ChangeForm({ role, ...props }: PaperFormProps & { role: string }) {
  const { fill, tick } = fieldKit(props)

  return (
    <div className="paper-page" style={PAGE}>
      <h1 className="paper-title md">บันทึกข้อความ</h1>

      <div className="paper-meta">
        <span className="lbl">ส่วนราชการ</span>
        <span>คณะ/หน่วยงาน</span>
        {fill('g000', '7cm')}
        <span>โทร.</span>
        {fill('x_tel', '2.6cm')}
      </div>

      <div className="paper-meta" style={{ fontSize: '18pt' }}>
        <span className="lbl" style={{ fontSize: '18pt' }}>ที่</span>
        {fill('g001', '2.6cm')}
        <span>/</span>
        {fill('g002', '2.2cm')}
        <span className="grow" />
        <span className="date-lbl" style={{ fontSize: '18pt' }}>วันที่</span>
        {fill('t000', '5cm')}
      </div>

      <div className="paper-meta" style={{ fontSize: '18pt' }}>
        <span className="lbl" style={{ fontSize: '18pt' }}>เรื่อง</span>
        <span style={{ fontWeight: 700 }}>ขอเปลี่ยนแปลงการดำเนินงานวิจัย</span>
      </div>

      <div className="paper-meta" style={{ marginTop: '8pt' }}>
        <span className="lbl" style={{ fontSize: '16pt' }}>เรียน</span>
        <span style={{ fontWeight: 700 }}>คณบดี/ผู้บริหารหน่วยงาน</span>
        {fill('f000', '8cm')}
      </div>

      <p className="paper-body">
        ข้าพเจ้า {fill('f001', '6cm')} ตำแหน่ง {fill('f002', '5cm')}{' '}
        ได้รับการสนับสนุนงบประมาณทำวิจัยเรื่อง {fill('f003', '9cm')} จำนวน{' '}
        {fill('f004', '3.4cm')} บาท ({fill('f005', '6cm')}บาทถ้วน) ข้าพเจ้ามีความประสงค์ดังนี้
      </p>

      <p className="paper-choice">
        ({tick('g004')}) ๑. ขอยกเลิกการดำเนินงานวิจัยและการรับทุนวิจัย
      </p>
      <p className="paper-choice">
        ({tick('x_opt2')}) ๒. ขอเปลี่ยนแปลงหัวหน้าโครงการวิจัยเป็น {fill('f006', '8cm')}
      </p>
      <p className="paper-choice">
        ({tick('x_opt3')}) ๓. ขอเปลี่ยนแปลงชื่อโครงการวิจัยเป็น {fill('f007', '8.4cm')}
      </p>
      <p className="paper-choice cont">{fill('f008', '14cm', 'left')}</p>
      <p className="paper-choice">
        ({tick('g005')}) ๔. ขอเปลี่ยนแปลงผู้ร่วมโครงการวิจัย จาก
      </p>
      <p className="paper-choice cont">
        {fill('f009', '5.4cm')} สัดส่วนงานวิจัย {fill('f010', '2.4cm')} เป็น{' '}
        {fill('f011', '4.4cm')}
      </p>
      <p className="paper-choice cont">
        {fill('f012', '5.4cm')} สัดส่วนงานวิจัย {fill('f013', '2.4cm')} เป็น{' '}
        {fill('f014', '4.4cm')}
      </p>
      <p className="paper-choice cont">
        เหตุผลในการขอยกเลิก/เปลี่ยนแปลง {fill('f015', '8cm')}
      </p>
      <p className="paper-choice cont">{fill('f016', '14cm', 'left')}</p>
      <p className="paper-choice cont">{fill('f017', '14cm', 'left')}</p>

      <p className="paper-body">จึงเรียนมาเพื่อโปรดพิจารณา</p>

      <div className="paper-sign">
        <div>{fill('f018', '7cm')}</div>
        <div>({fill('f019', '6.2cm')})</div>
        <div>{role}</div>
      </div>
    </div>
  )
}

export function Sawapo09ChangeForm(props: PaperFormProps) {
  return <ChangeForm {...props} role="หัวหน้าโครงการวิจัย" />
}

export function Sawapo11ChangeForm(props: PaperFormProps) {
  return <ChangeForm {...props} role="นักวิจัย" />
}
