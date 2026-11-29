import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUp, Check, RotateCcw, X } from 'lucide-react'
import clsx from 'clsx'
import type { Block } from '../../content/schema'
import { vibrate } from '../../lib/haptics'
import { shuffle } from '../../lib/quiz'
import { useVoiceGuide } from '../../state/useVoiceGuide'
import ReadAloudButton from './ReadAloudButton'

type OrderBlock = Extract<Block, { type: 'order' }>

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxblood'

/** Step numbers (0 = first) in a jumbled order that is never already correct. */
function jumbled(count: number): number[] {
  const ids = Array.from({ length: count }, (_, i) => i)
  for (let attempt = 0; attempt < 10; attempt++) {
    const mixed = shuffle(ids)
    if (mixed.some((value, i) => value !== i)) return mixed
  }
  return [...ids].reverse()
}

/** "Put it in order": the learner moves jumbled steps with arrows, then checks. */
export default function Order({ block }: { block: OrderBlock }) {
  const total = block.steps.length
  const [order, setOrder] = useState(() => jumbled(total))
  const [checked, setChecked] = useState(false)
  const [tries, setTries] = useState(0)
  const [revealed, setRevealed] = useState(false)

  const rightCount = order.filter((step, pos) => step === pos).length
  const solved = checked && rightCount === total

  const voice = useVoiceGuide()
  const { readQuestion, readFeedback } = voice
  const intro = [`${block.title}.`, block.prompt, 'Use the arrows to move each step, then tap Check my order.']
  const introKey = JSON.stringify(intro)
  useEffect(() => {
    readQuestion(JSON.parse(introKey) as string[])
  }, [introKey, readQuestion])

  function move(pos: number, delta: -1 | 1) {
    const target = pos + delta
    if (target < 0 || target >= total) return
    setOrder((current) => {
      const next = [...current]
      ;[next[pos], next[target]] = [next[target], next[pos]]
      return next
    })
    setChecked(false)
  }

  function check() {
    setChecked(true)
    setTries((t) => t + 1)
    if (rightCount === total) {
      vibrate(15)
      readFeedback(`Well done. That is the right order. ${block.feedback}`)
    } else {
      vibrate([30, 60, 30])
      readFeedback(`${rightCount} of ${total} are in the right place. Move the red ones and check again.`)
    }
  }

  function reveal() {
    setOrder(Array.from({ length: total }, (_, i) => i))
    setChecked(true)
    setRevealed(true)
    readFeedback(`Here is the right order. ${block.feedback}`)
  }

  function restart() {
    setOrder(jumbled(total))
    setChecked(false)
    setTries(0)
    setRevealed(false)
  }

  return (
    <section className="rounded-2xl border border-mist bg-white p-5">
      <p className="text-sm font-bold text-oxblood">Put it in order</p>
      <h2 className="font-display mt-1 text-xl text-oxblood">{block.title}</h2>
      <p className="mt-1 text-ink/80">{block.prompt}</p>
      {voice.supported && voice.enabled && voice.readQuestions && (
        <ReadAloudButton onClick={() => readQuestion(intro)} />
      )}

      <ol className="mt-4 space-y-2">
        {order.map((stepIndex, pos) => {
          const right = stepIndex === pos
          const text = block.steps[stepIndex]
          return (
            <li
              key={stepIndex}
              className={clsx(
                'flex items-center gap-3 rounded-xl border-2 p-2 pl-3 transition-colors',
                !checked && 'border-mist bg-white',
                checked && right && 'border-success bg-success/5',
                checked && !right && 'border-alert bg-alert/5',
              )}
            >
              <span
                className={clsx(
                  'grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold',
                  !checked && 'lacquer text-gold-light',
                  checked && right && 'bg-success text-white',
                  checked && !right && 'bg-alert text-white',
                )}
              >
                {!checked ? (
                  pos + 1
                ) : right ? (
                  <Check aria-hidden className="size-4" strokeWidth={3} />
                ) : (
                  <X aria-hidden className="size-4" strokeWidth={3} />
                )}
              </span>
              <span className="flex-1 leading-snug">{text}</span>
              {!solved && (
                <span className="flex shrink-0 gap-1">
                  <MoveButton label={`Move "${text}" up`} disabled={pos === 0} onClick={() => move(pos, -1)}>
                    <ArrowUp aria-hidden className="size-5" />
                  </MoveButton>
                  <MoveButton
                    label={`Move "${text}" down`}
                    disabled={pos === total - 1}
                    onClick={() => move(pos, 1)}
                  >
                    <ArrowDown aria-hidden className="size-5" />
                  </MoveButton>
                </span>
              )}
            </li>
          )
        })}
      </ol>

      <div aria-live="polite">
        {solved ? (
          <div className="animate-rise mt-4 rounded-xl bg-success/10 p-4">
            <p className="font-bold text-success">{revealed ? "Here's the right order" : 'Well done'}</p>
            <p className="mt-1 leading-relaxed">{block.feedback}</p>
            <button
              type="button"
              onClick={restart}
              className={clsx(
                'mt-3 inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-oxblood/20 px-5 font-bold text-oxblood transition active:scale-[0.97]',
                focusRing,
              )}
            >
              <RotateCcw aria-hidden className="size-4" />
              {revealed ? 'Try it myself' : 'Play again'}
            </button>
          </div>
        ) : (
          checked && (
            <p className="animate-rise mt-4 font-bold text-alert">
              {rightCount} of {total} in the right place. Move the red ones and check again.
            </p>
          )
        )}
      </div>

      {!solved && (
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={check}
            className={clsx(
              'gold-foil inline-flex min-h-12 items-center rounded-full px-6 font-bold text-oxblood-deep transition active:scale-[0.97]',
              focusRing,
            )}
          >
            Check my order
          </button>
          {tries >= 2 && (
            <button
              type="button"
              onClick={reveal}
              className={clsx('inline-flex min-h-12 items-center rounded-full px-4 font-bold text-oxblood', focusRing)}
            >
              Show the right order
            </button>
          )}
        </div>
      )}
    </section>
  )
}

type MoveButtonProps = { label: string; disabled: boolean; onClick: () => void; children: React.ReactNode }

function MoveButton({ label, disabled, onClick, children }: MoveButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={clsx(
        'grid size-10 place-items-center rounded-full border-2 border-oxblood/20 text-oxblood transition active:scale-95 disabled:opacity-25',
        focusRing,
      )}
    >
      {children}
    </button>
  )
}