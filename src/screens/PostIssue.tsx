import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Send } from 'lucide-react'
import { useStore } from '../data/store'
import { GOAL, TOPICS, entityFor } from '../data/city'
import type { Topic } from '../data/types'
import { useToast } from '../components/Toast'
import { TopicIcon } from '../components/Topic'
import { FieldError, IconButton, PrimaryButton, Screen, cx } from '../components/ui'

// Post issue (T1). "+ New" comes straight here (D24). Picking a topic shows
// who will receive the result (D21), so you know where it ends up before
// you post.

const TITLE_MAX = 90
const DESCRIPTION_MAX = 280

const field =
  'w-full rounded-2xl border border-line bg-card px-4 text-[17px] text-ink shadow-card outline-none transition placeholder:text-muted-light focus:ring-2 focus:ring-ink'

export default function PostIssue() {
  const { dispatch } = useStore()
  const navigate = useNavigate()
  const toast = useToast()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [topic, setTopic] = useState<Topic | null>(null)
  const [tried, setTried] = useState(false)

  const titleMissing = title.trim().length < 5
  const topicMissing = !topic

  const submit = () => {
    setTried(true)
    if (titleMissing || topicMissing) return
    const at = Date.now()
    const id = `issue-${at}`
    dispatch({ type: 'post', id, at, title, description, topic })
    navigate(`/issue/${id}`, { replace: true })
    toast(`Posted. It needs ${GOAL - 1} more supporters.`)
  }

  return (
    <Screen
      header={
        <div className="flex items-center justify-between">
          <IconButton label="Back to the city feed" onClick={() => navigate('/')}>
            <ArrowLeft size={20} strokeWidth={1.8} aria-hidden="true" />
          </IconButton>
        </div>
      }
      footer={<PrimaryButton onClick={submit}>Post issue</PrimaryButton>}
    >
      <form
        className="px-5 pb-8"
        onSubmit={(e) => {
          e.preventDefault()
          submit()
        }}
      >
        <h1 className="mt-6 text-[34px] font-bold leading-none tracking-tight">New issue</h1>
        <p className="mt-3 text-[16px] leading-snug text-muted">
          A problem in the city. If {GOAL} people support it within 7 days, the whole city votes on it.
        </p>

        <label htmlFor="title" className="mt-6 block text-[15px] font-semibold">
          What’s the problem?
        </label>
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={TITLE_MAX}
          placeholder="e.g. No bus to Polo II after 22:00"
          autoComplete="off"
          className={cx(field, 'mt-2 h-14')}
        />
        {tried && titleMissing && <FieldError>Give it a short title</FieldError>}

        <label htmlFor="description" className="mt-5 block text-[15px] font-semibold">
          Tell people more <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={DESCRIPTION_MAX}
          rows={4}
          placeholder="Where, when, and who it affects"
          className={cx(field, 'mt-2 resize-none py-3 leading-snug')}
        />
        <p className="mt-1 text-right text-[13px] text-muted">
          {description.length}/{DESCRIPTION_MAX}
        </p>

        <p id="topic-label" className="mt-3 text-[15px] font-semibold">
          Topic
        </p>
        <div role="radiogroup" aria-labelledby="topic-label" className="mt-2 flex flex-wrap gap-2">
          {TOPICS.map((t) => {
            const on = topic === t.id
            return (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setTopic(t.id)}
                className={cx(
                  'flex h-11 items-center gap-2 rounded-full px-4 text-[15px] font-medium transition active:scale-[0.97]',
                  on ? 'bg-ink text-white' : 'border border-line bg-card text-ink shadow-card',
                )}
              >
                <TopicIcon topic={t.id} size={16} />
                {t.label}
              </button>
            )
          })}
        </div>
        {tried && topicMissing && <FieldError>Pick a topic</FieldError>}

        {topic && (
          <p className="mt-4 flex items-start gap-2.5 rounded-2xl bg-fill p-3 text-[14px] leading-snug text-ink">
            <Send size={16} strokeWidth={1.8} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>
              If the city votes on it, the result goes to{' '}
              <span className="font-semibold">{entityFor(topic).name}</span> ({entityFor(topic).about}).
            </span>
          </p>
        )}
      </form>
    </Screen>
  )
}
