/* ConTech OS prototype: NFC exchange, network and own profile (owner: nfc-profile).
   Screens: nfc, nfc-ready, nfc-connecting, nfc-success, nfc-note, nfc-added, connection, nfc-shared,
   conversation, connections, nfc-qr, profile, profile-edit, settings. Demo data only. */
(function () {
  'use strict';

  Proto.icons(
    '<symbol id="i-nx-scan" viewBox="0 0 24 24"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></symbol>' +
    '<symbol id="i-nx-pencil" viewBox="0 0 24 24"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></symbol>' +
    '<symbol id="i-nx-sliders" viewBox="0 0 24 24"><path d="M21 4h-7"/><path d="M10 4H3"/><path d="M21 12h-9"/><path d="M8 12H3"/><path d="M21 20h-5"/><path d="M12 20H3"/><path d="M14 2v4"/><path d="M8 10v4"/><path d="M16 18v4"/></symbol>' +
    '<symbol id="i-nx-logout" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></symbol>'
  );

  /* ---------- demo data and state ---------- */

  var EVENT = 'ConTech Connect Mexico City';

  var me = {
    name: 'John Carter', role: 'Project director', company: 'MetroBuild', place: 'Mexico City',
    email: 'john@metrobuild.com', phone: '+52 55 5550 0118',
    sector: 'Rail and infrastructure', languages: 'English, Spanish',
    looking: 'A partner to monitor railway earthworks in Mexico.'
  };

  /* What a tap or a scan hands over. Name always goes; phone is off until the user turns it on. */
  var share = { role: true, company: true, email: true, phone: false };
  var FIELDS = [['role', 'Role'], ['company', 'Company'], ['email', 'Email'], ['phone', 'Phone']];
  var TAGS = ['Follow up', 'Pilot', 'Supplier', 'Expert', 'Investor'];

  var people = {
    maya: { name: 'Maya Laurent', role: 'Solutions director', company: 'InfraVision AI', photo: 'maya', pos: 'center 30%', zoom: [1.8, '52% 30%'],
      group: 'Today', when: 'Today, 11:42', where: EVENT, how: 'Phone tap', tags: [], note: '',
      email: 'maya@infravision.ai', phone: '+33 6 55 50 01 42', need: true,
      thread: [
        { from: 'them', at: '11:48', text: 'Good to meet you at the stand, John. I have sent the earthworks monitoring summary we talked about.' },
        { from: 'me', at: '11:52', text: 'Thanks, Maya. The northern corridor is the section I had in mind. Could your team work on it with a local partner?' },
        { from: 'them', at: '11:55', text: 'Yes. We would need a local team for installation and site access. GeoTrack Systems could be a fit.' },
        { from: 'me', at: '12:01', text: 'Good. I am meeting them at 14:30. Let us set up a call for the three of us this week.' }
      ] },
    diego: { name: 'Diego Ramos', role: 'Deployment lead', company: 'GeoTrack Systems', photo: 'surveyor', pos: 'center 30%', zoom: [1.6, '64% 38%'],
      group: 'Today', when: 'Today, 10:15', where: EVENT, how: 'QR code', tags: ['Supplier'],
      note: 'Local team in Mexico with rail experience. Meeting at 14:30.',
      email: 'diego@geotrack.mx', phone: '', need: true, thread: [] },
    sofia: { name: 'Sofia Marin', role: 'Geotechnical engineer', company: 'Andes Geotecnia', photo: 'woman-plan', pos: 'center 28%', zoom: [1.7, '58% 46%'],
      group: 'Earlier', when: '18 Nov', where: 'Rail Infrastructure Forum, Monterrey', how: 'QR code', tags: ['Expert'],
      note: 'Knows the soil conditions on the northern corridor.',
      email: 'sofia@andesgeotecnia.mx', phone: '', need: false, thread: [] },
    lucia: { name: 'Lucia Ortega', role: 'Site manager', company: 'Ferrovia Norte', photo: 'woman-yellow', pos: '18% 30%', zoom: [1.7, '34% 30%'],
      group: 'Earlier', when: '18 Nov', where: 'Rail Infrastructure Forum, Monterrey', how: 'QR code', tags: ['Follow up'],
      note: '', email: 'lucia@ferrovianorte.mx', phone: '+52 81 5550 0164', need: false, thread: [] },
    tomas: { name: 'Tomas Vega', role: 'Innovation lead', company: 'Grupo Altamira', photo: '', pos: '',
      group: 'Earlier', when: '4 Nov', where: 'Site visit, Querétaro', how: 'QR code', tags: ['Pilot'],
      note: 'Ran a six-week monitoring pilot last year. Open to sharing what worked.',
      email: 'tomas@grupoaltamira.mx', phone: '', need: false, thread: [] }
  };
  var ORDER = ['maya', 'diego', 'sofia', 'lucia', 'tomas'];

  var current = 'maya';      // whose connection screens are open
  /* other sections (Events: met so far, the recap) open one contact's connection screen */
  /* a link elsewhere (Home's moves) can name the contact it opens */
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-conn]');
    if (t) current = t.getAttribute('data-conn');
  }, true);
  Proto.contacts = {
    open: function (key) { current = key; Proto.go('connection'); },
    at: function (where) { return ORDER.filter(function (k) { return people[k].where === where; }).map(function (k) { return { key: k, p: people[k] }; }); }
  };
  var via = 'Phone tap';     // how the exchange in progress is being made
  var noteReturn = 'nfc-added';
  /* ---------- the search field (Veeraj's concept, 4 Dec 2026) ----------
     The mark stays solid and still (it never spins). Then dots bloom out of it into a golden-angle swirl, the same
     Fibonacci maths as the mark: dot n sits at radius C * sqrt(n), turned 137.5 degrees from the last. The swirl turns
     slowly while a wave pulses outward through it: searching. On a tap it phases out, and the connecting screen
     carries on from the same moment, so nothing jumps. One canvas, one frame loop, navy dots on the bone ground. */
  var FIELD = {
    hold: 450,        // ms the mark stays alone before the dots appear
    bloom: 1300,      // ms for the dots to bloom out to the edge
    spin: 0.11,       // radians per second the swirl turns
    wave: 2300,       // ms for one pulse to travel from the mark to the edge
    waveWidth: 22,    // px: how thick the pulse is
    spacing: 7.6,     // C in C * sqrt(n): the gap between dots (dense enough for the spiral arms to show)
    out: 650,         // ms to phase out
    t0: 0             // when the current search started, shared by ready and connecting
  };
  var GOLDEN = Math.PI * (3 - Math.sqrt(5));   // 137.5 degrees
  function easeOut(x) { return 1 - Math.pow(1 - x, 3); }

  function runField(canvas, leaving) {
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = canvas.offsetWidth, h = canvas.offsetHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.scale(dpr, dpr);
    var markEl = canvas.parentElement.querySelector('.nx-mark');
    var cx = w / 2, cy = h / 2, inner = 60;
    if (markEl) {   /* centre on the mark itself, so dots and mark share one centre whatever the layout (an svg has no offsetWidth) */
      var cr = canvas.getBoundingClientRect(), mr = markEl.getBoundingClientRect(), k = cr.width / w;
      cx = (mr.left + mr.width / 2 - cr.left) / k; cy = (mr.top + mr.height / 2 - cr.top) / k;
      inner = mr.width / k / 2 + 13;                              // a 13 px clear ring round the mark
    }
    var outer = Math.min(w, h) / 2 - 3;                          // one clean circle, as wide as the screen
    var dots = [];
    for (var n = 1; ; n++) {
      var r = FIELD.spacing * Math.sqrt(n);
      if (r > outer) break;
      if (r < inner) continue;
      var reach = (r - inner) / (outer - inner);                  // 0 at the mark, 1 at the edge
      dots.push({ r: r, a: n * GOLDEN, size: 0.55 + 2.45 * Math.pow(reach, 1.3), alpha: 0.18 + 0.72 * reach });
    }
    if (!FIELD.t0 || !leaving) FIELD.t0 = performance.now();
    var outStart = leaving ? performance.now() : 0;
    var still = calm, raf = 0;

    function frame(now) {
      var t = still ? FIELD.hold + FIELD.bloom + 400 : now - FIELD.t0;
      ctx.clearRect(0, 0, w, h);
      var bloomR = inner + easeOut(Math.min(1, Math.max(0, (t - FIELD.hold) / FIELD.bloom))) * (outer - inner + 40);
      var turn = still ? 0 : (t / 1000) * FIELD.spin;
      var waveT = t - FIELD.hold - FIELD.bloom * 0.6;
      var waveR = (!still && waveT > 0) ? inner + ((waveT % FIELD.wave) / FIELD.wave) * (outer - inner + FIELD.waveWidth * 3) : -999;
      var fade = 1, drift = 0;
      if (outStart) {
        var o = Math.min(1, (now - outStart) / FIELD.out);
        fade = 1 - o * o; drift = easeOut(o) * 13;                // ease away outward as it fades
      }
      ctx.fillStyle = '#0E1A3E';
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        var show = Math.min(1, Math.max(0, (bloomR - d.r) / 34));
        if (!show) continue;
        var dw = (d.r - waveR) / FIELD.waveWidth, pulse = Math.exp(-dw * dw);
        var r = d.r + drift * (d.r / outer), a = d.a + turn;
        ctx.globalAlpha = Math.min(1, d.alpha * show * fade + 0.45 * pulse * show * fade);
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, d.size * (0.4 + 0.6 * show) * (1 + 0.85 * pulse), 0, 6.2832);
        ctx.fill();
      }
      if (outStart && now - outStart >= FIELD.out) { ctx.clearRect(0, 0, w, h); return; }
      if (!still || outStart) raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return function () { cancelAnimationFrame(raf); };
  }
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- small builders ---------- */

  /* The shell clears the toast on every route change, so a toast that follows a move waits for it. */
  function toastAfterMove(text) { setTimeout(function () { Proto.toast(text); }, 160); }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  function icon(name) { return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }
  function page(cls, html) { return '<div class="app-body nx ' + cls + '">' + html + '</div>'; }
  function first(p) { return p.name.split(' ')[0]; }
  function initials(name) { return name.split(' ').map(function (w) { return w[0]; }).join(''); }
  function face(p, cls) {
    return '<span class="avatar ' + (cls || '') + '">' + (p.photo
      ? '<img alt="" src="' + Proto.photo(p.photo) + '" style="object-position:' + p.pos + ';--nx-zoom:' + p.zoom[0] + ';--nx-at:' + p.zoom[1] + '">'
      : initials(p.name)) + '</span>';
  }
  function meFace(cls) { return '<span class="avatar ' + (cls || '') + '">' + me.name[0] + '</span>'; }
  function switchBtn(attr, on, label) {
    return '<button class="nx-switch" type="button" role="switch" aria-checked="' + !!on + '" aria-label="' + label + '" ' + attr + '><i></i></button>';
  }
  function tagList(tags) {
    return tags.length ? '<ul class="nx-tags">' + tags.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' : '';
  }
  function closeBtn(go) {
    return '<button class="bell nx-close" type="button" data-go="' + go + '" aria-label="Close">' + icon('x') + '</button>';
  }
  function row(go, lead, title, meta, attr) {
    return '<button class="rowitem' + (lead ? '' : ' nx-nolead') + '" type="button" data-go="' + go + '" ' + (attr || '') + '>' + lead +
      '<span class="nx-what"><span class="nx-name">' + title + '</span>' + (meta ? '<span class="cap">' + meta + '</span>' : '') + '</span>' +
      icon('chevron') + '</button>';
  }
  function iconBox(name) { return '<span class="nx-ico">' + icon(name) + '</span>'; }

  /* The mark, drawn here so its four cuts can be animated: a disc cut by arcs 8, 5 and 3 of four golden spirals. */
  var ARM = 'M13 0A8 8 0 0 1 21 8A5 5 0 0 1 16 13A3 3 0 0 1 13 10';
  var STAR = 'M16 13A3 3 0 0 1 13 10A3 3 0 0 1 10 13A3 3 0 0 1 13 16A3 3 0 0 1 16 13Z';
  var markCount = 0;
  function mark(cls, box) {
    var id = 'nx-cuts-' + (++markCount);
    var arms = [180, 270, 0, 90].map(function (turn, i) {
      return '<path class="nx-arm" pathLength="1" d="' + ARM + '" transform="rotate(' + turn + ' 13 13)" style="--i:' + i + '"/>';
    }).join('');
    return '<svg class="mark nx-mark ' + (cls || '') + '" viewBox="0 0 26 26" aria-hidden="true" ' + (box || '') + '>' +
      '<mask id="' + id + '" maskUnits="userSpaceOnUse" x="-1" y="-1" width="28" height="28">' +
        '<rect x="-1" y="-1" width="28" height="28" fill="#fff"/>' +
        '<g class="nx-cuts" stroke="#000">' + arms + '</g>' +
        '<path class="nx-star" d="' + STAR + '" fill="#000"/>' +
      '</mask>' +
      '<circle class="nx-disc" cx="13" cy="13" r="12.69" mask="url(#' + id + ')"/></svg>';
  }

  function myShared() {
    var out = [['Name', me.name]];
    FIELDS.forEach(function (f) { out.push([f[1], share[f[0]] ? me[f[0]] : '']); });
    return out;
  }
  function theirShared(p) {
    return [['Name', p.name], ['Role', p.role], ['Company', p.company], ['Email', p.email], ['Phone', p.phone]];
  }
  function valueLines(list) {
    return '<ul class="nx-vals">' + list.filter(function (f) { return f[1]; })
      .map(function (f) { return '<li>' + esc(f[1]) + '</li>'; }).join('') + '</ul>';
  }
  function shareRows() {
    return '<div class="nx-row"><div><p class="label">Name</p><p class="data">' + esc(me.name) + '</p></div><span class="cap">Always shared</span></div>' +
      FIELDS.map(function (f) {
        return '<div class="nx-row" data-on="' + share[f[0]] + '"><div><p class="label">' + f[1] + '</p><p class="data">' + esc(me[f[0]]) + '</p></div>' +
          switchBtn('data-share="' + f[0] + '"', share[f[0]], 'Share ' + f[1].toLowerCase()) + '</div>';
      }).join('');
  }
  /* Every switch flips on tap; ones tied to the share settings also update them. */
  function bindSwitches(root, after) {
    root.addEventListener('click', function (event) {
      var sw = event.target.closest('.nx-switch');
      if (!sw) return;
      var on = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', String(on));
      var key = sw.getAttribute('data-share');
      if (key) {
        share[key] = on;
        var line = sw.closest('.nx-row');
        if (line) line.setAttribute('data-on', String(on));
      }
      if (after) after(sw, on, key);
    });
  }

  /* ---------- nfc: connect home ---------- */

  Proto.screen('nfc', {
    tab: null,
    render: function () {
      via = 'Phone tap';
      current = 'maya';
      return page('nx-home',
        Proto.header({ back: true, title: 'Exchange contacts' }) +
        '<h1 class="disp nx-huge">Tap to<br>connect.</h1>' +
        '<p class="nx-lead">You choose what the other person receives.</p>' +
        '<div class="nx-rows">' + shareRows() + '</div>' +
        '<div class="nx-foot">' +
          '<button class="btn btn-primary" type="button" data-go="nfc-ready">Start' + icon('arrow') + '</button>' +
          '<div class="nx-links">' +
            '<button class="go" type="button" data-go="nfc-qr">' + icon('qr') + 'Show my QR code instead</button>' +
            '<button class="go" type="button" data-go="connections">My connections</button>' +
          '</div>' +
        '</div>'
      );
    },
    mount: function (root) { bindSwitches(root); }
  });

  /* ---------- nfc-ready: hold the phones together ---------- */

  Proto.screen('nfc-ready', {
    tab: null,
    render: function () {
      return page('nx-stage nx-ready',
        '<div class="nx-top"><span class="label">Ready</span>' + closeBtn('nfc') + '</div>' +
        '<button class="nx-target" type="button" data-next aria-label="Continue">' +
          '<canvas class="nx-field" aria-hidden="true"></canvas>' +
          mark('nx-mark-l') +
        '</button>' +
        '<div class="nx-say"><h1 class="nx-title">Hold your phones together</h1>' +
          '<p class="nx-sub">Back to back, near the top edge. It takes about a second.</p></div>' +
        '<div class="nx-stage-foot"><button class="go" type="button" data-go="nfc-qr">' + icon('qr') + 'Use a QR code instead</button></div>'
      );
    },
    mount: function (root) {
      new Image().src = Proto.photo(people.maya.photo);   // ready before the next screen needs it
      function next() { Proto.go('nfc-connecting'); }
      var stop = runField(root.querySelector('.nx-field'), false);
      var timer = setTimeout(next, 4200);   // long enough to see the bloom and two pulses
      root.querySelector('[data-next]').addEventListener('click', next);
      return function () { clearTimeout(timer); stop(); };
    }
  });

  /* ---------- nfc-connecting: the two sides join, the four cuts draw ---------- */

  Proto.screen('nfc-connecting', {
    tab: null,
    render: function () {
      var p = people.maya;
      return page('nx-stage nx-connecting',
        '<div class="nx-top"><span class="label">Connecting</span>' + closeBtn('nfc') + '</div>' +
        '<div class="nx-join">' +
          '<canvas class="nx-field" aria-hidden="true"></canvas>' +   // the search carries on from the same moment, then phases out
          meFace('nx-party nx-party-a') + mark('nx-mark-l nx-draw') + face(p, 'nx-party nx-party-b') +
        '</div>' +
        '<div class="nx-say"><h1 class="nx-title">Connecting you and ' + first(p) + '</h1>' +
          '<p class="nx-sub">Sharing only what you both chose.</p></div>' +
        '<div class="nx-stage-foot"></div>'
      );
    },
    mount: function (root) {
      var stop = runField(root.querySelector('.nx-field'), true);
      var timer = setTimeout(function () { Proto.go('nfc-success'); }, calm ? 1200 : 2100);
      return function () { clearTimeout(timer); stop(); };
    }
  });

  /* ---------- nfc-success ---------- */

  Proto.screen('nfc-success', {
    tab: null,
    render: function () {
      var p = people.maya;
      current = 'maya';
      noteReturn = 'nfc-added';
      p.how = via;
      return page('nx-success',
        '<div class="nx-top nx-in" style="--i:0"><span class="nx-stamp">' + mark('nx-mark-s') + '<span class="label">' + via + ' · Today, 11:42</span></span></div>' +
        '<h1 class="disp nx-huge nx-in" style="--i:1">Connected.</h1>' +
        '<article class="person nx-person nx-in" style="--i:2">' +
          '<img alt="' + p.name + ' on site, in an orange hard hat" src="' + Proto.photo(p.photo) + '">' +
          '<span class="shade"></span>' +
          '<div class="nx-person-text"><h2>' + p.name + '</h2><p>' + p.role + ' · ' + p.company + '</p></div>' +
        '</article>' +
        '<div class="nx-cols nx-in" style="--i:3">' +
          '<div><p class="label">You shared</p>' + valueLines(myShared()) + '</div>' +
          '<div><p class="label">' + first(p) + ' shared</p>' + valueLines(theirShared(p)) + '</div>' +
        '</div>' +
        '<p class="cap nx-where nx-in" style="--i:3">' + icon('pin') + EVENT + '</p>' +
        '<div class="actions nx-in" style="--i:4">' +
          '<button class="btn btn-secondary" type="button" data-go="nfc-note">Add a note</button>' +
          '<button class="btn btn-primary" type="button" data-go="nfc-added">Done' + icon('arrow') + '</button>' +
        '</div>'
      );
    }
  });

  /* ---------- nfc-note ---------- */

  Proto.screen('nfc-note', {
    tab: null,
    render: function () {
      var p = people[current];
      return page('nx-note',
        Proto.header({ back: true, title: 'Add a note' }) +
        '<div class="nx-who">' + face(p) + '<div><p class="nx-name">' + p.name + '</p><p class="cap">' + p.role + ' · ' + p.company + '</p></div></div>' +
        '<div class="field nx-field"><label for="nx-note">Note, only you can see it</label>' +
          '<textarea id="nx-note" rows="4" placeholder="What did you talk about? What should happen next?">' + esc(p.note) + '</textarea></div>' +
        '<p class="nx-field-label" id="nx-tags-label">Tags</p>' +
        '<div class="chips nx-chips" role="group" aria-labelledby="nx-tags-label">' +
          TAGS.map(function (t) {
            return '<button class="chip" type="button" aria-pressed="' + (p.tags.indexOf(t) > -1) + '">' + t + '</button>';
          }).join('') +
        '</div>' +
        '<div class="nx-foot"><button class="btn btn-primary" type="button" data-save>Save' + icon('arrow') + '</button></div>'
      );
    },
    mount: function (root) {
      var p = people[current];
      root.querySelector('.nx-chips').addEventListener('click', function (event) {
        var chip = event.target.closest('.chip');
        if (chip) chip.setAttribute('aria-pressed', String(chip.getAttribute('aria-pressed') !== 'true'));
      });
      root.querySelector('[data-save]').addEventListener('click', function () {
        p.note = root.querySelector('#nx-note').value.trim();
        p.tags = [].map.call(root.querySelectorAll('.chip[aria-pressed="true"]'), function (c) { return c.textContent; });
        if (noteReturn === 'back') Proto.back(); else Proto.go('nfc-added');
        toastAfterMove('Note saved');
      });
    }
  });

  /* ---------- nfc-added ---------- */

  Proto.screen('nfc-added', {
    tab: null,
    render: function () {
      var p = people[current];
      return page('nx-added',
        '<div class="nx-pair">' + meFace('nx-party-a') + mark('nx-mark-pair') + face(p) + '</div>' +
        '<h1 class="nx-title">' + first(p) + ' is in your network</h1>' +
        '<p class="nx-sub">' + p.when + ' · ' + p.where + '</p>' +
        (p.note || p.tags.length ? '<div class="nx-kept">' + (p.note ? '<p>' + esc(p.note) + '</p>' : '') + tagList(p.tags) + '</div>' : '') +
        '<p class="label nx-next">What next</p>' +
        '<div class="card list nx-list">' +
          row('conversation', iconBox('message'), 'Send a message', 'While the conversation is fresh') +
          row('meeting', iconBox('calendar'), 'Schedule a meeting', 'Pick a time that suits you both') +
          row('connection', iconBox('user'), 'See ' + first(p) + '’s profile', 'What was shared, your note and tags') +
        '</div>' +
        '<div class="nx-foot"><button class="btn btn-primary" type="button" data-go="home">Back to home' + icon('arrow') + '</button></div>'
      );
    }
  });

  /* ---------- connection: a person, from the network side ---------- */

  Proto.screen('connection', {
    tab: null,
    render: function () {
      var p = people[current];
      var got = theirShared(p).filter(function (f) { return f[1]; }).map(function (f) { return f[0].toLowerCase(); });
      return page('nx-conn',
        Proto.header({ back: true, title: 'Connection' }) +
        (p.photo
          ? '<div class="hero nx-hero"><img alt="' + p.name + '" src="' + Proto.photo(p.photo) + '" style="object-position:' + p.pos + '"><span class="shade"></span>' +
            '<span class="hero-text"><span class="label">In your network</span><h2>' + p.name + '</h2><p>' + p.role + ' · ' + p.company + '</p></span></div>'
          : '<div class="hero nx-hero nx-hero-plain"><span class="disp nx-hero-letters">' + initials(p.name) + '</span>' +
            '<span class="hero-text"><span class="label">In your network</span><h2>' + p.name + '</h2><p>' + p.role + ' · ' + p.company + '</p></span></div>') +
        '<dl class="nx-facts">' +
          '<div><dt class="label">Met</dt><dd class="data">' + p.when + '</dd></div>' +
          '<div><dt class="label">By</dt><dd class="data">' + p.how + '</dd></div>' +
          '<div class="wide"><dt class="label">Where</dt><dd class="data">' + p.where + '</dd></div>' +
        '</dl>' +
        '<div class="nx-block">' +
          '<div class="nx-block-head"><p class="label">Your note</p><button class="go" type="button" data-go="nfc-note" data-edit-note>' + (p.note || p.tags.length ? 'Edit' : 'Add a note') + '</button></div>' +
          (p.note ? '<p class="nx-notetext">' + esc(p.note) + '</p>' : (p.tags.length ? '' : '<p class="nx-notetext nx-quiet">No note yet.</p>')) +
          tagList(p.tags) +
        '</div>' +
        '<div class="card list nx-list">' +
          row('nfc-shared', iconBox('mutual'), 'What ' + first(p) + ' shared', got.join(', ').replace(/^./, function (c) { return c.toUpperCase(); })) +
          (p.need ? row('matches', '<span class="thumb"><img alt="" src="' + Proto.photo('rail-workers') + '"></span>', 'Matches your need', 'Smarter railway monitoring') : '') +
        '</div>' +
        '<div class="actions nx-dock">' +
          '<button class="btn btn-secondary" type="button" data-go="meeting">Schedule a meeting</button>' +
          '<button class="btn btn-primary" type="button" data-go="conversation">Message' + icon('arrow') + '</button>' +
        '</div>'
      );
    },
    mount: function (root) {
      root.querySelector('[data-edit-note]').addEventListener('click', function () { noteReturn = 'back'; });
    }
  });

  /* ---------- nfc-shared: both sides of the exchange ---------- */

  function sharedGrid(p) {
    var mine = myShared(), theirs = theirShared(p);
    return '<div class="nx-pairs-head"><p class="label">You shared</p><p class="label">' + first(p) + ' shared</p></div>' +
      mine.map(function (f, i) {
        function cell(v) { return '<div><dt class="label">' + f[0] + '</dt><dd class="' + (v ? 'nx-val' : 'nx-val nx-quiet') + '">' + (v ? esc(v) : 'Not shared') + '</dd></div>'; }
        return '<dl class="nx-pairs-row">' + cell(f[1]) + cell(theirs[i][1]) + '</dl>';
      }).join('');
  }
  function phoneControl(p) {
    return share.phone
      ? '<button class="btn btn-secondary" type="button" data-phone>Stop sharing my phone</button>'
      : '<button class="btn btn-primary" type="button" data-phone>Share my phone with ' + first(p) + '</button>';
  }

  Proto.screen('nfc-shared', {
    tab: null,
    render: function () {
      var p = people[current];
      return page('nx-shared',
        Proto.header({ back: true, title: 'Shared information' }) +
        '<div class="nx-who">' + face(p) + '<div><p class="nx-name">' + p.name + '</p><p class="cap">' + p.how + ' · ' + p.when + '</p></div></div>' +
        '<div class="nx-pairs" data-grid>' + sharedGrid(p) + '</div>' +
        '<div class="nx-foot"><div data-control>' + phoneControl(p) + '</div>' +
          '<p class="cap nx-fine">Both sides are recorded each time. You can change what you share whenever you like.</p></div>'
      );
    },
    mount: function (root) {
      var p = people[current];
      root.addEventListener('click', function (event) {
        if (!event.target.closest('[data-phone]')) return;
        share.phone = !share.phone;
        root.querySelector('[data-grid]').innerHTML = sharedGrid(p);
        root.querySelector('[data-control]').innerHTML = phoneControl(p);
        Proto.toast(share.phone ? first(p) + ' can now see your phone number' : first(p) + ' can no longer see your phone number');
      });
    }
  });

  /* ---------- conversation ---------- */

  function bubble(m) {
    return '<li class="nx-msg nx-msg-' + m.from + '"><p>' + esc(m.text) + '</p><span class="cap">' + m.at + '</span></li>';
  }

  Proto.screen('conversation', {
    tab: null,
    render: function () {
      var p = people[current];
      return page('nx-chat',
        Proto.header({ back: true, title: p.name }) +
        '<div class="nx-thread" data-thread>' +
          '<p class="label nx-day">' + (p.thread.length ? 'Today' : 'No messages yet') + '</p>' +
          (p.thread.length ? '' : '<p class="nx-sub nx-empty">Start the conversation with ' + first(p) + '.</p>') +
          '<ul class="nx-msgs" data-msgs>' + p.thread.map(bubble).join('') + '</ul>' +
        '</div>' +
        '<form class="nx-send" data-send>' +
          '<div class="field"><label class="sr" for="nx-msg">Message</label><input id="nx-msg" type="text" autocomplete="off" placeholder="Write a message"></div>' +
          '<button class="btn btn-primary btn-square" type="submit" aria-label="Send">' + icon('arrow') + '</button>' +
        '</form>'
      );
    },
    mount: function (root) {
      var p = people[current];
      var thread = root.querySelector('[data-thread]');
      var input = root.querySelector('#nx-msg');
      thread.scrollTop = thread.scrollHeight;
      root.querySelector('[data-send]').addEventListener('submit', function (event) {
        event.preventDefault();
        var text = input.value.trim();
        if (!text) { input.focus(); return; }
        var message = { from: 'me', at: 'Now', text: text };
        p.thread.push(message);
        var empty = root.querySelector('.nx-empty');
        if (empty) { empty.remove(); root.querySelector('.nx-day').textContent = 'Today'; }
        root.querySelector('[data-msgs]').insertAdjacentHTML('beforeend', bubble(message));
        root.querySelector('[data-msgs]').lastElementChild.classList.add('nx-new');
        input.value = '';
        thread.scrollTop = thread.scrollHeight;
      });
    }
  });

  /* ---------- connections ---------- */

  function personRow(key) {
    var p = people[key];
    return '<button class="rowitem nx-person-row" type="button" data-person="' + key + '" data-find="' + esc((p.name + ' ' + p.role + ' ' + p.company + ' ' + p.where + ' ' + p.tags.join(' ')).toLowerCase()) + '">' +
      face(p) +
      '<span class="nx-what"><span class="nx-name-line"><span class="nx-name">' + p.name + '</span>' + (p.tags[0] ? '<span class="nx-tag">' + p.tags[0] + '</span>' : '') + '</span>' +
      '<span class="cap">' + p.role + ' · ' + p.company + '</span>' +
      '<span class="nx-met">' + icon('pin') + '<span>' + p.where + '</span></span></span>' +
      icon('chevron') + '</button>';
  }

  Proto.screen('connections', {
    tab: 'network',
    render: function () {
      return page('nx-people',
        Proto.header() + '<h1 class="disp nx-huge net-line">Your<br>network.</h1>' +
        '<div class="field nx-search"><label class="sr" for="nx-find">Search your connections</label>' + icon('search') +
          '<input id="nx-find" type="search" autocomplete="off" placeholder="Name, company, event or tag"></div>' +
        ['Today', 'Earlier'].map(function (group) {
          var keys = ORDER.filter(function (k) { return people[k].group === group; });
          return '<section class="nx-group" data-group><div class="sub-head"><h2>' + group + '</h2><span class="cap">' + keys.length + (keys.length === 1 ? ' person' : ' people') + '</span></div>' +
            '<div class="nx-lines">' + keys.map(personRow).join('') + '</div></section>';
        }).join('') +
        '<p class="nx-sub nx-none" data-none hidden>No one matches that. Try a company or an event name.</p>' +
        '<div class="nx-foot"><button class="btn btn-primary" type="button" data-go="nfc">' + icon('qr') + 'Exchange contacts</button></div>'
      );
    },
    mount: function (root) {
      root.addEventListener('click', function (event) {
        var item = event.target.closest('[data-person]');
        if (!item) return;
        current = item.getAttribute('data-person');
        Proto.go('connection');
      });
      root.querySelector('#nx-find').addEventListener('input', function (event) {
        var q = event.target.value.trim().toLowerCase(), shown = 0;
        [].forEach.call(root.querySelectorAll('[data-group]'), function (group) {
          var hits = 0;
          [].forEach.call(group.querySelectorAll('[data-person]'), function (item) {
            var hit = item.getAttribute('data-find').indexOf(q) > -1;
            item.hidden = !hit;
            if (hit) hits++;
          });
          group.hidden = !hits;
          shown += hits;
        });
        root.querySelector('[data-none]').hidden = shown > 0;
      });
    }
  });

  /* ---------- nfc-qr: the guaranteed way ---------- */

  /* A picture of a QR code for the demo: real finder, timing and alignment patterns, filler data.
     It does not decode. The real code carries a signed, short-lived token and no personal data. */
  function qrPicture() {
    var n = 29, cells = [], x, y, seed = 20261202;
    function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
    function finder(cx, cy, px, py) {
      var dx = px - cx, dy = py - cy;
      if (dx < -1 || dx > 7 || dy < -1 || dy > 7) return null;
      if (dx < 0 || dx > 6 || dy < 0 || dy > 6) return false;
      return dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx > 1 && dx < 5 && dy > 1 && dy < 5);
    }
    for (y = 0; y < n; y++) for (x = 0; x < n; x++) {
      var v = finder(0, 0, x, y);
      if (v === null) v = finder(n - 7, 0, x, y);
      if (v === null) v = finder(0, n - 7, x, y);
      if (v === null && x > 19 && x < 25 && y > 19 && y < 25) v = x === 20 || x === 24 || y === 20 || y === 24 || (x === 22 && y === 22);
      if (v === null && (x === 6 || y === 6)) v = (x + y) % 2 === 0;
      if (v === null) v = rnd() < 0.48;
      if (x > 10 && x < 18 && y > 10 && y < 18) v = false;   // room for the mark
      if (v) cells.push('M' + x + ' ' + y + 'h1v1h-1z');
    }
    return '<svg class="nx-qr" viewBox="-2 -2 33 33" role="img" aria-label="Your QR code" shape-rendering="crispEdges">' +
      '<path d="' + cells.join('') + '"/>' +
      mark('', 'x="11.6" y="11.6" width="5.8" height="5.8" shape-rendering="geometricPrecision"') + '</svg>';
  }

  Proto.screen('nfc-qr', {
    tab: null,
    render: function () {
      return page('nx-qrpage',
        Proto.header({ back: true, title: 'My QR code' }) +
        '<div data-view="code">' +
          '<div class="nx-qr-card">' + qrPicture() + '</div>' +
          '<h1 class="nx-title nx-center">' + esc(me.name) + '</h1>' +
          '<p class="nx-sub nx-center">' + esc(me.role) + ' · ' + esc(me.company) + '</p>' +
          '<p class="cap nx-center nx-fine">Let them scan this with the ConTech OS app. The code holds no personal data and renews every minute.</p>' +
        '</div>' +
        '<div data-view="scan" hidden>' +
          '<div class="nx-cam"><i class="nx-corner"></i><i class="nx-corner"></i><i class="nx-corner"></i><i class="nx-corner"></i><i class="nx-beam"></i></div>' +
          '<h1 class="nx-title nx-center">Point at their code</h1>' +
          '<p class="nx-sub nx-center">Hold steady. It reads on its own.</p>' +
        '</div>' +
        '<div class="nx-foot">' +
          '<button class="btn btn-primary" type="button" data-scan>' + icon('nx-scan') + '<span>Scan a code</span></button>' +
        '</div>'
      );
    },
    mount: function (root) {
      var timer = 0, scanning = false;
      var button = root.querySelector('[data-scan]');
      function show(scan) {
        scanning = scan;
        root.querySelector('[data-view="code"]').hidden = scan;
        root.querySelector('[data-view="scan"]').hidden = !scan;
        button.querySelector('span').textContent = scan ? 'Cancel' : 'Scan a code';
        button.querySelector('.icon').style.display = scan ? 'none' : '';
      }
      button.addEventListener('click', function () {
        clearTimeout(timer);
        show(!scanning);
        if (scanning) timer = setTimeout(function () { via = 'QR code'; Proto.go('nfc-success'); }, 2400);
      });
      return function () { clearTimeout(timer); };
    }
  });

  /* ---------- profile: John's own ---------- */

  Proto.screen('profile', {
    tab: null,
    render: function () {
      function quiet(go, name, text) {
        return '<button class="nx-quiet-row" type="button" data-go="' + go + '">' + icon(name) + '<span>' + text + '</span></button>';
      }
      return page('nx-profile',
        Proto.header({ back: true, title: 'Profile' }) +
        '<div class="nx-tile"><span class="nx-tile-letter">' + esc(me.name[0]) + '</span>' + mark('nx-tile-mark') + '</div>' +
        '<h1 class="disp nx-huge">' + esc(me.name) + '</h1>' +
        '<p class="nx-lead">' + esc(me.role) + ' · ' + esc(me.company) + '</p>' +
        '<button class="move-do on nx-edit" type="button" data-go="profile-edit">' + icon('nx-pencil') + 'Edit profile</button>' +
        '<dl class="nx-facts nx-facts-3">' +
          '<div><dt class="label">Place</dt><dd class="nx-val">' + esc(me.place) + '</dd></div>' +
          '<div><dt class="label">Sector</dt><dd class="nx-val">' + esc(me.sector) + '</dd></div>' +
          '<div><dt class="label">Languages</dt><dd class="nx-val">' + esc(me.languages) + '</dd></div>' +
        '</dl>' +
        '<div class="card list nx-list">' +
          row('matches', '', 'My needs', 'Smarter railway monitoring') +
          row('connections', '', 'My connections', ORDER.length + ' people, 2 met today') +
          row('rex', '', 'My field proof', 'What worked on site, with evidence') +
        '</div>' +
        '<div class="nx-quiet-rows">' +
          quiet('settings', 'nx-sliders', 'Settings') +
          quiet('login', 'nx-logout', 'Sign out') +
        '</div>'
      );
    }
  });

  /* ---------- profile-edit ---------- */

  Proto.screen('profile-edit', {
    tab: null,
    render: function () {
      function field(key, label) {
        return '<div class="field"><label for="nx-' + key + '">' + label + '</label><input id="nx-' + key + '" type="text" autocomplete="off" value="' + esc(me[key]) + '"></div>';
      }
      return page('nx-edit',
        Proto.header({ back: true, title: 'Edit profile' }) +
        '<form class="nx-form" data-form>' +
          field('name', 'Full name') + field('role', 'Role') + field('company', 'Company') + field('place', 'Place') +
          '<div class="field nx-field"><label for="nx-looking">What I am looking for</label>' +
            '<textarea id="nx-looking" rows="3">' + esc(me.looking) + '</textarea></div>' +
          '<div class="nx-foot"><button class="btn btn-primary" type="submit">Save' + icon('check') + '</button></div>' +
        '</form>'
      );
    },
    mount: function (root) {
      root.querySelector('[data-form]').addEventListener('submit', function (event) {
        event.preventDefault();
        var name = root.querySelector('#nx-name');
        if (!name.value.trim()) { name.setAttribute('aria-invalid', 'true'); name.focus(); Proto.toast('Enter your name'); return; }
        ['name', 'role', 'company', 'place', 'looking'].forEach(function (key) {
          me[key] = root.querySelector('#nx-' + key).value.trim();
        });
        Proto.back();
        toastAfterMove('Profile saved');
      });
    }
  });

  /* ---------- settings ---------- */

  Proto.screen('settings', {
    tab: null,
    render: function () {
      function group(title, html, hint) {
        return '<section class="nx-set"><h2>' + title + '</h2>' + (hint ? '<p class="cap">' + hint + '</p>' : '') + '<div class="nx-rows">' + html + '</div></section>';
      }
      function toggle(label, value, on) {
        return '<div class="nx-row"><div><p class="label">' + label + '</p><p class="data">' + value + '</p></div>' + switchBtn('', on, label) + '</div>';
      }
      function plain(label, value, note) {
        return '<div class="nx-row"><div><p class="label">' + label + '</p><p class="data">' + value + '</p></div>' + (note ? '<span class="cap">' + note + '</span>' : '') + '</div>';
      }
      return page('nx-settings',
        Proto.header({ back: true, title: 'Settings' }) +
        group('Security', toggle('Two-step sign-in', 'Authenticator app', true) + plain('Signed in as', esc(me.email))) +
        group('Language',
          '<div class="nx-row"><div><p class="label">App language</p><p class="data" data-lang-name>English</p></div>' +
          '<div class="chips" role="group" aria-label="App language" data-lang>' +
            '<button class="chip" type="button" aria-pressed="true" data-name="English">EN</button>' +
            '<button class="chip" type="button" aria-pressed="false" data-name="Français">FR</button></div></div>') +
        group('Notifications', toggle('Matches', 'New matches for my needs', true) + toggle('Meetings', 'Reminders and changes', true) + toggle('Events', 'Agenda updates', false)) +
        group('Privacy', shareRows(), 'What a tap or a scan shares by default') +
        group('Workspace', plain('Company', esc(me.company), 'Administrator') + plain('Team', '4 members'))
      );
    },
    mount: function (root) {
      bindSwitches(root, function (sw, on) {
        Proto.toast(sw.getAttribute('aria-label') + (on ? ': on' : ': off'));
      });
      root.querySelector('[data-lang]').addEventListener('click', function (event) {
        var chip = event.target.closest('.chip');
        if (!chip) return;
        [].forEach.call(chip.parentNode.children, function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        root.querySelector('[data-lang-name]').textContent = chip.getAttribute('data-name');
        Proto.toast(chip.getAttribute('data-name') === 'English' ? 'Language: English' : 'The French version comes with the product');
      });
    }
  });
})();
