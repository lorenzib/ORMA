// The Explore map on a phone, in the iPhone app and on the phone website
// (owner, 16 Dec 2026: the phone website has the app's Explore), keeps Layers
// and Terrain side by side at its top-left, always in view. On a phone the
// trail list slides up over the bottom of the map, which is where the
// map-style switch used to sit, hidden. Terrain opens that switch (Map,
// Satellite, 3D) just under the buttons, the way Layers opens its panel, and
// only one of the two is open at a time.
// index.html loads this script; scripts/build-app.js adds it to the app's
// copy as well, and it runs once. In the app it always applies. On the
// website it applies while the phone layout is on (body.mhome-active,
// homepage-mobile.js) and is undone on a wider screen. Layers and the switch
// are script.js's own, so their handlers keep working; the look is in
// app-shell.css under .app-map-tools, and in homepage-editorial.css for the
// phone website. Draw a route has moved to the Record tab.
(function(){
  if(window.__ormaAppExplore) return;
  window.__ormaAppExplore = true;

  const phrase = text => {
    const i18n = window.DoloPawsI18n;
    return i18n && typeof i18n.phrase === 'function' ? i18n.phrase(text) : text;
  };

  const inApp = document.documentElement.classList.contains('orma-app');
  const wanted = () => inApp || document.body.classList.contains('mhome-active');

  // Built once and reused, so going wide and back never doubles a handler.
  let tools = null;
  let terrain = null;
  let stylesEl = null;
  let layersEl = null;

  const layersOpen = () => !!layersEl && layersEl.getAttribute('aria-expanded') === 'true';
  function setTerrain(open){
    if(!stylesEl || !terrain) return;
    stylesEl.classList.toggle('is-open', open);
    terrain.setAttribute('aria-expanded', String(open));
    terrain.classList.toggle('on', open);
  }

  function group(map){
    const layers = map.querySelector(':scope > .map-btn');
    const styles = map.querySelector(':scope > .td-layer-switch');
    if(!layers || !styles) return false;

    if(!tools){
      tools = document.createElement('div');
      tools.className = 'app-map-tools';
      terrain = document.createElement('button');
      terrain.type = 'button';
      terrain.className = 'map-btn app-terrain-btn';
      terrain.textContent = phrase('Terrain');
      terrain.addEventListener('click', () => {
        const open = !stylesEl.classList.contains('is-open');
        if(open && layersOpen()) layersEl.click();
        setTerrain(open);
      });
    }
    if(layersEl !== layers){
      layersEl = layers;
      // Layers opening closes Terrain. Capture runs before script.js's own
      // handler flips aria-expanded, so this reads the state it is leaving.
      layers.addEventListener('click', () => { if(tools.isConnected && !layersOpen()) setTerrain(false); }, true);
    }
    if(stylesEl !== styles){
      stylesEl = styles;
      // Choosing a style is the answer; the panel can go.
      styles.addEventListener('click', event => {
        if(tools.isConnected && event.target.closest('button')) setTerrain(false);
      });
    }
    styles.id = styles.id || 'trailMapStylePanel';
    styles.classList.add('app-terrain-panel');
    terrain.setAttribute('aria-controls', styles.id);
    terrain.setAttribute('aria-expanded', 'false');
    map.insertBefore(tools, layers);
    tools.append(layers, terrain);
    return true;
  }

  // A wider screen on the website: Layers and the switch go back where
  // script.js put them.
  function ungroup(map){
    if(!tools || tools.parentNode !== map) return;
    setTerrain(false);
    if(layersEl) map.insertBefore(layersEl, tools);
    tools.remove();
    if(stylesEl) stylesEl.classList.remove('app-terrain-panel');
  }

  let watch = null;
  function start(){
    const map = document.getElementById('trailMap');
    if(!map) return;
    if(!wanted()){ ungroup(map); return; }
    if(map.querySelector('.app-map-tools') || group(map) || watch) return;
    // The map builds its controls once its style has loaded.
    watch = new MutationObserver(() => {
      if(!wanted() || !group(map)) return;
      watch.disconnect();
      watch = null;
    });
    watch.observe(map, { childList:true });
  }
  if(!inApp) window.addEventListener('dolopaws-mobile-layout-change', start);

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
