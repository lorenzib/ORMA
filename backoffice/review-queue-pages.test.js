'use strict';

const fs=require('fs');
const path=require('path');
const {
  FirestoreBackofficeStore, ARTIFACT_DATA_ENCODING, SHARDED_ARTIFACT_ENCODING, SHARD_BYTES,
  ITEM_PAGES_ENCODING, ITEM_PAGES_KEY, PAGE_BYTES, COMMIT_BYTES, COMMIT_WRITES,
  pageDocumentId, shardDocumentId, planItemPages, pageCountFor,
} = require('./services/firestore-backoffice-store');
const {fitReviewQueue,compactDecidedItem}=require('./workflows/review-queue-compaction');

/**
 * dossier-review-queue held every lined trail in one artifact under a 3.5 MB
 * budget, the last the store allowed, which is about 2,570 trails. The store
 * now keeps its items in pages: each page a document named by a hash of its
 * content, the artifact's own document an index of them. These hold what would
 * go wrong quietly: a queue read back in a different order or short of a
 * review, a reader joining two writes, pages left behind, and a write that
 * rewrites the catalogue to record one decision.
 */

// Firestore, as far as the store uses it for artifacts: documents by id,
// batched writes that land together, and getAll. Batches are recorded so the
// commit ceiling can be checked.
// What Firestore counts: a string by its UTF-8 bytes, not as escaped JSON.
const documentBytes=value=>Object.entries(value).reduce((sum,[key,field])=>sum+key.length+1
  +(typeof field==='string'?Buffer.byteLength(field,'utf8'):Buffer.byteLength(JSON.stringify(field)||'','utf8')),32);

function memoryDb(){
  const docs=new Map();
  const commits=[];
  const ref=id=>({id,
    get:async()=>({exists:docs.has(id),data:()=>docs.get(id)}),
    set:async(value,options={})=>{docs.set(id,options.merge?{...(docs.get(id)||{}),...value}:value);},
  });
  const db={docs,commits,settings(){},
    collection:()=>({doc:ref}),
    getAll:async(...refs)=>Promise.all(refs.map(item=>item.get())),
    batch(){
      const ops=[];let bytes=0;
      return {
        set:(item,value,options)=>{bytes+=documentBytes(value);ops.push(()=>item.set(value,options));},
        delete:item=>ops.push(()=>docs.delete(item.id)),
        commit:async()=>{commits.push({writes:ops.length,bytes});for(const op of ops)await op();},
      };
    },
  };
  return db;
}

const QUEUE='dossier-review-queue';

// A waiting review about the size the real ones are, compacted as the worker
// writes them, with accents so a page cut through a character would show.
function review(index,extra={}){
  return compactDecidedItem({reviewId:`dossier-approval-osm-${index}-job-${index}`,candidateId:`osm-${index}`,
    trailName:`Sentiero dei masi à Völs ${index}`,gateType:'dossier-approval',state:'awaiting-human',
    openedAt:new Date(Date.UTC(2026,0,1)+index*60000).toISOString(),approvalAllowed:false,
    blockingReasons:[`terrainPoi/livestock: Ötzi è già passato ${index}`],
    specialistOutputs:[{agentId:'cartographer',jobId:`c${index}`,result:{summary:'è già passato '.repeat(20),
      geometry:{coordinates:Array.from({length:200},(unused,n)=>[11+n/1000,46+index/100000])}}}],...extra});
}
const queueOf=count=>({contractVersion:'1.0.0',updatedAt:'2026-12-14T00:00:00Z',
  items:Array.from({length:count},(unused,index)=>review(index)),publicMutationAllowed:false});
const pageIds=db=>[...db.docs.keys()].filter(id=>id.startsWith(pageDocumentId(QUEUE,'')));

