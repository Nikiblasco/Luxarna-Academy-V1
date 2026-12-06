import { Link } from 'react-router'
import { ChevronRight, Inbox } from 'lucide-react'
import clsx from 'clsx'
import { enterProps } from '../../lib/motion'

type Props = {
  count: number
  /** Entrance delay in ms; leave out for no entrance animation. */
  enterDelay?: number
}

/** Shown on Home while the inbox has something new to do. */
export default function InboxNotice({ count, enterDelay }: Props) {
  const enter = enterProps(enterDelay)

  return (
    <Link
      to="/inbox"
      style={enter.style}
      className={clsx(
        'lacquer flex items-center gap-4 rounded-2xl p-5 text-porcelain transition active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxblood',
        enter.className,
      )}
    >
      <span className="gold-foil grid size-11 shrink-0 place-items-center rounded-xl text-oxblood-deep">
        <Inbox aria-hidden className="size-6" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-display text-lg text-gold-light">
          {count === 1 ? 'Something new in your training' : `${count} new things in your training`}
        </p>
        <p className="mt-0.5 text-sm text-porcelain/80">Management added to your training. Open your inbox to see what to do.</p>
      </div>
      <ChevronRight aria-hidden className="size-6 shrink-0 text-gold-light" />
    </Link>
  )
}