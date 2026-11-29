import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, Check, Copy, Minus, Plus, RefreshCw } from 'lucide-react'
import clsx from 'clsx'
import { useAuth } from '../state/authContext'
import { ROLE_LABELS, staffRoleLabel } from '../data/mockAcademy'
import { focusRing, primaryButton, secondaryButton } from '../lib/ui'
import {
  createStaffIds,
  fetchStaffIds,
  idStatus,
  withdrawStaffId,
  type IdStatus,
  type StaffIdRow,
} from '../lib/staffIds'
import type { RoleId } from '../types/academy'
import NotFoundPage from './NotFoundPage'

const MAX_PER_BATCH = 20
const ROLES = Object.keys(ROLE_LABELS) as RoleId[]
const TABS: Array<{ id: IdStatus; label: string }> = [
  { id: 'unused', label: 'Not used yet' },
  { id: 'used', label: 'Used' },
  { id: 'withdrawn', label: 'Withdrawn' },
]

type Loaded = { key: number; rows: StaffIdRow[] | null; error: string | null }
type Created = { role: RoleId; codes: string[] }

const smallButton = clsx(
  'inline-flex min-h-10 items-center gap-2 rounded-full border-2 border-oxblood/20 px-4 text-sm font-bold text-oxblood transition active:scale-95',
  focusRing,
)

export default function StaffIdsPage() {
  const { profile } = useAuth()
  const isAdmin = profile?.role === 'admin'
  const [reloadKey, setReloadKey] = useState(0)
  const [loaded, setLoaded] = useState<Loaded | null>(null)
  const [tab, setTab] = useState<IdStatus>('unused')
  const [created, setCreated] = useState<Created | null>(null)

  useEffect(() => {
    if (!isAdmin) return
    let cancelled = false
    fetchStaffIds().then(
      (rows) => {
        if (!cancelled) setLoaded({ key: reloadKey, rows, error: null })
      },
      () => {
        if (!cancelled)
          setLoaded((prev) => ({
            key: reloadKey,
            rows: prev?.rows ?? null,
            error: "Couldn't load the IDs. Check your connection and try again.",
          }))
      },
    )
    return () => {
      cancelled = true
    }
  }, [isAdmin, reloadKey])

  const rows = loaded?.rows ?? null
  const loading = !loaded || loaded.key !== reloadKey

  const counts = useMemo(() => {
    const c: Record<IdStatus, number> = { unused: 0, used: 0, withdrawn: 0 }
    for (const row of rows ?? []) c[idStatus(row)]++
    return c
  }, [rows])
  const visible = useMemo(() => (rows ?? []).filter((row) => idStatus(row) === tab), [rows, tab])

  if (!isAdmin) return <NotFoundPage />

  const reload = () => setReloadKey((k) => k + 1)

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
          <h1 className="font-display text-foil mt-1 text-3xl md:text-4xl">Luxarna IDs</h1>
          <p className="mt-2 max-w-xl text-porcelain/80">
            Each person needs one to create their account. The ID decides which training they get, and it works
            once.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl space-y-8 px-6 py-8 md:px-10">
        <CreateIdsForm
          onCreated={(result) => {
            setCreated(result)
            setTab('unused')
            reload()
          }}
        />

        {created && <CreatedCard created={created} onDone={() => setCreated(null)} />}

        <section aria-labelledby="all-ids" className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 id="all-ids" className="font-display text-2xl text-oxblood">
              All IDs
            </h2>
            <button
              type="button"
              onClick={reload}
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

          {loaded?.error && (
            <p role="alert" className="rounded-2xl border border-alert/30 bg-white p-4 font-bold text-alert">
              {loaded.error}
            </p>
          )}

          {!rows && loading && (
            <p className="flex items-center gap-3 text-ink/70" role="status">
              <RefreshCw aria-hidden className="size-5 animate-spin" /> Loading IDs…
            </p>
          )}

          {rows && (
            <>
              <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 md:mx-0 md:px-0">
                {TABS.map(({ id, label }) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={tab === id}
                    onClick={() => setTab(id)}
                    className={clsx(
                      'min-h-10 shrink-0 rounded-full px-4 text-sm font-bold transition active:scale-95',
                      tab === id ? 'lacquer text-gold-light' : 'border border-mist bg-white text-ink/80',
                      focusRing,
                    )}
                  >
                    {label} ({counts[id]})
                  </button>
                ))}
              </div>

              {visible.length === 0 ? (
                <p className="rounded-2xl border border-mist bg-white p-5 text-ink/80">
                  {tab === 'unused'
                    ? 'Every ID has been used. Create new ones above.'
                    : tab === 'used'
                      ? 'No one has used an ID yet.'
                      : 'No IDs have been withdrawn.'}
                </p>
              ) : (
                <ul className="space-y-3">
                  {visible.map((row) => (
                    <IdRow key={row.code} row={row} onChanged={reload} />
                  ))}
                </ul>
              )}
            </>
          )}
        </section>
      </div>
    </>
  )
}

