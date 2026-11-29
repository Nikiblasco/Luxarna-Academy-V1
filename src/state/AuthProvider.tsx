import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import { clearWelcomed } from '../lib/session'
import { stopSpeaking } from '../lib/voice'
import { AuthContext, type AuthStatus } from './authContext'
import { fetchProfile, type ProfileResult } from './profile'

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [sessionReady, setSessionReady] = useState(false)
  const [loaded, setLoaded] = useState<(ProfileResult & { userId: string }) | null>(null)
  const [attempt, setAttempt] = useState(0)

  // Session: restored from the phone on start, then kept up to date (log in, log out, token refresh).
  useEffect(() => {
    let cancelled = false
    supabase.auth.getSession().then(({ data }) => {
      if (cancelled) return
      setSession(data.session)
      setSessionReady(true)
    })
    // Keep this callback synchronous with no other Supabase calls inside, as Supabase recommends.
    const { data } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next)
      setSessionReady(true)
    })
    return () => {
      cancelled = true
      data.subscription.unsubscribe()
    }
  }, [])

  // Profile: loaded whenever a different person logs in (or on "Try again").
  const userId = session?.user.id
  useEffect(() => {
    if (!userId) return
    let cancelled = false
    fetchProfile(userId).then((result) => {
      if (!cancelled) setLoaded({ ...result, userId })
    })
    return () => {
      cancelled = true
    }
  }, [userId, attempt])

  const current = loaded && loaded.userId === userId ? loaded : null
  const status: AuthStatus = !sessionReady
    ? 'loading'
    : !session
      ? 'signedOut'
      : !current
        ? 'loading'
        : current.profile
          ? 'signedIn'
          : 'profileError'

  const retryProfile = useCallback(() => {
    setLoaded(null)
    setAttempt((n) => n + 1)
  }, [])

  const signOut = useCallback(async () => {
    stopSpeaking()
    clearWelcomed() // the welcome plays again at the next log-in
    // 'local': logs out this phone only, and works without signal.
    await supabase.auth.signOut({ scope: 'local' })
  }, [])

  const value = useMemo(
    () => ({
      status,
      session,
      profile: current?.profile ?? null,
      profileError: current?.error ?? null,
      retryProfile,
      signOut,
    }),
    [status, session, current, retryProfile, signOut],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}