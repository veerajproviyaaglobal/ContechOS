# ContechOS

**Status (3 Dec 2026):** the brain is built. **Git repo since 3 Dec 2026; GitHub: `veerajproviyaaglobal/ContechOS` (must stay private). How to work in it: `CONTRIBUTING.md`.** **The brand identity is locked for phase one (light mode): `brain/04-brand.md` is the brand guide.** **The founders approved the direction at their meeting (2 Dec 2026)** with two changes, both done and locked: a bluer navy with no black (`#0E1A3E`, `#13224F`) and new typefaces (Big Shoulders Display 800 + Instrument Sans). **The heading font changed on 3 Dec 2026 to Roboto Flex** (bold, condensed to width 85, a Helvetica-style sans; Veeraj's pick after a review called Big Shoulders "too straight"); body text stays Instrument Sans. Read it before any design work, then `brain/10-veeraj-vision.md` and `brain/09-founders-brand-base.md` for the why. **A web prototype for the founders' meeting is in `prototype/`** (plain HTML/CSS/JS, opens by double-click; contract in `prototype/BUILD-CONTRACT.md`), and a one-page brand board is in `design/brand-board/`. Figma gives the layout only; its UX and UI are redone (Veeraj's words). Still open: P1 for the real product (recommended Expo), N1 for the real app, and three to ask Vaishnavi: LG1 (the logo), V1 (vision wording), S1 (launch deliverables). History of the brand work: `brain/04a-brand-history.md`.

**Read `brain/00-START-HERE.md` before any work here.** The project is Veeraj's: product, design, architecture and setup decisions are his (2 Dec 2026).

## Order of work (Veeraj, 2 Dec 2026)

1. **Brain first.** Veeraj hands over the whole concept. Claude builds the project brain from it and says back what it understood, before any design.
2. **Then a fresh start on everything:** branding, UI, features, screens.
3. **The first build is a prototype,** not the real product.

## Where things live

| Path | What |
|---|---|
| `README.md` | The front door: what this is, the folder map, how to open the prototype |
| `CONTRIBUTING.md` | How we work in the repo: branches, commits, pull requests, brain updates |
| `brain/source/` | The concept exactly as Veeraj gave it. Never edited |
| `brain/` | The project brain: 11 numbered files (`00` to `10`), start at `00-START-HERE.md` |
| `design/inspo/` | Design inspiration Veeraj collects |
| `design/brand-board/` | The one-page brand board |
| `design/brand-spec/` | The locked identity as pictures, one per part |
| `design/figma-reference/` | Screenshots of the client's Figma screens: layout only |
| `design/brand-preview/` | Preview sheets of the brand screens |
| `prototype/` | The web prototype for the founders' meeting |
| `prototype-2/` | Prototype 2 (from 3 Dec 2026): the bigger, purposeful one, built screen by screen on the UX plan in `brain/11-ux-plan.md`. Same shell as `prototype/` |
| `apps/`, `packages/` | Not created yet: the real product goes here once P1 is decided (plan in `README.md`) |
