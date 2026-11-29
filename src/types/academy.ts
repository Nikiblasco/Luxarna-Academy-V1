export type RoleId =
  | 'housekeeping'
  | 'receptionist'
  | 'bartender'
  | 'cook'
  | 'security'
  | 'beautician'
  | 'supervisor'

/** A track is Core Standards (everyone) or one role's own training. */
export type TrackId = 'core' | RoleId

/** Short version of a module, for lists and cards. Built from the content files. */
export type ModuleSummary = {
  trackId: TrackId
  id: string
  number: number
  title: string
  summary: string
  lessonCount: number
  minutes: number
}

export type ModuleStatus = 'done' | 'current' | 'locked'

export type ModuleWithStatus = ModuleSummary & { status: ModuleStatus }

export type QuizAttempt = {
  /** Unique per attempt, so uploading it twice never counts it twice. */
  id: string
  correct: number
  total: number
  passed: boolean
  /** ISO date-time the attempt finished. */
  at: string
}

/** Progress only: what is saved on the device and (from Stage 3) in Supabase. */
export type LearnerProgress = {
  completedModuleIds: string[]
  /** Lessons read, as "moduleId/lessonId". */
  completedLessonIds: string[]
  /** Finished quiz attempts per module id. */
  quizAttempts: Record<string, QuizAttempt[]>
  /** When each sign-off was confirmed, per module id (ISO date-time). */
  signOffs: Record<string, string>
  /** Attempts an admin has cleared (unlocked quiz), per module id. They stay on record but no longer count. */
  quizResets: Record<string, string[]>
}

export type Learner = LearnerProgress & {
  firstName: string
  role: RoleId
  /** Full access: can open every role's track. */
  isAdmin: boolean
}