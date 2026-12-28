// A walk's name as the reader sees it (i18n.js); search also keeps the English one.
function trailDisplayName(trail){ var i18n = typeof window !== 'undefined' && window.DoloPawsI18n; return i18n && typeof i18n.trailName === 'function' ? i18n.trailName(trail) : String((trail && trail.name) || ''); }
/**
 * hike-mode.js, "Start hike" companion for the trail detail page.
 *
 * Turns the trail map into an on-trail companion: live position snapped to
 * the route, progress readout (km walked, next water / rifugio ahead),
 * off-route warning, and a screen wake lock so the phone doesn't sleep
 * mid-hike.
 *
 * Everything works from data already on the trail object (path, distance,
 * rifugi, waterSources), no network calls, so the safety features keep
 * working even when the signal drops in a valley. Only the map tiles need
 * connectivity, and GPS itself is satellite-based and works offline.
 *
 * Usage: initHikeMode(map, trail) inside trail.js's map 'load' handler,
 * after the route path has been added. Include this file in trail.html
 * BEFORE trail.js.
 */

/**
 * Where along the walk a position on the drawn line is.
 *
 * For most shapes the line is the walk, and position is the fraction along it
 * times the stated distance. A there-and-back is drawn once and walked twice:
 * the line is one leg, so the fraction scales by half the distance on the way
 * out and mirrors into the second half on the way back. Scaling by the full
 * distance put the walker at the finish the moment they reached the
 * turnaround -- 5.5 km at Rifugio Nuvolau, with the whole descent to come.
 *
 * Pure, so the arithmetic can be checked without a GPS or a map.
 */
function hikeRoutePositionKm(input){
  const totalMeters = Number(input && input.totalMeters) || 1;
  const statedKm = Number(input && input.statedKm) || 0;
  const routeProgressM = Number(input && input.routeProgressM) || 0;
  const outAndBack = !!(input && input.outAndBack);
  const furthestRouteM = Number(input && input.furthestRouteM) || 0;
  const returnMarginM = Number(input && input.returnMarginM) || 150;
  const legKm = outAndBack ? statedKm / 2 : statedKm;
  const alongLegKm = (routeProgressM / totalMeters) * legKm;
  const returning = outAndBack && (furthestRouteM - routeProgressM) > returnMarginM;
  return returning ? Math.max(0, statedKm - alongLegKm) : alongLegKm;
}

