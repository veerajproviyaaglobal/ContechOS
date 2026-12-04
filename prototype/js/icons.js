/* ConTech OS icon pack (4 Dec 2026, from Veeraj's reference: simple, modern, minimal).
   One family: 24 grid, live area 3 to 21, line 2 (set by --icon-stroke), round ends and joins, soft 2.5 to 3.5 corners,
   friendly round shapes. Drawn for this app; replaces the stock Lucide set by name, so screens keep calling icon('x').
   Loaded after every screen: Proto.icons swaps any symbol with the same id. Also read by design/icons/icon-sheet.html. */
(function () {
  'use strict';

  var DOC = 'M14 3H7.5A2.5 2.5 0 0 0 5 5.5v13A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V8z';
  var DOC_FOLD = '<path d="M14 3v3.5A1.5 1.5 0 0 0 15.5 8H19"/>';
  var CAL = '<rect x="3.5" y="5" width="17" height="15.5" rx="3.5"/><path d="M8 3v4"/><path d="M16 3v4"/><path d="M3.5 10h17"/>';
  var X = '<path d="M7 7l10 10"/><path d="M17 7 7 17"/>';
  var BACK = '<path d="m14.5 6-6 6 6 6"/>';
  var PIN = '<path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>';
  var QR = '<rect x="4" y="4" width="5.5" height="5.5" rx="1.5"/><rect x="14.5" y="4" width="5.5" height="5.5" rx="1.5"/>' +
    '<rect x="4" y="14.5" width="5.5" height="5.5" rx="1.5"/><path d="M14.5 14.5h2"/><path d="M14.5 19v1"/><path d="M19.5 14.5h.01"/><path d="M18 18h2v2"/>';

  /* [id, group, what it is for, drawing] */
  var PACK = [
    ['home', 'Navigation', 'Home', '<path d="M4 10.2v8.3A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5v-8.3a2 2 0 0 0-.75-1.56l-6-4.8a2 2 0 0 0-2.5 0l-6 4.8A2 2 0 0 0 4 10.2z"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/>'],
    ['compass', 'Navigation', 'Discover', '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>'],
    ['plus', 'Navigation', 'Create, add', '<path d="M12 5v14"/><path d="M5 12h14"/>'],
    ['minus', 'Actions', 'One less', '<path d="M5 12h14"/>'],
    ['calendar', 'Navigation', 'Events, dates', CAL.replace('<path d="M3.5 10h17"/>', '<path d="M3.5 10h17"/><path d="M8 14.5h.01"/><path d="M12 14.5h.01"/><path d="M16 14.5h.01"/>')],
    ['shield', 'Navigation', 'REX, field proof', '<path d="M12 3.5 19 6.3v5.2c0 4.3-3 7.6-7 9-4-1.4-7-4.7-7-9V6.3z"/><path d="m9 12 2.2 2.2 3.8-3.9"/>'],
    ['search', 'Navigation', 'Search', '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>'],
    ['bell', 'Navigation', 'Notifications', '<path d="M6 16v-5.5a6 6 0 0 1 12 0V16l1.5 2h-15z"/><path d="M10 21h4"/>'],
    ['user', 'Navigation', 'Profile, a person', '<circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>'],
    ['settings', 'Navigation', 'Settings', '<circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3v2.5"/><path d="M12 18.5V21"/><path d="M3 12h2.5"/><path d="M18.5 12H21"/>'],

    ['arrow', 'Actions', 'Go forward', '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>'],
    ['chevron', 'Actions', 'Open, more', '<path d="m9.5 6 6 6-6 6"/>'],
    ['chevron-left', 'Actions', 'Back', BACK],
    ['back', 'Actions', 'Back', BACK],
    ['check', 'Actions', 'Done, confirmed', '<path d="m5 12.5 4.5 4.5L19 7"/>'],
    ['x', 'Actions', 'Close, pass', X],
    ['er-x', 'Actions', 'Remove', X],
    ['bookmark', 'Actions', 'Schedule a meeting, save', '<path d="M6 5.5A2.5 2.5 0 0 1 8.5 3h7A2.5 2.5 0 0 1 18 5.5V20l-6-4-6 4z"/>'],
    ['mutual', 'Actions', 'Exchange, in common', '<path d="M7 4 4 7l3 3"/><path d="M4 7h13"/><path d="m17 14 3 3-3 3"/><path d="M20 17H7"/>'],
    ['er-upload', 'Actions', 'Upload', '<path d="M12 15V4"/><path d="m7.5 8.5 4.5-4.5 4.5 4.5"/><path d="M4 15v3.5A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5V15"/>'],
    ['nx-pencil', 'Actions', 'Edit', '<path d="M15.5 4.5a2.1 2.1 0 0 1 3 0l1 1a2.1 2.1 0 0 1 0 3L9 19l-5 1 1-5z"/><path d="m13.5 6.5 4 4"/>'],
    ['nx-sliders', 'Actions', 'Filters', '<path d="M4 7h8"/><path d="M18 7h2"/><path d="M4 17h2"/><path d="M12 17h8"/><circle cx="15" cy="7" r="2.5"/><circle cx="9" cy="17" r="2.5"/>'],
    ['nx-logout', 'Actions', 'Sign out', '<path d="M10 4H6.5A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20H10"/><path d="M10 12h10"/><path d="m16 8 4 4-4 4"/>'],
    ['mic', 'Actions', 'Speak', '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21"/>'],

    ['message', 'People and talk', 'Messages', '<path d="M12 4c4.7 0 8.5 3.3 8.5 7.5S16.7 19 12 19c-1.1 0-2.2-.2-3.2-.5L4.5 20l1.2-3.6c-1.4-1.3-2.2-3-2.2-4.9C3.5 7.3 7.3 4 12 4z"/><path d="M8.5 11.5h.01"/><path d="M12 11.5h.01"/><path d="M15.5 11.5h.01"/>'],
    ['users', 'People and talk', 'People, a team', '<circle cx="9" cy="8" r="3.5"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M15.5 4.7a3.5 3.5 0 0 1 0 6.6"/><path d="M18 14.5a6 6 0 0 1 3 5.5"/>'],
    ['building', 'People and talk', 'A company', '<rect x="5" y="3" width="10" height="18" rx="2.5"/><path d="M15 9h2.5A1.5 1.5 0 0 1 19 10.5V21"/><path d="M3 21h18"/><path d="M8.5 7.5h3"/><path d="M8.5 11h3"/><path d="M8.5 14.5h3"/>'],
    ['er-video', 'People and talk', 'Video call', '<rect x="3" y="6" width="12.5" height="12" rx="3"/><path d="m15.5 10.5 4.5-3v9l-4.5-3"/>'],

    ['proof', 'Proof and status', 'Field proof, confirmed', '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'],
    ['file-check', 'Proof and status', 'A confirmed document', '<path d="' + DOC + '"/>' + DOC_FOLD + '<path d="m9 14.5 2 2 4-4"/>'],
    ['er-file', 'Proof and status', 'A document', '<path d="' + DOC + '"/>' + DOC_FOLD + '<path d="M9 12.5h6"/><path d="M9 16h4"/>'],
    ['alert', 'Proof and status', 'Still to confirm', '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5"/><path d="M12 16.3h.01"/>'],
    ['er-clock', 'Proof and status', 'Time', '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>'],
    ['er-calplus', 'Proof and status', 'Add to calendar', CAL + '<path d="M12 12.5v5"/><path d="M9.5 15h5"/>'],
    ['activity', 'Proof and status', 'Monitoring', '<path d="M3 12h3.5L9 6l5 12 2.5-6H21"/>'],
    ['trend', 'Proof and status', 'Analytics, growth', '<path d="m3 17 5.5-5.5 4 4L21 7"/><path d="M15 7h6v6"/>'],

    ['pin', 'Places and site', 'A place', PIN],
    ['map-pin', 'Places and site', 'A place', PIN],
    ['mountain', 'Places and site', 'Earthworks', '<path d="M2.5 19.5 9.5 6l4.3 7.5 2.7-3.8 5 9.8z"/>'],
    ['track', 'Places and site', 'Rail', '<path d="M10 3 6.5 21"/><path d="m14 3 3.5 18"/><path d="M8.5 7.5h7"/><path d="M7.5 12.5h9"/><path d="M6.5 17.5h11"/>'],
    ['crosshair', 'Places and site', 'Surveying', '<circle cx="12" cy="12" r="8"/><path d="M12 2.5v4"/><path d="M12 17.5v4"/><path d="M2.5 12h4"/><path d="M17.5 12h4"/><path d="M12 12h.01"/>'],
    ['waves', 'Places and site', 'Water, ground movement', '<path d="M3 7c1.5-1.5 3-1.5 4.5 0s3 1.5 4.5 0 3-1.5 4.5 0 3 1.5 4.5 0"/><path d="M3 12c1.5-1.5 3-1.5 4.5 0s3 1.5 4.5 0 3-1.5 4.5 0 3 1.5 4.5 0"/><path d="M3 17c1.5-1.5 3-1.5 4.5 0s3 1.5 4.5 0 3-1.5 4.5 0 3 1.5 4.5 0"/>'],

    ['qr', 'Connect', 'QR code', QR],
    ['qr-code', 'Connect', 'QR code', QR],
    ['nfc', 'Connect', 'Tap to connect', '<path d="M6.5 9.5a4 4 0 0 1 0 5"/><path d="M10.5 7a8 8 0 0 1 0 10"/><path d="M14.5 4.5a12 12 0 0 1 0 15"/><path d="M18.5 2.5a15 15 0 0 1 0 19"/>'],
    ['nx-scan', 'Connect', 'Scan', '<path d="M4 8V6.5A2.5 2.5 0 0 1 6.5 4H8"/><path d="M16 4h1.5A2.5 2.5 0 0 1 20 6.5V8"/><path d="M20 16v1.5a2.5 2.5 0 0 1-2.5 2.5H16"/><path d="M8 20H6.5A2.5 2.5 0 0 1 4 17.5V16"/><path d="M7.5 12h9"/>']
  ];

  /* The bottom bar's five, same drawings: .solid fills on the tab you are on, .cut is then drawn in the bar's white. */
  var NAV = {
    home: '<path class="solid" d="M4 10.2v8.3A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5v-8.3a2 2 0 0 0-.75-1.56l-6-4.8a2 2 0 0 0-2.5 0l-6 4.8A2 2 0 0 0 4 10.2z"/><path class="cut" d="M10 21v-4a2 2 0 0 1 4 0v4"/>',
    compass: '<circle class="solid" cx="12" cy="12" r="9"/><path class="cut cut-fill" d="m15.5 8.5-2 5-5 2 2-5z"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    calendar: '<rect class="solid" x="3.5" y="5" width="17" height="15.5" rx="3.5"/><path d="M8 3v4"/><path d="M16 3v4"/><path class="cut" d="M3.5 10h17"/><path class="cut" d="M8 14.5h.01"/><path class="cut" d="M12 14.5h.01"/><path class="cut" d="M16 14.5h.01"/>',
    shield: '<path class="solid" d="M12 3.5 19 6.3v5.2c0 4.3-3 7.6-7 9-4-1.4-7-4.7-7-9V6.3z"/><path class="cut" d="m9 12 2.2 2.2 3.8-3.9"/>'
  };

  window.ContechIcons = { pack: PACK, nav: NAV };

  if (window.Proto) {
    Proto.icons(PACK.map(function (i) { return '<symbol id="i-' + i[0] + '" viewBox="0 0 24 24">' + i[3] + '</symbol>'; }).join(''));
    if (Proto.navIcons) Object.keys(NAV).forEach(function (k) { Proto.navIcons[k] = NAV[k]; });
  }
})();
