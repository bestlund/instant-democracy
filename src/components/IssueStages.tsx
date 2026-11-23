import { Ban, Check, CircleCheck, Clock, Lock, Send, Vote, X } from 'lucide-react'
import { GOAL, SUPPORT_WINDOW, entityFor } from '../data/city'
import { isMine, percent, supportersLeft, voteCounts } from '../data/selectors'
import type { Choice, Issue, Stage } from '../data/types'
import { deadline, isUrgent, shortDate, until, when } from '../lib/time'
import { Chip, ProgressBar, cx } from './ui'

// The parts of the issue page, one per stage (D18). Each stage has its own
// look so "supporting" an issue can't be mistaken for voting on it (D19).

const DAYS = SUPPORT_WINDOW / (24 * 60 * 60 * 1000)

function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <section className={cx('rounded-card border border-line bg-card p-4 shadow-card', className)}>{children}</section>
}

/** Where the result goes. Shown before the vote, not only after (D21). */
function Recipient({ issue, children }: { issue: Issue; children: React.ReactNode }) {
  return (
    <p className="mt-4 flex items-start gap-2.5 border-t border-line pt-3 text-[14px] leading-snug text-ink">
      <Send size={16} strokeWidth={1.8} className="mt-0.5 shrink-0" aria-hidden="true" />
      <span>
        {children} <span className="font-semibold">{entityFor(issue.topic).name}</span> (
        {entityFor(issue.topic).about}).
      </span>
    </p>
  )
}

function DeadlineChip({ at, verb, now, solid }: { at: number; verb: string; now: number; solid?: boolean }) {
  // Countdown only in the last 24 hours (D8), otherwise just the day.
  return isUrgent(at, now) ? (
    <Chip solid={solid}>
      <Clock size={14} strokeWidth={2} aria-hidden="true" />
      {deadline(at, verb, now)}
    </Chip>
  ) : (
    <span className="text-[14px] text-muted">{deadline(at, verb, now)}</span>
  )
}

// ---------------------------------------------------------------------------

type StepState = 'done' | 'current' | 'todo' | 'failed'

/** Support, City vote, Result: where this issue is in its life. */
export function StageTrack({ stage }: { stage: Stage }) {
  const states: StepState[] =
    stage === 'support'
      ? ['current', 'todo', 'todo']
      : stage === 'voting'
        ? ['done', 'current', 'todo']
        : stage === 'decided'
          ? ['done', 'done', 'done']
          : ['failed', 'todo', 'todo']
  const labels = [stage === 'expired' ? 'Expired' : 'Support', 'City vote', 'Result']

  return (
    <ol className="flex items-center gap-2" aria-label="Stages">
      {labels.map((label, i) => {
        const s = states[i]
        return (
          <li key={label} className="flex min-w-0 flex-1 items-center gap-2 last:flex-none">
            <span
              className={cx(
                'grid h-6 w-6 shrink-0 place-items-center rounded-full text-[12px] font-semibold',
                s === 'done' || s === 'current' ? 'bg-ink text-white' : '',
                s === 'todo' && 'border border-line bg-card text-muted',
                s === 'failed' && 'border-[1.5px] border-ink bg-card text-ink',
              )}
              aria-hidden="true"
            >
              {s === 'done' ? (
                <Check size={14} strokeWidth={2.6} />
              ) : s === 'failed' ? (
                <X size={14} strokeWidth={2.6} />
              ) : (
                i + 1
              )}
            </span>
            <span
              className={cx(
                'shrink-0 text-[13px]',
                s === 'current' || s === 'failed' ? 'font-semibold text-ink' : s === 'done' ? 'text-ink' : 'text-muted',
              )}
            >
              <span className="sr-only">
                {s === 'done' ? 'Done: ' : s === 'current' ? 'Now: ' : s === 'failed' ? '' : 'Later: '}
              </span>
              {label}
            </span>
            {i < labels.length - 1 && <span className="h-px min-w-3 flex-1 bg-line" aria-hidden="true" />}
          </li>
        )
      })}
    </ol>
  )
}

// ---------------------------------------------------------------------------

