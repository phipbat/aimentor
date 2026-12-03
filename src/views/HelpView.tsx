import { useState } from 'react'
import {
  DownloadIcon,
  HelpIcon,
  NewChatIcon,
  SendIcon,
  SparkleIcon,
  UploadIcon
} from '../components/Icons'

const STEPS = [
  {
    icon: <UploadIcon />,
    title: 'อัปโหลดเอกสาร',
    desc: 'กดปุ่มแนบไฟล์ข้างช่องพิมพ์ข้อความ แล้วเลือกไฟล์ PDF หรือ Word (.docx)'
  },
  {
    icon: <SendIcon />,
    title: 'ถามด้วยภาษาพูดได้เลย',
    desc: 'พิมพ์คำถามเป็นภาษาไทยหรืออังกฤษก็ได้ เช่น "สรุปบทที่ 1 ให้หน่อย" หรือ "งบประมาณรวมเท่าไร"'
  },
  {
    icon: <SparkleIcon />,
    title: 'อ่านคำตอบ',
    desc: 'คำตอบอ้างอิงจากเนื้อหาในไฟล์ของคุณ และมีคำถามต่อเนื่องแนะนำไว้ใต้คำตอบทุกครั้ง'
  },
  {
    icon: <NewChatIcon />,
    title: 'สั่งให้แก้เอกสาร',
    desc: 'บอกสิ่งที่ต้องการแก้ เช่น "เปลี่ยนชื่อนักวิจัยเป็นสมชาย" ระบบจะแก้ในไฟล์ต้นฉบับให้'
  },
  {
    icon: <DownloadIcon />,
    title: 'ตรวจผลลัพธ์',
    desc: 'กดการ์ดไฟล์ในห้องแชทเพื่อเปิดเอกสารในแผงด้านขวา แล้วตรวจดูจุดที่แก้ไป'
  }
]

const FAQS = [
  {
    q: 'รองรับไฟล์ชนิดไหนบ้าง',
    a: 'PDF และ Word (.docx) ส่วนการแก้ไขอัตโนมัติทำได้เฉพาะไฟล์ .docx เพราะ PDF ไม่ได้ออกแบบมาให้เขียนข้อความทับภายหลัง'
  },
  {
    q: 'ทำไมอัปโหลดไฟล์ .doc แบบเก่าไม่ได้',
    a: 'ระบบอ่านไฟล์รูปแบบ .doc เดิมไม่ได้ ให้เปิดใน Word แล้วสั่ง Save As บันทึกเป็น .docx ก่อนอัปโหลด'
  },
  {
    q: 'ห้องแชทกับโปรเจกต์ต่างกันอย่างไร',
    a: 'ห้องแชทคือบทสนทนาหนึ่งชุด ส่วนโปรเจกต์คือโฟลเดอร์ที่รวมหลายห้องแชทของงานเดียวกันไว้ด้วยกัน จะได้แยกงานวิจัยแต่ละเรื่องออกจากกัน'
  },
  {
    q: 'คนอื่นเห็นเอกสารของเราไหม',
    a: 'ไม่เห็น ห้องแชทและโปรเจกต์ผูกกับบัญชีของคุณ ผู้ใช้คนอื่นเปิดดูไม่ได้ และตอนนี้ยังไม่มีช่องทางแชร์ให้คนอื่น'
  },
  {
    q: 'ทำไมบางครั้งคำตอบถึงผิด',
    a: 'คำตอบสร้างจากโมเดล AI จึงคลาดเคลื่อนได้ เรื่องที่สำคัญให้เปิดเอกสารต้นฉบับในแผงด้านข้างแล้วตรวจสอบเองทุกครั้ง'
  },
  {
    q: 'token คืออะไร',
    a: 'token คือหน่วยที่โมเดล AI ใช้วัดปริมาณข้อความ ประมาณไม่กี่ตัวอักษรต่อหนึ่ง token ทุกคำตอบจะนับทั้งส่วนที่โมเดลอ่าน (เอกสารและประวัติแชท) และส่วนที่เขียนตอบ ดูยอดรวมได้ที่หน้าตั้งค่า'
  },
  {
    q: 'ลืมรหัสผ่านต้องทำอย่างไร',
    a: 'ตอนนี้ยังตั้งรหัสผ่านใหม่เองไม่ได้ ให้ติดต่อผู้ดูแลระบบเพื่อขอตั้งรหัสผ่านใหม่ให้'
  }
]

const TIPS = [
  'บอกให้ชัดว่าต้องการอะไร — "สรุปเป็น 5 ข้อ" ได้ผลดีกว่า "สรุปให้หน่อย"',
  'ถ้าอัปโหลดไว้หลายไฟล์ ให้ระบุชื่อไฟล์ในคำถามด้วย ระบบจะได้ใช้ไฟล์ที่ถูกต้อง',
  'สำรองไฟล์ต้นฉบับไว้ก่อนสั่งให้แก้เอกสาร',
  'ตั้งชื่อห้องแชทให้สื่อความ จะได้ค้นเจอง่ายในภายหลัง'
]

/** route: /help — คู่มือการใช้งานและคำถามที่พบบ่อย */
function HelpView() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <div className="page-scroll">
      <div className="page-container">
        <header className="page-header">
          <span className="page-header-icon"><HelpIcon /></span>
          <div>
            <h1 className="page-title">ช่วยเหลือ</h1>
            <p className="page-subtitle">เริ่มต้นใช้งาน AI Mentor และคำถามที่พบบ่อย</p>
          </div>
        </header>

        <section className="help-section">
          <h2 className="help-section-title">เริ่มใช้งานใน 5 ขั้นตอน</h2>
          <ol className="help-steps">
            {STEPS.map((step, index) => (
              <li key={step.title} className="help-step">
                <span className="help-step-icon">{step.icon}</span>
                <div className="help-step-body">
                  <h3 className="help-step-title">
                    <span className="help-step-no">{index + 1}</span>
                    {step.title}
                  </h3>
                  <p className="help-step-desc">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="help-section">
          <h2 className="help-section-title">คำถามที่พบบ่อย</h2>
          <div className="help-faq-list">
            {FAQS.map((faq, index) => (
              <div key={faq.q} className={`help-faq ${openFaq === index ? 'open' : ''}`}>
                <button
                  type="button"
                  className="help-faq-question"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  aria-expanded={openFaq === index}
                >
                  <span>{faq.q}</span>
                  <span className="help-faq-toggle">{openFaq === index ? '−' : '+'}</span>
                </button>
                {openFaq === index && <p className="help-faq-answer">{faq.a}</p>}
              </div>
            ))}
          </div>
        </section>

        <section className="help-section">
          <h2 className="help-section-title">เคล็ดลับให้ได้คำตอบที่ดีขึ้น</h2>
          <ul className="help-tips">
            {TIPS.map((tip) => (
              <li key={tip} className="help-tip">{tip}</li>
            ))}
          </ul>
        </section>

        <section className="help-note">
          <strong>โปรดทราบ</strong>
          <p>
            AI Mentor เป็นผู้ช่วย ไม่ใช่แหล่งอ้างอิงทางวิชาการ คำตอบอาจคลาดเคลื่อนได้
            ก่อนนำไปอ้างอิงหรือใช้ตัดสินใจ ให้ตรวจสอบกับเอกสารต้นฉบับทุกครั้ง
          </p>
        </section>
      </div>
    </div>
  )
}

export default HelpView
