// A walk's name as the reader sees it (i18n.js); search also keeps the English one.
function trailDisplayName(trail){ var i18n = typeof window !== 'undefined' && window.DoloPawsI18n; return i18n && typeof i18n.trailName === 'function' ? i18n.trailName(trail) : String((trail && trail.name) || ''); }
// Script-written wording goes through i18n.js; the English sentence is its own key.
function tx(text, vars){
  const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
  if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
  return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
}

// A number as the reader writes it (Italian: 6,7 km; 1.655 m). English unchanged.
function num(value){
  const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
  return i18n && typeof i18n.num === 'function' ? i18n.num(value) : value;
}

// A trail's own words (description, hazards, directions…) in the reader's
// language, from data/trail-text-it. The record itself stays English.
function trailWords(text){
  const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
  return i18n && typeof i18n.trailText === 'function' ? i18n.trailText(text) : text;
}

function safetyLabel(level){
  if(level === 'low-risk') return t('safety.low');
  if(level === 'moderate') return t('safety.moderate');
  return t('safety.caution');
}
function trailSafetyLabel(trail){
  const base = safetyLabel(trail.safetyLevel);
  return window.DoloPawsTrailTrust ? window.DoloPawsTrailTrust.riskLabel(trail, base) : base;
}
// Green/amber/red on the map means how well the walk suits the dog, never
// how hard the trail is. One palette, defined once in map-style.js, so opening
// a trail never changes the map's meaning. (This replaces safetyColor(), which
// coloured the same line by the trail's intrinsic risk in a near-identical
// palette, so a guest and a signed-in owner read the same line differently.)
function detailRouteColorForScore(score){
  return window.ORMAMapStyle
    ? window.ORMAMapStyle.matchColour(score)
    : (score >= 85 ? '#66997A' : score >= 65 ? '#C98A2E' : '#9C3A25');
}

// A visitor with no dog yet is scored against the medium-dog profile the site
// already tells them about, so the map still answers "does this suit a dog?"
// instead of quietly switching to a different question.
function guestMatchScore(trail){
  const scoring = window.DoloPawsScoring;
  if(!scoring || typeof scoring.scoreTrail !== 'function') return null;
  try{ return scoring.scoreTrail(trail, scoring.GUEST_SUBJECT); }
  catch(error){ return null; }
}
function applyDetailRouteColor(color){
  window._dolopawsTrailRouteColor = color;
  const map = window._dolopawsTrailMap;
  if(!map || !map.isStyleLoaded || !map.isStyleLoaded()) return;
  if(map.getLayer('single-trail-path-line')) map.setPaintProperty('single-trail-path-line', 'line-color', color);
  if(map.getLayer('single-trail-direction-arrows')) map.setPaintProperty('single-trail-direction-arrows', 'text-halo-color', color);
}

function safetyClass(level){
  if(level === 'low-risk') return 'safety-low';
  if(level === 'moderate') return 'safety-moderate';
  return 'safety-caution';
}
function trailProductBadge(type, label){
  if(window.DoloPawsIcons) return window.DoloPawsIcons.badgeHtml(type, label);
  return `<span class="dp-badge dp-badge--${type}"><span>${label}</span></span>`;
}
function trustedWaterLabel(trail, label){
  return window.DoloPawsTrailTrust ? window.DoloPawsTrailTrust.waterPointLabel(trail, label) : label;
}
function trustedWaterLines(trail){
  if(window.DoloPawsTrailTrust) return window.DoloPawsTrailTrust.waterLines(trail, trail.waterSources);
  return (Array.isArray(trail.waterSources) ? trail.waterSources : []).map(w => ({ km: w.km, label: w.label, count: 1 }));
}
function trustedStartLabel(trail, label){
  return window.DoloPawsTrailTrust ? window.DoloPawsTrailTrust.startPointLabel(trail, label) : label;
}

function distMeters(a, b){
  return Math.hypot(a[0]-b[0], a[1]-b[1]) * 111000;
}

function mapDistanceKm(a, b){
  const rad = Math.PI / 180;
  const dLat = (b[0] - a[0]) * rad;
  const dLng = (b[1] - a[1]) * rad;
  const lat1 = a[0] * rad;
  const lat2 = b[0] * rad;
  const h = Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

function formatApproachDistance(distanceKm){
  if(!Number.isFinite(distanceKm)) return '';
  if(distanceKm < 1) return `${num(Math.max(10, Math.round(distanceKm * 1000 / 10) * 10))} m`;
  return `${num(distanceKm.toFixed(distanceKm < 10 ? 1 : 0))} km`;
}

function initLoopComposer(map, t){
  const openButton = document.getElementById('mapLoopComposerBtn');
  const panel = document.getElementById('mapLoopComposerPanel');
  const dismissButton = document.getElementById('mapLoopDismissBtn');
  const addCentreButton = document.getElementById('mapLoopAddCentreBtn');
  const undoButton = document.getElementById('mapLoopUndoBtn');
  const closeButton = document.getElementById('mapLoopCloseBtn');
  const saveButton = document.getElementById('mapLoopSaveBtn');
  const status = document.getElementById('mapLoopStatus');
  const distance = document.getElementById('mapLoopDistance');
  const pointCount = document.getElementById('mapLoopPointCount');
  const pointList = document.getElementById('mapLoopPointList');
  const mapBox = document.getElementById('trailMapBox');
  const coverage = window.DoloPawsTrailRoutingCoverage;
  const coverageEntry = coverage && coverage.trails ? coverage.trails[t.id] : null;
  const router = window.DoloPawsFootpathRouter;
  if(!openButton || !panel || !dismissButton || !addCentreButton || !undoButton ||
     !closeButton || !saveButton || !status || !distance || !pointCount || !pointList ||
     !coverageEntry || !coverageEntry.graphUrl || !router ||
     typeof router.routeThroughPoints !== 'function' || typeof router.routeLoop !== 'function') return;

  const MAX_POINTS = 3;
  const MAX_LEG_DISTANCE_M = 5000;
  const MAX_TOTAL_DISTANCE_M = Number.isFinite(coverage.maxWalkingRouteM)
    ? coverage.maxWalkingRouteM * 2
    : 10000;
  const STORAGE_KEY = 'orma-custom-loops-v1';
  let active = false;
  let busy = false;
  let closed = false;
  let points = [];
  let preview = null;
  let graphPromise = null;
  let calculationVersion = 0;
  let markers = [];
  openButton.hidden = false;

  function loadGraph(){
    if(!graphPromise){
      graphPromise = fetch(coverageEntry.graphUrl, { credentials:'same-origin' })
        .then(response => {
          if(!response.ok) throw new Error(`routing-graph-${response.status}`);
          return response.json();
        })
        .then(graph => router.validateGraph(graph) ? graph : null)
        .catch(() => null);
    }
    return graphPromise;
  }

  function markerElement(index){
    const element = document.createElement('span');
    element.className = `map-access-marker ${index === 0 ? 'map-access-marker--you' : 'map-access-marker--target'}`;
    element.textContent = index === 0 ? '' : String(index);
    element.setAttribute('aria-hidden', 'true');
    return element;
  }

  function drawMarkers(){
    markers.forEach(marker => marker.remove());
    markers = points.map((point, index) => new maplibregl.Marker({ element:markerElement(index) })
      .setLngLat([point.lng, point.lat])
      .addTo(map));
  }

  function emptyRoute(){
    return { type:'FeatureCollection', features:[] };
  }

  function drawRoute(path){
    const data = Array.isArray(path) && path.length > 1 ? {
      type:'Feature',
      properties:{ mode:closed ? 'mapped-loop' : 'mapped-waypoints' },
      geometry:{ type:'LineString', coordinates:path.map(point => [point.lng, point.lat]) },
    } : emptyRoute();
    if(!map.isStyleLoaded()){
      map.once('load', () => drawRoute(path));
      return;
    }
    const source = map.getSource('trail-loop-route');
    if(source){
      source.setData(data);
      return;
    }
    map.addSource('trail-loop-route', { type:'geojson', data });
    map.addLayer({
      id:'trail-loop-route-casing',
      type:'line',
      source:'trail-loop-route',
      layout:{ 'line-join':'round', 'line-cap':'round' },
      paint:{ 'line-color':'#ffffff', 'line-width':10, 'line-opacity':0.92 },
    });
    map.addLayer({
      id:'trail-loop-route-line',
      type:'line',
      source:'trail-loop-route',
      layout:{ 'line-join':'round', 'line-cap':'round' },
      paint:{ 'line-color':'#2E684F', 'line-width':6, 'line-opacity':0.98 },
    });
  }

  function pointLabel(index){
    return index === 0 ? tx('Start') : tx('Point {n}', { n: index + 1 });
  }

  function renderPointList(){
    pointList.replaceChildren();
    points.forEach((point, index) => {
      const item = document.createElement('li');
      item.className = 'map-loop-point';
      item.append(document.createTextNode(pointLabel(index)));
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = '×';
      remove.disabled = busy;
      remove.setAttribute('aria-label', index === 0 ? tx('Remove start') : tx('Remove point {n}', { n: index + 1 }));
      remove.addEventListener('click', () => removePoint(index));
      item.append(remove);
      pointList.append(item);
    });
  }

  function render(){
    panel.hidden = !active;
    openButton.setAttribute('aria-pressed', String(active));
    if(mapBox) mapBox.classList.toggle('loop-composer-active', active);
    panel.dataset.state = closed ? 'closed' : 'open';
    distance.textContent = preview ? formatApproachDistance(preview.distanceM / 1000) : ', ';
    pointCount.textContent = `${points.length} / ${MAX_POINTS}`;
    addCentreButton.disabled = busy || closed || points.length >= MAX_POINTS;
    undoButton.disabled = busy || !points.length;
    closeButton.hidden = closed;
    closeButton.disabled = busy || points.length < MAX_POINTS || !preview;
    saveButton.hidden = !closed;
    saveButton.disabled = busy || !closed || !preview;
    renderPointList();
  }

  function fitPreview(){
    if(!preview || !Array.isArray(preview.path) || !preview.path.length || !window.maplibregl) return;
    const bounds = new maplibregl.LngLatBounds();
    preview.path.forEach(point => bounds.extend([point.lng, point.lat]));
    map.fitBounds(bounds, { padding:{ top:70, right:50, bottom:190, left:50 }, maxZoom:16, duration:500 });
  }

  async function recalculate(closeRequested){
    const version = ++calculationVersion;
    if(points.length < 2){
      preview = null;
      closed = false;
      drawRoute([]);
      status.textContent = points.length ? tx('Tap the map to add a must-pass point.') : tx('Tap the map to choose your start.');
      render();
      return;
    }
    busy = true;
    status.textContent = closeRequested ? tx('Closing the loop on footpaths…') : tx('Connecting the selected points…');
    render();
    const graph = await loadGraph();
    if(version !== calculationVersion) return;
    const options = {
      maxPoints:MAX_POINTS,
      maxLegDistanceM:MAX_LEG_DISTANCE_M,
      maxTotalDistanceM:MAX_TOTAL_DISTANCE_M,
      maxSnapDistanceM:90,
      maxTargetSnapDistanceM:90,
    };
    const result = graph
      ? (closeRequested ? router.routeLoop(points, graph, options) : router.routeThroughPoints(points, graph, options))
      : null;
    busy = false;
    if(!result){
      preview = null;
      closed = false;
      drawRoute([]);
      status.textContent = graph
        ? tx('These points cannot form a route. Remove a point and choose a closer path.')
        : tx('ORMA’s walking graph is unavailable here right now. Your points have been kept.');
      render();
      return;
    }
    preview = result;
    closed = closeRequested;
    drawRoute(preview.path);
    status.textContent = closed
      ? tx('Loop ready. Check access, signs, and current conditions before saving.')
      : points.length < MAX_POINTS
        ? tx('Preview ready. Add another must-pass point.')
        : tx('Preview ready. Close the loop when the shape looks right.');
    render();
    if(closed) fitPreview();
  }

  function addPoint(point){
    if(!active || busy || closed || points.length >= MAX_POINTS ||
       !point || !Number.isFinite(point.lat) || !Number.isFinite(point.lng)) return;
    points.push({ lat:point.lat, lng:point.lng });
    drawMarkers();
    recalculate(false);
  }

  function removePoint(index){
    if(busy || index < 0 || index >= points.length) return;
    calculationVersion += 1;
    points.splice(index, 1);
    closed = false;
    preview = null;
    saveButton.textContent = tx('Save loop');
    drawMarkers();
    recalculate(false);
  }

  function reset(){
    calculationVersion += 1;
    busy = false;
    closed = false;
    points = [];
    preview = null;
    markers.forEach(marker => marker.remove());
    markers = [];
    drawRoute([]);
    status.textContent = tx('Tap the map to choose your start.');
    saveButton.textContent = tx('Save loop');
    render();
  }

  function open(){
    active = true;
    reset();
    render();
  }

  function dismiss(){
    active = false;
    reset();
    render();
    openButton.focus();
  }

  function save(){
    if(!closed || !preview) return;
    const record = {
      id:`loop-${Date.now()}`,
      sourceTrailId:t.id,
      createdAt:new Date().toISOString(),
      graphUrl:coverageEntry.graphUrl,
      source:preview.source,
      distanceM:Math.round(preview.distanceM),
      points:points.map(point => ({ lat:point.lat, lng:point.lng })),
      path:preview.path.map(point => [point.lat, point.lng]),
    };
    try{
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      const records = Array.isArray(existing) ? existing : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...records].slice(0, 20)));
      saveButton.textContent = tx('Saved');
      saveButton.disabled = true;
      status.textContent = tx('Loop saved on this device. Review local signs and conditions before walking.');
    }catch(error){
      status.textContent = tx('This browser could not save the loop. The preview is still available.');
    }
  }

  openButton.addEventListener('click', () => active ? dismiss() : open());
  dismissButton.addEventListener('click', dismiss);
  addCentreButton.addEventListener('click', () => {
    const centre = map.getCenter();
    addPoint({ lat:centre.lat, lng:centre.lng });
  });
  undoButton.addEventListener('click', () => {
    if(closed){
      closed = false;
      preview = null;
      saveButton.textContent = tx('Save loop');
      recalculate(false);
      return;
    }
    removePoint(points.length - 1);
  });
  closeButton.addEventListener('click', () => recalculate(true));
  saveButton.addEventListener('click', save);
  map.on('click', event => {
    if(active) addPoint({ lat:event.lngLat.lat, lng:event.lngLat.lng });
  });
  document.addEventListener('keydown', event => {
    if(event.key === 'Escape' && active) dismiss();
  });
  render();
}

