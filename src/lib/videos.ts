import { supabase } from './supabase'

/**
 * Module videos live in the public Supabase Storage bucket "videos", named after the module:
 *   <module-id>.mp4   the video (required)
 *   <module-id>.vtt   captions (optional)
 * Upload them from Staff → Videos, or straight into the bucket in the Supabase dashboard.
 * Nothing in the app needs changing when a video is added or replaced.
 */

export const VIDEO_BUCKET = 'videos'
/** Supabase's free plan accepts uploads up to 50 MB. */
export const MAX_UPLOAD_MB = 50

export const videoFileName = (moduleId: string) => `${moduleId}.mp4`
export const captionsFileName = (moduleId: string) => `${moduleId}.vtt`

export function publicUrl(file: string): string {
  return supabase.storage.from(VIDEO_BUCKET).getPublicUrl(file).data.publicUrl
}

/**
 * Checks whether a file is in the bucket. Returns a version string (changes when the file is
 * replaced, so phones don't keep playing an old copy), or null if there is no file.
 */
export async function fileVersion(file: string): Promise<string | null> {
  try {
    const res = await fetch(publicUrl(file), { method: 'HEAD', cache: 'no-store' })
    if (!res.ok) return null
    return res.headers.get('etag') ?? res.headers.get('last-modified') ?? 'present'
  } catch {
    return null
  }
}

/** The address to play, with the version attached. */
export function versionedUrl(file: string, version: string): string {
  return `${publicUrl(file)}?v=${encodeURIComponent(version)}`
}

/** Admins only (the database refuses everyone else). Replaces any existing file. */
export async function uploadFile(name: string, file: File): Promise<void> {
  const contentType = name.endsWith('.vtt') ? 'text/vtt' : file.type || 'video/mp4'
  const { error } = await supabase.storage
    .from(VIDEO_BUCKET)
    .upload(name, file, { upsert: true, contentType, cacheControl: '3600' })
  if (error) throw error
}

export async function deleteFile(name: string): Promise<void> {
  const { error } = await supabase.storage.from(VIDEO_BUCKET).remove([name])
  if (error) throw error
}
