import type { ModuleInput } from '../schema'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: the products we use, our cloth colours, laundry procedure. Verify all chemical safety rules.
 */
export default {
  id: 'hk-bathrooms-linen',
  number: 2,
  title: 'Bathrooms, linen and chemicals',
  summary: 'Cleaning a bathroom hygienically, handling linen, and using cleaning chemicals safely.',
  status: 'draft',
  lessons: [
    {
      id: 'bathroom',
      title: 'A hygienic bathroom',
      minutes: 4,
      blocks: [
        {
          type: 'text',
          text: 'The bathroom is where guests judge cleanliness most. It must be spotless, dry and smell fresh.',
        },
        {
          type: 'callout',
          tone: 'safety',
          title: 'One cloth colour for each area',
          text: 'Use a separate coloured cloth for the toilet, for the sink and shower, and for glasses and mirrors. A toilet cloth must never touch a sink, a cup or a glass.',
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'Which colour is used for which area at Luxarna.',
        },
        {
          type: 'steps',
          title: 'Bathroom, step by step',
          steps: [
            'Put on gloves and remove used towels, rubbish and toiletries left in the bin.',
            'Apply toilet cleaner inside the bowl and leave it to work.',
            'Clean the shower or bath, walls and taps, then rinse.',
            'Clean the sink, the mirror and the counter.',
            'Clean the toilet last: inside the bowl, the seat on both sides, the base and the flush handle.',
            'Mop the floor and dry every surface so there are no water marks.',
            'Put out fresh towels and restock toilet paper and toiletries.',
          ],
        },
        {
          type: 'scenario',
          situation: 'You finish cleaning the toilet and notice the drinking glasses by the sink are dirty. Your toilet cloth is still in your hand.',
          question: 'What do you do?',
          options: [
            {
              text: 'Give the glasses a quick wipe with the cloth you are holding.',
              correct: false,
              feedback: 'Never. That spreads germs from the toilet to something a guest drinks from.',
            },
            {
              text: 'Replace the glasses with clean ones from your cart.',
              correct: true,
              feedback: 'Right. Glasses are replaced with clean ones, never wiped with a cleaning cloth.',
            },
            {
              text: 'Rinse them under the tap and put them back.',
              correct: false,
              feedback: 'Rinsing is not cleaning. Guests must get properly washed glasses.',
            },
          ],
        },
      ],
    },
    {
      id: 'linen',
      title: 'Handling linen',
      minutes: 3,
      blocks: [
        {
          type: 'doDont',
          do: [
            'Put dirty linen straight into the linen bag',
            'Keep clean and dirty linen apart on your cart',
            'Check every sheet and towel for stains, holes and hairs before using it',
            'Report linen with blood or body fluids to your supervisor and handle it with gloves',
          ],
          dont: [
            'Put linen on the floor, clean or dirty',
            'Shake dirty linen in the room',
            'Use a stained or torn sheet or towel because you are in a hurry',
          ],
        },
        {
          type: 'callout',
          tone: 'tip',
          text: 'If a towel or sheet would not be good enough for you, it is not good enough for a guest.',
        },
      ],
    },
    {
      id: 'chemicals',
      title: 'Using chemicals safely',
      minutes: 3,
      blocks: [
        {
          type: 'callout',
          tone: 'safety',
          title: 'Never mix cleaning products',
          text: 'Mixing bleach with other cleaners, such as toilet cleaner or ammonia, can make a poisonous gas. Use one product at a time and rinse between them.',
        },
        {
          type: 'checklist',
          title: 'Chemical safety rules',
          items: [
            'Wear gloves when using any cleaning product',
            'Only use products from labelled bottles',
            'Never pour a product into a drinks bottle or an unlabelled container',
            'Keep the room aired while you use strong products',
            'Never leave products in a guest room',
          ],
        },
        {
          type: 'steps',
          title: 'If a product gets on your skin or in your eyes',
          steps: [
            'Stop and rinse the skin or eyes with plenty of clean running water for several minutes.',
            'Tell your supervisor straight away.',
            'Show the product label to whoever helps you, so they know what it was.',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'The products used at Luxarna and any special safety instructions on their labels.',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'cloth-colours',
      prompt: 'Why do housekeepers use different coloured cloths?',
      options: [
        'So the cart looks neat',
        'So a toilet cloth never touches a sink, cup or glass',
        'Because each colour cleans better',
        'So supervisors can count the cloths',
      ],
      correctIndex: 1,
      explanation: 'Separate colours stop germs spreading from the toilet to places guests touch with their hands and mouths.',
    },
    {
      id: 'toilet-last',
      prompt: 'When do you clean the toilet in the bathroom routine?',
      options: [
        'First, to get it out of the way',
        'Last, after the shower and sink',
        'Only if it looks dirty',
        'Whenever you have time',
      ],
      correctIndex: 1,
      explanation: 'Cleaning the toilet last keeps the dirtiest area away from cleaner surfaces.',
    },
    {
      id: 'dirty-glasses',
      prompt: 'The drinking glasses in the bathroom are dirty. What do you do?',
      options: [
        'Wipe them with your cleaning cloth',
        'Rinse them under the tap',
        'Replace them with clean glasses from your cart',
        'Leave them for the guest to rinse',
      ],
      correctIndex: 2,
      explanation: 'Glasses are always replaced with properly washed ones.',
    },
    {
      id: 'linen-floor',
      prompt: 'Where should dirty linen go when you strip a bed?',
      options: [
        'On the floor until you finish the room',
        'Straight into the linen bag',
        'On a chair in the corridor',
        'In the bathtub',
      ],
      correctIndex: 1,
      explanation: 'Linen never goes on the floor, clean or dirty.',
    },
    {
      id: 'mix-chemicals',
      prompt: 'Is it safe to mix bleach with another cleaner to make it stronger?',
      options: [
        'Yes, if you wear gloves',
        'Yes, if the room has a window',
        'No. Mixing products can make a poisonous gas',
        'Only with toilet cleaner',
      ],
      correctIndex: 2,
      explanation: 'Never mix cleaning products. Use one at a time and rinse between them.',
    },
  ],
  signOff: 'I will use coloured cloths correctly and never mix cleaning products.',
} satisfies ModuleInput
