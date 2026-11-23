import { useEffect, useState } from 'react'

/**
 * The current time, refreshed every few seconds. Screens that show
 * countdowns or a live vote count use it, so deadlines pass on their own
 * and votes visibly come in after the city is notified (D28).
 */
export function useNow(intervalMs = 2000) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs])
  return now
}
