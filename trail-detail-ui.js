/**
 * trail-detail-ui.js, small UI glue for the redesigned (single-scroll,
 * Strava-style) trail detail page. Self-contained: it only reads state the
 * other modules already own and reflects it into the new markup. No data
 * layer of its own. Runs only on pages that use the `.td2` layout.
 *
 * Responsibilities:
 *   1. Hero "Start the hike" button proxies hike-mode.js's map button, and a
 *      live recording banner mirrors the hike state.
 *   2. "Active now" pill on the hazards card follows #trailFlagsList content.
 *   3. Relevant section headings are personalised with the active dog's name.
 */
(function () {
  'use strict';
  // Script-written wording goes through i18n.js; the English sentence is its own key.
  function tx(text, vars) {
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
  }
  // A number as the reader writes it (Italian: 6,7 km). English unchanged.
  function num(value) {
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    return i18n && typeof i18n.num === 'function' ? i18n.num(value) : value;
  }
  if (!document.querySelector('.td2')) return;

  // ---- 1. Hero Start-the-hike proxy + live banner -------------------------
  const heroBtn = document.getElementById('heroStartHike');
  const liveBanner = document.getElementById('td2LiveBanner');
  const mapBox = document.getElementById('trailMapBox');
  const hikeHome = heroBtn && heroBtn.parentElement;
  const hikeNext = heroBtn && heroBtn.nextSibling;

  // SOCIAL-04: a phone ends a hike from the recording panel's pause button
  // (Resume or Finish walk), so the hero button stays in the page.
  function placeHikeAction() {
    if (!heroBtn || !hikeHome) return;
    if (heroBtn.parentElement !== hikeHome) {
      hikeHome.insertBefore(heroBtn, hikeNext);
    }
  }

  // Hike mode marks its own map container, not this box, and keeps that mark
  // after a hike ends so the last message stays up. Pause is shown exactly
  // while a hike runs.
  function recording() {
    const pause = document.getElementById('mapPauseHikeBtn');
    return !!(pause && !pause.hidden);
  }
  placeHikeAction();

  // Live progress mirrored from hike-mode (elapsed clock + km walked), shown
  // in the banner and in the hero End button ("End · 12:34", per prototype).
  let hikeStartedAt = null;
  let elapsedTimer = null;
  function fmtElapsed() {
    if (!hikeStartedAt) return '0:00';
    const s = Math.max(0, Math.floor((Date.now() - hikeStartedAt) / 1000));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
    return h ? h + ':' + String(m).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0')
             : m + ':' + String(s % 60).padStart(2, '0');
  }
  function tickElapsed() {
    const el = document.getElementById('tdLiveElapsed');
    if (el) el.textContent = fmtElapsed();
    if (heroBtn && heroBtn.classList.contains('recording')) {
      const t = heroBtn.querySelector('.hike-elapsed');
      if (t) t.textContent = fmtElapsed();
    }
  }
  window.addEventListener('dolopaws-hike-progress', function (e) {
    hikeStartedAt = (e.detail && e.detail.startedAt) || hikeStartedAt;
    const dist = document.getElementById('tdLiveDist');
    if (dist && e.detail && typeof e.detail.km === 'number') dist.textContent = num(e.detail.km.toFixed(1)) + ' km';
    if (!elapsedTimer) elapsedTimer = setInterval(tickElapsed, 1000);
    tickElapsed();
  });

  function syncHike() {
    const mapBtn = document.getElementById('mapStartHikeBtn');
    const rec = recording();
    if (heroBtn) {
      const nextHidden = !mapBtn;
      if (heroBtn.hidden !== nextHidden) heroBtn.hidden = nextHidden;
      heroBtn.classList.toggle('recording', rec);
      // The map observer calls syncHike whenever hike mode changes. Replacing
      // identical markup on every callback creates
      // a self-triggering mutation loop that locks the page. Only rewrite the
      // button when its actual state changes.
      const nextState = rec ? 'recording' : 'idle';
      if (heroBtn.dataset.hikeUiState !== nextState) {
        heroBtn.dataset.hikeUiState = nextState;
        heroBtn.innerHTML = rec
          ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg> ' + tx('End · {time}', { time: '<span class="hike-elapsed">' + fmtElapsed() + '</span>' })
          : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5" fill="#E0644A" stroke="none"/></svg> ' + tx('Record');
      }
    }
    if (liveBanner) liveBanner.hidden = !rec;
    if (!rec && elapsedTimer) { clearInterval(elapsedTimer); elapsedTimer = null; hikeStartedAt = null; }
  }
  if (heroBtn) {
    heroBtn.addEventListener('click', function () {
      const mapBtn = document.getElementById('mapStartHikeBtn');
      if (mapBtn) mapBtn.click();
    });
  }
  if (mapBox) {
    // hike-mode.js injects #mapStartHikeBtn and toggles .hike-status-visible.
    new MutationObserver(syncHike).observe(mapBox, {
      attributes: true, attributeFilter: ['class', 'hidden'], childList: true, subtree: true,
    });
  }
  // Poll briefly until hike-mode has injected its button, then let the
  // observer take over.
  let tries = 0;
  const iv = setInterval(function () {
    syncHike();
    if (document.getElementById('mapStartHikeBtn') || ++tries > 40) clearInterval(iv);
  }, 250);
  syncHike();

  // ---- 2. "Active now" hazard pill + section counts ----------------------
  const flags = document.getElementById('trailFlagsList');
  const hazardCard = document.getElementById('td2Hazards');
  const photos = document.getElementById('trailPhotosList');
  const reviews = document.getElementById('trailReviewsList');

  // Count real items in a list (children that aren't the empty-state block).
  function itemCount(list) {
    if (!list) return 0;
    if (list.querySelector('.empty-state')) return 0;
    return list.children.length;
  }
  function setCount(id, n) {
    const el = document.getElementById(id);
    if (el) el.textContent = n > 0 ? ' · ' + n : '';
  }
  function syncHazards() {
    if (!flags) return;
    const publicCount = flags.querySelectorAll('[data-hazard-item]').length;
    const pendingCount = flags.querySelectorAll('[data-hazard-pending]').length;
    const empty = document.getElementById('trailHazardsEmpty');
    if (hazardCard) hazardCard.classList.toggle('has-active', publicCount > 0);
    if (empty) empty.hidden = publicCount + pendingCount > 0;
    setCount('td2HazardCount', publicCount);
  }
  function syncCounts() {
    const pc = itemCount(photos);
    setCount('td2PhotoCount', pc);
    const rc = itemCount(reviews);
    setCount('td2ReviewCount', rc);
    const photoCard = document.getElementById('td2PhotosCard');
    const reviewCard = document.getElementById('td2ReviewsCard');
    if (photoCard) photoCard.classList.toggle('is-empty', pc === 0);
    if (reviewCard) reviewCard.classList.toggle('is-empty', rc === 0);
    // Average rating from the rendered review ratings (aria-label "X out of 5").
    const avgEl = document.getElementById('td2ReviewAvg');
    if (avgEl && reviews) {
      const rated = [].map.call(reviews.querySelectorAll('.community-review__rating[aria-label]'), function (r) {
        const m = (r.getAttribute('aria-label') || '').match(/([\d.]+)\s*out of\s*5/i);
        return m ? parseFloat(m[1]) : null;
      }).filter(function (v) { return v != null; });
      if (rated.length) {
        const avg = rated.reduce(function (a, b) { return a + b; }, 0) / rated.length;
        avgEl.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="flex:none;"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.5 1.3 6.6L12 18l-5.9 3.1 1.3-6.6L2.5 9.4l6.6-.8z"/></svg> ' + num(avg.toFixed(1));
        avgEl.hidden = false;
      } else { avgEl.hidden = true; }
    }
  }
  if (flags) { new MutationObserver(syncHazards).observe(flags, { childList: true, subtree: true }); syncHazards(); }
  window.addEventListener('orma-hazards-changed', syncHazards);
  if (photos) { new MutationObserver(syncCounts).observe(photos, { childList: true, subtree: true }); }
  if (reviews) { new MutationObserver(syncCounts).observe(reviews, { childList: true, subtree: true }); }
  syncCounts();

  // ---- Section menu (wide screens): shows where you are in the page ------
  const menu = document.getElementById('tpSecMenu');
  if (menu) {
    const links = Array.from(menu.querySelectorAll('a[href^="#"]'));
    const target = link => document.getElementById(link.getAttribute('href').slice(1));
    const shown = el => !!el && !el.hidden && el.getClientRects().length > 0;
    let ticking = false;
    const spy = () => {
      ticking = false;
      // A section the walk does not have (no season, no neighbours) has no link.
      links.forEach(link => { link.hidden = !shown(target(link)); });
      const live = links.filter(link => !link.hidden);
      if (!live.length) return;
      const line = menu.getBoundingClientRect().bottom + 24;
      let current = live[0];
      live.forEach(link => { if (target(link).getBoundingClientRect().top <= line) current = link; });
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) current = live[live.length - 1];
      links.forEach(link => {
        link.classList.toggle('on', link === current);
        if (link === current) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
      });
    };
    const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(spy); } };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    new MutationObserver(queue).observe(document.querySelector('.td2'), { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
    spy();
  }

  // ---- Photo grid (wide screens): the main photo and up to four more ----
  // Option B (4 Dec): one big photo, the walkers' photos beside it.
  const photo2 = document.getElementById('tdHeroPhoto2');
  const thumbSlots = ['tdHeroPhoto2', 'tdHeroPhoto3', 'tdHeroPhoto4', 'tdHeroPhoto5']
    .map(id => document.getElementById(id)).filter(Boolean);
  const allPhotos = document.getElementById('tdHeroAllPhotos');
  const media = document.getElementById('tdHeroMedia');
  function syncPhotoStrip() {
    if (!photo2 || !media) return;
    const main = document.getElementById('tdHeroPhoto');
    const hasMain = !!main && !main.hidden;
    const thumbs = photos ? Array.from(photos.querySelectorAll('.community-photo img')) : [];
    const shown = hasMain ? Math.min(thumbs.length, thumbSlots.length) : 0;
    thumbSlots.forEach((slot, i) => {
      const img = thumbs[i];
      slot.hidden = i >= shown;
      if (i < shown) {
        slot.style.backgroundImage = 'url("' + String(img.currentSrc || img.src).replace(/"/g, '%22') + '")';
        slot.setAttribute('aria-label', img.alt || tx('All photos ({count})', { count: num(thumbs.length + 1) }));
      }
    });
    media.classList.toggle('has-two', shown > 0);
    media.dataset.thumbs = String(shown);
    media.classList.toggle('has-photo', hasMain);
    if (allPhotos) {
      allPhotos.hidden = shown === 0;
      allPhotos.textContent = tx('All photos ({count})', { count: num(thumbs.length + 1) });
    }
  }
  if (photo2) {
    thumbSlots.forEach((slot, i) => slot.addEventListener('click', () => {
      const opens = photos ? photos.querySelectorAll('.community-photo__open') : [];
      const open = opens[i] || opens[0];
      if (open) open.click();
    }));
    const main = document.getElementById('tdHeroPhoto');
    if (main) new MutationObserver(syncPhotoStrip).observe(main, { attributes: true, attributeFilter: ['hidden', 'src'] });
    if (photos) new MutationObserver(syncPhotoStrip).observe(photos, { childList: true, subtree: true });
    syncPhotoStrip();
  }

  // ---- 3. Personalise section headers with the dog's name ----------------
  // (The sidebar dog card with its own match % is gone, the hero already
  // shows "N% match for <dog>", so repeating it below was redundant.)
  function syncDog() {
    let name = '';
    try {
      const s = JSON.parse(localStorage.getItem('dolopaws-profile-summary') || 'null');
      if (s && s.hasProfile) name = s.name || '';
    } catch (e) { /* private mode, no summary */ }

    const safetyDog = document.getElementById('td2SafetyDog');
    if (safetyDog) safetyDog.textContent = name ? ' · ' + name : '';
    const nearbyTitle = document.getElementById('nearbyTitle');
    if (nearbyTitle && name) nearbyTitle.textContent = tx('Nearby trails, ranked for {name}', { name });
    const liveTitle = document.getElementById('tdLiveTitle');
    if (liveTitle && name) liveTitle.textContent = tx('Recording {name}’s walk', { name });
  }
  window.addEventListener('dolopaws-auth-changed', syncDog);
  syncDog();
})();
