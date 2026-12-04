# Events: create, list, book, Event mode: implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task by task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add Create → An event, an Events list by status (with search and filter), a booking flow, an e-ticket, an organiser page and map, and Event mode with an event chat to the ConTech OS prototype.

**Architecture:**
- Plain ES5 IIFE screens register through `Proto.screen(id, {tab, render, mount})`.
- Demo data lives in JS tables; session state lives in `Proto.state`.
- The Event mode band is added once, in the shell's `render()` in `js/app.js`.

**Tech stack:** HTML, CSS and vanilla JS. No build step. Served at http://localhost:8410/prototype/.

**Spec:** `docs/superpowers/specs/2026-12-04-events-booking-design.md`

## Global constraints

- **Orange:** each page has only one orange element of its own; the bottom bar's + is part of the frame. Text and icons on orange use `--color-on-action` (navy).
- **Type:** the display face (`.disp`) only for the one huge line of a top-level screen. Sub-screens use `Proto.header({back:true,title})`.
- **Shape:** corners 8 px for controls and 13 px for cards. Icons come from the ConTech OS pack: `icon(name)` → `<svg class="icon"><use href="#i-name"/></svg>`.
- **Copy:** sentence case, no emoji, no likes or follower counts, no payment screens.
- **Old addresses keep working:** `events`, `event`, `event-checkin`, `event-recap`, `event-soon`, `event-people`, `meeting`, `event-state-*`.

## Review focus

1. **Hosting** with no event created yet: show an empty state with a "Create an event" link, not a blank area.
2. **A search that matches nothing:** show "No events match" and keep the filter reachable.
3. **Booking the same event twice:** the second time, the event page shows "You're booked · View ticket", not "Book a place".
4. **Exiting Event mode:** the band disappears on every screen. Re-entering works.
5. **The old routes:** Home → live event, `#/event-recap` and `#/event-soon` all still land on the right moment.

## How to test

There is no test runner. Each task is checked in the browser pane with a JS assertion script run through `javascript_tool`. The script visits the screens with `Proto.go` and checks the DOM. "PASS" means every assertion returned true. A screenshot confirms the look.

---

### Task 1: Create → An event

**Files:** Modify `prototype/screens/create.js`

**Produces:**
- `Proto.state.hosted`: an array of `{id, name, when, where, who, places}`. The newest event comes first.
- `Proto.state.evTab = 'hosting'`, set on "See it in Events".

**Steps:**
- [ ] Add `event` to `ROUTES`:
  - icon `calendar`.
  - Steps with keys: what, when, where, who, places.
  - Suggestions:
    - what: "Site visit: Querétaro rail corridor", "Meet-up: earthworks monitoring", "Talk: pilots that end in a contract".
    - when: "Next week", "15 Jan 2027", "This quarter".
    - where: "Querétaro, Mexico", "Online", "Mexico City".
    - who: "Rail contractors", "Earthworks teams", "Anyone in the network".
    - places: "20", "50", "100".
  - Read-back rows: Event, When, Where, For, Places.
  - Done screen: title "Your event<br>is live.", button "See it in Events", which goes to `events`.
- [ ] Add `event` to `CARD` (name "An event", line "A meet-up, site visit or talk", type "Event", post "Post the event", live "Live"). Add it to `ORDER`.
- [ ] On `data-confirm` for `event`, push the answers into `Proto.state.hosted`. On `data-result` for `event`, set `evTab='hosting'`.
- [ ] **Verify:** go to `#/create-event`, answer all the steps, post. `Proto.state.hosted.length===1`, and the Events tab shows the event under Hosting (checked after Task 2).
- [ ] Commit: `feat(prototype): create an event in the + flow`.

### Task 2: Events list, search and filter; the old views become `event-moment`

**Files:** Modify `prototype/screens/events.js`, `prototype/index.html`. Create `prototype/css/events-list.css`.

**Interfaces:**
- **New table `LIST`:** records `{id, name, short, mon, day, dates, place, country, type, photo, status, price, organiser}`.
  - `status` is one of `live`, `booked`, `upcoming`, `past`, `cancelled`.
  - Existing ids: live, bajio, forum.
  - New ids: `guad` (cancelled), and four upcoming events: `lima`, `bogota`, `santiago`, `monterrey`.
- **Shared helpers:** `Proto.evFind(id)` returns a record from `LIST`, from the hosted events, or from `EVENTS`. `Proto.evBook(id)` marks an event booked.
- **State:**
  - `Proto.state.evTab`: one of `booked`, `upcoming`, `hosting`, `past`. The default is `booked`.
  - `Proto.state.evQuery` (text) and `Proto.state.evFilter` (`{types:[], country:'', when:'any'}`).

**Steps:**
- [ ] Move the current `events` render and mount into a new screen, `event-moment` (tab `events`, with a back header). Point `event-recap` and `event-soon` at it.
- [ ] Write the new `events` screen:
  - Header, then the huge line "Events".
  - A live card when an event is live. It holds the orange `Event mode` button (`data-go="event-mode"`).
  - Chips with counts: Booked, Upcoming, Hosting, Past.
  - The list of cards.
