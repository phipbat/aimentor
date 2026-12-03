import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// ไม่ register ตรงนี้ ค่า scrollTrigger ทุกอันข้างล่างจะถูก GSAP มองข้ามเงียบ ๆ
gsap.registerPlugin(ScrollTrigger)
import '../css/home.css'
import {
  DownloadIcon
} from '../components/Icons'

/** ข้อมูลสำหรับส่วนตัวอย่างแชทจริง 3 ขั้นตอนเริ่มต้นใช้งาน (Step 01, Step 02, Step 03) */
const STEP_SHOWCASE_TURNS = [
  {
    stepTag: 'ขั้นที่ 1 — อัปโหลดเอกสาร PDF หรือ Word',
    input: '[แนบไฟล์เอกสาร: รายงานผลการทดลองวิจัย_2569.docx]\nช่วยวิเคราะห์เนื้อหาไฟล์เอกสารฉบับเต็มนี้ พร้อมสกัดประเด็นสำคัญของผลการทดลองหลักออกมา',
    output: 'อ่านและประมวลผลไฟล์ รายงานผลการทดลองวิจัย_2569.docx ฉบับเต็ม 48 หน้า เรียบร้อยแล้ว:\n• ผลการทดลองหลัก: การประยุกต์ใช้ AI Mentor ช่วยลดระยะเวลาประมวลผลงานวิชาการลงได้ 68%\n• ระดับความแม่นยำ: คงความถูกต้องของสถิติและอ้างอิงต้นฉบับไว้อย่างสมบูรณ์ 100%'
  },
  {
    stepTag: 'ขั้นที่ 2 — พิมพ์สั่งการหรือตั้งคำถาม',
    input: 'ช่วยตรวจแก้คำผิดในบทที่ 3 ปรับคำศัพท์วิชาการให้เป็นภาษาทางการระดับสิ่งพิมพ์ และเพิ่มข้อเสนอแนะเชิงนโยบาย 3 ข้อ',
    output: 'ดำเนินการตามคำสั่งเรียบร้อยแล้ว:\n1. ตรวจแก้คำผิด: ปรับแก้คำผิดและฟอร์แมตภาษาในบทที่ 3 ทั้งหมด 12 จุด\n2. ปรับระดับภาษา: เปลี่ยนเป็นภาษาทางการเชิงวิชาการตามมาตรฐานราชบัณฑิตยสภา\n3. เพิ่มข้อเสนอแนะ: บรรจุข้อเสนอแนะเชิงนโยบาย 3 ข้อลงในส่วนท้ายของบทที่ 5'
  },
  {
    stepTag: 'ขั้นที่ 3 — รับผลลัพธ์และดาวน์โหลดไฟล์',
    input: 'ขอไฟล์ Word ฉบับปรับปรุงใหม่ทั้งหมด เพื่อส่งต่อให้คณะกรรมการตรวจรับงาน',
    output: 'ระบบสร้างไฟล์ Word ผลลัพธ์ฉบับปรับปรุงใหม่สมบูรณ์เรียบร้อยแล้ว คุณสามารถกดดาวน์โหลดได้จากลิงก์ด้านล่างนี้:',
    fileDownload: 'รายงานผลการทดลองวิจัย_2569_Updated.docx'
  }
]

