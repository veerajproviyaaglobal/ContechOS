# ConTech OS — Technical Architecture v0.2

**Status:** Draft for team review · **Updated:** 1 Dec 2026 (v0.2 records team decisions on hosting, mobile stack, NFC, matching and direct search)
**Inputs:** `CONTECH OS.pdf` (product vision, V1 scope, data model, UX principles), the Figma prototype (`Contech (Copy)`, page "ui screen"), and `ConTech OS - Brand & Design Tokens v0.1`.
**Purpose:** Fill the system-level gaps beneath the product architecture so design and engineering can start building V1.

---

## 0. Source of truth

The doc holds several generations of thinking. This architecture assumes:

- **Primary:** the later AI-first product spec — Product Vision, the Three Entry Doors, the seven object families, UX Principles, and V1–V4 scope.
- **Retained as internal signals:** the earlier blueprint's P/T/V taxonomy, TRL levels, and Gold/Silver proof levels. They become data fields and ranking inputs, not the user-facing model.
- **Dropped:** the astrology-based rationale. The onboarding *behaviours* it produced (60-second signup, progressive profiling, checklists instead of free text) are kept.
- **Brand:** orange / navy / cream with serif headlines, as defined in `ConTech OS - Brand & Design Tokens v0.1` (confirmed 1 Dec 2026).

### Decision log

| Date | Decision |
|---|---|
| 1 Dec 2026 | Brand: orange / navy / cream, serif headlines |
| 1 Dec 2026 | Hosting: **EU region** |
| 1 Dec 2026 | Mobile: **React Native (Expo)** |
| 1 Dec 2026 | NFC: **validate with a device test** before committing the flow |
| 1 Dec 2026 | Matching: **AI matching live from launch for all users**, automated wherever it meets the quality bar (see §5) |
| 1 Dec 2026 | **Direct search and add**: users can find any person or company and connect with them without waiting for a match (see §5.4) |

---

## 1. Key decisions (summary)

| # | Decision | Rationale |
|---|---|---|
| D1 | **Postgres + pgvector** as the single primary store; no graph DB in V1 | Relational edges plus embeddings cover V1 graph needs. Revisit at V3. |
| D2 | **One API** serving web and mobile | One permission model and one business-logic layer. |
| D3 | **Row-level security (RLS)** enforces visibility in the database | Private pilots and public evidence share tables, so leaks must be prevented below the app layer. |
| D4 | **One AI matching pipeline, live from launch**, with a confidence-based quality gate | Resolves the P/T/V formula vs "explain every match" conflict; automates from day one without exposing weak matches. |
| D5 | **Explicit state machines** for Need, Introduction, Connection, Opportunity, Pilot, REX and Claim | Every screen must show "what can I do next?" |
| D6 | **QR primary; NFC subject to device test** | iOS can read NFC tags but generally cannot act as a tag phone-to-phone. |
| D7 | **Offline-tolerant Event Mode** | Venue Wi-Fi and jobsite connectivity are unreliable. |
| D8 | **Consent ledger + per-object visibility** from day one | GDPR (EU hosting, France launch); DPDP Act for India users. |
| D9 | **EN/FR in data, not just UI**; language-independent codes | The doc requires no mixed-language states. |
| D10 | **Shared design tokens** exported to web CSS variables and the React Native theme | Keeps the brand identical on web and mobile. |
| D11 | **EU hosting** for all data stores, AI processing and backups | Single region keeps V1 simple and GDPR-aligned. |
| D12 | **Direct search and add** alongside AI matching | Users don't depend on the algorithm to reach someone they already know or want. |

---

## 2. System overview

