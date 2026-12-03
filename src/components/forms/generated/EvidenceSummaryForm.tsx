import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * แบบฟอร์มสรุปหลักฐาน/เอกสาร ประกอบการนำส่งผลผลิต
 *
 * สร้างจากไฟล์ แบบฟอร์มสรุปหลักฐาน-เอกสาร ประกอบการนำส่งผลผลิต.docx ของ สวพ. โดยตรง
 * กระดาษ 21x29.7cm ขอบ บน1.75cm ขวา2.54cm ล่าง2.54cm ซ้าย2.54cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21cm', '29.7cm', '1.75cm', '2.54cm', '2.54cm', '2.54cm', '14pt')

function EvidenceSummaryForm(props: PaperFormProps) {
  const { fill } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <p data-wp="1" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.44', fontSize: '36pt' }} />
        <p data-wp="1" className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.44', fontSize: '36pt', fontWeight: 700 }}>{'แบบฟอร์มสรุปหลักฐาน/เอกสาร'}</p>
        <p data-wp="1" className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.44', fontSize: '36pt', fontWeight: 700 }}>{'ประกอบการนำส่งผลผลิต'}</p>
        <p data-wp="1" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.44', fontSize: '36pt' }} />
        <p data-wp="1" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="2" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'1. กำลังคน หรือหน่วยงาน ที่ได้รับการพัฒนาทักษะ'}</p>
        <p data-wp="2" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'นิยาม: กำลังคนหรือหน่วยงานเป้าหมายที่ได้รับการพัฒนาจากโครงการ ววน. โดยนับเฉพาะคนหรือหน่วยงานที่เป็นเป้าหมายของโครงการนั้นๆ ซึ่งอาจเป็นโครงการในรูปแบบทุนการศึกษา การฝึกอบรมเพื่อเพิ่มทักษะ หรือการดำเนินการในรูปแบบอื่นที่ระบุไว้ในโครงการ'}</p>
        <p data-wp="2" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'1.1 นิสิต/นักศึกษาระดับปริญญาตรี'}</p>
        <p data-wp="2" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: นักศึกษาที่เข้ามาช่วยงานวิจัย โดยไม่จำเป็นต้องจบการศึกษา'}</p>
        <p data-wp="2" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'จำนวน '}{fill('f000', '1.58cm')}{' คน'}</p>
        <table data-wp="2" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '12.26%' }} />
            <col style={{ width: '26.17%' }} />
            <col style={{ width: '61.57%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ลำดับ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'รหัสนักศึกษา'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อ-สกุล'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c000', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c001', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c002', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c003', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c004', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c005', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c006', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c007', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c008', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="2" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ color: '#ff0000' }}>{'หมายเหตุ: กรณีที่เป็นนักศึกษาต่างสถาบันกับหัวหน้าโครงการวิจัย ขอให้ระบุสังกัดของนิสิต/นักศึกษาด้วย'}</span></p>
        <p data-wp="2" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="2" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'ทักษะที่ได้รับการพัฒนาจากโครงการวิจัย: อธิบายทักษะที่กลุ่มนักศึกษาได้รับการฝึกฝนจากโครงการวิจัยนี้โดยสังเขป'}</p>
        <p data-wp="2" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: นักศึกษาได้รับการพัฒนาด้านระเบียบวิธีวิจัย การนำแนวคิดทฤษฎีทางการบัญชี มากำหนดตัวแปร สร้างตัวชี้วัด การวิเคราะห์ผล และแนวทางการนำองค์ความรู้ไปใช้ประโยชน์ต่อการบริหารจัดการองค์กร สามารถนำองค์ความรู้และทักษะที่ได้ไปเสนอแนะให้กับผู้บริหารหน่วยงานเพื่อการนำไปใช้ประโยชน์ได้อย่างชัดเจน รวมถึงนำทักษะไปประยุกต์ใช้ให้เหมาะกับบริบทของหน่วยงาน ซึ่งจะช่วยให้การบริหารจัดการ วางแผน ตัดสินใจ เกิดความแม่นยำมากยิ่งขึ้น'}</p>
        <p data-wp="2" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="3" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'1.2 นิสิต/นักศึกษาระดับปริญญาโท'}</p>
        <p data-wp="3" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: นักศึกษาที่เข้ามาช่วยงานวิจัย โดยไม่จำเป็นต้องจบการศึกษา'}</p>
        <p data-wp="3" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'จำนวน '}{fill('f001', '1.58cm')}{' คน'}</p>
        <table data-wp="3" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '12.26%' }} />
            <col style={{ width: '26.17%' }} />
            <col style={{ width: '61.57%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ลำดับ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'รหัสนักศึกษา'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อ-สกุล'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c009', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c010', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c011', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c012', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c013', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c014', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c015', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c016', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c017', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="3" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ color: '#ff0000' }}>{'หมายเหตุ: กรณีที่เป็นนักศึกษาต่างสถาบันกับหัวหน้าโครงการวิจัย ขอให้ระบุสังกัดของนิสิต/นักศึกษาด้วย'}</span></p>
        <p data-wp="3" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="3" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'ทักษะที่ได้รับการพัฒนาจากโครงการวิจัย: อธิบายทักษะที่กลุ่มนักศึกษาได้รับการฝึกฝนจากโครงการวิจัยนี้โดยสังเขป'}</p>
        <p data-wp="3" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: นักศึกษาระดับปริญญาโทได้รับการพัฒนาทักษะเสริมสร้างสมรรถนะในการเป็นผู้ประกอบการ และต่อยอดในการทำธุรกิจ รวมทั้งมีการบูณาการร่วมกับรายวิชา การเป็นผู้ประกอบการ โดยได้รับการฝึกทักษะเพิ่มเติมในการเขียนแผนธุรกิจ และ Business Model Canvas ซึ่งส่งผลให้นักศึกษาได้รับทุนจากธนาคารออมสินในการดำเนินธุรกิจจริงภายใต้โครงการ Smart Startup Company by GSB Startup'}</p>
        <p data-wp="3" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="4" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'1.3 นิสิต/นักศึกษาระดับปริญญาเอก'}</p>
        <p data-wp="4" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: นักศึกษาที่เข้ามาช่วยงานวิจัย โดยไม่จำเป็นต้องจบการศึกษา'}</p>
        <p data-wp="4" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'จำนวน '}{fill('f002', '1.58cm')}{' คน'}</p>
        <table data-wp="4" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '12.26%' }} />
            <col style={{ width: '26.17%' }} />
            <col style={{ width: '61.57%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ลำดับ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'รหัสนักศึกษา'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อ-สกุล'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c018', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c019', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c020', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c021', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c022', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c023', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c024', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c025', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c026', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="4" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ color: '#ff0000' }}>{'หมายเหตุ: กรณีที่เป็นนักศึกษาต่างสถาบันกับหัวหน้าโครงการวิจัย ขอให้ระบุสังกัดของนิสิต/นักศึกษาด้วย'}</span></p>
        <p data-wp="4" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="4" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'ทักษะที่ได้รับการพัฒนาจากโครงการวิจัย: อธิบายทักษะที่กลุ่มนักศึกษาได้รับการฝึกฝนจากโครงการวิจัยนี้โดยสังเขป'}</p>
        <p data-wp="4" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: นักศึกษาระดับปริญญาเอกได้ฝึกทักษะด้านการพัฒนาระบบนำส่ง siRNA และการศึกษาฤทธิ์ต้านมะเร็งของสารสกัดมะพร้าวทะเลทราย ทั้งในแง่ของการร่วมออกแบบการทดลอง การกำกับดูแลการทดลอง การวิเคราะห์ข้อมูล การเตรียมข้อมูลให้อยู่ในระดับคุณภาพที่พร้อมสำหรับการตีพิมพ์เผยแพร่ นอกจากนี้ นักศึกษายังมีส่วนร่วมในการเขียนบทความวิจัย จนได้รับการระบุชื่อเป็นผู้นิพนธ์ร่วม (first author) ในผลงานที่ได้รับการตีพิมพ์ในวารสารระดับนานาชาติที่จัดอยู่ในกลุ่ม SCOPUS Q2 (วารสาร Acta Pharmaceutica)'}<span style={{ fontWeight: 700 }}>{' '}</span></p>
        <p data-wp="4" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="5" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'1.4 นักวิจัยหน่วยงานรัฐ'}</p>
        <p data-wp="5" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: นักวิจัยร่วมที่มีส่วนร่วมในกระบวนการวิจัย และสังกัดหน่วยงานรัฐ ได้แก่ สถาบันวิจัย และกรม/กองต่างๆ ในสังกัดของกระทรวง รวมถึงหน่วยงานภาครัฐระดับท้องถิ่น (อบต. อบจ. เป็นต้น)'}</p>
        <p data-wp="5" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'จำนวน '}{fill('f003', '1.58cm')}{' คน'}</p>
        <table data-wp="5" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '12.26%' }} />
            <col style={{ width: '47.72%' }} />
            <col style={{ width: '40.02%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ลำดับ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อ-สกุล'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'สังกัด'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c027', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c028', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c029', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c030', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c031', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c032', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c033', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c034', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c035', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="5" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="5" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'ทักษะที่ได้รับการพัฒนาจากโครงการวิจัย: อธิบายทักษะที่กลุ่มนักวิจัยได้รับการฝึกฝนจากโครงการวิจัยนี้โดยสังเขป'}</p>
        <p data-wp="5" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: นักวิจัยของโครงการได้รับการฝึกฝนและเพิ่มทักษะ ในการวิเคราะห์ไมโครพลาสติกในตัวอย่างสิ่งแวดล้อมและตัวอย่างชีวภาพ โดยนักวิจัยได้เรียนรู้การใช้เครื่องมือวิเคราะห์ขั้นสูง เช่น FTIR (Fourier-Transform Infrared Spectroscopy) หรือ Raman Spectroscopy เพื่อช่วยในการระบุชนิดของพลาสติกและศึกษาความสัมพันธ์ระหว่างไมโคร\nพลาสติกกับผลกระทบที่มีต่อสิ่งแวดล้อมและสิ่งมีชีวิต ทำให้ผ่านการประเมินและบรรจุเป็นนักวิจัยประจำของสาขาพิษวิทยาสิ่งแวดล้อม สถาบันXXXXX '}</p>
        <p data-wp="5" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="6" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'1.5 นักวิจัยภาคเอกชน'}</p>
        <p data-wp="6" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: นักวิจัยที่มาจากบริษัท รวมถึงภาคการผลิต การตลาด และภาคบริการ ที่เข้ามามีส่วนร่วมในการวิจัย'}</p>
        <p data-wp="6" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'จำนวน '}{fill('f004', '1.58cm')}{' คน'}</p>
        <table data-wp="6" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '12.26%' }} />
            <col style={{ width: '47.72%' }} />
            <col style={{ width: '40.02%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ลำดับ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อ-สกุล'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'สังกัด'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c036', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c037', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c038', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c039', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c040', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c041', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c042', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c043', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c044', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="6" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="6" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'ทักษะที่ได้รับการพัฒนาจากโครงการวิจัย: อธิบายทักษะที่กลุ่มนักวิจัยได้รับการฝึกฝนจากโครงการวิจัยนี้โดยสังเขป'}</p>
        <p data-wp="6" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: นักวิจัยจากภาคเอกชนสามารถนำกระบวนการวิจัยและการพัฒนานวัตกรรมด้านการเชื่อมต่อระหว่างสัญญาณทางร่างกายกับคอมพิวเตอร์ไปศึกษาและประยุกต์ใช้ในด้านอื่นๆ นอกเหนือจากการตรวจจับสัญญาณการเคลื่อนไหวของกล้ามเนื้อขา เพื่อช่วยเหลือผู้พิการอวัยวะส่วนอื่น หรือผู้ป่วยกล้ามเนื้ออ่อนแรง หรือผู้ที่มีความบกพร่องทางกล้ามเนื้อในส่วนต่างๆ ของร่างกาย โดยนวัตกรรมนี้สามารถต่อยอดไปสู่การพัฒนาเทคโนโลยีเพื่อการฟื้นฟู และมีศักยภาพในการนำไปใช้ในเชิงพาณิชย์ เพื่อเป็นประโยชน์ในวงกว้างแก่ผู้ป่วย'}</p>
        <p data-wp="6" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="7" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'1.6 ชุมชนท้องถิ่น/ประชาสังคม'}</p>
        <p data-wp="7" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: ชุมชนท้องถิ่น/ประชาสังคม ได้แก่ นักวิจัยชาวบ้าน ปราชญ์ชาวบ้าน ผู้นำชุมชน ที่เข้ามามีส่วนร่วมในโครงการ ววน.'}</p>
        <p data-wp="7" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'จำนวน '}{fill('f005', '1.58cm')}{' คน'}</p>
        <table data-wp="7" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '12.26%' }} />
            <col style={{ width: '47.72%' }} />
            <col style={{ width: '40.02%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ลำดับ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อ-สกุล'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'สังกัด/พื้นที่ของชุมชน'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c045', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c046', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c047', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c048', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c049', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c050', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c051', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c052', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c053', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="7" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="7" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'ทักษะที่ได้รับการพัฒนาจากโครงการวิจัย: อธิบายทักษะที่กลุ่มนักวิจัยได้รับการฝึกฝนจากโครงการวิจัยนี้โดยสังเขป'}</p>
        <p data-wp="7" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: นักวิจัยชุมชนท้องถิ่นที่เข้ามามีส่วนร่วมในโครงการ ได้รับการถ่ายทอดองค์ความรู้และพัฒนาทักษะเกี่ยวกับเทคนิคการเพาะเลี้ยงกล้าไม้สำหรับฟื้นฟูระบบนิเวศในพื้นที่ป่าเสื่อมสภาพ ซึ่งทำให้สามารถนำความรู้และทักษะนี้ไปใช้ในการฟื้นฟูป่า และยังสามารถถ่ายทอดความรู้และทักษะดังกล่าวให้กับคนในชุมชน ช่วยเพิ่มความหลากหลายทางชีวภาพและสร้างแหล่งอาหารให้กับชุมชนในพื้นที่ป่าเสื่อมสภาพได้ต่อไป'}</p>
        <p data-wp="7" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="8" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'1.7 นักวิจัยอิสระ (ไม่มีสังกัด)'}</p>
        <p data-wp="8" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: นักวิจัยที่นอกเหนือจากประเภทผลผลิต 1.4-1.6'}</p>
        <p data-wp="8" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'จำนวน '}{fill('f006', '1.58cm')}{' คน'}</p>
        <table data-wp="8" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '12.26%' }} />
            <col style={{ width: '47.72%' }} />
            <col style={{ width: '40.02%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ลำดับ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อ-สกุล'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'สังกัด'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c054', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c055', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c056', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c057', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c058', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c059', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c060', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c061', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c062', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="8" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="8" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'ทักษะที่ได้รับการพัฒนาจากโครงการวิจัย: อธิบายทักษะที่กลุ่มนักวิจัยได้รับการฝึกฝนจากโครงการวิจัยนี้โดยสังเขป'}</p>
        <p data-wp="8" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: นักวิชาการอิสระได้รับความรู้และพัฒนาทักษะเรื่องการตลาดออนไลน์ การสร้างสื่อประชาสัมพันธ์ผ่าน Social media และการพัฒนาบรรจุภัณฑ์แบบสร้างสรรค์สำหรับสินค้าชุมชน ส่งผลให้สามารถนำความรู้ที่ได้ไปประยุกต์ใช้ในการส่งเสริมสินค้าชุมชน เพิ่มความโดดเด่นและดึงดูดให้กับผลิตภัณฑ์ รวมถึงขยายโอกาสในการเข้าถึงตลาดที่กว้างขวางยิ่งขึ้น'}</p>
        <p data-wp="8" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="9" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'1.8 เด็กและเยาวชน อาชีวศึกษา และนิสิต/นักศึกษา'}</p>
        <p data-wp="9" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม:'}{fill('g000', '1.27cm')}{'- เด็ก หมายถึง บุคคลที่มีอายุ ไม่เกิน 15 ปีบริบูรณ์'}</p>
        <p data-wp="9" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'- เยาวชน หมายถึง บุคคลที่มีอายุ 15 ปีบริบูรณ์ ขึ้นไป แต่ยังไม่ถึง 18 ปีบริบูรณ์'}</p>
        <p data-wp="9" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'- อาชีวศึกษา หมายถึง บุคคลที่เรียนต่อจากระดับมัธยมศึกษาตอนต้นหรือเทียบเท่าโดยมีหลักสูตรไม่เกิน 3 ปี หรืออยู่ในระดับเดียวกับมัธยมศึกษาตอนปลาย'}</p>
        <p data-wp="9" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'- นิสิต/นักศึกษา หมายถึง นิสิต/นักศึกษาที่ได้รับการพัฒนาทักษะที่เกี่ยวข้องกับประเด็นวิจัย เช่น ได้รับการอบรม'}</p>
        <p data-wp="9" className="gen-p" style={{ textIndent: '1.27cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'ทั้งนี้ เด็กและเยาวชน อาชีวศึกษา และนิสิต/นักศึกษา ข้างต้นต้องได้รับการพัฒนาทักษะที่เกี่ยวข้องกับประเด็นวิจัย เช่น ได้รับการอบรม'}</p>
        <p data-wp="9" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'จำนวน '}{fill('f007', '1.58cm')}{' คน'}</p>
        <table data-wp="9" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '13.06%' }} />
            <col style={{ width: '86.94%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ลำดับ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อ-สกุล'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c063', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c064', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c065', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c066', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c067', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c068', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="9" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="9" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ fontWeight: 700 }}>{'     ลงชื่อ '}</span>{'(สามารถลงนามด้วยลายมือชื่ออิเล็กทรอนิกส์ (e-Signature) ได้)'}<span style={{ fontWeight: 700 }}>{' '}</span>{fill('f008', '3.92cm')}</p>
        <p data-wp="9" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'    (หัวหน้าโครงการ)'}</p>
        <p data-wp="9" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ color: '#ff0000' }}>{'หมายเหตุ: กรณีที่จำนวนผู้เข้าร่วมอบรม มากกว่า 20 ท่าน ไม่ต้องระบุชื่อ-สกุล ในตารางข้างต้น ขอให้แนบใบลงทะเบียนผู้เข้าร่วมอบรม '}</span></p>
        <p data-wp="9" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="9" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'ทักษะที่ได้รับการพัฒนาจากโครงการวิจัย: อธิบายทักษะที่ได้รับการฝึกฝนจากโครงการวิจัยนี้โดยสังเขป'}</p>
        <p data-wp="9" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: นักศึกษาระดับอาชีวศึกษาทำการฝึกปฏิบัติงานจริง ในการใช้เครื่องพิมพ์สามมิติ (3D Printer) สำหรับการออกแบบและสร้างชิ้นงานในรูปแบบสามมิติ รวมทั้งอุปกรณ์ต่างๆ ในการออกแบบและสร้างชิ้นงานด้วยตนเอง โดยนักศึกษาจะได้รับการถ่ายทอดทักษะ และองค์ความรู้ทางเทคโนโลยีทั้งภาคทฤษฎีและภาคปฏิบัติ สามารถนำไปประยุกต์ใช้งานได้จริง'}</p>
        <p data-wp="9" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="9" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="10" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'1.9 ประชาชนทั่วไป'}</p>
        <p data-wp="10" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: สามัญชนทั่วไป ที่ไม่ใช่ข้าราชการหรือนักบวช หรือหมายถึง ผู้ที่ได้รับการยอมรับ อนุญาตให้ตั้งถิ่นฐานอาศัยอยู่ในรัฐ หรือประเทศนั้นๆ รวมทั้งผู้อพยพเข้ามาใหม่ ที่เข้ามาช่วย หรือมีส่วนร่วมในงานวิจัย'}</p>
        <p data-wp="10" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'จำนวน '}{fill('f009', '1.58cm')}{' คน'}</p>
        <table data-wp="10" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '13.06%' }} />
            <col style={{ width: '86.94%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ลำดับ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อ-สกุล'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c069', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c070', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c071', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c072', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c073', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c074', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="10" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="10" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ fontWeight: 700 }}>{'     ลงชื่อ '}</span>{'(สามารถลงนามด้วยลายมือชื่ออิเล็กทรอนิกส์ (e-Signature) ได้)'}<span style={{ fontWeight: 700 }}>{' '}</span>{fill('f010', '3.92cm')}</p>
        <p data-wp="10" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'    (หัวหน้าโครงการ)'}</p>
        <p data-wp="10" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ color: '#ff0000' }}>{'หมายเหตุ: กรณีที่จำนวนผู้เข้าร่วมอบรม มากกว่า 20 ท่าน ไม่ต้องระบุชื่อ-สกุล ในตารางข้างต้น ขอให้แนบใบลงทะเบียนผู้เข้าร่วมอบรม '}</span></p>
        <p data-wp="10" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="10" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'ทักษะที่ได้รับการพัฒนาจากโครงการวิจัย: อธิบายทักษะที่ได้รับการฝึกฝนจากโครงการวิจัยนี้โดยสังเขป'}</p>
        <p data-wp="10" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: สมาชิกกลุ่มช่างทอผ้าพื้นเมือง จาก 5 หมู่บ้าน ในพื้นที่อำเภอนาน้อย มีทักษะและองค์ความรู้ในการย้อมฝ้ายด้วยสีธรรมชาติและการทอผ้าลวดลายต้นแบบ 5 ลวดลาย ซึ่งนำไปสู่การพัฒนาผลิตภัณฑ์ของกลุ่มฯ ให้มีเอกลักษณ์เฉพาะตัว สร้างมูลค่าเพิ่มให้กับผลิตภัณฑ์ จนทำให้เกิดรายได้ที่เพิ่มขึ้น และสามารถต่อยอดขยายผลได้ในอนาคต'}</p>
        <p data-wp="10" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="11" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'1.10 ผู้สูงอายุ'}</p>
        <p data-wp="11" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: บุคคลที่มีอายุ 60 ปีบริบูรณ์ ขึ้นไป ที่มีส่วนร่วมในกระบวนการวิจัย'}</p>
        <p data-wp="11" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'จำนวน '}{fill('f011', '1.58cm')}{' คน'}</p>
        <table data-wp="11" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '13.06%' }} />
            <col style={{ width: '86.94%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ลำดับ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อ-สกุล'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c075', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c076', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c077', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c078', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c079', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c080', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="11" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="11" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ fontWeight: 700 }}>{'     ลงชื่อ '}</span>{'(สามารถลงนามด้วยลายมือชื่ออิเล็กทรอนิกส์ (e-Signature) ได้)'}<span style={{ fontWeight: 700 }}>{' '}</span>{fill('f012', '3.92cm')}</p>
        <p data-wp="11" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'    (หัวหน้าโครงการ)'}</p>
        <p data-wp="11" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ color: '#ff0000' }}>{'หมายเหตุ: กรณีที่จำนวนผู้เข้าร่วมอบรม มากกว่า 20 ท่าน ไม่ต้องระบุชื่อ-สกุล ในตารางข้างต้น ขอให้แนบใบลงทะเบียนผู้เข้าร่วมอบรม '}</span></p>
        <p data-wp="11" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="11" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'ทักษะที่ได้รับการพัฒนาจากโครงการวิจัย: อธิบายทักษะที่ได้รับการฝึกฝนจากโครงการวิจัยนี้โดยสังเขป'}</p>
        <p data-wp="11" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: โครงการได้จัดอบรมให้อาสาสมัครผู้สูงอายุ จำนวน 50 คน ทั้งในชุมชนเมืองและชุมชนชนบท ในหัวข้อ “รูปแบบการจัดการการดูแลตนเองสำหรับผู้สูงอายุ” โดยได้ทำการประเมินระดับคุณภาพชีวิต WHOQOL-BREF-THAI ก่อนนำรูปแบบการจัดการดังกล่าวไปทดลองใช้ ผลจากการเข้าร่วมโครงการ พบว่า ผู้สูงอายุมีระดับคุณภาพชีวิตที่ดีขึ้นทั้งทางด้านสุขภาพกายและจิตใจ มีความสัมพันธ์ที่ดีกับครอบครัวและชุมชน อีกทั้งยังรู้สึกถึงคุณค่าในตนเองที่ได้รับการดูแลอย่างต่อเนื่อง'}</p>
        <p data-wp="11" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="12" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'1.11 ผู้ด้อยโอกาสและเข้าไม่ถึงทรัพยากร'}</p>
        <p data-wp="12" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: บุคคลที่อยู่ในสภาวะยากลำบาก เนื่องจากประสบปัญหาต่างๆ มีชีวิตความเป็นอยู่ด้อยกว่าบุคคลปกติทั่วไป ขาดโอกาสหรือไม่มีโอกาสที่จะเข้าถึงทรัพยากรต่างๆ หรือบริการต่างๆ ของภาครัฐ รวมทั้งขาดการพัฒนา ทั้งทางร่างกาย สติปัญญา อารมณ์ สังคม และจิตใจ จำเป็นต้องได้รับความช่วยเหลือเป็นกรณีพิเศษ เพื่อให้มีชีวิตความเป็นอยู่ที่ดีขึ้น'}</p>
        <p data-wp="12" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'จำนวน '}{fill('f013', '1.58cm')}{' คน'}</p>
        <table data-wp="12" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '13.06%' }} />
            <col style={{ width: '86.94%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ลำดับ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อ-สกุล'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c081', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c082', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c083', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c084', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c085', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c086', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="12" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="12" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ fontWeight: 700 }}>{'     ลงชื่อ '}</span>{'(สามารถลงนามด้วยลายมือชื่ออิเล็กทรอนิกส์ (e-Signature) ได้)'}<span style={{ fontWeight: 700 }}>{' '}</span>{fill('f014', '3.92cm')}</p>
        <p data-wp="12" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'    (หัวหน้าโครงการ)'}</p>
        <p data-wp="12" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ color: '#ff0000' }}>{'หมายเหตุ: กรณีที่จำนวนผู้เข้าร่วมอบรม มากกว่า 20 ท่าน ไม่ต้องระบุชื่อ-สกุล ในตารางข้างต้น ขอให้แนบใบลงทะเบียนผู้เข้าร่วมอบรม '}</span></p>
        <p data-wp="12" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="12" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'ทักษะที่ได้รับการพัฒนาจากโครงการวิจัย: อธิบายทักษะที่ได้รับการฝึกฝนจากโครงการวิจัยนี้โดยสังเขป'}</p>
        <p data-wp="12" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: กลุ่มอาสาสมัครผู้พิการ ได้รับการฝึกฝนและพัฒนาทักษะอาชีพการเย็บผ้า ทำให้มีความเชี่ยวชาญในงานฝีมือและสามารถผลิตสินค้าที่มีคุณภาพได้ ช่วยสร้างโอกาสในการประกอบอาชีพ และเป็นแหล่งรายได้ที่มั่นคงสำหรับการเลี้ยงดูตนเอง นอกจากนี้ การมีอาชีพที่สร้างรายได้ยังช่วยเสริมสร้างความมั่นใจในตนเองและลดการพึ่งพาผู้อื่น ทำให้สามารถมีคุณภาพชีวิตที่ดีขึ้นและพึ่งพาตนเองได้ในระยะยาว'}</p>
        <p data-wp="12" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="13" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'1.12 แรงงาน'}</p>
        <p data-wp="13" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม:'}{fill('g001', '1.27cm')}{'- แรงงานภาคเกษตร คือ บุคคลผู้ประกอบอาชีพเกษตรกรรมเป็นหลัก หรืออาจเป็นกลุ่มเกษตรกร (จำนวนไม่น้อยกว่า 30 คน) และมีวัตถุประสงค์เพื่อช่วยเหลือซึ่งกันและกันในการประกอบอาชีพเกษตรกรรม อาจร่วมกันจัดตั้งเป็นกลุ่มเกษตรกรและจดทะเบียนจัดตั้งตาม พระราชกฤษฎีกาฯ'}</p>
        <p data-wp="13" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'- แรงงานภาคอุตสาหกรรม คือ บุคคลที่ทำงานในภาคอุตสาหกรรมต่างๆ ทั้งการผลิต การประกอบ การซ่อมบำรุง ไปจนถึงการควบคุมคุณภาพของผลิตภัณฑ์ แล้วได้รับการพัฒนาทักษะเพิ่มเติมจากงานวิจัย'}</p>
        <p data-wp="13" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.27cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'- แรงงานภาคบริการ คือ บุคคลที่ทำงานในภาคบริการต่างๆ ในธุรกิจหรืออุตสาหกรรมที่ให้บริการแก่ลูกค้าหรือผู้บริโภค โดยไม่เกี่ยวข้องกับการผลิต (เช่น บริการด้านการท่องเที่ยว บริการด้านสุขภาพ) แล้วได้รับการพัฒนาทักษะเพิ่มเติมจากงานวิจัย'}</p>
        <p data-wp="13" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'จำนวน '}{fill('f015', '1.58cm')}{' คน'}</p>
        <p data-wp="13" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'แรงงานประเภท '}{fill('f016', '4.08cm')}</p>
        <table data-wp="13" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '13.06%' }} />
            <col style={{ width: '86.94%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ลำดับ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อ-สกุล'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c087', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c088', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c089', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c090', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c091', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c092', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="13" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="13" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ fontWeight: 700 }}>{'     ลงชื่อ '}</span>{'(สามารถลงนามด้วยลายมือชื่ออิเล็กทรอนิกส์ (e-Signature) ได้)'}<span style={{ fontWeight: 700 }}>{' '}</span>{fill('f017', '3.92cm')}</p>
        <p data-wp="13" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'    (หัวหน้าโครงการ)'}</p>
        <p data-wp="13" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ color: '#ff0000' }}>{'หมายเหตุ: กรณีที่จำนวนผู้เข้าร่วมอบรม มากกว่า 20 ท่าน ไม่ต้องระบุชื่อ-สกุล ในตารางข้างต้น ขอให้แนบใบลงทะเบียนผู้เข้าร่วมอบรม '}</span></p>
        <p data-wp="13" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="13" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'ทักษะที่ได้รับการพัฒนาจากโครงการวิจัย: อธิบายทักษะที่ได้รับการฝึกฝนจากโครงการวิจัยนี้โดยสังเขป'}</p>
        <p data-wp="13" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: กลุ่มเกษตรกรผู้ปลูกกาแฟได้รับการถ่ายทอดองค์ความรู้และทักษะในการหมักกาแฟ รวมถึงการใช้ประโยชน์จากผลิตผลพลอยได้ตามแนวทางการจัดการขยะ (Zero Waste Process) นอกจากนี้ ยังได้เรียนรู้ขั้นตอนการผลิตกาแฟที่ถูกต้อง ซึ่งช่วยสร้างความเข้าใจในวิธีปฏิบัติการผลิตกาแฟตามมาตรฐานที่กำหนด โดยกลุ่มเกษตรกรได้จัดตั้งแปลงต้นแบบการผลิตกาแฟพรีเมียมและพัฒนาโรงงานแปรรูปกาแฟต้นแบบในพื้นที่ยุทธศาสตร์ พร้อมทั้งสร้างเครือข่าย RFE (Research-Farmer-Entrepreneur Network) ในพื้นที่ เพื่อส่งเสริมผู้ประกอบการในการผลิตกาแฟพรีเมียม ส่งผลให้เกษตรกรมีรายได้เพิ่มขึ้น โดยสามารถจำหน่ายกาแฟในราคามาตรฐานของกาแฟพรีเมียม และมีอัตลักษณ์เฉพาะกลุ่ม '}</p>
        <p data-wp="13" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="14" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'1.13 ผู้ประกอบการรายย่อยและวิสาหกิจชุมชน'}</p>
        <p data-wp="14" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: วิสาหกิจรายย่อย ได้แก่ กิจการที่มีลักษณะ ดังนี้'}</p>
        <p data-wp="14" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'         1. กิจการที่มีการผลิตสินค้า ที่มีจำนวนการจ้างงานไม่เกิน 5 คน หรือมีรายได้ต่อปีไม่เกิน 1.8 ล้านบาท '}</p>
        <p data-wp="14" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'         2. กิจการที่ให้บริการ กิจการค้าส่ง หรือกิจการค้าปลีก ที่มีจำนวนการจ้างงานไม่เกิน 5 คน หรือมีรายได้ต่อปีไม่เกิน 1.8 ล้านบาท'}</p>
        <p data-wp="14" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'         วิสาหกิจรายย่อย ครอบคลุมถึงผู้ประกอบการรายย่อยและวิสาหกิจชุมชน ได้แก่ วิสาหกิจฐานราก (ธุรกิจชุมชน : Local Enterprise) วิสาหกิจรายย่อย (Micro), Startup, ผู้ประกอบการที่ขับเคลื่อนด้วยนวัตกรรม (Innovation-Driven Entrepreneurs: IDEs)'}</p>
        <p data-wp="14" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'จำนวน '}{fill('f018', '1.58cm')}{' คน'}</p>
        <table data-wp="14" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '12.85%' }} />
            <col style={{ width: '43.57%' }} />
            <col style={{ width: '43.57%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ลำดับ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อ-สกุล'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อสถานประกอบการ'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c093', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c094', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c095', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c096', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c097', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c098', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c099', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c100', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c101', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="14" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="14" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ fontWeight: 700 }}>{'     ลงชื่อ '}</span>{'(สามารถลงนามด้วยลายมือชื่ออิเล็กทรอนิกส์ (e-Signature) ได้)'}<span style={{ fontWeight: 700 }}>{' '}</span>{fill('f019', '3.92cm')}</p>
        <p data-wp="14" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'    (หัวหน้าโครงการ)'}</p>
        <p data-wp="14" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ color: '#ff0000' }}>{'หมายเหตุ: กรณีที่จำนวนผู้เข้าร่วมอบรม มากกว่า 20 ท่าน ไม่ต้องระบุชื่อ-สกุล ในตารางข้างต้น ขอให้แนบใบลงทะเบียนผู้เข้าร่วมอบรม '}</span></p>
        <p data-wp="14" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="14" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'ทักษะที่ได้รับการพัฒนาจากโครงการวิจัย: อธิบายทักษะที่ได้รับการฝึกฝนจากโครงการวิจัยนี้โดยสังเขป'}</p>
        <p data-wp="14" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: กลุ่มวิสาหกิจชุมชนผู้ปลูกสมุนไพรบ้านหนองคู และประยงค์บ้านไร่สมุนไพร อำเภอนาดูน จังหวัดมหาสารคาม ได้รับการพัฒนาฝึกอบรมเชิงปฏิบัติการในด้านทักษะการถ่ายทอด เผยแพร่นวัตกรรมเทคโนโลยีที่เหมาะสมกับชุมชนเกษตรกรที่สนใจ โดยการใช้นวัตกรรม 2 ต้นแบบ ได้แก่ นวัตกรรมการให้น้ำแบบหยดโดยใช้พลังงานสีเขียวเป็นแหล่งพลังงาน และนวัตกรรมโรงอบแห้งพลังงานแสงอาทิตย์แบบเรือนกระจก ร่วมกับระบบความร้อนเสริมอินฟราเรดแก๊สเบอร์เนอร์ที่ได้จากงานวิจัยมาช่วยในการเพิ่มผลผลิตและสร้างมูลค่าเพิ่มให้กับพืชสมุนไพรฟ้าทะลายโจร'}</p>
        <p data-wp="14" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="15" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'1.14 ผู้ประกอบการขนาดกลางและขนาดย่อม (SMEs)'}</p>
        <p data-wp="15" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: วิสาหกิจขนาดกลาง ได้แก่ กิจการที่มีลักษณะ ดังนี้'}</p>
        <p data-wp="15" className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'         1. กิจการที่มีการผลิตสินค้า ที่มีจำนวนการจ้างงานเกินกว่า 50 คน แต่ไม่เกิน 200 คน หรือมีรายได้ต่อปีเกินกว่า 100 ล้านบาท แต่ไม่เกิน 500 ล้านบาท'}</p>
        <p data-wp="15" className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'         2. กิจการที่ให้บริการ กิจการค้าส่ง หรือกิจการค้าปลีก ที่มีจำนวนการจ้างงานเกินกว่า 30 คน แต่ไม่เกิน 100 คน หรือมีรายได้ต่อปีเกินกว่า 50 ล้านบาท แต่ไม่เกิน 300 ล้านบาท'}</p>
        <p data-wp="15" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="15" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'         วิสาหกิจขนาดย่อม ได้แก่ กิจการที่มีลักษณะ ดังนี้'}</p>
        <p data-wp="15" className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{'         1. กิจการที่มีการผลิตสินค้า ที่มีจำนวนการจ้างงานเกินกว่า 5 คน แต่ไม่เกิน 50 คน หรือมีรายได้ต่อปีเกินกว่า 1.8 ล้านบาท แต่ไม่เกิน 100 ล้านบาท '}</p>
        <p data-wp="15" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'         2. กิจการที่ให้บริการ กิจการค้าส่ง หรือกิจการค้าปลีก ที่มีจำนวนการจ้างงานเกินกว่า 5 คน แต่ไม่เกิน 30 คน หรือมีรายได้ต่อปีเกินกว่า 1.8 ล้านบาท แต่ไม่เกิน 50 ล้านบาท'}</p>
        <p data-wp="15" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'จำนวน '}{fill('f020', '1.58cm')}{' คน'}</p>
        <table data-wp="15" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '12.85%' }} />
            <col style={{ width: '43.57%' }} />
            <col style={{ width: '43.57%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ลำดับ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อ-สกุล'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อสถานประกอบการ'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c102', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c103', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c104', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c105', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c106', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c107', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c108', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c109', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c110', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="15" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="15" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ fontWeight: 700 }}>{'     ลงชื่อ '}</span>{'(สามารถลงนามด้วยลายมือชื่ออิเล็กทรอนิกส์ (e-Signature) ได้)'}<span style={{ fontWeight: 700 }}>{' '}</span>{fill('f021', '3.92cm')}</p>
        <p data-wp="15" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'    (หัวหน้าโครงการ)'}</p>
        <p data-wp="15" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ color: '#ff0000' }}>{'หมายเหตุ: กรณีที่จำนวนผู้เข้าร่วมอบรม มากกว่า 20 ท่าน ไม่ต้องระบุชื่อ-สกุล ในตารางข้างต้น ขอให้แนบใบลงทะเบียนผู้เข้าร่วมอบรม '}</span></p>
        <p data-wp="15" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="15" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'ทักษะที่ได้รับการพัฒนาจากโครงการวิจัย: อธิบายทักษะที่ได้รับการฝึกฝนจากโครงการวิจัยนี้โดยสังเขป'}</p>
        <p data-wp="15" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: ผู้ประกอบการผลิตภัณฑ์ OTOP ในจังหวัดฉะเชิงเทรา ได้เข้าร่วมอบรมหลักสูตรเพื่อพัฒนาผลิตภัณฑ์ให้มีมาตรฐานสู่การเป็น Smart SMEs และ Global SMEs ซึ่งส่งผลให้ผู้ประกอบการที่เข้าร่วมได้รับทักษะในการใช้เทคโนโลยีการพัฒนาธุรกิจ SMEs และการเลือกใช้เทคโนโลยีที่เหมาะสมสำหรับช่องทางการจัดจำหน่ายขนาดเล็ก นอกจากนี้ยังช่วยให้เกิดการพัฒนาผลิตภัณฑ์ OTOP ให้มีคุณภาพตามมาตรฐาน พร้อมสำหรับการเข้าสู่การเป็น Global SMEs อย่างมีประสิทธิภาพ'}</p>
        <p data-wp="15" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="16" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'1.15 ผู้ประกอบการขนาดใหญ่'}</p>
        <p data-wp="16" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: ธุรกิจที่มีขนาดใหญ่ หรือบริษัท ที่ทำกิจกรรมเชิงพาณิชย์ทั่วประเทศ หรือ ทั่วโลก คือไม่มีพรมแดน บริษัท เหล่านี้เปิดสาขาโรงงานและโรงงานผลิตของตนเองทุกสาขาทั่วโลก และมีงานทำเพื่อคนหลายแสนคน รายได้หลายพันล้านบาท'}</p>
        <p data-wp="16" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'จำนวน '}{fill('f022', '1.58cm')}{' คน'}</p>
        <table data-wp="16" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '12.85%' }} />
            <col style={{ width: '43.57%' }} />
            <col style={{ width: '43.57%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ลำดับ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อ-สกุล'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อสถานประกอบการ'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c111', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c112', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c113', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c114', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c115', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c116', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c117', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c118', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c119', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="16" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="16" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ fontWeight: 700 }}>{'     ลงชื่อ '}</span>{'(สามารถลงนามด้วยลายมือชื่ออิเล็กทรอนิกส์ (e-Signature) ได้)'}<span style={{ fontWeight: 700 }}>{' '}</span>{fill('f023', '3.92cm')}</p>
        <p data-wp="16" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'    (หัวหน้าโครงการ)'}</p>
        <p data-wp="16" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ color: '#ff0000' }}>{'หมายเหตุ: กรณีที่จำนวนผู้เข้าร่วมอบรม มากกว่า 20 ท่าน ไม่ต้องระบุชื่อ-สกุล ในตารางข้างต้น ขอให้แนบใบลงทะเบียนผู้เข้าร่วมอบรม '}</span></p>
        <p data-wp="16" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="16" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'ทักษะที่ได้รับการพัฒนาจากโครงการวิจัย: อธิบายทักษะที่ได้รับการฝึกฝนจากโครงการวิจัยนี้โดยสังเขป'}</p>
        <p data-wp="16" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: ผู้ประกอบการด้านโคนม ได้เข้าร่วมกิจกรรมการฝึกอบรมเชิงปฏิบัติการด้านการเพิ่มมูลค่าน้ำเวย์และการผลิตเนยแข็งตามกระบวนการผลิตที่ได้จากการทดลองที่เหมาะสม เช่น ชีสและผลิตภัณฑ์นมอื่นๆ ช่วยสร้างรายได้เสริมให้กับผู้ประกอบการ นอกจากนี้ ยังได้รับความรู้เกี่ยวกับกระบวนการผลิตที่มีประสิทธิภาพและทันสมัย รวมถึงการจัดการคุณภาพผลิตภัณฑ์ ทำให้สร้างแบรนด์ที่มีศักยภาพสามารถแข่งขันได้ในตลาด และเข้าถึงกลุ่มลูกค้าได้กว้างขวางยิ่งขึ้น'}</p>
        <p data-wp="16" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="17" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'1.16 บุคลากรภาครัฐ'}</p>
        <p data-wp="17" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: เจ้าหน้าที่ของรัฐ ข้าราชการ พนักงาน ลูกจ้าง คณะบุคคล หรือผู้ที่ปฏิบัติงานในหน่วยงานของรัฐ'}</p>
        <p data-wp="17" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'จำนวน '}{fill('f024', '1.58cm')}{' คน'}</p>
        <table data-wp="17" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '12.26%' }} />
            <col style={{ width: '47.72%' }} />
            <col style={{ width: '40.02%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ลำดับ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อ-สกุล'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'สังกัด'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c120', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c121', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c122', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c123', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c124', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c125', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c126', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c127', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c128', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="17" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="17" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ fontWeight: 700 }}>{'     ลงชื่อ '}</span>{'(สามารถลงนามด้วยลายมือชื่ออิเล็กทรอนิกส์ (e-Signature) ได้)'}<span style={{ fontWeight: 700 }}>{' '}</span>{fill('f025', '3.92cm')}</p>
        <p data-wp="17" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'    (หัวหน้าโครงการ)'}</p>
        <p data-wp="17" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ color: '#ff0000' }}>{'หมายเหตุ: กรณีที่จำนวนผู้เข้าร่วมอบรม มากกว่า 20 ท่าน ไม่ต้องระบุชื่อ-สกุล ในตารางข้างต้น ขอให้แนบใบลงทะเบียนผู้เข้าร่วมอบรม '}</span></p>
        <p data-wp="17" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="17" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'ทักษะที่ได้รับการพัฒนาจากโครงการวิจัย: อธิบายทักษะที่ได้รับการฝึกฝนจากโครงการวิจัยนี้โดยสังเขป'}</p>
        <p data-wp="17" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: การจัดประชุมเชิงปฏิบัติการ เรื่อง ผลของอุณหภูมิความหนาแน่นและระยะเวลาในการลำเลียงลูกกุ้งก้ามกราม ให้แก่บุคลากรของศูนย์วิจัยและพัฒนาการเพาะเลี้ยงสัตว์น้ำจืดสุพรรณบุรี ทำให้บุคลากรได้รับความรู้และทักษะดังกล่าว โดยสามารถนำไปประยุกต์ใช้ในการปฏิบัติงานได้อย่างมีประสิทธิภาพมากขึ้น'}</p>
        <p data-wp="17" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="18" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'1.17 เมือง'}</p>
        <p data-wp="18" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: พื้นที่การใช้ผลงานวิจัย ซึ่งเน้นแก้ปัญหาและตอบโจทย์เมือง (City Solution) รวมถึงการพัฒนาเมืองทั้งในมิติเศรษฐกิจ สังคม และ/หรือสิ่งแวดล้อม'}</p>
        <p data-wp="18" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'จำนวน'}{' '}{fill('f026', '1.58cm')}{' '}{'เมือง'}</p>
        <p data-wp="18" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'สถานที่ตั้งของเมือง'}</span>{' '}{fill('f027', '4.24cm')}</p>
        <p data-wp="18" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'คำอธิบายเพื่อเป็นหลักฐานว่าผลงานวิจัยมีส่วนช่วยในการพัฒนาหรือแก้ปัญหาและตอบโจทย์เมืองอย่างไร โดยสังเขป'}</p>
        <p data-wp="18" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: ได้เมืองต้นแบบ “แม่เหียะโมเดล” ซึ่งเป็นการยกระดับเทศบาลเมือง จังหวัดเชียงใหม่ เป็น Smart City ด้วยเทคโนโลยีและนวัตกรรม ผ่านการใช้ผลงานวิจัยด้าน “Digital Transformation” ในการพัฒนาระบบบริหารและบริการ เช่น มีระบบสารสนเทศเพื่อการวางแผนพัฒนาเมือง และการเดินทางอัจฉริยะด้วยยานยนต์ไฟฟ้า โดยมีเป้าหมายในการพัฒนากลไกและต้นแบบธุรกิจที่เอื้อต่อการลงทุนเชิงพื้นที่ที่มุ่งสู่การเป็นเมืองคาร์บอนตํ่า ผ่านการจัดทำฐานข้อมูลเปิด การลดก๊าซเรือนกระจก และสร้างกลไกการลงทุนเชิงพื้นที่ นำไปสู่การเป็นเมืองน่าอยู่อย่างยั่งยืน'}</p>
        <div data-wp="18" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700, position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '15.63cm', height: '5.84cm', top: '1.02cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '0.14cm', border: '0.75pt solid #000' }}>
          <p className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        </div>{'แนบลิงก์คลิปวิดีโอ หรือรูปถ่าย'}</div>
        <p data-wp="18" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="18" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="19" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'1.18 นักวิทยาศาสตร์และนักเทคโนโลยี และวิศวกรที่ได้รับการพัฒนาให้มีขีดความสามารถเพิ่มสูงขึ้น และ/หรือมีทักษะวิศวกรรมขั้นสูง เช่น AI EV Semiconductor'}</p>
        <p data-wp="19" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: นักวิทยาศาสตร์ นักเทคโนโลยี และวิศวกรที่ได้รับการพัฒนาให้มีความสามารถพิเศษ ความเชี่ยวชาญ ทักษะและสมรรถนะสูงทางด้านวิทยาศาสตร์และเทคโนโลยี และการวิจัยและนวัตกรรม'}</p>
        <p data-wp="19" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'จำนวน '}{fill('f028', '1.58cm')}{' คน'}</p>
        <table data-wp="19" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '12.26%' }} />
            <col style={{ width: '47.72%' }} />
            <col style={{ width: '40.02%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ลำดับ'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อ-สกุล'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'สังกัด'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c129', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c130', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c131', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c132', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c133', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c134', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c135', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c136', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c137', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="19" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="19" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'ทักษะที่ได้รับการพัฒนาจากโครงการวิจัย: อธิบายทักษะที่ได้รับการฝึกฝนจากโครงการวิจัยนี้โดยสังเขป'}</p>
        <p data-wp="19" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: นักวิทยาศาสตร์ได้รับการพัฒนาทักษะ และมีความเชี่ยวชาญในด้านการวิจัยและพัฒนาเทคโนโลยีควอนตัมคอมพิวติ้ง (Quantum Computing) ซึ่งเป็นเทคโนโลยีที่ต้องใช้ความเชี่ยวชาญด้านฟิสิกส์ควอนตัมและคณิตศาสตร์ขั้นสูง ทำให้เกิดการพัฒนาทักษะด้านการออกแบบอัลกอริทึมควอนตัม การจำลองระบบควอนตัม และการสร้างเครื่องมือสำหรับการคำนวณเชิงควอนตัม จนสามารถสร้างระบบควอนตัมคอมพิวเตอร์ที่มีประสิทธิภาพสูงขึ้น ซึ่งช่วยแก้ปัญหาที่ซับซ้อนได้เร็วกว่าคอมพิวเตอร์แบบดั้งเดิม อีกทั้งยังเปิดโอกาสให้นำไปต่อยอดในงานด้านอื่นๆ เช่น ด้านการเงิน การพัฒนายาใหม่ และการเข้ารหัสข้อมูลขั้นสูง'}</p>
        <p data-wp="19" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="20" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'4. ต้นแบบผลิตภัณฑ์ หรือเทคโนโลยี/กระบวนการใหม่ หรือนวัตกรรมทางสังคม'}</p>
        <p data-wp="20" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'นิยาม: ผลงานที่เกิดจากการวิจัยและพัฒนานวัตกรรม ที่ทำให้เกิดผลิตภัณฑ์ใหม่ หรือเทคโนโลยีใหม่/กระบวนการใหม่ หรือการปรับปรุงผลิตภัณฑ์ หรือเทคโนโลยี/กระบวนการให้ดีขึ้นกว่าเดิม หรือสินค้าสำเร็จรูปและ/หรือบริการที่พร้อมใช้งาน โดยไม่จำเป็นต้องวางขาย รวมถึงสื่อสร้างสรรค์ สื่อสารคดี และแอปพลิเคชัน'}</p>
        <p data-wp="20" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'4.1 – 4.3 ต้นแบบผลิตภัณฑ์ (Prototype)'}</p>
        <p data-wp="20" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: ต้นแบบในรูปแบบของผลิตภัณฑ์ที่ใช้สำหรับการทดสอบก่อนสั่งผลิตจริง ที่พัฒนาขึ้นจากกระบวนการ วิจัย พัฒนา หรือการปรับปรุงกระบวนการเดิมด้วยองค์ความรู้ด้านวิทยาศาสตร์และเทคโนโลยี '}</p>
        <p data-wp="20" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ fontWeight: 700 }}>{'ชื่อต้นแบบ'}</span>{' '}{'ตัวอย่าง: สูตรผลิตภัณฑ์สารเหลวจากยางธรรมชาติ'}</p>
        <p data-wp="20" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'ระดับ '}</span>{fill('f029', '2.08cm')}<span style={{ fontWeight: 700 }}>{' '}</span>{'(ห้องปฏิบัติการ ระดับภาคสนาม ระดับอุตสาหกรรม)'}</p>
        <p data-wp="20" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'ความพร้อมของเทคโนโลยีสู่อุตสาหกรรม (TRL) เริ่มต้น (Proposal) '}{fill('f030', '1.60cm')}{' และตอนปิดโครงการ'}{' '}{fill('f031', '2.06cm')}</p>
        <p data-wp="20" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'เอกสารแสดงระดับ TRL เช่น '}</p>
        <p data-wp="20" className="gen-p" style={{ textIndent: '0.5cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'1) คำสำคัญ (แสดงความสอดคล้องของคำสำคัญกับต้นแบบผลิตภัณฑ์)'}</p>
        <p data-wp="20" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: สูตรผลิตภัณฑ์, สารเหลว, ยางธรรมชาติ'}</p>
        <p data-wp="20" className="gen-p" style={{ textAlign: 'justify', textIndent: '0.5cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'2) คำอธิบายของเทคโนโลยีที่เกิดขึ้นจากโครงการ และหากงานวิจัยเป็นการปรับปรุงผลิตภัณฑ์ที่มีอยู่เดิม ต้องระบุความแตกต่าง ก่อน – หลังทำวิจัย ว่าดีขึ้นอย่างไร (โดยสังเขป) '}</p>
        <p data-wp="20" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: สูตรผลิตภัณฑ์สารเหลวจากยางธรรมชาตินี้ถูกพัฒนาขึ้นโดยการปรับปรุงสูตรและกระบวนการผลิต เพื่อเพิ่มประสิทธิภาพและคุณสมบัติของผลิตภัณฑ์ให้แข็งแรงและทนทานมากขึ้น เมื่อเปรียบเทียบกับผลิตภัณฑ์เดิม การวิจัยนี้ช่วยเพิ่มความยืดหยุ่นและทนทานต่อการใช้งานในสภาพแวดล้อมที่หลากหลาย'}</p>
        <p data-wp="20" className="gen-p" style={{ textIndent: '0.5cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'3) ความสอดคล้องของผลผลิตกับความต้องการของกลุ่ม เป้าหมาย หรือผู้นำไปใช้ประโยชน์ '}</p>
        <p data-wp="20" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: ผลิตภัณฑ์นี้สอดคล้องกับความต้องการของกลุ่มผู้ผลิตในอุตสาหกรรมยางธรรมชาติ ที่ต้องการผลิตภัณฑ์ที่มีคุณภาพสูงและสามารถนำไปใช้ในกระบวนการผลิตอื่นๆ ได้อย่างมีประสิทธิภาพ รวมถึงเป็นทางเลือกที่ปลอดภัยและยั่งยืน'}</p>
        <div data-wp="20" data-section-end="1" className="gen-p" style={{ textIndent: '0.5cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700, position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '15.63cm', height: '5.84cm', top: '0.78cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '0cm', border: '0.75pt solid #000' }}>
          <p className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        </div>{'4) แนบรูปถ่าย และ/หรือแบบ '}</div>
        <p data-wp="21" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'4.4 – 4.6 เทคโนโลยีใหม่/กระบวนการใหม่'}</p>
        <p data-wp="21" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: เทคโนโลยี/กระบวนการใหม่ หมายถึง กรรมวิธี ขั้นตอน หรือเทคนิค ที่พัฒนาขึ้นจากกระบวนการวิจัย พัฒนา หรือการปรับปรุงกระบวนการเดิมด้วยองค์ความรู้ด้านวิทยาศาสตร์และเทคโนโลยี'}</p>
        <p data-wp="21" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ fontWeight: 700 }}>{'ชื่อเทคโนโลยี/กระบวนการใหม่'}</span>{' '}{'ตัวอย่าง: เครื่องระเหยชนิดสุญญากาศควบคุมด้วยระบบไมโครโปรเซสเซอร์'}</p>
        <p data-wp="21" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'ระดับ '}</span>{fill('f032', '2.08cm')}<span style={{ fontWeight: 700 }}>{' '}</span>{'(ห้องปฏิบัติการ ระดับภาคสนาม ระดับอุตสาหกรรม)'}</p>
        <p data-wp="21" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'ความพร้อมของเทคโนโลยีสู่อุตสาหกรรม (TRL) เริ่มต้น (Proposal) '}{fill('f033', '1.60cm')}{' และตอนปิดโครงการ'}{' '}{fill('f034', '2.06cm')}</p>
        <p data-wp="21" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'เอกสารแสดงระดับ TRL เช่น '}</p>
        <p data-wp="21" className="gen-p" style={{ textIndent: '0.5cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'1) คำสำคัญ (แสดงความสอดคล้องของคำสำคัญกับเทคโนโลยี/กระบวนการใหม่)'}</p>
        <p data-wp="21" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: เครื่องระเหย, สุญญากาศ, ไมโครโปรเซสเซอร์, การควบคุมอุณหภูมิ'}</p>
        <p data-wp="21" className="gen-p" style={{ textIndent: '0.5cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'2) คำอธิบายของเทคโนโลยีที่เกิดขึ้นจากโครงการ และหากงานวิจัยเป็นการปรับปรุงผลิตภัณฑ์ที่มีอยู่เดิม ต้องระบุความแตกต่าง ก่อน – หลังทำวิจัย ว่าดีขึ้นอย่างไร (โดยสังเขป) '}</p>
        <p data-wp="21" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: เครื่องระเหยชนิดสุญญากาศถูกพัฒนาขึ้นเพื่อใช้ในกระบวนการทางเคมีที่ต้องการควบคุมอุณหภูมิอย่างแม่นยำ โดยการใช้ระบบไมโครโปรเซสเซอร์ในการควบคุมอุณหภูมิและความดันของกระบวนการระเหย ทำให้กระบวนการมีประสิทธิภาพและความแม่นยำมากขึ้นเมื่อเทียบกับเทคโนโลยีที่ใช้ในปัจจุบัน'}</p>
        <p data-wp="21" className="gen-p" style={{ textIndent: '0.5cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'3) ความสอดคล้องของผลผลิตกับความต้องการของกลุ่ม เป้าหมาย หรือผู้นำไปใช้ประโยชน์ '}</p>
        <p data-wp="21" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: เครื่องระเหยนี้ตอบโจทย์ความต้องการของกลุ่มวิจัยและอุตสาหกรรมเคมีที่ต้องการเทคโนโลยีที่สามารถควบคุมอุณหภูมิได้อย่างละเอียดและแม่นยำ ช่วยเพิ่มประสิทธิภาพในกระบวนการผลิต'}</p>
        <div data-wp="21" className="gen-p" style={{ textIndent: '0.5cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700, position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '15.63cm', height: '5.84cm', top: '0.76cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '0cm', border: '0.75pt solid #000' }}>
          <p className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        </div>{'4) แนบรูปถ่าย และ/หรือแบบ'}</div>
        <p data-wp="21" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="22" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'4.7 นวัตกรรมและเทคโนโลยีทางสังคม'}</p>
        <p data-wp="22" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: การประยุกต์ใช้ ความคิดใหม่ และเทคโนโลยีที่เหมาะสม ในการยกระดับคุณภาพชีวิต ชุมชน และสิ่งแวดล้อม อันจะนำไปสู่ความเท่าเทียมกันในสังคม และสามารถลดปัญหาความเหลื่อมล้ำได้อย่างเป็นรูปธรรม'}</p>
        <p data-wp="22" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'ตัวอย่างเช่น ชุมชนต้นแบบการประยุกต์ใช้เทคโนโลยีผลิตเมล็ดพันธุ์ข้าวบ้านตอนิมิตร ชุมชนต้นแบบการจัดการสิ่งแวดล้อมชุมชนบ้านทุ่งศรี และชุมชนต้นแบบศูนย์เรียนรู้ปรัชญาเศรษฐกิจและเกษตรทฤษฎีใหม่ประจำตำบลจอเบาะ เป็นต้น'}</p>
        <p data-wp="22" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ fontWeight: 700 }}>{'ชื่อนวัตกรรมและเทคโนโลยีทางสังคม'}</span>{' '}{'ตัวอย่าง: แนวทางการพัฒนาผลิตภัณฑ์จากวัสดุพื้นถิ่นเพื่อการออกแบบเชิงสร้างสรรค์'}</p>
        <p data-wp="22" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'ความพร้อมของเทคโนโลยีทางสังคม (SRL) เริ่มต้น (Proposal) '}{fill('f035', '1.60cm')}{' และตอนปิดโครงการ'}{' '}{fill('f036', '2.08cm')}</p>
        <p data-wp="22" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'เอกสารแสดงระดับ SRL เช่น '}</p>
        <p data-wp="22" className="gen-p" style={{ textIndent: '0.5cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'1) คำสำคัญ (แสดงความสอดคล้องของคำสำคัญกับนวัตกรรมและเทคโนโลยีทางสังคม)'}</p>
        <p data-wp="22" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: วัสดุพื้นถิ่น, การออกแบบสร้างสรรค์, ชุมชนท้องถิ่น'}</p>
        <p data-wp="22" className="gen-p" style={{ textIndent: '0.5cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'2) คำอธิบายของนวัตกรรมและเทคโนโลยีทางสังคมที่เกิดขึ้นจากโครงการ และหากงานวิจัยเป็นการปรับปรุงนวัตกรรมและเทคโนโลยีทางสังคมที่มีอยู่เดิม ต้องระบุความแตกต่าง ก่อน – หลังทำวิจัย ว่าดีขึ้นอย่างไร (โดยสังเขป) '}</p>
        <p data-wp="22" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: โครงการนี้นำวัสดุที่หาได้จากท้องถิ่น เช่น ไม้ไผ่ ใบตอง หรือกาบมะพร้าว มาผ่านกระบวนการออกแบบเชิงสร้างสรรค์ เพื่อพัฒนาผลิตภัณฑ์ที่มีมูลค่าเพิ่มขึ้น โดยเน้นการอนุรักษ์ทรัพยากรธรรมชาติในชุมชน และสร้างรายได้ให้กับคนในท้องถิ่นผ่านการผลิตสินค้าจากวัสดุธรรมชาติ'}</p>
        <p data-wp="22" className="gen-p" style={{ textIndent: '0.5cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'3) ความสอดคล้องของผลผลิตกับความต้องการของกลุ่ม เป้าหมาย หรือผู้นำไปใช้ประโยชน์ '}</p>
        <p data-wp="22" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: ผลิตภัณฑ์นี้ช่วยเสริมสร้างเศรษฐกิจในระดับชุมชน โดยชาวบ้านสามารถผลิตและจำหน่ายผลิตภัณฑ์ได้ด้วยตนเอง โดยใช้เทคนิคการผลิตที่ไม่ซับซ้อน อีกทั้งยังสามารถจัดหาวัสดุภายในชุมชนได้ และส่งเสริมการสร้างรายได้จากการผลิตสินค้าเชิงสร้างสรรค์ ซึ่งสามารถจำหน่ายได้ทั้งในประเทศและต่างประเทศ รวมทั้งยังช่วยส่งเสริมการอนุรักษ์ทรัพยากรธรรมชาติของชุมชน'}</p>
        <div data-wp="22" className="gen-p" style={{ textIndent: '0.5cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700, position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '15.63cm', height: '5.84cm', top: '0.85cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '0cm', border: '0.75pt solid #000' }}>
          <p className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        </div>{'4) แนบรูปถ่าย และ/หรือแบบ'}</div>
        <p data-wp="22" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="23" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'4.8 หลักสูตร'}</p>
        <p data-wp="23" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: ประสบการณ์ทางการเรียนรู้ที่กำหนดไว้ในรายวิชา กลุ่มวิชา เนื้อหาสาระ รวมทั้งกิจกรรมต่างๆ ที่ได้ดำเนินการจัดการเรียนการสอน จัดกิจกรรมให้แก่ผู้เรียนอย่างมีประสิทธิภาพ'}</p>
        <p data-wp="23" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'ตัวอย่างเช่น หลักสูตรอบรมปฏิบัติการเพื่อพัฒนานักวิจัย หลักสูตรพื้นฐานเพื่อพัฒนาอาชีพใหม่ในรูปแบบ Reskill หรือ Upskill หลักสูตรการเรียนการสอน หลักสูตรบัณฑิตพันธุ์ใหม่ หลักสูตรการผลิตครู เป็นต้น'}</p>
        <p data-wp="23" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ fontWeight: 700 }}>{'ชื่อหลักสูตร'}</span>{' '}{'ตัวอย่าง: หลักสูตรเพิ่มสมรรถนะด้านปัญญาประดิษฐ์สำหรับพยาบาล'}</p>
        <p data-wp="23" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ fontWeight: 700 }}>{'ข้อมูลรายวิชา'}</span>{' '}{'ตัวอย่าง: หลักสูตรเพิ่มสมรรถนะในด้านปัญญาประดิษฐ์ (AI) สำหรับผู้ที่ทำงานด้านการพยาบาล'}</p>
        <p data-wp="23" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ fontWeight: 700 }}>{'คำอธิบายรายวิชาทั้งหมดของหลักสูตร'}</span>{' '}{'ตัวอย่าง: หลักสูตรนี้มุ่งเน้นการพัฒนาทักษะในการใช้ AI เพื่อสนับสนุนการทำงานในโรงพยาบาล ช่วยในการวิเคราะห์ข้อมูลคนไข้และช่วยเสริมสร้างความสามารถในการดูแลผู้ป่วยให้มีประสิทธิภาพมากยิ่งขึ้น'}</p>
        <p data-wp="23" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'รายงานผลการประชุมวิพากษ์หลักสูตร'}</span><span style={{ display: 'inline-block', width: '1.23cm' }} /><span style={{ fontWeight: 700 }}>{' มี โดยจัดประชุมเมื่อวันที่ '}</span>{fill('f037', '5.52cm')}</p>
        <p data-wp="23" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{' ไม่มี'}</p>
        <p data-wp="23" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="24" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'4.9 แบบจำลองศิลปะ (Model Design)'}</p>
        <p data-wp="24" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: การจำลองสิ่งที่เป็นเสมือนของจริงออกมา โดยการคัดลอก หรือเป็นการสร้างสรรค์ผลงานขึ้นมาใหม่ โดยผู้สร้างผลงานใช้เทคนิคการปั้น ประดิษฐ์ หรือถ่ายภาพที่ต้องอาศัยความชำนาญและความรู้ เพื่อให้แบบจำลองศิลปะดังกล่าวมองดูว่าเสมือนจริงหรือเหมือนกับธรรมชาติ'}</p>
        <p data-wp="24" className="gen-p" style={{ textAlign: 'justify', textIndent: '0.5cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ fontWeight: 700 }}>{'1) คำอธิบายแบบจำลองศิลปะ (Model Design)'}</span>{' '}{'ตัวอย่าง: แบบจำลอง 3 มิติ ขนาดเล็กที่สะท้อนวัฒนธรรมข้างถนนของไทย โดยเน้นการถอดแบบจากพื้นที่ที่พบเห็นในชีวิตประจำวัน ซึ่งเป็นแหล่งเสื่อมโทรม พื้นที่รกร้าง หรือสิ่งแวดล้อมที่มีอยู่ริมถนน เช่น ร้านอาหารข้างถนน ซากอาคารเก่า กองขยะ เป็นต้น ซึ่งจุดเด่นของการสร้างแบบจำลองนี้ คือการทำให้มีขนาดย่อส่วน จนสามารถถือไว้ในมือได้ แต่ยังคงรายละเอียดและความสมจริงของสถานที่เหล่านั้นไว้ '}</p>
        <div data-wp="24" className="gen-p" style={{ textAlign: 'justify', textIndent: '0.5cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700, position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '15.63cm', height: '5.84cm', top: '0.71cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '0cm', border: '0.75pt solid #000' }}>
          <p className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        </div>{'2) แนบรูปถ่ายหรือลิงก์คลิปวิดีโอ'}</div>
        <p data-wp="24" className="gen-p gen-blank" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="24" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="25" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'6. เครื่องมือ และโครงสร้างพื้นฐาน (Facilities and Infrastructure) ด้าน ววน.'}</p>
        <p data-wp="25" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'นิยาม: เครื่องมือ และโครงสร้างพื้นฐานเพื่อการพัฒนาวิทยาศาสตร์ เทคโนโลยี และการวิจัยและพัฒนานวัตกรรม ที่จัดซื้อวัสดุหรือชิ้นส่วนมาประกอบเป็นเครื่องมือหรือโครงสร้างพื้นฐาน หรือสร้างขึ้น หรือพัฒนาต่อยอดภายใต้โครงการ'}</p>
        <p data-wp="25" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'6.1 เครื่องมือ (Facilities)'}</p>
        <p data-wp="25" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: ครุภัณฑ์ ซอฟต์แวร์ หรือเครื่องมือที่ใช้งบประมาณจากทุนวิจัยในการจัดซื้อ หรือสร้างขึ้นใหม่ หรือพัฒนาต่อยอด'}</p>
        <p data-wp="25" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ fontWeight: 700 }}>{'ชื่อเครื่องมือ'}</span>{' '}{'ตัวอย่าง: เครื่องสแกนรากพืช'}</p>
        <p data-wp="25" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ fontWeight: 700 }}>{'วัตถุประสงค์การใช้งาน'}</span>{' '}{'ตัวอย่าง:'}{' '}{'เพื่อเก็บข้อมูลพฤติกรรมการเจริญเติบโตและการแข่งขันของรากพืช'}</p>
        <p data-wp="25" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'สถานที่ตั้ง'}</span>{' '}{fill('f038', '8.64cm', 'left')}</p>
        <p data-wp="25" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'รายละเอียดแสดงความเชื่อมโยงของเครื่องมือกับงานวิจัย (โดยสังเขป)'}</p>
        <p data-wp="25" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: เป็นเครื่องมือที่สามารถใช้ในงานวิจัยเพื่อศึกษาพฤติกรรมการเจริญเติบโตและการแข่งขันของรากพืชได้อย่างแม่นยำ โดยไม่ต้องขุดดิน ซึ่งจะเป็นประโยชน์ต่อการวางแผนการปลูกพืชหลายชนิดร่วมกัน ช่วยให้สามารถวางแผนในการวางระบบพืชต่างชนิดกันเพื่อเกื้อกูลซึ่งกันและกันได้อย่างมีประสิทธิภาพ อีกทั้งยังช่วยเพิ่มผลผลิตและสร้างความยั่งยืนในระบบเกษตร'}</p>
        <p data-wp="25" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'แนบใบตรวจรับเครื่องมือของหน่วยงานที่นักวิจัยสังกัด'}</p>
        <div data-wp="25" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700, position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '15.86cm', height: '5.22cm', top: '0.8cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', right: '0', border: '0.75pt solid #000' }}>
          <p className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        </div>{'แนบรูปถ่าย'}</div>
        <p data-wp="25" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'หลังจากปิดโครงการ คาดว่าลักษณะการใช้งานหรือการให้บริการจะเป็นแบบใด'}</p>
        <p data-wp="25" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{' ภายในหน่วยงานเท่านั้น'}</p>
        <p data-wp="25" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{' ให้บริการภายนอกหน่วยงาน'}</p>
        <p data-wp="25" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{' ให้บริการภายในและภายนอกหน่วยงาน'}</p>
        <p data-wp="25" data-section-end="1" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}>{'หมายเหตุ: 1) ขอให้หน่วยงานเลือกลักษณะการใช้งานหรือการให้บริการเพียง 1 ข้อ'}</p>
        <p data-wp="26" data-section-end="1" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{' 2) หลังจากปิดโครงการ กรณีเกิดการใช้งานหรือการให้บริการ เมื่อรายงานผลผลิตนี้แล้ว ขอให้รายงานรายละเอียดเพิ่มเติมที่ '}{'“กระบวนการผลักดันผลผลิตของโครงการวิจัยและนวัตกรรมไปสู่กระบวนการสร้างผลลัพธ์ (Outcome Question Set: OQS)”'}{' หัวข้อ 5.3 เครื่องมือ อุปกรณ์ ห้องวิจัยและ โครงสร้างพื้นฐาน ที่นักวิจัยพัฒนาขึ้น หรือได้รับงบประมาณ มีการใช้ประโยชน์ต่อในวงกว้าง'}</p>
        <p data-wp="27" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'6.2 ห้องปฏิบัติการ (Laboratory)'}</p>
        <p data-wp="27" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: สถานที่ซึ่งอยู่ในสภาวะที่ถูกควบคุม และเป็นที่สำหรับการวิจัย การทดลอง และการวัดทางวิทยาศาสตร์ หรือทางเทคนิค'}</p>
        <p data-wp="27" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ fontWeight: 700 }}>{'ชื่อห้องปฏิบัติการ'}</span>{' '}{'ตัวอย่าง: ห้องปฏิบัติการกล้องจุลทรรศน์อิเล็กตรอนแบบส่องกราด (SEM)'}</p>
        <p data-wp="27" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ fontWeight: 700 }}>{'วัตถุประสงค์การใช้งาน'}</span>{' '}{'ตัวอย่าง: เพื่อใช้เป็นสถานที่ในการวิเคราะห์และศึกษาลักษณะพื้นผิวและโครงสร้างระดับจุลภาคของวัสดุ'}</p>
        <p data-wp="27" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'สถานที่ตั้ง'}</span>{' '}{fill('f039', '8.64cm', 'left')}</p>
        <p data-wp="27" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'กระบวนการทำงานหรือวิธีการทำงานของห้องปฏิบัติการ'}</span>{' '}{fill('f040', '8.21cm', 'left')}</p>
        <p data-wp="27" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'รายละเอียดแสดงความเชื่อมโยงของห้องปฏิบัติการกับงานวิจัย (โดยสังเขป)'}</p>
        <p data-wp="27" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: ศูนย์นาโนเทคโนโลยีแห่งชาติ (NANOTEC) ใช้ SEM ในการศึกษาลักษณะพื้นผิวและองค์ประกอบของวัสดุนาโน เช่น ท่อนาโนคาร์บอน เพื่อพัฒนาวัสดุสำหรับใช้ในงานต่างๆ ซึ่งข้อมูลที่ได้จาก SEM ทำให้ทราบคุณสมบัติของวัสดุ การควบคุมคุณภาพ และพัฒนาวัสดุและอุปกรณ์นาโนให้มีประสิทธิภาพสูงขึ้น นำไปสู่การประยุกต์ใช้ในด้านต่างๆ เช่น เซ็นเซอร์ แบตเตอรี่ และอุปกรณ์อิเล็กทรอนิกส์ เพื่อตอบโจทย์ความต้องการของภาคอุตสาหกรรมและสังคม'}</p>
        <div data-wp="27" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700, position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '15.68cm', height: '4.83cm', top: '0.75cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '0cm', border: '0.75pt solid #000' }}>
          <p className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        </div>{'แนบรูปถ่าย'}</div>
        <p data-wp="27" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'หลังจากปิดโครงการ คาดว่าลักษณะการใช้งานหรือการให้บริการจะเป็นแบบใด'}</p>
        <p data-wp="27" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{' ภายในหน่วยงานเท่านั้น'}</p>
        <p data-wp="27" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{' ให้บริการภายนอกหน่วยงาน'}</p>
        <p data-wp="27" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{' ให้บริการภายในและภายนอกหน่วยงาน'}</p>
        <p data-wp="27" data-section-end="1" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}>{'หมายเหตุ: 1) ขอให้หน่วยงานเลือกลักษณะการใช้งานหรือการให้บริการเพียง 1 ข้อ'}</p>
        <p data-wp="28" data-section-end="1" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{' 2) หลังจากปิดโครงการ กรณีเกิดการใช้งานหรือการให้บริการ เมื่อรายงานผลผลิตนี้แล้ว ขอให้รายงานรายละเอียดเพิ่มเติมที่ '}{'“กระบวนการผลักดันผลผลิตของโครงการวิจัยและนวัตกรรมไปสู่กระบวนการสร้างผลลัพธ์ (Outcome Question Set: OQS)”'}{' หัวข้อ 5.3 เครื่องมือ อุปกรณ์ ห้องวิจัยและ โครงสร้างพื้นฐาน ที่นักวิจัยพัฒนาขึ้น หรือได้รับงบประมาณ มีการใช้ประโยชน์ต่อในวงกว้าง'}</p>
        <p data-wp="29" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'6.3 โรงงานต้นแบบ (Pilot plant)'}</p>
        <p data-wp="29" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: โรงงานนำร่องที่ถูกสร้างขึ้นเพื่อวัตถุประสงค์ในการดำเนินกระบวนการผลิตในขนาดที่ค่อนข้างเล็ก ขึ้นอยู่กับผลลัพธ์ของการประเมินกระบวนการที่จำกัด โรงงานต้นแบบอาจทำหน้าที่เป็นพิมพ์เขียวสำหรับการสร้างโรงงานขนาดเต็ม ที่สามารถผลิตสินค้าจำนวนมากได้'}</p>
        <p data-wp="29" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ fontWeight: 700 }}>{'ชื่อโรงงานต้นแบบ'}</span>{' '}{'ตัวอย่าง: โรงเพาะเห็ดและแปรรูปอัจฉริยะ'}</p>
        <p data-wp="29" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ fontWeight: 700 }}>{'วัตถุประสงค์การใช้งาน'}</span>{' '}{'ตัวอย่าง: เป็นต้นแบบสำหรับการผลิตเห็ดเพื่อเพิ่มประสิทธิภาพและคุณภาพโดยใช้เทคโนโลยีควบคุมสภาพแวดล้อมแบบอัตโนมัติ รวมถึงการแปรรูปผลิตภัณฑ์เห็ดอย่างครบวงจร'}</p>
        <p data-wp="29" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'สถานที่ตั้ง'}</span>{' '}{fill('f041', '8.64cm', 'left')}</p>
        <p data-wp="29" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'กระบวนการทำงานหรือวิธีการทำงานของโรงงานต้นแบบ'}</span>{' '}{fill('f042', '8.12cm', 'left')}</p>
        <p data-wp="29" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'รายละเอียดแสดงความเชื่อมโยงของโรงงานต้นแบบกับงานวิจัย (โดยสังเขป)'}</p>
        <p data-wp="29" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: ได้โรงเพาะเห็ดต้นแบบอัจฉริยะของกลุ่มวิสาหกิจชุมชนเพาะและแปรรูปเห็ดบ้านสวนแม่ทะ จังหวัดลำปาง เป็นโรงเพาะเห็ดที่ใช้ระบบพ่นหมอกอัตโนมัติ โดยสามารถเพิ่มหรือลดจำนวนหัวพ่นหมอกลงให้เหมาะสมความถี่ของก้อนเห็ดที่ปลูก ทำให้มีผลผลิตดอกเห็ดเพิ่มขึ้นสูงสุดร้อยละ 18.18 และเก็บผลผลิตดอกเห็ดได้มากสุดในช่วงสัปดาห์ที่สองและสาม นอกจากนี้ ยังได้ทำการสร้างเครื่องขึ้นรูปแท่งข้าวเกรียบเห็ด เครื่องนึ่งแท่งข้าวเกรียบ เครื่องสลัดน้ำมันข้าวเกรียบเห็ด และระบบหั่นแผ่นข้าวเกรียบ สำหรับแปรรูปเห็ดพร้อมจำหน่ายผ่านช่องทางออนไลน์ ซึ่งช่วยให้กลุ่มวิสาหกิจชุมชนฯ ประหยัดต้นทุนองค์กรในการสื่อสารทางการตลาดเพื่อเข้าถึงลูกค้ากลุ่มใหม่ๆ ได้เพิ่มขึ้น'}</p>
        <div data-wp="29" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700, position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '15.56cm', height: '4.69cm', top: '0.72cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '0cm', border: '0.75pt solid #000' }}>
          <p className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        </div>{'แนบรูปถ่าย'}</div>
        <p data-wp="29" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'หลังจากปิดโครงการ คาดว่าลักษณะการใช้งานหรือการให้บริการจะเป็นแบบใด'}</p>
        <p data-wp="29" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{' ภายในหน่วยงานเท่านั้น'}</p>
        <p data-wp="29" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{' ให้บริการภายนอกหน่วยงาน'}</p>
        <p data-wp="29" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{' ให้บริการภายในและภายนอกหน่วยงาน'}</p>
        <p data-wp="29" data-section-end="1" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}>{'หมายเหตุ: 1) ขอให้หน่วยงานเลือกลักษณะการใช้งานหรือการให้บริการเพียง 1 ข้อ'}</p>
        <p data-wp="30" data-section-end="1" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{' 2) หลังจากปิดโครงการ กรณีเกิดการใช้งานหรือการให้บริการ เมื่อรายงานผลผลิตนี้แล้ว ขอให้รายงานรายละเอียดเพิ่มเติมที่ '}{'“กระบวนการผลักดันผลผลิตของโครงการวิจัยและนวัตกรรมไปสู่กระบวนการสร้างผลลัพธ์ (Outcome Question Set: OQS)”'}{' หัวข้อ 5.3 เครื่องมือ อุปกรณ์ ห้องวิจัยและ โครงสร้างพื้นฐาน ที่นักวิจัยพัฒนาขึ้น หรือได้รับงบประมาณ มีการใช้ประโยชน์ต่อในวงกว้าง'}</p>
        <p data-wp="31" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'6.4 ศูนย์ทดสอบ (Testing center)'}</p>
        <p data-wp="31" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: ศูนย์ที่ให้บริการวิเคราะห์ ทดสอบ และสอบเทียบตามมาตรฐานสากล ตัวย่างศูนย์ทดสอบ เช่น ศูนย์ทดสอบวิศวกรรมโยธา ให้การบริการทดสอบคุณสมบัติด้านวัสดุทางวิศวกรรมด้านต่างๆ (เช่น วิศวกรรมโครงสร้าง วิศวกรรมปฐพี) และศูนย์ทดสอบวิศวกรรมสิ่งแวดล้อม ให้บริการวิเคราะห์คุณภาพน้ำ ปุ๋ย ดิน และขยะ'}</p>
        <p data-wp="31" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ fontWeight: 700 }}>{'ชื่อศูนย์ทดสอบ'}</span>{' '}{'ตัวอย่าง: ศูนย์วิเคราะห์ทดสอบประสิทธิภาพทางคลินิกของผลิตภัณฑ์เครื่องสำอางและเวชสำอาง'}</p>
        <p data-wp="31" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ fontWeight: 700 }}>{'วัตถุประสงค์การใช้งาน'}</span>{' '}{'ตัวอย่าง: เพื่อใช้สำหรับประเมินและยืนยันคุณสมบัติ รวมถึงสร้างมาตรฐานและความปลอดภัยให้กับผลิตภัณฑ์เครื่องสำอางและเวชสำอาง'}</p>
        <p data-wp="31" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'สถานที่ตั้ง'}</span>{' '}{fill('f043', '8.64cm', 'left')}</p>
        <p data-wp="31" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'รายละเอียดแสดงความเชื่อมโยงของศูนย์ทดสอบกับงานวิจัย (โดยสังเขป)'}</p>
        <p data-wp="31" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: โครงการวิจัยมีการพัฒนาต่อยอดเครื่องมือสำหรับวิเคราะห์คุณภาพทางกายภาพ ทางเคมี และทางจุลชีววิทยา และยื่นขอใบรับรองมาตรฐานศูนย์ทดสอบ ISO/IEC 17025 และ ICH GCP '}<span style={{ color: '#0070c0' }}>{'(ประโยคข้างต้นเป็นการอธิบายกระบวนการวิจัยที่ได้ดำเนินการ)'}</span>{' แล้วพัฒนาจนได้ศูนย์วิเคราะห์ทดสอบประสิทธิภาพทางคลินิกของผลิตภัณฑ์เครื่องสำอางและเวชสำอางที่ได้มาตรฐานสากล ได้แก่ ห้องตรวจวิเคราะห์คุณภาพทางกายภาพ ห้องตรวจวิเคราะห์คุณภาพทางเคมี ห้องตรวจวิเคราะห์คุณภาพทางจุลชีววิทยา และห้องตรวจวิเคราะห์การระคายเคืองผิวหนัง สำหรับให้การบริการด้านการผลิตสินค้าเครื่องสำอางแก่ผู้ประกอบการ โดยทดสอบประสิทธิภาพและความปลอดภัยในเครื่องสำอางก่อนส่งต่อไปยังผู้บริโภค ให้เป็นไปตามมาตรฐาน มีความน่าเชื่อถือ และผ่านการรับรองในระดับสากล จนสามารถส่งออกไปยังต่างประเทศได้'}</p>
        <p data-wp="31" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'แนบใบรับรองมาตรฐานศูนย์ทดสอบ '}</span>{'เพื่อแสดงให้เห็นว่าผลทดสอบจากศูนย์ทดสอบนั้นเชื่อถือได้และเป็นไปตามมาตรฐาน เช่น มาตรฐาน ISO17025'}</p>
        <div data-wp="31" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700, position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '15.72cm', height: '3.35cm', top: '0.75cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '0cm', border: '0.75pt solid #000' }}>
          <p className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '18pt' }} />
        </div>{'แนบรูปถ่าย'}</div>
        <p data-wp="31" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'หลังจากปิดโครงการ คาดว่าลักษณะการใช้งานหรือการให้บริการจะเป็นแบบใด'}</p>
        <p data-wp="31" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{' ภายในหน่วยงานเท่านั้น'}</p>
        <p data-wp="31" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{' ให้บริการภายนอกหน่วยงาน'}</p>
        <p data-wp="31" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{' ให้บริการภายในและภายนอกหน่วยงาน'}</p>
        <p data-wp="31" data-section-end="1" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}>{'หมายเหตุ: 1) ขอให้หน่วยงานเลือกลักษณะการใช้งานหรือการให้บริการเพียง 1 ข้อ'}</p>
        <p data-wp="32" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{' 2) หลังจากปิดโครงการ กรณีเกิดการใช้งานหรือการให้บริการ เมื่อรายงานผลผลิตนี้แล้ว ขอให้รายงานรายละเอียดเพิ่มเติมที่ '}{'“กระบวนการผลักดันผลผลิตของโครงการวิจัยและนวัตกรรมไปสู่กระบวนการสร้างผลลัพธ์ (Outcome Question Set: OQS)”'}{' หัวข้อ 5.3 เครื่องมือ อุปกรณ์ ห้องวิจัยและ โครงสร้างพื้นฐาน ที่นักวิจัยพัฒนาขึ้น หรือได้รับงบประมาณ มีการใช้ประโยชน์ต่อในวงกว้าง'}</p>
        <p data-wp="32" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="33" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'7. ฐานข้อมูล ระบบและกลไก'}</p>
        <p data-wp="33" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'นิยาม: การพัฒนาฐานข้อมูล และสร้างระบบ กลไก ที่ตอบสนองการพัฒนาวิทยาศาสตร์ วิจัยและนวัตกรรมต่างๆ และเอื้อต่อการพัฒนาประเทศ ไม่ว่าจะเป็นการพัฒนากำลังคน การจัดการปัญหาทางสังคม สิ่งแวดล้อม และการสร้างความสามารถในการแข่งขัน เป็นต้น'}</p>
        <p data-wp="33" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'7.1 ระบบ'}</p>
        <p data-wp="33" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: ขั้นตอนการปฏิบัติงานที่มีการกำหนดอย่างชัดเจนในการดำเนินการ เพื่อให้ได้ผลออกมาตามที่ต้องการ ขั้นตอนการปฏิบัติงานจะต้องปรากฏให้ทราบโดยทั่วกัน ไม่ว่าจะอยู่ในรูปของ เอกสาร หรือสื่ออิเล็กทรอนิกส์ หรือโดยวิธีการอื่นๆ'}</p>
        <p data-wp="33" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'ตัวอย่างเช่น ระบบการผลิตและการพัฒนากำลังคน, ระบบส่งเสริมการจัดการทรัพยากรและสิ่งแวดล้อม, ระบบส่งเสริมการวิจัยร่วมกับภาคอุตสาหกรรม, ระบบบริการหรือสิ่งสนับสนุนประชาชนทั่วไป, ระบบบริการหรือสิ่งสนับสนุนกลุ่มผู้สูงอายุ, ระบบบริการหรือสิ่งสนับสนุนกลุ่มผู้ด้อยโอกาส เป็นต้น'}</p>
        <p data-wp="33" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'ชื่อระบบ'}</span>{' '}{fill('f044', '8.48cm', 'left')}</p>
        <p data-wp="33" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'จำนวนผู้เข้าใช้งานระบบ'}</span>{' '}{fill('f045', '3.76cm')}{' '}<span style={{ fontWeight: 700 }}>{'คน ณ วันที่'}</span>{' '}{fill('f046', '1.27cm')}</p>
        <p data-wp="33" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'รายละเอียดแสดงความสำเร็จของการพัฒนาระบบ '}</span>{'(โดยสังเขป) เช่น'}<span style={{ fontWeight: 700 }}>{' '}</span>{'ได้รับการยอมรับ และถูกนำไปใช้งานโดยใคร อย่างไร'}</p>
        <p data-wp="33" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: ได้ระบบส่งต่อความช่วยเหลือและระบบข้อมูลย้อนกลับ (Feedback Loop) สำหรับติดตามความช่วยเหลือคนจนและนำคนจนที่ได้รับการช่วยเหลือแล้วออกจากระบบ โดยมีการวางระบบข้อมูลครัวเรือนยากจนระดับพื้นที่เพื่อประเมินปัญหาและติดตามคนจน รวมทั้งสร้างระบบช่วยเหลือที่เชื่อมโยงกับทุกภาคส่วน (ภาครัฐ เอกชน และประชาสังคม) ตลอดจนระบบการสร้างการเรียนรู้และทักษะที่จำเป็นต่อการดำรงชีพให้เกิดรายได้ต่อตัวเองและครอบครัวอย่างเป็นรูปธรรมและยั่งยืน'}</p>
        <p data-wp="33" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="34" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'7.2 กลไก'}</p>
        <p data-wp="34" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: สิ่งที่ทำให้ระบบมีการขับเคลื่อนหรือดำเนินอยู่ได้ โดยมีการจัดสรรทรัพยากร มีการจัดองค์การ หน่วยงาน หรือกลุ่มบุคคลเป็นผู้ดำเนินงาน เช่น กลไกการพัฒนาเชิงพื้นที่'}</p>
        <p data-wp="34" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'ชื่อกลไก'}</span>{' '}{fill('f047', '8.48cm', 'left')}</p>
        <p data-wp="34" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'รายละเอียดแสดงความสำเร็จของการพัฒนากลไก '}</span>{'(โดยสังเขป) เช่น'}<span style={{ fontWeight: 700 }}>{' '}</span>{'ได้รับการยอมรับ และถูกนำไปใช้งานโดยใคร อย่างไร'}</p>
        <p data-wp="34" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: ได้กลไกภาคีเครือข่ายสำหรับขับเคลื่อนทุนวัฒนธรรมในการขับเคลื่อนเศรษฐกิจฐานรากเชิงพื้นที่ โดยแบ่งเป็น 2 กลไกย่อย คือ กลไกในพื้นที่ชุมชนริมฟ้า ตำบลคลองขุด และกลไกในพื้นที่ชุมชนริมเล เกาะหลีเป๊ะ เพื่อส่งเสริมการมีส่วนร่วมของชุมชนในการพัฒนาเศรษฐกิจฐานรากให้มีความเข้มแข็ง อีกทั้งยังมุ่งเน้นการฟื้นฟูทุนวัฒนธรรมที่เสี่ยงต่อการสูญหาย พร้อมกับสร้างอัตลักษณ์เฉพาะตัวให้กับชุมชน และเพิ่มมูลค่าให้กับทรัพยากรและศักยภาพในพื้นที่'}{' '}</p>
        <p data-wp="34" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="35" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'7.3 ฐานข้อมูล (Database)'}</p>
        <p data-wp="35" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: ชุดของสารสนเทศ ที่มีโครงสร้างสม่ำเสมอ หรือชุดของสารสนเทศใดๆ ที่ประมวลผลด้วยคอมพิวเตอร์ หรือสามารถประมวลด้วยคอมพิวเตอร์ได้'}</p>
        <p data-wp="35" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'ชื่อฐานข้อมูล'}</span>{' '}{fill('f048', '8.48cm', 'left')}</p>
        <p data-wp="35" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'กลุ่มผู้ใช้ฐานข้อมูลเป้าหมาย'}</span>{' '}{fill('f049', '6.48cm', 'left')}</p>
        <p data-wp="35" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'ช่องทางการเข้าถึงฐานข้อมูล (เช่น ลิงก์เว็บไซต์)'}</span>{' '}{fill('f050', '3.84cm')}</p>
        <p data-wp="35" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'รายละเอียดแสดงความสำเร็จของการพัฒนาฐานข้อมูล '}</span>{'(โดยสังเขป) เช่น'}<span style={{ fontWeight: 700 }}>{' '}</span>{'ได้รับการยอมรับ และถูกนำไปใช้งานโดยใคร อย่างไร'}</p>
        <p data-wp="35" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: ได้ฐานข้อมูลระบบอุทกธรณีวิทยาและแบบจำลองน้ำบาดาลของพื้นที่แอ่งน้ำบาดาลย่อยห้วยเตย \nที่รวบรวมตั้งแต่ปี พ.ศ. 2563 เป็นต้นมา โดยมีการจัดเก็บข้อมูลระดับรายเดือน เพื่อเป็นต้นแบบระบบการจัดการน้ำบาดาลในพื้นที่เสี่ยงต่อการรุกตัวของน้ำเค็มและมีการใช้น้ำบาดาลมาก ในภาคตะวันออกเฉียงเหนือ พร้อมทั้งได้นำเสนอข้อมูลวิเคราะห์ปัจจัยการเปลี่ยนแปลงของน้ำบาดาลในปัจจุบันและอนาคต เพื่อสร้างแนวทางการบริหารจัดการน้ำที่ยั่งยืน ซึ่งช่วยให้หน่วยงานรัฐ ผู้บริหารท้องถิ่น และผู้ใช้น้ำบาดาล สามารถนำไปใช้ในการวางแผนและจัดการน้ำอย่างมีประสิทธิภาพ'}</p>
        <p data-wp="35" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="36" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'7.4 ขั้นตอนมาตรฐานในการปฏิบัติงาน (Standard Operating Procedure: SOP)'}</p>
        <p data-wp="36" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: แนวทาง แบบแผน หรือขั้นตอนการปฏิบัติงาน ที่ถูกกำหนดขึ้นให้ผู้ปฏิบัติในองค์กร สามารถดำเนินงานได้อย่างเป็นมาตรฐานเดียวกัน เพื่อควบคุมคุณภาพ รวมถึงเพิ่มประสิทธิภาพในการปฏิบัติงาน โดยต้องระบุว่า “ใคร” ต้องทำ “อะไร” “เมื่อไหร่” “อย่างไร”'}</p>
        <p data-wp="36" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'ชื่อขั้นตอนมาตรฐานในการปฏิบัติงาน'}</span>{' '}{fill('f051', '8.48cm', 'left')}</p>
        <p data-wp="36" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'คำอธิบายขั้นตอนมาตรฐานในการปฏิบัติงาน '}{'(โดยสังเขป) '}</p>
        <p data-wp="36" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: ได้ขั้นตอนมาตรฐานในการปฏิบัติงาน (SOP) ด้านนิรภัยการบินที่เกี่ยวข้องกับการตรวจสอบอุปกรณ์ฉุกเฉินบนเครื่องบิน ตามมาตรฐานขององค์การการบินพลเรือนระหว่างประเทศ (ICAO) ซึ่งเป็นเครื่องมือสำคัญในการฝึกอบรมพนักงานต้อนรับบนเครื่องบิน ทำให้พนักงานต้อนรับมีความเข้าใจและปฏิบัติตามขั้นตอนการตรวจสอบอย่างมีประสิทธิภาพ และมีทักษะในการตรวจสอบอุปกรณ์ฉุกเฉินตามมาตรฐานสากล ช่วยให้การปฏิบัติงานในสถานการณ์ฉุกเฉินเป็นไปอย่างปลอดภัยมากขึ้น สอดคล้องกับมาตรฐานความปลอดภัยของอุตสาหกรรมการบิน'}</p>
        <p data-wp="36" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="37" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'7.5 ระบบประกันคุณภาพและมาตรฐาน'}</p>
        <p data-wp="37" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'นิยาม: กระบวนการติดตาม ควบคุมและประเมินผล เพื่อตรวจสอบคุณภาพ รวมถึงรับรองคุณภาพ “งาน” ให้ได้ตามมาตรฐานที่กำหนดไว้ โดยกระบวนการดำเนินงานเป็นไปตามข้อกำหนดที่ได้รับการยอมรับ ทั้งในเชิงปริมาณและคุณภาพ'}</p>
        <p data-wp="37" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'ชื่อระบบประกันคุณภาพและมาตรฐาน'}</span>{' '}{fill('f052', '8.48cm', 'left')}</p>
        <p data-wp="37" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'คำอธิบายระบบประกันคุณภาพและมาตรฐาน '}{'(โดยสังเขป) '}</p>
        <p data-wp="37" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: ได้ระบบประกันคุณภาพการศึกษา สำหรับใช้ในมหาวิทยาลัย ซึ่งเป็นระบบติดตามและประเมินผลการเรียนการสอน รวมถึงการจัดการหลักสูตร เพื่อให้สอดคล้องกับมาตรฐานที่กำหนดโดยสำนักงานคณะกรรมการการอุดมศึกษา (สกอ.) ทำให้นักศึกษาได้รับประโยชน์จากการเรียนการสอนที่มีคุณภาพ ตลอดจนอาจารย์และมหาวิทยาลัยสามารถพัฒนาหลักสูตรและการจัดการเรียนการสอนได้อย่างมีประสิทธิภาพมากขึ้น'}</p>
        <p data-wp="37" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="37" data-section-end="1" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="38" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'8. เครือข่าย'}</p>
        <p data-wp="38" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'นิยาม: เครือข่ายความร่วมมือ (Network) และสมาคม (Consortium) ด้านวิทยาศาสตร์ วิจัยและนวัตกรรม ที่เกิดจากการดำเนินการของโครงการ ที่มีการจัดตั้งอย่างเป็นทางการ มีข้อตกลงในการทำงานร่วมกัน ทั้งเครือข่ายในประเทศ และเครือข่ายระดับนานาชาติ ซึ่งจะช่วยในการยกระดับความสามารถในการแข่งขันให้แก่ประเทศ'}</p>
        <p data-wp="38" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'ชื่อเครือข่าย'}</span>{' '}{fill('f053', '8.48cm', 'left')}</p>
        <p data-wp="38" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'วัตถุประสงค์การจัดตั้งเครือข่าย'}</span>{' '}{fill('f054', '5.92cm')}</p>
        <p data-wp="38" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'จำนวนสมาชิก'}</span>{' '}{fill('f055', '3.12cm')}{' '}<span style={{ fontWeight: 700 }}>{'คน'}</span>{' '}<span style={{ fontWeight: 700 }}>{'ณ วันที่'}</span>{' '}{fill('f056', '3.36cm')}</p>
        <p data-wp="38" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'จำนวนการมีกิจกรรมร่วมกัน/ปี โดยเฉลี่ย'}</span>{' '}{fill('f057', '4.08cm')}{' '}<span style={{ fontWeight: 700 }}>{'ครั้ง'}</span></p>
        <p data-wp="38" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'รายละเอียดแสดงความเชื่อมโยงของเครือข่ายกับงานวิจัย (โดยสังเขป)'}</p>
        <p data-wp="38" className="gen-p" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontStyle: 'italic' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ตัวอย่าง: การสร้างความร่วมมือด้านเทคโนโลยีและการวิจัยระหว่างประเทศไทยและฝรั่งเศส ซึ่งนำไปสู่การพัฒนาเครื่องมือวิจัยใหม่ๆ เช่น เครื่องต้นแบบการวัดค่าการนำไฟฟ้าแบบพกพา และการใช้เทคนิค Spatial Analysis เพื่อจัดทำแผนที่ดินเค็ม ซึ่งช่วยส่งเสริมความสามารถทางวิทยาศาสตร์และการจัดการทรัพยากรของประเทศไทย อีกทั้งยังสร้างโอกาสในการขยายเครือข่ายสู่ความร่วมมือในระดับที่กว้างขึ้น'}</p>
      </div>
    </>
  )
}

export default EvidenceSummaryForm