/** แท็บบันทึกกรณีตัวอย่างการใช้งาน */
const DEMO_TABS = [
  {
    id: 'creative',
    label: 'วิเคราะห์และสรุป',
    heading: 'สังเคราะห์ระเบียบวิธีวิจัยและสรุปผลเชิงลึก วิเคราะห์โครงสร้างบทความ รายงานวิชาการ และเอกสารวิจัยฉบับเต็มได้อย่างแม่นยำสูง',
    turns: [
      {
        input: 'ช่วยอ่านและสังเคราะห์เอกสารรายงานการวิจัยฉบับเต็ม 35 หน้า พร้อมสรุปกรอบแนวคิด ระเบียบวิธีวิจัย และผลการทดลองหลักในเชิงวิชาการ',
        output: 'จากการวิเคราะห์เชิงสังเคราะห์ในเอกสารวิจัย:\n1. กรอบแนวคิด: การประยุกต์ใช้โมเดลปัญญาประดิษฐ์ภาษาไทยในการวิเคราะห์วรรณกรรมและสังเคราะห์ข้อความวิชาการ\n2. ระเบียบวิธีวิจัย: ดำเนินการทดสอบด้วยระเบียบวิธีวิจัยเชิงปริมาณร่วมกับคำสั่งควบคุมบริบท (Contextual Prompt Engineering)\n3. ผลการทดลองหลัก: เพิ่มประสิทธิภาพการสังเคราะห์ข้อมูลวิจัยขึ้น 68% โดยรักษาความถูกต้องของข้อเท็จจริงและบรรณานุกรม 100%'
      },
      {
        input: 'ช่วยสกัดข้อเสนอแนะเชิงนโยบายและแนวทางการวิจัยในอนาคต ออกมาเป็น 3 ข้อสำคัญ',
        output: '1. ข้อเสนอแนะเชิงนโยบาย: ควรส่งเสริมการนำ AI Mentor ไปประยุกต์ใช้ในศูนย์วิจัยและสถาบันอุดมศึกษาเพื่อยกระดับงานวิชาการ\n2. ด้านโครงสร้างพื้นฐาน: พัฒนาคลังข้อมูลวิชาการภาษาไทย (Thai Academic Corpus) ให้ครอบคลุมทุกสาขาวิชา\n3. ทิศทางการวิจัยในอนาคต: ศึกษากรอบจริยธรรมปัญญาประดิษฐ์และความปลอดภัยของข้อมูลวิจัยระดับองค์กร'
      },
      {
        input: 'ขอรูปเล่มเค้าโครงสรุปผู้บริหาร (Executive Summary) พร้อมบทสรุปเชิงวิเคราะห์เพื่อเสนอสภาวิจัย',
        output: 'จัดทำเค้าโครงสรุปผู้บริหาร Executive_Summary_Research_v1.docx เรียบร้อยแล้ว พร้อมส่งออกเพื่อนำเสนอคณะกรรมการวิจัย'
      }
    ]
  },
  {
    id: 'visual',
    label: 'ค้นหาในเอกสาร',
    heading: 'ค้นหาข้อมูลเชิงสถิติ ข้อความอ้างอิง และตัวเลขวิจัยในไฟล์เอกสารได้ทันที ชี้จุดอ้างอิงรายหน้าและหมวดหมู่ต้นฉบับตรงประเด็น',
    turns: [
      {
        input: 'เอกสารรายงานการวิจัยและพัฒนา_2569.docx ในหมวดที่ 3 ข้อ 5 มีการระบุข้อมูลตัวเลขงบประมาณวิจัยและระเบียบวิธีวิเคราะห์ไว้อย่างไร?',
        output: 'ในหมวดที่ 3 ข้อ 5 (หน้า 12) ระบุไว้อย่างชัดเจนว่า:\n• จัดสรรงบประมาณพัฒนาโครงการวิจัย AI จำนวน 150,000 บาท\n• กำหนดใช้เครื่องมือวิเคราะห์เชิงสถิติ Advanced Multivariate Analysis ในการประมวลผลข้อมูล'
      },
      {
        input: 'งบประมาณวิจัยดังกล่าว มีกำหนดระยะเวลาดำเนินการและกรอบการประเมินผลในไตรมาสใด?',
        output: 'ตามรายละเอียดในหมวดที่ 3 ข้อ 5.2 ระบุว่า กำหนดการส่งมอบรายงานความก้าวหน้าและการเบิกจ่ายงบประมาณวิจัยต้องดำเนินการเสร็จสิ้นภายในไตรมาสที่ 2 ของปีงบประมาณ 2569'
      },
      {
        input: 'เปรียบเทียบข้อมูลสถิติงบประมาณวิจัยนี้กับข้อมูลย้อนหลังของปี 2568 พร้อมคำนวณร้อยละความเปลี่ยนแปลง',
        output: 'เมื่อเปรียบเทียบกับงบวิจัยปี 2568 (จำนวน 120,000 บาท):\n• งบประมาณปี 2569 เพิ่มขึ้น 30,000 บาท\n• อัตราการเติบโตคิดเป็น เพิ่มขึ้นร้อยละ 25.00 (25.00% YoY Growth)'
      }
    ]
  },
  {
    id: 'editing',
    label: 'แก้ไขไฟล์ Word',
    heading: 'ตรวจแก้ไวยากรณ์วิชาการ ปรับระดับสำนวนเป็นภาษาทางการสืบค้น และอัปเดตไฟล์ Word ต้นฉบับได้โดยตรงทันที',
    turns: [
      {
        input: 'ช่วยตรวจแก้คำผิดในบทที่ 2 ของไฟล์ร่าง ปรับระดับภาษาเป็นภาษาทางการวิชาการระดับตีพิมพ์ และส่งออกไฟล์ Word ฉบับปรับปรุง',
        output: 'ดำเนินการปรับแก้ไขไฟล์ Research_Draft_Document.docx เรียบร้อยแล้ว:\n• ตรวจแก้ไวยากรณ์และคำผิดทางวิชาการ 8 จุด\n• ยกระดับโครงสร้างประโยคเป็นภาษาทางการระดับสิ่งพิมพ์วิชาการ (Academic Publishing Standard)'
      },
      {
        input: 'เพิ่มเชิงอรรถอ้างอิง (Footnote Citation) สถาบันวิจัยและพัฒนา มหาวิทยาลัยราชภัฏอุตรดิตถ์ ในบทที่ 2 หน้าที่ 4',
        output: 'บรรจุเชิงอรรถอ้างอิงเรียบร้อยในหน้าที่ 4: "สถาบันวิจัยและพัฒนา มหาวิทยาลัยราชภัฏอุตรดิตถ์, 2569"'
      },
      {
        input: 'จัดฟอร์แมตรูปแบบหัวข้อวิจัยหลักให้เป็นตัวหนาขนาด 18pt และส่งออกไฟล์ผลลัพธ์ฉบับสมบูรณ์',
        output: 'จัดฟอร์แมตรูปเล่มวิจัยและสร้างไฟล์ผลลัพธ์ Research_Draft_Document_Updated.docx สมบูรณ์เรียบร้อยแล้ว',
        fileDownload: 'Research_Draft_Document_Updated.docx'
      }
    ]
  }
]

