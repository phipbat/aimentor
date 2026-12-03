import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * สวพ. 10 ขอขยายเวลาการดำเนินงานวิจัย (ทุนภายนอก)
 *
 * สร้างจากไฟล์ แบบฟอร์ม สวพ.10 แบบขอขยายเวลาการดำเนินงานวิจัย.docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ 826f1c8a6d29 — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21.59x27.94cm ขอบ บน2cm ขวา2cm ล่าง1cm ซ้าย2.54cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21.59cm', '27.94cm', '2cm', '2cm', '1cm', '2.54cm', '16pt')

function Sawapo10Extend(props: PaperFormProps) {
  const { fill, area } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <p data-wp="1" data-pi="0" className="gen-p" style={{ textAlign: 'center', marginTop: '18pt', marginBottom: '12pt', lineHeight: '20pt', fontSize: '26pt', fontWeight: 700, position: 'relative', isolation: 'isolate' }}><img src='/aimentor/form-images/Sawapo10Extend/image1.png' alt="" style={{ position: 'absolute', width: '1.36cm', height: '1.5cm', left: '-0.01cm', top: '-0.64cm', zIndex: -1 }} />{'บันทึกข้อความ'}</p>
        <p data-wp="1" data-pi="1" className="gen-p has-rule" style={{ lineHeight: '1.28', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '2.13cm', top: '0.63cm', width: '14.94cm' }} /><span style={{ fontSize: '18pt', fontWeight: 700 }}>{'ส่วนราชการ'}</span><span style={{ fontSize: '18pt' }}>{'  '}</span>{'คณะ/หน่วยงาน'}{fill('g000', '6.70cm', 'left')}{'โทร.'}{fill('t000', '4.98cm')}</p>
        <p data-wp="1" data-pi="2" className="gen-p has-rule" style={{ lineHeight: '1.28', fontSize: '20pt', fontWeight: 700, position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '9.42cm', top: '0.68cm', width: '7.66cm' }} />
        <span className="gen-rule" style={{ position: 'absolute', left: '0.32cm', top: '0.67cm', width: '8.14cm' }} /><span style={{ fontSize: '18pt' }}>{'ที่'}</span>{fill('g001', '1.71cm')}<span style={{ fontSize: '16pt' }}>{'/'}</span>{fill('g002', '1.83cm')}{fill('g003', '4.53cm')}{'วันที่'}{fill('t001', '7.69cm', 'left')}</p>
        <p data-wp="1" data-pi="3" className="gen-p has-rule" style={{ textAlign: 'justify', lineHeight: '1.28', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '0.85cm', top: '0.66cm', width: '16.22cm' }} /><span style={{ fontSize: '18pt', fontWeight: 700 }}>{'เรื่อง'}</span><span style={{ fontSize: '20pt' }}>{'  '}</span>{'ขอขยายเวลาการดำเนินงานวิจัย'}</p>
        <p data-wp="1" data-pi="4" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="5" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'เรียน'}</span>{'  รองอธิการบดี (ผู้ช่วยศาสตราจารย์กิตติ  เมืองตุ้ม)'}</p>
        <p data-wp="1" data-pi="6" className="gen-p" style={{ marginTop: '12pt', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'เอกสารแนบ'}</span>{fill('g004', '0.62cm')}{'๑. แบบขอขยายเวลาทำการวิจัย'}{fill('g005', '5.29cm')}{fill('g006', '0.98cm')}{'จำนวน  ๑  ฉบับ '}<span style={{ display: 'inline-block', width: '0.42cm' }} /></p>
        <p data-wp="1" data-pi="7" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'                     2. แผนดำเนินการ (Action Plan)'}{fill('g007', '5.85cm')}{'จำนวน  ๑  ฉบับ'}</p>
        <p data-wp="1" data-pi="8" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="9" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{' '}<span style={{ display: 'inline-block', width: '2.38cm' }} />{'ข้าพเจ้า'}{fill('f000', '7.04cm', 'left')}{'ตำแหน่ง'}{fill('f001', '4.96cm')}</p>
        <p data-wp="1" data-pi="10" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'ดำเนินงานวิจัย เรื่อง'}{fill('f002', '12.21cm', 'left')}{fill('f002_s2', '0.78cm')}{'งบประมาณ'}{fill('f003', '4.11cm')}{'บาท ('}{fill('f004', '9.69cm', 'left')}{') ขอขยายเวลาการดำเนินงานวิจัย ครั้งที่'}{fill('f005', '1.28cm')}{' เป็นระยะเวลา '}{fill('f006', '1.37cm')}{' วัน กำหนดส่งงานวิจัยภายในวันที่'}{fill('f007', '4.11cm')}<span style={{ fontSize: '18pt' }}>{' '}</span></p>
        <p data-wp="1" data-pi="11" className="gen-p" style={{ textAlign: 'justify', marginTop: '6pt', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'    '}<span style={{ display: 'inline-block', width: '0.78cm' }} />{'จึงเรียนมาเพื่อโปรดพิจารณา'}</p>
        <p data-wp="1" data-pi="12" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="13" className="gen-p" style={{ textIndent: '2.49cm', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '0.05cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'             '}{fill('f008', '5.67cm')}</p>
        <p data-wp="1" data-pi="14" className="gen-p" style={{ textIndent: '2.49cm', lineHeight: '1.28', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '6.01cm' }} />{'('}{fill('f009', '6.77cm', 'left')}{')'}</p>
        <p data-wp="1" data-pi="15" className="gen-p" style={{ textAlign: 'center', textIndent: '2.49cm', lineHeight: '1.28', fontSize: '16pt' }}>{'                        นักวิจัย   '}</p>
        <div data-wp="1" data-pi="16" className="gen-p" style={{ textIndent: '2.49cm', lineHeight: '1.28', fontSize: '16pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '8.94cm', height: '8.36cm', top: '0.57cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '8.43cm', border: '0.5pt solid #000' }}>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'เรียน อธิการบดี (ผ่านผู้อำนวยการสถาบันวิจัยและพัฒนา)'}</p>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'      เพื่อโปรดพิจารณา'}</p>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'      เห็นควรขยายระยะเวลาให้'}<span className="gen-dots" style={{ width: '2.01cm' }} />{'วัน '}</p>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span className="gen-dots" style={{ width: '8.41cm' }} /></p>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span className="gen-dots" style={{ width: '8.41cm' }} /></p>
          <p className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}><span className="gen-dots" style={{ width: '6.13cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{'('}<span className="gen-dots" style={{ width: '6.86cm' }} />{')                                                '}</p>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'              (ตำแหน่งคณบดี/หัวหน้าหน่วยงาน)'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '1.19cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.37cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.37cm' }} /></p>
          <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }} />
        </div>
        <div className="gen-textbox" style={{ position: 'absolute', width: '8.27cm', height: '8.39cm', top: '0.52cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '-0.41cm', border: '0.5pt solid #000' }}>
          <p className="gen-p" style={{ marginBottom: '10pt', lineHeight: '1.28', fontSize: '16pt' }}>{'เรียน คณบดี/หัวหน้าหน่วยงาน'}</p>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'      เพื่อโปรดพิจารณา       '}</p>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'      เห็นควรขยายระยะเวลาให้'}<span className="gen-dots" style={{ width: '2.01cm' }} />{'วัน '}<span className="gen-dots" style={{ width: '7.68cm' }} /></p>
          <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}><span className="gen-dots" style={{ width: '7.68cm' }} /></p>
          <p className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}><span className="gen-dots" style={{ width: '5.84cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '14pt' }}>{'('}<span className="gen-dots" style={{ width: '6.32cm' }} />{')                               '}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{'หัวหน้าหน่วยจัดการงานวิจัย'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '1.19cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.37cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.37cm' }} /></p>
        </div></div>
        <p data-wp="1" data-pi="17" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="18" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="19" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="20" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="21" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="22" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="23" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="24" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="25" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="26" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="27" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="1" data-section-end="1" data-pi="28" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="2" data-pi="29" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="2" data-pi="30" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '14pt' }} />
        <p data-wp="2" data-pi="31" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '1pt' }} />
        <p data-wp="2" data-pi="32" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '1pt' }} />
        <p data-wp="2" data-pi="33" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '1pt' }} />
        <p data-wp="2" data-pi="34" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '1pt' }} />
        <p data-wp="2" data-pi="35" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '1pt' }} />
        <p data-wp="2" data-pi="36" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '20pt' }} />
        <p data-wp="2" data-pi="37" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="38" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '12pt' }} />
        <p data-wp="2" data-pi="39" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '20pt', fontWeight: 700 }}>{'แบบขอขยายเวลาทำการวิจัย'}</p>
        <p data-wp="2" data-pi="40" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '18pt' }}>{'สถาบันวิจัยและพัฒนา มหาวิทยาลัยราชภัฏอุตรดิตถ์'}</p>
        <p data-wp="2" data-pi="41" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '12pt' }}>{fill('f010', '4.19cm')}</p>
        <p data-wp="2" data-pi="42" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '8pt' }} />
        <p data-wp="2" data-pi="43" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt', fontWeight: 700 }}>{'ชื่อโครงการวิจัย'}</p>
        <p data-wp="2" data-pi="44" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{area('f011', '1.44cm')}</p>
        <p data-wp="2" data-pi="45" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'สัญญารับทุนวิจัย เลขที่'}{fill('f012', '2.90cm')}{'ปีงบประมาณ'}{fill('f013', '1.64cm')}{'ทำสัญญาทุนวิจัยวันที่'}{fill('f014', '3.91cm')}{'สิ้นสุดวันที่'}{fill('f015', '4.01cm')}{'ขอขยายเวลาทำการวิจัยครั้งที่'}{fill('f016', '0.91cm')}{' ตั้งแต่วันที่'}{fill('f017', '1.27cm')}{'เดือน'}{fill('f018', '1.37cm')}{'พ.ศ'}{fill('f019', '1.27cm')}{'  ถึง  วันที่'}{fill('f020', '1.27cm')}{'เดือน'}{fill('f021', '1.46cm')}{'พ.ศ'}{fill('f022', '1.55cm')}{'รวม'}{fill('f023', '1.55cm')}{'วัน'}</p>
        <p data-wp="2" data-pi="46" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="47" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'1. รายละเอียดเกี่ยวกับการขอขยายดำเนินการวิจัย ตามแผนงานโครงการวิจัย'}</p>
        <table data-wp="2" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '4.37%' }} />
            <col style={{ width: '66.2%' }} />
            <col style={{ width: '16.19%' }} />
            <col style={{ width: '13.23%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'ที่'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{'กิจกรรมที่ขอขยายดำเนินการวิจัย'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{'ตั้งแต่วันที่-วันที่'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{'ใช้เวลา/วัน'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'1'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('c000', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('c001', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('c002', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'2'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('c003', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('c004', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('c005', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'3'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('c006', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('c007', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('c008', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'4'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('c009', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('c010', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('c011', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'5'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('c012', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('c013', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('c014', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="2" data-pi="72" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="73" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'2. สาเหตุในการขอขยายระยะเวลาวิจัย (กรุณาระบุ)'}</p>
        <p data-wp="2" data-pi="74" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f024', '16.75cm', 'left')}{' '}</p>
        <p data-wp="2" data-pi="75" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f025', '16.20cm', 'left')}{fill('f025_s2', '0.69cm')}{'      '}</p>
        <p data-wp="2" data-pi="76" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="77" className="gen-p" style={{ textAlign: 'right', lineHeight: '1.28', fontSize: '16pt' }}>{'                                                           ลงชื่อ'}{fill('f026', '6.05cm', 'left')}{'หัวหน้าโครงการวิจัย'}</p>
        <p data-wp="2" data-pi="78" className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'                                                                 ('}{fill('f027', '6.06cm', 'left')}{')'}</p>
        <p data-wp="2" data-pi="79" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <table data-wp="2" data-section-end="1" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '49.98%' }} />
            <col style={{ width: '50.02%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th style={{ borderBottom: 'none' }}>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'เรียน  รองอธิการบดี'}</p>
              </th>
              <th style={{ borderBottom: 'none' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('c015', '100%', 'left')}</p>
              </th>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderBottom: 'none' }}>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'        เพื่อโปรดพิจารณา'}</p>
              </td>
              <td style={{ borderTop: 'none', borderBottom: 'none' }}>
                <p className="gen-p" style={{ paddingLeft: '0.55cm', lineHeight: '1.28', fontSize: '16pt' }}>{'('}{fill('f032', '0.63cm')}{') อนุญาต           ('}{fill('f033', '0.63cm')}{') ไม่อนุญาต'}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: 'none', borderBottom: 'none' }}>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{'        เห็นควร ('}{fill('f028', '0.63cm')}{') อนุญาต   ('}{fill('f029', '0.63cm')}{') ไม่อนุญาต'}{fill('f030', '7.98cm', 'left')}</p>
                <p className="gen-p" style={{ lineHeight: '1.28', fontSize: '16pt' }}>{fill('f031', '7.98cm', 'left')}</p>
              </td>
              <td style={{ borderTop: 'none', borderBottom: 'none' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{fill('f034', '7.22cm', 'left')}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{fill('f035', '7.22cm', 'left')}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{fill('f036', '7.22cm', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: 'none' }}>
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }} />
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{'ลงชื่อ'}{fill('f037', '5.76cm')}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{'(ผู้ช่วยศาตราจารย์ชาติทนง  โพธิ์ดง)'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{'ผู้อำนวยการสถาบันวิจัยและพัฒนา'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{'วันที่'}{fill('f038', '1.27cm')}{'/'}{fill('f039', '1.53cm')}{'/'}{fill('f040', '1.27cm')}</p>
              </td>
              <td style={{ borderTop: 'none' }}>
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }} />
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{'ลงชื่อ'}{fill('f041', '5.39cm')}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{'(ผู้ช่วยศาสตราจารย์กิตติ เมืองตุ้ม)'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{'รองอธิการบดี'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.28', fontSize: '16pt' }}>{'วันที่'}{fill('f042', '1.27cm')}{'/'}{fill('f043', '1.53cm')}{'/'}{fill('f044', '1.53cm')}</p>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="3" data-pi="100" className="gen-p gen-blank" style={{ lineHeight: '1.28', fontSize: '16pt' }} />
        <div className="gen-head" style={{ top: '1.27cm' }}>
          <p className="gen-p" style={{ textAlign: 'right', lineHeight: '1.28', fontSize: '16pt' }}>{'สวพ. 10'}</p>
        </div>
      </div>
    </>
  )
}

export default Sawapo10Extend