export function SupportPanel({ issue, now, reached }: { issue: Issue; now: number; reached?: boolean }) {
  const count = reached ? GOAL : issue.supporters
  const left = supportersLeft(issue)
  return (
    <Card>
      <div className="flex items-start justify-between gap-3">
        <p className="flex items-baseline gap-2">
          <span className="text-[40px] font-bold leading-none tabular-nums tracking-tight">{count}</span>
          <span className="text-[16px] text-muted">of {GOAL} supporters</span>
        </p>
        {!reached && <DeadlineChip at={issue.expiresAt} verb="Expires" now={now} />}
      </div>
      <ProgressBar className="mt-3" value={count} max={GOAL} label="Supporters" />

      <p className="mt-3 text-[15px] leading-snug text-ink" aria-live="polite">
        {reached ? (
          <span className="font-semibold">{GOAL} reached. Opening the city vote…</span>
        ) : (
          <>
            <span className="font-semibold">
              {left} more {left === 1 ? 'supporter' : 'supporters'} needed.
            </span>{' '}
            At {GOAL}, the whole city is notified and votes on it.
          </>
        )}
      </p>
      {isMine(issue) && !reached && (
        <p className="mt-2 text-[14px] text-muted">You posted this, so your support is already counted.</p>
      )}
      <Recipient issue={issue}>If the city votes on it, the result goes to</Recipient>
    </Card>
  )
}

// ---------------------------------------------------------------------------

export function VotePanel({
  issue,
  now,
  choice,
  onChoose,
}: {
  issue: Issue
  now: number
  choice: Choice | null
  onChoose: (c: Choice) => void
}) {
  const vote = issue.vote!
  const { total } = voteCounts(issue, now)
  const closes = until(vote.closesAt, now)

  if (vote.mine) {
    // After voting: confirm it's private and hide the split until it closes (D12, D20).
    return (
      <Card>
        <div className="flex items-center justify-between gap-2">
          <Chip>
            <Vote size={15} strokeWidth={1.9} aria-hidden="true" />
            City vote open
          </Chip>
          <DeadlineChip at={vote.closesAt} verb="Closes" now={now} />
        </div>
        <div className="mt-5 flex flex-col items-center text-center">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-ink text-white">
            <Lock size={24} strokeWidth={1.9} aria-hidden="true" />
          </span>
          <h2 className="mt-3 text-[22px] font-semibold">Your vote is private</h2>
          <p className="mt-1 text-[15px] leading-snug text-muted">
            You voted <span className="font-medium text-ink">{vote.mine === 'agree' ? 'Agree' : 'Disagree'}</span>.
            Only you can see that. Everyone else sees the totals.
          </p>
          <p className="mt-4 text-[15px]">
            <span className="font-semibold tabular-nums">{total}</span> votes so far
          </p>
          <p className="mt-1 text-[14px] text-muted">The result is shown when the vote closes.</p>
        </div>
        <Recipient issue={issue}>When it closes {closes}, the result goes to</Recipient>
      </Card>
    )
  }

  return (
    <Card>
      <div className="flex items-center justify-between gap-2">
        <Chip solid>
          <Vote size={15} strokeWidth={1.9} aria-hidden="true" />
          City vote open
        </Chip>
        <DeadlineChip at={vote.closesAt} verb="Closes" now={now} />
      </div>
      <h2 className="mt-4 text-[20px] font-semibold leading-snug">Do you agree with this issue?</h2>
      <p className="mt-1 text-[14px] text-muted">
        It got {GOAL} supporters, so now the whole city decides.
      </p>

      <div role="radiogroup" aria-label="Your vote" className="mt-4 flex flex-col gap-2">
        {(['agree', 'disagree'] as Choice[]).map((c) => {
          const selected = choice === c
          return (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChoose(c)}
              className={cx(
                'flex min-h-[52px] items-center gap-3 rounded-2xl px-4 text-left text-[17px] transition',
                selected ? 'bg-fill font-medium ring-2 ring-ink' : 'ring-1 ring-line',
              )}
            >
              <span
                className={cx(
                  'grid h-5 w-5 shrink-0 place-items-center rounded-full border-2',
                  selected ? 'border-ink bg-ink' : 'border-muted-light',
                )}
                aria-hidden="true"
              >
                {selected && <span className="h-2 w-2 rounded-full bg-white" />}
              </span>
              {c === 'agree' ? 'Agree' : 'Disagree'}
            </button>
          )
        })}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 text-[14px]">
        <span className="flex items-center gap-1.5 text-muted">
          <Lock size={15} strokeWidth={1.9} aria-hidden="true" />
          Your vote is private
        </span>
        <span>
          <span className="font-semibold tabular-nums">{total}</span>{' '}
          <span className="text-muted">votes so far</span>
        </span>
      </div>
      <Recipient issue={issue}>When it closes {closes}, the result goes to</Recipient>
    </Card>
  )
}

