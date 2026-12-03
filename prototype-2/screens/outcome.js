/* ConTech OS prototype: what happens after people meet (Veeraj, 4 Dec 2026). The founders' chain, end to end:
   need → match → introduction → meeting → opportunity → pilot → outcome → REX (brain/02-product.md).
   Screens: meet-request (answer someone who asks to meet), meeting-log (one tap after a meeting: pilot, follow up, not a fit),
   opportunity (the simple pipeline, and a pilot charter drawn from field proof). Pilots are a private-beta feature. Demo data only. */
(function () {
  'use strict';

  function icon(name) { return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }
  function img(name, alt) { return '<img alt="' + (alt || '') + '" src="' + Proto.photo(name) + '">'; }
  function page(cls, html) { return '<div class="app-body er oc ' + cls + '">' + html + '</div>'; }
  function sub(title, link) { return '<div class="sub-head"><h2>' + title + '</h2>' + (link || '') + '</div>'; }
  function who(photo, name, line, attrs) {
    return '<button class="ev-who oc-who" type="button" ' + attrs + '><span class="thumb ev-face">' + img(photo, name) + '</span>' +
      '<span class="ev-what"><span class="ev-title">' + name + '</span><span class="cap">' + line + '</span></span>' + icon('chevron') + '</button>';
  }
  /* a choice row: pressed means picked. Same control as the REX confirm checks */
  function choice(key, title, line) {
    return '<button class="oc-choice" type="button" data-choice="' + key + '" aria-pressed="false"><i aria-hidden="true"></i>' +
      '<span><b>' + title + '</b><span class="cap">' + line + '</span></span></button>';
  }
  function chips(name, list) {
    return '<div class="chips oc-chips" role="group" data-chips="' + name + '">' + list.map(function (c, i) {
      return '<button class="chip" type="button" aria-pressed="' + (i === 0) + '">' + c + '</button>';
    }).join('') + '</div>';
  }
  function pickedChip(root, name) { var c = root.querySelector('[data-chips="' + name + '"] [aria-pressed="true"]'); return c ? c.textContent : ''; }

  var S = Proto.state.outcome || (Proto.state.outcome = { done: {}, opp: null });
  /* Home's moves leave once answered (done means gone) */
  Proto.outcome = {
    done: function (key) { return !!S.done[key]; },
    opp: function () { return S.opp; },
    start: function (o) { o.sent = false; S.opp = o; Proto.go('opportunity'); }   /* REX's "Start a similar pilot" */
  };

  /* ---------- meet-request: Sofia asks to meet. Pick one of her times and accept ---------- */
  var TIMES = ['Thu 10:00', 'Thu 16:30', 'Fri 09:30'];
  Proto.screen('meet-request', {
    tab: null,
    render: function () {
      return page('oc-req',
        Proto.header({ back: true, title: 'Meeting request' }) +
        '<p class="label er-eyebrow er-first">Asks to meet · 3 h ago</p>' +
        who('woman-plan', 'Sofia Marin', 'Field lead · Andes Geotecnia', 'data-go="person" data-person="sofia"') +
        '<blockquote class="oc-quote">“Hi John, I saw your need on railway monitoring. We set alert thresholds for settlement sensors on rail cuttings. Could we talk for 30 minutes this week?”</blockquote>' +
        sub('Why she fits your need') +
        '<ul class="dv-fit oc-fit">' +
          '<li>' + icon('check') + 'Ten years on rail cuttings and embankments.</li>' +
          '<li>' + icon('check') + 'Can set the alert thresholds for your sensors.</li>' +
          '<li class="dv-open">' + icon('alert') + 'Still to confirm: availability before February.</li>' +
        '</ul>' +
        sub('Pick one of her times') +
        '<p class="cap oc-note">Video call · 30 minutes · times in CST</p>' +
        '<div class="chips oc-chips oc-times" role="group" aria-label="Her times">' + TIMES.map(function (t) {
          return '<button class="chip" type="button" data-time aria-pressed="false">' + t + '</button>';
        }).join('') + '</div>' +
        '<div class="er-actions oc-cta"><button class="btn btn-primary" type="button" data-accept disabled>Accept' + icon('arrow') + '</button></div>' +
        '<button class="go oc-quiet" type="button" data-decline>Not now</button>' +
        '<p class="cap oc-foot">She sees only your answer. Your calendar stays private.</p>');
    },
    mount: function (root) {
      var accept = root.querySelector('[data-accept]');
      root.addEventListener('click', function (e) {
        var t;
        if ((t = e.target.closest('[data-time]'))) {
          root.querySelectorAll('[data-time]').forEach(function (c) { c.setAttribute('aria-pressed', String(c === t)); });
          accept.disabled = false; accept.firstChild.textContent = 'Accept ' + t.textContent;
          return;
        }
        if (e.target.closest('[data-accept]') && !accept.disabled) {
          S.done.sofia = true;
          Proto.toast('Booked with Sofia, ' + root.querySelector('[data-time][aria-pressed="true"]').textContent + '. It is in your agenda.');
          Proto.go('home');
        }
        if (e.target.closest('[data-decline]')) { S.done.sofia = true; Proto.toast('Sofia is told you are not free this week.'); Proto.go('home'); }
      });
    }
  });

  /* ---------- meeting-log: one tap after a meeting keeps the need moving and sharpens the matches ---------- */
  var LOG = {
    pilot: { act: 'Plan the pilot', more: '' },
    later: { act: 'Set the reminder', more: '<p class="label">Remind me</p>' + chips('when', ['In 2 weeks', 'In a month', 'After the tender']) },
    no:    { act: 'Close it', more: '<p class="label">What was missing?</p>' + chips('why', ['Price', 'No local team', 'No field proof', 'Timing']) }
  };
  Proto.screen('meeting-log', {
    tab: null,
    render: function () {
      return page('oc-log',
        Proto.header({ back: true, title: 'After the meeting' }) +
        '<p class="label er-eyebrow er-first">Site walk · yesterday, 16:00</p>' +
        who('rail-man', 'Carlos Mendez', 'Site lead · GeoTrack Systems', 'data-go="company" data-company="geotrack"') +
        '<h1 class="disp loud oc-q">How did it go?</h1>' +
        '<p class="rx-intro">One tap. It moves your need on and makes your next matches sharper.</p>' +
        '<div class="oc-choices" role="group" aria-label="How it went">' +
          choice('pilot', 'Plan a pilot', 'Try it on your site, with numbers') +
          choice('later', 'Follow up later', 'Good, but not now') +
          choice('no', 'Not a fit', 'We show you fewer like this') +
        '</div>' +
        '<div class="oc-more" hidden></div>' +
        '<div class="er-actions oc-cta"><button class="btn btn-primary" type="button" data-log disabled>Choose one' + icon('arrow') + '</button></div>' +
        '<p class="cap oc-foot">Only you see this. GeoTrack is told only if you plan a pilot.</p>');
    },
    mount: function (root) {
      var go = root.querySelector('[data-log]'), more = root.querySelector('.oc-more'), picked = '';
      root.addEventListener('click', function (e) {
        var t;
        if ((t = e.target.closest('[data-choice]'))) {
          picked = t.getAttribute('data-choice');
          root.querySelectorAll('[data-choice]').forEach(function (c) { c.setAttribute('aria-pressed', String(c === t)); });
          more.innerHTML = LOG[picked].more; more.hidden = !LOG[picked].more;
          go.disabled = false; go.firstChild.textContent = LOG[picked].act;
          return;
        }
        if ((t = e.target.closest('.oc-chips .chip'))) {
          t.parentNode.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c === t)); });
          return;
        }
        if (e.target.closest('[data-log]') && picked) {
          S.done.log = true;
          if (picked === 'pilot') { S.opp = { rex: '089', contact: 'Carlos Mendez', first: 'Carlos', company: 'GeoTrack Systems', sent: false }; Proto.go('opportunity'); return; }
          Proto.toast(picked === 'later' ? 'We will remind you ' + pickedChip(root, 'when').toLowerCase() + '.' : 'Closed. Your next matches weigh “' + pickedChip(root, 'why').toLowerCase() + '” more.');
          Proto.go('home');
        }
      });
    }
  });

  /* ---------- opportunity: the simple pipeline (open → qualifying → proposal → pilot), and a pilot charter
     drawn from field proof: the target is what a confirmed record already showed. When the pilot ends, it becomes REX ---------- */
  var STAGES = ['Open', 'Qualify', 'Proposal', 'Pilot'];
  Proto.screen('opportunity', {
    tab: null,
    render: function () {
      var o = S.opp || (S.opp = { rex: '089', contact: 'Carlos Mendez', first: 'Carlos', company: 'GeoTrack Systems', sent: false });
      var r = Proto.rex.rec(o.rex), uc = Proto.rex.cases[r.uc], now = o.sent ? 3 : 2;
      var title = (uc ? uc.title : r.title.split(',')[0]) + ' pilot';
      return page('oc-opp',
        Proto.header({ back: true, title: 'Opportunity' }) +
        '<p class="label er-eyebrow er-first">For your need · Smarter railway monitoring</p>' +
        '<h1 class="rx-d-title oc-title">' + title + ' with ' + o.company + '</h1>' +
        '<ol class="rx-chain oc-chain" aria-label="Where it is">' + STAGES.map(function (s, i) {
          return '<li class="' + (i < now ? 'done' : i === now ? 'now' : '') + '"><i aria-hidden="true"></i><span>' + s + '</span></li>';
        }).join('') + '</ol>' +
        '<p class="rx-status">' + (o.sent ? 'Charter sent to ' + o.first + '. Once you both sign, setup starts.' : 'The pilot charter is a draft. Check it, then send it to ' + o.first + '.') + '</p>' +

        sub('The pilot charter', '<span class="label oc-draft">' + (o.sent ? 'Sent' : 'Draft') + '</span>') +
        '<dl class="rx-proofs oc-charter">' +
          '<div><dt class="label">Goal</dt><dd>' + (uc ? uc.title : r.title) + ' on km 40 to 52 of your line</dd></div>' +
          '<div><dt class="label">Target</dt><dd><b class="disp oc-target">' + r.num + '</b> ' + r.unit + '</dd></div>' +
          '<div><dt class="label">Measured against</dt><dd>Your own survey times, the 6 weeks before</dd></div>' +
          '<div><dt class="label">Length</dt><dd>6 weeks, from 12 Jan 2027</dd></div>' +
          '<div><dt class="label">Who signs</dt><dd>You for MetroBuild, ' + o.contact + ' for ' + o.company + '</dd></div>' +
        '</dl>' +
        '<a class="rx-uc-link oc-basis" href="#/rex-detail" data-go="rex-detail" data-rex="' + o.rex + '">' +
          '<span class="ev-what"><span class="label rx-id">The target comes from REX-2026-' + o.rex + '</span><span class="ev-title">' + r.title + '</span>' +
          '<span class="cap">' + Proto.rex.seal(r.level) + '</span></span>' + icon('chevron') + '</a>' +

        sub('From pilot to proof') +
        '<ol class="oc-steps">' +
          '<li><span class="disp">1</span><span>The pilot runs 6 weeks. Check-ins every Monday.</span></li>' +
          '<li><span class="disp">2</span><span>At the end you both log the result against the target.</span></li>' +
          '<li><span class="disp">3</span><span>It becomes field proof. You confirm it, and it turns Silver.</span></li>' +
        '</ol>' +
        '<a class="go oc-quiet oc-left" href="#/rex-detail" data-go="rex-detail" data-rex="151">See one that already did' + icon('arrow') + '</a>' +

        '<div class="er-actions oc-cta">' + (o.sent
          ? '<button class="btn btn-secondary" type="button" data-go="need">Back to your need</button>'
          : '<button class="btn btn-primary" type="button" data-send>Send the charter to ' + o.first + icon('arrow') + '</button>') + '</div>' +
        '<p class="cap oc-foot">Pilots are in private beta. Only the two of you see this charter.</p>');
    },
    mount: function (root) {
      root.addEventListener('click', function (e) {
        if (e.target.closest('[data-send]')) {
          S.opp.sent = true;
          Proto.toast('Charter sent to ' + S.opp.first + '.');
          Proto.go('opportunity-sent');
        }
      });
    }
  });
  /* after sending: its own address, so the shell draws it fresh */
  Proto.screen('opportunity-sent', { tab: null, render: function () { return Proto.screens.opportunity.render(); }, mount: function (r) { return Proto.screens.opportunity.mount(r); } });
})();
