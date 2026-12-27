/** @jest-environment node */

const fs = require('fs');
const path = require('path');
const {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
} = require('@firebase/rules-unit-testing');
const {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setLogLevel,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} = require('firebase/firestore');

const PROJECT_ID = 'demo-dolopaws';
const rules = fs.readFileSync(path.join(__dirname, 'firestore.rules'), 'utf8');
let testEnv;
setLogLevel('error');

const ordinaryDb = uid =>
  testEnv.authenticatedContext(uid, { email_verified: false }).firestore();
const contributorDb = uid =>
  testEnv.authenticatedContext(uid, {
    email_verified: true,
  }).firestore();
const unverifiedContributorDb = uid =>
  testEnv.authenticatedContext(uid, {
    email_verified: false,
    contributor: true,
  }).firestore();
const blockedContributorDb = uid =>
  testEnv.authenticatedContext(uid, {
    email_verified: true,
  }).firestore();
const moderatorDb = uid =>
  testEnv.authenticatedContext(uid, {
    email_verified: true,
    moderator: true,
  }).firestore();

async function seed(entries){
  await testEnv.withSecurityRulesDisabled(async context => {
    const db = context.firestore();
    for(const [documentPath, data] of entries){
      await setDoc(doc(db, documentPath), data);
    }
  });
}

function validFlag(uid, overrides = {}){
  return {
    trailId: 'lago-carezza',
    uid,
    type: 'water-dry',
    km: 0.7,
    text: 'The mapped fountain was dry.',
    dogContext: null,
    status: 'pending',
    confirmationSource: 'community',
    confirmations: 0,
    disputes: 0,
    expiresAt: Timestamp.fromMillis(Date.now() + 6 * 24 * 3600 * 1000),
    createdAt: serverTimestamp(),
    ...overrides,
  };
}

function validReview(uid, overrides = {}){
  return {
    trailId: 'lago-carezza',
    uid,
    rating: 4,
    text: 'A useful recent review.',
    dogContext: null,
    hikedOn: null,
    status: 'pending',
    createdAt: serverTimestamp(),
    ...overrides,
  };
}

function validPhoto(uid, overrides = {}){
  return {
    trailId: 'lago-carezza',
    uid,
    image: 'data:image/jpeg;base64,YQ==',
    caption: 'Trail conditions today.',
    dogContext: null,
    status: 'pending',
    createdAt: serverTimestamp(),
    ...overrides,
  };
}

function validOutcome(overrides = {}){
  return {
    schemaVersion: 2,
    outcomeId: 'outcome:completion:session-1',
    completionId: 'completion:session-1',
    trailId: 'lago-carezza',
    response: 'appropriate',
    waterAccuracy: 'accurate',
    hazards: ['surface'],
    // Community observations. Every one is optional, so the canonical fixture
    // carries a mix of answered and unanswered to prove the rule accepts both.
    offLeadObserved: 'some_off_lead',
    livestockEncountered: 'seen_at_distance',
    crowding: 'busy',
    dogEnjoyment: null,
    reactiveDogFit: null,
    missingRestriction: null,
    recordedHikePresent: true,
    offlinePackageUsed: true,
    createdAt: serverTimestamp(),
    ...overrides,
  };
}

// Built by the code that writes the real document, so the rule is tested
// against what the client actually sends rather than a copy that can go stale.
const journalStore = require('./journal-store.js');
const walkRecorder = require('./walk-recorder.js');

function recordedWalkEntry(){
  const r = walkRecorder.createRecorder();
  r.start(1770000000000);
  for(let i = 0; i < 8; i++){
    r.addFix({ lat:46.5 + i * 0.0002, lng:11.6, accuracy:10, timestamp:1770000000000 + i * 2000 });
  }
  // A stretch the phone could not follow, so the stored track carries a break.
  r.addFix({ lat:46.52, lng:11.62, accuracy:10, timestamp:1770000000000 + 13 * 60e3 });
  return walkRecorder.buildJournalEntry(r.finish(1770000000000 + 20 * 60e3), {
    now: 1770000000000 + 20 * 60e3,
    id: 'w1770000000000-aa11bb',
  });
}

function validJournalEntry(overrides = {}){
  return {
    ...journalStore.toRemote(recordedWalkEntry(), { now: 1770000000000 }),
    ...overrides,
  };
}

// A drawn-route draft, built by the code that writes the real document.
const routeDrafts = require('./route-drafts.js');

function validRouteDraft(overrides = {}){
  return {
    ...routeDrafts.toRemote({
      id:'loop-1770000000000', name:'Draft loop · 1.2 km', shape:'loop', distanceM:1234, ascentM:80,
      createdAt:'2026-12-01T10:00:00.000Z', updatedAt:'2026-12-01T10:00:00.000Z', changedAt:1770000000000,
      graphUrl:'data/graphs/eggental.json', coverageId:'eggental', source:'openstreetmap',
      basedOn:{ id:'lago-carezza', name:'Lago di Carezza' }, onLineShare:0.75,
      heights:[1500, 1510, 1520, 1500],
      points:[{ lat:46.5, lng:11.6 }, { lat:46.51, lng:11.61 }, { lat:46.5, lng:11.62 }],
      path:[[46.5, 11.6], [46.51, 11.61], [46.5, 11.62], [46.5, 11.6]],
    }),
    ...overrides,
  };
}

