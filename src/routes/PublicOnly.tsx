import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../state/authContext'
import FullScreenMessage from '../components/auth/FullScreenMessage'

/** Welcome, log-in and sign-up: only for people who are not logged in. */
export default function PublicOnly() {
  const { status } = useAuth()

  if (status === 'loading') return <FullScreenMessage busy title="Opening the academy" />
  // Logged in (e.g. just signed up): go to Home, which plays the welcome.
  if (status !== 'signedOut') return <Navigate to="/" replace />

  return <Outlet />
}