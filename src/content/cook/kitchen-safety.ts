import type { ModuleInput } from '../schema'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: gas shut-off and fire blanket locations, first aid kit, how orders reach the kitchen. Verify all safety steps.
 */
export default {
  id: 'kitchen-safety',
  number: 3,
  title: 'Working safely and service',
  summary: 'Knives, burns, kitchen fires and gas, and sending out every plate right.',
  status: 'draft',
  lessons: [
    {
      id: 'knives-burns',
      title: 'Knives and burns',
      minutes: 3,
      blocks: [
        {
          type: 'doDont',
          do: [
            'Keep knives sharp. Blunt knives slip',
            'Cut away from your body on a board that does not slide',
            'Carry a knife pointing down, close to your side',
            'Say "Hot behind!" or "Knife behind!" when you pass people',
            'Use dry oven cloths for hot pans',
          ],
          dont: [
            'Leave knives in a sink full of water',
            'Try to catch a falling knife',
            'Leave pan handles sticking out over the edge of the stove',
          ],
        },
        {
          type: 'steps',
          title: 'If you burn yourself',
          steps: [
            'Cool the burn under cool running water for at least 20 minutes.',
            'Remove rings or watches near the burn before it swells.',
            'Cover it loosely with cling film or a clean dressing.',
            'Tell your supervisor, and get medical help for anything larger than a small burn.',
          ],
        },
      ],
    },
    {
      id: 'fire-gas',
      title: 'Kitchen fires and gas',
      minutes: 4,
      blocks: [
        {
          type: 'callout',
          tone: 'safety',
          title: 'Never put water on burning oil',
          text: 'Water on a fat or oil fire makes it explode into a fireball. Turn off the heat and smother the flames instead.',
        },
        {
          type: 'steps',
          title: 'If a pan of oil catches fire',
          steps: [
            'Turn off the heat if you can do it safely.',
            'Cover the pan with a lid, a baking tray or a fire blanket.',
            'Leave it covered. Do not move the pan.',
            'If the fire spreads, raise the alarm, leave, and follow the evacuation plan.',
          ],
        },
        {
          type: 'steps',
          title: 'If you smell gas',
          steps: [
            'Do not switch any lights or equipment on or off, and do not light anything.',
            'Turn off the gas supply at the shut-off valve if you can do it safely.',
            'Open doors and windows.',
            'Get everyone out of the kitchen and tell your supervisor.',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'Where the gas shut-off valve, the fire blanket, the fire extinguishers and the first aid kit are in the Luxarna kitchen.',
        },
      ],
    },
    {
      id: 'service',
      title: 'Service: every plate right',
      minutes: 3,
      blocks: [
        {
          type: 'steps',
          title: 'From order to pass',
          steps: [
            'Read each order ticket fully, including notes and allergies.',
            'Call out the order so the team knows what is coming.',
            'Cook dishes so that everything for one table is ready together.',
            'Check every plate before it leaves: right dish, hot, clean rim, looks like the standard.',
            'Tell the server about any change or delay, so they can tell the guest.',
          ],
        },
        {
          type: 'scenario',
          situation: 'It is a busy service. A steak you are plating looks overcooked compared with what the ticket asked for.',
          question: 'What do you do?',
          options: [
            {
              text: 'Send it. The guest probably won\'t notice.',
              correct: false,
              feedback: 'The guest asked for it a certain way. It will come back, and the guest will wait even longer.',
            },
            {
              text: 'Cook a new steak and tell the server about the short delay.',
              correct: true,
              feedback: 'Right. A short delay is better than a disappointing plate.',
            },
            {
              text: 'Hide it under extra sauce.',
              correct: false,
              feedback: 'Guests notice, and it is dishonest. Cook it again.',
            },
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'oil-fire',
      prompt: 'A pan of oil catches fire. What do you do?',
      options: [
        'Throw water on it',
        'Carry it outside',
        'Turn off the heat and cover the pan with a lid or fire blanket',
        'Blow on it',
      ],
      correctIndex: 2,
      explanation: 'Cut the heat and smother the flames. Water on burning oil causes an explosion of fire.',
    },
    {
      id: 'gas-smell',
      prompt: 'You smell gas in the kitchen. Which of these must you NOT do?',
      options: [
        'Open windows and doors',
        'Switch lights or equipment on or off',
        'Get everyone out',
        'Tell your supervisor',
      ],
      correctIndex: 1,
      explanation: 'A spark from a switch can ignite the gas.',
    },
    {
      id: 'burn-cool',
      prompt: 'How long should you cool a burn under running water?',
      options: ['A few seconds', 'At least 20 minutes', 'Until it stops hurting', 'You should not use water'],
      correctIndex: 1,
      explanation: 'At least 20 minutes of cool running water reduces the damage.',
    },
    {
      id: 'knife-sink',
      prompt: 'Why should you never leave a knife in a sink full of water?',
      options: [
        'It makes the knife rust',
        'Someone could reach in and cut themselves',
        'It blunts the blade',
        'It wastes water',
      ],
      correctIndex: 1,
      explanation: 'A hidden knife in soapy water is a serious cut waiting to happen.',
    },
    {
      id: 'plate-check',
      prompt: 'What do you check before a plate leaves the kitchen?',
      options: [
        'Only that it is hot',
        'Right dish, hot, clean rim, and it looks like the standard',
        'That the server is ready',
        'Nothing, the server will check',
      ],
      correctIndex: 1,
      explanation: 'The final check at the pass is the last chance to get it right.',
    },
  ],
  signOff: 'I know what to do in a kitchen fire and if I smell gas.',
} satisfies ModuleInput
