import type { ModuleInput } from '../schema'

type BlockInput = ModuleInput['lessons'][number]['blocks'][number]

export default {
  type: 'branching',
  title: 'The missing bracelet',
  scene: { place: 'guestRoom', staff: 'housekeeper', guest: 'guestWoman' },
  steps: [
    {
      id: 'accused',
      guestMood: 'annoyed',
      staffMood: 'neutral',
      say: 'Where is my gold bracelet? I left it right here on the table. Did you move it?',
      choices: [
        { text: "I didn't touch anything. Maybe you lost it.", next: 'defensive' },
        {
          text: "I'm sorry you're worried, madam. I only cleaned around your things. Shall we look together while I call my supervisor?",
          next: 'search',
        },
        { text: 'Let me look through your bags for you.', next: 'bags' },
      ],
    },
    {
      id: 'search',
      guestMood: 'worried',
      say: "Yes, please. It's very special to me.",
      question: 'She finds it under a pillow she moved this morning. What do you do now?',
      choices: [
        { text: 'Smile, say how glad you are, and still tell your supervisor what happened.', next: 'reported' },
        { text: "Smile, say how glad you are, and don't mention it to anyone.", next: 'unreported' },
      ],
    },
    {
      id: 'defensive',
      guestMood: 'angry',
      staffMood: 'worried',
      say: "So you're calling me a liar? I want to see the manager.",
      ending: {
        result: 'bad',
        feedback: 'Sounding defensive makes it look as if you have something to hide. Stay calm, be kind and help.',
      },
    },
    {
      id: 'bags',
      guestMood: 'angry',
      staffMood: 'worried',
      say: "Don't you dare go through my bags!",
      ending: {
        result: 'bad',
        feedback: "Never open a guest's bags, drawers or luggage, even to help. Offer to look together and call your supervisor.",
      },
    },
    {
      id: 'unreported',
      guestMood: 'happy',
      staffMood: 'friendly',
      say: 'Oh, thank goodness!',
      ending: {
        result: 'bad',
        feedback:
          'A happy guest, but always tell your supervisor about any complaint involving guest property. A written record protects you if questions come later.',
      },
    },
    {
      id: 'reported',
      guestMood: 'happy',
      staffMood: 'friendly',
      say: 'Oh, thank goodness! Thank you for being so patient with me.',
      ending: {
        result: 'good',
        feedback:
          "You stayed calm, never touched the guest's things, involved your supervisor and made sure it was recorded. That protects the guest and you.",
      },
    },
  ],
} satisfies BlockInput