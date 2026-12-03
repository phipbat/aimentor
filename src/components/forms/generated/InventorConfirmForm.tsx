import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * หนังสือยืนยันการเผยแพร่ผลงานและเป็นผู้ประดิษฐ์
 *
 * สร้างจากไฟล์ แบบฟอร์มหนังสือยืนยันการเผยแพร่ผลงานและเป็นผู้ประดิษฐ์.docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ 46e0ad96dd88 — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21x29.7cm ขอบ บน2.54cm ขวา2.54cm ล่าง2.54cm ซ้าย2.54cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21cm', '29.7cm', '2.54cm', '2.54cm', '2.54cm', '2.54cm', '14pt')

function InventorConfirmForm(props: PaperFormProps) {
  const { fill, area } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <p data-wp="1" data-pi="0" className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '16pt', fontWeight: 700, position: 'relative', isolation: 'isolate' }}><img src='/aimentor/form-images/InventorConfirmForm/image1.png' alt="" style={{ position: 'absolute', width: '1.68cm', height: '2.16cm', left: '2.43cm', top: '-0.57cm', zIndex: -1 }} />{'         หนังสือยืนยันการเผยแพร่ผลงานวิจัยและนวัตกรรม'}</p>
        <p data-wp="1" data-pi="1" className="gen-p" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.44', fontSize: '16pt', fontWeight: 700 }}>{'         สถาบันวิจัยและพัฒนา มหาวิทยาลัยราชภัฏอุตรดิตถ์'}</p>
        <p data-wp="1" data-pi="2" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="3" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'1. ชื่อข้อค้นพบใหม่ในผลงานวิจัยและ/หรือนวัตกรรม '}</p>
        <p data-wp="1" data-pi="4" className="gen-p" style={{ paddingLeft: '1.27cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'(ภาษาไทย)'}{fill('f000', '13.01cm', 'left')}</p>
        <p data-wp="1" data-pi="5" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', textDecoration: 'underline' }}><span style={{ fontWeight: 700 }}>{'2. รายละเอียดข้อค้นพบใหม่เพิ่มเติม'}</span>{' ('}<span style={{ color: '#ff0000' }}>{'เดิม ควรระบุถึง ผลงานคืออะไร แตกต่างจากสิ่งที่ปรากฏอยู่เดิมอย่างไร รายละเอียดของผลงานว่ามีความใหม่ที่ส่วนใด โดยอย่างน้อยควรระบุให้ผู้อ่านเข้าใจในขอบเขตความใหม่ของผลงาน หรืองานวิจัยนี้ไปแก้ปัญหาเดิมอย่างไร'}</span><span style={{ color: '#ff0000' }}>{')'}</span></p>
        <p data-wp="1" data-pi="6" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{area('f001', '1.31cm')}</p>
        <p data-wp="1" data-pi="7" className="gen-p" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'3. การแสดงข้อค้นพบใหม่ต่อสาธารณะ'}</p>
        <table data-wp="1" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '37.46%' }} />
            <col style={{ width: '6.25%' }} />
            <col style={{ width: '6.74%' }} />
            <col style={{ width: '13.59%' }} />
            <col style={{ width: '17.19%' }} />
            <col style={{ width: '18.76%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th rowSpan={2} style={{ backgroundColor: '#D4ECBA' }}>
                <p className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '14pt' }} />
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'รูปแบบของการเปิดเผยงานวิจัยของท่าน'}</p>
              </th>
              <th colSpan={2} style={{ backgroundColor: '#D4ECBA' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'โปรดใส่ √'}</p>
              </th>
              <th rowSpan={2} style={{ backgroundColor: '#D4ECBA' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'วัน เวลา'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ที่ทำการ'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'เปิดเผย'}</p>
              </th>
              <th rowSpan={2} style={{ backgroundColor: '#D4ECBA' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อผลงาน'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ที่เผยแพร่'}</p>
              </th>
              <th rowSpan={2} style={{ backgroundColor: '#D4ECBA' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'รายละเอียดเพิ่มเติม'}</p>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'(ถ้ามี)'}</p>
              </th>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#D4ECBA' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'เคย'}</p>
              </th>
              <th style={{ backgroundColor: '#D4ECBA' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ไม่เคย'}</p>
              </th>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ตีพิมพ์ในวารสาร (Journal หรือ Proceeding)'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c000', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c001', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c002', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c003', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c004', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'โปสเตอร์ในงานประชุม/งานแสดงสินค้า'}</p>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'นานาชาติ '}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c005', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c006', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c007', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c008', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c009', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'วิทยานิพนธ์ ระดับปริญญา \n(ตรี, โท, เอก, อื่นๆ โปรดระบุ'}{fill('f002', '0.37cm')}{') '}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c010', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c011', '100%', 'left')}</p>
              </td>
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
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'นำเสนอรูปแบบอื่น ๆ ในงานประชุม/สัมมนา '}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c015', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c016', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c017', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c018', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c019', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'สื่อแผ่นพับ หนังสือพิมพ์ โทรทัศน์ วิทยุ'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c020', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c021', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c022', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c023', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c024', '100%', 'left')}</p>
              </td>
            </tr>
            <tr>
              <td>
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'การยื่นคำขอรับสิทธิบัตร / อนุสิทธิบัตร'}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c025', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c026', '100%', 'left')}</p>
              </td>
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
                <p className="gen-p" style={{ lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'อื่น ๆ โปรดระบุ'}{fill('f003', '1.27cm')}{' '}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c030', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c031', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c032', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c033', '100%', 'left')}</p>
              </td>
              <td>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c034', '100%', 'left')}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="1" data-pi="73" className="gen-p gen-blank" style={{ textAlign: 'justify', marginTop: '6pt', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="1" data-pi="74" className="gen-p" style={{ textAlign: 'right', marginTop: '6pt', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1cm' }} /><span style={{ display: 'inline-block', width: '0cm' }} /><span style={{ display: 'inline-block', width: '0cm' }} /><span style={{ display: 'inline-block', width: '0cm' }} /><span style={{ display: 'inline-block', width: '0cm' }} />{'**ข้าพเจ้าขอรับรองว่าข้อมูลที่ให้ไว้นี้เป็นความจริงทุกประการ**'}</p>
        <p data-wp="1" data-pi="75" className="gen-p" style={{ textAlign: 'center', marginLeft: '-0.16cm', marginTop: '12pt', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'ลงนาม'}{' '}</p>
        <p data-wp="1" data-pi="76" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="1" data-section-end="1" data-pi="77" className="gen-p" style={{ textAlign: 'center', marginLeft: '-0.16cm', lineHeight: '1.33', fontSize: '14pt' }}>{'          '}<span style={{ display: 'inline-block', width: '0.2cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'          '}<span style={{ display: 'inline-block', width: '0.2cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{' หัวหน้าโครงการ'}</p>
        <p data-wp="2" data-pi="78" className="gen-p" style={{ textAlign: 'center', textIndent: '1.43cm', paddingLeft: '7.46cm', lineHeight: '1.33', fontSize: '14pt' }}>{'   วันที่'}{fill('f004', '4.56cm')}</p>
        <p data-wp="2" data-pi="79" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }} />
        <div data-wp="2" data-pi="80" className="gen-p" style={{ textAlign: 'right', marginLeft: '-0.16cm', marginBottom: '8pt', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700, position: 'relative' }}>
        <div className="gen-shape" style={{ position: 'absolute', width: '0.44cm', height: '0.44cm', top: '0cm', left: '5.31cm', borderRadius: '0.07cm', border: '0.75pt solid #0A111D', boxSizing: 'border-box', pointerEvents: 'none' }} />{'รับทราบและไม่มีข้อขัดข้องในการเปิดเผยผลงานวิจัยและนวัตกรรมดังกล่าว'}</div>
        <p data-wp="2" data-pi="81" className="gen-p" style={{ textAlign: 'center', textIndent: '1.43cm', paddingLeft: '7.46cm', marginTop: '12pt', marginBottom: '8pt', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ลงนาม'}{' '}</p>
        <p data-wp="2" data-pi="82" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="2" data-pi="83" className="gen-p" style={{ textAlign: 'center', marginLeft: '-0.16cm', lineHeight: '1.33', fontSize: '14pt' }}>{'          '}<span style={{ display: 'inline-block', width: '0.2cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'          '}<span style={{ display: 'inline-block', width: '0.2cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'   ผู้อำนวยการสถาบันวิจัยและพัฒนา'}</p>
        <p data-wp="2" data-pi="84" className="gen-p" style={{ textAlign: 'center', textIndent: '1.43cm', paddingLeft: '7.46cm', lineHeight: '1.33', fontSize: '14pt' }}>{'  มหาวิทยาลัยราชภัฏอุตรดิตถ์'}</p>
        <p data-wp="2" data-pi="85" className="gen-p" style={{ textAlign: 'center', textIndent: '1.43cm', paddingLeft: '7.46cm', marginBottom: '8pt', lineHeight: '1.33', fontSize: '14pt' }}>{'    วันที่'}{fill('f005', '4.72cm')}</p>
        <p data-wp="2" data-pi="86" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="2" data-pi="87" className="gen-p gen-blank" style={{ marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="88" className="gen-p gen-blank" style={{ marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="89" className="gen-p gen-blank" style={{ marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="90" className="gen-p gen-blank" style={{ marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="91" className="gen-p gen-blank" style={{ marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="92" className="gen-p gen-blank" style={{ marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="93" className="gen-p gen-blank" style={{ marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="94" className="gen-p gen-blank" style={{ marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="95" className="gen-p gen-blank" style={{ marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="96" className="gen-p gen-blank" style={{ marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="97" className="gen-p gen-blank" style={{ marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="98" className="gen-p gen-blank" style={{ marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="99" className="gen-p gen-blank" style={{ marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="100" className="gen-p gen-blank" style={{ marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="101" className="gen-p gen-blank" style={{ marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="102" className="gen-p gen-blank" style={{ marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-pi="103" className="gen-p gen-blank" style={{ marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="2" data-section-end="1" data-pi="104" className="gen-p gen-blank" style={{ marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="105" className="gen-p gen-blank" style={{ marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="106" className="gen-p gen-blank" style={{ marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="3" data-pi="107" className="gen-p" style={{ textAlign: 'center', textIndent: '1.27cm', marginRight: '-0.58cm', marginTop: '6pt', marginBottom: '8pt', lineHeight: '1.44', fontSize: '15pt', fontWeight: 700, position: 'relative', isolation: 'isolate' }}><img src='/aimentor/form-images/InventorConfirmForm/image2.png' alt="" style={{ position: 'absolute', width: '1.68cm', height: '2.17cm', left: '0.13cm', top: '-0.87cm', zIndex: -1 }} />{'หนังสือยืนยันการเป็นผู้ประดิษฐ์และการมีส่วนร่วมในการเป็นผู้ประดิษฐ์คิดค้นผลงานวิจัยและนวัตกรรม'}{fill('g000', '0.56cm')}{'สถาบันวิจัยและพัฒนา มหาวิทยาลัยราชภัฏอุตรดิตถ์'}</p>
        <p data-wp="3" data-pi="108" className="gen-p" style={{ textIndent: '1.27cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}><span style={{ fontWeight: 700 }}>{'เรื่อง'}</span>{' (ภาษาไทย)'}{fill('f006', '12.33cm', 'left')}</p>
        <p data-wp="3" data-pi="109" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.27cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'ข้าพเจ้าผู้มีรายนามตามหนังสือฉบับนี้ ขอรับรองว่าข้าพเจ้าเป็นผู้ประดิษฐ์คิดค้นผลงานผลงานวิจัยและนวัตกรรมด้วยตนเอง โดยไม่ได้กระทำการใดๆ อันเป็นการละเมิดทรัพย์สินทางปัญญาของผู้อื่น หากปรากฎภายหลังว่าข้าพเจ้าไม่ได้เป็นผู้ประดิษฐ์คิดค้นผลงานวิจัยและนวัตกรรมด้วยตนเอง และก่อให้เกิดความเสียหายแก่บุคคลหนึ่งบุคคลใดหรือแก่มหาวิทยาลัยราชภัฏอุตรดิตถ์ ข้าพเจ้าจะเป็นผู้รับผิดชอบในความเสียหายที่เกิดขึ้นแต่เพียงผู้เดียวทุกประการ'}</p>
        <p data-wp="3" data-pi="110" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.27cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'โดยการเป็นผู้ประดิษฐ์คิดค้นและสัดส่วนการมีส่วนร่วมในการประดิษฐ์คิดค้นผลงานวิจัยและนวัตกรรมในเรื่องดังกล่าวประกอบด้วยบุคคลที่มีรายนามดังต่อไปนี้'}</p>
        <table data-wp="3" className="gen-table" style={{ tableLayout: 'fixed', width: '100%', maxWidth: '100%' }}>
          <colgroup>
            <col style={{ width: '7.81%' }} />
            <col style={{ width: '28.13%' }} />
            <col style={{ width: '26.55%' }} />
            <col style={{ width: '18.75%' }} />
            <col style={{ width: '18.75%' }} />
          </colgroup>
          <tbody>
            <tr>
              <th rowSpan={2} style={{ backgroundColor: '#FFEAAF', borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }} />
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ลำดับที่'}</p>
              </th>
              <th rowSpan={2} style={{ backgroundColor: '#FFEAAF', borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }} />
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ชื่อ นามสกุล'}</p>
              </th>
              <th rowSpan={2} style={{ backgroundColor: '#FFEAAF', borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }} />
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'สังกัด'}</p>
              </th>
              <th colSpan={2} style={{ backgroundColor: '#FFEAAF', borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'สัดส่วน (ร้อยละ)'}</p>
              </th>
            </tr>
            <tr>
              <th style={{ backgroundColor: '#FFEAAF', borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'การมีส่วนร่วมในข้อค้นพบใหม่'}</p>
              </th>
              <th style={{ backgroundColor: '#FFEAAF', borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'การมีส่วนร่วมในการนำผลงานไปใช้ประโยชน์ '}</p>
              </th>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{'1'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c035', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c036', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('f007', '1.27cm')}{'%'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('f008', '1.27cm')}{' %'}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{'2'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c037', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c038', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('f009', '1.27cm')}{'%'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('f010', '1.27cm')}{' %'}</p>
              </td>
            </tr>
            <tr>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{'3'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ lineHeight: '1.33', fontSize: '14pt' }}>{fill('c039', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p gen-cell" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('c040', '100%', 'left')}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{fill('f011', '1.27cm')}{'%'}</p>
              </td>
              <td style={{ borderTop: '0.5pt solid #000', borderLeft: '0.5pt solid #000', borderBottom: '0.5pt solid #000', borderRight: '0.5pt solid #000' }}>
                <p className="gen-p" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }}>{' '}{fill('f012', '1.25cm')}{' %'}</p>
              </td>
            </tr>
          </tbody>
        </table>
        <p data-wp="3" data-pi="142" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '3pt' }} />
        <p data-wp="3" data-pi="143" className="gen-p" style={{ textAlign: 'justify', textIndent: '1.27cm', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'หากมีผลประโยชน์เกิดขึ้นจากการนำผลงานทรัพย์สินทางปัญญาไปใช้ประโยชน์ ให้การจัดสรรผลประโยชน์เป็นไปตามระเบียบ ข้อบังคับ ประกาศของมหาวิทยาลัยราชภัฏอุตรดิตถ์ เว้นแต่ผลงานตกเป็นของผู้ให้ทุนให้การจัดสรรผลประโยชน์เป็นไปตามระเบียบ ข้อบังคับ ประกาศของผู้ให้ทุน      '}</p>
        <p data-wp="3" data-pi="144" className="gen-p gen-blank" style={{ textAlign: 'justify', marginBottom: '8pt', lineHeight: '1.44', fontSize: '5pt' }} />
        <p data-wp="3" data-pi="145" className="gen-p" style={{ textAlign: 'right', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt', fontWeight: 700 }}>{'**ข้าพเจ้าขอรับรองว่าข้อความข้างต้นเป็นความจริงทุกประการ** '}</p>
        <p data-wp="3" data-pi="146" className="gen-p" style={{ textAlign: 'center', textIndent: '1.43cm', paddingLeft: '7.46cm', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'1)'}{'  '}{'ลงนาม'}{' '}</p>
        <p data-wp="3" data-pi="147" className="gen-p gen-blank" style={{ textAlign: 'right', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="3" data-section-end="1" data-pi="148" className="gen-p" style={{ textAlign: 'center', textIndent: '1.43cm', paddingLeft: '6.19cm', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.11cm' }} />{'2)'}{'  '}{'ลงนาม'}{' '}</p>
        <p data-wp="4" data-pi="149" className="gen-p gen-blank" style={{ textAlign: 'right', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="4" data-pi="150" className="gen-p" style={{ textAlign: 'center', textIndent: '1.43cm', paddingLeft: '6.19cm', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}><span style={{ display: 'inline-block', width: '1.11cm' }} />{'3)'}{'  '}{'ลงนาม'}{' '}</p>
        <p data-wp="4" data-pi="151" className="gen-p gen-blank" style={{ textAlign: 'right', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="4" data-pi="152" className="gen-p" style={{ textAlign: 'right', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }}>{'วันที่'}{fill('f013', '4.88cm')}</p>
        <div data-wp="4" data-pi="153" className="gen-p" style={{ textAlign: 'right', marginLeft: '-0.16cm', marginBottom: '8pt', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700, position: 'relative' }}>
        <div className="gen-shape" style={{ position: 'absolute', width: '0.44cm', height: '0.44cm', top: '0.02cm', left: '3.93cm', borderRadius: '0.07cm', border: '0.75pt solid #0A111D', boxSizing: 'border-box', pointerEvents: 'none' }} />{'รับทราบสัดส่วนการมีส่วนร่วมในการประดิษฐ์คิดค้นผลงานวิจัยและนวัตกรรมดังกล่าว'}</div>
        <p data-wp="4" data-pi="154" className="gen-p" style={{ textAlign: 'center', textIndent: '1.43cm', paddingLeft: '7.46cm', marginTop: '12pt', marginBottom: '8pt', lineHeight: '1.33', fontSize: '14pt', fontWeight: 700 }}>{'ลงนาม'}{' '}</p>
        <p data-wp="4" data-pi="155" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '14pt' }} />
        <p data-wp="4" data-pi="156" className="gen-p" style={{ textAlign: 'center', marginLeft: '-0.16cm', lineHeight: '1.33', fontSize: '14pt' }}>{'          '}<span style={{ display: 'inline-block', width: '0.2cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'          '}<span style={{ display: 'inline-block', width: '0.2cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} /><span style={{ display: 'inline-block', width: '1.27cm' }} />{'   ผู้อำนวยการสถาบันวิจัยและพัฒนา'}</p>
        <p data-wp="4" data-pi="157" className="gen-p" style={{ textAlign: 'center', textIndent: '1.43cm', paddingLeft: '7.46cm', lineHeight: '1.33', fontSize: '14pt' }}>{'  มหาวิทยาลัยราชภัฏอุตรดิตถ์'}</p>
        <p data-wp="4" data-pi="158" className="gen-p gen-blank" style={{ textAlign: 'center', lineHeight: '1.33', fontSize: '5pt' }} />
        <p data-wp="4" data-pi="159" className="gen-p" style={{ textAlign: 'center', textIndent: '1.43cm', paddingLeft: '7.46cm', marginBottom: '8pt', lineHeight: '1.33', fontSize: '14pt' }}>{'    วันที่'}{fill('f014', '4.72cm')}</p>
        <p data-wp="4" data-pi="160" className="gen-p gen-blank" style={{ marginTop: '4pt', marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="4" data-pi="161" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44', fontSize: '14pt' }} />
        <p data-wp="4" data-pi="162" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44' }} />
        <p data-wp="4" data-pi="163" className="gen-p gen-blank" style={{ marginBottom: '8pt', lineHeight: '1.44' }} />
        <p data-wp="4" data-pi="164" className="gen-p gen-blank" style={{ textAlign: 'center', marginBottom: '8pt', lineHeight: '1.44' }} />
        <p data-wp="4" data-pi="165" className="gen-p gen-blank" style={{ marginBottom: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
      </div>
    </>
  )
}

export default InventorConfirmForm
