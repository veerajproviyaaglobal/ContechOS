// Builds a "Route map" page in the ContechOS Figma file: one copied screen per step,
// one row per app route, arrows between steps, orange tags on the design hotspots.
// The original screens on "ui screen" are only read and copied, never changed.
// Safe to run again: it replaces its own page.

const PAGE_NAME = 'Route map';

const rows = [
  { t: '1 · Entry', s: 'Sign in or sign up, then land on Home. (Event quick signup: no screen yet)',
    sc: [['377:6335'], ['377:6109'], ['377:6201'], ['377:4436', 'Home: the hub. Rows 2–8 start here']] },
  { t: '2 · Discover (need flow)', s: 'The heart of the app: describe a need → AI confirms → matches → proof → introduction',
    sc: [['377:4620', 'HOTSPOT: AI need box'], ['377:4661'], ['377:4723', 'HOTSPOT: match cards'], ['377:4766', 'HOTSPOT: evidence view'], ['377:4811'], ['377:4876']] },
  { t: '3 · Search and add', s: 'One search for people, companies, capabilities → profile → Connect',
    sc: [['410:6682'], ['377:8080'], ['377:7881']] },
  { t: '4 · Events + NFC / QR', s: 'Check in, tap phones, save the contact with a note. (No QR or agenda screens yet)',
    sc: [['410:5674', 'HOTSPOT: event ticket / pass'], ['377:8220'], ['377:8267', 'HOTSPOT: the tap moment'], ['377:8295'], ['377:8336']] },
  { t: '5 · Network', s: 'My connections → chat → ask for an introduction',
    sc: [['377:8699'], ['377:8565'], ['377:5112']] },
  { t: '6 · Opportunities → Pilots', s: 'A meeting becomes an opportunity, then a pilot, then a field case',
    sc: [['410:5366', 'HOTSPOT: pipeline'], ['377:4920'], ['377:5257'], ['377:5012']] },
  { t: '7 · Knowledge / REX', s: 'Proof of what worked on real sites. (No library or reading screen yet)',
    sc: [['410:5078'], ['410:5011']] },
  { t: '8 · Profile and Settings', s: 'My profile (completeness unlocks features) and settings',
    sc: [['410:6634', 'HOTSPOT: profile unlock'], ['410:6260'], ['410:4661']] },
];

const hex = h => ({ r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 });
const NAVY = hex('#0E1A3E'), ORANGE = hex('#FF5F0F'), GREY = hex('#5B6478'), CREAM = hex('#F8F5F0'), LINE = hex('#D9DCE3');
const W = 402, H = 874, GAP = 140, X0 = 560, ROWH = H + 220;

async function main() {
  await Promise.all(['Regular', 'Bold', 'Semi Bold'].map(style => figma.loadFontAsync({ family: 'Inter', style })));

  const old = figma.root.children.find(p => p.name === PAGE_NAME);
  if (old) old.remove();
  const page = figma.createPage();
  page.name = PAGE_NAME;
  page.backgrounds = [{ type: 'SOLID', color: CREAM }];
  await figma.setCurrentPageAsync(page);

  const text = (str, size, style, color, width) => {
    const t = figma.createText();
    t.fontName = { family: 'Inter', style };
    t.characters = str;
    t.fontSize = size;
    t.fills = [{ type: 'SOLID', color }];
    if (width) { t.resize(width, t.height); t.textAutoResize = 'HEIGHT'; }
    page.appendChild(t);
    return t;
  };

  const title = text('ContechOS: route map', 72, 'Bold', NAVY);
  title.x = 0; title.y = 0;
  const intro = text('One existing screen per step, left to right in the order a user moves. Orange tags = design hotspots. These are copies: the originals on "ui screen" are untouched. Prototype bottom tabs: Home · Discover · Create · Events · REX.', 24, 'Regular', GREY, 2400);
  intro.x = 0; intro.y = 100;

  const missing = [];
  let y = 260;
  for (const r of rows) {
    const rt = text(r.t, 40, 'Bold', NAVY, 460); rt.x = 0; rt.y = y + 60;
    const rs = text(r.s, 20, 'Regular', GREY, 440); rs.x = 0; rs.y = rt.y + rt.height + 16;

    for (let i = 0; i < r.sc.length; i++) {
      const [id, tag] = r.sc[i];
      const x = X0 + i * (W + GAP);
      const src = await figma.getNodeByIdAsync(id);
      if (!src) { missing.push(id); continue; }

      const label = text(src.name, 20, 'Semi Bold', NAVY, W); label.x = x; label.y = y;

      const box = figma.createFrame();
      box.name = 'Screen · ' + src.name;
      box.resize(W, H);
      box.clipsContent = true;
      box.cornerRadius = 24;
      box.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
      box.strokes = [{ type: 'SOLID', color: LINE }];
      box.strokeWeight = 2;
      page.appendChild(box);
      box.x = x; box.y = y + 40;
      const copy = src.clone();
      box.appendChild(copy);
      copy.x = 0; copy.y = 0;

      if (tag) {
        const pill = figma.createFrame();
        pill.name = 'Tag';
        pill.layoutMode = 'HORIZONTAL';
        pill.primaryAxisSizingMode = 'AUTO';
        pill.counterAxisSizingMode = 'AUTO';
        pill.paddingLeft = pill.paddingRight = 16;
        pill.paddingTop = pill.paddingBottom = 8;
        pill.cornerRadius = 999;
        pill.fills = [{ type: 'SOLID', color: tag.startsWith('HOTSPOT') ? ORANGE : NAVY }];
        const pt = figma.createText();
        pt.fontName = { family: 'Inter', style: 'Bold' };
        pt.characters = tag;
        pt.fontSize = 18;
        pt.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
        pill.appendChild(pt);
        page.appendChild(pill);
        pill.x = x; pill.y = y + 40 + H + 20;
      }

      if (i < r.sc.length - 1) {
        const arrow = figma.createVector();
        arrow.name = 'Arrow';
        await arrow.setVectorNetworkAsync({
          vertices: [{ x: 0, y: 0 }, { x: GAP - 40, y: 0, strokeCap: 'ARROW_LINES' }],
          segments: [{ start: 0, end: 1 }],
          regions: [],
        });
        arrow.strokes = [{ type: 'SOLID', color: NAVY }];
        arrow.strokeWeight = 5;
        page.appendChild(arrow);
        arrow.x = x + W + 20; arrow.y = y + 40 + H / 2;
      }
    }
    y += ROWH;
  }

  figma.viewport.scrollAndZoomIntoView(page.children);
  figma.closePlugin(missing.length ? `Route map built. Missing screens: ${missing.join(', ')}` : 'Route map built: 8 routes, 30 screens.');
}

main().catch(e => figma.closePlugin('Route map failed: ' + e.message));
