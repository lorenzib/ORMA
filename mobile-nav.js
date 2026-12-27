(function(){
  // The dog drawn in place of an initial when a dog has no name and no photo.
  // Same drawing as ORMAIcons.print('dog'), in the avatar's text colour.
  const DOG_AVATAR_SVG = '<svg class="orma-dog-avatar" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5.2C16 5.2 18.2 7.6 18.2 11.2 18.2 15.8 15.6 19.2 12 19.2 8.4 19.2 5.8 15.8 5.8 11.2 5.8 7.6 8 5.2 12 5.2ZM8 6.3C5.2 4.8 2.8 7 3.3 10.8 3.6 13.4 4.9 15 6.2 14.3M16 6.3C18.8 4.8 21.2 7 20.7 10.8 20.4 13.4 19.1 15 17.8 14.3M12 15.6v.9M9.9 16.6c.7.9 1.6.8 2.1-.1.5.9 1.4 1 2.1.1" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.85 11a0.75 0.75 0 1 0 1.5 0a0.75 0.75 0 1 0 -1.5 0M13.65 11a0.75 0.75 0 1 0 1.5 0a0.75 0.75 0 1 0 -1.5 0M10.8 13.4h2.4a.45.45 0 0 1 .33.76l-1.2 1.25a.45.45 0 0 1-.66 0l-1.2-1.25a.45.45 0 0 1 .33-.76Z" fill="currentColor"/></svg>';
  window.ormaDogAvatarSvg = DOG_AVATAR_SVG;
  // Script-written wording goes through i18n.js; the English sentence is its own key.
  function tx(text, vars){
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
  }

  const navigationScript=document.currentScript;
  if(!window.ORMADeviceHandoff&&navigationScript&&navigationScript.src&&!document.querySelector('script[data-orma-device-handoff]')){
    const handoffScript=document.createElement('script');
    handoffScript.src=new URL('device-handoff.js?v=20261214-1',navigationScript.src).href;
    handoffScript.defer=true;
    handoffScript.dataset.ormaDeviceHandoff='true';
    document.head.appendChild(handoffScript);
  }
  const pathName=window.location.pathname;
  if(/\/trails\/[^/]+\.html$/.test(pathName)||/\/trail\.html$/.test(pathName)){
    // Beside this script, wherever the page sits (/trails/, /it/trails/).
    const prefix=pathName.includes('/trails/')?'../':'';
    const beside=(file)=>navigationScript&&navigationScript.src?new URL(file,navigationScript.src).href:prefix+file;
    // The locator turns a tapped point into a km along the route, and both the
    // report control and the warning cards need it. Deferred scripts run in the
    // order they are added, so it is in place before trail-hazards.js asks.
    const locationScript=document.createElement('script');
    locationScript.src=beside('hazard-location.js?v=20260908-1');
    locationScript.defer=true;document.head.appendChild(locationScript);
    const hazardScript=document.createElement('script');
    hazardScript.src=beside('trail-hazards.js?v=20261207-1');
    hazardScript.defer=true;document.head.appendChild(hazardScript);
  }
  function installSkipLink(){
    if(!document.body || document.querySelector('.dp-skip-link')) return;
    const link = document.createElement('a');
    link.className = 'dp-skip-link';
    link.href = '#mainContent';
    link.textContent = copy('mobile.skip', 'Skip to main content');
    link.setAttribute('data-i18n', 'mobile.skip');
    const resolveTarget = () => {
      const candidates = Array.from(document.querySelectorAll('main, [data-main-content], #newCustomerHomepage, #returningCustomerHomepage'));
      const target = candidates.find(element => !element.hidden) || candidates[0];
      if(!target) return null;
      if(!target.id) target.id = 'mainContent';
      link.href = '#' + target.id;
      return target;
    };
    link.addEventListener('focus', resolveTarget);
    link.addEventListener('click', event => {
      const target = resolveTarget();
      if(!target) return;
      event.preventDefault();
      if(!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus();
      history.replaceState(null, '', link.href);
    });
    document.body.insertBefore(link, document.body.firstChild);
  }

  installSkipLink();

  // Retire the former full-width pre-footer promotion everywhere. Older
  // cached builds inserted this block at runtime, so remove it defensively
  // as well as no longer creating it in the current navigation shell.
  function removeLegacyPrefooter(root){
    if(!root) return;
    if(root.matches && root.matches('.hp-prefooter')) root.remove();
    if(root.querySelectorAll){
      root.querySelectorAll('.hp-prefooter').forEach(element => element.remove());
    }
  }

  removeLegacyPrefooter(document);

  function installAlpinePlantsFooterLink(){
    document.querySelectorAll('.hp-footer-links').forEach(group => {
      const breedLink = Array.from(group.querySelectorAll('a[href]'))
        .find(link => /guides\/breed-group-caveats\.html$|breed-group-caveats\.html$/.test(link.getAttribute('href') || ''));
      if(!breedLink || group.querySelector('a[href$="alpine-plants-for-dogs.html"]')) return;
      const link = document.createElement('a');
      link.href = (breedLink.getAttribute('href') || '').replace('breed-group-caveats.html', 'alpine-plants-for-dogs.html');
      link.textContent = copy('mobile.alpinePlants', 'Alpine plants guide');
      link.setAttribute('data-i18n', 'mobile.alpinePlants');
      group.appendChild(link);
    });
  }

  installAlpinePlantsFooterLink();

  function hasDogProfile(summary){
    if(!summary || typeof summary !== 'object') return false;
    if(summary.hasProfile === true) return true;
    return Array.isArray(summary.dogs) && summary.dogs.length > 0;
  }

  function pendingDogProfile(){
    try {
      const profile = JSON.parse(localStorage.getItem('dolopaws-pending-dog-profile') || 'null');
      const name = profile && typeof profile.name === 'string' ? profile.name.trim().slice(0, 40) : '';
      return name ? { name } : null;
    } catch(error){ return null; }
  }

  function currentReturnTarget(){
    const path = window.location.pathname.replace(/^\/+/, '');
    const page = !path || path === 'index.html' ? '/' : path;
    return page === '/' ? page : page + window.location.search + window.location.hash;
  }

  function addDogAccountHref(){
    // The Italian home page is a folder; the account page returns to pages.
    const target = currentReturnTarget().replace(/^it\/(?=$|[?#])/, 'it/index.html');
    return '/account.html?mode=add&next=' + encodeURIComponent(target);
  }

  // The guest wizard lives on the homepage. Without a way back, adding a dog
  // from a trail page dropped the reader on the trail list and never showed
  // them that trail's score for their dog. A half-finished save or GPX
  // action is left behind: it asked for a login the reader did not give.
  function guestWizardHref(){
    const target = currentReturnTarget();
    // An Italian page asks the questions on the Italian home page and comes
    // back to the Italian page (its address keeps the it/ in front: Italian
    // pages resolve links from the site root).
    const italian = /^it(?:\/|$)/.test(target);
    const home = italian ? '/it/' : '/';
    if(target === '/' || /^it\/?(?:index\.html)?(?:[?#]|$)/.test(target)) return home + '?wizard=1';
    // String surgery, not new URL(): the native app and framed pages report an
    // origin of "null", and a throw here would take the whole banner with it.
    const hashAt = target.indexOf('#');
    const hash = hashAt >= 0 ? target.slice(hashAt) : '';
    const [page, query = ''] = (hashAt >= 0 ? target.slice(0, hashAt) : target).split('?');
    if(!/\.html$/.test(page)) return home + '?wizard=1';
    const params = new URLSearchParams(query);
    params.delete('action');
    const search = params.toString();
    return home + '?wizard=1&next=' + encodeURIComponent(page + (search ? '?' + search : '') + hash);
  }

  function installDogProfileBanner(){
    const topnav = document.querySelector('.topnav');
    const personalisedHomepageHeader = document.querySelector('#returningCustomerHomepage .li-top');
    const existingBanner = document.querySelector('.dog-profile-banner');
    if(existingBanner){
      if(personalisedHomepageHeader && personalisedHomepageHeader.nextElementSibling !== existingBanner){
        personalisedHomepageHeader.parentNode.insertBefore(existingBanner, personalisedHomepageHeader.nextSibling);
      }
      return existingBanner;
    }
    // A page with its own dog line keeps it, except where it says the save
    // banner wins once a guest has named their dog (Trails, owner 7 Dec).
    if(document.querySelector('[data-hide-dog-profile-banner]')) return null;
    const inline = document.querySelector('[data-inline-dog-profile]');
    if(inline && !(inline.hasAttribute('data-save-banner-when-pending') && pendingDogProfile() && !authSummary())) return null;
    const homepageGuestBanner = document.querySelector('.hp-guestbar--homepage');

    const banner = document.createElement('section');
    banner.className = 'dog-profile-banner';
    banner.hidden = true;
    banner.setAttribute('aria-labelledby', 'dogProfileBannerTitle');

    const inner = document.createElement('div');
    inner.className = 'dog-profile-banner__inner';
    const copyBlock = document.createElement('div');
    copyBlock.className = 'dog-profile-banner__copy';
    const kicker = document.createElement('p');
    kicker.className = 'dog-profile-banner__kicker';
    const title = document.createElement('h2');
    title.id = 'dogProfileBannerTitle';
    const description = document.createElement('p');
    copyBlock.append(kicker, title, description);

    const profile = document.createElement('a');
    profile.className = 'dog-profile-banner__action hp-dog-profile-cta';
    profile.href = guestWizardHref();
    profile.addEventListener('click', event => {
      if(profile.dataset.action !== 'save-pending-dog') return;
      event.preventDefault();
      const next = window.location.pathname.split('/').pop() + window.location.search + window.location.hash;
      if(window.DoloPawsAuthUI && typeof window.DoloPawsAuthUI.openSignup === 'function'){
        // Same words as the Trails page's "Keep {name}'s walks" card.
        const pending = pendingDogProfile();
        const i18n = window.DoloPawsI18n;
        window.DoloPawsAuthUI.openSignup({
          next,
          title: pending ? copy('mobile.banner.save', 'Save {name}’s profile', { name: pending.name }) : '',
          hint: i18n && typeof i18n.phrase === 'function' ? i18n.phrase('Free, and takes a few seconds.') : 'Free, and takes a few seconds.',
        });
        return;
      }
      const account = document.getElementById('accountBtn');
      if(account) account.click();
    });
    inner.append(copyBlock, profile);
    banner.appendChild(inner);
    // A guest with a named dog sees the guest homepage, not the member one
    // the personalised header belongs to: the banner goes under the top bar.
    const guestWithDog = !!pendingDogProfile() && !authSummary();
    if(personalisedHomepageHeader && !guestWithDog) personalisedHomepageHeader.parentNode.insertBefore(banner, personalisedHomepageHeader.nextSibling);
    else if(topnav) topnav.parentNode.insertBefore(banner, topnav.nextSibling);
    else document.body.insertBefore(banner, document.body.firstChild);

    function sync(summary, signedIn){
      const current = arguments.length ? summary : authSummary();
      const member = arguments.length > 1 ? signedIn : !!current;
      const pending = member ? null : pendingDogProfile();
      // Words come from the dictionary when the page has loaded i18n.js; the
      // English literal stands until then (and in tests), and the i18n-ready
      // listener below re-runs this so a late dictionary still wins.
      kicker.textContent = copy('mobile.banner.kicker', 'Personalised trail matching');
      if(pending){
        const saveLabel = copy('mobile.banner.save', 'Save {name}’s profile', { name: pending.name });
        title.textContent = saveLabel;
        description.textContent = copy('mobile.banner.saveCopy', '{name}’s matches are ready on this device. Create a free account to keep the profile.', { name: pending.name });
        profile.textContent = saveLabel;
        profile.href = '#save-dog-profile';
        profile.dataset.action = 'save-pending-dog';
      }else{
        title.textContent = copy('hp.guest.addDog', 'Add your dog');
        description.textContent = copy('hp.guest.medium.sub', 'Add your dog for personalised matches. Create a free account only when you choose to save.');
        profile.textContent = copy('hp.guest.addDog', 'Add your dog');
        profile.href = member ? addDogAccountHref() : guestWizardHref();
        delete profile.dataset.action;
      }
      // The guest homepage already ships the exact prompt and its button
      // opens the in-place wizard. Keep this shared copy ready but hidden
      // until that same page becomes a signed-in/no-dog experience.
      // A guest who named their dog is asked to save it on the homepage too
      // (owner, 7 Dec 2026); without a dog, the homepage's own bar asks.
      banner.hidden = hasDogProfile(current) || (!!homepageGuestBanner && !member && !pending);
    }
    sync();
    window.addEventListener('dolopaws-i18n-ready', () => sync(), { once:true });
    window.addEventListener('dolopaws-auth-changed', event => {
      const user = event.detail && event.detail.user;
      sync(user ? authSummary() : null, !!user);
    });
    window.addEventListener('dolopaws-profile-summary-changed', event => {
      const summary = event.detail && event.detail.summary;
      sync(summary, !!summary);
    });
    window.addEventListener('dolopaws-dog-profile-saved', () => {
      sync({ hasProfile:true });
    });
    window.addEventListener('storage', event => {
      if(event.key === 'dolopaws-profile-summary'){
        const summary = authSummary();
        sync(summary, !!summary);
      }
    });
    return banner;
  }

  installDogProfileBanner();

  function installFocusedFooter(){
    document.querySelectorAll('footer.hp-footer').forEach(footer => {
      if(footer.dataset.focusedFooter === 'true') return;
      footer.dataset.focusedFooter = 'true';

      const groups = footer.querySelectorAll('.hp-footer-grid > div');
      const groupTitles = ['',['footer.explore','Trails'],['footer.dogCare','Dog safety'],['footer.yourWalks','My walks'],['','ORMA']];
      groups.forEach((group, index) => {
        const heading = group.querySelector(':scope > .hp-footer-h');
        const title = groupTitles[index];
        if(heading && title) heading.textContent = title[0] ? copy(title[0], title[1]) : title[1];
      });

      // Draw a route had no way in outside the map buttons: it joins Record a
      // walk under My walks, on every page, without touching their markup.
      const walkLinks = groups[3]?.querySelector('.hp-footer-links');
      const recordLink = walkLinks && Array.from(walkLinks.querySelectorAll('a[href]'))
        .find(item => (item.getAttribute('href') || '').endsWith('walk.html'));
      if(recordLink && !walkLinks.querySelector('a[href$="route-planner.html"]')){
        const draw = document.createElement('a');
        draw.href = (recordLink.getAttribute('href') || '').replace(/walk\.html$/, 'route-planner.html');
        draw.textContent = copy('footer.drawRoute', 'Draw a route');
        recordLink.after(draw);
      }

      // A guest's column is about what works without an account (owner,
      // 10 Dec 2026): no My walks (a log-in prompt) and no Saved trails;
      // Downloaded trails reads Offline maps, and the last line asks them to
      // log in. syncMemberLinks() switches it when auth state is known.
      if(walkLinks){
        groups[3].querySelector(':scope > .hp-footer-h')?.setAttribute('data-member-heading', '');
        const links = Array.from(walkLinks.querySelectorAll('a[href]'));
        const byPage = page => links.find(item => (item.getAttribute('href') || '').split(/[?#]/)[0].endsWith(page));
        const journal = byPage('journal.html');
        [journal, byPage('saved.html')].forEach(link => link && link.setAttribute('data-member-only', ''));
        byPage('downloads.html')?.setAttribute('data-downloads-link', '');
        if(journal && !walkLinks.querySelector('[data-guest-only]')){
          const login = document.createElement('a');
          login.href = journal.getAttribute('href') || 'journal.html';
          login.setAttribute('data-guest-only', '');
          login.addEventListener('click', event => {
            const headerLogin = document.getElementById('accountBtn');
            if(!headerLogin) return;
            event.preventDefault();
            headerLogin.click();
          });
          walkLinks.appendChild(login);
        }
      }

      const companyLinks = groups[4]?.querySelector('.hp-footer-links');

      const base = footer.querySelector('.hp-footer-base');
      const socialRow = footer.querySelector('.hp-footer-social-row');
      if(base){
        const copyright = base.querySelector('span');
        const legal = document.createElement('div');
        legal.className = 'hp-footer-legal';
        if(copyright) legal.appendChild(copyright);
        if(companyLinks){
          ['privacy.html','terms.html'].forEach(destination => {
            const link = Array.from(companyLinks.querySelectorAll('a[href]'))
              .find(item => (item.getAttribute('href') || '').endsWith(destination));
            if(link) legal.appendChild(link);
          });
        }
        base.replaceChildren();
        if(socialRow){
          socialRow.setAttribute('aria-label', tx('ORMA social channels'));
          base.appendChild(socialRow);
        }
        base.appendChild(legal);
        // The English guides do not load i18n.js, which adds this link on
        // every other page, so they had no way to Italian (audit, 20 Dec 2026).
        const guide = /^\/guides\/[\w-]+\.html$/.exec(window.location.pathname || '');
        if(guide && !window.DoloPawsI18n && !legal.querySelector('.footer-lang')){
          const other = document.createElement('a');
          other.className = 'footer-lang';
          other.lang = 'it';
          other.href = '/it' + guide[0];
          // A language is named in itself, never translated.
          const ownName = 'Italiano';
          other.textContent = ownName;
          other.setAttribute('aria-label', 'Leggi ORMA in italiano');
          other.addEventListener('click', () => { try { localStorage.setItem('dolopaws-lang', 'it'); } catch(e){} });
          legal.appendChild(other);
        }
      }
      footer.querySelector('.hp-footer-connect')?.remove();

      // Phones (4 Dec audit): the four lists fold under their headings, so
      // the footer is about half a screen instead of two. Wider screens keep
      // the plain headings.
      const phone = typeof window.matchMedia === 'function' ? window.matchMedia('(max-width:700px)') : null;
      const folds = [];
      groups.forEach((group, index) => {
        const heading = group.querySelector(':scope > .hp-footer-h');
        const links = group.querySelector(':scope > .hp-footer-links');
        if(index === 0 || !heading || !links) return;
        if(!links.id) links.id = 'hpFooterLinks' + index;
        const toggle = () => {
          if(!phone || !phone.matches) return;
          const open = group.classList.toggle('is-open');
          heading.setAttribute('aria-expanded', String(open));
        };
        heading.addEventListener('click', toggle);
        heading.addEventListener('keydown', event => {
          if(event.key !== 'Enter' && event.key !== ' ') return;
          event.preventDefault();
          toggle();
        });
        folds.push({ group, heading, links });
      });
      const syncFold = () => {
        const on = !!(phone && phone.matches);
        footer.classList.toggle('hp-footer--fold', on);
        // Short utility pages end in a strip, not a full-height footer: on
        // Saved or Journal the footer was taller than the page above it.
        const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
        footer.classList.toggle('hp-footer--short', on && /^(saved|journal|downloads|notifications|account)\.html$/.test(file));
        folds.forEach(({ group, heading, links }) => {
          if(on){
            heading.setAttribute('role', 'button');
            heading.setAttribute('tabindex', '0');
            heading.setAttribute('aria-controls', links.id);
            heading.setAttribute('aria-expanded', String(group.classList.contains('is-open')));
          }else{
            ['role','tabindex','aria-controls','aria-expanded'].forEach(name => heading.removeAttribute(name));
            group.classList.remove('is-open');
          }
        });
      };
      syncFold();
      if(phone && phone.addEventListener) phone.addEventListener('change', syncFold);
    });
  }

  installFocusedFooter();

  // Saved and My walks are a member's links (owner, 10 Dec 2026). The header
  // decides who is signed in and calls this on every render; the footer and
  // the phone tab bar follow. `display` rather than `hidden`, because their
  // own CSS sets a display that would beat the attribute.
  let memberLinksState = !!authSummary();
  function syncMemberLinks(member){
    memberLinksState = !!member;
    // Hearts are a member's too (owner, 15 Dec 2026): the stylesheet hides
    // every Save heart while this class says nobody is signed in. A guest
    // class, not a member one, so a stale cached copy of either file leaves
    // the hearts showing rather than taking them from a member.
    document.documentElement.classList.toggle('orma-guest', !member);
    const show = (el, on) => { el.style.display = on ? '' : 'none'; };
    document.querySelectorAll('footer.hp-footer').forEach(footer => {
      footer.querySelectorAll('[data-member-only]').forEach(el => show(el, member));
      footer.querySelectorAll('[data-guest-only]').forEach(el => {
        show(el, !member);
        el.textContent = copy('footer.guestLogin', 'Log in to keep your walks');
      });
      footer.querySelectorAll('[data-member-heading]').forEach(el => {
        el.textContent = member ? copy('footer.yourWalks', 'My walks') : copy('footer.guestWalks', 'On the trail');
      });
      footer.querySelectorAll('[data-downloads-link]').forEach(el => {
        el.textContent = copy('footer.offlineMaps', 'Offline maps');
      });
    });
  }
  syncMemberLinks(memberLinksState);

  function secureBlankLinks(root){
    const links = [];
    if(root && root.matches && root.matches('a[target="_blank"]')) links.push(root);
    if(root && root.querySelectorAll) links.push(...root.querySelectorAll('a[target="_blank"]'));
    links.forEach(link => {
      const rel = new Set((link.getAttribute('rel') || '').split(/\s+/).filter(Boolean));
      rel.add('noopener');
      link.setAttribute('rel', Array.from(rel).join(' '));
    });
  }

  secureBlankLinks(document);
  if(document.body && typeof MutationObserver !== 'undefined'){
    new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => {
      removeLegacyPrefooter(node);
      secureBlankLinks(node);
    })))
      .observe(document.body, { childList:true, subtree:true });
  }

  // ================= AUTH-AWARE HEADER =================
  // Every page ships the logged-out header statically (dark bar with a
  // "Log in" pill). When the cached auth summary written by firebase-init.js
  // says someone is signed in, the link row is rebuilt into the member
  // header, same dark bar, same links (Browse all Trails · Collections ·
  // Safety guide · Settings), with the bell and the dog pill in place of
  // the login pill (2026-07 design revamp). The static trail/guide pages
  // carry no Firebase by design, so the localStorage summary is the only
  // signal there; pages with live auth re-render on `dolopaws-auth-changed`.
  const navEl = document.querySelector('.topnav');
  const linksEl = navEl && navEl.querySelector('.links');

  // The guest context bar follows the sticky navigation. Its offset is
  // measured rather than hard-coded so it remains correct when the header
  // wraps on tablets or changes height after authentication.
  function syncStickyNavOffset(){
    if(!navEl) return;
    const height = Math.ceil(navEl.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--topnav-sticky-offset', height + 'px');
  }

  syncStickyNavOffset();
  window.addEventListener('resize', syncStickyNavOffset);
  // Border box, because the iPhone app makes room for the clock with a top
  // border that appears after the first measurement.
  if(navEl && typeof ResizeObserver !== 'undefined'){
    new ResizeObserver(syncStickyNavOffset).observe(navEl, { box:'border-box' });
  }

  function copy(key, fallback, vars){
    let value = typeof window.t === 'function' ? window.t(key, vars) : fallback;
    if(value === key) value = fallback;
    Object.keys(vars || {}).forEach(name => { value = String(value).split('{' + name + '}').join(vars[name]); });
    return value;
  }

  // ================= THE TOP BAR (owner, 5 Dec: option C) =================
  // One green bar on every page: the logo, a white search pill (magnifier and
  // "Search trails"), the five sections, then Record a walk, the
  // bell and the dog pill, or Log in for a guest. Phones keep the logo, the
  // search and the dog; the sections move to a tab bar along the bottom.
  // Simple line drawings, never emoji (owner's design rules).
  const TOPBAR_PATHS = {
    search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    pin:'<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>',
    caret:'<path d="m7 10 5 5 5-5"/>',
    record:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/>',
    trails:'<path d="m3 19 6-11 4 6 3-4 5 9Z"/>',
    book:'<path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4Zm16 0h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6Z"/>',
    heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
    walks:'<path d="M5 18c3-1 4-4 7-4s4 3 7 4"/><circle cx="8" cy="8" r="1.6"/><circle cx="16" cy="8" r="1.6"/>',
  };
  function topbarIcon(name, size){
    return '<svg class="topbar-icon" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + TOPBAR_PATHS[name] + '</svg>';
  }

  // The bar's search is the Trails page's search: it sends ?search= to
  // browse-trails.html, the parameter that page already reads
  // (discovery-state.js). On the Trails page itself it drives the page's own
  // box instead of reloading. The pill holds only the search (owner, 5 Dec):
  // the area stays a filter on the Trails page.
  function installTopbarSearch(host, after, prefix, homeSearch){
    if(!host || host.querySelector(':scope > .topbar-search')) return null;
    const italian = /^\/it\//.test(window.location.pathname);
    // One Explore screen (owner, 11 Dec 2026): the list on the homepage is
    // the only one, at index.html?view=explore for everyone.
    const target = italian ? '/it/' : prefix + 'index.html';
    const form = document.createElement('form');
    form.className = 'topbar-search';
    form.setAttribute('role', 'search');
    form.method = 'get';
    form.action = target;

    const field = document.createElement('label');
    field.className = 'topbar-field';
    field.innerHTML = topbarIcon('search', 20);
    const input = document.createElement('input');
    input.type = 'search';
    input.name = 'search';
    input.autocomplete = 'off';
    input.setAttribute('enterkeyhint', 'search');
    input.setAttribute('data-i18n-ph', 'topbar.search.ph');
    input.setAttribute('data-i18n-aria-label', 'topbar.search.ph');
    field.appendChild(input);
    const view = document.createElement('input');
    view.type = 'hidden';
    view.name = 'view';
    view.value = 'explore';
    form.append(view, field);

    function relabel(){
      const words = copy('topbar.search.ph', 'Search trails');
      input.placeholder = words;
      input.setAttribute('aria-label', words);
    }
    relabel();
    window.addEventListener('dolopaws-i18n-ready', relabel, { once:true });

    // One search box per page (owner, 11 Dec 2026): on the signed-in
    // homepage the bar's search drives that page's list too, and the page's
    // own box is hidden (styles.css), as on Trails.
    const pageSearch = homeSearch || document.getElementById('browseSearch');
    if(pageSearch){
      document.body.classList.add(homeSearch ? 'topbar-drives-home-search' : 'topbar-drives-page-search');
      // index.html holds a visitor's homepage too: there the bar's search
      // opens Trails as on any other page.
      const drives = () => !homeSearch || document.body.dataset.homepageView === 'returning';
      const syncFromPage = () => { if(drives() && document.activeElement !== input) input.value = pageSearch.value; };
      input.addEventListener('input', () => {
        if(!drives()) return;
        pageSearch.value = input.value;
        pageSearch.dispatchEvent(new Event('input', { bubbles:true }));
      });
      form.addEventListener('submit', event => {
        if(!drives()) return;
        event.preventDefault();
        pageSearch.value = input.value;
        const go = document.getElementById('browseSearchBtn');
        if(go) go.click();
        else pageSearch.dispatchEvent(new Event('input', { bubbles:true }));
      });
      // The page reads ?search= once its own script has run, and a "Did you
      // mean" answer or the back button changes the box later.
      if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(syncFromPage, 0));
      else setTimeout(syncFromPage, 0);
      window.addEventListener('load', syncFromPage);
      window.addEventListener('popstate', () => setTimeout(syncFromPage, 0));
      document.addEventListener('click', () => setTimeout(syncFromPage, 0));
    }
    if(after && after.parentNode === host) after.after(form);
    else host.insertBefore(form, host.firstChild);
    return form;
  }

  function authSummary(){
    // firebase-init.js keeps the summary it last wrote in memory too: a full
    // localStorage refuses the write, and the stored copy is then stale.
    const live = window.DoloPawsAuth && window.DoloPawsAuth.profileSummary;
    if(live !== undefined) return live && typeof live === 'object' ? live : null;
    try {
      const raw = localStorage.getItem('dolopaws-profile-summary');
      if(!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch(e){ return null; }
  }

  function dogPhoto(){
    // Modern summaries carry every dog's photo and active ID. Never fall
    // through to another dog's cache when the active dog has no photo.
    try {
      const summary = authSummary();
      if(summary && Array.isArray(summary.dogs)){
        const active = summary.dogs.find(dog => dog.id === summary.activeDogId)
          || summary.dogs[0] || null;
        const photo = active && active.photo;
        return typeof photo === 'string' && photo.startsWith('data:image/') ? photo : null;
      }
      // Legacy single-dog summaries did not carry an ID or embedded photo.
      const exact = localStorage.getItem('dolopaws-dog-photo');
      if(typeof exact === 'string' && exact.startsWith('data:image/')) return exact;
      for(let i = 0; i < localStorage.length; i++){
        const key = localStorage.key(i);
        if(key && key.startsWith('dolopaws-dog-photo')){
          const v = localStorage.getItem(key);
          if(typeof v === 'string' && v.startsWith('data:image/')) return v;
        }
      }
      return null;
    } catch(e){ return null; }
  }

  // "We sent you a verification link", once, after a new account is made.
  function showVerifyNotice(){
    let email = '';
    try {
      email = sessionStorage.getItem('orma-verify-notice') || '';
      sessionStorage.removeItem('orma-verify-notice');
    } catch(err){}
    if(!email || !document.body) return;
    const note = document.createElement('div');
    note.className = 'dw-toast dw-toast--in';
    note.setAttribute('role', 'status');
    note.style.maxWidth = 'min(440px, calc(100vw - 32px))';
    note.style.textAlign = 'center';
    note.style.lineHeight = '1.45';
    note.textContent = copy('auth.verifySent', 'We sent a verification link to {email}. Open it to confirm your address.').replace('{email}', email);
    document.body.appendChild(note);
    setTimeout(() => note.remove(), 9000);
  }
  window.addEventListener('orma-verify-notice', showVerifyNotice);
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showVerifyNotice, { once:true });
  else showVerifyNotice();

  if(navEl && linksEl){
    const brand = navEl.querySelector('.brand');
    const brandHref = (brand && brand.getAttribute('href')) || '/';
    // Root-absolute brand href (the 404 page, served at any URL depth)
    // makes every rebuilt link root-absolute too.
    const prefix = brandHref.startsWith('/') ? '/' : (brandHref.startsWith('../') ? '../' : '');
    const parts = window.location.pathname.split('/').filter(Boolean);
    const pageFile = (parts[parts.length - 1] || 'index.html').toLowerCase().endsWith('.html')
      ? (parts[parts.length - 1] || 'index.html') : 'index.html';
    // Path relative to the site root, used for post-login return targets.
    const pagePath = parts.length > 1 ? parts.slice(-2).join('/') : pageFile;

    // The login control (button on modal pages, anchor on static pages) is
    // reused across renders so the listener auth-ui.js binds survives.
    const loginEl = linksEl.querySelector('#accountBtn, a.account-btn');

    // On the homepage both bars (a phone shows this one, a computer the
    // homepage's own) search the signed-in list in place.
    const homeList = document.querySelector('#returningCustomerHomepage #liSearch');
    installTopbarSearch(navEl, brand, prefix, homeList);
    // The signed-in homepage has its own copy of the bar (index.html .li-top,
    // which owns the What's new feed and the dog menu there); it gets the
    // same search.
    const homeBar = document.querySelector('#returningCustomerHomepage .li-top');
    if(homeBar) installTopbarSearch(homeBar, homeBar.querySelector('.li-brand'), prefix, homeList);

    function navItem(label, href, active, i18nKey){
      const a = document.createElement('a');
      a.href = prefix + href;
      a.textContent = i18nKey ? copy(i18nKey, label) : label;
      if(active){ a.classList.add('active'); a.setAttribute('aria-current', 'page'); }
      if(i18nKey) a.setAttribute('data-i18n', i18nKey);
      return a;
    }

    // The one list of trails: the homepage, which shows it to a member and,
    // with ?view=explore, to everyone (owner, 11 Dec 2026).
    // './' and not index.html: the homepage has one address (canonical-home-url).
    const EXPLORE_HREF = './?view=explore';
    function exploreHere(loggedIn){
      if(pageFile.toLowerCase() !== 'index.html') return false;
      return !!loggedIn || /[?&]view=(?:explore|returning)(?:&|$)/.test(window.location.search);
    }

    function activeKey(){
      const f = pageFile.toLowerCase();
      if(prefix && pagePath.startsWith('trails/')) return 'trails';
      if(prefix && pagePath.startsWith('guides/')) return 'safety';
      if(
        f === 'browse-trails.html' ||
        f === 'compare.html' ||
        f === 'trail.html'
      ) return 'trails';
      // Offline maps is the third tab of Saved (14 Dec 2026), so the bars
      // mark Saved there, not Journal.
      if(f === 'saved.html' || f === 'downloads.html') return 'saved';
      if(f === 'dog.html' || f === 'journal.html') return 'dog';
      // Collections are part of Explore now; the top bar still marks them.
      if(f === 'collections.html' || f === 'collection.html') return tabbarMode ? 'trails' : 'collections';
      // Drawing a route and the "recording is in the app" page are reached
      // from Explore and lead back to it (27 Dec 2026).
      if(f === 'route-planner.html' || f === 'walk.html') return 'trails';
      if(f === 'safety-guide.html') return 'safety';
      if(f === 'settings.html') return 'settings';
      if(f === 'about.html') return 'about';
      return '';
    }

    function bellSvg(){
      return '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>';
    }

    function buildBell(){
      const wrap = document.createElement('div');
      wrap.className = 'nav-bellwrap';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nav-bell';
      btn.setAttribute('aria-label', copy('mobile.notifications', 'Notifications'));
      btn.setAttribute('data-i18n-aria-label', 'mobile.notifications');
      btn.innerHTML = bellSvg();
      // Badge from the derived-feed count cached by notifications.js and the
      // logged-in homepage. No cache yet (first visit since the feed
      // shipped) means no badge, never a made-up number.
      let unseen = 0;
      try {
        const cached = parseInt(localStorage.getItem('dolopaws-notif-unread'), 10);
        if(!isNaN(cached)) unseen = cached;
      } catch(e){}
      function renderBadge(count){
        let badge = btn.querySelector('.nav-bell-badge');
        if(count > 0){
          if(!badge){
            badge = document.createElement('span');
            badge.className = 'nav-bell-badge';
            btn.appendChild(badge);
          }
          badge.textContent = String(count);
        } else if(badge){
          badge.remove();
        }
      }
      renderBadge(unseen);
      window.addEventListener('dolopaws-notifications-changed', event => {
        renderBadge(Number(event.detail && event.detail.unread) || 0);
      });
      wrap.appendChild(btn);
      btn.addEventListener('click', () => { window.location.href = prefix + 'account.html#notifications'; });
      return wrap;
    }

    // "Biscuit" → B, "Luna Belle" → LB: at most two letters.
    function dogInitials(name){
      return String(name || '').trim().split(/\s+/).filter(Boolean).slice(0, 2)
        .map(word => Array.from(word)[0].toUpperCase()).join('');
    }
    // The bar's button shows the dog's initials (owner, 6 Dec), or the dog
    // face when no dog is set up; the Switch dog rows keep the photos.
    function dogAvatarEl(name, size, suppliedPhoto, initialsOnly){
      const avatar = document.createElement('span');
      avatar.className = 'nav-user-avatar';
      avatar.setAttribute('aria-hidden', 'true');
      const photo = initialsOnly ? '' : (suppliedPhoto || dogPhoto());
      const initials = dogInitials(name);
      if(photo) avatar.style.backgroundImage = 'url(' + photo + ')';
      else if(initials) avatar.textContent = initials;
      else avatar.innerHTML = DOG_AVATAR_SVG;
      if(size){ avatar.style.width = avatar.style.height = size + 'px'; avatar.style.lineHeight = size + 'px'; }
      return avatar;
    }

    // Dog pill, the shared switcher pattern (map, journal, safety guide,
    // collections and the profile page all use this same control): avatar +
    // name opens a "Switch dog" panel; each dog card opens that dog's profile.
    // The cached account summary carries every dog plus the active id, so the
    // same switcher works on Firebase-backed and static pages.
    function buildAccountPill(name){
      const wrap = document.createElement('div');
      wrap.className = 'nav-userwrap';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nav-user';
      btn.setAttribute('aria-haspopup', 'true');
      btn.setAttribute('aria-expanded', 'false');
      const initialSummary = authSummary() || {};
      const initialDog = Array.isArray(initialSummary.dogs)
        ? initialSummary.dogs.find(dog => dog.id === initialSummary.activeDogId) : null;
      btn.appendChild(dogAvatarEl((initialDog && initialDog.name) || name, null, '', true));
      const label = document.createElement('span');
      label.className = 'nav-user-name';
      label.textContent = name || copy('nav.account', 'My account');
      if(!name) label.setAttribute('data-i18n', 'nav.account');
      btn.appendChild(label);
      const caret = document.createElement('span');
      caret.className = 'nav-user-caret';
      caret.setAttribute('aria-hidden', 'true');
      caret.innerHTML = topbarIcon('caret', 16);
      btn.appendChild(caret);

      const menu = document.createElement('div');
      menu.className = 'nav-dogmenu';
      menu.hidden = true;
      const kick = document.createElement('div');
      kick.className = 'nav-dogmenu-kick';
      kick.textContent = copy('mobile.switchDog', 'Switch dog');
      kick.setAttribute('data-i18n', 'mobile.switchDog');
      menu.appendChild(kick);

      const summary = authSummary() || {};
      const summaryMeta = [summary.breed, summary.fitness ? tx('{level} fitness', { level:summary.fitness }) : null]
        .filter(Boolean).join(' · ');
      const dogs = Array.isArray(summary.dogs) && summary.dogs.length
        ? summary.dogs
        : [{ name: name || summary.name || 'Your dog', meta: summary.meta || summaryMeta }];
      const activeId = summary.activeDogId || (dogs[0] && dogs[0].id);
      const activeName = (dogs.find(dog => dog.id === activeId) || {}).name || name || (dogs[0] && dogs[0].name);
      dogs.forEach(d => {
        const row = document.createElement('button');
        row.type = 'button';
        row.className = 'nav-dogmenu-row' + (d.id === activeId ? ' on' : '');
        row.setAttribute('aria-pressed', String(d.id === activeId));
        row.appendChild(dogAvatarEl(d.name, 32, d.photo));
        const txt = document.createElement('span');
        txt.style.cssText = 'flex:1;min-width:0;';
        const nm = document.createElement('b');
        nm.textContent = d.name;
        txt.appendChild(nm);
        const dogMeta = d.meta || [d.breed, d.fitness ? d.fitness + ' fitness' : null].filter(Boolean).join(' · ');
        if(dogMeta){
          const meta = document.createElement('small');
          meta.textContent = dogMeta;
          txt.appendChild(meta);
        }
        row.appendChild(txt);
        // "Switch dog" switches: the page reloads scored for that dog. Pages
        // without the account stack (static trail and guide pages) cannot
        // switch here, so they go through account.html, which makes the dog
        // named by ?dog= active. Editing has its own line below.
        row.addEventListener('click', async () => {
          setOpen(false);
          const auth = window.DoloPawsAuth;
          if(d.id && auth && typeof auth.selectDogProfile === 'function'){
            if(d.id === activeId) return;
            row.disabled = true;
            let switched = false;
            try { switched = await auth.selectDogProfile(d.id); } catch(error){ switched = false; }
            if(switched){ window.location.reload(); return; }
            row.disabled = false;
          }
          window.location.href = prefix + 'account.html?'
            + (d.id ? 'dog=' + encodeURIComponent(d.id) + '&' : '')
            + 'next=' + encodeURIComponent(pagePath);
        });
        menu.appendChild(row);
      });

      // Signed-in additions stay in the account profile experience. Guests
      // alone use the homepage wizard, where no remote write happens yet.
      const addLink = document.createElement('a');
      addLink.className = 'nav-dogmenu-manage';
      addLink.href = prefix + 'account.html?mode=add&next=' + encodeURIComponent(pagePath);
      addLink.textContent = copy('mobile.addDog', '＋ Add another dog');
      addLink.setAttribute('data-i18n', 'mobile.addDog');
      menu.appendChild(addLink);
      const editLink = document.createElement('a');
      editLink.className = 'nav-dogmenu-manage';
      editLink.href = prefix + 'account.html?'
        + (activeId ? 'dog=' + encodeURIComponent(activeId) + '&' : '')
        + 'next=' + encodeURIComponent(pagePath);
      editLink.textContent = activeName && activeName !== 'Your dog'
        ? copy('mobile.editDog', 'Edit {name}’s profile', { name:activeName })
        : copy('mobile.editDogGeneric', 'Edit dog profile');
      menu.appendChild(editLink);

      function menuDiv(){
        const div = document.createElement('div');
        div.className = 'nav-dogmenu-div';
        div.setAttribute('role', 'separator');
        return div;
      }
      function menuItem(html, href, i18nKey){
        const a = document.createElement('a');
        a.className = 'nav-dogmenu-item';
        a.href = prefix + href;
        a.innerHTML = html;
        if(i18nKey) a.setAttribute('data-i18n', i18nKey);
        return a;
      }
      // On a phone this menu is the dogs only (switch, add, edit): every
      // place and the account lines are in the menu button beside it
      // (audit, 20 Dec 2026). What follows is for the computer's menu, and
      // styles.css hides it on phones.
      const rest = el => { el.classList.add('nav-desk-only'); menu.appendChild(el); return el; };
      rest(menuDiv());
      // Saved and Offline maps are not repeated here (owner, 16 Dec 2026):
      // Saved is in the top bar, and it holds the offline maps.
      // No Record a walk here (owner, 18 Dec 2026): recording is in the app.
      rest(menuItem(copy('footer.drawRoute', 'Draw a route'), 'route-planner.html', 'footer.drawRoute'));
      // Recently viewed sits with the rest of this dog's things, as on the
      // desktop header. Shown only when there is something in it.
      const recent = recentTrails();
      if(recent.length){
        const recentKick = document.createElement('span');
        recentKick.className = 'nav-dogmenu-kick';
        recentKick.textContent = copy('mobile.recentlyViewed', 'Recently viewed');
        recentKick.setAttribute('data-i18n', 'mobile.recentlyViewed');
        rest(recentKick);
        recent.forEach(item => {
          // menuItem assigns innerHTML; a trail name is data, so it is set as
          // text, exactly as the group this replaced did.
          // Name on one line, the area under it, as on the homepage menu.
          const a = document.createElement('a');
          a.className = 'nav-dogmenu-item nav-dogmenu-recent';
          a.href = prefix + (window.DoloPawsRegionalData && window.DoloPawsRegionalData.trailHref ? window.DoloPawsRegionalData.trailHref(item.id) : 'trail.html?id=' + encodeURIComponent((window.DoloPawsRegionalData && window.DoloPawsRegionalData.slugFor ? window.DoloPawsRegionalData.slugFor(item.id) : (item.id))));
          const name = document.createElement('span');
          name.className = 'nav-dogmenu-recent-name';
          name.textContent = item.name;
          a.appendChild(name);
          if(item.area){
            const area = document.createElement('small');
            area.className = 'nav-dogmenu-recent-area';
            area.textContent = item.area;
            a.appendChild(area);
          }
          a.title = item.area ? item.name + ', ' + item.area : item.name;
          rest(a);
        });
      }
      rest(menuItem(copy('mobile.settings', 'Account settings'), 'account.html#details', 'mobile.settings'));
      rest(menuDiv());
      const logout = document.createElement('button');
      logout.type = 'button';
      logout.className = 'nav-dogmenu-item nav-dogmenu-logout nav-desk-only';
      logout.textContent = copy('mobile.logout', 'Log out');
      logout.setAttribute('data-i18n', 'mobile.logout');
      // One log out everywhere: the Account page's dialog, which asks whether
      // this browser keeps the downloaded trails and private walk records.
      // This button used to log out at once on some pages and only open
      // Settings on others.
      logout.addEventListener('click', () => {
        setOpen(false);
        window.location.href = prefix + 'account.html?logout=1';
      });
      menu.appendChild(logout);

      wrap.appendChild(btn);
      wrap.appendChild(menu);
      function setOpen(open){
        menu.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
      }
      btn.addEventListener('click', (e) => { e.stopPropagation(); setOpen(menu.hidden); });
      document.addEventListener('click', (e) => { if(!wrap.contains(e.target)) setOpen(false); });
      document.addEventListener('keydown', (e) => { if(e.key === 'Escape') setOpen(false); });
      return wrap;
    }

    // The last trails opened, listed in the dog menu.
    function recentTrails(){
      try{
        const list = JSON.parse(localStorage.getItem('orma-recent-trails-v1') || '[]');
        return Array.isArray(list) ? list.filter(item => item && item.id && item.name).slice(0, 3) : [];
      }catch(error){ return []; }
    }

    // Owner, 11 Dec 2026: phones and the app get a menu button at the top
    // right holding what a computer's top bar holds: Trails, Collections,
    // Dog safety, Saved and My walks. Collections and Dog safety had no place
    // in any phone menu, and a member's account was four taps away, so the
    // account's lines sit here too. Shown only at phone width (styles.css).
    function buildPhoneMenu(loggedIn, key){
      const wrap = document.createElement('div');
      wrap.className = 'nav-menuwrap';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nav-menubtn';
      btn.setAttribute('aria-haspopup', 'true');
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', copy('mobile.openMenu', 'Open menu'));
      btn.setAttribute('data-i18n-aria-label', 'mobile.openMenu');
      btn.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
      const menu = document.createElement('div');
      menu.className = 'nav-dogmenu nav-phonemenu';
      menu.hidden = true;
      function item(i18nKey, fallback, href, active){
        const a = document.createElement('a');
        a.className = 'nav-dogmenu-item';
        a.href = prefix + href;
        a.textContent = copy(i18nKey, fallback);
        a.setAttribute('data-i18n', i18nKey);
        if(active) a.setAttribute('aria-current', 'page');
        menu.appendChild(a);
      }
      function rule(){
        const div = document.createElement('div');
        div.className = 'nav-dogmenu-div';
        div.setAttribute('role', 'separator');
        menu.appendChild(div);
      }
      // In the app Trails is the Explore map, as its tab is.
      const inApp = document.documentElement.classList.contains('orma-app');
      item('topbar.tab.explore', 'Explore', inApp ? 'index.html' : EXPLORE_HREF, key === 'trails');
      item('saved.nav.collections', 'Collections', 'collections.html', key === 'collections');
      item('saved.nav.safety', 'Dog safety', 'safety-guide.html', key === 'safety');
      if(loggedIn) item('saved.nav.saved', 'Saved', 'saved.html', key === 'saved' && pageFile.toLowerCase() !== 'downloads.html');
      item('saved.nav.journal', 'Journal', 'journal.html', key === 'dog');
      item('mobile.offlineMaps', 'Offline maps', 'downloads.html', pageFile.toLowerCase() === 'downloads.html');
      // Draw a route had no way in on a phone but the dog button (audit, 20 Dec 2026).
      item('footer.drawRoute', 'Draw a route', 'route-planner.html', pageFile.toLowerCase() === 'route-planner.html');
      // The website has no Record tab (17 Dec 2026): recording is in the
      // app, and this line says so before the tap.
      if(!inApp){
        rule();
        item('mobile.recordInApp', 'Record a walk: get the app', 'walk.html', pageFile.toLowerCase() === 'walk.html');
      }
      // The app has no footer: its menu ends with what the website keeps
      // there (they were rows on the app's You screen until 14 Dec 2026).
      const aboutRows = () => {
        if(!inApp) return;
        rule();
        item('footer.about', 'About us', 'about.html', key === 'about');
        item('footer.contact', 'Contact', 'contact.html', pageFile.toLowerCase() === 'contact.html');
        item('footer.privacy', 'Privacy', 'privacy.html', pageFile.toLowerCase() === 'privacy.html');
        item('footer.terms', 'Terms', 'terms.html', pageFile.toLowerCase() === 'terms.html');
      };
      if(!loggedIn) aboutRows();
      if(loggedIn){
        rule();
        item('mobile.notifications', 'Notifications', 'account.html#notifications', false);
        // In the app the plain account address is the Journal (app-you.js),
        // so the list of sections had no way in: this line opens it (audit,
        // 20 Dec 2026).
        if(inApp) item('mobile.account', 'Account', 'account.html?sections=1', pageFile.toLowerCase() === 'account.html');
        else item('mobile.settings', 'Account settings', 'account.html#details', false);
        rule();
        item('mobile.logout', 'Log out', 'account.html?logout=1', false);
        aboutRows();
        // Phones have no bell: the unread count sits on the menu button and
        // beside Notifications (same cached count as the computer's bell).
        const row = menu.querySelector('a[href$="account.html#notifications"]');
        const renderCount = count => {
          let dot = btn.querySelector('.nav-menubtn-badge');
          let tag = row && row.querySelector('.nav-menu-count');
          if(count > 0){
            if(!dot){ dot = document.createElement('span'); dot.className = 'nav-menubtn-badge'; dot.setAttribute('aria-hidden', 'true'); btn.appendChild(dot); }
            if(row && !tag){ tag = document.createElement('span'); tag.className = 'nav-menu-count'; row.appendChild(tag); }
            if(tag) tag.textContent = String(count);
          } else {
            if(dot) dot.remove();
            if(tag) tag.remove();
          }
        };
        let unseen = 0;
        try {
          const cached = parseInt(localStorage.getItem('dolopaws-notif-unread'), 10);
          if(!isNaN(cached)) unseen = cached;
        } catch(e){}
        renderCount(unseen);
        window.addEventListener('dolopaws-notifications-changed', event => {
          renderCount(Number(event.detail && event.detail.unread) || 0);
        });
      }
      wrap.append(btn, menu);
      function setOpen(open){
        menu.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
      }
      btn.addEventListener('click', (e) => { e.stopPropagation(); setOpen(menu.hidden); });
      document.addEventListener('click', (e) => { if(!wrap.contains(e.target)) setOpen(false); });
      document.addEventListener('keydown', (e) => { if(e.key === 'Escape') setOpen(false); });
      return wrap;
    }

    function renderHeader(loggedIn, dogName){
      navEl.classList.toggle('nav-authed', !!loggedIn);
      syncMemberLinks(loggedIn);
      const key = activeKey() || (exploreHere(loggedIn) ? 'trails' : '');
      // Other scripts append their own widgets into .links (i18n.js adds
      // the language toggle on DOMContentLoaded). Rebuilding must not eat
      // them, so anything that isn't ours is kept and re-appended last.
      const extras = Array.from(linksEl.children).filter(el =>
        el !== loginEl && !el.matches('a, #accountBtn, .nav-bellwrap, .nav-userwrap, .nav-menuwrap'));
      linksEl.innerHTML = '';
      // Both states share the same link row now; only the right-hand
      // controls change (login pill vs bell + dog pill).
      // One name on every device: Explore (it was Trails here and Explore on
      // phones), and one list behind it.
      linksEl.appendChild(navItem('Explore', EXPLORE_HREF, key === 'trails', 'topbar.tab.explore'));
      linksEl.appendChild(navItem('Collections', 'collections.html', key === 'collections', 'saved.nav.collections'));
      linksEl.appendChild(navItem('Dog safety', 'safety-guide.html', key === 'safety', 'saved.nav.safety'));
      // Saved has its own place: it used to light up Trails in the header
      // while the footer filed it under My walks. It is a member's link: a
      // guest's header leaves it out (owner, 10 Dec 2026).
      if(loggedIn) linksEl.appendChild(navItem('Saved', 'saved.html', key === 'saved', 'saved.nav.saved'));
      // activeKey() files the journal under the dog's tab ('dog'): asking for
      // 'journal' here never lit My walks up (found 11 Dec 2026).
      linksEl.appendChild(navItem('Journal', 'journal.html', key === 'dog', 'saved.nav.journal'));
      if(loggedIn){
        // No Record a walk here (owner, 11 Dec 2026): a walk is recorded on
        // the phone you carry, so a computer's bar does not offer it. Phones
        // have Record in the tab bar; the footer keeps the hand-over link.
        linksEl.appendChild(buildBell());
        linksEl.appendChild(buildAccountPill(dogName));
      } else {
        // Login must open IN PLACE everywhere (desktop and mobile): pages
        // without auth-ui, the static trail/guide pages, whose markup
        // ships a plain homepage-login anchor, load the auth stack on
        // demand instead of navigating away.
        let authLoading = null;
        function openAuth(mode){
          if(mode === 'signup' && window.DoloPawsAuthUI.openSignup) window.DoloPawsAuthUI.openSignup();
          else window.DoloPawsAuthUI.openLogin();
        }
        function lazyOpenLogin(control, mode){
          if(window.DoloPawsAuthUI){ openAuth(mode); return; }
          if(authLoading) return;
          if('disabled' in control) control.disabled = true;
          function loadScript(src){
            return new Promise((resolve, reject) => {
              const s = document.createElement('script');
              s.src = prefix + src;
              s.onload = resolve;
              s.onerror = reject;
              document.body.appendChild(s);
            });
          }
          // i18n first, auth-ui's modal copy calls window.t().
          const script = loadScript('i18n.js?v=20261202-95')
            .then(() => loadScript('auth-ui.js?v=20261214-1'));
          // import() inside a classic script resolves against THIS script's
          // URL (the site root), not the page, resolve explicitly against
          // the document so ../ prefixes on trail pages work.
          const firebaseUrl = new URL((prefix || './') + 'firebase-init.js', document.baseURI).href;
          authLoading = Promise.all([import(firebaseUrl), script])
            .then(() => {
              if('disabled' in control) control.disabled = false;
              if(window.DoloPawsAuthUI) openAuth(mode);
            })
            .catch((err) => {
              // Offline or blocked: fall back to the homepage flow.
              console.warn('ORMA lazy login failed:', err);
              window.location.href = '/?view=' + (mode === 'signup' ? 'signup' : 'login') + '&next=' + encodeURIComponent(pagePath);
            });
        }
        // A page's own "Log in" / "Create a free account" buttons (the
        // Account page's logged-out card) open the same dialog in place.
        window.DoloPawsNavAuth = { open(mode, control){ lazyOpenLogin(control || {}, mode); } };
        if(loginEl){
          linksEl.appendChild(loginEl);
          // Reused static anchors would still bounce, intercept them.
          if(loginEl.tagName === 'A' && !loginEl.dataset.lazyLogin){
            loginEl.dataset.lazyLogin = '1';
            loginEl.addEventListener('click', (e) => {
              e.preventDefault();
              lazyOpenLogin(loginEl);
            });
          }
        } else {
          const login = document.createElement('button');
          login.type = 'button';
          login.id = 'accountBtn';
          login.className = 'account-btn';
          login.textContent = copy('nav.login', 'Log in');
          login.setAttribute('data-i18n', 'nav.login');
          login.addEventListener('click', () => lazyOpenLogin(login));
          linksEl.appendChild(login);
        }
      }
      extras.forEach(el => linksEl.appendChild(el));
      // A guest has no Saved: their Offline maps page is titled for what it is
      // (audit, 20 Dec 2026).
      if(pageFile.toLowerCase() === 'downloads.html'){
        const heading = document.querySelector('h1.page-title');
        if(heading){
          const k = loggedIn ? 'saved.title' : 'mobile.offlineMaps';
          heading.setAttribute('data-i18n', k);
          heading.textContent = copy(k, loggedIn ? 'Saved' : 'Offline maps');
        }
      }
      linksEl.appendChild(buildPhoneMenu(loggedIn, key));
      // The signed-in homepage's own bar gets the same button.
      const homeActions = document.querySelector('#returningCustomerHomepage .li-top-actions');
      if(homeActions){
        const old = homeActions.querySelector(':scope > .nav-menuwrap');
        if(old) old.remove();
        homeActions.appendChild(buildPhoneMenu(loggedIn, key));
      }
    }

    // Declared before the first renderHeader(): activeKey() reads it on the
    // Collections page, and reading it ahead of its declaration threw there
    // and stopped the rest of this file (found 9 Dec 2026).
    let tabbarMode = false;
    const summary = authSummary();
    renderHeader(!!summary, summary && summary.name ? String(summary.name) : '');

    // Pages with live Firebase re-render once real auth state resolves.
    window.addEventListener('dolopaws-auth-changed', (e) => {
      const user = e.detail && e.detail.user;
      const s = authSummary();
      renderHeader(!!user, (s && s.name) ? String(s.name) : '');
    });
    // Signing in tells this page the user changed before the account's dogs
    // are read (firebase-init.js does not hold sign-in up for it), so the
    // render above names no dog. Redraw when the dogs arrive, or the pill
    // and its Switch dog menu stay on "Your dog" until a refresh.
    window.addEventListener('dolopaws-profile-summary-changed', (e) => {
      const s = e.detail && e.detail.summary;
      if(!s || !(window.DoloPawsAuth && window.DoloPawsAuth.currentUser)) return;
      renderHeader(true, s.name ? String(s.name) : '');
    });
    window.addEventListener('dolopaws-dog-profile-saved', (e) => {
      const p = e.detail && e.detail.profile;
      if(p && p.name && window.DoloPawsAuth && window.DoloPawsAuth.currentUser){
        renderHeader(true, String(p.name));
      }
    });
    window.addEventListener('dolopaws-i18n-ready', () => {
      const current = authSummary();
      renderHeader(!!current, current && current.name ? String(current.name) : '');
    }, { once:true });

    // Phones: the five places along the bottom, as in most apps (owner,
    // 5 Dec). Dog safety moves into the dog menu to keep it to five. The
    // iPhone app uses the same bar (owner, 6 Dec: the app matches the
    // website); there Trails opens the app's map and list, and recording a
    // walk keeps the whole screen for its own controls.
    function installTabbar(){
      if(document.querySelector('.site-tabbar')) return;
      // The bar is the app's alone (owner, 17 Dec 2026). A phone browser has
      // its own toolbar at the bottom, and no trail website stacks a second
      // bar on it: there the menu button holds the same places.
      const inApp = document.documentElement.classList.contains('orma-app');
      if(!inApp) return;
      tabbarMode = true;
      const file = pageFile.toLowerCase();
      if(inApp && file === 'walk.html') return;
      // Every screen lights the place it belongs to (owner, 27 Dec 2026):
      // Draw a route keeps its routes in Saved, Account sits under Journal
      // and Dog safety and its guides are part of Explore.
      const guide = !!prefix && pagePath.startsWith('guides/');
      const current = file === 'walk.html' ? 'record'
        : file === 'route-planner.html' ? 'saved'
        : (file === 'account.html' || file === 'profile.html') ? 'dog'
        : (file === 'safety-guide.html' || guide) ? 'trails'
        : inApp && file === 'index.html' ? 'trails' : (activeKey() || (exploreHere(!!authSummary()) ? 'trails' : ''));
      tabbarMode = false;
      const bar = document.createElement('nav');
      bar.className = 'site-tabbar';
      bar.setAttribute('aria-label', copy('topbar.tabs.label', 'Sections'));
      bar.setAttribute('data-i18n-aria-label', 'topbar.tabs.label');
      // Four plain tabs, as in the outdoor apps people already use (owner,
      // 7 Dec 2026): Explore (collections inside), Saved, Record (a walk
      // is also drawn from there) and Journal: the dog, its walks and,
      // later, the community.
      [
        ['trails', EXPLORE_HREF, 'trails', 'topbar.tab.explore', 'Explore'],
        ['saved', 'saved.html', 'heart', 'saved.nav.saved', 'Saved'],
        ['record', 'walk.html', 'record', 'appTabs.record', 'Record'],
        ['dog', 'journal.html', 'book', 'topbar.tab.journalTab', 'Journal'],
      ].forEach(([key, href, iconName, i18nKey, fallback]) => {
        const link = document.createElement('a');
        link.className = 'site-tab site-tab--' + key;
        link.href = prefix + (inApp && key === 'trails' ? 'index.html' : href);
        if(key === current) link.setAttribute('aria-current', 'page');
        const icon = document.createElement('span');
        icon.className = 'site-tab-icon';
        icon.innerHTML = topbarIcon(iconName, 22);
        const text = document.createElement('span');
        text.className = 'site-tab-text';
        text.setAttribute('data-i18n', i18nKey);
        text.textContent = copy(i18nKey, fallback);
        link.append(icon, text);
        bar.appendChild(link);
      });
      document.body.appendChild(bar);
      syncMemberLinks(memberLinksState);
      document.body.classList.add('has-site-tabbar');
      // app-shell.css keeps the app's bottom-pinned parts above the bar.
      if(inApp) document.body.classList.add('app-tabs');
      window.addEventListener('dolopaws-i18n-ready', () => {
        bar.setAttribute('aria-label', copy('topbar.tabs.label', 'Sections'));
        bar.querySelectorAll('.site-tab-text[data-i18n]').forEach(text => {
          const fallback = text.textContent;
          text.textContent = copy(text.getAttribute('data-i18n'), fallback);
        });
      }, { once:true });
    }
    installTabbar();

    // Explore is the home list (14 Dec 2026). The bars are built before the
    // page knows whether it shows that list or the welcome page: a member's
    // session arrives late, and a guest with a dog sees the list too. So the
    // bars follow the list itself: while it is on screen they mark Explore.
    (function followExploreList(){
      if(pageFile.toLowerCase() !== 'index.html') return;
      const list = document.getElementById('returningCustomerHomepage');
      if(!list) return;
      function sync(){
        const on = !list.hidden;
        const tab = document.querySelector('.site-tabbar .site-tab--trails');
        if(tab){
          if(on) tab.setAttribute('aria-current', 'page');
          else tab.removeAttribute('aria-current');
        }
        linksEl.querySelectorAll('a[data-i18n="topbar.tab.explore"]').forEach(link => {
          link.classList.toggle('active', on);
          if(on) link.setAttribute('aria-current', 'page');
          else link.removeAttribute('aria-current');
        });
      }
      sync();
      if(typeof MutationObserver === 'function'){
        new MutationObserver(sync).observe(list, { attributes:true, attributeFilter:['hidden'] });
        // The top bar is rebuilt when the session changes; mark it again.
        new MutationObserver(sync).observe(linksEl, { childList:true });
      }
    })();
  }

  // The phone menu that used to sit behind a hamburger is gone: phones get
  // the tab bar built above, and the dog menu holds the rest.
})();

// ---- Add to home screen ----------------------------------------------------
// The footer states how to install ORMA without any script, so the advice is
// always true. Where the browser offers a real install prompt, the button
// upgrades that into one tap. Browsers that never fire the event (iOS Safari)
// simply keep the written instruction.
(function ormaInstallPrompt(){
  var deferred = null;

  function buttons(){
    return Array.prototype.slice.call(document.querySelectorAll('[data-orma-install]'));
  }

  window.addEventListener('beforeinstallprompt', function (event) {
    event.preventDefault();
    deferred = event;
    buttons().forEach(function (button) {
      button.hidden = false;
      button.addEventListener('click', function () {
        if(!deferred) return;
        deferred.prompt();
        // The choice is the user's; either way the prompt is spent.
        deferred.userChoice.finally(function () {
          deferred = null;
          buttons().forEach(function (item) { item.hidden = true; });
        });
      }, { once:true });
    });
  });

  window.addEventListener('appinstalled', function () {
    deferred = null;
    buttons().forEach(function (button) { button.hidden = true; });
  });
})();


// Bottom panels on a phone show a small handle bar. Pulling the top of the
// panel down by more than 70 px closes it; a shorter pull springs back.
// Only below 700 px, where the panels rise from the bottom.
(function () {
  'use strict';
  window.OrmaSheetPull = function (panel, close) {
    if (!panel || typeof close !== 'function' || panel.dataset.sheetPull === 'on') return;
    panel.dataset.sheetPull = 'on';
    var startY = null, dy = 0;
    var phone = function () { return !window.matchMedia || window.matchMedia('(max-width:700px)').matches; };
    var reset = function (animate) {
      panel.style.transition = animate ? 'transform .18s ease' : '';
      panel.style.transform = '';
      if (animate) setTimeout(function () { panel.style.transition = ''; }, 200);
    };
    panel.addEventListener('touchstart', function (e) {
      startY = null; dy = 0;
      if (!phone() || !e.touches || e.touches.length !== 1) return;
      var y = e.touches[0].clientY;
      if (y - panel.getBoundingClientRect().top > 56 || panel.scrollTop > 0) return;
      startY = y;
    }, { passive: true });
    panel.addEventListener('touchmove', function (e) {
      if (startY === null) return;
      dy = Math.max(0, e.touches[0].clientY - startY);
      panel.style.transition = 'none';
      panel.style.transform = dy ? 'translateY(' + dy + 'px)' : '';
    }, { passive: true });
    var end = function () {
      if (startY === null) return;
      var far = dy > 70;
      startY = null; dy = 0;
      if (far) { reset(false); close(); } else reset(true);
    };
    panel.addEventListener('touchend', end);
    panel.addEventListener('touchcancel', function () { if (startY !== null) { startY = null; dy = 0; reset(true); } });
  };
})();
