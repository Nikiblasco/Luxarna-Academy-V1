import type { ModuleInput } from '../schema'
import peanutSauce from '../situations/kitchen-peanut-sauce'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: verify every temperature against the hotel's food safety plan, board colours, allergen records.
 */
export default {
  id: 'kitchen-food-safety',
  number: 2,
  title: 'Safe food: storage, cooking and allergies',
  summary: 'Keeping food at safe temperatures, preventing cross-contamination, and handling allergies.',
  status: 'draft',
  lessons: [
    {
      id: 'temperatures',
      title: 'Safe temperatures',
      minutes: 4,
      blocks: [
        {
          type: 'text',
          text: 'Germs grow fastest in warm food, between about 5°C and 63°C. Keeping food cold or hot, and not in between, keeps it safe.',
        },
        {
          type: 'checklist',
          title: 'Temperatures to remember',
          items: [
            'Fridge: 5°C or colder',
            'Freezer: -18°C or colder',
            'Cooking: at least 75°C in the thickest part',
            'Keeping food hot for service: 63°C or hotter',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'Confirm these temperatures against the Luxarna food safety plan, and say how and when fridge temperatures are recorded.',
        },
        {
          type: 'doDont',
          do: [
            'Defrost food in the fridge, not on the counter',
            'Cool cooked food quickly, then refrigerate it',
            'Label stored food with what it is and the date',
            'Use older stock first',
          ],
          dont: [
            'Refreeze food that has been defrosted',
            'Leave cooked food out at room temperature',
            'Use food past its use-by date',
          ],
        },
      ],
    },
    {
      id: 'cross-contamination',
      title: 'Stopping cross-contamination',
      minutes: 3,
      blocks: [
        {
          type: 'text',
          text: 'Cross-contamination is when germs move from raw food to food that will not be cooked again, through hands, boards, knives, cloths or drips.',
        },
        {
          type: 'checklist',
          title: 'The rules',
          items: [
            'Use separate coloured boards and knives for raw meat, fish, vegetables and cooked food',
            'Store raw meat and fish on the bottom shelves of the fridge, below cooked and ready-to-eat food',
            'Keep all food covered',
            'Wash your hands after touching raw food',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'Which board colour is used for which food in the Luxarna kitchen.',
        },
      ],
    },
    {
      id: 'allergies',
      title: 'Allergies',
      minutes: 5,
      blocks: [
        {
          type: 'callout',
          tone: 'safety',
          title: 'An allergy can kill',
          text: 'For some guests, a tiny amount of nuts, shellfish or another food can cause a reaction that stops them breathing. Treat every allergy as serious.',
        },
        {
          type: 'steps',
          title: 'When a dish is for a guest with an allergy',
          steps: [
            'Read the order carefully and confirm the allergy with the server.',
            'Check every ingredient, including sauces, oils and seasonings.',
            'Wash your hands, and use clean boards, knives and pans.',
            'Cook and plate the dish separately.',
            'Hand it to the server yourself and say it is the allergy dish.',
            'If you are not completely sure the dish is safe, say so. Never guess.',
          ],
        },
        peanutSauce,
      ],
    },
  ],
  quiz: [
    {
      id: 'fridge-temp',
      prompt: 'What temperature should a fridge be?',
      options: ['5°C or colder', '10°C', '15°C', 'Room temperature'],
      correctIndex: 0,
      explanation: 'At 5°C or colder, germs grow very slowly.',
    },
    {
      id: 'cook-temp',
      prompt: 'Cooked food should reach at least what temperature in the thickest part?',
      options: ['40°C', '55°C', '75°C', '100°C every time'],
      correctIndex: 2,
      explanation: 'At least 75°C in the thickest part kills harmful germs.',
    },
    {
      id: 'raw-shelf',
      prompt: 'Where should raw meat be stored in the fridge?',
      options: [
        'On the top shelf',
        'On the bottom shelves, below cooked food',
        'Next to the salad',
        'Anywhere, if it is covered',
      ],
      correctIndex: 1,
      explanation: 'Raw meat goes at the bottom so it can never drip onto ready-to-eat food.',
    },
    {
      id: 'defrost',
      prompt: 'How should frozen chicken be defrosted?',
      options: [
        'On the counter overnight',
        'In the fridge',
        'In warm water by the stove',
        'In the sun',
      ],
      correctIndex: 1,
      explanation: 'Defrosting in the fridge keeps the chicken out of the warm temperatures where germs grow.',
    },
    {
      id: 'allergy-unsure',
      prompt: 'You are not sure whether a dish is safe for a guest with an allergy. What do you do?',
      options: [
        'Serve it and hope for the best',
        'Remove the most likely ingredient',
        'Check every ingredient, and if you still are not sure, say it is not safe',
        'Ask the guest to decide',
      ],
      correctIndex: 2,
      explanation: 'Never guess with allergies. If you cannot be sure, the dish is not safe.',
    },
  ],
  signOff: 'I will keep food at safe temperatures, prevent cross-contamination, and never guess about allergies.',
} satisfies ModuleInput
