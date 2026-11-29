import type { ReactElement } from 'react'
import type { PlaceId } from '../ids'
import { ReceptionBack, ReceptionDesk } from './Reception'
import { GuestRoomBack } from './GuestRoom'
import { BathroomBack } from './Bathroom'
import { BarBack, BarFront } from './Bar'
import { KitchenBack, KitchenFront } from './Kitchen'
import { GateBack, GateFront } from './Gate'
import { SpaBack } from './Spa'

/** Every place's drawing layers, for exercises that show a place without people. */
export const PLACES: Record<PlaceId, { Back: () => ReactElement; Front?: () => ReactElement }> = {
  reception: { Back: ReceptionBack, Front: ReceptionDesk },
  guestRoom: { Back: GuestRoomBack },
  bathroom: { Back: BathroomBack },
  bar: { Back: BarBack, Front: BarFront },
  kitchen: { Back: KitchenBack, Front: KitchenFront },
  gate: { Back: GateBack, Front: GateFront },
  spa: { Back: SpaBack },
}