/* ConTech OS prototype: the + (Create) as a guided flow (Veeraj, 4 Dec 2026; plan in brain/13-create-plan.md).
   Screens: create (choose a route, then the steps, the read-back and done, all on one stage), create-need, create-offer,
   create-proof (open a route directly). One canvas stays alive through the whole flow, so the moving centre never jumps:
   the mark with the golden-angle dot field from the NFC screens, in four states: idle, listen, think, done.
   In the pilot the answers are read by word rules; later a model reads them. The screens stay the same. */
(function () {
  'use strict';

  function icon(name) { return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- the moving centre ----------
     Same maths as the mark and the NFC field: dot n at radius C * sqrt(n), turned 137.5 degrees from the last.
     A state is a target; the field eases toward it every frame, so changes glide. Typing gives it a small push. */
  var GOLDEN = Math.PI * (3 - Math.sqrt(5));
  var SPACING = 7.2;
  var STATES = {
    idle:   { bloom: 0.5,  spin: 0.04, wave: 0.35, lift: 0.8 },  // breathing: a small calm ring, a slow soft pulse
    listen: { bloom: 0.78, spin: 0.06, wave: 0.6, lift: 0.85 },  // you are answering: it opens toward you
    think:  { bloom: 1,    spin: 0.14, wave: 1,   lift: 1 },     // reading your answer: the full swirl, the wave pulses
    done:   { bloom: 0,    spin: 0.02, wave: 0,   lift: 0 }      // folds back into the solid mark
  };
  function field(canvas) {
    var ctx = canvas.getContext('2d'), dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w, h, cx, cy, inner, outer, dots;
    function size() {
      w = canvas.offsetWidth; h = canvas.offsetHeight;
      if (!w || !h) return;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = w / 2; cy = h / 2; inner = 41; outer = Math.max(Math.min(w, h) / 2 - 2, Math.min(w / 2, h * 0.9));   // 41 = the mark's radius plus a 13 px clear ring; around the card it reaches the sides
      dots = [];
      for (var n = 1; ; n++) {
        var r = SPACING * Math.sqrt(n);
        if (r > outer) break;
        if (r < inner) continue;
        var reach = (r - inner) / (outer - inner);
        dots.push({ r: r, a: n * GOLDEN, size: 0.6 + 1.4 * Math.pow(reach, 1.3), alpha: 0.1 + 0.32 * reach });   // soft: small, faint dots (Veeraj, 4 Dec 2026: "too strong")
      }
    }
    var cur = { bloom: 0, spin: 0.04, wave: 0, lift: 0 }, target = STATES.idle;
    var energy = 0, turn = 0, waveP = 0, last = performance.now(), raf = 0;
    function draw() {
      ctx.clearRect(0, 0, w, h);
      var bloomR = inner + cur.bloom * (outer - inner + 30), waveR = inner + waveP * (outer - inner + 66);
      ctx.fillStyle = '#0E1A3E';
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i], show = Math.min(1, Math.max(0, (bloomR - d.r) / 34));
        if (!show) continue;
        var dw = (d.r - waveR) / 34, pulse = Math.exp(-dw * dw) * cur.wave;   // a wide, soft wave
        var a = d.a + turn, r = d.r + energy * 6 * (d.r / outer);
        ctx.globalAlpha = Math.min(1, (d.alpha * cur.lift + 0.22 * pulse) * show);
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, d.size * (0.4 + 0.6 * show) * (1 + 0.45 * pulse + 0.25 * energy), 0, 6.2832);
        ctx.fill();
      }
    }
    function frame(now) {
      var dt = Math.min(50, now - last) / 1000, k = 1 - Math.exp(-dt * 3.2);
      last = now;
      for (var p in cur) cur[p] += (target[p] - cur[p]) * k;
      energy *= Math.exp(-dt * 2.5);
      turn += (cur.spin + energy * 0.3) * dt;
      waveP = (waveP + dt / 2.8) % 1;   // one slow pulse outward
      draw();
      raf = requestAnimationFrame(frame);
    }
    size();
    if (calm) { cur = Object.assign({}, target); draw(); }
    else raf = requestAnimationFrame(frame);
    return {
      set: function (s) { target = STATES[s]; if (calm) { cur = Object.assign({}, target); draw(); } },
      poke: function () { energy = Math.min(1, energy + 0.35); },
      fit: function () { if (canvas.offsetHeight !== h || canvas.offsetWidth !== w) { size(); if (calm) draw(); } },
      stop: function () { cancelAnimationFrame(raf); }
    };
  }

  /* ---------- what the first answer already says (word rules now, a model later) ---------- */
  var WORDS = [
    ['place', /mexic/i, 'Mexico'], ['place', /spain|spanish/i, 'Spain'], ['place', /fran(ce|ch)/i, 'France'], ['place', /peru/i, 'Peru'],
    ['place', /colombi/i, 'Colombia'], ['place', /quer[eé]taro/i, 'Querétaro, Mexico'],
    ['sector', /rail|track/i, 'Railway'], ['sector', /earthwork|embankment/i, 'Earthworks'], ['sector', /road|highway/i, 'Roads'],
    ['sector', /safety|incident/i, 'Site safety'], ['sector', /financ|fund/i, 'Financing'],
    ['goal', /monitor|survey|inspect|alert|settlement/i, 'Monitoring']
  ];
  function understand(text) {
    var got = {};
    WORDS.forEach(function (w) { if (!got[w[0]] && w[1].test(text)) got[w[0]] = w[2]; });
    return got;
  }

  /* ---------- the three routes ----------
     Each step: key, question, hint, suggestions. skipIf = a fact the first answer can already give.
     The first step is always open: say it in your own words. */
  var ROUTES = {
    need: {
      icon: 'search',
      steps: [
        { key: 'what', q: 'What do you need?', hint: 'Say it the way you would tell a colleague.',
          tries: ['Monitor railway earthworks in Mexico', 'Site safety training in Spanish', 'Drone surveys for a highway in Peru'] },
        { key: 'place', skipIf: 'place', q: 'Where is it?', hint: 'The country or the site.', tries: ['Mexico', 'Colombia', 'Peru', 'Spain'] },
        { key: 'when', q: 'How soon?', hint: 'So we know who to show you first.', tries: ['This month', 'This quarter', 'Just exploring'] },
        { key: 'proof', q: 'What would prove it works?', hint: 'What you need to see before you say yes.',
          tries: ['A pilot on one site', 'Results from a similar project', 'A client who confirms it'] }
      ],
      read: [['what', 'You need'], ['place', 'Place'], ['sector', 'Sector'], ['when', 'Timing'], ['proof', 'Proof wanted']],
      done: { title: 'Your need<br>is live.', text: 'We are looking for who has done it. The first fits land in Ready to move.',
        cta: 'See your need', go: 'need' }
    },
    offer: {
      icon: 'building',
      steps: [
        { key: 'what', q: 'What can you offer?', hint: 'A product, a service or expertise.',
          tries: ['Drone surveys for earthworks progress', 'Rail track inspection with a local crew', 'Site safety training in Spanish'] },
        { key: 'place', skipIf: 'place', q: 'Where can you deliver?', hint: 'Where your team can be on site.', tries: ['Mexico', 'Colombia', 'Peru', 'All of Latin America'] },
        { key: 'sector', skipIf: 'sector', q: 'Who is it for?', hint: 'The kind of work it fits.', tries: ['Railway', 'Earthworks', 'Roads', 'Ports'] },
        { key: 'proof', q: 'Do you have field proof?', hint: 'Proof is what makes buyers answer.', tries: ['Yes, from a past project', 'Not yet'] }
      ],
      read: [['what', 'You offer'], ['place', 'Delivered in'], ['sector', 'For'], ['proof', 'Field proof']],
      done: { title: 'Your offer<br>is live.', text: '3 live needs fit it. Ask the people behind them for a meeting.',
        cta: 'See the needs', go: 'discover', more: ['Add field proof', 'proof'] }
    },
    proof: {
      icon: 'proof',
      steps: [
        { key: 'what', q: 'What worked on site?', hint: 'One project, one result.',
          tries: ['Cut survey time 42% on a rail corridor', 'Settlement alerts 3 days earlier than manual checks', 'Zero lost-time incidents over a 6-week pilot'] },
        { key: 'project', q: 'Which project, and where?', hint: 'Name it the way the client would.', tries: ['Querétaro rail corridor, 2026', 'Bajío highway, 2025', 'Toluca commuter line, 2025'] },
        { key: 'measure', q: 'What did you measure?', hint: 'Before and after, in numbers.', tries: ['Survey time: 10 h to 5.8 h per km', 'Alert lead time: 0 to 3 days', 'Incidents: 4 to 0'] },
        { key: 'source', q: 'Where do the figures come from?', hint: 'A dated source lets the client confirm it, and an auditor check it.', tries: ['Site log, Oct 2026', 'Survey report (PDF)', 'Client dashboard export'] },
        { key: 'who', q: 'Who can confirm it?', hint: 'The client contact. They get one tap to confirm.', tries: ['Diego Ramos, GeoTrack Systems', 'The client’s site manager'] },
        { key: 'audience', q: 'Who can see it?', hint: 'You can stay anonymous. The figures still count for matching.', tries: ['Everyone, with our name', 'Everyone, anonymous', 'Network members only', 'Only us'] },
        { key: 'back', q: 'What do you want back?', hint: 'We use it to send you the right people.', tries: ['Introductions to similar projects', 'New customers', 'Partners', 'Just visibility'] }
      ],
      read: [['what', 'What worked'], ['project', 'Project'], ['measure', 'Measured'], ['source', 'Source'], ['who', 'Confirms it'], ['audience', 'Visible to'], ['back', 'In return']],
      done: { title: 'Sent to<br>confirm.', text: 'Once {who} confirms, it turns Silver: client-confirmed. Until then it shows as self-declared.',
        cta: 'See it in your proof', go: 'rex' }
    },
    /* an event you host (Veeraj, 4 Dec 2026; design in docs/superpowers/specs/2026-12-04-events-booking-design.md) */
    event: {
      icon: 'calendar',
      steps: [
        { key: 'what', q: 'What is the event?', hint: 'A meet-up, a site visit or a talk. Name it in a line.',
          tries: ['Site visit: Querétaro rail corridor', 'Meet-up: earthworks monitoring', 'Talk: pilots that end in a contract'] },
        { key: 'when', q: 'When is it?', hint: 'A date, or roughly when.', tries: ['Next week', '15 Jan 2027', 'This quarter'] },
        { key: 'where', skipIf: 'place', q: 'Where?', hint: 'The venue or the city. Online works too.', tries: ['Querétaro, Mexico', 'Mexico City', 'Online'] },
        { key: 'who', q: 'Who is it for?', hint: 'We invite the people it fits.', tries: ['Rail contractors', 'Earthworks teams', 'Anyone in the network'] },
        { key: 'places', q: 'How many places?', hint: 'We close booking when it is full.', tries: ['20', '50', '100'] }
      ],
      read: [['what', 'Event'], ['when', 'When'], ['where', 'Where'], ['who', 'For'], ['places', 'Places']],
      done: { title: 'Your event<br>is live.', text: 'It is in Events under Hosting. We invite the people it fits, and you see who books.',
        cta: 'See it in Events', go: 'events' }
    }
  };
  var ORDER = ['need', 'offer', 'proof', 'event'];
  /* the card each route makes (Veeraj, 4 Dec 2026: "the card builds itself") */
  var CARD = {
    need:  { name: 'A need', line: 'A problem to solve on site', type: 'Need', ph: 'Your need, in one line', post: 'Post the need', live: 'Live' },
    offer: { name: 'An offer', line: 'What your team can deliver', type: 'Offer', ph: 'Your offer, in one line', post: 'Post the offer', live: 'Live' },
    proof: { name: 'Field proof', line: 'A result you can show', type: 'Field proof', ph: 'The result, in one line', post: 'Send to confirm', live: 'Waiting to confirm' },
    event: { name: 'An event', line: 'A meet-up, site visit or talk', type: 'Event', ph: 'Your event, in one line', post: 'Post the event', live: 'Live' }
  };

  /* the flow's state lives with the demo session, so Back from a result returns to where you were */
  var g = Proto.state.guide || (Proto.state.guide = { route: null, step: 0, answers: {}, known: {}, stage: 'choose', from: null });
  function reset(route) { g.route = route || null; g.step = 0; g.answers = {}; g.known = {}; g.stage = route ? 'ask' : 'choose'; g.from = null; g.fresh = null; }
  function steps() { return ROUTES[g.route].steps; }
  /* the next step the answers do not already cover */
  function nextStep(i) {
    var s = steps();
    while (i < s.length && s[i].skipIf && g.known[s[i].skipIf] && !(s[i].key in g.answers)) { g.answers[s[i].key] = g.known[s[i].skipIf]; (g.skipped = g.skipped || []).push(s[i].key); i++; }
    return i;
  }
  function stepOf(key) { var at = -1; steps().forEach(function (s, i) { if (s.key === key) at = i; }); return at; }

  /* ---------- the parts of the stage ---------- */
  function bar() {
    var back = g.stage !== 'choose' && g.stage !== 'done';
    var dots = g.stage === 'ask' ? '<span class="gd-dots" aria-label="Step ' + (g.step + 1) + ' of ' + steps().length + '">' +
      steps().map(function (s, i) { return '<i class="' + (i < g.step ? 'done' : i === g.step ? 'now' : '') + '"></i>'; }).join('') + '</span>'
      : g.stage === 'read' ? '<span class="label">Check</span>' : '';
    return '<div class="gd-bar">' +
      (back ? '<button class="gd-back" type="button" data-gback aria-label="Back">' + icon('chevron-left') + '</button>' : '<span class="label">' + (g.stage === 'done' ? 'Done' : 'New') + '</span>') +
      dots + '</div>';
  }

  /* the card in the glow: the listing exactly as people will see it, filled one answer at a time.
     While you answer, the line being asked is marked; once you check it, every line is a button that reopens its question */
  function card() {
    if (!g.route) return '';
    var c = CARD[g.route], r = ROUTES[g.route], now = g.stage === 'ask' ? steps()[g.step].key : null, edit = g.stage === 'read';
    var status = g.stage === 'done' ? '<span class="gc-live' + (g.route === 'proof' ? ' gc-wait' : '') + '">' + c.live + '</span>' : '<span>Draft</span>';
    function line(key, inner, cls) {
      var at = stepOf(key), tag = edit && at > -1 ? 'button' : 'div';
      return '<' + tag + ' class="' + cls + (key === now ? ' gc-now' : '') + (key === g.fresh ? ' gc-new' : '') + '" data-k="' + key + '"' +
        (tag === 'button' ? ' type="button" data-edit="' + at + '"' : '') + '>' + inner + (tag === 'button' ? icon('chevron') : '') + '</' + tag + '>';
    }
    function val(key) { var v = g.answers[key] || g.known[key]; return v ? '<span class="gc-v">' + esc(v) + '</span>' : '<span class="gc-v gc-empty"></span>'; }
    var what = g.answers.what;
    return '<article class="gc" aria-label="Your ' + c.type.toLowerCase() + ', as people will see it">' +
      '<div class="gc-head"><span class="label">' + c.type + ' · ' + status + '</span>' + Proto.mark('', 'gc-mark') + '</div>' +
      line('what', '<span class="gc-v gc-title' + (what ? '' : ' gc-ph') + '" data-ph="' + esc(c.ph) + '">' + esc(what || c.ph) + '</span>', 'gc-what') +
      '<div class="gc-rows">' + r.read.slice(1).map(function (row) {
        return line(row[0], '<span class="label">' + row[1] + '</span>' + val(row[0]), 'gc-row');
      }).join('') + '</div></article>';
  }

  /* choose: the mark in the glow, and the three things you can post as three plain rows. A row is the whole button */
  function chooseView() {
    return '<div class="gd-say"><h1 class="disp gd-q">What are you<br>posting?</h1>' +
      '<p class="gd-hint">A few short questions. Your card builds as you answer.</p></div>' +
      '<div class="gd-routes">' + ORDER.map(function (k) {
        return '<button class="gd-route" type="button" data-route="' + k + '">' +
          '<span class="gd-route-icon">' + icon(ROUTES[k].icon) + '</span>' +
          '<span class="gd-route-text"><span class="gd-route-name">' + CARD[k].name + '</span><span class="gd-route-line">' + CARD[k].line + '</span></span>' +
          icon('arrow') + '</button>';
      }).join('') + '</div>';
  }

  function askView() {
    var s = steps()[g.step], val = g.answers[s.key] || '', first = g.step === 0, last = g.step === steps().length - 1;
    var note = g.skipped ? 'Got the ' + g.skipped.join(' and ') + ' from your words. It is on the card.' : '';
    g.skipped = null;
    return '<div class="gd-say"><h1 class="disp gd-q" id="gd-q">' + s.q + '</h1>' +
      '<p class="gd-hint" id="gd-hint">' + (note || s.hint) + '</p></div>' +
      '<div class="gd-tries" role="group" aria-label="Suggestions">' + s.tries.map(function (t) {
        return '<button class="chip gd-try" type="button" data-try="' + esc(t) + '" aria-pressed="' + (val === t) + '">' + esc(t) + '</button>';
      }).join('') + '</div>' +
      '<form class="gd-form" novalidate>' +
        '<div class="gd-input"><textarea id="gd-a" rows="1" aria-labelledby="gd-q" aria-describedby="gd-hint" placeholder="' + (first ? 'Type or speak' : 'Or type your own') + '">' + esc(val) + '</textarea>' +
          '<button class="gd-mic" type="button" aria-label="Speak" aria-pressed="false">' + icon('mic') + '</button></div>' +
        '<button class="btn btn-primary" type="submit">' + (g.from === 'read' || last ? 'Done' : 'Next') + icon('arrow') + '</button>' +
        (first ? '' : '<button class="go gd-skip" type="button" data-skip>Skip this one</button>') +
      '</form>';
  }

  /* check: no separate list. The card is the check; tap a line on it to change it */
  function readView() {
    return '<div class="gd-say"><h1 class="disp gd-q">Ready to post?</h1>' +
      '<p class="gd-hint">This is how people will see it. Tap any line to change it.</p></div>' +
      '<button class="btn btn-primary gd-go" type="button" data-confirm>' + CARD[g.route].post + icon('arrow') + '</button>';
  }

  function doneView() {
    var d = ROUTES[g.route].done;
    return '<div class="gd-say gd-done"><h1 class="disp gd-q">' + d.title + '</h1>' +
      '<p class="gd-hint">' + d.text.replace('{who}', esc((g.answers.who || 'the client').split(',')[0])) + '</p></div>' +
      '<div class="gd-end">' +
        '<button class="btn btn-primary" type="button" data-result>' + d.cta + icon('arrow') + '</button>' +
        (d.more && g.answers.proof === 'Not yet' ? '<button class="btn btn-secondary" type="button" data-route="' + d.more[1] + '">' + d.more[0] + '</button>' : '') +
        '<button class="go gd-skip" type="button" data-again>Start another</button>' +
      '</div>';
  }

  function view() { return g.stage === 'choose' ? chooseView() : g.stage === 'ask' ? askView() : g.stage === 'read' ? readView() : g.stage === 'done' ? doneView() : ''; }

  /* the stage: the field always runs; in choose it circles the mark, after that it circles the card */
  function stage() {
    return '<div class="app-body gd' + (g.route ? ' gd-carding' : '') + '">' + '<div class="gd-top">' + bar() + '</div>' +
      '<div class="gd-stage"><canvas class="gd-field" aria-hidden="true"></canvas>' + Proto.mark('', 'gd-mark') +
        '<div class="gd-card">' + card() + '</div></div>' +
      '<div class="gd-slot" aria-live="polite">' + (g.stage === 'think' ? '' : view()) + '</div></div>';
  }

  /* ---------- the screen ---------- */
  Proto.screen('create', {
    tab: 'create',
    render: function () { if (g.stage === 'think') g.stage = 'read'; return stage(); },
    mount: function (root) {
      var f = field(root.querySelector('.gd-field'));
      var slot = root.querySelector('.gd-slot'), top = root.querySelector('.gd-top'), held = root.querySelector('.gd-card');
      var gd = root.querySelector('.gd');
      var timers = [], micTimer = 0;
      function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
      function mood() { f.set(g.stage === 'done' ? 'done' : g.stage === 'ask' ? 'listen' : 'idle'); }

      /* swap the words under the centre and refresh the card; the field itself never re-renders */
      function show() {
        gd.classList.toggle('gd-carding', !!g.route);
        top.innerHTML = bar();
        held.innerHTML = card();
        g.fresh = null;
        slot.innerHTML = view();
        slot.classList.remove('gd-swap'); void slot.offsetWidth; slot.classList.add('gd-swap');
        var sc = gd; while (sc && !(sc.scrollHeight > sc.clientHeight + 2 && getComputedStyle(sc).overflowY !== 'visible')) sc = sc.parentElement;
        if (sc) sc.scrollTop = 0;
        f.fit(); mood(); wire();
      }
      /* between answers the field swirls round the card for a moment: it is reading */
      function think(ms, then) {
        g.stage = 'think';
        slot.classList.add('gd-out');
        gd.classList.add('gd-thinking');
        f.set('think');
        later(function () { gd.classList.remove('gd-thinking'); slot.classList.remove('gd-out'); then(); show(); }, calm ? 0 : ms);
      }
      /* what you type shows on the card as you type it */
      function live(text) {
        var k = steps()[g.step].key, v = held.querySelector('[data-k="' + k + '"] .gc-v');
        if (!v) return;
        text = text.replace(/\s+/g, ' ').trim();
        if (k === 'what') { v.textContent = text || v.getAttribute('data-ph'); v.classList.toggle('gc-ph', !text); }
        else { v.textContent = text; v.classList.toggle('gc-empty', !text); }
      }

      function answer(value) {
        var s = steps()[g.step];
        value = String(value || '').replace(/\s+/g, ' ').trim();
        if (!value && g.step === 0) { Proto.toast('Say it in a line first, or tap one above.'); return; }
        if (value) g.answers[s.key] = value; else delete g.answers[s.key];
        g.fresh = value ? s.key : null;
        if (g.step === 0) { var k = understand(value); g.known = k; }
        var back = g.from === 'read';
        think(g.step === 0 ? 1100 : 520, function () {
          if (back) { g.from = null; g.stage = 'read'; return; }
          var n = nextStep(g.step + 1);
          if (n >= steps().length) g.stage = 'read'; else { g.stage = 'ask'; g.step = n; }
        });
      }

      function wire() {
        var area = slot.querySelector('#gd-a');
        if (!area) return;
        area.addEventListener('input', function () { f.poke(); live(area.value); });
        area.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); answer(area.value); } });
        slot.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); answer(area.value); });
      }

      root.addEventListener('click', function (e) {
        var t;
        if ((t = e.target.closest('[data-route]'))) {   /* the mark gives way to a blank card of that kind */
          reset(t.getAttribute('data-route')); g.stage = 'think';
          gd.classList.add('gd-carding'); held.innerHTML = card(); held.firstChild.classList.add('gc-enter'); f.fit();
          think(650, function () { g.stage = 'ask'; }); return;
        }
        if (e.target.closest('[data-gback]')) {
          if (g.stage === 'read') { g.stage = 'ask'; g.step = steps().length - 1; }
          else if (g.stage === 'ask' && g.step > 0) { var i = g.step - 1; while (i > 0 && steps()[i].skipIf && g.known[steps()[i].skipIf]) i--; g.step = i; }
          else reset();
          show(); return;
        }
        if ((t = e.target.closest('[data-try]'))) {
          var area = slot.querySelector('#gd-a');
          area.value = t.getAttribute('data-try'); live(area.value);
          slot.querySelectorAll('[data-try]').forEach(function (c) { c.setAttribute('aria-pressed', String(c === t)); });
          f.poke();
          if (g.step === 0) { area.focus(); return; }         // the open answer: you may add to it before Next
          answer(area.value); return;                         // a suggestion is a whole answer
        }
        if (e.target.closest('[data-skip]')) { answer(''); return; }
        if ((t = e.target.closest('.gd-mic'))) {
          if (t.getAttribute('aria-pressed') === 'true') return;
          t.setAttribute('aria-pressed', 'true');
          var hint = slot.querySelector('#gd-hint'), was = hint.textContent, a = slot.querySelector('#gd-a');
          hint.textContent = 'Listening…';
          var pokes = setInterval(function () { f.poke(); }, 160);
          micTimer = setTimeout(function () {
            clearInterval(pokes);
            t.setAttribute('aria-pressed', 'false'); hint.textContent = was;
            if (!a.value.trim()) { a.value = steps()[g.step].tries[0]; live(a.value); }
          }, 1800);
          return;
        }
        if ((t = e.target.closest('[data-edit]'))) { g.from = 'read'; g.stage = 'ask'; g.step = +t.getAttribute('data-edit'); show(); return; }
        if (e.target.closest('[data-confirm]')) {
          if (g.route === 'proof' && Proto.rex) Proto.rex.add(g.answers);   /* it joins Your proof, waiting for the client */
          if (g.route === 'event') {   /* it joins Events, under Hosting */
            var a = g.answers, hosted = Proto.state.hosted || (Proto.state.hosted = []);
            hosted.unshift({ id: 'host' + (hosted.length + 1), name: a.what, when: a.when || 'Date to be set', where: a.where || 'Place to be set',
              who: a.who || 'Anyone in the network', places: a.places || '50' });
          }
          think(900, function () { g.stage = 'done'; });
          return;
        }
        if (e.target.closest('[data-result]')) {
          var d = ROUTES[g.route].done;
          if (g.route === 'need') Proto.state.need = g.answers.what;
          if (g.route === 'event') Proto.state.evTab = 'hosting';
          var go = d.go; reset(); Proto.go(go); return;
        }
        if (e.target.closest('[data-again]')) { reset(); show(); }
      });

      f.fit(); mood();
      wire();
      return function () { f.stop(); timers.forEach(clearTimeout); clearTimeout(micTimer); };
    }
  });

  /* each route has its own address: Home's "Post a new need", REX's "Add field proof", the jump list */
  ORDER.forEach(function (k) {
    Proto.screen('create-' + k, {
      tab: 'create',
      render: function () { reset(k); return Proto.screens.create.render(); },
      mount: function (r) { return Proto.screens.create.mount(r); }
    });
  });
})();
