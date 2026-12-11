const firebaseConfig = {
  apiKey: "AIzaSyDnEJKnoDltKwpl4QdhA-qLH3a4ugLd68M",
  authDomain: "auth.app-orma.com",
  projectId: "dolopaws",
  storageBucket: "dolopaws.firebasestorage.app",
  messagingSenderId: "331415525455",
  appId: "1:331415525455:web:4a714eea0e95dc9a4ff23a"
};

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import {
  getAuth, initializeAuth, indexedDBLocalPersistence, browserLocalPersistence,
  createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signOut as fbSignOut, onAuthStateChanged, GoogleAuthProvider, OAuthProvider, signInWithPopup,
  sendPasswordResetEmail, deleteUser, reauthenticateWithCredential,
  EmailAuthProvider, reauthenticateWithPopup, verifyBeforeUpdateEmail,
  sendEmailVerification, reload, updateProfile
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";
import {
  getFirestore, doc, getDoc, setDoc, deleteDoc,
  collection, addDoc, serverTimestamp, query, where, Timestamp,
  getCountFromServer, getDocs, updateDoc, writeBatch, increment,
  orderBy, limit, runTransaction
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

// Script-written wording goes through i18n.js; the English sentence is its own key.
function tx(text, vars){
  const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
  if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
  return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
}

const app = initializeApp(firebaseConfig);
// The iPhone app (capacitor://) can't load Firebase's hidden sign-in page
// from auth.app-orma.com, and getAuth() waits for it before it says who is
// signed in or lets anyone log in, so logging in in the app hung (11 Dec).
// The app only offers email sign-in, which needs no hidden page: set up auth
// without the pop-up helper there, keeping the session on the device.
const IN_NATIVE_APP = typeof location !== 'undefined' && location.protocol === 'capacitor:';
const auth = IN_NATIVE_APP
  ? initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] })
  : getAuth(app);
const db = getFirestore(app);

// Product analytics were retired in September 2026. Remove the old consented
// queue and its session guards when a returning browser next opens ORMA.
try { localStorage.removeItem('dolopaws-metrics-v1'); } catch (error) {}
try {
  Object.keys(sessionStorage)
    .filter(key => key.startsWith('dolopaws-funnel-v1:'))
    .forEach(key => sessionStorage.removeItem(key));
} catch (error) {}
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });
// Apple sign-in is wired but stays hidden until the provider is configured
// in Firebase with the Apple Developer Services ID, flip this to true then.
const APPLE_SIGNIN_READY = false;
const appleProvider = new OAuthProvider('apple.com');
appleProvider.addScope('email');
appleProvider.addScope('name');

let currentUser = null;
let authResolved = false;
let lastDogProfileError = null;
const changeListeners = [];
let profileSummarySyncVersion = 0;
// The summary this page last wrote, kept in memory as well. A phone whose
// localStorage is full refuses the write, and every surface that reads only
// the stored copy then stays on the guest's (no dogs), even after a refresh.
let liveProfileSummary;
// The newest summary refresh and whose it is, so sign-in can wait for the
// right one before it navigates away (see profileSummaryReady).
let profileSummarySync = { uid: null, promise: Promise.resolve() };

function writeProfileSummary(summary) {
  try {
    localStorage.setItem('dolopaws-profile-summary', JSON.stringify(summary));
    return;
  } catch (e) {}
  // Out of room: the dog photos are most of the summary. Keep the dogs
  // without them rather than keep no dogs at all.
  try {
    const withoutPhotos = { ...summary, dogs: (summary.dogs || []).map(dog => ({ ...dog, photo: null })) };
    localStorage.setItem('dolopaws-profile-summary', JSON.stringify(withoutPhotos));
  } catch (e) {
    // Never leave the guest's or another account's copy behind.
    try { localStorage.removeItem('dolopaws-profile-summary'); } catch (removeError) {}
  }
}

function cacheProfileSummary(summary) {
  liveProfileSummary = summary || null;
  if (summary) writeProfileSummary(summary);
  else {
    try { localStorage.removeItem('dolopaws-profile-summary'); } catch (e) {}
  }
  // The summary travels with the event, so listeners on this page can paint
  // it even when the stored copy could not be written.
  window.dispatchEvent(new CustomEvent('dolopaws-profile-summary-changed', {
    detail: { summary: summary || null },
  }));
}

onAuthStateChanged(auth, (user) => {
  currentUser = user;
  authResolved = true;
  // Trails a guest saved on this phone join the account before anything
  // reads its favorites (getFavorites waits for this).
  guestFavoritesAdoption = user ? adoptGuestFavorites(user) : Promise.resolve();
  // Remove a cached member immediately on a definitive logout before any
  // listeners decide whether to show protected UI. Signed-in refreshes can
  // continue asynchronously without blocking the restored session.
  syncProfileSummary(user);
  changeListeners.forEach(fn => fn(user));
});

// Cached multi-dog summary so static pages can paint the selected dog and
// offer the same switcher even when they do not load Firebase themselves.
// Cleared on logout.
function syncProfileSummary(user) {
  const promise = refreshProfileSummary(user);
  profileSummarySync = { uid: user ? user.uid : null, promise };
  return promise;
}

async function refreshProfileSummary(user) {
  const syncVersion = ++profileSummarySyncVersion;
  try {
    if (!user) { cacheProfileSummary(null); return; }
    const dogState = await getDogProfiles();
    // Keep the last known-good header/profile summary during a transient
    // Firestore failure. Replacing it with an empty account is what made the
    // header and the profile manager disagree after navigation.
    if (dogState && dogState.loadError) return;
    const dog = dogState.dogs.find(item => item.id === dogState.activeDogId) || dogState.dogs[0] || null;
    // Breed/fitness/saved-count feed the header dog menu on the static
    // pages, which have no Firebase and read only this cache.
    let saved = null;
    try { saved = Object.keys((await getFavorites()) || {}).length; } catch (e) {}
    // A slower request started before a profile/photo save must never replace
    // the newer cache when it eventually finishes.
    if (syncVersion !== profileSummarySyncVersion || !currentUser || currentUser.uid !== user.uid) return;
    cacheProfileSummary({
      uid: user.uid,
      hasProfile: !!dog,
      activeDogId: dog && dog.id || null,
      name: dog && dog.name ? String(dog.name).slice(0, 40) : null,
      breed: dog && dog.breed ? String(dog.breed).slice(0, 240) : null,
      fitness: dog && dog.fitness ? String(dog.fitness).slice(0, 20) : null,
      dogs: dogState.dogs.map(item => ({
        id:item.id,
        name:item.name ? String(item.name).slice(0, 40) : 'Your dog',
        breed:item.breed ? String(item.breed).slice(0, 240) : null,
        fitness:item.fitness ? String(item.fitness).slice(0, 20) : null,
        photo:typeof item.photo === 'string' && item.photo.startsWith('data:image/') ? item.photo : null,
      })),
      saved,
    });
  } catch (e) { /* cache only, never break auth over it */ }
}

// A guest's hearts are kept on the phone (guest-favorites.js, same key), so
// the favorites calls answer for a guest from there. At sign-in they move
// into the account and the phone's list is emptied; reads wait for that.
const GUEST_FAVORITES_KEY = 'dolopaws-guest-favorites';
const FAVORITES_LIMIT = 250; // firestore.rules
let guestFavoritesAdoption = Promise.resolve();

function readGuestFavorites() {
  if (window.ORMAGuestFavorites) return window.ORMAGuestFavorites.read();
  try {
    const value = JSON.parse(localStorage.getItem(GUEST_FAVORITES_KEY) || '{}');
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  } catch (e) { return {}; }
}

function writeGuestFavorites(favoritesObj) {
  if (window.ORMAGuestFavorites) return window.ORMAGuestFavorites.write(favoritesObj);
  try {
    const ids = Object.keys(favoritesObj || {}).filter(id => favoritesObj[id]);
    if (ids.length) localStorage.setItem(GUEST_FAVORITES_KEY, JSON.stringify(Object.fromEntries(ids.map(id => [id, true]))));
    else localStorage.removeItem(GUEST_FAVORITES_KEY);
    return true;
  } catch (e) { return false; }
}

// Throws when the account cannot be read: an unreadable account is not an
// empty one, and merging into "empty" would overwrite its list.
async function readAccountFavorites(uid) {
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? (snap.data().favorites || {}) : {};
}

async function adoptGuestFavorites(user) {
  const guest = readGuestFavorites();
  const ids = Object.keys(guest).filter(id => guest[id]);
  if (!user || !ids.length) return;
  try {
    const account = await readAccountFavorites(user.uid);
    const merged = Object.assign({}, account);
    ids.forEach(id => {
      if (!merged[id] && Object.keys(merged).length < FAVORITES_LIMIT) merged[id] = true;
    });
    if (!currentUser || currentUser.uid !== user.uid) return;
    await setDoc(doc(db, "users", user.uid), { favorites: merged }, { merge: true });
    writeGuestFavorites({});
  } catch (e) {
    // Kept on the phone; the next sign-in tries again.
    console.error("Failed to move this phone's saved trails into the account:", e);
  }
}

