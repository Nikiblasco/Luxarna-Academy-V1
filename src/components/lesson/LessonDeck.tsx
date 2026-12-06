import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from 'react'
import { Check, ChevronLeft, ChevronRight, Pause, Play, Volume2 } from 'lucide-react'
import clsx from 'clsx'
import type { Block, Lesson } from '../../content/schema'
import type { VoiceCue } from '../../content/voiceGuide'
import { pauseSpeaking, resumeSpeaking, stopSpeaking, useSpeechStatus } from '../../lib/voice'
import { endSpeech, slideSpeech } from '../../lib/slideSpeech'
import { useVoiceGuide } from '../../state/useVoiceGuide'
import LessonBlock from './LessonBlock'

/** A lesson played as slides: one content block per slide, then an end slide. */

type Slide = { kind: 'block'; block: Block } | { kind: 'end' }

type Props = {
  lesson: Lesson
  nextTitle?: string
  finishLabel: string
  onFinish: () => void
}

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxblood'
const SWIPE_DISTANCE = 60

/** Practice situations draw their own card and read themselves aloud. */
const SELF_READING: Block['type'][] = ['scenario', 'branching', 'order', 'spot']
/** Pictures draw their own (sometimes glowing) card, but the deck still reads them. */
const OWN_CARD: Block['type'][] = [...SELF_READING, 'picture']

/** The instruction that belongs to a slide, if any. */
function slideCue(slide: Slide): VoiceCue | null {
  if (slide.kind === 'end') return 'lessonEnd'
  switch (slide.block.type) {
    case 'checklist':
      return 'checklist'
    case 'steps':
      return 'steps'
    case 'doDont':
      return 'doDont'
    case 'scenario':
      return null // the practice situation plays its own instruction and reads itself aloud
    case 'callout':
      return slide.block.tone === 'safety' ? 'safety' : null
    default:
      return null
  }
}

