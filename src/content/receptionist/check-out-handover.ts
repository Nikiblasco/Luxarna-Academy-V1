import type { ModuleInput } from '../schema'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: payment methods accepted at the desk, cash handling rules, who can change a bill.
 */
export default {
  id: 'reception-checkout',
  number: 2,
  title: 'Check-out, payments and handover',
  summary: 'Checking a guest out, handling money and receipts, and handing over your shift.',
  status: 'draft',
  lessons: [
    {
      id: 'check-out',
      title: 'Checking a guest out',
      minutes: 3,
      blocks: [
        {
          type: 'steps',
          title: 'Check-out, step by step',
          steps: [
            'Greet the guest and ask how their stay was.',
            'Go through the bill with them, line by line.',
            'Take payment using an accepted method.',
            'Give a receipt.',
            'Collect the room key.',
            'Thank them and invite them back to Luxarna.',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'The payment methods we accept at the desk, and how online payments made on the website appear on a bill.',
        },
        {
          type: 'scenario',
          situation: 'At check-out, a guest says they did not order the two drinks on their bill from the bar.',
          question: 'What do you do?',
          options: [
            {
              text: 'Remove the drinks from the bill to keep them happy.',
              correct: false,
              feedback: 'Changing a bill needs a supervisor\'s approval, even when the amount is small.',
            },
            {
              text: 'Apologise, explain you will check it now, and call your supervisor to look at the bar records.',
              correct: true,
              feedback: 'Right. You took it seriously and passed the decision to the person who can make it.',
            },
            {
              text: 'Tell them the system is never wrong.',
              correct: false,
              feedback: 'Mistakes happen. Arguing makes the guest feel accused.',
            },
          ],
        },
      ],
    },
    {
      id: 'money-and-receipts',
      title: 'Money and receipts',
      minutes: 3,
      blocks: [
        {
          type: 'doDont',
          do: [
            'Count cash in front of the guest',
            'Give a receipt for every payment',
            'Record every payment straight away',
            'Keep the cash drawer closed and locked when you step away',
          ],
          dont: [
            'Put money in your pocket, even for a moment',
            'Change a bill without your supervisor\'s approval',
            'Accept a payment without recording it',
          ],
        },
        {
          type: 'callout',
          tone: 'safety',
          text: 'Never write down, repeat aloud or keep a guest\'s card number or PIN. Never ask a guest for their PIN.',
        },
      ],
    },
    {
      id: 'shift-handover',
      title: 'Handing over your shift',
      minutes: 3,
      blocks: [
        {
          type: 'text',
          text: 'A good handover means the next person can carry on without asking you anything. A poor one means a guest gets forgotten.',
        },
        {
          type: 'checklist',
          title: 'Include in every handover',
          items: [
            'Arrivals still expected',
            'Guests with open requests or complaints',
            'Messages not yet passed on',
            'Maintenance problems reported',
            'Cash counted and matching the records',
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'bill-dispute',
      prompt: 'A guest disputes an item on their bill. What do you do?',
      options: [
        'Remove it straight away',
        'Tell them the bill is correct',
        'Apologise, check it, and involve your supervisor',
        'Ask them to pay now and complain later',
      ],
      correctIndex: 2,
      explanation: 'Changing a bill needs your supervisor\'s approval. Take the complaint seriously and pass it on.',
    },
    {
      id: 'cash-count',
      prompt: 'How should you count cash a guest gives you?',
      options: ['Quickly, out of sight', 'In front of the guest', 'Later, at the end of the shift', 'Only if the guest asks'],
      correctIndex: 1,
      explanation: 'Counting in front of the guest avoids any disagreement about the amount.',
    },
    {
      id: 'card-pin',
      prompt: 'A guest\'s card is not working. Can you ask for their PIN to try it yourself?',
      options: ['Yes, if they agree', 'Yes, if it is quick', 'Never', 'Only for large bills'],
      correctIndex: 2,
      explanation: 'Never ask for, write down or keep a card number or PIN.',
    },
    {
      id: 'handover-content',
      prompt: 'Which of these belongs in a shift handover?',
      options: [
        'What you ate for lunch',
        'Guests with open requests or complaints',
        'Your opinion of other staff',
        'Nothing, if your shift was quiet',
      ],
      correctIndex: 1,
      explanation: 'Open requests and complaints must be handed over so no guest is forgotten.',
    },
  ],
  signOff: 'I understand the front desk rules for money, receipts and shift handover.',
} satisfies ModuleInput