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
  function readJson(key){
    try { return JSON.parse(window.localStorage.getItem(key) || 'null'); } catch(error){ return null; }
  }

  const PIN = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>';
  const CARET = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  const PAW = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><ellipse cx="7" cy="9" rx="1.9" ry="2.4"/><ellipse cx="12" cy="6.6" rx="1.9" ry="2.4"/><ellipse cx="17" cy="9" rx="1.9" ry="2.4"/><path d="M12 11.6c-3 0-5.4 3.4-5.4 5.4 0 1.6 1.4 2.4 2.8 2.1 1-.2 1.7-.6 2.6-.6s1.6.4 2.6.6c1.4.3 2.8-.5 2.8-2.1 0-2-2.4-5.4-5.4-5.4z"/></svg>';
  // As homepage-search.js: one outline icon for each season's label.
  const SEASON_ICONS = {
    autumn: '<path d="M5 19c0-8 5-14 14-14 0 9-6 14-14 14z"></path><path d="M5 19l8-8"></path>',
    winter: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"></path><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"></path>',
    spring: '<path d="M12 21v-8"></path><path d="M12 13c0-4 3-7 7-7 0 4-3 7-7 7z"></path><path d="M12 15c0-3-2.5-5.5-6-5.5 0 3 2.5 5.5 6 5.5z"></path>',
    summer: '<circle cx="12" cy="12" r="4"></circle><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"></path>',
  };

  // The dog the scores are for: the account's active dog, the dog added on
  // the welcome screen, or the medium dog every guest score uses.
  function dogName(){
    const live = window.DoloPawsAuth && window.DoloPawsAuth.profileSummary;
    const info = live !== undefined ? live : readJson('dolopaws-profile-summary');
    if(info && Array.isArray(info.dogs) && info.dogs.length){
      const dog = info.dogs.find(item => item.id === info.activeDogId) || info.dogs[0];
      if(dog && dog.name) return String(dog.name).trim();
    }
    if(info && info.name) return String(info.name).trim();
    const pending = readJson('dolopaws-pending-dog-profile');
    const name = pending && typeof pending.name === 'string' ? pending.name.trim().slice(0, 40) : '';
    return name || '';
  }
  // The dog the scores are for, as a round button like the website's phone
  // bar (owner, 6 Dec: no "Medium dog" words in the bar): the dog's photo,
  // else its initial, else the dog face. It opens the dog's settings.
  const DOG_FACE = '<svg class="orma-dog-avatar" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5.2C16 5.2 18.2 7.6 18.2 11.2 18.2 15.8 15.6 19.2 12 19.2 8.4 19.2 5.8 15.8 5.8 11.2 5.8 7.6 8 5.2 12 5.2ZM8 6.3C5.2 4.8 2.8 7 3.3 10.8 3.6 13.4 4.9 15 6.2 14.3M16 6.3C18.8 4.8 21.2 7 20.7 10.8 20.4 13.4 19.1 15 17.8 14.3M12 15.6v.9M9.9 16.6c.7.9 1.6.8 2.1-.1.5.9 1.4 1 2.1.1" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.85 11a0.75 0.75 0 1 0 1.5 0a0.75 0.75 0 1 0 -1.5 0M13.65 11a0.75 0.75 0 1 0 1.5 0a0.75 0.75 0 1 0 -1.5 0M10.8 13.4h2.4a.45.45 0 0 1 .33.76l-1.2 1.25a.45.45 0 0 1-.66 0l-1.2-1.25a.45.45 0 0 1 .33-.76Z" fill="currentColor"/></svg>';
  function dogPhoto(){
    const live = window.DoloPawsAuth && window.DoloPawsAuth.profileSummary;
    const info = live !== undefined ? live : readJson('dolopaws-profile-summary');
    if(!info || !Array.isArray(info.dogs)) return '';
    const dog = info.dogs.find(item => item.id === info.activeDogId) || info.dogs[0];
    const photo = dog && typeof dog.photo === 'string' ? dog.photo : '';
    return /^(https:|data:image\/)/.test(photo) ? photo : '';
  }
  function dogButton(){
    const button = document.createElement('a');
    button.className = 'app-dog-btn';
    button.href = 'account.html';
    const paint = () => {
      const name = dogName();
      const photo = dogPhoto();
      button.style.backgroundImage = photo ? `url("${photo.replace(/["\\]/g, '')}")` : '';
      button.classList.toggle('has-photo', !!photo);
      button.innerHTML = photo ? '' : name ? `<span>${esc(name.charAt(0).toUpperCase())}</span>` : DOG_FACE;
      button.setAttribute('aria-label', name ? tx('Scores for {name}', { name }) : tx('Scores use a medium dog'));
    };
    paint();
    window.addEventListener('dolopaws-auth-changed', paint);
    window.addEventListener('dolopaws-auth-ready', paint);
    return button;
  }

  function titleBar(title, withLogo){
    const bar = document.createElement('header');
    bar.className = 'app-titlebar' + (withLogo ? ' app-titlebar-brand' : '');
    // Explore shows the logo, as the website's bar does; the screen's name
    // stays as the heading for VoiceOver.
    bar.innerHTML = (withLogo ? '<img class="app-titlebar-logo" src="logo.svg?v=5" alt="">' : '') +
      `<h1 class="app-titlebar-title">${esc(title)}</h1><div class="app-titlebar-end"></div>`;
    document.body.insertBefore(bar, document.body.firstChild);
    return bar.querySelector('.app-titlebar-end');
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
      const end = titleBar(tk('appTabs.explore', 'Explore'), true);
      end.appendChild(dogButton());
      // Owner, 6 Dec (mock-up A): the search sits in the green bar, short,
      // as on the website; Filters moves up beside the headline.
      const search = toolbar.querySelector('.li-search');
      if(search){
        end.parentNode.insertBefore(search, end);
        // The website bar's shorter words, so the whole of it fits the pill.
        const input = search.querySelector('input');
        if(input) input.placeholder = tk('topbar.search.ph', 'Search trails');
      }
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
      const end = titleBar(tk('account.nav.browse', 'Trails'));
      const views = document.querySelector('.browse-view-toggle');
      if(views) end.appendChild(views);
      const pickers = document.getElementById('browseAreaControls');
      if(pickers){
        const where = whereControl(pickers, ['browseCountrySelect', 'browseRegionSelect', 'browseValleySelect'].map(id => document.getElementById(id)));
        browseTools.insertBefore(where, browseTools.firstChild);
      }
      browseTools.appendChild(dogButton());
    }
  }
  // A deferred script runs while readyState is already "interactive", before
  // DOMContentLoaded, so only a finished page starts at once.
  if(document.readyState === 'complete') start();
  else document.addEventListener('DOMContentLoaded', start, { once:true });
})();
