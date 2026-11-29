import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { LearnerContext, lessonKey, type NewQuizAttempt, type SyncStatus } from './learnerContext'
import { loadProgress, saveProgress } from './storage'
import { EMPTY_PROGRESS, ensureAttemptIds, mergeProgress, pullProgress, pushProgress, withTimeout } from './sync'
import type { Learner, LearnerProgress } from '../types/academy'
import type { Profile } from '../types/auth'

const SYNC_DELAY_MS = 800 // wait for a burst of taps to finish before uploading
const NEW_PHONE_WAIT_MS = 5000 // how long a fresh phone waits for the account's progress

function learnerFromProfile(profile: Profile, progress: LearnerProgress): Learner {
  return {
    ...progress,
    firstName: profile.full_name.trim().split(/\s+/)[0] || profile.full_name,
    // Admins: the receptionist floor stands in as "theirs" until the admin view (Stage 4). They can open every track.
    role: profile.role === 'admin' ? 'receptionist' : profile.role,
    isAdmin: profile.role === 'admin',
  }
}

/** The logged-in person's progress: saved on the phone instantly, synced with their account in the background. */
export default function LearnerProvider({ profile, children }: { profile: Profile; children: ReactNode }) {
  const userId = profile.id
  const [progress, setProgress] = useState<LearnerProgress>(EMPTY_PROGRESS)
  const [loaded, setLoaded] = useState(false)
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('checking')

  const latest = useRef(progress) // newest progress, for code running after an await
  const running = useRef(false)
  const runAgain = useRef(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    latest.current = progress
  }, [progress])

  // 1. Load this phone's copy. On a phone that has none, wait briefly for the account's progress,
  //    so Home (and the welcome voice) starts at the right module.
  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const saved = await loadProgress(userId)
      let start = saved ? ensureAttemptIds({ ...EMPTY_PROGRESS, ...saved }) : EMPTY_PROGRESS
      if (!saved && navigator.onLine) {
        const server = await withTimeout(pullProgress(userId), NEW_PHONE_WAIT_MS).catch(() => null)
        if (server) start = mergeProgress(start, server)
      }
      if (cancelled) return
      setProgress(start)
      setLoaded(true)
    })()
    return () => {
      cancelled = true
    }
  }, [userId])

  // 2. Save to the phone after every change (only once loaded, so the empty default can't overwrite it).
  useEffect(() => {
    if (loaded) void saveProgress(userId, progress)
  }, [progress, loaded, userId])

  // 3. Sync: download what the account has, merge it in, upload everything. Safe to run any number of times.
  const syncNow = useCallback(async () => {
    if (running.current) {
      runAgain.current = true
      return
    }
    running.current = true
    try {
      do {
        runAgain.current = false
        if (!navigator.onLine) {
          setSyncStatus('offline')
          break
        }
        setSyncStatus('syncing')
        try {
          const server = await pullProgress(userId)
          setProgress((prev) => mergeProgress(prev, server))
          await pushProgress(userId, mergeProgress(latest.current, server))
          setSyncStatus('synced')
        } catch {
          setSyncStatus(navigator.onLine ? 'error' : 'offline')
        }
      } while (runAgain.current)
    } finally {
      running.current = false
    }
  }, [userId])

  const scheduleSync = useCallback(() => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => void syncNow(), SYNC_DELAY_MS)
  }, [syncNow])

  // 4. When to sync: once loaded, when the signal returns, and whenever the app is reopened.
  useEffect(() => {
    if (!loaded) return
    const first = window.setTimeout(() => void syncNow(), 0)
    const onOnline = () => void syncNow()
    const onOffline = () => setSyncStatus('offline')
    const onVisible = () => {
      if (document.visibilityState === 'visible') void syncNow()
    }
    window.addEventListener('online', onOnline)
    window.addEventListener('offline', onOffline)
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      window.clearTimeout(first)
      window.clearTimeout(timer.current)
      window.removeEventListener('online', onOnline)
      window.removeEventListener('offline', onOffline)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [loaded, syncNow])

  // ---------- Actions: change the phone's copy, then schedule an upload ----------

  const markLessonRead = useCallback(
    (moduleId: string, lessonId: string) => {
      const key = lessonKey(moduleId, lessonId)
      setProgress((prev) =>
        prev.completedLessonIds.includes(key)
          ? prev
          : { ...prev, completedLessonIds: [...prev.completedLessonIds, key] },
      )
      scheduleSync()
    },
    [scheduleSync],
  )

  const recordQuizAttempt = useCallback(
    (moduleId: string, attempt: NewQuizAttempt) => {
      const withId = { ...attempt, id: crypto.randomUUID() }
      setProgress((prev) => ({
        ...prev,
        quizAttempts: { ...prev.quizAttempts, [moduleId]: [...(prev.quizAttempts[moduleId] ?? []), withId] },
      }))
      scheduleSync()
    },
    [scheduleSync],
  )

  const completeModule = useCallback(
    (moduleId: string, signedOff: boolean) => {
      setProgress((prev) =>
        prev.completedModuleIds.includes(moduleId)
          ? prev
          : {
              ...prev,
              completedModuleIds: [...prev.completedModuleIds, moduleId],
              signOffs: signedOff ? { ...prev.signOffs, [moduleId]: new Date().toISOString() } : prev.signOffs,
            },
      )
      scheduleSync()
    },
    [scheduleSync],
  )

  const reloadFromServer = useCallback(async () => {
    const server = await pullProgress(userId)
    setProgress(server)
    setSyncStatus('synced')
  }, [userId])

  const learner = useMemo(() => learnerFromProfile(profile, progress), [profile, progress])

  const value = useMemo(
    () => ({ learner, markLessonRead, recordQuizAttempt, completeModule, syncStatus, syncNow, reloadFromServer }),
    [learner, markLessonRead, recordQuizAttempt, completeModule, syncStatus, syncNow, reloadFromServer],
  )

  // Progress loads in a few milliseconds (up to 5 s on a brand-new phone); render nothing until then.
  if (!loaded) return null

  return <LearnerContext value={value}>{children}</LearnerContext>
}