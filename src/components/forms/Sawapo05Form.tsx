import { pageStyle } from './fields'
import type { PaperFormProps } from './types'

/**
 * สวพ. 05 หนังสือขอความอนุเคราะห์โอนเงินโครงการวิจัย งวดที่ 2 (แหล่งทุนภายนอก)
 *
 * หน้ากระดาษเขียนเป็น HTML เองทั้งใบ ไม่ได้เรนเดอร์จากไฟล์ .docx
 * ข้อความและขนาดทุกอย่างคัดมาจากไฟล์ต้นฉบับของ สวพ. โดยตรง
 * (A4 ขอบ บน 1.5cm ที่เหลือ 2.54cm ป้ายกำกับ 20pt เนื้อความ 16pt เยื้อง 2.54cm)
 *
 * รหัสช่องกรอก f000-f020 คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * จึงเขียนค่ากลับลงไฟล์ Word ได้ผ่าน endpoint เดิมโดยไม่ต้องแมปอะไรเพิ่ม
 */
const PAGE = pageStyle('21cm', '29.7cm', '1.5cm', '2.54cm', '2.54cm', '2.54cm')

function Sawapo05Form({ values, onChange, isReadonly }: PaperFormProps) {
  const field = (id: string, width: string, align: 'left' | 'center' = 'center') => (
    <input
      type="text"
      className={`paper-fill ${align === 'left' ? 'left' : ''}`}
      style={{ width }}
      value={values[id] ?? ''}
      onChange={(e) => onChange(id, e.target.value)}
      readOnly={isReadonly}
      aria-label={id}
    />
  )

  return (
    <>
      {/* ---------- หน้า 1 บันทึกข้อความ ---------- */}
      <div className="paper-page" style={PAGE}>
        <h1 className="paper-title">บันทึกข้อความ</h1>

        <div className="paper-meta">
          <span className="lbl">ส่วนราชการ</span>
          <span>คณะ</span>
          {field('g000', '5cm')}
          <span>มหาวิทยาลัยราชภัฏอุตรดิตถ์ โทร.</span>
          {field('x_tel', '2.4cm')}
        </div>

        <div className="paper-meta">
          <span className="lbl">ที่</span>
          {field('g001', '3.4cm')}
          <span>/</span>
          {field('g002', '2.4cm')}
          <span className="grow" />
          <span className="date-lbl">วันที่</span>
          {field('x_date', '6cm')}
        </div>

        <div className="paper-meta">
          <span className="lbl">เรื่อง</span>
          <span>ขอความอนุเคราะห์โอนเงินโครงการวิจัยฯ (สัญญาเลขที่</span>
          {field('x_contract', '3.4cm')}
          <span>)</span>
        </div>

        <div className="paper-meta" style={{ marginTop: '10pt' }}>
          <span className="lbl" style={{ fontSize: '16pt' }}>เรียน</span>
          <span>คณบดีคณะ</span>
          {field('f000', '7cm')}
        </div>

        <p className="paper-body">
          ตามที่ ข้าพเจ้าได้รับอนุมัติทุนอุดหนุนการวิจัยเพื่อดำเนินงานโครงการ “
          {field('f001', '7cm')}” ภายใต้กรอบการวิจัย/แผนงานวิจัย {field('f002', '10cm')}{' '}
          ประจำปีงบประมาณ {field('f003', '2.4cm')} ทุนอุดหนุนการวิจัยที่ได้รับเป็นจำนวนเงินทั้งสิ้น{' '}
          {field('f004', '4cm')} บาท ({field('f005', '5cm')}) นั้น
        </p>

        <p className="paper-body">
          ในการนี้ {field('f006', '9cm')}(ชื่อแหล่งทุนที่โอนงบประมาณมา)
          ได้แจ้งโอนเงินอุดหนุนโครงการวิจัย งวดที่ 2 จำนวนเงิน {field('f007', '4cm')} บาท (
          {field('f008', '4.4cm')}) เข้าบัญชี {field('f009', '7cm')} หมายเลขบัญชี{' '}
          {field('f010', '5.4cm')} เรียบร้อยแล้ว
          เพื่อให้การดำเนินงานตามระบบงบประมาณในการรับทุนวิจัยดังกล่าว เป็นไปตามข้อกำหนดของแหล่งทุน
          จึงขอความอนุเคราะห์ดำเนินการโอนงบประมาณอุดหนุนโครงการวิจัยงวดที่ 2 เข้าบัญชี{' '}
          {field('f011', '7cm')} หมายเลขบัญชี {field('f012', '5cm')} จำนวน {field('f013', '4cm')} บาท
          ({field('f014', '5.4cm')}) เพื่อใช้ในการดำเนินงานโครงการวิจัยฯต่อไป ทั้งนี้
          ขอความอนุเคราะห์ออกใบเสร็จรับเงินในนาม {field('f015', '11cm')} เลขที่ผู้เสียภาษี{' '}
          {field('f016', '4.4cm')} รายละเอียดดังเอกสารที่แนบมาพร้อมนี้
          (1. แนบเอกสารหลักฐานจากแหล่งทุนที่ได้ดำเนินการโอนเงินอุดหนุนโครงการวิจัยให้
          2. แบบสัญญาทุนหน้าชื่อโครงการ/สัญญาโครงการ หนังสือมอบอำนาจ และงวดเงินที่ได้รับในแต่ละงวด)
        </p>

        <p className="paper-body">จึงเรียนมาเพื่อโปรดพิจารณา</p>

        <div className="paper-sign">
          <div>{field('f017', '6.6cm')}</div>
          <div>({field('f018', '6cm')})</div>
          <div>หัวหน้าโครงการวิจัย</div>
        </div>
      </div>

      {/* ---------- หน้า 2 ใบสำคัญรับเงิน ---------- */}
      <div className="paper-page" style={PAGE}>
        <h2 className="paper-title sm">มหาวิทยาลัยราชภัฏอุตรดิตถ์</h2>
        <h2 className="paper-title sm">ใบสำคัญรับเงิน</h2>

        <p className="paper-body no-indent paper-right" style={{ marginTop: '18pt' }}>
          วันที่ {field('g004', '1.8cm')} เดือน {field('g005', '3.4cm')} พ.ศ.{' '}
          {field('g006', '2cm')}
        </p>

        <p className="paper-body no-indent">
          ข้าพเจ้า {field('g007', '8cm')} เลขประจำตัวประชาชน {field('g008', '6cm')}
        </p>
        <p className="paper-body no-indent">
          อยู่บ้านเลขที่ {field('g009', '2.6cm')} ถนน {field('g010', '3.4cm')} ตำบล{' '}
          {field('g011', '3.4cm')} อำเภอ {field('g012', '3.4cm')} จังหวัด{' '}
          {field('g013', '3.6cm')}
        </p>
        <p className="paper-body no-indent">
          ได้รับเงินจาก มหาวิทยาลัยราชภัฏอุตรดิตถ์ ดังรายการต่อไปนี้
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
              <td>
                เงินอุดหนุนโครงการวิจัย งวดที่ 2 (สัญญาเลขที่ {field('f019', '3.4cm')})
                <br />
                โครงการ “{field('f020', '11cm')}”
              </td>
              <td className="num">{field('x_r_baht', '2.6cm')}</td>
              <td className="num">{field('x_r_satang', '2cm')}</td>
            </tr>
            <tr>
              <td style={{ textAlign: 'right', fontWeight: 700 }}>รวมเงินทั้งสิ้น</td>
              <td className="num">{field('x_r_total_baht', '2.6cm')}</td>
              <td className="num">{field('x_r_total_satang', '2cm')}</td>
            </tr>
          </tbody>
        </table>

        <p className="paper-body no-indent paper-center" style={{ marginTop: '10pt' }}>
          จำนวนเงิน {field('g014', '7cm')} บาท ({field('g016', '5cm')})
        </p>

        <div className="paper-sign" style={{marginTop: '30pt'}}>
          <div>ลงชื่อ {field('g017', '6cm')} ผู้รับเงิน</div>
          <div>ชื่อ-สกุลตัวบรรจง ({field('g018', '5.4cm')})</div>
        </div>

        <div className="paper-sign" style={{marginTop: '22pt'}}>
          <div>ลงชื่อ {field('g020', '6cm')} ผู้จ่ายเงิน</div>
          <div>ชื่อ-สกุลตัวบรรจง ({field('g021', '5.4cm')})</div>
        </div>
      </div>
    </>
  )
}

export default Sawapo05Form
