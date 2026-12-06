import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import clsx from 'clsx'
import { vibrate } from '../lib/haptics'
import { lessonPath, modulePath } from '../lib/paths'
import { recordLessonFinished } from '../lib/inbox'
import { useAuth } from '../state/authContext'
import { lessonKey } from '../state/learnerContext'
import { useModuleRoute } from '../state/useModuleRoute'
import LessonDeck from '../components/lesson/LessonDeck'
import NotFoundPage from './NotFoundPage'

export default function LessonPage() {
  const { mod, status, learner, markLessonRead } = useModuleRoute()
  const { lessonId = '' } = useParams()
  const navigate = useNavigate()
  const { profile } = useAuth()

  const index = mod ? mod.lessons.findIndex((l) => l.id === lessonId) : -1
  if (!mod || index === -1) return <NotFoundPage />

  // Locked modules can't be read by typing the address: the module page explains why.
  if (status === 'locked') return <Navigate to={modulePath(mod.trackId, mod.id)} replace />

  const lesson = mod.lessons[index]
  const next = mod.lessons[index + 1]
  const isRead = (id: string) => status === 'done' || learner.completedLessonIds.includes(lessonKey(mod.id, id))
  const alreadyRead = isRead(lesson.id)

  const finish = () => {
    // Clears this lesson from the inbox if it was new or updated.
    if (profile) recordLessonFinished(profile.id, mod.id, lesson.id)
    if (!alreadyRead) {
      markLessonRead(mod.id, lesson.id)
      vibrate(15)
    }
    navigate(next ? lessonPath(mod.trackId, mod.id, next.id) : modulePath(mod.trackId, mod.id))
  }

  const finishLabel = alreadyRead
    ? next
      ? 'Next lesson'
      : 'Back to module'
    : next
      ? 'Mark as read and continue'
      : 'Mark as read'

  return (
    <>
      <header className="lacquer text-porcelain">
        <div className="mx-auto max-w-2xl px-6 pt-6 pb-7 md:px-10 md:pt-10">
          <Link
            to={modulePath(mod.trackId, mod.id)}
            className="-ml-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-porcelain/80 transition hover:text-porcelain focus-visible:outline-2 focus-visible:outline-gold-light"
          >
            <ArrowLeft aria-hidden className="size-5 shrink-0" />
            Module {mod.number}: {mod.title}
          </Link>

          <p className="mt-4 text-sm text-gold-light">
            Lesson {index + 1} of {mod.lessons.length}, about {lesson.minutes} minutes
          </p>
          <h1 className="font-display text-foil mt-1 text-3xl md:text-4xl">{lesson.title}</h1>

          <div aria-hidden className="mt-5 flex gap-1.5">
            {mod.lessons.map((l, i) => (
              <span
                key={l.id}
                className={clsx(
                  'h-1.5 flex-1 rounded-full',
                  i === index ? 'bg-gold-light' : isRead(l.id) ? 'gold-foil' : 'bg-oxblood-deep/60',
                )}
              />
            ))}
          </div>
        </div>
      </header>

      {/* key: each lesson starts again at its first slide */}
      <LessonDeck
        key={lesson.id}
        lesson={lesson}
        nextTitle={next?.title}
        finishLabel={finishLabel}
        onFinish={finish}
      />
    </>
  )
}