import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import clsx from 'clsx'
import AuthLayout from '../../components/auth/AuthLayout'
import { FormError, PasswordField, TextField } from '../../components/auth/Field'
import { supabase } from '../../lib/supabase'
import { friendlyAuthError } from '../../lib/authErrors'
import { primaryButton, textLink } from '../../lib/ui'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function logIn(e: FormEvent) {
    e.preventDefault()
    setError(null)
    if (!email.trim() || !password) {
      setError('Enter your email and password.')
      return
    }
    setBusy(true)
    const { error: signInError } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    setBusy(false)
    if (signInError) setError(friendlyAuthError(signInError))
    // On success the app opens Home by itself (see PublicOnly).
  }

  return (
    <AuthLayout
      title="Log in"
      subtitle="Welcome back."
      footer={
        <p>
          New here?{' '}
          <Link to="/signup" className="font-bold text-gold-light underline underline-offset-4">
            Create your account
          </Link>
        </p>
      }
      offlineMessage="Logging in needs an internet connection. Please connect and try again."
    >
      <FormError message={error} />
      <form onSubmit={logIn} noValidate>
        <div className="space-y-5">
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            inputMode="email"
            required
          />
          <PasswordField
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </div>
        <button type="submit" disabled={busy} className={clsx(primaryButton, 'mt-7 w-full')}>
          {busy ? 'Logging in…' : 'Log in'}
        </button>
      </form>
      <p className="mt-5 text-center">
        <Link to="/forgot-password" className={textLink}>
          Forgot your password?
        </Link>
      </p>
    </AuthLayout>
  )
}