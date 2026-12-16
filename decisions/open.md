---
id: CX-OPEN
title: Open questions
project: contechos
lane: decisions
doc_type: decision
access: team
owner: lead-dev
status: canonical
last_reviewed: 2026-12-16
review_every_days: 30
---
# Open questions

Questions not decided yet, with IDs OD-n (never reused).
A card pending over 7 days lands here, assigned to its decider.
When one is decided, its decision file names it in `aliases`.

| ID | Question | Lane | Decider | Since |
|---|---|---|---|---|
| OD-1 | P1: what is the real product built in? (recommended: a real Expo app) | development | lead-dev | 2026-12-02 |
| OD-2 | N1: bottom navigation of the real app (recommended: Home · Discover · ＋ · Events · Network) | design | lead-dev | 2026-12-02 |
| OD-3 | P2: which story the prototype tells | product | lead-dev | 2026-12-02 |
| OD-4 | P3: which of the two Figma need flows to keep | design | lead-dev | 2026-12-02 |
| OD-5 | P4: confirm the later AI-first spec as source of truth | product | lead-dev | 2026-12-02 |
| OD-6 | P5: where the Context and Intents screens sit | product | lead-dev | 2026-12-02 |
| OD-7 | B4: a dark theme beside the light one | design | lead-dev | 2026-12-02 |
| OD-8 | B5: the exact orange | design | lead-dev | 2026-12-02 |
| OD-9 | LG1: the logo (favourite, vector file, how the name is written) | design | lead-dev, with the founder's input | 2026-12-02 |
| OD-10 | V1: which vision and mission wording is public | business | founder | 2026-12-02 |
| OD-11 | S1: which launch deliverables are the lead dev's, and by when | business | founder | 2026-12-02 |
| OD-12 | A1: API style, tRPC or REST + OpenAPI | development | lead-dev | 2026-12-02 |
| OD-13 | A2: quality-gate targets | development | lead-dev | 2026-12-02 |
| OD-14 | A3: who staffs the match review queue | people | founder | 2026-12-02 |
| OD-15 | A4: NFC scope (decided by the device test) | development | lead-dev | 2026-12-02 |
| OD-16 | A5: managed providers (database, auth, hosting) | development | lead-dev | 2026-12-02 |
| OD-17 | L1: India, legal review of DPDP obligations with EU hosting | legal | founder | 2026-12-02 |
| OD-18 | L2: first verifiers for Gold evidence | business | founder | 2026-12-02 |
| OD-19 | L3: who the client is, and what they have seen and approved | business | founder | 2026-12-02 |
| OD-20 | Confirm the intent profile page (recorded only in the old Cognee dataset, 4 Dec 2026; see below) | product | lead-dev | 2026-12-16 |

The old IDs (P1, N1, B4, LG1, A1, L1 ...) are kept in the question text so old references still resolve. The detail as the old log recorded it is below, with a "Now" column.

## The two that unblocked the build

**B1 (brand: build on the inherited direction, or reopen it?) was decided on 2 Dec 2026: reopened, character kept. See Part A.** The earlier recommended call was "build on it"; Veeraj chose to compare it against two new directions instead. (Part A is now the decision files: B1 is D-CX-010.)

**B1 (brand: build on the inherited direction, or reopen it?) was decided on 2 Dec 2026: reopened, character kept. See Part A.** The earlier recommended call was "build on it"; Veeraj chose to compare it against two new directions instead.

| # | Question | Recommended call | Why | Now |
|---|---|---|---|---|
| **P1** | **What is the prototype built in?** | **A real Expo app with the demo dataset on the device. No backend.** | Runs on a real phone and in a browser link. The screens, tokens and components carry straight into the real product, since Expo is the locked mobile stack. The November prototype was a single HTML page and could not be reused | **OD-1** (real product). For the founders' prototype it was settled by use: a web prototype (D-CX-044); prototypes 2 and 3 are web too |
| **N1** | **Bottom navigation** (concept: Home · Community · Add · Tickets · Search; Figma: Home · Discover · Create · Events · REX) | **Home · Discover · ＋ · Events · Network** | Each tab is one door or one job: Discover = need + search, ＋ = post a need / share a capability / add evidence, Events = the event door, Network = connections, introductions, opportunities. REX is not a tab: it sits inside Discover as "Evidence" and on every profile, because proof belongs next to the thing it proves | **OD-2** (real app). For the prototype it was decided 2 Dec: Home · Discover · Create · Events · REX (D-CX-025) |

