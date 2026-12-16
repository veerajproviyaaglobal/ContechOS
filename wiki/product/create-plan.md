---
id: CX-CREATE-PLAN
title: "The + (Create): a guided flow"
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
links_to: [D-CX-037, D-CX-032, CX-BRAND]
aliases: ["13-create-plan.md"]
source: null
source_sha: null
ingest: true
---
# The + (Create): a guided flow

The proposal for the + as one guided flow with a moving centre, the three routes (need, offer, proof) and their questions.
Built in prototype-2 on 4 Dec 2026 (D-CX-037); while building it became "the card builds itself" (D-CX-032).
The proposal text is kept as written; the status paragraph says what changed.

**Status:** **built** in `prototype-2` (4 Dec 2026, `screens/create.js`, `css/create.css`). Decision row in `06-decisions.md`. Changed from this proposal while building, after Veeraj's reference picture: **the card builds itself** (Veeraj, 4 Dec 2026, on recommendation A): the listing card sits in the glow and fills in as you answer, and the card itself is the check, so the separate read-back list is gone. The choose step is three plain rows under the mark (a sideways title row, a vertical wheel and three side-by-side cards were tried first and dropped the same day); a warm orange glow sits behind the centre; answer chips and the input are frosted glass. Proposal text below kept as written. Veeraj's ask: turn the + into "AI type" screens with something moving in the middle, and walk the three routes (need, offer, proof) step by step, "a complete automation type of a flow". Waits for his answers to the open questions at the end.

---

## 1. What the + does today

```
 tap +  →  Create screen
           ┌──────────────────────────────┐
           │ [I need] [I offer] [I can prove]   ← three chips
           │ WHAT DO YOU NEED TODAY?       │   ← orange field, one text box + mic
           │ "We heard": Place · Sector …  │   ← tags appear as you type
           │ [ Find who can help → ]       │
           │ Or try one: 3 examples        │
           └──────────────────────────────┘
   need  → Confirm need ("Reading your need" → "Did we get this right?") → need hub
   offer → a toast, then Profile          ← dead end
   proof → the REX form (title, what was done, result, evidence, who confirms) ← a long form
```

**What is wrong with it:**
1. Only the need has a real path. Offer ends in a toast. Proof drops you into a long form.
2. One big text box asks the user to know what to write. The questions the product needs (where, how soon, who confirms) are never asked; they are guessed from words.
3. Nothing on screen shows the system working. The moment that should feel smart looks like a form.

## 2. The proposal: one guided flow, one question per screen

```
  tap +        CHOOSE              ASK (3–5 steps)            READ BACK             DONE
 ───────►  ┌─────────────┐   ┌──────────────────────┐   ┌──────────────────┐   ┌────────────┐
           │   ◉ mark     │   │  ◉ mark (listening)   │   │ ◉ (thinking swirl)│   │ ◉ settles  │
           │ What do you  │ → │  Q: Where is it?      │ → │ Did we get this   │ → │ into the    │
           │ want to do?  │   │  [Mexico][Spain][…]   │   │ right? (edit any) │   │ mark → goes │
           │ Need/Offer/  │   │  or type / speak      │   │ [Looks right →]   │   │ to result   │
           │ Prove        │   │  ●●○○  Skip           │   └──────────────────┘   └────────────┘
           └─────────────┘   └──────────────────────┘
```

**The moving centre:** the ContechOS mark with the golden-angle dot field we built for NFC. One motion family across the app, not a new gimmick. It has four states:
- **Idle:** the mark breathes, a few dots drift.
- **Listening** (typing or speaking): the dots lean toward the answer, the wave follows the voice.
- **Thinking** (between steps, before the read-back): the full swirl, slow.
- **Done:** the dots fold back into the solid mark, and the next screen opens.

The mark never spins. Fade and slide only (brand Motion rules).

**Rules of the flow:**
- One question per screen. Answer by tapping a suggestion, typing, or speaking.
- Every step has **Skip** and **Back**; progress dots show how many are left.
- The first question is always the open one ("say it in your own words"). The next steps only ask what that answer did not already give. If the first answer names Mexico, the place step is skipped. This is what makes it feel automatic.
- The read-back is the one place to fix anything; every line is editable.
- One orange action per screen (`04-brand.md`): the answer's Next.

## 3. The three routes and their questions

| Route | 1 (open) | 2 | 3 | 4 | 5 | Ends in |
|---|---|---|---|---|---|---|
| **I need** | What do you need? | Where? | How soon? (this month · this quarter · exploring) | What would prove it works? | — | Confirm need → need hub (matching starts) |
| **I offer** | What can you offer? | Where can you deliver? | Who is it for? (sector chips) | Do you have field proof? (yes → link it · not yet) | — | Your offer is live → live needs that fit it (swipe) |
| **I can prove** | What worked on site? | Which project, where, when? | What did you measure? (before → after) | Who can confirm it? (client contact) | Photos or files | Sent to the client to confirm → proof level shown |

The questions come from the concept: Need (goal, place, stage), Offer (capability, region, sector), REX (`auto_draft → client_validation → published`).

## 4. AI now and later

The locked decision (`06-decisions.md`, 1 Dec 2026, founders) says **AI matching is live from launch**. In this prototype the steps are scripted (word rules, as the "We heard" tags do today). The same screens later run on the real model: the screens do not change, only what answers them. So the UI can be built now and stays true later.

## 5. Build pieces (intern-sized)

| # | Piece | Size |
|---|---|---|
| 1 | The mark field as a reusable component with four states (from `nfc.js`) | Medium |
| 2 | Choose screen (three routes) | Small |
| 3 | The step engine: one question per screen, chips / type / speak, skip, back, dots, skip-if-known | Medium |
| 4 | Read-back screen per route, editable lines | Medium |
| 5 | Done states and where each route lands (offer and proof get real endings) | Small |
| 6 | Jump-list entries, phone-size checks | Small |

## 6. Open questions for Veeraj
1. Is this the full brief, or is there more vision?
2. Does the flow say "AI" to the user in the pilot, or stay quietly guided? (The founders locked AI matching from launch: check with Vaishnavi before it is shown outside.)
3. The moving centre: reuse the NFC dot field (recommended, one motion family), or explore three directions through the design flow first?
