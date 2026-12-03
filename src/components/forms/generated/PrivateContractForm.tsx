import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * แบบฟอร์มขอทำสัญญาวิจัย (ทุนส่วนตัว)
 *
 * สร้างจากไฟล์ แบบฟอร์มขอทำสัญญาวิจัย (ทุนส่วนตัว).docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ 1dd6a3f36577 — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21x29.7cm ขอบ บน2.54cm ขวา2.54cm ล่าง2.54cm ซ้าย2.54cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21cm', '29.7cm', '2.54cm', '2.54cm', '2.54cm', '2.54cm', '16pt')

function PrivateContractForm(props: PaperFormProps) {
  const { fill } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <p data-wp="1" data-pi="0" className="gen-p" style={{ marginTop: '26pt', marginBottom: '3pt', lineHeight: '21pt', fontSize: '29pt', fontWeight: 700, position: 'relative', isolation: 'isolate' }}><img src='/aimentor/form-images/PrivateContractForm/image2.png' alt="" style={{ position: 'absolute', width: '1.36cm', height: '1.5cm', left: '-0.01cm', top: '-0.92cm', zIndex: -1 }} /><span style={{ display: 'inline-block', width: '6.35cm' }} />{'บันทึกข้อความ'}</p>
        <p data-wp="1" data-pi="1" className="gen-p has-rule" style={{ lineHeight: '1.33', fontSize: '20pt', fontWeight: 700, position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '2.33cm', top: '0.66cm', width: '13.65cm' }} />{'ส่วนราชการ'}<span style={{ fontSize: '16pt' }}>{'  '}</span></p>
        <p data-wp="1" data-pi="2" className="gen-p has-rule" style={{ lineHeight: '1.33', fontSize: '20pt', fontWeight: 700, position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '0.32cm', top: '0.67cm', width: '7.62cm' }} />
        <span className="gen-rule" style={{ position: 'absolute', left: '8.79cm', top: '0.68cm', width: '7.2cm' }} />{'ที่  '}{fill('g000', '7.31cm', 'left')}{'วันที่'}{fill('t000', '7.17cm', 'left')}</p>
        <p data-wp="1" data-pi="3" className="gen-p has-rule" style={{ textIndent: '-1.25cm', paddingLeft: '1.25cm', marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '0.93cm', top: '0.69cm', width: '15.04cm' }} /><span style={{ fontSize: '20pt', fontWeight: 700 }}>{'เรื่อง  '}</span>{'ขออนุเคราะห์จัดทำสัญญาดำเนินโครงการวิจัยโดยใช้งบประมาณส่วนตัว ประจำปี '}{fill('f000', '2.83cm')}</p>
        <p data-wp="1" data-pi="4" className="gen-p" style={{ textAlign: 'justify', textIndent: '-1.27cm', paddingLeft: '1.27cm', marginTop: '6pt', marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'เรียน'}</span>{'  ผู้อำนวยการสถาบันวิจัยและพัฒนา'}</p>
        <p data-wp="1" data-pi="5" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตามที่'}{fill('f001', '1.27cm')}{' (นักวิจัย)'}{fill('f002', '2.47cm')}{' มีความประสงค์ดำเนินโครงการวิจัย ประจำปี '}{fill('f003', '1.27cm')}{' โดยใช้งบประมาณส่วนตัว เรื่อง'}{fill('f004', '9.69cm', 'left')}{'\n'}{fill('f005', '7.84cm', 'left')}{'นั้น'}</p>
        <p data-wp="1" data-pi="6" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'บัดนี้ทางคณะ'}{fill('f006', '3.57cm')}{' ได้มมีมติเห็นชอบในการอนุมัติข้อเสนอโครงการดังกล่าว ผ่านหน่วยจัดการงานวิจัยระดับคณะแล้ว และเพื่อให้การดำเนินงานดังกล่าวเป็นไปด้วยความเรียบร้อยและบรรลุวัตถุประสงค์ คณะ'}{fill('f007', '3.84cm')}{'จึงขอความอนุเคราะห์สถาบันวิจัยและพัฒนาจัดทำสัญญาดำเนินโครงการวิจัย ตามประกาศมหาวิทยาลัยราชภัฏอุตรดิตถ์ เรื่อง ภาระงานขั้นต่ำของคณาจารย์ประจำ พ.ศ. ๒๕๖๖ โดยใช้งบประมาณส่วนตัว ประจำปี '}{fill('f008', '1.27cm')}{' เป็นงบประมาณทั้งสิ้น'}{fill('f009', '1.27cm')}{'บาท ('}{fill('f010', '2.38cm')}{'บาทถ้วน)  ระยะเวลา'}{fill('f011', '1.27cm')}{' (ปี/เดือน) โดยเบิกจ่ายจากงบประมาณส่วนตัวของนักวิจัยตามข้อเสนอโครงการที่แนบมาพร้อมกันนี้  '}</p>
        <p data-wp="1" data-pi="7" className="gen-p" style={{ textAlign: 'justify', textIndent: '2.5cm', marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }}>{' จึงเรียนมาเพื่อโปรดพิจารณา '}</p>
        <p data-wp="1" data-pi="8" className="gen-p gen-blank" style={{ textAlign: 'justify', marginTop: '6pt', marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="9" className="gen-p gen-blank" style={{ textAlign: 'justify', marginTop: '6pt', marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="10" className="gen-p" style={{ textIndent: '1.65cm', paddingLeft: '6.35cm', lineHeight: '1.33', fontSize: '16pt' }}>{'   ('}{fill('f012', '4.30cm')}{')'}</p>
        <p data-wp="1" data-pi="11" className="gen-p" style={{ textIndent: '1.98cm', paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '4.52cm' }} />{'         '}{fill('f013', '5.94cm')}</p>
        <p data-wp="1" data-section-end="1" data-pi="12" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="13" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รายชื่อโครงการวิจัย / บริการวิชาการ โดยใช้งบประมาณส่วนตัว ประจำปี '}{fill('f014', '1.27cm')}</p>
        <p data-wp="2" data-pi="14" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'(นักวิจัย)'}{fill('f015', '5.95cm')}</p>
        <p data-wp="2" data-pi="15" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }} />
        <table data-wp="2" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '10.94%' }} />
            <col style={{ width: '42.19%' }} />
            <col style={{ width: '29.68%' }} />
            <col style={{ width: '17.18%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ลำดับที่'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'นักวิจัย'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ตำแหน่ง'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'สัดส่วน'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c000', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c001', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c002', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c003', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c004', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c005', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c006', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c007', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c008', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c009', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c010', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c011', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c012', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c013', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c014', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c015', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c016', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c017', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c018', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c019', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c020', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c021', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c022', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c023', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td colSpan={3}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รวมงบประมาณ(บาท)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c024', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="2" data-pi="48" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="49" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
      </div>
    </>
  )
}

export default PrivateContractForm
