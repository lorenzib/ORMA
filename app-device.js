// Inside the iPhone and Android app only (scripts/build-app.js loads it in the
// head of every app page, before any page script). It points two web features
// at the phone itself, so the pages keep calling them as they do on the site:
//
// - navigator.wakeLock: the app's web views cannot keep the screen on (older
//   iPhones and Android's web view have no screen wake lock), so a recorded
//   walk or hike mode stopped when the screen locked. OrmaDevice.keepAwake
//   keeps it on instead (OrmaDevicePlugin.swift, OrmaDevicePlugin.java).
// - navigator.geolocation, on the iPhone only: there the web view adds its own
//   "localhost would like to use your location" question on top of Apple's,
//   and asks it again after every launch. OrmaDevicePlugin.swift asks Apple's
//   question once. Android's web view already asks Android's own question.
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

  if(platform !== 'ios' || typeof cap.nativeCallback !== 'function') return;

  // ---- Location (iPhone) ---------------------------------------------------
  var PERMISSION_DENIED = 1, POSITION_UNAVAILABLE = 2, TIMEOUT = 3;
  var lastFix = null;
  var watches = {};
  var nextWatch = 1;

  function positionError(code, message){
    return { code: code, message: message || '', PERMISSION_DENIED: PERMISSION_DENIED,
      POSITION_UNAVAILABLE: POSITION_UNAVAILABLE, TIMEOUT: TIMEOUT };
  }
  function fromNative(error){
    var code = error && error.code === 'denied' ? PERMISSION_DENIED : POSITION_UNAVAILABLE;
    return positionError(code, error && error.message);
  }
  function toPosition(data){
    var c = (data && data.coords) || {};
    var value = function(v){ return typeof v === 'number' ? v : null; };
    return {
      timestamp: value(data && data.timestamp) || Date.now(),
      coords: {
        latitude: c.latitude, longitude: c.longitude, accuracy: c.accuracy,
        altitude: value(c.altitude), altitudeAccuracy: value(c.altitudeAccuracy),
        heading: value(c.heading), speed: value(c.speed),
      },
    };
  }

  var geolocation = {
    getCurrentPosition: function(success, failure, options){
      options = options || {};
      var maxAge = Number(options.maximumAge) || 0;
      if(lastFix && maxAge > 0 && Date.now() - lastFix.timestamp <= maxAge){
        setTimeout(function(){ success(lastFix); }, 0);
        return;
      }
      var settled = false;
      var timer = null;
      var timeout = Number(options.timeout);
      if(isFinite(timeout) && timeout >= 0){
        timer = setTimeout(function(){
          if(settled) return;
          settled = true;
          if(typeof failure === 'function') failure(positionError(TIMEOUT, 'Timeout expired'));
        }, timeout);
      }
      device('getPosition').then(function(data){
        lastFix = toPosition(data);
        if(settled) return;
        settled = true;
        clearTimeout(timer);
        success(lastFix);
      }, function(error){
        if(settled) return;
        settled = true;
        clearTimeout(timer);
        if(typeof failure === 'function') failure(fromNative(error));
      });
    },
    watchPosition: function(success, failure){
      var id = nextWatch++;
      watches[id] = cap.nativeCallback('OrmaDevice', 'watchPosition', {}, function(data, error){
        if(!watches[id]) return;
        if(error){
          if(error.code === 'denied') delete watches[id];
          if(typeof failure === 'function') failure(fromNative(error));
          return;
        }
        lastFix = toPosition(data);
        success(lastFix);
      });
      return id;
    },
    clearWatch: function(id){
      var nativeId = watches[id];
      if(nativeId == null) return;
      delete watches[id];
      device('clearWatch', { id: String(nativeId) }).catch(function(){});
    },
  };
  replace('geolocation', geolocation);

  // The web view never asked, so its own answer would always be "prompt".
  var permissions = nav.permissions;
  var query = permissions && typeof permissions.query === 'function' ? permissions.query.bind(permissions) : null;
  function status(state){
    return { name: 'geolocation', state: state, onchange: null,
      addEventListener: function(){}, removeEventListener: function(){} };
  }
  replace('permissions', {
    query: function(descriptor){
      if(descriptor && descriptor.name === 'geolocation'){
        return device('locationPermission').then(function(r){ return status((r && r.state) || 'prompt'); },
          function(){ return status('prompt'); });
      }
      return query ? query(descriptor) : Promise.reject(new TypeError('Unsupported permission'));
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
