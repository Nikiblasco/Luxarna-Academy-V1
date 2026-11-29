/** Thin wrapper around the browser's built-in speech (Web Speech API). */

export function voiceSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window
}

/** Prefer a Nigerian English voice, then British, then any English voice the phone has. */
function pickVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices()
  const normalise = (lang: string) => lang.replace('_', '-').toLowerCase()
  for (const lang of ['en-ng', 'en-gb', 'en-za', 'en-us']) {
    const match = voices.find((v) => normalise(v.lang) === lang)
    if (match) return match
  }
  return voices.find((v) => normalise(v.lang).startsWith('en')) ?? null
}

/**
 * Speak several sentences one after another, cutting off anything already being said.
 * Each sentence is its own utterance: some phones stop reading very long single utterances.
 * onStart fires once speech actually begins.
 */
export function speakAll(texts: string[], onStart?: () => void): void {
  if (!voiceSupported()) return
  const lines = texts.map((t) => t.trim()).filter(Boolean)
  if (lines.length === 0) return

  const synth = window.speechSynthesis
  synth.cancel()
  const voice = pickVoice()

  lines.forEach((text, i) => {
    const utterance = new SpeechSynthesisUtterance(text)
    if (voice) {
      utterance.voice = voice
      utterance.lang = voice.lang
    } else {
      utterance.lang = 'en-GB'
    }
    utterance.rate = 0.95
    if (i === 0 && onStart) utterance.onstart = onStart
    synth.speak(utterance)
  })
}

/** Speak one sentence, cutting off anything already being said. */
export function speak(text: string, onStart?: () => void): void {
  speakAll([text], onStart)
}

export function stopSpeaking(): void {
  if (voiceSupported()) window.speechSynthesis.cancel()
}

/** "A. Option one", "B. Option two"… matching the letters shown on screen. */
export function letteredOptions(options: string[]): string[] {
  return options.map((option, i) => `${String.fromCharCode(65 + i)}. ${option}`)
}
