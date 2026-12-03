import type { CSSProperties } from 'react'
import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * ข้อเสนอโครงการวิจัย (ทุนส่วนตัว)
 *
 * สร้างจากไฟล์ ข้อเสนอโครงการวิจัย (ทุนส่วนตัว).docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ 237ceaced37d — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21.59x27.94cm ขอบ บน3.2cm ขวา2.54cm ล่าง2.54cm ซ้าย2.54cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21.59cm', '27.94cm', '3.2cm', '2.54cm', '2.54cm', '2.54cm', '16pt')

const ROW: CSSProperties = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: '0.35cm',
  lineHeight: 1.33,
  fontSize: '16pt',
  whiteSpace: 'normal'
}

function PrivateProposalForm(props: PaperFormProps) {
  const { fill } = fieldKit(props)
  const grow = (id: string) => (
    <span style={{ flex: '1 1 0', minWidth: 0, maxWidth: '100%' }}>{fill(id, '100%', 'left')}</span>
  )

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <p data-wp="1" data-pi="0" className="gen-p" style={{ textAlign: 'center', minHeight: '2.8cm', marginBottom: '8pt', lineHeight: '1.33', fontSize: '18pt', position: 'relative' }}><img src='/aimentor/form-images/PrivateProposalForm/image1.png' alt="" style={{ position: 'absolute', width: '2.09cm', height: '2.63cm', left: '50%', marginLeft: '-1.045cm', top: '0' }} /></p>
        <p data-wp="1" data-pi="1" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '18pt', fontWeight: 700 }}>{'แบบฟอร์มข้อเสนอโครงการวิจัย (Research project) โดยใช้งบประมาณส่วนตัว'}</p>
        <p data-wp="1" data-pi="2" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '18pt', fontWeight: 700 }}>{'มหาวิทยาลัยราชภัฏอุตรดิตถ์'}</p>
        <p data-wp="1" data-pi="3" className="gen-p gen-blank" style={{ textAlign: 'center', marginTop: '6pt', lineHeight: '1.33', fontSize: '10pt' }} />
        <p data-wp="1" data-pi="4" className="gen-p" style={{ ...ROW, marginTop: '6pt', fontWeight: 700 }}><span style={{ whiteSpace: 'nowrap', flex: '0 0 auto', paddingTop: '0.05em' }}>{'ชื่อโครงการวิจัย (ภาษาไทย)'}</span>{grow('f000')}</p>
        <p data-wp="1" data-pi="5" className="gen-p" style={{ ...ROW, marginTop: '6pt', fontWeight: 700 }}><span style={{ whiteSpace: 'nowrap', flex: '0 0 auto', paddingTop: '0.05em' }}>{'(ภาษาอังกฤษ)'}</span>{grow('f001')}</p>
        <p data-wp="1" data-pi="6" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="7" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'องค์ประกอบในการจัดทำโครงการวิจัย'}</p>
        <p data-wp="1" data-pi="8" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'1. ผู้รับผิดชอบ'}</p>
        <p data-wp="1" data-pi="9" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <table data-wp="1" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '12.9%' }} />
            <col style={{ width: '34.09%' }} />
            <col style={{ width: '21.49%' }} />
            <col style={{ width: '14.33%' }} />
            <col style={{ width: '17.19%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '13pt', fontWeight: 700 }}>{'คำนำหน้า'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '13pt', fontWeight: 700 }}>{'ชื่อ-สกุล'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '13pt', fontWeight: 700 }}>{'ตำแหน่งในโครงการ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '12pt', fontWeight: 700 }}>{'สัดส่วน'}<br />{'การมีส่วนร่วม'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '12pt', fontWeight: 700 }}>{'เวลาที่ทำวิจัย'}<br />{'(ชั่วโมง/สัปดาห์)'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
              <td>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
              <td>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'หัวหน้าโครงการ'}</p>
              </td>
              <td>
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
              <td>
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
              <td>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
              <td>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'ผู้ร่วมวิจัย'}</p>
              </td>
              <td>
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
              <td>
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
              <td>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
              <td>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'ผู้ร่วมวิจัย'}</p>
              </td>
              <td>
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
              <td>
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="1" data-pi="30" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="31" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'2. สาขาการวิจัยหลัก OECD     '}{'1. วิทยาศาสตร์ธรรมชาติ'}<span style={{ display: 'inline-block', width: '0.26cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /></p>
        <p data-wp="1" data-pi="32" className="gen-p" style={{ textIndent: '0.25cm', lineHeight: '1.33', fontSize: '16pt' }}>{'  '}<span style={{ fontWeight: 700 }}>{'สาขาการวิจัยย่อย OECD'}</span>{'     1.1 วิทยาศาสตร์ธรรมชาติ : วิทยาศาสตร์ธรรมชาติ'}</p>
        <p data-wp="1" data-pi="33" className="gen-p" style={{ textIndent: '0.25cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'  '}{'ด้านการวิจัย'}<span style={{ display: 'inline-block', width: '0.14cm' }} />{'          '}<span style={{ display: 'inline-block', width: '0.05cm' }} />{'          เกษตร'}</p>
        <p data-wp="1" data-pi="34" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'3. สาขา ISCED'}</span><span style={{ display: 'inline-block', width: '0.09cm' }} />{'        '}<span style={{ display: 'inline-block', width: '0.33cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'00 Generic programmes and qualifications'}</p>
        <p data-wp="1" data-pi="35" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '2.5cm' }} /><span style={{ display: 'inline-block', width: '0cm' }} /><span style={{ display: 'inline-block', width: '0cm' }} /><span style={{ display: 'inline-block', width: '0cm' }} />{'000 Generic programmes and qualifications not further defined             '}</p>
        <p data-wp="1" data-pi="36" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '2.5cm' }} /><span style={{ display: 'inline-block', width: '0cm' }} /><span style={{ display: 'inline-block', width: '0cm' }} />{'          0000 Generic programmes and qualifications not further defined        '}</p>
        <p data-wp="1" data-pi="37" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'4. คำสำคัญ (keyword)'}</p>
        <p data-wp="1" data-pi="38" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'      '}<span style={{ display: 'inline-block', width: '0.54cm' }} />{'คำสำคัญ (TH)'}<span style={{ display: 'inline-block', width: '0.43cm' }} />{fill('f002', '11.66cm', 'left')}</p>
        <p data-wp="1" data-pi="39" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'      '}<span style={{ display: 'inline-block', width: '0.54cm' }} />{'คำสำคัญ (EN)'}<span style={{ display: 'inline-block', width: '0.45cm' }} />{fill('f003', '11.63cm', 'left')}</p>
        <p data-wp="1" data-pi="40" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'5. ความสำคัญและที่มาของปัญหาที่ทำการวิจัย         '}</p>
        <p data-wp="1" data-pi="41" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f004', '16.21cm', 'left')}</p>
        <p data-wp="1" data-pi="42" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f005', '16.21cm', 'left')}</p>
        <p data-wp="1" data-section-end="1" data-pi="43" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f006', '16.21cm', 'left')}</p>
        <p data-wp="2" data-pi="44" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'6. วัตถุประสงค์ของโครงการวิจัย         '}</p>
        <p data-wp="2" data-pi="45" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f007', '16.21cm', 'left')}</p>
        <p data-wp="2" data-pi="46" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f008', '16.21cm', 'left')}</p>
        <p data-wp="2" data-pi="47" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f009', '16.21cm', 'left')}</p>
        <p data-wp="2" data-pi="48" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'7. ขอบเขตของโครงการวิจัย         '}</p>
        <p data-wp="2" data-pi="49" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f010', '16.21cm', 'left')}</p>
        <p data-wp="2" data-pi="50" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f011', '16.21cm', 'left')}</p>
        <p data-wp="2" data-pi="51" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f012', '16.21cm', 'left')}</p>
        <p data-wp="2" data-pi="52" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'8. ทฤษฎี สมมุติฐาน และกรอบแนวคิดของโครงการวิจัย         '}</p>
        <p data-wp="2" data-pi="53" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f013', '16.21cm', 'left')}</p>
        <p data-wp="2" data-pi="54" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f014', '16.21cm', 'left')}</p>
        <p data-wp="2" data-pi="55" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'9. การทบทวนวรรณกรรม/สารสนเทศ (information) ที่เกี่ยวข้อง         '}</p>
        <p data-wp="2" data-pi="56" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f015', '16.21cm', 'left')}</p>
        <p data-wp="2" data-pi="57" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f016', '16.21cm', 'left')}</p>
        <p data-wp="2" data-pi="58" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f017', '16.21cm', 'left')}</p>
        <p data-wp="2" data-pi="59" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'10. วิธีการดำเนินการวิจัย         '}</p>
        <p data-wp="2" data-pi="60" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f018', '16.21cm', 'left')}</p>
        <p data-wp="2" data-pi="61" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f019', '16.21cm', 'left')}</p>
        <p data-wp="2" data-pi="62" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f020', '16.21cm', 'left')}</p>
        <p data-wp="2" data-pi="63" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'11. เอกสารอ้างอิงของโครงการวิจัย         '}</p>
        <p data-wp="2" data-pi="64" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f021', '16.21cm', 'left')}</p>
        <p data-wp="2" data-pi="65" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f022', '16.21cm', 'left')}</p>
        <p data-wp="2" data-pi="66" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f023', '16.21cm', 'left')}</p>
        <p data-wp="2" data-pi="67" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'12. ประโยชน์ที่คาดว่าจะได้รับ                   '}</p>
        <p data-wp="2" data-pi="68" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f024', '16.21cm', 'left')}</p>
        <p data-wp="2" data-pi="69" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f025', '16.21cm', 'left')}</p>
        <p data-wp="2" data-pi="70" className="gen-p" style={{ marginTop: '3pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ผู้ที่นำผลงานวิจัยไปใช้ประโยชน์'}</p>
        <table data-wp="2" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '43.93%' }} />
            <col style={{ width: '56.07%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ผู้ใช้'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'การใช้ประโยชน์'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('r000', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('r001', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('r002', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('r003', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('r004', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('r005', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="2" data-section-end="1" data-pi="77" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="78" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'13. แผนการถ่ายทอดเทคโนโลยีหรือผลการวิจัยสู่กลุ่มเป้าหมาย'}</p>
        <p data-wp="3" data-pi="79" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f026', '16.21cm', 'left')}</p>
        <p data-wp="3" data-pi="80" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f027', '16.21cm', 'left')}</p>
        <p data-wp="3" data-pi="81" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'14. ระยะเวลาการวิจัย         '}</p>
        <p data-wp="3" data-pi="82" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{' ระยะเวลาโครงการ'}{fill('f028', '1.54cm')}{'ปี'}{fill('f029', '1.54cm')}{'เดือน         '}</p>
        <p data-wp="3" data-pi="83" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{' วันที่เริ่มต้น  '}{fill('f030', '4.21cm')}{'วันที่สิ้นสุด'}{fill('f031', '4.11cm')}</p>
        <p data-wp="3" data-pi="84" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="85" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'15. แผนการดำเนินงานวิจัย (ปีที่เริ่มต้น – สิ้นสุด)'}</p>
        <table data-wp="3" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '8.34%' }} />
            <col style={{ width: '34.73%' }} />
            <col style={{ width: '4.18%' }} />
            <col style={{ width: '4.16%' }} />
            <col style={{ width: '4.16%' }} />
            <col style={{ width: '4.16%' }} />
            <col style={{ width: '4.18%' }} />
            <col style={{ width: '4.16%' }} />
            <col style={{ width: '4.16%' }} />
            <col style={{ width: '4.16%' }} />
            <col style={{ width: '4.18%' }} />
            <col style={{ width: '4.16%' }} />
            <col style={{ width: '4.16%' }} />
            <col style={{ width: '4.16%' }} />
            <col style={{ width: '6.95%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th style={{ borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontSize: '16pt', fontWeight: 700 }}>{' ปี'}</span>{'(งบประมาณ)'}</p>
              </th>
              <th style={{ borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', textIndent: '-1.75cm', paddingLeft: '1.75cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{' กิจกรรม'}</p>
              </th>
              <th style={{ borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '10pt', fontWeight: 700 }}>{'1'}</p>
              </th>
              <th style={{ borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '10pt', fontWeight: 700 }}>{'2'}</p>
              </th>
              <th style={{ borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '10pt', fontWeight: 700 }}>{'3'}</p>
              </th>
              <th style={{ borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '10pt', fontWeight: 700 }}>{'4'}</p>
              </th>
              <th style={{ borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '10pt', fontWeight: 700 }}>{'5'}</p>
              </th>
              <th style={{ borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '10pt', fontWeight: 700 }}>{'6'}</p>
              </th>
              <th style={{ borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '10pt', fontWeight: 700 }}>{'7'}</p>
              </th>
              <th style={{ borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '10pt', fontWeight: 700 }}>{'8'}</p>
              </th>
              <th style={{ borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '10pt', fontWeight: 700 }}>{'9'}</p>
              </th>
              <th style={{ borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '10pt', fontWeight: 700 }}>{'10'}</p>
              </th>
              <th style={{ borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '10pt', fontWeight: 700 }}>{'11'}</p>
              </th>
              <th style={{ borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '10pt', fontWeight: 700 }}>{'12'}</p>
              </th>
              <th style={{ borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '8pt', fontWeight: 700 }}>{'ร้อยละของกิจกรรมในปีงบประมาณ'}</p>
              </th>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c104', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c105', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c000', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c001', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c002', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c003', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c004', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c005', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c006', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c007', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c008', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c009', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c010', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c011', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c012', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c106', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c107', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c013', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c014', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c015', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c016', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c017', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c018', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c019', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c020', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c021', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c022', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c023', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c024', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c025', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c108', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c109', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c026', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c027', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c028', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c029', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c030', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c031', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c032', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c033', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c034', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c035', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c036', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c037', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c038', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c110', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c111', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c039', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c040', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c041', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c042', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c043', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c044', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c045', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c046', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c047', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c048', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c049', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c050', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c051', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c112', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c113', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c052', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c053', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c054', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c055', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c056', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c057', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c058', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c059', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c060', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c061', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c062', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c063', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c064', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c114', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c115', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c065', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c066', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c067', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c068', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c069', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c070', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c071', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c072', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c073', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c074', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c075', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c076', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c077', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
              <td>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รวม'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c078', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c079', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c080', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c081', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c082', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c083', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c084', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c085', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c086', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c087', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c088', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.2', fontSize: '11pt' }}>{fill('c089', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'100'}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="3" data-pi="206" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="207" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'16. งบประมาณของโครงการวิจัย'}</p>
        <table data-wp="3" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '32.54%' }} />
            <col style={{ width: '42.55%' }} />
            <col style={{ width: '24.91%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ประเภทงบประมาณ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รายละเอียด'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'งบประมาณ (บาท)'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('r006', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('r007', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', paddingRight: '0.06cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('r008', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('r009', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('r010', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', paddingRight: '0.06cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('r011', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('r012', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('r013', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', paddingRight: '0.06cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('r014', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('r015', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('r016', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', paddingRight: '0.06cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('r017', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รวม'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c090', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', paddingRight: '0.06cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c091', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="3" data-pi="223" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="224" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'17. ผลสำเร็จ'}</p>
        <p data-wp="3" data-pi="225" className="gen-p" style={{ ...ROW, paddingLeft: '1.27cm' }}><span style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>{'17.1 ผลผลิต'}</span>{grow('f032')}</p>
        <p data-wp="3" data-pi="226" className="gen-p" style={{ ...ROW, paddingLeft: '1.27cm' }}><span style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>{'17.2 ผลลัพธ์'}</span>{grow('f033')}</p>
        <p data-wp="3" data-section-end="1" data-pi="227" className="gen-p" style={{ ...ROW, paddingLeft: '1.27cm' }}><span style={{ fontWeight: 700, whiteSpace: 'nowrap' }}>{'17.3 ผลกระทบ'}</span>{grow('f034')}</p>
        <p data-wp="4" data-pi="228" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'18. คำชี้แจงอื่น ๆ (ถ้ามี)'}</p>
        <p data-wp="4" data-pi="229" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f035', '16.21cm', 'left')}</p>
        <p data-wp="4" data-pi="230" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f036', '16.21cm', 'left')}</p>
        <p data-wp="4" data-pi="231" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f037', '16.21cm', 'left')}</p>
        <p data-wp="4" data-pi="232" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="233" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="234" className="gen-p" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{'ลงชื่อ'}{fill('f038', '4.94cm')}</p>
        <p data-wp="4" data-pi="235" className="gen-p" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '4.94cm', textAlign: 'center' }}>{'('}{fill('g000', '4.39cm')}{')'}</span></p>
        <p data-wp="4" data-pi="236" className="gen-p" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '4.94cm', textAlign: 'center' }}>{'หัวหน้าโครงการวิจัย'}</span></p>
        <p data-wp="4" data-pi="237" className="gen-p" style={{ textAlign: 'right', marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt', whiteSpace: 'nowrap' }}>{'วันที่'}{fill('f039', '1.27cm')}{' เดือน '}{fill('f040', '2.10cm')}{' พ.ศ. '}{fill('f041', '1.60cm')}</p>
        <p data-wp="4" data-pi="238" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt' }} />
        <div className="gen-head" style={{ top: '1.27cm' }}>
          <p className="gen-p" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#7f7f7f' }}>{'สวพ.01 (ส)'}</span></p>
        </div>
      </div>
    </>
  )
}

export default PrivateProposalForm
