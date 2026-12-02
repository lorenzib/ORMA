// The iPhone and Android apps only: the pages ask navigator.geolocation for
// the walker's position (recording a walk, the blue dot, "near you"). In the
// app's web view that makes iOS ask twice, once for ORMA and once more for
// "localhost", and the second question comes back every time the app opens.
// This sends those requests to Capacitor's Geolocation plugin instead, so the
// walker sees only the app's own question, once. The pages stay as they are.
// scripts/build-app.js puts this first in every app page's <head>; the
// website never loads it.
(function(root){
  'use strict';

  // The plugin's error codes (OS-PLUG-GLOC-nnnn) as the browser's own.
  var PERMISSION_DENIED = 1, POSITION_UNAVAILABLE = 2, TIMEOUT = 3;
  var DENIED_CODES = { '0003':1, '0007':1, '0008':1 };

  function positionError(err){
    var text = String((err && (err.code || err.message)) || '');
    var match = text.match(/OS-PLUG-GLOC-(\d{4})/);
    var code = match && DENIED_CODES[match[1]] ? PERMISSION_DENIED
      : match && match[1] === '0010' ? TIMEOUT
      : !match && /denied|permission/i.test(text) ? PERMISSION_DENIED
      : POSITION_UNAVAILABLE;
    return {
      code:code,
      message:String((err && err.message) || text || 'Location unavailable'),
      PERMISSION_DENIED:PERMISSION_DENIED,
      POSITION_UNAVAILABLE:POSITION_UNAVAILABLE,
      TIMEOUT:TIMEOUT,
    };
  }

  // The plugin's position, shaped like the browser's GeolocationPosition.
  function browserPosition(pos){
    var c = (pos && pos.coords) || {};
    var num = function(v){ return typeof v === 'number' && isFinite(v) ? v : null; };
    return {
      timestamp:num(pos && pos.timestamp) || Date.now(),
      coords:{
        latitude:c.latitude,
        longitude:c.longitude,
        accuracy:num(c.accuracy),
        altitude:num(c.altitude),
        altitudeAccuracy:num(c.altitudeAccuracy),
        heading:num(c.heading),
        speed:num(c.speed),
      },
    };
  }

  function pluginOptions(options){
    var o = options || {};
    var out = { enableHighAccuracy:!!o.enableHighAccuracy };
    if(typeof o.timeout === 'number' && isFinite(o.timeout)) out.timeout = o.timeout;
    if(typeof o.maximumAge === 'number' && isFinite(o.maximumAge)) out.maximumAge = o.maximumAge;
    return out;
  }

  // The pages do not bundle Capacitor's JavaScript library (see app-health.js):
  // use the plugin the native bridge exposes, or call it by name through the
  // bridge's own nativePromise and nativeCallback.
  function findPlugin(cap){
    if(cap.Plugins && cap.Plugins.Geolocation) return cap.Plugins.Geolocation;
    if(typeof cap.registerPlugin === 'function') return cap.registerPlugin('Geolocation');
    if(typeof cap.nativePromise !== 'function' || typeof cap.nativeCallback !== 'function') return null;
    return {
      getCurrentPosition:function(options){ return cap.nativePromise('Geolocation', 'getCurrentPosition', options || {}); },
      watchPosition:function(options, callback){
        return Promise.resolve(cap.nativeCallback('Geolocation', 'watchPosition', options || {}, callback));
      },
      clearWatch:function(options){ return cap.nativePromise('Geolocation', 'clearWatch', options || {}); },
    };
  }

  function install(win){
    var cap = win && win.Capacitor;
    if(!cap || typeof cap.isNativePlatform !== 'function' || !cap.isNativePlatform()) return false;
    if(typeof cap.isPluginAvailable === 'function' && !cap.isPluginAvailable('Geolocation')) return false;
    var plugin = findPlugin(cap);
    if(!plugin || !win.navigator) return false;

    // Ask for precise location, once, before the first request. Left to itself
    // the plugin asks Android for approximate location only when the first
    // page to ask (Explore's "near you") does not want high accuracy, and a
    // walk recorded on approximate location has no usable route.
    var permission = null;
    function ensurePermission(){
      if(!permission){
        permission = Promise.resolve()
          .then(function(){ return typeof plugin.checkPermissions === 'function' ? plugin.checkPermissions() : null; })
          .then(function(status){
            if(!status || status.location === 'granted' || typeof plugin.requestPermissions !== 'function') return status;
            return plugin.requestPermissions({ permissions:['location', 'coarseLocation'] });
          })
          .then(function(status){
            permission = null;
            if(status && status.location === 'denied' && status.coarseLocation === 'denied'){
              throw { code:'OS-PLUG-GLOC-0003', message:'Location permission request was denied.' };
            }
          }, function(err){ permission = null; throw err; });
      }
      return permission;
    }

    // watchPosition answers at once with a number; the plugin's id comes later.
    var nextId = 1;
    var watches = {};

    var geolocation = {
      getCurrentPosition:function(success, failure, options){
        ensurePermission()
          .then(function(){ return plugin.getCurrentPosition(pluginOptions(options)); })
          .then(function(pos){ if(typeof success === 'function') success(browserPosition(pos)); },
            function(err){ if(typeof failure === 'function') failure(positionError(err)); });
      },
      watchPosition:function(success, failure, options){
        var id = nextId++;
        watches[id] = { pluginId:null, cleared:false };
        ensurePermission()
          .then(function(){
            if(!watches[id] || watches[id].cleared){ delete watches[id]; return null; }
            return plugin.watchPosition(pluginOptions(options), function(pos, err){
              if(!watches[id] || watches[id].cleared) return;
              if(err){ if(typeof failure === 'function') failure(positionError(err)); return; }
              if(pos && typeof success === 'function') success(browserPosition(pos));
            });
          })
          .then(function(pluginId){
            var watch = watches[id];
            if(!watch) return;
            watch.pluginId = pluginId;
            if(watch.cleared){ delete watches[id]; plugin.clearWatch({ id:pluginId }); }
          }, function(err){
            delete watches[id];
            if(typeof failure === 'function') failure(positionError(err));
          });
        return id;
      },
      clearWatch:function(id){
        var watch = watches[id];
        if(!watch) return;
        watch.cleared = true;
        if(watch.pluginId != null){ delete watches[id]; plugin.clearWatch({ id:watch.pluginId }); }
      },
    };

    try {
      Object.defineProperty(win.navigator, 'geolocation', { configurable:true, get:function(){ return geolocation; } });
    } catch(e){
      return false;
    }
    return true;
  }

  var api = { install:install, positionError:positionError, browserPosition:browserPosition };
  if(typeof module === 'object' && module.exports) module.exports = api;
  else if(root) { root.ORMAAppGeolocation = api; install(root); }
})(typeof window !== 'undefined' ? window : null);
