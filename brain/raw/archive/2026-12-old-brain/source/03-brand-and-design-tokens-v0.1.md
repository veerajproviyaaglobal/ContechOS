# ConTech OS — Brand & Design Tokens v0.1

**Status:** Confirmed direction for prototype and final product (1 Dec 2026)
**Source:** Mobile concept board "Contech OS — Built for your next move." (Discover momentum · Connect with purpose · Take the next step)
**Supersedes:** magenta `#E6007E` / Inter from the HTML prototype in `CONTECH OS.pdf`.

> Hex values were sampled from a rendered image, so they are close but not exact. Lock final values in Figma variables and update this doc.

---

## 1. Brand character

- **Warm, premium, industrial, human.** Cream paper background, deep navy ink, one confident orange.
- **Editorial voice:** large serif headlines ("Your next big move starts here.", "Meet your next collaborator.").
- **Real people and real jobsites** in photography: rail, earthworks, hard hats, golden-hour light. No robots or abstract AI imagery.
- **Action-led:** every screen ends in a clear orange call to action ("Request introduction", "Post a need").

Tagline in use: **"Built for your next move."**

---

## 2. Colour tokens

### Core
| Token | Hex (approx.) | Use |
|---|---|---|
| `color.brand.orange` | `#FF5F0F` | Primary CTAs, FAB, active tab, selected chips, icons, notification dot |
| `color.brand.navy` | `#0B1320` | Headlines, primary text, wordmark |
| `color.surface.navy` | `#061324` | Dark feature cards (active need, match card), dark overlay |
| `color.bg.cream` | `#F8F5F0` | App and page background |
| `color.surface.card` | `#FFFFFF` | List cards, search bar, bottom nav |

### Neutrals
| Token | Hex (approx.) | Use |
|---|---|---|
| `color.surface.chip` | `#F2EFEA` | Unselected chips / segmented tabs |
| `color.border.subtle` | `#E5E4E2` | Dividers, evidence badge background |
| `color.text.secondary` | `#5F6166` | Greeting, subtitles, metadata |
| `color.text.tertiary` | `#909497` | Inactive nav labels, placeholders |
| `color.text.onDark` | `#FFFFFF` | Text on navy and photo overlays |

### Accent
| Token | Hex (approx.) | Use |
|---|---|---|
| `color.tag.onDark` | `#4A2E20` | Warm brown pill on navy ("Mutual opportunity") |
| `color.status.success` | to define | Verified evidence tick (concept shows a dark check icon) |

### Rules
- **Orange is for action only.** One primary orange action per screen; don't use orange for decorative text.
- Body text is always navy or grey on cream/white; check orange-on-cream and white-on-orange for WCAG AA. White text on `#FF5F0F` is borderline for small text — use ≥16 px semibold on buttons, or darken to about `#E5530A` for small labels.
- Status colours (success, warning, error, info) still need defining for needs, pilots and REX states.

---

## 3. Typography

| Role | Style in concept | Recommendation |
|---|---|---|
| Display / headlines / wordmark | High-contrast serif, bold | Pick a licensed serif (e.g. Fraunces, Source Serif, or a commercial equivalent) — confirm the exact face with the designer |
| Body, UI, buttons, nav | Clean sans | Inter or similar humanist sans |

Suggested scale (mobile): Display 34/38 · H1 28/32 · H2 22/28 · Card title 17/22 · Body 15/20 · Caption 13/16 · Overline 11/14 tracked +8% uppercase ("YOUR ACTIVE NEED").

---

## 4. Shape, depth, layout

- **Radius:** cards 20–24 px, chips and buttons fully rounded (pill), search bar pill.
- **Elevation:** soft, warm, low shadows on white cards; no hard borders.
- **Bottom nav:** floating white bar with a raised orange "+" FAB in the centre.
- **Hero cards:** full-bleed photo with dark navy gradient at the bottom for legible white text, plus a round arrow button.
- **Spacing:** 8-pt grid; 24 px screen side margins.

---

## 5. Key components shown in the concept

| Component | Notes |
|---|---|
| Active-need hero card | Overline + serif title + location · function + arrow |
| AI search bar | "What do you need today?" with mic and orange go button — this is the "Search-as-you-talk" entry |
| "Ready to move" list | Thumbnail cluster + title + subtitle + chevron |
| Match card (navy) | Photo, name, role, "Mutual opportunity" tag, two-line reciprocity explanation, orange "Request introduction" |
| Company row | Logo/photo, name, "Local delivery · Mexico", evidence badge "Client-confirmed evidence" |
| Action sheet ("What's your next move?") | Post a need · Share a capability · Add field evidence |
| Segmented chips | For you · Companies · Experts |

The match card's "You need a pilot site. Maya needs field monitoring." is a good model for the architecture rule "explain every match, never show a percentage".

---

## 6. Gaps between this concept and the current Figma file

| Item | Concept board | Figma "ui screen" (Home) | Action |
|---|---|---|---|
| Headline font | Serif | Geometric sans | Update Figma text styles |
| Wordmark | "Contech OS" serif | Grey "CONTECH OS" placeholder block | Replace |
| Bottom nav | Home · Community · Add · Tickets · Search | Home · Discover · Create · Events · REX | Decide final IA (see below) |
| Secondary accent | None | Navy/indigo gradient on hero | Use solid navy gradient per concept |
| Search bar on Home | Present | Absent | Add |

**Navigation decision needed:** the concept drops a dedicated REX/Knowledge tab and renames Events to "Tickets". Knowledge and evidence are core to the product thesis, so confirm where REX lives (e.g. inside Search/Community) before locking the IA.

---

## 7. Next steps

1. Create Figma variables for the tokens above (light mode; dark mode later if needed).
2. Confirm the exact serif and sans typefaces and their licences for web and mobile.
3. Define status colours and run an accessibility contrast check.
4. Apply tokens across all ~100 screens and update the bottom nav once IA is agreed.