async function getFavorites() {
  if (!currentUser) return readGuestFavorites();
  await guestFavoritesAdoption.catch(() => {});
  if (!currentUser) return readGuestFavorites();
  try {
    return await readAccountFavorites(currentUser.uid);
  } catch (e) {
    console.error("Failed to load favorites:", e);
    return {};
  }
}

async function setFavorites(favoritesObj) {
  if (!currentUser) return writeGuestFavorites(favoritesObj);
  try {
    // mergeFields replaces the whole favorites map. { merge: true } would
    // deep-merge it, so a removed walk's key would stay in the account.
    await setDoc(doc(db, "users", currentUser.uid), { favorites: favoritesObj }, { mergeFields: ["favorites"] });
    return true;
  } catch (e) {
    console.error("Failed to save favorites:", e);
    return false;
  }
}

function dogId(dog, index) {
  if (dog && typeof dog.id === 'string' && /^[A-Za-z0-9._-]{1,80}$/.test(dog.id)) return dog.id;
  const base = String(dog && dog.name || 'dog').toLowerCase()
    .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'dog';
  return `${base}-${index + 1}`;
}

// Older single-dog profiles predate the strict Firestore schema. In
// particular, medical notes used to live at vet.medical. Multi-dog writes
// must not copy unsupported legacy keys into the new `dogs` array because
// Firestore validates every dog in the document, including existing ones.
function sanitizedDogProfile(dog, index) {
  const source = dog && typeof dog === 'object' ? dog : {};
  const clean = {};
  const stringFields = {
    name:40, breed:240, dob:10, ageBand:10, weightBand:10,
    size:20, neuter:20, coat:20, healthNotes:1000, photoId:80,
  };
  Object.entries(stringFields).forEach(([field, maximum]) => {
    if (source[field] == null) {
      if (source[field] === null) clean[field] = null;
      return;
    }
    if (typeof source[field] === 'string') clean[field] = source[field].slice(0, maximum);
  });
  if (['low', 'moderate', 'high'].includes(source.fitness)) clean.fitness = source.fitness;
  if (typeof source.weight === 'number' && source.weight >= 2 && source.weight <= 60) clean.weight = source.weight;
  if (source.age === null || (typeof source.age === 'number' && source.age >= 0 && source.age <= 30)) clean.age = source.age;
  if (Array.isArray(source.sens)) clean.sens = source.sens.slice(0, 10);
  if (Array.isArray(source.conditions)) clean.conditions = source.conditions.slice(0, 10);
  const validPhoto = value => typeof value === 'string'
    && /^data:image\/(jpeg|jpg|png|webp);base64,/.test(value)
    && value.length <= 700000;
  const requestedPhotos = Array.isArray(source.photos) ? source.photos : [];
  const photos = [];
  let photoDataSize = 0;
  requestedPhotos.forEach(value => {
    if(!validPhoto(value) || photos.includes(value) || photos.length >= 4) return;
    if(photoDataSize + value.length > 780000) return;
    photos.push(value);
    photoDataSize += value.length;
  });
  if(validPhoto(source.photo) && !photos.includes(source.photo)
    && photos.length < 4 && photoDataSize + source.photo.length <= 780000){
    photos.unshift(source.photo);
  }
  if(photos.length){
    clean.photos = photos.slice(0, 4);
    clean.photo = clean.photos[0];
  } else if(source.photo === null || source.photos != null){
    clean.photo = null;
    clean.photos = [];
  }
  ['jointIssues', 'heatIssues'].forEach(field => {
    if (typeof source[field] === 'boolean') clean[field] = source[field];
  });

  // Behaviour travels as one nested map so the dog record gains a single key
  // and stays inside the Firestore rule's key-count bound. Only recognised
  // answers are copied: an unrecognised value is dropped rather than stored,
  // so a stale client cannot write a scale value the scorer would misread.
  if (source.behaviour && typeof source.behaviour === 'object') {
    const scales = {
      recall: ['reliable', 'variable', 'unreliable'],
      reactivity: ['none', 'mild', 'strong'],
      preyDrive: ['low', 'moderate', 'high'],
      livestockComfort: ['confident', 'cautious', 'reactive'],
      trafficComfort: ['confident', 'cautious', 'reactive'],
      crowdComfort: ['confident', 'cautious', 'reactive'],
      heatTolerance: ['robust', 'average', 'low'],
      chairlift: ['never', 'ok'],
    };
    const behaviour = {};
    Object.entries(scales).forEach(([field, allowed]) => {
      if (allowed.includes(source.behaviour[field])) behaviour[field] = source.behaviour[field];
    });
    const minutes = Number(source.behaviour.preferredDurationMin);
    if (Number.isFinite(minutes) && minutes > 0 && minutes <= 1440) {
      behaviour.preferredDurationMin = Math.round(minutes);
    }
    if (Object.keys(behaviour).length) clean.behaviour = behaviour;
  }

  if (source.vet && typeof source.vet === 'object') {
    clean.vet = {};
    const limits = { name:100, phone:40, chip:80, insurer:100, policy:100 };
    Object.entries(limits).forEach(([field, maximum]) => {
      if (typeof source.vet[field] === 'string') clean.vet[field] = source.vet[field].slice(0, maximum);
    });
    if (!clean.healthNotes && typeof source.vet.medical === 'string') {
      clean.healthNotes = source.vet.medical.slice(0, 1000);
    }
  }
  if (source.owner && typeof source.owner === 'object') {
    clean.owner = {};
    const limits = { name:100, phone:40, email:254, emName:100, emPhone:40 };
    Object.entries(limits).forEach(([field, maximum]) => {
      if (typeof source.owner[field] === 'string') clean.owner[field] = source.owner[field].slice(0, maximum);
    });
  }
  clean.id = dogId({ ...source, ...clean }, index);
  return clean;
}

// Older builds could copy one unlabelled photo into several dog profiles.
// New uploads carry a unique photoId, so the same image is allowed only when
// it was deliberately uploaded for each dog. For legacy duplicates, retain
// the first stable owner and clear the accidental copies.
function reconcileLegacyDogPhotos(dogs) {
  const groups = new Map();
  dogs.forEach((dog, index) => {
    if (!dog.photo) return;
    const group = groups.get(dog.photo) || [];
    group.push({ dog, index });
    groups.set(dog.photo, group);
  });
  groups.forEach(group => {
    if (group.length < 2) return;
    const marked = group.filter(item => item.dog.photoId);
    const keptPhotoIds = new Set();
    group.forEach((item, groupIndex) => {
      const marker = item.dog.photoId;
      const keep = marked.length
        ? !!marker && !keptPhotoIds.has(marker)
        : groupIndex === 0;
      if (keep && marker) keptPhotoIds.add(marker);
      if (!keep) {
        item.dog.photo = null;
        delete item.dog.photoId;
      }
    });
  });
  return dogs;
}

function newDogPhotoId(id) {
  const random = Math.random().toString(36).slice(2, 10);
  return `photo-${String(id || 'dog').slice(0, 40)}-${Date.now().toString(36)}-${random}`.slice(0, 80);
}

function normalizedDogState(data) {
  let dogs = Array.isArray(data && data.dogs) ? data.dogs.filter(Boolean) : [];
  if (!dogs.length && data && data.dog) dogs = [data.dog];
  dogs = reconcileLegacyDogPhotos(dogs.slice(0, 5).map(sanitizedDogProfile));
  const requested = data && data.activeDogId;
  const activeDogId = dogs.some(dog => dog.id === requested)
    ? requested : dogs[0] && dogs[0].id || null;
  return { dogs, activeDogId };
}

async function getDogProfiles() {
  if (!currentUser) return null;
  try {
    const snap = await getDoc(doc(db, "users", currentUser.uid));
    return normalizedDogState(snap.exists() ? snap.data() : {});
  } catch (e) {
    console.error("Failed to load dog profiles:", e);
    // A failed read is not the same thing as an account with no dogs.
    return {
      dogs:[], activeDogId:null, loadError:true,
      errorCode:e && e.code ? String(e.code) : 'profile-read-failed',
    };
  }
}

async function getDogProfile() {
  const state = await getDogProfiles();
  if (!state) return null;
  return state.dogs.find(dog => dog.id === state.activeDogId) || state.dogs[0] || null;
}