function validModerationAudit(overrides = {}){
  return {
    contentType: 'review',
    contentId: 'lago-carezza_author-1',
    targetId: 'lago-carezza',
    trailId: 'lago-carezza',
    authorUid: 'author-1',
    fromStatus: 'pending',
    toStatus: 'visible',
    moderatorUid: 'moderator-1',
    reason: 'Meets the community guidelines.',
    createdAt: serverTimestamp(),
    ...overrides,
  };
}

beforeAll(async () => {
  const [host, rawPort] = (process.env.FIRESTORE_EMULATOR_HOST || '127.0.0.1:8080').split(':');
  testEnv = await initializeTestEnvironment({
    projectId: PROJECT_ID,
    firestore: {
      rules,
      host,
      port: Number(rawPort),
    },
  });
});

beforeEach(async () => {
  await testEnv.clearFirestore();
});

afterAll(async () => {
  if(testEnv) await testEnv.cleanup();
});

describe('private user documents', () => {
  test('owner access succeeds while guests, other users, and collection listing fail', async () => {
    const owner = ordinaryDb('owner-1');
    const other = ordinaryDb('other-1');
    const guest = testEnv.unauthenticatedContext().firestore();
    const userRef = doc(owner, 'users/owner-1');

    await assertSucceeds(setDoc(userRef, {
      favorites: { 'lago-carezza': true },
      dog: { name: 'Luna', fitness: 'moderate' },
      lastMatches: ['lago-carezza'],
    }));
    await assertSucceeds(getDoc(userRef));
    await assertFails(getDoc(doc(other, 'users/owner-1')));
    await assertFails(getDoc(doc(guest, 'users/owner-1')));
    await assertFails(getDocs(collection(owner, 'users')));
    await assertFails(updateDoc(doc(other, 'users/owner-1'), {
      lastMatches: ['other-trail'],
    }));
    await assertFails(deleteDoc(doc(other, 'users/owner-1')));
    await assertSucceeds(deleteDoc(userRef));
  });

  test('clients cannot self-assign roles or exceed private document caps', async () => {
    const owner = ordinaryDb('owner-1');
    const tooManyFavorites = Object.fromEntries(
      Array.from({ length: 251 }, (_, index) => [`trail-${index}`, true])
    );

    await assertFails(setDoc(doc(owner, 'users/owner-1'), {
      contributor: true,
    }));
    await assertFails(setDoc(doc(owner, 'users/owner-1'), {
      favorites: tooManyFavorites,
    }));
    // Per-field length checks were traded for Firestore's 1,000-expression
    // rule budget (multi-dog writes ran validDog up to six times). The
    // surviving contract: contact maps accept only known keys, and enum
    // fields accept only known values.
    await assertFails(setDoc(doc(owner, 'users/owner-1'), {
      dog: { name: 'Luna', owner: { nickname: 'unknown-key' } },
    }));
    await assertFails(setDoc(doc(owner, 'users/owner-1'), {
      dog: { name: 'Luna', fitness: 'extreme' },
    }));
    await assertFails(setDoc(doc(owner, 'users/owner-1'), {
      dogs: Array.from({ length: 6 }, (_, index) => ({ name: `Dog ${index + 1}` })),
    }));
    await assertSucceeds(setDoc(doc(owner, 'users/owner-1'), {
      dog: { name: 'Legacy dog', medical: 'Legacy private profile field' },
      dogs: [{ name: 'Legacy dog', medical: 'Legacy private profile field' }],
      activeDogId: 'legacy-dog-1',
    }));
  });

  test('an owner can append and activate a second dog profile', async () => {
    const owner = ordinaryDb('owner-1');
    const userRef = doc(owner, 'users/owner-1');
    const firstDog = {
      id:'luna-1', name:'Luna', breed:'Border Collie', fitness:'moderate',
      ageBand:'3-4', weightBand:'15-20', conditions:[], healthNotes:'',
    };
    const secondDog = {
      id:'eddie-2', name:'Eddie', breed:'Podenco Andaluz', fitness:'high',
      ageBand:'5-6', weightBand:'10-15', conditions:[], healthNotes:'',
    };

    await assertSucceeds(setDoc(userRef, {
      dog:firstDog, dogs:[firstDog], activeDogId:firstDog.id,
    }));
    await assertSucceeds(setDoc(userRef, {
      dog:secondDog, dogs:[firstDog, secondDog], activeDogId:secondDog.id,
    }));
    const saved = (await getDoc(userRef)).data();
    expect(saved.dogs).toHaveLength(2);
    expect(saved.activeDogId).toBe('eddie-2');
    expect(saved.dog.breed).toBe('Podenco Andaluz');
  });
});

