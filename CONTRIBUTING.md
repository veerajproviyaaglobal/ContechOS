# How we work in this repo

**The one rule:** `main` always works and always matches the brain.

## 1. Branches

- Make a branch for every piece of work. Name it `type/short-name`:

  | Type | For | Example |
  |---|---|---|
  | `feat/` | a new feature or screen | `feat/need-flow` |
  | `fix/` | a bug fix | `fix/nfc-back-button` |
  | `design/` | brand or visual work | `design/logo-animation` |
  | `brain/` | a change to the brain | `brain/n1-bottom-nav` |
  | `docs/` | other docs | `docs/setup-guide` |
  | `chore/` | setup, tooling, cleanup | `chore/add-eslint` |

- Keep a branch short: one job, merged within a few days.
- Veeraj may commit small doc fixes straight to `main`. Everything else goes through a pull request.

## 2. Commits

Write each message as `type(area): what changed`, using the same types as the branches.

```
feat(prototype): add the event check-in screen
fix(prototype): stop the bottom nav covering the last card
brain(decisions): record N1 for the real app
```

- Present tense, short, says **what** changed. The pull request says **why**.
- One commit does one thing. Don't mix a fix and a new feature.

## 3. Pull requests

- One job per pull request. Small is better: easy to review, easy to undo.
- Fill in the template: what, why, how you checked it.
- **A visual change needs a screenshot at phone size (390 × 844).** Check for cut-off text, overlaps and uneven gaps before asking for review.
- Veeraj reviews and merges. Merge with **squash**, then delete the branch.

## 4. The brain

The `brain/` folder is the source of truth for the project.

- A fact changes (concept, product, design, architecture): edit the brain file **and** add a dated row to `brain/06-decisions.md` saying who decided.
- `brain/source/` is never edited. If the founders send a new version, add it beside the old one.
- Code and brain must agree. If your change makes a brain file wrong, fix the brain in the same pull request.

## 5. What never goes in the repo

- **Secrets:** API keys, passwords, `.env` files. Put the names, with no values, in `.env.example`.
- `node_modules/`, build output, logs.
- Files over **10 MB**: ask Veeraj first (GitHub refuses files over 100 MB). Compress images before adding them.
- The prototype's working screenshots (`prototype/_shots/`). The chosen ones go in `design/brand-preview/`.

## 6. Issues

- One task per issue. Use the **Task** or **Bug** template.
- A task says what "done" means and which brain file or screen to read first, so anyone can pick it up.
