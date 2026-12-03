import { fieldKit, pageStyle } from './fields'
import type { PaperFormProps } from './types'

/**
 * สวพ.07 (แหล่งทุนภายนอก) ขอส่ง (ร่าง) รายงานวิจัยฉบับสมบูรณ์ — 1 หน้า A4
 *
 * กระดาษ 21.59x27.94cm ขอบ บน2.5 ขวา2.0 ล่าง2.54 ซ้าย2.54 (อ่านจากไฟล์)
 * บรรทัด "เอกสารแนบ" ต้นฉบับพิมพ์จำนวนเล่มไว้ตายตัวว่า ๒ เล่ม จึงไม่ทำเป็นช่องกรอก
 */
const PAGE = pageStyle('21.59cm', '27.94cm', '2.5cm', '2cm', '2.54cm', '2.54cm')

function Sawapo07DraftForm(props: PaperFormProps) {
  const { fill } = fieldKit(props)

  return (
    <div className="paper-page" style={PAGE}>
      <h1 className="paper-title md">บันทึกข้อความ</h1>

      <div className="paper-meta">
        <span className="lbl">ส่วนราชการ</span>
        <span>คณะ/หน่วยงาน</span>
        {fill('g000', '7cm')}
        <span>โทร. 0000</span>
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
        <span style={{ fontWeight: 700 }}>ขอส่ง (ร่าง) รายงานวิจัยฉบับสมบูรณ์</span>
      </div>

      <div className="paper-meta" style={{ marginTop: '8pt' }}>
        <span className="lbl" style={{ fontSize: '16pt' }}>เรียน</span>
        <span style={{ fontWeight: 700 }}>คณบดี/ผู้บริหารหน่วยงาน</span>
        {fill('f000', '8cm')}
      </div>

      <div className="paper-meta">
        <span className="lbl" style={{ fontSize: '16pt' }}>เอกสารแนบ</span>
        <span style={{ fontWeight: 700 }}>
          ๑. (ร่าง) รายงานวิจัยฉบับสมบูรณ์ จำนวน ๒ เล่ม
        </span>
      </div>

      <p className="paper-body">
        ข้าพเจ้า {fill('f001', '7cm')} ตำแหน่ง {fill('f002', '6cm')}
      </p>
      <p className="paper-body no-indent">
        ขอส่ง (ร่าง) รายงานการวิจัยเรื่อง {fill('f003', '9cm')} งบประมาณ{' '}
        {fill('f004', '3.4cm')} บาท ({fill('f005', '5.4cm')}บาทถ้วน)
        เพื่อให้สถาบันวิจัยและพัฒนาดำเนินการส่ง (ร่าง)
        รายงานวิจัยฉบับสมบูรณ์ให้ผู้ทรงคุณวุฒิประเมินต่อไป
      </p>

      <p className="paper-body">จึงเรียนมาเพื่อโปรดพิจารณา</p>

      <div className="paper-sign">
        <div>{fill('f006', '7cm')}</div>
        <div>({fill('f007', '6.2cm')})</div>
        <div>นักวิจัย</div>
      </div>
    </div>
  )
}

export default Sawapo07DraftForm
