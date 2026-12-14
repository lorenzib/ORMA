'use strict';

const {specialistJob}=require('./apply-dossier-review');
const {fitReviewQueue}=require('./review-queue-compaction');
const {summarize}=require('./build-live-orchestration');
const {routeGuidanceBlockingReasons,routeGuidanceContractStale,ROUTE_GUIDANCE_CONTRACT,
  ROUTE_GUIDANCE_CLAIM_IDS,dossierBlockingReasons,currentBlockingReasons}=require('./compile-verified-dossier');
const {
  MAX_AUTOMATED_ATTEMPTS,ceilingFor,resolutionCandidates,ensureResolutionEntries,pendingAttempt,
  completedAttempts,reconcileCompletedAttempt,addQueuedAttempt,attemptStrategyText,
  settleOverOptionalBudget,
}=require('./claim-resolution');
const {placesOnRoute,categoriesTheMapFoundNothingFor}=require('./places-on-route');
const {loadMappedFeatures}=require('./run-trail-specialist');
const {SAFETY_AGENTS,inSafetyResearch,unreadDocuments}=require('./safety-research-lane');

const BASE_AGENTS=Object.freeze(['logistics','regulatoryRanger','terrainPoi']);

/**
 * Whether this trail's directions are settled without any agent having spoken.
 *
 * The four route claims are the only unwaivable ones, and since the map and
 * ORMA's own record learned to answer them, a trail can have all four settled
 * from its geometry survey alone -- which is free and deterministic. Measured
 * on 15 October 2026: 152 of the catalogue's 162 trails hold everything those
 * four need, and no model has to be asked.
 *
 * Everything else an agent researches is optional, and the evidence policy
 * accepts it as unknown once research runs out. So a trail in that position is
 * not waiting to find out whether it can be verified. It is waiting to find out
 * how full its page will be, and the seal was queued behind that.
 *
 * It cost the whole catalogue its throughput. Eight stages and about eight
 * jobs per trail, three worker passes a day: four trails a day, forty days for
 * 162, and three months for a thousand. Five of those jobs are model calls
 * producing detail that half the time comes back unknown -- and on 16 October
 * they could not run at all, because the credits had gone, while the seven
 * trails they were blocking needed nothing from them.
 */
function directionsSettledWithoutAgents(outputs,catalogueTrail){
  if(!outputs.length||!outputs.some(output=>output.agentId==='cartographer'))return false;
  // Asked of the geometry survey alone. An agent's answer is better and wins
  // wherever one exists, but nothing here waits for one.
  return !routeGuidanceBlockingReasons(outputs,catalogueTrail?{trail:catalogueTrail}:{}).length;
}

function timeValue(value){if(!value)return 0;if(typeof value.toMillis==='function')return value.toMillis();if(Number.isFinite(value.seconds))return value.seconds*1000;return new Date(value).valueOf()||0;}

/**
 * Whether a job is evidence from after the trail was sent back for another look.
 *
 * A reconsidered trail returns to the audit that rejected it with a fresh pass
 * queued, and the fresh pass has not run yet. `latest()` returns the newest
 * COMPLETED job, which at that moment is still the one that produced the
 * rejection -- so the gate reopened on the old verdict and rejected the trail
 * again before the new audit ever ran. Twenty trails went back on 13 October
 * and all twenty were re-rejected in the next pass, for that reason alone.
 *
 * A trail must not advance on the evidence that sent it back.
 */
function afterReconsideration(trail,job){
  if(!trail||!trail.reconsideredAt||!job)return true;
  return timeValue(job.completedAt||job.createdAt)>=timeValue(trail.reconsideredAt);
}

function latest(jobs,candidateId,agentId,status='completed'){
  return jobs.filter(job=>job.candidateId===candidateId&&job.agentId===agentId&&job.status===status)
    .sort((a,b)=>timeValue(b.completedAt||b.createdAt)-timeValue(a.completedAt||a.createdAt))[0]||null;
}


function resolutionLedger(trail){return Object.values(trail.claimResolution||{});}

function queueProvenanceAudit(trail,jobs,queued,at){
  const base=BASE_AGENTS.map(agent=>latest(jobs,trail.candidateId,agent));
  if(base.some(job=>!job))return false;
  const attempt=(trail.attempts.evidenceLibrarian||0)+1;trail.attempts.evidenceLibrarian=attempt;
  const job=specialistJob(trail,{agentId:'evidenceLibrarian',action:'audit-specialist-evidence',claimIds:['provenance']},attempt,at);
  job.inputRefs=base.map(item=>`firestore:trail-specialist-output-${item.id}`);
  queued.push(job);trail.jobIds.push(job.id);trail.state='provenance-audit';trail.stage='source-provenance-audit';trail.updatedAt=at;
  return true;
}

