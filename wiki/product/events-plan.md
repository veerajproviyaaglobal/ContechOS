---
id: CX-EVENTS-PLAN
title: "Events: analysis and plan"
project: contechos
lane: product
sublane: null
doc_type: plan
areas: [product, prototype]
access: team
owner: lead-dev
status: canonical
audience: internal
last_reviewed: "2026-12-04"
review_every_days: 90
links_to: [D-CX-040, D-CX-041, D-CX-057, CX-PRODUCT-V1]
aliases: ["12-events-plan.md"]
source: null
source_sha: null
ingest: true
---
# Events: analysis and plan

The Events tab as "your event, at the moment you are in it": what the founders want events to do, the audit, the plan and the senior review.
Built in prototype-2 on 4 Dec 2026 (D-CX-041, changed the same day by D-CX-040); the full event flow came after it (D-CX-057).
Where this plan and the decisions differ, the decision files win.

**Status:** **Built** in `prototype-2` (4 Dec 2026), after Veeraj asked for a senior audit first. Section 6 is that audit; where it differs from sections 4 and 5, section 6 wins. Decision row in `06-decisions.md`. **Changed the same day:** Veeraj found "Your plan today" confusing ("it is an event section… it should not be this organized"), so audit fix 3 is reversed: the tab shows the event's own agenda, plain, with your meeting tagged; no saved sessions. Two small changes found while building: what is over today folds behind "3 earlier today", so the now line sits at the top; event full and cancelled are reached from the jump list only (no event you cannot attend exists in the demo yet).

---

## 1. What the founders want events to do

From the founders' text (`source/01-product-brief.md`, `source/06-founders-design-direction.md`, `source/02-technical-architecture-v0.2.md`):

- **Events are the front door, not a separate product.** "Event Mode is an acquisition wedge." People arrive through an event; the need engine is why they stay.
- **The problem they name is the "post-event void":** "Connections made at trade shows and summits fade into buried email chains."
- **The promise:** "Live Event Mode turns event networking into active platform projects."
- **The flow:** Event → Profile → Need / Offer → Match → Meeting → Follow-up → Opportunity.
- **Event day:** sign up in 30 to 60 seconds, start networking at once. Venue Wi-Fi is bad, so the pass, agenda and contacts must work offline.
- **After the event (24 to 72 h):** "You made 12 connections. Complete your profile to unlock matches you didn't meet."
- **Who pays:** organisers. So the attendee's experience is what the organiser buys.

**In one line:** the Events tab exists to make sure **nobody you meet at an event is lost**, and that the best people there are met.

---

## 2. What the prototype does today

| Screen | What it shows |
|---|---|
| **Events tab** | "MEET THEM IN PERSON.", one event photo with a navy wash, check-in row, orange "Exchange contacts", agenda today, meetings, people to meet |
| **Event** (detail) | Photo, date / hours / place, Exchange contacts + Check in, About, attendee numbers, people, full agenda |
| **Your ticket** | QR pass and a Check in button |

---

## 3. What is wrong, and why

### A. Intention: the tab only covers one moment
1. **Only "during" exists.** An event has three times: **before** (prepare), **during** (meet), **after** (follow up). The prototype has no "before" and no "after".
2. **The founders' core problem is missing.** There is no post-event screen at all: no "you met 12 people", no follow-ups, no "people you didn't meet". The "post-event void" is exactly what the app leaves empty.
3. **No list of your events.** The tab is one event. Past events (and their contacts) and upcoming ones have no home.

