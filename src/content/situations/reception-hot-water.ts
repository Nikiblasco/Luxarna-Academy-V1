import type { ModuleInput } from '../schema'

type BlockInput = ModuleInput['lessons'][number]['blocks'][number]

export default {
  type: 'branching',
  title: '"I don\'t have hot water"',
  scene: { place: 'reception', staff: 'receptionist', guest: 'guestWoman' },
  steps: [
    {
      id: 'start',
      guestMood: 'annoyed',
      say: "There's no hot water in my room. I need hot water to bathe, and I have a meeting in an hour.",
      choices: [
        { text: "I'm sorry, madam. Which room are you in? I'll get it checked right now.", next: 'checking' },
        { text: 'The water heater is not my department, madam.', next: 'not-mine' },
        { text: 'Just let the tap run for a while. It will get hot.', next: 'guess' },
      ],
    },
    {
      id: 'checking',
      guestMood: 'worried',
      say: "Room 105. Please hurry, I can't be late.",
      question: 'She is worried about her meeting. What do you do?',
      choices: [
        {
          text: 'Send maintenance straight away, tell her they will be there in 10 minutes, and ask your supervisor what you can offer if it takes longer.',
          next: 'resolved',
        },
        { text: 'Write it in the maintenance book for the next shift.', next: 'next-shift' },
      ],
    },
    {
      id: 'not-mine',
      guestMood: 'angry',
      say: "I don't care whose department it is. I'm asking you.",
      ending: {
        result: 'bad',
        feedback: 'To a guest, every member of staff is Luxarna. Take ownership and get it fixed.',
      },
    },
    {
      id: 'guess',
      guestMood: 'angry',
      say: "I've been running it for 15 minutes already!",
      ending: {
        result: 'bad',
        feedback: "Don't guess. Send someone who can check it properly.",
      },
    },
    {
      id: 'next-shift',
      guestMood: 'angry',
      say: 'The next shift? My meeting is in an hour!',
      ending: {
        result: 'bad',
        feedback: 'A guest who cannot bathe needs help now, not tomorrow.',
      },
    },
    {
      id: 'resolved',
      guestMood: 'relieved',
      say: 'Thank you. I appreciate you taking it seriously.',
      ending: {
        result: 'good',
        feedback: 'You took ownership, acted straight away, gave a real time and had a back-up plan ready.',
      },
    },
  ],
} satisfies BlockInput