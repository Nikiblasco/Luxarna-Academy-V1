import type { ModuleInput } from '../schema'

/**
 * DRAFT written by Claude. Management to review.
 * CLIENT: shift times, rota system, briefing format, inspection checklists, handover book.
 */
export default {
  id: 'supervisor-shift',
  number: 1,
  title: 'Running a shift',
  summary: 'Preparing your shift, briefing the team, checking standards, and handing over.',
  status: 'draft',
  lessons: [
    {
      id: 'before-shift',
      title: 'Before the shift and the briefing',
      minutes: 4,
      blocks: [
        {
          type: 'text',
          text: 'A good shift is planned before it starts. Ten minutes of preparation saves hours of problems.',
        },
        {
          type: 'checklist',
          title: 'Before your shift starts',
          items: [
            'Read the handover notes from the last shift',
            'Check who is working and who is absent',
            'Check arrivals, departures, events and VIP guests',
            'Check equipment and supplies are ready',
          ],
        },
        {
          type: 'steps',
          title: 'A five-minute briefing',
          steps: [
            'Start on time, with everyone present.',
            'Check uniforms and name badges.',
            'Share today\'s numbers: arrivals, departures, events.',
            'Give each person their tasks or rooms.',
            'Mention one standard to focus on today.',
            'Ask if anyone has questions, and thank them.',
          ],
        },
        {
          type: 'callout',
          tone: 'important',
          title: 'For management to complete',
          text: 'Shift times, how the rota is made, and the briefing format for each department.',
        },
      ],
    },
    {
      id: 'during-shift',
      title: 'Checking standards during the shift',
      minutes: 3,
      blocks: [
        {
          type: 'text',
          text: 'Walk the floor. You cannot see problems from behind a desk.',
        },
        {
          type: 'checklist',
          title: 'Check regularly',
          items: [
            'Rooms and areas are finished to standard and on time',
            'Guests are greeted and helped quickly',
            'Staff are where they should be and following safety rules',
            'Requests and complaints are followed up',
          ],
        },
        {
          type: 'scenario',
          situation: 'While inspecting a room marked "ready", you find hair in the shower and no towels. The housekeeper has moved on to the next room.',
          question: 'What do you do?',
          options: [
            {
              text: 'Fix it yourself and say nothing.',
              correct: false,
              feedback: 'The room gets fixed, but the housekeeper never learns, and it will happen again.',
            },
            {
              text: 'Mark the room not ready, ask the housekeeper to come back and fix it, and calmly show them what was missed.',
              correct: true,
              feedback: 'Right. The room is fixed and the housekeeper learns the standard.',
            },
            {
              text: 'Shout at the housekeeper in the corridor.',
              correct: false,
              feedback: 'Correct staff privately and calmly. Shouting damages trust and can be heard by guests.',
            },
          ],
        },
      ],
    },
    {
      id: 'handover',
      title: 'Handing over',
      minutes: 3,
      blocks: [
        {
          type: 'checklist',
          title: 'Your handover notes include',
          items: [
            'Anything not finished and why',
            'Guest complaints or special requests still open',
            'Maintenance problems reported',
            'Staff issues, such as lateness, illness or incidents',
            'Anything the next supervisor must do first',
          ],
        },
        {
          type: 'callout',
          tone: 'tip',
          text: 'Write handover notes as if the next supervisor knows nothing about your shift. Clear notes prevent dropped promises to guests.',
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'first-thing',
      prompt: 'What should you read before your shift starts?',
      options: [
        'The newspaper',
        'The handover notes from the last shift',
        'Guest reviews from last year',
        'Nothing, start working',
      ],
      correctIndex: 1,
      explanation: 'Handover notes tell you what is still open and needs your attention.',
    },
    {
      id: 'briefing',
      prompt: 'What belongs in a shift briefing?',
      options: [
        'Gossip about other departments',
        'Today\'s numbers, tasks for each person, and one standard to focus on',
        'A long speech about the hotel\'s history',
        'Only who is late',
      ],
      correctIndex: 1,
      explanation: 'A short, focused briefing gets everyone ready for the shift.',
    },
    {
      id: 'walk-floor',
      prompt: 'How do you best check standards during a shift?',
      options: [
        'Wait for complaints',
        'Walk the floor and inspect regularly',
        'Ask staff if everything is fine',
        'Check at the end of the shift only',
      ],
      correctIndex: 1,
      explanation: 'Problems are found by looking, not waiting.',
    },
    {
      id: 'room-fail',
      prompt: 'A room marked "ready" is not up to standard. What do you do?',
      options: [
        'Fix it yourself and say nothing',
        'Ask the housekeeper to fix it and show them privately what was missed',
        'Shout at the housekeeper',
        'Leave it for the guest to report',
      ],
      correctIndex: 1,
      explanation: 'Fix the room and teach the standard, calmly and privately.',
    },
    {
      id: 'handover-notes',
      prompt: 'Which of these must go in your handover notes?',
      options: [
        'Your personal opinions of guests',
        'Open complaints, unfinished work and reported problems',
        'Nothing, if the shift was quiet',
        'Only staff absences',
      ],
      correctIndex: 1,
      explanation: 'Anything still open must be passed on, or it will be forgotten.',
    },
  ],
} satisfies ModuleInput
