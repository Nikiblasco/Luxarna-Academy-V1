import type { ModuleInput } from '../schema'

/**
 * DRAFT written by Claude. Management to review.
 * Updated with management's changes: appearance and tidy reception, booking channels, house policies,
 * invoices, ID, check-in 1 pm / check-out 11 am, Booking.com rates.
 * CLIENT: the exact consequences of breaking the non-smoking, noise and refund policies.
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
      minutes: 4,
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
            "Today's arrivals and departures checked",
            'Rooms that are ready confirmed with housekeeping',
            'Pens, forms and room keys ready',
          ],
        },
        {
          type: 'checklist',
          title: 'Your appearance',
          items: [
            'Uniform clean, ironed and complete, with your name badge on',
            'Hair neat and tidy, and nails short and clean',
            'Shoes clean and polished',
            'Simple jewellery and light perfume or cologne only',
            'Fresh breath: no eating strong food just before your shift',
          ],
        },
        {
          type: 'checklist',
          title: 'A tidy reception area',
          items: [
            'Floor swept and the entrance free of dirt and litter',
            'Seats, cushions and the coffee table neat and wiped',
            'No phones, food, drinks or personal bags on the desk',
            'Bins emptied and plants healthy',
            'Lights on and the air conditioning comfortable',
          ],
        },
        {
          type: 'callout',
          tone: 'tip',
          text: 'Walk to the entrance at the start of every shift and look at reception the way an arriving guest would. Fix anything you would not want them to see.',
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
      minutes: 5,
      blocks: [
        {
          type: 'steps',
          title: 'Check-in, step by step',
          steps: [
            'Greet the guest: "Good evening, welcome to Luxarna."',
            'Ask for their name and find the reservation. Confirm whether it was booked through Booking.com, our website or WhatsApp.',
            'Confirm the room type, the dates and the rate.',
            'Ask for a valid ID and check it carefully.',
            'Make the guest aware of our non-smoking, no-noise and refund policies, and what happens if they are broken.',
            'Take payment, following hotel policy, then ask the guest if they would like an invoice.',
            'Explain the essentials: breakfast times, Wi-Fi, check-out time and how to reach reception.',
            'Hand over the key and offer help with luggage.',
            'Wish them a pleasant stay.',
          ],
        },
        {
          type: 'checklist',
          title: 'Remember at every check-in',
          items: [
            "ID is required for every guest: a driver's licence, voter's card, international passport or another valid ID. Always check it matches the guest",
            'Check-in time is 1:00 pm and check-out time is always 11:00 am',
            'Booking.com rates are higher, so always confirm the rate with management',
          ],
        },
        {
          type: 'callout',
          tone: 'tip',
          title: 'Reminder',
          text: 'Never hand over a key before you have seen and checked the guest\'s ID. Look at the photo, then at the guest, and check the name matches the booking.',
        },
        {
          type: 'scenario',
          situation:
            'A guest arrives at 10 in the morning. Check-in is at 1 in the afternoon and their room is not ready yet. They have travelled overnight and look tired.',
          question: 'What do you do?',
          options: [
            {
              text: 'Ask them to come back at 1.',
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
      id: 'guest-id',
      prompt: 'Which guests must show a valid ID at check-in?',
      options: [
        'Only foreign guests',
        'Only guests who booked on Booking.com',
        'Every guest',
        'Only guests who pay in cash',
      ],
      correctIndex: 2,
      explanation: "ID is required for every guest, and you always check it matches the person in front of you.",
    },
    {
      id: 'check-times',
      prompt: 'What are Luxarna\'s check-in and check-out times?',
      options: [
        'Check-in 12:00 pm, check-out 12:00 pm',
        'Check-in 1:00 pm, check-out 11:00 am',
        'Check-in 2:00 pm, check-out 10:00 am',
        'Any time the guest likes',
      ],
      correctIndex: 1,
      explanation: 'Check-in is at 1:00 pm and check-out is always at 11:00 am.',
    },
    {
      id: 'booking-com',
      prompt: 'A guest booked through Booking.com. What must you do about the rate?',
      options: [
        'Charge the website rate instead',
        'Confirm the rate with management, because Booking.com rates are higher',
        'Give a discount to match WhatsApp bookings',
        'Nothing, the rate never matters',
      ],
      correctIndex: 1,
      explanation: 'Booking.com rates are higher, so the rate is always confirmed with management.',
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