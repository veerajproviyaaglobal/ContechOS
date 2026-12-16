---
id: CX-BRAIN-OPS
title: "Brain operations runbook"
project: contechos
lane: ops
sublane: null
doc_type: procedure
access: team
owner: lead-dev
status: draft
audience: internal
last_reviewed: "2026-12-16"
review_every_days: 90
links_to: []
source: null
source_sha: null
ingest: true
---
# Brain operations runbook

What to do when the brain or Cognee misbehaves.
The company version is `org-brain` `wiki/procedures/brain-ops.md` (ORG-BRAIN-OPS).
This page holds only what is special to this project.

## Cognee is down

Agents answer from `index.md` and `rg`, and say "memory unavailable, answering from files". Cards still go to git. The daily reconcile catches up.

## Wrong fact recalled

Fix the page in git, never in Cognee. Open a `brain-conflict` issue and add a golden question so it cannot return.

## Project specifics

- **The old dataset `contechos`** (50 hand-written notes, 2 to 13 Dec 2026) is stale: it holds earlier copies of the old brain files and notes that later decisions replaced. Each note was triaged on 16 Dec 2026 (`schema/cognee-notes-triage.md`); what was true and missing is folded into this brain. Retiring the dataset needs the lead's yes (plan 16.2 step 9, cleanup row C5).
- **The new datasets** are `contechos-brain` and `contechos-sessions` (`schema/brain.manifest.yaml`).
- `raw/founders-full/17-html-prototype.md` (code) is kept out of Cognee by the manifest.
