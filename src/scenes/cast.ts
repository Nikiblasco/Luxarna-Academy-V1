/**
 * The people who appear in scenes. Characters are drawn by Open Peeps (DiceBear, CC0 licence).
 * Each person has fixed looks; only their mood changes from step to step.
 */

export type Mood = 'neutral' | 'friendly' | 'happy' | 'relieved' | 'annoyed' | 'angry' | 'worried' | 'confused'

export const MOODS: Mood[] = ['neutral', 'friendly', 'happy', 'relieved', 'annoyed', 'angry', 'worried', 'confused']

/** Which Open Peeps face shows each mood. Change a face here and every scene updates. */
export const MOOD_FACE = {
  neutral: 'serious',
  friendly: 'smile',
  happy: 'smileBig',
  relieved: 'calm',
  annoyed: 'concerned',
  angry: 'veryAngry',
  worried: 'concernedFear',
  confused: 'suspicious',
} as const

type Head =
  | 'afro'
  | 'bantuKnots'
  | 'bun'
  | 'cornrows'
  | 'dreads1'
  | 'flatTop'
  | 'grayShort'
  | 'longCurly'
  | 'shaved2'
  | 'short2'
  | 'short3'
  | 'short5'
  | 'twists'

type FacialHair = 'chin' | 'full' | 'goatee1' | 'moustache1'

type Person = {
  label: string
  head: Head
  /** Hex without the # */
  skin: string
  clothing: string
  facialHair?: FacialHair
  /** Staff wear oxblood and get a gold name badge. */
  staff?: boolean
}

const UNIFORM = '4a0e17'

export const CAST = {
  // Staff
  receptionist: { label: 'Receptionist', head: 'bun', skin: '694d3d', clothing: UNIFORM, staff: true },
  housekeeper: { label: 'Housekeeper', head: 'bantuKnots', skin: '8d5524', clothing: UNIFORM, staff: true },
  bartender: { label: 'Bartender', head: 'flatTop', skin: '5c3a22', clothing: '1c1c1c', staff: true },
  cook: { label: 'Cook', head: 'short3', skin: '8d5524', clothing: 'f4f4f2', staff: true },
  security: { label: 'Security officer', head: 'shaved2', skin: '5c3a22', clothing: '1f2a3a', staff: true },
  beautician: { label: 'Beautician', head: 'longCurly', skin: 'a26d3d', clothing: UNIFORM, staff: true },
  supervisor: {
    label: 'Supervisor',
    head: 'short5',
    skin: '694d3d',
    clothing: UNIFORM,
    facialHair: 'goatee1',
    staff: true,
  },
  houseman: {
    label: 'Housekeeper',
    head: 'short3',
    skin: '5c3a22',
    clothing: UNIFORM,
    facialHair: 'chin',
    staff: true,
  },
  server: { label: 'Server', head: 'dreads1', skin: 'a26d3d', clothing: UNIFORM, staff: true },
  // Guests
  guestMan: { label: 'Guest', head: 'short2', skin: '8d5524', clothing: '2c3e5a' },
  guestWoman: { label: 'Guest', head: 'twists', skin: '694d3d', clothing: '1f7a86' },
  guestElder: { label: 'Older guest', head: 'grayShort', skin: 'a26d3d', clothing: '6b5a45', facialHair: 'moustache1' },
  guestYoung: { label: 'Young guest', head: 'cornrows', skin: '5c3a22', clothing: 'e8692e' },
  guestVisitor: { label: 'Visitor', head: 'afro', skin: '8d5524', clothing: '3d6b3a', facialHair: 'chin' },
} satisfies Record<string, Person>

export type CastId = keyof typeof CAST