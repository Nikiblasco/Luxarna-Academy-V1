import type { ModuleInput } from '../schema'
import cleaningOrder from '../situations/hk-cleaning-order'
import roomInspection from '../situations/hk-room-inspection'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: room cleaning times, cart contents, amenities per room type, Do Not Disturb rule.
 */
export default {
  id: 'hk-room-cleaning',
  number: 1,
  title: 'Cleaning a guest room',
  summary: 'Getting ready, entering a room the right way, and cleaning in the right order.',
  status: 'draft',
  lessons: [
    {
      id: 'before-you-start',
      title: 'Before you start',
      minutes: 3,
      blocks: [
        {
          type: 'text',
          text: 'A clean room is the reason guests come back. Guests notice a hair on the pillow or dust on the mirror long before they notice anything else.',
        },
        {
          type: 'checklist',
          title: 'Your cart, before every shift',
          items: [
            'Clean bed linen and towels for every room on your list',
            'Guest amenities: soap, shampoo, toilet paper, water',
            'Cleaning products, all in labelled bottles',
            'Coloured cloths, gloves and bin bags',
            'Your room list for today',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'What goes on the cart, which amenities each room type gets, and the times rooms must be ready by.',
        },
        {
          type: 'steps',
          title: 'Entering a guest room',
          steps: [
            'Check for a Do Not Disturb sign. If there is one, do not knock. Come back later.',
            'Knock firmly and say "Housekeeping".',
            'Wait about 10 seconds, then knock and announce again.',
            'Open the door slowly, announcing "Housekeeping" again as you enter.',
            'If the guest is inside, apologise and ask when you may come back.',
            'Leave the door open, with your cart across the doorway, while you clean.',
          ],
        },
      ],
    },
    {
      id: 'cleaning-order',
      title: 'The cleaning order',
      minutes: 6,
      blocks: [
        {
          type: 'text',
          text: 'Always clean in the same order. You work faster, you never forget a step, and dust always falls onto areas you have not cleaned yet.',
        },
        {
          type: 'steps',
          title: 'Room cleaning, step by step',
          steps: [
            'Open the curtains and windows to let in light and air.',
            'Strip the bed and put the dirty linen straight into your linen bag.',
            'Empty the bins and remove rubbish and used cups.',
            'Dust from top to bottom: high shelves first, then surfaces, then skirting.',
            'Clean the bathroom.',
            'Make the bed with fresh linen.',
            'Restock amenities, towels and water.',
            'Vacuum or mop the floor, finishing at the door.',
            'Do a final check from the doorway, as if you were the guest.',
          ],
        },
        {
          type: 'callout',
          tone: 'tip',
          title: 'The final check',
          text: 'Stand in the doorway and look at the room like a guest seeing it for the first time. Check the mirror, the pillows, under the bed and the bathroom floor.',
        },
        {
          type: 'scenario',
          situation:
            'You are halfway through cleaning a room when you notice you have run out of fresh pillowcases.',
          question: 'What do you do?',
          options: [
            {
              text: 'Turn the used pillowcases inside out and put them back.',
              correct: false,
              feedback: 'Never reuse linen. A guest should always sleep on fresh, clean linen.',
            },
            {
              text: 'Finish the rest of the room, then fetch fresh pillowcases before you mark the room as ready.',
              correct: true,
              feedback: 'Right. The room is only ready when everything in it is fresh.',
            },
            {
              text: 'Leave the pillows without cases and mark the room as ready.',
              correct: false,
              feedback: 'A room missing linen is not ready. The guest would notice straight away.',
            },
          ],
        },
        cleaningOrder,
      ],
    },
    {
      id: 'stayover-checkout',
      title: 'Stay-over rooms and check-out rooms',
      minutes: 5,
      blocks: [
        {
          type: 'text',
          text: 'A check-out room is cleaned completely for the next guest. A stay-over room still has a guest in it, so you clean around their belongings.',
        },
        {
          type: 'doDont',
          do: [
            'Tidy and clean around the guest\'s things without moving them far',
            'Fold clothes left on the bed and place them neatly on a chair',
            'Only throw away what is in the bin',
          ],
          dont: [
            'Open drawers, wardrobes, bags or luggage',
            'Throw away papers, bottles or food that are not in the bin',
            'Use the guest\'s phone, TV or bathroom for yourself',
          ],
        },
        {
          type: 'checklist',
          title: 'Extra checks in a check-out room',
          items: [
            'Look under the bed, in drawers and in the wardrobe for left items',
            'Check the safe is open and empty',
            'Report anything broken, stained or missing',
            'Hand any left items to your supervisor as lost property',
          ],
        },
        roomInspection,
      ],
    },
  ],
  quiz: [
    {
      id: 'dnd-sign',
      prompt: 'A room has a Do Not Disturb sign on the door. What do you do?',
      options: [
        'Knock quietly once',
        'Do not knock. Come back later and follow the hotel\'s rule if the sign stays all day',
        'Use your key and enter quietly',
        'Skip the room for the rest of the stay',
      ],
      correctIndex: 1,
      explanation: 'Respect the sign. Come back later, and if it stays all day, follow the hotel\'s rule and tell your supervisor.',
    },
    {
      id: 'enter-room',
      prompt: 'How should you enter a guest room?',
      options: [
        'Open the door and call "Housekeeping" once you are inside',
        'Knock, say "Housekeeping", wait, knock and announce again, then open the door slowly',
        'Use your key straight away, because guests are usually out',
        'Phone the room first and enter if nobody answers',
      ],
      correctIndex: 1,
      explanation: 'Knocking and announcing twice gives a guest inside time to answer. It protects them and you.',
    },
    {
      id: 'dust-order',
      prompt: 'Why do you dust from top to bottom?',
      options: [
        'It is faster to reach the top first',
        'So that dust falls onto areas you have not cleaned yet',
        'Because guests look at high shelves first',
        'It does not matter which order you dust in',
      ],
      correctIndex: 1,
      explanation: 'Dust falls downwards. Starting at the top means you never have to clean the same place twice.',
    },
    {
      id: 'stayover-papers',
      prompt: 'In a stay-over room, there are papers and a half-empty bottle on the desk. What do you do?',
      options: [
        'Throw them away to keep the room tidy',
        'Put them in a drawer',
        'Leave them where they are and clean around them',
        'Take them to lost property',
      ],
      correctIndex: 2,
      explanation: 'Only throw away what is in the bin. Anything else belongs to the guest.',
    },
    {
      id: 'checkout-extra',
      prompt: 'Which extra check do you do in a check-out room?',
      options: [
        'Check the safe is open and empty, and look for items left behind',
        'Call the guest to ask how their stay was',
        'Take any food left behind for the staff room',
        'Leave the windows open overnight',
      ],
      correctIndex: 0,
      explanation: 'Guests often leave things in the safe, drawers and wardrobe. Anything found goes to your supervisor as lost property.',
    },
  ],
} satisfies ModuleInput