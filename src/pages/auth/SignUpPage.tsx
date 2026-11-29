import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { BadgeCheck } from 'lucide-react'
import { z } from 'zod'
import clsx from 'clsx'
import AuthLayout from '../../components/auth/AuthLayout'
import { FormError, PasswordField, TextField } from '../../components/auth/Field'
import { supabase } from '../../lib/supabase'
import { friendlyAuthError } from '../../lib/authErrors'
import { LUXARNA_ID_PATTERN, normaliseLuxarnaId } from '../../lib/luxarnaId'
import { primaryButton, textLink } from '../../lib/ui'
import { staffRoleLabel } from '../../data/mockAcademy'
import { STAFF_ROLES, type StaffRole } from '../../types/auth'

type FieldErrors = Partial<Record<'fullName' | 'email' | 'password' | 'confirm', string>>

export default function SignUpPage() {
  const [step, setStep] = useState<'id' | 'details'>('id')
  const [luxarnaId, setLuxarnaId] = useState('')
  const [role, setRole] = useState<StaffRole | null>(null)

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')

  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})

  async function checkId(e: FormEvent) {
    e.preventDefault()
    setError(null)
    const code = normaliseLuxarnaId(luxarnaId)
    setLuxarnaId(code)

    if (!LUXARNA_ID_PATTERN.test(code)) {
      setError('Luxarna IDs look like LX-7QM4-92. Check the ID your manager gave you.')
      return
    }

    setBusy(true)
    const { data, error: rpcError } = await supabase.rpc('check_staff_id', { p_code: code })
    setBusy(false)

    if (rpcError) {
      setError(friendlyAuthError(rpcError))
      return
    }
    const parsed = z.enum(STAFF_ROLES).safeParse(data)
    if (!parsed.success) {
      setError("We couldn't find that ID, or it has already been used. Check it with your manager.")
      return
    }
    setRole(parsed.data)
    setStep('details')
  }

  async function createAccount(e: FormEvent) {
    e.preventDefault()
    setError(null)

    const errors: FieldErrors = {}
    if (fullName.trim().length < 2) errors.fullName = 'Enter your full name.'
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) errors.email = 'Enter a valid email address.'
    if (password.length < 8) errors.password = 'Use at least 8 characters.'
    if (confirm !== password) errors.confirm = 'The passwords do not match.'
    setFieldErrors(errors)
    if (Object.keys(errors).length > 0) return

    setBusy(true)
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      // Read by the database at sign-up: it claims the ID and creates the profile.
      options: { data: { full_name: fullName.trim(), luxarna_id: luxarnaId } },
    })
    setBusy(false)

    if (signUpError) {
      setError(friendlyAuthError(signUpError))
      return
    }
    if (!data.session) {
      setError('Your account was created. Check your email to confirm it, then log in.')
    }
    // With a session, the app opens Home by itself (see PublicOnly).
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle={step === 'id' ? 'Start with the Luxarna ID your manager gave you.' : 'Almost there. Tell us who you are.'}
      footer={
        <p>
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-gold-light underline underline-offset-4">
            Log in
          </Link>
        </p>
      }
      offlineMessage="Creating an account needs an internet connection. Please connect and try again."
    >
      <FormError message={error} />

      {step === 'id' ? (
        <form onSubmit={checkId} noValidate>
          <TextField
            label="Luxarna ID"
            value={luxarnaId}
            onChange={(e) => setLuxarnaId(e.target.value)}
            placeholder="LX-7QM4-92"
            hint="Letters and numbers. Dashes are optional."
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            required
          />
          <button type="submit" disabled={busy} className={clsx(primaryButton, 'mt-6 w-full')}>
            {busy ? 'Checking…' : 'Check my ID'}
          </button>
        </form>
      ) : (
        <form onSubmit={createAccount} noValidate>
          <div className="mb-6 flex items-center gap-3 rounded-2xl border border-success/30 bg-success/10 p-4">
            <BadgeCheck aria-hidden className="size-7 shrink-0 text-success" />
            <div className="min-w-0 flex-1">
              <p className="font-bold">Role: {role ? staffRoleLabel(role) : ''}</p>
              <p className="text-sm text-ink/70">Luxarna ID {luxarnaId}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setStep('id')
                setRole(null)
                setError(null)
              }}
              className={clsx(textLink, 'shrink-0 text-sm')}
            >
              Change
            </button>
          </div>

          <div className="space-y-5">
            <TextField
              label="Full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              autoComplete="name"
              error={fieldErrors.fullName}
              required
            />
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              inputMode="email"
              error={fieldErrors.email}
              required
            />
            <PasswordField
              label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              hint="At least 8 characters."
              error={fieldErrors.password}
              required
            />
            <PasswordField
              label="Confirm password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              autoComplete="new-password"
              error={fieldErrors.confirm}
              required
            />
          </div>

          <button type="submit" disabled={busy} className={clsx(primaryButton, 'mt-7 w-full')}>
            {busy ? 'Creating your account…' : 'Create my account'}
          </button>
        </form>
      )}
    </AuthLayout>
  )
}