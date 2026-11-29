import type { ModuleInput } from '../schema'
import missingBracelet from '../situations/hk-missing-bracelet'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: lost property book or system, how long items are kept, maintenance request process.
 */
export default {
  id: 'hk-guest-property',
  number: 3,
  title: 'Guest property and reporting',
  summary: "Respecting guests' belongings, handling lost property, and reporting problems you find.",
  status: 'draft',
  lessons: [
    {
      id: 'guest-belongings',
      title: "Respecting guests' belongings",
      minutes: 5,
      blocks: [
        {
          type: 'text',
          text: 'Guests trust us with their rooms and everything in them. One missing item, or one guest who feels watched, can damage the hotel\'s name.',
        },
        {
          type: 'doDont',
          do: [
            'Clean around money, phones, jewellery and laptops without touching them',
            'Keep the door open while you work in an occupied room',
            'Lock the room every time you leave it, even for a minute',
          ],
          dont: [
            'Open bags, luggage, drawers or the safe',
            'Read guests\' papers or look at their phones or screens',
            'Let anyone into a room, even someone who says it is theirs. Send them to reception',
          ],
        },
        {
          type: 'scenario',
          situation:
            'You are cleaning a room when a man comes to the door. He says it is his room and he forgot his key. You have never seen him before.',
          question: 'What do you do?',
          options: [
            {
              text: 'Let him in. He knows the room number, so it must be his.',
              correct: false,
              feedback: 'Knowing a room number proves nothing. Letting the wrong person in puts a guest at risk.',
            },
            {
              text: 'Politely ask him to go to reception, where they will check his identity and give him a key.',
              correct: true,
              feedback: 'Right. Only reception can confirm who a guest is.',
            },
            {
              text: 'Ask him to wait inside while you finish cleaning.',
              correct: false,
              feedback: 'That still lets an unconfirmed person into a guest room.',
            },
          ],
        },
        missingBracelet,
      ],
    },
    {
      id: 'lost-property',
      title: 'Lost property',
      minutes: 3,
      blocks: [
        {
          type: 'steps',
          title: 'When you find something a guest left behind',
          steps: [
            'Do not keep it, use it or give it away, however small or cheap it seems.',
            'Note the room number, the date, the time and where you found it.',
            'Hand it to your supervisor straight away.',
            'Make sure it is recorded in the lost property book.',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'Where lost property is recorded and stored, and how long items are kept.',
        },
        {
          type: 'callout',
          tone: 'tip',
          text: 'A guest who gets back a forgotten charger or ring often remembers that more than anything else about their stay.',
        },
      ],
    },
    {
      id: 'reporting',
      title: 'Reporting what you find',
      minutes: 3,
      blocks: [
        {
          type: 'text',
          text: 'Housekeepers see every room every day. You are often the first to notice that something is wrong.',
        },
        {
          type: 'checklist',
          title: 'Report to your supervisor',
          items: [
            'Anything broken or not working: lights, air conditioning, TV, taps, locks',
            'Leaks, damp, bad smells or signs of insects',
            'Damage caused by a guest, such as burns, stains or broken furniture',
            'A guest who seems unwell or in danger',
            'Weapons, drugs or anything that worries you',
          ],
        },
        {
          type: 'callout',
          tone: 'safety',
          text: 'If something could hurt someone, such as a loose socket or broken glass, keep guests away from it and report it immediately.',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'money-on-table',
      prompt: 'There is cash on the bedside table of a stay-over room. What do you do?',
      options: [
        'Put it in the drawer for safety',
        'Clean around it without touching it',
        'Take it to reception',
        'Count it and leave a note',
      ],
      correctIndex: 1,
      explanation: 'Never touch a guest\'s money or valuables. Clean around them.',
    },
    {
      id: 'stranger-key',
      prompt: 'Someone at the door says the room is theirs but they have no key. What do you do?',
      options: [
        'Let them in if they know the room number',
        'Ask them to go to reception to get a key',
        'Let them in if they are polite',
        'Ask them what is in the room',
      ],
      correctIndex: 1,
      explanation: 'Only reception can confirm a guest\'s identity and give them a key.',
    },
    {
      id: 'found-item',
      prompt: 'You find a phone charger left in a check-out room. What do you do?',
      options: [
        'Keep it, because it is cheap',
        'Leave it in the room for the next guest',
        'Hand it to your supervisor and make sure it is recorded',
        'Put it in the staff room for anyone to use',
      ],
      correctIndex: 2,
      explanation: 'Every left item, however small, goes to your supervisor and is recorded.',
    },
    {
      id: 'leaving-room',
      prompt: 'You need to fetch towels from your cart down the corridor. What do you do with the room door?',
      options: [
        'Leave it open, you will only be a minute',
        'Lock it',
        'Prop it open with the bin',
        'Ask the guest next door to watch it',
      ],
      correctIndex: 1,
      explanation: 'Lock the room every time you leave it, even for a minute.',
    },
    {
      id: 'broken-socket',
      prompt: 'You notice a loose electrical socket hanging from the wall. What do you do?',
      options: [
        'Push it back in and carry on',
        'Mention it at the end of your shift',
        'Keep guests away from it and report it immediately',
        'Put a towel over it',
      ],
      correctIndex: 2,
      explanation: 'Anything that could hurt someone is reported straight away.',
    },
  ],
} satisfies ModuleInput