function initNearestTrailDirections(map, t){
  const button = document.getElementById('mapNearestDirectionsBtn');
  const panel = document.getElementById('mapNearestDirectionsPanel');
  const status = document.getElementById('mapNearestDirectionsStatus');
  const stepsWrap = document.getElementById('mapNearestDirectionsStepsWrap');
  const stepsList = document.getElementById('mapNearestDirectionsSteps');
  if(!button || !panel || !status || !Array.isArray(t.path) || !t.path.length ||
     !window.DoloPawsTrailAccess || !window.DoloPawsFootpathRouter) return;

  const defaultLabel = tx('Get directions to trail');
  const coverage = window.DoloPawsTrailRoutingCoverage;
  const coverageEntry = coverage && coverage.trails ? coverage.trails[t.id] : null;
  const coverageEntries = coverage && coverage.trails
    ? Object.values(coverage.trails).filter(entry => entry && entry.graphUrl && entry.bounds)
    : [];
  let activePlan = null;
  const graphPromises = new Map();
  let originMarker = null;
  let targetMarker = null;
  button.hidden = false;

  function setButtonLabel(label){
    const labelNode = button.querySelector('span');
    if(labelNode) labelNode.textContent = label;
  }

  function markerElement(type){
    const element = document.createElement('span');
    element.className = `map-access-marker map-access-marker--${type}`;
    element.setAttribute('aria-hidden', 'true');
    return element;
  }

  function setPanelMessage(message){
    panel.hidden = !message;
    status.textContent = message || '';
  }

  function clearSteps(){
    if(stepsWrap) stepsWrap.hidden = true;
    if(stepsList) stepsList.replaceChildren();
  }

  function renderSteps(instructions){
    clearSteps();
    if(!stepsWrap || !stepsList || !Array.isArray(instructions) || !instructions.length) return;
    instructions.slice(0, 12).forEach(step => {
      const item = document.createElement('li');
      item.textContent = step.distanceM > 0
        ? tx('{action} for {distance}', { action: step.action, distance: formatApproachDistance(step.distanceM / 1000) })
        : step.action;
      stepsList.appendChild(item);
    });
    stepsWrap.hidden = false;
  }

  function loadRoutingGraph(entry){
    const selectedEntry = entry || coverageEntry;
    if(!selectedEntry || !selectedEntry.graphUrl) return Promise.resolve(null);
    if(!graphPromises.has(selectedEntry.graphUrl)){
      graphPromises.set(selectedEntry.graphUrl, fetch(selectedEntry.graphUrl, { credentials:'same-origin' })
        .then(response => {
          if(!response.ok) throw new Error(`routing-graph-${response.status}`);
          return response.json();
        })
        .then(graph => window.DoloPawsFootpathRouter.validateGraph(graph) ? graph : null)
        .catch(() => null));
    }
    return graphPromises.get(selectedEntry.graphUrl);
  }

  function boundsContainPoint(bounds, point){
    return bounds && point &&
      point.lat >= bounds.south && point.lat <= bounds.north &&
      point.lng >= bounds.west && point.lng <= bounds.east;
  }

  function routingEntriesForPoint(point, origin){
    const candidates = coverageEntries
      .filter(entry => boundsContainPoint(entry.bounds, point) && boundsContainPoint(entry.bounds, origin))
      .sort((first, second) => {
        if(first === coverageEntry) return -1;
        if(second === coverageEntry) return 1;
        const firstArea = (first.bounds.north - first.bounds.south) * (first.bounds.east - first.bounds.west);
        const secondArea = (second.bounds.north - second.bounds.south) * (second.bounds.east - second.bounds.west);
        return firstArea - secondArea;
      });
    return candidates.filter((entry, index) =>
      candidates.findIndex(candidate => candidate.graphUrl === entry.graphUrl) === index);
  }

  function removeMappedRoute(){
    if(!map.isStyleLoaded() || !map.getSource('trail-access-route')) return;
    map.getSource('trail-access-route').setData({ type:'FeatureCollection', features:[] });
  }

  function drawMappedRoute(path){
    if(!map.isStyleLoaded() || !Array.isArray(path) || path.length < 2) return;
    const data = {
      type:'Feature',
      properties:{ mode:'mapped-footpath' },
      geometry:{ type:'LineString', coordinates:path.map(point => [point.lng, point.lat]) },
    };
    const source = map.getSource('trail-access-route');
    if(source){
      source.setData(data);
      return;
    }
    map.addSource('trail-access-route', { type:'geojson', data });
    map.addLayer({
      id:'trail-access-route-casing',
      type:'line',
      source:'trail-access-route',
      layout:{ 'line-join':'round', 'line-cap':'round' },
      paint:{ 'line-color':'#ffffff', 'line-width':8, 'line-opacity':0.92 },
    });
    map.addLayer({
      id:'trail-access-route-line',
      type:'line',
      source:'trail-access-route',
      layout:{ 'line-join':'round', 'line-cap':'round' },
      paint:{ 'line-color':'#3E7A91', 'line-width':5, 'line-opacity':0.96 },
    });
  }

  function showPlan(plan, mapped){
    if(originMarker) originMarker.remove();
    originMarker = new maplibregl.Marker({ element:markerElement('you') })
      .setLngLat([plan.origin.lng, plan.origin.lat])
      .addTo(map);
    const bounds = new maplibregl.LngLatBounds();
    bounds.extend([plan.origin.lng, plan.origin.lat]);
    if(mapped && Array.isArray(plan.path)){
      drawMappedRoute(plan.path);
      plan.path.forEach(point => bounds.extend([point.lng, point.lat]));
    } else {
      removeMappedRoute();
      bounds.extend([plan.target.lng, plan.target.lat]);
    }
    if(targetMarker) targetMarker.remove();
    if(plan.mode === 'mapped-point' || plan.mode === 'external-point'){
      targetMarker = new maplibregl.Marker({ element:markerElement('target') })
        .setLngLat([plan.target.lng, plan.target.lat])
        .addTo(map);
    }
    map.fitBounds(bounds, { padding:70, maxZoom:16, duration:700 });
  }

  async function routeToSelectedPoint(target){
    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    clearSteps();
    setPanelMessage(tx('Connecting your location to the selected route…'));
    try{
      const origin = await window.DoloPawsTrailAccess.currentPosition(navigator);
      if(Number.isFinite(origin.accuracyM) && origin.accuracyM > window.DoloPawsTrailAccess.MAX_GPS_ACCURACY_M){
        setPanelMessage(tx('Your location is only accurate to about {m} m. Move into a clearer area and try again.', { m: Math.round(origin.accuracyM) }));
        setButtonLabel(tx('Try again'));
        return;
      }
      const entries = routingEntriesForPoint(target, origin);
      let plan = null;
      for(const entry of entries){
        const graph = await loadRoutingGraph(entry);
        plan = await window.DoloPawsTrailAccess.planMappedPoint(
          navigator,
          target,
          graph,
          window.DoloPawsFootpathRouter,
          navigator.userAgent,
          { origin, maxRouteDistanceM:5000, maxFallbackDistanceKm:5 }
        );
        if(plan.mode === 'mapped-point') break;
      }
      if(!plan){
        plan = await window.DoloPawsTrailAccess.planMappedPoint(
          navigator,
          target,
          null,
          window.DoloPawsFootpathRouter,
          navigator.userAgent,
          { origin, maxRouteDistanceM:5000, maxFallbackDistanceKm:5 }
        );
      }
      activePlan = plan;
      if(plan.mode === 'mapped-point'){
        showPlan(plan, true);
        renderSteps(plan.instructions);
        const targetSnap = plan.targetSnapDistanceM > 20
          ? ' ' + tx('The selected point was snapped {distance} to a connected path.', { distance: formatApproachDistance(plan.targetSnapDistanceM / 1000) })
          : '';
        setPanelMessage(tx('Walking route · {distance} to the selected route point.', { distance: formatApproachDistance(plan.distanceKm) })
          + targetSnap + ' ' + tx('Check local signs and temporary closures.'));
        setButtonLabel(defaultLabel);
        return;
      }
      if(plan.mode === 'external-point' && plan.allowed){
        showPlan(plan, false);
        setPanelMessage(tx('This selected point is not connected to ORMA’s current walking graph. Your maps app can calculate the approach instead.'));
        setButtonLabel(tx('Open directions to selected point'));
        return;
      }
      setPanelMessage(tx('That point is outside ORMA’s current walking coverage. Choose a closer point on the route.'));
      setButtonLabel(defaultLabel);
    }catch(error){
      setPanelMessage(tx('We could not calculate a route to that point. Check your location signal and try again.'));
      setButtonLabel(defaultLabel);
    }finally{
      button.disabled = false;
      button.removeAttribute('aria-busy');
    }
  }

  button.addEventListener('click', async () => {
    if(activePlan && activePlan.url){
      window.open(activePlan.url, '_blank', 'noopener');
      return;
    }

    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    setButtonLabel(tx('Calculating directions…'));
    clearSteps();
    setPanelMessage(tx('Checking your location against the footpaths…'));
    try{
      const graph = await loadRoutingGraph();
      const plan = await window.DoloPawsTrailAccess.planTrailEntry(
        navigator,
        t,
        graph,
        window.DoloPawsFootpathRouter,
        navigator.userAgent,
        { maxRouteDistanceM:5000, maxFallbackDistanceKm:5 }
      );
      if(plan.mode === 'unreliable-location'){
        setPanelMessage(tx('Your location is only accurate to about {m} m. Move into a clearer area and try again.', { m: Math.round(plan.accuracyM) }));
        setButtonLabel(tx('Try again'));
        return;
      }
      if(plan.mode === 'mapped-footpath'){
        activePlan = plan;
        showPlan(plan, true);
        renderSteps(plan.instructions);
        const snapNote = plan.snapDistanceM > 20
          ? ' ' + tx('Your GPS is about {distance} from the path.', { distance: formatApproachDistance(plan.snapDistanceM / 1000) })
          : '';
        setPanelMessage(tx('Footpath route · {distance} to the trail.', { distance: formatApproachDistance(plan.distanceKm) })
          + snapNote + ' ' + tx('Check local signs and temporary closures.'));
        setButtonLabel(tx('Refresh walking route'));
        return;
      }
      if(plan.mode === 'nearest-route'){
        activePlan = plan;
        showPlan(plan, false);
        const distanceM = plan.distanceKm * 1000;
        const overlapsFix = Number.isFinite(plan.accuracyM) && distanceM <= plan.accuracyM;
        setPanelMessage(overlapsFix
          ? tx('Your location overlaps this trail. Open your maps app for the nearest point on the trail, and check local signs before joining.')
          : tx('The nearest point on this trail is about {distance} away. Your maps app will calculate the walk; check local signs and access before joining.', { distance: formatApproachDistance(plan.distanceKm) }));
        setButtonLabel(tx('Open directions to nearest trail point'));
        return;
      }
      if(plan.mode === 'recommended-start' && plan.allowed){
        activePlan = plan;
        showPlan(plan, false);
        const distance = formatApproachDistance(plan.distanceKm);
        setPanelMessage(plan.targetKind === 'mapped-start'
          ? tx('ORMA does not yet have a connected footpath network here. The listed route start is about {distance} away as the crow flies; your maps app will calculate the actual walk.', { distance })
          : tx('ORMA does not yet have a connected footpath network here. The recommended start is about {distance} away as the crow flies; your maps app will calculate the actual walk.', { distance }));
        setButtonLabel(tx('Open directions to start'));
        return;
      }
      if(plan.mode === 'recommended-start'){
        const distance = formatApproachDistance(plan.distanceKm);
        setPanelMessage(plan.targetKind === 'mapped-start'
          ? tx('The listed route start is about {distance} away. Walking directions are available when you are within 5 km.', { distance })
          : tx('The recommended start is about {distance} away. Walking directions are available when you are within 5 km.', { distance }));
        setButtonLabel(tx('Try again'));
        return;
      }
      setPanelMessage(tx('ORMA cannot identify a reliable access point for this trail yet. Use the recommended starting-point information below the map.'));
      setButtonLabel(defaultLabel);
    }catch(error){
      const denied = error && (error.code === 1 || error.message === 'geolocation-unavailable');
      setPanelMessage(denied
        ? tx('Allow location access to find the nearest point on this trail.')
        : tx('We could not get a reliable location. Check your signal and try again.'));
      setButtonLabel(defaultLabel);
    }finally{
      button.disabled = false;
      button.removeAttribute('aria-busy');
    }
  });
}

function sampledTrailPath(trail, maxPoints = 30){
  const path = Array.isArray(trail && trail.path) && trail.path.length
    ? trail.path
    : (trail && typeof trail.lat === 'number' && typeof trail.lng === 'number' ? [[trail.lat, trail.lng]] : []);
  if(path.length <= maxPoints) return path;
  const step = Math.ceil(path.length / maxPoints);
  const sampled = path.filter((_, index) => index % step === 0);
  if(sampled[sampled.length - 1] !== path[path.length - 1]) sampled.push(path[path.length - 1]);
  return sampled;
}

// A walk the site publishes. The runtime data still carries held walks (a
// withdrawal pending review, or past the 50 km limit), which have no page a
// reader could switch to, so they are never offered as a neighbour.
function isPublicNearbyTrail(trail){
  if(!trail || trail.withdrawal) return false;
  const km = Number(trail.distance);
  return !(Number.isFinite(km) && km > 50);
}

function nearbyTrailCandidates(currentTrail, allTrails, radiusKm = 25, limit = 5){
  const currentPath = sampledTrailPath(currentTrail);
  if(!currentPath.length) return [];
  return (allTrails || [])
    .filter(trail => trail && trail.id !== currentTrail.id && Array.isArray(trail.path) && trail.path.length > 1)
    .filter(isPublicNearbyTrail)
    .map(trail => {
      const candidatePath = sampledTrailPath(trail);
      let distanceKm = Infinity;
      let mapPoint = candidatePath[0];
      currentPath.forEach(currentPoint => candidatePath.forEach(candidatePoint => {
        const distance = mapDistanceKm(currentPoint, candidatePoint);
        if(distance < distanceKm){
          distanceKm = distance;
          mapPoint = candidatePoint;
        }
      }));
      // The pin goes where the walk starts: that is where a reader would go.
      return { trail, distanceKm, mapPoint, startPoint: trail.path[0] };
    })
    .filter(item => item.distanceKm <= radiusKm)
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, limit);
}

// Audit 10: "Similar" narrows the nearby list to walks in the same valley
// that ask about as much of the dog: a length within half again of this one,
// and a climb close to it (150 m, or 40% of the bigger climb, whichever is
// more).
function similarEffort(a, b){
  const da = Number(a && a.distance), db = Number(b && b.distance);
  if(!(da > 0) || !(db > 0)) return false;
  if(Math.max(da, db) / Math.min(da, db) > 1.5) return false;
  const ea = Number(a.elevation) || 0, eb = Number(b.elevation) || 0;
  return Math.abs(ea - eb) <= Math.max(150, 0.4 * Math.max(ea, eb));
}

function isSimilarWalk(currentTrail, other){
  const place = currentTrail && (currentTrail.valley || currentTrail.area);
  if(!place || !other || (other.valley || other.area) !== place) return false;
  return similarEffort(currentTrail, other);
}

// The nearby list and its Similar filter, and every walk either shows, so the
// map pins each walk a reader can ask to see on it.
function nearbyWalkSets(currentTrail, allTrails){
  const pool = nearbyTrailCandidates(currentTrail, allTrails, 25, Infinity);
  const all = pool.slice(0, 5);
  const similar = pool.filter(item => isSimilarWalk(currentTrail, item.trail)).slice(0, 5);
  const pinned = all.concat(similar.filter(item => !all.includes(item)));
  return { all, similar, pinned };
}

// How a neighbour suits the dog: the signed-in dog once its profile is in
// (paintMatch sets the subject), else the medium-dog guest profile the page
// already scores against. The engine's category, not a rebuilt one.
function nearbyWalkMatch(trail){
  if(typeof recommendTrail !== 'function') return null;
  const subject = window._dolopawsNearbySubject
    || (window.DoloPawsScoring && window.DoloPawsScoring.GUEST_SUBJECT) || {};
  try{
    const rec = recommendTrail(trail, subject,
      window.ORMAScoringConditions && window.ORMAScoringConditions.forTrail(trail));
    if(!rec || !Number.isFinite(rec.score)) return null;
    const verdict = window.OrmaMatchVerdict
      ? window.OrmaMatchVerdict.verdictFor({ score: rec.score, category: rec.category })
      : { label: '' };
    return {
      score: rec.score,
      approx: trail.curated === false,
      colour: detailRouteColorForScore(rec.score),
      label: verdict.label || '',
      tone: verdict.tone || '',
    };
  }catch(error){ return null; }
}

function nearbyWalkHref(id){
  if(window.DoloPawsRegionalData && window.DoloPawsRegionalData.trailHref) return window.DoloPawsRegionalData.trailHref(id);
  const slug = window.DoloPawsRegionalData && window.DoloPawsRegionalData.slugFor
    ? window.DoloPawsRegionalData.slugFor(id) : id;
  return `trail.html?id=${encodeURIComponent(slug)}`;
}

function escapeNearbyHtml(value){
  return String(value == null ? '' : value).replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
}

// "92% · Strong option", or nothing when no score could be made.
function nearbyMatchText(match){
  if(!match) return '';
  const pct = `${match.approx ? '≈' : ''}${match.score}%`;
  return match.label ? `${pct} · ${match.label}` : pct;
}

// The short list under the map: every walk the map pins, with its match and a
// way to see it on the map or open it. Re-runnable, for the region's late
// arrival and for a signed-in dog's scores.
function renderNearbyWalkList(currentTrail){
  const wrap = document.getElementById('nearbyWalks');
  const list = document.getElementById('nearbyWalksList');
  if(!wrap || !list || !currentTrail) return;
  const sets = nearbyWalkSets(currentTrail, typeof trails !== 'undefined' ? trails : []);
  if(!sets.all.length){ wrap.hidden = true; return; }
  // The Similar filter is offered only when it would change the list.
  const sameList = sets.similar.length === sets.all.length
    && sets.similar.every((item, i) => item === sets.all[i]);
  const offerSimilar = sets.similar.length > 0 && !sameList;
  if(!offerSimilar) window._dolopawsNearbyView = 'all';
  const view = window._dolopawsNearbyView === 'similar' ? 'similar' : 'all';
  const filter = document.getElementById('nearbyWalksFilter');
  if(filter){
    filter.hidden = !offerSimilar;
    filter.querySelectorAll('[data-nearby-view]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-nearby-view') === view));
    });
  }
  const note = document.getElementById('nearbyWalksNote');
  if(note) note.hidden = view !== 'similar';
  const items = view === 'similar' ? sets.similar : sets.all;
  list.innerHTML = items.map(item => {
    const trail = item.trail;
    const match = nearbyWalkMatch(trail);
    const away = Math.round(item.distanceKm * 10) / 10;
    const facts = away < 0.1
      ? tx('{km} km · starts close by', { km: num(trail.distance) })
      : tx('{km} km · {away} km away', { km: num(trail.distance), away: num(away) });
    // Wide screens show each neighbour as a card: its photo and the verdict
    // chip first, as on the Trails page. Phones keep the one-line list, so
    // the photo and chip are in the markup for both and styled per width.
    const photo = window.DoloPawsTrailVisual
      ? window.DoloPawsTrailVisual.render(trail, { className:'photo' }) : '';
    const chip = match && match.tone
      ? `<span class="td2-nearby-walk-chip tp-verdict tp-verdict--${escapeNearbyHtml(match.tone)}">${escapeNearbyHtml(match.label)} · ${escapeNearbyHtml(`${match.approx ? '≈' : ''}${match.score}%`)}</span>`
      : '';
    return `<li class="td2-nearby-walk">
      <a class="td2-nearby-walk-link" href="${nearbyWalkHref(trail.id)}">
        <span class="td2-nearby-walk-photo" aria-hidden="true">${photo}</span>
        <span class="td2-nearby-walk-dot" style="background:${match ? match.colour : '#8A938D'}" aria-hidden="true"></span>
        <span class="td2-nearby-walk-text">
          ${chip}
          <span class="td2-nearby-walk-name">${escapeNearbyHtml(trailDisplayName(trail))}</span>
          <span class="td2-nearby-walk-meta">${escapeNearbyHtml(facts)}${match ? `<span class="td2-nearby-walk-match"> · <strong style="color:${match.colour}">${escapeNearbyHtml(nearbyMatchText(match))}</strong></span>` : ''}</span>
        </span>
      </a>
      <button type="button" class="td2-nearby-walk-show" data-nearby-show="${escapeNearbyHtml(trail.id)}">${escapeNearbyHtml(tx('Show on map'))}</button>
    </li>`;
  }).join('');
  wrap.hidden = false;
  // Audit 10: one list of neighbours. The photo gallery further down named
  // the same walks again, so it stands down while this list is shown, and its
  // "See all in the valley" link moves here.
  const gallery = document.getElementById('nearbyTrails');
  if(gallery) gallery.hidden = true;
  const all = document.getElementById('nearbyWalksAll');
  const place = currentTrail.valley || currentTrail.area;
  if(all && place){
    all.textContent = tx('See all in {place}', { place }) + ' \u2192';
    all.hidden = false;
  }
}

// Finds the real point along an actual GPS path at a given fraction of its
// total length (0 = start, 1 = end). Used to place rifugi/water icons at
// their true position on the map, rather than guessing coordinates.
function pointAtFraction(path, fraction){
  const total = path.reduce((sum, p, i) => i === 0 ? 0 : sum + distMeters(path[i-1], p), 0);
  const target = total * Math.max(0, Math.min(1, fraction));
  let acc = 0;
  for(let i = 0; i < path.length - 1; i++){
    const seg = distMeters(path[i], path[i+1]);
    if(acc + seg >= target){
      const t = seg > 0 ? (target - acc) / seg : 0;
      return [
        path[i][0] + (path[i+1][0] - path[i][0]) * t,
        path[i][1] + (path[i+1][1] - path[i][1]) * t,
      ];
    }
    acc += seg;
  }
  return path[path.length - 1];
}

// Elevation profile chart with two-way hover sync: hovering the chart moves
// a cursor dot on the map; hovering near the route on the map highlights
// the matching point on the chart. Honest note on data granularity: this
// draws whatever is in t.elevationProfile, currently a sparse 5-6 point
// sample for hand-built trails, but it'll render just as correctly (and
// more smoothly) once a trail has real per-vertex elevation from the
// build-trail.mjs/build-route.mjs pipeline. The chart code doesn't care
// which source the numbers came from.
function setupElevationProfile(map, t){
  const panel = document.getElementById('tdElevationPanel');
  if(!Array.isArray(t.elevationProfile) || t.elevationProfile.length < 2 || !Array.isArray(t.path)){
    if(panel) panel.hidden = true;
    return;
  }

  const wrap = document.getElementById('elevationProfileWrap');
  const svg = document.getElementById('elevProf');
  const readout = document.getElementById('elevReadout');
  const liveReadout = document.getElementById('tdElevLive');
  const rangeReadout = document.getElementById('tdElevRange');
  wrap.hidden = false;

  const profile = t.elevationProfile; // [{km, elev}, ...]
  const totalKm = t.distance;
  const elevs = profile.map(p => p.elev);
  const eMin = Math.min(...elevs), eMax = Math.max(...elevs);
  if(rangeReadout) rangeReadout.textContent = `${num(Math.round(eMin))}–${num(Math.round(eMax))} m`;
  const startReadout = document.getElementById('tdElevStart');
  const highReadout = document.getElementById('tdElevHigh');
  const climbReadout = document.getElementById('tdElevClimb');
  const figures = document.getElementById('tdElevFigs');
  if(startReadout) startReadout.textContent = `${num(Math.round(profile[0].elev))} m`;
  if(highReadout) highReadout.textContent = `${num(Math.round(eMax))} m`;
  if(climbReadout) climbReadout.textContent = `${num(Math.round(Number(t.elevation) || 0))} m`;
  if(figures) figures.hidden = false;
  const VW = 1000, VH = 170, padL = 6, padR = 6, padT = 14, padB = 20;
  const x = km => padL + (km / totalKm) * (VW - padL - padR);
  const y = elev => padT + (1 - (elev - eMin) / ((eMax - eMin) || 1)) * (VH - padT - padB);

  const NS = 'http://www.w3.org/2000/svg';
  const mk = (tag, attrs) => {
    const el = document.createElementNS(NS, tag);
    for(const k in attrs) el.setAttribute(k, attrs[k]);
    return el;
  };

  let dLine = `M ${x(profile[0].km)} ${y(profile[0].elev)}`;
  profile.slice(1).forEach(p => { dLine += ` L ${x(p.km)} ${y(p.elev)}`; });
  const areaD = `${dLine} L ${x(profile[profile.length-1].km)} ${VH-padB} L ${x(profile[0].km)} ${VH-padB} Z`;
  svg.appendChild(mk('path', { d: areaD, fill: '#2E4034', opacity: '0.1' }));
  svg.appendChild(mk('path', { d: dLine, fill: 'none', stroke: '#2E4034', 'stroke-width': '2' }));

  [eMin, (eMin+eMax)/2, eMax].forEach(v => {
    svg.appendChild(mk('line', { x1: padL, x2: VW-padR, y1: y(v), y2: y(v), stroke: 'var(--paper-line)', 'stroke-width': '1' }));
    const label = mk('text', { x: padL+4, y: y(v)-3, 'font-size': '10', fill: 'var(--ink-soft)' });
    label.textContent = `${num(Math.round(v))} m`;
    svg.appendChild(label);
  });

  const cursorLine = mk('line', { y1: padT, y2: VH-padB, stroke: '#6FA8BE', 'stroke-width': '1.5', 'stroke-dasharray': '3 3', opacity: '0' });
  const cursorDot = mk('circle', { r: '4', fill: '#6FA8BE', stroke: '#fff', 'stroke-width': '1.5', opacity: '0' });
  svg.appendChild(cursorLine);
  svg.appendChild(cursorDot);

  // Map cursor marker
  map.addSource('elev-cursor', { type: 'geojson', data: { type: 'Point', coordinates: t.path[0].slice().reverse() } });
  map.addLayer({
    id: 'elev-cursor-layer', type: 'circle', source: 'elev-cursor',
    paint: { 'circle-radius': 6, 'circle-color': '#6FA8BE', 'circle-stroke-color': '#fff', 'circle-stroke-width': 2, 'circle-opacity': 0 },
  });

  function highlightAtKm(km){
    cursorLine.setAttribute('x1', x(km)); cursorLine.setAttribute('x2', x(km)); cursorLine.setAttribute('opacity', '1');
    // interpolate elevation for a smooth readout even between sparse samples
    let elev = profile[0].elev;
    for(let i = 1; i < profile.length; i++){
      if(km <= profile[i].km){
        const span = profile[i].km - profile[i-1].km;
        const frac = span > 0 ? (km - profile[i-1].km) / span : 0;
        elev = profile[i-1].elev + (profile[i].elev - profile[i-1].elev) * frac;
        break;
      }
    }
    cursorDot.setAttribute('cx', x(km)); cursorDot.setAttribute('cy', y(elev)); cursorDot.setAttribute('opacity', '1');
    readout.textContent = `${num(km.toFixed(1))} km · ${num(Math.round(elev))} m`;
    if(liveReadout) liveReadout.textContent = `${num(km.toFixed(1))} km · ~${num(Math.round(elev))} m route elevation`;

    const [lat, lng] = pointAtFraction(t.path, totalKm > 0 ? km / totalKm : 0);
    const src = map.getSource('elev-cursor');
    if(src){ src.setData({ type: 'Point', coordinates: [lng, lat] }); map.setPaintProperty('elev-cursor-layer', 'circle-opacity', 1); }
  }

  // Let hike-mode.js drive the same cursor from live GPS position.
  window._dolopawsElevHighlight = highlightAtKm;

  svg.addEventListener('mousemove', (ev) => {
    const rect = svg.getBoundingClientRect();
    const px = (ev.clientX - rect.left) / rect.width * VW;
    const km = Math.max(0, Math.min(totalKm, ((px - padL) / (VW - padL - padR)) * totalKm));
    highlightAtKm(km);
  });

  // Map -> chart: hovering near the route line highlights the matching point
  map.on('mousemove', (e) => {
    let bestKm = 0, bestDist = Infinity, acc = 0;
    for(let i = 0; i < t.path.length; i++){
      const d = distMeters([e.lngLat.lat, e.lngLat.lng], t.path[i]);
      if(d < bestDist){ bestDist = d; bestKm = (i / (t.path.length - 1)) * totalKm; }
    }
    if(bestDist < 80) highlightAtKm(bestKm); // only react when hovering near the actual route
  });
}

