---
id: CX-STATE
title: "Current state"
project: contechos
lane: development
sublane: null
doc_type: state
areas: [prototype, architecture]
access: team
owner: lead-dev
status: canonical
audience: internal
last_reviewed: "2026-12-13"
review_every_days: 30
links_to: [D-CX-044, D-CX-052, CX-PLAN]
source: null
source_sha: null
ingest: true
---
# Current state

What exists, in four states: designed, in code, deployed, verified. Every row names exactly one of those states.
Today ContechOS is prototypes only: the current one is `prototype-3/` in the Glass language (13 Dec 2026); nothing is deployed.
The real product is designed (architecture draft v0.2) but not started; P1 (what it is built in) is open. Code wins for what exists.

## Features

| Feature | State | Since | Evidence |
|---|---|---|---|
| Prototype 1, `prototype/`: web prototype in a phone frame, opens offline (founders' meeting) | in code | 2 Dec 2026 | D-CX-044; shown at the founders' meeting (D-CX-046) |
| Prototype 2, `prototype-2/`: the purposeful prototype, built screen by screen on the UX plan | in code | 3 Dec 2026 | CX-UX-PLAN; outcome loop D-CX-035, login flow D-CX-036 |
| Prototype 3, `prototype-3/`: the current prototype, Glass language | in code | 13 Dec 2026 | D-CX-052; in the code repo's working copy, not yet committed on 16 Dec 2026 |
| Brand guide (Glass) | designed | 13 Dec 2026 | CX-BRAND |
| Pitch deck, `design/pitch-deck/` (IÉSEG Entrepreneur Award) | designed | 13 Dec 2026 | CX-BUSINESS; in the code repo's working copy, not yet committed on 16 Dec 2026 |
| Real product: mobile (Expo), web (Next.js), API, `apps/` and `packages/` | designed | 1 Dec 2026 | CX-SYSTEM (architecture draft v0.2); folders not created yet; P1 open |
| NFC device test (2–3 days) | designed | 1 Dec 2026 | CX-SYSTEM, "NFC device test"; not run yet |

## Where to look

- Code repo: `veerajproviyaaglobal/ContechOS` (private; D-CX-050). How to work in it: its `CONTRIBUTING.md`.
- Nothing is deployed; there is no live database.
