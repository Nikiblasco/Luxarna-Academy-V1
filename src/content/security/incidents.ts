import type { ModuleInput } from '../schema'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: police and emergency numbers, who security calls first, incident report form. Verify all procedures.
 */
export default {
  id: 'security-incidents',
  number: 2,
  title: 'Handling incidents',
  summary: 'Calming tense situations, dealing with suspicious people and theft, and reporting incidents.',
  status: 'draft',
  lessons: [
    {
      id: 'calming',
      title: 'Calming a tense situation',
      minutes: 4,
      blocks: [
        {
          type: 'text',
          text: 'Most problems can be solved by talking. A calm officer calms other people. An angry officer makes things worse.',
        },
        {
          type: 'doDont',
          do: [
            'Keep a calm, steady voice and relaxed body',
            'Listen and let the person explain',
            'Keep a safe distance and leave yourself a way out',
            'Call for backup early',
          ],
          dont: [
            'Shout, threaten or insult',
            'Touch or push anyone unless you must protect someone from harm',
            'Argue in front of guests. Move the person somewhere quieter',
          ],
        },
        {
          type: 'callout',
          tone: 'safety',
          title: 'Weapons or serious violence',
          text: 'If anyone has a weapon or there is serious violence, do not try to be a hero. Keep yourself and others safe, call the police and your supervisor immediately, and watch from a safe place.',
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'The police and emergency numbers for Luxarna, and who security must call first.',
        },
      ],
    },
    {
      id: 'suspicious-theft',
      title: 'Suspicious people and theft',
      minutes: 3,
      blocks: [
        {
          type: 'checklist',
          title: 'Things that should make you look again',
          items: [
            'Someone trying doors or looking into rooms and cars',
            'Someone in a staff-only area without a reason',
            'Someone who avoids you or changes direction when they see you',
            'A bag or package left alone',
          ],
        },
        {
          type: 'steps',
          title: 'What to do',
          steps: [
            'Approach politely: "Good evening, can I help you find something?"',
            'If they cannot explain why they are there, ask them to come with you to reception.',
            'If they refuse or leave, do not chase them. Note their description and direction.',
            'Tell your supervisor and write it in the log book.',
          ],
        },
        {
          type: 'scenario',
          situation: 'A guest tells you their phone was stolen from the pool area. They are upset and say they saw a young man in a red shirt nearby.',
          question: 'What do you do first?',
          options: [
            {
              text: 'Run around the hotel looking for anyone in a red shirt.',
              correct: false,
              feedback: 'Leaving your post and accusing people can make things worse.',
            },
            {
              text: 'Calm the guest, get the details, alert your supervisor and the other officers, and record it.',
              correct: true,
              feedback: 'Right. Everyone is now looking, the facts are written down, and the guest is looked after.',
            },
            {
              text: 'Tell the guest it is not the hotel\'s responsibility.',
              correct: false,
              feedback: 'The guest needs help. How you respond will shape how they remember Luxarna.',
            },
          ],
        },
      ],
    },
    {
      id: 'reporting',
      title: 'Writing an incident report',
      minutes: 3,
      blocks: [
        {
          type: 'text',
          text: 'Write the report as soon as possible, while you still remember everything clearly. Only write facts, not opinions.',
        },
        {
          type: 'checklist',
          title: 'Every report includes',
          items: [
            'Date, time and exact place',
            'Who was involved, with names and descriptions',
            'What happened, in order',
            'What you did, and who you called',
            'Names of witnesses',
            'Your name and signature',
          ],
        },
        {
          type: 'callout',
          tone: 'tip',
          text: 'Write "The man shouted and pushed the chair over", not "The man was crazy". Facts can be checked. Opinions cannot.',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'calm-voice',
      prompt: 'A guest is shouting at the gate. What is the best first approach?',
      options: [
        'Shout back so they listen',
        'Stay calm, listen, and speak in a steady voice',
        'Push them away from the gate',
        'Ignore them',
      ],
      correctIndex: 1,
      explanation: 'Calm behaviour calms other people.',
    },
    {
      id: 'weapon',
      prompt: 'Someone in the car park has a knife. What do you do?',
      options: [
        'Try to take it from them',
        'Keep people safe, call the police and your supervisor, and watch from a safe place',
        'Tell them to leave and turn your back',
        'Wait until they leave',
      ],
      correctIndex: 1,
      explanation: 'Your safety and others\' come first. Never try to disarm someone.',
    },
    {
      id: 'refuse-explain',
      prompt: 'A stranger in a staff-only area cannot explain why they are there and walks away. What do you do?',
      options: [
        'Chase and tackle them',
        'Note their description and direction, tell your supervisor and record it',
        'Do nothing, they left',
        'Lock all the doors',
      ],
      correctIndex: 1,
      explanation: 'Do not chase. Good information helps your supervisor and the police.',
    },
    {
      id: 'report-facts',
      prompt: 'Which sentence belongs in an incident report?',
      options: [
        '"The guest was obviously drunk and crazy."',
        '"At 10.40 pm the guest shouted at the receptionist and threw a glass."',
        '"Something happened at the bar."',
        '"I think he is a bad person."',
      ],
      correctIndex: 1,
      explanation: 'Reports contain facts: time, place, what happened.',
    },
    {
      id: 'report-when',
      prompt: 'When should you write an incident report?',
      options: [
        'At the end of the week',
        'As soon as possible after the incident',
        'Only if the police ask',
        'Only if someone was hurt',
      ],
      correctIndex: 1,
      explanation: 'Write it while the details are fresh.',
    },
  ],
  signOff: 'I will stay calm, keep people safe, and never put myself or others in danger to stop an incident.',
} satisfies ModuleInput
