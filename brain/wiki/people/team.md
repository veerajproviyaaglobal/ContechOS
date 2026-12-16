---
id: CX-TEAM
title: "Team, roles and decision rights"
project: contechos
lane: people
sublane: null
doc_type: team
access: team
owner: founder
status: canonical
audience: internal
last_reviewed: "2026-12-02"
review_every_days: 30
links_to: [D-CX-007]
source: null
source_sha: null
ingest: true
---
# Team, roles and decision rights

Who decides what on ContechOS (roles, not names; no personal data); lane owners and deciders are in `schema/lanes.yaml`.
Since 2 Dec 2026 the project is the lead dev's: product, design, architecture and setup decisions are the lead dev's (D-CX-007).
Money, law and the founders' commitments go to the founder.

## Roles

| Role | Owns | Decides |
|---|---|---|
| lead-dev | Product, Development, Design, Research, Ops (the project owner) | Product, design, architecture and setup (D-CX-007, 2 Dec 2026: "the decisions are mine to make") |
| founder | Business, Legal, People, Marketing | Anything that touches money, law or the founders' commitments; the old log marked these "check with the founder" |
| senior-dev | Deputy approver | Development and Ops when the lead dev is away |

## How decisions were recorded before 16 Dec 2026

- The old log (`06-decisions.md`) said: items that touch money, law or the founders' commitments are marked **check with the founder**. A recommendation by an AI session is not a decision until the lead dev says yes.
- **Names in quoted history.** The decision files and pages keep the old records' words. In them, "Veeraj" is the lead dev (project owner), "Vaishnavi" is the founder, "Founders' team" is the founders, and "Claude, for Veeraj" is an AI session acting for the lead dev, the lead dev's to reverse.
- From 16 Dec 2026 a decision is a card in `inbox/` that becomes a file in `decisions/` (Brain Contract v1, rules 4 and 5).

## Live-system rule

Any one of the lead dev, the founder or the senior dev approves a live-database change; the brain records who approved each one (D-ORG-009). ContechOS has no live database yet.