// The latest completed job by an agent since a moment. A safety-lane trail may
// carry a ranger answer from before it was sent back; the gate it returns to
// must be built from the answer it was sent back for.
function latestSince(jobs,candidateId,agentId,since){
  const after=timeValue(since);
  return jobs.filter(job=>job.candidateId===candidateId&&job.agentId===agentId&&job.status==='completed'
      &&timeValue(job.createdAt)>=after)
    .sort((a,b)=>timeValue(b.completedAt||b.createdAt)-timeValue(a.completedAt||a.createdAt))[0]||null;
}

/**
 * Return a safety-lane trail to the dossier gate.
 *
 * The survey that settled its directions goes back with the new research, so
 * the gate judges route guidance on exactly what it was approved on before,
 * and the dossier compiled from it keeps the directions while gaining the
 * safety categories. The Librarian and the red team are not asked: they audit
 * a route dossier, and this pass changes nothing they would read.
 */
async function openSafetyGate(store,trail,jobs,nextQueue,catalogueTrail,at){
  const since=trail.safetyResearch.requestedAt;
  const survey=latest(jobs,trail.candidateId,'cartographer');
  const answered=SAFETY_AGENTS.map(agent=>latestSince(jobs,trail.candidateId,agent,since));
  if(!survey||answered.some(job=>!job))return false;
  const outputs=[];
  for(const job of [survey,...answered]){
    const result=await store.getArtifact(`trail-specialist-output-${job.id}`);
    if(result)outputs.push({agentId:job.agentId,jobId:job.id,result});
  }
  if(outputs.length!==answered.length+1)return false;
  const blockingReasons=dossierBlockingReasons(outputs,catalogueTrail?{trail:catalogueTrail}:{});
  const last=answered.sort((a,b)=>timeValue(b.completedAt||b.createdAt)-timeValue(a.completedAt||a.createdAt))[0];
  trail.safetyResearch.handAudit=unreadDocuments(outputs);
  trail.state='dossier-human-gate';trail.stage='safety-research-dossier';trail.currentJobId=last.id;
  trail.gate={id:'dossier-approval',status:'awaiting-human',openedAt:at};trail.updatedAt=at;
  nextQueue.items.push({reviewId:`dossier-approval-${trail.candidateId}-${last.id}`,candidateId:trail.candidateId,
    trailId:trail.trailId,trailName:trail.trailName,gateType:'dossier-approval',state:'awaiting-human',openedAt:at,
    approvalAllowed:!blockingReasons.length,blockingReasons,sourceTrail:trail.sourceTrail,specialistOutputs:outputs,
    claimResolution:resolutionLedger(trail),
    allowedActions:['approve','request-revision','reject'],publicMutationAllowed:false});
  return true;
}

function queueClaimResolution(trail,entry,jobs,queued,at){
  const executionAttempt=(trail.attempts[entry.agentId]||0)+1;trail.attempts[entry.agentId]=executionAttempt;
  const job=specialistJob(trail,{agentId:entry.agentId,action:'resolve-unresolved-claim',claimIds:[entry.claimId]},executionAttempt,at);
  const attempt=addQueuedAttempt(entry,job,at);
  job.jobType='trail-claim-resolution';job.resolutionAttempt=attempt.attemptNumber;
  // The claim's own ladder, not the longest one: the agent is told how many
  // looks it has, and "attempt 3 of 5" on a claim that retires at three is a
  // promise of two more searches that will never be asked for.
  job.maximumResolutionAttempts=ceilingFor(entry.claimId);job.resolutionKey=entry.key;
  // The wording comes from the strategy table, not from the stored attempt.
  const wording=attemptStrategyText(attempt);
  job.resolutionStrategy=attempt.strategy;job.resolutionStrategyLabel=wording.label;
  job.resolutionInstruction=wording.instruction;job.notBefore=attempt.notBefore;
  job.inputRefs=[...new Set([...(job.inputRefs||[]),entry.latestOutputRef].filter(Boolean))];
  queued.push(job);trail.jobIds.push(job.id);return job;
}

async function reconcileResolutionAttempts(store,trail,jobs,at){
  let changed=false;
  for(const entry of resolutionLedger(trail)){
    for(const attempt of entry.attempts||[]){
      if(attempt.status!=='queued')continue;
      const job=jobs.find(item=>item.id===attempt.jobId&&item.status==='completed');if(!job)continue;
      const result=await store.getArtifact(`trail-specialist-output-${job.id}`);if(!result)continue;
      if(reconcileCompletedAttempt(entry,job,result,at))changed=true;
    }
  }
  return changed;
}

