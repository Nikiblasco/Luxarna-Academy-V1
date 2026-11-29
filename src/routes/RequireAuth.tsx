import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../state/authContext'
import LearnerProvider from '../state/LearnerProvider'
import FullScreenMessage from '../components/auth/FullScreenMessage'
import { primaryButton, secondaryButton } from '../lib/ui'

/** Everything inside needs a logged-in staff member with a profile. */
export default function RequireAuth() {
  const { status, profile, profileError, retryProfile, signOut } = useAuth()

  if (status === 'loading') return <FullScreenMessage busy title="Opening the academy" />
  if (status === 'signedOut') return <Navigate to="/welcome" replace />

  if (!profile) {
    return (
      <FullScreenMessage title="We couldn't load your account" text={profileError ?? undefined}>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={retryProfile} className={primaryButton}>
            Try again
          </button>
          <button
            type="button"
            onClick={() => void signOut()}
            className={`${secondaryButton} border-porcelain/40 text-porcelain`}
          >
            Log out
          </button>
        </div>
      </FullScreenMessage>
    )
  }

  // key: a different person on the same phone gets a fresh progress state.
  return (
    <LearnerProvider key={profile.id} profile={profile}>
      <Outlet />
    </LearnerProvider>
  )
}