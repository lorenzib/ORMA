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

  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, char => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
  })[char]);
  const trailHref = trail => `${window.DoloPawsRegionalData && window.DoloPawsRegionalData.trailHref ? window.DoloPawsRegionalData.trailHref(trail.id, { from: 'collections.html' + window.location.search }) : `trail.html?id=${encodeURIComponent((window.DoloPawsRegionalData && window.DoloPawsRegionalData.slugFor ? window.DoloPawsRegionalData.slugFor(trail.id) : (trail.id)))}&from=${encodeURIComponent('collections.html' + window.location.search)}`}`;
  const collectionHref = id => `collections.html?collection=${encodeURIComponent(id)}`;
  // Two pages in one file (owner, 7 Dec 2026, "B, by region"): the list of
  // collections, one row per region with this month's pick on top, and one
  // collection opened on its own (?collection=id) with its walks as the one
  // trail card and a single map button. Each tile is a link, so Back works.
  const params = new URLSearchParams(window.location.search);
  const openCollectionId = api.get(params.get('collection')) ? params.get('collection') : null;
  let mapOpen = params.get('view') === 'map';
  let activeMap = null;
  let renderGeneration = 0;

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
    // The cards say how each walk suits the dog, so they follow the dog too.
    if(openCollectionId) renderWalks();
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


  // The engine's own verdict in the words every other ORMA page uses
  // (match-verdict.js owns them). The cards and the map
  // used to say "Low risk / Higher risk" from safetyLevel: a second
  // vocabulary on a page whose colours already meant the match.
  function verdictOf(trail){
    const shared = window.OrmaMatchVerdict;
    const scoring = window.DoloPawsScoring;
    if(!shared || !scoring) return null;
    const conditions = window.ORMAScoringConditions && window.ORMAScoringConditions.forTrail(trail);
    const subject = matchSubject || scoring.GUEST_SUBJECT;
    try{
      return shared.verdictFor(typeof scoring.recommendTrail === 'function'
        ? scoring.recommendTrail(trail, subject, conditions)
        : scoring.scoreTrail(trail, subject, conditions), window.t);
    }catch(error){ return null; }
  }
  const verdictLabel = trail => { const verdict = verdictOf(trail); return verdict ? verdict.label : ''; };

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
  function setMapUrl(){
    const url = new URL(window.location.href);
    if(mapOpen) url.searchParams.set('view', 'map'); else url.searchParams.delete('view');
    window.history.replaceState({ collection:openCollectionId }, '', url);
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
    const meta = [
      verdictLabel(trail),
      Number.isFinite(trail.distance) ? `${num(trail.distance)} km` : null,
      trail.valley ? tx(trail.valley) : (trail.area || null),
    ].filter(Boolean).join(' · ');
    return `<a class="collection-map-trail-card" href="${trailHref(trail)}">
      <span class="collection-map-trail-card__index" style="background:${esc(matchColour(trail))}">${index + 1}</span>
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
        // The map opens inside a block that was hidden a moment ago: measure again.
        map.resize();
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
          marker.setAttribute('aria-label', [trailDisplayName(trail), verdictLabel(trail)].filter(Boolean).join(', '));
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
      return `<p class="coll-credit">${tx('Cover: {credit}', { credit:whole })}</p>`;
    }
    const title = credit.sourcePage
      ? `<a href="${esc(credit.sourcePage)}" rel="noopener nofollow">${esc(tx(credit.title))}</a>`
      : esc(tx(credit.title));
    const licence = credit.licenceUrl
      ? `<a href="${esc(credit.licenceUrl)}" rel="license noopener">${esc(credit.licence)}</a>`
      : esc(credit.licence);
    return `<p class="coll-credit">${tx('Cover: {title} by {creator}', { title, creator:esc(credit.creator) })} · ${licence}</p>`;
  }

  // ---- the list of collections, by region ----
  const fitsNow = collection => api.fitsMonth(collection, month);
  // "Good this month" is said of a collection whose idea belongs to part of
  // the year and has walks open now; an all-year collection needs no tag.
  const seasonalNow = collection => Array.isArray(collection.months) && collection.months.length < 12
    && fitsNow(collection) && trailsFor(collection).length > 0;
  function countLine(collection){
    const count = trailsFor(collection).length;
    const later = laterNote(collection);
    return `${count === 1 ? tx('{n} trail', { n:count }) : tx('{n} trails', { n:count })}${later ? ` · ${esc(later)}` : ''}`;
  }
  function tile(collection){
    return `<a class="coll-tile" href="${collectionHref(collection.id)}" data-collection-tile="${esc(collection.id)}">
      <span class="coll-tile__photo" style="background-image:url('${esc(collection.coverImage)}')">${seasonalNow(collection) ? `<span class="coll-tag">${tx('Good this month')}</span>` : ''}</span>
      <span class="coll-tile__title">${esc(collection.title)}</span>
      <span class="coll-tile__sub">${esc(collection.subtitle)}</span>
      <span class="coll-tile__count">${countLine(collection)}</span>
    </a>`;
  }
  // This month's pick: the most seasonal collection that fits now (fewest
  // months), so December leads with the winter walks rather than a year-round
  // list. It is not repeated in its region's row below.
  function monthPick(collections){
    const seasonal = collections.filter(seasonalNow);
    if(!seasonal.length) return null;
    return seasonal.reduce((best, item) => item.months.length < best.months.length ? item : best);
  }
  function renderIndex(){
    const collections = api.all();
    const lead = monthPick(collections);
    const regions = [];
    collections.forEach(collection => {
      if(lead && collection.id === lead.id) return;
      // A collection with no walk open this month waits off the list (its own address still opens).
      if(!trailsFor(collection).length) return;
      let group = regions.find(item => item.region === collection.region);
      if(!group){ group = { region:collection.region, label:collection.regionLabel, country:collection.country, items:[] }; regions.push(group); }
      group.items.push(collection);
    });
    // Within a region, what belongs to this month comes first.
    regions.forEach(group => group.items.sort((a, b) => seasonalNow(b) - seasonalNow(a)));
    const leadHtml = lead ? `<a class="coll-lead" href="${collectionHref(lead.id)}" data-collection-tile="${esc(lead.id)}">
      <span class="coll-lead__photo" style="background-image:url('${esc(lead.coverImage)}')"></span>
      <span class="coll-lead__text">
        <span class="coll-kicker">${tx('In season now')}</span>
        <span class="coll-lead__title">${esc(lead.title)}</span>
        <span class="coll-lead__sub">${esc(lead.subtitle)}</span>
        <span class="coll-tile__count">${esc(lead.regionLabel)} · ${countLine(lead)}</span>
      </span>
    </a>` : '';
    grid.innerHTML = leadHtml + regions.map(group => `<section class="coll-region" aria-labelledby="coll-region-${esc(group.region)}">
      <div class="coll-region__head"><h2 id="coll-region-${esc(group.region)}">${esc(group.label)}</h2><span>${esc(group.country)}</span></div>
      <div class="coll-row">${group.items.map(tile).join('')}</div>
    </section>`).join('');
  }

  // ---- one collection, opened ----
  const routeReturn = window.ORMARouteReturn;
  function walkCard(trail){
    const verdict = verdictOf(trail);
    const pct = verdict && Number.isFinite(verdict.score) ? ` · ${Math.round(verdict.score)}%` : '';
    const pill = verdict && verdict.label ? `<span class="tcard__verdict tcard__verdict--${esc(verdict.tone)}">${esc(verdict.label)}${pct}</span>` : '';
    const oneWay = !!(routeReturn && routeReturn.isOneWay(trail));
    const shown = oneWay ? routeReturn.forView(trail) : trail;
    const icons = window.ORMAIcons;
    const line = name => icons ? icons.line(name) : '';
    const time = shown.hours ? ((routeReturn && routeReturn.formatDuration(shown.hours)) || `${num(shown.hours)} h`) : '';
    const facts = [
      Number.isFinite(shown.distance) ? `<span>${line('distance')}${num(shown.distance)} km</span>` : '',
      shown.elevation != null ? `<span>${line('climb')}${esc(shown.elevation)} m</span>` : '',
      time ? `<span>${line('time')}${esc(time)}</span>` : '',
    ].join('');
    const photo = trail.imageIcon || trail.heroImage || '';
    const place = trail.valley ? tx(trail.valley) : (trail.area || '');
    return `<a class="tcard tcard--tall coll-walk" href="${trailHref(trail)}" data-inline-map-trail="${esc(trail.id)}">
      <span class="tcard__photo"${photo ? ` style="background-image:url('${esc(photo)}')"` : ''}></span>
      <span class="tcard__body">
        ${pill}
        <span class="tcard__name">${esc(trailDisplayName(trail))}</span>
        ${place ? `<span class="tcard__place">${esc(place)}</span>` : ''}
        <span class="tcard__facts">${facts}</span>
      </span>
    </a>`;
  }
  // Best match for the dog first; a walk the engine cannot score keeps its place at the end.
  function rankedTrails(collection){
    const score = trail => { const verdict = verdictOf(trail); return verdict && Number.isFinite(verdict.score) ? verdict.score : -1; };
    return trailsFor(collection).map((trail, index) => ({ trail, index, score:score(trail) }))
      .sort((a, b) => b.score - a.score || a.index - b.index).map(item => item.trail);
  }
  function renderWalks(){
    const holder = document.getElementById('collectionWalks');
    const collection = api.get(openCollectionId);
    if(!holder || !collection) return;
    holder.innerHTML = rankedTrails(collection).map(walkCard).join('');
  }
  function renderMap(){
    const collection = api.get(openCollectionId);
    const wrap = document.getElementById('collectionMapWrap');
    const button = document.getElementById('collectionMapToggle');
    if(!collection || !wrap || !button) return;
    destroyActiveMap();
    renderGeneration += 1;
    button.setAttribute('aria-expanded', String(mapOpen));
    button.querySelector('span').textContent = mapOpen ? tx('Hide map') : tx('Show map');
    wrap.hidden = !mapOpen;
    wrap.innerHTML = mapOpen ? `<div id="collection-inline-map-${esc(collection.id)}" class="collection-trail-map collection-inline-map" aria-label="${tx('Map showing the trails in {title}', { title:esc(collection.title) })}"><div class="collection-map-loading">${tx('Loading collection map…')}</div></div>` : '';
    if(mapOpen) initCollectionMap(collection, rankedTrails(collection), renderGeneration);
  }
  function renderCollection(){
    const collection = api.get(openCollectionId);
    const count = trailsFor(collection).length;
    const later = laterNote(collection);
    document.documentElement.classList.add('collection-open');
    document.title = `${collection.title} | ORMA`;
    // A walk opened from here names this collection in its back link.
    try { sessionStorage.setItem('orma-collection-title', JSON.stringify({ id:collection.id, title:collection.title })); } catch(error){}
    const facts = [
      count === 1 ? tx('{n} trail', { n:count }) : tx('{n} trails', { n:count }),
      ...collection.chips,
      collection.tripLength,
    ].filter(Boolean);
    grid.innerHTML = `<article class="coll-open" data-collection-card="${esc(collection.id)}">
      <nav class="coll-crumb" aria-label="${tx('Breadcrumb')}"><a href="collections.html">← ${tx('Collections')}</a><span aria-hidden="true">·</span><span>${esc(collection.regionLabel)}</span></nav>
      <h1>${esc(collection.title)}</h1>
      <p class="coll-lede">${esc(collection.description)}</p>
      <ul class="coll-facts">${facts.map(fact => `<li>${esc(fact)}</li>`).join('')}</ul>
      <div class="coll-bar">
        <button type="button" class="coll-mapbtn" id="collectionMapToggle" aria-expanded="${mapOpen}" aria-controls="collectionMapWrap">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 5.2 8 3l4 2 4.5-2.2v12L12 17l-4-2-4.5 2.2zM8 3v12M12 5v12"/></svg><span></span>
        </button>
        <span class="coll-sort">${tx('Best match first')}</span>
      </div>
      <div class="collection-inline-map-wrap is-visible" id="collectionMapWrap" hidden></div>
      <div class="coll-walks" id="collectionWalks"></div>
      ${later ? `<p class="coll-later">${esc(later)}</p>` : ''}
      ${coverCreditHtml(collection)}
    </article>`;
    renderWalks();
    renderMap();
    document.getElementById('collectionMapToggle').addEventListener('click', () => {
      mapOpen = !mapOpen;
      setMapUrl();
      renderMap();
    });
  }

  if(openCollectionId) renderCollection();
  else {
    // An address naming a collection that is gone lands on the list.
    if(params.get('collection')) window.history.replaceState({}, '', 'collections.html');
    document.documentElement.classList.remove('collection-open');
    renderIndex();
  }
})();