```
             ┌──────────────┐        ┌──────────────┐
             │ Mobile app   │        │ Web app      │
             │ (Expo / RN)  │        │ (Next.js)    │
             └──────┬───────┘        └──────┬───────┘
                    │   HTTPS / typed API    │
                    └───────────┬────────────┘
                         ┌──────▼──────┐
                         │  API layer  │  auth · permissions · business rules
                         └──┬───┬───┬──┘
          ┌─────────────────┘   │   └───────────────────┐
   ┌──────▼──────┐     ┌────────▼────────┐     ┌────────▼────────┐
   │ Postgres    │     │ Job queue /     │     │ AI service      │
   │ + pgvector  │◄────┤ workers         ├────►│ structuring,    │
   │ + RLS       │     │ (matching,      │     │ embeddings,     │
   └──────┬──────┘     │ ingestion,      │     │ explanations,   │
          │            │ notifications)  │     │ audio-to-REX    │
   ┌──────▼──────┐     └────────┬────────┘     └─────────────────┘
   │ Object      │              │
   │ storage     │     ┌────────▼────────┐
   │ (evidence,  │     │ Notifications   │  push · email · in-app
   │ PDFs, audio)│     └─────────────────┘
   └─────────────┘
   All components hosted in an EU region.
   Cross-cutting: audit log · analytics events · consent ledger · i18n · design tokens
```

### Stack (V1)

| Layer | Choice | Notes |
|---|---|---|
| Mobile | **React Native (Expo)** — decided | Shares TypeScript types and design tokens with web. NFC via `react-native-nfc-manager` (needs an Expo development build, not Expo Go). |
| Web | Next.js | SEO for public profiles and knowledge pages. |
| API | TypeScript (tRPC or REST + OpenAPI) | OpenAPI is preferable if a public API is planned (V4). |
| Database | Postgres 16 + pgvector + pg_trgm | Managed provider, **EU region** (e.g. Frankfurt, Paris or Ireland). |
| Auth | Managed auth with MFA, magic link, SSO (SAML/OIDC) for enterprise | The Figma already has MFA and backup codes. |
| Queue | Postgres-backed queue (e.g. pg-boss) or a managed queue | Enough for V1 volumes. |
| AI | LLM, embeddings and speech-to-text via an internal gateway | Use providers offering EU data processing and no training on customer data. The gateway logs prompts and outputs, enforces budgets, and allows swapping providers. |
| Storage | S3-compatible, EU region, signed URLs | Evidence files are private by default. |
| Search | Postgres full-text + trigram + vector | Powers both AI matching and direct search. |
| Hosting | Web/API on an EU region; mobile builds via EAS | Confirm every sub-processor (email, push, analytics, error tracking) can keep data in the EU. |
| Design system | Figma variables → exported JSON → web CSS variables + RN theme | See Brand & Design Tokens doc. |

---

## 3. Identity, organisations and permissions

### 3.1 Model

```
Person ──< Membership >── Organisation ──< Workspace
   │            (role)          │
   └── PersonProfile            └── OrgProfile (Digital Passport)
```

- A **Person** can belong to several organisations (consultants, academics).
- **Membership roles:** `owner`, `admin`, `member`, `viewer`.
- **Platform roles:** `event_organiser` (per event), `verifier` (per scope), `match_reviewer` (internal), `platform_admin`.
- **Workspace** is the private container for pilots, opportunities, and internal notes.

### 3.2 Visibility levels on every object

| Level | Who sees it |
|---|---|
| `private` | Owner organisation's workspace members only |
| `participants` | Parties to a specific introduction, opportunity or pilot |
| `connections` | Accepted connections |
| `members` | Any signed-in user with a complete-enough profile |
| `public` | Anyone, including search engines |

Defaults: needs → `members` (with an option for anonymous), pilots → `participants`, REX → `members` with anonymised parties, capabilities → `public`, personal contact details → `connections`.

### 3.3 Enforcement
- RLS policies on every table keyed on `visibility`, `owner_org_id`, and a `participants` join.
- The API never bypasses RLS except in audited admin and reviewer paths.
- **Anonymous needs:** the poster's identity is stored but masked until they accept an introduction.
- **Searchability setting** per person: `everyone` · `members` · `connections only` · `hidden`. Direct search respects it.

---

## 4. Core data model (V1)

All entities carry `id (uuid)`, `created_at`, `updated_at`, `created_by`, `owner_org_id`, `visibility`, `source` (user, reviewer, import, AI) and `lang`.

