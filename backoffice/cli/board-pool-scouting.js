#!/usr/bin/env node
'use strict';

/**
 * One run of the backoffice scouting lane: pick the next tours from the first
 * open pool in scouting/queue.md, screen them with the laptop scouts' own
 * tools (scouting/ROUTINE.md steps 2-5, dry), and record the candidates, the
 * photo holds and the held walks in Firestore for the CEO.
 *
 *   node backoffice/cli/board-pool-scouting.js [--per-run 12] [--dry-run] [--work <dir>]
 *
 * --dry-run screens and prints but writes nothing to Firestore; its state is
 * kept in <work>/state.json so repeated dry runs move through the pool.
 * It never builds a walk into the site and never calls a model.
 */

const fs=require('fs');const path=require('path');const os=require('os');const {spawnSync}=require('child_process');
const lane=require('../workflows/board-pool-scouting');
const {nextScoutingAt}=require('../workflows/refresh-live-new-trail-scouting');

function arg(argv,name,fallback=null){const index=argv.indexOf(name);return index>=0?argv[index+1]:fallback;}
function readJson(file,fallback){try{return JSON.parse(fs.readFileSync(file,'utf8'));}catch{return fallback;}}

function step(label,command,args,options={}){
  console.log(`[board-pool-scouting] ${label}`);
  const result=spawnSync(command,args,{stdio:'inherit',timeout:options.timeoutMs||40*60*1000,cwd:options.cwd,env:{...process.env,...(options.env||{})}});
  if(result.status!==0&&!options.optional)throw new Error(`${label} failed (exit ${result.status??result.signal})`);
  return result.status===0;
}

function buildsOf(work,ids){
  return Object.fromEntries(ids.map(id=>{
    const feature=path.join(work,'builds',`${id}.feature.json`);const log=readText(path.join(work,'builds',`${id}.log`));
    const clean=fs.existsSync(feature)&&fs.statSync(feature).size>0;
    const why=log.split('\n').filter(line=>/refused|not drawable|reads as|folds|overlaps/.test(line)).join(' ').trim().slice(0,240);
    return [id,{clean,why}];
  }));
}
function readText(file){try{return fs.readFileSync(file,'utf8');}catch{return '';}}

function runTools(root,work,slice){
  const tools=path.join(root,'scouting','tools');
  for(const dir of ['work','analysis','photos','builds','tiles','oa','guides'])fs.mkdirSync(path.join(work,dir),{recursive:true});
  const header='publisher\teasy\tkm\tascent_m\tduration\tlat\tlon\ttitle\turl';
  const rows=slice.rows.map(row=>header.split('\t').map(key=>row[key]).join('\t'));
  fs.writeFileSync(path.join(work,'pool-all.tsv'),`${rows.join('\n')}\n`);
  step('scope and published size','python3',[path.join(tools,'scope.py'),work]);
  step('board pages','bash',[path.join(tools,'fetchoa.sh'),work]);
  step('figures, grade and board line','python3',[path.join(tools,'parseoa.py'),work]);
  step('catalogue lines for duplicates','node',[path.join(tools,'maintrails.js'),root,path.join(work,'work','main_trails.json')]);
  step('one-way doubling, size, grade, duplicates','python3',[path.join(tools,'step1_2.py'),work]);
  step('build jobs','python3',[path.join(tools,'make_jobs.py'),work]);
  step('dry line builds','bash',[path.join(tools,'buildall.sh'),work,root]);
  step('drawn clean','python3',[path.join(tools,'verdicts.py'),work]);
  const clean=readText(path.join(work,'work','clean.txt')).split('\n').map(id=>id.trim()).filter(Boolean);
  if(clean.length){
    step('roads, lanes and shade','python3',[path.join(tools,'analyse.py'),work,work]);
    step('sac_scale metres','python3',[path.join(tools,'sac.py'),work]);
    // EEA and Commons are polite-paced and sometimes down; a missing check is
    // reported on the candidate rather than failing the run (ROUTINE.md step 1).
    step('Natura 2000','python3',[path.join(tools,'n2000.py'),work,...clean],{optional:true});
    step('Commons photos within 150 m','python3',[path.join(tools,'photos.py'),work,...clean],{optional:true});
  }
}

