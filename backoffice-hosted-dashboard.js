(function(){
  'use strict';

  const set=(id,value)=>{const node=document.getElementById(id);if(node)node.textContent=value;};
  const REFRESH_SECONDS=900;
  let loading=false;
  let seconds=REFRESH_SECONDS;
  let lastLoadedAt=null;

  function element(tag,className,text){
    const node=document.createElement(tag);
    if(className)node.className=className;
    if(text!==undefined)node.textContent=text;
    return node;
  }

  async function api(){
    if(window.ORMABackoffice)return window.ORMABackoffice;
    await new Promise(resolve=>{
      let settled=false;
      const done=()=>{if(settled)return;settled=true;window.removeEventListener('dolopaws-auth-ready',done);resolve();};
      window.addEventListener('dolopaws-auth-ready',done);
      window.setTimeout(done,10000);
    });
    if(!window.ORMABackoffice)throw new Error('The protected backoffice connection could not start. Sign in again and reload.');
    return window.ORMABackoffice;
  }

  async function required(remote,id){
    const result=await remote.getArtifact(id);
    if(!result?.ok)throw new Error(`Could not load ${id}: ${result?.error||'unknown error'}`);
    return result.data||{};
  }

  async function optional(remote,id,fallback){
    const result=await remote.getArtifact(id);
    if(!result?.ok&&result?.error!=='artifact-not-found')throw new Error(`Could not load ${id}: ${result?.error||'unknown error'}`);
    return result?.ok?result.data:fallback;
  }

  function renderDecisions(model,community){
    const queue=document.getElementById('executiveDecisionQueue');
    queue.replaceChildren();
    if(community.items.length){
      const count=community.items.length;
      const types=new Set(community.items.map(item=>item.type));
      const card=element('article','bo-exec-decision is-priority is-community');
      const owner=element('span','bo-owner-chip is-you','Your turn');
      const body=element('div','bo-exec-decision-body');
      body.append(element('small','','Community gate'),element('h3','',`${count} user submission${count===1?'':'s'} need review`),
        element('p','',`Check ${Array.from(types).map(type=>({flag:'hazards',photo:'photos',review:'reviews',placeDog:'place reports',correction:'page corrections'}[type]||type)).join(', ')} before anything changes on the public site.`));
      const link=element('a','',`Review community queue ↗`);link.href='community-moderation-desk.html';
      card.append(owner,body,link);queue.append(card);
    }
    for(const task of model.decisions){
      const card=element('article',`bo-exec-decision is-priority is-${task.kind}`);
      const owner=element('span','bo-owner-chip is-you','Your turn');
      const body=element('div','bo-exec-decision-body');
      body.append(element('small','',task.stage),element('h3','',task.title),element('p','',task.description));
      const link=element('a','',`${task.actionLabel} ↗`);
      link.href=task.href;
      if(task.external){link.target='_blank';link.rel='noopener';}
      card.append(owner,body,link);
      queue.append(card);
    }
    // Not a decision -- no verification gate waits on a person -- but nothing
    // will move these trails until somebody looks, and the headline counts them.
    for(const item of model.stuckItems||[]){
      const card=element('article','bo-exec-decision is-stopped');
      const owner=element('span','bo-owner-chip is-you','Your turn');
      const body=element('div','bo-exec-decision-body');
      body.append(element('small','','Stopped trail'),element('h3','',item.title),element('p','',(item.reasons||[]).join(' · ')));
      const link=item.href?element('a','',`${item.nextAction} ↗`):null;
      if(link){link.href=item.href;if(item.external){link.target='_blank';link.rel='noopener';}}
      card.append(owner,body,...(link?[link]:[]));
      queue.append(card);
    }
    if(!queue.children.length)queue.append(element('p','bo-decision-empty','Nothing needs your decision. ORMA will return work here when it is ready.'));
  }

  function activityTitle(item){
    const action=item.action||(item.decisions||[]).map(decision=>decision.action).filter(Boolean).join(', ');
    const stream={dossier:'Evidence',route:'Route choice',content:'Trail content',publication:'Release','new-trail':'New Trail',hazard:'Hazard'}[item.stream]||'Workflow';
    return `${stream}${action?` · ${action.replace(/-/g,' ')}`:''}`;
  }

  function renderActivity(model){
    const list=document.getElementById('dashboardActivity');
    list.replaceChildren();
    for(const item of model.activity.slice(0,5)){
      const row=element('li',`bo-activity-item is-${item.status||'processed'}`);
      const marker=element('span','bo-activity-marker');
      const body=element('div');
      body.append(element('small','',activityTitle(item)),element('strong','',item.title),element('p','',item.message));
      const state=element('span','bo-activity-state',(item.status||'processed').replace(/-/g,' '));
      row.append(marker,body,state);
      const published=item.status==='published';
      const href=published?(item.publicUrl||item.deploymentRunUrl||item.pullRequestUrl):(item.pullRequestUrl||item.workflowRunUrl);
      if(href){
        const link=element('a','',published&&item.publicUrl?'Open live trail ↗':item.pullRequestUrl?'Open PR ↗':'Inspect run ↗');
        link.href=href;link.target='_blank';link.rel='noopener';row.append(link);
      }
      list.append(row);
    }
    if(!list.children.length)list.append(element('li','bo-decision-empty','No recent decision receipt is available.'));
  }

  function renderHealth(id,health,meta){
    const card=document.getElementById(id);
    const action=document.getElementById(`${id}Action`);
    card.className=`bo-health-item is-${health.state}`;
    set(`${id}Label`,health.label);
    set(`${id}Title`,health.title);
    set(`${id}Copy`,health.message);
    set(`${id}Meta`,meta);
    if(health.runUrl){action.href=health.runUrl;action.hidden=false;}else action.hidden=true;
  }

  function note(id,text){
    const node=document.getElementById(id);
    if(!node)return;
    node.textContent=text;node.hidden=!text;
  }

  function renderBlockingIssues(model){
    const list=document.getElementById('blockingIssuesList');
    if(!list)return;
    list.replaceChildren();
    for(const item of model.blockingIssues||[]){
      const row=element('article','bo-blocking-row');
      const copy=element('div','bo-blocking-copy');
      copy.append(element('h3','',item.title));
      const reasons=element('ul','bo-blocking-reasons');
      (item.reasons||[]).forEach(reason=>reasons.append(element('li','',reason)));
      copy.append(reasons);
      const owner=element('span',`bo-blocking-owner is-${String(item.owner||'agents').toLowerCase()}`,item.owner||'Agents');
      const action=item.href?element('a','bo-blocking-action',`${item.nextAction} ↗`):element('span','bo-blocking-action is-waiting',item.nextAction);
      if(item.href){action.href=item.href;if(item.external){action.target='_blank';action.rel='noopener';}}
      row.append(copy,owner,action);list.append(row);
    }
    if(!list.children.length)list.append(element('p','bo-decision-empty','No trail currently has a blocking issue.'));
  }

  function render(model,community){
    set('needsReviewCount',model.summary.needsYou+community.items.length);
    set('agentWorkCount',model.summary.agentWork);
    note('agentWorkNote',model.agentHeld
      ?`${model.agentHeld} on hold: paid research is off`
      :'');
    set('publicWarningCount',model.summary.blockers);
    set('publishedCount',model.summary.prsReady);
    set('existingCatalogueProgress',`${model.trackedTrails} tracked · ${model.summary.agentWork} agent jobs${model.agentHeld?` (${model.agentHeld} on hold)`:''} · ${model.summary.blockers} blocked`);
    set('newTrailProgress',`${model.newTrailProgress.candidates} candidates · ${model.newTrailProgress.waiting} need you`);
    set('groundskeeperProgress',`${model.groundskeeperProgress.active} warnings · ${model.groundskeeperProgress.waiting} need review`);
    set('communityProgress',community.items.length?`${community.items.length} submissions need you`:'Queue clear');
    const workerMeta=model.workerHealth.meta
      ?model.workerHealth.meta
      :model.workerHealth.state==='blocked'
      ?'Agent queues remain active · publication waits for green CI'
      :model.workerHealth.state==='failed'&&model.workerHealth.consecutiveFailures>1
      ?`${model.workerHealth.consecutiveFailures} consecutive failures`
      :'Protected heartbeat';
    renderHealth('workerHealth',model.workerHealth,workerMeta);
    renderHealth('campaignHealth',model.campaignHealth,model.campaignHealth.meta);
    renderBlockingIssues(model);
    renderDecisions(model,community);
    renderActivity(model);
  }

  function bindBlockingIssues(){
    const toggle=document.getElementById('blockingIssuesToggle');
    const panel=document.getElementById('blockingIssuesPanel');
    const label=document.getElementById('blockingIssuesToggleLabel');
    if(!toggle||!panel)return;
    toggle.addEventListener('click',()=>{
      const opening=panel.hidden;
      panel.hidden=!opening;
      toggle.setAttribute('aria-expanded',String(opening));
      if(label)label.textContent=opening?'Hide breakdown':'View breakdown';
    });
  }


  // Coverage grid: the inspection surface. Filtering is local to the already-loaded
  // rows, so changing a filter never costs another Firestore read.
  let coverage={rows:[],summary:{}};
  let coverageFilter='all';
  let coverageQuery='';

  const HAZARD_LABEL={active:'Live',unconfirmed:'Unconfirmed',clear:'Clear'};

  function waitingOnYou(row){return Boolean(row.verificationProgress&&row.verificationProgress.waitingOnYou);}

  function coverageMatches(row){
    if(coverageFilter==='not-verified'&&row.verified==='verified')return false;
    if(coverageFilter==='waiting'&&!waitingOnYou(row))return false;
    if(coverageFilter==='hazard'&&!row.hazards.length)return false;
    if(coverageFilter==='done'&&row.verified!=='verified')return false;
    if(!coverageQuery)return true;
    return `${row.title} ${row.area} ${row.valley} ${row.trailId}`.toLowerCase().includes(coverageQuery);
  }

  function coverageCell(state,label,detail){
    const cell=element('td');
    cell.append(element('span',`bo-coverage-pill is-${state}`,label));
    if(detail)cell.append(element('small','bo-coverage-step',detail));
    return cell;
  }

  /**
   * How far along, and who is holding it. The step count is the part that
   * answers "how far are we from verified" without opening anything; the
   * second half is the part that says whether the answer is up to you.
   */
  function progressDetail(progress){
    if(!progress)return '';
    const where=progress.step?`Step ${progress.step} of ${progress.of}`:'Off the main path';
    if(progress.waitingOnYou){
      return progress.blockers
        ? `${where} · waiting on you — ${progress.blockers} blocker${progress.blockers===1?'':'s'} to clear first`
        : `${where} · waiting on you`;
    }
    return progress.by?`${where} · ${progress.by} working`:where;
  }

  function coverageRow(row){
    const tr=element('tr');
    const name=element('td','bo-coverage-name');
    name.append(element('strong','',row.title));
    const context=[row.title!==row.trailId?row.trailId:'',row.valley||row.area,
      row.region==='dolomites'?'Dolomites':''].filter(Boolean).join(' · ');
    if(context)name.append(element('small','',context));
    tr.append(name);
    const progress=row.verificationProgress;
    if(row.verified==='verified')tr.append(coverageCell('ok','Verified','Step 8 of 8 · complete'));
    else if(row.verified==='in-progress')tr.append(coverageCell(progress&&progress.waitingOnYou?'waiting':'progress',
      (progress&&progress.label)||row.verificationStage||'In progress',progressDetail(progress)));
    else tr.append(coverageCell('todo','Not started','Step 0 of 8 · not in the pipeline'));
    const hazard=coverageCell(row.hazardState==='active'?'alert':row.hazardState==='unconfirmed'?'progress':'ok',
      HAZARD_LABEL[row.hazardState]||'Clear');
    if(row.hazards.length)hazard.title=row.hazards.map(item=>item.title).join('\n');
    tr.append(hazard);
    return tr;
  }

  function renderProgrammes(board){
    const host=document.getElementById('programmeBoard');
    if(!host)return;
    const cards=(board?.programmes||[]).map(programme=>{
      const card=element('article','bo-programme'
        +(programme.settled?' is-settled':'')+(programme.available?'':' is-absent'));

      const head=element('div','bo-programme-head');
      head.append(element('h3',null,programme.name),
        element('p','bo-programme-headline',programme.headline));
      card.append(head);
      // A programme with no summary says that once, in its headline, and stops.
      // The first version printed the same sentence twice.
      if(!programme.available)return card;

      const stats=element('div','bo-programme-stats');
      for(const item of programme.throughput||[]){
        const cell=element('div',item.warn?'is-warning':item.emphasis?'is-emphasis':null);
        cell.append(element('strong',null,String(item.value)),element('span',null,item.label));
        stats.append(cell);
      }
      card.append(stats);

      for(const note of programme.notes||[])card.append(element('p','bo-programme-note',note));

      // Two piles, each headed by who can clear it.
      for(const group of programme.gaps?.groups||[]){
        const box=element('section','bo-gap-group'+(group.rows.some(row=>row.unwaivable)?' is-blocking':''));
        box.append(element('h4',null,group.title),element('p',null,group.note));
        for(const row of group.rows){
          const line=element('div','bo-gap');
          line.append(element('strong',null,row.label),
            element('span',null,`${row.open} trail${row.open===1?'':'s'}`
              +(row.oldestDays===null?'':` · oldest ${row.oldestDays}d`)));
          if(row.why)line.append(element('em',null,row.why));
          box.append(line);
        }
        card.append(box);
      }

      if(programme.thinnest&&programme.thinnest.length){
        const box=element('section','bo-gap-group');
        box.append(element('h4',null,'Where ORMA is thinnest'),
          element('p',null,'Fewest published trails first — scouting now ranks by this.'));
        for(const row of programme.thinnest){
          const line=element('div','bo-gap');
          line.append(element('strong',null,row.valley),
            element('span',null,`${row.published} published · ${row.verified} verified`));
          box.append(line);
        }
        card.append(box);
      }

      const foot=element('div','bo-programme-foot');
      if(programme.retries?.sentence)foot.append(element('p',null,programme.retries.sentence));
      if(programme.retries?.neverPaid?.length){
        foot.append(element('p',null,
          `Never resolved anything yet: ${programme.retries.neverPaid.join(', ')}.`));
      }
      if(programme.cost?.sentence)foot.append(element('p',null,programme.cost.sentence));
      if(programme.cost?.todaySentence)foot.append(element('p',null,programme.cost.todaySentence));
      if(programme.unmeasured||programme.unplacedTrails){
        foot.append(element('p',null,
          `${programme.unmeasured} valley${programme.unmeasured===1?' has':'s have'} no evidence file`
          +`${programme.unplacedTrails?`; ${programme.unplacedTrails} trail${programme.unplacedTrails===1?' carries':'s carry'} no valley and ${programme.unplacedTrails===1?'is':'are'} in no figure above`:''}.`));
      }
      const f=programme.freshness||{};
      const age=[];
      if(f.writtenHoursAgo!==null&&f.writtenHoursAgo!==undefined)age.push(`updated ${f.writtenHoursAgo}h ago`);
      if(f.oldestClaimDays!==null&&f.oldestClaimDays!==undefined)age.push(`oldest untouched question ${f.oldestClaimDays}d`);
      // Said even when stale: a green panel over a two-day-old summary is the
      // failure this section exists to prevent.
      foot.append(element('p',null,age.length?age.join(' · '):'Freshness not recorded.'));
      card.append(foot);
      return card;
    });
    host.replaceChildren(...(cards.length?cards:[element('p','bo-empty','No programme summaries yet.')]));
  }

  function renderCoverage(){
    const body=document.getElementById('coverageRows');
    const empty=document.getElementById('coverageEmpty');
    if(!body)return;
    const visible=coverage.rows.filter(coverageMatches);
    body.replaceChildren(...visible.map(coverageRow));
    if(empty)empty.hidden=visible.length>0;
    const caption=document.getElementById('coverageCaption');
    if(caption)caption.textContent=`${visible.length} of ${coverage.rows.length} trails`;
    const summary=coverage.summary||{};
    set('coverageVerified',`${summary.verified||0}/${summary.trails||0}`);
    set('coverageWaiting',String(coverage.rows.filter(waitingOnYou).length));
    set('coverageHazards',String(summary.trailsWithHazards||0));
  }

  function bindCoverageControls(){
    const search=document.getElementById('coverageSearch');
    if(search)search.addEventListener('input',()=>{coverageQuery=search.value.trim().toLowerCase();renderCoverage();});
    for(const button of document.querySelectorAll('[data-coverage-filter]')){
      button.addEventListener('click',()=>{
        coverageFilter=button.dataset.coverageFilter;
        for(const other of document.querySelectorAll('[data-coverage-filter]'))
          other.setAttribute('aria-pressed',String(other===button));
        renderCoverage();
      });
    }
  }

  async function load(){
    if(loading)return;
    loading=true;
    const refresh=document.getElementById('refreshDashboard');
    refresh.disabled=true;
    set('dashboardUpdated','Refreshing protected Firestore…');
    try{
      const remote=await api();
      const [orchestration,dossiers,execution,routeReview,routeReviewResult,publication,publicationRequests,workerHealth,campaignHealth,newTrailScouting,newTrailStatus,newTrailReviewResult,hazards,hazardQueue,hazardStatus,hazardReviewResult,jobResult,historyResult,communityResult,verifiedRegistry,programmeHealth,regionalCoverage,pipelineHealth]=await Promise.all([
        required(remote,'trail-orchestration'),
        required(remote,'dossier-review-queue'),
        required(remote,'verified-trail-editorial-execution'),
        optional(remote,'route-review',{items:[]}),
        // The recorded answers to those route questions. The artifact keeps
        // asking until a cartographer run rebuilds it, so without these the
        // queue would ask again for every choice already made.
        remote.getRouteReviews(),
        required(remote,'publication-staging'),
        optional(remote,'publication-requests',{requests:[]}),
        optional(remote,'worker-health',null),
        optional(remote,'trail-campaign-health',null),
        optional(remote,'new-trail-scouting',{candidates:[],summary:{}}),
        optional(remote,'new-trail-scouting-status',{}),
        remote.getNewTrailReviews(),
        optional(remote,'dynamic-hazards',{hazards:[]}),
        optional(remote,'hazard-review-queue',{items:[]}),
        optional(remote,'hazard-watch-status',{}),
        remote.getHazardReviews(),
        remote.getRevisionJobs(),
        remote.getDecisionHistory(),
        remote.getModerationQueue(),
        optional(remote,'orma-verified-registry-live',{verified:[]}),
        // One document each, written by the worker pass. The desk never derives
        // these: listing a collection here would cost ~100 reads a poll.
        optional(remote,'programme-health',null),
        optional(remote,'regional-coverage',null),
        // The worker's count of every job; the job list above is the newest 100.
        optional(remote,'pipeline-health',null),
      ]);
      if(!jobResult?.ok)throw new Error(`Could not load agent jobs: ${jobResult?.error||'unknown error'}`);
      if(!historyResult?.ok)throw new Error(`Could not load decision receipts: ${historyResult?.error||'unknown error'}`);
      if(!routeReviewResult?.ok)throw new Error(`Could not load route choices: ${routeReviewResult?.error||'unknown error'}`);
      if(!newTrailReviewResult?.ok)throw new Error(`Could not load New Trail decisions: ${newTrailReviewResult?.error||'unknown error'}`);
      if(!hazardReviewResult?.ok)throw new Error(`Could not load hazard decisions: ${hazardReviewResult?.error||'unknown error'}`);
      if(!communityResult?.ok)throw new Error(`Could not load community moderation: ${communityResult?.error||'unknown error'}`);

      const strategyStatus={summary:{editorialStatus:'parked for MVP',newsletterStatus:'parked for MVP',productStatus:'parked for MVP'}};
      const model=window.ORMADashboardModel.buildDashboardModel({orchestration,dossiers,execution,routeReview,routeReviews:routeReviewResult.reviews||[],publication,publicationRequests,workerHealth,campaignHealth,newTrailScouting,newTrailStatus,newTrailReviews:newTrailReviewResult.reviews||[],hazards,hazardQueue,hazardStatus,hazardReviews:hazardReviewResult.reviews||[],strategyStatus,jobs:jobResult.jobs||[],pipelineHealth,history:historyResult.decisions||[]});
      document.getElementById('executiveDecisionQueue').classList.remove('is-error');
      coverage=window.ORMADashboardModel.buildCoverageGrid({hazards,verifiedRegistry,orchestration});
      renderCoverage();
      renderProgrammes(window.ORMADashboardModel.buildProgrammeBoard(
        {programmeHealth,regionalCoverage,hazards,hazardStatus}));
      render(model,communityResult);
      seconds=REFRESH_SECONDS;
      lastLoadedAt=Date.now();
      const refreshed=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
      set('dashboardUpdated',`Live · ${refreshed} · refresh in ${seconds}s`);
    }catch(error){
      set('dashboardUpdated','Refresh failed — last visible state is unchanged');
      const queue=document.getElementById('executiveDecisionQueue');
      queue.classList.add('is-error');
      if(queue.querySelector('.bo-dashboard-loading'))queue.replaceChildren(element('p','bo-decision-empty',error.message));
    }finally{
      loading=false;
      refresh.disabled=false;
    }
  }

  document.getElementById('refreshDashboard').addEventListener('click',load);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden||loading)return;
    // Refocusing is not new information. Only re-read when the visible state is
    // already older than one refresh interval.
    const age=lastLoadedAt?Date.now()-lastLoadedAt:Infinity;
    if(age<REFRESH_SECONDS*1000){
      seconds=Math.max(1,REFRESH_SECONDS-Math.round(age/1000));
      return;
    }
    seconds=REFRESH_SECONDS;
    load();
  });
  window.setInterval(()=>{
    if(loading||document.hidden)return;
    seconds-=1;
    if(seconds<=0){load();return;}
    const node=document.getElementById('dashboardUpdated');
    if(node&&node.textContent.startsWith('Live ·'))node.textContent=node.textContent.replace(/refresh in \d+s/,`refresh in ${seconds}s`);
  },1000);
  bindBlockingIssues();
  bindCoverageControls();
  load();
})();
