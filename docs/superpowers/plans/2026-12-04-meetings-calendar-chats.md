# Meetings calendar, pop-ups, chat invites and private chat: implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task by task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the following to the ConTech OS prototype:
- in-app meeting invites, with pop-up notifications on both sides;
- a Calendar page in the Events tab;
- a bell with an unread count on every screen that has a header;
- one shared Connect sheet (Connect, Message privately, Invite to chats) used everywhere;
- a chat picker;
- a private one-to-one chat.

**Architecture:**
- One new shared file, `js/social.js`, loaded after `js/app.js` and before the screens. It owns:
  - meeting state;
  - the notifications list;
  - the pop-up;
  - the sheets;
  - the `dm` screen.
- Screens call it. Meeting status lives in `Proto.state.meetings`, never in the DOM. Every view reads its status from there.

**Tech stack:** plain HTML, CSS and ES5 JS. No build step. Served at http://localhost:8410/prototype/.

**Spec:** `docs/superpowers/specs/2026-12-04-meetings-calendar-chats-design.md`

## Global constraints

- **Orange:** one orange element per page; the nav's + is part of the frame. The pop-up and its buttons, the bell count and the sheets add **no** orange. Their main buttons are navy.
- **Shape:** corners are 8 px for controls and 13 px for cards. Icons come from the pack, via `icon(name)`.
- **Copy:** sentence case. No emoji, no like or follower counts. Chat member counts are allowed.
- **Demo "today"** is `2026-12-02`, the live event's day.
- **Pop-ups:** at most one at a time. Each stays about 6 s, can be closed with an X, and never repeats within a session.
- **Nothing is really sent anywhere.**

## Review focus

