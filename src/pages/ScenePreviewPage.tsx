import { useState } from 'react'
import clsx from 'clsx'
import Scene, { type PlaceId } from '../scenes/Scene'
import { CAST, MOODS, type CastId, type Mood } from '../scenes/cast'
import { focusRing } from '../lib/ui'

const PEOPLE = Object.keys(CAST) as CastId[]
const GUESTS = PEOPLE.filter((id) => !('staff' in CAST[id]))
const STAFF = PEOPLE.filter((id) => 'staff' in CAST[id])
const PLACES: PlaceId[] = ['reception', 'guestRoom', 'bathroom', 'bar', 'kitchen', 'gate', 'spa']

/** Development only: try every character, mood and place. */
export default function ScenePreviewPage() {
  const [place, setPlace] = useState<PlaceId>('reception')
  const [guest, setGuest] = useState<CastId>('guestMan')
  const [guestMood, setGuestMood] = useState<Mood>('annoyed')
  const [staff, setStaff] = useState<CastId>('receptionist')
  const [staffMood, setStaffMood] = useState<Mood>('friendly')

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-6 py-8 md:px-10 pb-24">
      <h1 className="font-display text-3xl text-oxblood">Scene preview</h1>

      <Scene
        scene={{ place, staff, staffMood, guest, guestMood }}
        say="This is a preview of the scene system."
      />

      <Picker label="Place" options={PLACES} value={place} onChange={setPlace} name={(p) => p} />
      <Picker label="Guest" options={GUESTS} value={guest} onChange={setGuest} name={(id) => `${id}`} />
      <Picker label="Guest mood" options={MOODS} value={guestMood} onChange={setGuestMood} name={(m) => m} />
      <Picker label="Staff" options={STAFF} value={staff} onChange={setStaff} name={(id) => CAST[id].label} />
      <Picker label="Staff mood" options={MOODS} value={staffMood} onChange={setStaffMood} name={(m) => m} />
    </div>
  )
}

type PickerProps<T extends string> = {
  label: string
  options: T[]
  value: T
  onChange: (value: T) => void
  name: (value: T) => string
}

function Picker<T extends string>({ label, options, value, onChange, name }: PickerProps<T>) {
  return (
    <fieldset>
      <legend className="font-bold">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={value === option}
            onClick={() => onChange(option)}
            className={clsx(
              'min-h-10 rounded-full px-4 text-sm font-bold transition active:scale-95',
              value === option ? 'lacquer text-gold-light' : 'border border-mist bg-white text-ink/80',
              focusRing,
            )}
          >
            {name(option)}
          </button>
        ))}
      </div>
    </fieldset>
  )
}