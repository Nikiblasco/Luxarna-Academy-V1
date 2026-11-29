import type { ModuleInput } from '../schema'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: booking system name, ID required at check-in, deposit rule, check-in and check-out times.
 */
export default {
  id: 'reception-welcome',
  number: 1,
  title: 'Welcoming guests at the front desk',
  summary: 'First impressions, checking a guest in, and what to do when an arrival goes wrong.',
  status: 'draft',
  lessons: [
    {
      id: 'first-impressions',
      title: 'First impressions',
      minutes: 3,
      blocks: [
        {
          type: 'text',
          text: 'For most guests, reception is the first and the last person they meet at Luxarna. How you welcome them shapes how they feel about the whole stay.',
        },
        {
          type: 'checklist',
          title: 'Your desk, every shift',
          items: [
            'Desk clear, clean and tidy',
            'Uniform neat and name badge on',
            "Today's arrivals and departures checked",
            'Rooms that are ready confirmed with housekeeping',
            'Pens, forms and room keys ready',
          ],
        },
        {
          type: 'doDont',
          do: [
            'Look up and greet a guest as soon as they reach the desk',
            'Stand up straight and smile',
            'Use the guest\'s name once you know it',
          ],
          dont: [
            'Finish typing before you acknowledge a guest',
            'Eat, drink or chew gum at the desk',
            'Chat with colleagues while a guest waits',
          ],
        },
      ],
    },
    {
      id: 'check-in',
      title: 'Checking a guest in',
      minutes: 4,
      blocks: [
        {
          type: 'steps',
          title: 'Check-in, step by step',
          steps: [
            'Greet the guest: "Good evening, welcome to Luxarna."',
            'Ask for their name and find the reservation.',
            'Confirm the room type, the dates and the rate.',
            'Ask for the identification the hotel requires.',
            'Take payment or a deposit, following hotel policy.',
            'Explain the essentials: breakfast times, Wi-Fi, check-out time and how to reach reception.',
            'Hand over the key and offer help with luggage.',
            'Wish them a pleasant stay.',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'Which booking system we use, which ID is required at check-in, the deposit rule, and the official check-in and check-out times.',
        },
        {
          type: 'scenario',
          situation:
            'A guest arrives at 10 in the morning. Their room will not be ready until 2 in the afternoon. They have travelled overnight and look tired.',
          question: 'What do you do?',
          options: [
            {
              text: 'Ask them to come back at 2.',
              correct: false,
              feedback: 'Correct about the time, but it leaves a tired guest with nowhere to go.',
            },
            {
              text: 'Apologise, store their luggage, invite them to the restaurant or lounge, and promise to call them as soon as the room is ready.',
              correct: true,
              feedback: 'Right. They know what will happen and they are looked after while they wait.',
            },
            {
              text: 'Give them a more expensive room that is ready, without asking anyone.',
              correct: false,
              feedback: 'Upgrades are not your decision to make alone. Ask your supervisor if you think one is possible.',
            },
          ],
        },
      ],
    },
    {
      id: 'arrival-problems',
      title: 'When an arrival goes wrong',
      minutes: 3,
      blocks: [
        {
          type: 'checklist',
          title: 'Common problems at check-in',
          items: [
            'No booking can be found',
            'The booking has different dates or a different room',
            'Payment is declined',
            'The hotel is full',
          ],
        },
        {
          type: 'steps',
          title: 'If you cannot find a booking',
          steps: [
            'Stay calm and do not blame the guest.',
            'Check the spelling of their name and any other names it could be under.',
            'Ask for a booking reference or confirmation message.',
            'If you still cannot find it, call your supervisor before saying anything is wrong.',
          ],
        },
        {
          type: 'callout',
          tone: 'tip',
          text: 'Problems at check-in are remembered for the whole stay. Fixing them quickly and kindly is one of the most valuable things you do.',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'greet-timing',
      prompt: 'You are typing an email when a guest arrives at the desk. What do you do?',
      options: [
        'Finish the email, then greet them',
        'Look up and greet them straight away',
        'Raise a finger to show you will be one minute',
        'Ask a colleague to help them',
      ],
      correctIndex: 1,
      explanation: 'The guest comes first. The email can wait.',
    },
    {
      id: 'confirm-details',
      prompt: 'During check-in, what must you confirm with the guest?',
      options: [
        'Their job and where they work',
        'The room type, the dates and the rate',
        'How they heard about Luxarna',
        'Whether they will eat in the restaurant',
      ],
      correctIndex: 1,
      explanation: 'Confirming the room, dates and rate at check-in prevents disputes at check-out.',
    },
    {
      id: 'early-arrival',
      prompt: 'A guest arrives before their room is ready. What is the best response?',
      options: [
        'Ask them to come back later',
        'Store their luggage, offer somewhere to wait, and call them when the room is ready',
        'Give them any free room, even a more expensive one',
        'Tell them check-in time is printed on their booking',
      ],
      correctIndex: 1,
      explanation: 'Look after the guest while they wait and tell them exactly what will happen.',
    },
    {
      id: 'no-booking',
      prompt: 'You cannot find a guest\'s booking. What should you do before calling your supervisor?',
      options: [
        'Tell the guest they did not book',
        'Check the spelling, try other names and ask for a booking reference',
        'Ask them to book again and pay now',
        'Send them to another hotel',
      ],
      correctIndex: 1,
      explanation: 'Most missing bookings are a spelling or name issue. Check calmly before involving your supervisor.',
    },
  ],
} satisfies ModuleInput