1. **Two pop-ups due at once** (Diego accepts while Rosa's invite fires): the second waits until the first has gone.
2. **A pop-up due on the NFC screen or a sign-in screen** waits and shows on the next allowed screen.
3. **Declining Rosa, then opening the Calendar:** her meeting is gone, and the bell count does not go up again.
4. **Re-opening the chat picker:** the chats already invited to show as ticked, and unticking takes the invite back.
5. **Swiping right on a Discover card** still connects at once with no sheet. Only a tap on the round button opens the sheet.

## How to test

There is no test runner. Each task is checked in the browser pane (tab `tab-3`) with a JS assertion script that drives `Proto.go` and the DOM. PASS means every check returned true and the console has no errors. A screenshot confirms the look.

---

### Task 1 (Part 1): pop-up, notifications list, bell everywhere

**Files:**
- Create `js/social.js` and `css/social.css`.
- Modify:
  - `index.html`: link the CSS, and add the script after `js/app.js`;
  - `js/app.js`: `header()` puts the bell in the sub-screen bar too, and the bell shows `.bell-n` when unread is above 0;
  - `screens/core.js`: the `notifications` screen renders from `Proto.notes()` and clears unread when it opens.

**Produces:**
- `Proto.notes()` returns `Array<{id, title, meta, go, icon|photo, isNew, day:'Today'|'Yesterday'}>`, newest first. It is seeded with the 5 current notes. Two of them start `isNew`.
- `Proto.unread()` returns a number.
- `Proto.notify({id, title, meta, go, icon?, photo?, actions?:[{label, run}]})`:
  - adds the note (once per `id`);
  - queues the pop-up;
  - refreshes every `.bell-n`.
- **Pop-up DOM:** `#pop.pop` with these parts:
  - `.pop-face`;
  - `.pop-title`;
  - `.pop-meta`;
  - `.pop-acts` buttons;
  - `.pop-x`.
  Tapping the body goes to `go`. It is held back while the route matches `/^(nfc|login|signin|create-account|verify)/` and shows on the next route change.

**Steps:**
- [ ] Assert first, and confirm it fails today:
  - `#/event-meet`'s header has `.bell`;
  - `.bell-n` reads `2`;
  - after `Proto.go('notifications')` it is gone.
- [ ] Build `social.js` and `social.css`, and wire `header()`.
- [ ] Assert all of the following:
  - `Proto.notify({id:'t1', title:'Test'})` shows `#pop.show` and makes the bell read 3.
  - The same id again does not add a note.
  - Two notifies in a row show one pop-up, then the other.
  - Calling it on `#/nfc` shows nothing until `Proto.go('home')`.
- [ ] Commit: `feat(prototype): in-app pop-up notifications and a bell on every screen`.

### Task 2 (Part 2): Connect sheet, private chat, chat picker, wired everywhere

**Files:** modify these:
- `js/social.js` and `css/social.css`;
- `screens/eventmode.js`: the `data-connect` and `data-invite` handlers, and the row labels;
- `screens/core.js`: the match card's Connect;
- `screens/discover.js`: the person page's Connect;
- `screens/need.js`: a tap on `.sw-connect` opens the sheet; swiping right does not.

**Consumes:** `Proto.notify` (Task 1).

**Produces:**
- **The person shape:** `{key, name, role, company, photo?, live?:bool, connect:function}`. `connect` is what the old button did.
- `Proto.connectSheet(person)` opens a bottom sheet titled `Connect with <first name>`, with three rows:
  - **Connect:** runs `person.connect`;
  - **Message privately:** `Proto.openDm(person)`;
  - **Invite to chats:** `Proto.inviteSheet(person)`.
- `Proto.inviteSheet(person, {eventChat?: {id, name, members}})`:
  - Tick rows for `CHATS`. The event chat comes first and is pre-ticked when given.
  - "Already in" rows cannot be ticked.
  - The button reads `Invite to N chats` and is disabled at 0.
  - The result is stored in `Proto.state.chatInvites[person.key]`, an array of chat ids.
- `Proto.chatInvites(key)` returns an array.
- **`CHATS`** (ids, names and members exactly as in the spec):
  - `rail-mx` · Rail monitoring · Mexico · 412
  - `earth` · Earthworks & ground risk · 268
  - `smart-latam` · Smart sites · Latin America · 590
  - `pilots` · Pilots that end in contracts · 137
- `Proto.openDm(person)` stores `Proto.state.dmWith = person` and goes to `dm`.
- **The `dm` screen:**
  - a thread in `Proto.state.dms[key]`;
  - the empty line `Start the conversation with <first>`;
  - after the first message you send, a reply arrives in about 3 s: "Happy to talk. I am near the Café." (event guests) or "Happy to talk. When suits you?" (others).

**Steps:**
- [ ] Assert first, and confirm it fails:
  - In Event mode, a tap on Diego's Connect shows `.sheet` with 3 rows.
  - Invite shows 5 tick rows, with the event chat ticked.
- [ ] Build it and wire all four places. On event rows Invite reads `Invited · N` when N > 0.
- [ ] Assert all of the following:
  - Message privately goes to `#/dm`. Sending "hi" adds a bubble, and the reply arrives within 4 s.
  - Picking 2 chats and sending makes the row read `Invited · 2`.
  - Re-opening shows them ticked. Unticking both and sending makes it read `Invite`.
  - The match card's Connect opens the sheet, and its Connect row goes to `request-intro`.
  - On a Discover deck, tapping `.sw-connect` opens the sheet; dispatching the swipe-right path does not.
- [ ] Commit: `feat(prototype): connect sheet with private chat and chat invites, everywhere`.

### Task 3 (Part 3): in-app meetings and the Calendar page

**Files:**
- Modify `js/social.js`:
  - meetings state;
  - `Proto.askMeeting`;
  - Rosa's invite.
- Modify `screens/eventmode.js`:
  - Send in `event-meet` calls `Proto.askMeeting`;
  - the row's Meet label reads its status from meetings;
  - the first mount of `event-mode` calls `Proto.rosaLater()`.
- Modify `screens/events.js`: a Calendar button at the top of the `events` list, going to `calendar`.
- Create `screens/calendar.js`, and add calendar styles to `css/social.css`.
- Modify `index.html`: add the script.

**Consumes:** `Proto.notify` (Task 1). The invite objects from `invite()` in `eventmode.js` (`{day, iso, time, end, where, to, short, title}`).

**Produces:**
- `Proto.state.meetings` is an array of meetings with this shape:
  ```
  {id, with:{key,name,role,company,photo}, iso, time, end, where, event,
   dir:'out'|'in', status:'waiting'|'accepted'|'invited'|'declined'}
  ```
- `Proto.askMeeting(inv, eventKey)`:
  - adds `dir:'out'`, `status:'waiting'`;
  - after about 4 s sets it to `accepted` and calls `notify({id:'acc-'+id, title:'<First> accepted', meta:'<day> · <time> · <spot>', go:'calendar'})`.
- `Proto.meetingWith(key)` returns the newest meeting with that person that is not declined, or null.
- `Proto.rosaLater()`:
  - runs once per session; after about 8 s it adds Rosa `dir:'in'`, `status:'invited'`, 2026-12-02, 15:00, Café, Hall C;
  - its pop-up has the actions **Accept** (sets status to accepted) and **Decline** (sets status to declined).
- **The `calendar` screen** (tab `events`, back header "Calendar"):
  - A week strip of 7 days. Days with something on carry a dot. The selected day is stored in `Proto.state.calDay`, default `2026-12-02`.
  - `‹ ›` moves a week at a time.
  - A `Next: <d Mon>` link jumps to the next day with items.
  - The agenda for the selected day, in time order, holds two kinds of row:
    - events you are booked on, live at or hosting (from `Proto.evFind` / LIST with an ISO date), which go to `event-moment`;
    - meetings that are not declined. Invited rows carry Accept and Decline. Tapping a meeting row opens `meeting-view`.
  - An empty day reads "Nothing planned", with a link to `event-mode`.
- **`meeting-view`** shows:
  - who, when and where, with the status tag;
  - for `out` meetings, the Google / Outlook / .ics links (reusing `links()` and `ics()`, exposed as `Proto.calLinks(inv)` / `Proto.calIcs(inv)` from `eventmode.js`).

**Steps:**
- [ ] Assert first, and confirm it fails: `#/calendar` renders `.cal-week` with 7 days.
- [ ] Build it.
- [ ] Assert all of the following:
  - **Sending a meeting to Diego:**
    - the Calendar shows it as Waiting;
    - within 5 s it reads Accepted;
    - a pop-up titled "Diego accepted" appears;
    - the bell count goes up.
  - **Rosa's invite:**
    - after `Proto.rosaLater()` and about 8 s, a pop-up with Accept and Decline appears;
    - after Decline, the Calendar has no Rosa row;
    - calling `rosaLater()` again adds nothing.
  - **The Bajío event:** a meeting asked there appears when `Next` jumps to 18 Feb.
  - **Live event day:** 2 Dec lists the live event.
- [ ] Commit: `feat(prototype): in-app meetings, accept or decline, and a calendar page`.

### Task 4: Record

- [ ] Add rows to `brain/05-screens.md`: Calendar, meeting view, dm, the sheets, the bell.
- [ ] Add a dated row to `brain/06-decisions.md` (By Veeraj).
- [ ] Cognee `remember` into `contechos`.
- [ ] Commit: `docs(brain): meetings calendar, pop-ups, chat invites, private chat`.
