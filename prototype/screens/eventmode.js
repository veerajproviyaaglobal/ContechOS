/* ConTech OS prototype: Event mode (Veeraj, 4 Dec 2026: "see all the guests attending the event, match, schedule a meeting
   or invite them to an community chat feature. Tap and connect"). It lives in the Events tab; while it is on, the shell shows a
   small band on other screens to jump back (js/app.js). Design: docs/superpowers/specs/2026-12-04-events-booking-design.md.
   Screens: event-mode (the guests), event-meet (ask one guest to meet, today at the event), event-chat (the event's group chat).
   Demo data only: 10 of the 120 guests are listed. */
(function () {
  'use strict';

  function icon(name) { return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function face(g) {
    return '<span class="avatar">' + (g.photo ? '<img alt="" src="' + Proto.photo(g.photo) + '">' : g.name.split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2)) + '</span>';
  }
  function page(cls, html) { return '<div class="app-body er em ' + cls + '">' + html + '</div>'; }

  var EVENT = 'ConTech Connect', HERE = 120;
  /* fit = how well they fit your needs (only people who fit show it); fitKey opens their fit card; met = you exchanged contacts */
  var GUESTS = [
    { key: 'diego', name: 'Diego Ramos', role: 'Deployment lead', company: 'GeoTrack Systems', photo: 'surveyor', fit: 92, fitKey: 'geotrack', met: '11:42' },
    { key: 'maya', name: 'Maya Laurent', role: 'Solutions director', company: 'InfraVision AI', photo: 'maya', fit: 88, fitKey: 'infravision', met: '10:15' },
    { key: 'rosa', name: 'Rosa Delgado', role: 'Asset manager', company: 'Red Ferroviaria Sur', photo: 'woman-paper', fit: 85, fitKey: 'rosa' },
    { key: 'ines', name: 'Inés Garza', role: 'Project manager', company: 'Corredor Norte Obras', photo: '', fit: 81, fitKey: 'norte' },
    { key: 'carlos', name: 'Carlos Vega', role: 'Site engineer', company: 'Pavimentos del Golfo', photo: 'rail-man' },
    { key: 'lucia', name: 'Lucía Ortega', role: 'Procurement lead', company: 'Constructora Altiplano', photo: 'woman-white' },
    { key: 'tomas', name: 'Tomás Reyes', role: 'Drone pilot', company: 'AeroMapeo', photo: '' },
    { key: 'elena', name: 'Elena Cruz', role: 'Safety manager', company: 'Vías del Pacífico', photo: 'woman-red' },
    { key: 'andres', name: 'Andrés Molina', role: 'Signalling engineer', company: 'SignalTec', photo: '' },
    { key: 'paula', name: 'Paula Ibarra', role: 'Sustainability lead', company: 'Cementos Bajío', photo: 'woman-yellow' }
  ];
  function guest(key) { return GUESTS.filter(function (g) { return g.key === key; })[0]; }
  function S() { return Proto.state.em || (Proto.state.em = { tab: 'all', q: '', invited: {}, asked: {} }); }

  function inTab(tab) {
    var q = S().q.trim().toLowerCase();
    return GUESTS.filter(function (g) {
      if (tab === 'fit' && !g.fit) return false;
      if (tab === 'met' && !g.met) return false;
      return !q || (g.name + ' ' + g.role + ' ' + g.company).toLowerCase().indexOf(q) > -1;
    }).sort(function (a, b) { return (b.fit || 0) - (a.fit || 0); });
  }

  function row(g) {
    var s = S(), invited = s.invited[g.key], asked = s.asked[g.key];
    return '<li class="em-row">' +
      '<button class="em-who" type="button" data-who="' + g.key + '">' + face(g) +
        '<span class="et-what"><span class="et-title">' + g.name + '</span><span class="cap">' + g.role + ' · ' + g.company + '</span>' +
        (g.met ? '<span class="em-met">' + icon('check') + 'Met at ' + g.met + '</span>' : '') + '</span>' +
        (g.fit ? '<span class="em-fit" title="How well they fit your needs">' + g.fit + '%</span>' : '<span></span>') + '</button>' +
      '<div class="em-acts">' +
        '<button class="em-act" type="button" data-meet="' + g.key + '"' + (asked ? ' aria-pressed="true"' : '') + '>' + icon('bookmark') + (asked ? 'Asked ' + asked : 'Meet') + '</button>' +
        '<button class="em-act" type="button" data-invite="' + g.key + '" aria-pressed="' + !!invited + '">' + icon('message') + (invited ? 'Invited' : 'Invite') + '</button>' +
        '<button class="em-act" type="button" data-connect="' + g.key + '">' + icon('nfc') + 'Connect</button>' +
      '</div></li>';
  }
  function listHtml() {
    var tab = S().tab, list = inTab(tab);
    return (tab === 'fit' && Proto.deck && Proto.deck.left('event').length
        ? '<a class="et-link em-swipe" href="#/event-people" data-go="event-people" data-evdeck="event"><span><span class="et-title">Swipe through them</span>' +
          '<span class="cap">One card at a time, with why they fit</span></span>' + icon('chevron') + '</a>' : '') +
      (list.length ? '<ul class="em-list">' + list.map(row).join('') + '</ul>'
        : '<div class="el-empty"><p class="et-title">No one matches</p><p class="cap">Try a name, a company or a role.</p></div>') +
      (tab === 'all' && !S().q ? '<p class="cap em-more">And ' + (HERE - GUESTS.length) + ' more here. Search to find anyone by name or company.</p>' : '');
  }
  function tabsHtml() {
    var t = [['all', 'All', HERE], ['fit', 'Fit you', GUESTS.filter(function (g) { return g.fit; }).length], ['met', 'Met', GUESTS.filter(function (g) { return g.met; }).length]];
    return '<div class="chips em-tabs" role="group" aria-label="Guests">' + t.map(function (x) {
      return '<button class="chip" type="button" data-emtab="' + x[0] + '" aria-pressed="' + (S().tab === x[0]) + '">' + x[1] + ' <span class="el-n">' + x[2] + '</span></button>';
    }).join('') + '</div>';
  }
  function chat() { return Proto.state.emChat || (Proto.state.emChat = CHAT.slice()); }

  Proto.screen('event-mode', {
    tab: 'events',
    render: function () {
      Proto.state.eventMode = 'live';
      var last = chat()[chat().length - 1];
      return page('em-home',
        Proto.header({ back: true, title: 'Event mode' }) +
        '<div class="em-top"><span class="label el-live-l"><span class="live-dot" aria-hidden="true"></span>On · ' + EVENT + ' · Day 1</span>' +
          '<button class="em-exit" type="button" data-exit>Exit</button></div>' +
        '<h1 class="disp em-h1">' + HERE + '<br>here.</h1>' +
        '<button class="btn btn-primary em-tap" type="button" data-go="nfc">' + icon('nfc') + 'Tap to connect</button>' +
        '<button class="em-chat" type="button" data-go="event-chat"><span class="em-chat-ic">' + icon('message') + '</span>' +
          '<span class="et-what"><span class="et-title">Event chat · 86 people</span><span class="cap em-last">' + esc(last.name.split(' ')[0] + ': ' + last.text) + '</span></span>' + icon('chevron') + '</button>' +
        tabsHtml() +
        '<label class="el-field em-search">' + icon('search') + '<input type="search" placeholder="Search guests, companies, roles" aria-label="Search guests" value="' + esc(S().q) + '"></label>' +
        '<div class="em-body" aria-live="polite">' + listHtml() + '</div>' +
        '');
    },
    mount: function (root) {
      var body = root.querySelector('.em-body');
      function paint() { body.innerHTML = listHtml(); }
      root.querySelector('.em-search input').addEventListener('input', function (e) { S().q = e.target.value; paint(); });
      root.addEventListener('click', function (e) {
        var t;
        if (e.target.closest('[data-exit]')) { Proto.state.eventMode = null; Proto.toast('Event mode is off. Turn it on again from the live event.'); Proto.go('events'); return; }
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
          Proto.toast(on ? guest(k).name.split(' ')[0] + ' is invited to the event chat.' : 'Invite taken back.');
          paint(); return;
        }
        if (e.target.closest('[data-connect]')) { Proto.go('nfc'); return; }
        if ((t = e.target.closest('[data-who]'))) {
          var g = guest(t.getAttribute('data-who'));
          if (g.fitKey && Proto.FITS && Proto.FITS[g.fitKey]) { Proto.state.fit = g.fitKey; Proto.go('fit'); }
          else Proto.toast(g.name + ' has not shared a full profile yet. Meet or connect to learn more.');
        }
      });
    }
  });

  /* ---------- event-meet: ask one guest to meet, today, here ---------- */
  var SLOTS = ['13:30', '15:00', '16:45', '17:30'], SPOTS = ['Meeting point B', 'Café, Hall C', 'Their stand'];
  Proto.screen('event-meet', {
    tab: null,
    render: function () {
      var g = guest(Proto.state.meetWith) || GUESTS[0];
      function chips(name, list, label) {
        return '<p class="label em-l">' + label + '</p><div class="chips el-chips" role="group" data-pick="' + name + '">' +
          list.map(function (x, i) { return '<button class="chip" type="button" aria-pressed="' + (name === 'spot' && i === 0) + '">' + x + '</button>'; }).join('') + '</div>';
      }
      return page('el-flow em-meet', Proto.header({ back: true, title: 'Ask to meet' }) +
        '<div class="em-meet-who">' + face(g) + '<span class="et-what"><span class="et-title">' + g.name + '</span><span class="cap">' + g.role + ' · ' + g.company + '</span></span>' +
          (g.fit ? '<span class="em-fit">' + g.fit + '%</span>' : '') + '</div>' +
        '<p class="cap el-note">Here at ' + EVENT + ', today. 20 minutes. They pick yes or another time.</p>' +
        chips('time', SLOTS, 'When, today') + chips('spot', SPOTS, 'Where') +
        '<div class="field el-f"><label for="em-note">A line about why (optional)</label><input id="em-note" type="text" placeholder="I would like to hear about your rail work"></div>' +
        '<div class="el-end"><button class="btn btn-primary" type="button" data-send disabled>Send request' + icon('arrow') + '</button></div>');
    },
    mount: function (root) {
      var send = root.querySelector('[data-send]');
      root.addEventListener('click', function (e) {
        var c = e.target.closest('[data-pick] .chip');
        if (c) {
          c.parentElement.querySelectorAll('.chip').forEach(function (b) { b.setAttribute('aria-pressed', String(b === c)); });
          send.disabled = !root.querySelector('[data-pick="time"] [aria-pressed="true"]');
          return;
        }
        if (e.target.closest('[data-send]') && !send.disabled) {
          var g = guest(Proto.state.meetWith) || GUESTS[0], time = root.querySelector('[data-pick="time"] [aria-pressed="true"]').textContent;
          S().asked[g.key] = time;
          Proto.toast('Asked ' + g.name.split(' ')[0] + ' to meet at ' + time + ', ' + root.querySelector('[data-pick="spot"] [aria-pressed="true"]').textContent + '.');
          Proto.back();
        }
      });
    }
  });

  /* ---------- event-chat: one group chat per event; everyone checked in can read it, guests you invite join it ---------- */
  var CHAT = [
    { name: 'Infra Mexico Network', role: 'Organiser', at: '09:02', text: 'Welcome to ConTech Connect. Doors are open; coffee is in Hall C.' },
    { name: 'Rosa Delgado', role: 'Red Ferroviaria Sur', at: '10:48', text: 'Anyone else working on settlement monitoring for cuttings? Happy to compare notes at lunch.' },
    { name: 'Diego Ramos', role: 'GeoTrack Systems', at: '11:05', text: 'Yes, us. We are at Innovation Hall, room B from 14:00.' },
    { name: 'Infra Mexico Network', role: 'Organiser', at: '11:58', text: 'The 13:00 lunch table on rail operators has 4 seats left.' },
    { name: 'Paula Ibarra', role: 'Cementos Bajío', at: '12:04', text: 'Is the round table on pilots recorded? I have a clash at 16:00.' }
  ];
  function bubble(m) {
    var me = m.name === 'You';
    return '<li class="nx-msg nx-msg-' + (me ? 'me' : 'them') + '">' + (me ? '' : '<span class="label em-from">' + esc(m.name) + ' · ' + esc(m.role) + '</span>') +
      '<p>' + esc(m.text) + '</p><span class="cap">' + m.at + '</span></li>';
  }
  Proto.screen('event-chat', {
    tab: null,
    render: function () {
      var n = Object.keys(S().invited).filter(function (k) { return S().invited[k]; }).length;
      return page('nx-chat em-chatpage', Proto.header({ back: true, title: 'Event chat' }) +
        '<div class="em-chat-head"><span class="cap">' + EVENT + ' · ' + (86 + n) + ' people' + (n ? ' · ' + n + ' invited by you' : '') + '</span>' +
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