describe('anonymous hike counter', () => {
  test('accepts only a server timestamp and exposes no identity or location fields', async () => {
    const guest = testEnv.unauthenticatedContext().firestore();
    const eventRef = doc(guest, 'hikeEvents/lago-carezza/events/event-1');

    await assertSucceeds(setDoc(eventRef, { startedAt: serverTimestamp() }));
    await assertSucceeds(getDoc(eventRef));
    await assertFails(setDoc(
      doc(guest, 'hikeEvents/lago-carezza/events/event-2'),
      { startedAt: serverTimestamp(), uid: 'spoofed' }
    ));
    await assertFails(setDoc(
      doc(guest, 'hikeEvents/lago-carezza/events/event-3'),
      { startedAt: serverTimestamp(), latitude: 46.4, longitude: 11.5 }
    ));
    await assertFails(updateDoc(eventRef, { startedAt: serverTimestamp() }));
    await assertSucceeds(deleteDoc(
      doc(moderatorDb('moderator-1'), 'hikeEvents/lago-carezza/events/event-1')
    ));
  });

  test('supports the public weekly count query shape', async () => {
    await seed([
      ['hikeEvents/lago-carezza/events/event-1', { startedAt: Timestamp.now() }],
    ]);
    const guest = testEnv.unauthenticatedContext().firestore();
    await assertSucceeds(getDocs(query(
      collection(guest, 'hikeEvents/lago-carezza/events'),
      where('startedAt', '>', Timestamp.fromMillis(Date.now() - 604800000))
    )));
  });
});

describe('drawn-route drafts belong to their account', () => {
  const path = 'users/owner-1/routeDrafts/loop-1770000000000';

  test('only the owner may read, write, list and remove their drafts', async () => {
    const owner = ordinaryDb('owner-1');
    const other = ordinaryDb('other-1');
    const guest = testEnv.unauthenticatedContext().firestore();
    const ref = doc(owner, path);

    await assertSucceeds(setDoc(ref, validRouteDraft()));
    await assertSucceeds(getDoc(ref));
    await assertSucceeds(getDocs(collection(owner, 'users/owner-1/routeDrafts')));
    // A rename on another device replaces the account's copy.
    await assertSucceeds(setDoc(ref, validRouteDraft({ name:'Evening loop', changedAt:1770000005000 })));
    // A draft drawn freehand has no walk behind it, no climb and no heights.
    await assertSucceeds(setDoc(ref, validRouteDraft({
      basedOnId:null, basedOnName:'', onLineShare:null, ascentM:null, heights:'',
    })));

    await assertFails(getDoc(doc(other, path)));
    await assertFails(getDocs(collection(other, 'users/owner-1/routeDrafts')));
    await assertFails(getDoc(doc(guest, path)));
    await assertFails(getDocs(collection(guest, 'users/owner-1/routeDrafts')));
    await assertFails(setDoc(doc(other, path), validRouteDraft()));
    await assertFails(setDoc(doc(guest, path), validRouteDraft()));
    await assertFails(deleteDoc(doc(other, path)));
    await assertSucceeds(deleteDoc(ref));
  });

  test('rejects a spoofed id, an unbounded line, a stray field and a wrong shape', async () => {
    const owner = ordinaryDb('owner-1');
    const base = 'users/owner-1/routeDrafts';

    await assertFails(setDoc(doc(owner, `${base}/someone-elses-id`), validRouteDraft()));
    await assertFails(setDoc(doc(owner, path), validRouteDraft({ path:'4'.repeat(400001) })));
    await assertFails(setDoc(doc(owner, path), validRouteDraft({ path:'' })));
    await assertFails(setDoc(doc(owner, path), validRouteDraft({ path:[[46.5, 11.6]].map(String) })));
    await assertFails(setDoc(doc(owner, path), validRouteDraft({ heights:'1'.repeat(150001) })));
    await assertFails(setDoc(doc(owner, path), validRouteDraft({ points:'1'.repeat(2001) })));
    await assertFails(setDoc(doc(owner, path), validRouteDraft({ name:'x'.repeat(121) })));
    await assertFails(setDoc(doc(owner, path), validRouteDraft({ homeAddress:'Via Roma 1' })));
    await assertFails(setDoc(doc(owner, path), validRouteDraft({ shape:'figure-of-eight' })));
    await assertFails(setDoc(doc(owner, path), validRouteDraft({ distanceM:-1 })));
    await assertFails(setDoc(doc(owner, path), validRouteDraft({ onLineShare:2 })));
    await assertFails(setDoc(doc(owner, path), validRouteDraft({ schemaVersion:2 })));
    await assertFails(setDoc(doc(owner, path), validRouteDraft({ changedAt:'yesterday' })));
    const { changedAt, ...missing } = validRouteDraft();
    await assertFails(setDoc(doc(owner, path), missing));
  });
});

