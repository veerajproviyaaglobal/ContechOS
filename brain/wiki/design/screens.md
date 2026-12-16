---
id: CX-SCREENS
title: "Screens: the Figma skeleton"
project: contechos
lane: design
sublane: null
doc_type: design
areas: [prototype]
access: team
owner: lead-dev
status: canonical
audience: internal
last_reviewed: "2026-12-03"
review_every_days: 90
links_to: [D-CX-022, D-CX-045, D-CX-057, CX-PRODUCT-V1]
aliases: ["05-screens.md"]
source: null
source_sha: null
ingest: true
---
# Screens: the Figma skeleton

The client's Figma file `Contech (Copy)`: all 102 frames in 18 sections, mapped to V1 with the gaps (read 2 Dec 2026, names and structure only).
Figma gives the layout and content only; the UX and the look are redone from the brand (D-CX-022, D-CX-045).
Also what the prototype's Events screens cover now (4 Dec 2026), filling the thin Figma Events section.

**File:** `Contech (Copy)`, page "ui screen" (node `76:602`), figma.com/design/wB28B7bSfaUS8A0OG1rGBh
**Read:** 2 Dec 2026. **102 frames** in 18 sections plus 4 loose screens. Phone frames are 390 or 402 px wide.
**What was read:** names, ids and structure of every frame. **Not** the pixels of each screen. The November session looked closely at about 15 screens.
**Screenshots:** 12 pictures of key screens and whole sections, taken 2 Dec 2026, are in `design/figma-reference/`. Layout reference only: the look comes from the brand.

## What this skeleton is

- The **layout and content** of these screens were approved by the client (November). The **visual design** was not: it was called basic and is being redone.
- So: **the flows and screen list are the starting skeleton; the look comes from the brand** (`04-brand.md`).
- The "NEW / … completion" sections were added later to fill gaps: edit forms, settings, and a **state sheet** per area (empty, loading, error and similar states on one board).

## How the skeleton maps to V1

| V1 area | Figma coverage | Gap |
|---|---|---|
| **Entry and sign-up** | Login, 4 sign-in variants, create account, organisation, profile, MFA, backup code, review | Event-day 30–60 s signup is not a separate flow |
| **Home** | home, first-use dashboard, global search, notifications | Brand wants a search bar on Home; four "Sign in" variants need one chosen |
| **Need-led flow** | Create need, confirm need, discover matches, match & evidence, company profile, request introduction; plus a second "Needs ·" set and edit need | **Two versions of the same flow** (Core · and Needs ·). One must be chosen |
| **Search and add** | Actors search, filters, people and company results; capabilities search, categories, results, detail; saved searches; advanced filters | Connection request states live only in the Network state sheet |
| **Connect / network** | Understand the fit, request introduction, NFC flow's connected profile, conversation, my connections | **No dedicated network screens**: the Network section is only a state sheet |
| **Events** | Check-in, create event, meetings reschedule, schedule meeting | **Thin**: no agenda, ticket, event home, attendee list or organiser console |
| **QR / NFC exchange** | 12-screen NFC flow, privacy preferences, manual fallback | **No QR screens**, though QR is the primary method |
| **Knowledge / REX** | Participant review, create and edit proof, state sheet | **No library or reading view** |
| **Opportunities** | Pipeline, owners, create/edit form | — |
| **Pilots** | Workspace, pilot detail, check-in, outcome, KPI and baseline, tasks, milestones | More complete than V1 needs (private beta) |
| **Context and intents** | Project context, site conditions, constraints, summary; primary and additional intents, matched organisations, intent profile | Where these sit in the flow is not stated |
| **Profiles** | Edit person, edit company, team invitations, capability form, evidence upload | No public view of a person |
| **Settings** | Security, language, notifications, privacy, workspace | — |
| **Web / organiser console** | Nothing | Whole web side is undesigned |

## Loose screens on the page

| Frame | Node id | Kind |
|---|---|---|
| Core · Meeting & Opportunity | `377:4920` | Screen |
| Core · Pilot Check-in | `377:4964` | Screen |
| Core · Outcome & Field Case | `377:5012` | Screen |
| home | `377:4436` | Screen |

## Prototype: what Events covers now (4 Dec 2026)

Folded in on 16 Dec 2026 from the brain on branch `design/polish-founder-screens` (commit 97dcbe0, not on `main`) and the old Cognee notes (triage in `schema/cognee-notes-triage.md`). `prototype-3/` carries these screens forward (`screens/eventmode.js`, `screens/calendar.js`).

The Figma Events section is thin (see the table above). The prototype now fills it, from the lead dev's reference (decisions D-CX-057 to D-CX-061, 4 Dec 2026):

