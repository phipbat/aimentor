import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * สวพ. 01 ข้อเสนอโครงการวิจัย (ทุนภายใน)
 *
 * สร้างจากไฟล์ สวพ. 01 แบบฟอร์มข้อเสนอโครงการวิจัย (ภายใน) ปี 2569.docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ 95de6991c76f — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21x29.7cm ขอบ บน1.75cm ขวา2cm ล่าง2.38cm ซ้าย1.5cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21cm', '29.7cm', '1.75cm', '2cm', '2.38cm', '1.5cm', '16pt')

function Sawapo01ProposalIn(props: PaperFormProps) {
  const { fill, area, tick } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <p data-wp="1" data-pi="0" className="gen-p" style={{ textAlign: 'center', marginTop: '6pt', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'แบบฟอร์มข้อเสนอโครงการวิจัย ฉบับสมบูรณ์ (Full Proposal) '}</p>
        <p data-wp="1" data-pi="1" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '18pt', fontWeight: 700 }}>{'งบประมาณกองทุนวิจัย มหาวิทยาลัยราชภัฏอุตรดิตถ์  '}<span style={{ fontSize: '20pt' }}>{'ปีงบประมาณ ๒๕๖๗'}</span></p>
        <p data-wp="1" data-pi="2" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '18pt' }} />
        <p data-wp="1" data-pi="3" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700, textDecoration: 'underline' }}>{'ส่วนที่ 1 ข้อมูลทั่วไป'}</p>
        <p data-wp="1" data-pi="4" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'1.'}</span>{'ประเภททุนวิจัย'}</p>
        <p data-wp="1" data-pi="5" className="gen-p" style={{ textIndent: '1.27cm', paddingLeft: '1.23cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt' }}>{tick('x_sym5_0', 'box')}{' ทุนวิจัยสำหรับนักวิจัยหน้าใหม่'}<span style={{ display: 'inline-block', width: '1.14cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /></p>
        <p data-wp="1" data-pi="6" className="gen-p" style={{ textIndent: '1.27cm', paddingLeft: '1.23cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt' }}>{tick('x_sym6_0', 'box')}{' ทุนวิจัยมุ่งเป้า'}<span style={{ fontSize: '14pt' }}>{'/'}</span>{' Mini Preliminary Research'}<span style={{ display: 'inline-block', width: '0.27cm' }} /></p>
        <p data-wp="1" data-pi="7" className="gen-p" style={{ textIndent: '2.5cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt' }}>{tick('x_sym7_0', 'box')}{' ทุนวิจัยด้านการศึกษา'}<span style={{ display: 'inline-block', width: '1.21cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /></p>
        <p data-wp="1" data-pi="8" className="gen-p" style={{ textIndent: '2.5cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt' }}>{tick('x_sym8_0', 'box')}{' ทุนวิจัยสถาบัน'}<span style={{ display: 'inline-block', width: '0.93cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /></p>
        <p data-wp="1" data-pi="9" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '6pt' }} />
        <p data-wp="1" data-pi="10" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'2.'}</span>{'ชื่อโครงการวิจัยเดี่ยว'}</p>
        <p data-wp="1" data-pi="11" className="gen-p" style={{ textIndent: '-3cm', paddingLeft: '3cm', lineHeight: '1.33', fontSize: '16pt' }}>{'    (ภาษาไทย)'}<span style={{ display: 'inline-block', width: '0.86cm' }} />{fill('f000', '11.38cm', 'left')}{fill('f000_s2', '1.42cm')}</p>
        <p data-wp="1" data-pi="12" className="gen-p" style={{ textIndent: '-3cm', paddingLeft: '3cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.5cm' }} />{'(ภาษาอังกฤษ)   '}{fill('f001', '11.39cm', 'left')}{fill('f001_s2', '1.41cm')}</p>
        <p data-wp="1" data-pi="13" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '6pt' }} />
        <p data-wp="1" data-pi="14" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'3.'}</span>{'ลักษณะโครงการวิจัย   '}</p>
        <p data-wp="1" data-pi="15" className="gen-p" style={{ paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_sym15_0', 'circle')}{' โครงการใหม่               '}</p>
        <p data-wp="1" data-pi="16" className="gen-p" style={{ paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_sym16_0', 'circle')}{' โครงการเดิมที่เคยรับทุน'}</p>
        <p data-wp="1" data-pi="17" className="gen-p" style={{ textIndent: '0.73cm', paddingLeft: '1.27cm', marginTop: '12pt', lineHeight: '1.33', fontSize: '16pt' }}>{'สรุปผลการดำเนินงานที่ผ่านมา (กรณีที่เป็นโครงการเดิมที่เคยรับทุน)'}</p>
        <p data-wp="1" data-pi="18" className="gen-p gen-blank" style={{ marginTop: '12pt', lineHeight: '1.33', fontSize: '6pt' }} />
        <p data-wp="1" data-pi="19" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'4.'}</span>{'ระยะเวลาดำเนินการ'}</p>
        <p data-wp="1" data-pi="20" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{fill('f002', '2.43cm')}{'ปี'}{fill('f003', '1.89cm')}{'เดือน'}</p>
        <p data-wp="1" data-pi="21" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'เริ่มตั้งแต่วันที่'}{fill('f004', '3.78cm')}{'ถึงวันที่'}{fill('f005', '3.78cm')}</p>
        <p data-wp="1" data-pi="22" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '6pt' }} />
        <p data-wp="1" data-pi="23" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'5.'}</span>{'โครงการยืนเสนอขอรับทุนจากหน่วยงานอื่น'}</p>
        <p data-wp="1" data-pi="24" className="gen-p" style={{ textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_sym24_0', 'circle')}{' ไม่ยื่นเสนอ  '}{tick('x_sym24_1', 'circle')}{' ยื่นเสนอ ระบุหน่วยงาน'}{fill('f006', '1.92cm')}</p>
        <p data-wp="1" data-pi="25" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '6pt' }} />
        <p data-wp="1" data-pi="26" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'6.'}</span>{'คำสำคัญ (Keywords)'}{' '}<span style={{ color: '#ff0000' }}>{'(กำหนดไม่เกิน 5 คำ)'}</span></p>
        <p data-wp="1" data-pi="27" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.5cm' }} />{'(ภาษาไทย) '}{fill('f007', '13.52cm', 'left')}</p>
        <p data-wp="1" data-pi="28" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.5cm' }} />{'(ภาษาอังกฤษ) '}{fill('f008', '12.98cm', 'left')}</p>
        <p data-wp="1" data-pi="29" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '6pt' }} />
        <p data-wp="1" data-pi="30" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'7.'}</span><span style={{ fontWeight: 700 }}>{'สาขาการวิจัย '}</span><span style={{ color: '#ff0000' }}>{'(เลือกจากฐานข้อมูลในระบบ)'}</span></p>
        <p data-wp="1" data-pi="31" className="gen-p" style={{ textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{'สาขาการวิจัยหลัก OECD (เป็น dropdown ให้เลือก) '}{fill('f009', '6.49cm', 'left')}</p>
        <p data-wp="1" data-pi="32" className="gen-p" style={{ paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{'สาขาการวิจัยย่อย OECD'}<span style={{ display: 'inline-block', width: '0.13cm' }} />{'(เป็น dropdown ให้เลือก) '}{fill('f010', '6.49cm', 'left')}</p>
        <p data-wp="1" data-pi="33" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="34" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-section-end="1" data-pi="35" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '6pt' }} />
        <p data-wp="2" data-pi="36" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'8.'}</span>{'ISCED'}</p>
        <p data-wp="2" data-pi="37" className="gen-p" style={{ textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{'ISCED Broad field '}<span style={{ display: 'inline-block', width: '0.76cm' }} />{'(เป็น dropdown ให้เลือก) '}{fill('f011', '6.49cm', 'left')}</p>
        <p data-wp="2" data-pi="38" className="gen-p" style={{ textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{'ISCED Narrow field '}<span style={{ display: 'inline-block', width: '0.55cm' }} />{'(เป็น dropdown ให้เลือก) '}{fill('f012', '6.49cm', 'left')}</p>
        <p data-wp="2" data-pi="39" className="gen-p" style={{ textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{'ISCED Detailed field'}<span style={{ display: 'inline-block', width: '0.45cm' }} />{'(เป็น dropdown ให้เลือก) '}{fill('f013', '6.49cm', 'left')}</p>
        <p data-wp="2" data-pi="40" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'9.'}</span><span style={{ fontWeight: 700 }}>{'รายละเอียดของคณะผู้วิจัย'}</span>{' (ใช้ฐานข้อมูลจากระบบข้อมูลสารสนเทศวิจัยและนวัตกรรมแห่งชาติ) ประกอบด้วย'}</p>
        <table data-wp="2" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '4.37%' }} />
            <col style={{ width: '44.14%' }} />
            <col style={{ width: '27.95%' }} />
            <col style={{ width: '23.54%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'ที่'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'ชื่อ-สกุล'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'ตำแหน่งในโครงการ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'สัดส่วนการมีส่วนร่วม'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'1'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ชื่อ-สกุล น.ส./นาง/นาย/ผศ.ดร/รศ.ดร./ศ.ดร. '}{fill('f014', '0.91cm')}</p>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'ตำแหน่ง คณบดี/อาจารย์ คณะวิทยาศาสตร์'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'อีเมล'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'โทรศัพท์'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'หัวหน้าโครงการ'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'50%'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'2'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c000', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'ผู้ร่วมวิจัย'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'20%'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'3'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c001', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c002', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c003', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="2" data-pi="60" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="61" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700, textDecoration: 'underline' }}>{'ส่วนที่ 2 ข้อมูลโครงการวิจัย'}</p>
        <p data-wp="2" data-pi="62" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'1.'}</span><span style={{ fontWeight: 700 }}>{'บทสรุปข้อเสนอโครงการ'}</span>{' '}<span style={{ color: '#ff0000' }}>{'(สรุปเป้าหมายและวัตถุประสงค์ วิธีดำเนินงานวิจัยและการขับเคลื่อนผลงานวิจัยไปสู่การใช้ประโยชน์โดยการมีส่วนร่วมของผู้มีส่วนได้ส่วนเสีย)'}</span></p>
        <div data-wp="2" className="gen-p gen-section">{area('s000', '3cm')}</div>
        <p data-wp="2" data-pi="63" className="gen-p" style={{ textIndent: '-1.27cm', marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'2.'}</span>{'หลักการและเหตุผล/ปัญหา/โจทย์การวิจัย '}</p>
        <p data-wp="2" data-pi="64" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.5cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'(แสดงถึงบริบทของพื้นที่และระบุที่ไปที่มาของปัญหาและความต้องการของพื้นที่ (Situation Review) และอธิบายความจำเป็นและความสำคัญที่โครงการวิจัยจะเข้าไปแก้ไขปัญหาสำคัญ/พัฒนาศักยภาพที่สำคัญ และระบุคำถามงานวิจัยของโครงการวิจัย) (ไม่เกิน 3000 คำ)'}</span></p>
        <div data-wp="2" className="gen-p gen-section">{area('s001', '3cm')}</div>
        <p data-wp="2" data-pi="65" className="gen-p" style={{ textIndent: '-1.27cm', marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'3.'}</span><span style={{ fontWeight: 700 }}>{'วัตถุประสงค์'}</span>{' '}<span style={{ color: '#ff0000' }}>{'(ระบุเป็นข้อ)'}</span></p>
        <div data-wp="2" className="gen-p gen-section">{area('s002', '3cm')}</div>
        <p data-wp="2" data-pi="66" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'4.'}</span>{'กรอบการวิจัย/พัฒนา'}</p>
        <p data-wp="2" data-pi="67" className="gen-p" style={{ textAlign: 'justify', textIndent: '-0.79cm', paddingLeft: '1.91cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'•'}</span><span style={{ color: '#ff0000' }}>{'กรอบวิจัยต้องแสดงถึงเป้าหมาย และตัวชี้วัดของงานวิจัยและมีการแสดงความเชื่อมโยงโครงการย่อยเพื่อตอบเป้าใหญ่ร่วมกัน (หากมีโครงการย่อย)'}</span></p>
        <p data-wp="2" data-pi="68" className="gen-p" style={{ textAlign: 'justify', textIndent: '-0.79cm', paddingLeft: '1.91cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'•'}</span><span style={{ color: '#ff0000' }}>{'แสดงผลการวิเคราะห์ Logical Framework ของข้อเสนอโครงการวิจัยเชิงหลักการ โดยวิเคราะห์ pathway จากเป้าหมายมาจนถึงการนำเทคโนโลยีและ Learning and Innovation Platform มาใช้ในการวิจัย'}</span></p>
        <p data-wp="2" data-pi="69" className="gen-p" style={{ textAlign: 'justify', textIndent: '-0.79cm', paddingLeft: '1.91cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'•'}</span><span style={{ color: '#ff0000' }}>{'แสดงกลไกการทำงานอย่างมีส่วนร่วมระดับพื้นที่ ส่วนภาครัฐ ภาควิชาการ และภาคเอกชน ส่งผลให้เกิดการสร้างนวัตกรรมชุมชนในการสร้างเศรษฐกิจฐานรากตลอดจนสร้างชุมชนที่มีขีดความสามารถในการจัดการตนเองอย่างยั่งยืนที่เกี่ยวข้องในแต่ละขั้นตอนของการดำเนินงานวิจัย '}</span></p>
        <div data-wp="2" className="gen-p gen-section">{area('s003', '3cm')}</div>
        <p data-wp="2" data-pi="70" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="71" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'5.'}</span><span style={{ fontWeight: 700 }}>{'แนวคิด ทฤษฎี และสมมติฐานงานวิจัย'}</span>{' '}<span style={{ color: '#ff0000' }}>{'(เฉพาะที่เกี่ยวข้องกับเป้าหมายโครงการ ไม่เกิน 3000 คำ)'}</span></p>
        <div data-wp="2" data-section-end="1" className="gen-p gen-section">{area('s004', '3cm')}</div>
        <p data-wp="3" data-pi="72" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'6. ระเบียบวิธีวิจัยและวิธีการดำเนินการวิจัย'}</p>
        <p data-wp="3" data-pi="73" className="gen-p" style={{ textAlign: 'justify', textIndent: '-0.79cm', paddingLeft: '1.91cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'•'}</span><span style={{ color: '#ff0000' }}>{'วิธีการดำเนินงานวิจัย กระบวนการและเครื่องมือที่ใช้ในการเก็บ/วิเคราะห์/สังเคราะห์ข้อมูลเพื่อใช้เป็นแนวทางในการทำงานร่วมกับกลุ่ม เป้าหมาย เพื่อให้ได้องค์ความรู้ และผลงานวิจัยที่ไปสู่การประยุกต์และพัฒนากลุ่มเป้าหมายในพื้นที่'}</span></p>
        <p data-wp="3" data-pi="74" className="gen-p" style={{ textAlign: 'justify', textIndent: '-0.79cm', paddingLeft: '1.91cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'•'}</span><span style={{ color: '#ff0000' }}>{'ความชัดเจนของวิธีการวัดผล และตัวชี้วัดความสำเร็จทั้งเชิงปริมาณและคุณภาพ'}</span></p>
        <div data-wp="3" className="gen-p gen-section">{area('s005', '3cm')}</div>
        <p data-wp="3" data-pi="75" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ส่วนที่ 3 แผนการทำงาน'}</p>
        <p data-wp="3" data-pi="76" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'1.'}</span><span style={{ fontWeight: 700 }}>{'แผนการดำเนินงานวิจัย'}</span>{' '}<span style={{ color: '#ff0000' }}>{'(แสดงแผนการดำเนินงานรายกิจกรรมและระยะเวลาที่ใช้ ในแต่ละปีงบประมาณ)'}</span></p>
        <p data-wp="3" data-pi="77" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <table data-wp="3" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '8.1%' }} />
            <col style={{ width: '25.77%' }} />
            <col style={{ width: '3.5%' }} />
            <col style={{ width: '3.5%' }} />
            <col style={{ width: '3.5%' }} />
            <col style={{ width: '3.5%' }} />
            <col style={{ width: '3.5%' }} />
            <col style={{ width: '3.51%' }} />
            <col style={{ width: '3.5%' }} />
            <col style={{ width: '3.5%' }} />
            <col style={{ width: '3.5%' }} />
            <col style={{ width: '3.74%' }} />
            <col style={{ width: '4.07%' }} />
            <col style={{ width: '4.07%' }} />
            <col style={{ width: '14.92%' }} />
            <col style={{ width: '7.8%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{'ปี'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{'กิจกรรม'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{'1'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{'2'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{'3'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{'4'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{'5'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{'6'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{'7'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{'8'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{'9'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{'10'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{'11'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{'12'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{'ผลผลิตที่จะส่งมอบ'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{'ร้อยละของกิจกรรม'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c004', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c005', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c006', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c007', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c008', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c009', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c010', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c011', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c012', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c013', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c014', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c015', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c016', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c017', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c018', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c019', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c020', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c021', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c022', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c023', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c024', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c025', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c026', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c027', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c028', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c029', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c030', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c031', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c032', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c033', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c034', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c035', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c036', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c037', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c038', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c039', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c040', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c041', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c042', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c043', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c044', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c045', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c046', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c047', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c048', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c049', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c050', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c051', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c052', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c053', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c054', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c055', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c056', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c057', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c058', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c059', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c060', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c061', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c062', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c063', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c064', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c065', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c066', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c067', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c068', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c069', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c070', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c071', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c072', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c073', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c074', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c075', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c076', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c077', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c078', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c079', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c080', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c081', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c082', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '11pt' }}>{fill('c083', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="3" data-pi="174" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="175" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'2.'}</span><span style={{ fontWeight: 700 }}>{'พื้นที่ทำวิจัย'}</span>{' '}<span style={{ color: '#ff0000' }}>{'(โปรดระบุสถานที่ทำวิจัยจำแนกตามโครงการวิจัยโดยใช้ฐานข้อมูลจากระบบ และเพิ่มเติมชื่อเฉพาะ เช่น ชุมชน  หมู่บ้าน)'}</span></p>
        <table data-wp="3" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '25.03%' }} />
            <col style={{ width: '25%' }} />
            <col style={{ width: '24.97%' }} />
            <col style={{ width: '25%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ในประเทศ/ต่างประเทศ'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อประเทศ/จังหวัด'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'พื้นที่ที่ทำวิจัย'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อสถานที่'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c084', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c085', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c086', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c087', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c088', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c089', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c090', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c091', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="3" data-pi="188" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="189" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'3.'}</span>{'พื้นที่ที่ได้รับประโยชน์จากการวิจัย'}</p>
        <table data-wp="3" className="gen-table plain" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '20.77%' }} />
            <col style={{ width: '16.99%' }} />
            <col style={{ width: '62.24%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th rowSpan={2} style={{ backgroundColor: '#D9D9D9', borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{' '}{'ในประเทศ/ต่างประเทศ'}</p>
              </th>
              <th rowSpan={2} style={{ backgroundColor: '#D9D9D9', borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{' '}{'ชื่อประเทศ/จังหวัด'}</p>
              </th>
              <th rowSpan={2} style={{ backgroundColor: '#D9D9D9', borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{' '}{'ชื่อสถานที่'}</p>
              </th>
            </tr>
            <tr>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{'  ในประเทศ'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '14pt' }}>{' อุตรดิตถ์'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '14pt' }} />
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{'  ต่างประเทศ'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '14pt' }} />
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '14pt' }} />
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="3" data-pi="202" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-section-end="1" data-pi="203" className="gen-p gen-blank" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="204" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ส่วนที่ 4 แผนการใช้จ่ายงบประมาณของโครงการวิจัย '}</p>
        <p data-wp="4" data-pi="205" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'1.'}</span><span style={{ fontWeight: 700 }}>{'สรุปงบประมาณโครงการวิจัย ('}</span><span style={{ color: '#ff0000' }}>{'กรณีของบประมาณเป็นโครงการต่อเนื่อง'}</span><span style={{ fontWeight: 700 }}>{' ให้ระบุ'}</span><span style={{ color: '#ff0000' }}>{'เฉพาะปีที่เสนอขอ)'}</span></p>
        <table data-wp="4" className="gen-table plain" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '31.3%' }} />
            <col style={{ width: '19.21%' }} />
            <col style={{ width: '13.84%' }} />
            <col style={{ width: '21.82%' }} />
            <col style={{ width: '13.84%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th style={{ backgroundColor: '#DDD9C3', borderTop: '1pt solid #000', borderLeft: '1pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'งบประมาณโครงการ'}</p>
              </th>
              <th style={{ backgroundColor: '#DDD9C3', borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'งวดที่ 1'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'(60%)'}</p>
              </th>
              <th style={{ backgroundColor: '#DDD9C3', borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'งวดที่ 2'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'(30%)'}</p>
              </th>
              <th style={{ backgroundColor: '#DDD9C3', borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ค่าตอบแทนงวดสุดท้าย'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'(10%)'}</p>
              </th>
              <th style={{ backgroundColor: '#DDD9C3', borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รวม'}</p>
              </th>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ paddingLeft: '0.79cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'1.'}</span>{'งบดำเนินการ'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c092', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c093', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c094', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c095', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ paddingLeft: '0.79cm', lineHeight: '1.33', fontSize: '16pt' }}>{'1.1 ค่าจ้าง'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c096', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c097', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c098', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c099', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ paddingLeft: '0.79cm', lineHeight: '1.33', fontSize: '16pt' }}>{'1.2 ค่าตอบแทน '}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c100', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c101', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c102', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c103', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ paddingLeft: '0.79cm', lineHeight: '1.33', fontSize: '16pt' }}>{'1.3 ค่าใช้สอย'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c104', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c105', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c106', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c107', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ paddingLeft: '0.79cm', lineHeight: '1.33', fontSize: '16pt' }}>{'1.4 ค่าวัสดุ'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c108', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c109', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c110', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c111', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ paddingLeft: '0.79cm', lineHeight: '1.33', fontSize: '16pt' }}>{'1.5 งบบริหารแผนงานวิจัย'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c112', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c113', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c114', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c115', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#F2F2F2', borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รวม'}</p>
              </th>
              <th style={{ backgroundColor: '#F2F2F2', borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c116', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#F2F2F2', borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c117', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#F2F2F2', borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c118', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#F2F2F2', borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c119', '100%', 'left')}</p>
              </th>
            </tr>
          </tbody>
        </table>
        <p data-wp="4" data-pi="249" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="250" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'2.'}</span><span style={{ fontWeight: 700 }}>{'รายละเอียดประมาณการงบประมาณตลอดโครงการ'}</span>{' '}<span style={{ color: '#ff0000' }}>{'(กรณีของบประมาณเป็นโครงการต่อเนื่อง ระยะเวลาดำเนินการวิจัยมากกว่า 1 ปี ให้แสดงงบประมาณตลอดแผนการดำเนินงาน) โดยแบ่งเป็นหมวดต่าง ๆ ดังนี้'}</span>{' '}</p>
        <table data-wp="4" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '36.33%' }} />
            <col style={{ width: '21.23%' }} />
            <col style={{ width: '20%' }} />
            <col style={{ width: '22.45%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ประเภทงบประมาณ'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รายละเอียด'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'งบประมาณ (บาท)'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'งบประมาณปีที่'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'(เป็นงบประมาณของปีงบประมาณ)'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'งบดำเนินงาน: ค่าจ้าง'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c120', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c121', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c122', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'งบดำเนินงาน: ค่าตอบแทน'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c123', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c124', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c125', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'งบดำเนินงาน: ค่าวัสดุ'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c126', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c127', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c128', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'งบดำเนินงาน: ค่าวัสดุ'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c129', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c130', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c131', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'งบดำเนินงาน: ค่าใช้สอย'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c132', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c133', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c134', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'งบดำเนินงาน: ค่าใช้สอย'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c135', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c136', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c137', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'งบดำเนินงาน: ค่าใช้สอย'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c138', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c139', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c140', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'งบดำเนินงาน : ค่าสาธารณูปโภค'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c141', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c142', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c143', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รวม'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c144', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c145', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c146', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="4" data-pi="292" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="293" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="294" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="295" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="296" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-section-end="1" data-pi="297" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'3.'}</span>{'มาตรฐานการวิจัย'}</p>
        <p data-wp="5" data-pi="298" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.75cm', lineHeight: '1.44', fontSize: '16pt' }}>{tick('x_sym298_0', 'box')}{' มีการใช้สัตว์ทดลอง'}</p>
        <p data-wp="5" data-pi="299" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.75cm', lineHeight: '1.44', fontSize: '16pt' }}>{tick('x_sym299_0', 'box')}{' มีการวิจัยในมนุษย์'}</p>
        <p data-wp="5" data-pi="300" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.75cm', lineHeight: '1.44', fontSize: '16pt' }}>{tick('x_sym300_0', 'box')}{' มีการวิจัยที่เกี่ยวข้องกับงานด้านเทคโนโลยีชีวภาพสมัยใหม่'}</p>
        <p data-wp="5" data-pi="301" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.75cm', lineHeight: '1.44', fontSize: '16pt' }}>{tick('x_sym301_0', 'box')}{' มีการใช้ห้องปฏิบัติการที่เกี่ยวกับสารเคมี'}</p>
        <p data-wp="5" data-pi="302" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="5" data-pi="303" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'4.'}</span>{'หน่วยงานร่วมดำเนินการ/ภาคเอกชนหรือชุมชนที่ร่วมลงทุนหรือดำเนินการ '}</p>
        <table data-wp="5" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '8.41%' }} />
            <col style={{ width: '15.06%' }} />
            <col style={{ width: '15.22%' }} />
            <col style={{ width: '17.36%' }} />
            <col style={{ width: '15.16%' }} />
            <col style={{ width: '16.67%' }} />
            <col style={{ width: '12.13%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ลำดับที่'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ปีงบประมาณ'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ชื่อหน่วยงานรัฐ/บริษัท/หน่วยงานต่างประเทศ'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'แนวทางร่วมดำเนินการ'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'การร่วมลงทุนในรูปแบบตัวเงิน (in-cash) (บาท)'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'การร่วมลงทุนในรูปแบบอื่น'}</p>
                <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'(in-kind)'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รวม'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{'1'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c147', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c148', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c149', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c150', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c151', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c152', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{'2'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c153', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c154', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c155', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c156', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c157', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c158', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="5" data-pi="326" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="5" data-pi="327" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'5.'}</span><span style={{ fontWeight: 700 }}>{'ระดับความพร้อมที่มีอยู่ในปัจจุบัน '}</span><span style={{ color: '#ff0000' }}>{'(กรุณาระบุ TRL หรือ SRL หรือ ทั้ง 2 ระดับความพร้อม)'}</span></p>
        <p data-wp="5" data-pi="328" className="gen-p" style={{ paddingLeft: '1cm', lineHeight: '1.33', fontSize: '16pt' }}>{'6.1 ระดับความพร้อมทางเทคโนโลยี (Technology Readiness Level: TRL)'}</p>
        <p data-wp="5" data-pi="329" className="gen-p" style={{ textIndent: '0.25cm', paddingLeft: '0.5cm', lineHeight: '1.33', fontSize: '16pt' }}>{'          1)  TRL ณ ปัจจุบัน ระดับ '}{fill('f015', '1.74cm')}</p>
        <p data-wp="5" data-pi="330" className="gen-p" style={{ textIndent: '0.25cm', paddingLeft: '0.5cm', lineHeight: '1.33', fontSize: '16pt' }}>{'               รายละเอียด '}{fill('f016', '10.88cm', 'left')}</p>
        <p data-wp="5" data-pi="331" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.75cm' }} />{'  2)  TRL เมื่องานวิจัยเสร็จสิ้นระดับ '}{fill('f017', '1.74cm')}</p>
        <p data-wp="5" data-pi="332" className="gen-p" style={{ textIndent: '0.25cm', paddingLeft: '0.5cm', lineHeight: '1.33', fontSize: '16pt' }}>{'               รายละเอียด '}{fill('f018', '10.88cm', 'left')}</p>
        <p data-wp="5" data-pi="333" className="gen-p" style={{ textIndent: '1cm', lineHeight: '1.33', fontSize: '16pt' }}>{'6.2 ระดับความพร้อมทางสังคม (Societal Readiness Level: SRL)'}</p>
        <p data-wp="5" data-pi="334" className="gen-p" style={{ textIndent: '0.25cm', paddingLeft: '0.5cm', lineHeight: '1.33', fontSize: '16pt' }}>{'          1)  SRL ณ ปัจจุบัน ระดับ '}{fill('f019', '1.74cm')}</p>
        <p data-wp="5" data-pi="335" className="gen-p" style={{ textIndent: '0.25cm', paddingLeft: '0.5cm', lineHeight: '1.33', fontSize: '16pt' }}>{'               รายละเอียด '}{fill('f020', '10.88cm', 'left')}</p>
        <p data-wp="5" data-pi="336" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.75cm' }} />{'  2)  SRL เมื่องานวิจัยเสร็จสิ้นระดับ '}{fill('f021', '1.74cm')}</p>
        <p data-wp="5" data-pi="337" className="gen-p" style={{ textIndent: '0.25cm', paddingLeft: '0.5cm', lineHeight: '1.33', fontSize: '16pt' }}>{'               รายละเอียด '}{fill('f022', '10.88cm', 'left')}</p>
        <p data-wp="5" data-pi="338" className="gen-p" style={{ textAlign: 'justify', marginTop: '6pt', marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'6.'}</span>{'แนวทางการขับเคลื่อนผลงานวิจัยและนวัตกรรมไปสู่ผลลัพธ์และผลกระทบ '}</p>
        <p data-wp="5" data-pi="339" className="gen-p" style={{ textAlign: 'justify', textIndent: '-0.63cm', paddingLeft: '1.26cm', paddingRight: '0.01cm', marginTop: '6pt', marginBottom: '6pt', lineHeight: '1.44', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'6.1'}</span>{'การเชื่อมโยงกับนักวิจัยที่เป็นผู้เชี่ยวชาญในสาขาวิชาที่ทำการวิจัยทั้งในและต่างประเทศ (ถ้ามี) (Connections with other experts within and outside Thailand) และแผนที่จะติดต่อหรือสร้างความสัมพันธ์กับผู้เชี่ยวชาญ รวมทั้งการสร้างทีมงานวิจัยในอนาคตด้วย'}</p>
        <p data-wp="5" data-section-end="1" data-pi="340" className="gen-p" style={{ paddingLeft: '1cm', paddingRight: '0.01cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('f023', '15.54cm', 'left')}</p>
        <p data-wp="6" data-pi="341" className="gen-p" style={{ textAlign: 'justify', textIndent: '-0.63cm', paddingLeft: '1.26cm', paddingRight: '0.01cm', marginTop: '6pt', marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'6.2'}</span>{'การเชื่อมโยงหรือความร่วมมือกับผู้มีส่วนได้ส่วนเสีย และผู้ใช้ประโยชน์จากงานวิจัย (Stakeholder and User Engagement) โดยระบุชื่อหน่วยงานภาครัฐ เอกชน ประชาสังคมและชุมชน โดยอธิบายกระบวนการดำเนินงานร่วมกันและการเชื่อมโยงการขับเคลื่อนผลการวิจัยไปสู่การใช้ประโยชน์อย่างชัดเจน รวมถึงอธิบายกระบวนการดำเนินงานต่อเนื่องของผู้ใช้ประโยชน์จากงานวิจัยเมื่อโครงการวิจัยเสร็จสิ้น '}<span style={{ color: '#ff0000' }}>{'(ต้องระบุ)'}</span></p>
        <p data-wp="6" data-pi="342" className="gen-p" style={{ paddingRight: '0.01cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.5cm' }} />{fill('f024', '15.18cm', 'left')}</p>
        <p data-wp="6" data-pi="343" className="gen-p" style={{ paddingRight: '0.01cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.5cm' }} />{fill('f025', '15.18cm', 'left')}</p>
        <p data-wp="6" data-pi="344" className="gen-p gen-blank" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="6" data-pi="345" className="gen-p gen-blank" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="6" data-pi="346" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700, textDecoration: 'underline' }}>{'ส่วนที่ 4 ผลผลิต/ผลลัพธ์/ผลกระทบ'}</p>
        <p data-wp="6" data-pi="347" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'1.'}</span>{'ประโยชน์ที่คาดว่าจะได้รับ'}</p>
        <p data-wp="6" data-pi="348" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.75cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_sym348_0', 'circle')}{' ด้านวิชาการ '}</p>
        <p data-wp="6" data-pi="349" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'          ระบุคำอธิบาย'}{fill('f026', '13.17cm', 'left')}</p>
        <p data-wp="6" data-pi="350" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ผู้ได้รับผลประโยชน์'}{fill('f027', '12.25cm', 'left')}</p>
        <p data-wp="6" data-pi="351" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.75cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_sym351_0', 'circle')}{' ด้านสังคม'}</p>
        <p data-wp="6" data-pi="352" className="gen-p" style={{ textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{'O ด้านสาธารณะ'}{fill('g000', '0.70cm')}{'O ด้านชุมชนและพื้นที่'}{fill('g001', '0.70cm')}{'O ด้านสิ่งแวดล้อม'}</p>
        <p data-wp="6" data-pi="353" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'          ระบุคำอธิบาย'}{fill('f028', '13.17cm', 'left')}</p>
        <p data-wp="6" data-pi="354" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ผู้ได้รับผลประโยชน์'}{fill('f029', '12.25cm', 'left')}</p>
        <p data-wp="6" data-pi="355" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.75cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_sym355_0', 'circle')}{' ด้านนโยบาย '}</p>
        <p data-wp="6" data-pi="356" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'          ระบุคำอธิบาย'}{fill('f030', '13.17cm', 'left')}</p>
        <p data-wp="6" data-pi="357" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ผู้ได้รับผลประโยชน์'}{fill('f031', '12.25cm', 'left')}</p>
        <p data-wp="6" data-pi="358" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.75cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_sym358_0', 'circle')}{' ด้านเศรษฐกิจ '}</p>
        <p data-wp="6" data-pi="359" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'          ระบุคำอธิบาย'}{fill('f032', '13.17cm', 'left')}</p>
        <p data-wp="6" data-pi="360" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ผู้ได้รับผลประโยชน์'}{fill('f033', '12.25cm', 'left')}</p>
        <p data-wp="6" data-pi="361" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="6" data-pi="362" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'2.'}</span>{'ผลผลิตที่คาดว่าจะได้รับ (Output)'}</p>
        <table data-wp="6" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '15.49%' }} />
            <col style={{ width: '16.53%' }} />
            <col style={{ width: '34.4%' }} />
            <col style={{ width: '19.04%' }} />
            <col style={{ width: '14.54%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ผลผลิต'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ประเภทผลผลิต'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'รายละเอียดของผลผลิต'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'จำนวนนำส่ง'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'หน่วยนับ'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c159', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c160', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c161', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c162', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c163', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c164', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c165', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c166', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c167', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c168', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c169', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c170', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c171', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c172', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c173', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="6" data-pi="383" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ fontWeight: 700, color: '#ff0000' }}>{'หมายเหตุ  '}</span><span style={{ color: '#ff0000' }}>{'กรอกข้อมูลเฉพาะผลผลิตที่โครงการคาดว่าจะได้รับและสามารถทำได้จริง เนื่องจากเป็นตัวชี้วัดในการประเมินผลของหน่วยงาน (หากผลผลิตข้อใดไม่มีไม่ต้องระบุ และขอให้ตัดออก)'}</span></p>
        <p data-wp="6" data-pi="384" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="6" data-pi="385" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="6" data-pi="386" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="6" data-pi="387" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="6" data-section-end="1" data-pi="388" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ประเภทของผลผลิตและคำจำกัดความ (Type of Outputs and Definition)'}</p>
        <p data-wp="7" data-pi="389" className="gen-p" style={{ paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'1.'}</span>{'นิยามของผลผลิต คือ ผลผลิตที่เกิดขึ้นจากการวิจัยที่ได้รับการจัดสรรทุนวิจัย ผ่านกองทุนส่งเสริมวิทยาศาสตร์ วิจัย และนวัตกรรม โดยเป็นผลที่เกิดขึ้นทันทีเมื่อจบโครงการ และเป็นผลโดยตรงจากการดำเนินโครงการ ทั้งนี้ หน่วยงานจะต้องนำส่งภายใน 2 ปีงบประมาณ '}</p>
        <p data-wp="7" data-pi="390" className="gen-p" style={{ paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'2.'}</span>{'ประเภทของผลผลิต ประกอบด้วย 10 ผลผลิต ตามตารางดังนี้'}</p>
        <table data-wp="7" data-section-end="1" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '34.87%' }} />
            <col style={{ width: '65.13%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ประเภทของผลผลิต'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'(Type of Outputs)'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'คำจำกัดความ'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'(Definition)'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textIndent: '-0.55cm', paddingLeft: '0.55cm', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'1.'}</span>{'กำลังคน หรือหน่วยงาน ที่ได้รับการพัฒนาทักษะ'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}><span style={{ textDecoration: 'underline' }}>{'กำลังคนหรือหน่วยงานเป้าหมายที่ได้รับการพัฒนาจากโครงการ ววน.'}</span>{' โดยนับเฉพาะคนหรือ หน่วยงานที่เป็นเป้าหมายของโครงการนั้น ๆ ซึ่งอาจเป็นโครงการในรูปแบบทุนการศึกษา การฝึกอบรมเพื่อเพิ่มทักษะ หรือการดำเนินการในรูปแบบอื่นที่ระบุไว้ในโครงการ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textIndent: '-0.54cm', paddingLeft: '0.54cm', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'2.  ต้นฉบับบทความวิจัย (Manuscript)'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'งานเขียนทางวิชาการ ซึ่งมีการกำหนดประเด็นที่ต้องการอธิบายหรือวิเคราะห์อย่างชัดเจน ทั้งนี้ ต้องมีการวิเคราะห์ประเด็นดังกล่าวตามหลักวิชาการ โดยมีการสำรวจวรรณกรรมเพื่อสนับสนุน จนสามารถสรุปผลการวิเคราะห์ในประเด็นนั้นได้ มีการแสดงเหตุผลหรือที่มาของประเด็นที่ ต้องการอธิบายหรือวิเคราะห์ กระบวนการอธิบายและวิเคราะห์และบทสรุป มีการอ้างอิงและบรรณานุกรมที่ครบถ้วนและสมบูรณ์วารสารการวิจัยนั้นอาจจะเผยแพร่เป็นรูปเล่มสิ่งพิมพ์หรือ เป็นสื่ออิเล็กทรอนิกส์'}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'ซึ่ง'}<span style={{ fontWeight: 700 }}>{'ต้นฉบับบทความวิจัย (Manuscript)'}</span>{' ได้แก่ Proceeding ระดับชาติ, Proceeding ระดับนานาชาติ, บทความในประเทศ และบทความต่างประเทศ '}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'3.  หนังสือ'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'ข้อมูลงานวิจัยในรูปแบบหนังสือ ตำรา หรือหนังสืออิเล็กทรอนิกส์ (E-book) ทั้งระดับชาติและ นานาชาติ โดยจะต้องผ่านกระบวนการ Peer review ประกอบด้วย '}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'3.1 บางบทของหนังสือ (Book Chapter) '}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'3.2 หนังสือทั้งเล่ม (Whole book) '}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'3.3 เอกสาร/หนังสือที่มีเนื้อหาเกี่ยวกับเรื่องใดเรื่องหนึ่ง อย่างครบถ้วน (Monograph)'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-blank" />
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'ผลงานที่เกิดจากการวิจัยและพัฒนานวัตกรรม ที่ทำให้เกิดผลิตภัณฑ์ใหม่ หรือเทคโนโลยีใหม่/ กระบวนการใหม่ หรือการปรับปรุงผลิตภัณฑ์ หรือเทคโนโลยี/กระบวนการให้ดีขึ้นกว่าเดิม รวมถึงสื่อสร้างสรร สื่อสารคดีเพื่อการเผยแพร่ สื่อออนไลน์ แอปพลิเคชัน / Podcast / กิจกรรม / กระบวนการ เพื่อสร้างการเรียนรู้ การมีส่วนร่วม และ/หรือ การตระหนักรู้ต่าง ๆ'}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'4.1'}<span style={{ fontWeight: 700 }}>{' ต้นแบบผลิตภัณฑ์'}</span>{' หมายถึง ต้นแบบในรูปแบบของผลิตภัณฑ์ที่ใช้สำหรับการทดสอบก่อน สั่งผลิตจริง ที่พัฒนาขึ้นจากกระบวนการวิจัย พัฒนา หรือการปรับปรุงกระบวนการเดิมด้วยองค์ ความรู้ด้านวิทยาศาสตร์และเทคโนโลยีทั้งในระดับห้องปฏิบัติการ ระดับภาคสนาม ระดับ อุตสาหกรรม '}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'4.2 '}<span style={{ fontWeight: 700 }}>{'เทคโนโลยี/กระบวนการใหม่'}</span>{' หมายถึง กรรมวิธีขั้นตอน หรือเทคนิค ที่พัฒนาขึ้นจาก กระบวนการวิจัย พัฒนา หรือการปรับปรุงกระบวนการเดิมด้วยองค์ความรู้ด้านวิทยาศาสตร์ และเทคโนโลยี '}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textIndent: '-0.54cm', paddingLeft: '0.54cm', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'4.  ต้นแบบผลิตภัณฑ์ หรือ เทคโนโลยี/กระบวนการใหม่ หรือนวัตกรรมทางสังคม'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'4.3 '}<span style={{ fontWeight: 700 }}>{'นวัตกรรมทางสังคม (Social Innovation)'}</span>{' หมายถึง การประยุกต์ใช้ ความคิดใหม่ และ เทคโนโลยีที่เหมาะสม ในการยกระดับคุณภาพชีวิต ชุมชน และสิ่งแวดล้อม อันจะนำไปสู่ความ เท่าเทียมกันในสังคม และสามารถลดปัญหาความเหลื่อมล้ำได้อย่างเป็นรูปธรรม ตัวอย่างเช่น หลักสูตรอบรมปฏิบัติการเพื่อพัฒนานักวิจัย, หลักสูตรพื้นฐานเพื่อพัฒนาอาชีพใหม่ในรูปแบบ Reskill หรือ Upskill} หลักสูตรการเรียนการสอน, หลักสูตรบัณฑิตพันธุ์ใหม่ หลักสูตรการผลิต ครู เป็นต้น'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'5.  ทรัพย์สินทางปัญญา'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'ผลงานอันเกิดจากการประดิษฐ์ คิดค้น หรือสร้างสรรค์ของนักวิจัย ได้แก่ อนุสิทธิบัตร สิทธิบัตร การประดิษฐ์ สิทธิบัตรการออกแบบผลิตภัณฑ์ ลิขสิทธิ์ เครื่องหมายทางการค้า ความลับ ทางการค้า ชื่อทางการค้า การขึ้นทะเบียนพันธุ์พืชหรือสัตว์ สิ่งบ่งชี้ทางภูมิศาสตร์ แบบผังภูมิ ของวงจร'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'5.'}</span>{'เครื่องมือ และโครงสร้างพื้นฐาน (Facilities and Infrastructure)'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'เครื่องมือ และโครงสร้างพื้นฐานเพื่อการพัฒนาวิทยาศาสตร์ เทคโนโลยี และการวิจัยและพัฒนา นวัตกรรม ที่จัดซื้อ สร้างขึ้น หรือพัฒนาต่อยอดภายใต้โครงการ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'7.  ฐานข้อมูล ระบบและกลไก '}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'    หรือมาตรฐาน'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'การพัฒนาฐานข้อมูล และสร้างระบบ กลไก หรือมาตรฐาน ที่ตอบสนองการพัฒนาวิทยาศาสตร์ วิจัยและนวัตกรรมต่าง ๆ และเอื้อต่อการพัฒนาประเทศ ไม่ว่าจะเป็นการพัฒนากำลังคน การ จัดการปัญหาทางสังคม สิ่งแวดล้อม และการสร้างความสามารถในการแข่งขัน เป็นต้น '}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'- '}<span style={{ fontWeight: 700 }}>{'ระบบและกลไก'}</span>{' หมายถึง ขั้นตอนหรือเครื่องมือ การปฏิบัติงานที่มีการกำหนดอย่างชัดเจนใน การดำเนินการ เพื่อให้ได้ผลออกมาตามที่ต้องการ ขั้นตอนการปฏิบัติงานจะต้องปรากฏให้ทราบ โดยทั่วกัน ไม่ว่าจะอยู่ในรูปของ เอกสาร หรือสื่ออิเล็กทรอนิกส์ หรือโดยวิธีการอื่น ๆ องค์ประกอบของระบบและกลไก ได้แก่ ปัจจัยนำเข้า กระบวนการ ผลผลิต กลุ่มคนที่เกี่ยวข้อง และข้อมูลป้อนกลับ ซึ่งมีความสัมพันธ์เชื่อมโยงกัน ตัวอย่างเช่น ระบบการผลิตและการพัฒนากำลังคน, ระบบส่งเสริมการจัดการทรัพยากรและ สิ่งแวดล้อม,ระบบส่งเสริมการวิจัยร่วมกับภาคอุตสาหกรรม, ระบบบริการหรือสิ่งสนับสนุน ประชาชนทั่วไป, ระบบบริการหรือสิ่งสนับสนุนกลุ่มผู้สูงอายุ, ระบบบริการหรือสิ่งสนับสนุนกลุ่ม ผู้ด้อยโอกาส รวมถึงกลไกการพัฒนาเชิงพื้นที่ '}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'- '}<span style={{ fontWeight: 700 }}>{'ฐานข้อมูล (Database)'}</span>{' คือ ชุดของสารสนเทศ ที่มีโครงสร้างสม่ำเสมอ หรือชุดของ สารสนเทศใด ๆ ที่ประมวลผลด้วยคอมพิวเตอร์ หรือสามารถประมวลด้วยคอมพิวเตอร์ได้ '}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'- '}<span style={{ fontWeight: 700 }}>{'มาตรฐาน'}</span>{' หมายถึง การรับรองมาตรฐานสินค้า และ/หรือ ศูนย์ทดสอบต่าง ๆ เพื่อสร้างและ ยกระดับความสามารถทางด้านคุณภาพ ทั้งในชาติและนานาชาติ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-blank" />
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'เครือข่ายความร่วมมือ (Network) และสมาคม (Consortium) ด้านวิทยาศาสตร์ วิจัยและ นวัตกรรม ที่เกิดจากการดำเนินการของโครงการ ทั้งเครือข่ายในประเทศ และเครือข่ายระดับ นานาชาติ ซึ่งจะช่วยในการยกระดับความสามารถในการแข่งขันให้แก่ประเทศ ได้แก่ '}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'1. เครือข่ายความร่วมมือทางด้านวิชาการ '}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'2. เครือข่ายเพื่อการพัฒนาเศรษฐกิจ '}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textIndent: '-0.29cm', paddingLeft: '0.29cm', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'8.  เครือข่าย'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'3. เครือข่ายเพื่อการพัฒนาสังคม '}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'4. เครือข่ายเพื่อการพัฒนาสิ่งแวดล้อม เป็นต้น'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'9.  การลงทุนวิจัยและนวัตกรรม'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'ความสามารถในการระดมทุนเงินงบประมาณจากภาครัฐ และผู้ประกอบการภาคเอกชน ทั้งใน ประเทศและต่างประเทศ เพื่อการลงทุนสนับสนุนการวิจัยและนวัตกรรม ทั้งในรูปของเงินสด (In cash) และส่วนสนับสนุนอื่นที่ไม่ใช่เงินสด (In kind)'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textIndent: '-0.54cm', paddingLeft: '0.54cm', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'10. ข้อเสนอแนะเชิงนโยบาย  '}</p>
                <p className="gen-p" style={{ textIndent: '-0.54cm', paddingLeft: '0.54cm', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'     (Policy Recommendation)  '}</p>
                <p className="gen-p" style={{ textIndent: '-0.54cm', paddingLeft: '0.54cm', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'     และมาตรการ (Measures)'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'ข้อเสนอแนะในระดับนโยบายและระดับปฏิบัติ หรือมาตรการจากงานวิจัยที่เป็นประโยชน์ต่อ ภาคประชาชน สังคม และเศรษฐกิจ รวมทั้งสามารถนำไปใช้ในการบริหารจัดการ และแก้ปัญหา ของประเทศ เช่น มาตรการที่ใช้เพื่อปรับปรุงกฎหมาย/ระเบียบ หรือพัฒนามาตรการและสร้าง แรงจูงใจให้เอื้อต่อการพัฒนาภาคประชาชน สังคม หรือเศรษฐกิจ'}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="9" data-pi="432" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="9" data-pi="433" className="gen-p" style={{ textAlign: 'justify', marginTop: '6pt', marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'3.'}</span>{'ผลลัพธ์ (Expected Outcomes) ที่คาดว่าเกิดขึ้น'}</p>
        <p data-wp="9" data-pi="434" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'นิยามของผลลัพธ์ คือ การนําผลผลิต (output) ที่ได้ของโครงการพัฒนา ววน. ไปใช้ประโยชน์โดยผู้ใช้ (users) ที่ชัดเจน  ส่งผลทำให้ระดับความรู้  ทัศนคติ  พฤติกรรม การปฏิบัติหรือทักษะ ของผู้ใช้มีการเปลี่ยนแปลงไปจากเดิมเมื่อเทียบกับก่อนการนำผลผลิตจากโครงการมาใช้  รวมถึงการใช้ประโยชน์จากผลผลิตของโครงการที่เป็นทั้งผลิตภัณฑ์ การบริการ และเทคโนโลยี โดยภาคเอกชนหรือประชาสังคม  ตลอดจนการพัฒนาต่อยอดผลผลิตของโครงการเดิมที่ยังไม่เสร็จสมบูรณ์ ให้มีระดับความพร้อมในการใช้ประโยชน์สูงขึ้นอย่างมีนัยยะสำคัญ '}</span></p>
        <table data-wp="9" data-section-end="1" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '39.41%' }} />
            <col style={{ width: '10.74%' }} />
            <col style={{ width: '10.81%' }} />
            <col style={{ width: '18.04%' }} />
            <col style={{ width: '20.98%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ผลที่คาดว่าจะได้รับ'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}><span style={{ fontSize: '11pt' }}>{'(ทำ '}</span>{'dropdown list '}<span style={{ fontSize: '11pt' }}>{'ให้เลือก)'}</span></p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'จำนวน'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'หน่วยนับ'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รายละเอียดของผลลัพธ์'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ผู้ใช้ประโยชน์/'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ผู้ได้รับผลประโยชน์'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'ผลงานตีพิมพ์ (Publications)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c174', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c175', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c176', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c177', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'การอ้างอิง (Citations)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c178', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c179', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c180', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c181', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'เครื่องมือและระเบียบวิธีการวิจัย (Research tools and methods)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c182', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c183', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c184', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c185', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'ฐานข้อมูลและแบบจำลองวิจัย (Research databases and models)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c186', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c187', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c188', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c189', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'ความก้าวหน้าในวิชาชีพของบุคลากรด้านวิทยาศาสตร์วิจัยและนวัตกรรม (Next destination)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c190', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c191', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c192', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c193', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'รางวัลและการยอมรับ (Awards and recognition)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c194', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c195', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c196', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c197', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'การใช้ประโยชน์จากเครื่องมือ อุปกรณ์ ห้องวิจัยและโครงสร้างพื้นฐาน (Use of facilities and resources)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c198', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c199', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c200', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c201', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'ทรัพย์สินทางปัญญาและการอนุญาตให้ใช้สิทธิ (Intellectual property and licensing)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c202', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c203', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c204', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c205', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'การจัดตั้งบริษัท (Spin-off Companies)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c206', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c207', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c208', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c209', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'ผลิตภัณฑ์ใหม่ (New Products)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c210', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c211', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c212', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c213', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'ทุนวิจัยต่อยอด (Further funding) '}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c214', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c215', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c216', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c217', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'ความร่วมมือหรือหุ้นส่วนความร่วมมือ(Collaborations and partnerships)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c218', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c219', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c220', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c221', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'การผลักดันนโยบาย  แนวปฏิบัติ  แผนและกฎระเบียบ (Influence on policy, practice, plan and regulations) '}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c222', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c223', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c224', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c225', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'กิจกรรมสร้างการมีส่วนร่วม (Engagement activities)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c226', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c227', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c228', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c229', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="10" data-pi="512" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44' }} />
        <p data-wp="10" data-pi="513" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ประเภทของผลลัพธ์และคำจำกัดความ (Type of Outcomes and Definition)'}</p>
        <p data-wp="10" data-pi="514" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '8pt' }} />
        <table data-wp="10" data-section-end="1" className="gen-table plain" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '32.13%' }} />
            <col style={{ width: '67.87%' }} />
          </colgroup>
          <tbody>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ประเภทของผลลัพธ์'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'(Types of Outcomes)'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'คำจำกัดความ'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'(Definition)'}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'ผลงานตีพิมพ์ (Publications)'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'ผลงานทางวิชาการในรูปแบบสิ่งพิมพ์และไฟล์อิเล็กทรอนิกส์ ซึ่งเกิดจากการศึกษาวิจัย อาทิเช่น บทความจากการประชุมวิชาการ บทความวิจัย บทความปริทัศน์ บทความวิชาการ หนังสือ ตำรา พจนานุกรม และงานวิชาการอื่นๆ ในลักษณะเดียวกัน '}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'การอ้างอิง (Citations)'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '10.5pt' }}>{'จำนวนครั้งในการอ้างอิงผลงานวิจัยที่ตีพิมพ์ในวารสารระดับนานาชาติ โดยสืบค้นจากฐานข้อมูล Scopus'}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'เครื่องมือและระเบียบวิธีการวิจัย'}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'(Research tools and methods)'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'เครื่องมือหรือกระบวนการที่ผู้วิจัยใช้ในการทดลอง ทดสอบ เก็บรวบรวมหรือวิเคราะห์ข้อมูล โดยเป็นสิ่งใหม่ที่ไม่ได้มีมาก่อน แต่ได้เผยแพร่และเป็นที่ยอมรับโดยมีผู้นำเครื่องมือและระเบียบวิธีการวิจัยไปใช้ต่อและ'}<span style={{ fontWeight: 700 }}>{'มีหลักฐานอ้างอิงได้'}</span></p>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'ฐานข้อมูลและแบบจำลองวิจัย'}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'(Research databases and models)'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'ฐานข้อมูล (ระบบที่รวบรวมข้อมูลไว้ในที่เดียวกัน) หรือแบบจำลอง (การสร้างรูปแบบเพื่อแทนวัตถุ กระบวนการ ความสัมพันธ์ หรือ สถานการณ์) ที่ถูกพัฒนาขึ้นจากงานวิจัย โดยมีผู้นำฐานข้อมูลหรือแบบจำลองไปใช้ให้เกิดประโยชน์มีหลักฐานอ้างอิงได้'}</p>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'ความก้าวหน้าในวิชาชีพของบุคลากรด้านวิทยาศาสตร์วิจัยและนวัตกรรม (Next destination)'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'การติดตามการเคลื่อนย้ายและความก้าวหน้าในวิชาชีพของบุคลากรในโครงการด้านวิทยาศาสตร์ วิจัยและนวัตกรรม (ววน.) ที่ได้รับงบประมาณสนับสนุนจากกองทุนส่งเสริม ววน. หลังจากสิ้นสุดโครงการ  '}<span style={{ fontWeight: 700 }}>{'โดยมีหลักฐานอ้างอิงได้'}</span></p>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p gen-blank" />
              </td>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'เกียรติยศ รางวัลและการยอมรับจากสังคมที่ได้มาโดยหน้าที่การงานจากการทำงานด้านวิทยาศาสตร์ วิจัยและนวัตกรรม (ววน.) โดยมีส่วนที่เกี่ยวข้องกับโครงการที่ได้รับงบประมาณจากกองทุนส่งเสริม ววน.  '}<span style={{ fontWeight: 700 }}>{'โดยมีหลักฐานอ้างอิงได้'}</span></p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'รางวัลและการยอมรับ \n(Awards and recognition)'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'การใช้ประโยชน์จากเครื่องมือ อุปกรณ์ ห้องวิจัยและโครงสร้างพื้นฐาน \n(Use of facilities and resources)'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'การใช้ประโยชน์จากเครื่องมือ อุปกรณ์ ห้องวิจัยและโครงสร้างพื้นฐานด้านวิทยาศาสตร์ วิจัยและนวัตกรรม (ววน.) ที่นักวิจัยพัฒนาขึ้น หรือได้รับงบประมาณเพื่อการจัดหาให้เกิดประโยชน์ต่อผู้ที่มาใช้งานในวงกว้าง  '}<span style={{ fontWeight: 700 }}>{'โดยมีหลักฐานอ้างอิงได้'}</span></p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'ทรัพย์สินทางปัญญาและการอนุญาตให้ใช้สิทธิ (Intellectual property and licensing)'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '12pt' }}><span style={{ fontWeight: 700, textDecoration: 'underline' }}>{'ทรัพย์สินทางปัญญา'}</span>{' หมายถึง การประดิษฐ์ คิดค้นหรือคิดทำขึ้น อันเป็นผลให้ได้มาซึ่งผลิตภัณฑ์หรือกรรมวิธีใดขึ้นใหม่  หรือการกระทําใดๆ '}</p>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '12pt' }}>{'ที่ทําให้ดีขึ้นซึ่งผลิตภัณฑ์หรือกรรมวิธี  หรือการกระทำใดๆ เกี่ยวกับงานที่ผู้สร้างสรรค์ได้ริเริ่มโดยใช้สติปัญญาความรู้ ความสามารถ และ'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '12pt' }}>{'ความวิริยะอุตสาหะของตนเองในการสร้างให้เกิดงานสร้างสรรค์ 9 ประเภทตามที่กฎหมายกำหนด อาทิเช่น งานวรรณกรรม  '}</p>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '12pt' }}>{'งานศิลปกรรม  งานดนตรีกรรม  งานภาพยนตร์ เป็นต้น '}<span style={{ fontWeight: 700, textDecoration: 'underline', color: '#ff0000' }}>{'โดยไม่ลอกเลียนงานของผู้อื่น'}</span>{' '}<span style={{ color: '#333333' }}>{' '}</span>{'ซึ่งเกิดจากผลงานวิจัยด้านวิทยาศาสตร์ วิจัยและนวัตกรรม (ววน.) ที่ได้รับงบประมาณสนับสนุนจากกองทุนส่งเสริม ววน. '}<span style={{ fontWeight: 700 }}>{' '}</span><span style={{ fontWeight: 700, textDecoration: 'underline' }}>{'โดยมีหลักฐานอ้างอิงได้'}</span></p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}><span style={{ fontWeight: 700, textDecoration: 'underline' }}>{'การอนุญาตให้ใช้สิทธิ'}</span><span style={{ fontWeight: 700 }}>{' '}</span>{'หมายถึง การที่เจ้าของสิทธิอนุญาตให้ผู้ขอใช้สิทธิใดๆ ที่เกิดขึ้นจากงานวิจัย เช่น ผลิต / ขาย / ใช้ หรือมีไว้  โดยไม่มีการเปลี่ยนแปลงความเป็นเจ้าของสิทธิทั้งนี้เพื่อประโยชน์เชิงพาณิชย์เป็นหลัก'}<span style={{ fontWeight: 700 }}>{'  \nโดยมีหลักฐานอ้างอิงได้ '}</span></p>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'การจัดตั้งบริษัท '}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'(Spin-off Companies)'}{' '}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'การนำเอาเทคโนโลยีหรือองค์ความรู้ในมหาวิทยาลัยที่เกิดจากการวิจัย (technology transfer) มาจัดตั้งเป็นบริษัท เพื่อขับเคลื่อนงานวิจัยไปสู่การขยายผลในเชิงพาณิชย์  '}<span style={{ fontWeight: 700 }}>{'โดยมีหลักฐานอ้างอิงได้'}</span></p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'ผลิตภัณฑ์ใหม่ '}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'(New Products) \n'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '12pt' }}><span style={{ textDecoration: 'underline' }}>{'ผลิตภัณฑ์ใหม่'}</span>{' หมายถึง ผลิตภัณฑ์ประเภทต่างๆ ที่ได้จากการวิจัย  อาทิเช่น ผลิตภัณฑ์ทางการแพทย์ / ผลิตภัณฑ์ที่เกี่ยวเนื่องกับซอฟต์แวร์และปัญญาประดิษฐ์ / ผลิตภัณฑ์ด้านเทคนิคและเทคโนโลยี / ผลิตภัณฑ์ทางการเกษตรและอาหาร  และผลิตภัณฑ์ด้านศิลปะและการสร้างสรรค์  โดยผลิตภัณฑ์ด้านการสร้างสรรค์ หมายรวมถึงผลิตภัณฑ์ทางด้านการท่องเที่ยว เช่น เส้นทางการท่องเที่ยว  การจัดโปรแกรมด้านการท่องเที่ยวเพื่อนำไปสู่รูปแบบการท่องเที่ยวแบบใหม่ๆ'}<span style={{ fontWeight: 700 }}>{' '}</span>{'เป็นต้น โดยเป็นสิ่งที่ถูกคิดค้น พัฒนาขึ้นอย่างมีนัยยะสำคัญในโครงการ และสามารถก่อให้เกิดมูลค่าทางเศรษฐกิจ  โดยมีหลักฐานอ้างอิงได้'}</p>
                <p className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '12pt' }} />
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'ทุนวิจัยต่อยอด'}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'(Further funding)'}{' '}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'ทุนที่นักวิจัยได้รับเงินอุดหนุนการวิจัยต่อยอดจากงานวิจัยเดิม ซึ่งเกิดจากการนำผลงานวิจัยที่ได้ของโครงการวิจัยเดิมมาเขียนเป็นข้อเสนอโครงการเพื่อขอรับทุนวิจัยต่อยอดในโครงการใหม่  '}<span style={{ fontWeight: 700 }}>{'สิ่งสำคัญคือ '}</span><span style={{ fontWeight: 700, color: '#ff0000' }}>{'การให้ข้อมูลเกี่ยวกับแหล่งทุนและงบประมาณที่ได้รับจากโครงการทุนวิจัยต่อยอดใหม่'}</span><span style={{ fontWeight: 700 }}>{' โดยมีหลักฐานอ้างอิงได้'}</span></p>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'ความร่วมมือหรือหุ้นส่วนความร่วมมือ'}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'(Collaborations and partnerships)'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'ความร่วมมือหรือหุ้นส่วนความร่วมมือที่เกิดขึ้นหลังจากโครงการวิจัยเสร็จสิ้น โดยเป็นความร่วมมือที่เกี่ยวข้องโดยตรงหรืออาจจะทางอ้อมจากการดำเนินโครงการ ทั้งนี้สิ่งสำคัญคือ การระบุผลผลิต (output) ผลลัพธ์ (outcome) และผลกระทบ (impact) ที่เกิดขึ้นจากความร่วมมือหรือหุ้นส่วนความร่วมมือนี้  '}<span style={{ fontWeight: 700 }}>{'โดยมีหลักฐานอ้างอิงได้'}</span></p>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'การผลักดันนโยบาย  แนวปฏิบัติ  แผนและกฎระเบียบ '}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'(Influence on policy, practice, plan and regulations) '}</p>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
              </td>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'การดำเนินการอย่างใดอย่างหนึ่งเพื่อขับเคลื่อนการนำผลงานวิจัยไปสู่การใช้ประโยชน์เชิงนโยบาย  หรือเกิดแนวปฏิบัติ  แผนและกฎระเบียบต่างๆ ขึ้นใหม่  เพื่อให้เกิดผลลัพธ์และผลกระทบต่อการเปลี่ยนแปลงในมิติต่างๆ ทางเศรษฐกิจ สังคมวัฒนธรรม สิ่งแวดล้อม และการเมืองการปกครอง ที่เป็นประโยชน์ต่อสังคมและประเทศโดยรวม '}<span style={{ fontWeight: 700 }}>{'โดยมีหลักฐานอ้างอิงได้'}</span>{' '}<span style={{ fontWeight: 700, color: '#ff0000' }}>{'ทั้งนี้ต้องไม่ใช่การดำเนินการที่ระบุไว้เป็นส่วนหนึ่งของแผนงานวิจัย '}</span></p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'กิจกรรมสร้างการมีส่วนร่วม\n(Engagement activities)'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000000', borderLeft: '0.5pt solid #000000', borderBottom: '0.5pt solid #000000', borderRight: '0.5pt solid #000000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'กิจกรรมที่หัวหน้าโครงการและ/หรือทีมวิจัย ได้สื่อสารผลงานด้านวิทยาศาสตร์ วิจัยและนวัตกรรม (ววน.) กับกลุ่มผู้เข้าร่วมกิจกรรม เพื่อขับเคลื่อนให้เกิดการนำผลงานวิจัยไปใช้ประโยชน์ และเป็นเส้นทางที่ส่งผลให้เกิดผลกระทบในวงกว้างต่อไป  '}<span style={{ fontWeight: 700 }}>{'โดยมีหลักฐานอ้างอิงได้'}</span>{'  '}<span style={{ fontWeight: 700, color: '#ff0000' }}>{'ทั้งนี้กิจกรรมดังกล่าวต้องมิใช่กิจกรรมที่ได้ระบุไว้เป็นส่วนหนึ่งของแผนงานวิจัย \n'}</span></p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="12" data-pi="568" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="12" data-pi="569" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="12" data-pi="570" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'4.'}</span>{'ผลกระทบ (Expected Impacts) ที่คาดว่าจะเกิดขึ้น'}</p>
        <p data-wp="12" data-pi="571" className="gen-p" style={{ textAlign: 'justify', textIndent: '0.79cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'นิยามของผลกระทบ'}</span><span style={{ fontStyle: 'italic', color: '#ff0000' }}>{' '}</span><span style={{ color: '#ff0000' }}>{'คือ การเปลี่ยนแปลงที่เกิดขึ้นจากผลลัพธ์ (outcome) ในวงกว้างทั้งด้านวิชาการ นโยบาย เศรษฐกิจ สังคมและสิ่งแวดล้อม หรือผลสำเร็จระยะยาวที่เกิดขึ้นต่อเนื่องจากการเปลี่ยนแปลงของผลลัพธ์ โดยผ่านกระบวนการการสร้างการมีส่วนร่วม (Engagement activities) และมีเส้นทางของผลกระทบ (impact pathway) ในการขับเคลื่อนไปสู่การสร้างผลกระทบ ทั้งนี้ ผลกระทบที่เกิดขึ้นจะพิจารณารวมผลกระทบในเชิงบวกและเชิงลบ ทางตรงและทางอ้อม ทั้งที่ตั้งใจและไม่ตั้งใจให้เกิดขึ้น'}</span></p>
        <p data-wp="12" data-pi="572" className="gen-p" style={{ paddingLeft: '1.43cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_num572', 'box')}{'ด้านวิชาการ'}</p>
        <p data-wp="12" data-pi="573" className="gen-p" style={{ paddingLeft: '1.43cm', lineHeight: '1.33', fontSize: '16pt' }}>{'รายละเอียดผลกระทบ'}{fill('f034', '11.43cm', 'left')}</p>
        <p data-wp="12" data-pi="574" className="gen-p" style={{ paddingLeft: '1.43cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('f035', '14.63cm', 'left')}</p>
        <p data-wp="12" data-pi="575" className="gen-p" style={{ paddingLeft: '1.43cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_num575', 'box')}{'ด้านสังคม'}</p>
        <p data-wp="12" data-pi="576" className="gen-p" style={{ marginLeft: '-1.11cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'O ด้านสาธารณะ'}{fill('g002', '0.70cm')}{'O ด้านชุมชนและพื้นที่'}{fill('g003', '0.70cm')}{'O ด้านสิ่งแวดล้อม'}</p>
        <p data-wp="12" data-pi="577" className="gen-p" style={{ paddingLeft: '1.43cm', lineHeight: '1.33', fontSize: '16pt' }}>{'รายละเอียดผลกระทบ'}{fill('f036', '11.43cm', 'left')}</p>
        <p data-wp="12" data-pi="578" className="gen-p" style={{ paddingLeft: '1.43cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('f037', '14.63cm', 'left')}</p>
        <p data-wp="12" data-pi="579" className="gen-p" style={{ paddingLeft: '1.43cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_num579', 'box')}{'ด้านนโยบาย'}</p>
        <p data-wp="12" data-pi="580" className="gen-p" style={{ paddingLeft: '1.43cm', lineHeight: '1.33', fontSize: '16pt' }}>{'รายละเอียดผลกระทบ'}{fill('f038', '11.43cm', 'left')}</p>
        <p data-wp="12" data-pi="581" className="gen-p" style={{ paddingLeft: '1.43cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('f039', '14.63cm', 'left')}</p>
        <p data-wp="12" data-pi="582" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="12" data-pi="583" className="gen-p" style={{ paddingLeft: '1.43cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_num583', 'box')}{'ด้านเศรษฐกิจ'}</p>
        <p data-wp="12" data-pi="584" className="gen-p" style={{ paddingLeft: '1.43cm', lineHeight: '1.33', fontSize: '16pt' }}>{'รายละเอียดผลกระทบ'}{fill('f040', '11.43cm', 'left')}</p>
        <p data-wp="12" data-pi="585" className="gen-p" style={{ paddingLeft: '1.43cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('f041', '14.63cm', 'left')}</p>
        <p data-wp="12" data-pi="586" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="12" data-pi="587" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="12" data-pi="588" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="12" data-pi="589" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="12" data-pi="590" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="12" data-pi="591" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'5.'}</span>{'เส้นทางสู่ผลกระทบ หรือ Impact Pathway'}</p>
        <table data-wp="12" data-section-end="1" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '20%' }} />
            <col style={{ width: '20%' }} />
            <col style={{ width: '20%' }} />
            <col style={{ width: '20.01%' }} />
            <col style={{ width: '20.01%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th rowSpan={2} style={{ backgroundColor: '#FFC000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'Input'}</p>
              </th>
              <th rowSpan={2} style={{ backgroundColor: '#FFD966' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'Output'}</p>
              </th>
              <th colSpan={2} style={{ backgroundColor: '#FFE599' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'Outcome'}</p>
              </th>
              <th rowSpan={2} style={{ backgroundColor: '#FFF2CC' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'Impact'}</p>
              </th>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#FFE599' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'User'}</p>
              </th>
              <th style={{ backgroundColor: '#FFE599' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'Change'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c230', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c231', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c232', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c233', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c234', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c235', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c236', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c237', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c238', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c239', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="13" data-pi="612" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="13" data-pi="613" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ff0000' }}>{'ตัวอย่างการเขียน'}</span></p>
        <p data-wp="13" data-pi="614" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}><img src='/aimentor/form-images/Sawapo01ProposalIn/image1.png' alt="" style={{ width: '14.29cm', height: '8.04cm', verticalAlign: 'middle' }} /></p>
        <p data-wp="13" data-pi="615" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="13" data-pi="616" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'6.'}</span>{'การประเมินตนเอง (Self-assessment) '}</p>
        <p data-wp="13" data-pi="617" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.5cm' }} />{'6.1 ความสอดคล้องและความเป็นไปได้ในการตอบ  OKR ของแผนด้าน ววน. ของประเทศ '}</p>
        <p data-wp="13" data-pi="618" className="gen-p" style={{ paddingLeft: '2cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_chk618_0', 'box')}{' สอดคล้องกับยุทธศาสตร์ชาติ และตอบ KR ของ Platform'}</p>
        <p data-wp="13" data-pi="619" className="gen-p" style={{ paddingLeft: '2cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_chk619_0', 'box')}{'  ตอบ KR ของ Platform และ KR ของ Program'}</p>
        <p data-wp="13" data-pi="620" className="gen-p" style={{ paddingLeft: '2cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_chk620_0', 'box')}{'  ตอบเฉพาะ KR ของ Program'}</p>
        <p data-wp="13" data-pi="621" className="gen-p" style={{ paddingLeft: '2cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_chk621_0', 'box')}{'  ตอบเฉพาะตัวชี้วัดของโครงการ'}</p>
        <p data-wp="13" data-pi="622" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="13" data-pi="623" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'7.'}</span>{'ประสบการณ์การบริหารงานของหัวหน้าโครงการ ในการบริหารโครงการย้อนหลังไม่เกิน 5 ปี'}{'  \n(โครงการที่เกิดผลกระทบสูง 5 ลำดับแรก) (เฉพาะชุดโครงการวิจัย/โครงการวิจัยเดี่ยว'}<span style={{ fontSize: '12pt' }}>{')'}</span></p>
        <table data-wp="13" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '24.61%' }} />
            <col style={{ width: '21.54%' }} />
            <col style={{ width: '20%' }} />
            <col style={{ width: '33.84%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#444444' }}>{'ชื่อโครงการวิจัย'}</span></p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#444444' }}>{'ปีที่ได้รับงบประมาณ'}</span></p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#444444' }}>{'งบประมาณ'}</span>{' (บาท)'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'การนำไปใช้ประโยชน์'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c240', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c241', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c242', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c243', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c244', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c245', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c246', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c247', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="13" data-pi="636" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="13" data-pi="637" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="13" data-pi="638" className="gen-p" style={{ textAlign: 'center', paddingLeft: '7.62cm', lineHeight: '1.33', fontSize: '16pt' }}>{'ลงนาม……ลายเซ็นแสกน'}{fill('f046', '1.62cm')}</p>
        <p data-wp="13" data-pi="639" className="gen-p" style={{ textAlign: 'center', paddingLeft: '7.62cm', lineHeight: '1.33', fontSize: '16pt' }}>{'('}{fill('f047', '4.15cm')}{')'}</p>
        <p data-wp="13" data-pi="640" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="13" data-section-end="1" data-pi="641" className="gen-p" style={{ textAlign: 'center', paddingLeft: '7.62cm', lineHeight: '1.33', fontSize: '16pt', fontStyle: 'italic' }}>{'หัวหน้าโครงการ'}</p>
        <p data-wp="14" data-pi="642" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="14" data-pi="643" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="14" data-pi="644" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="14" data-pi="645" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700, textDecoration: 'underline' }}>{'ส่วนที่ 5 ประวัตินักวิจัย '}</p>
        <p data-wp="14" data-pi="646" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.5cm' }} /><span style={{ color: '#ff0000' }}>{'แนบประวัตินักวิจัยเป็นรายคน แต่ขอแบบกระชับไม่มากเกินไป ควรเป็นผลงานวิจัย บทความวิจัย ที่เกิดขึ้นในช่วง 5 ปีย้อนหลัง'}</span></p>
      </div>
    </>
  )
}

export default Sawapo01ProposalIn
