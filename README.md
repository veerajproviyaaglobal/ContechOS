# ConTech OS

**A mobile and web app for construction and industry.** A user describes a need in plain words. AI finds the companies, experts and evidence that can solve it, explains why, and helps them connect and act. Every outcome becomes field proof (REX) that makes the next match better.

**Owner:** Veeraj (product, design, architecture). Company: Proviyaa.

## Where we are (3 Dec 2026)

| Part | Status |
|---|---|
| **Brain** (the whole concept, organised) | Done. Kept up to date in `brain/` |
| **Brand** (phase one, light mode) | Locked and approved by the founders on 2 Dec 2026 |
| **Prototype** (click-through, for the founders) | Done. Web, in `prototype/` |
| **Real product** (Expo app, Next.js web, API) | Not started. Waits on decision **P1** in `brain/06-decisions.md` |

## Start here

1. Read **[`brain/00-START-HERE.md`](brain/00-START-HERE.md)**. It gives the project in five lines and the reading order.
2. Doing design work? Read `brain/10-veeraj-vision.md`, then `brain/09-founders-brand-base.md`, then **the brand guide `brain/04-brand.md`**.
3. Before you change anything, read **[`CONTRIBUTING.md`](CONTRIBUTING.md)**.

## The folders

```
ContechOS/
├── brain/                the source of truth: concept, product, architecture, brand, decisions
│   └── source/           the founders' original documents, never edited
├── design/
│   ├── brand-board/      the one-page brand board (HTML, PDF, PNG)
│   ├── brand-spec/       the locked identity, one picture per part: logo, mark, type, system, screens
│   ├── brand-preview/    preview sheets of the brand on real screens
│   ├── figma-reference/  screenshots of the client's Figma file: layout reference only
│   └── inspo/            design inspiration pictures
├── prototype/            the founders' web prototype (plain HTML, CSS, JS)
├── README.md             this page
└── CONTRIBUTING.md       how we work: branches, commits, pull requests
```

## Open the prototype

- **Quickest:** double-click `prototype/index.html`. It works offline, with no install.
- **Phone screen only** (for screenshots): add `?bare` to the address, for example `index.html?bare#/home`.
- **Through a local server** (same result, useful in the browser's dev tools): from the repo folder run

  ```bash
  python3 -m http.server 8410
  ```

  then open http://localhost:8410/prototype/

How the prototype is built (screen API, file owners, rules): `prototype/BUILD-CONTRACT.md`.

## The real product: planned shape

Not created yet. The stack is locked in `brain/03-architecture.md` (Expo for mobile, Next.js for web, Postgres with pgvector, EU hosting). When the build starts, it goes in this same repo:

```
apps/
├── mobile/    Expo (React Native): iOS and Android
├── web/       Next.js: web app, public profiles, event organiser console
└── api/       the one API for web and mobile
packages/
├── tokens/    design tokens: one brand on web and mobile
└── types/     shared TypeScript types
```

Settled first: **P1** (what to build first), **A1** (API style) and **A5** (hosting providers), all in `brain/06-decisions.md`.
