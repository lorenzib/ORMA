'use strict';

/**
 * The backoffice's own scouting lane, fed from the same official pools as the
 * laptop scouts: `scouting/queue.md` says which pools may be screened and who
 * holds them, `scouting/pools/oa-official-candidates.tsv` lists their tours.
 *
 * The lane used to rank OSM relations from a region sweep. Those are not an
 * official source under scouting/RULES.md, and they were what every laptop
 * scout had stopped using. A pool is a tourist board, park or public body the
 * owner has put in the queue, so a candidate here starts from the same place a
 * laptop walk does and is screened by the same tools.
 *
 * It screens; it never builds. A walk that passes every mechanical rule waits
 * for the CEO, and a selected one goes to the board batch tool, which is where
 * a board walk becomes a catalogue record. Nothing here calls a model.
 */

// The owner's scope on 30 Nov 2026: the northern Italian Alps and the French
// Alps. Dolomites first, as the lane has always been.
// These are region ids from data/regions-manifest.json, so a row's region names
// the region file its walks would go into. Trentino walks go into dolomites,
// lombardy and veneto; Isère and Hautes-Alpes walks go into savoy and frenchalps.
const LANE_REGIONS=Object.freeze(['dolomites','friuli','lombardy','veneto','piedmont','liguria','aosta','savoy','frenchalps']);

// "French Alps", "french-alps" and "frenchalps" are one region: the queue is
// written by hand, and a spelling must never quietly put a pool out of scope.
function regionKey(region){return String(region||'').toLowerCase().replace(/[^a-z]/g,'');}
const REGION_ORDER=Object.freeze(['dolomites','friuli']);

// Tours screened per run. Each one is one Outdooractive page, one dry line
// build against Overpass and, if it survives, a Commons photo search paced at
// 5 s. A run of 12 took 40-48 minutes; the owner raised the default to the
// cap of 25 on 1 Dec 2026, about 90-100 minutes and still polite to every host.
// Holds that say a check did not run, not that the walk broke a rule: the
// tour stays unscreened so a later run tries it again.
const RETRY_RULES=new Set(['photo-check-not-run','not-screened']);

const DEFAULT_PER_RUN=25;
const MAX_PER_RUN=25;

const OPEN_LICENCES=/^(cc[ -]?by(-sa)?([ -]\d(\.\d)?)?|cc0|public domain|pd)/i;
const VARIANT_WORDING=[/\bvariant[ei]\b/i,/a seconda della variante/i,/consigliat[oa] anche il giro ad anello/i,/\bvariante\b/i];
const HARD_SAC=new Set(['demanding_mountain_hiking','alpine_hiking','demanding_alpine_hiking','difficult_alpine_hiking']);
const MAIN_ROADS=new Set(['trunk','primary','secondary','tertiary','trunk_link','primary_link','secondary_link','tertiary_link']);
const LANES=new Set(['unclassified','residential','service']);

function cells(line){return line.trim().replace(/^\|/,'').replace(/\|$/,'').split('|').map(cell=>cell.trim());}

/**
 * The queue as data: the table's rows, and the publishers the "Claimed by
 * laptop sessions" list names, which may sit outside the table entirely.
 */
function parseQueue(markdown){
  const lines=String(markdown||'').split('\n');const rows=[];const claimedPublishers=[];let inClaims=false;
  for(const line of lines){
    if(/^#+\s/.test(line))inClaims=/claimed by laptop/i.test(line);
    if(/^\|\s*\d+\s*\|/.test(line)){
      const [n,publisher,region,box,notes,status]=cells(line);
      rows.push({row:Number(n),publisher,region:regionKey(region),box:box||'',notes:notes||'',status:status||''});
    }else if(inClaims&&/^\s*-\s+/.test(line)){
      const head=line.replace(/^\s*-\s+/,'').split(':')[0];
      for(const name of head.split(','))claimedPublishers.push(name.replace(/\([^)]*\)/g,'').trim());
    }
  }
  return {rows,claimedPublishers:claimedPublishers.filter(Boolean)};
}

function normal(name){return String(name||'').toLowerCase().replace(/\s+/g,' ').trim();}

/**
 * Why a queue row is not the lane's to screen, or null when it is.
 *
 * Only `queued` is open. Every other status -- claimed, screening, screened,
 * done, owner call -- belongs to somebody or is finished, and a status the
 * lane does not recognise is treated as taken: screening a pool twice wastes
 * a laptop day, and skipping one costs nothing.
 */
