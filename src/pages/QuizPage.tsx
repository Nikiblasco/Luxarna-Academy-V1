import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { ArrowLeft, Check, KeyRound, Lock, RotateCcw, X } from 'lucide-react'
import clsx from 'clsx'
import type { TrackModule } from '../content'
import { quizState, requiredCorrect, shuffleQuiz } from '../lib/quiz'
import { vibrate } from '../lib/haptics'
import { letteredOptions, stopSpeaking } from '../lib/voice'
import { modulePath, trackPath } from '../lib/paths'
import { MAX_ATTEMPTS } from '../config/academy'
import { lessonKey, useLearner } from '../state/learnerContext'
import { useModuleRoute } from '../state/useModuleRoute'
import { useVoiceGuide } from '../state/useVoiceGuide'
import ReadAloudButton from '../components/lesson/ReadAloudButton'
import NotFoundPage from './NotFoundPage'

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxblood'
const primaryButton = clsx(
  'gold-foil inline-flex min-h-12 items-center justify-center rounded-full px-6 font-bold text-oxblood-deep transition active:scale-[0.97] disabled:opacity-50 disabled:active:scale-100',
  focusRing,
)
const secondaryButton = clsx(
  'inline-flex min-h-12 items-center justify-center rounded-full border-2 border-oxblood/20 px-6 font-bold text-oxblood transition hover:border-oxblood/40 active:scale-[0.97]',
  focusRing,
)

export default function QuizPage() {
  const { mod, status, learner } = useModuleRoute()
  if (!mod) return <NotFoundPage />

  const allRead = mod.lessons.every((l) => learner.completedLessonIds.includes(lessonKey(mod.id, l.id)))

  // A finished module has nothing left to do here: go back to its floor ("Finish module" goes there too).
  if (status === 'done') return <Navigate to={trackPath(mod.trackId)} replace />
  // Locked, or lessons still unread: the module page shows what to do instead.
  if (status !== 'current' || !allRead) return <Navigate to={modulePath(mod.trackId, mod.id)} replace />

  return <QuizFlow key={mod.id} mod={mod} />
}

type Phase = 'intro' | 'question' | 'result'