// Owner's Overview option B (10 Dec 2026): where the walk gets tricky for a
// dog, on the map as on the home page's "How a walk fits your dog" map: the
// steepest stretch, the lanes and streets, the high point
// (trail-along-the-way.js). A km on an Overview line shows its stretch here.
let pendingStretch = null;
let showStretch = null;
function addAlongTheWayMarks(map, t, beforeId){
  const along = window.ORMAAlongTheWay;
  if(!along || !Array.isArray(t.path) || t.path.length < 2) return;
  const marks = along.marks(t, num);
  const lines = (pieces) => ({ type:'FeatureCollection', features:pieces.map(p => ({ type:'Feature', properties:{}, geometry:{ type:'LineString', coordinates:p.map(([lat, lng]) => [lng, lat]) } })) });
  const before = map.getLayer(beforeId) ? beforeId : undefined;
  map.addSource('along-roads', { type:'geojson', data:lines(marks.roads) });
  map.addLayer({ id:'along-roads-line', type:'line', source:'along-roads', layout:{ 'line-cap':'round', 'line-join':'round' },
    paint:{ 'line-color':'#B8842F', 'line-width':5, 'line-opacity':0.9 } }, before);
  map.addSource('along-steep', { type:'geojson', data:lines(marks.steep) });
  map.addLayer({ id:'along-steep-line', type:'line', source:'along-steep', layout:{ 'line-cap':'round', 'line-join':'round' },
    paint:{ 'line-color':'#9C3A25', 'line-width':6 } }, before);
  map.addSource('along-focus', { type:'geojson', data:lines([]) });
  map.addLayer({ id:'along-focus-line', type:'line', source:'along-focus', layout:{ 'line-cap':'round', 'line-join':'round' },
    paint:{ 'line-color':'#FFD666', 'line-width':12, 'line-opacity':0.75 } }, 'along-roads-line');
  const COLOURS = { steep:'#9C3A25', road:'#8A5A16', top:'#27352B' };
  const lngs = t.path.map(q => q[1]);
  const midLng = (Math.min(...lngs) + Math.max(...lngs)) / 2;
  const placed = [];
  marks.points.forEach(p => {
    const el = document.createElement('div');
    el.className = 'along-mark along-mark--' + p.kind;
    el.innerHTML = '<span class="along-mark-dot" style="background:' + COLOURS[p.kind] + '"></span><span class="along-mark-label" style="color:' + COLOURS[p.kind] + '">' + itinEsc(p.label) + '</span>';
    // A mark in the east half of the walk puts its label to the left, so it
    // stays on the map rather than running off the right edge (10 Dec 2026).
    // Two marks close together point their labels opposite ways.
    const near = placed.find(q => Math.hypot((q.at[0] - p.at[0]) * 111, (q.at[1] - p.at[1]) * 111 * Math.cos(p.at[0] * Math.PI / 180)) < 0.6);
    const flip = near ? !near.flip : p.at[1] > midLng;
    placed.push({ at:p.at, flip });
    if(flip) el.classList.add('along-mark--flip');
    new maplibregl.Marker({ element:el, anchor:flip ? 'right' : 'left', offset:[flip ? 8 : -8, 0] }).setLngLat([p.at[1], p.at[0]]).addTo(map);
  });
  showStretch = ranges => {
    const pieces = along.pieces(t, ranges);
    if(!pieces.length) return;
    map.getSource('along-focus').setData(lines(pieces));
    const bounds = new maplibregl.LngLatBounds();
    pieces.forEach(p => p.forEach(([lat, lng]) => bounds.extend([lng, lat])));
    map.fitBounds(bounds, { padding:80, maxZoom:16, duration:600 });
    const box = document.getElementById('trailMapBox');
    if(box && box.getBoundingClientRect && (box.getBoundingClientRect().top < 0 || box.getBoundingClientRect().bottom > window.innerHeight)){
      box.scrollIntoView({ behavior:'smooth', block:'center' });
    }
  };
  if(pendingStretch){ showStretch(pendingStretch); pendingStretch = null; }
}
document.addEventListener('click', event => {
  const button = event.target.closest && event.target.closest('.tp-km[data-ranges]');
  if(!button) return;
  event.preventDefault();
  event.stopPropagation();
  let ranges = [];
  try { ranges = JSON.parse(button.getAttribute('data-ranges')) || []; } catch(e) { return; }
  if(showStretch) return showStretch(ranges);
  // A phone loads the map on request: load it, then show the stretch.
  pendingStretch = ranges;
  const load = document.getElementById('mobileMapLoadBtn');
  if(load && !load.hidden) load.click();
});

function makeIconEl(iconKey, bgColor){
  if(window.DoloPawsIcons) return window.DoloPawsIcons.createMarkerElement(iconKey, { color: bgColor });
  const fallback = document.createElement('div');
  fallback.className = 'dp-marker';
  fallback.style.background = bgColor;
  fallback.style.borderRadius = '50%';
  fallback.style.border = '2px solid #fff';
  fallback.textContent = '•';
  return fallback;
}

// The terrain's height under the middle of the map, or null before its
// tiles have loaded (the terrain answers 0 until then).
function groundElevation(map){
  if(typeof map.queryTerrainElevation !== 'function') return null;
  const height = map.queryTerrainElevation(map.getCenter());
  return Number.isFinite(height) && height > 0 ? height : null;
}

// Calls back with the ground's height once the terrain knows it, or with
// null after a second and a half, so a slow connection still gets its 3D.
function whenGroundKnown(map, done, tries = 30){
  const check = () => {
    const height = groundElevation(map);
    tries -= 1;
    if(height !== null || tries <= 0) done(height);
    else setTimeout(check, 50);
  };
  // Never synchronously: the caller finishes switching 3D on first.
  setTimeout(check, 0);
}

function addTerrainToggle(map, containerId, exaggeration, pitch3D, existingBtn){
  // With `existingBtn`, the toggle joins the Map · Satellite · 3D group.
  let btn = existingBtn || null;
  if(!btn){
    const container = document.getElementById(containerId);
    if(!container) return;
    container.style.position = container.style.position || 'relative';
    btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = window.t('trail.view3d');
    btn.className = 'map-btn map-btn--terrain';
    container.appendChild(btn);
  }

  let elevationVisible = false; // clean, flat, label-first map by default
  let flatCamera = null;
  btn.addEventListener('click', () => {
    if(!elevationVisible){
      const currentZoom = typeof map.getZoom === 'function' ? map.getZoom() : 12.25;
      flatCamera = {
        center: typeof map.getCenter === 'function' ? map.getCenter() : undefined,
        zoom: currentZoom,
        bearing: typeof map.getBearing === 'function' ? map.getBearing() : undefined,
      };
      map.setTerrain({ source: 'terrain-dem-3d', exaggeration });
      if(!map.getLayer('hillshade-layer')){
        const beforeLayer = window.ORMAMapStyle.networkLayerId(map);
        map.addLayer({
          id: 'hillshade-layer',
          type: 'hillshade',
          source: 'terrain-dem',
          paint: {
            'hillshade-method': 'igor',
            'hillshade-exaggeration': 0.22,
            'hillshade-shadow-color': '#81907f',
            'hillshade-highlight-color': '#fffdf6',
            'hillshade-accent-color': '#60705f',
          },
        }, beforeLayer); // keep hillshade below the trail overlay and labels
      }
      // At close trail-detail zooms the camera can sit below a 2,000–3,000 m
      // terrain surface, blanking the map. Pull back to a safe planning zoom.
      //
      // And aim at the ground, not at sea level. The flat map's camera points at
      // elevation 0, and tilted 45° a walk 2,000 m up then sits above the top
      // of the view. An eased move drops `elevation`, so the camera is lifted
      // with a jump while the map is still flat, where it does not show, and
      // only then tilted. The terrain answers a moment after setTerrain.
      whenGroundKnown(map, height => {
        if(!elevationVisible) return;
        if(height !== null) map.jumpTo({ elevation: height });
        map.easeTo({ pitch: pitch3D, zoom: Math.min(currentZoom, 12.25), duration: 500 });
      });
      if(existingBtn){ btn.classList.add('on'); btn.setAttribute('aria-pressed', 'true'); }
      else btn.textContent = window.t('trail.viewFlat');
    } else {
      map.setTerrain(null);
      if(map.getLayer('hillshade-layer')) map.removeLayer('hillshade-layer');
      map.easeTo({
        pitch: 0,
        center: flatCamera && flatCamera.center,
        zoom: flatCamera && flatCamera.zoom,
        bearing: flatCamera && flatCamera.bearing,
        elevation: 0,
        duration: 500,
      });
      if(existingBtn){ btn.classList.remove('on'); btn.setAttribute('aria-pressed', 'false'); }
      else btn.textContent = window.t('trail.view3d');
    }
    elevationVisible = !elevationVisible;
  });
}

function increaseLabelDensity(map){
  const layers = map.getStyle().layers || [];
  layers.forEach(layer => {
    if(layer.type !== 'symbol') return;
    const sl = layer['source-layer'];
    // Only boost PLACE names (towns, villages, hamlets) and mountain peaks:
    // clearing their minzoom makes them appear even when zoomed far out,
    // which is the effect that was actually wanted. Everything else (POI
    // icons, road names, house numbers) keeps the style's own collision
    // rules, forcing those all visible at once made town centers like
    // Canazei unreadably dense.
    if(sl !== 'place' && sl !== 'mountain_peak') return;
    try {
      map.setLayerZoomRange(layer.id, 0, 24);
      map.setLayoutProperty(layer.id, 'text-optional', true);
      // NOTE: deliberately NOT setting text-allow-overlap/icon-allow-overlap
      // anymore, that disabled collision detection entirely and was the
      // root cause of the overcrowded map. MapLibre's collision logic now
      // prunes overlapping labels automatically at every zoom.
    } catch(e) { /* some layers may not support one of these props, skip silently */ }
  });
}

function addTerrainSource(map){
  map.addSource('terrain-dem', {
    type: 'raster-dem',
    tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
    tileSize: 256,
    encoding: 'terrarium',
    maxzoom: 15,
  });
  // MapLibre renders more reliably when hillshade and 3D terrain do not
  // compete for the same raster-dem source.
  map.addSource('terrain-dem-3d', {
    type: 'raster-dem',
    tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
    tileSize: 256,
    encoding: 'terrarium',
    maxzoom: 15,
  });
}

// Always-on subtle relief, AllTrails-style: terrain reads at a glance even
// in flat mode. The 3D toggle's own stronger hillshade layers on top.
function addBaseHillshade(map, beforeId){
  if(map.getLayer('base-hillshade') || !map.getSource('terrain-dem')) return;
  map.addLayer({
    id: 'base-hillshade',
    type: 'hillshade',
    source: 'terrain-dem',
    paint: {
      // Strengthened so the relief actually reads in flat mode: the old 0.25
      // was so faint the map looked flat beside AllTrails/Strava. A cool
      // shadow and warm highlight model the ridges like a shaded-relief map
      // without shouting over the calm base.
      //
      // Ramped, as the homepage's copy is, so the two cannot drift. It reaches
      // the same 0.45 by zoom 13 and a detail map opens no lower than that on
      // all but a handful of trails, so this map is unchanged in practice; the
      // ramp only spares the few that open at region zoom.
      'hillshade-exaggeration': [
        'interpolate', ['linear'], ['zoom'], 8, 0.16, 11, 0.3, 13, 0.45,
      ],
      'hillshade-shadow-color': '#4A5347',
      'hillshade-highlight-color': '#FBF7EC',
      'hillshade-method': 'igor',
    },
  }, beforeId && map.getLayer(beforeId) ? beforeId : undefined);
}

