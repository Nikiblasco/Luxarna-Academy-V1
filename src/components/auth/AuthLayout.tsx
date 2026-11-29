import type { CSSProperties, ReactNode } from 'react'
import { KeyRound, WifiOff } from 'lucide-react'
import clsx from 'clsx'
import { useOnlineStatus } from '../../state/useOnlineStatus'

type Props = {
  /** Page name under the brand, e.g. "Log in". Leave out on the Welcome screen. */
  title?: string
  subtitle?: string
  children: ReactNode
  /** Links under the panel, e.g. "Already have an account? Log in". */
  footer?: ReactNode
  /** Welcome screen: larger brand, and children sit on the oxblood without a panel. */
  hero?: boolean
  /** Show a message when offline (for auth pages that need internet). */
  offlineMessage?: string
}

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` })

export default function AuthLayout({ title, subtitle, children, footer, hero = false, offlineMessage }: Props) {
  const isOnline = useOnlineStatus()
  // The brand is the page's main heading only when there is no page title.
  const Brand = title ? 'p' : 'h1'

  return (
    <div className="lacquer relative min-h-dvh overflow-hidden text-porcelain">
      {/* Art Deco sunburst and a double gold frame, like a hotel key-card folder */}
      <div aria-hidden className="sunburst pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[28px] border border-gold/30 md:inset-5" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-[18px] rounded-[23px] border border-gold/10 md:inset-[26px]"
      />

      <div
        className={clsx(
          'relative mx-auto flex min-h-dvh w-full max-w-md flex-col px-7 pb-[max(2.25rem,env(safe-area-inset-bottom))]',
          hero ? 'pt-[max(5.5rem,env(safe-area-inset-top))]' : 'pt-[max(3.25rem,env(safe-area-inset-top))]',
        )}
      >
        <header className="flex flex-col items-center text-center">
          <Crest large={hero} />
          <Brand
            className={clsx('font-display text-foil animate-rise', hero ? 'mt-7 text-6xl' : 'mt-5 text-4xl')}
            style={delay(80)}
          >
            Luxarna
          </Brand>
          <p className="animate-rise mt-1 text-gold-light" style={delay(160)}>
            Hotel &amp; Spa Academy
          </p>
          <Divider className="animate-rise mt-6" style={delay(240)} />

          {title && (
            <h1 className="font-display animate-rise mt-6 text-3xl text-porcelain" style={delay(300)}>
              {title}
            </h1>
          )}
          {subtitle && (
            <p className="animate-rise mt-2 max-w-xs text-porcelain/75" style={delay(340)}>
              {subtitle}
            </p>
          )}
        </header>

        {/* Pushed to the bottom of the screen, where thumbs reach */}
        <div className="mt-auto pt-10">
          {hero ? (
            children
          ) : (
            <div className="animate-sheet rounded-[24px] bg-porcelain p-6 text-ink shadow-2xl shadow-black/40 md:p-8">
              {!isOnline && offlineMessage && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="mb-6 flex items-start gap-3 rounded-xl border border-alert/30 bg-alert/10 p-4 text-alert"
                >
                  <WifiOff aria-hidden className="size-5 shrink-0 mt-0.5" />
                  <p className="text-sm">{offlineMessage}</p>
                </div>
              )}
              {children}
            </div>
          )}
          {footer && <div className="mt-6 space-y-2 text-center text-porcelain/85">{footer}</div>}
        </div>
      </div>
    </div>
  )
}

function Crest({ large }: { large: boolean }) {
  return (
    <span
      className={clsx(
        'gold-foil key-shine animate-pop grid place-items-center rounded-full p-[2px] shadow-lg shadow-black/30',
        large ? 'size-24' : 'size-16',
      )}
    >
      <span className="lacquer grid size-full place-items-center rounded-full">
        <KeyRound aria-hidden className={clsx('text-gold-light', large ? 'size-10' : 'size-7')} />
      </span>
    </span>
  )
}

function Divider({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div aria-hidden className={clsx('flex items-center gap-3', className)} style={style}>
      <span className="h-px w-14 bg-linear-to-r from-transparent to-gold/80" />
      <span className="size-1.5 rotate-45 bg-gold-light" />
      <span className="h-px w-14 bg-linear-to-l from-transparent to-gold/80" />
    </div>
  )
}