import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * สวพ. 04 ขอความอนุเคราะห์โอนเงินงวดที่ 1 (ทุนภายนอก)
 *
 * สร้างจากไฟล์ แบบฟอร์ม สวพ.04 หนังสือขอความอนุเคราะห์โอนเงินโครงการวิจัย งวดที่ 1 (แหล่งทุนภายนอก).docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ dfe7cee777ff — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21x29.7cm ขอบ บน2.25cm ขวา2.54cm ล่าง2.54cm ซ้าย2.54cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21cm', '29.7cm', '2.25cm', '2.54cm', '2.54cm', '2.54cm', '16pt')

function Sawapo04Transfer1(props: PaperFormProps) {
  const { fill } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <p data-wp="1" data-pi="0" className="gen-p" style={{ marginTop: '26pt', marginBottom: '3pt', lineHeight: '21pt', fontSize: '29pt', fontWeight: 700, position: 'relative', isolation: 'isolate' }}><img src='/aimentor/form-images/Sawapo04Transfer1/image1.png' alt="" style={{ position: 'absolute', width: '1.36cm', height: '1.5cm', left: '-0.01cm', top: '-0.92cm', zIndex: -1 }} /><span style={{ display: 'inline-block', width: '6.35cm' }} />{'บันทึกข้อความ'}</p>
        <p data-wp="1" data-pi="1" className="gen-p has-rule" style={{ lineHeight: '1.28', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '2.33cm', top: '0.66cm', width: '13.65cm' }} /><span style={{ fontSize: '20pt', fontWeight: 700 }}>{'ส่วนราชการ '}</span>{'คณะ'}{fill('g000', '3.17cm')}{'มหาวิทยาลัยราชภัฏอุตรดิตถ์ โทร.0000'}</p>
        <p data-wp="1" data-pi="2" className="gen-p has-rule" style={{ lineHeight: '1.28', fontSize: '20pt', fontWeight: 700, position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '8.98cm', top: '0.69cm', width: '7.01cm' }} />
        <span className="gen-rule" style={{ position: 'absolute', left: '0.32cm', top: '0.67cm', width: '7.62cm' }} />{'ที่'}{fill('g001', '1.58cm')}<span style={{ fontSize: '16pt' }}>{'/'}</span>{fill('g002', '5.9cm')}<span style={{ fontSize: '19pt' }}>{' '}</span>{'วันที่'}{fill('t000', '7.02cm', 'left')}</p>
        <p data-wp="1" data-pi="3" className="gen-p has-rule" style={{ marginBottom: '6pt', lineHeight: '1.28', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '0.93cm', top: '0.69cm', width: '15.04cm' }} /><span style={{ fontSize: '20pt', fontWeight: 700 }}>{'เรื่อง'}</span>{fill('g003', '0.39cm')}{'ขอความอนุเคราะห์โอนเงินโครงการวิจัยฯ (สัญญาเลขที่ 0000000000)'}</p>
        <p data-wp="1" data-pi="4" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'เรียน'}</span><span style={{ display: 'inline-block', width: '0.5cm' }} />{'คณบดีคณะ'}{fill('f000', '3.57cm')}</p>
        <p data-wp="1" data-pi="5" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.28', fontSize: '9pt' }} />
        <p data-wp="1" data-pi="6" className="gen-p" style={{ textIndent: '2.25cm', marginTop: '6pt', marginBottom: '6pt', lineHeight: '1.28', fontSize: '16pt' }}>{'ตามที่ ข้าพเจ้าได้รับอนุมัติทุนอุดหนุนการวิจัยเพื่อดำเนินงานโครงการ “'}{fill('f001', '3.57cm')}{'” ภายใต้กรอบการวิจัย/แผนงานวิจัย '}{fill('f002', '9.69cm', 'left')}{' ประจำปีงบประมาณ '}{fill('f003', '1.28cm')}{' ทุนอุดหนุนการวิจัยที่ได้รับเป็นจำนวนเงินทั้งสิ้น '}{fill('f004', '2.47cm')}{' บาท ('}{fill('f005', '1.27cm')}{') นั้น'}</p>
        <p data-wp="1" data-pi="7" className="gen-p" style={{ textIndent: '2.25cm', marginTop: '12pt', marginBottom: '6pt', lineHeight: '1.28', fontSize: '16pt' }}>{'ในการนี้ '}{fill('f006', '9.71cm', 'left')}<span style={{ color: '#ee0000' }}>{'(ชื่อแหล่งทุนที่โอนงบประมาณมา) '}</span>{'ได้แจ้งโอนเงินอุดหนุนโครงการวิจัย งวดที่ 1 จำนวนเงิน '}{fill('f007', '2.47cm')}{' บาท ('}{fill('f008', '1.83cm')}{') เข้าบัญชี '}{fill('f009', '5.21cm')}{' หมายเลขบัญชี '}{fill('f010', '4.02cm')}{' เรียบร้อยแล้ว เพื่อให้การดำเนินงานตามระบบงบประมาณในการรับทุนวิจัยดังกล่าว เป็นไปตามข้อกำหนดของแหล่งทุน       '}<span style={{ fontWeight: 700 }}>{'จึงขอความอนุเคราะห์ดำเนินการโอนงบประมาณอุดหนุนโครงการวิจัยงวดที่ 1 เข้าบัญชี '}</span>{fill('f011', '5.30cm')}<span style={{ fontWeight: 700 }}>{' หมายเลขบัญชี '}</span>{fill('f012', '3.66cm')}<span style={{ fontWeight: 700 }}>{' จำนวน '}</span>{fill('f013', '2.56cm')}<span style={{ fontWeight: 700 }}>{' บาท       ('}</span>{fill('f014', '3.84cm')}<span style={{ fontWeight: 700 }}>{') '}</span>{'เพื่อใช้ในการดำเนินงานโครงการวิจัยฯต่อไป ทั้งนี้ '}<span style={{ fontWeight: 700 }}>{'ขอความอนุเคราะห์                ออกใบเสร็จรับเงินในนาม '}</span>{fill('f015', '9.87cm', 'left')}<span style={{ fontWeight: 700 }}>{' เลขที่ผู้เสียภาษี '}</span>{fill('f016', '2.56cm')}{' รายละเอียดดังเอกสารที่แนบมาพร้อมนี้ '}<span style={{ color: '#ee0000' }}>{'(1. แนบเอกสารหลักฐานจากแหล่งทุนที่ได้ดำเนินการโอนเงินอุดหนุนโครงการวิจัยให้ 2. แบบสัญญาทุนหน้าชื่อโครงการ/สัญญาโครงการ หนังสือมอบอำนาจ และงวดเงินที่ได้รับในแต่ละงวด)'}</span></p>
        <p data-wp="1" data-pi="8" className="gen-p" style={{ textIndent: '2.25cm', marginTop: '12pt', lineHeight: '1.28', fontSize: '16pt' }}>{'จึงเรียนมาเพื่อโปรดพิจารณา '}</p>
        <p data-wp="1" data-pi="9" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="10" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="11" className="gen-p" style={{ textIndent: '1.27cm', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{fill('f017', '5.21cm')}</p>
        <p data-wp="1" data-pi="12" className="gen-p" style={{ textIndent: '8.25cm', lineHeight: '1.28', fontSize: '16pt' }}>{'('}{fill('f018', '6.31cm', 'left')}{')'}</p>
        <p data-wp="1" data-pi="13" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'        หัวหน้าโครงการวิจัย'}</p>
        <div data-wp="1" data-pi="14" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '7.72cm', height: '6.56cm', top: '0.03cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '0cm', border: '0.5pt solid #000' }}>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{'เรียน คณบดี'}</p>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '7.12cm' }} /></p>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '7.12cm' }} /></p>
          <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }} />
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '4.56cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'(                                                       )'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'หัวหน้าหน่วยจัดการงานวิจัย'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'คณะ'}<span className="gen-dots" style={{ width: '5.2cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '1.04cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.2cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.2cm' }} /></p>
        </div>
        <div className="gen-textbox" style={{ position: 'absolute', width: '7.72cm', height: '6.59cm', top: '0cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '8.1cm', border: '0.5pt solid #000' }}>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{'เรียน ผู้อำนวยการสถาบันวิจัยและพัฒนา'}</p>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '7.12cm' }} /></p>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '7.12cm' }} /></p>
          <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '18pt' }} />
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '4.64cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'(                                                       )'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'คณบดี'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'คณะ'}<span className="gen-dots" style={{ width: '5.2cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '1.04cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.2cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.2cm' }} /></p>
          <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }} />
        </div></div>
        <p data-wp="1" data-section-end="1" data-pi="15" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="16" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="17" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="18" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="19" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="20" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="21" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '18pt', position: 'relative', isolation: 'isolate' }}><img src='/aimentor/form-images/Sawapo04Transfer1/image2.png' alt="" style={{ position: 'absolute', width: '1.74cm', height: '2.03cm', left: '50%', marginLeft: '-0.87cm', top: '-0.01cm', zIndex: -1 }} /></p>
        <p data-wp="2" data-pi="22" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '18pt', fontWeight: 700 }} />
        <p data-wp="2" data-pi="23" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.28', fontSize: '18pt', fontWeight: 700 }} />
        <p data-wp="2" data-pi="24" className="gen-p" style={{ textAlign: 'center', marginLeft: '-0.5cm', marginRight: '-0.58cm', lineHeight: '1.28', fontSize: '18pt', fontWeight: 700 }}>{' มหาวิทยาลัยราชภัฏอุตรดิตถ์'}</p>
        <p data-wp="2" data-pi="25" className="gen-p" style={{ textAlign: 'center', marginLeft: '-0.5cm', marginRight: '-0.58cm', lineHeight: '1.28', fontSize: '18pt', fontWeight: 700 }}>{'ใบสำคัญรับเงิน'}</p>
        <p data-wp="2" data-pi="26" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="27" className="gen-p" style={{ textAlign: 'right', marginLeft: '-0.5cm', marginRight: '-0.58cm', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'                                                วันที่'}{fill('g004', '0.98cm')}{'เดือน'}{fill('g005', '1.83cm')}{'พ.ศ'}<span style={{ textDecoration: 'underline' }}>{'.'}</span>{fill('g006', '1.12cm')}<span style={{ textDecoration: 'underline', color: '#ffffff' }}>{'.'}</span></p>
        <p data-wp="2" data-pi="28" className="gen-p gen-blank" style={{ textAlign: 'right', lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="29" className="gen-p" style={{ textIndent: '0.77cm', marginLeft: '-0.5cm', marginRight: '-0.58cm', lineHeight: '1.28', fontSize: '16pt' }}>{'ข้าพเจ้า'}<span style={{ textDecoration: 'underline', color: '#ffffff' }}>{'.'}</span>{fill('g007', '6.10cm', 'left')}{'เลขประจำตัวประชาชน'}<span style={{ textDecoration: 'underline', color: '#ffffff' }}>{'.'}</span>{fill('g008', '5.12cm')}<span style={{ textDecoration: 'underline', color: '#ffffff' }}>{'.'}</span></p>
        <p data-wp="2" data-pi="30" className="gen-p" style={{ marginLeft: '-0.5cm', marginRight: '-0.58cm', lineHeight: '1.28', fontSize: '16pt' }}>{'อยู่บ้านเลขที่'}<span style={{ textDecoration: 'underline', color: '#ffffff' }}>{'.'}</span>{fill('g009', '2.07cm')}{'ถนน'}<span style={{ textDecoration: 'underline', color: '#ffffff' }}>{'.'}</span>{fill('g010', '1.95cm')}{'ตำบล'}<span style={{ textDecoration: 'underline', color: '#ffffff' }}>{'.'}</span>{fill('g011', '1.83cm')}{'อำเภอ'}<span style={{ textDecoration: 'underline', color: '#ffffff' }}>{'.'}</span>{fill('g012', '2.07cm')}{'จังหวัด'}<span style={{ textDecoration: 'underline', color: '#ffffff' }}>{'.'}</span>{fill('g013', '2.93cm')}<span style={{ textDecoration: 'underline', color: '#ffffff' }}>{'.'}</span></p>
        <p data-wp="2" data-pi="31" className="gen-p" style={{ textAlign: 'justify', marginLeft: '-0.5cm', marginRight: '-0.58cm', lineHeight: '1.28', fontSize: '16pt' }}>{'ได้รับเงินจาก มหาวิทยาลัยราชภัฏอุตรดิตถ์ ดังรายการต่อไปนี้ '}</p>
        <p data-wp="2" data-pi="32" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '10pt' }} />
        <table data-wp="2" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '77.32%' }} />
            <col style={{ width: '16.67%' }} />
            <col style={{ width: '6.01%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th rowSpan={2} style={{ backgroundColor: '#FFF2CC' }}>
                <p className="gen-p" style={{ textAlign: 'center', marginLeft: '-0.5cm', marginRight: '-0.58cm', lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'รายละเอียด'}</p>
              </th>
              <th colSpan={2} style={{ backgroundColor: '#FFF2CC' }}>
                <p className="gen-p" style={{ textAlign: 'center', marginLeft: '-0.5cm', marginRight: '-0.58cm', lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'จำนวนเงิน'}</p>
              </th>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#FFF2CC' }}>
                <p className="gen-p" style={{ textAlign: 'center', marginLeft: '-0.5cm', marginRight: '-0.58cm', lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'บาท'}</p>
              </th>
              <th style={{ backgroundColor: '#FFF2CC' }}>
                <p className="gen-p" style={{ textAlign: 'center', marginLeft: '-0.5cm', marginRight: '-0.58cm', lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'สต.'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ marginRight: '-0.58cm', lineHeight: '1.28', fontSize: '16pt' }}>{'เงินอุดหนุนโครงการวิจัย งวดที่ 1 (สัญญาเลขที่ '}{fill('f019', '3.02cm')}{')'}</p>
                <p className="gen-p" style={{ marginRight: '-0.58cm', lineHeight: '1.28', fontSize: '16pt' }}>{'โครงการ “'}{fill('f020', '7.48cm', 'left')}{'”'}</p>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
                <p className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
                <p className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
                <p className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
                <p className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', marginLeft: '-0.5cm', paddingRight: '0.11cm', lineHeight: '1.28', fontSize: '16pt' }}>{fill('c000', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', marginLeft: '-0.5cm', paddingRight: '0.11cm', lineHeight: '1.28', fontSize: '16pt' }}>{fill('c001', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#CCFFCC' }}>
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '5pt' }} />
                <p className="gen-p" style={{ textAlign: 'center', background: '#FFCC99', lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'รวมเงินทั้งสิ้น'}</p>
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '5pt' }} />
              </th>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', marginLeft: '-0.5cm', paddingRight: '0.11cm', lineHeight: '1.28', fontSize: '16pt' }}>{fill('c002', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', marginLeft: '-0.5cm', paddingRight: '0.11cm', lineHeight: '1.28', fontSize: '16pt' }}>{fill('c003', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="2" data-pi="53" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '10pt' }} />
        <p data-wp="2" data-pi="54" className="gen-p" style={{ textAlign: 'center', marginLeft: '-0.5cm', marginRight: '-0.58cm', lineHeight: '1.28', fontSize: '16pt' }}>{'จำนวนเงิน'}{fill('g014', '4.63cm')}{'บาท'}{fill('g015', '0.42cm')}{'('}{fill('g016', '3.29cm')}<span style={{ textDecoration: 'underline' }}>{')'}</span></p>
        <p data-wp="2" data-pi="55" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '10pt' }} />
        <p data-wp="2" data-pi="56" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '9pt' }} />
        <p data-wp="2" data-pi="57" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '9pt' }} />
        <p data-wp="2" data-section-end="1" data-pi="58" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '9pt' }} />
        <p data-wp="3" data-pi="59" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '9pt' }} />
        <p data-wp="3" data-pi="60" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '9pt' }} />
        <p data-wp="3" data-pi="61" className="gen-p" style={{ marginLeft: '-0.5cm', marginRight: '-0.58cm', marginBottom: '8pt', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ลงชื่อ'}{fill('g017', '6.46cm', 'left')}{'ผู้รับเงิน'}</p>
        <p data-wp="3" data-pi="62" className="gen-p" style={{ marginLeft: '-0.5cm', marginRight: '-0.58cm', lineHeight: '1.28', fontSize: '16pt', textDecoration: 'underline' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'      ชื่อ-สกุลตัวบรรจง ('}{fill('g018', '1.71cm')}<span style={{ color: '#ee0000' }}>{'ลงชื่อหัวหน้าโครงการ'}</span>{fill('g019', '1.83cm')}{')'}</p>
        <p data-wp="3" data-pi="63" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="64" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '11pt' }} />
        <p data-wp="3" data-pi="65" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '11pt' }} />
        <p data-wp="3" data-pi="66" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '11pt' }} />
        <p data-wp="3" data-pi="67" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '11pt' }} />
        <p data-wp="3" data-pi="68" className="gen-p" style={{ marginLeft: '-0.5cm', marginRight: '-0.58cm', marginBottom: '8pt', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ลงชื่อ'}{fill('g020', '6.46cm', 'left')}{'ผู้จ่ายเงิน'}</p>
        <p data-wp="3" data-pi="69" className="gen-p" style={{ marginLeft: '-0.5cm', marginRight: '-0.58cm', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'      ชื่อ-สกุลตัวบรรจง  ('}{fill('g021', '6.46cm', 'left')}<span style={{ textDecoration: 'underline' }}>{')'}</span></p>
        <p data-wp="3" data-pi="70" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38' }} />
        <p data-wp="3" data-pi="71" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="72" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="73" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="74" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="75" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <div data-wp="3" data-pi="76" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt', position: 'relative' }}>
        <div className="gen-shape" style={{ position: 'absolute', width: '9.9cm', height: '6.16cm', top: '0.43cm', left: '3.17cm', borderRadius: '1.03cm', background: '#F2F2F2', boxSizing: 'border-box', pointerEvents: 'none' }} /></div>
        <p data-wp="3" data-pi="77" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <div data-wp="3" data-pi="78" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '8.09cm', height: '2.98cm', top: '0.45cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: 'transparent', left: '50%', marginLeft: '-4.04cm' }}>
          <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt', fontWeight: 700 }}>{'ถ่ายเอกสารสำเนา'}</p>
          <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt', fontWeight: 700 }}>{'บัตรประจำตัวประชาชน'}</p>
        </div></div>
        <p data-wp="3" data-pi="79" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="80" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="81" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="82" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <div data-wp="3" data-pi="83" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '8.09cm', height: '2.98cm', top: '0.02cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '7.47cm' }}>
          <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#0070c0' }}>{'สำเนาถูกต้อง'}</span></p>
          <p className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '11pt' }} />
          <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt', fontWeight: 700 }}>{'( '}<span style={{ color: '#ee0000' }}>{'ชื่อหัวหน้าโครงการ '}</span>{')'}</p>
        </div></div>
        <p data-wp="3" data-pi="84" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="85" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="3" data-section-end="1" data-pi="86" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="87" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="88" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="89" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="90" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="91" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="92" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="93" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="94" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="95" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="96" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="97" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="98" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="99" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="100" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="101" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <div data-wp="4" data-pi="102" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt', position: 'relative' }}>
        <div className="gen-shape" style={{ position: 'absolute', width: '9.9cm', height: '13.1cm', top: '0.03cm', left: '3.49cm', borderRadius: '1.65cm', background: '#F2F2F2', boxSizing: 'border-box', pointerEvents: 'none' }} />
        <div className="gen-textbox" style={{ position: 'absolute', width: '8.09cm', height: '2.98cm', top: '1.98cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: 'transparent', left: '4.23cm' }}>
          <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt', fontWeight: 700 }}>{'ถ่ายเอกสารสำเนา'}</p>
          <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt', fontWeight: 700 }}>{'บัญชีของโครงการวิจัย'}</p>
        </div></div>
        <p data-wp="4" data-pi="103" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="104" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="105" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="106" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <div data-wp="4" data-pi="107" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '8.09cm', height: '2.98cm', top: '9.14cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '6.77cm' }}>
          <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#0070c0' }}>{'สำเนาถูกต้อง'}</span></p>
          <p className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '11pt' }} />
          <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt', fontWeight: 700 }}>{'( '}<span style={{ color: '#ee0000' }}>{'ชื่อหัวหน้าโครงการ '}</span>{')'}</p>
        </div></div>
        <div className="gen-head" style={{ top: '1.25cm' }}>
          <p className="gen-p" style={{ textAlign: 'right', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }}>{'สวพ. 04'}</p>
        </div>
      </div>
    </>
  )
}

export default Sawapo04Transfer1
