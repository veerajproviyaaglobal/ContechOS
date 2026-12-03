# ConTech OS — Project Knowledge Pack

Context files for building ConTech OS on another platform. Load them in this order.

| File | What it is | Status |
|---|---|---|
| `00-README.md` | This index | — |
| `01-product-brief.md` | One-page summary of the product from `CONTECH OS.pdf` (vision, loop, users, V1 scope, UX rules) | Summary; the PDF remains the full source |
| `02-technical-architecture-v0.2.md` | System architecture, data model, permissions, AI matching + quality gate, search and add, state machines, Event Mode/NFC test plan, privacy, build order | Draft v0.2 with team decisions of 1 Dec 2026 |
| `03-brand-and-design-tokens-v0.1.md` | Confirmed brand: colours, type, shape, components, gaps vs Figma | Confirmed direction; hex values approximate |

## Other sources (not Markdown)
- `CONTECH OS.pdf` — full original product, market and business documentation.
- Figma prototype: https://www.figma.com/design/wB28B7bSfaUS8A0OG1rGBh/Contech--Copy-?node-id=76-602 (page "ui screen", ~100 mobile screens).

## Decisions locked (1 Dec 2026)
- Brand: orange `#FF5F0F` / navy `#0B1320` / cream `#F8F5F0`, serif headlines.
- Hosting: EU region.
- Mobile: React Native (Expo); web: Next.js; database: Postgres + pgvector with row-level security.
- Matching: AI matching live from launch for all users, gated per match by a quality bar.
- Users can also search for and add anyone directly.
- NFC: validate with a device test before building; QR is the guaranteed method.

## Still open
Typefaces, quality-gate thresholds and reviewers, India legal review, Gold evidence verifiers, final bottom navigation, NFC scope after the test.
