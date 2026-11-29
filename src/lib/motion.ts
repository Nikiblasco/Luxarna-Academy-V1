import type { CSSProperties } from 'react'

/**
 * Class and style for one block of the Home entrance: it slides in from the right
 * after `delay` milliseconds. With no delay, nothing animates (later visits to Home).
 */
export function enterProps(delay?: number): { className?: string; style?: CSSProperties } {
  if (delay === undefined) return {}
  return { className: 'animate-enter', style: { animationDelay: `${delay}ms` } }
}

/** Gap between one corridor room and the next during the entrance. */
export const ROOM_STAGGER_MS = 90
