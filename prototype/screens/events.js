/* ConTech OS prototype: Events.
   Screens: events, event, event-checkin, event-people, event-state, meeting. REX moved to screens/rex.js (4 Dec 2026). Demo data only. */
(function () {
  'use strict';

  Proto.icons(
    '<symbol id="i-er-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></symbol>' +
    '<symbol id="i-er-video" viewBox="0 0 24 24"><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/></symbol>' +
    '<symbol id="i-er-upload" viewBox="0 0 24 24"><path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/></symbol>' +
    '<symbol id="i-er-file" viewBox="0 0 24 24"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></symbol>' +
    '<symbol id="i-er-x" viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></symbol>' +
    '<symbol id="i-er-calplus" viewBox="0 0 24 24"><path d="M8 2v4"/><path d="M16 2v4"/><path d="M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8"/><path d="M3 10h18"/><path d="M16 19h6"/><path d="M19 16v6"/></symbol>'
  );

  /* ---------- shared bits ---------- */

  var state = Proto.state.ev || (Proto.state.ev = { checkedIn: true, proposed: null });   /* in since 09:12: he met people at 10:15 and 11:42 */

  var EVENT = {
    name: 'ConTech Connect Mexico City',
    dates: '2 to 3 Dec 2026',
    place: 'Expo Santa Fe, Mexico City',
    about: 'Two days for the people who build and monitor rail and earthworks in Mexico. Bring a need, meet the companies with field proof for it.'
  };

  function icon(name) { return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }
  function img(name, alt) { return '<img alt="' + (alt || '') + '" src="' + Proto.photo(name) + '">'; }
  function page(cls, html) { return '<div class="app-body er ' + cls + '">' + html + '</div>'; }
  function sub(title, link) {
    return '<div class="sub-head"><h2>' + title + '</h2>' + (link || '') + '</div>';
  }
  /* ---------- the event moments (Veeraj, 4 Dec 2026; plan and audit in brain/12-events-plan.md) ----------
     The Events tab shows one event at the moment you are in it: before (get ready), during (check in, your plan,
     people here, met so far) or after (the recap: follow up, the people you did not meet).
     One demo clock: Wed 2 Dec 2026, 12:10, day 1 of ConTech Connect. */
  var NOW = 12 * 60 + 10;
  var EVENTS = {
    live: { name: 'ConTech Connect Mexico City', short: 'ConTech Connect', mon: 'Dec', day: '2', moment: 'live',
      dates: '2 to 3 Dec 2026', hours: '09:00 to 18:00 (CST)', place: 'Expo Santa Fe, Mexico City', photo: 'rail-site', alt: 'A railway construction site',
      organiser: 'Infra Mexico Network', counts: [['Attendees', '120'], ['Companies', '34'], ['Fit you', '2']],
      about: 'Two days for the people who build and monitor rail and earthworks in Mexico. Bring a need, meet the companies with field proof for it.' },
    bajio: { name: 'Infra Week Bajío', short: 'Infra Week Bajío', mon: 'Feb', day: '18', moment: 'soon', days: 78,
      dates: '18 to 19 Feb 2027', hours: '09:00 to 17:30 (CST)', place: 'Querétaro Centro de Congresos', photo: 'earth-golden', alt: 'Earthmoving at golden hour',
      organiser: 'Bajío Infrastructure Council', counts: [['Registered', '310'], ['Companies', '72'], ['Fit you', '2']],
      about: 'The region’s yearly meeting on roads, rail and logistics platforms. The agenda opens on 4 Feb.' },
    forum: { name: 'Rail Infrastructure Forum', short: 'Rail Infra Forum', mon: 'Nov', day: '18', moment: 'past', where: 'Rail Infrastructure Forum, Monterrey',
      dates: '18 Nov 2026', hours: '09:00 to 18:00 (CST)', place: 'Cintermex, Monterrey', photo: 'rail-machinery', alt: 'Track machinery on a railway',
      organiser: 'Rail Mexico', counts: [['Attended', '240'], ['You met', '2'], ['Not met', '1']],
      about: 'One day on track renewal and earthworks in the north of Mexico.' }
  };
  var STRIP = ['live', 'bajio', 'forum'];
  function sel() { return EVENTS[Proto.state.evSel] ? Proto.state.evSel : 'live'; }

  /* day 1 of the live event: the hall's agenda and your meetings in one list. saved = on your plan */
  var PLAN = [
    { id: 'doors', t: 540, title: 'Doors and check-in', where: 'Hall entrance' },
    { id: 'open', t: 570, title: 'Opening: the state of rail in Mexico', where: 'Main stage · 60 minutes' },
    { id: 'proof', t: 660, title: 'Field proof: earthworks monitoring on live corridors', where: 'Room B · 45 minutes' },
    { id: 'lunch', t: 780, title: 'Lunch: the rail operators’ table', where: 'Hall C · 60 minutes' },
    { id: 'geo', t: 870, title: 'Meet GeoTrack Systems', where: 'Innovation Hall, room B · Diego Ramos', meet: 'geotrack', face: 'surveyor' },
    { id: 'round', t: 960, title: 'Round table: who pays for a pilot', where: 'Main stage · 60 minutes' }
  ];
  var DAY2 = [
    { id: 'd2brief', t: 540, title: 'Site visit briefing', where: 'Hall entrance · 30 minutes' },
    { id: 'd2maya', t: 600, title: 'Intro call: railway monitoring', where: 'Video call · Maya Laurent', meet: 'maya', face: 'maya' },
    { id: 'd2show', t: 690, title: 'Pilot showcase: six weeks, one decision', where: 'Main stage · 45 minutes' },
    { id: 'd2close', t: 900, title: 'Closing and follow-ups', where: 'Main stage · 30 minutes' }
  ];
  function hhmm(t) { return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); }
  function until(t) { var m = t - NOW, h = Math.floor(m / 60); return 'in ' + (h ? h + ' h ' : '') + (m % 60 ? m % 60 + ' min' : '').trim(); }
  function nextUp() { return PLAN.filter(function (s) { return s.t > NOW; })[0]; }
  Proto.evNext = function () { var n = nextUp(); return n ? { time: hhmm(n.t), title: n.title, meet: n.meet } : null; };   /* Home's live card reads this */

  function photo(e) { return '<figure class="et-photo">' + img(e.photo, e.alt) + '</figure>'; }
  function dot() { return '<span class="live-dot" aria-hidden="true"></span>'; }
  function face(photo, name) { return '<span class="avatar">' + (photo ? img(photo, name || '') : (name || '').split(' ').map(function (w) { return w[0]; }).join('')) + '</span>'; }

  /* the agenda: the event's own list, plain. Your meeting is tagged; a thin line marks now */
  function agendaRow(s) {
    return '<li class="et-row' + (s.meet ? ' meet' : '') + '">' +
      '<span class="et-t">' + hhmm(s.t) + '</span>' +
      (s.meet
        ? '<a class="et-what" href="#/meeting" data-go="meeting" data-meet="' + s.meet + '"><span class="label">Your meeting</span><span class="et-title">' + s.title + '</span><span class="cap">' + s.where + '</span></a>' + face(s.face)
        : '<span class="et-what"><span class="et-title">' + s.title + '</span><span class="cap">' + s.where + '</span></span><span></span>') +
      '</li>';
  }
  function agenda(list, withNow) {
    var html = '', nowDone = !withNow;
    list.forEach(function (s) {
      if (!nowDone && s.t > NOW) { html += '<li class="et-now" aria-label="Now, ' + hhmm(NOW) + '"><span class="et-t">' + hhmm(NOW) + '</span><span class="et-now-line"><span class="label">Now</span></span></li>'; nowDone = true; }
      html += agendaRow(s);
    });
    return '<ol class="et-plan">' + html + '</ol>';
  }

  function rowLink(go, title, sub, extra) {
    return '<a class="et-link" href="#/' + go + '" data-go="' + go + '"' + (extra || '') + '><span><span class="et-title">' + title + '</span>' + (sub ? '<span class="cap">' + sub + '</span>' : '') + '</span>' + icon('chevron') + '</a>';
  }

  /* ---------- the moments ---------- */
  function liveView(e) {
    var n = nextUp(), met = Proto.contacts ? Proto.contacts.at(EVENTS.live.name) : [], here = Proto.deck ? Proto.deck.left('event') : [];
    var block = state.checkedIn
      ? '<div class="et-block">' +
          '<p class="et-in">' + icon('check') + '<span>Checked in 09:12</span><a href="#/event-checkin" data-go="event-checkin">Your pass' + icon('chevron') + '</a></p>' +
          (n ? '<a class="et-next" href="#/' + (n.meet ? 'meeting' : 'event') + '" data-go="' + (n.meet ? 'meeting' : 'event') + '"' + (n.meet ? ' data-meet="' + n.meet + '"' : '') + '>' +
            '<span class="label">Next · ' + until(n.t) + '</span>' +
            '<span class="et-next-row"><span class="disp et-next-t">' + hhmm(n.t) + '</span><span class="et-what"><span class="et-title">' + n.title + '</span><span class="cap">' + n.where + '</span></span></span></a>'
            : '<p class="et-next"><span class="label">That was the last session today</span></p>') +
          '<button class="btn btn-primary" type="button" data-go="nfc">' + icon('qr') + 'Exchange contacts</button>' +
        '</div>'
      : '<div class="et-block">' +
          '<p class="et-title">You are not checked in</p>' +
          '<p class="cap">Show your pass at the door, or check in yourself if there is no staff.</p>' +
          '<button class="btn btn-primary" type="button" data-go="event-checkin">' + icon('qr') + 'Check in</button>' +
        '</div>';
    return photo(e) + '<h1 class="disp et-h1">' + e.short.replace(' ', '<br>') + '</h1>' +
      '<p class="et-sub">' + dot() + '<span>Live · Day 1 of 2 · ' + e.place + '</span></p>' + block +
      '<div class="sub-head"><h2>Agenda today</h2><span class="cap et-off">' + icon('check') + 'Works offline</span></div>' +
      agenda(PLAN, true) +
      '<div class="sub-head"><h2>People here for you <span class="count">' + here.length + '</span></h2></div>' +
      (here.length
        ? '<a class="et-people" href="#/event-people" data-go="event-people" data-evdeck="event"><span class="et-faces">' +
            here.map(function (k) { var f = Proto.FITS[k]; return face(f.photo, f.name); }).join('') + '</span>' +
            '<span class="et-what"><span class="et-title">' + here.length + (here.length > 1 ? ' people here fit' : ' person here fits') + ' your needs</span><span class="cap">Swipe to ask for a meeting today</span></span>' + icon('chevron') + '</a>'
        : '<p class="cap et-empty">You have reviewed everyone here who fits your needs.</p>') +
      '<div class="sub-head"><h2>People you met <span class="count">' + met.length + '</span></h2><a href="#/connections" data-go="connections">All contacts</a></div>' +
      '<div class="et-met">' + met.map(function (c) {
        return '<button class="et-person" type="button" data-contact="' + c.key + '">' + face(c.p.photo, c.p.name) +
          '<span class="et-what"><span class="et-title">' + c.p.name + '</span><span class="cap">' + c.p.company + ' · ' + c.p.when.replace('Today, ', '') + ' · ' + c.p.how + '</span>' +
          (c.p.note ? '<span class="et-note">' + c.p.note + '</span>' : '<span class="et-note et-note-add">Add a note while you remember</span>') + '</span>' + icon('chevron') + '</button>';
      }).join('') + '</div>' +
      '<div class="et-more">' + rowLink('event', 'Event info and full agenda', e.organiser + ' · ' + e.dates) + '</div>';
  }

  function soonView(e) {
    var who = Proto.deck ? Proto.deck.left('bajio').length : 0;
    return photo(e) + '<h1 class="disp et-h1">In ' + e.days + '<br>days.</h1>' +
      '<p class="et-sub"><span>' + e.dates + ' · ' + e.place + '</span></p>' +
      '<div class="et-block">' +
        '<p class="label">Get ready</p>' +
        '<p class="et-title">' + (who ? who + ' people going fit your needs' : 'You have reviewed everyone going') + '</p>' +
        '<p class="cap">Ask now, and your meetings are booked before the doors open.</p>' +
        '<button class="btn btn-primary" type="button" data-go="event-guests" data-guests="bajio">' + icon('users') + 'Who to meet there</button>' +
      '</div>' +
      '<div class="et-more">' +
        rowLink('event-checkin', 'Your pass', 'Registered · saved for offline') +
        rowLink('event', 'Event info', 'Agenda opens 4 Feb · ' + e.organiser) +
      '</div>';
  }

  function pastView(e) {
    var met = Proto.contacts ? Proto.contacts.at(e.where) : [], followed = Proto.state.followed || (Proto.state.followed = {}),
      notMet = Proto.deck ? Proto.deck.left('forum').length : 0, waiting = met.filter(function (c) { return !followed[c.key]; }).length;
    var VERB = { lucia: ['Follow up', 'No message yet'], sofia: ['Answer', 'She asked to meet'] };
    return photo(e) + '<h1 class="disp et-h1">' + met.length + ' people<br>met.</h1>' +
      '<p class="et-sub"><span>' + e.short + ' · ' + e.dates + ' · Monterrey</span></p>' +
      '<div class="et-block">' +
        '<p class="et-title">' + (waiting ? waiting + ' follow-up' + (waiting > 1 ? 's' : '') + ' waiting' : 'Everyone followed up') + '</p>' +
        '<p class="cap">Two weeks on. Write while they still remember the conversation.</p>' +
        '<div class="et-follow">' + met.map(function (c, i) {
          var v = VERB[c.key] || ['Follow up', ''], done = followed[c.key];
          return '<div class="et-frow">' + face(c.p.photo, c.p.name) +
            '<button class="et-what" type="button" data-contact="' + c.key + '"><span class="et-title">' + c.p.name + '</span><span class="cap">' + (done ? 'Followed up' : v[1]) + ' · ' + c.p.company + '</span></button>' +
            (done ? '<span class="et-done">' + icon('check') + '</span>'
              : '<button class="move-do' + (i === 0 ? ' on' : '') + '" type="button" data-follow="' + c.key + '">' + v[0] + '</button>') + '</div>';
        }).join('') + '</div>' +
      '</div>' +
      '<div class="et-more">' +
        (notMet ? rowLink('event-people', notMet + ' ' + (notMet > 1 ? 'people' : 'person') + ' you did not meet', (notMet > 1 ? 'They fit' : 'Fits') + ' your needs. Swipe to ask for an introduction', ' data-evdeck="forum"') : '') +
        rowLink('profile-edit', 'Complete your profile', 'Unlocks more matches from this event') +
        rowLink('event', 'Event info', e.organiser) +
      '</div>';
  }

  /* ---------- every event by status: the Events tab (Veeraj, 4 Dec 2026; docs/superpowers/specs/2026-12-04-events-booking-design.md) ----------
     The three events above keep their moment views (event-moment). The list adds events you can book, the ones you host,
     and a cancelled one. t = days from the demo clock (2 Dec 2026), for the date filter. */
  var LIST = [
    { id: 'live', status: 'live', type: 'Conference', country: 'Mexico', t: 0, when: 'Wed 2 Dec', city: 'Mexico City', price: 'Free' },
    { id: 'bajio', status: 'booked', type: 'Conference', country: 'Mexico', t: 78, when: 'Thu 18 Feb', city: 'Querétaro', price: 'Free' },
    { id: 'forum', status: 'past', type: 'Conference', country: 'Mexico', t: -14, when: 'Wed 18 Nov', city: 'Monterrey', price: 'Free' },
    { id: 'guad', status: 'cancelled', name: 'Pilot Day Guadalajara', short: 'Pilot Day', mon: 'Jan', day: '20', type: 'Site visit', country: 'Mexico', t: 49,
      when: 'Wed 20 Jan', city: 'Guadalajara', place: 'Guadalajara, Mexico', photo: 'earth-excavator', alt: 'An excavator on an earthworks site', price: 'Free' },
    { id: 'bogota', status: 'upcoming', name: 'Earthworks Field Day', short: 'Earthworks Field Day', mon: 'Dec', day: '16', type: 'Site visit', country: 'Colombia', t: 14,
      when: 'Wed 16 Dec', dates: '16 Dec 2026', hours: '08:00 to 14:00 (COT)', city: 'Bogotá', place: 'Autopista Norte works, Bogotá', photo: 'earth-sunset', alt: 'Earthworks at sunset',
      organiser: 'Colombia Infra Network', price: 'Free', going: 46, places: 60,
      about: 'A morning on a live earthworks site: how the contractor monitors settlement, and what they would change. Lunch with the site team.' },
    { id: 'monterrey', status: 'upcoming', name: 'Rail Contractors Meet-up', short: 'Rail Meet-up', mon: 'Feb', day: '5', type: 'Meet-up', country: 'Mexico', t: 65,
      when: 'Fri 5 Feb', dates: '5 Feb 2027', hours: '18:00 to 21:00 (CST)', city: 'Monterrey', place: 'Distrito Tec, Monterrey', photo: 'rail-man', alt: 'A rail worker on the track',
      organiser: 'Rail Mexico', price: 'Invoice from the organiser', going: 38, places: 80,
      about: 'An evening for the contractors on the northern lines. Short talks, then tables by topic: track, earthworks, signalling.' },
    { id: 'lima', status: 'upcoming', name: 'Andes Rail Summit', short: 'Andes Rail Summit', mon: 'Mar', day: '11', type: 'Conference', country: 'Peru', t: 99,
      when: 'Thu 11 Mar', dates: '11 to 12 Mar 2027', hours: '09:00 to 18:00 (PET)', city: 'Lima', place: 'Centro de Convenciones de Lima', photo: 'rail-telehandler', alt: 'A telehandler on a rail site',
      organiser: 'Peru Rail Forum', price: 'Free', going: 210, places: 400,
      about: 'Two days on the new Andean lines: who builds them, who monitors them, and the pilots planned for 2027.' },
    { id: 'santiago', status: 'upcoming', name: 'Monitoring Workshop', short: 'Monitoring Workshop', mon: 'Apr', day: '9', type: 'Workshop', country: 'Chile', t: 128,
      when: 'Fri 9 Apr', dates: '9 Apr 2027', hours: '09:30 to 16:00 (CLT)', city: 'Santiago', place: 'Universidad de Chile, Santiago', photo: 'earth-silhouette', alt: 'A worker on an earthworks bank',
      organiser: 'Chile Mining & Infra', price: 'Free', going: 24, places: 30,
      about: 'A hands-on day with sensors, drones and survey data. Small group: bring one problem from your own site.' }
  ];
  var TYPES = ['Conference', 'Site visit', 'Workshop', 'Meet-up'], COUNTRIES = ['Mexico', 'Colombia', 'Peru', 'Chile'];
  var WHEN = [['month', 'This month', 29], ['three', 'Next 3 months', 90], ['any', 'Any time', 9999]];
  var TABS = [['booked', 'Booked'], ['upcoming', 'Upcoming'], ['hosting', 'Hosting'], ['past', 'Past']];

  function booked() { return Proto.state.evBooked || (Proto.state.evBooked = {}); }
  function hosted() {
    return (Proto.state.hosted || []).map(function (h) {
      return { id: h.id, status: 'hosting', name: h.name, short: h.name, type: 'Meet-up', when: h.when, city: h.where, place: h.where,
        dates: h.when, hours: 'To be set', photo: 'rail-workers', alt: 'Rail workers on site', organiser: 'You · MetroBuild', price: 'Free',
        going: 0, places: +h.places || 50, about: 'For ' + h.who.toLowerCase() + '. Hosted by you.' };
    });
  }
  /* one record per event, whatever table it lives in: the list's own fields, filled from EVENTS for the three moment events */
  function full(r) { var e = EVENTS[r.id]; return e ? Object.assign({}, e, r) : r; }
  function all() { return LIST.map(full).concat(hosted()); }
  function statusOf(e) { return e.status === 'upcoming' && booked()[e.id] ? 'booked' : e.status; }
  Proto.evFind = function (id) { return all().filter(function (e) { return e.id === id; })[0] || null; };
  Proto.evStatus = function (id) { var e = Proto.evFind(id); return e ? statusOf(e) : null; };
  Proto.evBook = function (id, seats) { booked()[id] = seats || 1; };

  function inTab(tab) {
    return all().filter(function (e) {
      var s = statusOf(e);
      return tab === 'booked' ? (s === 'live' || s === 'booked') : tab === 'past' ? (s === 'past' || s === 'cancelled') : s === tab;
    });
  }
  function filterOf() { return Proto.state.evFilter || (Proto.state.evFilter = { types: [], country: '', when: 'any' }); }
  function filterCount() { var f = filterOf(); return f.types.length + (f.country ? 1 : 0) + (f.when !== 'any' ? 1 : 0); }
  function matches(e) {
    var q = (Proto.state.evQuery || '').trim().toLowerCase(), f = filterOf(), lim = WHEN.filter(function (w) { return w[0] === f.when; })[0][2];
    if (q && (e.name + ' ' + e.city + ' ' + e.country + ' ' + e.type).toLowerCase().indexOf(q) < 0) return false;
    if (f.types.length && f.types.indexOf(e.type) < 0) return false;
    if (f.country && e.country !== f.country) return false;
    return e.t <= lim;
  }

  var TAG = { live: 'Live', booked: 'Booked', hosting: 'Hosting', past: 'Attended', cancelled: 'Cancelled' };
  function card(e) {
    var s = statusOf(e), tag = s === 'upcoming' ? (e.price === 'Free' ? 'Free' : 'Invoice') : TAG[s];
    return '<button class="el-card' + (s === 'cancelled' ? ' el-off' : '') + '" type="button" data-open="' + e.id + '">' +
      '<span class="el-photo">' + img(e.photo, e.alt) + '</span>' +
      '<span class="el-text"><span class="label">' + e.when + ' · ' + e.type + '</span>' +
        '<span class="el-name">' + e.name + '</span>' +
        '<span class="cap el-where">' + icon('pin') + e.city + (s === 'upcoming' && e.going ? ' · ' + e.going + ' going' : '') + '</span></span>' +
      '<span class="el-tag el-' + s + '">' + (s === 'live' ? dot() : '') + tag + '</span></button>';
  }
  function liveCard() {
    var e = full(LIST[0]);
    return '<section class="el-now" aria-label="Live now">' +
      '<button class="el-live-top" type="button" data-open="live"><span class="el-photo">' + img(e.photo, e.alt) + '</span>' +
        '<span class="el-text"><span class="label el-live-l">' + dot() + 'Live now · Day 1 of 2</span><span class="el-name">' + e.name + '</span>' +
        '<span class="cap">' + e.place + '</span></span>' + icon('chevron') + '</button>' +
      '<button class="btn btn-primary" type="button" data-go="event-mode">' + icon('users') + 'Event mode</button></section>';
  }
  function tabsHtml(on) {
    return '<div class="chips el-tabs" role="group" aria-label="Your events">' + TABS.map(function (t) {
      var n = t[0] === 'upcoming' ? inTab('upcoming').filter(matches).length : inTab(t[0]).length;
      return '<button class="chip" type="button" data-evtab="' + t[0] + '" aria-pressed="' + (t[0] === on) + '">' + t[1] +
        (n ? ' <span class="el-n">' + n + '</span>' : '') + '</button>';
    }).join('') + '</div>';
  }
  function listHtml(tab) {
    var list = inTab(tab);
    if (tab === 'upcoming') list = list.filter(matches);
    if (tab === 'past') list.sort(function (a, b) { return b.t - a.t; }); else list.sort(function (a, b) { return a.t - b.t; });
    if (list.length) return list.map(card).join('');
    if (tab === 'upcoming') return '<div class="el-empty"><p class="et-title">No events match</p><p class="cap">Try other words, or clear the filters.</p>' +
      '<button class="go" type="button" data-clear>Clear search and filters</button></div>';
    if (tab === 'hosting') return '<div class="el-empty"><p class="et-title">You are not hosting yet</p><p class="cap">A site visit, a meet-up or a talk. We invite the people it fits.</p>' +
      '<a class="go" href="#/create-event" data-go="create-event">' + icon('plus') + 'Create an event</a></div>';
    return '<div class="el-empty"><p class="cap">Nothing here yet.</p></div>';
  }
  function searchHtml() {
    var n = filterCount();
    return '<div class="el-search"><label class="el-field">' + icon('search') +
      '<input type="search" placeholder="Search events, cities, types" aria-label="Search events" value="' + (Proto.state.evQuery || '').replace(/"/g, '&quot;') + '"></label>' +
      '<button class="el-filter" type="button" data-filter aria-label="Filter' + (n ? ', ' + n + ' on' : '') + '">' + icon('nx-sliders') + (n ? '<span class="el-badge">' + n + '</span>' : '') + '</button></div>';
  }
  function bodyHtml(tab) { return (tab === 'upcoming' ? searchHtml() : '') + '<div class="el-list" aria-live="polite">' + listHtml(tab) + '</div>'; }

  /* the filter sheet: type, country, when. Apply runs it; Reset clears it */
  function sheetHtml() {
    var f = filterOf();
    function chip(group, v, label, on) { return '<button class="chip" type="button" data-f="' + group + '" data-v="' + v + '" aria-pressed="' + on + '">' + label + '</button>'; }
    return '<div class="el-scrim" data-close></div><div class="el-sheet" role="dialog" aria-modal="true" aria-label="Filter events">' +
      '<div class="el-sheet-head"><h2 class="et-title">Filter</h2><button class="el-x" type="button" data-close aria-label="Close">' + icon('x') + '</button></div>' +
      '<p class="label">Type</p><div class="chips el-chips" data-multi>' + TYPES.map(function (t) { return chip('type', t, t, f.types.indexOf(t) > -1); }).join('') + '</div>' +
      '<p class="label">Country</p><div class="chips el-chips" data-multi>' + COUNTRIES.map(function (c) { return chip('country', c, c, f.country === c); }).join('') + '</div>' +
      '<p class="label">When</p><div class="chips el-chips" data-multi>' + WHEN.map(function (w) { return chip('when', w[0], w[1], f.when === w[0]); }).join('') + '</div>' +
      '<div class="er-actions"><button class="btn btn-secondary" type="button" data-reset>Reset</button><button class="btn btn-dark" type="button" data-apply>Apply</button></div></div>';
  }

  Proto.screen('events', {
    tab: 'events',
    render: function () {
      var tab = Proto.state.evTab || 'booked';
      return page('el-home', Proto.header({}) + '<div class="el-top"><h1 class="disp el-h1">Events</h1>' +
        '<button class="el-cal" type="button" data-go="calendar">' + icon('calendar') + 'Calendar</button></div>' + liveCard() + tabsHtml(tab) +
        '<div class="el-body">' + bodyHtml(tab) + '</div>');
    },
    mount: function (root) {
      var box = root.querySelector('.el-body');
      function tab() { return Proto.state.evTab || 'booked'; }
      function counts() { var t = root.querySelector('.el-tabs'); t.outerHTML = tabsHtml(tab()); }
      function refresh(all) {
        if (all) { box.innerHTML = bodyHtml(tab()); wire(); }
        else box.querySelector('.el-list').innerHTML = listHtml(tab());
        counts();
      }
      function wire() {
        var q = box.querySelector('input[type="search"]');
        if (q) q.addEventListener('input', function () { Proto.state.evQuery = q.value; refresh(false); });
      }
      var sheet = null, draft = null;
      function openSheet() {
        draft = JSON.parse(JSON.stringify(filterOf()));
        sheet = document.createElement('div'); sheet.className = 'el-sheet-wrap'; sheet.innerHTML = sheetHtml();
        root.appendChild(sheet);
        sheet.addEventListener('click', function (e) {
          var c = e.target.closest('[data-f]');
          if (c) {
            var g = c.getAttribute('data-f'), v = c.getAttribute('data-v');
            if (g === 'type') { var i = draft.types.indexOf(v); if (i > -1) draft.types.splice(i, 1); else draft.types.push(v); }
            else if (g === 'country') draft.country = draft.country === v ? '' : v;
            else draft.when = v;
            sheet.querySelectorAll('[data-f]').forEach(function (b) {
              var gg = b.getAttribute('data-f'), vv = b.getAttribute('data-v');
              b.setAttribute('aria-pressed', String(gg === 'type' ? draft.types.indexOf(vv) > -1 : gg === 'country' ? draft.country === vv : draft.when === vv));
            });
            return;
          }
          if (e.target.closest('[data-reset]')) { draft = { types: [], country: '', when: 'any' }; Proto.state.evFilter = draft; closeSheet(); return; }
          if (e.target.closest('[data-apply]')) { Proto.state.evFilter = draft; closeSheet(); return; }
          if (e.target.closest('[data-close]')) { sheet.remove(); sheet = null; }
        });
      }
      function closeSheet() { sheet.remove(); sheet = null; refresh(true); }

      wire();
      root.addEventListener('click', function (ev) {
        var t = ev.target.closest('[data-evtab]');
        if (t) { Proto.state.evTab = t.getAttribute('data-evtab'); refresh(true); return; }
        if (ev.target.closest('[data-filter]')) { openSheet(); return; }
        if (ev.target.closest('[data-clear]')) { Proto.state.evQuery = ''; Proto.state.evFilter = null; refresh(true); return; }
        var o = ev.target.closest('[data-open]');
        if (!o) return;
        var id = o.getAttribute('data-open'), e = Proto.evFind(id), s = statusOf(e);
        if (EVENTS[id]) { Proto.state.evSel = id; Proto.go('event-moment'); }
        else if (s === 'cancelled') Proto.go('event-state-cancelled');
        else { Proto.state.evOpen = id; Proto.go('event-page'); }
      });
      return function () { if (sheet) sheet.remove(); };
    }
  });

  /* ---------- event-moment: one event at the moment you are in it (before, during, after) ---------- */
  Proto.screen('event-moment', {
    tab: 'events',
    render: function () {
      var k = sel(), e = EVENTS[k];
      return page('et-home', Proto.header({ back: true, title: e.short }) +
        '<div class="et-moment">' + (e.moment === 'live' ? liveView(e) : e.moment === 'soon' ? soonView(e) : pastView(e)) + '</div>');
    },
    mount: function (root) {
      root.addEventListener('click', function (ev) {
        var dk = ev.target.closest('[data-evdeck]');
        if (dk) Proto.state.evDeck = dk.getAttribute('data-evdeck');
        var gs = ev.target.closest('[data-guests]');
        if (gs) Proto.state.guestsOf = gs.getAttribute('data-guests');
        var c = ev.target.closest('[data-contact]');
        if (c) { Proto.contacts.open(c.getAttribute('data-contact')); return; }
        var f = ev.target.closest('[data-follow]');
        if (f) {
          var key = f.getAttribute('data-follow');
          if (key === 'sofia') { Proto.state.fit = 'sofia'; Proto.go('fit'); return; }
          Proto.state.followed[key] = true;
          Proto.toast('Follow-up sent to ' + f.closest('.et-frow').querySelector('.et-title').textContent.split(' ')[0] + '. It lands in your messages.');
          root.querySelector('.et-moment').innerHTML = pastView(EVENTS.forum);
        }
      });
    }
  });
  Proto.screen('event-recap', { tab: 'events', render: function () { Proto.state.evSel = 'forum'; return Proto.screens['event-moment'].render(); }, mount: function (r) { return Proto.screens['event-moment'].mount(r); } });
  Proto.screen('event-soon', { tab: 'events', render: function () { Proto.state.evSel = 'bajio'; return Proto.screens['event-moment'].render(); }, mount: function (r) { return Proto.screens['event-moment'].mount(r); } });
  /* ---------- booking: an event you can join, or one you host (Veeraj, 4 Dec 2026) ----------
     event-page → event-book (places) → event-details (you) → event-review → event-booked → event-ticket.
     No payment in the prototype: free events say Free, the others say the organiser invoices you. */
  var GOING = ['woman-red', 'rail-man', 'woman-white', 'surveyor', 'woman-plan'];
  function openEv() { return Proto.evFind(Proto.state.evOpen) || Proto.evFind('lima'); }
  function seats() { return Proto.state.evSeats || 1; }
  function mini(e) {
    return '<div class="el-card el-mini"><span class="el-photo">' + img(e.photo, e.alt) + '</span>' +
      '<span class="el-text"><span class="label">' + e.when + ' · ' + e.type + '</span><span class="el-name">' + e.name + '</span>' +
      '<span class="cap el-where">' + icon('pin') + e.place + '</span></span><span></span></div>';
  }
  function steps(n) {
    return '<p class="label el-step">Step ' + n + ' of 3</p><span class="el-steps" aria-hidden="true">' +
      [1, 2, 3].map(function (i) { return '<i class="' + (i <= n ? 'on' : '') + '"></i>'; }).join('') + '</span>';
  }

  Proto.screen('event-page', {
    tab: 'events',
    render: function () {
      var e = openEv(), s = statusOf(e), host = s === 'hosting', n = booked()[e.id];
      var faces = host ? '' : '<div class="el-going"><span class="et-faces">' + GOING.slice(0, 4).map(function (p) { return face(p, ''); }).join('') + '</span>' +
        '<span class="et-what"><span class="et-title">' + e.going + ' going</span><span class="cap">' + (e.places - e.going) + ' places left · 3 fit your needs</span></span></div>';
      var action = host
        ? '<dl class="er-facts er-facts-3"><div><dt class="label">Booked</dt><dd class="data">0 of ' + e.places + '</dd></div><div><dt class="label">Invited</dt><dd class="data">24</dd></div><div><dt class="label">Fit it</dt><dd class="data">9</dd></div></dl>' +
          '<div class="er-actions"><button class="btn btn-secondary" type="button" data-toast="Editing comes in the real app.">Edit event</button>' +
          '<button class="btn btn-primary" type="button" data-toast="Invites sent to the 9 people it fits.">' + icon('users') + 'Invite people</button></div>'
        : n
          ? '<p class="el-booked">' + icon('check') + '<span>You are booked · ' + n + (n > 1 ? ' places' : ' place') + '</span></p>' +
            '<div class="er-actions"><button class="btn btn-primary" type="button" data-go="event-ticket">' + icon('qr') + 'View your ticket</button></div>'
          : '<div class="er-actions"><button class="btn btn-primary" type="button" data-go="event-book">Book a place' + icon('arrow') + '</button></div>';
      return page('ev-detail el-detail',
        Proto.header({ back: true, title: host ? 'Your event' : 'Event' }) +
        '<figure class="er-bleed">' + img(e.photo, e.alt) + '</figure>' +
        '<p class="label er-eyebrow">' + (host ? 'Hosting · live' : e.type + ' · ' + e.price) + '</p>' +
        '<h2 class="er-title">' + e.name + '</h2>' +
        '<dl class="er-facts">' +
          '<div><dt class="label">Date</dt><dd class="data">' + e.dates + '</dd></div>' +
          '<div><dt class="label">Hours</dt><dd class="data">' + e.hours + '</dd></div>' +
          '<div class="wide"><dt class="label">Place</dt><dd class="data er-ico">' + icon('pin') + e.place + '</dd></div>' +
        '</dl>' +
        (host ? '' : '<button class="el-org" type="button" data-go="organiser"><span class="avatar el-org-mark">' + e.organiser.split(' ').map(function (w) { return w[0]; }).slice(0, 2).join('') + '</span>' +
          '<span class="et-what"><span class="label">Organiser</span><span class="et-title">' + e.organiser + '</span></span>' + icon('chevron') + '</button>') +
        action +
        sub('About') + '<p class="er-text">' + e.about + '</p>' +
        (faces ? sub('Who is going') + faces : '') +
        sub('Venue') +
        '<button class="el-maptile" type="button" data-go="event-map" aria-label="Open the map">' + mapSvg(false) +
          '<span class="el-maptile-l">' + icon('pin') + e.place + '</span></button>'
      );
    },
    mount: function (root) {
      root.addEventListener('click', function (ev) { var t = ev.target.closest('[data-toast]'); if (t) Proto.toast(t.getAttribute('data-toast')); });
    }
  });

  Proto.screen('event-book', {
    tab: null,
    render: function () {
      var e = openEv();
      return page('el-flow', Proto.header({ back: true, title: 'Book a place' }) + steps(1) + mini(e) +
        '<p class="label el-q">How many places?</p>' +
        '<div class="el-count"><button class="el-pm" type="button" data-n="-1" aria-label="One less">' + icon('minus') + '</button>' +
          '<span class="disp el-num" aria-live="polite">' + seats() + '</span>' +
          '<button class="el-pm" type="button" data-n="1" aria-label="One more">' + icon('plus') + '</button></div>' +
        '<p class="cap el-note">Up to 4 per booking, for you and your team. ' + (e.price === 'Free' ? 'Free.' : 'The organiser invoices your company.') + '</p>' +
        '<div class="el-end"><button class="btn btn-primary" type="button" data-go="event-details">Continue' + icon('arrow') + '</button></div>');
    },
    mount: function (root) {
      Proto.state.evSeats = seats();
      root.addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-n]');
        if (!b) return;
        Proto.state.evSeats = Math.max(1, Math.min(4, seats() + +b.getAttribute('data-n')));
        root.querySelector('.el-num').textContent = seats();
        root.querySelector('[data-n="-1"]').disabled = seats() === 1;
        root.querySelector('[data-n="1"]').disabled = seats() === 4;
      });
      root.querySelector('[data-n="-1"]').disabled = seats() === 1;
    }
  });

  var ME = { name: 'John Carter', role: 'Project director', company: 'MetroBuild', email: 'john.carter@metrobuild.example' };
  Proto.screen('event-details', {
    tab: null,
    render: function () {
      var me = Proto.state.evMe || ME;
      function field(k, label, type) {
        return '<div class="field el-f"><label for="el-' + k + '">' + label + '</label><input id="el-' + k + '" type="' + (type || 'text') + '" value="' + me[k] + '" data-k="' + k + '"></div>';
      }
      return page('el-flow', Proto.header({ back: true, title: 'Your details' }) + steps(2) +
        '<p class="cap el-note">From your profile. The organiser sees these on the guest list.</p>' +
        field('name', 'Full name') + field('role', 'Role') + field('company', 'Company') + field('email', 'Work email', 'email') +
        '<label class="el-tick"><input type="checkbox" data-terms><span>I agree to the event terms and to share these details with the organiser.</span></label>' +
        '<div class="el-end"><button class="btn btn-primary" type="button" data-next disabled>Continue' + icon('arrow') + '</button></div>');
    },
    mount: function (root) {
      var next = root.querySelector('[data-next]'), tick = root.querySelector('[data-terms]');
      function ok() { var full = [].every.call(root.querySelectorAll('[data-k]'), function (i) { return i.value.trim(); }); next.disabled = !(tick.checked && full); }
      root.addEventListener('input', ok); tick.addEventListener('change', ok);
      next.addEventListener('click', function () {
        var me = {}; root.querySelectorAll('[data-k]').forEach(function (i) { me[i.getAttribute('data-k')] = i.value.trim(); });
        Proto.state.evMe = me; Proto.go('event-review');
      });
    }
  });

  Proto.screen('event-review', {
    tab: null,
    render: function () {
      var e = openEv(), me = Proto.state.evMe || ME, n = seats();
      function row(l, v) { return '<div><dt class="label">' + l + '</dt><dd class="data">' + v + '</dd></div>'; }
      return page('el-flow', Proto.header({ back: true, title: 'Check and book' }) + steps(3) + mini(e) +
        '<dl class="er-facts">' + row('Date', e.dates) + row('Hours', e.hours) +
          '<div class="wide"><dt class="label">Place</dt><dd class="data">' + e.place + '</dd></div>' +
          row('Places', n) + row('Price', e.price === 'Free' ? 'Free' : 'Invoiced') +
          '<div class="wide"><dt class="label">Guest</dt><dd class="data">' + me.name + ' · ' + me.role + ', ' + me.company + '</dd></div></dl>' +
        '<p class="cap el-note">' + (e.price === 'Free' ? 'Nothing to pay. ' : e.organiser + ' sends the invoice to ' + me.company + '. ') + 'You can cancel up to 48 hours before.</p>' +
        '<div class="el-end"><button class="btn btn-primary" type="button" data-confirm>Confirm booking' + icon('arrow') + '</button></div>');
    },
    mount: function (root) {
      root.querySelector('[data-confirm]').addEventListener('click', function () { Proto.evBook(openEv().id, seats()); Proto.go('event-booked'); });
    }
  });

  Proto.screen('event-booked', {
    tab: null,
    render: function () {
      var e = openEv(), n = booked()[e.id] || 1;
      return page('et-state', Proto.header({ back: false, title: '' }) +
        '<div class="et-state-box er-in"><span class="et-state-ic el-ok">' + icon('check') + '</span>' +
          '<h1 class="disp el-done-h">You\u2019re in.</h1>' +
          '<p class="er-text">' + n + (n > 1 ? ' places' : ' place') + ' at ' + e.name + ', ' + e.dates + '. Your ticket is saved for offline, and the 3 people there who fit your needs will see you are going.</p></div>' +
        '<div class="er-actions et-state-do"><button class="btn btn-secondary" type="button" data-done>Back to events</button>' +
          '<button class="btn btn-primary" type="button" data-go="event-ticket">' + icon('qr') + 'View your ticket</button></div>');
    },
    mount: function (root) {
      root.querySelector('[data-done]').addEventListener('click', function () { Proto.state.evTab = 'booked'; Proto.go('events'); });
    }
  });

  /* the e-ticket for a booked event: the pass, with a torn-off line between the event and the code */
  Proto.screen('event-ticket', {
    tab: null,
    render: function () {
      var e = openEv(), me = Proto.state.evMe || ME, n = booked()[e.id] || 1;
      return page('ev-ticket-page', Proto.header({ back: true, title: 'E-ticket' }) + ticket(e, me, n,
          '<p class="cap ev-hint">Show this at the door on ' + e.dates.split(' to ')[0] + '. Staff scan it and you are in.</p>' +
          '<button class="btn btn-primary" type="button" data-toast="Saved to your phone\u2019s wallet.">' + icon('er-upload') + 'Add to wallet</button>'));
    },
    mount: function (root) { root.addEventListener('click', function (ev) { var t = ev.target.closest('[data-toast]'); if (t) Proto.toast(t.getAttribute('data-toast')); }); }
  });
  function ticket(e, me, n, action) {
    function row(l, v, wide) { return '<div' + (wide ? ' class="wide"' : '') + '><dt class="label">' + l + '</dt><dd class="data">' + v + '</dd></div>'; }
    return '<article class="card ev-ticket el-ticket">' +
        '<header class="ev-ticket-head"><p class="label">E-ticket · ' + n + (n > 1 ? ' places' : ' place') + '</p><h2 class="er-title">' + e.name + '</h2></header>' +
        '<dl class="er-facts el-tfacts">' + row('Date', e.dates) + row('Hours', e.hours) + row('Place', e.place, true) + row('Organiser', e.organiser, true) + '</dl>' +
        '<div class="el-tear" aria-hidden="true"></div>' +
        '<div class="ev-qr-box">' + qr() + '</div>' +
        '<footer class="ev-ticket-foot"><p class="et-attendee">' + me.name + '</p><p class="cap">' + me.role + ' · ' + me.company + '</p>' +
          '<p class="cap et-off">' + icon('check') + 'Saved for offline. Works without signal.</p></footer>' +
      '</article><div class="ev-checkin-action">' + action + '</div>';
  }

  /* ---------- the organiser: who runs it, what else they run. No followers (brand voice) ---------- */
  Proto.screen('organiser', {
    tab: 'events',
    render: function () {
      var e = openEv(), theirs = all().filter(function (x) { return x.organiser === e.organiser; });
      var others = all().filter(function (x) { return statusOf(x) === 'upcoming' && x.organiser !== e.organiser; }).slice(0, 2);
      var list = theirs.concat(others);
      return page('el-org-page', Proto.header({ back: true, title: 'Organiser' }) +
        '<div class="el-org-top"><span class="avatar el-org-mark el-org-big">' + e.organiser.split(' ').map(function (w) { return w[0]; }).slice(0, 2).join('') + '</span>' +
          '<h2 class="er-title">' + e.organiser + '</h2><p class="cap">Runs events for the people who build and monitor infrastructure in ' + e.country + '.</p></div>' +
        '<dl class="er-facts er-facts-3"><div><dt class="label">Events run</dt><dd class="data">' + (8 + e.name.length % 9) + '</dd></div>' +
          '<div><dt class="label">Members met</dt><dd class="data">' + (120 + e.name.length * 7) + '</dd></div><div><dt class="label">Since</dt><dd class="data">2019</dd></div></dl>' +
        '<div class="er-actions"><button class="btn btn-secondary" type="button" data-toast="Message sent. It lands in your messages.">Message</button>' +
          '<button class="btn btn-primary" type="button" data-toast="Meeting request sent to ' + e.organiser + '. They pick a time.">' + icon('bookmark') + 'Ask for a meeting</button></div>' +
        '<div class="chips el-orgtabs" role="group"><button class="chip" type="button" data-otab="events" aria-pressed="true">Events</button><button class="chip" type="button" data-otab="about" aria-pressed="false">About</button></div>' +
        '<div class="el-list" data-opane="events">' + list.map(card).join('') + '</div>' +
        '<div data-opane="about" hidden><p class="er-text">' + e.organiser + ' brings contractors, owners and technology companies into one room, on site when it can. ' +
          'Every event on ConTech OS shows who is going before you book, so you can plan who to meet.</p></div>');
    },
    mount: function (root) {
      root.addEventListener('click', function (ev) {
        var t = ev.target.closest('[data-toast]'); if (t) { Proto.toast(t.getAttribute('data-toast')); return; }
        var o = ev.target.closest('[data-otab]');
        if (o) { root.querySelectorAll('[data-opane]').forEach(function (p) { p.hidden = p.getAttribute('data-opane') !== o.getAttribute('data-otab'); }); return; }
        var c = ev.target.closest('[data-open]');
        if (c) { var id = c.getAttribute('data-open'); if (EVENTS[id]) { Proto.state.evSel = id; Proto.go('event-moment'); } else if (Proto.evStatus(id) === 'cancelled') Proto.go('event-state-cancelled'); else { Proto.state.evOpen = id; Proto.go('event-page'); } }
      });
    }
  });

  /* ---------- the map: a drawn street plan (no real maps in the prototype), the venue, you, and the way there ---------- */
  function mapSvg(route) {
    return '<svg class="el-map" viewBox="0 0 360 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<rect width="360" height="240" fill="#EDE9E0"/>' +
      '<g fill="#E3DED2">' + [[14,12,70,48],[96,12,90,48],[212,12,60,48],[290,12,60,48],[14,86,70,62],[96,86,54,62],[176,86,96,62],[290,86,60,62],[14,174,110,54],[150,174,60,54],[236,174,114,54]].map(function (r) {
        return '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" rx="4"/>'; }).join('') + '</g>' +
      '<rect x="176" y="86" width="96" height="62" rx="4" fill="#D9E4D3"/>' +
      '<g stroke="#FFFFFF" stroke-width="10" fill="none"><path d="M0 70h360M0 160h360M88 0v240M196 0v240M282 0v240"/></g>' +
      '<path d="M0 230 360 196" stroke="#FFFFFF" stroke-width="14" fill="none"/>' +
      (route ? '<path class="el-route" d="M60 214 L88 214 L88 160 L196 160 L196 70 L238 70" pathLength="1"/>' : '') +
      '<circle cx="60" cy="214" r="7" fill="#1F5FA8" stroke="#fff" stroke-width="3"/>' +
      '<g transform="translate(238 70)"><path d="M0 0c-9-11-14-18-14-25a14 14 0 0 1 28 0c0 7-5 14-14 25z" fill="#0E1A3E"/><circle cy="-25" r="5" fill="#F6F3EC"/></g>' +
      '</svg>';
  }
  Proto.screen('event-map', {
    tab: null,
    render: function () {
      var e = openEv();
      return page('el-mappage', Proto.header({ back: true, title: 'Venue' }) +
        '<div class="el-bigmap">' + mapSvg(false) + '</div>' +
        '<div class="el-addr"><span class="el-addr-ic">' + icon('pin') + '</span><span class="et-what"><span class="et-title">' + e.place + '</span>' +
          '<span class="cap" aria-live="polite" data-eta>' + e.dates + ' · ' + e.hours + '</span></span></div>' +
        '<div class="el-end"><button class="btn btn-primary" type="button" data-route>' + icon('compass') + 'Get directions</button></div>');
    },
    mount: function (root) {
      root.querySelector('[data-route]').addEventListener('click', function (ev) {
        root.querySelector('.el-bigmap').innerHTML = mapSvg(true);
        root.querySelector('[data-eta]').textContent = '18 min by car · 6.4 km from you';
        ev.currentTarget.outerHTML = '<button class="btn btn-secondary" type="button" data-toast="Opens in your maps app in the real product.">Open in maps</button>';
        root.querySelector('[data-toast]').addEventListener('click', function () { Proto.toast('Opens in your maps app in the real product.'); });
      });
    }
  });

  /* each Figma state has its own address too, so the jump list can open it */
  ['checkin', 'full', 'cancelled', 'slots'].forEach(function (k) {
    Proto.screen('event-state-' + k, { tab: null, render: function () { Proto.state.evState = k; return Proto.screens['event-state'].render(); }, mount: function (r) { return Proto.screens['event-state'].mount(r); } });
  });

  /* ---------- event-people: the swipe stack for one event ---------- */
  Proto.screen('event-people', {
    tab: 'events',
    render: function () {
      var d = Proto.state.evDeck || 'event';
      var title = { event: 'People here', bajio: 'Who to meet there', forum: 'You did not meet' }[d];
      return '<div class="app-body sw-screen fy">' + Proto.header({ back: true, title: title }) + '<div class="sw-live"></div></div>';
    },
    mount: function (root) {
      Proto.deck.mount(root, root.querySelector('.sw-live'), function () { return Proto.state.evDeck || 'event'; },
        '<button class="btn btn-primary" type="button" data-back>Back to the event' + icon('arrow') + '</button>');
    }
  });

  /* ---------- event (info): about, venue, organiser, the full agenda. No repeated actions ---------- */
  Proto.screen('event', {
    tab: 'events',
    render: function () {
      var k = sel(), e = EVENTS[k];
      var days = k === 'live' ? [['d1', 'Wed 2 Dec', PLAN], ['d2', 'Thu 3 Dec', DAY2]] : null;
      return page('ev-detail',
        Proto.header({ back: true, title: 'Event info' }) +
        '<figure class="er-bleed">' + img(e.photo, e.alt) + '</figure>' +
        '<p class="label er-eyebrow">' + (e.moment === 'live' ? 'Live now · Day 1 of 2' : e.moment === 'soon' ? 'Registered · in ' + e.days + ' days' : 'You attended') + '</p>' +
        '<h2 class="er-title">' + e.name + '</h2>' +
        '<dl class="er-facts">' +
          '<div><dt class="label">Date</dt><dd class="data">' + e.dates + '</dd></div>' +
          '<div><dt class="label">Hours</dt><dd class="data">' + e.hours + '</dd></div>' +
          '<div class="wide"><dt class="label">Place</dt><dd class="data er-ico">' + icon('pin') + e.place + '</dd></div>' +
          '<div class="wide"><dt class="label">Organiser</dt><dd class="data">' + e.organiser + '</dd></div>' +
        '</dl>' +
        sub('About') + '<p class="er-text">' + e.about + '</p>' +
        sub('Who is there') +
        '<dl class="er-facts er-facts-3">' + e.counts.map(function (c) { return '<div><dt class="label">' + c[0] + '</dt><dd class="data">' + c[1] + '</dd></div>'; }).join('') + '</dl>' +
        sub('Agenda') +
        (days
          ? '<div class="chips ev-days" role="group" aria-label="Day">' + days.map(function (d, i) {
              return '<button class="chip" type="button" data-day="' + d[0] + '" aria-pressed="' + (i === 0) + '">' + d[1] + '</button>'; }).join('') + '</div>' +
            days.map(function (d, i) { return '<div class="ev-day" data-day-list="' + d[0] + '"' + (i ? ' hidden' : '') + '>' + agenda(d[2], i === 0) + '</div>'; }).join('')
          : '<p class="cap ev-days">' + (e.moment === 'soon' ? 'The agenda opens on 4 Feb. You will get a notice.' : 'This event is over. Its talks are in REX when the speakers share them.') + '</p>') +
        '<div class="er-actions"><button class="btn btn-primary" type="button" data-go="' + (k === 'live' ? 'event-mode' : k === 'bajio' ? 'event-guests' : 'event-people') + '" data-guests="' + k + '" data-evdeck="' + { live: 'event', bajio: 'bajio', forum: 'forum' }[k] + '">' +
          icon('users') + { live: 'People here for you', bajio: 'Who to meet there', forum: 'People you did not meet' }[k] + '</button></div>'
      );
    },
    mount: function (root) {
      /* opened from Home's Agenda button: start at the agenda (the screen keeps its back button) */
      if (Proto.state.evAgenda) {
        Proto.state.evAgenda = false;
        var days = root.querySelector('.ev-days'), sc = days.parentElement;
        while (sc && !(sc.scrollHeight > sc.clientHeight + 5 && getComputedStyle(sc).overflowY !== 'visible')) sc = sc.parentElement;
        if (sc) sc.scrollTop = days.previousElementSibling.offsetTop - 13;
      }
      root.addEventListener('click', function (e) {
        var dk = e.target.closest('[data-evdeck]');
        if (dk) Proto.state.evDeck = dk.getAttribute('data-evdeck');
        var gs = e.target.closest('[data-guests]');
        if (gs) Proto.state.guestsOf = gs.getAttribute('data-guests');
        var chip = e.target.closest('.ev-days .chip');
        if (chip) {
          root.querySelectorAll('.ev-days .chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
          root.querySelectorAll('[data-day-list]').forEach(function (l) { l.hidden = l.getAttribute('data-day-list') !== chip.getAttribute('data-day'); });
        }
      });
    }
  });

  /* ---------- event-checkin: your pass. The pass is the check-in: staff scan it, or you check in yourself ---------- */
  // A believable 29 x 29 code: three finder squares, timing lines, one alignment square, seeded fill.
  function qr() {
    var n = 29, seed = 20261202, d = '';
    function rnd() { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }
    function finder(x, y, ox, oy) {
      var dx = x - ox, dy = y - oy;
      if (dx < -1 || dx > 7 || dy < -1 || dy > 7) return null;
      if (dx < 0 || dx > 6 || dy < 0 || dy > 6) return false;
      return dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx > 1 && dx < 5 && dy > 1 && dy < 5);
    }
    for (var y = 0; y < n; y++) {
      for (var x = 0; x < n; x++) {
        var on = finder(x, y, 0, 0);
        if (on === null) on = finder(x, y, n - 7, 0);
        if (on === null) on = finder(x, y, 0, n - 7);
        if (on === null) {
          var ax = Math.abs(x - 22), ay = Math.abs(y - 22);
          if (ax <= 2 && ay <= 2) on = Math.max(ax, ay) !== 1;
          else if (x === 6 || y === 6) on = (x + y) % 2 === 0;
          else on = rnd() < 0.48;
        }
        if (on) d += 'M' + x + ' ' + y + 'h1v1h-1z';
      }
    }
    return '<svg class="ev-qr" viewBox="0 0 ' + n + ' ' + n + '" shape-rendering="crispEdges" role="img" aria-label="Your ticket code"><path d="' + d + '"/></svg>';
  }

  Proto.screen('event-checkin', {
    tab: null,
    render: function () {
      var k = sel(), e = EVENTS[k];
      return page('ev-ticket-page',
        Proto.header({ back: true, title: 'Your pass' }) +
        '<article class="card ev-ticket">' +
          '<header class="ev-ticket-head"><p class="label">' + (e.moment === 'live' ? 'Pass · Day 1 of 2' : e.moment === 'soon' ? 'Pass · opens ' + e.dates.split(' to ')[0] : 'Pass · used') + '</p>' +
            '<h2 class="er-title">' + e.name + '</h2>' +
            '<p class="cap">' + e.dates + ' · ' + e.place + '</p></header>' +
          '<div class="ev-qr-box">' + qr() + '</div>' +
          '<footer class="ev-ticket-foot">' +
            '<p class="et-attendee">John Carter</p>' +
            '<p class="cap">Project director · MetroBuild</p>' +
            '<p class="cap et-off">' + icon('check') + 'Saved for offline. Works without signal.</p>' +
          '</footer>' +
        '</article>' +
        '<div class="ev-checkin-action" aria-live="polite">' + checkinAction(k) + '</div>'
      );
    },
    mount: function (root) {
      var box = root.querySelector('.ev-checkin-action');
      box.addEventListener('click', function (e) {
        var st = e.target.closest('[data-state]');
        if (st) { Proto.state.evState = st.getAttribute('data-state'); return; }   /* the shell's data-go then opens it */
        if (!e.target.closest('[data-checkin]')) return;
        state.checkedIn = true;
        box.innerHTML = checkinAction(sel());
      });
    }
  });

  function checkinAction(k) {
    if (k !== 'live') return '<p class="cap ev-hint">' + (k === 'bajio' ? 'Show this at the door on 18 Feb. Staff scan it and you are in.' : 'This pass was used on 18 Nov.') + '</p>' +
      '<button class="btn btn-primary" type="button" data-go="event-moment">Back to the event' + icon('arrow') + '</button>';
    return state.checkedIn
      ? '<p class="ev-done er-in"><span class="er-ok">' + icon('check') + '</span><span><span class="data">Checked in at 09:12</span>' +
        '<span class="cap">Show this code if staff ask for it.</span></span></p>' +
        '<button class="btn btn-primary er-in" type="button" data-go="event-moment">Back to the event' + icon('arrow') + '</button>'
      : '<p class="cap ev-hint">Show this at the door: staff scan it and you are in. No staff at the door? Check in yourself.</p>' +
        '<button class="btn btn-primary" type="button" data-checkin>Check in myself</button>' +
        '<button class="go et-problem" type="button" data-go="event-state" data-state="checkin">Check-in did not work?</button>';
  }

  /* ---------- event-state: the Figma states, each a real screen ---------- */
  var STATES = {
    checkin: { icon: 'alert', tone: 'warn', title: 'Check-in not recorded',
      text: 'We could not confirm your attendance at ConTech Connect. Your registration is still valid. Try again, or show your pass to event staff.',
      a: ['View pass', 'event-checkin'], b: ['Retry check-in', 'retry'] },
    full: { icon: 'users', tone: 'info', title: 'This event is full',
      text: 'Rail Week Monterrey on 12 Mar has reached capacity. No place has been reserved for you.',
      a: ['Back to events', 'events'], b: ['Join the waiting list', 'wait'] },
    cancelled: { icon: 'calendar', tone: 'info', title: 'Event cancelled',
      text: 'Pilot Day Guadalajara on 20 Jan was cancelled by the organiser. Your two meetings there are cancelled and the people were told.',
      a: null, b: ['Back to events', 'events'] },
    slots: { icon: 'calendar', tone: 'info', title: 'No shared times',
      text: 'You and Maya have no free time in common this week. Your current meeting stays booked.',
      a: ['Message Maya', 'message'], b: ['Choose another week', 'back'] }
  };
  Proto.screen('event-state', {
    tab: null,
    render: function () {
      var s = STATES[Proto.state.evState] || STATES.checkin;
      return page('et-state', Proto.header({ back: true, title: '' }) +
        '<div class="et-state-box er-in"><span class="et-state-ic et-' + s.tone + '">' + icon(s.icon) + '</span>' +
          '<h1 class="et-state-h">' + s.title + '</h1><p class="er-text">' + s.text + '</p></div>' +
        '<div class="er-actions et-state-do">' +
          (s.a ? '<button class="btn btn-secondary" type="button" data-do="' + s.a[1] + '">' + s.a[0] + '</button>' : '') +
          '<button class="btn btn-primary" type="button" data-do="' + s.b[1] + '">' + s.b[0] + '</button></div>');
    },
    mount: function (root) {
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-do]');
        if (!b) return;
        var d = b.getAttribute('data-do');
        if (d === 'retry') { state.checkedIn = true; Proto.state.evSel = 'live'; Proto.toast('You are checked in'); Proto.go('event-moment'); }
        else if (d === 'wait') { Proto.toast('You are on the waiting list. We will tell you if a place opens.'); Proto.go('events'); }
        else if (d === 'message') { Proto.contacts.open('maya'); }
        else if (d === 'back') { Proto.state.meetPick = true; Proto.back(); }   /* the times open again */
        else Proto.go(d);
      });
    }
  });

  /* ---------- meeting ---------- */

  var TIMES = ['Tomorrow, 11:30 AM', 'Tomorrow, 3:30 PM', 'Fri 4 Dec, 10:00 AM'];

  /* the meeting screen shows one of two meetings: Proto.state.meet = 'maya' (default) or 'geotrack' */
  var MEETS = {
    maya: { kind: 'Intro call', title: 'Railway monitoring', photo: 'maya', alt: 'Maya Laurent on site, in an orange hard hat',
      name: 'Maya Laurent', role: 'Solutions director · InfraVision AI', fit: 'infravision', first: 'Maya',
      when: 'Tomorrow, 10:00 AM (CST)', how: ['er-video', 'Video call'], join: 'The link to join opens here 10 minutes before the call.',
      agenda: ['Your earthworks monitoring need on the Mexico corridor.', 'Where InfraVision AI analytics fit, and who the local partner could be.'] },
    geotrack: { kind: 'In person', title: 'Meet GeoTrack Systems', photo: 'surveyor', alt: 'Diego Ramos at a total station',
      name: 'Diego Ramos', role: 'Deployment lead · GeoTrack Systems', fit: 'geotrack', first: 'Diego',
      when: 'Today, 14:30 (CST)', how: ['pin', 'Innovation Hall, room B'], join: 'At the event. Your pass opens the hall.',
      agenda: ['Their Querétaro rail corridor results: 42% less survey time per km.', 'Offline sync on remote sections: can it work on your line?'] }
  };
  function meet() { return MEETS[Proto.state.meet] || MEETS.maya; }

  function proposedLine() {
    return state.proposed
      ? '<p class="cap er-in">New time proposed: ' + state.proposed + ' (CST). Your original time stays booked until ' + meet().first + ' accepts.</p>'
      : '';
  }

  Proto.screen('meeting', {
    tab: 'events',
    render: function () {
      var m = meet();
      return page('ev-meeting',
        Proto.header({ back: true, title: 'Meeting' }) +
        '<p class="label er-eyebrow er-first">' + m.kind + '</p>' +
        '<h2 class="er-title">' + m.title + '</h2>' +
        '<button class="ev-who" type="button" data-fit="' + m.fit + '">' +
          '<span class="thumb ev-face">' + img(m.photo, m.alt) + '</span>' +
          '<span class="ev-what"><span class="label">With</span><span class="ev-title">' + m.name + '</span>' +
          '<span class="cap">' + m.role + '</span></span>' + icon('chevron') +
        '</button>' +
        '<dl class="er-facts">' +
          '<div class="wide"><dt class="label">When</dt><dd class="data">' + m.when + '</dd><dd class="ev-proposed" aria-live="polite">' + proposedLine() + '</dd></div>' +
          '<div><dt class="label">Length</dt><dd class="data">30 minutes</dd></div>' +
          '<div><dt class="label">' + (m.how[0] === 'pin' ? 'Where' : 'How') + '</dt><dd class="data er-ico">' + icon(m.how[0]) + m.how[1] + '</dd></div>' +
        '</dl>' +
        '<div class="er-actions">' +
          '<button class="btn btn-primary" type="button" data-cal>' + icon('er-calplus') + 'Add to calendar</button>' +
          '<button class="btn btn-secondary" type="button" data-resched aria-expanded="false">Reschedule</button>' +
        '</div>' +
        '<p class="cap ev-join">' + m.join + '</p>' +
        '<div class="ev-resched" hidden>' +
          '<p class="label">Pick a new time (CST)</p>' +
          '<div class="chips ev-times" role="group" aria-label="New time">' +
            TIMES.map(function (t) { return '<button class="chip" type="button" aria-pressed="false">' + t + '</button>'; }).join('') +
          '</div>' +
          '<button class="go et-problem" type="button" data-none>None of these work</button>' +
          '<div class="er-actions">' +
            '<button class="btn btn-dark" type="button" data-send disabled>Send new time</button>' +
            '<button class="btn btn-secondary" type="button" data-keep>Keep current time</button>' +
          '</div>' +
        '</div>' +

        sub('Agenda') +
        '<ol class="ev-agenda">' +
          m.agenda.map(function (a, i) { return '<li><span class="label">0' + (i + 1) + '</span><span>' + a + '</span></li>'; }).join('') +
        '</ol>' +

        sub('About this need') +
        '<div class="card single">' +
          '<button class="rowitem" type="button" data-go="matches"><span class="thumb">' + img('rail-workers', '') + '</span>' +
            '<span class="ev-what"><span class="ev-title">Smarter railway monitoring</span><span class="cap">Mexico · Field operations</span></span>' + icon('chevron') + '</button>' +
        '</div>'
      );
    },
    mount: function (root) {
      var panel = root.querySelector('.ev-resched');
      var toggle = root.querySelector('[data-resched]');
      var send = root.querySelector('[data-send]');
      var picked = null;
      function open(on) {
        panel.hidden = !on;
        toggle.setAttribute('aria-expanded', String(on));
        if (on) panel.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
      if (Proto.state.meetPick) { Proto.state.meetPick = false; panel.hidden = false; toggle.setAttribute('aria-expanded', 'true'); }
      root.addEventListener('click', function (e) {
        var who = e.target.closest('[data-fit]');
        if (who) { Proto.state.fit = who.getAttribute('data-fit'); Proto.go('fit'); return; }
        if (e.target.closest('[data-none]')) { Proto.state.evState = 'slots'; Proto.go('event-state'); return; }
        var chip = e.target.closest('.ev-times .chip');
        if (chip) {
          picked = chip.textContent;
          root.querySelectorAll('.ev-times .chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
          send.disabled = false;
        } else if (e.target.closest('[data-cal]')) {
          Proto.toast('Added to your calendar');
        } else if (e.target.closest('[data-resched]')) {
          open(panel.hidden);
        } else if (e.target.closest('[data-keep]')) {
          open(false);
        } else if (e.target.closest('[data-send]') && picked) {
          state.proposed = picked;
          root.querySelector('.ev-proposed').innerHTML = proposedLine();
          open(false);
          Proto.toast('New time sent to ' + meet().first);
        }
      });
    }
  });

})();
