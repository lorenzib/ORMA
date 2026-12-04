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
      .orma-hazard-placing{position:absolute;top:12px;left:12px;right:12px;z-index:18;display:flex;align-items:center;gap:12px;padding:10px 12px 10px 16px;border-radius:12px;background:#2e4034;color:#fff;font:600 15px/1.35 Inter,sans-serif;box-shadow:0 8px 24px rgba(23,42,28,.3)}
      .orma-hazard-placing .is-off{color:#ffd9c7}
      .orma-hazard-placing button{margin-left:auto;min-height:36px;padding:0 12px;border:1.5px solid rgba(255,255,255,.6);border-radius:10px;background:none;color:#fff;font:600 14px Inter,sans-serif;cursor:pointer;flex:none}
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
  // what it is, then how serious and where. "Where" is a few words, a pin on
  // the route, or both; the pin is placed on the map behind, so the pop-up
  // steps aside while the reader taps the trail line.
  function createReportController(mapButton){
    const popups = window.OrmaPopup;
    if(!popups) return null;

    let handle = null;
    let marker = null;
    let placed = null;
    let placing = false;
    let hint = null;
    // Kept if the reader closes by accident; cleared once the report is sent.
    const draft = { kind:'', severity:'Moderate', where:'', note:'', photos:[] };

    // The map, the route line and the locator, when this page has them.
    function placeContext(){
      const context = mapContext();
      const locator = window.OrmaHazardLocation;
      return context && locator && context.trail.path.length >= 2
        ? { map:context.map, path:context.trail.path, locator } : null;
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

    function removeMarker(){
      if(marker) marker.remove();
      marker = null;
      placed = null;
    }

    function onPlacingKey(event){
      if(event.key === 'Escape') cancelPlacing();
    }

    function stopPlacing(){
      placing = false;
      document.removeEventListener('keydown', onPlacingKey);
      if(hint) hint.remove();
      hint = null;
      const context = placeContext();
      const canvas = context && context.map.getCanvas && context.map.getCanvas();
      if(canvas) canvas.style.cursor = '';
    }

    function cancelPlacing(){
      stopPlacing();
      if(handle){ handle.show('[data-hazard-place]'); paintPlace(); }
    }

    function armMapTap(){
      const context = placeContext();
      if(!placing || !context || !context.map.once) return;
      context.map.once('click', event => {
        if(!placing) return;
        place(event.lngLat);
      });
    }

    function startPlacing(){
      const context = placeContext();
      if(!context || !handle) return;
      placing = true;
      handle.hide();
      const mapBox = document.getElementById('trailMapBox');
      if(mapBox){
        hint = document.createElement('div');
        hint.className = 'orma-hazard-placing';
        hint.setAttribute('role', 'status');
        hint.innerHTML = `<span data-hazard-where>${tx('Tap the trail line where you saw it.')}</span><button type="button" data-hazard-place-cancel>${tx('Cancel')}</button>`;
        hint.querySelector('[data-hazard-place-cancel]').addEventListener('click', cancelPlacing);
        mapBox.appendChild(hint);
        if(mapBox.scrollIntoView) mapBox.scrollIntoView({ block:'center' });
      }
      document.addEventListener('keydown', onPlacingKey);
      const canvas = context.map.getCanvas && context.map.getCanvas();
      if(canvas) canvas.style.cursor = 'crosshair';
      armMapTap();
    }

    function place(coordinate){
      const context = placeContext();
      if(!context || !handle) return;
      const located = context.locator.locateOnRoute(coordinate, context.path);
      if(!located) return;
      if(!located.onRoute){
        const where = hint && hint.querySelector('[data-hazard-where]');
        if(where){
          where.classList.add('is-off');
          where.textContent = tx('That point is about {metres} m from this trail. Tap the trail line instead.', { metres:located.offRouteM });
        }
        armMapTap();
        return;
      }
      placed = located;
      const point = [located.lng, located.lat];
      if(marker) marker.setLngLat(point);
      else {
        const element = document.createElement('div');
        element.className = 'orma-hazard-pin';
        element.innerHTML = '<span aria-hidden="true">!</span>';
        marker = new maplibregl.Marker({ element }).setLngLat(point).addTo(context.map);
      }
      stopPlacing();
      handle.show('[data-hazard-place]');
      paintPlace();
    }

    // The pin line under "Where on the trail?" and the state of Submit.
    function paintPlace(){
      if(!handle) return;
      const where = handle.body.querySelector('[data-hazard-where]');
      const placeButton = handle.body.querySelector('[data-hazard-place]');
      const skip = handle.body.querySelector('[data-hazard-skip]');
      const context = placeContext();
      // The pin is offered once the map behind is ready to take a tap.
      const placeRow = handle.body.querySelector('[data-hazard-place-row]');
      if(placeRow) placeRow.hidden = !context;
      if(where){
        where.textContent = placed && context ? tx('Pin: {place}.', { place:context.locator.describeLocation(placed) }) : '';
        where.hidden = !placed;
      }
      if(placeButton) placeButton.textContent = placed ? tx('Move the pin') : tx('Mark it on the map');
      if(skip) skip.hidden = !placed;
      const submit = handle.foot.querySelector('[data-hazard-submit]');
      const why = handle.foot.querySelector('[data-hazard-why]');
      if(submit){
        submit.disabled = !(draft.where.trim() || placed);
        if(why) why.hidden = !submit.disabled;
      }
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
      handle.setTitle(tx('Report a hazard'));
      handle.setSub(trail.name || '');
      handle.fill(
        `<div class="orma-pop__picked"><span data-orma-icon="${tile[1]}"></span><b>${escapeHtml(tile[2])}</b><button type="button" class="orma-pop__link" data-hazard-change>${tx('Change')}</button></div>
        <div class="orma-pop__q"><span class="orma-pop__lab" id="ormaHazardSeverityLabel">${tx('How serious is it?')}</span>
          <div class="orma-pop__seg" role="group" aria-labelledby="ormaHazardSeverityLabel" data-hazard-severity>${hazardSeverities().map(([value, label]) =>
            `<button type="button" data-value="${value}" aria-pressed="${String(value === draft.severity)}">${escapeHtml(label)}</button>`).join('')}</div></div>
        <div class="orma-pop__q"><label class="orma-pop__lab" for="ormaHazardWhere">${tx('Where on the trail?')}</label>
          <input type="text" id="ormaHazardWhere" maxlength="140" data-hazard-where-text placeholder="${escapeHtml(tx('For example: just past the second bridge, km 3'))}">
          <p class="orma-pop__note" data-hazard-where hidden></p>
          <p class="orma-pop__note" data-hazard-place-row hidden><button type="button" class="orma-pop__link" data-hazard-place>${tx('Mark it on the map')}</button><button type="button" class="orma-pop__link" data-hazard-skip hidden>${tx('Remove pin')}</button></p></div>
        <div class="orma-pop__q"><label class="orma-pop__lab" for="ormaHazardNote">${tx('Anything else to add?')} <small>${tx('Optional')}</small></label>
          <textarea id="ormaHazardNote" rows="2" maxlength="400" data-hazard-text placeholder="${escapeHtml(tx('What should the next owner know?'))}"></textarea></div>
        ${canPhoto ? `<div class="orma-pop__q"><div class="orma-pop__drop"><span class="orma-pop__ico" data-orma-icon="line:camera"></span><p>${tx('A photo helps us check it faster.')} <small>${tx('Optional')}</small></p><button type="button" class="orma-pop__btn orma-pop__btn--small" data-hazard-photo>${tx('Add a photo')}</button><input type="file" accept="image/*" multiple hidden data-hazard-photo-input></div>
          <div class="orma-pop__thumbs" data-hazard-photos></div></div>` : ''}
        <p class="orma-pop__status" data-hazard-status role="alert" hidden></p>`,
        `<button type="button" class="orma-pop__btn orma-pop__btn--primary" data-hazard-submit disabled>${tx('Submit report')}</button><button type="button" class="orma-pop__link" data-pop-close>${tx('Cancel')}</button><span class="orma-pop__why" data-hazard-why>${tx('Say where it is to send.')}</span>`
      );
      const body = handle.body;
      const whereText = body.querySelector('[data-hazard-where-text]');
      const note = body.querySelector('[data-hazard-text]');
      const status = body.querySelector('[data-hazard-status]');
      const submit = handle.foot.querySelector('[data-hazard-submit]');
      whereText.value = draft.where;
      note.value = draft.note;
      function fail(message){ status.textContent = message; status.hidden = false; }

      body.querySelector('[data-hazard-change]').addEventListener('click', stepOne);
      body.querySelector('[data-hazard-severity]').addEventListener('click', event => {
        const button = event.target.closest('[data-value]');
        if(!button) return;
        draft.severity = button.dataset.value;
        body.querySelectorAll('[data-hazard-severity] [data-value]').forEach(item =>
          item.setAttribute('aria-pressed', String(item === button)));
      });
      whereText.addEventListener('input', () => { draft.where = whereText.value; paintPlace(); });
      note.addEventListener('input', () => { draft.note = note.value; });
      body.querySelector('[data-hazard-place]').addEventListener('click', startPlacing);
      body.querySelector('[data-hazard-skip]').addEventListener('click', () => { removeMarker(); paintPlace(); });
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
        const text = [`Seriousness: ${draft.severity}`, draft.where.trim(), draft.note.trim()].filter(Boolean).join(' · ');
        const submittedLocation = placed && placed.onRoute ? placed : null;
        let result = null;
        try {
          result = await service.reportTrailHazard(
            { id:trail.id, name:trail.name, area:trail.area },
            draft.kind,
            text,
            new Date().toISOString().slice(0, 10),
            submittedLocation,
          );
        } catch(error){ result = null; }
        if(!(result && result.ok)){
          fail(result && result.message ? result.message : tx('Could not send your report, please try again.'));
          submit.textContent = tx('Submit report');
          paintPlace();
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
        draft.kind = ''; draft.severity = 'Moderate'; draft.where = ''; draft.note = ''; draft.photos = [];
        removeMarker();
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
      paintPlace();
      handle.focus('[data-hazard-where-text]');
    }

    function open(){
      if(handle) return;
      handle = popups.open({
        className: 'orma-hazard-report',
        returnFocus: mapButton,
        onClose(){
          handle = null;
          stopPlacing();
          removeMarker();
        },
      });
      if(draft.kind) stepTwo(); else stepOne();
      // The map loads lazily; start it now so the pin can be offered.
      if(!placeContext()) requestMap();
    }

    function close(){
      if(handle) handle.close();
    }

    return { open, close, mapReady: paintPlace };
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
      <p>${escapeHtml(item.message)}</p><small>${escapeHtml(verification)}${item.expiresAt ? ` · ${escapeHtml(tx('expires {date}', { date:new Date(item.expiresAt).toLocaleDateString() }))}` : ''}</small></div>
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
    icon.textContent = '⚠';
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
    // The recommendation card scores against these as zero-cost cautions, so
    // it stops calling the day low-risk while a storm warning sits above it.
    window.OrmaAreaWarnings = official.map(item => ({
      id:item.id, event:item.event || item.title, title:item.title, severity:item.severity,
    }));
    window.dispatchEvent(new CustomEvent('orma-area-warnings-ready', { detail:window.OrmaAreaWarnings }));
  }

  load().catch(() => {});
})();
