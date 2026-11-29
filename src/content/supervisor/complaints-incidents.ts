import type { ModuleInput } from '../schema'
import taxi from '../situations/supervisor-taxi'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: what supervisors may offer guests, incident report form, when the manager must be called at any hour.
 */
export default {
  id: 'supervisor-complaints',
  number: 3,
  title: 'Complaints, incidents and reports',
  summary: 'Taking over a complaint, knowing what you can offer, and reporting incidents properly.',
  status: 'draft',
  lessons: [
    {
      id: 'taking-over',
      title: 'Taking over a complaint',
      minutes: 6,
      blocks: [
        {
          type: 'text',
          text: 'When a team member calls you to a complaint, the guest is already unhappy. Your calm arrival should make them feel that someone senior is now taking care of it.',
        },
        {
          type: 'steps',
          title: 'When you are called to a complaint',
          steps: [
            'Get a quick summary from your team member first, away from the guest.',
            'Introduce yourself to the guest with your name and role.',
            'Let the guest explain again in their own words, without interrupting.',
            'Apologise sincerely and take ownership: "I will sort this out for you."',
            'Agree a solution and a time, then make sure it happens.',
            'Follow up with the guest later in their stay.',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'What supervisors may offer a guest without asking a manager, such as a discount, a free meal or a room change, and the limits.',
        },
        taxi,
      ],
    },
    {
      id: 'when-to-call',
      title: 'When to call the manager',
      minutes: 3,
      blocks: [
        {
          type: 'checklist',
          title: 'Call the manager straight away, at any hour',
          items: [
            'A guest or staff member is seriously hurt or taken to hospital',
            'Fire, flood, major power failure or any evacuation',
            'Police are called or a crime is reported',
            'A guest asks for compensation beyond your limit',
            'A complaint is threatening to go online or to the press',
          ],
        },
        {
          type: 'scenario',
          situation: 'At 2 am, a guest slips on a wet floor near the pool and cannot stand up. Security is with them and an ambulance is coming.',
          question: 'Do you call the manager now?',
          options: [
            {
              text: 'No. It is 2 am. Tell them in the morning.',
              correct: false,
              feedback: 'Serious injuries must be reported straight away, whatever the time.',
            },
            {
              text: 'Yes. Call the manager now, then write a full incident report.',
              correct: true,
              feedback: 'Right. The manager needs to know now, and the report protects the guest and the hotel.',
            },
            {
              text: 'Only if the guest asks you to.',
              correct: false,
              feedback: 'Reporting a serious injury is not the guest\'s decision.',
            },
          ],
        },
      ],
    },
    {
      id: 'reports',
      title: 'Incident reports',
      minutes: 3,
      blocks: [
        {
          type: 'checklist',
          title: 'A good incident report',
          items: [
            'Is written the same day',
            'Gives the date, time and exact place',
            'Names everyone involved and any witnesses',
            'Describes what happened and what was done, as facts',
            'Includes photos where useful, such as a wet floor or damage',
            'Is signed and handed to the manager',
          ],
        },
        {
          type: 'callout',
          tone: 'tip',
          text: 'Ask yourself: could someone who was not there understand exactly what happened from this report? If not, add more detail.',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'summary-first',
      prompt: 'You are called to a complaint at reception. What do you do first?',
      options: [
        'Tell the guest the hotel is not at fault',
        'Get a quick summary from your team member away from the guest',
        'Offer a full refund',
        'Ask the guest to write an email',
      ],
      correctIndex: 1,
      explanation: 'A quick summary means you arrive informed and the guest does not have to start from nothing.',
    },
    {
      id: 'ownership',
      prompt: 'Which phrase best shows you are taking ownership?',
      options: [
        '"That is not my department."',
        '"I will sort this out for you."',
        '"You should have told us earlier."',
        '"It happens all the time."',
      ],
      correctIndex: 1,
      explanation: 'Taking ownership tells the guest the problem is now in safe hands.',
    },
    {
      id: 'injury-2am',
      prompt: 'A guest is seriously hurt at 2 am. When do you tell the manager?',
      options: ['In the morning', 'Straight away', 'At the end of the week', 'Only if the guest complains'],
      correctIndex: 1,
      explanation: 'Serious injuries are reported to the manager straight away, at any hour.',
    },
    {
      id: 'over-limit',
      prompt: 'A guest asks for compensation beyond what you are allowed to offer. What do you do?',
      options: [
        'Agree to it anyway',
        'Refuse and walk away',
        'Explain you will involve the manager, and call them',
        'Tell the guest to leave a review',
      ],
      correctIndex: 2,
      explanation: 'Stay within your limits and bring in the manager for anything above them.',
    },
    {
      id: 'report-day',
      prompt: 'When should an incident report be written?',
      options: ['The same day', 'Within a month', 'Only if asked', 'At the end of the year'],
      correctIndex: 0,
      explanation: 'Write it the same day, while details are clear.',
    },
  ],
} satisfies ModuleInput
