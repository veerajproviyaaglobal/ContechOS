---
id: CX-PRODUCT-V1
title: "V1 product: scope, objects, flows and rules"
project: contechos
lane: product
sublane: null
doc_type: product
areas: [product]
access: team
owner: lead-dev
status: canonical
audience: internal
last_reviewed: "2026-12-04"
review_every_days: 90
links_to: [CX-PRODUCT, CX-SYSTEM, CX-EVENTS-PLAN, CX-REX-PLAN, D-CX-028]
aliases: ["02-product.md"]
source: null
source_sha: null
ingest: true
---
# V1 product: scope, objects, flows and rules

What V1 contains, the seven object families, the main flows, the statuses of each object and the rules every screen follows.
Also the Moves ("Ready to move") rules, how a match is shown, onboarding rules, the six UX rules and the demo dataset.
How it is built is in CX-SYSTEM; the Events, Create and REX feature plans are separate pages in this lane.

Sources: `source/01-product-brief.md`, `source/02-technical-architecture-v0.2.md`.

## V1 scope

| # | Area | What it contains | V1 level |
|---|---|---|---|
| 1 | **Discover** | Need in natural language, AI interpretation, results with explanations | Core |
| 2 | **Search and add** | One search for people, companies, capabilities, needs, knowledge; connect directly | Core |
| 3 | **Connect** | Profiles, connections, introductions, network, messaging | Core |
| 4 | **Opportunities** | Simple pipeline | Core, simple |
| 5 | **Event Mode** | Agenda, QR exchange (NFC under test), quick signup, meetings, post-event follow-up. The Events tab changes with the moment: before (get ready), during (your plan, people here, met so far), after (the recap). See `12-events-plan.md` | Core |
| 6 | **Knowledge** | Curated REX and webinar library, plus Silver REX. In the app the REX tab is a proof desk: results waiting for you to confirm, your own proof and where it stands, then the library (`14-rex-plan.md`) | Core |
| 7 | **Pilot Management** | Charter, KPIs, check-ins, outcome | Private beta, behind a flag |
| 8 | **Settings** | MFA, teams, language, privacy, notifications | Core |
| 9 | **Billing** | Entitlements only; invoicing by hand | Minimal |

## The object model: seven families

| Family | Contains |
|---|---|
| **Actors** | People, organisations, experts, institutions |
| **Capabilities** | Technologies, products, services, expertise, research, financing, implementation, equipment, data, certification |
| **Intents** | Needs, offers, looking-for, availability (solve, source, grow, connect, partner, fund, research, pilot, buy) |
| **Context** | Projects, assets, lifecycle, geography, requirements, regulations, constraints |
| **Relationships** | Connections, introductions, matches, opportunities, partnerships |
| **Evidence** | Deployments, case studies, REX, certifications, references, outcomes |
| **Outcomes** | Meetings, pilots, contracts, collaborations, results, impact |

**Matching rule:** combine **capability + context + evidence + feasibility + ability to act**. Never just "technology A → company B".

**Kept as hidden data, never shown as the model:** lifecycle P0–P6, technology nature T1–T4, impact vector V1–V3 (carbon/ESG, productivity/ROI, human/risk/compliance), and TRL.

## The main flows

### A. Need-led (the heart of the product)

```
Describe need (type or speak)
  → AI structures it → user confirms or edits   ("Confirm Need")
  → matches shown, each with a reason            ("Discover Matches")
  → open one: fit + evidence                     ("Match & Evidence")
  → company profile
  → request introduction
  → meeting → opportunity → pilot → outcome → REX
```

### B. Event-led

```
Arrive at event → sign up in 30–60 s (name, company, role, one need)
  → swap contacts by QR (NFC if the test passes) → add note and tags
  → meetings during the event
  → 24–72 h later: summary + "complete your profile to unlock matches you didn't meet"
```

### C. Search and add

```
Search → profile → Connect (optional note + reason)
  → pending → accepted | declined | expired (30 days) | withdrawn
  → accepted: contact details shown per sharing settings, thread opens
```

- **Connection** = direct between two people. **Introduction** = brokered, used when the target restricts direct requests.
- Other ways in: QR/NFC at events, opt-in contact import, invite link for people not yet on the platform.

### D. Pilot (private beta)

```
Charter draft → signed → setup → field testing → data collection → evaluation
  → decision: scale | extend | close → REX drafted automatically
```

## Statuses: what each thing can be

Each status defines who owns it and **what the user can do next**. Every screen must show that next action.

