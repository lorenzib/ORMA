'use strict';

const { getApps, initializeApp, applicationDefault, cert } = require('firebase-admin/app');
const { getFirestore, FieldValue, Timestamp } = require('firebase-admin/firestore');
const { createHash } = require('crypto');
const { providerOutage } = require('./provider-outage');
const { FirestoreUsageMeter, queryReads } = require('./firestore-usage');

const COLLECTIONS = Object.freeze({
  artifacts: 'backofficeArtifacts',
  jobs: 'backofficeJobs',
  reviews: 'backofficeReviews',
  publicationReviews: 'backofficePublicationReviews',
  dossierReviews: 'backofficeDossierReviews',
  routeReviews:'backofficeRouteReviews',
  newTrailReviews:'backofficeNewTrailReviews',
  hazardReviews:'backofficeHazardReviews',
  editorialReviews:'backofficeEditorialReviews',
  hazardReports:'trailHazardReports',
  newsletterReviews:'backofficeNewsletterReviews',
  analystReviews:'backofficeAnalystReviews',
  trailRequests:'backofficeTrailRequests',
});
const configuredDatabases = new WeakSet();
const ARTIFACT_DATA_ENCODING = 'json-v1';

function encodeArtifactData(data){
  const encoded = JSON.stringify(data);
  if(encoded === undefined) throw new TypeError('Backoffice artifact data must be JSON-serializable');
  return { data:encoded, dataEncoding:ARTIFACT_DATA_ENCODING };
}

function decodeArtifactData(document){
  if(!document) return null;
  return document.dataEncoding === ARTIFACT_DATA_ENCODING
    ? JSON.parse(document.data)
    : document.data;
}

/**
 * An artifact larger than one Firestore property, split across documents.
 *
 * `dossier-review-queue` is fitted to a budget so it never fails a write, but
 * a budget under one property's 1,048,487 bytes holds about 400 waiting
 * reviews at their worst, and on 29 October 2026 the catalogue reached 406
 * trails. Splitting the queue is the fix its compaction test asked for. It is
 * done here, where the bytes are written, so the twenty places that read the
 * queue go on calling getArtifact and see one object. (The queue has
 * since outgrown shards too and is kept in pages; see PAGED_ARTIFACTS below.
 * Shards still carry every other artifact over one property.)
 *
 * Under SHARD_BYTES nothing changes: the artifact is one document in json-v1,
 * exactly as before. Over it, the JSON text is cut into pieces of at most
 * SHARD_BYTES and written in one batch: the first piece on the artifact's own
 * document, marked json-shards-v1 with the count, the rest on `<id>~shard-N`.
 * Every piece carries the same token, so a reader that catches a write half
 * applied sees two tokens and reads again rather than joining two versions.
 */
const SHARDED_ARTIFACT_ENCODING = 'json-shards-v1';
const SHARD_BYTES = 900_000;
const MAX_ARTIFACT_SHARDS = 8;
const MAX_ARTIFACT_BYTES = SHARD_BYTES * MAX_ARTIFACT_SHARDS;

function shardDocumentId(id, index){ return `${id}~shard-${index}`; }

/** Cut UTF-8 text into pieces of at most maxBytes without splitting a character. */
function splitUtf8(text, maxBytes = SHARD_BYTES){
  const buffer = Buffer.from(text, 'utf8');
  const pieces = [];
  let start = 0;
  while(start < buffer.length){
    let end = Math.min(start + maxBytes, buffer.length);
    // A continuation byte (10xxxxxx) is mid-character: step back to its start.
    while(end < buffer.length && end > start && (buffer[end] & 0xC0) === 0x80) end -= 1;
    pieces.push(buffer.subarray(start, end).toString('utf8'));
    start = end;
  }
  return pieces.length ? pieces : [''];
}

function artifactPieces(data){
  const { data:text } = encodeArtifactData(data);
  if(Buffer.byteLength(text, 'utf8') <= SHARD_BYTES) return null;
  const pieces = splitUtf8(text);
  if(pieces.length > MAX_ARTIFACT_SHARDS){
    throw new RangeError(`Backoffice artifact is ${Buffer.byteLength(text, 'utf8')} bytes, over the ${MAX_ARTIFACT_BYTES}-byte limit of ${MAX_ARTIFACT_SHARDS} shards`);
  }
  return pieces;
}

/** Join a sharded artifact's pieces, or null when they come from different writes. */
function joinArtifactPieces(head, shards){
  if(shards.some(shard => !shard || shard.shardToken !== head.shardToken)) return null;
  return JSON.parse([head.data, ...shards.map(shard => shard.data)].join(''));
}

/**
 * An artifact whose list outgrows any fixed number of pieces, kept in pages.
 *
 * Shards hold the review queue whole, but whole is the problem: every lined
 * trail adds a review, and by December 2026 the queue was budgeted at 3.5 MB
 * against MAX_ARTIFACT_BYTES of 7.2 MB and a commit ceiling of about 10 MiB.
 * The catalogue is heading for 10,000 trails, so no budget raise reaches it.
 *
 * So the list (`items` of `dossier-review-queue`) is not written as one value.
 * Each item goes to a page chosen by a hash of its review id, the page count
 * grows in powers of two with the list, and each page is its own document
 * named by a hash of its content. The artifact's own document keeps everything
 * else plus an index: the page ids and, for each item in order, which page it
 * is on. Nothing is a whole-catalogue value any more: a page is at most
 * PAGE_BYTES, an item at most what fits one page, and a write sends only the
 * pages whose content changed -- a decision on one review rewrites one page.
 *
 * Why pages and not literally one document per review: Firestore bills per
 * document read, the project is on the free tier (50,000 reads a day), and
 * the desk re-reads the queue every minute. A page holds a few hundred
 * reviews, and because a page id is a hash of its content, a page already read
 * is never read again: the desk and the worker re-read only the index and the
 * pages that changed.
 *
 * Written pages first, the index second, and the pages it no longer names last,
 * so a reader always finds every page its index names, or (catching a write
 * between the last two steps) a missing page, and reads again.
 */
