import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * สวพ. 04 ส่งรายงานความก้าวหน้างานวิจัย (ทุนภายใน/FF)
 *
 * สร้างจากไฟล์ สวพ.04 ส่งรายงานความก้าวหน้างานวิจัย.docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ b5bd89a7acaf — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21.59x27.94cm ขอบ บน2.5cm ขวา2cm ล่าง2.54cm ซ้าย2.54cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21.59cm', '27.94cm', '2.5cm', '2cm', '2.54cm', '2.54cm', '16pt')

function Sawapo04Progress(props: PaperFormProps) {
  const { fill, area } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <p data-wp="1" data-pi="0" className="gen-p" style={{ textAlign: 'center', marginBottom: '6pt', lineHeight: '35pt', fontSize: '29pt', fontWeight: 700, position: 'relative', isolation: 'isolate' }}><img src='/aimentor/form-images/Sawapo04Progress/image1.png' alt="" style={{ position: 'absolute', width: '1.36cm', height: '1.5cm', left: '-0.01cm', top: '0cm', zIndex: -1 }} />{'บันทึกข้อความ'}</p>
        <p data-wp="1" data-pi="1" className="gen-p has-rule" style={{ lineHeight: '1pt', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '2.37cm', top: '0.66cm', width: '14.53cm' }} /><span style={{ fontSize: '20pt', fontWeight: 700 }}>{'ส่วนราชการ'}</span><span style={{ fontSize: '20pt' }}>{' '}</span><span style={{ fontSize: '18pt' }}>{' '}</span>{'คณะ/หน่วยงาน'}{fill('g000', '6.95cm', 'left')}{'โทร'}{fill('t000', '4.39cm')}</p>
        <p data-wp="1" data-pi="2" className="gen-p has-rule" style={{ lineHeight: '1pt', fontSize: '22pt', fontWeight: 700, position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '9.26cm', top: '0.67cm', width: '7.63cm' }} />
        <span className="gen-rule" style={{ position: 'absolute', left: '0.39cm', top: '0.68cm', width: '7.8cm' }} /><span style={{ fontSize: '20pt' }}>{'ที่'}</span>{fill('g001', '1.71cm')}<span style={{ fontSize: '16pt' }}>{'/'}</span>{fill('g002', '1.83cm')}{fill('g003', '4.25cm')}{'วันที่'}{fill('t001', '7.67cm', 'left')}</p>
        <p data-wp="1" data-pi="3" className="gen-p has-rule" style={{ textAlign: 'justify', marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '0.92cm', top: '0.68cm', width: '15.97cm' }} /><span style={{ fontSize: '20pt', fontWeight: 700 }}>{'เรื่อง'}</span><span style={{ fontSize: '20pt' }}>{'  '}</span>{'ขอส่งรายงานความก้าวหน้า ระยะ ๖ เดือน '}</p>
        <p data-wp="1" data-pi="4" className="gen-p" style={{ marginTop: '6pt', marginBottom: '6pt', lineHeight: '15pt', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'เรียน'}</span>{'  คณบดี/ผู้บริหารหน่วยงาน'}{fill('f000', '11.06cm', 'left')}</p>
        <p data-wp="1" data-pi="5" className="gen-p" style={{ marginTop: '12pt', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '2cm' }} />{'ข้าพเจ้า'}{fill('f001', '6.95cm', 'left')}{'สังกัด'}{fill('f002', '5.39cm')}{'             ขอส่งรายงานความก้าวหน้างานวิจัยเรื่อง'}{fill('f003', '10.06cm', 'left')}{'งบประมาณ'}{fill('f004', '4.21cm')}{'บาท ('}{fill('f005', '4.30cm')}{'บาทถ้วน) เพื่อขอรับทุนสนับสนุนการวิจัยงวดที่ ๒ (ร้อยละ 2๐) ต่อไป '}<span style={{ display: 'inline-block', width: '1.35cm' }} /><span style={{ fontSize: '18pt' }}>{' '}</span></p>
        <p data-wp="1" data-pi="6" className="gen-p" style={{ textAlign: 'justify', marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'     จึงเรียนมาเพื่อโปรดพิจารณา'}</p>
        <p data-wp="1" data-pi="7" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="8" className="gen-p" style={{ textIndent: '2.49cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '5.76cm' }} />{fill('f006', '5.03cm')}</p>
        <p data-wp="1" data-pi="9" className="gen-p" style={{ textIndent: '2.49cm', lineHeight: '1.33', fontSize: '16pt' }}>{'                                            ('}{fill('f007', '5.39cm')}{')'}</p>
        <p data-wp="1" data-pi="10" className="gen-p" style={{ textAlign: 'center', textIndent: '2.49cm', lineHeight: '1.33', fontSize: '16pt' }}>{'              หัวหน้าโครงการวิจัย'}<span style={{ fontSize: '14pt' }}>{'                    '}</span></p>
        <p data-wp="1" data-pi="11" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <div data-wp="1" data-pi="12" className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '7.23cm', height: '7.07cm', top: '0.23cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '9.29cm', border: '0.5pt solid #000' }}>
          <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'เรียน ผู้อำนวยการสถาบันวิจัยและพัฒนา'}</p>
          <p className="gen-p" style={{ marginTop: '10pt', lineHeight: '1.33', fontSize: '12pt' }}><span className="gen-dots" style={{ width: '6.31cm' }} /></p>
          <p className="gen-p" style={{ marginTop: '10pt', lineHeight: '1.33', fontSize: '12pt' }}><span className="gen-dots" style={{ width: '6.31cm' }} /></p>
          <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '7pt' }} />
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}><span className="gen-dots" style={{ width: '3.91cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{'(                                                       )'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{'คณบดี'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{'คณะ'}<span className="gen-dots" style={{ width: '4.46cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '0.89cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.03cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.03cm' }} /></p>
          <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }} />
        </div>
        <div className="gen-textbox" style={{ position: 'absolute', width: '7.09cm', height: '7.05cm', top: '0.26cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '0cm', border: '0.5pt solid #000' }}>
          <p className="gen-p" style={{ marginBottom: '10pt', lineHeight: '1.33', fontSize: '12pt' }}>{'เรียน คณบดี'}</p>
          <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}><span className="gen-dots" style={{ width: '6.31cm' }} /></p>
          <p className="gen-p" style={{ marginTop: '10pt', lineHeight: '1.33', fontSize: '12pt' }}><span className="gen-dots" style={{ width: '6.31cm' }} /></p>
          <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '7pt' }} />
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}><span className="gen-dots" style={{ width: '3.91cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{'(                                                       )'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{'หัวหน้าหน่วยจัดการงานวิจัย'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{'คณะ'}<span className="gen-dots" style={{ width: '4.46cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '0.89cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.03cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.03cm' }} /></p>
        </div></div>
        <p data-wp="1" data-pi="13" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="14" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="15" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="16" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="17" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="18" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="19" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="20" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="21" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="22" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="23" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="24" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="25" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="1" data-section-end="1" data-pi="26" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="2" data-pi="27" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '18pt', fontWeight: 700 }}>{'แบบรายงานความก้าวหน้าโครงการวิจัย   '}</p>
        <p data-wp="2" data-pi="28" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '18pt', fontWeight: 700 }}>{'มหาวิทยาลัยราชภัฏอุตรดิตถ์'}</p>
        <p data-wp="2" data-pi="29" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ชื่อโครงการวิจัย'}</p>
        <p data-wp="2" data-pi="30" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{area('f008', '1.5cm')}</p>
        <p data-wp="2" data-pi="31" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ได้รับทุนอุดหนุนการวิจัยประจำปีงบประมาณ'}{fill('f009', '3.26cm')}{' จำนวน'}{fill('f010', '5.21cm')}{'บาท'}</p>
        <p data-wp="2" data-pi="32" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เริ่มทำวิจัยเมื่อ ( เดือน ปี)'}{fill('f011', '5.70cm')}{' สิ้นสุดโครงการเมื่อ'}{fill('f012', '4.63cm')}</p>
        <p data-wp="2" data-pi="33" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'สัญญารับทุนอุดหนุนการวิจัยเลขที่'}{fill('f013', '11.87cm', 'left')}</p>
        <p data-wp="2" data-pi="34" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รายละเอียดความก้าวหน้าของการวิจัย'}</p>
        <p data-wp="2" data-pi="35" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'1.  วัตถุประสงค์ของโครงการวิจัย'}</p>
        <p data-wp="2" data-pi="36" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{fill('f014', '15.63cm', 'left')}</p>
        <p data-wp="2" data-pi="37" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f015', '16.75cm', 'left')}</p>
        <p data-wp="2" data-pi="38" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f016', '16.75cm', 'left')}</p>
        <p data-wp="2" data-pi="39" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f017', '16.75cm', 'left')}</p>
        <p data-wp="2" data-pi="40" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'2.  ผลการดำเนินงานตามแผนปฏิบัติการ (Action plan) แสดงตารางเปรียบเทียบ'}</p>
        <p data-wp="2" data-pi="41" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{fill('f018', '15.63cm', 'left')}</p>
        <p data-wp="2" data-pi="42" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f019', '16.75cm', 'left')}</p>
        <p data-wp="2" data-pi="43" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f020', '16.75cm', 'left')}</p>
        <p data-wp="2" data-pi="44" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f021', '16.75cm', 'left')}</p>
        <p data-wp="2" data-pi="45" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f022', '16.75cm', 'left')}</p>
        <p data-wp="2" data-pi="46" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'3.  การดำเนินงานเป็นไปตามแผนหรือไม่'}</p>
        <p data-wp="2" data-pi="47" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'('}{fill('g004', '0.70cm')}{') เป็นไปตามแผน'}{fill('g005', '0.51cm')}{'('}{fill('g006', '0.70cm')}{') ล่าช้ากว่าแผน'}{fill('g007', '0.74cm')}{'('}{fill('g008', '0.70cm')}{') เร็วกว่าแผน'}</p>
        <p data-wp="2" data-pi="48" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'4.  ความก้าวหน้าของโครงการวิจัย  คิดเป็นร้อยละ'}{fill('f023', '2.17cm')}{' ของงานวิจัยทั้งหมด'}</p>
        <p data-wp="2" data-pi="49" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'5.  งานตามแผนงานวิจัยที่จะทำต่อไป'}</p>
        <p data-wp="2" data-pi="50" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{fill('f024', '15.63cm', 'left')}</p>
        <p data-wp="2" data-pi="51" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f025', '16.75cm', 'left')}</p>
        <p data-wp="2" data-pi="52" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f026', '16.75cm', 'left')}</p>
        <p data-wp="2" data-pi="53" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f027', '16.75cm', 'left')}</p>
        <p data-wp="2" data-pi="54" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-section-end="1" data-pi="55" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="56" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'6.  คำชี้แจงเกี่ยวกับปัญหาหรืออุปสรรค (ถ้ามี)'}</p>
        <p data-wp="3" data-pi="57" className="gen-p" style={{ textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{'  '}{fill('f028', '15.39cm', 'left')}</p>
        <p data-wp="3" data-pi="58" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f029', '16.75cm', 'left')}</p>
        <p data-wp="3" data-pi="59" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f030', '16.75cm', 'left')}</p>
        <p data-wp="3" data-pi="60" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="61" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="62" className="gen-p" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{'                                                  '}<span style={{ display: 'inline-block', width: '0.9cm' }} />{'ลงชื่อ'}{fill('f031', '5.95cm')}{'หัวหน้าโครงการวิจัย'}</p>
        <p data-wp="3" data-pi="63" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'                                                    '}<span style={{ display: 'inline-block', width: '0.66cm' }} />{'        ('}{fill('f032', '5.95cm')}{')'}</p>
        <p data-wp="3" data-pi="64" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '7.25cm' }} />{'วันที่'}{fill('f033', '1.28cm')}{'เดือน'}{fill('f034', '3.47cm')}{'พ.ศ'}{fill('f035', '1.92cm')}</p>
        <p data-wp="3" data-pi="65" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'.'}</p>
        <p data-wp="3" data-pi="66" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="67" className="gen-p" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{'                                                  '}<span style={{ display: 'inline-block', width: '0.9cm' }} />{'ลงชื่อ'}{fill('f036', '4.69cm')}{'หัวหน้าหน่วยจัดการงานวิจัย'}</p>
        <p data-wp="3" data-pi="68" className="gen-p" style={{ paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{'                                                      ('}{fill('f037', '4.87cm')}{')'}</p>
        <p data-wp="3" data-pi="69" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '7.25cm' }} />{'วันที่'}{fill('f038', '1.28cm')}{'เดือน'}{fill('f039', '3.47cm')}{'พ.ศ'}{fill('f040', '1.92cm')}</p>
        <p data-wp="3" data-pi="70" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="71" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="72" className="gen-p" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{'   '}<span style={{ display: 'inline-block', width: '6.63cm' }} />{'ลงชื่อ'}{fill('f041', '5.23cm')}{'คณบดี/หัวหน้าหน่วยงาน'}</p>
        <p data-wp="3" data-pi="73" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'                                                                ('}{fill('f042', '5.33cm')}{')'}</p>
        <p data-wp="3" data-pi="74" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '7.25cm' }} />{'วันที่'}{fill('f043', '1.28cm')}{'เดือน'}{fill('f044', '3.47cm')}{'พ.ศ'}{fill('f045', '1.92cm')}</p>
        <p data-wp="3" data-pi="75" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
        <p data-wp="3" data-pi="76" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
        <p data-wp="3" data-pi="77" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
        <p data-wp="3" data-pi="78" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
        <p data-wp="3" data-pi="79" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
        <p data-wp="3" data-pi="80" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
        <p data-wp="3" data-pi="81" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
        <p data-wp="3" data-pi="82" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
        <p data-wp="3" data-pi="83" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
        <p data-wp="3" data-pi="84" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
        <p data-wp="3" data-pi="85" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
        <p data-wp="3" data-pi="86" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
        <p data-wp="3" data-pi="87" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
        <p data-wp="3" data-pi="88" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
        <p data-wp="3" data-pi="89" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
        <p data-wp="3" data-pi="90" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
        <p data-wp="3" data-pi="91" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
        <p data-wp="3" data-section-end="1" data-pi="92" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
        <div data-wp="4" data-pi="93" className="gen-p" style={{ lineHeight: '1.33', fontSize: '22pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '2.67cm', height: '3.9cm', top: '-1.33cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFF00', left: '14.48cm', border: '0.75pt solid #000' }}>
          <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}><span style={{ color: '#ff0000' }}>{'หน้าปกสีขาว'}</span></p>
        </div></div>
        <table data-wp="4" className="gen-table plain" style={{ tableLayout: 'fixed', width: '8.22cm', marginLeft: '2.74cm' }}>
          <colgroup>
            <col style={{ width: '55.03%' }} />
            <col style={{ width: '44.97%' }} />
          </colgroup>
          <tbody>
            <tr>
              <td>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt' }}><img src='/aimentor/form-images/Sawapo04Progress/image2.png' alt="" style={{ width: '4.15cm', height: '4.15cm', verticalAlign: 'middle' }} /></p>
              </td>
              <td>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt' }}><img src='/aimentor/form-images/Sawapo04Progress/image3.png' alt="" style={{ width: '3.25cm', height: '4.15cm', verticalAlign: 'middle' }} /></p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="4" data-pi="96" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '22pt' }} />
        <p data-wp="4" data-pi="97" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'รายงานโครงการวิจัยฉบับสมบูรณ์'}</p>
        <p data-wp="4" data-pi="98" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'มหาวิทยาลัยราชภัฏอุตรดิตถ์'}</p>
        <p data-wp="4" data-pi="99" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt' }} />
        <p data-wp="4" data-pi="100" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'ชื่อโครงการ'}{fill('f046', '7.29cm', 'left')}</p>
        <p data-wp="4" data-pi="101" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'รหัสโครงการ'}{fill('f047', '8.42cm', 'left')}</p>
        <p data-wp="4" data-pi="102" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt' }} />
        <p data-wp="4" data-pi="103" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'โดย'}</p>
        <p data-wp="4" data-pi="104" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '22pt' }} />
        <p data-wp="4" data-pi="105" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'ชื่อหัวหน้าโครงการ'}{fill('f048', '6.29cm', 'left')}</p>
        <p data-wp="4" data-pi="106" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'ชื่อคณะวิจัย'}{fill('f049', '7.67cm', 'left')}</p>
        <p data-wp="4" data-pi="107" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'สังกัด'}{fill('f050', '8.93cm', 'left')}</p>
        <p data-wp="4" data-pi="108" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="4" data-pi="109" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'เดือน'}{fill('f051', '2.14cm')}{'พ.ศ'}{fill('f052', '2.51cm')}</p>
        <p data-wp="4" data-pi="110" className="gen-p" style={{ textAlign: 'center', marginTop: '12pt', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'งบประมาณสนับสนุนงานมูลฐาน (Fundamental Fund) '}</p>
        <p data-wp="4" data-pi="111" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'ประจำปีงบประมาณ พ.ศ. '}{fill('f053', '1.60cm')}{' '}</p>
        <p data-wp="4" data-section-end="1" data-pi="112" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'จากกองทุนส่งเสริมวิทยาศาสตร์  วิจัยและนวัตกรรม'}</p>
        <p data-wp="5" data-pi="113" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '22pt', fontWeight: 700 }}>{'สารบัญ'}</p>
        <table data-wp="5" className="gen-table plain" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '85.88%' }} />
            <col style={{ width: '14.12%' }} />
          </colgroup>
          <tbody>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'เนื้อหา'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'หน้า'}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'สารบัญ'}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c000', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'สารบัญภาพ'}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c001', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'สารบัญตาราง'}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c002', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'บทที่ 1 บทนำ'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c003', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'             1.1 ความเป็นมาและความสำคัญของปัญหา'}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c004', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'             1.2 วัตถุประสงค์ของโครงการวิจัย'}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c005', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'             1.3 ขอบเขตของการวิจัย'}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c006', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'             1.4 สมมุติฐานการวิจัย'}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c007', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'             1.5 ประโยชน์ที่คาดว่าจะได้รับจากการวิจัย'}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c008', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'             1.6 กรอบการวิจัย'}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c009', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'บทที่ 2 ทบทวนเอกสารและงานวิจัยที่เกี่ยวข้อง'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c010', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'             2.1 แนวคิดทฤษฎี'}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c011', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'             2.2 งานวิจัยที่เกี่ยวข้อง'}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c012', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'บทที่ 3 วิธีดำเนินการวิจัย'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c013', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'             3.1 '}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c014', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'             3.2 '}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c015', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'บทที่ 4 ผลการดำเนินงานวิจัย'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c016', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'             4.1'}{fill('f054', '2.16cm')}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c017', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'             4.2'}{fill('f055', '2.16cm')}</p>
              </td>
              <td style={{ borderLeft: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c018', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'บรรณานุกรม'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c019', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ภาคผนวก'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c020', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="5" data-pi="158" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
        <p data-wp="5" data-pi="159" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ตัวอย่างการจัดทำเล่มรายงาน'}</p>
        <p data-wp="5" data-pi="160" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt', position: 'relative' }}><img src='/aimentor/form-images/Sawapo04Progress/image4.jpg' alt="" style={{ position: 'absolute', width: '8.15cm', height: '6.52cm', left: '4.64cm', top: '0.14cm' }} /></p>
        <div className="gen-head" style={{ top: '1.27cm' }}>
          <p className="gen-p" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt' }}>{'สวพ. 04'}</p>
        </div>
      </div>
    </>
  )
}

export default Sawapo04Progress
