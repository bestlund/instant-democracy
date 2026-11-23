import { useNavigate } from 'react-router-dom'
import { ArrowLeft, BellOff, ChartNoAxesColumn, MessageSquareReply, Settings, Vote } from 'lucide-react'
import { useStore } from '../data/store'
import { entityFor, topicLabel } from '../data/city'
import { visibleNotifications } from '../data/selectors'
import type { AppNotification, Issue } from '../data/types'
import { useToast } from '../components/Toast'
import { TopicIcon } from '../components/Topic'
import { IconButton, Screen, cx } from '../components/ui'
import { ago } from '../lib/time'
import { useNow } from '../lib/useNow'

// The bell (D4): one place for everything that pulls you back in. New
// issues in your topics, city votes opening, results and replies (D23).
// Every row opens the issue page, which shows whatever stage it's in now.

function headline(n: AppNotification, issue: Issue) {
  switch (n.kind) {
    case 'new':
      return `New issue in ${topicLabel(issue.topic)}`
    case 'vote':
      return 'City vote open'
    case 'result':
      return `Result sent to ${entityFor(issue.topic).name}`
    case 'reply':
      return `${entityFor(issue.topic).name} replied`
  }
}

function KindIcon({ n, issue }: { n: AppNotification; issue: Issue }) {
  const props = { size: 20, strokeWidth: 1.8, 'aria-hidden': true } as const
  switch (n.kind) {
    case 'new':
      return <TopicIcon topic={issue.topic} size={20} />
    case 'vote':
      return <Vote {...props} />
    case 'result':
      return <ChartNoAxesColumn {...props} />
    case 'reply':
      return <MessageSquareReply {...props} />
  }
}

export default function Notifications() {
  const { state, dispatch } = useStore()
  const navigate = useNavigate()
  const toast = useToast()
  const now = useNow(15_000)

  const sorted = [...visibleNotifications(state)].sort((a, b) => b.at - a.at)
  const fresh = sorted.filter((n) => !n.read)
  const earlier = sorted.filter((n) => n.read)

  const Row = ({ n }: { n: AppNotification }) => {
    const issue = state.issues.find((i) => i.id === n.issueId)
    if (!issue) return null
    return (
      <li>
        <button
          type="button"
          onClick={() => navigate(`/issue/${issue.id}`)}
          className="flex w-full items-start gap-3 rounded-card border border-line bg-card p-4 text-left shadow-card transition active:scale-[0.99]"
        >
          <span
            className={cx(
              'grid h-11 w-11 shrink-0 place-items-center rounded-2xl',
              n.read ? 'bg-fill text-ink' : 'bg-ink text-white',
            )}
          >
            <KindIcon n={n} issue={issue} />
          </span>
          <span className="min-w-0 flex-1">
            <span className={cx('block text-[14px]', n.read ? 'text-muted' : 'font-medium text-ink')}>
              {headline(n, issue)}
            </span>
            <span className={cx('mt-0.5 block text-[16px] leading-snug', !n.read && 'font-semibold')}>
              {issue.title}
            </span>
            <span className="mt-1 block text-[13px] text-muted">{ago(n.at, now)}</span>
          </span>
          {!n.read && <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-ink" aria-label="New" />}
        </button>
      </li>
    )
  }

  return (
    <Screen
      header={
        <div className="flex items-center justify-between gap-2">
          <IconButton label="Back to the city feed" onClick={() => navigate('/')}>
            <ArrowLeft size={20} strokeWidth={1.8} aria-hidden="true" />
          </IconButton>
          <div className="flex items-center gap-1">
            {fresh.length > 0 && (
              <button
                type="button"
                onClick={() => dispatch({ type: 'readNotifications' })}
                className="h-11 rounded-full px-3 text-[15px] font-medium text-ink"
              >
                Mark all as read
              </button>
            )}
            {/* Placeholder (D15): settings aren't designed in this prototype. */}
            <IconButton
              label="Notification settings"
              onClick={() => toast('Settings aren’t part of this prototype')}
            >
              <Settings size={20} strokeWidth={1.8} aria-hidden="true" />
            </IconButton>
          </div>
        </div>
      }
    >
      <div className="px-5 pb-8">
        <h1 className="mb-5 mt-6 text-[34px] font-bold leading-none tracking-tight">Notifications</h1>
        {sorted.length === 0 && (
          <div className="mt-16 flex flex-col items-center text-center text-muted">
            <BellOff size={32} strokeWidth={1.6} aria-hidden="true" />
            <p className="mt-3 text-[16px]">Nothing new. You’re all caught up.</p>
          </div>
        )}
        {fresh.length > 0 && (
          <>
            <h2 className="mb-3 text-[14px] font-medium text-muted">New</h2>
            <ul className="mb-6 flex flex-col gap-3">
              {fresh.map((n) => (
                <Row key={n.id} n={n} />
              ))}
            </ul>
          </>
        )}
        {earlier.length > 0 && (
          <>
            <h2 className="mb-3 text-[14px] font-medium text-muted">Earlier</h2>
            <ul className="flex flex-col gap-3">
              {earlier.map((n) => (
                <Row key={n.id} n={n} />
              ))}
            </ul>
          </>
        )}
      </div>
    </Screen>
  )
}