const PAGED_ARTIFACTS = Object.freeze({ 'dossier-review-queue':'items' });
const ITEM_PAGES_ENCODING = 'item-pages-v1';
const ITEM_PAGES_KEY = 'storedItemPages';
const PAGE_BYTES = SHARD_BYTES;
const PAGE_TARGET_BYTES = 450_000;
const MAX_PAGE_COUNT = 8192;
/** Under Firestore's 10 MiB commit, with room for the per-document overhead. */
const COMMIT_BYTES = 8_000_000;
const COMMIT_WRITES = 400;

function pageDocumentId(id, hash){ return `${id}~page-${hash}`; }

function itemKey(item, index){
  const key = item && typeof item === 'object' && (item.reviewId || item.candidateId || item.trailId);
  return key ? String(key) : `#${index}`;
}

function nextPowerOfTwo(value){ let count = 1; while(count < value) count *= 2; return count; }

/** Keep the page count a write found unless the list has clearly outgrown or shrunk past it. */
function pageCountFor(totalBytes, previousCount){
  const fresh = Math.min(MAX_PAGE_COUNT, nextPowerOfTwo(Math.ceil(totalBytes / PAGE_TARGET_BYTES)));
  if(Number.isInteger(previousCount) && previousCount > 0 && previousCount === nextPowerOfTwo(previousCount)
    && totalBytes <= previousCount * PAGE_TARGET_BYTES * 1.5
    && (previousCount === 1 || totalBytes >= previousCount * PAGE_TARGET_BYTES / 4)) return previousCount;
  return fresh;
}

/**
 * The documents a paged artifact is written as: the index (`head`, written
 * as an ordinary artifact) and the pages. Pure, so the browser reader's
 * counterpart and the capacity tests can check it without a database.
 */
function planItemPages(id, data, field, previousCount){
  const items = data[field];
  const texts = items.map((item, index) => {
    const text = JSON.stringify(item);
    if(text === undefined) throw new TypeError(`Item ${index} of ${id} is not JSON-serializable`);
    return text;
  });
  const sizes = texts.map(text => Buffer.byteLength(text, 'utf8'));
  const oversized = sizes.findIndex(size => size + 2 > PAGE_BYTES);
  if(oversized >= 0) throw new RangeError(`Item ${oversized} of ${id} is ${sizes[oversized]} bytes, over the ${PAGE_BYTES}-byte page`);
  const total = sizes.reduce((sum, size) => sum + size + 1, 2);
  const hashes = items.map((item, index) => parseInt(createHash('sha1').update(itemKey(item, index)).digest('hex').slice(0, 8), 16));
  let count = pageCountFor(total, previousCount);
  for(;;){
    const bytes = new Array(count).fill(2);
    hashes.forEach((hash, index) => { bytes[hash % count] += sizes[index] + 1; });
    if(bytes.every(size => size <= PAGE_BYTES)) break;
    if(count >= MAX_PAGE_COUNT) throw new RangeError(`${id} does not fit ${MAX_PAGE_COUNT} pages of ${PAGE_BYTES} bytes`);
    count *= 2;
  }
  const order = hashes.map(hash => hash % count);
  const buckets = Array.from({ length:count }, () => []);
  order.forEach((bucket, index) => buckets[bucket].push(texts[index]));
  const pages = buckets.map((bucket, index) => {
    if(!bucket.length) return null;
    const text = `[${bucket.join(',')}]`;
    // The bucket is part of the name, so two pages can never share a document.
    const hash = createHash('sha256').update(`${index}\n${text}`).digest('hex').slice(0, 24);
    return { id:pageDocumentId(id, hash), index, text, bytes:Buffer.byteLength(text, 'utf8') };
  });
  const { [field]:unused, ...rest } = data;
  const head = { ...rest, [ITEM_PAGES_KEY]:{
    encoding:ITEM_PAGES_ENCODING, field, count, pages:pages.map(page => (page ? page.id : null)), order,
  } };
  return { count, head, pages:pages.filter(Boolean) };
}

function isPagedHead(data){
  return Boolean(data && typeof data === 'object' && data[ITEM_PAGES_KEY]
    && data[ITEM_PAGES_KEY].encoding === ITEM_PAGES_ENCODING);
}

/**
 * The artifact back in one piece, or null when a page is missing or does not
 * hold what the index says -- a write caught half applied.
 * `pageItems(pageId)` returns that page's parsed list, or undefined.
 */
function assembleItemPages(head, pageItems){
  const { [ITEM_PAGES_KEY]:index, ...rest } = head;
  const lists = index.pages.map(pageId => (pageId === null ? [] : pageItems(pageId)));
  if(lists.some(list => !Array.isArray(list))) return null;
  const cursors = lists.map(() => 0);
  const items = [];
  for(const bucket of index.order){
    const list = lists[bucket];
    if(!list || cursors[bucket] >= list.length) return null;
    items.push(list[cursors[bucket]]);
    cursors[bucket] += 1;
  }
  if(lists.some((list, bucket) => cursors[bucket] !== list.length)) return null;
  return { ...rest, [index.field]:items };
}

function adminApp(options = {}){
  if(getApps().length) return getApps()[0];
  const raw = options.serviceAccountJson || process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  const credential = raw ? cert(typeof raw === 'string' ? JSON.parse(raw) : raw) : applicationDefault();
  return initializeApp({
    credential,
    projectId: options.projectId || process.env.FIREBASE_PROJECT_ID || 'dolopaws',
  });
}

function backofficeDb(options = {}){
  const db = options.db || getFirestore(adminApp(options));
  if(typeof db.settings === 'function' && !configuredDatabases.has(db)){
    db.settings({ ignoreUndefinedProperties: true });
    configuredDatabases.add(db);
  }
  return db;
}

