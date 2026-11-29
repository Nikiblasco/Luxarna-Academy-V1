import { House, Search, UserRound, Users, type LucideIcon } from 'lucide-react'

export type NavItem = {
  to: string
  label: string
  icon: LucideIcon
}

const STAFF_ITEMS: NavItem[] = [
  { to: '/', label: 'Home', icon: House },
  { to: '/search', label: 'Search', icon: Search },
  { to: '/profile', label: 'Profile', icon: UserRound },
]

const ADMIN_ITEMS: NavItem[] = [
  { to: '/', label: 'Home', icon: House },
  { to: '/staff', label: 'Staff', icon: Users },
  { to: '/search', label: 'Search', icon: Search },
  { to: '/profile', label: 'Profile', icon: UserRound },
]

export function navItemsFor(isAdmin: boolean): NavItem[] {
  return isAdmin ? ADMIN_ITEMS : STAFF_ITEMS
}