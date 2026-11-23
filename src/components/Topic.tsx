import { BusFront, CalendarDays, SquareParking, TrafficCone, Volume2, type LucideIcon } from 'lucide-react'
import { topicLabel } from '../data/city'
import type { Topic } from '../data/types'
import { Chip } from './ui'

const ICONS: Record<Topic, LucideIcon> = {
  transport: BusFront,
  noise: Volume2,
  streets: TrafficCone,
  events: CalendarDays,
  parking: SquareParking,
}

export function TopicIcon({ topic, size = 15 }: { topic: Topic; size?: number }) {
  const Icon = ICONS[topic]
  return <Icon size={size} strokeWidth={1.9} aria-hidden="true" />
}

/** The topic tag on cards and the issue page. */
export function TopicChip({ topic }: { topic: Topic }) {
  return (
    <Chip>
      <TopicIcon topic={topic} />
      {topicLabel(topic)}
    </Chip>
  )
}
