import { useState } from 'react'
import {
  DownloadIcon,
  HelpIcon,
  NewChatIcon,
  SendIcon,
  SparkleIcon,
  UploadIcon,
  XIcon
} from './Icons'

interface HelpModalProps {
  onClose: () => void
}

const STEPS = [
  {
    icon: <UploadIcon />,
    title: 'อัปโหลดเอกสาร',
    desc: 'คลิกปุ่มแนบไฟล์ข้างกล่องข้อความ และเลือกไฟล์ PDF หรือ Word (.docx)'
  },
  {
    icon: <SendIcon />,
    title: 'พิมพ์คำถามภาษาธรรมชาติ',
    desc: 'พิมพ์คำถามภาษาไทยหรืออังกฤษ เช่น "สรุปเนื้อหาบทที่ 1" หรือ "งบประมาณรวมคือเท่าใด"'
  },
  {
    icon: <SparkleIcon />,
    title: 'อ่านคำตอบเชิงวิชาการ',
    desc: 'AI จะประมวลผลคำตอบจากเนื้อหาไฟล์ของคุณ พร้อมแนะนำคำถามถัดไปให้อัตโนมัติ'
  },
  {
    icon: <NewChatIcon />,
    title: 'สั่งแก้ไขเอกสาร',
    desc: 'ระบุการแก้ไขที่ต้องการ เช่น "เปลี่ยนชื่อผู้วิจัยเป็น สมชาย" แล้วระบบจะปรับแก้ไฟล์ Word ให้ทันที'
  },
  {
    icon: <DownloadIcon />,
    title: 'ตรวจสอบและดาวน์โหลดผลลัพธ์',
    desc: 'คลิกการ์ดไฟล์ในแชทเพื่อเปิดดูตัวอย่างเอกสารในแผงด้านขวา และกดดาวน์โหลดไฟล์อัปเดตกลับไปใช้งาน'
  }
]

const FAQS = [
  {
    q: 'รองรับไฟล์ประเภทใดบ้าง?',
    a: 'รองรับไฟล์ PDF และ Word (.docx) โดยการสั่งแก้ไขเนื้อหาอัตโนมัติจะใช้งานได้กับไฟล์ .docx เท่านั้น'
  },
  {
    q: 'ทำไมถึงอัปโหลดไฟล์ .doc รุ่นเก่าไม่ได้?',
    a: 'ฟอร์แมต .doc รุ่นเก่าไม่รองรับการประมวลผล กรุณาเปิดใน Word แล้วเลือก Save As เป็น .docx ก่อนอัปโหลด'
  },
  {
    q: 'ห้องแชทปกติ กับ โปรเจกต์ ต่างกันอย่างไร?',
    a: 'ห้องแชทคือการสนทนาเดี่ยว ส่วนโปรเจกต์คือแฟ้มสะสมที่จัดกลุ่มหลายห้องแชทของงานวิจัยเรื่องเดียวกันเข้าด้วยกัน'
  },
  {
    q: 'คนอื่นสามารถมองเห็นเอกสารของฉันได้หรือไม่?',
    a: 'ไม่ได้ เอกสารและห้องแชททั้งหมดเป็นสิทธิ์ส่วนบุคคลเฉพาะบัญชีของคุณเท่านั้น'
  },
  {
    q: 'เหตุใดคำตอบบางครั้งจึงมีข้อผิดพลาด?',
    a: 'คำตอบประมวลผลด้วยโมเดล AI ภาษา ซึ่งอาจมีความคลาดเคลื่อนได้ กรุณาตรวจสอบกับเอกสารต้นฉบับในแผงด้านขวาเสมอ'
  },
  {
    q: 'Token คืออะไร และนับอย่างไร?',
    a: 'Token คือหน่วยวัดปริมาณข้อความของ AI โดยนับทั้งส่วนที่อ่าน (เอกสาร+ประวัติแชท) และส่วนที่เขียนตอบ สามารถดูยอดสรุปได้ในหน้าการตั้งค่า'
  },
  {
    q: 'หากลืมรหัสผ่าน ต้องทำอย่างไร?',
    a: 'ระบบยังไม่เปิดให้รีเซ็ตรหัสผ่านด้วยตนเอง กรุณาติดต่อผู้ดูแลระบบเพื่อขอตั้งรหัสผ่านใหม่'
  }
]

const TIPS = [
  'ระบุความต้องการให้ชัดเจน เช่น "สรุปเป็น 5 ข้อสำคัญ" จะได้ผลลัพธ์ดีกว่า "สรุปให้หน่อย"',
  'หากแนบหลายไฟล์ ให้ระบุชื่อไฟล์ในคำถามเพื่อให้ AI ค้นหาข้อมูลได้ตรงจุด',
  'ควรสำรองไฟล์ต้นฉบับไว้เสมอก่อนสั่งให้ AI แก้ไขเนื้อหา',
  'ตั้งชื่อห้องแชทให้สื่อความหมายเพื่อความสะดวกในการค้นหากลับมาดูย้อนหลัง'
]

function HelpModal({ onClose }: HelpModalProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <div className="modal-backdrop center-modal-backdrop" onClick={onClose}>
      <div className="modal-content help-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="page-header" style={{ marginBottom: 0 }}>
            <span className="page-header-icon"><HelpIcon /></span>
            <div>
              <h2 className="modal-title">คำแนะนำและการใช้งาน</h2>
              <p className="page-subtitle">เริ่มต้นใช้งาน AI Mentor และคำถามที่พบบ่อย</p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="ปิดคำแนะนำ">
            <XIcon />
          </button>
        </div>

        <div className="modal-body help-modal-body">
          <section className="help-section">
            <h3 className="help-section-title">เริ่มต้นใช้งานใน 5 ขั้นตอนง่าย ๆ</h3>
            <ol className="help-steps">
              {STEPS.map((step, index) => (
                <li key={step.title} className="help-step">
                  <span className="help-step-icon">{step.icon}</span>
                  <div className="help-step-body">
                    <h4 className="help-step-title">
                      <span className="help-step-no">{index + 1}</span>
                      {step.title}
                    </h4>
                    <p className="help-step-desc">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="help-section">
            <h3 className="help-section-title">คำถามที่พบบ่อย (FAQs)</h3>
            <div className="faq-list">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index
                return (
                  <div key={faq.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                    <button
                      type="button"
                      className="faq-question-btn"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                    >
                      <span className="faq-question-text">{faq.q}</span>
                      <span className="faq-toggle-icon">{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && <div className="faq-answer">{faq.a}</div>}
                  </div>
                )
              })}
            </div>
          </section>

          <section className="help-section">
            <h3 className="help-section-title">เคล็ดลับการใช้งานให้ได้ผลลัพธ์ดียิ่งขึ้น</h3>
            <ul className="help-tips">
              {TIPS.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}

export default HelpModal
