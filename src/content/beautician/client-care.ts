import type { ModuleInput } from '../schema'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: spa booking system, cancellation rule, payment and room-charge process, retail products.
 */
export default {
  id: 'spa-client-care',
  number: 3,
  title: 'Client care and the spa experience',
  summary: "Welcoming clients, respecting their privacy and comfort, and finishing every treatment well.",
  status: 'draft',
  lessons: [
    {
      id: 'welcome',
      title: 'Welcoming the client',
      minutes: 3,
      blocks: [
        {
          type: 'steps',
          title: 'From arrival to the treatment room',
          steps: [
            'Greet the client by name and introduce yourself.',
            'Offer water and show them where to change and where the toilet is.',
            'Explain the treatment in simple words and how long it takes.',
            'Tell them exactly what to undress to, and leave the room while they change.',
            'Knock before you come back in.',
          ],
        },
        {
          type: 'callout',
          tone: 'tip',
          text: 'Many clients are nervous before their first spa treatment. A clear explanation helps them relax.',
        },
      ],
    },
    {
      id: 'privacy-comfort',
      title: 'Privacy and comfort',
      minutes: 4,
      blocks: [
        {
          type: 'doDont',
          do: [
            'Keep the client covered with a towel, uncovering only the area you are treating',
            'Ask before treating sensitive areas, and stop if they say no',
            'Check the pressure and temperature: "Is this comfortable for you?"',
            'Keep conversation light, or quiet if the client prefers',
          ],
          dont: [
            'Comment on the client\'s body, weight or skin in a negative way',
            'Talk about other clients or your personal problems',
            'Use your phone during a treatment',
            'Let anyone walk into the room during a treatment',
          ],
        },
        {
          type: 'scenario',
          situation: 'Halfway through a massage, the client goes quiet and tense. You are not sure if something is wrong.',
          question: 'What do you do?',
          options: [
            {
              text: 'Carry on. They will tell you if there is a problem.',
              correct: false,
              feedback: 'Many clients do not like to complain. It is your job to check.',
            },
            {
              text: 'Quietly ask if the pressure is comfortable and if they would like anything changed.',
              correct: true,
              feedback: 'Right. A simple check shows care and lets them speak up.',
            },
            {
              text: 'Press harder so they relax.',
              correct: false,
              feedback: 'Never change the treatment without checking with the client first.',
            },
          ],
        },
      ],
    },
    {
      id: 'finishing',
      title: 'Finishing the treatment',
      minutes: 3,
      blocks: [
        {
          type: 'steps',
          title: 'After every treatment',
          steps: [
            'Let the client know you are finished and leave them to dress in private.',
            'Offer water and give simple aftercare advice for the treatment.',
            'Ask how they found the treatment.',
            'Take payment or charge the room, checking the name and room number with reception.',
            'Offer to book their next visit.',
            'Thank them and see them out.',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'How spa treatments are paid for or charged to rooms, and the cancellation rule.',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'changing',
      prompt: 'What do you do while the client changes for a treatment?',
      options: [
        'Stay and prepare products',
        'Leave the room and knock before coming back',
        'Turn around and wait',
        'Hold their clothes',
      ],
      correctIndex: 1,
      explanation: 'Clients change in private. Always knock before coming back in.',
    },
    {
      id: 'draping',
      prompt: 'During a treatment, how much of the client should be uncovered?',
      options: [
        'As much as is easy for you',
        'Only the area you are treating',
        'Everything, to save time',
        'It does not matter in a spa',
      ],
      correctIndex: 1,
      explanation: 'Keeping the client covered protects their privacy and keeps them warm.',
    },
    {
      id: 'check-in',
      prompt: 'A client goes quiet and tense during a massage. What do you do?',
      options: [
        'Carry on without speaking',
        'Ask quietly if the pressure is comfortable',
        'Finish early',
        'Press harder',
      ],
      correctIndex: 1,
      explanation: 'Checking shows care and lets the client tell you what they need.',
    },
    {
      id: 'phone-use',
      prompt: 'Your phone buzzes during a treatment. What do you do?',
      options: [
        'Answer it quickly',
        'Check the message',
        'Ignore it until the treatment is finished',
        'Ask the client if you may answer',
      ],
      correctIndex: 2,
      explanation: 'The client has your full attention for the whole treatment.',
    },
    {
      id: 'after-advice',
      prompt: 'What should a client get after every treatment?',
      options: [
        'A list of other treatments to buy',
        'Water and simple aftercare advice',
        'Nothing, the treatment is over',
        'A bill before they dress',
      ],
      correctIndex: 1,
      explanation: 'Aftercare advice helps the client get the best results and stay safe.',
    },
  ],
} satisfies ModuleInput
