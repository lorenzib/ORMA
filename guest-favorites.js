// A guest's saved trails, kept on this phone (owner, 7 Dec 2026: ♡ saves at
// once, without an account, as in the outdoor apps people know). The trail
// page's heart writes here when nobody is signed in; Saved lists them, ranked
// for the guest's dog; firebase-init.js moves them into the account at sign-in
// and empties this list (adoptGuestFavorites). Same shape as an account's
// favorites: { trailId: true }, at most 250 (the account's own limit,
// firestore.rules).
(function(root){
  'use strict';
  var KEY = 'dolopaws-guest-favorites';
  var MAX = 250;

  function store(){
    try { return root && root.localStorage ? root.localStorage : null; } catch(e){ return null; }
  }

  function clean(value){
    var out = {};
    if(!value || typeof value !== 'object' || Array.isArray(value)) return out;
    Object.keys(value).forEach(function(id){
      if(value[id] && /^[A-Za-z0-9._-]{1,200}$/.test(id) && Object.keys(out).length < MAX) out[id] = true;
    });
    return out;
  }

  function read(){
    var s = store();
    if(!s) return {};
    try { return clean(JSON.parse(s.getItem(KEY) || '{}')); } catch(e){ return {}; }
  }

  // Returns false when the phone would not keep it (storage full or off).
  function write(favorites){
    var s = store();
    if(!s) return false;
    var next = clean(favorites);
    try {
      if(Object.keys(next).length) s.setItem(KEY, JSON.stringify(next));
      else s.removeItem(KEY);
    } catch(e){ return false; }
    if(root && typeof root.dispatchEvent === 'function' && typeof root.CustomEvent === 'function'){
      root.dispatchEvent(new root.CustomEvent('dolopaws-guest-favorites-changed', { detail:{ count:Object.keys(next).length } }));
    }
    return true;
  }

  function has(id){ return !!read()[id]; }

  // Saves or unsaves one trail; returns whether it is saved now, or null
  // when the phone could not keep the change.
  function toggle(id){
    var favorites = read();
    var on = !favorites[id];
    if(on){
      if(Object.keys(favorites).length >= MAX) return null;
      favorites[id] = true;
    } else delete favorites[id];
    return write(favorites) ? on : null;
  }

  function clear(){ var s = store(); if(s) try { s.removeItem(KEY); } catch(e){} }

  var api = { KEY:KEY, MAX:MAX, read:read, write:write, has:has, toggle:toggle, clear:clear };
  if(root) root.ORMAGuestFavorites = api;
  if(typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : null);
