import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type { LearnerProgress } from '../types/academy'

/** Progress saved on the device (IndexedDB), one entry per account. Stage 3 adds syncing to Supabase. */

interface AcademyDB extends DBSchema {
  progress: { key: string; value: Partial<LearnerProgress> }
}

const DB_NAME = 'luxarna-academy'
const progressKey = (userId: string) => `progress:${userId}`

let dbPromise: Promise<IDBPDatabase<AcademyDB>> | null = null

function getDb(): Promise<IDBPDatabase<AcademyDB>> {
  if (typeof indexedDB === 'undefined') return Promise.reject(new Error('IndexedDB is not available'))
  dbPromise ??= openDB<AcademyDB>(DB_NAME, 1, {
    upgrade(db) {
      db.createObjectStore('progress')
    },
  })
  return dbPromise
}

export async function loadProgress(userId: string): Promise<Partial<LearnerProgress> | undefined> {
  try {
    return await (await getDb()).get('progress', progressKey(userId))
  } catch (error) {
    console.warn('Could not load saved progress', error)
    return undefined
  }
}

export async function saveProgress(userId: string, progress: LearnerProgress): Promise<void> {
  try {
    await (await getDb()).put('progress', progress, progressKey(userId))
  } catch (error) {
    // e.g. storage blocked in a private window: the app keeps working in memory.
    console.warn('Could not save progress', error)
  }
}