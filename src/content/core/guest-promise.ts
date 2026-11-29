import type { ModuleInput } from '../schema'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: confirm the exact wording of the Luxarna guest promise.
 */
export default {
  id: 'guest-promise',
  number: 2,
  title: 'Our guest promise',
  summary: 'Welcoming, safe, clean and respectful, every time.',
  status: 'draft',
  lessons: [
    {
      id: 'the-promise',
      title: 'The Luxarna guest promise',
      minutes: 3,
      blocks: [
        {
          type: 'text',
          text: 'Every guest, every time, should feel four things at Luxarna.',
        },
        {
          type: 'checklist',
          items: [
            'Welcomed: greeted quickly, with a smile and eye contact',
            'Safe: in their room, in the building and with their belongings',
            'Clean: everything they see and touch is clean and fresh',
            'Respected: spoken to politely, listened to, and their privacy protected',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to confirm',
          text: 'The exact wording of the Luxarna guest promise.',
        },
      ],
    },
    {
      id: 'promise-in-action',
      title: 'The promise in your daily work',
      minutes: 4,
      blocks: [
        {
          type: 'steps',
          title: 'Greeting a guest',
          steps: [
            'Stop what you are doing and make eye contact.',
            'Smile and greet them: "Good morning, welcome to Luxarna."',
            'Offer help: "How can I help you?"',
            'If you cannot help straight away, tell them how long it will take.',
          ],
        },
        {
          type: 'doDont',
          do: [
            'Greet every guest you pass, even when you are busy',
            'Keep your work area clean and tidy at all times',
            'Knock and announce yourself before entering a room',
          ],
          dont: [
            'Carry on a private conversation while a guest waits',
            'Leave cleaning equipment or rubbish where guests can see it',
            'Discuss one guest in front of another',
          ],
        },
        {
          type: 'scenario',
          situation: 'You are cleaning the lobby floor when a guest walks in looking unsure where to go.',
          question: 'What do you do?',
          options: [
            {
              text: 'Keep cleaning. Reception will help them.',
              correct: false,
              feedback: 'The guest may stand there unnoticed. Welcoming them is everyone\'s job.',
            },
            {
              text: 'Pause, smile, greet them and ask how you can help.',
              correct: true,
              feedback: 'Right. A few seconds from you makes them feel welcomed straight away.',
            },
            {
              text: 'Nod at them and point to reception.',
              correct: false,
              feedback: 'Better than nothing, but a greeting and a question are what make a guest feel welcome.',
            },
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'four-things',
      prompt: 'Which four things should every guest feel at Luxarna?',
      options: [
        'Welcomed, safe, clean and respected',
        'Rich, relaxed, busy and happy',
        'Welcomed, rushed, clean and quiet',
        'Safe, alone, entertained and full',
      ],
      correctIndex: 0,
      explanation: 'Welcomed, safe, clean and respected is the Luxarna guest promise.',
    },
    {
      id: 'first-step-greeting',
      prompt: 'What is the first step when a guest approaches you?',
      options: [
        'Finish what you are doing first',
        'Stop and make eye contact',
        'Call your supervisor',
        'Ask for their room number',
      ],
      correctIndex: 1,
      explanation: 'Stopping and making eye contact shows the guest they have your attention.',
    },
    {
      id: 'cant-help-now',
      prompt: 'You cannot help a guest straight away. What should you do?',
      options: [
        'Say nothing and come back when you are free',
        'Tell them how long it will take',
        'Tell them to find someone else',
        'Pretend you did not hear them',
      ],
      correctIndex: 1,
      explanation: 'Guests can wait when they know how long. Silence feels like being ignored.',
    },
    {
      id: 'entering-room',
      prompt: 'What must you do before entering a guest room?',
      options: [
        'Use your key straight away to save time',
        'Knock and announce yourself',
        'Call the guest on their phone',
        'Nothing, if you are on duty',
      ],
      correctIndex: 1,
      explanation: 'Knocking and announcing yourself respects the guest\'s privacy.',
    },
  ],
} satisfies ModuleInput
