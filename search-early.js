// Search before the walks arrive. The homepage search box is on screen long
// before the walk files (route lines, notes, photos: megabytes) have finished
// downloading, and until they have, homepage-search.js cannot run. This file
// answers the box in the meantime from data/search-index.js, a small list of
// every walk's names and places (scripts/build-regional-runtime-data.js),
// with the same matching as the full search (trail-search.js). Each
// suggestion opens the walk's own page, which loads only that walk.
//
// It steps aside for good the moment homepage-search.js says it is ready
// ('orma-search-ready'), and that picks up whatever has been typed.
(function () {
  'use strict';

  var input = document.getElementById('hpSearch');
  var box = document.getElementById('hpSuggest');
  if (!input || !box || window.ORMA_FULL_SEARCH_READY) return;

  var active = true;
  var rows = null;
  var shown = [];

  function italian() {
    var i18n = window.DoloPawsI18n;
    if (i18n && i18n.lang) return i18n.lang === 'it';
    return (document.documentElement.lang || '').slice(0, 2) === 'it';
  }

  function say(key, english, italianText, vars) {
    var i18n = window.DoloPawsI18n;
    var text = i18n && typeof i18n.t === 'function' ? i18n.t(key) : '';
    if (!text || text === key) text = italian() ? italianText : english;
    return String(text).replace(/\{(\w+)\}/g, function (match, name) {
      return vars && name in vars ? vars[name] : match;
    });
  }

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // One walk per row, two ways to be found: its English name and its Italian
  // one. The ids carry a prefix so trail-search.js never mixes these words up
  // with a full walk's that has the same id.
  function walks() {
    if (rows) return rows;
    var raw = window.ORMA_SEARCH_INDEX;
    if (!Array.isArray(raw)) return null;
    rows = raw.map(function (r) {
      var place = { area: r[4], valley: r[5] };
      return {
        id: r[0], slug: r[1] || r[0], name: r[2], nameIt: r[3], km: r[8], photo: r[9], hidden: r[10],
        valley: r[5] || r[4],
        english: { id: 'early:' + r[0], name: r[2], area: place.area, valley: place.valley, region: r[6], lat: r[11], lng: r[12] },
        italian: r[3] ? { id: 'early-it:' + r[0], name: r[3], area: place.area, valley: place.valley, region: r[6], lat: r[11], lng: r[12] } : null,
        extraPlace: r[7],
      };
    });
    return rows;
  }

  function matching(query) {
    var finder = window.DoloPawsTrailSearch;
    var list = walks();
    if (!finder || !list) return null;
    var month = new Date().getMonth();
    var people = list.map(function (w) { return w.english; });
    var hidden = 0;
    var found = [];
    list.forEach(function (w) {
      var options = { extraPlace: w.extraPlace, trails: people };
      var score = Math.max(
        finder.relevance(w.english, query, options),
        w.italian ? finder.relevance(w.italian, query, options) : 0
      );
      if (!score) return;
      // Out-of-season high walks stay off the list, as on the full search.
      if (w.hidden & (1 << month)) { hidden += 1; return; }
      found.push({ w: w, score: score });
    });
    found.sort(function (a, b) { return b.score - a.score; });
    return { found: found, hidden: hidden };
  }

  function href(w) {
    // The Italian pages carry <base href="/">, so this reaches the same page.
    // The slug comes with the list; once the walk manifest is in, its slugFor
    // has the final word, as every other trail link on the site.
    var regional = window.DoloPawsRegionalData;
    if (regional && regional.trailHref) return regional.trailHref({ id: w.id, slug: w.slug });
    var slug = regional && regional.slugFor ? regional.slugFor({ id: w.id, slug: w.slug }) : w.slug;
    return 'trail.html?id=' + encodeURIComponent(slug);
  }

  function thumb(w) {
    return w.photo ? '<img src="' + esc(w.photo) + '" alt="" loading="lazy" decoding="async">' : '';
  }

  function close() {
    box.hidden = true;
    box.innerHTML = '';
    shown = [];
    input.setAttribute('aria-expanded', 'false');
  }

  function render() {
    if (!active) return;
    var finder = window.DoloPawsTrailSearch;
    if (finder && finder.ensureTowns) finder.ensureTowns(render);
    var query = input.value.trim();
    if (!query || document.activeElement !== input) { close(); return; }
    var result = matching(query);
    // Nothing to search with yet: say so rather than show an empty list.
    if (!result) {
      box.innerHTML = '<div class="hp-sug-empty"><p>' + esc(say('hp.sug.loading', 'Loading walks…', 'Caricamento dei sentieri…')) + '</p></div>';
      box.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      return;
    }
    shown = result.found.slice(0, 5).map(function (entry) { return entry.w; });
    var it = italian();
    if (!shown.length) {
      box.innerHTML = '<div class="hp-sug-empty"><div class="hp-sug-empty-h">' +
        esc(say('hp.sug.noMatch', 'No trails match “{query}”', 'Nessun sentiero per “{query}”', { query: query })) + '</div>' +
        '<p>' + esc(say('hp.sug.matchesLoading', 'Still loading the walks for your dog…', 'Stiamo ancora caricando i sentieri per il tuo cane…')) + '</p></div>';
    } else {
      box.innerHTML = shown.map(function (w, index) {
        var name = it && w.nameIt ? w.nameIt : w.name;
        // "26 km from Alassio" for a walk found by the town it is near.
        var finder = window.DoloPawsTrailSearch;
        var km = finder && finder.townDistance && !finder.matches(w.english, query, { townless: true }) &&
          !(w.italian && finder.matches(w.italian, query, { townless: true })) ? finder.townDistance(w.english, query) : null;
        var where = km !== null && km !== false
          ? say('hp.sug.fromTown', '{km} km from {town}', 'a {km} km da {town}', { km: km, town: finder.townName(query) })
          : w.valley;
        return '<a class="hp-sug-item" id="hpSuggestion' + index + '" role="option" aria-selected="false" href="' + esc(href(w)) + '">' +
          '<span class="hp-sug-thumb">' + thumb(w) + '</span>' +
          '<span class="hp-sug-main"><span class="hp-sug-name">' + esc(name) + '</span>' +
          '<span class="hp-sug-meta">' + esc(String(w.km).replace('.', it ? ',' : '.')) + ' km · ' + esc(where) + '</span></span>' +
        '</a>';
      }).join('') +
      '<p class="hp-sug-offseason">' + esc(say('hp.sug.matchesLoading', 'Still loading the walks for your dog…', 'Stiamo ancora caricando i sentieri per il tuo cane…')) + '</p>';
    }
    box.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  }

  function onKey(event) {
    if (!active) return;
    if (event.key === 'Escape') { close(); return; }
    if (event.key === 'Enter' && shown.length) {
      event.preventDefault();
      window.location.href = href(shown[0]);
    }
  }

  function onBlur() {
    // Let a tap on a suggestion land before the list goes.
    setTimeout(function () { if (active && document.activeElement !== input) close(); }, 200);
  }

  input.addEventListener('input', render);
  input.addEventListener('focus', render);
  input.addEventListener('keydown', onKey);
  input.addEventListener('blur', onBlur);
  // The list or the search code may land after the first letters.
  window.addEventListener('orma-search-index', render);

  window.addEventListener('orma-search-ready', function () {
    active = false;
    input.removeEventListener('input', render);
    input.removeEventListener('focus', render);
    input.removeEventListener('keydown', onKey);
    input.removeEventListener('blur', onBlur);
    if (window.DoloPawsTrailSearch && window.DoloPawsTrailSearch.forget) window.DoloPawsTrailSearch.forget();
  }, { once: true });

  window.DoloPawsEarlySearch = { matching: matching, render: render };
})();