function CreateIdsForm({ onCreated }: { onCreated: (created: Created) => void }) {
  const [role, setRole] = useState<RoleId>('housekeeping')
  const [count, setCount] = useState(1)
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function submit(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError(null)
    try {
      const codes = await createStaffIds(role, count, note)
      onCreated({ role, codes })
      setCount(1)
      setNote('')
    } catch {
      setError("Couldn't create the IDs. Check your connection and try again.")
    } finally {
      setBusy(false)
    }
  }

  const stepButton = clsx(
    'grid size-12 place-items-center rounded-full border-2 border-oxblood/20 text-oxblood transition active:scale-95 disabled:opacity-40',
    focusRing,
  )

  return (
    <form onSubmit={submit} className="rounded-2xl border border-mist bg-white p-5">
      <h2 className="font-display text-2xl text-oxblood">Create new IDs</h2>

      <label className="mt-4 block">
        <span className="font-bold">Role</span>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value as RoleId)}
          className={clsx('mt-1 min-h-12 w-full rounded-xl border border-mist bg-white px-4', focusRing)}
        >
          {ROLES.map((r) => (
            <option key={r} value={r}>
              {ROLE_LABELS[r]}
            </option>
          ))}
        </select>
      </label>

      <div className="mt-4">
        <span id="id-count" className="font-bold">
          How many
        </span>
        <div className="mt-1 flex items-center gap-4" role="group" aria-labelledby="id-count">
          <button
            type="button"
            aria-label="One fewer"
            disabled={count <= 1}
            onClick={() => setCount((n) => Math.max(1, n - 1))}
            className={stepButton}
          >
            <Minus aria-hidden className="size-5" />
          </button>
          <output aria-live="polite" className="font-display w-10 text-center text-3xl text-oxblood tabular-nums">
            {count}
          </output>
          <button
            type="button"
            aria-label="One more"
            disabled={count >= MAX_PER_BATCH}
            onClick={() => setCount((n) => Math.min(MAX_PER_BATCH, n + 1))}
            className={stepButton}
          >
            <Plus aria-hidden className="size-5" />
          </button>
        </div>
      </div>

      <label className="mt-4 block">
        <span className="font-bold">Note</span> <span className="text-ink/70">(optional)</span>
        <input
          type="text"
          value={note}
          maxLength={120}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Who they're for, e.g. Ada and Musa, new kitchen staff"
          className={clsx('mt-1 min-h-12 w-full rounded-xl border border-mist bg-white px-4', focusRing)}
        />
      </label>

      {error && (
        <p role="alert" className="mt-4 font-bold text-alert">
          {error}
        </p>
      )}

      <button type="submit" disabled={busy} className={clsx(primaryButton, 'mt-5')}>
        {busy ? 'Creating…' : count === 1 ? 'Create 1 ID' : `Create ${count} IDs`}
      </button>
    </form>
  )
}