// Every job an orchestrated trail can reference is recorded on the trail itself, so
// the advance pass never needs a collection-wide scan. Falls back to the old status
// query for stores that predate id-based fetching (the local file store and tests).
function orchestrationJobIds(state){
  const ids=[];
  for(const trail of state?.trails||[]){
    ids.push(...(trail.jobIds||[]));
    if(trail.pendingRevisionJobId)ids.push(trail.pendingRevisionJobId);
    for(const entry of Object.values(trail.claimResolution||{})){
      for(const attempt of entry.attempts||[])if(attempt.jobId)ids.push(attempt.jobId);
    }
  }
  return [...new Set(ids)];
}

async function orchestrationJobs(store,state){
  if(typeof store.getJobsByIds!=='function'){
    return store.listJobs(['queued','running','completed','ready-for-review','blocked','approved','rejected','revision-requested']);
  }
  return store.getJobsByIds(orchestrationJobIds(state));
}


const GATE_STATES=Object.freeze({'geometry-human-gate':'geometry-approval','dossier-human-gate':'dossier-approval'});
// A review item embeds the full specialist evidence until the queue is fitted on
// write. Restoring every stranded trail at once once overflowed a 1 MiB document
// and failed the whole worker pass, so one pass restores at most this many bytes
// of reviews and the next pass carries on. It counts only what this pass adds:
// measured against the whole queue, as it was until 14 December 2026, a queue
// past 800 KB -- about 350 waiting reviews -- could never restore anything again.
// The queue itself has no whole-catalogue ceiling now; the store pages it.
const REVIEW_QUEUE_SAFE_BYTES=800000;
const RESOLVED_REVIEWS_KEPT=25;

// Resolved review items were never removed, so the queue grew without bound until
// it filled its 1 MiB document and left no room for the trails still waiting. The
// durable receipt of a decision lives in backofficeDossierReviews, not here; this
// queue only needs the open work plus recent context.
function pruneResolvedReviews(queue,keep=RESOLVED_REVIEWS_KEPT){
  const items=queue.items||[];
  const open=items.filter(item=>item.state==='awaiting-human');
  const resolved=items.filter(item=>item.state!=='awaiting-human')
    .sort((a,b)=>String(a.openedAt||'').localeCompare(String(b.openedAt||'')));
  const dropped=Math.max(0,resolved.length-keep);
  return {items:[...resolved.slice(dropped),...open],dropped};
}

// A review item is written once, at the moment a trail enters a gate. No branch
// below matches a trail that is already parked at one, so if the item is ever
// consumed, superseded or lost, the trail waits forever: the orchestration says
// "awaiting a decision" while the desk shows nothing to decide. This rebuilds the
// missing item from the trail's own record so a parked trail is always visible.
async function restoreMissingGateReviews(store,state,queue,at,jobs=[]){
  // Reclaim room before deciding what fits: a queue full of decided history would
  // otherwise leave none for the trails still waiting.
  const pruned=pruneResolvedReviews(queue);
  queue.items=pruned.items;
  const live=new Set((queue.items||[]).filter(item=>item.state==='awaiting-human')
    .map(item=>String(item.trailId||item.candidateId)));
  const restored=[];
  let restoredBytes=0;
  for(const trail of state.trails||[]){
    if(!String(trail.state||'').endsWith('-human-gate'))continue;
    if(live.has(String(trail.trailId))||live.has(String(trail.candidateId)))continue;
    const gateType=trail.gate?.id||GATE_STATES[trail.state]||'dossier-approval';
    const jobId=trail.currentJobId||null;
    // A dossier is judged on the whole specialist set, not just the last job, so
    // gather the same latest-per-agent outputs the original gate used. Restoring
    // from one output alone would invent route-guidance blockers that are not real.
    const latestByAgent=new Map();
    for(const job of jobs.filter(item=>item.candidateId===trail.candidateId&&item.status==='completed')){
      const current=latestByAgent.get(job.agentId);
      if(!current||timeValue(job.completedAt||job.createdAt)>timeValue(current.completedAt||current.createdAt))latestByAgent.set(job.agentId,job);
    }
    let outputs=[];
    for(const job of latestByAgent.values()){
      const result=await store.getArtifact(`trail-specialist-output-${job.id}`);
      if(result)outputs.push({agentId:job.agentId,jobId:job.id,result});
    }
    if(!outputs.length&&jobId){
      const result=await store.getArtifact(`trail-specialist-output-${jobId}`);
      if(result)outputs=[{agentId:result.agentId||(gateType==='geometry-approval'?'cartographer':'redTeam'),jobId,result}];
    }
    const geometry=outputs.find(item=>item.agentId==='cartographer')||outputs[0];
    // Never restore a trail as approvable unless the same checks that gate a fresh
    // one still pass. When the evidence cannot be re-read, it needs a human.
    // The same rule now decides every gate, from one implementation.
    const blockingReasons=currentBlockingReasons({gateType,specialistOutputs:outputs,blockingReasons:trail.blockers||[]});
    const approvalAllowed=gateType==='agent-failure'?false
      :outputs.length?(gateType==='geometry-approval'
        ?geometry?.result?.reviewState==='ready-for-human-review'&&!blockingReasons.length
        :!blockingReasons.length)
      :false;
    const item={
      reviewId:`${gateType}-${trail.candidateId}-${jobId||'restored'}`,candidateId:trail.candidateId,
      trailId:trail.trailId,trailName:trail.trailName,gateType,state:'awaiting-human',openedAt:trail.gate?.openedAt||at,
      approvalAllowed,blockingReasons,sourceTrail:trail.sourceTrail,specialistOutputs:outputs,
      claimResolution:resolutionLedger(trail),restoredAt:at,
      allowedActions:gateType==='agent-failure'?['request-revision','reject']:['approve','request-revision','reject'],
      publicMutationAllowed:false};
    const bytes=Buffer.byteLength(JSON.stringify(item),'utf8');
    if(restoredBytes+bytes>REVIEW_QUEUE_SAFE_BYTES)break;
    restoredBytes+=bytes;
    queue.items=[...(queue.items||[]),item];
    restored.push(trail.trailId);
  }
  return restored;
}

