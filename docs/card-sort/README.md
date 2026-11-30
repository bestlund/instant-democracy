# Card sort: what goes where in the app

A closed card sort to decide the navigation after prototype v4: which parts the app needs, and what belongs in each. Participants drag 26 cards into the part of the app where they would look for them. It works like our paper card sorts, but each session is saved and analysed automatically.

- **Run it here:** https://instant-democracy-virid.vercel.app/card-sort/ (also the **Card sort** button next to the prototype on a laptop). No account needed. **Every session is saved online** (a private Vercel Blob store, through `api/card-sort.js`), so all phones and laptops share one Results page. Without a connection, sessions wait on the device and upload by themselves later.
- **The file:** [`public/card-sort/index.html`](../../public/card-sort/index.html). Opened straight from disk it works without internet, but then saves only in that browser (move results with **Download backup** and **Import backup**).
- **claude.ai version:** https://claude.ai/artifact/5EPCM5ipJYodV69bFguh8b has its own separate results. Use the website for all sessions so everything stays together.

**Contents**
1. [What we're testing](#1-what-were-testing)
2. [The cards](#2-the-cards)
3. [Before Monday](#3-before-monday)
4. [Running a session](#4-running-a-session)
5. [Reading the results](#5-reading-the-results)
6. [For the report](#6-for-the-report)
7. [If something goes wrong](#7-if-something-goes-wrong)

---

## 1. What we're testing

**A closed sort.** The parts of the app are fixed, and participants decide where each card goes. That tests a structure we already have instead of asking people to invent one. Cards they can't place go in a **Not sure** pile, so nobody is forced to guess, and those cards tell us something too.

**The five parts** are the places that already exist in v4, plus one that's missing:

| Part | In v4 | Shown to participants as |
| --- | --- | --- |
| Home | The Coimbra feed (Open / Closed) | The Coimbra feed, the first screen you see |
| Notifications | The bell | Updates the app sends you |
| Profile | The person icon on the feed (placeholder, D15) | Your own page in the app |
| Settings | The gear on Notifications (placeholder, D15) | Options you can change |
| Help | Nowhere. The rules are only explained in onboarding | Answers and support |

**Each participant:**
1. chooses a language: English, Português (Portugal) or Português (Brasil);
2. reads a short intro to the app (the three steps from onboarding);
3. sorts 26 cards, in a different random order for each person. A **?** on each card shows what it means, with an example from Coimbra;
4. picks up to three cards that were hardest to place, and can leave a comment.

The tool records where each card ended up, how often it was moved, which explanations were opened, the language, how long the sort took, and your notes.

**Languages.** Everything the participant sees is translated, with separate European and Brazilian Portuguese (*autocarro / ônibus*, *ecrã / tela*, *apoiante / apoiador*, *Definições / Configurações*). In Portuguese, each part also shows its English name in small type, because the app is in English and it helps you follow along. Participants can switch language at any time while sorting. The results are always in English: cards are stored by number, so the language doesn't change the analysis.

## 2. The cards

Each card is something you can find or do in the app, written in the user's words. The card text avoids the names of the parts, so people sort by meaning instead of matching words. A few easy cards (such as *Change the language*) let people warm up and check they understand the parts. Most are cards where we're genuinely unsure, because that's where a card sort helps.

"Our guess" is where the team would put each card today. The Results page compares it with what participants did.

**Explanations.** Each card has a short explanation and an example behind its **?**, for example *Issues that still need supporters*: "Issues people posted that don't have 50 supporters yet. For example: 'Nowhere to park in Baixa in the evening' has 34 of 50." The explanations say what a card *is*, never where it goes, so they don't give answers away. The examples use the mock issues from the prototype. If many people open the same card's explanation, its wording may need work: the Results page shows this.

| # | Card | Our guess | Where it is in v4 | What it tells us |
| --- | --- | --- | --- | --- |
| 1 | Issues that still need supporters | Home | Feed, Open tab | Easy card. Checks that Home is understood. |
| 2 | City votes you can vote in now | Home | Feed (Open tab) and the bell | Do open votes belong on Home, or somewhere of their own? |
| 3 | Results of finished city votes | Home | Feed, Closed tab | Where people look for results. |
| 4 | Issues that ran out of time | Home | Feed, Closed tab, as Expired (D22) | Do people expect expired issues on Home? |
| 5 | See only one topic, like Transport | Home | Not in v4 | Is a topic filter part of Home, or of choosing topics? |
| 6 | Search for an issue | Home | Not in v4 | Easy card. |
| 7 | A list of issues you posted | Profile | Not in v4 (only "Posted by you") | What belongs in Profile. |
| 8 | A list of issues you support | Profile | Not in v4 | Profile, Home or Notifications? |
| 9 | Your votes in past city votes | Profile | "(your vote)" on each result (D20) | Where a private voting history lives. |
| 10 | Your name that others see | Profile | "Posted by Sofia" on the issue page | Profile or Settings? |
| 11 | When a new issue is posted in your topic | Notifications | The bell, "New issue in Transport" (D23) | Easy card for Notifications. |
| 12 | When an issue you support gets 50 supporters | Notifications | Everyone gets "City vote open"; supporters get nothing extra | Should supporters get their own notification? |
| 13 | When your issue runs out of time | Notifications | Closed tab only, no notification (D22) | Should the poster be told when their issue expires? |
| 14 | When a vote you voted in is finished | Notifications | The bell, "Result sent to SMTUC" | Notifications, Home or Profile? |
| 15 | When SMTUC or the Câmara answers | Notifications | The bell and the result page (D21) | Where people look for replies. |
| 16 | Choose the topics you care about | Settings | Onboarding only (D23) | Where topics live after onboarding. |
| 17 | Turn off alerts for a while | Settings | The gear on Notifications (placeholder) | Notification settings: in Settings or in Notifications? |
| 18 | Change your city | Settings | Not in v4 (the feed header says Coimbra) | Settings, Home or Profile? |
| 19 | Change the language | Settings | Not in v4 | Easy card. |
| 20 | Delete your account | Settings | Not in v4 | Settings or Profile? |
| 21 | How it works: from issue to city vote | Help | The three steps in onboarding | Easy card. Does a Help part make sense? |
| 22 | Privacy: who can see your vote | Help | "Your vote is private" after voting (D20) | Privacy: Help, Settings or Profile? |
| 23 | Who gets the results (SMTUC or the Câmara) | Help | "Sent to SMTUC / Câmara Municipal" (D21) | Help or Home? |
| 24 | Report a fake or rude issue | Help | The flag on the issue page (placeholder) | We expect Not sure: it belongs on the issue itself. |
| 25 | Send feedback about the app | Help | Not in v4 | Help, Settings or Profile? |
| 26 | Numbers: how often the city answers | Help | Not in v4 | A trust detail for António. Help or Home? |

**Changing cards or parts:** use **Cards and categories** on the start screen, before the first real session. For example, to test whether city votes need their own tab, add a part called *City votes*. The globe button on each row opens its explanation and the Portuguese texts. Empty Portuguese fields show the English text, so if you change a card's English wording, change its translations too. Each session keeps a copy of the cards it used, so earlier results stay readable, but results only compare well if everyone sorted the same cards.

**Wording, 30 Nov.** After the first team tests (Elizabeth and Jacob), the cards were rewritten in simpler words in all three languages. Update cards now start with *When…* and list cards with *A list of…*. No real participant had sorted the old wording. In those tests, update cards were often put in Home, which suggests Home and Notifications overlap for people: worth reporting even with the new wording.

## 3. Before Monday

1. **Open the link on the laptop you'll use**, signed in to claude.ai. Open the artifact on its own page, not next to a chat, so the board has the whole window. Press F11 for full screen if the board feels cramped.
2. **Do one practice run.** Tick *Practice run* on the start screen and sort a few cards yourself, or ask a friend. Then check that it appears on the Results page. Practice runs are left out of the results unless you tick *Include practice runs*.
3. **Bring a mouse.** A trackpad works, but dragging 26 cards is easier with a mouse.
4. **Have a backup plan:** the file ([`public/card-sort/index.html`](../../public/card-sort/index.html)) also works opened from disk, without internet. In the worst case, the cards are in the table above and can be printed for a paper sort.

## 4. Running a session

About 15 minutes: 2 for the intro, about 10 for sorting, 2 for the questions.

1. On the start screen, check the **participant code** (it suggests the next one: P1, P2…) and press **Start session**. Use codes, not names.
2. Hand over the laptop. **Let them pick their language** at the top of the first screen, then **read it together.** It explains the app in three steps and the task.
3. Say: *"Please think out loud while you sort. There are no wrong answers. We're testing the app, not you."*
4. While they sort, **don't say where cards go.** If they ask, reply *"Where would you look for it?"* If they don't understand a card, point to its **?** instead of explaining it yourself, so every participant gets the same explanation. Notice which cards they hesitate on or move around.
5. Participants can drag cards, or click a card and then click where it goes. Cards can be moved again until they press **Done**.
6. After **Done**, they answer two short questions: which cards were hardest (up to three) and anything else.
7. The last screen shows their sort. **Ask about anything surprising**, for example *"Why did you put this in Settings?"* Write quotes and observations in **Your notes**, then press **Save and finish**.

The **⋯** button on the sorting screen has two facilitator options: *Finish now* (if time runs out, unsorted cards are saved as *not sorted*) and *Stop and throw away*.

## 5. Reading the results

The **Results** page updates as sessions come in:

- **The navigation people expect:** each card under the part where at least half of the participants put it. This is the main answer to "what goes where".
- **No clear place:** cards where less than half agreed. These need a closer look: a clearer name, a different place, or a link from more than one part.
- **Compared with our guess:** the cards where participants disagreed with the team. These are the most useful findings for the next iteration.
- **Where people put each card:** the full table (the *placement matrix*). Each cell is the share of participants who put that card in that part. A ring marks our guess. *Clear* is 70% or more agreement, *Mostly* is 50 to 69%, *Split* is under 50% or a tie. **Copy table** copies it as Markdown for the docs.
- **Hardest cards:** how often each card was picked as hard, put in Not sure, moved again, or had its explanation opened.
- **Sessions:** each participant's sort, language, answers and your notes. Use *Leave out of the results* for a session that went wrong, or *Delete* to remove it.

With 10 participants, one person is 10%. Treat 50 to 60% as a weak result, and check the notes for those cards.

**Exports** (bottom of the Results page): *Every placement* (one row per card per participant) and *Summary table* open in Excel or Google Sheets. *Download backup* saves everything as one file.

## 6. For the report

A starting point for the method section (fill in the numbers):

> We ran a closed card sort with [N] participants on 30 November 2026 to decide the navigation of Instant Democracy. Participants sorted 26 cards, each describing content or an action in the app, into the five parts of the app (Home, Notifications, Profile, Settings and Help) or a *Not sure* pile. They used a drag-and-drop tool on a laptop while thinking aloud, with the cards in a different random order for each person. The tool was available in English, European Portuguese and Brazilian Portuguese, and each card had a short explanation with an example that participants could open. Afterwards they picked up to three cards that were hardest to place. For each card we report the share of participants who placed it in each part, and count 70% or more as clear agreement and under 50% as no agreement.

Useful figures to include: the placement matrix (copied or screenshotted), the list of cards that differed from our guess, and the hardest cards with quotes from the notes.

## 7. If something goes wrong

| Problem | What to do |
| --- | --- |
| The start screen says it can't reach the results store | Keep going. Sessions are saved on the laptop first and upload by themselves when the connection is back. The start screen shows how many are waiting. |
| The page was reloaded or closed during a sort | Open it again. The start screen offers to **Resume** the unfinished session. |
| A test run was saved as a real participant | Results, then Sessions: open it and choose **Leave out of the results** or **Delete**. |
| Two laptops run sessions at the same time | Give each laptop its own codes (for example P1 to P5 and P6 to P10). To save to the same results, each person needs edit access to the artifact (Share menu). Otherwise, use the offline copy on the second laptop and import its backup afterwards. |
| The site isn't working | Open [`public/card-sort/index.html`](../../public/card-sort/index.html) from disk. Afterwards, **Download backup** there and **Import backup** where the other results are. |
| A teammate can't open the link | The artifact is private until it's shared from its Share menu. |