describe('the walk journal belongs to its account', () => {
  const path = 'users/owner-1/journal/w1770000000000-aa11bb';

  test('only the owner may read, write, list and remove their walks', async () => {
    const owner = ordinaryDb('owner-1');
    const other = ordinaryDb('other-1');
    const guest = testEnv.unauthenticatedContext().firestore();
    const ref = doc(owner, path);

    await assertSucceeds(setDoc(ref, validJournalEntry()));
    await assertSucceeds(getDoc(ref));
    await assertSucceeds(getDocs(collection(owner, 'users/owner-1/journal')));
    // An edit on another phone replaces the account's copy.
    await assertSucceeds(setDoc(ref, validJournalEntry({ note:'Muddy by the lake.' })));

    await assertFails(getDoc(doc(other, path)));
    await assertFails(getDocs(collection(other, 'users/owner-1/journal')));
    await assertFails(getDoc(doc(guest, path)));
    await assertFails(setDoc(doc(other, path), validJournalEntry()));
    await assertFails(deleteDoc(doc(other, path)));
    await assertSucceeds(deleteDoc(ref));
  });

  test('rejects a spoofed id, an unbounded track, a stray field and a fake photo', async () => {
    const owner = ordinaryDb('owner-1');
    const base = 'users/owner-1/journal';

    await assertFails(setDoc(doc(owner, `${base}/someone-elses-id`), validJournalEntry()));
    await assertFails(setDoc(doc(owner, path), validJournalEntry({ track:'4'.repeat(60001) })));
    await assertFails(setDoc(doc(owner, path), validJournalEntry({ homeAddress:'Via Roma 1' })));
    await assertFails(setDoc(doc(owner, path), validJournalEntry({ photo:'https://example.com/dog.jpg' })));
    await assertFails(setDoc(doc(owner, path), validJournalEntry({ rating:9 })));
    await assertFails(setDoc(doc(owner, path), validJournalEntry({ schemaVersion:2 })));
    // Who came along: accepted when bounded, refused when not a string or too long.
    await assertSucceeds(setDoc(doc(owner, path), validJournalEntry({ walkedWith:'Teo\nMarco' })));
    await assertFails(setDoc(doc(owner, path), validJournalEntry({ walkedWith:['Teo'] })));
    await assertFails(setDoc(doc(owner, path), validJournalEntry({ walkedWith:'x'.repeat(401) })));
  });

  test('a walk may carry a passport proof mark, gps or gpx, and nothing else', async () => {
    const owner = ordinaryDb('owner-1');
    await assertSucceeds(setDoc(doc(owner, path), validJournalEntry({ proof:'gps' })));
    await assertSucceeds(setDoc(doc(owner, path), validJournalEntry({ proof:'gpx' })));
    await assertFails(setDoc(doc(owner, path), validJournalEntry({ proof:'claimed' })));
    await assertFails(setDoc(doc(owner, path), validJournalEntry({ proof:true })));
  });

  test('a walk lists up to six stored photos by id, and nothing else', async () => {
    const owner = ordinaryDb('owner-1');
    const photos = require('./journal-photos.js');
    const ids = Array.from({ length:7 }, () => photos.newPhotoId(1770000000000));
    // What the client sends, built by the client's own code.
    const withPhotos = journalStore.toRemote({ ...recordedWalkEntry(), photoIds:ids.slice(0, 6) }, { now:1770000000000 });
    expect(withPhotos.photoIds).toHaveLength(6);
    await assertSucceeds(setDoc(doc(owner, path), withPhotos));
    // An older walk with its inline photo still saves beside stored ones.
    await assertSucceeds(setDoc(doc(owner, path), validJournalEntry({
      photo:'data:image/jpeg;base64,AAAA', photoIds:ids.slice(0, 5),
    })));

    await assertFails(setDoc(doc(owner, path), validJournalEntry({ photoIds:ids })));
    await assertFails(setDoc(doc(owner, path), validJournalEntry({ photoIds:'p000000aa' })));
    await assertFails(setDoc(doc(owner, path), validJournalEntry({ photoIds:['../../other/p000000aa'] })));
    await assertFails(setDoc(doc(owner, path), validJournalEntry({ photoIds:[ids[0], 'https://example.com/dog.jpg'] })));
    await assertFails(setDoc(doc(owner, path), validJournalEntry({ photoIds:[ids[0], ids[1], ids[2], ids[3], ids[4], 42] })));
  });
});

describe('private post-hike outcomes', () => {
  test('owner can create, read, list, and delete but cannot rewrite an outcome', async () => {
    const owner = ordinaryDb('owner-1');
    const other = ordinaryDb('other-1');
    const guest = testEnv.unauthenticatedContext().firestore();
    const path = 'users/owner-1/outcomes/outcome:completion:session-1';
    const ref = doc(owner, path);

    await assertSucceeds(setDoc(ref, validOutcome()));
    await assertSucceeds(getDoc(ref));
    await assertSucceeds(getDocs(collection(owner, 'users/owner-1/outcomes')));
    await assertFails(getDoc(doc(other, path)));
    await assertFails(getDoc(doc(guest, path)));
    await assertFails(updateDoc(ref, { response:'not_appropriate' }));
    // The observation vocabularies are bounded server-side, not just in the
    // client, so a stale or hand-rolled write cannot store a value the
    // aggregation would later misread.
    await assertFails(setDoc(doc(owner, 'users/owner-1/outcomes/outcome:bad-crowding'),
      validOutcome({ outcomeId:'outcome:bad-crowding', crowding:'heaving' })));
    await assertFails(setDoc(doc(owner, 'users/owner-1/outcomes/outcome:bad-restriction'),
      validOutcome({ outcomeId:'outcome:bad-restriction', missingRestriction:'yes' })));
    await assertFails(deleteDoc(doc(other, path)));
    await assertSucceeds(deleteDoc(ref));
  });

  test('rejects spoofed IDs, free text, invalid enums, and extra location data', async () => {
    const owner = ordinaryDb('owner-1');
    const collectionPath = 'users/owner-1/outcomes';
    await assertFails(setDoc(
      doc(owner, `${collectionPath}/wrong-id`),
      validOutcome()
    ));
    await assertFails(setDoc(
      doc(owner, `${collectionPath}/outcome:completion:session-2`),
      validOutcome({
        outcomeId:'outcome:completion:session-2',
        completionId:'completion:session-2',
        note:'Free text must remain outside structured outcomes.',
      })
    ));
    await assertFails(setDoc(
      doc(owner, `${collectionPath}/outcome:completion:session-3`),
      validOutcome({
        outcomeId:'outcome:completion:session-3',
        completionId:'completion:session-3',
        response:'five_stars',
      })
    ));
    await assertFails(setDoc(
      doc(owner, `${collectionPath}/outcome:completion:session-4`),
      validOutcome({
        outcomeId:'outcome:completion:session-4',
        completionId:'completion:session-4',
        latitude:46.4,
      })
    ));
  });
});

