import type { ModuleInput } from '../schema'
import spaCut from '../situations/spa-cut'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: consultation form, which treatments need a patch test, first aid arrangements. Verify all safety rules.
 */
export default {
  id: 'spa-consultation',
  number: 2,
  title: 'Consultation and client safety',
  summary: 'The consultation before every treatment, when not to treat, patch tests, and allergic reactions.',
  status: 'draft',
  lessons: [
    {
      id: 'consultation',
      title: 'The consultation',
      minutes: 4,
      blocks: [
        {
          type: 'text',
          text: 'A short conversation before a treatment keeps the client safe and helps you give them exactly what they want.',
        },
        {
          type: 'checklist',
          title: 'Ask every client',
          items: [
            'What they would like from the treatment',
            'Any allergies, especially to products, nuts, oils or latex',
            'Any medical conditions or medicines',
            'If they are pregnant',
            'Any recent treatments, sunburn, cuts or skin problems in the area',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'The Luxarna consultation form, and where completed forms are kept privately.',
        },
        {
          type: 'callout',
          tone: 'tip',
          text: 'Ask privately and kindly. Clients answer honestly when they feel respected.',
        },
      ],
    },
    {
      id: 'when-not-to-treat',
      title: 'When not to treat',
      minutes: 4,
      blocks: [
        {
          type: 'text',
          text: 'Some conditions mean a treatment could harm the client. If you find one, do not treat the area, and explain kindly. Offer another treatment or ask them to check with their doctor.',
        },
        {
          type: 'checklist',
          title: 'Do not treat an area with',
          items: [
            'Open cuts, wounds, burns or broken skin',
            'Signs of infection: redness, swelling, pus, or a rash',
            'Recent sunburn',
            'A known allergy to a product in the treatment',
          ],
        },
        spaCut,
      ],
    },
    {
      id: 'patch-tests-reactions',
      title: 'Patch tests and reactions',
      minutes: 4,
      blocks: [
        {
          type: 'callout',
          tone: 'safety',
          title: 'Patch test first',
          text: 'Treatments such as lash and brow tints need a patch test, usually at least 48 hours before, to check for an allergic reaction. No patch test, no treatment.',
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'Which Luxarna treatments need a patch test, and how results are recorded.',
        },
        {
          type: 'steps',
          title: 'If a client reacts during a treatment',
          steps: [
            'Stop the treatment straight away.',
            'Gently remove the product with cool water.',
            'If they have trouble breathing, swelling of the face or lips, or feel faint, call emergency help immediately and tell reception.',
            'Stay with the client and keep them calm.',
            'Tell your supervisor and record what happened and which product was used.',
          ],
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'consult-ask',
      prompt: 'What must you ask every client before a treatment?',
      options: [
        'How much they earn',
        'Allergies, medical conditions, pregnancy, and recent skin problems',
        'Which hotel room they are in only',
        'Nothing, if they have booked before',
      ],
      correctIndex: 1,
      explanation: 'The consultation keeps the client safe every time, even regular clients.',
    },
    {
      id: 'open-cut',
      prompt: 'A client has an open cut where you are about to treat. What do you do?',
      options: [
        'Treat around it carefully',
        'Do not treat that area, and offer another option',
        'Cover it and carry on',
        'Ask the client to sign a form and carry on',
      ],
      correctIndex: 1,
      explanation: 'Broken skin is never treated. Offer another area or rebook.',
    },
    {
      id: 'patch-test',
      prompt: 'A client wants a lash tint today but has never had a patch test. What do you do?',
      options: [
        'Tint anyway, reactions are rare',
        'Do the patch test and book the tint for at least 48 hours later',
        'Use half the amount of tint',
        'Ask if they have had tints elsewhere and go ahead',
      ],
      correctIndex: 1,
      explanation: 'No patch test, no treatment.',
    },
    {
      id: 'reaction-first',
      prompt: 'A client\'s skin starts burning and swelling during a treatment. What is your first step?',
      options: [
        'Finish the treatment quickly',
        'Stop the treatment straight away',
        'Add more product to calm it',
        'Ask them to wait and see',
      ],
      correctIndex: 1,
      explanation: 'Stop first, remove the product, then get help if needed.',
    },
    {
      id: 'breathing',
      prompt: 'A client has swollen lips and trouble breathing after a treatment. What do you do?',
      options: [
        'Give them water and wait',
        'Call emergency help immediately and stay with them',
        'Send them back to their room to rest',
        'Ask them to see a doctor tomorrow',
      ],
      correctIndex: 1,
      explanation: 'These are signs of a serious allergic reaction. Call for help immediately.',
    },
  ],
  signOff: 'I will do a consultation before every treatment and never treat when it is unsafe.',
} satisfies ModuleInput
