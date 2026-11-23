import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, MapPin, Plus, UserRound } from 'lucide-react'
import { useStore } from '../data/store'
import { closedIssues, openIssues, unreadCount } from '../data/selectors'
import { useToast } from '../components/Toast'
import { IssueCard } from '../components/IssueCard'
import { IconButton, PrimaryButton, Screen, Segmented } from '../components/ui'
import { useNow } from '../lib/useNow'

// City feed (replaces "Your groups"): every issue in the city you're in
// (D17). Open holds issues gathering support and open city votes; Closed
// holds decided and expired ones (D25). "+ New" goes straight to posting
// an issue, because that's the only thing to create now (D24).

type Tab = 'open' | 'closed'

// Remember the tab while the app is open, so coming back from an issue
// doesn't jump you to Open.
let lastTab: Tab = 'open'

export default function Home() {
  const { state } = useStore()
  const navigate = useNavigate()
  const toast = useToast()
  const now = useNow()
  const [tab, setTabState] = useState<Tab>(lastTab)
  const setTab = (t: Tab) => {
    lastTab = t
    setTabState(t)
  }

  const open = openIssues(state, now)
  const closed = closedIssues(state, now)
  const list = tab === 'open' ? open : closed

  return (
    <Screen
      header={
        <div className="flex items-center justify-between gap-3">
          <h1 className="flex min-w-0 items-center gap-1.5 text-[34px] font-bold leading-none tracking-tight">
            <MapPin size={28} strokeWidth={2.2} className="shrink-0" aria-hidden="true" />
            <span className="truncate">{state.city}</span>
          </h1>
          <div className="flex gap-2">
            {/* Placeholder (D15): profile isn't designed in this prototype. */}
            <IconButton label="Profile" onClick={() => toast('Profile isn’t part of this prototype')}>
              <UserRound size={20} strokeWidth={1.8} aria-hidden="true" />
            </IconButton>
            <IconButton label="Notifications" badge={unreadCount(state)} onClick={() => navigate('/notifications')}>
              <Bell size={20} strokeWidth={1.8} aria-hidden="true" />
            </IconButton>
          </div>
        </div>
      }
      footer={
        <PrimaryButton onClick={() => navigate('/new')}>
          <Plus size={20} strokeWidth={2} aria-hidden="true" />
          New
        </PrimaryButton>
      }
    >
      <div className="px-5 pb-6 pt-5">
        <Segmented
          label="Show"
          value={tab}
          onChange={setTab}
          options={[
            { value: 'open', label: <>Open <span className="text-muted">{open.length}</span></> },
            { value: 'closed', label: <>Closed <span className="text-muted">{closed.length}</span></> },
          ]}
        />

        <ul className="mt-4 flex flex-col gap-3">
          {list.map((issue) => (
            <li key={issue.id}>
              <IssueCard issue={issue} now={now} onOpen={() => navigate(`/issue/${issue.id}`)} />
            </li>
          ))}
          {list.length === 0 && (
            <li className="rounded-card border border-line bg-card p-6 text-center shadow-card">
              <p className="text-[17px] font-semibold">
                {tab === 'open' ? 'Nothing open right now' : 'Nothing closed yet'}
              </p>
              <p className="mt-1 text-[15px] text-muted">
                {tab === 'open'
                  ? 'Something bothering you? Post it with + New.'
                  : 'Decided and expired issues show up here.'}
              </p>
            </li>
          )}
        </ul>
      </div>
    </Screen>
  )
}
