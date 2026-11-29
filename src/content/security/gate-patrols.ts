import type { ModuleInput } from '../schema'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: gate procedure, visitor log, vehicle checks, patrol routes and times, radio or phone use.
 */
export default {
  id: 'security-gate-patrols',
  number: 1,
  title: 'Gate, visitors and patrols',
  summary: 'Welcoming and checking people at the gate, keeping the visitor log, and patrolling the hotel.',
  status: 'draft',
  lessons: [
    {
      id: 'gate',
      title: 'At the gate',
      minutes: 4,
      blocks: [
        {
          type: 'text',
          text: 'Security staff are often the very first people a guest meets. You keep everyone safe and you welcome them to Luxarna at the same time.',
        },
        {
          type: 'doDont',
          do: [
            'Greet every arrival politely: "Good evening, welcome to Luxarna."',
            'Stay alert and watch who comes and goes',
            'Be firm and polite when you need to check someone',
          ],
          dont: [
            'Use your phone for personal calls or social media on duty',
            'Leave the gate unattended',
            'Be rude to anyone, even when they are rude to you',
          ],
        },
        {
          type: 'steps',
          title: 'A visitor who is not a hotel guest',
          steps: [
            'Greet them and ask who they are visiting or what their business is.',
            'Record their name, phone number, who they are visiting, the time in and the vehicle number.',
            'Ask reception to confirm the guest is expecting them. Never give out a room number yourself.',
            'Direct them to reception.',
            'Record the time they leave.',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'The Luxarna gate procedure, vehicle checks, visiting hours, and where the visitor log is kept.',
        },
      ],
    },
    {
      id: 'patrols',
      title: 'Patrols',
      minutes: 3,
      blocks: [
        {
          type: 'checklist',
          title: 'On every patrol, check',
          items: [
            'Doors and gates that should be locked are locked',
            'Fire exits are clear and not blocked',
            'Lights are working in car parks, corridors and stairs',
            'No one is in staff-only areas without a reason',
            'No unattended bags or suspicious items',
            'Signs of fire, smoke, leaks or damage',
          ],
        },
        {
          type: 'callout',
          tone: 'tip',
          text: 'Vary your patrol times. A patrol at the same time every night is easy for someone to avoid.',
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'Patrol routes and how often patrols must happen, day and night.',
        },
      ],
    },
    {
      id: 'logbook-handover',
      title: 'The log book and handover',
      minutes: 3,
      blocks: [
        {
          type: 'text',
          text: 'If it is not written down, it did not happen. The log book protects the hotel, the guests and you.',
        },
        {
          type: 'checklist',
          title: 'Write in the log book',
          items: [
            'The start and end of your shift',
            'Each patrol and anything you found',
            'Every incident, with the time, the place and who was involved',
            'Keys given out and returned',
          ],
        },
        {
          type: 'steps',
          title: 'Handing over your shift',
          steps: [
            'Walk the next officer through the log book.',
            'Tell them about anything still open, such as a visitor still on site or a door that will not lock.',
            'Hand over keys and equipment and count them together.',
            'Both sign the log book.',
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'visitor-room',
      prompt: 'A visitor at the gate asks which room their friend is in. What do you do?',
      options: [
        'Tell them, if they give the friend\'s name',
        'Record their details and send them to reception, who will contact the guest',
        'Let them walk around and find it',
        'Call the room yourself and give them the number',
      ],
      correctIndex: 1,
      explanation: 'Room numbers are never given out. Reception contacts the guest.',
    },
    {
      id: 'visitor-log',
      prompt: 'What do you record for a visitor who is not a hotel guest?',
      options: [
        'Nothing, if they look respectable',
        'Only their name',
        'Name, phone number, who they are visiting, time in and out, and vehicle number',
        'Only their vehicle number',
      ],
      correctIndex: 2,
      explanation: 'A full record means you know who is on site at all times.',
    },
    {
      id: 'patrol-times',
      prompt: 'Why should patrol times vary?',
      options: [
        'So you can rest more',
        'So someone cannot plan around them',
        'To confuse other staff',
        'They should never vary',
      ],
      correctIndex: 1,
      explanation: 'Predictable patrols are easy to avoid.',
    },
    {
      id: 'blocked-exit',
      prompt: 'On patrol, you find boxes blocking a fire exit. What do you do?',
      options: [
        'Leave them, it is not your job',
        'Clear the exit or get it cleared, and record it in the log book',
        'Lock the exit so no one uses it',
        'Report it next week',
      ],
      correctIndex: 1,
      explanation: 'Fire exits must always be clear. Act now and record it.',
    },
    {
      id: 'handover',
      prompt: 'What must happen at handover?',
      options: [
        'Just leave when the next officer arrives',
        'Go through the log book, pass on open issues, count keys, and both sign',
        'Tell them to read the log later',
        'Leave the keys at reception',
      ],
      correctIndex: 1,
      explanation: 'A proper handover means nothing is missed between shifts.',
    },
  ],
} satisfies ModuleInput
