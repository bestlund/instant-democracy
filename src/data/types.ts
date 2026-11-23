// Data model for prototype v4 (city-scale).
//
// One issue moves through stages (D18):
//   support  -> it needs 50 supporters before it expires
//   voting   -> the whole city votes agree or disagree, privately
//   decided  -> the result was sent to the responsible entity
//   expired  -> it didn't reach 50 in time, so nothing was sent
// The stage is derived from the fields below (see selectors.ts), so the
// issue page can change in place when an issue crosses a threshold.

export type Topic = 'transport' | 'noise' | 'streets' | 'events' | 'parking'

export type EntityId = 'smtuc' | 'camara'

export type Choice = 'agree' | 'disagree'

export type Stage = 'support' | 'voting' | 'decided' | 'expired'

export interface CityVote {
  openedAt: number // epoch ms
  closesAt: number
  /** Votes from the rest of the city (simulated), not counting yours. */
  others: { agree: number; disagree: number }
  /** Your vote. Only you can see it (D20). */
  mine?: Choice
}

export interface Result {
  sentAt: number
  /** The entity's answer, if they have replied. */
  reply?: { at: number; text: string }
}

export interface Issue {
  id: string
  title: string
  description: string
  topic: Topic
  postedBy: string // a first name, or 'me' for issues the tester posted
  postedAt: number
  expiresAt: number // deadline to reach 50 supporters
  supporters: number // includes you when you support it
  supported: boolean // whether you support it
  vote?: CityVote
  result?: Result
  /**
   * Prototype only: how the rest of the city will vote and what the entity
   * replies, used when this issue reaches 50 live during a test and the
   * facilitator closes the vote.
   */
  demo?: { votes: { agree: number; disagree: number }; reply: string }
}

export type NotificationKind = 'new' | 'vote' | 'result' | 'reply'

export interface AppNotification {
  id: string
  kind: NotificationKind
  issueId: string
  at: number
  read: boolean
}

export interface AppState {
  version: number
  onboarded: boolean
  city: string
  topics: Topic[] // topics you get "new issue" notifications for
  issues: Issue[]
  notifications: AppNotification[]
}