### B. Hierarchy: the screen does not say what to do now
4. **Three actions compete:** Check in (link), Exchange contacts (big orange), Full agenda. Hick's law: more equal choices, slower decisions.
5. **Two oranges on one screen** (Exchange contacts and the nav's New) breaks the brand rule "one orange per screen".
6. **The organiser's content sits above the user's.** On Event, date, hours, about and attendee counts come before "your next thing". At a venue the user needs **now / next**, not the brochure.
7. **The Events tab and the Event screen repeat each other** (same photo, same actions, same agenda, same people). Two screens, one job.

### C. Content: the parts that matter most are weakest
8. **Agenda and meetings are split.** Sessions in one list, your meetings in another, though both are "where I need to be at what time". No "now" line.
9. **"People to meet here" is a dead end:** two names, no verb, not linked to the swipe stack (Discover For you already has "At ConTech Connect" cards).
10. **Check-in is three things:** a status row, a link, and a Check in button on the ticket screen. It should be one state: not checked in → checked in.
11. **The photo has a navy wash**, which Veeraj rejected on 4 Dec ("the colored blur does not really match my vibe").

### D. Access: the venue is a hard place to use a phone
12. **Glanceable:** at a stand, with one hand, in a crowd. The next thing must be readable in one second (big type, one line).
13. **Offline:** nothing says the pass and agenda work without signal. Users will not trust it at the door.
14. **The pass needs a fast path:** one tap from the tab, full brightness, big QR, the name readable by staff.
15. **States from Figma are missing:** event full, cancelled, check-in not recorded, no shared meeting slots, reschedule a meeting.

---

## 4. The proposal: one tab that changes with time

**Events = "your event, at the moment you are in it".** The tab knows whether an event is coming, live or over, and shows that moment's job first.

```
          BEFORE                     DURING                       AFTER (24–72 h)
   ┌──────────────────┐      ┌──────────────────────┐     ┌────────────────────────┐
   │ Countdown        │      │ Pass / Check in      │     │ "You met 9 people"     │
   │ Your pass        │  →   │ Now · Next timeline  │  →  │ Follow up each one     │
   │ Who to meet      │      │ People here for you  │     │ People you didn't meet │
   │ (swipe, book)    │      │ Exchange contacts    │     │ Turn into a need       │
   │ Pick sessions    │      │ Met so far: 4        │     │ Rate the event         │
   └──────────────────┘      └──────────────────────┘     └────────────────────────┘
```

### The Events tab, top to bottom
1. **Your events strip:** small date tiles in a row: the live one first (green live dot), then upcoming, then past (with a "follow-ups waiting" count). Tapping one switches the screen below. Replaces the single hero photo.
2. **The moment block** (changes with time; holds the screen's one main action; **orange since 4 Dec 2026**, see `04-brand.md`):
   - **Before:** "In 3 days." Your pass (ready offline), "Book meetings" → the swipe stack filtered to this event.
   - **During, not checked in:** "Check in" (one button; once done it becomes "Checked in 09:12" with the pass one tap away).
   - **During, checked in:** **Now / Next**: the next thing in big type ("11:00 · Field proof talk · Room B · in 12 min").
   - **After:** "**You met 9 people.** 6 need a follow-up." → the recap.
3. **Today's timeline:** sessions and your meetings in **one** list, with a live "now" line. Your meetings stand out (face + place). Tap a session to save it; tap a meeting to open it.
4. **People here for you:** a face row ("8 people here fit your needs") → the swipe stack filtered to "At this event". Swipe right asks for a meeting here, not just an intro.
5. **Met so far:** the contacts you exchanged today (NFC or QR), each with its note. This is the seed of the recap, so nothing is lost.

### Other screens
- **Event info** (the current Event screen, slimmed): about, venue, map link, full agenda, organiser. Reached by tapping the event name. No repeated actions.
- **Pass:** full-screen QR, brightness up, name large, "Works offline".
- **Recap (new, the founders' core screen):** "You met 9 people at ConTech Connect." Each contact with one verb (Follow up, Book a call, Turn into a need); then "**3 people you didn't meet**" → swipe stack; then "Complete your profile to unlock more matches".
- **States from Figma:** check-in not recorded, event full, cancelled, no shared slots, reschedule a meeting.

### Rules this follows
- **One main action per moment**, in navy (the nav's New keeps the one orange).
- **Time decides order:** now first, then next, then later (same rule as Moves).
- **Nothing met is lost:** every exchange lands in "Met so far" and then in the recap.
- **No wash on photos.** Event pictures sit clean, as on the need cards.
- **Works offline,** and says so on the pass and agenda.
- **Every screen opened from a button has a back button.**

---

## 5. How it would be built (intern-sized pieces)

| # | Piece | Size |
|---|---|---|
| 1 | Events tab: events strip + the moment block (before / during / after states) | Medium |
| 2 | Today's timeline: sessions + meetings merged, now line | Medium |
| 3 | People here for you → swipe stack with an "At this event" deck | Small (the engine exists) |
| 4 | Met so far + the recap screen | Medium |
| 5 | Pass full-screen, check-in as one state | Small |
| 6 | Event info slimmed (remove the repeats) | Small |
| 7 | Figma states: not recorded, full, cancelled, reschedule | Small each |

Home's "Your events" section stays as it is; its buttons will open the new screens.

---

## 6. Audit of this plan (4 Dec 2026, before the build)

Checked as a senior event-app designer and engineer. Twelve gaps found in sections 4 and 5, each fixed here.

| # | Gap in the plan | Why it matters | Fix |
|---|---|---|---|
| 1 | A tab that "changes with time" can confuse: the same tab looks different on different days | Users must always know which event and which moment they are looking at | The strip shows every event with its state (**Live**, a date, **Past**); the selected one is outlined. The big line names the moment in words ("Day 1 of 2."), never by colour alone |
| 2 | "Now / Next" had no clock | "In 12 min" means nothing without a known now | The demo has one clock: **Wed 2 Dec, 12:10**. Everything (Home, Events, connections met at 10:15 and 11:42) agrees with it. Home's "Next · 11:00" was already in the past: fixed |
| 3 | Next = the next session in the hall | The user's own plan matters more than the hall's | **Your plan** = sessions you saved + your meetings. "Next" is the next thing on your plan (14:30 Meet GeoTrack). The full hall agenda stays on the timeline, unsaved items quieter, with a save toggle |
| 4 | Check-in as a self-service button only | At real venues staff scan your pass at the door | The pass is the check-in: "Show this at the door". For a door without staff, "Check in myself" (Figma's "I'm at the venue"). Once in: "Checked in 09:12" |
| 5 | People here → Discover | Leaves the event context; the back button would go to Discover | Its own screen inside Events (**People here for you**), same swipe engine, an event deck. Right = **Ask to meet here** (not an introduction: you are in the same hall) |
| 6 | "Met so far" had no data source | A list that cannot be opened is a dead end | It reads the real contacts exchanged by NFC / QR at this event (Diego 10:15, Maya 11:42). Each opens its connection |
| 7 | Recap used made-up numbers ("9 people") | The founders will tap it | The past event is the **Rail Infrastructure Forum, Monterrey, 18 Nov**, where Sofia and Lucia were met (already in Connections). Its recap is built from them |
| 8 | Recap had one verb for everyone | Each contact is at a different step | One verb per person from their state: Lucia **Follow up** (no reply yet), Sofia **Answer** (she asked to meet) |
| 9 | "Before" had nothing to do | A countdown is not a job | Before = **Get ready**: your pass (saved offline), **who to meet there** (swipe deck for that event), save sessions |
| 10 | Two oranges, and "one main action" not defined per state | Brand rule; Hick's law | On the tab the nav's New owns orange. Each moment has one navy main action: before **Who to meet**, during **Check in** then **Exchange contacts**, after **Follow up** |
| 11 | Figma states listed but with no way to reach them | Founders cannot see them | Each state is a real screen: check-in not recorded (from the pass), event full and cancelled (from an event you cannot attend), no shared slots (from Reschedule). All in the jump list too |
| 12 | Offline only promised | Trust at the door | "Saved for offline" shown on the pass and on Your plan |

### Not in this build (named, so they are not forgotten)
- **Find events** (browse public events): attendees arrive by invitation from organisers today. Later.
- **Organiser tools** (create event, attendee import): the web console, the licensed product. Not in the attendee app.
