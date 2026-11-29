import { createAvatar } from '@dicebear/core'
import * as openPeeps from '@dicebear/open-peeps'
import { CAST, MOOD_FACE, type CastId, type Mood } from './cast'

/** Each person-and-mood picture is drawn once, then reused. */
const cache = new Map<string, string>()

function peepUri(who: CastId, mood: Mood): string {
  const key = `${who}:${mood}`
  const cached = cache.get(key)
  if (cached) return cached

  const person = CAST[who]
  const facialHair = 'facialHair' in person ? person.facialHair : undefined
  const uri = createAvatar(openPeeps, {
    seed: who,
    head: [person.head],
    face: [MOOD_FACE[mood]],
    skinColor: [person.skin],
    clothingColor: [person.clothing],
    facialHair: facialHair ? [facialHair] : undefined,
    facialHairProbability: facialHair ? 100 : 0,
    accessoriesProbability: 0,
    maskProbability: 0,
  }).toDataUri()

  cache.set(key, uri)
  return uri
}

type Props = {
  who: CastId
  mood?: Mood
  /** Position and size inside the scene's 680 × 380 drawing. Characters are square. */
  x: number
  y: number
  size: number
}

/** One Open Peeps character, placed inside a scene's SVG. Changing mood pops the new face in. */
export default function Character({ who, mood = 'neutral', x, y, size }: Props) {
  const isStaff = 'staff' in CAST[who]

  return (
    <g>
      <image
        key={mood}
        href={peepUri(who, mood)}
        x={x}
        y={y}
        width={size}
        height={size}
        className="animate-pop"
        style={{ transformBox: 'fill-box', transformOrigin: 'center bottom' }}
      />
      {isStaff && (
        <g aria-hidden>
          <rect
            x={x + size * 0.6}
            y={y + size * 0.9}
            width={size * 0.09}
            height={size * 0.035}
            rx={size * 0.006}
            fill="#C9A13B"
          />
          <rect
            x={x + size * 0.61}
            y={y + size * 0.912}
            width={size * 0.07}
            height={size * 0.01}
            fill="#F1D98A"
          />
        </g>
      )}
    </g>
  )
}