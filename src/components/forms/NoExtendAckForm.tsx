import { fieldKit, pageStyle } from './fields'
import type { PaperFormProps } from './types'

/**
 * ฟอร์มรับทราบนโยบายการไม่ขยายเวลา ครั้งที่ ๒ (ทุน FF) — 1 หน้า
 *
 * กระดาษ 21.59x27.94cm ขอบ 2.54cm ทุกด้าน (อ่านจากไฟล์)
 *
 * หมายเหตุ ไฟล์ต้นฉบับพิมพ์คำว่า "บันทึกข้อความ" ซ้ำสองครั้งคั่นด้วยแท็บในบรรทัดเดียวกัน
 * ซึ่งเป็นความผิดพลาดของไฟล์ต้นฉบับเอง หน้านี้จึงแสดงครั้งเดียวตามที่ควรจะเป็น
 */
const PAGE = pageStyle('21.59cm', '27.94cm', '2.54cm', '2.54cm', '2.54cm', '2.54cm')

function NoExtendAckForm(props: PaperFormProps) {
  const { fill } = fieldKit(props)

  return (
    <div className="paper-page" style={PAGE}>
      <h1 className="paper-title">บันทึกข้อความ</h1>

      <div className="paper-meta">
        <span className="lbl">ส่วนราชการ</span>
        {fill('x_org', '11cm', 'left')}
      </div>

      <div className="paper-meta">
        <span className="lbl">ที่</span>
        {fill('g001', '3.4cm')}
        <span>/๒๕๖๗</span>
        <span className="grow" />
        <span className="date-lbl">วันที่</span>
        {fill('t000', '4.4cm')}
      </div>

      <div className="paper-meta">
        <span className="lbl">เรื่อง</span>
        <span style={{ fontWeight: 700 }}>รับทราบนโยบายการไม่ขยายเวลา ครั้งที่ ๒</span>
      </div>

      <div className="paper-meta" style={{ marginTop: '8pt' }}>
        <span className="lbl" style={{ fontSize: '16pt' }}>เรียน</span>
        <span style={{ fontWeight: 700 }}>
          รองอธิการบดี รองศาสตราจารย์ ดร.เจษฎา มิ่งฉาย
        </span>
      </div>

      <p className="paper-body" style={{ textIndent: '2.5cm' }}>
        ข้าพเจ้า {fill('f000', '7.4cm')} หัวหน้าโครงการวิจัยเรื่อง {fill('f001', '8cm')}{' '}
        รับทราบนโยบายการไม่ขยายเวลาครั้งที่ ๒ ทุนสนับสนุนงานวิจัยมูลฐาน (Fundamental Fund)
        ประจำปีงบประมาณ พ.ศ. ๒๕๖๗
        และจะดำเนินการส่งผลผลิตตามคำรับรองให้แล้วเสร็จตามกำหนดระยะเวลาที่ขอขยายครั้งที่ ๑ ไว้
      </p>

      <div className="paper-sign" style={{marginTop: '48pt'}}>
        <div>ลงชื่อ {fill('f002', '6cm')}</div>
        <div>({fill('f003', '6.4cm')})</div>
        <div>
          วันที่ {fill('f004', '1.6cm')}/{fill('f005', '2.2cm')}/{fill('f006', '2.2cm')}
        </div>
      </div>
    </div>
  )
}

export default NoExtendAckForm