const CAPABILITIES = [
  {
    num: '01',
    title: 'วิเคราะห์และสังเคราะห์งานวิจัยทั้งฉบับ',
    desc: 'ประมวลผลและเข้าใจเนื้อหาเอกสารวิชาการความยาวสูง วิเคราะห์บทสรุป ผลการทดลอง พร้อมระบุเชิงอรรถและจุดอ้างอิงตรงตามเอกสารต้นฉบับ'
  },
  {
    num: '02',
    title: 'แก้ไขและปรับแต่งไฟล์ Word ต้นฉบับ',
    desc: 'ปรับแก้ไวยากรณ์ สำนวนวิชาการ และโครงสร้างรูปเล่มในไฟล์ Word ตัวจริง พร้อมส่งออกไฟล์ฉบับปรับปรุงใหม่ให้นำไปใช้งานต่อได้ทันที'
  },
  {
    num: '03',
    title: 'บริหารจัดการโครงการวิจัยแยกเป็นโปรเจกต์',
    desc: 'จัดกลุ่มงานวิจัย บทความวิชาการ หรือโครงการทดลองออกจากกัน แต่ละโปรเจกต์จัดเก็บคลังเอกสาร ประวัติการวิเคราะห์ และไฟล์เฉพาะตัว'
  }
]

