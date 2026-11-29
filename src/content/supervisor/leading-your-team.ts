import type { ModuleInput } from '../schema'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: lateness and absence policy, disciplinary process, who supervisors report staff issues to.
 */
export default {
  id: 'supervisor-team',
  number: 2,
  title: 'Leading your team',
  summary: 'Being fair, giving feedback, supporting new staff and their training, and handling lateness.',
  status: 'draft',
  lessons: [
    {
      id: 'fair-leader',
      title: 'Being a fair leader',
      minutes: 3,
      blocks: [
        {
          type: 'text',
          text: 'Your team copies you. If you are on time, polite and follow the standards, they will too.',
        },
        {
          type: 'doDont',
          do: [
            'Treat everyone by the same rules',
            'Share tasks fairly, including the unpopular ones',
            'Keep promises you make to your team',
            'Help out when the team is under pressure',
          ],
          dont: [
            'Have favourites',
            'Gossip about team members',
            'Ask staff to do anything unsafe or against hotel rules',
          ],
        },
      ],
    },
    {
      id: 'feedback',
      title: 'Giving feedback',
      minutes: 4,
      blocks: [
        {
          type: 'callout',
          tone: 'tip',
          title: 'Praise in public, correct in private',
          text: 'Thank people where others can hear. Talk about mistakes one to one, away from guests and colleagues.',
        },
        {
          type: 'steps',
          title: 'Correcting a mistake',
          steps: [
            'Speak to the person privately and soon after the mistake.',
            'Describe exactly what happened, not their character: "Room 108 had no towels", not "You are careless".',
            'Explain why it matters to the guest.',
            'Agree what they will do next time.',
            'Notice and thank them when they get it right.',
          ],
        },
        {
          type: 'scenario',
          situation: 'A receptionist has been rude to a guest. The guest has left the desk, and other staff are nearby.',
          question: 'What do you do?',
          options: [
            {
              text: 'Tell the receptionist off in front of the others, so everyone learns.',
              correct: false,
              feedback: 'Public criticism humiliates people and damages the team. Speak privately.',
            },
            {
              text: 'Find a private moment soon, explain what you saw and why it matters, and agree how they will handle it next time.',
              correct: true,
              feedback: 'Right. The behaviour is corrected and the person keeps their dignity.',
            },
            {
              text: 'Say nothing. It was only once.',
              correct: false,
              feedback: 'Ignoring it tells the whole team that rudeness to guests is acceptable.',
            },
          ],
        },
      ],
    },
    {
      id: 'new-staff-attendance',
      title: 'New staff, training and attendance',
      minutes: 3,
      blocks: [
        {
          type: 'checklist',
          title: 'Supporting new staff',
          items: [
            'Welcome them and introduce them to the team',
            'Pair them with an experienced colleague for their first shifts',
            'Make sure they complete their Luxarna Academy training',
            'Check in with them at the end of their first week',
          ],
        },
        {
          type: 'text',
          text: 'If a team member is locked out of a quiz after three tries, sit with them, go over the lessons together, then ask your manager to unlock the quiz.',
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'The lateness and absence policy, and when a supervisor must involve a manager in a staff problem.',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'favourites',
      prompt: 'What makes a supervisor fair?',
      options: [
        'Giving the best shifts to friends',
        'Treating everyone by the same rules',
        'Doing all the hard work alone',
        'Never correcting anyone',
      ],
      correctIndex: 1,
      explanation: 'The same rules for everyone builds trust.',
    },
    {
      id: 'praise-correct',
      prompt: 'Where should you correct a team member\'s mistake?',
      options: [
        'In front of the team',
        'In front of the guest',
        'Privately, one to one',
        'In a group message',
      ],
      correctIndex: 2,
      explanation: 'Praise in public, correct in private.',
    },
    {
      id: 'describe',
      prompt: 'Which is the better way to give feedback?',
      options: [
        '"You are lazy."',
        '"Room 108 had no towels. Guests need them as soon as they arrive."',
        '"Everyone is complaining about you."',
        '"Do better."',
      ],
      correctIndex: 1,
      explanation: 'Describe what happened and why it matters, not the person\'s character.',
    },
    {
      id: 'new-staff',
      prompt: 'How can you best support a new team member?',
      options: [
        'Leave them to learn by themselves',
        'Pair them with an experienced colleague and make sure they complete their training',
        'Give them the hardest tasks to test them',
        'Wait for them to ask questions',
      ],
      correctIndex: 1,
      explanation: 'A buddy and proper training help new staff reach the standard quickly.',
    },
    {
      id: 'locked-out',
      prompt: 'A team member is locked out of an Academy quiz. What do you do?',
      options: [
        'Tell them to try again tomorrow',
        'Go over the lessons with them, then ask your manager to unlock the quiz',
        'Take the quiz for them',
        'Tell them it does not matter',
      ],
      correctIndex: 1,
      explanation: 'Help them learn the content first, then a manager can give them new tries.',
    },
  ],
} satisfies ModuleInput
