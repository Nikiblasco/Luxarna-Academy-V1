import { z } from 'zod'
import { TrackSchema, type Module } from './schema'
import type { ModuleSummary, TrackId } from '../types/academy'

import whoWeAre from './core/who-we-are'
import guestPromise from './core/guest-promise'
import employeeStandards from './core/employee-standards'
import escalation from './core/escalation'
import healthSafety from './core/health-safety'

import receptionWelcome from './receptionist/front-desk-welcome'
import receptionCheckout from './receptionist/check-out-handover'
import receptionRequests from './receptionist/calls-requests-complaints'

import hkRoomCleaning from './housekeeping/room-cleaning'
import hkBathroomsLinen from './housekeeping/bathrooms-linen'
import hkGuestProperty from './housekeeping/guest-property-reporting'
import hkLaundry from './housekeeping/laundry'

import barRunning from './bartender/running-the-bar'
import barResponsible from './bartender/responsible-service'
import barPaymentsStock from './bartender/payments-stock'

import kitchenHygiene from './cook/kitchen-hygiene'
import kitchenFoodSafety from './cook/food-safety'
import kitchenSafety from './cook/kitchen-safety'

import securityGatePatrols from './security/gate-patrols'
import securityIncidents from './security/incidents'
import securityEmergencies from './security/emergencies'

import spaHygiene from './beautician/spa-hygiene'
import spaConsultation from './beautician/consultation-safety'
import spaClientCare from './beautician/client-care'

import supervisorShift from './supervisor/running-a-shift'
import supervisorTeam from './supervisor/leading-your-team'
import supervisorComplaints from './supervisor/complaints-incidents'

/** A module plus the track it belongs to. */
export type TrackModule = Module & { trackId: TrackId }

/** Content for every track, in order. An empty track shows "Coming soon". */
const RAW_TRACKS: Record<TrackId, unknown[]> = {
  core: [whoWeAre, guestPromise, employeeStandards, escalation, healthSafety],
  receptionist: [receptionWelcome, receptionCheckout, receptionRequests],
  housekeeping: [hkRoomCleaning, hkBathroomsLinen, hkGuestProperty, hkLaundry],
  bartender: [barRunning, barResponsible, barPaymentsStock],
  cook: [kitchenHygiene, kitchenFoodSafety, kitchenSafety],
  security: [securityGatePatrols, securityIncidents, securityEmergencies],
  beautician: [spaHygiene, spaConsultation, spaClientCare],
  supervisor: [supervisorShift, supervisorTeam, supervisorComplaints],
}

function loadTrack(trackId: TrackId, modules: unknown[]): TrackModule[] {
  const result = TrackSchema.safeParse(modules)
  if (!result.success) {
    throw new Error(`Content error in the "${trackId}" track:\n${z.prettifyError(result.error)}`)
  }
  return result.data.map((mod) => ({ ...mod, trackId }))
}

const TRACKS = Object.fromEntries(
  Object.entries(RAW_TRACKS).map(([trackId, modules]) => [trackId, loadTrack(trackId as TrackId, modules)]),
) as Record<TrackId, TrackModule[]>

// Progress is stored by module id, so ids must be unique across ALL tracks.
const seenIds = new Map<string, TrackId>()
for (const modules of Object.values(TRACKS)) {
  for (const mod of modules) {
    const other = seenIds.get(mod.id)
    if (other) {
      throw new Error(`Module id "${mod.id}" is used in both "${other}" and "${mod.trackId}". Ids must be unique across tracks.`)
    }
    seenIds.set(mod.id, mod.trackId)
  }
}

export function isTrackId(value: string): value is TrackId {
  return Object.hasOwn(TRACKS, value)
}

export function getTrack(trackId: TrackId): TrackModule[] {
  return TRACKS[trackId]
}

export function getModule(trackId: string, moduleId: string): TrackModule | undefined {
  return isTrackId(trackId) ? TRACKS[trackId].find((mod) => mod.id === moduleId) : undefined
}

export function trackSummaries(trackId: TrackId): ModuleSummary[] {
  return TRACKS[trackId].map((mod) => ({
    trackId: mod.trackId,
    id: mod.id,
    number: mod.number,
    title: mod.title,
    summary: mod.summary,
    lessonCount: mod.lessons.length,
    minutes: mod.lessons.reduce((total, lesson) => total + lesson.minutes, 0),
  }))
}