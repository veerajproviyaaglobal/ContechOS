---
id: CX-PLAN
title: "Plan and milestones"
project: contechos
lane: product
sublane: null
doc_type: plan
areas: [product, architecture]
access: team
owner: lead-dev
status: canonical
audience: internal
last_reviewed: "2026-12-02"
review_every_days: 30
links_to: [D-CX-008, CX-STATE, CX-SYSTEM, CX-UX-PLAN]
aliases: ["01-concept.md#roadmap-shape", "03-architecture.md#build-order"]
source: null
source_sha: null
ingest: true
---
# Plan and milestones

The order of work, the roadmap shape (V1 to V4) and the founders' indicative 12-week build plan for the real product.
The prototype comes first and needs no backend; the 12 weeks start after it.
What exists today is in CX-STATE; open choices that block the plan (P1, S1) are in `decisions/open.md`.

## Order of work

Set by the lead dev on 2 Dec 2026 (D-CX-008): **brain first**, then a fresh start on **branding, UI, features and screens**, and **the first build is a prototype**, not the real product. Where each piece stands now: CX-STATE.

## Roadmap shape

V1 the core (see `02-product.md`) · V2 scale the core · V3 proactive and market intelligence · V4 network infrastructure.

## Build order (founders' indicative plan: about 12 weeks, small team)

| Weeks | Milestone |
|---|---|
| 1–2 | Foundations on EU hosting: auth + MFA, organisations, roles, RLS, taxonomy, i18n, audit log, analytics schema, design tokens. **NFC device test in parallel** |
| 3–4 | Profiles and capabilities, claim flow, seed dataset, direct search and connection requests |
| 5–6 | Needs + AI structuring + Confirm Need; retrieval, re-rank, grounded explanation; evaluation set and quality gate; reviewer queue |
| 7–8 | Introductions, messaging, meetings, notifications, proactive matching |
| 9–10 | Event Mode: organiser console, QR exchange (+ NFC if passed), tickets, offline queue, post-event job |
| 11 | REX library and Silver validation; pilot workspace behind a flag |
| 12 | Hardening: load test, privacy review, accessibility, matching sign-off, UAT |

**This plan is for the real product.** The prototype comes first and needs none of the backend (see `06-decisions.md`, P1).

## Prototype build waves

The waves for prototype 2 (the heart, connect, the event door, proof and outcomes, around it) are in [ux-plan.md](../design/ux-plan.md), section 5 (CX-UX-PLAN).

## Launch deliverables

The founders' list (logo and brand pack, landing page, AI intro video, web and mobile app design, socials) is in CX-FOUNDERS-VISUAL, "What else the document asks for". Which are the lead dev's, and by when, is open: **S1** in `decisions/open.md`.