describe('hazard flags', () => {
  test('only verified, unblocked accounts submit and authors cannot self-publish', async () => {
    const ordinary = ordinaryDb('ordinary-1');
    const author = contributorDb('author-1');
    const other = contributorDb('other-1');
    const unverified = unverifiedContributorDb('unverified-1');
    const blocked = blockedContributorDb('blocked-1');
    const flagRef = doc(author, 'flags/flag-1');

    await seed([['contributionBlocks/blocked-1', { reason: 'operator block' }]]);
    await assertFails(setDoc(doc(ordinary, 'flags/ordinary-flag'), validFlag('ordinary-1')));
    await assertFails(setDoc(
      doc(unverified, 'flags/unverified-flag'),
      validFlag('unverified-1')
    ));
    await assertFails(setDoc(
      doc(blocked, 'flags/blocked-flag'),
      validFlag('blocked-1')
    ));
    await assertSucceeds(setDoc(flagRef, validFlag('author-1')));
    await assertFails(setDoc(doc(author, 'flags/spoofed-flag'), validFlag('other-1')));
    await assertSucceeds(getDoc(flagRef));
    await assertFails(getDoc(doc(other, 'flags/flag-1')));
    await assertSucceeds(updateDoc(flagRef, { text: 'Updated field observation.' }));
    await assertFails(updateDoc(flagRef, { status: 'hidden' }));
    await assertFails(updateDoc(doc(other, 'flags/flag-1'), { text: 'Hijacked.' }));
    await assertFails(deleteDoc(doc(other, 'flags/flag-1')));
    await assertSucceeds(deleteDoc(flagRef));
  });

  test('rejects malformed content and exposes only visible or reported hazards', async () => {
    const author = contributorDb('author-1');
    await assertFails(setDoc(
      doc(author, 'flags/bad-type'),
      validFlag('author-1', { type: 'verified-safe' })
    ));
    await assertFails(setDoc(
      doc(author, 'flags/too-long'),
      validFlag('author-1', { text: 'x'.repeat(301) })
    ));
    await seed([
      ['flags/visible-flag', {
        ...validFlag('author-1', { status: 'visible' }),
        createdAt: Timestamp.now(),
      }],
      ['flags/reported-flag', {
        ...validFlag('author-1', { status: 'reported' }),
        createdAt: Timestamp.now(),
      }],
      ['flags/pending-flag', {
        ...validFlag('author-1'),
        createdAt: Timestamp.now(),
      }],
      ['flags/hidden-flag', {
        ...validFlag('author-1', { status: 'hidden' }),
        createdAt: Timestamp.now(),
      }],
      ['flags/expired-flag', {
        ...validFlag('author-1', {
          status: 'visible',
          expiresAt: Timestamp.fromMillis(Date.now() - 3600 * 1000),
        }),
        createdAt: Timestamp.now(),
      }],
    ]);
    const guest = testEnv.unauthenticatedContext().firestore();
    await assertSucceeds(getDoc(doc(guest, 'flags/visible-flag')));
    await assertSucceeds(getDoc(doc(guest, 'flags/reported-flag')));
    await assertFails(getDoc(doc(guest, 'flags/pending-flag')));
    await assertFails(getDoc(doc(guest, 'flags/hidden-flag')));
    await assertFails(getDoc(doc(guest, 'flags/expired-flag')));
    await assertSucceeds(getDocs(query(
      collection(guest, 'flags'),
      where('trailId', '==', 'lago-carezza'),
      where('status', 'in', ['visible', 'reported']),
      where('expiresAt', '>', Timestamp.fromMillis(Date.now() + 60 * 1000))
    )));
    await assertFails(getDocs(collection(guest, 'flags')));
  });

  test('moderators can change only state and moderation metadata', async () => {
    await seed([['flags/flag-1', {
      ...validFlag('author-1'),
      createdAt: Timestamp.now(),
    }]]);
    const moderator = moderatorDb('moderator-1');
    const ref = doc(moderator, 'flags/flag-1');
    await assertSucceeds(updateDoc(ref, {
      status: 'hidden',
      moderatedAt: serverTimestamp(),
      moderatedBy: 'moderator-1',
    }));
    await assertFails(updateDoc(ref, { text: 'Moderator rewrote the report.' }));
    await assertFails(updateDoc(ref, {
      status: 'reported',
      moderatedAt: serverTimestamp(),
      moderatedBy: 'moderator-1',
    }));
    await assertFails(updateDoc(ref, {
      status: 'visible',
      moderatedAt: serverTimestamp(),
      moderatedBy: 'somebody-else',
    }));
    await assertSucceeds(getDoc(ref));
  });

  test('independent eligible users can confirm or dispute exactly once', async () => {
    await seed([['flags/flag-1', {
      ...validFlag('author-1', { status: 'visible' }),
      createdAt: Timestamp.now(),
    }]]);
    const responder = contributorDb('responder-1');
    const flagRef = doc(responder, 'flags/flag-1');
    const responseRef = doc(responder, 'flags/flag-1/responses/responder-1');
    const first = writeBatch(responder);
    first.set(responseRef, {
      flagId: 'flag-1',
      uid: 'responder-1',
      stance: 'confirm',
      createdAt: serverTimestamp(),
    });
    first.update(flagRef, {
      confirmations: 1,
      lastCommunityResponseAt: serverTimestamp(),
    });
    await assertSucceeds(first.commit());

    const duplicate = writeBatch(responder);
    duplicate.set(responseRef, {
      flagId: 'flag-1',
      uid: 'responder-1',
      stance: 'confirm',
      createdAt: serverTimestamp(),
    });
    duplicate.update(flagRef, {
      confirmations: 2,
      lastCommunityResponseAt: serverTimestamp(),
    });
    await assertFails(duplicate.commit());

    const author = contributorDb('author-1');
    const authorBatch = writeBatch(author);
    authorBatch.set(doc(author, 'flags/flag-1/responses/author-1'), {
      flagId: 'flag-1',
      uid: 'author-1',
      stance: 'confirm',
      createdAt: serverTimestamp(),
    });
    authorBatch.update(doc(author, 'flags/flag-1'), {
      confirmations: 2,
      lastCommunityResponseAt: serverTimestamp(),
    });
    await assertFails(authorBatch.commit());

    await assertFails(getDoc(doc(
      contributorDb('other-1'),
      'flags/flag-1/responses/responder-1'
    )));
    await assertSucceeds(getDoc(doc(
      moderatorDb('moderator-1'),
      'flags/flag-1/responses/responder-1'
    )));
  });
});