function CreatedCard({ created, onDone }: { created: Created; onDone: () => void }) {
  const [copied, setCopied] = useState(false)
  const label = ROLE_LABELS[created.role]
  const n = created.codes.length

  async function copy() {
    try {
      await navigator.clipboard.writeText(created.codes.map((code) => `${code} (${label})`).join('\n'))
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section role="status" className="animate-pop rounded-2xl border-2 border-gold bg-white p-5">
      <h2 className="font-display text-2xl text-oxblood">{n === 1 ? 'New ID ready' : `${n} new IDs ready`}</h2>
      <p className="mt-1 text-ink/80">
        {label}. Give each person one ID. They type it in when they create their account.
      </p>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {created.codes.map((code) => (
          <li
            key={code}
            className="rounded-xl bg-mist/60 px-4 py-3 font-mono text-lg font-bold tracking-wider text-oxblood select-all"
          >
            {code}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" onClick={() => void copy()} className={primaryButton}>
          {copied ? <Check aria-hidden className="size-5" /> : <Copy aria-hidden className="size-5" />}
          {copied ? 'Copied' : n === 1 ? 'Copy ID' : 'Copy all'}
        </button>
        <button type="button" onClick={onDone} className={secondaryButton}>
          Done
        </button>
      </div>
    </section>
  )
}

function IdRow({ row, onChanged }: { row: StaffIdRow; onChanged: () => void }) {
  const status = idStatus(row)
  const [copied, setCopied] = useState(false)
  const [step, setStep] = useState<'idle' | 'confirm' | 'working' | 'error'>('idle')

  const detail =
    status === 'used'
      ? `Used by ${row.claimedByName ?? 'an account that no longer exists'}${
          row.claimed_at ? ` on ${formatDate(row.claimed_at)}` : ''
        }`
      : status === 'withdrawn'
        ? 'Withdrawn. It can no longer be used.'
        : `Created ${formatDate(row.created_at)}`

  async function copy() {
    try {
      await navigator.clipboard.writeText(row.code)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  async function withdraw() {
    setStep('working')
    try {
      await withdrawStaffId(row.code)
      onChanged()
    } catch {
      setStep('error')
    }
  }

  return (
    <li className="rounded-2xl border border-mist bg-white p-4">
      <p
        className={clsx(
          'font-mono text-lg font-bold tracking-wider',
          status === 'withdrawn' ? 'text-ink/50 line-through' : 'text-oxblood',
        )}
      >
        {row.code}
      </p>
      <p className="text-sm text-ink/80">
        {staffRoleLabel(row.role)}
        {row.note ? `: ${row.note}` : ''}
      </p>
      <p className="mt-1 text-sm text-ink/60">{detail}</p>

      {status === 'unused' && step !== 'confirm' && step !== 'working' && (
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={() => void copy()} className={smallButton}>
            {copied ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button type="button" onClick={() => setStep('confirm')} className={smallButton}>
            Withdraw
          </button>
        </div>
      )}

      {step === 'error' && (
        <p role="alert" className="mt-2 text-sm font-bold text-alert">
          Couldn't withdraw the ID. Check your connection and try again.
        </p>
      )}

      {(step === 'confirm' || step === 'working') && (
        <div className="mt-3 rounded-xl bg-mist/60 p-4">
          <p className="text-sm">Withdraw {row.code}? No one will be able to create an account with it.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              disabled={step === 'working'}
              onClick={() => void withdraw()}
              className={clsx(
                'inline-flex min-h-10 items-center rounded-full bg-alert px-4 text-sm font-bold text-white transition active:scale-95 disabled:opacity-70',
                focusRing,
              )}
            >
              {step === 'working' ? 'Withdrawing…' : 'Yes, withdraw'}
            </button>
            <button
              type="button"
              disabled={step === 'working'}
              onClick={() => setStep('idle')}
              className={clsx('inline-flex min-h-10 items-center rounded-full px-4 text-sm font-bold text-ink/70', focusRing)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </li>
  )
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}