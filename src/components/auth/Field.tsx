import { useId, useState, type InputHTMLAttributes } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import clsx from 'clsx'

type FieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label: string
  type?: 'text' | 'email'
  hint?: string
  error?: string
}

function inputClass(error?: string) {
  return clsx(
    'block min-h-12 w-full rounded-xl border-2 bg-white px-4 text-lg text-ink outline-none transition placeholder:text-ink/40 focus:border-oxblood',
    error ? 'border-alert' : 'border-mist',
  )
}

function FieldMessage({ id, hint, error }: { id: string; hint?: string; error?: string }) {
  if (error)
    return (
      <p id={id} className="mt-1.5 text-sm font-bold text-alert">
        {error}
      </p>
    )
  if (hint)
    return (
      <p id={id} className="mt-1.5 text-sm text-ink/70">
        {hint}
      </p>
    )
  return null
}

export function TextField({ label, hint, error, id, className, type = 'text', ...input }: FieldProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const messageId = `${inputId}-message`

  return (
    <div className={className}>
      <label htmlFor={inputId} className="block font-bold">
        {label}
      </label>
      <input
        {...input}
        id={inputId}
        type={type}
        aria-invalid={error ? true : undefined}
        aria-describedby={hint || error ? messageId : undefined}
        className={clsx('mt-1.5', inputClass(error))}
      />
      <FieldMessage id={messageId} hint={hint} error={error} />
    </div>
  )
}

export function PasswordField({ label, hint, error, id, className, ...input }: Omit<FieldProps, 'type'>) {
  const [shown, setShown] = useState(false)
  const autoId = useId()
  const inputId = id ?? autoId
  const messageId = `${inputId}-message`

  return (
    <div className={className}>
      <label htmlFor={inputId} className="block font-bold">
        {label}
      </label>
      <div className="relative mt-1.5">
        <input
          {...input}
          id={inputId}
          type={shown ? 'text' : 'password'}
          aria-invalid={error ? true : undefined}
          aria-describedby={hint || error ? messageId : undefined}
          className={clsx(inputClass(error), 'pr-14')}
        />
        <button
          type="button"
          onClick={() => setShown((s) => !s)}
          aria-label={shown ? 'Hide password' : 'Show password'}
          aria-pressed={shown}
          className="absolute inset-y-0 right-1 my-auto grid size-11 place-items-center rounded-lg text-ink/60 hover:text-ink focus-visible:outline-2 focus-visible:outline-oxblood"
        >
          {shown ? <EyeOff aria-hidden className="size-5" /> : <Eye aria-hidden className="size-5" />}
        </button>
      </div>
      <FieldMessage id={messageId} hint={hint} error={error} />
    </div>
  )
}

export function FormError({ message }: { message: string | null }) {
  if (!message) return null
  return (
    <p role="alert" className="animate-rise mb-5 rounded-xl border border-alert/30 bg-alert/10 p-3 font-bold text-alert">
      {message}
    </p>
  )
}