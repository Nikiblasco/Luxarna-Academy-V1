import { useCallback, useState } from 'react'
import { VOICE_GUIDE, type VoiceCue } from '../content/voiceGuide'
import { speak, speakAll, stopSpeaking, voiceSupported } from '../lib/voice'

/**
 * Voice guide settings live on the device (not in the learner's progress):
 * whether the voice is on, and which instructions this person has already heard.
 */

const ENABLED_KEY = 'luxarna.voiceGuide.enabled'
const HEARD_KEY = 'luxarna.voiceGuide.heard'
const READ_QUESTIONS_KEY = 'luxarna.voiceGuide.readQuestions'

function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Storage blocked (e.g. private window): settings just won't be remembered.
  }
}

function readHeard(): VoiceCue[] {
  try {
    const parsed: unknown = JSON.parse(readStorage(HEARD_KEY) ?? '[]')
    return Array.isArray(parsed) ? (parsed as VoiceCue[]) : []
  } catch {
    return []
  }
}

function markHeard(cue: VoiceCue): void {
  const heard = readHeard()
  if (!heard.includes(cue)) writeStorage(HEARD_KEY, JSON.stringify([...heard, cue]))
}

export function useVoiceGuide() {
  const supported = voiceSupported()
  const [enabled, setEnabledState] = useState(() => readStorage(ENABLED_KEY) !== 'off')
  const [readQuestions, setReadQuestionsState] = useState(() => readStorage(READ_QUESTIONS_KEY) !== 'off')

  const setEnabled = useCallback((on: boolean) => {
    writeStorage(ENABLED_KEY, on ? 'on' : 'off')
    setEnabledState(on)
    if (!on) stopSpeaking()
  }, [])

  /** Plays the first cue in the list that this person has not heard yet. Each instruction plays once. */
  const cueOnce = useCallback(
    (candidates: Array<VoiceCue | null>) => {
      if (!supported || !enabled) return
      const heard = readHeard()
      const cue = candidates.find((c): c is VoiceCue => c !== null && !heard.includes(c))
      // Marked as heard only once speech really starts, so an interrupted cue can play again.
      if (cue) speak(VOICE_GUIDE[cue], () => markHeard(cue))
    },
    [supported, enabled],
  )

  /** Plays a cue now (the 🔊 button, or quiz results), as long as the voice guide is on. */
  const say = useCallback(
    (cue: VoiceCue) => {
      if (!supported || !enabled) return
      speak(VOICE_GUIDE[cue], () => markHeard(cue))
    },
    [supported, enabled],
  )

  /** Speaks any sentence (e.g. the personal welcome), as long as the voice guide is on. */
  const sayText = useCallback(
    (text: string) => {
      if (!supported || !enabled) return
      speak(text)
    },
    [supported, enabled],
  )

  const setReadQuestions = useCallback((on: boolean) => {
    writeStorage(READ_QUESTIONS_KEY, on ? 'on' : 'off')
    setReadQuestionsState(on)
    if (!on) stopSpeaking()
  }, [])

  /**
   * Reads content aloud (a lesson slide, or a question and its lettered options), after the
   * first instruction in `leadCues` this person hasn't heard yet. With reading aloud switched
   * off, only that unheard instruction plays.
   */
  const readQuestion = useCallback(
    (parts: string[], leadCues: VoiceCue | null | Array<VoiceCue | null> = null) => {
      if (!supported || !enabled) return
      const heard = readHeard()
      const candidates = Array.isArray(leadCues) ? leadCues : [leadCues]
      const lead = candidates.find((c): c is VoiceCue => c !== null && !heard.includes(c)) ?? null
      const texts = [...(lead ? [VOICE_GUIDE[lead]] : []), ...(readQuestions ? parts : [])]
      if (texts.length === 0) return
      speakAll(texts, lead ? () => markHeard(lead) : undefined)
    },
    [supported, enabled, readQuestions],
  )

  /** Reads answer feedback ("Correct. …"), if question reading is on. */
  const readFeedback = useCallback(
    (text: string) => {
      if (!supported || !enabled || !readQuestions) return
      speak(text)
    },
    [supported, enabled, readQuestions],
  )

  const resetHeard = useCallback(() => writeStorage(HEARD_KEY, '[]'), [])

  return {
    supported,
    enabled,
    setEnabled,
    readQuestions,
    setReadQuestions,
    cueOnce,
    say,
    sayText,
    readQuestion,
    readFeedback,
    resetHeard,
  }
}