function filesOf(work,slice){
  return {
    stage0:readJson(path.join(work,'work','stage0.json'),[]),stage1:readJson(path.join(work,'work','stage1.json'),[]),
    stage2:readJson(path.join(work,'work','stage2.json'),[]),builds:buildsOf(work,slice.rows.map(row=>row.id)),
    roads:readJson(path.join(work,'analysis','roads_shade.json'),{}),sac:readJson(path.join(work,'analysis','sac.json'),{}),
    natura2000:readJson(path.join(work,'analysis','n2000.json'),null),photos:readJson(path.join(work,'photos','candidates.json'),null),
  };
}

function workflowRunUrl(env){return env.GITHUB_RUN_ID&&env.GITHUB_REPOSITORY?`${env.GITHUB_SERVER_URL||'https://github.com'}/${env.GITHUB_REPOSITORY}/actions/runs/${env.GITHUB_RUN_ID}`:null;}

/** Board candidates join the live packet beside any earlier ones; nothing is deleted. */
function mergePacket(previous,review,screening,at){
  const decided=new Set((review?.decisions||[]).map(decision=>decision.candidateId));
  const merged=new Map((previous?.candidates||[]).filter(candidate=>!decided.has(candidate.id)).map(candidate=>[candidate.id,candidate]));
  for(const candidate of screening.candidates)merged.set(candidate.id,candidate);
  const candidates=[...merged.values()].map((candidate,index)=>({...candidate,priority:index+1}));
  return {...(previous||{}),contractVersion:'1.0.0',generatedAt:at,mode:'candidate-only',publicMutationAllowed:false,candidates,
    summary:{...(previous?.summary||{}),candidates:candidates.length,boardWalks:candidates.filter(item=>item.kind==='board-walk').length}};
}

