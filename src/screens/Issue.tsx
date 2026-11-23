import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Flag, ThumbsUp, Vote } from 'lucide-react'
import { useStore } from '../data/store'
import { GOAL } from '../data/city'
import { isMine, stageOf } from '../data/selectors'
import type { Choice } from '../data/types'
import { useToast } from '../components/Toast'
import { TopicChip } from '../components/Topic'
import { ExpiredPanel, ResultPanel, StageTrack, SupportPanel, VotePanel } from '../components/IssueStages'
import { FieldError, IconButton, PrimaryButton, Screen, SecondaryButton } from '../components/ui'
import { ago } from '../lib/time'
import { useNow } from '../lib/useNow'

// Issue page (D18): one page that changes with the stage, so when an issue
// reaches 50 the tester watches it turn into a city vote right here, and a
// notification always opens whatever stage the issue is in now.
// The main action sits in the footer, within reach of one thumb (D26).

/** How long "50 reached" stays on screen before the city vote appears. */
const REACHED_MS = 1800

export default function IssueScreen() {
  const { issueId } = useParams()
  const { state, dispatch } = useStore()
  const navigate = useNavigate()
  const toast = useToast()
  const now = useNow(1000)
  const [choice, setChoice] = useState<Choice | null>(null)
  const [voteError, setVoteError] = useState(false)
  const [reached, setReached] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  const issue = state.issues.find((i) => i.id === issueId)

  // Opening an issue marks its notifications as read.
  useEffect(() => {
    if (issueId) dispatch({ type: 'seenIssue', issueId })
  }, [issueId, dispatch])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  if (!issue) return <Navigate to="/" replace />

  const stage = stageOf(issue, now)
  // While "50 reached" is on screen, keep showing the support stage.
  const shown = reached ? 'support' : stage

  const back = () => {
    // Go back to where you came from (feed or notifications), or the feed.
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0
    if (idx > 0) navigate(-1)
    else navigate('/')
  }

  const support = () => {
    const willReach = !issue.supported && issue.supporters + 1 >= GOAL
    dispatch({ type: 'toggleSupport', issueId: issue.id, at: Date.now() })
    if (willReach) {
      setReached(true)
      toast(`${GOAL} supporters! The whole city has been notified.`)
      timer.current = window.setTimeout(() => setReached(false), REACHED_MS)
    }
  }

  const vote = () => {
    if (!choice) {
      setVoteError(true)
      return
    }
    dispatch({ type: 'vote', issueId: issue.id, choice, at: Date.now() })
  }

  let footer: React.ReactNode = null
  if (shown === 'support' && !isMine(issue)) {
    footer = issue.supported ? (
      <SecondaryButton aria-pressed="true" onClick={support} disabled={reached}>
        <Check size={20} strokeWidth={2.2} aria-hidden="true" />
        You support this
      </SecondaryButton>
    ) : (
      <PrimaryButton aria-pressed="false" onClick={support}>
        <ThumbsUp size={20} strokeWidth={2} aria-hidden="true" />
        Support
      </PrimaryButton>
    )
  } else if (shown === 'voting' && !issue.vote?.mine) {
    footer = (
      <div>
        {voteError && !choice && (
          <div className="-mt-1 mb-2 text-center">
            <FieldError>Pick Agree or Disagree first</FieldError>
          </div>
        )}
        <PrimaryButton onClick={vote}>
          <Vote size={20} strokeWidth={2} aria-hidden="true" />
          Vote
        </PrimaryButton>
      </div>
    )
  }

  return (
    <Screen
      header={
        <div className="flex items-center justify-between">
          <IconButton label="Back" onClick={back}>
            <ArrowLeft size={20} strokeWidth={1.8} aria-hidden="true" />
          </IconButton>
          {/* Placeholder (D15): reporting abuse isn't designed in this prototype. */}
          <IconButton label="Report this issue" onClick={() => toast('Reporting isn’t part of this prototype')}>
            <Flag size={19} strokeWidth={1.8} aria-hidden="true" />
          </IconButton>
        </div>
      }
      footer={footer}
    >
      <article className="px-5 pb-8">
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
          <TopicChip topic={issue.topic} />
          <span className="text-[14px] text-muted">
            Posted by {isMine(issue) ? 'you' : issue.postedBy}, {ago(issue.postedAt, now).replace('Just now', 'just now')}
          </span>
        </div>
        <h1 className="mt-3 text-[26px] font-bold leading-[1.15] tracking-tight">{issue.title}</h1>
        {issue.description && <p className="mt-2 text-[16px] leading-relaxed text-ink">{issue.description}</p>}

        <div className="mt-6">
          <StageTrack stage={shown} />
        </div>

        <div className="mt-4">
          {shown === 'support' && <SupportPanel issue={issue} now={now} reached={reached} />}
          {shown === 'voting' && (
            <VotePanel
              issue={issue}
              now={now}
              choice={choice}
              onChoose={(c) => {
                setChoice(c)
                setVoteError(false)
              }}
            />
          )}
          {shown === 'decided' && <ResultPanel issue={issue} now={now} />}
          {shown === 'expired' && <ExpiredPanel issue={issue} />}
        </div>
      </article>
    </Screen>
  )
}
