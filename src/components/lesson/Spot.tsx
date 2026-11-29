import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react'
import { Check, Eye, RotateCcw, X } from 'lucide-react'
import clsx from 'clsx'
import type { Block } from '../../content/schema'
import { PLACES } from '../../scenes/places'
import Prop from '../../scenes/Prop'
import { vibrate } from '../../lib/haptics'
import { useVoiceGuide } from '../../state/useVoiceGuide'
import ReadAloudButton from './ReadAloudButton'

type SpotBlock = Extract<Block, { type: 'spot' }>
type Problem = SpotBlock['problems'][number]

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxblood'
/** Tap area around each problem, in scene units (about a fingertip on a phone). */
const HIT_RADIUS = 30
/** "Show me one" only appears after this many wrong taps. */
const HINT_AFTER_MISSES = 3

/**
 * "Spot the problem", as a real inspection: the learner isn't told how many problems there are.
 * They tap what they find, then say when they've finished, and anything missed is revealed.
 */
export default function Spot({ block }: { block: SpotBlock }) {
  const { Back, Front } = PLACES[block.place]
  const svgRef = useRef<SVGSVGElement>(null)
  const total = block.problems.length

  const [found, setFound] = useState<string[]>([])
  const [misses, setMisses] = useState(0)
  const [hintsUsed, setHintsUsed] = useState(0)
  const [hint, setHint] = useState<string | null>(null)
  const [missMark, setMissMark] = useState<{ x: number; y: number; key: number } | null>(null)
  const [finished, setFinished] = useState(false)

  const allFound = found.length === total
  const showResult = finished || allFound
  const missedProblems = block.problems.filter((p) => !found.includes(p.id))

  const voice = useVoiceGuide()
  const { readQuestion, readFeedback } = voice
  const intro = [`${block.title}.`, block.prompt]
  const introKey = JSON.stringify(intro)
  useEffect(() => {
    readQuestion(JSON.parse(introKey) as string[])
  }, [introKey, readQuestion])

  // The red cross for a wrong tap fades after a moment.
  useEffect(() => {
    if (!missMark) return
    const timer = window.setTimeout(() => setMissMark(null), 700)
    return () => window.clearTimeout(timer)
  }, [missMark])

  function find(problem: Problem) {
    if (showResult || found.includes(problem.id)) return
    const nowAll = found.length + 1 === total
    setFound((f) => [...f, problem.id])
    if (hint === problem.id) setHint(null)
    vibrate(15)
    readFeedback(
      nowAll
        ? `${problem.label}. ${problem.why} That's everything. Well done.`
        : `${problem.label}. ${problem.why}`,
    )
  }

  function miss(e: MouseEvent<SVGGElement>) {
    if (showResult) return
    const svg = svgRef.current
    const ctm = svg?.getScreenCTM()
    if (ctm) {
      const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse())
      setMissMark({ x: point.x, y: point.y, key: Date.now() })
    }
    setMisses((m) => m + 1)
    vibrate(30)
  }

  function showOne() {
    const next = missedProblems[0]
    if (!next) return
    setHint(next.id)
    setHintsUsed((h) => h + 1)
  }

  function finish() {
    setFinished(true)
    setHint(null)
    const missed = missedProblems.length
    readFeedback(
      missed === 0
        ? "That's everything. Well done."
        : `You missed ${missed}. ${missedProblems.map((p) => p.label).join('. ')}.`,
    )
  }

  function restart() {
    setFound([])
    setMisses(0)
    setHintsUsed(0)
    setHint(null)
    setMissMark(null)
    setFinished(false)
  }

  function onKey(e: KeyboardEvent, problem: Problem) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      find(problem)
    }
  }

  const foundProblems = found
    .map((id) => block.problems.find((p) => p.id === id))
    .filter((p): p is Problem => Boolean(p))
  const perfect = allFound && misses === 0 && hintsUsed === 0

  return (
    <section className="space-y-4">
      <div>
        <p className="text-sm font-bold text-oxblood">Spot the problem</p>
        <h2 className="font-display mt-1 text-xl text-oxblood">{block.title}</h2>
        <p className="mt-1 text-ink/80">{block.prompt}</p>
        {voice.supported && voice.enabled && voice.readQuestions && (
          <ReadAloudButton onClick={() => readQuestion(intro)} />
        )}
      </div>

      <figure className="overflow-hidden rounded-3xl border border-mist bg-white">
        <svg
          ref={svgRef}
          viewBox="0 0 680 380"
          role="group"
          aria-label={`${block.title}: tap the problems in the picture`}
          className="block h-auto w-full touch-manipulation select-none"
        >
          {/* Taps on the room itself are wrong taps */}
          <g onClick={miss}>
            <Back />
            {Front && <Front />}
          </g>

          {block.problems.map((problem) => {
            const isFound = found.includes(problem.id)
            const isMissed = showResult && !isFound
            const number = found.indexOf(problem.id) + 1
            return (
              <g key={problem.id}>
                <Prop id={problem.prop} x={problem.x} y={problem.y} scale={problem.scale} />

                {hint === problem.id && !isFound && (
                  <circle
                    cx={problem.x}
                    cy={problem.y}
                    r={HIT_RADIUS + 6}
                    fill="none"
                    stroke="#C9A13B"
                    strokeWidth="4"
                    strokeDasharray="10 8"
                    className="animate-pulse"
                  />
                )}

                {isFound && (
                  <g className="animate-pop" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                    <circle cx={problem.x} cy={problem.y} r={HIT_RADIUS} fill="none" stroke="#1F7A4D" strokeWidth="4" />
                    <circle cx={problem.x + HIT_RADIUS * 0.75} cy={problem.y - HIT_RADIUS * 0.75} r="13" fill="#1F7A4D" />
                    <text
                      x={problem.x + HIT_RADIUS * 0.75}
                      y={problem.y - HIT_RADIUS * 0.75 + 5}
                      textAnchor="middle"
                      fontSize="15"
                      fontWeight="700"
                      fill="#FFFFFF"
                    >
                      {number}
                    </text>
                  </g>
                )}

                {isMissed && (
                  <g className="animate-pop" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                    <circle
                      cx={problem.x}
                      cy={problem.y}
                      r={HIT_RADIUS}
                      fill="none"
                      stroke="#D3302F"
                      strokeWidth="4"
                      strokeDasharray="8 6"
                    />
                    <circle cx={problem.x + HIT_RADIUS * 0.75} cy={problem.y - HIT_RADIUS * 0.75} r="13" fill="#D3302F" />
                    <text
                      x={problem.x + HIT_RADIUS * 0.75}
                      y={problem.y - HIT_RADIUS * 0.75 + 5}
                      textAnchor="middle"
                      fontSize="16"
                      fontWeight="700"
                      fill="#FFFFFF"
                    >
                      !
                    </text>
                  </g>
                )}

                {/* The tap area, bigger than the drawing so fingers find it */}
                {!showResult && !isFound && (
                  <circle
                    cx={problem.x}
                    cy={problem.y}
                    r={HIT_RADIUS}
                    fill="transparent"
                    role="button"
                    tabIndex={0}
                    aria-label="Check this spot"
                    className="cursor-pointer outline-none focus-visible:stroke-oxblood focus-visible:stroke-[3]"
                    onClick={() => find(problem)}
                    onKeyDown={(e) => onKey(e, problem)}
                  />
                )}
              </g>
            )
          })}

          {missMark && (
            <g key={missMark.key} aria-hidden className="animate-pop" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
              <path
                d={`M${missMark.x - 9} ${missMark.y - 9} L${missMark.x + 9} ${missMark.y + 9} M${missMark.x + 9} ${missMark.y - 9} L${missMark.x - 9} ${missMark.y + 9}`}
                stroke="#D3302F"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>
          )}
        </svg>
      </figure>

      {!showResult && (
        <>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1" aria-live="polite">
            <p className="font-bold">Found: {found.length}</p>
            <p className={clsx('text-sm', misses > 0 ? 'font-bold text-alert' : 'text-ink/60')}>
              Wrong taps: {misses}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={finish}
              className={clsx(
                'gold-foil inline-flex min-h-12 items-center rounded-full px-6 font-bold text-oxblood-deep transition active:scale-[0.97]',
                focusRing,
              )}
            >
              I'm finished
            </button>
            {misses >= HINT_AFTER_MISSES && (
              <button
                type="button"
                onClick={showOne}
                className={clsx(
                  'inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-oxblood/20 px-4 text-sm font-bold text-oxblood transition active:scale-[0.97]',
                  focusRing,
                )}
              >
                <Eye aria-hidden className="size-4" />
                Show me one
              </button>
            )}
          </div>
        </>
      )}

      {foundProblems.length > 0 && (
        <ol className="space-y-2">
          {foundProblems.map((problem, i) => (
            <li key={problem.id} className="animate-rise flex gap-3 rounded-xl bg-success/5 p-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-success text-sm font-bold text-white">
                {i + 1}
              </span>
              <span>
                <span className="block font-bold">{problem.label}</span>
                <span className="block leading-relaxed text-ink/80">{problem.why}</span>
              </span>
            </li>
          ))}
        </ol>
      )}

      {showResult && (
        <div aria-live="polite" className="animate-rise space-y-3">
          {missedProblems.length > 0 && (
            <ul className="space-y-2">
              {missedProblems.map((problem) => (
                <li key={problem.id} className="flex gap-3 rounded-xl bg-alert/5 p-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-alert text-white">
                    <X aria-hidden className="size-4" strokeWidth={3} />
                  </span>
                  <span>
                    <span className="block font-bold">Missed: {problem.label}</span>
                    <span className="block leading-relaxed text-ink/80">{problem.why}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}

          <div className={clsx('rounded-2xl p-5', missedProblems.length === 0 ? 'bg-success/10' : 'bg-alert/10')}>
            <p
              className={clsx(
                'flex items-center gap-2 text-lg font-bold',
                missedProblems.length === 0 ? 'text-success' : 'text-alert',
              )}
            >
              <span
                className={clsx(
                  'grid size-7 place-items-center rounded-full text-white',
                  missedProblems.length === 0 ? 'bg-success' : 'bg-alert',
                )}
              >
                {missedProblems.length === 0 ? (
                  <Check aria-hidden className="size-4" strokeWidth={3} />
                ) : (
                  <X aria-hidden className="size-4" strokeWidth={3} />
                )}
              </span>
              {perfect
                ? 'Perfect inspection'
                : missedProblems.length === 0
                  ? `You found all ${total}`
                  : `You found ${found.length} of ${total}`}
            </p>
            <p className="mt-1 text-ink/80">
              {perfect
                ? 'Every problem found, with no wrong taps and no hints. Sharp eyes.'
                : `${misses} wrong ${misses === 1 ? 'tap' : 'taps'}, ${hintsUsed} ${hintsUsed === 1 ? 'hint' : 'hints'}.`}
              {missedProblems.length > 0 && ' A guest would have noticed what you missed. Try again and look closer.'}
            </p>
            <button
              type="button"
              onClick={restart}
              className={clsx(
                'mt-3 inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-oxblood/20 bg-white px-5 font-bold text-oxblood transition active:scale-[0.97]',
                focusRing,
              )}
            >
              <RotateCcw aria-hidden className="size-4" />
              Inspect again
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