class FirestoreBackofficeStore {
  constructor(options = {}){
    this.db = backofficeDb(options);
    this.artifactCache = new Map();
    this.queryCache = new Map();
    // Documents read and written through this store, for the quota ledger.
    // Shared across stores when the caller passes one meter in.
    this.usage = options.usage || new FirestoreUsageMeter();
    // A caller may hand in a job cache to share across stores -- the drain does,
    // because it builds a fresh store per pass and would otherwise re-read every
    // completed job from cold on all of them. A shared cache keeps *only*
    // completed jobs; see the getJobsByIds note.
    if(options.jobCache){ this._jobCache = options.jobCache; this.sharedJobCache = true; }
  }

  // Lazy, so a store built from the prototype without the constructor (as some
  // tests do) still meters instead of throwing on its first read.
  get usage(){ if(!this._usage) this._usage = new FirestoreUsageMeter(); return this._usage; }
  set usage(meter){ this._usage = meter; }

  /**
   * Job documents already read through this store, by id.
   *
   * getJobsByIds is the pass's single largest read: advanceTrailOrchestration
   * asks for every job each trail has ever had, twice per pass, and
   * `trail.jobIds` is append-only — so the cost grew with every job ever
   * created. The first metered drain put a pass at 2,304 reads to do ten jobs
   * of work. The status queries had a cache; the point reads had none.
   *
   * Lazy for the same reason `usage` is: a store built from the prototype
   * without the constructor, as several tests do, must still read and evict
   * rather than throw.
   */
  get jobCache(){ if(!this._jobCache) this._jobCache = new Map(); return this._jobCache; }

  /**
   * Whether this cache outlives the store that filled it. True only when a
   * caller injected one, and it narrows what may be kept: see getJobsByIds.
   */
  get sharedJobCache(){ return Boolean(this._sharedJobCache); }
  set sharedJobCache(value){ this._sharedJobCache = Boolean(value); }

  invalidate(prefix){
    for(const key of this.queryCache.keys()) if(key.startsWith(prefix)) this.queryCache.delete(key);
  }

  /**
   * These job documents changed: the status queries are stale, and so is any
   * copy of the named documents.
   *
   * Every write to the jobs collection goes through here, which is what makes
   * the per-document cache safe to serve from — it can only hold a document
   * that no write through this store has touched since it was read. A caller
   * that writes a job must name it; `firestore-backoffice-store.test.js` asserts
   * that nothing in this file invalidates the job queries any other way.
   */
  forgetJobs(ids = []){
    this.invalidate('jobs:');
    for(const id of (Array.isArray(ids) ? ids : [ids])) if(id) this.jobCache.delete(String(id));
  }

  /** How many pieces each artifact was last seen in, so a shrinking write can drop the spares. */
  get artifactShardCounts(){ if(!this._artifactShardCounts) this._artifactShardCounts = new Map(); return this._artifactShardCounts; }

  /** Page ids each paged artifact was last seen with, so a write sends only what changed. */
  get artifactPages(){ if(!this._artifactPages) this._artifactPages = new Map(); return this._artifactPages; }

  /**
   * Pages already read or written, by id. A page id is a hash of its content,
   * so a cached page can never be stale; it is only dropped once no index
   * names it.
   */
  get pageCache(){ if(!this._pageCache) this._pageCache = new Map(); return this._pageCache; }

  rememberPages(id, pageIds){
    const keep = new Set(pageIds.filter(Boolean));
    const prefix = pageDocumentId(id, '');
    for(const key of this.pageCache.keys()) if(key.startsWith(prefix) && !keep.has(key)) this.pageCache.delete(key);
    return keep;
  }

  async getArtifact(id){
    if(this.artifactCache.has(id)) return this.artifactCache.get(id);
    // Three tries: a reader can meet a half-applied write of the index's
    // shards or of its pages, and each is over in one round trip.
    for(let attempt = 0; attempt < 3; attempt += 1){
      const head = await this.readArtifactDocument(id);
      if(!isPagedHead(head)){ this.artifactCache.set(id, head); return head; }
      const index = head[ITEM_PAGES_KEY];
      const keep = this.rememberPages(id, index.pages);
      const wanted = [...keep].filter(pageId => !this.pageCache.has(pageId));
      const collection = this.db.collection(COLLECTIONS.artifacts);
      for(let from = 0; from < wanted.length; from += 300){
        const refs = wanted.slice(from, from + 300).map(pageId => collection.doc(pageId));
        const snapshots = await this.db.getAll(...refs);
        this.usage.read(refs.length, 'artifact-get-page');
        snapshots.forEach((snapshot, at) => {
          if(snapshot.exists) this.pageCache.set(refs[at].id, decodeArtifactData(snapshot.data()));
        });
      }
      const data = assembleItemPages(head, pageId => this.pageCache.get(pageId));
      if(data !== null){
        this.artifactPages.set(id, { count:index.count, pageIds:keep });
        this.artifactCache.set(id, data); return data;
      }
    }
    throw new Error(`Backoffice artifact ${id} names pages that are missing or from a different write`);
  }

  /** One artifact document as stored, joined from its shards if it has them; no cache. */
  async readArtifactDocument(id){
    const collection = this.db.collection(COLLECTIONS.artifacts);
    // Twice at most: a second try covers a reader that met a write half applied.
    for(let attempt = 0; attempt < 2; attempt += 1){
      const snapshot = await collection.doc(id).get();
      this.usage.read(1,'artifact-get');
      const head = snapshot.exists ? snapshot.data() : null;
      if(!head || head.dataEncoding !== SHARDED_ARTIFACT_ENCODING){
        this.artifactShardCounts.set(id, 1);
        return decodeArtifactData(head);
      }
      const refs = Array.from({ length:head.shardCount - 1 }, (_, index) => collection.doc(shardDocumentId(id, index + 1)));
      const snapshots = refs.length ? await this.db.getAll(...refs) : [];
      this.usage.read(refs.length,'artifact-get-shard');
      const data = joinArtifactPieces(head, snapshots.map(shard => (shard.exists ? shard.data() : null)));
      if(data !== null){
        this.artifactShardCounts.set(id, head.shardCount);
        return data;
      }
    }
    throw new Error(`Backoffice artifact ${id} is split across documents from different writes`);
  }

