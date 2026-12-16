# 3. Architecture

Source: `source/02-technical-architecture-v0.2.md` (draft v0.2, team decisions of 1 Dec 2026). That file has the full detail; this is the organised version.

## The system on one page

```
        Mobile app (Expo / React Native)      Web app (Next.js)
                     └────────── HTTPS, typed API ──────────┘
                                     │
                               API layer            auth · permissions · business rules
                 ┌───────────────────┼───────────────────┐
          Postgres + pgvector   Job queue / workers    AI service
          + row-level security  (matching, ingestion,  (structuring, embeddings,
                 │               notifications)         explanations, audio-to-REX)
          Object storage              │
          (evidence, PDFs, audio)  Notifications (push · email · in-app)

   Everything hosted in an EU region.
   Across all of it: audit log · analytics events · consent ledger · i18n · design tokens
```

## Stack

| Layer | Choice | Why / note |
|---|---|---|
| Mobile | **React Native (Expo)** | Shares TypeScript types and design tokens with web. NFC needs a development build, not Expo Go |
| Web | **Next.js** | SEO for public profiles and knowledge pages |
| API | TypeScript: tRPC, or REST + OpenAPI | OpenAPI is better if a public API comes (V4). **Open** |
| Database | **Postgres 16 + pgvector + pg_trgm**, managed, EU | One store for relations, embeddings and fuzzy text |
| Auth | Managed auth: MFA, magic link, SSO for enterprise | Figma already has MFA and backup codes |
| Queue | Postgres-backed (pg-boss) or managed | Enough for V1 |
| AI | LLM, embeddings, speech-to-text through an **internal gateway** | EU processing, no training on customer data; logs, budgets, provider swap |
| Storage | S3-compatible, EU, signed URLs | Evidence private by default |
| Search | Postgres full-text + trigram + vector | Serves both AI matching and direct search |
| Hosting | Web/API in an EU region; mobile builds through EAS | Every sub-processor must keep data in the EU |
| Design system | Figma variables → JSON → web CSS variables + RN theme | One brand on both platforms |

## The twelve key decisions

| # | Decision | Reason |
|---|---|---|
| D1 | Postgres + pgvector only; **no graph database in V1** | Join tables plus embeddings cover V1. Revisit at V3 |
| D2 | **One API** for web and mobile | One permission model, one set of business rules |
| D3 | **Row-level security** in the database | Private pilots and public evidence share tables; leaks must be stopped below the app |
| D4 | **One AI matching pipeline, live from launch**, with a quality gate | Automates from day one without showing weak matches |
| D5 | **Explicit state machines** for Need, Introduction, Connection, Opportunity, Pilot, REX, Claim | Every screen can show "what can I do next?" |
| D6 | **QR primary; NFC only after a device test** | iPhones read NFC tags but generally cannot act as one phone-to-phone |
| D7 | **Offline-tolerant Event Mode** | Venue Wi-Fi and jobsite signal are unreliable |
| D8 | **Consent ledger + per-object visibility** from day one | GDPR for France; DPDP Act for India |
| D9 | **EN/FR in the data, not only the UI**; language-independent codes | No mixed-language states |
| D10 | **Shared design tokens** for web and mobile | Same brand everywhere |
| D11 | **EU hosting** for data, AI processing and backups | One region keeps V1 simple and GDPR-aligned |
| D12 | **Direct search and add** beside AI matching | Users don't depend on the algorithm to reach someone |

## Identity and permissions

```
Person ──< Membership (role) >── Organisation ──< Workspace
   └── PersonProfile                  └── OrgProfile (Digital Passport)
```

- A person can belong to several organisations.
- **Membership roles:** owner, admin, member, viewer.
- **Platform roles:** event_organiser (per event), verifier (per scope), match_reviewer (internal), platform_admin.
- **Workspace** = the private container for pilots, opportunities and internal notes.

### Visibility on every object

| Level | Who sees it | Default for |
|---|---|---|
| `private` | Owner organisation's workspace members | — |
| `participants` | Parties to one introduction, opportunity or pilot | Pilots |
| `connections` | Accepted connections | Personal contact details |
| `members` | Signed-in users with a complete-enough profile | Needs (can be anonymous), REX (parties anonymised) |
| `public` | Anyone, including search engines | Capabilities |

- Enforced by RLS on every table. The API never bypasses it except in audited admin and reviewer paths.
- **Anonymous needs:** the poster is stored but hidden until they accept an introduction.
- **Searchability per person:** everyone · members · connections only · hidden.

## Data model

Every row carries: `id`, `created_at`, `updated_at`, `created_by`, `owner_org_id`, `visibility`, `source` (user, reviewer, import, AI), `lang`.

| Family | Tables |
|---|---|
| Actors | `person`, `organisation`, `membership`, `expert_profile` |
| Capabilities | `capability`, `capability_tag` |
| Intents | `need`, `offer`, `looking_for`, `availability` |
| Context | `project`, `asset`, `constraint` |
| Relationships | `connection`, `connection_request`, `introduction`, `match`, `opportunity` |
| Evidence | `evidence`, `rex`, `claim`, `verification` |
| Outcomes | `meeting`, `pilot`, `pilot_kpi`, `outcome` |
| Events | `event`, `event_attendee`, `ticket`, `event_meeting`, `contact_exchange` |
| Matching | `match_run`, `match_candidate`, `match_feedback`, `eval_case` |
| Governance | `consent`, `audit_log`, `report`, `taxonomy_term`, `taxonomy_version` |

