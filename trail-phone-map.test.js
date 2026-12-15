/**
 * The calmer phone map (owner, 15 Dec 2026, "Option A, list"): numbered marks
 * instead of labels, one layers sheet, a list card on the full-screen map,
 * water only near the route, and fewer buttons. A computer keeps its map.
 * @jest-environment node
 */
const fs = require('fs');
const path = require('path');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const page = read('trail.js');
const css = read('trail-page.css');
const phoneCss = css.slice(css.indexOf('The calmer phone map'));
const italian = read('i18n-phrases-it.js');

describe('the phone trail map: numbered marks and a list', () => {
  test('marks are numbered highest point, steepest stretch, lanes, for the marks the walk has', () => {
    expect(page).toContain("const numbered = ['top', 'steep', 'road'].filter(kind => marks.points.some(p => p.kind === kind));");
    expect(page).toContain('<span class="along-mark-n">');
    // The label stays in the markup: a computer shows it, a phone hides it.
    expect(page).toContain('<span class="along-mark-label"');
    expect(phoneCss).toMatch(/@media\(max-width:700px\)\{[\s\S]*\.td2 \.along-mark-label\{display:none;\}/);
    expect(phoneCss).toContain('.td2 .along-mark-dot{display:grid;place-items:center;width:22px;height:22px;');
    // Outside phone widths the number is not shown.
    expect(phoneCss.slice(0, phoneCss.indexOf('@media'))).toContain('.along-mark-n{display:none;}');
  });

  test('the list card names each mark with its figure; rows and dots light each other', () => {
    expect(page).toContain("card.id = 'mapAlongCard';");
    expect(page).toContain("const parts = String(point.label).split(' · ');");
    expect(page).toContain("const value = parts[1] || (point.km ? num(point.km) + ' km' : '');");
    expect(page).toContain("if(row) select(row.getAttribute('data-along'), true);");
    expect(page).toContain("if(box && !box.classList.contains('map-fs') && window.DoloPawsMapFS) window.DoloPawsMapFS.enter();");
    // Only the full-screen phone map shows the card.
    expect(phoneCss.slice(0, phoneCss.indexOf('@media'))).toContain('.map-along-card{display:none;}');
    expect(phoneCss).toContain('.td2 .trail-map-box.map-fs .map-along-card{display:block;');
  });

  test('lanes and streets carry a real figure from the line', () => {
    const along = require('./trail-along-the-way.js');
    const source = read('trail-along-the-way.js');
    expect(source).toContain("label: tx('Lanes and streets'), km });");
    expect(typeof along.marks).toBe('function');
  });

  test('Elevation is the last row of the card on the full-screen phone map', () => {
    expect(page).toContain('if(on) ((isPhoneMap() && alongCard()) || mapBox).appendChild(elevationPanel);');
    expect(phoneCss).toContain('.td2 .trail-map-box.map-fs .map-along-card .td2-elev{position:static;');
  });
});

describe('the phone trail map: one layers sheet', () => {
  test('the layers panel is a titled list of switches on every screen', () => {
    expect(page).toContain("layersPanel.classList.add('map-panel--sheet');");
    expect(page).toContain("sheetHeading.textContent = tx('Show on the map');");
    // The switch rows are styled outside the phone block: a computer has them too.
    const general = phoneCss.slice(0, phoneCss.indexOf('@media(max-width:700px){'));
    expect(general).toContain('.td2 .map-panel--sheet .map-chip::after{');
    expect(general).toContain('.td2 .trail-map-box .map-panel.map-panel--sheet{top:12px;left:66px;z-index:14;');
    // A computer keeps every row it had; only a phone trims the list.
    expect(general).not.toContain('#routesToggle');
  });

  test('map type is one small button, bottom left, that opens the three choices', () => {
    expect(page).toContain("typeBtn.id = 'mapTypeBtn';");
    expect(page).toContain("layerSwitch.classList.add('map-type-menu');");
    expect(page).toContain('setTypeOpen(false);');
    const general = phoneCss.slice(0, phoneCss.indexOf('@media(max-width:700px){'));
    expect(general).toContain('.td2 .trail-map-box .map-type{position:absolute;left:14px;bottom:14px;');
    // It is not inside the layers panel any more.
    expect(page).not.toContain('layersPanel.insertBefore(typeSwitch');
    // On the full-screen phone map it sits above the marks card.
    expect(phoneCss).toContain('.td2 .trail-map-box.map-fs .map-type{left:max(12px,env(safe-area-inset-left));bottom:calc(max(12px,env(safe-area-inset-bottom)) + var(--along-h,0px) + 10px);}');
  });

  test('three switches: water near the route (on), walks nearby (off), huts and cafés (off)', () => {
    expect(page).toContain("label:phoneMap ? tx('Water near the route') : tx('Drinking water')");
    expect(page).toContain("label:phoneMap ? tx('Huts and cafés') : tx('Huts & shelters'), also:phoneMap ? 'food' : null");
    expect(page).toContain('const poiStates = { fountains: true, huts: !phoneMap, food: false, places: false };');
    expect(page).toContain("? tx('Walks nearby ({n})', { n: nearbyTrails.length })");
    expect(phoneCss).toContain(':is(#routesToggle,#foodToggle,#placesToggle,#liftsToggle,#contoursToggle){display:none;}');
    const pois = read('detail-pois.js');
    expect(pois).toContain("new Set(PHONE_MAP ? ['water'] : ['water', 'huts'])");
  });

  test('water is only what lies within 150 m of the walk', () => {
    const pois = read('detail-pois.js');
    expect(pois).toContain('const NEAR_ROUTE_M = 150;');
    expect(pois).toContain("addPoiLayerSet('detail-water', PHONE_MAP ? near.filter(closeToRoute) : near, 'water');");
  });

  test('nearby walks stay off the phone map until switched on', () => {
    expect(page.match(/visibility: isPhoneMap\(\) \? 'none' : 'visible'/g)).toHaveLength(2);
    expect(phoneCss).toContain('.td2 .trail-map-box .map-nearby-btn{display:none!important;}');
  });

  test('the new wording has Italian', () => {
    for(const phrase of ['Map type', 'Water near the route', 'Huts and cafés', 'Show on the map', 'Walks nearby ({n})', 'Photo of this walk', 'Close']){
      expect(italian).toContain(`"${phrase}":`);
    }
  });
});

describe('the phone trail map: fewer buttons', () => {
  test('no zoom buttons, no photo tile on the full-screen map, the hazard flag is an icon that keeps its name', () => {
    expect(phoneCss).toContain('.maplibregl-ctrl-zoom-in,.td2 .trail-map-box .maplibregl-ctrl-zoom-out{display:none;}');
    expect(phoneCss).toContain('html.tl-d .trail-map-box.map-fs .tl-phototile{display:none;}');
    // The words stay for screen readers: clipped, not removed.
    expect(phoneCss).toContain('.td2 .trail-map-box .map-hazard-report-btn span{position:absolute;width:1px;height:1px;');
    expect(read('trail.html')).toContain('<span data-i18n="page.trailReport.reportAHazard">Report a hazard</span>');
    expect(read('app-shell.css')).toContain('html.orma-app body .td2 .tl-phototile{display:none !important;}');
    expect(read('app-shell.css')).toContain('html.orma-app body .td2.app-trail-map .app-trail-thumb{display:none;}');
  });

  test('the hazard flag is in the bottom-right corner on every screen', () => {
    // A computer: the page's own rule. A phone: bottom right, and above the
    // marks card on the full-screen map. The app no longer hides it.
    expect(css).toContain('.td2 .map-hazard-report-btn{position:absolute;right:14px;bottom:14px;');
    expect(phoneCss).toContain('.td2 .trail-map-box .map-hazard-report-btn{right:12px;bottom:12px;}');
    expect(phoneCss).toContain('.td2 .trail-map-box.map-fs .map-hazard-report-btn{right:max(12px,env(safe-area-inset-right));bottom:calc(max(12px,env(safe-area-inset-bottom)) + var(--along-h,0px) + 10px);}');
    expect(phoneCss).not.toMatch(/map-hazard-report-btn\{top:/);
    expect(read('app-shell.css')).not.toContain('#addReportBtn{display:none');
  });

  test('the photo opens in a pop-up that closes on a click outside, the X or Escape', () => {
    expect(page).toContain("function openPhotoPopup(src, alt, credit){");
    expect(page).toContain("if(event.target === pop || event.target.closest('.photo-pop-close')) close();");
    expect(page).toContain("if(event.key !== 'Escape') return;");
    expect(page).toContain("event.target.closest('.tl-phototile, #tdHeroPhoto')");
    expect(phoneCss).toContain('.photo-pop{position:fixed;inset:0;z-index:420;');
    expect(phoneCss).toContain('.photo-pop-close{position:absolute;top:10px;right:10px;');
  });

  test('the sign-in box opens over the full-screen map, so the flag is not a dead button for a guest', () => {
    expect(phoneCss).toContain('body.map-fs-open #authModal{z-index:320;}');
  });

  test('what is phone-only stays inside the phone-width block', () => {
    const general = phoneCss.slice(0, phoneCss.indexOf('@media(max-width:700px){'));
    expect(general).not.toContain('maplibregl');
    expect(general).not.toContain('.along-mark-label{display:none');
    expect(page).toContain("window.matchMedia('(max-width:700px)').matches");
  });

  test('Escape closes the map type choices, and the first view keeps the start clear of the corner buttons', () => {
    const js = read('trail.js');
    expect(js).toContain("if(event.key !== 'Escape' || layerSwitch.hidden) return;");
    expect(js).toContain('bottom: Math.max(180, outOfSight + 76)');
  });
});
