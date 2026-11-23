# Iteration: prototype v3 to v4

**From small groups to a whole city.** Prototype v3 (1 Nov 2026) helped a small group, such as a shared flat or a run club, discuss a problem and vote on it. Prototype v4 (22 Nov 2026) keeps the same visual design but changes the concept. Anyone in Coimbra can post a local problem. If 50 people support it in time, the whole city votes on it privately. The result is then sent to whoever can fix it.

This document compares the two versions screen by screen. Each section shows what changed and why. Every decision is explained in more detail in [`../DECISIONS.md`](../DECISIONS.md). v3 is kept in git under the tag `v3`.

**Contents**
1. [Why the concept changed](#1-why-the-concept-changed)
2. [What stayed, what changed, what was removed](#2-what-stayed-what-changed-what-was-removed)
3. [The main flow, before and after](#3-the-main-flow-before-and-after)
4. [Screen by screen](#4-screen-by-screen)
5. [Design decisions: kept, new, dropped](#5-design-decisions-kept-new-dropped)
6. [Test tasks, before and after](#6-test-tasks-before-and-after)
7. [Still open](#7-still-open)

---

## 1. Why the concept changed

**Teacher feedback on Project #2:** the small-group concept was too much like a WhatsApp clone. Groups, members, chat bubbles and a comment bar are what messaging apps already do. The voting part didn't stand out as something new.

**New research for v4:**
- **Interviews** A1 to A4, Mariana and Catarina, and Jesus. They talked about local problems in Coimbra, such as buses and noise, rather than problems inside a flat.
- **New personas:**
  - Sofia posts the issue.
  - Francesca is busy, cares a little, and votes when she gets a notification.
  - António is sceptical and has to trust that the result reaches someone.

  They replace Lea, the v3 persona, an introverted student in a shared flat.
- **New scenarios:**
  - S1: the SMTUC bus to Polo II reaches 50 supporters and goes to a city vote.
  - S2: late-night noise in Alta doesn't reach 50 and expires.

**Why scale fixes a problem v3 had.** v3 tried to keep votes anonymous inside groups of four people, but it couldn't really work. After you voted on the fridge poll, v3 showed *"3 votes (Elizabeth, 2 anonymous)"* and *"Waiting for Gytis"* (see [4.9](#49-after-voting)). In a flat of four, "anonymous" barely hides anyone. In a city vote of 600 people, your vote disappears into the total. So v4 can make every vote private without any settings.

---

## 2. What stayed, what changed, what was removed

| | |
| --- | --- |
| **Stayed** (visual design) | Black, white and greys only. The Outfit font. White rounded cards. Black pill-shaped main button. The bell with a number badge. "+ New" at the bottom. The segmented control (two tabs). Chips. Toasts. The iPhone frame on a laptop. Reset demo. Hash links. |
| **Changed** (concept) | Groups became one city (Coimbra). Discussions and polls became **issues**. A poll with several options became **Support**, then a city vote of **Agree / Disagree**. "Who takes care of it" became **"Sent to SMTUC / Câmara Municipal"** with their reply. The Open / Decided tabs became **Open / Closed**. |
| **New** | Onboarding (city and topics). The Post issue form. A stage track (Support, City vote, Result). A progress bar to 50. The "50 reached" moment. Expired issues. A "Your vote is private" confirmation. A **Close the city vote** button for the facilitator. |
| **Removed** | Groups, members, avatars, invites and "Join". The "Start something new" sheet. "Vote as" (anonymous or named). The list of who has voted. Changing your vote. Comments and the chat bar. |

---

## 3. The main flow, before and after

**v3 (small group):**
1. **Your groups:** pick a group.
2. **Group:** see members, open or decided items.
3. **Discussion:** read the comments, then find the poll.
4. **Poll:** pick an option, choose "Vote as", vote.
5. **Results:** see who voted what (or "anonymous"), change your vote.
6. **Decided:** who takes care of it, done or not.

**v4 (city):**
1. **Onboarding:** "You're in Coimbra", pick your topics.
2. **Coimbra feed:** see open issues and city votes.
3. **Issue, Support stage:** tap Support, see the count rise to 50.
4. **50 reached:** the issue turns into a city vote and everyone is notified.
5. **City vote:** Agree or Disagree, privately and once.
6. **Result:** the result goes to SMTUC automatically, and SMTUC replies.

   *Or, for an issue that doesn't get enough support:* it **expires** and nothing is sent.

v3 had three levels (Home, Group, Discussion or poll). v4 has two (Feed, Issue). There is one thing you can create (an issue) and one page per issue that changes with its stage.

---

## 4. Screen by screen

### 4.1 Laptop view and facilitator controls

| v3 | v4 |
| --- | --- |
| <img src="screens/v3-00-laptop.png" width="420" alt="v3 laptop view with Reset demo"> | <img src="screens/v4-17-laptop-close-vote.png" width="420" alt="v4 laptop view with Reset demo and Close the city vote"> |

**What changed**
- The label now says "Prototype v4, 22 Nov 2026".
- Reset demo now starts again from onboarding, not from Home.
- New **Close the city vote** button. It only works once the bus issue has reached 50. It closes that vote, sends the result to SMTUC and adds SMTUC's reply. On a phone, `/#/close-vote` does the same.

**Why**
- A real city vote is open for three days, but test flows 3 and 4 have to happen in one session. The facilitator says "imagine it's three days later" and presses the button. Because the button sits outside the phone, the app itself stays realistic (D27).
- Reset goes to onboarding so every tester starts from the very first screen (D2).

### 4.2 First launch: straight into groups, now onboarding

| v3 | v4 | v4, topics picked |
| --- | --- | --- |
| *(No first-launch screen. The app opened on "Your groups".)* | <img src="screens/v4-01-onboarding.png" width="260" alt="v4 onboarding"> | <img src="screens/v4-02-onboarding-topics.png" width="260" alt="v4 onboarding with Transport and Noise picked"> |

**What changed**
- New screen: "Welcome to Instant Democracy", **"You're in Coimbra"** (based on your location), and the idea in three steps.
- You then pick the topics you care about: Transport, Noise, Streets, Events, Parking.

**Why**
- In v3 you joined a group because someone invited you. In v4 you're in a city, so the app needs to say which city. The location is faked in the prototype (D17).
- The concept is new to everyone, so the three steps explain the stages before the tester meets them on an issue page (D18).
- **Topics** decide which *new* issues notify you. Without them the whole city would get a notification for every complaint, and "everyone would mute the app". City votes, results and replies notify everyone, because by then 50 people have agreed the issue matters (D23).

### 4.3 Home: "Your groups" became the Coimbra feed

| v3 | v4 |
| --- | --- |
| <img src="screens/v3-01-home.png" width="300" alt="v3 Your groups"> | <img src="screens/v4-03-feed-open.png" width="300" alt="v4 Coimbra feed, Open tab"> |

**What changed**
- The title "Your groups" became a map pin and **"Coimbra"**.
- Group cards became **issue cards**. Each card has:
  - a topic chip;
  - the title;
  - the stage: a progress bar ("34 of 50 supporters") or a black "City vote open" chip with the vote count ("412 votes").
- The Open / Closed tabs moved up from the group screen to Home.
- New profile icon next to the bell. It's a placeholder (see 4.14).

**Why**
- There are no groups, so Home shows the city's issues directly (D17, from the teacher feedback).
- Sorting is the same as v3: what needs you first (city votes you haven't voted on), then whatever closes soonest, then newest (D9).
- The deadline chip only appears under 24 hours ("Expires in 5h"). That rule is kept from v3: if everything counts down, nothing feels urgent (D8).
- Support and the city vote look different on purpose: a grey progress bar for support, a black chip for the vote. In the v2 test, 3 of 8 testers mixed up two things that looked alike (D19).

### 4.4 Inside a group, now the Open / Closed tabs

| v3, Open | v3, Decided | v4, Closed |
| --- | --- | --- |
| <img src="screens/v3-04-group-open.png" width="260" alt="v3 group Open tab"> | <img src="screens/v3-06-group-decided.png" width="260" alt="v3 group Decided tab"> | <img src="screens/v4-04-feed-closed.png" width="260" alt="v4 feed Closed tab"> |

**What changed**
- The group screen (title, members, settings, Open / Decided) is gone. Its tabs now sit on the feed.
- "Decided" became **"Closed"**. The Closed tab holds both decided issues and expired ones:
  - a decided issue shows "74% agree, 388 votes", "Sent to Câmara Municipal" and "Replied";
  - an expired issue shows "Expired at 22 of 50 supporters" and "Nothing was sent".

**Why**
- Expired issues were never decided, so "Decided" would be wrong for them (D25).
- v3's "Gytis takes care of it, Not done yet" became "Sent to [entity], Replied / No reply yet". In a city nobody "takes care of it" by hand: the result goes automatically to the organisation that can act (D21, replacing v3 D10).

### 4.5 Members list: removed

| v3 | v4 |
| --- | --- |
| <img src="screens/v3-05-members.png" width="300" alt="v3 members sheet"> | *(Removed. There are no members, avatars or roles.)* |

**Why:** a city has no member list. Showing people (avatars, Owner / Staff roles) was part of what made v3 feel like a messaging app. The only name left in v4 is "Posted by Sofia" on an issue. That tells you whose issue it is without turning the app into a social network.

### 4.6 "+ New": four choices, now one form

| v3, "+ New" | v4, empty | v4, errors | v4, filled in |
| --- | --- | --- | --- |
| <img src="screens/v3-02-new-sheet.png" width="210" alt="v3 Start something new sheet"> | <img src="screens/v4-06-post-empty.png" width="210" alt="v4 New issue form"> | <img src="screens/v4-07-post-errors.png" width="210" alt="v4 New issue with errors"> | <img src="screens/v4-08-post-filled.png" width="210" alt="v4 New issue filled in"> |

**What changed**
- v3's "+ New" opened a sheet with four choices: Discussion, Poll, Group, Join. All four only showed "coming in the next step".
- v4's "+ New" goes **straight to a working form**:
  - **What's the problem?** (a title);
  - **Tell people more** (optional, up to 280 characters);
  - **Topic**.
- Once a topic is picked, the form says where a result would go: "If the city votes on it, the result goes to **Câmara Municipal** (Coimbra's city council)."
- Posting without a title or a topic shows a clear error next to the field.

**Why**
- An issue is now the only thing you can create, so a sheet would just be an extra tap (D24, replacing v3 D6).
- Saying where the result goes, *before* you post, answers the main worry from the interviews:
  - A1 would only use the app if results reach someone who can act;
  - Mariana didn't know which authority to contact;
  - António needs to trust that the result reaches someone.

  Transport issues go to SMTUC; everything else goes to the Câmara Municipal (D21).

### 4.7 Discussion thread, now one issue page with stages

| v3, discussion | v3, a plain discussion | v4, your new issue | v4, support stage |
| --- | --- | --- | --- |
| <img src="screens/v3-07-thread-top.png" width="210" alt="v3 Broken fridge discussion"> | <img src="screens/v3-11-discussion.png" width="210" alt="v3 Dinner Friday discussion"> | <img src="screens/v4-09-posted.png" width="210" alt="v4 issue just posted"> | <img src="screens/v4-10-support.png" width="210" alt="v4 bus issue, 49 of 50"> |

**What changed**
- Chat bubbles, day separators, the "Commenting as" chip and the comment bar are all gone.
- An issue page has:
  - the topic and who posted it;
  - the title and description;
  - a **stage track**: 1 Support, 2 City vote, 3 Result;
  - one card for the current stage.
- In the Support stage, the card shows:
  - the count ("49 of 50 supporters") and a progress bar;
  - what happens next: "1 more supporter needed. At 50, the whole city is notified and votes on it.";
  - where the result would go.
- If you posted the issue, it says "You posted this, so your support is already counted."
- The main action, **Support**, is the black button at the bottom, where "+ New" is on the feed.

**Why**
- Comments are out of scope for v4. They were also the most "WhatsApp" part of v3 (dropping D7, D13, D14).
- **One page that changes with the stage** means a notification always opens the issue as it is now, never an old version. The tester can also watch the issue turn into a vote in front of them. The track shows where the issue is and what comes next, which is new to everyone (D18).
- The main action sits within reach of your thumb, for voting on the go (D26, HAM adaptive).

### 4.8 Poll, now the city vote

| v3, poll | v3, option picked | v4, city vote | v4, Agree picked |
| --- | --- | --- | --- |
| <img src="screens/v3-08-thread-poll.png" width="210" alt="v3 poll with Vote as"> | <img src="screens/v3-09-poll-choice.png" width="210" alt="v3 poll option picked"> | <img src="screens/v4-12-vote-open.png" width="210" alt="v4 city vote open"> | <img src="screens/v4-13-vote-choice.png" width="210" alt="v4 Agree picked"> |

**What changed**
- The options went from several names ("Who calls the landlord?") to two: **Agree / Disagree**. The question is always "Do you agree with this issue?"
- **"Vote as" (Anonymous / Show my name) is gone.** Instead, a small lock and "Your vote is private" sit under the options.
- "2 of 4 voted, Waiting for you and Gytis", with avatars, became **"28 votes so far"**. The count rises live as the city responds.
- The vote card says where the result goes and when ("When it closes on Thu, the result goes to SMTUC").

**Why**
- **Support first, Agree / Disagree only in the vote.** If "agree" were used for both, a tester who had already agreed in stage 1 would think they had voted. The team docs say "50 agrees"; the app says "supporters" for the same thing (D19).
- **Private with no choice.** Jesus wants his vote anonymous; Mariana and Catarina don't mind. Private votes with public totals work for both, and at city scale a "Vote as" choice no longer protects anyone (D20, replacing v3 D13).
- **Who voted isn't shown.** v3 showed who had voted to answer Carlos ("how do we know everyone will vote?") and Yuan ("can I see the names?"). With 600 voters a list of names makes no sense, and the live count answers "is anyone voting?" instead (D20 and D28, replacing v3 D11).

### 4.9 After voting

| v3 | v4 |
| --- | --- |
| <img src="screens/v3-10-poll-voted.png" width="300" alt="v3 results after voting"> | <img src="screens/v4-14-voted.png" width="300" alt="v4 Your vote is private"> |

**What changed**
- v3 showed the full results right after you voted: percentages, "3 votes (Elizabeth, 2 anonymous)", "Waiting for Gytis", "You voted anonymously" and **Change vote**.
- v4 shows a lock and **"Your vote is private"**, then:
  - "You voted **Agree**. Only you can see that. Everyone else sees the totals.";
  - the vote count;
  - "The result is shown when the vote closes."
- The vote can't be changed.

**Why**
- **The split is hidden until the vote closes.** This keeps v3's rule against the bandwagon effect and makes it stricter. If you can see one side winning, you're likely to follow it instead of deciding yourself (D12).
- **Votes are final.** One vote per person is a rule of the concept (D20).
- The confirmation is what António needs: proof that his vote counted, and that nobody else can see it.

### 4.10 New: the moment it hits 50

| v4, tap Support at 49 | v4, two seconds later |
| --- | --- |
| <img src="screens/v4-11-reached-50.png" width="300" alt="v4 50 reached"> | <img src="screens/v4-12-vote-open.png" width="300" alt="v4 city vote open"> |

**What it does**
1. The bus issue starts at 49 of 50, so the tester's tap is the one that reaches 50.
2. The card shows "50 reached. Opening the city vote…" and a message: "50 supporters! The whole city has been notified."
3. Then the page turns into the city vote.
4. A "City vote open" notification arrives, and the vote count starts climbing from 0.

**Why:** this is scenario S1, and it's the key moment of the concept: a local complaint becomes a city decision. The tester should see it happen and feel that their support mattered (D18, D27, D28).

### 4.11 Decided, now the result sent to the city

| v3, decided | v4, bus result | v4, SMTUC's reply | v4, another result |
| --- | --- | --- | --- |
| <img src="screens/v3-06-group-decided.png" width="210" alt="v3 decided list"> | <img src="screens/v4-19-result.png" width="210" alt="v4 result 81% agree"> | <img src="screens/v4-20-result-reply.png" width="210" alt="v4 SMTUC reply"> | <img src="screens/v4-22-result-flea-market.png" width="210" alt="v4 flea market result"> |

**What changed**
- v3 showed a decision as a line in a list: the outcome, "Gytis takes care of it", and done or not.
- v4 has a full result card:
  - "City vote closed";
  - **"81% agree"**;
  - Agree and Disagree bars with counts, and "(your vote)" on the one you chose;
  - "612 votes in total. Every vote was private."
- Below it, a second card: **"Sent to SMTUC"**. It says who they are, that the result was sent automatically and when, and quotes their reply.

**Why**
- The result going *somewhere* is the whole point for A1, Mariana and António. Showing who it went to, when, and what they said closes the loop that v3's "takes care of it" was trying to close (D21).
- The split only appears now that the vote is closed (D12).
- "(your vote)" lets you find your own choice without showing it to anyone else (D20).

### 4.12 New: expired issues

| v4, on the feed (Closed) | v4, issue page |
| --- | --- |
| <img src="screens/v4-04-feed-closed.png" width="300" alt="v4 Closed tab"> | <img src="screens/v4-23-expired.png" width="300" alt="v4 expired noise issue"> |

**What it shows:**
- The track's first step becomes an X with "Expired".
- The count stays at "22 of 50 supporters".
- "**It didn't reach 50 supporters in time.** Issues have 7 days to get 50, so there was no city vote."
- "Nothing was sent to Câmara Municipal."

**Why:** this is scenario S2 (late-night noise in Alta) and task T8. The person who posted it should see what happened and why, instead of the issue silently disappearing (D22). There was nothing like this in v3, because group polls always reached a result.

### 4.13 Notifications

| v3 | v4, after the vote opens | v4, after the result |
| --- | --- | --- |
| <img src="screens/v3-03-notifications.png" width="260" alt="v3 notifications"> | <img src="screens/v4-16-notifications.png" width="260" alt="v4 notifications, City vote open"> | <img src="screens/v4-18-notifications-result.png" width="260" alt="v4 notifications, result and reply"> |

**What changed**
- v3 notifications were about people in groups: "Elizabeth started a poll: …", "2 new comments in Dinner Friday", with the group's icon.
- v4 has four kinds, each with its own icon and a short headline above the issue title:
  - **New issue in Transport** (only for your topics);
  - **City vote open**;
  - **Result sent to SMTUC**;
  - **SMTUC replied**.
- A settings gear was added. It's a placeholder.

**Why**
- The bell is kept from v3: David suggested it, and Duarte liked seeing "the most important thing I have to do" (D4).
- In v4 the bell is how Francesca, who only cares a little, gets pulled back in at the right moments: when a vote opens and when the result comes back (task T3).
- Topic-filtered new issues keep the volume low (D23).

### 4.14 Things that aren't built

| v4 |
| --- |
| <img src="screens/v4-05-placeholder-toast.png" width="300" alt="v4 Profile isn't part of this prototype"> |

**What changed**
- v3 said "**coming in the next step**" when you tapped something unbuilt.
- v4 says "**… isn't part of this prototype**", for profile (feed), settings (notifications) and report (the flag on the issue page).

**Why:** these features are outside the scope of the course, not planned for the next step. Saying so is more honest. Showing a message instead of doing nothing is kept from v3: a tap that does nothing makes testers think the app is broken (D15).

### 4.15 Other v4 states

| Feed after voting | A vote that opened yesterday | An issue about to expire |
| --- | --- | --- |
| <img src="screens/v4-15-feed-after-vote.png" width="260" alt="v4 feed after voting"> | <img src="screens/v4-21-vote-stadium.png" width="260" alt="v4 stadium roadworks city vote"> | <img src="screens/v4-24-support-urgent.png" width="260" alt="v4 Baixa parking, expires in 5h"> |

- **Feed after voting:** the bus card shows a white (no longer black) "City vote open" chip and "70 votes, including yours". The black chip only means "this still needs you".
- **Stadium roadworks:** a vote that opened a day earlier already shows its full count (412). Only the bus vote shows votes coming in live (D28).
- **Baixa parking:** 34 of 50 and "Expires in 5h". It's the only issue close enough to its deadline to show a countdown (D8).

---

## 5. Design decisions: kept, new, dropped

The IDs match [`../DECISIONS.md`](../DECISIONS.md) and the comments in the code.

**Kept from v3**

| ID | Decision | In v4 |
| --- | --- | --- |
| D1 | Monochrome first, accents later | Unchanged. The visual design was kept on purpose. |
| D2 | Mobile only, iPhone frame on a laptop | Unchanged. The panel gained "Close the city vote". |
| D4 | A bell for notifications | Kept. The notification kinds changed (4.13). |
| D8 | Countdown only under 24 hours | Kept, for both "Expires" and "Closes". |
| D9 | What needs you comes first | Kept, for the city feed. |
| D12 | Results are hidden until you vote | **Made stricter:** the split is hidden until the vote closes, even after you vote. |
| D15 | Unbuilt things say so | Kept. The wording is now "isn't part of this prototype". |
| D16 | Hash links work on any host | Unchanged. |

**New in v4**

| ID | Decision | Section |
| --- | --- | --- |
| D17 | One city, no groups | 4.2, 4.3 |
| D18 | One issue page that changes with the stage | 4.7, 4.10 |
| D19 | "Support" first, "Agree / Disagree" only in the vote | 4.3, 4.8 |
| D20 | Votes are always private and final, and no names are shown | 4.8, 4.9 |
| D21 | Who gets the result is shown before the vote, not only after | 4.6, 4.11 |
| D22 | Expired issues say why | 4.12 |
| D23 | Topics decide which new issues notify you; votes reach everyone | 4.2, 4.13 |
| D24 | "+ New" goes straight to posting an issue | 4.6 |
| D25 | Open / Closed instead of Open / Decided | 4.4 |
| D26 | The main action is in the footer | 4.7 |
| D27 | The facilitator closes the city vote | 4.1 |
| D28 | Votes come in live after the city is notified | 4.10, 4.15 |

**Dropped from v3**

| ID | Decision | Why it went |
| --- | --- | --- |
| D3 | Groups and discussions must look different | There are no groups. |
| D5 | One status line per group | There is no group list. |
| D6 | "+ New" sheet with four choices | Replaced by D24. |
| D7 | One screen for discussions and polls | Replaced by D18. Comments are out of scope. |
| D10 | Every decision says who takes care of it | Replaced by D21, the organisation the result goes to. |
| D11 | You can see who has voted | Replaced by D20. It makes no sense at city scale. |
| D13 | Anonymous by default, named optional | Every vote is private (D20). There are no comments. |
| D14 | Chat-style comment bar | Comments are out of scope. |

---

## 6. Test tasks, before and after

**v3 test path:** Home → Roommates → Broken fridge → vote on who calls the landlord.

**v4 demo flows** (the full steps are in the main [README](../../README.md)):

| Flow | What the tester does | Screens |
| --- | --- | --- |
| 1 | Post an issue | 4.6, 4.7 |
| 2 | Support the bus issue and watch it hit 50 | 4.7, 4.10 |
| 3 | Get notified, then vote privately | 4.13, 4.8, 4.9 |
| 4 | See the result and who it was sent to (after the facilitator closes the vote) | 4.1, 4.11 |
| 5 | Find an expired issue and see why | 4.12 |

---

## 7. Still open

These are noted for the report and are not built in v4:
- **Extending the expiry:** an issue at around 30 supporters could get more time.
- **Duplicates:** the Post issue form could warn about similar issues and offer to merge them.
- **Abuse:** there are no moderators. The 50-supporter threshold filters out junk, and the report flag is a placeholder.

---

*The screenshots were taken on 23 Nov 2026 from the `v3` tag and the v4 build, with the demo reset before each run. Times, deadlines and vote counts are relative to that moment, so they differ slightly between screenshots.*
