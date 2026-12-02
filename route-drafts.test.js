describe('route draft storage', () => {
  beforeEach(() => {
    jest.resetModules();
    localStorage.clear();
    require('./route-drafts.js');
  });

  test('saves, reopens and removes normalized drafts', () => {
    const store = window.DoloPawsRouteDrafts;
    const record = store.save({
      id:'loop-1', name:'Draft loop', distanceM:1234, graphUrl:'graph.json', coverageId:'area-1',
      points:[{lat:46,lng:11},{lat:46.01,lng:11.01},{lat:46.02,lng:11.02}],
      path:[[46,11],[46.01,11.01],[46,11]],
    });
    expect(record.distanceM).toBe(1234);
    expect(store.find('loop-1').coverageId).toBe('area-1');
    expect(store.remove('loop-1')).toBe(true);
    expect(store.read()).toEqual([]);
  });

  test('a draft can be given a name of its own', () => {
    const store = window.DoloPawsRouteDrafts;
    store.save({
      id:'loop-2', name:'Draft loop · 1.2 km', distanceM:1234,
      points:[{lat:46,lng:11},{lat:46.01,lng:11.01}],
      path:[[46,11],[46.01,11.01],[46,11]],
    });
    expect(store.rename('loop-2', '  Evening   loop  ').name).toBe('Evening loop');
    expect(store.find('loop-2').name).toBe('Evening loop');
    // An empty name keeps the old one; an unknown draft is not invented.
    expect(store.rename('loop-2', '   ')).toBeNull();
    expect(store.find('loop-2').name).toBe('Evening loop');
    expect(store.rename('nope', 'Name')).toBeNull();
  });

  test('rejects incomplete route records', () => {
    expect(window.DoloPawsRouteDrafts.save({ id:'bad', points:[], path:[] })).toBeNull();
    expect(window.DoloPawsRouteDrafts.save({ id:'one', points:[{lat:46,lng:11}], path:[[46,11],[46.01,11.01]] })).toBeNull();
  });

  test('saves a two-point open route, the minimum the planner lets you finish', () => {
    // Point-to-point and out-and-back finish at two points; only a loop needs
    // three, and that is the planner's rule, not the store's.
    const store = window.DoloPawsRouteDrafts;
    const record = store.save({
      id:'point-to-point-1', name:'Draft point to point · 15.7 km', shape:'point-to-point', distanceM:15700,
      points:[{lat:46.6,lng:11.9},{lat:46.62,lng:12.05}],
      path:[[46.6,11.9],[46.61,11.97],[46.62,12.05]],
    });
    expect(record).not.toBeNull();
    expect(record.points).toHaveLength(2);
    expect(store.find('point-to-point-1').distanceM).toBe(15700);
  });

  test('keeps the shape and climb of a draft, so it reopens as it was drawn', () => {
    const store = window.DoloPawsRouteDrafts;
    store.save({
      id:'oab-1', name:'Draft out & back · 4 km', shape:'out-and-back', distanceM:4000, ascentM:212.4,
      points:[{lat:46.6,lng:11.9},{lat:46.62,lng:12.05}],
      path:[[46.6,11.9],[46.62,12.05],[46.6,11.9]],
    });
    expect(store.find('oab-1')).toMatchObject({ shape:'out-and-back', ascentM:212 });
  });

  test('an adjusted walk keeps the walk it came from, its share on that line and its heights', () => {
    const store = window.DoloPawsRouteDrafts;
    store.save({
      id:'loop-2', name:'Your version of Lago di Braies · 4 km', shape:'loop', distanceM:4000,
      basedOn:{ id:'lago-braies', name:'Lago di Braies' }, onLineShare:0.82, heights:[1496, 1501.6, 1496],
      points:[{lat:46.6,lng:11.9},{lat:46.61,lng:11.95},{lat:46.62,lng:12.05}],
      path:[[46.6,11.9],[46.61,11.95],[46.6,11.9]],
    });
    expect(store.find('loop-2')).toMatchObject({
      basedOn:{ id:'lago-braies', name:'Lago di Braies' }, onLineShare:0.82, heights:[1496, 1502, 1496],
    });
  });

});

