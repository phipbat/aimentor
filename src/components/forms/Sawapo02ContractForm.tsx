import { fieldKit, pageStyle } from './fields'
import type { PaperFormProps } from './types'

/**
 * สวพ.02 (แหล่งทุนภายนอก) ขอความอนุเคราะห์จัดทำเอกสารประกอบการทำสัญญาโครงการวิจัย
 * เนื้อหาอยู่ใน 1 หน้า A4 (ไฟล์ต้นฉบับมี 2 หน้าเพราะมีย่อหน้าว่างค้างท้ายไฟล์)
 *
 * กระดาษ 21x29.7cm ขอบ บน1.75 ขวา2.25 ล่าง1.5 ซ้าย2.75 (อ่านจากไฟล์)
 * วงเล็บอธิบายกลางย่อหน้าเป็นข้อความของต้นฉบับเอง ไม่ได้เพิ่มเข้ามา
 */
const PAGE = pageStyle('21cm', '29.7cm', '1.75cm', '2.25cm', '1.5cm', '2.75cm')

function Sawapo02ContractForm(props: PaperFormProps) {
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
        {fill('x_date', '4.4cm')}
      </div>

      <div className="paper-meta">
        <span className="lbl">เรื่อง</span>
        <span style={{ fontWeight: 700 }}>ขอส่งข้อเสนอโครงการวิจัย</span>
      </div>

      <div className="paper-meta" style={{ marginTop: '8pt' }}>
        <span className="lbl" style={{ fontSize: '16pt' }}>เรียน</span>
        <span style={{ fontWeight: 700 }}>คณบดี/ผู้บริหารหน่วยงาน</span>
        {fill('f000', '8cm')}
      </div>

      <p className="paper-body" style={{ textIndent: '1.5cm' }}>
        ตามที่ {fill('f001', '6cm')} (ใส่ชื่อแหล่งทุนภายนอก เช่น
        สำนักงานการวิจัยแห่งชาติ (วช.) หน่วยบริหารและจัดการทุนด้านการพัฒนาระดับพื้นที่(บพท.))
        ได้ประกาศผลการพิจารณาอนุมัติทุนอุดหนุนโครงการวิจัย ภายใต้กรอบการวิจัย{' '}
        {fill('f002', '6.4cm')} ประจำปีงบประมาณ พ.ศ. {fill('f003', '2.2cm')} ซึ่ง
        ผู้ช่วยศาสตราจารย/นาย/นางสาว {fill('f004', '6cm')}{' '}
        ได้รับอนุมัติทุนอุดหนุนโครงการวิจัย เรื่อง “{fill('f005', '8cm')}” งบประมาณรวม{' '}
        {fill('f006', '3.4cm')}บาท ({fill('f007', '5.4cm')}) ระยะเวลาดำเนินโครงการ{' '}
        {fill('f008', '1.8cm')} เดือน ตั้งแต่วันที่ {fill('f009', '1.6cm')} เดือน
        {fill('f010', '3cm')} พ.ศ. 25{fill('f011', '1.2cm')} ถึง วันที่{' '}
        {fill('f012', '1.6cm')} เดือน{fill('f013', '3cm')} พ.ศ. 25
        {fill('f014', '1.2cm')} นั้น
      </p>

      <p className="paper-body">
        ในการนี้ เพื่อเตรียมการรองรับงบประมาณอุดหนุนการวิจัยให้เป็นไปตามคุณสมบัติและเงื่อนไขการรับทุนวิจัย
        เป็นไปด้วยความเรียบร้อย จึงขอความอนุเคราะห์สถาบันวิจัยและพัฒนา
        ดำเนินการจัดทำเอกสารประกอบการจัดทำสัญญาทุนวิจัยของโครงการดังกล่าวข้างต้น
        รายละเอียดตามเอกสารที่แนบมาพร้อมนี้ (เอกสารที่นักวิจัยต้องแนบมาด้วย คือ 1) หนังสือ/ประกาศ
        แจ้งอนุมัติทุนอุดหนุนโครงการวิจัย ไฟล์ข้อเสนอโครงการวิจัย 2) ไฟล์ WORD และ PDF ส่งมายัง อีเมล
        engagement@uru.ac.th )
      </p>

      <p className="paper-body">จึงเรียนมาเพื่อโปรดพิจารณา</p>

      <div className="paper-sign">
        <div>{fill('f015', '6.6cm')}</div>
        <div>({fill('f016', '6cm')})</div>
        <div>ผู้เสนอโครงการวิจัย</div>
      </div>
    </div>
  )
}

export default Sawapo02ContractForm
