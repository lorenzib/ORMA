(function(root){
  'use strict';

  const STORAGE_KEY = 'orma-custom-loops-v1';
  const LIMIT = 20;

  function validPoint(point){
    return point && Number.isFinite(Number(point.lat)) && Number.isFinite(Number(point.lng));
  }

  // A route needs two chosen points and a path between them. How many points
  // a given shape needs to finish (three for a loop, two for point-to-point
  // and out-and-back) is the planner's rule, not the store's: keeping a
  // loop-era minimum here silently refused every two-point open route.
  const MIN_POINTS = 2;

  function normalize(record){
    if(!record || typeof record !== 'object' || !record.id ||
       !Array.isArray(record.points) || record.points.length < MIN_POINTS ||
       !Array.isArray(record.path) || record.path.length < 2) return null;
    const points = record.points.map(point => ({ lat:Number(point.lat), lng:Number(point.lng) }));
    const path = record.path.map(point => Array.isArray(point)
      ? [Number(point[0]), Number(point[1])]
      : [Number(point.lat), Number(point.lng)]);
    if(points.some(point => !validPoint(point)) ||
       path.some(point => !Number.isFinite(point[0]) || !Number.isFinite(point[1]))) return null;
    return {
      id:String(record.id),
      name:String(record.name || 'Draft loop'),
      createdAt:String(record.createdAt || new Date().toISOString()),
      updatedAt:String(record.updatedAt || record.createdAt || new Date().toISOString()),
      graphUrl:String(record.graphUrl || ''),
      coverageId:String(record.coverageId || record.sourceTrailId || ''),
      source:String(record.source || 'openstreetmap'),
      distanceM:Number.isFinite(Number(record.distanceM)) ? Math.round(Number(record.distanceM)) : 0,
      // The planner reopens a draft in its own shape and with its climb; both
      // were dropped here, so every reopened draft came back a loop with no
      // ascent.
      shape:['loop', 'point-to-point', 'out-and-back'].includes(record.shape) ? record.shape : 'loop',
      ascentM:Number.isFinite(Number(record.ascentM)) && record.ascentM !== null ? Math.round(Number(record.ascentM)) : null,
      // An adjusted walk: which ORMA walk it started from, and how much of it
      // still follows that walk's checked line.
      basedOn:record.basedOn && record.basedOn.id
        ? { id:String(record.basedOn.id), name:String(record.basedOn.name || '') }
        : null,
      onLineShare:Number.isFinite(Number(record.onLineShare)) && record.onLineShare !== null
        ? Math.max(0, Math.min(1, Number(record.onLineShare))) : null,
      heights:Array.isArray(record.heights) && record.heights.length === path.length
        && record.heights.every(value => Number.isFinite(Number(value)))
        ? record.heights.map(value => Math.round(Number(value))) : null,
      // When this draft last changed in any way, a rename included, in
      // milliseconds. Two devices holding the same draft keep the later one.
      changedAt:stampOf(record),
      points,
      path,
    };
  }

  function stampOf(record){
    const stamp = Number(record && record.changedAt);
    if(Number.isFinite(stamp) && stamp > 0) return Math.round(stamp);
    return Date.parse((record && (record.updatedAt || record.createdAt)) || '') || 0;
  }

  function read(storage){
    storage = storage || root.localStorage;
    try{
      const records = JSON.parse(storage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(records) ? records.map(normalize).filter(Boolean) : [];
    }catch(error){ return []; }
  }

  function write(records, storage){
    storage = storage || root.localStorage;
    storage.setItem(STORAGE_KEY, JSON.stringify(records.map(normalize).filter(Boolean).slice(0, LIMIT)));
  }

  function save(record, storage){
    const normalized = normalize(record);
    if(!normalized) return null;
    // Always later than the copy it replaces, so the change wins the merge
    // with the account even when the clock has not moved on.
    const previous = read(storage).find(item => item.id === normalized.id);
    normalized.changedAt = Math.max(Date.now(), previous ? previous.changedAt + 1 : 0);
    const records = read(storage).filter(item => item.id !== normalized.id);
    write([normalized, ...records], storage);
    changed(storage);
    return normalized;
  }

  function remove(id, storage){
    const records = read(storage);
    const next = records.filter(record => record.id !== String(id));
    write(next, storage);
    if(next.length !== records.length){
      // A draft the account already holds has to be removed there too, or the
      // next sync would bring it straight back.
      const state = readState(storage);
      if(state.known[String(id)] !== undefined){
        state.deleted[String(id)] = Date.now();
        writeState(state, storage);
      }
      changed(storage);
    }
    return next.length !== records.length;
  }

  function find(id, storage){
    return read(storage).find(record => record.id === String(id)) || null;
  }

  // The planner names a draft by shape and length; the owner can give it a
  // name of their own. Only the name changes: the date still says when the
  // line was last drawn.
  function rename(id, name, storage){
    const clean = String(name == null ? '' : name).replace(/\s+/g, ' ').trim().slice(0, 80);
    if(!clean) return null;
    const records = read(storage);
    const record = records.find(item => item.id === String(id));
    if(!record) return null;
    record.name = clean;
    record.changedAt = Math.max(Date.now(), record.changedAt + 1);
    write(records, storage);
    changed(storage);
    return record;
  }

  // ---- Drafts follow the account ---------------------------------------
  // A guest's drafts stay on the device, as before. Logged in, the same list
  // is also kept in the account (users/{uid}/routeDrafts, owner-only), so a
  // route drawn on a laptop can be walked on the phone. Everything below
  // that decides something is free of Firebase and the DOM, so it is tested
  // on its own; firebase-init.js only reads and writes what it is handed.

  const STATE_KEY = 'orma-custom-loops-sync-v1';
  const COORD_PRECISION = 1e5;       // ~1 m
  const MAX_PATH_CHARS = 400000;     // ~20,000 points; a Firestore document holds 1 MB
  const MAX_HEIGHTS_CHARS = 150000;
  const MAX_POINTS_CHARS = 2000;

  function text(value, limit){ return String(value == null ? '' : value).slice(0, limit); }
  function roundCoord(value){ return Math.round(Number(value) * COORD_PRECISION) / COORD_PRECISION; }

  // Firestore cannot nest arrays, so a line travels as one string: points
  // separated by ";", latitude and longitude by ",".
  function encodeLine(pairs){
    return pairs.map(pair => roundCoord(pair[0]) + ',' + roundCoord(pair[1])).join(';');
  }
  function decodeLine(encoded){
    if(typeof encoded !== 'string' || !encoded) return [];
    return encoded.split(';').map(pair => {
      const parts = pair.split(',');
      return [Number(parts[0]), Number(parts[1])];
    }).filter(pair => Number.isFinite(pair[0]) && Number.isFinite(pair[1]));
  }

  // A draft id becomes a Firestore document id: no slash, not a relative path.
  function remoteId(id){
    const clean = String(id == null ? '' : id);
    return clean.length <= 120 && /^[A-Za-z0-9._:-]+$/.test(clean) && clean !== '.' && clean !== '..' ? clean : '';
  }

  // What a draft looks like in the account: a fixed, flat set of fields that
  // firestore.rules allows exactly. Returns null for a draft that cannot be
  // kept there whole; such a draft stays on the device rather than arriving
  // on another one with half its line missing.
  function toRemote(record){
    const draft = normalize(record);
    if(!draft || !remoteId(draft.id)) return null;
    const path = encodeLine(draft.path);
    const points = encodeLine(draft.points.map(point => [point.lat, point.lng]));
    const heights = draft.heights ? draft.heights.join(',') : '';
    if(path.length > MAX_PATH_CHARS || points.length > MAX_POINTS_CHARS || heights.length > MAX_HEIGHTS_CHARS) return null;
    return {
      schemaVersion:1,
      draftId:draft.id,
      name:text(draft.name, 120),
      createdAt:text(draft.createdAt, 40),
      updatedAt:text(draft.updatedAt, 40),
      graphUrl:text(draft.graphUrl, 300),
      coverageId:text(draft.coverageId, 120),
      source:text(draft.source, 40),
      distanceM:Math.max(0, Math.min(1000000, draft.distanceM)),
      shape:draft.shape,
      ascentM:draft.ascentM === null ? null : Math.max(0, Math.min(100000, draft.ascentM)),
      basedOnId:draft.basedOn ? text(draft.basedOn.id, 80) : null,
      basedOnName:draft.basedOn ? text(draft.basedOn.name, 120) : '',
      onLineShare:draft.onLineShare,
      heights,
      points,
      path,
      changedAt:draft.changedAt,
    };
  }

  function fromRemote(remote){
    if(!remote || typeof remote !== 'object') return null;
    const path = decodeLine(remote.path);
    const heights = typeof remote.heights === 'string' && remote.heights
      ? remote.heights.split(',').map(Number) : null;
    return normalize({
      id:remote.draftId,
      name:remote.name,
      createdAt:remote.createdAt,
      updatedAt:remote.updatedAt,
      graphUrl:remote.graphUrl,
      coverageId:remote.coverageId,
      source:remote.source,
      distanceM:remote.distanceM,
      shape:remote.shape,
      ascentM:remote.ascentM,
      basedOn:remote.basedOnId ? { id:remote.basedOnId, name:remote.basedOnName } : null,
      onLineShare:remote.onLineShare,
      heights,
      points:decodeLine(remote.points).map(pair => ({ lat:pair[0], lng:pair[1] })),
      path,
      changedAt:remote.changedAt,
    });
  }

  // What this device remembers about the account's copy: whose list this is,
  // which drafts the account is known to hold (and how new), and which were
  // deleted here and still have to be deleted there.
  function cleanState(state){
    const clean = { owner:'', known:{}, deleted:{} };
    if(!state || typeof state !== 'object') return clean;
    clean.owner = typeof state.owner === 'string' ? state.owner : '';
    ['known', 'deleted'].forEach(group => {
      const source = state[group];
      if(!source || typeof source !== 'object') return;
      Object.keys(source).forEach(id => {
        const stamp = Number(source[id]);
        if(Number.isFinite(stamp)) clean[group][id] = stamp;
      });
    });
    return clean;
  }
  function readState(storage){
    storage = storage || root.localStorage;
    try{ return cleanState(JSON.parse(storage.getItem(STATE_KEY) || 'null')); }
    catch(error){ return cleanState(null); }
  }
  function writeState(state, storage){
    storage = storage || root.localStorage;
    try{ storage.setItem(STATE_KEY, JSON.stringify(cleanState(state))); }catch(error){}
  }

  // Two copies of one account's drafts: this device's and the account's.
  // - On both: the later change wins, and a newer device copy is sent up.
  // - Only here: new, so it is sent up; unless the account was known to hold
  //   it, in which case another device deleted it and it goes here too (a
  //   copy changed here since then is kept and sent up again).
  // - Only in the account: drawn elsewhere, so it arrives here; unless it was
  //   deleted here, in which case it is deleted there (a copy changed there
  //   after the deletion is kept).
  // The list stays within the limit the device has always had: the oldest
  // beyond it leave the account as well, so the two never drift apart.
  function mergeDrafts(local, remote, state){
    state = cleanState(state);
    const mine = new Map();
    (Array.isArray(local) ? local : []).forEach(record => {
      const draft = normalize(record);
      if(draft && !mine.has(draft.id)) mine.set(draft.id, draft);
    });
    const theirs = new Map();
    (Array.isArray(remote) ? remote : []).forEach(record => {
      const draft = normalize(record);
      if(draft) theirs.set(draft.id, draft);
    });
    const kept = [];
    const push = new Set();
    const removeRemote = new Set();

    theirs.forEach((draft, id) => {
      const deletedAt = state.deleted[id];
      const own = mine.get(id);
      if(own){
        if(own.changedAt > draft.changedAt){ kept.push(own); push.add(id); }
        else kept.push(draft);
      }else if(deletedAt !== undefined && draft.changedAt <= deletedAt) removeRemote.add(id);
      else kept.push(draft);
    });
    mine.forEach((draft, id) => {
      if(theirs.has(id)) return;
      const knownAt = state.known[id];
      if(knownAt !== undefined && draft.changedAt <= knownAt) return;   // deleted on another device
      kept.push(draft);
      if(toRemote(draft)) push.add(id);
    });
    kept.sort((a, b) => b.changedAt - a.changedAt);
    const records = kept.slice(0, LIMIT);
    kept.slice(LIMIT).forEach(draft => {
      push.delete(draft.id);
      if(theirs.has(draft.id)) removeRemote.add(draft.id);
    });
    return {
      records,
      push:records.filter(draft => push.has(draft.id)),
      removeRemote:[...removeRemote],
    };
  }

  // The device list belongs to whoever last synced it. A different account
  // logging in on the same device must neither see nor inherit those drafts:
  // they are set aside under their owner and come back when that owner does.
  // Drafts drawn before anyone logged in here go to the first account.
  function switchOwner(uid, storage){
    storage = storage || root.localStorage;
    const state = readState(storage);
    if(state.owner === uid) return state;
    if(state.owner){
      try{
        storage.setItem(STORAGE_KEY + ':' + state.owner, storage.getItem(STORAGE_KEY) || '[]');
        const parked = storage.getItem(STORAGE_KEY + ':' + uid);
        storage.setItem(STORAGE_KEY, parked || '[]');
        storage.removeItem(STORAGE_KEY + ':' + uid);
      }catch(error){}
    }
    const next = { owner:uid, known:{}, deleted:{} };
    writeState(next, storage);
    return next;
  }

  // One round with the account. `auth` is window.DoloPawsAuth (or a stand-in
  // in tests): currentUser, getRouteDrafts, saveRouteDrafts, deleteRouteDraft.
  // A failed read changes nothing: an unreachable account must not look like
  // an empty one.
  async function syncOnce(auth, storage){
    storage = storage || root.localStorage;
    const user = auth && auth.currentUser;
    if(!user || !user.uid || typeof auth.getRouteDrafts !== 'function') return { ok:false, guest:true };
    const uid = user.uid;
    const before = JSON.stringify(read(storage));
    switchOwner(uid, storage);
    const loaded = await auth.getRouteDrafts();
    if(!loaded || !loaded.ok) return { ok:false, guest:false };
    if(!auth.currentUser || auth.currentUser.uid !== uid) return { ok:false, guest:false };
    // Re-read: a draft may have been saved here while the account answered.
    const state = readState(storage);
    const merged = mergeDrafts(read(storage), loaded.entries, state);
    write(merged.records, storage);

    let ok = true;
    const known = {};
    (loaded.entries || []).forEach(draft => { if(draft && draft.id) known[draft.id] = stampOf(draft); });
    const deleted = Object.assign({}, state.deleted);
    for(const id of merged.removeRemote){
      const removed = await auth.deleteRouteDraft(id);
      if(removed){ delete known[id]; delete deleted[id]; }
      else ok = false;
    }
    // A deletion is settled once the account no longer holds the draft.
    Object.keys(deleted).forEach(id => { if(known[id] === undefined) delete deleted[id]; });
    if(merged.push.length){
      const sent = await auth.saveRouteDrafts(merged.push);
      const savedIds = sent && Array.isArray(sent.savedIds) ? sent.savedIds : [];
      merged.push.forEach(draft => { if(savedIds.includes(draft.id)) known[draft.id] = draft.changedAt; });
      if(!sent || !sent.ok) ok = false;
    }
    writeState({ owner:uid, known, deleted }, storage);
    return { ok, guest:false, changed:JSON.stringify(read(storage)) !== before, records:read(storage) };
  }

  // Pages call sync() and listen for 'orma-drafts-synced'. Rounds never
  // overlap: a change made during one starts another when it ends.
  let running = null;
  let again = false;
  function sync(){
    const auth = root.DoloPawsAuth;
    if(!auth || !auth.currentUser) return Promise.resolve({ ok:false, guest:true });
    if(running){ again = true; return running; }
    running = syncOnce(auth).catch(() => ({ ok:false, guest:false })).then(result => {
      running = null;
      announce(result);
      if(again){ again = false; return sync(); }
      return result;
    });
    return running;
  }
  // The round in flight, if any: a page that has just saved waits on it.
  function pending(){ return running; }
  function announce(result){
    try{
      if(typeof root.dispatchEvent === 'function' && typeof root.CustomEvent === 'function'){
        root.dispatchEvent(new root.CustomEvent('orma-drafts-synced', { detail:result }));
      }
    }catch(error){}
  }
  // A draft saved, renamed or removed on the device's own list while logged
  // in goes to the account straight away.
  function changed(storage){
    if(storage && storage !== root.localStorage) return;
    if(root.DoloPawsAuth && root.DoloPawsAuth.currentUser) sync();
  }
  // Is this device's list kept in an account right now?
  function inAccount(){
    return !!(root.DoloPawsAuth && root.DoloPawsAuth.currentUser);
  }
  // Start syncing as soon as the page knows who is logged in, and again on
  // every log in. firebase-init.js is a module, so it may load after this.
  function watchAuth(){
    const auth = root.DoloPawsAuth;
    if(!auth || typeof auth.onChange !== 'function') return false;
    auth.onChange(user => { if(user) sync(); else announce({ ok:false, guest:true }); });
    return true;
  }
  if(typeof root.addEventListener === 'function' && !watchAuth()){
    root.addEventListener('dolopaws-auth-ready', watchAuth, { once:true });
  }

  root.DoloPawsRouteDrafts = Object.freeze({
    STORAGE_KEY, STATE_KEY, LIMIT, read, save, remove, find, rename,
    toRemote, fromRemote, remoteId, mergeDrafts, readState, switchOwner, syncOnce, sync, pending, inAccount,
  });
  if(typeof module !== 'undefined' && module.exports) module.exports = root.DoloPawsRouteDrafts;
})(typeof window !== 'undefined' ? window : globalThis);