// Logged in, drafts are kept in the account and merged with the device's.
describe('route drafts follow the account', () => {
  let store;
  beforeEach(() => {
    jest.resetModules();
    localStorage.clear();
    delete window.DoloPawsAuth;
    store = require('./route-drafts.js');
  });

  const draft = (id, changedAt, extra = {}) => ({
    id, name:`Draft ${id}`, distanceM:1200, shape:'loop', changedAt,
    createdAt:'2026-12-01T10:00:00.000Z', updatedAt:'2026-12-01T10:00:00.000Z',
    points:[{ lat:46.5, lng:11.6 }, { lat:46.51, lng:11.61 }],
    path:[[46.5, 11.6], [46.505, 11.605], [46.51, 11.61], [46.5, 11.6]],
    ...extra,
  });
  const ids = list => list.map(item => item.id);

  // A stand-in for the account: the three calls firebase-init.js offers.
  function account(uid, initial = []){
    const docs = new Map(initial.map(item => [item.id, store.toRemote(item)]));
    const auth = {
      currentUser:{ uid },
      docs,
      online:true,
      getRouteDrafts:async () => auth.online
        ? { ok:true, entries:[...docs.values()].map(store.fromRemote) }
        : { ok:false, entries:[] },
      saveRouteDrafts:async list => {
        if(!auth.online) return { ok:false, savedIds:[] };
        list.forEach(item => docs.set(item.id, store.toRemote(item)));
        return { ok:true, savedIds:ids(list) };
      },
      deleteRouteDraft:async id => { if(!auth.online) return false; docs.delete(id); return true; },
    };
    return auth;
  }
  // A second device: its own storage, the same account.
  function device(){
    const data = new Map();
    return {
      getItem:key => data.has(key) ? data.get(key) : null,
      setItem:(key, value) => { data.set(key, String(value)); },
      removeItem:key => { data.delete(key); },
    };
  }

  test('a draft survives the trip to the account and back', () => {
    const original = store.save(draft('loop-1', 0, {
      basedOn:{ id:'lago-carezza', name:'Lago di Carezza' }, onLineShare:0.8, ascentM:140,
      heights:[1500, 1510, 1520, 1500], graphUrl:'graphs/a.json', coverageId:'area-1', shape:'out-and-back',
    }));
    const remote = store.toRemote(original);
    // Flat and bounded: no nested arrays, nothing Firestore would refuse.
    Object.values(remote).forEach(value => expect(Array.isArray(value) || (value && typeof value === 'object')).toBe(false));
    expect(remote.draftId).toBe('loop-1');
    expect(store.fromRemote(remote)).toEqual(original);
  });

  test('a draft that cannot be a document id or is too long to store stays on the device', () => {
    expect(store.toRemote(draft('a/b', 1))).toBeNull();
    expect(store.toRemote(draft('..', 1))).toBeNull();
    const long = Array.from({ length:30000 }, (_, i) => [46 + i * 1e-5, 11 + i * 1e-5]);
    expect(store.toRemote(draft('long', 1, { path:long }))).toBeNull();
    const merged = store.mergeDrafts([draft('long', 1, { path:long })], [], null);
    expect(ids(merged.records)).toEqual(['long']);
    expect(merged.push).toEqual([]);
  });

  test('merge: both sides keep what only one has, and the later change wins', () => {
    const merged = store.mergeDrafts(
      [draft('mine', 50), draft('both-local-newer', 90, { name:'Renamed here' }), draft('both-remote-newer', 10)],
      [draft('theirs', 70), draft('both-local-newer', 20), draft('both-remote-newer', 80, { name:'Renamed there' })],
      { owner:'u1', known:{}, deleted:{} }
    );
    expect(ids(merged.records)).toEqual(['both-local-newer', 'both-remote-newer', 'theirs', 'mine']);
    expect(merged.records[0].name).toBe('Renamed here');
    expect(merged.records[1].name).toBe('Renamed there');
    // Only what the account lacks, or holds an older copy of, is sent up.
    expect(ids(merged.push).sort()).toEqual(['both-local-newer', 'mine']);
    expect(merged.removeRemote).toEqual([]);
  });

  test('merge: a draft deleted on another device goes here too, unless changed here since', () => {
    const state = { owner:'u1', known:{ gone:40, 'gone-but-edited':40 }, deleted:{} };
    const merged = store.mergeDrafts([draft('gone', 40), draft('gone-but-edited', 60)], [], state);
    expect(ids(merged.records)).toEqual(['gone-but-edited']);
    expect(ids(merged.push)).toEqual(['gone-but-edited']);
  });

  test('merge: a draft deleted here is deleted in the account, unless changed there since', () => {
    const state = { owner:'u1', known:{ a:10, b:10 }, deleted:{ a:50, b:50 } };
    const merged = store.mergeDrafts([], [draft('a', 10), draft('b', 70)], state);
    expect(ids(merged.records)).toEqual(['b']);
    expect(merged.removeRemote).toEqual(['a']);
    expect(merged.push).toEqual([]);
  });

  test('merge: the list keeps its limit, and the oldest leave the account as well', () => {
    const local = Array.from({ length:15 }, (_, i) => draft(`local-${i}`, 1000 + i));
    const remote = Array.from({ length:10 }, (_, i) => draft(`remote-${i}`, 100 + i));
    const merged = store.mergeDrafts(local, remote, null);
    expect(merged.records).toHaveLength(store.LIMIT);
    expect(merged.push).toHaveLength(15);
    expect(merged.removeRemote.sort()).toEqual(['remote-0', 'remote-1', 'remote-2', 'remote-3', 'remote-4']);
  });

  test('a guest is left alone: nothing is read, written or marked', async () => {
    store.save(draft('guest-1', 0));
    const result = await store.syncOnce({ currentUser:null }, localStorage);
    expect(result).toEqual({ ok:false, guest:true });
    expect(ids(store.read())).toEqual(['guest-1']);
    expect(localStorage.getItem(store.STATE_KEY)).toBeNull();
  });

  test('a route drawn on the laptop appears on the phone', async () => {
    const auth = account('u1');
    const laptop = device();
    const phone = device();
    store.save(draft('loop-1', 0), laptop);
    expect((await store.syncOnce(auth, laptop)).ok).toBe(true);
    expect([...auth.docs.keys()]).toEqual(['loop-1']);

    const result = await store.syncOnce(auth, phone);
    expect(result.ok).toBe(true);
    expect(result.changed).toBe(true);
    expect(store.find('loop-1', phone).path).toHaveLength(4);
  });

  test('drafts drawn before logging in join the account on log in', async () => {
    const auth = account('u1', [draft('from-laptop', 500)]);
    const phone = device();
    store.save(draft('drawn-as-guest', 0), phone);
    await store.syncOnce(auth, phone);
    expect(ids(store.read(phone)).sort()).toEqual(['drawn-as-guest', 'from-laptop']);
    expect([...auth.docs.keys()].sort()).toEqual(['drawn-as-guest', 'from-laptop']);
  });

  test('a rename and a delete on one device reach the other', async () => {
    const auth = account('u1');
    const laptop = device();
    const phone = device();
    store.save(draft('keep', 0), laptop);
    store.save(draft('drop', 0), laptop);
    await store.syncOnce(auth, laptop);
    await store.syncOnce(auth, phone);

    store.rename('keep', 'Evening loop', phone);
    store.remove('drop', phone);
    await store.syncOnce(auth, phone);
    expect([...auth.docs.keys()]).toEqual(['keep']);

    await store.syncOnce(auth, laptop);
    expect(ids(store.read(laptop))).toEqual(['keep']);
    expect(store.find('keep', laptop).name).toBe('Evening loop');
    // And it does not come back from the laptop on the next round.
    await store.syncOnce(auth, laptop);
    expect([...auth.docs.keys()]).toEqual(['keep']);
  });

  test('an unreachable account changes nothing, and the work goes up later', async () => {
    const auth = account('u1');
    const laptop = device();
    store.save(draft('synced', 0), laptop);
    await store.syncOnce(auth, laptop);

    auth.online = false;
    store.save(draft('offline', 0), laptop);
    store.remove('synced', laptop);
    expect((await store.syncOnce(auth, laptop)).ok).toBe(false);
    // Not mistaken for an empty account: the offline draft is still here.
    expect(ids(store.read(laptop))).toEqual(['offline']);

    auth.online = true;
    expect((await store.syncOnce(auth, laptop)).ok).toBe(true);
    expect([...auth.docs.keys()]).toEqual(['offline']);
    expect(store.readState(laptop).deleted).toEqual({});
  });

  test('another account on the same device neither sees nor inherits the drafts', async () => {
    const anna = account('anna');
    const bruno = account('bruno', [draft('brunos', 5)]);
    const shared = device();
    store.save(draft('annas', 0), shared);
    await store.syncOnce(anna, shared);

    await store.syncOnce(bruno, shared);
    expect(ids(store.read(shared))).toEqual(['brunos']);
    expect([...bruno.docs.keys()]).toEqual(['brunos']);

    // Anna logs back in: her list returns, Bruno's does not leak into it.
    await store.syncOnce(anna, shared);
    expect(ids(store.read(shared))).toEqual(['annas']);
    expect([...anna.docs.keys()]).toEqual(['annas']);
  });

  test('saving while logged in sends the draft up and tells the page', async () => {
    const auth = account('u1');
    window.DoloPawsAuth = auth;
    const heard = new Promise(resolve => window.addEventListener('orma-drafts-synced', event => resolve(event.detail), { once:true }));
    expect(store.inAccount()).toBe(true);
    store.save(draft('loop-9', 0));
    const result = await heard;
    expect(result.ok).toBe(true);
    expect([...auth.docs.keys()]).toEqual(['loop-9']);
    delete window.DoloPawsAuth;
    expect(store.inAccount()).toBe(false);
  });
});
