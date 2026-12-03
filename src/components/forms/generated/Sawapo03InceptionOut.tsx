import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * สวพ. 03 รายงานกิจกรรมเบื้องต้น (ทุนภายนอก)
 *
 * สร้างจากไฟล์ แบบฟอร์ม สวพ.03 แบบการจัดทำรายงานกิจกรรมเบื้องต้น (Inception Report).docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ 091f35dd7a8e — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21x29.7cm ขอบ บน2cm ขวา2cm ล่าง0.5cm ซ้าย2.54cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21cm', '29.7cm', '2cm', '2cm', '0.5cm', '2.54cm', '16pt')

function Sawapo03InceptionOut(props: PaperFormProps) {
  const { fill, area } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <p data-wp="1" data-pi="0" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.53', fontSize: '18pt', fontWeight: 700 }}>{'แบบการจัดทำรายงานกิจกรรมเบื้องต้น (Inception Report)'}</p>
        <p data-wp="1" data-pi="1" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.53', fontSize: '18pt', fontWeight: 700 }}>{'งานวิจัยภายใต้ทุนสนับสนุนการวิจัย จาก '}<span style={{ textDecoration: 'underline', color: '#ff0000' }}>{'ระบุแหล่งทุน'}</span><span style={{ color: '#ff0000' }}>{' '}</span></p>
        <p data-wp="1" data-pi="2" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.53', fontSize: '18pt', fontWeight: 700 }}>{'ประจำปีงบประมาณ พ.ศ. '}{fill('f000', '2.37cm')}</p>
        <p data-wp="1" data-pi="3" className="gen-p gen-blank" style={{ marginTop: '6pt', marginBottom: '6pt', lineHeight: '1.33', fontSize: '4pt' }} />
        <p data-wp="1" data-pi="4" className="gen-p" style={{ marginTop: '6pt', marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'โครงการ : '}{' '}{fill('l000', '14.11cm', 'left')}</p>
        <p data-wp="1" data-pi="5" className="gen-p" style={{ marginTop: '6pt', marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'หัวหน้าโครงการ : '}{' '}{fill('l001', '12.96cm', 'left')}</p>
        <p data-wp="1" data-pi="6" className="gen-p" style={{ marginTop: '6pt', marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'งบประมาณที่ได้รับ : '}{' '}{fill('l002', '12.57cm', 'left')}</p>
        <p data-wp="1" data-pi="7" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'หลักการและเหตุผลในการทำกิจกรรม (พอสังเขป):'}</p>
        <p data-wp="1" data-pi="8" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }}>{area('f001', '3.76cm')}</p>
        <p data-wp="1" data-pi="9" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'วัตถุประสงค์ของโครงการ:'}</p>
        <p data-wp="1" data-pi="10" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }}>{area('f002', '3.76cm')}<span style={{ fontWeight: 700 }}>{'แผนการดำเนินกิจกรรมระยะแรก (3 เดือนแรก)'}</span></p>
        <p data-wp="1" data-pi="11" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ fontWeight: 700 }}>{'เดือนที่ 1'}</span>{fill('f003', '13.64cm', 'left')}</p>
        <p data-wp="1" data-pi="12" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f004', '16.22cm', 'left')}{fill('f004_s2', '16.58cm', 'left')}{' '}{fill('f005', '14.62cm', 'left')}{fill('f005_s2', '1.78cm')}<span style={{ display: 'inline-block', width: '0.76cm' }} /><span style={{ fontWeight: 700 }}>{'เดือนที่ 2'}</span>{fill('f006', '12.40cm', 'left')}{fill('f006_s2', '1.40cm')}</p>
        <p data-wp="1" data-pi="13" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{fill('f007', '16.16cm', 'left')}{' '}{fill('f008', '16.16cm', 'left')}{' '}{fill('f009', '16.16cm', 'left')}</p>
        <p data-wp="1" data-section-end="1" data-pi="14" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ fontWeight: 700 }}>{'เดือนที่ 3'}</span>{fill('f010', '13.64cm', 'left')}</p>
        <p data-wp="2" data-pi="15" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{area('f011', '2.25cm')}<span style={{ fontWeight: 700 }}>{'ผลที่คาดว่าจะได้รับจากการทำกิจกรรมของโครงการในระยะแรก (3 เดือนแรก) เทียบกับแผนการดำเนินงานในระบบ NRIIS'}</span></p>
        <p data-wp="2" data-pi="16" className="gen-p" style={{ marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }}>{area('f012', '3.76cm')}</p>
        <p data-wp="2" data-pi="17" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }} />
        <p data-wp="2" data-pi="18" className="gen-p" style={{ marginRight: '-1.53cm', lineHeight: '1.53', fontSize: '16pt', fontWeight: 700 }}>{'รายงานผลผลิต (Output) เชิงปริมาณ/เชิงคุณภาพ เทียบกับแผน (ที่คาดว่าจะได้ในเดือนที่ 6)'}</p>
        <table data-wp="2" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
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
        <p data-wp="2" data-pi="68" className="gen-p gen-blank" style={{ marginBottom: '10pt', lineHeight: '1.53' }} />
        <p data-wp="2" data-pi="69" className="gen-p gen-blank" style={{ marginBottom: '10pt', lineHeight: '1.53' }} />
        <p data-wp="2" data-pi="70" className="gen-p gen-blank" style={{ marginBottom: '10pt', lineHeight: '1.53', fontSize: '8pt' }} />
        <p data-wp="2" data-pi="71" className="gen-p" style={{ lineHeight: '1.53', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ลงชื่อ'}{fill('f013', '6.86cm', 'left')}{' นักวิจัย'}</p>
        <p data-wp="2" data-pi="72" className="gen-p" style={{ lineHeight: '1.53', fontSize: '16pt' }}>{'   '}<span style={{ display: 'inline-block', width: '0.9cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'('}{fill('f014', '7.86cm', 'left')}{')'}</p>
        <p data-wp="2" data-pi="73" className="gen-p gen-blank" style={{ lineHeight: '1.53' }} />
        <p data-wp="2" data-pi="74" className="gen-p gen-blank" style={{ lineHeight: '1.53' }} />
        <p data-wp="2" data-pi="75" className="gen-p gen-blank" style={{ lineHeight: '1.53' }} />
        <p data-wp="2" data-pi="76" className="gen-p" style={{ lineHeight: '1.53', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ลงชื่อ'}{fill('f015', '6.77cm', 'left')}{' หัวหน้าหน่วยจัดการงานวิจัย'}</p>
        <p data-wp="2" data-pi="77" className="gen-p" style={{ lineHeight: '1.53', fontSize: '16pt' }}>{'   '}<span style={{ display: 'inline-block', width: '0.9cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'('}{fill('f016', '7.86cm', 'left')}{')'}</p>
        <p data-wp="2" data-pi="78" className="gen-p gen-blank" style={{ lineHeight: '1.53' }} />
        <p data-wp="2" data-pi="79" className="gen-p gen-blank" style={{ lineHeight: '1.53' }} />
        <p data-wp="2" data-pi="80" className="gen-p gen-blank" style={{ lineHeight: '1.53' }} />
        <p data-wp="2" data-pi="81" className="gen-p" style={{ lineHeight: '1.53', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ลงชื่อ'}{fill('f017', '8.23cm', 'left')}{'คณบดี'}</p>
        <p data-wp="2" data-pi="82" className="gen-p" style={{ lineHeight: '1.53', fontSize: '16pt' }}>{'    '}<span style={{ display: 'inline-block', width: '0.78cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'('}{fill('f018', '7.86cm', 'left')}{')'}</p>
        <div className="gen-head" style={{ top: '1.25cm' }}>
          <p className="gen-p" style={{ textAlign: 'right', lineHeight: '1.53', fontSize: '16pt' }}>{'สวพ.03'}</p>
        </div>
      </div>
    </>
  )
}

export default Sawapo03InceptionOut
