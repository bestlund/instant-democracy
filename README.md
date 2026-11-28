# Instant Democracy · prototype v4 (city-scale)

A mobile prototype for Instant Democracy, a voting app for everyone in your city, starting with Coimbra. Someone posts a local problem. If 50 people support it before it expires, the whole city is notified and votes privately, and the result is sent automatically to whoever can fix it (for example SMTUC). If it doesn't reach 50 in time, it expires and nothing is sent.

v3 was built around small groups (a shared flat, a run club). Teacher feedback said it was too close to WhatsApp, so v4 keeps the visual design and changes the concept. v3 is kept in git under the tag `v3`.

Experience Design group project, University of Coimbra, 2026.

**Every design choice is explained in [`docs/DECISIONS.md`](docs/DECISIONS.md)**, linked to the interviews and earlier user tests. **The change from v3 to v4 is documented screen by screen, with screenshots of both versions, in [`docs/iteration-v3-to-v4`](docs/iteration-v3-to-v4/README.md).**

**The card sort for the next iteration's navigation (user test, 30 Nov 2026) is in [`docs/card-sort`](docs/card-sort/README.md):** the 26 cards and why each one is there, how to run a session, and how to read the results.

## Run it

```bash
npm install
npm run dev
```

Open the link Vite prints. On a laptop the app shows inside an iPhone frame. On a phone (same Wi-Fi, use the "Network" link) it fills the screen.

## Deploy to Vercel

Every push to `main` deploys again. Vercel detects Vite; no settings to change.

## Running a test session

Next to the phone frame (laptop, wide window):

- **Reset demo** restores all mock issues and starts again from onboarding. On a phone, open `/#/reset`.
- **Close the city vote** stands in for "three days later": it closes the bus issue's vote, sends the result to SMTUC and adds their reply. It works once the bus issue has reached 50. On a phone, open `/#/close-vote`.

Demo flows:

1. **Post an issue.** "+ New", fill in title and topic, post.
2. **Support an issue and watch it hit 50.** Open "Bus to Polo II" (49 of 50) and tap Support. It turns into a city vote on the spot.
3. **Get notified, then vote privately.** The bell shows "City vote open". Vote Agree or Disagree.
4. **See the result and who it was sent to.** Facilitator presses "Close the city vote". The result (612 votes, 81% agree), "Sent to SMTUC" and SMTUC's reply appear.
5. **See an expired issue and why.** Closed tab, "Late-night noise in Alta" (22 of 50).

Progress is saved in the browser, so a refresh keeps it.

## What's built

| Screen | Status |
| --- | --- |
| Onboarding (city, topics) | Done |
| City feed (Open / Closed, bell, + New) | Done |
| Post issue | Done |
| Issue page: support, city vote, result, expired | Done |
| Notifications | Done |
| Profile, settings, report | Icons only, on purpose |

## Structure

```
src/
  screens/      Onboarding, Home (city feed), PostIssue, Issue, Notifications
  components/   IssueCard, IssueStages (one part per stage), Topic, DeviceFrame, ui
  data/         types, rules (city.ts), seed data, state (store), selectors
  lib/          time helpers, useNow
docs/
  DECISIONS.md         why everything looks the way it does
  iteration-v3-to-v4/  v3 and v4 compared screen by screen, with screenshots
```

Stack: Vite, React, TypeScript, Tailwind CSS, React Router, lucide icons, Outfit font.
