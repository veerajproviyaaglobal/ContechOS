# Events: create, list, book, and Event mode (design)

Date: 4 Dec 2026 · Decided by: Veeraj · Branch: `feat/prototype-2` · Prototype only (demo data, no money, no real accounts)

## Why

Veeraj wants ConTech OS events to work the way a good event app works. People should be able to post an event, see every event they are part of by status, find and book new ones, carry a ticket, and, once they are at an event, meet the right people fast. Reference: the "Eveno" event-booking UI kit (Pinterest). It is used for its **flows only**. The look stays the ConTech OS brand (`brain/04-brand.md`).

## Goals

1. **Create → An event:** a fourth route in the + guided flow.
2. **Events tab lists events by status:** Booked · Upcoming · Hosting · Past. Cancelled events appear in Past with a tag.
3. **Search and filter** on Upcoming.
4. **Booking flow:** event page → seats → your details → review → booked.
5. **E-ticket with QR:** the existing pass page, restyled as a ticket.
6. **Organiser profile** and a **directions map** for the venue.
7. **Event mode** (Veeraj's words: "see all the guests attending the event, match, schedule a meeting or invite them to an community chat feature. Tap and connect"):
   - It lives **inside the Events tab**.
   - While it is on, a **small band shows on other screens** to jump back (Veeraj, 4 Dec 2026).

## Non-goals

- No payment, card, PIN or wallet screens. The prototype never shows money flows.
- No social mechanics: no likes, no follower counts (brand voice). The reference's "Follow" and follower numbers are dropped from the organiser page.
- No real maps or location access. The map is a drawn picture.
- No real chat backend. The event chat is demo data.

## Anti-goals (would be a failure even if it works)

- Breaking the brand. Two rules matter most here:
  - **One orange element per screen.** Status tags stay navy or grey.
  - **Text on orange is navy.**
- Losing the existing event moments: live, coming soon, and the recap with follow-ups. They must still open from the list.
- Purple, gradients, emoji, or the reference's look.

## Approaches considered

| | Approach | Trade-off |
|---|---|---|
| A ✔ | Event mode inside the Events tab, plus a small band on other screens | Simple. Home stays the user's own. One tap back to the event. **Picked by Veeraj** |
| B | Event mode takes over the whole app (Home becomes the event dashboard) | Stronger "you are at the event" feeling, but it touches every tab and hides Home |
| C | No mode; the guest list is just one more section of the live event page | Least work, but none of the "mode" feeling Veeraj asked for |

For the list, the alternative was to keep the current tile strip and add filters. That was rejected: the reference's tabbed list scales better as the number of events grows.

## The design

### 1. Create → An event (`screens/create.js`)
- Add `event` to `ROUTES`, `ORDER` and `CARD`, and add an `event` alias screen (`create-event`).
- Row: "An event · A meet-up, site visit or talk". Uses the calendar icon.
- Steps:
  1. "What is the event?"
  2. "When is it?"
  3. "Where?" (with "Online" offered as a suggestion)
  4. "Who is it for?"
  5. "How many places?"
- Read-back rows: Event, When, Where, For, Places. Button: "Post the event".
- Done screen: "Your event<br>is live." → "See it in Events" opens Events on **Hosting** with the new event first.
- The new event is stored in `Proto.state` so the Hosting tab shows it.

### 2. Events tab: the list (`screens/events.js`)
- Top: the huge line "EVENTS". Then a row of segment chips (selected is navy with bone text): **Booked · Upcoming · Hosting · Past**, each with a count.
- **Cards:**
  - Layout: white panel, 13 px corners, photo tile, name, date and place line, and a status tag.
  - Tags: Live (with the live dot), Booked, Hosting, Attended, Cancelled.
- **What each tab holds (demo data):**
  - **Booked:** ConTech Connect (live) and Infra Week Bajío.
  - **Upcoming:** 3 to 4 new events you can join.
  - **Hosting:** what you created; empty state with a "Create an event" link.
  - **Past:** Rail Infrastructure Forum (attended) and Pilot Day Guadalajara (cancelled).
- **Tapping a card:**
  - Booked and Past cards open the existing moment view for that event (live, soon or recap).
  - Upcoming cards open the event page (section 4).
- **Live event:** when one is live, a "Live now" card sits above the chips. It carries the orange "Event mode" button, the screen's one orange.

### 3. Search and filter
- Search field above the Upcoming list. It filters by name, place or type as you type. Empty state: "No events match".
- Filter button opens a bottom sheet:
  - Type chips: Conference, Site visit, Workshop, Meet-up.
  - Country.
  - Date range chips: This month, Next 3 months, Any.
  - Buttons: Reset (secondary) and Apply (primary).

### 4. Booking flow (new screens)
- **`event`, for an Upcoming event:**
  - Content: photo, name, date, place, organiser row (opens the organiser), about, and "Who is going" (faces plus a count).
  - Venue: a small map tile that opens directions.
  - Primary button: "Book a place".
- **`event-book`:** choose the number of seats (− 1 +, maximum 4) → Continue.
- **`event-details`:** name, role and company, filled in from the demo profile and editable, plus an "I agree to the event terms" tick → Continue.
- **`event-review`:** event, date, place, seats, your name → "Confirm booking". The price shows as "Free" or as the organiser's invoice note; no payment.
- **`event-booked`:** "You're in." → "View your ticket". The event moves to Booked.

### 5. E-ticket (`event-checkin`, restyled)
- A ticket card: event, date and time, place, organiser, attendee name and role, and the QR code.
- A ticket notch or perforation line drawn in CSS.
- Note: "Saved for offline".
- The existing check-in logic stays as it is.

### 6. Organiser and map
- **`organiser`:**
  - Mark or logo, name, one line, and counts: Events hosted, Members met here.
  - Tabs: Events, About.
  - Buttons: "Message" (secondary) and "Ask for a meeting".
  - No followers.
- **`event-map`:**
  - A drawn street map (SVG) with a venue pin and a "you" pin.
  - "Get directions" draws the route line.
  - An address card.

### 7. Event mode (`event-mode`, new)
- **How you get in:** the orange "Event mode" button on the live card. Also from the live event page.
- **While it is on:** `Proto.state.eventMode = 'live'`, and the shell shows a small navy band at the top of other tabs: "Event mode · ConTech Connect · Back". Tapping it returns here.
- **Screen layout:**
  - Header: "Event mode · ConTech Connect" with an Exit button.
  - Huge line: "120 here".
  - Chips: All · Fit you · Met.
  - A search field.
  - Guest rows: face, name, role · company, fit percentage (only on people who fit), and three small actions: Meet, Invite, Connect.
- **The actions:**
  - **Match:** "Fit you" also offers "Swipe through them", which opens the existing `event-people` deck.
  - **Meet:** opens the existing `meet-request` for that person.
  - **Invite:** invites them to the event chat. Toast: "Invited to the event chat".
  - **Connect:** opens the existing `nfc` tap flow.
- **Event chat row:** "Event chat · 86 people" → `event-chat`, a group chat with demo messages and a message field (reuses the `conversation` look). Includes "Invite people".
- **The one orange:** "Tap to connect", pinned at the bottom of the screen.
- **Exit:** turns the mode off and removes the band.

## Brand checks for every new screen
- One orange element.
- The display face that `css/brand.css` sets (one huge line) only on top-level screens. The icons come from the ConTech OS icon pack; draw new ones in its style if needed: chat, map, ticket, filter.
- 8 px and 13 px corners.
- Sentence case, no emoji.

## Left to the builder (Claude's calls)
- Exact demo names, dates and photos for the new events (reusing the photos in `prototype/assets`).
- CSS file split: a new `css/events-list.css` and `css/event-mode.css`, or additions to `events.css`.
- Whether search filters live or on Enter (live is planned).

## Calls made after the builder check (Claude's, for Veeraj to check)
1. **The existing moments get their own screen.** The live, coming-soon and recap views move to a new screen, `event-moment`, which opens from a Booked or Past card. Home, notices, `event-recap` and `event-soon` point there, so nothing that worked before breaks.
2. **A Hosting card opens a host view** of the event page. It shows how many places are booked, who booked, and an "Edit event" button, with no "Book a place".
3. **The cancelled event** (Pilot Day Guadalajara) opens the existing `event-state-cancelled` screen.
4. **`meet-request` works for any guest.** It takes the name and photo of the person you tapped, instead of always Sofia.
5. **Where the band shows.** The Event mode band shows on every screen except the Events tab itself and the full-screen tap flow (`nfc*`).
6. **The screen id `event` is kept.** For an Upcoming event it shows the booking page; for the others it shows the info page, as today.
7. **The orange rule.** The bottom bar's orange Create button is treated as part of the frame, as on every screen today. Each page still has only one orange of its own.
8. **Demo data:**
   - Countries: Mexico, Colombia, Chile, Peru.
   - Price: "Free" on most events, and "Invoice from the organiser" on one.
   - Upcoming events: a new table beside `EVENTS`.
9. **The event chat** gets its own screen and data. It borrows the one-to-one chat's look.

## Recording
- On build: a dated row in `brain/06-decisions.md` (By Veeraj).
- An update to `brain/05-screens.md`.
- A Cognee `remember` into `contechos`.
- One commit per part on `feat/prototype-2`.
