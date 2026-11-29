import { useCallback, useEffect, useRef, useState, type ChangeEvent } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, Check, ExternalLink, Film, RefreshCw, Trash2, Upload } from 'lucide-react'
import clsx from 'clsx'
import { useAuth } from '../state/authContext'
import { getTrack } from '../content'
import { trackLabel } from '../lib/progress'
import { modulePath } from '../lib/paths'
import { focusRing } from '../lib/ui'
import {
  MAX_UPLOAD_MB,
  captionsFileName,
  deleteFile,
  fileVersion,
  uploadFile,
  videoFileName,
} from '../lib/videos'
import type { TrackId } from '../types/academy'
import NotFoundPage from './NotFoundPage'

const TRACKS: TrackId[] = [
  'core',
  'receptionist',
  'housekeeping',
  'bartender',
  'cook',
  'security',
  'beautician',
  'supervisor',
]

type Status = { video: boolean; captions: boolean }

const smallButton = clsx(
  'inline-flex min-h-10 items-center gap-2 rounded-full border-2 border-oxblood/20 px-4 text-sm font-bold text-oxblood transition active:scale-95 disabled:opacity-50',
  focusRing,
)

/** Admin page: one row per module, showing whether its video and captions are uploaded. */
export default function VideosPage() {
  const { profile } = useAuth()
  const isAdmin = profile?.role === 'admin'
  const [statuses, setStatuses] = useState<Record<string, Status>>({})
  const [loadKey, setLoadKey] = useState(0)
  const [loadedKey, setLoadedKey] = useState(-1)

  const allModules = TRACKS.flatMap((trackId) => getTrack(trackId))

  useEffect(() => {
    if (!isAdmin) return
    let cancelled = false
    const modules = TRACKS.flatMap((trackId) => getTrack(trackId))
    Promise.all(
      modules.map(async (m) => {
        const [video, captions] = await Promise.all([
          fileVersion(videoFileName(m.id)),
          fileVersion(captionsFileName(m.id)),
        ])
        return [m.id, { video: video !== null, captions: captions !== null }] as const
      }),
    ).then((entries) => {
      if (cancelled) return
      setStatuses(Object.fromEntries(entries))
      setLoadedKey(loadKey)
    })
    return () => {
      cancelled = true
    }
  }, [isAdmin, loadKey])

  const refreshOne = useCallback(async (moduleId: string) => {
    const [video, captions] = await Promise.all([
      fileVersion(videoFileName(moduleId)),
      fileVersion(captionsFileName(moduleId)),
    ])
    setStatuses((s) => ({ ...s, [moduleId]: { video: video !== null, captions: captions !== null } }))
  }, [])

  if (!isAdmin) return <NotFoundPage />

  const loading = loadedKey !== loadKey
  const uploadedCount = allModules.filter((m) => statuses[m.id]?.video).length

  return (
    <>
      <header className="lacquer text-porcelain">
        <div className="mx-auto max-w-3xl px-6 pt-6 pb-8 md:px-10 md:pt-10">
          <Link
            to="/staff"
            className="-ml-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-porcelain/80 transition hover:text-porcelain focus-visible:outline-2 focus-visible:outline-gold-light"
          >
            <ArrowLeft aria-hidden className="size-5" />
            Staff
          </Link>
          <p className="mt-4 text-sm text-gold-light">Administrator</p>
          <h1 className="font-display text-foil mt-1 text-3xl md:text-4xl">Videos</h1>
          <p className="mt-2 max-w-xl text-porcelain/80">
            Each module can have one "Watch first" video. Upload it here and staff see it straight away. No app update
            is needed.
          </p>
          {!loading && (
            <p className="mt-4 text-sm text-gold-light">
              {uploadedCount} of {allModules.length} modules have a video
            </p>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-3xl space-y-8 px-6 py-8 md:px-10">
        <section className="rounded-2xl border border-mist bg-white p-5 text-ink/80">
          <h2 className="font-display text-xl text-oxblood">Before you upload</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Use MP4 files, landscape, ideally 1 to 3 minutes long.</li>
            <li>
              Keep each file under {MAX_UPLOAD_MB} MB. Staff watch on mobile data, so smaller is better: 720p is
              plenty.
            </li>
            <li>
              Captions are optional: a <span className="font-mono text-sm">.vtt</span> file helps staff watch without
              sound.
            </li>
          </ul>
        </section>

        {loading && (
          <p className="flex items-center gap-3 text-ink/70" role="status">
            <RefreshCw aria-hidden className="size-5 animate-spin" /> Checking which videos are uploaded…
          </p>
        )}

        {!loading &&
          TRACKS.map((trackId) => {
            const modules = getTrack(trackId)
            if (modules.length === 0) return null
            return (
              <section key={trackId} aria-labelledby={`videos-${trackId}`}>
                <h2 id={`videos-${trackId}`} className="font-display text-2xl text-oxblood">
                  {trackLabel(trackId)}
                </h2>
                <ul className="mt-3 space-y-3">
                  {modules.map((m) => (
                    <VideoRow
                      key={m.id}
                      moduleId={m.id}
                      title={`${m.number}. ${m.title}`}
                      href={modulePath(trackId, m.id)}
                      status={statuses[m.id] ?? { video: false, captions: false }}
                      onChanged={() => refreshOne(m.id)}
                    />
                  ))}
                </ul>
              </section>
            )
          })}

        {!loading && (
          <button type="button" onClick={() => setLoadKey((k) => k + 1)} className={smallButton}>
            <RefreshCw aria-hidden className="size-4" />
            Check again
          </button>
        )}
      </div>
    </>
  )
}

type RowProps = { moduleId: string; title: string; href: string; status: Status; onChanged: () => Promise<void> }

function VideoRow({ moduleId, title, href, status, onChanged }: RowProps) {
  const videoInput = useRef<HTMLInputElement>(null)
  const captionsInput = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [confirmDelete, setConfirmDelete] = useState(false)

  async function onPick(e: ChangeEvent<HTMLInputElement>, kind: 'video' | 'captions') {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setError(null)
    if (kind === 'video' && file.size > MAX_UPLOAD_MB * 1024 * 1024) {
      setError(
        `That file is ${Math.round(file.size / 1024 / 1024)} MB. The limit is ${MAX_UPLOAD_MB} MB, so compress it first (720p is plenty).`,
      )
      return
    }
    if (kind === 'captions' && !file.name.toLowerCase().endsWith('.vtt')) {
      setError('Captions must be a .vtt file.')
      return
    }
    setBusy(kind === 'video' ? 'Uploading video…' : 'Uploading captions…')
    try {
      await uploadFile(kind === 'video' ? videoFileName(moduleId) : captionsFileName(moduleId), file)
      await onChanged()
    } catch {
      setError("Couldn't upload. Check your connection and that you're logged in as an admin, then try again.")
    } finally {
      setBusy(null)
    }
  }

  async function remove() {
    setBusy('Removing…')
    setError(null)
    try {
      await deleteFile(videoFileName(moduleId))
      if (status.captions) await deleteFile(captionsFileName(moduleId))
      await onChanged()
    } catch {
      setError("Couldn't remove the video. Try again.")
    } finally {
      setBusy(null)
      setConfirmDelete(false)
    }
  }

  return (
    <li className="rounded-2xl border border-mist bg-white p-4">
      <div className="flex items-start gap-3">
        <span
          className={clsx(
            'grid size-10 shrink-0 place-items-center rounded-xl',
            status.video ? 'bg-success/10 text-success' : 'bg-mist text-ink/50',
          )}
        >
          {status.video ? <Check aria-hidden className="size-5" strokeWidth={3} /> : <Film aria-hidden className="size-5" />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-bold">{title}</p>
          <p className="font-mono text-xs break-all text-ink/60">{videoFileName(moduleId)}</p>
          <p className={clsx('mt-1 text-sm font-bold', status.video ? 'text-success' : 'text-ink/60')}>
            {status.video ? 'Video uploaded' : 'No video yet'}
            {status.video && (status.captions ? ', with captions' : ', no captions')}
          </p>
        </div>
      </div>

      <input
        ref={videoInput}
        type="file"
        accept="video/mp4,video/webm"
        className="hidden"
        onChange={(e) => void onPick(e, 'video')}
      />
      <input
        ref={captionsInput}
        type="file"
        accept=".vtt,text/vtt"
        className="hidden"
        onChange={(e) => void onPick(e, 'captions')}
      />

      {busy ? (
        <p className="mt-3 flex items-center gap-2 text-sm font-bold text-oxblood" role="status">
          <RefreshCw aria-hidden className="size-4 animate-spin" />
          {busy} Keep this page open.
        </p>
      ) : confirmDelete ? (
        <div className="mt-3 rounded-xl bg-mist/60 p-4">
          <p className="text-sm">Remove this module's video? Staff will stop seeing it straight away.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void remove()}
              className={clsx(
                'inline-flex min-h-10 items-center rounded-full bg-alert px-4 text-sm font-bold text-white transition active:scale-95',
                focusRing,
              )}
            >
              Yes, remove
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className={clsx('inline-flex min-h-10 items-center rounded-full px-4 text-sm font-bold text-ink/70', focusRing)}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={() => videoInput.current?.click()} className={smallButton}>
            <Upload aria-hidden className="size-4" />
            {status.video ? 'Replace video' : 'Upload video'}
          </button>
          {status.video && (
            <>
              <button type="button" onClick={() => captionsInput.current?.click()} className={smallButton}>
                <Upload aria-hidden className="size-4" />
                {status.captions ? 'Replace captions' : 'Add captions'}
              </button>
              <Link to={href} className={smallButton}>
                <ExternalLink aria-hidden className="size-4" />
                Watch
              </Link>
              <button type="button" onClick={() => setConfirmDelete(true)} className={smallButton}>
                <Trash2 aria-hidden className="size-4" />
                Remove
              </button>
            </>
          )}
        </div>
      )}

      {error && (
        <p role="alert" className="mt-2 text-sm font-bold text-alert">
          {error}
        </p>
      )}
    </li>
  )
}