| Family | Tables | Key fields |
|---|---|---|
| Actors | `person`, `organisation`, `membership`, `expert_profile` | org type (contractor, solution provider, investor, academic, hub, public body, verifier), country, regions served, size, searchability |
| Capabilities | `capability`, `capability_tag` | category code, description (EN/FR), TRL, geographies, delivery mode, local partner, embedding |
| Intents | `need`, `offer`, `looking_for`, `availability` | intent type (solve, source, partner, fund, pilot…), free text, structured fields, urgency, budget band, embedding |
| Context | `project`, `asset`, `constraint` | lifecycle phase, geography, asset type, systems in use (e.g. Primavera, Procore), regulations |
| Relationships | `connection`, `connection_request`, `introduction`, `match`, `opportunity` | status, parties, reason, source (AI match, direct search, event, NFC/QR), next action, expiry |
| Evidence | `evidence`, `rex`, `claim`, `verification` | proof level, metrics, files, verifier, anonymisation flags |
| Outcomes | `meeting`, `pilot`, `pilot_kpi`, `outcome` | baseline, target, actual, decision (scale, extend, close) |
| Events | `event`, `event_attendee`, `ticket`, `event_meeting`, `contact_exchange` | method (QR, NFC, manual), timestamp, note, tags |
| Matching | `match_run`, `match_candidate`, `match_feedback`, `eval_case` | model version, confidence, gate decision, explanation, user/reviewer feedback |
| Governance | `consent`, `audit_log`, `report`, `taxonomy_term`, `taxonomy_version` | — |

**Edges** are rows in typed join tables (e.g. `capability_evidence`, `org_project`, `need_match`). This gives the doc's "Related to…" navigation and every-dead-end-leads-somewhere rule without a graph database.

---

## 5. Matching and search

### 5.1 AI matching pipeline (live from launch)

```
Need text (typed or spoken)
   │
1. STRUCTURE   LLM → JSON: problem, intent, capabilities required,
               lifecycle phase, geography, systems, constraints, timing.
               User confirms or edits ("Confirm Need" screen).
   │
2. FILTER      Hard eligibility: geography served, language, visibility,
               searchability, TRL ≥ minimum, blocked or declined parties excluded.
   │
3. RETRIEVE    Hybrid: vector similarity (need ↔ capability/evidence)
               + keyword + taxonomy-code overlap. Top ~100 candidates.
   │
4. RE-RANK     Features: taxonomy fit, evidence strength (verified > self-declared),
               local delivery capability, availability, past outcomes,
               reciprocity (do they need something this user offers?).
   │
5. EXPLAIN     LLM writes "why this matches", citing only stored facts
               (evidence IDs, projects, partners). Any claim without a
               source reference is rejected and regenerated.
   │
6. GATE        Confidence score per candidate → auto-publish, hold, or drop (§5.2).
   │
7. LEARN       Log impressions, saves, intro requests, acceptances,
               meetings, outcomes and reviewer decisions as training labels.
```

**Display rules**
- The user sees a qualitative label (Strong, Good, Exploratory, or "Mutual opportunity" when reciprocity applies) plus the explanation, never a raw percentage. The concept's match card ("You need a pilot site. Maya needs field monitoring.") is the reference pattern.
- Explanations come only from retrieved records, which prevents invented facts about real companies.
- **No-match path:** show the closest partial matches, related knowledge, direct search, and let the user save the need and receive alerts.

### 5.2 Quality bar and automation

AI matching runs for every user from launch. Automation is controlled per match by a quality gate rather than by switching the whole system on or off.

| Gate outcome | Condition | What happens |
|---|---|---|
| **Auto-publish** | Confidence ≥ publish threshold, explanation fully grounded, hard filters passed | Shown to the user immediately |
| **Hold for review** | Between hold and publish thresholds, or a sensitive case (anonymous need, high-value opportunity, first match for a new org) | Internal reviewer approves or rejects within an SLA (e.g. 24 h); user sees "More matches being checked" |
| **Drop** | Below hold threshold, or ungrounded explanation | Not shown; logged for evaluation |

**Setting and raising the bar**
- **Evaluation set:** 50–100 real needs with expert-judged relevant matches, extended monthly.
- **Launch thresholds:** set so auto-published matches reach the agreed precision target (e.g. precision@5 ≥ 0.7 and >80% judge agreement, per the doc) on the evaluation set.
- **Live monitoring:** acceptance rate of shown matches, intro requests per match, "not relevant" feedback, and reviewer override rate.
- **Ratchet:** as monitored metrics hold above target for a period (e.g. 4 weeks), lower the publish threshold so more matches auto-publish; if they drop, raise it automatically.
- Every model, prompt or threshold change re-runs the evaluation set before release (`match_run.model_version`).

