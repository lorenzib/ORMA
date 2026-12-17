(function(){
  'use strict';

  // Script-written wording goes through i18n.js; the English sentence is its own key.
  function tx(text, vars){
    var i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, function(m, k){ return k in vars ? vars[k] : m; }) : text;
  }
  // A number as the reader writes it (Italian: 2,40 km). English unchanged.
  function num(value){
    var i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    return i18n && typeof i18n.num === 'function' ? i18n.num(value) : value;
  }

  // Record-anywhere walk page. The engine (walk-recorder.js) owns the
  // maths; this file owns geolocation, the map trace, the draft snapshot
  // and the hand-off into the journal.

  // In the app the screen stays on by itself (app-device.js). What still stops
  // a recording there is leaving ORMA, so the note under the buttons says that.
  (function(){
    var note = document.getElementById('wrNote');
    if(!note || !document.documentElement.classList.contains('orma-app')) return;
    note.removeAttribute('data-i18n');
    note.textContent = tx('The screen stays on while you record. Keep ORMA open: if you lock the phone or switch apps, your walk isn’t followed until you come back.');
  })();

  var recorder = window.DoloPawsWalkRecorder.createRecorder();
  var uid = null;
  // No account yet: the walk is recorded and kept on this phone, and an
  // account is offered once it is saved (audit finding 12).
  var GUEST_UID = 'guest';
  var watchId = null;
  var tickTimer = null;
  var draftTimer = null;
  var wakeLock = null;
  var map = null;
  var mapReady = false;
  var lastCenter = null;
  var latestFix = null;
  var overlayRegion = 'dolomites';
  var overlayPromises = {};
  var bootedUid = null;
  var startPending = false;
  var MAX_START_ACCURACY_M = 50;

  var els = {
    time: document.getElementById('wrTime'),
    dist: document.getElementById('wrDist'),
    gps: document.getElementById('wrGps'),
    dog: document.getElementById('wrDog'),
    start: document.getElementById('wrStart'),
    pause: document.getElementById('wrPause'),
    finish: document.getElementById('wrFinish'),
    discard: document.getElementById('wrDiscard'),
    plan: document.getElementById('wrPlan'),
    follow: document.getElementById('wrFollow'),
    gate: document.getElementById('wrGate'),
  };

  function draftKey(){ return 'dolopaws-walk-draft-' + uid; }
  function journalKey(){ return 'dolopaws-journal-' + uid; }

  function fmtTime(ms){
    var s = Math.floor(ms / 1000);
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    var mm = (h ? String(m).padStart(2, '0') : m);
    return (h ? h + ':' : '') + mm + ':' + String(sec).padStart(2, '0');
  }

  // A GPS reading is a chip; a sentence the walker has to read is a note.
  function setGpsText(message, isNote){
    els.gps.textContent = message;
    els.gps.classList.toggle('wr-gps--note', isNote === true);
    var host = document.getElementById('wrMap');
    if(host) host.classList.toggle('wr-map--note', isNote === true);
  }

  function paint(){
    els.time.textContent = fmtTime(recorder.elapsedMs(Date.now()));
    els.dist.textContent = num((recorder.distanceM / 1000).toFixed(2));
  }

  function setButtons(){
    var s = recorder.status;
    els.start.hidden = s !== 'idle' && s !== 'paused';
    els.start.textContent = s === 'paused' ? tx('Resume') : tx('Start recording');
    els.pause.hidden = s !== 'recording';
    els.finish.hidden = s === 'idle';
    els.discard.hidden = s === 'idle';
    if(els.plan) els.plan.hidden = s !== 'idle';
    if(els.follow) els.follow.hidden = s !== 'idle';
    // The tabs stay until a recording starts, then make room for it.
    document.body.classList.toggle('wr-tabs', s === 'idle');
  }

  // ---- Ways out: the four tabs, and a back arrow -----------------------
  // This screen has no top bar, so a phone keeps the same four tabs every
  // other screen has (mobile-nav.js), until Start is pressed.
  var inApp = document.documentElement.classList.contains('orma-app');
  var exploreHref = inApp ? 'index.html' : './?view=explore';
  var savedTab = null;
  (function(){
    var icon = function(paths){
      return '<svg class="topbar-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + paths + '</svg>';
    };
    var bar = document.createElement('nav');
    bar.className = 'site-tabbar wr-tabbar';
    bar.setAttribute('aria-label', 'Sections');
    bar.setAttribute('data-i18n-aria-label', 'topbar.tabs.label');
    [
      ['trails', exploreHref, '<path d="m3 19 6-11 4 6 3-4 5 9Z"/>', 'Explore', 'topbar.tab.explore'],
      ['saved', 'saved.html', '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>', 'Saved', 'saved.nav.saved'],
      ['record', 'walk.html', '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/>', 'Record', 'appTabs.record'],
      ['dog', 'journal.html', '<path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4Zm16 0h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6Z"/>', 'Journal', 'topbar.tab.journalTab'],
    ].forEach(function(tab){
      var link = document.createElement('a');
      link.className = 'site-tab site-tab--' + tab[0];
      link.href = tab[1];
      if(tab[0] === 'record') link.setAttribute('aria-current', 'page');
      link.innerHTML = '<span class="site-tab-icon">' + icon(tab[2]) + '</span><span class="site-tab-text"></span>';
      link.lastChild.textContent = tab[3];
      // i18n.js fills the reader's language in, as it does on every tab bar.
      link.lastChild.setAttribute('data-i18n', tab[4]);
      if(tab[0] === 'saved') savedTab = link;
      bar.appendChild(link);
    });
    // The tabs are the app's alone (17 Dec 2026): the website keeps its
    // top bar and menu.
    if(inApp) document.body.appendChild(bar);
  })();

  // Visitors without an account have no Saved (owner, 10 Dec 2026): the tab
  // is not offered, and "Follow a saved walk" asks them to log in first.
  function syncGuestSaved(){
    var guest = !uid || uid === GUEST_UID;
    if(savedTab) savedTab.style.display = guest ? 'none' : '';
    if(els.follow) els.follow.href = guest ? '/?view=login&next=saved.html' : 'saved.html';
  }

  // Draw a route opens the planner where Explore's map was last looking
  // (script.js keeps that view for the session).
  if(els.plan){
    try {
      var view = sessionStorage.getItem('orma-explore-map-view');
      if(view && /^lat=-?[\d.]+&lng=-?[\d.]+&z=[\d.]+$/.test(view)) els.plan.href = 'route-planner.html?' + view;
    } catch(e){ /* the planner opens on its own default view */ }
  }

  // ---- Map trace -----------------------------------------------------
  function initMap(center, fallback){
    if(map || typeof maplibregl === 'undefined') return;
    var walkMapOptions = {
      container: 'wrMap',
      style: 'https://tiles.openfreemap.org/styles/liberty',
      center: [center.lng, center.lat],
      zoom: fallback ? 9 : 15.5,
      attributionControl: { compact: true },
    };
    map = new maplibregl.Map(window.DoloPawsMapRuntime
      ? window.DoloPawsMapRuntime.mapOptions(walkMapOptions) : walkMapOptions);
    map.on('load', function(){
      if(window.DoloPawsMapRuntime) window.DoloPawsMapRuntime.enhance(map);
      // Same walkable-network detail as every other ORMA map: the marked
      // hiking routes as dashed grey lines with their numbers (Waymarked's
      // raster if our tiles cannot load), plus subtle relief, with the
      // recording trace over the lines and under the numbers.
      var style = window.ORMAMapStyle;
      var firstLabel = map.getStyle().layers.find(function(l){ return l.type === 'symbol'; });
      // The same calm base as every other ORMA map: the base style's own
      // path-number labels ("25;29") and shop, parking and info icons
      // otherwise sit beside our route numbers and compete with them.
      style.quietBasemap(map);
      style.addHikingRoutes(map, { beforeId: firstLabel ? firstLabel.id : undefined });
      map.addSource('terrain-dem', {
        type: 'raster-dem',
        tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
        tileSize: 256, encoding: 'terrarium', maxzoom: 15,
      });
      map.addLayer({ id: 'base-hillshade', type: 'hillshade', source: 'terrain-dem',
        paint: { 'hillshade-exaggeration': 0.25, 'hillshade-shadow-color': '#5A5548', 'hillshade-method': 'igor' } },
        style.networkLayerId(map));
      addPlannedRoute(style);
      map.addSource('walk', { type: 'geojson', data: routeGeo() });
      map.addLayer({ id: 'walk-line', type: 'line', source: 'walk',
        paint: { 'line-color': '#C4652F', 'line-width': 4 },
        layout: { 'line-cap': 'round', 'line-join': 'round' } }, style.walkLineBeforeId(map));
      map.addSource('walk-position', { type: 'geojson', data: positionGeo(latestFix) });
      map.addLayer({ id: 'walk-position-accuracy', type: 'fill', source: 'walk-position',
        filter: ['==', ['geometry-type'], 'Polygon'],
        paint: { 'fill-color': '#3E7A91', 'fill-opacity': 0.16 } }, 'walk-line');
      map.addLayer({ id: 'walk-position-dot', type: 'circle', source: 'walk-position',
        filter: ['==', ['geometry-type'], 'Point'],
        paint: { 'circle-radius': 9, 'circle-color': '#3E7A91', 'circle-stroke-color': '#fff', 'circle-stroke-width': 3 } });
      mapReady = true;
      installMapControls();
      updatePositionSource();
    });
  }

  // "Walk it" on a saved draft opens the recorder with ?route=<id>: the
  // drawn line sits under the recording so the walker can follow it. A
  // guest's drafts live on the device they were drawn on; an account's
  // follow it, so a route drawn on the laptop may arrive a moment after the
  // page opens, once the account has answered. A phone that cannot find the
  // route says why instead of showing an empty map without a word.
  function plannedRoute(){
    var id = new URLSearchParams(window.location.search).get('route');
    if(!id) return null;
    var drafts = window.DoloPawsRouteDrafts;
    return { draft: drafts && drafts.find ? drafts.find(id) : null };
  }
  // Said as soon as the page opens, map or no map. `account` is what the
  // account said about drafts: nothing yet, or the last sync result.
  // The app records on with the screen locked (ORMAWalkTrack, app-device.js);
  // a browser needs the page open, so the note says which.
  var screenNoteKey = window.ORMAWalkTrack ? 'page.walk.lockTheScreenOk' : 'page.walk.keepTheScreenOnWhile';
  var screenNoteText = window.ORMAWalkTrack
    ? 'You can lock your phone. ORMA keeps recording until you pause or finish.'
    : 'Keep the screen on while recording, background tracking needs the page open.';
  function screenNote(){ return window.t ? window.t(screenNoteKey) : screenNoteText; }
  (function noteScreen(){
    var note = document.getElementById('wrNote');
    if(!note || !window.ORMAWalkTrack) return;
    note.setAttribute('data-i18n', screenNoteKey);
    note.textContent = screenNote();
  })();

  (function notePlannedRoute(){
    var note = document.getElementById('wrNote');
    if(!plannedRoute() || !note) return;
    var account = null;
    var say = function(){
      var planned = plannedRoute();
      note.removeAttribute('data-i18n');
      if(planned.draft){
        note.textContent = tx('Your drawn route is on the map.') + ' ' + screenNote();
      }else if(!account){
        note.textContent = tx('Looking for your drawn route…');
      }else if(account.guest){
        note.textContent = tx('This route is not saved on this phone. Log in on both devices and your drafts follow you, or download its GPX from Saved → My routes on the device where you drew it.');
      }else if(account.ok){
        note.textContent = tx('This route is not in your account. It may have been deleted, or drawn on another device while logged out.');
      }else{
        note.textContent = tx('Your account could not be reached, so this route could not be loaded. Check your connection and reload.');
      }
    };
    say();
    window.addEventListener('dolopaws-i18n-ready', say, { once: true });
    window.addEventListener('orma-drafts-synced', function(event){
      account = event.detail || { ok: false, guest: true };
      say();
      // The map may already be up: draw the route that has just arrived.
      if(map && map.getSource && map.getSource('walk')) addPlannedRoute(window.ORMAMapStyle);
    });
    // No word from the account at all (offline, or it never loaded).
    setTimeout(function(){ if(!account){ account = { ok: false, guest: !(window.DoloPawsAuth && window.DoloPawsAuth.currentUser) }; say(); } }, 8000);
  })();
  function addPlannedRoute(style){
    var planned = plannedRoute();
    var draft = planned && planned.draft;
    if(!draft || !style || map.getSource('walk-planned')) return;
    var line = draft.path.map(function(p){ return [p[1], p[0]]; });
    map.addSource('walk-planned', { type: 'geojson', data: { type: 'Feature', geometry: { type: 'LineString', coordinates: line } } });
    map.addLayer({ id: 'walk-planned-line', type: 'line', source: 'walk-planned',
      paint: { 'line-color': '#5B4A8A', 'line-width': 3, 'line-opacity': .75 },
      layout: { 'line-cap': 'round', 'line-join': 'round' } },
      // Always under the recorded line, also when it arrives after it.
      map.getLayer('walk-line') ? 'walk-line' : style.walkLineBeforeId(map));
    // Before the first GPS fix the map shows the whole drawn route.
    if(!latestFix){
      var west = Infinity, south = Infinity, east = -Infinity, north = -Infinity;
      line.forEach(function(c){ west = Math.min(west, c[0]); east = Math.max(east, c[0]); south = Math.min(south, c[1]); north = Math.max(north, c[1]); });
      try { map.fitBounds([[west, south], [east, north]], { padding: 48, duration: 0, maxZoom: 16 }); } catch(e){}
    }
  }

  function routeGeo(){
    // One line per tracked stretch. A stretch the phone could not follow is a
    // gap on the map, not a straight line across country nobody walked.
    return { type: 'Feature', geometry: {
      type: 'MultiLineString',
      coordinates: recorder.summary(Date.now()).segments.map(function(segment){
        return segment.map(function(p){ return [p[1], p[0]]; });
      }),
    } };
  }

  function positionGeo(fix){
    if(!fix) return { type:'FeatureCollection', features:[] };
    var accuracy = Math.max(5, Math.min(Number(fix.accuracy) || 5, 500));
    var latStep = accuracy / 111320;
    var lngStep = accuracy / (111320 * Math.max(0.2, Math.cos(fix.lat * Math.PI / 180)));
    var ring = [];
    for(var i = 0; i <= 48; i++){
      var angle = (i / 48) * Math.PI * 2;
      ring.push([fix.lng + Math.cos(angle) * lngStep, fix.lat + Math.sin(angle) * latStep]);
    }
    return { type:'FeatureCollection', features:[
      { type:'Feature', properties:{ accuracy:accuracy }, geometry:{ type:'Polygon', coordinates:[ring] } },
      { type:'Feature', properties:{ accuracy:accuracy }, geometry:{ type:'Point', coordinates:[fix.lng, fix.lat] } },
    ] };
  }

  function updatePositionSource(){
    if(!mapReady) return;
    var source = map.getSource('walk-position');
    if(source) source.setData(positionGeo(latestFix));
  }

  function regionForFix(fix){
    // Savoy lies west of 9°E. East of it the walker is in the region of the
    // nearest trail ORMA knows, which is how the water and hut layers are split.
    if(!fix) return 'dolomites';
    if(fix.lng < 9){
      // Courmayeur and Chamonix share a meridian, as do Bardonecchia and
      // Modane, and Ticino lies west of 9°E too; the nearest locality decides.
      var regions = window.DoloPawsRegions;
      var near = regions && regions.nearestLocality ? regions.nearestLocality(fix.lat, fix.lng).region : null;
      return near === 'aosta' || near === 'piedmont' || near === 'switzerland' || near === 'frenchalps' ? near : 'savoy';
    }
    var best = 'dolomites';
    var bestD = Infinity;
    (Array.isArray(window.trails) ? window.trails : []).forEach(function(trail){
      if(!trail || trail.region === 'savoy' || trail.region === 'frenchalps' || typeof trail.lat !== 'number' || typeof trail.lng !== 'number') return;
      var d = Math.pow(trail.lat - fix.lat, 2) + Math.pow((trail.lng - fix.lng) * Math.cos(fix.lat * Math.PI / 180), 2);
      if(d < bestD){ bestD = d; best = trail.region || 'dolomites'; }
    });
    return best;
  }

  function regionAsset(key){
    var manifest = window.DoloPawsRegionManifest;
    var region = manifest && manifest.regions && manifest.regions[overlayRegion];
    return region && region[key];
  }

  function pointFeature(feature){
    var geometry = feature && feature.geometry;
    if(!geometry || geometry.type === 'Point') return feature;
    var ring = geometry.type === 'Polygon' ? (geometry.coordinates[0] || [])
      : geometry.type === 'MultiPolygon' ? ((geometry.coordinates[0] || [])[0] || []) : [];
    if(!ring.length) return null;
    var lng = ring.reduce(function(sum, point){ return sum + point[0]; }, 0) / ring.length;
    var lat = ring.reduce(function(sum, point){ return sum + point[1]; }, 0) / ring.length;
    return { type:'Feature', properties:feature.properties || {}, geometry:{ type:'Point', coordinates:[lng, lat] } };
  }

  function addPointOverlay(sourceId, prefix, features, color){
    if(map.getSource(sourceId)) return;
    map.addSource(sourceId, { type:'geojson', data:{ type:'FeatureCollection', features:features }, cluster:true, clusterRadius:50 });
    var before = map.getLayer('walk-line') ? 'walk-line' : undefined;
    map.addLayer({ id:prefix + '-points', type:'circle', source:sourceId,
      filter:['!', ['has', 'point_count']], layout:{ visibility:'none' },
      paint:{ 'circle-radius':6, 'circle-color':color, 'circle-opacity':0.9, 'circle-stroke-width':2, 'circle-stroke-color':'#fff' } }, before);
    map.addLayer({ id:prefix + '-clusters', type:'circle', source:sourceId,
      filter:['has', 'point_count'], layout:{ visibility:'none' },
      paint:{ 'circle-radius':['step', ['get', 'point_count'], 17, 5, 21, 15, 25], 'circle-color':color,
        'circle-opacity':0.82, 'circle-stroke-width':2, 'circle-stroke-color':'#fff' } }, before);
    map.addLayer({ id:prefix + '-cluster-count', type:'symbol', source:sourceId,
      filter:['has', 'point_count'], layout:{ visibility:'none', 'text-field':['get', 'point_count_abbreviated'], 'text-size':11 },
      paint:{ 'text-color':'#fff' } }, before);
    map.on('click', prefix + '-points', function(event){
      var feature = event.features && event.features[0];
      if(!feature) return;
      var properties = feature.properties || {};
      var label = properties.name || properties.label || properties.amenity || properties.tourism || tx('Map point');
      new maplibregl.Popup({ offset:12 }).setLngLat(feature.geometry.coordinates).setText(String(label)).addTo(map);
    });
  }

  function ensureWater(){
    if(map.getSource('walk-water')) return Promise.resolve(['walk-water-points','walk-water-clusters','walk-water-cluster-count']);
    if(!overlayPromises.water){
      overlayPromises.water = fetch(regionAsset('water')).then(function(response){
        if(!response.ok) throw new Error('Water layer unavailable');
        return response.json();
      }).then(function(data){
        var points = (data.features || []).map(pointFeature).filter(Boolean);
        addPointOverlay('walk-water', 'walk-water', points, '#4E90A8');
        return ['walk-water-points','walk-water-clusters','walk-water-cluster-count'];
      });
    }
    return overlayPromises.water;
  }

  function ensureAmenities(){
    if(map.getSource('walk-huts') && map.getSource('walk-food')) return Promise.resolve(true);
    if(!overlayPromises.amenities){
      overlayPromises.amenities = fetch(regionAsset('hutsBars')).then(function(response){
        if(!response.ok) throw new Error('Amenity layers unavailable');
        return response.json();
      }).then(function(data){
        var points = (data.features || []).map(pointFeature).filter(Boolean);
        function isHut(feature){
          var p = feature.properties || {};
          return p.tourism === 'alpine_hut' || p.tourism === 'wilderness_hut' || p.amenity === 'shelter';
        }
        addPointOverlay('walk-huts', 'walk-huts', points.filter(isHut), '#8A5A16');
        addPointOverlay('walk-food', 'walk-food', points.filter(function(feature){ return !isHut(feature); }), '#C4652F');
        return true;
      });
    }
    return overlayPromises.amenities;
  }

  function ensureLifts(){
    if(map.getSource('walk-lifts')) return Promise.resolve(['walk-lifts-line','walk-lifts-labels']);
    if(!overlayPromises.lifts){
      overlayPromises.lifts = new Promise(function(resolve, reject){
        function build(){
          if(typeof gondolas === 'undefined') { reject(new Error('Lift layer unavailable')); return; }
          var lifts = gondolas.filter(function(lift){
            var region = lift.country === 'FR' ? (lift.from && regionForFix(lift.from) === 'frenchalps' ? 'frenchalps' : 'savoy') : (lift.from ? regionForFix(lift.from) : null);
            return region === overlayRegion;
          });
          var features = lifts.map(function(lift){ return { type:'Feature', properties:{ name:lift.name, status:lift.status },
            geometry:{ type:'LineString', coordinates:[[lift.from.lng,lift.from.lat],[lift.to.lng,lift.to.lat]] } }; });
          map.addSource('walk-lifts', { type:'geojson', data:{ type:'FeatureCollection', features:features } });
          var before = map.getLayer('walk-line') ? 'walk-line' : undefined;
          map.addLayer({ id:'walk-lifts-line', type:'line', source:'walk-lifts', layout:{ visibility:'none' },
            paint:{ 'line-color':['match',['get','status'],'summer','#4E90A8','no-summer','#9C3A25','#5A5548'], 'line-width':2 } }, before);
          map.addLayer({ id:'walk-lifts-labels', type:'symbol', source:'walk-lifts', layout:{ visibility:'none',
            'symbol-placement':'line', 'text-field':['get','name'], 'text-size':10 },
            paint:{ 'text-color':'#2E4034', 'text-halo-color':'#fff', 'text-halo-width':1.5 } }, before);
          resolve(['walk-lifts-line','walk-lifts-labels']);
        }
        if(typeof gondolas !== 'undefined'){ build(); return; }
        var script = document.createElement('script');
        script.src = 'trails-data.js?v=20260810';
        script.onload = build;
        script.onerror = function(){ reject(new Error('Lift layer unavailable')); };
        document.head.appendChild(script);
      });
    }
    return overlayPromises.lifts;
  }

  function installMapControls(){
    var host = map && map.getContainer();
    if(!host || host.querySelector('.wr-style-switch')) return;

    var layersButton = document.createElement('button');
    layersButton.type = 'button';
    layersButton.className = 'map-btn wr-layers-btn';
    layersButton.textContent = tx('Layers');
    layersButton.setAttribute('aria-expanded', 'false');
    host.appendChild(layersButton);

    var panel = document.createElement('div');
    panel.className = 'map-panel wr-map-panel';
    panel.hidden = true;
    host.appendChild(panel);

    function layerChip(label, layerIds, initiallyOn){
      var on = initiallyOn;
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'map-chip' + (on ? ' on' : '');
      chip.textContent = label;
      chip.setAttribute('aria-pressed', String(on));
      chip.addEventListener('click', function(){
        on = !on;
        layerIds.forEach(function(id){ if(map.getLayer(id)) map.setLayoutProperty(id, 'visibility', on ? 'visible' : 'none'); });
        chip.classList.toggle('on', on);
        chip.setAttribute('aria-pressed', String(on));
      });
      panel.appendChild(chip);
    }
    layerChip(tx('Marked hiking routes'), window.ORMAMapStyle.HIKING_LAYER_IDS, true);

    function lazyLayerChip(label, loader, loadingLabel, unavailableLabel){
      var on = false;
      var ids = [];
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'map-chip';
      chip.textContent = label;
      chip.setAttribute('aria-pressed', 'false');
      chip.addEventListener('click', function(){
        if(on){
          on = false;
          ids.forEach(function(id){ if(map.getLayer(id)) map.setLayoutProperty(id, 'visibility', 'none'); });
          chip.classList.remove('on');
          chip.setAttribute('aria-pressed', 'false');
          return;
        }
        chip.disabled = true;
        chip.textContent = loadingLabel;
        loader().then(function(layerIds){
          ids = layerIds;
          on = true;
          ids.forEach(function(id){ if(map.getLayer(id)) map.setLayoutProperty(id, 'visibility', 'visible'); });
          chip.classList.add('on');
          chip.setAttribute('aria-pressed', 'true');
          chip.textContent = label;
        }).catch(function(){
          chip.textContent = unavailableLabel;
        }).finally(function(){ chip.disabled = false; });
      });
      panel.appendChild(chip);
    }
    lazyLayerChip(tx('Lifts'), ensureLifts, tx('Loading lifts…'), tx('Lifts unavailable'));
    lazyLayerChip(tx('Water'), ensureWater, tx('Loading water…'), tx('Water unavailable'));
    lazyLayerChip(tx('Huts'), function(){ return ensureAmenities().then(function(){
      return ['walk-huts-points','walk-huts-clusters','walk-huts-cluster-count'];
    }); }, tx('Loading huts…'), tx('Huts unavailable'));
    lazyLayerChip(tx('Food'), function(){ return ensureAmenities().then(function(){
      return ['walk-food-points','walk-food-clusters','walk-food-cluster-count'];
    }); }, tx('Loading food…'), tx('Food unavailable'));
    layerChip(tx('Relief shading'), ['base-hillshade'], true);

    layersButton.addEventListener('click', function(){
      panel.hidden = !panel.hidden;
      layersButton.textContent = panel.hidden ? tx('Layers') : tx('Close layers');
      layersButton.setAttribute('aria-expanded', String(!panel.hidden));
    });

    function ensureSatellite(){
      if(map.getLayer('satellite-layer')) return true;
      if(!map.isStyleLoaded()) return false;
      map.addSource('satellite', {
        type:'raster',
        tiles:['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
        tileSize:256,
        maxzoom:19,
        attribution:'Imagery © Esri',
      });
      map.addLayer({ id:'satellite-layer', type:'raster', source:'satellite', layout:{ visibility:'none' },
        paint:{ 'raster-resampling':'linear', 'raster-fade-duration':100 } },
        window.ORMAMapStyle.networkLayerId(map));
      return true;
    }

    var styleSwitch = document.createElement('div');
    styleSwitch.className = 'td-layer-switch wr-style-switch';
    styleSwitch.setAttribute('role', 'group');
    styleSwitch.setAttribute('aria-label', tx('Map style'));
    styleSwitch.innerHTML = '<button type="button" class="on" data-wr-base="map" aria-pressed="true">' + tx('Map') + '</button>' +
      '<button type="button" data-wr-base="satellite" aria-pressed="false">' + tx('Satellite') + '</button>' +
      '<button type="button" data-wr-3d aria-pressed="false">3D</button>';
    host.appendChild(styleSwitch);
    styleSwitch.addEventListener('click', function(event){
      var terrainButton = event.target.closest('[data-wr-3d]');
      if(terrainButton){
        var terrainOn = !terrainButton.classList.contains('on');
        map.setTerrain(terrainOn ? { source:'terrain-dem', exaggeration:1.3 } : null);
        map.easeTo({ pitch:terrainOn ? 38 : 0, duration:500 });
        terrainButton.classList.toggle('on', terrainOn);
        terrainButton.setAttribute('aria-pressed', String(terrainOn));
        return;
      }
      var baseButton = event.target.closest('[data-wr-base]');
      if(!baseButton || !ensureSatellite()) return;
      var satelliteOn = baseButton.getAttribute('data-wr-base') === 'satellite';
      map.setLayoutProperty('satellite-layer', 'visibility', satelliteOn ? 'visible' : 'none');
      styleSwitch.querySelectorAll('[data-wr-base]').forEach(function(button){
        var selected = button === baseButton;
        button.classList.toggle('on', selected);
        button.setAttribute('aria-pressed', String(selected));
      });
    });

    var locateButton = document.createElement('button');
    locateButton.type = 'button';
    locateButton.className = 'wr-locate';
    locateButton.setAttribute('aria-label', tx('Centre map on my position'));
    locateButton.textContent = '◎';
    locateButton.addEventListener('click', function(){
      if(latestFix && map) map.easeTo({ center:[latestFix.lng, latestFix.lat], zoom:Math.max(map.getZoom(), 15), duration:500 });
      else requestCurrentPosition();
    });
    host.appendChild(locateButton);
  }

  function traceUpdate(fix){
    latestFix = fix;
    overlayRegion = regionForFix(fix);
    if(!map){ initMap(fix, false); return; }
    updatePositionSource();
    if(mapReady){
      var src = map.getSource('walk');
      if(src) src.setData(routeGeo());
    }
    if(!lastCenter || window.DoloPawsWalkRecorder.haversineM(lastCenter, fix) > 25){
      lastCenter = { lat: fix.lat, lng: fix.lng };
      map.easeTo({ center: [fix.lng, fix.lat], duration: 500 });
    }
  }

  // ---- Geolocation ---------------------------------------------------
  function requestCurrentPosition(){
    if(!navigator.geolocation){
      setGpsText(tx('Location is not available in this browser'));
      initMap({ lat:46.54, lng:11.80 }, true);
      return;
    }
    setGpsText(tx('Finding your position…'));
    navigator.geolocation.getCurrentPosition(function(pos){
      var fix = { lat:pos.coords.latitude, lng:pos.coords.longitude, accuracy:pos.coords.accuracy, timestamp:pos.timestamp };
      setGpsText(tx('GPS ±{accuracy} m', { accuracy: Math.round(pos.coords.accuracy) }));
      traceUpdate(fix);
    }, function(){
      setGpsText(tx('Location unavailable, tap ◎ after allowing access'));
      initMap({ lat:46.54, lng:11.80 }, true);
    }, { enableHighAccuracy:true, maximumAge:5000, timeout:12000 });
  }

  // Positions reach the recorder one at a time from the browser's watch, or
  // in a batch from the app (ORMAWalkTrack, app-device.js), which records on
  // with the screen locked and hands over what it kept when the page is back.
  function takePositions(list){
    var last = null, lastPos = null, gap = false, accepted = false, weak = false;
    list.forEach(function(pos){
      var fix = fixFromPosition(pos);
      if(!fix) return;
      var result = recorder.addFix(fix);
      if(result.gap) gap = true;
      if(result.accepted || result.reason === 'jitter'){ accepted = true; weak = false; }
      else weak = true;
      last = fix; lastPos = pos;
    });
    if(!last) return;
    if(gap){
      // The phone stopped reporting: a locked screen or another app. Say so,
      // because the stretch in between is missing from the walk.
      setGpsText(tx('Recording stopped while the phone was away. That stretch is missing from this walk.'), true);
    } else {
      setGpsText(accepted && !weak
        ? tx('GPS ±{accuracy} m', { accuracy: Math.round(lastPos.coords.accuracy) })
        : tx('GPS signal is weak, walk on, it will catch up'));
    }
    traceUpdate(last);
    paint();
  }

  function startWatch(){
    if(watchId != null) return;
    var track = window.ORMAWalkTrack;
    if(track){
      watchId = 'app';
      track.start(takePositions, function(){
        setGpsText(tx('Location unavailable, check permissions'));
      }).catch(function(){
        // An app without the native recorder: the web view's own watch.
        if(watchId === 'app'){ watchId = null; startBrowserWatch(); }
      });
      return;
    }
    startBrowserWatch();
  }

  function startBrowserWatch(){
    if(watchId != null || !navigator.geolocation) return;
    watchId = navigator.geolocation.watchPosition(function(pos){
      takePositions([pos]);
    }, function(){
      setGpsText(tx('Location unavailable, check permissions'));
    }, { enableHighAccuracy: true, maximumAge: 2000, timeout: 15000 });
  }

  function fixFromPosition(pos){
    if(!pos || !pos.coords) return null;
    var fix = {
      lat: Number(pos.coords.latitude), lng: Number(pos.coords.longitude),
      accuracy: Number(pos.coords.accuracy), timestamp: pos.timestamp || Date.now(),
    };
    if(!Number.isFinite(fix.lat) || !Number.isFinite(fix.lng) || !Number.isFinite(fix.accuracy)) return null;
    return fix;
  }

  function resetStartButton(){
    startPending = false;
    els.start.disabled = false;
    setButtons();
  }

  function locationErrorText(error){
    if(error && error.code === 1) return tx('Location access is off, allow it in your browser settings, then try again');
    if(error && error.code === 3) return tx('Could not find your location, move outdoors and try again');
    return tx('Location unavailable, check permissions and try again');
  }

  function startWithLocation(){
    if(startPending) return;
    if(!navigator.geolocation){
      setGpsText(tx('Location is required to record a walk'));
      return;
    }
    startPending = true;
    els.start.disabled = true;
    els.start.textContent = tx('Finding location…');
    setGpsText(tx('Finding your position before starting…'));
    navigator.geolocation.getCurrentPosition(function(pos){
      var fix = fixFromPosition(pos);
      if(!fix){
        setGpsText(tx('Location unavailable, try again'));
        resetStartButton();
        return;
      }
      if(fix.accuracy > MAX_START_ACCURACY_M){
        setGpsText(tx('GPS signal is too weak, move outdoors and try again'));
        resetStartButton();
        return;
      }
      if(recorder.status === 'idle') recorder.start(Date.now());
      else recorder.resume(Date.now());
      recorder.addFix(fix);
      setGpsText(tx('GPS ±{accuracy} m', { accuracy: Math.round(fix.accuracy) }));
      traceUpdate(fix);
      startWatch();
      if(!tickTimer) tickTimer = setInterval(paint, 1000);
      if(!draftTimer) draftTimer = setInterval(saveDraft, 10000);
      resetStartButton();
      paint();
    }, function(error){
      setGpsText(locationErrorText(error));
      resetStartButton();
    }, { enableHighAccuracy:true, maximumAge:5000, timeout:15000 });
  }

  function stopWatch(){
    if(watchId === 'app'){ if(window.ORMAWalkTrack) window.ORMAWalkTrack.stop(); }
    else if(watchId != null && navigator.geolocation) navigator.geolocation.clearWatch(watchId);
    watchId = null;
  }

  function requestWakeLock(){
    // The app records with the screen locked, so the phone may sleep as usual.
    if(window.ORMAWalkTrack) return;
    if(!('wakeLock' in navigator)) return;
    navigator.wakeLock.request('screen').then(function(lock){ wakeLock = lock; }).catch(function(){});
  }
  function releaseWakeLock(){ if(wakeLock){ wakeLock.release().catch(function(){}); wakeLock = null; } }

  // ---- Draft (crash recovery) ---------------------------------------
  function saveDraft(){
    try {
      var snap = recorder.snapshot();
      snap.savedAt = Date.now();
      localStorage.setItem(draftKey(), JSON.stringify(snap));
    } catch(e){}
  }
  function clearDraft(){ try { localStorage.removeItem(draftKey()); } catch(e){} }

  function tryRestoreDraft(){
    // A walk already under way (a guest who signs in mid-walk) keeps going.
    if(recorder.status !== 'idle') return;
    var snap = null;
    try { snap = JSON.parse(localStorage.getItem(draftKey()) || 'null'); } catch(e){}
    if(!snap || !Array.isArray(snap.points) || !snap.points.length) return;
    if(!window.confirm(tx('An unfinished walk was found. Continue it?'))){ clearDraft(); return; }
    recorder.restore(snap, Date.now());
    var last = snap.points[snap.points.length - 1];
    if(last) initMap(last);
    paint();
    setButtons();
  }

  // ---- Journal hand-off ----------------------------------------------
  function saveToJournal(){
    var now = Date.now();
    var store = window.DoloPawsJournalStore;
    var summary = recorder.finish(now);
    var entry = window.DoloPawsWalkRecorder.buildJournalEntry(summary, {
      now: now,
      id: store ? store.newId(now) : undefined,
    });
    // updatedAt is what tells the account's copy of this journal that the walk
    // is new. The journal page pushes it up on its next sync, which is also
    // how a walk recorded offline or on a restored session reaches the account.
    entry.updatedAt = now;
    var guest = uid === GUEST_UID;
    try {
      var entries = [];
      try { entries = JSON.parse(localStorage.getItem(journalKey())) || []; } catch(e){}
      entries.unshift(entry);
      entries.sort(function(a, b){ return new Date(b.date) - new Date(a.date); });
      localStorage.setItem(journalKey(), JSON.stringify(entries));
    } catch(e){}
    clearDraft();
    if(guest){ showGuestSaved(); return; }
    // The journal opens on this walk, asking for a photo and who came along.
    window.location.href = 'journal.html?saved=' + encodeURIComponent(entry.id);
  }

  // A guest's walk stays on this phone. The account is offered now, once
  // there is something worth keeping; signing up moves the walk in.
  function showGuestSaved(){
    if(els.gate) els.gate.hidden = false;
    else window.location.href = '/';
  }

  // ---- Controls ------------------------------------------------------
  els.start.addEventListener('click', function(){
    if(!uid) enterMember(GUEST_UID, null);
    // Ask for the screen lock here, in the tap itself. Asked later, from the
    // geolocation callback, the request has lost its user gesture; a browser
    // that refuses it lets the screen sleep, the page freeze, and the walk
    // stop being recorded without a word.
    requestWakeLock();
    startWithLocation();
  });

  els.pause.addEventListener('click', function(){
    recorder.pause(Date.now());
    stopWatch();
    saveDraft();
    setButtons();
    paint();
  });

  els.finish.addEventListener('click', function(){
    if(recorder.distanceM < 50 && !window.confirm(tx('Barely any distance was recorded. Save anyway?'))) return;
    stopWatch();
    releaseWakeLock();
    saveToJournal();
  });

  els.discard.addEventListener('click', function(){
    if(!window.confirm(tx('Discard this walk? It will not be saved.'))) return;
    stopWatch();
    releaseWakeLock();
    clearDraft();
    window.location.href = '/';
  });

  // Re-acquire the wake lock when the tab comes back.
  document.addEventListener('visibilitychange', function(){
    if(document.visibilityState === 'visible' && recorder.status === 'recording') requestWakeLock();
  });
  // The back arrow returns to the screen this one was opened from; opened
  // on its own, it goes to Explore (the app's map, the website's list).
  // It used to leave a live recording without a word.
  var backLink = document.getElementById('wrBack');
  if(backLink) backLink.href = exploreHref;
  function cameFromOrma(){
    try {
      return !!document.referrer && new URL(document.referrer).origin === window.location.origin
        && !/(^|\/)walk\.html$/.test(new URL(document.referrer).pathname) && window.history.length > 1;
    } catch(e){ return false; }
  }
  if(backLink) backLink.addEventListener('click', function(event){
    if(recorder.status === 'recording' || recorder.status === 'paused'){
      if(!window.confirm(tx('Leave this recording? It stops counting while you are away. It is kept on this phone and you can continue it when you come back.'))){
        event.preventDefault();
        return;
      }
      saveDraft();
    }
    if(cameFromOrma()){
      event.preventDefault();
      window.history.back();
    }
  });
  window.addEventListener('beforeunload', function(){
    if(recorder.status === 'recording' || recorder.status === 'paused') saveDraft();
  });

  // ---- Boot: an account's journal, or a guest's walk on this phone ----
  function cachedMember(){
    try {
      var summary = JSON.parse(localStorage.getItem('dolopaws-profile-summary') || 'null');
      return summary && typeof summary === 'object' ? summary : null;
    } catch(e){ return null; }
  }

  // The website does not record (owner, 16 Dec 2026): a browser stops
  // tracking when the screen locks. Outside the app this page is one screen
  // saying where recording lives; no map, no location prompt. A walk left
  // unfinished in this browser can still be opened and finished.
  function unfinishedWalkHere(){
    try {
      for(var i = 0; i < localStorage.length; i++){
        var key = localStorage.key(i);
        if(!key || key.indexOf('dolopaws-walk-draft-') !== 0) continue;
        var snap = JSON.parse(localStorage.getItem(key) || 'null');
        if(snap && Array.isArray(snap.points) && snap.points.length) return true;
      }
    } catch(e){}
    return false;
  }
  var appOnly = !inApp && !unfinishedWalkHere();
  // On the website this screen is the "in the app" message, so it keeps the
  // site's top bar like every other page (owner, 16 Dec 2026): Record was the
  // one place with no way to the rest of the site on a computer. The recorder
  // itself (the app, or an unfinished walk on this phone) keeps the whole
  // screen. mobile-nav.js turns the plain links into the full bar.
  if(appOnly && !document.querySelector('.topnav')){
    var siteTop = document.createElement('div');
    siteTop.className = 'topnav';
    siteTop.innerHTML = '<a class="brand" href="./"><img src="logo.svg?v=6" alt="">ORMA</a><div class="links">' +
      '<a href="./?view=explore" data-i18n="topbar.tab.explore">Explore</a>' +
      '<a href="collections.html" data-i18n="saved.nav.collections">Collections</a>' +
      '<a href="safety-guide.html" data-i18n="saved.nav.safety">Dog safety</a>' +
      '<a href="journal.html" data-i18n="saved.nav.journal">Journal</a>' +
      '<a class="account-btn" href="./?view=login&amp;next=walk.html" data-i18n="nav.login">Log in</a></div>';
    document.body.insertBefore(siteTop, document.body.firstChild);
    document.body.setAttribute('data-dog-banner', 'off');
    document.body.classList.add('wr-site-top');
    var siteNav = document.createElement('script');
    siteNav.src = 'mobile-nav.js?v=20261214-2';
    document.body.appendChild(siteNav);
  }
  function showAppOnly(){
    var screen = document.getElementById('wrAppOnly');
    if(!screen || !screen.hidden) return;
    var copy = window.ORMADeviceHandoff && window.ORMADeviceHandoff.recordingCopy
      ? window.ORMADeviceHandoff.recordingCopy() : null;
    var set = function(id, text){ var el = document.getElementById(id); if(el) el.textContent = text; return el; };
    set('wrAppOnlyKick', copy ? copy.kicker : tx('In the ORMA app'));
    set('wrAppOnlyTitle', copy ? copy.title : tx('Recording is in the ORMA app'));
    set('wrAppOnlyText', copy ? copy.text : '');
    var soon = set('wrAppOnlySoon', copy ? copy.soon : '');
    if(soon) soon.hidden = !soon.textContent;
    var store = set('wrAppOnlyStore', copy ? copy.storeLabel : '');
    if(store && copy && copy.storeUrl){ store.href = copy.storeUrl; store.hidden = false; }
    set('wrAppOnlyPlan', tx('Draw a route instead'));
    set('wrAppOnlyBack', tx('Back to Explore'));
    screen.hidden = false;
  }

  function enterMember(memberUid, summary){
    if(!memberUid) return false;
    els.gate.hidden = true;
    // Mid-walk sign-in keeps recording; the walk is saved to the account.
    uid = memberUid;
    syncGuestSaved();
    if(appOnly){ showAppOnly(); return true; }
    if(memberUid === GUEST_UID) els.dog.textContent = !window.ORMADeviceHandoff || window.ORMADeviceHandoff.isHandheld()
      ? tx('Recording on this phone') : tx('Recording on this device');
    else if(summary && summary.name) els.dog.textContent = tx('Walking with {name}', { name: summary.name });
    if(bootedUid === memberUid) return true;
    bootedUid = memberUid;
    var store = window.DoloPawsJournalStore;
    if(memberUid !== GUEST_UID && store && store.adoptGuestWalks){
      try { store.adoptGuestWalks(localStorage, memberUid); } catch(e){}
    }
    tryRestoreDraft();
    // Prime the map and the live-position dot even before Start.
    requestCurrentPosition();
    return true;
  }

  function boot(){
    var authApi = window.DoloPawsAuth;
    var user = authApi && authApi.currentUser;
    var summary = cachedMember();
    if(user){ enterMember(user.uid, summary); return; }
    // The walk journal is local-first. A cached UID from a previously
    // confirmed session lets recording open immediately (and offline), while
    // Firebase restores in the background. Logout removes this summary.
    if(summary && summary.uid && !(authApi && authApi.authResolved)){
      enterMember(summary.uid, summary);
      return;
    }
    // No account: record as a guest, on this phone.
    enterMember(GUEST_UID, null);
  }

  // onChange is firebase-init's own registry, it fires for every auth
  // state including session restore. The DOM 'dolopaws-auth-changed' event
  // only exists on pages that load auth-ui.js, which this page does not.
  function watchAuth(){
    var summary = cachedMember();
    if(summary && summary.uid) enterMember(summary.uid, summary);
    if(window.DoloPawsAuth && typeof window.DoloPawsAuth.onChange === 'function'){
      window.DoloPawsAuth.onChange(function(){ boot(); });
    } else {
      boot();
    }
  }
  if(window.DoloPawsAuthReady) watchAuth();
  else window.addEventListener('dolopaws-auth-ready', watchAuth, { once: true });
  window.addEventListener('dolopaws-auth-changed', boot);
  setButtons();
})();
