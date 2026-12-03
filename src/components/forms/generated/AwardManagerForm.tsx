import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * แบบเสนอชื่อรางวัลนักจัดการงานวิจัยดีเด่น 2568
 *
 * สร้างจากไฟล์ แบบเสนอชื่อผู้ที่สมควรได้รับรางวัล นักจัดการงานวิจัยดีเด่น มหาวิทยาลัยราชภัฏอุตรดิตถ์ ประจำปีการศึกษา 2568.docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ 926d6e1cda92 — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21.59x27.94cm ขอบ บน2.54cm ขวา2.54cm ล่าง2.54cm ซ้าย2.54cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21.59cm', '27.94cm', '2.54cm', '2.54cm', '2.54cm', '2.54cm', '16pt')

function AwardManagerForm(props: PaperFormProps) {
  const { fill, area } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <div data-wp="1" data-pi="0" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '18pt', fontWeight: 700, position: 'relative' }}>
        <div className="gen-shape" style={{ position: 'absolute', width: '0.95cm', height: '0.85cm', top: '-1.43cm', left: '7.62cm', borderRadius: '50%', background: '#FFFFFF', boxSizing: 'border-box', pointerEvents: 'none' }} />{'แบบเสนอชื่อผู้ที่สมควรได้รับรางวัล นักจัดการงานวิจัยดีเด่น'}</div>
        <p data-wp="1" data-pi="1" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '18pt', fontWeight: 700 }}>{'มหาวิทยาลัยราชภัฏอุตรดิตถ์ ประจำปีการศึกษา 2568'}</p>
        <p data-wp="1" data-pi="2" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '18pt' }}>{'--------------------------------------------------------------------'}</p>
        <p data-wp="1" data-pi="3" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="4" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'ข้อ 1 มูลส่วนตัว'}</p>
        <p data-wp="1" data-pi="5" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'ชื่อ'}{fill('f000', '5.12cm')}{'นามสกุล'}{fill('f001', '5.12cm')}{'อายุ'}{fill('f002', '3.55cm')}{'ปี'}</p>
        <p data-wp="1" data-pi="6" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'ตำแหน่ง'}{fill('f003', '15.10cm', 'left')}</p>
        <p data-wp="1" data-pi="7" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'หน่วยงานที่สังกัด'}{fill('f004', '13.84cm', 'left')}</p>
        <p data-wp="1" data-pi="8" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'หมายเลขโทรศัพท์ (โปรดระบุ)'}{fill('f005', '11.95cm', 'left')}</p>
        <p data-wp="1" data-pi="9" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'ไปรษณีย์อิเล็กทรอนิกส์ (E-mail)'}{fill('f006', '11.57cm', 'left')}</p>
        <p data-wp="1" data-pi="10" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="11" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'ข้อ 2 ข้อมูลโครงการวิจัย'}</p>
        <p data-wp="1" data-pi="12" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'ชื่อโครงการวิจัย'}{fill('f007', '13.91cm', 'left')}</p>
        <p data-wp="1" data-pi="13" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'แหล่งทุนสนับสนุน'}{fill('f008', '6.49cm', 'left')}{'งบประมาณที่ได้รับ'}{fill('f009', '4.21cm')}</p>
        <p data-wp="1" data-pi="14" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'ระยะเวลาดำเนินโครงการ (พ.ศ. 2566-2567)'}{fill('f010', '8.87cm', 'left')}</p>
        <p data-wp="1" data-pi="15" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'วันที่เริ่มต้นโครงการ'}{fill('f011', '4.94cm')}{'วันที่สิ้นสุดโครงการ'}{fill('f012', '5.39cm')}</p>
        <p data-wp="1" data-pi="16" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'วัตถุประสงค์ของโครงการวิจัย'}</p>
        <p data-wp="1" data-section-end="1" data-pi="17" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'1)'}{fill('f013', '14.35cm', 'left')}</p>
        <p data-wp="2" data-pi="18" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'2)'}{fill('f014', '14.35cm', 'left')}</p>
        <p data-wp="2" data-pi="19" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'ขอบเขตและเนื้อหาของโครงการวิจัย'}{area('f015', '1.44cm')}</p>
        <p data-wp="2" data-pi="20" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'วิธีการวิจัยและเครื่องมือที่ใช้'}{area('f016', '1.44cm')}</p>
        <p data-wp="2" data-pi="21" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="22" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'ข้อ 3 การบูรณาการศาสตร์ต่างๆ'}</p>
        <p data-wp="2" data-pi="23" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'3.1 การบูรณาการศาสตร์ต่าง ๆ ที่เกี่ยวข้องในโครงการ'}</p>
        <p data-wp="2" data-pi="24" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{area('f017', '1.44cm')}</p>
        <p data-wp="2" data-pi="25" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'3.2 รายละเอียดการบูรณาการและผลที่ได้'}{area('f018', '1.44cm')}</p>
        <p data-wp="2" data-pi="26" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="27" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'ข้อ 4 การสร้างการเปลี่ยนแปลงที่เป็นรูปธรรม'}</p>
        <p data-wp="2" data-pi="28" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'4.1 พื้นที่ต้นแบบที่ใช้ในการบูรณาการงานวิจัย'}{area('f019', '1.44cm')}</p>
        <p data-wp="2" data-pi="29" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'4.2 รายละเอียดการเปลี่ยนแปลงที่เกิดขึ้น'}</p>
        <p data-wp="2" data-pi="30" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{area('f020', '1.44cm')}</p>
        <p data-wp="2" data-section-end="1" data-pi="31" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'4.3 ผลลัพธ์และประโยชน์ที่ได้รับจากการเปลี่ยนแปลง'}</p>
        <p data-wp="3" data-pi="32" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{area('f021', '1.44cm')}</p>
        <p data-wp="3" data-pi="33" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="34" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'ข้อ 5 ผลงานทางวิชาการและการเผยแพร่'}</p>
        <p data-wp="3" data-pi="35" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'5.1 รายชื่อบทความวิจัยที่เผยแพร่'}{area('f022', '1.44cm')}</p>
        <p data-wp="3" data-pi="36" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'5.2 วันที่และสถานที่เผยแพร่'}{area('f023', '1.44cm')}</p>
        <div data-wp="3" data-pi="37" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '9.77cm', height: '5.66cm', top: '2.06cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: 'transparent', left: '6.94cm' }}>
          <p className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
          <p className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }}><span className="gen-dots" style={{ width: '9.23cm' }} /></p>
          <p className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }}>{'('}<span className="gen-dots" style={{ width: '8.96cm' }} />{')'}</p>
          <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }}>{'เจ้าของผลงาน'}</p>
          <p className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '8.5cm' }} /></p>
        </div><span style={{ display: 'inline-block', width: '1.27cm' }} />{'5.3 ผลกระทบที่เกิดขึ้นจากการเผยแพร่ผลงาน'}{area('f024', '1.44cm')}</div>
        <p data-wp="3" data-pi="38" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.25cm', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt', fontWeight: 700, fontStyle: 'italic' }}>{'ทั้งนี้  ข้าพเจ้าขอรับรองว่าข้อความข้างต้นเป็นจริงและถูกต้องทุกประการ'}</p>
        <p data-wp="3" data-pi="39" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="40" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="41" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="42" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <div data-wp="3" data-pi="43" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '9.19cm', height: '6.51cm', top: '0.74cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '-1.49cm', border: '0.5pt solid #000' }}>
          <p className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
          <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }}><span className="gen-dots" style={{ width: '0.46cm' }} />{'เห็นควรให้เข้ารับการคัดเลือก'}<span className="gen-dots" style={{ width: '1.1cm' }} />{'\n'}</p>
          <p className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }}>{'('}<span className="gen-dots" style={{ width: '8.41cm' }} />{')'}</p>
          <p className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }}>{'หัวหน้าหน่วยจัดการงานวิจัยคณะ'}<span className="gen-dots" style={{ width: '3.02cm' }} /></p>
          <p className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }}>{'          วันที่'}<span className="gen-dots" style={{ width: '6.13cm' }} /></p>
        </div></div>
        <div data-wp="3" data-pi="44" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '9.47cm', height: '6.47cm', top: '0.02cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '8.02cm', border: '0.5pt solid #000' }}>
          <p className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
          <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }}><span className="gen-dots" style={{ width: '0.46cm' }} />{'เห็นควรให้เข้ารับการคัดเลือก'}<span className="gen-dots" style={{ width: '1.1cm' }} />{'\n'}</p>
          <p className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }}>{'('}<span className="gen-dots" style={{ width: '8.69cm' }} />{')'}</p>
          <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }}>{'คณบดี/ผู้อำนวยการ'}<span className="gen-dots" style={{ width: '5.67cm' }} /></p>
          <p className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }}>{'                    วันที่'}<span className="gen-dots" style={{ width: '5.58cm' }} /></p>
        </div></div>
        <p data-wp="3" data-pi="45" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="46" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.38', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="47" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
      </div>
    </>
  )
}

export default AwardManagerForm