  async setArtifact(id, data, metadata = {}){
    const field = PAGED_ARTIFACTS[id];
    if(field && data && Array.isArray(data[field])) await this.setPagedArtifact(id, data, metadata, field);
    else await this.writeArtifactDocument(id, data, metadata);
    this.artifactCache.set(id,data);
  }

  /** Pages first, then the index that names them, then the pages nothing names. */
  async setPagedArtifact(id, data, metadata, field){
    if(!this.artifactPages.has(id)){
      // Learn what is stored, so the pages this write replaces can be deleted
      // rather than left behind. One read of the index, none of the pages.
      const stored = await this.readArtifactDocument(id).catch(() => null);
      if(isPagedHead(stored)){
        this.artifactPages.set(id, { count:stored[ITEM_PAGES_KEY].count,
          pageIds:new Set(stored[ITEM_PAGES_KEY].pages.filter(Boolean)) });
      }
    }
    const previous = this.artifactPages.get(id) || { count:null, pageIds:new Set() };
    const plan = planItemPages(id, data, field, previous.count);
    const collection = this.db.collection(COLLECTIONS.artifacts);
    const fresh = plan.pages.filter(page => !previous.pageIds.has(page.id));
    await this.commitInChunks(fresh.map(page => ({ bytes:page.bytes, apply:batch => batch.set(collection.doc(page.id), {
      contractVersion:'1.0.0', artifactId:page.id, pageOf:id, pageIndex:page.index,
      data:page.text, dataEncoding:ARTIFACT_DATA_ENCODING, updatedAt:FieldValue.serverTimestamp(),
    }) })));
    if(fresh.length) this.usage.write(fresh.length, 'artifact-page-set');
    await this.writeArtifactDocument(id, plan.head, metadata);
    const keep = new Set(plan.pages.map(page => page.id));
    const stale = [...previous.pageIds].filter(pageId => !keep.has(pageId));
    await this.commitInChunks(stale.map(pageId => ({ bytes:0, apply:batch => batch.delete(collection.doc(pageId)) })));
    if(stale.length) this.usage.write(stale.length, 'artifact-page-delete');
    this.rememberPages(id, [...keep]);
    plan.pages.forEach(page => { if(!this.pageCache.has(page.id)) this.pageCache.set(page.id, JSON.parse(page.text)); });
    this.artifactPages.set(id, { count:plan.count, pageIds:keep });
  }

  /** Batched writes, each under Firestore's commit ceiling. */
  async commitInChunks(operations){
    let batch = null; let writes = 0; let bytes = 0;
    for(const operation of operations){
      if(batch && (writes >= COMMIT_WRITES || bytes + operation.bytes > COMMIT_BYTES)){
        await batch.commit(); batch = null;
      }
      if(!batch){ batch = this.db.batch(); writes = 0; bytes = 0; }
      operation.apply(batch); writes += 1; bytes += operation.bytes;
    }
    if(batch) await batch.commit();
  }

  /** One artifact document, in shards when it is over one property. */
  async writeArtifactDocument(id, data, metadata = {}){
    const collection = this.db.collection(COLLECTIONS.artifacts);
    const pieces = artifactPieces(data);
    const previous = this.artifactShardCounts.get(id) || 1;
    if(!pieces){
      await collection.doc(id).set({
        contractVersion: '1.0.0', artifactId: id, ...metadata,
        ...encodeArtifactData(data), updatedAt: FieldValue.serverTimestamp(),
      }, { merge: true });
      this.usage.write(1,'artifact-set');
      await this.dropArtifactShards(id, 1, previous);
    } else {
      const shardToken = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
      const batch = this.db.batch();
      batch.set(collection.doc(id), {
        contractVersion: '1.0.0', artifactId: id, ...metadata,
        data: pieces[0], dataEncoding: SHARDED_ARTIFACT_ENCODING,
        shardCount: pieces.length, shardToken, updatedAt: FieldValue.serverTimestamp(),
      }, { merge: true });
      pieces.slice(1).forEach((piece, index) => batch.set(collection.doc(shardDocumentId(id, index + 1)), {
        contractVersion: '1.0.0', artifactId: shardDocumentId(id, index + 1), shardOf: id,
        shardIndex: index + 1, shardToken, data: piece, updatedAt: FieldValue.serverTimestamp(),
      }));
      await batch.commit();
      this.usage.write(pieces.length,'artifact-set');
      await this.dropArtifactShards(id, pieces.length, previous);
    }
    this.artifactShardCounts.set(id, pieces ? pieces.length : 1);
  }

  /**
   * Delete the pieces a smaller write no longer uses. Only the ones this store
   * saw: an unread artifact may leave spares behind, which nothing reads,
   * because the head's count says how many pieces belong to it.
   */
  async dropArtifactShards(id, from, previous){
    if(previous <= from) return;
    const collection = this.db.collection(COLLECTIONS.artifacts);
    const batch = this.db.batch();
    for(let index = from; index < previous; index += 1) batch.delete(collection.doc(shardDocumentId(id, index)));
    await batch.commit();
    this.usage.write(previous - from,'artifact-shard-delete');
  }