- [ ] **Card taps:**
  - booked, live, past → set `evSel` and go to `event-moment`.
  - cancelled → `event-state-cancelled`.
  - upcoming or hosted → set `Proto.state.evOpen` and go to `event`.
- [ ] **Upcoming:** add a search field, live filtering, and a filter button that opens a sheet (types, country, when, Reset, Apply). Empty result: "No events match".
- [ ] **Hosting** with nothing hosted: the empty state "You are not hosting yet" with a link to `create-event`.
- [ ] **Verify:**
  - `#/events` shows 4 chips.
  - Upcoming shows 4 cards. Typing "lima" shows 1; typing "zzz" shows the empty state.
  - Tapping the live card's moment opens `event-moment`, with an agenda.
  - `#/event-recap` shows the recap.
- [ ] Commit: `feat(prototype): events list by status with search and filter`.

### Task 3: Booking, e-ticket, organiser, map

**Files:** Modify `prototype/screens/events.js` and `prototype/css/events-list.css`.

**Steps:**
- [ ] **The `event` screen:**
  - When `Proto.state.evOpen` is set and that event is upcoming, booked through the app, or hosted, render the booking page. Otherwise show the info page, as today.
  - The booking page:
    - Photo, name, facts, and an organiser row (`data-go="organiser"`).
    - About, and "Who is going" (faces).
    - A map tile (`data-go="event-map"`).
    - Primary button: "Book a place". Once booked, it reads "View your ticket". On a hosted event the host view shows instead: booked count and "Edit event" (toast).
- [ ] **`event-book`:** seats − / + between 1 and 4, then Continue.
- [ ] **`event-details`:** name, role and company fields, filled with John Carter, Project director, MetroBuild. A terms tick: Continue stays disabled until it is ticked.
- [ ] **`event-review`:** the facts, then "Confirm booking", which calls `Proto.evBook`.
- [ ] **`event-booked`:** "You're in." with "View your ticket" (goes to `event-checkin`).
- [ ] **`event-checkin`:** restyle it as a ticket with a perforation. When `evOpen` is a booked list event, show that event's details.
- [ ] **`organiser`:** mark, name, line, counts (Events hosted, Members met here), Events and About chips, Message (secondary), "Ask for a meeting" (primary, goes to `meet-request`).
- [ ] **`event-map`:** an SVG street map with pins, "Get directions" to draw the route, and an address card.
- [ ] **Verify:**
  - Booking `lima` end to end puts it under Booked, and its page then shows "View your ticket".
  - Continue stays disabled until the terms are ticked.
  - The map route appears after the tap.
- [ ] Commit: `feat(prototype): book an event, e-ticket, organiser and map`.

### Task 4: Event mode, the event chat and the band

**Files:**
- Create `prototype/screens/eventmode.js` and `prototype/css/event-mode.css`.
- Modify `prototype/js/app.js` (the band in `render()`), `prototype/index.html`, and `prototype/screens/outcome.js` (`meet-request` for any guest).

**Interfaces:**
- `Proto.state.eventMode` is `'live'` while the mode is on, otherwise not set.
- `Proto.state.meetWith` is `{name, role, photo, first}`. `meet-request` uses it when it is set.

**Steps:**
- [ ] **`event-mode`** (tab `events`):
  - Header "Event mode" with an Exit button.
  - Huge line "120 here".
  - Chips: All, Fit you, Met. Then a search field.
  - Guest rows with fit percentages and the actions Meet, Invite and Connect.
  - "Swipe through them" on Fit you (goes to `event-people` with `evDeck='event'`).
  - The event chat row.
  - The orange "Tap to connect" (goes to `nfc`).
  - Entering sets `eventMode`. Exit clears it and goes to `events`.
- [ ] **`event-chat`:** a group chat with 5 to 6 demo messages, a field that adds your message, and "Invite people", which goes back to `event-mode`.
- [ ] **The band:** in `app.js` `render()`, when `Proto.state.eventMode` is set and the id is not `event-mode`, `event-chat` or `nfc*`, add `<a class="em-band" href="#/event-mode">` before `.screen-scroll`.
- [ ] **`meet-request`:** read `Proto.state.meetWith` when present.
- [ ] **Verify:**
  - Entering Event mode, then going `#/home`, shows `.em-band`.
  - Exit removes it.
  - Searching "diego" shows 1 row.
  - Meet on Diego shows Diego in `meet-request`.
  - Sending a chat message adds a bubble.
- [ ] Commit: `feat(prototype): event mode with guest list, event chat and band`.

### Task 5: Record

- [ ] Update `brain/05-screens.md` with the new screens.
- [ ] Add a dated row to `brain/06-decisions.md` (By Veeraj).
- [ ] Cognee `remember` into `contechos`.
- [ ] Commit: `docs(brain): events booking and event mode`.