function dogStatePayload(state, existing) {
  existing = existing && typeof existing === 'object' ? existing : {};
  const dogs = state.dogs.slice(0, 5).map(sanitizedDogProfile);
  const active = dogs.find(dog => dog.id === state.activeDogId) || dogs[0] || null;
  const payload = { dogs, activeDogId:active ? active.id : null, dog:active };
  if (existing.favorites && typeof existing.favorites === 'object' && !Array.isArray(existing.favorites)) {
    payload.favorites = Object.fromEntries(Object.entries(existing.favorites).slice(0, 250));
  }
  if (Array.isArray(existing.lastMatches)) payload.lastMatches = existing.lastMatches.slice(0, 250);
  if (Array.isArray(existing.notifSeen)) payload.notifSeen = existing.notifSeen.slice(-300);
  if (existing.notifSeenAt instanceof Timestamp) payload.notifSeenAt = existing.notifSeenAt;
  if (existing.createdAt instanceof Timestamp) payload.createdAt = existing.createdAt;
  if (existing.updatedAt instanceof Timestamp) payload.updatedAt = existing.updatedAt;
  return { payload, dogs, active };
}

// A dog write is complete when its Firestore transaction commits. Paint the
// new selected dog into the local summary immediately so navigation updates
// without waiting for the unrelated favorites lookup.
function cacheCommittedDogSummary(user, committed) {
  if (!user || !committed) return;
  try {
    let previous = null;
    try {
      previous = JSON.parse(localStorage.getItem('dolopaws-profile-summary') || 'null');
    } catch (e) {}
    const sameUser = previous && previous.uid === user.uid ? previous : null;
    const dog = committed.active;
    cacheProfileSummary({
      uid:user.uid,
      hasProfile:!!dog,
      activeDogId:dog && dog.id || null,
      name:dog && dog.name ? String(dog.name).slice(0, 40) : null,
      breed:dog && dog.breed ? String(dog.breed).slice(0, 240) : null,
      fitness:dog && dog.fitness ? String(dog.fitness).slice(0, 20) : null,
      dogs:committed.dogs.map(item => ({
        id:item.id,
        name:item.name ? String(item.name).slice(0, 40) : 'Your dog',
        breed:item.breed ? String(item.breed).slice(0, 240) : null,
        fitness:item.fitness ? String(item.fitness).slice(0, 20) : null,
        photo:typeof item.photo === 'string' && item.photo.startsWith('data:image/') ? item.photo : null,
      })),
      saved:sameUser && typeof sameUser.saved === 'number' ? sameUser.saved : null,
    });
  } catch (e) { /* cache only, the committed save still succeeded */ }
}

// Every dog mutation is transactional. Photo uploads, profile switches and
// edits can therefore finish in any order without one stale full-document
// write erasing another dog's newer photo.
async function mutateDogState(mutator) {
  if (!currentUser) return false;
  const mutationUser = currentUser;
  const userRef = doc(db, "users", mutationUser.uid);
  let committed = null;
  await runTransaction(db, async transaction => {
    const snapshot = await transaction.get(userRef);
    const existing = snapshot.exists() ? snapshot.data() : {};
    const current = normalizedDogState(existing);
    const next = mutator(current);
    if (!next) return;
    committed = dogStatePayload(next, existing);
    transaction.set(userRef, committed.payload);
  });
  if (!committed) return false;
  if (currentUser && currentUser.uid === mutationUser.uid) {
    cacheCommittedDogSummary(mutationUser, committed);
    // Refresh favorites in the background. They are not part of saving a dog,
    // so a slow lookup must not hold the form hostage.
    syncProfileSummary(mutationUser);
  }
  window.dispatchEvent(new CustomEvent('dolopaws-dog-profile-saved', {
    detail:{ profile:committed.active, dogs:committed.dogs, activeDogId:committed.payload.activeDogId }
  }));
  return true;
}

async function setDogProfile(dogObj, targetDogId) {
  if (!currentUser) return false;
  try {
    if (!dogObj) {
      return await mutateDogState(state => {
        const dogs = state.dogs.filter(dog => dog.id !== state.activeDogId);
        return { dogs, activeDogId:dogs[0] && dogs[0].id || null };
      });
    }
    return await mutateDogState(state => {
      const requestedId = typeof targetDogId === 'string' ? targetDogId : state.activeDogId;
      const index = state.dogs.findIndex(dog => dog.id === requestedId);
      if (index < 0) {
        if (typeof targetDogId === 'string') return null;
        if (state.dogs.length >= 5) return null;
        const occupied = new Set(state.dogs.map(dog => dog.id));
        let id = dogId(dogObj, state.dogs.length), suffix = 2;
        while (occupied.has(id)) id = `${dogId(dogObj, state.dogs.length).slice(0, 70)}-${suffix++}`;
        const dog = { ...dogObj, id };
        if (typeof dog.photo === 'string' && dog.photo.startsWith('data:image/')) dog.photoId = newDogPhotoId(id);
        return { dogs:state.dogs.concat(dog), activeDogId:id };
      }
      const dogs = state.dogs.slice();
      const existingDog = dogs[index];
      const nextDog = { ...existingDog, ...dogObj, id:existingDog.id };
      if (Array.isArray(dogObj.photos)) {
        nextDog.photos = dogObj.photos.slice(0, 4);
        nextDog.photo = nextDog.photos[0] || null;
      }
      if (Object.prototype.hasOwnProperty.call(dogObj, 'photo')) {
        if (typeof dogObj.photo === 'string' && dogObj.photo.startsWith('data:image/')) {
          if (dogObj.photo !== existingDog.photo || !existingDog.photoId) {
            nextDog.photoId = newDogPhotoId(existingDog.id);
          }
        } else {
          delete nextDog.photoId;
        }
      }
      dogs[index] = nextDog;
      return { dogs, activeDogId:dogs[index].id };
    });
  } catch (e) {
    console.error("Failed to save dog profile:", e);
    return false;
  }
}

async function addDogProfile(dogObj) {
  lastDogProfileError = null;
  if (!currentUser) {
    lastDogProfileError = { code:'not-signed-in', message:tx('Log in again before saving this dog.') };
    return false;
  }
  let limitReached = false;
  try {
    const saved = await mutateDogState(state => {
      if (state.dogs.length >= 5) {
        limitReached = true;
        return null;
      }
      const occupied = new Set(state.dogs.map(dog => dog.id));
      let id = dogId(dogObj, state.dogs.length), suffix = 2;
      while (occupied.has(id)) id = `${dogId(dogObj, state.dogs.length).slice(0, 70)}-${suffix++}`;
      const dog = { ...dogObj, id };
      if (typeof dog.photo === 'string' && dog.photo.startsWith('data:image/') && !dog.photoId) dog.photoId = newDogPhotoId(id);
      return { dogs:state.dogs.concat(dog), activeDogId:id };
    });
    if (!saved && limitReached) {
      lastDogProfileError = { code:'dog-limit', message:tx('An ORMA account can store up to five dogs.') };
    }
    return saved;
  } catch (e) {
    console.error("Failed to add dog profile:", e);
    lastDogProfileError = {
      code:e && e.code ? String(e.code) : 'profile-save-failed',
      message:e && e.message ? String(e.message) : tx('The dog profile could not be saved.'),
    };
    return false;
  }
}

function getLastDogProfileError() {
  return lastDogProfileError ? { ...lastDogProfileError } : null;
}

async function selectDogProfile(id) {
  if (!currentUser) return false;
  try {
    return await mutateDogState(state => state.dogs.some(dog => dog.id === id)
      ? { dogs:state.dogs, activeDogId:id } : null);
  } catch (e) {
    console.error("Failed to switch dog profile:", e);
    return false;
  }
}

async function removeDogProfile(id) {
  if (!currentUser) return false;
  try {
    return await mutateDogState(state => {
      if (state.dogs.length <= 1) return null;
      const dogs = state.dogs.filter(dog => dog.id !== id);
      if (dogs.length === state.dogs.length) return null;
      const activeDogId = state.activeDogId === id
        ? dogs[0] && dogs[0].id || null : state.activeDogId;
      return { dogs, activeDogId };
    });
  } catch (e) {
    console.error("Failed to remove dog profile:", e);
    return false;
  }
}

// Notification read-state, synced through the account so a notification
// read on the phone stays read on the laptop (Facebook semantics).
async function getNotifSeen() {
  if (!currentUser) return [];
  try {
    const snap = await getDoc(doc(db, "users", currentUser.uid));
    const seen = snap.exists() ? snap.data().notifSeen : null;
    return Array.isArray(seen) ? seen : [];
  } catch (e) { return []; }
}

async function setNotifSeen(ids) {
  if (!currentUser) return false;
  try {
    await setDoc(doc(db, "users", currentUser.uid), {
      notifSeen: (Array.isArray(ids) ? ids : []).slice(-300).map(String),
      notifSeenAt: serverTimestamp(),
    }, { merge: true });
    return true;
  } catch (e) { return false; }
}

async function getLastMatches() {
  if (!currentUser) return null;
  try {
    const snap = await getDoc(doc(db, "users", currentUser.uid));
    if (!snap.exists()) return null;
    return Array.isArray(snap.data().lastMatches) ? snap.data().lastMatches : null;
  } catch (e) {
    return null;
  }
}

