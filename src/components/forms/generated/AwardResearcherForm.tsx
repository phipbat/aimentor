import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * แบบเสนอชื่อรางวัลนักวิจัยดีเด่น 2568
 *
 * สร้างจากไฟล์ แบบเสนอชื่อผู้ที่สมควรได้รับรางวัล นักวิจัยดีเด่น มหาวิทยาลัยราชภัฏอุตรดิตถ์ ประจำปีการศึกษา 2568.docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ 5875bb749021 — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21x29.7cm ขอบ บน2.25cm ขวา2.54cm ล่าง1.5cm ซ้าย2.25cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21cm', '29.7cm', '2.25cm', '2.54cm', '1.5cm', '2.25cm', '16pt')

function AwardResearcherForm(props: PaperFormProps) {
  const { fill, area, tick } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <div data-wp="1" data-pi="0" className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '18pt', fontWeight: 700, position: 'relative' }}>
        <div className="gen-shape" style={{ position: 'absolute', width: '0.9cm', height: '0.93cm', top: '-1.47cm', left: '7.78cm', borderRadius: '50%', background: '#FFFFFF', boxSizing: 'border-box', pointerEvents: 'none' }} />{'แบบเสนอชื่อผู้ที่สมควรได้รับรางวัล นักวิจัยดีเด่น'}</div>
        <p data-wp="1" data-pi="1" className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '18pt', fontWeight: 700 }}>{'มหาวิทยาลัยราชภัฏอุตรดิตถ์ ประจำปีการศึกษา 2568'}</p>
        <p data-wp="1" data-pi="2" className="gen-p" style={{ textAlign: 'center', textIndent: '-0.32cm', paddingLeft: '0.32cm', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{'--------------------------------------------------------------------'}</p>
        <p data-wp="1" data-pi="3" className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'ข้อ 1'}</span>{' ประเภทของนักวิจัยที่เสนอชื่อให้เป็นนักวิจัยดีเด่น    '}</p>
        <p data-wp="1" data-pi="4" className="gen-p" style={{ textIndent: '1.27cm', paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_sym4_0', 'box')}{'  นักวิจัยดีเด่นด้านวิทยาศาสตร์และเทคโนโลยี'}</p>
        <p data-wp="1" data-pi="5" className="gen-p" style={{ textIndent: '1.27cm', paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_sym5_0', 'box')}{'  นักวิจัยดีเด่นด้านนวัตกรรม และความรู้'}</p>
        <p data-wp="1" data-pi="6" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{tick('x_sym6_0', 'box')}{'  นักวิจัยดีเด่นด้านสังคมศาสตร์และมนุษยศาสตร์'}</p>
        <p data-wp="1" data-pi="7" className="gen-p" style={{ textIndent: '1.27cm', paddingLeft: '1.27cm', lineHeight: '1.33', fontSize: '16pt' }}>{tick('x_sym7_0', 'box')}{'  นักวิจัยดีเด่นด้านการศึกษา'}</p>
        <p data-wp="1" data-pi="8" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{tick('x_sym8_0', 'box')}{'  นักวิจัยดีเด่นด้านพันธกิจสัมพันธ์'}</p>
        <p data-wp="1" data-pi="9" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{tick('x_sym9_0', 'box')}{'  นักวิจัยดีเด่นด้านการพัฒนาความเป็นผู้ประกอบการให้กับนักศึกษา'}</p>
        <p data-wp="1" data-pi="10" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="11" className="gen-p" style={{ textAlign: 'justify', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'ข้อ 2'}</span>{' ข้อมูลทั่วไปของนักวิจัยที่ได้รับการเสนอชื่อเพื่อขอรับรางวัลนักวิจัยดีเด่น '}</p>
        <p data-wp="1" data-pi="12" className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{'        ชื่อ'}{fill('f000', '5.12cm')}{'นามสกุล'}{fill('f001', '5.12cm')}{'อายุ'}{fill('f002', '2.10cm')}{'ปี'}</p>
        <p data-wp="1" data-pi="13" className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ display: 'inline-block', width: '1cm' }} />{'ตำแหน่ง'}{fill('f003', '13.62cm', 'left')}</p>
        <p data-wp="1" data-pi="14" className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{'        หน่วยงานที่สังกัด'}{fill('f004', '12.15cm', 'left')}{'   '}</p>
        <p data-wp="1" data-pi="15" className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{'        หมายเลขโทรศัพท์เคลื่อนที่ (โปรดระบุ)'}{fill('f005', '9.23cm', 'left')}</p>
        <p data-wp="1" data-pi="16" className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{'        ไปรษณีย์อิเล็กทรอนิกส์ (E-mail)'}{fill('f006', '10.15cm', 'left')}</p>
        <p data-wp="1" data-pi="17" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="18" className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'ข้อ 3'}</span>{' ประวัติการทำงานวิจัย ( ย้อนหลัง 2 ปี พ.ศ. 2566- 2567)'}</p>
        <p data-wp="1" data-pi="19" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <table data-wp="1" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '12.66%' }} />
            <col style={{ width: '17.77%' }} />
            <col style={{ width: '24%' }} />
            <col style={{ width: '11.5%' }} />
            <col style={{ width: '18.68%' }} />
            <col style={{ width: '15.38%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ปี พ.ศ.'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'แหล่งทุน'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'โครงการวิจัย/บริการวิชาการ'}</p>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'(ชุดโครงการ/โครงการย่อย/โครงการเดี่ยว)'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'งบประมาณ '}</p>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'(บาท)'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'คณะนักวิจัย '}</p>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'(สัดส่วนร้อยละ)'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'การบูรณาการ**'}</p>
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }} />
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ textDecoration: 'underline', color: '#ff0000' }}>{'ตย.'}</span><span style={{ color: '#ff0000' }}>{' 2566'}</span></p>
              </td>
              <td>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'มหาวิทยาลัยราชภัฏอุตรดิตถ์'}</span></p>
              </td>
              <td>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'การทดสอบการเรียนรู้ของนักวิจัย (โครงการเดี่ยว)'}</span></p>
              </td>
              <td>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'50,000'}</span></p>
              </td>
              <td>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'นาย ก  ขับจา (50%)'}</span></p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'นาย ข'}</span>{fill('g000', '0.42cm')}<span style={{ color: '#ff0000' }}>{'รักษา(30%)'}</span></p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'นาย ค'}</span>{fill('g001', '0.37cm')}<span style={{ color: '#ff0000' }}>{'รักดี 20%)'}</span></p>
              </td>
              <td>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'การเรียนการสอน (วิชาการคิดและวิเคราะห์)'}</span></p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="1" data-pi="38" className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '14pt', fontStyle: 'italic' }}>{'*คณะกรรมการจะตรวจสอบข้อมูลจากฐานข้อมูลงานวิจัย มหาวิทยาลัยราชภัฏอุตรดิตถ์ และระบบ NRIIS'}</p>
        <p data-wp="1" data-pi="39" className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '14pt', fontStyle: 'italic' }}>{'** การบูรณาการ: ให้ระบุ ว่า งานวิจัยนำมาบูรณาการ กับ การเรียนการสอน (ระบุชื่อวิชาที่นักวิจัยเป็นผู้สอน) การบริการวิชาการ และ การทำนุบำรุงศิบปวัฒนธรรม (ระบุชื่อโครงการบริการวิชาการ / การทำนุบำรุงศิลปวัฒนธรรม ที่นักวิจัยเป็นผู้จัดกิจกรรม) สำหรับผู้สมัครนักวิจัยดีเด่นด้านการจัดการความรู้ และบริการวิชาการ ให้ระบุการบูรณาการกับงานวิจัย (ระบุชื่อเรื่องงานวิจัย)'}</p>
        <p data-wp="1" data-pi="40" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="1" data-section-end="1" data-pi="41" className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'ข้อ 4'}</span>{' ประวัติการได้รับรางวัลหรือประกาศเกียรติคุณ (ย้อนหลัง 2 ปี พ.ศ. 2566- 2567)'}</p>
        <p data-wp="2" data-pi="42" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <table data-wp="2" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '13.16%' }} />
            <col style={{ width: '18.42%' }} />
            <col style={{ width: '25%' }} />
            <col style={{ width: '19.65%' }} />
            <col style={{ width: '23.77%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'วัน เดือน ปี'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'รางวัล'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ผลงาน'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ชื่องาน'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'งานวิจัยที่ใช้ประกวด (แหล่งทุน)'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', textDecoration: 'underline' }}><span style={{ color: '#ff0000' }}>{'ตย. '}</span></p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'1 ธันวาคม  2567'}</span></p>
              </td>
              <td>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'โปสเตอร์นำเสนอดีเด่น'}</span></p>
              </td>
              <td>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'โปสเตอร์ เรื่อง การศึกษาการเรียนรู้ของนักวิจัย'}</span></p>
              </td>
              <td>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'งานประชุมวิชาการระดับชาติ ครั้งที่ 1มหาวิทยาลัยราชภัฏอุตรดิตถ์'}</span></p>
              </td>
              <td>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'การศึกษาผลของการเรียนรู้เชิงพฤติกรรมของนักวิจัย (ทุน วช 65)'}</span></p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c000', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c001', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c002', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c003', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c004', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c005', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c006', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c007', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c008', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c009', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c010', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c011', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c012', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c013', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c014', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c015', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c016', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c017', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c018', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c019', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="2" data-pi="74" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="75" className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'ข้อ 5'}</span>{' สรุปผลงานวิจัยที่โดดเด่นของท่าน ระหว่างปี พ.ศ. 2566- 2567'}</p>
        <p data-wp="2" data-pi="76" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <table data-wp="2" data-section-end="1" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '12.1%' }} />
            <col style={{ width: '26.05%' }} />
            <col style={{ width: '14.34%' }} />
            <col style={{ width: '18.12%' }} />
            <col style={{ width: '29.39%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ปี'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'งานวิจัย (แหล่งทุน)'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ผู้ร่วมวิจัย'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ผู้ใช้ประโยชน์'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'OUTPUT/OUTCOME/IMPACT'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c020', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c021', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c022', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c023', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{'OUTPUT'}{fill('f007', '2.93cm')}{fill('f007_s2', '0.77cm')}</p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{area('f008', '1.5cm')}</p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{area('f009', '1.5cm')}</p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{'OUTCOME'}{fill('f010', '2.61cm')}{fill('f010_s2', '0.73cm')}</p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{area('f011', '1.5cm')}</p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{area('f012', '1.5cm')}</p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{'IMPACT'}{fill('f013', '3.09cm')}{fill('f013_s2', '0.78cm')}</p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{area('f014', '1.5cm')}</p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{area('f015', '1.5cm')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c024', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c025', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c026', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c027', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{'OUTPUT'}{fill('f016', '2.93cm')}{fill('f016_s2', '0.77cm')}</p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{area('f017', '1.5cm')}</p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{area('f018', '1.5cm')}</p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{'OUTCOME'}{fill('f019', '2.61cm')}{fill('f019_s2', '0.73cm')}</p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{area('f020', '1.5cm')}</p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{area('f021', '1.5cm')}</p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{'IMPACT'}{fill('f022', '3.09cm')}{fill('f022_s2', '0.78cm')}</p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{area('f023', '1.5cm')}</p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{area('f024', '1.5cm')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c028', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-blank" />
              </td>
              <td>
                <p className="gen-p gen-blank" />
              </td>
              <td>
                <p className="gen-p gen-blank" />
              </td>
              <td>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{'OUTPUT'}{fill('f025', '2.93cm')}{fill('f025_s2', '0.77cm')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-blank" />
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c029', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c030', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c031', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{area('f026', '1.5cm')}</p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{area('f027', '1.5cm')}</p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{'OUTCOME'}{fill('f028', '2.61cm')}{fill('f028_s2', '0.73cm')}</p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{area('f029', '1.5cm')}</p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{area('f030', '1.5cm')}</p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{'IMPACT'}{fill('f031', '3.09cm')}{fill('f031_s2', '0.78cm')}</p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{area('f032', '1.5cm')}</p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{area('f033', '1.5cm')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="3" data-pi="121" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="122" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="123" className="gen-p" style={{ textIndent: '-0.01cm', paddingLeft: '0.06cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ข้อ 6'}{' การสร้างพื้นที่ต้นแบบ '}<span style={{ color: '#ff0000' }}>{'(กำหนดให้ผู้สมัครในประเภทนักวิจัยดีเด่นด้านการจัดการความรู้ และบริการวิชาการ และนักวิจัยดีเด่นด้านพันธกิจสัมพันธ์ จำเป็นต้องกรอก)'}</span>{'\n'}</p>
        <table data-wp="3" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '12.1%' }} />
            <col style={{ width: '26.05%' }} />
            <col style={{ width: '14.34%' }} />
            <col style={{ width: '18.12%' }} />
            <col style={{ width: '29.39%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ปี'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'งานวิจัย (แหล่งทุน)'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'ผู้ร่วมวิจัย'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ textAlign: 'center', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'พื้นที่ต้นแบบ (ด้าน)'}</p>
              </th>
              <th>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}>{'กลไกการพัฒนาพื้นที่ต้นแบบ '}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ textDecoration: 'underline', color: '#ff0000' }}>{'ตย.'}</span><span style={{ color: '#ff0000' }}>{' ๒๕๖๕'}</span></p>
              </td>
              <td>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'การศึกษาผลของการเรียนรู้เชิงพฤติกรรมของนักวิจัย (ทุน วช 66)'}</span></p>
              </td>
              <td>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'นาย ก  ขับจา '}</span></p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'นาย ข'}</span>{fill('g002', '0.42cm')}<span style={{ color: '#ff0000' }}>{'รักษา '}</span></p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'นาย ค'}</span>{fill('g003', '0.42cm')}<span style={{ color: '#ff0000' }}>{'รักดี '}</span></p>
              </td>
              <td>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'กลุ่มเกษตรกรแปรรูปไม้ผล ตำบลทุ่งยั้ง อำเภอลับแล จังหวัดอุตรดิตถ์ (ด้านพลังงาน)'}</span></p>
              </td>
              <td>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'1. ศึกษาปัญหาร่สมกับพื้นที่'}</span></p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'2. ออกแบบการสร้างนวัตกรรมพื้นที่'}</span></p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'3. จัดอบรมองค์ความรู้เรื่องกระบวนการวิจัยการประหยัดพลังงานในการแปรรูปให้พื้นที่'}</span></p>
                <p className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ color: '#ff0000' }}>{'4. เกิดนักวิจัยในพื้นที่อย่างยั่งยืน'}</span></p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c032', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c033', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c034', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c035', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{fill('c036', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="3" data-pi="144" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="145" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="146" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'ข้อ 7'}</span>{' ระบบและกลไก'}</p>
        <p data-wp="3" data-pi="147" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'7.1 ระบบและกลไกในการพัฒนาข้อเสนอระดับชุดโครงการ '}<span style={{ color: '#ff0000' }}>{'(สำหรับผู้สมัครในประเภท นักจัดการงานวิจัยดีเด่น)'}</span></p>
        <p data-wp="3" data-pi="148" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{area('f034', '1.5cm')}</p>
        <p data-wp="3" data-pi="149" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="150" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-section-end="1" data-pi="151" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} />{'7.2 ระบบและกลไกในการพัฒนานักศึกษาสู่การเป็นผู้ประกอบการ '}<span style={{ color: '#ff0000' }}>{'(สำหรับผู้สมัครในประเภท นักวิจัยดีเด่นด้านการพัฒนาความเป็นผู้ประกอบการให้กับนักศึกษา)'}</span></p>
        <p data-wp="4" data-pi="152" className="gen-p" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }}>{area('f035', '3cm')}</p>
        <p data-wp="4" data-pi="153" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="154" className="gen-p gen-blank" style={{ textAlign: 'justify', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="155" className="gen-p" style={{ paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt' }}>{'ทั้งนี้  ข้าพเจ้าขอรับรองว่าข้อความข้างต้นเป็นจริงและถูกต้องทุกประการ'}</p>
        <div data-wp="4" data-pi="156" className="gen-p" style={{ textIndent: '-0.95cm', paddingLeft: '0.95cm', paddingRight: '0.05cm', lineHeight: '1.33', fontSize: '16pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '9.77cm', height: '5.66cm', top: '0.02cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: 'transparent', left: '7.07cm' }}>
          <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
          <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}><span className="gen-dots" style={{ width: '9.23cm' }} /></p>
          <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
          <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'('}<span className="gen-dots" style={{ width: '8.96cm' }} />{')\n'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'เจ้าของผลงาน'}</p>
          <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '8.5cm' }} /></p>
        </div></div>
        <p data-wp="4" data-pi="157" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="158" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="159" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="160" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="161" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="162" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="163" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="164" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <div data-wp="4" data-pi="165" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '9.77cm', height: '5.8cm', top: '0.75cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '-1.69cm', border: '0.5pt solid #000' }}>
          <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}><span className="gen-dots" style={{ width: '0.46cm' }} />{'เห็นควรให้เข้ารับการคัดเลือก'}<span className="gen-dots" style={{ width: '1.1cm' }} />{'\n'}</p>
          <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'('}<span className="gen-dots" style={{ width: '8.78cm' }} />{')\n'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'หัวหน้าหน่วยจัดการงานวิจัยคณะ'}<span className="gen-dots" style={{ width: '4.3cm' }} /></p>
          <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '8.5cm' }} /></p>
        </div></div>
        <div data-wp="4" data-pi="166" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt', position: 'relative' }}>
        <div className="gen-textbox" style={{ position: 'absolute', width: '9.77cm', height: '5.8cm', top: '0.11cm', padding: '0.13cm 0.25cm 0.13cm 0.25cm', boxSizing: 'border-box', overflow: 'hidden', background: '#FFFFFF', left: '8.21cm', border: '0.5pt solid #000' }}>
          <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}><span className="gen-dots" style={{ width: '0.46cm' }} />{'เห็นควรให้เข้ารับการคัดเลือก'}<span className="gen-dots" style={{ width: '1.1cm' }} />{'\n'}</p>
          <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'('}<span className="gen-dots" style={{ width: '8.59cm' }} />{')\n'}</p>
          <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt' }}>{'คณบดี/ผู้อำนวยการ'}<span className="gen-dots" style={{ width: '5.67cm' }} /></p>
          <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'วันที่'}<span className="gen-dots" style={{ width: '8.5cm' }} /></p>
        </div></div>
        <p data-wp="4" data-pi="167" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="168" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="169" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="4" data-pi="170" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="4" data-pi="171" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
      </div>
    </>
  )
}

export default AwardResearcherForm