describe('reviews and ratings', () => {
  test('enforces verified-email eligibility, deterministic ownership, and bounded ratings', async () => {
    const ordinary = ordinaryDb('ordinary-1');
    const author = contributorDb('author-1');
    const other = contributorDb('other-1');
    const reviewRef = doc(author, 'reviews/lago-carezza_author-1');

    await assertFails(setDoc(
      doc(ordinary, 'reviews/lago-carezza_ordinary-1'),
      validReview('ordinary-1')
    ));
    await assertFails(setDoc(
      doc(author, 'reviews/arbitrary-id'),
      validReview('author-1')
    ));
    await assertFails(setDoc(
      doc(author, 'reviews/lago-carezza_author-1'),
      validReview('author-1', { rating: 6 })
    ));
    await assertSucceeds(setDoc(reviewRef, validReview('author-1')));
    await assertSucceeds(getDoc(reviewRef));
    await assertFails(getDoc(doc(other, 'reviews/lago-carezza_author-1')));
    await assertFails(getDoc(doc(
      testEnv.unauthenticatedContext().firestore(),
      'reviews/lago-carezza_author-1'
    )));
    await assertFails(updateDoc(
      doc(other, 'reviews/lago-carezza_author-1'),
      { text: 'Attempted ownership bypass.' }
    ));
    await assertFails(deleteDoc(doc(other, 'reviews/lago-carezza_author-1')));
    await assertSucceeds(deleteDoc(reviewRef));
  });

  test('allows an author edit but rejects duplicate writes that reset freshness', async () => {
    const author = contributorDb('author-1');
    const ref = doc(author, 'reviews/lago-carezza_author-1');
    await assertSucceeds(setDoc(ref, validReview('author-1')));
    await assertSucceeds(updateDoc(ref, { text: 'Edited without resetting time.' }));
    await assertFails(setDoc(ref, validReview('author-1', {
      text: 'Attempted freshness reset.',
    })));
    await assertFails(updateDoc(ref, { status: 'hidden' }));
  });

  test('returns an edited visible review to pending moderation', async () => {
    const createdAt = Timestamp.now();
    await seed([['reviews/lago-carezza_author-1', {
      ...validReview('author-1', { status: 'visible' }),
      createdAt,
    }]]);
    const author = contributorDb('author-1');
    await assertSucceeds(setDoc(
      doc(author, 'reviews/lago-carezza_author-1'),
      validReview('author-1', {
        text: 'Edited review awaiting another moderation pass.',
        createdAt,
      })
    ));
    await seed([['reviews/lago-carezza_author-2', {
      ...validReview('author-2', { status: 'visible' }),
      createdAt,
    }]]);
    await assertFails(updateDoc(
      doc(contributorDb('author-2'), 'reviews/lago-carezza_author-2'),
      { text: 'Malicious edit kept visible.' }
    ));
    const guest = testEnv.unauthenticatedContext().firestore();
    await assertFails(getDoc(doc(guest, 'reviews/lago-carezza_author-1')));
  });

  test('visible queries succeed while hidden records and unfiltered lists fail publicly', async () => {
    await seed([
      ['reviews/lago-carezza_author-1', {
        ...validReview('author-1', { status: 'visible' }),
        createdAt: Timestamp.now(),
      }],
      ['reviews/lago-carezza_author-2', {
        ...validReview('author-2', { status: 'reported' }),
        createdAt: Timestamp.now(),
      }],
      ['reviews/lago-carezza_author-3', {
        ...validReview('author-3', { status: 'hidden' }),
        createdAt: Timestamp.now(),
      }],
      ['reviews/lago-carezza_author-4', {
        ...validReview('author-4'),
        createdAt: Timestamp.now(),
      }],
    ]);
    const guest = testEnv.unauthenticatedContext().firestore();
    await assertSucceeds(getDocs(query(
      collection(guest, 'reviews'),
      where('trailId', '==', 'lago-carezza'),
      where('status', 'in', ['visible', 'reported'])
    )));
    await assertSucceeds(getDoc(doc(guest, 'reviews/lago-carezza_author-2')));
    await assertFails(getDoc(doc(guest, 'reviews/lago-carezza_author-3')));
    await assertFails(getDoc(doc(guest, 'reviews/lago-carezza_author-4')));
    await assertFails(getDocs(collection(guest, 'reviews')));
  });
});

