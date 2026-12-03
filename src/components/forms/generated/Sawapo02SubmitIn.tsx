import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * สวพ. 02 ส่งข้อเสนอโครงการวิจัย (ทุนภายใน)
 *
 * สร้างจากไฟล์ สวพ.02 ส่งข้อเสนอโครงการวิจัย.docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ 50996278a815 — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21.59x27.94cm ขอบ บน2.5cm ขวา2cm ล่าง2.54cm ซ้าย2.54cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21.59cm', '27.94cm', '2.5cm', '2cm', '2.54cm', '2.54cm', '16pt')

function Sawapo02SubmitIn(props: PaperFormProps) {
  const { fill, area, tick } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <p data-wp="1" data-pi="0" className="gen-p" style={{ textAlign: 'center', marginTop: '26pt', marginBottom: '3pt', lineHeight: '21pt', fontSize: '26pt', fontWeight: 700, position: 'relative', isolation: 'isolate' }}><img src='/aimentor/form-images/Sawapo02SubmitIn/image1.png' alt="" style={{ position: 'absolute', width: '1.36cm', height: '1.5cm', left: '-0.01cm', top: '-0.92cm', zIndex: -1 }} />{'บันทึกข้อความ'}</p>
        <p data-wp="1" data-pi="1" className="gen-p has-rule" style={{ lineHeight: '1.33', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '2.13cm', top: '0.63cm', width: '14.94cm' }} /><span style={{ fontSize: '20pt', fontWeight: 700 }}>{'ส่วนราชการ'}</span><span style={{ fontSize: '18pt' }}>{'  '}</span>{'คณะ/หน่วยงาน'}{fill('g000', '6.70cm', 'left')}{'โทร.'}{fill('t000', '4.74cm')}</p>
        <p data-wp="1" data-pi="2" className="gen-p has-rule" style={{ lineHeight: '1.33', fontSize: '20pt', fontWeight: 700, position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '9.42cm', top: '0.68cm', width: '7.66cm' }} />
        <span className="gen-rule" style={{ position: 'absolute', left: '0.32cm', top: '0.67cm', width: '8.14cm' }} />{'ที่'}{fill('g001', '1.71cm')}<span style={{ fontSize: '16pt' }}>{'/'}</span>{fill('g002', '1.83cm')}{fill('g003', '4.5cm')}{'วันที่'}{fill('t001', '7.69cm', 'left')}</p>
        <p data-wp="1" data-pi="3" className="gen-p has-rule" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '0.85cm', top: '0.66cm', width: '16.22cm' }} /><span style={{ fontSize: '20pt', fontWeight: 700 }}>{'เรื่อง'}</span><span style={{ fontSize: '20pt' }}>{'  '}</span>{'ขอส่งข้อเสนอโครงการวิจัย'}</p>
        <p data-wp="1" data-pi="4" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="5" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'เรียน'}</span>{'  คณบดี/ผู้บริหารหน่วยงาน'}{fill('f000', '11.06cm', 'left')}</p>
        <p data-wp="1" data-pi="6" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="7" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '2.5cm' }} />{'ข้าพเจ้า'}{fill('f001', '6.67cm', 'left')}{'ตำแหน่ง'}{fill('f002', '5.33cm')}</p>
        <p data-wp="1" data-pi="8" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }}>{'ขอส่งข้อเสนอโครงการวิจัย เพื่อขอรับการสนับสนุนทุนวิจัยภายใน (กองทุนวิจัย มหาวิทยาลัยราชภัฏอุตรดิตถ์)'}{fill('g004', '1.71cm')}{'โดยมีรายละเอียดดังนี้'}</p>
        <p data-wp="1" data-pi="9" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '18pt' }}><span style={{ display: 'inline-block', width: '2cm' }} /><span style={{ display: 'inline-block', width: '0cm' }} /><span style={{ fontSize: '16pt' }}>{'1.'}</span>{' ชื่อโครงการวิจัย'}{fill('f003', '11.42cm', 'left')}</p>
        <p data-wp="1" data-pi="10" className="gen-p" style={{ lineHeight: '1.33', fontSize: '18pt' }}>{fill('f004', '14.43cm', 'left')}{fill('f004_s2', '2.54cm')}{'ภายใต้แผนงาน'}{fill('f005', '11.88cm', 'left')}{fill('f005_s2', '2.63cm')}</p>
        <p data-wp="1" data-pi="11" className="gen-p" style={{ marginBottom: '12pt', lineHeight: '1.33', fontSize: '18pt' }}>{'ประจำปีงบประมาณ พ.ศ'}{fill('f006', '1.65cm')}{'งบประมาณ'}{fill('f007', '2.47cm')}{'บาท ('}{fill('f008', '5.66cm')}{') '}</p>
        <p data-wp="1" data-pi="12" className="gen-p" style={{ textAlign: 'justify', marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'     '}<span style={{ display: 'inline-block', width: '0.66cm' }} />{'จึงเรียนมาเพื่อโปรดพิจารณา'}</p>
        <p data-wp="1" data-pi="13" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="14" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="15" className="gen-p" style={{ textIndent: '2.49cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.05cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{fill('f009', '5.03cm')}</p>
        <p data-wp="1" data-pi="16" className="gen-p" style={{ textIndent: '2.49cm', lineHeight: '1.33', fontSize: '16pt' }}>{'                                        ('}{fill('f010', '5.39cm')}{')'}</p>
        <p data-wp="1" data-pi="17" className="gen-p" style={{ textAlign: 'center', textIndent: '2.49cm', lineHeight: '1.33', fontSize: '16pt' }}>{'      ผู้เสนอโครงการวิจัย'}</p>
        <p data-wp="1" data-pi="18" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <div data-wp="1" data-pi="19" className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '8.36cm', height: '7.78cm', top: '0.12cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '9.1cm', border: '0.5pt solid #000' }}>
          <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'เรียน ผู้อำนวยการสถาบันวิจัยและพัฒนา'}</p>
          <p className="gen-p" style={{ marginTop: '10pt', marginBottom: '10pt', lineHeight: '1.33', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '7.28cm' }} /></p>
          <p className="gen-p" style={{ marginTop: '10pt', marginBottom: '10pt', lineHeight: '1.33', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '7.28cm' }} /></p>
          <p className="gen-p gen-blank" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '14pt' }} />
          <p className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontSize: '8pt' }}>{'                  '}</span>{'   '}<span className="gen-dots" style={{ width: '4.64cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{'(                                                       )'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{'คณบดี'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{'คณะ'}<span className="gen-dots" style={{ width: '5.2cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '1.04cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.2cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.2cm' }} /></p>
          <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }} />
        </div>
        <div className="gen-textbox" style={{ position: 'absolute', width: '8.18cm', height: '7.83cm', top: '0.15cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '0cm', border: '0.5pt solid #000' }}>
          <p className="gen-p" style={{ marginBottom: '10pt', lineHeight: '1.33', fontSize: '14pt' }}>{'เรียน คณบดี'}</p>
          <p className="gen-p" style={{ marginTop: '10pt', marginBottom: '10pt', lineHeight: '1.33', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '7.36cm' }} /></p>
          <p className="gen-p" style={{ marginTop: '10pt', marginBottom: '10pt', lineHeight: '1.33', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '7.36cm' }} /></p>
          <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '8pt' }} />
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '4.56cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{'(                                                       )'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{'หัวหน้าหน่วยจัดการงานวิจัย'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{'คณะ'}<span className="gen-dots" style={{ width: '5.2cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '1.04cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.2cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.2cm' }} /></p>
        </div></div>
        <p data-wp="1" data-pi="20" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="21" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="22" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="23" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="24" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="1" data-section-end="1" data-pi="25" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="2" data-pi="26" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="2" data-pi="27" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="2" data-pi="28" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="2" data-pi="29" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="2" data-pi="30" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="2" data-pi="31" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'แบบฟอร์มการพิจารณากลั่นกรองข้อเสนอโครงการวิจัย'}</p>
        <p data-wp="2" data-pi="32" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ระดับคณะ/หน่วยงาน'}</p>
        <p data-wp="2" data-pi="33" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'สำหรับ : หัวหน้าหน่วยจัดการงานวิจัย (RMU)'}</p>
        <p data-wp="2" data-pi="34" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'*******************************'}</p>
        <p data-wp="2" data-pi="35" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="36" className="gen-p" style={{ textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'โครงการวิจัยเรื่อง : '}</span>{fill('f011', '12.16cm', 'left')}</p>
        <p data-wp="2" data-pi="37" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f012', '16.46cm', 'left')}</p>
        <p data-wp="2" data-pi="38" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'หัวหน้าโครงการวิจัย'}</span>{fill('f013', '13.35cm', 'left')}</p>
        <p data-wp="2" data-pi="39" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'คณะ/หน่วยงาน'}</span>{fill('f014', '14.08cm', 'left')}</p>
        <p data-wp="2" data-pi="40" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <table data-wp="2" data-section-end="1" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '51.65%' }} />
            <col style={{ width: '48.35%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'หน่วยจัดการงานวิจัย (RMU)'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'สถาบันวิจัยและพัฒนา (สวพ.)'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{tick('x_sym43_0', 'box')}{' ข้อเสนอโครงการสอดคล้องกับประกาศรับข้อเสนอโครงการวิจัย'}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{tick('x_sym44_0', 'box')}{' คุณสมบัตินักวิจัยเป็นไปตามประกาศ'}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{tick('x_sym45_0', 'box')}{' งบประมาณเป็นไปตามประกาศ'}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{tick('x_sym46_0', 'box')}{' ความถูกต้องตามศาสตร์ของนักวิจัย'}</p>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'ข้อคิดเห็น'}</span>{fill('f015', '6.96cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('f016', '8.27cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('f017', '8.27cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('f018', '8.27cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('f019', '8.27cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('f020', '8.27cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('f021', '8.27cm', 'left')}</p>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
                <p className="gen-p" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{'ลงชื่อ'}{fill('f022', '3.04cm')}</p>
                <p className="gen-p" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{'('}{fill('f023', '3.52cm')}{')'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{tick('x_sym59_0', 'box')}{' เอกสารข้อเสนอโครงการผ่านระบบ RMU'}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{tick('x_sym60_0', 'box')}{' งานสารบรรณมีความถูกต้อง'}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{tick('x_sym61_0', 'box')}{' ข้อเสนอโครงการวิจัยมีรายละเอียดครบถ้วน'}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'     ตามแบบฟอร์มที่ได้กำหนด'}</p>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'ข้อคิดเห็น'}</span>{fill('f027', '6.53cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('f028', '7.71cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('f029', '7.71cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('f030', '7.71cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('f031', '7.71cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('f032', '7.71cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('f033', '7.71cm', 'left')}</p>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
                <p className="gen-p" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{'ลงชื่อ'}{fill('f034', '3.04cm')}</p>
                <p className="gen-p" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{'('}{fill('f035', '3.52cm')}{')'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{'                                      ผอ.สวพ./รอง ผอ.สวพ.'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{'                                             วันที่'}{fill('f024', '1.27cm')}{'/'}{fill('f025', '1.04cm')}{'/'}{fill('f026', '0.88cm')}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'                                       วันที่'}{fill('f036', '1.27cm')}{'/'}{fill('f037', '1.04cm')}{'/'}{fill('f038', '0.88cm')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="3" data-pi="76" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="77" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="78" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="79" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="80" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="81" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="82" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="83" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="84" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="85" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '18pt', fontWeight: 700 }}>{'Check list ตรวจสอบความครบถ้วนตามเงื่อนไขประกาศทุน'}</p>
        <p data-wp="3" data-pi="86" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'สำหรับ : นักวิจัยที่เสนอข้อเสนอโครงการวิจัย'}</p>
        <p data-wp="3" data-pi="87" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'คำชี้แจง :'}</span>{' โปรดเขียนเครื่องหมาย '}{tick('x_sym87_0', 'box')}{' ในช่องสี่เหลี่ยม ('}{tick('x_sym87_1', 'box')}{') เพื่อตรวจสอบความครบถ้วนของข้อเสนอโครงการ'}{fill('g005', '0.85cm')}{fill('g006', '1.37cm')}{'  และเอกสารที่เกี่ยวข้อง '}</p>
        <p data-wp="3" data-pi="88" className="gen-p" style={{ marginTop: '12pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'1. สอดคล้องกับแผนงาน '}</p>
        <p data-wp="3" data-pi="89" className="gen-p" style={{ textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_sym89_0', 'box')}{' แผนงาน 1 งานวิจัยมุ่งสร้างองค์ความรู้พื้นฐาน (Basic Research) เพื่อสนับสนุนการศึกษาค้นคว้า'}{fill('g007', '1.83cm')}{'เชิงลึกสร้าง “องค์ความรู้ใหม่” ที่สามารถนำไปต่อยอดในอนาคตได้'}</p>
        <p data-wp="3" data-pi="90" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{tick('x_sym90_0', 'box')}<span style={{ color: '#ff0000' }}>{' แผนงาน 2 งานวิจัยมุ่งเป้า/Mini Preliminary Research  เป็นงานวิจัยที่ได้รับความเห็นชอบโจทย์วิจัยผ่านกระบวนการจัดเวทีพัฒนาข้อเสนอโครงการ  โดยสถาบันวิจัยและพัฒนา ในการเสริมสร้างศักยภาพนักจัดการงานวิจัย (Research Manager: RM) เพื่อใช้ในการเตรียมข้อมูล และเติมเต็มช่องว่างของการทำวิจัยเชิงพื้นที่ในระยะเริ่มต้น และสามารถนำไปต่อยอดในการพัฒนาข้อเสนอโครงการจากแหล่งทุนภายนอกอย่างมีประสิทธิภาพ '}</span></p>
        <div data-wp="3" data-pi="91" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '1.27cm', height: '0.89cm', top: '0.95cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: 'transparent', left: '-0.12cm' }}>
          <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '15pt' }} />
        </div><span style={{ display: 'inline-block', width: '1.27cm' }} />{tick('x_sym91_0', 'box')}<span style={{ color: '#ff0000' }}>{' แผนงาน 3 งานวิจัยด้านการศึกษา เพื่อส่งเสริมและสนับสนุนให้ครูพัฒนาคุณภาพการจัดการเรียนการสอนอย่างเป็นระบบ ผ่านการวิจัย การพัฒนานวัตกรรม และการออกแบบสื่อการเรียนการสอน รวมถึงการวิจัยในชั้นเรียน เพื่อยกระดับผลสัมฤทธิ์ทางการเรียน สมรรถนะ และคุณลักษณะอันพึงประสงค์ของผู้เรียนให้สอดคล้องกับหลักสูตรการศึกษาขั้นพื้นฐาน'}</span></div>
        <div data-wp="3" data-pi="92" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '1.27cm', height: '0.89cm', top: '0.95cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: 'transparent', left: '-0.12cm' }}>
          <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '15pt' }} />
        </div><span style={{ display: 'inline-block', width: '1.27cm' }} />{tick('x_sym92_0', 'box')}<span style={{ color: '#ff0000' }}>{' แผนงาน 4 งานวิจัยสถาบัน เพื่อพัฒนาระบบและกระบวนการทำงานของหน่วยงานให้มีประสิทธิภาพ ลดความซ้ำซ้อนในการปฏิบัติงาน ยกระดับคุณภาพการให้บริการของหน่วยงาน และสนับสนุนการขับเคลื่อนนโยบายเชิงบริหารในระดับคณะและมหาวิทยาลัยให้เป็นไปอย่างมีประสิทธิภาพ'}</span></div>
        <p data-wp="3" data-section-end="1" data-pi="93" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="94" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'2. งบประมาณ'}{fill('f039', '2.74cm')}{' บาท '}</p>
        <p data-wp="4" data-pi="95" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ color: '#ff0000' }}>{'ระบุผลผลิต และประเภทผลผลิต (อ้างอิงจากประกาศมหาวิทยาลัยราชภัฏอุตรดิตถ์ เรื่อง การเปิดรับข้อเสนอโครงการวิจัย (ทุนภายใน) ประจำปีงบประมาณ พ.ศ. 2569)'}</span></p>
        <p data-wp="4" data-pi="96" className="gen-p" style={{ textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{'2.1 '}{fill('f040', '5.21cm')}</p>
        <p data-wp="4" data-pi="97" className="gen-p" style={{ textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{'2.2 '}{fill('f041', '5.14cm')}</p>
        <p data-wp="4" data-pi="98" className="gen-p" style={{ textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{'2.3 '}{fill('f042', '5.12cm')}</p>
        <p data-wp="4" data-pi="99" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="100" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'3. ประเภทโครงการ'}</p>
        <p data-wp="4" data-pi="101" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{tick('x_sym101_0', 'box')}{' โครงการเดี่ยว'}</p>
        <p data-wp="4" data-pi="102" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{tick('x_sym102_0', 'box')}{' ชุดโครงการระยะเวลา 1 ปี'}</p>
        <p data-wp="4" data-pi="103" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{tick('x_sym103_0', 'box')}{' ชุดโครงการระยะเวลา 2-3 ปี'}</p>
        <p data-wp="4" data-pi="104" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{tick('x_sym104_0', 'box')}{' โครงการย่อยภายใต้ชุดโครงการ (ระบุชื่อชุดโครงการ)'}{fill('f043', '7.41cm', 'left')}</p>
        <p data-wp="4" data-pi="105" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{area('f044', '1.5cm')}</p>
        <p data-wp="4" data-pi="106" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="107" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="108" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'4. มีนักวิจัยหน้าใหม่ในโครงการ (นักวิจัยที่มีคุณวุฒิสุดท้ายไม่เกิน ๕ ปี)'}</p>
        <table data-wp="4" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '11.47%' }} />
            <col style={{ width: '42.83%' }} />
            <col style={{ width: '16.36%' }} />
            <col style={{ width: '14.53%' }} />
            <col style={{ width: '14.81%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'ลำดับ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'ชื่อ-สกุล'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'สังกัด'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'วุฒิการศึกษา'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'ปีที่สำเร็จ'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c000', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c001', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c002', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c003', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c004', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c005', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c006', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c007', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c008', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c009', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="4" data-pi="124" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="125" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="126" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'5.โครงการวิจัยที่อยู่ระหว่างดำเนินการ (เฉพาะหัวหน้าโครงการ)'}</p>
        <table data-wp="4" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '11.47%' }} />
            <col style={{ width: '42.83%' }} />
            <col style={{ width: '16.36%' }} />
            <col style={{ width: '14.53%' }} />
            <col style={{ width: '14.81%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'ลำดับ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'ชื่อโครงการวิจัย'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'แหล่งทุน'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'ปีงบประมาณ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'งบประมาณ'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c010', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c011', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c012', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c013', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c014', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c015', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c016', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c017', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c018', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c019', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="4" data-pi="142" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="143" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'6. ผ่านการอบรมหลักสูตรทรัพย์สินทางปัญญา '}</p>
        <p data-wp="4" data-pi="144" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{' '}<span style={{ display: 'inline-block', width: '1.15cm' }} />{tick('x_sym144_0', 'box')}{'  มี  (ถ้ามี กรุณาแนบเอกสารแนบ/ใบประกาศนียบัตร)'}</p>
        <p data-wp="4" data-section-end="1" data-pi="145" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_sym145_0', 'box')}{' ไม่มี '}</p>
        <p data-wp="5" data-pi="146" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="5" data-pi="147" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'7. ผ่านการอบรม หลักสูตรจริยธรรมงานวิจัยในมนุษย์'}</p>
        <p data-wp="5" data-pi="148" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{tick('x_sym148_0', 'box')}{' มี (ระบุชื่อหลักสูตร'}{fill('f045', '7.59cm', 'left')}{' วันหมดอายุ'}{fill('f046', '2.47cm')}{')'}</p>
        <p data-wp="5" data-pi="149" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{tick('x_sym149_0', 'box')}{' ไม่มี '}</p>
        <p data-wp="5" data-pi="150" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="5" data-pi="151" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="5" data-pi="152" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="5" data-pi="153" className="gen-p" style={{ textAlign: 'center', paddingLeft: '7.62cm', lineHeight: '1.33', fontSize: '16pt' }}>{'ลงนาม'}{fill('f047', '3.99cm')}</p>
        <p data-wp="5" data-pi="154" className="gen-p" style={{ textAlign: 'center', paddingLeft: '7.62cm', lineHeight: '1.33', fontSize: '16pt' }}>{'('}{fill('f048', '4.15cm')}{')'}</p>
        <p data-wp="5" data-pi="155" className="gen-p" style={{ textAlign: 'center', paddingLeft: '7.62cm', lineHeight: '1.33', fontSize: '16pt', fontStyle: 'italic' }}>{'หัวหน้าโครงการ'}</p>
        <p data-wp="5" data-pi="156" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <div className="gen-head" style={{ top: '1.27cm' }}>
          <p className="gen-p" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{'สวพ. 02'}</p>
        </div>
      </div>
    </>
  )
}

export default Sawapo02SubmitIn
