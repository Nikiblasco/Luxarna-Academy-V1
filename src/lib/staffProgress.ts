import { z } from 'zod'
import { supabase } from './supabase'
import { getTrack, type TrackModule } from '../content'
import { MAX_ATTEMPTS } from '../config/academy'
import { ROLE_LABELS } from '../data/mockAcademy'
import { ProfileSchema, type Profile } from '../types/auth'
import type { RoleId } from '../types/academy'

export type ModuleReport = {
  module: TrackModule
  passed: boolean
  tries: number
  lockedOut: boolean
  /** An admin has unlocked this quiz at least once. */
  unlocked: boolean
}

export type StaffStage = 'notStarted' | 'core' | 'role' | 'waiting' | 'finished'

export type StaffReport = {
  profile: Profile & { role: RoleId }
  core: ModuleReport[]
  role: ModuleReport[]
  stage: StaffStage
  needsHelp: boolean
  lastQuizAt: string | null
}

// Comes from the network, so it is checked before use.
const ResultSchema = z.object({
  profiles: z.array(ProfileSchema),
  quizzes: z.array(
    z.object({
      user_id: z.string(),
      module_id: z.string(),
      tries: z.number(),
      passed: z.boolean(),
      last_at: z.string(),
    }),
  ),
  completions: z.array(z.object({ user_id: z.string(), module_id: z.string() })),
  resets: z.array(z.object({ user_id: z.string(), module_id: z.string() })),
})

/** Every staff member (admins left out) with their progress. Locked-out staff come first. */
export async function fetchStaffReports(): Promise<StaffReport[]> {
  const { data, error } = await supabase.rpc('admin_staff_progress')
  if (error) throw error
  const result = ResultSchema.parse(data)

  const quizzes = new Map(result.quizzes.map((q) => [`${q.user_id}/${q.module_id}`, q]))
  const completed = new Set(result.completions.map((c) => `${c.user_id}/${c.module_id}`))
  const unlocked = new Set(result.resets.map((r) => `${r.user_id}/${r.module_id}`))
  const lastQuiz = new Map<string, string>()
  for (const q of result.quizzes) {
    const previous = lastQuiz.get(q.user_id)
    if (!previous || Date.parse(q.last_at) > Date.parse(previous)) lastQuiz.set(q.user_id, q.last_at)
  }

  const coreModules = getTrack('core')

  return result.profiles
    .filter((p): p is Profile & { role: RoleId } => p.role !== 'admin')
    .map((profile) => {
      const reportFor = (mod: TrackModule): ModuleReport => {
        const key = `${profile.id}/${mod.id}`
        const quiz = quizzes.get(key)
        const passed = completed.has(key) || (quiz?.passed ?? false)
        const tries = quiz?.tries ?? 0
        return {
          module: mod,
          passed,
          tries,
          lockedOut: !passed && tries >= MAX_ATTEMPTS,
          unlocked: unlocked.has(key),
        }
      }
      const core = coreModules.map(reportFor)
      const role = getTrack(profile.role).map(reportFor)

      const coreDone = core.every((m) => m.passed)
      const started = core.some((m) => m.passed || m.tries > 0)
      const stage: StaffStage = !started
        ? 'notStarted'
        : !coreDone
          ? 'core'
          : role.length === 0
            ? 'waiting'
            : role.every((m) => m.passed)
              ? 'finished'
              : 'role'

      return {
        profile,
        core,
        role,
        stage,
        needsHelp: [...core, ...role].some((m) => m.lockedOut),
        lastQuizAt: lastQuiz.get(profile.id) ?? null,
      }
    })
    .sort(
      (a, b) =>
        Number(b.needsHelp) - Number(a.needsHelp) || a.profile.full_name.localeCompare(b.profile.full_name),
    )
}

/** Gives the person a fresh set of tries. Their earlier attempts stay on record but stop counting. */
export async function unlockQuiz(userId: string, moduleId: string): Promise<void> {
  const { error } = await supabase.rpc('admin_reset_quiz', { p_user: userId, p_module: moduleId })
  if (error) throw error
}

export function stageLabel(report: StaffReport): string {
  switch (report.stage) {
    case 'notStarted':
      return 'No quiz taken yet'
    case 'core':
      return 'On Core Standards'
    case 'role':
      return `On ${ROLE_LABELS[report.profile.role].toLowerCase()} training`
    case 'waiting':
      return 'Core done, role training coming soon'
    case 'finished':
      return 'Finished all training'
  }
}

const relative = new Intl.RelativeTimeFormat('en-GB', { numeric: 'auto' })

/** "3 days ago", "yesterday", or a date for anything older than a month. */
export function timeAgo(iso: string, now: number): string {
  const minutes = Math.round((Date.parse(iso) - now) / 60_000)
  if (Math.abs(minutes) < 60) return relative.format(minutes, 'minute')
  const hours = Math.round(minutes / 60)
  if (Math.abs(hours) < 24) return relative.format(hours, 'hour')
  const days = Math.round(hours / 24)
  if (Math.abs(days) < 30) return relative.format(days, 'day')
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}