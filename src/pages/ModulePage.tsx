import { Link } from 'react-router'
import { ArrowLeft, Check, KeyRound, Lock } from 'lucide-react'
import clsx from 'clsx'
import { getTrack, type TrackModule } from '../content'
import { isCoreComplete, trackLabel, trackStatuses } from '../lib/progress'
import { lessonPath, modulePath, trackPath } from '../lib/paths'
import { lessonKey } from '../state/learnerContext'
import { useModuleRoute } from '../state/useModuleRoute'
import type { Learner } from '../types/academy'
import QuizCard from '../components/module/QuizCard'
import ModuleVideo from '../components/module/ModuleVideo'
import NotFoundPage from './NotFoundPage'

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxblood'

export default function ModulePage() {
  const { mod, status, learner } = useModuleRoute()
  if (!mod) return <NotFoundPage />
  if (status === 'locked') return <LockedModule mod={mod} learner={learner} />

  // A passed module counts as fully read, whatever the lesson records say.
  const isRead = (lessonId: string) =>
    status === 'done' || learner.completedLessonIds.includes(lessonKey(mod.id, lessonId))
  const readCount = mod.lessons.filter((l) => isRead(l.id)).length
  const allRead = readCount === mod.lessons.length
  const minutes = mod.lessons.reduce((total, l) => total + l.minutes, 0)
  const isCore = mod.trackId === 'core'

  return (
    <>
      <header className="lacquer text-porcelain">
        <div className="mx-auto max-w-3xl px-6 pt-6 pb-8 md:px-10 md:pt-10">
          <Link
            to={trackPath(mod.trackId)}
            className="-ml-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-porcelain/80 transition hover:text-porcelain focus-visible:outline-2 focus-visible:outline-gold-light"
          >
            <ArrowLeft aria-hidden className="size-5" />
            {isCore ? 'Ground floor' : `${learner.isAdmin ? 'Preview' : 'Your floor'}: ${trackLabel(mod.trackId)}`}
          </Link>

          <p className="mt-4 text-sm text-gold-light">
            {trackLabel(mod.trackId)}, module {mod.number} of {getTrack(mod.trackId).length}
          </p>
          <h1 className="font-display text-foil mt-1 text-3xl md:text-4xl">{mod.title}</h1>
          <p className="mt-2 max-w-prose text-porcelain/85">{mod.summary}</p>

          <div className="mt-6 max-w-md">
            <div
              role="progressbar"
              aria-label="Lessons read"
              aria-valuemin={0}
              aria-valuemax={mod.lessons.length}
              aria-valuenow={readCount}
              className="h-2 rounded-full bg-oxblood-deep/60"
            >
              <div
                className="gold-foil h-full rounded-full transition-[width] duration-700 ease-out"
                style={{ width: `${(readCount / mod.lessons.length) * 100}%` }}
              />
            </div>
            <p className="mt-2 text-sm text-porcelain/75">
              {readCount} of {mod.lessons.length} lessons read, about {minutes} minutes in total
            </p>
          </div>
        </div>
      </header>

      {mod.status === 'draft' && (
        <div className="border-b border-gold/40 bg-gold-light/40">
          <p className="mx-auto max-w-3xl px-6 py-3 text-sm md:px-10">
            Draft. Management has not approved this module yet.
          </p>
        </div>
      )}

      <div className="mx-auto max-w-3xl space-y-8 px-6 py-8 md:px-10">
        {status === 'done' && (
          <div className="flex items-center gap-4 rounded-2xl border border-mist bg-white p-4">
            <span className="gold-foil grid size-12 shrink-0 place-items-center rounded-xl text-oxblood-deep">
              <KeyRound aria-hidden className="size-6" />
            </span>
            <p>
              <span className="block font-bold text-success">You passed this module</span>
              <span className="block text-sm text-ink/70">You can review the lessons at any time.</span>
            </p>
          </div>
        )}

        <ModuleVideo moduleId={mod.id} isAdmin={learner.isAdmin} />

        <section aria-labelledby="lessons-title">
          <h2 id="lessons-title" className="font-display text-2xl text-oxblood">
            Lessons
          </h2>
          <ol className="mt-4 space-y-2">
            {mod.lessons.map((lesson, i) => {
              const read = isRead(lesson.id)
              return (
                <li key={lesson.id}>
                  <Link
                    to={lessonPath(mod.trackId, mod.id, lesson.id)}
                    className={clsx(
                      'flex min-h-[4.5rem] items-center gap-4 rounded-2xl border border-mist bg-white p-3 pr-4 transition hover:border-oxblood/30 active:scale-[0.98]',
                      focusRing,
                    )}
                  >
                    <span
                      className={clsx(
                        'grid size-11 shrink-0 place-items-center rounded-full font-bold',
                        read ? 'gold-foil text-oxblood-deep' : 'border border-mist bg-porcelain text-oxblood',
                      )}
                    >
                      {read ? <Check aria-label="Read" className="size-5" strokeWidth={2.5} /> : i + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold">{lesson.title}</span>
                      <span className="block text-sm text-ink/70">
                        {read ? 'Read' : `About ${lesson.minutes} minutes`}
                      </span>
                    </span>
                    <span className="text-sm font-bold text-oxblood">{read ? 'Review' : 'Read'}</span>
                  </Link>
                </li>
              )
            })}
          </ol>
        </section>

        <QuizCard mod={mod} allRead={allRead} unread={mod.lessons.length - readCount} passed={status === 'done'} />
      </div>
    </>
  )
}

function LockedModule({ mod, learner }: { mod: TrackModule; learner: Learner }) {
  const waitingForCore = mod.trackId !== 'core' && !isCoreComplete(learner)
  const current = waitingForCore
    ? undefined
    : trackStatuses(mod.trackId, learner).find((m) => m.status === 'current')

  const buttonClass = clsx(
    'lacquer mt-6 inline-flex min-h-12 items-center rounded-full px-6 font-bold text-gold-light transition active:scale-[0.97]',
    focusRing,
  )

  return (
    <section className="mx-auto max-w-3xl px-6 py-12 md:px-10">
      <span className="grid size-14 place-items-center rounded-xl bg-mist text-ink/50">
        <Lock aria-hidden className="size-6" />
      </span>
      <h1 className="font-display mt-4 text-3xl text-oxblood">Module {mod.number} is locked</h1>
      <p className="mt-2 max-w-prose">
        {waitingForCore
          ? `Pass all Core Standards modules to open your ${trackLabel(mod.trackId).toLowerCase()} training.`
          : `Modules open one at a time. Pass the modules before this one to open ${mod.title}.`}
      </p>
      {waitingForCore ? (
        <Link to="/" className={buttonClass}>
          Go to Home
        </Link>
      ) : (
        current && (
          <Link to={modulePath(current.trackId, current.id)} className={buttonClass}>
            Go to module {current.number}
          </Link>
        )
      )}
    </section>
  )
}