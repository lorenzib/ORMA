// The iPhone app's Explore and Trails screens (21 Nov review, approved
// mock-ups AppExplore and AppTrails): a title bar like Saved and You have
// instead of the website header, one "Where" button for Country, Region and
// Valley that opens a sheet, the season's chips on Explore, and the List/Map
// switch in the Trails title bar so the first trail is on the first screen.
// scripts/build-app.js adds this script to the app's index.html and
// browse-trails.html only; the website never loads it. The pickers, Filters
// and the switch are the pages' own elements, moved, so their handlers keep
// working. The look is in app-shell.css under .app-titlebar and .app-where.
(function(){
  if(window.__ormaAppScreens) return;
  window.__ormaAppScreens = true;

  const toolbar = document.getElementById('liToolbar');
  const browseTools = document.getElementById('browseTools');
  const page = toolbar ? 'explore' : browseTools ? 'trails' : '';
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

  // The green bar (logo, search, dog) is app-tabbar.js's OrmaAppBar, shared
  // with Saved and You; these screens put their own search in it.
  function appBar(title, search){
    const api = window.OrmaAppBar;
    return api ? api.bar({ title, search }) : null;
  }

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

  // Deferred from the head, this runs before the pages' own deferred scripts
  // (seasonal-chips.js, the catalogue), so it waits for them.
  function start(){
    if(page === 'explore'){
      document.body.classList.add('app-explore-hub');
      // Owner, 6 Dec (mock-up A): the page's own search sits in the green
      // bar, short, as on the website; Filters moves up beside the headline.
      const search = toolbar.querySelector('.li-search');
      if(search){
        // The website bar's shorter words, so the whole of it fits the pill.
        const input = search.querySelector('input');
        if(input) input.placeholder = tk('topbar.search.ph', 'Search trails');
      }
      appBar(tk('appTabs.explore', 'Explore'), search);
      const pickers = document.getElementById('liAreaPickers');
      if(pickers){
        const row = document.createElement('div');
        row.className = 'app-where-row';
        pickers.parentNode.insertBefore(row, pickers);
        row.appendChild(whereControl(pickers, ['liCountrySelect', 'liRegionSelect', 'liValleySelect'].map(id => document.getElementById(id))));
        const chips = seasonChips();
        if(chips) row.appendChild(chips);
      }
      // homepage-mobile.js places the map under the toolbar by measuring it on
      // resize; the toolbar's height just changed, and changes again as the
      // greeting and the location note come and go.
      let height = 0;
      const remeasure = () => {
        if(toolbar.offsetHeight === height) return;
        height = toolbar.offsetHeight;
        window.dispatchEvent(new Event('resize'));
      };
      if(typeof ResizeObserver === 'function') new ResizeObserver(remeasure).observe(toolbar);
      remeasure();
    }

    if(page === 'trails'){
      document.body.classList.add('app-trails-hub');
      // Owner, 6 Dec: every app screen has the same bar (logo, search, dog);
      // List/Map moves down into the row of controls.
      const group = browseTools.querySelector('.browse-search-group');
      if(group){
        const input = group.querySelector('input');
        const go = document.getElementById('browseSearchBtn');
        if(input){
          input.placeholder = tk('topbar.search.ph', 'Search trails');
          // The Search button is hidden in the bar; Return still runs it.
          input.addEventListener('keydown', event => { if(event.key === 'Enter' && go){ event.preventDefault(); go.click(); } });
        }
      }
      appBar(tk('account.nav.browse', 'Trails'), group);
      const pickers = document.getElementById('browseAreaControls');
      if(pickers){
        const where = whereControl(pickers, ['browseCountrySelect', 'browseRegionSelect', 'browseValleySelect'].map(id => document.getElementById(id)));
        browseTools.insertBefore(where, browseTools.firstChild);
      }
      const views = document.querySelector('.browse-view-toggle');
      if(views) browseTools.appendChild(views);
    }
  }
  // A deferred script runs while readyState is already "interactive", before
  // DOMContentLoaded, so only a finished page starts at once.
  if(document.readyState === 'complete') start();
  else document.addEventListener('DOMContentLoaded', start, { once:true });
})();
