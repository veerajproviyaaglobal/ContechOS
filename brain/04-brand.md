# 4. Brand guide

> **Heading font changed on 3 Dec 2026 (Veeraj):** headings are now **Roboto Flex bold, condensed to width 85** (a Helvetica-style condensed sans), replacing Big Shoulders Display, which a review called "too straight". Body text stays Instrument Sans. Display sizes are smaller because the letters are wider: 72 / 56 / 34 / 24 px. Font file: `prototype/assets/fonts/roboto-flex-display-latin.woff2`. See `06-decisions.md` Part A.
>
> **Changed after the founders' meeting (2 Dec 2026), both locked by Veeraj:** (1) the dark blue is bluer and black is gone: text and dark ground `#0E1A3E` (was `#060A12`), dark blocks and focus `#13224F` (was `#121B2B`). (2) The typefaces: **Big Shoulders Display 800 + Instrument Sans** (was Six Caps + Hanken Grotesk; "the text style doesn't really go well"). The new display font is about twice as wide, so the big sizes are about half of before. Font files: `prototype/assets/fonts/`. See `06-decisions.md` Part A.

**Status:** locked by Veeraj on 2 Dec 2026 for **phase one** ("this seems good to me… you can do the prototype"). Light mode. Built on the founders' brand base ([09](09-founders-brand-base.md)) and Veeraj's vision ([10](10-veeraj-vision.md)). How it got here: [04a-brand-history.md](04a-brand-history.md).

**Still open, to ask Vaishnavi:** the wordmark spelling and a vector file (LG1 in [06-decisions.md](06-decisions.md)). "Final finalities" come after the founders' meeting (his words).

## The brand in one look

| | |
|---|---|
| **Idea** | Structure creates connection. Connection creates growth |
| **Mark** | Four golden spirals joined in one disc: connection |
| **Feel** | Brutalism with minimalism. Construction and social, tied together. Clean, spacious, calm, with one loud move per screen |
| **Ground** | Light: warm bone. One accent: orange, for action only |
| **Type** | Huge tall capitals against small calm text |
| **Shape** | Edged, with a little roundedness |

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

| Role | Face | Size | Notes |
|---|---|---|---|
| Display XL | Roboto Flex 700, width 85 | 72 px | Logo and poster moments |
| Display | Roboto Flex 700, width 85 | 56 px | The one huge line of a screen |
| Headline L | Roboto Flex 700, width 85 | 34 px | A two-line huge line |
| Headline | Roboto Flex 700, width 85 | 24 px | The smallest display size |
| Title | Instrument Sans 500/600 | 21 px | |
| Data, lead | Instrument Sans | 16 px | |
| Button | Instrument Sans 600 | 15 px | |
| Body | Instrument Sans 400 | 13 px | |
| Caption | Instrument Sans | 12 px | |
| Label | Instrument Sans, capitals, spaced 0.13em | 11 px | Section labels and numbers |

- **Roboto Flex (headings):** weight 700, width 85 (condensed), capitals only, 24 px and up only, line height 0.9, letter spacing -0.015em. Optical size follows the font size on its own. Chosen to match Veeraj's reference: a condensed bold sans with oval O and C, flat cut ends and tight spacing.
- **Instrument Sans:** everything at 21 px and below. Weights 400, 500, 600.
- Both are open licence (SIL OFL). Icons: Lucide (ISC), stroke **2.25** (1.6 was too thin, Veeraj, 4 Dec 2026); nav icons 2.5, solid when active.
- **One huge line per top-level screen.** Sub-screens use a normal title.
- Sentence case everywhere except Roboto Flex headings and labels. No emoji.

## Shape and space

- **Corners:** controls (buttons, fields, chips, nav tiles) **8 px**; cards, photos, the need field, the nav bar **13 px**. Avatars are circles. **Square:** hairlines, data rows, the huge type, section bands, logo tiles.
- **Spacing steps (Fibonacci):** 3, 5, 8, 13, 21, 34, 55, 89. Screen edge: 21.
- **Space instead of boxes.** Hairlines and alignment hold things together.
- **Data as label over value,** in columns.
- Touch targets 44 px or more.

## Components

