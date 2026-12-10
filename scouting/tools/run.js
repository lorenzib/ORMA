// Dry-run wrapper around origin/main scripts/build-board-line.js (never --apply).
// usage: node run.js <repoDir> <tileCacheDir> <oaHtml> -- <builder args...>
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const [repo,cache,oaHtml]=process.argv.slice(2,5);
const argv=process.argv.slice(process.argv.indexOf('--')+1).filter(a=>a!=='--apply');
const B=require(path.join(repo,'scripts','build-board-line.js'));
// ORMA_BOARD_FOLDS=1 (the pre-screen): a line refused only because it goes out and comes straight back is
// looked at again. When every such stretch lies on the board's own line, the board walks it twice (a side
// trip, or the walkedTwice rule in RULES.md): the dry line is kept and BOARDFOLD names the stretches for the
// owner's check. A fold the board line does not have stays refused, as DRAWNFOLD. Never used with --apply.
let guideLine=null;
if(process.env.ORMA_BOARD_FOLDS==='1'){
  const BW=require(path.join(repo,'scripts','board-walk-bar')), real=BW.lineShape;
  BW.lineShape=(line,o)=>{
    const r=real(line,o);
    if(!(r.kind==='folds'||r.kind==='overlaps')||!guideLine) return r;
    const pts=B.densify(line,15); let along=0; const at=[0];
    for(let i=1;i<pts.length;i++){along+=B.meters(pts[i-1],pts[i]);at.push(along);}
    const onGuide=s=>{const near=pts.filter((_,i)=>Math.abs(at[i]-s.km*1000)<=s.metres); return near.length>0&&B.coverage(near,guideLine)>=0.95;};
    const spurs=r.spurs||[];
    if(r.kind==='overlaps'||(spurs.length&&spurs.every(onGuide))){
      console.log('BOARDFOLD',JSON.stringify({kind:r.kind,overlap:r.overlap,spurs:spurs.map(s=>({km:s.km,metres:s.metres}))}));
      return {...r,kind:'board-fold',problems:[],clean:true};
    }
    console.log('DRAWNFOLD',JSON.stringify(spurs.filter(s=>!onGuide(s)).map(s=>({km:s.km,metres:s.metres}))));
    return r;
  };
}
const UA='ORMA/1.0 (github lorenzib/ORMA; board-line builder)';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let last=0;
// ORMA_TILE_SHARE: one folder of OSM grid tiles shared by every pool (build-board-line asks for the same
// grid cell whichever walk needs it). A tile found there is linked into this pool's cache, not fetched again.
// Tiles are stored slim: walkable ways, woods and their nodes only, which is all the screen reads.
const SHARE=process.env.ORMA_TILE_SHARE||'';
const isWood=t=>t&&(t.landuse==='forest'||t.natural==='wood');
function slim(text){
  const d=JSON.parse(text); if(!Array.isArray(d.elements)) return text;
  const keep=new Set(), out=[];
  for(const e of d.elements){
    if(e.type==='way'&&e.tags&&(e.tags.highway||isWood(e.tags))){ out.push({type:'way',id:e.id,nodes:e.nodes,tags:e.tags}); for(const n of e.nodes) keep.add(n); }
    else if(e.type==='relation'&&isWood(e.tags)) out.push({type:'relation',id:e.id,members:e.members,tags:e.tags});
  }
  const woodWays=new Set(out.filter(e=>e.type==='relation').flatMap(r=>r.members.filter(m=>m.type==='way').map(m=>m.ref)));
  for(const e of d.elements) if(e.type==='way'&&woodWays.has(e.id)&&!(e.tags&&(e.tags.highway||isWood(e.tags)))){ out.push({type:'way',id:e.id,nodes:e.nodes,tags:e.tags||{}}); for(const n of e.nodes) keep.add(n); }
  for(const e of d.elements) if(e.type==='node'&&keep.has(e.id)) out.push({type:'node',id:e.id,lat:e.lat,lon:e.lon});
  return JSON.stringify({elements:out});
}
async function getJson(url){
  const name=crypto.createHash('md5').update(url).digest('hex')+'.json';
  const f=path.join(cache,name), shared=SHARE&&path.join(SHARE,name);
  if(fs.existsSync(f)) return JSON.parse(fs.readFileSync(f,'utf8'));
  if(shared&&fs.existsSync(shared)){ try{fs.linkSync(shared,f);}catch{fs.copyFileSync(shared,f);} return JSON.parse(fs.readFileSync(f,'utf8')); }
  for(let i=0;i<6;i++){
    const wait=1100-(Date.now()-last); if(wait>0) await sleep(wait); last=Date.now();
    const r=await fetch(url,{headers:{'User-Agent':UA}});
    if(r.ok){
      const t=SHARE?slim(await r.text()):await r.text();
      if(shared){ fs.mkdirSync(SHARE,{recursive:true}); fs.writeFileSync(shared,t); try{fs.linkSync(shared,f);}catch{fs.copyFileSync(shared,f);} }
      else fs.writeFileSync(f,t);
      return JSON.parse(t);
    }
    if(r.status===509||r.status===429||r.status>=500){await sleep(15000*(i+1));continue;}
    throw new Error(url+' '+r.status);
  }
  throw new Error('gave up '+url);
}
(async()=>{
  if(process.env.ORMA_BOARD_FOLDS==='1'){const g=B.parseGuide(fs.readFileSync(oaHtml,'utf8')); if(g) guideLine=argv.includes('--there-and-back')?B.thereAndBack(g.line):g.line;}
  const res=await B.main({argv,fetchText:async()=>fs.readFileSync(oaHtml,'utf8'),fetchJson:getJson,pauseMs:0,routesPath:path.join(repo,'data','board-line-routes.geojson')});
  if(res&&res.feature) fs.writeFileSync(process.env.OUT||'/dev/null',JSON.stringify(res.feature));
  if(res&&res.verdict) console.log('VERDICT',JSON.stringify({gc:res.verdict.guideCovered,lc:res.verdict.lineCovered,km:res.verdict.km,keep:res.verdict.keep}));
  if(res&&res.shape) console.log('SHAPE',JSON.stringify({kind:res.shape.kind,overlap:res.shape.overlap}));
  console.log('STATUS',res&&res.status);
})().catch(e=>{console.error(e.stack);process.exit(1)});
