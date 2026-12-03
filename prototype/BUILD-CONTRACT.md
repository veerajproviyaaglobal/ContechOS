# ConTech OS prototype: build contract (2 Dec 2026)

Purpose: a click-through web prototype shown to the founders in a meeting. It shows the brand identity on the main parts of the app. Not the real product. Demo data only. No backend.

## Sources (read before building)
- Brand spec, the single source for every colour, type size, radius, component and class name: `~/claude_projects/BRAIN/design/jobs/2026-12-02-contechos-brand/a.html` (light version, approved). Screenshots beside it: a-signin.png, a-home.png, a-need.png, a-match.png, a-system.png, a-type.png, a-mark.png, a-logo.png.
- Figma layout references (layout and content come from Figma; colour, type, style from the brand): folder `~/claude_projects/BRAIN/design/jobs/2026-12-02-contechos-brand/figma/` : login, signin, home, needs-home, discover-matches, match (single screens) and section-entry, section-core-need-flow, section-events-meetings, section-nfc-completion, section-profiles, section-home-completion (whole sections, crop/zoom to read). The Figma connector hit its call limit: do not call Figma. Where no picture exists, use the frame list in `/Users/veeraj/claude_projects/ContechOS/brain/05-screens.md` and the product in `brain/01-concept.md`, `brain/02-product.md`.
- Brand rules: `brain/09-founders-brand-base.md`, `brain/10-veeraj-vision.md`.

## How to use Figma (the owner's words, 2 Dec 2026)
"The Figma screens are a good starting point for us to understand the layout of things. The UX and UI in the Figma screens is absolutely terrible, but the layout is there. Even the UX is bad."
So: take from Figma WHAT is on each screen and roughly where (the content and the skeleton). Do NOT copy its visual design or its interaction choices. Improve the UX: one clear job per screen, one main action, fewer steps, clear hierarchy, plain labels, obvious way back, nothing crowded. Merge or drop Figma steps that add nothing; say which in your report.

## Hard rules
- Works by double-click (file://) and offline: no fetch(), no ES modules, no CDN, no remote fonts or images at runtime. Plain `<script src>` and `<link>` only. No build step, no npm.
- Phone canvas 390 x 844. Every screen: no cut-off or overlapping text, even gaps, 44px touch targets, nothing hidden under the bottom nav, long content scrolls inside the phone.
- Use the class names, CSS variables and components of a.html as they are (they live in `css/brand.css`). New values only as new CSS variables in your own css file, built from the existing steps (space 13 21 34 55 89; radius `--radius-control` 8, `--radius-card` 13).
- Brand: light ground; Roboto Flex bold (width 85) only for huge capitals (24px and up; was Big Shoulders Display until 3 Dec 2026, Six Caps before the founders' meeting), Instrument Sans for everything else; ONE huge line on each top-level screen, sub-screens use a normal title; orange `--color-action` is a fill for the ONE main action per screen, with dark text on it, never orange text; hairlines and label-over-value data instead of boxes where possible; photos of real people and sites; sentence case; no emoji; no likes, follower counts or other social mechanics.
- Motion: fade/ease in, 300 to 500ms entrances, about 150ms presses, no bounce, no overshoot, respect prefers-reduced-motion.
- Every tappable thing opens something or gives visible feedback. No dead taps.
- Do not touch files you do not own (table below). Do not write anywhere outside `/Users/veeraj/claude_projects/ContechOS/prototype/`.

## Runtime API (provided by js/app.js, owner: shell)
```js
Proto.screen(id, { tab, render, mount })
//  tab: 'home' | 'discover' | 'create' | 'events' | 'rex' | null   (null = no bottom nav: auth and flows)
//  render(): returns the HTML string of the screen content (the shell wraps it in <main class="screen" data-screen="id"> and adds the bottom nav when tab is set)
//  mount(root): optional, runs after render (timers, input handlers). Return a cleanup function if you start timers.
Proto.go(id)        // navigate; also any element with data-go="id"
Proto.back()        // also any element with data-back
Proto.header(opts)  // returns the standard top bar HTML. opts: {} = mark + wordmark left, NFC + bell + avatar right (top-level screens). { back: true, title: 'Text' } = back arrow + title (sub-screens)
Proto.icons(svg)    // append your own <symbol id="i-…"> strings (Lucide, ISC licence, 24 viewBox, stroke currentColor) to the sprite; use as <svg class="icon"><use href="#i-name"/></svg>
Proto.toast(text)   // small quiet confirmation at the bottom
Proto.photo(name)   // returns the relative URL of assets/photos/<name>.jpg
```
URL: `index.html#/id`. `index.html?bare#/id` shows only the 390 x 844 phone canvas (for screenshots).

## Fixed screen ids and owners
| Owner | Files (only these) | Screen ids |
|---|---|---|
| shell | index.html, css/brand.css, css/shell.css, css/core.css, js/app.js, screens/core.js, assets/ | `login`, `signin`, `create-account`, `home`, `notifications`, `create` (the need screen), `confirm-need`, `matches` (who can help), `match` (meet your next collaborator), `request-intro`, `intro-sent` |
| discover | screens/discover.js, css/discover.css | `discover`, `discover-results`, `company`, `person`, `capability` |
| events-rex | screens/events.js, css/events.css | `events`, `event`, `event-checkin`, `meeting`, `rex`, `rex-detail`, `rex-add` |
| nfc-profile | screens/nfc.js, css/nfc.css | `nfc`, `nfc-ready`, `nfc-connecting`, `nfc-success`, `nfc-note`, `nfc-added`, `connection`, `nfc-shared`, `conversation`, `connections`, `nfc-qr`, `profile`, `profile-edit`, `settings` |
index.html loads all of the css and screen files above in that order. Link freely to any id in this table.

## The cast (use everywhere, identically)
- The user: John Carter, Project director, MetroBuild, Mexico City. Avatar: dark circle with "J". Email shown as john@metrobuild.com.
- Maya Laurent, Solutions director, InfraVision AI (photo: woman with orange hard hat by trucks, `maya`).
- Raph Laurent is NOT used. Second person: Diego Ramos, Deployment lead, GeoTrack Systems.
- Companies: GeoTrack Systems (rail experience, local team in Mexico, client-confirmed evidence), InfraVision AI (specialist analytics, needs a local partner).
- The need: "Monitor railway earthworks in Mexico" / title "Smarter railway monitoring", Mexico · Field operations.
- Photos available in assets/photos (shell downloads them): `rail-workers`, `rail-man`, `rail-machinery`, `rail-site`, `rail-telehandler`, `earth-sunset`, `earth-excavator`, `earth-golden`, `earth-silhouette`, `woman-paper`, `maya`, `woman-red`, `woman-yellow`, `woman-plan`, `surveyor`, `woman-white`. Each is 900px wide. Use object-fit: cover.

## Testing
Start your own static server only for testing (`python3 -m http.server <your port>` in the prototype folder, run in the background, stop it when done). Screenshot with `/opt/homebrew/opt/node@22/bin/node ~/claude_projects/BRAIN/design/jobs/2026-12-02-contechos-brand/shoot.mjs "<url>" <out.png>` (390 x 844 @2x; read shoot.mjs for its arguments). Save your screenshots to `prototype/_shots/<id>.png` and LOOK at every one before reporting. If js/app.js is not there yet when you want to test, keep building, then check again each minute (up to 12 minutes); do not write your own app.js.

## Report
Screens built, what each links to, what you looked at, anything not right, any copy or data you invented.
