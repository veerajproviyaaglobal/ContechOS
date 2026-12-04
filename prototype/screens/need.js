/* ConTech OS prototype 2: the need hub and the match detail (4 Dec 2026).
   need: one screen for one need — its status, matches, intros and meetings.
   fit:  one match — why it fits, the proof, who to talk to, one action: ask for an introduction.
   Demo data only. Proto.state.fit holds the match being looked at; request-intro and intro-sent read it. */
(function () {
  'use strict';

  function icon(name) { return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }
  function img(name, alt, pos) {
    return '<img alt="' + (alt || '') + '" src="' + Proto.photo(name) + '"' + (pos ? ' style="object-position:' + pos + '"' : '') + '>';
  }

  /* label: strong | good | exploratory | mutual. Never a percentage (product rule). */
  var LABELS = {
    strong: { text: 'Strong fit', glyph: 'check' },
    mutual: { text: 'Mutual opportunity', glyph: 'mutual' },
    good: { text: 'Good fit', glyph: 'check' },
    exploratory: { text: 'Exploratory', glyph: 'compass' }
  };

  var FITS = Proto.FITS = {
    geotrack: {
      name: 'GeoTrack Systems', kind: 'Company', line: 'Field monitoring for rail and earthworks · Mexico City',
      label: 'strong', photo: 'surveyor', alt: 'A surveyor at a total station on a green embankment',
      why: 'Rail experience and a local team in Mexico',
      reasons: ['Monitored railway earthworks on the Querétaro corridor', 'Field team already based in Mexico', 'A client confirmed the results on site'],
      open: 'Still to confirm: offline sync on remote sections',
      proof: { level: 'Silver · Client-confirmed', title: 'Querétaro rail corridor', data: [['Survey time per km', '42% less'], ['Pilot', '6 weeks']], rex: '089' },
      contact: { key: 'diego', name: 'Diego Ramos', role: 'Deployment lead', photo: 'surveyor', pos: 'center 30%', first: 'Diego' },
      go: 'company'
    },
    infravision: {
      name: 'InfraVision AI', kind: 'Company', line: 'Specialist analytics for earthworks · Monterrey',
      label: 'mutual', photo: 'earth-golden', alt: 'An excavator on an earthworks site at golden hour',
      why: 'You need analytics. They need a local partner.',
      reasons: ['Ground-movement analytics from drone and sensor data', 'Looking for a contractor partner in Mexico', 'Already talking to you: Maya said yes'],
      open: 'Still to confirm: who runs the sensors on site',
      proof: { level: 'Self-declared · not confirmed yet', title: 'Bajío embankment trial', data: [['Alerts', '3 days earlier'], ['Sections', '12 km']], rex: '076' },
      contact: { key: 'maya', name: 'Maya Laurent', role: 'Solutions director', photo: 'maya', pos: 'center 18%', first: 'Maya' },
      go: 'company'
    },
    sofia: {
      name: 'Sofia Marin', kind: 'Expert', line: 'Geotechnical engineer · Andes Geotecnia',
      label: 'good', photo: 'woman-plan', alt: 'Sofia Marin reading a site plan', pos: 'center 28%',
      why: 'Designs settlement monitoring for rail cuttings',
      reasons: ['Ten years on rail cuttings and embankments', 'Can set the alert thresholds for your sensors', 'Met you at the Rail Infrastructure Forum'],
      open: 'Still to confirm: availability before February',
      proof: { level: 'Silver · Client-confirmed', title: 'Monterrey cutting stabilisation', data: [['Settlement caught', '18 mm'], ['Closures', 'None']] },
      contact: { key: 'sofia', name: 'Sofia Marin', role: 'Geotechnical engineer', photo: 'woman-plan', pos: 'center 28%', first: 'Sofia' },
      go: 'person'
    },
    lab: {
      name: 'Querétaro Rail Lab', kind: 'University', line: 'Low-cost ground sensors · research group',
      label: 'exploratory', photo: 'rail-site', alt: 'Rail tracks and ballast on a construction site',
      why: 'Testing low-cost ground sensors, wants a pilot site',
      reasons: ['Research on cheap tilt and moisture sensors', 'Needs a live site for a pilot', 'Could lower your cost per kilometre'],
      open: 'Still to confirm: sensors are not yet field-proven',
      proof: null,
      contact: { key: 'lab', name: 'Dr. Ana Ruiz', role: 'Lab lead', photo: '', first: 'Ana' },
      go: 'discover-search'
    },
    terra: {
      name: 'Orbita Drones', kind: 'Company', line: 'Drone surveys for linear works · Guadalajara',
      label: 'good', photo: 'earth-sunset', alt: 'An earthworks site at sunset, seen from above',
      why: 'Weekly drone scans of every kilometre of track',
      reasons: ['Flies rail and road corridors across western Mexico', 'Turns scans into a settlement map in 24 hours', 'Prices per kilometre, no hardware to buy'],
      open: 'Still to confirm: flight permits near live track',
      proof: { level: 'Self-declared · not confirmed yet', title: 'Jalisco highway corridor', data: [['Scan cycle', 'Weekly'], ['Length', '80 km']] },
      contact: { key: 'luis', name: 'Luis Herrera', role: 'Founder', photo: '', first: 'Luis' },
      go: 'company'
    },
    carla: {
      name: 'Carla Núñez', kind: 'Expert', line: 'Rail safety inspector · independent',
      label: 'strong', photo: 'woman-red', alt: 'Carla Núñez on site in an orange hard hat', pos: '62% center',
      why: 'Signs off monitoring plans for Mexico’s rail regulator',
      reasons: ['Twelve years inspecting rail earthworks', 'Knows what the regulator asks of a monitoring plan', 'Worked with GeoTrack on the Querétaro corridor'],
      open: 'Still to confirm: day rate for a pilot',
      proof: { level: 'Silver · Client-confirmed', title: 'Querétaro corridor sign-off', data: [['Plans approved', '14'], ['Rejections', 'None']] },
      contact: { key: 'carla', name: 'Carla Núñez', role: 'Rail safety inspector', photo: 'woman-red', pos: '62% 40%', first: 'Carla' },
      go: 'person'
    },
    rosa: {
      name: 'Rosa Delgado', kind: 'Expert', line: 'Asset manager · Rieles del Pacífico',
      label: 'mutual', photo: 'woman-paper', alt: 'Rosa Delgado reading project papers on site', pos: 'center 30%',
      why: 'Runs 400 km of track and wants a monitoring partner',
      reasons: ['Owns the maintenance budget for northern lines', 'Looking for contractors who can monitor earthworks', 'At ConTech Connect today, session 3'],
      open: 'Still to confirm: tender timing for 2027',
      proof: null,
      contact: { key: 'rosa', name: 'Rosa Delgado', role: 'Asset manager', photo: 'woman-paper', pos: 'center 30%', first: 'Rosa' },
      go: 'person'
    },
    norte: {
      name: 'Corredor Norte Obras', kind: 'Company', line: 'Earthworks contractor · Monterrey',
      label: 'mutual', photo: 'earth-excavator', alt: 'An excavator working an embankment',
      why: 'Builds the embankments you need monitored, and wants sensors on them',
      reasons: ['Building 60 km of rail embankment in Nuevo León', 'Asked for a monitoring partner in their tender', 'At ConTech Connect today, stand 14'],
      open: 'Still to confirm: who pays for the sensors',
      proof: { level: 'Self-declared · not confirmed yet', title: 'Nuevo León embankments', data: [['Embankment', '60 km'], ['Start', 'Mar 2027']] },
      contact: { key: 'ines', name: 'Inés Garza', role: 'Project manager', photo: '', first: 'Inés' },
      go: 'company'
    },
    sondeos: {
      name: 'Sondeos Bajío', kind: 'Company', line: 'Ground investigation and drilling · Querétaro',
      label: 'good', photo: 'earth-silhouette', alt: 'An excavator arm against the evening sky',
      why: 'Drills the boreholes your sensors would sit in',
      reasons: ['Ground investigation for three rail lines', 'Installs inclinometers and piezometers', 'Was at the Rail Infrastructure Forum; you did not meet'],
      open: 'Still to confirm: crews free in the first quarter',
      proof: { level: 'Silver · Client-confirmed', title: 'Celaya bypass investigation', data: [['Boreholes', '86'], ['Delay', 'None']] },
      contact: { key: 'raul', name: 'Raúl Medina', role: 'Operations director', photo: '', first: 'Raúl' },
      go: 'company'
    }
  };
  /* companies and people found through Discover and REX, not in the match decks */
  FITS.terrasense = { name: 'Terrasense', kind: 'Company', line: 'Geotechnical instruments · Monterrey', place: 'Monterrey, Mexico',
    label: 'exploratory', photo: 'woman-yellow', alt: 'A Terrasense engineer on site',
    why: 'Embankment sensors made in Mexico, no rail project yet',
    reasons: ['Builds tilt and settlement sensors in Monterrey', 'Has installed them on highway embankments', 'Wants a first rail project'],
    open: 'Still to confirm: no rail project yet',
    proof: null,
    contact: { key: 'lucia', name: 'Lucía Herrera', role: 'Geotechnical engineer', photo: 'woman-plan', pos: 'center 28%', first: 'Lucía' }, go: 'company' };
  FITS.railsight = { name: 'RailSight Surveys', kind: 'Company', line: 'Corridor surveys · Guadalajara', place: 'Guadalajara, Mexico',
    label: 'good', photo: 'rail-telehandler', alt: 'A telehandler beside stacked sleepers',
    why: 'Surveys live rail corridors in the night possessions',
    reasons: ['Twelve rail corridors surveyed in Mexico', 'Gives the baseline your monitoring needs', 'Crews based in Guadalajara and Querétaro'],
    open: 'Still to confirm: crews free before March',
    proof: { level: 'Self-declared · not confirmed yet', title: 'Guadalajara light rail baseline', data: [['Track surveyed', '24 km'], ['Possessions', 'Nights only']] },
    contact: { key: 'navarro', name: 'Sofía Navarro', role: 'Survey manager', photo: 'woman-white', pos: 'center 25%', first: 'Sofía' }, go: 'company' };
  FITS.andes = { name: 'Andes Geotecnia', kind: 'Company', line: 'Geotechnics and site safety · Lima', place: 'Lima, Peru',
    label: 'good', photo: 'rail-workers', alt: 'Rail workers on a track',
    why: 'Geotechnics and safety training for rail crews',
    reasons: ['Settlement monitoring on rail cuttings', 'Trains rail crews in Spanish on site', 'Sofia Marin leads their field work'],
    open: 'Still to confirm: a team in Mexico',
    proof: { level: 'Silver · Client-confirmed', title: 'Safety training for a rail crew', data: [['Lost-time incidents', '0'], ['Workers', '46']] },
    contact: { key: 'sofia', name: 'Sofia Marin', role: 'Field lead', photo: 'woman-plan', pos: 'center 28%', first: 'Sofia' }, go: 'company' };
  var ORDER = ['geotrack', 'infravision', 'sofia', 'lab'];
  Proto.state.fit = Proto.state.fit || 'infravision';

  function tag(key) {
    var l = LABELS[key];
    return '<span class="fit-label fit-' + key + '">' + icon(l.glyph) + l.text + '</span>';
  }
  function face(c, cls) {
    return '<span class="avatar ' + (cls || '') + '">' + (c.photo ? img(c.photo, c.name, c.pos) : c.name.split(' ').slice(-2).map(function (w) { return w[0]; }).join('')) + '</span>';
  }

  /* ---------- need: the hub ---------- */
  var STEPS = ['Confirmed', 'Matching', 'In progress', 'Resolved'];

  Proto.screen('need', {
    tab: null,
    render: function () {
      var view = Proto.state.needView || 'matches';
      function seg(id, label, n) {
        return '<button class="chip" type="button" role="tab" data-view="' + id + '" aria-pressed="' + (view === id) + '">' + label + ' <span class="seg-n">' + n + '</span></button>';
      }
      var cards = ORDER.map(function (k, i) {
        var f = FITS[k];
        return '<button class="match-card rise" style="--d:' + (i + 1) + '" type="button" data-fit="' + k + '">' +
          '<span class="match-photo">' + img(f.photo, f.alt, f.pos) + '</span>' +
          '<span class="match-body">' + tag(f.label) +
            '<span class="match-name">' + f.name + '</span>' +
            '<span class="match-kind">' + f.kind + ' · ' + f.line.split(' · ').pop() + '</span>' +
            '<span class="match-why">' + f.why + '</span>' +
            (f.proof ? '<span class="proof">' + icon('proof') + f.proof.level + '</span>' : '<span class="proof proof-none">' + icon('alert') + 'No field proof yet</span>') +
          '</span>' + icon('chevron') + '</button>';
      }).join('');
      var intros = '<div class="hub-list">' +
        '<button class="hub-row" type="button" data-fit="infravision">' + face(FITS.infravision.contact) +
          '<span><span class="label hub-ok">Accepted · yesterday</span><span class="match-name">Maya Laurent</span><span class="match-kind">InfraVision AI</span></span>' + icon('chevron') + '</button>' +
        '</div>' +
        '<div class="hub-cta"><button class="btn btn-primary" type="button" data-go="meeting" data-pick>Pick a time with Maya' + icon('arrow') + '</button></div>';
      var meetings = '<div class="hub-list">' +
        '<a class="hub-row" href="#/meeting" data-go="meeting" data-meet="geotrack"><span class="hub-time"><span class="disp">14:30</span><span class="label">Today</span></span>' +
          '<span><span class="label">In person · 30 min</span><span class="match-name">Meet GeoTrack Systems</span><span class="match-kind">Diego Ramos · Innovation Hall, room B</span></span>' + icon('chevron') + '</a>' +
          (Proto.outcome.done('log')
            ? (Proto.outcome.opp() ? '<a class="hub-row" href="#/opportunity" data-go="opportunity"><span class="hub-time"><span class="disp">' + icon('proof') + '</span><span class="label">Pilot</span></span>' +
                '<span><span class="label">Opportunity · ' + (Proto.outcome.opp().sent ? 'charter sent' : 'charter draft') + '</span><span class="match-name">Pilot with ' + Proto.outcome.opp().company + '</span><span class="match-kind">From your site walk with ' + Proto.outcome.opp().first + '</span></span>' + icon('chevron') + '</a>' : '')
            : '<a class="hub-row" href="#/meeting-log" data-go="meeting-log"><span class="hub-time"><span class="disp">16:00</span><span class="label">Yesterday</span></span>' +
              '<span><span class="label hub-ok">Done · how did it go?</span><span class="match-name">Site walk with GeoTrack</span><span class="match-kind">Carlos Mendez · Northern corridor</span></span>' + icon('chevron') + '</a>') +
        '</div>';
      return '<div class="app-body hub-body">' +
        Proto.header({ back: true, title: 'Your need' }) +
        '<h1 class="hub-title">Smarter railway monitoring</h1>' +
        '<p class="hub-said">“' + Proto.state.need + '”</p>' +
        '<ol class="steps" aria-label="Status: matching">' + STEPS.map(function (s, i) {
          return '<li class="' + (i < 1 ? 'done' : i === 1 ? 'now' : '') + '"' + (i === 1 ? ' aria-current="step"' : '') + '><span class="label">' + s + '</span></li>';
        }).join('') + '</ol>' +
        '<div class="chips hub-tabs" role="tablist" aria-label="Show">' + seg('matches', 'Matches', 4) + seg('intros', 'Intros', 1) + seg('meetings', 'Meetings', 2) + '</div>' +
        '<div class="hub-panel" data-panel="matches"' + (view === 'matches' ? '' : ' hidden') + '>' +
          (reviewLeft() ? '<button class="hub-new" type="button" data-go="review"><span class="live-dot" aria-hidden="true"></span>' + reviewLeft() + ' new ' + (reviewLeft() > 1 ? 'fits' : 'fit') + ' to review' + icon('arrow') + '</button>' : '') +
          '<p class="hub-note">Ranked by fit, then by proof. Tap one to see why.</p>' + cards + '</div>' +
        '<div class="hub-panel" data-panel="intros"' + (view === 'intros' ? '' : ' hidden') + '>' + intros + '</div>' +
        '<div class="hub-panel" data-panel="meetings"' + (view === 'meetings' ? '' : ' hidden') + '>' + meetings + '</div>' +
        '</div>';
    },
    mount: function (root) {
      root.addEventListener('click', function (event) {
        var tab = event.target.closest('[data-view]');
        if (tab) {
          Proto.state.needView = tab.getAttribute('data-view');
          Array.prototype.forEach.call(root.querySelectorAll('[data-view]'), function (t) { t.setAttribute('aria-pressed', String(t === tab)); });
          Array.prototype.forEach.call(root.querySelectorAll('[data-panel]'), function (p) {
            p.hidden = p.getAttribute('data-panel') !== Proto.state.needView;
          });
          return;
        }
        var card = event.target.closest('[data-fit]');
        if (card) { Proto.state.fit = card.getAttribute('data-fit'); Proto.go('fit'); }
      });
    }
  });

  /* ---------- fit: one match ---------- */
  Proto.screen('fit', {
    tab: null,
    render: function () {
      var f = FITS[Proto.state.fit] || FITS.geotrack;
      var talked = Proto.state.fit === 'infravision';
      return '<div class="app-body fit-body">' +
        Proto.header({ back: true, title: f.kind }) +
        '<figure class="fit-hero">' + img(f.photo, f.alt, f.pos) + '<span class="shade"></span>' +
          '<figcaption class="hero-text">' + tag(f.label) + '<h2>' + f.name + '</h2><p>' + f.line + '</p></figcaption></figure>' +
        '<p class="fit-why">' + f.why + '</p>' +
        '<div class="sub-head"><h2>Why this fits your need</h2></div>' +
        '<ul class="fit-reasons">' + f.reasons.map(function (r) { return '<li>' + icon('check') + r + '</li>'; }).join('') +
          '<li class="fit-open">' + icon('alert') + f.open + '</li></ul>' +
        '<div class="sub-head"><h2>Field proof</h2>' + (f.proof && f.proof.rex ? '<a href="#/rex-detail" data-go="rex-detail" data-rex="' + f.proof.rex + '">Open</a>' : '') + '</div>' +
        (f.proof
          ? '<' + (f.proof.rex ? 'a' : 'div') + ' class="fit-proof"' + (f.proof.rex ? ' href="#/rex-detail" data-go="rex-detail" data-rex="' + f.proof.rex + '"' : '') + '>' + Proto.rex.seal(/^Silver/.test(f.proof.level) ? 'silver' : 'self') +
            '<span class="match-name">' + f.proof.title + '</span><dl class="fit-data">' + f.proof.data.map(function (d) {
              return '<div><dt class="label">' + d[0] + '</dt><dd>' + d[1] + '</dd></div>';
            }).join('') + '</dl></' + (f.proof.rex ? 'a' : 'div') + '>'
          : '<p class="fit-none">No field proof yet. A pilot with you would be their first.</p>') +
        '<div class="sub-head"><h2>Who to talk to</h2></div>' +
        '<a class="hub-row fit-contact" href="#/person" data-go="person" data-person="' + f.contact.key + '">' + face(f.contact) +
          '<span><span class="match-name">' + f.contact.name + '</span><span class="match-kind">' + f.contact.role + '</span></span>' + icon('chevron') + '</a>' +
        '<div class="fit-cta">' + (talked
          ? '<button class="btn btn-primary" type="button" data-go="meeting" data-pick>Pick a time with Maya' + icon('arrow') + '</button><p class="cap fit-cap">Maya accepted your introduction yesterday.</p>'
          : '<button class="btn btn-primary" type="button" data-go="request-intro">Ask for an introduction' + icon('arrow') + '</button><p class="cap fit-cap">' + f.contact.first + ' sees your name, your company and this need.</p>') +
        '</div></div>';
    }
  });
  /* ---------- the swipe stack (N3, 4 Dec 2026) ----------
     One engine, two places: Discover's "For you" (its home: the MATCH step of the loop) and a need's "new fits" (reached from the hub).
     Right asks for an introduction, left passes, a tap opens the full match. Slide and fade, no tilt.
     A decision is shared: a fit decided in one place leaves every deck. Proto.state.swiped keeps them in order, for Undo. */
  var DECKS = {
    need: ['carla', 'terra'],                       /* new fits for Smarter railway monitoring */
    foryou: ['carla', 'terra', 'lab', 'rosa'],      /* your needs first, then what you offer, then the event door */
    companies: ['terra'], experts: ['carla', 'rosa'], industry: ['norte', 'sondeos'], research: ['lab'],
    event: ['rosa', 'norte'],                       /* at the live event, not met yet: ask to meet in the hall */
    bajio: ['terra', 'lab'],                        /* registered for Infra Week Bajío: who to meet there */
    forum: ['sondeos']                              /* after the Rail Infrastructure Forum: the fit you did not meet */
  };
  /* what a right swipe does: an introduction, or, at an event, a meeting in the same hall */
  var MEET_HERE = { ask: 'Ask to meet here', flag: 'Meet here', sent: ' sees you are at ConTech Connect and can pick a time today.' };
  var MEET_THERE = { ask: 'Ask to meet there', flag: 'Meet there', sent: ' sees you are both going to Infra Week Bajío.' };
  var INTRO = { ask: 'Ask for an introduction', flag: 'Ask for intro', sent: ' sees your name, your company and this need.' };
  var DECK_VERB = { event: MEET_HERE, bajio: MEET_THERE };
  var DISCOVER_DECKS = ['foryou', 'companies', 'experts', 'industry', 'research'];
  var DECK_WHY = {
    event: { rosa: 'Here today · session 3', norte: 'Here today · stand 14' },
    bajio: { terra: 'Going to Infra Week Bajío', lab: 'Going to Infra Week Bajío' }
  };
  var WHY_SHOWN = {
    carla: 'New · railway monitoring', terra: 'New · railway monitoring',
    lab: 'For railway monitoring', rosa: 'At ConTech Connect', norte: 'At ConTech Connect', sondeos: 'Not met at the Forum'
  };
  function swiped() { return Proto.state.swiped || (Proto.state.swiped = []); }
  function isDone(k) { return swiped().some(function (d) { return d.key === k; }); }
  function deckLeft(deck) { return DECKS[deck].filter(function (k) { return !isDone(k); }); }
  function reviewLeft() { return deckLeft('need').length; }

  function swCard(k, cls, deck) {
    var f = FITS[k], verb = DECK_VERB[deck] || INTRO, why = (DECK_WHY[deck] && DECK_WHY[deck][k]) || WHY_SHOWN[k];
    return '<article class="sw-card ' + cls + '" data-key="' + k + '" aria-label="' + f.name + '">' +
      '<span class="sw-photo">' + img(f.photo, f.alt, f.pos) +
        '<span class="sw-flag sw-flag-ask" aria-hidden="true">' + icon('check') + verb.flag + '</span>' +
        '<span class="sw-flag sw-flag-pass" aria-hidden="true">' + icon('x') + 'Pass</span></span>' +
      '<span class="sw-body">' +
        '<span class="sw-head"><span class="sw-tags">' + tag(f.label) + '<span class="sw-src">' + why + '</span></span><span class="sw-name">' + f.name + '</span>' +
          '<span class="match-kind">' + f.kind + ' · ' + f.line + '</span></span>' +
        '<span class="sw-why">' + f.why + '</span>' +
        '<span class="sw-reasons">' + f.reasons.map(function (r) { return '<span>' + icon('check') + r + '</span>'; }).join('') +
          '<span class="sw-open">' + icon('alert') + f.open.replace('Still to confirm: ', 'To confirm: ') + '</span></span>' +
        (f.proof
          ? '<span class="sw-proof"><span class="proof">' + icon('proof') + f.proof.level + '</span><span class="sw-data">' + f.proof.data.map(function (d) {
              return '<span><span class="label">' + d[0] + '</span><b>' + d[1] + '</b></span>';
            }).join('') + '</span></span>'
          : '<span class="sw-proof"><span class="proof proof-none">' + icon('alert') + 'No field proof yet</span></span>') +
        '<span class="sw-who">' + face(f.contact) + '<span><span class="label">' + (f.contact.name === f.name ? 'Direct contact' : 'You talk to') + '</span><span class="match-name">' + (f.contact.name === f.name ? f.contact.first + ', in person' : f.contact.name + ' · ' + f.contact.role) + '</span></span>' +
          '<span class="sw-more">Full profile' + icon('chevron') + '</span></span>' +
      '</span></article>';
  }

  function deckInner(deck, doneCta) {
    var left = deckLeft(deck);
    if (!left.length) {
      var mine = swiped().filter(function (d) { return DECKS[deck].indexOf(d.key) > -1; });
      var asked = mine.filter(function (d) { return d.ask; }).length;
      return '<div class="sw-done">' +
        '<h1 class="disp loud sw-done-h">All reviewed.</h1>' +
        '<p class="sw-done-p">' + asked + (DECK_VERB[deck] ? ' meeting' : ' introduction') + (asked === 1 ? '' : 's') + ' asked, ' + (mine.length - asked) + ' passed. New fits land here as they come in.</p>' +
        '<div class="hub-list sw-done-list">' + mine.map(function (d) {
          var f = FITS[d.key];
          return '<button class="hub-row" type="button" data-fit="' + d.key + '">' + face({ photo: f.photo, name: f.name, pos: f.pos }) +
            '<span><span class="label ' + (d.ask ? 'hub-ok' : '') + '">' + (d.ask ? (DECK_VERB[deck] ? 'Meeting asked' : 'Introduction asked') : 'Passed') + '</span><span class="match-name">' + f.name + '</span><span class="match-kind">' + f.kind + ' · ' + f.line.split(' · ').pop() + '</span></span>' + icon('chevron') + '</button>';
        }).join('') + '</div>' +
        '<div class="sw-done-cta">' + (doneCta || '') + '<button class="go" type="button" data-sw-reset>Review again</button></div></div>';
    }
    var last = swiped()[swiped().length - 1];
    var cards = left.map(function (k, n) { return swCard(k, n === 0 ? 'top' : n === 1 ? 'next' : 'later', deck); }).reverse().join('');
    var undo = last && DECKS[deck].indexOf(last.key) > -1;
    /* Discover's decks: Pass · Schedule a meeting · Connect, labelled, as in Veeraj's reference (4 Dec 2026).
       Schedule is the screen's one orange action; Connect stays white. The other decks keep the two-button row. */
    if (DISCOVER_DECKS.indexOf(deck) > -1) {
      return '' +
        '<div class="sw-stack">' + cards + '</div>' +
        '<div class="sw-actions sw-actions-3">' +
          '<span class="sw-act"><button class="sw-btn sw-pass" type="button" data-sw="pass" aria-label="Pass">' + icon('x') + '</button><span class="sw-act-l" aria-hidden="true">Pass</span></span>' +
          '<span class="sw-act"><button class="sw-btn sw-meet" type="button" data-sw="meet" aria-label="Schedule a meeting">' + icon('bookmark') + '</button><span class="sw-act-l" aria-hidden="true">Schedule a meeting</span></span>' +
          '<span class="sw-act"><button class="sw-btn sw-ask sw-connect" type="button" data-sw="ask" aria-label="Connect">' + icon('check') + '</button><span class="sw-act-l" aria-hidden="true">Connect</span></span>' +
        '</div>' +
        (undo ? '<button class="sw-undo sw-undo-3" type="button" data-sw-undo>' + icon('back') + 'Undo</button>' : '');
    }
    return '' +
      '<div class="sw-stack">' + cards + '</div>' +
      '<div class="sw-actions">' +
        '<button class="sw-btn sw-pass" type="button" data-sw="pass" aria-label="Pass">' + icon('x') + '</button>' +
        '<span class="sw-hint"><span aria-hidden="true">' + icon('chevron-left') + 'Pass</span>' +
          (undo ? '<button class="sw-undo" type="button" data-sw-undo>' + icon('back') + 'Undo</button>' : '<span class="sw-hint-mid" aria-hidden="true">Swipe</span>') +
          '<span aria-hidden="true">Ask' + icon('chevron') + '</span></span>' +
        '<button class="sw-btn sw-ask" type="button" data-sw="ask" aria-label="' + (DECK_VERB[deck] || INTRO).ask + '">' + icon('check') + '</button>' +
      '</div>';
  }

  /* mounts a stack into `live`; deck() says which deck to show now (Discover's chips can change it) */
  function deckMount(root, live, deck, doneCta) {
    var card, pass, ask, W, x0, y0, dx, dragging, moved, busy;
    function paint(settled) {
      live.innerHTML = deckInner(deck(), doneCta);
      live.classList.toggle('settled', !!settled);   /* after a swipe the next card has already risen: no second entrance */
      card = live.querySelector('.sw-card.top'); pass = live.querySelector('.sw-pass'); ask = live.querySelector('.sw-ask');
      busy = false; dragging = false;
      if (!card) return;
      W = card.offsetWidth;
      card.addEventListener('pointerdown', down);
      card.addEventListener('pointermove', move);
      card.addEventListener('pointerup', end);
      card.addEventListener('pointercancel', end);
    }
    function lean(v) {   /* while dragging, the card and the button it will press both show it */
      pass.classList.toggle('lit', v < -24); ask.classList.toggle('lit', v > 24);
      card.classList.toggle('lean-ask', v > 24); card.classList.toggle('lean-pass', v < -24);
    }
    function decide(isAsk, meet) {
      if (busy || !card) return; busy = true;
      var k = card.getAttribute('data-key'), f = FITS[k], verb = DECK_VERB[deck()] || INTRO;
      lean(isAsk ? 99 : -99);
      card.classList.add('fly');
      card.style.transform = 'translateX(' + (isAsk ? 1 : -1) * (W + 60) + 'px)';
      card.style.opacity = '0';
      var next = live.querySelector('.sw-card.next');
      if (next) next.classList.add('rise-up');
      swiped().push({ key: k, ask: isAsk });
      Proto.toast(meet ? 'Meeting requested. ' + f.contact.first + ' gets your times and picks one.'
        : isAsk ? (verb === INTRO ? 'Introduction asked. ' : 'Request sent. ') + f.contact.first + verb.sent : 'Passed. You will see fewer fits like ' + f.name + '.');
      setTimeout(function () { paint(true); }, 330);
    }
    function down(e) {
      if (busy) return; dragging = true; moved = false; x0 = e.clientX; y0 = e.clientY; dx = 0;
      card.classList.remove('fly');
      if (card.setPointerCapture) { try { card.setPointerCapture(e.pointerId); } catch (err) { /* synthetic pointer */ } }
    }
    function move(e) {
      if (!dragging) return;
      dx = e.clientX - x0;
      if (!moved && Math.abs(dx) < 6) return;
      if (!moved && Math.abs(e.clientY - y0) > Math.abs(dx)) { dragging = false; return; }   /* a vertical move scrolls the page */
      moved = true;
      card.style.transform = 'translateX(' + dx + 'px)';
      lean(dx);
    }
    function end() {
      if (!dragging) return; dragging = false;
      if (!moved) { Proto.state.fit = card.getAttribute('data-key'); Proto.go('fit'); return; }
      if (Math.abs(dx) > W * 0.28) { decide(dx > 0); return; }
      card.classList.add('fly'); card.style.transform = ''; lean(0);   /* not far enough: ease back */
    }
    root.addEventListener('click', function (e) {
      if (e.target.closest('[data-sw-reset]')) {
        Proto.state.swiped = swiped().filter(function (d) { return DECKS[deck()].indexOf(d.key) < 0; }); paint(); return;
      }
      if (e.target.closest('[data-sw-undo]')) { swiped().pop(); paint(); return; }
      var b = e.target.closest('[data-sw]');
      if (b && b.classList.contains('sw-connect') && card && Proto.connectSheet) {
        var fk = card.getAttribute('data-key'), fc = FITS[fk], c = fc.contact;
        Proto.connectSheet({ key: c.key || fk, name: c.name, role: c.role, company: fc.name === c.name ? '' : fc.name, photo: c.photo || fc.photo,
          connectLabel: 'Ask for an introduction', connectNote: c.first + ' sees your name, your company and your need',
          connect: function () { decide(true, false); } });
        return;
      }
      if (b) { var what = b.getAttribute('data-sw'); decide(what !== 'pass', what === 'meet'); return; }
      var row = e.target.closest('.sw-done [data-fit]');
      if (row) { Proto.state.fit = row.getAttribute('data-fit'); Proto.go('fit'); }
    });
    paint();
    return paint;
  }
  Proto.deck = { mount: deckMount, left: deckLeft };

  /* a need's new fits: the same stack, opened from the need hub */
  Proto.screen('review', {
    tab: null,
    render: function () {
      return '<div class="app-body sw-screen">' + Proto.header({ back: true, title: 'New fits' }) + '<div class="sw-live"></div></div>';
    },
    mount: function (root) {
      deckMount(root, root.querySelector('.sw-live'), function () { return 'need'; },
        '<button class="btn btn-primary" type="button" data-go="need">Back to your need' + icon('arrow') + '</button>');
    }
  });

  /* prototype 1's matches list and swipe card now open the hub and the match detail */
  Proto.screen('matches', { tab: null, render: function () { return Proto.screens.need.render(); }, mount: function (r) { return Proto.screens.need.mount(r); } });
  Proto.screen('match', { tab: null, render: function () { Proto.state.fit = 'infravision'; return Proto.screens.fit.render(); } });
})();