## Product

| # | Question | Recommended call | Note | Now |
|---|---|---|---|---|
| P2 | Which story does the prototype tell? | The need-led flow end to end, scenario 1 (railway/earthworks monitoring in Mexico), plus the event QR exchange | It is the heart of the product and was already used in November | **OD-3** |
| P3 | Two versions of the need flow in Figma ("Core ·" and "Needs ·") | Keep one. Decide after looking at both side by side | Needs a visual read of both | **OD-4** |
| P4 | Confirm the later AI-first spec as source of truth | **Yes** | Listed open by the founders; everything in the pack already assumes it | **OD-5** |
| P5 | Where the Context and Intents screens sit | Inside "Confirm need" as optional detail, not as separate journeys | Rule 1: complexity belongs in the backend | **OD-6**; see also OD-20 |

## Brand

| # | Question | Recommended call | Note | Now |
|---|---|---|---|---|
| B2 | Typefaces | **Decided 13 Dec: Geist (Glass language); Roboto Flex for the wordmark only** (`04-brand.md`). Before: Roboto Flex + Instrument Sans (3 Dec), Six Caps + Hanken Grotesk (2 Dec), then Big Shoulders Display + Instrument Sans (2 Dec, after the founders' meeting). Was: decided after Veeraj's full vision. **Open-licence families only**, free for web and apps. The founders' design direction names **Plus Jakarta Sans**; the 1 Dec board showed serif headlines | No licence cost. Confirm the licence text before shipping | Decided: D-CX-052 (Glass, 13 Dec 2026) |
| B3 | Status colours, motion, icon set, corners and weight | **Decided 2 Dec** (`04-brand.md`): Lucide icons, corners 8 and 13, status colours set | The founders' pictures use pills and rounded cards; Veeraj leans squarer and heavier | Decided: D-CX-053, later replaced by D-CX-056 (icons) and D-CX-052 (corners) |
| B4 | A dark theme beside the light one | **Not in phase one.** The Midnight dark set is kept on paper for later | Phase one is light (Part A). The dark mock-up is parked in the design job | **OD-7** |
| B5 | The exact orange | **Keep Midnight's `#FF5A1F`.** Compare by eye with the founders' written `#F97316` in the first mock-ups | Midnight's orange matches the founders' pictures (`#FC570F`, `#FF5A36`); the written value is a little more amber | **OD-8** (the Glass guide keeps `#FF5A1F`, CX-BRAND) |
| **LG1** | **The logo.** Is the Fibonacci symbol in picture 10 (an "Art" and a "Standard" version) the founders' current favourite? Are the three other studies in picture 2 dropped? Is there a vector file? How is the name written: "ConTech OS", "Contech OS" or "CONTECH OS"? | Build on the Fibonacci symbol; draw the strict grid version and the simple version as one family. **Ask Vaishnavi** for the vector file, the favourite, and for the Claude artifact the founders like to be shared | `09-founders-brand-base.md`, "The logo". Only small pictures are in hand | **OD-9** |
| **V1** | **Which vision and mission wording is public?** The one-pager ("disrupt", "limitless") or the Red Thread ("discoverable, verifiable and actionable") | Keep the four values as culture. Public copy follows the calmer Red Thread voice rules. **Check with Vaishnavi** | The founders' own voice rules list "disruption" under Avoid | **OD-10** |
| **S1** | **Which launch deliverables are Veeraj's, and by when?** The design direction lists: logo and brand pack, responsive landing page, AI intro video, web app design, mobile app design, initial socials, monthly socials | **Ask Vaishnavi.** The order of work today is brain → brand → prototype; a landing page is not in it | A commitment of the founders, so not Claude's to assume | **OD-11** |

## Architecture

| # | Question | Recommended call | Note | Now |
|---|---|---|---|---|
| A1 | API style: tRPC or REST + OpenAPI | **REST + OpenAPI** | A public API is on the V4 roadmap; OpenAPI serves it without a rewrite | **OD-12** |
| A2 | Quality-gate targets | Launch at precision@5 ≥ 0.7 and > 80% judge agreement, as the doc suggests | Final numbers need the evaluation set first | **OD-13** |
| A3 | Who staffs the match review queue | **Check with Vaishnavi** | A staffing question | **OD-14** |
| A4 | NFC scope | Decided by the device test, per the rule in `03-architecture.md` | 2–3 days with an Expo development build | **OD-15** |
| A5 | Managed providers (database, auth, hosting) | Choose when the real build starts, not for the prototype | All must offer an EU region | **OD-16** |

## Business and legal

| # | Question | Who | Now |
|---|---|---|---|
| L1 | India: legal review of DPDP obligations with EU hosting | **Check with Vaishnavi**; needs a lawyer | **OD-17** |
| L2 | First verifiers for Gold evidence | **Check with Vaishnavi** | **OD-18** |
| L3 | Who the client is, and what they have already been shown and approved | **Ask Vaishnavi.** November mentions "the client" approving the Figma layout and sending a reference image; the knowledge pack does not name them | **OD-19** |

## Things that look decided but conflict

| Conflict | Where | Resolution | Now |
|---|---|---|---|
| Client's November reference used **neumorphism**; the 1 Dec brand is **flat, soft low shadows** | 07-history vs 04-brand | The 1 Dec brand is later and confirmed, so it wins. Raise it under L3 | Still open under L3 (OD-19) |
| Brand doc says "confirmed"; Veeraj says branding gets a fresh start | 04-brand vs Veeraj, 2 Dec | **Resolved 2 Dec (B1):** the look is reopened, the character is kept, the 1 Dec palette is one of three candidates | Resolved (D-CX-010) |
| The 12-week build plan vs "prototype first" | 03-architecture vs Veeraj, 2 Dec | Prototype first. The 12 weeks start after it | Resolved (CX-PLAN) |
| "Dark mode: later if needed" vs a dark colour scheme | Founders, 1 Dec vs Veeraj, 2 Dec | **Resolved 2 Dec:** Veeraj first chose Midnight (dark), then set phase one to light. Dark comes later if needed, as the founders said | Resolved (D-CX-020) |
| The founders' landing page is **light first**; Midnight is **dark first** | 09-founders-brand-base vs 04-brand | **Resolved 2 Dec:** phase one is light. The dark set is parked | Resolved (D-CX-020) |
| Two wordings of vision and mission, different in tone | 09-founders-brand-base | Open: V1 | Open: OD-10 |
| Serif headlines (1 Dec board) vs Plus Jakarta Sans (design direction) | 04-brand vs 09-founders-brand-base | Open: B2. Both come from the founders | Resolved 13 Dec 2026: Geist for all type (D-CX-052) |
| Landing-page copy promises a full pilot workspace, NDAs and a Market Entry Map; V1 has pilots as a private beta | 09-founders-brand-base vs 02-product | Check each claim before it is public. Raise under S1 | Open: OD-11 |

## OD-20: the intent profile page

The old Cognee dataset `contechos` holds a note (4 Dec 2026) saying the lead dev decided an **intent profile page**, built from the client's Figma screens "Intents · Intent profile" and "Intents · Additional intents": the user's card, one primary intent (Solve by default), other intents, looking-for and can-offer topics, a 12-tile intent grid and a topic picker; "Update recommendations" reorders Discover · For you by an intent score; an optional page of its own, not inside Confirm need.

It is **not confirmed**: the note names `prototype/screens/intents.js` and `docs/superpowers/specs/2026-12-04-intent-profile-design.md`, and neither exists in any branch of the code repo or in the prototypes (checked 16 Dec 2026). It also differs from the recommended call for P5 (inside Confirm need). The lead dev confirms or drops it. Triage: `schema/cognee-notes-triage.md`, note 46.
