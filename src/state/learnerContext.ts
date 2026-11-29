import { createContext, useContext } from 'react'
import type { Learner, QuizAttempt } from '../types/academy'

/** checking: first look at the account; syncing: uploading now; synced: all saved; offline / error: will retry. */
export type SyncStatus = 'checking' | 'syncing' | 'synced' | 'offline' | 'error'

/** A quiz attempt as the quiz reports it; the provider adds the ID. */
export type NewQuizAttempt = Omit<QuizAttempt, 'id'>

export type LearnerState = {
  learner: Learner
  markLessonRead: (moduleId: string, lessonId: string) => void
  recordQuizAttempt: (moduleId: string, attempt: NewQuizAttempt) => void
  completeModule: (moduleId: string, signedOff: boolean) => void
  syncStatus: SyncStatus
  syncNow: () => Promise<void>
  /** Testing only: replace this phone's copy with what the account has. */
  reloadFromServer: () => Promise<void>
}

export const LearnerContext = createContext<LearnerState | null>(null)

export function useLearner(): LearnerState {
  const value = useContext(LearnerContext)
  if (!value) throw new Error('useLearner must be used inside <LearnerProvider>')
  return value
}

/** How a read lesson is stored: "moduleId/lessonId". */
export function lessonKey(moduleId: string, lessonId: string): string {
  return `${moduleId}/${lessonId}`
}