import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * สวพ. 13 ขอปิดโครงการวิจัยและปิดบัญชี (ทุนภายนอก)
 *
 * สร้างจากไฟล์ แบบฟอร์ม สวพ.13 หนังสือขอปิดโครงการวิจัย และขอปิดบัญชีโครงการวิจัย (แหล่งทุนภายนอก).docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ 3110793dfdd0 — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21x29.7cm ขอบ บน1.97cm ขวา2.54cm ล่าง1cm ซ้าย2.54cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21cm', '29.7cm', '1.97cm', '2.54cm', '1cm', '2.54cm', '20pt')

function Sawapo13CloseOut(props: PaperFormProps) {
  const { fill } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <p data-wp="1" data-pi="0" className="gen-p" style={{ marginTop: '26pt', marginBottom: '3pt', lineHeight: '21pt', fontSize: '29pt', fontWeight: 700, position: 'relative', isolation: 'isolate' }}><img src='/aimentor/form-images/Sawapo13CloseOut/image1.png' alt="" style={{ position: 'absolute', width: '1.36cm', height: '1.5cm', left: '-0.01cm', top: '-0.92cm', zIndex: -1 }} /><span style={{ display: 'inline-block', width: '6.35cm' }} />{'บันทึกข้อความ'}</p>
        <p data-wp="1" data-pi="1" className="gen-p has-rule" style={{ lineHeight: '1.28', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '2.33cm', top: '0.66cm', width: '13.65cm' }} /><span style={{ fontSize: '20pt', fontWeight: 700 }}>{'ส่วนราชการ '}</span>{'คณะ'}{fill('g000', '2.56cm')}{'มหาวิทยาลัยราชภัฏอุตรดิตถ์ โทร.0000'}</p>
        <p data-wp="1" data-pi="2" className="gen-p has-rule" style={{ lineHeight: '1.28', fontSize: '20pt', fontWeight: 700, position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '0.32cm', top: '0.67cm', width: '7.62cm' }} />
        <span className="gen-rule" style={{ position: 'absolute', left: '8.79cm', top: '0.68cm', width: '7.2cm' }} />{'ที่'}{fill('g001', '1.83cm')}<span style={{ fontSize: '16pt' }}>{'/'}</span>{fill('g002', '5.71cm')}{'วันที่'}{fill('t000', '7.11cm', 'left')}</p>
        <p data-wp="1" data-pi="3" className="gen-p has-rule" style={{ lineHeight: '1.28', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '0.93cm', top: '0.69cm', width: '15.04cm' }} /><span style={{ fontSize: '20pt', fontWeight: 700 }}>{'เรื่อง'}</span>{fill('g003', '0.53cm')}{'ขอความอนุเคราะห์ออกหนังสือปิดโครงการวิจัย'}</p>
        <p data-wp="1" data-pi="4" className="gen-p" style={{ marginTop: '6pt', marginBottom: '12pt', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'เรียน'}</span>{'    คณบดี/ผู้บริหารหน่วยงาน'}{fill('f000', '1.27cm')}</p>
        <p data-wp="1" data-pi="5" className="gen-p" style={{ textIndent: '1.27cm', marginBottom: '6pt', lineHeight: '1.28', fontSize: '16pt' }}>{' '}<span style={{ display: 'inline-block', width: '1.15cm' }} />{'อ้างถึงหนังสือ '}{fill('f001', '3.47cm')}{' ที่ '}{fill('f002', '2.47cm')}{' ลงวันที่ '}{fill('f003', '3.29cm')}{'             เรื่อง '}{fill('f004', '6.95cm', 'left')}{' โครงการเรื่อง '}{fill('f005', '5.39cm')}{'         '}<span style={{ color: '#ee0000' }}>{'(ชื่อแหล่งทุน)'}</span>{fill('f006', '4.82cm')}{' ได้อนุมัติทุนอุดหนุนการทุนอุดหนุนการวิจัย ประจำปีงบประมาณ '}{fill('f007', '1.46cm')}{' งบประมาณที่ได้รับรวมทั้งสิ้น '}{fill('f008', '1.55cm')}{' บาท ('}{fill('f009', '4.48cm')}{') ซึ่งมีระยะเวลาดำเนินงานวิจัยตามสัญญา '}{fill('f010', '1.27cm')}{' เดือน ตั้งแต่วันที่ '}{fill('f011', '1.27cm')}{' เดือน '}{fill('f012', '1.37cm')}{' พ.ศ. '}{fill('f013', '1.27cm')}{' ถึง วันที่ '}{fill('f014', '1.27cm')}{' เดือน '}{fill('f015', '1.37cm')}{' พ.ศ. '}{fill('f016', '1.27cm')}{'  ทั้งนี้ '}{fill('f017', '3.38cm')}<span style={{ color: '#ee0000' }}>{'(ชื่อแหล่งทุน) '}</span>{'ได้พิจารณารายงาน           ฉบับสมบูรณ์และผลผลิตเป็นไปตามสัญญา จึงขออนุมัติสิ้นสุดสัญญาและขอให้มหาวิทยาลัยราชภัฏอุตรดิตถ์'}<span style={{ color: '#ee0000' }}>{'สรุปรายงานการเงินโครงการวิจัย/ปิดบัญชีโครงการวิจัย ภายใน 30 วัน '}</span>{'หลังจากได้รับอนุมัติสิ้นสุดสัญญา นั้น'}</p>
        <p data-wp="1" data-pi="6" className="gen-p" style={{ textIndent: '2.5cm', lineHeight: '1.28', fontSize: '16pt' }}>{'ในการนี้ เพื่อให้การดำเนินโครงการดังกล่าวเป็นไปด้วยความเรียบร้อย และตามเงื่อนไข'}{fill('g004', '1.26cm')}{'ของแหล่งทุน จึงขอความอนุเคราะห์สถาบันวิจัยและพัฒนา ดังต่อไปนี้'}</p>
        <p data-wp="1" data-pi="7" className="gen-p" style={{ textIndent: '2.5cm', lineHeight: '1.28', fontSize: '16pt' }}>{'1. ขอความอนุเคราะห์หนังสือปิดโครงการวิจัยหรือสิ้นสุดสัญญา โครงการวิจัยฯ สัญญาเลขที่'}{fill('f018', '2.74cm')}{' จำนวน 1 ฉบับ'}</p>
        <p data-wp="1" data-pi="8" className="gen-p" style={{ textAlign: 'justify', textIndent: '2.5cm', lineHeight: '1.28', fontSize: '16pt' }}>{'2. ขอความอนุเคราะห์หนังสือปิดบัญชีโครงการวิจัย จำนวน 1 ฉบับ'}</p>
        <p data-wp="1" data-pi="9" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'รายละเอียดตามเอกสารที่แนบมาพร้อมนี้ '}<span style={{ color: '#ee0000' }}>{'(1. นักวิจัยแนบเอกสารของแหล่งทุนที่ได้แจ้งมายังนักวิจัย เรื่อง'}</span>{fill('g005', '1.26cm')}<span style={{ color: '#ee0000' }}>{'การปิดโครงการวิจัย/การสิ้นสุดโครงการ และ 2. นักวิจัยแนบสำเนาสมุดบัญชีของโครงการวิจัย จำนวน 1 ฉบับ พร้อมลงนามสำเนาถูกต้อง)'}</span></p>
        <p data-wp="1" data-pi="10" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.27cm', paddingLeft: '1.27cm', marginTop: '12pt', lineHeight: '1.28', fontSize: '16pt' }}>{'จึงเรียนมาเพื่อโปรดพิจารณา                                       '}</p>
        <p data-wp="1" data-pi="11" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="12" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{fill('f019', '3.57cm')}</p>
        <p data-wp="1" data-pi="13" className="gen-p" style={{ textIndent: '8cm', lineHeight: '1.28', fontSize: '16pt' }}>{'('}{fill('f020', '5.21cm')}{')'}</p>
        <p data-wp="1" data-pi="14" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ fontSize: '5pt' }}>{'                                       '}</span>{'หัวหน้าโครงการวิจัย'}</p>
        <div data-wp="1" data-pi="15" className="gen-p" style={{ lineHeight: '1.28', fontSize: '12pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '7.72cm', height: '6.8cm', top: '0.43cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '8.1cm', border: '0.5pt solid #000' }}>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'เรียน ผู้อำนวยการสถาบันวิจัยและพัฒนา'}</p>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span className="gen-dots" style={{ width: '7.13cm' }} /></p>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span className="gen-dots" style={{ width: '7.13cm' }} /></p>
          <p className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}><span className="gen-dots" style={{ width: '5.3cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{'(                                                       )'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{'คณบดี'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{'คณะ'}<span className="gen-dots" style={{ width: '5.94cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '1.19cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.37cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.37cm' }} /></p>
          <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }} />
        </div>
        <div className="gen-textbox" style={{ position: 'absolute', width: '7.72cm', height: '6.77cm', top: '0.48cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '0cm', border: '0.5pt solid #000' }}>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'เรียน คณบดี'}</p>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span className="gen-dots" style={{ width: '7.13cm' }} /></p>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span className="gen-dots" style={{ width: '7.13cm' }} /></p>
          <p className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '8pt' }} />
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}><span className="gen-dots" style={{ width: '5.21cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{'(                                                       )'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{'หัวหน้าหน่วยจัดการงานวิจัย'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{'คณะ'}<span className="gen-dots" style={{ width: '5.94cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '1.19cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.37cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.37cm' }} /></p>
        </div></div>
        <p data-wp="1" data-pi="16" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="1" data-pi="17" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="1" data-pi="18" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="1" data-section-end="1" data-pi="19" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="20" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="21" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="22" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="23" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="24" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="25" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <div className="gen-head" style={{ top: '1.25cm' }}>
          <p className="gen-p" style={{ textAlign: 'right', lineHeight: '1.28', fontSize: '16pt' }}>{'สวพ. 13'}</p>
        </div>
      </div>
    </>
  )
}

export default Sawapo13CloseOut