async function main(argv=process.argv.slice(2),env=process.env){
  const root=path.resolve(__dirname,'..','..');const at=new Date().toISOString();const dryRun=argv.includes('--dry-run');
  const work=arg(argv,'--work')||fs.mkdtempSync(path.join(os.tmpdir(),'orma-board-scout-'));
  // The report is written even when no pool is open, so the folder has to exist then too.
  fs.mkdirSync(work,{recursive:true});
  const perRun=Number(arg(argv,'--per-run',env.ORMA_BOARD_SCOUT_PER_RUN||lane.DEFAULT_PER_RUN));
  const store=dryRun?null:new (require('../services/firestore-backoffice-store').FirestoreBackofficeStore)();
  const stateFile=path.join(work,'state.json');
  const previous=dryRun?readJson(stateFile,null):await store.getArtifact('board-pool-scouting-state');
  const queue=lane.parseQueue(fs.readFileSync(arg(argv,'--queue')||path.join(root,'scouting','queue.md'),'utf8'));
  const pools=lane.availablePools(queue);
  for(const pool of pools)console.log(`[board-pool-scouting] row ${pool.row} ${pool.publisher}: ${pool.skip?`skip (${pool.skip})`:'open'}`);
  const candidates=lane.parseCandidates(fs.readFileSync(path.join(root,'scouting','pools','oa-official-candidates.tsv'),'utf8'));
  const slice=lane.nextSlice(pools,candidates,previous||{},{perRun});
  if(!slice.pool){
    console.log('[board-pool-scouting] No open pool in scouting/queue.md: nothing to screen. Adding a pool is an owner call.');
  }else{
    console.log(`[board-pool-scouting] Screening ${slice.rows.length} of ${slice.rows.length+slice.remaining} unscreened tours from ${slice.pool.publisher} (row ${slice.pool.row}).`);
    runTools(root,work,slice);
  }
  const screening=slice.pool?lane.collectScreening(slice,filesOf(work,slice),{at}):{candidates:[],photoHolds:[],held:[],funnel:{tours:0,ready:0,photoHolds:0,held:0,byRule:{}}};
  const state=lane.nextState(previous,slice,screening,{at,runId:env.GITHUB_RUN_ID||null,workflowRunUrl:workflowRunUrl(env)});
  const report={at,pool:slice.pool?{row:slice.pool.row,publisher:slice.pool.publisher,region:slice.pool.region}:null,remainingInPool:slice.remaining,
    funnel:screening.funnel,ready:screening.candidates.map(item=>({id:item.id,name:item.name,url:item.sourceUrl,notes:item.notes})),
    photoHolds:screening.photoHolds.map(item=>({id:item.id,name:item.name,url:item.sourceUrl})),held:screening.held,modelCalls:0};
  fs.writeFileSync(path.join(work,'report.json'),`${JSON.stringify(report,null,2)}\n`);
  if(env.GITHUB_STEP_SUMMARY)fs.appendFileSync(env.GITHUB_STEP_SUMMARY,summaryMarkdown(report));
  if(dryRun){fs.writeFileSync(stateFile,`${JSON.stringify(state,null,2)}\n`);}
  else{
    const [packet,review]=await Promise.all([store.getArtifact('new-trail-scouting'),store.getArtifact('new-trail-scouting-review')]);
    await Promise.all([
      store.setArtifact('new-trail-scouting',mergePacket(packet,review,screening,at),{status:'awaiting-review',runId:env.GITHUB_RUN_ID||null}),
      store.setArtifact('board-pool-scouting-state',state,{status:'healthy',runId:env.GITHUB_RUN_ID||null}),
      store.setArtifact('new-trail-scouting-status',{contractVersion:'1.0.0',status:'healthy',checkedAt:at,runId:env.GITHUB_RUN_ID||null,
        workflowRunUrl:workflowRunUrl(env),trigger:env.GITHUB_EVENT_NAME||'manual',source:'scouting/queue.md',pool:report.pool,
        summary:{...screening.funnel,remainingInPool:slice.remaining,photoHoldsListed:state.photoHolds.length},
        cadence:'monday-through-saturday',nextScheduledAt:nextScoutingAt(at),publicMutationAllowed:false},{status:'healthy',runId:env.GITHUB_RUN_ID||null}),
    ]);
  }
  console.log(`[board-pool-scouting] ${screening.funnel.tours} screened: ${screening.funnel.ready} ready for review, ${screening.funnel.photoHolds} photo holds, ${screening.funnel.held} held ${JSON.stringify(screening.funnel.byRule)}. Model calls: 0. Report: ${path.join(work,'report.json')}`);
  return report;
}

function summaryMarkdown(report){
  const lines=[`## Board pool scouting`,'',report.pool?`Pool: row ${report.pool.row}, ${report.pool.publisher} (${report.pool.region}); ${report.remainingInPool} tours left unscreened.`:'No open pool in scouting/queue.md.','',
    `| Screened | Ready for review | Photo holds | Held |`,`|---|---|---|---|`,`| ${report.funnel.tours} | ${report.funnel.ready} | ${report.funnel.photoHolds} | ${report.funnel.held} |`,''];
  for(const item of report.ready)lines.push(`- Ready: [${item.name}](${item.url})`);
  for(const item of report.photoHolds)lines.push(`- Photo hold: [${item.name}](${item.url})`);
  for(const item of report.held)lines.push(`- Held (${item.rule}): [${item.title}](${item.url}) ${item.why}`);
  return `${lines.join('\n')}\n`;
}

if(require.main===module)main().catch(error=>{console.error(`[board-pool-scouting] ${error.stack||error.message}`);process.exitCode=1;});
module.exports={main,mergePacket,summaryMarkdown};
