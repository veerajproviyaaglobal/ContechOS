/* ConTech OS prototype: REX, field proof (Veeraj, 4 Dec 2026; analysis and decisions R1 to R6 in brain/14-rex-plan.md).
   A REX is proof that something worked on a real site, confirmed by the people who were there: a certified record, not content.
   Screens: rex (the founders' Knowledge library: for you, search by problem, the coverage map, use cases, latest proof, webinars),
   rex-usecase (what all the proof under one use case tells us), rex-all (every proof you can open), rex-mine (your own proof),
   rex-detail (one record, led by its number), rex-confirm (the client confirms a provider's result in one tap: this is what makes Silver).
   Shared: Proto.rex.seal(level) for the proof level everywhere. Creating a proof is the + flow's proof route (create.js). Demo data only. */
(function () {
  'use strict';

  function icon(name) { return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }
  function img(name, alt) { return '<img alt="' + (alt || '') + '" src="' + Proto.photo(name) + '">'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function page(cls, html) { return '<div class="app-body er rx ' + cls + '">' + html + '</div>'; }
  function sub(title, link) { return '<div class="sub-head"><h2>' + title + '</h2>' + (link || '') + '</div>'; }

  /* ---------- the trust ladder (R1): four levels, named as in the founders' brief ----------
     The seal is the cost someone paid to vouch: an auditor's signature, a client's name, the provider's own word, a story */
  var LEVELS = {
    gold:   'Gold · Third-party verified',
    silver: 'Silver · Client-confirmed',
    self:   'Self-declared · Not confirmed yet',
    qual:   'Qualitative · No figures'
  };
  function seal(level, short) {
    return '<span class="seal seal-' + level + '"><i aria-hidden="true">' + (level === 'qual' ? '' : icon('check')) + '</i>' +
      (short ? LEVELS[level].split(' · ')[0] : LEVELS[level]) + '</span>';
  }

  /* ---------- the records ----------
     Every record: an ID, a level, a status, one headline number of the kind its impact demands (V1 carbon, V2 productivity,
     V3 safety), the problem in one line, who and when, then the founders' parts (context, what happened, lessons, people) */
  var REX = {
    '089': { level: 'silver', status: 'published', impact: 'Productivity', fits: true,
      num: '42%', unit: 'less survey time per km', before: ['Before', '10 h'], after: ['After', '5.8 h'],
      title: 'Earthworks deformation monitoring, Querétaro rail corridor', by: 'GeoTrack Systems', when: '6 weeks · 2026', place: 'Querétaro, Mexico',
      photo: 'earth-silhouette', alt: 'An excavator arm against the evening sky',
      figs: [['9', 'days of warning before slope movement'], ['38', 'km of corridor monitored']],
      facts: [['Client', 'Rail contractor, not named'], ['Place', 'Querétaro, Mexico'], ['Period', '6 weeks, Feb to Mar 2026'], ['Method', 'Slope sensors and a weekly drone survey']],
      happened: 'Sensors went in on the 12 highest-risk cuttings in week one. The drone flew every Monday; readings fed one shared dashboard for the site team.',
      lessons: 'Agree the baseline survey before the first flight. Two cuttings had no clean baseline and were left out of the figures.',
      confirmed: ['The client’s project director', '12 Mar 2026'], source: 'Site log and survey report · 10 Mar 2026',
      people: [['rail-site', 'GeoTrack Systems', 'Rail experience · Local team in Mexico', 'company', true], ['surveyor', 'Diego Ramos', 'Deployment lead · GeoTrack Systems', 'person']] },
    '112': { level: 'gold', status: 'published', impact: 'Productivity', fits: true,
      num: '<2%', unit: 'volume error against the survey', before: ['Manual', '6%'], after: ['Drone', '1.8%'],
      title: 'Cut and fill volumes tracked by drone, Bajío highway', by: 'GeoTrack Systems', when: '4 months · 2025', place: 'Guanajuato, Mexico',
      photo: 'earth-golden', alt: 'Earthmoving at golden hour',
      figs: [['3', 'days faster monthly valuation'], ['1.2 M', 'm³ of earth tracked']],
      facts: [['Client', 'Highway concessionaire, not named'], ['Place', 'Guanajuato, Mexico'], ['Period', '4 months, 2025'], ['Method', 'Weekly drone flights checked against ground survey']],
      happened: 'Each week the drone model was compared with 40 ground survey points. The concessionaire used the volumes for its monthly payments.',
      lessons: 'Ground control points must be fixed before earthworks start; moving them broke two weeks of comparison.',
      confirmed: ['The client’s quantity surveyor', '20 Jan 2026'], audit: ['Ana Ruiz, independent surveyor', '2 Feb 2026'], source: 'Survey comparison sheet · 15 Jan 2026',
      people: [['rail-site', 'GeoTrack Systems', 'Rail experience · Local team in Mexico', 'company', true], ['surveyor', 'Diego Ramos', 'Deployment lead · GeoTrack Systems', 'person']] },
    '118': { level: 'self', status: 'asked', impact: 'Safety', fits: true, askFrom: ['maya', 'Maya Laurent', 'InfraVision AI'],
      num: '9 days', unit: 'warning before the embankment moved', before: ['Manual checks', '0 days'], after: ['With alerts', '9 days'],
      title: 'Embankment settlement alerts, Toluca commuter line', by: 'InfraVision AI', when: '8 weeks · 2026', place: 'Toluca, Mexico',
      photo: 'rail-machinery', alt: 'Track machinery on a railway',
      figs: [['18 mm', 'settlement caught before closure'], ['0', 'unplanned line closures']],
      facts: [['Client', 'MetroBuild (you)'], ['Place', 'Toluca, Mexico'], ['Period', '8 weeks, Sep to Oct 2026'], ['Method', 'Settlement sensors with AI alerts']],
      happened: 'Sensors on 3 km of embankment sent alerts to the site manager’s phone. Crews checked each alert within the shift.',
      lessons: 'Set the alert threshold with the site team in week one; the first threshold sent too many alerts.',
      source: 'Alert log export · 30 Oct 2026',
      people: [['maya', 'Maya Laurent', 'Partnerships · InfraVision AI', 'person']] },
    '097': { level: 'silver', status: 'published', impact: 'Safety',
      num: '0', unit: 'lost-time incidents in 6 weeks', before: ['Before', '4'], after: ['During', '0'],
      title: 'Site safety training in Spanish for a rail crew', by: 'Andes Geotecnia', when: '6 weeks · 2025', place: 'Lima, Peru',
      photo: 'rail-workers', alt: 'Rail workers on a track',
      figs: [['46', 'workers trained'], ['2', 'languages']],
      facts: [['Client', 'Rail operator, not named'], ['Place', 'Lima, Peru'], ['Period', '6 weeks, 2025'], ['Method', 'Toolbox talks and on-site coaching']],
      happened: 'Short daily talks at the start of each shift, then a coach on site twice a week.',
      lessons: 'Talks worked best when the crew lead gave them, not the trainer.',
      confirmed: ['The client’s safety manager', '3 Nov 2025'], source: 'Incident register · Oct 2025',
      people: [['woman-plan', 'Sofia Marin', 'Field lead · Andes Geotecnia', 'person']] },
    '125': { level: 'self', status: 'published', impact: 'Carbon',
      num: '38%', unit: 'virgin ballast avoided', before: ['New ballast', '100%'], after: ['After', '62%'],
      title: 'Recycled ballast on a regional line', by: 'Provider not named', when: '2025', place: 'Castilla y León, Spain',
      photo: 'rail-telehandler', alt: 'A telehandler beside stacked sleepers',
      figs: [['410 t', 'CO₂e avoided'], ['14 km', 'of track']],
      facts: [['Client', 'Not named'], ['Place', 'Castilla y León, Spain'], ['Period', '2025'], ['Method', 'Screening and washing old ballast on site']],
      happened: 'Old ballast was screened beside the track and the good fraction went back in.',
      lessons: 'Testing each batch slowed the first week; it got faster once the crew knew the screen.',
      source: 'Provider’s own report',
      people: [] },
    '140': { level: 'qual', status: 'published', impact: 'Productivity', mixed: true,
      num: 'Mixed', unit: 'high wind grounded the drone 9 of 30 days',
      title: 'Compaction monitoring on a logistics platform', by: 'Provider not named', when: '2026', place: 'Monterrey, Mexico',
      photo: 'earth-sunset', alt: 'An earthworks site at sunset',
      figs: [],
      facts: [['Client', 'Not named'], ['Place', 'Monterrey, Mexico'], ['Period', '30 days, 2026'], ['Method', 'Drone photogrammetry and roller sensors']],
      happened: 'The roller sensors worked every day. The drone could not fly on 9 days of high wind, so the weekly check slipped twice.',
      lessons: 'On windy sites, plan roller data as the main source and the drone as the check.',
      source: 'Described by the provider',
      people: [] },
    '076': { level: 'self', status: 'published', impact: 'Safety',
      num: '3 days', unit: 'earlier alerts than manual checks', before: ['Manual', 'Day 0'], after: ['Alerts', '3 days sooner'],
      title: 'Bajío embankment trial, settlement alerts', by: 'InfraVision AI', when: '10 weeks · 2024', place: 'Guanajuato, Mexico',
      photo: 'earth-sunset', alt: 'An earthworks site at sunset',
      figs: [['12 km', 'of embankment watched'], ['2', 'alerts acted on']],
      facts: [['Client', 'Highway operator, not named'], ['Place', 'Guanajuato, Mexico'], ['Period', '10 weeks, 2024'], ['Method', 'Settlement sensors and satellite readings']],
      happened: 'Sensors on 12 km of embankment fed a model that flagged two sections before the manual walk-over found them.',
      lessons: 'Satellite readings alone were too slow in the rainy season; the sensors carried the warning.',
      source: 'Provider’s own report',
      people: [['maya', 'Maya Laurent', 'Solutions director · InfraVision AI', 'person']] },
    /* yours (John, MetroBuild) */
    '151': { level: 'self', status: 'waiting', mine: true, impact: 'Productivity', waitFor: 'Carlos Mendez', sent: '2 days ago',
      num: '3×', unit: 'more drains inspected per night', before: ['Walking', '1.2 km'], after: ['Drone', '3.6 km'],
      title: 'Rail drainage inspection by drone, Northern corridor', by: 'MetroBuild with GeoTrack Systems', when: '5 weeks · 2026', place: 'Northern corridor, Mexico',
      photo: 'rail-site', alt: 'A railway construction site',
      figs: [['0', 'night possessions added']],
      facts: [['Client', 'MetroBuild (you)'], ['Place', 'Northern corridor, Mexico'], ['Period', '5 weeks, 2026'], ['Method', 'Night drone flights over culverts']],
      happened: 'The drone flew the corridor in the existing night possessions; crews walked only the drains it flagged.',
      lessons: 'Thermal cameras found the blocked culverts better than video.',
      source: 'Inspection log · 20 Nov 2026',
      people: [['rail-man', 'Carlos Mendez', 'Site lead · GeoTrack Systems', 'company']] },
    '144': { level: 'silver', status: 'audit', mine: true, impact: 'Safety', auditBy: 'Ana Ruiz',
      num: '−60%', unit: 'trackside time for crews', before: ['Before', '5 h/night'], after: ['After', '2 h/night'],
      title: 'Remote track geometry checks, Toluca depot', by: 'MetroBuild with InfraVision AI', when: '3 months · 2026', place: 'Toluca, Mexico',
      photo: 'rail-workers', alt: 'Rail workers on a track',
      figs: [['0', 'incidents near live track']],
      facts: [['Client', 'MetroBuild (you)'], ['Place', 'Toluca, Mexico'], ['Period', '3 months, 2026'], ['Method', 'Sensors on the depot tracks, checked remotely']],
      happened: 'Geometry readings came from sensors; crews went trackside only when a reading was out of range.',
      lessons: 'Keep one manual check a week until the crew trusts the readings.',
      confirmed: ['InfraVision AI’s project lead', '14 Oct 2026'], source: 'Depot readings · Sep 2026',
      people: [['maya', 'Maya Laurent', 'Partnerships · InfraVision AI', 'person']] }
  };
  var LIBRARY = ['089', '112', '118', '097', '125', '140', '076'];
  var MINE = ['151', '144'];

  /* ---------- the founders' taxonomy: users never learn it, so plain words lead and the codes stay small ---------- */
  var PHASE = { P1: 'Design', P3: 'Execution', P5: 'Operations' };
  var IMPACT = { V1: 'Carbon', V2: 'Productivity', V3: 'Safety' };
  var TECH = { T1: 'Digital', T2: 'Hardware', T3: 'Offsite', T4: 'Materials' };
  function tax(codes) {
    return '<p class="rx-tax">' + codes.filter(Boolean).map(function (c) {
      return '<span>' + (PHASE[c] || IMPACT[c] || TECH[c]) + '<i>' + c + '</i></span>';
    }).join('') + '</p>';
  }

  /* ---------- use cases: one problem solved one way. Many field proofs sit under each (UC ↔ REX, founders' model).
     n counts every proof in the network, private ones too; rex lists the ones this member can open.
     lv: how many are Gold, Silver, Self-declared, Qualitative ---------- */
  var CASES = {
    '1057': { title: 'Drone volume tracking on earthworks', phase: 'P3', impact: 'V2', tech: 'T2', n: 9, lv: [3, 4, 2, 0], typical: '<2%', unit: 'volume error against the survey', rex: ['112'], cos: ['geotrack'] },
    '1042': { title: 'Earthworks deformation monitoring', phase: 'P3', impact: 'V2', tech: 'T2', n: 6, lv: [1, 3, 1, 1], mixed: 1, typical: '38–42%', unit: 'less survey time per km', rex: ['089', '140'], cos: ['geotrack'] },
    '0988': { title: 'Safety training for rail crews', phase: 'P3', impact: 'V3', tech: '', n: 5, lv: [0, 4, 1, 0], typical: '0', unit: 'lost-time incidents during the work', rex: ['097'], cos: ['andes'] },
    '1131': { title: 'Predictive maintenance for track machines', phase: 'P5', impact: 'V2', tech: 'T1', n: 5, lv: [1, 2, 2, 0], typical: '20–30%', unit: 'fewer breakdowns', rex: [], cos: [] },
    '1103': { title: 'Settlement early warning on embankments', phase: 'P5', impact: 'V3', tech: 'T1', n: 4, lv: [0, 2, 2, 0], typical: '3–9 days', unit: 'of warning before movement', rex: ['118', '076'], cos: ['infravision'] },
    '0911': { title: 'Low-carbon concrete mix design', phase: 'P1', impact: 'V1', tech: 'T4', n: 4, lv: [1, 2, 1, 0], typical: '25–35%', unit: 'less embodied carbon', rex: [], cos: [] },
    '1120': { title: 'Recycled ballast and aggregates', phase: 'P3', impact: 'V1', tech: 'T4', n: 3, lv: [0, 1, 2, 0], typical: '30–40%', unit: 'virgin ballast avoided', rex: ['125'], cos: [] },
    '1077': { title: 'Energy monitoring at depots', phase: 'P5', impact: 'V1', tech: 'T1', n: 3, lv: [0, 2, 1, 0], typical: '12–18%', unit: 'less energy used', rex: [], cos: [] },
    '1015': { title: 'Clash detection on rail interfaces', phase: 'P1', impact: 'V2', tech: 'T1', n: 2, lv: [0, 1, 1, 0], typical: '60+', unit: 'clashes caught before site', rex: [], cos: [] },
    '0950': { title: 'Designing for safe maintenance access', phase: 'P1', impact: 'V3', tech: 'T1', n: 2, lv: [0, 1, 0, 1], typical: '−50%', unit: 'trackside hours planned out', rex: [], cos: [] }
  };
  /* which use case each record belongs to, and its technology family */
  [['089', '1042', 'T2'], ['140', '1042', 'T2'], ['112', '1057', 'T2'], ['151', '1057', 'T2'], ['118', '1103', 'T1'], ['076', '1103', 'T1'], ['097', '0988', ''], ['125', '1120', 'T4'], ['144', '', 'T1']]
    .forEach(function (l) { REX[l[0]].uc = l[1]; REX[l[0]].tech = l[2]; });

  /* the coverage map: every field proof in the network by lifecycle phase and impact (founders' demo counts) */
  var MAP = { P1: [12, 18, 4], P3: [34, 42, 21], P5: [9, 15, 8] };   /* Carbon, Productivity, Safety */
  var IMPACTS = ['V1', 'V2', 'V3'];

  /* search by problem returns knowledge, then capability, then connection (founders: REX, webinars, companies, experts) */
  var COS = {
    geotrack: ['rail-site', 'GeoTrack Systems', 'Drone survey and monitoring · 4 field proofs', 'company', 'drone survey earthworks monitoring volume deformation rail'],
    infravision: ['rail-machinery', 'InfraVision AI', 'Sensors with AI alerts · 2 field proofs', 'company', 'settlement alerts ai sensors embankment track geometry'],
    andes: ['rail-workers', 'Andes Geotecnia', 'Geotechnics and site safety · 1 field proof', 'company', 'safety training geotechnical slope crew']
  };
  var EXPERTS = [
    ['surveyor', 'Diego Ramos', 'Deployment lead · GeoTrack Systems', 'diego', 'drone survey earthworks volume deformation monitoring'],
    ['maya', 'Maya Laurent', 'Partnerships · InfraVision AI', 'maya', 'settlement alerts ai sensors embankment']
  ];
  var WEBINARS = [
    ['rail-machinery', 'What 4 rail projects taught us about settlement alerts', 'InfraVision AI · 32 min', 'settlement alerts embankment sensors'],
    ['earth-golden', 'Drone surveys the client accepts', 'GeoTrack Systems · 24 min', 'drone survey volume earthworks'],
    ['rail-telehandler', 'Recycled ballast: the numbers', 'Open session · 18 min', 'recycled ballast carbon aggregates']
  ];
  var TRY = ['settlement', 'drone survey', 'safety training', 'recycled ballast'];

  var S = Proto.state.rex || (Proto.state.rex = { id: '089', confirmed: false, made: [] });
  /* once John confirms Maya's result, it is Silver */
  function rec(id) {
    var r = REX[id] || S.made.filter(function (m) { return m.id === id; })[0];
    if (id === '118' && S.confirmed) r = Object.assign({}, r, { level: 'silver', status: 'published', confirmed: ['MetroBuild (you)', 'today'] });
    return r;
  }

  /* ---------- the chain: who has vouched so far (replaces Figma's nine state cards with one line) ---------- */
  function stepsOf(r) {
    var drafted = 'done', conf = r.level === 'silver' || r.level === 'gold' ? 'done' : (r.status === 'waiting' || r.status === 'asked') ? 'now' : '',
      audit = r.level === 'gold' ? 'done' : r.status === 'audit' ? 'now' : '';
    return [['Drafted', drafted], ['Confirmed', conf], ['Audited', audit]];
  }
  function statusLine(r) {
    if (r.level === 'qual') return 'Described by the provider, no figures. A mixed result, published as it is.';
    if (r.status === 'waiting') return 'Waiting for ' + r.waitFor + ' to confirm · sent ' + r.sent;
    if (r.status === 'asked') return S.confirmed ? '' : 'Waiting for you to confirm';
    if (r.status === 'audit') return 'Audit in progress · ' + r.auditBy + ' is checking the source';
    if (r.level === 'gold') return 'Signed by ' + r.audit[0] + ' · ' + r.audit[1];
    if (r.level === 'silver') return 'Confirmed by ' + r.confirmed[0].replace(/^The /, 'the ') + ' · ' + r.confirmed[1];
    return 'The provider’s own figures. Not confirmed by the client yet.';
  }
  function chain(r) {
    if (r.level === 'qual') return '<p class="rx-status">' + statusLine(r) + '</p>';
    return '<ol class="rx-chain" aria-label="Who has vouched for it">' + stepsOf(r).map(function (s) {
      return '<li class="' + s[1] + '"><i aria-hidden="true"></i><span>' + s[0] + '</span></li>';
    }).join('') + '</ol>' + '<p class="rx-status">' + statusLine(r) + '</p>';
  }

  /* ---------- the 3-second card (R3: the number leads, the photo is a small witness; R4: no match %) ---------- */
  function card(id) {
    var r = rec(id);
    return '<button class="rx-card' + (r.mixed ? ' rx-mixed' : '') + '" type="button" data-rex="' + id + '" data-go="rex-detail" data-impact="' + r.impact + '"' +
        ' data-text="' + esc((r.title + ' ' + r.unit + ' ' + r.by + ' ' + r.place).toLowerCase()) + '"' + (r.fits ? ' data-fits' : '') + '>' +
      '<span class="rx-card-top">' + seal(r.level) + '<span class="label rx-id">REX-2026-' + id + '</span></span>' +
      '<span class="rx-card-fig"><span class="rx-fig-text"><span class="disp rx-num">' + esc(r.num) + '</span><span class="rx-unit">' + esc(r.unit) + '</span></span>' +
        '<span class="thumb rx-witness">' + img(r.photo, '') + '</span></span>' +
      '<span class="rx-card-title">' + esc(r.title) + '</span>' +
      '<span class="cap">' + esc(r.by) + ' · ' + esc(r.when) + '</span>' +
      '<span class="rx-card-foot"><span class="label">' + r.impact + (r.mixed ? ' · Mixed result' : '') + '</span>' +
        (r.fits ? '<span class="rx-fit">Fits your need</span>' : '<span></span>') + icon('arrow') + '</span>' +
    '</button>';
  }
  /* yours: the same record, with the chain and the next step under it */
  function mineCard(id) {
    var r = rec(id), next = r.status === 'waiting' ? 'Remind ' + r.waitFor.split(' ')[0] : r.status === 'audit' ? 'See the audit' : '';
    return '<div class="rx-mine">' +
      '<a class="rx-mine-head" href="#/rex-detail" data-rex="' + id + '" data-go="rex-detail">' +
        '<span class="rx-mine-num"><span class="disp">' + esc(r.num) + '</span><span class="cap">' + esc(r.unit) + '</span></span>' +
        '<span class="rx-card-title">' + esc(r.title) + '</span>' + icon('chevron') + '</a>' +
      chain(r) +
      (next ? '<button class="go rx-next" type="button" data-remind="' + esc(r.waitFor || r.auditBy) + '">' + next + '</button>' : '') +
    '</div>';
  }

  /* ---------- the pieces of the library ---------- */
  var LV = ['gold', 'silver', 'self', 'qual'], LV_NAME = ['Gold', 'Silver', 'Self-declared', 'Qualitative'];
  function levelBar(lv) {
    return '<span class="rx-lv" aria-hidden="true">' + lv.map(function (n, i) { return n ? '<i class="rx-lv-' + LV[i] + '" style="flex:' + n + '"></i>' : ''; }).join('') + '</span>';
  }
  /* a use case: what it solves, the typical result, how many proofs and how sure */
  function ucCard(code) {
    var u = CASES[code];
    return '<button class="rx-uc" type="button" data-uc="' + code + '" data-go="rex-usecase" data-cell="' + u.phase + '-' + u.impact + '">' +
      '<span class="label rx-id">UC-' + code + ' · ' + PHASE[u.phase] + ' · ' + IMPACT[u.impact] + '</span>' +
      '<span class="rx-uc-title">' + esc(u.title) + '</span>' +
      '<span class="rx-uc-fig"><span class="disp">' + esc(u.typical) + '</span><span class="cap">' + esc(u.unit) + '</span></span>' +
      '<span class="rx-uc-foot">' + levelBar(u.lv) + '<span class="cap">' + u.n + ' field proofs</span>' + icon('arrow') + '</span>' +
    '</button>';
  }
  function row(p, logo, attrs) {
    return '<button class="ev-person" type="button" ' + attrs + '><span class="' + (logo ? 'thumb rx-logo' : 'avatar') + '">' + img(p[0], logo ? '' : p[1]) + '</span>' +
      '<span class="ev-what"><span class="ev-title">' + esc(p[1]) + '</span><span class="cap">' + esc(p[2]) + '</span></span>' + icon('chevron') + '</button>';
  }
  var CO_KEY = { 'GeoTrack Systems': 'geotrack', 'InfraVision AI': 'infravision', 'Andes Geotecnia': 'andes' };
  function company(c) { return row(c, true, 'data-go="company" data-company="' + CO_KEY[c[1]] + '"'); }
  function expert(p) { return row(p, false, 'data-go="person" data-person="' + p[3] + '"'); }
  function webinar(w) { return row(w, true, 'data-webinar'); }
  function hit(text, html) { return '<div class="rx-hit" data-text="' + esc(text.toLowerCase()) + '">' + html + '</div>'; }
  function group(title, items, rows) { return '<section class="rx-group">' + sub(title) + '<div class="rx-group-list' + (rows ? ' ev-list' : '') + '">' + items.join('') + '</div></section>'; }
  /* the coverage map: phases down, impacts across; the darker the square, the more proof */
  function coverage() {
    return '<div class="rx-map" role="group" aria-label="Field proof by project phase and impact">' +
      '<span></span>' + IMPACTS.map(function (v) { return '<span class="label rx-map-col">' + IMPACT[v] + '</span>'; }).join('') +
      Object.keys(MAP).map(function (p) {
        return '<span class="label rx-map-row">' + PHASE[p] + '</span>' + MAP[p].map(function (n, i) {
          var v = IMPACTS[i];
          return '<button class="rx-cell' + (n >= 27 ? ' hi' : '') + '" type="button" data-map="' + p + '-' + v + '" aria-pressed="false" style="--rx-heat:' + Math.round(8 + 72 * n / 42) + '%"' +
            ' aria-label="' + PHASE[p] + ', ' + IMPACT[v] + ': ' + n + ' field proofs"><span class="disp">' + n + '</span></button>';
        }).join('');
      }).join('') + '</div>';
  }
  function mineSummary(ids) {
    var w = 0, a = 0;
    ids.forEach(function (id) { var r = rec(id); if (r.status === 'waiting') w++; if (r.status === 'audit') a++; });
    return [w ? w + ' waiting to confirm' : '', a ? a + ' in audit' : ''].filter(Boolean).join(' · ') || 'All confirmed';
  }
  function mineIds() { return S.made.map(function (m) { return m.id; }).concat(MINE); }
  /* remembers which record or use case a tap means, for the screen it opens */
  function pick(e) {
    var t;
    if ((t = e.target.closest('[data-rex]'))) S.id = t.getAttribute('data-rex');
    if ((t = e.target.closest('[data-uc]'))) S.uc = t.getAttribute('data-uc');
    if (e.target.closest('[data-webinar]')) Proto.toast('Recordings play here in the full app.');
  }

  /* ---------- rex: the Knowledge library (founders' "REX & Webinars"; brain/14-rex-plan.md 7.3) ----------
     1. For you: a result someone asked you to confirm, and your own proof.
     2. Search by problem: field proof, use cases, webinars, companies, experts in one answer.
     3. The coverage map: where the proof is, by phase and impact. A square filters the use cases.
     4. Use cases: the typical result and how sure we are.  5. Latest field proof.  6. Webinars. */
  Proto.screen('rex', {
    tab: 'rex',
    render: function () {
      var ask = rec('118'), wait = !S.confirmed && !S.corrected, mine = mineIds();
      var ucs = Object.keys(CASES).sort(function (a, b) { return CASES[b].n - CASES[a].n; });
      return page('rx-home',
        Proto.header({}) +
        '<h1 class="disp loud">Proof from<br>the field.</h1>' +
        '<p class="rx-intro">What worked on real sites, in numbers, and who did it. Start with your problem.</p>' +

        '<label class="rx-search">' + icon('search') +
          '<input type="search" aria-label="Search by problem" placeholder="What problem? e.g. settlement" autocomplete="off"></label>' +
        '<div class="chips rx-chips" role="group" aria-label="Try">' + TRY.map(function (q) {
          return '<button class="chip" type="button" data-q="' + q + '" aria-pressed="false">' + q + '</button>';
        }).join('') + '</div>' +

        /* search mode: one answer across everything */
        '<div class="rx-results" hidden aria-live="polite">' +
          '<p class="label rx-count"><span data-count>0</span> results</p>' +
          group('Field proof', LIBRARY.map(function (id) {
            var r = rec(id); return hit(r.title + ' ' + r.unit + ' ' + r.by + ' ' + r.place + ' ' + r.impact + ' ' + (r.uc ? CASES[r.uc].title : ''), card(id));
          })) +
          group('Use cases', ucs.map(function (c) { var u = CASES[c]; return hit(u.title + ' ' + u.unit + ' ' + PHASE[u.phase] + ' ' + IMPACT[u.impact], ucCard(c)); })) +
          group('Webinars', WEBINARS.map(function (w) { return hit(w[1] + ' ' + w[3], webinar(w)); }), true) +
          group('Companies', Object.keys(COS).map(function (k) { return hit(COS[k][1] + ' ' + COS[k][4], company(COS[k])); }), true) +
          group('Experts', EXPERTS.map(function (p) { return hit(p[1] + ' ' + p[4], expert(p)); }), true) +
          '<div class="rx-none" hidden><p class="cap">No one has posted proof for that yet. Post it as a need and we find who has done it.</p>' +
            '<button class="btn btn-secondary" type="button" data-go="create-need">Post it as a need' + icon('arrow') + '</button></div>' +
        '</div>' +

        '<div class="rx-browse">' +
          sub('For you', wait ? '<button class="move-do rx-add" type="button" data-go="create-proof">' + icon('plus') + 'Add proof</button>' : '') +
          (wait ? '<a class="move main rx-ask" href="#/rex-confirm" data-go="rex-confirm">' +
            '<span class="move-head"><span class="avatar move-face">' + img(ask.askFrom[0], '') + '</span><span class="label move-when">Waiting 4 h</span></span>' +
            '<span class="move-text"><h3>' + ask.askFrom[1] + ' asks you to confirm a result</h3><span class="meta">' + ask.title + '</span></span>' +
            '<span class="move-act">Review the result' + icon('arrow') + '</span></a>' : '') +
          '<a class="rx-yours" href="#/rex-mine" data-go="rex-mine"><span class="disp">' + mine.length + '</span>' +
            '<span class="rx-yours-text"><b>Your field proof</b><span class="cap">' + mineSummary(mine) + '</span></span>' + icon('chevron') + '</a>' +
          (wait ? '' : '<div class="er-actions rx-cta rx-add-main"><button class="btn btn-primary" type="button" data-go="create-proof">Add field proof' + icon('arrow') + '</button></div>') +

          sub('Where the proof is') +
          '<p class="cap rx-map-note">Every field proof in the network, by project phase and what improved. Tap a square.</p>' +
          coverage() +

          sub('Use cases', '<button class="go rx-clear" type="button" data-clear hidden>Show all</button>') +
          '<p class="cap rx-uc-note" data-uc-note>The most proven first.</p>' +
          '<div class="rx-ucs">' + ucs.map(function (c, i) { return ucCard(c).replace('<button', '<button' + (i < 4 ? '' : ' hidden')); }).join('') + '</div>' +

          sub('Latest field proof', '<a href="#/rex-all" data-go="rex-all">See all ' + LIBRARY.length + '</a>') +
          '<div class="rx-list">' + LIBRARY.slice(0, 3).map(card).join('') + '</div>' +

          sub('Webinars') +
          '<div class="ev-list">' + WEBINARS.map(webinar).join('') + '</div>' +
        '</div>'
      );
    },
    mount: function (root) {
      var input = root.querySelector('.rx-search input'), browse = root.querySelector('.rx-browse'), results = root.querySelector('.rx-results');
      var ucs = root.querySelectorAll('.rx-ucs .rx-uc'), note = root.querySelector('[data-uc-note]'), clear = root.querySelector('[data-clear]');
      function search() {
        var words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean), total = 0;
        browse.hidden = !!words.length; results.hidden = !words.length;
        root.querySelectorAll('[data-q]').forEach(function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-q') === input.value.trim().toLowerCase())); });
        if (!words.length) return;
        root.querySelectorAll('.rx-group').forEach(function (g) {
          var shown = 0;
          g.querySelectorAll('.rx-hit').forEach(function (h) {
            var t = h.getAttribute('data-text'), on = words.every(function (w) { return t.indexOf(w) > -1; });
            h.hidden = !on; if (on) shown++;
          });
          g.hidden = !shown; total += shown;
        });
        root.querySelector('[data-count]').textContent = total;
        root.querySelector('.rx-none').hidden = total > 0;
      }
      function cell(key) {
        root.querySelectorAll('[data-map]').forEach(function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-map') === key)); });
        clear.hidden = !key;
        var n = 0;
        ucs.forEach(function (u, i) { var on = key ? u.getAttribute('data-cell') === key : i < 4; u.hidden = !on; if (on && key) n++; });
        if (!key) { note.textContent = 'The most proven first.'; return; }
        var pv = key.split('-'), all = MAP[pv[0]][IMPACTS.indexOf(pv[1])];
        note.textContent = PHASE[pv[0]] + ' · ' + IMPACT[pv[1]] + ': ' + all + ' field proofs in ' + n + ' use case' + (n === 1 ? '' : 's') + ' you can open.';
        note.scrollIntoView({ block: 'start', behavior: 'smooth' });
      }
      input.addEventListener('input', search);
      root.addEventListener('click', function (e) {
        var t;
        pick(e);
        if ((t = e.target.closest('[data-q]'))) { input.value = t.getAttribute('data-q'); search(); }
        if ((t = e.target.closest('[data-map]'))) cell(t.getAttribute('aria-pressed') === 'true' ? '' : t.getAttribute('data-map'));
        if (e.target.closest('[data-clear]')) cell('');
      });
    }
  });

  /* ---------- rex-usecase: what all the proof under one use case tells us ---------- */
  Proto.screen('rex-usecase', {
    tab: 'rex',
    render: function () {
      var code = CASES[S.uc] ? S.uc : '1042', u = CASES[code], open = u.rex, closed = u.n - open.length;
      var cos = u.cos.map(function (k) { return COS[k]; });
      return page('rx-ucp',
        Proto.header({ back: true, title: 'Use case' }) +
        '<p class="label rx-id rx-ucp-code">UC-' + code + '</p>' +
        '<h1 class="rx-d-title rx-ucp-title">' + esc(u.title) + '</h1>' +
        tax([u.phase, u.tech, u.impact]) +
        '<div class="rx-synth">' +
          '<p class="label">Typical result</p>' +
          '<p class="disp rx-d-num">' + esc(u.typical) + '</p><p class="rx-d-unit">' + esc(u.unit) + '</p>' +
          levelBar(u.lv) +
          '<ul class="rx-lv-key">' + u.lv.map(function (n, i) { return n ? '<li><i class="rx-lv-' + LV[i] + '"></i>' + n + ' ' + LV_NAME[i] + '</li>' : ''; }).join('') + '</ul>' +
          '<p class="cap">Across ' + u.n + ' field proofs' + (u.mixed ? '. ' + u.mixed + ' had a mixed result and is published as it is' : '') + '.</p>' +
        '</div>' +
        sub('Field proof you can open') +
        '<p class="cap rx-uc-note">' + (open.length ? 'Showing ' + open.length + ' of ' + u.n + '.' + (closed ? ' The other ' + closed + ' are private to their members.' : '')
          : 'All ' + u.n + ' are private to their members. Post a need and we ask who has done it.') + '</p>' +
        (open.length ? '<div class="rx-list">' + open.map(card).join('') + '</div>' : '') +
        (cos.length ? sub('Who has done it') + '<div class="ev-list">' + cos.map(company).join('') + '</div>' : '') +
        '<div class="er-actions rx-cta">' + (cos.length
          ? '<button class="btn btn-primary" type="button" data-go="request-intro">Ask for an introduction' + icon('arrow') + '</button>'
          : '<button class="btn btn-primary" type="button" data-go="create-need">Post a need like this' + icon('arrow') + '</button>') + '</div>' +
        '<button class="go rx-similar" type="button" data-go="create-proof">Add your own proof here</button>' +
        '<p class="cap rx-cta-note">The full write-up of what all ' + u.n + ' projects teach comes with a team plan.</p>'
      );
    },
    mount: function (root) { root.addEventListener('click', pick); }
  });

  /* ---------- rex-all: every field proof you can open, by problem and impact ---------- */
  var FILTERS = [['all', 'All'], ['fits', 'Fits your need'], ['Productivity', 'Productivity'], ['Safety', 'Safety'], ['Carbon', 'Carbon']];
  Proto.screen('rex-all', {
    tab: 'rex',
    render: function () {
      return page('rx-all',
        Proto.header({ back: true, title: 'All field proof' }) +
        '<label class="rx-search">' + icon('search') +
          '<input type="search" aria-label="Search proof by problem" placeholder="What problem? e.g. settlement" autocomplete="off"></label>' +
        '<div class="chips rx-chips" role="group" aria-label="Show">' + FILTERS.map(function (c, i) {
          return '<button class="chip" type="button" data-filter="' + c[0] + '" aria-pressed="' + (i === 0) + '">' + c[1] + '</button>';
        }).join('') + '</div>' +
        '<p class="label rx-count" aria-live="polite"><span data-count>' + LIBRARY.length + '</span> results</p>' +
        '<div class="rx-list">' + LIBRARY.map(card).join('') + '</div>' +
        '<p class="cap rx-empty" hidden>No proof for that yet. Post it as a need and we find who has done it.</p>'
      );
    },
    mount: function (root) {
      var filter = 'all', input = root.querySelector('.rx-search input');
      function apply() {
        var q = input.value.trim().toLowerCase(), shown = 0;
        root.querySelectorAll('.rx-list .rx-card').forEach(function (el) {
          var on = (filter === 'all' || (filter === 'fits' ? el.hasAttribute('data-fits') : el.getAttribute('data-impact') === filter)) &&
            (!q || el.getAttribute('data-text').indexOf(q) > -1);
          el.hidden = !on; if (on) shown++;
        });
        root.querySelector('[data-count]').textContent = shown;
        root.querySelector('.rx-empty').hidden = shown > 0;
      }
      input.addEventListener('input', apply);
      root.addEventListener('click', function (e) {
        var t;
        pick(e);
        if ((t = e.target.closest('[data-filter]'))) {
          filter = t.getAttribute('data-filter');
          root.querySelectorAll('[data-filter]').forEach(function (c) { c.setAttribute('aria-pressed', String(c === t)); });
          apply();
        }
      });
    }
  });

  /* ---------- rex-mine: your own proof, and where each one is on the chain ---------- */
  Proto.screen('rex-mine', {
    tab: 'rex',
    render: function () {
      var mine = mineIds();
      return page('rx-minep',
        Proto.header({ back: true, title: 'Your field proof' }) +
        '<p class="rx-intro">Each one turns Silver when the client confirms it, and Gold when an auditor signs it.</p>' +
        '<div class="rx-mines">' + mine.map(mineCard).join('') + '</div>' +
        '<div class="er-actions rx-cta"><button class="btn btn-primary" type="button" data-go="create-proof">Add field proof' + icon('arrow') + '</button></div>'
      );
    },
    mount: function (root) {
      root.addEventListener('click', function (e) {
        var t;
        pick(e);
        if ((t = e.target.closest('[data-remind]'))) Proto.toast(/audit/i.test(t.textContent) ? 'The audit usually takes 5 working days. You get a notice when it is signed.' : 'Reminder sent to ' + t.getAttribute('data-remind') + '.');
      });
    }
  });

  /* ---------- rex-detail: one record, led by its number ---------- */
  Proto.screen('rex-detail', {
    tab: 'rex',
    render: function () {
      var r = rec(S.id) || rec('089'), id = rec(S.id) ? S.id : '089';
      var ba = r.before ? '<div class="rx-ba" aria-label="Before and after"><span><span class="label">' + r.before[0] + '</span><b>' + esc(r.before[1]) + '</b></span>' +
        '<i aria-hidden="true"></i><span><span class="label">' + r.after[0] + '</span><b>' + esc(r.after[1]) + '</b></span></div>' : '';
      var who = r.people[0], u = CASES[r.uc];
      var act = r.status === 'asked' && !S.confirmed ? '<button class="btn btn-primary" type="button" data-go="rex-confirm">Review and confirm' + icon('arrow') + '</button>'
        : r.mine ? (r.status === 'waiting' ? '<button class="btn btn-primary" type="button" data-remind="' + esc(r.waitFor) + '">Remind ' + r.waitFor.split(' ')[0] + icon('arrow') + '</button>'
          : '<button class="btn btn-primary" type="button" data-go="create-proof">Add another proof' + icon('arrow') + '</button>')
        : who ? '<button class="btn btn-primary" type="button" data-go="request-intro">Ask for an introduction' + icon('arrow') + '</button>'
        : '<button class="btn btn-primary" type="button" data-go="create-need">Post a need like this' + icon('arrow') + '</button>';   /* every dead end leads somewhere */
      return page('rx-detail',
        Proto.header({ back: true, title: 'Field proof' }) +
        '<div class="rx-d-top">' + seal(r.level) + '<span class="label rx-id">REX-2026-' + id + '</span></div>' +
        '<p class="disp rx-d-num">' + esc(r.num) + '</p><p class="rx-d-unit">' + esc(r.unit) + '</p>' +
        ba +
        '<h1 class="rx-d-title">' + esc(r.title) + '</h1>' +
        '<p class="cap">' + esc(r.by) + ' · ' + esc(r.when) + '</p>' +
        (u ? tax([u.phase, r.tech, u.impact]) : '') +
        '<div class="rx-d-chain">' + chain(r) + '</div>' +

        (r.figs.length ? '<ul class="rx-figures">' + r.figs.map(function (f) { return '<li><span class="disp">' + esc(f[0]) + '</span><span class="cap">' + esc(f[1]) + '</span></li>'; }).join('') + '</ul>' : '') +

        sub('The project') +
        '<dl class="er-facts">' + r.facts.map(function (f) { return '<div' + (f[0] === 'Method' ? ' class="wide"' : '') + '><dt class="label">' + f[0] + '</dt><dd class="data">' + esc(f[1]) + '</dd></div>'; }).join('') + '</dl>' +
        '<figure class="rx-d-photo">' + img(r.photo, r.alt) + '</figure>' +

        sub('What happened') + '<p class="er-text">' + esc(r.happened) + '</p>' +
        sub('Lessons learned') + '<p class="er-text">' + esc(r.lessons) + '</p>' +

        sub('How it was confirmed') +
        '<dl class="rx-proofs">' +
          '<div><dt class="label">Source</dt><dd>' + icon('file-check') + esc(r.source) + '</dd></div>' +
          (r.confirmed ? '<div><dt class="label">Client</dt><dd>' + icon('check') + esc(r.confirmed[0]) + ', ' + esc(r.confirmed[1]) + '</dd></div>' : '') +
          (r.audit ? '<div><dt class="label">Auditor</dt><dd>' + icon('check') + esc(r.audit[0]) + ', ' + esc(r.audit[1]) + '</dd></div>' : '') +
          (!r.confirmed && r.level !== 'qual' ? '<div><dt class="label">Client</dt><dd class="rx-not">Not confirmed yet</dd></div>' : '') +
        '</dl>' +

        (u ? sub('More like this') + '<a class="rx-uc-link" href="#/rex-usecase" data-uc="' + r.uc + '" data-go="rex-usecase">' +
          '<span class="ev-what"><span class="label rx-id">Part of UC-' + r.uc + '</span><span class="ev-title">' + esc(u.title) + '</span>' +
          '<span class="cap">' + u.n + ' field proofs · typical ' + esc(u.typical) + ' ' + esc(u.unit) + '</span></span>' + icon('chevron') + '</a>' : '') +

        (r.people.length ? sub('People you can talk to') + '<div class="ev-list">' + r.people.map(function (p) {
          var key = p[3] === 'company' ? ' data-company="' + (CO_KEY[p[1]] || CO_KEY[r.by.replace(/^MetroBuild with /, '')] || 'geotrack') + '"' : ' data-person="' + { 'Maya Laurent': 'maya', 'Diego Ramos': 'diego', 'Sofia Marin': 'sofia' }[p[1]] + '"';
          return '<button class="ev-person" type="button" data-go="' + p[3] + '"' + key + '><span class="' + (p[4] ? 'thumb rx-logo' : 'avatar') + '">' + img(p[0], p[1]) + '</span>' +
            '<span class="ev-what"><span class="ev-title">' + p[1] + '</span><span class="cap">' + p[2] + '</span></span>' + icon('chevron') + '</button>';
        }).join('') + '</div>' : '') +

        (act ? '<div class="er-actions rx-cta">' + act + '</div>' : '') +
        (!r.mine && r.level !== 'qual' ? '<button class="go rx-similar" type="button" data-similar>Start a similar pilot</button>' : '') +
        (r.fits ? '<p class="cap rx-cta-note">Fits your need: Smarter railway monitoring.</p>' : '')
      );
    },
    mount: function (root) {
      root.addEventListener('click', function (e) {
        var t;
        pick(e);
        if ((t = e.target.closest('[data-remind]'))) Proto.toast('Reminder sent to ' + t.getAttribute('data-remind') + '.');
        if (e.target.closest('[data-similar]')) {
          var r = rec(S.id), p = r.people.filter(function (x) { return x[3] === 'person'; })[0];
          Proto.outcome.start({ rex: S.id, contact: p ? p[1] : r.by, first: p ? p[1].split(' ')[0] : r.by.split(' ')[0], company: r.by });
        }
      });
    }
  });

  /* ---------- rex-confirm: the client's one-tap confirmation (R6) ----------
     Under 20 seconds, no typing: who asks, the claim and its source, two checks, Confirm. Then the moment it turns Silver */
  Proto.screen('rex-confirm', {
    tab: 'rex',
    render: function () {
      var r = rec('118'), from = r.askFrom;
      if (S.confirmed) return page('rx-confirm rx-done',
        Proto.header({ back: true, title: 'Confirm a result' }) +
        '<div class="rx-c-seal">' + seal('silver') + '</div>' +
        '<h1 class="disp rx-c-q">Confirmed.<br>It is Silver now.</h1>' +
        '<p class="rx-intro">' + from[1] + '’s result now shows as client-confirmed. MetroBuild appears on it as the client. We told ' + from[1].split(' ')[0] + '.</p>' +
        '<div class="rx-d-chain">' + chain(r) + '</div>' +
        '<div class="er-actions rx-cta"><button class="btn btn-primary" type="button" data-rex="118" data-go="rex-detail">See the proof' + icon('arrow') + '</button></div>' +
        '<button class="go rx-similar" type="button" data-go="rex">Back to REX</button>');
      return page('rx-confirm',
        Proto.header({ back: true, title: 'Confirm a result' }) +
        '<div class="rx-c-from"><span class="avatar">' + img(from[0], from[1]) + '</span><p><b>' + from[1] + '</b> from ' + from[2] + ' asks you to confirm this result. You were the client.</p></div>' +
        '<div class="rx-claim">' +
          '<div class="rx-card-top">' + seal('self') + '<span class="label rx-id">REX-2026-118</span></div>' +
          '<p class="disp rx-d-num">' + r.num + '</p><p class="rx-d-unit">' + r.unit + '</p>' +
          '<div class="rx-ba"><span><span class="label">' + r.before[0] + '</span><b>' + r.before[1] + '</b></span><i aria-hidden="true"></i><span><span class="label">' + r.after[0] + '</span><b>' + r.after[1] + '</b></span></div>' +
          '<p class="rx-card-title">' + r.title + '</p>' +
          '<p class="cap">' + r.when + ' · ' + r.place + '</p>' +
          '<p class="rx-src">' + icon('file-check') + 'Source: ' + r.source + '</p>' +
        '</div>' +
        '<div class="rx-checks" role="group" aria-label="Before you confirm">' +
          '<button class="rx-check" type="button" aria-pressed="false" data-check><i aria-hidden="true">' + icon('check') + '</i>We took part in this project</button>' +
          '<button class="rx-check" type="button" aria-pressed="false" data-check><i aria-hidden="true">' + icon('check') + '</i>These figures are right</button>' +
        '</div>' +
        '<div class="rx-fix" hidden><p class="label">What is wrong?</p><div class="chips">' +
          ['The figures', 'The dates', 'We did not take part'].map(function (w) { return '<button class="chip" type="button" data-wrong aria-pressed="false">' + w + '</button>'; }).join('') +
        '</div></div>' +
        '<div class="er-actions rx-cta"><button class="btn btn-primary" type="button" data-confirm disabled>Confirm' + icon('arrow') + '</button></div>' +
        '<button class="go rx-similar" type="button" data-wrongopen>Something is wrong</button>' +
        '<p class="cap rx-cta-note">Your name shows on it only after you confirm. Nothing else of yours is shared.</p>');
    },
    mount: function (root) {
      var go = root.querySelector('[data-confirm]'), fixing = false;
      function ready() {
        if (fixing) { go.disabled = !root.querySelector('[data-wrong][aria-pressed="true"]'); return; }
        go.disabled = root.querySelectorAll('[data-check][aria-pressed="true"]').length < 2;
      }
      root.addEventListener('click', function (e) {
        var t;
        if ((t = e.target.closest('[data-rex]'))) S.id = t.getAttribute('data-rex');
        if ((t = e.target.closest('[data-check]'))) { t.setAttribute('aria-pressed', String(t.getAttribute('aria-pressed') !== 'true')); ready(); return; }
        if ((t = e.target.closest('[data-wrong]'))) { root.querySelectorAll('[data-wrong]').forEach(function (c) { c.setAttribute('aria-pressed', String(c === t)); }); ready(); return; }
        if ((t = e.target.closest('[data-wrongopen]'))) {
          fixing = !fixing;
          root.querySelector('.rx-checks').hidden = fixing;
          root.querySelector('.rx-fix').hidden = !fixing;
          go.firstChild.textContent = fixing ? 'Send the correction' : 'Confirm';
          t.textContent = fixing ? 'Everything is right' : 'Something is wrong';
          ready(); return;
        }
        if (e.target.closest('[data-confirm]') && !go.disabled) {
          if (fixing) { S.corrected = true; Proto.toast('Sent to Maya. The result stays a private draft until she fixes it.'); Proto.go('rex'); return; }
          S.confirmed = true; Proto.go('rex-confirmed');
        }
      });
    }
  });

  /* the moment after confirming: its own address, so the shell draws it fresh */
  Proto.screen('rex-confirmed', { tab: 'rex', render: function () { return Proto.screens['rex-confirm'].render(); }, mount: function (r) { return Proto.screens['rex-confirm'].mount(r); } });

  /* any screen can open a record or a use case: the tap says which */
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var t = e.target.closest('[data-rex]'); if (t) S.id = t.getAttribute('data-rex');
    t = e.target.closest('[data-uc]'); if (t) S.uc = t.getAttribute('data-uc');
  }, true);

  /* the + flow adds your new proof here; the seal is shared with matches and search */
  Proto.rex = {
    seal: seal,
    rec: rec,
    cases: CASES,
    add: function (a) {
      var m = ((a.what || '') + ' ' + (a.measure || '')).match(/[−-]?\d+(?:[.,]\d+)?\s?(?:%|×|x|days?|h\b)?/);
      var id = String(160 + S.made.length);
      S.made.unshift({ id: id, level: 'self', status: 'waiting', mine: true, impact: 'Productivity', waitFor: (a.who || 'the client').split(',')[0], sent: 'just now',
        num: m ? m[0].trim() : 'New', unit: a.measure || 'result to confirm', title: a.what || 'Your field proof', by: 'MetroBuild', when: 'Just now', place: a.project || '',
        photo: 'rail-site', alt: '', figs: [], facts: [['Project', a.project || 'Not said'], ['Visible to', a.audience || 'Not said'], ['In return', a.back || 'Not said']],
        happened: a.what || '', lessons: 'Add them when the client has confirmed.', source: a.source || 'Not said', people: [] });
      return id;
    },
    confirmed: function () { return S.confirmed || !!S.corrected; }   /* answered either way: it leaves Home's moves */
  };
})();
