import type { ModuleInput } from '../schema'

type BlockInput = ModuleInput['lessons'][number]['blocks'][number]

export default {
  type: 'order',
  title: 'The cleaning order',
  steps: [
    'Open the curtains and windows',
    'Strip the bed',
    'Empty the bins and remove rubbish',
    'Dust from top to bottom',
    'Clean the bathroom',
    'Make the bed with fresh linen',
    'Restock amenities and towels',
    'Vacuum or mop, finishing at the door',
  ],
  feedback:
    "Working in the same order every time means you never miss a step, and dust always falls on areas you haven't cleaned yet.",
} satisfies BlockInput