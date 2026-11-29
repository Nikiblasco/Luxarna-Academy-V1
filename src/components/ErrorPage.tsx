import { RotateCcw } from 'lucide-react'
import clsx from 'clsx'
import { primaryButton } from '../lib/ui'

interface ErrorPageProps {
  error?: Error | null
  resetErrorBoundary?: () => void
}

export default function ErrorPage({ error, resetErrorBoundary }: ErrorPageProps) {
  const isDev = import.meta.env.DEV

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="lacquer fixed inset-0 flex flex-col items-center justify-center gap-4 px-8 text-center text-porcelain"
    >
      <div aria-hidden className="sunburst pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[28px] border border-gold/30 md:inset-5" />
      <span className={clsx('gold-foil grid size-16 place-items-center rounded-2xl text-oxblood-deep')}>
        <RotateCcw aria-hidden className="size-8" />
      </span>
      <h1 className="font-display text-foil text-2xl">Something went wrong</h1>
      <p className="max-w-sm text-porcelain/85">Please reload the academy. Your progress is safe.</p>
      <button
        onClick={() => {
          if (resetErrorBoundary) {
            resetErrorBoundary()
          } else {
            window.location.reload()
          }
        }}
        className={clsx(primaryButton, 'mt-2')}
      >
        Reload
      </button>
      {isDev && error && (
        <details className="mt-4 w-full max-w-md text-left">
          <summary className="text-porcelain/60 text-xs cursor-pointer select-none">Error details (development only)</summary>
          <pre className="mt-2 p-3 bg-oxblood-deep/50 rounded-lg text-[10px] text-porcelain/70 overflow-auto max-h-64">
            {error.message}
            {error.stack && '\n\n' + error.stack}
          </pre>
        </details>
      )}
    </div>
  )
}