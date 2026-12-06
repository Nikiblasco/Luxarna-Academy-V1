import type { ModuleInput } from '../schema'

type BlockInput = ModuleInput['lessons'][number]['blocks'][number]

export default {
  type: 'branching',
  title: '"I booked for a month. Can I have a discount?"',
  scene: { place: 'reception', staff: 'receptionist', guest: 'guestVisitor' },
  steps: [
    {
      id: 'start',
      guestMood: 'friendly',
      say: "I've booked for a whole month. Surely I get a discount for staying that long?",
      choices: [
        { text: 'Yes, of course. I can give you 20% off.', next: 'promised' },
        { text: 'No. Our prices are fixed.', next: 'refused' },
        {
          text: 'Thank you for choosing to stay with us so long. Discounts are decided by management, so let me ask for you.',
          next: 'asking',
        },
      ],
    },
    {
      id: 'asking',
      guestMood: 'neutral',
      say: 'Okay. When will I know?',
      question: 'What do you tell him?',
      choices: [
        {
          text: "I'll speak to management today and get back to you by this evening. May I have your phone number?",
          next: 'resolved',
        },
        { text: "I don't know. Maybe next week.", next: 'vague' },
      ],
    },
    {
      id: 'promised',
      guestMood: 'happy',
      staffMood: 'worried',
      say: "Great! I'll pay the discounted price, then.",
      ending: {
        result: 'bad',
        feedback: 'Never promise a discount you are not allowed to give. If management says no, the guest feels cheated.',
      },
    },
    {
      id: 'refused',
      guestMood: 'annoyed',
      say: "Really? Other hotels give long-stay discounts. Maybe I'll go somewhere else.",
      ending: {
        result: 'bad',
        feedback: "Don't refuse on management's behalf. A month-long guest is valuable, so ask management.",
      },
    },
    {
      id: 'vague',
      guestMood: 'annoyed',
      say: 'Next week? I need to know now so I can plan.',
      ending: {
        result: 'bad',
        feedback: 'Give a clear time, then keep your promise.',
      },
    },
    {
      id: 'resolved',
      guestMood: 'happy',
      say: "Perfect, that's fair. Here's my number.",
      ending: {
        result: 'good',
        feedback: 'You thanked him, did not promise what you cannot give, passed it to the right person and gave a clear time.',
      },
    },
  ],
} satisfies BlockInput