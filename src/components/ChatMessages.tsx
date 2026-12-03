import { type RefObject } from 'react'
import ReactMarkdown from 'react-markdown'
import type { DocItem, FormField, FormTopicScope, Message, WelcomeInfo } from '../types'
import { isLangPairTopic } from './forms/questionHints'
import { isObjectiveLabel } from '../utils/objectiveFormat'
import { uploadFileUrl } from '../services/chatApi'
import {
  isBilingualChoice,
  isFormQuestionText,
  parseAnswerOptions,
  parseAnswerPicks,
  resolveLangPairChoices,
  splitBilingualChoice
} from '../utils/answerFields'
import { groupTableFields, isTableTopic, parseFormTables, stripFormMeta } from '../utils/formTables'
import {
  cleanAnswerText,
  filterFormFillChoices,
  getUploadedFilename,
  parseMessageChoices,
  isRealHttpUrl,
  parseMessageSources,
  scrubPlaceholderUrls,
  shortExternalLinkLabel,
  type MessageSource
} from '../utils/messageFormat'
import { DocumentTypeIcon } from './DocumentTypeIcon'
import FormTablePreview from './FormTablePreview'
import { AimentorLogo, ChatBubbleIcon, CheckIcon, InfoIcon } from './Icons'
import { parseSkillChoice, tokenizeSkillMessage } from '../skills/expertSkills'
import { SkillIcon, skillLabel } from '../skills/skillIcons'
import SkillRichText from '../skills/SkillRichText'

export type CitationOpenRequest = {
  filename: string
  query: string
  n: number
  label: string
  note?: string | null
  messageIndex: number
  relatedNs: number[]
}

interface ChatMessagesProps {
  messages: Message[]
  documents: DocItem[]
  isLoading: boolean
  isReady: boolean
  messagesEndRef: RefObject<HTMLDivElement | null>
  onOpenDocument: (doc: DocItem) => void
  /** เปิดเอกสารจากอ้างอิง พร้อมไฮไลต์หัวข้อ */
  onOpenCitation?: (req: CitationOpenRequest) => void
  onAskChoice: (choice: string) => void
  /** หัวข้อที่กำลังกรอกอยู่ — มีค่าเมื่อไร ข้อความในแชทจะมีปุ่มโอนคำตอบลงช่อง */
  formScope?: FormTopicScope | null
  /** ช่องกรอกของเอกสารที่เปิดอยู่ ใช้แสดงชื่อช่องในปุ่มเลือก */
  formFields?: FormField[]
  /** ค่าที่กรอกไว้แล้ว ใช้หาว่าตัวเลือกที่กดจะลงช่องไหน */
  formValues?: Record<string, string>
  onFillFromMessage?: (text: string, fieldId?: string) => void
  /** ยืนยันตารางที่ AI เสนอในแชท แล้วใส่ลงเอกสาร */
  onApplyTable?: (values: Record<string, string>, title: string) => void
  /** ไปหัวข้อถัดไปของแบบฟอร์ม */
  onNextTopic?: () => void
  /** คำทักทาย + ข้อมูลผู้เชี่ยวชาญ มรอ. ของผู้ใช้ที่ล็อกอินอยู่ (ถ้าเจอ) โชว์ในหน้าว่างของแชทใหม่
   *  ไม่มีค่าก็ยังแสดงหัวข้อเดิมได้ตามปกติ */
  welcome?: WelcomeInfo | null
}

/** การ์ดทักทาย — ไม่มีกรอบ ไม่มีป้ายสี แบ่งสองฝั่ง ซ้ายข้อมูลส่วนตัว ขวางานวิจัยทั้งหมด
 *  ชื่อมหาวิทยาลัยแสดงแบบเต็มเสมอ (มหาวิทยาลัยราชภัฏอุตรดิตถ์) ไม่ย่อเป็น "มรอ." หรือ "มหาลัย" */
