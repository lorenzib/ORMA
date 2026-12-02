// Inside the iPhone and Android app only (scripts/build-app.js loads it in the
// head of every app page, before any page script). The app's web views cannot
// keep the screen on (older iPhones and Android's web view have no screen wake
// lock), so a recorded walk or hike mode stopped when the screen locked. This
// points navigator.wakeLock at OrmaDevice.keepAwake (OrmaDevicePlugin.swift,
// OrmaDevicePlugin.java), so the pages keep calling it as they do on the site.
// Location goes through Capacitor's Geolocation plugin (app-geolocation.js).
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
})(typeof window !== 'undefined' ? window : globalThis);
