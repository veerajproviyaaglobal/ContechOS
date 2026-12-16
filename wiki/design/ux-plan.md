---
id: CX-UX-PLAN
title: "UX plan for prototype 2"
project: contechos
lane: design
sublane: null
doc_type: plan
areas: [prototype, product]
access: team
owner: lead-dev
status: canonical
audience: internal
last_reviewed: "2026-12-04"
review_every_days: 90
links_to: [D-CX-025, D-CX-027, D-CX-029, CX-PRODUCT-V1]
aliases: ["11-ux-plan.md"]
source: null
source_sha: null
ingest: true
---
# UX plan for prototype 2

The UX audit and plan for prototype 2 (3 Dec 2026): what was wrong, the main actions, three navigation options, each top screen's one job, build waves.
Section 7 records the senior review and every change built on 4 Dec 2026; decided items are decision files (N1: D-CX-025, N3: D-CX-029).
Drafted by an AI session for the lead dev: nothing here is decided unless a decision file says so.

**Status:** draft, 3 Dec 2026. Claude's audit and recommendations. **Nothing here is decided** until Veeraj says yes; decisions then move to `06-decisions.md`.
**What it is for:** the second, bigger prototype. The two founders click through it on a call to see how their concept should look and work. It is a prototype, not the app: demo data, no backend.
**How we build it:** the screens in front of the eyes first, one at a time. For each screen we decide its one job, its one main action and what goes where, then build it.

---

## 1. The audit in short

### What is wrong today (Figma and prototype 1)

| # | Problem | Where | Why it matters |
|---|---|---|---|
| 1 | **"Create" means nothing.** In prototype 1 it opens only the need screen. In Figma it opens a sheet with three different things (need, offer, evidence) | Nav centre button | The most visible button in the app doesn't say what it does |
| 2 | **Create and Discover overlap.** Both start with "describe what you need" | Nav | Two doors to the same room; the user has to guess which |
| 3 | **REX is a whole tab** but is read-only and rarely opened on its own | Nav | Wastes one of five slots. Proof belongs **next to what it proves** (a company, a match), not in a library tab |
| 4 | **Network has no home.** Connections, introductions and messages are only reachable through the profile | Nav | "Connect" is half the promise of the product, and it's buried |
| 5 | **Home doesn't say what to do now.** It shows a slogan, a big photo of the active need and a list | Home | Rule 5: "the user always knows what to do next". Home should be the to-do list, not a poster |
| 6 | **"Pass / Connect" on full-screen people cards** feels like a dating app | Match screen | Rule 6: no social-media mechanics. The founders may read it as Tinder for construction |
| 7 | **Two versions of the need flow** ("Core ·" and "Needs ·") | Figma | Open decision P3 |
| 8 | **Too many steps before a match:** create → confirm → context → intents → matches | Figma | Rule 1: complexity belongs in the backend. Context and intents should be optional detail inside "confirm" (P5) |
| 9 | **QR is the guaranteed method but has no screen**; NFC has 12 | Figma | The demo should show what will actually work on the day |
| 10 | **No "after the event" moment** (the recap that turns a visitor into a user) | Figma | It's the business engine: events bring people in, the recap keeps them |

### What is good and stays

- The **need → matches → match with evidence → introduction** flow. It is the heart and it reads well.
- **Match label + one plain reason** ("Mutual opportunity · Earthworks analytics, seeking a local partner").
- **Event check-in + exchange contacts** as one orange action on the event screen.
- The **NFC/QR icon in the top bar**: one tap to swap contacts from anywhere.
- **Profile through the avatar**, not a tab.

---

## 2. The main actions (the CTAs)

The product promise is "Tell us what you need. We'll help you find who can help." So the main actions, in order of importance:

| # | Action | What the user does | Where it lives |
|---|---|---|---|
| 1 | **Post a need** | Says a problem in plain words (type or voice) | Centre button, and the top of Home |
| 2 | **Connect / ask for an introduction** | Reaches the right person from a match | Match screen, profiles |
| 3 | **Exchange contacts** | Tap phones or scan QR at an event | Top-bar icon, Events |
| 4 | **Act on what's waiting** | Answer an intro, confirm a meeting, read new matches | Home (the "next up" list) |
| 5 | **Add field proof** | Record what worked, after a meeting or pilot | Centre button, and prompted after a pilot |