function WelcomeCard({ welcome }: { welcome: WelcomeInfo }) {
  // แยกมหาวิทยาลัยไว้บรรทัดของตัวเอง ไม่ต่อรวมกับตำแหน่ง/คณะในบรรทัดเดียว
  // เพราะชื่อคณะภาษาไทยยาว ๆ ไม่มีเว้นวรรค พอรวมกันแล้วบรรทัดเกินความกว้าง เบราว์เซอร์ตัดขึ้นบรรทัด
  // ใหม่กลางคำ (เช่น "คณะเทคโนโลยี" ขึ้นบรรทัดใหม่แยกจาก "อุตสาหกรรม") ดูเหมือนคำตกหาย
  const positionLine = [welcome.position, welcome.faculty || welcome.unit].filter(Boolean).join(' · ')
  const universityName = welcome.university || 'มหาวิทยาลัยราชภัฏอุตรดิตถ์'

  return (
    <div className="landing-welcome">
      <p className="landing-greeting">{welcome.greeting}</p>
      {welcome.found && (
        <div className="landing-welcome-columns">
          <div className="landing-welcome-col">
            <span className="landing-welcome-label">ข้อมูลส่วนตัว</span>
            {welcome.full_name && (
              <span className="landing-welcome-value">
                <span className="landing-welcome-sublabel">ชื่อเต็ม </span>
                {welcome.full_name}
              </span>
            )}
            {positionLine && <span className="landing-welcome-value">{positionLine}</span>}
            {welcome.university && <span className="landing-welcome-value">{welcome.university}</span>}
            {welcome.profile_url && (
              <a
                className="landing-welcome-link"
                href={welcome.profile_url}
                target="_blank"
                rel="noreferrer"
              >
                ดูโปรไฟล์เต็มในฐานข้อมูลผู้เชี่ยวชาญ {universityName}
              </a>
            )}
          </div>

          <div className="landing-welcome-col">
            <span className="landing-welcome-label">งานวิจัยทั้งหมด</span>
            {welcome.interests.length > 0 && (
              <span className="landing-welcome-value">{welcome.interests.join(', ')}</span>
            )}
            {welcome.total_works > 0 && (
              <span className="landing-welcome-value">{welcome.total_works} รายการที่บันทึกไว้</span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

const TypingDots = () => (
  <div className="typing-dot-container">
    <span className="typing-dot"></span>
    <span className="typing-dot"></span>
    <span className="typing-dot"></span>
  </div>
)

/** การ์ดไฟล์ที่ผู้ใช้อัปโหลด กดแล้วเปิดเอกสารในแผงขวา */
function FileCard({ filename, onOpen }: { filename: string; onOpen: () => void }) {
  return (
    <div className="chat-file-card" onClick={onOpen} title="คลิกเพื่อเปิดดูเอกสารด้านขวา">
      <span className="file-card-icon"><DocumentTypeIcon filename={filename} /></span>
      <span className="file-card-name">{filename}</span>
    </div>
  )
}

/**
 * การ์ดสรุปเอกสารรูปแบบเก่า — backend รุ่นปัจจุบันไม่ส่งรูปแบบนี้แล้ว
 * แต่ยังเก็บไว้เพื่อให้ประวัติแชทเดิมในฐานข้อมูลแสดงผลได้ถูกต้อง
 */
function BotSummaryCard({ text }: { text: string }) {
  const filename = text.match(/ผมได้อ่านไฟล์ \*\*(.*?)\*\*/)?.[1] ?? 'เอกสาร'
  const charCount = text.match(/จำนวนตัวอักษร:\s*([\d,]+)/)?.[1] ?? '0'
  const wordCount = text.match(/จำนวนคำ:\s*([\d,]+)/)?.[1] ?? '0'
  const preview = text.match(/```text\n([\s\S]*?)\n```/)?.[1] ?? ''

  return (
    <div className="bot-summary-card">
      <div className="summary-card-header">
        <div className="summary-card-title-row">
          <span className="summary-file-icon"><DocumentTypeIcon filename={filename} /></span>
          <span className="summary-file-name" title={filename}>{filename}</span>
        </div>
        <span className="summary-badge"><CheckIcon /> วิเคราะห์สำเร็จ</span>
      </div>

      <div className="summary-stats-grid">
        <div className="summary-stat-box">
          <span className="stat-label">จำนวนตัวอักษร</span>
          <span className="stat-value">{charCount}</span>
        </div>
        <div className="summary-stat-box">
          <span className="stat-label">จำนวนคำ</span>
          <span className="stat-value">{wordCount}</span>
        </div>
      </div>

      <div className="summary-preview-section">
        <span className="preview-label">เนื้อหาตัวอย่างบางส่วน</span>
        <div className="preview-box">{preview}</div>
      </div>

      <div className="summary-card-footer">
        <InfoIcon />
        <span>คลิกการ์ดไฟล์ด้านบนเพื่อเปิดดูฉบับเต็ม</span>
      </div>
    </div>
  )
}

/** ข้อความผู้ใช้ — สกิลโชว์เป็นไอคอน ไม่โชว์ /user เป็นตัวอักษร */
function UserSkillBubble({ text }: { text: string }) {
  const parts = tokenizeSkillMessage(text)
  const hasSkill = parts.some((p) => p.type === 'skill')
  if (!hasSkill) {
    return <div className="user-message-text">{text}</div>
  }
  return (
    <div className="user-message-text user-skill-message">
      <SkillRichText text={text} mode="inline" />
    </div>
  )
}

/** ปุ่มคำถามแนะนำ 3 ข้อที่ AI แนบมาท้ายคำตอบ */
function SuggestedChoices({ choices, onAsk }: { choices: string[]; onAsk: (choice: string) => void }) {
  const focusInput = () => {
    document.querySelector<HTMLInputElement>('.chat-input-field')?.focus()
  }

  return (
    <div className="choices-container">
      <div className="choices-label">
        <span className="choices-label-icon"><InfoIcon /></span>
        <span>คำถามแนะนำที่เกี่ยวข้อง</span>
      </div>

      {choices.map((choice, index) => {
        const pair = splitBilingualChoice(choice)
        const skill = parseSkillChoice(choice)
        return (
          <button
            key={index}
            onClick={() => onAsk(choice)}
            className={`choice-button choice-button-hover${pair ? ' is-bilingual' : ''}${skill ? ' is-skill' : ''}`}
            title={pair ? `${pair.thai}\n${pair.english}` : choice}
          >
            {skill ? (
              <span className="choice-skill-icon"><SkillIcon name={skill} /></span>
            ) : (
              <span className="choice-number">{index + 1}</span>
            )}
            {pair ? (
              <span className="choice-text choice-text-bilingual">
                <span className="choice-lang-row">
                  <span className="choice-lang-tag is-th">ไทย</span>
                  <span className="choice-text-th">{pair.thai}</span>
                </span>
                <span className="choice-lang-row">
                  <span className="choice-lang-tag is-en">EN</span>
                  <span className="choice-text-en">{pair.english}</span>
                </span>
              </span>
            ) : skill ? (
              <span className="choice-text choice-skill-text">
                <span className="choice-skill-name">{skill}</span>
                <span className="choice-skill-label">{skillLabel(skill)}</span>
              </span>
            ) : (
              <span className="choice-text">{choice}</span>
            )}
          </button>
        )
      })}

      <button onClick={focusInput} className="choice-button-more choice-button-more-hover">
        <span className="choice-number choice-number-more">{choices.length + 1}</span>
        <span className="choice-more-icon"><ChatBubbleIcon /></span>
        <span>คำถามเพิ่มเติม...</span>
      </button>
    </div>
  )
}

/**
 * ปุ่มโอนคำตอบในแชทลงช่องกรอกของหัวข้อที่ล็อกไว้
 *
 * AI มักตอบมาทีเดียวหลายค่า ("(ภาษาไทย): แอพผัก" / "(ภาษาอังกฤษ): Vegetable App")
 * ถ้าโอนทั้งข้อความลงช่องเดียว ผู้ใช้จะได้ทั้งย่อหน้า — รวมคำอธิบายและคำชวนคุยท้ายข้อความ —
 * ไปนั่งอยู่ในช่องชื่อโครงการ จึงแกะเป็นค่ารายช่องก่อน แล้วให้เลือกว่าจะใส่อันไหน
 *
 * แกะไม่ได้ (คำตอบเป็นความเรียงก้อนเดียว) ค่อยถอยไปแบบเดิม: เลือกช่องเองแล้วใส่ทั้งข้อความ
 * ค่าที่ลงไปจะถูกบันทึกอัตโนมัติเหมือนการพิมพ์เองในหน้ากระดาษ
 */
function FillFromMessage({ text, scope, fields, values, onFill, onNext }: {
  text: string
  scope: FormTopicScope
  fields: FormField[]
  values: Record<string, string>
  onFill: (text: string, fieldId?: string) => void
  onNext?: () => void
}) {
  const labelOf = (id: string) => fields.find((f) => f.id === id)?.label || id

  // เทียบเฉพาะช่องของหัวข้อที่กำลังกรอกอยู่ ไม่ไล่ทั้งเอกสาร จะได้ไม่ไปลงช่องที่ชื่อพ้องกันคนละข้อ
  const scopeFields = fields.filter((field) => scope.fieldIds.includes(field.id))
  const picks = parseAnswerPicks(text, scopeFields)
  // ไอเดียที่เสนอมาเป็นข้อ ๆ โดยไม่มีชื่อช่องกำกับ ("1. SmartHome AI") ก็ต้องกดใส่ได้เหมือนกัน
  const options = picks.length ? [] : parseAnswerOptions(text)
  // ค่าที่กดจะลงช่องว่างช่องแรกของหัวข้อ บอกไว้บนหัวรายการจะได้รู้ก่อนกด
  const targetId = scope.fieldIds.find((id) => !String(values[id] || '').trim()) || scope.fieldIds[0]
  const targetLabel = labelOf(targetId)

  // รายการหัวข้อสัมภาษณ์ฟอร์มมีเลขข้อเหมือนไอเดีย — ห้ามเอาไปเป็นปุ่มใส่ลงช่อง
  // รายการหัวข้อทั้งใบ / ข้อความเปิดสัมภาษณ์เก่า — ห้ามเอาไปเป็นปุ่มใส่ลงช่อง
  if (/ส่วนที่ต้องกรอก|ไล่ทีละหัวข้อ|ผมช่วยกรอก\s*\*\*|ช่วยกรอก\s*\*\*|มี\s*\d+\s*ส่วน/.test(text)) return null

  // มีตัวเลือก/ค่าให้ใส่ → โชว์ปุ่มให้กดเอง ห้ามยัดลงเอกสารอัตโนมัติ
  const usableOptions = options.filter((option) => !isFormQuestionText(option))
  if (!picks.length && !usableOptions.length) return null

  const stillEmpty = picks.some((pick) => !String(values[pick.fieldId] || '').trim())
  if (picks.length && !stillEmpty && !usableOptions.length) return null

  if (usableOptions.length) {
    const pairScope = isLangPairTopic(scopeFields)
    // คู่ภาษา: โชว์เฉพาะตัวเลือกที่มีไทย+อังกฤษแล้ว — ที่เหลือให้กดปุ่ม choices ด้านบน
    const optionsToShow = pairScope
      ? usableOptions.filter((option) => isBilingualChoice(option, scopeFields))
      : usableOptions
    if (!optionsToShow.length) return null
    return (
      <div className="msg-fill">
        <div className="msg-fill-head">
          {pairScope
            ? 'เลือกคู่ชื่อไทย+อังกฤษเพื่อใส่ลงฟอร์ม'
            : `เลือกไอเดียเพื่อใส่ลงช่อง "${targetLabel}"`}
        </div>
        <div className="msg-fill-list is-inline">
          {optionsToShow.map((option) => (
            <button
              key={option}
              type="button"
              className="msg-fill-pick"
              onClick={() => onFill(option)}
              title={
                pairScope
                  ? 'ใส่ไทยและอังกฤษพร้อมกัน'
                  : `ใส่ "${option}" ลงช่อง ${targetLabel}`
              }
            >
              <span className="msg-fill-value">{option}</span>
            </button>
          ))}
        </div>
        {onNext && (
          <div className="msg-fill-actions">
            <button type="button" className="msg-fill-btn is-next" onClick={onNext}>
              ไปข้อถัดไป
            </button>
          </div>
        )}
      </div>
    )
  }

  if (picks.length) {
    const isLangPair =
      picks.length >= 2 &&
      picks.some((pick) => /ไทย|thai|\bTH\b/i.test(pick.label)) &&
      picks.some((pick) => /อังกฤษ|english|\bEN\b/i.test(pick.label))
    const fillAll = () => picks.forEach((pick) => onFill(pick.value, pick.fieldId))
    return (
      <div className="msg-fill">
        <div className="msg-fill-head">
          {isLangPair ? 'ค่าไทยและอังกฤษที่เจนมาพร้อมกัน' : 'เลือกค่าที่จะใส่ลงฟอร์ม'}
        </div>
        <div className="msg-fill-list is-inline">
          {picks.map((pick) => (
            <button
              key={pick.fieldId}
              type="button"
              className="msg-fill-pick"
              onClick={() => onFill(pick.value, pick.fieldId)}
              title={`ใส่ "${pick.value}" ลงช่อง ${pick.label}`}
            >
              <span className="msg-fill-label">{pick.label}</span>
              <span className="msg-fill-value">{pick.value}</span>
            </button>
          ))}
        </div>
        <div className="msg-fill-actions">
          {picks.length > 1 && (
            <button
              type="button"
              className="msg-fill-btn"
              onClick={fillAll}
            >
              {isLangPair ? 'ใส่ไทยและอังกฤษพร้อมกัน' : `ใส่ทั้งหมด (${picks.length} ช่อง)`}
            </button>
          )}
          {/* กรอกข้อนี้เสร็จแล้วเดินต่อได้เลย ไม่ต้องพิมพ์ว่า "ต่อ" เอง */}
          {onNext && (
            <button type="button" className="msg-fill-btn is-next" onClick={onNext}>
              ไปข้อถัดไป
            </button>
          )}
        </div>
      </div>
    )
  }

  // ไม่มี "ชื่อช่อง: ค่า" และไม่ใช่รายการตัวเลือก — ไม่โชว์ปุ่มยัดทั้งข้อความ
  // กันเอาคำถาม/คำอธิบายของ AI ลงฟอร์ม (เคยพังชื่อโครงการแบบนี้)
  return null
}

/** ลิงก์อ้างอิงใต้คำตอบ — กดเปิดไฟล์ + ไฮไลต์หัวข้อ หรือเปิด URL ภายนอก */
function SourceCitations({
  sources,
  documents,
  messageIndex,
  onOpenDocument,
  onOpenCitation
}: {
  sources: MessageSource[]
  documents: DocItem[]
  messageIndex: number
  onOpenDocument: (doc: DocItem) => void
  onOpenCitation?: (req: CitationOpenRequest) => void
}) {
  if (!sources.length) return null

  const relatedNs = sources.map((s) => s.n)

  const openFile = (source: MessageSource) => {
    const filename = source.file?.trim() || ''
    if (!filename) return
    const query = (source.label || source.note || '').trim()
    if (onOpenCitation) {
      onOpenCitation({
        filename,
        query,
        n: source.n,
        label: source.label,
        note: source.note,
        messageIndex,
        relatedNs
      })
      return
    }
    const doc = documents.find((d) => d.filename === filename)
    onOpenDocument(
      doc ?? { filename, charCount: 0, wordCount: 0, preview: '', fileUrl: uploadFileUrl(filename) }
    )
  }

  return (
    <div className="msg-sources" aria-label="แหล่งอ้างอิง">
      <div className="msg-sources-head">
        ข้อมูลมาจาก · {sources.length} แหล่ง — กดเปิดดูตำแหน่งในเอกสาร
      </div>
      <ol className="msg-sources-list">
        {sources.map((source) => {
          const file = source.file?.trim() || ''
          const url = source.url?.trim() || ''
          const safeUrl = isRealHttpUrl(url) ? url : ''
          const title = source.label || source.note || file || 'แหล่งอ้างอิง'
          const detail = source.note && source.note !== source.label ? source.note : ''
          return (
            <li key={`${source.n}-${source.label}-${file || url}`} className="msg-sources-item">
              <span className="msg-sources-n">[{source.n}]</span>
              <span className="msg-sources-body">
                <span className="msg-sources-copy">
                  <span className="msg-sources-label" title={title}>
                    {title}
                  </span>
                  {detail && <span className="msg-sources-note">{detail}</span>}
                  {file && (
                    <span className="msg-sources-file">ไฟล์ต้นทาง · {file}</span>
                  )}
                  {!file && safeUrl && (
                    <span className="msg-sources-file">ลิงก์ภายนอก · {shortExternalLinkLabel(safeUrl)}</span>
                  )}
                  {!file && !safeUrl && (
                    <span className="msg-sources-file">ยังไม่ระบุไฟล์ต้นทางชัดเจน</span>
                  )}
                </span>
                <span className="msg-sources-actions">
                  {file && (
                    <button
                      type="button"
                      className="msg-sources-link"
                      onClick={() => openFile(source)}
                      title={`เปิด ${file} แล้วไฮไลต์: ${title}`}
                    >
                      เปิดดูในเอกสาร
                    </button>
                  )}
                  {safeUrl && (
                    <a
                      className="msg-sources-link is-ext"
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={safeUrl}
                    >
                      เปิดลิงก์ {shortExternalLinkLabel(safeUrl)}
                    </a>
                  )}
                </span>
              </span>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

interface MessageItemProps {
  message: Message
  isLast: boolean
  messageIndex: number
  documents: DocItem[]
  onOpenDocument: (doc: DocItem) => void
  onOpenCitation?: (req: CitationOpenRequest) => void
  onAskChoice: (choice: string) => void
  formScope?: FormTopicScope | null
  formFields?: FormField[]
  formValues?: Record<string, string>
  onFillFromMessage?: (text: string, fieldId?: string) => void
  onApplyTable?: (values: Record<string, string>, title: string) => void
  onNextTopic?: () => void
}

function MessageItem({ message, isLast, showChoices, messageIndex, documents, onOpenDocument, onOpenCitation, onAskChoice,
                       formScope, formFields, formValues, onFillFromMessage, onApplyTable, onNextTopic }: MessageItemProps & { showChoices: boolean }) {
  const isUser = message.sender === 'user'
  const uploadedFilename = getUploadedFilename(message.text)
  const isFileMsg = uploadedFilename !== null
  const isBotFileSummary =
    !isUser && message.text.includes('ผมได้อ่านไฟล์') && message.text.includes('สถิติเอกสาร')

  const scopedFields = formScope && formFields
    ? formFields.filter((field) => formScope.fieldIds.includes(field.id))
    : []
  const parsedTable = isUser
    ? null
    : parseFormTables(message.text, Boolean(scopedFields.length && isTableTopic(scopedFields)))
  const tableDrafts = parsedTable?.drafts || []
  const messageSources = isUser ? [] : parseMessageSources(message.text).sources
  const parsedChoices = isUser
    ? { cleanedText: stripFormMeta(message.text), choices: null as string[] | null }
    : parseMessageChoices(parsedTable?.cleanedText || message.text)
  // รายการทุกส่วนของแบบฟอร์ม (ข้อความเก่า) — ไม่โชว์ในแชทอีก
  // ถ้ามี choices / ตาราง ห้ามซ่อนทั้งก้อน ไม่งั้นปุ่มหายกลางทาง
  const isTopicOutline =
    !isUser &&
    !parsedChoices.choices?.length &&
    !tableDrafts.length &&
    !messageSources.length &&
    /ส่วนที่ต้องกรอก|ไล่ทีละหัวข้อ|ผมช่วยกรอก\s*\*\*|ช่วยกรอก\s*\*\*/.test(parsedChoices.cleanedText)
  const pairScope = Boolean(scopedFields.length && isLangPairTopic(scopedFields))
  const isActionMenu = Boolean(
    parsedChoices.choices?.some((choice) => {
      const text = String(choice || '').trim()
      return /^(ไปข้อถัดไป|ปรับใหม่)|^ยืนยัน/.test(text)
    })
  )
  // คู่ภาษา: ถ้า choices มีแค่ไทย แต่เนื้อความมี "ไทย || English" — เอาจากเนื้อความมาเป็นปุ่ม
  const resolvedChoices =
    pairScope && !isActionMenu
      ? resolveLangPairChoices(message.text, parsedChoices.choices, scopedFields)
      : parsedChoices.choices
  // ล็อกหัวข้ออยู่ = ไม่โชว์ปุ่มชวนข้ามข้อจาก AI (ยังโชว์ตอนเปิดสัมภาษณ์ที่ยังไม่ล็อก)
  const choices = formScope && resolvedChoices
    ? filterFormFillChoices(resolvedChoices)
    : resolvedChoices
  // เลิกรายการเลขซ้ำในเนื้อความ เมื่อยกระดับเป็นปุ่ม choices คู่ภาษาแล้ว
  let cleanedText =
    pairScope && !isActionMenu && choices && choices.length >= 2
      ? parsedChoices.cleanedText
          .split('\n')
          .filter((line) => {
            const found = /^\s*(?:[-•*]|\d+[.)])\s*(.+?)\s*$/.exec(line)
            if (!found) return true
            return !/\|\|/.test(found[1])
          })
          .join('\n')
          .replace(/\n{3,}/g, '\n\n')
          .trim()
      : parsedChoices.cleanedText
  // วัตถุประสงค์: ตัดบล็อก 1.1… ที่ซ้ำในข้อความเดียวกัน
  if (formScope && isObjectiveLabel(formScope.title)) {
    const lines = cleanedText.split('\n').map((line) => line.trimEnd())
    const first11 = lines.findIndex((line) => /^\s*1\.1\s+/.test(line))
    const second11 = first11 >= 0
      ? lines.findIndex((line, i) => i > first11 && /^\s*1\.1\s+/.test(line))
      : -1
    if (first11 >= 0 && second11 > first11) {
      cleanedText = lines.slice(0, second11).join('\n').replace(/\n{3,}/g, '\n\n').trim()
    }
  }
  // ให้กดไปข้อถัดไปได้เสมอตอนล็อกหัวข้ออยู่ — เคยกันตอนยังไม่ครบแล้วแชทค้างไม่ไปต่อ
  const nextWhenReady = formScope ? onNextTopic : undefined

  const openUploadedFile = (filename: string) => {
    const doc = documents.find((d) => d.filename === filename)
    onOpenDocument(
      doc ?? { filename, charCount: 0, wordCount: 0, preview: '', fileUrl: uploadFileUrl(filename) }
    )
  }

  if (isTopicOutline) return null

  return (
    <div
      className={`chat-message-wrapper ${isUser ? 'user' : 'bot'} ${isFileMsg ? 'file-msg' : ''}`}
      data-msg-index={messageIndex}
    >
      {!isUser && (
        <div className="avatar bot">
          <AimentorLogo />
        </div>
      )}

      <div className="message-content">
        {isFileMsg ? (
          <FileCard filename={uploadedFilename} onOpen={() => openUploadedFile(uploadedFilename)} />
        ) : isBotFileSummary ? (
          <BotSummaryCard text={message.text} />
        ) : (
          <>
            {isUser ? (
              <UserSkillBubble text={cleanedText} />
            ) : (
              <ReactMarkdown
                components={{
                  a: ({ href, children }) =>
                    isRealHttpUrl(href || '') ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" title={href}>
                        {children}
                      </a>
                    ) : (
                      <span>{children}</span>
                    )
                }}
              >
                {scrubPlaceholderUrls(cleanedText)}
              </ReactMarkdown>
            )}

            {!isUser && messageSources.length > 0 && (
              <SourceCitations
                sources={messageSources}
                documents={documents}
                messageIndex={messageIndex}
                onOpenDocument={onOpenDocument}
                onOpenCitation={onOpenCitation}
              />
            )}

            {showChoices && Array.isArray(choices) && choices.length > 0 && (
              <SuggestedChoices choices={choices} onAsk={onAskChoice} />
            )}

            {onApplyTable && tableDrafts.map((draft, index) => {
              const pool = scopedFields.length ? scopedFields : (formFields || [])
              const groups = groupTableFields(pool)
              const needle = String(draft.title || '').replace(/^ตาราง:\s*/i, '').trim().toLowerCase()
              const matched = groups.length > 1
                ? groups.find((group) => {
                    const title = group.title.replace(/^ตาราง:\s*/i, '').trim().toLowerCase()
                    return Boolean(needle && title && (title.includes(needle) || needle.includes(title)))
                  })?.fields
                : undefined
              return (
                <FormTablePreview
                  key={`${draft.title}-${index}`}
                  draft={draft}
                  fields={matched || pool}
                  values={formValues}
                  onApply={onApplyTable}
                  onNext={onNextTopic}
                />
              )
            })}

            {/* ล็อกหัวข้ออยู่ = โชว์ปุ่มใส่ค่าเฉพาะข้อความบอทล่าสุด
                กันเอาคำถามเก่า/รายการหัวข้อไปเป็นปุ่มใส่ และตารางมีปุ่มยืนยันเองแล้ว */}
            {isLast && !isUser && formScope && onFillFromMessage && !tableDrafts.length &&
              cleanAnswerText(cleanedText) && !/^ขอกรอกส่วน\s*"/.test(cleanedText.trim()) && (
              <FillFromMessage
                text={cleanedText.trim()}
                scope={formScope}
                fields={formFields || []}
                values={formValues ?? {}}
                onFill={onFillFromMessage}
                onNext={nextWhenReady}
              />
            )}
          </>
        )}
      </div>
    </div>
  )
}

function ChatMessages({
  messages,
  documents,
  isLoading,
  isReady,
  messagesEndRef,
  onOpenDocument,
  onOpenCitation,
  onAskChoice,
  formScope,
  formFields,
  formValues,
  onFillFromMessage,
  onApplyTable,
  onNextTopic,
  welcome
}: ChatMessagesProps) {
  if (!isReady) {
    return (
      <div className="chat-scroll-container">
        <div className="chat-history-loading">
          <TypingDots />
          <span className="chat-loading-text">กำลังโหลด...</span>
        </div>
      </div>
    )
  }

  if (messages.length === 0) {
    return (
      <div className="chat-scroll-container">
        <div className="chat-landing">
          <h1 className="landing-title">วันนี้ให้ช่วยเรื่องงานวิจัยอะไรดี</h1>
          <p className="landing-subtitle">
            อัปโหลดเอกสารแล้วถามได้เลย หรือพิมพ์คำถามเริ่มบทสนทนาก่อนก็ได้
          </p>
          {/* ทักทายทุกครั้งที่เปิดแชทใหม่ — อยู่ใต้หัวข้อหลัก */}
          {welcome && <WelcomeCard welcome={welcome} />}
        </div>
      </div>
    )
  }

  // ปุ่มตัวเลือก = ข้อความบอทล่าสุดที่มี choices จริง
  // ถ้าบอทล่าสุดเป็นแค่ข้อความเตือนไม่มีปุ่ม — ย้อนหาข้อความที่มีเมนู (กันเมนูหาย)
  let lastBotIndex = -1
  let lastChoicesIndex = -1
  const scopeFieldsForChoices = formScope && formFields
    ? formFields.filter((field) => formScope.fieldIds.includes(field.id))
    : []
  const pairScopeForChoices = Boolean(
    scopeFieldsForChoices.length && isLangPairTopic(scopeFieldsForChoices)
  )
  for (let i = messages.length - 1; i >= 0; i -= 1) {
    if (messages[i].sender !== 'bot') continue
    if (lastBotIndex < 0) lastBotIndex = i
    const raw = parseMessageChoices(messages[i].text).choices
    const isActionMenu = Boolean(
      raw?.some((choice) =>
        /^(ไปข้อถัดไป|ยืนยันค่านี้|ปรับใหม่)|^ยืนยัน/.test(String(choice || '').trim())
      )
    )
    const resolved =
      pairScopeForChoices && !isActionMenu
        ? resolveLangPairChoices(messages[i].text, raw, scopeFieldsForChoices)
        : raw
    const filtered = formScope && resolved ? filterFormFillChoices(resolved) : resolved
    if (Array.isArray(filtered) && filtered.length > 0) {
      lastChoicesIndex = i
      break
    }
    // ยังไม่เจอเมนู — ไล่บอทก่อนหน้าต่อ ไม่ break
  }

  return (
    <div className="chat-scroll-container">
      <div className="chat-messages">
        {messages.map((message, index) => (
          <MessageItem
            key={index}
            message={message}
            messageIndex={index}
            isLast={index === lastBotIndex}
            showChoices={index === lastChoicesIndex && !isLoading}
            documents={documents}
            onOpenDocument={onOpenDocument}
            onOpenCitation={onOpenCitation}
            onAskChoice={onAskChoice}
            formScope={formScope}
            formFields={formFields}
            formValues={formValues}
            onFillFromMessage={onFillFromMessage}
            onApplyTable={onApplyTable}
            onNextTopic={onNextTopic}
          />
        ))}

        {isLoading && (
          <div className="loading-row">
            <div className="avatar bot">
              <AimentorLogo />
            </div>
            <TypingDots />
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>
    </div>
  )
}

export default ChatMessages