| Screen | What it is |
|---|---|
| `create-event` | Create → An event: five short questions, the card builds as you answer |
| `events` | The list by status: Booked · Upcoming · Hosting · Past, search and filter on Upcoming, the live card with Event mode |
| `event-moment` | One event at its moment: live (agenda, people here, met), coming soon, or the recap |
| `event-page` | An event to book (or your own, in host view): facts, organiser, who is going, venue |
| `event-book`, `event-details`, `event-review`, `event-booked` | Booking in three steps, then "You're in." |
| `event-ticket` | The e-ticket with QR, saved for offline |
| `organiser`, `event-map` | The organiser and their events; the venue on a drawn map with directions |
| `event-mode`, `event-meet`, `event-chat` | Event mode: live counts, your status (Available / Busy / Hidden), a List / Live map switch, every guest with a live status and Meet / Invite / Connect, asking one to meet with a calendar invite, the event's group chat |
| `event-guests` | Who to meet there, before an event: the people going, with Meet / Invite / Connect |
| `calendar` | The Calendar (Events tab, button by the title): a week strip with dots, Next to the next busy day, and the day's events and meetings in time order with their status (Waiting · Accepted · Asks you); Accept / Decline right on the row |
| `meeting-view` | One meeting: who, when, where, status; Accept / Decline if they asked you; Google / Outlook / .ics if you asked; Message them |
| `dm` | A private one-to-one chat with anyone (event guests, Discover people) |
| Shared, every screen | The **bell** on every screen with a header, with an unread number; navy **pop-ups** for meeting answers and invites (Accept / Decline); the **Connect sheet** (Connect · Message privately · Invite to chats) and the **chat picker** (the event chat plus community chats), in `js/social.js` |

## Every section

### NFC connection flow  (`377:8185`)

| Frame | Node id | Kind |
|---|---|---|
| NFC · 01 Connect home | `377:8186` | Screen |
| NFC · 02 Get ready to tap | `377:8220` | Screen |
| NFC · 03 Connecting | `377:8267` | Screen |
| NFC · 04 Connection successful | `377:8295` | Screen |
| NFC · 05 Add note and tags | `377:8336` | Screen |
| NFC · 06 Added to network | `377:8386` | Screen |
| NFC · 07 Connected profile | `377:8446` | Screen |
| NFC · 08 Shared profile information | `377:8507` | Screen |
| NFC · 09 Conversation | `377:8565` | Screen |
| NFC · 10 Schedule meeting | `377:8627` | Screen |
| NFC · 11 My connections | `377:8699` | Screen |
| NFC · 12 Take action | `377:8774` | Screen |

### Entry screens  (`402:1639`)

| Frame | Node id | Kind |
|---|---|---|
| LOGIN | `377:6335` | Screen |
| Sign in | `390:1402` | Screen |
| Sign in | `390:1450` | Screen |
| Sign in | `390:1489` | Screen |
| Create account | `377:6109` | Screen |
| Find or create organisation | `377:6148` | Screen |
| Set up profile | `377:6201` | Screen |
| MFA Setup | `377:6465` | Screen |
| MFA Verification | `377:6420` | Screen |
| Backup Code | `377:6381` | Screen |
| Review profile | `377:6264` | Screen |
| Sign in | `390:1516` | Screen |

### Section 4 (one long frame, purpose unknown)  (`402:1642`)

| Frame | Node id | Kind |
|---|---|---|
| Frame 184 | `402:1641` | Screen |

### Section 5: Core need flow  (`402:1644`)

| Frame | Node id | Kind |
|---|---|---|
| create | `377:4508` | Screen |
| Core · Create Need | `377:4620` | Screen |
| Core · Confirm Need | `377:4661` | Screen |
| Core · Discover Matches | `377:4723` | Screen |
| Core · Match & Evidence | `377:4766` | Screen |
| Core · Company Profile | `377:4811` | Screen |
| Core · Request Introduction | `377:4876` | Screen |

### Section 6: Networking and Workspace  (`402:1646`)

| Frame | Node id | Kind |
|---|---|---|
| Match | `377:6072` | Screen |
| Networking · Understand the Fit | `377:5045` | Screen |
| Networking · Request Introduction | `377:5112` | Screen |
| Workspace · My Workspace | `377:5175` | Screen |
| Workspace · Pilot Detail | `377:5257` | Screen |
| Workspace · Pilot Check-in | `377:5323` | Screen |
| Workspace · Pilot Outcome | `377:5402` | Screen |

### Section 7: Needs  (`402:1648`)

