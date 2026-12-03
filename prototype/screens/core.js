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

  /* ---------- home ---------- */
  Proto.screen('home', {
    tab: 'home',
    render: function () {
      return body('',
        Proto.header() +
        '<p class="hello">Good morning, John</p>' +
        '<h1 class="disp loud">Your next big move<br>starts here.</h1>' +
        '<a class="hero" href="#/matches" data-go="matches">' +
          img('rail-workers', 'Workers in hard hats on a railway under construction') +
          '<span class="shade"></span>' +
          '<span class="hero-text"><span class="label">Your active need</span><h2>Smarter railway monitoring</h2><p>Mexico · Field operations</p></span>' +
        '</a>' +
        '<div class="sub-head"><h2>Ready to move</h2><a href="#/discover" data-go="discover">Discover more</a></div>' +
        '<div class="card list">' +
          row('matches', thumb('rail-machinery'), '3 relevant capabilities', 'For your railway need') +
          row('meeting', thumb('surveyor'), 'Meet GeoTrack', '<span>' + icon('calendar') + 'Today, 14:30</span>') +
          row('events', thumb('woman-yellow'), 'ConTech Connect', '<span>' + icon('pin') + 'Mexico City</span><span>Today, day 1 of 2</span>') +
        '</div>');
    }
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
          note('matches', tile('compass'), '2 companies fit your need', 'Smarter railway monitoring · 08:10', true) +
          note('meeting', tile('calendar'), 'Meet GeoTrack at 14:30', 'Diego Ramos confirmed · 07:45', true) +
          note('events', tile('qr'), 'Check-in is open', 'ConTech Connect Mexico City · 07:00', false) +
          '<span class="label">Yesterday</span>' +
          note('match', MAYA_AVATAR, 'Maya Laurent fits your need', 'Solutions director · InfraVision AI', false) +
          note('company', tile('proof'), 'GeoTrack evidence confirmed', 'Confirmed by the client', false) +
        '</div>');
    }
  });

  /* ---------- create (the need) ---------- */
  Proto.screen('create', {
    tab: 'create',
    render: function () {
      return body('',
        Proto.header() +
        '<form class="need">' +
          '<label class="disp need-q" for="need-input">What do you<br>need today?</label>' +
          '<p class="need-hint" id="need-hint">Describe your challenge in your own words.</p>' +
          '<div class="need-bar">' +
            '<textarea id="need-input" rows="1" aria-describedby="need-hint">' + esc(Proto.state.need) + '</textarea>' +
            '<button class="need-mic" type="button" aria-label="Speak your need" aria-pressed="false">' + icon('mic') + '</button>' +
          '</div>' +
          '<button class="btn btn-dark" type="submit">Find capabilities' + icon('arrow') + '</button>' +
        '</form>' +
        '<div class="sub-head"><h2>Recent need</h2></div>' +
        '<div class="card single">' +
          row('matches', thumb('rail-site'), 'Railway monitoring in Mexico', '<span>' + icon('pin') + 'Mexico</span><span>Created 2 days ago</span>') +
        '</div>' +
        '<div class="sub-head"><h2>Upcoming meeting</h2><a href="#/events" data-go="events">View all</a></div>' +
        '<div class="card single">' +
          row('meeting', MAYA_AVATAR, 'Maya Laurent', 'Solutions director · InfraVision AI') +
          '<p class="note"><span class="when">' + icon('calendar') + 'Tomorrow, 10:00 AM (CST)</span><span>Intro call</span></p>' +
        '</div>');
    },
    mount: function (root) {
      var area = root.querySelector('#need-input');
      var mic = root.querySelector('.need-mic');
      var hint = root.querySelector('#need-hint');
      var timer = 0;
      function stop(heard) {
        clearTimeout(timer);
        mic.setAttribute('aria-pressed', 'false');
        hint.textContent = 'Describe your challenge in your own words.';
        if (heard) {
          if (!area.value.trim()) { area.value = NEED; area.dispatchEvent(new Event('input')); }
          Proto.toast('Heard you. Check the words, then find capabilities.');
        }
      }
      mic.addEventListener('click', function () {
        if (mic.getAttribute('aria-pressed') === 'true') { stop(false); return; }
        mic.setAttribute('aria-pressed', 'true');
        hint.textContent = 'Listening. Say what you need.';
        timer = setTimeout(function () { stop(true); }, 2200);
      });
      root.querySelector('form').addEventListener('submit', function () {
        var text = area.value.replace(/\s+/g, ' ').trim();
        if (!text) { Proto.toast('Describe your need first.'); area.focus(); return; }
        Proto.state.need = text;
        Proto.go('confirm-need');
      });
      return function () { clearTimeout(timer); };
    }
  });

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
        '<button class="btn btn-primary" type="button" data-go="matches">Looks right, find matches' + icon('arrow') + '</button>' +
        '<a class="go" href="#/create" data-go="create">Change the need</a>' +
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

  /* ---------- request an introduction ---------- */
  Proto.screen('request-intro', {
    tab: null,
    render: function () {
      return body('',
        Proto.header({ back: true, title: 'Request an introduction' }) +
        '<div class="card to">' +
          '<div class="rowitem">' + MAYA_AVATAR + '<div><h3>Maya Laurent</h3><p class="meta">Solutions director · InfraVision AI</p></div><span></span></div>' +
          '<p class="note"><span>About your need</span><span class="when">Smarter railway monitoring</span></p>' +
        '</div>' +
        '<form class="signin-form">' +
          '<div class="field message"><label for="intro-text">Your message</label>' +
            '<textarea id="intro-text" rows="5">Hi Maya, we are monitoring railway earthworks in Mexico and your analytics work looks like a fit. Could we talk about a pilot?</textarea>' +
            '<p class="cap">Maya sees your name, your company and this need.</p></div>' +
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
      return body('',
        '<div class="sent">' + Proto.mark('play') +
          '<h1 class="disp sent-line">Intro<br>sent.</h1>' +
          '<p class="sent-text">Maya Laurent has your introduction. We will tell you when she answers.</p>' +
          '<dl class="pairs">' + kv('To', 'Maya Laurent') + kv('About', 'Railway monitoring') + '</dl>' +
        '</div>' +
        '<div class="foot">' +
          '<button class="btn btn-primary" type="button" data-go="home">Back to home' + icon('arrow') + '</button>' +
          '<a class="go" href="#/matches" data-go="matches">See other matches</a>' +
        '</div>');
    }
  });
})();
