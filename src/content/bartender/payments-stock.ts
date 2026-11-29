import type { ModuleInput } from '../schema'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: payment methods, room-charge rule, complimentary drinks policy, stock and wastage records.
 */
export default {
  id: 'bar-payments-stock',
  number: 3,
  title: 'Payments, room charges and stock',
  summary: 'Taking payment correctly, charging drinks to rooms safely, and looking after bar stock.',
  status: 'draft',
  lessons: [
    {
      id: 'payments',
      title: 'Taking payment',
      minutes: 3,
      blocks: [
        {
          type: 'steps',
          title: 'Every payment',
          steps: [
            'Put every drink through the till or POS before or as you serve it.',
            'Present the bill and let the guest check it.',
            'For cash, count the money in front of the guest and count the change back.',
            'For card, let the guest enter their own PIN. Never ask for it.',
            'Always offer a receipt.',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'Which payment methods the bar accepts, including transfers, and what to do if a card or transfer fails.',
        },
      ],
    },
    {
      id: 'room-charges',
      title: 'Charging drinks to a room',
      minutes: 3,
      blocks: [
        {
          type: 'text',
          text: 'A wrong room charge means a guest is billed for someone else\'s drinks. Always check before you charge a room.',
        },
        {
          type: 'steps',
          title: 'Before charging a room',
          steps: [
            'Ask for the guest\'s name and room number.',
            'Check them against the room key card or with reception.',
            'Ask the guest to sign the bill.',
            'Enter the charge straight away so it is not forgotten.',
          ],
        },
        {
          type: 'scenario',
          situation: 'A guest says "Put it on room 312" but has no key card, and the name he gives is not the one reception has for that room.',
          question: 'What do you do?',
          options: [
            {
              text: 'Charge room 312. He seemed sure.',
              correct: false,
              feedback: 'The guest in room 312 would be billed for drinks they never had.',
            },
            {
              text: 'Politely ask him to pay now by cash or card instead.',
              correct: true,
              feedback: 'Right. If the details do not match, the drink cannot go on the room.',
            },
            {
              text: 'Charge it and tell reception to remove it if there is a problem.',
              correct: false,
              feedback: 'That causes a dispute at check-out. Check first.',
            },
          ],
        },
      ],
    },
    {
      id: 'stock',
      title: 'Looking after stock',
      minutes: 3,
      blocks: [
        {
          type: 'doDont',
          do: [
            'Use the standard measure for every drink',
            'Record every breakage, spill and returned drink',
            'Rotate stock: new bottles go behind older ones',
            'Report low stock before it runs out',
          ],
          dont: [
            'Give free drinks without a manager\'s approval',
            'Drink alcohol on duty',
            'Take any stock for yourself, even a soft drink',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'When complimentary drinks are allowed and who approves them, and how stock and wastage are recorded.',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'pin',
      prompt: 'A guest paying by card asks you to enter their PIN for them. What do you do?',
      options: [
        'Enter it, they asked you to',
        'Politely hand the machine back so they can enter it themselves',
        'Write the PIN down to save time next time',
        'Ask another guest to help',
      ],
      correctIndex: 1,
      explanation: 'Never handle a guest\'s PIN. It protects them and you.',
    },
    {
      id: 'cash-change',
      prompt: 'How should you give change for a cash payment?',
      options: [
        'Put it on the bar quickly',
        'Count it back to the guest',
        'Keep small change as a tip',
        'Give it later with the receipt',
      ],
      correctIndex: 1,
      explanation: 'Counting change back avoids mistakes and disputes.',
    },
    {
      id: 'room-check',
      prompt: 'What must you do before charging a drink to a room?',
      options: [
        'Nothing, trust the guest',
        'Check the name and room number and get a signature',
        'Ask reception to approve every drink',
        'Only charge rooms after midnight',
      ],
      correctIndex: 1,
      explanation: 'Checking the name and room, and getting a signature, makes sure the right guest is billed.',
    },
    {
      id: 'free-drink',
      prompt: 'A regular guest asks for a free drink. What do you do?',
      options: [
        'Give it, regulars are important',
        'Give a small one',
        'Only give free drinks if a manager approves',
        'Add it to another guest\'s bill',
      ],
      correctIndex: 2,
      explanation: 'Complimentary drinks need a manager\'s approval.',
    },
    {
      id: 'broken-bottle',
      prompt: 'You drop and break a bottle of spirit. What do you do?',
      options: [
        'Clean it up and say nothing',
        'Clean it up safely and record it as a breakage',
        'Pay for it from the tip jar',
        'Hide it in the bin',
      ],
      correctIndex: 1,
      explanation: 'Accidents happen. Recording them keeps the stock count honest.',
    },
  ],
} satisfies ModuleInput
