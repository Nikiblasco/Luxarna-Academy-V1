import { KeyRound } from 'lucide-react'
import clsx from 'clsx'

type Props = {
  firstName: string
  /** True once "Enter" is tapped: the screen lifts away like a curtain. */
  leaving: boolean
  onEnter: () => void
  onGone: () => void
}

/**
 * Welcome screen shown once each time the app is opened.
 * Phones only allow sound after a tap, so this tap is what lets the voice welcome play.
 * When login exists, the login tap does the same job and this screen is skipped.
 */
export default function WelcomeSplash({ firstName, leaving, onEnter, onGone }: Props) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
      onAnimationEnd={(e) => {
        if (leaving && e.target === e.currentTarget) onGone()
      }}
      className={clsx(
        'lacquer fixed inset-0 z-50 flex flex-col items-center justify-center px-8 text-center text-porcelain',
        leaving && 'animate-splash-out pointer-events-none',
      )}
    >
      <span className="gold-foil key-shine animate-pop grid size-20 place-items-center rounded-2xl text-oxblood-deep">
        <KeyRound aria-hidden className="size-10" />
      </span>
      <p className="animate-rise mt-8 text-gold-light">Luxarna Hotel &amp; Spa</p>
      <h1 id="welcome-title" className="font-display text-foil mt-1 text-5xl md:text-6xl">
        Academy
      </h1>
      <p className="mt-4 text-lg text-porcelain/85">Welcome, {firstName}.</p>

      <button
        type="button"
        onClick={onEnter}
        autoFocus
        className="gold-foil mt-10 inline-flex min-h-12 items-center rounded-full px-8 font-bold text-oxblood-deep transition active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light"
      >
        Enter the academy
      </button>
    </div>
  )
}
