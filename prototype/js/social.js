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
    queue.push({ id: n.id, icon: n.icon, photo: n.photo, title: n.title, meta: n.meta || '', go: n.go, actions: n.actions || [] });
    pump();
  }

  /* a held pop-up shows on the next screen; the bell count is redrawn with every screen anyway */
  window.addEventListener('hashchange', function () { setTimeout(pump, 350); });

  Proto.notes = notes;
  Proto.unread = unread;
  Proto.readNotes = readAll;
  Proto.bellBadge = badge;
  Proto.noteLead = lead;
  Proto.notify = notify;
})();