  async setArtifactIfAbsent(id,data,metadata={}){
    const ref=this.db.collection(COLLECTIONS.artifacts).doc(id);
    const created=await this.db.runTransaction(async transaction=>{
      const snapshot=await transaction.get(ref);this.usage.read(1,'artifact-create');if(snapshot.exists)return false;
      transaction.set(ref,{contractVersion:'1.0.0',artifactId:id,...metadata,
        ...encodeArtifactData(data),updatedAt:FieldValue.serverTimestamp()});this.usage.write(1,'artifact-create');return true;
    });
    if(created)this.artifactCache.set(id,data);else this.artifactCache.delete(id);
    return created;
  }

  async putJob(job){
    await this.db.collection(COLLECTIONS.jobs).doc(job.id).set({ ...job, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
    this.usage.write(1,'job-write');
    this.forgetJobs([job.id]);
  }

  async putJobIfAbsent(job){
    const ref=this.db.collection(COLLECTIONS.jobs).doc(job.id);
    return this.db.runTransaction(async transaction=>{
      const snapshot=await transaction.get(ref);this.usage.read(1,'job-write');if(snapshot.exists){this.forgetJobs([job.id]);return false;}
      transaction.set(ref,{...job,updatedAt:FieldValue.serverTimestamp()});this.usage.write(1,'job-write');return true;
    }).finally(()=>this.forgetJobs([job.id]));
  }

  async listJobs(statuses = ['queued']){
    const key=`jobs:${[...statuses].sort().join(',')}`;
    if(this.queryCache.has(key)) return this.queryCache.get(key);
    const snapshots = await Promise.all(statuses.map(status => this.db.collection(COLLECTIONS.jobs).where('status', '==', status).get()));
    this.usage.read(snapshots.reduce((total, snapshot) => total + queryReads(snapshot), 0),'job-list-by-status');
    const jobs=snapshots.flatMap(snapshot => snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })))
      .sort((a, b) => String(a.createdAt || '').localeCompare(String(b.createdAt || '')));
    this.queryCache.set(key,jobs);return jobs;
  }

  // Reading every job in the collection to then filter by a known id list was the
  // dominant Firestore read cost: it grew with every job ever created and ran twice
  // per worker pass. Fetch only the referenced documents instead.
  async listHazardReports(status='pending',limit=25){
    const snapshot=await this.db.collection(COLLECTIONS.hazardReports).where('status','==',status).limit(limit).get();
    this.usage.read(queryReads(snapshot),'hazard-report-list');
    return snapshot.docs.map(doc=>({id:doc.id,...doc.data()}));
  }

  /**
   * File a hazard report only if that document does not exist yet.
   *
   * The closure scout derives a report's id from the notice, so the same notice
   * found again next week is the same document. Without the if-absent check a
   * standing closure would be re-filed and re-vetted every pass, which spends a
   * model call to re-learn what is already published.
   */
  async putHazardReportIfAbsent(report){
    const ref=this.db.collection(COLLECTIONS.hazardReports).doc(report.id);
    return this.db.runTransaction(async transaction=>{
      const snapshot=await transaction.get(ref);
      this.usage.read(1,'hazard-report-write');
      if(snapshot.exists)return false;
      transaction.set(ref,{...report,createdAt:report.createdAt||null,updatedAt:FieldValue.serverTimestamp()});
      this.usage.write(1,'hazard-report-write');
      return true;
    });
  }

  async markHazardReport(id,status,fields={}){
    await this.db.collection(COLLECTIONS.hazardReports).doc(id).set({
      ...fields,status,vettedAt:FieldValue.serverTimestamp(),updatedAt:FieldValue.serverTimestamp(),
    },{merge:true});
    this.usage.write(1,'hazard-report-write');
  }

  async getJobsByIds(ids = []){
    const unique = [...new Set(ids.filter(Boolean).map(String))];
    if(!unique.length) return [];
    const collection = this.db.collection(COLLECTIONS.jobs);
    const jobs = [];
    // Only ids this store has not already read, or has read and since written.
    // Within one pass the orchestration runs twice over very nearly the same id
    // list, so the second walk pays for the handful of jobs the pass itself
    // claimed, completed or queued rather than for all of them again.
    const wanted = unique.filter(id => !this.jobCache.has(id));
    for(const id of unique) if(this.jobCache.has(id)) jobs.push(this.jobCache.get(id));
    for(let index = 0; index < wanted.length; index += 300){
      const refs = wanted.slice(index, index + 300).map(id => collection.doc(id));
      const snapshots = await this.db.getAll(...refs);
      this.usage.read(refs.length,'job-get-by-id');
      snapshots.forEach(snapshot => {
        if(!snapshot.exists) return;
        const job = { id: snapshot.id, ...snapshot.data() };
        // Absence is not cached. A missing id can be created later by
        // putJobIfAbsent, and re-reading it costs one document.
        //
        // A cache that outlives this store keeps only completed jobs. They are
        // the bulk of the cost -- `trail.jobIds` is append-only, so a trail
        // carries forty of them and the drain read all forty from cold on every
        // pass, 74% of the whole run's reads -- and the orchestration only ever
        // uses a completed job to find the newest per agent and read its output
        // ref, neither of which changes again.
        //
        // Anything still in flight is re-read each pass. `forgetJobs` evicts our
        // own writes precisely, but a queued or blocked job can also be moved by
        // something outside this process (a requeue or retire run), and a stale
        // in-flight job would make the orchestration act on a job that is no
        // longer there.
        if(!this.sharedJobCache || job.status === 'completed') this.jobCache.set(snapshot.id, job);
        jobs.push(job);
      });
    }
    return jobs.sort((a, b) => String(a.createdAt || '').localeCompare(String(b.createdAt || '')));
  }

  async recoverExpiredJobs(options = {}){
    const now = options.now || new Date();
    const snapshot = await this.db.collection(COLLECTIONS.jobs).where('status', '==', 'running').get();
    this.usage.read(queryReads(snapshot),'job-lease-sweep');
    const expired = snapshot.docs.filter(doc => {
      const value = doc.data().leaseExpiresAt;
      const expiry = value?.toDate ? value.toDate() : value ? new Date(value) : null;
      return !expiry || expiry <= now;
    });
    if(!expired.length) return [];
    const batch = this.db.batch();
    expired.forEach(doc => batch.update(doc.ref, {
      status:'queued', workerId:FieldValue.delete(), startedAt:FieldValue.delete(),
      leaseExpiresAt:FieldValue.delete(), recoveredAt:Timestamp.fromDate(now),
      updatedAt:FieldValue.serverTimestamp(),
    }));
    await batch.commit();
    this.usage.write(expired.length,'job-lease-sweep');
    this.forgetJobs(expired.map(doc => doc.id));
    return expired.map(doc => doc.id);
  }

  // Jobs blocked by a provider outage before providerOutage() learned to spare
  // them. The rule is already written down in backoffice/services/provider-outage.js:
  // an outage says nothing about the job, so it must not spend the failure
  // budget. That guard only protects jobs failing from now on, and 'blocked' is
  // terminal — putJobIfAbsent will not recreate a job that already exists — so
  // work retired by a past outage stays retired forever unless something puts
  // it back.
  //
  // This applies the same rule retroactively: a blocked job whose recorded error
  // still reads as an outage is requeued with a fresh budget, because by current
  // policy it should never have been blocked at all. Jobs blocked for reasons of
  // their own are left exactly where they are.
  //
  // Bounded per pass on purpose. Releasing a large backlog at once would hit the
  // provider and the Firestore quota in the same breath, which is close to how
  // the backlog was created.
  async requeueOutageBlockedJobs(options = {}){
    const now = options.now || new Date();
    const limit = Number.isInteger(options.limit) && options.limit > 0 ? options.limit : 10;
    const snapshot = await this.db.collection(COLLECTIONS.jobs)
      .where('status', '==', 'blocked').limit(200).get();
    this.usage.read(queryReads(snapshot),'job-requeue');
    // Only lanes the caller still runs. A requeued job whose processor has been
    // removed goes back to 'queued' and stays there, and it spends the release
    // budget that live work needs: the first pass after this shipped released
    // ten image-coverage jobs, a lane retired the same day, while the
    // verification jobs behind them stayed blocked.
    const jobTypes = Array.isArray(options.jobTypes) && options.jobTypes.length
      ? new Set(options.jobTypes) : null;
    // One trail at a time when the caller asks for it. Releasing the whole
    // backlog means re-running every job that a provider outage killed, and if
    // they fail again for a reason of their own that is the credit budget spent
    // to learn it. Scoping to a single candidate answers the same question for
    // the price of one trail, using the same filter the specialist pass uses.
    const candidateId = String(options.specialistCandidateId || options.candidateId || '').trim() || null;
    const releasable = snapshot.docs
      .filter(doc => providerOutage(doc.data().lastError))
      .filter(doc => !jobTypes || jobTypes.has(doc.data().jobType))
      .filter(doc => !candidateId || doc.data().candidateId === candidateId)
      .slice(0, limit);
    if(!releasable.length) return [];
    const batch = this.db.batch();
    releasable.forEach(doc => batch.update(doc.ref, {
      status:'queued',
      // A fresh budget: the previous failures were the provider's, not the job's.
      systemFailures: 0,
      // lastError is kept. It is the only record of why the job stalled, and
      // the report groups by it.
      requeuedAfterOutageAt: Timestamp.fromDate(now),
      notBefore: FieldValue.delete(),
      workerId: FieldValue.delete(),
      startedAt: FieldValue.delete(),
      leaseExpiresAt: FieldValue.delete(),
      updatedAt: FieldValue.serverTimestamp(),
    }));
    await batch.commit();
    this.usage.write(releasable.length,'job-requeue');
    this.forgetJobs(releasable.map(doc => doc.id));
    return releasable.map(doc => doc.id);
  }

  // The sibling of requeueOutageBlockedJobs for a fault that was ours. The
  // caller names the error it has fixed; see workflows/requeue-fixed-jobs.js
  // for why there is no "release everything blocked".
  async requeueBlockedJobsMatching(jobIds = [], fields = {}){
    const ids = (Array.isArray(jobIds) ? jobIds : []).map(String).filter(Boolean);
    if(!ids.length) return [];
    const batch = this.db.batch();
    for(const id of ids){
      batch.update(this.db.collection(COLLECTIONS.jobs).doc(id), {
        status: 'queued',
        systemFailures: 0,
        requeuedAt: Timestamp.fromDate(new Date()),
        requeueReason: String(fields.requeueReason || 'the cause was fixed').slice(0, 300),
        notBefore: FieldValue.delete(),
        workerId: FieldValue.delete(),
        startedAt: FieldValue.delete(),
        leaseExpiresAt: FieldValue.delete(),
        updatedAt: FieldValue.serverTimestamp(),
      });
    }
    await batch.commit();
    this.usage.write(ids.length,'job-requeue');
    this.forgetJobs(ids);
    return ids;
  }

  async claimJob(id, workerId, options = {}){
    const now = options.now || new Date();
    const leaseMs = options.leaseMs || 15 * 60 * 1000;
    const ref = this.db.collection(COLLECTIONS.jobs).doc(id);
    return this.db.runTransaction(async transaction => {
      const snapshot = await transaction.get(ref);
      this.usage.read(1,'job-claim');
      if(!snapshot.exists) return null;
      const job = snapshot.data();
      const notBefore = job.notBefore?.toDate ? job.notBefore.toDate() : job.notBefore ? new Date(job.notBefore) : null;
      if(job.status !== 'queued' || (notBefore && notBefore > now)) return null;
      transaction.update(ref, {
        status: 'running', workerId, startedAt: Timestamp.fromDate(now),
        leaseExpiresAt: Timestamp.fromDate(new Date(now.getTime() + leaseMs)), updatedAt: FieldValue.serverTimestamp(),
      });
      this.usage.write(1,'job-claim');
      return { id, ...job, status: 'running', workerId, startedAt: now.toISOString() };
    }).finally(()=>this.forgetJobs([id]));
  }

  async completeJob(id, fields = {}){
    await this.db.collection(COLLECTIONS.jobs).doc(id).update({
      ...fields, status: 'ready-for-review', completedAt: FieldValue.serverTimestamp(),
      leaseExpiresAt: FieldValue.delete(), updatedAt: FieldValue.serverTimestamp(),
    });
    this.usage.write(1,'job-write');
    this.forgetJobs([id]);
  }

  async completeSystemJob(id, fields={}){
    await this.db.collection(COLLECTIONS.jobs).doc(id).update({...fields,status:'completed',completedAt:FieldValue.serverTimestamp(),
      leaseExpiresAt:FieldValue.delete(),updatedAt:FieldValue.serverTimestamp()});
    this.usage.write(1,'job-write');
    this.forgetJobs([id]);
  }

  async markJobReviewed(id, action, reviewedAt){
    const status = action === 'approve' ? 'approved'
      : action === 'reject' ? 'rejected'
        : action === 'request-revision' ? 'revision-requested' : 'ready-for-review';
    await this.db.collection(COLLECTIONS.jobs).doc(id).update({
      status, reviewAction:action, reviewedAt:Timestamp.fromDate(new Date(reviewedAt)),
      updatedAt:FieldValue.serverTimestamp(),
    });
    this.usage.write(1,'job-write');
    this.forgetJobs([id]);
  }

  async failJob(id, error, options = {}){
    const ref = this.db.collection(COLLECTIONS.jobs).doc(id);
    await this.db.runTransaction(async transaction => {
      const snapshot = await transaction.get(ref); this.usage.read(1,'job-fail'); if(!snapshot.exists) return;
      const job = snapshot.data();
      // A provider outage says nothing about the job, so it never counts towards
      // the failure budget and never blocks. It waits longer instead, because
      // retrying hard against an exhausted quota helps nobody.
      const outage = providerOutage(error);
      const failures = outage ? Number(job.systemFailures || 0) : Number(job.systemFailures || 0) + 1;
      const maximum = options.maximumFailures || 3;
      const blocked = !outage && failures >= maximum;
      const delayMs = outage
        ? (options.outageDelayMs || 1_800_000)
        : (options.retryDelaysMs || [60_000, 360_000, 1_440_000])[Math.min(failures - 1, 2)];
      transaction.update(ref, {
        status: blocked ? 'blocked' : 'queued', systemFailures: failures,
        lastError: String(error?.message || error).slice(0, 2000),
        ...(outage ? { providerOutages: Number(job.providerOutages || 0) + 1, lastOutageAt: FieldValue.serverTimestamp() } : {}),
        notBefore: blocked ? FieldValue.delete() : Timestamp.fromMillis(Date.now() + delayMs),
        leaseExpiresAt: FieldValue.delete(), updatedAt: FieldValue.serverTimestamp(),
      });
      this.usage.write(1,'job-fail');
    }).finally(()=>this.forgetJobs([id]));
  }

  async listReviewCollection(collection,status){
    const key=`reviews:${collection}:${status}`;
    if(this.queryCache.has(key))return this.queryCache.get(key);
    const snapshot=await this.db.collection(collection).where('status','==',status).get();
    this.usage.read(queryReads(snapshot),'review-list');
    const reviews=snapshot.docs.map(doc=>({id:doc.id,...doc.data()}));
    this.queryCache.set(key,reviews);return reviews;
  }

  async markReviewCollection(collection,id,status,fields={}){
    await this.db.collection(collection).doc(id).update({status,...fields,processedAt:FieldValue.serverTimestamp()});
    this.usage.write(1,'review-write');
    this.invalidate(`reviews:${collection}:`);
  }

  async listReviews(status = 'queued'){
    return this.listReviewCollection(COLLECTIONS.reviews,status);
  }

  async markReview(id, status, fields = {}){
    return this.markReviewCollection(COLLECTIONS.reviews,id,status,fields);
  }

  async submitContentReview(input={}){
    const decisions=(Array.isArray(input.decisions)?input.decisions:[]).slice(0,20).map(decision=>({
      jobId:String(decision?.jobId||''),action:String(decision?.action||''),
      note:String(decision?.note||'').trim().slice(0,1500),
    })).filter(decision=>decision.jobId&&decision.action);
    if(!decisions.length)throw new Error('At least one content decision is required');
    const doc={contractVersion:'1.0.0',type:'verified-trail-content-review',gate:'content-review',status:'queued',
      decisions,submittedAt:FieldValue.serverTimestamp(),submittedBy:String(input.submittedBy||'backoffice-cli'),
      publicMutationAllowed:false};
    const ref=await this.db.collection(COLLECTIONS.reviews).add(doc);this.usage.write(1,'review-submit');
    this.invalidate(`reviews:${COLLECTIONS.reviews}:`);
    return {ok:true,reviewId:ref.id,status:'queued'};
  }

  async listPublicationReviews(status = 'queued'){
    return this.listReviewCollection(COLLECTIONS.publicationReviews,status);
  }

  async markPublicationReview(id, status, fields = {}){
    return this.markReviewCollection(COLLECTIONS.publicationReviews,id,status,fields);
  }

  async submitPublicationReview(input={}){
    const doc={contractVersion:'1.0.0',type:'verified-trail-publication-review',status:'queued',
      candidateId:String(input.candidateId||''),action:String(input.action||''),
      note:String(input.note||'').trim().slice(0,1500),submittedAt:FieldValue.serverTimestamp(),
      submittedBy:String(input.submittedBy||'backoffice-cli'),publicMutationAllowed:false};
    if(!doc.candidateId||!doc.action)throw new Error('Publication candidate and action are required');
    const ref=await this.db.collection(COLLECTIONS.publicationReviews).add(doc);this.usage.write(1,'review-submit');
    this.invalidate(`reviews:${COLLECTIONS.publicationReviews}:`);
    return {ok:true,reviewId:ref.id,status:'queued'};
  }

  async listDossierReviews(status = 'queued'){
    return this.listReviewCollection(COLLECTIONS.dossierReviews,status);
  }

  async markDossierReview(id,status,fields={}){
    return this.markReviewCollection(COLLECTIONS.dossierReviews,id,status,fields);
  }

  // Requests from the trail board. The same queued-then-marked lifecycle as
  // every review collection; see workflows/trail-requests.js.
  async listTrailRequests(status='queued'){
    return this.listReviewCollection(COLLECTIONS.trailRequests,status);
  }

  async markTrailRequest(id,status,fields={}){
    return this.markReviewCollection(COLLECTIONS.trailRequests,id,status,fields);
  }

  async listRouteReviews(status='queued'){
    return this.listReviewCollection(COLLECTIONS.routeReviews,status);
  }

  async markRouteReview(id,status,fields={}){
    return this.markReviewCollection(COLLECTIONS.routeReviews,id,status,fields);
  }

  // Submit an auditable decision from a credentialed context (CLI/workflow),
  // writing exactly the queued doc the desk's ORMABackoffice.submitDossierReview
  // writes, so the worker's apply step reads it identically. The actor field
  // distinguishes moderator decisions from the existing-trail evidence policy.
  async submitDossierReview(input={}){
    const doc={
      contractVersion:'1.0.0',type:'trail-dossier-review',status:'queued',
      reviewId:String(input.reviewId||''),candidateId:String(input.candidateId||''),
      action:String(input.action||''),targetAgent:String(input.targetAgent||''),
      note:String(input.note||'').trim().slice(0,1500),
      acceptedBlockers:(Array.isArray(input.acceptedBlockers)?input.acceptedBlockers:[])
        .slice(0,50)
        .map(entry=>({blocker:String(entry&&entry.blocker||'').slice(0,300),
          reason:String(entry&&entry.reason||'').trim().slice(0,300)}))
        .filter(entry=>entry.blocker&&entry.reason),
      submittedAt:FieldValue.serverTimestamp(),
      submittedBy:String(input.submittedBy||'backoffice-cli'),publicMutationAllowed:false,
    };
    const ref=await this.db.collection(COLLECTIONS.dossierReviews).add(doc);this.usage.write(1,'review-submit');
    // The cache key is `reviews:<collection>:<status>`, so the prefix has to
    // carry the `reviews:` segment -- see listReviewCollection. Without it the
    // apply step later in the same pass re-reads the pre-submit list.
    this.invalidate(`reviews:${COLLECTIONS.dossierReviews}:`);
    return {ok:true,reviewId:ref.id,status:'queued'};
  }

  async submitRouteReview(input={}){
    const doc={
      contractVersion:'1.0.0',type:'route-choice-review',status:'queued',
      candidateId:String(input.candidateId||''),action:String(input.action||''),
      proposalIds:Array.isArray(input.proposalIds)?input.proposalIds.map(id=>String(id)).slice(0,6):[],
      note:String(input.note||'').trim().slice(0,1500),
      submittedAt:FieldValue.serverTimestamp(),
      submittedBy:String(input.submittedBy||'backoffice-cli'),publicMutationAllowed:false,
    };
    const ref=await this.db.collection(COLLECTIONS.routeReviews).add(doc);this.usage.write(1,'review-submit');
    this.invalidate(`reviews:${COLLECTIONS.routeReviews}:`);
    return {ok:true,reviewId:ref.id,status:'queued'};
  }

  async listNewTrailReviews(status='queued'){
    return this.listReviewCollection(COLLECTIONS.newTrailReviews,status);
  }

  async markNewTrailReview(id,status,fields={}){
    return this.markReviewCollection(COLLECTIONS.newTrailReviews,id,status,fields);
  }

  async listHazardReviews(status='queued'){
    return this.listReviewCollection(COLLECTIONS.hazardReviews,status);
  }

  async markHazardReview(id,status,fields={}){
    return this.markReviewCollection(COLLECTIONS.hazardReviews,id,status,fields);
  }

  async listEditorialReviews(status='queued'){
    return this.listReviewCollection(COLLECTIONS.editorialReviews,status);
  }

  async markEditorialReview(id,status,fields={}){
    return this.markReviewCollection(COLLECTIONS.editorialReviews,id,status,fields);
  }

  async listNewsletterReviews(status='queued'){
    return this.listReviewCollection(COLLECTIONS.newsletterReviews,status);
  }

  async markNewsletterReview(id,status,fields={}){
    return this.markReviewCollection(COLLECTIONS.newsletterReviews,id,status,fields);
  }

  async listAnalystReviews(status='queued'){
    return this.listReviewCollection(COLLECTIONS.analystReviews,status);
  }

  async markAnalystReview(id,status,fields={}){
    return this.markReviewCollection(COLLECTIONS.analystReviews,id,status,fields);
  }
}

module.exports = {
  COLLECTIONS, ARTIFACT_DATA_ENCODING, encodeArtifactData, decodeArtifactData,
  SHARDED_ARTIFACT_ENCODING, SHARD_BYTES, MAX_ARTIFACT_SHARDS, MAX_ARTIFACT_BYTES,
  shardDocumentId, splitUtf8, joinArtifactPieces,
  PAGED_ARTIFACTS, ITEM_PAGES_ENCODING, ITEM_PAGES_KEY, PAGE_BYTES, PAGE_TARGET_BYTES, MAX_PAGE_COUNT,
  COMMIT_BYTES, COMMIT_WRITES, pageDocumentId, pageCountFor, planItemPages, isPagedHead, assembleItemPages,
  adminApp, backofficeDb, FirestoreBackofficeStore,
};
