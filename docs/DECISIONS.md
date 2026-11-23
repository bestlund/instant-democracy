# Design decisions

Every design choice in prototype v4, with the reason behind it. The IDs
(D1, D2…) are referenced in code comments, so you can trace any part of
the UI back to why it looks the way it does. IDs from v3 keep their number;
new ones for v4 start at D17.

**Sources**
- Teacher feedback on Project #2: the small-group concept was too much like a WhatsApp clone.
- New interviews A1 to A4, plus Mariana and Catarina (Elisabetta), and Jesus.
- Personas: Sofia (posts the issue), Francesca (busy, agrees and votes when notified), António (sceptic, needs to trust the result).
- Scenarios: S1 SMTUC bus route (threshold met), S2 Alta noise (threshold not met).
- Usability test of the v2 lo-fi prototype, 8 testers (Carlos, Jorcag, Lucia, Duarte, Gil, Yuan, David, Marko). Findings that still apply are kept below.

---

## Overall

### D1. Monochrome first, accents later
Black, white and greys only (`tailwind.config.js`). One black primary button per screen; everything else white or light grey.
**Why:** Structure and wording first, colour in a later iteration. All text meets 4.5:1 contrast. Unchanged from v3: the visual design stays, only the concept changed.

### D2. Mobile only, shown in an iPhone frame on a laptop
On a phone the app fills the screen. On a laptop it sits in an iPhone frame at real size (390 × 844), with the facilitator controls next to it (Reset demo, Close the city vote).
**Why:** The app is used in the browser on your phone. Reset (also `/#/reset`) gives every tester the same starting point.

### D16. Links work on any host
Hash links (`/#/issue/bus-polo-ii`).
**Why:** Vercel and other static hosts serve them without rewrite rules, and refreshing never gives a 404 during a test.

### D17. One city, no groups
You see the issues for the city you're in (Coimbra, faked geolocation). There are no groups to create, join or invite people to.
**Why:** Teacher feedback (too much like WhatsApp), and scale is what makes the idea work: in a five-person flat a 4 to 1 vote shows who the 1 is; in a city vote of 600 your vote disappears into the total. Geolocation shows you're in Coimbra, not that you live there, but at hundreds of votes a few outsiders don't change the result.

### D15. Things that aren't designed say so instead of doing nothing
Profile (feed), settings (notifications) and report (issue page) are icons only. Tapping one shows "… isn't part of this prototype".
**Why:** Scope rule from teacher feedback. A dead tap makes testers think the app is broken (v2 test).

---

## Onboarding and feed

### D23. Topics decide which new issues notify you; votes reach everyone
Onboarding asks which topics you care about (Transport, Noise, Streets, Events, Parking). New issues only notify you in those topics. City votes opening, results and replies notify everyone.
**Why:** The threshold exists so the whole city isn't pinged by every complaint ("everyone would mute the app"). Once 50 people agree, it concerns everyone. Onboarding also explains the idea in three lines, so the stages on the issue page aren't a surprise.

### D4. A bell for notifications
The bell at the top right collects new issues in your topics, votes opening, results and replies. Every row opens the issue page.
**Why:** Kept from v3 (David suggested it, Duarte liked seeing "the most important thing I have to do"). It's how Francesca, who only cares a little, gets pulled back in (T3).

### D9. What needs you comes first
Open issues are sorted: city votes you haven't voted on → whatever closes soonest → newest.
**Why:** Kept from v3. The most important thing to do is always at the top.

### D25. Open / Closed instead of Open / Decided
The feed reuses v3's segmented control. Open holds issues gathering support and open city votes; Closed holds decided and expired issues.
**Why:** Expired issues weren't decided, so "Decided" would be wrong for them.

### D8. Countdown only when less than 24 hours are left
"Expires in 5h" or "Closes in 3h" under 24 hours, otherwise the day ("Closes Wed"). On feed cards the deadline only shows when it's urgent.
**Why:** Kept from v3. If everything counts down, nothing feels urgent.

### D24. "+ New" goes straight to posting an issue
**Why:** In v3 "+ New" opened a sheet because there were four things to create (D6, 4 of 8 testers pressed "+ New" first). Now an issue is the only thing you can create, so the sheet would be an extra tap.

