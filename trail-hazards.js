(function(){
  'use strict';

  // Script-written wording goes through i18n.js; the English sentence is its own key.
  function tx(text, vars){
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
  }

  function trailIdentity(){
    const queryId = new URLSearchParams(location.search).get('id');
    const cta = document.querySelector('a[href*="trail.html?id="]');
    const linked = cta ? new URL(cta.href, location.href).searchParams.get('id') : null;
    const slug = location.pathname.split('/').pop().replace(/\.html$/, '');
    return { id:queryId || linked, slug };
  }

  function severityRank(value){ return { extreme:3, severe:2, moderate:1 }[value] || 0; }

  // A warning past its own stated expiry is not shown, whatever the snapshot
  // says: the snapshot is published on a cadence, and a missed refresh should
  // degrade to no warning, never to yesterday's. An unreadable expiry keeps
  // the warning, because a parsing quirk is not evidence of safety.
  function isCurrent(item, now){
    if(!item || !item.expiresAt) return true;
    const expires = Date.parse(item.expiresAt);
    return Number.isNaN(expires) || expires > now;
  }

  function escapeHtml(value){
    return String(value == null ? '' : value).replace(/[&<>"']/g, character => ({
      '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
    })[character]);
  }

  function installStyles(){
    if(document.getElementById('ormaHazardStyles')) return;
    const style = document.createElement('style');
    style.id = 'ormaHazardStyles';
    style.textContent = `
      .orma-hazard-stack{display:grid;gap:6px;margin:12px 0 18px}
      .map-hazard-report-btn{position:absolute;right:14px;bottom:14px;z-index:9;display:inline-flex;align-items:center;gap:7px;min-height:40px;padding:9px 14px;border:1px solid rgba(156,58,37,.22);border-radius:11px;background:rgba(255,255,255,.96);color:#8f3827;box-shadow:0 6px 18px rgba(35,53,40,.2);font:800 12px/1.2 Inter,sans-serif;cursor:pointer}
      .map-hazard-report-btn:hover{border-color:#9c3a25;background:#fff}
      .map-hazard-report-btn[aria-busy="true"]{cursor:wait;opacity:.72}
      .orma-hazard-pin,.orma-reported-hazard-pin{width:24px;height:24px;display:grid;place-items:center;border-radius:50%;border:2px solid #fff;background:#b9582e;color:#fff;box-shadow:0 3px 9px rgba(0,0,0,.34);cursor:grab}
      .orma-reported-hazard-pin{width:26px;height:26px;cursor:pointer}
      .orma-hazard-pending,.orma-reported-hazard{display:flex;gap:11px;align-items:flex-start;padding:12px 13px;border:1px solid #ede9dd;border-radius:12px;background:#faf8f1}
      .orma-hazard-pending__icon,.orma-reported-hazard__icon{flex:none;width:28px;height:28px;display:grid;place-items:center;border-radius:8px;background:#f5e4c6;color:#8a5a16}
      .orma-hazard-pending strong,.orma-reported-hazard strong{display:block;margin-bottom:3px;color:#2e4034;font-size:12.5px}
      .orma-hazard-pending p,.orma-reported-hazard p{margin:0;color:#66766b;font-size:11.5px;line-height:1.45}
      .orma-hazard-pending small,.orma-reported-hazard small{display:block;margin-top:4px;color:#8a9689;font-size:10.5px;line-height:1.4}
      .orma-reported-hazard.is-unverified{border-style:dashed}
      .orma-reported-hazard__where{display:block;margin:2px 0 4px;color:#8a3f1f;font-size:11px;font-weight:750}
      .orma-hazard{overflow:hidden;border:1px solid #e3c79f;border-left:4px solid #b9582e;border-radius:9px;background:#fff6e8;color:#352a22}
      .orma-hazard.is-extreme{border-left-color:#91352d;background:#fff0ed}
      .orma-hazard summary{display:grid;grid-template-columns:minmax(0,1fr) 22px;gap:10px;align-items:center;padding:8px 12px;cursor:pointer;list-style:none}
      .orma-hazard summary::-webkit-details-marker{display:none}
      .orma-hazard__summary-copy{display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px;min-width:0}
      .orma-hazard__title{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px;line-height:1.3}
      .orma-hazard[open] .orma-hazard__title{white-space:normal}
      /* One line is the right shape for a stack of collapsed warnings, but on a
         narrow phone it cut the place off: "Thunderstorm warning for Trentino
         Al...". Two lines keep both the hazard and where it applies, and the
         row is still compact. */
      @media (max-width:430px){
        .orma-hazard__title{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
      }
      .orma-hazard__title::first-letter{text-transform:uppercase}
      .orma-hazard__severity{flex:none;padding:2px 7px;border-radius:999px;background:rgba(185,88,46,.14);color:#8f3827;font:800 9.5px/1.3 Inter,sans-serif;letter-spacing:.07em;text-transform:uppercase}
      .orma-hazard.is-extreme .orma-hazard__severity{background:rgba(145,53,45,.16);color:#91352d}
      .orma-hazard__where{flex:1 0 100%;color:#8a3f1f;font-size:11px;font-weight:750}
      .orma-hazard__toggle{display:grid;place-items:center;width:22px;height:22px;border:1px solid rgba(107,98,90,.25);border-radius:50%;color:#6b625a;font:800 14px/1 Inter,sans-serif}
      .orma-hazard__toggle::before{content:"+"}
      .orma-hazard[open] .orma-hazard__toggle::before{content:"−"}
      .orma-hazard__detail{padding:0 12px 10px;border-top:1px solid rgba(107,98,90,.16)}
      .orma-hazard__detail p{margin:8px 0 6px;color:#5f574f;font-size:12px;line-height:1.45}
      .orma-hazard__detail small{display:flex;gap:5px 9px;align-items:baseline;flex-wrap:wrap;color:#6b625a;font-size:11px;line-height:1.4}
      /* The collapsed advisory reuses the .orma-hazard shell (so it inherits the
         light and dark treatments) but is a static strip, not an expandable card. */
      .orma-hazard--advisory .orma-hazard__advisory-head{display:flex;align-items:center;flex-wrap:wrap;gap:5px 8px;padding:9px 12px}
      .orma-hazard--advisory .orma-hazard__advisory-icon{flex:none;font-size:13px;line-height:1}
      .orma-hazard--advisory .orma-hazard__title{white-space:normal;font-weight:750}
      .orma-hazard--advisory .orma-hazard__detail{padding:0 12px 10px}
      .orma-hazard--advisory .orma-hazard__detail p{margin:8px 0 0;display:block}
      .orma-hazard a,.orma-reported-hazard a{color:inherit;font-weight:800}
      @media(max-width:700px){
        .map-hazard-report-btn{right:12px;bottom:60px;min-height:38px;padding:8px 11px}
        .trail-map-box.hike-status-visible .map-hazard-report-btn{bottom:60px}
        .trail-map-box.map-fs .map-hazard-report-btn{right:max(12px,env(safe-area-inset-right));bottom:calc(max(12px,env(safe-area-inset-bottom)) + 48px)}
      }`;
    document.head.appendChild(style);
  }

  // The five things a walker reports, each sent as one of the categories the
  // checking team files reports under. Built when the pop-up opens, so the
  // labels come out in the page's language.
  const hazardTiles = () => [
    ['route-damage','print:rough-ground',tx('Trail damage'),tx('Washout, rockfall, fallen tree, collapsed bridge')],
    ['livestock','print:livestock',tx('Livestock or guardian dogs'),tx('Grazing animals, loose guardian dogs, new fencing')],
    ['water','print:water',tx('Water source dried up'),tx('A fountain, stream or trough no longer running')],
    ['closure','print:plants',tx('Overgrown or blocked'),tx('Vegetation, snow or debris blocking the path')],
    ['other','line:report',tx('Something else'),tx('Anything not covered above')],
  ];
  // Sent in English, because the checking team reads it; shown translated.
  const hazardSeverities = () => [
    ['Minor',tx('Minor')],
    ['Moderate',tx('Moderate')],
    ['Blocks the route',tx('Blocks the route')],
  ];

  let reportController = null;
  let reportedHazards = [];
  let reportedMarkers = [];
  let trailSummary = null;

  function mapContext(){
    const context = window.DoloPawsTrailMapContext;
    return context && context.map && context.trail && Array.isArray(context.trail.path)
      ? context : null;
  }

  function requestMap(){
    if(typeof window.DoloPawsStartTrailMap === 'function'){
      window.DoloPawsStartTrailMap();
      return;
    }
    const loadButton = document.getElementById('mobileMapLoadBtn');
    if(loadButton && typeof loadButton.click === 'function') loadButton.click();
  }

  function showPendingReport(location){
    const mount = document.getElementById('trailHazardsPending');
    if(!mount) return;
    const where = location && window.OrmaHazardLocation
      ? window.OrmaHazardLocation.describeLocation(location) : '';
    mount.innerHTML = `<article class="orma-hazard-pending" data-hazard-pending>
      <span class="orma-hazard-pending__icon" aria-hidden="true">✓</span>
      <div><strong>${tx('Your report is being checked')}</strong>
      <p>${where ? `${escapeHtml(where)}. ` : ''}${tx('ORMA is checking it against independent sources now.')}</p>
      <small>${tx('Only you can see this pending status. Other walkers see the hazard only after vetting.')}</small></div>
    </article>`;
    window.dispatchEvent(new CustomEvent('orma-hazards-changed'));
  }

  // The hazard report is a pop-up over the trail page in two short steps:
  // what it is, then how serious, where and when. "Where" is one of three
  // ways (owner, 4 Dec): the reader's own position, a pin on a small drawing
  // of the route inside the pop-up, or a few words.
  function createReportController(mapButton){
    const popups = window.OrmaPopup;
    if(!popups) return null;

    let handle = null;
    let placed = null;
    // Kept if the reader closes by accident; cleared once the report is sent.
    const freshDraft = () => ({ kind:'', severity:'Moderate', whereMode:'', where:'', seen:'today', seenDate:'', note:'', photos:[] });
    let draft = freshDraft();

    // The route line and the locator, when this page has them. The line
    // arrives with the map, which loads lazily.
    function routeContext(){
      const context = mapContext();
      const locator = window.OrmaHazardLocation;
      return context && locator && context.trail.path.length >= 2
        ? { path:context.trail.path, locator } : null;
    }
    // The page fills its heading in after this script first runs, so the
    // name is read when the pop-up needs it.
    function trailInfo(){
      const context = mapContext();
      if(context && context.trail) return context.trail;
      const heading = document.getElementById('trailName') || document.querySelector('main h1') || document.querySelector('h1');
      const summary = trailSummary || {};
      return { id:summary.id, area:summary.area, name:(heading && heading.textContent.trim()) || summary.name };
    }

    const isoDay = offset => {
      const day = new Date();
      day.setDate(day.getDate() - offset);
      return `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;
    };
    function observedOn(){
      if(draft.seen === 'yesterday') return isoDay(1);
      if(draft.seen === 'earlier') return draft.seenDate || isoDay(2);
      return isoDay(0);
    }

    // ---- the small drawing of the route --------------------------------
    const SKETCH_W = 400, SKETCH_H = 150, SKETCH_PAD = 18;
    let sketch = null;
    function buildSketch(path){
      const points = path.map(pair => ({ lat:Number(pair[0]), lng:Number(pair[1]) }))
        .filter(item => Number.isFinite(item.lat) && Number.isFinite(item.lng));
      if(points.length < 2) return null;
      const lats = points.map(item => item.lat), lngs = points.map(item => item.lng);
      const minLat = Math.min(...lats), maxLat = Math.max(...lats);
      const minLng = Math.min(...lngs), maxLng = Math.max(...lngs);
      const squeeze = Math.max(0.01, Math.cos(((minLat + maxLat) / 2) * Math.PI / 180));
      const spanX = Math.max(1e-9, (maxLng - minLng) * squeeze), spanY = Math.max(1e-9, maxLat - minLat);
      const scale = Math.min((SKETCH_W - (2 * SKETCH_PAD)) / spanX, (SKETCH_H - (2 * SKETCH_PAD)) / spanY);
      const left = (SKETCH_W - (spanX * scale)) / 2, top = (SKETCH_H - (spanY * scale)) / 2;
      const project = item => ({ x:left + ((item.lng - minLng) * squeeze * scale), y:top + ((maxLat - item.lat) * scale) });
      return { points, drawn:points.map(project), project };
    }
    // The point of the route nearest to a place in the drawing.
    function nearestOnSketch(x, y){
      let best = null;
      for(let index = 0; index < sketch.drawn.length - 1; index += 1){
        const a = sketch.drawn[index], b = sketch.drawn[index + 1];
        const dx = b.x - a.x, dy = b.y - a.y;
        const length = (dx * dx) + (dy * dy);
        const along = length > 0 ? Math.max(0, Math.min(1, (((x - a.x) * dx) + ((y - a.y) * dy)) / length)) : 0;
        const px = a.x + (dx * along), py = a.y + (dy * along);
        const distance = ((x - px) ** 2) + ((y - py) ** 2);
        if(!best || distance < best.distance) best = { index, along, distance };
      }
      const start = sketch.points[best.index], end = sketch.points[best.index + 1];
      return { lat:start.lat + ((end.lat - start.lat) * best.along), lng:start.lng + ((end.lng - start.lng) * best.along) };
    }
    // The coordinate a given distance along the route, for the arrow keys.
    function coordinateAtKm(km, context){
      let left = Math.max(0, km) * 1000;
      for(let index = 0; index < sketch.points.length - 1; index += 1){
        const start = sketch.points[index], end = sketch.points[index + 1];
        const length = context.locator.metresBetween(start, end);
        if(left <= length || index === sketch.points.length - 2){
          const along = length > 0 ? Math.min(1, left / length) : 0;
          return { lat:start.lat + ((end.lat - start.lat) * along), lng:start.lng + ((end.lng - start.lng) * along) };
        }
        left -= length;
      }
      return sketch.points[sketch.points.length - 1];
    }

    function setPlaced(coordinate){
      const context = routeContext();
      if(!context) return null;
      const located = context.locator.locateOnRoute(coordinate, context.path);
      if(located && located.onRoute) placed = located;
      return located;
    }

    // What shows under the three "where" choices, and the state of Submit.
    function paintWhere(){
      if(!handle) return;
      const body = handle.body;
      const context = routeContext();
      const chips = body.querySelector('[data-hazard-where-mode]');
      if(!chips) return;
      // Position and pin need the route line; until it is here, words only.
      chips.querySelectorAll('[data-mode="here"],[data-mode="map"]').forEach(chip => { chip.hidden = !context; });
      if(!draft.whereMode) draft.whereMode = context ? 'map' : 'words';
      if(!context && draft.whereMode !== 'words') draft.whereMode = 'words';
      chips.querySelectorAll('[data-mode]').forEach(chip =>
        chip.setAttribute('aria-pressed', String(chip.dataset.mode === draft.whereMode)));
      body.querySelector('[data-hazard-where-words]').hidden = draft.whereMode !== 'words';
      const mapPane = body.querySelector('[data-hazard-where-map]');
      mapPane.hidden = draft.whereMode !== 'map';
      const herePane = body.querySelector('[data-hazard-where-here]');
      herePane.hidden = draft.whereMode !== 'here';

      if(context && draft.whereMode === 'map'){
        if(!sketch) sketch = buildSketch(context.path);
        const svg = mapPane.querySelector('svg');
        if(sketch && !svg.dataset.drawn){
          svg.dataset.drawn = 'true';
          const line = sketch.drawn.map(item => `${item.x.toFixed(1)},${item.y.toFixed(1)}`).join(' ');
          const start = sketch.drawn[0];
          svg.innerHTML = `<polyline points="${line}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
            <polyline points="${line}" fill="none" stroke="#C2542D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="${start.x.toFixed(1)}" cy="${start.y.toFixed(1)}" r="5" fill="#2E4034" stroke="#fff" stroke-width="2"/>
            <g data-hazard-pin display="none"><circle r="11" fill="#9C3A25" stroke="#fff" stroke-width="2.5"/><text y="4.5" text-anchor="middle" fill="#fff" font-family="Inter,sans-serif" font-size="13" font-weight="800">!</text></g>`;
        }
        const pin = svg.querySelector('[data-hazard-pin]');
        if(pin && sketch){
          if(placed){
            const at = sketch.project(placed);
            pin.setAttribute('transform', `translate(${at.x.toFixed(1)} ${at.y.toFixed(1)})`);
            pin.removeAttribute('display');
          } else pin.setAttribute('display', 'none');
        }
        mapPane.querySelector('[data-hazard-where]').textContent = placed
          ? context.locator.describeLocation(placed)
          : tx('Tap the line where you saw it.');
        svg.setAttribute('aria-valuetext', placed ? context.locator.describeLocation(placed) : tx('No pin yet'));
      }

      const submit = handle.foot.querySelector('[data-hazard-submit]');
      const why = handle.foot.querySelector('[data-hazard-why]');
      if(submit){
        const ready = draft.whereMode === 'words' ? !!draft.where.trim() : !!placed;
        submit.disabled = !ready;
        if(why){
          why.hidden = ready;
          why.textContent = draft.whereMode === 'map' ? tx('Tap the line to send.')
            : draft.whereMode === 'here' ? tx('Your position is needed to send.')
            : tx('Say where it is to send.');
        }
      }
    }

    // "Where I am now": the reader's position, if it is on this trail.
    function useMyPosition(){
      const status = handle && handle.body.querySelector('[data-hazard-here-status]');
      if(!status) return;
      placed = null;
      status.classList.remove('is-off');
      const refuse = message => { status.classList.add('is-off'); status.textContent = message; paintWhere(); };
      if(!(navigator.geolocation && typeof navigator.geolocation.getCurrentPosition === 'function')){
        refuse(tx('This device cannot share its position. Pick on the map or describe it instead.'));
        return;
      }
      status.textContent = tx('Finding your position…');
      paintWhere();
      navigator.geolocation.getCurrentPosition(position => {
        if(!handle || draft.whereMode !== 'here') return;
        const located = setPlaced({ lat:position.coords.latitude, lng:position.coords.longitude });
        if(!located){ refuse(tx('Your position could not be matched to this trail.')); return; }
        if(!located.onRoute){
          refuse(located.offRouteM >= 1000
            ? tx('You are about {km} km from this trail. Pick on the map or describe it instead.', { km:Math.round(located.offRouteM / 1000) })
            : tx('You are about {metres} m from this trail. Pick on the map or describe it instead.', { metres:located.offRouteM }));
          return;
        }
        const context = routeContext();
        status.textContent = tx('Using your position: {place}.', { place:context.locator.describeLocation(located) });
        paintWhere();
      }, () => refuse(tx('Your position is not available. Pick on the map or describe it instead.')),
      { enableHighAccuracy:true, timeout:10000, maximumAge:60000 });
    }

    function stepOne(){
      const trail = trailInfo();
      handle.setTitle(tx('Report a hazard'));
      handle.setSub(trail.name ? tx('What did you find on {name}?', { name:trail.name }) : tx('What did you find?'));
      handle.fill(
        `<div class="orma-pop__tiles" data-hazard-choices>${hazardTiles().map(([value, icon, label, detail]) =>
          `<button type="button" class="orma-pop__tile" data-hazard-kind="${value}"><span class="orma-pop__ico" data-orma-icon="${icon}"></span><span><b>${escapeHtml(label)}</b><small>${escapeHtml(detail)}</small></span><span class="orma-pop__go" data-orma-icon="line:next"></span></button>`).join('')}</div>
        <p class="orma-pop__note">${tx('We check every report before other owners see it.')}</p>`,
        ''
      );
      handle.body.querySelector('[data-hazard-choices]').addEventListener('click', event => {
        const choice = event.target.closest('[data-hazard-kind]');
        if(!choice) return;
        draft.kind = choice.dataset.hazardKind;
        stepTwo();
      });
      handle.focus('[data-hazard-kind]');
    }

    function stepTwo(){
      const trail = trailInfo();
      const tile = hazardTiles().find(item => item[0] === draft.kind) || hazardTiles()[4];
      const community = window.DoloPawsCommunity;
      const canPhoto = !!(window.DoloPawsTrailPhotoPrep && community && typeof community.addTrailPhoto === 'function');
      const chip = (attribute, value, label, icon, pressed) =>
        `<button type="button" class="orma-pop__chip" ${attribute}="${value}" aria-pressed="${String(pressed)}">${icon ? `<span data-orma-icon="${icon}"></span>` : ''}${escapeHtml(label)}</button>`;
      handle.setTitle(tx('Report a hazard'));
      handle.setSub(trail.name || '');
      handle.fill(
        `<div class="orma-pop__picked"><span data-orma-icon="${tile[1]}"></span><b>${escapeHtml(tile[2])}</b><button type="button" class="orma-pop__link" data-hazard-change>${tx('Change')}</button></div>
        <div class="orma-pop__q"><span class="orma-pop__lab" id="ormaHazardSeverityLabel">${tx('How serious is it?')}</span>
          <div class="orma-pop__seg" role="group" aria-labelledby="ormaHazardSeverityLabel" data-hazard-severity>${hazardSeverities().map(([value, label]) =>
            `<button type="button" data-value="${value}" aria-pressed="${String(value === draft.severity)}">${escapeHtml(label)}</button>`).join('')}</div></div>
        <div class="orma-pop__q"><span class="orma-pop__lab" id="ormaHazardWhereLabel">${tx('Where on the trail?')}</span>
          <div class="orma-pop__chips" role="group" aria-labelledby="ormaHazardWhereLabel" data-hazard-where-mode>
            ${chip('data-mode', 'here', tx('Where I am now'), 'line:locate', false)}${chip('data-mode', 'map', tx('Pick on the map'), 'line:map-pin', false)}${chip('data-mode', 'words', tx('Describe it'), 'line:edit', false)}
          </div>
          <div data-hazard-where-map hidden>
            <div class="orma-pop__sketch"><svg viewBox="0 0 ${SKETCH_W} ${SKETCH_H}" role="slider" tabindex="0" aria-label="${escapeHtml(tx('Pin along the route. Arrow keys move it.'))}" data-hazard-sketch></svg></div>
            <p class="orma-pop__note"><b data-hazard-where></b> <button type="button" class="orma-pop__link orma-pop__link--inline" data-hazard-skip hidden>${tx('Remove pin')}</button></p>
          </div>
          <div data-hazard-where-here hidden><p class="orma-pop__note" data-hazard-here-status role="status"></p></div>
          <div data-hazard-where-words hidden><input type="text" maxlength="140" aria-labelledby="ormaHazardWhereLabel" data-hazard-where-text placeholder="${escapeHtml(tx('For example: just past the second bridge, km 3'))}"></div></div>
        <div class="orma-pop__q"><span class="orma-pop__lab" id="ormaHazardSeenLabel">${tx('When did you see it?')}</span>
          <div class="orma-pop__chips" role="group" aria-labelledby="ormaHazardSeenLabel" data-hazard-seen>
            ${chip('data-seen', 'today', tx('Today'), '', draft.seen === 'today')}${chip('data-seen', 'yesterday', tx('Yesterday'), '', draft.seen === 'yesterday')}${chip('data-seen', 'earlier', tx('Earlier'), '', draft.seen === 'earlier')}
          </div>
          <input type="date" class="orma-pop__date" aria-labelledby="ormaHazardSeenLabel" data-hazard-date max="${isoDay(0)}" ${draft.seen === 'earlier' ? '' : 'hidden'}></div>
        <div class="orma-pop__q"><label class="orma-pop__lab" for="ormaHazardNote">${tx('Anything else to add?')} <small>${tx('(optional)')}</small></label>
          <textarea id="ormaHazardNote" rows="2" maxlength="400" data-hazard-text placeholder="${escapeHtml(tx('What should the next owner know?'))}"></textarea></div>
        ${canPhoto ? `<div class="orma-pop__q"><div class="orma-pop__drop"><span class="orma-pop__ico" data-orma-icon="line:camera"></span><p>${tx('A photo helps us check it faster.')} <small>${tx('(optional)')}</small></p><button type="button" class="orma-pop__btn orma-pop__btn--small" data-hazard-photo>${tx('Add a photo')}</button><input type="file" accept="image/*" multiple hidden data-hazard-photo-input></div>
          <div class="orma-pop__thumbs" data-hazard-photos></div></div>` : ''}
        <p class="orma-pop__status" data-hazard-status role="alert" hidden></p>`,
        `<button type="button" class="orma-pop__btn orma-pop__btn--primary" data-hazard-submit disabled>${tx('Submit report')}</button><button type="button" class="orma-pop__link" data-pop-close>${tx('Cancel')}</button><span class="orma-pop__why" data-hazard-why></span>`
      );
      const body = handle.body;
      const whereText = body.querySelector('[data-hazard-where-text]');
      const note = body.querySelector('[data-hazard-text]');
      const status = body.querySelector('[data-hazard-status]');
      const submit = handle.foot.querySelector('[data-hazard-submit]');
      const dateField = body.querySelector('[data-hazard-date]');
      const svg = body.querySelector('[data-hazard-sketch]');
      whereText.value = draft.where;
      note.value = draft.note;
      dateField.value = draft.seenDate || isoDay(2);
      function fail(message){ status.textContent = message; status.hidden = false; }

      body.querySelector('[data-hazard-change]').addEventListener('click', stepOne);
      body.querySelector('[data-hazard-severity]').addEventListener('click', event => {
        const button = event.target.closest('[data-value]');
        if(!button) return;
        draft.severity = button.dataset.value;
        body.querySelectorAll('[data-hazard-severity] [data-value]').forEach(item =>
          item.setAttribute('aria-pressed', String(item === button)));
      });
      body.querySelector('[data-hazard-where-mode]').addEventListener('click', event => {
        const button = event.target.closest('[data-mode]');
        if(!button || button.dataset.mode === draft.whereMode) return;
        draft.whereMode = button.dataset.mode;
        // A pin from one way of saying where is not carried into another.
        placed = null;
        paintWhere();
        if(draft.whereMode === 'here') useMyPosition();
        if(draft.whereMode === 'words') whereText.focus();
      });
      whereText.addEventListener('input', () => { draft.where = whereText.value; paintWhere(); });
      body.querySelector('[data-hazard-skip]').addEventListener('click', () => { placed = null; paintWhere(); });

      // A tap or a drag on the drawing puts the pin on the nearest point of
      // the line, so it cannot land off the route.
      let dragging = false;
      const pinFromPointer = event => {
        if(!sketch) return;
        const box = svg.getBoundingClientRect();
        if(!box.width || !box.height) return;
        setPlaced(nearestOnSketch(((event.clientX - box.left) / box.width) * SKETCH_W, ((event.clientY - box.top) / box.height) * SKETCH_H));
        paintWhere();
      };
      svg.addEventListener('pointerdown', event => {
        dragging = true;
        if(svg.setPointerCapture && event.pointerId != null){ try { svg.setPointerCapture(event.pointerId); } catch(error){} }
        pinFromPointer(event);
      });
      svg.addEventListener('pointermove', event => { if(dragging) pinFromPointer(event); });
      ['pointerup', 'pointercancel'].forEach(name => svg.addEventListener(name, () => { dragging = false; }));
      svg.addEventListener('keydown', event => {
        const step = { ArrowRight:0.1, ArrowUp:0.1, ArrowLeft:-0.1, ArrowDown:-0.1 }[event.key];
        const context = routeContext();
        if(!step || !context || !sketch) return;
        event.preventDefault();
        setPlaced(coordinateAtKm((placed ? placed.km : 0) + step, context));
        paintWhere();
      });

      body.querySelector('[data-hazard-seen]').addEventListener('click', event => {
        const button = event.target.closest('[data-seen]');
        if(!button) return;
        draft.seen = button.dataset.seen;
        body.querySelectorAll('[data-hazard-seen] [data-seen]').forEach(item =>
          item.setAttribute('aria-pressed', String(item === button)));
        dateField.hidden = draft.seen !== 'earlier';
        if(draft.seen === 'earlier'){ draft.seenDate = dateField.value; dateField.focus(); }
      });
      dateField.addEventListener('change', () => {
        // Never a day that has not happened yet.
        if(dateField.value > isoDay(0)) dateField.value = isoDay(0);
        draft.seenDate = dateField.value;
      });
      note.addEventListener('input', () => { draft.note = note.value; });

      if(canPhoto){
        const input = body.querySelector('[data-hazard-photo-input]');
        const grid = body.querySelector('[data-hazard-photos]');
        const add = body.querySelector('[data-hazard-photo]');
        const renderPhotos = () => {
          grid.innerHTML = draft.photos.map((photo, index) =>
            `<div class="orma-pop__thumb" style="background-image:url(${escapeHtml(JSON.stringify(photo))})"><button type="button" data-remove="${index}" aria-label="${escapeHtml(tx('Remove photo'))}">×</button></div>`).join('');
          add.textContent = draft.photos.length ? tx('Add another photo') : tx('Add a photo');
          add.hidden = draft.photos.length >= 4;
        };
        add.addEventListener('click', () => input.click());
        input.addEventListener('change', async () => {
          const files = Array.from(input.files).slice(0, 4 - draft.photos.length);
          input.value = '';
          status.hidden = true;
          for(const file of files){
            try {
              draft.photos.push(await window.DoloPawsTrailPhotoPrep.prepare(file));
              renderPhotos();
            } catch(error){
              fail((error && error.message) || tx('This photo could not be prepared.'));
            }
          }
        });
        grid.addEventListener('click', event => {
          const button = event.target.closest('[data-remove]');
          if(!button) return;
          draft.photos.splice(Number(button.dataset.remove), 1);
          renderPhotos();
        });
        renderPhotos();
      }

      submit.addEventListener('click', async () => {
        const service = window.DoloPawsCommunity;
        status.hidden = true;
        if(!service || typeof service.reportTrailHazard !== 'function'){
          fail(tx('Account services are still loading. Please try again.'));
          return;
        }
        submit.disabled = true;
        submit.textContent = tx('Submitting…');
        const words = draft.whereMode === 'words' ? draft.where.trim() : '';
        const text = [`Seriousness: ${draft.severity}`, words, draft.note.trim()].filter(Boolean).join(' · ');
        const submittedLocation = draft.whereMode !== 'words' && placed && placed.onRoute ? placed : null;
        let result = null;
        try {
          result = await service.reportTrailHazard(
            { id:trail.id, name:trail.name, area:trail.area },
            draft.kind,
            text,
            observedOn(),
            submittedLocation,
          );
        } catch(error){ result = null; }
        if(!(result && result.ok)){
          fail(result && result.message ? result.message : tx('Could not send your report, please try again.'));
          submit.textContent = tx('Submit report');
          paintWhere();
          return;
        }
        let photoProblem = '';
        if(canPhoto){
          for(const photo of draft.photos){
            const photoResult = await service.addTrailPhoto(trail.id, photo, 'Photo attached to a pending hazard report');
            if(!photoResult.ok){
              photoProblem = tx('The hazard was submitted, but an attached photo could not be added. {message}', { message:photoResult.message || '' });
              break;
            }
          }
        }
        draft = freshDraft();
        placed = null;
        showPendingReport(submittedLocation);
        if(!handle) return;
        popups.sent(handle, {
          title: tx('Report a hazard'),
          heading: tx('Report sent'),
          text: photoProblem || tx('Thank you. It shows on the trail once we have checked it.'),
          again: tx('Report something else'),
          onAgain: stepOne,
        });
      });
      paintWhere();
      if(draft.whereMode === 'here') useMyPosition();
      handle.focus(draft.whereMode === 'words' ? '[data-hazard-where-text]' : '[data-hazard-severity] [aria-pressed="true"]');
    }

    function open(){
      if(handle) return;
      handle = popups.open({
        className: 'orma-hazard-report',
        returnFocus: mapButton,
        onClose(){
          handle = null;
          placed = null;
        },
      });
      if(draft.kind) stepTwo(); else stepOne();
      // The route line comes with the map, which loads lazily: start it now
      // so the position and the pin can be offered.
      if(!routeContext()) requestMap();
    }

    function close(){
      if(handle) handle.close();
    }

    // The map has arrived while the pop-up is open: offer position and pin.
    function mapReady(){
      if(!handle || !handle.body.querySelector('[data-hazard-where-mode]')) return;
      if(draft.whereMode === 'words' && !draft.where.trim()) draft.whereMode = '';
      paintWhere();
    }

    return { open, close, mapReady };
  }

  function ensureReporter(){
    installStyles();
    const button = document.getElementById('addReportBtn');
    if(button && !button.dataset.ormaHazardBound){
      button.dataset.ormaHazardBound = 'true';
      button.addEventListener('click', () => reporterApi.open());
    }
    if(!reportController) reportController = createReportController(button);
  }

  const reporterApi = {
    open(){
      if(window.DoloPawsAuth && !window.DoloPawsAuth.currentUser){
        if(window.DoloPawsTrailAction) window.DoloPawsTrailAction.request('report');
        return;
      }
      ensureReporter();
      if(reportController) reportController.open();
    },
    close(){ if(reportController) reportController.close(); },
  };
  window.OrmaHazardReporter = reporterApi;

  function expiryLabel(value){
    if(!value) return '';
    const date = new Date(value);
    if(Number.isNaN(date.getTime())) return '';
    return date.toLocaleString(undefined, { dateStyle:'medium', timeStyle:'short' });
  }

  function reportedHazardCard(item){
    const spoken = window.OrmaHazardLocation && window.OrmaHazardLocation.describeLocation(item.at);
    const verification = item.verificationState === 'reported-unverified'
      ? tx('Reported by a hiker · not yet confirmed')
      : tx('Confirmed by ORMA');
    return `<article class="orma-reported-hazard${item.verificationState === 'reported-unverified' ? ' is-unverified' : ''}" data-hazard-item>
      <span class="orma-reported-hazard__icon" aria-hidden="true">!</span>
      <div><strong>${escapeHtml(item.title)}</strong>${spoken ? `<span class="orma-reported-hazard__where">${escapeHtml(spoken)}</span>` : ''}
      <p>${escapeHtml(item.message)}</p><small>${escapeHtml(verification)}${item.expiresAt ? ` · ${escapeHtml(tx('expires {date}', { date:new Date(item.expiresAt).toLocaleDateString((typeof ormaDateLocale === 'function' ? ormaDateLocale() : 'en-GB'), { day:'numeric', month:'short', year:'numeric' }) }))}` : ''}</small></div>
    </article>`;
  }

  // Official area warnings all say the same thing — an official body has flagged
  // the wider area, and it is not a trail-closure notice — so instead of one
  // expandable card each (which grew the weather card and buried the caveat), a
  // single advisory strip names the hazards, the caveat and the expiry, and
  // links out to the source for the specifics.
  function capitalise(value){
    const text = String(value || '').trim();
    return text ? text.charAt(0).toUpperCase() + text.slice(1) : '';
  }
  // Feeds name events differently: Italy by colour ("Yellow Thunderstorm
  // Warning"), France by severity ("Moderate thunderstorm warning"). The
  // advisory lead adds the severity word itself, so both are stripped here
  // or the French form reads "Moderate moderate thunderstorm warning".
  function eventNoun(item){
    const stripped = String(item && item.event || '')
      .replace(/\b(red|orange|yellow|green|amber|minor|moderate|severe|extreme)\b/ig, '')
      .replace(/warnings?/ig, '').trim();
    if(stripped) return stripped.toLowerCase();
    const fromTitle = String(item && item.title || '').match(/^(.*?)\s+warning\b/i);
    return fromTitle ? fromTitle[1].trim().toLowerCase() : 'weather';
  }
  function eventChipLabel(item){
    const noun = eventNoun(item);
    return /thunder/.test(noun) ? tx('Storm') : capitalise(noun);
  }
  function warningArea(item){
    if(item && item.area) return String(item.area).trim();
    const match = String(item && item.title || '').match(/warning\s+for\s+(.+)$/i);
    return match ? match[1].trim() : '';
  }
  // An avalanche level is its own scale (1 to 5, "considerable" is 3), and
  // the feeds' severity words would misread it: level 3 is not "moderate".
  // Each level is a whole phrase, because the Italian words agree with it.
  function isAvalanche(item){ return !!item && item.kind === 'avalanche' && [3, 4, 5].includes(Number(item.dangerLevel)); }
  function avalancheLevel(item){
    switch(Number(item.dangerLevel)){
      case 3: return tx('Avalanche danger 3 of 5, considerable');
      case 4: return tx('Avalanche danger 4 of 5, high');
      default: return tx('Avalanche danger 5 of 5, very high');
    }
  }
  function avalancheLead(item){
    const area = warningArea(item);
    return area ? `${avalancheLevel(item)} · ${area}` : avalancheLevel(item);
  }
  function avalancheAdvice(item){
    const atHeight = {
      3: tx("At this walk's height the avalanche bulletin gives considerable danger (3 of 5)."),
      4: tx("At this walk's height the avalanche bulletin gives high danger (4 of 5)."),
      5: tx("At this walk's height the avalanche bulletin gives very high danger (5 of 5)."),
    }[Number(item.dangerLevel)];
    return `${atHeight} ${tx('Keep to the cleared path, stay away from the foot of steep snowy slopes, and turn back where snow covers the way.')}`;
  }
  function advisoryLead(hazards){
    const worst = hazards[0];
    if(hazards.length === 1 && isAvalanche(worst)) return avalancheLead(worst);
    const severity = String(worst.severity || 'severe').toLowerCase();
    const level = severityWord(severity);
    const areas = [...new Set(hazards.map(warningArea).filter(Boolean))];
    const area = areas.length === 1 ? areas[0] : null;
    if(hazards.length === 1){
      const vars = { severity:capitalise(level), event:eventNoun(worst), area };
      return area ? tx('{severity} {event} warning · {area}', vars) : tx('{severity} {event} warning nearby', vars);
    }
    const vars = { count:hazards.length, severity:level, area };
    return area ? tx('{count} {severity} warnings · {area}', vars) : tx('{count} {severity} warnings nearby', vars);
  }
  // The feed's severity word, said in the page's language; an unrecognised one
  // is shown as the feed wrote it.
  function severityWord(severity){
    switch(severity){
      case 'minor': return tx('minor');
      case 'moderate': return tx('moderate');
      case 'severe': return tx('severe');
      case 'extreme': return tx('extreme');
      default: return severity;
    }
  }
  function latestExpiry(hazards){
    return hazards.map(item => item.expiresAt).filter(Boolean).sort().pop();
  }
  function areaWarningsAdvisory(hazards){
    const worst = hazards[0];
    const card = document.createElement('div');
    card.className = `orma-hazard is-${worst.severity} orma-hazard--advisory`;
    const head = document.createElement('div');
    head.className = 'orma-hazard__advisory-head';
    const icon = document.createElement('span');
    icon.className = 'orma-hazard__advisory-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '!';
    const lead = document.createElement('strong');
    lead.className = 'orma-hazard__title';
    lead.textContent = advisoryLead(hazards);
    head.append(icon, lead);
    // Per-hazard chips earn their place only when several share the line; one
    // warning already names its type in the lead.
    if(hazards.length > 1){
      const seen = new Set();
      hazards.forEach(item => {
        const label = eventChipLabel(item);
        if(seen.has(label)) return;
        seen.add(label);
        const chip = document.createElement('b');
        chip.className = 'orma-hazard__severity';
        chip.textContent = label;
        head.append(chip);
      });
    }
    const detail = document.createElement('div');
    detail.className = 'orma-hazard__detail';
    const avalanche = hazards.find(isAvalanche);
    if(avalanche){
      const advice = document.createElement('p');
      advice.textContent = avalancheAdvice(avalanche);
      detail.append(advice);
    }
    const line = document.createElement('p');
    line.append(document.createTextNode(tx('Wider-area, not a trail closure')));
    const until = expiryLabel(latestExpiry(hazards));
    if(until) line.append(document.createTextNode(` · ${tx('valid until {date}', { date:until })}`));
    line.append(document.createTextNode('. '));
    if(worst.sourceUrl){
      const source = document.createElement('a');
      source.href = worst.sourceUrl;
      source.target = '_blank';
      source.rel = 'noopener';
      source.textContent = worst.sourceLabel
        ? `${tx('Check {source}', { source:worst.sourceLabel })} ↗`
        : `${tx('Check the official source')} ↗`;
      line.append(source);
    } else if(worst.sourceLabel){
      line.append(document.createTextNode(worst.sourceLabel));
    }
    detail.append(line);
    card.append(head, detail);
    return card;
  }

  function renderReportedMarkers(){
    reportedMarkers.forEach(marker => marker.remove());
    reportedMarkers = [];
    const context = mapContext();
    if(!context || typeof maplibregl === 'undefined') return;
    reportedHazards.filter(item => item.at && Number.isFinite(Number(item.at.lat)) && Number.isFinite(Number(item.at.lng)))
      .forEach(item => {
        const element = document.createElement('div');
        element.className = 'orma-reported-hazard-pin';
        element.innerHTML = '<span aria-hidden="true">!</span>';
        const marker = new maplibregl.Marker({ element })
          .setLngLat([Number(item.at.lng), Number(item.at.lat)])
          .setPopup(new maplibregl.Popup({ offset:16 }).setHTML(`<b>${escapeHtml(item.title)}</b><br><small>${escapeHtml(item.verificationState === 'reported-unverified' ? tx('Hiker report · unconfirmed') : tx('Confirmed by ORMA'))}</small>`))
          .addTo(context.map);
        reportedMarkers.push(marker);
      });
  }

  function renderReportedHazards(){
    const mount = document.getElementById('trailPublishedHazards');
    if(mount) mount.innerHTML = reportedHazards.map(item => reportedHazardCard(item)).join('');
    renderReportedMarkers();
    window.dispatchEvent(new CustomEvent('orma-hazards-changed'));
  }

  // trail.html moves the weather card below the map on phones, taking the
  // warnings with it. This one-line pointer under the hero says they exist
  // and jumps to them, opening the card if the reader had collapsed it.
  function renderHazardPointer(hazards){
    const pointer = document.getElementById('ormaHazardPointer');
    if(!pointer || !hazards.length) return;
    pointer.textContent = `${areaWarningsLabel(hazards)} · ${tx('see trail weather')}`;
    pointer.hidden = false;
    pointer.addEventListener('click', event => {
      const card = document.querySelector('.td2-hero-weather');
      if(!card) return;
      event.preventDefault();
      card.classList.remove('is-mobile-collapsed');
      const toggle = card.querySelector('.td2-mobile-card-toggle');
      if(toggle) toggle.setAttribute('aria-expanded', 'true');
      const stack = card.querySelector('.orma-hazard-stack') || card;
      if(typeof stack.scrollIntoView !== 'function') return;
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      stack.scrollIntoView({ behavior:reduced ? 'auto' : 'smooth', block:'center' });
    });
  }

  function areaWarningsLabel(hazards){
    return hazards.length === 1 ? tx('Area warning') : tx('{count} area warnings', { count:hazards.length });
  }

  function renderOfficialHazards(hazards){
    if(!hazards.length) return;
    renderHazardPointer(hazards);
    const stack = document.createElement('section');
    stack.className = 'orma-hazard-stack';
    stack.setAttribute('aria-label', tx('Current area warnings'));
    // No kicker above the advisory: the advisory line already carries the
    // count and the area, so a heading repeating the number reads twice.
    stack.append(areaWarningsAdvisory(hazards));
    // trail.html mounts the stack inside its trail-weather card, beside the
    // forecast the warnings qualify; generated pages anchor after the badge
    // strip. The remaining fallbacks exist so a warning is never dropped.
    const anchor = document.getElementById('ormaHazardMount') || document.querySelector('.sp-badges') || document.querySelector('main h1') || document.querySelector('main');
    if(anchor && anchor.parentNode) anchor.insertAdjacentElement('afterend', stack);
    else if(document.body) document.body.prepend(stack);
  }

  async function load(){
    const identity = trailIdentity();
    if(!identity.id && !identity.slug) return;
    const heading = document.querySelector('main h1');
    trailSummary = {
      id:identity.id || identity.slug,
      name:heading ? heading.textContent.trim() : identity.slug,
      area:(document.querySelector('[data-trail-area]') || {}).textContent || '',
    };
    installStyles();
    ensureReporter();
    window.addEventListener('dolopaws-trail-map-ready', () => {
      ensureReporter();
      if(reportController) reportController.mapReady();
      renderReportedMarkers();
    });
    window.addEventListener('dolopaws-auth-ready', ensureReporter, { once:true });

    const prefix = location.pathname.includes('/trails/') ? '../' : '';
    const response = await fetch(`${prefix}data/dynamic-hazards.json`, { cache:'no-store' });
    if(!response.ok) return;
    const data = await response.json();
    // This script is injected, so it can run before i18n.js has finished
    // writing in the Italian phrases; the warnings then came out in English on
    // Italian pages. Wait for the page to finish loading them.
    if(document.documentElement.lang === 'it' && !window.ORMA_PHRASES_IT && document.readyState !== 'complete'){
      await new Promise(resolve => window.addEventListener('load', resolve, { once:true }));
    }
    const now = Date.now();
    const hazards = (data.hazards || [])
      .filter(item => (item.trailIds || []).includes(identity.id) || (item.trailSlugs || []).includes(identity.slug))
      .filter(item => isCurrent(item, now))
      .sort((a,b) => severityRank(b.severity) - severityRank(a.severity));
    reportedHazards = hazards.filter(item => item.origin === 'community');
    renderReportedHazards();
    const official = hazards.filter(item => item.origin !== 'community');
    renderOfficialHazards(official);
    // An orange or red thunderstorm rules out the day in the score; the rest are
    // zero-cost cautions there, so
    // it stops calling the day low-risk while a storm warning sits above it.
    window.OrmaAreaWarnings = official.map(item => ({
      id:item.id, event:item.event || item.title, title:item.title, severity:item.severity,
      effectiveAt:item.effectiveAt, expiresAt:item.expiresAt, trailIds:item.trailIds || [],
    }));
    window.dispatchEvent(new CustomEvent('orma-area-warnings-ready', { detail:window.OrmaAreaWarnings }));
  }

  load().catch(() => {});
})();
