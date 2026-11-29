import clsx from 'clsx'

export const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxblood'

export const primaryButton = clsx(
  'gold-foil inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-bold text-oxblood-deep transition active:scale-[0.97] disabled:opacity-60 disabled:active:scale-100',
  focusRing,
)

export const secondaryButton = clsx(
  'inline-flex min-h-12 items-center justify-center rounded-full border-2 border-oxblood/25 px-6 font-bold text-oxblood transition hover:border-oxblood/45 active:scale-[0.97]',
  focusRing,
)

export const textLink = 'font-bold text-oxblood underline underline-offset-4'