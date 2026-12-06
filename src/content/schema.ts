import { z } from 'zod'
import { CAST, MOODS, type CastId, type Mood } from '../scenes/cast'
import { PLACE_IDS, PROP_IDS } from '../scenes/ids'

/**
 * The shape of all training content. Every module is checked against this
 * when the app loads, so a broken lesson fails loudly in development instead
 * of on a staff member's phone.
 */

const Text = z.string().trim().min(1)
const Slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase words joined by dashes, e.g. "fire-safety"')

const CastIdSchema = z.enum(Object.keys(CAST) as [CastId, ...CastId[]])
const MoodSchema = z.enum(MOODS as [Mood, ...Mood[]])
const PlaceSchema = z.enum(PLACE_IDS)
/** Where a person stands in a 680 × 380 scene: x, y and size. Leave out to use the place's usual spot. */
const PositionSchema = z.tuple([z.number(), z.number(), z.number().positive()])

// ---------- Branching situations ----------

/** One moment in a branching situation: someone speaks, then the learner chooses, or it ends. */
const BranchStepSchema = z.object({
  id: Slug,
  /** Who is speaking in this step. */
  speaker: z.enum(['guest', 'staff']).default('guest'),
  say: Text,
  guestMood: MoodSchema.default('neutral'),
  staffMood: MoodSchema.default('friendly'),
  question: Text.default('What do you say?'),
  /** Each choice leads to another step by its id. Leave out on an ending. */
  choices: z
    .array(z.object({ text: Text, next: Slug }))
    .min(2)
    .max(4)
    .optional(),
  /** Marks this step as an ending. */
  ending: z.object({ result: z.enum(['good', 'bad']), feedback: Text }).optional(),
})

// ---------- Lesson blocks ----------

export const BlockSchema = z.discriminatedUnion('type', [
  /** A plain paragraph. */
  z.object({ type: z.literal('text'), text: Text }),

  /** A highlighted box. "safety" is for anything that protects people. */
  z.object({
    type: z.literal('callout'),
    tone: z.enum(['tip', 'important', 'safety']),
    title: Text.optional(),
    text: Text,
  }),

  /** A table, e.g. which amenities each room gets. The first column is the row's label. */
  z.object({
    type: z.literal('table'),
    title: Text.optional(),
    columns: z.array(Text).min(2).max(4),
    rows: z.array(z.array(Text)).min(1),
  }),

  /** An illustrated moment with a short tip under it. "glow" makes the card shine gold. */
  z.object({
    type: z.literal('picture'),
    title: Text.optional(),
    text: Text.optional(),
    glow: z.boolean().default(false),
    scene: z.object({
      place: PlaceSchema,
      staff: CastIdSchema.optional(),
      staffMood: MoodSchema.optional(),
      staffAt: PositionSchema.optional(),
      guest: CastIdSchema.optional(),
      guestMood: MoodSchema.optional(),
      guestAt: PositionSchema.optional(),
    }),
  }),

  /** Things to have or check, in no particular order. */
  z.object({
    type: z.literal('checklist'),
    title: Text.optional(),
    items: z.array(Text).min(1),
  }),

  /** A procedure where the order matters. */
  z.object({
    type: z.literal('steps'),
    title: Text.optional(),
    steps: z.array(Text).min(2),
  }),

  /** Side-by-side "do" and "don't". */
  z.object({
    type: z.literal('doDont'),
    do: z.array(Text).min(1),
    dont: z.array(Text).min(1),
  }),

  /** A real situation with one right answer, answered inside the lesson (not graded). */
  z.object({
    type: z.literal('scenario'),
    situation: Text,
    question: Text,
    options: z
      .array(z.object({ text: Text, correct: z.boolean(), feedback: Text }))
      .min(2)
      .max(4),
  }),

  /** An illustrated situation that unfolds over several steps. The first step is where it starts. */
  z.object({
    type: z.literal('branching'),
    title: Text,
    scene: z.object({ place: PlaceSchema, staff: CastIdSchema, guest: CastIdSchema }),
    steps: z.array(BranchStepSchema).min(2),
  }),

  /** Steps shown jumbled; the learner puts them back in order. Write the steps in the CORRECT order. */
  z.object({
    type: z.literal('order'),
    title: Text,
    prompt: Text.default('Put these steps in the right order.'),
    steps: z.array(Text).min(3).max(8),
    /** Shown once the order is right. */
    feedback: Text,
  }),

  /** A place with problems drawn into it; the learner taps each one. Positions use the 680 × 380 scene. */
  z.object({
    type: z.literal('spot'),
    title: Text,
    prompt: Text.default('Tap every problem you can find.'),
    place: PlaceSchema,
    problems: z
      .array(
        z.object({
          id: Slug,
          prop: z.enum(PROP_IDS),
          x: z.number().min(0).max(680),
          y: z.number().min(0).max(380),
          scale: z.number().min(0.5).max(2).default(1),
          /** What the problem is, e.g. "Used towel on the floor". */
          label: Text,
          /** Why it matters, read out when found. */
          why: Text,
        }),
      )
      .min(2)
      .max(8),
  }),
])

// ---------- Lessons, quiz, modules ----------

export const LessonSchema = z.object({
  id: Slug,
  title: Text,
  minutes: z.number().int().min(1).max(30),
  blocks: z.array(BlockSchema).min(1),
})

