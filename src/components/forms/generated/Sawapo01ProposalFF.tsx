import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * สวพ. 01 ข้อเสนอโครงการวิจัย (ทุน FF)
 *
 * สร้างจากไฟล์ สวพ. 01 แบบฟอร์มข้อเสนอโครงการวิจัย FF71.docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ aa5b30464802 — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21x29.7cm ขอบ บน1.75cm ขวา2cm ล่าง1.25cm ซ้าย2.54cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21cm', '29.7cm', '1.75cm', '2cm', '1.25cm', '2.54cm', '16pt')

function Sawapo01ProposalFF(props: PaperFormProps) {
  const { fill, area } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <p data-wp="1" data-pi="0" className="gen-p" style={{ textAlign: 'center', marginTop: '6pt', lineHeight: '1.33', fontSize: '20pt' }}><img src='/aimentor/form-images/Sawapo01ProposalFF/image1.png' alt="" style={{ width: '2.1cm', height: '2.6cm', verticalAlign: 'middle' }} /></p>
        <p data-wp="1" data-pi="1" className="gen-p" style={{ textAlign: 'center', marginTop: '6pt', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'แบบฟอร์มข้อเสนอโครงการวิจัยและนวัตกรรม ฉบับสมบูรณ์ (Full Proposal) '}</p>
        <p data-wp="1" data-pi="2" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '18pt', fontWeight: 700 }}>{'งบประมาณเพื่อสนับสนุนงานมูลฐาน (Fundamental Fund; FF) '}</p>
        <p data-wp="1" data-pi="3" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '18pt', fontWeight: 700 }}>{'จัดสรรงบประมาณจากกองทุนส่งเสริมวิทยาศาสตร์ วิจัยและนวัตกรรม'}</p>
        <p data-wp="1" data-pi="4" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.44', fontSize: '18pt', fontWeight: 700 }}>{'ปีงบประมาณ 2571'}</p>
        <p data-wp="1" data-pi="5" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '18pt', fontWeight: 700 }}>{'ชื่อหน่วยงาน '}{fill('f000', '7.20cm', 'left')}</p>
        <p data-wp="1" data-pi="6" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '6pt' }} />
        <p data-wp="1" data-pi="7" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700, textDecoration: 'underline' }}>{'ส่วนที่ 1 ข้อมูลทั่วไป'}</p>
        <p data-wp="1" data-pi="8" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'*'}</span>{'1. โครงการวิจัยและนวัตกรรมนี้อยู่ภายใต้แผนงาน '}{fill('f001', '2.74cm')}{' '}</p>
        <p data-wp="1" data-pi="9" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '6pt' }} />
        <p data-wp="1" data-pi="10" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'*'}</span>{'2. ชื่อโครงการวิจัยและนวัตกรรม '}</p>
        <p data-wp="1" data-pi="11" className="gen-p" style={{ textIndent: '-3cm', paddingLeft: '3cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'    (ภาษาไทย)'}<span style={{ display: 'inline-block', width: '0.73cm' }} />{fill('f002', '10.34cm', 'left')}{fill('f002_s2', '0.92cm')}</p>
        <p data-wp="1" data-pi="12" className="gen-p" style={{ textIndent: '-3cm', paddingLeft: '3cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.5cm' }} />{'(ภาษาอังกฤษ)   '}{fill('f003', '10.20cm', 'left')}{fill('f003_s2', '1.16cm')}</p>
        <p data-wp="1" data-pi="13" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="14" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'*'}</span>{'3. ผลที่คาดว่าจะได้รับของโครงการนี้สอดคล้องหรือสนับสนุนแผนแม่บทย่อยใดมากที่สุด (Dropdown)       '}</p>
        <p data-wp="1" data-pi="15" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'แผนแม่บทย่อย'}{fill('f004', '2.65cm')}</p>
        <p data-wp="1" data-pi="16" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="17" className="gen-p" style={{ textIndent: '-0.75cm', paddingLeft: '0.75cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'*'}</span>{'4. ผลที่คาดว่าจะได้รับสอดคล้องหรือสนับสนุนกับแผนงานย่อยตามแผนด้าน ววน. ของประเทศ'}{fill('g000', '1.34cm')}{'พ.ศ. 2571-2575 ใดมากที่สุด (Dropdown เลือกแผนงาน โดยดูรายละเอียดได้ดังเอกสารแนบ) '}</p>
        <p data-wp="1" data-pi="18" className="gen-p" style={{ paddingLeft: '2.5cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'แผนงานย่อย ตามแผนด้าน ววน. '}{fill('f005', '3.29cm')}{' '}</p>
        <p data-wp="1" data-pi="19" className="gen-p" style={{ paddingLeft: '2.5cm', lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'(ระบบแสดง KR ทุกตัวของแผนงานย่อยที่ถูกเลือก)'}</p>
        <p data-wp="1" data-pi="20" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '8pt' }} />
        <p data-wp="1" data-pi="21" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '9pt' }} />
        <p data-wp="1" data-pi="22" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'*'}</span>{'5. โครงการวิจัยและนวัตกรรมนี้ สอดคล้องกับจุดมุ่งเน้นสำหรับ FF ใด '}</p>
        <table data-wp="1" data-section-end="1" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '4.51%' }} />
            <col style={{ width: '95.49%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
              </th>
              <th>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'1.จุดมุ่งเน้นงานพัฒนานักวิจัยรุ่นใหม่และยกระดับนักวิจัย (Next-Generation Researcher and Reskill Upskill Researcher Development Program)'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'2.จุดมุ่งเน้นงานความร่วมมือวิจัยและนวัตกรรมระดับนานาชาติ (International Research & Innovation Collaboration Program)'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'3. จุดมุ่งเน้นงานวิจัยพื้นฐานและขั้นแนวหน้า (ด้านวิทยาศาสตร์ และด้านสังคมศาสตร์ มนุษยศาสตร์และศิลปกรรมศาสตร์) (Fundamental & Frontier Research Program) '}<span style={{ fontSize: '12pt' }}>{'(จุดมุ่งเน้นที่ 3-6 เลือกอย่างน้อย 1 จุดมุ่งเน้น)'}</span></p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'4.จุดมุ่งเน้นงานวิจัยเพื่อการพัฒนาเชิงพื้นที่ (Research for Area Development Program) '}<span style={{ fontSize: '12pt' }}>{'(จุดมุ่งเน้นที่ 3-6 เลือกอย่างน้อย 1 จุดมุ่งเน้น)'}</span></p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
              <td>
                <p className="gen-p gen-blank" />
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-blank" />
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'5. จุดมุ่งเน้นงานวิจัยเชิงนโยบายและการพัฒนายุทธศาสตร์ (Policy & Strategy Development Research Program) '}<span style={{ fontSize: '12pt' }}>{'(จุดมุ่งเน้นที่ 3-6 เลือกอย่างน้อย 1 จุดมุ่งเน้น)'}</span></p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'6. จุดมุ่งเน้นงานวิจัยและพัฒนาต้นแบบ การทดสอบแนวคิดงานวิจัย เพื่อเตรียมพร้อมสู่การต่อยอด (Research for Concept Testing and Prototype Development to Enable Further Utilization) '}<span style={{ fontSize: '12pt' }}>{'(จุดมุ่งเน้นที่ 3-6 เลือกอย่างน้อย 1 จุดมุ่งเน้น)'}</span></p>
                <p className="gen-p" style={{ lineHeight: '1.06', fontSize: '16pt', fontWeight: 700 }}>{'หากเลือกจุดมุ่งเน้น 6 ขอให้ระบุข้อมูลเพิ่ม ดังนี้'}</p>
                <p className="gen-p" style={{ textIndent: '1.27cm', lineHeight: '1.06', fontSize: '16pt', fontWeight: 700 }}>{'1. ผลงานวิจัยหรือองค์ความรู้หลักที่ใช้ในการต่อยอด (ไม่เกิน 100 คำ) '}</p>
                <p className="gen-p" style={{ textIndent: '-0.53cm', paddingLeft: '1.8cm', lineHeight: '1.06', fontSize: '12pt', fontWeight: 700 }}><span style={{ fontSize: '16pt' }}>{'2. ชื่อโครงการ '}</span>{'(ระบุชื่อโครงการวิจัยเดิมที่ผลิตผลงานหรือองค์ความรู้ในข้อ 1 หากผลงานมาจากหลายโครงการให้ระบุโครงการหลักที่มีนัยสำคัญที่สุด)'}</p>
                <p className="gen-p" style={{ textIndent: '-0.48cm', paddingLeft: '1.8cm', lineHeight: '1.06', fontSize: '12pt', fontWeight: 700 }}><span style={{ fontSize: '16pt' }}>{'3. เจ้าของผลงานวิจัยหลัก '}</span>{'(ระบุชื่อ-สกุลของนักวิจัยหรือหน่วยงานเจ้าของผลงานเดิม กรณีเป็นทีมให้ระบุหัวหน้าโครงการ)'}</p>
                <p className="gen-p" style={{ textIndent: '1.27cm', lineHeight: '1.06', fontSize: '12pt', fontWeight: 700 }}><span style={{ fontSize: '16pt' }}>{'4. สังกัดเจ้าของผลงานวิจัย '}</span>{'(ระบุชื่อหน่วยงานต้นสังกัดของเจ้าของผลงานในข้อ 3 เช่น มหาวิทยาลัย กรม หรือบริษัท)'}</p>
                <p className="gen-p" style={{ textIndent: '1.27cm', lineHeight: '1.06', fontSize: '12pt', fontWeight: 700 }}><span style={{ fontSize: '16pt' }}>{'5. ปีที่เกิดผลงานวิจัย '}</span>{'(ระบุปี พ.ศ. ที่ผลงานเดิมเสร็จสมบูรณ์หรือได้รับการตีพิมพ์)'}</p>
                <p className="gen-p" style={{ paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'6. TRL/SRL ของงานวิจัยที่ใช้ในการต่อยอด '}</p>
                <p className="gen-p" style={{ paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'7.หน่วยบริหารและจัดการทุน หรือแหล่งทุนอื่นที่หน่วยงานคาดว่าจะนำงานวิจัยนี้ไปต่อยอดเมื่อสิ้นสุดโครงการ'}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="2" data-pi="43" className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'หมายเหตุ : * สามารถเลือกได้ไม่เกิน 2 จุดมุ่งเน้นต่อ 1 โครงการ '}</p>
        <p data-wp="2" data-pi="44" className="gen-p" style={{ paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'**โดยจุดมุ่งเน้นที่ 1-2 เป็นจุดมุ่งเน้นในประเด็น cross-cutting กับจุดมุ่งเน้นที่ 3-6 ขอให้เลือกจุดมุ่งเน้นที่ 1 หรือ 2 หรือ ไม่เลือกก็ได้'}{fill('g001', '0.53cm')}{'หากไม่สอดคล้องกับวัตถุประสงค์ของโครงการ ส่วนจุดมุ่งเน้นที่ 3-6 เป็นจุดมุ่งเน้นรายประเด็น ขอให้เลือกอย่างน้อย 1 จุดมุ่งเน้น'}</p>
        <p data-wp="2" data-pi="45" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '11pt' }} />
        <p data-wp="2" data-pi="46" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'*'}</span>{'6. โครงการวิจัยและนวัตกรรมนี้ ได้ยื่นขอรับการพิจารณาเป็นโครงการเพื่อขับเคลื่อนการบรรลุเป้าหมายตามยุทธศาสตร์ชาติ (โครงการสำคัญ) ของสำนักงานสภาพัฒนาการเศรษฐกิจและสังคมแห่งชาติ หรือ ยื่นขอรับทุนจากหน่วยงานอื่น หรือไม่ (Dropdown)       '}</p>
        <p data-wp="2" data-pi="47" className="gen-p" style={{ paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'o'}</span>{'ไม่ได้ยื่น'}</p>
        <p data-wp="2" data-pi="48" className="gen-p" style={{ paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'o'}</span>{'ได้ยื่น'}</p>
        <p data-wp="2" data-pi="49" className="gen-p" style={{ paddingLeft: '3.25cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'o'}</span>{'ขอรับการพิจารณาเป็นโครงการสำคัญ ปีงบประมาณ พ.ศ. 2571'}</p>
        <p data-wp="2" data-pi="50" className="gen-p" style={{ paddingLeft: '3.25cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'o'}</span>{'ขอรับทุนจากหน่วยงาน'}{fill('f006', '1.92cm')}{' ปีงบประมาณ พ.ศ. '}{fill('f007', '1.83cm')}</p>
        <p data-wp="2" data-pi="51" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '7pt' }} />
        <p data-wp="2" data-pi="52" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '8pt' }} />
        <p data-wp="2" data-pi="53" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'*'}</span>{'7. ลักษณะโครงการวิจัยและนวัตกรรม'}</p>
        <p data-wp="2" data-pi="54" className="gen-p" style={{ textIndent: '-0.5cm', paddingLeft: '2.5cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'o'}</span><span style={{ display: 'inline-block', width: '0.64cm' }} />{'เป็นโครงการ Multi-Year Promised Grant'}</p>
        <p data-wp="2" data-pi="55" className="gen-p" style={{ textIndent: '-0.5cm', paddingLeft: '2.5cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'o'}</span>{'ไม่เป็นโครงการ Multi-Year Promised Grant'}</p>
        <p data-wp="2" data-pi="56" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '7pt' }} />
        <p data-wp="2" data-pi="57" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '12pt', fontWeight: 700 }}>{'*หมายเหตุ : โครงการ Multi-Year คือ โครงการที่มีการผูกพันงบประมาณมากกว่า 1 ปีงบประมาณ เพื่อให้สามารถดำเนินการได้บรรลุเป้าหมายที่กำหนดไว้'}<span style={{ fontSize: '11pt' }}>{' '}</span>{'โดยมีการระบุผลผลิตสุดท้ายเมื่อสิ้นสุดโครงการ และระบุสิ่งที่จะส่งมอบเมื่อสิ้นสุดกิจกรรมของแต่ละปีงบประมาณ (Milestone) ที่จะนำไปสู่ผลผลิตสุดท้ายเมื่อสิ้นสุดโครงการที่ชัดเจน '}</p>
        <p data-wp="2" data-pi="58" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '7pt' }} />
        <p data-wp="2" data-pi="59" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'*'}</span>{'ลักษณะโครงการ'}</p>
        <p data-wp="2" data-pi="60" className="gen-p" style={{ textIndent: '-0.5cm', paddingLeft: '2.5cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'o'}</span>{'โครงการใหม่ ที่เริ่มดำเนินการในปีที่เสนอขอ '}<span style={{ color: '#ee0000' }}>{'(ปีงบประมาณ 2571)'}</span>{' ดำเนินงาน '}{fill('f008', '1.37cm')}{'ปี'}</p>
        <p data-wp="2" data-pi="61" className="gen-p" style={{ paddingLeft: '2.5cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'งบประมาณรวมทั้งโครงการ '}{fill('f009', '2.79cm')}{'บาท'}</p>
        <p data-wp="2" data-section-end="1" data-pi="62" className="gen-p" style={{ paddingLeft: '2.5cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ปีงบประมาณ '}<span style={{ color: '#ee0000' }}>{'(ให้ระบุได้เฉพาะ 2571)'}</span>{fill('f010', '2.10cm')}{' งบประมาณ '}{fill('f011', '2.65cm')}{'บาท '}</p>
        <p data-wp="3" data-pi="63" className="gen-p" style={{ paddingLeft: '2.5cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ปีงบประมาณ '}{fill('f012', '2.10cm')}{' งบประมาณ '}{fill('f013', '2.65cm')}{'บาท'}</p>
        <p data-wp="3" data-pi="64" className="gen-p" style={{ paddingLeft: '2.5cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ปีงบประมาณ '}{fill('f014', '2.10cm')}{' งบประมาณ '}{fill('f015', '2.65cm')}{'บาท'}</p>
        <p data-wp="3" data-pi="65" className="gen-p" style={{ textIndent: '-0.5cm', paddingLeft: '2.5cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'o'}</span>{'โครงการต่อเนื่อง จากปีงบประมาณที่ผ่านมา ดำเนินงาน '}{fill('f016', '1.37cm')}{'ปี'}</p>
        <p data-wp="3" data-pi="66" className="gen-p" style={{ textIndent: '1.27cm', paddingLeft: '1.23cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'งบประมาณรวมทั้งโครงการ '}{fill('f017', '2.79cm')}{'บาท '}</p>
        <p data-wp="3" data-pi="67" className="gen-p" style={{ textIndent: '1.27cm', paddingLeft: '1.23cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ใส่รหัสข้อเสนอโครงการต่อเนื่อง'}{fill('f018', '2.38cm')}{'(นักวิจัยสามารถปรับแก้ข้อมูลได้)'}</p>
        <p data-wp="3" data-pi="68" className="gen-p" style={{ paddingLeft: '2.5cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'เริ่มรับงบประมาณปี '}<span style={{ color: '#ee0000' }}>{'(ไม่ให้ระบุปี 2571)'}</span>{fill('f019', '1.27cm')}{' (กรอกปีงบประมาณที่เริ่มดำเนินงาน)'}</p>
        <p data-wp="3" data-pi="69" className="gen-p" style={{ paddingLeft: '2.5cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ปีงบประมาณ '}{fill('f020', '2.10cm')}{' งบประมาณ '}{fill('f021', '2.65cm')}{'บาท'}</p>
        <p data-wp="3" data-pi="70" className="gen-p" style={{ paddingLeft: '2.5cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ปีงบประมาณ '}{fill('f022', '2.10cm')}{' งบประมาณ '}{fill('f023', '2.65cm')}{'บาท'}</p>
        <p data-wp="3" data-pi="71" className="gen-p" style={{ paddingLeft: '2.5cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ปีงบประมาณ '}{fill('f024', '2.10cm')}{' งบประมาณ '}{fill('f025', '2.65cm')}{'บาท'}</p>
        <p data-wp="3" data-pi="72" className="gen-p" style={{ textIndent: '-0.5cm', paddingLeft: '2.5cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'o'}</span>{'โครงการต่อเนื่องที่มีข้อผูกพันสัญญา*  ดำเนินงาน '}{fill('f026', '1.37cm')}{'ปี'}</p>
        <p data-wp="3" data-pi="73" className="gen-p" style={{ paddingLeft: '2.5cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'งบประมาณรวมทั้งโครงการ '}{fill('f027', '2.79cm')}{'บาท'}</p>
        <p data-wp="3" data-pi="74" className="gen-p" style={{ textIndent: '1.27cm', paddingLeft: '1.23cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ใส่รหัสข้อเสนอโครงการต่อเนื่อง'}{fill('f028', '2.38cm')}{'(นักวิจัยสามารถปรับแก้ข้อมูลได้)'}</p>
        <p data-wp="3" data-pi="75" className="gen-p" style={{ paddingLeft: '2.5cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'เริ่มรับงบประมาณปี'}<span style={{ color: '#ee0000' }}>{' (ไม่ให้ระบุปี 2571)'}</span>{fill('f029', '1.27cm')}{' (กรอกปีงบประมาณที่เริ่มดำเนินงาน)'}</p>
        <p data-wp="3" data-pi="76" className="gen-p" style={{ textIndent: '1.27cm', paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ปีงบประมาณ '}{fill('f030', '2.10cm')}{' งบประมาณ '}{fill('f031', '2.65cm')}{'บาท'}</p>
        <p data-wp="3" data-pi="77" className="gen-p" style={{ paddingLeft: '2.5cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ปีงบประมาณ '}{fill('f032', '2.10cm')}{' งบประมาณ '}{fill('f033', '2.65cm')}{'บาท'}</p>
        <p data-wp="3" data-pi="78" className="gen-p" style={{ textIndent: '1.27cm', paddingLeft: '0.98cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'  ปีงบประมาณ '}{fill('f034', '2.10cm')}{' งบประมาณ '}{fill('f035', '2.65cm')}{'บาท'}</p>
        <p data-wp="3" data-pi="79" className="gen-p" style={{ textIndent: '-0.98cm', paddingLeft: '0.98cm', lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'หมายเหตุ : *โครงการใหม่ หมายถึง โครงการที่เริ่มดำเนินการในปีงบประมาณ 2571'}</p>
        <p data-wp="3" data-pi="80" className="gen-p" style={{ paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'**โครงการต่อเนื่อง หมายถึง โครงการที่เริ่มดำเนินการในปีงบประมาณก่อนหน้าและมีการดำเนินงานต่อเนื่องมาในปีงบประมาณ 2571'}</p>
        <p data-wp="3" data-pi="81" className="gen-p" style={{ paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'***โครงการต่อเนื่องที่มีข้อผูกพันสัญญา หมายถึง โครงการที่เริ่มดำเนินการในปีงบประมาณก่อนหน้า และมีการดำเนินงานต่อเนื่องมาในปีงบประมาณ 2571 โดยมีข้อผูกพันสัญญาที่ดำเนินการตามมติ ครม. หรือดำเนินงานร่วมกับหน่วยงานต่างประเทศ'}</p>
        <p data-wp="3" data-pi="82" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.44', fontSize: '8pt' }} />
        <p data-wp="3" data-pi="83" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.44', fontSize: '16pt', fontWeight: 700 }}>{'ผลการดำเนินงานที่ผ่านมา (กรณีที่เป็นโครงการต่อเนื่อง) '}</p>
        <table data-wp="3" className="gen-table plain" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '14.42%' }} />
            <col style={{ width: '23.88%' }} />
            <col style={{ width: '19.98%' }} />
            <col style={{ width: '19.7%' }} />
            <col style={{ width: '22.03%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'right', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ปีงบประมาณ'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ผลการดำเนินงานเทียบกับแผนที่ตั้งไว้ (%)'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'งบประมาณที่ได้รับจัดสรร (บาท)'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'งบประมาณที่ใช้จริง (บาท)'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'สัดส่วนงบประมาณที่ใช้จริง (%)'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c000', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c001', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c002', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c003', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c004', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c005', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c006', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c007', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c008', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c009', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="3" data-pi="99" className="gen-p" style={{ lineHeight: '1.44', fontSize: '16pt', fontWeight: 700 }}>{' สรุปผลการดำเนินงานที่ผ่านมา โดยอธิบายกิจกรรมที่ได้ดำเนินการแล้ว  และผลผลิตที่เกิดขึ้นอย่างเป็นรูปธรรม '}</p>
        <p data-wp="3" data-pi="100" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{area('f036', '1.5cm')}</p>
        <p data-wp="3" data-pi="101" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '8pt' }} />
        <p data-wp="3" data-pi="102" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'*'}</span>{'8. รายละเอียดของคณะผู้วิจัยและพัฒนานวัตกรรม ประกอบด้วย'}</p>
        <table data-wp="3" data-section-end="1" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '16.68%' }} />
            <col style={{ width: '21.2%' }} />
            <col style={{ width: '13.64%' }} />
            <col style={{ width: '15.15%' }} />
            <col style={{ width: '16.68%' }} />
            <col style={{ width: '16.66%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อ-สกุล'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'หน่วยงาน'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ตำแหน่งในโครงการ'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'สัดส่วนการดำเนิน'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'โครงการวิจัย'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'อีเมลและเบอร์โทรติดต่อ'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'เป็นนักวิจัยใหม่*/'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ไม่ใช่นักวิจัยใหม่'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', paddingLeft: '1.39cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c010', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', paddingLeft: '1.39cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c011', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', paddingLeft: '1.39cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c012', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', textIndent: '-1.27cm', paddingLeft: '1.39cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c013', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', textIndent: '-1.27cm', paddingLeft: '1.39cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c014', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', textIndent: '-1.27cm', paddingLeft: '1.39cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c015', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="4" data-pi="117" className="gen-p gen-blank" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="118" className="gen-p gen-blank" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="119" className="gen-p gen-blank" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="120" className="gen-p gen-blank" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="121" className="gen-p gen-blank" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="122" className="gen-p gen-blank" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="123" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700, textDecoration: 'underline' }}>{'ส่วนที่ 2 ข้อมูลโครงการ'}</p>
        <p data-wp="4" data-pi="124" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'*'}</span>{'1. บทสรุปข้อเสนอโครงการ (ไม่เกิน 2,000 คำ) '}</p>
        <p data-wp="4" data-pi="125" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.75cm', lineHeight: '1.33', fontSize: '12pt' }}>{'(สรุปภาพรวมโครงการ โดยระบุที่มาและปัญหาสำคัญ แนวทางหรือนวัตกรรมที่จะพัฒนา กลุ่มเป้าหมาย ผลผลิตและผลลัพธ์สำคัญ รวมถึงแนวทางการนำผลงานไปใช้ประโยชน์)'}</p>
        <p data-wp="4" data-pi="126" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'*'}</span>{'2. หลักการและเหตุผล/ โจทย์การวิจัยและพัฒนานวัตกรรม ('}<span style={{ fontSize: '14pt' }}>{'ไม่เกิน 3,000 คำ'}</span>{')'}</p>
        <p data-wp="4" data-pi="127" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.75cm', marginBottom: '2pt', lineHeight: '1.44', fontSize: '12pt' }}>{'(อธิบายสถานการณ์ ปัญหา และความจำเป็นของโครงการ โดยควรมีข้อมูลหรือหลักฐานสนับสนุน เช่น สถิติ ผลการศึกษา นโยบาย ความต้องการของผู้ใช้ หรือปัญหาที่เกิดขึ้นจริง ระบุข้อจำกัดของระบบหรือแนวทางเดิม และชี้ให้เห็นว่า หากไม่ดำเนินโครงการจะเกิดผลกระทบอย่างไร รวมถึงเหตุผลว่าทำไมแนวทางที่เสนอจึงเหมาะสม)'}</p>
        <p data-wp="4" data-pi="128" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'*'}</span>{'3. วัตถุประสงค์ (ระบุเป็นข้อ) '}</p>
        <p data-wp="4" data-pi="129" className="gen-p" style={{ paddingLeft: '0.75cm', lineHeight: '1.33', fontSize: '12pt' }}>{'(ระบุผลการวิจัยหรือผลสำเร็จที่โครงการต้องการให้เกิดขึ้นอย่างชัดเจน วัดผลได้ และสัมพันธ์กับปัญหาที่ระบุไว้ โดยมุ่งตอบว่าโครงการต้องพัฒนา ทดสอบ ประเมิน จัดทำ หรือขยายผลสิ่งใด หลีกเลี่ยงการเขียนเป็นประโยชน์ที่คาดว่าจะได้รับหรือข้อความกว้าง ๆ เช่น “เพื่อศึกษาเรื่อง'}{fill('f037', '0.24cm')}{'” โดยไม่ระบุผลการวิจัยที่ต้องการหรือการนำผลไปใช้ประกอบการตัดสินใจเรื่องใด)'}</p>
        <p data-wp="4" data-pi="130" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="131" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'*'}</span>{'4. คำสำคัญ (Keywords) (กำหนดไม่เกิน 5 คำ)'}</p>
        <p data-wp="4" data-pi="132" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.5cm' }} />{'(ภาษาไทย)'}{fill('f038', '13.43cm', 'left')}</p>
        <p data-wp="4" data-pi="133" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.5cm' }} />{'(ภาษาอังกฤษ)'}{fill('f039', '12.98cm', 'left')}</p>
        <p data-wp="4" data-pi="134" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '10pt' }} />
        <p data-wp="4" data-pi="135" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.44', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'*'}</span>{'5. สาขา OECD (เลือกจากฐานข้อมูลในระบบ ดังเอกสารสาขา OECD)'}</p>
        <p data-wp="4" data-pi="136" className="gen-p" style={{ textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'สาขา OECD หลัก  '}<span style={{ display: 'inline-block', width: '0.77cm' }} />{fill('f040', '1.92cm')}{'  '}</p>
        <p data-wp="4" data-pi="137" className="gen-p" style={{ paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'สาขา OECD ย่อย  '}<span style={{ display: 'inline-block', width: '0.81cm' }} />{fill('f041', '1.92cm')}{'  '}</p>
        <p data-wp="4" data-pi="138" className="gen-p" style={{ paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'สาขา OECD ที่เกี่ยวข้อง  '}{fill('f042', '1.92cm')}{'  '}</p>
        <p data-wp="4" data-pi="139" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="140" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'*'}</span>{'6. แนวคิด ทฤษฎี สมมติฐาน และกรอบการวิจัย/พัฒนา'}</p>
        <p data-wp="4" data-pi="141" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.75cm', marginBottom: '2pt', lineHeight: '1.44', fontSize: '12pt' }}>{'(อธิบายฐานความคิดที่ใช้กำหนดวิธีการของโครงการ ได้แก่ 1) แนวคิดหรือทฤษฎีที่เกี่ยวข้อง 2) งานวิจัยหรือองค์ความรู้เดิม 3) สมมติฐานหรือข้อคาดการณ์ของโครงการ 4) ความสัมพันธ์ระหว่างปัจจัยนำเข้า กิจกรรม ผลผลิต ผลลัพธ์ และผลกระทบ หรือมีแผนภาพกรอบแนวคิด และอธิบายให้เห็นว่า ทฤษฎีหรือแนวคิดใดสนับสนุนวัตถุประสงค์แต่ละข้อ)'}</p>
        <p data-wp="4" data-pi="142" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="4" data-pi="143" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'7. ระดับความพร้อมที่มีอยู่ในปัจจุบัน (ถ้ามี) '}</p>
        <p data-wp="4" data-pi="144" className="gen-p" style={{ paddingLeft: '1cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'7.1 ระดับความพร้อมทางเทคโนโลยี (Technology Readiness Level: TRL)'}</p>
        <p data-wp="4" data-pi="145" className="gen-p" style={{ textIndent: '0.25cm', paddingLeft: '0.5cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'          1)  TRL ณ ปัจจุบัน ระดับ '}{fill('f043', '1.74cm')}</p>
        <p data-wp="4" data-pi="146" className="gen-p" style={{ textIndent: '0.25cm', paddingLeft: '0.5cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'               รายละเอียด '}{fill('f044', '10.88cm', 'left')}</p>
        <p data-wp="4" data-section-end="1" data-pi="147" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.75cm' }} />{'  2)  TRL เมื่องานวิจัยเสร็จสิ้นระดับ '}{fill('f045', '1.74cm')}</p>
        <p data-wp="5" data-pi="148" className="gen-p" style={{ textIndent: '0.25cm', paddingLeft: '0.5cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'               รายละเอียด '}{fill('f046', '10.88cm', 'left')}</p>
        <p data-wp="5" data-pi="149" className="gen-p" style={{ textIndent: '1cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'7.2 ระดับความพร้อมทางสังคม (Societal Readiness Level: SRL)'}</p>
        <p data-wp="5" data-pi="150" className="gen-p" style={{ textIndent: '0.25cm', paddingLeft: '0.5cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'          1)  SRL ณ ปัจจุบัน ระดับ '}{fill('f047', '1.74cm')}</p>
        <p data-wp="5" data-pi="151" className="gen-p" style={{ textIndent: '0.25cm', paddingLeft: '0.5cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'               รายละเอียด '}{fill('f048', '10.88cm', 'left')}</p>
        <p data-wp="5" data-pi="152" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.75cm' }} />{'  2)  SRL เมื่องานวิจัยเสร็จสิ้นระดับ '}{fill('f049', '1.74cm')}</p>
        <p data-wp="5" data-pi="153" className="gen-p" style={{ textIndent: '0.25cm', paddingLeft: '0.5cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'               รายละเอียด '}{fill('f050', '10.88cm', 'left')}</p>
        <p data-wp="5" data-pi="154" className="gen-p gen-blank" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="5" data-pi="155" className="gen-p gen-blank" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="5" data-pi="156" className="gen-p gen-blank" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="5" data-pi="157" className="gen-p" style={{ textAlign: 'justify', textIndent: '-0.75cm', paddingLeft: '0.75cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'*'}</span>{'8. เป้าหมายรายปีที่สอดคล้องกับวัตถุประสงค์ และผลผลิตสุดท้ายของโครงการ โดยควรเป็นเป้าหมายที่ชัดเจนและวัดได้ ที่แสดงให้เห็นถึงความคืบหน้าและจุดสำเร็จในการดำเนินงานแต่ละขั้น ที่จะนำไปสู่ผลผลิตสุดท้ายที่คาดไว้เมื่อสิ้นสุดการดำเนินงานของโครงการ'}</p>
        <p data-wp="5" data-pi="158" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.75cm', lineHeight: '1.33', fontSize: '12pt' }}>{'(กรอกในกรณีที่เป็นโครงการ Multi-year Promised Grant หรือดำเนินการหลายปี เพื่อให้ผู้ประเมินโครงการของหน่วยงานใช้ประเมินว่าควรเป็น MY ปีถัดไปไหม)'}</p>
        <table data-wp="5" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '21.05%' }} />
            <col style={{ width: '78.95%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ปีงบประมาณ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'เป้าหมายรายปี '}</p>
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }} />
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c016', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c017', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c018', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c019', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="5" data-pi="166" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="5" data-pi="167" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="5" data-pi="168" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="5" data-pi="169" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="5" data-section-end="1" data-pi="170" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="6" data-pi="171" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700, textDecoration: 'underline' }}>{'ส่วนที่ 3 แผนการทำงาน'}</p>
        <p data-wp="6" data-pi="172" className="gen-p" style={{ paddingLeft: '1cm', marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'*'}</span>{'1. ระเบียบวิธีวิจัย (Research Methodology) และวิธีการดำเนินการวิจัย'}{' '}{'(Research Methods) '}</p>
        <p data-wp="6" data-pi="173" className="gen-p" style={{ paddingLeft: '1cm', marginTop: '6pt', lineHeight: '1.33', fontSize: '12pt' }}>{'     (ระเบียบวิธีวิจัย (Research Methodology) หมายถึง กรอบแนวคิดที่อธิบายว่าเหตุใดจึงเลือกแนวทางการศึกษาแบบนั้น ครอบคลุมปรัชญาการวิจัย รูปแบบการวิจัย และตรรกะในการออกแบบการศึกษาให้สอดคล้องกับคำถามวิจัย  '}</p>
        <p data-wp="6" data-pi="174" className="gen-p" style={{ paddingLeft: '1cm', marginTop: '6pt', lineHeight: '1.33', fontSize: '12pt' }}>{'     และธรรมชาติของปรากฏการณ์ที่ศึกษา ส่วนวิธีการดำเนินการวิจัย (Research Methods) หมายถึง ขั้นตอนและเทคนิคที่ใช้ปฏิบัติจริงในการเก็บรวบรวมและวิเคราะห์ข้อมูล เพื่อตอบคำถามวิจัยตามกรอบที่ระเบียบวิธีกำหนดไว้)'}</p>
        <p data-wp="6" data-pi="175" className="gen-p gen-blank" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="6" data-pi="176" className="gen-p" style={{ paddingLeft: '1cm', marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'*'}</span>{'2. แผนการดำเนินงานตลอดโครงการ (แสดงแผนการดำเนินงานรายกิจกรรมและระยะเวลาที่ใช้ ในแต่ละปีงบประมาณ) '}</p>
        <table data-wp="6" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '11.54%' }} />
            <col style={{ width: '35.06%' }} />
            <col style={{ width: '3.44%' }} />
            <col style={{ width: '3.45%' }} />
            <col style={{ width: '3.45%' }} />
            <col style={{ width: '3.45%' }} />
            <col style={{ width: '3.45%' }} />
            <col style={{ width: '3.45%' }} />
            <col style={{ width: '3.45%' }} />
            <col style={{ width: '3.45%' }} />
            <col style={{ width: '3.45%' }} />
            <col style={{ width: '3.45%' }} />
            <col style={{ width: '3.45%' }} />
            <col style={{ width: '3.45%' }} />
            <col style={{ width: '12.04%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ปีงบประมาณ'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'กิจกรรม'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'1'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'2'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'3'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'4'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'5'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'6'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'7'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'8'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'9'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'10'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'11'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'12'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ร้อยละของกิจกรรมในปีงบประมาณ'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{'ปีที่ 1'}</p>
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }} />
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'กิจกรรมที่ 1 : '}{fill('f051', '2.24cm')}</p>
              </td>
              <td>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{'P'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c020', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c021', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c022', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c023', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c024', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c025', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c026', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c027', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c028', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c029', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c030', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c031', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c032', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c033', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c034', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c035', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c036', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c037', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c038', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c039', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c040', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c041', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c042', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c043', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c044', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c045', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c046', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{'ปีที่ 2'}</p>
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }} />
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c047', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c048', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c049', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c050', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c051', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c052', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c053', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c054', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c055', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c056', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c057', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c058', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c059', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c060', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c061', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c062', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c063', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c064', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c065', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c066', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c067', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c068', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c069', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c070', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c071', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c072', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c073', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c074', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c075', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{'ปีที่ 3'}</p>
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }} />
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c076', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c077', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c078', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c079', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c080', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c081', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c082', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c083', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c084', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c085', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c086', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c087', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c088', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c089', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="6" data-pi="270" className="gen-p" style={{ paddingLeft: '1cm', marginTop: '6pt', lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'หมายเหตุ :'}</span>{' ขั้นตอนการจัดทำข้อเสนอโครงการ กิจกรรมให้ระบุเดือนที่คาดว่าจะดำเนินการ กรณีที่โครงการได้รับการอนุมัติ และเข้าสู่ขั้นตอนการนำเข้าโครงการสู่ Ongoing ระบบจะให้ระบุชื่อเดือนที่เริ่มดำเนินงานโครงการ แล้วระบบจะดำเนินการอัพเดทเดือนที่ทั้งหมด ให้อยู่ในรูปแบบ ชื่อเดือน เช่น เริ่มดำเนินโครงการเดือน ตุลาคม 2567 จากตัวอย่าง กิจกรรมที่ 1 จะถูกระบุเป็นเดือนตุลาคม'}</p>
        <p data-wp="6" data-section-end="1" data-pi="271" className="gen-p gen-blank" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="7" data-pi="272" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'*'}</span>{'3. กลุ่มเป้าหมายที่นำผลงาน ววน. ไปใช้ และจำนวนของกลุ่มเป้าหมาย '}</p>
        <p data-wp="7" data-pi="273" className="gen-p" style={{ paddingLeft: '0.75cm', lineHeight: '1.33', fontSize: '12pt' }}>{'(Users; ผู้นำผลงาน ววน. จากนักวิจัย หน่วยวิจัยหรือ PMU ไปขับเคลื่อนให้เกิดประโยชน์ โดยอาจจะไม่ใช่ผู้ที่ได้รับประโยชน์จากผลงานนั้นๆ เช่น หน่วยงานภาครัฐที่มีหน้าที่นำความรู้ไปขับเคลื่อนให้เกิดประโยชน์ต่อชุมชน ท้องถิ่น หรือภาคเอกชนที่รับผลงาน ววน. ไปดำเนินการ) '}</p>
        <table data-wp="7" className="gen-table plain" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '32.35%' }} />
            <col style={{ width: '17.2%' }} />
            <col style={{ width: '25.45%' }} />
            <col style={{ width: '25%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th style={{ backgroundColor: '#E7E6E6', borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'กลุ่มผู้ใช้ประโยชน์'}</p>
              </th>
              <th style={{ backgroundColor: '#E7E6E6', borderTop: '0.5pt solid #000', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'ระบุชื่อกลุ่มผู้ใช้ประโยชน์'}</p>
              </th>
              <th style={{ backgroundColor: '#E7E6E6', borderTop: '0.5pt solid #000', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'จำนวน'}</p>
              </th>
              <th style={{ backgroundColor: '#E7E6E6', borderTop: '0.5pt solid #000', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'หน่วยนับ'}</p>
              </th>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'1. ภาครัฐ (หน่วยงาน)'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c090', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c091', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c092', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'2. ภาคเอกชน '}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'(เช่น บริษัทขนาดใหญ่ / บริษัทขนาดกลางและขนาดเล็ก/ห้างหุ้นส่วน/กลุ่มกิจการเพื่อสังคม)'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c093', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c094', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c095', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'3. วิสาหกิจชุมชน /สหกรณ์ '}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c096', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c097', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c098', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'4. ผู้ประกอบการระดับบุคคล/ครัวเรือน'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c099', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c100', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c101', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'5. ชุมชน'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c102', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c103', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c104', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'6. ประชาชนทั่วไป'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c105', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c106', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c107', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'7. อื่นๆ โปรดระบุ'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c108', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c109', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c110', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="7" data-pi="307" className="gen-p gen-blank" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '11pt' }} />
        <p data-wp="7" data-pi="308" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'*'}</span>{'4. กลุ่มเป้าหมาย และจำนวนผู้ได้รับประโยชน์ (Beneficiaries) '}</p>
        <p data-wp="7" data-pi="309" className="gen-p" style={{ paddingLeft: '0.75cm', lineHeight: '1.33', fontSize: '12pt' }}>{'(Beneficiaries; ผู้ได้รับประโยชน์สุดท้ายจากผลงาน ววน. ที่เกิดขึ้น โดยอาจจะไม่ใช่ผู้นำผลงานวิจัยไปใช้ประโยชน์โดยตรง แต่เป็นผู้ที่ได้รับประโยชน์จากผลงานดังกล่าว)'}</p>
        <table data-wp="7" data-section-end="1" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '38.77%' }} />
            <col style={{ width: '32.85%' }} />
            <col style={{ width: '17.93%' }} />
            <col style={{ width: '10.45%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'      กลุ่มผู้ได้รับประโยชน์ '}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ลักษณะประโยชน์ที่ได้รับ '}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'จำนวน '}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'หน่วยนับ '}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'1. ประเทศ / ภาครัฐ (หน่วยงาน) '}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เช่น ประหยัดงบประมาณ ลดการนำเข้า เพิ่มการส่งออก '}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c111', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{' บาท '}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'2. ภาคเอกชน  '}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'(เช่น บริษัทขนาดใหญ่ / บริษัทขนาดกลางและขนาดเล็ก/ห้างหุ้นส่วน/กลุ่มกิจการเพื่อสังคม) '}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เช่น  เพิ่มรายได้  ลดต้นทุน  ประหยัดค่าใช้จ่าย  เพิ่มศักยภาพหรือผลิตภาพ'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c112', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{' ราย '}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'3. วิสาหกิจชุมชน /สหกรณ์  '}</p>
              </td>
              <td rowSpan={2}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เช่น เพิ่มรายได้  เพิ่มทุนทางสังคม เพิ่มทุนทางเศรษฐกิจให้ชุมชน  เพิ่มศักยภาพหรือผลิตภาพ'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c113', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ราย '}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'4. ผู้ประกอบการระดับบุคคล/ครัวเรือน/กลุ่มอาชีพในชุมชน/กลุ่มเกษตรกร'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c114', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'คน  หรือ ครัวเรือน '}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'5. ชุมชน '}</p>
              </td>
              <td rowSpan={2}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เช่น รายได้ชุมชน บุคคลหรือครัวเรือนเพิ่มขึ้น ลดค่าใช้จ่ายด้านสุขภาพ  ลดอัตราการเสียชีวิต  อายุขัยเพิ่มขึ้น คุณภาพชีวิตดีขึ้น  ลดการสูญเสียทรัพยากรของชุมชน คุณภาพสิ่งแวดล้อมดีขึ้น '}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '11pt' }}>{fill('c115', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ชุมชน'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'6. ประชาชนในพื้นที่ หรือประชาชนทั่วไป'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c116', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{' คน  หรือ ครัวเรือน '}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'7. อื่นๆ โปรดระบุ เช่น ผู้ด้อยโอกาส เป็นต้น'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c117', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c118', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c119', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="8" data-pi="343" className="gen-p gen-blank" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="8" data-pi="344" className="gen-p gen-blank" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="8" data-pi="345" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}><span style={{ fontSize: '16pt', color: '#ee0000' }}>{'*'}</span><span style={{ fontSize: '16pt' }}>{'5. พื้นที่ทำวิจัยและพัฒนานวัตกรรม : '}</span>{'โปรดระบุสถานที่ทำวิจัยและพัฒนานวัตกรรมจำแนกตามโครงการวิจัยโดยใช้ฐานข้อมูลจากระบบ และเพิ่มเติมชื่อเฉพาะ เช่น ชุมชน หมู่บ้าน'}</p>
        <p data-wp="8" data-pi="346" className="gen-p gen-blank" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '1pt' }} />
        <p data-wp="8" data-pi="347" className="gen-p gen-blank" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '1pt' }} />
        <table data-wp="8" className="gen-table plain" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '19.07%' }} />
            <col style={{ width: '33.23%' }} />
            <col style={{ width: '47.7%' }} />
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
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'ในประเทศ'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'  กรุงเทพมหานคร'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'  ในประเทศ'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'  กระบี่'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'  ต่างประเทศ'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="8" data-pi="363" className="gen-p gen-blank" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '1pt' }} />
        <p data-wp="8" data-pi="364" className="gen-p gen-blank" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '1pt' }} />
        <p data-wp="8" data-pi="365" className="gen-p gen-blank" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '1pt' }} />
        <p data-wp="8" data-pi="366" className="gen-p" style={{ paddingLeft: '0.25cm', marginTop: '6pt', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'*'}</span>{'6. พื้นที่ที่ได้รับประโยชน์จากการวิจัยและพัฒนานวัตกรรม'}</p>
        <table data-wp="8" className="gen-table plain" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '20.62%' }} />
            <col style={{ width: '31.67%' }} />
            <col style={{ width: '47.71%' }} />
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
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'ในประเทศ'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'  กรุงเทพมหานคร'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'  ในประเทศ'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'  กระบี่'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'  ต่างประเทศ'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="8" data-section-end="1" data-pi="382" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="9" data-pi="383" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'*'}</span>{'4. แผนการใช้จ่ายงบประมาณของโครงการ '}</p>
        <p data-wp="9" data-pi="384" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'4.1'}</span>{'แสดงรายละเอียดประมาณการงบประมาณตลอดโครงการ โดยแบ่งเป็นหมวดต่าง ๆ ดังนี้ '}</p>
        <table data-wp="9" data-section-end="1" className="gen-table plain" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '14.63%' }} />
            <col style={{ width: '11.73%' }} />
            <col style={{ width: '11.73%' }} />
            <col style={{ width: '6.94%' }} />
            <col style={{ width: '6.95%' }} />
            <col style={{ width: '8.34%' }} />
            <col style={{ width: '6.94%' }} />
            <col style={{ width: '8.34%' }} />
            <col style={{ width: '12.51%' }} />
            <col style={{ width: '11.88%' }} />
          </colgroup>
          <tbody>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'หมวดงบประมาณ-จำแนกตามประเภทค่าใช้จ่าย'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'หมวดย่อยงบประมาณ *'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'รายละเอียดงบประมาณ'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'จำนวน'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'หน่วยนับ '}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'คน/รายการ'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'ครั้ง/เดือน'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'ราคาต่อหน่วย'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'งบประมาณ (บาท)'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'งบประมาณรวมในรายการค่าใช้จ่าย (บาท)'}</p>
              </td>
            </tr>
            <tr>
              <th colSpan={10} style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'ปีงบประมาณ พ.ศ. '}{fill('f052', '1.27cm')}</p>
              </th>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'ค่าดำเนินงาน'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c120', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c121', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c122', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c123', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c124', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c125', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c126', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c127', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'(ยอดเงินรวมค่าดำเนินงาน)'}</p>
              </th>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'2.1 ค่าจ้าง'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c128', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c129', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c130', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c131', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c132', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c133', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c134', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c135', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'(ยอดเงินรวมค่าจ้าง)'}</p>
              </th>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{fill('c136', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c137', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'1'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c138', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c139', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c140', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c141', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c142', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c143', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c144', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c145', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c146', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'2'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c147', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c148', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c149', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c150', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c151', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c152', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c153', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c154', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c155', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'3'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c156', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c157', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c158', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c159', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c160', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c161', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c162', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'2.2 ค่าวัสดุ'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c163', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c164', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c165', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c166', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c167', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c168', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c169', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c170', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'(ยอดเงินรวมค่าวัสดุ)'}</p>
              </th>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c171', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c172', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'1'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c173', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c174', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c175', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c176', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c177', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c178', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c179', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c180', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c181', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'2'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c182', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c183', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c184', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c185', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c186', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c187', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c188', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c189', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c190', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'3'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c191', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c192', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c193', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c194', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c195', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c196', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c197', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'2.3 ค่าใช้สอย'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c198', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c199', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c200', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c201', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c202', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c203', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c204', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c205', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'(ยอดเงินรวมค่าใช้สอย)'}</p>
              </th>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c206', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c207', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'1'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c208', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c209', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c210', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c211', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c212', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c213', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c214', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c215', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c216', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'2'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c217', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c218', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c219', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c220', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c221', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c222', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c223', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c224', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c225', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'3'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c226', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c227', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c228', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c229', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c230', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c231', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c232', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'2.4 ค่าสาธารณูปโภค'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c233', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c234', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c235', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c236', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c237', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c238', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c239', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c240', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'(ยอดเงินรวมค่าสาธารณูปโภค)'}</p>
              </th>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c241', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c242', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'1'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c243', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c244', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c245', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c246', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c247', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c248', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c249', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c250', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c251', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'2'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c252', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c253', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c254', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c255', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c256', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c257', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c258', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c259', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c260', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'3'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c261', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c262', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c263', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c264', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c265', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c266', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c267', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'2.5 ค่าเดินทางต่างประเทศ'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c268', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c269', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c270', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c271', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c272', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c273', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c274', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c275', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'(ยอดเงินรวมค่าเดินทางต่างประเทศ)'}</p>
              </th>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c276', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c277', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'1'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c278', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c279', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c280', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c281', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c282', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c283', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c284', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c285', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c286', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'2'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c287', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c288', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c289', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c290', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c291', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c292', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c293', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c294', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c295', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'3'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c296', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c297', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c298', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c299', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c300', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c301', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c302', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'2.6 ค่าซ่อมแซมครุภัณฑ์'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c303', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c304', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c305', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c306', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c307', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c308', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c309', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c310', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'(ยอดเงินรวมค่าซ่อมแซมครุภัณฑ์)'}</p>
              </th>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{fill('c311', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c312', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'1'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c313', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c314', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c315', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c316', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c317', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c318', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c319', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{fill('c320', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c321', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'2'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c322', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c323', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c324', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c325', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c326', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c327', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c328', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c329', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c330', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'3'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c331', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c332', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c333', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c334', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c335', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c336', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c337', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'2. ค่าครุภัณฑ์'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c338', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c339', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c340', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c341', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c342', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c343', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c344', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c345', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'(ยอดเงินรวมค่าครุภัณฑ์)'}</p>
              </th>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c346', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c347', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'1'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c348', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c349', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c350', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c351', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c352', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c353', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c354', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c355', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c356', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'2'}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c357', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c358', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c359', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c360', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c361', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c362', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{fill('c363', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt', fontWeight: 700 }}>{'รวม'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: '0.5pt solid #000', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c364', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c365', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c366', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c367', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c368', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c369', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c370', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{fill('c371', '100%', 'left')}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9', borderTop: 'none', borderLeft: 'none', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}>{'ยอดเงินรวม'}</p>
              </th>
            </tr>
          </tbody>
        </table>
        <p data-wp="10" data-pi="695" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="10" data-pi="696" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="10" data-pi="697" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="10" data-pi="698" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '14pt' }}>{'*ขอให้ปิดไม่ให้เลือกหมวดค่าตอบแทนในข้อเสนอโครงการ FF'}</p>
        <p data-wp="10" data-pi="699" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '14pt' }}>{'หมายเหตุ: '}</p>
        <p data-wp="10" data-pi="700" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '14pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'1.'}</span>{'ขอให้กรอกงบประมาณแบบแตกตัวคูณละเอียด เฉพาะปีที่เสนอคำของบประมาณ'}</p>
        <p data-wp="10" data-pi="701" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '14pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'2.'}</span>{'ขอให้ระบุงบประมาณรวมของโครงการ เป็นจำนวนเต็มหลักร้อยบาทขึ้นไป'}</p>
        <p data-wp="10" data-pi="702" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '14pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'3.'}</span>{'เกณฑ์การตั้งค่าใช้จ่าย โดยสรุปดังนี้'}</p>
        <p data-wp="10" data-pi="703" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '14pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'1.'}</span>{'งบประมาณสำหรับค่าจ้างที่ปรึกษา ค่าจ้างนักวิจัยร่วมโครงการและค่าจ้างผู้ช่วยนักวิจัย สนับสนุนเฉพาะบุคคลภายนอกหน่วยรับงบประมาณ โดยรวมกันแล้วต้องไม่เกินร้อยละ 30 ของงบประมาณวิจัยและนวัตกรรมของหน่วยรับงบประมาณ'}</p>
        <p data-wp="10" data-pi="704" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '14pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'2.'}</span>{'งบประมาณค่าครุภัณฑ์ ต้องไม่เกินร้อยละ 20 ของงบประมาณวิจัยและนวัตกรรมของหน่วยรับงบประมาณ'}</p>
        <p data-wp="10" data-pi="705" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '14pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'3.'}</span>{'งบประมาณค่าซ่อมแซมครุภัณฑ์ ค่าปรับปรุงครุภัณฑ์และสอบเทียบเครื่องมือได้ ต้องไม่เกินร้อยละ 10 ของงบประมาณวิจัยและนวัตกรรมของหน่วยรับงบประมาณ'}</p>
        <p data-wp="10" data-pi="706" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '14pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'4.'}</span>{'งบประมาณค่าซ่อมแซมครุภัณฑ์ ค่าปรับปรุงครุภัณฑ์และสอบเทียบเครื่องมือ เมื่อรวมงบประมาณกับงบประมาณค่าครุภัณฑ์แล้ว ต้องไม่เกินร้อยละ 20 ของงบประมาณวิจัยและนวัตกรรมของหน่วยรับงบประมาณ'}</p>
        <p data-wp="10" data-pi="707" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '14pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'5.'}</span>{'งบประมาณค่าสาธารณูปโภค จะเสนอได้เฉพาะในกรณีที่ไม่ได้รับการสนับสนุนจากสำนักงบประมาณ โดยต้องไม่เกินร้อยละ 1 ของงบประมาณวิจัยและนวัตกรรมของหน่วยรับงบประมาณ'}</p>
        <p data-wp="10" data-pi="708" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '14pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'6.'}</span>{'กรณีครุภัณฑ์หรือโครงสร้างพื้นฐานที่มีมูลค่าสูงเกินกว่ายี่สิบล้านบาท หน่วยรับงบประมาณต้องวิเคราะห์ผลตอบแทนความคุ้มค่าและความสอดคล้องกับแผนด้าน ววน. รวมถึงสํารวจและวิเคราะห์ความซ้ำซ้อนกับครุภัณฑ์หรือโครงสร้างพื้นฐานของหน่วยงานอื่น และเสนอแผนการจัดสรรการใช้ครุภัณฑ์หรือโครงสร้างพื้นฐานร่วมกันระหว่างหน่วยรับงบประมาณและหน่วยงานอื่นมาพร้อมกับคําของบประมาณเพื่อเสนอต่อ กสว.พิจารณา'}</p>
        <p data-wp="10" data-pi="709" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '14pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'7.'}</span>{'ไม่สนับสนุนงบประมาณค่าบำรุงสถาบัน (overhead)'}</p>
        <p data-wp="10" data-pi="710" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '14pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'8.'}</span>{'งบประมาณสำหรับค่าใช้จ่ายในการเดินทางไปต่างประเทศ เพื่อการดำเนินการตามแผนงานและโครงการด้านการวิจัยและนวัตกรรมตามความจำเป็น เสนอได้ดังนี้'}</p>
        <p data-wp="10" data-pi="711" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.91cm', lineHeight: '1.33', fontSize: '14pt' }}>{'8.1 สำหรับหน่วยรับงบประมาณที่ได้รับงบประมาณน้อยกว่า 25 ล้านบาท อาจเสนอขอรับงบประมาณสำหรับค่าใช้จ่ายต่างประเทศ ไม่เกินร้อยละ 5 ของงบประมาณวิจัยและนวัตกรรมของหน่วยรับงบประมาณ'}</p>
        <p data-wp="10" data-pi="712" className="gen-p" style={{ textAlign: 'justify', textIndent: '0.03cm', paddingLeft: '1.88cm', lineHeight: '1.33', fontSize: '14pt' }}>{'8.2 หน่วยรับงบประมาณที่ได้รับงบประมาณตั้งแต่ 25-150 ล้านบาท อาจเสนอขอรับงบประมาณสำหรับค่าใช้จ่ายต่างประเทศ ไม่เกินร้อยละ 4 ของงบประมาณวิจัยและนวัตกรรมของหน่วยรับงบประมาณ'}</p>
        <p data-wp="10" data-pi="713" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.91cm', lineHeight: '1.33', fontSize: '14pt' }}>{'8.3 สำหรับหน่วยรับงบประมาณที่ได้รับงบประมาณมากกว่า 150 ล้านบาทขึ้นไป อาจเสนอขอรับงบประมาณสำหรับค่าใช้จ่ายต่างประเทศ ไม่เกินร้อยละ 3 ของงบประมาณวิจัยและนวัตกรรมของหน่วยรับงบประมาณ และไม่เกิน 20 ล้านบาท'}</p>
        <p data-wp="10" data-section-end="1" data-pi="714" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="11" data-pi="715" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'4.2'}</span>{'รายละเอียดการจัดซื้อครุภัณฑ์ : กรณีมีความต้องการซื้อครุภัณฑ์ให้ใส่รายละเอียด ดังนี้'}</p>
        <table data-wp="11" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '16.66%' }} />
            <col style={{ width: '16.66%' }} />
            <col style={{ width: '16.66%' }} />
            <col style={{ width: '16.66%' }} />
            <col style={{ width: '16.67%' }} />
            <col style={{ width: '16.67%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th rowSpan={2} style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ชื่อครุภัณฑ์'}</p>
              </th>
              <th colSpan={3} style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ครุภัณฑ์ที่ขอสนับสนุน'}</p>
              </th>
              <th rowSpan={2} style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'เหตุผลและความจำเป็นต่อโครงการ'}</p>
              </th>
              <th rowSpan={2} style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'การใช้ประโยชน์ของครุภัณฑ์นี้เมื่อโครงการสิ้นสุด'}</p>
              </th>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }} />
                <p className="gen-p" style={{ textAlign: 'center', marginBottom: '10pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รายละเอียดครุภัณฑ์'}</p>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ครุภัณฑ์ที่มีอยู่เดิม และเครื่องมือที่เกี่ยวข้องกับงานวิจัย (ถ้ามี)'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'สถานภาพการใช้งาน ณ ปัจจุบัน'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c372', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c373', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c374', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c375', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c376', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c377', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c378', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c379', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c380', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c381', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c382', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c383', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="11" data-pi="742" className="gen-p" style={{ textAlign: 'justify', textIndent: '0.73cm', marginBottom: '10pt', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'•'}</span>{'แนบใบเสนอราคาจาก 3 บริษัทประกอบให้ครบถ้วน'}</p>
        <p data-wp="11" data-pi="743" className="gen-p gen-blank" style={{ textAlign: 'justify', marginBottom: '10pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="11" data-pi="744" className="gen-p gen-blank" style={{ textAlign: 'justify', marginBottom: '10pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="11" data-pi="745" className="gen-p" style={{ textAlign: 'justify', textIndent: '-0.77cm', paddingLeft: '0.75cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'5.'}</span>{'มาตรฐานการวิจัย (ถ้ามี)'}</p>
        <p data-wp="11" data-pi="746" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.75cm', lineHeight: '1.44', fontSize: '16pt' }}>{'£ มีการใช้สัตว์ทดลอง'}</p>
        <p data-wp="11" data-pi="747" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.75cm', lineHeight: '1.44', fontSize: '16pt' }}>{'£ มีการวิจัยในมนุษย์'}</p>
        <p data-wp="11" data-pi="748" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.75cm', lineHeight: '1.44', fontSize: '16pt' }}>{'£ มีการวิจัยที่เกี่ยวข้องกับงานด้านเทคโนโลยีชีวภาพสมัยใหม่'}</p>
        <p data-wp="11" data-pi="749" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.75cm', lineHeight: '1.44', fontSize: '16pt' }}>{'£ มีการใช้ห้องปฏิบัติการที่เกี่ยวกับสารเคมี'}</p>
        <p data-wp="11" data-pi="750" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '8pt' }} />
        <p data-wp="11" data-pi="751" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.75cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'6.'}</span>{'หน่วยงานร่วมดำเนินการ/ภาคเอกชนหรือชุมชนที่ร่วมลงทุนหรือดำเนินการ (ถ้ามี)'}</p>
        <table data-wp="11" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '8.41%' }} />
            <col style={{ width: '15.06%' }} />
            <col style={{ width: '15.22%' }} />
            <col style={{ width: '15.84%' }} />
            <col style={{ width: '16.68%' }} />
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
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c384', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c385', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c386', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c387', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c388', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c389', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{'2'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c390', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c391', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c392', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c393', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c394', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c395', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="11" data-pi="774" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'หมายเหตุ '}</span>{'*กรณีที่เลือกจุดมุ่งเน้นที่ 1 ขอให้กรอกงบประมาณสมทบ (matching fund) ที่ต้นสังกัดสนับสนุนให้นักวิจัยในรูปแบบ in-cash ด้วย  '}</p>
        <p data-wp="11" data-pi="775" className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'** กรณีที่เลือกจุดมุ่งเน้นที่ 2 ขอให้เพิ่มเติมในหัวข้อ หน่วยงานร่วมดำเนินการ/ภาคเอกชนหรือชุมชนที่ร่วมลงทุนหรือดำเนินการ'}</p>
        <p data-wp="11" data-pi="776" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.44', fontSize: '5pt' }} />
        <p data-wp="11" data-pi="777" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '8pt' }} />
        <p data-wp="11" data-pi="778" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'7. แนวทางการขับเคลื่อนผลงานวิจัยและนวัตกรรมไปสู่ผลลัพธ์และผลกระทบ (ถ้ามี)'}</p>
        <p data-wp="11" data-section-end="1" data-pi="779" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.64cm', paddingRight: '0.01cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt' }}>{'7.1 การเชื่อมโยงกับนักวิจัยที่เป็นผู้เชี่ยวชาญในสาขาวิชาที่ทำการวิจัยทั้งในและต่างประเทศ (Connections with other experts within and outside Thailand) และแผนที่จะติดต่อหรือสร้างความสัมพันธ์กับผู้เชี่ยวชาญ รวมทั้งการสร้างทีมงานวิจัยในอนาคตด้วย'}</p>
        <p data-wp="12" data-pi="780" className="gen-p" style={{ paddingLeft: '1.27cm', paddingRight: '0.01cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt' }}>{fill('f062', '15.03cm', 'left')}</p>
        <p data-wp="12" data-pi="781" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.64cm', paddingRight: '0.01cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt' }}>{'7.2 การเชื่อมโยงหรือความร่วมมือกับผู้มีส่วนได้ส่วนเสีย และผู้ใช้ประโยชน์จากงานวิจัย (Stakeholder and User Engagement) โดยระบุชื่อหน่วยงานภาครัฐ เอกชน ประชาสังคมและชุมชน โดยอธิบายกระบวนการดำเนินงานร่วมกันและการเชื่อมโยงการขับเคลื่อนผลการวิจัยไปสู่การใช้ประโยชน์อย่างชัดเจน รวมถึงอธิบายกระบวนการดำเนินงานต่อเนื่องของผู้ใช้ประโยชน์จากงานวิจัยเมื่อโครงการวิจัยเสร็จสิ้น '}</p>
        <p data-wp="12" data-pi="782" className="gen-p" style={{ paddingLeft: '1.27cm', paddingRight: '0.01cm', marginBottom: '6pt', lineHeight: '1.44', fontSize: '16pt' }}>{fill('f063', '15.03cm', 'left')}</p>
        <p data-wp="12" data-pi="783" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'8. ประสบการณ์การบริหารงานของหัวหน้าโครงการ ในการบริหารโครงการย้อนหลังไม่เกิน 5 ปี  \n'}{fill('g002', '0.53cm')}<span style={{ fontSize: '12pt' }}>{'(กรอกไม่เกิน 5 ลำดับโดยเน้นโครงการที่เกิดผลกระทบสูง) '}</span></p>
        <p data-wp="12" data-pi="784" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <table data-wp="12" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '35.01%' }} />
            <col style={{ width: '26.5%' }} />
            <col style={{ width: '20.98%' }} />
            <col style={{ width: '17.51%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#444444' }}>{'ชื่อโครงการวิจัยและพัฒนานวัตกรรม'}</span></p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#444444' }}>{'หน่วยงานที่ได้รับทุน'}</span></p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#444444' }}>{'ปีที่ได้รับงบประมาณ'}</span></p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#444444' }}>{'งบประมาณ'}</span>{' (บาท)'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c396', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c397', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c398', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c399', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c400', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c401', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c402', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c403', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="12" data-section-end="1" data-pi="797" className="gen-p gen-blank" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="13" data-pi="798" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700, textDecoration: 'underline' }}>{'ส่วนที่ 4 ผลผลิต/ผลลัพธ์/ผลกระทบ'}</p>
        <p data-wp="13" data-pi="799" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'*1. ผลผลิตที่คาดว่าจะได้รับ (Output) '}</p>
        <p data-wp="13" data-pi="800" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{'นิยามของผลผลิต คือ ผลผลิตที่เกิดขึ้นจากการวิจัยและนวัตกรรมที่ได้รับการจัดสรรทุนวิจัย ผ่านกองทุนส่งเสริมวิทยาศาสตร์ วิจัย และนวัตกรรม โดยเป็นผลที่เกิดขึ้นทันทีเมื่อจบโครงการ และเป็นผลโดยตรงจากการดำเนินโครงการ'}</p>
        <table data-wp="13" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '13.93%' }} />
            <col style={{ width: '14.83%' }} />
            <col style={{ width: '22.13%' }} />
            <col style={{ width: '13.47%' }} />
            <col style={{ width: '13.47%' }} />
            <col style={{ width: '22.17%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ผลผลิตที่คาดว่าจะได้รับ'}</p>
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
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ปีที่นำส่งผลผลิต'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'(กรอกในกรณีที่เป็นโครงการ Multi-year)'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c404', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c405', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c406', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c407', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c408', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c409', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c410', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c411', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c412', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c413', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c414', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c415', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c416', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c417', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c418', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c419', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c420', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33' }}>{fill('c421', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="13" data-pi="826" className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'หมายเหตุ '}</span>{'กรอกข้อมูลเฉพาะผลผลิตที่โครงการคาดว่าจะได้รับและสามารถทำได้จริง เนื่องจากเป็นตัวชี้วัดในการประเมินผลของหน่วยงาน (หากผลผลิตข้อใดไม่มีไม่ต้องระบุ และขอให้ตัดออก)'}</p>
        <p data-wp="13" data-pi="827" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '8pt' }} />
        <p data-wp="13" data-pi="828" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'2. ข้อมูลกระบวนการนำผลผลิตของโครงการวิจัยและนวัตกรรมไปสู่การสร้างผลลัพธ์ที่คาดว่าจะเกิดขึ้น '}</p>
        <p data-wp="13" data-pi="829" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'นิยามของผลลัพธ์'}</span>{' คือ ผลที่เกิดขึ้นหลังจากมีผลผลิตของโครงการ ววน. และผลผลิตนั้นถูกนำไปใช้ประโยชน์โดยผู้ใช้ (Users) ที่ชัดเจน ส่งผลทําให้ระดับความรู้ ทัศนคติ พฤติกรรม การปฏิบัติ หรือทักษะของผู้ใช้หรือผู้ได้รับประโยชน์มีการเปลี่ยนแปลงไปจากเดิมเมื่อเทียบกับ ไม่มีผลงานวิจัย อีกทั้งประโยชน์อื่นที่เกิดขึ้นกับกลุ่มเป้าหมายหรือพื้นที่เป้าหมาย รวมถึงการใช้ประโยชน์จากผลผลิตของโครงการที่เป็นทั้งผลิตภัณฑ์ การบริการ และเทคโนโลยี โดยภาคเอกชนหรือประชาสังคม ตลอดจนการพัฒนาต่อยอดผลผลิตของโครงการเดิมที่ยังไม่เสร็จสมบูรณ์ ให้มี ระดับความพร้อมในการใช้ประโยชน์สูงขึ้นอย่างมีนัยสําคัญ'}</p>
        <table data-wp="13" data-section-end="1" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '45.97%' }} />
            <col style={{ width: '13.22%' }} />
            <col style={{ width: '7%' }} />
            <col style={{ width: '33.82%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ข้อมูลกระบวนการนำผลผลิตของโครงการวิจัยและนวัตกรรมไปสู่การสร้างผลลัพธ์'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ที่คาดว่าจะเกิดขึ้น '}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'จำนวน'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'หน่วยนับ'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'รายละเอียดของข้อมูลกระบวนการนำผลผลิตของโครงการวิจัยและนวัตกรรมไปสู่การสร้างผลลัพธ์โดยสังเขป'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ผลงานตีพิมพ์ (Publications)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c422', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c423', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c424', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'เครื่องมือหรือระเบียบวิธีการวิจัย/ฐานข้อมูลหรือแบบจำลองวิจัยที่ค้นพบใหม่ (Research tools and or methods/Research databases or models)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c425', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c426', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c427', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ทรัพย์สินทางปัญญา การขึ้นทะเบียนพันธุ์พืชและพันธุ์สัตว์ หรือการอนุญาตให้ใช้สิทธิ  (Intellectual property, Registered Plants Varieties and Animals Breeding or Licensing)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c428', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c429', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c430', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'การถ่ายทอดเทคโนโลยี'}{' '}{'(Technology Transfer)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c431', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c432', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c433', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ผลิตภัณฑ์และกระบวนการ บริการ และการรับรองมาตรฐานใหม่ '}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'(New Products/Processes, New Services and New Standard Assurances)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c434', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c435', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c436', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'การจัดการความรู้และแพลตฟอร์มเพื่อถ่ายทอดเทคโนโลยี และการเตรียมความพร้อมให้ผู้รับถ่ายทอดเทคโนโลยี (Knowledge and Platform management for Technology transfer and Empowerment for Technology transfer)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c437', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c438', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c439', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'การใช้ประโยชน์เชิงนโยบาย (แนวปฏิบัติ/มาตรการ/แผน/กฎระเบียบ) (Policy Utilization (Guideline/Measure/Plan/Regulations))'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c440', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c441', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c442', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'กิจกรรมสร้างการมีส่วนร่วม (Engagement activities)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c443', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c444', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c445', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ทุนวิจัยต่อยอด (Further funding) '}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c446', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c447', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c448', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ความร่วมมือหรือหุ้นส่วนความร่วมมือ (Collaborations and partnerships)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c449', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c450', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c451', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ความก้าวหน้าในวิชาชีพของบุคลากรด้านวิทยาศาสตร์วิจัยและนวัตกรรม (Next destination)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c452', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c453', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c454', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'รางวัลและการยอมรับ (Awards and recognition)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c455', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c456', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c457', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'เครื่องมือ อุปกรณ์ ห้องวิจัยและโครงสร้างพื้นฐาน  ที่นักวิจัยพัฒนาขึ้น หรือได้รับงบประมาณ มีการใช้ประโยชน์ต่อในวงกว้าง (Use of facilities and resources)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c458', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c459', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('c460', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="14" data-pi="888" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44' }} />
        <p data-wp="14" data-pi="889" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'3. ผลกระทบ (Expected Impacts) ที่คาดว่าจะเกิดขึ้น'}</p>
        <p data-wp="14" data-pi="890" className="gen-p" style={{ textAlign: 'justify', marginRight: '-0.04cm', lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'(นิยามของผลกระทบ'}</span><span style={{ fontStyle: 'italic' }}>{' '}</span>{'คือ การเปลี่ยนแปลงที่เกิดขึ้นจากผลลัพธ์ (outcome) ในวงกว้างทั้งด้านวิชาการ นโยบาย เศรษฐกิจ สังคมและสิ่งแวดล้อม หรือผลสำเร็จระยะยาวที่เกิดขึ้นต่อเนื่องจากการเปลี่ยนแปลงของผลลัพธ์ โดยผ่านกระบวนการการสร้างการมีส่วนร่วม (Engagement activities) และมีเส้นทางของผลกระทบ (impact pathway) ในการขับเคลื่อนไปสู่การสร้างผลกระทบ ทั้งนี้ ผลกระทบที่เกิดขึ้นจะพิจารณารวมผลกระทบในเชิงบวกและเชิงลบ ทางตรงและทางอ้อม ทั้งที่ตั้งใจและไม่ตั้งใจให้เกิดขึ้น)'}</p>
        <p data-wp="14" data-pi="891" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '14pt' }} />
        <table data-wp="14" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '32.32%' }} />
            <col style={{ width: '67.68%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ผลที่คาดว่าจะได้รับ'}</p>
              </th>
              <th style={{ backgroundColor: '#D9D9D9' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รายละเอียดผลกระทบ'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ด้านเศรษฐกิจ'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ textIndent: '-0.19cm', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c461', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ด้านสังคม '}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c462', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ textIndent: '-0.19cm', lineHeight: '1.33', fontSize: '16pt' }}>{' ด้านสิ่งแวดล้อม '}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c463', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="14" data-pi="900" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="14" data-pi="901" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="14" data-section-end="1" data-pi="902" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="15" data-pi="903" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '20pt', fontWeight: 700 }}>{'เอกสารแนบ '}</p>
        <p data-wp="15" data-pi="904" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '20pt' }} />
        <p data-wp="15" data-pi="905" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'1. ประเภทจุดมุ่งเน้นสำหรับรับงบประมาณเพื่อสนับสนุนงานมูลฐาน (FF)'}</p>
        <p data-wp="15" data-pi="906" className="gen-p" style={{ textAlign: 'justify', textIndent: '1cm', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{'การกำหนดจุดมุ่งเน้นภายใต้งบประมาณเพื่อสนับสนุนงานมูลฐาน (Fundamental Fund) โดยแบ่งเป็น 2 กลุ่ม จำนวน 6 จุดมุ่งเน้น ดังนี้'}</p>
        <p data-wp="15" data-pi="907" className="gen-p" style={{ textAlign: 'justify', textIndent: '1cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'กลุ่มจุดมุ่งเน้นกลไกการส่งเสริม (จุดมุ่งเน้นที่ 1 และ 2)'}</p>
        <p data-wp="15" data-pi="908" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.5cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'1)'}</span>{'จุดมุ่งเน้นงานพัฒนา'}<span style={{ fontWeight: 700 }}>{'นักวิจัยรุ่นใหม่และยกระดับนักวิจัย'}</span>{'​ (Next-Generation Researcher Development and Reskilling/Upskilling Program)'}</p>
        <p data-wp="15" data-pi="909" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.5cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'2)'}</span>{'จุดมุ่งเน้นงาน'}<span style={{ fontWeight: 700 }}>{'ความร่วมมือวิจัย'}</span>{'และนวัตกรรมระดับ'}<span style={{ fontWeight: 700 }}>{'นานาชาติ '}</span>{'​(International Research & Innovation Collaboration Program)​'}</p>
        <p data-wp="15" data-pi="910" className="gen-p" style={{ textAlign: 'justify', textIndent: '1cm', marginTop: '12pt', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'กลุ่มจุดมุ่งเน้นลักษณะงานวิจัย (จุดมุ่งเน้นที่ 3 - 6)'}</p>
        <p data-wp="15" data-pi="911" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.5cm', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'3)'}</span>{'จุดมุ่งเน้นงานวิจัย'}<span style={{ fontWeight: 700 }}>{'พื้นฐานและขั้นแนวหน้า '}</span>{'(ด้านวิทยาศาสตร์ และด้านสังคมศาสตร์ มนุษยศาสตร์และศิลปกรรมศาสตร์) '}{'(Fundamental & Frontier Research Program)​'}</p>
        <p data-wp="15" data-pi="912" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.5cm', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'4)'}</span>{'จุดมุ่งเน้นงานวิจัยเพื่อการพัฒนา'}<span style={{ fontWeight: 700 }}>{'เชิงพื้นที่ '}</span>{'​(Research for Area Development Program)'}</p>
        <p data-wp="15" data-pi="913" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.5cm', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'5)'}</span>{'จุดมุ่งเน้นงานวิจัยเชิง'}<span style={{ fontWeight: 700 }}>{'นโยบายและการพัฒนายุทธศาสตร์ '}</span>{'(Policy & Strategy Development Research Program)​'}</p>
        <p data-wp="15" data-pi="914" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.5cm', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'6)'}</span>{'จุดมุ่งเน้นงานวิจัยและพัฒนาต้นแบบ การทดสอบแนวคิดงานวิจัย เพื่อ'}<span style={{ fontWeight: 700 }}>{'เตรียมพร้อมสู่การต่อยอด '}</span>{'(Research for Concept Testing and Prototype Development to Enable Further Utilization)​'}</p>
        <p data-wp="15" data-pi="915" className="gen-p" style={{ textAlign: 'justify', textIndent: '1cm', marginBottom: '8pt', lineHeight: '1.33', fontSize: '16pt' }}>{'โดยมีนิยาม ลักษณะ และรายละเอียดหลักเกณฑ์ของโครงการภายใต้จุดมุ่งเน้นภายใต้งบประมาณเพื่อสนับสนุนงานมูลฐาน (Fundamental Fund) ดังนี้'}</p>
        <table data-wp="15" data-section-end="1" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '46.61%' }} />
            <col style={{ width: '53.39%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th colSpan={2} style={{ backgroundColor: '#FF9966', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt solid #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'center', paddingLeft: '0.22cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'กลุ่มจุดมุ่งเน้นกลไกการส่งเสริม (จุดมุ่งเน้นที่ 1 และ 2)'}</p>
              </th>
            </tr>
            <tr>
              <th colSpan={2} style={{ backgroundColor: '#BFBFBF', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt solid #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'center', paddingLeft: '0.22cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'จุดมุ่งเน้นที่ 1 งานพัฒนานักวิจัยรุ่นใหม่และยกระดับนักวิจัย'}</p>
              </th>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#BFBFBF', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt dotted #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'center', paddingLeft: '0.23cm', paddingRight: '0.23cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'นิยาม/ลักษณะ'}</p>
              </th>
              <th style={{ backgroundColor: '#BFBFBF', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt solid #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'center', paddingLeft: '0.25cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รายละเอียดหลักเกณฑ์'}</p>
              </th>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#F2F2F2', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt dotted #AFABAB' }}>
                <p className="gen-p gen-blank" />
              </th>
              <td style={{ borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt solid #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'justify', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'(1)'}</span>{'คุณสมบัติของหัวหน้าโครงการ '}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.25cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}>{'เงื่อนไขพื้นฐาน:'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.27cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'1.'}</span>{'เป็นบุคลากรในหน่วยงานที่ได้รับการจัดสรรงบประมาณ FF จากกองทุน ววน.'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.27cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'2.'}</span>{'เป็นนักวิจัยรุ่นใหม่'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.27cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'3.'}</span>{'ไม่มีการกำหนดข้อจำกัดด้านอายุ'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.25cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}>{'คุณวุฒิการศึกษาของนักวิจัยรุ่นใหม่:'}</p>
              </td>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#F2F2F2', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt dotted #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.23cm', paddingRight: '0.23cm', lineHeight: '1.33', fontSize: '16pt' }}>{'โครงการที่มุ่งเน้นการพัฒนาและส่งเสริมศักยภาพนักวิจัยรุ่นใหม่ และยกระดับและพัฒนาทักษะนักวิจัย ซึ่งเป็นบุคลากรของหน่วยงาน ผ่านการให้ทุนสนับสนุน และการพัฒนาทักษะด้านการวิจัย เพื่อสร้างกำลังคนที่มีความสามารถและพร้อมขับเคลื่อนงานวิจัยในอนาคต รวมถึงสนับสนุนการสร้างเครือข่ายความร่วมมือระหว่างนักวิจัยรุ่นใหม่และนักวิจัยอาวุโส​'}</p>
              </th>
              <td style={{ borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt solid #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.25cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}>{'- สำเร็จการศึกษาระดับปริญญาโทหรือเทียบเท่า มาแล้วไม่เกิน 5 ปี นับจากปีงบประมาณที่เสนอขอ หรือ'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.25cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}>{'- สำเร็จการศึกษาระดับปริญญาเอกหรือเทียบเท่า มาแล้วไม่เกิน 5 ปี นับจากปีงบประมาณที่เสนอขอ หรือ'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.25cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}>{'- สำเร็จการวิจัยระดับหลังปริญญาเอก (Postdoctoral) มาแล้วไม่เกิน 3 ปี นับจากปีงบประมาณที่เสนอขอ หรือ'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.25cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}>{'- เป็นผู้ที่ไม่ได้รับการจัดสรรงบประมาณจากกองทุน ววน. หรือแหล่งทุนอื่น ๆ ในช่วงระยะเวลา 5 ปีที่ผ่านมา นับจากปีงบประมาณที่เสนอขอ'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.25cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}>{'- ทั้งนี้หากหัวหน้าโครงการไม่ใช่นักวิจัยรุ่นใหม่จะไม่สามารถเลือกจุดมุ่งเน้นที่ 1 ได้'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'(2)'}</span>{'คุณสมบัติของที่ปรึกษา (Mentor) '}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.25cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}>{'- เป็นผู้อำนวยการแผนงาน '}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.25cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}>{'- ที่ปรึกษา 1 ท่าน ดูแลนักวิจัยรุ่นใหม่ฯ ไม่ควรเกิน 5 คน - กรณีแผนงานมีโครงการภายจุดมุ่งเน้นที่ 1 มากกว่า 5 โครงการ/คน สามารถแต่งตั้งรองผู้อำนวยการแผนงานเพิ่มเติมได้'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'(3)'}</span>{'ลักษณะโครงการ'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.25cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}>{'- โครงการภายใต้จุดมุ่งเน้นที่ 1 จะต้องสอดคล้องกับวัตถุประสงค์ของแผนงาน'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.25cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}>{'- สอดคล้องกับแผนปฏิบัติการของหน่วยรับงบประมาณ'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'(4)'}</span>{'รูปแบบการจัดสรร '}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.25cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt', textDecoration: 'underline' }}>{'งบประมาณส่วนที่กองทุน ววน. สนับสนุน'}{':'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.37cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}>{'- งบดำเนินการวิจัยครอบคลุม: ค่าจ้าง ค่าใช้สอย ค่าวัสดุ และค่าครุภัณฑ์ จัดสรรผ่านจุดมุ่งเน้นที่ 1 ของงบประมาณ FF'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.25cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt', textDecoration: 'underline' }}>{'งบประมาณส่วนที่หน่วยรับงบประมาณสมทบ '}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.25cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt', textDecoration: 'underline' }}>{'(ภาคสมัครใจ)'}{': '}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.26cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}>{'- ค่าตอบแทนหัวหน้าโครงการ อัตราเป็นไปตามความเหมาะสมหรือระเบียบของหน่วยรับงบประมาณ '}</p>
              </td>
            </tr>
            <tr>
              <th colSpan={2} style={{ backgroundColor: '#BFBFBF', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt solid #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'จุดมุ่งเน้นที่ 2 งานความร่วมมือวิจัยและนวัตกรรมระดับนานาชาติ'}</p>
              </th>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#BFBFBF', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt dotted #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'center', paddingLeft: '0.23cm', paddingRight: '0.23cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'นิยาม/ลักษณะ'}</p>
              </th>
              <th style={{ backgroundColor: '#BFBFBF', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt solid #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'center', paddingLeft: '0.25cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รายละเอียดหลักเกณฑ์'}</p>
              </th>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#F2F2F2', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt dotted #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.23cm', paddingRight: '0.23cm', lineHeight: '1.33', fontSize: '16pt' }}>{'โครงการที่มุ่งเน้นการพัฒนาเครือข่ายความร่วมมือด้านการวิจัยระหว่างประเทศ ผ่านการแลกเปลี่ยนองค์ความรู้ เทคโนโลยี ทรัพยากร และบุคลากร เพื่อยกระดับคุณภาพงานวิจัย เสริมสร้างศักยภาพนักวิจัย และเพิ่มขีดความสามารถในการแข่งขันของประเทศในเวทีสากล โดยจะต้องมีการสนับสนุนงบประมาณร่วม (Matching Fund) จากหน่วยงานหรือองค์กรในต่างประเทศเพื่อสะท้อนถึงพันธสัญญาร่วมและความร่วมมือแบบเป็นหุ้นส่วนทางยุทธศาสตร์ระหว่างประเทศ​'}</p>
              </th>
              <td style={{ borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt solid #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'justify', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'(1)'}</span><span style={{ fontWeight: 700 }}>{'มีหน่วยงานต่างประเทศเป็นภาคีร่วม'}</span>{' โดยมีบทบาทอย่างชัดเจนในการดำเนินโครงการ '}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'(2)'}</span><span style={{ fontWeight: 700 }}>{'มีการสนับสนุนงบประมาณร่วม (Matching Fund)'}</span>{' จากภาคีต่างประเทศในรูปแบบใดรูปแบบหนึ่ง ได้แก่:'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'-'}</span><span style={{ fontWeight: 700 }}>{'In-cash:'}</span>{' สนับสนุนเป็นเงิน เช่น งบวิจัยร่วม ค่าใช้จ่ายการเดินทาง ค่าวัสดุอุปกรณ์ ฯลฯ'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'-'}</span><span style={{ fontWeight: 700 }}>{'In-kind:'}</span>{' สนับสนุนในรูปแบบทรัพยากรที่มีมูลค่า เช่น ห้องปฏิบัติการ อุปกรณ์ งานบริการวิจัย สิทธิการเข้าถึงฐานข้อมูล หรือเวลาของผู้เชี่ยวชาญ ฯลฯ'}</p>
              </td>
            </tr>
            <tr>
              <th colSpan={2} style={{ backgroundColor: '#FF9966', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt solid #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'center', paddingLeft: '0.22cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'กลุ่มจุดมุ่งเน้นลักษณะงานวิจัย (จุดมุ่งเน้นที่ 3 - 6)'}</p>
              </th>
            </tr>
            <tr>
              <th colSpan={2} style={{ backgroundColor: '#BFBFBF', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt solid #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'center', paddingLeft: '0.22cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'จุดมุ่งเน้นที่ 3 งานวิจัยพื้นฐานและขั้นแนวหน้า'}</p>
              </th>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#BFBFBF', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt dotted #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'center', paddingLeft: '0.23cm', paddingRight: '0.23cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'นิยาม/ลักษณะ'}</p>
              </th>
              <th style={{ backgroundColor: '#BFBFBF', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt solid #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'center', paddingLeft: '0.25cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รายละเอียดหลักเกณฑ์'}</p>
              </th>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#F2F2F2', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt dotted #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.23cm', paddingRight: '0.23cm', lineHeight: '1.33', fontSize: '16pt' }}>{'โครงการที่มุ่งเน้นการสร้างองค์ความรู้ใหม่ผ่านกระบวนการศึกษาวิจัยในเชิงลึก โดยใช้วิธีการทางด้านวิทยาศาสตร์ และด้านสังคมศาสตร์ มนุษยศาสตร์และศิลปกรรมศาสตร์ เพื่อนำไปสู่การพัฒนาเทคโนโลยี นวัตกรรม หรือแนวทางแก้ไขปัญหาสำคัญในสาขาต่าง ๆ​'}</p>
              </th>
              <td style={{ borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt solid #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'justify', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'(1)'}</span><span style={{ fontWeight: 700 }}>{'มีวัตถุประสงค์ชัดเจนในการสร้างองค์ความรู้ใหม่'}</span>{' มีแนวโน้มต่อการยกระดับฐานความรู้ของประเทศ โดยมีเป้าหมายสูงสุดที่จะสร้างผลกระทบให้เกิดใช้ประโยชน์เชิงเศรษฐกิจ สังคม ชุมชน หรือสิ่งแวดล้อม แต่ไม่จำเป็นต้องสร้างเป็นผลลัพธ์ หรือผลกระทบ เชิงเศรษฐกิจ สังคม ชุมชน หรือสิ่งแวดล้อม หลังจากเสร็จสิ้นโครงการทันที'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'(2)'}</span><span style={{ fontWeight: 700 }}>{'สามารถอธิบายแนวคิดและระเบียบวิธีวิจัย อย่างเป็นระบบ'}</span>{' สอดคล้องกับมาตรฐานของงานวิจัยในสาขานั้น ๆ ทั้งในด้านทฤษฎี ระเบียบวิธีวิจัย และการเก็บรวบรวมข้อมูล'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'(3)'}</span><span style={{ fontWeight: 700 }}>{'กำหนดสาขาวิชาให้ชัดเจน'}</span>{' ทั้งในด้านวิทยาศาสตร์และเทคโนโลยี (Science and Technology: S&T) และด้านสังคมศาสตร์ มนุษยศาสตร์ และศิลปกรรมศาสตร์ (Social Sciences, Humanities, and the Arts) รวมถึงโครงการที่มีลักษณะบูรณาการสหวิทยาการ (Interdisciplinary Research)'}</p>
                <p className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
              </td>
            </tr>
            <tr>
              <th colSpan={2} style={{ backgroundColor: '#BFBFBF', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt solid #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'จุดมุ่งเน้นที่ 4 จุดมุ่งเน้นงานวิจัยเพื่อการพัฒนาเชิงพื้นที่'}</p>
              </th>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#BFBFBF', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt dotted #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'center', paddingLeft: '0.23cm', paddingRight: '0.23cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'นิยาม/ลักษณะ'}</p>
              </th>
              <th style={{ backgroundColor: '#BFBFBF', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt solid #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'center', paddingLeft: '0.25cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รายละเอียดหลักเกณฑ์'}</p>
              </th>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#F2F2F2', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt dotted #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.23cm', paddingRight: '0.23cm', lineHeight: '1.33', fontSize: '16pt' }}>{'โครงการที่มุ่งเน้นการวิจัยและพัฒนาแนวทางแก้ไขปัญหาในระดับชุมชนและพื้นที่เฉพาะ เพื่อตอบสนองความต้องการของท้องถิ่น สนับสนุนการพัฒนาอย่างยั่งยืน และเสริมสร้างศักยภาพของชุมชนในการพึ่งพาตนเอง'}</p>
              </th>
              <td style={{ borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt solid #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'justify', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'(1)'}</span><span style={{ fontWeight: 700 }}>{'ระบุพื้นที่เป้าหมายที่ชัดเจน'}</span>{' เช่น จังหวัด อำเภอ ตำบล หรือกลุ่มชุมชนเฉพาะ และมีการระบุลักษณะปัญหาหรือความต้องการของพื้นที่เป็นจุดตั้งต้นของการวิจัย'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'(2)'}</span><span style={{ fontWeight: 700 }}>{'มีภาคีร่วมในพื้นที่ (Community Partner หรือ Local Collaborating Partner)'}</span>{' ในการดำเนินงานของโครงการ โดยมีส่วนร่วมตั้งแต่ขั้นตอนการกำหนดโจทย์วิจัย การดำเนินกิจกรรม และการใช้ประโยชน์จากผลการวิจัย เช่น องค์การปกครองส่วนท้องถิ่น (อปท.) สภาองค์กรชุมชน เครือข่ายวิสาหกิจชุมชน หรือกลุ่มประชาชนในท้องถิ่น บริษัทเอกชน เป็นต้น '}</p>
              </td>
            </tr>
            <tr>
              <th colSpan={2} style={{ backgroundColor: '#BFBFBF', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt solid #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'จุดมุ่งเน้นที่ 5 งานวิจัยเชิงนโยบายและการพัฒนายุทธศาสตร์'}</p>
              </th>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#BFBFBF', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt dotted #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'center', paddingLeft: '0.23cm', paddingRight: '0.23cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'นิยาม/ลักษณะ'}</p>
              </th>
              <th style={{ backgroundColor: '#BFBFBF', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt solid #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'center', paddingLeft: '0.25cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รายละเอียดหลักเกณฑ์'}</p>
              </th>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#F2F2F2', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt dotted #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.23cm', paddingRight: '0.23cm', lineHeight: '1.33', fontSize: '16pt' }}>{'โครงการที่มุ่งเน้นการศึกษาวิจัยเพื่อกำหนดแนวทางนโยบาย ยุทธศาสตร์ หรือมาตรการที่มีหลักฐานเชิงประจักษ์รองรับ เพื่อใช้เป็นข้อมูลสนับสนุนการตัดสินใจของภาครัฐและองค์กรที่เกี่ยวข้อง โดยมีแผนการดำเนินการสำคัญที่เกี่ยวข้องกับการจัดทำข้อเสนอเชิงนโยบาย (Policy Recommendations หรือ Policy Brief) และนำไปสู่การใช้อ้างอิงหรือผลักดันในกระบวนการตัดสินใจของหน่วยงานที่เกี่ยวข้องได้'}</p>
                <p className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
              </th>
              <td style={{ borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt solid #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'justify', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'(1)'}</span><span style={{ fontWeight: 700 }}>{'มีส่วนร่วมในกระบวนการดำเนินโครงการวิจัยกับหน่วยงานนโยบาย หรือองค์กรผู้ใช้ประโยชน์ที่ชัดเจน '}</span>{'เช่น กระทรวง ทบวง กรม หน่วยงานกำกับดูแล หรือองค์กรพัฒนาเอกชนที่มีบทบาทด้านการกำหนดนโยบาย โดยหน่วยงานดังกล่าวควรมีส่วนร่วมในกระบวนการออกแบบหรือกำหนดโจทย์ของโครงการ'}</p>
              </td>
            </tr>
            <tr>
              <th colSpan={2} style={{ backgroundColor: '#BFBFBF', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt solid #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'จุดมุ่งเน้นที่ 6 งานวิจัยและพัฒนาต้นแบบ การทดสอบแนวคิดงานวิจัย เพื่อเตรียมพร้อมสู่การต่อยอด'}</p>
              </th>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#BFBFBF', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt dotted #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'center', paddingLeft: '0.23cm', paddingRight: '0.23cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'นิยาม/ลักษณะ'}</p>
              </th>
              <th style={{ backgroundColor: '#BFBFBF', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt solid #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'center', paddingLeft: '0.25cm', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รายละเอียดหลักเกณฑ์'}</p>
              </th>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#F2F2F2', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt dotted #AFABAB' }}>
                <p className="gen-p gen-blank" />
              </th>
              <td style={{ borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt solid #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'justify', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'(1)'}</span><span style={{ fontWeight: 700 }}>{'ระบุผลงานที่ใช้ในการต่อยอด'}</span>{' โดยอาจต่อยอดของโครงการของนักวิจัยเองหรือโครงการที่ต่อยอดจากนักวิจัยท่านอื่น เป็นโครงการวิจัยจากภายในหรือนอกหน่วยงานต้นสังกัดหรือนอกระบบ ววน. '}</p>
              </td>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#F2F2F2', borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt dotted #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'justify', paddingLeft: '0.23cm', paddingRight: '0.23cm', lineHeight: '1.33', fontSize: '16pt' }}>{'โครงการที่มุ่งเน้นการพัฒนาต้นแบบและการยกระดับเทคโนโลยีหรือนวัตกรรม เพื่อเตรียมความพร้อมสู่การใช้ประโยชน์ ทั้งในเชิงพาณิชย์หรือเชิงสังคม รวมถึงการพัฒนาแพลตฟอร์ม กลไก หรือระบบสนับสนุนที่เอื้อต่อการนำผลงานไปใช้ประโยชน์จริงใน ภาคอุตสาหกรรม ชุมชน หรือหน่วยงานสาธารณะ โดยเน้นการต่อยอดผลจากงานวิจัยหรือโครงการเดิมที่มีศักยภาพ '}</p>
              </th>
              <td style={{ borderTop: '0.75pt dotted #AFABAB', borderLeft: '0.75pt dotted #AFABAB', borderBottom: '0.75pt dotted #AFABAB', borderRight: '0.75pt solid #AFABAB' }}>
                <p className="gen-p" style={{ textAlign: 'justify', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'(2)'}</span>{'ระบุถึงประเภทการใช้ประโยชน์เมื่อผลงานวิจัยเสร็จสิ้น '}{'(เช่น การใช้ประโยชน์เชิงพาณิชย์ สิ่งแวดล้อม สังคมชุมชน)'}{' และผู้ที่คาดว่าจะใช้ประโยชน์ (expected user) และกลุ่มผู้คาดว่าจะได้รับประโยชน์ (expected beneficiary) '}{'เพื่อแสดงให้เห็นทิศทางของการพัฒนานวัตกรรมสู่การใช้ประโยชน์'}</p>
                <p className="gen-p" style={{ textAlign: 'justify', paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'(3)'}</span>{'เป็นงานวิจัยที่ต่อยอดจากงานวิจัยขั้นพื้นฐาน การต่อยอดการพัฒนาเชิงพื้นที่ที่ประสบความสำเร็จไปใช้ขยายผลในพื้นที่ใหม่ ขยายผลของการศึกษาเชิงนโยบายสู่การรับรอง การยอมรับจากหน่วยงานหรือคณะกรรมการที่เกี่ยวข้อง รวมถึงขับเคลื่อนการดำเนินการตามนโยบายให้ประสบความสำเร็จ '}</p>
                <p className="gen-p" style={{ paddingRight: '0.22cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.64cm' }}>{'(4)'}</span><span style={{ fontWeight: 700 }}>{'มีระดับความพร้อมของนวัตกรรมในระดับที่พร้อมขยายผล '}</span>{'โดยกรณีที่เป็นงานวิจัยด้านวิทยาศาสตร์และเทคโนโลยี ต้องมีระดับความพร้อมของเทคโนโลยี (Technology Readiness Level; TRL) ตั้งแต่ระดับ 4 ขึ้นไป ณ วันที่เริ่มดำเนินการโครงการ ส่วนกรณีที่เป็นงานวิจัยด้านสังคม ต้องมีระดับความพร้อมของความรู้และเทคโนโลยีทางด้านสังคม (Societal Readiness Level; SRL) ตั้งแต่ระดับ 6 ขึ้นไป'}{fill('g003', '1.26cm')}{'ณ วันที่เริ่มดำเนินการโครงการ'}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="19" data-pi="989" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="19" data-pi="990" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'2.แผนแม่บทและแผนย่อยภายใต้ยุทธศาสตร์ชาติ พ.ศ. 2566-2580 (ฉบับแก้ไขเพิ่มเติม)'}</p>
        <p data-wp="19" data-pi="991" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'01'}{fill('g004', '0.84cm')}<span style={{ textDecoration: 'underline' }}>{'แผนแม่บท'}</span>{'ภายใต้ยุทธศาสตร์ชาติ ประเด็น (01) ความมั่นคง'}</p>
        <p data-wp="19" data-pi="992" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ textDecoration: 'underline' }}>{'แผนย่อย'}</span>{'ของแผนแม่บทภายใต้ยุทธศาสตร์ชาติ ประเด็น (01) ความมั่นคง'}</p>
        <p data-wp="19" data-pi="993" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'1.1 แผนย่อย การรักษาความสงบภายในประเทศ'}</p>
        <p data-wp="19" data-pi="994" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'1.2 แผนย่อย การป้องกันและแก้ไขปัญหาที่มีผลกระทบต่อความมั่นคง'}</p>
        <p data-wp="19" data-pi="995" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'1.3 แผนย่อย การพัฒนาศักยภาพของประเทศให้พร้อมเผชิญภัยคุกคามที่กระทบต่อความมั่นคงของชาติ'}</p>
        <p data-wp="19" data-pi="996" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'1.4 แผนย่อย การบูรณาการความร่วมมือด้านความมั่นคงกับอาเซียน และนานาชาติรวมทั้งองค์กรภาครัฐ'}</p>
        <p data-wp="19" data-pi="997" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{'และมิใช่ภาครัฐ'}</p>
        <p data-wp="19" data-pi="998" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'1.5 แผนย่อย การพัฒนากลไกการบริหารจัดการความมั่นคงแบบองค์รวม'}</p>
        <p data-wp="19" data-pi="999" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'02'}{fill('g005', '0.84cm')}<span style={{ textDecoration: 'underline' }}>{'แผนแม่บท'}</span>{'ภายใต้ยุทธศาสตร์ชาติประเด็น (02) การต่างประเทศ'}</p>
        <p data-wp="19" data-pi="1000" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ textDecoration: 'underline' }}>{'แผนย่อย'}</span>{'ของแผนแม่บทภายใต้ยุทธศาสตร์ชาติ ประเด็น (02) การต่างประเทศ'}</p>
        <p data-wp="19" data-pi="1001" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'2.1 แผนย่อย ความร่วมมือด้านความมั่นคงระหว่างประเทศ'}</p>
        <p data-wp="19" data-pi="1002" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'2.2 แผนย่อย ความร่วมมือเศรษฐกิจและความร่วมมือเพื่อการพัฒนาระหว่างประเทศ'}</p>
        <p data-wp="19" data-section-end="1" data-pi="1003" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'2.3 แผนย่อย การพัฒนาที่สอดคล้องกับมาตรฐานสากลและพันธกรณีระหว่างประเทศ'}</p>
        <p data-wp="20" data-pi="1004" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'2.4 แผนย่อย การส่งเสริมสถานะและบทบาทของประเทศไทยในประชาคมโลก'}</p>
        <p data-wp="20" data-pi="1005" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'2.5 แผนย่อย การต่างประเทศมีเอกภาพและบูรณาการ'}</p>
        <p data-wp="20" data-pi="1006" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'03'}{fill('g006', '0.84cm')}<span style={{ textDecoration: 'underline' }}>{'แผนแม่บท'}</span>{'ภายใต้ยุทธศาสตร์ชาติประเด็น (03) การเกษตร'}</p>
        <p data-wp="20" data-pi="1007" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ textDecoration: 'underline' }}>{'แผนย่อย'}</span>{'ของแผนแม่บทภายใต้ยุทธศาสตร์ชาติประเด็น (03) การเกษตร'}</p>
        <p data-wp="20" data-pi="1008" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'3.1 แผนย่อย เกษตรอัตลักษณ์พื้นถิ่น'}</p>
        <p data-wp="20" data-pi="1009" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'3.2 แผนย่อย เกษตรปลอดภัย'}</p>
        <p data-wp="20" data-pi="1010" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'3.3 แผนย่อย เกษตรชีวภาพ'}</p>
        <p data-wp="20" data-pi="1011" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{'3.4 แผนย่อย เกษตรแปรรูป'}</p>
        <p data-wp="20" data-pi="1012" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'3.5 แผนย่อย เกษตรอัจฉริยะ'}</p>
        <p data-wp="20" data-pi="1013" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'3.6 แผนย่อย การพัฒนาระบบนิเวศการเกษตร'}</p>
        <p data-wp="20" data-pi="1014" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'04'}{fill('g007', '0.84cm')}<span style={{ textDecoration: 'underline' }}>{'แผนแม่บท'}</span>{'ภายใต้ยุทธศาสตร์ชาติประเด็น (04) อุตสาหกรรมและบริการแห่งอนาคต'}</p>
        <p data-wp="20" data-pi="1015" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ textDecoration: 'underline' }}>{'แผนย่อย'}</span>{'ของแผนแม่บทภายใต้ยุทธศาสตร์ชาติประเด็น (04) อุตสาหกรรมและบริการแห่งอนาคต'}</p>
        <p data-wp="20" data-pi="1016" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'4.1 แผนย่อย อุตสาหกรรมชีวภาพ'}</p>
        <p data-wp="20" data-pi="1017" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'4.2 แผนย่อย อุตสาหกรรมและบริการการแพทย์ครบวงจร'}</p>
        <p data-wp="20" data-pi="1018" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'4.3 แผนย่อย อุตสาหกรรมและบริการดิจิทัล ข้อมูล และปัญญาประดิษฐ์'}</p>
        <p data-wp="20" data-pi="1019" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'4.4 แผนย่อย อุตสาหกรรมต่อเนื่องจากการพัฒนาระบบคมนาคม'}</p>
        <p data-wp="20" data-pi="1020" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'4.5 แผนย่อย อุตสาหกรรมความมั่นคงของประเทศ'}</p>
        <p data-wp="20" data-pi="1021" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'4.6 แผนย่อย การพัฒนาระบบนิเวศอุตสาหกรรมและบริการแห่งอนาคต'}</p>
        <p data-wp="20" data-pi="1022" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'05'}{fill('g008', '0.84cm')}<span style={{ textDecoration: 'underline' }}>{'แผนแม่บท'}</span>{'ภายใต้ยุทธศาสตร์ชาติประเด็น (05) การท่องเที่ยว'}</p>
        <p data-wp="20" data-pi="1023" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ textDecoration: 'underline' }}>{'แผนย่อย'}</span>{'ของแผนแม่บทภายใต้ยุทธศาสตร์ชาติประเด็น (05) การท่องเที่ยว'}</p>
        <p data-wp="20" data-pi="1024" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'5.1 แผนย่อยการท่องเที่ยวเชิงสร้างสรรค์และวัฒนธรรม'}</p>
        <p data-wp="20" data-pi="1025" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'5.2 แผนย่อยการท่องเที่ยวเชิงธุรกิจ'}</p>
        <p data-wp="20" data-pi="1026" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'5.3 แผนย่อยการท่องเที่ยวเชิงสุขภาพ ความงาม และแพทย์แผนไทย'}</p>
        <p data-wp="20" data-pi="1027" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'5.4 แผนย่อยการท่องเที่ยวสำราญทางน้ำ'}</p>
        <p data-wp="20" data-pi="1028" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'5.5 แผนย่อยการท่องเที่ยวเชื่อมโยงภูมิภาค'}</p>
        <p data-wp="20" data-pi="1029" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'5.6 แผนย่อยการพัฒนาระบบนิเวศการท่องเที่ยว'}</p>
        <p data-wp="20" data-pi="1030" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'06'}{fill('g009', '0.84cm')}<span style={{ textDecoration: 'underline' }}>{'แผนแม่บท'}</span>{'ภายใต้ยุทธศาสตร์ชาติประเด็น (06) พื้นที่และเมืองน่าอยู่อัจฉริยะ'}</p>
        <p data-wp="20" data-pi="1031" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ textDecoration: 'underline' }}>{'แผนย่อย'}</span>{'ของแผนแม่บทภายใต้ยุทธศาสตร์ชาติประเด็น (06) พื้นที่และเมืองน่าอยู่อัจฉริยะ'}</p>
        <p data-wp="20" data-pi="1032" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'6.1 แผนย่อย การพัฒนาเมืองน่าอยู่อัจฉริยะ'}</p>
        <p data-wp="20" data-pi="1033" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'6.2 แผนย่อย การพัฒนาพื้นที่เมือง ชนบท เกษตรกรรมและอุตสาหกรรมเชิงนิเวศ ที่มีการบริหารจัดการ'}</p>
        <p data-wp="20" data-pi="1034" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{'ตามแผนผังภูมินิเวศอย่างยั่งยืน'}</p>
        <p data-wp="20" data-pi="1035" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'07'}{fill('g010', '0.84cm')}<span style={{ textDecoration: 'underline' }}>{'แผนแม่บท'}</span>{'ภายใต้ยุทธศาสตร์ชาติประเด็น (07) โครงสร้างพื้นฐาน ระบบโลจิสติกส์ และดิจิทัล'}</p>
        <p data-wp="20" data-pi="1036" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ textDecoration: 'underline' }}>{'แผนย่อย'}</span>{'ของแผนแม่บทภายใต้ยุทธศาสตร์ชาติประเด็น (07) โครงสร้างพื้นฐาน ระบบโลจิสติกส์ และ'}</p>
        <p data-wp="20" data-section-end="1" data-pi="1037" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ดิจิทัล'}</p>
        <p data-wp="21" data-pi="1038" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'7.1 เป้าหมายและตัวชี้วัดของแผนแม่บทย่อย โครงสร้างพื้นฐานด้านคมนาคมและระบบโลจิสติกส์'}</p>
        <p data-wp="21" data-pi="1039" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'7.2 แผนย่อย โครงสร้างพื้นฐานด้านพลังงาน'}</p>
        <p data-wp="21" data-pi="1040" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'7.3 แผนย่อย โครงสร้างพื้นฐานด้านดิจิทัล'}</p>
        <p data-wp="21" data-pi="1041" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'08'}{fill('g011', '0.84cm')}<span style={{ textDecoration: 'underline' }}>{'แผนแม่บท'}</span>{'ภายใต้ยุทธศาสตร์ชาติประเด็น (08) ผู้ประกอบการและวิสาหกิจขนาดกลางและขนาดย่อม'}</p>
        <p data-wp="21" data-pi="1042" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ยุคใหม่'}</p>
        <p data-wp="21" data-pi="1043" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ textDecoration: 'underline' }}>{'แผนย่อย'}</span>{'ของแผนแม่บทภายใต้ยุทธศาสตร์ชาติประเด็น (08) ผู้ประกอบการและวิสาหกิจขนาดกลาง'}</p>
        <p data-wp="21" data-pi="1044" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'และขนาดย่อมยุคใหม่'}</p>
        <p data-wp="21" data-pi="1045" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'8.1 แผนย่อย การสร้างความเข้มแข็งผู้ประกอบการอัจฉริยะ'}</p>
        <p data-wp="21" data-pi="1046" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'8.2 แผนย่อย การสร้างโอกาสเข้าถึงบริการทางการเงิน'}</p>
        <p data-wp="21" data-pi="1047" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'8.3 แผนย่อย การสร้างโอกาสเข้าถึงตลาด'}</p>
        <p data-wp="21" data-pi="1048" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'8.4 แผนย่อย การสร้างระบบนิเวศที่เอื้อต่อการดาเนินธุรกิจผู้ประกอบการและวิสาหกิจขนาดกลางและ'}</p>
        <p data-wp="21" data-pi="1049" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{'ขนาดย่อมยุคใหม่'}</p>
        <p data-wp="21" data-pi="1050" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'09'}{fill('g012', '0.84cm')}<span style={{ textDecoration: 'underline' }}>{'แผนแม่บท'}</span>{'ภายใต้ยุทธศาสตร์ชาติประเด็น (09) เขตเศรษฐกิจพิเศษ'}</p>
        <p data-wp="21" data-pi="1051" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ textDecoration: 'underline' }}>{'แผนย่อย'}</span>{'ของแผนแม่บทภายใต้ยุทธศาสตร์ชาติ ประเด็น (09) เขตเศรษฐกิจพิเศษ'}</p>
        <p data-wp="21" data-pi="1052" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'9.1 แผนย่อย การพัฒนาเขตพัฒนาพิเศษภาคตะวันออก'}</p>
        <p data-wp="21" data-pi="1053" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'9.2 แผนย่อย การพัฒนาระเบียงเศรษฐกิจพิเศษ'}</p>
        <p data-wp="21" data-pi="1054" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'9.3 แผนย่อย การพัฒนาเขตพัฒนาเศรษฐกิจพิเศษชายแดน'}</p>
        <p data-wp="21" data-pi="1055" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'10'}{fill('g013', '0.84cm')}<span style={{ textDecoration: 'underline' }}>{'แผนแม่บท'}</span>{'ภายใต้ยุทธศาสตร์ชาติประเด็น (10) การปรับเปลี่ยนค่านิยมและวัฒนธรรม'}</p>
        <p data-wp="21" data-pi="1056" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ textDecoration: 'underline' }}>{'แผนย่อย'}</span>{'ของแผนแม่บทภายใต้ยุทธศาสตร์ชาติประเด็น (10) การปรับเปลี่ยนค่านิยมและวัฒนธรรม'}</p>
        <p data-wp="21" data-pi="1057" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'10.1 แผนย่อย การปลูกฝังคุณธรรม จริยธรรม ค่านิยม และการเสริมสร้างจิตสาธารณะและการเป็น'}</p>
        <p data-wp="21" data-pi="1058" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{'พลเมืองที่ดี'}</p>
        <p data-wp="21" data-pi="1059" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'10.2 แผนย่อย การสร้างค่านิยมและวัฒนธรรมที่พึงประสงค์จากภาคธุรกิจ'}</p>
        <p data-wp="21" data-pi="1060" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'10.3 แผนย่อย การใช้สื่อและสื่อสารมวลชนในการปลูกฝังค่านิยมและวัฒนธรรมของคนในสังคม'}</p>
        <p data-wp="21" data-pi="1061" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'11'}{fill('g014', '0.84cm')}<span style={{ textDecoration: 'underline' }}>{'แผนแม่บท'}</span>{'ภายใต้ยุทธศาสตร์ชาติประเด็น (11) การพัฒนาศักยภาพคนตลอดช่วงชีวิต'}</p>
        <p data-wp="21" data-pi="1062" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ textDecoration: 'underline' }}>{'แผนย่อย'}</span>{'ของแผนแม่บทภายใต้ยุทธศาสตร์ชาติประเด็น (11) การพัฒนาศักยภาพคนตลอดช่วงชีวิต'}</p>
        <p data-wp="21" data-pi="1063" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'11.1 แผนย่อย การสร้างสภาพแวดล้อมที่เอื้อต่อการพัฒนาและเสริมสร้างศักยภาพมนุษย์'}</p>
        <p data-wp="21" data-pi="1064" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'11.2 แผนย่อย การพัฒนาเด็กตั้งแต่ช่วงการตั้งครรภ์จนถึงปฐมวัย'}</p>
        <p data-wp="21" data-pi="1065" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'11.3 แผนย่อย การพัฒนาช่วงวัยเรียนและวัยรุ่น'}</p>
        <p data-wp="21" data-pi="1066" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'11.4 แผนย่อย การพัฒนาและยกระดับศักยภาพวัยแรงงาน'}</p>
        <p data-wp="21" data-pi="1067" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'11.5 แผนย่อย การส่งเสริมศักยภาพวัยผู้สูงอายุ'}</p>
        <p data-wp="21" data-pi="1068" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'12'}{fill('g015', '0.84cm')}<span style={{ textDecoration: 'underline' }}>{'แผนแม่บท'}</span>{'ภายใต้ยุทธศาสตร์ชาติประเด็น (12) การพัฒนาการเรียนรู้'}</p>
        <p data-wp="21" data-pi="1069" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ textDecoration: 'underline' }}>{'แผนย่อย'}</span>{'ของแผนแม่บทภายใต้ยุทธศาสตร์ชาติประเด็น การพัฒนาการเรียนรู้'}</p>
        <p data-wp="21" data-pi="1070" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'12.1 แผนย่อย การปฏิรูปกระบวนการเรียนรู้ที่ตอบสนองต่อการเปลี่ยนแปลงในศตวรรษที่ 21'}</p>
        <p data-wp="21" data-section-end="1" data-pi="1071" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'12.2 แผนย่อย การตระหนักถึงพหุปัญญาของมนุษย์ที่หลากหลาย'}</p>
        <p data-wp="22" data-pi="1072" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'13'}{fill('g016', '0.84cm')}<span style={{ textDecoration: 'underline' }}>{'แผนแม่บท'}</span>{'ภายใต้ยุทธศาสตร์ชาติประเด็น (13) การเสริมสร้างให้คนไทยมีสุขภาวะที่ดี'}</p>
        <p data-wp="22" data-pi="1073" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ textDecoration: 'underline' }}>{'แผนย่อย'}</span>{'ของแผนแม่บทภายใต้ยุทธศาสตร์ชาติประเด็น (13) การเสริมสร้างให้คนไทยมีสุขภาพที่ดี'}</p>
        <p data-wp="22" data-pi="1074" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'13.1 แผนย่อย การสร้างความรอบรู้ด้านสุขภาวะและการป้องกันและควบคุมปัจจัยเสี่ยงที่คุกคามสุขภาวะ'}</p>
        <p data-wp="22" data-pi="1075" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'13.2 แผนย่อย การใช้ชุมชนเป็นฐานในการสร้างสภาพแวดล้อมที่เอื้อต่อการมีสุขภาวะที่ดี'}</p>
        <p data-wp="22" data-pi="1076" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'13.3 แผนย่อย การพัฒนาระบบบริการสุขภาพที่ทันสมัยสนับสนุนการสร้างสุขภาวะที่ดี'}</p>
        <p data-wp="22" data-pi="1077" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'13.4 แผนย่อย การกระจายบริการสาธารณสุขอย่างทั่วถึงและมีคุณภาพ'}</p>
        <p data-wp="22" data-pi="1078" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'13.5 แผนย่อย การพัฒนาและสร้างระบบรับมือและปรับตัวต่อโรคอุบัติใหม่และโรคอุบัติซ้ำที่เกิดจาก'}</p>
        <p data-wp="22" data-pi="1079" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{'การเปลี่ยนแปลงสภาพภูมิอากาศ'}</p>
        <p data-wp="22" data-pi="1080" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'14'}{fill('g017', '0.84cm')}<span style={{ textDecoration: 'underline' }}>{'แผนแม่บท'}</span>{'ภายใต้ยุทธศาสตร์ชาติประเด็น (14) ศักยภาพการกีฬา'}</p>
        <p data-wp="22" data-pi="1081" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ textDecoration: 'underline' }}>{'แผนย่อย'}</span>{'ของแผนแม่บทภายใต้ยุทธศาสตร์ชาติประเด็น (14) ศักยภาพการกีฬา'}</p>
        <p data-wp="22" data-pi="1082" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'14.1 แผนย่อย การส่งเสริมการออกกำลังกาย และกีฬาขั้นพื้นฐานให้กลายเป็นวิถีชีวิตและการส่งเสริมให้'}</p>
        <p data-wp="22" data-pi="1083" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{'ประชาชนมีส่วนร่วมในกิจกรรมออกกาลังกาย กีฬาและนันทนาการ'}</p>
        <p data-wp="22" data-pi="1084" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'14.2 แผนย่อย การส่งเสริมการกีฬาเพื่อพัฒนาสู่ระดับอาชีพ'}</p>
        <p data-wp="22" data-pi="1085" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'15'}{fill('g018', '0.84cm')}<span style={{ textDecoration: 'underline' }}>{'แผนแม่บท'}</span>{'ภายใต้ยุทธศาสตร์ชาติประเด็น (15) พลังทางสังคม'}</p>
        <p data-wp="22" data-pi="1086" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ textDecoration: 'underline' }}>{'แผนย่อย'}</span>{'ของแผนแม่บทภายใต้ยุทธศาสตร์ชาติประเด็น (15) พลังทางสังคม'}</p>
        <p data-wp="22" data-pi="1087" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'15.1 แผนย่อย การเสริมสร้างทุนทางสังคม'}</p>
        <p data-wp="22" data-pi="1088" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{'15.2 แผนย่อย การรองรับสังคมสูงวัยเชิงรุก'}</p>
        <p data-wp="22" data-pi="1089" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'16'}{fill('g019', '0.84cm')}<span style={{ textDecoration: 'underline' }}>{'แผนแม่บท'}</span>{'ภายใต้ยุทธศาสตร์ชาติประเด็น (16) เศรษฐกิจฐานราก'}</p>
        <p data-wp="22" data-pi="1090" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ textDecoration: 'underline' }}>{'แผนย่อย'}</span>{'ของแผนแม่บทภายใต้ยุทธศาสตร์ชาติประเด็น (16) เศรษฐกิจฐานราก'}</p>
        <p data-wp="22" data-pi="1091" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'16.1 แผนย่อย การยกระดับศักยภาพการเป็นผู้ประกอบการธุรกิจ'}</p>
        <p data-wp="22" data-pi="1092" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'16.2 แผนย่อย การสร้างสภาพแวดล้อมและกลไกที่ส่งเสริมการพัฒนาเศรษฐกิจฐานราก'}</p>
        <p data-wp="22" data-pi="1093" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'17'}{fill('g020', '0.84cm')}<span style={{ textDecoration: 'underline' }}>{'แผนแม่บท'}</span>{'ภายใต้ยุทธศาสตร์ชาติประเด็น (17) ความเสมอภาคและหลักประกันทางสังคม'}</p>
        <p data-wp="22" data-pi="1094" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ textDecoration: 'underline' }}>{'แผนย่อย'}</span>{'ของแผนแม่บทภายใต้ยุทธศาสตร์ชาติประเด็น (17) ความเสมอภาคและหลักประกันทาง'}</p>
        <p data-wp="22" data-pi="1095" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'สังคม'}</p>
        <p data-wp="22" data-pi="1096" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'17.1 แผนย่อย การคุ้มครองทางสังคมขั้นพื้นฐานและหลักประกันทางเศรษฐกิจ สังคม และสุขภาพ'}</p>
        <p data-wp="22" data-pi="1097" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'17.2 แผนย่อย มาตรการแบบเจาะจงกลุ่มเป้าหมายเพื่อแก้ปัญหาเฉพาะกลุ่ม'}</p>
        <p data-wp="22" data-pi="1098" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'18'}{fill('g021', '0.84cm')}<span style={{ textDecoration: 'underline' }}>{'แผนแม่บท'}</span>{'ภายใต้ยุทธศาสตร์ชาติประเด็น (18) การเติบโตอย่างยั่งยืน'}</p>
        <p data-wp="22" data-pi="1099" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ textDecoration: 'underline' }}>{'แผนย่อย'}</span>{'ของแผนแม่บทภายใต้ยุทธศาสตร์ชาติประเด็น (18) การเติบโตอย่างยั่งยืน'}</p>
        <p data-wp="22" data-pi="1100" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'18.1 แผนย่อย การสร้างการเติบโตอย่างยั่งยืนบนสังคมเศรษฐกิจสีเขียว'}</p>
        <p data-wp="22" data-pi="1101" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'18.2 แผนย่อย การสร้างการเติบโตอย่างยั่งยืนบนสังคมเศรษฐกิจภาคทะเล'}</p>
        <p data-wp="22" data-pi="1102" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'18.3 แผนย่อย การสร้างการเติบโตอย่างยั่งยืนบนสังคมที่เป็นมิตรต่อสภาพภูมิอากาศ'}</p>
        <p data-wp="22" data-pi="1103" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'18.4 แผนย่อย การจัดการมลพิษที่มีผลกระทบต่อสิ่งแวดล้อม และสารเคมีในภาคเกษตรทั้งระบบให้เป็นไป'}</p>
        <p data-wp="22" data-pi="1104" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{'ตามมาตรฐานสากล'}</p>
        <p data-wp="22" data-section-end="1" data-pi="1105" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'18.5 แผนย่อย การยกระดับกระบวนทัศน์เพื่อกาหนดอนาคตประเทศ'}</p>
        <p data-wp="23" data-pi="1106" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="23" data-pi="1107" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'19'}{fill('g022', '0.84cm')}<span style={{ textDecoration: 'underline' }}>{'แผนแม่บท'}</span>{'ภายใต้ยุทธศาสตร์ชาติประเด็น (๑๙) การบริหารจัดการน้าทั้งระบบ'}</p>
        <p data-wp="23" data-pi="1108" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ textDecoration: 'underline' }}>{'แผนย่อย'}</span>{'ของแผนแม่บทภายใต้ยุทธศาสตร์ชาติประเด็น (19) การบริหารจัดการน้าทั้งระบบ'}</p>
        <p data-wp="23" data-pi="1109" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'19.1 แผนย่อย การพัฒนาการจัดการน้ำเชิงลุ่มน้ำทั้งระบบเพื่อเพิ่มความมั่นคงด้านน้ำของประเทศ'}</p>
        <p data-wp="23" data-pi="1110" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'19.2 แผนย่อย การเพิ่มผลิตภาพของน้ำทั้งระบบ ในการใช้น้าอย่างประหยัด รู้คุณค่าและสร้างมูลค่าเพิ่ม'}</p>
        <p data-wp="23" data-pi="1111" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{'จากการใช้น้ำให้ทัดเทียมกับระดับสากล'}</p>
        <p data-wp="23" data-pi="1112" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'19.3 แผนย่อย การอนุรักษ์และฟื้นฟูแม่น้ำลำคลองและแหล่งน้ำธรรมชาติทั่วประเทศ'}</p>
        <p data-wp="23" data-pi="1113" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="23" data-pi="1114" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'20'}{fill('g023', '0.84cm')}<span style={{ textDecoration: 'underline' }}>{'แผนแม่บท'}</span>{'ภายใต้ยุทธศาสตร์ชาติประเด็น (20) การบริการประชาชนและประสิทธิภาพภาครัฐ'}</p>
        <p data-wp="23" data-pi="1115" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ textDecoration: 'underline' }}>{'แผนย่อย'}</span>{'ของแผนแม่บทภายใต้ยุทธศาสตร์ชาติประเด็น (20) การบริการประชาชนและประสิทธิภาพ'}</p>
        <p data-wp="23" data-pi="1116" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.27cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ภาครัฐ'}</p>
        <p data-wp="23" data-pi="1117" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'20.1 แผนย่อยการพัฒนาบริการประชาชน'}</p>
        <p data-wp="23" data-pi="1118" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'20.2 แผนย่อยการบริหารจัดการการเงินการคลัง'}</p>
        <p data-wp="23" data-pi="1119" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'20.3 แผนย่อยการปรับสมดุลภาครัฐ'}</p>
        <p data-wp="23" data-pi="1120" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'20.4 แผนย่อยการพัฒนาระบบบริหารงานภาครัฐ'}</p>
        <p data-wp="23" data-pi="1121" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'20.5 แผนย่อยการสร้างและพัฒนาบุคลากรภาครัฐ'}</p>
        <p data-wp="23" data-pi="1122" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'21'}{fill('g024', '0.84cm')}<span style={{ textDecoration: 'underline' }}>{'แผนแม่บท'}</span>{'ภายใต้ยุทธศาสตร์ชาติประเด็น (21) การต่อต้านการทุจริตและประพฤติมิชอบ'}</p>
        <p data-wp="23" data-pi="1123" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ textDecoration: 'underline' }}>{'แผนย่อย'}</span>{'ของแผนแม่บทภายใต้ยุทธศาสตร์ชาติประเด็น (21) การต่อต้านการทุจริตและประพฤติมิชอบ'}</p>
        <p data-wp="23" data-pi="1124" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'21.1 แผนย่อย การป้องกันการทุจริตและประพฤติมิชอบ'}</p>
        <p data-wp="23" data-pi="1125" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'21.2 แผนย่อย การปราบปรามการทุจริต'}</p>
        <p data-wp="23" data-pi="1126" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'22'}{fill('g025', '0.84cm')}<span style={{ textDecoration: 'underline' }}>{'แผนแม่บท'}</span>{'ภายใต้ยุทธศาสตร์ชาติประเด็น (22) กฎหมายและกระบวนการยุติธรรม'}</p>
        <p data-wp="23" data-pi="1127" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ textDecoration: 'underline' }}>{'แผนย่อย'}</span>{'ของแผนแม่บทภายใต้ยุทธศาสตร์ชาติประเด็น (22) กฎหมายและกระบวนการยุติธรรม'}</p>
        <p data-wp="23" data-pi="1128" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'22.1 แผนย่อย การพัฒนากฎหมาย'}</p>
        <p data-wp="23" data-pi="1129" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'22.2 แผนย่อย การพัฒนากระบวนการยุติธรรม'}</p>
        <p data-wp="23" data-pi="1130" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'23'}{fill('g026', '0.84cm')}<span style={{ textDecoration: 'underline' }}>{'แผนแม่บท'}</span>{'ภายใต้ยุทธศาสตร์ชาติประเด็น (23) การวิจัยและพัฒนานวัตกรรม'}</p>
        <p data-wp="23" data-pi="1131" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ textDecoration: 'underline' }}>{'แผนย่อย'}</span>{'ของแผนแม่บทภายใต้ยุทธศาสตร์ชาติประเด็น (23) การวิจัยและพัฒนานวัตกรรม'}</p>
        <p data-wp="23" data-pi="1132" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'23.1 แผนย่อย การวิจัยและพัฒนานวัตกรรม ด้านเศรษฐกิจ'}</p>
        <p data-wp="23" data-pi="1133" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'23.2 แผนย่อย การวิจัยและพัฒนานวัตกรรม ด้านสังคม'}</p>
        <p data-wp="23" data-pi="1134" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'23.3 แผนย่อย การวิจัยและพัฒนานวัตกรรม ด้านสิ่งแวดล้อม'}</p>
        <p data-wp="23" data-pi="1135" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'23.4 แผนย่อย การวิจัยและพัฒนานวัตกรรม ด้านองค์ความรู้พื้นฐาน'}</p>
        <p data-wp="23" data-pi="1136" className="gen-p" style={{ textAlign: 'justify', paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.72cm' }}>{'23.5'}</span>{'แผนย่อย ด้านปัจจัยสนับสนุนในการวิจัยและพัฒนานวัตกรรม'}</p>
        <p data-wp="23" data-pi="1137" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="23" data-pi="1138" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'3.'}</span><span style={{ color: '#ee0000' }}>{' แผนงานย่อยในแผนด้าน ววน. ของประเทศ พ.ศ. 2571-2575'}</span></p>
        <p data-wp="23" data-pi="1139" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'ทั้งแผนงาน แผนงานย่อย KR ของแผนงานย่อย และ KPI แนะนำ'}</span></p>
        <p data-wp="23" data-section-end="1" data-pi="1140" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '8pt' }} />
        <p data-wp="24" data-pi="1141" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="24" data-pi="1142" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'4. สาขาวิจัยจำแนกตาม Organization for Economic Co-Operation and Development (OECD)'}<span style={{ fontSize: '11pt' }}>{' '}</span></p>
        <table data-wp="24" data-section-end="1" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '20.59%' }} />
            <col style={{ width: '16.18%' }} />
            <col style={{ width: '63.23%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th style={{ backgroundColor: '#D0CECE' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'สาขา OECD หลัก'}</p>
              </th>
              <th style={{ backgroundColor: '#D0CECE' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'สาขา OECD ย่อย'}</p>
              </th>
              <th style={{ backgroundColor: '#D0CECE' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'สาขาที่เกี่ยวข้อง'}</p>
              </th>
            </tr>
            <tr>
              <td rowSpan={20}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'เกษตรศาสตร์'}</p>
              </td>
              <td rowSpan={6}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'เกษตรกรรม ป่าไม้ ประมง'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ประมง'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ป่าไม้'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'พืชไร่'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'พืชสวน'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'อารักษ์ขา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'พืชวิชาอื่นๆ ที่เกี่ยวข้อง ยกเว้นเทคโนโลยีชีวภาพทางการเกษตร'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={9}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'เทคโนโลยีชีวภาพทางด้านการเกษตร'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การคัดเลือกโดยใช้มาร์กเกอร์ช่วย'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การตัดต่อพันธุกรรมพืช'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การทําฟาร์มชีวภาพ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การวินิจฉัย (การฝังชิป DNA) และอุปกรณ์การตรวจหาโรค)'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'โคลนนิ่งปศุสัตว์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'จริยธรรมเกี่ยวกับเทคโนโลยีชีวภาพทางด้านเกษตรและที่เกี่ยวข้องอื่นๆ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เทคโนโลยีจีเอ็ม (พืชผลและปศุสัตว์)'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เทคโนโลยีชีวภาพทางด้านการเกษตรและด้านอาหาร'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เทคโนโลยีการผลิตอาหารสัตว์จากชีวมวล'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={2}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'สัตวแพทยศาสตร์'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การรักษาพยาบาลสัตว์ ในรูปแบบต่างๆ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'อื่นๆ ที่เกี่ยวข้อง'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={2}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'สัตวศาสตร์'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'สัตวบาลและวิชาว่าด้วยผลิตภัณฑ์นม'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'สัตว์เลี้ยง'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'วิทยาศาสตร์ทางด้านการเกษตรอื่นๆ'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ศาสตร์ทางการเกษตรที่ยังสรุปไม่ได้'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={6} style={{ borderTop: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'มนุษยศาสตร์'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ประวัติศาสตร์และโบราณคดี'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ประวัติศาสตร์และโบราณคดี'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={4}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ปรัชญา, จริยธรรม และศาสนา'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'จริยธรรม'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เทววิทยา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ปรัชญา รวมถึงประวัติความเป็นมาของวิทยาศาสตร์และเทคโนโลยี'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ศาสนศึกษา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-blank" />
              </td>
              <td>
                <p className="gen-p gen-blank" />
              </td>
            </tr>
            <tr>
              <td rowSpan={15} style={{ borderTop: '0.5pt solid #000' }}>
                <p className="gen-p gen-blank" />
              </td>
              <td rowSpan={3}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ภาษาและวรรณคดี'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ภาษาโบราณและสมัยใหม่และวรรณคดี'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ภาษาศาสตร์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิชาทางมนุษยศาสตร์อื่นๆ'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={11}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ศิลปะ'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การละคร'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การศึกษาเกี่ยวกับภาพยนตร์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การออกแบบทางสถาปัตยกรรม'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'คติชนวิทยาศึกษา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'งานเขียน'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'จิตรกรรม'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ดนตรี'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ประติมากรรม'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ศิลปะการแสดง'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ศิลปะ รวมถึงประวัติศาสตร์ศิลป์และศิลปวิจารณ์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิทยุและโทรทัศน์ และศาสตร์อื่นๆ ที่เกี่ยวข้อง'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'มนุษยศาสตร์อื่นๆ'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'อื่นๆ ที่เกี่ยวข้องกับมนุษยศาสตร์ กิจกรรมทางด้านระเบียบวิธี ประวัติศาสตร์ และกิจกรรมทางวิทยาศาสตร์และเทคโนโลยีอื่นๆ ที่เกี่ยวกับวิชาในกลุ่มนี้'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={13}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'วิทยาศาสตร์การแพทย์และสุขภาพ'}</p>
              </td>
              <td rowSpan={13}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'การแพทย์คลินิก'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การบําบัดรักษา-ผิวหนังวิทยา-กามโรควิทยา เบาหวาน'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'กุมารเวช'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'จักษุวิทยา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'จิตบําบัด'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ทันตวิทยา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'นรีเวชวิทยา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ประสาทวิทยาคลีนิก'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ระบบ หัวใจและหลอดเลือด'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'รังสีวิทยา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'โลหิตวิทยา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิชาแพทย์คลีนิกอื่นๆ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิสัญญีวิทยา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-blank" />
              </td>
            </tr>
            <tr>
              <td rowSpan={28}>
                <p className="gen-p gen-blank" />
              </td>
              <td rowSpan={5}>
                <p className="gen-p gen-blank" />
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ศัลยกรรม'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'สูติศาสตร์ (แพทย์ศาสตร์ที่เกี่ยวข้องกับการดูแลการตั้งครรภ์การ คลอดลูก และภาวะหลังคลอด)'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ระบบทางเดินอาหาร-ระบบสืบพันธุ์-มะเร็ง-เนื้องอก'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'โสต ศอ นาสิก'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เวชศาสตร์ผู้สูงอายุ และอายุรศาสตร์ทั่วไป'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={10}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'การแพทย์พื้นฐาน'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'กายวิภาคและสันฐานวิทยา ยกเว้นพืช'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เคมีคลีนิก'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'จุลชีววิทยาคลีนิก'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'พยาธิวิทยา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'พันธุศาสตร์มนุษย์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'พิษวิทยา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เภสัชวิทยาและเภสัชกรรม'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิทยาภูมิคุ้มกัน'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิทยาศาสตร์ทางยาและสมุนไพร'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'สรีรวิทยา รวมถึงจิตสรีรวิทยา'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={6}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'เทคโนโลยี'}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ชีวภาพทางด้านการแพทย์'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การจัดการเซลล์-เนื้อเยื่อ อวัยวะหรือร่างกาย (การสืบพันธุ์โดยวิธีช่วย)'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วัสดุชีวภาพ (ที่เกี่ยวข้องกับการปลูกถ่ายทางการแพทย์)'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เทคโนโลยีชีวภาพที่เกี่ยวกับสุขภาพ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เทคโนโลยีเกี่ยวกับการระบุการทําหน้าที่ของ DNA รวมถึง การรักษาทางยีนส์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'จริยธรรมที่เกี่ยวกับเทคโนโลยีชีวภาพทางการแพทย์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิชาอื่นๆ ที่ใกล้เคียงกัน'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={7}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'วิทยาศาสตร์สุขภาพ'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การใช้สารในทางที่ผิด'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'จริยธรรมทางการแพทย์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ผลทางการเมืองและสังคมของ การวิจัยทางการแพทย์ชีวภาพ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิชาและงานบริการดูแลสุขภาพ-รวมการบริหารในโรงพยาบาล'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิชาว่าด้วยการบําบัดรักษาเนื้องอกทางจิตวิทยา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การพยาบาล'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-blank" />
              </td>
            </tr>
            <tr>
              <td rowSpan={8}>
                <p className="gen-p gen-blank" />
              </td>
              <td rowSpan={5}>
                <p className="gen-p gen-blank" />
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'โภชนาการ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'สาธารณสุขศาสตร์และอนามัยสิ่งแวดล้อม'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เวชศาสตร์เขตร้อน'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'อนามัยในอาชีพ รวมถึงวิทยาศาสตร์การกีฬา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ชีวเวชศาสตร์สังคม รวมถึง อนามัยทางเพศ'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={3}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'วิทยาศาสตร์ทางการแพทย์อื่นๆ'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'นิติวิทยาศาสตร์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'นิติเวช'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิชาอื่นๆ ที่ใกล้เคียงกัน'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={21}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'วิทยาศาสตร์ธรรมชาติ'}</p>
              </td>
              <td rowSpan={3}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'คณิตศาสตร์'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'คณิตศาสตร์ประยุกต์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ทฤษฎีทางคณิตศาสตร์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'สถิติและความน่าจะเป็น'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={3}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'คอมพิวเตอร์และสารสนเทศศาสตร์ (เฉพาะซอฟต์แวร์)'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ชีว-สารสนเทศศาสตร์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิทยาการคอมพิวเตอร์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิทยาการสารสนเทศ'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={8}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'วิทยาศาสตร์เคมี'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'คอลลอยด์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เคมีฟิสิกส์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เคมีวิเคราะห์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เคมีอนินทรีย์ และเคมีนิวเคลียร์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เคมีอินทรีย์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิชาเคมีอื่นๆ ที่เกี่ยวข้อง'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'พอลิเมอร์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เคมีอิเล็กทรอนิกส์'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={7}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'วิทยาศาสตร์ชีววิทยา'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'กีฏวิทยา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'จุลชีววิทยา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ชีวเคมีและชีววิทยาโมเลกุล'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ชีวฟิสิกส'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เซลล์วิทยา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'พฤกษศาสตร์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-blank" />
              </td>
            </tr>
            <tr>
              <td rowSpan={26}>
                <p className="gen-p gen-blank" />
              </td>
              <td rowSpan={7}>
                <p className="gen-p gen-blank" />
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'พันธุศาสตร์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิชาอื่นๆ ที่ใกล้เคียงกัน'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ไวรัสวิทยา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'สัตววิทยา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เห็ดราวิทยา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'แบคทีเรียวิทยา จุลชีววิทยา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ชีววิทยาทางทะเล'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={9}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'วิทยาศาสตร์ฟิสิกส์'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การควบแน่น ภาวะตัวนํายิ่งยวด'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การแผ่รังสี'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การสะท้อนของแม่เหล็กเกี่ยวกับเสียงอื่นๆ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ดาราศาสตร์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'นิวเคลียร์ฟิสิกส์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ฟิสิกส์เกี่ยวกับอะตอม-ปรมาณู'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'โมเลกุลและเคมีฟิสิกส์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ทัศนศาสตร์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิชาฟิสิกส์อื่นๆ ที่ใกล้เคียงกัน'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={9}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'วิทยาศาสตร์สิ่งแวดล้อม'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ทรัพยากรน้ำ และที่เกี่ยวข้องกับ สิ่งแวดล้อมอื่นๆ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ธรณีฟิสิกส์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ปฐพีเคมี'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ฟอสซิล'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ภูมิศาสตร์กายภาพและวิชา เกี่ยวกับแร่'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ภูมิศาสตร์ทางทะเล สมุทรศาสตร์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิทยาศาสตร์ ด้านพื้นดิน-ธรณีวิทยา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'อุทกศาสตร์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'อุตุนิยมวิทยา วิทยาศาสตร์ด้านบรรยากาศ-ภูมิอากาศ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'วิทยาศาสตร์ธรรมชาติอื่นๆ'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิชาที่ใกล้เคียงกันอื่นๆ'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={2}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'วิศวกรรมศาสตร์และเทคโนโลยี'}</p>
              </td>
              <td rowSpan={2}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'เทคโนโลยี'}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ชีวภาพสิ่งแวดล้อม'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การรักษาและการวินิจฉัยโรค ทางด้านชีวภาพ (DNA chips และอุปกรณ์ตรวจจับทางชีวภาพใน การจัดการสิ่งแวดล้อม)'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-blank" />
              </td>
            </tr>
            <tr>
              <td rowSpan={30}>
                <p className="gen-p gen-blank" />
              </td>
              <td rowSpan={3}>
                <p className="gen-p gen-blank" />
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'จริยธรรมกับเทคโนโลยีชีวภาพ สิ่งแวดล้อม'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เทคโนโลยีชีวภาพสิ่งแวดล้อม'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'อื่นๆ ที่เกี่ยวข้อง'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={8}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'เทคโนโลยี'}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ชีวภาพอุตสาหกรรม'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'กระบวนการทางชีวภาพ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การหมักชีวภาพ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เคมีภัณฑ์จากชีวภาพ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เชื้อเพลิงชีวภาพ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เทคโนโลยีการแปรรูปทางชีวภาพ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เทคโนโลยีเกี่ยวกับชีวภาพอุตสาหกรรม'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'พลาสติกชีวภาพ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิชาอื่นๆ ที่เกี่ยวข้อง'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={2}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'นาโนเทคโนโลยี'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วัสดุนาโน-การผลิตและคุณสมบัติ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'กรรมวิธีทางนาโนเทคโนโลยี'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={2}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'วิศวกรรมการแพทย์'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เทคโนโลยีห้องปฏิบัติการทาง การแพทย์วินิจฉัยโรค'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิศวกรรมที่เกี่ยวข้องทางการแพทย์'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={4}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'วิศวกรรมเคมี'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิศวกรรมว่าด้วยกระบวนการทางเคมี- เคมีภัณฑ์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'อุตสาหกรรมเคมี'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิศวกรรมด้านพืช และผลิตภัณฑ์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิชาอื่นๆ ที่ใกล้เคียงกัน'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={6}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'วิศวกรรม'}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'เครื่องกล'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'กลศาสตร์ ประยุกต์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การสร้างยานอวกาศ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เครื่องกลโรงงาน'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เทอร์โมไดนามิกส์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิศวกรรมด้านเสียง และวิชาอื่นๆ ที่ใกล้เคียง'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิศวกรรมนิวเคลียร์'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={5}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'วิศวกรรมไฟฟ้าอิเล็กทรอนิกส์และสารสนเทศ'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การผลิตด้วยเครื่องจักรและระบบควบคุม และวิชาอื่นๆ ที่ใกล้เคียงกัน'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การออกแบบหุ่นยนต์และการ ควบคุมแบบอัตโนมัติ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เทคโนโลยีการสื่อสารโทรคมนาคม'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิชาการบิน'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-blank" />
              </td>
            </tr>
            <tr>
              <td rowSpan={18}>
                <p className="gen-p gen-blank" />
              </td>
              <td>
                <p className="gen-p gen-blank" />
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ฮาร์ดว์และการพัฒนาฮาร์ดแวร์'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={6}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'วิศวกรรมโยธา'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิศวกรรมการขนส่ง'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิศวกรรมด้านการก่อสร้าง'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิศวกรรมด้านโครงสร้างและ เทศบาลนคร'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิศวกรรมด้านสถาปัตยกรรม'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิศวกรรมและวิทยาศาสตร์ด้านอาคาร'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิชาอื่นๆ ที่ใกล้เคียงกัน'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={7}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'วิศวกรรม'}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'โลหการและวัสดุ'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การเคลือบและฟิล์ม'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เซรามิก'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เทคโนโลยีสิ่งทอ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'พลาสติกเสริมความเหนียว'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'โลหะและวัสดุ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วัสดุหลากองค์ประกอบอื่นๆ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'อื่นๆ ที่เกี่ยวข้อง ยกเว้น วัสดุชีวภาพ จัดอยู่ในเทคโนฯ ชีวภาพอุตสาหกรรม'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={2}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'วิศวกรรมสิ่งแวดล้อม'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิศวกรรมที่เกี่ยวกับพื้นดิน-เหมืองแร่-การปรับแต่งแร่-ปิโตรเลียม-พลังงานและเชื้อเพลิง'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'อื่นๆ ที่เกี่ยวข้อง'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={2}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'วิศวกรรม'}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ศาสตร์และเทคโนโลยีอื่น ๆ'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิศวกรรมและเทคโนโลยีอุบัติใหม่อื่นๆ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'อาหารและเครื่องดื่ม-เทคโนโลยีการผลิตอาหารเทคโนโลยีเฉพาะของ สาขาสหวิชาการ'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={8}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'สังคมศาสตร์'}</p>
              </td>
              <td rowSpan={2}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'จิตวิทยา'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'จิตวิทยา รวมทั้งความสัมพันธ์ระหว่างมนุษย์-เครื่องจักร'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'จิตวิทยาเฉพาะด้าน รวมถึงการบําบัดเพื่อการเรียนรู้ การพูด การได้ยิน การมองเห็นและความพิการทางกายภาพและจิตอื่นๆ'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={4}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'นิติศาสตร์'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ทัณฑวิทยา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ศาสตร์ว่าด้วยกฎหมาย'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'อาชญาวิทยา'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'อื่นๆ ที่เกี่ยวข้อง'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={2}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'นิเทศศาสตร์และสื่อสารมวลชน'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'บรรณารักษ์ศาสตร์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-blank" />
              </td>
            </tr>
            <tr>
              <td rowSpan={19}>
                <p className="gen-p gen-blank" />
              </td>
              <td rowSpan={3}>
                <p className="gen-p gen-blank" />
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วารสารศาสตร์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'สารสนเทศศาสตร์ เฉพาะทางสังคม'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การสื่อสารอื่นๆ วิชาการทางสังคมศาสตร์อื่นๆ และศาสตร์ที่เกี่ยวข้องอื่น ๆ'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={3}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ภูมิศาสตร์ทางสังคมและเศรษฐกิจ'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การวางผังเมืองและชนบท'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ภูมิศาสตร์ทางสังคมวัฒนธรรม และทางเศรษฐกิจ'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'อื่นๆ ที่เกี่ยวข้อง'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={3}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รัฐศาสตร์'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ทฤษฎีองค์กร'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'รัฐประศาสนศาสตร์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ศาสตร์ว่าด้วยการปกครอง'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={3}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ศึกษาศาสตร์'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'การศึกษาทั่วไป รวมทั้งการฝึกอบรม'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิชาการสอน แบบวิภาษวิธีการศึกษาเฉพาะด้าน (ผู้ที่มีความสามารถพิเศษ ผู้ที่พิการด้านการเรียนรู้)'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วิชาอื่นๆ ที่เกี่ยวข้อง'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={2}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'เศรษฐศาสตร์'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'เศรษฐมิติ ศาสตร์ที่ว่าด้วยเศรษฐกิจ และแรงงานสัมพันธ์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ธุรกิจและการจัดการ และที่เกี่ยวข้องอื่นๆ'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={3}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'สังคมศาสตร์'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'ประชากรศาสตร์'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'หัวข้อทางด้านสังคม (สตรีและเพศศึกษาครอบครัวงานสังคม)'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'มานุษยวิทยา สังคมและวัฒนธรรมและชาติพันธุ์วิทยา'}</p>
              </td>
            </tr>
            <tr>
              <td rowSpan={2}>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'สังคมศาสตร์อื่นๆ'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'กิจกรรมทางวิทยาศาสตร์และเทคโนโลยี เช่น สหสาขาวิชาการ ระเบียบวิธีและประวัติศาสตร์ ที่เกี่ยวข้องกับวิชาในกลุ่มนี้'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'อื่นๆ ที่เกี่ยวข้อง'}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'อื่นๆ'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'อื่นๆ'}</p>
              </td>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'อื่นๆ'}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="31" data-pi="1803" className="gen-p gen-blank" style={{ lineHeight: '1.44', fontSize: '16pt' }} />
        <p data-wp="31" data-pi="1804" className="gen-p gen-blank" style={{ lineHeight: '1.44', fontSize: '16pt' }} />
        <p data-wp="31" data-pi="1805" className="gen-p" style={{ lineHeight: '1.44', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'5. ผลผลิต อยู่ระหว่างการปรับปรุงให้สอดคล้องกับมาตรฐานตัวชี้วัดภายใต้แผนด้าน ววน. ปี 2571-2575'}</span></p>
        <p data-wp="31" data-section-end="1" data-pi="1806" className="gen-p" style={{ lineHeight: '1.44', fontSize: '16pt', fontWeight: 700 }}><span style={{ color: '#ee0000' }}>{'6. ผลลัพธ์ อยู่ระหว่างการปรับปรุงให้สอดคล้องกับมาตรฐานตัวชี้วัดภายใต้แผนด้าน ววน. ปี 2571-2575'}</span></p>
        <p data-wp="32" data-pi="1807" className="gen-p" style={{ lineHeight: '1.44', fontSize: '16pt', fontWeight: 700 }}>{'7. ระดับความพร้อมทางเทคโนโลยี (Technology Readiness Level: TRL) มีรายละเอียด ดังนี้'}</p>
        <table data-wp="32" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '100%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontWeight: 700, color: '#44546a' }}>{'TRL 1:'}</span><span style={{ color: '#44546a' }}>{' หลักการพื้นฐานได้รับการพิจารณาและมีการรายงาน (Basic principles observed and reported) '}</span></p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontWeight: 700, color: '#44546a' }}>{'TRL 2:'}</span><span style={{ color: '#44546a' }}>{' มีการสร้างแนวคิดด้านเทคโนโลยีและ / หรือ การประยุกต์ใช้ (Concept and/or application formulated) '}</span></p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontWeight: 700, color: '#44546a' }}>{'TRL 3:'}</span><span style={{ color: '#44546a' }}>{' แนวคิดได้ถูกสาธิตด้วยการวิเคราะห์หรือด้วย การทดลอง (Concepts demonstrated analytically or experimentally) '}</span></p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontWeight: 700, color: '#44546a' }}>{'TRL 4:'}</span><span style={{ color: '#44546a' }}>{' องค์ประกอบที่สำคัญ ได้ถูกสาธิตในระดับ ห้องปฏิบัติการแล้ว (Key elements demonstrated in laboratory environment) '}</span></p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontWeight: 700, color: '#44546a' }}>{'TRL 5:'}</span><span style={{ color: '#44546a' }}>{' องค์ประกอบที่สำคัญ ได้ถูกสาธิตในสภาวะ แวดล้อมที่เกี่ยวข้อง (Key elements demonstrated in relevant environments)'}</span></p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontWeight: 700, color: '#44546a' }}>{'TRL 6:'}</span><span style={{ color: '#44546a' }}>{' ตัวแทนสิ่งที่จะส่งมอบ ได้ถูกสาธิตในสภาวะที่ เกี่ยวข้อง (Representative of the deliverable demonstrated in relevant environments) '}</span></p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontWeight: 700, color: '#44546a' }}>{'TRL 7:'}</span><span style={{ color: '#44546a' }}>{' ผลของการพัฒนาขั้นสุดท้าย ได้ถูกสาธิตใน สภาวะทำงานจริง\n(Final development version of the deliverable demonstrated in operational environment) '}</span></p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontWeight: 700, color: '#44546a' }}>{'TRL 8:'}</span><span style={{ color: '#44546a' }}>{' สิ่งที่ส่งมอบจริง ได้ผ่านการทดสอบและ สาธิต ('}</span>{'Actual deliverable qualified through test and demonstration'}<span style={{ color: '#44546a' }}>{') '}</span></p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontWeight: 700, color: '#44546a' }}>{'TRL 9:'}</span><span style={{ color: '#44546a' }}>{' การใช้งานของสิ่งที่ส่งมอบ (Operational use of deliverable)'}</span></p>
              </th>
            </tr>
          </tbody>
        </table>
        <p data-wp="32" data-pi="1817" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="32" data-pi="1818" className="gen-p" style={{ lineHeight: '1.44', fontSize: '16pt', fontWeight: 700 }}>{'8. ระดับความพร้อมทางสังคม (Societal Readiness Level: SRL) มีรายละเอียด ดังนี้ '}</p>
        <table data-wp="32" data-section-end="1" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '100%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontWeight: 700, color: '#44546a' }}>{'SRL 1:'}</span><span style={{ color: '#44546a' }}>{' การวิเคราะห์ปัญหาและกำหนดความพร้อมของความรู้และเทคโนโลยีทางด้านสังคมที่มี (Identifying problems and identifying societal readiness) '}</span></p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontWeight: 700, color: '#44546a' }}>{'SRL 2:'}</span><span style={{ color: '#44546a' }}>{' การกำหนดปัญหา การเสนอแนวคิดในการพัฒนาหรือการแก้ปัญหาและ คาดการณ์ ผลกระทบที่อาจเกิดขึ้น และระบุผู้มีส่วนได้ส่วนเสียที่เกี่ยวข้อง ในโครงการ (Formulation of problem, proposed solution(s) and potential impact, expected societal readiness; identifying relevant stakeholders for the project.) '}</span></p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontWeight: 700, color: '#44546a' }}>{'SRL 3:'}</span><span style={{ color: '#44546a' }}>{' ศึกษา วิจัย ทดสอบแนวทางการพัฒนาหรือแก้ปัญหาที่กำหนดขึ้นร่วมกับ ผู้มีส่วนได้ส่วนเสียที่เกี่ยวข้อง (Initial testing of proposed solution(s) together with relevant stakeholders) '}</span></p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontWeight: 700, color: '#44546a' }}>{'SRL 4:'}</span><span style={{ color: '#44546a' }}>{' ตรวจสอบแนวทางการแก้ปัญหาโดยการทดสอบในพื้นที่นำร่องเพื่อยืนยัน ผลกระทบตามที่คาดว่าจะเกิดขึ้น และดูความพร้อมขององค์ความรู้และ เทคโนโลยี (Problem validated through pilot testing in relevant environment to substantiate Proposed impact and societal readiness) '}</span></p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontWeight: 700, color: '#44546a' }}>{'SRL 5:'}</span><span style={{ color: '#44546a' }}>{' แนวทางการแก้ปัญหาได้รับการตรวจสอบ ถูกนำเสนอแก่ผู้มีส่วนได้ส่วนเสีย ที่เกี่ยวข้อง area (Proposed solution(s) validated, now by relevant stakeholders in the area) '}</span></p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontWeight: 700, color: '#44546a' }}>{'SRL 6:'}</span><span style={{ color: '#44546a' }}>{' ผลการศึกษานำไปประยุกต์ใช้ในสิ่งแวดล้อมอื่น และดำเนินการกับผู้มีส่วนได้ ส่วนเสียที่เกี่ยวข้องเพื่อให้ได้ข้อเสนอแนะเบื้องต้นเพื่อให้เกิดผลกระทบ ที่เป็นไปได้ (Solution (s) demonstrated in relevant environment and in co-operation with relevant stakeholders to gain initial feedback on potential impact) '}</span></p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontWeight: 700, color: '#44546a' }}>{'SRL 7:'}</span><span style={{ color: '#44546a' }}>{' การปรับปรุงโครงการ และ/หรือแนวทางการพัฒนา การแก้ปัญหารวมถึงการทดสอบแนวทางการพัฒนาการแก้ปัญหาใหม่ในสภาพแวดล้อมที่เกี่ยวข้อง กับผู้มีส่วนได้ส่วนเสีย (Refinement of project and / or solution and, if needed, retesting in relevant environment with relevant stakeholders) '}</span></p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontWeight: 700, color: '#44546a' }}>{'SRL 8:'}</span><span style={{ color: '#44546a' }}>{' เสนอแนวทางการพัฒนา การแก้ปัญหาในรูปแบบแผนการดำเนินงานที่สมบูรณ์และได้รับการยอมรับ (Proposed solution(s) as well as a plan for societal adaptation complete and qualified) '}</span></p>
              </th>
            </tr>
            <tr>
              <th>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}><span style={{ fontWeight: 700, color: '#44546a' }}>{'SRL 9:'}</span><span style={{ color: '#44546a' }}>{' แนวทางการพัฒนาและการแก้ปัญหาของโครงการได้รับการยอมรับและ สามารถนำไปประยุกต์ใช้ได้กับสิ่งแวดล้อมอื่นๆ (Actual project solution (s) proven in relevant environment'}</span><span style={{ fontSize: '11pt', color: '#44546a' }}>{') '}</span></p>
              </th>
            </tr>
          </tbody>
        </table>
        <p data-wp="33" data-pi="1828" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="33" data-pi="1829" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
      </div>
    </>
  )
}

export default Sawapo01ProposalFF