async function setLastMatches(trailIds) {
  if (!currentUser) return false;
  try {
    await setDoc(doc(db, "users", currentUser.uid), { lastMatches: trailIds }, { merge: true });
    return true;
  } catch (e) {
    console.error("Failed to save last matches:", e);
    return false;
  }
}

async function saveHikeOutcome(record) {
  if (!currentUser || !record || record.ownerId !== currentUser.uid) return false;
  const outcomeId = String(record.outcomeId || "").slice(0, 200);
  if (!outcomeId) return false;
  try {
    const ref = doc(db, "users", currentUser.uid, "outcomes", outcomeId);
    const existing = await getDoc(ref);
    if (existing.exists()) {
      const data = existing.data();
      return data.outcomeId === outcomeId
        && data.completionId === record.completionId
        && data.trailId === record.trailId;
    }
    await setDoc(ref, {
      schemaVersion: 1,
      outcomeId,
      completionId: String(record.completionId || "").slice(0, 180),
      trailId: String(record.trailId || "").slice(0, 80),
      response: record.response,
      waterAccuracy: record.waterAccuracy || null,
      hazards: Array.isArray(record.hazards) ? record.hazards.slice(0, 6) : [],
      recordedHikePresent: record.recordedHikePresent === true,
      offlinePackageUsed: record.offlinePackageUsed === true,
      createdAt: serverTimestamp(),
    });
    return true;
  } catch (e) {
    return false;
  }
}

// JOURNAL-02 — the walk journal is account data. The browser keeps the working
// copy so recording and reading work offline; this is the durable copy that
// follows the account onto another phone. Shape and bounds live in
// journal-store.js, which the Firestore rule mirrors.
function journalStore() {
  return window.DoloPawsJournalStore || null;
}

function journalEntryId(id) {
  const clean = String(id || "").slice(0, 120);
  // A Firestore document ID cannot contain a slash or be a relative path.
  return /^[A-Za-z0-9._:-]+$/.test(clean) && clean !== "." && clean !== ".." ? clean : "";
}

async function getJournalEntries() {
  const store = journalStore();
  if (!currentUser || !store) return { ok: false, entries: [] };
  try {
    const snap = await getDocs(collection(db, "users", currentUser.uid, "journal"));
    return { ok: true, entries: snap.docs.map(item => store.fromRemote(item.data())) };
  } catch (e) {
    // An offline or rule-blocked read must not look like an empty journal, or
    // the merge would conclude the account has no walks and push nothing.
    console.error("Failed to load the journal:", e);
    return { ok: false, entries: [] };
  }
}

async function saveJournalEntries(entries) {
  const store = journalStore();
  if (!currentUser || !store) return { ok: false, saved: 0 };
  const list = (Array.isArray(entries) ? entries : []).filter(entry => journalEntryId(entry && entry.id));
  let saved = 0;
  try {
    for (const entry of list) {
      const id = journalEntryId(entry.id);
      await setDoc(doc(db, "users", currentUser.uid, "journal", id), store.toRemote(entry, { now: Date.now() }));
      saved += 1;
    }
    return { ok: true, saved };
  } catch (e) {
    console.error("Failed to save journal entries:", e);
    return { ok: false, saved };
  }
}

async function deleteJournalEntry(id) {
  const entryId = journalEntryId(id);
  if (!currentUser || !entryId) return false;
  try {
    await deleteDoc(doc(db, "users", currentUser.uid, "journal", entryId));
    return true;
  } catch (e) {
    console.error("Failed to remove a journal entry:", e);
    return false;
  }
}

// Drawn-route drafts are account data too, so a route drawn on a laptop can
// be walked on the phone. The device keeps the working list; shape, bounds
// and the merge live in route-drafts.js, which the Firestore rule mirrors.
// Pages that do not load route-drafts.js simply do not sync drafts.
function routeDraftStore() {
  return window.DoloPawsRouteDrafts || null;
}

async function getRouteDrafts() {
  const store = routeDraftStore();
  if (!currentUser || !store) return { ok: false, entries: [] };
  try {
    const snap = await getDocs(collection(db, "users", currentUser.uid, "routeDrafts"));
    return { ok: true, entries: snap.docs.map(item => store.fromRemote(item.data())).filter(Boolean) };
  } catch (e) {
    // An unreachable account must not look like one with no drafts, or the
    // merge would take every synced draft on this device for deleted.
    console.error("Failed to load route drafts:", e);
    return { ok: false, entries: [] };
  }
}

async function saveRouteDrafts(drafts) {
  const store = routeDraftStore();
  const savedIds = [];
  if (!currentUser || !store) return { ok: false, savedIds };
  try {
    for (const draft of Array.isArray(drafts) ? drafts : []) {
      const remote = store.toRemote(draft);
      if (!remote) continue;
      await setDoc(doc(db, "users", currentUser.uid, "routeDrafts", remote.draftId), remote);
      savedIds.push(remote.draftId);
    }
    return { ok: true, savedIds };
  } catch (e) {
    console.error("Failed to save route drafts:", e);
    return { ok: false, savedIds };
  }
}

async function deleteRouteDraft(id) {
  const store = routeDraftStore();
  const draftId = store ? store.remoteId(id) : "";
  if (!currentUser || !draftId) return false;
  try {
    await deleteDoc(doc(db, "users", currentUser.uid, "routeDrafts", draftId));
    return true;
  } catch (e) {
    console.error("Failed to remove a route draft:", e);
    return false;
  }
}

// JOURNAL-03 — a walk's photos are files in Firebase Storage, one per photo,
// at users/{uid}/journal/{entryId}/{photoId}.jpg (storage.rules). The SDK is
// only loaded by a page that asks for a photo, so other pages pay nothing.
let storageModule = null;
function storageSdk() {
  if (!storageModule) {
    storageModule = import("https://www.gstatic.com/firebasejs/10.13.0/firebase-storage.js")
      .then(sdk => ({ sdk, storage: sdk.getStorage(app) }))
      .catch(error => { storageModule = null; throw error; });
  }
  return storageModule;
}

function journalPhotoRef(sdk, storage, entryId, photoId) {
  const photos = window.DoloPawsJournalPhotos;
  const path = currentUser && photos ? photos.photoPath(currentUser.uid, journalEntryId(entryId), photoId) : "";
  return path ? sdk.ref(storage, path) : null;
}

async function uploadJournalPhoto(entryId, photoId, blob) {
  if (!currentUser || !blob) return false;
  try {
    const { sdk, storage } = await storageSdk();
    const target = journalPhotoRef(sdk, storage, entryId, photoId);
    if (!target) return false;
    await sdk.uploadBytes(target, blob, { contentType: "image/jpeg" });
    return true;
  } catch (e) {
    console.error("Failed to upload a walk photo:", e);
    return false;
  }
}

// The photo itself, so this browser can keep a copy and the share card can
// draw it. Needs CORS on the bucket for this site's origin.
async function getJournalPhoto(entryId, photoId) {
  if (!currentUser) return null;
  try {
    const { sdk, storage } = await storageSdk();
    const target = journalPhotoRef(sdk, storage, entryId, photoId);
    return target ? await sdk.getBlob(target) : null;
  } catch (e) {
    console.error("Failed to load a walk photo:", e);
    return null;
  }
}

// An address an <img> can show without CORS, for when getBlob is refused.
async function getJournalPhotoUrl(entryId, photoId) {
  if (!currentUser) return "";
  try {
    const { sdk, storage } = await storageSdk();
    const target = journalPhotoRef(sdk, storage, entryId, photoId);
    return target ? await sdk.getDownloadURL(target) : "";
  } catch (e) {
    console.error("Failed to find a walk photo:", e);
    return "";
  }
}

async function deleteJournalPhoto(entryId, photoId) {
  if (!currentUser) return false;
  try {
    const { sdk, storage } = await storageSdk();
    const target = journalPhotoRef(sdk, storage, entryId, photoId);
    if (!target) return false;
    await sdk.deleteObject(target);
    return true;
  } catch (e) {
    // Already gone is as good as deleted.
    if (e && e.code === "storage/object-not-found") return true;
    console.error("Failed to remove a walk photo:", e);
    return false;
  }
}

// Every walk photo an account holds, for account deletion.
async function deleteAllJournalPhotos(uid) {
  const { sdk, storage } = await storageSdk();
  let removed = 0;
  let walks;
  try {
    walks = await sdk.listAll(sdk.ref(storage, `users/${uid}/journal`));
  } catch (e) {
    // No bucket means no photos to remove; anything else stops the deletion.
    if (e && e.code === "storage/bucket-not-found") return 0;
    throw e;
  }
  for (const walk of walks.prefixes) {
    const files = await sdk.listAll(walk);
    for (const item of files.items) {
      await sdk.deleteObject(item);
      removed += 1;
    }
  }
  return removed;
}

