const MIN = 60 * 1000
const HOUR = 60 * MIN
const DAY = 24 * HOUR

const weekday = new Intl.DateTimeFormat('en-GB', { weekday: 'short' })
const clock = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' })
const dayMonth = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' })

/**
 * Deadline label (D8): a countdown only when less than 24 hours are left,
 * otherwise the day. "Closes in 3h" creates urgency only when it's real.
 * `verb` is "Closes" for a city vote and "Expires" while gathering support.
 */
export function deadline(at: number, verb: string, now = Date.now()) {
  const left = at - now
  if (left <= 0) return verb === 'Expires' ? 'Expired' : 'Closed'
  if (left < HOUR) return `${verb} in ${Math.max(1, Math.round(left / MIN))} min`
  if (left < DAY) return `${verb} in ${Math.round(left / HOUR)}h`
  // Within the week the weekday is enough; further out it would be ambiguous.
  if (left < 6 * DAY) return `${verb} ${weekday.format(at)}`
  return `${verb} ${dayMonth.format(at)}`
}

/** "in 3h", "on Wed" or "on 29 Nov", to use inside a sentence. */
export function until(at: number, now = Date.now()) {
  const label = deadline(at, 'x', now)
  if (!label.startsWith('x ')) return 'now'
  const rest = label.slice(2)
  return rest.startsWith('in ') ? rest : `on ${rest}`
}

export function isUrgent(at: number, now = Date.now()) {
  const left = at - now
  return left > 0 && left < DAY
}

/** Relative time for notifications and lists. */
export function ago(t: number, now = Date.now()) {
  const d = now - t
  if (d < MIN) return 'Just now'
  if (d < HOUR) return `${Math.round(d / MIN)} min ago`
  if (d < DAY) return `${Math.round(d / HOUR)}h ago`
  if (d < 7 * DAY) return `${Math.round(d / DAY)}d ago`
  return dayMonth.format(t)
}

/** "today at 14:02", "yesterday at 09:10" or "on 18 Nov". */
export function when(t: number, now = Date.now()) {
  const a = new Date(t)
  const sameDay = (x: Date, y: Date) =>
    x.getFullYear() === y.getFullYear() && x.getMonth() === y.getMonth() && x.getDate() === y.getDate()
  if (sameDay(a, new Date(now))) return `today at ${clock.format(t)}`
  if (sameDay(a, new Date(now - DAY))) return `yesterday at ${clock.format(t)}`
  return `on ${dayMonth.format(t)}`
}

export function shortDate(t: number) {
  return dayMonth.format(t)
}
