// The iPhone app's tab bar is now the website's own (mobile-nav.js: Explore,
// Saved, Record and the dog; owner, 7 Dec: four tabs; the app matches the
// website). scripts/build-app.js still adds this script to every app page for
// the one app-only behaviour left: the trail page's back arrow.
(function(){
  if(window.__ormaAppTabbar) return;
  window.__ormaAppTabbar = true;

  // The trail page's breadcrumb is a round back arrow in the app, so it goes
  // back to where you came from (the map, Saved) rather than to the trail list.
  document.addEventListener('click', (event) => {
    const back = event.target.closest && event.target.closest('#tdBreadcrumb');
    if(!back || history.length < 2) return;
    let fromHere = false;
    try { fromHere = !!document.referrer && new URL(document.referrer).origin === location.origin; } catch(_) {}
    if(!fromHere) return;
    event.preventDefault();
    history.back();
  });

})();
