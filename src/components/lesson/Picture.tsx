import clsx from 'clsx'
import { Lightbulb } from 'lucide-react'
import type { Block } from '../../content/schema'
import Scene from '../../scenes/Scene'

type PictureBlock = Extract<Block, { type: 'picture' }>

/** An illustrated moment with a short tip under it. With glow on, the card shines gold. */
export default function Picture({ block }: { block: PictureBlock }) {
  return (
    // Padding leaves room for the glow inside the slide, so it is never cut off.
    <div className="relative p-3">
      {block.glow && (
        <div
          aria-hidden
          className="gold-foil pointer-events-none absolute inset-1.5 animate-pulse rounded-[1.9rem] opacity-70 blur-md motion-reduce:animate-none"
        />
      )}
      <section
        className={clsx(
          'relative rounded-3xl bg-white p-4 md:p-5',
          block.glow ? 'border-2 border-gold' : 'border border-mist',
        )}
      >
        <Scene scene={block.scene} />
        {(block.title || block.text) && (
          <div className="mt-4 flex gap-3 px-1">
            <Lightbulb aria-hidden className="mt-0.5 size-6 shrink-0 text-gold-dark" />
            <div>
              {block.title && <p className="font-display text-xl text-oxblood">{block.title}</p>}
              {block.text && <p className="mt-1 text-lg leading-relaxed">{block.text}</p>}
            </div>
          </div>
        )}
      </section>
    </div>
  )
}