---

## The issue page

### D18. One page that changes with the stage
An issue goes Support → City vote → Result, or Support → Expired. It has one page that shows the current stage, with a small track at the top (Support, City vote, Result).
**Why:** When the bus issue reaches 50, the tester sees it turn into a city vote right there ("watch it hit 50"). Notifications always open the current stage, never an old one. The track shows where the issue is and what comes next, which is new to everyone.

### D19. "Support" first, "Agree / Disagree" only in the vote
In the first stage you *support* an issue (34 of 50 supporters). Only the city vote asks Agree or Disagree. The stages also look different: a progress bar while gathering support, a black "City vote open" chip during the vote.
**Why:** Using "agree" for both would make a tester who already agreed think they had voted. The team docs still say "50 agrees"; the UI uses "supporters" for the same thing. In v2, 3 of 8 testers mixed up two things that looked alike (groups and discussions), so the two acts have to look and sound different.

### D20. Votes are always private, final, and nobody's name appears
There is no "Vote as" choice and no list of who has voted. After voting you see "Your vote is private" and what you voted (only you can see it). Your vote can't be changed.
**Why:** Jesus wants his vote anonymous; Mariana and Catarina don't mind. Private votes with public totals work for both. At city scale, showing who has voted (v3 D11) makes no sense. One vote per person is a rule of the concept.

### D12. The split is hidden until the vote closes
During the vote you only see "412 votes so far". The agree/disagree percentages appear when it closes.
**Why:** Kept from v3, made stricter. If you can see one side winning, you're likely to follow it (bandwagon effect) instead of deciding yourself.

### D21. Who gets the result is shown before the vote, not only after
Post issue, the support stage and the vote all say where the result will go ("the result goes to SMTUC (Coimbra's city buses)"). The result page shows "Sent to SMTUC", when, and their reply.
**Why:** A1 would only use the app if results are guaranteed to reach someone who can act; Mariana (and the Ines scenario) didn't know which authority to contact; António needs to trust that it reaches someone. Transport goes to SMTUC, everything else to the Câmara Municipal.

### D22. Expired issues say why
"It didn't reach 50 supporters in time. Issues have 7 days to get 50, so there was no city vote." and "Nothing was sent to Câmara Municipal."
**Why:** S2 and T8: the poster should see what happened instead of the issue just disappearing.

### D26. The main action is in the footer
Support and Vote sit in the black button at the bottom of the screen, where "+ New" is on the feed.
**Why:** HAM (adaptive): touch controls sized for one-thumb use, voting on the go.

### D28. Votes come in live after the city is notified
When the bus issue reaches 50, the vote count starts at 0 and climbs over the next few minutes (simulated).
**Why:** It shows that the whole city was notified and is voting, which is the point of the threshold. A vote that opened earlier (stadium roadworks) shows its full count.

---

## Running tests

### D27. Facilitator closes the city vote
"Close the city vote" next to the phone frame (or `/#/close-vote` on a phone) closes the bus issue's vote, sends the result to SMTUC and adds their reply, with notifications. The facilitator says "imagine it's three days later".
**Why:** A real city vote is open for three days, but flows 3 and 4 have to happen in one session. A button outside the app keeps the app itself realistic. The bus issue starts at 49 of 50 (not 48) so the tester's tap is the one that opens the vote.

---

## Dropped from v3
These came from the small-group concept and no longer apply:
- **D3** Groups and discussions must look different: there are no groups.
- **D5** One status line per group: no group list.
- **D6** "+ New" sheet: replaced by D24.
- **D7** One screen for discussions and polls: replaced by D18. Comments are out of scope.
- **D10** Every decision says who takes care of it: replaced by D21, the responsible entity.
- **D11** Who has voted is visible: replaced by D20.
- **D13** Anonymous by default, named optional: votes are always private (D20); no comments.
- **D14** Chat-style comment bar: comments are out of scope.

## Open questions
- **Extending the expiry** at around 30 supporters, so close issues get more time: future work for the report.
- **Duplicates:** the UED has Post issue warn about similar issues (merge). Not built in v4.
- **Abuse:** no moderators; the 50-supporter threshold filters junk, and the report icon is a placeholder.