function friendlyError(code) {
  const map = {
    "auth/email-already-in-use": tx('That email already has an account, try logging in instead.'),
    "auth/invalid-email": tx('That email address doesn\'t look right.'),
    "auth/weak-password": tx('Password should be at least 6 characters.'),
    "auth/user-not-found": tx('No account found with that email.'),
    "auth/wrong-password": tx('Incorrect password.'),
    "auth/invalid-credential": tx('Incorrect email or password.'),
    "auth/popup-closed-by-user": tx('The Google login window was closed before finishing.'),
    "auth/requires-recent-login": tx('For security, please confirm your identity again before this action.'),
    "auth/too-many-requests": tx('Too many attempts. Wait a moment, then try again.'),
  };
  return map[code] || tx('Something went wrong, please try again.');
}

async function deleteAccount(password) {
  if (!currentUser) return { ok: false, messageKey: "account.delete.notLoggedIn", message: "Not logged in." };
  const providerId = currentUser.providerData[0] && currentUser.providerData[0].providerId;
  const uid = currentUser.uid;
  let removedOutcomes = 0;
  let removedJournalEntries = 0;
  let removedProfile = false;
  let removedPublicProfile = false;
  try {
    if (providerId === "google.com") {
      await reauthenticateWithPopup(currentUser, googleProvider);
    } else {
      if (!password) return { ok: false, messageKey: "account.delete.passwordRequired", message: "Enter your password to confirm." };
      const credential = EmailAuthProvider.credential(currentUser.email, password);
      await reauthenticateWithCredential(currentUser, credential);
    }
  } catch (e) {
    return { ok: false, stage: "reauthentication", code: e.code || "auth/unknown", message: friendlyError(e.code) };
  }

  try {
    const outcomes = await getDocs(collection(db, "users", uid, "outcomes"));
    for (const outcome of outcomes.docs) {
      await deleteDoc(outcome.ref);
      removedOutcomes += 1;
    }
    // JOURNAL-02 put the walk journal on the server, so deleting an account
    // has to take it away again. Local copies are cleared by local-data.js.
    // JOURNAL-03: and the walks' photos with them, before the walks that list them.
    await deleteAllJournalPhotos(uid);
    const journalEntries = await getDocs(collection(db, "users", uid, "journal"));
    for (const entry of journalEntries.docs) {
      await deleteDoc(entry.ref);
      removedJournalEntries += 1;
    }
    // Drawn-route drafts are kept in the account as well, and go with it.
    const routeDrafts = await getDocs(collection(db, "users", uid, "routeDrafts"));
    for (const draft of routeDrafts.docs) await deleteDoc(draft.ref);
    const outgoingFollows = await getDocs(query(collection(db, "follows"), where("followerUid", "==", uid)));
    const incomingFollows = await getDocs(query(collection(db, "follows"), where("ownerUid", "==", uid)));
    const followRefs = new Map();
    outgoingFollows.docs.concat(incomingFollows.docs).forEach(item => followRefs.set(item.ref.path, item.ref));
    for (const ref of followRefs.values()) await deleteDoc(ref);
    await deleteDoc(doc(db, "publicProfiles", uid));
    removedPublicProfile = true;
    await deleteDoc(doc(db, "users", uid));
    removedProfile = true;
  } catch (e) {
    return {
      ok: false,
      stage: "private-data",
      partial: removedOutcomes > 0 || removedJournalEntries > 0,
      server: { removedOutcomes, removedJournalEntries, removedProfile, removedPublicProfile },
      messageKey: removedOutcomes > 0 || removedJournalEntries > 0
        ? "account.delete.partialPrivateData"
        : "account.delete.privateDataError",
      message: removedOutcomes > 0 || removedJournalEntries > 0
        ? "Some private hike records were removed, but server cleanup did not finish. Your login has not been deleted. Please try again."
        : "Your private server data could not be removed, so your login was not deleted. Please try again.",
    };
  }

  try {
    await deleteUser(currentUser);
  } catch (e) {
    return {
      ok: false,
      stage: "authentication",
      partial: true,
      server: { removedOutcomes, removedJournalEntries, removedProfile, removedPublicProfile },
      messageKey: "account.delete.authenticationError",
      message: "Your private profile was removed, but your login could not be deleted. Log in again and retry account deletion, or contact support.",
    };
  }
  return {
    ok: true,
    server: {
      authenticationDeleted: true,
      profileDeleted: true,
      publicProfileDeleted: removedPublicProfile,
      privateOutcomesDeleted: removedOutcomes,
      retainedForSafetyAndModeration: ["community contributions", "reports", "moderation records"],
    },
  };
}

function contributionResult(state, message, action, messageKey) {
  return {
    ok: state === "eligible",
    state,
    message,
    action: action || null,
    messageKey: messageKey || null,
  };
}

async function getContributionEligibility() {
  if (!currentUser) {
    return contributionResult(
      "signed-out",
      "Log in to contribute.",
      "login",
      "account.contribution.signedOut"
    );
  }

  try {
    await reload(currentUser);
    if (!currentUser.emailVerified) {
      return contributionResult(
        "email-unverified",
        "Verify your email before contributing. Open Account → Settings to resend the verification link.",
        "verify-email",
        "account.contribution.verifyEmail"
      );
    }

    return contributionResult(
      "eligible",
      "Your verified account can submit community contributions for review.",
      null,
      "account.contribution.eligible"
    );
  } catch (error) {
    console.error("Contributor eligibility check failed:", error);
    return contributionResult(
      "unavailable",
      "We could not confirm contribution access. Check your connection and try again.",
      "retry",
      "account.contribution.error"
    );
  }
}

function contributionWriteError(error, fallback) {
  if (String(error && error.code || "").includes("permission-denied")) {
    return {
      ok: false,
      state: "unavailable",
      action: "contact-support",
      message: tx('This account cannot submit community contributions. Contact ORMA if you think this is a mistake.'),
    };
  }
  return { ok: false, message: fallback };
}

function contributionClientId(type) {
  const random = globalThis.crypto && typeof globalThis.crypto.randomUUID === "function"
    ? globalThis.crypto.randomUUID().replace(/-/g, "").slice(0, 20)
    : Math.random().toString(36).slice(2, 14);
  return `${type}-${Date.now().toString(36)}-${random}`.slice(0, 80);
}

function socialEdgeId(targetType, targetId) {
  if (!currentUser) return "";
  return [currentUser.uid, String(targetType || "human"), String(targetId || "")]
    .join("_").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 180);
}

function cleanPublicProfile(input) {
  const source = input || {};
  const dogs = Array.isArray(source.dogs) ? source.dogs.slice(0, 5).map(dog => ({
    id: String(dog && dog.id || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 80),
    name: String(dog && dog.name || "Your dog").trim().slice(0, 40),
    bio: String(dog && dog.bio || "").trim().slice(0, 180),
    photo: String(dog && dog.photo || "").slice(0, 700000),
    public: dog && dog.public === true,
  })).filter(dog => dog.id) : [];
  return {
    displayName: String(source.displayName || "").trim().slice(0, 40),
    bio: String(source.bio || "").trim().slice(0, 240),
    visibility: source.visibility === "private" ? "private" : "public",
    tagPermission: ["everyone", "followers", "none"].includes(source.tagPermission)
      ? source.tagPermission : "followers",
    dogs,
  };
}

async function getPublicProfile(uid) {
  const targetUid = String(uid || currentUser && currentUser.uid || "").slice(0, 128);
  if (!targetUid) return null;
  const snap = await getDoc(doc(db, "publicProfiles", targetUid));
  return snap.exists() ? Object.assign({ uid:targetUid }, snap.data()) : null;
}

async function setPublicProfile(input) {
  if (!currentUser) return { ok:false, message:tx('Log in to create a public profile.') };
  const profile = cleanPublicProfile(input);
  if (!profile.displayName) return { ok:false, message:tx('Add a public display name.') };
  await setDoc(doc(db, "publicProfiles", currentUser.uid), Object.assign({}, profile, {
    uid:currentUser.uid,
    updatedAt:serverTimestamp(),
  }), { merge:true });
  return { ok:true, profile:Object.assign({ uid:currentUser.uid }, profile) };
}

async function getFollowState(targetType, targetId) {
  if (!currentUser) return null;
  const id = socialEdgeId(targetType, targetId);
  if (!id) return null;
  const snap = await getDoc(doc(db, "follows", id));
  return snap.exists() ? Object.assign({ id }, snap.data()) : null;
}

async function followPublicIdentity(ownerUid, targetType, targetId, isPrivate) {
  if (!currentUser) return { ok:false, message:tx('Log in to follow this profile.') };
  if (ownerUid === currentUser.uid) return { ok:false, message:tx('This is your profile.') };
  const id = socialEdgeId(targetType, targetId);
  const record = {
    followerUid:currentUser.uid,
    ownerUid:String(ownerUid || "").slice(0, 128),
    targetType:targetType === "dog" ? "dog" : "human",
    targetId:String(targetId || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 80),
    status:isPrivate ? "pending" : "accepted",
    updatedAt:serverTimestamp(),
  };
  await setDoc(doc(db, "follows", id), Object.assign({}, record, { createdAt:serverTimestamp() }));
  return { ok:true, status:record.status };
}

