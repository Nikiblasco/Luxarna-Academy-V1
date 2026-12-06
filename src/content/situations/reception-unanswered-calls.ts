import type { ModuleInput } from '../schema'

type BlockInput = ModuleInput['lessons'][number]['blocks'][number]

export default {
  type: 'branching',
  title: '"Why is nobody picking up?"',
  scene: { place: 'reception', staff: 'receptionist', guest: 'guestElder' },
  steps: [
    {
      id: 'start',
      guestMood: 'angry',
      say: "Why is nobody picking up the phone? I've been calling reception for 20 minutes and nobody answered!",
      choices: [
        { text: 'We have been very busy, sir. I was alone at the desk.', next: 'excuse' },
        {
          text: "I'm very sorry, sir. You should never have to wait like that. What did you need? Let me sort it out now.",
          next: 'listening',
        },
        { text: 'Our phone line has problems. It is not my fault.', next: 'blame' },
      ],
    },
    {
      id: 'listening',
      guestMood: 'annoyed',
      say: 'I wanted extra towels and someone to fix the TV remote.',
      question: 'What do you do now?',
      choices: [
        {
          text: 'Send housekeeping with towels and a new remote, tell him they will arrive in 10 minutes, and report the missed calls to your supervisor.',
          next: 'resolved',
        },
        { text: 'Tell him to collect the towels from the desk himself.', next: 'self-service' },
      ],
    },
    {
      id: 'excuse',
      guestMood: 'angry',
      say: "That's not my problem. I'm a guest here.",
      ending: {
        result: 'bad',
        feedback: 'Excuses make an angry guest angrier. Apologise first, then solve what they needed.',
      },
    },
    {
      id: 'blame',
      guestMood: 'angry',
      say: 'Then fix your phone! Get me your manager.',
      ending: {
        result: 'bad',
        feedback: 'Never argue about whose fault it is. Apologise and help, then report the phone problem.',
      },
    },
    {
      id: 'self-service',
      guestMood: 'angry',
      say: 'After waiting all this time, I have to carry them myself?',
      ending: {
        result: 'bad',
        feedback: 'He has already waited too long. Bring the solution to him.',
      },
    },
    {
      id: 'resolved',
      guestMood: 'relieved',
      say: "Thank you. That's all I wanted.",
      ending: {
        result: 'good',
        feedback: 'You apologised without excuses, solved his real need fast, and reported the problem so it does not happen again.',
      },
    },
  ],
} satisfies BlockInput