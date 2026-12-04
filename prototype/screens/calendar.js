/* ConTech OS prototype: the Calendar (Veeraj, 4 Dec 2026), in the Events tab.
   One place for your events and your meetings: a week strip, then the day in time order.
   Meetings and their status come from js/social.js; events from the Events list (screens/events.js).
   Design: docs/superpowers/specs/2026-12-04-meetings-calendar-chats-design.md. Demo "today" is Wed 2 Dec 2026. */
(function () {
  'use strict';

  var TODAY = '2026-12-02';
  /* the days each event runs (the list keeps its dates as words) */
  var EV_DAYS = {
    live: ['2026-12-02', '2026-12-03'], forum: ['2026-11-18'], bogota: ['2026-12-16'], monterrey: ['2027-02-05'],
    bajio: ['2027-02-18', '2027-02-19'], lima: ['2027-03-11', '2027-03-12'], santiago: ['2027-04-09']
  };
  var SHOW = { live: 1, booked: 1, past: 1 };   /* events you are at, booked on, or went to */
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var WD = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  function icon(name) { return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function face(p) {
    return '<span class="avatar">' + (p.photo ? '<img alt="" src="' + Proto.photo(p.photo) + '">' : p.name.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2)) + '</span>';
  }
  function first(p) { return p.name.replace('Dr. ', '').split(' ')[0]; }

  /* dates as 'YYYY-MM-DD', counted in UTC so the computer's time zone never moves a day */
  function toDate(iso) { var p = iso.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
  function toIso(d) { return d.toISOString().slice(0, 10); }
  function addDays(iso, n) { var d = toDate(iso); d.setUTCDate(d.getUTCDate() + n); return toIso(d); }
  function weekStart(iso) { var d = toDate(iso), wd = (d.getUTCDay() + 6) % 7; return addDays(iso, -wd); }
  function dayWord(iso) { var d = toDate(iso); return WD[(d.getUTCDay() + 6) % 7] + ' ' + d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()].slice(0, 3); }

  /* what is on a day: events first by start time, then meetings, all in time order */
  function eventsOn(iso) {
    return Object.keys(EV_DAYS).filter(function (id) {
      return EV_DAYS[id].indexOf(iso) > -1 && SHOW[Proto.evStatus ? Proto.evStatus(id) : ''];
    }).map(function (id) {
      var e = Proto.evFind(id), start = (e.hours || '09:00').slice(0, 5);
      return { kind: 'event', id: id, time: start, title: e.name, sub: e.place || e.city || '', status: Proto.evStatus(id) };
    });
  }
  function meetingsOn(iso) {
    return Proto.meetings().filter(function (m) { return m.iso === iso && m.status !== 'declined'; })
      .map(function (m) { return { kind: 'meet', id: m.id, time: m.time, m: m }; });
  }
  function itemsOn(iso) { return eventsOn(iso).concat(meetingsOn(iso)).sort(function (a, b) { return a.time < b.time ? -1 : a.time > b.time ? 1 : 0; }); }
  function hasItems(iso) { return itemsOn(iso).length > 0; }
  /* the next day after `iso` with anything on, looking up to a year ahead */
  function nextBusy(iso) { for (var i = 1; i <= 366; i++) { var d = addDays(iso, i); if (hasItems(d)) return d; } return null; }

  var TAG = { waiting: 'Waiting', accepted: 'Accepted', invited: 'Asks you', live: 'Live now', booked: 'Booked', past: 'Went' };
  function tag(st) { return '<span class="so-tag so-tag-' + st + '">' + TAG[st] + '</span>'; }

  function rowHtml(it) {
    if (it.kind === 'event') {
      return '<li><button class="cal-row cal-ev" type="button" data-cal-ev="' + it.id + '"><span class="cal-t">' + it.time + '</span>' +
        '<span class="cal-what"><span class="cal-title">' + esc(it.title) + '</span><span class="cap">' + esc(it.sub) + '</span>' + tag(it.status) + '</span>' + icon('chevron') + '</button></li>';
    }
    var m = it.m;
    return '<li><div class="cal-row cal-meet" role="button" tabindex="0" data-cal-meet="' + m.id + '"><span class="cal-t">' + m.time + '</span>' +
      '<span class="cal-what"><span class="cal-who">' + face(m.with) + '<span class="cal-title">' + (m.status === 'invited' ? esc(m.with.name) + ' wants to meet' : 'Meet ' + esc(m.with.name)) + '</span></span>' +
        '<span class="cap">' + m.time + ' to ' + m.end + ' · ' + esc(m.spot) + '</span>' + tag(m.status) +
        (m.status === 'invited' ? '<span class="cal-acts"><button class="btn btn-dark cal-yes" type="button" data-cal-yes="' + m.id + '">Accept</button>' +
          '<button class="btn btn-secondary" type="button" data-cal-no="' + m.id + '">Decline</button></span>' : '') +
      '</span>' + icon('chevron') + '</div></li>';
  }

  function calHtml() {
    var day = Proto.state.calDay || TODAY, start = weekStart(day), d0 = toDate(day);
    var week = [0, 1, 2, 3, 4, 5, 6].map(function (i) { return addDays(start, i); });
    var nb = nextBusy(day), items = itemsOn(day);
    return '<div class="cal-month"><button class="cal-arrow" type="button" data-cal-week="-1" aria-label="Last week">' + icon('chevron-left') + '</button>' +
        '<h2 class="cal-m">' + MONTHS[d0.getUTCMonth()] + ' ' + d0.getUTCFullYear() + '</h2>' +
        '<button class="cal-arrow" type="button" data-cal-week="1" aria-label="Next week">' + icon('chevron') + '</button></div>' +
      '<div class="cal-week" role="group" aria-label="Days">' + week.map(function (iso, i) {
        var dd = toDate(iso);
        return '<button class="cal-day' + (iso === TODAY ? ' is-today' : '') + '" type="button" data-cal-day="' + iso + '" aria-pressed="' + (iso === day) + '">' +
          '<span class="cal-wd">' + WD[i].charAt(0) + '</span><span class="cal-dn">' + dd.getUTCDate() + '</span>' +
          '<span class="cal-dot' + (hasItems(iso) ? ' on' : '') + '" aria-hidden="true"></span></button>';
      }).join('') + '</div>' +
      '<div class="cal-dayhead"><span class="label">' + (day === TODAY ? 'Today · ' : '') + dayWord(day) + '</span>' +
        (nb ? '<button class="go cal-next" type="button" data-cal-day="' + nb + '">Next: ' + dayWord(nb).replace(/^\w+ /, '') + icon('arrow') + '</button>' : '') + '</div>' +
      (items.length ? '<ul class="cal-list">' + items.map(rowHtml).join('') + '</ul>'
        : '<div class="cal-empty"><p class="cal-title">Nothing planned</p><p class="cap">Meetings you ask for, or say yes to, land here.</p>' +
          '<a class="go" href="#/event-mode" data-go="event-mode">Find people to meet' + icon('arrow') + '</a></div>');
  }

  Proto.screen('calendar', {
    tab: 'events',
    render: function () {
      return '<div class="app-body cal">' + Proto.header({ back: true, title: 'Calendar' }) + '<div class="cal-slot">' + calHtml() + '</div></div>';
    },
    mount: function (root) {
      var slot = root.querySelector('.cal-slot');
      function paint() { if (document.body.contains(slot)) slot.innerHTML = calHtml(); }
      Proto.onMeetings = paint;
      /* a "Waiting" that turns "Accepted" while you look: redraw only when a meeting changes */
      function sig() { return Proto.meetings().map(function (m) { return m.id + m.status; }).join(','); }
      var last = sig();
      var timer = setInterval(function () { var s = sig(); if (s !== last) { last = s; paint(); } }, 1000);
      root.addEventListener('keydown', function (e) {
        var row = e.target.closest && e.target.closest('[data-cal-meet]');
        if (row && e.target === row && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault(); Proto.state.meetingOpen = row.getAttribute('data-cal-meet'); Proto.go('meeting-view');
        }
      });
      root.addEventListener('click', function (e) {
        var t;
        if ((t = e.target.closest('[data-cal-yes]'))) { Proto.respondMeeting(t.getAttribute('data-cal-yes'), 'accepted'); paint(); return; }
        if ((t = e.target.closest('[data-cal-no]'))) { Proto.respondMeeting(t.getAttribute('data-cal-no'), 'declined'); paint(); return; }
        if ((t = e.target.closest('[data-cal-week]'))) { Proto.state.calDay = addDays(Proto.state.calDay || TODAY, 7 * +t.getAttribute('data-cal-week')); paint(); return; }
        if ((t = e.target.closest('[data-cal-day]'))) { Proto.state.calDay = t.getAttribute('data-cal-day'); paint(); return; }
        if ((t = e.target.closest('[data-cal-meet]'))) { Proto.state.meetingOpen = t.getAttribute('data-cal-meet'); Proto.go('meeting-view'); return; }
        if ((t = e.target.closest('[data-cal-ev]'))) {
          var id = t.getAttribute('data-cal-ev');
          if (id === 'live' || id === 'bajio' || id === 'forum') { Proto.state.evSel = id; Proto.go('event-moment'); }
          else { Proto.state.evOpen = id; Proto.go('event-page'); }
        }
      });
      return function () { clearInterval(timer); if (Proto.onMeetings === paint) Proto.onMeetings = null; };
    }
  });

  /* one meeting: who, when, where, its status; Accept / Decline when they asked you; your own calendars when you asked */
  Proto.screen('meeting-view', {
    tab: 'events',
    render: function () {
      var m = Proto.meetingById(Proto.state.meetingOpen) || Proto.meetings()[0];
      var l = m.inv && Proto.calLinks ? Proto.calLinks(m.inv) : null;
      return '<div class="app-body cal cal-mv">' + Proto.header({ back: true, title: 'Meeting' }) +
        '<div class="so-who cal-mv-who">' + face(m.with) + '<span class="so-what"><span class="so-row-t">' + esc(m.with.name) + '</span>' +
          '<span class="cap">' + esc(m.with.role) + ' · ' + esc(m.with.company) + '</span></span>' + tag(m.status === 'declined' ? 'past' : m.status).replace('Went', 'Declined') + '</div>' +
        '<dl class="cal-facts"><div><dt class="label">When</dt><dd>' + esc(m.day) + ', ' + m.time + ' to ' + m.end + ' (CST)</dd></div>' +
          '<div><dt class="label">Where</dt><dd>' + esc(m.spot) + '</dd></div>' +
          '<div><dt class="label">Asked by</dt><dd>' + (m.dir === 'in' ? esc(m.with.name) : 'You') + '</dd></div></dl>' +
        (m.status === 'invited'
          ? '<div class="cal-acts cal-acts-big"><button class="btn btn-primary" type="button" data-mv="accepted">Accept</button><button class="btn btn-secondary" type="button" data-mv="declined">Decline</button></div>'
          : '<p class="cap">' + (m.status === 'waiting' ? first(m.with) + ' has your invite. You get a notice when they answer.' : m.status === 'accepted' ? 'On your ConTech OS calendar. ' + first(m.with) + ' has it too.' : 'You said no to this one.') + '</p>') +
        (l ? '<p class="label em-l">Add it to your own calendar</p><div class="em-cals">' +
          '<a class="btn btn-secondary" href="' + l.google + '" target="_blank" rel="noopener">Google Calendar</a>' +
          '<a class="btn btn-secondary" href="' + l.outlook + '" target="_blank" rel="noopener">Outlook</a>' +
          '<button class="btn btn-secondary" type="button" data-mv-ics>Apple or other (.ics)</button></div>' : '') +
        '<div class="el-end"><button class="btn btn-secondary" type="button" data-mv-dm>' + icon('message') + 'Message ' + esc(first(m.with)) + '</button></div></div>';
    },
    mount: function (root) {
      var m = Proto.meetingById(Proto.state.meetingOpen) || Proto.meetings()[0];
      root.addEventListener('click', function (e) {
        var t;
        if ((t = e.target.closest('[data-mv]'))) { Proto.respondMeeting(m.id, t.getAttribute('data-mv')); Proto.back(); return; }
        if (e.target.closest('[data-mv-dm]')) { Proto.openDm(m.with); return; }
        if (e.target.closest('[data-mv-ics]') && m.inv) {
          var url = URL.createObjectURL(new Blob([Proto.calIcs(m.inv)], { type: 'text/calendar' }));
          var a = document.createElement('a'); a.href = url; a.download = 'contechos-meeting-' + m.with.key + '.ics';
          document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
          Proto.toast('Calendar file saved. Open it to add the meeting.');
        }
      });
    }
  });
})();
