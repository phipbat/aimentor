import { fieldKit, pageStyle } from './fields'
import type { PaperFormProps } from './types'

/**
 * สวพ.12 (แหล่งทุนภายนอก) หนังสือแจ้งโอนเงินอุดหนุนสถาบัน 10% ของโครงการวิจัย
 * เนื้อหาอยู่ใน 1 หน้า A4 (ไฟล์ต้นฉบับมี 2 หน้าเพราะมีย่อหน้าว่างค้างท้ายไฟล์)
 *
 * กระดาษ 21x29.7cm ขอบ บน1.25 ขวา2.54 ล่าง1.0 ซ้าย2.54 (อ่านจากไฟล์)
 * ย่อหน้า "บัดนี้..." ต้นฉบับพิมพ์เป็นตัวหนาทั้งย่อหน้า จึงคงไว้ตามนั้น
 */
const PAGE = pageStyle('21cm', '29.7cm', '1.25cm', '2.54cm', '1cm', '2.54cm')

function Sawapo12TransferForm(props: PaperFormProps) {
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
        <span style={{ fontWeight: 700 }}>แจ้งโอนเงินอุดหนุนสถาบันของโครงการวิจัยฯ</span>
      </div>

      <div className="paper-meta" style={{ marginTop: '8pt' }}>
        <span className="lbl" style={{ fontSize: '16pt' }}>เรียน</span>
        <span style={{ fontWeight: 700 }}>คณบดี/ผู้บริหารหน่วยงาน</span>
        {fill('f000', '8cm')}
      </div>

      <p className="paper-body" style={{ textIndent: '1.27cm' }}>
        ตามที่ {fill('f001', '6cm')}(ชื่อหัวหน้าโครงการ) ตำแหน่ง {fill('f002', '5cm')} สังกัดคณะ
        {fill('f003', '5.4cm')} มหาวิทยาลัยราชภัฏอุตรดิตถ์ ได้รับเงินอุดหนุนจาก
        {fill('f004', '6cm')} ประจำปีงบประมาณ {fill('f005', '2.4cm')} โครงการวิจัยเรื่อง “
        {fill('f006', '8.4cm')}” งบประมาณที่ได้รับรวมทั้งสิ้น {fill('f007', '3.4cm')} บาท (
        {fill('f008', '5.4cm')}) นั้น
      </p>

      <p className="paper-body" style={{ fontWeight: 700 }}>
        บัดนี้ โครงการวิจัยดังกล่าวได้ส่งผลการดำเนินงานวิจัยให้กับแหล่งทุนและได้รับเงินสนับสนุน
        งวดสุดท้ายพร้อมด้วยเงินอุดหนุนสถาบัน 10% ตามสัญญาทุนวิจัยเลขที่ {fill('f009', '4.4cm')}{' '}
        โดยนักวิจัยได้ดำเนินการโอนเงินอุดหนุนสถาบัน 10% เป็นจำนวนเงิน {fill('f010', '3.4cm')} บาท (
        {fill('f011', '5.4cm')}) ตามสัญญาทุนวิจัยให้กับมหาวิทยาลัยราชภัฏอุตรดิตถ์เรียบร้อยแล้ว
        ทั้งนี้ เพื่อเป็นการปฏิบัติตามประกาศหลักเกณฑ์การเก็บค่าธรรมเนียมที่ได้รับเงินอุดหนุนงานวิจัย
        และโครงการบริการวิชาการจากแหล่งทุนภายนอก พ.ศ. ๒๕๖๔
        และดำเนินงานตามระบบงบประมาณในการรับทุนวิจัยเป็นไปตามข้อกำหนดของแหล่งทุน
        จึงขอแจ้งโอนเงินอุดหนุนสถาบันของโครงการวิจัยฯ รายละเอียดตามเอกสารที่แนบมาพร้อมนี้
        (นักวิจัยแนบ สำเนาเอกสารใบเขียวที่ได้รับจากมหาวิทยาลัยการจ่ายเงินอุดหนุนสถาบัน 10%
        มาจำนวน 1 ฉบับ พร้อมลงนามสำเนาถูกต้อง)
      </p>

      <p className="paper-body">จึงเรียนมาเพื่อโปรดพิจารณา</p>

      <div className="paper-sign">
        <div>{fill('f012', '6.6cm')}</div>
        <div>({fill('f013', '6cm')})</div>
        <div>หัวหน้าโครงการวิจัย</div>
      </div>
    </div>
  )
}

export default Sawapo12TransferForm
