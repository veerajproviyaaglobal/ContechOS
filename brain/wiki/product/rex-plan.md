---
id: CX-REX-PLAN
title: "REX (field proof): what it is for, and how to show it"
project: contechos
lane: product
sublane: null
doc_type: plan
areas: [product, prototype]
access: team
owner: lead-dev
status: canonical
audience: internal
last_reviewed: "2026-12-04"
review_every_days: 90
links_to: [D-CX-033, D-CX-034, CX-PRODUCT-V1]
aliases: ["14-rex-plan.md"]
source: null
source_sha: null
ingest: true
---
# REX (field proof): what it is for, and how to show it

What REX (Return on Experience) is, why it is the moat, the trust ladder of proof levels and how proof should be shown.
Decisions R1 to R6 (D-CX-033) came from this analysis; R2 was corrected the same day (D-CX-034): the tab is the founders' Knowledge library.
Built in prototype-2 on 4 Dec 2026.

**Status:** **built** in `prototype-2`, 4 Dec 2026 (`screens/rex.js`, `css/rex.css`). Veeraj said yes to all six recommendations (R1 to R6): decision row in `06-decisions.md`. Screens: `rex` (the Knowledge library: for you, search, coverage map, use cases, latest proof, webinars), `rex-usecase`, `rex-all`, `rex-mine`, `rex-detail` (one record), `rex-confirm` and `rex-confirmed` (the client confirms). R2 was corrected the same day: the tab is the founders' evidence library, not a proof desk (section 7.3). Still to check with Vaishnavi: the level wording (R1).
**Sources read:** the founders' full text (`source/04-CONTECH-OS-full-source-text.pdf`: Proof Engine, REX object, Knowledge pricing), `source/01-product-brief.md` §6, `02-product.md` (REX statuses), the Figma section "NEW / REX completion" (picture: `design/figma-reference/section-rex.png`), and the REX tab built in `prototype-2`.

---

## 1. The gist (read this if nothing else)

- **REX is the proof that something worked on a real site.** One project, one result, in numbers, confirmed by the people who were there.
- **It is not content.** The founders say it twice: "the REX therefore becomes evidence rather than content", and "proof (REX) is the currency of trust".
- **It is the moat.** Anyone can copy a directory or an AI search. Nobody can copy hundreds of client-confirmed results, linked to the companies, people and projects behind them.
- **So REX should look like a certified record, not like a blog feed.** The number is the hero, the proof level is a seal, the confirmation chain is visible, and every proof leads to a person you can talk to.
- **The current REX tab is a photo feed of articles.** Big photo, small result. That is the "content" look the founders warn against. It needs to flip: result big, photo small or gone.

---

## 2. What REX is (the founders' definition)

