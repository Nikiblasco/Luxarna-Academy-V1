import type { ModuleInput } from '../schema'

type BlockInput = ModuleInput['lessons'][number]['blocks'][number]

export default {
  type: 'branching',
  title: 'One more for the road',
  scene: { place: 'bar', staff: 'bartender', guest: 'guestMan' },
  steps: [
    {
      id: 'demand',
      guestMood: 'confused',
      say: "Another double whisky, my friend! I'm a guest here and I'm paying.",
      question: 'He is slurring and swaying. What do you do?',
      choices: [
        { text: 'Pour it. He is a paying guest.', next: 'poured' },
        {
          text: "Quietly: \"I'm sorry, sir, I can't serve you any more alcohol tonight. Can I get you some water or a coffee?\"",
          next: 'refused',
        },
        { text: "Loudly: \"You've had enough. Go to your room.\"", next: 'shamed' },
      ],
    },
    {
      id: 'refused',
      guestMood: 'annoyed',
      say: 'Are you serious? Just one more. Nobody will know.',
      choices: [
        { text: 'Okay, just a small one.', next: 'gave-in' },
        {
          text: "I really can't, sir. Here's a cold water on the house, and the kitchen is still open if you'd like something to eat.",
          next: 'calm',
        },
      ],
    },
    {
      id: 'poured',
      guestMood: 'happy',
      staffMood: 'worried',
      say: "That's my guy!",
      ending: {
        result: 'bad',
        feedback: 'He was already slurring and swaying. Serving him more puts him, other guests and you at risk.',
      },
    },
    {
      id: 'shamed',
      guestMood: 'angry',
      staffMood: 'worried',
      say: 'How dare you talk to me like that in front of everyone!',
      ending: {
        result: 'bad',
        feedback: 'Refusing was right, but doing it loudly embarrassed him and made him angry. Speak calmly and privately.',
      },
    },
    {
      id: 'gave-in',
      guestMood: 'happy',
      staffMood: 'worried',
      say: "That's more like it!",
      ending: {
        result: 'bad',
        feedback: 'Giving in once teaches the guest that pushing works. Stay calm, kind and firm, and tell your supervisor.',
      },
    },
    {
      id: 'calm',
      guestMood: 'relieved',
      say: 'Fine. I suppose some food would help.',
      ending: {
        result: 'good',
        feedback:
          'You stayed calm and private, held firm and offered something else. Now let your supervisor and the other bar staff know.',
      },
    },
  ],
} satisfies BlockInput