describe('trail photos', () => {
  test('only verified accounts can submit valid bounded images', async () => {
    const ordinary = ordinaryDb('ordinary-1');
    const author = contributorDb('author-1');
    const other = contributorDb('other-1');
    await assertFails(setDoc(doc(ordinary, 'trailPhotos/photo-1'), validPhoto('ordinary-1')));
    await assertFails(setDoc(
      doc(author, 'trailPhotos/photo-2'),
      validPhoto('author-1', { image: 'https://example.com/tracker.jpg' })
    ));
    await assertFails(setDoc(
      doc(author, 'trailPhotos/photo-3'),
      validPhoto('author-1', { caption: 'x'.repeat(241) })
    ));
    const photoRef = doc(author, 'trailPhotos/photo-4');
    await assertSucceeds(setDoc(photoRef, validPhoto('author-1')));
    await assertSucceeds(getDoc(photoRef));
    await assertFails(getDoc(doc(other, 'trailPhotos/photo-4')));
  });

  test('public photo queries require visible status', async () => {
    await seed([
      ['trailPhotos/photo-1', {
        ...validPhoto('author-1', { status: 'visible' }),
        createdAt: Timestamp.now(),
      }],
      ['trailPhotos/photo-2', {
        ...validPhoto('author-2', { status: 'reported' }),
        createdAt: Timestamp.now(),
      }],
      ['trailPhotos/photo-3', {
        ...validPhoto('author-3'),
        createdAt: Timestamp.now(),
      }],
    ]);
    const guest = testEnv.unauthenticatedContext().firestore();
    await assertSucceeds(getDocs(query(
      collection(guest, 'trailPhotos'),
      where('trailId', '==', 'lago-carezza'),
      where('status', 'in', ['visible', 'reported'])
    )));
    await assertSucceeds(getDoc(doc(guest, 'trailPhotos/photo-2')));
    await assertFails(getDoc(doc(guest, 'trailPhotos/photo-3')));
    await assertFails(getDocs(collection(guest, 'trailPhotos')));
  });
});

describe('abuse reports and default denial', () => {
  test('signed-in users can open reports but only moderators can list and resolve them', async () => {
    const reporter = ordinaryDb('reporter-1');
    const other = ordinaryDb('other-1');
    const guest = testEnv.unauthenticatedContext().firestore();
    const reportRef = doc(reporter, 'reports/report-1');
    const report = {
      targetType: 'review',
      targetId: 'lago-carezza_author-1',
      uid: 'reporter-1',
      reason: 'Potentially inaccurate trail information',
      status: 'open',
      createdAt: serverTimestamp(),
    };

    await assertFails(setDoc(doc(guest, 'reports/guest-report'), report));
    await assertSucceeds(setDoc(reportRef, report));
    await assertSucceeds(getDoc(reportRef));
    await assertFails(getDoc(doc(other, 'reports/report-1')));
    await assertFails(getDocs(collection(reporter, 'reports')));
    await assertFails(updateDoc(reportRef, { status: 'dismissed' }));

    const moderator = moderatorDb('moderator-1');
    await assertSucceeds(getDocs(query(
      collection(moderator, 'reports'),
      where('status', '==', 'open'),
      orderBy('createdAt', 'desc')
    )));
    await assertSucceeds(updateDoc(doc(moderator, 'reports/report-1'), {
      status: 'reviewed',
      resolvedAt: serverTimestamp(),
      resolvedBy: 'moderator-1',
    }));
  });

  test('malformed reports and unknown collections fail closed', async () => {
    const reporter = ordinaryDb('reporter-1');
    await assertFails(setDoc(doc(reporter, 'reports/bad-target'), {
      targetType: 'user',
      targetId: 'someone',
      uid: 'reporter-1',
      reason: 'Not an allowed target',
      status: 'open',
      createdAt: serverTimestamp(),
    }));
    await assertFails(setDoc(doc(reporter, 'admin/self-grant'), {
      moderator: true,
    }));
    await assertFails(getDoc(doc(reporter, 'admin/config')));
  });
});

