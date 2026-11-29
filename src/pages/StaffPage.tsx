import { Link } from 'react-router'
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { AlertTriangle, Check, ChevronDown, Film, KeyRound, LockOpen, RefreshCw, Search, Users } from 'lucide-react'
import clsx from 'clsx'
import { useAuth } from '../state/authContext'
import { ROLE_LABELS } from '../data/mockAcademy'
import { MAX_ATTEMPTS } from '../config/academy'
import { focusRing, primaryButton, textLink } from '../lib/ui'
import {
  fetchStaffReports,
  stageLabel,
  timeAgo,
  unlockQuiz,
  type ModuleReport,
  type StaffReport,
} from '../lib/staffProgress'
import type { RoleId } from '../types/academy'
import NotFoundPage from './NotFoundPage'

type Loaded = { key: number; reports: StaffReport[] | null; fetchedAt: number; error: string | null }
type Filter = 'all' | 'help' | RoleId

const LOAD_ERROR = "Couldn't load staff. Check your connection and try again."

export default function StaffPage() {
  const { profile } = useAuth()
  const isAdmin = profile?.role === 'admin'
  const [reloadKey, setReloadKey] = useState(0)
  const [loaded, setLoaded] = useState<Loaded | null>(null)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  useEffect(() => {
    if (!isAdmin) return
    let cancelled = false
    fetchStaffReports().then(
      (reports) => {
        if (!cancelled) setLoaded({ key: reloadKey, reports, fetchedAt: Date.now(), error: null })
      },
      () => {
        // Keep the last list on screen if a refresh fails.
        if (!cancelled)
          setLoaded((prev) => ({
            key: reloadKey,
            reports: prev?.reports ?? null,
            fetchedAt: prev?.fetchedAt ?? Date.now(),
            error: LOAD_ERROR,
          }))
      },
    )
    return () => {
      cancelled = true
    }
  }, [isAdmin, reloadKey])

  const reports = loaded?.reports ?? null
  const loading = !loaded || loaded.key !== reloadKey

  const visible = useMemo(() => {
    if (!reports) return []
    const q = query.trim().toLowerCase()
    return reports.filter(
      (r) =>
        (filter === 'all' || (filter === 'help' ? r.needsHelp : r.profile.role === filter)) &&
        (!q || r.profile.full_name.toLowerCase().includes(q) || r.profile.luxarna_id.toLowerCase().includes(q)),
    )
  }, [reports, query, filter])

  if (!isAdmin) return <NotFoundPage />

  const helpCount = reports?.filter((r) => r.needsHelp).length ?? 0
  const coreDoneCount = reports?.filter((r) => r.core.every((m) => m.passed)).length ?? 0
  const rolesPresent = (Object.keys(ROLE_LABELS) as RoleId[]).filter((role) =>
    reports?.some((r) => r.profile.role === role),
  )

  return (
    <>
      <header className="lacquer text-porcelain">
        <div className="mx-auto max-w-3xl px-6 pt-8 pb-8 md:px-10 md:pt-10">
          <p className="text-sm text-gold-light">Administrator</p>
          <h1 className="font-display text-foil mt-1 text-3xl md:text-4xl">Staff</h1>
          <p className="mt-2 text-porcelain/80">Everyone who has created an account, and how far they've got.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              to="/staff/ids"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-gold/50 px-5 font-bold text-gold-light transition hover:bg-white/5 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
            >
              <KeyRound aria-hidden className="size-4" />
              Luxarna IDs
            </Link>
            <Link
              to="/staff/videos"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-gold/50 px-5 font-bold text-gold-light transition hover:bg-white/5 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
            >
              <Film aria-hidden className="size-4" />
              Videos
            </Link>
          </div>
          {reports && (
            <dl className="mt-6 grid grid-cols-3 gap-3">
              <Stat label="Signed up" value={reports.length} />
              <Stat label="Core done" value={coreDoneCount} />
              <Stat label="Locked out" value={helpCount} highlight={helpCount > 0} />
            </dl>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-3xl space-y-5 px-6 py-8 md:px-10">
        {loaded?.error && (
          <p role="alert" className="rounded-2xl border border-alert/30 bg-white p-4 font-bold text-alert">
            {loaded.error}
          </p>
        )}

        {!reports && loading && (
          <p className="flex items-center gap-3 text-ink/70" role="status">
            <RefreshCw aria-hidden className="size-5 animate-spin" /> Loading staff…
          </p>
        )}

        {!reports && !loading && (
          <button type="button" onClick={() => setReloadKey((k) => k + 1)} className={primaryButton}>
            Try again
          </button>
        )}

        {reports && reports.length === 0 && (
          <section className="flex items-start gap-4 rounded-2xl border border-mist bg-white p-5">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-mist text-oxblood">
              <Users aria-hidden className="size-6" />
            </span>
            <div>
              <h2 className="font-display text-xl text-oxblood">No one has signed up yet</h2>
              <p className="mt-1 text-ink/80">
                Give each person their Luxarna ID. They'll appear here as soon as they create an account.
              </p>
            </div>
          </section>
        )}

        {reports && reports.length > 0 && (
          <>
            <label className="relative block">
              <span className="sr-only">Search staff by name or Luxarna ID</span>
              <Search
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-ink/50"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or Luxarna ID"
                className={clsx('min-h-12 w-full rounded-full border border-mist bg-white pr-4 pl-12', focusRing)}
              />
            </label>

            <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 md:mx-0 md:flex-wrap md:px-0">
              <Chip active={filter === 'all'} onClick={() => setFilter('all')}>
                Everyone
              </Chip>
              {helpCount > 0 && (
                <Chip active={filter === 'help'} onClick={() => setFilter('help')} alert>
                  Locked out ({helpCount})
                </Chip>
              )}
              {rolesPresent.map((role) => (
                <Chip key={role} active={filter === role} onClick={() => setFilter(role)}>
                  {ROLE_LABELS[role]}
                </Chip>
              ))}
            </div>

            <div className="flex items-center justify-between gap-3">
              <p className="text-sm text-ink/70" aria-live="polite">
                {visible.length === reports.length
                  ? `${reports.length} staff`
                  : `Showing ${visible.length} of ${reports.length}`}
              </p>
              <button
                type="button"
                onClick={() => setReloadKey((k) => k + 1)}
                disabled={loading}
                className={clsx(
                  'inline-flex min-h-11 items-center gap-2 rounded-full px-3 font-bold text-oxblood transition active:scale-95 disabled:opacity-60',
                  focusRing,
                )}
              >
                <RefreshCw aria-hidden className={clsx('size-4', loading && 'animate-spin')} />
                Refresh
              </button>
            </div>

            {visible.length === 0 ? (
              <p className="rounded-2xl border border-mist bg-white p-5 text-ink/80">No one matches that search.</p>
            ) : (
              <ul className="space-y-3">
                {visible.map((report) => (
                  <StaffCard
                    key={report.profile.id}
                    report={report}
                    now={loaded?.fetchedAt ?? 0}
                    onChanged={() => setReloadKey((k) => k + 1)}
                  />
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </>
  )
}

function Stat({ label, value, highlight = false }: { label: string; value: number; highlight?: boolean }) {
  return (
    <div className="rounded-xl bg-oxblood-deep/50 p-3">
      <dt className="text-xs text-porcelain/75">{label}</dt>
      <dd className={clsx('font-display text-2xl tabular-nums', highlight ? 'text-gold-light' : 'text-porcelain')}>
        {value}
      </dd>
    </div>
  )
}

type ChipProps = { active: boolean; onClick: () => void; alert?: boolean; children: ReactNode }

function Chip({ active, onClick, alert = false, children }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={clsx(
        'min-h-10 shrink-0 rounded-full px-4 text-sm font-bold transition active:scale-95',
        active ? 'lacquer text-gold-light' : 'border border-mist bg-white',
        !active && (alert ? 'text-alert' : 'text-ink/80'),
        focusRing,
      )}
    >
      {children}
    </button>
  )
}

type StaffCardProps = { report: StaffReport; now: number; onChanged: () => void }

function StaffCard({ report, now, onChanged }: StaffCardProps) {
  const { profile, core, role, needsHelp, lastQuizAt } = report
  const firstName = profile.full_name.trim().split(/\s+/)[0] || profile.full_name
  const unlock = async (moduleId: string) => {
    await unlockQuiz(profile.id, moduleId)
    onChanged()
  }
  const all = [...core, ...role]
  const passed = all.filter((m) => m.passed).length
  const roleLabel = ROLE_LABELS[profile.role]

  return (
    <li>
      <details className="group rounded-2xl border border-mist bg-white">
        <summary
          className={clsx(
            'flex cursor-pointer list-none items-start gap-4 rounded-2xl p-5 [&::-webkit-details-marker]:hidden',
            focusRing,
          )}
        >
          <span
            aria-hidden
            className="lacquer font-display grid size-11 shrink-0 place-items-center rounded-full text-gold-light"
          >
            {initials(profile.full_name)}
          </span>

          <div className="min-w-0 flex-1">
            <p className="font-bold break-words">{profile.full_name}</p>
            <p className="text-sm text-ink/70">
              {roleLabel}
              <span className="ml-2 font-mono text-xs whitespace-nowrap">{profile.luxarna_id}</span>
            </p>

            <div className="mt-3 flex items-center gap-3">
              <div
                role="progressbar"
                aria-label={`${profile.full_name}: modules passed`}
                aria-valuemin={0}
                aria-valuemax={all.length}
                aria-valuenow={passed}
                className="h-2 flex-1 rounded-full bg-mist"
              >
                <div
                  className="lacquer h-full rounded-full"
                  style={{ width: `${all.length ? (passed / all.length) * 100 : 0}%` }}
                />
              </div>
              <span className="text-sm text-ink/70 tabular-nums">
                {passed}/{all.length}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-full bg-mist px-3 py-1 text-sm font-bold text-oxblood">
                {stageLabel(report)}
              </span>
              {needsHelp && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-alert/10 px-3 py-1 text-sm font-bold text-alert">
                  <AlertTriangle aria-hidden className="size-4" />
                  Locked out of a quiz
                </span>
              )}
            </div>
          </div>

          <ChevronDown
            aria-hidden
            className="mt-1 size-5 shrink-0 text-ink/60 transition-transform group-open:rotate-180"
          />
        </summary>

        <div className="space-y-5 border-t border-mist px-5 pt-4 pb-5">
          <ModuleList title="Core Standards" modules={core} firstName={firstName} onUnlock={unlock} />
          <ModuleList title={`${roleLabel} training`} modules={role} firstName={firstName} onUnlock={unlock} />
          <p className="text-sm text-ink/70">
            {lastQuizAt ? `Last quiz ${timeAgo(lastQuizAt, now)}.` : 'No quizzes taken yet.'}{' '}
            <a href={`mailto:${profile.email}`} className={clsx(textLink, 'break-all')}>
              {profile.email}
            </a>
          </p>
        </div>
      </details>
    </li>
  )
}

type ModuleListProps = {
  title: string
  modules: ModuleReport[]
  firstName: string
  onUnlock: (moduleId: string) => Promise<void>
}

function ModuleList({ title, modules, firstName, onUnlock }: ModuleListProps) {
  return (
    <section>
      <h3 className="font-display text-lg text-oxblood">{title}</h3>
      {modules.length === 0 ? (
        <p className="mt-1 text-sm text-ink/70">Still being written. Nothing to take yet.</p>
      ) : (
        <ul className="mt-1 divide-y divide-mist">
          {modules.map((m) => (
            <ModuleRow
              key={m.module.id}
              report={m}
              firstName={firstName}
              onUnlock={() => onUnlock(m.module.id)}
            />
          ))}
        </ul>
      )}
    </section>
  )
}

type ModuleRowProps = { report: ModuleReport; firstName: string; onUnlock: () => Promise<void> }

function ModuleRow({ report, firstName, onUnlock }: ModuleRowProps) {
  const { module, passed, tries, lockedOut, unlocked } = report
  const sinceUnlock = unlocked ? ' since you unlocked it' : ''
  const status = passed
    ? 'Passed'
    : lockedOut
      ? `Locked out: all ${MAX_ATTEMPTS} tries used${sinceUnlock}`
      : tries > 0
        ? `${tries} of ${MAX_ATTEMPTS} tries used${sinceUnlock}`
        : unlocked
          ? `Unlocked: ${MAX_ATTEMPTS} new tries`
          : 'Not taken yet'

  return (
    <li className="py-2.5">
      <p>
        {module.number}. {module.title}
      </p>
      <p
        className={clsx(
          'mt-0.5 flex items-center gap-1.5 text-sm font-bold',
          passed ? 'text-success' : lockedOut ? 'text-alert' : 'text-ink/60',
        )}
      >
        {passed && <Check aria-hidden className="size-4" />}
        {lockedOut && <AlertTriangle aria-hidden className="size-4" />}
        {status}
      </p>
      {lockedOut && <UnlockControl firstName={firstName} onUnlock={onUnlock} />}
    </li>
  )
}

type UnlockStep = 'idle' | 'confirm' | 'working' | 'error'

/** "Unlock quiz", then a confirm step, so a stray tap never unlocks anything. */
function UnlockControl({ firstName, onUnlock }: { firstName: string; onUnlock: () => Promise<void> }) {
  const [step, setStep] = useState<UnlockStep>('idle')

  if (step === 'idle' || step === 'error') {
    return (
      <div className="mt-2">
        <button
          type="button"
          onClick={() => setStep('confirm')}
          className={clsx(
            'inline-flex min-h-10 items-center gap-2 rounded-full border-2 border-oxblood/25 px-4 text-sm font-bold text-oxblood transition active:scale-95',
            focusRing,
          )}
        >
          <LockOpen aria-hidden className="size-4" />
          Unlock quiz
        </button>
        {step === 'error' && (
          <p role="alert" className="mt-2 text-sm font-bold text-alert">
            Couldn't unlock the quiz. Check your connection and try again.
          </p>
        )}
      </div>
    )
  }

  const working = step === 'working'
  return (
    <div className="mt-2 rounded-xl bg-mist/60 p-4">
      <p className="text-sm">
        Give {firstName} {MAX_ATTEMPTS} new tries at this quiz? Their earlier tries stay on record.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          disabled={working}
          onClick={async () => {
            setStep('working')
            try {
              await onUnlock()
            } catch {
              setStep('error')
            }
          }}
          className={clsx(
            'lacquer inline-flex min-h-10 items-center rounded-full px-4 text-sm font-bold text-gold-light transition active:scale-95 disabled:opacity-70',
            focusRing,
          )}
        >
          {working ? 'Unlocking…' : 'Yes, unlock'}
        </button>
        <button
          type="button"
          disabled={working}
          onClick={() => setStep('idle')}
          className={clsx('inline-flex min-h-10 items-center rounded-full px-4 text-sm font-bold text-ink/70', focusRing)}
        >
          Cancel
        </button>
      </div>
    </div>
  )
}

function initials(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0]?.toUpperCase() ?? '')
      .join('') || '?'
  )
}