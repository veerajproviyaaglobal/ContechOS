/* ConTech OS prototype: core screens (owner: shell).
   login, signin, create-account, home, notifications, create, confirm-need, matches, match, request-intro, intro-sent.
   Demo data only. */
(function () {
  'use strict';

  var NEED = 'Monitor railway earthworks in Mexico';
  Proto.state.need = Proto.state.need || NEED;

  function icon(name) { return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }
  function img(name, alt) { return '<img alt="' + (alt || '') + '" src="' + Proto.photo(name) + '">'; }
  function esc(text) {
    return String(text).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  function body(cls, html) { return '<div class="app-body ' + cls + '">' + html + '</div>'; }
  function row(go, lead, title, meta) {
    return '<a class="rowitem" href="#/' + go + '" data-go="' + go + '">' + lead +
      '<div><h3>' + title + '</h3><p class="meta">' + meta + '</p></div>' + icon('chevron') + '</a>';
  }
  function thumb(name) { return '<span class="thumb">' + img(name) + '</span>'; }
  function lockup(go) {
    return '<a class="lockup" href="#/' + go + '" data-go="' + go + '" aria-label="ConTech OS"><svg class="mark" aria-hidden="true"><use href="#m-32"/></svg>' +
      '<span class="wm" aria-hidden="true">ConTech<i>OS</i></span></a>';
  }
  var MAYA_AVATAR = '<span class="avatar">' + img('maya', 'Maya Laurent') + '</span>';

  /* ---------- login (welcome) ---------- */
  Proto.screen('login', {
    tab: null,
    render: function () {
      return body('welcome-body',
        '<div class="welcome-photo">' + img('earth-sunset', 'A site crew and an excavator against the evening sky') + '</div>' +
        '<header class="bar">' + lockup('login') + '</header>' +
        '<h1 class="disp welcome-line">Connection<br>creates<br>growth.</h1>' +
        '<p class="welcome-sub">Describe a need. Find the companies, experts and proof behind real projects.</p>' +
        '<div class="welcome-actions">' +
          '<button class="btn btn-primary" type="button" data-go="signin">Sign in' + icon('arrow') + '</button>' +
          '<button class="btn btn-ghost" type="button" data-go="create-account">Create account</button>' +
        '</div>');
    }
  });

  /* ---------- sign in ---------- */
  Proto.screen('signin', {
    tab: null,
    render: function () {
      return body('',
        '<header class="bar">' + lockup('login') + '</header>' +
        '<p class="disp welcome" aria-hidden="true">Welcome<br>back.</p>' +
        '<h1 class="signin-title">Sign in to your account</h1>' +
        '<p class="signin-sub">Access your projects and network.</p>' +
        '<form class="signin-form">' +
          '<div class="signin-fields">' +
            '<div class="field"><label for="email">Email address</label><input id="email" type="email" autocomplete="off" value="john@metrobuild.com"></div>' +
            '<div class="field"><label for="password">Password</label><input id="password" type="password" autocomplete="off" value="demo-only-1"></div>' +
            '<a class="go forgot" href="#" data-forgot>Forgot password</a>' +
          '</div>' +
          '<p class="or"><span>or continue with <a href="#" data-linkedin>LinkedIn</a></span></p>' +
          '<div class="signin-actions">' +
            '<button class="btn btn-primary" type="submit">Sign in' + icon('arrow') + '</button>' +
            '<button class="btn btn-secondary" type="button" data-go="create-account">Create account</button>' +
          '</div>' +
        '</form>');
    },
    mount: function (root) {
      root.querySelector('form').addEventListener('submit', function () { Proto.go('home'); });
      root.querySelector('[data-forgot]').addEventListener('click', function () { Proto.toast('Reset link sent to john@metrobuild.com'); });
      root.querySelector('[data-linkedin]').addEventListener('click', function () { Proto.go('home'); });
    }
  });

  /* ---------- create account ---------- */
  Proto.screen('create-account', {
    tab: null,
    render: function () {
      var roles = ['Contractor', 'Solution provider', 'Investor', 'Expert', 'University'];
      return body('',
        Proto.header({ back: true, title: 'Create account' }) +
        '<h2 class="page-title">Join the network</h2>' +
        '<p class="page-sub">Three details and you are in.</p>' +
        '<form class="signin-form">' +
          '<div class="signin-fields">' +
            '<div class="field"><label for="ca-name">Full name</label><input id="ca-name" type="text" autocomplete="off" value="John Carter"></div>' +
            '<div class="field"><label for="ca-email">Work email</label><input id="ca-email" type="email" autocomplete="off" value="john@metrobuild.com"></div>' +
          '</div>' +
          '<p class="group-label" id="ca-role">Your role</p>' +
          '<div class="chips chips-wrap" role="group" aria-labelledby="ca-role">' + roles.map(function (role, i) {
            return '<button class="chip" type="button" aria-pressed="' + (i === 0) + '">' + role + '</button>';
          }).join('') + '</div>' +
          '<div class="foot">' +
            '<button class="btn btn-primary" type="submit">Create account' + icon('arrow') + '</button>' +
            '<p class="foot-note">Already a member? <a href="#/signin" data-go="signin">Sign in</a></p>' +
          '</div>' +
        '</form>');
    },
    mount: function (root) {
      root.querySelector('form').addEventListener('submit', function () { Proto.go('home'); });
    }
  });

  /* ---------- moves: what waits on you (rules in brain/02-product.md, 4 Dec 2026) ----------
     A move = one thing waiting on John, with one verb. Order: today, then waiting on you, then new.
     Shown as a bento (Veeraj's pick B, round 2, 4 Dec 2026): the first move is the wide tile with the filled verb;
     the next ones sit two to a row; an odd last one goes wide. The tile is the button; its last line names the action.
     Home shows the top 3; See all opens the full list, same order. */
  var MOVES = [
    { group: 'Today', t: '14:30', s: 'Today', ph: 'surveyor', title: 'Meet GeoTrack Systems', meta: 'Meeting · Diego Ramos', verb: 'Open', act: 'Open the meeting', go: 'meeting', attrs: ' data-meet="geotrack"' },
    { group: 'Waiting on you', t: '1 day', s: 'Waiting', ph: 'maya', title: 'Maya Laurent said yes', meta: 'Introduction · InfraVision AI', verb: 'Pick a time', act: 'Pick a time', go: 'meeting', attrs: ' data-pick' },
    { group: 'Waiting on you', t: '3 h', s: 'Waiting', ph: 'woman-plan', title: 'Sofia Marin asks to meet', meta: 'Meeting request · Andes Geotecnia', verb: 'Answer', act: 'Answer Sofia', go: 'meet-request', done: 'sofia' },
    { group: 'Waiting on you', t: '1 day', s: 'Waiting', ph: 'rail-man', title: 'How did it go with Carlos?', meta: 'Log the meeting · GeoTrack Systems', verb: 'Log', act: 'Log the meeting', go: 'meeting-log', done: 'log' },
    { group: 'Waiting on you', t: '4 h', s: 'Waiting', ph: 'maya', title: 'Confirm Maya’s result', meta: 'Field proof · InfraVision AI', verb: 'Review', act: 'Review the result', go: 'rex-confirm', rex: true },
    { group: 'Waiting on you', t: '5 h', s: 'Waiting', ph: 'maya', title: 'New message from Maya', meta: 'Message · InfraVision AI', verb: 'Reply', act: 'Reply to Maya', go: 'conversation' },
    { group: 'New', t: '2 h', s: 'New', ph: 'rail-workers', title: 'new fits for your need', meta: 'Matches · Smarter railway monitoring', verb: 'Review', act: 'Review the fits', go: 'discover', fits: true },
    { group: 'New', t: '1 h', s: 'New', ph: 'woman-yellow', title: 'Lucia Ortega added you', meta: 'Connection · Ferrovia Norte', verb: 'View', act: 'See her profile', go: 'connection', attrs: ' data-conn="lucia"' }
  ];
  /* the live list: the new-fits move shows how many are left and leaves when none is (done means gone) */
  function liveMoves() {
    var left = Proto.deck ? Proto.deck.left('need').length : 0;
    var confirmed = Proto.rex && Proto.rex.confirmed();   /* a confirmed result leaves the list (done means gone) */
    return MOVES.filter(function (m) { return (!m.fits || left) && !(m.rex && confirmed) && !(m.done && Proto.outcome && Proto.outcome.done(m.done)); }).map(function (m) {
      return m.fits ? Object.assign({}, m, { title: left + ' new ' + (left > 1 ? 'fits' : 'fit') + ' for your need' }) : m;
    });
  }
  /* one move tile (Veeraj, 4 Dec 2026): the whole tile is the button. No button inside it: the last line says what the tap does.
     Every tile has the same anatomy (face and when, what, the action line). The first is the main move: wide, in orange */
  function moveTile(m, wide, main) {
    var to = m.attrs && m.attrs.indexOf('data-fit') > -1 ? '' : ' data-go="' + m.go + '"';
    return '<li class="' + (wide ? 'wide' : '') + '"><a class="move' + (main ? ' main' : '') + '" href="#/' + m.go + '"' + to + (m.attrs || '') + '>' +
      '<span class="move-head"><span class="avatar move-face">' + img(m.ph, '') + '</span><span class="label move-when">' + m.s + ' ' + m.t + '</span></span>' +
      '<span class="move-text"><h3>' + m.title + '</h3><span class="meta">' + (wide ? m.meta : m.meta.split(' · ')[0]) + '</span></span>' +
      '<span class="move-act">' + m.act + icon('arrow') + '</span></a></li>';
  }
  /* See all: one row per move, four fixed columns so every row lines up (Veeraj, 4 Dec 2026):
     when (big time, state under it) · face · what · verb, centred on the row. No box, no lines; the first verb is filled */
  function moveRow(m, first) {
    var to = m.attrs && m.attrs.indexOf('data-fit') > -1 ? '' : ' data-go="' + m.go + '"';
    return '<li><a class="move-row" href="#/' + m.go + '"' + to + (m.attrs || '') + '>' +
      '<span class="move-t">' + m.t + '<span class="label">' + m.s + '</span></span>' +
      '<span class="avatar move-face">' + img(m.ph, '') + '</span>' +
      '<span class="move-what"><h3>' + m.title + '</h3><span class="meta">' + m.meta + '</span></span>' +
      '<span class="move-do' + (first ? ' on' : '') + '">' + m.verb + '</span></a></li>';
  }
  /* first tile wide, then two to a row; an odd last one goes wide too */
  function bento(list) {
    return '<ol class="bento">' + list.map(function (m, i) {
      return moveTile(m, i === 0 || (i === list.length - 1 && (list.length - 1) % 2 === 1), i === 0);
    }).join('') + '</ol>';
  }
  /* the live event's next line, from Events' one clock (Wed 2 Dec, 12:10): the next thing on your plan */
  function evNextLine() {
    var n = Proto.evNext && Proto.evNext();
    if (!n) return '';
    return '<a class="ev-next" href="#/' + (n.meet ? 'meeting' : 'events') + '" data-go="' + (n.meet ? 'meeting' : 'events') + '"' + (n.meet ? ' data-meet="' + n.meet + '"' : '') + '>' +
      '<span class="label">Next · ' + n.time + '</span><span>' + n.title + '</span></a>';
  }

  function movesMount(root) {
    root.addEventListener('click', function (event) {
      var fit = event.target.closest('[data-fit]');
      if (fit) { event.preventDefault(); Proto.state.fit = fit.getAttribute('data-fit'); Proto.go('fit'); return; }
      var soon = event.target.closest('[data-soon]');
      if (soon) Proto.toast(soon.getAttribute('data-soon'));
      if (event.target.closest('[data-agenda]')) { Proto.state.evAgenda = true; Proto.state.evSel = 'live'; }
      var evsel = event.target.closest('[data-evsel]');
      if (evsel) Proto.state.evSel = evsel.getAttribute('data-evsel');
    });
  }

  /* ---------- home (4 Dec 2026, Veeraj): the need comes first ----------
     1. Greeting + the huge line: how many needs, how many moves wait.
     2. Your active needs: a swipe row (the next card peeks in), ending on "Post a new need".
     3. Ready to move (the founders' words): the top 3 moves as a bento, the count and See all.
     4. Your events: the one you are at now (live, next session, pass and agenda), then the next one you are registered for.
     Empty state (screen home-clear): nothing waits, the founders' tagline "Your next big move starts here." */
  function homeRender(clear) {
      /* one need: a big photo inset in the card (no wash on it), then title + place, its four status steps (step = the one it is on), the numbers */
      function needCard(tag, attrs, photo, title, where, step, state, n) {
        return '<div class="rail-item" role="listitem"><' + tag + ' class="need-card"' + attrs + '>' +
          '<span class="need-photo">' + img(photo, '') + '</span>' +
          '<span class="need-body"><span class="need-top"><h3>' + title + '</h3><p class="meta">' + where + '</p></span>' +
          '<span class="need-steps" aria-hidden="true">' + [0, 1, 2, 3].map(function (i) {
            return '<span class="' + (i < step ? 'done' : i === step ? 'now' : '') + '"></span>'; }).join('') + '</span>' +
          '<span class="label need-state">' + state + '</span>' +
          '<dl class="need-data"><div><dt class="label">Matches</dt><dd>' + n[0] + '</dd></div><div><dt class="label">Intros</dt><dd>' + n[1] + '</dd></div>' +
          '<div><dt class="label">Meetings</dt><dd>' + n[2] + '</dd></div></dl></span></' + tag + '></div>';
      }
      var needs =
        '<div class="sub-head rise" style="--d:2"><h2>Your active needs <span class="count">2</span></h2></div>' +
        '<div class="need-rail rise" style="--d:2" role="list" aria-label="Your active needs">' +
          needCard('a', ' href="#/need" data-go="need"', 'rail-workers', 'Smarter railway monitoring', 'Mexico · Field operations', 1, 'Matching · day 2', ['4' + (Proto.deck && Proto.deck.left('need').length ? '<span class="need-new">' + Proto.deck.left('need').length + ' new</span>' : ''), '1', '1']) +
          needCard('a', ' href="#" data-soon="Matching starts today. You will get a notice when the first fits are in."', 'earth-golden',
            'Settlement alerts for earthworks', 'Bajío · Site safety', 0, 'Confirmed · matching starts today', ['–', '–', '–']) +
          '<div class="rail-item" role="listitem"><a class="need-add" href="#/create-need" data-go="create-need">' + icon('plus') + '<span>Post a new need</span>' +
            '<span class="meta">Say it in plain words. We find who has done it.</span></a></div>' +
        '</div>';
      var moves = clear
        ? '<section class="todo-first card rise" style="--d:3" aria-label="Nothing waits on you">' +
            '<div><span class="label">Nothing waits on you</span><h2>Your next big move starts here.</h2>' +
            '<p class="meta">New matches for your needs land here first. Meanwhile, see who is at the event.</p></div>' +
            '<button class="btn btn-primary" type="button" data-go="discover">Explore who is here' + icon('arrow') + '</button>' +
          '</section>'
        : '<div class="sub-head rise" style="--d:3"><h2>Ready to move <span class="count">' + liveMoves().length + '</span></h2>' +
            '<a href="#/moves" data-go="moves">See all</a></div>' +
          '<div class="rise" style="--d:3">' + bento(liveMoves().slice(0, 3)) + '</div>';
      return body('home-body',
        Proto.header() +
        '<p class="hello rise">Good morning, John</p>' +
        '<h1 class="disp home-line rise" style="--d:1">2 needs.<br>' + (clear ? 'All caught up.' : liveMoves().length + ' moves.') + '</h1>' +
        needs + moves +
        '<div class="sub-head rise" style="--d:5"><h2>Your events <span class="count">2</span></h2><a href="#/events" data-go="events">All events</a></div>' +
        '<div class="ev-home rise" style="--d:5">' +
          '<section class="ev-live" aria-label="Live now: ConTech Connect Mexico City">' +
            '<a class="ev-live-top" href="#/events" data-go="events" data-evsel="live">' + thumb('woman-yellow') +
              '<span><span class="label ev-live-when"><span class="live-dot" aria-hidden="true"></span>Live now · Day 1 of 2</span>' +
              '<h3>ConTech Connect Mexico City</h3><span class="meta">Expo Santa Fe · until 18:00</span></span></a>' +
            evNextLine() +
            '<div class="ev-live-do"><a class="move-do" href="#/event-checkin" data-go="event-checkin" data-evsel="live">' + icon('qr') + 'Your pass</a>' +
              '<a class="move-do" href="#/event" data-go="event" data-agenda>' + icon('calendar') + 'Agenda</a></div>' +
          '</section>' +
          '<a class="ev-soon" href="#/events" data-go="events" data-evsel="bajio">' +
            '<span class="ev-date"><span class="label">Feb</span>18</span>' +
            '<span><span class="label">Registered · 18 to 19 Feb</span><h3>Infra Week Bajío</h3><span class="meta">Querétaro Centro de Congresos</span></span>' + icon('chevron') + '</a>' +
        '</div>');
  }
  Proto.screen('home', { tab: 'home', render: function () { return homeRender(false); }, mount: movesMount });
  Proto.screen('home-clear', { tab: 'home', render: function () { return homeRender(true); }, mount: movesMount });

  /* ---------- moves: See all, one list in the same order (today → waiting → new) ---------- */
  Proto.screen('moves', {
    tab: 'home',
    render: function () {
      return body('moves-body',
        Proto.header({ back: true, title: 'Ready to move' }) +
        '<h1 class="disp home-line rise">' + liveMoves().length + ' moves<br>wait on you.</h1>' +
        '<ol class="move-list rise" style="--d:1">' + liveMoves().map(function (m, i) { return moveRow(m, i === 0); }).join('') + '</ol>' +
        '<p class="cap moves-note">A move leaves this list the moment it is done.</p>');
    },
    mount: movesMount
  });

  /* ---------- notifications ---------- */
  Proto.screen('notifications', {
    tab: null,
    render: function () {
      function note(go, lead, title, meta, isNew) {
        return row(go, lead, (isNew ? '<span class="new-dot" aria-label="New"></span>' : '') + title, meta);
      }
      function tile(name) { return '<span class="note-icon">' + icon(name) + '</span>'; }
      return body('',
        Proto.header({ back: true, title: 'Notifications' }) +
        '<div class="notes">' +
          '<span class="label">Today</span>' +
          note('need', tile('compass'), '2 companies fit your need', 'Smarter railway monitoring · 08:10', true) +
          note('meeting', tile('calendar'), 'Meet GeoTrack at 14:30', 'Diego Ramos confirmed · 07:45', true) +
          note('events', tile('qr'), 'Check-in is open', 'ConTech Connect Mexico City · 07:00', false) +
          '<span class="label">Yesterday</span>' +
          note('match', MAYA_AVATAR, 'Maya Laurent fits your need', 'Solutions director · InfraVision AI', false) +
          note('company', tile('proof'), 'GeoTrack evidence confirmed', 'Confirmed by the client', false) +
        '</div>');
    }
  });

  /* the + (Create) is its own file now: screens/create.js, a guided flow (4 Dec 2026) */

  /* ---------- confirm need: the AI reads the need back ---------- */
  function kv(label, value, wide) {
    return '<div class="kv' + (wide ? ' wide' : '') + '"><dt class="label">' + label + '</dt><dd>' + value + '</dd></div>';
  }
  function understood() {
    var looks = ['Companies with railway monitoring experience', 'A delivery team on the ground in Mexico', 'Evidence confirmed by a client'];
    return '<h2 class="page-title rise">Did we get this right?</h2>' +
      '<div class="said rise" style="--d:1"><span class="label">You said</span><p class="quote">' + esc(Proto.state.need) + '</p></div>' +
      '<dl class="pairs rise" style="--d:2">' +
        kv('Goal', 'Detect ground movement early', true) +
        kv('Place', 'Mexico') + kv('Sector', 'Railway') +
        kv('Stage', 'In construction') + kv('Connectivity', 'Intermittent on site') +
      '</dl>' +
      '<div class="look rise" style="--d:3"><p class="label">We will look for</p><ul>' + looks.map(function (text) {
        return '<li>' + icon('check') + text + '</li>';
      }).join('') + '</ul></div>' +
      '<div class="foot rise" style="--d:4">' +
        '<button class="btn btn-primary" type="button" data-go="need">Looks right, show matches' + icon('arrow') + '</button>' +
        '<a class="go" href="#/create-need" data-go="create-need">Change the need</a>' +
      '</div>';
  }
  Proto.screen('confirm-need', {
    tab: null,
    render: function () {
      var ready = /[?&]ready\b/.test(location.hash);
      return body('',
        Proto.header({ back: true, title: 'Your need' }) +
        '<div class="confirm-slot" style="display:contents">' + (ready ? understood() :
          '<div class="reading" role="status">' + Proto.mark('play') +
            '<p class="label">Reading your need</p><p class="quote">' + esc(Proto.state.need) + '</p></div>') +
        '</div>');
    },
    mount: function (root) {
      var slot = root.querySelector('.confirm-slot');
      if (!slot.querySelector('.reading')) return;
      var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var timer = setTimeout(function () { slot.innerHTML = understood(); }, calm ? 700 : 2000);
      return function () { clearTimeout(timer); };
    }
  });

  /* ---------- matches: who can help ---------- */
  Proto.screen('matches', {
    tab: null,
    render: function () {
      function result(d, photo, alt, name, why, facts) {
        return '<a class="card result rise" style="--d:' + d + '" href="#/company" data-go="company">' +
          '<span class="result-photo">' + img(photo, alt) + '</span>' +
          '<span class="result-body"><span><h3>' + name + '</h3><p class="why">' + why + '</p>' +
          '<span class="facts">' + facts + '</span></span>' + icon('chevron') + '</span></a>';
      }
      return body('',
        Proto.header({ back: true, title: 'Smarter railway monitoring' }) +
        '<h2 class="disp ask">Who can help?</h2>' +
        '<p class="ask-sub">Two companies fit <b>' + esc(Proto.state.need) + '</b>.</p>' +
        '<div class="results">' +
          result(1, 'surveyor', 'A surveyor at a total station on a green embankment', 'GeoTrack Systems',
            'Rail experience and a local team in Mexico',
            '<span class="proof">' + icon('proof') + 'Client-confirmed evidence</span>') +
          result(2, 'earth-golden', 'An excavator on an earthworks site at golden hour', 'InfraVision AI',
            'Specialist analytics for earthworks',
            '<span class="proof proof-open">' + icon('users') + 'Needs a local partner</span>') +
        '</div>' +
        '<div class="sub-head rise" style="--d:3"><h2>People</h2><a href="#/discover" data-go="discover">Discover more</a></div>' +
        '<div class="card people rise" style="--d:3">' +
          row('match', MAYA_AVATAR, 'Maya Laurent', 'Solutions director · InfraVision AI') +
          row('person', '<span class="avatar" aria-hidden="true">D</span>', 'Diego Ramos', 'Deployment lead · GeoTrack Systems') +
        '</div>');
    }
  });

  /* ---------- match: meet your next collaborator ---------- */
  Proto.screen('match', {
    tab: 'discover',
    render: function () {
      return body('',
        Proto.header() +
        '<h1 class="disp loud">Meet your next<br>collaborator</h1>' +
        '<div class="chips" role="group" aria-label="Show">' +
          '<button class="chip" type="button" aria-pressed="true">For you</button>' +
          '<button class="chip" type="button" aria-pressed="false">Companies</button>' +
          '<button class="chip" type="button" aria-pressed="false">Experts</button>' +
          '<button class="chip" type="button" aria-pressed="false">Industry</button>' +
        '</div>' +
        '<article class="person">' +
          img('maya', 'Maya Laurent on site, in an orange hard hat') +
          '<div class="card person-info">' +
            '<div class="person-top"><h2>Maya Laurent</h2><span class="tag">' + icon('mutual') + '<span class="label">Mutual opportunity</span></span></div>' +
            '<p class="role">Solutions director · InfraVision AI</p>' +
            '<dl class="kv"><dt class="label">Why this fits</dt><dd>Earthworks analytics, seeking a local partner</dd></dl>' +
            '<a class="go" href="#/person" data-go="person">Explore work' + icon('arrow') + '</a>' +
          '</div>' +
        '</article>' +
        '<div class="actions">' +
          '<button class="btn btn-secondary btn-pass" type="button" aria-pressed="false">Pass</button>' +
          '<button class="btn btn-secondary btn-meet" type="button" data-go="meeting">Schedule a meeting</button>' +
          '<button class="btn btn-primary" type="button" data-go="request-intro">Connect' + icon('arrow') + '</button>' +
        '</div>');
    },
    mount: function (root) {
      var pass = root.querySelector('.btn-pass');
      var card = root.querySelector('.person');
      pass.addEventListener('click', function () {
        var passed = pass.getAttribute('aria-pressed') !== 'true';
        pass.setAttribute('aria-pressed', String(passed));
        pass.textContent = passed ? 'Undo' : 'Pass';
        card.classList.toggle('passed', passed);
        Proto.toast(passed ? 'Passed. You will see fewer matches like this.' : 'Maya is back in your matches.');
      });
    }
  });

  /* ---------- request an introduction (for the match in Proto.state.fit) ---------- */
  function chosen() { var f = (Proto.FITS || {})[Proto.state.fit]; return f || { name: 'InfraVision AI', contact: { name: 'Maya Laurent', role: 'Solutions director', photo: 'maya', first: 'Maya' } }; }
  function who(c) { return '<span class="avatar">' + (c.photo ? img(c.photo, c.name) : c.name.split(' ').slice(-2).map(function (w) { return w[0]; }).join('')) + '</span>'; }
  Proto.screen('request-intro', {
    tab: null,
    render: function () {
      var f = chosen(), c = f.contact;
      return body('',
        Proto.header({ back: true, title: 'Ask for an introduction' }) +
        '<div class="card to">' +
          '<div class="rowitem">' + who(c) + '<div><h3>' + c.name + '</h3><p class="meta">' + c.role + ' · ' + (f.kind === 'Expert' ? 'Andes Geotecnia' : f.name) + '</p></div><span></span></div>' +
          '<p class="note"><span>About your need</span><span class="when">Smarter railway monitoring</span></p>' +
        '</div>' +
        '<form class="signin-form">' +
          '<div class="field message"><label for="intro-text">Your message</label>' +
            '<textarea id="intro-text" rows="5">Hi ' + c.first + ', we are monitoring railway earthworks in Mexico and your work looks like a fit. Could we talk about a pilot?</textarea>' +
            '<p class="cap">' + c.first + ' sees your name, your company and this need. You can edit the message.</p></div>' +
          '<div class="foot"><button class="btn btn-primary" type="submit">Send request' + icon('arrow') + '</button></div>' +
        '</form>');
    },
    mount: function (root) {
      root.querySelector('form').addEventListener('submit', function () { Proto.go('intro-sent'); });
    }
  });

  /* ---------- intro sent ---------- */
  Proto.screen('intro-sent', {
    tab: null,
    render: function () {
      var f = chosen(), c = f.contact;
      return body('',
        '<div class="sent">' + Proto.mark('play') +
          '<h1 class="disp sent-line">Intro<br>sent.</h1>' +
          '<p class="sent-text">' + c.name + ' has your request. Most people answer within 2 days. We will tell you the moment ' + c.first + ' does.</p>' +
          '<dl class="pairs">' + kv('To', c.name) + kv('About', 'Railway monitoring') + '</dl>' +
        '</div>' +
        '<div class="foot">' +
          '<button class="btn btn-primary" type="button" data-go="need">Back to your need' + icon('arrow') + '</button>' +
          '<a class="go" href="#/home" data-go="home">Go home</a>' +
        '</div>');
    }
  });
})();