async function unfollowPublicIdentity(targetType, targetId) {
  if (!currentUser) return { ok:false };
  await deleteDoc(doc(db, "follows", socialEdgeId(targetType, targetId)));
  return { ok:true };
}

async function getFollowRequests() {
  if (!currentUser) return [];
  const snap = await getDocs(query(collection(db, "follows"), where("ownerUid", "==", currentUser.uid)));
  return snap.docs.map(item => Object.assign({ id:item.id }, item.data()))
    .filter(item => item.status === "pending");
}

async function resolveFollowRequest(edgeId, accept) {
  if (!currentUser) return { ok:false };
  const ref = doc(db, "follows", String(edgeId || "").slice(0, 180));
  if (accept) await updateDoc(ref, { status:"accepted", updatedAt:serverTimestamp() });
  else await deleteDoc(ref);
  return { ok:true };
}

function queueOfflineContribution(type, payload, options) {
  if (options && options.skipOfflineQueue) return null;
  const queue = window.DoloPawsOfflineContributions;
  if (!(queue && currentUser && currentUser.emailVerified)) return null;
  const result = queue.enqueue(type, payload, currentUser.uid, {
    id: options && options.queueId,
  });
  return result.ok ? {
    ok: true,
    queued: true,
    queueId: result.record.id,
    message: tx('Saved on this device, waiting to sync when you reconnect.'),
  } : {
    ok: false,
    state: "queue-unavailable",
    message: result.error === "queue-full"
      ? tx('Your offline contribution queue is full. Reconnect before adding more.')
      : tx('This contribution could not be saved on this device.'),
  };
}

async function sendContributionVerificationEmail() {
  if (!currentUser) {
    return { ok: false, messageKey:"account.contribution.loginToVerify", message: "Log in before requesting a verification email." };
  }
  try {
    await reload(currentUser);
    if (currentUser.emailVerified) {
      return { ok: true, alreadyVerified: true, messageKey:"account.contribution.alreadyVerified", message: "Your email is already verified." };
    }
    await sendEmailVerification(currentUser);
    return {
      ok: true,
      messageKey:"account.contribution.verificationSent",
      messageVars:{ email:currentUser.email || tx('your email') },
      message: `Verification link sent to ${currentUser.email || "your email"}.`,
    };
  } catch (error) {
    return { ok: false, code:error.code || "auth/unknown", message: friendlyError(error.code) };
  }
}

window.DoloPawsAuth = {
  get currentUser() { return currentUser; },
  get authResolved() { return authResolved; },
  onChange(fn) { changeListeners.push(fn); if (authResolved) fn(currentUser); },
  // The account's dogs as this page last cached them, or undefined before
  // the first refresh. Prefer it over localStorage, which can be full.
  get profileSummary() { return liveProfileSummary; },
  // Resolves once the signed-in account's summary (every dog, saved count)
  // is cached. Sign-in waits on it before leaving the page: the next page's
  // header paints from that cache, and a navigation used to cancel the read.
  // Never rejects and gives up after timeoutMs, so sign-in cannot hang on it.
  profileSummaryReady(timeoutMs = 4000) {
    if (!currentUser) return Promise.resolve();
    if (profileSummarySync.uid !== currentUser.uid) syncProfileSummary(currentUser);
    const timeout = new Promise(resolve => setTimeout(resolve, timeoutMs));
    // A newer refresh (onAuthStateChanged starting its own) makes the older
    // one stop without writing, so wait for whichever is newest.
    const settled = (async () => {
      let pending;
      do {
        pending = profileSummarySync.promise;
        await pending.catch(() => {});
      } while (pending !== profileSummarySync.promise);
    })();
    return Promise.race([settled, timeout]);
  },
  getFavorites,
  setFavorites,
  getDogProfile,
  setDogProfile,
  getDogProfiles,
  addDogProfile,
  getLastDogProfileError,
  selectDogProfile,
  removeDogProfile,
  getLastMatches,
  setLastMatches,
  getJournalEntries,
  saveJournalEntries,
  deleteJournalEntry,
  getRouteDrafts,
  saveRouteDrafts,
  deleteRouteDraft,
  uploadJournalPhoto,
  getJournalPhoto,
  getJournalPhotoUrl,
  deleteJournalPhoto,
  deleteAccount,
  getContributionEligibility,
  sendContributionVerificationEmail,
  getPublicProfile,
  setPublicProfile,
  getFollowState,
  followPublicIdentity,
  unfollowPublicIdentity,
  getFollowRequests,
  resolveFollowRequest,
  async signUp(email, password, displayName) {
    try {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      // Firebase resolves the credential promise before onAuthStateChanged is
      // guaranteed to have run. Profile handoffs happen immediately after
      // sign-up, so expose the authenticated user synchronously instead of
      // briefly making the first dog save look signed out.
      currentUser = credential.user;
      if (displayName) {
        try {
          await updateProfile(credential.user, { displayName });
        } catch (profileError) {
          console.error("Account name could not be saved:", profileError);
        }
      }
      try {
        await sendEmailVerification(credential.user);
        return { ok: true, verificationSent: true };
      } catch (verificationError) {
        console.error("Verification email could not be sent:", verificationError);
        return { ok: true, verificationSent: false };
      }
    } catch (e) {
      return { ok: false, code: e.code || "auth/unknown", message: friendlyError(e.code) };
    }
  },
  async signIn(email, password) {
    try {
      const credential = await signInWithEmailAndPassword(auth, email, password);
      currentUser = credential.user;
      return { ok: true };
    } catch (e) {
      return { ok: false, code: e.code || "auth/unknown", message: friendlyError(e.code) };
    }
  },
  async signInGoogle() {
    try {
      const credential = await signInWithPopup(auth, googleProvider);
      currentUser = credential.user;
      return { ok: true };
    } catch (e) {
      return { ok: false, code: e.code || "auth/unknown", message: friendlyError(e.code) };
    }
  },
  appleSignInReady: APPLE_SIGNIN_READY,
  async signInApple() {
    try {
      const credential = await signInWithPopup(auth, appleProvider);
      currentUser = credential.user;
      return { ok: true };
    } catch (e) {
      return { ok: false, code: e.code || "auth/unknown", message: friendlyError(e.code) };
    }
  },
  async logOut() {
    await fbSignOut(auth);
  },
  async resetPassword(email) {
    try {
      await sendPasswordResetEmail(auth, email);
      return { ok: true };
    } catch (e) {
      return { ok: false, code: e.code || "auth/unknown", message: friendlyError(e.code) };
    }
  },
  // Sends a confirmation link to the NEW address; the login email only
  // changes once that link is clicked, so a typo can't lock anyone out.
  async updateEmail(newEmail) {
    if (!currentUser) return { ok: false, message: tx('Not logged in.') };
    try {
      await verifyBeforeUpdateEmail(currentUser, newEmail);
      return { ok: true };
    } catch (e) {
      return { ok: false, message: friendlyError(e.code) };
    }
  },
};

// ============================================================
// COMMUNITY v0, anonymous "dogs hiked this week" counter.
// One event per hike start: trail id + server timestamp, nothing else.
// No identity, no location. Subcollection-per-trail layout means the
// weekly count query only needs a single-field index (no composite
// index setup required in the Firebase console).
// ============================================================
async function recordHikeStart(trailId) {
  try {
    await addDoc(collection(db, "hikeEvents", String(trailId).slice(0, 80), "events"), {
      startedAt: serverTimestamp(),
    });
    return true;
  } catch (e) {
    return false; // counter is a nice-to-have, never break hike mode over it
  }
}

async function getWeeklyHikeCount(trailId) {
  try {
    const weekAgo = Timestamp.fromMillis(Date.now() - 7 * 24 * 3600 * 1000);
    const q = query(
      collection(db, "hikeEvents", String(trailId).slice(0, 80), "events"),
      where("startedAt", ">", weekAgo)
    );
    const snap = await getCountFromServer(q); // aggregation: counts server-side
    return snap.data().count;
  } catch (e) {
    return null;
  }
}

// SOCIAL-01 stage 1, anonymous "which dogs walked this" tally.
// One event per PROVEN walk (SOCIAL-02): trail id, server timestamp, the
// dog's coarse FCI group ('g1'..'g10' or 'unknown') and how the walk was
// proven ('gps': a recorded hike that covered the route, the only proof
// since SOCIAL-04 removed the one-tap check-in). No identity, no name, no breed string, no
// location. A later batch job aggregates these into a published static
// file; nothing reads this collection per page view.
async function recordTrailWalk(trailId, group, proof) {
  if (proof !== "gps") return false;
  try {
    await addDoc(collection(db, "trailWalks", String(trailId).slice(0, 80), "walks"), {
      at: serverTimestamp(),
      group: String(group || "unknown").slice(0, 12),
      proof,
    });
    return true;
  } catch (e) {
    return false; // social proof is a nice-to-have, never break a finished hike over it
  }
}

