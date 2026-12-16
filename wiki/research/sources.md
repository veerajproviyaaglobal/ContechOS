---
id: CX-SOURCES
title: "Sources: what the brain was built from"
project: contechos
lane: research
sublane: null
doc_type: source
areas: [founders-source]
access: team
owner: lead-dev
status: canonical
audience: internal
last_reviewed: "2026-12-04"
review_every_days: 90
links_to: [CX-FOUNDERS-BRAND, CX-SCREENS, CX-HISTORY]
aliases: ["00-START-HERE.md#sources-never-edited"]
source: null
source_sha: null
ingest: true
---
# Sources: what the brain was built from

Every source the ContechOS brain was built from: the founders' knowledge pack, their 302-page document, the one-pager, the design direction, Figma.
Where each one lives now (`raw/source/`, `raw/founders-full/`), and the 19 parts of the founders' full document with their page ranges.
Raw sources are never edited; a new version from the founders is added beside the old one.

## Sources (never edited)

| Source | Where | Note | Now at |
|---|---|---|---|
| Founders' knowledge pack, 4 files (`00` to `03`) | [source/](../../raw/source/) | Copied 2 Dec 2026 | `raw/source/00-README.md` to `03-brand-and-design-tokens-v0.1.md` |
| The founders' full working document, 302 pages | `source/04-CONTECH-OS-full-source-text.pdf` | **Text only**: its pictures are not in this copy. The pack is a summary of it. Market analysis, the full business model, the brand story and the UI/UX specification are only here | `raw/source/04-CONTECH-OS-full-source-text.pdf`; as text, split by chapter: `raw/founders-full/` (19 parts) |
| Vision, mission, values one-pager | `source/05-founders-vision-mission-values.pdf` | 1 page | `raw/source/05-founders-vision-mission-values.pdf` |
| **The founders' design direction** | `source/06-founders-design-direction.md`, pictures in `source/06-founders-design-direction-pictures/` | Handed over 2 Dec 2026. Logo idea, colours, typeface, landing-page plans, 11 pictures. Organised in `09-founders-brand-base.md` | `raw/source/06-founders-design-direction.md` (text-only version, pictures linked), pictures in `raw/source/06-founders-design-direction-pictures/`; organised in CX-FOUNDERS-BRAND and CX-FOUNDERS-VISUAL |
| Figma `Contech (Copy)`, page "ui screen" | figma.com/design/wB28B7bSfaUS8A0OG1rGBh, node 76:602 | Read 2 Dec 2026: structure and names only, not every screen's pixels | Outside the brain (Figma); screen list in CX-SCREENS |
| November prototype session | Claude session "Contech UX/UI prototype review" | Summarised in 07-history.md | Outside the brain; summarised in CX-HISTORY |

## Rules for raw sources

- `source/` is never edited. If the founders send a new version, add it beside the old one.
- In this brain the folder is `raw/source/`, and all of `raw/` is append-only: files are added, never edited, moved or deleted (`check.py` checks it).
- **Not in the brain repo:** the original `06-founders-design-direction.md` (4.77 MB, almost all embedded pictures). Its text-only version replaces it here; the original stays in the ContechOS code repo at `brain/source/06-founders-design-direction.md` (path recorded in `schema/migration-map.yaml`).
- **Not read by the old brain** (from the founders' direction): the Claude artifact the founders like, the Gemini demo-video link and six of seven Pinterest links. Details in CX-FOUNDERS-BRAND, "Sources".
- The founders' full document as text (`raw/founders-full/`) is machine-extracted: wording and broken diagram characters are the PDF's. Page 302 of the PDF is blank.

## The founders' full document, by part

| Part | Pages | What |
|---|---|---|
| [01](../../raw/founders-full/01-early-working-notes.md) | 1–12 | Early working notes: business model, acquisition, onboarding, waitlist, value principles (includes the dropped astrology-based rationale) |
| [02](../../raw/founders-full/02-technical-blueprint.md) | 12–22 | Technical and operational blueprint (two drafts): P/T/V taxonomy, data model, proof engine, matching, UI/UX, roadmap |
| [03](../../raw/founders-full/03-competitive-study.md) | 22–31 | Direct and indirect competitive study |
| [04](../../raw/founders-full/04-market-study-2026.md) | 32–62 | Market study 2026 |
| [05](../../raw/founders-full/05-vision-mission-values.md) | 62–64 | Vision, mission and core values one-pager (page 62); strategy notes; contribution profile |
| [06](../../raw/founders-full/06-business-plan-1-product.md) | 64–76 | Business plan and strategic plan 2026–2030, sections 1–17 |
| [07](../../raw/founders-full/07-business-plan-2-market.md) | 76–85 | Business plan, sections 18–33: competition, beachhead, use cases, metrics, marketing |
| [08](../../raw/founders-full/08-business-plan-3-revenue.md) | 85–91 | Business plan, sections 34–45: business model, the ten revenue engines |
| [09](../../raw/founders-full/09-business-plan-4-gtm.md) | 91–102 | Business plan, sections 46–69: go-to-market, segments, market size, pricing, sales, data |
| [10](../../raw/founders-full/10-business-plan-5-roadmap-risks.md) | 102–116 | Business plan, sections 70–104: roadmap V0–V4, finance, risks, positioning, thesis |
| [11](../../raw/founders-full/11-detailed-business-model.md) | 116–160 | Detailed business model: service first, software second |
| [12](../../raw/founders-full/12-product-blueprint.md) | 160–190 | Product blueprint V1 → V4 |
| [13](../../raw/founders-full/13-architecture-taxonomy-workflow.md) | 190–199 | Architecture, taxonomy and workflow |
| [14](../../raw/founders-full/14-ready-profiles.md) | 199–209 | Strategy for having ready profiles from the start |
| [15](../../raw/founders-full/15-v1-core-knowledge.md) | 209–216 | V1 as ConTech OS Core, with the REX and webinar library |
| [16](../../raw/founders-full/16-complete-ui-ux.md) | 216–242 | Complete UI/UX: screens, journeys, visual language |
| [17](../../raw/founders-full/17-html-prototype.md) | 243–276 | The early magenta HTML demo (code; dropped by the founders; not sent to Cognee) |
| [18](../../raw/founders-full/18-ui-ux-design-specification.md) | 276–288 | UI/UX design specification, screen by screen (pages 276 to 288) |
| [19](../../raw/founders-full/19-red-thread-brand-story.md) | 288–301 | The Red Thread: the brand story (pages 288 to 301) |
