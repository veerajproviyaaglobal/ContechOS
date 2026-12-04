# 6. Decisions

**Who decides:** Veeraj (2 Dec 2026: "the decisions are mine to make"). Items that touch money, law or the founders' commitments are marked **check with Vaishnavi**.

**How to read this:** Part A is settled. Part B is open, each with Claude's recommended call. A recommendation is **not** a decision until Veeraj says yes; then it moves to Part A with the date.

---

## A. Locked

| Date | Decision | By |
|---|---|---|
| 1 Dec 2026 | Brand direction: orange `#FF5F0F` / navy `#0B1320` / cream `#F8F5F0`, serif headlines. **Reopened on 2 Dec 2026 (see B1 below). Its colours were replaced by Midnight the same day; the serif question is open (B2)** | Founders' team |
| 1 Dec 2026 | Hosting: EU region | Founders' team |
| 1 Dec 2026 | Mobile: React Native (Expo). Web: Next.js. Database: Postgres + pgvector with row-level security | Founders' team |
| 1 Dec 2026 | AI matching live from launch for all users, gated per match by a quality bar | Founders' team |
| 1 Dec 2026 | Users can search for and add anyone directly | Founders' team |
| 1 Dec 2026 | NFC: device test before building; QR is the guaranteed method | Founders' team |
| 2 Dec 2026 | The project is Veeraj's: product, design, architecture and setup decisions are his | Veeraj |
| 2 Dec 2026 | Order of work: brain first → branding, UI, features, screens → the first build is a prototype | Veeraj |
| 2 Dec 2026 | Knowledge lives in `brain/` (source of truth) and in the Cognee dataset `contechos` (searchable copy) | Veeraj |
| 2 Dec 2026 | **B1: the brand look is reopened; the character stays.** Warm, premium, industrial, human is kept. Colours and typefaces are open. Three directions are made: one finishes orange / navy / cream properly, two move away. Veeraj picks, then the full brand guide (text styles, colours, UI language) is written from the pick. This reverses the founders' 1 Dec lock, so **Veeraj tells Vaishnavi before anything is shown outside** | Veeraj |
| 2 Dec 2026 | The brand job starts without outside references: it is briefed from this brain. `design/inspo/` is empty; references can be added later | Veeraj |
| 2 Dec 2026 | **No direction is built before Veeraj has given his complete vision.** Three first-round directions were built from the brain alone; they are parked, not scored and not shown | Veeraj |
| 2 Dec 2026 | **Colour scheme: Midnight.** Page `#060A12`, panel `#121B2B`, text `#EDE8DE`, secondary text `#98A2B3`, action `#FF5A1F`, text on action `#060A12`. Picked from six second-round options made to his direction: "a little more brutalistic and minimalistic while clean and simple and nice". The first round of six was rejected as not creative enough. Tokens and contrast in `04-brand.md` | Veeraj |
| 2 Dec 2026 | **The founders' brand base is the base** (`09-founders-brand-base.md`): their story, values, voice, the Fibonacci symbol, navy and orange, the landing-page direction. Every design decision is checked against it. **Veeraj decides what goes forward** | Veeraj |
| 2 Dec 2026 | **Veeraj's design vision is given and is the formed base, together with the founders' base** (`10-veeraj-vision.md`, 15 pictures in `design/inspo/2026-12-02-veeraj-vision/`). Brutalism with minimalism; construction and social tied together; spacious, clean, calm, with one loud move. Where his vision and the founders' base differ, his leads | Veeraj |
| 2 Dec 2026 | **Logo base: the four-fold Fibonacci swirl** (four golden spirals joined inside a circle). Style: bold, flat, one colour, hard cuts. It gets a small animation. Same idea as the founders' symbol | Veeraj |
| 2 Dec 2026 | **Display type: tall, stretched, condensed capitals.** A plain sans for text. The exact families come from the variation he picks | Veeraj |
| 2 Dec 2026 | **One final brand identity is built, not three** (type, colour use, logo, components, sign-in, app screens). His words: "rather than giving me 3 give me just 1". It is type-led (huge tall capitals against small calm text, solid mark) and carries the construction lines and the reversing mark as well. After his yes it becomes the brand guide; the prototype for the founders follows | Veeraj |
| 2 Dec 2026 | ~~Dark is the main ground~~ (followed from Midnight). **Reversed the same day: see the next row** | Veeraj |
| 2 Dec 2026 | **Phase one is light mode.** His words: "for the purpose of the first phase, we are going to go forward with a light mode. So this dark mode iteration doesn't help me." The brand direction he approved stays (mark, type, layout rules, orange for action only); the colours are a light set built from the same family: warm bone ground, white panels, near-black navy text, orange `#FF5A1F` with dark text on it. The Midnight dark set is parked, not deleted. This matches the Figma screens and the founders' light-first landing page | Veeraj |
| 2 Dec 2026 | **A little roundedness is added to the edged look.** His words: "I like the edged things… but I do want some inclusion of rounded things… A little bit of roundedness, as that was a little requirement by my founder." Controls and cards get softened corners; hairlines, data rows and the big type stay square. Exact radii in `04-brand.md` after his yes | Veeraj, on the founder's ask |
| 2 Dec 2026 | **The Figma screens are the layout reference for the brand screens and the prototype.** His words: "refer to the Figma screens, as that are the screens of reference." Layout and content from Figma; colour, type and style from the brand | Veeraj |
| 2 Dec 2026 | **The brand direction is liked.** "I like the design. I like the direction." One iteration is shown (light, some rounding, Figma layouts), then the prototype | Veeraj |
| 2 Dec 2026 | **The brand identity is locked for phase one** (light). "All right, this seems good to me… You can do the prototype." The full guide is `04-brand.md`: mark, light colour set, Six Caps + Hanken Grotesk, corners 8 and 13, components, motion. "We will work on the final finalities of things later" | Veeraj |
| 2 Dec 2026 | **Bottom navigation for the prototype (N1): Home · Discover · Create · Events · REX,** as in Figma and as he listed them. To be confirmed for the real app after the founders' meeting | Veeraj |
| 2 Dec 2026 | **The founders' prototype is a web prototype** (plain HTML, CSS, JS in `prototype/`): opens by double-click, works offline, shows the app in a phone frame. Chosen by Claude for speed, on Veeraj's "hurry"; he can reverse it. It shows the identity on the main parts only: sign-in, Home, Create, Discover, Events, REX, Profile, the NFC flow. **P1 stays open for the real product** (recommended: Expo) | Claude, for Veeraj to confirm |
| 2 Dec 2026 | **How Figma is used:** "a good starting point for us to understand the layout of things… The UX and UI in the Figma screens is absolutely terrible, but the layout is there. Even the UX is bad." Figma gives what is on each screen; the UX and the look are redone | Veeraj |
| 2 Dec 2026 | **The founders approved the brand direction** at the meeting (prototype and brand board shown), with three changes: the next three rows | Founders, reported by Veeraj |
| 2 Dec 2026 | **The dark blue gets more blue.** Veeraj's words: "The dark blue isn't blue enough… It still can remain dark itself, but it needs to have a little more blue." In the prototype: text and dark ground `#060A12` → `#0E1A3E` (royal navy, second pass after Veeraj asked for "a more royaller and a more cleaner shade"), dark blocks and focus `#121B2B` → `#13224F`. Reached in three passes (`#0B1730`, then royal `#0B1A52`, then the midpoint); **locked by Veeraj: "Yes, lock it"**. `04-brand.md` is updated; the brand board follows with the type pick | Founders / Veeraj |
| 2 Dec 2026 | **No black.** "In places where there seems to be a lot of usage of black, which needs to be eliminated, as we are using a color close to black with the darker blue." The near-black `#060A12` is replaced by the dark blue everywhere | Founders / Veeraj |
| 2 Dec 2026 | **The typefaces are reopened.** "The text style doesn't really go well. We need to look at more options." Three combinations close to the current one are shown on real prototype screens (`design/brand-preview/type-options.html`): A Antonio + Hanken Grotesk, B Big Shoulders Display + Instrument Sans, C Barlow Condensed + Plus Jakarta Sans. **Picked by Veeraj: B** ("for the text style options we wanted to go with B"). In the prototype and `04-brand.md`; big sizes are about half of the Six Caps sizes because the font is wider | Founders / Veeraj |
| 3 Dec 2026 | **One private GitHub repo holds the whole project:** `veerajproviyaaglobal/ContechOS`, made by Veeraj on his own account (brain, design, prototype, and later the real apps in the same repo). Layout: `brain/`, `design/` (brand board, brand previews, inspiration), `prototype/`; the real product later goes in `apps/` and `packages/`. Branches, commits and pull requests follow `CONTRIBUTING.md`. The layout is Claude's call, Veeraj's to reverse | Veeraj |
| 4 Dec 2026 | **Discover's swipe card gets three labelled round actions:** Pass · Schedule a meeting · Connect, from Veeraj's reference. In the brand's look (he chose to keep the brand language over copying the reference exactly): three equal circles, Pass and Connect a soft navy tint, Schedule an orange circle with a bookmark icon (the one orange action). An Industry tab joins For you · Companies · Experts. The Events deck keeps its two-button row | Veeraj |
| 4 Dec 2026 | **Bottom navigation, new style** (from Veeraj's reference, brand colours unchanged): every tab name always shown; Create becomes an orange circle raised in a white bump; the tab you are on has a solid navy icon, a bold navy name and a short navy line over it that slides from the last tab. Replaces the glass bar where only the current tab showed its name. Guide: `04-brand.md`, components | Veeraj |
| 4 Dec 2026 | **The app gets its own icon pack**, from Veeraj's reference ("simple modern minimalistic"): every icon in the prototype redrawn in one family (41 drawings, 45 names, same meanings), replacing Lucide. Line weight 2 (was 2.25; softer, still heavier than the 1.6 he found too thin). The reference's orange circle behind the selected icon is not taken (it would add a second orange next to Create). Source `prototype/js/icons.js`, sheet `design/icons/icon-sheet.html` | Veeraj |
| 4 Dec 2026 | **Events grow into a full event flow**, from Veeraj's reference (the Eveno booking kit, flows only, brand look kept). (1) Create gets a fourth route, **An event** (what, when, where, who for, how many places). (2) The Events tab becomes a **list by status: Booked · Upcoming · Hosting · Past** (cancelled sits in Past, tagged), with search and a filter on Upcoming; the live, coming-soon and recap views stay, one level down (`event-moment`). (3) **Booking** in three steps (places, your details with a terms tick, check) to an **e-ticket** with QR; no payment screens. (4) An **organiser page** (no followers) and a drawn **venue map** with directions. (5) **Event mode** (his words: "see all the guests attending the event, match, schedule a meeting or invite them to an community chat feature. Tap and connect"): inside the Events tab, with a small navy band on other screens to jump back. Guests with fit %, Meet / Invite / Connect on each, a group **event chat**, Tap to connect as the one orange. Design `docs/superpowers/specs/2026-12-04-events-booking-design.md` | Veeraj |
| 4 Dec 2026 | **Who to meet there becomes a list, and Meet sends a calendar invite.** For an event you are going to, Who to meet there lists the people going (Fit you · All, search) with **Meet · Invite · Connect** on each, as in Event mode (the swipe cards stay one tap away). Before the event, Connect sends a connection request; at the live event it is the phone tap. **Meet** picks a day, time and place and sends a **calendar invite to the guest's work calendar** (Google or Outlook, from their email); you can add it to yours with Google Calendar, Outlook (their own pages, filled in) or an .ics file for Apple and others. In the prototype the guests' emails are made up, so nothing is really sent; the real product needs a Google / Microsoft calendar connection | Veeraj |
| 4 Dec 2026 | **Event mode shows a live map and who is available.** A List / Live map switch. The map is a floor plan of the venue (Main stage, Hall A, Room B, Café, Entrance) with each person's face in the area they are in and a ring for their status: green available, amber busy, grey away; filters Available now · In a meeting · Everyone; tap a face for a card with where they are, the walk, and Meet · Invite · Connect. Every guest row shows a live status line ("Available now · Café", "In a session until 13:00"). Live counts at the top (available now, in meetings, here). **Your own status:** Available · Busy · Hidden. **Privacy:** areas only, never an exact spot; only people who share appear; Hidden takes you off the map and list; in the real product location sharing is an explicit opt-in at check-in | Veeraj |
| 4 Dec 2026 | **The Event mode map is redrawn like a festival venue map**, from Veeraj's reference (a festival site map): a drawn venue seen from above, with soft areas (Main stage, Hall A with stand rows, Room B, Café, Entrance, Parking), lawns, trees, roads and dotted walking paths; round **facility badges** (check-in, info, food, toilets, charging, meeting points, parking) that open a card with hours and the walk from you; a **legend** and a **compass**; **drag and zoom** (+ / −), opening on the whole venue. People, status rings, filters and the person card stay as before. Brand colours only: no orange on the map, no mascots or cartoon figures | Veeraj |
| 4 Dec 2026 | **Meetings live in the app, with pop-ups, a Calendar, chat invites and private chat.** (1) **Meet** still sends the Google / Outlook / .ics invite, and now also an **in-app invite**: it lands on the **Calendar** as Waiting, and the answer arrives as a **pop-up** ("Diego accepted"). Invites to you pop up too, with **Accept / Decline** (Veeraj chose both sides). (2) A full **Calendar page in the Events tab**: week strip, every event you are booked on, live at or went to, and every meeting, on its real date. (3) A **Notifications bell on every screen** with a header, with an unread number; pop-ups are navy, one at a time, never orange. (4) **Invite** opens a **picker of community chats** (the event chat first, then Rail monitoring · Mexico, Earthworks & ground risk, Smart sites · Latin America, Pilots that end in contracts). (5) **Connect** opens one sheet **everywhere** it appears (Event mode, Who to meet there, the Discover person page, the Discover swipe card's button): Connect · **Message privately** (a one-to-one chat) · Invite to chats. A right swipe still connects at once. Design `docs/superpowers/specs/2026-12-04-meetings-calendar-chats-design.md` | Veeraj |

---

## B. Open, with a recommended call

### The two that still unblock the build

**B1 (brand: build on the inherited direction, or reopen it?) was decided on 2 Dec 2026: reopened, character kept. See Part A.** The earlier recommended call was "build on it"; Veeraj chose to compare it against two new directions instead.

| # | Question | Recommended call | Why |
|---|---|---|---|
| **P1** | **What is the prototype built in?** | **A real Expo app with the demo dataset on the device. No backend.** | Runs on a real phone and in a browser link. The screens, tokens and components carry straight into the real product, since Expo is the locked mobile stack. The November prototype was a single HTML page and could not be reused |
| **N1** | **Bottom navigation** (concept: Home · Community · Add · Tickets · Search; Figma: Home · Discover · Create · Events · REX) | **Home · Discover · ＋ · Events · Network** | Each tab is one door or one job: Discover = need + search, ＋ = post a need / share a capability / add evidence, Events = the event door, Network = connections, introductions, opportunities. REX is not a tab: it sits inside Discover as "Evidence" and on every profile, because proof belongs next to the thing it proves |

### Product

| # | Question | Recommended call | Note |
|---|---|---|---|
| P2 | Which story does the prototype tell? | The need-led flow end to end, scenario 1 (railway/earthworks monitoring in Mexico), plus the event QR exchange | It is the heart of the product and was already used in November |
| P3 | Two versions of the need flow in Figma ("Core ·" and "Needs ·") | Keep one. Decide after looking at both side by side | Needs a visual read of both |
| P4 | Confirm the later AI-first spec as source of truth | **Yes** | Listed open by the founders; everything in the pack already assumes it |
| P5 | Where the Context and Intents screens sit | Inside "Confirm need" as optional detail, not as separate journeys | Rule 1: complexity belongs in the backend |

### Brand

| # | Question | Recommended call | Note |
|---|---|---|---|
| B2 | Typefaces | **Decided 2 Dec: Six Caps + Hanken Grotesk** (`04-brand.md`). Was: decided after Veeraj's full vision. **Open-licence families only**, free for web and apps. The founders' design direction names **Plus Jakarta Sans**; the 1 Dec board showed serif headlines | No licence cost. Confirm the licence text before shipping |
| B3 | Status colours, motion, icon set, corners and weight | **Decided 2 Dec** (`04-brand.md`): Lucide icons, corners 8 and 13, status colours set | The founders' pictures use pills and rounded cards; Veeraj leans squarer and heavier |
| B4 | A dark theme beside the light one | **Not in phase one.** The Midnight dark set is kept on paper for later | Phase one is light (Part A). The dark mock-up is parked in the design job |
| B5 | The exact orange | **Keep Midnight's `#FF5A1F`.** Compare by eye with the founders' written `#F97316` in the first mock-ups | Midnight's orange matches the founders' pictures (`#FC570F`, `#FF5A36`); the written value is a little more amber |
| **LG1** | **The logo.** Is the Fibonacci symbol in picture 10 (an "Art" and a "Standard" version) the founders' current favourite? Are the three other studies in picture 2 dropped? Is there a vector file? How is the name written: "ConTech OS", "Contech OS" or "CONTECH OS"? | Build on the Fibonacci symbol; draw the strict grid version and the simple version as one family. **Ask Vaishnavi** for the vector file, the favourite, and for the Claude artifact the founders like to be shared | `09-founders-brand-base.md`, "The logo". Only small pictures are in hand |
| **V1** | **Which vision and mission wording is public?** The one-pager ("disrupt", "limitless") or the Red Thread ("discoverable, verifiable and actionable") | Keep the four values as culture. Public copy follows the calmer Red Thread voice rules. **Check with Vaishnavi** | The founders' own voice rules list "disruption" under Avoid |
| **S1** | **Which launch deliverables are Veeraj's, and by when?** The design direction lists: logo and brand pack, responsive landing page, AI intro video, web app design, mobile app design, initial socials, monthly socials | **Ask Vaishnavi.** The order of work today is brain → brand → prototype; a landing page is not in it | A commitment of the founders, so not Claude's to assume |

### Architecture

| # | Question | Recommended call | Note |
|---|---|---|---|
| A1 | API style: tRPC or REST + OpenAPI | **REST + OpenAPI** | A public API is on the V4 roadmap; OpenAPI serves it without a rewrite |
| A2 | Quality-gate targets | Launch at precision@5 ≥ 0.7 and > 80% judge agreement, as the doc suggests | Final numbers need the evaluation set first |
| A3 | Who staffs the match review queue | **Check with Vaishnavi** | A staffing question |
| A4 | NFC scope | Decided by the device test, per the rule in `03-architecture.md` | 2–3 days with an Expo development build |
| A5 | Managed providers (database, auth, hosting) | Choose when the real build starts, not for the prototype | All must offer an EU region |

### Business and legal

| # | Question | Who |
|---|---|---|
| L1 | India: legal review of DPDP obligations with EU hosting | **Check with Vaishnavi**; needs a lawyer |
| L2 | First verifiers for Gold evidence | **Check with Vaishnavi** |
| L3 | Who the client is, and what they have already been shown and approved | **Ask Vaishnavi.** November mentions "the client" approving the Figma layout and sending a reference image; the knowledge pack does not name them |

---

## C. Things that look decided but conflict

| Conflict | Where | Resolution |
|---|---|---|
| Client's November reference used **neumorphism**; the 1 Dec brand is **flat, soft low shadows** | 07-history vs 04-brand | The 1 Dec brand is later and confirmed, so it wins. Raise it under L3 |
| Brand doc says "confirmed"; Veeraj says branding gets a fresh start | 04-brand vs Veeraj, 2 Dec | **Resolved 2 Dec (B1):** the look is reopened, the character is kept, the 1 Dec palette is one of three candidates |
| The 12-week build plan vs "prototype first" | 03-architecture vs Veeraj, 2 Dec | Prototype first. The 12 weeks start after it |
| "Dark mode: later if needed" vs a dark colour scheme | Founders, 1 Dec vs Veeraj, 2 Dec | **Resolved 2 Dec:** Veeraj first chose Midnight (dark), then set phase one to light. Dark comes later if needed, as the founders said |
| The founders' landing page is **light first**; Midnight is **dark first** | 09-founders-brand-base vs 04-brand | **Resolved 2 Dec:** phase one is light. The dark set is parked |
| Two wordings of vision and mission, different in tone | 09-founders-brand-base | Open: V1 |
| Serif headlines (1 Dec board) vs Plus Jakarta Sans (design direction) | 04-brand vs 09-founders-brand-base | Open: B2. Both come from the founders |
| Landing-page copy promises a full pilot workspace, NDAs and a Market Entry Map; V1 has pilots as a private beta | 09-founders-brand-base vs 02-product | Check each claim before it is public. Raise under S1 |
