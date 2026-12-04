/* ConTech OS prototype: the social layer shared by every screen (Veeraj, 4 Dec 2026).
   Part 1: the notifications list, the bell's unread count, and the in-app pop-up.
   Design: docs/superpowers/specs/2026-12-04-meetings-calendar-chats-design.md. Demo data only: nothing is really sent. */
(function () {
  'use strict';

  function icon(name) { return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var S = Proto.state;

  /* ---------- the notifications list: one list for the bell page and the pop-ups, newest first ---------- */
  var SEED = [
    { id: 'seed-need', day: 'Today', icon: 'compass', title: '2 companies fit your need', meta: 'Smarter railway monitoring · 08:10', go: 'need', isNew: true },
    { id: 'seed-meet', day: 'Today', icon: 'calendar', title: 'Meet GeoTrack at 14:30', meta: 'Diego Ramos confirmed · 07:45', go: 'meeting', isNew: true },
    { id: 'seed-check', day: 'Today', icon: 'qr', title: 'Check-in is open', meta: 'ConTech Connect Mexico City · 07:00', go: 'event-moment' },
    { id: 'seed-maya', day: 'Yesterday', photo: 'maya', title: 'Maya Laurent fits your need', meta: 'Solutions director · InfraVision AI', go: 'match' },
    { id: 'seed-proof', day: 'Yesterday', icon: 'proof', title: 'GeoTrack evidence confirmed', meta: 'Confirmed by the client', go: 'company' }
  ];
  function notes() { return S.notes || (S.notes = SEED.map(function (n) { var c = {}; for (var k in n) c[k] = n[k]; return c; })); }
  function unread() { return notes().filter(function (n) { return n.isNew; }).length; }
  function readAll() { notes().forEach(function (n) { n.isNew = false; }); refreshBells(); }

  /* the small number on every bell; drawn by Proto.header(), refreshed here when a note arrives */
  function badge() { var n = unread(); return n ? '<span class="bell-n" aria-hidden="true">' + (n > 9 ? '9+' : n) + '</span>' : ''; }
  function refreshBells() {
    Array.prototype.forEach.call(document.querySelectorAll('.bell'), function (b) {
      var old = b.querySelector('.bell-n'); if (old) old.remove();
      b.insertAdjacentHTML('beforeend', badge());
      var n = unread();
      b.setAttribute('aria-label', n ? 'Notifications, ' + n + ' new' : 'Notifications');
    });
  }

  /* the lead of a note: a photo, or an icon tile */
  function lead(n) {
    return n.photo ? '<span class="avatar"><img alt="" src="' + Proto.photo(n.photo) + '"></span>'
      : '<span class="note-icon">' + icon(n.icon || 'bell') + '</span>';
  }

  /* ---------- the pop-up: one at a time, ~6 s, closable, held back on screens where it would get in the way ---------- */
  var HOLD = /^(nfc|login|signin|create-account|verify)/;
  var queue = [], showing = null, timer = 0;
  function route() { return (location.hash.replace(/^#\/?/, '').split('?')[0]) || 'home'; }

  function popEl() {
    var el = document.getElementById('pop');
    if (!el) {
      var phone = document.getElementById('phone') || document.body;
      phone.insertAdjacentHTML('beforeend', '<div id="pop" class="pop" role="status" aria-live="polite"></div>');
      el = document.getElementById('pop');
      el.addEventListener('click', onPopClick);
    }
    return el;
  }
  function popHtml(n) {
    return '<div class="pop-main" data-pop-go>' + lead(n) +
        '<span class="pop-what"><span class="pop-title">' + esc(n.title) + '</span><span class="pop-meta">' + esc(n.meta) + '</span></span>' +
        '<button class="pop-x" type="button" data-pop-x aria-label="Close">' + icon('x') + '</button></div>' +
      (n.actions && n.actions.length ? '<div class="pop-acts">' + n.actions.map(function (a, i) {
        return '<button class="pop-btn' + (i === 0 ? ' pop-btn-main' : '') + '" type="button" data-pop-act="' + i + '">' + esc(a.label) + '</button>';
      }).join('') + '</div>' : '');
  }
  function pump() {
    if (showing || !queue.length || HOLD.test(route())) return;
    showing = queue.shift();
    if (showing.valid && !showing.valid()) { showing = null; pump(); return; }   /* answered elsewhere while it waited */
    var el = popEl();
    el.innerHTML = popHtml(showing);
    el.offsetWidth;                    // let the slide-in start from the hidden place
    el.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(hide, showing.actions && showing.actions.length ? 9000 : 6000);
  }
  function hide() {
    clearTimeout(timer);
    var el = document.getElementById('pop');
    if (el) el.classList.remove('show');
    showing = null;
    setTimeout(pump, 400);             // the next one waits until this one has gone
  }
  function onPopClick(e) {
    var n = showing; if (!n) return;
    var a = e.target.closest('[data-pop-act]');
    if (a) { var act = n.actions[+a.getAttribute('data-pop-act')]; hide(); if (act && act.run) act.run(); return; }
    if (e.target.closest('[data-pop-x]')) { hide(); return; }
    if (e.target.closest('[data-pop-go]')) { hide(); if (n.go) Proto.go(n.go); }
  }

  /* add a note (once per id), raise the bell, and queue its pop-up */
  function notify(n) {
    if (!n || !n.id) return;
    if (notes().some(function (x) { return x.id === n.id; })) return;
    var note = { id: n.id, day: 'Today', icon: n.icon, photo: n.photo, title: n.title, meta: n.meta || '', go: n.go, isNew: true };
    notes().unshift(note);
    refreshBells();
    queue.push({ id: n.id, icon: n.icon, photo: n.photo, title: n.title, meta: n.meta || '', go: n.go, actions: n.actions || [], valid: n.valid });
    pump();
  }

  /* a held pop-up shows on the next screen; the bell count is redrawn with every screen anyway */
  window.addEventListener('hashchange', function () { setTimeout(pump, 350); });

  /* =========================================================================================================
     Part 2: one Connect sheet for every Connect in the app, the chat picker, and the private chat (Veeraj, 4 Dec 2026)
     A person: { key, name, role, company, photo?, live?, connectLabel?, connectNote?, connect: function }
     ========================================================================================================= */
  function first(p) { return p.name.replace('Dr. ', '').split(' ')[0]; }
  function face(p) {
    return '<span class="avatar">' + (p.photo ? '<img alt="" src="' + Proto.photo(p.photo) + '">'
      : p.name.replace('Dr. ', '').split(' ').map(function (w) { return w[0]; }).join('').slice(0, 2)) + '</span>';
  }

  /* the community chats you can invite someone to (demo). Member counts say how big a room is, not how popular */
  var CHATS = [
    { id: 'rail-mx', name: 'Rail monitoring · Mexico', members: 412, about: 'Settlement, track and slope monitoring on Mexican rail' },
    { id: 'earth', name: 'Earthworks & ground risk', members: 268, about: 'Cuttings, embankments and what the ground does' },
    { id: 'smart-latam', name: 'Smart sites · Latin America', members: 590, about: 'Sensors, data and site tools across the region' },
    { id: 'pilots', name: 'Pilots that end in contracts', members: 137, about: 'How to run a pilot a client goes on to buy' }
  ];
  /* chats a person is already in (demo), so they cannot be invited twice */
  var ALREADY = { diego: ['rail-mx'], maya: ['smart-latam'], rosa: ['earth'] };
  function chatInvites(key) { var all = S.chatInvites || (S.chatInvites = {}); return all[key] || []; }
  function setChatInvites(key, ids) { (S.chatInvites || (S.chatInvites = {}))[key] = ids; }

  /* one bottom sheet at a time, inside the phone, over the screen */
  function closeSheet() { var w = document.querySelector('.so-wrap'); if (w) w.remove(); }
  function openSheet(label, inner, onClick) {
    closeSheet();
    var host = document.querySelector('#app .screen') || document.getElementById('phone');
    var w = document.createElement('div');
    w.className = 'so-wrap';
    w.innerHTML = '<div class="so-scrim" data-so-close></div><div class="so-sheet" role="dialog" aria-modal="true" aria-label="' + esc(label) + '">' +
      '<div class="so-head"><h2 class="so-title">' + esc(label) + '</h2><button class="so-x" type="button" data-so-close aria-label="Close">' + icon('x') + '</button></div>' +
      inner + '</div>';
    host.appendChild(w);
    w.addEventListener('click', function (e) {
      if (e.target.closest('[data-so-close]')) { closeSheet(); return; }
      onClick(e, w);
    });
    return w;
  }
  window.addEventListener('hashchange', closeSheet);

  /* Connect · Message privately · Invite to chats */
  function connectSheet(p, opts) {
    opts = opts || {};
    var n = chatInvites(p.key).length;
    var row = function (k, ic, title, note) {
      return '<button class="so-row" type="button" data-so="' + k + '"><span class="note-icon">' + icon(ic) + '</span>' +
        '<span class="so-what"><span class="so-row-t">' + title + '</span><span class="cap">' + note + '</span></span>' + icon('chevron') + '</button>';
    };
    openSheet('Connect with ' + first(p),
      '<div class="so-who">' + face(p) + '<span class="so-what"><span class="so-row-t">' + esc(p.name) + '</span><span class="cap">' + esc(p.role) + (p.company ? ' · ' + esc(p.company) : '') + '</span></span></div>' +
      '<div class="so-rows">' +
        row('connect', p.live ? 'nfc' : 'users', esc(p.connectLabel || 'Connect'), esc(p.connectNote || 'Send ' + first(p) + ' a connection request')) +
        row('dm', 'message', 'Message privately', 'A one-to-one chat with ' + esc(first(p))) +
        row('chats', 'users', 'Invite to chats', n ? 'Invited to ' + n + ' chat' + (n > 1 ? 's' : '') + ' · change' : 'Pick community chats to add ' + esc(first(p)) + ' to') +
      '</div>',
      function (e) {
        var b = e.target.closest('[data-so]'); if (!b) return;
        var k = b.getAttribute('data-so');
        closeSheet();
        if (k === 'connect' && p.connect) p.connect();
        if (k === 'dm') openDm(p);
        if (k === 'chats') inviteSheet(p, opts);
      });
  }

  /* the chat picker: tick the chats, then Invite. Opening it again shows what you already invited them to */
  function inviteSheet(p, opts) {
    opts = opts || {};
    var list = (opts.eventChat ? [opts.eventChat] : []).concat(CHATS);
    /* only the chats in this list are ticked and counted; invites to chats not shown here (another event's chat) are kept */
    var ids = list.map(function (c) { return c.id; });
    var all = S.chatInvites && S.chatInvites[p.key];
    var hidden = all ? all.filter(function (id) { return ids.indexOf(id) < 0; }) : [];
    var had = all ? all.filter(function (id) { return ids.indexOf(id) > -1; }) : null;
    var ticked = all ? had.slice() : (opts.eventChat ? [opts.eventChat.id] : []);
    var inAlready = ALREADY[p.key] || [];
    function rows() {
      return list.map(function (c) {
        var inIt = inAlready.indexOf(c.id) > -1, on = ticked.indexOf(c.id) > -1;
        return '<button class="so-chat" type="button" data-chat="' + c.id + '" role="checkbox" aria-checked="' + on + '"' + (inIt ? ' disabled' : '') + '>' +
          '<span class="so-tick" aria-hidden="true">' + icon('check') + '</span>' +
          '<span class="so-what"><span class="so-row-t">' + esc(c.name) + '</span><span class="cap">' + (inIt ? 'Already in' : c.members + ' members · ' + esc(c.about)) + '</span></span></button>';
      }).join('');
    }
    function btn() {
      var n = ticked.length, back = !n && had && had.length;
      return '<button class="btn btn-dark" type="button" data-so-send' + (n || back ? '' : ' disabled') + '>' +
        (back ? 'Take back the invite' : n ? 'Invite to ' + n + ' chat' + (n > 1 ? 's' : '') : 'Pick a chat') + '</button>';
    }
    openSheet('Invite ' + first(p) + ' to chats',
      '<p class="cap so-lead">' + esc(first(p)) + ' gets an invite and joins when they accept.</p><div class="so-chats">' + rows() + '</div><div class="so-foot">' + btn() + '</div>',
      function (e, w) {
        var c = e.target.closest('[data-chat]');
        if (c && !c.disabled) {
          var id = c.getAttribute('data-chat'), i = ticked.indexOf(id);
          if (i > -1) ticked.splice(i, 1); else ticked.push(id);
          c.setAttribute('aria-checked', String(i < 0));
          w.querySelector('.so-foot').innerHTML = btn();
          return;
        }
        var s = e.target.closest('[data-so-send]');
        if (s && !s.disabled) {
          setChatInvites(p.key, hidden.concat(ticked));
          closeSheet();
          var n = ticked.length;
          Proto.toast(n ? first(p) + ' is invited to ' + (n === 1 ? list.filter(function (x) { return x.id === ticked[0]; })[0].name : n + ' chats') + '.' : 'Invite taken back.');
          if (opts.onDone) opts.onDone(hidden.concat(ticked));
        }
      });
  }

  /* ---------- the private chat: one screen for anyone, opened with the person ---------- */
  function dms(key) { var all = S.dms || (S.dms = {}); return all[key] || (all[key] = []); }
  function openDm(p) { S.dmWith = p; Proto.go('dm'); }
  function now() { var d = new Date(); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function bubble(m) { return '<li class="nx-msg nx-msg-' + m.from + '"><p>' + esc(m.text) + '</p><span class="cap">' + m.at + '</span></li>'; }

  Proto.screen('dm', {
    tab: null,
    render: function () {
      var p = S.dmWith || { key: 'maya', name: 'Maya Laurent', role: 'Solutions director', company: 'InfraVision AI', photo: 'maya' };
      var t = dms(p.key);
      return '<div class="app-body nx nx-chat so-dm">' + Proto.header({ back: true, title: p.name }) +
        '<p class="cap so-dm-who">' + esc(p.role) + (p.company ? ' · ' + esc(p.company) : '') + ' · Private chat</p>' +
        '<div class="nx-thread" data-thread>' +
          '<p class="label nx-day">' + (t.length ? 'Today' : 'No messages yet') + '</p>' +
          (t.length ? '' : '<p class="nx-sub nx-empty">Start the conversation with ' + esc(first(p)) + '.</p>') +
          '<ul class="nx-msgs" data-msgs>' + t.map(bubble).join('') + '</ul></div>' +
        '<form class="nx-send" data-send><div class="field"><label class="sr" for="so-msg">Message</label>' +
          '<input id="so-msg" type="text" autocomplete="off" placeholder="Write to ' + esc(first(p)) + '"></div>' +
          '<button class="btn btn-primary btn-square" type="submit" aria-label="Send">' + icon('arrow') + '</button></form></div>';
    },
    mount: function (root) {
      var p = S.dmWith || { key: 'maya', name: 'Maya Laurent' }, t = dms(p.key);
      var thread = root.querySelector('[data-thread]'), input = root.querySelector('#so-msg');
      function add(m) {
        t.push(m);
        if (!document.body.contains(thread)) return;
        var empty = root.querySelector('.nx-empty');
        if (empty) { empty.remove(); root.querySelector('.nx-day').textContent = 'Today'; }
        root.querySelector('[data-msgs]').insertAdjacentHTML('beforeend', bubble(m));
        thread.scrollTop = thread.scrollHeight;
      }
      thread.scrollTop = thread.scrollHeight;
      root.querySelector('[data-send]').addEventListener('submit', function (e) {
        e.preventDefault();
        var text = input.value.trim(); if (!text) { input.focus(); return; }
        var firstOne = !t.some(function (m) { return m.from === 'me'; });
        add({ from: 'me', at: now(), text: text });
        input.value = '';
        if (firstOne) setTimeout(function () {   /* a demo reply, once */
          add({ from: 'them', at: now(), text: p.live ? 'Happy to talk. I am near the Café.' : 'Happy to talk. When suits you?' });
        }, 3000);
      });
    }
  });

  /* =========================================================================================================
     Part 3: in-app meetings. The status lives here, never on a page: the Calendar, the guest rows and the
     meeting page all read it, so "Accepted" shows everywhere even if it arrives while you are elsewhere.
     A meeting: { id, with:{key,name,role,company,photo}, iso, day, time, end, spot, event, dir:'out'|'in',
                  status:'waiting'|'accepted'|'invited'|'declined', inv? (the calendar invite, for Google / Outlook / .ics) }
     ========================================================================================================= */
  var DIEGO = { key: 'diego', name: 'Diego Ramos', role: 'Deployment lead', company: 'GeoTrack Systems', photo: 'surveyor' };
  var MAYA = { key: 'maya', name: 'Maya Laurent', role: 'Solutions director', company: 'InfraVision AI', photo: 'maya' };
  var ROSA = { key: 'rosa', name: 'Rosa Delgado', role: 'Asset manager', company: 'Red Ferroviaria Sur', photo: 'woman-paper' };
  function meetings() {
    return S.meetings || (S.meetings = [   /* the two the app already speaks of (Home, Notifications, the live agenda) */
      { id: 'seed-geo', with: DIEGO, iso: '2026-12-02', day: 'Today', time: '14:30', end: '15:00', spot: 'Innovation Hall, room B', event: 'live', dir: 'out', status: 'accepted' },
      { id: 'seed-maya', with: MAYA, iso: '2026-12-03', day: 'Thu 3 Dec', time: '10:00', end: '10:30', spot: 'Video call', event: 'live', dir: 'out', status: 'accepted' }
    ]);
  }
  function meetingById(id) { return meetings().filter(function (m) { return m.id === id; })[0] || null; }
  function meetingWith(key, eventKey) {
    var list = meetings().filter(function (m) { return m.with.key === key && m.status !== 'declined' && (!eventKey || m.event === eventKey) && m.id.indexOf('seed') !== 0; });
    return list[list.length - 1] || null;
  }
  var seq = 0;
  /* you ask someone to meet: Waiting, then (demo) they accept about 4 s later and a pop-up says so */
  function askMeeting(inv, eventKey) {
    var who = { key: inv.to.key, name: inv.to.name, role: inv.to.role, company: inv.to.company, photo: inv.to.photo };
    meetings().forEach(function (m) { if (m.with.key === who.key && m.event === eventKey && m.dir === 'out' && m.id.indexOf('seed') !== 0) m.status = 'declined'; });   /* a new ask replaces the old one */
    var m = { id: 'm' + (++seq), with: who, iso: inv.iso, day: inv.day, time: inv.time, end: inv.end, spot: inv.spot, event: eventKey, dir: 'out', status: 'waiting', inv: inv };
    meetings().push(m);
    S.calDay = m.iso;   /* the Calendar opens on the day of your newest meeting */
    setTimeout(function () {
      if (m.status !== 'waiting') return;
      m.status = 'accepted';
      notify({ id: 'acc-' + m.id, photo: who.photo, icon: 'calendar', title: first(who) + ' accepted', meta: m.day + ' · ' + m.time + ' · ' + m.spot, go: 'calendar' });
    }, 4000);
    return m;
  }
  function respond(id, status) {
    var m = meetingById(id); if (!m || m.status !== 'invited') return;
    m.status = status;
    Proto.toast(status === 'accepted' ? 'Accepted. ' + first(m.with) + ' gets a yes, and it is on your calendar.' : 'Declined. ' + first(m.with) + ' gets a polite no.');
    if (Proto.onMeetings) Proto.onMeetings();
  }
  /* someone asks you: once per session, about 8 s after you first open Event mode */
  function rosaLater() {
    if (S.rosaAsked) return;
    S.rosaAsked = true;
    setTimeout(function () {
      var m = { id: 'in-rosa', with: ROSA, iso: '2026-12-02', day: 'Today', time: '15:00', end: '15:20', spot: 'Café, Hall C', event: 'live', dir: 'in', status: 'invited' };
      meetings().push(m);
      S.calDay = m.iso;
      if (Proto.onMeetings) Proto.onMeetings();
      notify({ id: 'inv-rosa', photo: ROSA.photo, title: 'Rosa Delgado wants to meet', meta: 'Today · 15:00 · Café, Hall C', go: 'calendar',
        valid: function () { return m.status === 'invited'; },
        actions: [{ label: 'Accept', run: function () { respond('in-rosa', 'accepted'); } }, { label: 'Decline', run: function () { respond('in-rosa', 'declined'); } }] });
    }, 8000);
  }

  Proto.meetings = meetings;
  Proto.meetingById = meetingById;
  Proto.meetingWith = meetingWith;
  Proto.askMeeting = askMeeting;
  Proto.respondMeeting = respond;
  Proto.rosaLater = rosaLater;

  Proto.connectSheet = connectSheet;
  Proto.inviteSheet = inviteSheet;
  Proto.chatInvites = chatInvites;
  Proto.openDm = openDm;
  Proto.dmThread = dms;
  Proto.CHATS = CHATS;

  Proto.notes = notes;
  Proto.unread = unread;
  Proto.readNotes = readAll;
  Proto.bellBadge = badge;
  Proto.noteLead = lead;
  Proto.notify = notify;
})();

/* a Connect button anywhere can carry its person as data-so-person='{...}'; its Connect row goes to `go` */
(function () {
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-so-person]');
    if (!b) return;
    e.preventDefault();
    var p; try { p = JSON.parse(b.getAttribute('data-so-person')); } catch (err) { return; }
    if (p.go) p.connect = function () { Proto.go(p.go); };
    Proto.connectSheet(p);
  });
})();
