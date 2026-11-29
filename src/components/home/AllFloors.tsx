import { Link } from 'react-router'
import { Building2, ChevronRight } from 'lucide-react'
import clsx from 'clsx'
import { ROLE_LABELS } from '../../data/mockAcademy'
import { trackSummaries } from '../../content'
import { trackPath } from '../../lib/paths'
import { enterProps } from '../../lib/motion'
import type { RoleId } from '../../types/academy'

const ROLES = Object.keys(ROLE_LABELS) as RoleId[]

/** Admin Home: a link to every role's training. */
export default function AllFloors({ enterDelay }: { enterDelay?: number }) {
  const enter = enterProps(enterDelay)

  return (
    <section
      aria-labelledby="all-floors-title"
      style={enter.style}
      className={clsx('lacquer rounded-2xl p-6 text-porcelain', enter.className)}
    >
      <div className="flex items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-oxblood-deep/60 text-gold-light">
          <Building2 aria-hidden className="size-6" />
        </span>
        <div>
          <h2 id="all-floors-title" className="font-display text-foil text-xl">
            Every floor
          </h2>
          <p className="mt-1 text-porcelain/85">Preview any role's training. Nothing is locked for you.</p>
        </div>
      </div>

      <ul className="mt-5 divide-y divide-white/10">
        {ROLES.map((role) => {
          const count = trackSummaries(role).length
          return (
            <li key={role}>
              <Link
                to={trackPath(role)}
                className="-mx-2 flex min-h-14 items-center gap-3 rounded-lg px-2 transition hover:bg-white/5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-gold-light"
              >
                <span className="flex-1 font-bold">{ROLE_LABELS[role]}</span>
                <span className={clsx('text-sm', count ? 'text-gold-light' : 'text-porcelain/60')}>
                  {count ? `${count} ${count === 1 ? 'module' : 'modules'}` : 'Coming soon'}
                </span>
                <ChevronRight aria-hidden className="size-5 text-porcelain/60" />
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}