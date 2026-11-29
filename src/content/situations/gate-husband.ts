import type { ModuleInput } from '../schema'

type BlockInput = ModuleInput['lessons'][number]['blocks'][number]

export default {
  type: 'branching',
  title: 'The husband at the gate',
  scene: { place: 'gate', staff: 'security', guest: 'guestVisitor' },
  steps: [
    {
      id: 'arrive',
      guestMood: 'annoyed',
      staffMood: 'neutral',
      say: "I'm Mrs Eze's husband. Open the gate, I'm going straight up to her room.",
      question: 'It is late at night and he is not on any visitor list. What do you do?',
      choices: [
        { text: 'Open the gate. A husband should see his wife.', next: 'let-in' },
        {
          text: 'Good evening, sir. Please wait here a moment while reception calls her to let her know you have arrived.',
          next: 'wait',
        },
        { text: 'Tell him her room number so he can call her himself.', next: 'room-number' },
      ],
    },
    {
      id: 'wait',
      guestMood: 'angry',
      say: "Wait? She's my wife! I don't need anyone's permission.",
      choices: [
        { text: 'Fine, go on up then.', next: 'gave-in' },
        {
          text: "I understand, sir. It's our rule for every guest's safety, and it will only take a minute.",
          next: 'held',
        },
      ],
    },
    {
      id: 'let-in',
      guestMood: 'happy',
      staffMood: 'worried',
      say: 'Thank you.',
      ending: {
        result: 'bad',
        feedback: "You can't check his story, and the guest may not want to see him. The guest decides who visits.",
      },
    },
    {
      id: 'room-number',
      guestMood: 'happy',
      staffMood: 'worried',
      say: 'Room 212. Thanks.',
      ending: { result: 'bad', feedback: "Never give out a room number or confirm that someone is staying, whatever the reason." },
    },
    {
      id: 'gave-in',
      guestMood: 'happy',
      staffMood: 'worried',
      say: "That's better.",
      ending: {
        result: 'bad',
        feedback: 'Pressure does not change the rule. Stay calm and polite, and let reception check with the guest.',
      },
    },
    {
      id: 'held',
      guestMood: 'neutral',
      staffMood: 'friendly',
      say: 'Fine. Make it quick.',
      ending: {
        result: 'good',
        feedback:
          'You were calm, polite and firm. Reception asks the guest, the guest decides, and she stays safe. Record his visit in the log book.',
      },
    },
  ],
} satisfies BlockInput