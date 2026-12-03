import { useState } from 'react'
import type { FormField, FormTopicScope, ProjectPresence } from '../types'
import { presenceActivityText } from './ProjectLiveBar'
import { presenceColor, presenceInitial } from '../utils/presenceColors'

/**
 * รายการหัวข้อของเอกสาร พร้อมสถานะว่าถามไปแล้วหรือยัง และปุ่มล็อกหัวข้อที่จะกรอกตอนนี้
 *
 * เอกสารใบหนึ่งมีหลายสิบช่อง ถ้าให้ AI ถามรวดเดียวผู้ใช้ตามไม่ทันว่าตอบเรื่องอะไรอยู่
 * ที่นี่จึงทำทีละหัวข้อ — กด "ถามข้อนี้" แล้วระบบจะ
 *   1. ส่งคำถามเข้าห้องแชทให้
 *   2. วงช่องของหัวข้อนั้นไว้บนหน้ากระดาษ (ดู .is-scoped ใน paper.css)
 *   3. ให้คำตอบในแชทมีปุ่มโอนลงช่องได้ทันที (ดู ChatMessages.tsx)
 * หัวข้อที่ถามไปแล้วติดป้ายไว้ จะได้ไม่ถามซ้ำและรู้ว่าเหลืออะไรบ้าง
 */

export interface FormTopicItem {
  title: string
  fields: FormField[]
}

interface FormTopicsProps {
  topics: FormTopicItem[]
  values: Record<string, string>
  scope: FormTopicScope | null
  asked: string[]
  disabled?: boolean
  onScope: (title: string) => void
  onClear: () => void
  peers?: ProjectPresence[]
}

function fillLabel(done: number, total: number) {
  if (total <= 0) return 'ไม่มีช่อง'
  if (done <= 0) return 'ยังไม่ทำ'
  if (done >= total) return 'ทำแล้ว'
  return `ทำบางส่วน ${done}/${total}`
}

function FormTopics({
  topics,
  values,
  scope,
  asked,
  disabled,
  onScope,
  onClear,
  peers = []
}: FormTopicsProps) {
  const [open, setOpen] = useState(false)
  if (!topics.length) return null

  const filledIn = (fields: FormField[]) =>
    fields.filter((field) => String(values[field.id] || '').trim()).length

  const activePeers = peers.filter((peer) => peer.topic || peer.field_id || peer.activity === 'editing')

  return (
    <div className="form-topics">
      <button
        type="button"
        className={`step-btn ${scope ? 'is-scoped-btn' : ''}`}
        onClick={() => setOpen((was) => !was)}
        disabled={disabled}
        title="เลือกหัวข้อที่จะกรอกทีละข้อ ระบบจะวงช่องของหัวข้อนั้นไว้บนหน้ากระดาษ"
      >
        {scope ? `กำลังกรอก: ${scope.title}` : `เลือกหัวข้อ (${topics.length})`}
      </button>

      {activePeers.length > 0 && (
        <div className="form-peers-live" aria-live="polite">
          {activePeers.map((peer) => (
            <div key={peer.user_id} className="form-peers-live-row">
              <span
                className="form-topic-peer"
                style={{ background: presenceColor(peer.user_id) }}
              >
                {presenceInitial(peer.name)}
              </span>
              <span className="form-peers-live-text">
                <strong>{peer.name}</strong>
                {' · '}
                {presenceActivityText(peer)}
              </span>
            </div>
          ))}
        </div>
      )}

      {open && (
        <div className="form-topics-list" role="dialog" aria-label="หัวข้อในเอกสาร">
          <div className="form-topics-head">
            <span>ถามไปแล้ว {asked.length}/{topics.length} หัวข้อ</span>
            {scope && (
              <button type="button" className="form-topics-clear" onClick={onClear}>
                เลิกล็อกหัวข้อ
              </button>
            )}
          </div>

          {topics.map((topic, index) => {
            const done = filledIn(topic.fields)
            const total = topic.fields.length
            const isScope = scope?.title === topic.title
            const fieldIds = new Set(topic.fields.map((field) => field.id))
            const topicPeers = peers.filter(
              (peer) =>
                peer.topic === topic.title ||
                (peer.field_id && fieldIds.has(peer.field_id))
            )
            const status = fillLabel(done, total)
            return (
              <div
                key={`${topic.title}-${index}`}
                className={`form-topic ${isScope ? 'is-now' : ''} ${topicPeers.length ? 'has-peer' : ''}`}
              >
                <div className="form-topic-main">
                  <span className="form-topic-no">{index + 1}</span>
                  <div className="form-topic-copy">
                    <span className="form-topic-title">{topic.title}</span>
                    <span className={`form-topic-status is-${done >= total && total ? 'done' : done ? 'partial' : 'todo'}`}>
                      {status}
                      {topicPeers.length > 0 &&
                        ` · ${topicPeers.map((p) => p.name).join(', ')} กำลังทำข้อนี้`}
                    </span>
                  </div>
                  {topicPeers.length > 0 && (
                    <span className="form-topic-peers" title={topicPeers.map((p) => p.name).join(', ')}>
                      {topicPeers.slice(0, 3).map((peer) => (
                        <span
                          key={peer.user_id}
                          className="form-topic-peer"
                          style={{ background: presenceColor(peer.user_id) }}
                        >
                          {presenceInitial(peer.name)}
                        </span>
                      ))}
                    </span>
                  )}
                </div>
                <div className="form-topic-side">
                  {isScope && <span className="form-topic-tag is-now">คุณอยู่ข้อนี้</span>}
                  {!isScope && topicPeers.length > 0 && (
                    <span className="form-topic-tag is-peer">มีคนกำลังทำ</span>
                  )}
                  {!isScope && !topicPeers.length && asked.includes(topic.title) && (
                    <span className="form-topic-tag">ถามแล้ว</span>
                  )}
                  <span className="form-topic-count">
                    {done}/{total}
                  </span>
                  <button
                    type="button"
                    className="form-topic-ask"
                    onClick={() => {
                      onScope(topic.title)
                      setOpen(false)
                    }}
                    disabled={disabled}
                  >
                    ถามข้อนี้
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default FormTopics
