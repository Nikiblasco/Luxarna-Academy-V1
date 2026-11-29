/**
 * Things remembered only while the app stays open (sessionStorage).
 * Closing the app and opening it again starts a new session, so the welcome plays again.
 */

const WELCOMED_KEY = 'luxarna.welcomed'

export function hasBeenWelcomed(): boolean {
  try {
    return sessionStorage.getItem(WELCOMED_KEY) === '1'
  } catch {
    return false
  }
}

export function markWelcomed(): void {
  try {
    sessionStorage.setItem(WELCOMED_KEY, '1')
  } catch {
    // Storage blocked: the welcome may simply play again next time.
  }
}
/** Called on log-out, so the welcome plays again at the next log-in. */
export function clearWelcomed(): void {
  try {
    sessionStorage.removeItem(WELCOMED_KEY)
  } catch {
    // Storage blocked: nothing to clear.
  }
}