// ============================================================
// COMMUNITY, dog-safety flags, reviews, abuse reports.
// Security is enforced by Firestore rules; these functions just write
// well-formed documents and never break the page on failure.
// ============================================================
async function addFlag(trailId, type, km, text, options) {
  const queuePayload = { trailId, type, km, text };
  const clientId = options && options.queueId || contributionClientId("hazard");
  const eligibility = await getContributionEligibility();
  if (!eligibility.ok) {
    if (eligibility.state === "unavailable") {
      const queued = queueOfflineContribution("hazard", queuePayload, options);
      if (queued) return queued;
    }
    return eligibility;
  }
  try {
    const dog = await getDogProfile();
    const expiry = window.DoloPawsCommunityStates &&
      window.DoloPawsCommunityStates.hazardExpiryDate
      ? window.DoloPawsCommunityStates.hazardExpiryDate(type)
      : new Date(Date.now() + 30 * 24 * 3600 * 1000);
    const flagRef = doc(db, "flags", `${currentUser.uid}_${clientId}`.slice(0, 180));
    try {
      const existing = await getDoc(flagRef);
      if (existing.exists()) return { ok: true, duplicate: true };
    } catch (error) {
      // A missing document cannot satisfy the owner-read rule. Creation below
      // remains independently constrained by the full contributor schema.
      if (!String(error && error.code || "").includes("permission-denied")) throw error;
    }
    await setDoc(flagRef, {
      trailId: String(trailId).slice(0, 80),
      uid: currentUser.uid,
      type,
      km: (typeof km === "number" && isFinite(km)) ? km : null,
      text: String(text || "").slice(0, 300),
      dogContext: dog ? { name: dog.name || null, breed: dog.breed || null } : null,
      status: "pending",
      confirmationSource: "community",
      confirmations: 0,
      disputes: 0,
      expiresAt: Timestamp.fromDate(expiry),
      createdAt: serverTimestamp(),
    });
    return { ok: true };
  } catch (e) {
    console.error("addFlag failed:", e);
    if (!String(e && e.code || "").includes("permission-denied")) {
      const queued = queueOfflineContribution("hazard", queuePayload, {
        ...options,
        queueId: options && options.queueId || clientId,
      });
      if (queued) return queued;
    }
    return contributionWriteError(e, tx('Could not save your report, please try again.'));
  }
}

async function getActiveFlags(trailId) {
  try {
    // Keep the query boundary slightly ahead of the Rules request clock so
    // Firestore can prove every returned document is still unexpired.
    const activeCutoff = Timestamp.fromMillis(Date.now() + 60 * 1000);
    const q = query(collection(db, "flags"),
      where("trailId", "==", String(trailId).slice(0, 80)),
      where("status", "in", ["visible", "reported"]),
      where("expiresAt", ">", activeCutoff));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (e) {
    console.error("getActiveFlags failed:", e);
    return [];
  }
}

// Place dog policies are submitted as evidence and become "ORMA verified"
// A hazard report goes straight to the Hazard Analyst rather than a moderation
// queue. The agent looks for independent corroboration and decides whether the
// warning is published as confirmed, published under an explicit unverified
// label, or not published at all. Nothing a reader submits is shown unreviewed.
const TRAIL_HAZARD_CATEGORIES = [
  "closure", "route-damage", "livestock", "water", "snow-or-ice", "rockfall", "other",
];

// A position the reader placed on the trail. It is optional: a report without
// one is still a report, and refusing it would lose the hazard entirely.
// Only a point that actually sits on this route is accepted, so a stray tap
// cannot put a warning on a stretch nobody reported.
function hazardReportLocation(location) {
  if (!location) return null;
  const lat = Number(location.lat);
  const lng = Number(location.lng);
  const km = Number(location.km);
  if (!isFinite(lat) || !isFinite(lng) || !isFinite(km)) return null;
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180 || km < 0 || km > 1000) return null;
  if (location.onRoute === false) return null;
  return {
    lat: Math.round(lat * 1e6) / 1e6,
    lng: Math.round(lng * 1e6) / 1e6,
    km: Math.round(km * 100) / 100,
  };
}

async function reportTrailHazard(trail, category, description, observedOn, location) {
  const eligibility = await getContributionEligibility();
  if (!eligibility.ok) return eligibility;
  if (!trail || !trail.id || !TRAIL_HAZARD_CATEGORIES.includes(category)) {
    return { ok: false, message: tx('Choose what kind of hazard you saw.') };
  }
  const text = String(description || "").trim();
  if (text.length < 10) {
    return { ok: false, message: tx('Describe what you saw in a sentence or two.') };
  }
  const placed = hazardReportLocation(location);
  const report = withLocation => ({
    trailId: String(trail.id).slice(0, 120),
    trailName: String(trail.name || trail.id).slice(0, 160),
    area: String(trail.area || "").slice(0, 160),
    category,
    description: text.slice(0, 600),
    observedOn: String(observedOn || "").slice(0, 10),
    ...(withLocation ? { location: placed } : {}),
    uid: currentUser.uid,
    status: "pending",
    createdAt: serverTimestamp(),
  });
  try {
    try {
      await addDoc(collection(db, "trailHazardReports"), report(Boolean(placed)));
    } catch (error) {
      // Rules and the static site deploy as separate workflows, so a client that
      // sends a position can briefly meet rules that do not yet admit one. The
      // hazard matters more than the pin: send it again without the position
      // rather than lose the report to a deploy window.
      if (!placed || !String(error && error.code || "").includes("permission-denied")) throw error;
      await addDoc(collection(db, "trailHazardReports"), report(false));
    }
    return { ok: true, message: tx('Thanks, ORMA is checking this against official sources now.') };
  } catch (error) {
    console.error("reportTrailHazard failed:", error);
    return contributionWriteError(error, tx('Could not send your report, please try again.'));
  }
}

// A walker's correction to the page itself -- the start, the signs, the
// directions or the dog rules (owner's option B, 9 Dec 2026). Private: only
// the author and moderators can read it, and nothing on the page changes until
// a moderator has checked it and the walk's data is updated.
const TRAIL_CORRECTION_TOPICS = ["start", "signs", "route", "rules", "other"];
async function reportTrailCorrection(trail, topic, description) {
  const eligibility = await getContributionEligibility();
  if (!eligibility.ok) return eligibility;
  if (!trail || !trail.id || !TRAIL_CORRECTION_TOPICS.includes(topic)) {
    return { ok: false, message: tx('Choose what isn’t right.') };
  }
  const text = String(description || "").trim();
  if (text.length < 10) {
    return { ok: false, message: tx('Describe what you saw in a sentence or two.') };
  }
  try {
    await addDoc(collection(db, "trailCorrections"), {
      trailId: String(trail.id).slice(0, 120),
      trailName: String(trail.name || trail.id).slice(0, 160),
      topic,
      text: text.slice(0, 600),
      uid: currentUser.uid,
      status: "pending",
      createdAt: serverTimestamp(),
    });
    return { ok: true, message: tx('Thank you. We check every note before changing the page.') };
  } catch (error) {
    console.error("reportTrailCorrection failed:", error);
    return contributionWriteError(error, tx('Could not send your note, please try again.'));
  }
}

// only after an operator moves the record to the visible state.
async function submitPlaceDogFriendliness(place, policy, evidence, note) {
  const eligibility = await getContributionEligibility();
  if (!eligibility.ok) return eligibility;
  const allowedPolicies = ["welcome", "leashed", "not-allowed"];
  const allowedEvidence = ["visited", "staff-confirmed", "posted-sign"];
  if (!place || !place.id || !allowedPolicies.includes(policy) || !allowedEvidence.includes(evidence)) {
    return { ok: false, message: tx('Choose a dog policy and how you verified it.') };
  }
  try {
    const coordinates = Array.isArray(place.coordinates) ? place.coordinates : [];
    await addDoc(collection(db, "placeDogReports"), {
      placeId: String(place.id).slice(0, 120),
      placeName: String(place.name || "Unnamed place").slice(0, 120),
      placeType: String(place.type || "place").slice(0, 40),
      coordinates: {
        lng: Number(coordinates[0]),
        lat: Number(coordinates[1]),
      },
      uid: currentUser.uid,
      policy,
      evidence,
      note: String(note || "").trim().slice(0, 300),
      status: "pending",
      createdAt: serverTimestamp(),
    });
    return { ok: true, message: tx('Thanks, your report is awaiting ORMA review.') };
  } catch (error) {
    console.error("submitPlaceDogFriendliness failed:", error);
    return contributionWriteError(error, tx('Could not send your report, please try again.'));
  }
}

