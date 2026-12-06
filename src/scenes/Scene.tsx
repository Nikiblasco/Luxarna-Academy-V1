import clsx from 'clsx'
import type { ReactElement } from 'react'
import Character from './Character'
import { CAST, type CastId, type Mood } from './cast'
import { ReceptionBack, ReceptionDesk } from './places/Reception'
import { GuestRoomBack } from './places/GuestRoom'
import { BathroomBack } from './places/Bathroom'
import { BarBack, BarFront } from './places/Bar'
import { KitchenBack, KitchenFront } from './places/Kitchen'
import { GateBack, GateFront } from './places/Gate'
import { SpaBack } from './places/Spa'

export type PlaceId = 'reception' | 'guestRoom' | 'bathroom' | 'bar' | 'kitchen' | 'gate' | 'spa'

export type SceneSpec = {
  place: PlaceId
  /** The staff member, standing behind the counter. */
  staff?: CastId
  staffMood?: Mood
  /** Override where the staff member stands: [x, y, size]. */
  staffAt?: [number, number, number]
  /** The guest or visitor, in the foreground. */
  guest?: CastId
  guestMood?: Mood
  /** Override where the guest stands: [x, y, size]. */
  guestAt?: [number, number, number]
}

type Props = {
  scene: SceneSpec
  /** What someone in the scene is saying, shown as a speech bubble under the picture. */
  say?: string
  speaker?: 'guest' | 'staff'
  className?: string
}

/** Where each place puts its people, inside the 680 × 380 drawing. */
const LAYOUT: Record<PlaceId, { staff: [number, number, number]; guest: [number, number, number] }> = {
  reception: { staff: [430, 80, 160], guest: [220, 150, 230] },
  guestRoom: { staff: [40, 170, 210], guest: [470, 190, 190] },
  bathroom: { staff: [120, 150, 230], guest: [445, 150, 230] },
  bar: { staff: [300, 70, 170], guest: [100, 150, 230] },
  kitchen: { staff: [300, 85, 170], guest: [420, 150, 230] },
  gate: { staff: [100, 65, 170], guest: [435, 150, 230] },
  spa: { staff: [130, 170, 210], guest: [465, 170, 210] },
}

const PLACE_COMPONENTS: Record<PlaceId, { Back: () => ReactElement; Front?: () => ReactElement }> = {
  reception: { Back: ReceptionBack, Front: ReceptionDesk },
  guestRoom: { Back: GuestRoomBack },
  bathroom: { Back: BathroomBack },
  bar: { Back: BarBack, Front: BarFront },
  kitchen: { Back: KitchenBack, Front: KitchenFront },
  gate: { Back: GateBack, Front: GateFront },
  spa: { Back: SpaBack },
}

export default function Scene({ scene, say, speaker = 'guest', className }: Props) {
  const layout = LAYOUT[scene.place]
  const { Back, Front } = PLACE_COMPONENTS[scene.place]
  const [sx, sy, ss] = scene.staffAt ?? layout.staff
  const [gx, gy, gs] = scene.guestAt ?? layout.guest
  const who = speaker === 'guest' ? scene.guest : scene.staff

  return (
    <figure className={clsx('overflow-hidden rounded-3xl border border-mist bg-white', className)}>
      <svg viewBox="0 0 680 380" role="img" aria-label={describe(scene)} className="block h-auto w-full">
        <Back />
        {scene.staff && <Character who={scene.staff} mood={scene.staffMood ?? 'friendly'} x={sx} y={sy} size={ss} />}
        {Front && <Front />}
        {scene.guest && <Character who={scene.guest} mood={scene.guestMood ?? 'neutral'} x={gx} y={gy} size={gs} />}
      </svg>

      {say && (
        <figcaption className="relative border-t border-mist px-5 pt-4 pb-5">
          {/* Bubble tail pointing up at the speaker */}
          <span
            aria-hidden
            className={clsx(
              'absolute -top-2 size-4 rotate-45 border-t border-l border-mist bg-white',
              speaker === 'guest' ? 'left-[48%]' : 'left-[74%]',
            )}
          />
          {who && <span className="block text-sm font-bold text-oxblood">{CAST[who].label}</span>}
          <span className="mt-1 block text-lg leading-snug text-ink">{say}</span>
        </figcaption>
      )}
    </figure>
  )
}

function describe(scene: SceneSpec): string {
  const parts = []
  switch (scene.place) {
    case 'reception':
      parts.push('The Luxarna reception desk.')
      if (scene.staff) parts.push(`A ${CAST[scene.staff].label.toLowerCase()} stands behind the desk.`)
      if (scene.guest) parts.push(`A ${CAST[scene.guest].label.toLowerCase()} who looks ${scene.guestMood ?? 'neutral'} is at the desk.`)
      break
    case 'guestRoom':
      parts.push('A Luxarna guest room.')
      if (scene.staff) parts.push(`A ${CAST[scene.staff].label.toLowerCase()} is in the room.`)
      if (scene.guest) parts.push(`A ${CAST[scene.guest].label.toLowerCase()} is in the room. `)
      break
    case 'bathroom':
      parts.push('A clean hotel bathroom.')
      if (scene.staff) parts.push(`A ${CAST[scene.staff].label.toLowerCase()} is in the room. `)
      if (scene.guest) parts.push(`A ${CAST[scene.guest].label.toLowerCase()} is in the room. `)
      break
    case 'bar':
      parts.push('A hotel bar with a wooden counter.')
      if (scene.staff) parts.push(`A ${CAST[scene.staff].label.toLowerCase()} stands behind the bar. `)
      if (scene.guest) parts.push(`A ${CAST[scene.guest].label.toLowerCase()} is at the bar. `)
      break
    case 'kitchen':
      parts.push('A professional hotel kitchen.')
      if (scene.staff) parts.push(`A ${CAST[scene.staff].label.toLowerCase()} is behind the counter. `)
      if (scene.guest) parts.push(`A ${CAST[scene.guest].label.toLowerCase()} is in the room. `)
      break
    case 'gate':
      parts.push('An outdoor hotel security gate at dusk.')
      if (scene.staff) parts.push(`A ${CAST[scene.staff].label.toLowerCase()} is in the guard post. `)
      if (scene.guest) parts.push(`A ${CAST[scene.guest].label.toLowerCase()} is at the gate. `)
      break
    case 'spa':
      parts.push('A calm spa treatment room.')
      if (scene.staff) parts.push(`A ${CAST[scene.staff].label.toLowerCase()} is in the room. `)
      if (scene.guest) parts.push(`A ${CAST[scene.guest].label.toLowerCase()} is in the room. `)
      break
  }
  if (scene.staff && scene.staffMood) parts.push(`The ${CAST[scene.staff].label.toLowerCase()} looks ${scene.staffMood}.`)
  if (scene.guest && scene.guestMood) parts.push(`The ${CAST[scene.guest].label.toLowerCase()} looks ${scene.guestMood}.`)
  return parts.join(' ')
}