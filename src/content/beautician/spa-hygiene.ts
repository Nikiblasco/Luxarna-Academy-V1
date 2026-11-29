import type { ModuleInput } from '../schema'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: treatments offered, products and disinfectants used, sharps disposal. Verify all hygiene rules.
 */
export default {
  id: 'spa-hygiene',
  number: 1,
  title: 'Spa hygiene and treatment rooms',
  summary: 'Preparing a treatment room, cleaning tools between clients, and handling linen and waste.',
  status: 'draft',
  lessons: [
    {
      id: 'room-prep',
      title: 'Preparing the treatment room',
      minutes: 3,
      blocks: [
        {
          type: 'text',
          text: 'A spa sells calm and care. The client should walk into a room that is spotless, warm and ready, with nothing left from the last client.',
        },
        {
          type: 'checklist',
          title: 'Before every client',
          items: [
            'Couch cleaned and covered with fresh linen',
            'Fresh towels and a clean robe',
            'Tools cleaned and disinfected, or new single-use items',
            'Products checked: lids closed, in date, nothing shared from a used pot',
            'Bin emptied and the room tidy',
            'Room temperature, lighting and music set',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'The treatments the Luxarna spa offers and the products used for each.',
        },
      ],
    },
    {
      id: 'tools',
      title: 'Cleaning tools between clients',
      minutes: 4,
      blocks: [
        {
          type: 'callout',
          tone: 'safety',
          title: 'Every client gets clean tools',
          text: 'Dirty tools can pass on infections such as fungal nail infections and skin infections. Never use a tool on a second client without cleaning and disinfecting it first.',
        },
        {
          type: 'steps',
          title: 'Reusable tools',
          steps: [
            'Wash off all visible dirt with soap and water.',
            'Rinse and dry.',
            'Disinfect with the approved product for the full time on the label.',
            'Store in a clean, closed container until the next use.',
          ],
        },
        {
          type: 'doDont',
          do: [
            'Throw away single-use items, such as files, buffers and wax spatulas, after one client',
            'Use a clean spatula every time you take product from a pot',
            'Wash your hands before and after every client',
          ],
          dont: [
            'Double-dip a spatula into wax or product',
            'Reuse a nail file or buffer on another client',
            'Leave used tools lying out',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'Which disinfectant the spa uses and how long tools must stay in it.',
        },
      ],
    },
    {
      id: 'linen-waste',
      title: 'Linen and waste',
      minutes: 3,
      blocks: [
        {
          type: 'checklist',
          title: 'After every client',
          items: [
            'Remove all used linen and towels and put them in the laundry bag',
            'Wipe down the couch, trolley and any surface the client touched',
            'Put used single-use items in the bin',
            'Put any sharp items, such as lancets or blades, in the sharps box, never in the bin',
          ],
        },
        {
          type: 'scenario',
          situation: 'You are running late. The next client is waiting, and the couch still has the last client\'s towel on it. It looks clean.',
          question: 'What do you do?',
          options: [
            {
              text: 'Leave the towel. It looks clean and the client is waiting.',
              correct: false,
              feedback: 'Used linen is never reused, however clean it looks.',
            },
            {
              text: 'Apologise for the short wait, then change all the linen and wipe the couch first.',
              correct: true,
              feedback: 'Right. A two-minute wait is better than a client lying on someone else\'s towel.',
            },
            {
              text: 'Turn the towel over.',
              correct: false,
              feedback: 'Turning it over is still reusing it.',
            },
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'tool-reuse',
      prompt: 'When can a reusable tool be used on the next client?',
      options: [
        'Straight away, if it looks clean',
        'After it is washed, dried and disinfected',
        'After it is wiped with a towel',
        'After it is rinsed under the tap',
      ],
      correctIndex: 1,
      explanation: 'Wash, dry and disinfect every time. Looking clean is not enough.',
    },
    {
      id: 'single-use',
      prompt: 'What happens to a nail file after one client?',
      options: [
        'It is kept for that client\'s next visit',
        'It is rinsed and reused',
        'It is thrown away',
        'It is given to the next client',
      ],
      correctIndex: 2,
      explanation: 'Nail files and buffers cannot be disinfected properly, so they are single-use.',
    },
    {
      id: 'double-dip',
      prompt: 'Why should you never double-dip a spatula into wax?',
      options: [
        'It wastes wax',
        'It can spread germs from one client into the pot for the next',
        'It cools the wax',
        'It is allowed if the wax is hot',
      ],
      correctIndex: 1,
      explanation: 'Double-dipping puts germs from the skin back into the pot.',
    },
    {
      id: 'sharps',
      prompt: 'Where does a used blade or lancet go?',
      options: ['In the normal bin', 'In the sharps box', 'In the laundry bag', 'Down the sink'],
      correctIndex: 1,
      explanation: 'Sharps always go in the sharps box so nobody gets cut.',
    },
    {
      id: 'used-towel',
      prompt: 'The next client is waiting and the couch still has a used towel on it. What do you do?',
      options: [
        'Leave it, it looks clean',
        'Turn it over',
        'Change all the linen and wipe the couch, even if the client waits briefly',
        'Put a new towel on top',
      ],
      correctIndex: 2,
      explanation: 'Every client gets fresh linen.',
    },
  ],
} satisfies ModuleInput
