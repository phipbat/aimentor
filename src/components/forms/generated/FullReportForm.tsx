import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * แบบฟอร์มรายงานฉบับสมบูรณ์
 *
 * สร้างจากไฟล์ แบบฟอร์มรายงานฉบับสมบูรณ์.docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ b0f6bbfbd5e5 — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21.59x27.94cm ขอบ บน2.54cm ขวา2.54cm ล่าง2.54cm ซ้าย3.81cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21.59cm', '27.94cm', '2.54cm', '2.54cm', '2.54cm', '3.81cm', '22pt')

function FullReportForm(props: PaperFormProps) {
  const { fill } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <div data-wp="1" data-pi="0" className="gen-p" style={{ lineHeight: '1.33', fontSize: '22pt', position: 'relative' }}><img src='/aimentor/form-images/FullReportForm/image1.png' alt="" style={{ position: 'absolute', width: '1.13cm', height: '1.44cm', left: '11.3cm', top: '0.02cm' }} /><img src='/aimentor/form-images/FullReportForm/image2.png' alt="" style={{ position: 'absolute', width: '1.35cm', height: '1.35cm', left: '2.52cm', top: '0.02cm' }} /><img src='/aimentor/form-images/FullReportForm/image3.png' alt="" style={{ position: 'absolute', width: '3.43cm', height: '1.12cm', left: '7.62cm', top: '0.11cm' }} /><img src='/aimentor/form-images/FullReportForm/image4.png' alt="" style={{ position: 'absolute', width: '3.56cm', height: '1.43cm', left: '4cm', top: '0.02cm' }} />
        <div className="gen-textbox" style={{ position: 'absolute', width: '2.67cm', height: '3.9cm', top: '-1.82cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFF00', left: '14.1cm', border: '0.75pt solid #000' }}>
          <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ff0000' }}>{'หน้าปกสีขาว'}</span></p>
        </div></div>
        <p data-wp="1" data-pi="1" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '22pt' }} />
        <p data-wp="1" data-pi="2" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '22pt' }} />
        <p data-wp="1" data-pi="3" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'รายงานโครงการวิจัยฉบับสมบูรณ '}</p>
        <p data-wp="1" data-pi="4" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'มหาวิทยาลัยราชภัฏอุตรดิตถ์'}</p>
        <p data-wp="1" data-pi="5" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt' }} />
        <p data-wp="1" data-pi="6" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'ชื่อโครงการ'}{fill('f000', '7.29cm', 'left')}</p>
        <p data-wp="1" data-pi="7" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'รหัสโครงการ'}{fill('f001', '8.42cm', 'left')}</p>
        <p data-wp="1" data-pi="8" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt' }} />
        <p data-wp="1" data-pi="9" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'โดย'}</p>
        <p data-wp="1" data-pi="10" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '22pt' }} />
        <p data-wp="1" data-pi="11" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'ชื่อหัวหน้าโครงการ'}{fill('f002', '6.29cm', 'left')}</p>
        <p data-wp="1" data-pi="12" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'ชื่อคณะผู้วิจัย'}{fill('f003', '7.54cm', 'left')}</p>
        <p data-wp="1" data-pi="13" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'สังกัด'}{fill('f004', '8.93cm', 'left')}</p>
        <p data-wp="1" data-pi="14" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="1" data-pi="15" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="1" data-pi="16" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="1" data-pi="17" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="1" data-pi="18" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'เดือน'}{fill('f005', '2.14cm')}{'พ.ศ'}{fill('f006', '2.51cm')}</p>
        <p data-wp="1" data-pi="19" className="gen-p" style={{ textAlign: 'center', marginTop: '12pt', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'งบประมาณสนับสนุนงานมูลฐาน (Fundamental Fund) '}</p>
        <p data-wp="1" data-pi="20" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'ประจำปีงบประมาณ พ.ศ. '}{fill('f007', '1.60cm')}{' '}</p>
        <p data-wp="1" data-section-end="1" data-pi="21" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'จากกองทุนส่งเสริมวิทยาศาสตร์  วิจัยและนวัตกรรม'}</p>
        <p data-wp="2" data-pi="22" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="2" data-pi="23" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="2" data-pi="24" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'รายงานโครงการวิจัยฉบับสมบูรณ '}</p>
        <p data-wp="2" data-pi="25" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'มหาวิทยาลัยราชภัฏอุตรดิตถ์'}</p>
        <p data-wp="2" data-pi="26" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt' }} />
        <p data-wp="2" data-pi="27" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt' }} />
        <p data-wp="2" data-pi="28" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'ชื่อโครงการ'}{fill('f008', '7.29cm', 'left')}</p>
        <p data-wp="2" data-pi="29" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'รหัสโครงการ'}{fill('f009', '8.42cm', 'left')}</p>
        <p data-wp="2" data-pi="30" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt' }} />
        <p data-wp="2" data-pi="31" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt' }} />
        <p data-wp="2" data-pi="32" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'โดย'}</p>
        <p data-wp="2" data-pi="33" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '22pt' }} />
        <p data-wp="2" data-pi="34" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '22pt' }} />
        <p data-wp="2" data-pi="35" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'ชื่อหัวหน้าโครงการ'}{fill('f010', '3.27cm')}{'สังกัด'}{fill('f011', '3.02cm')}</p>
        <p data-wp="2" data-pi="36" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'ชื่อคณะวิจัย'}{fill('f012', '4.65cm')}{'สังกัด'}{fill('f013', '3.14cm')}</p>
        <p data-wp="2" data-pi="37" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'สังกัด'}{fill('f014', '8.11cm', 'left')}</p>
        <p data-wp="2" data-pi="38" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="2" data-pi="39" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'เดือน'}{fill('f015', '2.14cm')}{'พ.ศ'}{fill('f016', '2.51cm')}</p>
        <p data-wp="2" data-pi="40" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '22pt' }} />
        <p data-wp="2" data-pi="41" className="gen-p" style={{ textAlign: 'center', marginTop: '12pt', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'งบประมาณสนับสนุนงานมูลฐาน (Fundamental Fund) '}</p>
        <p data-wp="2" data-pi="42" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'ประจำปีงบประมาณ พ.ศ. '}{fill('f017', '1.60cm')}{' '}</p>
        <p data-wp="2" data-section-end="1" data-pi="43" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'จากกองทุนส่งเสริมวิทยาศาสตร์  วิจัยและนวัตกรรม'}</p>
        <p data-wp="3" data-pi="44" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="3" data-pi="45" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'สารบัญ'}</p>
        <table data-wp="3" data-section-end="1" className="gen-table plain" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '85.88%' }} />
            <col style={{ width: '14.12%' }} />
          </colgroup>
          <tbody>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'หน้า'}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'บทคัดย่อ/Abstrac'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c000', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'กิตติกรรมประกาศ'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c001', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'บทสรุปผู้บริหาร'}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c002', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'สารบัญ'}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c003', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'สารบัญภาพ'}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c004', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'สารบัญตาราง'}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c005', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'บทที่ 1 บทนำ'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c006', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'             1.1 ความเป็นมาและความสำคัญของปัญหา'}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c007', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'             1.2 วัตถุประสงค์ของโครงการวิจัย'}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c008', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '18pt' }}><span style={{ fontSize: '16pt' }}>{'             1.3 '}</span>{'ขอบเขตของการวิจัย'}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c009', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'             1.4 สมมุติฐานการวิจัย'}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'             1.5 ประโยชน์ที่คาดว่าจะได้รับจากการวิจัย'}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'             1.6 กรอบการวิจัย'}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c010', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'บทที่ 2 ทบทวนเอกสารและงานวิจัยที่เกี่ยวข้อง'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c011', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'             2.1 แนวคิดทฤษฎี'}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c012', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'             2.2 งานวิจัยที่เกี่ยวข้อง'}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c013', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'บทที่ 3 วิธีดำเนินการวิจัย'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c014', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'             3.1 '}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c015', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'             3.2 '}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c016', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'บทที่ 4 ผลการดำเนินงานวิจัย'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c017', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'             4.1'}{fill('f018', '2.47cm')}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c018', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'             4.2'}{fill('f019', '2.47cm')}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c019', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'บทที่ 5 สรุปผลการวิจัย'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c020', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'             5.1'}{fill('f020', '2.47cm')}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c021', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'             5.2'}{fill('f021', '2.47cm')}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c022', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'บรรณานุกรม'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c023', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ภาคผนวก'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c024', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="4" data-pi="100" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="101" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ตัวอย่างการจัดทำเล่มรายงาน'}</p>
        <p data-wp="4" data-pi="102" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}><img src='/aimentor/form-images/FullReportForm/image5.jpeg' alt="" style={{ width: '10.37cm', height: '6.48cm', verticalAlign: 'middle' }} /></p>
      </div>
    </>
  )
}

export default FullReportForm
