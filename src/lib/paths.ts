import type { TrackId } from '../types/academy'

/** Every training address is built here, so a URL change only ever happens in one file. */

export function trackPath(trackId: TrackId): string {
  return trackId === 'core' ? '/' : `/learn/${trackId}`
}

export function modulePath(trackId: TrackId, moduleId: string): string {
  return `/learn/${trackId}/${moduleId}`
}

export function lessonPath(trackId: TrackId, moduleId: string, lessonId: string): string {
  return `${modulePath(trackId, moduleId)}/${lessonId}`
}

export function quizPath(trackId: TrackId, moduleId: string): string {
  return `${modulePath(trackId, moduleId)}/quiz`
}