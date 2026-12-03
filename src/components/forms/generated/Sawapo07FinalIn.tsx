import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * สวพ. 07 ส่งรายงานการวิจัยฉบับสมบูรณ์ (ทุนภายใน/FF)
 *
 * สร้างจากไฟล์ สวพ.07 ส่งรายงานการวิจัยฉบับสมบูรณ์.docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ 31426b46a5ea — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21.59x27.94cm ขอบ บน1.99cm ขวา2cm ล่าง0.75cm ซ้าย2.54cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21.59cm', '27.94cm', '1.99cm', '2cm', '0.75cm', '2.54cm', '16pt')

function Sawapo07FinalIn(props: PaperFormProps) {
  const { fill, area } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <p data-wp="1" data-pi="0" className="gen-p" style={{ textAlign: 'center', marginTop: '18pt', marginBottom: '12pt', lineHeight: '20pt', fontSize: '26pt', fontWeight: 700, position: 'relative', isolation: 'isolate' }}><img src='/aimentor/form-images/Sawapo07FinalIn/image1.png' alt="" style={{ position: 'absolute', width: '1.36cm', height: '1.5cm', left: '-0.01cm', top: '-0.64cm', zIndex: -1 }} />{'บันทึกข้อความ'}</p>
        <p data-wp="1" data-pi="1" className="gen-p has-rule" style={{ lineHeight: '1.28', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '2.13cm', top: '0.63cm', width: '14.94cm' }} /><span style={{ fontSize: '18pt', fontWeight: 700 }}>{'ส่วนราชการ'}</span><span style={{ fontSize: '18pt' }}>{'  '}</span>{'คณะเทคโนโลยีอุตสาหกรรม                                                         '}</p>
        <p data-wp="1" data-pi="2" className="gen-p has-rule" style={{ lineHeight: '1.28', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '9.42cm', top: '0.68cm', width: '7.66cm' }} />
        <span className="gen-rule" style={{ position: 'absolute', left: '0.32cm', top: '0.67cm', width: '8.14cm' }} /><span style={{ fontSize: '18pt', fontWeight: 700 }}>{'ที่'}</span>{'  '}{fill('f000', '1.27cm')}{'/'}{fill('f001', '1.27cm')}{'              '}<span style={{ display: 'inline-block', width: '3.58cm' }} /><span style={{ fontSize: '20pt', fontWeight: 700 }}>{'วันที่'}</span><span style={{ fontSize: '19pt', fontWeight: 700 }}>{' '}</span>{'    '}</p>
        <p data-wp="1" data-pi="3" className="gen-p has-rule" style={{ textAlign: 'justify', lineHeight: '1.28', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '0.85cm', top: '0.66cm', width: '16.22cm' }} /><span style={{ fontSize: '18pt', fontWeight: 700 }}>{'เรื่อง'}</span><span style={{ fontSize: '20pt' }}>{'  '}</span>{'ขอส่งรายงานวิจัยฉบับสมบูรณ์'}</p>
        <p data-wp="1" data-pi="4" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="5" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'เรียน'}</span>{'  คณบดีคณะ/หน่วยงาน'}{fill('f002', '4.85cm')}</p>
        <p data-wp="1" data-pi="6" className="gen-p" style={{ marginTop: '10pt', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '2.5cm' }} />{'ข้าพเจ้า'}{fill('f003', '5.76cm')}{'สังกัด'}{fill('f004', '5.58cm')}{'ขอส่งรายงานการวิจัยฉบับสมบูรณ์เรื่อง'}{fill('f005', '4.39cm')}{'งบประมาณสนับสนุน '}{fill('f006', '2.29cm')}{'บาท                 ('}{fill('f007', '4.48cm')}{') เพื่อปิดโครงการวิจัยและขอรับทุนสนับสนุนการวิจัยงวดสุดท้าย งวดที่ 3                (ร้อยละ 20%) ต่อไป '}<span style={{ display: 'inline-block', width: '12.72cm' }} /><span style={{ display: 'inline-block', width: '0cm' }} />{' '}</p>
        <p data-wp="1" data-pi="7" className="gen-p" style={{ textAlign: 'justify', marginTop: '6pt', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'     '}<span style={{ display: 'inline-block', width: '0.66cm' }} />{'จึงเรียนมาเพื่อโปรดพิจารณา'}</p>
        <p data-wp="1" data-pi="8" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="9" className="gen-p" style={{ textIndent: '2.49cm', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.05cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'         '}{fill('f008', '5.85cm')}</p>
        <p data-wp="1" data-pi="10" className="gen-p" style={{ textIndent: '2.49cm', lineHeight: '1.28', fontSize: '16pt' }}>{'                                        '}<span style={{ display: 'inline-block', width: '1.13cm' }} />{'('}{fill('f009', '6.03cm', 'left')}{')'}</p>
        <p data-wp="1" data-pi="11" className="gen-p" style={{ textAlign: 'center', textIndent: '2.49cm', lineHeight: '1.28', fontSize: '16pt' }}>{'                                นักวิจัย'}</p>
        <p data-wp="1" data-pi="12" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '8pt' }} />
        <p data-wp="1" data-pi="13" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <div data-wp="1" data-pi="14" className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '8.68cm', height: '6.75cm', top: '0.19cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '8.26cm', border: '0.5pt solid #000' }}>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{'เรียน ผู้อำนวยการสถาบันวิจัยและพัฒนา'}<span className="gen-dots" style={{ width: '4.64cm' }} /><span className="gen-dots" style={{ width: '1.75cm' }} /><span className="gen-dots" style={{ width: '0.56cm' }} /><span className="gen-dots" style={{ width: '1.03cm' }} /></p>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '6.08cm' }} /><span className="gen-dots" style={{ width: '1.76cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '4.56cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'('}<span className="gen-dots" style={{ width: '4.96cm' }} />{')'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'คณบดี'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'คณะเทคโนโลยีอุตสาหกรรม'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '1.04cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.2cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.2cm' }} /></p>
          <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }} />
        </div>
        <div className="gen-textbox" style={{ position: 'absolute', width: '8.49cm', height: '6.75cm', top: '0.19cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '-0.66cm', border: '0.5pt solid #000' }}>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{'เรียน คณบดี'}</p>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '7.36cm' }} /></p>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '7.36cm' }} /></p>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '14pt' }}>{'                     '}<span className="gen-dots" style={{ width: '3.48cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'('}<span className="gen-dots" style={{ width: '5.04cm' }} />{')'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'หัวหน้าหน่วยจัดการงานวิจัย'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'คณะเทคโนโลยีอุตสาหกรรม'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '1.04cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.2cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.2cm' }} /></p>
        </div></div>
        <p data-wp="1" data-pi="15" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="16" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="17" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="18" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="19" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="20" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="21" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="22" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="23" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="24" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="25" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="26" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="27" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-section-end="1" data-pi="28" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="29" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="30" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="31" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="32" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="33" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="34" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="35" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="36" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '20pt', fontWeight: 700 }}>{'รายงานผลผลิตที่ได้จากโครงการตามแบบรายงานตัวชี้วัดความสำเร็จของโครงการ'}</p>
        <p data-wp="2" data-pi="37" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '20pt', fontWeight: 700 }}>{'ทุนวิจัย (Fundamental Fund) ประจำปี'}{fill('f010', '1.58cm')}</p>
        <p data-wp="2" data-pi="38" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="39" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'โครงการ'}{' : '}{' '}{fill('l000', '14.69cm', 'left')}</p>
        <p data-wp="2" data-pi="40" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'หัวหน้าโครงการ'}{' : '}{' '}{fill('l001', '13.55cm', 'left')}</p>
        <p data-wp="2" data-pi="41" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'งบประมาณที่ได้รับ'}{' : '}{' '}{fill('l002', '13.16cm', 'left')}</p>
        <p data-wp="2" data-pi="42" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="43" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'ผลผลิตที่ได้รับอันดับที่ 1'}{' : '}{' '}{fill('l003', '12.29cm', 'left')}</p>
        <p data-wp="2" data-pi="44" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'รายละเอียดของผลผลิต อันดับที่ 1'}{': '}</p>
        <div data-wp="2" className="gen-p gen-section">{area('l004', '2cm')}</div>
        <p data-wp="2" data-pi="45" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="46" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'ผลผลิตที่ได้รับอันดับที่ 2'}{' : '}{' '}{fill('l005', '12.29cm', 'left')}</p>
        <p data-wp="2" data-pi="47" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'รายละเอียดของผลผลิต อันดับที่ 2'}{': '}</p>
        <div data-wp="2" className="gen-p gen-section">{area('l006', '2cm')}</div>
        <p data-wp="2" data-pi="48" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="49" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'ผลผลิตที่ได้รับอันดับที่ 3'}{' : '}{' '}{fill('l007', '12.29cm', 'left')}</p>
        <p data-wp="2" data-pi="50" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'รายละเอียดของผลผลิต อันดับที่ 3: '}</p>
        <div data-wp="2" className="gen-p gen-section">{area('l008', '2cm')}</div>
        <p data-wp="2" data-pi="51" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="52" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'ผลผลิตที่ได้รับอันดับที่ 4'}{' : '}{' '}{fill('l009', '12.29cm', 'left')}</p>
        <p data-wp="2" data-pi="53" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'รายละเอียดของผลผลิต อันดับที่ 4: '}</p>
        <div data-wp="2" className="gen-p gen-section">{area('l010', '2cm')}</div>
        <p data-wp="2" data-pi="54" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="55" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ข้าพเจ้า'}{fill('f011', '5.21cm')}{'ขอรับรองว่าได้ดำเนินโครงการวิจัยตามเงื่อนไงสัญญา'}</p>
        <p data-wp="2" data-pi="56" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="57" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="58" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ลงชื่อ'}{fill('f012', '6.86cm', 'left')}{'หัวหน้าโครงการนักวิจัย'}</p>
        <p data-wp="2" data-pi="59" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'   '}<span style={{ display: 'inline-block', width: '0.9cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'         ( '}{fill('f013', '6.22cm', 'left')}{')'}</p>
        <p data-wp="2" data-section-end="1" data-pi="60" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="61" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="62" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="63" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <div className="gen-head" style={{ top: '1.27cm' }}>
          <p className="gen-p" style={{ textAlign: 'right', lineHeight: '1.28', fontSize: '16pt' }}>{'สวพ. 07'}</p>
        </div>
      </div>
    </>
  )
}

export default Sawapo07FinalIn
