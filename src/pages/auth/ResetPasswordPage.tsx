import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import clsx from 'clsx'
import AuthLayout from '../../components/auth/AuthLayout'
import FullScreenMessage from '../../components/auth/FullScreenMessage'
import { FormError, PasswordField } from '../../components/auth/Field'
import { supabase } from '../../lib/supabase'
import { friendlyAuthError } from '../../lib/authErrors'
import { primaryButton } from '../../lib/ui'
import { useAuth } from '../../state/authContext'

/** Opened from the reset email. Supabase reads the link and logs the person in for this one step. */
export default function ResetPasswordPage() {
  const { status } = useAuth()
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (status === 'loading') return <FullScreenMessage busy title="Checking your link" />

  if (status === 'signedOut') {
    return (
      <AuthLayout title="Link expired" subtitle="This reset link is no longer valid.">
        <p>Reset links work once and expire after a while.</p>
        <Link to="/forgot-password" className={clsx(primaryButton, 'mt-6 w-full')}>
          Send a new link
        </Link>
      </AuthLayout>
    )
  }

  async function savePassword(e: FormEvent) {
    e.preventDefault()
    setError(null)
    if (password.length < 8) return setError('Use at least 8 characters.')
    if (password !== confirm) return setError('The passwords do not match.')

    setBusy(true)
    const { error: updateError } = await supabase.auth.updateUser({ password })
    setBusy(false)
    if (updateError) setError(friendlyAuthError(updateError))
    else navigate('/', { replace: true })
  }

  return (
    <AuthLayout title="Choose a new password">
      <FormError message={error} />
      <form onSubmit={savePassword} noValidate>
        <div className="space-y-5">
          <PasswordField
            label="New password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            hint="At least 8 characters."
            required
          />
          <PasswordField
            label="Confirm new password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            autoComplete="new-password"
            required
          />
        </div>
        <button type="submit" disabled={busy} className={clsx(primaryButton, 'mt-7 w-full')}>
          {busy ? 'Saving…' : 'Save new password'}
        </button>
      </form>
    </AuthLayout>
  )
}