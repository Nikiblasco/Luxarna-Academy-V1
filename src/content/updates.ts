import type { TrackId } from '../types/academy'

/**
 * The staff inbox. Add an entry here every time training is added or changed, and it
 * appears in the inbox of every staff member it applies to.
 *
 * - A new MODULE (leave out lessonId) shows to staff who had already finished the rest of that floor.
 * - A new or updated LESSON shows to staff who had already passed that module.
 *   Everyone else meets it on their normal way through, so their inbox stays clear.
 *
 * Ids must never be reused. Date is the day it went live (YYYY-MM-DD).
 */
export type ContentUpdate = {
  id: string
  date: string
  trackId: TrackId
  moduleId: string
  lessonId?: string
  change: 'new' | 'updated'
  title: string
  message: string
}

export const UPDATES: ContentUpdate[] = [
  {
    id: '2026-12-06-hk-laundry',
    date: '2026-12-06',
    trackId: 'housekeeping',
    moduleId: 'hk-laundry',
    change: 'new',
    title: 'New module: Laundry',
    message: 'Treating stains, sunning and washing pillows, and ironing bedsheets. Pass the quiz to complete it.',
  },
  {
    id: '2026-12-06-hk-before-you-start',
    date: '2026-12-06',
    trackId: 'housekeeping',
    moduleId: 'hk-room-cleaning',
    lessonId: 'before-you-start',
    change: 'updated',
    title: 'What to prepare, and amenities for every room',
    message: 'See exactly what to prepare before cleaning a used room, and which amenities each room number gets.',
  },
  {
    id: '2026-12-06-hk-cleaning-order',
    date: '2026-12-06',
    trackId: 'housekeeping',
    moduleId: 'hk-room-cleaning',
    lessonId: 'cleaning-order',
    change: 'updated',
    title: 'The cleaning order has changed',
    message: 'Keep the door wide open while you clean, dust down to the wall tiles, and do the final check from the doorway.',
  },
  {
    id: '2026-12-06-rec-first-impressions',
    date: '2026-12-06',
    trackId: 'receptionist',
    moduleId: 'reception-welcome',
    lessonId: 'first-impressions',
    change: 'updated',
    title: 'Your appearance and a tidy reception',
    message: 'New standards for how you look, and how reception looks, at every shift.',
  },
  {
    id: '2026-12-06-rec-check-in',
    date: '2026-12-06',
    trackId: 'receptionist',
    moduleId: 'reception-welcome',
    lessonId: 'check-in',
    change: 'updated',
    title: 'New check-in steps',
    message:
      'Confirm where the booking came from, check every ID, explain our house policies and offer an invoice. Check-in is 1:00 pm and check-out is 11:00 am.',
  },
  {
    id: '2026-12-06-rec-guest-situations',
    date: '2026-12-06',
    trackId: 'receptionist',
    moduleId: 'reception-requests',
    lessonId: 'guest-situations',
    change: 'new',
    title: 'Four new guest situations',
    message: 'Practise handling a hot room, no hot water, unanswered calls and a request for a long-stay discount.',
  },
]