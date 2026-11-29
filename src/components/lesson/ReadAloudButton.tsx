import { Volume2 } from 'lucide-react'

/** Small "Read again" button shown under a question while question reading is switched on. */
export default function ReadAloudButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-oxblood/20 px-4 text-sm font-bold text-oxblood transition active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxblood"
    >
      <Volume2 aria-hidden className="size-4" />
      Read again
    </button>
  )
}
