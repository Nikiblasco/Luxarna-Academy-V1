export const LUXARNA_ID_PATTERN = /^LX-[A-Z0-9]{4}-[A-Z0-9]{2}$/

/** Accepts "lx7qm492", "LX 7QM4 92" or "LX-7QM4-92" and returns "LX-7QM4-92". */
export function normaliseLuxarnaId(input: string): string {
  const raw = input.toUpperCase().replace(/[^A-Z0-9]/g, '')
  if (raw.length === 8 && raw.startsWith('LX')) return `LX-${raw.slice(2, 6)}-${raw.slice(6)}`
  return input.toUpperCase().trim()
}