import type { ModuleInput } from '../schema'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: bar opening hours, opening and closing checklists, drinks menu and standard measures.
 */
export default {
  id: 'bar-running',
  number: 1,
  title: 'Running the bar',
  summary: 'Opening the bar, serving guests well, and closing up properly.',
  status: 'draft',
  lessons: [
    {
      id: 'opening',
      title: 'Opening the bar',
      minutes: 3,
      blocks: [
        {
          type: 'text',
          text: 'A guest should never see the bar being set up. Everything is ready before the first guest sits down.',
        },
        {
          type: 'checklist',
          title: 'Opening checklist',
          items: [
            'Bar top, shelves and stools clean and dry',
            'Glasses polished and checked for chips and marks',
            'Fridges cold and stocked',
            'Ice, lemons and garnishes ready',
            'Till or POS working, with a float if needed',
            'Menus clean and up to date',
            'Music and lighting set',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'Bar opening hours and anything else on the Luxarna opening checklist.',
        },
      ],
    },
    {
      id: 'serving',
      title: 'Serving guests',
      minutes: 4,
      blocks: [
        {
          type: 'steps',
          title: 'Every guest',
          steps: [
            'Greet the guest within a minute of them arriving, even if you are busy: "Good evening, I\'ll be right with you."',
            'Offer the menu and suggest something if they are unsure.',
            'Repeat the order back to check it.',
            'Use the correct glass and the standard measure.',
            'Serve with a coaster, label towards the guest for bottles.',
            'Check back after a few minutes and clear empty glasses.',
          ],
        },
        {
          type: 'callout',
          tone: 'tip',
          text: 'Remember what regular guests drink. "The usual, Mr Adeyemi?" makes a guest feel at home.',
        },
        {
          type: 'scenario',
          situation: 'Four guests arrive at the bar at once while you are making a cocktail.',
          question: 'What do you do?',
          options: [
            {
              text: 'Keep your head down and finish the cocktail, then look up.',
              correct: false,
              feedback: 'Guests who are ignored feel unwelcome, even if they only wait a minute.',
            },
            {
              text: 'Make eye contact, smile and say you will be with them in a moment, then finish the cocktail.',
              correct: true,
              feedback: 'Right. They know they have been seen, and you can finish the drink properly.',
            },
            {
              text: 'Leave the cocktail half made and take their order.',
              correct: false,
              feedback: 'The first guest\'s drink would suffer. Acknowledge the new guests, then finish what you started.',
            },
          ],
        },
      ],
    },
    {
      id: 'closing',
      title: 'Closing the bar',
      minutes: 3,
      blocks: [
        {
          type: 'steps',
          title: 'Closing, step by step',
          steps: [
            'Give guests a polite last-orders call at the agreed time.',
            'Settle every open bill and tab.',
            'Wash and dry all glasses and equipment.',
            'Clean the bar top, the sinks and the floor behind the bar.',
            'Cover or store fruit and garnishes. Throw away anything that will not keep.',
            'Count stock as required and record any breakages or wastage.',
            'Cash up and hand over the takings as the hotel requires.',
            'Lock the fridges, the stock and the bar.',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'Last-orders time, how the bar is cashed up, and who keeps the keys.',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'glass-check',
      prompt: 'You notice a small chip on the rim of a glass. What do you do?',
      options: [
        'Use it, guests rarely notice',
        'Turn the chip away from the guest',
        'Take it out of use',
        'Use it only for water',
      ],
      correctIndex: 2,
      explanation: 'A chipped glass can cut a guest. Take it out of use.',
    },
    {
      id: 'greet-busy',
      prompt: 'A guest arrives while you are busy. What should you do first?',
      options: [
        'Ignore them until you are free',
        'Acknowledge them with eye contact and a few words',
        'Ask them to come back later',
        'Ask another guest to take their order',
      ],
      correctIndex: 1,
      explanation: 'Acknowledging a guest straight away tells them they have been seen.',
    },
    {
      id: 'repeat-order',
      prompt: 'Why do you repeat the order back to the guest?',
      options: [
        'To make conversation',
        'To check you have it right before you make it',
        'To let other guests hear',
        'It is not necessary',
      ],
      correctIndex: 1,
      explanation: 'Repeating the order prevents mistakes and wasted drinks.',
    },
    {
      id: 'measures',
      prompt: 'How much spirit goes into a drink?',
      options: [
        'As much as the guest asks for',
        'A generous pour for regular guests',
        'The standard measure, every time',
        'Whatever fills the glass',
      ],
      correctIndex: 2,
      explanation: 'Standard measures keep drinks consistent, safe and fairly priced.',
    },
    {
      id: 'closing-bills',
      prompt: 'Before closing the bar, what must happen to open tabs?',
      options: [
        'Leave them for the morning shift',
        'Settle every one',
        'Cancel them',
        'Add a service charge',
      ],
      correctIndex: 1,
      explanation: 'Every bill and tab is settled before the bar closes.',
    },
  ],
} satisfies ModuleInput
