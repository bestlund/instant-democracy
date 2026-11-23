import { GOAL } from './city'
import type { AppNotification, AppState, Issue, Stage } from './types'

// Read-only helpers that derive what screens show from the app state.
// Everything that depends on time takes `now`, so screens can re-render
// with a ticking clock (useNow) and deadlines pass on their own.

export function stageOf(issue: Issue, now: number): Stage {
  if (issue.result) return 'decided'
  if (issue.vote) return 'voting'
  return issue.expiresAt > now ? 'support' : 'expired'
}

/** Time constant for votes arriving after the city is notified (~95% after 3 min). */
const RAMP = 60 * 1000

/**
 * City vote totals, including your vote.
 *
 * Right after a vote opens, the other residents' votes come in over the
 * first few minutes instead of all at once (D28). A vote that opened long
 * ago, or has closed, shows its full numbers.
 */
export function voteCounts(issue: Issue, now: number) {
  const vote = issue.vote
  if (!vote) return { agree: 0, disagree: 0, total: 0 }
  const p = issue.result ? 1 : 1 - Math.exp(-Math.max(0, now - vote.openedAt) / RAMP)
  const agree = Math.round(vote.others.agree * p) + (vote.mine === 'agree' ? 1 : 0)
  const disagree = Math.round(vote.others.disagree * p) + (vote.mine === 'disagree' ? 1 : 0)
  return { agree, disagree, total: agree + disagree }
}

export function percent(part: number, total: number) {
  return total ? Math.round((part / total) * 100) : 0
}

/** "81% agree" or "62% disagree": whichever side won. */
export function outcome(agree: number, disagree: number) {
  const total = agree + disagree
  return agree >= disagree ? `${percent(agree, total)}% agree` : `${percent(disagree, total)}% disagree`
}

export function needsYou(issue: Issue, now: number) {
  return stageOf(issue, now) === 'voting' && !issue.vote?.mine
}

/** The deadline that matters in the current stage. */
export function deadlineOf(issue: Issue, now: number) {
  const stage = stageOf(issue, now)
  if (stage === 'voting') return issue.vote!.closesAt
  if (stage === 'support') return issue.expiresAt
  return undefined
}

/**
 * Open issues (D9): the ones that need your vote first, then whatever
 * closes soonest, then the newest.
 */
export function openIssues(state: AppState, now: number) {
  return state.issues
    .filter((i) => {
      const s = stageOf(i, now)
      return s === 'support' || s === 'voting'
    })
    .sort(
      (a, b) =>
        Number(needsYou(b, now)) - Number(needsYou(a, now)) ||
        (deadlineOf(a, now) ?? Infinity) - (deadlineOf(b, now) ?? Infinity) ||
        b.postedAt - a.postedAt,
    )
}

/** When a closed issue was closed: the vote's end, or when it expired. */
export function closedAt(issue: Issue) {
  return issue.result?.sentAt ?? issue.expiresAt
}

/** Decided and expired issues, most recently closed first. */
export function closedIssues(state: AppState, now: number) {
  return state.issues
    .filter((i) => {
      const s = stageOf(i, now)
      return s === 'decided' || s === 'expired'
    })
    .sort((a, b) => closedAt(b) - closedAt(a))
}

export function supportersLeft(issue: Issue) {
  return Math.max(0, GOAL - issue.supporters)
}

export function isMine(issue: Issue) {
  return issue.postedBy === 'me'
}

/**
 * Notifications you get (D23): new issues only in the topics you picked,
 * but votes and results reach everyone in the city.
 */
export function visibleNotifications(state: AppState) {
  return state.notifications.filter((n: AppNotification) => {
    if (n.kind !== 'new') return true
    const issue = state.issues.find((i) => i.id === n.issueId)
    return !!issue && state.topics.includes(issue.topic)
  })
}

export function unreadCount(state: AppState) {
  return visibleNotifications(state).filter((n) => !n.read).length
}