describe('the review queue is kept in pages',()=>{
  test('ten thousand reviews go in and come back, in order, every document under one property',async()=>{
    const db=memoryDb();
    const queue=queueOf(10_000);
    await new FirestoreBackofficeStore({db}).setArtifact(QUEUE,queue);
    const head=db.docs.get(QUEUE);
    // The index is one ordinary document, nowhere near needing shards.
    expect(head.dataEncoding).toBe(ARTIFACT_DATA_ENCODING);
    expect(Buffer.byteLength(head.data,'utf8')).toBeLessThan(SHARD_BYTES/4);
    expect(JSON.parse(head.data)[ITEM_PAGES_KEY].encoding).toBe(ITEM_PAGES_ENCODING);
    for(const id of pageIds(db))expect(Buffer.byteLength(db.docs.get(id).data,'utf8')).toBeLessThanOrEqual(PAGE_BYTES);
    for(const commit of db.commits){
      expect(commit.bytes).toBeLessThanOrEqual(COMMIT_BYTES);
      expect(commit.writes).toBeLessThanOrEqual(COMMIT_WRITES);
    }
    expect(await new FirestoreBackofficeStore({db}).getArtifact(QUEUE)).toEqual(queue);
  });

  test('recording one decision rewrites one page, and a warm reader reads only that page',async()=>{
    const db=memoryDb();
    const writer=new FirestoreBackofficeStore({db});
    const queue=queueOf(3_000);
    await writer.setArtifact(QUEUE,queue);
    const reader=new FirestoreBackofficeStore({db});
    await reader.getArtifact(QUEUE);
    const before=new Set(pageIds(db));
    expect(before.size).toBeGreaterThan(4);

    const writes=writer.usage.writes;
    const next={...queue,items:queue.items.map((item,index)=>(index===1234
      ?{...item,state:'processed',decision:'approve'}:item))};
    await writer.setArtifact(QUEUE,next);
    // One new page, the index, and the page it replaced deleted.
    expect(writer.usage.writes-writes).toBe(3);
    const after=new Set(pageIds(db));
    expect([...after].filter(id=>!before.has(id))).toHaveLength(1);
    expect(after.size).toBe(before.size);

    reader.artifactCache.clear();
    const reads=reader.usage.reads;
    expect(await reader.getArtifact(QUEUE)).toEqual(next);
    expect(reader.usage.reads-reads).toBe(2);
  });

  test('a store that never read the queue still deletes the pages its write replaces',async()=>{
    const db=memoryDb();
    await new FirestoreBackofficeStore({db}).setArtifact(QUEUE,queueOf(1_000));
    await new FirestoreBackofficeStore({db}).setArtifact(QUEUE,queueOf(10));
    const index=JSON.parse(db.docs.get(QUEUE).data)[ITEM_PAGES_KEY];
    expect(pageIds(db).sort()).toEqual(index.pages.filter(Boolean).sort());
    expect(await new FirestoreBackofficeStore({db}).getArtifact(QUEUE)).toEqual(queueOf(10));
  });

  test('a reader that meets a missing page reads again, and refuses rather than return a short queue',async()=>{
    const db=memoryDb();
    await new FirestoreBackofficeStore({db}).setArtifact(QUEUE,queueOf(2_000));
    db.docs.delete(pageIds(db)[0]);
    await expect(new FirestoreBackofficeStore({db}).getArtifact(QUEUE))
      .rejects.toThrow('names pages that are missing or from a different write');
  });

  test('a page that does not hold what the index says is refused, not joined',async()=>{
    const db=memoryDb();
    await new FirestoreBackofficeStore({db}).setArtifact(QUEUE,queueOf(2_000));
    const id=pageIds(db)[0];
    const page=db.docs.get(id);
    db.docs.set(id,{...page,data:JSON.stringify(JSON.parse(page.data).slice(1))});
    await expect(new FirestoreBackofficeStore({db}).getArtifact(QUEUE)).rejects.toThrow();
  });

  test('the queue as it was, in shards, moves to pages on the first write and its shards go',async()=>{
    const db=memoryDb();
    const queue=queueOf(2_500);
    // Written the old way: one value, cut into pieces.
    const old=new FirestoreBackofficeStore({db});
    await old.writeArtifactDocument(QUEUE,queue);
    expect(db.docs.get(QUEUE).dataEncoding).toBe(SHARDED_ARTIFACT_ENCODING);
    const store=new FirestoreBackofficeStore({db});
    expect(await store.getArtifact(QUEUE)).toEqual(queue);
    await store.setArtifact(QUEUE,queue);
    expect(db.docs.get(QUEUE).dataEncoding).toBe(ARTIFACT_DATA_ENCODING);
    expect(db.docs.has(shardDocumentId(QUEUE,1))).toBe(false);
    expect(await new FirestoreBackofficeStore({db}).getArtifact(QUEUE)).toEqual(queue);
  });

  test('two reviews with the same id, and reviews with none, keep their places',async()=>{
    const db=memoryDb();
    const queue={items:[{reviewId:'a',n:1},{n:2},{reviewId:'a',n:3},{candidateId:'c',n:4},{n:5}]};
    await new FirestoreBackofficeStore({db}).setArtifact(QUEUE,queue);
    expect(await new FirestoreBackofficeStore({db}).getArtifact(QUEUE)).toEqual(queue);
  });

  test('an empty queue is an index and no pages',async()=>{
    const db=memoryDb();
    await new FirestoreBackofficeStore({db}).setArtifact(QUEUE,{items:[]});
    expect(pageIds(db)).toEqual([]);
    expect(await new FirestoreBackofficeStore({db}).getArtifact(QUEUE)).toEqual({items:[]});
  });

  test('one review too big for a page refuses the write before anything is written',async()=>{
    const db=memoryDb();
    await expect(new FirestoreBackofficeStore({db}).setArtifact(QUEUE,{items:[{reviewId:'x',blob:'x'.repeat(PAGE_BYTES)}]}))
      .rejects.toThrow(RangeError);
    expect(db.docs.size).toBe(0);
  });

  test('which is why the worker fits each review first: what it writes always stores',async()=>{
    const db=memoryDb();
    const giant={reviewId:'giant',state:'awaiting-human',
      blockingReasons:Array.from({length:1500},(unused,n)=>`terrainPoi/livestock: ${'x'.repeat(900)} ${n}`),
      specialistOutputs:[{agentId:'a',jobId:'jg',result:{summary:'s'}}]};
    const fitted=fitReviewQueue({items:[giant,review(1)]});
    await new FirestoreBackofficeStore({db}).setArtifact(QUEUE,fitted);
    expect((await new FirestoreBackofficeStore({db}).getArtifact(QUEUE)).items).toHaveLength(2);
  });

  test('other artifacts are not paged',async()=>{
    const db=memoryDb();
    await new FirestoreBackofficeStore({db}).setArtifact('hazard-review-queue',{items:[{id:1}]});
    expect(JSON.parse(db.docs.get('hazard-review-queue').data)).toEqual({items:[{id:1}]});
  });

  test('the page count follows the list, and does not flap at a boundary',()=>{
    expect(pageCountFor(10_000)).toBe(1);
    const count=pageCountFor(25_000_000);
    expect(count&(count-1)).toBe(0);
    expect(pageCountFor(25_000_000*1.1,count)).toBe(count);
    expect(pageCountFor(25_000_000*0.9,count)).toBe(count);
    expect(pageCountFor(25_000_000*4,count)).toBeGreaterThan(count);
  });

  test('a page id names its content, so equal pages in two places cannot collide',()=>{
    const a=planItemPages(QUEUE,{items:[{reviewId:'a'}]},'items',null);
    const b=planItemPages(QUEUE,{items:[{reviewId:'a'}]},'items',null);
    expect(a.pages[0].id).toBe(b.pages[0].id);
    const c=planItemPages(QUEUE,{items:[{reviewId:'a',changed:true}]},'items',null);
    expect(c.pages[0].id).not.toBe(a.pages[0].id);
  });

  // The desk reads artifacts in the browser through its own module, which
  // imports Firebase from the CDN and cannot run here; read its source instead.
  test('the desk reads the pages too',()=>{
    const source=fs.readFileSync(path.join(__dirname,'..','backoffice-firebase.js'),'utf8');
    expect(source).toContain(`'${ITEM_PAGES_ENCODING}'`);
    expect(source).toContain(ITEM_PAGES_KEY);
    expect(source).toContain('~page-');
    expect(source).toMatch(/cursors\[bucket\]!==list\.length/);
  });
});
