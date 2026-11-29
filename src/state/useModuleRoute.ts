import { useParams } from 'react-router'
import { getModule, type TrackModule } from '../content'
import { canAccessTrack, moduleStatus } from '../lib/progress'
import type { ModuleStatus } from '../types/academy'
import { useLearner, type LearnerState } from './learnerContext'

type ModuleRoute = LearnerState & {
  /** null when the address is wrong or the module belongs to someone else's role. */
  mod: TrackModule | null
  status: ModuleStatus | null
}

/** Reads :trackId and :moduleId from the address and checks the learner is allowed to open it. */
export function useModuleRoute(): ModuleRoute {
  const { trackId = '', moduleId = '' } = useParams()
  const state = useLearner()
  const mod = getModule(trackId, moduleId)

  if (!mod || !canAccessTrack(mod.trackId, state.learner)) {
    return { ...state, mod: null, status: null }
  }
  return { ...state, mod, status: moduleStatus(mod.trackId, mod.id, state.learner) }
}