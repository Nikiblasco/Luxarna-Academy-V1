import { useState } from 'react'
import { CheckCircle2, Download, Share, X } from 'lucide-react'
import clsx from 'clsx'
import { useInstallPrompt } from '../lib/installPrompt'
import { focusRing } from '../lib/ui'

const DISMISS_KEY = 'lx-install-dismissed-at'
const WAIT_DAYS = 7

function recentlyDismissed(): boolean {
  try {
    const at = Number(localStorage.getItem(DISMISS_KEY) ?? 0)
    return Date.now() - at < WAIT_DAYS * 86_400_000
  } catch {
    return false
  }
}

function IosSteps() {
  return (
    <>
      Tap <Share aria-label="Share" className="inline size-4 -translate-y-0.5" /> <strong>Share</strong>, then{' '}
      <strong>Add to Home Screen</strong>.
    </>
  )
}

/** Floating banner shown until installed or dismissed (comes back after 7 days). */
export function InstallBanner() {
  const { mode, install } = useInstallPrompt()
  const [hidden, setHidden] = useState(recentlyDismissed)

  if (hidden || (mode !== 'prompt' && mode !== 'ios')) return null

  function dismiss() {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()))
    } catch {
      /* storage blocked: just hide for this visit */
    }
    setHidden(true)
  }

  async function onInstall() {
    const accepted = await install()
    if (!accepted) dismiss()
  }

  return (
    <div
      role="dialog"
      aria-label="Install Luxarna Academy"
      className="lacquer animate-rise fixed inset-x-3 bottom-24 z-40 mx-auto max-w-md rounded-2xl p-4 text-white shadow-xl sm:bottom-6"
    >
      <div className="flex items-start gap-3">
        <img
          src={`${import.meta.env.BASE_URL}pwa-64x64.png`}
          alt=""
          className="size-11 shrink-0 rounded-xl bg-white"
        />
        <div className="min-w-0 flex-1">
          <p className="font-display text-lg text-gold-light">Install Luxarna Academy</p>
          <p className="mt-0.5 text-sm text-white/85">
            {mode === 'prompt' ? 'Open your training from the home screen, full screen, like an app.' : <IosSteps />}
          </p>
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Not now"
          className={clsx('rounded-lg p-1 text-white/70 hover:bg-white/10 hover:text-white', focusRing)}
        >
          <X aria-hidden className="size-5" />
        </button>
      </div>

      {mode === 'prompt' && (
        <div className="mt-3 flex justify-end gap-2">
          <button
            type="button"
            onClick={dismiss}
            className={clsx('min-h-11 rounded-full px-4 text-sm font-bold text-white/85 hover:bg-white/10', focusRing)}
          >
            Not now
          </button>
          <button
            type="button"
            onClick={onInstall}
            className={clsx(
              'gold-foil inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-bold text-oxblood-deep transition active:scale-[0.97]',
              focusRing,
            )}
          >
            <Download aria-hidden className="size-4" />
            Install
          </button>
        </div>
      )}
    </div>
  )
}

/** Always-available card for the Profile page. */
export function InstallAppCard() {
  const { mode, install } = useInstallPrompt()

  return (
    <div className="mt-6 rounded-2xl border border-mist bg-white p-5">
      <h2 className="font-display text-xl text-oxblood">Install the app</h2>

      {mode === 'installed' && (
        <p className="mt-2 flex items-center gap-2 font-bold text-success">
          <CheckCircle2 aria-hidden className="size-5" /> You're using the installed app.
        </p>
      )}

      {mode === 'prompt' && (
        <>
          <p className="mt-2 text-ink/80">Add Luxarna Academy to your home screen and open it like any other app.</p>
          <button
            type="button"
            onClick={() => void install()}
            className={clsx(
              'lacquer mt-4 inline-flex min-h-11 items-center gap-2 rounded-full px-5 font-bold text-gold-light transition active:scale-[0.97]',
              focusRing,
            )}
          >
            <Download aria-hidden className="size-5" />
            Install app
          </button>
        </>
      )}

      {mode === 'ios' && (
        <p className="mt-2 text-ink/80">
          <IosSteps />
        </p>
      )}

      {mode === 'unavailable' && (
        <p className="mt-2 text-ink/80">
          It may already be installed on this device. If not, open this page in Chrome on Android or Safari on iPhone.
        </p>
      )}
    </div>
  )
}