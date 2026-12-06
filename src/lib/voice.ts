import { useSyncExternalStore } from 'react'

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
 * Speaking status, shared by the whole app so any screen can show a pause button.
 * Pausing is done by stopping and remembering which sentence was playing, because
 * speechSynthesis.pause() does not work on many Android phones.
 */
export type SpeechStatus = 'idle' | 'speaking' | 'paused'

let status: SpeechStatus = 'idle'
/** Bumped on every new reading, pause or stop, so events from an old reading are ignored. */
let run = 0
let queue: string[] = []
let position = 0
const listeners = new Set<() => void>()

function setStatus(next: SpeechStatus): void {
  if (status === next) return
  status = next
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/** 'speaking', 'paused' or 'idle', kept up to date. */
export function useSpeechStatus(): SpeechStatus {
  return useSyncExternalStore(subscribe, () => status)
}

function speakLines(lines: string[], onStart?: () => void): void {
  const synth = window.speechSynthesis
  synth.cancel()
  const thisRun = ++run
  queue = lines
  position = 0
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
    utterance.onstart = () => {
      if (thisRun !== run) return
      position = i
      setStatus('speaking')
      if (i === 0) onStart?.()
    }
    if (i === lines.length - 1) {
      utterance.onend = () => {
        if (thisRun === run) setStatus('idle')
      }
    }
    utterance.onerror = () => {
      if (thisRun === run) setStatus('idle')
    }
    synth.speak(utterance)
  })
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
  speakLines(lines, onStart)
}

/** Speak one sentence, cutting off anything already being said. */
export function speak(text: string, onStart?: () => void): void {
  speakAll([text], onStart)
}

export function stopSpeaking(): void {
  if (!voiceSupported()) return
  run++
  queue = []
  window.speechSynthesis.cancel()
  setStatus('idle')
}

/** Pause the current reading. Resuming starts again from the sentence that was playing. */
export function pauseSpeaking(): void {
  if (!voiceSupported() || status !== 'speaking') return
  run++
  window.speechSynthesis.cancel()
  setStatus('paused')
}

export function resumeSpeaking(): void {
  if (!voiceSupported() || status !== 'paused') return
  const rest = queue.slice(position)
  if (rest.length === 0) {
    setStatus('idle')
    return
  }
  speakLines(rest)
  setStatus('speaking')
}

/** "A. Option one", "B. Option two"… matching the letters shown on screen. */
export function letteredOptions(options: string[]): string[] {
  return options.map((option, i) => `${String.fromCharCode(65 + i)}. ${option}`)
}