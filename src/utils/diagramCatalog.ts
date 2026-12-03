/**
 * แคตตาล็อกชนิดแผนภาพ/รูปจำลอง จัดกลุ่มตามคณะ มหาวิทยาลัยราชภัฏอุตรดิตถ์
 * ใช้ในแผงสร้างรูป — เลือกคณะก่อน แล้วค่อยเลือกชนิดรูป
 */

export type DiagramTemplate =
  | 'scope'
  | 'framework'
  | 'flow'
  | 'er'
  | 'cycle'
  | 'layers'
  | 'timeline'
  | 'system'
  | 'classroom'
  | 'circuit'
  | 'iso3d'
  | 'network'
  | 'org'
  | 'swot'
  | 'pdca'
  | 'lab'
  | 'field'
  | 'media'

export interface DiagramType {
  id: string
  label: string
  blurb: string
  template: DiagramTemplate
  /** ป้ายกล่องเริ่มต้นบนแผนภาพ */
  nodes: string[]
  /**
   * formal = แผนภาพลายเส้นทางการ (วาดบน canvas)
   * photo = รูปอุปกรณ์/โมเดล 3D จริง (เรียก AI สร้างภาพ)
   */
  mode?: 'formal' | 'photo'
  /** คำอธิบายภาษาอังกฤษสำหรับสร้างภาพจริง (ใช้เมื่อ mode=photo) */
  photoPrompt?: string
}

export interface FacultyGroup {
  id: string
  label: string
  /** คำในชื่อคณะ/สังกัดที่จับให้เลือกกลุ่มนี้ให้อัตโนมัติ */
  match: string[]
  types: DiagramType[]
}

const COMMON: DiagramType[] = [
  {
    id: 'scope',
    label: 'แผนภาพขอบเขตโครงการ',
    blurb: 'ประชากร พื้นที่ เวลา ตัวแปร ข้อจำกัด',
    template: 'scope',
    nodes: ['ประชากร/กลุ่มเป้าหมาย', 'พื้นที่ศึกษา', 'ระยะเวลา', 'ตัวแปร/เนื้อหา', 'ข้อจำกัด']
  },
  {
    id: 'framework',
    label: 'กรอบแนวคิดการวิจัย',
    blurb: 'ตัวแปรต้น → กระบวนการ → ผลลัพธ์',
    template: 'framework',
    nodes: ['ตัวแปรต้น', 'ตัวแปรคั่นกลาง', 'กระบวนการ', 'ตัวแปรตาม', 'ผลลัพธ์']
  },
  {
    id: 'flow',
    label: 'แผนผังขั้นตอนดำเนินงาน',
    blurb: 'Flowchart ขั้นตอนวิจัย',
    template: 'flow',
    nodes: ['ศึกษาเอกสาร', 'ออกแบบเครื่องมือ', 'เก็บข้อมูล', 'วิเคราะห์', 'สรุปผล']
  },
  {
    id: 'timeline',
    label: 'แผนระยะเวลา (Gantt ย่อ)',
    blurb: 'กิจกรรมตามช่วงเวลา',
    template: 'timeline',
    nodes: ['เตรียมการ', 'ดำเนินงาน', 'ติดตาม', 'สรุป/รายงาน']
  },
  {
    id: 'pdca',
    label: 'วงจร PDCA',
    blurb: 'วางแผน ปฏิบัติ ตรวจสอบ ปรับปรุง',
    template: 'pdca',
    nodes: ['Plan', 'Do', 'Check', 'Act']
  },
  {
    id: 'swot',
    label: 'SWOT / TOWS',
    blurb: 'จุดแข็ง จุดอ่อน โอกาส อุปสรรค',
    template: 'swot',
    nodes: ['Strengths', 'Weaknesses', 'Opportunities', 'Threats']
  },
  {
    id: 'org',
    label: 'โครงสร้างผู้เกี่ยวข้อง',
    blurb: 'ผู้วิจัย ชุมชน หน่วยงาน',
    template: 'org',
    nodes: ['หัวหน้าโครงการ', 'ผู้ร่วมวิจัย', 'ชุมชน/ผู้ใช้', 'หน่วยงานสนับสนุน']
  }
]

/**
 * แผนภาพวิชาการ = วาดบน canvas เท่านั้น (ตัวหนังสือชัด อ่านได้)
 * ห้ามใช้ AI photo สำหรับไดอะแกรม — เคยได้ตัวหนังสือเพี้ยน/รูปไม่วิชาการ
 */