/**
 * The strategy wording, dropped from attempts written before the lookup
 * existed. Applied on the way out so the 240 KB already stored compacts on the
 * first pass, rather than waiting for a migration nobody would run.
 */
// A claim that has finished is not going to be attempted again, so the
// scheduling detail on each of its attempts is dead weight: which job ran it,
// when it was scheduled, and the hour before which it could not start. What is
// still read is how many attempts there were and what they tried.
//
// trail-orchestration reached 1017.1 KB against Firestore's 1023.9 KB limit on
// 13 October and every worker run failed on the save -- scheduled and manual
// alike -- with "The value of property data is longer than 1048487 bytes". The
// pipeline stopped completely. 48 trails at 21.2 KB each, and the report named
// claimResolution as most of it.
const SETTLED_STATES = Object.freeze(['supported','contradicted','source-exhausted',
  'contact-required','field-check-required']);

function trimSettledAttempts(entry){
  if(!entry||!SETTLED_STATES.includes(String(entry.state)))return entry;
  if(!Array.isArray(entry.attempts)||!entry.attempts.length)return entry;
  let changed=false;
  const attempts=entry.attempts.map(attempt=>{
    if(!attempt||(attempt.jobId===undefined&&attempt.scheduledAt===undefined
      &&attempt.notBefore===undefined))return attempt;
    changed=true;
    // The count and what each attempt tried survive, because the resolution
    // yield report reads both and a reopened claim must not repeat a strategy.
    const {jobId,scheduledAt,notBefore,...kept}=attempt;
    return kept;
  });
  return changed?{...entry,attempts}:entry;
}

function compactOrchestration(state){
  if(!state||!Array.isArray(state.trails))return state;
  return {...state,trails:state.trails.map(trail=>{
    const ledger=trail&&trail.claimResolution;
    if(!ledger||typeof ledger!=='object')return trail;
    let changed=false;
    const entries=Object.entries(ledger).map(([key,entry])=>{
      if(!entry||!Array.isArray(entry.attempts))return [key,entry];
      const attempts=entry.attempts.map(attempt=>{
        if(!attempt)return attempt;
        let next=attempt;
        // Written until 2026-10-20 and never read: the claim's whole blocker
        // list on every attempt. Dropped here as well as at the source, so an
        // artifact already carrying them shrinks on its next write rather than
        // waiting to be rewritten claim by claim. The count is kept.
        if(next.blockers!==undefined){
          changed=true;
          const {blockers,...rest}=next;
          next={...rest,...(next.blockerCount===undefined?{blockerCount:(blockers||[]).length}:{})};
        }
        if(next.instruction===undefined&&next.strategyLabel===undefined)return next;
        // Only where the table can supply it again: an attempt whose strategy
        // is no longer in STRATEGIES keeps its own words.
        if(!attemptStrategyText({strategy:next.strategy}).instruction)return next;
        changed=true;
        const {instruction,strategyLabel,...kept}=next;
        return kept;
      });
      const withTrimmed=trimSettledAttempts(changed?{...entry,attempts}:entry);
      if(withTrimmed!==entry)changed=true;
      return [key,withTrimmed];
    });
    return changed?{...trail,claimResolution:Object.fromEntries(entries)}:trail;
  })};
}

