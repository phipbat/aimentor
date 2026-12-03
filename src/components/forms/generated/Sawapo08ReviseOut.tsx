import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * สวพ. 08 ส่ง (ร่าง) รายงานฉบับสมบูรณ์แก้ไขตามผลประเมิน (ทุนภายนอก)
 *
 * สร้างจากไฟล์ แบบฟอร์ม สวพ.08 ส่ง (ร่าง) รายงานวิจัยฉบับสมบูรณ์แก้ไขตามผลประเมิน.docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ c6854a1bac12 — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21.59x27.94cm ขอบ บน2.5cm ขวา2cm ล่าง1cm ซ้าย2.54cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21.59cm', '27.94cm', '2.5cm', '2cm', '1cm', '2.54cm', '16pt')

function Sawapo08ReviseOut(props: PaperFormProps) {
  const { fill } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <p data-wp="1" data-pi="0" className="gen-p" style={{ textAlign: 'center', marginTop: '26pt', marginBottom: '3pt', lineHeight: '21pt', fontSize: '26pt', fontWeight: 700, position: 'relative', isolation: 'isolate' }}><img src='/aimentor/form-images/Sawapo08ReviseOut/image1.png' alt="" style={{ position: 'absolute', width: '1.36cm', height: '1.5cm', left: '-0.01cm', top: '-0.92cm', zIndex: -1 }} />{'บันทึกข้อความ'}</p>
        <p data-wp="1" data-pi="1" className="gen-p has-rule" style={{ lineHeight: '1.28', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '2.13cm', top: '0.63cm', width: '14.94cm' }} /><span style={{ fontSize: '18pt', fontWeight: 700 }}>{'ส่วนราชการ'}</span><span style={{ fontSize: '18pt' }}>{'  '}</span>{'คณะ/หน่วยงาน'}{fill('g000', '6.70cm', 'left')}{'โทร.'}{fill('t000', '4.98cm')}</p>
        <p data-wp="1" data-pi="2" className="gen-p has-rule" style={{ lineHeight: '1.28', fontSize: '20pt', fontWeight: 700, position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '9.42cm', top: '0.68cm', width: '7.66cm' }} />
        <span className="gen-rule" style={{ position: 'absolute', left: '0.32cm', top: '0.67cm', width: '8.14cm' }} /><span style={{ fontSize: '18pt' }}>{'ที่'}</span>{fill('g001', '1.71cm')}<span style={{ fontSize: '16pt' }}>{'/'}</span>{fill('g002', '1.83cm')}{fill('g003', '4.53cm')}{'วันที่'}{fill('t001', '7.69cm', 'left')}</p>
        <p data-wp="1" data-pi="3" className="gen-p has-rule" style={{ textAlign: 'justify', lineHeight: '1.28', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '0.85cm', top: '0.66cm', width: '16.22cm' }} /><span style={{ fontSize: '18pt', fontWeight: 700 }}>{'เรื่อง'}</span><span style={{ fontSize: '20pt' }}>{'  '}</span>{'ขอส่ง (ร่าง) รายงานวิจัยฉบับสมบูรณ์แก้ไขตามผลประเมิน'}</p>
        <p data-wp="1" data-pi="4" className="gen-p" style={{ marginTop: '6pt', marginBottom: '6pt', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'เรียน'}</span>{'  คณบดี/ผู้บริหารหน่วยงาน'}{fill('f000', '11.06cm', 'left')}</p>
        <p data-wp="1" data-pi="5" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'เอกสารแนบ'}</span>{fill('g004', '0.37cm')}{'๑. (ร่าง) รายงานวิจัยฉบับแก้ไข'}{fill('g005', '3.43cm')}{'จำนวน  ๑  เล่ม'}</p>
        <p data-wp="1" data-pi="6" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '2.25cm' }} />{'๒. แบบชี้แจงการแก้ไขรายงานการวิจัย'}{fill('g006', '2.34cm')}{'จำนวน  ๑  ชุด'}</p>
        <p data-wp="1" data-pi="7" className="gen-p" style={{ marginTop: '8pt', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '2.5cm' }} />{'ตามบันทึกที่อ้างถึง สถาบันวิจัยและพัฒนา ได้ส่งผลการประเมินคุณภาพ (ร่าง) รายงานวิจัยฉบับสมบูรณ์  เรื่อง '}{fill('f001', '13.16cm', 'left')}{fill('f001_s2', '0.74cm')}{' ปีงบประมาณ '}{fill('f002', '2.29cm')}{'  ให้แก่ข้าพเจ้าเพื่อดำเนินการแก้ไขตามข้อเสนอแนะของผู้ทรงคุณวุฒินั้น  '}</p>
        <p data-wp="1" data-pi="8" className="gen-p" style={{ textAlign: 'justify', marginTop: '6pt', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '2.5cm' }} />{'บัดนี้ ข้าพเจ้าได้ดำเนินการปรับแก้ (ร่าง) รายงานวิจัยตามข้อเสนอแนะของผู้ทรงคุณวุฒิ เป็นที่เรียบร้อยแล้ว  จึงขอส่ง (ร่าง) รายงานวิจัยฉบับสมบูรณ์แก้ไขตามผลประเมิน ดังรายละเอียดตามแบบชี้แจงรายงานการวิจัยที่แนบมาพร้อมนี้ เพื่อขออนุมัติจัดทำเล่มรายงานวิจัยฉบับสมบูรณ์ต่อไป'}</p>
        <p data-wp="1" data-pi="9" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.27cm', paddingLeft: '1.22cm', marginTop: '6pt', marginBottom: '6pt', lineHeight: '1.28', fontSize: '16pt' }}>{'จึงเรียนมาเพื่อโปรดพิจารณา'}</p>
        <p data-wp="1" data-pi="10" className="gen-p" style={{ textIndent: '2.49cm', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '5.51cm' }} /><span style={{ display: 'inline-block', width: '0cm' }} /><span style={{ display: 'inline-block', width: '0cm' }} /><span style={{ display: 'inline-block', width: '0cm' }} /><span style={{ display: 'inline-block', width: '0cm' }} />{fill('f003', '5.12cm')}</p>
        <p data-wp="1" data-pi="11" className="gen-p" style={{ textIndent: '2.49cm', lineHeight: '1.28', fontSize: '16pt' }}>{'                                           ('}{fill('f004', '5.39cm')}{')'}</p>
        <p data-wp="1" data-pi="12" className="gen-p" style={{ textAlign: 'center', textIndent: '2.49cm', lineHeight: '1.28', fontSize: '16pt' }}>{'               นักวิจัย'}</p>
        <p data-wp="1" data-pi="13" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="14" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '12pt' }} />
        <div data-wp="1" data-pi="15" className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '7.91cm', height: '6.96cm', top: '0.12cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '9.21cm', border: '0.5pt solid #000' }}>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{'เรียน ผู้อำนวยการสถาบันวิจัยและพัฒนา'}</p>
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
        <div className="gen-textbox" style={{ position: 'absolute', width: '7.91cm', height: '6.92cm', top: '0.16cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '0cm', border: '0.5pt solid #000' }}>
          <p className="gen-p" style={{ marginBottom: '10pt', lineHeight: '1.28', fontSize: '14pt' }}>{'เรียน คณบดี'}</p>
          <p className="gen-p" style={{ marginTop: '10pt', marginBottom: '10pt', lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '7.36cm' }} /></p>
          <p className="gen-p" style={{ marginTop: '10pt', marginBottom: '10pt', lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '7.36cm' }} /></p>
          <p className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '8pt' }} />
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '4.56cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'(                                                       )'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'หัวหน้าหน่วยจัดการงานวิจัย'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'คณะ'}<span className="gen-dots" style={{ width: '5.2cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '1.04cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.2cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.2cm' }} /></p>
        </div></div>
        <p data-wp="1" data-pi="16" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="17" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="18" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="19" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="20" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="21" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="22" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-section-end="1" data-pi="23" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '14pt' }} />
        <p data-wp="2" data-pi="24" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'แบบชี้แจงการแก้ไขรายงานการวิจัย'}</p>
        <p data-wp="2" data-pi="25" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '18pt' }} />
        <p data-wp="2" data-pi="26" className="gen-p" style={{ marginBottom: '6pt', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'ชื่อโครงการวิจัย'}</span>{fill('f005', '14.15cm', 'left')}</p>
        <p data-wp="2" data-pi="27" className="gen-p" style={{ marginBottom: '6pt', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'ชื่อนักวิจัย'}</span>{fill('f006', '9.02cm', 'left')}{'งบประมาณ'}{fill('f007', '3.75cm')}{'บาท'}</p>
        <p data-wp="2" data-pi="28" className="gen-p" style={{ marginBottom: '6pt', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'สัญญาทุนเลขที่ '}</span>{fill('f008', '8.11cm', 'left')}{'ลงวันที่'}{fill('f009', '5.03cm')}</p>
        <p data-wp="2" data-pi="29" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'ประเภทรายงานการวิจัยที่ปรับแก้'}</p>
        <p data-wp="2" data-pi="30" className="gen-p" style={{ paddingLeft: '1.25cm', lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'⃞ รายงานความก้าวหน้างานวิจัย'}{fill('g007', '0.3cm')}{'⃞ รายงานวิจัยฉบับสมบูรณ์'}</p>
        <p data-wp="2" data-pi="31" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="32" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'คำชี้แจง'}</span>{fill('g008', '0.42cm')}{'การปรับแก้รายงานการวิจัย'}</p>
        <p data-wp="2" data-pi="33" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '7pt' }} />
        <p data-wp="2" data-pi="34" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ fontWeight: 700 }}>{'⃞ '}</span>{'ตามที่สถาบันวิจัยและพัฒนาได้แจ้งให้นักวิจัยได้ปรับแก้ตามข้อเสนอแนะของผู้ทรงคุณวุฒิ ซึ่งนักวิจัย'}{fill('g009', '2.07cm')}{'ได้ปรับแก้งานวิจัยตามข้อเสนอแนะของผู้ทรงคุณวุฒิตามประเด็น ดังนี้'}</p>
        <p data-wp="2" data-pi="35" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f010', '16.73cm', 'left')}</p>
        <p data-wp="2" data-pi="36" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f011', '16.73cm', 'left')}</p>
        <p data-wp="2" data-pi="37" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f012', '16.73cm', 'left')}</p>
        <p data-wp="2" data-pi="38" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f013', '16.73cm', 'left')}</p>
        <p data-wp="2" data-pi="39" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f014', '16.73cm', 'left')}</p>
        <p data-wp="2" data-pi="40" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f015', '16.73cm', 'left')}</p>
        <p data-wp="2" data-pi="41" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f016', '16.73cm', 'left')}</p>
        <p data-wp="2" data-pi="42" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f017', '16.73cm', 'left')}</p>
        <p data-wp="2" data-pi="43" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f018', '16.73cm', 'left')}</p>
        <p data-wp="2" data-pi="44" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f019', '16.73cm', 'left')}</p>
        <p data-wp="2" data-pi="45" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f020', '16.73cm', 'left')}</p>
        <p data-wp="2" data-pi="46" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f021', '16.73cm', 'left')}</p>
        <p data-wp="2" data-pi="47" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f022', '16.73cm', 'left')}</p>
        <p data-wp="2" data-pi="48" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f023', '16.73cm', 'left')}</p>
        <p data-wp="2" data-pi="49" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f024', '16.73cm', 'left')}</p>
        <p data-wp="2" data-pi="50" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f025', '16.73cm', 'left')}</p>
        <p data-wp="2" data-pi="51" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f026', '16.73cm', 'left')}</p>
        <p data-wp="2" data-pi="52" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f027', '16.73cm', 'left')}</p>
        <p data-wp="2" data-pi="53" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f028', '16.73cm', 'left')}</p>
        <p data-wp="2" data-section-end="1" data-pi="54" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f029', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="55" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="56" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="57" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="58" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="59" className="gen-p" style={{ textIndent: '1.25cm', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'⃞ '}</span>{'ตามที่สถาบันวิจัยและพัฒนาได้แจ้งให้นักวิจัยได้ปรับแก้รายงานการวิจัย ตามข้อเสนอแนะของผู้ทรงคุณวุฒินั้น นักวิจัยไม่ขอปรับแก้ตามข้อเสนอแนะดังกล่าว เนื่องจาก'}</p>
        <p data-wp="3" data-pi="60" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f030', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="61" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f031', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="62" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f032', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="63" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f033', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="64" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f034', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="65" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f035', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="66" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f036', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="67" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f037', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="68" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f038', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="69" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f039', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="70" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f040', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="71" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f041', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="72" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f042', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="73" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f043', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="74" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f044', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="75" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f045', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="76" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f046', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="77" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f047', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="78" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f048', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="79" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f049', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="80" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f050', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="81" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f051', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="82" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f052', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="83" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f053', '16.73cm', 'left')}</p>
        <p data-wp="3" data-pi="84" className="gen-p" style={{ paddingLeft: '1.27cm', marginBottom: '6pt', lineHeight: '1.28', fontSize: '16pt' }}>{'จึงขอส่งรายงานการวิจัยดังกล่าวมายังสถาบันวิจัยเพื่อพิจารณาดำเนินการต่อไป'}<span style={{ display: 'inline-block', width: '1.24cm' }} /></p>
        <p data-wp="3" data-section-end="1" data-pi="85" className="gen-p gen-blank" style={{ marginBottom: '6pt', lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="86" className="gen-p" style={{ paddingLeft: '1.27cm', marginBottom: '6pt', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'             '}<span style={{ display: 'inline-block', width: '0.96cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{' ลงชื่อ '}{fill('g010', '1.27cm')}{'นักวิจัย               '}</p>
        <p data-wp="4" data-pi="87" className="gen-p" style={{ paddingLeft: '1.27cm', marginBottom: '6pt', lineHeight: '1.28', fontSize: '16pt' }}>{'                                                 '}<span style={{ display: 'inline-block', width: '0.38cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'  ลงวันที่ '}{fill('f054', '4.11cm')}</p>
        <div className="gen-head" style={{ top: '1.27cm' }}>
          <p className="gen-p" style={{ textAlign: 'right', lineHeight: '1.28', fontSize: '16pt' }}>{'สวพ. 08'}</p>
        </div>
      </div>
    </>
  )
}

export default Sawapo08ReviseOut
