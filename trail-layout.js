/* Trail page layout D (owner's pick, 4 Dec 2026): the map opens the page
   with the photo as a tile on it, the rating sits under the title, and the
   long sections become four cards switched by a menu: Your dog, Route,
   When, Reviews. Walks nearby stay under the cards.

   This file only moves the page's existing parts; every script that fills
   them still finds them by id. It runs straight after the page markup, before
   the page's other scripts, so the first paint is already in this order.
   The app (html.orma-app) keeps its own top of the page and takes the four
   cards only. */
(function () {
  'use strict';
  var root = document.documentElement;
  var page = document.querySelector('.td2');
  if (!page) return;
  var APP = root.classList.contains('orma-app');

  var $ = function (id) { return document.getElementById(id); };
  var tr = function (key, fallback) {
    var i18n = window.DoloPawsI18n;
    var out = i18n && typeof i18n.t === 'function' ? i18n.t(key) : '';
    return out && out !== key ? out : fallback;
  };
  var PHONE = window.matchMedia ? window.matchMedia('(max-width:980px)') : { matches: false };

  // The app keeps its own top of the page (app-trail.js: big map, Photo/Map
  // switch) and takes only the four cards below (audit, 20 Dec 2026: the
  // app's trail page was one 4,400 px scroll while the website had tabs).
  root.classList.add(APP ? 'tl-app' : 'tl-d');
  var rating = $('heroRating');
  if (!APP) {

  // ---- 1. Map on top, photo as a tile on it ----
  var mapCard = page.querySelector('.td2-mapcard');
  var band = document.createElement('div');
  band.className = 'tl-mapband';
  page.insertBefore(band, page.firstElementChild);
  if (mapCard) band.appendChild(mapCard);

  var tile = document.createElement('button');
  tile.type = 'button';
  tile.className = 'tl-phototile';
  tile.hidden = true;
  tile.setAttribute('data-i18n-aria-label', 'page.trail.tile.photos');
  tile.setAttribute('aria-label', tr('page.trail.tile.photos', 'Photos of this walk'));
  ($('trailMapBox') || mapCard || band).appendChild(tile);
  var heroPhoto = $('tdHeroPhoto');
  function syncTile() {
    var src = heroPhoto && !heroPhoto.hidden && (heroPhoto.currentSrc || heroPhoto.getAttribute('src'));
    tile.hidden = !src;
    if (src) tile.style.backgroundImage = 'url("' + String(src).replace(/"/g, '%22') + '")';
  }
  if (heroPhoto) {
    new MutationObserver(syncTile).observe(heroPhoto, { attributes: true, attributeFilter: ['src', 'hidden'] });
    heroPhoto.addEventListener('load', syncTile);
    syncTile();
  }
  // Phones (owner, 16 Dec 2026): the map is the top of the page for guest and
  // member alike, as in the app, so the way back is a round arrow on it and
  // the website's top bar is hidden there (trail-layout.css). It goes where
  // the page's own back link goes: Explore, or the list the visitor came from.
  var back = document.createElement('a');
  back.className = 'tl-back';
  back.id = 'tlBack';
  back.href = './?view=explore';
  back.setAttribute('data-i18n-aria-label', 'page.trail.backToExplore');
  back.setAttribute('aria-label', tr('page.trail.backToExplore', 'Back to Explore'));
  back.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>';
  ($('trailMapBox') || mapCard || band).appendChild(back);
  back.addEventListener('click', function (event) {
    var crumb = $('tdBreadcrumb');
    var href = crumb && crumb.getAttribute('href');
    if (href && !/^browse-trails\.html(?:[?#]|$)/.test(href)) back.setAttribute('href', href);
    // Arrived from the very page the arrow goes to: step back in history, so
    // the list opens where it was left, not at the top (audit, 20 Dec 2026).
    try {
      if (!document.referrer || history.length < 2) return;
      var from = new URL(document.referrer);
      var to = new URL(back.getAttribute('href'), location.href);
      var same = function (p) { return p.replace(/index\.html$/, ''); };
      if (from.origin === location.origin && same(from.pathname) === same(to.pathname) && from.search === to.search) {
        event.preventDefault();
        history.back();
      }
    } catch (error) {}
  });

  tile.addEventListener('click', function () {
    // The walkers' photos open in the page's own viewer; with none yet, the
    // main photo opens on its own.
    var open = document.querySelector('#td2PhotosCard .community-photo__open');
    if (open) { open.click(); return; }
    if (heroPhoto && heroPhoto.src) window.open(heroPhoto.src, '_blank', 'noopener');
  });

  // While the real map loads (on phones it waits for the page to finish),
  // the box shows the walk's outline so the top of the page is never empty.
  var mapTarget = $('trailDetailMap');
  function drawOutline() {
    if (!mapTarget || mapTarget.querySelector('.maplibregl-canvas')) return;
    var data = window.DoloPawsRegionalData;
    var param = new URLSearchParams(location.search).get('id');
    var id = data && data.resolveTrailId ? data.resolveTrailId(param) : param;
    var list = typeof trails !== 'undefined' ? trails : [];
    var walk = null;
    for (var i = 0; i < list.length; i++) { if (list[i] && list[i].id === id) { walk = list[i]; break; } }
    var visual = window.DoloPawsTrailVisual;
    if (!walk || !visual || !visual.usablePath(walk.path)) return;
    var outline = document.createElement('div');
    outline.className = 'tl-outline';
    outline.setAttribute('aria-hidden', 'true');
    outline.innerHTML = visual.routeSvg(walk.path);
    mapTarget.parentNode.insertBefore(outline, mapTarget.nextSibling);
    var gone = function () {
      if (mapTarget.dataset.mapState === 'ready' || mapTarget.querySelector('.maplibregl-canvas')) {
        outline.remove();
        watch.disconnect();
      }
    };
    var watch = new MutationObserver(gone);
    watch.observe(mapTarget, { attributes: true, attributeFilter: ['data-map-state'], childList: true, subtree: true });
    gone();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', drawOutline);
  else drawOutline();

  // ---- 2. One quiet line under the title (option A, 5 Dec 2026) ----
  // The rating, "Verified", the risk and the season used to be pills above
  // the title. They now share one line of plain text under it.
  var titleRow = page.querySelector('.td2-title-row');
  var tags = page.querySelector('.td2-hero .td2-tags');
  if (tags && titleRow) titleRow.parentNode.insertBefore(tags, titleRow.nextSibling);

  // The description stops after two lines on a phone, with "More". It sits
  // right under the title, before Verified and the verdict (owner, 10 Dec).
  var gloss = $('trailNameGloss');
  if (gloss && titleRow) titleRow.parentNode.insertBefore(gloss, titleRow.nextSibling);
  // The walkers' rating sits right under the title, before the description
  // (owner, 10 Dec), and only once the walk has reviews (trail-reports.js).
  if (rating && titleRow) titleRow.parentNode.insertBefore(rating, titleRow.nextSibling);
  // Out of season reads right after the summary (owner, 10 Dec).
  var seasonStrip = $('tdSeasonStrip');
  if (seasonStrip && titleRow) {
    var afterName = gloss && gloss.parentNode === titleRow.parentNode ? gloss : titleRow;
    titleRow.parentNode.insertBefore(seasonStrip, afterName.nextSibling);
  }
  if (gloss) {
    var more = document.createElement('button');
    more.type = 'button';
    more.className = 'tl-more';
    more.hidden = true;
    more.setAttribute('aria-expanded', 'false');
    more.setAttribute('data-i18n', 'page.trail.descMore');
    more.textContent = tr('page.trail.descMore', 'More');
    gloss.parentNode.insertBefore(more, gloss.nextSibling);
    var checkGloss = function () {
      var open = gloss.classList.contains('tl-open');
      more.hidden = gloss.hidden || (!open && gloss.scrollHeight <= gloss.clientHeight + 1);
    };
    more.addEventListener('click', function () {
      var open = gloss.classList.toggle('tl-open');
      more.setAttribute('aria-expanded', open ? 'true' : 'false');
      more.setAttribute('data-i18n', open ? 'page.trail.descLess' : 'page.trail.descMore');
      more.textContent = open ? tr('page.trail.descLess', 'Less') : tr('page.trail.descMore', 'More');
    });
    new MutationObserver(checkGloss).observe(gloss, { attributes: true, attributeFilter: ['hidden'], childList: true, characterData: true, subtree: true });
    if (window.ResizeObserver) new ResizeObserver(checkGloss).observe(gloss);
    checkGloss();
  }

  }

  // ---- 3. Four cards switched by a menu ----
  var TABS = [
    // Owner's option B (10 Dec 2026): the walk in short and what matters
    // for the dog first; the ground in detail second.
    ['dog', 'page.trail.tab.overview', 'Overview'],
    ['route', 'page.trail.tab.routeDetails', 'Route details', 'page.trail.tab.route', 'Route'],
    ['when', 'page.trail.tab.when', 'When'],
    ['rev', 'page.trail.tab.reviews', 'Reviews']
  ];
  var cards = document.createElement('section');
  cards.className = 'tl-cards';
  cards.setAttribute('aria-label', tr('page.trail.menu.label', 'On this page'));
  var bar = document.createElement('div');
  bar.className = 'tl-tabs';
  bar.setAttribute('role', 'tablist');
  cards.appendChild(bar);
  var panels = {};
  TABS.forEach(function (tab, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.id = 'tlTab-' + tab[0];
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-controls', 'tlPanel-' + tab[0]);
    b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    b.tabIndex = i === 0 ? 0 : -1;
    b.dataset.tab = tab[0];
    if (tab[3]) {
      // A short label on phones, where "Route details" would wrap (10 Dec 2026).
      var full = document.createElement('span');
      full.className = 'tl-tab-full';
      full.setAttribute('data-i18n', tab[1]);
      full.textContent = tr(tab[1], tab[2]);
      var short = document.createElement('span');
      short.className = 'tl-tab-short';
      short.setAttribute('aria-hidden', 'true');
      short.setAttribute('data-i18n', tab[3]);
      short.textContent = tr(tab[3], tab[4]);
      b.setAttribute('aria-label', full.textContent);
      b.appendChild(full);
      b.appendChild(short);
    } else {
      b.setAttribute('data-i18n', tab[1]);
      b.textContent = tr(tab[1], tab[2]);
    }
    bar.appendChild(b);
    var p = document.createElement('div');
    p.id = 'tlPanel-' + tab[0];
    p.className = 'tl-panel';
    p.setAttribute('role', 'tabpanel');
    p.setAttribute('aria-labelledby', b.id);
    p.hidden = i !== 0;
    cards.appendChild(p);
    panels[tab[0]] = p;
  });

  // "About this walk" names the summary that opens Overview (owner, 27 Dec
  // 2026). Route details keeps the walk's other notes under "Good to know";
  // trail-blueprint.js leaves that box out when there are none.
  var summary = $('td2OverviewSummary');
  if (summary) {
    var aboutHead = document.createElement('h2');
    aboutHead.className = 'tl-about-head';
    aboutHead.setAttribute('data-i18n', 'trail.aboutWalk');
    aboutHead.textContent = tr('trail.aboutWalk', 'About this walk');
    summary.parentNode.insertBefore(aboutHead, summary);
    var syncAbout = function () { aboutHead.hidden = summary.hidden; };
    new MutationObserver(syncAbout).observe(summary, { attributes: true, attributeFilter: ['hidden'] });
    syncAbout();
    var notesHead = $('tpAbout');
    if (notesHead) {
      notesHead.setAttribute('data-i18n', 'trail.insightsTitle');
      notesHead.textContent = tr('trail.insightsTitle', 'Good to know');
    }
  }

  // "Important for your dog": each point shows its title and a short lead;
  // a long one opens the rest with a tap.
  var LEAD = 100;
  function sentences(text) {
    return text.replace(/([.!?])\s+(?=[A-ZÀ-ÖØ-Ý0-9])/g, '$1\u0001').split('\u0001');
  }
  function foldRow(row) {
    row.setAttribute('data-tl', '1');
    var copy = row.querySelector('.safety-row-copy');
    var small = copy && copy.querySelector('small');
    if (!small) return;
    var parts = sentences(small.textContent.trim());
    var lead = parts[0];
    var i = 1;
    while (i < parts.length && (lead + ' ' + parts[i]).length <= LEAD) lead += ' ' + parts[i++];
    var rest = parts.slice(i).join(' ');
    // An arrow only where there is more to read (owner, 27 Dec 2026). A short
    // point shows whole, with its guide link beside it.
    if (!rest) return;
    // A lead or muzzle rule is never behind the arrow: Italian runs longer, and
    // hid a rule the English page showed (29 Dec 2026).
    if (/\b(?:leads?|muzzles?|guinzagli\w*|museruol\w*)\b/i.test(rest)) return;
    small.textContent = lead;
    var r = document.createElement('span');
    r.className = 'tl-rest';
    r.textContent = ' ' + rest;
    small.appendChild(r);
    row.classList.add('tl-fold');
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'tl-fold-btn';
    b.setAttribute('aria-expanded', 'false');
    var name = copy.querySelector('b');
    b.setAttribute('aria-label', tr('page.trail.descMore', 'More') + (name ? ': ' + name.textContent : ''));
    row.appendChild(b);
  }
  function foldRows() {
    var card = $('td2SafetyCard');
    if (card) card.querySelectorAll('.safety-row:not([data-tl])').forEach(foldRow);
  }
  var safety = $('td2SafetyCard');
  if (safety) {
    new MutationObserver(foldRows).observe(safety, { childList: true, subtree: true });
    foldRows();
    safety.addEventListener('click', function (e) {
      var row = e.target.closest('.safety-row.tl-fold');
      if (!row || e.target.closest('a, .tp-km')) return;
      var open = row.classList.toggle('tl-open');
      var btn = row.querySelector('.tl-fold-btn');
      if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var put = function (panel, el) { if (el) panels[panel].appendChild(el); };
  put('dog', $('td2SafetyCard'));
  put('route', $('tdElevationPanel'));
  put('route', $('td2AboutCard'));
  put('when', $('td2WhenCard'));
  // Today's weather: trail-mobile.js puts it in this slot on phones and in
  // the side column on wide screens.
  put('when', $('mobileWeatherSlot'));
  put('rev', $('tpPeople'));
  put('rev', page.querySelector('.td2-logistics'));

  var column = page.querySelector('.td2-content-column');
  var mapStack = page.querySelector('.td2-map-stack');
  if (column) column.insertBefore(cards, column.firstChild);
  var nearbyWalks = $('nearbyWalks');
  if (nearbyWalks && cards.parentNode) cards.parentNode.insertBefore(nearbyWalks, cards.nextSibling);
  if (mapStack && !mapStack.querySelector('*:not([hidden])')) mapStack.hidden = true;

  // On a phone and tablet the score card opens Your dog, before the
  // description and what matters on the walk, as in the app (owner, 17 Dec
  // 2026; its "Why" link opens it there); on a wide screen it stays in the
  // side column, in view while the cards change.
  var movers = [
    { el: page.querySelector('.td2-plan-stack'), panel: 'dog', first: true }
  ].filter(function (m) { return m.el; });
  movers.forEach(function (m) { m.home = m.el.parentNode; m.next = m.el.nextSibling; });
  function placeMovers() {
    movers.forEach(function (m) {
      if (PHONE.matches) {
        var p = panels[m.panel];
        if (m.el.parentNode !== p) p.insertBefore(m.el, m.first ? p.firstChild : null);
      } else if (m.el.parentNode !== m.home) {
        m.home.insertBefore(m.el, m.next && m.next.parentNode === m.home ? m.next : null);
      }
    });
  }
  placeMovers();
  if (PHONE.addEventListener) PHONE.addEventListener('change', placeMovers);

  function open(name, target, focusTab) {
    var tab = $('tlTab-' + name);
    if (!tab) return;
    bar.querySelectorAll('[role=tab]').forEach(function (b) {
      var on = b === tab;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
      panels[b.dataset.tab].hidden = !on;
    });
    if (focusTab) tab.focus();
    // Panels change height; the map and charts inside need to know.
    try { window.dispatchEvent(new Event('resize')); } catch (e) { /* old browser */ }
    if (target && target.scrollIntoView) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (cards.getBoundingClientRect().top < 0) {
      cards.scrollIntoView({ block: 'start' });
    }
  }
  bar.addEventListener('click', function (e) {
    var b = e.target.closest('[role=tab]');
    if (b) open(b.dataset.tab);
  });
  bar.addEventListener('keydown', function (e) {
    var keys = { ArrowRight: 1, ArrowLeft: -1, Home: 'first', End: 'last' };
    if (!(e.key in keys)) return;
    e.preventDefault();
    var all = Array.prototype.slice.call(bar.querySelectorAll('[role=tab]'));
    var at = all.indexOf(document.activeElement);
    var k = keys[e.key];
    var next = k === 'first' ? 0 : k === 'last' ? all.length - 1 : (at + k + all.length) % all.length;
    open(all[next].dataset.tab, null, true);
  });

  // Anything on the page that points into a card (the rating, "All photos",
  // a hazard link, an address with #td2WhenCard) opens that card first.
  function panelFor(el) {
    var p = el && el.closest ? el.closest('.tl-panel') : null;
    return p ? p.id.replace('tlPanel-', '') : '';
  }
  function openFor(el) {
    var name = panelFor(el);
    if (name) open(name, el);
    return !!name;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute('href').length < 2) return;
    var target = document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
    if (target && openFor(target)) e.preventDefault();
  });
  if (rating) {
    rating.addEventListener('click', function (e) {
      e.stopImmediatePropagation();
      open('rev', $('td2ReviewsCard'));
    }, true);
  }
  function fromHash() {
    var id = decodeURIComponent((location.hash || '').slice(1));
    if (id) openFor(document.getElementById(id));
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();

  window.ORMATrailCards = { open: open, openFor: openFor };
})();
