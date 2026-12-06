import { House, Inbox, UserRound, Users, type LucideIcon } from 'lucide-react'

export type NavItem = {
  to: string
  label: string
  icon: LucideIcon
  /** Shows the count of new training on this item. */
  badge?: 'inbox'
}

const STAFF_ITEMS: NavItem[] = [
  { to: '/', label: 'Home', icon: House },
  { to: '/inbox', label: 'Inbox', icon: Inbox, badge: 'inbox' },
  { to: '/profile', label: 'Profile', icon: UserRound },
]

const ADMIN_ITEMS: NavItem[] = [
  { to: '/', label: 'Home', icon: House },
  { to: '/staff', label: 'Staff', icon: Users },
  { to: '/inbox', label: 'Inbox', icon: Inbox, badge: 'inbox' },
  { to: '/profile', label: 'Profile', icon: UserRound },
]

export function navItemsFor(isAdmin: boolean): NavItem[] {
  return isAdmin ? ADMIN_ITEMS : STAFF_ITEMS
}