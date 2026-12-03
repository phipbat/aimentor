import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * สวพ. 03 รายงานกิจกรรมเบื้องต้น (ทุนภายใน/FF)
 *
 * สร้างจากไฟล์ สวพ.03 แบบการจัดทำรายงานกิจกรรมเบื้องต้น (Inception Report).docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ 765dc61a2833 — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21x29.7cm ขอบ บน2cm ขวา2cm ล่าง0.5cm ซ้าย2.54cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21cm', '29.7cm', '2cm', '2cm', '0.5cm', '2.54cm', '16pt')

function Sawapo03InceptionIn(props: PaperFormProps) {
  const { fill, area } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <p data-wp="1" data-pi="0" className="gen-p" style={{ textAlign: 'center', marginBottom: '6pt', lineHeight: '35pt', fontSize: '29pt', fontWeight: 700, position: 'relative', isolation: 'isolate' }}><img src='/aimentor/form-images/Sawapo03InceptionIn/image1.png' alt="" style={{ position: 'absolute', width: '1.36cm', height: '1.5cm', left: '-0.01cm', top: '0cm', zIndex: -1 }} />{'บันทึกข้อความ'}</p>
        <p data-wp="1" data-pi="1" className="gen-p has-rule" style={{ lineHeight: '1pt', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '2.37cm', top: '0.66cm', width: '14.53cm' }} /><span style={{ fontSize: '20pt', fontWeight: 700 }}>{'ส่วนราชการ'}</span><span style={{ fontSize: '20pt' }}>{' '}</span><span style={{ fontSize: '18pt' }}>{' '}</span>{'คณะ/หน่วยงาน'}{fill('g000', '6.95cm', 'left')}{'โทร'}{fill('t000', '4.39cm')}</p>
        <p data-wp="1" data-pi="2" className="gen-p has-rule" style={{ lineHeight: '1.33', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '9.26cm', top: '0.67cm', width: '7.63cm' }} />
        <span className="gen-rule" style={{ position: 'absolute', left: '0.39cm', top: '0.68cm', width: '7.8cm' }} /><span style={{ fontSize: '20pt', fontWeight: 700 }}>{'ที่'}</span>{' '}{fill('f000', '1.27cm')}{'/'}{fill('f001', '1.27cm')}{'               '}<span style={{ display: 'inline-block', width: '3.3cm' }} /><span style={{ fontSize: '22pt', fontWeight: 700 }}>{'วันที่'}</span><span style={{ fontSize: '19pt', fontWeight: 700 }}>{' '}</span>{'    '}</p>
        <p data-wp="1" data-pi="3" className="gen-p has-rule" style={{ textAlign: 'justify', marginBottom: '6pt', lineHeight: '1.53', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '0.92cm', top: '0.68cm', width: '15.97cm' }} /><span style={{ fontSize: '20pt', fontWeight: 700 }}>{'เรื่อง'}</span><span style={{ fontSize: '20pt' }}>{'  '}</span>{'ขอส่งรายงานกิจกรรมเบื้องต้น (Inception Report) '}</p>
        <p data-wp="1" data-pi="4" className="gen-p" style={{ marginTop: '6pt', marginBottom: '6pt', lineHeight: '15pt', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'เรียน'}</span>{'  คณบดี/ผู้บริหารหน่วยงาน'}{fill('f002', '11.06cm', 'left')}</p>
        <p data-wp="1" data-pi="5" className="gen-p" style={{ marginTop: '12pt', marginBottom: '10pt', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '2cm' }} />{'ข้าพเจ้า'}{fill('f003', '6.95cm', 'left')}{'สังกัด'}{fill('f004', '5.39cm')}{'             ดำเนินโครงการวิจัยเรื่อง'}{fill('f005', '7.41cm', 'left')}{'ประจำปีงบประมาณ พ.ศ. '}{fill('f006', '1.27cm')}{' ขอส่งรายงานกิจกรรมเบื้องต้น (Inception Report) ระยะเวลา ๓ เดือน เพื่อให้สถาบันวิจัยและพัฒนา                 ใช้ประกอบการติดตามความก้าวหน้าของโครงการ และรายงานต่อหน่วยงานที่เกี่ยวข้องต่อไป'}<span style={{ display: 'inline-block', width: '5.74cm' }} /><span style={{ fontSize: '18pt' }}>{' '}</span></p>
        <p data-wp="1" data-pi="6" className="gen-p" style={{ textAlign: 'justify', marginTop: '6pt', marginBottom: '10pt', lineHeight: '1.53', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'     จึงเรียนมาเพื่อโปรดพิจารณา'}</p>
        <p data-wp="1" data-pi="7" className="gen-p gen-blank" style={{ marginBottom: '10pt', lineHeight: '1.53', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="8" className="gen-p" style={{ textIndent: '2.49cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '5.76cm' }} />{fill('f007', '5.03cm')}</p>
        <p data-wp="1" data-pi="9" className="gen-p" style={{ textIndent: '2.49cm', lineHeight: '1.33', fontSize: '16pt' }}>{'                                            ('}{fill('f008', '5.39cm')}{')'}</p>
        <p data-wp="1" data-pi="10" className="gen-p" style={{ textAlign: 'center', textIndent: '2.49cm', marginBottom: '10pt', lineHeight: '1.53', fontSize: '16pt' }}>{'                หัวหน้าโครงการวิจัย'}<span style={{ fontSize: '14pt' }}>{'                    '}</span></p>
        <div data-wp="1" data-pi="11" className="gen-p" style={{ marginBottom: '10pt', lineHeight: '1.53', fontSize: '14pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '7.23cm', height: '7.07cm', top: '0.09cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '9.27cm', border: '0.5pt solid #000' }}>
          <p className="gen-p" style={{ marginBottom: '10pt', lineHeight: '1.53', fontSize: '12pt' }}>{'เรียน ผู้อำนวยการสถาบันวิจัยและพัฒนา'}</p>
          <p className="gen-p" style={{ marginTop: '10pt', lineHeight: '1.33', fontSize: '12pt' }}><span className="gen-dots" style={{ width: '6.31cm' }} /></p>
          <p className="gen-p" style={{ marginTop: '10pt', lineHeight: '1.33', fontSize: '12pt' }}><span className="gen-dots" style={{ width: '6.31cm' }} /></p>
          <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '7pt' }} />
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}><span className="gen-dots" style={{ width: '3.91cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{'(                                                       )'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{'คณบดี'}</p>
          <p className="gen-p" style={{ textAlign: 'center', marginBottom: '10pt', lineHeight: '1.53', fontSize: '12pt' }}>{'คณะ'}<span className="gen-dots" style={{ width: '4.46cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', marginBottom: '10pt', lineHeight: '1.53', fontSize: '12pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '0.89cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.03cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.03cm' }} /></p>
          <p className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '10pt', lineHeight: '1.53', fontSize: '16pt' }} />
        </div>
        <div className="gen-textbox" style={{ position: 'absolute', width: '7.09cm', height: '7.05cm', top: '0.09cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '0.42cm', border: '0.5pt solid #000' }}>
          <p className="gen-p" style={{ marginBottom: '10pt', lineHeight: '1.33', fontSize: '12pt' }}>{'เรียน คณบดี'}</p>
          <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '12pt' }}><span className="gen-dots" style={{ width: '6.31cm' }} /></p>
          <p className="gen-p" style={{ marginTop: '10pt', lineHeight: '1.33', fontSize: '12pt' }}><span className="gen-dots" style={{ width: '6.31cm' }} /></p>
          <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '7pt' }} />
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}><span className="gen-dots" style={{ width: '3.91cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{'(                                                       )'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '12pt' }}>{'หัวหน้าหน่วยจัดการงานวิจัย'}</p>
          <p className="gen-p" style={{ textAlign: 'center', marginBottom: '10pt', lineHeight: '1.53', fontSize: '12pt' }}>{'คณะ'}<span className="gen-dots" style={{ width: '4.46cm' }} /></p>
          <p className="gen-p" style={{ textAlign: 'center', marginBottom: '10pt', lineHeight: '1.53', fontSize: '12pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '0.89cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.03cm' }} />{'/'}<span className="gen-dots" style={{ width: '1.03cm' }} /></p>
        </div></div>
        <p data-wp="1" data-pi="12" className="gen-p gen-blank" style={{ marginBottom: '10pt', lineHeight: '1.53', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="13" className="gen-p gen-blank" style={{ marginBottom: '10pt', lineHeight: '1.53', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="14" className="gen-p gen-blank" style={{ marginBottom: '10pt', lineHeight: '1.53', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="15" className="gen-p gen-blank" style={{ marginBottom: '10pt', lineHeight: '1.53', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="16" className="gen-p gen-blank" style={{ marginBottom: '10pt', lineHeight: '1.53', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="17" className="gen-p gen-blank" style={{ marginBottom: '10pt', lineHeight: '1.53', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="18" className="gen-p gen-blank" style={{ marginBottom: '10pt', lineHeight: '1.53', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="19" className="gen-p gen-blank" style={{ marginBottom: '10pt', lineHeight: '1.53', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="20" className="gen-p gen-blank" style={{ marginBottom: '10pt', lineHeight: '1.53', fontSize: '14pt' }} />
        <p data-wp="1" data-section-end="1" data-pi="21" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.53', fontSize: '18pt' }} />
        <p data-wp="2" data-pi="22" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.53', fontSize: '18pt', fontWeight: 700 }}>{'แบบการจัดทำรายงานกิจกรรมเบื้องต้น (Inception Report)'}</p>
        <p data-wp="2" data-pi="23" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.53', fontSize: '18pt', fontWeight: 700 }}>{'ประจำปีงบประมาณ พ.ศ. '}{fill('f009', '2.37cm')}</p>
        <p data-wp="2" data-pi="24" className="gen-p gen-blank" style={{ marginTop: '6pt', marginBottom: '6pt', lineHeight: '1.33', fontSize: '4pt' }} />
        <p data-wp="2" data-pi="25" className="gen-p" style={{ marginTop: '6pt', marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'โครงการ : '}{' '}{fill('l000', '14.11cm', 'left')}</p>
        <p data-wp="2" data-pi="26" className="gen-p" style={{ marginTop: '6pt', marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'หัวหน้าโครงการ : '}{' '}{fill('l001', '12.96cm', 'left')}</p>
        <p data-wp="2" data-pi="27" className="gen-p" style={{ marginTop: '6pt', marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'งบประมาณที่ได้รับ : '}{' '}{fill('l002', '12.57cm', 'left')}</p>
        <p data-wp="2" data-pi="28" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'หลักการและเหตุผลในการทำกิจกรรม (พอสังเขป):'}</p>
        <p data-wp="2" data-pi="29" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }}>{area('f010', '3.76cm')}</p>
        <p data-wp="2" data-pi="30" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'วัตถุประสงค์ของโครงการ:'}</p>
        <p data-wp="2" data-pi="31" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }}>{area('f011', '3.76cm')}<span style={{ fontWeight: 700 }}>{'แผนการดำเนินกิจกรรมระยะแรก (3 เดือนแรก)'}</span></p>
        <p data-wp="2" data-pi="32" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ fontWeight: 700 }}>{'เดือนที่ 1'}</span>{fill('f012', '13.64cm', 'left')}</p>
        <p data-wp="2" data-pi="33" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f013', '16.22cm', 'left')}{fill('f013_s2', '16.58cm', 'left')}{' '}{fill('f014', '14.62cm', 'left')}{fill('f014_s2', '1.78cm')}<span style={{ display: 'inline-block', width: '0.76cm' }} /><span style={{ fontWeight: 700 }}>{'เดือนที่ 2'}</span>{fill('f015', '12.40cm', 'left')}{fill('f015_s2', '1.40cm')}</p>
        <p data-wp="2" data-pi="34" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f016', '16.16cm', 'left')}{' '}{fill('f017', '16.16cm', 'left')}{' '}{fill('f018', '16.16cm', 'left')}</p>
        <p data-wp="2" data-pi="35" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ fontWeight: 700 }}>{'เดือนที่ 3'}</span>{fill('f019', '13.64cm', 'left')}</p>
        <p data-wp="2" data-pi="36" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{area('f020', '2.25cm')}</p>
        <p data-wp="2" data-section-end="1" data-pi="37" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="38" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ผลที่คาดว่าจะได้รับจากการทำกิจกรรมของโครงการในระยะแรก (3 เดือนแรก) เทียบกับแผนการดำเนินงานในระบบ NRIIS'}</p>
        <p data-wp="3" data-pi="39" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }}>{area('f021', '3.76cm')}</p>
        <p data-wp="3" data-pi="40" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }} />
        <p data-wp="3" data-pi="41" className="gen-p" style={{ marginRight: '-1.53cm', lineHeight: '1.53', fontSize: '16pt', fontWeight: 700 }}>{'รายงานผลผลิต (Output) เชิงปริมาณ/เชิงคุณภาพ เทียบกับแผน (ที่คาดว่าจะได้ในเดือนที่ 6)'}</p>
        <table data-wp="3" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '10.53%' }} />
            <col style={{ width: '17.1%' }} />
            <col style={{ width: '17.11%' }} />
            <col style={{ width: '10.53%' }} />
            <col style={{ width: '9.21%' }} />
            <col style={{ width: '9.22%' }} />
            <col style={{ width: '11.83%' }} />
            <col style={{ width: '14.48%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th rowSpan={3} style={{ backgroundColor: '#FFE599' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '13pt', fontSize: '14pt', fontWeight: 700 }}>{'Platform/Program'}</p>
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '13pt', fontSize: '14pt' }} />
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '13pt', fontSize: '14pt' }} />
              </th>
              <th rowSpan={3} style={{ backgroundColor: '#FFE599' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '13pt', fontSize: '14pt', fontWeight: 700 }}>{'เป้าหมายของแผนงาน'}{' '}{'(Objective : O)'}</p>
              </th>
              <th rowSpan={3} style={{ backgroundColor: '#FFE599' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '13pt', fontSize: '14pt', fontWeight: 700 }}>{'ตัวชี้วัดของแผนงาน'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '13pt', fontSize: '14pt', fontWeight: 700 }}>{'(Key Results : KRs)'}</p>
              </th>
              <th colSpan={4} style={{ backgroundColor: '#FFE599', borderBottom: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '13pt', fontSize: '14pt', fontWeight: 700 }}>{'เป้าหมาย (ผลผลิต) ปี 2563'}</p>
              </th>
              <th rowSpan={3} style={{ backgroundColor: '#FFE599' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '13pt', fontSize: '14pt', fontWeight: 700 }}>{'% ผลเทียบกับเป้าหมาย'}</p>
              </th>
            </tr>
            <tr>
              <th colSpan={3} style={{ backgroundColor: '#FFE599' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '13pt', fontSize: '14pt', fontWeight: 700 }}>{'เชิงปริมาณ'}</p>
              </th>
              <th rowSpan={2} style={{ backgroundColor: '#FFE599' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '13pt', fontSize: '14pt', fontWeight: 700 }}>{'เชิงคุณภาพ'}</p>
              </th>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#FFE599' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '13pt', fontSize: '14pt', fontWeight: 700 }}>{'ผลผลิต'}</p>
              </th>
              <th style={{ backgroundColor: '#FFE599' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '13pt', fontSize: '14pt', fontWeight: 700 }}>{'หน่วยนับ'}</p>
              </th>
              <th style={{ backgroundColor: '#FFE599' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '13pt', fontSize: '14pt', fontWeight: 700 }}>{'จำนวน'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ paddingLeft: '0.01cm', lineHeight: '13pt', fontSize: '14pt' }}>{fill('c000', '100%', 'left')}</p>
                <p className="gen-p gen-blank" style={{ lineHeight: '13pt', fontSize: '14pt' }} />
                <p className="gen-p gen-blank" style={{ lineHeight: '13pt', fontSize: '14pt' }} />
                <p className="gen-p gen-blank" style={{ lineHeight: '13pt', fontSize: '14pt' }} />
                <p className="gen-p gen-blank" style={{ lineHeight: '13pt', fontSize: '14pt' }} />
                <p className="gen-p gen-blank" style={{ lineHeight: '13pt', fontSize: '14pt' }} />
                <p className="gen-p gen-blank" style={{ lineHeight: '13pt', fontSize: '14pt' }} />
                <p className="gen-p gen-blank" style={{ lineHeight: '13pt', fontSize: '14pt' }} />
                <p className="gen-p gen-blank" style={{ lineHeight: '13pt', fontSize: '14pt' }} />
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '13pt', fontSize: '14pt' }}>{fill('c001', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '13pt', fontSize: '14pt' }}>{fill('c002', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '13pt', fontSize: '14pt' }}>{fill('c003', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '13pt', fontSize: '14pt' }}>{fill('c004', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '13pt', fontSize: '14pt' }}>{fill('c005', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '13pt', fontSize: '14pt' }}>{fill('c006', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '13pt', fontSize: '14pt' }}>{fill('c007', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="3" data-pi="91" className="gen-p gen-blank" style={{ marginBottom: '10pt', lineHeight: '1.53' }} />
        <p data-wp="3" data-pi="92" className="gen-p gen-blank" style={{ marginBottom: '10pt', lineHeight: '1.53' }} />
        <p data-wp="3" data-pi="93" className="gen-p gen-blank" style={{ marginBottom: '10pt', lineHeight: '1.53', fontSize: '8pt' }} />
        <p data-wp="3" data-pi="94" className="gen-p" style={{ lineHeight: '1.53', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ลงชื่อ'}{fill('f022', '6.86cm', 'left')}{' หัวหน้าโครงการนักวิจัย'}</p>
        <p data-wp="3" data-pi="95" className="gen-p" style={{ lineHeight: '1.53', fontSize: '16pt' }}>{'   '}<span style={{ display: 'inline-block', width: '0.9cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'('}{fill('f023', '7.86cm', 'left')}{')'}</p>
        <p data-wp="3" data-pi="96" className="gen-p gen-blank" style={{ lineHeight: '1.53' }} />
        <p data-wp="3" data-pi="97" className="gen-p gen-blank" style={{ lineHeight: '1.53' }} />
        <p data-wp="3" data-pi="98" className="gen-p gen-blank" style={{ lineHeight: '1.53' }} />
        <p data-wp="3" data-pi="99" className="gen-p" style={{ lineHeight: '1.53', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ลงชื่อ'}{fill('f024', '6.77cm', 'left')}{' หัวหน้าหน่วยจัดการงานวิจัย'}</p>
        <p data-wp="3" data-pi="100" className="gen-p" style={{ lineHeight: '1.53', fontSize: '16pt' }}>{'   '}<span style={{ display: 'inline-block', width: '0.9cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'('}{fill('f025', '7.86cm', 'left')}{')'}</p>
        <p data-wp="3" data-pi="101" className="gen-p gen-blank" style={{ lineHeight: '1.53' }} />
        <p data-wp="3" data-pi="102" className="gen-p gen-blank" style={{ lineHeight: '1.53' }} />
        <p data-wp="3" data-pi="103" className="gen-p gen-blank" style={{ lineHeight: '1.53' }} />
        <p data-wp="3" data-pi="104" className="gen-p" style={{ lineHeight: '1.53', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ลงชื่อ'}{fill('f026', '8.23cm', 'left')}{'คณบดี'}</p>
        <p data-wp="3" data-pi="105" className="gen-p" style={{ lineHeight: '1.53', fontSize: '16pt' }}>{'    '}<span style={{ display: 'inline-block', width: '0.78cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'('}{fill('f027', '7.86cm', 'left')}{')'}</p>
        <div className="gen-head" style={{ top: '1.25cm' }}>
          <p className="gen-p" style={{ textAlign: 'right', lineHeight: '1.53', fontSize: '16pt' }}>{'สวพ.03'}</p>
        </div>
      </div>
    </>
  )
}

export default Sawapo03InceptionIn