function initHikeMode(map, trail, options){
  // Script-written wording goes through i18n.js; the English sentence is its own key.
  function tx(text, vars){
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
  }
  // A number as the reader writes it (Italian: 2,4 km). English unchanged.
  function num(value){
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    return i18n && typeof i18n.num === 'function' ? i18n.num(value) : value;
  }
  // A trail's own words in the reader's language, from data/trail-text-it.
  function trailWords(text){
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    return i18n && typeof i18n.trailText === 'function' ? i18n.trailText(text) : text;
  }
  if (!('geolocation' in navigator)) return; // no GPS, don't show the button
  if (!Array.isArray(trail.path) || trail.path.length < 2) return;

  const container = (options && options.container) || (map && map.getContainer());
  if(!container) return;
  container.style.position = container.style.position || 'relative';

  // ---- Precompute cumulative distance along the path (meters) -------------
  const M_PER_DEG = 111000;
  function metersBetween(aLat, aLng, bLat, bLng){
    const dLat = (bLat - aLat) * M_PER_DEG;
    const dLng = (bLng - aLng) * M_PER_DEG * Math.cos(((aLat + bLat) / 2) * Math.PI / 180);
    return Math.hypot(dLat, dLng);
  }
  const cum = [0];
  for (let i = 1; i < trail.path.length; i++){
    cum.push(cum[i - 1] + metersBetween(
      trail.path[i - 1][0], trail.path[i - 1][1],
      trail.path[i][0], trail.path[i][1]));
  }
  const totalMeters = cum[cum.length - 1] || 1;
  // Route-position consumers such as the elevation profile use the trail's
  // stated length. Distance walked is accumulated separately from GPS fixes.
  const statedKm = trail.distance || totalMeters / 1000;
  // A there-and-back is drawn once and walked twice, so the line is one leg of
  // the stated distance. Scaling position by the full distance put the walker
  // at the finish the moment they reached the turnaround -- 5.5 km at Rifugio
  // Nuvolau, with the whole descent still to come.
  const closes = metersBetween(
    trail.path[0][0], trail.path[0][1],
    trail.path[trail.path.length - 1][0], trail.path[trail.path.length - 1][1]
  ) <= 75;
  // Only a there-and-back drawn one way is one leg. A board walk drawn out and
  // back again (the Tre Cime board's, and any built with --there-and-back)
  // closes on itself and is already the whole walk; halving it put the walker
  // at the far end with half the way out still to go.
  // A line drawn out and back need not close, though: Malga Crel comes home
  // past the campsite and ends 116 m from its start, Monte Vederna 616 m.
  // Halving those showed 2.2 km at the turnaround of a 9.2 km walk. So the
  // line is one leg only when it is also well short of the stated distance
  // (a leg is about half of it; the whole walk about all of it).
  const lineIsOneLeg = totalMeters / 1000 < statedKm * 0.75;
  const outAndBack = trail.routeShape === 'out-and-back' && !closes && lineIsOneLeg;
  // Declared shape wins over guessing from the ends. A there-and-back whose
  // line is later completed closes on itself, and closure alone would then
  // read it as a loop and switch off the next-water and next-hut readouts.
  // A lollipop closes too, but its stem is walked twice: not a loop either.
  const isLoop = trail.routeShape
    ? trail.routeShape === 'loop'
    : closes;
  // How far out the walk has reached, so the return leg can be told from the
  // outbound one. Both are the same line in the same direction of travel.
  let furthestRouteM = 0;
  const RETURN_MARGIN_M = 150;
  // SOCIAL-02: which stretches of the line this hike has walked. A finished
  // hike counts as a walk only when they cover most of the route.
  const walkProof = window.DoloPawsWalkProof || null;
  let coverage = null;
  // Where along the line this walk is. A there-and-back drawn out and back,
  // or a lollipop's stem, crosses the same ground twice; the nearest point of
  // the line put the whole way home on the way out, so coverage stalled near
  // half and the km readout ran backwards. walk-proof.js keeps every pass a
  // fix could be on and follows the one the walk reached with least movement.
  const placeLine = walkProof ? walkProof.prepareLine(trail.path, cum) : null;
  let placement = walkProof ? walkProof.createPlacement(null) : null;
  // SOCIAL-03: where this recording began, so a loop started from any car
  // park on it ends back there. A resumed hike falls back to the line's start.
  let recordingStart = null;
  const walkShape = isLoop ? 'loop' : outAndBack ? 'out-and-back' : 'one-way';

  // ---- UI elements ---------------------------------------------------------
  const startBtn = document.createElement('button');
  const hikeLabel = (key, fallback) => {
    const text = window.t ? window.t(key) : fallback;
    return String(text || fallback);
  };
  const hikeButtonHtml = label => `<svg viewBox="0 0 24 24" aria-hidden="true" style="width:16px;height:16px;vertical-align:-3px;margin-right:6px;fill:currentColor;"><path d="M12 18.2c-2.4 0-4.2-1.5-4.2-3.6 0-1.4 1.1-2.5 2.5-2.5.7 0 1.2.3 1.7.7.5-.4 1-.7 1.7-.7 1.4 0 2.5 1.1 2.5 2.5 0 2.1-1.8 3.6-4.2 3.6Z"></path><circle cx="6.7" cy="10.4" r="1.7"></circle><circle cx="10.2" cy="8" r="1.7"></circle><circle cx="13.8" cy="8" r="1.7"></circle><circle cx="17.3" cy="10.4" r="1.7"></circle></svg>${label}`;
  startBtn.type = 'button';
  startBtn.id = 'mapStartHikeBtn';
  startBtn.innerHTML = hikeButtonHtml(hikeLabel('hike.start', 'Record this walk'));
  startBtn.style.cssText = 'position:absolute;top:10px;left:10px;z-index:6;padding:9px 18px;border-radius:14px;background:var(--forest,#3D5445);color:#fff;border:none;font-size:12.5px;font-weight:700;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.3);';
  container.appendChild(startBtn);

  const pauseBtn = document.createElement('button');
  pauseBtn.type = 'button';
  pauseBtn.id = 'mapPauseHikeBtn';
  pauseBtn.textContent = hikeLabel('hike.pause', 'Pause');
  pauseBtn.hidden = true;
  pauseBtn.style.cssText = 'position:absolute;top:10px;left:132px;z-index:6;padding:9px 14px;border-radius:14px;background:#fff;color:var(--ink);border:1px solid rgba(46,64,52,.2);font-size:12.5px;font-weight:700;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.2);';
  container.appendChild(pauseBtn);

  const panel = document.createElement('div');
  panel.id = 'mapHikeStatus';
  panel.setAttribute('role', 'group');
  panel.setAttribute('aria-label', tx('Live hike details'));
  panel.style.cssText = 'position:absolute;bottom:10px;left:50%;transform:translateX(-50%);z-index:6;max-width:92%;padding:10px 16px;border-radius:12px;background:rgba(46,64,52,.94);color:#fff;font-size:12.5px;font-weight:600;box-shadow:0 2px 10px rgba(0,0,0,.35);display:none;text-align:center;line-height:1.5;';
  container.appendChild(panel);

  const statusAnnouncer = document.createElement('div');
  statusAnnouncer.className = 'sr-only';
  statusAnnouncer.setAttribute('role', 'status');
  statusAnnouncer.setAttribute('aria-live', 'polite');
  statusAnnouncer.setAttribute('aria-atomic', 'true');
  container.appendChild(statusAnnouncer);

  function announceStatus(message){
    statusAnnouncer.textContent = String(message || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  const banner = document.createElement('div');
  banner.id = 'mapHikeOffRoute';
  banner.setAttribute('role', 'group');
  banner.setAttribute('aria-label', tx('Off-route warning'));
  banner.textContent = window.t ? window.t('hike.offRoute') : 'Off route';
  banner.style.cssText = 'position:absolute;top:10px;left:50%;transform:translateX(-50%);z-index:7;width:max-content;max-width:min(92%,520px);padding:9px 16px;border-radius:12px;background:#9C3A25;color:#fff;font-size:12.5px;font-weight:700;line-height:1.4;text-align:center;box-shadow:0 2px 10px rgba(0,0,0,.35);display:none;';
  container.appendChild(banner);

  const urgentAnnouncer = document.createElement('div');
  urgentAnnouncer.className = 'sr-only';
  urgentAnnouncer.setAttribute('role', 'alert');
  urgentAnnouncer.setAttribute('aria-live', 'assertive');
  urgentAnnouncer.setAttribute('aria-atomic', 'true');
  container.appendChild(urgentAnnouncer);

  const rejoinBtn = document.createElement('button');
  rejoinBtn.type = 'button';
  rejoinBtn.id = 'mapHikeRejoinBtn';
  rejoinBtn.textContent = hikeLabel('hike.rejoinAction', 'Find closest trail point');
  rejoinBtn.hidden = true;
  rejoinBtn.style.cssText = 'position:absolute;bottom:100px;left:50%;transform:translateX(-50%);z-index:8;padding:10px 16px;border-radius:14px;background:#1677ff;color:#fff;border:2px solid #fff;font-size:12.5px;font-weight:800;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.35);white-space:nowrap;';
  container.appendChild(rejoinBtn);

  // SOCIAL-04: a phone records with a calm panel, as walking apps do: time,
  // km walked and how much of the route is done, and one button that
  // pauses. The detailed status above it shows only when it has something
  // to say (weak GPS, offline, a lead-on stretch, a turn ahead).
  const dock = document.createElement('div');
  dock.id = 'mapHikeDock';
  dock.setAttribute('role', 'group');
  dock.setAttribute('aria-label', tx('Live hike details'));
  dock.hidden = true;
  dock.innerHTML = `
    <div class="hk-dock-nums">
      <div><b data-dock="time">0:00</b><span>${esc(window.t('hike.statTime'))}</span></div>
      <div><b data-dock="km">${num('0.0')} km</b><span>${esc(window.t('hike.dockWalked'))}</span></div>
      <div><b data-dock="share">0%</b><span>${esc(window.t('hike.dockOfRoute'))}</span></div>
    </div>
    <div class="hk-dock-row">
      <button type="button" class="hk-dock-discard" data-dock="discard">${esc(window.t('hike.discard'))}</button>
      <button type="button" class="hk-dock-pause" aria-label="${esc(hikeLabel('hike.pause', 'Pause'))}"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg></button>
      <button type="button" class="hk-dock-finish" data-dock="finish">${esc(hikeLabel('hike.finishShort', 'Finish'))}</button>
    </div>
    <div class="hk-dock-confirm" data-dock="confirm" hidden>
      <p>${esc(window.t('hike.discardConfirm'))}</p>
      <div class="hk-dock-row">
        <button type="button" class="hk-dock-keep" data-dock="keep">${esc(window.t('hike.keep'))}</button>
        <button type="button" class="hk-dock-discard hk-dock-discard--sure" data-dock="discard-sure">${esc(window.t('hike.discard'))}</button>
      </div>
    </div>
    <p class="hk-dock-note">${esc(window.t('hike.autoFinishNote'))}</p>`;
  container.appendChild(dock);

  // Pause opens Resume or Finish walk over the map, as in Strava, instead of
  // a separate End button beside Pause.
  const pauseSheet = document.createElement('div');
  pauseSheet.id = 'mapHikePauseSheet';
  pauseSheet.setAttribute('role', 'dialog');
  pauseSheet.setAttribute('aria-labelledby', 'mapHikePauseTitle');
  pauseSheet.hidden = true;
  pauseSheet.innerHTML = `
    <div class="hk-pause-card">
      <h2 id="mapHikePauseTitle">${esc(window.t('hike.pausedTitle'))}</h2>
      <p class="hk-pause-sum" data-pause="summary"></p>
      <button type="button" class="hk-pause-resume" data-pause="resume">${esc(window.t('hike.resumeAction'))}</button>
      <button type="button" class="hk-pause-finish" data-pause="finish">${esc(window.t('hike.finishWalk'))}</button>
      <p class="hk-pause-warn" data-pause="warn" hidden>${esc(window.t('hike.finishWontCount', { pct: 75 }))}</p>
    </div>`;
  container.appendChild(pauseSheet);

  // ---- State ---------------------------------------------------------------
  let active = false;
  let watchId = null;
  let lastTileError = 0;   // last failed tile/style fetch, signals the map may grey out
  let wakeLock = null;
  let lastIdx = 0;          // last snapped path index, used for continuity
  let offRouteStreak = 0;   // consecutive fixes far from the route
  let offRouteSince = null; // first fix in the current sustained off-route run
  let announcedOffRoute = false;
  let firstFix = true;
  let hikeStartRecorded = false;
  let hikeStartedAt = null;
  let lastKnownKm = 0;      // actual distance walked since Start, for stats
  let lastValidFixAt = null;
  let distanceTracker = window.DoloPawsHikeDistance
    ? window.DoloPawsHikeDistance.create(0)
    : null;
  let latestFix = null;
  let latestAssessment = null;
  let latestRouteDistanceM = null;
  let manualRejoinActive = false;
  let durableSession = null;
  let completionRetry = null;
  let dockTimer = null;

  function routeShare(){
    return walkProof && coverage ? walkProof.share(coverage) : 0;
  }

  function renderDock(){
    const seconds = hikeStartedAt ? Math.max(0, Math.floor((Date.now() - hikeStartedAt) / 1000)) : 0;
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = String(seconds % 60).padStart(2, '0');
    dock.querySelector('[data-dock="time"]').textContent = h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
    dock.querySelector('[data-dock="km"]').textContent = `${num(lastKnownKm.toFixed(1))} km`;
    dock.querySelector('[data-dock="share"]').textContent = `${Math.round(routeShare() * 100)}%`;
  }

  // The live screen: the calm dock while recording, and the detailed status
  // hidden on a phone while it only repeats the dock (routine).
  function setLive(on){
    dock.hidden = !on;
    if(dockConfirm && !dockConfirm.hidden) askDiscard(false);
    // The flag is the only unnamed control on the live map: name it.
    const flag = (container.closest('.trail-map-box') || document).querySelector('.map-hazard-report-btn');
    if(flag){
      if(on) flag.setAttribute('data-hk-label', tx('Report'));
      else flag.removeAttribute('data-hk-label');
    }
    container.classList.toggle('hk-live', on);
    if(!on) setRoutine(false);
    if(dockTimer){ clearInterval(dockTimer); dockTimer = null; }
    if(on){
      renderDock();
      dockTimer = setInterval(renderDock, 1000);
    }
  }
  function setRoutine(on){
    container.classList.toggle('hk-routine', on);
  }

  function showPauseSheet(){
    const pct = Math.round(routeShare() * 100);
    pauseSheet.querySelector('[data-pause="summary"]').textContent =
      window.t('hike.pausedSummary', { km: lastKnownKm.toFixed(1), pct });
    // Finishing short of the proof threshold ends the walk without counting
    // it; say so before, not after.
    pauseSheet.querySelector('[data-pause="warn"]').hidden =
      !walkProof || routeShare() >= walkProof.MIN_SHARE;
    pauseSheet.hidden = false;
    const resume = pauseSheet.querySelector('[data-pause="resume"]');
    if(resume) resume.focus();
  }
  function hidePauseSheet(){
    pauseSheet.hidden = true;
  }
  pauseSheet.querySelector('[data-pause="resume"]').addEventListener('click', () => {
    hidePauseSheet();
    if(durableSession && !active) resumeHike();
  });
  pauseSheet.querySelector('[data-pause="finish"]').addEventListener('click', () => {
    hidePauseSheet();
    finishHike();
  });
  dock.querySelector('.hk-dock-pause').addEventListener('click', () => pauseHike());
  // Finish and Discard sit beside Pause (owner, 27 Dec 2026): pausing first
  // to find Finish, and finishing first to find Discard, hid the two ways
  // out of a walk. Discard asks once before it throws the walk away.
  const dockRow = dock.querySelector('.hk-dock-row');
  const dockConfirm = dock.querySelector('[data-dock="confirm"]');
  function askDiscard(on){
    dockConfirm.hidden = !on;
    dockRow.hidden = on;
    dock.querySelector('.hk-dock-note').hidden = on;
    const focus = dock.querySelector(on ? '[data-dock="keep"]' : '[data-dock="discard"]');
    if(focus) focus.focus();
  }
  dock.querySelector('[data-dock="finish"]').addEventListener('click', () => { if(active) finishHike(); });
  dock.querySelector('[data-dock="discard"]').addEventListener('click', () => askDiscard(true));
  dock.querySelector('[data-dock="keep"]').addEventListener('click', () => askDiscard(false));
  dock.querySelector('[data-dock="discard-sure"]').addEventListener('click', () => {
    askDiscard(false);
    clearDurableSession();
    stopHike(false);
  });
  const rejoinRoute = trail.path.map(point => ({ lat: point[0], lng: point[1] }));
  let footpathGraph = null;
  // The footpath graph ships inside the trail's offline package, so every
  // trail that has one can route a walker back to it.
  const rejoinSupported = !!(window.DoloPawsOffline && window.DoloPawsOffline.hasPackage(trail.id)) &&
    !!window.DoloPawsFootpathRouter;
  let footpathGraphState = rejoinSupported ? 'loading' : 'unsupported';

  function updateRejoinControl(){
    if(!active || !rejoinSupported){
      rejoinBtn.hidden = true;
      return;
    }
    // Offered only once the walker is off the trail, as the off-route banner
    // is: on the line it only crowded the status card on a phone.
    rejoinBtn.hidden = !(manualRejoinActive || (latestAssessment &&
      (latestAssessment.farFromRoute || latestAssessment.offRouteState === 'confirmed')));
    rejoinBtn.disabled = true;
    rejoinBtn.style.opacity = '.78';
    if(!latestFix){
      rejoinBtn.textContent = hikeLabel('hike.rejoinWaitingGps', 'Route me to trail · waiting for GPS');
      return;
    }
    if(!latestAssessment || !latestAssessment.usableForProgress){
      rejoinBtn.textContent = hikeLabel('hike.rejoinWeakGps', 'Route me to trail · improve GPS signal');
      return;
    }
    if(latestRouteDistanceM > 1500){
      rejoinBtn.textContent = hikeLabel('hike.rejoinTooFar', 'Rejoin available within 1.5 km');
      return;
    }
    if(footpathGraphState === 'loading'){
      rejoinBtn.textContent = hikeLabel('hike.rejoinLoading', 'Loading rejoin route…');
      return;
    }
    if(!footpathGraph){
      rejoinBtn.textContent = hikeLabel('hike.rejoinNoMap', 'No path back to the trail found');
      return;
    }
    rejoinBtn.disabled = false;
    rejoinBtn.style.opacity = '1';
    rejoinBtn.textContent = hikeLabel('hike.rejoinAction', 'Route me to the trail');
  }

  if(rejoinSupported){
    fetch(`offline/packages/${encodeURIComponent(trail.id)}/footpath-network.json`)
      .then(response => response.ok ? response.json() : null)
      .then(graph => {
        if(graph && window.DoloPawsFootpathRouter.validateGraph(graph)){
          footpathGraph = graph;
          footpathGraphState = 'ready';
        }else{
          footpathGraphState = 'unavailable';
        }
        updateRejoinControl();
      })
      .catch(() => {
        footpathGraphState = 'unavailable';
        updateRejoinControl();
      });
  }

  function keepSessionResult(result){
    if(result && result.session) durableSession = result.session;
    return !!(result && result.ok);
  }

  function beginDurableSession(){
    if(!window.DoloPawsHikeSession) return;
    const user = window.DoloPawsAuth && window.DoloPawsAuth.currentUser;
    keepSessionResult(window.DoloPawsHikeSession.create({
      trailId: trail.id,
      packageId: trail.offlinePackageId || trail.packageId || `dolopaws-trail:${trail.id}`,
      ownerId: user && user.uid || null,
      startedAt: hikeStartedAt,
    }));
  }

  function persistProgress(km, pathIndex, accuracyM, recordedAt){
    if(!durableSession || !window.DoloPawsHikeSession) return;
    if(!Number.isFinite(accuracyM) || accuracyM < 0 || accuracyM > 100) return;
    keepSessionResult(window.DoloPawsHikeSession.updateProgress(durableSession, {
      km,
      pathIndex,
      accuracyM,
      recordedAt,
    }));
  }

  function persistSessionState(state){
    if(!durableSession || !window.DoloPawsHikeSession) return;
    return keepSessionResult(window.DoloPawsHikeSession.setState(
      durableSession,
      state,
      Date.now()
    ));
  }

  function clearDurableSession(){
    if(window.DoloPawsHikeSession) window.DoloPawsHikeSession.clear();
    if(walkProof) walkProof.clearCoverage();
    durableSession = null;
  }

  function markCoverage(alongM, distanceM){
    if(!walkProof || !coverage) return;
    coverage = walkProof.markFix(coverage, { alongM, distanceM });
    if(durableSession) walkProof.saveCoverage(durableSession.sessionId, coverage);
  }

  function setStartLabel(key, fallback){
    startBtn.innerHTML = hikeButtonHtml(hikeLabel(key, fallback));
  }

  // Pulsing "you are here" dot + live pill, shown only while recording. The
  // dot rides the snapped on-path position so it tracks the route like the
  // redesign prototype rather than jittering with raw GPS noise.
  const livePill = document.getElementById('tdLivePill');
  let liveMarker = null;
  let rejoinMarker = null;
  function showLiveDot(){
    if (!map || typeof maplibregl === 'undefined') return;
    if (!liveMarker){
      const dot = document.createElement('div');
      dot.className = 'hike-live-dot';
      liveMarker = new maplibregl.Marker({ element: dot });
    }
    liveMarker.setLngLat([trail.path[0][1], trail.path[0][0]]).addTo(map);
    if (livePill) livePill.hidden = false;
  }
  function moveLiveDot(lat, lng){ if (liveMarker) liveMarker.setLngLat([lng, lat]); }
  function hideLiveDot(){
    if (liveMarker){ liveMarker.remove(); }
    if (livePill) livePill.hidden = true;
  }

  function hideRejoinGuidance(){
    if(rejoinMarker) rejoinMarker.remove();
    const source = map && map.getSource ? map.getSource('dolopaws-rejoin-direction') : null;
    if(source){
      source.setData({ type: 'FeatureCollection', features: [] });
    }
  }

  function mappedRejoinGuidance(fix){
    return fix && footpathGraph && window.DoloPawsFootpathRouter
      ? window.DoloPawsFootpathRouter.routeToTrail(
        { lat:fix.lat, lng:fix.lng },
        footpathGraph,
        {
          maxSnapDistanceM:Math.min(60, Math.max(25, Number(fix.accuracy) + 10)),
          maxRouteDistanceM:1500,
        }
      )
      : null;
  }

  function renderManualRejoin(){
    const guidance = mappedRejoinGuidance(latestFix);
    if(guidance){
      banner.textContent = window.t('hike.rejoinMapped', {
        distance:Math.round(guidance.distanceM),
      });
      showRejoinGuidance(guidance);
    }else{
      banner.textContent = window.t('hike.rejoinUnavailable');
      hideRejoinGuidance();
    }
    banner.style.display = 'block';
  }

  rejoinBtn.addEventListener('click', () => {
    manualRejoinActive = true;
    renderManualRejoin();
  });

  function showRejoinGuidance(guidance){
    if(!guidance || guidance.routingMode !== 'mapped-footpath' ||
       !Array.isArray(guidance.path) || !map || typeof maplibregl === 'undefined' ||
       !map.isStyleLoaded || !map.isStyleLoaded()) return;
    if(!rejoinMarker){
      const target = document.createElement('div');
      target.setAttribute('aria-label', hikeLabel('hike.rejoinTarget', 'Closest point on trail'));
      target.style.cssText = 'width:22px;height:22px;border:4px solid #fff;border-radius:50%;background:#f3a712;box-shadow:0 0 0 3px rgba(156,58,37,.28),0 2px 8px rgba(0,0,0,.35);';
      rejoinMarker = new maplibregl.Marker({ element: target });
    }
    rejoinMarker.setLngLat([guidance.target.lng, guidance.target.lat]).addTo(map);
    const data = {
      type: 'FeatureCollection',
      features: [{
        type: 'Feature',
        properties: {},
        geometry: {
          type: 'LineString',
          coordinates: guidance.path.map(point => [point.lng, point.lat]),
        },
      }],
    };
    const source = map.getSource('dolopaws-rejoin-direction');
    if(source){
      source.setData(data);
    }else{
      map.addSource('dolopaws-rejoin-direction', { type: 'geojson', data });
      map.addLayer({
        id: 'dolopaws-rejoin-direction-line',
        type: 'line',
        source: 'dolopaws-rejoin-direction',
        paint: {
          'line-color': '#1677ff',
          'line-width': 5,
          'line-opacity': 0.92,
        },
      });
    }
  }

  // Map tile fetches fail silently when the connection drops mid-hike, // navigator.onLine often stays true on a weak mountain signal, so track
  // actual failed fetches too.
  let mapErrorListenerBound = false;
  function attachMap(nextMap){
    if(!nextMap) return;
    map = nextMap;
    if(!mapErrorListenerBound && map.on){
      mapErrorListenerBound = true;
      map.on('error', (e) => {
        const msg = e && e.error && (e.error.message || String(e.error));
        if (msg && /fetch|network|failed|abort/i.test(msg)) lastTileError = Date.now();
      });
    }
    if(active) showLiveDot();
  }
  attachMap(map);

  function offlineNote(){
    const offline = !navigator.onLine || (Date.now() - lastTileError < 30000);
    return offline
      ? `<br><span style="font-weight:400;opacity:.85;">${window.t('hike.offline')}</span>`
      : '';
  }

  // ---- Wake lock: keep the screen on while hiking --------------------------
  async function acquireWakeLock(){
    try {
      if ('wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen');
    } catch (e) { /* not supported or denied, hike mode still works */ }
  }
  document.addEventListener('visibilitychange', () => {
    // The lock is auto-released when the app backgrounds; re-acquire on return.
    if (active && document.visibilityState === 'visible') acquireWakeLock();
  });

  // ---- Snap a GPS fix to the nearest point on the route --------------------
  // Continuity bias: when several path points are similarly close (common on
  // out-and-back or tightly-folded loops), prefer the one nearest to where
  // we last were, stops the readout jumping between overlapping segments.
  function snapToPath(lat, lng){
    let minDist = Infinity;
    const dists = new Array(trail.path.length);
    for (let i = 0; i < trail.path.length; i++){
      const d = metersBetween(lat, lng, trail.path[i][0], trail.path[i][1]);
      dists[i] = d;
      if (d < minDist) minDist = d;
    }
    let bestIdx = 0, bestIdxGap = Infinity;
    for (let i = 0; i < dists.length; i++){
      if (dists[i] <= minDist + 25){       // all near-ties within 25 m
        const gap = Math.abs(i - lastIdx);
        if (gap < bestIdxGap){ bestIdxGap = gap; bestIdx = i; }
      }
    }
    return { idx: bestIdx, dist: dists[bestIdx], minDist };
  }

  // ---- Lead advisories (positioned segments from the canonical scorer) -----
  // The rules for which advisories are usable live in recommendation-v1.js and
  // are not repeated here: this reads the leashAdvisories it already returns,
  // ordered by start distance. They do not depend on the dog, so an empty
  // subject is enough.
  let leashZones = [];
  const announcedZones = Object.create(null);

  function resolveLeashZones(activeTrail){
    leashZones = [];
    const scoring = window.DoloPawsScoring;
    if(!scoring || typeof scoring.recommendTrail !== 'function') return;
    try{
      const result = scoring.recommendTrail(activeTrail, {},
        window.ORMAScoringConditions && window.ORMAScoringConditions.forTrail(activeTrail));
      if(result && Array.isArray(result.leashAdvisories)) leashZones = result.leashAdvisories;
    }catch(error){
      // A scorer failure must never stop a walk from being recorded.
      leashZones = [];
    }
  }

  // Returns the advisory to speak about right now: the one being walked
  // through, else the next one close enough ahead to act on.
  const LEAD_WARNING_KM = 0.3;

  function leashZoneFor(currentKm){
    if(!Number.isFinite(currentKm)) return null;
    for(const zone of leashZones){
      if(currentKm >= zone.fromKm && currentKm <= zone.toKm) return { zone, inside:true, ahead:0 };
    }
    for(const zone of leashZones){
      const ahead = zone.fromKm - currentKm;
      if(ahead > 0 && ahead <= LEAD_WARNING_KM) return { zone, inside:false, ahead };
    }
    return null;
  }

  // ---- Next POI ahead (from km-tagged rifugi / water sources) --------------
  function nextAhead(list, currentKm, labelKey){
    let best = null;
    for (const item of (list || [])){
      if (typeof item.km !== 'number') continue;
      const ahead = item.km - currentKm;
      if (ahead > 0.05 && (!best || ahead < best.ahead)){
        best = { ahead, label: item[labelKey] };
      }
    }
    return best;
  }

  // ---- Per-fix update -------------------------------------------------------
  function onFix(pos){
    const { latitude: lat, longitude: lng, accuracy } = pos.coords;
    const snap = snapToPath(lat, lng);
    const rejoin = window.DoloPawsRouteRejoin &&
      window.DoloPawsRouteRejoin.guidance({ lat, lng }, rejoinRoute);
    const routeDistanceM = rejoin ? rejoin.distanceM : snap.minDist;
    const fixTimestamp = Number.isFinite(pos.timestamp) ? pos.timestamp : Date.now();
    latestFix = { lat, lng, accuracy };
    const assessment = window.DoloPawsGpsPolicy
      ? window.DoloPawsGpsPolicy.assessFix({
        timestamp: fixTimestamp,
        now: Date.now(),
        accuracyM: accuracy,
        routeDistanceM,
        previousOffRouteStreak: offRouteStreak,
        previousOffRouteSince: offRouteSince,
      })
      : {
        usableForProgress: false,
        reliableForWarning: false,
        offRouteState: 'none',
        nextOffRouteStreak: 0,
        farFromRoute: false,
        freshness: 'unavailable',
      };
    latestAssessment = assessment;
    latestRouteDistanceM = routeDistanceM;
    updateRejoinControl();

    if(firstFix && assessment.usableForProgress){
      firstFix = false;
      recordConfirmedHikeStart(accuracy);
      if(map && map.easeTo && map.getZoom){
        map.easeTo({ center: [lng, lat], zoom: Math.max(map.getZoom(), 15), duration: 800 });
      }
    }

    if(assessment.usableForProgress) lastIdx = snap.idx;
    // Ride the snapped on-path point when near the route; otherwise show the
    // real fix so a lost hiker still sees where they actually are.
    if(assessment.reliableForWarning && routeDistanceM <= 60 && rejoin){
      moveLiveDot(rejoin.target.lat, rejoin.target.lng);
    }
    else moveLiveDot(lat, lng);
    // A usable fix near the line is placed on the pass the walk has reached;
    // any other fix keeps the walk where it was last placed, so a moment of
    // poor signal on the way home does not snap it back to the way out.
    let placed = null;
    if(placement && placeLine && assessment.usableForProgress){
      const step = walkProof.placeFix(placement,
        walkProof.passesNear(placeLine, lat, lng, walkProof.NEAR_M));
      placement = step.placement;
      if(step.fix.distanceM <= walkProof.NEAR_M) placed = step.fix;
    }
    const placedAlongM = placement ? walkProof.placedAlongM(placement) : null;
    const routeProgressM = placed
      ? placed.alongM
      : placedAlongM !== null
        ? placedAlongM
        : rejoin
          ? cum[rejoin.segmentIndex] +
            (cum[rejoin.segmentIndex + 1] - cum[rejoin.segmentIndex]) * rejoin.segmentFraction
          : cum[snap.idx];
    if(routeProgressM > furthestRouteM) furthestRouteM = routeProgressM;
    const currentRouteKm = hikeRoutePositionKm({
      routeProgressM, totalMeters, statedKm, outAndBack, furthestRouteM,
      returnMarginM:RETURN_MARGIN_M,
    });
    if(assessment.usableForProgress){
      if(window.DoloPawsHikeDistance){
        distanceTracker = window.DoloPawsHikeDistance.update(
          distanceTracker || window.DoloPawsHikeDistance.create(lastKnownKm),
          {
            lat,
            lng,
            timestamp:fixTimestamp,
            accuracyM:accuracy,
            routePositionM:routeProgressM,
            nearRoute:routeDistanceM <= 60,
            usable:true,
          },
          { totalRouteM:totalMeters, loop:isLoop }
        );
        lastKnownKm = distanceTracker.distanceM / 1000;
      }
      lastValidFixAt = fixTimestamp;
      markCoverage(routeProgressM, placed ? placed.distanceM : routeDistanceM);
      if(!recordingStart) recordingStart = [lat, lng];
      if(walkProof && walkProof.reachedFinish({
        coverage,
        shape: walkShape,
        toStartM: metersBetween(lat, lng, recordingStart[0], recordingStart[1]),
        toEndM: metersBetween(lat, lng, trail.path[trail.path.length - 1][0], trail.path[trail.path.length - 1][1]),
        furthestShare: furthestRouteM / totalMeters,
      })){
        // Back at the end of a proven walk: finish it for the walker, after
        // this fix's progress is stored.
        setTimeout(() => { if(active) finishHike(); }, 0);
      }
      persistProgress(
        lastKnownKm,
        snap.idx,
        accuracy,
        fixTimestamp
      );
    }

    // Far from the trail entirely (driving there, wrong valley…)
    if(assessment.farFromRoute){
      setRoutine(false);
      panel.innerHTML = window.t('hike.far', {
        d: (routeDistanceM / 1000).toFixed(1),
      }) + `<br><span style="font-weight:400;opacity:.85;">${
        window.t('hike.gpsLine', {
          accuracy: Math.round(accuracy),
          distance: Math.round(routeDistanceM),
          time: new Date(lastValidFixAt || fixTimestamp).toLocaleTimeString(),
        })
      }</span>` + offlineNote();
      banner.style.display = 'none';
      announcedOffRoute = false;
      manualRejoinActive = false;
      hideRejoinGuidance();
      offRouteStreak = assessment.nextOffRouteStreak;
      offRouteSince = assessment.nextOffRouteSince;
      return;
    }

    offRouteStreak = assessment.nextOffRouteStreak;
    offRouteSince = assessment.nextOffRouteSince;
    const rejoinAvailable = !rejoinBtn.disabled;
    if(!rejoinAvailable) manualRejoinActive = false;
    if(manualRejoinActive){
      renderManualRejoin();
    }else if(assessment.offRouteState === 'confirmed'){
      banner.textContent = window.t('hike.offRouteDistance', {
        distance:Math.round(routeDistanceM),
      });
      banner.style.display = 'block';
      if(!announcedOffRoute){
        urgentAnnouncer.textContent = banner.textContent;
        announcedOffRoute = true;
      }
    }else{
      banner.style.display = 'none';
      announcedOffRoute = false;
      hideRejoinGuidance();
    }

    // Progress readout
    const displayKm = lastKnownKm;
    const parts = [window.t('hike.walked', {distance:displayKm.toFixed(1)})];
    const water = isLoop ? null : nextAhead(trail.waterSources, currentRouteKm, 'label');
    if (water) parts.push(window.t('hike.waterIn', {d: water.ahead.toFixed(1)}));
    const hut = isLoop ? null : nextAhead(trail.rifugi, currentRouteKm, 'name');
    if (hut) parts.push(window.t('hike.hutIn', {name: hut.label, d: hut.ahead.toFixed(1)}));
    const decision = isLoop ? null : nextAhead(trail.decisionPoints, currentRouteKm, 'instruction');
    if (decision && decision.ahead < 0.5) parts.push(window.t('hike.ahead', {what: trailWords(decision.label)}));

    // Lead advisories are a range rather than a next-point search, so unlike
    // the readouts above they stay meaningful on a loop.
    const lead = assessment.usableForProgress ? leashZoneFor(currentRouteKm) : null;
    if (lead) {
      const detail = lead.zone.note || lead.zone.label;
      const message = lead.inside
        ? window.t('hike.leadOnNow', {what: detail})
        : window.t('hike.leadOnAhead', {m: Math.round(lead.ahead * 1000), what: detail});
      parts.push(message);
      // Announce each zone once entering and once approaching, so the phone
      // speaks up when it matters without repeating on every fix.
      const key = `${lead.zone.fromKm}-${lead.zone.toKm}-${lead.inside ? 'in' : 'near'}`;
      if (!announcedZones[key]) {
        announcedZones[key] = true;
        urgentAnnouncer.textContent = message;
      }
    }
    const validFixLabel = lastValidFixAt
      ? new Date(lastValidFixAt).toLocaleTimeString()
      : ', ';
    const reliabilityNote = assessment.freshness === 'stale'
      ? window.t('hike.gpsStale')
      : !assessment.reliableForWarning
        ? window.t('hike.gpsWeak')
        : '';
    const onRouteThresholdM = window.DoloPawsGpsPolicy
      ? window.DoloPawsGpsPolicy.THRESHOLDS.onRouteM
      : 40;
    const gpsStatusKey = assessment.offRouteState === 'possible'
      ? 'hike.gpsCheckingRoute'
      : assessment.upperBoundM < onRouteThresholdM
        ? 'hike.gpsOnTrail'
        : 'hike.gpsNearTrail';
    const offline = !navigator.onLine || (Date.now() - lastTileError < 30000);
    setRoutine(!reliabilityNote && !offline && !lead && !(decision && decision.ahead < 0.5));
    renderDock();
    panel.innerHTML = parts.join(' · ')
      + `<br><span style="font-weight:400;opacity:.85;">${window.t(gpsStatusKey, {
        accuracy: Number.isFinite(accuracy) ? Math.round(accuracy) : ', ',
        time: validFixLabel,
      })}${reliabilityNote ? `<br>${reliabilityNote}` : ''}</span>`
      + offlineNote();

    // Drive the elevation-profile cursor from live position, if the page has one.
    if (typeof window._dolopawsElevHighlight === 'function'){
      try { window._dolopawsElevHighlight(Math.min(currentRouteKm, statedKm)); } catch (e) {}
    }

    // Let page chrome (the live recording banner) mirror our progress.
    window.dispatchEvent(new CustomEvent('dolopaws-hike-progress', {
      detail: { km: displayKm, startedAt: hikeStartedAt },
    }));
  }

  function onError(err){
    setRoutine(false);
    if(firstFix) clearDurableSession();
    else persistSessionState('paused');
    if (err.code === 1){ // PERMISSION_DENIED
      panel.innerHTML = window.t('hike.permission');
      stopHike(true);
      panel.style.display = 'block';
    } else if (err.code === 2){ // POSITION_UNAVAILABLE
      panel.innerHTML = window.t('hike.unavailable');
      stopHike(true);
      panel.style.display = 'block';
    } else if (err.code === 3){ // TIMEOUT
      panel.innerHTML = window.t('hike.timeout');
      stopHike(true);
      panel.style.display = 'block';
    } else {
      panel.innerHTML = window.t('hike.waiting');
    }
    announceStatus(panel.textContent);
    if(durableSession) setStartLabel('hike.resume', 'Resume hike');
  }

  // ---- Start / stop ---------------------------------------------------------
  function recordConfirmedHikeStart(){
    if (hikeStartRecorded) return;
    hikeStartRecorded = true;
    // One anonymous count event per trail per device per day. A confirmed
    // GPS fix is required, so permission errors do not count as hikes.
    try {
      const guardKey = `dolopaws-hiked-${trail.id}-${new Date().toISOString().slice(0, 10)}`;
      if (!localStorage.getItem(guardKey) && window.DoloPawsCommunity) {
        window.DoloPawsCommunity.recordHikeStart(trail.id).then(ok => {
          if (ok) localStorage.setItem(guardKey, '1');
        });
      }
    } catch (e) { /* private browsing etc., skip silently */ }
  }

  function startHike(){
    durableSession = null;
    active = true;
    firstFix = true;
    hikeStartRecorded = false;
    hikeStartedAt = Date.now();
    lastKnownKm = 0;
    coverage = walkProof ? walkProof.createCoverage(totalMeters) : null;
    placement = walkProof ? walkProof.createPlacement(null) : null;
    recordingStart = null;
    distanceTracker = window.DoloPawsHikeDistance
      ? window.DoloPawsHikeDistance.create(0)
      : null;
    latestFix = null;
    latestAssessment = null;
    latestRouteDistanceM = null;
    manualRejoinActive = false;
    lastValidFixAt = null;
    offRouteStreak = 0;
    offRouteSince = null;
    resolveLeashZones(trail);
    for(const key of Object.keys(announcedZones)) delete announcedZones[key];
    beginDurableSession();
    updateRejoinControl();
    // A hiker needs a navigation screen, not an article: go fullscreen.
    if (window.DoloPawsMapFS) window.DoloPawsMapFS.enter();
    setStartLabel('hike.end', 'End hike');
    startBtn.style.background = '#9C3A25';
    pauseBtn.hidden = false;
    window.dispatchEvent(new CustomEvent('dolopaws-hike-progress', {
      detail: { km: 0, startedAt: hikeStartedAt },
    }));
    panel.style.display = 'block';
    container.classList.add('hike-status-visible');
    hidePauseSheet();
    setLive(true);
    // One short line while the GPS warms up: the walk ends itself, and the
    // waymarks still lead (the boundary the readiness sheet used to state).
    panel.innerHTML = `${window.t('hike.getting')}<span style="display:block;margin-top:4px;font-weight:500;opacity:.85;">${esc(window.t('hike.autoFinishNote'))}</span>`;
    announceStatus(`${window.t('hike.getting')} ${window.t('hike.autoFinishNote')}`);
    showLiveDot();
    acquireWakeLock();
    watchId = navigator.geolocation.watchPosition(onFix, onError, {
      enableHighAccuracy: true,
      maximumAge: 2000,
      timeout: 20000,
    });
  }

  // SOCIAL-03: one tap starts recording, as in every walking app. The phone
  // asks for location itself, and onError explains a refusal. The readiness
  // sheet repeated what the trail page already shows (offline map, weather,
  // directions, safety guide), so it opens only on a phone with no GPS.
  function requestNewHike(){
    if(!navigator.geolocation && window.DoloPawsReadiness && window.DoloPawsReadiness.open){
      window.DoloPawsReadiness.open(trail, null);
      return;
    }
    startHike();
  }


  // A pause keeps the map full screen, under the Resume / Finish sheet.
  function stopHike(keepPanel, stayFullscreen){
    active = false;
    setLive(false);
    if (!stayFullscreen) hidePauseSheet();
    if (window.DoloPawsMapFS && !stayFullscreen) window.DoloPawsMapFS.exit();
    if (watchId !== null){ navigator.geolocation.clearWatch(watchId); watchId = null; }
    if (wakeLock){ try { wakeLock.release(); } catch (e) {} wakeLock = null; }
    hideLiveDot();
    setStartLabel('hike.start', 'Record this walk');
    startBtn.style.background = 'var(--ink)';
    pauseBtn.hidden = true;
    if (!keepPanel){
      panel.style.display = 'none';
      container.classList.remove('hike-status-visible');
    } else {
      container.classList.add('hike-status-visible');
    }
    banner.style.display = 'none';
    rejoinBtn.hidden = true;
    manualRejoinActive = false;
    hideRejoinGuidance();
  }

  function resumeHike(){
    if(!durableSession) return;
    active = true;
    const progress = durableSession.lastProgress;
    firstFix = !progress;
    hikeStartRecorded = !!progress;
    hikeStartedAt = durableSession.startedAt;
    lastKnownKm = progress ? progress.km : 0;
    // The stretches already walked before the app closed still count.
    coverage = walkProof
      ? walkProof.loadCoverage(durableSession.sessionId) || walkProof.createCoverage(totalMeters)
      : null;
    // Pick the walk up where it was last placed on the line.
    placement = walkProof ? walkProof.createPlacement(coverage && coverage.lastAlongM) : null;
    recordingStart = progress ? trail.path[0] : null;
    distanceTracker = window.DoloPawsHikeDistance
      ? window.DoloPawsHikeDistance.create(lastKnownKm)
      : null;
    latestFix = null;
    latestAssessment = null;
    latestRouteDistanceM = null;
    manualRejoinActive = false;
    lastIdx = progress ? progress.pathIndex : 0;
    // A walk resumed on the way back has already been to the far end. Without
    // this the readout would call the return leg outbound until the walker got
    // 150 m past wherever the app happened to restart.
    furthestRouteM = progress && cum[lastIdx] !== undefined ? cum[lastIdx] : 0;
    lastValidFixAt = progress ? progress.recordedAt : null;
    offRouteStreak = 0;
    offRouteSince = null;
    // A restored session re-resolves its advisories; it may have been stored
    // before this build existed, or the trail record may have gained one since.
    resolveLeashZones(trail);
    for(const key of Object.keys(announcedZones)) delete announcedZones[key];
    persistSessionState('active');
    updateRejoinControl();
    if(window.DoloPawsMapFS) window.DoloPawsMapFS.enter();
    setStartLabel('hike.end', 'End hike');
    startBtn.style.background = '#9C3A25';
    startBtn.disabled = false;
    pauseBtn.hidden = false;
    panel.style.display = 'block';
    container.classList.add('hike-status-visible');
    hidePauseSheet();
    setLive(true);
    panel.innerHTML = window.t('hike.getting');
    announceStatus(panel.textContent);
    showLiveDot();
    acquireWakeLock();
    window.dispatchEvent(new CustomEvent('dolopaws-hike-progress', {
      detail: { km: lastKnownKm, startedAt: hikeStartedAt },
    }));
    watchId = navigator.geolocation.watchPosition(onFix, onError, {
      enableHighAccuracy: true,
      maximumAge: 2000,
      timeout: 20000,
    });
  }

  function pauseHike(){
    if(!active || !durableSession) return;
    persistSessionState('paused');
    stopHike(true, true);
    setStartLabel('hike.resume', 'Resume hike');
    panel.textContent = window.t('hike.paused');
    announceStatus(panel.textContent);
    showPauseSheet();
  }

  function persistCompletionAndShow(completedAt){
    if(!durableSession || !window.DoloPawsHikeCompletions) return false;
    persistSessionState('completion-pending');
    const result = window.DoloPawsHikeCompletions.save(durableSession, {
      completedAt,
      distanceKm: lastKnownKm,
    });
    if(!result.ok){
      stopHike(true);
      completionRetry = () => persistCompletionAndShow(completedAt);
      startBtn.disabled = false;
      setStartLabel('hike.retryFinish', 'Save completed hike');
      panel.textContent = window.t('hike.completionSaveFailed');
      announceStatus(panel.textContent);
      return false;
    }
    // SOCIAL-01 stage 1: one anonymous tally per completed walk, tagged only
    // with the dog's coarse FCI group. SOCIAL-02: only a hike whose fixes
    // covered the route counts. Fire-and-forget; a finished hike must never
    // depend on it.
    const proof = walkProof
      ? walkProof.assessHike({ coverage, startedAt: hikeStartedAt, completedAt })
      : null;
    if(proof && proof.proof === 'gps' &&
       window.DoloPawsCommunity && typeof window.DoloPawsCommunity.recordTrailWalk === 'function'){
      window.DoloPawsCommunity.recordTrailWalk(trail.id, activeDogGroup(), 'gps');
    }
    completionRetry = null;
    clearDurableSession();
    stopHike(false);
    showCompletionScreen(result.record, proof);
    return true;
  }

  // The active dog's FCI group for the anonymous walk tally, or 'unknown'.
  // breedGroupId comes from breeds-data.js (same trail bundle); guarded so a
  // context without it degrades to 'unknown' rather than throwing.
  function activeDogGroup(){
    return window.DoloPawsWalkedThis ? window.DoloPawsWalkedThis.activeDogGroup() : 'unknown';
  }

  function finishHike(){
    const hadGpsFix = !firstFix;
    if(!hadGpsFix){
      clearDurableSession();
      stopHike(false);
      return;
    }
    persistCompletionAndShow(Date.now());
  }

  // ---- Completion screen: save / discard, photos, share-to-trail flag ------
  // Replaces the old "Hike ended, log this walk →" link with the design's
  // full-screen summary. Saving writes straight into the walk journal store
  // (same schema journal.html reads), carrying { photos, shareToTrail }, // the flag the trail page checks before surfacing a walk's photos.
  function esc(s){
    return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  }
  function fmtClock(sec){
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    const mm = String(m).padStart(2, '0'), ss = String(s).padStart(2, '0');
    return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
  }
  function dogSummary(){
    let name = '', photo = null;
    try {
      const raw = JSON.parse(localStorage.getItem('dolopaws-profile-summary') || 'null');
      const active = raw && Array.isArray(raw.dogs)
        ? raw.dogs.find(dog => dog.id === raw.activeDogId) || raw.dogs[0]
        : null;
      if (active && active.name) name = String(active.name);
      else if (raw && raw.name) name = String(raw.name);
      if (active && typeof active.photo === 'string' && active.photo.startsWith('data:image/')) photo = active.photo;
    } catch (e) {}
    return { name, photo };
  }

  function showCompletionScreen(completion, proof){
    const elapsedSeconds = completion.durationSeconds;
    const elapsedMinutes = Math.max(1, Math.round(elapsedSeconds / 60));
    const dog = dogSummary();
    const dogName = dog.name || tx('Your dog');
    const km = completion.distanceKm;
    // Minutes and seconds per km, as walking apps print it; "18.9 min/km"
    // was too wide for its third of the card on a phone and got clipped.
    const paceSeconds = km > 0.1 ? Math.round(elapsedSeconds / km) : 0;
    const pace = paceSeconds
      ? `${Math.floor(paceSeconds / 60)}:${String(paceSeconds % 60).padStart(2, '0')}<small>/km</small>`
      : '–';
    const photos = [];       // { file, url }
    // As many as a journal walk keeps (JOURNAL-03).
    const maxPhotos = window.DoloPawsJournalPhotos ? window.DoloPawsJournalPhotos.MAX_PHOTOS : 4;
    let cond = 'Comfortable';
    let shareOn = true;
    let outcomeResponse = '';
    let showMore = false;

    const overlay = document.createElement('div');
    overlay.className = 'hk-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'hkTitle');
    overlay.innerHTML = `
      <div class="hk-card">
        <div class="hk-avatar"${dog.photo ? ` style="background-image:url(${dog.photo});"` : ''}>${dog.photo ? '' : (esc(dogName.charAt(0).toUpperCase()) || (window.ORMAIcons ? window.ORMAIcons.print('dog') : ''))}</div>
        <h1 class="hk-title" id="hkTitle">${esc(window.t('hike.completedTitle', {name: dogName}))}</h1>
        <p class="hk-sub">${esc(trailDisplayName(trail))}</p>
        ${proof ? `<p class="hk-proof ${proof.proof ? 'is-proven' : ''}">${esc(proof.proof
          ? window.t('hike.proofGps')
          : proof.reason === 'too-little-of-the-route'
            ? window.t('hike.proofShort', { pct: Math.round(proof.share * 100) })
            : window.t('hike.proofUnconfirmed'))}</p>` : ''}
        <div class="hk-stats">
          <div class="hk-stat"><b>${fmtClock(elapsedSeconds)}</b><span>${esc(window.t('hike.statTime'))}</span></div>
          <div class="hk-stat"><b>${num(km.toFixed(1))} km</b><span>${esc(window.t('hike.statDistance'))}</span></div>
          <div class="hk-stat"><b>${pace}</b><span>${esc(window.t('hike.statPace'))}</span></div>
        </div>
        <div class="hk-block hk-outcome-block">
          <div class="hk-suit-q" id="hkSuitQ">${esc(dog.name
            ? window.t('hike.suitQuestion', { name: dog.name })
            : window.t('hike.suitQuestionYourDog'))}</div>
          <p class="hk-outcome-intro">${esc(window.t('hike.suitPrivate'))}</p>
          <div class="hk-outcome-options" id="hkOutcomeOptions" role="radiogroup" aria-labelledby="hkSuitQ"></div>
          <div class="hk-outcome-followups" id="hkOutcomeFollowups" hidden>
            <label for="hkWaterAccuracy">${esc(tx('Was the listed water information accurate?'))} <span>${esc(tx('(optional)'))}</span></label>
            <select id="hkWaterAccuracy">
              <option value="">${esc(tx('Prefer not to answer'))}</option>
              <option value="accurate">${esc(tx('Yes, it was accurate'))}</option>
              <option value="less_than_listed">${esc(tx('Less water than listed'))}</option>
              <option value="more_than_listed">${esc(tx('More water than listed'))}</option>
              <option value="not_checked">${esc(tx('I did not check'))}</option>
            </select>
            <label for="hkLivestock">${esc(tx('Did you encounter livestock?'))} <span>${esc(tx('(optional)'))}</span></label>
            <select id="hkLivestock">
              <option value="">${esc(tx('Prefer not to answer'))}</option>
              <option value="none">${esc(tx('No livestock at all'))}</option>
              <option value="seen_at_distance">${esc(tx('Seen, but at a distance'))}</option>
              <option value="close_encounter">${esc(tx('Passed close to them'))}</option>
            </select>
            <label for="hkOffLead">${esc(tx('Were dogs off-lead on this route?'))} <span>${esc(tx('(optional)'))}</span></label>
            <select id="hkOffLead">
              <option value="">${esc(tx('Prefer not to answer'))}</option>
              <option value="all_on_lead">${esc(tx('Everyone kept dogs on the lead'))}</option>
              <option value="some_off_lead">${esc(tx('Some dogs were off-lead'))}</option>
              <option value="mostly_off_lead">${esc(tx('Most dogs were off-lead'))}</option>
            </select>
            <label for="hkCrowding">${esc(tx('How busy was it?'))} <span>${esc(tx('(optional)'))}</span></label>
            <select id="hkCrowding">
              <option value="">${esc(tx('Prefer not to answer'))}</option>
              <option value="quiet">${esc(tx('Quiet, room to give space'))}</option>
              <option value="moderate">${esc(tx('Steady foot traffic'))}</option>
              <option value="busy">${esc(tx('Busy throughout'))}</option>
            </select>
            <label for="hkEnjoyment">${esc(tx('Did {name} enjoy it?', { name: dogName }))} <span>${esc(tx('(optional)'))}</span></label>
            <select id="hkEnjoyment">
              <option value="">${esc(tx('Prefer not to answer'))}</option>
              <option value="loved_it">${esc(tx('Loved it'))}</option>
              <option value="fine">${esc(tx('Took it in their stride'))}</option>
              <option value="struggled">${esc(tx('Struggled with it'))}</option>
            </select>
            <label for="hkReactiveFit">${esc(tx('Would you recommend it for a reactive dog?'))} <span>${esc(tx('(optional)'))}</span></label>
            <select id="hkReactiveFit">
              <option value="">${esc(tx('Prefer not to answer'))}</option>
              <option value="yes">${esc(tx('Yes, there is room to pass'))}</option>
              <option value="with_care">${esc(tx('Only with care'))}</option>
              <option value="no">${esc(tx('No, too little space'))}</option>
            </select>
            <label class="hk-outcome-check">
              <input type="checkbox" id="hkMissingRestriction">
              ${esc(tx('A posted restriction was missing from ORMA'))}
            </label>
            <fieldset>
              <legend>${esc(tx('Any material hazard we should account for?'))} <span>${esc(tx('(optional)'))}</span></legend>
              <div class="hk-hazard-options">
                <label><input type="checkbox" value="surface"> ${esc(tx('Surface'))}</label>
                <label><input type="checkbox" value="exposure"> ${esc(tx('Exposure'))}</label>
                <label><input type="checkbox" value="livestock"> ${esc(tx('Livestock'))}</label>
                <label><input type="checkbox" value="heat"> ${esc(tx('Heat'))}</label>
                <label><input type="checkbox" value="access"> ${esc(tx('Access'))}</label>
                <label><input type="checkbox" value="water"> ${esc(tx('Water'))}</label>
              </div>
            </fieldset>
          </div>
          <button type="button" class="hk-outcome-save" id="hkOutcomeSave" hidden>${esc(tx('Save private feedback'))}</button>
          <p class="hk-outcome-status" id="hkOutcomeStatus" role="status" aria-live="polite"></p>
          <button type="button" class="hk-more-toggle" id="hkMoreToggle" aria-expanded="false">${esc(window.t('hike.tellMore'))}</button>
        </div>
        <div class="hk-block hk-more" hidden>
          <div class="hk-label">${esc(window.t('hike.feel'))}</div>
          <div class="hk-seg" id="hkCondSeg" role="radiogroup" aria-label="${esc(window.t('hike.feel'))}"></div>
        </div>
        <div class="hk-block hk-more" hidden>
          <div class="hk-label">${esc(window.t('hike.photos'))}</div>
          <div class="hk-photos" id="hkPhotos"></div>
          <div class="hk-share" id="hkShareRow" hidden>
            <span><b>${esc(window.t('hike.shareTitle'))}</b><small>${esc(window.t('hike.shareSub'))}</small></span>
            <button type="button" class="li-switch on" id="hkShareToggle" role="switch" aria-checked="true" aria-label="${esc(window.t('hike.shareTitle'))}"><span class="knob"></span></button>
          </div>
        </div>
        <div id="hkDiscardNote" class="hk-discard-note" hidden>
          <p>${esc(window.t('hike.discardConfirm'))}</p>
          <div class="row">
            <button type="button" class="hk-ghost" id="hkKeepBtn" style="flex:1;">${esc(window.t('hike.keep'))}</button>
            <button type="button" class="hk-danger" id="hkDiscardConfirmBtn">${esc(window.t('hike.discard'))}</button>
          </div>
        </div>
        <p class="hk-saved-note" id="hkSavedNote" role="status" hidden>✓ ${esc(window.t('hike.savedAuto'))}</p>
        <div class="hk-actions" id="hkActions">
          <button type="button" class="hk-ghost" id="hkDiscardBtn">${esc(window.t('hike.discard'))}</button>
          <button type="button" class="hk-save" id="hkSaveBtn">${esc(window.t('hike.saveJournal'))}</button>
        </div>
        <button type="button" class="hk-ghost" id="hkGuestLater" style="width:100%;margin-top:8px;" hidden>${esc(window.t('hike.notNow'))}</button>
        <input type="file" accept="image/*" multiple id="hkPhotoInput" hidden>
      </div>`;
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    const q = sel => overlay.querySelector(sel);
    let releaseCompletionFocus = null;

    function renderOutcome(){
      // SOCIAL-04: one question, three answers; the rest waits behind
      // "Tell us more" (the two rarer answers, the detail questions, how it
      // felt and photos).
      const labels = [
        ['appropriate', window.t('hike.suitYes')],
        ['appropriate_with_unexpected_cautions', window.t('hike.suitCare')],
        ['not_appropriate', window.t('hike.suitNo')],
      ].concat(showMore ? [
        ['did_not_complete', tx('We turned back')],
        ['prefer_not_to_answer', tx('Prefer not to answer')],
      ] : []);
      const choices = q('#hkOutcomeOptions');
      choices.innerHTML = '';
      labels.forEach(([value, label]) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = label;
        button.className = value === outcomeResponse ? 'on' : '';
        button.dataset.radioValue = value;
        button.setAttribute('role', 'radio');
        button.setAttribute('aria-checked', String(value === outcomeResponse));
        button.addEventListener('click', () => {
          outcomeResponse = value;
          renderOutcome();
          const selected = choices.querySelector('[data-radio-value="' + value + '"]');
          if(selected) selected.focus();
        });
        choices.appendChild(button);
      });
      if(window.DoloPawsA11y){
        window.DoloPawsA11y.wireRadioGroup(choices, target => {
          outcomeResponse = target.dataset.radioValue;
          renderOutcome();
          return choices.querySelector('[data-radio-value="' + outcomeResponse + '"]');
        });
      }
      q('#hkOutcomeFollowups').hidden =
        !showMore || !outcomeResponse || outcomeResponse === 'prefer_not_to_answer';
      q('#hkOutcomeSave').hidden = !outcomeResponse;
    }

    q('#hkMoreToggle').addEventListener('click', () => {
      showMore = true;
      q('#hkMoreToggle').hidden = true;
      q('#hkMoreToggle').setAttribute('aria-expanded', 'true');
      overlay.querySelectorAll('.hk-more').forEach(block => { block.hidden = false; });
      renderOutcome();
    });

    q('#hkOutcomeSave').addEventListener('click', async () => {
      const saveButton = q('#hkOutcomeSave');
      const status = q('#hkOutcomeStatus');
      const user = window.DoloPawsAuth && window.DoloPawsAuth.currentUser;
      if(!user){
        status.textContent = tx('Log in before saving this private response.');
        if(window.DoloPawsAuthUI) window.DoloPawsAuthUI.openLogin();
        return;
      }
      if(!window.DoloPawsPostHikeOutcomes){
        status.textContent = tx('Private feedback is unavailable. Your completed hike is still saved.');
        return;
      }
      saveButton.disabled = true;
      status.textContent = tx('Saving privately on this device…');
      let offlinePackageUsed = false;
      if(window.DoloPawsOffline && window.DoloPawsOffline.inspectPackage){
        try{
          const inspection = await window.DoloPawsOffline.inspectPackage(trail.id);
          offlinePackageUsed = !!inspection.usable;
        }catch(error){}
      }
      const hazards = Array.from(
        overlay.querySelectorAll('.hk-hazard-options input:checked')
      ).map(input => input.value);
      const result = window.DoloPawsPostHikeOutcomes.save(completion, {
        response:outcomeResponse,
        waterAccuracy:q('#hkWaterAccuracy').value || null,
        // Empty stays null: an unanswered question is a gap in the evidence,
        // not a quiet claim that the pleasant answer applies.
        livestockEncountered:q('#hkLivestock').value || null,
        offLeadObserved:q('#hkOffLead').value || null,
        crowding:q('#hkCrowding').value || null,
        dogEnjoyment:q('#hkEnjoyment').value || null,
        reactiveDogFit:q('#hkReactiveFit').value || null,
        missingRestriction:q('#hkMissingRestriction').checked ? true : null,
        hazards,
        offlinePackageUsed,
      }, user.uid);
      if(!result.ok){
        status.textContent = tx('The response could not be saved. Try again before closing this screen.');
        saveButton.disabled = false;
        return;
      }
      overlay.querySelectorAll(
        '#hkOutcomeOptions button,#hkOutcomeFollowups input,#hkOutcomeFollowups select'
      ).forEach(control => { control.disabled = true; });
      status.textContent = navigator.onLine
        ? tx('Saved privately · syncing…')
        : tx('Saved privately · pending sync until you reconnect.');
      const sync = await window.DoloPawsPostHikeOutcomes.syncBrowser();
      status.textContent = sync.ok && sync.pending === 0
        ? tx('Saved privately · synced to your account.')
        : tx('Saved privately · pending sync until you reconnect.');
      saveButton.textContent = tx('Feedback saved');
    });

    function renderCond(){
      const seg = q('#hkCondSeg');
      seg.innerHTML = '';
      ['Comfortable', 'Warm', 'Hot'].forEach(c => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = window.t ? window.t('journal.condition.' + c.toLowerCase()) : c;
        b.className = c === cond ? 'on' : '';
        b.dataset.radioValue = c;
        b.setAttribute('role', 'radio');
        b.setAttribute('aria-checked', String(c === cond));
        b.addEventListener('click', () => {
          cond = c;
          renderCond();
          const selected = seg.querySelector('[data-radio-value="' + c + '"]');
          if(selected) selected.focus();
        });
        seg.appendChild(b);
      });
      if(window.DoloPawsA11y){
        window.DoloPawsA11y.wireRadioGroup(seg, target => {
          cond = target.dataset.radioValue;
          renderCond();
          return seg.querySelector('[data-radio-value="' + cond + '"]');
        });
      }
    }

    function renderPhotos(){
      const grid = q('#hkPhotos');
      grid.innerHTML = '';
      photos.forEach((p, i) => {
        const cell = document.createElement('div');
        cell.className = 'hk-photo';
        cell.style.backgroundImage = `url(${p.url})`;
        const rm = document.createElement('button');
        rm.type = 'button';
        rm.textContent = '×';
        rm.setAttribute('aria-label', window.t('hike.removePhoto'));
        rm.addEventListener('click', () => {
          URL.revokeObjectURL(p.url);
          photos.splice(i, 1);
          renderPhotos();
        });
        cell.appendChild(rm);
        grid.appendChild(cell);
      });
      if (photos.length < maxPhotos){
        const add = document.createElement('button');
        add.type = 'button';
        add.className = 'hk-add';
        add.textContent = '+';
        add.setAttribute('aria-label', window.t('hike.addPhoto'));
        add.addEventListener('click', () => q('#hkPhotoInput').click());
        grid.appendChild(add);
      }
      q('#hkShareRow').hidden = photos.length === 0;
    }

    q('#hkPhotoInput').addEventListener('change', (e) => {
      Array.from(e.target.files || []).slice(0, maxPhotos - photos.length).forEach(file => {
        if (!/^image\//.test(file.type)) return;
        photos.push({ file, url: URL.createObjectURL(file) });
      });
      e.target.value = '';
      renderPhotos();
    });

    const shareToggle = q('#hkShareToggle');
    shareToggle.addEventListener('click', () => {
      shareOn = !shareOn;
      shareToggle.classList.toggle('on', shareOn);
      shareToggle.setAttribute('aria-checked', String(shareOn));
    });

    function closeOverlay(){
      photos.forEach(p => URL.revokeObjectURL(p.url));
      overlay.remove();
      document.body.style.overflow = '';
      if(releaseCompletionFocus){ releaseCompletionFocus(); releaseCompletionFocus = null; }
    }

    q('#hkGuestLater').addEventListener('click', closeOverlay);
    q('#hkDiscardBtn').addEventListener('click', () => {
      q('#hkDiscardNote').hidden = false;
      q('#hkActions').hidden = true;
      q('#hkKeepBtn').focus();
    });
    q('#hkKeepBtn').addEventListener('click', () => {
      q('#hkDiscardNote').hidden = true;
      q('#hkActions').hidden = false;
      q('#hkDiscardBtn').focus();
    });
    q('#hkDiscardConfirmBtn').addEventListener('click', () => {
      // Discarding takes back the walk that was saved when it ended.
      if(savedEntryId) removeJournalEntry(savedEntryId);
      if(window.DoloPawsHikeCompletions){
        window.DoloPawsHikeCompletions.markFollowUp(
          completion.completionId,
          'discarded'
        );
      }
      closeOverlay();
    });

    q('#hkSaveBtn').addEventListener('click', () => {
      const user = window.DoloPawsAuth && window.DoloPawsAuth.currentUser;
      if (!user){
        // A guest's walk is already kept on this phone (below). The account
        // is offered now; signing up moves the walk into the journal, which
        // opens on it. Photos can't follow a guest walk.
        const next = savedEntryId ? `journal.html?saved=${encodeURIComponent(savedEntryId)}` : 'journal.html';
        if(window.DoloPawsAuthUI && window.DoloPawsAuthUI.openSignup){
          closeOverlay();
          window.DoloPawsAuthUI.openSignup({ next });
        } else {
          window.location.href = `/?view=signup&next=${encodeURIComponent(next)}`;
        }
        return;
      }
      // Already saved when the walk ended; Done keeps what was chosen here
      // since (how it felt, the photos, sharing them) and opens the journal
      // on this walk, which asks for a photo and who came along.
      const id = savedEntryId || saveWalkNow(user);
      const saveBtn = q('#hkSaveBtn');
      saveBtn.disabled = true;
      // The photos picked here go into this browser's photo store under the
      // walk; the journal sends them to the account. Only the ones kept are
      // listed, so a photo that could not be read is not promised.
      keepPhotos(user, id).then(photoIds => {
        if(id){
          const entry = buildJournalEntry(id, Date.now());
          if(photoIds.length) entry.photoIds = photoIds;
          entry.photos = photoIds.length;
          entry.shareToTrail = photoIds.length > 0 && shareOn;
          writeJournalEntry(user, entry);
        }
        closeOverlay();
        window.location.href = id ? `journal.html?saved=${encodeURIComponent(id)}` : 'journal.html';
      });
    });

    function keepPhotos(user, entryId){
      const journalPhotos = window.DoloPawsJournalPhotos;
      if(!journalPhotos || !entryId || !photos.length) return Promise.resolve([]);
      const store = journalPhotos.createLocalStore();
      const kept = [];
      // One at a time: full-size phone photos are heavy to decode together.
      return photos.slice(0, maxPhotos).reduce((chain, photo) => chain.then(() =>
        journalPhotos.downscale(photo.file).then(blob => {
          if(!blob) return;
          const photoId = journalPhotos.newPhotoId(Date.now());
          return store.add(user.uid, entryId, photoId, blob).then(() => { kept.push(photoId); });
        }).catch(() => {})
      ), Promise.resolve()).then(() => kept);
    }

    // ---- Saved the moment the walk ends ----------------------------------
    // A walk used to reach the journal only if "Save to journal" was pressed
    // on this screen; closing the tab lost it. Now a signed-in walk is written
    // as soon as this screen opens, and Discard is what takes it back.
    let savedEntryId = null;
    const startedAt = new Date().toISOString();
    // A guest's walks sit under the guest key the walk recorder uses; the
    // journal moves them into the account at the next log in.
    const GUEST_ID = (window.DoloPawsJournalStore && window.DoloPawsJournalStore.GUEST_ID) || 'guest';
    function journalKey(user){ return `dolopaws-journal-${user ? user.uid : GUEST_ID}`; }
    function buildJournalEntry(id, savedAt){
      return {
        // A unique id per walk: journal entries now sync to the account, where
        // two devices sharing an id would mean one walk overwriting the other.
        id,
        updatedAt: savedAt,
        date: startedAt,
        trailId: trail.id,
        trail: trail.name,
        region: trail.valley || trail.area || '',
        dist: km > 0.1 ? km.toFixed(1) : '',
        dur: String(elapsedMinutes),
        cond,
        rating: null,
        note: '',
        photos: photos.length,
        shareToTrail: photos.length > 0 && shareOn,
        // SOCIAL-05: a walk the GPS proved earns a passport stamp. The mark
        // is only ever written here, from the same check that counts it.
        ...(proof && proof.proof === 'gps' ? { proof: 'gps' } : {}),
      };
    }
    function writeJournalEntry(user, entry){
      try {
        const key = journalKey(user);
        const entries = JSON.parse(localStorage.getItem(key) || '[]')
          .filter(item => item && item.id !== entry.id);
        const previous = JSON.parse(localStorage.getItem(key) || '[]').find(item => item && item.id === entry.id);
        // Keep anything the journal added since (a photo, who came along).
        entries.unshift(previous ? { ...previous, ...entry } : entry);
        entries.sort((a, b) => new Date(b.date) - new Date(a.date));
        localStorage.setItem(key, JSON.stringify(entries));
        return true;
      } catch (e) { return false; /* storage full/blocked */ }
    }
    function removeJournalEntry(id){
      const user = window.DoloPawsAuth && window.DoloPawsAuth.currentUser;
      try {
        const key = journalKey(user);
        const entries = JSON.parse(localStorage.getItem(key) || '[]').filter(item => item && item.id !== id);
        localStorage.setItem(key, JSON.stringify(entries));
      } catch (e) { /* nothing to take back */ }
    }
    function saveWalkNow(user){
      const journalStore = window.DoloPawsJournalStore;
      const savedAt = Date.now();
      const id = journalStore ? journalStore.newId(savedAt) : ('w' + savedAt);
      if(!writeJournalEntry(user, buildJournalEntry(id, savedAt))) return null;
      if(window.DoloPawsHikeCompletions && typeof window.DoloPawsHikeCompletions.markFollowUp === 'function'){
        window.DoloPawsHikeCompletions.markFollowUp(completion.completionId, 'journal-saved');
      }
      return id;
    }
    {
      const user = window.DoloPawsAuth && window.DoloPawsAuth.currentUser;
      savedEntryId = saveWalkNow(user);
      if(savedEntryId){
        q('#hkSavedNote').hidden = false;
        if(user){
          q('#hkSaveBtn').textContent = window.t('hike.done');
        } else {
          // Kept on this phone; the button offers the account that keeps it.
          q('#hkSavedNote').textContent = '✓ ' + window.t('hike.savedOnPhone');
          q('#hkSaveBtn').textContent = window.t('hike.createAccount');
          q('#hkGuestLater').hidden = false;
        }
      }
    }

    // The iPhone app ends every walk on one short "Walk finished" screen,
    // drawn on the journal page by app-walk-done.js, which asks this screen's
    // question and keeps its detail questions behind "More about the walk".
    // The walk is already saved; the completion id lets that screen record
    // the private answer against this hike.
    if(savedEntryId && document.documentElement.classList.contains('orma-app')){
      closeOverlay();
      window.location.href = `journal.html?saved=${encodeURIComponent(savedEntryId)}&completion=${encodeURIComponent(completion.completionId)}`;
      return;
    }
    renderCond();
    renderPhotos();
    renderOutcome();
    if(window.DoloPawsA11y){
      releaseCompletionFocus = window.DoloPawsA11y.openDialog(overlay, {
        initialFocus:'#hkOutcomeOptions [role="radio"]',
        closeOnEscape:false,
      });
    }else{
      const firstBtn = q('#hkOutcomeOptions [role="radio"]') || q('#hkSaveBtn');
      if(firstBtn) firstBtn.focus();
    }
  }

  function recoveryActions(includeResume, otherTrailId, showDownloads){
    const actions = document.createElement('span');
    actions.style.cssText = 'display:flex;justify-content:center;gap:8px;margin-top:8px;flex-wrap:wrap;';
    if(includeResume){
      const resume = document.createElement('button');
      resume.type = 'button';
      resume.textContent = window.t('hike.resume');
      resume.addEventListener('click', resumeHike);
      actions.appendChild(resume);
    }
    if(otherTrailId){
      const open = document.createElement('a');
      open.href = `${window.DoloPawsRegionalData && window.DoloPawsRegionalData.trailHref ? window.DoloPawsRegionalData.trailHref(otherTrailId) : `trail.html?id=${encodeURIComponent((window.DoloPawsRegionalData && window.DoloPawsRegionalData.slugFor ? window.DoloPawsRegionalData.slugFor(otherTrailId) : (otherTrailId)))}`}`;
      open.textContent = window.t('hike.openTrail');
      open.style.cssText = 'color:#fff;padding:6px 8px;font-weight:800;';
      actions.appendChild(open);
    }
    if(showDownloads){
      const downloads = document.createElement('a');
      downloads.href = 'downloads.html';
      downloads.textContent = window.t('hike.openDownloads');
      downloads.style.cssText = 'color:#fff;padding:6px 8px;font-weight:800;';
      actions.appendChild(downloads);
    }
    const discard = document.createElement('button');
    discard.type = 'button';
    discard.textContent = window.t('hike.discard');
    discard.style.background = '#9C3A25';
    discard.addEventListener('click', () => {
      clearDurableSession();
      panel.style.display = 'none';
      container.classList.remove('hike-status-visible');
      startBtn.disabled = false;
      setStartLabel('hike.start', 'Record this walk');
    });
    actions.appendChild(discard);
    panel.appendChild(actions);
  }

  async function checkForRecovery(){
    if(!window.DoloPawsHikeSession || active) return;
    const user = window.DoloPawsAuth && window.DoloPawsAuth.currentUser;
    let packageAvailable = true;
    if(!navigator.onLine){
      packageAvailable = false;
      if(window.DoloPawsOffline && window.DoloPawsOffline.inspectPackage){
        try {
          const inspection = await window.DoloPawsOffline.inspectPackage(trail.id);
          packageAvailable = !!inspection.usable;
        } catch (error) {}
      }
    }
    const recovery = window.DoloPawsHikeSession.recoveryState({
      trailId: trail.id,
      ownerId: user && user.uid || null,
      packageAvailable,
    });
    if(recovery.status === 'empty' || recovery.status === 'unavailable' ||
       recovery.status === 'owner-mismatch'){
      if(recovery.status === 'owner-mismatch'){
        durableSession = null;
        panel.style.display = 'none';
        container.classList.remove('hike-status-visible');
        startBtn.disabled = false;
        setStartLabel('hike.start', 'Record this walk');
      }
      return;
    }

    panel.style.display = 'block';
    container.classList.add('hike-status-visible');
    if(recovery.status === 'ready'){
      durableSession = recovery.session;
      if(durableSession.state === 'completion-pending'){
        completionRetry = () => persistCompletionAndShow(durableSession.updatedAt);
        startBtn.disabled = false;
        setStartLabel('hike.retryFinish', 'Save completed hike');
        panel.textContent = window.t('hike.completionPending');
        announceStatus(panel.textContent);
        recoveryActions(false);
        return;
      }
      const progress = durableSession.lastProgress;
      panel.innerHTML = `<strong>${window.t('hike.restoreTitle')}</strong><br>${
        window.t('hike.restoreBody', {
          time: new Date(durableSession.startedAt).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
          km: progress ? progress.km.toFixed(1) : '0.0',
        })
      }`;
      announceStatus(panel.textContent);
      setStartLabel('hike.resume', 'Resume hike');
      recoveryActions(true);
      return;
    }
    startBtn.disabled = true;
    if(recovery.status === 'other-trail'){
      panel.textContent = window.t('hike.otherTrail');
      announceStatus(panel.textContent);
      recoveryActions(false, recovery.session && recovery.session.trailId);
    }else if(recovery.status === 'missing-package'){
      panel.textContent = window.t('hike.missingPackage');
      announceStatus(panel.textContent);
      recoveryActions(false, null, true);
    }else{
      panel.textContent = recovery.status === 'expired'
        ? window.t('hike.expired')
        : window.t('hike.corrupt');
      announceStatus(panel.textContent);
      recoveryActions(false);
    }
  }

  startBtn.addEventListener('click', () => {
    if(active) finishHike();
    else if(completionRetry) completionRetry();
    else if(durableSession) resumeHike();
    // The website does not record (owner, 16 Dec 2026): the button says
    // where recording lives. Only the app goes on to start a walk.
    else if(window.ORMADeviceHandoff&&window.ORMADeviceHandoff.shouldHandoff()) window.ORMADeviceHandoff.open();
    else requestNewHike();
  });
  pauseBtn.addEventListener('click', pauseHike);

  if(window.DoloPawsAuth) checkForRecovery();
  else window.addEventListener('dolopaws-auth-ready', checkForRecovery, { once: true });
  window.addEventListener('dolopaws-auth-changed', checkForRecovery);

  // Lets the QR/deep-link boot path replace its loading message as soon as
  // the hike controls exist, before the readiness sheet opens.
  window.dispatchEvent(new CustomEvent('dolopaws-hike-mode-ready', {
    detail: { trailId: trail.id },
  }));

  // Deep link from the journal's "Track it live instead →": start recording
  // straight away (the browser still gates this behind its location prompt).
  if (new URLSearchParams(window.location.search).get('hike') === '1'){
    setTimeout(async () => {
      if(window.ORMADeviceHandoff&&window.ORMADeviceHandoff.shouldHandoff()){
        window.ORMADeviceHandoff.open();
        return;
      }
      await checkForRecovery();
      const loaded = window.DoloPawsHikeSession && window.DoloPawsHikeSession.load();
      if(!active && !durableSession && (!loaded || loaded.status === 'empty')) requestNewHike();
    }, 400);
  }

  return { attachMap };
}
