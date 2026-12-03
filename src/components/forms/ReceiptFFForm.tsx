import { fieldKit, pageStyle } from './fields'
import type { PaperFormProps } from './types'

/**
 * ใบสำคัญรับเงิน (ทุน FF) — 1 หน้า A4
 *
 * กระดาษ 21x29.7cm ขอบ บน2.54 ขวา2.54 ล่าง1.43 ซ้าย2.54 (อ่านจากไฟล์)
 * ช่องจำนวนเงินในตารางต้นฉบับเว้นว่างไว้ทั้งช่อง ไม่มีจุดไข่ปลาให้ยึด
 * จึงเป็นช่องเฉพาะบนเว็บ (x_) เขียนกลับลงไฟล์ Word ไม่ได้
 */
const PAGE = pageStyle('21cm', '29.7cm', '2.54cm', '2.54cm', '1.43cm', '2.54cm')

function ReceiptFFForm(props: PaperFormProps) {
  const { fill } = fieldKit(props)

  return (
    <div className="paper-page" style={PAGE}>
      <h2 className="paper-title sm" style={{ fontSize: '20pt' }}>
        มหาวิทยาลัยราชภัฏอุตรดิตถ์
      </h2>
      <h2 className="paper-title sm" style={{ fontSize: '20pt' }}>
        ใบสำคัญรับเงิน
      </h2>

      <p className="paper-body no-indent paper-right" style={{ marginTop: '18pt' }}>
        วันที่ {fill('f000', '2.2cm')} เดือน {fill('f001', '3.4cm')} พ.ศ {fill('f002', '2.2cm')}
      </p>

      <p className="paper-body">
        ข้าพเจ้า {fill('f003', '7cm')} อยู่บ้านเลขที่ {fill('f004', '2.4cm')} หมู่ที่{' '}
        {fill('f005', '1.6cm')} ตำบล/แขวง {fill('f006', '3.4cm')} อำเภอ/เขต{' '}
        {fill('f007', '3.4cm')} จังหวัด {fill('f008', '3.4cm')} รหัสไปรษณีย์{' '}
        {fill('f009', '2.4cm')} เบอร์โทรศัพท์ {fill('f010', '3.4cm')}{' '}
        ได้รับเงินจากกองทุนส่งเสริมวิทยาศาสตร์ วิจัยและนวัตกรรม (ววน.) ปีงบประมาณ พ.ศ
        {fill('f011', '2.2cm')} ของมหาวิทยาลัยราชภัฏอุตรดิตถ์ ดังรายการต่อไปนี้
      </p>

      <table className="paper-table">
        <thead>
          <tr>
            <th rowSpan={2}>รายละเอียด</th>
            <th colSpan={2}>จำนวนเงิน</th>
          </tr>
          <tr>
            <th className="num">บาท</th>
            <th className="num">สต.</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ height: '3.6cm' }}>
              เงินทุนวิจัย งวดที่ {fill('f012', '2.2cm')} ({fill('f013', '4.4cm')})
              <br />
              เรื่อง : {fill('f014', '8.4cm')}
            </td>
            <td className="num">{fill('x_baht', '2.6cm')}</td>
            <td className="num">{fill('x_satang', '2cm')}</td>
          </tr>
          <tr>
            <td style={{ textAlign: 'center', fontWeight: 700 }}>รวมเงินทั้งสิ้น</td>
            <td className="num">{fill('x_total_baht', '2.6cm')}</td>
            <td className="num">{fill('x_total_satang', '2cm')}</td>
          </tr>
        </tbody>
      </table>

      <p className="paper-body no-indent paper-right" style={{ marginTop: '10pt' }}>
        จำนวนเงิน {fill('f015', '5.4cm')} บาท ({fill('f016', '5.4cm')})
      </p>

      <div className="paper-sign" style={{marginTop: '28pt'}}>
        <div>ลงชื่อ {fill('f017', '6cm')} ผู้รับเงิน</div>
        <div>({fill('f018', '5.4cm')})</div>
      </div>

      <div className="paper-sign" style={{marginTop: '22pt'}}>
        <div>ลงชื่อ {fill('f019', '6cm')} ผู้จ่ายเงิน</div>
        <div>({fill('f020', '5.4cm')})</div>
      </div>

      <p className="paper-note" style={{ marginTop: '18pt' }}>
        *** หมายเหตุ : โปรดแนบสำเนาบัตรประจำตัวประชาชน และสำเนาหน้าบัญชีธนาคารของท่านมาพร้อมเอกสารนี้
      </p>
    </div>
  )
}

export default ReceiptFFForm
