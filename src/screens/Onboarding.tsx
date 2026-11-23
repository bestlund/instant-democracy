import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, MapPin } from 'lucide-react'
import { useStore } from '../data/store'
import { GOAL, TOPICS } from '../data/city'
import type { Topic } from '../data/types'
import { TopicIcon } from '../components/Topic'
import { PrimaryButton, Screen, cx } from '../components/ui'

// Onboarding (T0): confirm the city from your location (faked as Coimbra)
// and pick topics. Topics only decide which new issues notify you; city
// votes reach everyone (D23). Three lines explain the idea before the feed,
// so the stages on the issue page aren't a surprise (D18).

const STEPS = [
  'Someone posts a local problem.',
  `If ${GOAL} people support it in time, the whole city votes on it, privately.`,
  'The result goes straight to whoever can fix it.',
]

export default function Onboarding() {
  const { state, dispatch } = useStore()
  const navigate = useNavigate()
  const [topics, setTopics] = useState<Topic[]>(state.topics)

  const toggle = (t: Topic) => setTopics((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]))

  return (
    <Screen
      footer={
        <PrimaryButton
          onClick={() => {
            dispatch({ type: 'onboard', topics })
            navigate('/', { replace: true })
          }}
        >
          Continue
        </PrimaryButton>
      }
    >
      <div className="px-5 pb-6 pt-[calc(var(--safe-top)+20px)]">
        <p className="text-[15px] font-medium text-muted">Welcome to Instant Democracy</p>
        <h1 className="mt-2 flex items-center gap-2 text-[34px] font-bold leading-none tracking-tight">
          <MapPin size={30} strokeWidth={2.2} aria-hidden="true" />
          You’re in {state.city}
        </h1>
        <p className="mt-3 text-[16px] leading-snug text-muted">
          Based on your location. You’ll see the issues and city votes for {state.city}.
        </p>

        <ol className="mt-6 flex flex-col gap-3 rounded-card border border-line bg-card p-4 shadow-card">
          {STEPS.map((s, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink text-[14px] font-semibold text-white">
                {i + 1}
              </span>
              <span className="pt-0.5 text-[16px] leading-snug">{s}</span>
            </li>
          ))}
        </ol>

        <h2 className="mt-8 text-[20px] font-semibold">What do you care about?</h2>
        <p className="mt-1 text-[15px] leading-snug text-muted">
          We’ll tell you about new issues in these topics. City votes reach everyone.
        </p>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Topics">
          {TOPICS.map((t) => {
            const on = topics.includes(t.id)
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(t.id)}
                className={cx(
                  'flex h-12 items-center gap-2 rounded-full px-4 text-[16px] font-medium transition active:scale-[0.97]',
                  on ? 'bg-ink text-white' : 'border border-line bg-card text-ink shadow-card',
                )}
              >
                {on ? <Check size={16} strokeWidth={2.4} aria-hidden="true" /> : <TopicIcon topic={t.id} size={16} />}
                {t.label}
              </button>
            )
          })}
        </div>
      </div>
    </Screen>
  )
}
