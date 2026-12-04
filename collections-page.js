(function(){
  'use strict';
  // A walk's name as the reader sees it (i18n.js); search also keeps the English one.
  function trailDisplayName(trail){ var i18n = typeof window !== 'undefined' && window.DoloPawsI18n; return i18n && typeof i18n.trailName === 'function' ? i18n.trailName(trail) : String((trail && trail.name) || ''); }

  // Script-written wording goes through i18n.js; the English sentence is its own key.
  function tx(text, vars){
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
  }
  // A number as the reader writes it (6,7 km in Italian); English is unchanged.
  function num(value){ const i18n = typeof window!=='undefined' && window.DoloPawsI18n; return i18n && typeof i18n.num==='function' ? i18n.num(value) : value; }

  // Zoom at which the marked hiking network stops being clutter and starts
  // being wayfinding. Shared with the trail detail map.
  const NETWORK_MIN_ZOOM = 13.5;
  const api = window.DoloPawsCollections;
  const grid = document.getElementById('collectionsGrid');
  if(!api || !grid || typeof trails === 'undefined') return;
  if(window.DoloPawsRegions) window.DoloPawsRegions.assign(trails);
  const countrySelect = document.getElementById('collectionCountrySelect');
  const regionSelect = document.getElementById('collectionRegionSelect');
  const valleySelect = document.getElementById('collectionValleySelect');
  const countryDropdown = window.OrmaAreaDropdown.enhance(countrySelect);
  const regionDropdown = window.OrmaAreaDropdown.enhance(regionSelect);
  const valleyDropdown = window.OrmaAreaDropdown.enhance(valleySelect);
  const resultCount = document.getElementById('collectionResultCount');
  const clear = document.getElementById('collectionFiltersClear');
  const search = document.getElementById('collectionSearch');
  const themeButtons = Array.from(document.querySelectorAll('[data-collection-theme]'));

  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, char => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
  })[char]);
  const trailHref = trail => `trail.html?id=${encodeURIComponent((window.DoloPawsRegionalData && window.DoloPawsRegionalData.slugFor ? window.DoloPawsRegionalData.slugFor(trail.id) : (trail.id)))}&from=collections.html`;
  let country = 'all';
  let region = 'all';
  let valley = 'all';
  let query = '';
  const requestedCollectionId = new URLSearchParams(window.location.search).get('collection');
  let expandedCollectionId = api.get(requestedCollectionId) ? requestedCollectionId : null;
  let expandedCollectionView = new URLSearchParams(window.location.search).get('view') === 'map' ? 'map' : 'trails';
  let activeMap = null;
  let renderGeneration = 0;
  const themes = new Set();
  const difficultyLabel = value => ({
    'low-risk':tx('Low risk'),
    moderate:tx('Moderate risk'),
    caution:tx('Higher risk'),
  })[value] || tx('Difficulty not rated');
  // Route colour answers "how well does this walk suit the dog", never "how
  // hard is this trail", the same question, palette and thresholds as the
  // homepage and trail detail maps. This replaces a third near-identical
  // green/amber/red keyed on safetyLevel, which read as a match tier on a page
  // that showed no scores at all.
  //
  // Before anyone adds a dog we score against the medium-dog guest profile the
  // site already tells visitors about, rather than switching to a different
  // meaning when signed out.
  // Scored against the signed-in dog when there is one, and the medium-dog
  // guest profile otherwise. Colouring everyone by the guest profile would
  // leave this map answering "does this suit a generic dog" while every other
  // ORMA surface answers "does this suit yours", the same defect, one layer
  // down, that this palette clean-up existed to remove.
  let matchSubject = null;                    // null until a dog profile resolves
  const repaintOnSubjectChange = new Set();

  function trailMatchScore(trail){
    const scoring = window.DoloPawsScoring;
    if(!scoring || typeof scoring.scoreTrail !== 'function') return null;
    const conditions = window.ORMAScoringConditions && window.ORMAScoringConditions.forTrail(trail);
    try{ return scoring.scoreTrail(trail, matchSubject || scoring.GUEST_SUBJECT, conditions); }
    catch(error){ return null; }
  }
  function matchColour(trail){
    return window.ORMAMapStyle
      ? window.ORMAMapStyle.matchColour(trailMatchScore(trail))
      : '#6B796F';
  }

  // Auth resolves after first paint, so a map drawn with the guest profile has
  // to recolour rather than stay wrong for the rest of the session.
  function subjectFor(profile){
    return typeof effectiveOverrides === 'function' ? effectiveOverrides(profile, null) : profile;
  }
  // A guest's dog lives on the device (dolopaws-pending-dog-profile) until
  // they sign up; the homepage, trail pages, Browse and Compare all score for
  // it, so the map colours here must too, or the banner offers to save Pip
  // above a map coloured for a medium dog.
  function deviceDogProfile(){
    try {
      const profile = JSON.parse(localStorage.getItem('dolopaws-pending-dog-profile') || 'null');
      return profile && typeof profile.name === 'string' && profile.name.trim() ? profile : null;
    } catch(error){ return null; }
  }
  function applyMatchSubject(next){
    matchSubject = next;
    repaintOnSubjectChange.forEach(repaint => { try{ repaint(); }catch(error){} });
  }
  function resolveMatchSubject(){
    const auth = window.DoloPawsAuth;
    if(!auth || !auth.currentUser || typeof auth.getDogProfile !== 'function'){
      const device = deviceDogProfile();
      if(device) applyMatchSubject(subjectFor(device));
      return;
    }
    auth.getDogProfile().then(profile => {
      if(!profile) return;
      applyMatchSubject(subjectFor(profile));
    }).catch(() => {});
  }
  resolveMatchSubject();
  window.addEventListener('dolopaws-auth-changed', resolveMatchSubject);

  const COUNTRIES = [
    { value:'all', label:tx('All countries') },
    { value:'IT', label:tx('Italy') },
    { value:'FR', label:tx('France') },
    { value:'AT', label:tx('Austria') },
    { value:'CH', label:tx('Switzerland') },
    { value:'DE', label:tx('Germany') },
  ];
  const REGIONS = [
    { value:'all', label:tx('All regions'), countryCode:'all' },
    { value:'dolomites', label:tx('Dolomites'), countryCode:'IT' },
    { value:'savoy', label:tx('Savoy'), countryCode:'FR' },
    { value:'lombardy', label:tx('Lombardy'), countryCode:'IT' },
    { value:'friuli', label:'Friuli Venezia Giulia', countryCode:'IT' },
    { value:'aosta', label:'Valle d\'Aosta', countryCode:'IT' },
    { value:'piedmont', label:tx('Piedmont'), countryCode:'IT' },
    { value:'veneto', label:tx('Veneto'), countryCode:'IT' },
    { value:'liguria', label:tx('Liguria'), countryCode:'IT' },
    { value:'frenchalps', label:tx('French Alps'), countryCode:'FR' },
    { value:'tyrol', label:tx('Tyrol & Carinthia'), countryCode:'AT' },
    { value:'switzerland', label:tx('Switzerland'), countryCode:'CH' },
    { value:'bavaria', label:tx('Bavarian Alps'), countryCode:'DE' },
  ];

  const THEME_MATCHERS = {
    gentle: collection => /gentler|short|flat|modest|easier/i.test(`${collection.id} ${collection.title} ${collection.subtitle}`),
    summer: collection => /hot-day|warmer|shade|water|woodland/i.test(`${collection.id} ${collection.title} ${collection.subtitle} ${collection.chips.join(' ')}`),
    scenic: collection => /lake|lakeside|woodland|scenery|high-level/i.test(`${collection.id} ${collection.title} ${collection.subtitle} ${collection.chips.join(' ')}`),
  };
  // A walk along a ski or sled run sits out its off-season, as on the trail
  // list (trail-season-words.js hiddenThisMonth).
  const seasonWords = window.DoloPawsTrailSeasonWords;
  const month = new Date().getMonth() + 1;
  const offeredNow = trail => !(seasonWords && trail.season && seasonWords.hiddenThisMonth(trail.season, month));
  const trailsFor = collection => api.trailsFor(collection, trails).filter(offeredNow);
  // The walks of a collection sitting out this month, said after the count so
  // the card never promises more walks than it shows: "6 more back in June".
  const laterNote = collection => {
    const later = api.trailsFor(collection, trails).filter(trail => !offeredNow(trail));
    if(!later.length) return '';
    const n = later.length;
    const backs = later.map(trail => seasonWords.backInSeason(trail.season, month));
    if(backs.some(back => !back)) return n === 1 ? tx('1 more out of season') : tx('{n} more out of season', { n });
    const after = back => (back - month + 12) % 12;
    const first = backs.reduce((a, b) => after(b) < after(a) ? b : a);
    const name = seasonWords.monthName(first);
    if(n === 1) return tx('1 more back in {month}', { month:name });
    return backs.every(back => back === first) ? tx('{n} more back in {month}', { n, month:name }) : tx('{n} more back from {month}', { n, month:name });
  };
  const regionCountry = region => (REGIONS.find(item => item.value === region) || { countryCode:'IT' }).countryCode;
  const trailInArea = trail => (country === 'all' || regionCountry(trail.region) === country)
    && (region === 'all' || trail.region === region);
  const collectionInValley = collection => valley === 'all'
    || trailsFor(collection).some(trail => trail.valley === valley);
  function matches(collection){
    const searchable = `${collection.title} ${collection.subtitle} ${collection.description} ${collection.regionLabel} ${collection.country} ${collection.chips.join(' ')}`.toLowerCase();
    return (country === 'all' || collection.countryCode === country)
      && (region === 'all' || collection.region === region)
      && collectionInValley(collection)
      && (!query || searchable.includes(query))
      && (!themes.size || Array.from(themes).some(theme => THEME_MATCHERS[theme](collection)));
  }
  function countForCountry(value){
    return api.all().filter(item => value === 'all' || item.countryCode === value).length;
  }
  function countForRegion(value){
    return api.all().filter(item => (country === 'all' || item.countryCode === country)
      && (value === 'all' || item.region === value)).length;
  }
  function option(item, count){
    const el = document.createElement('option');
    el.value = item.value;
    el.textContent = `${item.label} (${count})`;
    return el;
  }
  function compactAreaTrigger(select){
    const label = select && select.closest('.area-select-shell')?.querySelector('.area-select-trigger__label');
    const selected = select && select.options[select.selectedIndex];
    if(label && selected) label.textContent = selected.textContent.replace(/\s+\(\d+\)$/, '');
  }
  function valleyEntries(){
    const counts = new Map();
    trails.filter(trailInArea).forEach(trail => {
      if(!trail.valley) return;
      const collections = api.all().filter(collection => trailsFor(collection).some(item => item.id === trail.id));
      if(collections.length) counts.set(trail.valley, new Set([
        ...(counts.get(trail.valley) || []),
        ...collections.map(collection => collection.id),
      ]));
    });
    return [...counts.entries()]
      .map(([name, ids]) => [name, ids.size])
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }
  function renderAreaFilters(){
    // Audit 5: a place with no collection is not offered (it was listed as
    // "Austria (0)"), unless it is the one already chosen.
    countrySelect.replaceChildren(...COUNTRIES
      .filter(item => item.value === 'all' || item.value === country || countForCountry(item.value) > 0)
      .map(item => option(item, countForCountry(item.value))));
    countrySelect.value = country;
    countryDropdown.refresh();
    compactAreaTrigger(countrySelect);
    // A region with no published walk yet (the manifest says) is not offered.
    const manifestRegions = window.DoloPawsRegionManifest && window.DoloPawsRegionManifest.regions;
    const availableRegions = REGIONS.filter(item => item.value === 'all'
      || ((country === 'all' || item.countryCode === country)
        && (!manifestRegions || !manifestRegions[item.value] || manifestRegions[item.value].trailCount > 0 || item.value === region)
        && (item.value === region || countForRegion(item.value) > 0)
        // The Switzerland region is the Switzerland country: offered once.
        && (item.value === region || !COUNTRIES.some(c => c.label === item.label))));
    regionSelect.replaceChildren(...availableRegions.map(item => option(item, countForRegion(item.value))));
    regionSelect.value = region;
    regionDropdown.refresh();
    compactAreaTrigger(regionSelect);
    const valleys = valleyEntries();
    if(valley !== 'all' && !valleys.some(([name]) => name === valley)) valley = 'all';
    // The valleys appear once a region is picked (or a country with one).
    const countryRegions = REGIONS.filter(item => item.value !== 'all' && item.countryCode === country);
    const valleyShell = valleySelect.closest('.collection-area-filter');
    if(valleyShell) valleyShell.hidden = !(region !== 'all' || countryRegions.length === 1 || valley !== 'all');
    const areaCollectionCount = api.all().filter(collection => (country === 'all' || collection.countryCode === country)
      && (region === 'all' || collection.region === region)).length;
    valleySelect.replaceChildren(
      option({ value:'all', label:tx('All valleys') }, areaCollectionCount),
      ...valleys.map(([name, count]) => option({ value:name, label:tx(name) }, count)),
    );
    valleySelect.value = valley;
    valleyDropdown.refresh();
    compactAreaTrigger(valleySelect);
  }
  function usablePath(trail){
    return Array.isArray(trail.path) && trail.path.length > 1
      && trail.path.every(point => Array.isArray(point) && Number.isFinite(Number(point[0])) && Number.isFinite(Number(point[1])));
  }
  function startCoordinates(trail){
    if(trail.startPoint && Number.isFinite(Number(trail.startPoint.lat)) && Number.isFinite(Number(trail.startPoint.lng))){
      return [Number(trail.startPoint.lng), Number(trail.startPoint.lat)];
    }
    if(usablePath(trail)) return [Number(trail.path[0][1]), Number(trail.path[0][0])];
    if(Number.isFinite(Number(trail.lng)) && Number.isFinite(Number(trail.lat))) return [Number(trail.lng), Number(trail.lat)];
    return null;
  }
  function routeBounds(maplibre, trail){
    const bounds = new maplibre.LngLatBounds();
    if(usablePath(trail)) trail.path.forEach(([lat, lng]) => bounds.extend([Number(lng), Number(lat)]));
    else {
      const start = startCoordinates(trail);
      if(start) bounds.extend(start);
    }
    return bounds;
  }
  function destroyActiveMap(){
    if(activeMap){
      activeMap.remove();
      activeMap = null;
      // Repaints close over the map that is going away.
      repaintOnSubjectChange.clear();
    }
  }
  function updateCollectionUrl(collectionId, mode = 'push', view = expandedCollectionView){
    const url = new URL(window.location.href);
    if(collectionId){
      url.searchParams.set('collection', collectionId);
      if(view === 'map') url.searchParams.set('view', 'map');
      else url.searchParams.delete('view');
    }else{
      url.searchParams.delete('collection');
      url.searchParams.delete('view');
    }
    window.history[mode === 'replace' ? 'replaceState' : 'pushState']({ collection:collectionId }, '', url);
  }
  // Focus emphasis has to keep the zoom ramp: setting a flat pixel width here
  // would snap the corridor back to a hairline the moment a trail is picked.
  const CORRIDOR_WIDTH = ['interpolate',['linear'],['zoom'],7,4.5,10,9,13,14,16,19];
  const CORRIDOR_WIDTH_FOCUS = ['interpolate',['linear'],['zoom'],7,6,10,12,13,18,16,24];
  const CORRIDOR_OPACITY = .62;
  function focusMapTrail(map, trailId){
    if(!map || !map.getLayer('collection-inline-routes-line')) return;
    map.setPaintProperty('collection-inline-routes-line', 'line-width',
      ['case',['==',['get','id'],trailId], CORRIDOR_WIDTH_FOCUS, CORRIDOR_WIDTH]);
    map.setPaintProperty('collection-inline-routes-line', 'line-opacity',
      ['case',['==',['get','id'],trailId], .78, .3]);
  }
  function clearMapTrailFocus(map){
    if(!map || !map.getLayer('collection-inline-routes-line')) return;
    map.setPaintProperty('collection-inline-routes-line', 'line-width', CORRIDOR_WIDTH);
    map.setPaintProperty('collection-inline-routes-line', 'line-opacity', CORRIDOR_OPACITY);
  }
  function mapTrailCardHtml(trail, index){
    const difficulty = ['low-risk','moderate','caution'].includes(trail.safetyLevel) ? trail.safetyLevel : 'unknown';
    const meta = [
      difficultyLabel(trail.safetyLevel),
      Number.isFinite(trail.distance) ? `${num(trail.distance)} km` : null,
      trail.valley ? tx(trail.valley) : (trail.area || null),
    ].filter(Boolean).join(' · ');
    return `<a class="collection-map-trail-card" href="${trailHref(trail)}">
      <span class="collection-map-trail-card__index" data-difficulty="${difficulty}">${index + 1}</span>
      <span class="collection-map-trail-card__copy"><strong>${esc(trailDisplayName(trail))}</strong><small>${esc(meta)}</small></span>
      <span class="collection-map-trail-card__arrow" aria-hidden="true">→</span>
    </a>`;
  }
  function initCollectionMap(collection, collectionTrails, generation){
    const mapEl = document.getElementById(`collection-inline-map-${collection.id}`);
    if(!mapEl || !window.DoloPawsMapRuntime) return;
    window.DoloPawsMapRuntime.whenVisible(mapEl, () => {
      if(generation !== renderGeneration || !document.body.contains(mapEl) || typeof maplibregl === 'undefined') return null;
      const firstStart = collectionTrails.map(startCoordinates).find(Boolean) || [11.9,46.55];
      const map = new maplibregl.Map({
        locale:window.DoloPawsMapRuntime.mapLocale && window.DoloPawsMapRuntime.mapLocale(),
        container:mapEl,
        style:'https://tiles.openfreemap.org/styles/liberty',
        center:firstStart,
        zoom:9,
        scrollZoom:false,
        attributionControl:false,
      });
      activeMap = map;
      map.addControl(new maplibregl.NavigationControl({ showCompass:false }), 'top-right');
      map.addControl(new maplibregl.AttributionControl({ compact:true }), 'bottom-right');
      map.on('load', () => {
        if(generation !== renderGeneration) return;
        const attribution = mapEl.querySelector('.maplibregl-ctrl-attrib');
        if(attribution){
          attribution.classList.add('maplibregl-compact');
          attribution.classList.remove('maplibregl-compact-show');
          attribution.querySelector('button')?.setAttribute('aria-expanded', 'false');
        }
        const features = collectionTrails.filter(usablePath).map(trail => ({
          type:'Feature',
          properties:{ id:trail.id, name:trailDisplayName(trail), colour:matchColour(trail) },
          geometry:{ type:'LineString', coordinates:trail.path.map(([lat,lng]) => [Number(lng),Number(lat)]) },
        }));
        // Same cartography as every other ORMA map: the marked hiking network
        // as dashed grey routes with their numbers, a quietened base, and each
        // collection route as a cased corridor over the dashed lines and under
        // their numbers, so the routes stay the only colour on the map.
        const style = window.ORMAMapStyle;
        if(style) style.quietBasemap(map);
        if(style) style.addHikingRoutes(map, {
            beforeId: style.firstLabelLayerId(map),
            // This map opens at zoom 9 to frame a whole collection, and has no
            // layers control. Holding the network back until you zoom in keeps
            // the browse view calm without hiding anything behind a control
            // that does not exist here, zooming in is the affordance.
            minzoom: NETWORK_MIN_ZOOM,
          });
        const beneath = style ? style.walkLineBeforeId(map) : undefined;
        const mapMarkerElements = [];
        map.addSource('collection-inline-routes', { type:'geojson', data:{ type:'FeatureCollection', features } });
        // If the dog profile lands after this map is drawn, restyle it in place
        // rather than leaving it coloured for a generic dog all session. Cleared
        // with the map in resetActiveMap().
        const repaintMatchColours = () => {
          const source = map.getSource('collection-inline-routes');
          if(source){
            source.setData({
              type:'FeatureCollection',
              features: features.map(feature => ({
                ...feature,
                properties:{ ...feature.properties, colour: matchColour(trailsByFeatureId.get(feature.properties.id)) },
              })),
            });
          }
          mapMarkerElements.forEach(({ element, trail }) => {
            element.style.setProperty('--route-colour', matchColour(trail));
          });
        };
        repaintOnSubjectChange.add(repaintMatchColours);
        map.addLayer({ id:'collection-inline-routes-hit', type:'line', source:'collection-inline-routes', layout:{ 'line-join':'round','line-cap':'round' }, paint:{ 'line-color':'#000000','line-width':22,'line-opacity':0 } }, beneath);
        map.addLayer({ id:'collection-inline-routes-casing', type:'line', source:'collection-inline-routes', layout:{ 'line-join':'round','line-cap':'round' }, paint:{ 'line-color':'#FFFFFF','line-opacity':.9,'line-width':['interpolate',['linear'],['zoom'],7,7,10,13,13,19,16,25] } }, beneath);
        // A touch more opaque than a single-route map: several coloured
        // corridors share this view and must stay distinguishable.
        map.addLayer({ id:'collection-inline-routes-line', type:'line', source:'collection-inline-routes', layout:{ 'line-join':'round','line-cap':'round' }, paint:{ 'line-color':['get','colour'],'line-opacity':CORRIDOR_OPACITY,'line-width':CORRIDOR_WIDTH } }, beneath);
        const trailsById = new Map(collectionTrails.map((trail,index) => [trail.id,{ trail,index }]));
          const trailsByFeatureId = new Map(collectionTrails.map(trail => [trail.id, trail]));
        map.on('mouseenter', 'collection-inline-routes-hit', () => { map.getCanvas().style.cursor = 'pointer'; });
        map.on('mouseleave', 'collection-inline-routes-hit', () => { map.getCanvas().style.cursor = ''; });
        map.on('click', 'collection-inline-routes-hit', event => {
          const feature = event.features && event.features[0];
          const match = feature && trailsById.get(feature.properties.id);
          if(!match) return;
          focusMapTrail(map, match.trail.id);
          new maplibregl.Popup({ offset:12, maxWidth:'310px', className:'collection-map-trail-popup' })
            .setLngLat(event.lngLat)
            .setHTML(mapTrailCardHtml(match.trail, match.index))
            .addTo(map);
        });
        const allBounds = new maplibregl.LngLatBounds();
        collectionTrails.forEach((trail,index) => {
          const bounds = routeBounds(maplibregl, trail);
          if(!bounds.isEmpty()){
            allBounds.extend(bounds.getSouthWest());
            allBounds.extend(bounds.getNorthEast());
          }
          const start = startCoordinates(trail);
          if(!start) return;
          const marker = document.createElement('button');
          marker.type = 'button';
          marker.className = 'collection-map-marker';
          marker.style.setProperty('--route-colour', matchColour(trail));
          mapMarkerElements.push({ element:marker, trail });
          marker.textContent = index + 1;
          marker.setAttribute('aria-label', `${trailDisplayName(trail)}, ${difficultyLabel(trail.safetyLevel)}`);
          marker.addEventListener('click', () => focusMapTrail(map, trail.id));
          new maplibregl.Marker({ element:marker })
            .setLngLat(start)
            .setPopup(new maplibregl.Popup({ offset:18, maxWidth:'310px', className:'collection-map-trail-popup' }).setHTML(mapTrailCardHtml(trail,index)))
            .addTo(map);
        });
        if(!allBounds.isEmpty()) map.fitBounds(allBounds, { padding:48, maxZoom:12 });
        document.querySelectorAll(`[data-collection-card="${collection.id}"] [data-inline-map-trail]`).forEach(link => {
          link.addEventListener('mouseenter', () => focusMapTrail(map, link.dataset.inlineMapTrail));
          link.addEventListener('focus', () => focusMapTrail(map, link.dataset.inlineMapTrail));
          link.addEventListener('mouseleave', () => clearMapTrailFocus(map));
          link.addEventListener('blur', () => clearMapTrailFocus(map));
        });
      });
      return map;
    }, { rootMargin:'260px 0px' });
  }
  function trailRow(trail, index){
    const difficulty = ['low-risk','moderate','caution'].includes(trail.safetyLevel) ? trail.safetyLevel : 'unknown';
    const meta = [
      difficultyLabel(trail.safetyLevel),
      Number.isFinite(trail.distance) ? `${num(trail.distance)} km` : null,
      trail.valley ? tx(trail.valley) : (trail.area || null),
    ].filter(Boolean).join(' · ');
    return `<a class="collection-inline-trail" href="${trailHref(trail)}" data-inline-map-trail="${esc(trail.id)}">
      <span class="collection-inline-trail__index" data-difficulty="${difficulty}" aria-label="${tx('Trail {n}: {difficulty}', { n:index + 1, difficulty:esc(difficultyLabel(trail.safetyLevel)) })}">${index + 1}</span>
      <span class="collection-inline-trail__copy">
        <strong>${esc(trailDisplayName(trail))}</strong>
        ${meta ? `<small>${esc(meta)}</small>` : ''}
      </span>
      <span class="collection-inline-trail__arrow" aria-hidden="true">→</span>
    </a>`;
  }
  // A cover photograph is the work of whoever took it, and a licence that asks
  // for attribution asks for it wherever the work appears -- not only on the
  // trail page that happens to use the same file. Two of these covers are
  // CC BY-SA and were being shown with no credit at all.
  //
  // Derived from the trail that owns the image rather than restated in
  // collections-data, so changing a trail's cover carries its credit across
  // instead of leaving a stale name behind.
  function coverCredit(collection){
    const cover = collection && collection.coverImage;
    if(!cover) return null;
    const owner = trails.find(trail => trail.imageIcon === cover || trail.heroImage === cover);
    if(!owner) return null;
    // The same condition the trail page uses: spell out photographer and
    // licence only for work that came from somewhere, which is the work whose
    // licence asks to be named. Our own photographs have no source page, and
    // spelling them out reads "ORMA original by ORMA - ORMA-owned".
    if(owner.imageSourcePage && owner.imageCreator && owner.imageLicence) return {
      title: typeof owner.imageCredit === 'string' ? owner.imageCredit : owner.name,
      creator: owner.imageCreator,
      licence: owner.imageLicence,
      licenceUrl: owner.imageLicenceUrl || '',
      sourcePage: owner.imageSourcePage,
    };
    // Everything else shows its credit text as written, which is what the trail
    // page shows too. Older entries keep the whole attribution in that one
    // string -- "Mangatome, CC BY-SA 3.0, via Wikimedia Commons" -- and two of
    // these covers are CC BY-SA, so the text is the attribution, not a label.
    const credit = owner.imageCredit;
    const text = typeof credit === 'string' ? credit : (credit && credit.text);
    if(!text) return null;
    return { text, sourcePage: (credit && credit.url) || owner.imageSourcePage || '' };
  }

  function coverCreditHtml(collection){
    const credit = coverCredit(collection);
    if(!credit) return '';
    if(credit.text){
      const whole = credit.sourcePage
        ? `<a href="${esc(credit.sourcePage)}" rel="noopener nofollow">${esc(tx(credit.text))}</a>`
        : esc(tx(credit.text));
      return `<p class="collection-list-card__credit">${tx('Cover: {credit}', { credit:whole })}</p>`;
    }
    const title = credit.sourcePage
      ? `<a href="${esc(credit.sourcePage)}" rel="noopener nofollow">${esc(tx(credit.title))}</a>`
      : esc(tx(credit.title));
    const licence = credit.licenceUrl
      ? `<a href="${esc(credit.licenceUrl)}" rel="license noopener">${esc(credit.licence)}</a>`
      : esc(credit.licence);
    return `<p class="collection-list-card__credit">${tx('Cover: {title} by {creator}', { title, creator:esc(credit.creator) })} · ${licence}</p>`;
  }

  function card(collection){
    const collectionTrails = trailsFor(collection);
    const count = collectionTrails.length;
    const isOpen = expandedCollectionId === collection.id;
    const detailsId = `collection-inline-details-${collection.id}`;
    return `<article class="simple-card collection-list-card${isOpen ? ' is-open' : ''}" data-collection-card="${esc(collection.id)}">
      <div class="photo collection-list-card__photo" style="background-image:url('${esc(collection.coverImage)}')" aria-hidden="true"></div>
      <div class="simple-card__main">
        <div class="name">${esc(collection.title)}</div>
        <div class="simple-card__meta">${esc(collection.regionLabel)} · ${esc(collection.country)} · ${count === 1 ? tx('{n} trail', { n:count }) : tx('{n} trails', { n:count })}${laterNote(collection) ? ` · ${esc(laterNote(collection))}` : ''}</div>
      </div>
      <p class="collection-list-card__summary">${esc(collection.subtitle)}</p>
      ${coverCreditHtml(collection)}
      <div class="simple-card__match collection-list-card__scope">
        <button type="button" class="collection-list-card__expand" data-collection-expand="${esc(collection.id)}" aria-expanded="${isOpen}" aria-controls="${detailsId}">
          <span>${isOpen && expandedCollectionView === 'trails' ? tx('Hide trails') : tx('Show trails')}</span>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5.5 7.5 4.5 4.5 4.5-4.5"/></svg>
        </button>
        <button type="button" class="collection-list-card__map-action" data-collection-map-open="${esc(collection.id)}" aria-expanded="${isOpen && expandedCollectionView === 'map'}" aria-controls="collection-inline-map-wrap-${esc(collection.id)}">
          <span>${isOpen && expandedCollectionView === 'map' ? tx('Hide map') : tx('Show map')}</span>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 5.2 8 3l4 2 4.5-2.2v12L12 17l-4-2-4.5 2.2zM8 3v12M12 5v12"/></svg>
        </button>
      </div>
      <div class="collection-list-card__details" id="${detailsId}"${isOpen ? '' : ' hidden'}>
        ${isOpen ? `
        <div class="collection-list-card__details-head">
          <span>${expandedCollectionView === 'map' ? tx('Select a numbered route or marker to preview its trail.') : tx('Choose a trail to open its full details.')}</span>
        </div>
        <div class="collection-inline-workspace" data-collection-view="${expandedCollectionView}">
          ${expandedCollectionView === 'trails' ? `<div class="collection-inline-trails">${collectionTrails.map(trailRow).join('')}</div>` : ''}
          ${expandedCollectionView === 'map' ? `<div class="collection-inline-map-wrap is-visible" id="collection-inline-map-wrap-${esc(collection.id)}">
            <div id="collection-inline-map-${esc(collection.id)}" class="collection-trail-map collection-inline-map" aria-label="${tx('Map showing the trails in {title}', { title:esc(collection.title) })}"><div class="collection-map-loading">${tx('Loading collection map…')}</div></div>
            <div class="collection-inline-map-key" aria-label="${tx('Difficulty colours')}"><span><i data-difficulty="low-risk"></i>${tx('Low risk')}</span><span><i data-difficulty="moderate"></i>${tx('Moderate risk')}</span><span><i data-difficulty="caution"></i>${tx('Higher risk')}</span></div>
          </div>` : ''}
        </div>
        ` : ''}
      </div>
    </article>`;
  }
  function render(){
    destroyActiveMap();
    renderGeneration += 1;
    const generation = renderGeneration;
    renderAreaFilters();
    const filtered = api.all().filter(matches);
    if(expandedCollectionId && !filtered.some(collection => collection.id === expandedCollectionId)){
      expandedCollectionId = null;
      updateCollectionUrl(null, 'replace');
    }
    grid.innerHTML = filtered.map(card).join('');
    resultCount.textContent = filtered.length === 1 ? tx('{n} collection', { n:filtered.length }) : tx('{n} collections', { n:filtered.length });
    themeButtons.forEach(button => button.setAttribute('aria-pressed', String(themes.has(button.dataset.collectionTheme))));
    clear.hidden = country === 'all' && region === 'all' && valley === 'all' && !query && themes.size === 0;
    if(expandedCollectionId && expandedCollectionView === 'map'){
      const collection = api.get(expandedCollectionId);
      if(collection) initCollectionMap(collection, trailsFor(collection), generation);
    }
  }
  countrySelect.addEventListener('change', () => {
    country = countrySelect.value;
    const selectedRegion = REGIONS.find(item => item.value === region);
    if(selectedRegion && selectedRegion.countryCode !== 'all' && selectedRegion.countryCode !== country) region = 'all';
    valley = 'all';
    render();
  });
  regionSelect.addEventListener('change', () => {
    region = regionSelect.value;
    const selectedRegion = REGIONS.find(item => item.value === region);
    if(selectedRegion && selectedRegion.countryCode !== 'all') country = selectedRegion.countryCode;
    valley = 'all';
    render();
  });
  valleySelect.addEventListener('change', () => { valley = valleySelect.value; render(); });
  themeButtons.forEach(button => button.addEventListener('click', () => {
    const theme = button.dataset.collectionTheme;
    if(themes.has(theme)) themes.delete(theme); else themes.add(theme);
    render();
  }));
  grid.addEventListener('click', event => {
    const button = event.target.closest('[data-collection-expand]');
    if(button){
      const collectionId = button.dataset.collectionExpand;
      const shouldClose = expandedCollectionId === collectionId && expandedCollectionView === 'trails';
      expandedCollectionId = shouldClose ? null : collectionId;
      expandedCollectionView = 'trails';
      updateCollectionUrl(expandedCollectionId);
      render();
      return;
    }
    const mapButton = event.target.closest('[data-collection-map-open]');
    if(!mapButton) return;
    const collectionId = mapButton.dataset.collectionMapOpen;
    const shouldClose = expandedCollectionId === collectionId && expandedCollectionView === 'map';
    expandedCollectionId = shouldClose ? null : collectionId;
    expandedCollectionView = 'map';
    updateCollectionUrl(expandedCollectionId);
    render();
    if(expandedCollectionId) window.requestAnimationFrame(() => document.getElementById(mapButton.getAttribute('aria-controls'))?.scrollIntoView({ block:'nearest' }));
  });
  window.addEventListener('popstate', () => {
    const params = new URLSearchParams(window.location.search);
    const collectionId = params.get('collection');
    expandedCollectionId = api.get(collectionId) ? collectionId : null;
    expandedCollectionView = params.get('view') === 'map' ? 'map' : 'trails';
    render();
  });
  search.addEventListener('input', () => { query = search.value.trim().toLowerCase(); render(); });
  clear.addEventListener('click', () => {
    country = 'all'; region = 'all'; valley = 'all'; query = ''; themes.clear(); search.value = ''; render();
  });
  render();
  if(expandedCollectionId){
    window.requestAnimationFrame(() => document.querySelector(`[data-collection-card="${expandedCollectionId}"]`)?.scrollIntoView({ block:'start' }));
  }
})();
