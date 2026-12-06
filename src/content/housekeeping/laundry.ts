import type { ModuleInput } from '../schema'

/**
 * DRAFT written by Claude from management's notes: sunning pillows, washing pillows regularly,
 * ironing bedsheets and treating stains before washing. Management to review.
 */
export default {
  id: 'hk-laundry',
  number: 4,
  title: 'Laundry',
  summary: 'Treating stains, caring for pillows, and washing and ironing linen so every bed looks and smells fresh.',
  status: 'draft',
  lessons: [
    {
      id: 'stains',
      title: 'Treat stains before washing',
      minutes: 4,
      blocks: [
        {
          type: 'text',
          text: 'A stain that goes into the wash untreated often comes out permanent. Treat every stain first, and the linen lasts longer and stays white.',
        },
        {
          type: 'steps',
          title: 'Treating a stain',
          steps: [
            'Check every sheet, pillowcase and towel for stains as you sort the dirty linen.',
            'Treat the stain as soon as possible. Fresh stains come out far more easily.',
            'Blot the stain with a clean cloth. Do not rub, because rubbing spreads it and pushes it deeper.',
            'Rinse it from the back of the fabric with cold water. Hot water can set some stains, like blood.',
            'Apply stain remover or detergent to the stain and leave it to work before washing.',
            'After washing, check the stain is gone before drying or ironing. Heat makes a stain permanent.',
          ],
        },
        {
          type: 'callout',
          tone: 'safety',
          title: 'Blood and body fluids',
          text: 'Wear gloves, keep the item in a separate bag away from other linen, and tell your supervisor.',
        },
        {
          type: 'scenario',
          situation: 'You take a washed sheet out of the machine and the stain is still faintly there.',
          question: 'What do you do?',
          options: [
            {
              text: 'Dry and iron it. The heat will help the stain fade.',
              correct: false,
              feedback: 'Heat sets a stain so it never comes out. Never dry or iron a stained item.',
            },
            {
              text: 'Treat the stain again and wash it again before drying.',
              correct: true,
              feedback: 'Right. Only dry and iron linen once the stain is completely gone.',
            },
            {
              text: 'Fold it so the stain is hidden and put it on the shelf.',
              correct: false,
              feedback: 'A guest will find it. Stained linen never goes back into use.',
            },
          ],
        },
      ],
    },
    {
      id: 'pillows',
      title: 'Caring for pillows',
      minutes: 3,
      blocks: [
        {
          type: 'text',
          text: 'Pillows soak up sweat and moisture every night. Without care they start to smell, and a guest notices that straight away.',
        },
        {
          type: 'checklist',
          title: 'Sunning pillows to stop smells',
          items: [
            'Put pillows out in direct sunlight to dry them out and keep them fresh',
            'Turn them over halfway, so both sides get the sun',
            'Keep them off the ground, on a clean line or rack',
            'Bring them in before the evening or before it rains',
          ],
        },
        {
          type: 'checklist',
          title: 'Washing pillows',
          items: [
            'Wash pillows regularly, on the schedule your supervisor gives you',
            'Check the care label first and use a gentle wash',
            'Dry them completely. A damp pillow quickly smells and can grow mould',
            'Shake and fluff them before they go back on a bed',
          ],
        },
        {
          type: 'callout',
          tone: 'tip',
          text: 'Smell a pillow before you put a fresh case on it. If it does not smell fresh, swap it and send it to be sunned or washed.',
        },
      ],
    },
    {
      id: 'washing-ironing',
      title: 'Washing and ironing bedsheets',
      minutes: 4,
      blocks: [
        {
          type: 'doDont',
          do: [
            'Sort linen before washing: whites apart from colours, and guest linen apart from staff items',
            'Use the right amount of detergent, not extra',
            'Iron bedsheets so they are smooth and crisp on the bed',
            'Fold ironed linen neatly and store it on clean shelves',
          ],
          dont: [
            'Overload the machine. Linen will not come out clean',
            'Put linen away damp',
            'Store clean linen on the floor or next to dirty linen',
          ],
        },
        {
          type: 'steps',
          title: 'Ironing a bedsheet',
          steps: [
            'Check the sheet is clean and free of stains before you start.',
            'Set the iron to the right heat for the fabric, usually high for cotton.',
            'Iron while the sheet is slightly damp, or use steam, for a smooth finish.',
            'Work in long strokes, moving the sheet along the board as you go.',
            'Fold it neatly straight away so it stays smooth.',
          ],
        },
        {
          type: 'callout',
          tone: 'safety',
          title: 'Iron safety',
          text: 'Never leave a hot iron face down or unattended. Switch it off and unplug it when you finish, and report a damaged cable to your supervisor.',
        },
        {
          type: 'order',
          title: 'From dirty to ready',
          prompt: 'Put these laundry steps in the right order.',
          steps: [
            'Sort the dirty linen',
            'Treat any stains',
            'Wash',
            'Check the stains are gone',
            'Dry completely',
            'Iron',
            'Fold and store on a clean shelf',
          ],
          feedback: 'Stains are treated before washing and checked before drying, because heat sets them for good.',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'stain-when',
      prompt: 'When should you treat a stain on a bedsheet?',
      options: [
        'After washing, if it is still there',
        'Before washing, as soon as possible',
        'While ironing',
        'Only if a guest complains',
      ],
      correctIndex: 1,
      explanation: 'Treat stains before washing. Fresh stains come out far more easily than old ones.',
    },
    {
      id: 'stain-rub',
      prompt: 'How do you remove a fresh stain?',
      options: [
        'Rub it hard with a dry cloth',
        'Blot it, then rinse it from the back with cold water',
        'Pour hot water on it straight away',
        'Iron over it',
      ],
      correctIndex: 1,
      explanation: 'Rubbing spreads a stain, and hot water can set it. Blot it and rinse with cold water.',
    },
    {
      id: 'stain-heat',
      prompt: 'A stain is still faintly there after washing. What must you NOT do?',
      options: [
        'Treat it again',
        'Wash it again',
        'Dry or iron it',
        'Show it to your supervisor',
      ],
      correctIndex: 2,
      explanation: 'Heat from the dryer or iron makes a stain permanent.',
    },
    {
      id: 'pillow-sun',
      prompt: 'Why are pillows put out in the sun?',
      options: [
        'To dry them out and stop them smelling',
        'To bleach the pillowcases',
        'Because the store room is full',
        'To make them softer',
      ],
      correctIndex: 0,
      explanation: 'Sunlight dries out the moisture pillows soak up, which keeps them fresh.',
    },
    {
      id: 'damp-linen',
      prompt: 'Is it fine to put a pillow or sheet away while it is still slightly damp?',
      options: [
        'Yes, it will dry on the shelf',
        'Yes, if it is folded neatly',
        'No. Damp linen smells and can grow mould',
        'Only pillows, not sheets',
      ],
      correctIndex: 2,
      explanation: 'Everything is dried completely before it is stored.',
    },
  ],
} satisfies ModuleInput