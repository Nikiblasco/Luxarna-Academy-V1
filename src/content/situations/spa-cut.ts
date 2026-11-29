import type { ModuleInput } from '../schema'

type BlockInput = ModuleInput['lessons'][number]['blocks'][number]

export default {
  type: 'branching',
  title: 'Just wax around it',
  scene: { place: 'spa', staff: 'beautician', guest: 'guestWoman' },
  steps: [
    {
      id: 'request',
      guestMood: 'friendly',
      staffMood: 'neutral',
      say: "Don't worry about that cut on my shin, just wax around it. I have an event tonight.",
      choices: [
        { text: 'Wax carefully around the cut, since she agreed.', next: 'waxed' },
        {
          text: "I'm sorry, I can't wax near broken skin, it could get infected. I can do the rest of your legs today.",
          next: 'offer',
        },
        { text: 'Cover the cut with a plaster and wax over it.', next: 'plaster' },
      ],
    },
    {
      id: 'offer',
      guestMood: 'annoyed',
      say: 'But I need smooth legs tonight!',
      choices: [
        { text: 'Okay, just this once then.', next: 'gave-in' },
        {
          text: "I understand. I'll make everything else perfect for tonight, and book you in for that spot as soon as it heals.",
          next: 'agreed',
        },
      ],
    },
    {
      id: 'waxed',
      guestMood: 'worried',
      staffMood: 'worried',
      say: "Ow! It's really stinging near the cut.",
      ending: { result: 'bad', feedback: 'Waxing near broken skin hurts and can cause infection, even when the client agrees.' },
    },
    {
      id: 'plaster',
      guestMood: 'worried',
      staffMood: 'worried',
      say: "Ow! Did the plaster just come off with the wax?",
      ending: { result: 'bad', feedback: 'A plaster does not make it safe to wax over a cut. Do not treat that area.' },
    },
    {
      id: 'gave-in',
      guestMood: 'happy',
      staffMood: 'worried',
      say: 'Thank you!',
      ending: {
        result: 'bad',
        feedback: "Giving in puts the client at risk, and it's your name on the treatment. Stay kind and firm.",
      },
    },
    {
      id: 'agreed',
      guestMood: 'relieved',
      staffMood: 'friendly',
      say: "Okay, that's fair. Thank you for looking out for me.",
      ending: {
        result: 'good',
        feedback: 'You protected the client, explained why, and still gave her a solution. That is client care.',
      },
    },
  ],
} satisfies BlockInput