| Object | Statuses |
|---|---|
| **Need** | draft → confirmed → matching → matched → in_progress → resolved / paused / archived. Prompt after 30 days idle |
| **Connection request** | pending → accepted / declined / expired (30 days) / withdrawn. Declines are silent to the sender |
| **Introduction** | requested → (review if held) → sent → accepted / declined / expired (14 days) → meeting_scheduled → completed |
| **Opportunity** | open → qualifying → proposal → pilot / contract / closed_won / closed_lost |
| **Pilot** | charter_draft → charter_signed → setup → field_testing → data_collection → evaluation → decision |
| **REX** | auto_draft → provider_edit → client_validation → published (proof level) / disputed |
| **Profile claim** | unclaimed (imported) → claim requested → claimed → verified org / disputed / suspended |

## Moves: what waits on you (Veeraj, 4 Dec 2026)

A **move** is one thing waiting on the user to act, from any of their needs, introductions, meetings or events. **"Ready to move"** (the founders' words) is the list of them. Moves are not notifications: the bell shows everything that happened; moves show only what needs the user.

| Something happens | The move (its one verb) | It goes away when |
|---|---|---|
| An introduction is accepted | **Pick a time** | The meeting is booked |
| Someone asks to meet you | **Answer** (accept or decline) | You answer |
| A meeting is today | **Open** (where, when, agenda) | The meeting is over |
| A meeting just ended | **Log it**: pilot, follow up or not a fit | You answer |
| New matches for a need | **Review** | You have looked |
| A message waits for your reply | **Reply** | You reply |
| The AI drafted your need | **Confirm** | You confirm |
| A need is idle for 30 days | **Still need it?** | You answer |
| A pilot finished | **Add proof** (REX) | You add it or skip |
| You are at an event | **Check in** | You check in |

**Rules**

1. **Order:** anything with a time today first, then people waiting on you, then new information. Inside a group, the oldest first.
2. **Home shows the top 3** and the full count ("Ready to move 6 · See all"). Fewer choices, faster decisions (Hick's law).
3. **See all** opens the Moves list: same order, no group headings, shown as a **list, not tiles**: four fixed columns on every row, so they line up: the **when** (big time, Today / Waiting / New under it), the face, what it is, and the verb as a button of one fixed width; rows centred, spacing instead of lines; the first verb filled (Veeraj, 4 Dec 2026).
4. **Each move reads as one line plus one verb**, so the user knows what tapping it will do. No numbers: moves are not steps in a sequence.
5. **Shown as a bento** (Veeraj's pick B, round 2, 4 Dec 2026): soft white tiles, no lines. The top move is the **wide tile** with the filled verb; the next sit **two to a row** (face and when label on top, title, kind, verb at the bottom); an odd last one goes wide. Verbs always sit on the tile's edge.
6. **Done means gone.** A move leaves the list the moment its condition is met. "Later" hides it until tomorrow.
7. **Nothing waits** → Home shows "All caught up." with the founders' tagline.

## How a match is shown

- A **label, never a percentage**: Strong · Good · Exploratory · "Mutual opportunity" (when each side needs what the other offers).
- A **reason in plain words**, built only from stored facts. Reference pattern: *"You need a pilot site. Maya needs field monitoring."*
- **No match?** Show the closest partial matches, related knowledge and direct search, and let the user save the need for alerts.
- While held matches are being checked: "More matches being checked".

## Onboarding and retention rules

- **Event day:** signup in 30–60 seconds. Start networking immediately.
- **Selection over typing:** dropdowns, tags, one-click choices. Executives don't write paragraphs.
- **Always say why** a piece of information is asked.
- **Give to receive:** advanced features unlock as the profile gets more complete.
- **Post-event hooks:** "You made 12 connections — complete your profile to unlock matches you didn't meet."

## The six UX rules

1. **Complexity belongs in the backend.**
2. **Natural language first.** Users never learn the taxonomy.
3. **Explain every recommendation.** Never "Match score 87%".
4. **Every dead end leads somewhere.** REX → people, companies, projects. Company → capabilities, evidence, experts.
5. **Action over information.** The user always knows what to do next.
6. **No social-media mechanics.** No likes, follower counts, vanity engagement or generic feeds.

## Languages and voice

- **English by default, French available.** Fully bilingual; never a screen with mixed languages.
- **Voice:** direct, engineering-style, led by data and metrics. No "digital transformation" jargon; talk about real site problems.

## Demo dataset (for the prototype and tests)

12 companies · 8 experts · 10 capabilities · 8 needs · 6 opportunities · 6 projects · 8 knowledge items · 5 REX, all linked.

| Scenario | |
|---|---|
| 1 | Earthworks progress monitoring in Mexico |
| 2 | Financing for French construction SMEs |
| 3 | Market entry into Spain for a safety company |
| 4 | A Peruvian university seeking an AI/robotics lab partner |

The November walkthrough used scenario 1 as its story: John, a project manager at MetroBuild, has a railway monitoring problem in Mexico, finds GeoTrack, meets, runs a 6-week pilot, and the result becomes a client-confirmed field case.
