import type { ModuleInput } from '../schema'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: the hotel's story (lesson "welcome") must come from the owner.
 */
export default {
  id: 'who-we-are',
  number: 1,
  title: 'Who we are',
  summary: 'Our story, our guests and what the Luxarna standard means.',
  status: 'draft',
  lessons: [
    {
      id: 'welcome',
      title: 'Welcome to Luxarna',
      minutes: 3,
      blocks: [
        {
          type: 'text',
          text: 'Luxarna Hotel & Spa in Port Harcourt offers guests a peaceful escape: comfortable rooms, good food and drink, and a spa where they can rest.',
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'Add the Luxarna story here: when the hotel opened, who started it, and why.',
        },
        {
          type: 'text',
          text: 'Every person who works here, in every role, is part of that promise. This academy shows you how.',
        },
      ],
    },
    {
      id: 'our-guests',
      title: 'Who our guests are',
      minutes: 3,
      blocks: [
        {
          type: 'text',
          text: 'Guests come to Luxarna to sleep, eat, relax at the spa, meet and celebrate. Some stay one night for work. Others stay longer with family.',
        },
        {
          type: 'checklist',
          title: 'What every guest expects',
          items: [
            'To be greeted and noticed quickly',
            'A clean, safe and quiet room',
            'Staff who are polite and know their job',
            'Problems solved without being sent from person to person',
          ],
        },
        {
          type: 'callout',
          tone: 'tip',
          text: 'Treat every guest as if they will tell ten people about their stay. Many of them will, online and in person.',
        },
      ],
    },
    {
      id: 'one-luxarna',
      title: 'One Luxarna',
      minutes: 4,
      blocks: [
        {
          type: 'callout',
          tone: 'important',
          text: "Guests don't experience departments. They experience Luxarna.",
        },
        {
          type: 'text',
          text: "A guest does not know or care whether a problem belongs to housekeeping, the kitchen or reception. When something goes wrong, they remember it as Luxarna. When something goes right, they remember that too.",
        },
        {
          type: 'doDont',
          do: [
            'Help a guest even when the request is not part of your job, then pass it to the right colleague yourself',
            'Walk a lost guest to where they need to go',
            'Tell the guest what will happen next',
          ],
          dont: [
            'Say "That is not my department"',
            'Blame another department in front of a guest',
            'Leave a guest waiting without telling them anything',
          ],
        },
        {
          type: 'scenario',
          situation:
            'You work in the kitchen. A guest stops you in the corridor and says the air conditioning in their room is not working.',
          question: 'What do you do?',
          options: [
            {
              text: 'Tell them to call reception.',
              correct: false,
              feedback: 'This sends the guest away to start again. They will feel passed around.',
            },
            {
              text: 'Apologise, take their room number, tell reception yourself, and let the guest know someone is coming.',
              correct: true,
              feedback: 'Right. You took ownership even though it is not your department.',
            },
            {
              text: 'Explain that you work in the kitchen and cannot help with rooms.',
              correct: false,
              feedback: 'True, but the guest only hears "no". Pass it on for them.',
            },
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'one-luxarna-meaning',
      prompt: 'What does "Guests don\'t experience departments, they experience Luxarna" mean?',
      options: [
        'Each department only looks after its own guests',
        'Guests judge the whole hotel by every staff member they meet',
        'Guests should be told which department to contact',
        'Only reception should speak to guests',
      ],
      correctIndex: 1,
      explanation: 'To a guest, every staff member is Luxarna. One bad moment with anyone affects the whole stay.',
    },
    {
      id: 'not-my-job',
      prompt: 'A guest asks you for something that is not part of your job. What is the best response?',
      options: [
        'Tell them it is not your department',
        'Ignore it, because someone else will see them',
        'Pass it to the right colleague yourself and tell the guest what will happen',
        'Ask them to come back later',
      ],
      correctIndex: 2,
      explanation: 'You do not have to fix it yourself, but you own getting it to the right person.',
    },
    {
      id: 'guest-expectation',
      prompt: 'Which of these does every guest expect?',
      options: [
        'A free room upgrade',
        'Problems solved without being sent from person to person',
        'Staff to agree with everything they say',
        'To be served before other guests',
      ],
      correctIndex: 1,
      explanation: 'Being passed around is one of the most common reasons guests leave unhappy.',
    },
    {
      id: 'lost-guest',
      prompt: 'A guest looks lost in the hotel. What is the best way to help?',
      options: [
        'Point in the right direction',
        'Walk them there, or far enough that they can see it',
        'Tell them to ask at reception',
        'Wait for them to ask you',
      ],
      correctIndex: 1,
      explanation: 'Walking with a guest shows care and makes sure they actually get there.',
    },
  ],
} satisfies ModuleInput
