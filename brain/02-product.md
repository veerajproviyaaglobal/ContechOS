# 2. Product

Sources: `source/01-product-brief.md`, `source/02-technical-architecture-v0.2.md`.

## V1 scope

| # | Area | What it contains | V1 level |
|---|---|---|---|
| 1 | **Discover** | Need in natural language, AI interpretation, results with explanations | Core |
| 2 | **Search and add** | One search for people, companies, capabilities, needs, knowledge; connect directly | Core |
| 3 | **Connect** | Profiles, connections, introductions, network, messaging | Core |
| 4 | **Opportunities** | Simple pipeline | Core, simple |
| 5 | **Event Mode** | Agenda, QR exchange (NFC under test), quick signup, meetings, post-event follow-up | Core |
| 6 | **Knowledge** | Curated REX and webinar library, read-only, plus Silver REX | Core |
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
