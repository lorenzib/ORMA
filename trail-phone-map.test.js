/**
 * The calmer phone map (owner, 15 Dec 2026, "Option A, list"): numbered marks
 * instead of labels, a list card on the full-screen map, water only near
 * the route, and fewer buttons. Map type and what to show are one row under
 * the map on every screen (owner, 15 Dec 2026, "F, row under map").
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

describe('map type and what to show: one row under the map', () => {
  const general = phoneCss.slice(0, phoneCss.indexOf('@media(max-width:700px){'));

  test('the row sits directly under the map and holds the map type switch, then the chips', () => {
    expect(page).toContain("mapRow.id = 'mapRow';");
    expect(page).toContain("mapBox.insertAdjacentElement('afterend', mapRow);");
    expect(page).toContain('if(typeHome) typeHome.insertBefore(layerSwitch, typeHome.firstChild);');
    expect(page).toContain("Array.from(layersPanel.querySelectorAll('.map-chip')).forEach(chip => chipHome.appendChild(chip));");
    // The switch is tapped directly and the one showing is filled.
    expect(general).toContain('.td2 .map-row .td-layer-switch button.on,.td2 .map-row .td-layer-switch button[aria-pressed="true"]{background:#3D5445;color:#fff;}');
    // Chips are real toggle buttons and show their state.
    expect(read('trail.html')).toContain('<button id="fountainsToggle" type="button" class="map-chip on" aria-pressed="true"');
    expect(general).toContain('.td2 .map-row .map-chip.on,.td2 .map-row .map-chip[aria-pressed="true"]{border-color:#A9C6AE;background:#E3EEE4;color:#2F4A38;}');
  });

  test('a tap on Map or Satellite before the map is ready is kept and applied, and 3D waits greyed', () => {
    // Before the script runs the switch is not on screen at all.
    expect(general).toContain('.td2 .trail-map-box>.td-layer-switch{display:none;}');
    expect(page).toContain('if(applyBase(sat)) { waitingBase = null; return; }');
    expect(page).toContain("if(!alreadyWaiting) map.once('idle', applyWaitingBase);");
    expect(page).toContain('if(reliefBtn) reliefBtn.disabled = true;');
    expect(page).toContain('if(reliefToggle) reliefToggle.disabled = false;');
    expect(general).toContain('.td2 .map-row .td-layer-switch button:disabled{opacity:.45;cursor:default;}');
  });

  test('nothing for map type or layers is left on the map, and nothing of the sheet or the corner menu is left in the code', () => {
    expect(page).toContain('layersPanel.remove();');
    expect(page).toContain('if(layersBtn) layersBtn.remove();');
    expect(general).toContain('.td2 .trail-map-box :is(#detailLayersBtn,#detailLayersPanel,.map-nearby-btn){display:none!important;}');
    for(const gone of ['mapTypeBtn', 'map-type-menu', 'map-panel--sheet', 'map-sheet-h', 'setTypeOpen']){
      expect(page).not.toContain(gone);
      expect(css).not.toContain(gone);
    }
    expect(css).not.toContain('.map-type{');
  });

  test('a computer keeps all eight choices in the row; only a phone trims and shortens them', () => {
    expect(general).not.toContain('#routesToggle');
    expect(general).toContain('.td2 .map-row-scroll{display:flex;flex-wrap:wrap;');
    expect(phoneCss).toContain('.td2 .map-row :is(#routesToggle,#foodToggle,#placesToggle,#liftsToggle,#contoursToggle){display:none;}');
    // Short words on the chip, the full name for screen readers.
    expect(page).toContain("label:phoneMap ? tx('Water') : tx('Drinking water'), full:phoneMap ? tx('Water near the route') : ''");
    expect(page).toContain("label:phoneMap ? tx('Huts') : tx('Huts & shelters'), full:phoneMap ? tx('Huts and cafés') : '', also:phoneMap ? 'food' : null");
    expect(page).toContain("setLayerChipLabel(nearbyToggleBtn, 'nearby', tx('Walks nearby'), tx('Walks nearby ({n})', { n: nearbyTrails.length }));");
    expect(page).toContain("if(full && full !== label) button.setAttribute('aria-label', full);");
    expect(page).toContain('const poiStates = { fountains: true, huts: !phoneMap, food: false, places: false };');
    expect(read('detail-pois.js')).toContain("new Set(PHONE_MAP ? ['water'] : ['water', 'huts'])");
  });

  test('on a phone the row scrolls inside itself, with a fade where there is more', () => {
    expect(phoneCss).toContain('.td2 .map-row-scroll{flex-wrap:nowrap;overflow-x:auto;');
    expect(phoneCss).toContain('.td2 .map-row.has-more .map-row-scroll{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 44px),transparent);');
    expect(page).toContain("mapRow.classList.toggle('has-more',");
    // Order: the switch, then water, walks nearby, huts.
    expect(phoneCss).toContain('.td2 .map-row #fountainsToggle{order:1;}');
    expect(phoneCss).toContain('.td2 .map-row #nearbyToggle{order:2;}');
    expect(phoneCss).toContain('.td2 .map-row #hutsToggle{order:3;}');
  });

  test('on the full-screen map the row moves onto the map: above the marks card on a phone, the flag above the row', () => {
    expect(page).toContain('if(on) mapBox.appendChild(mapRow);');
    expect(page).toContain("else mapBox.insertAdjacentElement('afterend', mapRow);");
    expect(general).toContain('.td2 .trail-map-box.map-fs>.map-row{position:absolute;z-index:9;left:14px;right:230px;bottom:14px;}');
    expect(phoneCss).toContain('.td2 .trail-map-box.map-fs>.map-row{left:0;right:0;bottom:calc(max(12px,env(safe-area-inset-bottom)) + var(--along-h,0px) + 2px);}');
    expect(phoneCss).toContain('.td2 .trail-map-box.map-fs .map-hazard-report-btn{right:max(12px,env(safe-area-inset-right));bottom:calc(max(12px,env(safe-area-inset-bottom)) + var(--along-h,0px) + 64px);}');
  });

  test('the photo tile takes the top-left corner', () => {
    expect(general).toContain('html.tl-d .td2 .trail-map-box .tl-phototile{left:14px;}');
    expect(phoneCss).toContain('html.tl-d .td2 .trail-map-box .tl-phototile{left:12px;}');
  });

  test('water is only what lies within 150 m of the walk', () => {
    const pois = read('detail-pois.js');
    expect(pois).toContain('const NEAR_ROUTE_M = 150;');
    expect(pois).toContain("addPoiLayerSet('detail-water', PHONE_MAP ? near.filter(closeToRoute) : near, 'water');");
  });

  test('nearby walks stay off the phone map until switched on', () => {
    expect(page.match(/visibility: isPhoneMap\(\) \? 'none' : 'visible'/g)).toHaveLength(2);
    expect(phoneCss).toContain(':is(#detailLayersBtn,#detailLayersPanel,.map-nearby-btn){display:none!important;}');
  });

  test('the new wording has Italian', () => {
    for(const phrase of ['Water', 'Huts', 'Walks nearby', 'Water near the route', 'Huts and cafés', 'Show on the map', 'Walks nearby ({n})', 'Photo of this walk', 'Close']){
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

  test('the first phone view counts the part of the map that is out of sight', () => {
    expect(page).toContain('bottom: Math.max(180, outOfSight + 40)');
  });
});
