import { supabase } from '../lib/supabase'
import { ProfileSchema, type Profile } from '../types/auth'

export type ProfileResult = { profile: Profile; error: null } | { profile: null; error: string }

const cacheKey = (userId: string) => `luxarna.profile.${userId}`

function readCached(userId: string): Profile | null {
  try {
    const parsed = ProfileSchema.safeParse(JSON.parse(localStorage.getItem(cacheKey(userId)) ?? 'null'))
    return parsed.success ? parsed.data : null
  } catch {
    return null
  }
}

function writeCached(profile: Profile): void {
  try {
    localStorage.setItem(cacheKey(profile.id), JSON.stringify(profile))
  } catch {
    // Storage blocked: the profile just won't be available offline.
  }
}

/** Loads the staff profile. Offline, it falls back to the last copy seen on this phone. */
export async function fetchProfile(userId: string): Promise<ProfileResult> {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('id, full_name, email, role, luxarna_id')
      .eq('id', userId)
      .maybeSingle()
    if (error) throw error

    const parsed = ProfileSchema.safeParse(data)
    if (parsed.success) {
      writeCached(parsed.data)
      return { profile: parsed.data, error: null }
    }
    return { profile: null, error: 'Your staff profile could not be found. Ask your manager for help.' }
  } catch {
    const cached = readCached(userId)
    return cached
      ? { profile: cached, error: null }
      : { profile: null, error: 'Could not reach the server. Check your connection and try again.' }
  }
}