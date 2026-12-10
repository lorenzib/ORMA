(function () {
  'use strict';

  var manifest = window.DoloPawsRegionManifest;
  if (!manifest || !manifest.regions) return;
  var loaded = new Set();

  function assetUrl(region, key) {
    var entry = manifest.regions[region];
    return entry && entry[key] ? entry[key] : null;
  }

  function loadRegion(region) {
    var source = assetUrl(region, 'trails');
    if (!source) return Promise.reject(new Error('Unknown ORMA region: ' + region));
    if (loaded.has(region)) return Promise.resolve(window.trails || []);
    return new Promise(function (resolve, reject) {
      var script = document.createElement('script');
      script.src = source;
      script.onload = function () {
        loaded.add(region);
        // Region assignment, which the bundle runs once at startup, has to run
        // again over the trails that just arrived. The presentation audits are
        // already in the file: build-regional-runtime-data.js applies them.
        if (window.DoloPawsRegions) window.DoloPawsRegions.assign(window.trails);
        window.dispatchEvent(new CustomEvent('dolopaws-region-loaded', { detail: { region: region } }));
        resolve(window.trails || []);
      };
      script.onerror = function () { reject(new Error('Could not load ' + region + ' trail data.')); };
      document.head.appendChild(script);
    });
  }

  function poiUrl(region, kind) {
    var key = kind === 'huts-bars' ? 'hutsBars' : (kind === 'dog-routes' ? 'dogRoutes' : kind);
    return assetUrl(region, key);
  }

  function primeTrailDetail(trail) {
    if (!trail || !trail.id) return false;
    try {
      sessionStorage.setItem('orma-trail-detail:' + trail.id, JSON.stringify({
        at: Date.now(),
        trail: trail,
      }));
      return true;
    } catch (error) {
      return false;
    }
  }

  // A URL may name a trail by its id or by its readable slug. The id stays the
  // key -- it addresses the detail files and every link already shared -- so an
  // id always wins, and a slug is resolved to one. Anything unknown is returned
  // unchanged so the "trail not found" path still reports what was asked for.
  function resolveTrailId(value) {
    if (!value) return value;
    var key = String(value);
    if (manifest.trailRegion && manifest.trailRegion[key]) return key;
    return (manifest.slugToId && manifest.slugToId[key]) || key;
  }

  function slugFor(trailOrId) {
    var id = trailOrId && trailOrId.id ? trailOrId.id : trailOrId;
    if (!id) return id;
    if (trailOrId && trailOrId.slug) return trailOrId.slug;
    return (manifest.trailSlug && manifest.trailSlug[String(id)]) || String(id);
  }

  // Every link to a trail is its own page, trails/<slug>.html, the address
  // search knows (it/trails/ for an Italian reader). Two keep the app page,
  // trail.html?id=<slug>: a walk with no page (manifest.noPage, a draft or held
  // walk) and every link inside the iPhone app, which ships no walk pages.
  // Falls back to the id when a trail is not in the manifest, which keeps a
  // link working rather than emitting an empty one.
  var noPage = new Set(manifest.noPage || []);
  function hasPage(trailOrId) {
    var id = resolveTrailId(trailOrId && trailOrId.id ? trailOrId.id : trailOrId);
    var root = document.documentElement;
    return !!(manifest.trailSlug && manifest.trailSlug[String(id)]) && !noPage.has(String(id))
      && !(root && root.classList && root.classList.contains('orma-app'));
  }
  function trailHref(trailOrId, extra) {
    var slug = encodeURIComponent(slugFor(trailOrId));
    var href = hasPage(trailOrId)
      ? (document.documentElement && document.documentElement.lang === 'it' ? 'it/trails/' : 'trails/') + slug + '.html'
      : 'trail.html?id=' + slug;
    if (!extra) return href;
    var first = href.indexOf('?') < 0;
    Object.keys(extra).forEach(function (key) {
      if (extra[key] === undefined || extra[key] === null || extra[key] === '') return;
      href += (first ? '?' : '&') + encodeURIComponent(key) + '=' + encodeURIComponent(extra[key]);
      first = false;
    });
    return href;
  }

  var pendingRegions = [];
  var current = document.currentScript;
  var params = new URLSearchParams(window.location.search);
  var trailId = resolveTrailId(params.get('id'));
  var requested = params.get('region');
  var declared = current && current.dataset.defaultRegion || 'all';
  // `mode` becomes a region name, so the declared intent needs its own flag.
  // It did not have one: `mode === 'trail'` was tested after mode had been
  // overwritten with the region, so it was never true and every trail view
  // document.write'd the whole regional catalogue -- 760 KB, 151 KB gzipped,
  // blocking the parser -- instead of the one 12 KB detail file it needs to
  // paint. That is the cost the comment below says it was avoiding.
  var detailOnly = declared === 'trail';
  var mode = declared;
  if (detailOnly) mode = manifest.trailRegion[trailId] || 'dolomites';
  else if (requested && manifest.regions[requested]) mode = requested;
  var initial = mode === 'all' ? Object.keys(manifest.regions) : [mode];

  // This loader runs synchronously at the end of the HTML parser. The initial
  // regional payload therefore exists before deferred application scripts run.
  initial.forEach(function (region) {
    var entry = manifest.regions[region] || {};
    // A detail page needs one trail to paint its title, facts and route. Loading
    // a whole region here made every mobile detail view wait on the catalogue.
    // The full regional package can still be requested later for nearby trails.
    var alreadyPrimed = detailOnly && trailId && Array.isArray(window.trails) &&
      window.trails.some(function (trail) { return trail && trail.id === trailId; });
    var detailSource = detailOnly && trailId && entry.details && entry.details[trailId]
      ? entry.details[trailId]
      : null;
    var source = alreadyPrimed ? null : (detailSource || assetUrl(region, 'trails'));
    if (!source) return;
    document.write('<script src="' + source + '"><' + '/script>');
    if (source === entry.trails) loaded.add(region);
    // Neighbours -- the nearby grid and the map's nearby layer -- need the rest
    // of the region, so it is still fetched; just not in front of the paint.
    // loadRegion re-runs the annotation chain and announces itself, and the
    // sections that need it listen for that.
    if (detailSource || alreadyPrimed) pendingRegions.push(region);
  });

  // Italian readers get the trail's own text in Italian from a small file per
  // trail, keyed by the English sentence. A trail with no file yet, or a
  // sentence reworded since it was translated, simply stays English.
  function italian() {
    return !!(window.DoloPawsI18n && window.DoloPawsI18n.lang === 'it');
  }
  var textRequested = new Set();
  // In the app the manifest may come from the website (app-trail-data.js), and
  // then so does the text of a trail the app does not carry yet.
  function trailTextUrl(id) {
    return (manifest.base || '') + 'data/trail-text-it/' + encodeURIComponent(id) + '.js';
  }
  function loadTrailText(id) {
    id = resolveTrailId(id);
    if (!id || !italian() || textRequested.has(id)) return Promise.resolve(false);
    textRequested.add(id);
    return new Promise(function (resolve) {
      var script = document.createElement('script');
      script.src = trailTextUrl(id);
      script.onload = function () {
        window.dispatchEvent(new CustomEvent('dolopaws-trail-text', { detail: { id: id } }));
        resolve(true);
      };
      script.onerror = function () { resolve(false); };
      document.head.appendChild(script);
    });
  }
  if (detailOnly && trailId && italian() && manifest.trailRegion[trailId]) {
    textRequested.add(trailId);
    document.write('<script src="' + trailTextUrl(trailId) + '" onerror="this.remove()"><' + '/script>');
  }

  // After the parser is done with the document, not before it starts.
  if (pendingRegions.length) {
    var fetchPending = function () {
      pendingRegions.splice(0).forEach(function (region) {
        loadRegion(region).catch(function () {});
      });
    };
    if (document.readyState === 'complete') fetchPending();
    else window.addEventListener('load', fetchPending, { once: true });
  }

  window.DoloPawsRegionalData = {
    manifest: manifest,
    loadRegion: loadRegion,
    isLoaded: function (region) { return loaded.has(region); },
    trailCount: function (region) { return manifest.regions[region] && manifest.regions[region].trailCount || 0; },
    poiUrl: poiUrl,
    regionForTrail: function (id) { return manifest.trailRegion[resolveTrailId(id)] || null; },
    resolveTrailId: resolveTrailId,
    slugFor: slugFor,
    trailHref: trailHref,
    primeTrailDetail: primeTrailDetail,
    loadTrailText: loadTrailText,
  };
})();
