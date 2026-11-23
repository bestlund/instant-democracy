import { Ban, ChevronRight, Clock, Send, Vote } from 'lucide-react'
import { GOAL, entityFor } from '../data/city'
import { deadlineOf, isMine, outcome, stageOf, voteCounts } from '../data/selectors'
import type { Issue } from '../data/types'
import { deadline, isUrgent } from '../lib/time'
import { TopicChip } from './Topic'
import { Chip, ProgressBar } from './ui'

// One card per issue on the feed. Each stage looks different at a glance
// (D19): a progress bar while gathering support, a "City vote open" chip
// while the city votes, and who it was sent to once it's closed.

export function IssueCard({ issue, now, onOpen }: { issue: Issue; now: number; onOpen: () => void }) {
  const stage = stageOf(issue, now)
  const due = deadlineOf(issue, now)
  // Countdown only in the last 24 hours (D8).
  const urgent = due !== undefined && isUrgent(due, now)
  const voted = !!issue.vote?.mine

  return (
    <button
      type="button"
      onClick={onOpen}
      className="w-full rounded-card border border-line bg-card p-4 text-left shadow-card transition active:scale-[0.99]"
    >
      <div className="flex items-center justify-between gap-2">
        <TopicChip topic={issue.topic} />
        <span className="flex items-center gap-1.5">
          {urgent && (
            <Chip solid={stage === 'voting' && !voted}>
              <Clock size={14} strokeWidth={2} aria-hidden="true" />
              {deadline(due!, stage === 'voting' ? 'Closes' : 'Expires', now)}
            </Chip>
          )}
          <ChevronRight size={20} className="text-muted-light" aria-hidden="true" />
        </span>
      </div>

      <h3 className="mt-3 text-[19px] font-semibold leading-tight">{issue.title}</h3>

      {stage === 'support' && (
        <>
          <ProgressBar className="mt-3" value={issue.supporters} max={GOAL} label="Supporters" />
          <p className="mt-1.5 text-[14px] text-muted">
            {issue.supporters} of {GOAL} supporters
            {isMine(issue) ? (
              <>, posted by you</>
            ) : (
              issue.supported && <>, including you</>
            )}
          </p>
        </>
      )}

      {stage === 'voting' && (
        <div className="mt-3 flex items-center gap-2.5">
          <Chip solid={!voted}>
            <Vote size={15} strokeWidth={1.9} aria-hidden="true" />
            City vote open
          </Chip>
          <span className="text-[14px] text-muted">
            {voteCounts(issue, now).total} votes
            {voted ? ', including yours' : ''}
          </span>
        </div>
      )}

      {stage === 'decided' && <DecidedSummary issue={issue} now={now} />}

      {stage === 'expired' && (
        <>
          <p className="mt-1 text-[15px] text-ink">
            Expired at {issue.supporters} of {GOAL} supporters
          </p>
          <div className="mt-3 flex items-center gap-2 border-t border-line pt-3 text-[14px] text-muted">
            <Ban size={16} strokeWidth={1.8} aria-hidden="true" />
            Nothing was sent
          </div>
        </>
      )}
    </button>
  )
}

function DecidedSummary({ issue, now }: { issue: Issue; now: number }) {
  const { agree, disagree, total } = voteCounts(issue, now)
  const entity = entityFor(issue.topic)
  return (
    <>
      <p className="mt-1 text-[15px] text-ink">
        {outcome(agree, disagree)}, {total} votes
      </p>
      <div className="mt-3 flex items-center gap-2 border-t border-line pt-3 text-[14px]">
        <Send size={16} strokeWidth={1.8} aria-hidden="true" />
        <span className="flex-1">
          Sent to <span className="font-medium">{entity.name}</span>
        </span>
        <span className={issue.result?.reply ? 'font-medium text-ink' : 'text-muted'}>
          {issue.result?.reply ? 'Replied' : 'No reply yet'}
        </span>
      </div>
    </>
  )
}
