import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * ใบสำคัญรับเงิน (ทุน FF)
 *
 * สร้างจากไฟล์ ใบสำคัญรับเงิน FF.docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ 5e1c8d19b988 — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21x29.7cm ขอบ บน2.54cm ขวา2.54cm ล่าง1.43cm ซ้าย2.54cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21cm', '29.7cm', '2.54cm', '2.54cm', '1.43cm', '2.54cm', '16pt')

function ReceiptFFForm(props: PaperFormProps) {
  const { fill } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <p data-wp="1" data-pi="0" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.54', fontSize: '16pt', position: 'relative' }}><img src='/aimentor/form-images/ReceiptFFForm/image1.png' alt="" style={{ position: 'absolute', width: '2.07cm', height: '2.58cm', left: '50%', marginLeft: '-1.03cm', top: '-1.65cm' }} /></p>
        <p data-wp="1" data-pi="1" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'มหาวิทยาลัยราชภัฏอุตรดิตถ์'}</p>
        <p data-wp="1" data-pi="2" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'ใบสำคัญรับเงิน'}</p>
        <p data-wp="1" data-pi="3" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="1" data-pi="4" className="gen-p" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{'วันที่'}{fill('f000', '1.55cm')}{'เดือน'}{fill('f001', '3.38cm')}{'พ.ศ'}{fill('f002', '1.27cm')}{' '}</p>
        <p data-wp="1" data-pi="5" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ข้าพเจ้า'}{fill('f003', '4.57cm')}{'อยู่บ้านเลขที่'}{fill('f004', '1.37cm')}{'หมู่ที่'}{fill('f005', '1.37cm')}{'ตำบล/แขวง'}{fill('f006', '1.46cm')}{'อำเภอ/เขต'}{fill('f007', '2.29cm')}{'จังหวัด'}{fill('f008', '1.83cm')}{'รหัสไปรษณีย์'}{fill('f009', '1.37cm')}{'เบอร์โทรศัพท์'}{fill('f010', '3.57cm')}{' ได้รับเงินจากกองทุนส่งเสริมวิทยาศาสตร์ วิจัยและนวัตกรรม (ววน.) ปีงบประมาณ พ.ศ'}{fill('f011', '3.29cm')}{' ของมหาวิทยาลัยราชภัฏอุตรดิตถ์ ดังรายการต่อไปนี้'}</p>
        <p data-wp="1" data-pi="6" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <table data-wp="1" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '74.99%' }} />
            <col style={{ width: '16.36%' }} />
            <col style={{ width: '8.66%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th rowSpan={2}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รายละเอียด'}</p>
              </th>
              <th colSpan={2}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'จำนวนเงิน'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'บาท'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'สต.'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '15pt' }}><span style={{ fontSize: '16pt' }}>{'เงินทุนวิจัย งวดที่ '}</span>{fill('f012', '0.74cm')}<span style={{ fontSize: '16pt' }}>{' ('}</span>{fill('f013', '0.42cm')}<span style={{ fontSize: '16pt' }}>{')\nเรื่อง : '}</span>{fill('f014', '6.27cm', 'left')}{fill('f014_s2', '2.82cm')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c000', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c001', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รวมเงินทั้งสิ้น'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c002', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c003', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="1" data-pi="19" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="20" className="gen-p" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{'จำนวนเงิน'}{fill('f015', '2.93cm')}{'บาท ('}{fill('f016', '3.02cm')}{')'}</p>
        <p data-wp="1" data-pi="21" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="22" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="23" className="gen-p" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{'ลงชื่อ'}{fill('f017', '4.57cm')}{'ผู้รับเงิน'}</p>
        <p data-wp="1" data-pi="24" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'                                                                         ('}{fill('f018', '4.30cm')}{')'}</p>
        <p data-wp="1" data-pi="25" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="26" className="gen-p gen-blank" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="27" className="gen-p" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{'ลงชื่อ'}{fill('f019', '5.30cm')}{'ผู้จ่ายเงิน'}</p>
        <p data-wp="1" data-pi="28" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'                                                                ('}{fill('f020', '5.30cm')}{')'}</p>
        <p data-wp="1" data-pi="29" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="30" className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'*** หมายเหตุ : โปรดแนบสำเนาบัตรประจำตัวประชาชน และสำเนาหน้าบัญชีธนาคารของท่านมาพร้อมเอกสารนี้'}</p>
      </div>
    </>
  )
}

export default ReceiptFFForm