export default function LessonDeck({ lesson, nextTitle, finishLabel, onFinish }: Props) {
  const slides = useMemo<Slide[]>(
    () => [...lesson.blocks.map((block): Slide => ({ kind: 'block', block })), { kind: 'end' }],
    [lesson],
  )
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState<'next' | 'back'>('next')
  const pointerStart = useRef<{ x: number; y: number } | null>(null)
  const voice = useVoiceGuide()
  const { readQuestion } = voice
  const speech = useSpeechStatus()

  const slide = slides[index]
  const isLast = index === slides.length - 1
  const cue = slideCue(slide)
  const selfReading = slide.kind === 'block' && SELF_READING.includes(slide.block.type)
  const ownCard = slide.kind === 'block' && OWN_CARD.includes(slide.block.type)

  // What the voice reads on this slide: the lesson title first, then the slide itself.
  const spoken = useMemo(() => {
    const parts = slide.kind === 'end' ? endSpeech(nextTitle) : slideSpeech(slide.block)
    return index === 0 ? [`${lesson.title}.`, ...parts] : parts
  }, [slide, index, nextTitle, lesson.title])
  const speechKey = JSON.stringify(spoken)

  const go = useCallback(
    (delta: 1 | -1) => {
      const target = index + delta
      if (target < 0 || target >= slides.length) return
      stopSpeaking() // a paused reading belongs to the old slide
      setDirection(delta > 0 ? 'next' : 'back')
      setIndex(target)
      window.scrollTo({ top: 0 })
    },
    [index, slides.length],
  )

  // Each slide is read aloud, after its instruction the first time this person meets that kind of slide.
  useEffect(() => {
    if (selfReading) return
    readQuestion(JSON.parse(speechKey) as string[], [index === 0 ? 'lessonStart' : null, cue])
  }, [index, cue, selfReading, speechKey, readQuestion])

  // Stop talking when the learner leaves the lesson.
  useEffect(() => stopSpeaking, [])

  // Arrow keys on a keyboard (desktop, tablets with keyboards).
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go])

  function onPointerDown(e: PointerEvent) {
    pointerStart.current = { x: e.clientX, y: e.clientY }
  }

  function onPointerUp(e: PointerEvent) {
    const start = pointerStart.current
    pointerStart.current = null
    if (!start) return
    const dx = e.clientX - start.x
    const dy = e.clientY - start.y
    // A clear sideways swipe, not a scroll or a tap.
    if (Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1)
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-6 md:px-10 md:py-8">
      <div
        className="overflow-hidden"
        style={{ touchAction: 'pan-y' }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (pointerStart.current = null)}
      >
        <div
          key={index}
          className={clsx(
            'flex min-h-[48dvh] flex-col justify-center',
            direction === 'next' ? 'animate-slide-next' : 'animate-slide-back',
            !ownCard && 'rounded-3xl border border-mist bg-white p-6 md:p-8',
          )}
        >
          {slide.kind === 'block' ? (
            <LessonBlock block={slide.block} />
          ) : (
            <EndSlide nextTitle={nextTitle} finishLabel={finishLabel} onFinish={onFinish} />
          )}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Slide {index + 1} of {slides.length}
      </p>

      <div className="mt-5 flex items-center gap-3">
        <button
          type="button"
          onClick={() => go(-1)}
          disabled={index === 0}
          aria-label="Previous slide"
          className={clsx(
            'grid size-12 shrink-0 place-items-center rounded-full border-2 border-oxblood/20 text-oxblood transition active:scale-95 disabled:opacity-30 disabled:active:scale-100',
            focusRing,
          )}
        >
          <ChevronLeft aria-hidden className="size-6" />
        </button>

        <div aria-hidden className="flex flex-1 flex-wrap items-center justify-center gap-1.5">
          {slides.map((_, i) => (
            <span
              key={i}
              className={clsx(
                'h-2 rounded-full transition-all duration-300',
                i === index ? 'gold-foil w-6' : i < index ? 'w-2 bg-oxblood/50' : 'w-2 bg-mist',
              )}
            />
          ))}
        </div>

        {voice.supported && voice.enabled && (speech !== 'idle' || (!selfReading && (voice.readQuestions || cue))) && (
          <button
            type="button"
            onClick={() => {
              if (speech === 'speaking') pauseSpeaking()
              else if (speech === 'paused') resumeSpeaking()
              else if (voice.readQuestions) readQuestion(spoken)
              else if (cue) voice.say(cue)
            }}
            aria-label={
              speech === 'speaking' ? 'Pause the voice' : speech === 'paused' ? 'Carry on reading' : 'Read this slide aloud'
            }
            className={clsx(
              'grid size-12 shrink-0 place-items-center rounded-full border-2 transition active:scale-95',
              speech === 'paused' ? 'gold-foil border-transparent text-oxblood-deep' : 'border-oxblood/20 text-oxblood',
              focusRing,
            )}
          >
            {speech === 'speaking' ? (
              <Pause aria-hidden className="size-5" />
            ) : speech === 'paused' ? (
              <Play aria-hidden className="size-5" />
            ) : (
              <Volume2 aria-hidden className="size-5" />
            )}
          </button>
        )}

        {!isLast && (
          <button
            type="button"
            onClick={() => go(1)}
            className={clsx(
              'gold-foil inline-flex min-h-12 shrink-0 items-center gap-1 rounded-full pr-4 pl-5 font-bold text-oxblood-deep transition active:scale-[0.97]',
              focusRing,
            )}
          >
            Next
            <ChevronRight aria-hidden className="size-5" />
          </button>
        )}
      </div>
    </div>
  )
}

function EndSlide({ nextTitle, finishLabel, onFinish }: Omit<Props, 'lesson'>) {
  return (
    <div className="flex flex-col items-center text-center">
      <span className="gold-foil animate-pop grid size-16 place-items-center rounded-2xl text-oxblood-deep">
        <Check aria-hidden className="size-8" strokeWidth={3} />
      </span>
      <h2 className="font-display mt-5 text-2xl text-oxblood">End of the lesson</h2>
      <p className="mt-2 text-ink/80">{nextTitle ? `Next: ${nextTitle}` : 'This is the last lesson in this module.'}</p>
      <button
        type="button"
        onClick={onFinish}
        className={clsx(
          'gold-foil mt-6 inline-flex min-h-12 items-center justify-center rounded-full px-6 font-bold text-oxblood-deep transition active:scale-[0.97]',
          focusRing,
        )}
      >
        {finishLabel}
      </button>
    </div>
  )
}