| Frame | Node id | Kind |
|---|---|---|
| Needs · Home | `377:5473` | Screen |
| Needs · Confirm Need | `377:5529` | Screen |
| Needs · Discover Matches | `377:5606` | Screen |
| Needs · My Needs | `377:5681` | Screen |

### Section 8: Context, Intents, Capabilities, Actors  (`402:1653`)

| Frame | Node id | Kind |
|---|---|---|
| Context · Project context | `377:6926` | Screen |
| Context · Site conditions | `377:6846` | Screen |
| Context · Constraints | `377:6783` | Screen |
| Context · Summary | `377:6698` | Screen |
| Intents · Primary intent | `377:7314` | Screen |
| Intents · Additional intents | `377:7214` | Screen |
| Intents · Matched organisations | `377:7098` | Screen |
| Intents · Intent profile | `377:7011` | Screen |
| Capabilities · Search | `377:7663` | Screen |
| Capabilities · Categories | `377:7594` | Screen |
| Capabilities · Results | `377:7504` | Screen |
| Capabilities · Detail | `377:7436` | Screen |
| Actors · Search | `377:8080` | Screen |
| Actors · Filters | `377:7996` | Screen |
| Actors · People results | `377:7881` | Screen |
| Actors · Company results | `377:7790` | Screen |

### NEW / Global completion  (`410:4565`)

| Frame | Node id | Kind |
|---|---|---|
| Global / States | `410:4566` | State sheet |

### NEW / Settings completion  (`410:4660`)

| Frame | Node id | Kind |
|---|---|---|
| Settings · Security | `410:4661` | Screen |
| Settings · Language | `410:4714` | Screen |
| Settings · Notification preferences | `410:4754` | Screen |
| Settings · Privacy | `410:4825` | Screen |
| Settings · Workspace settings | `410:4895` | Screen |
| Settings / States | `410:4991` | State sheet |

### NEW / REX completion  (`410:5010`)

| Frame | Node id | Kind |
|---|---|---|
| REX · Participant review | `410:5011` | Screen |
| REX · Create and edit proof | `410:5078` | Screen |
| REX / States | `410:5132` | State sheet |

### NEW / Opportunities & Pilots completion  (`410:5210`)

| Frame | Node id | Kind |
|---|---|---|
| Pilots · KPI and baseline | `410:5211` | Screen |
| Pilots · Tasks | `410:5250` | Screen |
| Pilots · Milestones | `410:5308` | Screen |
| Opportunities · Pipeline | `410:5366` | Screen |
| Opportunities & Pilots · Owners | `410:5449` | Screen |
| Opportunities & Pilots · Create and edit form | `410:5496` | Screen |
| Opportunities & Pilots / States | `410:5534` | State sheet |

### NEW / Events & Meetings completion  (`410:5624`)

| Frame | Node id | Kind |
|---|---|---|
| Meetings · Reschedule | `410:5625` | Screen |
| Events · Check-in | `410:5674` | Screen |
| Events · Create event | `410:5727` | Screen |
| Events & Meetings / States | `410:5762` | State sheet |

### NEW / NFC completion  (`410:5853`)

| Frame | Node id | Kind |
|---|---|---|
| NFC · Privacy preferences | `410:5854` | Screen |
| NFC · Manual fallback | `410:5920` | Screen |
| NFC / States | `410:5952` | State sheet |

### NEW / Network completion  (`410:6015`)

| Frame | Node id | Kind |
|---|---|---|
| Network / States | `410:6016` | State sheet |

### NEW / Profiles & Capabilities completion  (`410:6087`)

| Frame | Node id | Kind |
|---|---|---|
| Capabilities · Evidence upload | `410:6088` | Screen |
| Capabilities · Create and edit form | `410:6130` | Screen |
| Profiles · Team invitations | `410:6174` | Screen |
| Profiles · Edit company | `410:6224` | Screen |
| Profiles · Edit person | `410:6260` | Screen |
| Profiles & Capabilities / States | `410:6290` | State sheet |

### NEW / Search completion  (`410:6380`)

| Frame | Node id | Kind |
|---|---|---|
| Search · Saved searches and matches | `410:6381` | Screen |
| Search · Advanced filters | `410:6449` | Screen |
| Search / States | `410:6496` | State sheet |

### NEW / Needs completion  (`410:6526`)

| Frame | Node id | Kind |
|---|---|---|
| Needs · Edit need | `410:6527` | Screen |
| Needs / States | `410:6566` | State sheet |

### NEW / Home completion  (`410:6633`)

| Frame | Node id | Kind |
|---|---|---|
| Home · First-use dashboard | `410:6634` | Screen |
| Home · Global search | `410:6682` | Screen |
| Home · Notifications | `410:6768` | Screen |
