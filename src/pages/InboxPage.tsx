import { Link } from 'react-router'
import { BookOpen, CheckCircle2, Film, Inbox, Sparkles } from 'lucide-react'
import clsx from 'clsx'
import { focusRing } from '../lib/ui'
import { useInbox, type InboxItem } from '../lib/inbox'
import { trackLabel } from '../lib/progress'
import { useLearner } from '../state/learnerContext'

function formatDate(date: string): string {
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

function kindLabel(item: InboxItem): string {
  if (item.kind === 'module') return 'New module'
  if (item.kind === 'video') return item.change === 'updated' ? 'Updated video' : 'New video'
  return item.change === 'new' ? 'New lesson' : 'Updated lesson'
}

export default function InboxPage() {
  const { learner } = useLearner()
  const { items } = useInbox()
  const todo = items.filter((item) => !item.done)
  const done = items.filter((item) => item.done)

  return (
    <section className="mx-auto max-w-3xl px-6 py-10 md:px-10">
      <h1 className="font-display text-3xl text-oxblood">Inbox</h1>

      {learner.isAdmin ? (
        <>
          <p className="mt-2 max-w-prose text-ink/80">
            Every update sent to staff. Each person only sees the ones for their role, once they have already passed
            that part of their training.
          </p>
          <ul className="mt-6 space-y-3">
            {items.map((item) => (
              <InboxCard key={item.id} item={item} />
            ))}
          </ul>
        </>
      ) : (
        <>
          <p className="mt-2 max-w-prose text-ink/80">
            New lessons and modules added to your training. Complete each one to clear it.
          </p>

          {todo.length === 0 ? (
            <div className="mt-6 flex items-start gap-4 rounded-2xl border border-mist bg-white p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-mist text-oxblood">
                <Inbox aria-hidden className="size-6" />
              </span>
              <div>
                <p className="font-bold">You're all caught up</p>
                <p className="mt-1 text-ink/80">When management adds something new for your role, it will appear here.</p>
              </div>
            </div>
          ) : (
            <ul className="mt-6 space-y-3">
              {todo.map((item) => (
                <InboxCard key={item.id} item={item} />
              ))}
            </ul>
          )}

          {done.length > 0 && (
            <>
              <h2 className="font-display mt-10 text-xl text-oxblood">Done</h2>
              <ul className="mt-3 space-y-3">
                {done.map((item) => (
                  <InboxCard key={item.id} item={item} />
                ))}
              </ul>
            </>
          )}
        </>
      )}
    </section>
  )
}

function InboxCard({ item }: { item: InboxItem }) {
  const Icon = item.done
    ? CheckCircle2
    : item.kind === 'module'
      ? Sparkles
      : item.kind === 'video'
        ? Film
        : BookOpen
  const action =
    item.kind === 'module' ? 'Start the module' : item.kind === 'video' ? 'Watch the video' : 'Open the lesson'

  return (
    <li>
      <Link
        to={item.to}
        className={clsx(
          'flex gap-4 rounded-2xl border bg-white p-5 transition active:scale-[0.98]',
          item.done ? 'border-mist opacity-75' : 'border-gold/70 hover:border-oxblood/30',
          focusRing,
        )}
      >
        <span
          className={clsx(
            'grid size-11 shrink-0 place-items-center rounded-xl',
            item.done ? 'bg-success/10 text-success' : 'gold-foil text-oxblood-deep',
          )}
        >
          <Icon aria-hidden className="size-6" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm text-ink/70">
            {kindLabel(item)}, {trackLabel(item.trackId)}, {formatDate(item.date)}
          </p>
          <h2 className="font-display mt-1 text-xl text-oxblood">{item.title}</h2>
          <p className="mt-1 leading-relaxed text-ink/80">{item.message}</p>
          <p className="mt-2 text-sm text-ink/70">
            Module {item.moduleNumber}: {item.moduleTitle}
            {item.lessonTitle ? `, lesson "${item.lessonTitle}"` : ''}
          </p>
          {!item.done && (
            <span className="lacquer mt-4 inline-flex min-h-11 items-center rounded-full px-5 font-bold text-gold-light">
              {action}
            </span>
          )}
        </div>
      </Link>
    </li>
  )
}