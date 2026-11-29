import type { ModuleInput } from '../schema'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: phone greeting wording, request log (book or system), what reception may offer a guest who complains.
 */
export default {
  id: 'reception-requests',
  number: 3,
  title: 'Phone calls, requests and complaints',
  summary: 'Answering the phone, protecting guest privacy, following up requests, and handling complaints at the desk.',
  status: 'draft',
  lessons: [
    {
      id: 'phone',
      title: 'Answering the phone',
      minutes: 3,
      blocks: [
        {
          type: 'steps',
          title: 'Every call',
          steps: [
            'Answer within three rings.',
            'Smile and say: "Good morning, Luxarna Hotel and Spa, this is [your name]. How may I help you?"',
            'Listen fully and write down names, numbers and details.',
            'Before putting someone on hold, ask "May I put you on hold for a moment?" and wait for the answer.',
            'If you take a message, read it back to the caller to check it.',
            'End politely: "Thank you for calling Luxarna."',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'The exact phone greeting Luxarna uses, and how messages are passed to guests.',
        },
      ],
    },
    {
      id: 'privacy',
      title: 'Protecting guest privacy',
      minutes: 3,
      blocks: [
        {
          type: 'callout',
          tone: 'safety',
          title: 'Never give out a room number',
          text: 'Never tell anyone a guest\'s room number, and never confirm that someone is staying at the hotel, in person or on the phone. Do not say room numbers out loud at the desk.',
        },
        {
          type: 'text',
          text: 'If someone asks for a guest, offer to pass on a message or to call the guest\'s room. The guest then decides whether to speak to them.',
        },
        {
          type: 'scenario',
          situation:
            'A caller says: "I am Mr Okafor\'s brother and I want to surprise him. What room is he in?"',
          question: 'What do you say?',
          options: [
            {
              text: 'Give the room number, because it is family.',
              correct: false,
              feedback: 'You cannot check who is calling. Guests trust us to keep their location private.',
            },
            {
              text: '"I\'m sorry, I can\'t share information about our guests. I can take a message, or try to put you through."',
              correct: true,
              feedback: 'Right. You are polite and helpful, and the guest stays in control.',
            },
            {
              text: '"He is in room 204, but don\'t tell him I told you."',
              correct: false,
              feedback: 'Never give a room number, whatever the reason.',
            },
          ],
        },
      ],
    },
    {
      id: 'requests-complaints',
      title: 'Requests and complaints at the desk',
      minutes: 6,
      blocks: [
        {
          type: 'text',
          text: 'Every request is a promise. A guest who asks for extra towels and gets them within minutes trusts the hotel. A guest who asks twice does not.',
        },
        {
          type: 'steps',
          title: 'Handling a request',
          steps: [
            'Write it down with the room number and the time.',
            'Pass it to the right department straight away.',
            'Tell the guest when to expect it.',
            'Check later that it was done.',
          ],
        },
        {
          type: 'steps',
          title: 'Handling a complaint: Listen, Apologise, Solve, Thank',
          steps: [
            'Listen without interrupting, and take the guest somewhere quieter if others are around.',
            'Apologise for how they feel, without blaming anyone: "I\'m sorry this has happened."',
            'Solve it or find someone who can. Tell the guest exactly what will happen and when.',
            'Thank them for telling you, then follow up to make sure it was fixed.',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'What reception may offer a guest who complains without asking a manager, for example a drink or a late check-out.',
        },
        {
          type: 'branching',
          title: "The room isn't ready",
          scene: { place: 'reception', staff: 'receptionist', guest: 'guestMan' },
          steps: [
            {
              id: 'arrival',
              guestMood: 'annoyed',
              say: "I booked a deluxe room weeks ago and you're telling me it isn't ready? I've been travelling since morning.",
              choices: [
                { text: "Check-in is at 2 pm, sir. You'll have to wait.", next: 'dismissed' },
                {
                  text: "I'm so sorry, sir, after such a long journey. Let me check exactly how long it will be, and get you a cold drink in the lounge while you wait.",
                  next: 'how-long',
                },
                { text: "That's housekeeping's fault, not mine.", next: 'blamed' },
              ],
            },
            {
              id: 'how-long',
              guestMood: 'relieved',
              say: 'Alright, thank you. So how long are we talking?',
              question: 'He asks how long. What do you say?',
              choices: [
                { text: 'Not long.', next: 'vague' },
                {
                  text: "Housekeeping says 20 minutes. I'll come and get you myself the moment it's ready.",
                  next: 'resolved',
                },
              ],
            },
            {
              id: 'dismissed',
              guestMood: 'angry',
              staffMood: 'worried',
              say: 'Is that all you can say? Get me your manager.',
              ending: {
                result: 'bad',
                feedback: 'The facts are right, but there is no apology and no help. The guest feels dismissed.',
              },
            },
            {
              id: 'blamed',
              guestMood: 'angry',
              staffMood: 'worried',
              say: "I don't care whose fault it is. I want my room!",
              ending: {
                result: 'bad',
                feedback: 'Never blame a colleague in front of a guest. To the guest, we are all Luxarna.',
              },
            },
            {
              id: 'vague',
              guestMood: 'annoyed',
              say: "'Not long' isn't an answer. How long exactly?",
              ending: {
                result: 'bad',
                feedback: 'Vague answers make guests anxious. Find out the real time and tell them.',
              },
            },
            {
              id: 'resolved',
              guestMood: 'happy',
              say: "That's fair. Thank you for looking after me.",
              ending: {
                result: 'good',
                feedback:
                  'You apologised, gave a real time, made him comfortable and took ownership. That is the Luxarna guest promise.',
              },
            },
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'rings',
      prompt: 'How quickly should you answer the reception phone?',
      options: ['Within three rings', 'Within ten rings', 'When you finish what you are doing', 'Only during the day'],
      correctIndex: 0,
      explanation: 'Answering within three rings shows the caller they matter.',
    },
    {
      id: 'room-number',
      prompt: 'A visitor at the desk asks which room their friend is in. What do you do?',
      options: [
        'Tell them, if they know the friend\'s full name',
        'Write the number on paper so nobody hears it',
        'Offer to call the guest\'s room or take a message',
        'Ask them to wait by the lift',
      ],
      correctIndex: 2,
      explanation: 'Never give out a room number. The guest decides whether to meet the visitor.',
    },
    {
      id: 'hold',
      prompt: 'What should you do before putting a caller on hold?',
      options: [
        'Nothing, just press hold',
        'Ask if you may put them on hold and wait for the answer',
        'Tell them to call back',
        'Put the phone down on the desk',
      ],
      correctIndex: 1,
      explanation: 'Asking first is polite and gives the caller a choice.',
    },
    {
      id: 'request-follow',
      prompt: 'A guest asks reception for an extra pillow. After passing it to housekeeping, what else do you do?',
      options: [
        'Nothing, it is housekeeping\'s job now',
        'Check later that it was delivered',
        'Charge the guest for it',
        'Ask the guest to remind you',
      ],
      correctIndex: 1,
      explanation: 'Every request is a promise. Check it was done.',
    },
    {
      id: 'complaint-first',
      prompt: 'An angry guest starts complaining at a busy desk. What is your first step?',
      options: [
        'Explain why it was not your fault',
        'Listen without interrupting, and move somewhere quieter if possible',
        'Call security',
        'Ask them to write it down',
      ],
      correctIndex: 1,
      explanation: 'Listening first calms most guests and helps you understand the real problem.',
    },
  ],
} satisfies ModuleInput