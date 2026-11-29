import type { ModuleInput } from '../schema'

type BlockInput = ModuleInput['lessons'][number]['blocks'][number]

export default {
  type: 'branching',
  title: 'Is the sauce safe?',
  scene: { place: 'kitchen', staff: 'cook', guest: 'server' },
  steps: [
    {
      id: 'ask',
      guestMood: 'neutral',
      staffMood: 'neutral',
      say: 'Table 4 has a severe peanut allergy. Is the chicken in sauce safe?',
      choices: [
        { text: 'It should be fine.', next: 'guessed' },
        { text: 'Let me check the recipe and the label on every ingredient before I answer.', next: 'check' },
        { text: 'Just tell the guest to pick out any nuts.', next: 'pick-out' },
      ],
    },
    {
      id: 'check',
      guestMood: 'neutral',
      staffMood: 'worried',
      say: 'Thanks. What did you find?',
      question: 'The sauce base has no label, and the cook who made it has gone home. What do you tell the server?',
      choices: [
        { text: "It's probably fine. That base doesn't usually have nuts.", next: 'probably' },
        {
          text: "I can't be sure, so it isn't safe. I'll cook a fresh plain chicken dish separately, with clean equipment.",
          next: 'safe',
        },
      ],
    },
    {
      id: 'guessed',
      guestMood: 'worried',
      staffMood: 'worried',
      say: '"Should be"? If you\'re wrong, the guest could end up in hospital.',
      ending: { result: 'bad', feedback: 'Never guess with allergies. Check every ingredient first.' },
    },
    {
      id: 'pick-out',
      guestMood: 'worried',
      staffMood: 'worried',
      say: "Picking them out doesn't make it safe!",
      ending: { result: 'bad', feedback: 'Even a trace can cause a serious reaction. Picking nuts out is never safe.' },
    },
    {
      id: 'probably',
      guestMood: 'worried',
      staffMood: 'worried',
      say: 'Probably? I can\'t tell the guest "probably".',
      ending: {
        result: 'bad',
        feedback: 'If you cannot be completely sure, the dish is not safe. Say so and offer something you can be sure of.',
      },
    },
    {
      id: 'safe',
      guestMood: 'happy',
      staffMood: 'friendly',
      say: "Perfect. I'll tell the guest it's being made fresh for them.",
      ending: {
        result: 'good',
        feedback:
          'You checked, refused to guess, and made a dish you know is safe, cooked separately with clean equipment. That is how allergies are handled.',
      },
    },
  ],
} satisfies BlockInput