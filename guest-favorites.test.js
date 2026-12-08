// A guest's ♡ saves on this phone (owner, 7 Dec 2026), Saved lists those
// trails ranked for the guest's dog, and sign-in moves them into the account.
const fs = require('fs');
const path = require('path');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

describe('guest-favorites.js keeps a guest\'s saved trails on the phone', () => {
  let store;
  beforeEach(() => {
    localStorage.clear();
    jest.resetModules();
    store = require('./guest-favorites.js');
  });

  test('a heart saves and unsaves, in the account\'s own shape', () => {
    expect(store.read()).toEqual({});
    expect(store.toggle('braies')).toBe(true);
    expect(store.has('braies')).toBe(true);
    expect(JSON.parse(localStorage.getItem('dolopaws-guest-favorites'))).toEqual({ braies:true });
    expect(store.toggle('braies')).toBe(false);
    expect(localStorage.getItem('dolopaws-guest-favorites')).toBeNull();
  });

  test('pages hear about a change', () => {
    const heard = jest.fn();
    window.addEventListener('dolopaws-guest-favorites-changed', heard);
    store.toggle('mahler');
    expect(heard.mock.calls[0][0].detail).toEqual({ count:1 });
    window.removeEventListener('dolopaws-guest-favorites-changed', heard);
  });

  test('nothing odd survives a read, and the account\'s limit of 250 holds', () => {
    localStorage.setItem('dolopaws-guest-favorites', JSON.stringify({ ok:true, off:false, 'bad id':true }));
    expect(store.read()).toEqual({ ok:true });
    localStorage.setItem('dolopaws-guest-favorites', 'not json');
    expect(store.read()).toEqual({});
    const many = {};
    for(let i = 0; i < 250; i++) many['t' + i] = true;
    store.write(many);
    expect(store.toggle('one-too-many')).toBeNull();
    expect(Object.keys(store.read())).toHaveLength(250);
  });

  test('the limit matches the account\'s, and sign-in reads the same key', () => {
    expect(read('firestore.rules')).toContain('data.favorites.size() <= ' + store.MAX);
    expect(read('firebase-init.js')).toContain("const GUEST_FAVORITES_KEY = '" + store.KEY + "'");
  });
});

describe('the trail page heart works for a guest', () => {
  const trail = read('trail.js');

  test('it saves on the phone instead of opening sign-up', () => {
    expect(trail).toContain('const guestSaved = window.ORMAGuestFavorites;');
    expect(trail).toContain('const on = guestSaved.toggle(t.id);');
    expect(trail).toContain("window.t('save.addedOnPhone')");
  });

  test('the store ships in the trail page bundle', () => {
    expect(read('scripts/build-trail-page-bundle.js')).toContain("'guest-favorites.js',");
    expect(read('trail-app.bundle.js')).toContain('root.ORMAGuestFavorites = api;');
  });
});

describe('Saved shows a guest\'s trails', () => {
  const saved = read('saved.html');

  test('the website page loads the store and lists the phone\'s trails for the guest\'s dog', () => {
    expect(saved).toMatch(/<script src="guest-favorites\.js\?v=[^"]+"><\/script>/);
    expect(saved).toContain('render(guestFavs, guestDog(), true);');
    expect(saved).toContain("window.ORMAGuestFavorites.write(nextFavs)");
    expect(saved).toContain("'saved.guestEmpty.titleFor'");
    expect(saved).toContain('id="savedOnPhone"');
  });

  test('a guest no longer gets the login wall on the website page', () => {
    const guestBranch = saved.slice(saved.indexOf('if(!window.DoloPawsAuth || !window.DoloPawsAuth.currentUser){'));
    expect(guestBranch.slice(0, guestBranch.indexOf('return;'))).toContain('outEl.hidden = true;');
  });

  test('every new line is in English and Italian', () => {
    const i18n = read('i18n.js');
    ['saved.onPhone', 'saved.onPhoneFor', 'saved.guestEmpty.title', 'saved.guestEmpty.titleFor',
      'saved.guestEmpty.copy', 'saved.guestEmpty.copyFor', 'saved.guestEmpty.action', 'save.addedOnPhone'].forEach(key => {
      expect(i18n.split("'" + key + "':").length - 1).toBe(2);
    });
  });
});

describe('sign-in moves the phone\'s saved trails into the account', () => {
  const init = read('firebase-init.js');

  test('the move starts at sign-in, before anything reads the account\'s favorites', () => {
    expect(init).toContain('guestFavoritesAdoption = user ? adoptGuestFavorites(user) : Promise.resolve();');
    expect(init).toMatch(/async function getFavorites\(\) \{\s*if \(!currentUser\) return readGuestFavorites\(\);\s*await guestFavoritesAdoption/);
  });

  test('an unreadable account is never overwritten, and the phone keeps its list until the move is written', () => {
    const adopt = init.slice(init.indexOf('async function adoptGuestFavorites'), init.indexOf('async function getFavorites'));
    expect(adopt).toContain('await readAccountFavorites(user.uid)');
    expect(adopt.indexOf('await setDoc(')).toBeLessThan(adopt.indexOf('writeGuestFavorites({})'));
    expect(adopt).toContain('Object.keys(merged).length < FAVORITES_LIMIT');
  });

  test('a guest\'s favorites calls answer from the phone', () => {
    expect(init).toContain('if (!currentUser) return writeGuestFavorites(favoritesObj);');
  });
});
