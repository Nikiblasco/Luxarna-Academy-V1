import { useState } from 'react'
import { Cloud, CloudCheck, CloudOff, RefreshCw, type LucideIcon } from 'lucide-react'
import clsx from 'clsx'
import { staffRoleLabel } from '../data/mockAcademy'
import { useAuth } from '../state/authContext'
import { useLearner, type SyncStatus } from '../state/learnerContext'
import { useVoiceGuide } from '../state/useVoiceGuide'
import { focusRing, secondaryButton } from '../lib/ui'
import { InstallAppCard } from '../components/InstallApp'

const outlineButton = clsx(
  'inline-flex min-h-11 items-center rounded-full border-2 border-oxblood/20 px-5 font-bold text-oxblood transition active:scale-[0.97]',
  focusRing,
)

const SYNC_MESSAGES: Record<SyncStatus, { icon: LucideIcon; text: string; tone: string }> = {
  checking: { icon: Cloud, text: 'Checking your account…', tone: 'text-ink/70' },
  syncing: { icon: RefreshCw, text: 'Saving your progress…', tone: 'text-ink/70' },
  synced: { icon: CloudCheck, text: 'All progress saved to your account.', tone: 'text-success' },
  offline: {
    icon: CloudOff,
    text: "You're offline. Progress is saved on this phone and will upload when you're back online.",
    tone: 'text-ink/80',
  },
  error: { icon: CloudOff, text: "Couldn't reach the server. We'll keep trying.", tone: 'text-alert' },
}

export default function ProfilePage() {
  const { profile, signOut } = useAuth()
  const { syncStatus, syncNow, reloadFromServer } = useLearner()
  const voice = useVoiceGuide()
  const [replayNote, setReplayNote] = useState(false)

  if (!profile) return null

  const details: Array<[string, string]> = [
    ['Name', profile.full_name],
    ['Role', staffRoleLabel(profile.role)],
    ['Email', profile.email],
    ['Luxarna ID', profile.luxarna_id],
  ]
  const sync = SYNC_MESSAGES[syncStatus]
  const SyncIcon = sync.icon

  return (
    <section className="mx-auto max-w-3xl px-6 py-10 md:px-10">
      <h1 className="font-display text-3xl text-oxblood">Profile</h1>

      <dl className="mt-6 grid gap-4 rounded-2xl border border-mist bg-white p-5 sm:grid-cols-2">
        {details.map(([label, value]) => (
          <div key={label} className="min-w-0">
            <dt className="text-sm text-ink/70">{label}</dt>
            <dd className="font-bold break-words">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-mist bg-white p-5" role="status">
        <SyncIcon
          aria-hidden
          className={clsx('mt-0.5 size-6 shrink-0', sync.tone, syncStatus === 'syncing' && 'animate-spin')}
        />
        <div className="min-w-0 flex-1">
          <p className={clsx('font-bold', sync.tone)}>{sync.text}</p>
          {syncStatus === 'error' && (
            <button type="button" onClick={() => void syncNow()} className={clsx(outlineButton, 'mt-3')}>
              Try now
            </button>
          )}
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-mist bg-white p-5">
        <h2 className="font-display text-xl text-oxblood">Voice guide</h2>

        {voice.supported ? (
          <>
            <div className="mt-3 flex items-center justify-between gap-4">
              <p className="text-ink/80">Spoken instructions in lessons and quizzes.</p>
              <button
                type="button"
                role="switch"
                aria-checked={voice.enabled}
                aria-label="Voice guide"
                onClick={() => voice.setEnabled(!voice.enabled)}
                className={clsx(
                  'relative h-8 w-14 shrink-0 rounded-full transition',
                  voice.enabled ? 'lacquer' : 'bg-mist',
                  focusRing,
                )}
              >
                <span
                  aria-hidden
                  className={clsx(
                    'absolute top-1 left-1 size-6 rounded-full shadow transition-transform',
                    voice.enabled ? 'gold-foil translate-x-6' : 'bg-white',
                  )}
                />
              </button>
            </div>

            {voice.enabled && (
              <div className="mt-4 flex items-center justify-between gap-4 border-t border-mist pt-4">
                <p className="text-ink/80">Read lessons, questions and answers aloud.</p>
                <button
                  type="button"
                  role="switch"
                  aria-checked={voice.readQuestions}
                  aria-label="Read lessons, questions and answers aloud"
                  onClick={() => voice.setReadQuestions(!voice.readQuestions)}
                  className={clsx(
                    'relative h-8 w-14 shrink-0 rounded-full transition',
                    voice.readQuestions ? 'lacquer' : 'bg-mist',
                    focusRing,
                  )}
                >
                  <span
                    aria-hidden
                    className={clsx(
                      'absolute top-1 left-1 size-6 rounded-full shadow transition-transform',
                      voice.readQuestions ? 'gold-foil translate-x-6' : 'bg-white',
                    )}
                  />
                </button>
              </div>
            )}

            {voice.enabled && (
              <div className="mt-4 flex flex-wrap gap-3">
                <button type="button" onClick={() => voice.say('lessonStart')} className={outlineButton}>
                  Test the voice
                </button>
                <button
                  type="button"
                  onClick={() => {
                    voice.resetHeard()
                    setReplayNote(true)
                  }}
                  className={outlineButton}
                >
                  Hear all instructions again
                </button>
              </div>
            )}
            {replayNote && (
              <p className="mt-3 text-sm text-success" role="status">
                Done. Each instruction will play again the next time you meet it.
              </p>
            )}
          </>
        ) : (
          <p className="mt-2 text-ink/80">
            This browser cannot speak instructions. Everything is still written on screen.
          </p>
        )}
      </div>

      <InstallAppCard />

      <button type="button" onClick={() => void signOut()} className={clsx(secondaryButton, 'mt-8')}>
        Log out
      </button>

      {/* Only appears while running `npm run dev`; never in the built app. */}
      {import.meta.env.DEV && (
        <div className="mt-10 rounded-2xl border border-dashed border-alert/50 p-5">
          <h2 className="font-bold">Testing tools</h2>
          <p className="mt-1 text-sm text-ink/70">
            Progress can't be deleted from the app. To reset a test account, delete its rows in Supabase first,
            then reload here.
          </p>
          <button
            type="button"
            onClick={() => void reloadFromServer()}
            className="mt-4 inline-flex min-h-11 items-center rounded-full border-2 border-alert/40 px-5 font-bold text-alert transition active:scale-[0.97]"
          >
            Reload progress from my account
          </button>
        </div>
      )}
    </section>
  )
}