import type { ModuleInput } from '../schema'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: confirm the lateness/absence rule and the uniform rules match hotel policy.
 */
export default {
  id: 'employee-standards',
  number: 3,
  title: 'Employee standards',
  summary: 'Punctuality, appearance, phone use, tone and confidentiality.',
  status: 'draft',
  lessons: [
    {
      id: 'punctuality',
      title: 'Punctuality and attendance',
      minutes: 3,
      blocks: [
        {
          type: 'text',
          text: 'When you are late, a colleague covers for you or a guest waits. Being on time is the first way you show respect for your team and our guests.',
        },
        {
          type: 'checklist',
          title: 'Before your shift starts',
          items: [
            'Arrive early enough to be in uniform and at your post on time',
            'Check with the person you are taking over from',
            'Read any notes or messages left for your shift',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'If you will be late or absent',
          text: 'Call your supervisor before your shift starts, not after. A message to a colleague is not enough.',
        },
      ],
    },
    {
      id: 'appearance',
      title: 'Uniform, grooming and hygiene',
      minutes: 3,
      blocks: [
        {
          type: 'text',
          text: 'Guests notice how you look before you say a word. A clean, neat appearance tells them they are in good hands.',
        },
        {
          type: 'checklist',
          title: 'Every shift',
          items: [
            'Clean, ironed uniform',
            'Name badge visible',
            'Hair neat and tidy',
            'Nails short and clean, especially in the kitchen, bar and spa',
            'Fresh breath and body',
            'Little jewellery and light perfume or none',
          ],
        },
      ],
    },
    {
      id: 'phones-and-tone',
      title: 'Phone use, language and tone',
      minutes: 3,
      blocks: [
        {
          type: 'doDont',
          do: [
            'Keep your personal phone on silent and out of sight on duty',
            'Use your phone only on breaks, in staff areas',
            'Speak clearly to guests in English',
            'Use "please", "thank you", "sir" and "madam"',
            'Keep your voice calm, even when a guest is upset',
          ],
          dont: [
            'Use your phone in front of guests',
            'Talk with colleagues in a language the guest does not understand while they are there',
            'Shout across the lobby, restaurant or corridors',
            'Argue with a guest',
          ],
        },
        {
          type: 'scenario',
          situation: 'You are taking a guest\'s order when your phone starts vibrating in your pocket. It keeps ringing.',
          question: 'What do you do?',
          options: [
            {
              text: 'Ask the guest to wait a moment and answer it.',
              correct: false,
              feedback: 'The guest becomes less important than your call. Finish serving them first.',
            },
            {
              text: 'Ignore it, finish with the guest, and check it later on your break.',
              correct: true,
              feedback: 'Right. The guest in front of you comes first.',
            },
            {
              text: 'Check who it is quickly, then decide.',
              correct: false,
              feedback: 'Even a quick look tells the guest they do not have your full attention.',
            },
          ],
        },
      ],
    },
    {
      id: 'confidentiality-property',
      title: 'Confidentiality, respect and hotel property',
      minutes: 4,
      blocks: [
        {
          type: 'text',
          text: 'Guests trust us with private information: their name, room number, who they are with and how long they stay. Keeping it private keeps them safe.',
        },
        {
          type: 'callout',
          tone: 'safety',
          text: 'Never tell anyone a guest\'s room number, even if they say they are family. Call the guest and let them decide.',
        },
        {
          type: 'checklist',
          title: 'Hotel property',
          items: [
            'Report any damage or breakage straight away',
            'Never take hotel items home',
            'Switch off lights and air conditioning in empty areas',
          ],
        },
        {
          type: 'scenario',
          situation:
            'A man at reception says he is Mr Okafor\'s brother. He wants to surprise him and asks for his room number.',
          question: 'What do you do?',
          options: [
            {
              text: 'Give the number. He knows the guest\'s name, so he must be family.',
              correct: false,
              feedback: 'Knowing a name proves nothing. This could put Mr Okafor in danger.',
            },
            {
              text: 'Say you cannot share room numbers, then call Mr Okafor and tell him he has a visitor.',
              correct: true,
              feedback: 'Right. The guest decides who knows where they are.',
            },
            {
              text: 'Say Mr Okafor is not staying here.',
              correct: false,
              feedback: 'Do not lie. Simply say you cannot share guest details, and offer to pass on a message.',
            },
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'late-for-shift',
      prompt: 'You will be late for your shift. What must you do?',
      options: [
        'Send a message to a colleague',
        'Call your supervisor before the shift starts',
        'Explain when you arrive',
        'Nothing, if you are less than 30 minutes late',
      ],
      correctIndex: 1,
      explanation: 'Your supervisor needs to know before the shift starts so they can arrange cover.',
    },
    {
      id: 'phone-on-duty',
      prompt: 'When can you use your personal phone?',
      options: [
        'Whenever there are no guests nearby',
        'On breaks, in staff areas',
        'Anytime, if it is an important call',
        'While walking between tasks',
      ],
      correctIndex: 1,
      explanation: 'Phones stay silent and out of sight on duty. Breaks in staff areas are the time to use them.',
    },
    {
      id: 'room-number-request',
      prompt: 'Someone says they are a guest\'s relative and asks for the room number. What do you do?',
      options: [
        'Give it if they know the guest\'s full name',
        'Give it if they show ID',
        'Do not share it. Contact the guest and let them decide',
        'Tell them the guest has checked out',
      ],
      correctIndex: 2,
      explanation: 'Room numbers are never shared. The guest decides who is told where they are.',
    },
    {
      id: 'upset-guest-tone',
      prompt: 'A guest is shouting at you. How should you speak?',
      options: [
        'Louder, so they hear you',
        'Calmly and politely',
        'Not at all, walk away',
        'Firmly, and tell them to calm down',
      ],
      correctIndex: 1,
      explanation: 'A calm voice helps calm the situation. Never argue with a guest.',
    },
    {
      id: 'damage',
      prompt: 'You break a glass in the restaurant. What do you do?',
      options: [
        'Clean it up and say nothing',
        'Clean it up safely and report it straight away',
        'Leave it for housekeeping',
        'Report it at the end of your shift',
      ],
      correctIndex: 1,
      explanation: 'Make the area safe, then report damage straight away.',
    },
    {
      id: 'appearance-check',
      prompt: 'Which of these is part of the uniform standard?',
      options: [
        'Name badge visible every shift',
        'Strong perfume so guests notice you',
        'Long decorated nails in the kitchen',
        'Uniform ironed once a week',
      ],
      correctIndex: 0,
      explanation: 'Your name badge helps guests know who you are and who helped them.',
    },
  ],
  signOff: 'I have read and understood the Luxarna employee standards, and I will follow them at work.',
} satisfies ModuleInput
