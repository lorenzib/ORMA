// The iPhone app's bottom tab bar: Explore, Saved, Record and You.
// scripts/build-app.js adds this script to every app page; the website never
// loads it. A native app is moved around by its tabs, so the four places
// someone returns to sit under their thumb on every screen instead of behind
// the header's menu. The drawings are the website's own icons (icon-system.js).
(function(){
  if(window.__ormaAppTabbar) return;
  window.__ormaAppTabbar = true;

  // ---- The green bar every app screen opens with (owner, 6 Dec) ----
  // The ORMA logo, a short search and the dog, as on the website's bar.
  // Explore and Trails put their own search in it (app-screens.js); Saved
  // and You get a search that opens Trails. Recording keeps its full screen.
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
  }[ch]));
  const phrase = (text, vars) => {
    const i18n = window.DoloPawsI18n;
    if(i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
  };
  const words = (key, fallback) => {
    const text = typeof window.t === 'function' ? window.t(key) : '';
    return text && text !== key ? text : fallback;
  };
  function readJson(key){
    try { return JSON.parse(window.localStorage.getItem(key) || 'null'); } catch(error){ return null; }
  }
  const DOG_FACE = '<svg class="orma-dog-avatar" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5.2C16 5.2 18.2 7.6 18.2 11.2 18.2 15.8 15.6 19.2 12 19.2 8.4 19.2 5.8 15.8 5.8 11.2 5.8 7.6 8 5.2 12 5.2ZM8 6.3C5.2 4.8 2.8 7 3.3 10.8 3.6 13.4 4.9 15 6.2 14.3M16 6.3C18.8 4.8 21.2 7 20.7 10.8 20.4 13.4 19.1 15 17.8 14.3M12 15.6v.9M9.9 16.6c.7.9 1.6.8 2.1-.1.5.9 1.4 1 2.1.1" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.85 11a0.75 0.75 0 1 0 1.5 0a0.75 0.75 0 1 0 -1.5 0M13.65 11a0.75 0.75 0 1 0 1.5 0a0.75 0.75 0 1 0 -1.5 0M10.8 13.4h2.4a.45.45 0 0 1 .33.76l-1.2 1.25a.45.45 0 0 1-.66 0l-1.2-1.25a.45.45 0 0 1 .33-.76Z" fill="currentColor"/></svg>';
  const MAGNIFIER = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';

  // The dog the scores are for: the account's active dog, the dog added on
  // the welcome screen, or none (every guest score uses a medium dog).
  function dogName(){
    const live = window.DoloPawsAuth && window.DoloPawsAuth.profileSummary;
    const info = live !== undefined ? live : readJson('dolopaws-profile-summary');
    if(info && Array.isArray(info.dogs) && info.dogs.length){
      const dog = info.dogs.find(item => item.id === info.activeDogId) || info.dogs[0];
      if(dog && dog.name) return String(dog.name).trim();
    }
    if(info && info.name) return String(info.name).trim();
    const pending = readJson('dolopaws-pending-dog-profile');
    return pending && typeof pending.name === 'string' ? pending.name.trim().slice(0, 40) : '';
  }
  // "Biscuit" → B, "Luna Belle" → LB: at most two letters.
  function dogInitials(name){
    return String(name || '').trim().split(/\s+/).filter(Boolean).slice(0, 2)
      .map(word => Array.from(word)[0].toUpperCase()).join('');
  }
  // A round cream button: the dog's initials, or the dog face when no dog is
  // set up; never "Medium dog" or a photo. It opens the dog's settings.
  function dogButton(){
    const button = document.createElement('a');
    button.className = 'app-dog-btn';
    button.href = '/account.html';
    const paint = () => {
      const name = dogName();
      const initials = dogInitials(name);
      button.innerHTML = initials ? `<span>${esc(initials)}</span>` : DOG_FACE;
      button.setAttribute('aria-label', name ? phrase('Scores for {name}', { name }) : phrase('Scores use a medium dog'));
    };
    paint();
    window.addEventListener('dolopaws-auth-changed', paint);
    window.addEventListener('dolopaws-auth-ready', paint);
    return button;
  }
  // Return in the bar's own search opens Trails with the words.
  function searchForm(){
    const form = document.createElement('form');
    form.className = 'app-bar-search';
    form.setAttribute('role', 'search');
    form.action = '/browse-trails.html';
    const ph = words('topbar.search.ph', 'Search trails');
    form.innerHTML = `${MAGNIFIER}<input type="search" name="search" enterkeyhint="search" placeholder="${esc(ph)}" aria-label="${esc(ph)}">`;
    form.addEventListener('submit', event => {
      event.preventDefault();
      const value = form.querySelector('input').value.trim();
      window.location.href = '/browse-trails.html' + (value ? '?search=' + encodeURIComponent(value) : '');
    });
    return form;
  }
  // The bar at the top of the page. A title becomes the screen's heading for
  // VoiceOver (Explore, Trails); Saved and You show their own title below.
  // Returns the bar's end, where a screen can add more before the dog.
  function bar(options){
    const opts = options || {};
    const head = document.createElement('header');
    head.className = 'app-titlebar app-titlebar-brand';
    head.innerHTML = '<img class="app-titlebar-logo" src="/logo.svg?v=5" alt="ORMA">' +
      (opts.title ? `<h1 class="app-titlebar-title">${esc(opts.title)}</h1>` : '');
    head.appendChild(opts.search || searchForm());
    const end = document.createElement('div');
    end.className = 'app-titlebar-end';
    end.appendChild(dogButton());
    head.appendChild(end);
    document.body.insertBefore(head, document.body.firstChild);
    return end;
  }
  window.OrmaAppBar = { bar, dogButton, dogInitials };

  // Recording is a full-screen task with its own controls along the bottom,
  // so the tab bar steps aside there.
  const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if(file === 'walk.html') return;

  // One family (21 Nov review): outlined at 24 px with a 1.8 stroke, and the
  // shape marked "app-tab-fill" fills in only on the tab you are on
  // (app-shell.css). Record is a red dot in a ring, never a lit pill, so only
  // one tab ever looks selected.
  const stroke = (paths) => '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" '
    + 'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';

  const label = (key, fallback) => {
    const text = typeof window.t === 'function' ? window.t(key) : '';
    return text && text !== key ? text : fallback;
  };

  const SAVED = ['saved.html', 'my-trails.html'];
  const YOU = ['account.html', 'settings.html', 'notifications.html', 'journal.html', 'onboarding.html'];
  // Recording a walk and planning one on the map both live under Record.
  const RECORD = ['walk.html', 'route-planner.html'];
  const active = SAVED.includes(file) ? 'saved' : YOU.includes(file) ? 'you'
    : RECORD.includes(file) ? 'record' : 'explore';

  const tabs = [
    { key:'explore', href:'/index.html', text:label('appTabs.explore', 'Explore'),
      icon:stroke('<circle class="app-tab-fill" cx="12" cy="12" r="9"/><path class="app-tab-cut" d="m15.5 8.5-2 5-5 2 2-5z"/>') },
    { key:'saved', href:'/saved.html', text:label('appTabs.saved', 'Saved'),
      icon:stroke('<path class="app-tab-fill" d="M12 19.6 4.9 12.5a4.2 4.2 0 0 1 6-6l1.1 1.1 1.1-1.1a4.2 4.2 0 0 1 6 6z"/>') },
    { key:'record', href:'/walk.html', text:label('appTabs.record', 'Record'),
      icon:stroke('<circle cx="12" cy="12" r="9"/><circle class="app-tab-dot" cx="12" cy="12" r="4.5"/>') },
    { key:'you', href:'/account.html', text:label('appTabs.you', 'You'),
      icon:stroke('<circle class="app-tab-fill" cx="12" cy="8" r="4"/><path class="app-tab-fill" d="M4 21c0-4 3.6-7 8-7s8 3 8 7z"/>') },
  ];

  function mount(){
    if(document.querySelector('.app-tabbar')) return;
    const nav = document.createElement('nav');
    nav.className = 'app-tabbar';
    nav.setAttribute('aria-label', label('appTabs.label', 'Main'));
    tabs.forEach((tab) => {
      const link = document.createElement('a');
      link.className = 'app-tab app-tab--' + tab.key;
      link.href = tab.href;
      if(tab.key === active) link.setAttribute('aria-current', 'page');
      link.innerHTML = '<span class="app-tab-icon">' + tab.icon + '</span>';
      const text = document.createElement('span');
      text.className = 'app-tab-text';
      text.textContent = tab.text;
      link.appendChild(text);
      nav.appendChild(link);
    });
    document.body.appendChild(nav);
    document.body.classList.add('app-tabs');
  }

  // The trail page's breadcrumb is a round back arrow in the app, so it goes
  // back to where you came from (the map, Saved) rather than to the trail list.
  document.addEventListener('click', (event) => {
    const back = event.target.closest && event.target.closest('#tdBreadcrumb');
    if(!back || history.length < 2) return;
    let fromHere = false;
    try { fromHere = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch(_) {}
    if(!fromHere) return;
    event.preventDefault();
    history.back();
  });

  if(document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);
})();
