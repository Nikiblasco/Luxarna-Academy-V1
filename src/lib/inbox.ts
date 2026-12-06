import { useSyncExternalStore } from 'react'
import { getModule } from '../content'
import { UPDATES, type ContentUpdate } from '../content/updates'
import { lessonPath, modulePath } from './paths'
import { trackStatuses } from './progress'
import { useAuth } from '../state/authContext'
import { lessonKey, useLearner } from '../state/learnerContext'
import type { Learner } from '../types/academy'

/**
 * The staff inbox: new and updated training (from content/updates.ts) that this person still needs to do.
 * When each lesson was last finished is remembered on this phone, so an updated lesson clears
 * once it has been read again after the update.
 */

/** "moduleId/lessonId" → when it was last finished (ISO date-time). */
type Finished = Record<string, string>

const storageKey = (userId: string) => `luxarna.lessonsFinished.${userId}`
let version = 0
const listeners = new Set<() => void>()

function readFinished(userId: string): Finished {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(storageKey(userId)) ?? '{}')
    return parsed && typeof parsed === 'object' ? (parsed as Finished) : {}
  } catch {
    return {}
  }
}

/** Called when a lesson's last slide is finished. */
export function recordLessonFinished(userId: string, moduleId: string, lessonId: string): void {
  const finished = readFinished(userId)
  finished[lessonKey(moduleId, lessonId)] = new Date().toISOString()
  try {
    localStorage.setItem(storageKey(userId), JSON.stringify(finished))
  } catch {
    // Storage blocked: the inbox item will just stay until the next time.
  }
  version++
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export type InboxItem = ContentUpdate & {
  kind: 'module' | 'lesson'
  moduleNumber: number
  moduleTitle: string
  lessonTitle?: string
  /** Where the item's button goes. */
  to: string
  done: boolean
}

export function buildInbox(learner: Learner, finished: Finished): InboxItem[] {
  const items: InboxItem[] = []

  for (const update of UPDATES) {
    const forThem = learner.isAdmin || update.trackId === 'core' || update.trackId === learner.role
    if (!forThem) continue
    const mod = getModule(update.trackId, update.moduleId)
    if (!mod) continue
    const statuses = trackStatuses(update.trackId, learner)
    const status = statuses.find((m) => m.id === mod.id)?.status ?? 'locked'
    const base = { ...update, moduleNumber: mod.number, moduleTitle: mod.title }

    if (update.lessonId) {
      const lesson = mod.lessons.find((l) => l.id === update.lessonId)
      if (!lesson) continue
      // Only news to people who had already passed the module.
      if (!learner.isAdmin && status !== 'done') continue
      const at = finished[lessonKey(mod.id, lesson.id)]
      items.push({
        ...base,
        kind: 'lesson',
        lessonTitle: lesson.title,
        to: lessonPath(update.trackId, mod.id, lesson.id),
        done: Boolean(at && at >= update.date),
      })
    } else {
      // A new module is only news to people who had finished everything else on that floor.
      const othersDone = statuses.every((m) => m.id === mod.id || m.status === 'done')
      if (!learner.isAdmin && (status === 'locked' || !othersDone)) continue
      items.push({ ...base, kind: 'module', to: modulePath(update.trackId, mod.id), done: status === 'done' })
    }
  }

  // Still to do first, newest first.
  return items.sort((a, b) => Number(a.done) - Number(b.done) || b.date.localeCompare(a.date))
}

export function useInbox() {
  const { learner } = useLearner()
  const { profile } = useAuth()
  useSyncExternalStore(subscribe, () => version)
  const items = buildInbox(learner, readFinished(profile?.id ?? 'unknown'))
  // Admins see every update as a record, so they get no "new" count.
  const unread = learner.isAdmin ? 0 : items.filter((item) => !item.done).length
  return { items, unread }
}