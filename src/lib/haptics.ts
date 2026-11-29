/** Short vibration on Android. Does nothing on iPhone or desktop, which don't support it. */
export function vibrate(pattern: number | number[]): void {
  if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
    navigator.vibrate(pattern)
  }
}