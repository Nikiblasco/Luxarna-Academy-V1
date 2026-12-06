import type { Block } from '../content/schema'

/** What the voice reads for each lesson slide. Practice situations read themselves (see LessonBlock). */

const CALLOUT_LABEL = { tip: 'Tip.', important: 'Important.', safety: 'Safety rule.' } as const

/** Adds a full stop so the voice pauses after a heading. */
function sentence(text: string): string {
  return /[.!?:]$/.test(text.trim()) ? text : `${text}.`
}

export function slideSpeech(block: Block): string[] {
  switch (block.type) {
    case 'text':
      return [block.text]
    case 'callout':
      return [block.title ? sentence(block.title) : CALLOUT_LABEL[block.tone], block.text]
    case 'checklist':
      return [...(block.title ? [sentence(block.title)] : []), ...block.items.map(sentence)]
    case 'steps':
      return [
        ...(block.title ? [sentence(block.title)] : []),
        ...block.steps.map((step, i) => `Step ${i + 1}. ${sentence(step)}`),
      ]
    case 'doDont':
      return ['Do.', ...block.do.map(sentence), "Don't.", ...block.dont.map(sentence)]
    case 'table':
      return [
        ...(block.title ? [sentence(block.title)] : []),
        ...block.rows.map((row) => row.map((cell, i) => `${block.columns[i]}: ${sentence(cell)}`).join(' ')),
      ]
    case 'picture':
      return [...(block.title ? [sentence(block.title)] : []), ...(block.text ? [block.text] : [])]
    case 'scenario':
    case 'branching':
    case 'order':
    case 'spot':
      return []
  }
}

export function endSpeech(nextTitle?: string): string[] {
  return ['End of the lesson.', nextTitle ? `Next: ${sentence(nextTitle)}` : 'This is the last lesson in this module.']
}