async function getVerifiedPlaceDogFriendliness(placeId) {
  if (!placeId) return null;
  try {
    const snapshot = await getDocs(query(
      collection(db, "placeDogReports"),
      where("placeId", "==", String(placeId).slice(0, 120)),
      where("status", "in", ["visible", "reported"])
    ));
    const records = snapshot.docs.map(item => ({ id: item.id, ...item.data() }));
    records.sort((a, b) => {
      const aMs = a.moderatedAt && a.moderatedAt.toMillis ? a.moderatedAt.toMillis() : 0;
      const bMs = b.moderatedAt && b.moderatedAt.toMillis ? b.moderatedAt.toMillis() : 0;
      return bMs - aMs;
    });
    return records[0] || null;
  } catch (error) {
    console.error("getVerifiedPlaceDogFriendliness failed:", error);
    return null;
  }
}

// Active hazard flags across the user's saved trails, for the notification
// centre. One indexed query per trail (Firestore allows a single `in`
// clause per query, and trailId+status already need one each), capped so a
// large saved list cannot fan out into unbounded reads.
async function getActiveFlagsForTrails(trailIds) {
  const ids = (Array.isArray(trailIds) ? trailIds : []).slice(0, 25);
  const results = await Promise.all(ids.map(id =>
    getActiveFlags(id).then(flags => flags.map(f => ({ ...f, trailId: id })))
  ));
  return results.flat();
}

// Broadcast notices are public content; no signed-in user required.
async function getSiteNotices() {
  try {
    const q = query(collection(db, "siteNotices"),
      orderBy("createdAt", "desc"), limit(10));
    const snap = await getDocs(q);
    const now = Date.now();
    return snap.docs
      .map(d => ({ id: d.id, ...d.data() }))
      .filter(n => !n.expiresAt || (n.expiresAt.toMillis && n.expiresAt.toMillis() > now));
  } catch (e) {
    console.error("getSiteNotices failed:", e);
    return [];
  }
}

async function respondToHazard(flagId, stance) {
  const eligibility = await getContributionEligibility();
  if (!eligibility.ok) return eligibility;
  if (!["confirm", "dispute"].includes(stance)) {
    return { ok: false, message: tx('Choose confirm or dispute.') };
  }
  const safeId = String(flagId || "").slice(0, 100);
  if (!safeId) return { ok: false, message: tx('This hazard report is unavailable.') };
  try {
    const batch = writeBatch(db);
    batch.set(doc(db, "flags", safeId, "responses", currentUser.uid), {
      flagId: safeId,
      uid: currentUser.uid,
      stance,
      createdAt: serverTimestamp(),
    });
    batch.update(doc(db, "flags", safeId), {
      [stance === "confirm" ? "confirmations" : "disputes"]: increment(1),
      lastCommunityResponseAt: serverTimestamp(),
    });
    await batch.commit();
    return { ok: true };
  } catch (e) {
    console.error("respondToHazard failed:", e);
    return contributionWriteError(
      e,
      tx('Your response could not be saved. You may already have responded to this report.')
    );
  }
}

async function deleteFlag(flagId) {
  if (!currentUser) return false;
  try { await deleteDoc(doc(db, "flags", flagId)); return true; }
  catch (e) { return false; }
}

async function setReview(trailId, rating, text, hikedOn, options) {
  const queuePayload = { trailId, rating, text, hikedOn };
  const eligibility = await getContributionEligibility();
  if (!eligibility.ok) {
    if (eligibility.state === "unavailable") {
      const queued = queueOfflineContribution("review", queuePayload, options);
      if (queued) return queued;
    }
    return eligibility;
  }
  try {
    const dog = await getDogProfile();
    const id = `${String(trailId).slice(0, 80)}_${currentUser.uid}`;
    const reviewRef = doc(db, "reviews", id);
    let existing = null;
    try {
      existing = await getDoc(reviewRef);
    } catch (error) {
      // Firestore cannot authorize an owner read for a document that does not
      // exist yet because there is no stored uid to compare. Treat that
      // permission denial as the first-review path; the create rule below
      // still independently validates identity, eligibility, and document ID.
      if (!String(error && error.code || "").includes("permission-denied")) {
        throw error;
      }
    }
    await setDoc(reviewRef, {
      trailId: String(trailId).slice(0, 80),
      uid: currentUser.uid,
      rating: Math.max(1, Math.min(5, Math.round(rating))),
      text: String(text || "").slice(0, 1000),
      dogContext: dog ? { name: dog.name || null, breed: dog.breed || null } : null,
      hikedOn: hikedOn || null,
      status: "pending",
      createdAt: existing && existing.exists() && existing.data().createdAt
        ? existing.data().createdAt : serverTimestamp(),
    });
    return { ok: true };
  } catch (e) {
    console.error("setReview failed:", e);
    if (!String(e && e.code || "").includes("permission-denied")) {
      const queued = queueOfflineContribution("review", queuePayload, options);
      if (queued) return queued;
    }
    return contributionWriteError(e, tx('Could not save your review, please try again.'));
  }
}

async function getReviews(trailId) {
  try {
    const q = query(collection(db, "reviews"),
      where("trailId", "==", String(trailId).slice(0, 80)),
      where("status", "in", ["visible", "reported"]));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (e) {
    return [];
  }
}

async function deleteMyReview(trailId) {
  if (!currentUser) return false;
  try {
    await deleteDoc(doc(db, "reviews", `${String(trailId).slice(0, 80)}_${currentUser.uid}`));
    return true;
  } catch (e) { return false; }
}

async function addTrailPhoto(trailId, image, caption, options) {
  const queuePayload = { trailId, image, caption };
  const clientId = options && options.queueId || contributionClientId("photo");
  const eligibility = await getContributionEligibility();
  if (!eligibility.ok) {
    if (eligibility.state === "unavailable") {
      const queued = queueOfflineContribution("photo", queuePayload, options);
      if (queued) return queued;
    }
    return eligibility;
  }
  const imageData = String(image || '');
  if (!imageData.startsWith('data:image/') || imageData.length > 700000) {
    return { ok: false, message: tx('This photo is too large, please try another image.') };
  }
  try {
    const dog = await getDogProfile();
    const photoRef = doc(db, "trailPhotos", `${currentUser.uid}_${clientId}`.slice(0, 180));
    try {
      const existing = await getDoc(photoRef);
      if (existing.exists()) return { ok: true, duplicate: true };
    } catch (error) {
      if (!String(error && error.code || "").includes("permission-denied")) throw error;
    }
    await setDoc(photoRef, {
      trailId: String(trailId).slice(0, 80),
      uid: currentUser.uid,
      image: imageData,
      caption: String(caption || '').slice(0, 240),
      dogContext: dog ? { name: dog.name || null } : null,
      status: "pending",
      createdAt: serverTimestamp(),
    });
    return { ok: true };
  } catch (e) {
    console.error("addTrailPhoto failed:", e);
    if (!String(e && e.code || "").includes("permission-denied")) {
      const queued = queueOfflineContribution("photo", queuePayload, {
        ...options,
        queueId: options && options.queueId || clientId,
      });
      if (queued) return queued;
    }
    return contributionWriteError(e, tx('Could not add this photo, please try again.'));
  }
}

async function getTrailPhotos(trailId) {
  try {
    const q = query(collection(db, "trailPhotos"),
      where("trailId", "==", String(trailId).slice(0, 80)),
      where("status", "in", ["visible", "reported"]));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  } catch (e) {
    return [];
  }
}

async function reportContent(targetType, targetId, reason) {
  if (!currentUser) return false;
  try {
    await addDoc(collection(db, "reports"), {
      targetType: String(targetType).slice(0, 20),
      targetId: String(targetId).slice(0, 100),
      uid: currentUser.uid,
      reason: String(reason || "").slice(0, 200),
      status: "open",
      createdAt: serverTimestamp(),
    });
    return true;
  } catch (e) { return false; }
}

window.DoloPawsCommunity = {
  recordHikeStart, getWeeklyHikeCount, recordTrailWalk,
  addFlag, getActiveFlags, respondToHazard, deleteFlag,
  submitPlaceDogFriendliness, getVerifiedPlaceDogFriendliness,
  reportTrailHazard, TRAIL_HAZARD_CATEGORIES,
  reportTrailCorrection, TRAIL_CORRECTION_TOPICS,
  getActiveFlagsForTrails, getSiteNotices,
  getNotifSeen, setNotifSeen,
  setReview, getReviews, deleteMyReview,
  addTrailPhoto, getTrailPhotos,
  reportContent,
};

window.DoloPawsPrivateOutcomes = {
  saveOutcome: saveHikeOutcome,
};

window.DoloPawsAuthReady = true;
window.dispatchEvent(new CustomEvent('dolopaws-auth-ready'));
