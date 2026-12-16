---
id: CX-BRAND
title: "Brand guide (Glass design language)"
project: contechos
lane: design
sublane: null
doc_type: design
areas: [brand]
access: team
owner: lead-dev
status: canonical
audience: internal
last_reviewed: "2026-12-13"
review_every_days: 90
links_to: [D-CX-052, D-CX-016, D-CX-020, D-CX-039, CX-BRAND-HISTORY, CX-FOUNDERS-BRAND]
aliases: ["04-brand.md"]
source: null
source_sha: null
ingest: true
---
# Brand guide (Glass design language)

The current brand guide: the Glass design language, locked by the lead dev on 13 Dec 2026 (D-CX-052): Geist type, very light glass, thick icons.
Navy, orange, bone and the mark's geometry are unchanged; orange means act, one orange action per page; the reference build is `prototype-3/`.
Earlier looks (Six Caps, Big Shoulders Display, Roboto Flex headings, the edged look) are superseded decisions and CX-BRAND-HISTORY.

> **Glass design language, locked by Veeraj on 13 Dec 2026** (picked from three directions on 12 Dec, approved after the full prototype). It replaces the earlier type, shape and surface rules. Navy, orange, bone and the mark's geometry are unchanged. Reference build: `prototype-3/` (tokens in `css/brand.css`, material in `css/glass.css`); one-page view: `design/brand-one-pager/`. Older history: [04a-brand-history.md](brand-history.md) (CX-BRAND-HISTORY).

**Still open, to ask Vaishnavi:** the wordmark spelling and a vector file (LG1 in `decisions/open.md`; the old log was `06-decisions.md`).

## The brand in one look

| | |
|---|---|
| **Idea** | Structure creates connection. Connection creates growth |
| **Mark** | Four golden spirals joined in one disc: connection |
| **Feel** | Apple-clean glass: clear, calm, seamless. Big bold icons, one loud move per screen |
| **Ground** | Light: warm bone. One accent: orange, for action only |
| **Type** | One family, Geist: big tight headings, calm text, sentence case |
| **Shape** | Soft nested corners: 13, 21, 34 |

## The mark

