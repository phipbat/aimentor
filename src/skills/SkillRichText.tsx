import { parseSkillInput, tokenizeSkillMessage } from './expertSkills'
import { SkillIcon } from './skillIcons'

interface SkillRichTextProps {
  text: string
  className?: string
  /**
   * title = รายการบทสนทนา — ชื่อก่อน แล้วไอคอนสกิล
   * inline = บับเบิลแชท — เม็ดเดียว [ไอคอนหลัก][ชื่อ][ไอคอนต่อท้าย…]
   */
  mode?: 'inline' | 'title'
}

/** แปลงข้อความที่มี /user /journal ฯลฯ ให้เป็นไอคอนสกิล */
export default function SkillRichText({ text, className, mode = 'inline' }: SkillRichTextProps) {
  const parsed = parseSkillInput(text)
  const hasStructured = Boolean(parsed.head)

  if (mode === 'title') {
    if (!hasStructured) {
      return <span className={className}>{text}</span>
    }
    const titleText =
      parsed.text.trim() ||
      text.replace(/\/\w+/g, '').trim() ||
      text
    const skills = [parsed.head!, ...parsed.trails].filter(Boolean)

    return (
      <span className={`skill-rich-text is-title ${className || ''}`.trim()} title={text}>
        <span className="skill-rich-label">{titleText}</span>
        {skills.length > 0 && (
          <span className="skill-rich-icons" aria-hidden="true">
            {skills.map((skill, index) => (
              <span key={`${skill}-${index}`} className="skill-rich-icon" title={skill}>
                <SkillIcon name={skill} />
              </span>
            ))}
          </span>
        )}
      </span>
    )
  }

  // บับเบิลแชท — จัดเป็นเม็ดเดียว อ่านง่าย
  if (hasStructured) {
    return (
      <span className={`skill-request-pill ${className || ''}`.trim()} title={text}>
        <span className="skill-request-head" title={parsed.head!}>
          <SkillIcon name={parsed.head!} />
        </span>
        {parsed.text ? <span className="skill-request-name">{parsed.text}</span> : null}
        {parsed.trails.length > 0 && (
          <span className="skill-request-trails">
            {parsed.trails.map((skill, index) => (
              <span key={`${skill}-${index}`} className="skill-request-trail" title={skill}>
                <SkillIcon name={skill} />
              </span>
            ))}
          </span>
        )}
      </span>
    )
  }

  const parts = tokenizeSkillMessage(text)
  const hasSkill = parts.some((p) => p.type === 'skill')
  if (!hasSkill) {
    return <span className={className}>{text}</span>
  }

  return (
    <span className={`skill-rich-text ${className || ''}`.trim()}>
      {parts.map((part, index) =>
        part.type === 'skill' ? (
          <span key={`${part.skill}-${index}`} className="chat-skill-chip" title={part.skill}>
            <SkillIcon name={part.skill} />
          </span>
        ) : (
          <span key={`t-${index}`} className="skill-rich-rest">
            {part.text}
          </span>
        )
      )}
    </span>
  )
}