**Links between things** are rows in typed join tables (`capability_evidence`, `org_project`, `need_match`). That is what makes "every dead end leads somewhere" work without a graph database.

## Matching: seven steps

| Step | What happens |
|---|---|
| 1. **Structure** | AI turns the need text into fields: problem, intent, capabilities, phase, geography, systems, constraints, timing. User confirms |
| 2. **Filter** | Hard rules: geography served, language, visibility, searchability, minimum TRL, blocked parties out |
| 3. **Retrieve** | Vector similarity + keyword + taxonomy overlap. About 100 candidates |
| 4. **Re-rank** | Taxonomy fit, evidence strength, local delivery, availability, past outcomes, reciprocity |
| 5. **Explain** | AI writes the reason from stored facts only. A claim with no source is rejected and regenerated |
| 6. **Gate** | Confidence per candidate → auto-publish, hold or drop |
| 7. **Learn** | Log impressions, saves, intro requests, acceptances, meetings, outcomes, reviewer decisions |

### The quality gate

| Outcome | When | Result |
|---|---|---|
| **Auto-publish** | Confidence above the publish line, explanation fully grounded, filters passed | Shown at once |
| **Hold for review** | Between the two lines, or a sensitive case (anonymous need, high-value opportunity, first match for a new organisation) | Reviewer decides within about 24 h |
| **Drop** | Below the hold line, or an ungrounded explanation | Not shown; logged |

- **Evaluation set:** 50–100 real needs with expert-judged matches, extended monthly.
- **Launch target (example from the doc):** precision@5 ≥ 0.7 and over 80% judge agreement.
- **Ratchet:** metrics above target for about 4 weeks → lower the publish line; if they drop → raise it.
- Every model, prompt or threshold change re-runs the evaluation set first.
- **Proactive matching** runs when a need is confirmed, when new capability or evidence is published, and nightly for open needs.

### Direct search

- One bar for people, companies, capabilities, needs, knowledge. Typed or voice.
- Natural-language queries go through the same structuring step; exact names use trigram/full-text.
- **Anti-spam:** daily request limits for new accounts, loosening with profile completeness and acceptance rate; report/block everywhere; no bulk messaging.
- People can require "introductions only" or hide from search.

## Event Mode

- An **event** has organisers, agenda, sessions, attendees, tickets, meeting slots. Profiles persist across events.
- **Organiser console (web)** is the licensed product: import attendees, branding, meeting rules, analytics.

| Contact method | Role |
|---|---|
| **QR** | Primary. Signed, short-lived token; no raw personal data in the code |
| **NFC** | Pending the device test |
| **Search and add** | Always available |
| **Manual entry** | Fallback |

- **Offline:** cache agenda, consented attendee fields, tickets, own QR. Queue scans and notes; sync later with idempotent endpoints. Load-test for about 2,000 attendees.
- **After the event:** a job 24–72 h later summarises connections and proposes matches with people not met.

### NFC device test (2–3 days, before building the 12-screen flow)

| Test | Pass means |
|---|---|
| A. iPhone reads NFC badge/sticker | Opens the app's connect screen, also from background |
| B. Android reads NFC badge/sticker | Same |
| C. Android → Android phone-to-phone | Exchange in under 3 s |
| D. iPhone ↔ anything phone-to-phone | Record only; expected not to work on iOS |
| E. Reliability | ≥ 95% over 20 taps |
| F. Real venue | Works with cases, lanyards, poor signal |

**Rule:** A and B pass, D fails → ship NFC badges + QR, reword "tap phones" to "tap badge or scan QR". C also passes → add Android phone-to-phone. A or B fail → QR only in V1.

## Privacy and governance

| Need | How |
|---|---|
| Hosting | EU for database, storage, backups, AI processing, logs. Sub-processor list with DPAs |
| Consent | `consent` table: subject, purpose, scope, granted_at, withdrawn_at. Both sides recorded on every exchange |
| Per-field sharing | Users choose what QR/NFC and connections can see |
| Data rights | Self-service export and deletion; deletion cascades or anonymises REX |
| India | EU hosting planned. **Legal advice on DPDP needed** before onboarding Indian users at scale |
| Imported company data | Public business data only; provenance per field; easy opt-out and claim |
| AI data use | No customer data trains third-party models; prompts logged with retention limits |
| Audit | Append-only `audit_log` |
| Moderation | Report and block everywhere; rate limits; admin review queue |

*Architecture guidance, not legal advice.*

## Supporting pieces

| Area | V1 |
|---|---|
| Profile ingestion | Sources → extract → normalise → entity resolution → confidence + provenance → review queue → publish as "unclaimed" → owner claims |
| Taxonomy | `taxonomy_term(code, parent_code, version, label_en, label_fr, status)`. Stable codes, versioned releases, re-index on publish |
| Notifications | One service: in-app, push, email. Preferences per type. Digest mode |
| Messaging | Threads tied to a connection, introduction or event contact. No open messaging to strangers |
| Analytics | Typed event schema from day one covering the whole funnel. EU-stored |
| Billing | `entitlement` table checked by the API. Payments can be added later |
| Integrations | Calendar (Google/Microsoft), e-signature for pilot charters. Procore/Autodesk in V2+ |
| Observability | Error tracking, structured logs, AI cost and latency, matching-quality dashboard |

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
