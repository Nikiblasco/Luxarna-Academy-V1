import type { ModuleInput } from '../schema'

/**
 * DRAFT written by Claude. General safety principles only.
 *
 * CLIENT, MUST REVIEW BEFORE APPROVAL: every procedure here has to match the
 * actual building and the hotel's real arrangements: alarm points, exits,
 * assembly point, extinguisher and first-aid locations, who the first aiders
 * are, emergency phone numbers, and the generator changeover routine.
 * Do not set status to "approved" until management has checked every step.
 */
export default {
  id: 'health-safety',
  number: 5,
  title: 'Health, safety and emergencies',
  summary: 'Fire, injuries, security incidents, power and water failures, evacuation.',
  status: 'draft',
  lessons: [
    {
      id: 'safety-basics',
      title: 'Safety is everyone\'s job',
      minutes: 3,
      blocks: [
        {
          type: 'text',
          text: 'In an emergency, guests look to staff for what to do. Knowing the basics before anything happens is what keeps people safe.',
        },
        {
          type: 'checklist',
          title: 'Know these from your first day',
          items: [
            'The fire exits nearest to where you work',
            'Where the assembly point is',
            'Where the fire extinguishers and first-aid kit are',
            'Who the duty manager is today and how to reach them',
            'The emergency phone numbers',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'Add the assembly point, the emergency phone numbers and where the first-aid kits are kept.',
        },
      ],
    },
    {
      id: 'fire',
      title: 'Fire',
      minutes: 4,
      blocks: [
        {
          type: 'steps',
          title: 'If you discover a fire',
          steps: [
            'Raise the alarm and shout "Fire!" to warn people nearby.',
            'Call the duty manager straight away.',
            'Only use an extinguisher if you have been trained, the fire is small, and you have a clear way out behind you.',
            'Help guests leave by the nearest safe exit.',
            'Go to the assembly point and report to the person taking the roll call.',
          ],
        },
        {
          type: 'callout',
          tone: 'safety',
          text: 'Never use a lift during a fire. Never go back inside for belongings.',
        },
      ],
    },
    {
      id: 'injuries-medical',
      title: 'Injuries and medical emergencies',
      minutes: 3,
      blocks: [
        {
          type: 'steps',
          title: 'If someone is hurt or unwell',
          steps: [
            'Make sure the area is safe for you and for them.',
            'Call for help: the duty manager and a trained first aider.',
            'Do not move the person unless they are in danger where they are.',
            'Stay with them and keep them calm until help arrives.',
            'Report what happened to your supervisor.',
          ],
        },
        {
          type: 'callout',
          tone: 'safety',
          text: 'Do not give a guest any medicine, even a painkiller. Leave that to trained people.',
        },
      ],
    },
    {
      id: 'security',
      title: 'Security incidents and aggressive guests',
      minutes: 4,
      blocks: [
        {
          type: 'steps',
          title: 'If a guest becomes aggressive',
          steps: [
            'Stay calm and keep your voice low.',
            'Keep a safe distance. Do not touch them.',
            'Do not argue or answer back.',
            'Call security or your supervisor.',
            'Move other guests and colleagues away if you can do so safely.',
          ],
        },
        {
          type: 'callout',
          tone: 'safety',
          text: 'Your safety comes first. Never try to physically stop or hold someone.',
        },
        {
          type: 'scenario',
          situation:
            'A guest at the bar is shouting, pushing chairs and threatening the bartender because his card was declined.',
          question: 'You are a waiter nearby. What do you do?',
          options: [
            {
              text: 'Step in between them to protect the bartender.',
              correct: false,
              feedback: 'This puts you in danger and can make him more aggressive. Keep your distance.',
            },
            {
              text: 'Call security or the duty manager, and calmly guide other guests away from the bar.',
              correct: true,
              feedback: 'Right. Get trained help and keep other people safe.',
            },
            {
              text: 'Tell him to calm down or leave.',
              correct: false,
              feedback: 'Telling an angry person to calm down usually makes it worse. Get help instead.',
            },
          ],
        },
      ],
    },
    {
      id: 'utilities-evacuation',
      title: 'Power, water, generator failure and evacuation',
      minutes: 3,
      blocks: [
        {
          type: 'steps',
          title: 'Power, water or generator failure',
          steps: [
            'Stay calm and reassure guests near you.',
            'Tell maintenance and the duty manager straight away.',
            'Give guests honest information: what happened and that it is being handled.',
            'Never touch wires, switchboards or the generator unless it is your job.',
          ],
        },
        {
          type: 'steps',
          title: 'If the building is evacuated',
          steps: [
            'Follow the duty manager\'s instructions.',
            'Guide guests in your area to the nearest safe exit.',
            'Go to the assembly point.',
            'Report to the roll call and stay until you are told you can leave.',
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'fire-first',
      prompt: 'You discover a fire. What do you do first?',
      options: [
        'Try to put it out yourself',
        'Raise the alarm and warn people nearby',
        'Collect your belongings',
        'Finish your task',
      ],
      correctIndex: 1,
      explanation: 'Raising the alarm first gives everyone the most time to get out safely.',
    },
    {
      id: 'lift',
      prompt: 'Can you use a lift during a fire?',
      options: ['Yes, it is faster', 'Only to help guests', 'Never', 'Only if it is still working'],
      correctIndex: 2,
      explanation: 'Lifts can stop or open onto the fire. Always use the stairs and exits.',
    },
    {
      id: 'medicine',
      prompt: 'A guest has a headache and asks you for a painkiller. What do you do?',
      options: [
        'Give them one from your bag',
        'Do not give medicine. Tell your supervisor or duty manager',
        'Buy some for them',
        'Ask a colleague to give one',
      ],
      correctIndex: 1,
      explanation: 'Staff must not give medicine to guests. Pass the request to the duty manager.',
    },
    {
      id: 'aggressive',
      prompt: 'A guest becomes aggressive. Which action is right?',
      options: [
        'Hold their arm to stop them',
        'Argue back so they know the rules',
        'Keep your distance and call security or your supervisor',
        'Ignore them until they calm down',
      ],
      correctIndex: 2,
      explanation: 'Your safety comes first. Keep your distance and get trained help.',
    },
    {
      id: 'injured-moving',
      prompt: 'A guest has fallen and is hurt. Should you move them?',
      options: [
        'Yes, to a chair straight away',
        'Only if they are in danger where they are',
        'Yes, to their room',
        'Only if they ask you to',
      ],
      correctIndex: 1,
      explanation: 'Moving an injured person can make injuries worse. Only move them away from danger.',
    },
    {
      id: 'evacuation-end',
      prompt: 'After an evacuation, what must you do at the assembly point?',
      options: [
        'Go home',
        'Go back to finish your work',
        'Report to the roll call and stay until told you can leave',
        'Go and look for guests inside',
      ],
      correctIndex: 2,
      explanation: 'The roll call shows who is safe. Missing people are only found if everyone reports.',
    },
  ],
  signOff: 'I know where the exits, alarms and first-aid kit are in my work area, and I know what to do in an emergency.',
} satisfies ModuleInput