// Lifts on the trail detail map, ALL of them, same data as the homepage
// (the global `gondolas` array from trails-data.js). Lines and stations are
// GeoJSON layers rather than DOM markers, so rendering all ~700 lifts and
// ~1,400 stations costs nothing.
function escapeLiftPopupText(value){
  return String(value == null ? '' : value).replace(/[&<>"']/g,
    char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);
}

function publicLiftNote(note){
  return escapeLiftPopupText(String(note || '')
    .replace(/Operating season not recorded\s*[—-]\s*check directly with the operator before planning around it\.\s*/gi, '')
    .replace(/Station order \(from\/to\) reflects raw OSM way direction, NOT independently verified against elevation\s*-\s*treat the endpoint labels as unconfirmed for this batch\.\s*/gi, '')
    .trim());
}

function renderAllLifts(map, options){
  if (typeof gondolas === 'undefined' || !Array.isArray(gondolas) || !gondolas.length) return;
  if (map.getSource('detail-gondolas')) return;
  const visibility = options && options.visible ? 'visible' : 'none';

  const lineFeatures = [], stationFeatures = [];
  gondolas.forEach(g => {
    if (!g.from || !g.to || typeof g.from.lat !== 'number' || typeof g.to.lat !== 'number') return;
    lineFeatures.push({
      type: 'Feature',
      properties: { name: g.name, note: g.note || '', status: g.status },
      geometry: { type: 'LineString', coordinates: [[g.from.lng, g.from.lat], [g.to.lng, g.to.lat]] },
    });
    [g.from, g.to].forEach(st => {
      stationFeatures.push({
        type: 'Feature',
        properties: { name: g.name, note: g.note || '' },
        geometry: { type: 'Point', coordinates: [st.lng, st.lat] },
      });
    });
  });

  map.addSource('detail-gondolas', { type: 'geojson', data: { type: 'FeatureCollection', features: lineFeatures } });
  map.addLayer({
    id: 'detail-gondolas-line',
    type: 'line',
    source: 'detail-gondolas',
    layout: { 'line-join': 'round', 'line-cap': 'round', visibility },
    paint: {
      'line-color': ['match', ['get', 'status'], 'summer', '#4E90A8', 'no-summer', '#9C3A25', '#5A5548'],
      'line-width': 1.5,
      'line-opacity': 0.9,
    },
  });
  map.addSource('detail-gondola-stations', { type: 'geojson', data: { type: 'FeatureCollection', features: stationFeatures } });
  if(window.DoloPawsIcons){
    map.addLayer({
      id: 'detail-gondola-stations-layer',
      type: 'symbol',
      source: 'detail-gondola-stations',
      layout: {
        'icon-image': window.DoloPawsIcons.getMapImageName('lifts'),
        'icon-size': 1,
        visibility,
      },
    });
  } else {
    map.addLayer({
      id: 'detail-gondola-stations-layer',
      type: 'circle',
      source: 'detail-gondola-stations',
      layout: { visibility },
      paint: { 'circle-radius': 5, 'circle-color': '#4E90A8', 'circle-stroke-width': 1.5, 'circle-stroke-color': '#fff' },
    });
  }

  ['detail-gondolas-line', 'detail-gondola-stations-layer'].forEach(id => {
    map.on('mouseenter', id, () => { map.getCanvas().style.cursor = 'pointer'; });
    map.on('mouseleave', id, () => { map.getCanvas().style.cursor = ''; });
    map.on('click', id, (e) => {
      const p = e.features[0].properties;
      const note = publicLiftNote(p.note);
      new maplibregl.Popup({ offset: 10 })
        .setLngLat(e.lngLat)
        .setHTML(`<b>${escapeLiftPopupText(p.name)}</b>${note ? '<br>' + note : ''}`)
        .addTo(map);
    });
  });
}

// ============================================================
// IMPORTED CIRCUITS, start where you can actually park.
// OSM route relations have no official start point: the import stitches
// their segments into one line and begins wherever stitching happened to
// start, so a loop's km 0 can land mid-slope, far from any access.
// Before rendering, look up real amenity=parking spots around the route
// (Overpass, cached locally for 30 days) and rotate the loop so km 0
// sits at the path point nearest a parking area. Everything downstream, // flag, directions, arrows, weather anchor, hike mode, follows the
// rotated order automatically. Falls back silently to the imported order
// when no parking is close enough or the lookup fails or times out.
// ============================================================
const PARK_CACHE_TTL = 30 * 24 * 3600 * 1000;
const PARK_MAX_DIST_M = 350;      // parking must be this close to the route
// Parking refinement is helpful, but it is not allowed to delay the first
// trail render. The result is cached for the next visit if it arrives later.
const PARK_LOOKUP_WAIT_MS = 0;

function isLoopPath(path){
  return Array.isArray(path) && path.length > 20 &&
    distMeters(path[0], path[path.length - 1]) < 250;
}

function fetchNearbyParking(path){
  let minLat = 90, maxLat = -90, minLng = 180, maxLng = -180;
  path.forEach(([lat, lng]) => {
    if(lat < minLat) minLat = lat;
    if(lat > maxLat) maxLat = lat;
    if(lng < minLng) minLng = lng;
    if(lng > maxLng) maxLng = lng;
  });
  const PAD = 0.008; // ~800 m beyond the route's bounding box
  const bbox = `${minLat - PAD},${minLng - PAD},${maxLat + PAD},${maxLng + PAD}`;
  const query = `[out:json][timeout:8];(node["amenity"="parking"](${bbox});way["amenity"="parking"](${bbox}););out center 60;`;
  const mirrors = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter'];
  const tryMirror = (i) => fetch(mirrors[i], {
    method: 'POST',
    body: 'data=' + encodeURIComponent(query),
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  })
    .then(r => { if(!r.ok) throw new Error('overpass ' + r.status); return r.json(); })
    .catch(err => { if(i + 1 < mirrors.length) return tryMirror(i + 1); throw err; });
  return tryMirror(0).then(data => (data.elements || []).map(el => {
    const lat = el.lat != null ? el.lat : (el.center && el.center.lat);
    const lng = el.lon != null ? el.lon : (el.center && el.center.lon);
    return (lat == null || lng == null) ? null : { lat, lng, name: (el.tags && el.tags.name) || '' };
  }).filter(Boolean));
}

// The walk-in (trail.accessPath, data/start-access-paths.json): the mapped way
// from a start flag that sits off the line to the walk itself.
function accessPathLine(trail){
  const access = trail && trail.accessPath;
  return access && Array.isArray(access.path) && access.path.length > 1 &&
    access.path.every(p => Array.isArray(p) && Number.isFinite(p[0]) && Number.isFinite(p[1]))
    ? access.path : null;
}

function accessPathWords(trail){
  const lengthM = Number(trail && trail.accessPath && trail.accessPath.lengthM);
  const distance = !Number.isFinite(lengthM) ? null
    : lengthM >= 1000 ? `${num(Math.round(lengthM / 100) / 10)} km` : `${Math.max(10, Math.round(lengthM / 10) * 10)} m`;
  return distance
    ? tx('Grey line: about {distance} on foot from the start flag to the walk. Not part of the walk’s distance.', { distance })
    : tx('Grey line: on foot from the start flag to the walk. Not part of the walk’s distance.');
}

function nearestPathIndex(path, pt){
  let best = 0, bestD = Infinity;
  for(let i = 0; i < path.length; i++){
    const d = distMeters(path[i], [pt.lat, pt.lng]);
    if(d < bestD){ bestD = d; best = i; }
  }
  return { index: best, dist: bestD };
}

function applyLoopRotation(trail, rot){
  if(rot.index > 0){
    const path = trail.path;
    const closed = distMeters(path[0], path[path.length - 1]) < 30;
    const open = closed ? path.slice(0, -1) : path.slice();
    const rotated = open.slice(rot.index).concat(open.slice(0, rot.index));
    rotated.push(rotated[0].slice()); // close the loop at the new start
    trail.path = rotated;
  }
  trail.startPoint = {
    lat: trail.path[0][0],
    lng: trail.path[0][1],
    label: rot.name
      ? window.t('trail.startParkName', { name: rot.name })
      : window.t('trail.startParking'),
  };
  trail.lat = trail.path[0][0];
  trail.lng = trail.path[0][1];
  // The start is now on the line, so the walk-in from the old flag no longer applies.
  delete trail.accessPath;
}

function improveLoopStart(trail, options){
  if(!trail || trail.curated !== false || !isLoopPath(trail.path)) return Promise.resolve();
  const deferOnMiss = !!(options && options.deferOnMiss);
  const cacheKey = 'dolopaws-parkstart-' + trail.id;
  try {
    const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
    if(cached && Date.now() - cached.at < PARK_CACHE_TTL){
      if(cached.rot) applyLoopRotation(trail, cached.rot);
      return Promise.resolve();
    }
  } catch (e) { /* unreadable cache, just refetch */ }

  const lookup = fetchNearbyParking(trail.path).then(parkings => {
    let best = null;
    parkings.forEach(p => {
      const near = nearestPathIndex(trail.path, p);
      if(near.dist <= PARK_MAX_DIST_M && (!best || near.dist < best.dist)){
        best = { index: near.index, dist: near.dist, name: p.name };
      }
    });
    const rot = best ? { index: best.index, name: best.name } : null;
    try { localStorage.setItem(cacheKey, JSON.stringify({ at: Date.now(), rot })); } catch (e) {}
    return rot;
  }).catch(() => null);

  // A trail-detail navigation must never wait on Overpass. On the first visit,
  // let the lookup finish into the cache while the page renders immediately;
  // later visits can apply that cached start synchronously above.
  if(deferOnMiss) return Promise.resolve();

  // Non-navigation callers may still opt into the former bounded wait.
  const timeout = new Promise(res => setTimeout(() => res('timeout'), PARK_LOOKUP_WAIT_MS));
  return Promise.race([lookup, timeout]).then(rot => {
    if(rot && rot !== 'timeout') applyLoopRotation(trail, rot);
  });
}


// ============================================================
// "FROM PARKING TO PAWS", one named, km-ordered itinerary that
// replaces the separate directions/rifugi/water lists. Base steps
// (parking, start, decision points, finish) render immediately;
// named amenities from the OSM files arrive asynchronously via
// detail-pois.js callbacks and slot in by km.
// ============================================================
const itin = { trail: null, items: [], cumKm: null };

// Curated trail data stores labels in English; translate the known
// templates on the fly in Italian mode (same approach as imported descs).
function trLabel(label){
  if(!label || (window.DoloPawsI18n && window.DoloPawsI18n.lang) !== 'it') return label;
  const own = trailWords(label);
  if(own !== label) return own;
  const RULES = [
    [/^Start here, main parking area at (.+)$/, 'Parti qui, parcheggio principale a $1'],
    [/^Start here, main lake access & parking, by (.+)$/, 'Parti qui, accesso principale al lago e parcheggio, presso $1'],
    [/^Route start per OpenStreetMap, best parking\/access not yet verified$/, 'Inizio del percorso secondo OpenStreetMap, parcheggio/accesso migliore non ancora verificato'],
    [/^Lakeside fountain$/, 'Fontana in riva al lago'],
    [/^Trailhead fountain$/, 'Fontana alla partenza'],
    [/^Village fountain$/, 'Fontana del paese'],
    [/^Waterfall stream$/, 'Torrente della cascata'],
    [/^Stream crossing$/, 'Attraversamento del torrente'],
    [/^Drinking water(?: \(OSM-verified location\))?$/, 'Acqua potabile'],
    [/^Mountain\/upper station$/, 'Stazione a monte'],
    [/^Valley\/lower station$/, 'Stazione a valle'],
  ];
  for(const [re, out] of RULES){ if(re.test(label)) return label.replace(re, out); }
  return label;
}

function itinIcon(kind){
  const S = 'width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style="flex:none;"';
  if(kind === 'park') return `<svg ${S}><rect x="3" y="3" width="18" height="18" rx="5" fill="#378ADD"/><path d="M9 17V7h4a3.2 3.2 0 010 6.4H9" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  if(kind === 'flag') return `<svg ${S}><path d="M7 21V4" stroke="#2E4034" stroke-width="2" stroke-linecap="round"/><path d="M7 5h10l-2.4 3.5L17 12H7z" fill="#E24B4A"/></svg>`;
  if(kind === 'food') return `<svg ${S}><path d="M5 9h11v6a4 4 0 01-4 4H9a4 4 0 01-4-4z" fill="#BA7517"/><path d="M16 10h1.6a2.2 2.2 0 010 4.4H16" fill="none" stroke="#BA7517" stroke-width="1.8"/><path d="M8.5 6.5c0-1 .8-1.4.8-2.3M12 6.5c0-1 .8-1.4.8-2.3" stroke="#BA7517" stroke-width="1.5" stroke-linecap="round" fill="none"/></svg>`;
  if(kind === 'hut') return `<svg ${S}><path d="M4 11l8-7 8 7" fill="none" stroke="#8A5A16" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 10v9h12v-9" fill="#D6A038" stroke="#8A5A16" stroke-width="1.6" stroke-linejoin="round"/><path d="M10 19v-5h4v5" fill="#8A5A16"/></svg>`;
  if(kind === 'water') return `<svg ${S}><path d="M12 3c3 3.6 4.8 6.3 4.8 8.8a4.8 4.8 0 11-9.6 0C7.2 9.3 9 6.6 12 3z" fill="#378ADD"/></svg>`;
  if(kind === 'switch') return `<svg ${S}><path d="M12 20v-8M12 12L6.5 6M12 12l5.5-6" fill="none" stroke="#7F77DD" stroke-width="2.2" stroke-linecap="round"/><circle cx="6.5" cy="6" r="1.7" fill="#7F77DD"/><circle cx="17.5" cy="6" r="1.7" fill="#AFA9EC"/></svg>`;
  if(kind === 'view') return `<svg ${S}><path d="M5 8h3l1.2-2h5.6L16 8h3v10H5z" fill="none" stroke="#28736B" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="13" r="3" fill="none" stroke="#28736B" stroke-width="2"/></svg>`;
  if(kind === 'picnic') return `<svg ${S}><path d="M4 9.5h16M8 9.5 5.5 18M16 9.5l2.5 8.5M6.6 14.5h10.8" fill="none" stroke="#4E7256" stroke-width="2" stroke-linecap="round"/></svg>`;
  if(kind === 'sight') return `<svg ${S}><path d="M8 20V4.5" stroke="#5A5548" stroke-width="2" stroke-linecap="round"/><path d="M8 5.5h8.5l-2.1 3 2.1 3H8z" fill="#5A5548"/></svg>`;
  return `<svg ${S}><ellipse cx="12" cy="15.5" rx="4" ry="3.4" fill="#1D9E75"/><ellipse cx="7" cy="10.8" rx="1.5" ry="2" fill="#5DCAA5"/><ellipse cx="10.5" cy="8.6" rx="1.5" ry="2" fill="#5DCAA5"/><ellipse cx="14" cy="8.6" rx="1.5" ry="2" fill="#5DCAA5"/><ellipse cx="17.5" cy="10.8" rx="1.5" ry="2" fill="#5DCAA5"/></svg>`;
}

function itinCumKm(path){
  const cum = [0];
  for(let i = 1; i < path.length; i++) cum.push(cum[i-1] + distMeters(path[i-1], path[i]) / 1000);
  return cum;
}

function itinEsc(x){
  return String(x).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
}

function itinRender(){
  const box = document.getElementById('trailItinerary');
  if(!box || !itin.trail) return;
  const items = itin.items.slice().sort((a, b) => a.sort - b.sort);
  box.innerHTML = items.map(it =>
    `<div class="itin-row">${itinIcon(it.icon)}<span>${it.html}</span></div>`).join('');
}

function itinAdd(icon, sort, html){
  itin.items.push({ icon, sort, html });
}

function itinKmLabel(km){
  return `<b style="font-weight:700;">Km ${num(km % 1 === 0 ? km : km.toFixed(1))}</b>`;
}

function buildItinerary(t){
  itin.trail = t;
  itin.items = [];
  itin.cumKm = Array.isArray(t.path) && t.path.length > 1 ? itinCumKm(t.path) : null;
  const isLoop = Array.isArray(t.path) && t.path.length > 1
    && distMeters(t.path[0], t.path[t.path.length-1]) < 200;

  // 1. Parking / access, the named startPoint label plus a directions
  // link into whatever navigation app this device prefers: Apple Maps on
  // iOS/macOS, Google Maps elsewhere. Neutral label, destination pre-filled.
  const sp = t.startPoint || { lat: t.lat, lng: t.lng, label: '' };
  const isApple = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
  const mapsUrl = isApple
    ? `https://maps.apple.com/?daddr=${sp.lat},${sp.lng}`
    : `https://www.google.com/maps/dir/?api=1&destination=${sp.lat},${sp.lng}`;
  const parkLabel = sp.label ? itinEsc(trLabel(trustedStartLabel(t, sp.label))) : window.t('trail.itinParkFallback');
  itinAdd('park', -2, `${parkLabel} · <a href="${mapsUrl}" target="_blank" rel="noopener">${window.t('trail.openMaps')}</a>`);

  // 2. The start flag.
  itinAdd('flag', -1, window.t('trail.itinStart'));

  // 3. Curated rifugi and water points (they carry real names + km).
  (Array.isArray(t.rifugi) ? t.rifugi : []).forEach(r => {
    if(r.km > 0) itinAdd('hut', r.km, `${itinKmLabel(r.km)}, ${itinEsc(r.name)}`);
  });
  trustedWaterLines(t).forEach(w => {
    const count = w.count > 1 ? ` (${window.t('trail.waterPointCount', {n: w.count})})` : '';
    if(w.km > 0) itinAdd('water', w.km, `${itinKmLabel(w.km)}, ${itinEsc(trLabel(w.label))}${count}`);
  });

  // 4. Decision points, where the route switches numbered trails.
  (Array.isArray(t.decisionPoints) ? t.decisionPoints : []).forEach(d => {
    itinAdd('switch', d.km, `${itinKmLabel(d.km)}, ${itinEsc(trailWords(d.instruction))}`);
  });

  // 5. Closing step.
  itinAdd('paw', 1e9, isLoop
    ? window.t('trail.itinLoopEnd', {d: t.distance})
    : window.t('trail.itinEnd', {d: t.distance}));

  itinRender();

  // 6. Named amenities from the OSM datasets, joined to their km on the
  // route (only places within ~120 m of the actual path).
  const MAX_OFF_M = 120;
  function kmOnPath(lat, lng){
    if(!itin.cumKm) return null;
    let best = -1, bestD = Infinity;
    for(let i = 0; i < t.path.length; i++){
      const d = distMeters(t.path[i], [lat, lng]);
      if(d < bestD){ bestD = d; best = i; }
    }
    return bestD <= MAX_OFF_M ? { km: itin.cumKm[best], off: bestD } : null;
  }
  const seen = new Set(itin.items.map(i => i.html.toLowerCase()));

  window.onDetailPoisReady = (features) => {
    let added = 0;
    (features || []).forEach(f => {
      if(added >= 4) return;
      const p = f.properties || {};
      if(!p.name) return;
      const [lng, lat] = f.geometry.coordinates;
      const hit = kmOnPath(lat, lng);
      if(!hit || hit.km <= 0.05) return;
      const nameKey = p.name.toLowerCase();
      if([...seen].some(h => h.includes(nameKey))) return;
      const isHut = p.tourism === 'alpine_hut' || p.tourism === 'wilderness_hut' || p.amenity === 'shelter';
      itinAdd(isHut ? 'hut' : 'food', hit.km, `${itinKmLabel(Math.round(hit.km*10)/10)}, ${itinEsc(p.name)}`);
      seen.add(nameKey);
      added++;
    });
    if(added) itinRender();
  };

  window.onDetailWaterReady = (features) => {
    // Only fill from OSM when the trail has no curated water list.
    if(Array.isArray(t.waterSources) && t.waterSources.length) return;
    let added = 0;
    (features || []).forEach(f => {
      if(added >= 2) return;
      const [lng, lat] = f.geometry.coordinates;
      const hit = kmOnPath(lat, lng);
      if(!hit || hit.km <= 0.05) return;
      const label = (f.properties && f.properties.name) ? f.properties.name : window.t('legend.water');
      itinAdd('water', hit.km, `${itinKmLabel(Math.round(hit.km*10)/10)}, ${itinEsc(label)}`);
      added++;
    });
    if(added) itinRender();
  };

  // Viewpoints, picnic spots and named sights from the trail-corridor
  // amenity sweep, a couple of each, placed at their km on the route.
  window.onDetailPlacesReady = (features) => {
    const plainT = (key, fb) => {
      if(!window.t) return fb;
      const v = window.t(key);
      return v === key ? fb : v;
    };
    const CAP = { viewpoint: 2, picnic: 2, sight: 2 };
    const added = { viewpoint: 0, picnic: 0, sight: 0 };
    let any = 0;
    (features || []).forEach(f => {
      const p = f.properties || {};
      const kind = p.kind;
      if(!(kind in CAP) || added[kind] >= CAP[kind]) return;
      if(kind === 'sight' && !p.name) return;   // unnamed crosses are noise
      const [lng, lat] = f.geometry.coordinates;
      const hit = kmOnPath(lat, lng);
      if(!hit || hit.km <= 0.05) return;
      const label = p.name
        || (kind === 'viewpoint' ? plainT('poi.viewpoint', 'Viewpoint') : plainT('poi.picnic', 'Picnic spot'));
      const nameKey = label.toLowerCase();
      if([...seen].some(h => h.includes(nameKey))) return;
      const icon = kind === 'viewpoint' ? 'view' : (kind === 'picnic' ? 'picnic' : 'sight');
      itinAdd(icon, hit.km, `${itinKmLabel(Math.round(hit.km*10)/10)}, ${itinEsc(label)}`);
      seen.add(nameKey);
      added[kind]++;
      any++;
    });
    if(any) itinRender();
  };
}

const params = new URLSearchParams(window.location.search);
// A URL may name a trail by id or by its readable slug. The loader owns that
// mapping (it has the manifest) and the id stays the key everywhere below, so
// a link shared before slugs existed resolves to exactly the same trail.
const requestedTrailParam = params.get('id');
const trailId = (window.DoloPawsRegionalData && window.DoloPawsRegionalData.resolveTrailId)
  ? window.DoloPawsRegionalData.resolveTrailId(requestedTrailParam)
  : requestedTrailParam;
const trailReturnTarget = params.get('from');
const hikeDeepLinkRequested = params.get('hike') === '1';
// The day the reader was planning for when they left the list. Without it this
// page answered for today and quietly changed the question: a Saturday walk
// read against Thursday's heat. Bounded to the fortnight the homepage offers,
// so a stale or invented date falls back to today rather than to nothing.
const plannedWalkDate = (() => {
  const value = params.get('date') || '';
  if(!/^\d{4}-\d{2}-\d{2}$/.test(value)) return '';
  const today = new Date();
  const iso = offset => {
    const day = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset);
    return `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;
  };
  return value >= iso(0) && value <= iso(14) ? value : '';
})();
window.ORMAPlannedWalkDate = plannedWalkDate;
let pendingTrailAction = params.get('action');
let trailActionConsumed = false;

window.DoloPawsTrailAction = {
  request(action){
    const url = new URL(window.location.href);
    url.searchParams.set('action', action);
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    pendingTrailAction = action;
    trailActionConsumed = false;
    if(window.DoloPawsGuestContext){
      window.DoloPawsGuestContext.captureCurrent(action, trailId);
    }
    // Sign-up first (dog first, 4 Dec 2026): most people who tap save, review
    // or photo here have no account yet; "I already have an account" is one tap.
    if(window.DoloPawsAuthUI){
      const i18n = window.DoloPawsI18n;
      const say = text => (i18n && typeof i18n.phrase === 'function' ? i18n.phrase(text) : text);
      if(['save', 'review', 'photo'].includes(action)){
        window.DoloPawsAuthUI.openSignup({
          title: action === 'save' ? say('Save this walk') : '',
          hint: say('Free, and takes a few seconds.'),
        });
      } else window.DoloPawsAuthUI.openLogin();
    }
  },
  consume(action){
    if(trailActionConsumed || pendingTrailAction !== action) return false;
    if(window.DoloPawsGuestContext){
      const context = window.DoloPawsGuestContext.consumeAction(
        window.localStorage,
        action,
        trailId
      );
      if(!context){
        trailActionConsumed = true;
        pendingTrailAction = null;
        const staleUrl = new URL(window.location.href);
        staleUrl.searchParams.delete('action');
        window.history.replaceState(
          null,
          '',
          staleUrl.pathname + staleUrl.search + staleUrl.hash
        );
        return false;
      }
    }
    trailActionConsumed = true;
    pendingTrailAction = null;
    const url = new URL(window.location.href);
    url.searchParams.delete('action');
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    return true;
  },
  get pending(){ return pendingTrailAction; },
};

// Where "back" goes, restricted to this site's own list pages so a crafted
// address cannot bounce a reader somewhere else. The homepage was not on the
// list, which is why the main discovery surface -- the one that ranks trails
// for your dog -- was the one surface you could not get back to.
function safeTrailReturn(value){
  if(!value || /^(?:[a-z]+:|\/\/)/i.test(value)) return '';
  if(/^\/(?:\?[^#]*)?(?:#.*)?$/.test(value)) return value;
  if(/^\//.test(value)) return '';
  return /^(?:browse-trails|compare|saved|journal)\.html(?:\?[^#]*)?(?:#.*)?$/i.test(value) ? value : '';
}

let trailInitStarted = false;
function init(){
  if(trailInitStarted) return;
  trailInitStarted = true;
  if(window.DoloPawsRegions && typeof trails !== 'undefined') window.DoloPawsRegions.assign(trails);
  const trail = (typeof trails !== 'undefined') ? trails.find(x => x.id === trailId) : null;

  if(!trail){
    document.title = window.t('trail.notFound') + ' | ORMA';
    // The page body is .td2 since the redesign; this looked only for the old
    // .td-wrap, found nothing, and left an empty trail with live Start, Save
    // and GPX buttons on every withdrawn or mistyped link.
    const wrap = document.querySelector('.td2') || document.querySelector('.td-wrap');
    if(wrap){
      wrap.innerHTML = `
        <div class="td-wrap" style="max-width:620px;margin:48px auto;text-align:center;">
          <h1>${window.t('trail.notFound')}</h1>
          <p style="margin:14px 0 24px;color:var(--ink-soft);">${window.t('trail.notFoundSub')}</p>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            <a class="auth-submit" href="browse-trails.html" style="display:inline-block;width:auto;padding:11px 22px;text-decoration:none;">${tx('Browse all trails')}</a>
            <a class="fav-btn" href="/" style="display:inline-block;padding:11px 22px;text-decoration:none;">${tx('Go to homepage')}</a>
          </div>
        </div>`;
    }
    return;
  }

  // Cached real-world starts are applied before rendering. A cache miss starts
  // the lookup in the background so a slow third-party service cannot hold a
  // mobile navigation on the loading shell.
  improveLoopStart(trail, { deferOnMiss:true })
    .then(() => renderTrail(trail), () => renderTrail(trail));
}

function renderTrail(t){
  buildItinerary(t);
  const hasRoutePath = Array.isArray(t.path) && t.path.length > 1;
  const routeDataNotice = document.getElementById('routeDataNotice');
  if(routeDataNotice){
    routeDataNotice.hidden = hasRoutePath;
    routeDataNotice.textContent = window.t('trail.routeUnavailable');
  }
  const breadcrumb = document.getElementById('tdBreadcrumb');
  const returnTarget = safeTrailReturn(trailReturnTarget);
  if(breadcrumb && returnTarget){
    breadcrumb.href = returnTarget;
    breadcrumb.textContent = '← ' + (returnTarget.startsWith('saved.html') ? tx('Back to saved trails')
      : returnTarget.startsWith('journal.html') ? tx('Back to journal')
      : returnTarget.startsWith('compare.html') ? tx('Back to comparison')
      : returnTarget.startsWith('/') ? tx('Back to your matches')
      : tx('Back to trail results'));
  }
  const logWalkBtn = document.getElementById('logWalkBtn');
  if(logWalkBtn){
    const journalReturn = encodeURIComponent(`trail.html?id=${encodeURIComponent((window.DoloPawsRegionalData && window.DoloPawsRegionalData.slugFor ? window.DoloPawsRegionalData.slugFor(t.id) : (t.id)))}`);
    logWalkBtn.href = `journal.html?trail=${encodeURIComponent(t.id)}&from=${journalReturn}`;
  }
  // Adjust this walk: the route planner, started from this walk's line
  // (route-adjust.js). The copy is the reader's own and is never Verified.
  const adjustWalkBtn = document.getElementById('adjustWalkBtn');
  if(adjustWalkBtn){
    const hasLine = Array.isArray(t.path) && t.path.length > 1;
    adjustWalkBtn.hidden = !hasLine;
    adjustWalkBtn.href = `route-planner.html?trail=${encodeURIComponent(t.id)}`;
  }
  // Do not reserve an empty elevation panel for routes without profile data.
  const elevationCard = document.getElementById('tdElevationPanel');
  const hasElevationProfile = Array.isArray(t.elevationProfile) && t.elevationProfile.length > 1;
  if(elevationCard){
    elevationCard.hidden = !hasElevationProfile;
    const experienceGrid = elevationCard.closest('.trail-experience-grid');
    if(experienceGrid) experienceGrid.classList.toggle('trail-experience-grid--itinerary-only', !hasElevationProfile);
  }
  // A walk's own page (trails/<slug>.html) arrives with the title search
  // shows for it; trail.html?id=… gets one here.
  const pageTitle = document.getElementById('pageTitle');
  if(!pageTitle.hasAttribute('data-orma-seo-title')){
    document.title = `${trailDisplayName(t)} | ORMA`;
    pageTitle.textContent = `${trailDisplayName(t)} | ORMA`;
  }
  document.getElementById('trailName').textContent = trailDisplayName(t);
  // The words the walk's page carried before this script ran (see
  // fullTrailPage in scripts/generate-trail-pages.js) give way to the page
  // drawn here.
  document.querySelectorAll('[data-orma-prefill]').forEach(node => node.remove());
  // What the name means, under the name. 109 of the 162 trails are signed in
  // German, French or Italian; the name stays as the signpost has it, and this
  // says what it means for a reader who does not.
  const gloss = document.getElementById('trailNameGloss');
  if(gloss){
    gloss.textContent = trailWords(t.nameGloss) || '';
    gloss.hidden = !t.nameGloss;
  }
  document.getElementById('trailName').removeAttribute('aria-busy');
  // The homepage's Explore menu lists the last trails opened. Kept in this
  // browser only, never sent anywhere, and capped so it stays a shortlist.
  try{
    const recentKey = 'orma-recent-trails-v1';
    const recent = JSON.parse(localStorage.getItem(recentKey) || '[]');
    const kept = (Array.isArray(recent) ? recent : []).filter(item => item && item.id !== t.id);
    kept.unshift({ id:t.id, name:t.name, area:t.valley || t.area || '', at:Date.now() });
    localStorage.setItem(recentKey, JSON.stringify(kept.slice(0, 8)));
  }catch(error){ /* Storage can be unavailable in private browsing. */ }
  // Photo-backed hero (per prototype): trail photo under a dark gradient.
  // Trails without an image keep the flat dark hero.
  if(t.imageIcon){
    const heroPhoto = document.getElementById('tdHeroPhoto');
    const heroVeil = document.getElementById('tdHeroVeil');
    if(heroPhoto && heroVeil){
      const responsivePhotoByTrailId = {
        'lago-braies':'images/lago-di-braies.webp',
        'lago-carezza':'images/lago-di-carezza.webp',
        'osm-16322228':'images/boucle-du-marais-des-chassettes.webp',
        'osm-10116380':'images/itineraire-decouverte-de-la-nature.webp',
      };
      const responsiveSource = responsivePhotoByTrailId[t.id] || t.imageIcon;
      const responsiveWidths = {
        'images/lago-di-braies.webp':[480,900],
        'images/lago-di-carezza.webp':[480,900],
        'images/boucle-du-marais-des-chassettes.webp':[480,960,1280],
        'images/itineraire-decouverte-de-la-nature.webp':[480,960,1280],
      }[responsiveSource];
      if(responsiveWidths){
        const stem = responsiveSource.replace(/\.webp$/, '');
        heroPhoto.src = `${stem}.jpg`;
        heroPhoto.srcset = responsiveWidths.map((width, index) =>
          `${width === 900 ? responsiveSource : `${stem}-${width}.webp`} ${width}w`
        ).join(', ');
        heroPhoto.sizes = '(max-width: 700px) 100vw, 1200px';
      } else if(/^https:\/\/commons\.wikimedia\.org\/wiki\/Special:Redirect\/file\//i.test(t.imageIcon)){
        const separator = t.imageIcon.includes('?') ? '&' : '?';
        heroPhoto.src = `${t.imageIcon}${separator}width=960`;
        heroPhoto.srcset = [480, 960, 1600].map(width =>
          `${t.imageIcon}${separator}width=${width} ${width}w`
        ).join(', ');
        heroPhoto.sizes = '(max-width: 700px) 100vw, 1200px';
      } else {
        heroPhoto.src = t.imageIcon;
      }
      heroPhoto.decoding = 'async';
      heroPhoto.fetchPriority = 'high';
      heroPhoto.alt = trailWords(t.imageAlt) || tx('{name} trail photograph', { name: trailDisplayName(t) });
      heroPhoto.hidden = false;
      heroVeil.hidden = false;
      const creditEl = document.getElementById('tdHeroCredit');
      const creditText = document.getElementById('tdHeroCreditText');
      const credit = window.DoloPawsPhotoProvenance
        ? window.DoloPawsPhotoProvenance.heroCredit(t)
        : null;
      if(creditEl && creditText && credit){
        // A caption under the photo (21 Nov review), not a round "C" to open.
        creditText.replaceChildren();
        // Creative Commons requires the creator and the licence, not just a link to
        // the source. The static generator already renders both; a trail served
        // only by this dynamic page must not be credited more thinly.
        // "Photo: Martin Kraft · CC BY-SA 4.0" (4 Dec): the name links to the
        // photo's page and the licence to its terms, both as quiet links that
        // read as text. The creator and the licence stay, as the licence asks.
        const quiet=(href,text,rel)=>{
          const link=document.createElement('a');
          link.href=href;link.target='_blank';link.rel=rel;link.className='q-src';link.textContent=text;
          return link;
        };
        if(t.imageCreator && !credit.notAPhoto){
          creditText.appendChild(document.createTextNode(tx('Photo:') + ' '));
          creditText.appendChild(credit.url ? quiet(credit.url,t.imageCreator,'noopener nofollow') : document.createTextNode(t.imageCreator));
        }else if(credit.url){
          creditText.appendChild(quiet(credit.url,credit.label,'noopener nofollow'));
        }else creditText.appendChild(document.createTextNode(credit.label));
        if(t.imageLicence && !credit.notAPhoto){
          creditText.appendChild(document.createTextNode(' · '));
          if(t.imageLicenceUrl){
            const licence=quiet(t.imageLicenceUrl,t.imageLicence,'license noopener');
            creditText.appendChild(licence);
          }else creditText.appendChild(document.createTextNode(t.imageLicence));
        }
        creditEl.hidden=false;
      }
      // The picture is the walk's route map or an ORMA drawing, not a photo
      // (owner, 10 Dec 2026): a small "Photo wanted" chip after its caption,
      // leading to the walk's own Add a photo card.
      if(creditEl && creditText && window.DoloPawsPhotoProvenance && window.DoloPawsPhotoProvenance.needsPhoto(t)){
        if(!credit) creditText.replaceChildren();
        const wanted=document.createElement('a');
        wanted.href='#td2PhotosCard';wanted.className='td2-photo-wanted';wanted.textContent=tx('Photo wanted');
        creditText.appendChild(wanted);
        creditEl.hidden=false;
      }
      // The web page shows the picture as a tile on the map
      // (trail-layout.js), where the caption is not shown: the chip hangs
      // under the tile.
      const tile = document.querySelector('.tl-phototile');
      const tileNote = tile && tile.querySelector('.tl-photo-wanted');
      if(tile && window.DoloPawsPhotoProvenance && window.DoloPawsPhotoProvenance.needsPhoto(t)){
        if(!tileNote){
          const note=document.createElement('span');
          note.className='tl-photo-wanted';note.textContent=tx('Photo wanted');
          tile.appendChild(note);
        }
      }else if(tileNote) tileNote.remove();
    }
  }
  document.getElementById('trailMeta').textContent =
    `${t.area} · ${num(t.distance)} km · ${tx('{m} m gain', { m: t.elevation })} · ${window.ORMARouteReturn ? window.ORMARouteReturn.formatDuration(t.hours) : `${num(t.hours)} h`} · ${trailWords(t.terrainType)}`;
  document.getElementById('trailBadges').innerHTML =
    trailProductBadge(t.safetyLevel, trailSafetyLabel(t)) +
    (t.paid ? trailProductBadge('neutral', window.t('card.paid')) : '');
  const voice = window.DoloPawsReaderVoice;
  const readerLang = (window.DoloPawsI18n && window.DoloPawsI18n.lang) === 'it' ? 'it' : 'en';
  const rawDescription = voice ? voice.clean(trField(t, 'desc'), readerLang) : trField(t, 'desc');
  const descriptionSentences = String(rawDescription).match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [rawDescription];
  let conciseDescription = '';
  for (const sentence of descriptionSentences) {
    const candidate = `${conciseDescription}${conciseDescription ? ' ' : ''}${sentence.trim()}`;
    if (candidate.length > 330) break;
    conciseDescription = candidate;
    if (conciseDescription.length > 190) break;
  }
  if (!conciseDescription) conciseDescription = String(rawDescription).slice(0, 327).trimEnd() + (String(rawDescription).length > 327 ? '…' : '');
  document.getElementById('trailDesc').textContent = conciseDescription;
  document.getElementById('trailTips').textContent = t.tips ? window.t('trail.tip', {tip: voice ? voice.clean(trField(t, 'tips'), readerLang) : trField(t, 'tips')}) : '';

  // Community v0: "N dogs hiked this trail this week", anonymous counts
  // from hike-mode starts. Deliberately renders NOTHING at zero: an empty
  // trail should look quiet, not dead.
  function showWeeklyHikes(){
    if (!window.DoloPawsCommunity) return;
    window.DoloPawsCommunity.getWeeklyHikeCount(t.id).then(n => {
      if (!n || n < 1) return;
      const chip = document.getElementById('dogsChip');
      if (!chip) return;
      const weeklyLabel = n === 1 ? window.t('trail.dogsWeek1') : window.t('trail.dogsWeek', {n});
      chip.innerHTML = window.DoloPawsIcons
        ? window.DoloPawsIcons.renderIconSvg('dog', { mode:'inline', color:'currentColor', size:14 }) + `<span>${itinEsc(weeklyLabel)}</span>`
        : itinEsc(weeklyLabel);
      chip.classList.add('dp-inline-status');
      chip.hidden = false;
    });
  }
  if (window.DoloPawsCommunity) showWeeklyHikes();
  else window.addEventListener('dolopaws-auth-ready', showWeeklyHikes, { once: true });

  // Provenance banner: imported (OSM) vs verified (curated) trails.
  (function () {
    const descEl = document.getElementById('trailDesc');
    if (!descEl || document.getElementById('osmProvenance')) return;
    const box = document.createElement('div');
    box.id = 'osmProvenance';
    box.className = 'trail-provenance';
    const trust = window.DoloPawsTrailTrust;
    const provStyle = trust && trust.tierBadgeStyle ? trust.tierBadgeStyle(t) : (t.curated === false ? 'imported' : 'verified');
    const provenanceIcon = window.DoloPawsIcons
      ? window.DoloPawsIcons.renderIconSvg(provStyle, { mode:'inline', color:'currentColor', size:16 })
      : '';
    box.style.cssText = 'margin:10px 0 14px;padding:10px 14px;border-left:4px solid #2E4034;background:#eef3ef;border-radius:6px;font-size:13px;line-height:1.5;';
    box.innerHTML = provenanceIcon + '<strong>' + tx('Trail planning information.') + '</strong> ' + tx('Based on map data and ORMA’s own sources. Conditions can change, so check locally before setting out.');
    descEl.parentNode.insertBefore(box, descEl);

    // Trail hazards, surfaceHazards used to feed only the match scoring;
    // surface them to the reader too, right under the provenance banner.
    const surfaceVerified = !trust || !trust.categoryVerified || trust.categoryVerified(t, 'surfaceHazards');
    if (surfaceVerified && Array.isArray(t.surfaceHazards) && t.surfaceHazards.length && !document.getElementById('trailHazards')) {
      const hz = document.createElement('div');
      hz.id = 'trailHazards';
      hz.style.cssText = 'margin:0 0 14px;padding:10px 14px;border-left:4px solid #9C3A25;background:#faeeea;border-radius:6px;font-size:13px;line-height:1.5;';
      const warningIcon = window.DoloPawsIcons ? window.DoloPawsIcons.renderIconSvg('warning', { mode:'inline', color:'currentColor', size:16 }) : '';
      hz.innerHTML = '<strong class="dp-inline-status">' + warningIcon + '<span>' + itinEsc(window.t('trail.hazardsTitle') || 'Trail hazards') + '</span></strong><ul style="margin:6px 0 0 18px;padding:0;">'
        + t.surfaceHazards.map(h => '<li>' + String(trailWords(h)).replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])) + '</li>').join('')
        + '</ul>';
      descEl.parentNode.insertBefore(hz, descEl);
    }
  })();

  // Quick facts, ascent/descent, highest/lowest point.
  // Note: summing the sparse elevationProfile points (usually just 5-6
  // samples) systematically UNDERSTATES real ascent, since it misses the
  // smaller ups and downs between samples, confirmed by comparing against
  // Tre Cime's already-researched 430m gain figure, which came out much
  // higher than summing its profile points did. Using the existing
  // `elevation` field for ascent is more trustworthy, and since every trail
  // here is a loop (same start/end point), descent is the same figure, // net elevation change over a full loop is ~0 by definition.
  // Facts live inside the dark hero now, one place, no duplicates.
  // One plain line icon per fact; CSS shows them on wide screens only.
  const FACT_ICON = path => '<svg class="f-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>';
  const FACT_ICONS = {
    distance: FACT_ICON('<path d="M4 19c4-1 3-7 8-8s4-6 8-7"/><circle cx="4" cy="19" r="1.5"/><circle cx="20" cy="4" r="1.5"/>'),
    time: FACT_ICON('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    climb: FACT_ICON('<path d="M3 19l6-9 4 5 3-4 5 8z"/>'),
    steepness: FACT_ICON('<path d="M3 20L21 6v14z"/>'),
  };
  (function(){
    const factsEl = document.getElementById('trailFacts');
    if(!factsEl) return;
    // A walk that is not a loop gets a switch between one way and there and
    // back. It opens on the version its source describes; the facts, the
    // elevation figures, the Match cell and the verdict card all follow it
    // (route-return.js).
    const routeReturn = window.ORMARouteReturn;
    const oneWay = !!(routeReturn && routeReturn.hasChoice && routeReturn.hasChoice(t));
    if(oneWay) renderRouteSwitch(factsEl, routeReturn, t);
    let statMatch, statMatchLink, statMatchVal, statMatchSub;
    function renderFacts(){
    const shown = oneWay ? routeReturn.forView(t) : t;
    // Worked out from the published figures rather than published: the walk
    // back of a one-way walk (returnLeg), or the out leg of an out-and-back
    // walk (oneWayOf), whose climb is split by the profile and whose time no
    // source gives.
    const back = !!(shown !== t && shown.returnLeg);
    const leg = !!(shown !== t && shown.oneWayOf);
    // The time in a quarter of the row: "3.5–4.5 h" when the times fall on
    // whole or half hours, "45 min" under an hour, else the full wording.
    function compactHours(value){
      const bounds = routeReturn.parseHoursRange(value);
      if(!bounds) return routeReturn.formatDuration(value);
      const minutes = bounds.map(h => Math.round(h * 60));
      if(minutes.every(m => m < 60)) return Array.from(new Set(minutes)).join('–') + ' min';
      if(minutes.every(m => m % 30 === 0)) return Array.from(new Set(minutes.map(m => num(m / 60)))).join('–') + ' h';
      return routeReturn.formatDuration(value);
    }
    // Four facts in one row (21 Nov review): Distance, Time, Climb and
    // Steepness. The high point lives on the elevation card below.
    // The same grade the dog-fit card reads: the steepest stretch that holds
    // for 300 m, not one short step (4 Dec: the header said Steep beside a
    // card saying Gentle).
    const adapters = window.DoloPawsRecommendationAdaptersV1;
    const steepRank = adapters && typeof adapters.sustainedTerrainRank === 'function'
      ? adapters.sustainedTerrainRank(t) : Number(t.terrainRank);
    // One short word above "Steepness", so the strip's four figures stay on
    // one line at one size on a phone (7 Dec: "Moderately steep" wrapped).
    const steepness = Number.isFinite(steepRank)
      ? [window.t('trail.fact.steep.gentle'), window.t('trail.fact.steep.moderate'), window.t('trail.fact.steep.steep')][Math.max(0, Math.min(2, steepRank))] : null;
    const facts = [
      [`${num(shown.distance)} km`, window.t('trail.fact.distance')],
      [leg ? tx('Not given') : (shown.hours ? `${back ? '≈ ' : ''}${compactHours(shown.hours)}` : null), tx('Time')],
      [shown.elevation == null ? null : `${leg ? '≈ ' : ''}${num(shown.elevation)} m`, back ? routeLabel('trail.fact.ascentBack', 'Up, same down') : tx('Climb')],
      [steepness || null, tx('Steepness')],
    ].map((fact, i) => fact.concat(['distance', 'time', 'climb', 'steepness'][i]))
      .filter(([val]) => !/null|undefined/.test(val)); // hide facts the data honestly lacks
    // The elevation card's climb follows the view too.
    const climbReadout = document.getElementById('tdElevClimb');
    if(oneWay && climbReadout && shown.elevation != null){
      climbReadout.textContent = `${leg ? '≈ ' : ''}+${num(shown.elevation)} m`;
    }
    // The design's stat strip leads with a Match cell ("94% · Match · Rufus").
    // It's rendered here so it lives inside the same strip; paintMatch()
    // below fills it with the real score, or an honest create-profile
    // invitation for guests.
    // A route too long for a day gets an explicit label, so a visitor who lands
    // here from a search or link knows it is a multi-day itinerary, not a walk.
    const multiDayCell = (window.DoloPawsTrailTrust && window.DoloPawsTrailTrust.isMultiDay(t))
      ? '<span class="f f-multiday"><b>' + tx('Multi-day') + '</b><span>' + tx('route') + '</span></span>' : '';
    factsEl.innerHTML =
      '<span class="f match" id="statMatch" hidden><a class="td2-match-link" id="statMatchLink" href="how-scoring-works.html"><b id="statMatchVal"></b><span id="statMatchSub"></span></a></span>'
      + multiDayCell
      + facts.map(([val, label, key]) =>
        `<span class="f">${FACT_ICONS[key] || ''}<b>${val}</b><span>${label}</span></span>`).join('');
    statMatch = document.getElementById('statMatch');
    statMatchLink = document.getElementById('statMatchLink');
    statMatchVal = document.getElementById('statMatchVal');
    statMatchSub = document.getElementById('statMatchSub');
    }
    renderFacts();

    // Personal match, needs a logged-in profile. Guests see the facts
    // plus an honest invitation: the score exists, it just isn't theirs yet.
    function paintMatchTeaser(){
      applyDetailRouteColor(detailRouteColorForScore(guestMatchScore(t)));
      const actions = document.querySelector('.td-actions');
      if(actions) actions.classList.add('guest-actions');
      if(statMatch){
        statMatchVal.textContent = '?';
        statMatchSub.textContent = window.t('trail.matchCellTeaser');
        statMatchLink.href = '/?profile=1';
        statMatchLink.setAttribute('aria-label', window.t('trail.matchCellTeaser'));
        statMatch.hidden = false;
      }
      // Legacy slot retained for the main personalised match summary.
      const el = document.getElementById('trailMatch');
      if(el){ el.innerHTML = `<a href="/?profile=1">${window.t('trail.matchTeaser')}</a>`; el.hidden = false; }
    }
    function paintMatch(){
      if(typeof recommendTrail !== 'function') return;
      if(!window.DoloPawsAuth || !window.DoloPawsAuth.currentUser){
        paintMatchTeaser();
        return;
      }
      window.DoloPawsAuth.getDogProfile().then(profile => {
        if(!profile){ paintMatchTeaser(); return; }
        const scored = oneWay ? routeReturn.forView(t) : t;
        const recommendation = recommendTrail(scored, effectiveOverrides(profile, null),
          window.ORMAScoringConditions && window.ORMAScoringConditions.forTrail(t));
        const n = recommendation.score;
        applyDetailRouteColor(detailRouteColorForScore(n));
        // The walks nearby are matched to the same dog.
        window._dolopawsNearbySubject = effectiveOverrides(profile, null);
        renderNearbyWalkList(t);
        if(typeof window._dolopawsRefreshNearbyMatches === 'function') window._dolopawsRefreshNearbyMatches();
        const actions = document.querySelector('.td-actions');
        if(actions) actions.classList.remove('guest-actions');
        const name = profile.name || window.t('trail.yourDog');
        if(statMatch){
          statMatchVal.innerHTML = (t.curated === false ? '≈' : '') + n + '<span class="pct">%</span>';
          statMatchSub.textContent = tx('Match · {name}', { name });
          statMatchLink.href = 'how-scoring-works.html';
          statMatchLink.setAttribute('aria-label', tx('Learn how ORMA calculates the {n}% trail match for {name}', { n, name }));
          statMatch.dataset.scoringVersion = recommendation.scoringVersion;
          statMatch.dataset.recommendationCategory = recommendation.category;
          statMatch.dataset.recommendationConfidence = recommendation.confidence;
          statMatch.hidden = false;
        }
        const el = document.getElementById('trailMatch');
        if(el){
          el.textContent = (t.curated === false ? '≈' : '') + n + '% ' +
            window.t('trail.matchFor', {name});
          el.dataset.scoringVersion = recommendation.scoringVersion;
          el.dataset.recommendationCategory = recommendation.category;
          el.dataset.recommendationConfidence = recommendation.confidence;
          el.hidden = false;
        }
      });
    }
    if(window.DoloPawsAuth) paintMatch();
    else window.addEventListener('dolopaws-auth-ready', paintMatch, { once: true });
    // Repaint when auth state resolves or changes, so a logged-in visitor
    // never keeps the guest teaser (and vice versa after logout).
    window.addEventListener('dolopaws-auth-changed', paintMatch);
    if(oneWay){
      window.addEventListener('orma-route-view-changed', event => {
        if(event.detail && event.detail.id && event.detail.id !== String(t.id)) return;
        renderFacts();
        if(window.DoloPawsAuth) paintMatch();
      });
    }
  })();

  function routeLabel(key, fallback){
    const text = window.t ? window.t(key) : '';
    return text && text !== key ? text : fallback;
  }

  // Two buttons, one pressed, above the facts strip. The walk opens on the
  // version its source describes: one way for a one-way walk, there and back
  // for an out-and-back walk.
  function renderRouteSwitch(factsEl, routeReturn, t){
    if(document.getElementById('routeViewSwitch')) return;
    const wrap = document.createElement('div');
    wrap.id = 'routeViewSwitch';
    wrap.className = 'td2-route-switch';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', routeLabel('trail.routeView.label', 'Show the figures for'));
    const views = [
      [routeReturn.VIEWS.ONE_WAY, routeLabel('trail.routeView.oneWay', 'One way')],
      [routeReturn.VIEWS.OUT_AND_BACK, routeLabel('trail.routeView.outAndBack', 'There and back')],
    ];
    // Owner's option A (10 Dec 2026): the switch is its own white card above
    // the figures, a question in plain words, so it no longer reads as part
    // of the figures box. No note under it (owner, 10 Dec 2026).
    const card = document.createElement('div');
    card.className = 'td2-route-card';
    const question = document.createElement('span');
    question.className = 'td2-route-card-q';
    question.id = 'routeViewQuestion';
    question.textContent = routeLabel('trail.routeView.question', 'How will you walk it?');
    wrap.setAttribute('aria-labelledby', question.id);
    const paint = () => {
      wrap.querySelectorAll('button').forEach(button => {
        const on = button.dataset.routeView === routeReturn.view(t);
        button.classList.toggle('is-on', on);
        button.setAttribute('aria-pressed', String(on));
      });
    };
    views.forEach(([value, label]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.routeView = value;
      button.textContent = label;
      button.addEventListener('click', () => { routeReturn.setView(value, t); paint(); });
      wrap.appendChild(button);
    });
    card.appendChild(question);
    card.appendChild(wrap);
    paint();
    // The hero lays its parts out by grid area, so the switch and the strip
    // share the facts area inside one block rather than the switch landing in
    // a row of its own.
    const block = document.createElement('div');
    block.className = 'td2-facts-block';
    factsEl.parentNode.insertBefore(block, factsEl);
    block.appendChild(card);
    block.appendChild(factsEl);
  }

  // "Good to know", curated insights (history, geology, best practice)
  // with cited sources, for trails that have them in trails-data.js.
  if (Array.isArray(t.insights) && t.insights.length){
    const lang = (window.DoloPawsI18n && window.DoloPawsI18n.lang) || 'en';
    const box = document.createElement('div');
    box.style.cssText = 'margin-top:20px;';
    box.innerHTML = `<h2 style="font-size:18px;margin-bottom:10px;">${window.t('trail.insightsTitle')}</h2>` +
      t.insights.map(i => `
        <div style="background:var(--card);border:1px solid var(--paper-line);border-radius:12px;padding:12px 16px;margin-bottom:10px;font-size:13.5px;color:var(--ink);line-height:1.55;">
          ${(lang === 'it' && i.it) ? i.it : i.en}
          <div style="font-size:11.5px;color:var(--ink-soft);margin-top:6px;">${window.t('trail.source')}: ${i.url ? `<a href="${i.url}" target="_blank" rel="noopener">${i.source}</a>` : i.source}</div>
        </div>`).join('');
    const gtk = document.getElementById('goodToKnowBox');
    if (gtk){
      box.style.cssText = '';
      box.querySelector('h2').remove(); // card already has the heading
      gtk.appendChild(box);
    } else {
      const detail = document.getElementById('trailDetailContent');
      if (detail) detail.appendChild(box);
    }
  } else {
    // No hand-researched notes yet, fill the card with honest facts
    // derived from the route data itself, clearly labelled as such.
    const gtk = document.getElementById('goodToKnowBox');
    if (gtk){
      const facts = [];
      if (Array.isArray(t.elevationProfile) && t.elevationProfile.length){
        facts.push(window.t('gtk.autoAltitude', {m: Math.max(...t.elevationProfile.map(p => p.elev))}));
      }
      if (t.terrainType) facts.push(window.t('gtk.autoTerrain', {surface: trailWords(t.terrainType)}));
      const isLoopG = Array.isArray(t.path) && t.path.length > 1
        && distMeters(t.path[0], t.path[t.path.length-1]) < 200;
      facts.push(isLoopG ? window.t('gtk.autoLoop', {d: t.distance}) : window.t('gtk.autoPointToPoint', {d: t.distance}));
      gtk.innerHTML = facts.map(f =>
        `<div style="border:1px solid var(--paper-line);border-radius:12px;padding:10px 14px;margin-bottom:8px;font-size:13px;color:var(--ink);line-height:1.55;">${f}</div>`).join('')
        + `<p style="font-size:11px;color:var(--ink-soft);margin:6px 0 0;">${window.t('gtk.autoNote')}</p>`;
    }
  }

  // Build turn-by-turn directions for trails stitched from more than one
  // numbered route, or a simpler start-only note for single-path loops
  // (a lake loop doesn't need "switch trails" instructions, but it still
  // deserves a clear "start here" pointer).
  if(Array.isArray(t.path) && ((Array.isArray(t.decisionPoints) && t.decisionPoints.length > 0) || t.startPoint)){
    const totalKm = t.distance;
    const firstStep = t.startPoint
      ? window.t('trail.dirStart', {label: trLabel(trustedStartLabel(t, t.startPoint.label))})
      : window.t('trail.dirStartAt', {name: (t.rifugi || []).find(r => r.km === 0)?.name || t.area});
    const steps = [firstStep];

    if(Array.isArray(t.decisionPoints) && t.decisionPoints.length > 0){
      // Merge rifugi and decision points that share a km value into one step,
      // rather than listing "pass X" and "switch trails at X" separately when
      // they're literally the same spot.
      const byKm = new Map();
      (t.rifugi || []).filter(r => r.km > 0).forEach(r => {
        byKm.set(r.km, [...(byKm.get(r.km) || []), { text: window.t('trail.dirPass', {name: r.name}), name: r.name }]);
      });
      t.decisionPoints.forEach(d => {
        const existing = byKm.get(d.km) || [];
        const instruction = trailWords(d.instruction);
        const instructionText = instruction.charAt(0).toLowerCase() + instruction.slice(1);
        // If a rifugio at this exact km is already named inside the decision
        // instruction, drop the separate "pass X" so the name isn't repeated.
        const deduped = existing.filter(e => !instructionText.toLowerCase().includes(e.name.toLowerCase()));
        byKm.set(d.km, [...deduped, { text: instructionText }]);
      });
      const events = [...byKm.entries()].sort((a, b) => a[0] - b[0]);
      events.forEach(([km, items]) => steps.push(`Km ${num(km)}: ${items.map(i => i.text).join(window.t('trail.dirThen'))}.`));
    }

    steps.push(window.t('trail.dirEnd', {n: totalKm}));

    document.getElementById('trailDirections').innerHTML = steps.map(s => `<li>${s}</li>`).join('');
    document.getElementById('directionsWrap').hidden = false;
  }

  // Hike recording must not wait for the remote map engine or map tiles. QR
  // deep links initialise the GPS/readiness flow immediately; the map attaches
  // later when its normal lazy-load completes.
  const detailMapTarget = document.getElementById('trailMapBox') || document.getElementById('trailDetailMap');
  const hikeModeContainer = document.getElementById('trailDetailMap');
  const hikeModeController = typeof initHikeMode === 'function'
    ? initHikeMode(null, t, { container:hikeModeContainer })
    : null;

  // The detail map is expensive and sits below the trail summary. Load its
  // engine only as the map approaches the viewport (or a control is focused).
  const initDetailMap = () => {
  if(typeof maplibregl !== 'undefined' && typeof t.lat === 'number' && typeof t.lng === 'number'){
    const detailMapOptions = {
      container: 'trailDetailMap',
      style: 'https://tiles.openfreemap.org/styles/liberty',
      center: [t.lng, t.lat],
      zoom: 14,
      pitch: 0, // clean, flat, label-first by default, 3D is opt-in via the toggle
      attributionControl: { compact: true },
    };
    const map = new maplibregl.Map(window.DoloPawsMapRuntime
      ? window.DoloPawsMapRuntime.mapOptions(detailMapOptions) : detailMapOptions);
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
    window._dolopawsTrailMap = map; // debug/test handle
    // trail-hazards.js is injected separately and has no way to reach either the
    // map or the route it draws. Publishing both, with a ready signal for
    // whoever arrives first, is what lets a reader place a hazard on the path
    // rather than describing where it was in prose.
    window.DoloPawsTrailMapContext = { map, trail: t };
    window.dispatchEvent(new CustomEvent('dolopaws-trail-map-ready'));
    initNearestTrailDirections(map, t);

    // Fullscreen map, manual ⤢ toggle, and automatic during hike mode.
    const mapBox = document.getElementById('trailMapBox');
    const expandBtn = document.getElementById('mapExpandBtn');
    const elevationPanel = document.getElementById('tdElevationPanel');
    const elevationHome = elevationPanel && elevationPanel.parentNode;
    function setMapFS(on){
      if(!mapBox) return;
      mapBox.classList.toggle('map-fs', on);
      document.body.classList.toggle('map-fs-open', on);
      if(elevationPanel && !elevationPanel.hidden){
        if(on) mapBox.appendChild(elevationPanel);
        else if(elevationHome) elevationHome.appendChild(elevationPanel);
      }
      if(expandBtn) expandBtn.innerHTML = on
        ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg> <span>' + tx('Close map') + '</span>'
        : '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg> <span>' + tx('Expand map') + '</span>';
      if(expandBtn) expandBtn.setAttribute('aria-label', on ? tx('Close map') : tx('Expand map'));
      if(expandBtn) expandBtn.setAttribute('aria-expanded', String(on));
      setTimeout(() => map.resize(), 60);
    }
    window.DoloPawsMapFS = { enter: () => setMapFS(true), exit: () => setMapFS(false) };
    if(expandBtn) expandBtn.addEventListener('click', () => setMapFS(!mapBox.classList.contains('map-fs')));
    document.addEventListener('keydown', event => {
      if(event.key === 'Escape' && mapBox && mapBox.classList.contains('map-fs')) setMapFS(false);
    });
    // Live blue-dot location control, tap to see yourself on the map,
    // with heading arrow and follow-me tracking (Google Maps-style).
    map.addControl(new maplibregl.GeolocateControl({
      positionOptions: { enableHighAccuracy: true },
      trackUserLocation: true,
      showUserHeading: true,
      fitBoundsOptions: { maxZoom: 15.5 },
    }), 'top-right');

    // ---- Terrain / Satellite layer switch --------------------------------
    // Bound outside the 'load' handler so the buttons respond as soon as the
    // style is parsed, even while tiles are still streaming in on a slow
    // connection. The imagery slots in below the basemap's text labels, so
    // the route line, POIs and place names stay readable on top of it.
    const layerSwitch = document.getElementById('tdLayerSwitch');
    if (layerSwitch){
      const ensureSatelliteLayer = () => {
        if (map.getLayer('satellite-layer')) return true;
        if (!map.isStyleLoaded()) return false;
        map.addSource('satellite', {
          type: 'raster',
          tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
          tileSize: 256,
          maxzoom: 19,
          attribution: 'Imagery © Esri',
        });
        // Below our hiking routes: the first symbol layer is now their numbers,
        // which sit above the walk, so the photo would cover the walk itself.
        const belowRoutes = window.ORMAMapStyle.networkLayerId(map);
        map.addLayer({
          id: 'satellite-layer',
          type: 'raster',
          source: 'satellite',
          layout: { visibility: 'none' },
          paint: { 'raster-resampling': 'linear', 'raster-fade-duration': 100 },
        }, belowRoutes);
        return true;
      };
      layerSwitch.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-maplayer]');
        if (!btn || !ensureSatelliteLayer()) return;
        const sat = btn.getAttribute('data-maplayer') === 'satellite';
        map.setLayoutProperty('satellite-layer', 'visibility', sat ? 'visible' : 'none');
        // Let the real path in the photo show through the walk.
        window.ORMAMapStyle.setLinesOnImagery(map, 'single-trail-path-line', sat);
        // The vector style's building fills sit above the raster and would
        // paint every roof grey over the photo imagery, hide them on
        // satellite.
        map.getStyle().layers.forEach(layer => {
          if(layer['source-layer'] === 'building' || /building/i.test(layer.id)){
            try { map.setLayoutProperty(layer.id, 'visibility', sat ? 'none' : 'visible'); } catch(err){}
          }
        });
        // Base buttons only, the 3D toggle keeps its own pressed state.
        layerSwitch.querySelectorAll('[data-maplayer]').forEach(b => {
          const on = b === btn;
          b.classList.toggle('on', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
      });
    }

    map.on('load', async () => {
      if(hikeModeController && hikeModeController.attachMap) hikeModeController.attachMap(map);
      if(window.DoloPawsMapRuntime) window.DoloPawsMapRuntime.enhance(map);
      const attribution = document.querySelector('#trailDetailMap .maplibregl-ctrl-attrib');
      if(attribution){
        attribution.classList.add('maplibregl-compact');
        attribution.classList.remove('maplibregl-compact-show');
        const toggle = attribution.querySelector('.maplibregl-ctrl-attrib-button');
        if(toggle) toggle.setAttribute('aria-expanded', 'false');
      }
      let liftsVisible = false;        // Lifts are optional planning context
      // Everyday trail context is visible immediately; only optional planning
      // overlays remain in Layers.
      // Water and huts are what a dog walker needs without asking; food and
      // sights are planning extras and stay behind Layers so the route, not a
      // field of identical pins, is what you see first. Mirrors
      // DEFAULT_VISIBLE_GROUPS in detail-pois.js.
      const poiStates = { fountains: true, huts: true, food: false, places: false };
      const amenityMarkers = [];       // { marker, group } for curated fallbacks
      if(window.DoloPawsIcons) await window.DoloPawsIcons.registerMapImages(map);
      const setLayerChipLabel = (button, iconKey, label) => {
        if(!button) return;
        button.innerHTML = window.DoloPawsIcons
          ? window.DoloPawsIcons.chipHtml(iconKey, label)
          : label;
      };
      setLayerChipLabel(document.getElementById('routesToggle'), 'routes', tx('Trail routes'));
      setLayerChipLabel(document.getElementById('liftsToggle'), 'lifts', tx('Lift stations'));
      setLayerChipLabel(document.getElementById('nearbyToggle'), 'nearby', tx('Nearby trails'));
      setLayerChipLabel(document.getElementById('contoursToggle'), 'mountain', tx('Contour lines'));
      addTerrainSource(map);
      increaseLabelDensity(map);
      addTerrainToggle(map, 'trailDetailMap', 1.5, 45,
        document.querySelector('#tdLayerSwitch [data-map3d]'));
      const loadSecondaryPois = () => {
        renderAllLifts(map, { visible: liftsVisible });
        if (typeof initDetailPois === 'function') initDetailPois(map, t);
      };
      if(window.DoloPawsMapRuntime) window.DoloPawsMapRuntime.onIdle(loadSecondaryPois, 1400);
      else setTimeout(loadSecondaryPois, 900);

      // ---- Layers dropdown -------------------------------------------------
      // Match the main map: one compact control with independent route and
      // POI categories, instead of a tall stack of unrelated buttons.
      const layersBtn = document.getElementById('detailLayersBtn');
      const layersPanel = document.getElementById('detailLayersPanel');
      if(layersBtn && layersPanel){
        // One Layers icon (21 Nov review); it turns into a close icon while
        // the panel is open, and the label says which.
        const layersIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/></svg>';
        const closeIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
        const paintLayers = (open) => {
          layersBtn.innerHTML = open ? closeIcon : layersIcon;
          const label = open ? tx('Close') : tx('Layers');
          layersBtn.setAttribute('aria-label', label);
          layersBtn.title = label;
          layersBtn.setAttribute('aria-expanded', String(open));
        };
        layersBtn.addEventListener('click', event => {
          event.stopPropagation();
          const open = layersPanel.style.display === 'flex';
          layersPanel.style.display = open ? 'none' : 'flex';
          paintLayers(!open);
        });
        layersPanel.addEventListener('click', event => event.stopPropagation());
        document.addEventListener('click', () => {
          layersPanel.style.display = 'none';
          paintLayers(false);
        });
      }

      const POI_SOURCES = {
        fountains: ['detail-water'],
        huts: ['detail-huts'],
        food: ['detail-bars'],
        places: ['detail-places'],
      };
      const POI_SUFFIXES = ['-layer', '-layer-lowzoom', '-cluster', '-cluster-count'];
      function applyPoiVisibility(group){
        const visible = poiStates[group];
        (POI_SOURCES[group] || []).forEach(source => POI_SUFFIXES.forEach(suffix => {
          const id = source + suffix;
          if(map.getLayer(id)) map.setLayoutProperty(id, 'visibility', visible ? 'visible' : 'none');
        }));
        amenityMarkers.filter(item => item.group === group).forEach(item => {
          item.marker.getElement().style.display = visible ? '' : 'none';
        });
      }
      // Water / huts / food / places each get their own chip so nothing that
      // used to be visible is merely gone, it moved behind a control.
      const POI_CHIPS = [
        { id:'fountainsToggle', group:'fountains', icon:'water', label:tx('Drinking water') },
        { id:'hutsToggle', group:'huts', icon:'hut', label:tx('Huts & shelters') },
        { id:'foodToggle', group:'food', icon:'food', label:tx('Food & drink') },
        { id:'placesToggle', group:'places', icon:'sight', label:tx('Points of interest') },
      ];
      POI_CHIPS.forEach(chip => {
        const button = document.getElementById(chip.id);
        if(!button) return;
        setLayerChipLabel(button, chip.icon, chip.label);
        const on = !!poiStates[chip.group];
        button.classList.toggle('on', on);
        button.setAttribute('aria-pressed', String(on));
        button.addEventListener('click', () => {
          poiStates[chip.group] = !poiStates[chip.group];
          button.classList.toggle('on', poiStates[chip.group]);
          button.setAttribute('aria-pressed', String(poiStates[chip.group]));
          applyPoiVisibility(chip.group);
        });
      });

      // No veterinary layer. It showed whatever OpenStreetMap happened to have
      // mapped within a wide radius, and across this catalogue that is thin
      // enough to mislead: an empty map reads as "no vet nearby" rather than
      // "nobody has mapped one", which is the wrong thing to tell an owner.
      // Removed from the homepage and from here on 2026-10-15, and
      // veterinary-care.js went with it.

      // detail-pois.js adds its layers asynchronously (after a fetch), so
      // reapply whenever a POI source finishes loading.
      map.on('sourcedata', (e) => {
        if(!e.sourceId || !e.isSourceLoaded) return;
        Object.keys(POI_SOURCES).forEach(group => {
          if(POI_SOURCES[group].includes(e.sourceId)) applyPoiVisibility(group);
        });
      });

      // ---- Lifts toggle -------------------------------------------------
      // Lift lines and stations start hidden, then remain available as an
      // explicit planning layer. The state also applies if the deferred lift
      // data finishes loading after the customer has pressed the control.
      function applyLiftVisibility(){
        const visibility = liftsVisible ? 'visible' : 'none';
        ['detail-gondolas-line', 'detail-gondola-stations-layer'].forEach(id => {
          if(map.getLayer(id)) map.setLayoutProperty(id, 'visibility', visibility);
        });
      }
      const liftsToggleBtn = document.getElementById('liftsToggle');
      if(liftsToggleBtn){
        liftsToggleBtn.addEventListener('click', () => {
          liftsVisible = !liftsVisible;
          liftsToggleBtn.classList.toggle('on', liftsVisible);
          liftsToggleBtn.setAttribute('aria-pressed', liftsVisible ? 'true' : 'false');
          applyLiftVisibility();
        });
      }


      // The marked hiking network, drawn by us from OSM route data: every
      // route a solid grey line on a white edge with its number, so the walk is the only
      // coloured line on the map. Waymarked's raster used to sit here in its
      // own colours; map-style.js puts it back if our tiles cannot load.
      // The walk's path lets the routes it follows be numbered beside it.
      // Inserting before the first label layer keeps the network above roads
      // and fills but below every place name.
      const firstLabelId = window.ORMAMapStyle.firstLabelLayerId(map);
      window.ORMAMapStyle.quietBasemap(map);
      window.ORMAMapStyle.addHikingRoutes(map, {
        beforeId: firstLabelId,
        walk: Array.isArray(t.path) ? t.path.map(([lat, lng]) => [lng, lat]) : null,
      });
      if (typeof addBaseHillshade === 'function') addBaseHillshade(map, window.ORMAMapStyle.networkLayerId(map));
      // Elevation contours from the same DEM, now a Layers chip that starts
      // off: drawn by default they read as a second, dashed path network and
      // the map did not look like the homepage map (owner, 19 Nov).
      // Lazy-loaded on the first press and fully guarded: if the plugin
      // fails, the map is unchanged.
      const contoursToggleBtn = document.getElementById('contoursToggle');
      if (contoursToggleBtn && window.DoloPawsMapRuntime && window.DoloPawsMapRuntime.loadContour) {
        contoursToggleBtn.hidden = false;
        let contoursReady = null;
        contoursToggleBtn.addEventListener('click', () => {
          const showing = contoursToggleBtn.classList.toggle('on');
          contoursToggleBtn.setAttribute('aria-pressed', showing ? 'true' : 'false');
          if (!contoursReady) {
            contoursReady = window.DoloPawsMapRuntime.loadContour()
              .then(() => window.ORMAMapStyle.addContours(map))
              .catch(() => null);
          }
          contoursReady.then(() => {
            ['contour-lines', 'contour-labels'].forEach(id => {
              if (map.getLayer(id)) map.setLayoutProperty(id, 'visibility', contoursToggleBtn.classList.contains('on') ? 'visible' : 'none');
            });
          });
        });
      }
      const routesToggleBtn = document.getElementById('routesToggle');
      if (routesToggleBtn){
        routesToggleBtn.classList.add('on');
        routesToggleBtn.setAttribute('aria-pressed', 'true');
        routesToggleBtn.addEventListener('click', () => {
          const showing = routesToggleBtn.classList.toggle('on');
          routesToggleBtn.setAttribute('aria-pressed', showing ? 'true' : 'false');
          window.ORMAMapStyle.setHikingRoutesVisible(map, showing);
        });
      }

      // ---- Other trails' routes, browse and switch without going back ----
      // Every other trail with a real GPS route renders as a secondary line;
      // clicking one pops up its name and a link straight to its page. Added
      // BEFORE the main route's layers so the current trail always draws on
      // top of its neighbours.
      // Re-runnable, because a trail page now paints from its own detail file
      // and the rest of the region arrives after the paint: at first render
      // there are no neighbours to draw. Every layer here is inserted with an
      // explicit beforeId, so adding them later still keeps the current trail
      // drawn on top of its neighbours.
      let nearbyLayersAdded = false;
      function renderNearbyTrailLayers(){
        if(nearbyLayersAdded) return;
        // No isStyleLoaded() gate here. It reports false transiently while
        // tiles and sources are still arriving -- which is not the same as
        // being unable to add a layer -- and gating on it skipped the inline
        // call entirely on the live site, then deferred to map.once('load'),
        // which never fires again once load has passed. The toggle stayed
        // hidden with five neighbours available.
        //
        // This call site is the one the original code ran in, so it adds
        // directly. A call driven by a late region may genuinely arrive before
        // the style can take a layer, so that failure is caught and retried on
        // the next styledata rather than predicted.
        const nearbyTrails = nearbyWalkSets(t, typeof trails !== 'undefined' ? trails : []).pinned;
        const otherTrails = nearbyTrails.map(item => item.trail);
        const nearbyToggleBtn = document.getElementById('nearbyToggle');
        const nearbyMapBtn = document.getElementById('nearbyMapBtn');
        const nearbyMapLabel = on => on
          ? tx('Back to this walk')
          : tx('Walks nearby ({n})', { n: nearbyTrails.length });
        if(nearbyMapBtn){
          nearbyMapBtn.hidden = nearbyTrails.length === 0;
          if(nearbyTrails.length) nearbyMapBtn.textContent = nearbyMapLabel(false);
        }
        if(nearbyToggleBtn){
          nearbyToggleBtn.hidden = nearbyTrails.length === 0;
          if(nearbyTrails.length){
            setLayerChipLabel(nearbyToggleBtn, 'nearby', tx('Nearby trails ({n})', { n: nearbyTrails.length }));
          }
        }
        if(otherTrails.length){
          // Set before the adds, so a retry cannot double-add; cleared again if
          // the style refuses them.
          nearbyLayersAdded = true;
          try {
          const nearbyMatches = new Map(nearbyTrails.map(item => [item.trail.id, nearbyWalkMatch(item.trail)]));
          const matchColour = id => (nearbyMatches.get(id) || {}).colour || '#8A938D';
          // Over the marked network, under the walk on this page. Neighbours
          // mostly follow numbered routes, and under the network's plum line
          // and its white edge their dashes were hidden. Under the walk's own
          // line when it is already drawn, else where its corridor will go,
          // which the walk then takes above them.
          const neighbourLinesBeforeId = () => map.getLayer('single-trail-path-line-casing')
            ? 'single-trail-path-line-casing'
            : window.ORMAMapStyle.walkCorridorBeforeId(map);
          const nearbySourceData = {};
          map.addSource('other-trails', {
            type: 'geojson',
            data: nearbySourceData['other-trails'] = {
              type: 'FeatureCollection',
              features: otherTrails.map(x => ({
                type: 'Feature',
                properties: { id: x.id, name: trailDisplayName(x), safetyLevel: x.safetyLevel, distance: x.distance, colour: matchColour(x.id) },
                geometry: { type: 'LineString', coordinates: x.path.map(([lat, lng]) => [lng, lat]) },
              })),
            },
          });
          // A neighbour's line shows only when asked for: the one a reader
          // tapped, or all of them in the overview. A thinner, paler solid line in
          // its own match colour on a white edge (no dashes, owner 20 Nov), so
          // it never reads as the walk on this page.
          map.addLayer({
            id: 'other-trails-casing',
            type: 'line',
            source: 'other-trails',
            minzoom: 9,
            layout: { visibility: 'none', 'line-join': 'round', 'line-cap': 'round' },
            paint: { 'line-color': '#FFFFFF', 'line-width': 5, 'line-opacity': 0.85 },
          }, neighbourLinesBeforeId());
          map.addLayer({
            id: 'other-trails-line',
            type: 'line',
            source: 'other-trails',
            minzoom: 9,
            layout: { visibility: 'none', 'line-join': 'round', 'line-cap': 'round' },
            paint: {
              'line-color': ['get', 'colour'],
              'line-width': 2.25,
              'line-opacity': 0.65,
            },
          }, neighbourLinesBeforeId());
          // Wide invisible twin so the thin neighbour lines are easy to hit.
          map.addLayer({
            id: 'other-trails-hit',
            type: 'line',
            source: 'other-trails',
            minzoom: 9,
            layout: { visibility: 'none', 'line-join': 'round', 'line-cap': 'round' },
            paint: { 'line-color': '#000', 'line-width': 16, 'line-opacity': 0.01 },
          }, neighbourLinesBeforeId());
          map.addSource('nearby-trail-points', {
            type: 'geojson',
            data: nearbySourceData['nearby-trail-points'] = {
              type: 'FeatureCollection',
              features: nearbyTrails.map(item => ({
                type: 'Feature',
                properties: {
                  id: item.trail.id,
                  name: trailDisplayName(item.trail),
                  safetyLevel: item.trail.safetyLevel,
                  distance: item.trail.distance,
                  awayKm: Math.round(item.distanceKm * 10) / 10,
                  colour: matchColour(item.trail.id),
                },
                geometry: { type: 'Point', coordinates: [item.startPoint[1], item.startPoint[0]] },
              })),
            },
          });
          // Every neighbour's start, on from the first paint so a reader sees
          // there are other walks here: a small dot in its match colour, named
          // once the map is close enough for names to fit.
          map.addLayer({
            id: 'nearby-trail-points-circle',
            type: 'circle',
            source: 'nearby-trail-points',
            layout: { visibility: 'visible' },
            paint: {
              'circle-radius': ['interpolate', ['linear'], ['zoom'], 9, 5, 14, 7.5],
              'circle-color': ['get', 'colour'],
              'circle-stroke-color': '#ffffff',
              'circle-stroke-width': 2.5,
            },
          });
          map.addLayer({
            id: 'nearby-trail-points-label',
            type: 'symbol',
            source: 'nearby-trail-points',
            minzoom: 11,
            layout: {
              visibility: 'visible',
              'text-field': ['get', 'name'],
              'text-size': 11.5,
              'text-font': ['Noto Sans Bold'],
              'text-offset': [0, 1.05],
              'text-anchor': 'top',
              'text-max-width': 9,
              'text-optional': true,
            },
            paint: {
              'text-color': '#2E4034',
              'text-halo-color': '#ffffff',
              'text-halo-width': 2,
            },
          });
          const NEIGHBOUR_LINES = ['other-trails-casing', 'other-trails-line', 'other-trails-hit'];
          let showingNearbyOverview = false;
          let nearbyPopup = null;
          const showNeighbourLines = id => {
            const filter = id ? ['==', ['get', 'id'], id] : null;
            NEIGHBOUR_LINES.forEach(layer => {
              if(!map.getLayer(layer)) return;
              map.setFilter(layer, filter);
              map.setLayoutProperty(layer, 'visibility', id || showingNearbyOverview ? 'visible' : 'none');
            });
          };
          const popupHtml = item => {
            const trail = item.trail;
            const match = nearbyMatches.get(trail.id);
            const away = Math.round(item.distanceKm * 10) / 10;
            const facts = tx('{km} km trail · {away} km away', { km: num(trail.distance), away: num(away) });
            return `<div style="font:700 14px 'Bricolage Grotesque',sans-serif;color:#2E4034;">${escapeNearbyHtml(trailDisplayName(trail))}</div>` +
              `<div style="font:600 11.5px 'Inter',sans-serif;color:#6B7A6E;margin-top:3px;">${escapeNearbyHtml(facts)}</div>` +
              (match ? `<div style="font:700 12px 'Inter',sans-serif;color:${match.colour};margin-top:5px;"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${match.colour};margin-right:6px;"></span>${escapeNearbyHtml(nearbyMatchText(match))}</div>` : '') +
              `<a href="${nearbyWalkHref(trail.id)}" style="display:inline-block;margin-top:9px;font:700 12.5px 'Inter',sans-serif;color:#fff;background:#3D5445;padding:8px 14px;border-radius:9px;text-decoration:none;">${tx('Open this trail')} →</a>`;
          };
          // Show one neighbour: its line, its card at its start, and (from the
          // list under the map) a view that holds both walks.
          const focusNearbyWalk = (id, options) => {
            const item = nearbyTrails.find(entry => entry.trail.id === id);
            if(!item) return false;
            const opts = options || {};
            // Close the last card first: its close handler hides the lines.
            if(nearbyPopup) nearbyPopup.remove();
            showNeighbourLines(id);
            const at = opts.lngLat || [item.startPoint[1], item.startPoint[0]];
            const popup = new maplibregl.Popup({ offset: 12, maxWidth: '260px' })
              .setLngLat(at)
              .setHTML(popupHtml(item))
              .addTo(map);
            nearbyPopup = popup;
            popup.on('close', () => {
              if(nearbyPopup !== popup) return;
              nearbyPopup = null;
              showNeighbourLines(null);
            });
            if(opts.fit){
              const bounds = new maplibregl.LngLatBounds();
              t.path.forEach(([lat, lng]) => bounds.extend([lng, lat]));
              item.trail.path.forEach(([lat, lng]) => bounds.extend([lng, lat]));
              map.fitBounds(bounds, { padding: { top: 120, bottom: 96, left: 48, right: 64 }, maxZoom: 14 });
            }
            return true;
          };
          window._dolopawsFocusNearbyWalk = id => focusNearbyWalk(id, { fit: true });
          if(window._dolopawsPendingNearbyFocus){
            const pending = window._dolopawsPendingNearbyFocus;
            window._dolopawsPendingNearbyFocus = null;
            // After this tick: the page's own first fit to the walk follows
            // these layers, and would otherwise undo this view.
            setTimeout(() => focusNearbyWalk(pending, { fit: true }), 0);
          }
          // A signed-in dog's profile arrives after the paint: re-colour the
          // pins and lines for that dog.
          window._dolopawsRefreshNearbyMatches = () => {
            nearbyTrails.forEach(item => nearbyMatches.set(item.trail.id, nearbyWalkMatch(item.trail)));
            ['other-trails', 'nearby-trail-points'].forEach(sourceId => {
              const source = map.getSource(sourceId);
              const data = nearbySourceData[sourceId];
              if(!source || !data) return;
              data.features.forEach(feature => { feature.properties.colour = matchColour(feature.properties.id); });
              source.setData(data);
            });
          };
          const openNearbyPopup = (e) => {
            // If this click also lands on the current trail's own route,
            // let the main route win, no neighbour popup on top of it.
            if(e.type === 'click' && e.features && e.features[0] && e.features[0].geometry.type === 'LineString' && map.getLayer('single-trail-path-line')){
              const onMain = map.queryRenderedFeatures(e.point, { layers: ['single-trail-path-line'] });
              if(onMain.length) return;
            }
            const f = e.features && e.features[0];
            if(!f) return;
            const onLine = f.geometry.type === 'LineString';
            focusNearbyWalk(f.properties.id, { lngLat: onLine ? e.lngLat : f.geometry.coordinates });
          };
          map.on('click', 'other-trails-hit', openNearbyPopup);
          map.on('click', 'nearby-trail-points-circle', openNearbyPopup);
          map.on('mouseenter', 'other-trails-hit', () => { map.getCanvas().style.cursor = 'pointer'; });
          map.on('mouseleave', 'other-trails-hit', () => { map.getCanvas().style.cursor = ''; });
          map.on('mouseenter', 'nearby-trail-points-circle', () => { map.getCanvas().style.cursor = 'pointer'; });
          map.on('mouseleave', 'nearby-trail-points-circle', () => { map.getCanvas().style.cursor = ''; });

          // The map's own button does what the Layers chip does.
          if(nearbyMapBtn && nearbyToggleBtn){
            nearbyMapBtn.addEventListener('click', event => {
              event.stopPropagation();
              nearbyToggleBtn.click();
            });
          }
          if(nearbyToggleBtn){
            nearbyToggleBtn.addEventListener('click', () => {
              showingNearbyOverview = !showingNearbyOverview;
              nearbyToggleBtn.classList.toggle('on', showingNearbyOverview);
              nearbyToggleBtn.setAttribute('aria-pressed', showingNearbyOverview ? 'true' : 'false');
              if(nearbyPopup) nearbyPopup.remove();
              showNeighbourLines(null);
              const bounds = new maplibregl.LngLatBounds();
              t.path.forEach(([lat, lng]) => bounds.extend([lng, lat]));
              if(nearbyMapBtn){
                nearbyMapBtn.textContent = nearbyMapLabel(showingNearbyOverview);
                nearbyMapBtn.setAttribute('aria-pressed', showingNearbyOverview ? 'true' : 'false');
              }
              if(showingNearbyOverview){
                otherTrails.forEach(trail => trail.path.forEach(([lat, lng]) => bounds.extend([lng, lat])));
                setLayerChipLabel(nearbyToggleBtn, 'routes', tx('Focus this trail'));
                // Extra room at the top and bottom, where the map's buttons sit.
                map.fitBounds(bounds, { padding: { top: 64, bottom: 96, left: 48, right: 64 }, maxZoom: 13 });
              } else {
                setLayerChipLabel(nearbyToggleBtn, 'nearby', tx('Nearby trails ({n})', { n: nearbyTrails.length }));
                map.fitBounds(bounds, { padding: 60, maxZoom: 17 });
              }
            });
          }
          } catch (error) {
            // The style was not ready to take these layers. Undo the flag and
            // try again when more style data lands; the adds above are the only
            // thing that can fail, and a partial add is cleaned up by removing
            // whatever went in before the throw.
            nearbyLayersAdded = false;
            ['other-trails-casing', 'other-trails-line', 'other-trails-hit', 'nearby-trail-points-circle', 'nearby-trail-points-label']
              .forEach(id => { if(map.getLayer(id)) map.removeLayer(id); });
            ['other-trails', 'nearby-trail-points']
              .forEach(id => { if(map.getSource(id)) map.removeSource(id); });
            map.once('styledata', renderNearbyTrailLayers);
          }
        }
      }
      renderNearbyTrailLayers();
      window.addEventListener('dolopaws-region-loaded', renderNearbyTrailLayers);

      if(Array.isArray(t.path) && t.path.length > 1){
        const selectedRouteColor = window._dolopawsTrailRouteColor || detailRouteColorForScore(guestMatchScore(t));
        map.addSource('single-trail-path', {
          type: 'geojson',
          data: {
            type: 'Feature',
            properties: {},
            geometry: { type: 'LineString', coordinates: t.path.map(([lat, lng]) => [lng, lat]) },
          },
        });
        // The route is a thin match-colour line edged in white, drawn
        // over the contours and the marked routes, so nothing is drawn across
        // the path a walker follows; the route numbers still draw over it.
        // (Under Waymarked's raster instead, when the page has fallen back.)
        window.ORMAMapStyle.addRouteLine(map, {
          id: 'single-trail-path-line',
          source: 'single-trail-path',
          color: selectedRouteColor,
          beforeId: window.ORMAMapStyle.walkCorridorBeforeId(map),
        });
        // Satellite may already be on by the time the walk arrives.
        if(map.getLayer('satellite-layer') && map.getLayoutProperty('satellite-layer', 'visibility') === 'visible'){
          window.ORMAMapStyle.setLinesOnImagery(map, 'single-trail-path-line', true);
        }

        // The walk-in from the start flag to the walk, where the flag sits off
        // the line (a car park or bus stop): thin solid grey, under the walk,
        // and never counted in its distance, climb or time.
        const accessLine = accessPathLine(t);
        if(accessLine){
          map.addSource('single-trail-access', {
            type: 'geojson',
            data: { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: accessLine.map(([lat, lng]) => [lng, lat]) } },
          });
          window.ORMAMapStyle.addAccessLine(map, {
            id: 'single-trail-access-line',
            source: 'single-trail-access',
            beforeId: 'single-trail-path-line-casing',
          });
          // A wide, invisible twin so a fingertip finds the thin line.
          map.addLayer({
            id: 'single-trail-access-hit', type: 'line', source: 'single-trail-access',
            paint: { 'line-color': '#000', 'line-opacity': 0, 'line-width': 18 },
          }, 'single-trail-path-line-casing');
          const accessPopup = () => new maplibregl.Popup({ offset: 8 }).setHTML(itinEsc(accessPathWords(t)));
          map.on('click', 'single-trail-access-hit', event => accessPopup().setLngLat(event.lngLat).addTo(map));
          map.on('mouseenter', 'single-trail-access-hit', () => { map.getCanvas().style.cursor = 'pointer'; });
          map.on('mouseleave', 'single-trail-access-hit', () => { map.getCanvas().style.cursor = ''; });
        }

        // Closed loops are intentionally direction-neutral: hikers can join
        // anywhere and walk clockwise or anticlockwise. Keep arrows only for
        // routes whose start and end are genuinely different.
        const routeIsLoop = distMeters(t.path[0], t.path[t.path.length - 1]) <= 75;
        if(!routeIsLoop){
          map.addLayer({
            id: 'single-trail-direction-arrows',
            type: 'symbol',
            source: 'single-trail-path',
            layout: {
              'symbol-placement': 'line',
              'symbol-spacing': 70,
              'text-field': '➤',
              'text-size': 18,
              'text-rotation-alignment': 'map',
              'text-keep-upright': false,
              'text-allow-overlap': true,
              'text-ignore-placement': true,
            },
            paint: {
              'text-color': '#ffffff',
              'text-halo-color': selectedRouteColor,
              'text-halo-width': 2,
            },
          // Above the hiking raster so they stay visible, below the labels so
          // they never sit on a place name.
          }, firstLabelId);
        }
        // No route-number shields here: the hiking network's own layers number
        // every route, and the walk's routes beside the walk (map-style.js).
        // The reference list still renders as text in the trail details column
        // via trail-blueprint.js.
        const bounds = new maplibregl.LngLatBounds();
        t.path.concat(accessLine || []).forEach(([lat, lng]) => bounds.extend([lng, lat]));
        // The buttons along the map's bottom edge (directions, report a
        // hazard, map style) cover about 170 px on a phone: the first view
        // keeps the walk above them, not hidden behind them (10 Dec 2026).
        const narrowMap = map.getContainer().clientWidth < 600;
        map.fitBounds(bounds, { padding: narrowMap ? { top: 70, right: 56, bottom: 180, left: 40 } : 60, maxZoom: 17 });

        setupElevationProfile(map, t);
        addAlongTheWayMarks(map, t, firstLabelId);

        // NOTE: curated rifugi/water emoji markers used to be placed here
        // from the trail's km data, removed: they duplicated the real OSM
        // amenity dots (detail-pois.js), showing two markers for the same
        // rifugio. The OSM dot layers are now the single amenity language
        // on every map; the curated km list still renders as text in the
        // "Trail details" column. Emoji markers remain only for things OSM
        // can't know: recommended start, decision points, community flags.

        // Decision points, where a hiker needs to switch from one numbered
        // route onto another. Always real, verified coordinates (these come
        // from actual confirmed junctions between two GPX tracks, never
        // interpolated) so no fallback branch is needed here.
        (t.decisionPoints || []).forEach(d => {
          new maplibregl.Marker({ element: makeIconEl('switch', '#D6A038'), offset: [14, -14] })
            .setLngLat([d.lng, d.lat])
            .setPopup(new maplibregl.Popup({ offset: 16 }).setHTML(`<b>Km ${num(d.km)}</b><br>${trailWords(d.instruction)}`))
            .addTo(map);
        });

        // Only draw a trail-owned waypoint when it has verified GPS
        // coordinates. Interpolating from a rounded kilometre can put an icon
        // on the wrong bend or side of a loop. OSM-backed points already render
        // at their source coordinates through detail-pois.js, so do not draw a
        // duplicate marker on top of them here.
        if(Array.isArray(t.path) && t.path.length > 1){
          const addWaypoint = (waypoint, icon, label) => {
            if(!waypoint || waypoint.osmId || typeof waypoint.lat !== 'number' || typeof waypoint.lng !== 'number') return;
            const mk = new maplibregl.Marker({ element: makeIconEl(icon), offset: [0, -6] })
              .setLngLat([waypoint.lng, waypoint.lat])
              .setPopup(new maplibregl.Popup({ offset: 14 }).setHTML(`<b>${itinEsc(label)}</b>${typeof waypoint.km === 'number' ? `<br>Km ${num(waypoint.km)}` : ''}`))
              .addTo(map);
            amenityMarkers.push({ marker: mk, group: icon === 'hut' ? 'huts' : 'fountains' });
            mk.getElement().style.display = poiStates[icon === 'hut' ? 'huts' : 'fountains'] ? '' : 'none';
          };
          (t.rifugi || []).forEach(r => addWaypoint(r, 'hut', trLabel(r.name)));
          (t.waterSources || []).forEach(w => {
            addWaypoint(w, 'water', trLabel(trustedWaterLabel(t, w.label)));
          });
        }

        // Recommended starting point, a loop can technically be walked
        // from anywhere on it, but a real, well-marked access/parking point
        // is worth calling out explicitly rather than leaving people to
        // guess where to begin.
        if(t.startPoint){
          new maplibregl.Marker({ element: makeIconEl('start', '#2E4034'), offset: [-14, -14] })
            .setLngLat([t.startPoint.lng, t.startPoint.lat])
            .setPopup(new maplibregl.Popup({ offset: 16 }).setHTML(`<b>${trLabel(trustedStartLabel(t, t.startPoint.label))}</b>${accessLine ? '<br>' + itinEsc(accessPathWords(t)) : ''}`))
            .addTo(map);
        }
      } else {
        new maplibregl.Marker({ color: '#6FA8BE' }).setLngLat([t.lng, t.lat]).addTo(map);
      }

      if (typeof makeBasemapPoisClickable === 'function') makeBasemapPoisClickable(map);

      // Community dog-safety flags, list, map markers, report modal.
      if (typeof initTrailReports === 'function') initTrailReports(map, t);
    });
  }
  };
  if(window.DoloPawsMapRuntime){
    const mobileMapLoadBtn = document.getElementById('mobileMapLoadBtn');
    const deferMobileMap = !!(window.matchMedia && window.matchMedia('(max-width: 700px)').matches && !hikeDeepLinkRequested);
    let detailMapSchedule;
    if(deferMobileMap){
      let mapStartPromise = null;
      detailMapTarget.dataset.mapState = 'waiting';
      const startMobileMap = () => {
        if(mapStartPromise) return mapStartPromise;
        detailMapTarget.dataset.mapState = 'loading';
        if(mobileMapLoadBtn) mobileMapLoadBtn.hidden = true;
        mapStartPromise = window.DoloPawsMapRuntime.load()
          .then(initDetailMap)
          .then(result => {
            detailMapTarget.dataset.mapState = 'ready';
            return result;
          })
          .catch(error => {
            detailMapTarget.dataset.mapState = 'error';
            detailMapTarget.setAttribute('aria-label', tx('Map unavailable. Trail details remain available below.'));
            console.error('ORMA map failed to initialise:', error);
            return null;
          });
        return mapStartPromise;
      };
      detailMapSchedule = { start:startMobileMap, get promise(){ return mapStartPromise; } };
      if(mobileMapLoadBtn) mobileMapLoadBtn.addEventListener('click', startMobileMap, { once:true });
      // Once the document itself has finished, prepare the map in idle time.
      // A direct tap always wins and starts it immediately.
      window.addEventListener('load', () => {
        if(typeof requestIdleCallback === 'function') requestIdleCallback(startMobileMap, { timeout:8000 });
        else setTimeout(startMobileMap, 4000);
      }, { once:true });
    }else{
      detailMapSchedule = window.DoloPawsMapRuntime.whenVisible(detailMapTarget, initDetailMap, {
        rootMargin:'360px 0px',
        triggers:[document.getElementById('mapExpandBtn')],
      });
    }
    window.DoloPawsStartTrailMap = () => detailMapSchedule && detailMapSchedule.start
      ? detailMapSchedule.start()
      : Promise.resolve(window._dolopawsTrailMap || null);
    const expand = document.getElementById('mapExpandBtn');
    if(expand){
      expand.addEventListener('click', async event => {
        if(window._dolopawsTrailMap || !detailMapSchedule || !detailMapSchedule.start) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        await detailMapSchedule.start();
        if(window._dolopawsTrailMap) expand.click();
      }, { capture:true });
    }
    // Let the map prepare in the background for hike guidance, but do not
    // block the readiness sheet or GPS recording on that network work.
    if(hikeDeepLinkRequested && detailMapSchedule && detailMapSchedule.start){
      detailMapSchedule.start();
    }
    // A pop-up asked for in the address (an old form link, or the way back
    // from logging in) is opened by the community script, which starts with
    // the map: do not make the reader scroll to the map first.
    const addressAsks = new URLSearchParams(window.location.search);
    if((addressAsks.has('open') || addressAsks.has('action')) && detailMapSchedule && detailMapSchedule.start){
      detailMapSchedule.start();
    }
  } else {
    window.DoloPawsStartTrailMap = () => Promise.resolve(initDetailMap());
    initDetailMap();
  }

  // The walks pinned on the map, listed under it so a reader who would rather
  // walk somewhere else nearby can see the choice without hunting the map.
  renderNearbyWalkList(t);
  window.addEventListener('dolopaws-region-loaded', () => renderNearbyWalkList(t));
  const nearbyWalksFilter = document.getElementById('nearbyWalksFilter');
  if(nearbyWalksFilter){
    nearbyWalksFilter.addEventListener('click', event => {
      const button = event.target.closest('[data-nearby-view]');
      if(!button) return;
      window._dolopawsNearbyView = button.getAttribute('data-nearby-view');
      renderNearbyWalkList(t);
    });
  }
  const nearbyWalksList = document.getElementById('nearbyWalksList');
  if(nearbyWalksList){
    nearbyWalksList.addEventListener('click', async event => {
      const button = event.target.closest('[data-nearby-show]');
      if(!button) return;
      const id = button.getAttribute('data-nearby-show');
      const box = document.getElementById('trailMapBox');
      if(box) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if(!window._dolopawsTrailMap && window.DoloPawsStartTrailMap) await window.DoloPawsStartTrailMap();
      // The map and its neighbour layers can still be on their way (a cold
      // map, or the region landing late): leave the walk waiting, and the map
      // shows it as soon as its neighbour layers are in.
      window._dolopawsPendingNearbyFocus = id;
      if(typeof window._dolopawsFocusNearbyWalk === 'function' && window._dolopawsFocusNearbyWalk(id)){
        window._dolopawsPendingNearbyFocus = null;
      }
    });
  }

  // Save button, reflects and updates real account state, same pattern as the trail cards.
  const saveBtn = document.getElementById('detailSaveBtn');
  let saveStatusTimer = null;
  function showSaveStatus(message){
    let status = document.getElementById('detailSaveStatus');
    if(!status){
      status = document.createElement('div');
      status.id = 'detailSaveStatus';
      status.className = 'dw-toast';
      status.setAttribute('role', 'status');
      status.setAttribute('aria-live', 'polite');
      document.body.appendChild(status);
    }
    if(saveStatusTimer) clearTimeout(saveStatusTimer);
    status.textContent = message;
    status.hidden = false;
    status.className = 'dw-toast dw-toast--in';
    saveStatusTimer = setTimeout(() => {
      status.hidden = true;
      status.className = 'dw-toast';
    }, 4200);
  }
  function paintSaveBtn(isFav){
    // A heart icon beside the trail name (21 Nov review): filled when saved.
    // The words live in its label, so a screen reader still hears Save/Saved.
    saveBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="' + (isFav ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/></svg>';
    const saveLabel = isFav ? tx('Saved') : tx('Save');
    // Wide screens show the word beside the heart (option B, 4 Dec).
    const saveWord = document.createElement('span');
    saveWord.className = 'td2-save-word';
    saveWord.setAttribute('aria-hidden', 'true');
    saveWord.textContent = saveLabel;
    saveBtn.appendChild(saveWord);
    saveBtn.setAttribute('aria-label', saveLabel);
    saveBtn.setAttribute('aria-pressed', String(!!isFav));
    saveBtn.title = saveLabel;
    saveBtn.classList.toggle('saved', isFav);
  }
  async function handleSaveAuth(user){
    if(!user || !window.DoloPawsAuth){
      // A guest's heart saves on this phone at once (guest-favorites.js);
      // Saved lists it and sign-up later moves it into the account.
      const guestSaved = window.ORMAGuestFavorites;
      if(!guestSaved){
        saveBtn.onclick = () => {
          if(window.DoloPawsTrailAction) window.DoloPawsTrailAction.request('save');
        };
        paintSaveBtn(false);
        return;
      }
      paintSaveBtn(guestSaved.has(t.id));
      saveBtn.onclick = () => {
        const on = guestSaved.toggle(t.id);
        if(on === null){ showSaveStatus(window.t('save.error')); return; }
        paintSaveBtn(on);
        showSaveStatus(on ? window.t('save.addedOnPhone') : window.t('save.removed'));
      };
      return;
    }
    const favorites = await window.DoloPawsAuth.getFavorites();
    if(window.DoloPawsTrailAction && window.DoloPawsTrailAction.consume('save') && !favorites[t.id]){
      favorites[t.id] = true;
      const saved = await window.DoloPawsAuth.setFavorites(favorites);
      if(saved) showSaveStatus(window.t('save.added'));
      else {
        delete favorites[t.id];
        showSaveStatus(window.t('save.error'));
      }
    }
    paintSaveBtn(!!favorites[t.id]);
    saveBtn.onclick = async () => {
      saveBtn.disabled = true;
      const current = await window.DoloPawsAuth.getFavorites();
      const wasSaved = !!current[t.id];
      if(wasSaved) delete current[t.id]; else current[t.id] = true;
      const saved = await window.DoloPawsAuth.setFavorites(current);
      if(saved){
        paintSaveBtn(!wasSaved);
        showSaveStatus(window.t(wasSaved ? 'save.removed' : 'save.added'));
      } else {
        paintSaveBtn(wasSaved);
        showSaveStatus(window.t('save.error'));
      }
      saveBtn.disabled = false;
    };
  }
  window.addEventListener('dolopaws-auth-changed', e => handleSaveAuth(e.detail.user));
  if(window.DoloPawsAuth) handleSaveAuth(window.DoloPawsAuth.currentUser);

  // GPX export is intentionally account-gated. The file contains the ordered
  // route and trailhead, but not the richer safety context shown on ORMA.
  const exportGpxBtn = document.getElementById('exportGpxBtn');
  if(exportGpxBtn){
    let exportStatusTimer = null;
    function showExportStatus(message){
      let status = document.getElementById('exportGpxStatus');
      if(!status){
        status = document.createElement('div');
        status.id = 'exportGpxStatus';
        status.className = 'dw-toast';
        status.setAttribute('role', 'status');
        status.setAttribute('aria-live', 'polite');
        document.body.appendChild(status);
      }
      if(exportStatusTimer) clearTimeout(exportStatusTimer);
      status.textContent = message;
      status.hidden = false;
      status.className = 'dw-toast dw-toast--in';
      exportStatusTimer = setTimeout(() => {
        status.hidden = true;
        status.className = 'dw-toast';
      }, 5200);
    }
    function runGpxExport(){
      if(!window.DoloPawsGpxExport){
        showExportStatus(tx('GPX export could not load. Please refresh and try again.'));
        return false;
      }
      try {
        window.DoloPawsGpxExport.download(t);
        showExportStatus(tx('GPX downloaded. It contains the route only, check ORMA for safety context.'));
        return true;
      } catch(error){
        showExportStatus(error && error.message
          ? error.message : tx('This trail could not be exported.'));
        return false;
      }
    }
    function handleExportAuth(user){
      exportGpxBtn.onclick = () => {
        if(!(user && window.DoloPawsAuth)){
          if(window.DoloPawsTrailAction) window.DoloPawsTrailAction.request('export-gpx');
          return;
        }
        runGpxExport();
      };
      if(user && window.DoloPawsTrailAction
        && window.DoloPawsTrailAction.consume('export-gpx')){
        runGpxExport();
      }
    }
    window.addEventListener('dolopaws-auth-changed', event => handleExportAuth(event.detail.user));
    handleExportAuth(window.DoloPawsAuth && window.DoloPawsAuth.currentUser);
  }
}

// This file is deferred, so the trail DOM and synchronous regional payload
// are available even if authentication is still delaying DOMContentLoaded.
if(document.querySelector('.td2')){
  init();
} else if(document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