function unavailableBecause(row,claimedPublishers=[],regions=LANE_REGIONS){
  const status=normal(row.status);
  // A row the owner gave this lane says so; laptops read it as claimed.
  const ours=/^claimed by (the )?backoffice\b/.test(status);
  if(!ours&&!/^queued\b/.test(status))return `status: ${row.status||'blank'}`;
  if(!ours&&/claim|screening|laptop/.test(status))return `status: ${row.status}`;
  const claimed=claimedPublishers.map(normal);
  if(claimed.some(name=>name&&(name===normal(row.publisher)||normal(row.publisher).startsWith(name))))return 'claimed by a laptop session';
  if(!regions.map(regionKey).includes(regionKey(row.region)))return `region ${row.region||'blank'} is outside the lane's scope`;
  return null;
}

function regionRank(region){const index=REGION_ORDER.indexOf(region);return index<0?REGION_ORDER.length:index;}

function availablePools(queue,options={}){
  const regions=options.regions||LANE_REGIONS;
  return queue.rows.map(row=>({...row,skip:unavailableBecause(row,queue.claimedPublishers,regions)}))
    .sort((a,b)=>regionRank(a.region)-regionRank(b.region)||a.row-b.row);
}

function parseBox(box){
  const parts=String(box||'').replace(/^\s*not\s+/i,'').split(',').map(Number);
  return parts.length===4&&parts.every(Number.isFinite)?parts:null;
}

// "45.0,7.0,46.0,8.0" keeps tours starting inside; "not 44.0,6.6,44.75,7.75"
// keeps those outside, for a pool whose box part was screened already.
function inBox(row,box){
  const parts=parseBox(box);if(!parts)return true;
  const inside=row.lat>=parts[0]&&row.lat<=parts[2]&&row.lon>=parts[1]&&row.lon<=parts[3];
  return /^\s*not\s/i.test(String(box))?!inside:inside;
}

// "Dedupe against: Publisher A; Publisher B." in a row's notes names pools
// whose tours this one may repeat. A tour starting within 300 m of one of
// theirs, with a length within a fifth of it, is the same walk.
function dedupePublishers(notes){
  const match=String(notes||'').match(/dedupe against:\s*([^.]+(?:\.[^ ][^.]*)*)\./i);
  return match?match[1].split(';').map(name=>name.trim()).filter(Boolean):[];
}
function startMetres(a,b){
  const lat=(a.lat+b.lat)/2*Math.PI/180;
  return Math.hypot((a.lat-b.lat)*111195,(a.lon-b.lon)*111195*Math.cos(lat));
}
function sameWalk(a,b){
  const ka=Number(String(a.km).replace(',','.'));const kb=Number(String(b.km).replace(',','.'));
  return startMetres(a,b)<=300&&Number.isFinite(ka)&&Number.isFinite(kb)&&Math.abs(ka-kb)<=0.2*Math.max(ka,kb);
}

function parseCandidates(tsv){
  const [header,...lines]=String(tsv||'').split('\n').filter(line=>line.trim());
  const keys=String(header||'').split('\t');
  return lines.map(line=>Object.fromEntries(line.split('\t').map((value,index)=>[keys[index],value])))
    .map(row=>({...row,id:(String(row.url||'').match(/\/(\d+)\/?$/)||[])[1]||null,lat:Number(row.lat),lon:Number(row.lon)}))
    .filter(row=>row.id);
}

// RULES.md size limits as published (scope.py's stage 0). A tour outside them
// costs no request, so it never takes one of a run's places.
function withinPublishedSize(row){
  const km=Number(String(row.km).replace(',','.'));const up=Number(String(row.ascent_m).replace(/,/g,''));
  return Number.isFinite(km)&&km>=1.5&&km<=15.5&&(!Number.isFinite(up)||up<=810);
}

function poolKey(row){return `${row.row}:${row.publisher}`;}

/**
 * The next tours to screen: the first open pool's rows inside its box that no
 * earlier run screened, up to the per-run cap. A pool with nothing left is
 * reported as exhausted and the next open pool is used.
 */
function nextSlice(pools,candidates,state={},options={}){
  const perRun=Math.min(MAX_PER_RUN,Math.max(1,Number(options.perRun)||DEFAULT_PER_RUN));
  const screened=new Set(state.screenedIds||[]);const exhausted=[];
  for(const pool of pools){
    if(pool.skip)continue;
    const others=new Set(dedupePublishers(pool.notes));
    const theirs=candidates.filter(row=>others.has(row.publisher));
    const rows=candidates.filter(row=>row.publisher===pool.publisher)
      .filter(row=>inBox(row,pool.box))
      .filter(row=>!theirs.some(other=>sameWalk(row,other)))
      .filter(withinPublishedSize)
      .filter(row=>!screened.has(row.id));
    if(!rows.length){exhausted.push(poolKey(pool));continue;}
    return {pool,rows:rows.slice(0,perRun),remaining:rows.length-Math.min(rows.length,perRun),exhausted,perRun};
  }
  return {pool:null,rows:[],remaining:0,exhausted,perRun};
}

