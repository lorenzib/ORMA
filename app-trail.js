// The iPhone app's trail page opens on a big map of the walk, with a
// Photo/Map switch at the top and the trail photo as a small corner picture.
// scripts/build-app.js adds this script to the app's trail.html only; the
// website never loads it. The map, its controls and the photo are the page's
// own elements, moved to the top, so every handler keeps working; the look is
// in app-shell.css under .td2.app-trail-map.
(function(){
  if(window.__ormaAppTrail) return;
  window.__ormaAppTrail = true;

  const label = (key, fallback) => {
    const text = typeof window.t === 'function' ? window.t(key) : '';
    return text && text !== key ? text : fallback;
  };

  // MapLibre redraws to its box on a window resize.
  const redrawMap = () => window.dispatchEvent(new Event('resize'));

  function setup(){
    const td2 = document.querySelector('.td2');
    const hero = td2 && td2.querySelector('.td2-hero');
    const mapCard = td2 && td2.querySelector('.td2-mapcard');
    const mapBox = document.getElementById('trailMapBox');
    if(!hero || !mapCard || !mapBox || td2.classList.contains('app-trail-map')) return;

    td2.insertBefore(mapCard, hero);
    const back = document.getElementById('tdBreadcrumb');
    if(back) td2.insertBefore(back, mapCard);
    td2.classList.add('app-trail-map');

    const photo = document.getElementById('tdHeroPhoto');
    const photoSrc = () => photo && !photo.hidden ? (photo.currentSrc || photo.getAttribute('src') || '') : '';

    const views = document.createElement('div');
    views.className = 'app-trail-switch';
    views.setAttribute('role', 'group');
    views.setAttribute('aria-label', label('appTrail.view', 'Show'));
    const buttons = {};
    [['photo', label('appTrail.photo', 'Photo')], ['map', label('appTrail.map', 'Map')]].forEach(([view, text]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = text;
      button.addEventListener('click', () => show(view));
      buttons[view] = button;
      views.appendChild(button);
    });
    td2.insertBefore(views, mapCard);

    const thumb = document.createElement('button');
    thumb.type = 'button';
    thumb.className = 'app-trail-thumb';
    thumb.setAttribute('aria-label', label('appTrail.showPhoto', 'Show the photo'));
    thumb.addEventListener('click', () => show('photo'));
    mapBox.appendChild(thumb);

    function show(view){
      td2.classList.toggle('app-trail-photo', view === 'photo');
      buttons.photo.setAttribute('aria-pressed', String(view === 'photo'));
      buttons.map.setAttribute('aria-pressed', String(view === 'map'));
      if(view === 'map'){ redrawMap(); if(typeof fitFacts === 'function') fitFacts(); }
    }

    // A trail without a photo is just the map: no switch, no corner picture.
    function syncPhoto(){
      const src = photoSrc();
      views.hidden = !src;
      thumb.hidden = !src;
      if(src) thumb.style.backgroundImage = `url("${src.replace(/"/g, '%22')}")`;
      else show('map');
    }
    if(photo){
      photo.addEventListener('load', syncPhoto);
      new MutationObserver(syncPhoto).observe(photo, { attributes:true, attributeFilter:['src', 'hidden'] });
    }
    // The four facts stay on the first screen: the map gives up the height
    // the name, the score and the facts need (app-shell.css clamps it). The
    // text is measured again whenever it changes: a long name, a season
    // strip or a dog tag each take a line.
    const facts = document.getElementById('trailFacts');
    const copy = hero.querySelector('.td2-hero-copy') || hero;
    let lastCopy = 0;
    function fitFacts(){
      if(!facts || td2.classList.contains('app-trail-photo')) return;
      const mapRect = mapBox.getBoundingClientRect();
      const factsRect = facts.getBoundingClientRect();
      if(!mapRect.height || !factsRect.height) return;
      const need = Math.round(factsRect.bottom - mapRect.bottom) + 10;
      if(need < 80 || Math.abs(need - lastCopy) < 2) return;
      lastCopy = need;
      td2.style.setProperty('--app-trail-copy', need + 'px');
      redrawMap();
    }
    if(window.ResizeObserver) new ResizeObserver(fitFacts).observe(copy);
    window.addEventListener('load', fitFacts, { once:true });

    show('map');
    syncPhoto();
    fitFacts();
    redrawMap();
    window.addEventListener('load', redrawMap, { once:true });
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setup();
})();