**One screen, one orange button** (brand rule): every screen picks exactly one of these.

---

## 3. The navigation: three options

The bar has five slots. The question is what the centre button does, and which four tabs sit around it.

### Option A (recommended): **Home · Discover · ＋ · Events · Network**

```
 ┌──────┬──────────┬─────┬────────┬─────────┐
 │ Home │ Discover │  ＋  │ Events │ Network │
 └──────┴──────────┴─────┴────────┴─────────┘
            ＋ opens a small sheet:
            ● I need…        → post a need      (main, orange)
            ● I offer…       → share a capability
            ● I can prove…   → add field proof
```

- **Home** = what to do now. **Discover** = find (search + matches + proof). **＋** = say something. **Events** = the event door. **Network** = people you know, intros, messages.
- The ＋ sheet uses the **four pillars** every profile already has (WE NEED, WE OFFER, WE KNOW): the button finally means something.
- REX moves into Discover ("Evidence" filter) and onto every company and match.
- **Same as the recommended call already in `06-decisions.md` (N1).**

### Option B: **Home · Discover · Events · Network**, no centre button

- An **"Ask" bar** sits at the top of Home and Discover ("What do you need today?"). Offer and proof live on the profile.
- Cleanest bar, and no ambiguous button at all.
- Downside: posting a need is less visible on other screens, and offering or proving gets buried.

### Option C: keep Figma's **Home · Discover · Create · Events · REX**, just fix the labels

- Least change from what the client approved in November.
- Downside: problems 1 to 4 from the audit remain. Network still has no home.

### Roles (contractor, solution provider, investor, expert, university)

- **Same bar for everyone** in the prototype. One bar is easier to demo and to learn.
- What changes per role is **what Home shows first**: a contractor sees their needs and matches; a solution provider sees "needs you could help with". Show one role in the prototype, mention the other on the call.

---

## 4. Each top screen: its one job

| Screen | One job | The one orange action | What's on it (top to bottom) |
|---|---|---|---|
| **Home** | "What should I do now?" | **Post a need** (if none) or **Review new matches** | Greeting + ask bar · "Next up" list (intro waiting, meeting today, 2 new matches) · your active need with match count · today's event, if any |
| **＋ sheet** | "What do you want to say?" | **I need…** | Three rows: I need / I offer / I can prove. One line each saying why |
| **Need input** | Describe the problem | **Find who can help** | One big text box with voice · suggested chips appear as you type (place, project, outcome) |
| **Confirm need** | "Did we get this right?" | **Show matches** | What we understood, as label-over-value rows, each tappable to fix · optional "add detail" (context, constraints) folded away |
| **Matches** | "Who can help, and why?" | (none: each card opens) | Count + need summary · cards: name, label (Strong / Good / Exploratory / Mutual), one-line reason, proof badge |
| **Match detail** | "Should I reach out?" | **Ask for an introduction** | Who they are · why they fit (3 reasons) · the proof (REX, client-confirmed) · the person to talk to |
| **Discover** | Find anything | (none: search is the action) | Search bar · filters (people, companies, capabilities, evidence) · "suggested for your need" |
| **Events** | "What's happening at my event?" | **Exchange contacts** (on the day) / **Check in** (before) | Event card · your pass (QR) · today's agenda · your meetings |
| **Network** | "Who do I know, what's pending?" | (none, or **Reply** when something waits) | Waiting on you (intros, requests) · messages · connections · opportunities (simple pipeline) |
| **Profile** | "Who am I here?" | **Complete your profile** (unlocks matches) | The four pillars · proof · completeness |

---

## 5. Build order (front of the eyes first)

Each wave is something the founders can click through on its own.

