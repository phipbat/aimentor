import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * สวพ. 05 ส่ง (ร่าง) รายงานการวิจัยฉบับสมบูรณ์ (ทุนภายใน/FF)
 *
 * สร้างจากไฟล์ สวพ.05 ส่ง (ร่าง) รายงานการวิจัยฉบับสมบูรณ์.docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ e77b3ac513d2 — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21.59x27.94cm ขอบ บน2.5cm ขวา2cm ล่าง2.54cm ซ้าย2.54cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21.59cm', '27.94cm', '2.5cm', '2cm', '2.54cm', '2.54cm', '16pt')

function Sawapo05DraftIn(props: PaperFormProps) {
  const { fill } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <p data-wp="1" data-pi="0" className="gen-p" style={{ textAlign: 'center', marginTop: '26pt', marginBottom: '3pt', lineHeight: '21pt', fontSize: '26pt', fontWeight: 700, position: 'relative', isolation: 'isolate' }}><img src='/aimentor/form-images/Sawapo05DraftIn/image1.png' alt="" style={{ position: 'absolute', width: '1.36cm', height: '1.5cm', left: '-0.01cm', top: '-0.92cm', zIndex: -1 }} />{'บันทึกข้อความ'}</p>
        <p data-wp="1" data-pi="1" className="gen-p has-rule" style={{ lineHeight: '1.28', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '2.13cm', top: '0.63cm', width: '14.94cm' }} /><span style={{ fontSize: '18pt', fontWeight: 700 }}>{'ส่วนราชการ'}</span><span style={{ fontSize: '18pt' }}>{'  '}</span>{'คณะ/หน่วยงาน'}{fill('g000', '6.70cm', 'left')}{'โทร.'}{fill('t000', '4.98cm')}</p>
        <p data-wp="1" data-pi="2" className="gen-p has-rule" style={{ lineHeight: '1.28', fontSize: '20pt', fontWeight: 700, position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '9.42cm', top: '0.68cm', width: '7.66cm' }} />
        <span className="gen-rule" style={{ position: 'absolute', left: '0.32cm', top: '0.67cm', width: '8.14cm' }} /><span style={{ fontSize: '18pt' }}>{'ที่'}</span>{fill('g001', '1.71cm')}<span style={{ fontSize: '16pt' }}>{'/'}</span>{fill('g002', '1.83cm')}{fill('g003', '4.53cm')}{'วันที่'}{fill('t001', '7.69cm', 'left')}</p>
        <p data-wp="1" data-pi="3" className="gen-p has-rule" style={{ textAlign: 'justify', lineHeight: '1.28', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '0.85cm', top: '0.66cm', width: '16.22cm' }} /><span style={{ fontSize: '18pt', fontWeight: 700 }}>{'เรื่อง'}</span><span style={{ fontSize: '20pt' }}>{'  '}</span>{'ขอส่ง (ร่าง) รายงานวิจัยฉบับสมบูรณ์'}</p>
        <p data-wp="1" data-pi="4" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="5" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'เรียน'}</span>{'  คณบดี/ผู้บริหารหน่วยงาน'}{fill('f000', '11.06cm', 'left')}</p>
        <p data-wp="1" data-pi="6" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="7" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '2.5cm' }} />{'ข้าพเจ้า'}{fill('f001', '6.67cm', 'left')}{'สังกัด'}{fill('f002', '5.39cm')}</p>
        <p data-wp="1" data-pi="8" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.28', fontSize: '16pt' }}>{'ขอส่ง (ร่าง) รายงานการวิจัยเรื่อง'}{fill('f003', '10.06cm', 'left')}{'งบประมาณ'}{fill('f004', '4.21cm')}{'บาท ('}{fill('f005', '4.30cm')}{'บาทถ้วน) จำนวน ๒ เล่ม เพื่อให้สถาบันวิจัยและพัฒนา พิจารณาดำเนินการส่ง (ร่าง) รายงานการวิจัยฉบับสมบูรณ์ ให้ผู้ทรงคุณวุฒิพิจารณาประเมินต่อไป '}<span style={{ display: 'inline-block', width: '1.18cm' }} /><span style={{ fontSize: '18pt' }}>{' '}</span></p>
        <p data-wp="1" data-pi="9" className="gen-p" style={{ textAlign: 'justify', marginTop: '6pt', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'     '}<span style={{ display: 'inline-block', width: '0.66cm' }} />{'จึงเรียนมาเพื่อโปรดพิจารณา'}</p>
        <p data-wp="1" data-pi="10" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="11" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="12" className="gen-p" style={{ textIndent: '2.49cm', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.05cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{fill('f006', '5.03cm')}</p>
        <p data-wp="1" data-pi="13" className="gen-p" style={{ textIndent: '2.49cm', lineHeight: '1.28', fontSize: '16pt' }}>{'                                        ('}{fill('f007', '5.39cm')}{')'}</p>
        <p data-wp="1" data-pi="14" className="gen-p" style={{ textAlign: 'center', textIndent: '2.49cm', lineHeight: '1.28', fontSize: '16pt' }}>{'      หัวหน้าโครงการวิจัย'}</p>
        <p data-wp="1" data-pi="15" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <div data-wp="1" data-pi="16" className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '7.91cm', height: '7.96cm', top: '0.11cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '9.1cm', border: '0.5pt solid #000' }}>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{'เรียน ผู้อำนวยการสถาบันวิจัยและพัฒนา'}</p>
          <p className="gen-p" style={{ marginTop: '10pt', marginBottom: '10pt', lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '7.36cm' }} /></p>
          <p className="gen-p" style={{ marginTop: '10pt', marginBottom: '10pt', lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '7.36cm' }} /></p>
          <p className="gen-p" style={{ marginTop: '10pt', marginBottom: '10pt', lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '7.36cm' }} /></p>
          <p className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '8pt' }} />
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '4.56cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'(                                                       )'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'คณบดี'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'คณะ'}<span className="gen-dots" style={{ width: '5.2cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '1.04cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.2cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.2cm' }} /></p>
          <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }} />
        </div>
        <div className="gen-textbox" style={{ position: 'absolute', width: '7.91cm', height: '7.92cm', top: '0.15cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '0cm', border: '0.5pt solid #000' }}>
          <p className="gen-p" style={{ marginBottom: '10pt', lineHeight: '1.28', fontSize: '14pt' }}>{'เรียน คณบดี'}</p>
          <p className="gen-p" style={{ marginTop: '10pt', marginBottom: '10pt', lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '7.36cm' }} /></p>
          <p className="gen-p" style={{ marginTop: '10pt', marginBottom: '10pt', lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '7.36cm' }} /></p>
          <p className="gen-p" style={{ marginTop: '10pt', marginBottom: '10pt', lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '7.36cm' }} /></p>
          <p className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '8pt' }} />
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '4.56cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'(                                                       )'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'หัวหน้าหน่วยจัดการงานวิจัย'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'คณะ'}<span className="gen-dots" style={{ width: '5.2cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '1.04cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.2cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.2cm' }} /></p>
        </div></div>
        <p data-wp="1" data-pi="17" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="18" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="19" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="20" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="21" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="22" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="23" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="24" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="25" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="26" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-section-end="1" data-pi="27" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="2" data-pi="28" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="2" data-pi="29" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="2" data-pi="30" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="2" data-pi="31" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="2" data-pi="32" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="2" data-pi="33" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt', fontWeight: 700 }}>{'ตัวอย่างการจัดทำเล่มรายงาน'}</p>
        <p data-wp="2" data-pi="34" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}><img src='/aimentor/form-images/Sawapo05DraftIn/image2.jpg' alt="" style={{ width: '11.24cm', height: '10.93cm', verticalAlign: 'middle' }} /></p>
        <div className="gen-head" style={{ top: '1.27cm' }}>
          <p className="gen-p" style={{ textAlign: 'right', lineHeight: '1.28', fontSize: '16pt' }}>{'สวพ. 05'}</p>
        </div>
      </div>
    </>
  )
}

export default Sawapo05DraftIn
