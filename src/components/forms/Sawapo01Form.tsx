import type { PaperFormProps } from './types'

/**
 * สวพ. 01 แบบฟอร์มข้อเสนอโครงการวิจัย ฉบับสมบูรณ์ (Full Proposal)
 *
 * หน้ากระดาษเขียนเป็น HTML เองทั้งใบ ไม่ได้เรนเดอร์จากไฟล์ .docx
 * ขนาดและข้อความคัดจากไฟล์ต้นฉบับของ สวพ. โดยตรง
 * (A4 ขอบ บน 1.75cm ล่าง 2.38cm ซ้าย 1.5cm ขวา 2cm)
 *
 * id ช่องกรอก
 *   f0xx  ช่องจุดไข่ปลา — เขียนกลับลงไฟล์ Word ได้
 *   g0xx  ช่องเว้นวรรค  — เขียนกลับลงไฟล์ Word ได้
 *   x_xx  พื้นที่ที่ต้นฉบับเว้นว่างไว้ทั้งบล็อก ยังไม่มีจุดยึดในไฟล์ กรอกบนเว็บได้อย่างเดียว
 */
function Sawapo01Form({ values, onChange, isReadonly }: PaperFormProps) {
  const v = (id: string) => values[id] ?? ''
  const set = (id: string) => (e: { target: { value: string } }) => onChange(id, e.target.value)

  /** ช่องบรรทัดเดียว weblocal = ยังเขียนกลับลงไฟล์ไม่ได้ */
  const f = (id: string, width: string) => (
    <input
      type="text"
      className={`paper-fill left${id.startsWith('x_') ? ' weblocal' : ''}${width === '100%' ? ' grow' : ''}`}
      style={width === '100%' ? undefined : { width }}
      value={v(id)}
      onChange={set(id)}
      readOnly={isReadonly}
      aria-label={id}
    />
  )

  /** พื้นที่เขียนยาว ต้นฉบับเว้นว่างไว้ให้เขียนเอง */
  const area = (id: string, rows = 3) => (
    <textarea
      className={`paper-area ${id.startsWith('x_') ? 'weblocal' : ''}`}
      rows={rows}
      value={v(id)}
      onChange={set(id)}
      readOnly={isReadonly}
      aria-label={id}
    />
  )

  const check = (id: string, label: string) => (
    <label className={`paper-check${id.startsWith('x_') ? ' weblocal' : ''}`}>
      <input
        type="checkbox"
        checked={v(id) === '1'}
        onChange={(e) => onChange(id, e.target.checked ? '1' : '')}
        disabled={isReadonly}
      />
      <span className="box" aria-hidden="true" />
      <span>{label}</span>
    </label>
  )

  return (
    <>
      {/* ---------- หน้า 1 : ส่วนที่ 1 ข้อมูลทั่วไป ---------- */}
      <div className="paper-page sw01">
        <h1 className="paper-title paper-center">
          แบบฟอร์มข้อเสนอโครงการวิจัย ฉบับสมบูรณ์ (Full Proposal)
        </h1>
        <p className="paper-title sub paper-center">
          งบประมาณกองทุนวิจัย มหาวิทยาลัยราชภัฏอุตรดิตถ์ ปีงบประมาณ ๒๕๖๗
        </p>

        <p className="paper-section">ส่วนที่ 1 ข้อมูลทั่วไป</p>

        <p className="paper-h">1. ประเภททุนวิจัย</p>
        <div className="paper-indent">
          <div>{check('x_grant1', 'ทุนวิจัยสำหรับนักวิจัยหน้าใหม่')}</div>
          <div>{check('x_grant2', 'ทุนวิจัยมุ่งเป้า/ Mini Preliminary Research')}</div>
          <div>{check('x_grant3', 'ทุนวิจัยด้านการศึกษา')}</div>
          <div>{check('x_grant4', 'ทุนวิจัยสถาบัน')}</div>
        </div>

        <p className="paper-h">2. ชื่อโครงการวิจัยเดี่ยว</p>
        <div className="paper-indent">
          <div className="paper-row">(ภาษาไทย) {f('f000', '13cm')}</div>
          <div className="paper-row">(ภาษาอังกฤษ) {f('f001', '12.4cm')}</div>
        </div>

        <p className="paper-h">3. ลักษณะโครงการวิจัย</p>
        <div className="paper-indent">
          <div>{check('x_kind1', 'โครงการใหม่')}</div>
          <div>{check('x_kind2', 'โครงการเดิมที่เคยรับทุน')}</div>
          <p className="paper-hint">สรุปผลการดำเนินงานที่ผ่านมา (กรณีที่เป็นโครงการเดิมที่เคยรับทุน)</p>
          {area('x_prev_summary', 3)}
        </div>

        <p className="paper-h">4. ระยะเวลาดำเนินการ</p>
        <div className="paper-indent">
          <div className="paper-row">
            {f('f002', '2.4cm')} ปี {f('f003', '2.4cm')} เดือน
          </div>
          <div className="paper-row">
            เริ่มตั้งแต่วันที่ {f('f004', '5cm')} ถึงวันที่ {f('f005', '5cm')}
          </div>
        </div>

        <p className="paper-h">5. โครงการยื่นเสนอขอรับทุนจากหน่วยงานอื่น</p>
        <div className="paper-indent paper-row">
          {check('x_other_no', 'ไม่ยื่นเสนอ')}
          {check('x_other_yes', 'ยื่นเสนอ')}
          <span>ระบุหน่วยงาน</span>
          {f('f006', '7cm')}
        </div>

        <p className="paper-h">6. คำสำคัญ (Keywords) (กำหนดไม่เกิน 5 คำ)</p>
        <div className="paper-indent">
          <div className="paper-row">(ภาษาไทย) {f('f007', '13cm')}</div>
          <div className="paper-row">(ภาษาอังกฤษ) {f('f008', '12.4cm')}</div>
        </div>

        <p className="paper-h">7. สาขาการวิจัย (เลือกจากฐานข้อมูลในระบบ)</p>
        <div className="paper-indent">
          <div className="paper-row">สาขาการวิจัยหลัก OECD {f('f009', '10cm')}</div>
          <div className="paper-row">สาขาการวิจัยย่อย OECD {f('f010', '10cm')}</div>
        </div>

        <p className="paper-h">8. ISCED</p>
        <div className="paper-indent">
          <div className="paper-row">ISCED Broad field {f('f011', '11cm')}</div>
          <div className="paper-row">ISCED Narrow field {f('f012', '11cm')}</div>
          <div className="paper-row">ISCED Detailed field {f('f013', '10.6cm')}</div>
        </div>

        <p className="paper-h">9. รายละเอียดของคณะผู้วิจัย</p>
        <p className="paper-hint paper-indent">
          (ใช้ฐานข้อมูลจากระบบข้อมูลสารสนเทศวิจัยและนวัตกรรมแห่งชาติ)
        </p>
        <div className="paper-indent paper-row">
          ชื่อ-สกุล น.ส./นาง/นาย/ผศ.ดร/รศ.ดร./ศ.ดร. {f('f014', '9cm')}
        </div>
      </div>

      {/* ---------- หน้า 2 : ส่วนที่ 2 และ 3 ---------- */}
      <div className="paper-page sw01">
        <p className="paper-section">ส่วนที่ 2 ข้อมูลโครงการวิจัย</p>

        <p className="paper-h">1. บทสรุปข้อเสนอโครงการ</p>
        <p className="paper-hint">
          สรุปเป้าหมายและวัตถุประสงค์ วิธีดำเนินงานวิจัยและการขับเคลื่อนผลงานวิจัยไปสู่การใช้ประโยชน์
        </p>
        {area('x_abstract', 5)}

        <p className="paper-h">2. หลักการและเหตุผล/ปัญหา/โจทย์การวิจัย</p>
        <p className="paper-hint">
          แสดงถึงบริบทของพื้นที่และระบุที่ไปที่มาของปัญหาและความต้องการของพื้นที่ (Situation Review)
        </p>
        {area('x_rationale', 5)}

        <p className="paper-h">3. วัตถุประสงค์ (ระบุเป็นข้อ)</p>
        {area('x_objectives', 4)}

        <p className="paper-h">4. กรอบการวิจัย/พัฒนา</p>
        <p className="paper-hint">
          กรอบวิจัยต้องแสดงถึงเป้าหมาย และตัวชี้วัดของงานวิจัย และมีการแสดงความเชื่อมโยงโครงการย่อย ·
          แสดงผลการวิเคราะห์ Logical Framework · แสดงกลไกการทำงานอย่างมีส่วนร่วมระดับพื้นที่
          ส่วนภาครัฐ ภาควิชาการ และภาคเอกชน
        </p>
        {area('x_framework', 5)}

        <p className="paper-h">5. แนวคิด ทฤษฎี และสมมติฐานงานวิจัย</p>
        <p className="paper-hint">
          เฉพาะที่เกี่ยวข้องกับเป้าหมายโครงการ ไม่เกิน 3000 คำ
        </p>
        {area('x_theory', 4)}

        <p className="paper-h">6. ระเบียบวิธีวิจัยและวิธีการดำเนินการวิจัย</p>
        <p className="paper-hint">
          วิธีการดำเนินงานวิจัย กระบวนการและเครื่องมือที่ใช้ในการเก็บ/วิเคราะห์/สังเคราะห์ข้อมูล ·
          ความชัดเจนของวิธีการวัดผล และตัวชี้วัดความสำเร็จทั้งเชิงปริมาณและคุณภาพ
        </p>
        {area('x_method', 5)}

        <p className="paper-section">ส่วนที่ 3 แผนการทำงาน</p>
        <p className="paper-hint">
          แผนการดำเนินงานวิจัย แสดงแผนการดำเนินงานรายกิจกรรมและระยะเวลาที่ใช้ในแต่ละปีงบประมาณ
        </p>
        {area('x_workplan', 5)}
      </div>

      {/* ---------- หน้า 3 : ระดับความพร้อม TRL / SRL ---------- */}
      <div className="paper-page sw01">
        <p className="paper-h">
          ระดับความพร้อมที่มีอยู่ในปัจจุบัน (กรุณาระบุ TRL หรือ SRL หรือ ทั้ง 2 ระดับความพร้อม)
        </p>

        <p className="paper-h">6.1 ระดับความพร้อมทางเทคโนโลยี (Technology Readiness Level: TRL)</p>
        <div className="paper-indent">
          <div className="paper-row">1) TRL ณ ปัจจุบัน ระดับ {f('f015', '3.4cm')}</div>
          <div className="paper-row">รายละเอียด {f('f016', '13cm')}</div>
          <div className="paper-row">2) TRL เมื่องานวิจัยเสร็จสิ้นระดับ {f('f017', '3.4cm')}</div>
          <div className="paper-row">รายละเอียด {f('f018', '13cm')}</div>
        </div>

        <p className="paper-h">6.2 ระดับความพร้อมทางสังคม (Societal Readiness Level: SRL)</p>
        <div className="paper-indent">
          <div className="paper-row">1) SRL ณ ปัจจุบัน ระดับ {f('f019', '3.4cm')}</div>
          <div className="paper-row">รายละเอียด {f('f020', '13cm')}</div>
          <div className="paper-row">2) SRL เมื่องานวิจัยเสร็จสิ้นระดับ {f('f021', '3.4cm')}</div>
          <div className="paper-row">รายละเอียด {f('f022', '13cm')}</div>
        </div>

        <p className="paper-h">แนวทางการขับเคลื่อนผลงานวิจัยและนวัตกรรมไปสู่ผลลัพธ์และผลกระทบ</p>
        <p className="paper-hint">
          การเชื่อมโยงกับนักวิจัยที่เป็นผู้เชี่ยวชาญในสาขาวิชาที่ทำการวิจัยทั้งในและต่างประเทศ (ถ้ามี)
          รวมทั้งการสร้างทีมงานวิจัยในอนาคต
        </p>
        {f('f023', '100%')}

        <p className="paper-hint" style={{ marginTop: '8pt' }}>
          การเชื่อมโยงหรือความร่วมมือกับผู้มีส่วนได้ส่วนเสีย และผู้ใช้ประโยชน์จากงานวิจัย
          (Stakeholder and User Engagement) รวมถึงกระบวนการดำเนินงานต่อเนื่องเมื่อโครงการสิ้นสุด
        </p>
        {f('f024', '100%')}
        {f('f025', '100%')}
      </div>

      {/* ---------- หน้า 4 : ส่วนที่ 4 ประโยชน์ที่คาดว่าจะได้รับ ---------- */}
      <div className="paper-page sw01">
        <p className="paper-section">ส่วนที่ 4 ผลผลิต/ผลลัพธ์/ผลกระทบ</p>

        <p className="paper-h">ประโยชน์ที่คาดว่าจะได้รับ</p>

        <p className="paper-h paper-indent">ด้านวิชาการ</p>
        <div className="paper-indent2">
          <div className="paper-row">ระบุคำอธิบาย {f('f026', '12cm')}</div>
          <div className="paper-row">ผู้ได้รับผลประโยชน์ {f('f027', '11.4cm')}</div>
        </div>

        <p className="paper-h paper-indent">ด้านสังคม</p>
        <div className="paper-indent2">
          <div className="paper-row">
            <span>O ด้านสาธารณะ</span>
            {f('g000', '3cm')}
            <span>O ด้านชุมชนและพื้นที่</span>
            {f('g001', '3cm')}
            <span>O ด้านสิ่งแวดล้อม</span>
          </div>
          <div className="paper-row">ระบุคำอธิบาย {f('f028', '12cm')}</div>
          <div className="paper-row">ผู้ได้รับผลประโยชน์ {f('f029', '11.4cm')}</div>
        </div>

        <p className="paper-h paper-indent">ด้านนโยบาย</p>
        <div className="paper-indent2">
          <div className="paper-row">ระบุคำอธิบาย {f('f030', '12cm')}</div>
          <div className="paper-row">ผู้ได้รับผลประโยชน์ {f('f031', '11.4cm')}</div>
        </div>

        <p className="paper-h paper-indent">ด้านเศรษฐกิจ</p>
        <div className="paper-indent2">
          <div className="paper-row">ระบุคำอธิบาย {f('f032', '12cm')}</div>
          <div className="paper-row">ผู้ได้รับผลประโยชน์ {f('f033', '11.4cm')}</div>
        </div>

        <p className="paper-h">ผลผลิตที่คาดว่าจะได้รับ (Output)</p>
        {area('x_output', 4)}
      </div>

      {/* ---------- หน้า 5 : ผลกระทบ + ลงนาม ---------- */}
      <div className="paper-page sw01">
        <p className="paper-h">ผลกระทบ (Expected Impacts) ที่คาดว่าจะเกิดขึ้น</p>
        <p className="paper-hint">
          นิยามของผลกระทบ คือ การเปลี่ยนแปลงที่เกิดขึ้นจากผลลัพธ์ (outcome) ในวงกว้าง
          ทั้งด้านวิชาการ นโยบาย เศรษฐกิจ สังคม
        </p>

        <p className="paper-h paper-indent">ด้านวิชาการ</p>
        <div className="paper-indent2">
          <div className="paper-row">รายละเอียดผลกระทบ {f('f036', '11.6cm')}</div>
          {f('f037', '100%')}
        </div>

        <p className="paper-h paper-indent">ด้านสังคม</p>
        <div className="paper-indent2">
          <div className="paper-row">
            <span>O ด้านสาธารณะ</span>
            {f('g002', '3cm')}
            <span>O ด้านชุมชนและพื้นที่</span>
            {f('g003', '3cm')}
            <span>O ด้านสิ่งแวดล้อม</span>
          </div>
          <div className="paper-row">รายละเอียดผลกระทบ {f('f038', '11.6cm')}</div>
          {f('f039', '100%')}
        </div>

        <p className="paper-h paper-indent">ด้านนโยบาย</p>
        <div className="paper-indent2">
          <div className="paper-row">รายละเอียดผลกระทบ {f('f040', '11.6cm')}</div>
          {f('f041', '100%')}
        </div>

        <p className="paper-h paper-indent">ด้านเศรษฐกิจ</p>
        <div className="paper-indent2">
          <div className="paper-row">รายละเอียดผลกระทบ {f('f042', '11.6cm')}</div>
          {f('f043', '100%')}
        </div>

        <div className="paper-sign" style={{ marginTop: '36pt' }}>
          <div>ลงนาม {f('f048', '7cm')}</div>
          <div>({f('f049', '6.4cm')})</div>
          <div>หัวหน้าโครงการ</div>
        </div>
      </div>
    </>
  )
}

export default Sawapo01Form
