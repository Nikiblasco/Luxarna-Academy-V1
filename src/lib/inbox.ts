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
 * once it has been read again after the update. When each module's video was last watched is
 * remembered the same way, so a new or replaced video clears once it has been watched.
 */

/** "moduleId/lessonId" → when it was last finished (ISO date-time). */
type Finished = Record<string, string>
/** moduleId → when its video was last watched to the end (ISO date-time). */
type Watched = Record<string, string>

const storageKey = (userId: string) => `luxarna.lessonsFinished.${userId}`
const videoStorageKey = (userId: string) => `luxarna.videosWatched.${userId}`
let version = 0
const listeners = new Set<() => void>()

function readStore(key: string): Record<string, string> {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(key) ?? '{}')
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, string>) : {}
  } catch {
    return {}
  }
}

/** Saves one timestamp in a store, then tells the inbox to look again. */
function stamp(key: string, entry: string): void {
  const store = readStore(key)
  store[entry] = new Date().toISOString()
  try {
    localStorage.setItem(key, JSON.stringify(store))
  } catch {
    // Storage blocked: the inbox item will just stay until the next time.
  }
  version++
  listeners.forEach((listener) => listener())
}

/** Called when a lesson's last slide is finished. */
export function recordLessonFinished(userId: string, moduleId: string, lessonId: string): void {
  stamp(storageKey(userId), lessonKey(moduleId, lessonId))
}

/** Called when a module's video has been watched to the end (or nearly). */
export function recordVideoWatched(userId: string, moduleId: string): void {
  stamp(videoStorageKey(userId), moduleId)
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export type InboxItem = ContentUpdate & {
  kind: 'module' | 'lesson' | 'video'
  moduleNumber: number
  moduleTitle: string
  lessonTitle?: string
  /** Where the item's button goes. */
  to: string
  done: boolean
}

export function buildInbox(learner: Learner, finished: Finished, watched: Watched): InboxItem[] {
  const items: InboxItem[] = []

  for (const update of UPDATES) {
    const forThem = learner.isAdmin || update.trackId === 'core' || update.trackId === learner.role
    if (!forThem) continue
    const mod = getModule(update.trackId, update.moduleId)
    if (!mod) continue
    const statuses = trackStatuses(update.trackId, learner)
    const status = statuses.find((m) => m.id === mod.id)?.status ?? 'locked'
    const base = { ...update, moduleNumber: mod.number, moduleTitle: mod.title }

    if (update.video) {
      // A video is news to anyone who has reached the module, since it sits at the top of the module page.
      if (!learner.isAdmin && status === 'locked') continue
      const at = watched[mod.id]
      items.push({
        ...base,
        kind: 'video',
        to: modulePath(update.trackId, mod.id),
        done: Boolean(at && at >= update.date),
      })
    } else if (update.lessonId) {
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
  const userId = profile?.id ?? 'unknown'
  const items = buildInbox(learner, readStore(storageKey(userId)), readStore(videoStorageKey(userId)))
  // Admins see every update as a record, so they get no "new" count.
  const unread = learner.isAdmin ? 0 : items.filter((item) => !item.done).length
  return { items, unread }
}