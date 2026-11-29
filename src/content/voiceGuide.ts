/**
 * Spoken instructions. They explain how to use the app, not the lesson content,
 * so they never need re-recording when a lesson changes.
 *
 * Today they are read by the phone's built-in voice. To switch to recorded or
 * AI-generated clips later, add an audio file per cue and play that instead.
 */

export type VoiceCue =
  | 'lessonStart'
  | 'checklist'
  | 'steps'
  | 'doDont'
  | 'scenario'
  | 'safety'
  | 'lessonEnd'
  | 'quizIntro'
  | 'quizQuestion'
  | 'quizPassed'
  | 'quizFailed'
  | 'quizLockedOut'

export const VOICE_GUIDE: Record<VoiceCue, string> = {
  lessonStart: 'Welcome to your lesson. Swipe, or tap Next, to move through the slides.',
  checklist: 'This is a checklist. Read each item. These are things you need to do.',
  steps: 'These steps happen in order. Read them from the top.',
  doDont: 'The green side shows what to do. The red side shows what not to do.',
  scenario: 'Here is a situation. Listen, then tap the answer you think is right.',
  safety: 'This is a safety rule. Please read it carefully.',
  lessonEnd: 'You reached the end of the lesson. Tap the gold button to mark it as read.',
  quizIntro: 'This is the module quiz. Read the rules, then tap Begin the quiz.',
  quizQuestion: 'Each question will be read to you. Tap the answer you think is right.',
  quizPassed: 'Well done. You passed, and you have earned your key.',
  quizFailed: 'Not this time. Review the lessons, then try again.',
  quizLockedOut: 'You have used all your attempts. Please ask your manager to reset your quiz.',
}

/** Spoken once each time the app is opened, on Home. */
export function welcomeMessage(firstName: string, nextModuleNumber?: number): string {
  const welcome = `Welcome to Luxarna Hotel and Spa Academy, ${firstName}.`
  if (nextModuleNumber === undefined) return `${welcome} You have completed all of your training. Well done.`
  return `${welcome} Start your training by pressing Start module ${nextModuleNumber}.`
}
