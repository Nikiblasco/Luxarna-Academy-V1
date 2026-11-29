import clsx from 'clsx'
import { greeting } from '../../lib/progress'
import { enterProps } from '../../lib/motion'

type Props = {
  firstName: string
  roleLabel: string
  doneCount: number
  total: number
  /** Play the entrance (first Home visit after opening the app). */
  animate?: boolean
}

export default function HomeHeader({ firstName, roleLabel, doneCount, total, animate = false }: Props) {
  const percent = Math.round((doneCount / total) * 100)
  const title = enterProps(animate ? 0 : undefined)
  const role = enterProps(animate ? 90 : undefined)
  const progress = enterProps(animate ? 180 : undefined)

  return (
    <header className="lacquer text-porcelain">
      <div className="mx-auto max-w-6xl overflow-hidden px-6 pt-10 pb-8 md:px-10 md:pt-14">
        <h1 className={clsx('font-display text-foil text-3xl md:text-4xl', title.className)} style={title.style}>
          {greeting()}, {firstName}
        </h1>
        <p className={clsx('mt-1 text-porcelain/80', role.className)} style={role.style}>
          {roleLabel}
        </p>

        <div className={clsx('mt-6 max-w-md', progress.className)} style={progress.style}>
          <div
            role="progressbar"
            aria-label="Core Standards progress"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={doneCount}
            className="h-2.5 rounded-full bg-oxblood-deep/60"
          >
            <div
              className={clsx(
                'gold-foil h-full origin-left rounded-full transition-[width] duration-700 ease-out',
                animate && 'animate-grow',
              )}
              style={{ width: `${percent}%`, animationDelay: animate ? '450ms' : undefined }}
            />
          </div>
          <p className="mt-2 text-sm text-gold-light">
            {doneCount} of {total} Core Standards modules passed
          </p>
        </div>
      </div>
    </header>
  )
}
