import type { ModuleInput } from '../schema'
import husbandAtGate from '../situations/gate-husband'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: assembly point, security's role in evacuation, generator procedure, emergency numbers.
 */
export default {
  id: 'security-emergencies',
  number: 3,
  title: 'Emergencies and guest safety',
  summary: "Security's job in a fire or medical emergency, during a power cut, and in keeping guests safe.",
  status: 'draft',
  lessons: [
    {
      id: 'fire-evacuation',
      title: 'Fire and evacuation',
      minutes: 4,
      blocks: [
        {
          type: 'text',
          text: 'In an emergency, guests look for someone in uniform to tell them what to do. That person is often you.',
        },
        {
          type: 'steps',
          title: 'When the fire alarm sounds',
          steps: [
            'Open the gates and keep the entrance clear for the fire service.',
            'Stop anyone except emergency services from entering the hotel.',
            'Guide guests and staff calmly to the assembly point.',
            'Tell the fire service on arrival where the fire is and whether anyone may still be inside.',
            'Do not let anyone go back in until the fire service says it is safe.',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'Where the assembly point is, and which security officer does which job during an evacuation.',
        },
      ],
    },
    {
      id: 'medical-power',
      title: 'Medical emergencies and power cuts',
      minutes: 3,
      blocks: [
        {
          type: 'steps',
          title: 'Someone collapses or is badly hurt',
          steps: [
            'Make sure the area is safe for you to approach.',
            'Call for help: reception, your supervisor and emergency services.',
            'Stay with the person and keep onlookers back.',
            'Give first aid only if you are trained.',
            'Send someone to the gate to guide the ambulance in.',
          ],
        },
        {
          type: 'checklist',
          title: 'During a power cut',
          items: [
            'Check that the generator starts, or report it if it does not',
            'Check lifts for anyone trapped and tell reception straight away',
            'Patrol more often. Dark areas attract trouble',
            'Use your torch to help guests on stairs and in corridors',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'Who starts the generator, and what to do if someone is trapped in a lift.',
        },
      ],
    },
    {
      id: 'guest-safety',
      title: 'Keeping guests safe and private',
      minutes: 4,
      blocks: [
        {
          type: 'doDont',
          do: [
            'Treat guest information as private',
            'Walk a guest to their car at night if they ask',
            'Report anyone who seems to be following or bothering a guest',
          ],
          dont: [
            'Tell anyone a guest\'s room number or whether they are staying',
            'Let a visitor up to rooms without reception\'s approval',
            'Discuss guests or incidents with outsiders or online',
          ],
        },
        husbandAtGate,
      ],
    },
  ],
  quiz: [
    {
      id: 'alarm-gate',
      prompt: 'The fire alarm sounds. What do you do at the gate?',
      options: [
        'Lock the gate so no one leaves',
        'Open it and keep the entrance clear for the fire service',
        'Go and look for the fire',
        'Wait for instructions',
      ],
      correctIndex: 1,
      explanation: 'The fire service must be able to get in quickly.',
    },
    {
      id: 'go-back-in',
      prompt: 'A guest wants to go back in for their laptop during a fire evacuation. What do you do?',
      options: [
        'Let them, if they are quick',
        'Go with them',
        'Do not let them in until the fire service says it is safe',
        'Send a member of staff instead',
      ],
      correctIndex: 2,
      explanation: 'No one goes back in until the fire service says so. A laptop is never worth a life.',
    },
    {
      id: 'ambulance',
      prompt: 'An ambulance is coming for a guest who collapsed. What extra step helps?',
      options: [
        'Send someone to the gate to guide it in',
        'Move the guest to the car park',
        'Tell other guests to leave',
        'Close the gate',
      ],
      correctIndex: 0,
      explanation: 'Guiding the ambulance in saves precious minutes.',
    },
    {
      id: 'power-cut',
      prompt: 'During a power cut, what must you check straight away?',
      options: [
        'The TV in the lobby',
        'That the generator starts, and whether anyone is trapped in a lift',
        'The bar fridges',
        'Nothing, wait for power to return',
      ],
      correctIndex: 1,
      explanation: 'Lights and lifts are the biggest safety risks during a power cut.',
    },
    {
      id: 'husband-gate',
      prompt: 'Someone says they are a guest\'s partner and wants to go straight to the room. What do you do?',
      options: [
        'Let them in',
        'Give them the room number',
        'Ask reception to call the guest first',
        'Tell them to come back tomorrow',
      ],
      correctIndex: 2,
      explanation: 'The guest decides who visits them.',
    },
  ],
} satisfies ModuleInput
