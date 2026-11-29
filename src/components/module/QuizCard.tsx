import { Link } from 'react-router'
import { ClipboardCheck, Lock } from 'lucide-react'
import clsx from 'clsx'
import type { TrackModule } from '../../content'
import { MAX_ATTEMPTS, PASS_MARK } from '../../config/academy'
import { quizState, requiredCorrect } from '../../lib/quiz'
import { quizPath } from '../../lib/paths'
import { useLearner } from '../../state/learnerContext'

type Props = {
  mod: TrackModule
  allRead: boolean
  unread: number
  /** The whole module is finished (quiz passed and signed off). */
  passed: boolean
}

export default function QuizCard({ mod, allRead, unread, passed }: Props) {
  const { learner } = useLearner()
  const quiz = quizState(learner, mod.id)
  const open = allRead && !passed && !quiz.lockedOut
  const required = requiredCorrect(mod.quiz.length)

  let attemptsText: string
  if (passed || quiz.passed) attemptsText = 'Quiz passed.'
  else if (quiz.lockedOut)
    attemptsText = `You have used all ${MAX_ATTEMPTS} attempts. Ask your manager to reset your quiz.`
  else if (quiz.used > 0) attemptsText = `${quiz.left} of ${MAX_ATTEMPTS} attempts left.`
  else attemptsText = `You have ${MAX_ATTEMPTS} attempts.`

  const buttonLabel = quiz.passed ? 'Finish the module' : quiz.used > 0 ? 'Try the quiz again' : 'Start the quiz'

  return (
    <section
      aria-labelledby="quiz-title"
      className={clsx('rounded-2xl p-6', open ? 'lacquer text-porcelain' : 'border border-mist bg-white')}
    >
      <div className="flex items-start gap-4">
        <span
          className={clsx(
            'grid size-12 shrink-0 place-items-center rounded-xl',
            open ? 'bg-oxblood-deep/60 text-gold-light' : 'bg-mist text-ink/50',
          )}
        >
          {allRead && !quiz.lockedOut ? (
            <ClipboardCheck aria-hidden className="size-6" />
          ) : (
            <Lock aria-hidden className="size-5" />
          )}
        </span>
        <div>
          <h2 id="quiz-title" className={clsx('font-display text-xl', open ? 'text-foil' : 'text-oxblood')}>
            Module quiz
          </h2>
          <p className={clsx('mt-1', open ? 'text-porcelain/85' : 'text-ink/80')}>
            {mod.quiz.length} questions. Get {required} right to pass ({Math.round(PASS_MARK * 100)}%).{' '}
            {attemptsText}
          </p>
          {!allRead && (
            <p className="mt-2 text-sm text-ink/70">
              Read {unread === 1 ? 'the last lesson' : `the ${unread} remaining lessons`} to open the quiz.
            </p>
          )}
          {mod.signOff && !passed && (
            <p className={clsx('mt-2 text-sm', open ? 'text-porcelain/75' : 'text-ink/70')}>
              After you pass, you will confirm: "{mod.signOff}"
            </p>
          )}
        </div>
      </div>

      {open && (
        <Link
          to={quizPath(mod.trackId, mod.id)}
          className="gold-foil mt-5 inline-flex min-h-12 items-center rounded-full px-6 font-bold text-oxblood-deep transition active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
        >
          {buttonLabel}
        </Link>
      )}
    </section>
  )
}