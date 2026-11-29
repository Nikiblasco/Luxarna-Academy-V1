import type { ModuleInput } from '../schema'

type BlockInput = ModuleInput['lessons'][number]['blocks'][number]

/**
 * A guest-room inspection. Positions use the 680 × 380 guest room drawing:
 * pillows 218–306 / 374–462 at y 212–252, desk top y 196 (x 0–150), mirror x 40–120 y 60–178,
 * floor from y 300, bed base ends at x 476, door from x 600.
 */
export default {
  type: 'spot',
  title: 'Is this room ready?',
  prompt:
    "A guest arrives in 10 minutes. Inspect the room like a supervisor and tap every problem. When you've checked everything, tap I'm finished.",
  place: 'guestRoom',
  problems: [
    {
      id: 'hair',
      prop: 'hair',
      x: 262,
      y: 226,
      scale: 0.6,
      label: 'Hair on the pillow',
      why: 'Guests notice a single hair before anything else. Check every pillow and change the case if needed.',
    },
    {
      id: 'stain',
      prop: 'stain',
      x: 340,
      y: 247,
      scale: 0.5,
      label: 'Mark on the duvet',
      why: 'Any mark on the bedding means it gets changed, however small.',
    },
    {
      id: 'cup',
      prop: 'cup',
      x: 112,
      y: 187,
      scale: 0.8,
      label: 'Used cup on the desk',
      why: 'Every used cup and glass is removed and replaced with clean ones.',
    },
    {
      id: 'smudge',
      prop: 'smudge',
      x: 96,
      y: 112,
      label: 'Smudge on the mirror',
      why: 'Mirrors and glass are wiped until there are no marks, even small ones.',
    },
    {
      id: 'tissue',
      prop: 'tissue',
      x: 506,
      y: 336,
      scale: 0.8,
      label: 'Tissue on the floor by the bed',
      why: 'Check the floor around and under the bed, not just the middle of the room.',
    },
    {
      id: 'bottle',
      prop: 'bottle',
      x: 72,
      y: 330,
      scale: 0.6,
      label: 'Bottle under the desk',
      why: 'Look under furniture for anything the last guest left behind.',
    },
    {
      id: 'sock',
      prop: 'sock',
      x: 578,
      y: 352,
      scale: 0.8,
      label: 'Sock left by the door',
      why: "Items left by the last guest go to your supervisor as lost property. Never throw them away.",
    },
  ],
} satisfies BlockInput
