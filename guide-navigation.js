(function(){
  // Script-written wording goes through i18n.js; the English sentence is its own key.
  function tx(text, vars){
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
  }
  const params = new URLSearchParams(window.location.search);
  const from = params.get('from');
  const validTrailReturn = from && /^trail\.html\?id=[a-z0-9._-]+(?:&tab=(?:overview|safety|reviews))?$/i.test(from);
  const guideBody = document.querySelector('.gp-body');
  const rootPrefix = guideBody ? '../' : '';

  if(validTrailReturn && guideBody){
    const back = document.createElement('a');
    back.className = 'guide-context-return';
    back.href = rootPrefix + from;
    back.textContent = tx('← Back to trail details');
    guideBody.insertBefore(back, guideBody.firstChild);
  }

  if(validTrailReturn && guideBody){
    guideBody.querySelectorAll('a[href]').forEach(link => {
      const raw = link.getAttribute('href');
      if(!raw || /^(?:https?:|mailto:|tel:|#|\.\.\/trail\.html|\.\.\/browse-trails\.html)/i.test(raw)) return;
      if(!/^(?:[a-z0-9._-]+\.html|\.\.\/safety-guide\.html)(?:#.*)?$/i.test(raw)) return;
      const hashAt = raw.indexOf('#');
      const page = hashAt >= 0 ? raw.slice(0, hashAt) : raw;
      const hash = hashAt >= 0 ? raw.slice(hashAt) : '';
      link.href = page + '?from=' + encodeURIComponent(from) + hash;
    });
  }

  function slug(text, index){
    const clean = String(text || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return 'section-' + (clean || index + 1);
  }

  function activeArticleBody(){
    if(guideBody) return guideBody;
    return document.querySelector('.guide-article [data-lang-block]:not([hidden])');
  }

  function cachedSignedInState(){
    if(window.DoloPawsAuth && window.DoloPawsAuth.currentUser) return true;
    try {
      const raw = localStorage.getItem('dolopaws-profile-summary');
      const summary = raw ? JSON.parse(raw) : null;
      return !!(summary && summary.uid);
    } catch(error){
      return false;
    }
  }

  function syncFindTrailAction(signedIn){
    const member = typeof signedIn === 'boolean' ? signedIn : cachedSignedInState();
    document.querySelectorAll('[data-safety-find-trail]').forEach(link => {
      const copy = link.querySelector('[data-safety-find-copy]');
      link.setAttribute('href', member ? '../browse-trails.html' : '../?wizard=1');
      link.setAttribute('aria-label', member
        ? tx('Find your trail: explore all matches')
        : tx('Find your trail: add your dog'));
      if(copy) copy.textContent = member ? tx('Explore all matches') : tx('Add your dog');
    });
  }

  syncFindTrailAction();
  window.addEventListener('dolopaws-auth-changed', event => {
    syncFindTrailAction(!!(event.detail && event.detail.user));
  });
  window.addEventListener('dolopaws-profile-summary-changed', event => {
    const summary = event.detail && event.detail.summary;
    syncFindTrailAction(!!(summary && summary.uid));
  });
  window.addEventListener('storage', event => {
    if(event.key === 'dolopaws-profile-summary') syncFindTrailAction();
  });

  function buildPageNav(){
    document.querySelectorAll('.guide-page-nav[data-generated]').forEach(nav => nav.remove());
    const body = activeArticleBody();
    if(!body) return;
    const headings = guideBody
      ? Array.from(body.children).filter(el => el.tagName === 'H2')
      : Array.from(body.querySelectorAll(':scope > .guide-section > h2'));
    if(headings.length < 3) return;

    const used = new Set();
    headings.forEach((heading, index) => {
      let id = heading.id || slug(heading.textContent, index);
      let unique = id, suffix = 2;
      while(used.has(unique) || (document.getElementById(unique) && document.getElementById(unique) !== heading)) unique = id + '-' + suffix++;
      heading.id = unique;
      heading.classList.add('guide-anchor');
      used.add(unique);
    });

    const isItalian = body.getAttribute('data-lang-block') === 'it';
    const nav = document.createElement('nav');
    nav.className = 'guide-page-nav';
    nav.dataset.generated = 'true';
    nav.setAttribute('aria-label', isItalian ? 'In questa pagina' : tx('On this page'));
    // Built as nodes, not an HTML string: heading text goes back in as text.
    const label = document.createElement('span');
    label.className = 'guide-page-nav__label';
    label.textContent = isItalian ? 'In questa pagina' : tx('On this page');
    const links = document.createElement('div');
    links.className = 'guide-page-nav__links';
    headings.forEach(h => {
      const link = document.createElement('a');
      link.href = '#' + h.id;
      link.textContent = h.textContent.trim();
      links.appendChild(link);
    });
    nav.append(label, links);
    const back = body.querySelector(':scope > .guide-context-return');
    body.insertBefore(nav, back ? back.nextSibling : body.firstChild);
  }

  buildPageNav();
  const langBlocks = document.querySelectorAll('.guide-article [data-lang-block]');
  if(langBlocks.length){
    const observer = new MutationObserver(buildPageNav);
    langBlocks.forEach(block => observer.observe(block, { attributes:true, attributeFilter:['hidden'] }));
  }
})();
