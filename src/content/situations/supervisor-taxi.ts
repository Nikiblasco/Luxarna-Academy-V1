import type { ModuleInput } from '../schema'

type BlockInput = ModuleInput['lessons'][number]['blocks'][number]

export default {
  type: 'branching',
  title: 'The taxi that never came',
  scene: { place: 'reception', staff: 'supervisor', guest: 'guestElder' },
  steps: [
    {
      id: 'called-over',
      guestMood: 'angry',
      staffMood: 'neutral',
      say: 'Your receptionist has kept me waiting 20 minutes for a taxi that never came!',
      question: 'The receptionist has called you over. What do you say?',
      choices: [
        { text: "That's not my department. The receptionist booked it.", next: 'not-mine' },
        {
          text: "Good evening, sir. I'm the duty supervisor. I'm sorry about the wait. I'll sort this out for you myself, right now.",
          next: 'sort',
        },
        { text: 'Taxis are always late at this time, sir.', next: 'excuse' },
      ],
    },
    {
      id: 'sort',
      guestMood: 'annoyed',
      say: "I'm going to miss my flight at this rate.",
      choices: [
        { text: "I'll try to find someone. Please take a seat.", next: 'vague' },
        {
          text: "I'm calling our trusted driver now. He can be here in 10 minutes, and I'll wait with you until he arrives.",
          next: 'solved',
        },
      ],
    },
    {
      id: 'not-mine',
      guestMood: 'angry',
      staffMood: 'worried',
      say: "I don't care whose department it is!",
      ending: { result: 'bad', feedback: 'When you are called to a complaint, you take ownership. Never pass the blame.' },
    },
    {
      id: 'excuse',
      guestMood: 'angry',
      staffMood: 'worried',
      say: "So it's my fault for expecting a taxi to arrive?",
      ending: { result: 'bad', feedback: 'Excuses sound like you do not care. Apologise and act.' },
    },
    {
      id: 'vague',
      guestMood: 'annoyed',
      say: "\"Try\"? I have a plane to catch!",
      ending: { result: 'bad', feedback: 'Vague promises make a worried guest more anxious. Give a real plan and a real time.' },
    },
    {
      id: 'solved',
      guestMood: 'relieved',
      staffMood: 'friendly',
      say: "Thank you. That's all I needed to hear.",
      ending: {
        result: 'good',
        feedback:
          'You introduced yourself, apologised, took ownership and gave a real solution with a time. Afterwards, check with the receptionist what went wrong with the booking.',
      },
    },
  ],
} satisfies BlockInput