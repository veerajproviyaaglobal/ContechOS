# Meetings calendar, pop-up notifications, chat invites and private chat (design)

Date: 4 Dec 2026 · Decided by: Veeraj · Branch: `feat/prototype-2` · Prototype only (demo data, nothing is really sent)

## Why

At an event, people meet in short slots and plan them on the spot. Veeraj wants those meetings to live **inside ConTech OS**, not only in Google or Outlook. Arriving invites should pop up like phone notifications, so nobody misses one. He also wants:
- inviting someone to a group chat to mean **choosing which group chats**, not one fixed chat;
- Connect to also offer a **private one-to-one chat** straight away.

His words:
> the meet should also allow in app calender invite that should pop like notifications for event meets. The invite option should have a pop up of all the community chats from which the user can select and invite them. or directly invite them for a personal chat in the connect option

## Goals

1. **Meet sends an in-app meeting invite.** The existing Meet screen (day, time, place, then the Google / Outlook / .ics links) stays. Sending a request now also:
   - puts the meeting on the in-app **Calendar** as "Waiting";
   - after a short pause (about 4 seconds), shows a pop-up: "Diego accepted · Today 13:30 · Café". The meeting then turns "Accepted".
2. **Invites to you pop up too** (Veeraj chose "both sides", option C). Once per session, a little after you first open Event mode, a guest (Rosa Delgado) invites you to meet. The pop-up has **Accept** and **Decline**. Your choice updates the Calendar.
3. **A full Calendar page in the Events tab** (Veeraj's choice):
   - It opens from a Calendar button at the top of the Events list.
   - A row of days at the top. Today is picked; days with something on carry a small dot.
   - Under it, that day's agenda in time order:
     - events you are booked on, or live at;
     - meetings you asked for (Waiting / Accepted);
     - meetings asked of you (Invited, with Accept / Decline right on the row);
     - declined meetings are hidden.
   - Tapping a meeting opens its details: who, when, where, its status, and Add to Google / Outlook / .ics. That is the existing "Meeting asked" view, reused.
   - Tapping an event opens that event's moment page.
   - An empty day says "Nothing planned" and links to Event mode / Who to meet there.
4. **A Notifications bell on every screen of the app** (Veeraj's choice):
   - Top screens already have the bell. Inner screens (the ones with a back arrow) get the bell at the right of their header bar.
   - The bell shows a small **number of unread** notifications. Opening the Notifications page marks them read.
   - The pop-ups are added to the top of the Notifications page under "Today". Tapping one goes where the pop-up went.
5. **Invite opens a chat picker.**
   - Tapping Invite on any guest (list, map card, Who to meet there) opens a bottom sheet titled "Invite Diego to chats".
   - It lists the community chats as rows with a tick box: chat name, member count, one line on what it is about.
   - The event's own chat comes first and is ticked by default.
   - Each chat the person is already in shows "Already in" and cannot be ticked.
   - The button "Invite to N chats" stays off while nothing is ticked.
   - After sending, the guest's Invite button reads "Invited · 2" and a message confirms it.
   - Opening the sheet again shows the chats already invited to as ticked. Unticking and sending takes the invite back.
   - Demo chats:
     - **[event name] chat** (the event's own chat; ~86 people)
     - **Rail monitoring · Mexico** (412 members)
     - **Earthworks & ground risk** (268)
     - **Smart sites · Latin America** (590)
     - **Pilots that end in contracts** (137)
6. **Connect offers a private chat.**
   - Tapping Connect opens a small sheet with two choices:
     - **Connect.** At the live event it is the phone tap (goes to the NFC screen, as today). Before the event it sends a connection request (as today). If you are already connected, it says so.
     - **Message privately.** Opens a one-to-one chat with that guest. It looks like the existing private chat (the Maya conversation): their name in the header, an empty thread "Start the conversation with Diego", a message field.
   - Messages you send stay for the session. After your first message, a demo reply arrives a few seconds later ("Happy to talk. I am near the Café.").
   - The person's row then shows a small "Chat" link back to the thread.

7. **The same sheets everywhere in the app** (Veeraj, 4 Dec 2026: "Everywhere"). The Connect sheet and the chat picker are shared parts of the app, not just of Event mode. Connect today also sits:
   - on the match card (Maya Laurent, `core.js`, goes to request an introduction);
   - on the person page in Discover (`discover.js`);
   - on the Discover swipe cards (the round Connect button, `need.js`).
   In all of these, tapping Connect opens the same sheet, "Connect with Maya", with:
   - **Connect:** what that button does today (ask for an introduction or send a request; at a live event, the phone tap);
   - **Message privately:** opens the one-to-one chat;
   - **Invite to chats:** opens the chat picker. Outside events there is no separate Invite button, so this is the way in. On event guest rows Invite keeps its own button.

## Non-goals

- Nothing is really sent: no real calendars, emails, push notifications or chat server. Everything is demo data, kept for the session (`Proto.state`).
- No phone-level (system) notifications. The pop-up is drawn inside the app.
- No recurring meetings, time zones beyond the event's own, or meeting rooms booking.
- No group chat creation from the picker (only inviting to chats that exist).

## Anti-goals (a failure even if it works)

- **Breaking the brand** (`brain/04-brand.md`):
  - One orange element per page. The pop-up is **navy** with bone text. Its Accept button is bone on navy, not orange. The bell's number is navy on bone (or bone on navy), never orange.
  - Text on orange stays navy. No emoji, no like or follower counts. Member counts on chats are fine: they tell you the size of a room, not popularity.
- **Pop-ups that nag.** At most one at a time. Each stays about 6 seconds, can be swiped or closed with an X, and is never repeated in a session.
- **Losing what works today.** The Google / Outlook / .ics links, the event chat, NFC tap, the map and the band all keep working.

## Approaches considered

| | Where the in-app calendar lives | Trade-off |
|---|---|---|
| 1 | A "Your meetings" strip inside Event mode | Closest to where you meet, but only one event's meetings |
| 2 ✔ | **A full Calendar page in the Events tab** | One place for every event and meeting; more to build. **Picked by Veeraj** |
| 3 | Only in the Notifications list | Least work, but does not feel like a calendar |

Pop-up direction (who sees it): A your own reminders, B invites you receive, **C both ✔ (Veeraj)**.

## Decided (as Veeraj decided it)

- Option C: you see a guest accepting your request, and you receive an invite with Accept / Decline.
- A full Calendar page in the Events tab.
- A Notifications bell on every screen of the app.
- Invite → a pop-up of community chats to pick from.
- Connect → can open a private one-to-one chat directly.

## Left to the builder (Claude's calls, can be changed)

- Exact pop-up look: a rounded navy banner sliding down under the status area, with a face or calendar icon, a title, one meta line, and up to two buttons. It can also be tapped to open its target.
- Calendar days shown: the event week (Mon 30 Nov – Sun 6 Dec 2026 style strip, scrollable), "today" = the live event's day in the demo.
- Reminder pop-ups ("in 10 minutes") are **not** built: the demo has no real clock. They can come later.
- Shared code: one `Proto.notify(...)` in `js/app.js` for the pop-up and notifications list, and one sheet pattern reused by the Invite picker and the Connect choice (the Events filter sheet already exists and is the model).
- **Calendar reach:** it shows every event you are booked on, live at or hosting, and every meeting, on its own date. Meetings for Infra Week Bajío fall on 18–19 Feb 2027. The day strip starts on today's week. Arrows (or a swipe) move a week at a time. A "Next: 18 Feb" link jumps straight to the next day that has something on. Diego accepts after about 4 seconds whatever the event.
- **Bell placement:** on every screen with a header bar, both the top screens and the inner screens with a back arrow, Create included. Not on sign-in / onboarding screens or the full-screen NFC tap, which have no header bar.
- **Unread at start:** the two notifications already marked "New" count, so the bell starts at 2. The Notifications list moves into `Proto.state` so pop-ups can be added to it. Opening the page sets unread to 0.
- **Where pop-ups show:** one shared overlay in `js/app.js`, so a pop-up can arrive on any screen except sign-in / onboarding and the NFC tap. There it waits and shows on the next screen. Rosa's invite fires once per session, about 8 seconds after you first open Event mode.
- **Accepted later:** a meeting's status lives in shared state, not on the page. If Diego accepts after you have left the Meet screen, the Calendar, the guest row and that meeting's details all show "Accepted" when next opened.
- **The private chat is one shared screen** (`dm`), drawn with the existing chat styles. It is opened with the person's name, role and photo, so it works for event guests, Maya and swipe-card people alike. The existing Maya conversation stays as it is.
- **Swipe cards:** swiping right still connects at once, as today. Only a **tap** on the round Connect button opens the sheet. Choosing Connect in the sheet sends the card away as a swipe would. Message privately and Invite to chats leave the card where it is.
- **Shared code:** the sheets and the pop-up live in one new file, `js/social.js`, loaded before the screens. It offers `Proto.connectSheet(person)`, `Proto.inviteSheet(person)`, `Proto.notify(...)` and the `dm` screen.
- **Not changed:** the host's "Invite people" button on a hosted event. It means "tell people who fit about my event", a different thing.
