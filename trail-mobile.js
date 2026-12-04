/* Mobile app layout for the logged-in trail detail (≤700px), ported from
   the Claude Design prototype "ORMA Trail Detail (Logged in) - Mobile".

   Same pattern as homepage-mobile.js: purely additive chrome on top of the
   desktop .td2 layout. Injects a compact top bar (back · brand · dog
   avatar) and a scroll progress bar. The complete set of
   real trail actions stays in the hero, so mobile has the same capabilities
   as desktop without mirrored handlers. All visual re-layout lives in
   trail-mobile.css under
   body.mtrail-active. Activates only for signed-in visitors (the same
   dolopaws-profile-summary signal trail-detail-ui.js already uses); guests
   keep the plain responsive page. */
(function(){
  'use strict';
  // Script-written wording goes through i18n.js; the English sentence is its own key.
  function tx(text, vars){
    var i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, function(m, k){ return (k in vars ? vars[k] : m); }) : text;
  }

  var page = document.querySelector('.td2');
  if(!page) return;

  var mq = window.matchMedia('(max-width:700px)');
  var active = false;
  var weather = document.querySelector('.td2-hero-weather');
  var weatherHome = weather && weather.parentElement;
  var weatherNext = weather && weather.nextSibling;
  var about = document.getElementById('td2AboutCard');
  var aboutHome = about && about.parentElement;
  var aboutNext = about && about.nextSibling;
  // The offline map stays in More at every width (21 Nov review), so it
  // is no longer moved into the action row on phones.

  // Wide screens (3 Dec trail page): the score card stays in view on the
  // right, and Record, Directions, Save and More sit inside it with today's
  // weather underneath. The markup keeps them in the header, where phones and
  // tablets show them, so they are moved rather than written twice.
  var wide = window.matchMedia('(min-width:981px)');
  var actions = document.querySelector('.td2-hero-actions');
  var actionsHome = actions && actions.parentElement;
  var actionsNext = actions && actions.nextSibling;
  var save = document.getElementById('detailSaveBtn');
  var saveHome = save && save.parentElement;
  var saveNext = save && save.nextSibling;

  function put(node, home, next, slot, before){
    if(!node || !home) return;
    if(slot){
      if(node.parentElement !== slot) slot.insertBefore(node, before || null);
    } else if(node.parentElement !== home){
      home.insertBefore(node, next && next.parentElement === home ? next : null);
    }
  }

  function placeWeather(){
    var slot = document.getElementById('mobileWeatherSlot');
    if(!weather || !weatherHome || !slot) return;
    var side = wide.matches ? document.getElementById('tdSideWeather') : null;
    if(mq.matches && weather.parentElement !== slot) slot.appendChild(weather);
    else if(side) put(weather, weatherHome, weatherNext, side);
    else if(!mq.matches) put(weather, weatherHome, weatherNext, null);
  }

  function placeActions(){
    var slot = wide.matches ? document.getElementById('tdSideActions') : null;
    put(actions, actionsHome, actionsNext, slot);
    var row = actions && actions.querySelector('.td2-actrow');
    var more = document.getElementById('tdMoreActions');
    put(save, saveHome, saveNext, slot && row ? row : null, more);
    document.documentElement.classList.toggle('tp-wide', wide.matches);
  }

  function placeAboutAfterRecommendation(){
    var recommendation = document.getElementById('recommendationDecision');
    if(!about || !aboutHome || !recommendation || !recommendation.parentElement) return;
    if(about.previousElementSibling !== recommendation){
      recommendation.insertAdjacentElement('afterend', about);
    }
  }

  function restoreAbout(){
    if(!about || !aboutHome || about.parentElement === aboutHome) return;
    if(aboutNext && aboutNext.parentElement === aboutHome) aboutHome.insertBefore(about, aboutNext);
    else aboutHome.appendChild(about);
  }

  function initMobileDisclosures(){
    document.querySelectorAll('.td2-mobile-card-toggle').forEach(function(button){
      if(button.dataset.mobileDisclosureReady === 'true') return;
      button.dataset.mobileDisclosureReady = 'true';
      button.addEventListener('click', function(){
        var card = button.closest('.td2-mobile-collapsible');
        if(!card) return;
        var collapsed = card.classList.toggle('is-mobile-collapsed');
        button.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
        var action = button.querySelector('.td2-mobile-toggle-action');
        if(action) action.innerHTML = (collapsed ? tx('Show') + ' <span aria-hidden="true">⌄</span>' : tx('Hide') + ' <span aria-hidden="true">⌃</span>');
      });
    });
  }

  function profileSummary(){
    try { return JSON.parse(localStorage.getItem('dolopaws-profile-summary') || 'null'); }
    catch(e){ return null; }
  }
  function signedIn(){
    if(window.DoloPawsAuth && window.DoloPawsAuth.currentUser) return true;
    // Same dev-preview contract as the homepage (?view=returning).
    try { if(new URLSearchParams(window.location.search).get('view') === 'returning') return true; } catch(e){}
    var s = profileSummary();
    return !!(s && s.hasProfile);
  }

  function dogAvatarHtml(){
    var s = profileSummary();
    var active = s && Array.isArray(s.dogs)
      ? (s.dogs.find(function(dog){ return dog.id === s.activeDogId; }) || s.dogs[0])
      : null;
    var name = active && active.name ? String(active.name) : (s && s.name ? String(s.name) : '');
    var photo = active && typeof active.photo === 'string' && active.photo.indexOf('data:image/') === 0
      ? active.photo : null;
    if(photo) return '<span class="av" style="background-image:url(' + photo + ')" aria-hidden="true"></span>';
    return '<span class="av" aria-hidden="true">' + (name ? name.charAt(0).toUpperCase() : (window.ormaDogAvatarSvg || '')) + '</span>';
  }

  function ensureUi(){
    if(!document.getElementById('mtrailTop')){
      var top = document.createElement('div');
      top.className = 'mtrail-top';
      top.id = 'mtrailTop';
      top.innerHTML =
        '<a class="back" href="browse-trails.html">← <span>' + tx('Trails') + '</span></a>' +
        '<a class="brand" href="/"><img src="logo.svg" alt="">ORMA</a>' +
        '<a class="avlink" href="account.html" aria-label="' + tx('Your account') + '">' + dogAvatarHtml() + '</a>' +
        '<div class="mtrail-progress" aria-hidden="true"><span id="mtrailProgress"></span></div>';
      document.body.insertBefore(top, document.body.firstChild);
    }
  }

  function measure(){
    var top = document.getElementById('mtrailTop');
    if(top) document.body.style.setProperty('--mtrail-top', top.offsetHeight + 'px');
  }

  function onScroll(){
    if(!active) return;
    var fill = document.getElementById('mtrailProgress');
    if(!fill) return;
    var doc = document.documentElement;
    var max = (doc.scrollHeight - window.innerHeight) || 1;
    var pct = Math.max(0, Math.min(1, (window.scrollY || doc.scrollTop || 0) / max));
    fill.style.width = (pct * 100).toFixed(1) + '%';
  }

  function activate(){
    if(active) return;
    active = true;
    ensureUi();
    placeAboutAfterRecommendation();
    document.body.classList.add('mtrail-active');
    measure();
    setTimeout(function(){ if(active){ measure(); onScroll(); } }, 120);
  }

  function deactivate(){
    if(!active) return;
    active = false;
    restoreAbout();
    document.body.classList.remove('mtrail-active');
    document.body.style.removeProperty('--mtrail-top');
  }

  function update(){
    initMobileDisclosures();
    placeWeather();
    placeActions();
    if(mq.matches && signedIn()) activate();
    else deactivate();
  }

  if(wide.addEventListener) wide.addEventListener('change', update);
  else if(wide.addListener) wide.addListener(update);
  if(mq.addEventListener) mq.addEventListener('change', update);
  else if(mq.addListener) mq.addListener(update);
  window.addEventListener('dolopaws-auth-changed', function(){ setTimeout(update, 0); });
  window.addEventListener('resize', function(){ update(); if(active) measure(); });
  window.addEventListener('scroll', onScroll, { passive: true });

  update();
})();
