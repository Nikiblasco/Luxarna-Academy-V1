import { MAX_ATTEMPTS, PASS_MARK } from '../config/academy'
import type { Learner, QuizAttempt } from '../types/academy'
import type { QuizQuestion } from '../content/schema'

/** Correct answers needed to pass, e.g. 6 questions → 5 (75% rounded up). */
export function requiredCorrect(total: number): number {
  return Math.ceil(total * PASS_MARK)
}

export type QuizState = {
  attempts: QuizAttempt[]
  used: number
  left: number
  passed: boolean
  lockedOut: boolean
}

/** Attempts that count towards the limit: everything except those an admin cleared when unlocking the quiz. */
export function quizState(learner: Learner, moduleId: string): QuizState {
  const all = learner.quizAttempts[moduleId] ?? []
  const cleared = new Set(learner.quizResets[moduleId] ?? [])
  const attempts = all.filter((a) => !cleared.has(a.id))
  const passed = all.some((a) => a.passed)
  const left = Math.max(0, MAX_ATTEMPTS - attempts.length)
  return { attempts, used: attempts.length, left, passed, lockedOut: !passed && left === 0 }
}

/** Returns a shuffled copy (Fisher–Yates). */
export function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}
/** Shuffles a question's answers and moves correctIndex with them, so the right answer is never in a fixed place. */
export function shuffleOptions(question: QuizQuestion): QuizQuestion {
  const order = shuffle(question.options.map((_, i) => i))
  return {
    ...question,
    options: order.map((i) => question.options[i]),
    correctIndex: order.indexOf(question.correctIndex),
  }
}

/** A fresh attempt: questions in a new order, each with its answers in a new order. */
export function shuffleQuiz(questions: readonly QuizQuestion[]): QuizQuestion[] {
  return shuffle(questions).map(shuffleOptions)
}
