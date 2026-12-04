/* ConTech OS prototype: the people at an event (Veeraj, 4 Dec 2026).
   - event-mode: Event mode at the live event ("see all the guests attending the event, match, schedule a meeting or invite them to
     an community chat feature. Tap and connect"). It lives in the Events tab; while it is on, the shell shows a small band on other
     screens to jump back (js/app.js).
   - event-guests: Who to meet there, for an event you are going to: the same list, with Meet · Invite · Connect.
   - event-meet: ask one guest to meet. It builds a calendar invite that goes to their work calendar (Google or Outlook), and you
     can add it to yours: Google and Outlook open their own page filled in; Apple and others get an .ics file.
   - event-chat: the event's group chat.
   Design: docs/superpowers/specs/2026-12-04-events-booking-design.md. Demo data only: the emails are made up (.example),
   so nothing is really sent. Real sending comes with the real product's calendar connection. */
(function () {
  'use strict';

  function icon(name) { return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function face(g) {
    return '<span class="avatar">' + (g.photo ? '<img alt="" src="' + Proto.photo(g.photo) + '">' : g.name.replace('Dr. ', '').split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2)) + '</span>';
  }
  function page(cls, html) { return '<div class="app-body er em ' + cls + '">' + html + '</div>'; }
  function mail(name, company) {
    function slug(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/^dr\. /, ''); }
    return slug(name).replace(/ /g, '.') + '@' + slug(company).replace(/[^a-z]/g, '') + '.example';
  }

  /* the events whose people you can see. days: [label, ISO date]; utc: hours behind UTC (CST = 6) */
  var EVENTS = {
    live: { name: 'ConTech Connect', full: 'ConTech Connect Mexico City', count: 120, countWord: 'here', days: [['Today', '2026-12-02']], utc: 6,
      times: ['13:30', '15:00', '16:45', '17:30'], spots: ['Meeting point B', 'Café, Hall C', 'Their stand'], place: 'Expo Santa Fe, Mexico City', deck: 'event' },
    bajio: { name: 'Infra Week Bajío', full: 'Infra Week Bajío', count: 310, countWord: 'going', days: [['Thu 18 Feb', '2027-02-18'], ['Fri 19 Feb', '2027-02-19']], utc: 6,
      times: ['10:00', '11:30', '15:00', '16:30'], spots: ['Meeting point B', 'Café, ground floor', 'Their stand'], place: 'Querétaro Centro de Congresos', deck: 'bajio' }
  };
  /* fit = how well they fit your needs (only people who fit show it); fitKey opens their fit card; met = you exchanged contacts;
     cal = the calendar their work email uses */
  var PEOPLE = {
    live: [
      { key: 'diego', name: 'Diego Ramos', role: 'Deployment lead', company: 'GeoTrack Systems', photo: 'surveyor', fit: 92, fitKey: 'geotrack', met: '11:42', cal: 'Outlook' },
      { key: 'maya', name: 'Maya Laurent', role: 'Solutions director', company: 'InfraVision AI', photo: 'maya', fit: 88, fitKey: 'infravision', met: '10:15', cal: 'Google' },
      { key: 'rosa', name: 'Rosa Delgado', role: 'Asset manager', company: 'Red Ferroviaria Sur', photo: 'woman-paper', fit: 85, fitKey: 'rosa', cal: 'Outlook' },
      { key: 'ines', name: 'Inés Garza', role: 'Project manager', company: 'Corredor Norte Obras', photo: '', fit: 81, fitKey: 'norte', cal: 'Google' },
      { key: 'carlos', name: 'Carlos Vega', role: 'Site engineer', company: 'Pavimentos del Golfo', photo: 'rail-man', cal: 'Outlook' },
      { key: 'lucia', name: 'Lucía Ortega', role: 'Procurement lead', company: 'Constructora Altiplano', photo: 'woman-white', cal: 'Google' },
      { key: 'tomas', name: 'Tomás Reyes', role: 'Drone pilot', company: 'AeroMapeo', photo: '', cal: 'Google' },
      { key: 'elena', name: 'Elena Cruz', role: 'Safety manager', company: 'Vías del Pacífico', photo: 'woman-red', cal: 'Outlook' },
      { key: 'andres', name: 'Andrés Molina', role: 'Signalling engineer', company: 'SignalTec', photo: '', cal: 'Outlook' },
      { key: 'paula', name: 'Paula Ibarra', role: 'Sustainability lead', company: 'Cementos Bajío', photo: 'woman-yellow', cal: 'Google' }
    ],
    bajio: [
      { key: 'luis', name: 'Luis Herrera', role: 'Founder', company: 'Orbita Drones', photo: '', fit: 90, fitKey: 'terra', cal: 'Google' },
      { key: 'ana', name: 'Dr. Ana Ruiz', role: 'Lab lead', company: 'Querétaro Rail Lab', photo: '', fit: 84, fitKey: 'lab', cal: 'Outlook' },
      { key: 'raul', name: 'Raúl Medina', role: 'Operations director', company: 'Sondeos Bajío', photo: '', fit: 79, fitKey: 'sondeos', cal: 'Outlook' },
      { key: 'paula', name: 'Paula Ibarra', role: 'Sustainability lead', company: 'Cementos Bajío', photo: 'woman-yellow', fit: 72, cal: 'Google' },
      { key: 'lucia', name: 'Lucía Ortega', role: 'Procurement lead', company: 'Constructora Altiplano', photo: 'woman-white', cal: 'Google' },
      { key: 'carlos', name: 'Carlos Vega', role: 'Site engineer', company: 'Pavimentos del Golfo', photo: 'rail-man', cal: 'Outlook' },
      { key: 'elena', name: 'Elena Cruz', role: 'Safety manager', company: 'Vías del Pacífico', photo: 'woman-red', cal: 'Outlook' },
      { key: 'marta', name: 'Marta Solís', role: 'Logistics planner', company: 'Puerto Interior', photo: 'woman-plan', cal: 'Google' }
    ]
  };
  Object.keys(PEOPLE).forEach(function (k) { PEOPLE[k].forEach(function (g) { g.email = mail(g.name, g.company); }); });

  var ME = { name: 'John Carter', company: 'MetroBuild', email: 'john.carter@metrobuild.example' };
  function at() { return EVENTS[Proto.state.guestsOf] ? Proto.state.guestsOf : 'live'; }
  function ev() { return EVENTS[at()]; }
  function guests() { return PEOPLE[at()]; }
  function guest(key) { return guests().filter(function (g) { return g.key === key; })[0] || guests()[0]; }
  /* each event keeps its own tab, search, invites, requests and meetings */
  function S() {
    var all = Proto.state.em || (Proto.state.em = {});
    return all[at()] || (all[at()] = { tab: at() === 'live' ? 'all' : 'fit', q: '', invited: {}, asked: {}, linked: {} });
  }

  function inTab(tab) {
    var q = S().q.trim().toLowerCase();
    return guests().filter(function (g) {
      if (tab === 'fit' && !g.fit) return false;
      if (tab === 'met' && !g.met) return false;
      return !q || (g.name + ' ' + g.role + ' ' + g.company).toLowerCase().indexOf(q) > -1;
    }).sort(function (a, b) { return (b.fit || 0) - (a.fit || 0); });
  }

  /* Connect: at the live event you tap phones; before an event it sends a connection request */
  function row(g) {
    var s = S(), invited = s.invited[g.key], asked = s.asked[g.key], linked = s.linked[g.key], live = at() === 'live';
    return '<li class="em-row">' +
      '<button class="em-who" type="button" data-who="' + g.key + '">' + face(g) +
        '<span class="et-what"><span class="et-title">' + g.name + '</span><span class="cap">' + g.role + ' · ' + g.company + '</span>' +
        (g.met ? '<span class="em-met">' + icon('check') + 'Met at ' + g.met + '</span>' : '') + '</span>' +
        (g.fit ? '<span class="em-fit" title="How well they fit your needs">' + g.fit + '%</span>' : '<span></span>') + '</button>' +
      '<div class="em-acts">' +
        '<button class="em-act" type="button" data-meet="' + g.key + '"' + (asked ? ' aria-pressed="true"' : '') + '>' + icon('calendar') + (asked ? asked.short : 'Meet') + '</button>' +
        '<button class="em-act" type="button" data-invite="' + g.key + '" aria-pressed="' + !!invited + '">' + icon('message') + (invited ? 'Invited' : 'Invite') + '</button>' +
        '<button class="em-act" type="button" data-connect="' + g.key + '" aria-pressed="' + !!(linked || g.met) + '">' +
          icon(live ? 'nfc' : 'users') + (g.met ? 'Connected' : linked ? 'Requested' : 'Connect') + '</button>' +
      '</div></li>';
  }
  function listHtml() {
    var tab = S().tab, list = inTab(tab), deck = ev().deck;
    return (tab === 'fit' && Proto.deck && Proto.deck.left(deck).length
        ? '<a class="et-link em-swipe" href="#/event-people" data-go="event-people" data-evdeck="' + deck + '"><span><span class="et-title">Swipe through them</span>' +
          '<span class="cap">One card at a time, with why they fit</span></span>' + icon('chevron') + '</a>' : '') +
      (list.length ? '<ul class="em-list">' + list.map(row).join('') + '</ul>'
        : '<div class="el-empty"><p class="et-title">No one matches</p><p class="cap">Try a name, a company or a role.</p></div>') +
      (tab === 'all' && !S().q ? '<p class="cap em-more">And ' + (ev().count - guests().length) + ' more ' + ev().countWord + '. Search to find anyone by name or company.</p>' : '');
  }
  function tabsHtml() {
    var t = [['fit', 'Fit you', guests().filter(function (g) { return g.fit; }).length], ['all', 'All', ev().count]];
    if (at() === 'live') t = [t[1], t[0], ['met', 'Met', guests().filter(function (g) { return g.met; }).length]];
    return '<div class="chips em-tabs" role="group" aria-label="Guests">' + t.map(function (x) {
      return '<button class="chip" type="button" data-emtab="' + x[0] + '" aria-pressed="' + (S().tab === x[0]) + '">' + x[1] + ' <span class="el-n">' + x[2] + '</span></button>';
    }).join('') + '</div>';
  }
  function searchHtml() {
    return '<label class="el-field em-search">' + icon('search') + '<input type="search" placeholder="Search guests, companies, roles" aria-label="Search guests" value="' + esc(S().q) + '"></label>';
  }

  /* the list's taps, shared by Event mode and Who to meet there */
  function wireList(root) {
    var body = root.querySelector('.em-body');
    function paint() { body.innerHTML = listHtml(); }
    root.querySelector('.em-search input').addEventListener('input', function (e) { S().q = e.target.value; paint(); });
    root.addEventListener('click', function (e) {
      var t;
      if ((t = e.target.closest('[data-emtab]'))) {
        S().tab = t.getAttribute('data-emtab');
        root.querySelectorAll('[data-emtab]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === t)); });
        paint(); return;
      }
      var dk = e.target.closest('[data-evdeck]');
      if (dk) Proto.state.evDeck = dk.getAttribute('data-evdeck');
      if ((t = e.target.closest('[data-meet]'))) { Proto.state.meetWith = t.getAttribute('data-meet'); Proto.go('event-meet'); return; }
      if ((t = e.target.closest('[data-invite]'))) {
        var k = t.getAttribute('data-invite'), on = !S().invited[k];
        S().invited[k] = on;
        Proto.toast(on ? guest(k).name.split(' ')[0] + ' is invited to the ' + ev().name + ' chat.' : 'Invite taken back.');
        paint(); return;
      }
      if ((t = e.target.closest('[data-connect]'))) {
        var g = guest(t.getAttribute('data-connect'));
        if (at() === 'live' && !g.met) { Proto.go('nfc'); return; }
        if (g.met) { Proto.toast('You are already connected with ' + g.name.split(' ')[0] + '.'); return; }
        S().linked[g.key] = !S().linked[g.key];
        Proto.toast(S().linked[g.key] ? 'Connection request sent to ' + g.name.replace('Dr. ', '').split(' ')[0] + '.' : 'Request taken back.');
        paint(); return;
      }
      if ((t = e.target.closest('[data-who]'))) {
        var p = guest(t.getAttribute('data-who'));
        if (p.fitKey && Proto.FITS && Proto.FITS[p.fitKey]) { Proto.state.fit = p.fitKey; Proto.go('fit'); }
        else Proto.toast(p.name + ' has not shared a full profile yet. Meet or connect to learn more.');
      }
    });
  }

  Proto.screen('event-mode', {
    tab: 'events',
    render: function () {
      Proto.state.guestsOf = 'live';
      Proto.state.eventMode = 'live';
      var last = chat()[chat().length - 1];
      return page('em-home',
        Proto.header({ back: true, title: 'Event mode' }) +
        '<div class="em-top"><span class="label el-live-l"><span class="live-dot" aria-hidden="true"></span>On · ' + ev().name + ' · Day 1</span>' +
          '<button class="em-exit" type="button" data-exit>Exit</button></div>' +
        '<h1 class="disp em-h1">' + ev().count + '<br>here.</h1>' +
        '<button class="btn btn-primary em-tap" type="button" data-go="nfc">' + icon('nfc') + 'Tap to connect</button>' +
        '<button class="em-chat" type="button" data-go="event-chat"><span class="em-chat-ic">' + icon('message') + '</span>' +
          '<span class="et-what"><span class="et-title">Event chat · 86 people</span><span class="cap em-last">' + esc(last.name.split(' ')[0] + ': ' + last.text) + '</span></span>' + icon('chevron') + '</button>' +
        tabsHtml() + searchHtml() +
        '<div class="em-body" aria-live="polite">' + listHtml() + '</div>');
    },
    mount: function (root) {
      root.querySelector('[data-exit]').addEventListener('click', function () {
        Proto.state.eventMode = null; Proto.toast('Event mode is off. Turn it on again from the live event.'); Proto.go('events');
      });
      wireList(root);
    }
  });

  /* ---------- event-guests: Who to meet there, for an event you are going to ---------- */
  Proto.screen('event-guests', {
    tab: 'events',
    render: function () {
      if (!Proto.state.guestsOf || Proto.state.guestsOf === 'live') Proto.state.guestsOf = 'bajio';
      var e = ev(), fits = guests().filter(function (g) { return g.fit; }).length;
      return page('em-home em-guests',
        Proto.header({ back: true, title: 'Who to meet there' }) +
        '<p class="label er-eyebrow er-first">' + e.full + ' · ' + e.days.map(function (d) { return d[0]; }).join(' and ') + '</p>' +
        '<h2 class="er-title">' + fits + ' people going fit your needs</h2>' +
        '<p class="cap em-lead">Ask them to meet now, and the meetings are in both your calendars before the doors open.</p>' +
        tabsHtml() + searchHtml() +
        '<div class="em-body" aria-live="polite">' + listHtml() + '</div>');
    },
    mount: wireList
  });

  /* ---------- event-meet: ask one guest to meet, with a calendar invite ---------- */
  function pad(n) { return ('0' + n).slice(-2); }
  /* local event time → UTC stamp, for the calendar links: 2027-02-18 + 11:30 + 6 h → 20270218T173000Z */
  function utcStamp(iso, hhmm, plusMin) {
    var p = iso.split('-'), t = hhmm.split(':');
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2], +t[0] + ev().utc, +t[1] + (plusMin || 0)));
    return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + 'T' + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + '00Z';
  }
  function plus20(hhmm) { var t = hhmm.split(':'), m = +t[0] * 60 + +t[1] + 20; return Math.floor(m / 60) + ':' + pad(m % 60); }
  function invite(g, day, time, spot) {
    var e = ev(), title = 'ConTech OS: ' + ME.name + ' × ' + g.name.replace('Dr. ', '');
    return { title: title, day: day[0], iso: day[1], time: time, end: plus20(time), where: e.full + ' · ' + spot + ', ' + e.place,
      start: utcStamp(day[1], time), stop: utcStamp(day[1], time, 20), to: g, short: (e.days.length > 1 ? day[0].split(' ')[0] + ' ' : '') + time,
      text: 'Met through ConTech OS at ' + e.full + '. 20 minutes, ' + spot + '.' };
  }
  function cardHtml(inv) {
    return '<div class="em-inv" aria-live="polite"><p class="label em-inv-l">' + icon('calendar') + 'Calendar invite</p>' +
      '<p class="et-title">' + esc(inv.title) + '</p>' +
      '<p class="cap">' + inv.day + ', ' + inv.time + ' to ' + inv.end + ' (CST)</p>' +
      '<p class="cap">' + esc(inv.where) + '</p>' +
      '<p class="em-inv-to"><span class="label">To</span><span>' + inv.to.email + '</span><span class="em-cal">' + inv.to.cal + '</span></p></div>';
  }
  function links(inv) {
    var q = encodeURIComponent;
    var google = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + q(inv.title) + '&dates=' + inv.start + '/' + inv.stop +
      '&details=' + q(inv.text) + '&location=' + q(inv.where);
    function iso(s) { return s.replace(/(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z/, '$1-$2-$3T$4:$5:$6Z'); }
    var outlook = 'https://outlook.live.com/calendar/0/deeplink/compose?path=%2Fcalendar%2Faction%2Fcompose&rru=addevent&subject=' + q(inv.title) +
      '&startdt=' + q(iso(inv.start)) + '&enddt=' + q(iso(inv.stop)) + '&body=' + q(inv.text) + '&location=' + q(inv.where);
    return { google: google, outlook: outlook };
  }
  function ics(inv) {
    function line(s) { return String(s).replace(/[,;\\]/g, '\\$&'); }
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ConTech OS//Prototype//EN', 'METHOD:REQUEST', 'BEGIN:VEVENT',
      'UID:' + inv.start + '-' + inv.to.key + '@contechos.example', 'DTSTAMP:' + inv.start, 'DTSTART:' + inv.start, 'DTEND:' + inv.stop,
      'SUMMARY:' + line(inv.title), 'LOCATION:' + line(inv.where), 'DESCRIPTION:' + line(inv.text),
      'ORGANIZER;CN=' + ME.name + ':mailto:' + ME.email, 'ATTENDEE;CN=' + inv.to.name + ';RSVP=TRUE:mailto:' + inv.to.email,
      'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  }

  Proto.screen('event-meet', {
    tab: null,
    render: function () {
      var g = guest(Proto.state.meetWith), e = ev(), s = S(), sent = s.asked[g.key];
      function chips(name, list, label, first) {
        return '<p class="label em-l">' + label + '</p><div class="chips el-chips" role="group" data-pick="' + name + '">' +
          list.map(function (x, i) { var v = typeof x === 'string' ? x : x[0];
            return '<button class="chip" type="button" data-v="' + i + '" aria-pressed="' + (first && i === 0) + '">' + v + '</button>'; }).join('') + '</div>';
      }
      var who = '<div class="em-meet-who">' + face(g) + '<span class="et-what"><span class="et-title">' + g.name + '</span><span class="cap">' + g.role + ' · ' + g.company + '</span></span>' +
        (g.fit ? '<span class="em-fit">' + g.fit + '%</span>' : '') + '</div>';
      if (sent) return page('el-flow em-meet', Proto.header({ back: true, title: 'Meeting asked' }) + who + sentHtml(sent));
      return page('el-flow em-meet', Proto.header({ back: true, title: 'Ask to meet' }) + who +
        '<p class="cap el-note">At ' + e.full + '. 20 minutes. ' + g.name.replace('Dr. ', '').split(' ')[0] + ' gets a calendar invite and says yes or picks another time.</p>' +
        (e.days.length > 1 ? chips('day', e.days, 'Day', true) : '') + chips('time', e.times, e.days.length > 1 ? 'Time' : 'When, today', false) + chips('spot', e.spots, 'Where', true) +
        '<div class="em-preview"></div>' +
        '<div class="el-end"><button class="btn btn-primary" type="button" data-send disabled>' + icon('calendar') + 'Send invite</button></div>');
    },
    mount: function (root) {
      var g = guest(Proto.state.meetWith), e = ev(), send = root.querySelector('[data-send]');
      function picked(name) { var c = root.querySelector('[data-pick="' + name + '"] [aria-pressed="true"]'); return c ? +c.getAttribute('data-v') : (name === 'day' ? 0 : -1); }
      function current() { var t = picked('time'); return t < 0 ? null : invite(g, e.days[picked('day')], e.times[t], e.spots[picked('spot')]); }
      function preview() { var inv = current(); root.querySelector('.em-preview').innerHTML = inv ? cardHtml(inv) : ''; send.disabled = !inv; }
      function wireSent() {
        var b = root.querySelector('[data-ics]');
        if (b) b.addEventListener('click', function () {
          var inv = S().asked[g.key], url = URL.createObjectURL(new Blob([ics(inv)], { type: 'text/calendar' }));
          var a = document.createElement('a'); a.href = url; a.download = 'contechos-meeting-' + g.key + '.ics';
          document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
          Proto.toast('Calendar file saved. Open it to add the meeting.');
        });
      }
      if (send) {
        root.addEventListener('click', function (ev2) {
          var c = ev2.target.closest('[data-pick] .chip');
          if (c) { c.parentElement.querySelectorAll('.chip').forEach(function (b) { b.setAttribute('aria-pressed', String(b === c)); }); preview(); return; }
          if (ev2.target.closest('[data-send]') && !send.disabled) {
            var inv = current();
            S().asked[g.key] = inv;
            root.querySelector('.app-body').innerHTML = Proto.header({ back: true, title: 'Meeting asked' }) + root.querySelector('.em-meet-who').outerHTML + sentHtml(inv);
            wireSent();
          }
        });
      } else wireSent();
    }
  });
  function sentHtml(inv) {
    var l = links(inv), first = inv.to.name.replace('Dr. ', '').split(' ')[0];
    return '<div class="em-sent er-in"><p class="em-sent-h">' + icon('check') + '<span>Invite sent to ' + first + '’s ' + inv.to.cal + ' calendar</span></p>' +
      '<p class="cap">' + inv.to.email + ' · they say yes or pick another time. You get a notice either way.</p></div>' +
      cardHtml(inv) +
      '<p class="label em-l">Add it to your calendar</p>' +
      '<div class="em-cals">' +
        '<a class="btn btn-secondary" href="' + l.google + '" target="_blank" rel="noopener">Google Calendar</a>' +
        '<a class="btn btn-secondary" href="' + l.outlook + '" target="_blank" rel="noopener">Outlook</a>' +
        '<button class="btn btn-secondary" type="button" data-ics>Apple or other (.ics)</button></div>' +
      '<p class="cap el-note">Google and Outlook open their own page, filled in; you press Save there. Nothing is shared until you do.</p>' +
      '<div class="el-end"><button class="btn btn-primary" type="button" data-back>Done' + icon('arrow') + '</button></div>';
  }

  /* ---------- event-chat: one group chat per event; everyone checked in can read it, guests you invite join it ---------- */
  var CHAT = [
    { name: 'Infra Mexico Network', role: 'Organiser', at: '09:02', text: 'Welcome to ConTech Connect. Doors are open; coffee is in Hall C.' },
    { name: 'Rosa Delgado', role: 'Red Ferroviaria Sur', at: '10:48', text: 'Anyone else working on settlement monitoring for cuttings? Happy to compare notes at lunch.' },
    { name: 'Diego Ramos', role: 'GeoTrack Systems', at: '11:05', text: 'Yes, us. We are at Innovation Hall, room B from 14:00.' },
    { name: 'Infra Mexico Network', role: 'Organiser', at: '11:58', text: 'The 13:00 lunch table on rail operators has 4 seats left.' },
    { name: 'Paula Ibarra', role: 'Cementos Bajío', at: '12:04', text: 'Is the round table on pilots recorded? I have a clash at 16:00.' }
  ];
  function chat() { return Proto.state.emChat || (Proto.state.emChat = CHAT.slice()); }
  function bubble(m) {
    var me = m.name === 'You';
    return '<li class="nx-msg nx-msg-' + (me ? 'me' : 'them') + '">' + (me ? '' : '<span class="label em-from">' + esc(m.name) + ' · ' + esc(m.role) + '</span>') +
      '<p>' + esc(m.text) + '</p><span class="cap">' + m.at + '</span></li>';
  }
  Proto.screen('event-chat', {
    tab: null,
    render: function () {
      Proto.state.guestsOf = 'live';
      var inv = S().invited, n = Object.keys(inv).filter(function (k) { return inv[k]; }).length;
      return page('nx-chat em-chatpage', Proto.header({ back: true, title: 'Event chat' }) +
        '<div class="em-chat-head"><span class="cap">' + ev().name + ' · ' + (86 + n) + ' people' + (n ? ' · ' + n + ' invited by you' : '') + '</span>' +
          '<button class="go" type="button" data-go="event-mode">' + icon('users') + 'Invite people</button></div>' +
        '<div class="nx-thread" data-thread><p class="label nx-day">Today</p><ul class="nx-msgs" data-msgs>' + chat().map(bubble).join('') + '</ul></div>' +
        '<form class="nx-send" data-sendchat><div class="field"><label class="sr" for="em-msg">Message</label>' +
          '<input id="em-msg" type="text" autocomplete="off" placeholder="Write to everyone here"></div>' +
          '<button class="btn btn-primary btn-square" type="submit" aria-label="Send">' + icon('arrow') + '</button></form>');
    },
    mount: function (root) {
      var thread = root.querySelector('[data-thread]'), input = root.querySelector('#em-msg');
      thread.scrollTop = thread.scrollHeight;
      root.querySelector('[data-sendchat]').addEventListener('submit', function (e) {
        e.preventDefault();
        var text = input.value.trim();
        if (!text) { input.focus(); return; }
        var m = { name: 'You', role: 'MetroBuild', at: 'Now', text: text };
        chat().push(m);
        root.querySelector('[data-msgs]').insertAdjacentHTML('beforeend', bubble(m));
        root.querySelector('[data-msgs]').lastElementChild.classList.add('nx-new');
        input.value = ''; thread.scrollTop = thread.scrollHeight;
      });
    }
  });
})();