- **Geometry:** a solid disc cut by four golden-spiral arms (quarter arcs of radius 8, 5 and 3 from the Fibonacci run 1 1 2 3 5 8), each a quarter turn from the last. The cuts meet at an open centre, so the four arms read as one joined pinwheel.
- **Versions:** **Art** (the construction drawn as lines on its grid), **Standard** (the solid cut disc), a **small cut** for 16 px (two arcs, no centre), and the **app icon** (bone mark on the dark block).
- **Grounds:** navy on bone (main), bone on navy, navy on orange. One colour only. Never a gradient, shadow, outline or tilt. **One exception (Veeraj, 4 Dec 2026, from his reference):** the guided + flow has a soft glow of the brand orange behind the moving centre, fading into the bone, with frosted-glass answer chips over it. Only there: it marks the place where the product thinks.
- **Wordmark:** "CONTECH" in Roboto Flex (bold, width 85) with a small raised "OS". Lock-ups: side by side, and stacked.
- **Motion:** the disc fades in, the four cuts draw from edge to centre one after another, the centre opens last. About 1.9 s, ease-out. As a loader the cuts retract and redraw. The mark never spins. **Searching (NFC, Veeraj's concept, 4 Dec 2026):** the mark stays solid and still; after about 0.45 s navy dots bloom out of it into a golden-angle (Fibonacci) swirl, small and faint near the mark, larger at the edge, one circle as wide as the screen. The swirl turns slowly and a wave pulses outward through it every 2.3 s. When the phones connect it fades out outward in about 0.65 s. Reduced motion: the full swirl, still.
- **Not claimed:** "one arm is the C". It looked forced and was dropped.

## Colour (light set, phase one)

| Token | Hex | Use | Contrast on page / panel |
|---|---|---|---|
| `page` | `#F6F3EC` | The ground: warm bone | |
| `panel` | `#FFFFFF` | Cards, fields, bars | |
| `text` | `#0E1A3E` | Headlines and body | 15.3 / 17.0 |
| `text-2` | `#4A5363` | Secondary text | 7.0 / 7.8 |
| `text-3` | `#626B79` | Captions, placeholders | 4.9 / 5.4 |
| `line` | `#DCD7CB` | Hairlines | decorative |
| `line-strong` | `#7E848F` | Field and outline-button borders | 3.4 / 3.8 |
| `action` | `#FF5A1F` | **The one action. A fill, never text** | |
| `on-action` | `#0E1A3E` | Text and icons on orange | 5.4 on orange |
| `action-pressed` | `#E5501A` | Pressed orange | |
| `disabled` | `#E7E3D9` | Disabled fill | |
| `focus` | `#13224F` | Focus ring | |
| `success` | `#1F7A4D` | Verified, confirmed | 4.8 / 5.3 |
| `warning` | `#8A5A00` | | 5.4 / 5.9 |
| `error` | `#B42335` | | 5.9 / 6.5 |
| `info` | `#1F5FA8` | | 5.8 / 6.4 |
| `dark block` | `#13224F` | The few reversed bands and tiles; bone `#EDE8DE` text on it | 12.6 |

**Rules**

1. **Orange means act.** Every page has **one most important action, and it is orange** (Veeraj, 4 Dec 2026: "there should always be one important routing on every page… in orange"). On tab screens the nav's New tile is orange too; that is the only second orange allowed. The orange may be a full button, a small verb button (`move-do on`) or the swipe's round Ask. Pages with nothing to press are the only exceptions: Settings (switches save themselves), Notifications (an inbox: each row opens), Search (the field is the action), the NFC waiting screens and the + choose step (its three rows are the actions; the nav's + is orange). Text on orange is dark; white on orange fails (3.1).
2. Orange is never used as text on the light ground (2.8).
3. Text over a photo sits on a dark scrim, in bone.
4. **Dark set, parked for a later phase** (Midnight): page `#0E1A3E`, panel `#13224F`, text `#EDE8DE`, text-2 `#98A2B3`, action `#FF5A1F`, on-action `#0E1A3E`.

## Type

| Role | Face | Size in the app | Notes |
|---|---|---|---|
| Large title | Geist 600/650 | 30 to 40 px | One per screen, sentence case, tight (-0.035em) |
| Title, heading | Geist 600 | 20 to 22 px | -0.02em |
| Lead | Geist 400 | 16 to 17 px | |
| Body | Geist 400 | 15 px | |
| Caption | Geist 400/500 | 13 px | Nothing under 11.5 px |
| Wordmark only | Roboto Flex 700, width 85 | | Capitals. Used nowhere else |

- Both fonts are open licence (SIL OFL). No uppercase labels, no wide letter spacing, no emoji.
- **Icons:** the ConTech OS icon pack (`js/icons.js`), 24 grid, round ends. **Thick: line 2.4**; header icons 25 px in 46 px glass squares.

## Material: glass

- **Ground:** warm bone with two soft faded lights, cool `#7C8FE0` top right and warm `#FF8A5C` bottom left (about 30%). Never cover a screen with flat white or flat bone.
- **Glass, the Apple way:** very little white (22 to 52%), 24 px blur, saturation 1.8, a bright top edge, one soft shadow from above. No hard outlines. Text over a photo sits on thicker glass (52 to 72%).
- Never glass on glass on glass: inside a card use space and hairlines.

## Shape and space

- **Corners:** controls 13, cards 21, sheets 34; inner corner = outer corner minus the gap. Avatars are circles.
- **Spacing steps (Fibonacci):** 3, 5, 8, 13, 21, 34, 55, 89. Screen edge: 21.
- Touch targets 44 px or more. Buttons 52 px tall (44 small).

## Components

| Component | Rule |
|---|---|
| Primary button | Orange fill, dark text, arrow where it moves forward. One per screen |
| Secondary button | Clear glass, no border |
| The need field | The one orange field: the huge question, a white input, a dark "Find capabilities" button |
| Text field | Soft white fill, hairline inside, label above; error in the error colour with a line of help |
| Chips and segmented controls | A soft glass track; the chosen one is a raised clear or navy thumb |
| Card / list row | Glass, 21 px corners, photo tile, title, one line, chevron |
| Proof seal | The level of a proof (R1, 4 Dec 2026): **Gold** a filled green disc with a tick, **Silver** a green ring with a tick, **Self-declared** a dashed grey ring, **Qualitative** text only; then the level's name. On a proof card the headline number leads, in the display font |
| Bottom navigation | Floating white bar: Home, Discover, Create, Events, REX, names always shown. Create is an orange circle raised in a white bump. The tab you are on: solid navy icon and bold navy name. **No line above the icons** (Veeraj, 13 Dec 2026) |
| Header | No mark or wordmark in the app bar. Left: the tap button (NFC or QR). Right: bell and avatar. All 46 px glass squares, 16 corners |
| Need card | Glass, 21 px corners: an inset photo with no wash, title and place, the four status steps, then matches, intros, meetings |

## Photos

Real people and real jobsites, full colour, full-bleed or in 13 px cards. **No coloured wash over photos** to carry text: put text on a plain surface instead (Veeraj, 4 Dec 2026). No stock gloss, no illustration mascots.

## Motion

Fade or ease in; entrances 300 to 500 ms, presses about 150 ms. No bounce, no overshoot, no tilt. Reduced-motion users get the end state.

**The thinking field** (the + flow, 4 Dec 2026): the mark with the golden-angle dots from the NFC screens, in four states that glide into each other: **idle** (a small calm ring, breathing), **listen** (it opens while you answer; typing and speaking push it), **think** (the full swirl with the wave, between answers), **done** (the dots fold back into the solid mark). The mark never spins. After a route is chosen the mark gives way to the listing card and the field circles the card ("the card builds itself"). The field is **soft** (Veeraj, 4 Dec 2026: "too strong"): small faint dots, one slow wide pulse every 2.8 s even at rest, and it fades out in an oval before any edge, never cut off square.

## Voice

From the founders' base ([09](founders-brand-base.md), CX-FOUNDERS-BRAND): calm, plain, confident. "Built like infrastructure. Designed like software. Connected like a network." No social mechanics: no likes, no follower counts.

## Where it lives

- The approved brand sheet and screens (with the working values): design job `2026-12-02-contechos-brand`, file `a.html`, on Veeraj's Mac.
- The current prototype: `prototype-3/`. `prototype/` and `prototype-2/` are earlier looks.
- The pitch deck in this language: `design/pitch-deck/`.
- The one-page brand board: `design/brand-board/`.
- `design/brand-board/` and `design/brand-spec/` show the earlier look.

## Differences from the founders' written direction (show them early)

| Founders wrote | This guide | Why |
|---|---|---|
| Plus Jakarta Sans | Geist | Part of the Glass language (13 Dec 2026) |
| Orange `#F97316` with white text | Orange `#FF5A1F` with dark text | Matches the orange in their own pictures; white on orange fails contrast |
| Cool white ground `#F8FAFC` | Warm bone `#F6F3EC` | Matches the Figma ground and their logo sheet |
| Pills and round cards | Soft corners, 13 to 34, no pills | Glass language (13 Dec 2026) |
