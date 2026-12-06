import { useInbox } from '../lib/inbox'

/** The gold count on the Inbox icon. Hidden when there is nothing new. */
export default function InboxBadge() {
  const { unread } = useInbox()
  if (unread === 0) return null

  return (
    <span className="gold-foil absolute -top-1.5 -right-2.5 grid h-5 min-w-5 place-items-center rounded-full px-1 text-[11px] leading-none font-bold text-oxblood-deep ring-2 ring-oxblood">
      {unread > 9 ? '9+' : unread}
      <span className="sr-only"> new</span>
    </span>
  )
}