import type { ModuleInput } from '../schema'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: kitchen uniform, cleaning schedule, who to tell when unwell. Verify all hygiene rules.
 */
export default {
  id: 'kitchen-hygiene',
  number: 1,
  title: 'Kitchen hygiene',
  summary: 'Personal hygiene, handwashing, and keeping the kitchen clean as you work.',
  status: 'draft',
  lessons: [
    {
      id: 'personal-hygiene',
      title: 'Personal hygiene',
      minutes: 3,
      blocks: [
        {
          type: 'text',
          text: 'Food poisoning can make guests seriously ill and can close a kitchen. Most of it starts with dirty hands or a cook who is unwell.',
        },
        {
          type: 'checklist',
          title: 'Before every shift',
          items: [
            'Clean uniform and apron',
            'Hair tied back and covered',
            'Nails short and clean, with no nail polish',
            'No jewellery except a plain ring',
            'Cuts covered with a blue waterproof plaster',
          ],
        },
        {
          type: 'callout',
          tone: 'safety',
          title: 'Unwell? Tell your supervisor before your shift',
          text: 'If you have vomiting, diarrhoea or a fever, you must not handle food. Tell your supervisor before your shift, not after.',
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'The Luxarna kitchen uniform, and who to call if you are unwell before a shift.',
        },
      ],
    },
    {
      id: 'handwashing',
      title: 'Handwashing',
      minutes: 3,
      blocks: [
        {
          type: 'steps',
          title: 'Washing your hands properly',
          steps: [
            'Wet your hands with warm running water.',
            'Apply soap.',
            'Rub palms, the backs of your hands, between your fingers, your thumbs and your nails for at least 20 seconds.',
            'Rinse well.',
            'Dry with a paper towel, and use it to turn off the tap.',
          ],
        },
        {
          type: 'checklist',
          title: 'Always wash your hands',
          items: [
            'When you start work and after every break',
            'After handling raw meat, fish, chicken or eggs',
            'After using the toilet',
            'After touching rubbish, your face, hair or phone',
            'After cleaning',
          ],
        },
      ],
    },
    {
      id: 'clean-as-you-go',
      title: 'Clean as you go',
      minutes: 3,
      blocks: [
        {
          type: 'doDont',
          do: [
            'Clean and sanitise surfaces after every task',
            'Wash boards and knives between raw and cooked food',
            'Empty bins before they overflow and keep lids closed',
            'Follow the cleaning schedule and sign it',
          ],
          dont: [
            'Leave dirty equipment piling up during service',
            'Use the same cloth for raw meat areas and other surfaces',
            'Leave food uncovered',
          ],
        },
        {
          type: 'callout',
          tone: 'safety',
          title: 'Pests',
          text: 'If you see insects, rats, mice or their droppings, tell your supervisor immediately and cover or move any food that could be affected.',
        },
        {
          type: 'scenario',
          situation: 'You have just cut raw chicken. The next job is slicing tomatoes for a salad.',
          question: 'What do you do?',
          options: [
            {
              text: 'Wipe the knife on your apron and slice the tomatoes on the same board.',
              correct: false,
              feedback: 'Germs from raw chicken would go straight into food that will not be cooked.',
            },
            {
              text: 'Wash your hands, and use a clean knife and the correct board for vegetables.',
              correct: true,
              feedback: 'Right. Raw meat and ready-to-eat food must never share equipment without washing in between.',
            },
            {
              text: 'Rinse the board with cold water and carry on.',
              correct: false,
              feedback: 'A quick rinse does not remove the germs. Wash and sanitise, or use a clean board.',
            },
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'unwell',
      prompt: 'You wake up with vomiting and diarrhoea before a shift. What do you do?',
      options: [
        'Come to work and wash your hands often',
        'Tell your supervisor before your shift. You must not handle food',
        'Work, but only on cold food',
        'Take medicine and come in',
      ],
      correctIndex: 1,
      explanation: 'You can pass the illness to guests through food. Tell your supervisor before your shift.',
    },
    {
      id: 'handwash-time',
      prompt: 'How long should you rub your hands with soap?',
      options: ['2 seconds', 'At least 20 seconds', 'Only until they look clean', '2 minutes'],
      correctIndex: 1,
      explanation: 'At least 20 seconds, covering every part of both hands.',
    },
    {
      id: 'when-wash',
      prompt: 'When must you wash your hands?',
      options: [
        'Only at the start of your shift',
        'Only after using the toilet',
        'After handling raw meat, the toilet, rubbish, your phone, and after breaks',
        'Only when they look dirty',
      ],
      correctIndex: 2,
      explanation: 'Germs are invisible. Wash your hands at every one of these moments.',
    },
    {
      id: 'cut-finger',
      prompt: 'You have a small cut on your finger. What do you do before handling food?',
      options: [
        'Nothing, it is small',
        'Cover it with a blue waterproof plaster',
        'Wrap it in a paper towel',
        'Work with that hand in your pocket',
      ],
      correctIndex: 1,
      explanation: 'Blue plasters are waterproof and easy to see if one falls into food.',
    },
    {
      id: 'pests',
      prompt: 'You see mouse droppings in the dry store. What do you do?',
      options: [
        'Sweep them up and carry on',
        'Tell your supervisor immediately and protect the food',
        'Mention it at the end of the week',
        'Ignore it if the food is sealed',
      ],
      correctIndex: 1,
      explanation: 'Pests spread disease. Report them immediately.',
    },
  ],
} satisfies ModuleInput
