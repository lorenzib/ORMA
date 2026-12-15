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
  test('the map type switch moves into the layers panel, under its own heading', () => {
    expect(page).toContain("layersPanel.classList.add('map-panel--sheet');");
    expect(page).toContain("layersPanel.insertBefore(typeSwitch, layersPanel.firstChild);");
    expect(page).toContain("heading(tx('Map type'))");
    // While the map is still loading the switch is not left on the map.
    expect(phoneCss).toContain('.td2 .trail-map-box>.td-layer-switch{display:none;}');
    expect(page).toContain("heading(tx('Show on the map'))");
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
    for(const phrase of ['Map type', 'Water near the route', 'Huts and cafés', 'Show on the map', 'Walks nearby ({n})']){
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
    expect(read('app-shell.css')).toContain('#trailMapBox:not(.map-fs) #addReportBtn{display:none !important;}');
    expect(read('app-shell.css')).toContain('html.orma-app body .td2 .tl-phototile{display:none !important;}');
  });

  test('the sign-in box opens over the full-screen map, so the flag is not a dead button for a guest', () => {
    expect(phoneCss).toContain('body.map-fs-open #authModal{z-index:320;}');
  });

  test('all of it sits inside the phone-width block: a computer keeps its map', () => {
    const before = phoneCss.slice(0, phoneCss.indexOf('@media(max-width:700px){'));
    expect(before).not.toContain('maplibregl');
    expect(before).not.toContain('map-panel--sheet');
    expect(page).toContain("window.matchMedia('(max-width:700px)').matches");
  });
});
