// The Explore screen on a phone, in the iPhone app and on the phone website
// (owner, 16 Dec 2026: the phone website has the app's Explore): one "Where"
// button for Country, Region and Valley that opens a sheet, the season's
// chips, and the page's own search in the header. The header, the tab bar and
// the Trails list are the website's own (owner, 6 Dec: the app matches the
// website). index.html loads this script; scripts/build-app.js adds it to the
// app's copy as well, and it runs once. In the app it always applies. On the
// website it applies while the phone layout is on (body.mhome-active,
// homepage-mobile.js) and is undone on a wider screen. The pickers and the
// search are the page's own elements, moved, so their handlers keep working.
// The look is in app-shell.css under .app-where, and in homepage-editorial.css
// for the phone website.
(function(){
  if(window.__ormaAppScreens) return;
  window.__ormaAppScreens = true;

  const toolbar = document.getElementById('liToolbar');
  // The Trails list is the website's own page in the app too (owner, 6 Dec).
  const page = toolbar ? 'explore' : '';
  if(!page) return;

  // Script-written wording goes through i18n.js; the English sentence is its own key.
  function tx(text, vars){
    const i18n = window.DoloPawsI18n;
    if(i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
  }
  function tk(key, fallback){
    const value = typeof window.t === 'function' ? window.t(key) : '';
    return value && value !== key ? value : fallback;
  }
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
  }[ch]));

  const PIN = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>';
  const CARET = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  // As homepage-search.js: one outline icon for each season's label.
  const SEASON_ICONS = {
    autumn: '<path d="M5 19c0-8 5-14 14-14 0 9-6 14-14 14z"></path><path d="M5 19l8-8"></path>',
    winter: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"></path><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"></path>',
    spring: '<path d="M12 21v-8"></path><path d="M12 13c0-4 3-7 7-7 0 4-3 7-7 7z"></path><path d="M12 15c0-3-2.5-5.5-6-5.5 0 3 2.5 5.5 6 5.5z"></path>',
    summer: '<circle cx="12" cy="12" r="4"></circle><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"></path>',
  };

  // ---- Where: one button, the pickers in a sheet ----
  function whereControl(pickers, selects){
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'app-where';
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-expanded', 'false');

    const sheet = document.createElement('div');
    sheet.className = 'app-sheet';
    sheet.id = 'appWhereSheet';
    sheet.hidden = true;
    sheet.innerHTML = '<div class="app-sheet-scrim" data-close></div>' +
      '<div class="app-sheet-panel" role="dialog" aria-modal="true" aria-labelledby="appWhereTitle">' +
      `<div class="app-sheet-head"><h2 class="app-sheet-title" id="appWhereTitle">${esc(tx('Where'))}</h2>` +
      `<button type="button" class="app-sheet-done" data-close>${esc(tx('Done'))}</button></div>` +
      `<p class="app-sheet-sub">${esc(tx('Choose a country, then a region or valley.'))}</p>` +
      '</div>';
    sheet.querySelector('.app-sheet-panel').appendChild(pickers);
    document.body.appendChild(sheet);
    button.setAttribute('aria-controls', sheet.id);

    // The most specific place chosen, as the picker shows it.
    function place(){
      for(const select of selects.slice().reverse()){
        if(!select || !select.value || select.value === 'all' || select.selectedIndex < 0) continue;
        const option = select.options[select.selectedIndex];
        // "Dolomites (407)": the count is for the open list, not the button.
        const text = option ? option.textContent.replace(/\s*\(\d+\)\s*$/, '').trim() : '';
        if(text) return text;
      }
      return tk('browse.area.all', 'All areas');
    }
    function paint(){
      button.innerHTML = `${PIN}<span class="app-where-k">${esc(tx('Where'))}</span><span class="app-where-v">${esc(place())}</span>${CARET}`;
      button.setAttribute('aria-label', `${tx('Where')}: ${place()}`);
    }
    function open(state){
      sheet.hidden = !state;
      button.setAttribute('aria-expanded', String(state));
      document.body.classList.toggle('app-sheet-open', state);
      if(state){
        const first = sheet.querySelector('.area-select-trigger, select');
        if(first) first.focus({ preventScroll:true });
      } else {
        paint();
        button.focus({ preventScroll:true });
      }
    }
    button.addEventListener('click', () => open(sheet.hidden));
    sheet.addEventListener('click', event => { if(event.target.closest('[data-close]')) open(false); });
    document.addEventListener('keydown', event => { if(event.key === 'Escape' && !sheet.hidden) open(false); });
    pickers.addEventListener('change', paint);
    // The pages also set the pickers themselves (a saved area, your
    // location), which fires no change event, so follow the trigger labels.
    new MutationObserver(paint).observe(pickers, { subtree:true, childList:true, characterData:true });
    paint();
    return button;
  }

  // ---- Explore: the season's chips, each opening Trails ----
  function seasonChips(){
    const api = window.OrmaSeasonalChips;
    const state = window.DoloPawsDiscoveryState;
    // regional-trails-loader.js declares the list at the top level.
    // eslint-disable-next-line no-undef
    const list = typeof trails !== 'undefined' && Array.isArray(trails) ? trails : [];
    if(!api || !state) return null;
    const season = api.chipsFor(new Date(), list);
    if(!season || !season.chips.length) return null;
    const row = document.createElement('div');
    row.className = 'app-season';
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', season.label);
    row.innerHTML = `<span class="app-season-label" data-season="${esc(season.id)}"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SEASON_ICONS[season.id] || ''}</svg>${esc(season.label)}</span>` +
      season.chips.map(chip => {
        const href = chip.theme ? state.browseHref({ theme:chip.theme })
          : chip.shadyShort ? state.browseHref({ heat:'shade-40', distance:'u5' })
            : state.browseHref({ search:chip.query || '' });
        return `<a class="app-season-chip" href="${esc(href)}">${esc(chip.text)}</a>`;
      }).join('');
    return row;
  }

  const inApp = document.documentElement.classList.contains('orma-app');
  const wanted = () => inApp || document.body.classList.contains('mhome-active');
  let on = false;
  let pickers = null;
  let row = null;
  let search = null;
  let searchHome = null;
  let searchNext = null;
  let pill = null;
  let ownPlaceholder = null;
  let ownPlaceholderKey = '';
  let searchWatch = null;
  let measured = false;

  // One search on Explore (owner, 6 Dec): the page's own walk-and-place
  // search takes the header pill's place, so it keeps its suggestions and
  // stays on this screen instead of opening the website's Trails list.
  function intoHeader(){
    const found = document.querySelector('.topnav > .topbar-search');
    if(!search || !found) return false;
    pill = found;
    search.classList.add('app-header-search');
    const input = search.querySelector('input');
    if(input){
      if(ownPlaceholder === null){
        ownPlaceholder = input.placeholder;
        ownPlaceholderKey = input.dataset.i18nPh || '';
      }
      input.placeholder = tk('topbar.search.ph', 'Search trails');
      // i18n.js writes the hint again whenever it applies the language.
      if(ownPlaceholderKey) input.dataset.i18nPh = 'topbar.search.ph';
    }
    pill.replaceWith(search);
    document.body.classList.add('app-search-in-header');
    return true;
  }

  function apply(){
    if(on) return;
    on = true;
    document.body.classList.add('app-explore-hub');
    if(!pickers){
      pickers = document.getElementById('liAreaPickers');
      if(pickers){
        row = document.createElement('div');
        row.className = 'app-where-row';
        pickers.parentNode.insertBefore(row, pickers);
        row.appendChild(whereControl(pickers, ['liCountrySelect', 'liRegionSelect', 'liValleySelect'].map(id => document.getElementById(id))));
        const chips = seasonChips();
        if(chips) row.appendChild(chips);
      }
    } else if(row){
      row.hidden = false;
      const panel = document.querySelector('#appWhereSheet .app-sheet-panel');
      if(panel) panel.appendChild(pickers);
    }
    if(!search){
      search = toolbar.querySelector('.li-search');
      if(search){ searchHome = search.parentNode; searchNext = search.nextSibling; }
    }
    if(search && !intoHeader() && !searchWatch){
      searchWatch = new MutationObserver(() => {
        if(!on || !intoHeader()) return;
        searchWatch.disconnect();
        searchWatch = null;
      });
      searchWatch.observe(document.body, { childList:true, subtree:true });
    }
    // homepage-mobile.js places the map under the toolbar by measuring it on
    // resize; the toolbar's height just changed, and changes again as the
    // greeting and the location note come and go.
    if(!measured){
      measured = true;
      let height = 0;
      const remeasure = () => {
        if(toolbar.offsetHeight === height) return;
        height = toolbar.offsetHeight;
        window.dispatchEvent(new Event('resize'));
      };
      if(typeof ResizeObserver === 'function') new ResizeObserver(remeasure).observe(toolbar);
      remeasure();
    }
  }

  // A wider screen on the website: the pickers and the search go back where
  // the page had them.
  function undo(){
    if(!on) return;
    on = false;
    document.body.classList.remove('app-explore-hub', 'app-search-in-header', 'app-sheet-open');
    if(searchWatch){ searchWatch.disconnect(); searchWatch = null; }
    const sheet = document.getElementById('appWhereSheet');
    if(sheet) sheet.hidden = true;
    if(row && pickers){
      row.parentNode.insertBefore(pickers, row.nextSibling);
      row.hidden = true;
    }
    if(search && search.classList.contains('app-header-search')){
      search.classList.remove('app-header-search');
      const input = search.querySelector('input');
      if(input && ownPlaceholder !== null){
        input.placeholder = ownPlaceholder;
        if(ownPlaceholderKey) input.dataset.i18nPh = ownPlaceholderKey;
      }
      if(pill) search.parentNode.insertBefore(pill, search);
      if(searchHome) searchHome.insertBefore(search, searchNext && searchNext.parentNode === searchHome ? searchNext : null);
    }
  }

  // Deferred, this runs before the pages' own deferred scripts
  // (seasonal-chips.js, the catalogue), so it waits for them.
  function start(){
    if(wanted()) apply();
    else undo();
  }
  if(!inApp) window.addEventListener('dolopaws-mobile-layout-change', start);
  // A deferred script runs while readyState is already "interactive", before
  // DOMContentLoaded, so only a finished page starts at once.
  if(document.readyState === 'complete') start();
  else document.addEventListener('DOMContentLoaded', start, { once:true });
})();
