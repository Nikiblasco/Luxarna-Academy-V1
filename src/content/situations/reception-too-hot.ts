import type { ModuleInput } from '../schema'

type BlockInput = ModuleInput['lessons'][number]['blocks'][number]

export default {
  type: 'branching',
  title: '"I\'m hot, I need AC"',
  scene: { place: 'reception', staff: 'receptionist', guest: 'guestMan' },
  steps: [
    {
      id: 'start',
      guestMood: 'annoyed',
      say: "I'm in room 202 and it's too hot. The AC isn't cooling at all. I can't sleep like this.",
      choices: [
        { text: "Sorry, it's very hot outside today. The AC is just struggling.", next: 'excuse' },
        {
          text: "I'm so sorry, sir. Let me send someone to your room right now to check it.",
          next: 'sending',
        },
        { text: 'Have you tried switching it off and on again?', next: 'blame' },
      ],
    },
    {
      id: 'sending',
      guestMood: 'neutral',
      say: 'Okay. How long will that take?',
      question: 'What do you tell him?',
      choices: [
        { text: 'Someone will come soon.', next: 'vague' },
        {
          text: "Maintenance will be with you within 10 minutes. If it can't be fixed quickly, I'll ask my supervisor about moving you to another room. I'll call you to check.",
          next: 'plan',
        },
      ],
    },
    {
      id: 'plan',
      guestMood: 'relieved',
      say: 'Alright, thank you. I\'ll wait in the room.',
      question: '15 minutes later, maintenance says the AC needs a part. What do you do?',
      choices: [
        {
          text: 'Call the guest, explain, and offer the room move your supervisor approved, with help carrying his things.',
          next: 'resolved',
        },
        { text: 'Wait for the guest to call back and complain again.', next: 'forgotten' },
      ],
    },
    {
      id: 'excuse',
      guestMood: 'angry',
      say: "So you're telling me to just sweat all night?",
      ending: {
        result: 'bad',
        feedback: 'An excuse is not a solution. Apologise, then act straight away.',
      },
    },
    {
      id: 'blame',
      guestMood: 'angry',
      say: "Of course I tried that! Do you think I'm stupid?",
      ending: {
        result: 'bad',
        feedback: 'Questions like this sound like you are blaming the guest. Send someone to check instead.',
      },
    },
    {
      id: 'vague',
      guestMood: 'annoyed',
      say: '"Soon"? I\'ve heard that before.',
      ending: {
        result: 'bad',
        feedback: 'Give a real time and tell the guest exactly what will happen next.',
      },
    },
    {
      id: 'forgotten',
      guestMood: 'angry',
      say: "An hour later and nobody has told me anything. This is unacceptable.",
      ending: {
        result: 'bad',
        feedback: 'You promised to call. Keep the guest updated, even when the news is bad.',
      },
    },
    {
      id: 'resolved',
      guestMood: 'happy',
      say: 'Thank you for keeping me updated. The new room is perfect.',
      ending: {
        result: 'good',
        feedback: 'You apologised, acted at once, gave a real time and followed up with a solution. That is how a complaint becomes a good review.',
      },
    },
  ],
} satisfies BlockInput