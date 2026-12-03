/* Discover: search, results, company, person, capability. Owner: discover. Demo data only. */
(function () {
  'use strict';

  Proto.icons(
    '<symbol id="i-mountain" viewBox="0 0 24 24"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></symbol>' +
    '<symbol id="i-activity" viewBox="0 0 24 24"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></symbol>' +
    '<symbol id="i-trend" viewBox="0 0 24 24"><path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/></symbol>' +
    '<symbol id="i-crosshair" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M22 12h-4"/><path d="M6 12H2"/><path d="M12 6V2"/><path d="M12 22v-4"/></symbol>' +
    '<symbol id="i-track" viewBox="0 0 24 24"><path d="M2 17 17 2"/><path d="m2 14 8 8"/><path d="m5 11 8 8"/><path d="m8 8 8 8"/><path d="m11 5 8 8"/><path d="m14 2 8 8"/><path d="M7 22 22 7"/></symbol>'
  );

  var icon = function (name) { return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; };
  var CONFIRMED = 'Client-confirmed evidence';
  var SILVER = 'Silver · Client-confirmed';            // proof levels, worded as on the field proof screens
  var BRONZE = 'Bronze · Self-declared with figures';

  /* ---------- demo data ---------- */

  var COMPANIES = [
    { name: 'GeoTrack Systems', line: 'Rail experience · Local team', photo: 'rail-site', proof: CONFIRMED,
      why: 'Matched on rail earthworks, a team in Mexico and proof from a client.', go: 'company' },
    { name: 'InfraVision AI', line: 'Specialist analytics · Paris', photo: 'rail-machinery',
      why: 'Matched on monitoring analytics. Needs a local partner to deliver in Mexico.' },
    { name: 'Terrasense', line: 'Geotechnical instruments · Monterrey', photo: 'woman-yellow',
      why: 'Matched on embankment sensors and work in Mexico. No rail project yet.' },
    { name: 'RailSight Surveys', line: 'Corridor surveys · Guadalajara', photo: 'rail-telehandler',
      why: 'Matched on rail corridor surveying in Mexico.' }
  ];

  var PEOPLE = [
    { name: 'Maya Laurent', line: 'Solutions director · InfraVision AI', photo: 'maya', face: true,
      why: 'Leads monitoring analytics for rail operators.', go: 'person', person: 'maya' },
    { name: 'Diego Ramos', line: 'Deployment lead · GeoTrack Systems', photo: 'surveyor', face: true, proof: CONFIRMED,
      why: 'Led the field team on the Querétaro rail corridor.', go: 'person', person: 'diego' },
    { name: 'Lucía Herrera', line: 'Geotechnical engineer · Terrasense', photo: 'woman-plan', face: true,
      why: 'Designs monitoring plans for embankments and cuttings.' },
    { name: 'Sofía Navarro', line: 'Survey manager · RailSight Surveys', photo: 'woman-white', face: true,
      why: 'Runs track surveys on live rail corridors.' }
  ];

  var CAPABILITIES = [
    { name: 'Earthworks deformation monitoring', line: 'Offered by GeoTrack Systems', glyph: 'activity', proof: CONFIRMED,
      why: 'Matches your words: “monitor railway earthworks”.', go: 'capability' },
    { name: 'Predictive track analytics', line: 'Offered by InfraVision AI', glyph: 'trend',
      why: 'Turns monitoring data into early warnings.' },
    { name: 'Rail corridor surveying', line: 'Offered by RailSight Surveys', glyph: 'crosshair',
      why: 'Gives the baseline that monitoring is measured against.' }
  ];

  var EVIDENCE = [
    { name: 'Querétaro rail corridor', line: 'Earthworks monitoring · 2026', photo: 'earth-silhouette', proof: SILVER,
      why: 'Same problem as yours: earthworks moving under a live line.', go: 'rex-detail' },
    { name: 'Bajío embankment trial', line: 'Earthworks monitoring · 2024', photo: 'earth-sunset', note: BRONZE,
      why: 'Same ground conditions. Not yet confirmed by the client.' }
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
        { name: 'Early warning study, Lyon', line: 'Rail analytics · 2025', photo: 'rail-machinery', note: BRONZE }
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
        { name: 'Querétaro rail corridor', line: 'Field lead · 2026', photo: 'earth-silhouette', proof: SILVER, go: 'rex-detail' }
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

  // Any link to the person screen says who it means, by data-person or by the name it shows. Default: Maya.
  document.addEventListener('click', function (event) {
    var link = event.target.closest('[data-go="person"]');
    if (link) who = link.getAttribute('data-person') || (/Diego/.test(link.textContent) ? 'diego' : 'maya');
  }, true);

  function media(item) {
    if (item.glyph) return '<span class="thumb dv-tile">' + icon(item.glyph) + '</span>';
    return '<span class="thumb' + (item.face ? ' dv-face' : '') + '"><img alt="" src="' + Proto.photo(item.photo) + '"></span>';
  }

  // One list row. Rows with no screen behind them in this prototype say so on tap.
  function row(item) {
    var target = item.go
      ? ' data-go="' + item.go + '"' + (item.person ? ' data-person="' + item.person + '"' : '')
      : ' data-soon';
    return '<button class="rowitem dv-row" type="button"' + target + '>' + media(item) +
      '<span class="dv-row-text"><h3>' + item.name + '</h3>' +
      '<p class="meta">' + item.line + '</p>' +
      (item.proof ? '<p class="proof">' + icon('proof') + item.proof + '</p>' : '') +
      (item.note ? '<p class="proof dv-note">' + item.note + '</p>' : '') +
      (item.why ? '<p class="dv-why">' + item.why + '</p>' : '') +
      '</span>' + icon('chevron') + '</button>';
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

  function soon(root) {
    root.addEventListener('click', function (event) {
      if (event.target.closest('[data-soon]')) Proto.toast('Not part of this demo');
    });
  }

  /* ---------- discover ---------- */

  Proto.screen('discover', {
    tab: 'discover',
    render: function () {
      return page(Proto.header({}) +
        '<h1 class="disp loud dv-loud">Who has done this?</h1>' +
        search('') + chips('all') +
        '<div class="sub-head"><h2>Suggested for your need</h2><span class="cap">Smarter railway monitoring</span></div>' +
        card([
          { name: 'GeoTrack Systems', line: 'Company · Mexico City', photo: 'rail-site', go: 'company',
            why: 'Has monitored rail earthworks, with a local team.' },
          { name: 'Maya Laurent', line: 'Person · InfraVision AI', photo: 'maya', face: true, go: 'person', person: 'maya',
            why: 'Leads the analytics side of rail monitoring.' },
          { name: 'Earthworks deformation monitoring', line: 'Capability · GeoTrack Systems', glyph: 'activity', go: 'capability',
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
      soon(root);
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

  /* ---------- company ---------- */

  Proto.screen('company', {
    tab: null,
    render: function () {
      return page(Proto.header({ back: true, title: 'Company' }) +
        '<figure class="dv-hero"><img alt="Rail tracks and ballast on a construction site" src="' + Proto.photo('rail-site') + '">' +
          '<span class="shade"></span>' +
          '<figcaption class="hero-text"><h2>GeoTrack Systems</h2><p>Field monitoring for rail and earthworks</p></figcaption></figure>' +
        facts([['Place', 'Mexico City, Mexico'], ['Sector', 'Rail infrastructure'], ['Team', '48 people'], ['Active since', '2014']]) +
        '<div class="sub-head"><h2>Why this fits your need</h2></div>' +
        '<ul class="dv-fit">' +
          '<li>' + icon('check') + 'They have monitored railway earthworks before.</li>' +
          '<li>' + icon('check') + 'Their field team is already in Mexico.</li>' +
          '<li>' + icon('check') + 'A client has confirmed the results on site.</li>' +
          '<li class="dv-open">' + icon('alert') + 'Still to confirm: offline sync on remote sections.</li>' +
        '</ul>' +
        section('Capabilities', card([
          { name: 'Earthworks deformation monitoring', line: 'Embankments and cuttings', glyph: 'activity', go: 'capability' },
          { name: 'Track geometry monitoring', line: 'Live lines, no closures', glyph: 'track' }
        ])) +
        section('Field proof', card([
          { name: 'Querétaro rail corridor', line: 'Earthworks monitoring · 2026', photo: 'earth-silhouette', proof: SILVER, go: 'rex-detail' },
          { name: 'Bajío embankment trial', line: 'Earthworks monitoring · 2024', photo: 'earth-sunset', note: BRONZE }
        ])) +
        section('People', card([
          { name: 'Diego Ramos', line: 'Deployment lead', photo: 'surveyor', face: true, go: 'person', person: 'diego' }
        ])) +
        '<div class="dv-actions"><button class="btn btn-primary" type="button" data-go="request-intro">Request introduction' + icon('arrow') + '</button></div>');
    },
    mount: soon
  });

  /* ---------- person ---------- */

  Proto.screen('person', {
    tab: null,
    render: function () {
      var p = PROFILES[who];
      var company = p.companyGo
        ? '<a class="dv-link" href="#/' + p.companyGo + '" role="button" data-go="' + p.companyGo + '">' + p.company + '</a>'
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
        section('Evidence linked to ' + p.name.split(' ')[0], card(p.evidence)) +
        '<div class="dv-actions">' +
          '<button class="btn btn-secondary" type="button" data-go="meeting">Schedule a meeting</button>' +
          '<button class="btn btn-primary" type="button" data-go="request-intro">Connect' + icon('arrow') + '</button></div>');
    },
    mount: soon
  });

  /* ---------- capability ---------- */

  Proto.screen('capability', {
    tab: null,
    render: function () {
      return page(Proto.header({ back: true, title: 'Capability' }) +
        '<figure class="dv-band"><img alt="An excavator working on an embankment at sunset" src="' + Proto.photo('earth-golden') + '"></figure>' +
        '<h2 class="dv-name">Earthworks deformation monitoring</h2>' +
        '<p class="dv-lead">Sensors and satellite readings track how embankments and cuttings move over time. ' +
          'The team gets a warning before the ground shifts under the track.</p>' +
        '<div class="sub-head"><h2>Where it has been used</h2></div>' +
        facts([['Projects', '3 rail corridors'], ['Countries', 'Mexico, Colombia'], ['Ground', 'Embankments'], ['In use since', '2019']]) +
        section('Who offers it', card([
          { name: 'GeoTrack Systems', line: 'Rail experience · Local team', photo: 'rail-site', proof: CONFIRMED, go: 'company' },
          { name: 'Terrasense', line: 'Geotechnical instruments · Monterrey', photo: 'woman-yellow', note: 'No rail evidence yet' }
        ])) +
        section('Evidence', card([
          { name: 'Querétaro rail corridor', line: 'Earthworks monitoring · 2026', photo: 'earth-silhouette', proof: SILVER, go: 'rex-detail' }
        ])));
    },
    mount: soon
  });
})();