export const FACULTY_GROUPS: FacultyGroup[] = [
  {
    id: 'common',
    label: 'ทั่วไป · ใช้ร่วมทุกคณะ',
    match: [],
    types: COMMON
  },
  {
    id: 'other',
    label: 'อื่นๆ · ปรับตามโครงการ',
    match: ['อื่น', 'อื่นๆ', 'อื่น ๆ', 'ไม่ระบุ', 'ทั่วไป', 'other'],
    types: COMMON
  },
  {
    id: 'industrial',
    label: 'คณะเทคโนโลยีอุตสาหกรรม',
    match: ['เทคโนโลยีอุตสาหกรรม', 'อุตสาหกรรม', 'วิศว', 'วิศวะ', 'ไฟฟ้า', 'เครื่องกล', 'โยธา', 'ผลิต'],
    types: [
      {
        id: 'ind-system',
        label: 'แผนผังระบบ / แผงอุปกรณ์',
        blurb: 'บล็อกไดอะแกรมเครื่องจักร·อุปกรณ์',
        template: 'system',
        nodes: ['แหล่งจ่าย', 'ควบคุม', 'เซนเซอร์', 'ตัวกระตุ้น', 'โหลด/เอาต์พุต']
      },
      {
        id: 'ind-circuit',
        label: 'แผนภาพวงจร / แผงควบคุม',
        blurb: 'ไฟฟ้า อิเล็กทรอนิกส์ ควบคุม',
        template: 'circuit',
        nodes: ['อินพุต', 'ประมวลผล', 'ขับเคลื่อน', 'แสดงผล', 'ป้องกัน']
      },
      {
        id: 'ind-flow',
        label: 'กระบวนการผลิต / ดำเนินงาน',
        blurb: 'ลำดับงานในโรงงานหรือไซต์งาน',
        template: 'flow',
        nodes: ['รับวัตถุดิบ', 'แปรรูป', 'ตรวจสอบ', 'ประกอบ', 'ส่งมอบ']
      },
      {
        id: 'ind-3d',
        label: 'โมเดลจำลอง 3D (ไอโซเมตริก)',
        blurb: 'ชิ้นงาน ต้นแบบ โครงสร้าง',
        template: 'iso3d',
        nodes: ['ชิ้นงานหลัก', 'ชิ้นประกอบ A', 'ชิ้นประกอบ B', 'ฐานรอง']
      },
      {
        id: 'ind-er',
        label: 'ER / โครงสร้างข้อมูลระบบ',
        blurb: 'ระบบติดตาม เครื่องจักร IoT',
        template: 'er',
        nodes: ['Entity A', 'Entity B', 'Entity C', 'ความสัมพันธ์']
      },
      {
        id: 'ind-sim',
        label: 'จำลองเหตุการณ์ / สถานการณ์',
        blurb: 'ก่อน–ระหว่าง–หลังการทดลอง',
        template: 'layers',
        nodes: ['สถานการณ์ตั้งต้น', 'ตัวแปรทดลอง', 'ผลที่สังเกต', 'เงื่อนไขควบคุม']
      },
      ...COMMON.filter((t) => ['scope', 'framework', 'flow', 'timeline'].includes(t.id))
    ]
  },
  {
    id: 'science',
    label: 'คณะวิทยาศาสตร์และเทคโนโลยี',
    match: ['วิทยาศาสตร์', 'เทคโนโลยี', 'คอมพ์', 'คอมพิวเตอร์', 'สารสนเทศ', 'IT', 'ชีว', 'เคมี', 'ฟิสิกส์', 'คณิต'],
    types: [
      {
        id: 'sci-er',
        label: 'ER Diagram / ฐานข้อมูล',
        blurb: 'เอนทิตีและความสัมพันธ์',
        template: 'er',
        nodes: ['ผู้ใช้', 'ข้อมูลหลัก', 'รายการ', 'ความสัมพันธ์']
      },
      {
        id: 'sci-net',
        label: 'แผนผังเครือข่าย / สถาปัตยกรรม',
        blurb: 'Client–Server / Cloud / IoT',
        template: 'network',
        nodes: ['ผู้ใช้', 'แอปพลิเคชัน', 'เซิร์ฟเวอร์', 'ฐานข้อมูล', 'อุปกรณ์']
      },
      {
        id: 'sci-lab',
        label: 'แผนการทดลองในห้องปฏิบัติการ',
        blurb: 'ขั้นตอนแล็บและตัวแปร',
        template: 'lab',
        nodes: ['เตรียมตัวอย่าง', 'ทดลอง', 'วัดค่า', 'วิเคราะห์', 'สรุป']
      },
      {
        id: 'sci-flow',
        label: 'อัลกอริทึม / โฟลว์โปรแกรม',
        blurb: 'ลำดับการประมวลผล',
        template: 'flow',
        nodes: ['รับข้อมูล', 'ประมวลผล', 'ตัดสินใจ', 'จัดเก็บ', 'แสดงผล']
      },
      {
        id: 'sci-sim',
        label: 'จำลองแบบจำลอง / โมเดล',
        blurb: 'อินพุต โมเดล เอาต์พุต',
        template: 'system',
        nodes: ['ข้อมูลเข้า', 'แบบจำลอง', 'พารามิเตอร์', 'ผลลัพธ์', 'ตรวจสอบ']
      },
      ...COMMON.filter((t) => ['scope', 'framework', 'timeline'].includes(t.id))
    ]
  },
  {
    id: 'education',
    label: 'คณะครุศาสตร์',
    match: ['ครุ', 'คุรุ', 'ศึกษาศาสตร์', 'การศึกษา', 'หลักสูตร', 'การสอน'],
    types: [
      {
        id: 'edu-media',
        label: 'สื่อการสอน / กิจกรรมการเรียนรู้',
        blurb: 'ลำดับสื่อและบทบาทผู้เรียน',
        template: 'media',
        nodes: ['วัตถุประสงค์', 'สื่อ/กิจกรรม', 'ผู้เรียน', 'การประเมิน', 'ผลลัพธ์การเรียนรู้']
      },
      {
        id: 'edu-class',
        label: 'แผนผังชั้นเรียน / สถานการณ์สอน',
        blurb: 'บทบาทครู–นักเรียน–สื่อ',
        template: 'classroom',
        nodes: ['ครู', 'นักเรียน', 'สื่อ', 'ปฏิสัมพันธ์', 'ผลสะท้อน']
      },
      {
        id: 'edu-cycle',
        label: 'วงจรพัฒนาการเรียนรู้',
        blurb: 'ออกแบบ สอน สะท้อน ปรับปรุง',
        template: 'cycle',
        nodes: ['วิเคราะห์ผู้เรียน', 'ออกแบบ', 'จัดการเรียนรู้', 'ประเมิน', 'ปรับปรุง']
      },
      {
        id: 'edu-framework',
        label: 'กรอบแนวคิดทางการศึกษา',
        blurb: 'ทฤษฎี → ปฏิบัติ → ผลสัมฤทธิ์',
        template: 'framework',
        nodes: ['ทฤษฎี/แนวคิด', 'กระบวนการสอน', 'ตัวแปรคั่น', 'ผลสัมฤทธิ์', 'ปัจจัยเกื้อหนุน']
      },
      ...COMMON.filter((t) => ['scope', 'flow', 'timeline', 'pdca'].includes(t.id))
    ]
  },
  {
    id: 'management',
    label: 'คณะวิทยาการจัดการ',
    match: ['วิทยาการจัดการ', 'บริหาร', 'บัญชี', 'การตลาด', 'ท่องเที่ยว', 'ธุรกิจ', 'โลจิสติกส์'],
    types: [
      {
        id: 'mgt-org',
        label: 'โครงสร้างองค์กร / ผู้มีส่วนได้ส่วนเสีย',
        blurb: 'หน่วยงาน ลูกค้า พันธมิตร',
        template: 'org',
        nodes: ['องค์กร', 'ลูกค้า', 'พนักงาน', 'พันธมิตร', 'ชุมชน']
      },
      {
        id: 'mgt-swot',
        label: 'SWOT / ห่วงโซ่คุณค่า',
        blurb: 'วิเคราะห์เชิงกลยุทธ์',
        template: 'swot',
        nodes: ['Strengths', 'Weaknesses', 'Opportunities', 'Threats']
      },
      {
        id: 'mgt-flow',
        label: 'กระบวนการธุรกิจ / บริการ',
        blurb: 'ขั้นตอนสร้างคุณค่า',
        template: 'flow',
        nodes: ['รับคำขอ', 'วางแผน', 'ดำเนินงาน', 'ส่งมอบ', 'ประเมินความพึงพอใจ']
      },
      {
        id: 'mgt-pdca',
        label: 'PDCA ปรับปรุงงาน',
        blurb: 'วงจรคุณภาพ',
        template: 'pdca',
        nodes: ['Plan', 'Do', 'Check', 'Act']
      },
      ...COMMON.filter((t) => ['scope', 'framework', 'timeline'].includes(t.id))
    ]
  },
  {
    id: 'agriculture',
    label: 'คณะเกษตรศาสตร์',
    match: ['เกษตร', 'ประมง', 'สัตว', 'พืช', 'อาหาร'],
    types: [
      {
        id: 'agr-field',
        label: 'แผนผังแปลง / พื้นที่ศึกษา',
        blurb: 'แปลงทดลอง จุดเก็บตัวอย่าง',
        template: 'field',
        nodes: ['แปลงควบคุม', 'แปลงทดลอง A', 'แปลงทดลอง B', 'จุดวัด', 'แหล่งน้ำ']
      },
      {
        id: 'agr-cycle',
        label: 'วงจรการผลิต / ฤดูกาล',
        blurb: 'เตรียมดิน ปลูก ดูแล เก็บเกี่ยว',
        template: 'cycle',
        nodes: ['เตรียม', 'ปลูก/เลี้ยง', 'ดูแล', 'เก็บเกี่ยว', 'แปรรูป']
      },
      {
        id: 'agr-system',
        label: 'ระบบนิเวศ / ปัจจัยการผลิต',
        blurb: 'อินพุต–กระบวนการ–ผลผลิต',
        template: 'system',
        nodes: ['ปัจจัยการผลิต', 'สภาพแวดล้อม', 'กระบวนการ', 'ผลผลิต', 'ของเสีย/ผลพลอยได้']
      },
      ...COMMON.filter((t) => ['scope', 'framework', 'timeline', 'flow'].includes(t.id))
    ]
  },
  {
    id: 'humanities',
    label: 'คณะมนุษยศาสตร์และสังคมศาสตร์',
    match: ['มนุษย', 'สังคม', 'ภาษา', 'นิติ', 'รัฐประศาสน์', 'วัฒนธรรม', 'ชุมชน'],
    types: [
      {
        id: 'hum-org',
        label: 'แผนที่ผู้มีส่วนได้ส่วนเสีย',
        blurb: 'ชุมชน องค์กร ภาครัฐ',
        template: 'org',
        nodes: ['ชุมชน', 'องค์กรท้องถิ่น', 'ภาครัฐ', 'นักวิจัย', 'ผู้ใช้ประโยชน์']
      },
      {
        id: 'hum-flow',
        label: 'กระบวนการมีส่วนร่วม',
        blurb: 'เวที พูดคุย ปฏิบัติ สะท้อน',
        template: 'flow',
        nodes: ['สำรวจบริบท', 'เวทีมีส่วนร่วม', 'ออกแบบร่วม', 'ทดลองปฏิบัติ', 'ถอดบทเรียน']
      },
      {
        id: 'hum-layers',
        label: 'ชั้นวิเคราะห์สังคม / วัฒนธรรม',
        blurb: 'ปัจเจก กลุ่ม โครงสร้าง',
        template: 'layers',
        nodes: ['ปัจเจก', 'กลุ่ม/ครัวเรือน', 'ชุมชน', 'สถาบัน', 'นโยบาย']
      },
      ...COMMON.filter((t) => ['scope', 'framework', 'timeline'].includes(t.id))
    ]
  },
  {
    id: 'health',
    label: 'วิทยาศาสตร์สุขภาพ · พยาบาล · สาธารณสุข',
    match: ['พยาบาล', 'สาธารณสุข', 'สุขภาพ', 'อนามัย', 'การแพทย์'],
    types: [
      {
        id: 'hlt-flow',
        label: 'เส้นทางดูแล / Care pathway',
        blurb: 'คัดกรอง ดูแล ติดตาม',
        template: 'flow',
        nodes: ['คัดกรอง', 'ประเมิน', 'แทรกแซง', 'ติดตาม', 'ประเมินผล']
      },
      {
        id: 'hlt-system',
        label: 'ระบบบริการสุขภาพ',
        blurb: 'ผู้รับบริการ หน่วยบริการ',
        template: 'system',
        nodes: ['ผู้รับบริการ', 'หน่วยปฐมภูมิ', 'หน่วยส่งต่อ', 'ข้อมูล', 'ผลลัพธ์สุขภาพ']
      },
      {
        id: 'hlt-cycle',
        label: 'วงจรส่งเสริมสุขภาพ',
        blurb: 'ให้ความรู้ ปฏิบัติ ติดตาม',
        template: 'cycle',
        nodes: ['ประเมิน', 'วางแผน', 'ให้ความรู้', 'ปฏิบัติ', 'ติดตาม']
      },
      ...COMMON.filter((t) => ['scope', 'framework', 'timeline'].includes(t.id))
    ]
  }
]

/** จับคณะจากข้อความสังกัดของผู้ใช้ — ไม่ชัดเจนให้ไปกลุ่มอื่นๆ แนวมืออาชีพ */
export function matchFacultyGroup(facultyOrUnit: string): FacultyGroup {
  const blob = (facultyOrUnit || '').replace(/\s+/g, '').toLowerCase()
  if (blob) {
    for (const group of FACULTY_GROUPS) {
      if (group.id === 'common') continue
      if (group.match.some((word) => blob.includes(word.replace(/\s+/g, '').toLowerCase()))) {
        return group
      }
    }
  }
  // ไม่มีสังกัดชัด = ใช้กลุ่มอื่นๆ ที่มีรูปแนวนักวิจัยพร้อมใช้
  return FACULTY_GROUPS.find((g) => g.id === 'other') || FACULTY_GROUPS[0]
}

export function findDiagramType(groupId: string, typeId: string): DiagramType | null {
  const group = FACULTY_GROUPS.find((g) => g.id === groupId)
  return group?.types.find((t) => t.id === typeId) || null
}
