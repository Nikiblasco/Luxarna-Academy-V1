import { Link } from 'react-router'
import { DoorOpen, Lock } from 'lucide-react'
import clsx from 'clsx'
import type { RoleId } from '../../types/academy'
import { trackPath } from '../../lib/paths'
import { enterProps } from '../../lib/motion'

type Props = {
  roleId: RoleId
  roleLabel: string
  /** Core Standards modules still to pass. */
  remaining: number
  /** Entrance delay in ms; leave out for no entrance animation. */
  enterDelay?: number
}

export default function YourFloor({ roleId, roleLabel, remaining, enterDelay }: Props) {
  const unlocked = remaining === 0
  const Icon = unlocked ? DoorOpen : Lock
  const enter = enterProps(enterDelay)

  return (
    <section
      aria-labelledby="your-floor-title"
      style={enter.style}
      className={clsx('lacquer rounded-2xl p-6 text-porcelain', enter.className)}
    >
      <div className="flex items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-oxblood-deep/60 text-gold-light">
          <Icon aria-hidden className="size-6" />
        </span>
        <div>
          <h2 id="your-floor-title" className="font-display text-foil text-xl">
            Your floor: {roleLabel}
          </h2>
          <p className="mt-1 text-porcelain/85">
            {unlocked
              ? `Your ${roleLabel.toLowerCase()} training is open.`
              : `Pass ${remaining} more ${remaining === 1 ? 'module' : 'modules'} to open your ${roleLabel.toLowerCase()} training.`}
          </p>
        </div>
      </div>

      {unlocked && (
        <Link
          to={trackPath(roleId)}
          className="gold-foil mt-5 inline-flex min-h-12 items-center rounded-full px-6 font-bold text-oxblood-deep transition active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
        >
          Open your floor
        </Link>
      )}
    </section>
  )
}
