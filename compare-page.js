(function(){
  'use strict';

  // Script-written wording goes through i18n.js; the English sentence is its own key.
  function tx(text, vars){
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
  }

  const stateApi = window.DoloPawsComparisonState;
  const model = window.DoloPawsComparisonModel;
  const params = new URLSearchParams(window.location.search);
  const availableIds = (typeof trails !== 'undefined' ? trails : []).map(trail => trail.id);
  let selectedIds = stateApi.parseIds(params.get('ids'), availableIds);
  if(!selectedIds.length) selectedIds = stateApi.load(localStorage, availableIds);
  selectedIds = stateApi.save(localStorage, selectedIds);
  // A guest's dog lives on the device. Unless the URL names a dog (the Browse
  // tray and the preset chips do), compare for that dog, the way Browse and
  // the trail pages already do; otherwise the banner offers to save Pip while
  // the columns are compared for a medium dog.
  const dogParam = params.get('dog') || (deviceDogProfile() ? 'custom' : 'medium');
  let activeProfile = guestProfile(dogParam);

  // The first row says who the verdicts are for, so the page needs no
  // separate "Compared for" badge.
  function rows(){
    const named = activeProfile && activeProfile.name && !activeProfile.general;
    return [
      ['match', named ? tx('Match for {name}', { name:activeProfile.name }) : (activeProfile && activeProfile.matchLabel) || tx('Match for a medium dog')],
      ['reasons',tx('Reasons & cautions')],
      ['distance',tx('Distance')],
      ['elevation',tx('Climb')],
      ['duration',tx('Time')],
      ['terrain',tx('Steepness')],
      ['exposure',tx('Exposure')],
      ['shade',tx('Shade')],
      ['heat',tx('Heat')],
      ['water',tx('Water')],
      ['hazards',tx('Surface hazards')],
      ['restrictions',tx('Dog rules')],
      ['verification',tx('Verification')],
    ];
  }

  function esc(value){
    return String(value == null ? '' : value).replace(/[&<>"']/g, char => ({
      '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
    })[char]);
  }

  function deviceDogProfile(){
    try {
      const profile = JSON.parse(localStorage.getItem('dolopaws-pending-dog-profile') || 'null');
      return profile && typeof profile.name === 'string' && profile.name.trim() ? profile : null;
    } catch(e){ return null; }
  }

  function guestProfile(dog){
    const profiles = {
      // No dog of the reader's: the table still scores for a typical medium
      // dog, but the heading says no dog was added, like the trail page's
      // "General view".
      medium:{ name:tx('Medium dog'), general:true, fitness:'moderate', conditions:[], weightBand:'15-20' },
      // Plain sizes, no made-up dogs (owner, 9 Dec 2026).
      small:{ name:tx('Small dog'), general:true, matchLabel:tx('Match for a small dog'), fitness:'moderate', conditions:[], weightBand:'5-10' },
      large:{ name:tx('Large dog'), general:true, matchLabel:tx('Match for a large dog'), fitness:'moderate', conditions:[], weightBand:'30-40' },
    };
    if(dog === 'custom') return deviceDogProfile() || profiles.medium;
    return profiles[dog] || profiles.medium;
  }

  // The Back link comes from the ?from= parameter. Never hand that string on
  // as it is: keep only a link to the browse page, rebuilt from a fixed path
  // and its re-encoded filters (any #fragment is dropped).
  function safeReturn(value){
    const page = 'browse-trails.html';
    if(typeof value !== 'string' || !/^browse-trails\.html(?:\?[^#]*)?(?:#.*)?$/.test(value)) return page;
    const filters = new URLSearchParams(value.slice(page.length).split('#')[0].replace(/^\?/, ''));
    const pairs = [];
    filters.forEach((v, k) => pairs.push(encodeURIComponent(k) + '=' + encodeURIComponent(v)));
    return pairs.length ? page + '?' + pairs.join('&') : page;
  }

  function currentHref(){
    return stateApi.compareHref(selectedIds, {
      dog:dogParam,
      from:safeReturn(params.get('from')),
    });
  }

  function syncUrl(){
    window.history.replaceState(null, '', currentHref());
  }

  function cellHtml(cell, label, trailName, key){
    const accessible = `${trailName}, ${label}: ${cell.text}${cell.detail ? `. ${cell.detail}` : ''}`;
    return `<div class="compare-cell compare-cell--${esc(cell.kind)}${key === 'match' ? ' compare-cell--match' : ''}" role="group" aria-label="${esc(accessible)}">` +
      `<span>${esc(cell.text)}</span>` +
      (cell.detail ? `<small>${esc(cell.detail)}</small>` : '') +
      '</div>';
  }

  // Compare was the last surface still scoring without today: the same trail
  // could read one way here and another on the trail page or the homepage.
  let todayByTrail = new Map();

  function conditionsFor(trail){
    return todayByTrail.get(trail && trail.id);
  }

  async function loadToday(selected){
    const area = window.DoloPawsHomeConditions;
    if(!area || typeof area.loadTrails !== 'function') return;
    const found = await area.loadTrails(selected);
    if(!found || !found.size) return;
    todayByTrail = found;
    render();
  }

  function render(focusComparison){
    const root = document.getElementById('compareRoot');
    const back = document.getElementById('compareBack');
    const notice = document.getElementById('compareNotice');
    const returnTarget = safeReturn(params.get('from'));
    back.href = returnTarget;

    const selected = selectedIds
      .map(id => trails.find(trail => trail.id === id))
      .filter(Boolean);
    if(!selected.length){
      notice.hidden = true;
      root.innerHTML = '<div class="compare-empty"><h2>' + tx('No trails selected') + '</h2>' +
        '<p>' + tx('Choose two or three trails from Explore to compare them here.') + '</p>' +
        '<p class="compare-empty__phone">' + tx('On a phone: open a walk, tap ⋯ and choose Compare.') + '</p>' +
        `<a class="btn btn--primary" href="${esc(returnTarget)}">${tx('Choose trails')}</a></div>`;
      return;
    }

    notice.hidden = selected.length >= 2;
    if(selected.length < 2){
      notice.textContent = tx('Add one more trail for a useful comparison.');
    }

    const subject = typeof effectiveOverrides === 'function'
      ? effectiveOverrides(activeProfile || guestProfile('medium'), null)
      : activeProfile || {};
    const entries = selected.map(trail => model.build(trail, {
      subject,
      // The dog the table is comparing for, so a caution can say "more than
      // Eddie's range" rather than naming a default the heading already
      // corrected.
      dogName:activeProfile && activeProfile.name ? activeProfile.name : '',
      recommendation:recommendTrail(trail, subject, conditionsFor(trail)),
      normalizeTrail:window.DoloPawsRecommendationAdaptersV1.normalizeTrail,
    }));
    const compareReturn = currentHref();
    // On a phone the third trail starts off screen; say that it is there.
    let html = (entries.length > 2
      ? `<p class="compare-swipe">${esc(tx('{n} trails · swipe sideways to see them all →').replace('{n}', String(entries.length)))}</p>` : '') +
      `<div class="compare-scroll" role="region" aria-label="${tx('Trail comparison table')}" tabindex="0">` +
      `<div class="compare-table" style="--compare-count:${entries.length}">` +
      '<div class="compare-label" aria-hidden="true">' + tx('Trail') + '</div>';
    html += entries.map(entry =>
      `<div class="compare-cell compare-head"><div class="compare-area">${esc(entry.area)}</div>` +
      `<h2>${esc(entry.name)}</h2><div class="compare-actions">` +
      `<a class="btn btn--primary compare-open" href="${window.DoloPawsRegionalData && window.DoloPawsRegionalData.trailHref ? window.DoloPawsRegionalData.trailHref(entry.id, { from: compareReturn }) : `trail.html?id=${encodeURIComponent((window.DoloPawsRegionalData && window.DoloPawsRegionalData.slugFor ? window.DoloPawsRegionalData.slugFor(entry.id) : (entry.id)))}&from=${encodeURIComponent(compareReturn)}`}">${tx('Open')}</a>` +
      `<button type="button" class="btn compare-remove" data-remove-id="${esc(entry.id)}">${tx('Remove')}</button>` +
      '</div></div>'
    ).join('');
    rows().forEach(([key, label]) => {
      html += `<div class="compare-label">${esc(label)}</div>`;
      html += entries.map(entry => cellHtml(entry.cells[key], label, entry.name, key)).join('');
    });
    root.innerHTML = html + '</div></div>' +
      (entries.length < stateApi.MAX_TRAILS
        ? `<a class="btn compare-add" href="${esc(returnTarget)}">${tx('Add another trail')}</a>` : '');
    root.querySelectorAll('[data-remove-id]').forEach(button => {
      button.addEventListener('click', () => {
        const removed = entries.find(entry => entry.id === button.dataset.removeId);
        selectedIds = stateApi.toggle(selectedIds, button.dataset.removeId);
        stateApi.save(localStorage, selectedIds);
        syncUrl();
        render(true);
        const status = document.getElementById('compareStatus');
        const removedName = removed ? removed.name : tx('Trail');
        if(status) status.textContent = selectedIds.length === 1
          ? tx('{name} removed. {n} trail remains.', { name:removedName, n:selectedIds.length })
          : tx('{name} removed. {n} trails remain.', { name:removedName, n:selectedIds.length });
      });
    });
    if(focusComparison){
      const next = root.querySelector('[data-remove-id]') || root.querySelector('.compare-scroll') || back;
      if(next) requestAnimationFrame(() => next.focus());
    }
  }

  async function useAccountProfile(){
    if(!window.DoloPawsAuth || !window.DoloPawsAuth.currentUser) return;
    try {
      const profile = await window.DoloPawsAuth.getDogProfile();
      if(profile){
        activeProfile = profile;
        render();
      }
    } catch(e){}
  }

  syncUrl();
  render();
  loadToday(selectedIds.map(id => trails.find(trail => trail.id === id)).filter(Boolean));
  if(window.DoloPawsAuthReady) useAccountProfile();
  else window.addEventListener('dolopaws-auth-ready', useAccountProfile, { once:true });
})();