const FOOTER_COLUMNS = [
  {
    title: 'งานวิจัยและพัฒนา',
    links: [
      { label: 'ดัชนีงานวิจัย', url: '#' },
      { label: 'ภาพรวมงานวิจัย', url: '#' },
      { label: 'การวิเคราะห์เชิงวิชาการ', url: '#' },
      { label: 'ความก้าวหน้าล่าสุด', sub: 'v2.6', url: '#' },
      { label: 'ความปลอดภัยระบบ', url: '#' },
      { label: 'แนวทางความโปร่งใส', url: '#' }
    ]
  },
  {
    title: 'ผลิตภัณฑ์',
    links: [
      { label: 'AI Mentor Studio', url: '#' },
      { label: 'AI Mentor Business', url: '#' },
      { label: 'AI Mentor สำหรับการศึกษา', url: '#' },
      { label: 'ระบบจัดการเอกสาร Word & PDF', url: '#' },
      { label: 'แพลตฟอร์ม API', url: '#' },
      { label: 'เอกสารนักพัฒนา', url: '#' }
    ]
  },
  {
    title: 'องค์กร & ธุรกิจ',
    links: [
      { label: 'สถาบันวิจัยและพัฒนา', url: '#' },
      { label: 'โซลูชันองค์กร', url: '#' },
      { label: 'แหล่งข้อมูลวิชาการ', url: '#' },
      { label: 'เรื่องราวความสำเร็จ', url: '#' },
      { label: 'เครือข่ายความร่วมมือ', url: '#' },
      { label: 'ติดต่อฝ่ายบริหารงานวิจัย', url: '#' }
    ]
  },
  {
    title: 'เกี่ยวกับเรา',
    links: [
      { label: 'เกี่ยวกับสถาบัน', url: '#' },
      { label: 'พันธกิจและวิสัยทัศน์', url: '#' },
      { label: 'ร่วมงานกับเรา', url: '#' },
      { label: 'ข่าวสารและประชาสัมพันธ์', url: '#' },
      { label: 'ศูนย์ช่วยเหลือและสนับสนุน', url: '#' }
    ]
  },
  {
    title: 'ข้อกำหนดและนโยบาย',
    links: [
      { label: 'เงื่อนไขการใช้งาน', url: '#' },
      { label: 'นโยบายความเป็นส่วนตัว', url: '#' },
      { label: 'นโยบายความปลอดภัยข้อมูล', url: '#' },
      { label: 'ข้อกำหนดคุ้มครองข้อมูลส่วนบุคคล', url: '#' }
    ]
  }
]

