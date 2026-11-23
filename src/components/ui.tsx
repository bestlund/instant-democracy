import type { ButtonHTMLAttributes, ReactNode } from 'react'

// Shared building blocks. One black primary action per screen, everything
// else white or quiet grey (D1).

export function cx(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(' ')
}

/** Screen layout: fixed header and footer, scrolling content in between. */
export function Screen({
  header,
  footer,
  children,
  overlay,
}: {
  header?: ReactNode
  footer?: ReactNode
  children: ReactNode
  overlay?: ReactNode
}) {
  return (
    <div className="absolute inset-0 flex flex-col bg-canvas">
      {header && <div className="shrink-0 px-5 pt-[calc(var(--safe-top)+8px)]">{header}</div>}
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
      {footer && <div className="shrink-0 px-5 pb-[calc(var(--safe-bottom)+14px)] pt-3">{footer}</div>}
      {overlay}
    </div>
  )
}

export function IconButton({
  label,
  children,
  badge,
  className,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { label: string; badge?: number }) {
  return (
    <button
      type="button"
      aria-label={badge ? `${label}, ${badge} new` : label}
      className={cx(
        'relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-card text-ink border border-line shadow-card transition active:scale-95',
        className,
      )}
      {...rest}
    >
      {children}
      {!!badge && (
        <span className="absolute -right-0.5 -top-0.5 grid h-[20px] min-w-[20px] place-items-center rounded-full border-2 border-canvas bg-ink px-1 text-[11px] font-semibold leading-none text-white">
          {badge}
        </span>
      )}
    </button>
  )
}

export function PrimaryButton({ children, className, ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={cx(
        'flex h-14 w-full items-center justify-center gap-2 rounded-full bg-ink text-[17px] font-medium text-white transition active:scale-[0.98] active:bg-ink-soft',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

export function SecondaryButton({ children, className, ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={cx(
        'flex h-14 w-full items-center justify-center gap-2 rounded-full bg-card text-[17px] font-medium text-ink border border-line shadow-card transition active:scale-[0.98]',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

export function Chip({ children, solid = false }: { children: ReactNode; solid?: boolean }) {
  return (
    <span
      className={cx(
        'inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium',
        solid ? 'bg-ink text-white' : 'border border-line bg-card text-ink',
      )}
    >
      {children}
    </span>
  )
}

export function Segmented<T extends string>({
  value,
  onChange,
  options,
  label,
}: {
  value: T
  onChange: (v: T) => void
  options: { value: T; label: ReactNode }[]
  label: string
}) {
  return (
    <div role="tablist" aria-label={label} className="flex rounded-full bg-fill p-1">
      {options.map((o) => {
        const active = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(o.value)}
            className={cx(
              'flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full text-[15px] font-medium transition',
              active ? 'bg-card text-ink ring-1 ring-line' : 'text-muted',
            )}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

/** Thin bar for progress toward 50 supporters, or a share of the votes. */
export function ProgressBar({
  value,
  max,
  label,
  muted = false,
  className,
}: {
  value: number
  max: number
  label: string
  muted?: boolean
  className?: string
}) {
  const pct = max ? Math.min(100, (value / max) * 100) : 0
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={cx('h-2 overflow-hidden rounded-full bg-fill', className)}
    >
      <div
        className={cx('h-full rounded-full transition-[width] duration-500 ease-out', muted ? 'bg-muted-light' : 'bg-ink')}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}

/** Short message under a field or action when something is missing. */
export function FieldError({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="mt-2 text-[14px] font-medium text-ink">
      {children}
    </p>
  )
}
