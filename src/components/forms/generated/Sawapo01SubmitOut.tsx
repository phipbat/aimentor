import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * สวพ. 01 ขอหนังสือนำส่งข้อเสนอโครงการวิจัย (ทุนภายนอก)
 *
 * สร้างจากไฟล์ แบบฟอร์ม สวพ.01 ขอหนังสือนำส่งข้อเสนอโครงการวิจัย (แหล่งทุนภายนอก).docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ c6583bfafe8e — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21x29.7cm ขอบ บน1.75cm ขวา2.25cm ล่าง1.5cm ซ้าย2.75cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21cm', '29.7cm', '1.75cm', '2.25cm', '1.5cm', '2.75cm', '16pt')

function Sawapo01SubmitOut(props: PaperFormProps) {
  const { fill, tick } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <p data-wp="1" data-pi="0" className="gen-p" style={{ marginTop: '26pt', marginBottom: '3pt', lineHeight: '21pt', fontSize: '29pt', fontWeight: 700, position: 'relative', isolation: 'isolate' }}><img src='/aimentor/form-images/Sawapo01SubmitOut/image1.png' alt="" style={{ position: 'absolute', width: '1.36cm', height: '1.5cm', left: '-0.01cm', top: '-0.92cm', zIndex: -1 }} /><span style={{ display: 'inline-block', width: '6.35cm' }} />{'บันทึกข้อความ'}</p>
        <p data-wp="1" data-pi="1" className="gen-p has-rule" style={{ lineHeight: '1.28', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '2.33cm', top: '0.66cm', width: '13.65cm' }} /><span style={{ fontSize: '20pt', fontWeight: 700 }}>{'ส่วนราชการ'}</span>{'  คณะ'}{fill('f000', '3.38cm')}{' มหาวิทยาลัยราชภัฏอุตรดิตถ์ โทร.0000'}</p>
        <p data-wp="1" data-pi="2" className="gen-p has-rule" style={{ lineHeight: '1.28', fontSize: '20pt', fontWeight: 700, position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '0.32cm', top: '0.67cm', width: '7.62cm' }} />
        <span className="gen-rule" style={{ position: 'absolute', left: '8.79cm', top: '0.68cm', width: '7.2cm' }} />{'ที่'}{fill('g000', '1.83cm')}<span style={{ fontSize: '19pt' }}>{'/'}</span>{fill('g001', '5.62cm')}{'วันที่'}{fill('t000', '7.17cm', 'left')}</p>
        <p data-wp="1" data-pi="3" className="gen-p has-rule" style={{ textIndent: '-1.25cm', paddingLeft: '1.25cm', marginBottom: '6pt', lineHeight: '1.28', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '0.93cm', top: '0.69cm', width: '15.04cm' }} /><span style={{ fontSize: '20pt', fontWeight: 700 }}>{'เรื่อง'}</span>{fill('g002', '0.39cm')}{'ขอส่งข้อเสนอโครงการวิจัย'}</p>
        <p data-wp="1" data-pi="4" className="gen-p" style={{ textIndent: '-1.25cm', paddingLeft: '1.25cm', marginBottom: '6pt', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'เรียน'}</span><span style={{ display: 'inline-block', width: '0.5cm' }} />{'คณบดี/ผู้บริหารหน่วยงาน'}{fill('f001', '1.27cm')}</p>
        <p data-wp="1" data-pi="5" className="gen-p" style={{ textIndent: '1.5cm', marginTop: '12pt', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.04cm' }} />{'ข้าพเจ้า '}{fill('f002', '5.67cm')}{'ตำแหน่ง'}{fill('f003', '3.47cm')}{'                 ขอส่งข้อเสนอโครงการวิจัย เรื่อง'}{fill('f004', '9.92cm', 'left')}{'ภายใต้กรอบ/แผนงาน'}{fill('f005', '9.92cm', 'left')}{' เพื่อขอรับการสนับสนุนทุนวิจัยจาก '}{fill('f006', '6.86cm', 'left')}<span style={{ color: '#ee0000' }}>{'(ใส่ชื่อแหล่งทุนภายนอก เช่น สำนักงานการวิจัยแห่งชาติ (วช.) หน่วยบริหารและจัดการทุนด้านการพัฒนาระดับพื้นที่ (บพท. เป็นต้น'}</span>{'ประจำปีงบประมาณ พ.ศ. '}{fill('f007', '1.28cm')}{' งบประมาณที่เสนอขอรวมทั้งสิ้น '}{fill('f008', '2.65cm')}{'บาท ('}{fill('f009', '5.03cm')}{') นั้น'}</p>
        <p data-wp="1" data-pi="6" className="gen-p" style={{ textIndent: '2.5cm', marginTop: '6pt', lineHeight: '1.28', fontSize: '16pt' }}>{'ในการนี้ ได้ดำเนินการจัดทำข้อเสนอโครงการวิจัยเชิงหลักการเรียบร้อยแล้ว เพื่อให้การนำส่งข้อเสนอโครงการวิจัยดังกล่าวข้างต้น เป็นไปด้วยความเรียบร้อย และเป็นไปตามประกาศ/เงื่อนไขของแหล่งทุน            จึงขอความอนุเคราะห์สถาบันวิจัยและพัฒนา ดำเนินการจัดทำหนังสือราชการภายนอก (หนังสือนำส่งข้อเสนอโครงการวิจัย) จำนวน '}{fill('f010', '0.63cm')}{' ฉบับ รายละเอียดตามเอกสารที่แนบมาพร้อมนี้'}</p>
        <p data-wp="1" data-pi="7" className="gen-p" style={{ textAlign: 'justify', textIndent: '2.5cm', marginTop: '18pt', lineHeight: '1.28', fontSize: '16pt' }}>{'จึงเรียนมาเพื่อโปรดพิจารณา '}</p>
        <p data-wp="1" data-pi="8" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '20pt' }} />
        <p data-wp="1" data-pi="9" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="10" className="gen-p" style={{ textIndent: '8.25cm', lineHeight: '1.28', fontSize: '16pt' }}>{fill('f011', '4.75cm')}</p>
        <p data-wp="1" data-pi="11" className="gen-p" style={{ textIndent: '8cm', lineHeight: '1.28', fontSize: '16pt' }}>{'('}{fill('f012', '5.12cm')}{')  '}</p>
        <p data-wp="1" data-pi="12" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'                                                                  '}<span style={{ fontSize: '5pt' }}>{'  '}</span>{'         ผู้เสนอโครงการวิจัย'}</p>
        <p data-wp="1" data-pi="13" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '1pt' }} />
        <p data-wp="1" data-pi="14" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '1pt' }} />
        <p data-wp="1" data-pi="15" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '1pt' }} />
        <p data-wp="1" data-pi="16" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '1pt' }} />
        <p data-wp="1" data-pi="17" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <div data-wp="1" data-pi="18" className="gen-p" style={{ lineHeight: '1.28', fontSize: '12pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '7.72cm', height: '7.78cm', top: '0.44cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '8.1cm', border: '0.5pt solid #000' }}>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{'เรียน ผู้อำนวยการสถาบันวิจัยและพัฒนา'}</p>
          <p className="gen-p" style={{ marginTop: '10pt', marginBottom: '10pt', lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '7.12cm' }} /></p>
          <p className="gen-p" style={{ marginTop: '10pt', marginBottom: '10pt', lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '7.12cm' }} /></p>
          <p className="gen-p gen-blank" style={{ marginTop: '6pt', lineHeight: '1.28', fontSize: '14pt' }} />
          <p className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.28', fontSize: '14pt' }}><span style={{ fontSize: '8pt' }}>{'                  '}</span>{'   '}<span className="gen-dots" style={{ width: '4.64cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'(                                                       )'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'คณบดี'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'คณะ'}<span className="gen-dots" style={{ width: '5.2cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '1.04cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.2cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.2cm' }} /></p>
          <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }} />
        </div>
        <div className="gen-textbox" style={{ position: 'absolute', width: '7.72cm', height: '7.75cm', top: '0.48cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '0cm', border: '0.5pt solid #000' }}>
          <p className="gen-p" style={{ marginBottom: '10pt', lineHeight: '1.28', fontSize: '14pt' }}>{'เรียน คณบดี'}</p>
          <p className="gen-p" style={{ marginTop: '10pt', marginBottom: '10pt', lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '7.12cm' }} /></p>
          <p className="gen-p" style={{ marginTop: '10pt', marginBottom: '10pt', lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '7.12cm' }} /></p>
          <p className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '8pt' }} />
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '4.56cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'(                                                       )'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'หัวหน้าหน่วยจัดการงานวิจัย'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'คณะ'}<span className="gen-dots" style={{ width: '5.2cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '1.04cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.2cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.2cm' }} /></p>
        </div></div>
        <p data-wp="1" data-pi="19" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="1" data-pi="20" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="1" data-pi="21" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="1" data-pi="22" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="1" data-pi="23" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="1" data-pi="24" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="1" data-pi="25" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="1" data-pi="26" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="1" data-section-end="1" data-pi="27" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="28" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="29" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="30" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="31" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="32" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="33" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="34" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="35" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="36" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="2" data-pi="37" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'แบบฟอร์มการพิจารณากลั่นกรองข้อเสนอโครงการวิจัย'}</p>
        <p data-wp="2" data-pi="38" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'ระดับคณะ/หน่วยงาน'}</p>
        <p data-wp="2" data-pi="39" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'สำหรับ : หัวหน้าหน่วยจัดการงานวิจัย (RMU)'}</p>
        <p data-wp="2" data-pi="40" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'*******************************'}</p>
        <p data-wp="2" data-pi="41" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="42" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'โครงการวิจัยเรื่อง :'}</p>
        <p data-wp="2" data-pi="43" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f013', '15.70cm', 'left')}</p>
        <p data-wp="2" data-pi="44" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="45" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'หัวหน้าโครงการวิจัย'}</span>{fill('f014', '12.76cm', 'left')}{fill('f014_s2', '3.24cm')}</p>
        <p data-wp="2" data-pi="46" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="47" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'คณะ/หน่วยงาน'}</span>{fill('f015', '13.44cm', 'left')}{fill('f015_s2', '2.56cm')}</p>
        <p data-wp="2" data-pi="48" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="49" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <table data-wp="2" data-section-end="1" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '50%' }} />
            <col style={{ width: '50%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt', fontWeight: 700 }}>{'หน่วยจัดการงานวิจัย ('}<span style={{ fontSize: '12pt' }}>{'RMU)'}</span></p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt', fontWeight: 700 }}>{'สถาบันวิจัยและพัฒนา (สวพ.)'}</p>
              </th>
            </tr>
            <tr>
              <td style={{ borderBottom: 'none' }}>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{tick('x_sym52_0', 'box')}{' ข้อเสนอโครงการสอดคล้องกับประกาศรับข้อเสนอโครงการวิจัย'}</p>
                <p className="gen-p" style={{ paddingRight: '0.86cm', lineHeight: '1.28', fontSize: '14pt' }}>{tick('x_sym53_0', 'box')}{' คุณสมบัตินักวิจัยเป็นไปตามประกาศ'}</p>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{tick('x_sym54_0', 'box')}{' งบประมาณเป็นไปตามประกาศ'}</p>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{tick('x_sym55_0', 'box')}{' ความถูกต้องตามศาสตร์ของนักวิจัย'}</p>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'ข้อคิดเห็น'}</span>{fill('f016', '5.92cm')}</p>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{fill('f017', '7.28cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{fill('f018', '7.36cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{fill('f019', '7.28cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{fill('f020', '7.36cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{fill('f021', '7.28cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{fill('f022', '7.36cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{fill('f023', '7.28cm', 'left')}</p>
              </td>
              <td style={{ borderBottom: 'none' }}>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{tick('x_sym66_0', 'box')}{' เอกสารข้อเสนอโครงการผ่านระบบ RMU'}</p>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{tick('x_sym67_0', 'box')}{' งานสารบรรณมีความถูกต้อง'}</p>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{tick('x_sym68_0', 'box')}{' ข้อเสนอโครงการวิจัยมีรายละเอียดครบถ้วน'}</p>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{'     ตามแบบฟอร์มที่ได้กำหนด'}</p>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
                <p className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'ข้อคิดเห็น'}</span>{fill('f025', '5.92cm')}</p>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{fill('f026', '7.28cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{fill('f027', '7.36cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{fill('f028', '7.28cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{fill('f029', '7.36cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{fill('f030', '7.28cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{fill('f031', '7.36cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{fill('f032', '7.28cm', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderBottom: 'none' }}>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{fill('f024', '7.36cm', 'left')}</p>
              </td>
              <td style={{ borderBottom: 'none' }}>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{fill('f033', '7.36cm', 'left')}</p>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: 'none' }}>
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }} />
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'ลงชื่อ'}{fill('f034', '5.68cm')}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'('}{fill('f035', '4.72cm')}{')'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'วันที่'}{fill('f036', '1.27cm')}{'/'}{fill('f037', '1.27cm')}{'/'}{fill('f038', '1.27cm')}</p>
              </td>
              <td style={{ borderTop: 'none' }}>
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }} />
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'ลงชื่อ'}{fill('f039', '5.68cm')}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'('}{fill('f040', '4.72cm')}{')'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'ผู้อำนวยการสถาบันวิจัยและพัฒนา'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'วันที่'}{fill('f041', '1.27cm')}{'/'}{fill('f042', '1.27cm')}{'/'}{fill('f043', '1.27cm')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="3" data-pi="91" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <div className="gen-head" style={{ top: '0.99cm' }}>
          <p className="gen-p" style={{ textAlign: 'right', lineHeight: '1.28', fontSize: '16pt' }}>{'สวพ. 01 (แหล่งทุนภายนอก)'}</p>
        </div>
      </div>
    </>
  )
}

export default Sawapo01SubmitOut
