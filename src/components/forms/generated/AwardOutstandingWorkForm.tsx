import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * แบบเสนอชื่อรางวัลผลงานวิจัยดีเด่น 2568
 *
 * สร้างจากไฟล์ แบบเสนอชื่อผู้ที่สมควรได้รับรางวัล ผลงานวิจัยดีเด่น มหาวิทยาลัยราชภัฏอุตรดิตถ์ ประจำปีการศึกษา 2568.docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ 6671597d4e3f — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21x29.7cm ขอบ บน2.54cm ขวา2.54cm ล่าง1.5cm ซ้าย2.25cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21cm', '29.7cm', '2.54cm', '2.54cm', '1.5cm', '2.25cm', '16pt')

function AwardOutstandingWorkForm(props: PaperFormProps) {
  const { fill, area, tick } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <div data-wp="1" data-pi="0" className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '18pt', fontWeight: 700, position: 'relative' }}>
        <div className="gen-shape" style={{ position: 'absolute', width: '0.95cm', height: '0.85cm', top: '-1.43cm', left: '7.62cm', borderRadius: '50%', background: '#FFFFFF', boxSizing: 'border-box', pointerEvents: 'none' }} />{'แบบเสนอชื่อผู้ที่สมควรได้รับรางวัล ผลงานวิจัยดีเด่น'}</div>
        <p data-wp="1" data-pi="1" className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '18pt', fontWeight: 700 }}>{'มหาวิทยาลัยราชภัฏอุตรดิตถ์ ประจำปีการศึกษา 2568'}</p>
        <p data-wp="1" data-pi="2" className="gen-p" style={{ textAlign: 'center', textIndent: '-0.32cm', paddingLeft: '0.32cm', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{'--------------------------------------------------------------------'}</p>
        <p data-wp="1" data-pi="3" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="4" className="gen-p" style={{ textAlign: 'justify', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'ข้อ 1'}</span>{' ประเภทของผลงานวิจัยที่เสนอให้เป็นผลงานวิจัยดีเด่น'}</p>
        <p data-wp="1" data-pi="5" className="gen-p" style={{ textIndent: '1.27cm', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_sym5_0', 'box')}{'  ผลงานวิจัยดีเด่นด้านวิทยาศาสตร์และเทคโนโลยี'}</p>
        <p data-wp="1" data-pi="6" className="gen-p" style={{ textIndent: '1.27cm', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_sym6_0', 'box')}{'  ผลงานวิจัยดีเด่นด้านสังคมศาสตร์และมนุษยศาสตร์'}</p>
        <p data-wp="1" data-pi="7" className="gen-p" style={{ textIndent: '1.27cm', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_sym7_0', 'box')}{'  ผลงานวิจัยดีเด่นด้านพันธกิจสัมพันธ์'}</p>
        <p data-wp="1" data-pi="8" className="gen-p" style={{ textIndent: '1.27cm', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_sym8_0', 'box')}{'  ผลงานวิจัยดีเด่นด้านการต่อยอดเชิงพานิชย์'}</p>
        <p data-wp="1" data-pi="9" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="10" className="gen-p" style={{ textAlign: 'justify', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'ข้อ 2'}</span>{' ข้อมูลทั่วไปของนักวิจัยที่ได้รับการเสนอชื่อเพื่อขอรับรางวัลบุคลากรวิจัยดีเด่น '}</p>
        <p data-wp="1" data-pi="11" className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{'        ชื่อ'}{fill('f000', '5.12cm')}{'นามสกุล'}{fill('f001', '5.12cm')}{'อายุ'}{fill('f002', '2.10cm')}{'ปี'}</p>
        <p data-wp="1" data-pi="12" className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1cm' }} />{'ตำแหน่ง'}{fill('f003', '13.62cm', 'left')}</p>
        <p data-wp="1" data-pi="13" className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{'        หน่วยงานที่สังกัด'}{fill('f004', '12.15cm', 'left')}{'   '}</p>
        <p data-wp="1" data-pi="14" className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{'        หมายเลขโทรศัพท์เคลื่อนที่ (โปรดระบุ)'}{fill('f005', '9.23cm', 'left')}</p>
        <p data-wp="1" data-pi="15" className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{'        ไปรษณีย์อิเล็กทรอนิกส์ (E-mail)'}{fill('f006', '10.15cm', 'left')}</p>
        <p data-wp="1" data-pi="16" className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{'        สถานที่ซึ่งสามารถติดต่อได้โดยสะดวกที่สุด'}{fill('f007', '8.78cm', 'left')}</p>
        <p data-wp="1" data-pi="17" className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{'        '}{fill('f008', '14.90cm', 'left')}</p>
        <p data-wp="1" data-pi="18" className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{'        '}{fill('f009', '14.90cm', 'left')}</p>
        <p data-wp="1" data-pi="19" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="20" className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'ข้อ 3'}</span>{' สรุปผลงานวิจัยที่ประสบความสำเร็จ ระหว่างปี พ.ศ. 2566- 2567 (ระบุได้ 1 โครงการ)'}</p>
        <p data-wp="1" data-pi="21" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'3.1 ชื่อโครงการ/แผนโครงการ'}</p>
        <p data-wp="1" data-pi="22" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f010', '15.91cm', 'left')}</p>
        <p data-wp="1" data-pi="23" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.75cm' }} />{'(1) แหล่งทุน'}{fill('f011', '11.70cm', 'left')}</p>
        <p data-wp="1" data-pi="24" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.75cm' }} />{'(2) จำนวนนักวิจัยภายใต้โครงการ'}{fill('f012', '8.69cm', 'left')}</p>
        <p data-wp="1" data-pi="25" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.75cm' }} />{'(3) สังกัดนักวิจัยภายใต้โครงการ จำนวน'}{fill('f013', '1.27cm')}{'คณะ/สถาบัน ประกอบด้วย'}</p>
        <p data-wp="1" data-pi="26" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f014', '15.91cm', 'left')}</p>
        <p data-wp="1" data-pi="27" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f015', '15.91cm', 'left')}</p>
        <p data-wp="1" data-pi="28" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="29" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.75cm' }} />{'(4) ผลสำเร็จของชุดโครงการ (Output, Outcome, Impact) ที่แสดงถึงผลกระทบในมิติต่างๆ คือ'}</p>
        <p data-wp="1" data-pi="30" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{area('f016', '1.5cm')}</p>
        <p data-wp="1" data-section-end="1" data-pi="31" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.75cm' }} />{'(5) รูปแบบหรือระบบ กลไกในการบริหารจัดการโครงการ/ชุดโครงการวิจัย คือ '}</p>
        <p data-wp="2" data-pi="32" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{area('f017', '1.5cm')}{' '}</p>
        <p data-wp="2" data-pi="33" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.25cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.5cm' }} />{'(6) รูปแบบหรือระบบ กลไกในการบูรณาการพันธกิจในด้านการบริการวิชาการ ด้านการเรียน  การสอน ด้านการวิจัย และด้านทำนุบำรุงศิลปะวัฒนธรร'}</p>
        <p data-wp="2" data-pi="34" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f018', '15.91cm', 'left')}</p>
        <p data-wp="2" data-pi="35" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f019', '15.91cm', 'left')}</p>
        <p data-wp="2" data-pi="36" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ fontSize: '11pt' }}>{'*'}</span>{' แนบหลักฐาน'}<span style={{ fontSize: '11pt' }}>{': '}</span>{'เอกสารข้อเสนอโครงการ ที่ระบุรายชื่อนักวิจัย และภาพประกอบ ในรูปแบบเอกสารโครงการ หรือ เว็บไซด์ของโครงการ/แหล่งทุน'}</p>
        <p data-wp="2" data-pi="37" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.75cm' }} />{'(7) การตีพิมพ์ผลงานวิจัย'}</p>
        <p data-wp="2" data-pi="38" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f020', '15.91cm', 'left')}</p>
        <p data-wp="2" data-pi="39" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f021', '15.91cm', 'left')}</p>
        <p data-wp="2" data-pi="40" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="41" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="42" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.25cm', lineHeight: '1.33', fontSize: '16pt' }}>{'ทั้งนี้  ข้าพเจ้าขอรับรองว่าข้อความข้างต้นเป็นจริงและถูกต้องทุกประการ'}</p>
        <div data-wp="2" data-pi="43" className="gen-p" style={{ textIndent: '-0.95cm', paddingLeft: '0.95cm', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '9.77cm', height: '5.66cm', top: '0.02cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: 'transparent', left: '7.07cm' }}>
          <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
          <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span className="gen-dots" style={{ width: '9.23cm' }} />{'\n'}</p>
          <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'('}<span className="gen-dots" style={{ width: '8.96cm' }} />{')\n'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'เจ้าของผลงาน'}</p>
          <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '8.5cm' }} /></p>
        </div></div>
        <p data-wp="2" data-pi="44" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="45" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="46" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="47" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="48" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="49" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="50" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <div data-wp="2" data-pi="51" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '9.19cm', height: '6.51cm', top: '0.74cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '-1.49cm', border: '0.5pt solid #000' }}>
          <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}><span className="gen-dots" style={{ width: '0.46cm' }} />{'เห็นควรให้เข้ารับการคัดเลือก'}<span className="gen-dots" style={{ width: '1.1cm' }} />{'\n'}</p>
          <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'('}<span className="gen-dots" style={{ width: '8.41cm' }} />{')\n'}</p>
          <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'หัวหน้าหน่วยจัดการงานวิจัยคณะ'}<span className="gen-dots" style={{ width: '3.02cm' }} /></p>
          <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'          วันที่'}<span className="gen-dots" style={{ width: '6.13cm' }} /></p>
        </div></div>
        <div data-wp="2" data-pi="52" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '9.47cm', height: '6.47cm', top: '0.02cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '8.02cm', border: '0.5pt solid #000' }}>
          <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}><span className="gen-dots" style={{ width: '0.46cm' }} />{'เห็นควรให้เข้ารับการคัดเลือก'}<span className="gen-dots" style={{ width: '1.1cm' }} />{'\n'}</p>
          <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'('}<span className="gen-dots" style={{ width: '8.69cm' }} />{')\n'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'คณบดี/ผู้อำนวยการ'}<span className="gen-dots" style={{ width: '5.67cm' }} /></p>
          <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'                    วันที่'}<span className="gen-dots" style={{ width: '5.58cm' }} /></p>
        </div></div>
        <p data-wp="2" data-pi="53" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="54" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="55" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="56" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="2" data-pi="57" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
      </div>
    </>
  )
}

export default AwardOutstandingWorkForm
