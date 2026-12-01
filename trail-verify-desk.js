(function(){
  'use strict';
  /**
   * Trail verification, as one queue of plain questions.
   *
   * The older desks were organised around the pipeline: evidence on one page,
   * content on another, release on a third, each with its own vocabulary. One
   * trail therefore cost four visits. This desk keeps the same gates and the
   * same submit APIs, but presents them as a single list of trails, each with
   * the question that trail is actually waiting on.
   *
   * The rule for every card: the human check comes first, the machine's
   * workings go behind "Show the evidence". Nothing here publishes; the final
   * website diff stays a separate, deliberate check further down the page.
   */
  const URLS={
    dossier:'backoffice-data/dossier-review-queue.json',
    routeReview:'backoffice-data/route-review.json',
    orchestration:'backoffice-data/trail-orchestration.json',
    editorial:'backoffice-data/verified-trail-editorial-execution.json',
    staging:'backoffice-data/publication-staging.json',
    catalogue:'backoffice-data/catalogue-campaign.json',
    registry:'backoffice-data/orma-verified-registry.json',
    pipeline:'backoffice-data/pipeline-health.json',
    worker:'backoffice-data/worker-health.json',
    adjudications:'backoffice-data/gate-adjudications.json',
  };
  const LOCAL_MODE=['localhost','127.0.0.1'].includes(location.hostname);
  const DRAFT_KEY='orma-verify-notes-v1';
  const RECEIPT_KEY='orma-verify-receipts-v1';

  // Which agent a revision should go to. The rule is shared with the worker
  // pass that dispatches a standing gate on its own, so the desk and the
  // automation can never disagree about who is being asked.
  const {agentFromBlockers}=globalThis.ORMARevisionTarget;
  const {blockerDisposition}=globalThis.ORMABlockerKinds;

  const stateNode=document.getElementById('verifyState');
  const queueNode=document.getElementById('verifyQueue');
  const countNode=document.getElementById('verifyCount');
  const machineNodes={
    state:document.getElementById('verifyMachineState'),
    work:document.getElementById('verifyMachineWork'),
    controls:document.getElementById('verifyMachineControls'),
    stuck:document.getElementById('verifyStuck'),
    age:document.getElementById('verifyMachineAge'),
  };
  const answeredNode=document.getElementById('verifyAnswered');
  const blockedNode=document.getElementById('verifyBlocked');
  const prNode=document.getElementById('verifyPr');
  const prCountNode=document.getElementById('verifyPrCount');
  const refreshBtn=document.getElementById('verifyRefresh');

  let dossier={items:[]},orchestration={trails:[],summary:{}},editorial={outputs:[]},staging={items:[]},publication={requests:[]};
  // Stage-0 route choice: the earliest human gate, its own review artifact,
  // separate from the dossier queue. Carried here when the desks merged.
  let routeReview={items:[]};
  let catalogue={items:[]},registry={verified:[]};
  let pipeline=null,worker=null;
  // Cited recommendations against the blockers at a gate, written by the
  // adjudicator. Read only when a gate is actually waiting on one, because the
  // desk polls once a minute against a daily Firestore budget that is already
  // being spent.
  let adjudications={items:[]};
  let coverageError='';
  let drafts=stored(DRAFT_KEY),receipts=stored(RECEIPT_KEY);

  function stored(key){try{return JSON.parse(localStorage.getItem(key)||'{}');}catch(error){return {};}}
  function persist(key,value){try{localStorage.setItem(key,JSON.stringify(value));}catch(error){/* convenience only */}}
  function el(tag,className,text){const node=document.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=text;return node;}
  function num(value,suffix=''){return value===undefined||value===null||value===''?'—':`${value}${suffix}`;}
  function plural(count,word){return `${count} ${word}${count===1?'':'s'}`;}

  async function getJson(url,fallback){
    const response=await fetch(url,{cache:'no-store'});
    if(!response.ok){if(fallback!==undefined)return fallback;throw new Error(`Could not load ${url} (${response.status})`);}
    return response.json();
  }
  async function remote(){
    if(window.ORMABackoffice)return window.ORMABackoffice;
    await new Promise(resolve=>{window.addEventListener('dolopaws-auth-ready',resolve,{once:true});window.setTimeout(resolve,10000);});
    if(!window.ORMABackoffice)throw new Error('Sign in with a moderator account, then reload this page.');
    return window.ORMABackoffice;
  }
  async function artifact(id,url,fallback){
    if(LOCAL_MODE)return getJson(url,fallback);
    const result=await (await remote()).getArtifact(id);
    if(!result.ok){if(result.error==='artifact-not-found'&&fallback!==undefined)return fallback;throw new Error(`Could not load ${id}: ${result.error}`);}
    return result.data;
  }

  // ---- turning pipeline gates into questions a person can answer ----

  const GATES={
    'geometry-approval':{
      label:'Check the route',
      question:'Does this route match the official one?',
      checklist:[
        'The drawn line follows the official route',
        'The name and trail numbers match',
        'Branches and road crossings look right',
      ],
      reasons:[
        'The line does not follow the official route',
        'The start point or direction is wrong',
        'The name or trail numbers do not match',
        'A branch or crossing is drawn wrongly',
      ],
      scope:'This is about the route only. Parking and trail facts are checked separately.',
      approve:'Route looks right',
    },
    'dossier-approval':{
      label:'Check the trail facts',
      question:'Are these findings about the trail correct?',
      checklist:[],
      reasons:[
        'A finding is not supported by its source',
        'The evidence is too thin to verify',
        'A finding contradicts what the source says',
        'Something important about the trail is missing',
      ],
      scope:'Approving marks the trail verified. It still does not change the website.',
      approve:'Mark verified',
    },
    content:{
      label:'Check the description',
      question:'Is the written description right for this trail?',
      checklist:[
        'The summary matches what the route actually is',
        'Nothing claims a fact the evidence did not establish',
      ],
      reasons:[
        'The description claims more than the evidence shows',
        'The summary does not match the route',
        'The tone or wording is wrong for ORMA',
      ],
      scope:'Approving releases the text for publishing. The website diff is still checked at the end.',
      approve:'Description is right',
    },
    publish:{
      label:'Approve for publishing',
      question:'Ready to prepare this trail for the website?',
      checklist:['The trail page maps to the right existing trail or a new one'],
      reasons:[
        'This maps to the wrong trail',
        'It should be a new trail, not an update',
        'Not ready to publish yet',
      ],
      scope:'This prepares a pull request. You still review the website diff before anything goes live.',
      approve:'Prepare for publishing',
    },
  };


  /**
   * Blockers arrive as one machine string per failed claim, so a single
   * missing thing can appear three times:
   *
   *   logistics/recommended-start:    supported authoritative route guidance is required
   *   logistics/route-number-status:  supported authoritative route guidance is required
   *   logistics/route-number-sequence:supported authoritative route guidance is required
   *
   * That is one problem, not three. Each group states the problem once, in the
   * words of the thing a walker would miss, and says what would clear it.
   */
  const BLOCKER_GROUPS=[
    {
      match:/^logistics\/(recommended-start|route-number-)/,
      title:'No start point or directions',
      detail:'ORMA cannot say where this walk begins or which way to go. No authoritative source '
        + 'was found giving a start point, and no numbered or landmark sequence to follow.',
      remedy:'Find the official route sheet for this trail, a comune or department fiche giving the '
        + 'start and the order of the route. Without one the trail cannot be verified.',
    },
  ];

  /**
   * Not every blocking reason is a problem to read.
   *
   * advance-trail-orchestration pushes three different kinds of string into one
   * flat list: the claim that failed, the agent's overall recommendation, and
   * every open question the agent wrote down. Only the first names something a
   * person can act on. The other two are the agent thinking aloud, and a card
   * showed all of them at equal weight, so one missing route sheet arrived as
   * four full-width blocks under the same heading.
   *
   * They are the machine's working, so they go where the rest of the working
   * already goes: behind a disclosure.
   */
  const WORKING_NOTES=[
    // "recommendation is needs-resolution" restates that the check did not
    // pass, which the word BLOCKED at the top of the card already said.
    /:\s*recommendation is /,
    /:\s*open question\s*[—-]/,
  ];
  const isWorkingNote=text=>WORKING_NOTES.some(pattern=>pattern.test(text));

  /**
   * The checks, by the thing they look at. There are five of them and they do
   * not change often, so naming them beats "Terrain poi", which is the
   * variable name with a space put in it.
   */
  const CHECK_LABELS={
    logistics:'Getting there and getting around',
    regulatoryRanger:'Rules and access',
    terrainPoi:'Terrain and what is on the route',
    cartographer:'The route itself',
    evidenceLibrarian:'The sources behind the findings',
  };
  const checkLabel=agent=>CHECK_LABELS[agent]||blockerLabel(agent);

  /**
   * The heading already names the check that filed it, so repeating
   * "terrainPoi/" in the line under it says nothing. Strip the prefix and open
   * out what remains: "terrainPoi/surface: conflicted" becomes "Surface —
   * conflicted" under a heading of "Terrain poi".
   */
  function looseText(text){
    const stripped=String(text).replace(/^[A-Za-z][A-Za-z0-9]*[/:]\s*/,'');
    const parts=stripped.split(': ');
    if(parts.length<2)return stripped;
    return `${blockerLabel(parts[0])} — ${parts.slice(1).join(': ')}`;
  }

  /**
   * One entry per distinct problem, with the raw ids kept for hovering, plus
   * the agent's working kept separately so the card can fold it away.
   */
  function groupBlockers(reasons){
    const groups=[],loose=[],working=[];
    (reasons||[]).forEach(reason=>{
      const text=String(reason);
      const group=BLOCKER_GROUPS.find(candidate=>candidate.match.test(text));
      if(group){
        let existing=groups.find(entry=>entry.group===group);
        if(!existing){existing={group,raw:[]};groups.push(existing);}
        existing.raw.push(text);
        return;
      }
      (isWorkingNote(text)?working:loose).push(text);
    });
    // Several reasons from one agent used to render as several full-width
    // blocks, and "logistics/parking" and "logistics/access" made two of them
    // even though they are one check reporting twice. Key on the agent, which
    // is everything before the first slash or colon, so one check is one
    // heading with its reasons listed under it.
    const byHeading=new Map();
    loose.forEach(text=>{
      const heading=checkLabel(String(text).split(/[/:]/)[0]);
      if(!byHeading.has(heading))byHeading.set(heading,[]);
      byHeading.get(heading).push(text);
    });
    return {groups,loose:[...byHeading.entries()].map(([heading,texts])=>({heading,texts})),working};
  }

  const MIN_NOTE=10;
  const SHAPES=[['out-and-back','There and back'],['point-to-point','Point to point']];

  function shapeHelper(candidateId){
    const box=el('section','vd-shape');
    box.append(el('strong','','This route does not return to its start'));
    box.append(el('p','vd-shape-lede','If that is correct, declare its shape. The check then stops treating it as broken geometry. This composes the command; it does not save anything.'));

    let shape='out-and-back';
    const picker=el('div','vd-shape-picker');
    const command=el('code','vd-shape-command');
    const copy=el('button','vd-shape-copy','Copy command');copy.type='button';
    const note=el('input');
    note.type='text';
    note.placeholder='Why is it this shape? Recorded with the declaration.';

    // The CLI refuses a note under ten characters, so the desk must not hand out
    // a line that will fail. Quotes are escaped or the shell would eat the note.
    const render=()=>{
      const reason=note.value.trim();
      const ready=reason.length>=MIN_NOTE;
      // Single quotes so the shell expands nothing ($, `, \); a ' inside
      // the note closes the quote, adds an escaped ' and reopens it.
      const quoted=`'${(ready?reason:'why this shape').replace(/'/g,`'\\''`)}'`;
      command.textContent=`npm run backoffice:route-shape -- --trail ${candidateId} --shape ${shape} --note ${quoted}`;
      copy.disabled=!ready;
      copy.title=ready?'':`Add a note of at least ${MIN_NOTE} characters first`;
    };
    SHAPES.forEach(([value,label])=>{
      const chip=el('button','vd-shape-option',label);chip.type='button';
      if(value===shape)chip.classList.add('is-picked');
      chip.addEventListener('click',()=>{
        shape=value;
        [...picker.children].forEach(other=>other.classList.remove('is-picked'));
        chip.classList.add('is-picked');render();
      });
      picker.append(chip);
    });
    note.addEventListener('input',render);

    copy.addEventListener('click',async()=>{
      try{await navigator.clipboard.writeText(command.textContent);copy.textContent='Copied';}
      // A denied clipboard should not look like a failed declaration.
      catch(error){copy.textContent='Select the line and copy it';}
      setTimeout(()=>{copy.textContent='Copy command';},2500);
    });
    render();
    box.append(picker,note,command,copy);
    return box;
  }

  function geometryFacts(result){
    const comparison=result.comparison||{},assessment=result.assessment||{};
    return [
      ['Measured',num(comparison.reconstructedDistanceKm,' km')],
      ['Official',num(comparison.officialDistanceKm,' km')],
      ['Difference',num(comparison.distanceDeltaPercent,'%')],
      ['Closed loop',assessment.isClosed===undefined?'—':(assessment.isClosed?`Yes · ${num(assessment.closureDistanceM,' m')} gap`:'No')],
    ];
  }

  function routeSvg(coordinates){
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 700 300');svg.setAttribute('role','img');
    svg.setAttribute('aria-label','Route drawn from the mapped data');svg.classList.add('bo-route-svg');
    if(!coordinates||!coordinates.length)return svg;
    const xs=coordinates.map(point=>point[0]),ys=coordinates.map(point=>point[1]);
    const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
    const dx=maxX-minX||1,dy=maxY-minY||1;
    const points=coordinates.map(([x,y])=>`${30+(x-minX)/dx*640},${270-(y-minY)/dy*240}`).join(' ');
    const line=document.createElementNS(svg.namespaceURI,'polyline');
    line.setAttribute('points',points);line.setAttribute('fill','none');line.setAttribute('stroke','currentColor');
    line.setAttribute('stroke-width','5');line.setAttribute('stroke-linejoin','round');line.setAttribute('stroke-linecap','round');
    svg.append(line);return svg;
  }

  /**
   * The queue carries a summary of each agent output, not the record: the
   * record is its own document, and copying every one of them into the queue
   * is what pushed that artifact past what Firestore will store. So the full
   * output is fetched when someone actually opens it, which is the only time
   * it is read.
   */
  function machineOutput(output){
    const raw=el('details','vd-raw');
    const summary=el('summary','','Machine output');
    raw.append(summary);
    const body=el('pre','','');
    raw.append(body);
    let loaded=false;
    raw.addEventListener('toggle',async()=>{
      if(!raw.open||loaded)return;
      loaded=true;
      if(!output.resultRef){body.textContent=JSON.stringify(output.result||{},null,2);return;}
      const id=String(output.resultRef).replace(/^firestore:/,'');
      body.textContent='Loading…';
      try{
        const full=await artifact(id,`backoffice-data/${id}.json`,null);
        body.textContent=full?JSON.stringify(full,null,2)
          :'That agent output is no longer stored. The summary above is what the queue kept.';
      }catch(error){
        // A failed fetch must not read as an agent that found nothing.
        loaded=false;
        body.textContent=`Could not load the full output: ${error.message}`;
      }
    });
    return raw;
  }

  function evidenceBlock(item){
    const details=el('details','vd-evidence');
    details.append(el('summary','','Show the evidence'));
    // A card whose detail the queue could not afford to carry says so, rather
    // than looking like an agent that reported nothing.
    if(item.detailWithheld&&!(item.specialistOutputs||[]).length){
      const note=el('p','vd-evidence-withheld',
        'The queue was too full to keep this review’s detail. Nothing is lost: each agent output is stored separately, listed below.');
      details.append(note);
      (item.specialistOutputRefs||[]).forEach(ref=>details.append(el('p','vd-raw',String(ref).replace(/^firestore:/,''))));
    }
    (item.specialistOutputs||[]).forEach(output=>{
      const result=output.result||{};
      const panel=el('div','vd-evidence-panel');
      panel.append(el('h4','',`${output.agentId} · ${result.summary||result.assessment?.status||'result'}`));
      if(result.geometry?.coordinates)panel.append(routeSvg(result.geometry.coordinates));
      if(result.source?.url){
        const link=el('a','','Open the official source');
        link.href=result.source.url;link.target='_blank';link.rel='noopener';
        panel.append(link);
      }
      panel.append(machineOutput(output));
      details.append(panel);
    });
    if(item.claimResolution&&item.claimResolution.length){
      const history=el('div','vd-evidence-panel');
      history.append(el('h4','','What the agents already retried'));
      history.append(el('p','',item.claimResolution.map(entry=>`${entry.category}: ${String(entry.state||'').replace(/-/g,' ')}`).join(' · ')));
      details.append(history);
    }
    return details;
  }

  function claimLines(item){
    const claims=[];
    (item.specialistOutputs||[]).forEach(output=>(output.result?.claims||[]).forEach(claim=>claims.push(claim)));
    return claims;
  }

  function fromDossier(){
    return (dossier.items||[]).filter(item=>item.state==='awaiting-human').map(item=>({
      key:item.reviewId,
      gate:GATES[item.gateType]||GATES['dossier-approval'],
      trailName:item.trailName||item.candidateId,
      candidateId:item.candidateId,
      blockers:item.blockingReasons||[],
      // Set when the queue had to cut this gate's blocker list to fit its
      // budget. Every box then on the card can be ticked and the approval will
      // still be refused, because the gate checks the whole list -- so the
      // acceptance control says that instead of inviting the attempt.
      ballotAbridged:item.blockingReasonsAbridged===true,
      ready:item.approvalAllowed!==false,
      facts:(()=>{const carto=(item.specialistOutputs||[]).find(output=>output.agentId==='cartographer');return carto?geometryFacts(carto.result||{}):[];})(),
      openRoute:(()=>{const carto=(item.specialistOutputs||[]).find(output=>output.agentId==='cartographer');
        return carto?.result?.assessment?.isClosed===false;})(),
      claims:claimLines(item),
      verdicts:verdictsFor(item),
      evidence:()=>evidenceBlock(item),
      // Revision goes back to whoever raised the finding, so there is no
      // "revision owner" dropdown to think about.
      targetAgent:agentFromBlockers(item.blockingReasons)||(item.specialistOutputs||[])[0]?.agentId||'auditor',
      submit:(action,note,acceptedBlockers)=>send('dossier',{reviewId:item.reviewId,candidateId:item.candidateId,action,
        targetAgent:agentFromBlockers(item.blockingReasons)||(item.specialistOutputs||[])[0]?.agentId||'auditor',note,acceptedBlockers:acceptedBlockers||[]}),
    }));
  }

  // A recommendation is shown only while it answers the blockers in front of
  // the reader. Blockers are recomputed every pass, so one written against a
  // different set is about a different question and is withheld rather than
  // offered as though it still applied.
  function verdictsFor(item){
    const stored=(adjudications.items||[]).find(entry=>entry.reviewId===item.reviewId);
    if(!stored)return [];
    const now=(item.blockingReasons||[]).filter(reason=>!unwaivableBlocker(reason)).map(String);
    const then=(stored.blockers||[]).map(String);
    if(now.length!==then.length||!now.every(reason=>then.includes(reason)))return [];
    return stored.verdicts||[];
  }

  function fromContent(){
    return (editorial.outputs||[]).filter(output=>output.state==='awaiting-human'||output.reviewState==='awaiting-human').map(output=>({
      key:`content-${output.candidateId}`,
      gate:GATES.content,
      trailName:output.result?.title||output.trailName||output.candidateId,
      candidateId:output.candidateId,
      blockers:output.blockers||[],
      ready:true,
      facts:[],
      claims:[],
      summary:output.result?.summary||output.result?.intro||'',
      evidence:()=>{const details=el('details','vd-evidence');details.append(el('summary','','Show the evidence'));const raw=el('pre','',JSON.stringify(output.result||output,null,2));details.append(raw);return details;},
      submit:(action,note)=>send('content',{candidateId:output.candidateId,action,note}),
    }));
  }

  function fromPublish(){
    return (staging.items||[]).filter(item=>item.state==='awaiting-human').map(item=>({
      key:`publish-${item.candidateId}`,
      gate:GATES.publish,
      trailName:item.trailName||item.targetTrailId||item.candidateId,
      candidateId:item.candidateId,
      blockers:item.blockers||[],
      ready:true,
      facts:[['Maps to',item.targetTrailId||'new trail']],
      claims:[],
      evidence:()=>{const details=el('details','vd-evidence');details.append(el('summary','','Show the evidence'),el('pre','',JSON.stringify(item,null,2)));return details;},
      submit:(action,note)=>send('publication',{candidateId:item.candidateId,action,note}),
    }));
  }

  async function send(kind,payload){
    if(LOCAL_MODE)return {ok:true,reviewId:'local'};
    const api=await remote();
    if(kind==='dossier')return api.submitDossierReview(payload);
    if(kind==='route')return api.submitRouteReview(payload);
    if(kind==='publication')return api.submitPublicationReview(payload);
    return api.submitTrailReview({gate:'content-review',decisions:[payload]});
  }


  // ---- coverage: how much of the catalogue is actually verified ----

  const coverageNodes={
    headline:document.getElementById('verifyHeadline'),
    bar:document.getElementById('verifyBarFill'),
    split:document.getElementById('verifySplit'),
    blockers:document.getElementById('verifyBlockers'),
    age:document.getElementById('verifyCoverageAge'),
    checks:document.getElementById('verifyChecks'),
    why:document.getElementById('verifyWhy'),
    stages:document.getElementById('verifyStages'),
    guidance:document.getElementById('verifyGuidance'),
  };

  // The eleven checks a trail must complete. Spelled out because the desk kept
  // being asked why the count was zero, and the answer is not guessable from a
  // number: the safety *values* (shade cover, heat risk, exposure) feed the
  // match score and the blockers, and are not checks at all.
  const GRADUATION_CHECKS=[
    ['photo','Photo'],['route','Route'],['routeNumbers','Route numbers'],
    ['mapPoints','Map points'],['elevation','Elevation'],['water','Water'],
    ['heat','Heat'],['exposure','Exposure'],['livestock','Livestock'],
    ['surfaceHazards','Surface hazards'],['access','Access'],
  ];

  // campaignState is where a trail actually sits. Machine names read as
  // jargon, so each one says what it means for the person reading.
  const STAGE_LABELS={
    'verified-monitoring':'Verified, now monitored',
    'identity-check-queued':'Waiting for a route identity check',
    'source-identity-required':'Needs a route source before it can start',
    'agent-execution-failure':'Stuck: the agent run failed',
  };

  /**
   * Blocker ids are written for machines ("shadeCoverage-unknown"). Split the
   * camelCase and the dashes back into words rather than keeping a hand-built
   * dictionary that would silently miss every new blocker.
   */
  /**
   * What would actually clear each of the counted blockers. The list kept being
   * read as "add some links and 156 trails unblock", which is not what any of
   * these say: a link is evidence, and only two of them are about evidence at
   * all. Spelling out the remedy is cheaper than the wasted afternoon.
   */
  const BLOCKER_REMEDIES={
    'review-date-missing':'No date is recorded on which anyone reviewed this trail\'s safety facts. Only doing the review sets it; a link cannot.',
    'claim-sources-missing':'Every safety category claimed as reviewed must name a link covering it. Links help here, but only together with the review that cites them.',
    'category-review-incomplete':'Fewer than all six safety categories have been reviewed: water, heat, exposure, livestock, surface hazards, access.',
    'shadeCoverage-unknown':'No shade figure recorded. This feeds the match score, not verification.',
    'heatRisk-unknown':'No heat rating recorded. This feeds the match score, not verification.',
    'exposure-unknown':'No exposure rating recorded. This feeds the match score, not verification.',
    'surfaceHazards-unknown':'No surface hazards recorded. This feeds the match score, not verification.',
    'route-source-identity-unresolved':'No authoritative source names this route. An official route sheet is the one thing that clears it.',
    'route-number-guidance-unverified':'No authoritative start point or route order. An official route sheet is the one thing that clears it.',
    'usable-geometry-missing':'No usable line is stored for this route.',
  };

  function blockerLabel(id){
    const words=String(id||'').replace(/([a-z0-9])([A-Z])/g,'$1 $2').replace(/[-_]/g,' ').trim().toLowerCase();
    return words.charAt(0).toUpperCase()+words.slice(1);
  }

  function renderCoverage(){
    const items=catalogue.items||[];
    if(!items.length){
      // Never render "0 verified" when the figures simply could not be read:
      // a daily Firestore quota is a real and recurring cause here, and a
      // silent zero reads exactly like genuine bad news.
      coverageNodes.headline.textContent=coverageError
        ? 'Could not read the catalogue figures, so this is not a count of zero.'
        : 'Catalogue figures are not available yet.';
      if(coverageError)coverageNodes.split.textContent=coverageError;
      return;
    }
    // The registry is the record of what actually shipped as verified; the
    // catalogue flag can lag behind it, so trust whichever knows about more.
    const flagged=items.filter(item=>item.modernGraduationVerified===true).length;
    const registryCount=(registry.verified||[]).length;
    const verified=Math.max(flagged,registryCount);
    const total=items.length;
    const remaining=Math.max(total-verified,0);
    const imported=items.filter(item=>item.origin==='imported').length;
    const curated=total-imported;

    coverageNodes.headline.textContent=`${verified} of ${total} trails verified · ${remaining} to go`;
    coverageNodes.bar.style.width=`${Math.max((verified/total)*100,verified?1.5:0)}%`;
    coverageNodes.split.textContent=`${curated} written by hand · ${imported} imported from OpenStreetMap`;
    if(catalogue.generatedAt){
      const when=new Date(catalogue.generatedAt);
      if(!Number.isNaN(when.valueOf()))coverageNodes.age.textContent=`Counted ${when.toLocaleDateString()}`;
    }

    // The eleven catalogue data checks. Named for what they are: the page copy
    // above keeps them apart from ORMA Verified, which they are not.
    coverageNodes.checks.replaceChildren();
    GRADUATION_CHECKS.forEach(([, label])=>coverageNodes.checks.append(el('li','',label)));

    // Why the number is low. Deliberately no invented "entered" metric: a
    // trail waiting on a route source has not started either, so counting it
    // as progress would overstate exactly what this panel exists to explain.
    const why=[`${plural(flagged,'trail')} of ${total} ${flagged===1?'has':'have'} completed all eleven checks. `
      + 'The rest are not failing them, they are waiting earlier in the process:'];
    // The registry and the catalogue flag can disagree, and showing the larger
    // number beside a smaller stage count reads as a contradiction. Say it.
    if(registryCount!==flagged){
      why.push(`The verified registry lists ${registryCount}, while the catalogue flags ${flagged}. `
        + 'They disagree, which usually means the catalogue was counted before the most recent verification.');
    }
    coverageNodes.why.textContent=why.join(' ');

    const stages=new Map();
    items.forEach(item=>{
      const state=item.campaignState||'unknown';
      stages.set(state,(stages.get(state)||0)+1);
    });
    coverageNodes.stages.replaceChildren();
    [...stages.entries()].sort((a,b)=>b[1]-a[1]).forEach(([state,count])=>{
      const row=el('li');
      row.append(el('strong','',String(count)),el('span','',STAGE_LABELS[state]||state.replace(/-/g,' ')));
      row.title=state;
      coverageNodes.stages.append(row);
    });

    // The route-guidance gate is the actual ceiling: a trail nobody can number
    // can never complete the routeNumbers check, however much else is done.
    const summary=catalogue.summary||{};
    const outstanding=Number(summary.routeNumberGuidanceOutstanding);
    coverageNodes.guidance.textContent=Number.isFinite(outstanding)&&outstanding
      ? `Route guidance is the requirement that stops most trails: ${plural(outstanding,'trail')} still cannot show an authoritative `
        + `start point and direction, and cannot complete the route numbers check until they can.`
      : 'Every admitted trail must show authoritative route guidance: a start point '
        + 'and direction, or an ordered landmark sequence.';

    // Ranked, because the same handful of gaps blocks almost every trail:
    // closing one of them advances a hundred trails, reviewing one advances one.
    const counts=new Map();
    items.forEach(item=>{
      if(item.modernGraduationVerified===true)return;
      (item.baselineBlockers||[]).forEach(id=>counts.set(id,(counts.get(id)||0)+1));
    });
    const ranked=[...counts.entries()].sort((a,b)=>b[1]-a[1]).slice(0,6);
    coverageNodes.blockers.replaceChildren();
    if(!ranked.length){
      coverageNodes.blockers.append(el('li','','Nothing is recorded as blocking.'));
      return;
    }
    ranked.forEach(([id,count])=>{
      const row=el('li');
      const text=el('span','vd-blocker-text');
      text.append(el('span','vd-blocker-name',blockerLabel(id)));
      if(BLOCKER_REMEDIES[id])text.append(el('small','vd-blocker-remedy',BLOCKER_REMEDIES[id]));
      row.append(el('strong','',String(count)),text);
      row.title=id;
      coverageNodes.blockers.append(row);
    });
  }

  // ---- what the machine is doing, and where it has stopped ----

  const WORKER_RUN_URL='https://github.com/lorenzib/ORMA/actions/workflows/orma-backoffice-worker.yml';

  // Lane ids are the job type as the code writes it. Naming the ones that exist
  // beats a hand-built dictionary going stale, so unknown lanes fall back to the
  // id with its dashes opened out rather than being hidden.
  const LANE_LABELS={
    'trail-verification-specialist':'Gathering evidence about a trail',
    'trail-claim-resolution':'Re-checking findings that came back unresolved',
    'verified-trail-revision':'Rewriting a trail page after a revision',
    'hosted-editorial-publication':'Publishing written content',
    'verified-trail-editorial-first-pass':'Writing a first draft',
    'image-coverage':'Finding a photo for a trail',
  };
  function laneLabel(jobType){
    if(LANE_LABELS[jobType])return LANE_LABELS[jobType];
    const words=String(jobType||'').replace(/-/g,' ').trim();
    return words.charAt(0).toUpperCase()+words.slice(1);
  }

  function ago(value){
    const when=value?new Date(value):null;
    if(!when||Number.isNaN(when.valueOf()))return null;
    const hours=(Date.now()-when.valueOf())/3600000;
    if(hours<1)return 'less than an hour ago';
    if(hours<48)return `${Math.round(hours)} hours ago`;
    return `${Math.round(hours/24)} days ago`;
  }

  /**
   * A command with a copy button. The desk cannot run these itself: Firestore
   * refuses every write to backofficeJobs from a browser, deliberately, so a
   * button that claimed to stop a lane would be a lie. Handing over the exact
   * line is the honest version of the same control.
   */
  function commandBox(label, command){
    const box=el('div','vd-command');
    const code=el('code','',command);
    const copy=el('button','vd-command-copy',label);copy.type='button';
    copy.addEventListener('click',async()=>{
      try{await navigator.clipboard.writeText(command);copy.textContent='Copied';}
      catch(error){copy.textContent='Select the line and copy it';}
      window.setTimeout(()=>{copy.textContent=label;},2500);
    });
    box.append(code,copy);
    return box;
  }

  /** Is it running at all, and did the last run work? */
  function renderMachineState(){
    const node=machineNodes.state;
    node.classList.remove('is-bad','is-good');
    if(!worker){
      node.textContent='No record of the automation running. Either it has never run, or its figures could not be read.';
      return;
    }
    const last=worker.completedAt||worker.lastSuccessfulAt||worker.startedAt;
    const when=ago(last);
    const overdueAfter=Number(worker.delayAfterMinutes)||45;
    const minutesSince=last?(Date.now()-new Date(last).valueOf())/60000:null;
    const overdue=minutesSince!==null&&minutesSince>overdueAfter;

    if(worker.status==='running'){node.textContent=`A run is going on now, started ${ago(worker.startedAt)||'just now'}.`;return;}
    if(worker.status==='failed'){
      node.classList.add('is-bad');
      node.textContent=`The last run failed ${when||'recently'}: ${worker.lastFailure?.message||'no reason was recorded'}`;
      return;
    }
    if(worker.status==='blocked'){
      node.classList.add('is-bad');
      node.textContent=`The last run stopped before publishing ${when||'recently'}: ${worker.publicationGate?.message||'the website publication gate is closed'}`;
      return;
    }
    // The case this desk got wrong for five days: every run green, every job
    // refused. "The last run worked" was true and useless, so say what the runs
    // actually achieved rather than that they finished.
    if(worker.status==='degraded'){
      node.classList.add('is-bad');
      const idle=worker.lastUnproductive||{};
      const runs=Number(worker.consecutiveUnproductiveRuns||1);
      // ago() phrases everything as "5 days ago"; here it is a duration, not a
      // point in time.
      const stalled=(ago(idle.since||worker.lastProductiveAt)||'').replace(/ ago$/,'');
      const cause=idle.providerParked
        ?'The agents cannot reach the model provider, so this is not something a decision here can fix.'
        :idle.message||'No reason was recorded.';
      node.textContent=`The runs are going through, but nothing is getting done: ${runs} run${runs===1?'':'s'} in a row have finished no job${stalled?`, over ${stalled}`:''}. ${cause}`;
      return;
    }
    // Healthy but stale is the case that matters: nothing is broken, nothing is
    // running either, and a count of "0 failures" reads as if all were well.
    if(overdue){
      node.classList.add('is-bad');
      node.textContent=`The last run worked, but it was ${when}. It expects to run every ${Math.round((Number(worker.expectedIntervalMinutes)||180)/60)||3} hours, so it is behind or switched off.`;
      return;
    }
    node.classList.add('is-good');
    node.textContent=`The last run worked, ${when||'recently'}.`;
  }

  function renderMachine(){
    if(!machineNodes.state)return;
    renderMachineState();

    const work=pipeline&&pipeline.working?pipeline.working:null;
    const trailsRunning=Number((orchestration.summary||{}).running||0);
    const parts=[];
    if(trailsRunning)parts.push(`${plural(trailsRunning,'trail')} in progress`);
    if(work){
      if(work.running)parts.push(`${plural(work.running,'task')} running`);
      if(work.queued)parts.push(`${plural(work.queued,'task')} queued`);
    }
    machineNodes.work.textContent=parts.length?`${parts.join(' · ')}.`:'Nothing is in progress right now.';
    if(pipeline&&pipeline.generatedAt){
      const seen=ago(pipeline.generatedAt);
      machineNodes.age.textContent=seen?`Last counted ${seen}`:'';
    }

    machineNodes.controls.replaceChildren();
    const run=el('a','vd-run-now','Run it now');
    run.href=WORKER_RUN_URL;run.target='_blank';run.rel='noopener';
    machineNodes.controls.append(run);
    machineNodes.controls.append(el('small','vd-run-note',
      'Opens the automation on GitHub. "Run workflow" starts a pass immediately; it also runs itself every three hours.'));

    renderStuck();
  }

  function renderStuck(){
    const node=machineNodes.stuck;
    node.replaceChildren();
    if(!pipeline||!pipeline.stopped){
      node.append(el('p','vd-empty','No record of stopped work yet. It is written by the automation at the end of each run.'));
      return;
    }
    const stopped=pipeline.stopped;
    if(!stopped.total){
      node.append(el('p','vd-empty','Nothing has stopped. Every task is either running, queued or done.'));
      return;
    }

    node.append(el('h3','vd-stuck-title',`${plural(stopped.total,'task')} stopped`));
    // The distinction the whole panel exists for. A count of "88 blocked" reads
    // as a broken pipeline when 68 of them are an unpaid bill that resumes on
    // its own the moment it is paid.
    const split=el('p','vd-stuck-split');
    split.append(el('strong','',String(stopped.needsDecision)),el('span','',' need a decision from you · '),
      el('strong','',String(stopped.resumesItself)),el('span','',' start again on their own once the cause clears'));
    node.append(split);
    if(stopped.oldest)node.append(el('p','vd-stuck-age',`The oldest stopped ${ago(stopped.oldest)}.`));

    (pipeline.lanes||[]).filter(lane=>lane.stopped).forEach(lane=>{
      const row=el('article','vd-lane');
      const head=el('div','vd-lane-head');
      head.append(el('h4','',laneLabel(lane.jobType)),el('span','vd-lane-count',plural(lane.stopped,'task')));
      row.append(head);
      row.title=lane.jobType;

      (lane.causes||[]).forEach(cause=>{
        const item=el('div','vd-cause');
        item.append(el('strong','',`${cause.count}× ${cause.message}`));
        item.append(el('p','vd-cause-remedy',cause.remedy));
        row.append(item);
      });

      // A retired lane is the whole story: whatever its tasks failed on, no
      // code is left to run them, so "add credit and they resume" would be
      // false. Say that before anything about the errors themselves.
      if(lane.laneRetired&&!lane.carriesVerification){
        row.append(el('p','vd-lane-note is-retired',
          'Nothing runs this any more. These tasks cannot succeed and will not restart, whatever their reason says — clearing them is all that is left.'));
        row.append(commandBox('Copy the stop command',
          `npm run backoffice:retire-blocked-jobs -- --job-type ${lane.jobType} --apply --reason "no longer part of the pipeline"`));
        node.append(row);
        return;
      }
      if(lane.resumesItself===lane.stopped){
        row.append(el('p','vd-lane-note','Nothing to do here. The automation puts these back itself, ten per run, once the cause clears.'));
      }else if(lane.carriesVerification){
        // Retiring one of these would drop a trail out of verification without
        // anyone deciding to, so the desk offers no way to do it.
        row.append(el('p','vd-lane-note','This work carries trail verification, so it cannot be stopped from here. Fix the cause, or the trails waiting on it never finish.'));
      }else{
        row.append(el('p','vd-lane-note','If this kind of work no longer exists, stop it. That clears the stopped tasks; it does not delete any trail.'));
        row.append(commandBox('Copy the stop command',
          `npm run backoffice:retire-blocked-jobs -- --job-type ${lane.jobType} --apply --reason "no longer part of the pipeline"`));
      }
      node.append(row);
    });

    node.append(el('p','vd-lane-note','To list everything that can be stopped, without changing anything: npm run backoffice:retire-blocked-jobs'));
  }

  // ---- rendering ----

  const MIN_ACCEPT_REASON=10;

  // Mirrors UNWAIVABLE_BLOCKER_IDS in backoffice/workflows/compile-verified-dossier.js.
  // The desk is a browser script and cannot require it, so desk-accept-blockers.test.js
  // compares the two lists: change the contract without changing this and that test fails.
  //
  // Recognised by the id a blocker is filed under, never by its wording. This
  // was a regex over the sentence both producers ended with until #472 reworded
  // one of them, and for nineteen days the desk offered a tick-box for the one
  // blocker a reason cannot address. Ticking it got the moderator nowhere: the
  // approval was queued, the worker's compile threw, and the item simply never
  // moved.
  const UNWAIVABLE_BLOCKER_IDS=['logistics/recommended-start','logistics/route-number-status','logistics/route-number-sequence','logistics/route-number-switches','geometry/off-declared-route','not-closed-loop','implausibly-short','suspicious-coordinate-jump','relation-not-hiking-route','missing-member-geometry','disconnected-components','composite-coverage-dropped','composite-relations-changed','official-distance-conflict','declared-route-unavailable','route-source-identity-unresolved','route-source-identity-contradicted','route-geometry-unavailable','usable-geometry-missing','unmeasurable-offset'];
  const unwaivableBlocker=reason=>UNWAIVABLE_BLOCKER_IDS.includes(String(reason).split(':')[0].trim());

  // Ticking a blocker off. Five agents researching a trail always leave loose
  // ends, and a gate that opens only when none remain never opens. Accepting one
  // says this dossier can be verified; it never says the claim is true, so the
  // reason is required and is kept with the verification.
  //
  // One row per raw blocker string, because that string is what the contract
  // matches on. The grouped explanation above stays as it is: it is for reading,
  // this is for deciding.
  // How sure the adjudicator was, in words rather than a label nobody can rank.
  const CONFIDENCE_WORDS={
    corroborated:'two independent sources agree',
    'single-source':'one source only',
    unsourced:'no source found — reasoning only',
  };

  /**
   * What the adjudicator found about one blocker.
   *
   * A recommendation to accept pre-fills the reason box and nothing else: the
   * tick stays hers, because the sentence beside it is kept with the
   * verification for good and has to be a person's. A 'cannot-accept' is shown
   * too — that somebody looked and found nothing is the most useful thing to
   * know before deciding, and leaving it out would make silence look like
   * nobody having tried.
   */
  function verdictNote(verdict){
    if(!verdict)return null;
    const box=el('div',`vd-verdict is-${verdict.recommendation}`);
    const lede=verdict.recommendation==='accept'
      ?'ORMA automation suggests this does not stop verification:'
      :verdict.recommendation==='needs-supply'
        ?'ORMA automation: this has to be supplied, not ticked off.'
        :'ORMA automation looked and could not justify accepting this:';
    box.append(el('p','vd-verdict-lede',lede));
    if(verdict.reason)box.append(el('p','vd-verdict-reason',verdict.reason));
    const confidence=CONFIDENCE_WORDS[verdict.confidence];
    if(confidence)box.append(el('p','vd-verdict-confidence',confidence));
    if((verdict.sources||[]).length){
      const list=el('ul','vd-verdict-sources');
      verdict.sources.forEach(source=>{
        const row=el('li');
        const link=el('a','',source.publisher||source.url);
        link.href=source.url;link.target='_blank';link.rel='noopener noreferrer';
        row.append(link);
        if(source.quote)row.append(el('span','vd-verdict-quote',` “${source.quote}”`));
        list.append(row);
      });
      box.append(list);
    }
    return box;
  }

  function acceptanceList(decision,onChange){
    const waivable=decision.blockers.filter(reason=>!unwaivableBlocker(reason));
    const supplied=decision.blockers.filter(reason=>unwaivableBlocker(reason));
    const box=el('div','vd-accept');
    const accepted=new Map();

    // An abridged list cannot be ticked through: the gate weighs the whole
    // list, so the entries the queue dropped have no box to tick and the
    // approval is refused after it is queued, where nobody sees it.
    if(decision.ballotAbridged){
      box.append(el('p','vd-accept-blocked',
        'The queue had to shorten this list to fit, so not every blocker is shown and an approval here would be refused. Send it back to the agent, or run the worker to rebuild the queue and reopen this card.'));
      return {node:box,accepted,waivable:[]};
    }

    if(supplied.length){
      const note=el('p','vd-accept-blocked');
      note.textContent=supplied.length===1
        ?'Directions cannot be ticked off: a walker follows them, so they have to be supplied. Send it back to the agent.'
        :`${supplied.length} route-guidance blockers cannot be ticked off: a walker follows them, so they have to be supplied. Send it back to the agent.`;
      box.append(note);
    }
    if(!waivable.length)return {node:box,accepted,waivable};

    box.append(el('p','vd-accept-lede',
      'If you have looked at these and they do not stop the trail being verified, say why. Your reason is kept with the verification, and the claim itself stays exactly as the agent left it.'));

    waivable.forEach((reason,index)=>{
      const row=el('label','vd-accept-row');
      const tick=el('input');tick.type='checkbox';
      const text=el('span','vd-accept-text',looseText(String(reason)));
      const why=el('input');why.type='text';why.className='vd-accept-why';
      why.placeholder='Why does this not stop verification?';
      why.disabled=true;
      const update=()=>{
        why.disabled=!tick.checked;
        const value=why.value.trim();
        if(tick.checked&&value.length>=MIN_ACCEPT_REASON)accepted.set(String(reason),value);
        else accepted.delete(String(reason));
        row.classList.toggle('is-accepted',accepted.has(String(reason)));
        onChange();
      };
      tick.addEventListener('change',()=>{if(tick.checked)window.setTimeout(()=>why.focus(),0);update();});
      why.addEventListener('input',update);
      row.append(tick,text,why);
      // A suggested reason is typed into the box for her, never ticked for her.
      // Editing it is the normal case, not a correction: it is her sentence.
      const verdict=(decision.verdicts||[]).find(entry=>String(entry.blocker)===String(reason));
      if(verdict?.recommendation==='accept'&&verdict.reason)why.value=verdict.reason;
      box.append(row);
      const note=verdictNote(verdict);
      if(note)box.append(note);
      if(index===0)row.classList.add('is-first');
    });
    return {node:box,accepted,waivable};
  }

  function card(decision){
    const article=el('article',`vd-card${decision.ready?'':' is-blocked'}`);
    article.id=`review-${decision.key}`;
    const head=el('div','vd-card-head');
    const heading=el('div');
    heading.append(el('p','vd-gate',decision.gate.label),el('h2','',decision.trailName));
    head.append(heading);
    if(!decision.ready)head.append(el('span','vd-lock','Blocked'));
    article.append(head);
    // The question and its checklist are for deciding an approvable trail.
    // On a blocked one they are noise above the reason it is blocked.
    if(decision.ready)article.append(el('p','vd-question',decision.gate.question));

    // A blocked trail cannot be approved, so the reason is the story: it goes
    // directly under the name, before the question and the approval checklist.
    if(decision.blockers.length){
      const {groups,loose,working}=groupBlockers(decision.blockers);
      const box=el('div','vd-blockers');
      box.append(el('h3','','Cannot be approved yet'));
      // What the list actually is, before she starts reading it. Forty entries
      // of which three are contested is three decisions and a research
      // backlog; forty of which none are is not a decision at all, and saying
      // so is the difference between a sitting and an afternoon lost to
      // defending work nobody did.
      const split=blockerDisposition(decision.blockers);
      if(split.contested.length||split.unresearched.length){
        const note=el('p','vd-blocker-split');
        note.textContent=split.contested.length
          ? `${split.contested.length} where the sources disagree, and ${split.unresearched.length} where no source was found.`
          : `No source was found for any of these ${split.unresearched.length}. None of it is a disagreement you can settle — it is research the agents did not finish.`;
        box.append(note);
      }
      groups.forEach(({group,raw})=>{
        const item=el('div','vd-blocker');
        item.append(el('strong','',group.title),el('p','',group.detail),el('p','vd-remedy',group.remedy));
        // The machine ids stay reachable without taking up the card.
        item.title=raw.join('\n');
        box.append(item);
      });
      loose.forEach(({heading,texts})=>{
        const item=el('div','vd-blocker');
        item.append(el('strong','',heading));
        texts.forEach(text=>item.append(el('p','',looseText(text))));
        // The machine ids stay reachable without taking up the card.
        item.title=texts.join('\n');
        box.append(item);
      });
      // The agent's open questions and its own recommendation. If something
      // above already named the problem they add nothing, so they fold away.
      // If nothing did, they are all the card has and must stay visible.
      if(working.length){
        const named=groups.length||loose.length;
        const host=named?el('details','vd-blocker-working'):el('div','vd-blocker');
        if(named){
          host.append(el('summary','',`What the check was still asking (${working.length})`));
        }else{
          host.append(el('strong','','The check did not finish'));
        }
        working.forEach(text=>host.append(el('p','',text)));
        box.append(host);
      }
      article.append(box);
    }

    // Declared before the buttons so the gate can read it; filled in below.
    let acceptance=null;
    const approvable=()=>decision.ready
      ||(acceptance&&acceptance.waivable.length===decision.blockers.length
        &&acceptance.accepted.size===acceptance.waivable.length);

    if(decision.summary)article.append(el('p','vd-summary',decision.summary));

    // The checklist is the job. It used to be one sentence at the bottom of
    // the cartographer panel; here it is the first thing on the card.
    const checks=decision.ready?decision.gate.checklist.slice():[];
    if(decision.ready)decision.claims.forEach(claim=>checks.push(`${claim.category}: ${claim.proposedValue}`));
    if(checks.length){
      const list=el('ul','vd-checklist');
      checks.forEach(text=>list.append(el('li','',text)));
      article.append(el('h3','vd-checklist-title','What to check'),list);
    }

    if(decision.ready&&decision.facts.length){
      const facts=el('div','vd-facts');
      decision.facts.forEach(([label,value])=>{const box=el('div');box.append(el('small','',label),el('strong','',value));facts.append(box);});
      article.append(facts);
    }

    const receipt=receipts[decision.key];
    const note=el('textarea');
    note.placeholder='If it needs work, say exactly what is wrong.';
    // A draft is stored as {note}, so reading the entry itself put the string
    // "[object Object]" in the box. The queue reloads every minute and rebuilds
    // every card, so a note typed here was replaced by that within sixty
    // seconds, and a decision written over it went nowhere a person intended.
    note.value=(drafts[decision.key]?.note||receipt?.note||'');
    note.addEventListener('input',()=>{drafts[decision.key]={note:note.value};persist(DRAFT_KEY,drafts);});

    // A revision needs a precise note, and typing one for every trail is the
    // slow part. The common reasons for this gate write the note in one click,
    // and remain editable afterwards for anything they do not cover.
    const reasons=decision.gate.reasons||[];
    if(reasons.length&&!receipt){
      const list=el('div','vd-reasons');
      list.append(el('small','vd-reasons-label','Needs work because:'));
      reasons.forEach(reason=>{
        const chip=el('button','vd-reason',reason);chip.type='button';
        chip.addEventListener('click',()=>{
          const existing=note.value.trim();
          note.value=existing&&existing!==reason?`${existing}\n${reason}`:reason;
          drafts[decision.key]={note:note.value};persist(DRAFT_KEY,drafts);
          chip.classList.add('is-picked');
          note.dispatchEvent(new Event('input'));
        });
        list.append(chip);
      });
      article.append(list);
    }

    const actions=el('div','vd-actions');
    const status=el('p','vd-status',receipt?`Saved ${new Date(receipt.at).toLocaleTimeString()}. The next automation run picks it up.`:'');
    let approveButton=null;
    const syncApprove=()=>{
      if(!approveButton||receipt)return;
      const ok=approvable();
      approveButton.disabled=!ok;
      approveButton.title=ok?'':'Tick off every blocker with a reason, or send it back';
    };
    [['approve',decision.gate.approve,'is-approve'],['request-revision','Needs work',''],['reject','Reject','is-reject']].forEach(([action,label,cls])=>{
      const button=el('button',cls,label);button.type='button';
      if(action==='approve')approveButton=button;
      if(receipt)button.disabled=true;
      button.addEventListener('click',()=>decide(decision,action,note,article,status,
        action==='approve'&&acceptance?[...acceptance.accepted].map(([blocker,reason])=>({blocker,reason})):[]));
      actions.append(button);
    });
    if(!decision.ready&&decision.blockers.length){
      acceptance=acceptanceList(decision,syncApprove);
      article.append(acceptance.node);
    }
    syncApprove();
    if(receipt){note.disabled=true;}
    article.append(note,actions,status,el('p','vd-scope',decision.gate.scope));
    if(decision.openRoute&&decision.candidateId)article.append(shapeHelper(decision.candidateId));
    article.append(decision.evidence());
    return article;
  }

  async function decide(decision,action,note,article,status,acceptedBlockers){
    if(action!=='approve'&&!note.value.trim()){
      status.textContent='Say what needs fixing before sending it back.';
      note.focus();return;
    }
    article.querySelectorAll('button').forEach(button=>button.disabled=true);
    status.textContent='Saving…';
    try{
      const result=await decision.submit(action,note.value.trim(),acceptedBlockers||[]);
      if(result&&result.ok===false)throw new Error(result.error||'submit-failed');
      receipts[decision.key]={action,note:note.value.trim(),at:new Date().toISOString()};persist(RECEIPT_KEY,receipts);
      delete drafts[decision.key];persist(DRAFT_KEY,drafts);
      status.textContent='Saved. The next automation run picks it up.';
      note.disabled=true;
      window.setTimeout(load,1200);
    }catch(error){
      status.textContent=`Could not save: ${error.message}`;
      article.querySelectorAll('button').forEach(button=>{button.disabled=false;});
    }
  }

  function renderPullRequests(){
    const requests=(publication.requests||[]).filter(request=>request.state==='awaiting-human'||request.status==='awaiting-review');
    prCountNode.textContent=requests.length?plural(requests.length,'website change'):'Nothing waiting';
    prNode.replaceChildren();
    if(!requests.length){prNode.append(el('p','vd-empty','No website changes are waiting for a final look.'));return;}
    requests.forEach(request=>{
      const row=el('article','vd-pr');
      row.append(el('h3','',request.title||request.targetTrailId||request.candidateId));
      if(request.pullRequestUrl){
        const link=el('a','','Open the website diff');
        link.href=request.pullRequestUrl;link.target='_blank';link.rel='noopener';
        row.append(link);
      }
      row.append(el('p','vd-scope','Merging this pull request is what changes the live website.'));
      prNode.append(row);
    });
  }

  // Trails that gave up. A blocked trail has no gate, so it appears in no review
  // queue and the desk showed it nowhere at all -- it simply vanished from the
  // pipeline with no way to see that it had. It is terminal by design and frees
  // capacity for other work, but silently losing a trail is not the same as
  // deciding to stop on it.
  function blockedTrails(){
    return (orchestration.trails||[])
      .filter(trail=>trail.state==='blocked')
      .map(trail=>({
        trailId:trail.trailId||trail.candidateId,
        name:trail.trailName||trail.trailId||trail.candidateId,
        reasons:(trail.blockers||[]).map(String),
        stoppedAt:trail.updatedAt||null,
      }));
  }

  function renderBlocked(){
    if(!blockedNode)return;
    const stopped=blockedTrails();
    blockedNode.replaceChildren();
    blockedNode.hidden=!stopped.length;
    if(!stopped.length)return;
    blockedNode.append(el('h2','vd-blocked-title',
      `${plural(stopped.length,'trail')} stopped after every attempt`));
    blockedNode.append(el('p','vd-blocked-lede',
      'These are out of the queue and no longer hold a place, so other trails keep moving. They stay here until their evidence or their source changes.'));
    stopped.forEach(trail=>{
      const row=el('article','vd-blocked-row');
      row.append(el('strong','',trail.name));
      // One line per trail, so it names the problems and never the working.
      const {groups,loose,working}=groupBlockers(trail.reasons);
      const said=[...groups.map(entry=>entry.group.title),...loose.map(entry=>entry.heading)];
      if(!said.length&&working.length)said.push('The check did not finish');
      row.append(el('p','vd-blocked-why',said.length?said.join(' · '):'No reason was recorded.'));
      if(trail.stoppedAt)row.append(el('small','',`Stopped ${new Date(trail.stoppedAt).toLocaleDateString()}`));
      blockedNode.append(row);
    });
  }

  // ---- Stage 0: route choice ----------------------------------------------
  // The earliest human gate: which official route variant(s) become ORMA
  // trails. Its own review artifact, restored here when the dossier desk merged
  // into this one. Recording a choice queues it for automation; nothing
  // published changes.
  function routeNeedsHuman(item){return /human|direct-confirmation/i.test(item&&item.reviewState||'');}
  // What you answered, from this session and from Firestore. The question lives
  // in the route-review artifact, which only a cartographer run rebuilds, so
  // without reading the answers back the desk asks again on every visit for
  // every choice already made.
  const routeReceipts={};
  let routeDecisions=[];
  const ROUTE_ACTION_SAID={
    'approve-route':'Kept the chosen route',
    'approve-route-variants':'Kept the chosen route variants',
    'request-route-research':'Sent back for more research',
    'reject-route-source':'Rejected the source',
    'route-unresolved':'Left unresolved',
  };

  function stampMs(value){
    if(!value)return 0;
    if(typeof value.toDate==='function')return value.toDate().getTime();
    if(value.seconds)return Number(value.seconds)*1000;
    const parsed=Date.parse(value);return Number.isNaN(parsed)?0:parsed;
  }

  // Read once per page load and again after each submit, never on the minute
  // poll: this is a hundred-document read and the daily Firestore quota is
  // small. Nothing but this desk writes these, so that is current enough.
  async function loadRouteDecisions(){
    if(LOCAL_MODE)return;
    try{
      const result=await (await remote()).getRouteReviews();
      if(result&&result.ok)routeDecisions=result.reviews||[];
    }catch(error){/* the in-session receipt still covers what was just saved */}
  }

  /**
   * One answer per candidate, newest first. A decision automation refused
   * (blocked) or a later decision replaced (superseded) is not an answer, and
   * neither is one taken against an older version of the question — a rebuilt
   * artifact is the cartographer asking again.
   */
  function routeAnswers(){
    const answers=new Map();
    const askedMs=stampMs(routeReview.generatedAt);
    const remember=(candidateId,answer)=>{
      if(!candidateId)return;
      const current=answers.get(candidateId);
      if(!current||answer.at>=current.at)answers.set(candidateId,answer);
    };
    for(const review of routeDecisions){
      if(['blocked','superseded'].includes(review.status))continue;
      const at=stampMs(review.processedAt||review.submittedAt);
      if(at&&askedMs&&at<askedMs)continue;
      remember(review.candidateId,{at,action:review.action||'',status:review.status||'queued'});
    }
    for(const [candidateId,receipt] of Object.entries(routeReceipts))
      remember(candidateId,{at:receipt.at,action:receipt.action||'',status:'queued'});
    return answers;
  }

  async function submitRouteChoice(item,action,proposalIds,note,article,status){
    if(action==='approve'&&!proposalIds.length){status.textContent='Select at least one route variant to keep.';return;}
    const realAction=action==='approve'?(proposalIds.length>1?'approve-route-variants':'approve-route'):action;
    article.querySelectorAll('button').forEach(button=>{button.disabled=true;});
    status.classList.remove('is-error');status.textContent='Recording route choice…';
    try{
      const result=await send('route',{candidateId:item.candidateId,action:realAction,proposalIds,note:String(note||'').trim()});
      if(result&&result.ok===false)throw new Error(result.error||'submit failed');
      routeReceipts[item.candidateId]={at:Date.now(),action:realAction};
      status.textContent='Route choice saved. The next automation run collects it; nothing on the public site changed.';
      // Re-read the recorded answers before refreshing, so the card leaves the
      // queue on the strength of what Firestore holds and not only this tab.
      window.setTimeout(()=>{loadRouteDecisions().then(load);},1200);
    }catch(error){
      status.classList.add('is-error');status.textContent=`Could not record route choice: ${error.message}`;
      article.querySelectorAll('button').forEach(button=>{button.disabled=false;});
    }
  }

  function routeCard(item){
    const article=el('article','vd-card vd-route is-ready');
    article.id=`route-${item.candidateId}`;
    const head=el('div','vd-card-head');
    const heading=el('div');
    heading.append(el('p','vd-gate','Stage 0 · Route choice'),el('h2','',item.title||item.candidateId));
    head.append(heading,el('span','vd-route-mode',item.selectionMode==='one-or-more'?'Keep one or more variants':'Choose one route'));
    article.append(head);
    if(item.routeIdentity)article.append(el('p','vd-question',item.routeIdentity));
    if(Array.isArray(item.findings)&&item.findings.length){
      const list=el('ul','vd-checklist');
      item.findings.forEach(finding=>list.append(el('li','',typeof finding==='string'?finding:JSON.stringify(finding))));
      article.append(el('h3','vd-checklist-title','What the sources found'),list);
    }
    const multiple=item.selectionMode==='one-or-more';
    const proposals=el('div','vd-route-proposals');
    (item.proposals||[]).forEach(proposal=>{
      const label=el('label','vd-route-proposal');
      const input=document.createElement('input');
      input.type=multiple?'checkbox':'radio';input.name=`route-${item.candidateId}`;input.value=proposal.id;input.dataset.proposalId=proposal.id;
      if(proposal.recommended)input.checked=true;
      const text=el('div','vd-route-proposal-text');
      text.append(el('strong','',proposal.label||proposal.id));
      if(proposal.summary)text.append(el('p','',proposal.summary));
      if(proposal.recommended)text.append(el('small','vd-route-rec','Recommended'));
      label.append(input,text);
      proposals.append(label);
    });
    article.append(proposals);
    const note=document.createElement('textarea');
    note.placeholder='Optional: note why you kept, rejected or sent this route back for research…';
    article.append(note);
    const status=el('p','vd-status','');
    const actions=el('div','vd-actions');
    const chosen=()=>Array.from(proposals.querySelectorAll('input[data-proposal-id]:checked')).map(input=>input.value);
    [['approve',multiple?'Keep selected route(s)':'Keep this route','is-approve'],
      ['request-route-research','Send for more research',''],
      ['reject-route-source','Reject source','is-reject']].forEach(([action,label,cls])=>{
      const button=el('button',cls,label);button.type='button';
      button.addEventListener('click',()=>submitRouteChoice(item,action,chosen(),note.value,article,status));
      actions.append(button);
    });
    article.append(actions,status);
    article.append(el('small','vd-route-safety','Recording a route choice queues it for ORMA automation and never changes the public website.'));
    return article;
  }

  function routeChoiceCards(answers){
    return (routeReview.items||[]).filter(routeNeedsHuman)
      .filter(item=>!answers.has(item.candidateId)).map(routeCard);
  }

  // An answer already given is not a question. It stays on the page, under the
  // queue, because a choice automation has not collected yet is worth seeing —
  // just never worth being asked for a second time.
  function renderAnswered(answers){
    if(!answeredNode)return;
    const rows=(routeReview.items||[]).filter(routeNeedsHuman)
      .filter(item=>answers.has(item.candidateId));
    answeredNode.replaceChildren();
    answeredNode.hidden=!rows.length;
    if(!rows.length)return;
    answeredNode.append(el('h2','vd-answered-title',
      `${plural(rows.length,'route choice')} already recorded`));
    answeredNode.append(el('p','vd-answered-lede',
      'You have answered these. They are out of the queue and waiting on the next automation run, not on you.'));
    rows.forEach(item=>{
      const answer=answers.get(item.candidateId);
      const row=el('article','vd-answered-row');
      row.append(el('strong','',item.title||item.candidateId));
      row.append(el('p','',ROUTE_ACTION_SAID[answer.action]||'Decision recorded'));
      if(answer.at)row.append(el('small','',`Saved ${new Date(answer.at).toLocaleString()}`));
      answeredNode.append(row);
    });
  }

  function render(){
    // Trails that are clean by every automated check come first: they are one
    // click each, and burying them under the ones needing thought is what makes
    // a short queue feel long.
    // Route choice is stage 0, the earliest gate, so it leads the queue.
    const answers=routeAnswers();
    const routeCards=routeChoiceCards(answers);
    const decisions=[...fromDossier(),...fromContent(),...fromPublish()]
      .sort((a,b)=>Number(b.ready===true)-Number(a.ready===true));
    const total=routeCards.length+decisions.length;
    countNode.textContent=total?plural(total,'trail'):'Nothing waiting';
    queueNode.replaceChildren();
    if(!total){
      queueNode.append(el('p','vd-empty','Nothing needs you right now.'));
    }else{
      routeCards.forEach(cardNode=>queueNode.append(cardNode));
      decisions.forEach(decision=>queueNode.append(card(decision)));
    }
    renderMachine();
    renderAnswered(answers);
    renderBlocked();
    renderCoverage();
    renderPullRequests();
    // Deep links from Backoffice Home (#route-<id> / #review-<id>) land on the
    // right card. Once only, so the minute refresh does not keep yanking the
    // page back.
    if(!hashScrolled&&location.hash){
      const target=document.getElementById(location.hash.slice(1));
      if(target){target.scrollIntoView({block:'start'});hashScrolled=true;}
    }
  }
  let hashScrolled=false;

  async function load(){
    refreshBtn.disabled=true;
    try{
      [dossier,routeReview,orchestration,editorial,staging,publication,catalogue,registry,pipeline,worker]=await Promise.all([
        artifact('dossier-review-queue',URLS.dossier,{items:[]}),
        artifact('route-review',URLS.routeReview,{items:[]}),
        artifact('trail-orchestration',URLS.orchestration,{trails:[],summary:{}}),
        artifact('verified-trail-editorial-execution',URLS.editorial,{outputs:[]}),
        artifact('publication-staging',URLS.staging,{items:[]}),
        artifact('publication-requests',null,{requests:[]}),
        artifact('catalogue-campaign',URLS.catalogue,{items:[]}),
        artifact('orma-verified-registry-live',URLS.registry,{verified:[]}),
        artifact('pipeline-health',URLS.pipeline,null),
        artifact('worker-health',URLS.worker,null),
      ]);
      // One more read, and only when it can change what is on screen: a gate
      // waiting with a blocker a reason could clear. Unconditional, this would
      // be 1,440 reads a day against a budget that is already running out
      // before midnight.
      adjudications=(dossier.items||[]).some(item=>item.state==='awaiting-human'
        &&(item.blockingReasons||[]).some(reason=>!unwaivableBlocker(reason)))
        ?await artifact('gate-adjudications',URLS.adjudications,{items:[]})
        :{items:[]};
      coverageError='';
      stateNode.textContent='';
      stateNode.classList.remove('is-error');
      render();
    }catch(error){
      coverageError=error.message;
      stateNode.classList.add('is-error');
      stateNode.textContent=/quota/i.test(error.message)
        ? `${error.message} The daily Firestore quota resets after midnight Pacific; the figures are stale, not zero.`
        : error.message;
      renderCoverage();
    }finally{
      refreshBtn.disabled=false;
    }
  }

  // The Refresh button is the one place a person asks for everything again, so
  // it re-reads the recorded answers too; the minute poll does not.
  refreshBtn.addEventListener('click',()=>loadRouteDecisions().then(load));
  loadRouteDecisions().then(load);
  // Poll once a minute, and only while the tab is visible, so a backgrounded
  // desk cannot drain the Firestore daily quota.
  // Refreshing on top of somebody mid-decision takes away the box they are
  // typing in and the line that just told them what happened. A minute is
  // shorter than reading a blocker list and writing why it does not matter.
  function busy(){
    const active=document.activeElement;
    if(active&&queueNode.contains(active)&&/^(TEXTAREA|INPUT|BUTTON)$/.test(active.tagName))return true;
    return [...queueNode.querySelectorAll('textarea,.vd-accept-why')].some(field=>field.value.trim())
      ||[...queueNode.querySelectorAll('.vd-status')].some(line=>line.textContent.trim());
  }
  window.setInterval(()=>{if(!document.hidden&&!busy())load();},60000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)load();});
})();
