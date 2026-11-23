import { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react'
import { createSeed } from './seed'
import { GOAL, SUPPORT_WINDOW, VOTE_WINDOW } from './city'
import { stageOf } from './selectors'
import type { AppNotification, AppState, Choice, Issue, Topic } from './types'

// App state lives in memory and is saved to localStorage, so a tester's
// support and vote survive a page refresh. "Reset demo" restores the seed
// between test sessions. Actions that depend on time carry `at`, so the
// reducer stays pure.

const STORAGE_KEY = 'instant-democracy:v4'
const VERSION = 4

type Action =
  | { type: 'onboard'; topics: Topic[] }
  | { type: 'post'; id: string; at: number; title: string; description: string; topic: Topic }
  | { type: 'toggleSupport'; issueId: string; at: number }
  | { type: 'vote'; issueId: string; choice: Choice; at: number }
  | { type: 'closeVote'; issueId: string; at: number }
  | { type: 'seenIssue'; issueId: string }
  | { type: 'readNotifications' }
  | { type: 'reset' }

function updateIssue(state: AppState, id: string, fn: (i: Issue) => Issue): AppState {
  return { ...state, issues: state.issues.map((i) => (i.id === id ? fn(i) : i)) }
}

function notify(state: AppState, n: Omit<AppNotification, 'id' | 'read'>): AppState {
  const note: AppNotification = { ...n, id: `n-${n.kind}-${n.issueId}-${n.at}`, read: false }
  return { ...state, notifications: [note, ...state.notifications] }
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'onboard':
      return { ...state, onboarded: true, topics: action.topics }

    case 'post': {
      const title = action.title.trim()
      if (!title) return state
      const issue: Issue = {
        id: action.id,
        title,
        description: action.description.trim(),
        topic: action.topic,
        postedBy: 'me',
        postedAt: action.at,
        expiresAt: action.at + SUPPORT_WINDOW,
        // Posting counts as your support.
        supporters: 1,
        supported: true,
      }
      return { ...state, issues: [issue, ...state.issues] }
    }

    case 'toggleSupport': {
      const issue = state.issues.find((i) => i.id === action.issueId)
      if (!issue || issue.postedBy === 'me' || stageOf(issue, action.at) !== 'support') return state
      if (issue.supported) {
        return updateIssue(state, issue.id, (i) => ({ ...i, supported: false, supporters: i.supporters - 1 }))
      }
      const supporters = issue.supporters + 1
      if (supporters < GOAL) {
        return updateIssue(state, issue.id, (i) => ({ ...i, supported: true, supporters }))
      }
      // 50 reached: the city vote opens and everyone is notified.
      const opened = updateIssue(state, issue.id, (i) => ({
        ...i,
        supported: true,
        supporters,
        vote: {
          openedAt: action.at,
          closesAt: action.at + VOTE_WINDOW,
          others: i.demo?.votes ?? { agree: 300, disagree: 120 },
        },
      }))
      return notify(opened, { kind: 'vote', issueId: issue.id, at: action.at })
    }

    case 'vote': {
      const issue = state.issues.find((i) => i.id === action.issueId)
      // One vote per person, and it can't be changed (D20).
      if (!issue?.vote || issue.vote.mine || stageOf(issue, action.at) !== 'voting') return state
      return updateIssue(state, issue.id, (i) => ({ ...i, vote: { ...i.vote!, mine: action.choice } }))
    }

    case 'closeVote': {
      // Facilitator control (D27): stands in for the three days a vote is open.
      const issue = state.issues.find((i) => i.id === action.issueId)
      if (!issue?.vote || issue.result) return state
      const reply = issue.demo ? { at: action.at + 1, text: issue.demo.reply } : undefined
      let next = updateIssue(state, issue.id, (i) => ({
        ...i,
        vote: { ...i.vote!, closesAt: action.at },
        result: { sentAt: action.at, reply },
      }))
      next = notify(next, { kind: 'result', issueId: issue.id, at: action.at })
      if (reply) next = notify(next, { kind: 'reply', issueId: issue.id, at: reply.at })
      return next
    }

    case 'seenIssue':
      return {
        ...state,
        notifications: state.notifications.map((n) => (n.issueId === action.issueId ? { ...n, read: true } : n)),
      }

    case 'readNotifications':
      return { ...state, notifications: state.notifications.map((n) => ({ ...n, read: true })) }

    case 'reset':
      return createSeed()
  }
}

function load(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const saved = JSON.parse(raw) as AppState
      if (saved.version === VERSION) return saved
    }
  } catch {
    // Private mode or blocked storage: fall back to fresh data.
  }
  return createSeed()
}

const StoreContext = createContext<{ state: AppState; dispatch: React.Dispatch<Action> } | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, load)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignore: the prototype still works, it just won't remember.
    }
  }, [state])
  return <StoreContext.Provider value={{ state, dispatch }}>{children}</StoreContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
