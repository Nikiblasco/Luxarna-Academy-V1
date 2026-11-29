import type { ReactNode } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { ArrowLeft, KeyRound, Lock, PencilLine, type LucideIcon } from 'lucide-react'
import clsx from 'clsx'
import { isTrackId } from '../content'
import { canAccessTrack, isCoreComplete, trackLabel, trackStatuses } from '../lib/progress'
import { useLearner } from '../state/learnerContext'
import NextUpCard from '../components/home/NextUpCard'
import Corridor from '../components/home/Corridor'
import NotFoundPage from './NotFoundPage'

export default function TrackPage() {
  const { trackId = '' } = useParams()
  const { learner } = useLearner()

  if (trackId === 'core') return <Navigate to="/" replace />
  if (!isTrackId(trackId) || !canAccessTrack(trackId, learner)) return <NotFoundPage />

  const label = trackLabel(trackId)
  const coreDone = learner.isAdmin || isCoreComplete(learner)
  const modules = trackStatuses(trackId, learner)
  const doneCount = modules.filter((m) => m.status === 'done').length
  const current = modules.find((m) => m.status === 'current')
  const allDone = modules.length > 0 && doneCount === modules.length

  return (
    <>
      <header className="lacquer text-porcelain">
        <div className="mx-auto max-w-3xl px-6 pt-6 pb-8 md:px-10 md:pt-10">
          <Link
            to="/"
            className="-ml-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-porcelain/80 transition hover:text-porcelain focus-visible:outline-2 focus-visible:outline-gold-light"
          >
            <ArrowLeft aria-hidden className="size-5" />
            Home
          </Link>
          <p className="mt-4 text-sm text-gold-light">{learner.isAdmin ? 'Preview' : 'Your floor'}</p>
          <h1 className="font-display text-foil mt-1 text-3xl md:text-4xl">{label} training</h1>

          {coreDone && modules.length > 0 && (
            <div className="mt-6 max-w-md">
              <div
                role="progressbar"
                aria-label={`${label} training progress`}
                aria-valuemin={0}
                aria-valuemax={modules.length}
                aria-valuenow={doneCount}
                className="h-2.5 rounded-full bg-oxblood-deep/60"
              >
                <div
                  className="gold-foil h-full rounded-full transition-[width] duration-700 ease-out"
                  style={{ width: `${(doneCount / modules.length) * 100}%` }}
                />
              </div>
              <p className="mt-2 text-sm text-gold-light">
                {doneCount} of {modules.length} modules passed
              </p>
            </div>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-3xl space-y-8 px-6 py-8 md:px-10">
        {!coreDone && (
          <Notice
            icon={Lock}
            title="Your floor is locked"
            text={`Pass all Core Standards modules to open your ${label.toLowerCase()} training.`}
          >
            <Link
              to="/"
              className="lacquer mt-4 inline-flex min-h-12 items-center rounded-full px-6 font-bold text-gold-light transition active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxblood"
            >
              Go to Home
            </Link>
          </Notice>
        )}

        {coreDone && modules.length === 0 && (
          <Notice
            icon={PencilLine}
            title="Coming soon"
            text={
              learner.isAdmin
                ? `${label} training hasn't been written yet.`
                : `Your ${label.toLowerCase()} training is being written. You can review Core Standards from Home in the meantime.`
            }
          />
        )}

        {allDone && (
          <Notice
            icon={KeyRound}
            gold
            title={`You finished your ${label.toLowerCase()} training`}
            text="You can review any module at any time."
          />
        )}

        {current && <NextUpCard module={current} />}

        {modules.length > 0 && (
          <Corridor
            modules={modules}
            title={learner.isAdmin ? `${label} floor` : 'Your floor'}
            subtitle={`${label} training, one module at a time.`}
            preview={learner.isAdmin}
          />
        )}
      </div>
    </>
  )
}

type NoticeProps = {
  icon: LucideIcon
  title: string
  text: string
  gold?: boolean
  children?: ReactNode
}

function Notice({ icon: Icon, title, text, gold = false, children }: NoticeProps) {
  return (
    <section className="flex items-start gap-4 rounded-2xl border border-mist bg-white p-5">
      <span
        className={clsx(
          'grid size-12 shrink-0 place-items-center rounded-xl',
          gold ? 'gold-foil text-oxblood-deep' : 'bg-mist text-oxblood',
        )}
      >
        <Icon aria-hidden className="size-6" />
      </span>
      <div>
        <h2 className="font-display text-xl text-oxblood">{title}</h2>
        <p className="mt-1 text-ink/80">{text}</p>
        {children}
      </div>
    </section>
  )
}