| Wave | What | Screens | Why first |
|---|---|---|---|
| **1** | The heart | Home, ＋ sheet, need input, confirm need, matches, match detail, intro sent | The first two minutes of the call. It's the whole promise |
| **2** | Connect | Network tab, company profile, person profile, conversation | Where the intro leads |
| **3** | The event door | Events tab, pass and check-in, QR / NFC exchange, after-event recap | How users arrive; the business engine |
| **4** | Proof and outcomes | Evidence in Discover, REX detail, add field proof, opportunity → pilot (light) | The moat, shown where it matters |
| **5** | Around it | Sign in, sign up (event 60-second version), profile edit, settings, empty and error states | Needed, but nobody judges the concept by them |

---

## 6. Decisions Veeraj makes before wave 1

| # | Question | Recommended |
|---|---|---|
| **N1** | The navigation bar | **Option A: Home · Discover · ＋ · Events · Network** |
| **N2** | The centre button | **A ＋ that opens "I need / I offer / I can prove"**, "I need" in orange |
| **N3** | Pass / Connect on people cards | **Drop the swipe feel.** Cards in a list, one "Ask for an introduction" on the detail screen |
| **P3** | Which Figma need flow | Take "Needs · Home" for the input (voice box, recent need) and "Core ·" for the rest |
| **P5** | Context and intent screens | Folded into "Confirm need" as optional detail |
| **R1** | Which role the demo shows | **John, contractor at MetroBuild** (same cast as prototype 1) |

---

## 7. Revised after a second, senior review (3 Dec 2026)

What changed from sections 3 to 6, and why. Built in `prototype-2/` (wave 1 start).

| # | Was | Now | Why |
|---|---|---|---|
| 1 | ＋ opens a sheet, then you pick "I need" | **＋ ("New") opens the composer straight away, in "I need" mode.** "I offer" and "I can prove" are two chips at its top | The main action of the whole app must be one tap, not two. The chips still make clear what ＋ can do |
| 2 | Home: greeting + ask bar + list | **Home's huge line is the count of what waits: "3 things need you."** Item 01 is a card with the screen's one orange button ("Pick a time to talk"); 02 and 03 are numbered hairline rows | Rule 5 (always know the next step) made into the loudest thing on screen. The big type does the work, as the brand asks |
| 3 | The need flow ends on a list of matches | **The need gets a hub:** its matches, intros and meetings in one place, with a status. Opportunities live there, not in Network | The need is the main object of the product; everything a user does hangs off it. Next to build |
| 4 | AI understanding shown only after submit | **"We heard" tags appear live as you type** (place, sector, goal) | Shows the AI working before the user commits: the hotspot moment, and it builds trust |
| 5 | Examples nowhere | **"Or try one"** under the composer: the other 3 demo scenarios | Lets the founders see breadth (finance, market entry, research) in one tap |
| 6 | — | **Network tab = the connections list of prototype 1** until wave 2 | No dead tab while we build |

Still open from section 6: P3. **N3 decided 4 Dec 2026 by Veeraj: the swipe stays** (see below). Both come up when we rebuild Matches and the match detail.

**Built 4 Dec 2026 (wave 1, the heart):** Home → New → Confirm need → **need hub** (status steps, Matches 4 / Intros 1 / Meetings 1) → **match detail** (label, why it fits, open point, field proof, who to talk to, one orange action) → ask for an introduction → intro sent → back to the hub. The Pass / Connect swipe card is gone from the flow (N3): its old link now opens the match detail. Labels shown: Strong fit, Mutual opportunity, Good fit, Exploratory. Never a percentage.

**4 Dec 2026, nav back to the decided bar:** the prototype's last tab is **REX** again (Home · Discover · New · Events · REX), as Veeraj decided on 2 Dec (N1 in `06-decisions.md`, as in Figma). The swap to Network in section 7 was only this plan's recommendation. Network (connections) stays reachable from the profile and the presenter list, not the bar. Nav look: Veeraj's pick D, a floating glass bar; the tab you are on shows its icon solid, lifted, with its name under it, no shape behind.

