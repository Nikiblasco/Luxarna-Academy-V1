import { lazy, Suspense } from 'react'
import { NavLink, Outlet, ScrollRestoration } from 'react-router'
import clsx from 'clsx'
import { navItemsFor } from './navItems'
import { useAuth } from '../state/authContext'
import { useOnlineStatus } from '../state/useOnlineStatus'

// Loaded separately, so the training content isn't part of the first download.
const InboxBadge = lazy(() => import('./InboxBadge'))

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light'

export default function AppShell() {
  const { profile } = useAuth()
  const navItems = navItemsFor(profile?.role === 'admin')
  const isOnline = useOnlineStatus()

  return (
    <div className="min-h-dvh md:flex">
      {/* Side rail: tablet (icons) and desktop (icons + labels) */}
      <nav
        aria-label="Main"
        className="lacquer hidden md:sticky md:top-0 md:flex md:h-dvh md:w-24 md:shrink-0 md:flex-col md:gap-2 md:px-3 md:py-8 lg:w-64"
      >
        <p className="font-display text-foil hidden px-3 pb-6 text-xl lg:block">
          Luxarna Academy
        </p>
        <p aria-hidden="true" className="font-display text-foil pb-6 text-center text-2xl lg:hidden">
          LA
        </p>

        {navItems.map(({ to, label, icon: Icon, badge }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              clsx(
                'flex min-h-12 items-center rounded-xl px-3 py-2 transition active:scale-[0.97]',
                'md:flex-col md:justify-center md:gap-1 lg:flex-row lg:justify-start lg:gap-3',
                isActive
                  ? 'bg-oxblood-deep/60 text-gold-light'
                  : 'text-porcelain/75 hover:bg-white/5 hover:text-porcelain',
                focusRing,
              )
            }
          >
            {({ isActive }) => (
              <>
                <span className="relative shrink-0">
                  <Icon aria-hidden className="size-6" strokeWidth={isActive ? 2.25 : 1.75} />
                  {badge === 'inbox' && (
                    <Suspense fallback={null}>
                      <InboxBadge />
                    </Suspense>
                  )}
                </span>
                <span className="text-xs lg:text-base">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Page content: bottom padding keeps it clear of the phone bar */}
      <main className="flex-1 pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
        {!isOnline && (
          <div
            role="status"
            aria-live="polite"
            className="lacquer fixed top-0 left-0 right-0 z-30 border-b border-gold/30 px-4 py-2 md:static md:border-0 md:bg-transparent md:p-0 flex items-center justify-center gap-2"
          >
            <span className="gold-foil grid size-5 place-items-center rounded-full" aria-hidden>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M1 1l22 22" />
                <path d="M16.72 11.06A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M5 12.54a10.94 10.94 0 0 1 5.94-5.06" />
                <path d="M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
              </svg>
            </span>
            <p className="text-porcelain text-sm text-center">
              You&apos;re offline. Your progress is saved on this phone and will sync when you&apos;re back online.
            </p>
          </div>
        )}
        <Outlet />
        <ScrollRestoration />
      </main>

      {/* Bottom bar: phones */}
      <nav
        aria-label="Main"
        className="lacquer fixed inset-x-0 bottom-0 z-40 pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <ul className={navItems.length === 4 ? 'grid grid-cols-4' : 'grid grid-cols-3'}>
          {navItems.map(({ to, label, icon: Icon, badge }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  clsx(
                    'relative flex h-[4.5rem] flex-col items-center justify-center gap-1 transition active:scale-95',
                    isActive ? 'text-gold-light' : 'text-porcelain/70',
                    focusRing,
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <span aria-hidden className="gold-foil absolute top-0 h-1 w-10 rounded-b-full" />
                    )}
                    <span className="relative">
                      <Icon aria-hidden className="size-6" strokeWidth={isActive ? 2.25 : 1.75} />
                      {badge === 'inbox' && (
                        <Suspense fallback={null}>
                          <InboxBadge />
                        </Suspense>
                      )}
                    </span>
                    <span className="text-xs">{label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}