import type { AppNotification, AppState, Issue } from './types'
import { SUPPORT_WINDOW, VOTE_WINDOW } from './city'

// Mock data for user testing. "Reset demo" restores exactly this.
// All times are relative to "now", so deadlines always look realistic.
//
// S1 (success path): the bus issue starts one supporter short of 50, so the
//   tester's tap opens the city vote. The facilitator then closes the vote
//   and SMTUC's reply arrives (D27).
// S2 (fail path): the Alta noise issue expired at 22 of 50.
// The other three show the remaining states: gathering support with under
// 24 hours left, a city vote already open, and a decided issue with a reply.

const MIN = 60 * 1000
const HOUR = 60 * MIN
const DAY = 24 * HOUR

export const S1_ID = 'bus-polo-ii'

export function createSeed(now = Date.now()): AppState {
  const busPosted = now - 5 * DAY
  const parkingExpires = now + 5 * HOUR
  const stadiumPosted = now - 6 * DAY
  const stadiumVoteOpened = now - 1 * DAY
  const fleaPosted = now - 12 * DAY
  const fleaVoteOpened = now - 10 * DAY
  const fleaClosed = fleaVoteOpened + VOTE_WINDOW
  const noisePosted = now - 9 * DAY

  const issues: Issue[] = [
    {
      id: S1_ID,
      title: 'Bus to Polo II has got worse since the Metrobus changes',
      description:
        'Since the Metrobus changes the bus to Polo II comes less often, and at 8:00 it’s often too full to get on. Students are missing the start of class.',
      topic: 'transport',
      postedBy: 'Sofia',
      postedAt: busPosted,
      expiresAt: busPosted + SUPPORT_WINDOW,
      supporters: 49,
      supported: false,
      demo: {
        // 495 + 116 = 611 others. With the tester's vote: 612 votes, 81% agree.
        votes: { agree: 495, disagree: 116 },
        reply:
          'Thank you for raising this. We have looked at the result of the city vote. From 1 December we will add two extra buses to Polo II between 7:30 and 9:30 on weekdays, and we will look at the route again in March.',
      },
    },
    {
      id: 'parking-baixa',
      title: 'Nowhere to park in Baixa in the evening',
      description:
        'After 19:00 there’s nowhere to park in Baixa and the car parks close early. People drive around for half an hour looking for a space.',
      topic: 'parking',
      postedBy: 'Gytis',
      postedAt: parkingExpires - SUPPORT_WINDOW,
      expiresAt: parkingExpires,
      supporters: 34,
      supported: false,
    },
    {
      id: 'roadworks-stadium',
      title: 'Roadworks near the stadium block the pavement',
      description:
        'The pavement on the way to the stadium has been closed for months, so people walk in the road. We need a safe temporary path.',
      topic: 'streets',
      postedBy: 'Jacob',
      postedAt: stadiumPosted,
      expiresAt: stadiumPosted + SUPPORT_WINDOW,
      supporters: 50,
      supported: false,
      vote: {
        openedAt: stadiumVoteOpened,
        closesAt: stadiumVoteOpened + VOTE_WINDOW,
        others: { agree: 290, disagree: 122 }, // 412 votes so far
      },
    },
    {
      id: 'flea-market',
      title: 'Move the flea market to Saturdays',
      description:
        'The monthly flea market is on Sunday mornings, when many students have gone home for the weekend. Saturday would bring more people.',
      topic: 'events',
      postedBy: 'Elisabetta',
      postedAt: fleaPosted,
      expiresAt: fleaPosted + SUPPORT_WINDOW,
      supporters: 50,
      supported: false,
      vote: {
        openedAt: fleaVoteOpened,
        closesAt: fleaClosed,
        others: { agree: 287, disagree: 101 }, // 388 votes, 74% agree
      },
      result: {
        sentAt: fleaClosed,
        reply: {
          at: now - 4 * DAY,
          text: 'Thank you. Starting in January, the flea market will move to the first Saturday of each month. We will look at how many people come after three months.',
        },
      },
    },
    {
      id: 'noise-alta',
      title: 'Late-night noise in Alta',
      description:
        'Bars in Alta stay loud until 3 or 4 in the morning, even on weeknights. People who live there can’t sleep.',
      topic: 'noise',
      postedBy: 'Elizabeth',
      postedAt: noisePosted,
      expiresAt: noisePosted + SUPPORT_WINDOW, // expired 2 days ago
      supporters: 22,
      supported: false,
    },
  ]

  const notifications: AppNotification[] = [
    { id: 'n-vote-stadium', kind: 'vote', issueId: 'roadworks-stadium', at: stadiumVoteOpened, read: false },
    { id: 'n-new-bus', kind: 'new', issueId: S1_ID, at: busPosted, read: true },
    { id: 'n-new-stadium', kind: 'new', issueId: 'roadworks-stadium', at: stadiumPosted, read: true },
    { id: 'n-new-parking', kind: 'new', issueId: 'parking-baixa', at: parkingExpires - SUPPORT_WINDOW, read: true },
    { id: 'n-new-noise', kind: 'new', issueId: 'noise-alta', at: noisePosted, read: true },
    { id: 'n-reply-flea', kind: 'reply', issueId: 'flea-market', at: now - 4 * DAY, read: true },
    { id: 'n-result-flea', kind: 'result', issueId: 'flea-market', at: fleaClosed, read: true },
  ]

  return {
    version: 4,
    onboarded: false,
    city: 'Coimbra',
    topics: [],
    issues,
    notifications,
  }
}
