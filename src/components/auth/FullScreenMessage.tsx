import type { ReactNode } from 'react'
import { KeyRound } from 'lucide-react'
import clsx from 'clsx'

type Props = {
  title: string
  text?: string
  /** Shows a gently pulsing key while something loads. */
  busy?: boolean
  children?: ReactNode
}

export default function FullScreenMessage({ title, text, busy = false, children }: Props) {
  return (
    <div
      role={busy ? 'status' : undefined}
      aria-live="polite"
      className="lacquer fixed inset-0 flex flex-col items-center justify-center gap-4 px-8 text-center text-porcelain"
    >
              <div aria-hidden className="sunburst pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[28px] border border-gold/30 md:inset-5" />s
      <span
        className={clsx(
          'gold-foil grid size-16 place-items-center rounded-2xl text-oxblood-deep',
          busy && 'animate-pulse',
        )}
      >
        <KeyRound aria-hidden className="size-8" />
      </span>
      <h1 className="font-display text-foil text-2xl">{title}</h1>
      {text && <p className="max-w-sm text-porcelain/85">{text}</p>}
      {children}
    </div>
  )
}