export const QuestionSchema = z.object({
  id: Slug,
  prompt: Text,
  options: z.array(Text).min(2).max(4),
  correctIndex: z.number().int().min(0),
  explanation: Text,
})

export const ModuleSchema = z
  .object({
    id: Slug,
    number: z.number().int().min(1),
    title: Text,
    summary: Text,
    /** "draft" shows a banner until management approves the content. */
    status: z.enum(['draft', 'approved']),
    lessons: z.array(LessonSchema).min(1),
    /** At least 4 questions, so a 75% pass mark means something. */
    quiz: z.array(QuestionSchema).min(4),
    /** Statement the learner confirms after passing, if this module needs a sign-off. */
    signOff: Text.optional(),
  })
  .superRefine((mod, ctx) => {
    for (const i of duplicateIndexes(mod.lessons.map((l) => l.id))) {
      ctx.addIssue({ code: 'custom', path: ['lessons', i, 'id'], message: `Duplicate lesson id "${mod.lessons[i].id}"` })
    }
    for (const i of duplicateIndexes(mod.quiz.map((q) => q.id))) {
      ctx.addIssue({ code: 'custom', path: ['quiz', i, 'id'], message: `Duplicate question id "${mod.quiz[i].id}"` })
    }
    mod.quiz.forEach((q, i) => {
      if (q.correctIndex >= q.options.length) {
        ctx.addIssue({
          code: 'custom',
          path: ['quiz', i, 'correctIndex'],
          message: `correctIndex is ${q.correctIndex} but the question only has ${q.options.length} options`,
        })
      }
    })
    mod.lessons.forEach((lesson, li) => {
      lesson.blocks.forEach((block, bi) => {
        const path = ['lessons', li, 'blocks', bi]

        if (block.type === 'scenario' && block.options.filter((o) => o.correct).length !== 1) {
          ctx.addIssue({ code: 'custom', path, message: 'A scenario needs exactly one correct option' })
        }

        if (block.type === 'table') {
          block.rows.forEach((row, ri) => {
            if (row.length !== block.columns.length) {
              ctx.addIssue({
                code: 'custom',
                path: [...path, 'rows', ri],
                message: `Row ${ri + 1} has ${row.length} cells but the table has ${block.columns.length} columns`,
              })
            }
          })
        }

        if (block.type === 'picture' && !block.scene.staff && !block.scene.guest) {
          ctx.addIssue({ code: 'custom', path, message: 'A picture needs at least one person (staff or guest)' })
        }

        if (block.type === 'order' && duplicateIndexes(block.steps).length > 0) {
          ctx.addIssue({ code: 'custom', path, message: 'Every step in an order exercise must be different' })
        }

        if (block.type === 'spot') {
          for (const i of duplicateIndexes(block.problems.map((p) => p.id))) {
            ctx.addIssue({ code: 'custom', path, message: `Duplicate problem id "${block.problems[i].id}"` })
          }
        }

        if (block.type === 'branching') {
          const ids = block.steps.map((s) => s.id)
          for (const i of duplicateIndexes(ids)) {
            ctx.addIssue({ code: 'custom', path: [...path, 'steps', i], message: `Duplicate step id "${ids[i]}"` })
          }
          block.steps.forEach((step, si) => {
            const hasChoices = (step.choices?.length ?? 0) > 0
            if (hasChoices === Boolean(step.ending)) {
              ctx.addIssue({
                code: 'custom',
                path: [...path, 'steps', si],
                message: `Step "${step.id}" needs either choices or an ending, not both or neither`,
              })
            }
            step.choices?.forEach((choice) => {
              if (!ids.includes(choice.next)) {
                ctx.addIssue({
                  code: 'custom',
                  path: [...path, 'steps', si],
                  message: `A choice in step "${step.id}" leads to "${choice.next}", which does not exist`,
                })
              }
            })
          })
          if (block.steps[0].ending) {
            ctx.addIssue({ code: 'custom', path, message: 'The first step must have choices, not an ending' })
          }
          if (!block.steps.some((s) => s.ending?.result === 'good')) {
            ctx.addIssue({ code: 'custom', path, message: 'A branching situation needs at least one good ending' })
          }
        }
      })
    })
  })

/** A track (Core Standards or a role) is an ordered list of modules numbered 1, 2, 3… */
export const TrackSchema = z.array(ModuleSchema).superRefine((modules, ctx) => {
  modules.forEach((mod, i) => {
    if (mod.number !== i + 1) {
      ctx.addIssue({
        code: 'custom',
        path: [i, 'number'],
        message: `Module "${mod.id}" is numbered ${mod.number} but is in position ${i + 1}`,
      })
    }
  })
  for (const i of duplicateIndexes(modules.map((m) => m.id))) {
    ctx.addIssue({ code: 'custom', path: [i, 'id'], message: `Duplicate module id "${modules[i].id}"` })
  }
})

function duplicateIndexes(ids: string[]): number[] {
  const seen = new Set<string>()
  const dupes: number[] = []
  ids.forEach((id, i) => {
    if (seen.has(id)) dupes.push(i)
    seen.add(id)
  })
  return dupes
}

// ---------- Types ----------

/** What a content file is written as. */
export type ModuleInput = z.input<typeof ModuleSchema>

/** What the app uses after validation. */
export type Module = z.output<typeof ModuleSchema>
export type Lesson = z.output<typeof LessonSchema>
export type Block = z.output<typeof BlockSchema>
export type QuizQuestion = z.output<typeof QuestionSchema>