**4 Dec 2026, Home rebuilt by UX priority (built, waiting for Veeraj's yes):**

- **What the founders' Home meant.** Greeting + "Your next big move starts here." = warmth and the brand voice. **"Your active need"** = a big card showing the user's own need and its progress (not a feature showcase). **"Ready to move"** = the next actions the platform prepared for that need (relevant capabilities, a meeting today).
- **New order, top to bottom, and the law behind each:**
  1. Greeting + huge line "3 moves are ready." — the count of what waits (Zeigarnik: open tasks pull people back).
  2. The moves, first one as a card with the screen's one main button, 02 and 03 as rows — urgent, time-bound things first (serial position; Von Restorff: one standout action).
  3. **Your active needs**, a swipe row: each need is a photo card, the next one peeks in from the right so the user knows it scrolls; the last card is "Post a new need".
  4. **Today**: the event.
- "Pick a time to talk" is navy, not orange: the nav's **New** is the one orange on this screen. **Reversed 4 Dec 2026:** every page's main action is orange, beside the nav's New (`04-brand.md`).
- The founders' tagline fits a first visit (no moves yet), not the daily Home.
- **Five fixes, same day:** (1) move 01 opens Maya's meeting with the time picker open; move 02 opens its own **GeoTrack meeting** (in person, today 14:30, Innovation Hall room B). The need hub and the Events agenda link to the same two meetings. (2) The "New need" link is gone; posting a need has two doors only: the nav **New** and the last rail card. (3) The need cards sit inside list items, so screen readers still call them links and buttons. (4) **Empty state** "All caught up." carries the founders' tagline (screen `home-clear`, in the jump list). (5) Each move keeps a plain label (Introduction, Meeting, New matches) under the word "moves".

**4 Dec 2026, needs first (Veeraj):** Home order is now greeting + "2 needs. 3 moves." → **Your active needs** → **Ready to move** (01 card, 02, 03) → Today. The need is the main object, so it leads. Need card style: Veeraj's pick **D, Progress** from a six-option gallery (`BRAIN/design/jobs/2026-12-04-contechos-needcard/`): white card, small photo thumb, the four status steps (confirmed, matching, in progress, resolved) as a bar, then matches, intros, meetings. No coloured wash over photos.

**4 Dec 2026, Ready to move rebuilt:** Moves defined in `02-product.md` (one verb each, today → waiting on you → new, top 3 on Home + See all). Shown as a **ledger** (When · Move · Do under a bold rule), Claude's pick E from a six-style gallery (`BRAIN/design/jobs/2026-12-04-contechos-moves/`), **waiting for Veeraj's pick**. New screen `moves` (See all), grouped Today · Waiting on you · New. Demo: 6 moves; Home says "2 needs. 6 moves."
Known gaps: Sofia's "Answer" opens her match page (its button still says "Ask for an introduction", not accept / decline); Lucia's "View" opens the connections list, not her profile.

**4 Dec 2026, Home's last section is Your events (Veeraj: "Today doesn't make sense"):** the event you are at, live (breathing green dot, Day 1 of 2, until 18:00), its next session, and two equal buttons: Your pass and Agenda. Under it, the next event you are registered for as a dated row (18 Feb, Infra Week Bajío). "All events" opens the Events tab. Replaces the single "Today" row.

**N3 decided, 4 Dec 2026 (Veeraj: "the swipe field is important ... the whole point of swipe is a swipeable feature"):** new fits are reviewed in a swipe stack (`#/review`). Right = ask for an introduction, left = pass, tap = full match detail. The card shows the data with the photo: label, why, three reasons, open point, proof numbers, contact. No big Pass / Ask buttons: those made the swipe pointless. Two small round buttons remain as the accessible alternative. After the last card: "All reviewed." with each decision listed. Entry points: Home's "2 new fits" move (Review) and a "new fits to review" row on the need hub.

**Swipe placement, 4 Dec 2026 (Veeraj said yes after the concept check):** Discover = find, and the swipe is the MATCH step, so Discover opens on **For you** (the stack). Search moved to a button left of the chips (`#/discover-search`), so the card keeps the height it needs on a phone. Network was ruled out (people you already know). Home was ruled out as the home (Home = what to do now) but keeps two doors: the "new fits" move and a live "N new" marker on the need card. Not built yet: the event recap door ("people you did not meet"), as no recap screen exists.
