/* ConTech OS prototype: Events and REX (owner: events-rex).
   Screens: events, event, event-checkin, meeting, rex, rex-detail, rex-add. Demo data only. */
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

  var state = { checkedIn: false, proposed: null };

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
  function proof(level) {
    var text = { gold: 'Gold · Third-party verified', silver: 'Silver · Client-confirmed',
      bronze: 'Bronze · Self-declared with figures', qual: 'Qualitative · Narrative only' }[level];
    return '<span class="proof er-proof er-proof-' + level + '">' + icon('proof') + text + '</span>';
  }
  function slot(s) {
    return '<button class="ev-slot" type="button" data-go="' + s.go + '">' +
      '<span class="ev-time"><span class="data">' + s.time + '</span>' + (s.flag ? '<span class="label">' + s.flag + '</span>' : '') + '</span>' +
      '<span class="ev-what"><span class="ev-title">' + s.title + '</span><span class="cap">' + s.where + '</span></span>' +
      icon('chevron') + '</button>';
  }
  function personRow(p) {
    return '<button class="ev-person" type="button" data-go="person">' +
      '<span class="avatar">' + img(p.photo, p.name) + '</span>' +
      '<span class="ev-what"><span class="ev-title">' + p.name + '</span><span class="cap">' + p.role + '</span>' +
      '<span class="ev-why">' + p.why + '</span></span>' + icon('chevron') + '</button>';
  }
  function checkLine() {
    return state.checkedIn
      ? '<dl class="kv"><dt class="label">Check-in</dt><dd class="data er-ok">' + icon('check') + 'You are checked in</dd></dl>' +
        '<button class="go" type="button" data-go="event-checkin">Show ticket' + icon('arrow') + '</button>'
      : '<dl class="kv"><dt class="label">Check-in</dt><dd class="data">Not checked in yet</dd></dl>' +
        '<button class="go" type="button" data-go="event-checkin">Check in' + icon('arrow') + '</button>';
  }

  var PEOPLE = [
    { name: 'Diego Ramos', role: 'Deployment lead · GeoTrack Systems', photo: 'surveyor',
      why: 'You need earthworks monitoring. Diego has deployed it on rail with a local team.' },
    { name: 'Maya Laurent', role: 'Solutions director · InfraVision AI', photo: 'maya',
      why: 'You need monitoring analytics. Maya needs a local partner in Mexico.' }
  ];

  var TODAY = [
    { time: '11:00', flag: 'Next', title: 'Field proof: earthworks monitoring on live corridors', where: 'Room B · 45 minutes', go: 'event' },
    { time: '14:30', title: 'Meet GeoTrack', where: 'Networking zone · Diego Ramos', go: 'person' },
    { time: '16:00', title: 'Round table: who pays for a pilot', where: 'Main stage · 60 minutes', go: 'event' }
  ];

  var DAYS = [
    { key: 'd1', chip: 'Wed 2 Dec', slots: [
      { time: '09:00', title: 'Doors and check-in', where: 'Hall entrance', go: 'event-checkin' },
      { time: '09:30', title: 'Opening: the state of rail in Mexico', where: 'Main stage · 60 minutes', go: 'rex' },
      TODAY[0], TODAY[1], TODAY[2]
    ] },
    { key: 'd2', chip: 'Thu 3 Dec', slots: [
      { time: '09:00', title: 'Site visit briefing', where: 'Hall entrance · 30 minutes', go: 'event-checkin' },
      { time: '10:00', flag: 'Yours', title: 'Intro call: Railway monitoring', where: 'Video call · Maya Laurent', go: 'meeting' },
      { time: '11:30', title: 'Pilot showcase: six weeks, one decision', where: 'Main stage · 45 minutes', go: 'rex-detail' },
      { time: '15:00', title: 'Closing and follow-ups', where: 'Main stage · 30 minutes', go: 'nfc' }
    ] }
  ];

  /* ---------- events (top-level) ---------- */

  Proto.screen('events', {
    tab: 'events',
    render: function () {
      return page('ev-home',
        Proto.header({}) +
        '<h1 class="disp loud">Meet them<br>in person.</h1>' +
        '<button class="hero ev-hero" type="button" data-go="event">' +
          img('woman-yellow', 'Two site engineers in hard hats and high-visibility vests') + '<span class="shade"></span>' +
          '<span class="hero-text"><span class="label">Today · Day 1 of 2</span><h2>' + EVENT.name + '</h2>' +
          '<p>' + EVENT.dates + ' · ' + EVENT.place + '</p></span>' +
        '</button>' +
        '<div class="ev-check">' + checkLine() + '</div>' +
        '<button class="btn btn-primary" type="button" data-go="nfc">' + icon('qr') + 'Exchange contacts</button>' +

        sub('Your agenda today', '<a data-go="event" href="#/event">Full agenda</a>') +
        '<div class="ev-list">' + TODAY.map(slot).join('') + '</div>' +

        sub('Meetings') +
        '<div class="card single ev-meet">' +
          '<button class="rowitem" type="button" data-go="meeting"><span class="avatar">' + img('maya', 'Maya Laurent') + '</span>' +
            '<span class="ev-what"><span class="ev-title">Maya Laurent</span><span class="cap">Solutions director · InfraVision AI</span></span>' + icon('chevron') + '</button>' +
          '<p class="note"><span class="when">' + icon('calendar') + 'Tomorrow, 10:00 AM (CST)</span><span>Intro call</span></p>' +
        '</div>' +

        sub('People to meet here') +
        '<div class="ev-list">' + PEOPLE.map(personRow).join('') + '</div>'
      );
    }
  });

  /* ---------- event (detail) ---------- */

  Proto.screen('event', {
    tab: 'events',
    render: function () {
      return page('ev-detail',
        Proto.header({ back: true, title: 'Event' }) +
        '<figure class="er-bleed">' + img('rail-site', 'A railway construction site') + '</figure>' +
        '<p class="label er-eyebrow">Today · Day 1 of 2</p>' +
        '<h2 class="er-title">' + EVENT.name + '</h2>' +
        '<dl class="er-facts">' +
          '<div><dt class="label">Date</dt><dd class="data">' + EVENT.dates + '</dd></div>' +
          '<div><dt class="label">Hours</dt><dd class="data">09:00 to 18:00 (CST)</dd></div>' +
          '<div class="wide"><dt class="label">Place</dt><dd class="data">' + EVENT.place + '</dd></div>' +
        '</dl>' +
        '<div class="er-actions">' +
          '<button class="btn btn-primary" type="button" data-go="nfc">' + icon('qr') + 'Exchange contacts</button>' +
          '<button class="btn btn-secondary" type="button" data-go="event-checkin">' + (state.checkedIn ? 'Show ticket' : 'Check in') + '</button>' +
        '</div>' +

        sub('About') +
        '<p class="er-text">' + EVENT.about + '</p>' +

        sub('Who is there') +
        '<dl class="er-facts er-facts-3">' +
          '<div><dt class="label">Attendees</dt><dd class="data">120</dd></div>' +
          '<div><dt class="label">Companies</dt><dd class="data">34</dd></div>' +
          '<div><dt class="label">Matches</dt><dd class="data">2</dd></div>' +
        '</dl>' +
        '<div class="ev-list">' + PEOPLE.map(personRow).join('') + '</div>' +

        sub('Agenda') +
        '<div class="chips ev-days" role="group" aria-label="Day">' +
          DAYS.map(function (d, i) {
            return '<button class="chip" type="button" data-day="' + d.key + '" aria-pressed="' + (i === 0) + '">' + d.chip + '</button>';
          }).join('') +
        '</div>' +
        DAYS.map(function (d, i) {
          return '<div class="ev-list ev-day" data-day-list="' + d.key + '"' + (i ? ' hidden' : '') + '>' + d.slots.map(slot).join('') + '</div>';
        }).join('')
      );
    },
    mount: function (root) {
      var chips = root.querySelector('.ev-days');
      chips.addEventListener('click', function (e) {
        var chip = e.target.closest('.chip');
        if (!chip) return;
        chips.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        root.querySelectorAll('[data-day-list]').forEach(function (l) { l.hidden = l.getAttribute('data-day-list') !== chip.getAttribute('data-day'); });
      });
    }
  });

  /* ---------- event-checkin (the ticket) ---------- */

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
      return page('ev-ticket-page',
        Proto.header({ back: true, title: 'Your ticket' }) +
        '<article class="card ev-ticket">' +
          '<header class="ev-ticket-head"><p class="label">Ticket · Day 1 of 2</p>' +
            '<h2 class="er-title">' + EVENT.name + '</h2>' +
            '<p class="cap">' + EVENT.dates + ' · ' + EVENT.place + '</p></header>' +
          '<div class="ev-qr-box">' + qr() + '</div>' +
          '<footer class="ev-ticket-foot">' +
            '<dl class="kv"><dt class="label">Attendee</dt><dd class="data">John Carter</dd></dl>' +
            '<p class="cap">Project director · MetroBuild</p>' +
          '</footer>' +
        '</article>' +
        '<div class="ev-checkin-action" aria-live="polite">' + checkinAction() + '</div>'
      );
    },
    mount: function (root) {
      var box = root.querySelector('.ev-checkin-action');
      box.addEventListener('click', function (e) {
        if (!e.target.closest('[data-checkin]')) return;
        state.checkedIn = true;
        box.innerHTML = checkinAction();
      });
    }
  });

  function checkinAction() {
    return state.checkedIn
      ? '<p class="ev-done er-in"><span class="er-ok">' + icon('check') + '</span><span><span class="data">Checked in at 09:12</span>' +
        '<span class="cap">Show this code at the door if staff ask for it.</span></span></p>' +
        '<button class="btn btn-secondary er-in" type="button" data-go="events">Back to the event</button>'
      : '<p class="cap ev-hint">Check in when you arrive. Your profile sharing settings do not change.</p>' +
        '<button class="btn btn-primary" type="button" data-checkin>Check in</button>';
  }

  /* ---------- meeting ---------- */

  var TIMES = ['Tomorrow, 11:30 AM', 'Tomorrow, 3:30 PM', 'Fri 4 Dec, 10:00 AM'];

  function proposedLine() {
    return state.proposed
      ? '<p class="cap er-in">New time proposed: ' + state.proposed + ' (CST). Your original time stays booked until Maya accepts.</p>'
      : '';
  }

  Proto.screen('meeting', {
    tab: 'events',
    render: function () {
      return page('ev-meeting',
        Proto.header({ back: true, title: 'Meeting' }) +
        '<p class="label er-eyebrow er-first">Intro call</p>' +
        '<h2 class="er-title">Railway monitoring</h2>' +
        '<button class="ev-who" type="button" data-go="person">' +
          '<span class="thumb ev-face">' + img('maya', 'Maya Laurent on site, in an orange hard hat') + '</span>' +
          '<span class="ev-what"><span class="label">With</span><span class="ev-title">Maya Laurent</span>' +
          '<span class="cap">Solutions director · InfraVision AI</span></span>' + icon('chevron') +
        '</button>' +
        '<dl class="er-facts">' +
          '<div class="wide"><dt class="label">When</dt><dd class="data">Tomorrow, 10:00 AM (CST)</dd><dd class="ev-proposed" aria-live="polite">' + proposedLine() + '</dd></div>' +
          '<div><dt class="label">Length</dt><dd class="data">30 minutes</dd></div>' +
          '<div><dt class="label">How</dt><dd class="data er-ico">' + icon('er-video') + 'Video call</dd></div>' +
        '</dl>' +
        '<div class="er-actions">' +
          '<button class="btn btn-primary" type="button" data-cal>' + icon('er-calplus') + 'Add to calendar</button>' +
          '<button class="btn btn-secondary" type="button" data-resched aria-expanded="false">Reschedule</button>' +
        '</div>' +
        '<p class="cap ev-join">The link to join opens here 10 minutes before the call.</p>' +
        '<div class="ev-resched" hidden>' +
          '<p class="label">Pick a new time (CST)</p>' +
          '<div class="chips ev-times" role="group" aria-label="New time">' +
            TIMES.map(function (t) { return '<button class="chip" type="button" aria-pressed="false">' + t + '</button>'; }).join('') +
          '</div>' +
          '<div class="er-actions">' +
            '<button class="btn btn-dark" type="button" data-send disabled>Send new time</button>' +
            '<button class="btn btn-secondary" type="button" data-keep>Keep current time</button>' +
          '</div>' +
        '</div>' +

        sub('Agenda') +
        '<ol class="ev-agenda">' +
          '<li><span class="label">01</span><span>Your earthworks monitoring need on the Mexico corridor.</span></li>' +
          '<li><span class="label">02</span><span>Where InfraVision AI analytics fit, and who the local partner could be.</span></li>' +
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
      root.addEventListener('click', function (e) {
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
          Proto.toast('New time sent to Maya');
        }
      });
    }
  });

  /* ---------- rex (top-level library) ---------- */

  var CASES = [
    { photo: 'earth-silhouette', alt: 'An excavator arm against the evening sky', level: 'silver', tags: 'verified rail earthworks monitoring',
      title: 'Earthworks deformation monitoring, Querétaro rail corridor', by: 'GeoTrack Systems', place: 'Querétaro, Mexico',
      label: 'Survey time per km', value: '42% less' },
    { photo: 'earth-golden', alt: 'Earthmoving at golden hour', level: 'gold', tags: 'verified earthworks monitoring',
      title: 'Cut and fill volumes tracked by drone, Bajío highway', by: 'GeoTrack Systems', place: 'Guanajuato, Mexico',
      label: 'Volume error against survey', value: 'Under 2%' },
    { photo: 'rail-machinery', alt: 'Track machinery on a railway', level: 'bronze', tags: 'rail monitoring',
      title: 'Embankment settlement alerts, Toluca commuter line', by: 'InfraVision AI', place: 'Toluca, Mexico',
      label: 'Warning before movement', value: '9 days' },
    { photo: 'rail-telehandler', alt: 'A telehandler beside stacked sleepers', level: 'silver', tags: 'verified rail',
      title: 'Track geometry survey with a rail-mounted scanner', by: 'Provider not named', place: 'Lyon, France',
      label: 'Night possessions needed', value: '3 down to 1' },
    { photo: 'earth-sunset', alt: 'An earthworks site at sunset', level: 'qual', tags: 'earthworks',
      title: 'Compaction monitoring on a logistics platform', by: 'Provider not named', place: 'Monterrey, Mexico',
      label: 'Result', value: 'Mixed' }
  ];

  Proto.screen('rex', {
    tab: 'rex',
    render: function () {
      return page('rx-home',
        Proto.header({}) +
        '<h1 class="disp loud">Proof from<br>the field.</h1>' +
        '<p class="rx-intro">REX is Return on Experience: what was deployed, where, and what it measured.</p>' +
        '<div class="chips rx-chips" role="group" aria-label="Show">' +
          [['all', 'All'], ['verified', 'Verified'], ['rail', 'Rail'], ['earthworks', 'Earthworks'], ['monitoring', 'Monitoring']].map(function (c, i) {
            return '<button class="chip" type="button" data-filter="' + c[0] + '" aria-pressed="' + (i === 0) + '">' + c[1] + '</button>';
          }).join('') +
        '</div>' +
        '<div class="rx-count"><p class="label" aria-live="polite"><span data-count>' + CASES.length + '</span> field cases</p>' +
          '<button class="go" type="button" data-go="rex-add">' + icon('plus') + 'Add field proof</button></div>' +
        '<div class="rx-list">' +
          CASES.map(function (c) {
            return '<button class="rx-case" type="button" data-go="rex-detail" data-tags="' + c.tags + '">' +
              '<span class="rx-photo">' + img(c.photo, c.alt) + '</span>' +
              proof(c.level) +
              '<span class="rx-title">' + c.title + '</span>' +
              '<span class="cap">' + c.by + ' · ' + c.place + '</span>' +
              '<span class="rx-result"><span class="kv"><span class="label">' + c.label + '</span><span class="data">' + c.value + '</span></span>' + icon('arrow') + '</span>' +
            '</button>';
          }).join('') +
        '</div>'
      );
    },
    mount: function (root) {
      var chips = root.querySelector('.rx-chips');
      chips.addEventListener('click', function (e) {
        var chip = e.target.closest('.chip');
        if (!chip) return;
        var f = chip.getAttribute('data-filter'), shown = 0;
        chips.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        root.querySelectorAll('.rx-case').forEach(function (el) {
          var on = f === 'all' || el.getAttribute('data-tags').split(' ').indexOf(f) > -1;
          el.hidden = !on;
          if (on) shown++;
        });
        root.querySelector('[data-count]').textContent = shown;
      });
    }
  });

  /* ---------- rex-detail (one field case) ---------- */

  Proto.screen('rex-detail', {
    tab: 'rex',
    render: function () {
      return page('rx-detail',
        Proto.header({ back: true, title: 'Field proof' }) +
        '<figure class="er-bleed rx-bleed">' + img('earth-silhouette', 'An excavator arm against the evening sky') + '</figure>' +
        '<p class="er-eyebrow">' + proof('silver') + '</p>' +
        '<h2 class="er-title">Earthworks deformation monitoring, Querétaro rail corridor</h2>' +
        '<dl class="er-facts">' +
          '<div><dt class="label">Client</dt><dd class="data">Rail contractor, not named</dd></div>' +
          '<div><dt class="label">Place</dt><dd class="data">Querétaro, Mexico</dd></div>' +
          '<div><dt class="label">Period</dt><dd class="data">6 weeks, 2026</dd></div>' +
          '<div><dt class="label">Method</dt><dd class="data">Slope sensors and a weekly drone survey</dd></div>' +
        '</dl>' +

        sub('Outcome') +
        '<ul class="rx-figures">' +
          '<li><span class="disp">42%</span><span class="cap">less survey time per km</span></li>' +
          '<li><span class="disp">9</span><span class="cap">days of warning before slope movement</span></li>' +
          '<li><span class="disp">38</span><span class="cap">km of corridor monitored</span></li>' +
        '</ul>' +

        sub('How it was confirmed') +
        '<p class="er-text rx-verify"><span class="er-ok">' + icon('check') + '</span><span>Confirmed by the client’s project director. The figures come from the pilot data, then one-click client validation.</span></p>' +

        sub('Who did the work') +
        '<div class="ev-list">' +
          '<button class="ev-person" type="button" data-go="company"><span class="thumb rx-logo">' + img('rail-site', '') + '</span>' +
            '<span class="ev-what"><span class="ev-title">GeoTrack Systems</span><span class="cap">Rail experience · Local team in Mexico</span></span>' + icon('chevron') + '</button>' +
          '<button class="ev-person" type="button" data-go="person"><span class="avatar">' + img('surveyor', 'Diego Ramos') + '</span>' +
            '<span class="ev-what"><span class="ev-title">Diego Ramos</span><span class="cap">Deployment lead · GeoTrack Systems</span></span>' + icon('chevron') + '</button>' +
        '</div>' +
        '<div class="er-actions rx-cta">' +
          '<button class="btn btn-primary" type="button" data-go="request-intro">Request introduction' + icon('arrow') + '</button>' +
        '</div>' +
        '<p class="cap rx-cta-note">This proof is attached to your need: Smarter railway monitoring.</p>'
      );
    }
  });

  /* ---------- rex-add (short form) ---------- */

  Proto.screen('rex-add', {
    tab: null,
    render: function () {
      return page('rx-add',
        Proto.header({ back: true, title: 'Add field proof' }) +
        '<form class="rx-form" novalidate>' +
          '<p class="er-text er-first">About 3 minutes. Say what was done and what it measured; your client confirms it in one tap.</p>' +
          '<div class="field"><label for="rx-t">Title</label><input id="rx-t" type="text" value="Slope monitoring on a rail embankment"></div>' +
          '<div class="field"><label for="rx-w">What was done</label><textarea id="rx-w" rows="3">Sensors on 4 km of embankment, read every hour for 6 weeks during earthworks.</textarea></div>' +
          '<div class="field"><label for="rx-r">Result</label><input id="rx-r" type="text" placeholder="For example: 42% less survey time"></div>' +
          '<div class="field"><span class="rx-flabel" id="rx-e">Evidence</span>' +
            '<div class="rx-evidence" aria-live="polite">' + dropTile() + '</div></div>' +
          '<div class="field"><label for="rx-c">Who can confirm it</label><input id="rx-c" type="text" placeholder="Client contact, name or email">' +
            '<p class="cap rx-why">Asked so the proof can move from self-declared to client-confirmed.</p></div>' +
          '<button class="btn btn-primary" type="submit">Submit for review</button>' +
        '</form>' +
        '<div class="rx-sent" hidden>' +
          '<span class="rx-sent-mark er-ok">' + icon('check') + '</span>' +
          '<h2 class="er-title">Sent for review</h2>' +
          '<p class="er-text">Your proof is saved as Bronze: self-declared with figures. It becomes Silver when your client confirms it.</p>' +
          '<dl class="er-facts">' +
            '<div><dt class="label">Status</dt><dd class="data">Client validation</dd></div>' +
            '<div><dt class="label">Proof level now</dt><dd class="data">Bronze</dd></div>' +
          '</dl>' +
          '<button class="btn btn-secondary" type="button" data-go="rex">Back to field proof</button>' +
        '</div>'
      );
    },
    mount: function (root) {
      var form = root.querySelector('.rx-form'), sent = root.querySelector('.rx-sent');
      var box = root.querySelector('.rx-evidence');
      box.addEventListener('click', function (e) {
        if (e.target.closest('[data-drop]')) box.innerHTML = fileRow();
        else if (e.target.closest('[data-remove]')) box.innerHTML = dropTile();
      });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        form.hidden = true;
        sent.hidden = false;
        sent.classList.add('er-in');
        root.querySelector('.screen-scroll').scrollTop = 0;
      });
    }
  });

  function dropTile() {
    return '<button class="rx-drop" type="button" data-drop aria-labelledby="rx-e">' + icon('er-upload') +
      '<span class="rx-drop-t">Add a report, photo or data file</span><span class="cap">PDF, image or spreadsheet</span></button>';
  }
  function fileRow() {
    return '<div class="rx-file er-in">' + icon('er-file') +
      '<span class="ev-what"><span class="ev-title">Embankment-monitoring-report.pdf</span><span class="cap">2.4 MB · Added</span></span>' +
      '<button class="rx-remove" type="button" data-remove aria-label="Remove file">' + icon('er-x') + '</button></div>';
  }
})();
