import { getTrack, trackSummaries } from '../content'
import { ROLE_LABELS } from '../data/mockAcademy'
import type { Learner, ModuleStatus, ModuleSummary, ModuleWithStatus, TrackId } from '../types/academy'

/** Modules open in order: passed ones are "done", the first unpassed one is "current", the rest are "locked". */
export function withStatuses(modules: ModuleSummary[], completedIds: string[]): ModuleWithStatus[] {
  const completed = new Set(completedIds)
  let currentAssigned = false

  return modules.map((module): ModuleWithStatus => {
    if (completed.has(module.id)) return { ...module, status: 'done' }
    if (!currentAssigned) {
      currentAssigned = true
      return { ...module, status: 'current' }
    }
    return { ...module, status: 'locked' }
  })
}

export function isCoreComplete(learner: Learner): boolean {
  return getTrack('core').every((mod) => learner.completedModuleIds.includes(mod.id))
}

/** Statuses for a whole track. A role track stays fully locked until Core Standards are all passed. */
export function trackStatuses(trackId: TrackId, learner: Learner): ModuleWithStatus[] {
  const modules = trackSummaries(trackId)
  // Admins preview everything: every module they haven't passed themselves is open.
  if (learner.isAdmin) {
    const completed = new Set(learner.completedModuleIds)
    return modules.map((m): ModuleWithStatus => ({ ...m, status: completed.has(m.id) ? 'done' : 'current' }))
  }
  if (trackId !== 'core' && !isCoreComplete(learner)) {
    return modules.map((m): ModuleWithStatus => ({ ...m, status: 'locked' }))
  }
  return withStatuses(modules, learner.completedModuleIds)
}

export function moduleStatus(trackId: TrackId, moduleId: string, learner: Learner): ModuleStatus {
  return trackStatuses(trackId, learner).find((m) => m.id === moduleId)?.status ?? 'locked'
}

/** Core Standards are for everyone; a role track for that role; admins can open every track. */
export function canAccessTrack(trackId: TrackId, learner: Learner): boolean {
  return trackId === 'core' || learner.isAdmin || trackId === learner.role
}

export function trackLabel(trackId: TrackId): string {
  return trackId === 'core' ? 'Core Standards' : ROLE_LABELS[trackId]
}

export function greeting(date = new Date()): string {
  const hour = date.getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}