| Component | Rule |
|---|---|
| Primary button | Orange fill, dark text, arrow where it moves forward. One per screen |
| Secondary button | White, strong line border |
| The need field | The one orange field: the huge question, a white input, a dark "Find capabilities" button |
| Text field | White, strong line border, label above; error in the error colour with a line of help |
| Chips | White with border; selected is dark with bone text |
| Card / list row | White panel, 13 px corners, photo tile, title, one line, chevron |
| Proof seal | The level of a proof (R1, 4 Dec 2026): **Gold** a filled green disc with a tick, **Silver** a green ring with a tick, **Self-declared** a dashed grey ring, **Qualitative** text only; then the level's name. On a proof card the headline number leads, in the display font |
| Bottom navigation | Floating frosted white bar (13 px corners, hairline border, low soft shadow), 56 px tall, 21 px in from the sides and 21 px above the home bar: Home, Discover, Create, Events, REX in five equal columns. Orange only on the Create tile (8 px corners). The active tab has no block: its icon turns solid navy and lifts, and its name appears under it in label style (Veeraj, 4 Dec 2026) |
| Header | No mark or wordmark in the app bar. Left: the tap button (NFC or QR), an outlined square with 8 px corners and a phone-with-waves icon. Right: bell and avatar (Veeraj, 4 Dec 2026) |
| Need card | White card, 13 px corners, hairline: a big photo (144 px tall) inset 5 px inside the card on top and both sides, its 8 px corners running parallel to the card's 13 px ones (13 − 5 = 8), no wash on it; the text sits 13 px in from the sides and bottom, then the need's title and place; the four status steps (confirmed, matching, in progress, resolved) as a segmented bar; the status in label style; then matches, intros, meetings. On Home they sit first, in a swipe row (Veeraj, pick D, 4 Dec 2026) |

## Photos

Real people and real jobsites, full colour, full-bleed or in 13 px cards. **No coloured wash over photos** to carry text: put text on a plain surface instead (Veeraj, 4 Dec 2026). No stock gloss, no illustration mascots.

## Motion

Fade or ease in; entrances 300 to 500 ms, presses about 150 ms. No bounce, no overshoot, no tilt. Reduced-motion users get the end state.

**The thinking field** (the + flow, 4 Dec 2026): the mark with the golden-angle dots from the NFC screens, in four states that glide into each other: **idle** (a small calm ring, breathing), **listen** (it opens while you answer; typing and speaking push it), **think** (the full swirl with the wave, between answers), **done** (the dots fold back into the solid mark). The mark never spins. After a route is chosen the mark gives way to the listing card and the field circles the card ("the card builds itself"). The field is **soft** (Veeraj, 4 Dec 2026: "too strong"): small faint dots, one slow wide pulse every 2.8 s even at rest, and it fades out in an oval before any edge, never cut off square.

## Voice

From the founders' base ([09](09-founders-brand-base.md)): calm, plain, confident. "Built like infrastructure. Designed like software. Connected like a network." No social mechanics: no likes, no follower counts.

## Where it lives

- The approved brand sheet and screens (with the working values): design job `2026-12-02-contechos-brand`, file `a.html`, on Veeraj's Mac.
- The prototype for the founders: `prototype/` in this project. Its `css/brand.css` carries these tokens.
- The one-page brand board: `design/brand-board/`.
- Pictures of the locked identity, one sheet per part (logo, mark, type, system, sign-in, home, need, match): `design/brand-spec/`.

## Differences from the founders' written direction (show them early)

| Founders wrote | This guide | Why |
|---|---|---|
| Plus Jakarta Sans | Roboto Flex (headings) + Instrument Sans | Veeraj's vision: tall condensed capitals. First built with Six Caps + Hanken Grotesk, then Big Shoulders Display after the founders' meeting; Roboto Flex since 3 Dec 2026 |
| Orange `#F97316` with white text | Orange `#FF5A1F` with dark text | Matches the orange in their own pictures; white on orange fails contrast |
| Cool white ground `#F8FAFC` | Warm bone `#F6F3EC` | Matches the Figma ground and their logo sheet |
| Pills and round cards | Edged with a little roundedness (8 and 13) | Veeraj's vision, softened on the founder's ask |
