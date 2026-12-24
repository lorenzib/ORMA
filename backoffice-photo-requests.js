(function(){
  'use strict';

  // Photo requests: every live walk whose page shows the drawn route map
  // because no photograph is on file. The walks come from the trail board the
  // worker writes (`noPhoto` rows), so a walk leaves the list by itself once
  // its photo is published. What people record is one document per walk.

  const PAGE=100;
  const STATUSES=[['open','Open'],['claimed','Claimed'],['photo-ready','Photo ready'],['cant-get',"Can't get now"]];
  const STATUS_LABEL=Object.fromEntries(STATUSES);
  const STATUS_CLASS={open:'tb-r-done',claimed:'tb-f-warn','photo-ready':'tb-r-run','cant-get':'tb-f-rest'};
  const LICENCES=[['','Choose…'],['own-photo','My own photo'],['permission','Photographer agreed'],['cc0','CC0 / public domain'],['cc-by','CC BY'],['cc-by-sa','CC BY-SA']];
  const LICENCE_LABEL=Object.fromEntries(LICENCES);

  let walks=null;let requests=new Map();
  let filter='all';let region='';let search='';let open=null;let shown=PAGE;let loading=false;

  const $=id=>document.getElementById(id);
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safeLink=value=>/^https:\/\//i.test(String(value||''))?String(value):'';
  const requestOf=walk=>requests.get(walk.id)||{status:'open',licence:'',photoUrl:'',credit:'',note:''};
  const statusOf=walk=>STATUS_LABEL[requestOf(walk).status]?requestOf(walk).status:'open';
  const regionLabel=value=>value==='frenchalps'?'French Alps':String(value||'').split('-').map(part=>part?part[0].toUpperCase()+part.slice(1):'').join(' ');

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

  function notice(text,isError){
    const node=$('prNotice');node.textContent=text;node.hidden=!text;node.classList.toggle('is-error',Boolean(isError));
  }

  function inScope(walk){
    if(region&&walk.region!==region)return false;
    return !search||`${walk.name} ${walk.area||''} ${walk.id}`.toLowerCase().includes(search);
  }

  function renderFilters(){
    const scoped=walks.filter(inScope);
    $('prFilters').innerHTML=[['all','All'],...STATUSES].map(([key,label])=>
      `<button type="button" class="tb-chip" data-filter="${key}" aria-pressed="${filter===key}"><b>${key==='all'?scoped.length:scoped.filter(walk=>statusOf(walk)===key).length}</b> ${esc(label)}</button>`).join('');
  }

  function options(list,current){
    return list.map(([key,label])=>`<option value="${esc(key)}"${key===current?' selected':''}>${esc(label)}</option>`).join('');
  }

  function detail(walk){
    const request=requestOf(walk);
    const links=[];
    if(walk.slug)links.push([`https://www.app-orma.com/trails/${encodeURIComponent(walk.slug)}.html`,'Public page']);
    if(Array.isArray(walk.start)){
      const [lat,lon]=walk.start.map(Number);
      links.push([`https://www.google.com/maps/search/?api=1&query=${lat},${lon}`,'Start on the map']);
      links.push([`https://commons.wikimedia.org/wiki/Special:Nearby#/coord/${lat},${lon}`,'Commons photos nearby']);
    }
    return `<tr class="tb-detail"><td colspan="4"><div class="tb-det">
      <div><h3>Find a photo</h3><div class="tb-links">${links.map(([href,label])=>`<a href="${esc(href)}" target="_blank" rel="noopener">${label} ↗</a>`).join('')}</div>
        <p class="tb-acthelp">For your own photo, put the full-size file somewhere it can be opened from a link, and paste the link here.</p></div>
      <form class="pr-form" data-id="${esc(walk.id)}">
        <label>Status<select name="status">${options(STATUSES,statusOf(walk))}</select></label>
        <label>Terms of use<select name="licence">${options(LICENCES,request.licence||'')}</select></label>
        <label class="pr-wide">Link to the photo<input name="photoUrl" type="url" maxlength="1000" placeholder="https://" value="${esc(request.photoUrl)}"></label>
        <label class="pr-wide">Photographer to credit<input name="credit" maxlength="200" value="${esc(request.credit)}"></label>
        <label class="pr-wide">Notes: what it shows, where and when it was taken<textarea name="note" rows="3" maxlength="1500">${esc(request.note)}</textarea></label>
        <div class="pr-wide"><button type="submit" class="tb-act">Save</button></div>
      </form></div></td></tr>`;
  }

  function render(){
    if(!walks)return;
    renderFilters();
    const rows=walks.filter(walk=>inScope(walk)&&(filter==='all'||statusOf(walk)===filter));
    $('prRows').innerHTML=rows.slice(0,shown).map(walk=>{
      const status=statusOf(walk);const request=requestOf(walk);const link=safeLink(request.photoUrl);
      return `<tr class="tb-row" tabindex="0" data-id="${esc(walk.id)}" aria-expanded="${open===walk.id}">
        <td><div class="tb-name">${esc(walk.name)}</div><div class="tb-area">${esc(walk.area)}</div></td>
        <td>${esc(regionLabel(walk.region))}</td>
        <td><span class="tb-req ${STATUS_CLASS[status]}">${esc(STATUS_LABEL[status])}</span></td>
        <td class="tb-next">${link?`<a href="${esc(link)}" target="_blank" rel="noopener">Open photo ↗</a>`:''}<span class="tb-who">${esc([request.credit,request.licence?LICENCE_LABEL[request.licence]:''].filter(Boolean).join(' · '))}</span></td>
      </tr>${open===walk.id?detail(walk):''}`;
    }).join('');
    $('prEmpty').hidden=rows.length>0;
    $('prMore').hidden=rows.length<=shown;
    $('prCopy').disabled=!walks.some(walk=>statusOf(walk)==='photo-ready');
  }

  async function load(){
    if(loading)return;loading=true;$('prRefresh').disabled=true;$('prUpdated').textContent='Refreshing…';
    try{
      const remote=await api();
      const [board,saved]=await Promise.all([remote.getArtifact('trail-board'),remote.getPhotoRequests()]);
      if(!board.ok)throw new Error(board.error==='artifact-not-found'?'The trail board has not been written yet. It appears after the next worker pass.':'The walks could not be read. Sign in again and reload.');
      // Showing every walk as Open when the saved work could not be read would
      // invite somebody to save over it.
      if(!saved.ok)throw new Error('The saved photo requests could not be read. Sign in again and reload.');
      walks=(board.data.trails||[]).filter(row=>row.noPhoto===true).map(row=>({...row,name:row.name||row.id}))
        .sort((a,b)=>a.name.localeCompare(b.name));
      requests=new Map(saved.requests.map(request=>[request.id,request]));
      const regions=[...new Set(walks.map(walk=>walk.region).filter(Boolean))].sort();
      if(!regions.includes(region))region='';
      $('prRegion').innerHTML=options([['','All regions'],...regions.map(key=>[key,regionLabel(key)])],region);
      const known=board.data.summary&&board.data.summary.noPhoto!==undefined;
      $('prSubtitle').textContent=known?`${walks.length} live walks show only their route map. Choose one to add a photo.`:'The list appears after the next worker pass.';
      $('prUpdated').textContent=board.data.generatedAt?`Walks from ${new Date(board.data.generatedAt).toLocaleString(undefined,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}`:'';
      notice('');render();
    }catch(error){notice(error.message,true);$('prUpdated').textContent='Not connected';}
    finally{loading=false;$('prRefresh').disabled=false;}
  }

  async function save(form){
    const walk=walks.find(item=>item.id===form.dataset.id);if(!walk)return;
    const value=Object.fromEntries(['status','licence','photoUrl','credit','note'].map(key=>[key,form.elements[key].value.trim()]));
    if(value.photoUrl&&!safeLink(value.photoUrl)){notice('The photo link must start with https://',true);return;}
    if(value.status==='photo-ready'&&!(value.photoUrl&&value.credit&&value.licence)){notice('Photo ready needs a link, the photographer and the terms of use.',true);return;}
    const button=form.querySelector('button');button.disabled=true;
    try{
      const result=await (await api()).savePhotoRequest({trailId:walk.id,trailName:walk.name,...value});
      if(!result.ok)throw new Error(result.error==='moderator-required'?'Your sign-in has expired. Sign in again.':'The request could not be saved.');
      requests.set(walk.id,{id:walk.id,...value});open=null;
      notice(`Saved: ${walk.name} is ${STATUS_LABEL[value.status].toLowerCase()}.`);render();
    }catch(error){button.disabled=false;notice(error.message,true);}
  }

  async function copyReady(){
    const ready=walks.filter(walk=>statusOf(walk)==='photo-ready');
    const text=ready.map(walk=>{const r=requestOf(walk);return [walk.id,walk.name,r.photoUrl,r.credit,LICENCE_LABEL[r.licence]||r.licence,r.note].map(value=>String(value||'').replace(/\s+/g,' ')).join(' | ');}).join('\n');
    try{await navigator.clipboard.writeText(text);notice(`Copied ${ready.length} ready ${ready.length===1?'photo':'photos'}.`);}
    catch{notice('The list could not be copied. Allow clipboard access and try again.',true);}
  }

  function changed(){shown=PAGE;open=null;render();}
  $('prFilters').addEventListener('click',event=>{const button=event.target.closest('[data-filter]');if(button){filter=button.dataset.filter;changed();}});
  $('prRegion').addEventListener('change',event=>{region=event.target.value;changed();});
  $('prSearch').addEventListener('input',event=>{search=event.target.value.trim().toLowerCase();changed();});
  $('prMore').addEventListener('click',()=>{shown+=PAGE;render();});
  $('prRefresh').addEventListener('click',load);
  $('prCopy').addEventListener('click',copyReady);
  $('prRows').addEventListener('click',event=>{
    if(event.target.closest('a'))return;
    const row=event.target.closest('tr.tb-row');if(!row)return;
    open=open===row.dataset.id?null:row.dataset.id;render();
  });
  $('prRows').addEventListener('keydown',event=>{
    if((event.key==='Enter'||event.key===' ')&&event.target.matches('tr.tb-row')){event.preventDefault();event.target.click();}
  });
  $('prRows').addEventListener('submit',event=>{event.preventDefault();save(event.target);});
  load();
})();
