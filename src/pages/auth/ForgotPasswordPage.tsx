import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import clsx from 'clsx'
import AuthLayout from '../../components/auth/AuthLayout'
import { FormError, TextField } from '../../components/auth/Field'
import { supabase } from '../../lib/supabase'
import { friendlyAuthError } from '../../lib/authErrors'
import { primaryButton } from '../../lib/ui'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  async function sendLink(e: FormEvent) {
    e.preventDefault()
    setError(null)
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Enter the email address you signed up with.')
      return
    }
    setBusy(true)
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}${import.meta.env.BASE_URL}reset-password`,
    })
    setBusy(false)
    if (resetError) setError(friendlyAuthError(resetError))
    else setSent(true)
  }

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="We will email you a link to choose a new one."
      footer={
        <p>
          <Link to="/login" className="font-bold text-gold-light underline underline-offset-4">
            Back to log in
          </Link>
        </p>
      }
      offlineMessage="Resetting your password needs an internet connection. Please connect and try again."
    >
      {sent ? (
        <p role="status" className="font-bold text-success">
          If an account exists for {email.trim()}, a reset link is on its way. Check your email, including spam.
        </p>
      ) : (
        <>
          <FormError message={error} />
          <form onSubmit={sendLink} noValidate>
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              inputMode="email"
              required
            />
            <button type="submit" disabled={busy} className={clsx(primaryButton, 'mt-7 w-full')}>
              {busy ? 'Sending…' : 'Send reset link'}
            </button>
          </form>
        </>
      )}
    </AuthLayout>
  )
}