import { fieldKit, pageStyle } from '../fields'
import type { PaperFormProps } from '../types'

/**
 * ฟอร์มรับทราบนโยบายไม่ขยายเวลา (ทุน FF)
 *
 * สร้างจากไฟล์ ฟอร์มรับทราบนโยบายไม่ขยายเวลา.docx ของ สวพ. โดยตรง
 * ลายนิ้วมือต้นฉบับ b69210c76ddf — ไฟล์ที่ผู้ใช้เปิดต้องได้ค่าเดียวกัน ไม่งั้นหน้าเว็บจะไม่ใช้หน้ากระดาษนี้
 * กระดาษ 21.59x27.94cm ขอบ บน2.54cm ขวา2.54cm ล่าง2.54cm ซ้าย2.54cm
 * ข้อความ ขนาดฟอนต์ ระยะเยื้อง และความกว้างช่องกรอกทุกค่าอ่านมาจากไฟล์ต้นฉบับ
 *
 * รหัสช่องกรอก f/g/t/c/s คือ id ที่ form_fields.py สแกนได้จากไฟล์เดียวกัน
 * แก้ไขด้วยมือได้ แต่ห้ามเปลี่ยนรหัสช่อง ไม่งั้นค่าจะไปลงผิดตำแหน่งในไฟล์ Word
 */
const PAGE = pageStyle('21.59cm', '27.94cm', '2.54cm', '2.54cm', '2.54cm', '2.54cm', '16pt')

function NoExtendAckForm(props: PaperFormProps) {
  const { fill } = fieldKit(props)

  return (
    <>
      <div className="paper-page gen-page gen-first" data-page="1" style={PAGE}>
        <p data-wp="1" data-pi="0" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
        <p data-wp="1" data-pi="1" className="gen-p" style={{ textAlign: 'center', textIndent: '1cm', lineHeight: '35pt', fontSize: '29pt', fontWeight: 700, position: 'relative' }}><img src='/aimentor/form-images/NoExtendAckForm/image1.png' alt="" style={{ position: 'absolute', width: '1.29cm', height: '1.5cm', left: '-0cm', top: '-0.28cm' }} />{'          '}<span style={{ fontSize: '11pt' }}>{' '}</span>{'        บันทึกข้อความ'}{fill('g000', '0.77cm')}<span style={{ color: '#ffffff' }}>{'บันทึกข้อความ'}</span></p>
        <p data-wp="1" data-pi="2" className="gen-p has-rule" style={{ lineHeight: '1.33', fontSize: '20pt', fontWeight: 700, position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '2.35cm', top: '0.67cm', width: '13.6cm' }} />{'ส่วนราชการ'}<span style={{ fontSize: '16pt' }}>{'  '}</span></p>
        <p data-wp="1" data-pi="3" className="gen-p has-rule" style={{ lineHeight: '1.33', fontSize: '20pt', fontWeight: 700, position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '8.89cm', top: '0.68cm', width: '7.05cm' }} />
        <span className="gen-rule" style={{ position: 'absolute', left: '0.32cm', top: '0.68cm', width: '7.66cm' }} />{'ที่'}{fill('g001', '1.71cm')}<span style={{ fontSize: '16pt' }}>{'/๒๕๖๗'}</span>{fill('g002', '4.63cm')}{'วันที่'}{fill('t000', '7.24cm', 'left')}</p>
        <p data-wp="1" data-pi="4" className="gen-p has-rule" style={{ lineHeight: '1.33', fontSize: '16pt', position: 'relative' }}>
        <span className="gen-rule" style={{ position: 'absolute', left: '0.93cm', top: '0.68cm', width: '15cm' }} /><span style={{ fontSize: '20pt', fontWeight: 700 }}>{'เรื่อง'}</span>{fill('g003', '0.42cm')}{'รับทราบนโยบายการไม่ขยายเวลา ครั้งที่ ๒ '}</p>
        <p data-wp="1" data-pi="5" className="gen-p" style={{ textAlign: 'justify', textIndent: '-1.27cm', paddingLeft: '1.27cm', marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }}><span style={{ fontWeight: 700 }}>{'เรียน '}</span>{' รองอธิการบดี รองศาสตราจารย์ ดร.เจษฎา มิ่งฉาย'}</p>
        <p data-wp="1" data-pi="6" className="gen-p" style={{ textIndent: '2.5cm', marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }}>{'ข้าพเจ้า '}{fill('f000', '7.50cm', 'left')}{'หัวหน้าโครงการวิจัยเรื่อง'}{fill('f001', '8.05cm', 'left')}{' รับทราบนโยบายการไม่ขยายเวลาครั้งที่ ๒                          ทุนสนับสนุนงานวิจัยมูลฐาน (Fundamental Fund) ประจำปีงบประมาณ พ.ศ. ๒๕๖๗ และจะดำเนินการส่งผลผลิตตามคำรับรองให้แล้วเสร็จตามกำหนดระยะเวลาที่ขอขยายครั้งที่ ๑ ไว้'}</p>
        <p data-wp="1" data-pi="7" className="gen-p gen-blank" style={{ textAlign: 'justify', marginTop: '6pt', lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="8" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="9" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '16pt' }} />
        <p data-wp="1" data-pi="10" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'                                                                 ลงชื่อ'}{fill('f002', '4.57cm')}</p>
        <p data-wp="1" data-pi="11" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'                                                            ('}{fill('f003', '6.22cm', 'left')}{')'}</p>
        <p data-wp="1" data-pi="12" className="gen-p" style={{ lineHeight: '1.33', fontSize: '16pt' }}>{'                                                                   วันที่'}{fill('f004', '1.27cm')}{'/'}{fill('f005', '1.65cm')}{'/'}{fill('f006', '1.65cm')}</p>
        <p data-wp="1" data-pi="13" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
        <p data-wp="1" data-pi="14" className="gen-p gen-blank" style={{ lineHeight: '1.33', fontSize: '12pt' }} />
      </div>
    </>
  )
}

export default NoExtendAckForm
