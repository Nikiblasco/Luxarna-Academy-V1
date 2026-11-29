import { Link } from 'react-router'
import clsx from 'clsx'
import AuthLayout from '../../components/auth/AuthLayout'
import { primaryButton } from '../../lib/ui'

export default function WelcomePage() {
  return (
    <AuthLayout hero subtitle="Training for every member of the Luxarna team.">
      <div className="animate-sheet space-y-3" style={{ animationDelay: '380ms' }}>
        <Link
          to="/signup"
          className={clsx(primaryButton, 'w-full shadow-lg shadow-black/30 focus-visible:outline-gold-light')}
        >
          Create your account
        </Link>
        <Link
          to="/login"
          className="inline-flex min-h-12 w-full items-center justify-center rounded-full border-2 border-gold-light/45 px-6 font-bold text-gold-light transition hover:bg-white/5 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
        >
          I already have an account
        </Link>
      </div>
      <p className="animate-rise mt-5 text-center text-sm text-porcelain/65" style={{ animationDelay: '460ms' }}>
        You need the Luxarna ID your manager gave you to create an account.
      </p>
    </AuthLayout>
  )
}