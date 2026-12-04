/* ConTech OS prototype: getting in (Veeraj, 4 Dec 2026). Replaces the old login, signin and create-account screens.
   Flow: login (welcome) → signin → home, or login → create-account → verify → home. LinkedIn and Google sign in at once.
   The picture is one titanium globe tucked into the top-right corner of every step, in the same place, turning very slowly,
   so moving between steps feels like one surface. Its meridians are cut grooves (a light edge over a dark one), its rim
   leans navy, and the side away from the corner fades into the bone page. One small orange point travels its orbit:
   the connection. Reduced motion: it stands still. Demo data only. */
(function () {
  'use strict';

  function icon(name) { return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }
  var LINKEDIN = '<svg class="au-brand" viewBox="0 0 24 24" aria-hidden="true"><path fill="#0A66C2" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>';
  var GOOGLE = '<svg class="au-brand" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.84 14.1A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.34-2.1V7.06H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.94l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"/></svg>';

  /* ---------- the globe ---------- */
  var C = 200, R = 168, TILT = -22, MERIDIANS = 10, LATS = [-60, -30, 0, 30, 60], TURN = 120000;   /* one turn in two minutes */
  var ORBIT = { rx: 214, ry: 58, turn: 26000 };
  function globe() {
    return '<div class="au-globe" aria-hidden="true"><svg viewBox="0 0 400 400">' +
      '<defs>' +
        /* titanium: a cool bright face, grey mid-tones, a navy rim. Kept low so it never shouts */
        '<radialGradient id="au-body" cx="34%" cy="30%" r="78%">' +
          '<stop offset="0" stop-color="#FBFCFD"/><stop offset=".24" stop-color="#E4E8EE"/><stop offset=".54" stop-color="#B7BFCC"/>' +
          '<stop offset=".8" stop-color="#7885A1"/><stop offset="1" stop-color="#2C3B66"/></radialGradient>' +
        /* a warm reflected light from below, the brand's orange, faint */
        '<radialGradient id="au-warm" cx="22%" cy="88%" r="55%"><stop offset="0" stop-color="#FF5A1F" stop-opacity=".22"/><stop offset="1" stop-color="#FF5A1F" stop-opacity="0"/></radialGradient>' +
        /* a soft specular sweep */
        '<linearGradient id="au-sheen" x1="0" y1="0" x2="1" y2="1"><stop offset=".25" stop-color="#fff" stop-opacity=".0"/><stop offset=".45" stop-color="#fff" stop-opacity=".55"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
        /* the fade into the page: strong at the corner, gone toward the content */
        '<radialGradient id="au-fade-g" cx="76%" cy="20%" r="86%"><stop offset=".52" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
        '<mask id="au-fade" maskUnits="userSpaceOnUse" x="-40" y="-40" width="480" height="480"><rect x="-40" y="-40" width="480" height="480" fill="url(#au-fade-g)"/></mask>' +
        '<clipPath id="au-clip"><circle cx="' + C + '" cy="' + C + '" r="' + R + '"/></clipPath>' +
      '</defs>' +
      '<g mask="url(#au-fade)">' +
        '<path class="au-orbit-back" fill="none"/>' +
        '<circle cx="' + C + '" cy="' + C + '" r="' + R + '" fill="url(#au-body)"/>' +
        '<circle cx="' + C + '" cy="' + C + '" r="' + R + '" fill="url(#au-warm)"/>' +
        '<g clip-path="url(#au-clip)"><g transform="rotate(' + TILT + ' ' + C + ' ' + C + ')">' +
          '<g class="au-cuts" fill="none"></g>' +
        '</g>' +
        '<ellipse class="au-sheen" cx="150" cy="120" rx="150" ry="62" fill="url(#au-sheen)" transform="rotate(-38 150 120)"/></g>' +
        '<circle cx="' + C + '" cy="' + C + '" r="' + (R - .75) + '" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.5"/>' +
        '<path class="au-orbit-front" fill="none"/>' +
        '<circle class="au-sat" r="4.5" fill="#FF5A1F"/>' +
      '</g></svg></div>';
  }
  /* one groove: the cut's shadow, then its lit edge one pixel up-left */
  function groove(d, a) {
    return '<path d="' + d + '" stroke="#24335C" stroke-opacity="' + (.26 * a).toFixed(3) + '" stroke-width="1.6"/>' +
      '<path d="' + d + '" transform="translate(-.9 -.9)" stroke="#fff" stroke-opacity="' + (.7 * a).toFixed(3) + '" stroke-width="1.1"/>';
  }
  function cuts(t) {
    var out = '', k, lam, s, c, rx;
    for (k = 0; k < MERIDIANS; k++) {        /* the meridians: only their front halves, fading at the limb */
      lam = t + k * Math.PI * 2 / MERIDIANS; s = Math.sin(lam); c = Math.cos(lam);
      if (c <= 0.02) continue;
      rx = Math.abs(R * s);
      out += groove('M' + C + ' ' + (C - R) + 'A' + rx.toFixed(2) + ' ' + R + ' 0 0 ' + (s > 0 ? 1 : 0) + ' ' + C + ' ' + (C + R), Math.min(1, c * 1.6));
    }
    LATS.forEach(function (lat) {             /* the parallels: front halves of tilted circles */
      var r = R * Math.cos(lat * Math.PI / 180), y = C - R * Math.sin(lat * Math.PI / 180) * .94, ry = r * .26;
      out += groove('M' + (C - r).toFixed(2) + ' ' + y.toFixed(2) + 'A' + r.toFixed(2) + ' ' + ry.toFixed(2) + ' 0 0 0 ' + (C + r).toFixed(2) + ' ' + y.toFixed(2), .9);
    });
    return out;
  }
  function orbitHalf(front) {
    /* the orbit ring, tilted like the globe: its back half passes behind the sphere */
    return 'M' + (C - ORBIT.rx) + ' ' + C + 'A' + ORBIT.rx + ' ' + ORBIT.ry + ' 0 0 ' + (front ? 0 : 1) + ' ' + (C + ORBIT.rx) + ' ' + C;
  }
  function spin(root) {
    var g = root.querySelector('.au-globe');
    if (!g) return null;
    var svg = g.querySelector('svg'), cutsEl = svg.querySelector('.au-cuts'), sat = svg.querySelector('.au-sat');
    var tilt = 'rotate(' + TILT + ' ' + C + ' ' + C + ')';
    ['.au-orbit-back', '.au-orbit-front'].forEach(function (sel, i) {
      var p = svg.querySelector(sel);
      p.setAttribute('d', orbitHalf(i === 1)); p.setAttribute('transform', tilt);
      p.setAttribute('stroke', '#13224F'); p.setAttribute('stroke-opacity', i ? '.22' : '.1'); p.setAttribute('stroke-width', '1');
    });
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var raf = 0, last = 0;
    function frame(now) {
      /* the clock is the page's, not the screen's: moving between steps never restarts the turn */
      if (now - last > 33) {
        last = now;
        cutsEl.innerHTML = cuts((now % TURN) / TURN * Math.PI * 2);
        var a = (now % ORBIT.turn) / ORBIT.turn * Math.PI * 2, x = ORBIT.rx * Math.cos(a), y = ORBIT.ry * Math.sin(a);
        var r = TILT * Math.PI / 180, px = C + x * Math.cos(r) - y * Math.sin(r), py = C + x * Math.sin(r) + y * Math.cos(r);
        var behind = Math.sin(a) < 0 && Math.hypot(px - C, py - C) < R;
        sat.setAttribute('cx', px.toFixed(2)); sat.setAttribute('cy', py.toFixed(2));
        sat.setAttribute('opacity', behind ? '0' : (0.55 + 0.45 * Math.max(0, Math.sin(a))).toFixed(2));
      }
      if (!still) raf = requestAnimationFrame(frame);
    }
    frame(performance.now());
    return function () { cancelAnimationFrame(raf); };
  }

  function page(cls, html) { return '<div class="app-body au ' + cls + '">' + globe() + '<div class="au-content">' + html + '</div></div>'; }
  function back() { return '<header class="bar bar-sub au-bar"><button class="bar-back" type="button" data-back aria-label="Back">' + icon('chevron-left') + '</button></header>'; }
  function field(id, label, type, value, extra) {
    return '<div class="field au-field"><label for="' + id + '">' + label + '</label><span class="au-input">' +
      '<input id="' + id + '" type="' + type + '" autocomplete="off" value="' + value + '">' + (extra || '') + '</span></div>';
  }
  /* a button that shows it is working before the next screen arrives */
  function busy(btn, text, then) {
    btn.disabled = true; btn.classList.add('au-busy');
    btn.innerHTML = '<span class="au-spin" aria-hidden="true"></span>' + text;
    setTimeout(then, 800);
  }

  /* ---------- login: the welcome ---------- */
  Proto.screen('login', {
    tab: null,
    render: function () {
      return page('au-welcome',
        '<div class="lockup au-lockup"><svg class="mark" aria-hidden="true"><use href="#m-32"/></svg><span class="wm">ConTech<i>OS</i></span></div>' +
        '<h1 class="disp au-line">Connection<br>creates<br>growth.</h1>' +
        '<p class="au-sub">Describe a need. Find the companies, experts and field proof behind real projects.</p>' +
        '<div class="au-actions">' +
          '<button class="btn btn-primary" type="button" data-go="signin">Continue with email' + icon('arrow') + '</button>' +
          '<p class="au-or"><span>or continue with</span></p>' +
          '<div class="au-social">' +
            '<button class="btn au-glass" type="button" data-social="LinkedIn">' + LINKEDIN + 'LinkedIn</button>' +
            '<button class="btn au-glass" type="button" data-social="Google">' + GOOGLE + 'Google</button>' +
          '</div>' +
          '<p class="au-foot">New to ContechOS? <a href="#/create-account" data-go="create-account">Create an account</a></p>' +
        '</div>');
    },
    mount: function (root) {
      root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-social]');
        if (!b || b.disabled) return;
        var who = b.getAttribute('data-social');
        busy(b, who, function () { Proto.toast('Signed in with ' + who + '. Welcome back, John.'); Proto.go('home'); });
      });
      return spin(root);
    }
  });

  /* ---------- signin ---------- */
  Proto.screen('signin', {
    tab: null,
    render: function () {
      return page('au-form',
        back() +
        '<h1 class="disp au-title">Welcome<br>back.</h1>' +
        '<p class="au-sub">Sign in to your projects and your network.</p>' +
        '<form class="au-fields" novalidate>' +
          field('email', 'Work email', 'email', 'john@metrobuild.com') +
          field('password', 'Password', 'password', 'demo-only-1', '<button class="au-show" type="button" data-show aria-pressed="false">Show</button>') +
          '<button class="go au-forgot" type="button" data-forgot>Forgot password?</button>' +
          '<div class="au-actions"><button class="btn btn-primary" type="submit">Sign in' + icon('arrow') + '</button></div>' +
        '</form>' +
        '<p class="au-foot">New to ContechOS? <a href="#/create-account" data-go="create-account">Create an account</a></p>');
    },
    mount: function (root) {
      var form = root.querySelector('form'), pw = root.querySelector('#password');
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        busy(form.querySelector('[type=submit]'), 'Signing in', function () { Proto.go('home'); });
      });
      root.addEventListener('click', function (e) {
        var t = e.target.closest('[data-show]');
        if (t) { var on = pw.type === 'password'; pw.type = on ? 'text' : 'password'; t.textContent = on ? 'Hide' : 'Show'; t.setAttribute('aria-pressed', String(on)); }
        if (e.target.closest('[data-forgot]')) Proto.toast('A reset link is on its way to john@metrobuild.com');
      });
      return spin(root);
    }
  });

  /* ---------- create-account: three details ---------- */
  var ROLES = ['Contractor', 'Solution provider', 'Investor', 'Expert', 'University'];
  Proto.screen('create-account', {
    tab: null,
    render: function () {
      return page('au-form',
        back() +
        '<h1 class="disp au-title">Join the<br>network.</h1>' +
        '<p class="au-sub">Three details and you are in.</p>' +
        '<form class="au-fields" novalidate>' +
          field('ca-name', 'Full name', 'text', 'John Carter') +
          field('ca-email', 'Work email', 'email', 'john@metrobuild.com') +
          '<p class="au-label" id="ca-role">You are a</p>' +
          '<div class="chips chips-wrap au-roles" role="group" aria-labelledby="ca-role">' + ROLES.map(function (r, i) {
            return '<button class="chip" type="button" data-role aria-pressed="' + (i === 0) + '">' + r + '</button>';
          }).join('') + '</div>' +
          '<div class="au-actions"><button class="btn btn-primary" type="submit">Create account' + icon('arrow') + '</button></div>' +
        '</form>' +
        '<p class="au-foot">Already a member? <a href="#/signin" data-go="signin">Sign in</a></p>');
    },
    mount: function (root) {
      var form = root.querySelector('form');
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        busy(form.querySelector('[type=submit]'), 'Creating your account', function () { Proto.go('verify'); });
      });
      root.addEventListener('click', function (e) {
        var t = e.target.closest('[data-role]');
        if (t) root.querySelectorAll('[data-role]').forEach(function (c) { c.setAttribute('aria-pressed', String(c === t)); });
      });
      return spin(root);
    }
  });

  /* ---------- verify: the code from the email. The phone offers it, as phones do; one tap fills it ---------- */
  var CODE = '418263';
  Proto.screen('verify', {
    tab: null,
    render: function () {
      var boxes = '';
      for (var i = 0; i < 6; i++) boxes += '<span class="au-digit" data-digit></span>';
      return page('au-form',
        back() +
        '<h1 class="disp au-title">Check your<br>email.</h1>' +
        '<p class="au-sub">We sent a 6-digit code to <b>john@metrobuild.com</b>.</p>' +
        '<label class="au-code" for="au-code-in">' + boxes +
          '<input id="au-code-in" inputmode="numeric" maxlength="6" autocomplete="one-time-code" aria-label="The 6-digit code"></label>' +
        '<button class="au-suggest" type="button" data-fill><span class="label">From Mail</span><b>418 263</b></button>' +
        '<div class="au-actions"><button class="btn btn-primary" type="button" data-verify disabled>Verify and continue' + icon('arrow') + '</button></div>' +
        '<p class="au-foot">No email? <button class="go au-link" type="button" data-resend>Send it again</button></p>');
    },
    mount: function (root) {
      var input = root.querySelector('#au-code-in'), digits = root.querySelectorAll('[data-digit]'), go = root.querySelector('[data-verify]');
      var timers = [];
      function show() {
        var v = input.value.replace(/\D/g, '').slice(0, 6); input.value = v;
        digits.forEach(function (d, i) { d.textContent = v[i] || ''; d.classList.toggle('on', !!v[i]); d.classList.toggle('now', i === v.length); });
        go.disabled = v.length < 6;
      }
      input.addEventListener('input', show);
      root.addEventListener('click', function (e) {
        if (e.target.closest('[data-fill]')) {   /* the digits arrive one by one, as autofill does */
          e.target.closest('[data-fill]').hidden = true;
          input.value = '';
          CODE.split('').forEach(function (n, i) { timers.push(setTimeout(function () { input.value += n; show(); }, 70 * i)); });
        }
        if (e.target.closest('[data-resend]')) Proto.toast('A new code is on its way.');
        if (e.target.closest('[data-verify]') && !go.disabled) {
          busy(go, 'Verifying', function () { Proto.toast('Welcome to ContechOS, John.'); Proto.go('home'); });
        }
      });
      show();
      var stop = spin(root);
      return function () { timers.forEach(clearTimeout); if (stop) stop(); };
    }
  });
})();
