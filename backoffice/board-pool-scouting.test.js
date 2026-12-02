'use strict';

const fs=require('fs');const path=require('path');
const lane=require('./workflows/board-pool-scouting');
const {admitNewTrailIntake,selectedNewTrails,selectedBoardWalks}=require('./workflows/new-trail-intake');

const root=path.resolve(__dirname,'..');
const workflow=fs.readFileSync(path.join(root,'.github/workflows/orma-new-trail-intake.yml'),'utf8');

const QUEUE=`# Scouting queue

| # | Pool | Region | Box | Notes | Status |
|---|---|---|---|---|---|
| 1 | Done Board | piedmont | | | done 21 Nov (laptop session 4be75098): 8 of 60 pass |
| 2 | Claimed Board | liguria | | | claimed 28 Nov by laptop session 4be75098 |
| 3 | Open Board | piedmont | 45.0,7.0,46.0,8.0 | | queued |
| 4 | Listed Claim | lombardy | | | queued |
| 5 | Swiss Board | ticino | | | queued |
| 6 | Dolo Board | dolomites | | | queued |
| 7 | Owner Board | veneto | | | owner call: publisher not official |

## Claimed by laptop sessions (don't screen)
- UM.PASUBIO (Veneto): batch 1 in lorenzib/ORMA#1554.
- Listed Claim, Another Pool: session ebfbc1a1.
`;

const HEADER='publisher\teasy\tkm\tascent_m\tduration\tlat\tlon\ttitle\turl';
function tsv(rows){return [HEADER,...rows.map(r=>[r.publisher,1,r.km||5,r.up||300,'2:00',r.lat,r.lon,r.title||`Walk ${r.id}`,
  `https://www.outdooractive.com/en/route/hiking-trail/x/walk/${r.id}/`].join('\t'))].join('\n');}

describe('the scouting lane runs again, Monday to Saturday',()=>{
  test('schedule is 10:00 Europe/Rome, Monday to Saturday, with no pause gate',()=>{
    expect(workflow).toContain("cron: '0 10 * * 1-6'");
    expect(workflow).toContain('timezone: Europe/Rome');
    expect(workflow).not.toContain('ORMA_NEW_TRAIL_INTAKE_RESUMED');
    expect(workflow).toContain("vars.ORMA_NEW_TRAIL_AUTOMATION_ENABLED == 'true'");
    expect(workflow).toContain('node backoffice/cli/board-pool-scouting.js');
  });

  test('extra screening runs every three hours; only the 10:00 run admits selections',()=>{
    expect(workflow).toContain("cron: '0 1,4,7,13,16,19,22 * * *'");
    expect(workflow).toContain("github.event.schedule != '0 1,4,7,13,16,19,22 * * *'");
  });

  test('a run screens 25 tours by default, with time for all of them',()=>{
    expect(lane.DEFAULT_PER_RUN).toBe(25);
    expect(lane.DEFAULT_PER_RUN).toBeLessThanOrEqual(lane.MAX_PER_RUN);
    expect(workflow).toContain("default: '25'");
    expect(workflow).toContain("vars.ORMA_BOARD_SCOUT_PER_RUN || '25'");
    // 12 tours took up to 48 minutes; leave room for twice that and slow hosts.
    const screen=workflow.split('admit-selected-candidates:')[0];
    expect(Number(screen.match(/timeout-minutes:\s*(\d+)/)[1])).toBeGreaterThanOrEqual(Math.ceil(48/12*lane.DEFAULT_PER_RUN*1.5));
  });

  test('screening does not hold the worker lock; only collecting selections does',()=>{
    const [screen,admit]=workflow.split('admit-selected-candidates:');
    expect(screen).toContain('group: orma-board-pool-scouting');
    expect(screen).not.toContain('group: orma-backoffice-worker');
    expect(screen).not.toContain('OPENAI_API_KEY');
    expect(admit).toContain('group: orma-backoffice-worker');
  });

  test('the standard says the lane is resumed, and why',()=>{
    const standard=fs.readFileSync(path.join(root,'backoffice/OPERATING_STANDARD.md'),'utf8');
    expect(standard).toContain('New Trail scouting resumed on\n30 November 2026');
    expect(standard).toContain('"Yes, resume it"');
    expect(standard).not.toContain('New Trail scouting: paused for the duration');
  });
});

