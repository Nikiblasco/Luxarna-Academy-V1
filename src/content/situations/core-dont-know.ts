import type { ModuleInput } from '../schema'

type BlockInput = ModuleInput['lessons'][number]['blocks'][number]

export default {
  type: 'branching',
  title: "When you don't know the answer",
  scene: { place: 'reception', staff: 'housekeeper', guest: 'guestYoung' },
  steps: [
    {
      id: 'question',
      guestMood: 'confused',
      staffMood: 'neutral',
      say: 'Excuse me, does the hotel have a shuttle to the airport tomorrow morning?',
      question: "You don't know the answer. What do you say?",
      choices: [
        { text: "No, we don't.", next: 'guessed' },
        { text: "That's a good question. I'm not sure, but let me find out for you right now.", next: 'find' },
        { text: "I don't know.", next: 'shrug' },
      ],
    },
    {
      id: 'find',
      guestMood: 'friendly',
      say: 'Thank you! I need to leave at 6 am.',
      question: 'Reception tells you the shuttle leaves at 6.30 am. What do you do?',
      choices: [
        { text: 'Ask reception to tell the guest if they see them.', next: 'passed-on' },
        {
          text: 'Go back to the guest yourself, tell them, and offer to have reception book a taxi for 6 am.',
          next: 'closed',
        },
      ],
    },
    {
      id: 'guessed',
      guestMood: 'confused',
      say: 'Oh. My friend said you did. Are you sure?',
      ending: { result: 'bad', feedback: 'Never guess. A wrong answer can make a guest miss a flight.' },
    },
    {
      id: 'shrug',
      guestMood: 'annoyed',
      say: 'Okay. Who would know, then?',
      ending: { result: 'bad', feedback: '"I don\'t know" ends the conversation. "Let me find out for you" keeps the promise going.' },
    },
    {
      id: 'passed-on',
      guestMood: 'confused',
      say: "I'm still waiting to hear about the shuttle…",
      ending: { result: 'bad', feedback: 'You made the promise, so you close the loop. Go back to the guest yourself.' },
    },
    {
      id: 'closed',
      guestMood: 'happy',
      staffMood: 'friendly',
      say: "Perfect, a taxi at 6 would be great. Thank you so much!",
      ending: {
        result: 'good',
        feedback: 'You found out instead of guessing, came back yourself and offered a solution. Every member of staff can do that.',
      },
    },
  ],
} satisfies BlockInput