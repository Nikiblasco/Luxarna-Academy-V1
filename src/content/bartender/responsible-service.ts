import type { ModuleInput } from '../schema'
import oneMore from '../situations/bar-one-more'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: confirm the legal drinking age and ID rule, and the hotel's policy on refusing service.
 */
export default {
  id: 'bar-responsible',
  number: 2,
  title: 'Serving alcohol responsibly',
  summary: 'Checking age, spotting when a guest has had too much, and refusing service politely.',
  status: 'draft',
  lessons: [
    {
      id: 'age',
      title: 'Checking age',
      minutes: 3,
      blocks: [
        {
          type: 'callout',
          tone: 'safety',
          title: 'Under 18? No alcohol.',
          text: 'Never serve alcohol to anyone under 18. If someone looks young, ask for ID before you serve them, politely and every time.',
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'Confirm the legal age, and which IDs Luxarna accepts.',
        },
        {
          type: 'doDont',
          do: [
            'Ask for ID whenever you are not sure',
            'Look at the photo and the date of birth',
            'Offer a soft drink if the guest cannot show ID',
          ],
          dont: [
            'Serve an adult who is buying for someone underage',
            'Feel embarrassed to ask. Checking is your job',
          ],
        },
      ],
    },
    {
      id: 'too-much',
      title: 'When a guest has had too much',
      minutes: 3,
      blocks: [
        {
          type: 'checklist',
          title: 'Signs to watch for',
          items: [
            'Speaking loudly, slurring or repeating themselves',
            'Stumbling, swaying or knocking things over',
            'Becoming rude, aggressive or very emotional',
            'Drinking much faster than usual',
            'Falling asleep at the bar',
          ],
        },
        {
          type: 'text',
          text: 'Serving more alcohol to someone who is already drunk puts them, other guests and you at risk. You are allowed, and expected, to stop.',
        },
        {
          type: 'callout',
          tone: 'safety',
          title: 'Watch every drink',
          text: 'If you ever see someone put something into another person\'s drink, remove the drink and tell your supervisor and security straight away.',
        },
      ],
    },
    {
      id: 'refusing',
      title: 'Refusing service politely',
      minutes: 5,
      blocks: [
        {
          type: 'steps',
          title: 'How to refuse',
          steps: [
            'Speak to the guest calmly and privately, not in front of others.',
            'Be kind and clear: "I\'m sorry, I can\'t serve you any more alcohol tonight."',
            'Offer water, a soft drink, food or coffee.',
            'Do not argue or debate. Repeat the same message calmly.',
            'Tell your supervisor, and call security if the guest becomes aggressive.',
            'Tell the other bar staff, so the guest is not served elsewhere.',
          ],
        },
        oneMore,
      ],
    },
  ],
  quiz: [
    {
      id: 'looks-young',
      prompt: 'A guest who looks young orders a beer. What do you do?',
      options: [
        'Serve them, they are in a hotel bar',
        'Ask for ID before serving',
        'Serve a small beer instead',
        'Ask how old they are and accept the answer',
      ],
      correctIndex: 1,
      explanation: 'If you are not sure, ask for ID every time.',
    },
    {
      id: 'buying-for-minor',
      prompt: 'An adult orders two beers and passes one to a teenager. What do you do?',
      options: [
        'Nothing, the adult paid',
        'Politely refuse the drink for the teenager and offer a soft drink',
        'Charge extra',
        'Ask the teenager to drink quickly',
      ],
      correctIndex: 1,
      explanation: 'Alcohol must not go to anyone under the legal age, whoever buys it.',
    },
    {
      id: 'signs',
      prompt: 'Which of these is a sign a guest has had too much to drink?',
      options: [
        'Ordering food',
        'Slurring and swaying',
        'Asking for the menu',
        'Paying by card',
      ],
      correctIndex: 1,
      explanation: 'Slurred speech and unsteady movement are clear signs to stop serving alcohol.',
    },
    {
      id: 'refuse-where',
      prompt: 'Where is the best place to tell a guest you will not serve them more alcohol?',
      options: [
        'Loudly, so everyone knows',
        'Calmly and privately',
        'By writing it on their bill',
        'By ignoring their orders',
      ],
      correctIndex: 1,
      explanation: 'Speaking calmly and privately avoids embarrassment and keeps the situation calm.',
    },
    {
      id: 'spiking',
      prompt: 'You see someone drop something into another guest\'s drink. What do you do?',
      options: [
        'Mind your own business',
        'Warn the guest at the end of the night',
        'Remove the drink and tell your supervisor and security straight away',
        'Make the guest a new drink and say nothing',
      ],
      correctIndex: 2,
      explanation: 'Act immediately. The guest could be in danger.',
    },
  ],
  signOff: 'I will not serve alcohol to anyone under the legal age or to anyone who has had too much.',
} satisfies ModuleInput
