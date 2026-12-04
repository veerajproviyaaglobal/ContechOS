/* ConTech OS prototype: the shell runtime (owner: shell). Plain script, works from file://.

   What the shell builds for every screen:

     <main class="screen app" data-screen="id">
       <div class="screen-scroll"> ...your render() HTML... </div>     the only scrolling part
       <nav class="nav">...</nav>                                       only when tab is set
     </main>

   So return one <div class="app-body">...</div> from render() (it carries the 21px side padding, is a flex
   column and fills the height), start it with Proto.header(...). The nav sits below the scroll area: nothing
   can end up under it. Long content scrolls inside .screen-scroll.

   Extras beyond the contract (optional):
     Proto.mark('play' | 'work' | '', className)  the mark as inline SVG; 'play' draws itself once, 'work' is the loader
     Proto.state                                  a plain object shared by all screens for the demo session
     .chips groups pick one chip on tap by themselves (aria-pressed), unless your own handler already changed it.
       Add data-multi to a .chips group to switch that off.
*/
(function () {
  'use strict';

  var ARM = 'M13 0A8 8 0 0 1 21 8A5 5 0 0 1 16 13A3 3 0 0 1 13 10';
  var ARM_S = 'M13 0A8 8 0 0 1 21 8A5 5 0 0 1 16 13';
  var TURNS = ['', ' transform="rotate(90 13 13)"', ' transform="rotate(180 13 13)"', ' transform="rotate(270 13 13)"'];

  function four(href) { return TURNS.map(function (t) { return '<use href="#' + href + '"' + t + '/>'; }).join(''); }
  function mask(id, cls, href, star) {
    return '<mask id="' + id + '" maskUnits="userSpaceOnUse" x="-1" y="-1" width="28" height="28">' +
      '<rect x="-1" y="-1" width="28" height="28" fill="#fff"/><g class="cut ' + cls + '" stroke="#000">' + four(href) + '</g>' +
      (star ? '<use href="#star" fill="#000"/>' : '') + '</mask>';
  }
  function sym(id, body) { return '<symbol id="i-' + id + '" viewBox="0 0 24 24">' + body + '</symbol>'; }

  var QR = '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>';
  var PIN = '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>';
  var CHEVRON_LEFT = '<path d="m15 18-6-6 6-6"/>';

  var SPRITE =
    '<path id="arm" d="' + ARM + '"/><path id="arm-live" pathLength="1" d="' + ARM + '"/><path id="arm-s" d="' + ARM_S + '"/>' +
    '<path id="star" d="M16 13A3 3 0 0 1 13 10A3 3 0 0 1 10 13A3 3 0 0 1 13 16A3 3 0 0 1 16 13Z"/>' +
    mask('cuts', '', 'arm', true) + mask('cuts-32', 'cut-32', 'arm', true) + mask('cuts-16', 'cut-16', 'arm-s', false) +
    '<symbol id="m-std" viewBox="0 0 26 26"><circle cx="13" cy="13" r="12.69" mask="url(#cuts)"/></symbol>' +
    '<symbol id="m-32" viewBox="0 0 26 26"><circle cx="13" cy="13" r="12.5" mask="url(#cuts-32)"/></symbol>' +
    '<symbol id="m-16" viewBox="0 0 26 26"><circle cx="13" cy="13" r="12" mask="url(#cuts-16)"/></symbol>' +
    /* the Lucide icons of the brand spec */
    sym('arrow', '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>') +
    sym('mic', '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>') +
    sym('plus', '<path d="M5 12h14"/><path d="M12 5v14"/>') +
    sym('home', '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>') +
    sym('compass', '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>') +
    sym('calendar', '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>') +
    sym('users', '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>') +
    sym('qr', QR) + sym('qr-code', QR) +
    sym('check', '<path d="M20 6 9 17l-5-5"/>') +
    sym('proof', '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/>') +
    sym('alert', '<circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>') +
    sym('bell', '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>') +
    sym('chevron', '<path d="m9 18 6-6-6-6"/>') +
    sym('pin', PIN) + sym('map-pin', PIN) +
    sym('mutual', '<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>') +
    /* added for the prototype */
    sym('chevron-left', CHEVRON_LEFT) + sym('back', CHEVRON_LEFT) +
    sym('x', '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>') +
    sym('search', '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>') +
    sym('nfc', '<path d="M6 8.32a7.43 7.43 0 0 1 0 7.36"/><path d="M9.46 6.21a11.76 11.76 0 0 1 0 11.58"/><path d="M12.91 4.1a15.91 15.91 0 0 1 .01 15.8"/><path d="M16.37 2a20.16 20.16 0 0 1 0 20"/>') +
    sym('waves', '<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>') +
    sym('user', '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>') +
    sym('settings', '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>') +
    sym('message', '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>') +
    sym('building', '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>') +
    sym('file-check', '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/>');

  var NS = 'http://www.w3.org/2000/svg';
  var defs = null;
  var pendingIcons = '';

  function buildSprite() {
    var holder = document.createElement('div');
    holder.innerHTML = '<svg class="defs" aria-hidden="true" xmlns="' + NS + '"><defs>' + SPRITE + pendingIcons + '</defs></svg>';
    document.body.insertBefore(holder.firstChild, document.body.firstChild);
    defs = document.querySelector('svg.defs defs');
    pendingIcons = '';
    latestWins();
  }
  /* two symbols with one id: the one added last wins (the icon pack in js/icons.js loads after every screen) */
  function latestWins() {
    var seen = {}, all = defs.querySelectorAll('symbol[id]');
    for (var n = all.length - 1; n >= 0; n--) {
      if (seen[all[n].id]) all[n].parentNode.removeChild(all[n]); else seen[all[n].id] = true;
    }
  }

  /* ---------- registry and state ---------- */

  var screens = {};
  var stack = [];      // in-app trail, for Proto.back()
  var ahead = [];      // what "forward" (right arrow) returns to
  var cleanup = null;
  var markCount = 0;
  var backing = false;
  var toastTimer = 0;

  /* Prototype 2 nav: Home · Discover · New · Events · REX, as in Figma (Veeraj's decision N1, 2 Dec 2026). [go to, label, icon, tab key] */
  var TABS = [
    ['home', 'Home', 'home', 'home'], ['discover', 'Discover', 'compass', 'discover'], ['create', 'Create', 'plus', 'create'],
    ['events', 'Events', 'calendar', 'events'], ['rex', 'REX', 'shield', 'rex']
  ];

  function icon(name) { return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }
  /* the bell, on every screen with a header bar, with the unread number from js/social.js (4 Dec 2026) */
  function bell() {
    var n = Proto.unread ? Proto.unread() : 0;
    return '<button class="bell" type="button" data-go="notifications" aria-label="Notifications' + (n ? ', ' + n + ' new' : '') + '">' +
      icon('bell') + (Proto.bellBadge ? Proto.bellBadge() : '') + '</button>';
  }

  /* Nav icons: one family on a 24 grid; .solid fills on the tab you are on, .cut is drawn in the pill's navy. */
  var NAV_ICONS = {
    home: '<path class="solid" d="M4 10.4 12 4l8 6.4V19a1 1 0 0 1-1 1h-4.25v-5.5h-5.5V20H5a1 1 0 0 1-1-1z"/>',
    compass: '<circle class="solid" cx="12" cy="12" r="8.75"/><path class="cut cut-fill" d="m15.25 8.75-2 4.5-4.5 2 2-4.5z"/>',
    plus: '<path d="M12 4.5v15M4.5 12h15"/>',
    calendar: '<rect class="solid" x="3.75" y="5.5" width="16.5" height="15" rx="2"/><path class="cut" d="M3.75 10.25h16.5"/><path d="M8 3.25v4M16 3.25v4"/>',
    shield: '<path class="solid" d="M12 3.5 19 6.2v5.3c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6.2z"/><path class="cut" d="m9 12 2.2 2.2 3.8-3.9"/>'
  };
  var navTab = null;   // the tab of the last screen shown, so the pill can slide from it

  /* Bottom bar (Veeraj's reference, 4 Dec 2026): every name shows; Create is an orange circle raised in a bump;
     a short navy line sits over the tab you are on and slides to the next one. */
  function navHtml() {
    return '<nav class="nav" aria-label="Main"><span class="nav-line" aria-hidden="true"></span>' + TABS.map(function (t) {
      var ic = '<svg class="nav-ic" viewBox="0 0 24 24" aria-hidden="true">' + NAV_ICONS[t[2]] + '</svg>';
      if (t[3] === 'create') return '<a class="nav-tab nav-mid" href="#/' + t[0] + '" data-go="' + t[0] + '" data-tab="create">' +
        '<span class="nav-new">' + ic + '</span><span class="nav-lbl">' + t[1] + '</span></a>';
      return '<a class="nav-tab" href="#/' + t[0] + '" data-go="' + t[0] + '" data-tab="' + t[3] + '">' + ic +
        '<span class="nav-lbl">' + t[1] + '</span></a>';
    }).join('') + '</nav>';
  }

  /* The screen is re-drawn on every route, so the nav is set to the previous tab first, then moved to the new one:
     the old icon settles and its name fades out while the new icon lifts, turns solid and its name rises in. */
  function settleNav(root, tab) {
    var prev = navTab;
    navTab = tab || null;
    var nav = root.querySelector('.nav');
    if (!nav) return;
    var from = prev && prev !== navTab && nav.querySelector('[data-tab="' + prev + '"]') ? prev : null;
    nav.classList.add('instant');
    setNav(nav, from || navTab);
    void nav.offsetWidth;
    nav.classList.remove('instant');
    if (from) setNav(nav, navTab);
  }
  function setNav(nav, key) {
    var at = -1;
    Array.prototype.forEach.call(nav.querySelectorAll('[data-tab]'), function (a, n) {
      if (a.getAttribute('data-tab') === key) { a.setAttribute('aria-current', 'page'); at = n; } else a.removeAttribute('aria-current');
    });
    /* the line moves to the tab's column; on Create (the raised circle) or with no tab it fades out where it is */
    if (at > -1 && key !== 'create') nav.style.setProperty('--nav-at', at);
    nav.classList.toggle('no-line', at < 0 || key === 'create');
  }

  function placeholder(id) {
    return '<div class="app-body">' + Proto.header({ back: true, title: 'Not built yet' }) +
      '<div class="soon"><p class="label">Screen</p><p class="data">' + id.replace(/[^a-z0-9-]/gi, '') + '</p>' +
      '<p class="soon-text">This screen is not part of the prototype yet.</p>' +
      '<a class="go" href="#" data-back>' + icon('chevron-left') + 'Go back</a></div></div>';
  }

  function currentId() {
    var id = location.hash.replace(/^#\/?/, '').split('?')[0];
    return id || 'login';   // a fresh visit starts at the welcome screen
  }

  function render(id, dir) {
    var app = document.getElementById('app');
    if (!app) return;
    if (typeof cleanup === 'function') { try { cleanup(); } catch (e) { /* a screen's cleanup must not stop the next screen */ } }
    cleanup = null;
    var def = screens[id];
    var html;
    try { html = def ? def.render() : placeholder(id); }
    catch (e) { html = placeholder(id); if (window.console) console.error('screen "' + id + '" failed to render', e); }
    var tab = def && def.tab ? def.tab : null;
    app.innerHTML = '<main class="screen app enter' + (dir === 'back' ? ' enter-back' : '') + '" data-screen="' + id + '">' +
      bandHtml(id) + '<div class="screen-scroll">' + html + '</div>' + (tab ? navHtml() : '') + '</main>';
    var root = app.firstChild;
    root.querySelector('.screen-scroll').scrollTop = 0;
    settleNav(root, tab);
    growAreas(root);
    document.documentElement.setAttribute('data-current', id);
    markJump(id);
    if (def && typeof def.mount === 'function') {
      try { cleanup = def.mount(root) || null; }
      catch (e) { if (window.console) console.error('screen "' + id + '" failed to mount', e); }
    }
  }

  /* Event mode's band (4 Dec 2026): while it is on, every other screen shows a small way back to the event.
     Not on the mode's own screens, the phone-tap flow or the sign-in screens. */
  var NO_BAND = /^(event-mode|event-chat|event-meet|nfc|login|signin|create-account|verify)/;
  function bandHtml(id) {
    if (!Proto.state.eventMode || NO_BAND.test(id)) return '';
    return '<a class="em-band" href="#/event-mode" data-go="event-mode"><span class="live-dot" aria-hidden="true"></span>' +
      '<span>Event mode · ConTech Connect</span><span class="em-band-go">Back' + icon('chevron') + '</span></a>';
  }

  function onRoute() {
    var id = currentId();
    var dir = 'forward';
    if (stack.length > 1 && stack[stack.length - 2] === id) {
      var left = stack.pop();
      if (backing) ahead.push(left); else ahead = [];
      dir = 'back';
    } else if (stack[stack.length - 1] !== id) {
      stack.push(id);
      if (stack.length > 60) stack.shift();
    }
    backing = false;
    hideToast();
    render(id, dir);
  }

  /* The need field grows with what is typed; browsers without field-sizing get the same from this. */
  function growAreas(root) {
    if (window.CSS && CSS.supports && CSS.supports('field-sizing', 'content')) return;
    Array.prototype.forEach.call(root.querySelectorAll('.need textarea'), function (area) {
      var grow = function () { area.style.height = 'auto'; area.style.height = area.scrollHeight + 'px'; };
      area.addEventListener('input', grow);
      grow();
    });
  }

  function hideToast() {
    var el = document.getElementById('toast');
    if (el) el.classList.remove('show');
    clearTimeout(toastTimer);
  }

  function markJump(id) {
    Array.prototype.forEach.call(document.querySelectorAll('.presenter [data-go]'), function (a) {
      if (a.getAttribute('data-go') === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var now = document.getElementById('now-id');
    if (now) now.textContent = id;
  }

  /* ---------- the public API ---------- */

  var Proto = window.Proto = {
    state: {},
    screens: screens,

    screen: function (id, def) {
      screens[id] = def || {};
      if (defs && currentId() === id) render(id, 'forward');   // registered late: show it now
    },

    go: function (id) {
      if (!id) return;
      if (currentId() === id) {
        var scroller = document.querySelector('#app .screen-scroll');
        if (scroller) scroller.scrollTop = 0;
        return;
      }
      location.hash = '#/' + id;
    },

    back: function () {
      var id = currentId();
      var target = stack.length > 1 ? stack[stack.length - 2]
        : (id === 'signin' || id === 'create-account' || id === 'verify') ? (id === 'verify' ? 'create-account' : 'login') : 'home';
      if (target === id) return;
      backing = true;
      location.hash = '#/' + target;
    },

    forward: function () { if (ahead.length) location.hash = '#/' + ahead.pop(); },

    header: function (opts) {
      opts = opts || {};
      if (opts.back) {
        return '<header class="bar bar-sub"><button class="bar-back" type="button" data-back aria-label="Back">' + icon('chevron-left') +
          '</button><h1 class="bar-title">' + (opts.title || '') + '</h1>' + bell() + '</header>';
      }
      return '<header class="bar">' +
        /* the tap button: NFC / QR contact swap, one tap from every top screen. Paths inline so each wave can light in turn */
        '<button class="tap" type="button" data-go="nfc" aria-label="Tap to connect, by NFC or QR">' +
        '<svg class="icon tap-waves" viewBox="0 0 24 24" aria-hidden="true"><rect width="7" height="12" x="2" y="6" rx="1.5"/>' +
        '<path d="M13 8.32a7.43 7.43 0 0 1 0 7.36"/><path d="M16.46 6.21a11.76 11.76 0 0 1 0 11.58"/><path d="M19.91 4.1a15.91 15.91 0 0 1 0 15.8"/></svg></button>' +
        '<span class="bar-tools">' +
        bell() +
        '<button class="avatar" type="button" data-go="profile" aria-label="John, your profile">J</button>' +
        '</span></header>';
    },

    icons: function (svg) {
      if (!svg) return;
      if (!defs) { pendingIcons += svg; return; }
      var holder = document.createElement('div');
      holder.innerHTML = '<svg xmlns="' + NS + '"><defs>' + svg + '</defs></svg>';
      var src = holder.querySelector('defs');
      while (src.firstChild) defs.appendChild(src.firstChild);
      latestWins();
    },

    /* the bottom bar's five drawings; js/icons.js (the icon pack) replaces them */
    navIcons: NAV_ICONS,

    toast: function (text) {
      var el = document.getElementById('toast');
      if (!el) return;
      el.textContent = text;
      el.classList.toggle('above-nav', !!document.querySelector('#app .nav'));
      el.classList.remove('show');
      void el.offsetWidth;
      el.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2600);
    },

    photo: function (name) { return 'assets/photos/' + name + '.jpg'; },

    /* The mark as inline SVG. mode 'play': draws itself once. 'work': the loader. '': still. */
    mark: function (mode, cls) {
      var id = 'cuts-live-' + (++markCount);
      var order = mode === 'play' ? [2, 3, 0, 1] : [0, 1, 2, 3];
      var arms = order.map(function (turn, i) {
        return '<use class="cut-live" href="#arm-live"' + TURNS[turn] + ' style="--i:' + i + '"/>';
      }).join('');
      return '<svg class="mark ' + (mode || '') + ' ' + (cls || '') + '" viewBox="0 0 26 26" aria-hidden="true">' +
        '<mask id="' + id + '" maskUnits="userSpaceOnUse" x="-1" y="-1" width="28" height="28">' +
        '<rect x="-1" y="-1" width="28" height="28" fill="#fff"/><g class="cut" stroke="#000">' + arms + '</g>' +
        '<use class="star-live" href="#star" fill="#000"/></mask>' +
        '<circle class="disc" cx="13" cy="13" r="12.69" mask="url(#' + id + ')"/></svg>';
    }
  };

  /* ---------- events ---------- */

  function pressedOf(group) {
    return Array.prototype.map.call(group.querySelectorAll('.chip'), function (c) { return c.getAttribute('aria-pressed'); }).join();
  }

  // Chips: pick one, unless the screen's own handler already changed the group on this tap.
  document.addEventListener('click', function (event) {
    var chip = event.target.closest && event.target.closest('.chips:not([data-multi]) .chip');
    if (!chip) return;
    var group = chip.closest('.chips');
    var before = pressedOf(group);
    setTimeout(function () {
      if (!document.body.contains(chip) || pressedOf(group) !== before) return;
      Array.prototype.forEach.call(group.querySelectorAll('.chip'), function (other) {
        other.setAttribute('aria-pressed', String(other === chip));
      });
    }, 0);
  }, true);

  document.addEventListener('click', function (event) {
    if (!event.target.closest) return;
    var back = event.target.closest('[data-back]');
    if (back) { event.preventDefault(); Proto.back(); return; }
    var fwd = event.target.closest('[data-forward]');
    if (fwd) { event.preventDefault(); Proto.forward(); return; }
    var go = event.target.closest('[data-go]');
    if (go) {
      event.preventDefault();
      if (go.getAttribute('data-go') === 'meeting') {
        Proto.state.meet = go.getAttribute('data-meet') || 'maya';
        Proto.state.meetPick = go.hasAttribute('data-pick');
      }
      Proto.go(go.getAttribute('data-go')); return;
    }
    var dead = event.target.closest('#app a[href="#"]');
    if (dead) event.preventDefault();
  });

  document.addEventListener('submit', function (event) {
    if (event.target.closest && event.target.closest('#app')) event.preventDefault();
  });

  document.addEventListener('keydown', function (event) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;   /* a screen used the key itself */
    var el = document.activeElement;
    if (el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return;
    if (el && el.isContentEditable) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); Proto.back(); }
    if (event.key === 'ArrowRight') { event.preventDefault(); Proto.forward(); }
  });

  /* The phone scales down to fit shorter laptop screens. */
  function fit() {
    var root = document.documentElement;
    if (root.classList.contains('bare')) { root.style.removeProperty('--fit'); return; }
    var scale = Math.min(1, (window.innerHeight - 64) / 882);   // the whole iPhone, frame included
    root.style.setProperty('--fit', String(Math.max(0.5, Math.round(scale * 1000) / 1000)));
  }

  function start() {
    buildSprite();
    fit();
    window.addEventListener('resize', fit);
    window.addEventListener('hashchange', onRoute);
    onRoute();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