function QuizFlow({ mod }: { mod: TrackModule }) {
  const { learner, recordQuizAttempt, completeModule } = useLearner()
  const navigate = useNavigate()
  const quiz = quizState(learner, mod.id)

  const [phase, setPhase] = useState<Phase>(() => (quiz.passed || quiz.lockedOut ? 'result' : 'intro'))
  const [questions, setQuestions] = useState(() => shuffleQuiz(mod.quiz))
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [answers, setAnswers] = useState<boolean[]>([])
  const [confirmed, setConfirmed] = useState(false)

  const total = questions.length
  const required = requiredCorrect(total)
  const question = questions[index]

  // Spoken instructions: intro and first question once each; results every time.
  // Every question is read aloud (prompt, then lettered options); the first one after its instruction.
  const voice = useVoiceGuide()
  const { cueOnce, say, readQuestion, readFeedback } = voice
  const questionParts = [`Question ${index + 1}. ${question.prompt}`, ...letteredOptions(question.options)]
  const questionKey = JSON.stringify(questionParts)
  useEffect(() => {
    if (phase === 'intro') cueOnce(['quizIntro'])
    else if (phase === 'question') readQuestion(JSON.parse(questionKey) as string[], index === 0 ? 'quizQuestion' : null)
    else if (phase === 'result') say(quiz.passed ? 'quizPassed' : quiz.lockedOut ? 'quizLockedOut' : 'quizFailed')
  }, [phase, index, questionKey, quiz.passed, quiz.lockedOut, cueOnce, say, readQuestion])

  // Stop talking when the learner leaves the quiz.
  useEffect(() => stopSpeaking, [])

  function start() {
    setQuestions(shuffleQuiz(mod.quiz))
    setIndex(0)
    setPicked(null)
    setAnswers([])
    setPhase('question')
    window.scrollTo(0, 0)
  }

  function pick(i: number) {
    if (picked !== null) return
    setPicked(i)
    const correct = i === question.correctIndex
    vibrate(correct ? 15 : [30, 60, 30])
    readFeedback(correct ? `Correct. ${question.explanation}` : 'Not correct.')
  }

  function next() {
    if (picked === null) return
    const updated = [...answers, picked === question.correctIndex]
    setAnswers(updated)
    window.scrollTo(0, 0)

    if (index + 1 < total) {
      setIndex(index + 1)
      setPicked(null)
      return
    }

    const correct = updated.filter(Boolean).length
    const passed = correct >= required
    recordQuizAttempt(mod.id, { correct, total, passed, at: new Date().toISOString() })
    vibrate(passed ? [20, 40, 20, 40, 80] : 60)
    setPhase('result')
  }

  function finishModule() {
    completeModule(mod.id, Boolean(mod.signOff))
    // replace: the phone's back button skips the finished quiz.
    navigate(trackPath(mod.trackId), { replace: true })
  }

  return (
    <>
      <header className="lacquer text-porcelain">
        <div className="mx-auto max-w-2xl px-6 pt-6 pb-7 md:px-10 md:pt-10">
          <Link
            to={modulePath(mod.trackId, mod.id)}
            className="-ml-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-porcelain/80 transition hover:text-porcelain focus-visible:outline-2 focus-visible:outline-gold-light"
          >
            <ArrowLeft aria-hidden className="size-5 shrink-0" />
            {phase === 'question' ? 'Leave the quiz' : `Module ${mod.number}: ${mod.title}`}
          </Link>

          <p className="mt-4 text-sm text-gold-light">
            {phase === 'question' ? `Question ${index + 1} of ${total}` : `Module ${mod.number} quiz`}
          </p>
          <h1 className="font-display text-foil mt-1 text-3xl md:text-4xl">{mod.title}</h1>

          {phase === 'question' && (
            <div aria-hidden className="mt-5 flex gap-1.5">
              {questions.map((q, i) => (
                <span
                  key={q.id}
                  className={clsx(
                    'h-1.5 flex-1 rounded-full',
                    i < answers.length
                      ? answers[i]
                        ? 'bg-success'
                        : 'bg-alert'
                      : i === index
                        ? 'bg-gold-light'
                        : 'bg-oxblood-deep/60',
                  )}
                />
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-2xl px-6 py-8 md:px-10">
        {/* ---------- Intro ---------- */}
        {phase === 'intro' && (
          <section>
            <h2 className="font-display text-2xl text-oxblood">Before you begin</h2>
            <ul className="mt-4 space-y-3 text-lg">
              {[
                `${total} questions, one at a time`,
                `Get ${required} right to pass`,
                `This is attempt ${quiz.used + 1} of ${MAX_ATTEMPTS}`,
                'Questions come in a different order each time',
              ].map((rule) => (
                <li key={rule} className="flex gap-3">
                  <span className="gold-foil mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-oxblood-deep">
                    <Check aria-hidden className="size-4" strokeWidth={3} />
                  </span>
                  {rule}
                </li>
              ))}
            </ul>
            <button type="button" onClick={start} className={clsx(primaryButton, 'mt-8 w-full sm:w-auto')}>
              Begin the quiz
            </button>
          </section>
        )}

        {/* ---------- Question ---------- */}
        {phase === 'question' && (
          <section>
            <h2 className="font-display text-2xl leading-snug text-oxblood">{question.prompt}</h2>
            {voice.supported && voice.enabled && voice.readQuestions && (
              <ReadAloudButton onClick={() => readQuestion(questionParts)} />
            )}

            <ul className="mt-5 space-y-2">
              {question.options.map((option, i) => {
                const isPicked = picked === i
                const isRight = i === question.correctIndex
                return (
                  <li key={`${question.id}-${i}`}>
                    <button
                      type="button"
                      onClick={() => pick(i)}
                      disabled={picked !== null}
                      aria-pressed={isPicked}
                      className={clsx(
                        'flex min-h-12 w-full items-start gap-3 rounded-xl border-2 bg-white p-3 text-left transition disabled:cursor-default',
                        picked === null && 'border-mist hover:border-oxblood/40 active:scale-[0.98]',
                        picked !== null && !isPicked && 'border-mist opacity-55',
                        isPicked && isRight && 'border-success bg-success/10',
                        isPicked && !isRight && 'border-alert bg-alert/10',
                        focusRing,
                      )}
                    >
                      <span
                        className={clsx(
                          'mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-sm font-bold',
                          isPicked && isRight && 'bg-success text-white',
                          isPicked && !isRight && 'bg-alert text-white',
                          !isPicked && 'border border-mist text-ink/70',
                        )}
                      >
                        {isPicked ? (
                          isRight ? (
                            <Check aria-hidden className="size-4" strokeWidth={3} />
                          ) : (
                            <X aria-hidden className="size-4" strokeWidth={3} />
                          )
                        ) : (
                          String.fromCharCode(65 + i)
                        )}
                      </span>
                      <span className="text-lg leading-relaxed">{option}</span>
                    </button>
                  </li>
                )
              })}
            </ul>

            <div aria-live="polite">
              {picked !== null && (
                <div
                  className={clsx(
                    'animate-rise mt-4 rounded-xl p-4',
                    picked === question.correctIndex ? 'bg-success/10' : 'bg-alert/10',
                  )}
                >
                  <p
                    className={clsx(
                      'font-bold',
                      picked === question.correctIndex ? 'text-success' : 'text-alert',
                    )}
                  >
                    {picked === question.correctIndex ? 'Correct' : 'Not correct'}
                  </p>
                  <p className="mt-1 leading-relaxed">
                    {picked === question.correctIndex
                      ? question.explanation
                      : 'Your result at the end shows which questions to review.'}
                  </p>
                </div>
              )}
            </div>

            {picked !== null && (
              <button type="button" onClick={next} className={clsx(primaryButton, 'mt-6 w-full sm:w-auto')}>
                {index + 1 < total ? 'Next question' : 'See my result'}
              </button>
            )}
          </section>
        )}

        {/* ---------- Result: passed ---------- */}
        {phase === 'result' && quiz.passed && (
          <PassedResult
            mod={mod}
            attempt={quiz.attempts.findLast((a) => a.passed)}
            confirmed={confirmed}
            onConfirmChange={setConfirmed}
            onFinish={finishModule}
          />
        )}

        {/* ---------- Result: not passed ---------- */}
        {phase === 'result' && !quiz.passed && (
          <section>
            <span className="grid size-16 place-items-center rounded-2xl bg-mist text-oxblood">
              {quiz.lockedOut ? <Lock aria-hidden className="size-7" /> : <RotateCcw aria-hidden className="size-7" />}
            </span>
            <h2 className="font-display mt-5 text-3xl text-oxblood">
              {quiz.lockedOut ? 'No attempts left' : 'Not this time'}
            </h2>
            {quiz.attempts.at(-1) && (
              <p className="mt-2 text-lg">
                You got {quiz.attempts.at(-1)?.correct} of {quiz.attempts.at(-1)?.total}. You need{' '}
                {requiredCorrect(quiz.attempts.at(-1)?.total ?? total)} to pass.
              </p>
            )}
            <p className="mt-1 text-ink/80">
              {quiz.lockedOut
                ? `You have used all ${MAX_ATTEMPTS} attempts. Ask your manager to reset your quiz.`
                : `${quiz.left} ${quiz.left === 1 ? 'attempt' : 'attempts'} left.`}
            </p>

            {answers.length === total && answers.some((a) => !a) && (
              <div className="mt-6 rounded-2xl border border-mist bg-white p-5">
                <h3 className="font-bold">Questions to review</h3>
                <ul className="mt-3 space-y-2">
                  {questions
                    .filter((_, i) => !answers[i])
                    .map((q) => (
                      <li key={q.id} className="flex gap-2 leading-relaxed">
                        <X aria-hidden className="mt-1 size-4 shrink-0 text-alert" strokeWidth={3} />
                        {q.prompt}
                      </li>
                    ))}
                </ul>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {!quiz.lockedOut && (
                <button type="button" onClick={start} className={primaryButton}>
                  Try again
                </button>
              )}
              <Link to={modulePath(mod.trackId, mod.id)} className={secondaryButton}>
                Review the lessons
              </Link>
            </div>
          </section>
        )}
      </div>
    </>
  )
}

type PassedProps = {
  mod: TrackModule
  attempt?: { correct: number; total: number }
  confirmed: boolean
  onConfirmChange: (value: boolean) => void
  onFinish: () => void
}

function PassedResult({ mod, attempt, confirmed, onConfirmChange, onFinish }: PassedProps) {
  const needsSignOff = Boolean(mod.signOff)

  return (
    <section>
      <span className="gold-foil key-shine animate-pop grid size-24 place-items-center rounded-2xl text-oxblood-deep">
        <KeyRound aria-hidden className="size-12" />
      </span>
      <h2 className="font-display mt-6 text-3xl text-oxblood">You passed</h2>
      {attempt && (
        <p className="mt-2 text-lg">
          {attempt.correct} of {attempt.total} correct ({Math.round((attempt.correct / attempt.total) * 100)}%).
          You have earned the key to module {mod.number}.
        </p>
      )}

      {mod.signOff && (
        <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-2xl border border-mist bg-white p-4">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(e) => onConfirmChange(e.target.checked)}
            className="mt-1 size-5 shrink-0 accent-oxblood"
          />
          <span className="leading-relaxed">{mod.signOff}</span>
        </label>
      )}

      <button
        type="button"
        onClick={onFinish}
        disabled={needsSignOff && !confirmed}
        className={clsx(primaryButton, 'mt-6 w-full sm:w-auto')}
      >
        Finish module {mod.number}
      </button>
      {needsSignOff && !confirmed && (
        <p className="mt-2 text-sm text-ink/70">Tick the box to confirm before you finish.</p>
      )}
    </section>
  )
}