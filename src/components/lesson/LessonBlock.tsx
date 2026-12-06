import { lazy, Suspense, useEffect, useState } from 'react'
import { Check, Info, Lightbulb, ShieldAlert, X } from 'lucide-react'
import clsx from 'clsx'
import type { Block } from '../../content/schema'
import { vibrate } from '../../lib/haptics'
import { shuffle } from '../../lib/quiz'
import { letteredOptions } from '../../lib/voice'
import { useVoiceGuide } from '../../state/useVoiceGuide'
import ReadAloudButton from './ReadAloudButton'
import Order from './Order'

// These draw characters and places, so they load only when a slide needs them
const Branching = lazy(() => import('./Branching'))
const Spot = lazy(() => import('./Spot'))
const Picture = lazy(() => import('./Picture'))

type BlockOf<T extends Block['type']> = Extract<Block, { type: T }>

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxblood'

function SceneLoading() {
  return (
    <div
      role="status"
      aria-label="Loading the situation"
      className="aspect-[680/380] w-full animate-pulse rounded-2xl bg-mist/60"
    />
  )
}

export default function LessonBlock({ block }: { block: Block }) {
  switch (block.type) {
    case 'text':
      return <p className="text-lg leading-relaxed">{block.text}</p>
    case 'callout':
      return <Callout block={block} />
    case 'checklist':
      return <Checklist block={block} />
    case 'table':
      return <Table block={block} />
    case 'picture':
      return (
        <Suspense fallback={<SceneLoading />}>
          <Picture block={block} />
        </Suspense>
      )
    case 'steps':
      return <Steps block={block} />
    case 'doDont':
      return <DoDont block={block} />
    case 'scenario':
      return <Scenario block={block} />
    case 'branching':
      return (
        <Suspense fallback={<SceneLoading />}>
          <Branching block={block} />
        </Suspense>
      )
    case 'order':
      return <Order block={block} />
    case 'spot':
      return (
        <Suspense fallback={<SceneLoading />}>
          <Spot block={block} />
        </Suspense>
      )
    default: {
      // If a new block type is added to the schema, TypeScript errors here until it gets a design.
      const unhandled: never = block
      return unhandled
    }
  }
}

// ---------- Callout ----------

const CALLOUT_STYLES = {
  tip: { icon: Lightbulb, label: 'Tip', box: 'border-gold bg-white', iconClass: 'text-gold-dark' },
  important: { icon: Info, label: 'Important', box: 'border-oxblood bg-oxblood/5', iconClass: 'text-oxblood' },
  safety: { icon: ShieldAlert, label: 'Safety', box: 'border-alert bg-alert/10', iconClass: 'text-alert' },
} as const

function Callout({ block }: { block: BlockOf<'callout'> }) {
  const style = CALLOUT_STYLES[block.tone]
  const Icon = style.icon

  return (
    <aside className={clsx('flex gap-3 rounded-r-xl border-l-4 p-4', style.box)}>
      <Icon aria-hidden className={clsx('mt-0.5 size-6 shrink-0', style.iconClass)} />
      <div>
        <p className="font-bold">{block.title ?? style.label}</p>
        <p className="mt-1 leading-relaxed">{block.text}</p>
      </div>
    </aside>
  )
}

// ---------- Checklist ----------