### 5.3 Proactive matching
- Runs when a need is confirmed, when a new capability or evidence record is published, and nightly for open needs.
- New high-confidence matches trigger a notification (respecting the user's preferences and digest settings).

### 5.4 Direct search and add someone

Users can find and connect with anyone directly, independent of AI matching. This also covers the Figma's "Home · Global search", "Actors · Search / People results / Company results" and "Search · Advanced filters" screens.

**Search**
- One search bar for people, companies, capabilities, needs and knowledge (typed or voice).
- Results grouped by type; filters for country, organisation type, capability category, lifecycle phase, evidence level, event attended.
- Natural-language queries ("BIM experts in Lyon") go through the same structuring step as needs; exact names use trigram/full-text match.
- Respects visibility and each person's searchability setting.

**Add someone (connection request)**

```
Search → Profile → "Connect" (optional note + reason/tag)
   → connection_request: pending → accepted | declined | expired (30 days) | withdrawn
   → accepted: connection created, contact details revealed per sharing settings,
               thread opened, person feeds future matching (reciprocity signal)
```

- **Other ways in:** QR/NFC at events (instant connection, both sides consented by the tap/scan), import from phone contacts or email (opt-in, matched by email hash), and inviting someone not on the platform (email/WhatsApp invite link that creates a pending connection on signup).
- **Introduction vs connection:** a *connection* is direct between two people. An *introduction* is brokered (via a mutual contact or the platform) and is used when the target restricts direct requests.
- **Anti-spam:** daily limit on outgoing requests for new accounts, rate limits that loosen with profile completeness and acceptance rate, report/block on every request, and no bulk messaging.
- **Privacy:** people can require "introductions only" or hide from search entirely.

---

## 6. Trust: claims, evidence and verification

### 6.1 Profile claim lifecycle
`unclaimed (imported)` → `claim requested` → `claimed (domain email or document check)` → `verified org` · `disputed` · `suspended`

### 6.2 Evidence proof levels (from the doc)
| Level | Meaning | How it is reached |
|---|---|---|
| Gold | Third-party verified | Signed by an approved verifier within their scope |
| Silver | Bilateral ("Client-confirmed evidence" in UI) | Provider drafts, client confirms with one click |
| Bronze | Self-declared with figures | Provider only |
| Qualitative | Narrative only | Provider only |

- Every verification is an `audit_log` entry with the verifier's identity and scope.
- **Disputes:** any named party can dispute; the evidence is hidden pending review.
- **Mixed or failed results are publishable** (doc rule), defaulting to anonymous parties.

---

## 7. State machines

Each status defines its allowed transitions, owner and next action, and drives the UI and notifications.

**Need:** `draft → confirmed → matching → matched → in_progress (intro/opportunity open) → resolved | paused | archived`. Auto-prompt after 30 days of inactivity.

**Connection request:** `pending → accepted | declined | expired (30 days) | withdrawn`. Declines are silent to the sender.

**Introduction:** `requested → (review if held by gate) → sent → accepted | declined | expired (14 days) → meeting_scheduled → completed`. Declines are private, with an optional reason that feeds matching.

**Opportunity:** `open → qualifying → proposal → pilot | contract | closed_won | closed_lost`.

**Pilot (private beta in V1):** `charter_draft → charter_signed → setup → field_testing → data_collection → evaluation → decision(scale | extend | close)`. Weekly check-ins; deviation alerts when KPIs drift.

**REX:** `auto_draft (inherited from pilot) → provider_edit → client_validation → published(proof level) | disputed`.

---

## 8. Event Mode and NFC

### 8.1 Event architecture
- **Event** has organisers, an agenda, sessions, attendees, tickets and meeting slots. One user attends many events; profiles persist across them.
- **Organiser console (web):** import attendees (CSV/API), customise branding, set meeting rules, and view post-event analytics. This is the licensed product.
- **Fast signup** (≤30–60 s): name, company, role, one intent. A profile is auto-created and enriched later (progressive profiling).

### 8.2 Contact exchange
| Method | Role | Notes |
|---|---|---|
| QR code | **Primary**, works on every phone | Personal QR encodes a signed, short-lived token, not raw personal data. |
| NFC | **Pending device test** (§8.5) | Likely forms: phone reads an NFC badge/sticker holding a universal link; Android phone-to-phone via host card emulation. |
| Search and add | Always available | Same flow as §5.4, with the event as context. |
| Manual entry | Fallback | Already in Figma ("NFC · Manual fallback"). |

### 8.3 Offline tolerance
- Cache the agenda, attendee list (consented fields only), tickets and the user's own QR on device.
- Queue scans, notes and tags locally; sync when online with idempotent server endpoints.
- Load-test for event peaks (e.g. 2,000 attendees, morning check-in burst).

### 8.4 Post-event conversion
A job runs 24–72 h after the event: summarises connections, prompts profile completion ("You made 12 connections…") and proposes AI matches with people not met.

### 8.5 NFC device test plan (decided)

Run before building the 12-screen NFC flow. Estimated effort: 2–3 days with an Expo development build.

| Test | Devices | Pass criterion |
|---|---|---|
| A. iPhone reads NFC sticker/badge (NDEF universal link) | 2+ iPhones (recent and ~3-year-old) | Opens the app's connect screen; works from background |
| B. Android reads NFC sticker/badge | 2+ Android phones (Samsung + Pixel or similar) | Same as A |
| C. Android → Android phone-to-phone (host card emulation) | 2 Android phones | Exchange completes in < 3 s |
| D. iPhone ↔ Android / iPhone ↔ iPhone phone-to-phone | Mixed | Record result; expected not to be generally supported on iOS |
| E. Timing and reliability | All | ≥ 95% success over 20 taps; median time to connected screen |
| F. Real venue conditions | All | Works with phone cases, lanyard badges, poor connectivity (offline queue) |

**Decision rule after the test**
- A and B pass, D fails → ship **NFC badges/stickers + QR**; reword the Figma flow from "tap phones" to "tap badge or scan QR".
- C also passes → add Android phone-to-phone as an extra.
- A or B fail → ship **QR only** in V1 and park NFC.

---

## 9. Privacy, data protection and governance

| Requirement | Implementation |
|---|---|
| Hosting | **EU region** for database, storage, backups, AI processing and logs. Maintain a list of sub-processors with their data locations and sign DPAs with each. |
| Lawful basis and consent | `consent` table: subject, purpose, scope, granted_at, withdrawn_at. Contact exchange and connection acceptance record the consent of both sides. |
| Per-field sharing | Users choose what their QR/NFC and accepted connections can see (Figma has "NFC · Privacy preferences"). |
| Search and discoverability | Searchability setting per person (§3.3); contact import is opt-in and matches on hashed emails only. |
| Data subject rights | Self-service export and deletion; deletion cascades or anonymises REX. |
| India users | EU hosting is the plan. Get legal advice on DPDP Act obligations (notice, consent, cross-border transfer rules) before onboarding Indian users at scale. |
| Imported company data | Only public business data; provenance stored per field; easy opt-out and claim. |
| AI data use | No customer data used to train third-party models; prompts logged with retention limits. |
| Automated matching transparency | Explain why each match is shown; let users give feedback or hide a match. |
| Audit | Append-only `audit_log` for verification, permission changes, admin access, gate overrides and exports. |
| Moderation | Report and block on profiles, messages, connection requests and intros; rate limits; admin review queue. |

*This is architecture guidance, not legal advice; confirm with counsel in France and India.*

---

## 10. Profile ingestion and enrichment

```
Sources (team-curated entry, CSV, public websites, event imports, user input)
  → extract → normalise → entity resolution (domain, name, country)
  → confidence per field + provenance → review queue (low confidence)
  → publish as "unclaimed" → owner claims and corrects
```

- Duplicate detection on organisation domain plus fuzzy name.
- Refresh schedule for imported data; stale fields are flagged.
- Seed enough curated profiles before launch for AI matching to return useful results (at minimum the demo dataset: 12 companies, 8 experts, etc., then the first real cohort).

---

## 11. Taxonomy governance

- `taxonomy_term(code, parent_code, version, label_en, label_fr, status)`.
- Stable codes; labels can change without breaking data.
- A mapping table links old P/T/V codes to new capability categories.
- Changes go through a versioned release; matching re-indexes on publish.

---

## 12. Supporting services

| Area | V1 approach |
|---|---|
| Notifications | One service: in-app, push, email. User preferences per type (Figma has "Notification preferences"). Digest mode to avoid noise. |
| Messaging | Threads tied to a connection, introduction or event contact; no open messaging to strangers, in line with "no social-media mechanics". |
| Analytics | A typed event schema from day one covering the doc's funnel: need created, first useful match, search → connect, intro requested/accepted, meeting, opportunity, pilot, outcome. North-star and Discovery Advantage are computed from these. Analytics provider must store data in the EU. |
| Billing and entitlements | An `entitlement` table checked by the API (feature flags per plan: Explore, Solve, Scale, Connect; event licences). Payments can be added later without code changes to features. |
| Integrations | Calendar (Google/Microsoft) for meetings; e-signature for pilot charters; Procore/Autodesk deferred to V2+. |
| Observability | Error tracking, structured logs, AI cost and latency dashboards, matching-quality dashboard (§5.2). |

---

## 13. V1 scope reconciliation (doc vs Figma)

| Area | Doc says (V1) | Figma has | Recommendation |
|---|---|---|---|
| Discover / Needs / AI Match | Core | Yes | Build, AI matching live with quality gate |
| Search and add someone | Implied | Global search, Actors search, Advanced filters | Build (§5.4) |
| Connect / Introductions | Core | Yes | Build |
| Event Mode | Core | Yes, plus NFC | Build with QR; NFC per device-test outcome |
| Knowledge / REX library | Core (curated) | REX create, review | Build read-only library + Silver REX |
| Pilot Management | Private beta | Full (KPIs, tasks, milestones) | Build behind a feature flag for invited workspaces |
| Opportunities pipeline | V1 | Yes | Build simple version |
| Settings, MFA, teams | Implied | Yes | Build |
| Billing | Not specified | — | Entitlements only, manual invoicing |

**Navigation:** the confirmed concept uses Home · Community · Add · Tickets · Search; the current Figma uses Home · Discover · Create · Events · REX. Agree the final IA, and decide where REX/Knowledge lives, before front-end build starts. The Search tab is the natural home for direct search and add.

---

## 14. Build order (indicative, ~12 weeks for a small team)

| Weeks | Milestone |
|---|---|
| 1–2 | Foundations on EU hosting: auth + MFA, organisations, roles, RLS, taxonomy tables, i18n, audit log, analytics schema, design tokens package. **NFC device test (§8.5) in parallel.** |
| 3–4 | Profiles and capabilities, claim flow, seed curated dataset, **direct search and connection requests** |
| 5–6 | Needs + AI structuring + Confirm Need; retrieval, re-rank, grounded explanation; **evaluation set and quality gate**; reviewer queue |
| 7–8 | Introductions, messaging, meetings, notifications, proactive matching |
| 9–10 | Event Mode: organiser console, QR exchange (+ NFC if test passes), tickets, offline queue, post-event conversion job |
| 11 | REX library and Silver validation; pilot workspace behind flag |
| 12 | Hardening: load test, privacy review, accessibility/contrast check, matching-quality sign-off against the bar, UAT with pilot partners |

---

## 15. Open decisions for the team

Resolved on 1 Dec 2026: brand, hosting region (EU), mobile stack (React Native), NFC approach (device test), matching mode (AI live from launch with quality gate), direct search and add.

Still open:
1. Confirm the later AI-first spec as the source of truth (§0).
2. Exact typefaces and licences (Brand & Design Tokens doc).
3. Precision target and thresholds for the quality gate, and who staffs the review queue (§5.2).
4. India users: legal review of DPDP obligations with EU hosting (§9).
5. Who the first verifiers are for Gold evidence.
6. Final bottom-navigation IA and where REX/Knowledge lives (§13).
7. NFC scope — decided by the device-test results (§8.5).
