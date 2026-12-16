---
id: CX-BRAND-HISTORY
title: "Brand history (until 2 Dec 2026)"
project: contechos
lane: design
sublane: null
doc_type: design
areas: [brand]
access: team
owner: lead-dev
status: archived
audience: internal
last_reviewed: "2026-12-02"
review_every_days: 90
links_to: [CX-BRAND, D-CX-001, D-CX-013]
aliases: ["04a-brand-history.md"]
source: null
source_sha: null
ingest: true
---
# Brand history (until 2 Dec 2026)

History only: the inherited 1 Dec 2026 brand, the Midnight colour choice and the open points of 2 Dec, as they stood before the guide was written.
Do not design from this page; the current guide is CX-BRAND (Glass, 13 Dec 2026).
Kept so old values, roles and the gaps of that day can be looked up.

**This file is history.** The current brand guide is [04-brand.md](brand.md) (CX-BRAND). Below is the file as it stood before the guide was written: the inherited 1 Dec brand, the Midnight choice and the open points of that day.

Source: `source/03-brand-and-design-tokens-v0.1.md` (confirmed direction, 1 Dec 2026, taken from the concept board "Contech OS — Built for your next move.").

**Status of this file:** this is the **inherited brand**, organised. It is not yet a complete brand guide. What is missing is listed at the bottom.

**2 Dec 2026, B1 decided by Veeraj:** the look is **reopened**, the **character below is kept**.

**Where it stands (2 Dec 2026):**