function Checklist({ block }: { block: BlockOf<'checklist'> }) {
  return (
    <section>
      {block.title && <h2 className="font-display text-xl text-oxblood">{block.title}</h2>}
      <ul className={clsx('space-y-3', block.title && 'mt-3')}>
        {block.items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="gold-foil mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-oxblood-deep">
              <Check aria-hidden className="size-4" strokeWidth={3} />
            </span>
            <span className="text-lg leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

// ---------- Table ----------

function Table({ block }: { block: BlockOf<'table'> }) {
  return (
    <section>
      {block.title && <h2 className="font-display text-xl text-oxblood">{block.title}</h2>}
      <div className={clsx('overflow-hidden rounded-2xl border border-mist', block.title && 'mt-3')}>
        <table className="w-full border-collapse text-left">
          <thead className="lacquer text-gold-light">
            <tr>
              {block.columns.map((column, ci) => (
                <th key={column} scope="col" className={clsx('px-4 py-3 text-sm font-bold', ci === 0 && 'w-2/5')}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row) => (
              <tr key={row.join('|')} className="border-t border-mist even:bg-porcelain">
                {row.map((cell, ci) =>
                  ci === 0 ? (
                    <th key={ci} scope="row" className="px-4 py-3 align-top font-bold text-oxblood">
                      {cell}
                    </th>
                  ) : (
                    <td key={ci} className="px-4 py-3 align-top leading-relaxed">
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

// ---------- Steps ----------

function Steps({ block }: { block: BlockOf<'steps'> }) {
  return (
    <section>
      {block.title && <h2 className="font-display text-xl text-oxblood">{block.title}</h2>}
      <ol className={clsx('space-y-3', block.title && 'mt-3')}>
        {block.steps.map((step, i) => (
          <li key={step} className="flex gap-3">
            <span className="lacquer grid size-8 shrink-0 place-items-center rounded-full font-display text-gold-light">
              {i + 1}
            </span>
            <span className="pt-0.5 text-lg leading-relaxed">{step}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}

// ---------- Do / Don't ----------

function DoDont({ block }: { block: BlockOf<'doDont'> }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <DoDontList kind="do" items={block.do} />
      <DoDontList kind="dont" items={block.dont} />
    </div>
  )
}

function DoDontList({ kind, items }: { kind: 'do' | 'dont'; items: string[] }) {
  const isDo = kind === 'do'
  const Icon = isDo ? Check : X

  return (
    <section
      className={clsx('rounded-2xl border p-4', isDo ? 'border-success/30 bg-success/5' : 'border-alert/30 bg-alert/5')}
    >
      <h2 className={clsx('flex items-center gap-2 font-bold', isDo ? 'text-success' : 'text-alert')}>
        <Icon aria-hidden className="size-5" strokeWidth={2.5} />
        {isDo ? 'Do' : "Don't"}
      </h2>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 leading-relaxed">
            <span
              aria-hidden
              className={clsx('mt-2.5 size-1.5 shrink-0 rounded-full', isDo ? 'bg-success' : 'bg-alert')}
            />
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}

// ---------- Scenario (practice, not graded) ----------

function Scenario({ block }: { block: BlockOf<'scenario'> }) {
  // Shuffled once per visit, so the right answer is not always in the same place.
  const [options] = useState(() => shuffle(block.options))
  const [chosen, setChosen] = useState<number | null>(null)
  const choice = chosen === null ? null : options[chosen]

  // Read aloud when the slide appears: the instruction (first time only), then situation, question and options.
  const voice = useVoiceGuide()
  const { readQuestion, readFeedback } = voice
  const parts = [block.situation, block.question, ...letteredOptions(options.map((o) => o.text))]
  const partsKey = JSON.stringify(parts)
  useEffect(() => {
    readQuestion(JSON.parse(partsKey) as string[], 'scenario')
  }, [partsKey, readQuestion])

  function choose(i: number) {
    if (chosen !== null) return
    setChosen(i)
    vibrate(options[i].correct ? 15 : [30, 60, 30])
    // Correct feedback already opens with "Right."; wrong answers get a clear "Not quite." first.
    readFeedback(options[i].correct ? options[i].feedback : `Not quite. ${options[i].feedback}`)
  }

  return (
    <section className="rounded-2xl border border-mist bg-white p-5">
      <p className="text-sm font-bold text-oxblood">Situation</p>
      <p className="mt-1 text-lg leading-relaxed">{block.situation}</p>
      <p className="mt-4 font-bold">{block.question}</p>
      {voice.supported && voice.enabled && voice.readQuestions && (
        <ReadAloudButton onClick={() => readQuestion(parts)} />
      )}

      <ul className="mt-3 space-y-2">
        {options.map((option, i) => {
          const isChosen = chosen === i
          const answered = chosen !== null
          return (
            <li key={option.text}>
              <button
                type="button"
                onClick={() => choose(i)}
                disabled={answered}
                aria-pressed={isChosen}
                className={clsx(
                  'flex min-h-12 w-full items-start gap-3 rounded-xl border-2 p-3 text-left transition disabled:cursor-default',
                  !answered && 'border-mist hover:border-oxblood/40 active:scale-[0.98]',
                  answered && !isChosen && 'border-mist opacity-55',
                  isChosen && option.correct && 'border-success bg-success/10',
                  isChosen && !option.correct && 'border-alert bg-alert/10',
                  focusRing,
                )}
              >
                <span
                  className={clsx(
                    'mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-sm font-bold',
                    isChosen && option.correct && 'bg-success text-white',
                    isChosen && !option.correct && 'bg-alert text-white',
                    !isChosen && 'border border-mist text-ink/70',
                  )}
                >
                  {isChosen ? (
                    option.correct ? <Check aria-hidden className="size-4" strokeWidth={3} /> : <X aria-hidden className="size-4" strokeWidth={3} />
                  ) : (
                    String.fromCharCode(65 + i)
                  )}
                </span>
                <span className="leading-relaxed">{option.text}</span>
              </button>
            </li>
          )
        })}
      </ul>

      <div aria-live="polite">
        {choice && (
          <div className={clsx('animate-rise mt-4 rounded-xl p-4', choice.correct ? 'bg-success/10' : 'bg-alert/10')}>
            <p className={clsx('font-bold', choice.correct ? 'text-success' : 'text-alert')}>
              {choice.correct ? 'Well done' : 'Not quite'}
            </p>
            <p className="mt-1 leading-relaxed">{choice.feedback}</p>
            {!choice.correct && (
              <button
                type="button"
                onClick={() => setChosen(null)}
                className={clsx('mt-3 min-h-11 font-bold text-oxblood underline underline-offset-4', focusRing)}
              >
                Try again
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}