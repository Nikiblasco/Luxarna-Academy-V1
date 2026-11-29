import { useId } from 'react'
import { Link } from 'react-router'
import { KeyRound, Lock } from 'lucide-react'
import clsx from 'clsx'
import type { ModuleWithStatus } from '../../types/academy'
import { modulePath } from '../../lib/paths'
import { ROOM_STAGGER_MS, enterProps } from '../../lib/motion'

type Props = {
  modules: ModuleWithStatus[]
  title: string
  subtitle: string
  /** Admin preview: open rooms say "Open" rather than "Up next". */
  preview?: boolean
  /** Entrance delay in ms; leave out for no entrance animation. Rooms follow one after another. */
  enterDelay?: number
}

export default function Corridor({ modules, title, subtitle, enterDelay, preview = false }: Props) {
  const headingId = useId()
  const heading = enterProps(enterDelay)
  const roomDelay = (i: number) => (enterDelay === undefined ? undefined : enterDelay + 120 + i * ROOM_STAGGER_MS)

  return (
    <section aria-labelledby={headingId}>
      <div className={heading.className} style={heading.style}>
        <h2 id={headingId} className="font-display text-2xl text-oxblood">
          {title}
        </h2>
        <p className="mt-1 text-sm text-ink/70">{subtitle}</p>
      </div>

      <ol className="relative mt-5 space-y-2">
        {/* The corridor line behind the room plates */}
        <span
          aria-hidden
          className={clsx('absolute top-6 bottom-6 left-9 w-px bg-mist', heading.className)}
          style={heading.style}
        />
        {modules.map((module, i) => {
          const enter = enterProps(roomDelay(i))
          return (
            <li key={module.id} className={clsx('relative', enter.className)} style={enter.style}>
              <RoomRow module={module} preview={preview} />
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function RoomRow({ module, preview }: { module: ModuleWithStatus; preview: boolean }) {
  const { status, number, title } = module

  const statusText =
    status === 'done'
      ? 'Passed'
      : status === 'current'
        ? preview
          ? 'Open'
          : 'Up next'
        : number === 1
          ? 'Opens after Core Standards'
          : `Opens after module ${number - 1}`

  const content = (
    <>
      <span
        className={clsx(
          'relative z-10 grid size-14 shrink-0 place-items-center rounded-xl',
          status === 'done' && 'gold-foil text-oxblood-deep',
          status === 'current' &&
            'lacquer font-display text-xl text-gold-light ring-2 ring-gold/60 ring-offset-2 ring-offset-porcelain',
          status === 'locked' && 'bg-mist text-ink/40',
        )}
      >
        {status === 'done' && <KeyRound aria-hidden className="size-6" strokeWidth={2} />}
        {status === 'current' && number}
        {status === 'locked' && <Lock aria-hidden className="size-5" />}
      </span>

      <span className="min-w-0">
        <span className={clsx('block font-bold', status === 'locked' ? 'text-ink/50' : 'text-ink')}>
          {number}. {title}
        </span>
        <span
          className={clsx(
            'block text-sm',
            status === 'done' && 'text-success',
            status === 'current' && 'text-oxblood',
            status === 'locked' && 'text-ink/50',
          )}
        >
          {statusText}
        </span>
      </span>
    </>
  )

  const rowClass = 'flex min-h-[4.5rem] items-center gap-4 rounded-2xl p-2 pr-4'

  if (status === 'locked') {
    return (
      <div className={rowClass} aria-disabled="true">
        {content}
      </div>
    )
  }

  return (
    <Link
      to={modulePath(module.trackId, module.id)}
      className={clsx(
        rowClass,
        'transition hover:bg-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxblood',
      )}
    >
      {content}
    </Link>
  )
}