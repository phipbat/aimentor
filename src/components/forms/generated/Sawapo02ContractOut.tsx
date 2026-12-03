import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * สวพ. 02 ขอจัดทำเอกสารประกอบการทำสัญญา (ทุนภายนอก)
 *
 * สร้างจากไฟล์ แบบฟอร์ม สวพ.02 หนังสือขอความอนุเคราะห์ดำเนินการจัดทำเอกสารประกอบการทำสัญญาโครงการวิจัย (แหล่งทุนภายนอก).docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ de750760ed9a — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21x29.7cm ขอบ บน1.75cm ขวา2.25cm ล่าง1.5cm ซ้าย2.75cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21cm', '29.7cm', '1.75cm', '2.25cm', '1.5cm', '2.75cm', '16pt')

function Sawapo02ContractOut(props: PaperFormProps) {
  const { fill } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <p data-wp="1" data-pi="0" className="gen-p" style={{ marginTop: '26pt', marginBottom: '3pt', lineHeight: '21pt', fontSize: '29pt', fontWeight: 700, position: 'relative', isolation: 'isolate' }}><img src='/aimentor/form-images/Sawapo02ContractOut/image1.png' alt="" style={{ position: 'absolute', width: '1.36cm', height: '1.5cm', left: '-0.01cm', top: '-0.92cm', zIndex: -1 }} /><span style={{ display: 'inline-block', width: '6.35cm' }} />{'บันทึกข้อความ'}</p>
        <p data-wp="1" data-pi="1" className="gen-p has-rule" style={{ lineHeight: '1.28', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '2.33cm', top: '0.66cm', width: '13.65cm' }} /><span style={{ fontSize: '20pt', fontWeight: 700 }}>{'ส่วนราชการ'}</span>{'  คณะ'}{fill('g000', '4.02cm')}{'มหาวิทยาลัยราชภัฏอุตรดิตถ์ โทร.0000'}</p>
        <p data-wp="1" data-pi="2" className="gen-p has-rule" style={{ lineHeight: '1.28', fontSize: '20pt', fontWeight: 700, position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '0.32cm', top: '0.67cm', width: '7.62cm' }} />
        <span className="gen-rule" style={{ position: 'absolute', left: '8.79cm', top: '0.68cm', width: '7.2cm' }} />{'ที่'}{fill('g001', '1.83cm')}<span style={{ fontSize: '16pt' }}>{'/ '}</span>{fill('g002', '5.52cm')}{'วันที่'}{fill('t000', '7.18cm', 'left')}</p>
        <p data-wp="1" data-pi="3" className="gen-p has-rule" style={{ textIndent: '-1.25cm', paddingLeft: '1.25cm', marginBottom: '6pt', lineHeight: '1.28', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '0.93cm', top: '0.69cm', width: '15.04cm' }} /><span style={{ fontSize: '20pt', fontWeight: 700 }}>{'เรื่อง'}</span>{fill('g003', '0.39cm')}{'ขอส่งข้อเสนอโครงการวิจัย'}</p>
        <p data-wp="1" data-pi="4" className="gen-p" style={{ textIndent: '-1.25cm', paddingLeft: '1.25cm', marginBottom: '6pt', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'เรียน'}</span><span style={{ display: 'inline-block', width: '0.5cm' }} />{'คณบดี/ผู้บริหารหน่วยงาน'}{fill('f000', '1.27cm')}</p>
        <p data-wp="1" data-pi="5" className="gen-p" style={{ textIndent: '1.5cm', marginTop: '12pt', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.04cm' }} />{'ตามที่ '}{fill('f001', '8.69cm', 'left')}<span style={{ color: '#ee0000' }}>{' (ใส่ชื่อแหล่งทุนภายนอก เช่น สำนักงานการวิจัยแห่งชาติ (วช.) หน่วยบริหารและจัดการทุนด้านการพัฒนาระดับพื้นที่(บพท.))             '}</span>{'ได้ประกาศผลการพิจารณาอนุมัติทุนอุดหนุนโครงการวิจัย ภายใต้กรอบการวิจัย'}{fill('f002', '3.84cm')}{' ประจำปีงบประมาณ พ.ศ. '}{fill('f003', '1.28cm')}{' ซึ่ง ผู้ช่วยศาสตราจารย/นาย/นางสาว'}{fill('f004', '3.75cm')}{'              ได้รับอนุมัติทุนอุดหนุนโครงการวิจัย เรื่อง “'}{fill('f005', '9.51cm', 'left')}{'” งบประมาณรวม '}{fill('f006', '3.47cm')}{'บาท ('}{fill('f007', '5.03cm')}{') ระยะเวลาดำเนินโครงการ '}{fill('f008', '0.63cm')}{' เดือน ตั้งแต่วันที่ '}{fill('f009', '0.42cm')}{' เดือน'}{fill('f010', '1.27cm')}{' พ.ศ. 25'}{fill('f011', '0.42cm')}{' ถึง วันที่ '}{fill('f012', '0.42cm')}{' เดือน'}{fill('f013', '1.27cm')}{' พ.ศ. 25'}{fill('f014', '0.42cm')}{' นั้น'}</p>
        <p data-wp="1" data-pi="6" className="gen-p" style={{ textAlign: 'justify', textIndent: '2.5cm', marginTop: '6pt', lineHeight: '1.28', fontSize: '16pt' }}>{'ในการนี้ เพื่อเตรียมการรองรับงบประมาณอุดหนุนการวิจัยให้เป็นไปตามคุณสมบัติและเงื่อนไขการรับทุนวิจัย เป็นไปด้วยความเรียบร้อย จึงขอความอนุเคราะห์สถาบันวิจัยและพัฒนา ดำเนินการจัดทำเอกสารประกอบการจัดทำสัญญาทุนวิจัยของโครงการดังกล่าวข้างต้น รายละเอียดตามเอกสารที่แนบมาพร้อมนี้'}<span style={{ fontSize: '14pt' }}>{' '}</span><span style={{ color: '#ee0000' }}>{'(เอกสารที่นักวิจัยต้องแนบมาด้วย คือ 1) หนังสือ/ประกาศ แจ้งอนุมัติทุนอุดหนุนโครงการวิจัย ไฟล์ข้อเสนอโครงการวิจัย 2) ไฟล์ WORD และ PDF ส่งมายัง อีเมล en'}</span>{'gagement@uru.ac.th )'}</p>
        <p data-wp="1" data-pi="7" className="gen-p" style={{ textAlign: 'justify', textIndent: '2.5cm', marginTop: '18pt', lineHeight: '1.28', fontSize: '16pt' }}>{'จึงเรียนมาเพื่อโปรดพิจารณา '}</p>
        <p data-wp="1" data-pi="8" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '20pt' }} />
        <p data-wp="1" data-pi="9" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="10" className="gen-p" style={{ textIndent: '8.25cm', lineHeight: '1.28', fontSize: '16pt' }}>{fill('f015', '4.75cm')}</p>
        <p data-wp="1" data-pi="11" className="gen-p" style={{ textIndent: '8cm', lineHeight: '1.28', fontSize: '16pt' }}>{'('}{fill('f016', '5.12cm')}{')  '}</p>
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
        <p data-wp="1" data-section-end="1" data-pi="26" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="27" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="28" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="29" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="30" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="31" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="32" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="33" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <div className="gen-head" style={{ top: '0.99cm' }}>
          <p className="gen-p" style={{ textAlign: 'right', lineHeight: '1.28', fontSize: '16pt' }}>{'สวพ. 02 (แหล่งทุนภายนอก)'}</p>
        </div>
      </div>
    </>
  )
}

export default Sawapo02ContractOut
