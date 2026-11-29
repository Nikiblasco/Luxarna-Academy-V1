import type { ModuleInput } from '../schema'
import dontKnow from '../situations/core-dont-know'

/**
 * DRAFT written by Claude from the client's sketch (Level 1 / 2 / 3). Management to review.
 * CLIENT: confirm what each level is allowed to approve (discounts, free items, refunds).
 */
export default {
  id: 'escalation',
  number: 4,
  title: 'Communication and escalation',
  summary: 'What you can decide, what to report and what needs a manager now.',
  status: 'draft',
  lessons: [
    {
      id: 'three-levels',
      title: 'The three levels',
      minutes: 6,
      blocks: [
        {
          type: 'text',
          text: 'Every problem at Luxarna has a right person to handle it. Knowing who saves time and keeps guests happy.',
        },
        {
          type: 'steps',
          title: 'Who handles what',
          steps: [
            'Level 1, you: routine issues you can fix within your role, such as a missing towel or a question about meal times.',
            'Level 2, your supervisor: anything outside your authority, a complaint you cannot resolve, or a guest who is still unhappy.',
            'Level 3, management or the owner: serious complaints, refunds or compensation, safety or security incidents, and anything involving the police or the media.',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to confirm',
          text: 'Exactly what each level can approve, for example who can offer a discount, a free item or a refund.',
        },
        {
          type: 'checklist',
          title: 'Ask yourself',
          items: ['Can I decide this myself?', 'What must I report?', 'Does this need someone right now?'],
        },
        dontKnow,
      ],
    },
    {
      id: 'owning-a-complaint',
      title: 'Owning a complaint',
      minutes: 4,
      blocks: [
        {
          type: 'steps',
          title: 'When a guest complains',
          steps: [
            'Listen without interrupting.',
            'Apologise and show you understand: "I am sorry, I understand why that is frustrating."',
            'Take ownership: "I will take care of this for you."',
            'Tell the guest what will happen next and when.',
            'Fix it, or pass it to the right level yourself.',
            'Follow up and confirm the problem is solved.',
          ],
        },
        {
          type: 'callout',
          tone: 'tip',
          text: 'You own a complaint until it is solved or someone else has clearly taken it over. Never assume someone else will deal with it.',
        },
        {
          type: 'scenario',
          situation:
            'A guest tells you their breakfast arrived cold and they waited 40 minutes. They are angry and say they want their money back.',
          question: 'What do you do?',
          options: [
            {
              text: 'Promise them a full refund to calm them down.',
              correct: false,
              feedback: 'Refunds are a Level 3 decision. Do not promise what you cannot approve.',
            },
            {
              text: 'Listen, apologise, tell them you are bringing your supervisor now, and stay with them until the supervisor arrives.',
              correct: true,
              feedback: 'Right. You owned the complaint and passed the refund request to the right level.',
            },
            {
              text: 'Explain the kitchen was very busy this morning.',
              correct: false,
              feedback: 'An excuse makes the guest feel unheard. Apologise and act.',
            },
          ],
        },
      ],
    },
    {
      id: 'what-to-report',
      title: 'What you must report',
      minutes: 3,
      blocks: [
        {
          type: 'checklist',
          title: 'Always tell your supervisor about',
          items: [
            'Any guest complaint, even one you solved',
            'Damage or breakage',
            'Lost or found items',
            'Anything that looks unsafe',
            'Anyone behaving suspiciously',
          ],
        },
        {
          type: 'callout',
          tone: 'safety',
          title: 'Tell the duty manager immediately',
          text: 'Fire or smoke, any injury, threats or violence, a guest or colleague who is seriously unwell, or a security incident. Do not wait until the end of your shift.',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'level-one',
      prompt: 'Which of these is a Level 1 issue you can handle yourself?',
      options: [
        'A guest asking for a refund',
        'A guest asking for an extra towel',
        'A fight in the bar',
        'A journalist asking questions',
      ],
      correctIndex: 1,
      explanation: 'Routine requests within your role are Level 1. Handle them yourself.',
    },
    {
      id: 'refund',
      prompt: 'A guest demands a refund. Who decides?',
      options: ['You', 'Any colleague', 'Management (Level 3)', 'The guest'],
      correctIndex: 2,
      explanation: 'Refunds and compensation are Level 3 decisions.',
    },
    {
      id: 'complaint-first-step',
      prompt: 'What is the first thing to do when a guest complains?',
      options: ['Explain why it happened', 'Listen without interrupting', 'Call security', 'Offer a discount'],
      correctIndex: 1,
      explanation: 'Listening first shows the guest you take them seriously.',
    },
    {
      id: 'solved-complaint',
      prompt: 'You solved a guest\'s complaint yourself. Do you still report it?',
      options: [
        'No, it is solved',
        'Yes, tell your supervisor',
        'Only if the guest asks',
        'Only if it happens again',
      ],
      correctIndex: 1,
      explanation: 'Reporting solved complaints helps management spot patterns and fix the cause.',
    },
    {
      id: 'immediate',
      prompt: 'Which of these must go to the duty manager immediately?',
      options: ['A lost umbrella', 'A guest asking for the Wi-Fi password', 'A guest who has fallen and is hurt', 'A late room-service order'],
      correctIndex: 2,
      explanation: 'Any injury is reported immediately, never at the end of a shift.',
    },
  ],
} satisfies ModuleInput
