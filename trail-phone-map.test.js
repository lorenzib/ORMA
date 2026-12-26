/**
 * The calmer map (owner, 15 Dec 2026): on a phone numbered dots that carry
 * their label and water only near the route. One column of three icons, top
 * right: expand, water-huts-food on or off, the hazard flag. The map type is
 * on the full-screen map only; nothing sits under the map or in the small
 * map's bottom-left corner.
 * @jest-environment node
 */
const fs = require('fs');
const path = require('path');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const page = read('trail.js');
const css = read('trail-page.css');
const phoneCss = css.slice(css.indexOf('The calmer map (owner'));
const italian = read('i18n-phrases-it.js');

describe('the phone trail map: numbered dots with their labels', () => {
  test('marks are numbered highest point, steepest stretch, lanes, for the marks the walk has', () => {
    expect(page).toContain("const numbered = ['top', 'steep', 'road'].filter(kind => marks.points.some(p => p.kind === kind));");
    expect(page).toContain('<span class="along-mark-n">');
    expect(page).toContain('<span class="along-mark-label"');
    expect(phoneCss).toContain('.td2 .along-mark-dot{display:grid;place-items:center;width:22px;height:22px;');
    // Outside phone widths the number is not shown.
    expect(phoneCss.slice(0, phoneCss.indexOf('@media'))).toContain('.along-mark-n{display:none;}');
  });

  test('a phone shows the label beside its dot, on the side that keeps it on the map and clear of the rest', () => {
    expect(phoneCss).not.toContain('.along-mark-label{display:none');
    expect(phoneCss).toMatch(/@media\(max-width:700px\)\{[\s\S]*\.td2 \.along-mark-label\{position:absolute;top:50%;left:calc\(100% \+ 6px\);/);
    expect(phoneCss).toContain('.td2 .along-mark--l .along-mark-label{left:auto;right:calc(100% + 6px);}');
    expect(phoneCss).toContain('.td2 .along-mark--t .along-mark-label{top:auto;bottom:calc(100% + 6px);');
    expect(phoneCss).toContain('.td2 .along-mark--b .along-mark-label{top:calc(100% + 6px);');
    // Right or left first, by which half of the map the dot is in.
    expect(page).toContain("const firstSide = spot.x < frame.left + frame.width / 2 ? ['r', 'l'] : ['l', 'r'];");
    // What a label keeps clear of: the photo, the buttons, the other marks.
    expect(page).toContain(".tl-phototile, .tl-photo-credit, .app-trail-thumb, .map-tools, .maplibregl-ctrl-top-right .maplibregl-ctrl, .map-corner > *,");
    // Softer: the water, hut and café marks and the place names on screen.
    expect(page).toContain("const marksOn = ['detail-water-layer', 'detail-huts-layer', 'detail-bars-layer'].filter(id => map.getLayer(id));");
    expect(page).toContain("+ soft.reduce((sum, o) => sum + overlap(r, o), 0) * 0.5;");
    expect(page).toContain('const dotsElsewhere = spots.filter(s => s !== spot).map(s => s.rect);');
    // The dot's place is read from the dot as drawn, not worked out from the map.
    expect(page).toContain("const drawn = rectOf(dot.el.querySelector('.along-mark-dot') || dot.el);");
    expect(page).not.toContain('map.project([dot.at[1], dot.at[0]])');
    // Two labels never cover each other: the set is chosen together, and
    // where no side is free the lower mark keeps its number only.
    expect(page).toContain('if(chosen.some(other => clash(choice.r, other.r))) return;');
    expect(page).toContain("const bare = { side:'bare', r:null, dx:0, cost:6000 - index * 1000 };");
    expect(phoneCss).toContain('.td2 .along-mark--bare .along-mark-label{visibility:hidden;}');
    // Placed again whenever the map has moved or changed size.
    expect(page).toContain("map.on('moveend', () => { placeSoon(); map.once('idle', placeSoon); });");
    expect(page).toContain("map.on('resize', placeSoon);");
  });

  test('the list card is gone: a tap on a dot lights its stretch where it is', () => {
    for(const gone of ['mapAlongCard', 'map-along', 'alongCard(']) expect(page).not.toContain(gone);
    for(const gone of ['map-along', '--along-h']) expect(css).not.toContain(gone);
    expect(page).toContain("select(el.classList.contains('is-on') ? null : p.kind);");
  });

  test('lanes and streets carry a real figure from the line', () => {
    const along = require('./trail-along-the-way.js');
    const source = read('trail-along-the-way.js');
    expect(source).toContain("label: tx('Lanes and streets'), km });");
    // The label on the map says how far, like the other two say how much.
    expect(page).toContain("const markLabel = p => p.kind === 'road' && p.km ? p.label + ' · ' + num(p.km) + ' km' : p.label;");
    expect(typeof along.marks).toBe('function');
  });

  test('Elevation is a button on the full-screen phone map that opens the strip', () => {
    expect(page).toContain("elevationBtn.id = 'mapElevationBtn';");
    expect(page).toContain("elevationBtn.setAttribute('aria-controls', 'tdElevationPanel');");
    expect(page).toContain('const show = usable && full && (!isPhoneMap() || elevationOpen);');
    expect(page).toContain('if(!on) elevationOpen = false;');
    const general = phoneCss.slice(0, phoneCss.indexOf('@media(max-width:700px){'));
    expect(general).toContain('.td2 .map-elevation-btn{display:none;}');
    expect(phoneCss).toContain('.td2 .trail-map-box.map-fs .map-elevation-btn{display:inline-flex;}');
    expect(phoneCss).toContain('.td2 .trail-map-box.map-fs>.td2-elev>.td2-mobile-card-toggle{display:none;}');
  });
});

describe('one column of icons on the map; map type on the full-screen map only', () => {
  const general = phoneCss.slice(0, phoneCss.indexOf('@media(max-width:700px){'));

  test('nothing sits under the map', () => {
    for(const gone of ['mapRow', 'map-row', 'paintMapRowFade', 'setLayerChipLabel']) expect(page).not.toContain(gone);
    expect(css).not.toContain('map-row');
  });

  test('"Water, huts and food" is one toggle, on from the start, that shows or hides the three together', () => {
    expect(page).toContain("detailsBtn.id = 'mapDetailsBtn';");
    expect(page).toContain("detailsBtn.setAttribute('aria-pressed', 'true');");
    expect(page).toContain("tx('Water, huts and food')");
    expect(page).toContain("const DETAIL_GROUPS = ['fountains', 'huts', 'food'];");
    expect(page).toContain('applyDetails = on => DETAIL_GROUPS.forEach(group => { poiStates[group] = on; applyPoiVisibility(group); });');
    // In the column before the map is ready; a tap then is kept.
    expect(page).toContain('if(applyDetails) applyDetails(on);');
    expect(page).toContain("const detailsOn = !detailsBtn || detailsBtn.getAttribute('aria-pressed') === 'true';");
    expect(page).toContain('const poiStates = { fountains: detailsOn, huts: detailsOn, food: detailsOn, places: false };');
    expect(read('detail-pois.js')).toContain("const DEFAULT_VISIBLE_GROUPS = new Set(['water', 'huts', 'food']);");
    // An icon with its name for screen readers and as a tooltip.
    expect(page).toContain("detailsBtn.setAttribute('aria-label', tx('Water, huts and food'));");
    expect(page).toContain("detailsBtn.title = tx('Water, huts and food');");
    // A dark green cell with a white icon when on, white when off.
    expect(general).toContain('.td2 .trail-map-box .map-tools>.map-details-btn.on{background:#3D5445;color:#fff;}');
    expect(general).toMatch(/\.td2 \.trail-map-box \.map-tools>button\{[^}]*background:#fff;[^}]*color:#27352B;/);
  });

  test('expand, the on/off and the hazard flag are one column, top right, icons only', () => {
    const template = read('trail.html');
    const column = template.slice(template.indexOf('<div id="mapTools" class="map-tools">'));
    expect(column.indexOf('id="mapExpandBtn"')).toBeGreaterThan(0);
    expect(column.indexOf('id="addReportBtn"')).toBeGreaterThan(column.indexOf('id="mapExpandBtn"'));
    expect(column.indexOf('id="addReportBtn"')).toBeLessThan(column.indexOf('</div>'));
    // Pages built before this change: the script gathers the two buttons.
    expect(page).toContain('[expandBtn, reportBtn].forEach(button => { if(button && button.parentNode !== mapTools) mapTools.appendChild(button); });');
    expect(page).toContain('if(reportBtn && reportBtn.parentNode === mapTools) mapTools.insertBefore(detailsBtn, reportBtn);');
    expect(general).toContain('.td2 .trail-map-box .map-tools{position:absolute;z-index:9;top:12px;right:12px;display:flex;flex-direction:column;overflow:hidden;');
    expect(general).toContain('.td2 .trail-map-box .map-tools>button+button{border-top:1px solid #E6E3D8;}');
    // A tap on one icon never reaches its neighbour: no enlarged tap area
    // from the shared phone rule inside the column.
    expect(general).toContain('.td2 #trailMapBox .map-tools>button::after{content:none;}');
    // Words stay for screen readers, clipped; tooltips name each button.
    expect(general).toContain('.td2 .trail-map-box .map-tools>button span{position:absolute;width:1px;height:1px;');
    expect(template).toContain('<span data-i18n="page.trailReport.reportAHazard">Report a hazard</span>');
    expect(page).toContain("if(reportBtn) reportBtn.title = tx('Report a hazard');");
    expect(page).toContain("if(expandBtn) expandBtn.title = on ? tx('Close map') : tx('Expand map');");
    // Zoom and find-me sit under the column, never on it.
    expect(css).toContain('.td2 .trail-map-box .maplibregl-ctrl-top-right{top:140px;}');
    expect(read('app-shell.css')).toContain('#trailMapBox:not(.map-fs) .map-tools{top:calc(12px + env(safe-area-inset-top,0px));}');
    // Nothing in the small map's bottom-left corner.
    expect(general).toContain('.td2 .map-corner{display:none;');
    expect(general).toContain('.td2 .trail-map-box.map-fs .map-corner{display:flex;}');
  });

  test('the old choices are gone from the page and the code: no panel, sheet, row or chips', () => {
    const template = read('trail.html');
    for(const gone of ['detailLayersPanel', 'nearbyMapBtn', 'routesToggle', 'fountainsToggle', 'hutsToggle', 'foodToggle', 'placesToggle', 'liftsToggle', 'contoursToggle', 'nearbyToggle']){
      expect(template).not.toContain(gone);
    }
    for(const gone of ["Toggle')", 'liftsVisible', 'renderAllLifts(map, {', 'loadContour', 'mapTypeBtn', 'map-type-menu', 'map-panel--sheet', 'map-sheet-h', 'setTypeOpen']){
      expect(page).not.toContain(gone);
    }
    // Pages built before this change still carry the old markup.
    expect(page).toContain("['detailLayersBtn', 'detailLayersPanel', 'nearbyMapBtn'].forEach(id => {");
    expect(general).toContain('.td2 .trail-map-box :is(#detailLayersBtn,#detailLayersPanel,.map-nearby-btn){display:none!important;}');
    // The marked routes stay on.
    expect(page).toContain('window.ORMAMapStyle.addHikingRoutes(map, {');
  });

  test('the map type is never on the small map; the full-screen map has it bottom left', () => {
    expect(general).toContain('.td2 .trail-map-box .td-layer-switch{display:none;}');
    expect(general).toContain('.td2 .trail-map-box.map-fs .map-corner .td-layer-switch{position:static;display:inline-flex;');
    expect(general).toContain('.td2 .trail-map-box.map-fs .map-corner .td-layer-switch button.on,.td2 .trail-map-box.map-fs .map-corner .td-layer-switch button[aria-pressed="true"]{background:#3D5445;color:#fff;}');
    expect(page).toContain('const typeHome = cornerHome();');
    expect(page).toContain('if(typeHome) typeHome.insertBefore(layerSwitch, typeHome.firstChild);');
  });

  test('a tap on Map or Satellite before the map is ready is kept and applied, and 3D waits greyed', () => {
    expect(page).toContain('if(applyBase(sat)) { waitingBase = null; return; }');
    expect(page).toContain("if(!alreadyWaiting) map.once('idle', applyWaitingBase);");
    expect(page).toContain('if(reliefBtn) reliefBtn.disabled = true;');
    expect(page).toContain('if(reliefToggle) reliefToggle.disabled = false;');
    expect(general).toContain('.td2 .trail-map-box.map-fs .map-corner .td-layer-switch button:disabled{opacity:.45;cursor:default;}');
  });

  test('the corner moves up when the elevation strip is open, and does not show while a hike is live', () => {
    expect(general).toContain('.td2 .trail-map-box.map-fs:has(>.td2-elev:not([hidden])) .map-corner{bottom:132px;}');
    expect(general).toContain('.td2 .trail-map-box.map-fs:has(.hk-live) .map-corner,.trail-map-box.loop-composer-active .map-corner{display:none!important;}');
    expect(general).toContain('.td2 .trail-map-box.map-fs:has(.hk-live) .map-details-btn{display:none!important;}');
  });

  test('the photo tile takes the top-left corner', () => {
    expect(general).toContain('html.tl-d .td2 .trail-map-box .tl-phototile{left:14px;}');
    // On a phone it sits right of the round back arrow (16 Dec 2026).
    expect(phoneCss).toContain('html.tl-d .td2 .trail-map-box .tl-phototile{left:64px;}');
    // The website's top bar stays on the trail page: no bottom tabs there (17 Dec 2026).
    expect(read('trail-layout.css')).not.toContain('html.tl-d body:has(.td2) .topnav{display:none;}');
    expect(read('trail-mobile.css')).toContain('html.orma-app body.mtrail-active .topnav{display:none;}');
    expect(read('trail-layout.js')).toContain("back.className = 'tl-back';");
    expect(read('trail-mobile.js')).not.toContain('mtrailTop');
  });

  test('water is only what lies within 150 m of the walk', () => {
    const pois = read('detail-pois.js');
    expect(pois).toContain('const NEAR_ROUTE_M = 150;');
    expect(pois).toContain("addPoiLayerSet('detail-water', PHONE_MAP ? near.filter(closeToRoute) : near, 'water');");
  });

  test('the other walks nearby have no switch, but one picked from the list under the map still shows on it', () => {
    expect(page.match(/visibility: isPhoneMap\(\) \? 'none' : 'visible'/g)).toHaveLength(2);
    expect(page).toContain('window._dolopawsFocusNearbyWalk = id => focusNearbyWalk(id, { fit: true });');
    expect(page).toContain("map.on('click', 'nearby-trail-points-circle', openNearbyPopup);");
  });

  test('the new wording has Italian', () => {
    for(const phrase of ['Water, huts and food', 'Elevation', 'Photo of this walk', 'Close']){
      expect(italian).toContain(`"${phrase}":`);
    }
  });
});

describe('the phone trail map: fewer buttons', () => {
  test('no zoom buttons on a phone, no photo tile on the full-screen map or in the app', () => {
    expect(phoneCss).toContain('.maplibregl-ctrl-zoom-in,.td2 .trail-map-box .maplibregl-ctrl-zoom-out{display:none;}');
    expect(phoneCss).toContain('html.tl-d .trail-map-box.map-fs .tl-phototile{display:none;}');
    expect(read('app-shell.css')).toContain('html.orma-app body .td2 .tl-phototile{display:none !important;}');
    expect(read('app-shell.css')).toContain('html.orma-app body .td2.app-trail-map .app-trail-thumb{display:none;}');
    expect(read('app-shell.css')).not.toContain('#addReportBtn{display:none');
  });

  test("the photo's credit shows under the tile without opening the photo, links included (owner, 24 Dec 2026)", () => {
    expect(page).toContain("caption.className='tl-photo-credit';");
    expect(page).toContain('caption.append(...creditText.cloneNode(true).childNodes);');
    expect(page).toContain('tile.after(caption);');
    // Not for a route map or a drawing: those say "Photo wanted" instead.
    expect(page).toContain('if(tile && creditText && credit && !credit.notAPhoto && !window.DoloPawsPhotoProvenance.needsPhoto(t)){');
    expect(read('trail-layout.css')).toContain('html.tl-d .tl-phototile[hidden] + .tl-photo-credit{display:none;}');
    expect(phoneCss).toContain('html.tl-d .trail-map-box.map-fs .tl-photo-credit{display:none;}');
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
    // The column, top right, is 54 px of the right edge.
    expect(page).toContain('right: 64,');
  });
});
