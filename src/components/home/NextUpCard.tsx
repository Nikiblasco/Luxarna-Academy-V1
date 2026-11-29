import { Link } from 'react-router'
import clsx from 'clsx'
import type { ModuleWithStatus } from '../../types/academy'
import { modulePath } from '../../lib/paths'
import { enterProps } from '../../lib/motion'

type Props = {
  module: ModuleWithStatus
  /** Entrance delay in ms; leave out for no entrance animation. */
  enterDelay?: number
}

export default function NextUpCard({ module, enterDelay }: Props) {
  const enter = enterProps(enterDelay)

  return (
    <Link
      to={modulePath(module.trackId, module.id)}
      style={enter.style}
      className={clsx(
        'block rounded-2xl border border-mist bg-white p-5 transition hover:border-oxblood/30 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxblood md:p-6',
        enter.className,
      )}
    >
      <p className="text-sm text-ink/70">Next up</p>
      <h2 className="font-display mt-1 text-xl text-oxblood md:text-2xl">
        Module {module.number}: {module.title}
      </h2>
      <p className="mt-2 text-ink/80">{module.summary}</p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm text-ink/70">
          {module.lessonCount} lessons, about {module.minutes} minutes
        </span>
        <span className="lacquer inline-flex min-h-11 items-center rounded-full px-5 font-bold text-gold-light">
          Start module {module.number}
        </span>
      </div>
    </Link>
  )
}
