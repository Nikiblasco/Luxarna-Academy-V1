import { createContext, useContext } from 'react'
import type { Session } from '@supabase/supabase-js'
import type { Profile } from '../types/auth'

export type AuthStatus = 'loading' | 'signedOut' | 'signedIn' | 'profileError'

export type AuthState = {
  status: AuthStatus
  session: Session | null
  profile: Profile | null
  profileError: string | null
  retryProfile: () => void
  signOut: () => Promise<void>
}

export const AuthContext = createContext<AuthState | null>(null)

export function useAuth(): AuthState {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth must be used inside <AuthProvider>')
  return value
}