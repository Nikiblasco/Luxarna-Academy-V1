import { z } from 'zod'
import { supabase } from '../lib/supabase'
import type { LearnerProgress, QuizAttempt } from '../types/academy'

/**
 * Progress sync with Supabase.
 * The phone's copy (IndexedDB) is what the app shows; this file uploads it and merges in what
 * the account already has. Everything is "add only", so syncing twice is always harmless.
 */

export const EMPTY_PROGRESS: LearnerProgress = {
  completedModuleIds: [],
  completedLessonIds: [],
  quizAttempts: {},
  signOffs: {},
  quizResets: {},
}

// Rows arrive from the network, so they are checked before use.
const ReadRows = z.array(z.object({ module_id: z.string(), lesson_id: z.string() }))
const AttemptRows = z.array(
  z.object({
    id: z.string(),
    module_id: z.string(),
    correct: z.number(),
    total: z.number(),
    passed: z.boolean(),
    attempted_at: z.string(),
  }),
)
const CompletionRows = z.array(z.object({ module_id: z.string(), signed_off_at: z.string().nullable() }))
const ResetRows = z.array(z.object({ module_id: z.string(), cleared_attempt_ids: z.array(z.string()) }))

/** Everything this account has saved in Supabase. */
export async function pullProgress(userId: string): Promise<LearnerProgress> {
  const [reads, attempts, completions, resets] = await Promise.all([
    supabase.from('lesson_reads').select('module_id, lesson_id').eq('user_id', userId),
    supabase
      .from('quiz_attempts')
      .select('id, module_id, correct, total, passed, attempted_at')
      .eq('user_id', userId)
      .order('attempted_at'),
    supabase.from('module_completions').select('module_id, signed_off_at').eq('user_id', userId),
    supabase.from('quiz_resets').select('module_id, cleared_attempt_ids').eq('user_id', userId),
  ])
  if (reads.error) throw reads.error
  if (attempts.error) throw attempts.error
  if (completions.error) throw completions.error
  if (resets.error) throw resets.error

  const quizAttempts: Record<string, QuizAttempt[]> = {}
  for (const row of AttemptRows.parse(attempts.data)) {
    const attempt: QuizAttempt = {
      id: row.id,
      correct: row.correct,
      total: row.total,
      passed: row.passed,
      at: row.attempted_at,
    }
    ;(quizAttempts[row.module_id] ??= []).push(attempt)
  }

  const completionRows = CompletionRows.parse(completions.data)
  const signOffs: Record<string, string> = {}
  for (const row of completionRows) if (row.signed_off_at) signOffs[row.module_id] = row.signed_off_at

  const quizResets: Record<string, string[]> = {}
  for (const row of ResetRows.parse(resets.data)) {
    quizResets[row.module_id] = union(quizResets[row.module_id] ?? [], row.cleared_attempt_ids)
  }

  return {
    completedLessonIds: ReadRows.parse(reads.data).map((r) => `${r.module_id}/${r.lesson_id}`),
    completedModuleIds: completionRows.map((r) => r.module_id),
    quizAttempts,
    signOffs,
    quizResets,
  }
}

/** Uploads everything on this phone. Rows the database already has are skipped, not duplicated. */
export async function pushProgress(userId: string, progress: LearnerProgress): Promise<void> {
  const reads = progress.completedLessonIds.map((key) => {
    const slash = key.indexOf('/')
    return { user_id: userId, module_id: key.slice(0, slash), lesson_id: key.slice(slash + 1) }
  })

  const attempts = Object.entries(progress.quizAttempts).flatMap(([moduleId, list]) =>
    list.map((a) => ({
      id: a.id,
      user_id: userId,
      module_id: moduleId,
      correct: a.correct,
      total: a.total,
      passed: a.passed,
      attempted_at: a.at,
    })),
  )

  const completions = progress.completedModuleIds.map((moduleId) => ({
    user_id: userId,
    module_id: moduleId,
    signed_off_at: progress.signOffs[moduleId] ?? null,
  }))

  const uploads: Array<[string, Record<string, unknown>[], string]> = [
    ['lesson_reads', reads, 'user_id,module_id,lesson_id'],
    ['quiz_attempts', attempts, 'id'],
    ['module_completions', completions, 'user_id,module_id'],
  ]

  for (const [table, rows, onConflict] of uploads) {
    if (rows.length === 0) continue
    const { error } = await supabase.from(table).upsert(rows, { onConflict, ignoreDuplicates: true })
    if (error) throw error
  }
}

/**
 * Adds anything the server has that this phone doesn't. Never removes anything.
 * Returns the same object when nothing is new, so React doesn't re-render for nothing.
 */
export function mergeProgress(local: LearnerProgress, server: LearnerProgress): LearnerProgress {
  const completedLessonIds = union(local.completedLessonIds, server.completedLessonIds)
  const completedModuleIds = union(local.completedModuleIds, server.completedModuleIds)
  let changed =
    completedLessonIds.length !== local.completedLessonIds.length ||
    completedModuleIds.length !== local.completedModuleIds.length

  const quizAttempts: Record<string, QuizAttempt[]> = { ...local.quizAttempts }
  for (const [moduleId, serverList] of Object.entries(server.quizAttempts)) {
    const mine = quizAttempts[moduleId] ?? []
    const known = new Set(mine.map((a) => a.id))
    const extra = serverList.filter((a) => !known.has(a.id))
    if (extra.length > 0) {
      quizAttempts[moduleId] = [...mine, ...extra].sort((a, b) => Date.parse(a.at) - Date.parse(b.at))
      changed = true
    }
  }

  const signOffs = { ...server.signOffs, ...local.signOffs }
  if (Object.keys(signOffs).length !== Object.keys(local.signOffs).length) changed = true

  // Resets are made by admins on the server; the phone only ever receives them.
  const quizResets: Record<string, string[]> = { ...local.quizResets }
  for (const [moduleId, ids] of Object.entries(server.quizResets)) {
    const mine = quizResets[moduleId] ?? []
    const merged = union(mine, ids)
    if (merged.length !== mine.length) {
      quizResets[moduleId] = merged
      changed = true
    }
  }

  return changed ? { completedLessonIds, completedModuleIds, quizAttempts, signOffs, quizResets } : local
}

/** Attempts saved before attempts had IDs get one now, so they upload correctly. */
export function ensureAttemptIds(progress: LearnerProgress): LearnerProgress {
  const quizAttempts: Record<string, QuizAttempt[]> = {}
  for (const [moduleId, list] of Object.entries(progress.quizAttempts)) {
    quizAttempts[moduleId] = list.map((a) => (a.id ? a : { ...a, id: crypto.randomUUID() }))
  }
  return { ...progress, quizAttempts }
}

/** Resolves to null if the promise takes longer than `ms`. */
export function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T | null> {
  return Promise.race([promise, new Promise<null>((resolve) => setTimeout(() => resolve(null), ms))])
}

function union(a: string[], b: string[]): string[] {
  const seen = new Set(a)
  return [...a, ...b.filter((x) => !seen.has(x))]
}