**REX = Return on Experience** (from the French *retour d'expérience*, a standard term in French engineering: the lessons and results after a job).

Each REX holds, in the founders' order:

| Part | Question it answers |
|---|---|
| Problem | What was happening? |
| Context | Which project, where, which organisation, which constraints? |
| Solution | What was put in place? |
| What happened | How was it deployed? |
| Result | What changed, in numbers? |
| Lessons learned | What should others know? |
| People you can talk to | Who to ask about it |
| Links | Related companies, capabilities, projects |

**The headline metric is fixed by the impact type** (the founders' V1 to V3):

| Impact | The number a REX must show |
|---|---|
| **V1 Carbon & ESG** | tCO2e avoided, kgCO2e per m², % reuse |
| **V2 Productivity & ROI** | days or hours saved, ROI %, money saved |
| **V3 People, risk & compliance** | accident rate, non-conformities cleared |

So every REX has **one headline number**, always of the right kind. That is what makes REX comparable, and what lets the founders later sell "what 30 projects tell us" (synthesis).

---

## 3. Why it exists (the intention)

### 3.1 In the product loop

```
NEED → MATCH → CONNECT → MEETING → PILOT → OUTCOME → REX
  ▲                                                   │
  └────────── the REX makes the next match better ◄───┘
```

REX is where the loop closes. Every finished job becomes proof, and that proof:
1. **Ranks matches.** In the founders' scoring, proof is 25% of the match score: a Gold REX on the same phase scores full, a Silver one half.
2. **Explains matches.** "Why this fits: they cut survey time 42% on a rail corridor like yours, confirmed by the client."
3. **Brings people in.** Public REX is free and searchable: someone types "how do I reduce concrete waste?" and lands on proof, then on the company, then asks for an introduction (Knowledge → Capability → Connection).

### 3.2 For each person

| Who | What REX does for them | What they do with it |
|---|---|---|
| **Solution provider** (startup, vendor) | Their **sales weapon**. Proof gets them matched and answered | Creates the proof after a job, asks the client to confirm |
| **Construction firm** (the client) | **Lowers their risk**: they see what worked before saying yes. Also visibility as an innovative firm | Confirms a provider's claim in one tap; reads proof before a meeting |
| **Investor, hub, institution** | Market evidence, benchmarks | Browses and compares |
| **Auditor** (third-party verifier) | A role: they sign Gold proof | Audits and signs |

**The key insight: the provider has the motive, the client has the credibility.** So the founders designed an **asymmetric workflow**: the provider does all the work (drafts), the client does almost nothing (one tap). That is the whole design brief in one line.

---

## 4. The science behind it (why these design choices work)

Plain words, with the design rule each one gives.

1. **Costly signals are believed.** A claim anyone can make for free ("we're the best") is ignored. A claim that cost someone something (a client putting their name on it, an auditor signing) is believed. → **Show who vouched, by name and role.** The proof level is the cost paid. Make it a seal, not a small tag.
2. **Specific beats general.** "42% less survey time per km, 6 weeks, 38 km, Querétaro" is believed; "faster surveys" is not. Numbers, dates, places, sources. → **The number is the hero.** Units always shown. Before → after when there is a baseline.
3. **Admitting mixed results makes everything more believable.** A library of only wins looks like marketing. The founders made it a rule: mixed and inconclusive results are publishable. → **Show "Mixed" honestly, same design weight**, with its lesson ("high wind cut the drone days"). This is a trust feature, not a failure state.
4. **People trust people like them.** A site manager trusts another site manager's word more than a vendor's. → **"People you can talk to"** at the bottom of every proof, with role and company, and one button to ask for an introduction.
5. **Sharing has a cost, so make it cheap and safe.** Research in construction shows firms both want to share and deliberately hide what gives them an edge. → **Anonymous by default** ("Rail contractor, not named"), **choose the audience** (Private · Network · Public), **ask what they want back** (visibility, introductions, customers), and **under 3 minutes** to create.
6. **The peak is the confirmation.** The moment a client confirms is the emotional high for the provider (their proof just levelled up). → Make "Confirmed: now Silver" a real moment, and tell the provider straight away.
7. **Recognition over recall.** Executives don't type paragraphs (founders: "selection over typing"). → Pre-fill from the pilot (60%), tap choices, voice note, PDF import.

---

## 5. Proof levels: the trust ladder

| Level | What it means | Who vouched | Look |
|---|---|---|---|
| **Gold** | Third-party verified | An auditor, digitally signed | The strongest seal |
| **Silver** | Client-confirmed | The client's named person, one tap | A solid seal |
| **Self-declared** | The provider's own figures | Nobody yet | An outline seal |
| **Qualitative** | Described, no numbers | Nobody | Text only |

**A problem to fix (decision R1):** the founders' texts don't agree.
- The product brief: Gold = third-party, **Silver = client-confirmed**, then self-declared, then qualitative (4 levels).
- The Proof Engine diagram: "Silver (Self-declared): bilateral declaration confirmed by the client". Same idea, confusing label.
- The "Core rules": 3 levels (third-party measured / self-reported with figures / qualitative).
- **Our prototype adds a "Bronze"** that no source has.
- **Recommendation:** use the brief's 4 levels with these exact names (Gold · Silver · Self-declared · Qualitative), and drop Bronze. Check the wording with Vaishnavi, because it becomes a public promise.

**Show the ladder as progress, not a grade.** On your own proof: "Self-declared → **ask Diego to confirm** → Silver". The next rung is always one action away.

---

## 6. The life of one proof

```
 PROVIDER                          CLIENT                         AUDITOR (optional)
 ────────                          ──────                         ───────
 Draft (pre-filled from pilot)
   │ adds numbers, source, audience
   ▼
 Sent to confirm ───────────────►  Confirm request (a Move on Home)
   │                               "Review this field proof"
   │                               ✓ I took part  ✓ The figures are right
   │                     ◄──────── Confirm   or   Request a correction
   ▼
 SILVER, published to the audience chosen
   │ (optional) submit for audit ─────────────────────────────►  Audit in progress
   │                                                              │ signs, or asks for changes
   ▼                                                    ◄─────────┘
 GOLD
```

Status words (from `02-product.md` and Figma's state cards): draft · waiting for confirmation · confirmed · audit in progress · changes needed · rejected · published.

**Figma draws these as nine separate cards.** That works as a state sheet for developers, but users should see **one chain on the proof itself**: three dots (Drafted · Client confirmed · Audited), the current one marked, and one line under it saying what's next. One component replaces nine screens.

---

## 7. How it should be shown

### 7.1 The personality

The brand says "Built like infrastructure. Designed like software." For REX that means **a certified engineering record**:

- **A record ID** like `REX-2026-089`, in label style. It's technical and real, and it fits the raw edge Veeraj likes.
- **A seal** for the proof level. A clear mark, not a coloured pill.
- **The headline number in the display font** (Roboto Flex, big): **42%** less survey time per km. The number is the loudest thing on the card.
- **Before → after** as a small two-value bar when there is a baseline.
- **Hairlines, label over value, columns.** It reads like a data sheet, not a magazine.
- **The photo is a witness, not a poster.** Small, beside or under the facts. Never above the number.
- **No social mechanics:** no likes, no views, no comments.

### 7.2 The "3-second card" (the founders' own spec, adapted)

What someone must get in 3 seconds while scrolling:

```
┌────────────────────────────────────────┐
│ ◆ SILVER · CLIENT-CONFIRMED   REX-089 │  ← seal + record ID
│                                        │
│ 42%                                    │  ← headline number, display font
│ less survey time per km                │  ← its unit / meaning
│                                        │
│ Earthworks monitoring, Querétaro rail  │  ← the problem, one line
│ GeoTrack Systems · 6 weeks · 2026      │  ← who · how long · when
│ ─────────────────────────────────────  │
│ Productivity · Monitoring        →     │  ← impact type + tags, opens it
└────────────────────────────────────────┘
```

The founders' version also has "Match score (%)" in the header. **Leave it out**: their own UX rule 3 says "never Match score 87%, always the reason". Show "Fits your need: rail monitoring" instead.

### 7.3 The REX tab: the founders' Knowledge library (corrected 4 Dec 2026)

**Correction (Veeraj, 4 Dec 2026: "according to the concept of the founders, it is a pretty big feature").** The first build made the tab a "proof desk", a to-do list first and a library second. That was Claude's framing, not the founders'. In their text REX is the **evidence engine**: the tab is **"REX & Webinars"**, the public **Knowledge** module, where anyone finds what the industry has proven, by problem. Your own proof and confirm requests are a small part of it.

Their structure, which the tab now follows, top to bottom:

1. **For you** (one compact strip, only what concerns you): a result waiting for your confirmation (the orange row), and your own proof with where it stands (opens its own screen).
2. **Search by problem:** "How can I reduce concrete waste?" returns **field proof, use cases, companies and experts** together (Knowledge → Capability → Connection).
3. **The coverage map** (founders' "REX Coverage Heatmap"): lifecycle phase (Design · Execution · Operations) × impact (Carbon · Productivity · Safety). Each cell shows how many proofs exist, as a dot sized by count. Tap a cell to see its use cases.
4. **Use cases** (founders' "Use Case (UC-1042) ↔ Field Proofs (REX-YYYY)"): the theory of a solution, with every real project under it. Each shows the count, the levels, and the typical result. This is what later becomes the paid synthesis ("what 30 projects tell us").
5. **Latest field proof:** the 3-second cards; "See all" opens the full library with impact filters.
6. **Webinars:** talks linked to their use case.

Counts are network-wide; some proofs are **private to their members** (founders: Public · Network · Selected · Private), so a use case can say "6 proofs, 2 open to you". That is the concept working, not missing data.

The taxonomy (P phases, T technology, V impact) shows in **plain words** with the code small (founders: "users never need to learn the taxonomy").

### 7.4 The proof detail

Top to bottom, in the founders' order but led by the result:
1. Seal + record ID + the chain (Drafted · Client confirmed · Audited).
2. **The headline number**, then up to 3 figures (before → after).
3. The problem in one sentence. Then context as label/value (client, place, period, method).
4. What happened · Lessons learned (short text, readable).
5. **How it was confirmed:** the name and role of who confirmed, the date, the source file ("Site log, 10 Apr 2025").
6. **People you can talk to** → **Ask for an introduction (orange)**.
7. Secondary: "Start a similar pilot", "Audit report (PDF)" when Gold.

### 7.5 Confirm a proof (the client's screen; Figma "Participant review")

**This is the most important REX screen.** Without it there is no Silver, and without Silver the matching has nothing to rank on. Rule: **under 20 seconds, one hand, no typing.**
- What you're asked: "Diego from GeoTrack asks you to confirm this result."
- The claim and the numbers, with the source.
- Two plain checks: "I took part in this project" · "These figures are right".
- **Confirm** (orange) · "Something's wrong" (asks what, then sends a correction).
- One line of reassurance: "Your name shows only after you confirm. You can stay anonymous."
- It arrives as a **Move on Home** ("Confirm Diego's proof"), so it lives in the to-do list where action already happens.

### 7.6 Create a proof

Already built as the + "Field proof" route (the card builds itself). Against the founders' spec it is missing:
- **The source** of the numbers (a dated file or reading) for baseline and result. Without it nobody can confirm or audit.
- **Who can see it:** Private · Network · Public, plus "show our name / stay anonymous".
- **What you want back:** introductions, customers, partners, visibility (founders §7.1). One tap step.
- **Pre-fill from a finished pilot** (60% filled) and "voice note" / "import report" as ways to answer. In the prototype these can be simulated, as the mic already is.

### 7.7 Proof everywhere else

REX is worth most **next to what it proves**:
- **Match cards and match detail:** the seal + the headline number ("Silver · 42% less survey time").
- **Company profile:** a proof portfolio (count by level, best 3 numbers).
- **Need hub:** "Proof attached to your need".
- **Discover search:** proof shows up in results beside companies and people.

---

## 8. What's wrong today, and what's good

| Place | Today | Verdict |
|---|---|---|
| REX tab | Huge photo first, result small at the bottom; "5 field cases" feed; topic chips | **Wrong shape:** reads as articles. Flip it: number first, seal, photo small |
| Filters | All · Verified · Rail · Earthworks · Monitoring | Weak: should be impact (Carbon · Productivity · Safety) + level + "fits my need" |
| Levels | Silver, Bronze, Qualitative | **Bronze doesn't exist** in any source. Fix with R1 |
| Your own proof | Not shown | **Missing:** the tab has no "mine" or "waiting on me" |
| Confirm screen | Not built | **Missing:** the most important screen |
| Status chain | Not shown | Missing: Figma's 9 state cards become one chain |
| Detail | Good: facts, figures, "How it was confirmed", people, Request introduction | **Keep.** Lead with the number, add the chain and record ID, shrink the bleed photo |
| + proof route | Built | Add source, audience and "what you want back" |
| Figma create form | One long form with 7 fields | Replaced by our + route (better). Keep its fields as the checklist |
| Figma participant review | Good content; two toggles; Confirm / Request correction | **Keep the content.** Make it faster: checks, not toggles; one screen, no scrolling |

---

## 9. Decisions for Veeraj

| # | Question | Recommendation |
|---|---|---|
| **R1** | Proof level names | **Gold · Silver · Self-declared · Qualitative**; drop Bronze. Check the wording with Vaishnavi |
| **R2** | What the REX tab is | ~~A proof desk~~ → **the founders' Knowledge library** (corrected 4 Dec 2026, section 7.3) |
| **R3** | The card's hero | **The headline number**, not the photo |
| **R4** | Match % on proof cards (founders' spec has it) | **No %**: show "Fits your need" with the reason (their own rule 3) |
| **R5** | Add source, audience and "what you want back" to the + proof route | **Yes**, three short steps |
| **R6** | Build the client's Confirm screen and the "Confirm Diego's proof" Move on Home | **Yes, first.** It's the heart of Silver |

---

## 10. Build pieces (intern-sized)

| # | Piece | Size |
|---|---|---|
| 1 | Proof seal + record ID + status chain as shared components | Small |
| 2 | 3-second proof card (number first) | Small |
| 3 | REX tab as proof desk: Waiting on you · Your proof · What worked, with impact filters | Medium |
| 4 | Confirm a proof (client screen) + its Move on Home + confirmed moment | Medium |
| 5 | Proof detail: number-led, chain, confirmation, people | Small (exists, rework) |
| 6 | + proof route: source, audience, what you want back | Small |
| 7 | Proof on match cards, company profile, need hub | Small |
| 8 | State handling: changes needed, rejected, mixed result (honest, same weight) | Small |

Suggested order: 1 → 2 → 4 → 3 → 5 → 6 → 7 → 8. The confirm screen comes early because without it there's no Silver.
