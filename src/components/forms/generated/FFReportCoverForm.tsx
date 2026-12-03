import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * หน้าปกรายงานวิจัยฉบับสมบูรณ์ (ทุน FF)
 *
 * สร้างจากไฟล์ แบบฟอร์มหน้าปกรายงานวิจัยฉบับสมบูรณ์ (ทุน FF).docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ 09876cf014f6 — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21.59x27.94cm ขอบ บน2.54cm ขวา2.54cm ล่าง2.54cm ซ้าย2.54cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21.59cm', '27.94cm', '2.54cm', '2.54cm', '2.54cm', '2.54cm', '20pt')

function FFReportCoverForm(props: PaperFormProps) {
  const { fill } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <p data-wp="1" data-pi="0" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt', position: 'relative' }}><img src='/aimentor/form-images/FFReportCoverForm/image1.png' alt="" style={{ position: 'absolute', width: '3.59cm', height: '3.99cm', left: '5.3cm', top: '-0.34cm' }} /><img src='/aimentor/form-images/FFReportCoverForm/image2.png' alt="" style={{ position: 'absolute', width: '2.57cm', height: '3.23cm', left: '8.56cm', top: '0.05cm' }} /></p>
        <p data-wp="1" data-pi="1" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.44', fontSize: '1pt' }} />
        <p data-wp="1" data-pi="2" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.44', fontSize: '10pt' }} />
        <p data-wp="1" data-pi="3" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.44', fontSize: '20pt' }} />
        <p data-wp="1" data-pi="4" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'รายงานโครงการวิจัยฉบับสมบูรณ์'}</p>
        <p data-wp="1" data-pi="5" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'มหาวิทยาลัยราชภัฏอุตรดิตถ์'}</p>
        <p data-wp="1" data-pi="6" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="1" data-pi="7" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }}>{'ชื่อโครงการ'}{fill('f000', '1.27cm')}</p>
        <p data-wp="1" data-pi="8" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }}>{'รหัสโครงการ'}{fill('f001', '1.27cm')}</p>
        <p data-wp="1" data-pi="9" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="1" data-pi="10" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="1" data-pi="11" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }}>{'โดย'}</p>
        <p data-wp="1" data-pi="12" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }}>{'ชื่อหัวหน้าโครงการ'}{fill('f002', '1.94cm')}</p>
        <p data-wp="1" data-pi="13" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }}>{'ชื่อคณะนักวิจัย'}{fill('f003', '2.40cm')}</p>
        <p data-wp="1" data-pi="14" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }}>{'สังกัด'}{fill('f004', '3.89cm')}</p>
        <p data-wp="1" data-pi="15" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="1" data-pi="16" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }}>{'เดือน'}{fill('f005', '2.17cm')}{'พ.ศ'}{fill('f006', '2.40cm')}</p>
        <p data-wp="1" data-pi="17" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="1" data-pi="18" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="1" data-pi="19" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="1" data-pi="20" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="1" data-pi="21" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'งบประมาณสนับสนุนงานมูลฐาน (Fundamental Fund)'}</p>
        <p data-wp="1" data-pi="22" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'ประจำปีงบประมาณ พ.ศ'}{fill('f007', '2.74cm')}</p>
        <p data-wp="1" data-section-end="1" data-pi="23" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'จากกองทุนส่งเสริมวิทยาศาสตร์ วิจัยและนวัตกรรม'}</p>
        <div data-wp="2" data-pi="24" className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt', position: 'relative' }}><img src='/aimentor/form-images/FFReportCoverForm/image1.png' alt="" style={{ position: 'absolute', width: '3.59cm', height: '3.99cm', left: '5.3cm', top: '-0.34cm' }} /><img src='/aimentor/form-images/FFReportCoverForm/image2.png' alt="" style={{ position: 'absolute', width: '2.57cm', height: '3.23cm', left: '8.56cm', top: '0.05cm' }} />
        <div className="gen-textbox" style={{ position: 'absolute', width: '9.74cm', height: '2.25cm', top: '0.67cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: 'transparent', left: '-3.08cm' }}>
          <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.44', fontSize: '28pt', fontWeight: 700 }}><span style={{ color: '#ff0000' }}>{'ตัวอย่างการเขียนหน้าปก'}</span></p>
        </div>{'       '}</div>
        <p data-wp="2" data-pi="25" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.44', fontSize: '1pt' }} />
        <p data-wp="2" data-pi="26" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.44', fontSize: '10pt' }} />
        <p data-wp="2" data-pi="27" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.44', fontSize: '20pt' }} />
        <p data-wp="2" data-pi="28" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'รายงานโครงการวิจัยฉบับสมบูรณ์'}</p>
        <p data-wp="2" data-pi="29" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'มหาวิทยาลัยราชภัฏอุตรดิตถ์'}</p>
        <p data-wp="2" data-pi="30" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.44', fontSize: '20pt' }} />
        <p data-wp="2" data-pi="31" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }}>{'ตัวอย่าง1111111111111111111111111111111111111'}</p>
        <p data-wp="2" data-pi="32" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }}>{'รหัสโครงการ (ดูจาดระบบ ORIIS/NRIIS)'}</p>
        <p data-wp="2" data-pi="33" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="2" data-pi="34" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="2" data-pi="35" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }}>{'โดย'}</p>
        <p data-wp="2" data-pi="36" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }}>{'นายทดสอบ วิจัย (หัวหน้าโครงการ)'}</p>
        <p data-wp="2" data-pi="37" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }}>{'นางสาววิจัย ดีมาก (ผู้ร่วมวิจัย)'}</p>
        <p data-wp="2" data-pi="38" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }}>{'สังกัด คณะ/วิทยาลัย'}</p>
        <p data-wp="2" data-pi="39" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="2" data-pi="40" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }}>{'เดือน มกราคม พ.ศ. 2568'}</p>
        <p data-wp="2" data-pi="41" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="2" data-pi="42" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="2" data-pi="43" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'งบประมาณสนับสนุนงานมูลฐาน (Fundamental Fund)'}</p>
        <p data-wp="2" data-pi="44" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'ประจำปีงบประมาณ พ.ศ.2567'}</p>
        <p data-wp="2" data-pi="45" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'จากกองทุนส่งเสริมวิทยาศาสตร์ วิจัยและนวัตกรรม'}</p>
        <div className="gen-head" style={{ top: '1.27cm' }}>
          <p className="gen-p" style={{ textAlign: 'right', marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt' }}>{'เอกสารแนบ 6 สกสว.'}</p>
        </div>
      </div>
    </>
  )
}

export default FFReportCoverForm
