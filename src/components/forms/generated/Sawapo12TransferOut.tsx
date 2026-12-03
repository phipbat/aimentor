import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * สวพ. 12 แจ้งโอนเงินอุดหนุนสถาบัน 10% (ทุนภายนอก)
 *
 * สร้างจากไฟล์ แบบฟอร์ม สวพ.12 หนังสือแจ้งโอนเงินอุดหนุน 10% ของโครงการวิจัย (แหล่งทุนภายนอก).docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ 438e00bf8350 — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21x29.7cm ขอบ บน1.97cm ขวา2.54cm ล่าง1cm ซ้าย2.54cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21cm', '29.7cm', '1.97cm', '2.54cm', '1cm', '2.54cm', '20pt')

function Sawapo12TransferOut(props: PaperFormProps) {
  const { fill } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <p data-wp="1" data-pi="0" className="gen-p" style={{ marginTop: '26pt', marginBottom: '3pt', lineHeight: '21pt', fontSize: '29pt', fontWeight: 700, position: 'relative', isolation: 'isolate' }}><img src='/aimentor/form-images/Sawapo12TransferOut/image1.png' alt="" style={{ position: 'absolute', width: '1.36cm', height: '1.5cm', left: '-0.01cm', top: '-0.92cm', zIndex: -1 }} /><span style={{ display: 'inline-block', width: '6.35cm' }} />{'บันทึกข้อความ'}</p>
        <p data-wp="1" data-pi="1" className="gen-p has-rule" style={{ lineHeight: '1.28', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '2.33cm', top: '0.66cm', width: '13.65cm' }} /><span style={{ fontSize: '20pt', fontWeight: 700 }}>{'ส่วนราชการ '}</span>{'คณะ'}{fill('g000', '2.44cm')}{'มหาวิทยาลัยราชภัฏอุตรดิตถ์ โทร.0000'}</p>
        <p data-wp="1" data-pi="2" className="gen-p has-rule" style={{ lineHeight: '1.28', fontSize: '20pt', fontWeight: 700, position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '0.32cm', top: '0.67cm', width: '7.62cm' }} />
        <span className="gen-rule" style={{ position: 'absolute', left: '8.79cm', top: '0.68cm', width: '7.2cm' }} />{'ที่'}{fill('g001', '1.83cm')}<span style={{ fontSize: '16pt' }}>{'/'}</span>{fill('g002', '5.71cm')}{'วันที่'}{fill('t000', '7.11cm', 'left')}</p>
        <p data-wp="1" data-pi="3" className="gen-p has-rule" style={{ lineHeight: '1.28', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '0.93cm', top: '0.69cm', width: '15.04cm' }} /><span style={{ fontSize: '20pt', fontWeight: 700 }}>{'เรื่อง'}</span>{fill('g003', '0.53cm')}{'แจ้งโอนเงินอุดหนุนสถาบันของโครงการวิจัยฯ '}</p>
        <p data-wp="1" data-pi="4" className="gen-p" style={{ marginTop: '6pt', marginBottom: '12pt', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'เรียน'}</span>{'    คณบดี/ผู้บริหารหน่วยงาน'}{fill('f000', '1.27cm')}</p>
        <p data-wp="1" data-pi="5" className="gen-p" style={{ textIndent: '1.27cm', marginBottom: '6pt', lineHeight: '1.28', fontSize: '16pt' }}>{' '}<span style={{ display: 'inline-block', width: '1.15cm' }} />{'ตามที่ '}{fill('f001', '4.94cm')}<span style={{ color: '#ee0000' }}>{'(ชื่อหัวหน้าโครงการ) '}</span>{'ตำแหน่ง '}{fill('f002', '2.56cm')}{'  สังกัดคณะ'}{fill('f003', '2.47cm')}{' มหาวิทยาลัยราชภัฏอุตรดิตถ์ ได้รับเงินอุดหนุนจาก'}{fill('f004', '1.46cm')}{' ประจำปีงบประมาณ '}{fill('f005', '1.27cm')}{' โครงการวิจัยเรื่อง “'}{fill('f006', '7.77cm', 'left')}{'” งบประมาณที่ได้รับรวมทั้งสิ้น '}{fill('f007', '1.55cm')}{' บาท ('}{fill('f008', '4.48cm')}{') นั้น'}</p>
        <p data-wp="1" data-pi="6" className="gen-p" style={{ textIndent: '2.5cm', lineHeight: '1.28', fontSize: '16pt' }}>{'บัดนี้ โครงการวิจัยดังกล่าวได้ส่งผลการดำเนินงานวิจัยให้กับแหล่งทุนและได้รับเงินสนับสนุน งวดสุดท้ายพร้อมด้วยเงินอุดหนุนสถาบัน 10% ตามสัญญาทุนวิจัยเลขที่ '}{fill('f009', '5.30cm')}<span style={{ fontWeight: 700 }}>{' '}</span><span style={{ fontWeight: 700, textDecoration: 'underline' }}>{'โดยนักวิจัยได้ดำเนินการโอนเงินอุดหนุนสถาบัน 10% เป็นจำนวนเงิน '}</span>{fill('f010', '3.11cm')}<span style={{ fontWeight: 700, textDecoration: 'underline' }}>{' บาท ('}</span>{fill('f011', '1.46cm')}<span style={{ fontWeight: 700, textDecoration: 'underline' }}>{') ตามสัญญาทุนวิจัยให้กับมหาวิทยาลัยราชภัฏอุตรดิตถ์เรียบร้อยแล้ว'}</span>{' ทั้งนี้ เพื่อเป็นการปฏิบัติตามประกาศหลักเกณฑ์การเก็บค่าธรรมเนียมที่ได้รับเงินอุดหนุนงานวิจัยและโครงการบริการวิชาการจากแหล่งทุนภายนอก พ.ศ. ๒๕๖๔ และดำเนินงานตามระบบงบประมาณในการรับทุนวิจัยเป็นไปตามข้อกำหนดของแหล่งทุน             จึงขอแจ้งโอนเงินอุดหนุนสถาบันของโครงการวิจัยฯ รายละเอียดตามเอกสารที่แนบมาพร้อมนี้ '}<span style={{ color: '#ee0000' }}>{'(นักวิจัยแนบ สำเนาเอกสารใบเขียวที่ได้รับจากมหาวิทยาลัยการจ่ายเงินอุดหนุนสถาบัน 10% มาจำนวน 1 ฉบับ พร้อมลงนามสำเนาถูกต้อง)'}</span></p>
        <p data-wp="1" data-pi="7" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.27cm', paddingLeft: '1.27cm', marginTop: '12pt', lineHeight: '1.28', fontSize: '16pt' }}>{'จึงเรียนมาเพื่อโปรดพิจารณา                                       '}</p>
        <p data-wp="1" data-pi="8" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="9" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="10" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{fill('f012', '3.57cm')}</p>
        <p data-wp="1" data-pi="11" className="gen-p" style={{ textIndent: '8cm', lineHeight: '1.28', fontSize: '16pt' }}>{'('}{fill('f013', '5.21cm')}{')'}</p>
        <p data-wp="1" data-pi="12" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ fontSize: '5pt' }}>{'                                       '}</span>{'หัวหน้าโครงการวิจัย'}</p>
        <p data-wp="1" data-pi="13" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <div data-wp="1" data-pi="14" className="gen-p" style={{ lineHeight: '1.28', fontSize: '12pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '7.72cm', height: '7.43cm', top: '0.43cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '8.1cm', border: '0.5pt solid #000' }}>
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
        <div className="gen-textbox" style={{ position: 'absolute', width: '7.72cm', height: '7.4cm', top: '0.49cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '0cm', border: '0.5pt solid #000' }}>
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
        <p data-wp="1" data-pi="15" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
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
          <p className="gen-p" style={{ textAlign: 'right', lineHeight: '1.28', fontSize: '16pt' }}>{'สวพ. 12'}</p>
        </div>
      </div>
    </>
  )
}

export default Sawapo12TransferOut