function HomeView() {
  const pageRef = useRef<HTMLDivElement>(null)
  const moonRef = useRef<HTMLImageElement>(null)
  const [activeTabIdx, setActiveTabIdx] = useState(0)

  const currentTab = DEMO_TABS[activeTabIdx]

  useEffect(() => {
    // หน้านี้เลื่อนในกล่องตัวเอง ไม่ใช่ที่ window ต้องบอก ScrollTrigger ว่าให้ฟังจากตัวไหน
    const scroller = pageRef.current
    if (!scroller) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      // Intro timeline
      gsap
        .timeline()
        .from('.mentor-hero-intro', { opacity: 0, y: 20, duration: 0.8 }, '-=0.3')
        .from('.mentor-hero-title', { opacity: 0, y: 30, duration: 0.9 }, '-=0.5')
        .from('.mentor-hero-sub', { opacity: 0, y: 20, duration: 0.7 }, '-=0.5')
        .from('.mentor-hero-btns > *', { opacity: 0, y: 15, duration: 0.6, stagger: 0.1 }, '-=0.4')

      // Scroll triggered animations
      const targets = scroller.querySelectorAll('.mentor-animate')
      if (targets.length > 0) {
        targets.forEach((target) => {
          gsap.fromTo(
            target,
            { opacity: 0, y: 45 },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: target,
                scroller,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
              }
            }
          )
        })
      }

      if (moonRef.current && !prefersReducedMotion) {
        // ดวงจันทร์เลื่อนช้ากว่าหน้าเว็บ เลยดูเหมือนอยู่ไกลออกไป scrub หน่วงให้ตามแบบนุ่ม ๆ
        gsap.to(moonRef.current, {
          y: 180,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: {
            trigger: '.home-moon-background-container',
            scroller,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          }
        })

        // ลอยขึ้นลงเบา ๆ ตลอดเวลา ใช้ yPercent เพราะ y ถูก parallax ใช้อยู่แล้ว
        gsap.to(moonRef.current, {
          yPercent: -2.5,
          duration: 6,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true
        })
      }
    }, pageRef)

    return () => ctx.revert()
  }, [])

  // Top Demo Typewriter State
  const [completedTurnsCount, setCompletedTurnsCount] = useState(0)
  const [currentTypedInput, setCurrentTypedInput] = useState('')
  const [currentTypedOutput, setCurrentTypedOutput] = useState('')
  const [isInputTyping, setIsInputTyping] = useState(false)
  const [isOutputTyping, setIsOutputTyping] = useState(false)

  const chatScrollRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom as typing occurs for top demo
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight
    }
  }, [completedTurnsCount, currentTypedInput, currentTypedOutput])

  // Top Demo Typewriter Engine
  useEffect(() => {
    let cancelled = false
    let currentTimer: any = null

    setCompletedTurnsCount(0)
    setCurrentTypedInput('')
    setCurrentTypedOutput('')
    setIsInputTyping(false)
    setIsOutputTyping(false)

    const runSequence = async () => {
      for (let turnIdx = 0; turnIdx < currentTab.turns.length; turnIdx++) {
        if (cancelled) break

        const turn = currentTab.turns[turnIdx]

        // Phase 1: Type User Input
        setIsInputTyping(true)
        setIsOutputTyping(false)
        setCurrentTypedInput('')
        setCurrentTypedOutput('')

        for (let i = 1; i <= turn.input.length; i++) {
          if (cancelled) return
          setCurrentTypedInput(turn.input.slice(0, i))
          await new Promise((res) => { currentTimer = setTimeout(res, 22) })
        }
        setIsInputTyping(false)

        if (cancelled) return
        await new Promise((res) => { currentTimer = setTimeout(res, 200) })

        // Phase 2: Type AI Output
        setIsOutputTyping(true)
        for (let j = 1; j <= turn.output.length; j++) {
          if (cancelled) return
          setCurrentTypedOutput(turn.output.slice(0, j))
          await new Promise((res) => { currentTimer = setTimeout(res, 12) })
        }
        setIsOutputTyping(false)

        if (cancelled) return
        // Lock completed turn
        setCompletedTurnsCount(turnIdx + 1)
        setCurrentTypedInput('')
        setCurrentTypedOutput('')

        if (cancelled) return
        await new Promise((res) => { currentTimer = setTimeout(res, 500) })
      }
    }

    runSequence()

    return () => {
      cancelled = true
      if (currentTimer) clearTimeout(currentTimer)
    }
  }, [activeTabIdx])

  // Giant Showcase (STEP 01, 02, 03) Independent Typewriter State & Engine
  const [giantCompletedCount, setGiantCompletedCount] = useState(0)
  const [giantTypedInput, setGiantTypedInput] = useState('')
  const [giantTypedOutput, setGiantTypedOutput] = useState('')
  const [isGiantInputTyping, setIsGiantInputTyping] = useState(false)
  const [isGiantOutputTyping, setIsGiantOutputTyping] = useState(false)
  const giantShowcaseRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let cancelled = false
    let timer: any = null

    setGiantCompletedCount(0)
    setGiantTypedInput('')
    setGiantTypedOutput('')
    setIsGiantInputTyping(false)
    setIsGiantOutputTyping(false)

    const runGiantSequence = async () => {
      for (let turnIdx = 0; turnIdx < STEP_SHOWCASE_TURNS.length; turnIdx++) {
        if (cancelled) break

        const turn = STEP_SHOWCASE_TURNS[turnIdx]

        // Phase 1: User Input
        setIsGiantInputTyping(true)
        setIsGiantOutputTyping(false)
        setGiantTypedInput('')
        setGiantTypedOutput('')

        for (let i = 1; i <= turn.input.length; i++) {
          if (cancelled) return
          setGiantTypedInput(turn.input.slice(0, i))
          await new Promise((r) => { timer = setTimeout(r, 20) })
        }
        setIsGiantInputTyping(false)

        if (cancelled) return
        await new Promise((r) => { timer = setTimeout(r, 200) })

        // Phase 2: AI Output
        setIsGiantOutputTyping(true)
        for (let j = 1; j <= turn.output.length; j++) {
          if (cancelled) return
          setGiantTypedOutput(turn.output.slice(0, j))
          await new Promise((r) => { timer = setTimeout(r, 12) })
        }
        setIsGiantOutputTyping(false)

        if (cancelled) return
        setGiantCompletedCount(turnIdx + 1)
        setGiantTypedInput('')
        setGiantTypedOutput('')

        if (cancelled) return
        await new Promise((r) => { timer = setTimeout(r, 600) })
      }
    }

    runGiantSequence()

    return () => {
      cancelled = true
      if (timer) clearTimeout(timer)
    }
  }, [])

  return (
    <div className="home-page" ref={pageRef}>
      {/* Navigation Header */}
      <header className="home-nav">
        <div className="home-nav-container">
          <div className="home-nav-left">
            <Link to="/" className="home-brand">
              <span className="home-brand-name">AI Mentor</span>
            </Link>
            <nav className="home-nav-menu">
              <a href="#capabilities" className="home-nav-link">ฟีเจอร์หลัก</a>
              <a href="#overview" className="home-nav-link">ผลิตภัณฑ์</a>
            </nav>
          </div>

          <div className="home-nav-right">
            <Link to="/login" className="home-nav-sub-btn">
              ลงชื่อเข้าใช้
            </Link>
          </div>
        </div>
      </header>

      <main className="home-main">
        {/* Main Hero Section */}
        <section className="mentor-hero">
          <div className="mentor-hero-intro">งานวิจัยและประชาสัมพันธ์</div>
          <h1 className="mentor-hero-title">AI Mentor</h1>
          <p className="mentor-hero-sub">
            ผู้ช่วยอ่าน สรุป และแก้ไขเอกสารภาษาไทย สำหรับงานวิจัยและงานเอกสารทางการ
            อัปโหลดไฟล์ PDF หรือ Word แล้วสั่งงานด้วยการพิมพ์บอกเพียงอย่างเดียว
          </p>

          <div className="mentor-hero-btns">
            <Link to="/login" className="home-cta-primary">
              ลองใช้งาน AI Mentor
            </Link>
            <a href="#overview" className="home-cta-secondary">
              ดูตัวอย่างระบบ
            </a>
          </div>
        </section>

        {/* 🌕 รูปภาพดวงจันทร์ยักษ์พร้อมลูกเล่น Parallax Scroll เลื่อนขึ้นลงอย่างนุ่มนวล */}
        <div className="home-moon-background-container">
          <img
            ref={moonRef}
            src="/aimentor/logo_fullmoon.png"
            alt="พระจันทร์เต็มดวง"
            className="home-moon-bg-img"
            onLoad={() => ScrollTrigger.refresh()}
            onError={(e) => {
              (e.target as HTMLElement).setAttribute('src', '/logo_fullmoon.png')
            }}
          />
        </div>

        {/* Interactive Showcase Component */}
        <section className="mentor-showcase-section mentor-animate" id="overview">
          <div className="mentor-showcase-main-desc">
            AI Mentor สามารถวิเคราะห์เอกสารฉบับเต็มได้อย่างแม่นยำยิ่งขึ้น เนื่องจากมีฐานความรู้ภาษาไทยและวิชาการที่กว้างขวาง และมีความสามารถในการแก้ไขเอกสารได้ดีขึ้น
          </div>

          <div className="mentor-tabs-nav">
            {DEMO_TABS.map((tab, idx) => (
              <button
                key={tab.id}
                className={`mentor-tab-item ${activeTabIdx === idx ? 'active' : ''}`}
                onClick={() => setActiveTabIdx(idx)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mentor-tab-content">
            <div className="mentor-content-left">
              <p className="mentor-statement">{currentTab.heading}</p>
            </div>

            <div className="mentor-content-right">
              {/* Pure Modern Screen Frame */}
              <div className="notebook-mockup-frame">
                <div className="notebook-screen-body">
                  {/* Inside Laptop App Header */}
                  <div className="notebook-app-header">
                    <div className="notebook-window-dots">
                      <span className="dot dot-red" />
                      <span className="dot dot-yellow" />
                      <span className="dot dot-green" />
                    </div>
                    <div className="notebook-app-title">AI Mentor Studio - {currentTab.label}</div>
                  </div>

                  {/* Real Chat UI Content showing smooth typewriter auto-typing across 3 turns */}
                  <div className="notebook-chat-workspace" ref={chatScrollRef}>
                    {/* Locked completed turns */}
                    {currentTab.turns.slice(0, completedTurnsCount).map((turn, idx) => (
                      <div key={idx} className="chat-turn-group">
                        <div className="chat-bubble-row user">
                          <div className="chat-avatar user-avatar">U</div>
                          <div className="chat-message-card user-message">
                            <div className="chat-sender-name">คำถาม / คำสั่ง #{idx + 1}</div>
                            <div className="chat-text-content">{turn.input}</div>
                          </div>
                        </div>

                        <div className="chat-bubble-row ai">
                          <div className="chat-avatar ai-avatar">AI</div>
                          <div className="chat-message-card ai-message">
                            <div className="chat-sender-name">คำตอบจาก AI Mentor #{idx + 1}</div>
                            <div className="chat-text-content">
                              {turn.output.split('\n').map((line, i) => (
                                <p key={i} className="chat-text-line">{line}</p>
                              ))}
                              {turn.fileDownload && (
                                <div className="mentor-download-btn">
                                  <DownloadIcon /> {turn.fileDownload}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Active turn being typed out character-by-character */}
                    {completedTurnsCount < currentTab.turns.length && (
                      <div className="chat-turn-group active-typing">
                        {(isInputTyping || currentTypedInput) && (
                          <div className="chat-bubble-row user">
                            <div className="chat-avatar user-avatar">U</div>
                            <div className="chat-message-card user-message">
                              <div className="chat-sender-name">คำถาม / คำสั่ง #{completedTurnsCount + 1}</div>
                              <div className="chat-text-content">
                                {currentTypedInput}
                                {isInputTyping && <span className="typewriter-cursor" />}
                              </div>
                            </div>
                          </div>
                        )}

                        {(isOutputTyping || currentTypedOutput) && (
                          <div className="chat-bubble-row ai">
                            <div className="chat-avatar ai-avatar">AI</div>
                            <div className="chat-message-card ai-message">
                              <div className="chat-sender-name">คำตอบจาก AI Mentor #{completedTurnsCount + 1}</div>
                              <div className="chat-text-content">
                                {currentTypedOutput.split('\n').map((line, i) => (
                                  <p key={i} className="chat-text-line">{line}</p>
                                ))}
                                {isOutputTyping && <span className="typewriter-cursor" />}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Capabilities Section */}
        <section className="home-section mentor-animate" id="capabilities">
          <div className="mentor-section-tag">ความสามารถและฟีเจอร์</div>
          <h2 className="mentor-section-heading">ขีดความสามารถหลัก</h2>

          <div className="mentor-capabilities-grid">
            {CAPABILITIES.map((cap) => (
              <div key={cap.num} className="mentor-capability-card">
                <span className="mentor-cap-num">{cap.num}</span>
                <h3>{cap.title}</h3>
                <p>{cap.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3 ขั้นตอนเริ่มต้นใช้งาน (Workflow Steps Timeline Section) */}
        <section className="mentor-workflow-section mentor-animate">
          <div className="mentor-section-tag">เริ่มใช้งานง่าย ๆ ใน 3 ขั้นตอน</div>
          <h2 className="mentor-section-heading">ขั้นตอนการเริ่มต้นใช้งาน</h2>

          <div className="mentor-steps-grid">
            <div className="mentor-step-card">
              <div className="mentor-step-badge">ขั้นที่ 1</div>
              <h3>อัปโหลดเอกสาร</h3>
              <p>รองรับไฟล์ PDF และ Word เลือกไฟล์เข้ามาได้ทันที ระบบอ่านเนื้อหาทั้งฉบับให้โดยไม่ตัดทอน</p>
            </div>

            <div className="mentor-step-card">
              <div className="mentor-step-badge">ขั้นที่ 2</div>
              <h3>ถามหรือสั่งงาน</h3>
              <p>พิมพ์เป็นภาษาไทยได้ตามปกติ ไม่ต้องจำคำสั่ง จะให้สรุป ค้นหา หรือแก้ข้อความก็บอกได้เลย</p>
            </div>

            <div className="mentor-step-card">
              <div className="mentor-step-badge">ขั้นที่ 3</div>
              <h3>ดาวน์โหลดผลลัพธ์</h3>
              <p>อ่านคำตอบที่อ้างอิงจากไฟล์ต้นฉบับ แล้วดาวน์โหลดไฟล์ Word ที่แก้ไขแล้วไปใช้ต่อได้ทันที</p>
            </div>
          </div>

          {/* ตัวอย่างหน้าจอแชทขนาดใหญ่พิเศษใต้ขั้นตอนการใช้งาน (Giant Full-Width Chat UI Showcase) */}
          <div className="giant-chat-showcase-container">
            <div className="notebook-mockup-frame giant-frame">
              <div className="notebook-screen-body">
                {/* Laptop App Header */}
                <div className="notebook-app-header">
                  <div className="notebook-window-dots">
                    <span className="dot dot-red" />
                    <span className="dot dot-yellow" />
                    <span className="dot dot-green" />
                  </div>
                  <div className="notebook-app-title">AI Mentor Studio — ขั้นตอนการทำงานจริง 3 STEP</div>
                </div>

                {/* Giant Chat Workspace */}
                <div className="giant-chat-body" ref={giantShowcaseRef}>
                  {/* Locked completed turns */}
                  {STEP_SHOWCASE_TURNS.slice(0, giantCompletedCount).map((turn, idx) => (
                    <div key={idx} className="chat-turn-group">
                      <div className="step-showcase-divider">
                        <span className="step-divider-tag">{turn.stepTag}</span>
                      </div>

                      <div className="chat-bubble-row user">
                        <div className="chat-avatar user-avatar">U</div>
                        <div className="chat-message-card user-message">
                          <div className="chat-sender-name">ผู้ใช้งาน</div>
                          <div className="chat-text-content">{turn.input}</div>
                        </div>
                      </div>

                      <div className="chat-bubble-row ai">
                        <div className="chat-avatar ai-avatar">AI</div>
                        <div className="chat-message-card ai-message">
                          <div className="chat-sender-name">AI Mentor</div>
                          <div className="chat-text-content">
                            {turn.output.split('\n').map((line, i) => (
                              <p key={i} className="chat-text-line">{line}</p>
                            ))}
                            {turn.fileDownload && (
                              <div className="mentor-download-btn">
                                <DownloadIcon /> {turn.fileDownload}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Active turn being typed out smoothly character-by-character */}
                  {giantCompletedCount < STEP_SHOWCASE_TURNS.length && (
                    <div className="chat-turn-group active-typing">
                      <div className="step-showcase-divider">
                        <span className="step-divider-tag">{STEP_SHOWCASE_TURNS[giantCompletedCount].stepTag}</span>
                      </div>

                      {(isGiantInputTyping || giantTypedInput) && (
                        <div className="chat-bubble-row user">
                          <div className="chat-avatar user-avatar">U</div>
                          <div className="chat-message-card user-message">
                            <div className="chat-sender-name">ผู้ใช้งาน</div>
                            <div className="chat-text-content">
                              {giantTypedInput}
                              {isGiantInputTyping && <span className="typewriter-cursor" />}
                            </div>
                          </div>
                        </div>
                      )}

                      {(isGiantOutputTyping || giantTypedOutput) && (
                        <div className="chat-bubble-row ai">
                          <div className="chat-avatar ai-avatar">AI</div>
                          <div className="chat-message-card ai-message">
                            <div className="chat-sender-name">AI Mentor</div>
                            <div className="chat-text-content">
                              {giantTypedOutput.split('\n').map((line, i) => (
                                <p key={i} className="chat-text-line">{line}</p>
                              ))}
                              {isGiantOutputTyping && <span className="typewriter-cursor" />}
                              {giantCompletedCount === 2 && !isGiantOutputTyping && STEP_SHOWCASE_TURNS[2].fileDownload && (
                                <div className="mentor-download-btn">
                                  <DownloadIcon /> {STEP_SHOWCASE_TURNS[2].fileDownload}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Final Conversion CTA Section */}
          <div className="mentor-final-cta-clean">
            <Link to="/login" className="home-cta-primary giant-cta-btn">
              เริ่มต้นใช้งาน AI Mentor
            </Link>
          </div>
        </section>
      </main>

      {/* Multi-column Rich Footer */}
      <footer className="editorial-footer">
        <div className="editorial-footer-grid">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="editorial-footer-col">
              <h4 className="editorial-footer-heading">{col.title}</h4>
              <ul className="editorial-footer-links">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.url}>
                      {link.label} {link.sub && <span className="editorial-footer-sub">{link.sub}</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="editorial-footer-bottom">
          <div className="editorial-copyright">
            Copyright © 2026 สถาบันวิจัยและพัฒนา มหาวิทยาลัยราชภัฏอุตรดิตถ์
          </div>
          <div className="editorial-lang-btn">
            ไทย
          </div>
        </div>
      </footer>
    </div>
  )
}

export default HomeView
