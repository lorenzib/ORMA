(function(global){
  'use strict';

  // Script-written wording goes through i18n.js; the English sentence is its own key.
  function tx(text, vars){
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
  }

  const VERSION = '5.24.1';
  // Subresource integrity: the browser refuses these files if unpkg ever serves
  // different bytes. Update the hashes together with VERSION.
  const SCRIPT_INTEGRITY = 'sha384-nXMl9YiLoSG5KBPTFgvxVuIqQQcqIvo0bFrvoEaGJC6r7IibIzF1S36Zbf/sKBtL';
  const STYLE_INTEGRITY = 'sha384-uTttxo/aOKbdE5RlD/SPzSDoDmNvGlUYPjONi2MN/b7c9HPSvW07OIuyP7uL6jxK';
  const SCRIPT_URL = `https://unpkg.com/maplibre-gl@${VERSION}/dist/maplibre-gl.js`;
  const STYLE_URL = `https://unpkg.com/maplibre-gl@${VERSION}/dist/maplibre-gl.css`;
  // maplibre-contour turns the terrarium DEM (already fetched for hillshade)
  // into vector contour lines in a worker -- the elevation detail a general
  // street basemap lacks, with no contour tile server and no API key.
  const CONTOUR_VERSION = '0.1.1';
  const CONTOUR_INTEGRITY = 'sha384-f2gK0HoDkM64k6ZBnbv6ZuvMzDqPOwrfTaIU9iv2BN7CWHyyTQJkPC9AoRNuuV39';
  const CONTOUR_URL = `https://unpkg.com/maplibre-contour@${CONTOUR_VERSION}/dist/index.min.js`;
  let runtimePromise = null;
  let contourPromise = null;

  function loadStyle(){
    const existing = document.querySelector('link[data-dolopaws-maplibre]');
    if(existing) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = STYLE_URL;
      link.integrity = STYLE_INTEGRITY;
      link.crossOrigin = 'anonymous';
      link.dataset.dolopawsMaplibre = VERSION;
      link.onload = resolve;
      link.onerror = () => reject(new Error('Map styles could not be loaded.'));
      document.head.appendChild(link);
    });
  }

  function loadScript(){
    if(global.maplibregl) return Promise.resolve(global.maplibregl);
    const existing = document.querySelector('script[data-dolopaws-maplibre]');
    if(existing){
      return new Promise((resolve, reject) => {
        existing.addEventListener('load', () => resolve(global.maplibregl), { once:true });
        existing.addEventListener('error', () => reject(new Error('Map tools could not be loaded.')), { once:true });
      });
    }
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = SCRIPT_URL;
      script.integrity = SCRIPT_INTEGRITY;
      script.crossOrigin = 'anonymous';
      script.async = true;
      script.dataset.dolopawsMaplibre = VERSION;
      script.onload = () => resolve(global.maplibregl);
      script.onerror = () => reject(new Error('Map tools could not be loaded.'));
      document.head.appendChild(script);
    });
  }

  function load(){
    if(global.maplibregl) return Promise.resolve(global.maplibregl);
    if(!runtimePromise){
      runtimePromise = Promise.all([loadStyle(), loadScript()]).then(([, maplibre]) => maplibre);
    }
    return runtimePromise;
  }

  // Loaded lazily and only on request, after maplibre-gl itself: a map that
  // never asks for contours never pays for the plugin. Resolves to the global
  // `mlcontour` namespace.
  function loadContour(){
    if(global.mlcontour) return Promise.resolve(global.mlcontour);
    if(!contourPromise){
      contourPromise = load().then(() => new Promise((resolve, reject) => {
        if(global.mlcontour) return resolve(global.mlcontour);
        const existing = document.querySelector('script[data-orma-contour]');
        if(existing){
          existing.addEventListener('load', () => resolve(global.mlcontour), { once:true });
          existing.addEventListener('error', () => reject(new Error('Contour plugin could not be loaded.')), { once:true });
          return;
        }
        const script = document.createElement('script');
        script.src = CONTOUR_URL;
        script.integrity = CONTOUR_INTEGRITY;
        script.crossOrigin = 'anonymous';
        script.async = true;
        script.dataset.ormaContour = CONTOUR_VERSION;
        script.onload = () => resolve(global.mlcontour);
        script.onerror = () => reject(new Error('Contour plugin could not be loaded.'));
        document.head.appendChild(script);
      }));
    }
    return contourPromise;
  }

  function whenVisible(target, initialise, options){
    if(!target || typeof initialise !== 'function') return Promise.resolve(null);
    const opts = options || {};
    let observer = null;
    let started = false;
    let startPromise = null;
    const triggers = (opts.triggers || []).filter(Boolean);

    const cleanup = () => {
      if(observer) observer.disconnect();
      triggers.forEach(trigger => {
        trigger.removeEventListener('pointerenter', start);
        trigger.removeEventListener('focus', start);
        trigger.removeEventListener('touchstart', start);
      });
    };
    const start = () => {
      if(started) return startPromise;
      started = true;
      cleanup();
      target.dataset.mapState = 'loading';
      startPromise = load()
        .then(() => initialise())
        .then(result => {
          target.dataset.mapState = 'ready';
          return result;
        })
        .catch(error => {
          target.dataset.mapState = 'error';
          target.setAttribute('aria-label', tx('Map unavailable. Trail details remain available below.'));
          console.error('ORMA map failed to initialise:', error);
          return null;
        });
      return startPromise;
    };

    triggers.forEach(trigger => {
      trigger.addEventListener('pointerenter', start, { passive:true });
      trigger.addEventListener('focus', start, { passive:true });
      trigger.addEventListener('touchstart', start, { passive:true });
    });

    if('IntersectionObserver' in global){
      observer = new IntersectionObserver(entries => {
        if(entries.some(entry => entry.isIntersecting)) start();
      }, { rootMargin: opts.rootMargin || '320px 0px' });
      observer.observe(target);
    } else {
      start();
    }
    return { start, get promise(){ return startPromise; } };
  }

  function onIdle(callback, timeout){
    if(typeof global.requestIdleCallback === 'function'){
      return global.requestIdleCallback(callback, { timeout: timeout || 4000 });
    }
    return global.setTimeout(callback, 900);
  }

  // Shared rendering profile for every ORMA map. MapLibre already renders at
  // the device pixel ratio; antialiasing improves diagonal route lines and 3D
  // terrain edges without requesting a second, heavier basemap.
  // MapLibre's own button and canvas labels (read aloud by screen readers)
  // are English; Italian readers get these. Units stay as they are.
  const MAP_LOCALE_IT = {
    'Map.Title': 'Mappa',
    'AttributionControl.ToggleAttribution': 'Mostra o nascondi le attribuzioni',
    'AttributionControl.MapFeedback': 'Segnala un problema della mappa',
    'FullscreenControl.Enter': 'Schermo intero',
    'FullscreenControl.Exit': 'Esci da schermo intero',
    'GeolocateControl.FindMyLocation': 'Trova la mia posizione',
    'GeolocateControl.LocationNotAvailable': 'Posizione non disponibile',
    'GlobeControl.Enable': 'Attiva il globo',
    'GlobeControl.Disable': 'Disattiva il globo',
    'LogoControl.Title': 'Logo MapLibre',
    'Marker.Title': 'Segnaposto sulla mappa',
    'NavigationControl.ResetBearing': 'Trascina per ruotare la mappa, fai clic per tornare al nord',
    'NavigationControl.ZoomIn': 'Ingrandisci',
    'NavigationControl.ZoomOut': 'Riduci',
    'Popup.Close': 'Chiudi il riquadro',
    'TerrainControl.Enable': 'Attiva il rilievo',
    'TerrainControl.Disable': 'Disattiva il rilievo',
  };
  function mapLocale(){
    const i18n = global.DoloPawsI18n;
    return i18n && i18n.lang === 'it' ? MAP_LOCALE_IT : undefined;
  }

  function mapOptions(options){
    const locale = mapLocale();
    return Object.assign({
      antialias: true,
      fadeDuration: 120,
      maxZoom: 20,
      maxPitch: 70,
    }, locale ? { locale } : {}, options || {});
  }

  function setPaint(map, layerId, property, value){
    if(!map.getLayer(layerId)) return;
    try { map.setPaintProperty(layerId, property, value); } catch(error){}
  }

  function setLayout(map, layerId, property, value){
    if(!map.getLayer(layerId)) return;
    try { map.setLayoutProperty(layerId, property, value); } catch(error){}
  }

  // Refine the public Liberty style for hiking. The source remains
  // OpenFreeMap/OpenStreetMap; this only improves hierarchy and legibility.
  function enhance(map){
    if(!map || !map.getStyle || !map.getStyle()) return;

    const pathWidth = ['interpolate', ['linear'], ['zoom'], 10, .65, 12, 1.05, 14, 1.9, 16, 3.4, 18, 5.8];
    const pathCasingWidth = ['interpolate', ['linear'], ['zoom'], 10, 1.35, 12, 1.9, 14, 3.1, 16, 5.1, 18, 8.1];
    ['road_path_pedestrian', 'bridge_path_pedestrian', 'tunnel_path_pedestrian'].forEach(id => {
      setPaint(map, id, 'line-width', pathWidth);
      setPaint(map, id, 'line-opacity', .92);
    });
    ['bridge_path_pedestrian_casing'].forEach(id => {
      setPaint(map, id, 'line-width', pathCasingWidth);
    });
    setPaint(map, 'road_service_track', 'line-opacity', .9);
    setPaint(map, 'road_service_track_casing', 'line-opacity', .72);

    const labelLayers = ['highway-name-path', 'highway-name-minor', 'highway-name-major',
      'waterway_line_label', 'water_name_point_label', 'water_name_line_label',
      'label_other', 'label_village', 'label_town', 'label_city'];
    labelLayers.forEach(id => {
      setPaint(map, id, 'text-halo-color', 'rgba(255,255,252,.96)');
      setPaint(map, id, 'text-halo-width', 1.35);
      setPaint(map, id, 'text-halo-blur', .25);
    });
    setLayout(map, 'highway-name-path', 'text-size', ['interpolate', ['linear'], ['zoom'], 12, 10, 15, 12, 18, 14]);
    setLayout(map, 'highway-name-minor', 'text-size', ['interpolate', ['linear'], ['zoom'], 12, 10, 15, 12.5, 18, 15]);

    // Reveal useful nearby amenities progressively rather than flooding a
    // regional view. Collision detection remains enabled.
    [['poi_r1', 12], ['poi_transit', 12.5], ['poi_r7', 13], ['poi_r20', 14]].forEach(([id, minzoom]) => {
      if(!map.getLayer(id)) return;
      try { map.setLayerZoomRange(id, minzoom, 24); } catch(error){}
      setPaint(map, id, 'text-halo-color', 'rgba(255,255,252,.98)');
      setPaint(map, id, 'text-halo-width', 1.5);
      setLayout(map, id, 'text-size', ['interpolate', ['linear'], ['zoom'], minzoom, 10, 16, 12, 19, 14]);
    });

    ['waymarked-hiking-layer', 'collection-waymarked-hiking-layer', 'planner-waymarked-hiking-layer', 'satellite-layer'].forEach(id => {
      setPaint(map, id, 'raster-resampling', 'linear');
      setPaint(map, id, 'raster-fade-duration', 100);
    });
  }

  global.DoloPawsMapRuntime = { load, loadContour, whenVisible, onIdle, mapOptions, mapLocale, MAP_LOCALE_IT, enhance, VERSION };
})(window);
