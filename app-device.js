// Inside the iPhone and Android app only (scripts/build-app.js loads it in the
// head of every app page, before any page script). The app's web views cannot
// keep the screen on (older iPhones and Android's web view have no screen wake
// lock), so a recorded walk or hike mode stopped when the screen locked. This
// points navigator.wakeLock at OrmaDevice.keepAwake (OrmaDevicePlugin.swift,
// OrmaDevicePlugin.java), so the pages keep calling it as they do on the site.
// Location goes through Capacitor's Geolocation plugin (app-geolocation.js),
// except a recorded walk's, which ORMAWalkTrack below records natively so it
// carries on with the screen locked.
(function(root){
  'use strict';
  var cap = root.Capacitor;
  if(!cap || typeof cap.getPlatform !== 'function') return;
  var platform = cap.getPlatform();
  if(platform !== 'ios' && platform !== 'android') return;
  if(typeof cap.nativePromise !== 'function') return;
  var nav = root.navigator;

  function device(method, options){
    return cap.nativePromise('OrmaDevice', method, options || {});
  }

  function replace(name, value){
    try { Object.defineProperty(nav, name, { value: value, configurable: true }); return true; }
    catch (e) { return false; }
  }

  // ---- Screen --------------------------------------------------------------
  // Each request is one hold; the screen may lock again once none is left.
  // As in a browser, every hold ends when the app goes to the background, and
  // the page asks again when it comes back (walk-page.js, hike-mode.js).
  var held = [];
  function sentinel(){
    var released = false;
    var listeners = [];
    var lock = {
      type: 'screen',
      onrelease: null,
      get released(){ return released; },
      release: function(){
        if(released) return Promise.resolve();
        released = true;
        held = held.filter(function(other){ return other !== lock; });
        var event = { type: 'release', target: lock };
        if(typeof lock.onrelease === 'function') lock.onrelease(event);
        listeners.forEach(function(fn){ fn(event); });
        return held.length ? Promise.resolve() : device('keepAwake', { on: false }).then(function(){}, function(){});
      },
      addEventListener: function(type, fn){ if(type === 'release' && typeof fn === 'function') listeners.push(fn); },
      removeEventListener: function(type, fn){ listeners = listeners.filter(function(f){ return f !== fn; }); },
    };
    return lock;
  }
  replace('wakeLock', {
    request: function(){
      if(root.document && root.document.visibilityState === 'hidden'){
        return Promise.reject(new Error('The page is not visible'));
      }
      return device('keepAwake', { on: true }).then(function(){
        var lock = sentinel();
        held.push(lock);
        return lock;
      });
    },
  });
  if(root.document) root.document.addEventListener('visibilitychange', function(){
    if(root.document.visibilityState === 'hidden') held.slice().forEach(function(lock){ lock.release(); });
  });

  // ---- A walk recorded with the screen locked -----------------------------
  // The phone records the walk's positions natively from Start to Pause or
  // Finish (iOS shows its blue location pill, Android a "Recording your walk"
  // notification). The web view sleeps while the screen is locked, so the
  // positions wait in the app and reach the page, in order and with their own
  // times, every second or two while it is open and at once when it is back.
  // walk-page.js uses this when it is there and the browser's watch otherwise.
  var POLL_MS = 1500;
  var track = null;

  function browserPosition(fix){
    var num = function(v){ return typeof v === 'number' && isFinite(v) ? v : null; };
    return {
      timestamp: num(fix.timestamp) || Date.now(),
      coords: {
        latitude: fix.lat, longitude: fix.lng, accuracy: num(fix.accuracy),
        altitude: num(fix.altitude), altitudeAccuracy: null, heading: null, speed: num(fix.speed),
      },
    };
  }

  function collect(){
    var current = track;
    if(!current || current.busy) return Promise.resolve();
    current.busy = true;
    return device('takeWalkFixes').then(function(result){
      current.busy = false;
      if(track !== current || !result) return;
      var fixes = Array.isArray(result.fixes) ? result.fixes : [];
      var positions = fixes.filter(function(fix){
        return fix && typeof fix.lat === 'number' && typeof fix.lng === 'number';
      }).map(browserPosition);
      if(positions.length) current.onPositions(positions);
      if(result.error && typeof current.onError === 'function'){
        current.onError({ code: result.error === 'denied' ? 1 : 2 });
      }
    }, function(){ current.busy = false; });
  }

  root.ORMAWalkTrack = {
    // onPositions gets a list of positions shaped like the browser's.
    start: function(onPositions, onError){
      if(track) return Promise.resolve();
      var current = { onPositions: onPositions, onError: onError, timer: null, busy: false };
      track = current;
      return device('startWalkTrack').then(function(){
        if(track !== current) return;
        current.timer = setInterval(collect, POLL_MS);
      }, function(err){
        if(track === current) track = null;
        throw err;
      });
    },
    stop: function(){
      var current = track;
      track = null;
      if(current && current.timer) clearInterval(current.timer);
      return device('stopWalkTrack').then(function(){}, function(){});
    },
    collect: collect,
  };
  if(root.document) root.document.addEventListener('visibilitychange', function(){
    if(root.document.visibilityState === 'visible') collect();
  });
  // Leaving the recording page ends the native recording too, so nothing
  // tracks the walker with no page to take the positions (the page keeps its
  // draft and continues from Start when it is opened again).
  if(typeof root.addEventListener === 'function') root.addEventListener('pagehide', function(){
    if(track) root.ORMAWalkTrack.stop();
  });
})(typeof window !== 'undefined' ? window : globalThis);
