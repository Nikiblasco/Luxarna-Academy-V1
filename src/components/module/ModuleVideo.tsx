import { useEffect, useRef, useState, type SyntheticEvent } from 'react'
import { Link } from 'react-router'
import { Film, Play } from 'lucide-react'
import { recordVideoWatched } from '../../lib/inbox'
import { captionsFileName, fileVersion, versionedUrl, videoFileName } from '../../lib/videos'
import { stopSpeaking } from '../../lib/voice'
import { useAuth } from '../../state/authContext'

type Found = { moduleId: string; video: string | null; captions: string | null }

/**
 * "Watch first": the module's video, if one has been uploaded.
 * Staff see nothing until it exists; admins see where to upload it.
 */
export default function ModuleVideo({ moduleId, isAdmin }: { moduleId: string; isAdmin: boolean }) {
  const [found, setFound] = useState<Found | null>(null)
  const { profile } = useAuth()
  // Watching past 90% counts, so the inbox clears even if they stop before the end card.
  // Recorded once per visit. It holds the module id, because moving to the next module reuses this player.
  const recorded = useRef<string | null>(null)

  function markWatched() {
    if (recorded.current === moduleId || !profile) return
    recorded.current = moduleId
    recordVideoWatched(profile.id, moduleId)
  }

  function onTimeUpdate(event: SyntheticEvent<HTMLVideoElement>) {
    const { currentTime, duration } = event.currentTarget
    if (duration > 0 && currentTime / duration >= 0.9) markWatched()
  }

  useEffect(() => {
    let cancelled = false
    Promise.all([fileVersion(videoFileName(moduleId)), fileVersion(captionsFileName(moduleId))]).then(
      ([video, captions]) => {
        if (!cancelled) setFound({ moduleId, video, captions })
      },
    )
    return () => {
      cancelled = true
    }
  }, [moduleId])

  const current = found?.moduleId === moduleId ? found : null
  if (!current) return null

  if (!current.video) {
    if (!isAdmin) return null
    return (
      <section className="flex items-start gap-4 rounded-2xl border-2 border-dashed border-mist bg-white p-5">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-mist text-oxblood">
          <Film aria-hidden className="size-6" />
        </span>
        <div>
          <h2 className="font-display text-xl text-oxblood">No video yet</h2>
          <p className="mt-1 text-ink/80">
            Staff will see a "Watch first" video here once <span className="font-mono text-sm">{videoFileName(moduleId)}</span>{' '}
            is uploaded. Only admins can see this box.
          </p>
          <Link
            to="/staff/videos"
            className="mt-3 inline-flex min-h-11 items-center font-bold text-oxblood underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-oxblood"
          >
            Upload it in Staff → Videos
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section aria-labelledby="watch-first">
      <h2 id="watch-first" className="font-display flex items-center gap-2 text-2xl text-oxblood">
        <Play aria-hidden className="size-6" />
        Watch first
      </h2>
      <p className="mt-1 text-sm text-ink/70">A short video before the lessons. Use Wi-Fi if you can, to save data.</p>
      <video
        key={current.video}
        controls
        playsInline
        preload="metadata"
        crossOrigin="anonymous"
        onPlay={stopSpeaking}
        onTimeUpdate={onTimeUpdate}
        onEnded={markWatched}
        className="mt-4 aspect-video w-full rounded-2xl bg-ink"
        src={versionedUrl(videoFileName(moduleId), current.video)}
      >
        {current.captions && (
          <track
            kind="captions"
            srcLang="en"
            label="English"
            default
            src={versionedUrl(captionsFileName(moduleId), current.captions)}
          />
        )}
        Your phone can't play this video.
      </video>
    </section>
  )
}
