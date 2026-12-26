const fs = require('fs');
const path = require('path');

const root = __dirname;
const rules = fs.readFileSync(path.join(root, 'firestore.rules'), 'utf8');
const firebaseConfig = JSON.parse(fs.readFileSync(path.join(root, 'firebase.json'), 'utf8'));
const indexes = JSON.parse(fs.readFileSync(path.join(root, 'firestore.indexes.json'), 'utf8'));
const client = fs.readFileSync(path.join(root, 'firebase-init.js'), 'utf8');
// Moderation and backoffice review are private-interface only. They live in the
// backoffice client; the customer client above must not carry them at all.
const backofficeClient = fs.readFileSync(path.join(root, 'backoffice-firebase.js'), 'utf8');

describe('SEC-01 Firestore configuration contract', () => {
  test('Firebase configuration versions the rules and index sources', () => {
    expect(firebaseConfig.firestore).toEqual({
      rules: 'firestore.rules',
      indexes: 'firestore.indexes.json',
    });
    expect(rules).toContain("rules_version = '2';");
    // JOURNAL-03: walk photos live in Storage, under their own rules file.
    // The bucket is named, through a deploy target in .firebaserc, so a deploy
    // releases straight to it: looking up the default bucket needs a
    // permission the deploy account does not have.
    expect(firebaseConfig.storage).toEqual([
      { target: 'journal-photos', rules: 'storage.rules' },
    ]);
    const firebaserc = JSON.parse(fs.readFileSync(path.join(root, '.firebaserc'), 'utf8'));
    ['dolopaws', 'demo-dolopaws'].forEach(project => {
      expect(firebaserc.targets[project].storage).toEqual({
        'journal-photos': ['dolopaws.firebasestorage.app'],
      });
    });
    expect(client).toContain('storageBucket: "dolopaws.firebasestorage.app"');
  });

  test('the trail-photo staging and review collections are gone',()=>{
    // Trail photos are sourced by hand outside the backoffice, so their Firestore
    // upload and review collections no longer exist in the rules.
    expect(rules).not.toContain('match /backofficeImageUploads');
    expect(rules).not.toContain('match /backofficeImageReviews');
    expect(rules).not.toContain("'upload-owner-photo'");
    expect(rules).not.toContain("request.resource.data.type == 'image-coverage-review'");
  });

  test('every client-side collection has an explicit rule boundary', () => {
    const clientCollections = [
      'users',
      'outcomes',
      'journal',
      'routeDrafts',
      'hikeEvents',
      'trailWalks',
      'flags',
      'reviews',
      'trailPhotos',
      'placeDogReports',
      'moderationAudit',
      'reports',
      'backofficeArtifacts',
      'backofficeJobs',
      'backofficeReviews',
      'backofficePublicationReviews',
      'backofficeDossierReviews',
      'backofficePhotoRequests',
      'backofficeRouteReviews',
      'backofficeNewTrailReviews',
      'backofficeHazardReviews',
      'backofficeEditorialReviews',
      'backofficeNewsletterReviews',
      'backofficeAnalystReviews',
    ];
    clientCollections.forEach(collection => {
      expect(rules).toContain(`/` + collection + '/{');
    });
    expect(rules).toContain('match /{document=**}');
    expect(rules).toMatch(/match \/\{document=\*\*\}[\s\S]*allow read, write: if false;/);
  });

  test('the anonymous trail-walk tally can only be an {at, group, proof} create', () => {
    const start = rules.indexOf('match /trailWalks/{trailId}/walks/{walkId}');
    const block = rules.slice(start, rules.indexOf('match ', start + 1));
    // Anonymous, fixed shape: only server time plus a short group string.
    expect(block).toContain("request.resource.data.keys().hasOnly(['at', 'group', 'proof'])");
    // SOCIAL-02: only a proven walk counts, and the proof is required.
    expect(block).toContain("request.resource.data.proof in ['gps']");
    expect(block).toContain('request.resource.data.at == request.time');
    expect(block).toContain('request.resource.data.group is string');
    expect(block).toContain('request.resource.data.group.size() <= 12');
    // Never editable by clients; counts stay honest.
    expect(block).toContain('allow update: if false;');
    // The client writes exactly this shape, with no identity fields.
    expect(client).toContain('collection(db, "trailWalks"');
    expect(client).toContain('at: serverTimestamp()');
    expect(client).not.toMatch(/trailWalks[\s\S]{0,200}uid/);
  });

  test('agent backoffice is moderator-readable and worker-owned', () => {
    const artifactBlock = rules.slice(rules.indexOf('match /backofficeArtifacts'), rules.indexOf('match /backofficeJobs'));
    const jobBlock = rules.slice(rules.indexOf('match /backofficeJobs'), rules.indexOf('match /backofficeReviews'));
    expect(artifactBlock).toContain('allow get, list: if isModerator();');
    expect(artifactBlock).toContain('allow create, update, delete: if false;');
    expect(jobBlock).toContain('allow get, list: if isModerator();');
    expect(jobBlock).toContain('allow create, update, delete: if false;');
    expect(rules).toContain("request.resource.data.type == 'verified-trail-content-review'");
    expect(rules).toContain("request.resource.data.type == 'trail-dossier-review'");
    expect(rules).toContain("request.resource.data.type == 'route-choice-review'");
    expect(rules).toContain("request.resource.data.type == 'new-trail-selection'");
    expect(rules).toContain("request.resource.data.type == 'hazard-resolution-review'");
    expect(rules).toContain("request.resource.data.type == 'website-editorial-review'");
    expect(rules).toContain("request.resource.data.type == 'newsletter-issue-review'");
    expect(rules).toContain("request.resource.data.type == 'analyst-opportunity-review'");
    expect(rules).toContain("request.resource.data.action in ['approve', 'request-revision', 'reject']");
    expect(rules).toContain("request.resource.data.submittedBy == request.auth.uid");
    expect(backofficeClient).toContain('window.ORMABackoffice');
    expect(backofficeClient).toContain('submitDossierReview');
    expect(client).not.toContain('ORMABackoffice');
  });

  test('private account documents are owner-only and cannot carry role grants', () => {
    const userValidator = rules.slice(
      rules.indexOf('function validUserDocument'),
      rules.indexOf('function validModerationMetadata')
    );
    expect(rules).toContain('match /users/{uid}');
    expect(rules).toContain('allow get, delete: if isOwner(uid);');
    expect(rules).toContain('allow list: if false;');
    expect(rules).toContain('function validDog(data)');
    expect(rules).toContain("data.keys().hasOnly(['name', 'phone', 'email', 'emName', 'emPhone'])");
    expect(rules).toContain('function validDogs(data)');
    expect(rules).toContain("'favorites', 'dog', 'dogs', 'activeDogId'");
    // Removing a heart must remove the key: a deep merge would keep it.
    expect(client).toMatch(/async function setFavorites[\s\S]*?\{ favorites: favoritesObj \}, \{ mergeFields: \["favorites"\] \}/);
    expect(rules).toContain('data.size() <= 5');
    expect(rules).toContain('data.size() <= 25');
    expect(rules).toContain("data.fitness in ['low', 'moderate', 'high']");
    expect(rules).toContain('data.photos is list && data.photos.size() <= 4');
    expect(rules).not.toContain('request.resource.data.dogs == resource.data.dogs');
    expect(client).toContain('async function setDogProfile(dogObj, targetDogId)');
    expect(client).toContain('function reconcileLegacyDogPhotos(dogs)');
    expect(client).toContain('profileSummarySyncVersion');
    expect(client).toContain('nextDog.photoId = newDogPhotoId(existingDog.id)');
    expect(client).toContain('clean.photos = photos.slice(0, 4)');
    expect(client).toContain('runTransaction');
    expect(userValidator).not.toContain('contributor');
    expect(userValidator).not.toContain('moderator');
  });

  test('user documents may carry the synced notification read list, bounded', () => {
    expect(rules).toContain("'notifSeen', 'notifSeenAt'");
    expect(rules).toContain('data.notifSeen is list && data.notifSeen.size() <= 300');
    expect(rules).toContain('data.notifSeenAt is timestamp');
  });

  test('site notices are operator-written broadcast content', () => {
    expect(rules).toContain('match /siteNotices/{noticeId}');
    const block = rules.slice(rules.indexOf('match /siteNotices'));
    expect(block).toContain('allow read: if true;');
    expect(block).toContain('allow create: if isModerator()');
    expect(block).toContain('allow update: if false;');
    expect(block).toContain('allow delete: if isModerator();');
    // Links stay inside the site, absolute schemes (https:, javascript:)
    // are rejected so a notice can never smuggle an external redirect.
    expect(block).toContain("!request.resource.data.href.matches('^[a-zA-Z]+:.*$')");
  });

  test('community submission requires verified email and respects operator blocks', () => {
    expect(rules).toContain("request.auth.token.get('email_verified', false) == true");
    expect(rules).toContain('documents/contributionBlocks/$(request.auth.uid)');
    expect(rules).toContain('match /contributionBlocks/{uid}');
    expect(rules).not.toContain("request.auth.token.get('contributor'");
    expect(rules).toContain("request.auth.token.get('moderator', false) == true");
    expect(rules).toContain('request.resource.data.uid == request.auth.uid');
    expect(rules).toContain('request.resource.data.createdAt == resource.data.createdAt');
    expect(rules.match(/request\.resource\.data\.createdAt == request\.time/g).length)
      .toBeGreaterThanOrEqual(4);
    expect(rules).toContain("hasOnly(['status', 'moderatedAt', 'moderatedBy'])");
    expect(rules).not.toContain('request.resource.data.contributor');
    expect(rules).not.toContain('request.resource.data.moderator == true');
  });

  test('client contribution states match the create rules', () => {
    // The sixth: a page correction (trailCorrections, 9 Dec 2026).
    expect(client.match(/status: "pending"/g)).toHaveLength(6);
    expect(client).toContain('status: "open"');
    expect(rules.match(/request\.resource\.data\.status == 'pending'/g)).toHaveLength(7);
    expect(rules).toContain("request.resource.data.status == 'open'");
  });

  test('community publication uses the MOD-01 state contract', () => {
    const states = fs.readFileSync(path.join(root, 'community-content-states.js'), 'utf8');
    const trailShell = fs.readFileSync(path.join(root, 'trail.html'), 'utf8');
    const reports = fs.readFileSync(path.join(root, 'trail-reports.js'), 'utf8');
    const photoPage = fs.readFileSync(path.join(root, 'trail-popups.js'), 'utf8');
    const hazardPage = fs.readFileSync(path.join(root, 'trail-hazards.js'), 'utf8');
    expect(states).toContain("'draft', 'pending', 'visible', 'reported', 'hidden', 'removed'");
    expect(rules).toContain("function isCommunityState(status)");
    expect(rules).not.toContain("'active'");
    expect(rules).toContain("resource.data.status in ['visible', 'reported']");
    expect(rules).toContain("request.resource.data.status == 'pending'");
    expect(rules).toContain('validModeratorTransition(');
    expect(client.match(/where\("status", "in", \["visible", "reported"\]\)/g))
      .toHaveLength(4);
    const { expectBundledBefore, expectTrailBundleLoaded } = require('./test-support/trail-runtime.js');
    expectTrailBundleLoaded();
    expectBundledBefore('community-content-states.js', 'trail-reports.js');
    expect(reports).toContain('countsTowardRating(review.status)');
    expect(photoPage).toContain('community.addTrailPhoto(trail.id');
    expect(hazardPage).toContain('service.reportTrailHazard(');
    expect(hazardPage).not.toContain('dolopaws-design-reports');
    expect(hazardPage).not.toContain('within the hour');
  });

  test('current compound queries and the moderation queue have declared indexes', () => {
    const signatures = indexes.indexes.map(index => ({
      collectionGroup: index.collectionGroup,
      fields: index.fields.map(field => field.fieldPath),
    }));
    expect(signatures).toEqual(expect.arrayContaining([
      { collectionGroup: 'flags', fields: ['trailId', 'status', 'expiresAt'] },
      { collectionGroup: 'reviews', fields: ['trailId', 'status'] },
      { collectionGroup: 'trailPhotos', fields: ['trailId', 'status'] },
      { collectionGroup: 'reports', fields: ['status', 'createdAt'] },
    ]));
    expect(indexes.fieldOverrides).toEqual([]);
  });

  test('anonymous hike events cannot contain identity or location', () => {
    expect(rules).toContain("request.resource.data.keys().hasOnly(['startedAt'])");
    expect(rules).toContain('request.resource.data.startedAt == request.time');
    expect(rules).toContain('allow update: if false;');
  });

  test('the walk journal is private owner data with a closed field list', () => {
    expect(rules).toContain('match /users/{uid}/journal/{entryId}');
    expect(rules).toContain('function validJournalEntry(data, entryId)');
    // The owner alone, and only through the validator.
    const block = rules.slice(
      rules.indexOf('match /users/{uid}/journal/{entryId}'),
      rules.indexOf('match /contributionBlocks')
    );
    expect(block).toContain('allow get, list, delete: if isOwner(uid);');
    expect(block).toContain('allow create, update: if isOwner(uid)');
    expect(block).not.toMatch(/allow .*: if true/);
    // Bounds exist for everything a walk can carry a lot of.
    expect(rules).toContain("data.track is string && data.track.size() <= 60000");
    expect(rules).toContain('data.photo.size() <= 700000');
    expect(rules).toContain("data.note is string && data.note.size() <= 2000");
    // Who came along: optional (not in hasAll), and bounded when present.
    expect(rules).toContain("'shareToTrail', 'recorded', 'track', 'gaps', 'tale', 'updatedAt',\n          'walkedWith', 'photoIds', 'proof'\n        ])");
    expect(rules).toContain("&& (!('proof' in data) || data.proof in ['gps', 'gpx'])");
    expect(rules).toContain("|| (data.walkedWith is string && data.walkedWith.size() <= 400))");
    // Photos in Storage: optional, a list of at most six ids, each checked.
    expect(rules).toContain("|| (data.photoIds is list && data.photoIds.size() <= 6");
    for(let index = 0; index < 6; index += 1){
      expect(rules).toContain(`journalPhotoIdAt(data.photoIds, ${index})`);
    }
  });

  test('drawn-route drafts are private owner data with a closed field list', () => {
    expect(rules).toContain('function validRouteDraft(data, draftId)');
    const start = rules.indexOf('match /users/{uid}/routeDrafts/{draftId}');
    expect(start).toBeGreaterThan(-1);
    const block = rules.slice(start, rules.indexOf('match /contributionBlocks'));
    // The owner alone, and only through the validator.
    expect(block).toContain('allow get, list, delete: if isOwner(uid);');
    expect(block).toContain('allow create, update: if isOwner(uid)\n        && validRouteDraft(request.resource.data, draftId);');
    expect(block).not.toMatch(/allow .*: if true/);
    // The rule allows exactly the fields the client sends, no more, no fewer.
    const sent = Object.keys(require('./route-drafts.js').toRemote({
      id:'loop-1', points:[{ lat:46, lng:11 }, { lat:46.01, lng:11.01 }], path:[[46, 11], [46.01, 11.01]],
    })).sort();
    const validator = rules.slice(rules.indexOf('function validRouteDraft'), rules.indexOf('// One private document per account.'));
    const lists = validator.match(/has(?:All|Only)\(\[([^\]]+)\]\)/g).map(list => list.match(/'([^']+)'/g).map(key => key.slice(1, -1)).sort());
    expect(lists).toEqual([sent, sent]);
    // Bounds exist for everything a draft can carry a lot of.
    expect(validator).toContain('data.path.size() <= 400000');
    expect(validator).toContain('data.heights.size() <= 150000');
    expect(validator).toContain('data.points.size() <= 2000');
    // The client reads and writes there, and an account deletion clears it.
    expect(client.match(/"users", (?:currentUser\.)?uid, "routeDrafts"/g)).toHaveLength(4);
  });

  test('walk photos in Storage are private to their owner and bounded', () => {
    const storageRules = fs.readFileSync(path.join(root, 'storage.rules'), 'utf8');
    expect(storageRules).toContain("rules_version = '2';");
    expect(storageRules).toContain('match /users/{uid}/journal/{entryId}/{photoFile}');
    expect(storageRules).toContain("photoFile.matches('^p[a-z0-9]{6,32}[.]jpg$')");
    expect(storageRules).toContain('request.resource.size <= 2 * 1024 * 1024');
    expect(storageRules).toContain("request.resource.contentType == 'image/jpeg'");
    // Every allow names the owner; everything else in the bucket is closed.
    storageRules.split('\n').filter(line => /^\s*allow /.test(line)).forEach(line => {
      if(/if false;/.test(line)) return;
      expect(line).toContain('request.auth.uid == uid');
    });
    expect(storageRules).toContain('match /{allPaths=**} {\n      allow read, write: if false;');
    // The photo id the client mints passes both rules.
    const photos = require('./journal-photos.js');
    const id = photos.newPhotoId(1770000000000);
    expect(id).toMatch(/^p[a-z0-9]{6,32}$/);
    expect(`${id}.jpg`).toMatch(/^p[a-z0-9]{6,32}[.]jpg$/);
  });

  test('post-hike outcomes are private, structured, and immutable', () => {
    expect(rules).toContain('match /users/{uid}/outcomes/{outcomeId}');
    expect(rules).toContain('validPrivateOutcome(request.resource.data, outcomeId)');
    expect(rules).toContain('allow get, list, delete: if isOwner(uid);');
    expect(rules).toContain('allow update: if false;');
    expect(rules).toContain("data.response in [");
    expect(rules).toContain("'prefer_not_to_answer'");
    expect(rules).toContain("data.hazards.hasOnly([");
    expect(client).toContain('window.DoloPawsPrivateOutcomes');
    expect(client).toContain('saveOutcome: saveHikeOutcome');
    expect(client).not.toContain('publicReview');
  });

  test('moderation audits are explicit and immutable', () => {
    expect(rules).toContain('match /moderationAudit/{auditId}');
    expect(rules).toContain('validModerationAudit(request.resource.data)');
    expect(rules).toContain('allow get, list: if isModerator()');
    expect(rules).toContain('allow update, delete: if false');
    expect(backofficeClient).toContain('window.DoloPawsModeration');
    expect(client).not.toContain('DoloPawsModeration');
    expect(client).not.toContain('moderationAudit');
  });
  test("the retired product analytics collection has no client access", () => {
    expect(rules).not.toContain("match /productEvents");
    expect(rules).not.toContain("function isProductEventFamily(value)");
    expect(client).not.toContain("productEvents");
    expect(backofficeClient).not.toContain("productEvents");
    expect(fs.existsSync(path.join(__dirname,'.github/workflows/prune-product-events.yml'))).toBe(false);
  });
});