function metres(tally,keys){return Object.entries(tally||{}).filter(([key])=>keys.has(key)).reduce((sum,[,value])=>sum+Number(value||0),0);}
function sum(tally){return Object.values(tally||{}).reduce((total,value)=>total+Number(value||0),0);}

/**
 * One walk's verdict from the screening tools' output, under scouting/RULES.md.
 *
 * `held` stops the walk with the rule it broke. `photo-hold` passes every
 * mechanical rule and has no openly licensed photo within 150 m of the line:
 * it is listed, not dropped, so the backoffice photo sheet can source one.
 * `ready-for-review` has photo leads; a person still has to look at them (on
 * the path, in season) and read the dog rule before anything is built.
 */
function classifyWalk(input){
  const {stage,build,roads,sac,natura2000,photos}=input;const page=input.page||stage;const notes=[];const checks={};
  const held=(rule,why)=>({verdict:'held',rule,why,notes,checks});
  if(!stage)return held('not-screened','the screening tools did not reach this tour');
  if(stage.step==='scope'||stage.step==='size')return held('size-or-scope',stage.why||stage.step);
  if(!stage.fig)return held('no-figures','the board page gave no km, time and climb');
  if(stage.step==='grade')return held('grade',stage.why);
  if(stage.step==='dedupe')return held('duplicate',stage.why);
  if(stage.step!=='build')return held(stage.step||'unknown',stage.why||'');
  if(!build?.clean)return held('line-not-drawn',build?.why||'the board line did not draw on OSM paths');
  const text=`${page?.desc||''} ${page?.more||''}`;
  if(VARIANT_WORDING.some(pattern=>pattern.test(text)))return held('variant-wording','the page offers a variant of the walk');
  const length=sum(roads?.highway);
  checks.mainRoadMetres=metres(roads?.highway,MAIN_ROADS);
  checks.laneMetres=metres(roads?.highway,LANES);
  if(checks.mainRoadMetres>=300)return held('roads',`${checks.mainRoadMetres} m on tertiary or bigger roads`);
  if(length&&checks.laneMetres>length/2)return held('roads',`${Math.round(100*checks.laneMetres/length)}% on asphalt lanes`);
  const hard=metres(sac,HARD_SAC);
  if(hard>0)return held('grade',`${hard} m of T3 or harder on OSM`);
  checks.t2Metres=Number(sac?.mountain_hiking||0);
  if(checks.t2Metres)notes.push(`T2 for ${checks.t2Metres} m: needs the caution line`);
  if(Array.isArray(page?.times)&&new Set(page.times.map(time=>time.replace(/\s/g,''))).size>1)
    notes.push(`page mentions more than one time (${page.times.slice(0,3).join('; ')}): check it gives one walk time`);
  // A check that did not run must never read as a clear result: the EEA
  // service is slow and sometimes down, and "no site" would wave a walk
  // through the dog rule that a Natura 2000 site can impose.
  // Points the EEA service never answered are unchecked: with no site found
  // they make the whole check "not run", never an all-clear.
  const failed=Number(natura2000?.failed)||0;
  const found=natura2000?Object.keys(natura2000.hits||{}):[];
  const sites=natura2000&&(found.length||!failed)?found:null;
  checks.natura2000=sites;
  const partial=failed&&sites?` (${failed} of ${natura2000.points} points not checked)`:'';
  notes.push(sites===null?'Natura 2000 check not run: look up the sites on the line and their dog measures'
    :sites.length?`Natura 2000: ${sites.join('; ')}: read the site's dog measures${partial}`:'no Natura 2000 site on the line');
  notes.push('dog rule to check: commune police/animal regulation and park rules, each with a source');
  if(stage.oneway)notes.push('one way: seal as there and back, with a measured DIN time');
  // No photo search is not "no photo": the walk is retried by the next run
  // rather than listed for the photo sheet.
  if(!Array.isArray(photos))return held('photo-check-not-run','the Commons photo search did not run for this walk');
  const leads=photos.filter(photo=>OPEN_LICENCES.test(String(photo.lic||'').trim())&&Number(photo.dist)<=150);
  checks.photoLeads=leads.length;
  if(!leads.length)return {verdict:'photo-hold',rule:'photo',why:'no openly licensed Commons photo within 150 m of the line',notes,checks,photoLeads:[]};
  return {verdict:'ready-for-review',rule:null,why:'passes the size, line, road, grade and variant rules; photo and dog rule need a look',
    notes,checks,photoLeads:leads.slice(0,5).map(photo=>({page:photo.page,thumb:photo.thumb,licence:photo.lic,author:photo.artist,date:photo.date,distanceM:photo.dist}))};
}