// ---------------------------------------------------------------------------

export function ResultPanel({ issue, now }: { issue: Issue; now: number }) {
  const { agree, disagree, total } = voteCounts(issue, now)
  const result = issue.result!
  const entity = entityFor(issue.topic)
  const mine = issue.vote?.mine
  const rows: { c: Choice; label: string; n: number }[] = [
    { c: 'agree', label: 'Agree', n: agree },
    { c: 'disagree', label: 'Disagree', n: disagree },
  ]
  const winner: Choice = agree >= disagree ? 'agree' : 'disagree'

  return (
    <div className="flex flex-col gap-3">
      <Card>
        <div className="flex items-center justify-between gap-2">
          <Chip>
            <CircleCheck size={15} strokeWidth={1.9} aria-hidden="true" />
            City vote closed
          </Chip>
          <span className="text-[14px] text-muted">{shortDate(issue.vote!.closesAt)}</span>
        </div>
        <p className="mt-4 flex items-baseline gap-2">
          <span className="text-[40px] font-bold leading-none tabular-nums tracking-tight">
            {percent(winner === 'agree' ? agree : disagree, total)}%
          </span>
          <span className="text-[17px] text-ink">{winner}</span>
        </p>
        <ul className="mt-4 flex flex-col gap-3">
          {rows.map((r) => (
            <li key={r.c}>
              <div className="flex items-baseline justify-between gap-3 text-[15px]">
                <span className={cx('flex items-center gap-1.5', r.c === winner && 'font-semibold')}>
                  {r.label}
                  {mine === r.c && <span className="font-normal text-muted">(your vote)</span>}
                </span>
                <span className="tabular-nums text-muted">
                  {r.n} <span className="text-ink">{percent(r.n, total)}%</span>
                </span>
              </div>
              <ProgressBar
                className="mt-1.5"
                value={r.n}
                max={total}
                label={`${r.label}: ${percent(r.n, total)}%`}
                muted={r.c !== winner}
              />
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[14px] text-muted">{total} votes in total. Every vote was private.</p>
      </Card>

      <Card>
        <div className="flex items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ink text-white">
            <Send size={20} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 className="text-[18px] font-semibold leading-tight">Sent to {entity.name}</h2>
            <p className="mt-0.5 text-[14px] leading-snug text-muted">
              {entity.about}. Sent automatically {when(result.sentAt, now)}, with the issue and the result.
            </p>
          </div>
        </div>
        <div className="mt-4 border-t border-line pt-3">
          {result.reply ? (
            <>
              <p className="text-[14px] text-muted">
                <span className="font-semibold text-ink">{entity.name} replied</span> {when(result.reply.at, now)}
              </p>
              <blockquote className="mt-2 rounded-2xl bg-fill p-3 text-[16px] leading-snug">
                {result.reply.text}
              </blockquote>
            </>
          ) : (
            <p className="text-[14px] leading-snug text-muted">
              No reply from {entity.name} yet. You’ll get a notification when they answer.
            </p>
          )}
        </div>
      </Card>
    </div>
  )
}

// ---------------------------------------------------------------------------

export function ExpiredPanel({ issue }: { issue: Issue }) {
  // Says why it expired, so the poster isn't left guessing (D22, T8).
  return (
    <Card>
      <div className="flex items-center justify-between gap-2">
        <Chip>
          <Clock size={15} strokeWidth={1.9} aria-hidden="true" />
          Expired
        </Chip>
        <span className="text-[14px] text-muted">{shortDate(issue.expiresAt)}</span>
      </div>
      <p className="mt-4 flex items-baseline gap-2">
        <span className="text-[40px] font-bold leading-none tabular-nums tracking-tight">{issue.supporters}</span>
        <span className="text-[16px] text-muted">of {GOAL} supporters</span>
      </p>
      <ProgressBar className="mt-3" value={issue.supporters} max={GOAL} label="Supporters" muted />
      <p className="mt-3 text-[15px] leading-snug text-ink">
        <span className="font-semibold">It didn’t reach {GOAL} supporters in time.</span> Issues have {DAYS} days to
        get {GOAL}, so there was no city vote.
      </p>
      <p className="mt-4 flex items-start gap-2.5 border-t border-line pt-3 text-[14px] leading-snug text-muted">
        <Ban size={16} strokeWidth={1.8} className="mt-0.5 shrink-0" aria-hidden="true" />
        Nothing was sent to {entityFor(issue.topic).name}.
      </p>
    </Card>
  )
}
