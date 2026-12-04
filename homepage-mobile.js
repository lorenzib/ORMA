/* Mobile app layout for the logged-in homepage (≤700px), ported from the
   Claude Design prototype "ORMA Homepage (Logged in) - Mobile.dc.html".

   Purely additive on top of the desktop li-* shell: injects the bottom tab
   bar and the sheet grab handle, measures the top bar / tab bar heights into
   CSS variables, and drives the bottom-sheet drag with snap points. All
   visual re-layout lives in homepage-mobile.css under body.mhome-active.
   Search, filters, map, ranked list and the account menu keep their normal
   wiring, this module never re-renders content. */
(function(){
  'use strict';

  // Script-written wording goes through i18n.js; the English sentence is its own key.
  function tx(text, vars){
    var i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, function(m, k){ return (k in vars ? vars[k] : m); }) : text;
  }

  var returning = document.getElementById('returningCustomerHomepage');
  if(!returning) return;

  var mq = window.matchMedia('(max-width:700px)');
  // Sheet snap points as fractions of the space between top bar and tab bar
  // (design prototype: 0.26 / 0.46 / 0.84). 0 is the fully-hidden state:
  // only the grab handle stays visible so the map gets the whole screen.
  var SNAPS = [0, 0.26, 0.46, 0.84];
  // The sheet opens at the middle snap, not the lowest. The lowest gives the
  // list about 50px, and the card at the top of it -- the recommendation this
  // page exists to make -- is over 400px tall, so the page opened showing a
  // sliver of its own answer above the fold. The middle snap shows the name,
  // the distance and climb, the match, and the start of why it fits; the map
  // still has most of the screen, and one drag reaches either neighbour.
  var SHEET_INITIAL = SNAPS[2];
  var sheetPct = SHEET_INITIAL;
  var lastOpenPct = SHEET_INITIAL;
  var active = false;

  function listEl(){ return returning.querySelector('.li-list'); }

  function ensureUi(){
    var list = listEl();
    if(list && !list.querySelector('.mhome-grab')){
      var grab = document.createElement('div');
      grab.className = 'mhome-grab';
      grab.setAttribute('role', 'button');
      grab.setAttribute('tabindex', '0');
      grab.setAttribute('aria-label', tx('Hide or show the trail list'));
      grab.innerHTML = '<span></span>';
      list.insertBefore(grab, list.firstChild);
      wireDrag(grab);
    }
    // No app tab bar: ORMA stays a mobile website. Saved / Journal /
    // Profile are reached through the account menu in the toolbar, same
    // navigation model as every other page.
  }

  function measure(){
    // Standard site header on top, then the search toolbar; the map and the
    // sheet run from below both to the true bottom edge of the viewport.
    // The dark app header and greeting bar stay desktop-only.
    var nav = document.querySelector('.topnav');
    var navH = nav ? nav.offsetHeight : 0;
    var top = returning.querySelector('.li-toolbar');
    document.body.style.setProperty('--mhome-nav', navH + 'px');
    if(top) document.body.style.setProperty('--mhome-top', (navH + top.offsetHeight) + 'px');
    document.body.style.setProperty('--mhome-tabs', '0px');
  }

  // The bell and the account pill stay in the dark app header (desktop
  // only). On phones the standard topnav is visible and already carries
  // both in its menu, duplicating them in the search toolbar was noise.
  function placeAccountWrap(){
    var actions = returning.querySelector('.li-top-actions');
    var bell = document.getElementById('liBellWrap');
    var wrap = document.getElementById('liAccountWrap');
    if(actions && bell && bell.parentElement !== actions) actions.appendChild(bell);
    if(actions && wrap && wrap.parentElement !== actions) actions.appendChild(wrap);
  }

  function availH(){
    var top = parseFloat(getComputedStyle(document.body).getPropertyValue('--mhome-top')) || 62;
    return Math.max(120, window.innerHeight - top);
  }

  // Height of the always-visible sliver when the sheet is fully hidden:
  // the grab handle plus a little padding, never the sheet header.
  function handleH(){
    var grab = returning.querySelector('.mhome-grab');
    return (grab ? grab.offsetHeight : 18) + 12;
  }

  function setSheet(pct){
    sheetPct = pct;
    if(pct > 0) lastOpenPct = pct;
    var list = listEl();
    if(!list || !active) return;
    if(flowLayout()){
      list.style.removeProperty('height');
      list.classList.remove('mhome-sheet-hidden');
      return;
    }
    var h = Math.round(Math.max(handleH(), availH() * pct));
    // The sheet sits on the real bottom edge now, so the home-indicator
    // inset rides on top of the snap height.
    list.style.height = 'calc(' + h + 'px + env(safe-area-inset-bottom))';
    list.classList.toggle('mhome-sheet-hidden', pct === 0);
    // Anything that rides above the sheet (map attribution) follows it.
    document.body.style.setProperty('--mhome-sheet', h + 'px');
  }

  // The website is one scrolling page on phones: no sliding list, and the
  // place and the day lead the chip row instead of sitting in the title.
  // The app keeps the map with the list sliding over it.
  function flowLayout(){
    return !document.documentElement.classList.contains('orma-app');
  }

  function placeHeadChips(){
    var host = document.getElementById('liToolbarGreeting');
    var chips = document.getElementById('liChips');
    if(!host || !chips) return;
    var row = document.getElementById('liChipScroll');
    var head = document.getElementById('liHeadChips');
    if(active && flowLayout()){
      if(!row){
        row = document.createElement('div');
        row.id = 'liChipScroll';
        row.className = 'li-chipscroll';
        head = document.createElement('span');
        head.id = 'liHeadChips';
        head.className = 'li-headchips';
        chips.parentNode.insertBefore(row, chips);
        row.appendChild(head);
        row.appendChild(chips);
      }
      // Filters joins the row as its third chip; the other choices are in
      // its sheet.
      var filters = document.getElementById('liFiltersWrap');
      if(filters && filters.parentNode !== row){
        filtersHome = filtersHome || filters.parentNode;
        row.insertBefore(filters, chips);
      }
      var fresh = host.querySelectorAll('[data-li-head]');
      if(fresh.length){
        head.textContent = '';
        Array.prototype.forEach.call(fresh, function(button){ head.appendChild(button); });
        var title = host.textContent.trim();
        if(host.textContent !== title) host.textContent = title;
      }
    } else if(row){
      if(head){
        Array.prototype.slice.call(head.children).forEach(function(button){
          host.appendChild(document.createTextNode(' '));
          host.appendChild(button);
        });
      }
      var filtersBack = document.getElementById('liFiltersWrap');
      if(filtersBack && filtersHome) filtersHome.appendChild(filtersBack);
      row.parentNode.insertBefore(chips, row);
      row.parentNode.removeChild(row);
    }
  }

  var filtersHome = null;
  var headWatch = null;
  function watchHeadline(){
    var host = document.getElementById('liToolbarGreeting');
    if(headWatch || !host || typeof MutationObserver !== 'function') return;
    headWatch = new MutationObserver(function(){ if(active) placeHeadChips(); });
    headWatch.observe(host, { childList:true });
  }

  function toggleSheet(){
    setSheet(sheetPct === 0 ? lastOpenPct : 0);
  }

  // "See on map" on a trail card: drop the sheet to its low snap so the
  // focused route is actually visible.
  window.addEventListener('dolopaws-map-focus', function(){
    if(active && flowLayout()){ window.scrollTo(0, 0); return; }
    if(active && sheetPct > SNAPS[1]) setSheet(SNAPS[1]);
  });

  function wireDrag(grab){
    grab.addEventListener('pointerdown', function(e){
      if(!active) return;
      var list = listEl();
      if(!list) return;
      e.preventDefault();
      var startY = e.clientY;
      var startH = list.getBoundingClientRect().height;
      var A = availH();
      var lastH = startH;
      var moved = false;
      list.classList.add('mhome-dragging');
      try{ grab.setPointerCapture(e.pointerId); }catch(_){ }
      function move(ev){
        if(Math.abs(ev.clientY - startY) > 6) moved = true;
        lastH = Math.max(handleH(), Math.min(A * 0.9, startH + (startY - ev.clientY)));
        list.style.height = lastH + 'px';
      }
      function up(){
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
        list.classList.remove('mhome-dragging');
        // A tap (no real drag) toggles hidden <-> last open height.
        if(!moved){ toggleSheet(); return; }
        // Snap from the tracked height, not a DOM measurement, if the whole
        // gesture lands in one frame the re-enabled transition would report
        // the pre-drag height and snap the sheet straight back.
        var cur = lastH / A;
        var best = SNAPS[0];
        for(var i = 0; i < SNAPS.length; i++){
          if(Math.abs(SNAPS[i] - cur) < Math.abs(best - cur)) best = SNAPS[i];
        }
        setSheet(best);
      }
      // Window-level listeners so the drag keeps tracking even where
      // setPointerCapture isn't honoured (the handle is small; fingers stray).
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
    });
    grab.addEventListener('keydown', function(e){
      if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); toggleSheet(); }
    });
  }

  function activate(){
    if(active) return;
    active = true;
    ensureUi();
    placeAccountWrap(true);
    document.body.classList.add('mhome-active');
    watchHeadline();
    placeHeadChips();
    window.dispatchEvent(new CustomEvent('dolopaws-mobile-layout-change'));
    window.scrollTo(0, 0);
    // classList.add applies synchronously, so measuring right away is safe;
    // the delayed pass catches font loading / safe-area settling.
    measure();
    setSheet(sheetPct);
    setTimeout(function(){
      if(!active) return;
      measure();
      setSheet(sheetPct);
    }, 120);
  }

  function deactivate(){
    if(!active) return;
    active = false;
    placeAccountWrap(false);
    document.body.classList.remove('mhome-active');
    placeHeadChips();
    window.dispatchEvent(new CustomEvent('dolopaws-mobile-layout-change'));
    document.body.style.removeProperty('--mhome-top');
    document.body.style.removeProperty('--mhome-tabs');
    var list = listEl();
    if(list) list.style.removeProperty('height');
  }

  function update(){
    if(mq.matches && !returning.hidden) activate();
    else deactivate();
  }

  if(mq.addEventListener) mq.addEventListener('change', update);
  else if(mq.addListener) mq.addListener(update);

  // script.js flips #returningCustomerHomepage.hidden synchronously inside
  // its own dolopaws-auth-changed handler, which runs before this one.
  window.addEventListener('dolopaws-auth-changed', function(){
    setTimeout(update, 0);
  });

  // The location gate hides the toolbar until a context is chosen. Re-measure
  // as that workspace appears so the map and bottom-sheet snap points start
  // below the toolbar rather than underneath it.
  window.addEventListener('dolopaws-home-location-context-changed', function(){
    setTimeout(function(){
      update();
      if(!active) return;
      measure();
      setSheet(sheetPct);
    }, 0);
  });

  window.addEventListener('resize', function(){
    // Some environments never fire MediaQueryList 'change' on viewport
    // resize, so re-evaluate activation here as well.
    update();
    if(!active) return;
    measure();
    setSheet(sheetPct);
  });

  update();
})();