- **Phase one is light mode** (Veeraj, 2 Dec, later the same day). The approved direction stays; the colours are a **light set from the same family** (warm bone ground, white panels, near-black navy text, orange `#FF5A1F` with dark text on it). The Midnight dark values below are **parked for a later phase**. Exact light values are written here after his yes to the light iteration.
- **A little roundedness is added** to the edged look (the founder's ask): softened corners on controls and cards; hairlines, data and big type stay square.
- **The Figma screens are the layout reference** (`05-screens.md`).
- **Colour family chosen: Midnight** (next section). It replaces the inherited colour tables further down, which are kept as history.
- **The base is the founders' brand base:** [09-founders-brand-base.md](founders-brand-base.md) (CX-FOUNDERS-BRAND). Every design decision is checked against it; Veeraj decides what goes forward.
- **Typeface, shape, the logo and the rest of the UI language are open.** They wait for Veeraj's full vision. Then this file is rewritten as the complete brand guide (text styles, colours, UI language).
- **Everything from "Type" downwards is still the inherited 1 Dec version.** It describes a light, cream page. Read it as history until the guide is rewritten.

## Chosen colour scheme: Midnight (Veeraj, 2 Dec 2026)

Picked from six options in the second round. His direction for that round, in his words: "a little more brutalistic and minimalistic while clean and simple and nice".

| Token | Hex | Use |
|---|---|---|
| `color.bg.page` | `#060A12` | The app and page ground. Navy pushed to near black |
| `color.surface.panel` | `#121B2B` | Cards, panels, sheets, bars |
| `color.text.primary` | `#EDE8DE` | Headlines and body. The old cream, now the ink |
| `color.text.secondary` | `#98A2B3` | Metadata, captions, placeholders |
| `color.action` | `#FF5A1F` | **Action only** |
| `color.text.onAction` | `#060A12` | Text and icons on orange |

**Contrast (the readable-text bar is 4.5):**

| Pair | Ratio |
|---|---|
| Text on page | 16.23 |
| Text on panel | 14.13 |
| Secondary text on page | 7.69 |
| Secondary text on panel | 6.70 |
| Dark text on orange | 6.35 |
| Orange on page | 6.35 |
| Orange on panel | 5.53 |

**Rules that come with it:**

- **Orange always means something** (the founders' rule): primary action, match and connect actions, selected and active states. Never decoration.
- **Text on orange is the dark page colour, never white.** White on this orange is 3.12 and fails.
- **Dark is the main ground.** There is no light theme yet (`06-decisions.md`, B4).

**How it sits on the founders' base:** it is their own dark navy and orange, taken dark first. Their dark phone mock-up uses nearly the same two colours (`09-founders-brand-base.md`, "How the chosen scheme, Midnight, sits on this base").

**Still to define inside Midnight:** borders and hairlines, a third text level, disabled and pressed states, the focus ring, status colours (success, warning, error, info), a photo overlay.

**The options not chosen:** A Concrete, C Orange field, D Hazard, E Red line, F Blueprint field. The first round of six was rejected as not creative enough.

## Character

- **Warm, premium, industrial, human.** On 1 Dec: cream paper, deep navy ink, one confident orange. With Midnight the same three swap roles: navy is the ground, the cream is the ink, the orange stays the one action colour.
- **Editorial voice:** large serif headlines. "Your next big move starts here." "Meet your next collaborator."
- **Real people and real jobsites** in photos: rail, earthworks, hard hats, golden-hour light. No robots, no abstract AI imagery.
- **Action-led:** every screen ends in one clear orange action ("Request introduction", "Post a need").
- **Feel, from the product brief:** premium, minimalist, intelligent, industrial, human. References: Google Search, Linear, Notion, Perplexity, Dealroom. Avoid heavy gradients, fake dashboards, noisy enterprise UI.

**Tagline:** "Built for your next move."
**Three brand beats on the concept board:** Discover momentum · Connect with purpose · Take the next step.

## Colour: the inherited 1 Dec palette (history)

**Replaced by Midnight on 2 Dec 2026.** Kept so the old values and their roles can be looked up.

Hex values were sampled from an image. **They are close, not exact**, until locked in Figma variables.

### Core

| Token | Hex (approx.) | Use |
|---|---|---|
| `color.brand.orange` | `#FF5F0F` | Primary actions, FAB, active tab, selected chips, icons, notification dot |
| `color.brand.navy` | `#0B1320` | Headlines, primary text, wordmark |
| `color.surface.navy` | `#061324` | Dark feature cards (active need, match card), dark overlay |
| `color.bg.cream` | `#F8F5F0` | App and page background |
| `color.surface.card` | `#FFFFFF` | List cards, search bar, bottom nav |

### Neutrals

| Token | Hex (approx.) | Use |
|---|---|---|
| `color.surface.chip` | `#F2EFEA` | Unselected chips, segmented tabs |
| `color.border.subtle` | `#E5E4E2` | Dividers, evidence badge background |
| `color.text.secondary` | `#5F6166` | Greeting, subtitles, metadata |
| `color.text.tertiary` | `#909497` | Inactive nav labels, placeholders |
| `color.text.onDark` | `#FFFFFF` | Text on navy and on photo overlays |

### Accent

| Token | Hex (approx.) | Use |
|---|---|---|
| `color.tag.onDark` | `#4A2E20` | Warm brown pill on navy ("Mutual opportunity") |
| `color.status.success` | **not defined** | Verified evidence tick |

### Colour rules

- **Orange is for action only.** One primary orange action per screen. Never orange for decorative text.
- Body text is navy or grey on cream or white.
- **Contrast warning:** white text on `#FF5F0F` is borderline for small text. Use ≥ 16 px semibold on buttons, or darken to about `#E5530A` for small labels.

## Type

| Role | Concept shows | Recommended |
|---|---|---|
| Display, headlines, wordmark | High-contrast serif, bold | A licensed serif: Fraunces, Source Serif, or a commercial equivalent. **Not chosen** |
| Body, UI, buttons, nav | Clean sans | Inter or a similar humanist sans. **Not chosen** |

**Suggested mobile scale (size/line height):** Display 34/38 · H1 28/32 · H2 22/28 · Card title 17/22 · Body 15/20 · Caption 13/16 · Overline 11/14, uppercase, tracked +8% ("YOUR ACTIVE NEED").

## Shape, depth, layout

| | |
|---|---|
| **Radius** | Cards 20–24 px. Chips, buttons and the search bar are full pills |
| **Elevation** | Soft, warm, low shadows on white cards. No hard borders |
| **Bottom nav** | Floating white bar with a raised orange "+" in the centre |
| **Hero cards** | Full-bleed photo, dark navy gradient at the bottom for white text, round arrow button |
| **Spacing** | 8-pt grid, 24 px side margins |

## Components on the concept board

| Component | What it is |
|---|---|
| **Active-need hero card** | Overline + serif title + location · function + arrow |
| **AI search bar** | "What do you need today?" with mic and orange go button |
| **"Ready to move" list** | Thumbnail cluster + title + subtitle + chevron |
| **Match card (navy)** | Photo, name, role, "Mutual opportunity" tag, two-line reason, orange "Request introduction" |
| **Company row** | Logo/photo, name, "Local delivery · Mexico", badge "Client-confirmed evidence" |
| **Action sheet** | "What's your next move?" → Post a need · Share a capability · Add field evidence |
| **Segmented chips** | For you · Companies · Experts |

## Where the Figma file disagrees with the brand

| Item | Brand (concept board) | Figma today | To do |
|---|---|---|---|
| Headline font | Serif | Geometric sans | Update |
| Wordmark | "Contech OS" serif | Grey placeholder block | Replace |
| Bottom nav | Home · Community · Add · Tickets · Search | Home · Discover · Create · Events · REX | **Decide** (06-decisions, N1) |
| Hero accent | Solid navy gradient | Navy/indigo gradient | Use solid navy |
| Search bar on Home | Present | Absent | Add |

## What a complete brand guide still needs

| Missing | Note |
|---|---|
| Exact hex values | **Done for the six core colours** (Midnight, 2 Dec). Borders, states and status colours still to set |
| The two typefaces and their licences | Web and mobile. The founders' design direction names Plus Jakarta Sans (`09-founders-brand-base.md`) |
| Logo and wordmark | The founders' Fibonacci symbol exists as small pictures only (`09-founders-brand-base.md`). No vector, no clear-space or minimum-size rules, and the spelling of the name is not settled |
| Status colours | Success, warning, error, info; plus states for needs, pilots, REX |
| Light theme | Dark is now the main ground. Whether a light version is needed is open (B4) |
| Icon set | Not named |
| Photography rules | Direction exists; no crop, treatment or sourcing rules |
| Motion | Nothing written |
| Voice and copy rules | Tone exists; no do/don't examples, no EN/FR guidance |
| Accessibility | Contrast check not run |
| Component library | Seven components sketched; states and variants not specified |