describe('the lane skips pools a laptop session holds',()=>{
  const queue=lane.parseQueue(QUEUE);

  test('reads the table and the claimed list',()=>{
    expect(queue.rows.map(row=>row.publisher)).toEqual(['Done Board','Claimed Board','Open Board','Listed Claim','Swiss Board','Dolo Board','Owner Board']);
    expect(queue.claimedPublishers).toEqual(['UM.PASUBIO','Listed Claim','Another Pool']);
  });

  test('only queued, unclaimed, in-scope rows are open, Dolomites first',()=>{
    const pools=lane.availablePools(queue);
    const open=pools.filter(pool=>!pool.skip).map(pool=>pool.publisher);
    expect(open).toEqual(['Dolo Board','Open Board']);
    const why=Object.fromEntries(pools.map(pool=>[pool.publisher,pool.skip]));
    expect(why['Done Board']).toMatch(/^status: done/);
    expect(why['Claimed Board']).toMatch(/^status: claimed/);
    expect(why['Listed Claim']).toBe('claimed by a laptop session');
    expect(why['Swiss Board']).toMatch(/outside the lane's scope/);
    expect(why['Owner Board']).toMatch(/owner call/);
  });

  test('every lane region is a real region id, and any spelling of it matches',()=>{
    const manifest=JSON.parse(fs.readFileSync(path.join(root,'data/regions-manifest.json'),'utf8'));
    const regions=manifest.regions||manifest;const ids=Array.isArray(regions)?regions.map(region=>region.id):Object.keys(regions);
    for(const region of lane.LANE_REGIONS)expect(ids).toContain(region);
    for(const spelling of ['frenchalps','french-alps','French Alps','FRENCH ALPS']){
      const queue=lane.parseQueue(`| # | Pool | Region | Box | Notes | Status |\n|---|---|---|---|---|---|\n| 1 | A Board | ${spelling} | | | queued |`);
      expect(lane.availablePools(queue)[0].skip).toBeNull();
    }
    expect(lane.unavailableBecause({publisher:'X',region:'switzerland',status:'queued'},[])).toMatch(/outside the lane's scope/);
  });

  test('a status it does not recognise counts as taken',()=>{
    expect(lane.unavailableBecause({publisher:'X',region:'piedmont',status:'paused by owner'},[])).toMatch(/^status/);
    expect(lane.unavailableBecause({publisher:'X',region:'piedmont',status:'queued (screening 30 Nov)'},[])).toMatch(/^status/);
    expect(lane.unavailableBecause({publisher:'X',region:'piedmont',status:'queued'},[])).toBeNull();
  });

  test('the live queue never opens a pool a laptop session claimed',()=>{
    const live=lane.parseQueue(fs.readFileSync(path.join(root,'scouting/queue.md'),'utf8'));
    for(const pool of lane.availablePools(live).filter(item=>!item.skip)){
      expect(pool.status.toLowerCase()).toMatch(/^(queued|claimed by backoffice)\b/);
      expect(live.claimedPublishers).not.toContain(pool.publisher);
    }
    const rivieralp=live.rows.find(row=>row.publisher==='RivierALP');
    expect(lane.unavailableBecause(rivieralp,live.claimedPublishers)).not.toBeNull(); // a laptop session's pool, claimed or done
  });

  test('takes the next unscreened tours inside the pool box, capped per run',()=>{
    const candidates=lane.parseCandidates(tsv([
      ...Array.from({length:30},(_,i)=>({publisher:'Open Board',id:1000+i,lat:45.5,lon:7.5})),
      {publisher:'Open Board',id:2000,lat:44.0,lon:7.5},
      {publisher:'Listed Claim',id:3000,lat:45.5,lon:9.5},
    ]));
    const pools=lane.availablePools(queue);
    const first=lane.nextSlice(pools,candidates,{},{perRun:12});
    expect(first.pool.publisher).toBe('Open Board');
    expect(first.exhausted).toEqual(['6:Dolo Board']);
    expect(first.rows.map(row=>row.id)).toEqual(Array.from({length:12},(_,i)=>String(1000+i)));
    expect(first.remaining).toBe(18);
    const second=lane.nextSlice(pools,candidates,{screenedIds:first.rows.map(row=>row.id)},{perRun:100});
    expect(second.rows).toHaveLength(18); // all that is left, under the cap of 25
    expect(second.rows.map(row=>row.id)).not.toContain('2000');
    expect(second.rows.map(row=>row.id)).not.toContain('3000');
  });

  test('the owner\'s first pool for the lane is VISITPIEMONTE outside the screened box',()=>{
    const live=lane.parseQueue(fs.readFileSync(path.join(root,'scouting/queue.md'),'utf8'));
    // Row 8 was screened to the end on 2 Dec 2026 and is marked done; its box still has to keep the lane outside row 3's.
    const row8=lane.availablePools(live).find(item=>item.publisher==='VISITPIEMONTE. REGIONAL MARKETING AND PROMOTION'&&/^not /.test(item.box||''));
    expect(row8).toBeTruthy();
    const candidates=lane.parseCandidates(fs.readFileSync(path.join(root,'scouting/pools/oa-official-candidates.tsv'),'utf8'));
    const slice=lane.nextSlice([{...row8,skip:null}],candidates,{});
    expect(slice.rows.length).toBeGreaterThan(0);
    for(const row of slice.rows){
      expect(row.lat>=44.0&&row.lat<=44.75&&row.lon>=6.6&&row.lon<=7.75).toBe(false);
      expect(lane.withinPublishedSize(row)).toBe(true);
    }
  });

  test('a "not" box keeps tours outside it, and named pools are de-duplicated by start and length',()=>{
    expect(lane.inBox({lat:44.5,lon:7.0},'not 44.0,6.6,44.75,7.75')).toBe(false);
    expect(lane.inBox({lat:45.5,lon:7.0},'not 44.0,6.6,44.75,7.75')).toBe(true);
    expect(lane.dedupePublishers('Stages. Dedupe against: Turismo Torino e Provincia; Val Susa Outdoor. More.')).toEqual(['Turismo Torino e Provincia','Val Susa Outdoor']);
    const queue=lane.parseQueue(`| # | Pool | Region | Box | Notes | Status |
|---|---|---|---|---|---|
| 1 | Big Board | piedmont | not 44.0,6.6,44.75,7.75 | Dedupe against: Other Board. | claimed by backoffice lane 30 Nov |`);
    const candidates=lane.parseCandidates(tsv([
      {publisher:'Big Board',id:1,lat:44.5,lon:7.0},
      {publisher:'Big Board',id:2,lat:45.5,lon:7.0,km:6},
      {publisher:'Other Board',id:3,lat:45.5015,lon:7.0,km:6.4},
      {publisher:'Big Board',id:4,lat:45.6,lon:7.0,km:20},
      {publisher:'Big Board',id:5,lat:45.7,lon:7.0,km:8},
    ]));
    expect(lane.nextSlice(lane.availablePools(queue),candidates,{}).rows.map(row=>row.id)).toEqual(['5']);
  });

  test('with no open pool it screens nothing',()=>{
    const pools=lane.availablePools(lane.parseQueue(QUEUE.replace(/\| queued \|/g,'| done |')));
    expect(lane.nextSlice(pools,[],{}).pool).toBeNull();
  });
});

describe('scouted walks go through RULES.md',()=>{
  const go={step:'build',fig:{km:6,up:300,down:300,time:'2:00'},rt:{km:6,up:300},oneway:false,desc:'',more:'',times:[]};
  const clean={clean:true};const quiet={highway:{path:5000,track:800,unclassified:200}};
  const photo=[{lic:'CC BY-SA 4.0',dist:40,page:'https://commons.wikimedia.org/wiki/File:x.jpg'}];

  test.each([
    [{stage:{step:'size',why:'17 km'}},'size-or-scope'],
    [{stage:{step:'go',fig:null}},'no-figures'],
    [{stage:{...go,step:'grade',why:'published difficulty EE'}},'grade'],
    [{stage:{...go,step:'dedupe',why:'80% on main'}},'duplicate'],
    [{stage:go,build:{clean:false,why:'refused: folds'}},'line-not-drawn'],
    [{stage:{...go,desc:'Una variante porta al lago'},build:clean,roads:quiet},'variant-wording'],
    [{stage:go,build:clean,roads:{highway:{path:3000,tertiary:400}}},'roads'],
    [{stage:go,build:clean,roads:{highway:{path:1000,residential:1500}}},'roads'],
    [{stage:go,build:clean,roads:quiet,sac:{demanding_mountain_hiking:120}}],
  ])('holds a walk that breaks a rule (%#)',(input,rule='grade')=>{
    const result=lane.classifyWalk(input);
    expect(result.verdict).toBe('held');expect(result.rule).toBe(rule);
  });

  test('a check that did not run never reads as a clear result',()=>{
    const result=lane.classifyWalk({stage:go,build:clean,roads:quiet,photos:photo});
    expect(result.verdict).toBe('ready-for-review');
    expect(result.notes.join(' ')).toMatch(/Natura 2000 check not run/);
    expect(result.notes.join(' ')).not.toMatch(/no Natura 2000 site/);
    const noSearch=lane.classifyWalk({stage:go,build:clean,roads:quiet,natura2000:{hits:{}}});
    expect(noSearch).toEqual(expect.objectContaining({verdict:'held',rule:'photo-check-not-run'}));
  });

  test('Natura 2000 points the EEA service never answered are not an all-clear',()=>{
    const notes=n2000=>lane.classifyWalk({stage:go,build:clean,roads:quiet,photos:photo,natura2000:n2000}).notes.join(' ');
    expect(notes({points:12,hits:{},failed:12})).toMatch(/Natura 2000 check not run/);
    expect(notes({points:12,hits:{},failed:1})).toMatch(/Natura 2000 check not run/);
    expect(notes({points:12,hits:{},failed:1})).not.toMatch(/no Natura 2000 site/);
    expect(notes({points:12,hits:{'IT1110080 Val Troncea (layer 0)':3},failed:2}))
      .toMatch(/IT1110080 Val Troncea.*2 of 12 points not checked/);
    expect(notes({points:12,hits:{},failed:0})).toMatch(/no Natura 2000 site on the line/);
  });

  test('a tour whose photo search did not run stays unscreened for the next run',()=>{
    const pool={row:8,publisher:'Open Board',region:'piedmont'};
    const rows=lane.parseCandidates(tsv([{publisher:'Open Board',id:21,lat:45.5,lon:7.5},{publisher:'Open Board',id:22,lat:45.5,lon:7.5}]));
    const slice={pool,rows,remaining:0,exhausted:[]};
    const stage=id=>({...go,id:String(id)});
    const files={stage2:[stage(21),stage(22)],builds:{21:clean,22:clean},roads:{'scout-oa21':quiet,'scout-oa22':quiet},sac:{},natura2000:null,photos:{21:photo}};
    const screening=lane.collectScreening(slice,files);
    expect(screening.held).toEqual([expect.objectContaining({id:'oa-22',rule:'photo-check-not-run'})]);
    expect(lane.nextState(null,slice,screening).screenedIds).toEqual(['21']);
  });

  test('a walk that passes everything but the photo is a listed photo hold',()=>{
    const result=lane.classifyWalk({stage:go,build:clean,roads:quiet,sac:{mountain_hiking:900},photos:[{lic:'All rights reserved',dist:20}]});
    expect(result.verdict).toBe('photo-hold');
    expect(result.notes.join(' ')).toMatch(/T2 for 900 m/);
  });

  test('a walk with open photo leads waits for the CEO with the dog checks written on it',()=>{
    const result=lane.classifyWalk({stage:{...go,oneway:true},build:clean,roads:quiet,natura2000:{hits:{'IT1110080 Val Troncea (layer 0)':3}},photos:photo});
    expect(result.verdict).toBe('ready-for-review');
    expect(result.photoLeads).toHaveLength(1);
    expect(result.notes.join(' ')).toMatch(/Natura 2000: IT1110080/);
    expect(result.notes.join(' ')).toMatch(/dog rule to check/);
    expect(result.notes.join(' ')).toMatch(/there and back/);
  });

  test('a run collects candidates, photo holds and held walks, and keeps photo holds across runs',()=>{
    const pool={row:3,publisher:'Open Board',region:'piedmont'};
    const rows=lane.parseCandidates(tsv([{publisher:'Open Board',id:11,lat:45.5,lon:7.5},{publisher:'Open Board',id:12,lat:45.5,lon:7.5},{publisher:'Open Board',id:13,lat:45.5,lon:7.5}]));
    const slice={pool,rows,remaining:0,exhausted:[]};
    const stage=id=>({...go,id:String(id),title_it:`Giro ${id}`});
    const files={stage2:[stage(11),stage(12),{id:'13',step:'size',why:'20 km'}],builds:{11:clean,12:clean},
      roads:{'scout-oa11':quiet,'scout-oa12':quiet},sac:{},natura2000:{},photos:{11:photo,12:[]}};
    const screening=lane.collectScreening(slice,files,{at:'2026-11-30T09:00:00Z'});
    expect(screening.funnel).toEqual({tours:3,ready:1,photoHolds:1,held:1,byRule:{'size-or-scope':1}});
    expect(screening.candidates[0]).toEqual(expect.objectContaining({id:'oa-11',kind:'board-walk',status:'awaiting-ceo-selection',nextStage:'board-batch-build',region:'piedmont'}));
    const state=lane.nextState({screenedIds:['9'],photoHolds:[{id:'oa-1',listedAt:'2026-11-29'}]},slice,screening,{at:'2026-11-30T09:00:00Z'});
    expect(state.screenedIds).toEqual(['9','11','12','13']);
    expect(state.photoHolds.map(item=>item.id)).toEqual(['oa-1','oa-12']);
  });
});

describe('a selected board walk is built, not sent to the agents',()=>{
  test('it goes on the board build queue and admits no job',async()=>{
    const packet={candidates:[{id:'oa-11',kind:'board-walk',name:'Giro 11',region:'piedmont',sourceUrl:'https://www.outdooractive.com/it/r/11'}]};
    const review={decisions:[{candidateId:'oa-11',action:'send-to-verification'}]};
    expect(selectedNewTrails(packet,review)).toEqual([]);
    expect(selectedBoardWalks(packet,review)).toEqual([expect.objectContaining({id:'oa-11',nextStage:'board-batch-build'})]);
    const artifacts={};const store={setArtifact:async(id,value)=>{artifacts[id]=value;},getArtifact:async()=>null,putJobIfAbsent:async()=>{throw new Error('no job expected');}};
    const result=await admitNewTrailIntake(store,packet,review,{productionTrails:[]});
    expect(result.jobIds).toEqual([]);
    expect(result.summary).toEqual({selected:1,boardBuilds:1});
    expect(artifacts['new-trail-intake'].boardBuildQueue).toHaveLength(1);
  });
});