async function advanceTrailOrchestration(store,options={}){
  const at=options.at||new Date().toISOString(); const state=await store.getArtifact('trail-orchestration');
  // Read live, so a start point corrected since the survey ran is the one the
  // fast lane decides on. Absent, ORMA's own record simply cannot answer and
  // the trail waits for agents exactly as it always did.
  const catalogue=new Map((options.productionTrails||[]).map(trail=>[String(trail.id),trail]));
  if(!state)return {advanced:[],queued:[]};
  const jobs=await orchestrationJobs(store,state);
  const reviewQueue=await store.getArtifact('dossier-review-queue')||{contractVersion:'1.0.0',items:[],publicMutationAllowed:false};
  const next=JSON.parse(JSON.stringify(state)); const nextQueue=JSON.parse(JSON.stringify(reviewQueue)); const queued=[]; const advanced=[]; const releasedGates=[];
  for(const trail of next.trails){
    // Changed by hand, never by a pass: a job that finishes or fails after the
    // trail was verified by hand must not reopen a gate on it.
    if(trail.state==='verified-by-hand')continue;
    const latestTrailJobs=new Map();for(const job of jobs.filter(item=>trail.jobIds.includes(item.id))){
      const current=latestTrailJobs.get(job.agentId);if(!current||timeValue(job.createdAt)>timeValue(current.createdAt))latestTrailJobs.set(job.agentId,job);
    }
    // A gate opened by an agent failure is not a decision anyone asked for: it is
    // the system reporting that a job broke. When that job is no longer blocked
    // -- a provider outage cleared and the job was put back -- the reason for the
    // gate has gone with it, and leaving the trail parked keeps work waiting on a
    // question nobody needs answered. Sixteen trails sat this way after a billing
    // outage, with nothing to approve and nothing running.
    //
    // The trail returns to the state a revision would have put it in, so it
    // rejoins the pipeline by the route that already exists rather than a new one.
    // Gates opened by a real finding are untouched: only agent-failure gates whose
    // job has actually recovered are released.
    const parkedOn=(trail.blockers||[]).find(blocker=>String(blocker).startsWith('agent-job-blocked:'));
    if(trail.gate?.id==='agent-failure'&&parkedOn){
      const parkedAgent=String(parkedOn).slice('agent-job-blocked:'.length);
      const recovered=latestTrailJobs.get(parkedAgent);
      if(recovered&&recovered.status!=='blocked'){
        trail.state=parkedAgent==='cartographer'?'geometry-audit':'evidence-research';
        trail.stage=`${parkedAgent}-retry`;
        trail.blockers=[];
        trail.gate=null;
        trail.updatedAt=at;
        const key=String(trail.trailId||trail.candidateId);
        nextQueue.items=(nextQueue.items||[]).filter(item=>
          !(String(item.trailId||item.candidateId)===key&&item.gateType==='agent-failure'));
        releasedGates.push(trail.trailId);
        continue;
      }
    }

    // A gate opened before the required claim set was tightened holds a dossier
    // that can never satisfy it. The claims are absent rather than weak, so no
    // amount of reviewing clears it, and no branch below re-runs an agent for a
    // trail already parked: seven trails waited this way, unapprovable, while the
    // desk reported them as needing a decision.
    //
    // The outputs come from the review item the gate already carries, so noticing
    // costs no Firestore read. The refresh is recorded against the contract it was
    // made for, so a trail is re-queued once per tightening and never loops — and
    // if the fresh run still cannot produce the claims it fails loudly through the
    // agent-failure gate above, which is the outcome worth having.
    if(trail.state==='dossier-human-gate'&&trail.gate?.id==='dossier-approval'
      &&trail.claimContractRefresh?.routeGuidance!==ROUTE_GUIDANCE_CONTRACT){
      const key=String(trail.trailId||trail.candidateId);
      const gateItem=(nextQueue.items||[]).find(item=>String(item.trailId||item.candidateId)===key
        &&item.state==='awaiting-human'&&item.gateType==='dossier-approval');
      if(gateItem&&routeGuidanceContractStale(gateItem.specialistOutputs)){
        const attempt=(trail.attempts.logistics||0)+1;trail.attempts.logistics=attempt;
        const job=specialistJob(trail,{agentId:'logistics',action:'refresh-route-guidance-claims',
          claimIds:[...ROUTE_GUIDANCE_CLAIM_IDS]},attempt,at);
        job.instruction=`The route guidance this dossier needs was recorded before ${ROUTE_GUIDANCE_CONTRACT} required it. Return every one of ${ROUTE_GUIDANCE_CLAIM_IDS.join(', ')} for this route, each as a supported proposal citing an https source with a named authority, preserving your other claims unchanged.`;
        queued.push(job);trail.jobIds.push(job.id);
        // Without this the evidence-research branch would advance again on the
        // same stale completed job and re-open the same unsatisfiable gate.
        trail.pendingRevisionJobId=job.id;
        trail.claimContractRefresh={...(trail.claimContractRefresh||{}),routeGuidance:ROUTE_GUIDANCE_CONTRACT};
        trail.state='evidence-research';trail.stage='logistics-contract-refresh';
        trail.gate=null;trail.blockers=[];trail.updatedAt=at;
        nextQueue.items=(nextQueue.items||[]).filter(item=>
          !(String(item.trailId||item.candidateId)===key&&item.gateType==='dossier-approval'&&item.state==='awaiting-human'));
        releasedGates.push(trail.trailId);
        continue;
      }
    }

    const failed=[...latestTrailJobs.values()].filter(job=>job.status==='blocked')
      .sort((a,b)=>timeValue(b.createdAt)-timeValue(a.createdAt))[0];
    if(failed&&!trail.state.endsWith('human-gate')){
      trail.state=failed.agentId==='cartographer'?'geometry-human-gate':'dossier-human-gate';trail.stage='agent-execution-failure';
      trail.blockers=[`agent-job-blocked:${failed.agentId}`,failed.lastError||'Agent execution failed after system retries'];
      trail.gate={id:'agent-failure',status:'awaiting-human',openedAt:at};trail.updatedAt=at;
      nextQueue.items.push({reviewId:`agent-failure-${trail.candidateId}-${failed.id}`,candidateId:trail.candidateId,trailId:trail.trailId,trailName:trail.trailName,
        gateType:'agent-failure',state:'awaiting-human',openedAt:at,approvalAllowed:false,blockingReasons:trail.blockers,sourceTrail:trail.sourceTrail,
        claimResolution:resolutionLedger(trail),
        specialistOutputs:[{agentId:failed.agentId,jobId:failed.id,result:{summary:failed.lastError||'Agent execution failed',recommendation:'block',claims:[],openQuestions:[]}}],
        allowedActions:['request-revision','reject'],publicMutationAllowed:false});advanced.push(trail.trailId);continue;
    }
    if(trail.pendingRevisionJobId){
      const revision=jobs.find(job=>job.id===trail.pendingRevisionJobId&&job.status==='completed');
      if(!revision)continue;
      delete trail.pendingRevisionJobId;
    }
    if(trail.state==='geometry-audit'){
      const job=latest(jobs,trail.candidateId,'cartographer'); if(!job)continue;
      // Still waiting on the look it was sent back for.
      if(!afterReconsideration(trail,job))continue;
      const result=await store.getArtifact(`trail-specialist-output-${job.id}`); if(!result)continue;
      trail.state='geometry-human-gate';trail.stage='route-identity-and-geometry';trail.currentJobId=job.id;trail.latestOutputRef=`firestore:trail-specialist-output-${job.id}`;
      trail.blockers=result.blockers||[];trail.gate={id:'geometry-approval',status:'awaiting-human',openedAt:at};trail.updatedAt=at;
      nextQueue.items.push({reviewId:`geometry-approval-${trail.candidateId}-${job.id}`,candidateId:trail.candidateId,trailId:trail.trailId,trailName:trail.trailName,
        gateType:'geometry-approval',state:'awaiting-human',openedAt:at,approvalAllowed:result.reviewState==='ready-for-human-review'&&!(result.blockers||[]).length,
        blockingReasons:result.blockers||[],sourceTrail:trail.sourceTrail,specialistOutputs:[{agentId:'cartographer',jobId:job.id,result}],
        allowedActions:['approve','request-revision','reject'],publicMutationAllowed:false}); advanced.push(trail.trailId); continue;
    }
    if(trail.state==='evidence-research'){
      const safety=inSafetyResearch(trail);
      const base=safety
        ? SAFETY_AGENTS.map(agent=>latestSince(jobs,trail.candidateId,agent,trail.safetyResearch.requestedAt))
        : BASE_AGENTS.map(agent=>latest(jobs,trail.candidateId,agent));
      // The seal does not wait for optional detail.
      //
      // Where the survey has already settled all four directions, nothing an
      // agent can add decides whether this trail is verified -- only how full
      // its page is. So it goes to the gate on what it has, and its optional
      // detail is recorded unknown exactly as it would be if the agents had
      // searched and found nothing.
      //
      // Only when no agent has spoken at all. A trail already part-way through
      // research keeps its research: overtaking it would throw away work
      // already paid for.
      if(!safety&&base.every(job=>!job)){
        const survey=latest(jobs,trail.candidateId,'cartographer');
        const result=survey&&await store.getArtifact(`trail-specialist-output-${survey.id}`);
        const outputs=result?[{agentId:'cartographer',jobId:survey.id,result}]:[];
        const catalogueTrail=catalogue.get(String(trail.trailId))||catalogue.get(String(trail.candidateId))||null;
        if(directionsSettledWithoutAgents(outputs,catalogueTrail)){
          const blockingReasons=dossierBlockingReasons(outputs,catalogueTrail?{trail:catalogueTrail}:{});
          trail.state='dossier-human-gate';trail.stage='directions-settled-by-survey';
          trail.currentJobId=survey.id;trail.gate={id:'dossier-approval',status:'awaiting-human',openedAt:at};
          trail.updatedAt=at;
          nextQueue.items.push({reviewId:`dossier-approval-${trail.candidateId}-${survey.id}`,
            candidateId:trail.candidateId,trailId:trail.trailId,trailName:trail.trailName,
            gateType:'dossier-approval',state:'awaiting-human',openedAt:at,
            approvalAllowed:!blockingReasons.length,blockingReasons,sourceTrail:trail.sourceTrail,
            specialistOutputs:outputs,claimResolution:resolutionLedger(trail),
            allowedActions:['approve','request-revision','reject'],publicMutationAllowed:false});
          advanced.push(trail.trailId);continue;
        }
      }
      if(base.some(job=>!job))continue;
      if(base.some(job=>!afterReconsideration(trail,job)))continue;
      const outputs=[];for(const job of base){const result=await store.getArtifact(`trail-specialist-output-${job.id}`);if(result)outputs.push({agentId:job.agentId,jobId:job.id,result});}
      const candidates=resolutionCandidates(outputs);
      if(candidates.length){
        // The categories ORMA already measured along this walk and found
        // nothing of. Those claims are settled here rather than sent round a
        // three-search ladder that would reach the same answer and charge for
        // it. Absent a catalogue line there is no measurement and nothing is
        // skipped.
        const unmapped=categoriesTheMapFoundNothingFor(
          placesOnRoute(catalogue.get(String(trail.trailId))?.path
            ||catalogue.get(String(trail.candidateId))?.path||[], loadMappedFeatures()));
        const entries=ensureResolutionEntries(trail,candidates,unmapped);
        for(const entry of Object.values(entries)){
          if(entry.state!=='researchable'||pendingAttempt(entry,jobs))continue;
          if(settleOverOptionalBudget(Object.values(entries),entry,at))continue;
          queueClaimResolution(trail,entry,jobs,queued,at);
        }
        trail.state='evidence-resolution';trail.stage='autonomous-claim-resolution';trail.updatedAt=at;advanced.push(trail.trailId);continue;
      }
      if(safety){
        const catalogueTrail=catalogue.get(String(trail.trailId))||catalogue.get(String(trail.candidateId))||null;
        if(await openSafetyGate(store,trail,jobs,nextQueue,catalogueTrail,at))advanced.push(trail.trailId);
        continue;
      }
      if(queueProvenanceAudit(trail,jobs,queued,at))advanced.push(trail.trailId);
      continue;
    }
    if(trail.state==='evidence-resolution'){
      const changed=await reconcileResolutionAttempts(store,trail,jobs,at);let scheduled=false;
      for(const entry of resolutionLedger(trail)){
        if(entry.state!=='researchable'||pendingAttempt(entry,jobs))continue;
        if(completedAttempts(entry).length>=ceilingFor(entry.claimId)){entry.state='source-exhausted';entry.updatedAt=at;continue;}
        if(settleOverOptionalBudget(resolutionLedger(trail),entry,at))continue;
        queueClaimResolution(trail,entry,jobs,queued,at);scheduled=true;
      }
      const pending=resolutionLedger(trail).some(entry=>pendingAttempt(entry,[...jobs,...queued]));
      if(scheduled||pending){if(changed||scheduled)advanced.push(trail.trailId);continue;}
      if(inSafetyResearch(trail)){
        const catalogueTrail=catalogue.get(String(trail.trailId))||catalogue.get(String(trail.candidateId))||null;
        if(await openSafetyGate(store,trail,jobs,nextQueue,catalogueTrail,at))advanced.push(trail.trailId);
        continue;
      }
      if(queueProvenanceAudit(trail,jobs,queued,at))advanced.push(trail.trailId);
      continue;
    }
    if(trail.state==='provenance-audit'){
      const librarian=latest(jobs,trail.candidateId,'evidenceLibrarian');if(!librarian)continue;
      const attempt=(trail.attempts.redTeam||0)+1;trail.attempts.redTeam=attempt;
      const job=specialistJob(trail,{agentId:'redTeam',action:'challenge-complete-dossier',claimIds:[]},attempt,at);
      job.inputRefs=trail.jobIds.map(id=>`firestore:trail-specialist-output-${id}`);queued.push(job);trail.jobIds.push(job.id);trail.state='red-team';trail.stage='counter-evidence-review';trail.updatedAt=at;advanced.push(trail.trailId);continue;
    }
    if(trail.state==='red-team'){
      const red=latest(jobs,trail.candidateId,'redTeam');if(!red)continue;
      const completed=jobs.filter(job=>job.candidateId===trail.candidateId&&job.status==='completed');const latestByAgent=new Map();
      for(const job of completed){const current=latestByAgent.get(job.agentId);if(!current||timeValue(job.completedAt||job.createdAt)>timeValue(current.completedAt||current.createdAt))latestByAgent.set(job.agentId,job);}
      const specialistOutputs=[];for(const job of latestByAgent.values()){const result=await store.getArtifact(`trail-specialist-output-${job.id}`);if(result)specialistOutputs.push({agentId:job.agentId,jobId:job.id,result});}
      const blockingReasons=dossierBlockingReasons(specialistOutputs);
      trail.state='dossier-human-gate';trail.stage='complete-evidence-dossier';trail.currentJobId=red.id;trail.gate={id:'dossier-approval',status:'awaiting-human',openedAt:at};trail.updatedAt=at;
      nextQueue.items.push({reviewId:`dossier-approval-${trail.candidateId}-${red.id}`,candidateId:trail.candidateId,trailId:trail.trailId,trailName:trail.trailName,
        gateType:'dossier-approval',state:'awaiting-human',openedAt:at,approvalAllowed:!blockingReasons.length,blockingReasons,sourceTrail:trail.sourceTrail,specialistOutputs,
        claimResolution:resolutionLedger(trail),
        allowedActions:['approve','request-revision','reject'],publicMutationAllowed:false});advanced.push(trail.trailId);
    }
  }
  for(const job of queued)await store.putJob(job);
  const restored=await restoreMissingGateReviews(store,next,nextQueue,at,jobs);
  // Persist whenever anything moved or was repaired. Gating the write on advanced
  // alone discarded queue repairs on any pass where no trail changed state.
  if(advanced.length||restored.length||releasedGates.length){next.generatedAt=at;next.summary=summarize(next.trails);nextQueue.updatedAt=at;nextQueue.summary={awaitingHuman:nextQueue.items.filter(item=>item.state==='awaiting-human').length,
    approvalAllowed:nextQueue.items.filter(item=>item.state==='awaiting-human'&&item.approvalAllowed).length,blocked:nextQueue.items.filter(item=>item.state==='awaiting-human'&&!item.approvalAllowed).length};
    // Applied on the way out, so a queue that has already grown past the limit
    // compacts itself on the first pass instead of failing on every one.
    await Promise.all([store.setArtifact('trail-orchestration',compactOrchestration(next)),store.setArtifact('dossier-review-queue',fitReviewQueue(nextQueue))]);}
  return {advanced,restored,releasedGates,queued:queued.map(job=>job.id)};
}

module.exports={openSafetyGate,latestSince,directionsSettledWithoutAgents, afterReconsideration,SETTLED_STATES,trimSettledAttempts,compactOrchestration,GATE_STATES,REVIEW_QUEUE_SAFE_BYTES,RESOLVED_REVIEWS_KEPT,pruneResolvedReviews,restoreMissingGateReviews,orchestrationJobIds,orchestrationJobs,timeValue,latest,dossierBlockingReasons,advanceTrailOrchestration};
