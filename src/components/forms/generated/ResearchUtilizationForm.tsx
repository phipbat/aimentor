import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * แบบฟอร์มการใช้ประโยชน์จากงานวิจัย
 *
 * สร้างจากไฟล์ แบบฟอร์มการใช้ประโยชน์จากงานวิจัย.docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ cec6b505f928 — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21.59x27.94cm ขอบ บน2.54cm ขวา2.54cm ล่าง2.54cm ซ้าย2.54cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21.59cm', '27.94cm', '2.54cm', '2.54cm', '2.54cm', '2.54cm', '18pt')

function ResearchUtilizationForm(props: PaperFormProps) {
  const { fill, area, tick } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <p data-wp="1" data-pi="0" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.44', fontSize: '18pt', position: 'relative' }}><img src='/aimentor/form-images/ResearchUtilizationForm/image1.png' alt="" style={{ position: 'absolute', width: '2.1cm', height: '2.65cm', left: '7.1cm', top: '-1.33cm' }} /></p>
        <p data-wp="1" data-pi="1" className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.44', fontSize: '18pt', fontWeight: 700 }}>{'แบบฟอร์มการใช้ประโยชน์จากงานวิจัย'}</p>
        <p data-wp="1" data-pi="2" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.44', fontSize: '6pt' }} />
        <p data-wp="1" data-pi="3" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.44', fontSize: '16pt', fontWeight: 700 }}>{'ส่วนที่ 1: ข้อมูลพื้นฐาน'}</p>
        <p data-wp="1" data-pi="4" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'ชื่อผู้ใช้ประโยชน์จากงานวิจัย:'}</span>{' '}{fill('f000', '11.52cm', 'left')}</p>
        <p data-wp="1" data-pi="5" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.44', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'ตำแหน่ง:'}</span>{' '}{fill('f001', '14.45cm', 'left')}</p>
        <p data-wp="1" data-pi="6" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.44', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'หน่วยงาน/องค์กร:'}</span>{' '}{fill('f002', '12.98cm', 'left')}</p>
        <p data-wp="1" data-pi="7" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.44', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'อีเมล:'}</span>{' '}{fill('f003', '14.81cm', 'left')}</p>
        <p data-wp="1" data-pi="8" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.44', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'เบอร์โทรศัพท์:'}</span>{' '}{fill('f004', '13.44cm', 'left')}</p>
        <p data-wp="1" data-pi="9" className="gen-p gen-blank" style={{ marginTop: '6pt', lineHeight: '1.44', fontSize: '6pt' }} />
        <p data-wp="1" data-pi="10" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt', fontWeight: 700 }}>{'ส่วนที่ 2: ข้อมูลงานวิจัย'}</p>
        <p data-wp="1" data-pi="11" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.44', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'ชื่องานวิจัย:'}</span>{' '}{fill('f005', '14.17cm', 'left')}</p>
        <p data-wp="1" data-pi="12" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.44', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'ผู้วิจัย/ทีมวิจัย'}</span>{': '}{fill('f006', '13.90cm', 'left')}</p>
        <p data-wp="1" data-pi="13" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.44', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'ปีที่ดำเนินการวิจัย:'}</span>{' '}{fill('f007', '13.37cm', 'left')}</p>
        <p data-wp="1" data-pi="14" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.44', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'แหล่งทุนวิจัย:'}</span>{' '}{fill('f008', '14.12cm', 'left')}</p>
        <p data-wp="1" data-pi="15" className="gen-p gen-blank" style={{ marginTop: '6pt', lineHeight: '1.44', fontSize: '6pt' }} />
        <p data-wp="1" data-section-end="1" data-pi="16" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt', fontWeight: 700 }}>{'ส่วนที่ 3: การใช้ประโยชน์จากงานวิจัย'}</p>
        <p data-wp="2" data-pi="17" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.44', fontSize: '16pt' }}>{'วัตถุประสงค์ในการใช้ประโยชน์จากงานวิจัย (เลือกได้มากกว่า 1 ข้อ)'}</p>
        <p data-wp="2" data-pi="18" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{tick('x_chk18_0', 'box')}{' การพัฒนาผลิตภัณฑ์/บริการ'}</p>
        <p data-wp="2" data-pi="19" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{tick('x_chk19_0', 'box')}{' การปรับปรุงกระบวนการทำงาน'}</p>
        <p data-wp="2" data-pi="20" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{tick('x_chk20_0', 'box')}{' การวางแผนและนโยบาย'}</p>
        <p data-wp="2" data-pi="21" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{tick('x_chk21_0', 'box')}{' การวิจัยต่อเนื่อง'}</p>
        <p data-wp="2" data-pi="22" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{tick('x_chk22_0', 'box')}{' การศึกษาและการเรียนการสอน'}</p>
        <p data-wp="2" data-pi="23" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{tick('x_chk23_0', 'box')}{' อื่นๆ (โปรดระบุ): '}{fill('f014', '11.15cm', 'left')}</p>
        <p data-wp="2" data-pi="24" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44' }} />
        <p data-wp="2" data-pi="25" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'กรุณาอธิบายรายละเอียดการใช้ประโยชน์จากงานวิจัย:'}</span>{' '}{fill('f015', '7.59cm', 'left')}</p>
        <p data-wp="2" data-pi="26" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.44', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'ผลลัพธ์ที่ได้จากการใช้ประโยชน์จากงานวิจัย:'}</span>{' '}{fill('f016', '8.96cm', 'left')}</p>
        <p data-wp="2" data-pi="27" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '6pt' }} />
        <p data-wp="2" data-pi="28" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.44', fontSize: '16pt', fontWeight: 700 }}>{'ส่วนที่ 4: ความพึงพอใจและข้อเสนอแนะ'}</p>
        <p data-wp="2" data-pi="29" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.44', fontSize: '16pt' }}>{area('f017', '1.5cm')}</p>
        <p data-wp="2" data-pi="30" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '6pt' }} />
        <p data-wp="2" data-pi="31" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt', fontWeight: 700 }}>{'ระดับความพึงพอใจต่อข้อมูลงานวิจัย (1 - ไม่พอใจมาก, 5 - พอใจมาก)'}</p>
        <p data-wp="2" data-pi="32" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{tick('x_chk32_0', 'box')}{' 1 - ไม่พอใจมาก'}</p>
        <p data-wp="2" data-pi="33" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{tick('x_chk33_0', 'box')}{' 2 - ไม่พอใจ'}</p>
        <p data-wp="2" data-pi="34" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{tick('x_chk34_0', 'box')}{' 3 - ปานกลาง'}</p>
        <p data-wp="2" data-pi="35" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{tick('x_chk35_0', 'box')}{' 4 - พอใจ'}</p>
        <p data-wp="2" data-pi="36" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{tick('x_chk36_0', 'box')}{' 5 – พอใจมากความเห็น'}</p>
        <p data-wp="2" data-section-end="1" data-pi="37" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'ข้อเสนอแนะเพิ่มเติม'}</span>{': '}{fill('f023', '12.25cm', 'left')}</p>
        <p data-wp="3" data-pi="38" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44' }} />
        <p data-wp="3" data-pi="39" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'หมายเหตุ:'}</span>{' โปรดกรอกข้อมูลทุกข้อให้ครบถ้วนและส่งแบบฟอร์มกลับมายัง สถาบันวิจัยและพัฒนา มหาวิทยาลัยราชภัฏอุตรดิตถ์ ภายใน [ระยะเวลาที่กำหนด] ขอบคุณค่ะ/ครับ'}</p>
        <p data-wp="3" data-pi="40" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44' }} />
        <p data-wp="3" data-pi="41" className="gen-p" style={{ lineHeight: '1.44', fontSize: '16pt' }}>{'                                                             ลงชื่อ'}{fill('f024', '6.86cm', 'left')}{' นักวิจัย'}</p>
        <p data-wp="3" data-pi="42" className="gen-p" style={{ lineHeight: '1.44', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'                               ('}{fill('f025', '6.13cm', 'left')}{')'}</p>
        <p data-wp="3" data-pi="43" className="gen-p gen-blank" style={{ lineHeight: '1.44' }} />
        <p data-wp="3" data-pi="44" className="gen-p" style={{ lineHeight: '1.44', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'                             ลงชื่อ'}{fill('f026', '3.66cm')}{' หัวหน้าหน่วยจัดการงานวิจัย'}<span style={{ display: 'inline-block', width: '0.41cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'                                                      ('}{fill('f027', '5.12cm')}{')'}</p>
        <p data-wp="3" data-pi="45" className="gen-p gen-blank" style={{ lineHeight: '1.44' }} />
        <p data-wp="3" data-pi="46" className="gen-p" style={{ lineHeight: '1.44', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'                                ลงชื่อ'}{fill('f028', '6.84cm', 'left')}{'คณบดี'}</p>
        <p data-wp="3" data-pi="47" className="gen-p" style={{ lineHeight: '1.44', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'                                  ('}{fill('f029', '5.21cm')}{')'}</p>
      </div>
    </>
  )
}

export default ResearchUtilizationForm
