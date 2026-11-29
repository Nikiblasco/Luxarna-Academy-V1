import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

if (!url || !publishableKey) {
  throw new Error(
    'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to .env.local, then restart npm run dev.',
  )
}

/** The one Supabase client for the whole app. The publishable key is safe here: the database rules protect the data. */
export const supabase = createClient(url, publishableKey, {
  auth: {
    persistSession: true, // stay logged in on this phone
    autoRefreshToken: true,
    detectSessionInUrl: true, // needed for the reset-password link
  },
})