import type { EntityId, Topic } from './types'

// The rules of the concept, in one place.

/** Supporters an issue needs before the whole city votes on it. */
export const GOAL = 50

const DAY = 24 * 60 * 60 * 1000

/** Time an issue has to reach 50 supporters before it expires. */
export const SUPPORT_WINDOW = 7 * DAY

/** How long a city vote stays open. */
export const VOTE_WINDOW = 3 * DAY

export const TOPICS: { id: Topic; label: string }[] = [
  { id: 'transport', label: 'Transport' },
  { id: 'noise', label: 'Noise' },
  { id: 'streets', label: 'Streets' },
  { id: 'events', label: 'Events' },
  { id: 'parking', label: 'Parking' },
]

export function topicLabel(topic: Topic) {
  return TOPICS.find((t) => t.id === topic)?.label ?? topic
}

export const ENTITIES: Record<EntityId, { name: string; about: string }> = {
  smtuc: { name: 'SMTUC', about: 'Coimbra’s city buses' },
  camara: { name: 'Câmara Municipal', about: 'Coimbra’s city council' },
}

/**
 * Who receives the result (D21). People in the interviews didn't know who
 * to contact, so the app decides from the topic and says it up front.
 */
export function entityFor(topic: Topic) {
  return ENTITIES[topic === 'transport' ? 'smtuc' : 'camara']
}