describe('moderation queue and audit trail', () => {
  test('only moderators can inspect all queue states', async () => {
    await seed([
      ['reviews/lago-carezza_author-1', {
        ...validReview('author-1'),
        createdAt: Timestamp.now(),
      }],
      ['reviews/lago-carezza_author-2', {
        ...validReview('author-2', { status: 'removed' }),
        createdAt: Timestamp.now(),
      }],
    ]);
    const moderator = moderatorDb('moderator-1');
    const ordinary = contributorDb('author-3');
    const queueQuery = db => query(
      collection(db, 'reviews'),
      where('status', 'in', ['pending', 'reported', 'hidden', 'removed'])
    );
    await assertSucceeds(getDocs(queueQuery(moderator)));
    await assertFails(getDocs(queueQuery(ordinary)));
  });

  test('moderator audit records are identity-bound and immutable', async () => {
    const moderator = moderatorDb('moderator-1');
    const ordinary = contributorDb('author-1');
    const auditRef = doc(moderator, 'moderationAudit/audit-1');
    await assertFails(setDoc(
      doc(ordinary, 'moderationAudit/audit-ordinary'),
      validModerationAudit({ moderatorUid: 'author-1' })
    ));
    await assertFails(setDoc(
      doc(moderator, 'moderationAudit/audit-spoofed'),
      validModerationAudit({ moderatorUid: 'somebody-else' })
    ));
    await assertFails(setDoc(
      doc(moderator, 'moderationAudit/audit-private-data'),
      {
        ...validModerationAudit(),
        authorEmail: 'private@example.com',
      }
    ));
    await assertSucceeds(setDoc(auditRef, validModerationAudit()));
    await assertSucceeds(getDoc(auditRef));
    await assertFails(getDoc(doc(ordinary, 'moderationAudit/audit-1')));
    await assertFails(updateDoc(auditRef, { reason: 'Rewritten history.' }));
    await assertFails(deleteDoc(auditRef));
  });
  test("denies every client access to the retired product analytics collection", async () => {
    const guest = testEnv.unauthenticatedContext().firestore();
    const event = {
      schemaVersion: 1,
      id: "event-1",
      clientId: "client-abc",
      family: "discovery_search",
      state: "results_viewed",
      properties: { region: "dolomites", resultCount: 12 },
      occurredHour: "2026-09-05T13:00:00.000Z",
      expiresAt: Timestamp.fromMillis(Date.parse("2026-10-05T13:00:00.000Z")),
    };
    const eventRef = doc(guest, "productEvents/event-1");
    await assertFails(setDoc(eventRef, event));
    await assertFails(getDoc(eventRef));
    await assertFails(updateDoc(eventRef, { state: "no_results" }));
    await assertFails(getDoc(doc(moderatorDb("moderator-1"), "productEvents/event-1")));
    await assertFails(deleteDoc(doc(moderatorDb("moderator-1"), "productEvents/event-1")));
  });

  test('photo requests are written by moderators only, and a ready photo needs its terms', async () => {
    const at = id => `backofficePhotoRequests/${id}`;
    const request = (uid, overrides = {}) => ({
      contractVersion: '1.0.0', type: 'photo-request', trailId: 'lago-carezza', trailName: 'Lago di Carezza',
      status: 'claimed', licence: '', photoUrl: '', credit: '', note: '',
      updatedAt: serverTimestamp(), updatedBy: uid, publicMutationAllowed: false, ...overrides,
    });
    const moderator = moderatorDb('moderator-1');
    const ref = doc(moderator, at('lago-carezza'));
    await assertSucceeds(setDoc(ref, request('moderator-1')));
    await assertSucceeds(setDoc(doc(moderatorDb('moderator-2'), at('lago-carezza')), request('moderator-2', {
      status: 'photo-ready', licence: 'cc-by', photoUrl: 'https://example.org/a.jpg', credit: 'A. Walker' })));
    await assertSucceeds(getDocs(collection(moderator, 'backofficePhotoRequests')));
    for(const overrides of [
      { status: 'photo-ready' },
      { status: 'photo-ready', licence: 'cc-by', photoUrl: 'https://example.org/a.jpg' },
      { photoUrl: 'javascript:alert(1)' }, { status: 'published' }, { licence: 'all-rights-reserved' },
      { trailId: 'another-walk' }, { updatedBy: 'someone-else' }, { publicMutationAllowed: true }, { extra: 1 },
    ]) await assertFails(setDoc(ref, request('moderator-1', overrides)));
    await assertFails(deleteDoc(ref));
    const visitor = contributorDb('visitor-1');
    await assertFails(getDoc(doc(visitor, at('lago-carezza'))));
    await assertFails(setDoc(doc(visitor, at('lago-carezza')), request('visitor-1')));
  });
});