function boardCandidate(row,stage,result,pool,at){
  const roundTrip=stage?.rt||{};const fig=stage?.fig||{};
  return {
    id:`oa-${row.id}`,kind:'board-walk',name:stage?.title_it||row.title,region:pool.region,publisher:pool.publisher,queueRow:pool.row,
    responsibleForContent:stage?.resp||null,sourceUrl:row.url,center:[row.lon,row.lat],
    distanceKm:roundTrip.km??fig.km??Number(row.km),ascentM:roundTrip.up??fig.up??null,boardTime:fig.time||row.duration||null,
    oneWay:Boolean(stage?.oneway),verdict:result.verdict,why:result.why,notes:result.notes,checks:result.checks,photoLeads:result.photoLeads||[],
    screenedAt:at,status:result.verdict==='ready-for-review'?'awaiting-ceo-selection':'photo-hold',
    nextStage:'board-batch-build',publicMutationAllowed:false,
  };
}

/**
 * Turns one run's work folder into candidates, photo holds and held walks.
 * `files` is what the tools wrote, already parsed, so this stays pure.
 */
function collectScreening(slice,files,options={}){
  const at=options.at||new Date().toISOString();
  const stages=new Map([...(files.stage0||[]),...(files.stage1||[]),...(files.stage2||[])].map(item=>[String(item.id),item]));
  const candidates=[];const photoHolds=[];const held=[];
  for(const row of slice.rows){
    const stage=stages.get(String(row.id));const trailId=`scout-oa${row.id}`;
    const result=classifyWalk({stage,build:files.builds?.[row.id],roads:files.roads?.[trailId],sac:files.sac?.[trailId],
      natura2000:files.natura2000?.[row.id],photos:files.photos?.[row.id],page:stage});
    if(result.verdict==='held'){held.push({id:`oa-${row.id}`,title:row.title,url:row.url,rule:result.rule,why:result.why});continue;}
    const candidate=boardCandidate(row,stage,result,slice.pool,at);
    (result.verdict==='photo-hold'?photoHolds:candidates).push(candidate);
  }
  return {candidates,photoHolds,held,
    funnel:{tours:slice.rows.length,ready:candidates.length,photoHolds:photoHolds.length,held:held.length,
      byRule:held.reduce((counts,item)=>({...counts,[item.rule]:(counts[item.rule]||0)+1}),{})}};
}

/** The state carried between runs: which tours were screened, and the photo holds so far. */
function nextState(previous,slice,screening,options={}){
  const at=options.at||new Date().toISOString();
  const retry=new Set(screening.held.filter(item=>RETRY_RULES.has(item.rule)).map(item=>item.id.replace(/^oa-/,'')));
  const screenedIds=[...new Set([...(previous?.screenedIds||[]),...slice.rows.map(row=>row.id).filter(id=>!retry.has(id))])];
  const holds=new Map((previous?.photoHolds||[]).map(item=>[item.id,item]));
  for(const item of screening.photoHolds)holds.set(item.id,{id:item.id,name:item.name,region:item.region,publisher:item.publisher,
    sourceUrl:item.sourceUrl,center:item.center,listedAt:holds.get(item.id)?.listedAt||at});
  const runs=[...(previous?.recentRuns||[]),{at,pool:slice.pool?.publisher||null,...screening.funnel,remainingInPool:slice.remaining,
    runId:options.runId||null,workflowRunUrl:options.workflowRunUrl||null}].slice(-30);
  return {contractVersion:'1.0.0',updatedAt:at,screenedIds,photoHolds:[...holds.values()],
    exhaustedPools:[...new Set([...(previous?.exhaustedPools||[]),...slice.exhausted])],recentRuns:runs,publicMutationAllowed:false};
}

module.exports={LANE_REGIONS,regionKey,DEFAULT_PER_RUN,MAX_PER_RUN,parseQueue,unavailableBecause,availablePools,parseCandidates,parseBox,inBox,dedupePublishers,sameWalk,
  nextSlice,withinPublishedSize,classifyWalk,collectScreening,nextState,boardCandidate};
