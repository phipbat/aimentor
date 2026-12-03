import { useEffect, useRef, useState } from 'react'
import * as chatApi from '../services/chatApi'
import type { ProjectPresence } from '../types'

const HEARTBEAT_MS = 5000
const POLL_MS = 2500

export type PresenceBeat = {
  activity: string
  detail?: string | null
  filename?: string | null
  topic?: string | null
  field_id?: string | null
}

/**
 * สถานะกลุ่มโปรเจกต์แบบเรียลไทม์ — heartbeat + poll
 * ใช้ร่วมกันทั้งแชทและแผงเอกสาร
 */
export function useProjectPresence(
  projectId: number | null,
  beat: PresenceBeat | null,
  enabled = true
) {
  const [presence, setPresence] = useState<ProjectPresence[]>([])
  const beatRef = useRef(beat)
  beatRef.current = beat

  useEffect(() => {
    if (!enabled || projectId == null) {
      setPresence([])
      return
    }
    let stopped = false
    let heart = 0
    let poll = 0

    const send = () => {
      if (stopped) return
      const next = beatRef.current
      if (!next) return
      void chatApi
        .upsertProjectPresence(projectId, next.activity, next.detail, {
          filename: next.filename,
          topic: next.topic,
          field_id: next.field_id
        })
        .catch((err) => {
          if (chatApi.isEndpointMissing(err) || chatApi.isUnauthorized(err)) {
            stopped = true
            window.clearInterval(heart)
            window.clearInterval(poll)
          }
        })
    }

    const load = () => {
      if (stopped) return
      void chatApi
        .listProjectPresence(projectId)
        .then((rows) => {
          if (!stopped) setPresence(rows)
        })
        .catch((err) => {
          if (chatApi.isEndpointMissing(err) || chatApi.isUnauthorized(err)) {
            stopped = true
            window.clearInterval(heart)
            window.clearInterval(poll)
          }
        })
    }

    send()
    load()
    heart = window.setInterval(send, HEARTBEAT_MS)
    poll = window.setInterval(load, POLL_MS)
    return () => {
      stopped = true
      window.clearInterval(heart)
      window.clearInterval(poll)
    }
  }, [projectId, enabled, beat?.activity, beat?.detail, beat?.filename, beat?.topic, beat?.field_id])

  return presence
}
