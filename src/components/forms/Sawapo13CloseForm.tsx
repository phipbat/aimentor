import { fieldKit, pageStyle } from './fields'
import type { PaperFormProps } from './types'

/**
 * สวพ.13 (แหล่งทุนภายนอก) ขอปิดโครงการวิจัย และขอปิดบัญชีโครงการวิจัย
 * เนื้อหาอยู่ใน 1 หน้า A4 (ไฟล์ต้นฉบับมี 2 หน้าเพราะมีย่อหน้าว่างค้างท้ายไฟล์)
 *
 * กระดาษ 21x29.7cm ขอบ บน1.25 ขวา2.54 ล่าง1.0 ซ้าย2.54 (อ่านจากไฟล์)
 */
const PAGE = pageStyle('21cm', '29.7cm', '1.25cm', '2.54cm', '1cm', '2.54cm')

function Sawapo13CloseForm(props: PaperFormProps) {
  const { fill } = fieldKit(props)

  return (
    <div className="paper-page" style={PAGE}>
      <h1 className="paper-title">บันทึกข้อความ</h1>

      <div className="paper-meta">
        <span className="lbl">ส่วนราชการ</span>
        <span>คณะ</span>
        {fill('g000', '5.4cm')}
        <span>มหาวิทยาลัยราชภัฏอุตรดิตถ์ โทร.0000</span>
      </div>

      <div className="paper-meta">
        <span className="lbl">ที่</span>
        {fill('g001', '3cm')}
        <span>/</span>
        {fill('g002', '2.4cm')}
        <span className="grow" />
        <span className="date-lbl">วันที่</span>
        {fill('t000', '4.4cm')}
      </div>

      <div className="paper-meta">
        <span className="lbl">เรื่อง</span>
        <span style={{ fontWeight: 700 }}>ขอความอนุเคราะห์ออกหนังสือปิดโครงการวิจัย</span>
      </div>

      <div className="paper-meta" style={{ marginTop: '8pt' }}>
        <span className="lbl" style={{ fontSize: '16pt' }}>เรียน</span>
        <span style={{ fontWeight: 700 }}>คณบดี/ผู้บริหารหน่วยงาน</span>
        {fill('f000', '8cm')}
      </div>

      <p className="paper-body" style={{ textIndent: '1.27cm' }}>
        อ้างถึงหนังสือ {fill('f001', '5cm')} ที่ {fill('f002', '3.4cm')} ลงวันที่{' '}
        {fill('f003', '3.4cm')} เรื่อง {fill('f004', '6cm')} โครงการเรื่อง{' '}
        {fill('f005', '7cm')} (ชื่อแหล่งทุน){fill('f006', '5cm')}{' '}
        ได้อนุมัติทุนอุดหนุนการทุนอุดหนุนการวิจัย ประจำปีงบประมาณ {fill('f007', '2.4cm')}{' '}
        งบประมาณที่ได้รับรวมทั้งสิ้น {fill('f008', '3.4cm')} บาท ({fill('f009', '5.4cm')}){' '}
        ซึ่งมีระยะเวลาดำเนินงานวิจัยตามสัญญา {fill('f010', '1.8cm')} เดือน ตั้งแต่วันที่{' '}
        {fill('f011', '1.6cm')} เดือน {fill('f012', '3cm')} พ.ศ. {fill('f013', '1.8cm')} ถึง วันที่{' '}
        {fill('f014', '1.6cm')} เดือน {fill('f015', '3cm')} พ.ศ. {fill('f016', '1.8cm')} ทั้งนี้{' '}
        {fill('f017', '5cm')}(ชื่อแหล่งทุน) ได้พิจารณารายงานฉบับสมบูรณ์และผลผลิตเป็นไปตามสัญญา
        จึงขออนุมัติสิ้นสุดสัญญาและขอให้มหาวิทยาลัยราชภัฏอุตรดิตถ์สรุปรายงานการเงินโครงการวิจัย/
        ปิดบัญชีโครงการวิจัย ภายใน 30 วัน หลังจากได้รับอนุมัติสิ้นสุดสัญญา นั้น
      </p>

      <p className="paper-body">
        ในการนี้ เพื่อให้การดำเนินโครงการดังกล่าวเป็นไปด้วยความเรียบร้อย และตามเงื่อนไข
        ของแหล่งทุน จึงขอความอนุเคราะห์สถาบันวิจัยและพัฒนา ดังต่อไปนี้
      </p>

      <p className="paper-body">
        1. ขอความอนุเคราะห์หนังสือปิดโครงการวิจัยหรือสิ้นสุดสัญญา โครงการวิจัยฯ สัญญาเลขที่
        {fill('f018', '4.4cm')} จำนวน 1 ฉบับ
      </p>
      <p className="paper-body">2. ขอความอนุเคราะห์หนังสือปิดบัญชีโครงการวิจัย จำนวน 1 ฉบับ</p>

      <p className="paper-body no-indent">
        รายละเอียดตามเอกสารที่แนบมาพร้อมนี้ (1. นักวิจัยแนบเอกสารของแหล่งทุนที่ได้แจ้งมายังนักวิจัย
        เรื่อง การปิดโครงการวิจัย/การสิ้นสุดโครงการ และ 2. นักวิจัยแนบสำเนาสมุดบัญชีของโครงการวิจัย
        จำนวน 1 ฉบับ พร้อมลงนามสำเนาถูกต้อง)
      </p>

      <p className="paper-body">จึงเรียนมาเพื่อโปรดพิจารณา</p>

      <div className="paper-sign">
        <div>{fill('f019', '6.6cm')}</div>
        <div>({fill('f020', '6cm')})</div>
        <div>หัวหน้าโครงการวิจัย</div>
      </div>
    </div>
  )
}

export default Sawapo13CloseForm
