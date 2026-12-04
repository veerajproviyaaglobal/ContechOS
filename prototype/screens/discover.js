/* Discover: search, results, company, person, capability. Owner: discover. Demo data only. */
(function () {
  'use strict';

  Proto.icons(
    '<symbol id="i-bookmark" viewBox="0 0 24 24"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></symbol>' +
    '<symbol id="i-mountain" viewBox="0 0 24 24"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></symbol>' +
    '<symbol id="i-activity" viewBox="0 0 24 24"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></symbol>' +
    '<symbol id="i-trend" viewBox="0 0 24 24"><path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/></symbol>' +
    '<symbol id="i-crosshair" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M22 12h-4"/><path d="M6 12H2"/><path d="M12 6V2"/><path d="M12 22v-4"/></symbol>' +
    '<symbol id="i-track" viewBox="0 0 24 24"><path d="M2 17 17 2"/><path d="m2 14 8 8"/><path d="m5 11 8 8"/><path d="m8 8 8 8"/><path d="m11 5 8 8"/><path d="m14 2 8 8"/><path d="M7 22 22 7"/></symbol>'
  );

  var icon = function (name) { return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; };
  var CONFIRMED = 'Client-confirmed evidence';
  var SILVER = 'Silver · Client-confirmed';            // proof levels, worded as on the field proof screens
  var SELF = 'Self-declared · Not confirmed yet';   /* R1, 4 Dec 2026: Gold · Silver · Self-declared · Qualitative */

  /* ---------- demo data ---------- */

  var COMPANIES = [
    { name: 'GeoTrack Systems', line: 'Rail experience · Local team', photo: 'rail-site', proof: CONFIRMED,
      why: 'Matched on rail earthworks, a team in Mexico and proof from a client.', go: 'company', company: 'geotrack' },
    { name: 'InfraVision AI', line: 'Specialist analytics · Paris', photo: 'rail-machinery',
      why: 'Matched on monitoring analytics. Needs a local partner to deliver in Mexico.', go: 'company', company: 'infravision' },
    { name: 'Terrasense', line: 'Geotechnical instruments · Monterrey', photo: 'woman-yellow',
      why: 'Matched on embankment sensors and work in Mexico. No rail project yet.', go: 'company', company: 'terrasense' },
    { name: 'RailSight Surveys', line: 'Corridor surveys · Guadalajara', photo: 'rail-telehandler',
      why: 'Matched on rail corridor surveying in Mexico.', go: 'company', company: 'railsight' }
  ];

  var PEOPLE = [
    { name: 'Maya Laurent', line: 'Solutions director · InfraVision AI', photo: 'maya', face: true,
      why: 'Leads monitoring analytics for rail operators.', go: 'person', person: 'maya' },
    { name: 'Diego Ramos', line: 'Deployment lead · GeoTrack Systems', photo: 'surveyor', face: true, proof: CONFIRMED,
      why: 'Led the field team on the Querétaro rail corridor.', go: 'person', person: 'diego' },
    { name: 'Lucía Herrera', line: 'Geotechnical engineer · Terrasense', photo: 'woman-plan', face: true,
      why: 'Designs monitoring plans for embankments and cuttings.', go: 'person', person: 'lucia' },
    { name: 'Sofía Navarro', line: 'Survey manager · RailSight Surveys', photo: 'woman-white', face: true,
      why: 'Runs track surveys on live rail corridors.', go: 'person', person: 'navarro' }
  ];

  var CAPABILITIES = [
    { name: 'Earthworks deformation monitoring', line: 'Offered by GeoTrack Systems', glyph: 'activity', proof: CONFIRMED,
      why: 'Matches your words: “monitor railway earthworks”.', go: 'capability', cap: 'earthworks' },
    { name: 'Predictive track analytics', line: 'Offered by InfraVision AI', glyph: 'trend',
      why: 'Turns monitoring data into early warnings.', go: 'capability', cap: 'predictive' },
    { name: 'Rail corridor surveying', line: 'Offered by RailSight Surveys', glyph: 'crosshair',
      why: 'Gives the baseline that monitoring is measured against.', go: 'capability', cap: 'surveying' }
  ];

  var EVIDENCE = [
    { name: 'Querétaro rail corridor', line: 'Earthworks monitoring · 2026', photo: 'earth-silhouette', proof: SILVER,
      why: 'Same problem as yours: earthworks moving under a live line.', go: 'rex-detail', rex: '089' },
    { name: 'Bajío embankment trial', line: 'Settlement alerts · InfraVision AI · 2024', photo: 'earth-sunset', note: SELF,
      why: 'Same ground conditions. Not yet confirmed by the client.', go: 'rex-detail', rex: '076' }
  ];

  var GROUPS = [
    { id: 'people', label: 'People', noun: 'people', items: PEOPLE },
    { id: 'companies', label: 'Companies', noun: 'companies', items: COMPANIES },
    { id: 'capabilities', label: 'Capabilities', noun: 'capabilities', items: CAPABILITIES },
    { id: 'evidence', label: 'Evidence', noun: 'pieces of evidence', items: EVIDENCE }
  ];

  var CATEGORIES = [
    { name: 'Monitoring', count: 12, glyph: 'activity' },
    { name: 'Earthworks', count: 9, glyph: 'mountain' },
    { name: 'Rail', count: 14, glyph: 'track' },
    { name: 'Surveying', count: 7, glyph: 'crosshair' },
    { name: 'Analytics', count: 11, glyph: 'trend' }
  ];

  var PROFILES = {
    maya: {
      name: 'Maya Laurent', role: 'Solutions director', company: 'InfraVision AI', place: 'Paris, France', photo: 'maya',
      focus: 'center 12%', alt: 'Maya Laurent on site, in an orange hard hat',
      works: 'Monitoring analytics for rail and earthworks. Her team turns sensor and survey readings into early warnings for operators.',
      fit: 'Specialist analytics for railway monitoring. InfraVision AI needs a local partner to deliver in Mexico.',
      evidence: [
        { name: 'Bajío embankment trial', line: 'Settlement alerts · 2024', photo: 'earth-sunset', note: SELF, go: 'rex-detail', rex: '076' }
      ],
      common: [
        { glyph: 'calendar', text: 'Both at ConTech Connect, Mexico City' },
        { glyph: 'mutual', text: 'Your need and her work: railway monitoring' }
      ]
    },
    diego: {
      name: 'Diego Ramos', role: 'Deployment lead', company: 'GeoTrack Systems', companyGo: 'company', place: 'Mexico City, Mexico', photo: 'surveyor',
      focus: 'center 18%', alt: 'Diego Ramos on site, at a survey instrument',
      works: 'Sensor deployment on rail earthworks. He led the field team on the Querétaro rail corridor.',
      fit: 'Has done this exact job on a live rail line, and his team is already in Mexico.',
      evidence: [
        { name: 'Querétaro rail corridor', line: 'Field lead · 2026', photo: 'earth-silhouette', proof: SILVER, go: 'rex-detail', rex: '089' }
      ],
      common: [
        { glyph: 'calendar', text: 'Both at ConTech Connect, Mexico City' },
        { glyph: 'pin', text: 'Both based in Mexico City' }
      ]
    }
  };

  /* ---------- shared pieces ---------- */

  var filter = 'all';   // which chip is on in the results
  var who = 'maya';     // which person the person screen shows

  var co = 'geotrack';  // which company the company screen shows (a key of Proto.FITS)
  var capKey = 'earthworks';
  // Any link says what it means: data-person, data-company, data-cap. On a match page the contact and company are that match's.
  // The match it belongs to becomes the chosen fit, so "Ask for an introduction" goes to the right person.
  document.addEventListener('click', function (event) {
    if (!event.target.closest) return;
    var fits = Proto.FITS || {}, onFit = location.hash === '#/fit' && fits[Proto.state.fit];
    var link = event.target.closest('[data-go="person"]');
    if (link) {
      who = link.getAttribute('data-person') || (onFit ? fits[Proto.state.fit].contact.key : (/Diego/.test(link.textContent) ? 'diego' : 'maya'));
      Object.keys(fits).forEach(function (k) { if (fits[k].contact.key === who) Proto.state.fit = k; });
    }
    link = event.target.closest('[data-go="company"]');
    if (link) { co = link.getAttribute('data-company') || (onFit ? Proto.state.fit : 'geotrack'); if (fits[co]) Proto.state.fit = co; }
    link = event.target.closest('[data-go="capability"]');
    if (link) capKey = link.getAttribute('data-cap') || 'earthworks';
  }, true);

  function media(item) {
    if (item.glyph || !item.photo) return '<span class="thumb dv-tile">' + icon(item.glyph || 'user') + '</span>';
    return '<span class="thumb' + (item.face ? ' dv-face' : '') + '"><img alt="" src="' + Proto.photo(item.photo) + '"></span>';
  }

  // One list row. A row with a screen behind it is a button that says which company, person, capability or record it means;
  // a row without one is plain text, so nothing looks tappable that is not.
  function row(item) {
    var target = ' data-go="' + item.go + '"' + (item.person ? ' data-person="' + item.person + '"' : '') +
      (item.company ? ' data-company="' + item.company + '"' : '') + (item.cap ? ' data-cap="' + item.cap + '"' : '') + (item.rex ? ' data-rex="' + item.rex + '"' : '');
    var tag = item.go ? 'button' : 'div';
    return '<' + tag + ' class="rowitem dv-row' + (item.go ? '' : ' dv-static') + '"' + (item.go ? ' type="button"' + target : '') + '>' + media(item) +
      '<span class="dv-row-text"><h3>' + item.name + '</h3>' +
      '<p class="meta">' + item.line + '</p>' +
      (item.proof ? '<p class="proof">' + icon('proof') + item.proof + '</p>' : '') +
      (item.note ? '<p class="proof dv-note">' + item.note + '</p>' : '') +
      (item.why ? '<p class="dv-why">' + item.why + '</p>' : '') +
      '</span>' + (item.go ? icon('chevron') + '</button>' : '<span></span></div>');
  }

  function card(items) { return '<div class="card list dv-list">' + items.map(row).join('') + '</div>'; }

  function chips(active) {
    return '<div class="chips dv-chips" role="group" aria-label="Show">' +
      [{ id: 'all', label: 'All' }].concat(GROUPS).map(function (group) {
        return '<button class="chip" type="button" data-filter="' + group.id + '" aria-pressed="' + (group.id === active) + '">' + group.label + '</button>';
      }).join('') + '</div>';
  }

  function search(value) {
    return '<form class="field dv-search" role="search">' + icon('search') +
      '<input type="search" aria-label="Search people, companies and capabilities" placeholder="People, companies, capabilities" autocomplete="off" value="' + value + '">' +
      (value ? '<button class="dv-clear" type="button" data-back aria-label="Clear search">' + icon('x') + '</button>' : '') +
      '</form>';
  }

  function facts(pairs) {
    return '<dl class="dv-facts">' + pairs.map(function (pair) {
      return '<div class="kv"><dt class="label">' + pair[0] + '</dt><dd class="data">' + pair[1] + '</dd></div>';
    }).join('') + '</dl>';
  }

  function page(html) { return '<div class="app-body dv">' + html + '</div>'; }

  function section(title, body) { return '<div class="sub-head"><h2>' + title + '</h2></div>' + body; }


  /* ---------- discover: For you, the swipe stack (its home: the MATCH step of the loop. Veeraj, 4 Dec 2026) ----------
     Search sits one tap away on the left of the chips, so the stack keeps the height a card needs. */
  var FY = [['foryou', 'For you'], ['companies', 'Companies'], ['experts', 'Experts'], ['industry', 'Industry'], ['research', 'Research']];

  Proto.screen('discover', {
    tab: 'discover',
    render: function () {
      var on = Proto.state.fyDeck || 'foryou';
      return '<div class="app-body sw-screen fy">' + Proto.header({}) +
        '<div class="fy-bar"><button class="fy-search" type="button" data-go="discover-search" aria-label="Search people, companies and capabilities">' + icon('search') + '</button>' +
        '<div class="chips fy-chips" role="group" aria-label="Show">' + FY.map(function (c) {
          return '<button class="chip" type="button" data-fy="' + c[0] + '" aria-pressed="' + (c[0] === on) + '">' + c[1] +
            (Proto.deck.left(c[0]).length ? ' <span class="seg-n">' + Proto.deck.left(c[0]).length + '</span>' : '') + '</button>';
        }).join('') + '</div></div>' +
        '<div class="sw-live"></div></div>';
    },
    mount: function (root) {
      var paint = Proto.deck.mount(root, root.querySelector('.sw-live'), function () { return Proto.state.fyDeck || 'foryou'; },
        '<button class="btn btn-primary" type="button" data-go="discover-search">Search instead' + icon('search') + '</button>');
      root.addEventListener('click', function (e) {
        var chip = e.target.closest('[data-fy]');
        if (!chip) return;
        Proto.state.fyDeck = chip.getAttribute('data-fy');
        root.querySelectorAll('[data-fy]').forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        paint();
      });
    }
  });

  /* ---------- discover-search: search and browse, one tap from For you ---------- */

  Proto.screen('discover-search', {
    tab: 'discover',
    render: function () {
      return page(Proto.header({ back: true, title: 'Search' }) +
        '<h1 class="disp loud dv-loud">Who has done this?</h1>' +
        search('') + chips('all') +
        '<div class="sub-head"><h2>Suggested for your need</h2><span class="cap">Smarter railway monitoring</span></div>' +
        card([
          { name: 'GeoTrack Systems', line: 'Company · Mexico City', photo: 'rail-site', go: 'company', company: 'geotrack',
            why: 'Has monitored rail earthworks, with a local team.' },
          { name: 'Maya Laurent', line: 'Person · InfraVision AI', photo: 'maya', face: true, go: 'person', person: 'maya',
            why: 'Leads the analytics side of rail monitoring.' },
          { name: 'Earthworks deformation monitoring', line: 'Capability · GeoTrack Systems', glyph: 'activity', go: 'capability', cap: 'earthworks',
            why: 'The closest capability to what you described.' }
        ]) +
        '<div class="sub-head"><h2>Browse capabilities</h2></div>' +
        '<ul class="dv-cats">' + CATEGORIES.map(function (category) {
          return '<li><button class="dv-cat" type="button" data-filter="capabilities">' + icon(category.glyph) +
            '<span class="data">' + category.name + '</span><span class="cap">' + category.count + '</span>' + icon('chevron') + '</button></li>';
        }).join('') + '</ul>');
    },
    mount: function (root) {
      var timer;
      var open = function (next) { filter = next; Proto.go('discover-results'); };
      root.addEventListener('click', function (event) {
        var button = event.target.closest('[data-filter]');
        if (button) open(button.getAttribute('data-filter'));
      });
      root.querySelector('.dv-search').addEventListener('submit', function () { open('all'); });
      // The demo has one search: a short pause after typing opens its results.
      root.querySelector('.dv-search input').addEventListener('input', function () {
        clearTimeout(timer);
        timer = setTimeout(function () { open('all'); }, 700);
      });
      return function () { clearTimeout(timer); };
    }
  });

  /* ---------- discover-results ---------- */

  function results() {
    if (filter === 'all') {
      var total = GROUPS.reduce(function (sum, group) { return sum + group.items.length; }, 0);
      return '<p class="label dv-count">' + total + ' results, best fit first</p>' +
        GROUPS.slice(1, 2).concat(GROUPS[0], GROUPS.slice(2)).map(function (group) {
          return '<div class="sub-head"><h2>' + group.label + '</h2>' +
            '<a href="#/discover-results" role="button" data-filter="' + group.id + '">View all ' + group.items.length + '</a></div>' +
            card(group.items.slice(0, 2));
        }).join('');
    }
    var group = GROUPS.filter(function (each) { return each.id === filter; })[0];
    return '<p class="label dv-count">' + group.items.length + ' ' + group.noun + ', best fit first</p>' + card(group.items);
  }

  Proto.screen('discover-results', {
    tab: 'discover',
    render: function () {
      return page(Proto.header({ back: true, title: 'Search' }) +
        search('Railway monitoring') + chips(filter) +
        '<div class="dv-results">' + results() + '</div>');
    },
    mount: function (root) {
      var list = root.querySelector('.dv-results');
      root.addEventListener('click', function (event) {
        var button = event.target.closest('[data-filter]');
        if (!button) return;
        event.preventDefault();
        filter = button.getAttribute('data-filter');
        root.querySelectorAll('.chip').forEach(function (chip) {
          chip.setAttribute('aria-pressed', String(chip.getAttribute('data-filter') === filter));
          if (chip.getAttribute('data-filter') === filter) chip.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        });
        list.innerHTML = results();
        root.querySelector('.screen-scroll').scrollTop = 0;
        list.classList.remove('dv-in');
        void list.offsetWidth;
        list.classList.add('dv-in');
      });
    }
  });

  /* ---------- company: any company in the demo (a key of Proto.FITS). Extras below add what a fit card does not hold ---------- */
  var GOLD = 'Gold · Third-party verified';
  var CO_MORE = {
    geotrack: { hero: 'rail-site', sub: 'Field monitoring for rail and earthworks',
      facts: [['Place', 'Mexico City, Mexico'], ['Sector', 'Rail infrastructure'], ['Team', '48 people'], ['Active since', '2014']],
      caps: [{ name: 'Earthworks deformation monitoring', line: 'Embankments and cuttings', glyph: 'activity', go: 'capability', cap: 'earthworks' },
        { name: 'Drone volume tracking', line: 'Cut and fill, checked against survey', glyph: 'crosshair', go: 'capability', cap: 'volumes' }],
      proofs: [{ name: 'Querétaro rail corridor', line: '42% less survey time · 2026', photo: 'earth-silhouette', proof: SILVER, go: 'rex-detail', rex: '089' },
        { name: 'Bajío highway volumes', line: 'Under 2% volume error · 2025', photo: 'earth-golden', proof: GOLD, go: 'rex-detail', rex: '112' }] },
    infravision: { hero: 'rail-machinery', sub: 'Monitoring analytics for rail and earthworks',
      facts: [['Place', 'Paris, France'], ['Sector', 'Monitoring analytics'], ['Team', '31 people'], ['Active since', '2018']],
      caps: [{ name: 'Predictive track analytics', line: 'Early warnings from sensor data', glyph: 'trend', go: 'capability', cap: 'predictive' }],
      proofs: [{ name: 'Bajío embankment trial', line: 'Alerts 3 days earlier · 2024', photo: 'earth-sunset', note: SELF, go: 'rex-detail', rex: '076' },
        { name: 'Toluca commuter line', line: '9 days of warning · with you · 2026', photo: 'rail-machinery', note: SELF, go: 'rex-detail', rex: '118' }] },
    terrasense: { facts: [['Place', 'Monterrey, Mexico'], ['Sector', 'Geotechnical instruments'], ['Team', '22 people'], ['Active since', '2016']] },
    railsight: { facts: [['Place', 'Guadalajara, Mexico'], ['Sector', 'Corridor surveys'], ['Team', '35 people'], ['Active since', '2012']],
      caps: [{ name: 'Rail corridor surveying', line: 'Baselines on live lines', glyph: 'crosshair', go: 'capability', cap: 'surveying' }] },
    andes: { facts: [['Place', 'Lima, Peru'], ['Sector', 'Geotechnics and site safety'], ['Team', '60 people'], ['Active since', '2009']],
      proofs: [{ name: 'Safety training for a rail crew', line: '0 lost-time incidents · 2025', photo: 'rail-workers', proof: SILVER, go: 'rex-detail', rex: '097' }] }
  };
  function proofRows(f) {
    return f.proof ? [{ name: f.proof.title, line: f.proof.data.map(function (d) { return d[0] + ': ' + d[1]; }).join(' · '), photo: f.photo,
      proof: /^Silver/.test(f.proof.level) ? SILVER : null, note: /^Silver/.test(f.proof.level) ? null : SELF }] : [];
  }

  Proto.screen('company', {
    tab: null,
    render: function () {
      var fits = Proto.FITS, k = fits[co] && fits[co].kind === 'Company' ? co : 'geotrack', f = fits[k], m = CO_MORE[k] || {};
      var proofs = m.proofs || proofRows(f), c = f.contact;
      return page(Proto.header({ back: true, title: 'Company' }) +
        '<figure class="dv-hero"><img alt="' + f.alt + '" src="' + Proto.photo(m.hero || f.photo) + '">' +
          '<span class="shade"></span>' +
          '<figcaption class="hero-text"><h2>' + f.name + '</h2><p>' + (m.sub || f.line.split(' · ')[0]) + '</p></figcaption></figure>' +
        (m.facts ? facts(m.facts) : '') +
        '<div class="sub-head"><h2>Why this fits your need</h2></div>' +
        '<ul class="dv-fit">' + f.reasons.map(function (r) { return '<li>' + icon('check') + r + '</li>'; }).join('') +
          '<li class="dv-open">' + icon('alert') + f.open + '</li>' +
        '</ul>' +
        (m.caps ? section('Capabilities', card(m.caps)) : '') +
        section('Field proof', proofs.length ? card(proofs) : '<p class="cap dv-none">No field proof yet. A pilot with you would be their first.</p>') +
        section('People', card([{ name: c.name, line: c.role, photo: c.photo, face: true, go: 'person', person: c.key }])) +
        '<div class="dv-actions">' + (k === 'infravision'   /* Maya already said yes: the next step is the time */
          ? '<button class="btn btn-primary" type="button" data-go="meeting" data-pick>Pick a time with Maya' + icon('arrow') + '</button>'
          : '<button class="btn btn-primary" type="button" data-go="request-intro">Ask for an introduction' + icon('arrow') + '</button>') + '</div>');
    }
  });

  /* ---------- person: the hand-written profiles, or one drawn from the person's match ---------- */
  function fromFit(key) {
    var fits = Proto.FITS, k = Object.keys(fits).filter(function (x) { return fits[x].contact.key === key; })[0];
    if (!k) return null;
    var f = fits[k], c = f.contact;
    return { name: c.name, role: c.role, company: f.kind === 'Company' ? f.name : (f.line.split(' · ')[1] || 'Independent'), companyGo: f.kind === 'Company' ? k : '',
      place: f.place || 'Mexico', photo: c.photo || f.photo, focus: c.pos || f.pos || 'center 25%', alt: f.alt,
      works: f.why + '.', fit: f.reasons[0] + '.', evidence: proofRows(f),
      common: [{ glyph: 'calendar', text: 'Both at ConTech Connect, Mexico City' }, { glyph: 'mutual', text: 'Your need: Smarter railway monitoring' }] };
  }

  Proto.screen('person', {
    tab: null,
    render: function () {
      var p = PROFILES[who] || fromFit(who) || PROFILES.maya;
      var meets = who === 'maya' || who === 'diego';
      var company = p.companyGo
        ? '<a class="dv-link" href="#/company" role="button" data-go="company" data-company="' + (p.companyGo === 'company' ? 'geotrack' : p.companyGo) + '">' + p.company + '</a>'
        : p.company;
      return page(Proto.header({ back: true, title: 'Person' }) +
        '<figure class="dv-portrait"><img alt="' + p.alt + '" src="' + Proto.photo(p.photo) + '" style="object-position:' + p.focus + '"></figure>' +
        '<h2 class="dv-name">' + p.name + '</h2>' +
        '<p class="dv-role">' + p.role + ' · ' + company + '</p>' +
        '<p class="dv-place">' + icon('pin') + p.place + '</p>' +
        '<dl class="dv-about">' +
          '<div class="kv"><dt class="label">Works on</dt><dd>' + p.works + '</dd></div>' +
          '<div class="kv"><dt class="label">Why this fits your need</dt><dd>' + p.fit + '</dd></div>' +
          '<div class="kv"><dt class="label">In common</dt>' + p.common.map(function (line) {
            return '<dd>' + icon(line.glyph) + line.text + '</dd>';
          }).join('') + '</div>' +
        '</dl>' +
        section('Field proof linked to ' + p.name.split(' ')[0], p.evidence.length ? card(p.evidence) : '<p class="cap dv-none">None yet.</p>') +
        '<div class="dv-actions">' +
          (meets ? '<button class="btn btn-secondary" type="button" data-go="meeting" data-meet="' + (who === 'diego' ? 'geotrack' : 'maya') + '">Your meeting</button>' : '') +
          '<button class="btn btn-primary" type="button" data-so-person="' + String(JSON.stringify({ key: who, name: p.name, role: p.role, company: p.company, photo: p.photo,
            connectLabel: 'Ask for an introduction', connectNote: p.name.split(' ')[0] + ' sees your name, your company and your need', go: 'request-intro' })).replace(/"/g, '&quot;') + '">' +
            (meets ? 'Connect' : 'Ask for an introduction') + icon('arrow') + '</button></div>');
    }
  });

  /* ---------- capability: what it does, where it has been used, who offers it ---------- */
  var CAPS = {
    earthworks: { name: 'Earthworks deformation monitoring', photo: 'earth-golden', alt: 'An excavator working on an embankment at sunset',
      lead: 'Sensors and satellite readings track how embankments and cuttings move over time. The team gets a warning before the ground shifts under the track.',
      facts: [['Projects', '3 rail corridors'], ['Countries', 'Mexico, Colombia'], ['Ground', 'Embankments'], ['In use since', '2019']],
      who: ['geotrack', 'terrasense'], proofs: [{ name: 'Querétaro rail corridor', line: '42% less survey time · 2026', photo: 'earth-silhouette', proof: SILVER, go: 'rex-detail', rex: '089' }], uc: '1042' },
    volumes: { name: 'Drone volume tracking', photo: 'earth-golden', alt: 'Earthmoving at golden hour',
      lead: 'Weekly drone flights measure how much earth was cut and filled, checked against ground survey points. Monthly payments use the numbers.',
      facts: [['Projects', '9 in the network'], ['Countries', 'Mexico, Spain'], ['Accuracy', 'Under 2%'], ['In use since', '2021']],
      who: ['geotrack'], proofs: [{ name: 'Bajío highway volumes', line: 'Under 2% volume error · 2025', photo: 'earth-golden', proof: GOLD, go: 'rex-detail', rex: '112' }], uc: '1057' },
    predictive: { name: 'Predictive track analytics', photo: 'rail-machinery', alt: 'Track machinery on a railway',
      lead: 'Sensor and survey readings go into one model that warns the site team days before an embankment or the track moves.',
      facts: [['Projects', '4 rail lines'], ['Countries', 'France, Mexico'], ['Warning', '7 to 9 days'], ['In use since', '2020']],
      who: ['infravision'], proofs: [{ name: 'Bajío embankment trial', line: 'Alerts 3 days earlier · 2024', photo: 'earth-sunset', note: SELF, go: 'rex-detail', rex: '076' }], uc: '1103' },
    surveying: { name: 'Rail corridor surveying', photo: 'rail-telehandler', alt: 'A telehandler beside stacked sleepers',
      lead: 'Track and corridor surveys on live lines, in the night possessions. They give the baseline every monitoring result is measured against.',
      facts: [['Projects', '12 corridors'], ['Countries', 'Mexico'], ['Crews', '6'], ['In use since', '2012']],
      who: ['railsight'], proofs: [], uc: '' }
  };
  function coRow(k) {
    var f = Proto.FITS[k], silver = f.proof && /^Silver/.test(f.proof.level);
    return { name: f.name, line: f.line, photo: (CO_MORE[k] || {}).hero || f.photo, go: 'company', company: k,
      proof: silver ? CONFIRMED : null, note: f.proof ? (silver ? null : SELF) : 'No field proof yet' };
  }

  Proto.screen('capability', {
    tab: null,
    render: function () {
      var c = CAPS[capKey] || CAPS.earthworks, first = Proto.FITS[c.who[0]];
      return page(Proto.header({ back: true, title: 'Capability' }) +
        '<figure class="dv-band"><img alt="' + c.alt + '" src="' + Proto.photo(c.photo) + '"></figure>' +
        '<h2 class="dv-name">' + c.name + '</h2>' +
        '<p class="dv-lead">' + c.lead + '</p>' +
        '<div class="sub-head"><h2>Where it has been used</h2></div>' +
        facts(c.facts) +
        section('Who offers it', card(c.who.map(coRow))) +
        section('Field proof', c.proofs.length ? card(c.proofs) : '<p class="cap dv-none">No field proof yet.</p>') +
        (c.uc ? '<a class="go dv-uc" href="#/rex-usecase" data-go="rex-usecase" data-uc="' + c.uc + '">See the use case: what all the proof says' + icon('arrow') + '</a>' : '') +
        '<div class="dv-actions"><button class="btn btn-primary" type="button" data-go="request-intro" data-company-fit="' + c.who[0] + '">Ask ' + first.name.split(' ')[0] + ' for an introduction' + icon('arrow') + '</button></div>');
    },
    mount: function (root) {
      root.addEventListener('click', function (e) { if (e.target.closest('[data-company-fit]')) Proto.state.fit = e.target.closest('[data-company-fit]').getAttribute('data-company-fit'); });
    }
  });
})();
