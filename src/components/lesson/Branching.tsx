import { useEffect, useState } from 'react'
import { Check, RotateCcw, Undo2, X } from 'lucide-react'
import clsx from 'clsx'
import type { Block } from '../../content/schema'
import Scene from '../../scenes/Scene'
import { CAST } from '../../scenes/cast'
import { vibrate } from '../../lib/haptics'
import { shuffle } from '../../lib/quiz'
import { letteredOptions } from '../../lib/voice'
import { useVoiceGuide } from '../../state/useVoiceGuide'
import ReadAloudButton from './ReadAloudButton'

type BranchingBlock = Extract<Block, { type: 'branching' }>
type Step = BranchingBlock['steps'][number]
type Choice = NonNullable<Step['choices']>[number]

/** A step the learner has reached, with its choices shuffled once on arrival. */
type Visit = { id: string; choices: Choice[] }

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxblood'

/** An illustrated situation: the guest reacts to each choice, until a good or bad ending. */
export default function Branching({ block }: { block: BranchingBlock }) {
  const stepById = (id: string): Step => block.steps.find((s) => s.id === id) ?? block.steps[0]
  const visit = (id: string): Visit => ({ id, choices: shuffle(stepById(id).choices ?? []) })

  const [path, setPath] = useState<Visit[]>(() => [visit(block.steps[0].id)])
  const current = path[path.length - 1]
  const step = stepById(current.id)
  const ending = step.ending
  const speakerName = CAST[step.speaker === 'guest' ? block.scene.guest : block.scene.staff].label

  // Read each step aloud: who speaks and what they say, then the question and choices, or the result.
  const voice = useVoiceGuide()
  const { readQuestion } = voice
  const parts = ending
    ? [
        `${speakerName}: ${step.say}`,
        ending.result === 'good' ? 'Well handled.' : 'That made it worse.',
        ending.feedback,
      ]
    : [`${speakerName}: ${step.say}`, step.question, ...letteredOptions(current.choices.map((c) => c.text))]
  const speechKey = JSON.stringify(parts)
  const isFirstStep = path.length === 1
  useEffect(() => {
    readQuestion(JSON.parse(speechKey) as string[], isFirstStep ? 'scenario' : null)
  }, [speechKey, isFirstStep, readQuestion])

  function choose(choice: Choice) {
    const next = visit(choice.next)
    const nextEnding = stepById(choice.next).ending
    if (nextEnding) vibrate(nextEnding.result === 'good' ? 15 : [30, 60, 30])
    setPath((p) => [...p, next])
  }

  return (
    <section className="space-y-4" aria-label={`Situation: ${block.title}`}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-bold text-oxblood">Situation: {block.title}</p>
        <p className="shrink-0 text-sm text-ink/60">{ending ? 'The result' : `Step ${path.length}`}</p>
      </div>

      <Scene
        scene={{
          place: block.scene.place,
          staff: block.scene.staff,
          guest: block.scene.guest,
          guestMood: step.guestMood,
          staffMood: step.staffMood,
        }}
        say={step.say}
        speaker={step.speaker}
      />

      {ending ? (
        <Ending
          good={ending.result === 'good'}
          feedback={ending.feedback}
          onBack={() => setPath((p) => p.slice(0, -1))}
          onRestart={() => setPath([visit(block.steps[0].id)])}
        />
      ) : (
        <div key={current.id} className="animate-rise">
          <p className="text-lg font-bold">{step.question}</p>
          {voice.supported && voice.enabled && voice.readQuestions && (
            <ReadAloudButton onClick={() => readQuestion(parts)} />
          )}
          <ul className="mt-3 space-y-2">
            {current.choices.map((choice, i) => (
              <li key={choice.text}>
                <button
                  type="button"
                  onClick={() => choose(choice)}
                  className={clsx(
                    'flex min-h-12 w-full items-start gap-3 rounded-xl border-2 border-mist bg-white p-3 text-left transition hover:border-oxblood/40 active:scale-[0.98]',
                    focusRing,
                  )}
                >
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-mist text-sm font-bold text-ink/70">
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span className="leading-relaxed">{choice.text}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

type EndingProps = { good: boolean; feedback: string; onBack: () => void; onRestart: () => void }

function Ending({ good, feedback, onBack, onRestart }: EndingProps) {
  const Icon = good ? Check : X
  return (
    <div aria-live="polite" className={clsx('animate-rise rounded-2xl p-5', good ? 'bg-success/10' : 'bg-alert/10')}>
      <p className={clsx('flex items-center gap-2 text-lg font-bold', good ? 'text-success' : 'text-alert')}>
        <span
          className={clsx('grid size-7 place-items-center rounded-full text-white', good ? 'bg-success' : 'bg-alert')}
        >
          <Icon aria-hidden className="size-4" strokeWidth={3} />
        </span>
        {good ? 'Well handled' : 'That made it worse'}
      </p>
      <p className="mt-2 leading-relaxed">{feedback}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {!good && (
          <button
            type="button"
            onClick={onBack}
            className={clsx(
              'lacquer inline-flex min-h-11 items-center gap-2 rounded-full px-5 font-bold text-gold-light transition active:scale-[0.97]',
              focusRing,
            )}
          >
            <Undo2 aria-hidden className="size-4" />
            Try that step again
          </button>
        )}
        <button
          type="button"
          onClick={onRestart}
          className={clsx(
            'inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-oxblood/20 px-5 font-bold text-oxblood transition active:scale-[0.97]',
            focusRing,
          )}
        >
          <RotateCcw aria-hidden className="size-4" />
          {good ? 'Play again' : 'Start again'}
        </button>
      </div>
    </div>
  )
}