import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import {
  getAuth, getIdTokenResult, onAuthStateChanged,
  signInWithEmailAndPassword, signOut,
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";
import {
  addDoc, collection, deleteDoc, doc, getDoc, getDocs, getFirestore, limit,
  orderBy, query, serverTimestamp, setDoc, Timestamp, where, writeBatch,
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDnEJKnoDltKwpl4QdhA-qLH3a4ugLd68M",
  // Use Firebase's project-native auth domain for the hosted backoffice. The
  // custom public auth hostname is not the backoffice hosting origin and can
  // make browser sign-in initialization fail even when the page itself loads.
  authDomain: "dolopaws.firebaseapp.com",
  projectId: "dolopaws",
  messagingSenderId: "331415525455",
  appId: "1:331415525455:web:4a714eea0e95dc9a4ff23a",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
let currentUser = null;
let authResolved = false;

function friendlyError(code){
  const messages = {
    'auth/invalid-credential':'The email or password is incorrect.',
    'auth/invalid-email':'Enter a valid email address.',
    'auth/popup-closed-by-user':'The sign-in window was closed before completion.',
    'auth/popup-blocked':'Allow pop-ups for this site, then try again.',
    'auth/too-many-requests':'Sign-in is temporarily limited. Wait a moment and try again.',
  };
  return messages[code] || 'Sign-in could not be completed. Please try again.';
}

// Reading the moderator claim used to mint a brand new token every time, and
// twenty-seven calls go through here -- nine of them while one desk is still
// loading. Firebase rate-limits the token endpoint, the limit arrives as a
// throw, and the throw was caught and returned as null, which every caller
// reads as "not a moderator". A signed-in moderator was therefore sent back to
// the login page for asking too quickly, told she lacked access, and sent round
// again when she signed in.
//
// A claim does not change between clicks. Holding the answer for a few minutes
// is enough to make the storm impossible, and a cached "no" is still refreshed,
// because a claim granted since the token was minted only shows up on a forced
// refresh -- which is the thing the old code was trying to do, everywhere, at
// once.
const CLAIM_TTL_MS=5*60*1000;
let claimCache=null;

function cachedClaim(){
  if(!claimCache||claimCache.uid!==currentUser.uid)return null;
  return Date.now()-claimCache.at<CLAIM_TTL_MS?claimCache:null;
}

/**
 * Whether this user holds the moderator claim, and -- when that cannot be
 * established -- that it could not be established, which is a different answer
 * from no. Callers that only read data may treat both as no; the one that
 * decides whether to send somebody back to the login page may not.
 */
async function moderatorCheck(){
  if(!currentUser)return {ok:false,reason:'signed-out'};
  const cached=cachedClaim();
  if(cached&&cached.moderator)return {ok:true,uid:currentUser.uid};
  try{
    // Read the token Firebase already holds before asking its token endpoint
    // for another one. An established moderator claim does not need a forced
    // refresh on every page navigation, and doing that is what can trip the
    // endpoint's rate limit. A negative answer is refreshed once so a claim
    // granted since the token was minted still becomes visible immediately.
    let token=await getIdTokenResult(currentUser,false);
    let moderator=token.claims?.moderator===true;
    if(!moderator){
      token=await getIdTokenResult(currentUser,true);
      moderator=token.claims?.moderator===true;
    }
    claimCache={uid:currentUser.uid,moderator,at:Date.now()};
    return moderator?{ok:true,uid:currentUser.uid}:{ok:false,reason:'not-moderator'};
  }catch(error){
    // Nothing was learned about this account, so nothing is recorded about it.
    return {ok:false,reason:'check-failed',error:friendlyError(error?.code)};
  }
}

async function moderatorIdentity(){
  const result=await moderatorCheck();
  return result.ok?{uid:result.uid}:null;
}

// An artifact over one Firestore property is written in pieces by the worker
// (firestore-backoffice-store.js, json-shards-v1): the head holds the first
// piece and the count, `<id>~shard-N` the rest, all with one token. Pieces
// from two different writes are read again rather than joined.
async function readArtifactPieces(artifactId,head){
  const shards=await Promise.all(Array.from({length:head.shardCount-1},(_,index)=>
    getDoc(doc(db,'backofficeArtifacts',`${artifactId}~shard-${index+1}`))));
  const pieces=shards.map(shard=>shard.exists()?shard.data():null);
  if(pieces.some(piece=>!piece||piece.shardToken!==head.shardToken))return null;
  return JSON.parse([head.data,...pieces.map(piece=>piece.data)].join(''));
}

// The review queue keeps its items in pages (firestore-backoffice-store.js,
// item-pages-v1): the artifact's document holds an index -- the page ids, and
// for each item in order the page it is on -- and each page is its own
// document named by a hash of its content. So a page read once never changes,
// and the minute refresh reads the index and only the pages that are new.
const pageCache=new Map();

async function assembleItemPages(artifactId,head){
  const index=head.storedItemPages;
  const keep=new Set(index.pages.filter(Boolean));
  for(const key of pageCache.keys())if(key.startsWith(`${artifactId}~page-`)&&!keep.has(key))pageCache.delete(key);
  const wanted=[...keep].filter(pageId=>!pageCache.has(pageId));
  const snapshots=await Promise.all(wanted.map(pageId=>getDoc(doc(db,'backofficeArtifacts',pageId))));
  snapshots.forEach((snapshot,at)=>{
    if(!snapshot.exists())return;
    const page=snapshot.data();
    pageCache.set(wanted[at],page.dataEncoding==='json-v1'?JSON.parse(page.data):page.data);
  });
  const lists=index.pages.map(pageId=>pageId===null?[]:pageCache.get(pageId));
  if(lists.some(list=>!Array.isArray(list)))return null;
  const cursors=lists.map(()=>0);
  const items=[];
  for(const bucket of index.order){
    const list=lists[bucket];
    if(!list||cursors[bucket]>=list.length)return null;
    items.push(list[cursors[bucket]]);cursors[bucket]+=1;
  }
  if(lists.some((list,bucket)=>cursors[bucket]!==list.length))return null;
  const {storedItemPages,...rest}=head;
  return {...rest,[index.field]:items};
}

async function getArtifact(artifactId){
  if(!await moderatorIdentity())return {ok:false,error:'moderator-required',data:null};
  try{
    for(let attempt=0;attempt<3;attempt+=1){
      const snapshot=await getDoc(doc(db,'backofficeArtifacts',artifactId));
      if(!snapshot.exists())return {ok:false,error:'artifact-not-found',data:null};
      const artifact=snapshot.data();
      const head=artifact.dataEncoding!=='json-shards-v1'
        ?(artifact.dataEncoding==='json-v1'?JSON.parse(artifact.data):artifact.data)
        :await readArtifactPieces(artifactId,artifact);
      if(head===null)continue;
      if(!(head&&head.storedItemPages&&head.storedItemPages.encoding==='item-pages-v1'))
        return {ok:true,data:head,updatedAt:artifact.updatedAt||null};
      const data=await assembleItemPages(artifactId,head);
      if(data!==null)return {ok:true,data,updatedAt:artifact.updatedAt||null};
    }
    return {ok:false,error:'artifact-read-failed',data:null};
  }catch(error){console.error('getArtifact failed:',error);return {ok:false,error:'artifact-read-failed',data:null};}
}

async function getRevisionJobs(){
  if(!await moderatorIdentity())return {ok:false,error:'moderator-required',jobs:[]};
  try{
    const snapshot=await getDocs(query(collection(db,'backofficeJobs'),orderBy('createdAt','desc'),limit(100)));
    return {ok:true,jobs:snapshot.docs.map(item=>({id:item.id,...item.data()}))};
  }catch(error){console.error('getRevisionJobs failed:',error);return {ok:false,error:'job-read-failed',jobs:[]};}
}

async function getPublicationReviews(){
  if(!await moderatorIdentity())return {ok:false,error:'moderator-required',reviews:[]};
  try{
    const snapshot=await getDocs(query(collection(db,'backofficePublicationReviews'),orderBy('submittedAt','desc'),limit(100)));
    return {ok:true,reviews:snapshot.docs.map(item=>({id:item.id,...item.data()}))};
  }catch(error){console.error('getPublicationReviews failed:',error);return {ok:false,error:'publication-review-read-failed',reviews:[]};}
}

async function getContentReviews(){
  if(!await moderatorIdentity())return {ok:false,error:'moderator-required',reviews:[]};
  try{
    const snapshot=await getDocs(query(collection(db,'backofficeReviews'),orderBy('submittedAt','desc'),limit(100)));
    return {ok:true,reviews:snapshot.docs.map(item=>({id:item.id,...item.data()}))};
  }catch(error){console.error('getContentReviews failed:',error);return {ok:false,error:'content-review-read-failed',reviews:[]};}
}

// Only thirty receipts are ever rendered, so reading twenty per stream was buying
// rows that are discarded immediately.
const DECISION_HISTORY_PER_SOURCE=6;

async function getDecisionHistory(){
  if(!await moderatorIdentity())return {ok:false,error:'moderator-required',decisions:[]};
  try{
    const sources=[['backofficeDossierReviews','dossier'],['backofficeRouteReviews','route'],['backofficeReviews','content'],['backofficePublicationReviews','publication'],['backofficeNewTrailReviews','new-trail'],['backofficeHazardReviews','hazard'],['backofficeEditorialReviews','editorial'],['backofficeNewsletterReviews','newsletter'],['backofficeAnalystReviews','analyst']];
    const snapshots=await Promise.all(sources.map(([name])=>getDocs(query(collection(db,name),orderBy('submittedAt','desc'),limit(DECISION_HISTORY_PER_SOURCE)))));
    const decisions=snapshots.flatMap((snapshot,index)=>snapshot.docs.map(item=>({id:item.id,stream:sources[index][1],...item.data()})))
      .sort((a,b)=>(b.submittedAt?.seconds||0)-(a.submittedAt?.seconds||0)).slice(0,30);
    return {ok:true,decisions};
  }catch(error){console.error('getDecisionHistory failed:',error);return {ok:false,error:'decision-history-read-failed',decisions:[]};}
}

async function getNewTrailReviews(){
  if(!await moderatorIdentity())return {ok:false,error:'moderator-required',reviews:[]};
  try{const snapshot=await getDocs(query(collection(db,'backofficeNewTrailReviews'),orderBy('submittedAt','desc'),limit(100)));return {ok:true,reviews:snapshot.docs.map(item=>({id:item.id,...item.data()}))};}
  catch(error){console.error('getNewTrailReviews failed:',error);return {ok:false,error:'new-trail-review-read-failed',reviews:[]};}
}

// Why a write failed, in the words the desk can show. A moderator pressing a
// button needs to know whether they are signed out, offline, or refused by the
// rules -- and so does anyone debugging it later. The name of the call that
// failed says none of those, and every submit here reported only that.
function writeFailure(scope,error){
  // error.code is the informative part -- 'permission-denied', 'unavailable'.
  // error.name is 'Error' on anything ordinary, which says less than nothing.
  const code=String(error&&error.code||'').trim();
  const detail=String(error&&error.message||'').replace(/\s+/g,' ').trim().slice(0,200);
  return {ok:false,error:code?`${scope}: ${code}`:(detail?`${scope}: ${detail}`:scope),code:code||null,detail:detail||null};
}

async function submitNewTrailReview(input){
  const moderator=await moderatorIdentity();if(!moderator)return {ok:false,error:'moderator-required'};
  try{const review=await addDoc(collection(db,'backofficeNewTrailReviews'),{contractVersion:'1.0.0',type:'new-trail-selection',status:'queued',candidateId:String(input.candidateId||''),action:String(input.action||''),note:String(input.note||'').trim().slice(0,1200),submittedAt:serverTimestamp(),submittedBy:moderator.uid,publicMutationAllowed:false});return {ok:true,reviewId:review.id,status:'queued'};}
  catch(error){console.error('submitNewTrailReview failed:',error);return writeFailure('new-trail-review-submit-failed',error);}
}

async function getHazardReviews(){
  if(!await moderatorIdentity())return {ok:false,error:'moderator-required',reviews:[]};
  try{const snapshot=await getDocs(query(collection(db,'backofficeHazardReviews'),orderBy('submittedAt','desc'),limit(100)));return {ok:true,reviews:snapshot.docs.map(item=>({id:item.id,...item.data()}))};}
  catch(error){console.error('getHazardReviews failed:',error);return {ok:false,error:'hazard-review-read-failed',reviews:[]};}
}

async function submitHazardReview(input){
  const moderator=await moderatorIdentity();if(!moderator)return {ok:false,error:'moderator-required'};
  try{const review=await addDoc(collection(db,'backofficeHazardReviews'),{contractVersion:'1.0.0',type:'hazard-resolution-review',status:'queued',hazardId:String(input.hazardId||''),action:String(input.action||''),note:String(input.note||'').trim().slice(0,1000),submittedAt:serverTimestamp(),submittedBy:moderator.uid,publicMutationAllowed:false});return {ok:true,reviewId:review.id,status:'queued'};}
  catch(error){console.error('submitHazardReview failed:',error);return writeFailure('hazard-review-submit-failed',error);}
}

async function submitTrailReview(payload){
  const moderator=await moderatorIdentity();
  if(!moderator)return {ok:false,error:'moderator-required'};
  if(payload?.gate!=='content-review'||!Array.isArray(payload.decisions)||!payload.decisions.length){
    return {ok:false,error:'decisions-required'};
  }
  try{
    const review=await addDoc(collection(db,'backofficeReviews'),{
      contractVersion:'1.0.0',type:'verified-trail-content-review',gate:'content-review',status:'queued',
      decisions:payload.decisions,submittedAt:serverTimestamp(),submittedBy:moderator.uid,publicMutationAllowed:false,
    });
    return {ok:true,reviewId:review.id,status:'queued'};
  }catch(error){console.error('submitTrailReview failed:',error);return writeFailure('review-submit-failed',error);}
}

async function getEditorialReviews(){
  if(!await moderatorIdentity())return {ok:false,error:'moderator-required',reviews:[]};
  try{const snapshot=await getDocs(query(collection(db,'backofficeEditorialReviews'),orderBy('submittedAt','desc'),limit(100)));return {ok:true,reviews:snapshot.docs.map(item=>({id:item.id,...item.data()}))};}
  catch(error){console.error('getEditorialReviews failed:',error);return {ok:false,error:'editorial-review-read-failed',reviews:[]};}
}

async function submitEditorialReview(input){
  const moderator=await moderatorIdentity();if(!moderator)return {ok:false,error:'moderator-required'};
  try{const review=await addDoc(collection(db,'backofficeEditorialReviews'),{contractVersion:'1.0.0',type:'website-editorial-review',status:'queued',packetGeneratedAt:String(input.packetGeneratedAt||''),sourceRef:String(input.sourceRef||''),action:String(input.action||''),note:String(input.note||'').trim().slice(0,1500),edits:Array.isArray(input.edits)?input.edits.slice(0,20):[],submittedAt:serverTimestamp(),submittedBy:moderator.uid,publicMutationAllowed:false});return {ok:true,reviewId:review.id,status:'queued'};}
  catch(error){console.error('submitEditorialReview failed:',error);return writeFailure('editorial-review-submit-failed',error);}
}

async function getNewsletterReviews(){
  if(!await moderatorIdentity())return {ok:false,error:'moderator-required',reviews:[]};
  try{const snapshot=await getDocs(query(collection(db,'backofficeNewsletterReviews'),orderBy('submittedAt','desc'),limit(100)));return {ok:true,reviews:snapshot.docs.map(item=>({id:item.id,...item.data()}))};}
  catch(error){console.error('getNewsletterReviews failed:',error);return {ok:false,error:'newsletter-review-read-failed',reviews:[]};}
}

async function submitNewsletterReview(input){
  const moderator=await moderatorIdentity();if(!moderator)return {ok:false,error:'moderator-required'};
  try{const review=await addDoc(collection(db,'backofficeNewsletterReviews'),{contractVersion:'1.0.0',type:'newsletter-issue-review',status:'queued',packetGeneratedAt:String(input.packetGeneratedAt||''),action:String(input.action||''),note:String(input.note||'').trim().slice(0,1500),submittedAt:serverTimestamp(),submittedBy:moderator.uid,publicMutationAllowed:false});return {ok:true,reviewId:review.id,status:'queued'};}
  catch(error){console.error('submitNewsletterReview failed:',error);return writeFailure('newsletter-review-submit-failed',error);}
}

async function getAnalystReviews(){
  if(!await moderatorIdentity())return {ok:false,error:'moderator-required',reviews:[]};
  try{const snapshot=await getDocs(query(collection(db,'backofficeAnalystReviews'),orderBy('submittedAt','desc'),limit(150)));return {ok:true,reviews:snapshot.docs.map(item=>({id:item.id,...item.data()}))};}
  catch(error){console.error('getAnalystReviews failed:',error);return {ok:false,error:'analyst-review-read-failed',reviews:[]};}
}

async function submitAnalystReview(input){
  const moderator=await moderatorIdentity();if(!moderator)return {ok:false,error:'moderator-required'};
  try{const review=await addDoc(collection(db,'backofficeAnalystReviews'),{contractVersion:'1.0.0',type:'analyst-opportunity-review',status:'queued',subjectType:String(input.subjectType||'idea'),ideaId:String(input.ideaId||''),action:String(input.action||''),note:String(input.note||'').trim().slice(0,1500),submittedAt:serverTimestamp(),submittedBy:moderator.uid,publicMutationAllowed:false,implementationAuthorized:false});return {ok:true,reviewId:review.id,status:'queued'};}
  catch(error){console.error('submitAnalystReview failed:',error);return writeFailure('analyst-review-submit-failed',error);}
}

async function submitPublicationReview(input){
  const moderator=await moderatorIdentity();
  if(!moderator)return {ok:false,error:'moderator-required'};
  try{
    const review=await addDoc(collection(db,'backofficePublicationReviews'),{
      contractVersion:'1.0.0',type:'verified-trail-publication-review',status:'queued',
      candidateId:String(input.candidateId||''),action:String(input.action||''),
      note:String(input.note||'').trim().slice(0,1500),submittedAt:serverTimestamp(),
      submittedBy:moderator.uid,publicMutationAllowed:false,
    });
    return {ok:true,reviewId:review.id,status:'queued'};
  }catch(error){console.error('submitPublicationReview failed:',error);return writeFailure('publication-review-submit-failed',error);}
}

// Requests from the trail board. Saved here, carried out by the ORMA trail
// requests workflow, which dispatches the worker or the requeue job.
const TRAIL_REQUEST_ACTIONS=['start','prioritise','resurvey','retry-publication','reconsider'];
async function submitTrailRequest(input){
  const moderator=await moderatorIdentity();
  if(!moderator)return {ok:false,error:'moderator-required'};
  const action=String(input?.action||'');
  if(!TRAIL_REQUEST_ACTIONS.includes(action))return {ok:false,error:'unknown-action'};
  try{
    const ref=await addDoc(collection(db,'backofficeTrailRequests'),{
      contractVersion:'1.0.0',type:'trail-request',status:'queued',
      trailId:String(input.trailId||''),trailName:String(input.trailName||input.trailId||'').slice(0,160),
      action,submittedAt:serverTimestamp(),submittedBy:moderator.uid,
      submittedByEmail:String(currentUser?.email||'moderator').slice(0,200),publicMutationAllowed:false,
    });
    return {ok:true,requestId:ref.id,status:'queued'};
  }catch(error){console.error('submitTrailRequest failed:',error);return writeFailure('trail-request-submit-failed',error);}
}

// The newest requests, for the board's status chips. One read per request.
async function getTrailRequests(count=40){
  if(!await moderatorIdentity())return {ok:false,error:'moderator-required',requests:[]};
  try{
    const snapshot=await getDocs(query(collection(db,'backofficeTrailRequests'),orderBy('submittedAt','desc'),limit(count)));
    return {ok:true,requests:snapshot.docs.map(item=>({id:item.id,...item.data()}))};
  }catch(error){console.error('getTrailRequests failed:',error);return {ok:false,error:'trail-requests-read-failed',requests:[]};}
}

// Photo requests: one document per walk, saved over as the work moves on. A
// moderator records where a photograph is and under what terms; publishing it
// is a separate, reviewed change to the site.
const PHOTO_REQUEST_STATUSES=['open','claimed','photo-ready','cant-get'];
const PHOTO_LICENCES=['','own-photo','permission','cc0','cc-by','cc-by-sa'];
async function savePhotoRequest(input){
  const moderator=await moderatorIdentity();
  if(!moderator)return {ok:false,error:'moderator-required'};
  const trailId=String(input?.trailId||'');const status=String(input?.status||'');const licence=String(input?.licence||'');
  if(!trailId||!PHOTO_REQUEST_STATUSES.includes(status)||!PHOTO_LICENCES.includes(licence))return {ok:false,error:'invalid-photo-request'};
  try{
    await setDoc(doc(db,'backofficePhotoRequests',trailId),{
      contractVersion:'1.0.0',type:'photo-request',trailId,
      trailName:String(input.trailName||trailId).slice(0,160),status,licence,
      photoUrl:String(input.photoUrl||'').trim().slice(0,1000),credit:String(input.credit||'').trim().slice(0,200),
      note:String(input.note||'').trim().slice(0,1500),updatedAt:serverTimestamp(),
      updatedBy:moderator.uid,publicMutationAllowed:false,
    });
    return {ok:true};
  }catch(error){console.error('savePhotoRequest failed:',error);return writeFailure('photo-request-save-failed',error);}
}

async function getPhotoRequests(count=2000){
  if(!await moderatorIdentity())return {ok:false,error:'moderator-required',requests:[]};
  try{
    const snapshot=await getDocs(query(collection(db,'backofficePhotoRequests'),orderBy('updatedAt','desc'),limit(count)));
    return {ok:true,requests:snapshot.docs.map(item=>({id:item.id,...item.data()}))};
  }catch(error){console.error('getPhotoRequests failed:',error);return {ok:false,error:'photo-requests-read-failed',requests:[]};}
}

async function submitDossierReview(input){
  const moderator=await moderatorIdentity();
  if(!moderator)return {ok:false,error:'moderator-required'};
  try{
    const review=await addDoc(collection(db,'backofficeDossierReviews'),{
      contractVersion:'1.0.0',type:'trail-dossier-review',status:'queued',
      reviewId:String(input.reviewId||''),candidateId:String(input.candidateId||''),
      action:String(input.action||''),targetAgent:String(input.targetAgent||''),
      note:String(input.note||'').trim().slice(0,1500),
      // Blockers the moderator judged not to stop verification, each with why.
      // Bounded here so a malformed desk state cannot write an unbounded list.
      acceptedBlockers:(Array.isArray(input.acceptedBlockers)?input.acceptedBlockers:[])
        .slice(0,50)
        .map(entry=>({blocker:String(entry?.blocker||'').slice(0,300),
          reason:String(entry?.reason||'').trim().slice(0,300)}))
        .filter(entry=>entry.blocker&&entry.reason),
      submittedAt:serverTimestamp(),
      submittedBy:moderator.uid,publicMutationAllowed:false,
    });
    return {ok:true,reviewId:review.id,status:'queued'};
  }catch(error){console.error('submitDossierReview failed:',error);return writeFailure('dossier-review-submit-failed',error);}
}

async function getRouteReviews(){
  if(!await moderatorIdentity())return {ok:false,error:'moderator-required',reviews:[]};
  try{const snapshot=await getDocs(query(collection(db,'backofficeRouteReviews'),orderBy('submittedAt','desc'),limit(100)));return {ok:true,reviews:snapshot.docs.map(item=>({id:item.id,...item.data()}))};}
  catch(error){console.error('getRouteReviews failed:',error);return {ok:false,error:'route-review-read-failed',reviews:[]};}
}

async function submitRouteReview(input){
  const moderator=await moderatorIdentity();
  if(!moderator)return {ok:false,error:'moderator-required'};
  try{
    const review=await addDoc(collection(db,'backofficeRouteReviews'),{
      contractVersion:'1.0.0',type:'route-choice-review',status:'queued',
      candidateId:String(input.candidateId||''),action:String(input.action||''),
      proposalIds:Array.isArray(input.proposalIds)?input.proposalIds.map(id=>String(id)).slice(0,6):[],
      note:String(input.note||'').trim().slice(0,1500),submittedAt:serverTimestamp(),
      submittedBy:moderator.uid,publicMutationAllowed:false,
    });
    return {ok:true,reviewId:review.id,status:'queued'};
  }catch(error){console.error('submitRouteReview failed:',error);return writeFailure('route-review-submit-failed',error);}
}

const MODERATION_COLLECTIONS={flag:'flags',review:'reviews',photo:'trailPhotos',placeDog:'placeDogReports',correction:'trailCorrections'};
// The moderation desk is a working queue, not an exhaustive export. Reading every
// visible flag on every refresh grew without bound and exhausted the daily Firestore
// read quota, which starved the hazard watch.
const MODERATION_QUEUE_LIMIT=200;

function moderationItem(type,snapshot,reportReasons=[],reportIds=[]){
  const data=snapshot.data();
  return {type,id:snapshot.id,trailId:data.trailId||null,targetId:data.placeId||data.trailId||snapshot.id,authorUid:data.uid,status:data.status,createdAt:data.createdAt,
    content:{type:data.type||null,km:typeof data.km==='number'?data.km:null,rating:typeof data.rating==='number'?data.rating:null,
      text:data.text||null,hikedOn:data.hikedOn||null,image:data.image||null,caption:data.caption||null,
      placeName:data.placeName||null,topic:data.topic||null,trailName:data.trailName||null,placeType:data.placeType||null,policy:data.policy||null,evidence:data.evidence||null,note:data.note||null,
      confirmationSource:data.confirmationSource||null,confirmations:Number(data.confirmations)||0,disputes:Number(data.disputes)||0,
      expiresAt:data.expiresAt||null,lifecyclePresent:data.confirmationSource!=null&&data.confirmations!=null&&data.disputes!=null&&data.expiresAt!=null},
    reportReasons,reportIds};
}

async function getModerationQueue(){
  if(!await moderatorIdentity())return {ok:false,error:'moderator-required',items:[]};
  try{
    const types=Object.keys(MODERATION_COLLECTIONS);
    const [contentResults,reportResult]=await Promise.all([
      Promise.all(types.map(async type=>{
        const queueStates=type==='flag'?['pending','visible','reported','hidden','removed']:['pending','reported','hidden','removed'];
        const snapshot=await getDocs(query(collection(db,MODERATION_COLLECTIONS[type]),where('status','in',queueStates),limit(MODERATION_QUEUE_LIMIT)));
        return snapshot.docs.map(item=>moderationItem(type,item)).filter(item=>type!=='flag'||item.status!=='visible'||
          !item.content.lifecyclePresent||!item.content.expiresAt||item.content.expiresAt.toMillis()<=Date.now());
      })),
      getDocs(query(collection(db,'reports'),where('status','==','open'),limit(MODERATION_QUEUE_LIMIT))),
    ]);
    const openReports=reportResult.docs.map(item=>({id:item.id,...item.data()}));
    const byTarget=new Map();
    openReports.forEach(report=>{
      const key=`${report.targetType}:${report.targetId}`;
      const group=byTarget.get(key)||{reasons:[],ids:[]};
      group.reasons.push({text:String(report.reason||'').slice(0,200),createdAt:report.createdAt||null});
      group.ids.push(report.id);byTarget.set(key,group);
    });
    const items=contentResults.flat();const existing=new Set(items.map(item=>`${item.type}:${item.id}`));
    for(const [key,reports] of byTarget){
      const separator=key.indexOf(':');const type=key.slice(0,separator);const id=key.slice(separator+1);
      if(existing.has(key)||!MODERATION_COLLECTIONS[type])continue;
      const target=await getDoc(doc(db,MODERATION_COLLECTIONS[type],id));
      if(target.exists())items.push(moderationItem(type,target,reports.reasons,reports.ids));
    }
    items.forEach(item=>{const reports=byTarget.get(`${item.type}:${item.id}`);if(reports){item.reportReasons=reports.reasons;item.reportIds=reports.ids;}});
    items.sort((a,b)=>(b.createdAt?.toMillis?.()||0)-(a.createdAt?.toMillis?.()||0));
    return {ok:true,items};
  }catch(error){console.error('getModerationQueue failed:',error);return {ok:false,error:'queue-unavailable',items:[]};}
}

async function moderateContent(item,toStatus,reason,options={}){
  const moderator=await moderatorIdentity();
  if(!moderator||!item||!MODERATION_COLLECTIONS[item.type])return {ok:false,error:'moderator-required'};
  const allowed={pending:['visible','hidden','removed'],visible:['visible','hidden','removed'],reported:['visible','hidden','removed'],hidden:['visible','removed'],removed:['visible']};
  if(!allowed[item.status]||!allowed[item.status].includes(toStatus))return {ok:false,error:'invalid-transition'};
  try{
    const batch=writeBatch(db);
    const confirmationSource=item.type==='flag'&&['community','dolopaws-reviewed','official'].includes(options.confirmationSource)?options.confirmationSource:null;
    const needsLifecycle=item.type==='flag'&&!item.content.lifecyclePresent;
    if(item.status!==toStatus||confirmationSource||needsLifecycle){
      const update={status:toStatus,moderatedAt:serverTimestamp(),moderatedBy:moderator.uid};
      if(item.type==='flag'&&(confirmationSource||needsLifecycle)){
        const expiry=window.DoloPawsCommunityStates?.hazardExpiryDate
          ?window.DoloPawsCommunityStates.hazardExpiryDate(item.content.type)
          :new Date(Date.now()+30*24*3600*1000);
        update.confirmationSource=confirmationSource||'community';
        if(needsLifecycle){update.confirmations=0;update.disputes=0;}
        if(update.confirmationSource!=='community'){update.confirmedAt=serverTimestamp();update.confirmedBy=moderator.uid;}
        update.expiresAt=Timestamp.fromDate(expiry);
      }
      batch.update(doc(db,MODERATION_COLLECTIONS[item.type],item.id),update);
    }
    const auditRef=doc(collection(db,'moderationAudit'));
    const audit={contentType:item.type,contentId:item.id,targetId:item.targetId,authorUid:item.authorUid,fromStatus:item.status,toStatus,
      moderatorUid:moderator.uid,reason:String(reason||'').slice(0,300),createdAt:serverTimestamp()};
    if(item.trailId)audit.trailId=item.trailId;
    batch.set(auditRef,audit);
    for(const reportId of item.reportIds||[])batch.update(doc(db,'reports',reportId),{status:toStatus==='visible'?'dismissed':'actioned',resolvedAt:serverTimestamp(),resolvedBy:moderator.uid});
    await batch.commit();return {ok:true,auditId:auditRef.id};
  }catch(error){console.error('moderateContent failed:',error);return writeFailure('decision-failed',error);}
}

async function getSiteNotices(){
  if(!await moderatorIdentity())return {ok:false,error:'moderator-required',notices:[]};
  try{const snapshot=await getDocs(query(collection(db,'siteNotices'),orderBy('createdAt','desc'),limit(10)));return {ok:true,notices:snapshot.docs.map(item=>({id:item.id,...item.data()}))};}
  catch(error){console.error('getSiteNotices failed:',error);return {ok:false,error:'notice-read-failed',notices:[]};}
}

async function addSiteNotice(notice){
  if(!await moderatorIdentity())return {ok:false,error:'moderator-required'};
  try{const ref=await addDoc(collection(db,'siteNotices'),{title:String(notice.title||'').slice(0,80),body:String(notice.body||'').slice(0,280),
    href:notice.href?String(notice.href).slice(0,200):null,type:['news','trail','safety'].includes(notice.type)?notice.type:'news',createdAt:serverTimestamp(),
    expiresAt:Number.isFinite(notice.expiresDays)?Timestamp.fromMillis(Date.now()+notice.expiresDays*864e5):null});return {ok:true,id:ref.id};}
  catch(error){console.error('addSiteNotice failed:',error);return writeFailure('notice-create-failed',error);}
}

async function deleteSiteNotice(noticeId){
  if(!await moderatorIdentity())return {ok:false,error:'moderator-required'};
  try{await deleteDoc(doc(db,'siteNotices',String(noticeId)));return {ok:true};}
  catch(error){console.error('deleteSiteNotice failed:',error);return writeFailure('notice-delete-failed',error);}
}

window.DoloPawsAuth={
  get currentUser(){return currentUser;},
  get authResolved(){return authResolved;},
  async signIn(email,password){
    try{const result=await signInWithEmailAndPassword(auth,email,password);currentUser=result.user;return {ok:true};}
    catch(error){return {ok:false,code:error.code||'auth/unknown',message:friendlyError(error.code)};}
  },
  async logOut(){await signOut(auth);currentUser=null;},
};
window.DoloPawsModeration={getModeratorStatus:moderatorCheck,getQueue:getModerationQueue,decide:moderateContent,getSiteNotices,addSiteNotice,deleteSiteNotice};
window.ORMABackoffice={getArtifact,getPhotoRequests,savePhotoRequest,getTrailRequests,submitTrailRequest,getRevisionJobs,getPublicationReviews,getContentReviews,getDecisionHistory,getNewTrailReviews,getHazardReviews,getEditorialReviews,getNewsletterReviews,getAnalystReviews,getModerationQueue,moderateContent,submitTrailReview,submitPublicationReview,submitDossierReview,getRouteReviews,submitRouteReview,submitNewTrailReview,submitHazardReview,submitEditorialReview,submitNewsletterReview,submitAnalystReview};

onAuthStateChanged(auth,user=>{
  currentUser=user;
  if(!authResolved){
    authResolved=true;
    window.DoloPawsAuthReady=true;
    window.dispatchEvent(new CustomEvent('dolopaws-auth-ready'));
  }
});
