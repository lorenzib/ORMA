/**
 * @jest-environment jsdom
 * @jest-environment-options {"url": "https://app-orma.com/trail.html?id=giro-del-bulacia"}
 */
const fs=require('fs');

function stubMap(){
  const handlers={};
  return {
    handlers,
    getCanvas:()=>({style:{}}),
    once:(event,fn)=>{handlers[event]=fn;},
    fire:(event,payload)=>handlers[event]&&handlers[event](payload),
  };
}

function loadTrail(id){
  const src=fs.readFileSync('data/regions/dolomites-trails.js','utf8');
  return JSON.parse(src.match(/var incoming=(\[[\s\S]*?\]);/)[1]).find(item=>item.id===id);
}

describe('placing a hazard on the trail map', () => {
  let trail,map,sent;
  const settle=()=>new Promise(resolve=>setTimeout(resolve,0));

  beforeEach(async () => {
    jest.resetModules();
    trail=loadTrail('giro-del-bulacia');
    map=stubMap();
    sent=[];
    document.body.innerHTML=`
      <div id="ormaHazardMount"></div>
      <div id="trailMapBox"><button id="addReportBtn" type="button">Report a hazard</button></div>
      <section id="td2Hazards"><div id="trailFlagsList">
        <div id="trailPublishedHazards"></div><div id="trailLegacyHazards"></div>
        <div id="trailHazardsPending"></div><div id="trailHazardsEmpty"></div>
      </div></section>`;

    const markers=[];
    global.maplibregl={Marker:class{
      constructor(options){this.options=options;this.events={};markers.push(this);}
      setLngLat(value){this.lngLat=value;return this;}
      addTo(){return this;}
      on(event,fn){this.events[event]=fn;return this;}
      getLngLat(){return {lat:this.lngLat[1],lng:this.lngLat[0]};}
      remove(){this.removed=true;}
    }};
    global.markers=markers;
    window.maplibregl=global.maplibregl;
    window.OrmaHazardLocation=require('./hazard-location.js');
    window.DoloPawsTrailMapContext={map,trail};
    window.DoloPawsAuthReady=true;
    require('./trail-popups.js');
    window.DoloPawsCommunity={reportTrailHazard:(...args)=>{sent.push(args);return {ok:true,message:'ok'};}};
    global.fetch=()=>Promise.resolve({ok:true,json:()=>({hazards:[]})});
    require('./trail-hazards.js');
    await settle();
    document.getElementById('addReportBtn').click();
  });

  afterEach(() => {
    const open=window.OrmaPopup&&window.OrmaPopup.current();
    if(open) open.close();
  });

  const pop=()=>document.querySelector('.orma-hazard-report');
  function type(selector,value){
    const field=pop().querySelector(selector);
    field.value=value;
    field.dispatchEvent(new window.Event('input'));
  }

  test('step one is five choices and a tap moves straight to the details', () => {
    expect(pop().getAttribute('role')).toBe('dialog');
    expect(pop().querySelectorAll('[data-hazard-kind]')).toHaveLength(5);
    expect(pop().querySelector('[data-hazard-submit]')).toBeNull();
    pop().querySelector('[data-hazard-kind="water"]').click();
    expect(pop().querySelector('.orma-pop__picked').textContent).toContain('Water source dried up');
    expect(pop().querySelector('[data-hazard-submit]').disabled).toBe(true);
    pop().querySelector('[data-hazard-change]').click();
    expect(pop().querySelectorAll('[data-hazard-kind]')).toHaveLength(5);
  });

  test('a tap on the route is submitted as a km along it and shown as pending', async () => {
    pop().querySelector('[data-hazard-kind="livestock"]').click();
    const place=pop().querySelector('[data-hazard-place]');
    expect(place.textContent).toBe('Mark it on the map');
    place.click();
    // The pop-up steps aside while the reader taps the map behind it.
    expect(document.querySelector('.orma-pop-scrim').hidden).toBe(true);
    expect(document.querySelector('#trailMapBox .orma-hazard-placing')).not.toBeNull();

    const [lat,lng]=trail.path[10];
    map.fire('click',{lngLat:{lat,lng}});

    expect(document.querySelector('.orma-pop-scrim').hidden).toBe(false);
    expect(document.querySelector('.orma-hazard-placing')).toBeNull();
    expect(pop().querySelector('[data-hazard-where]').textContent).toContain('km along the route');
    expect(pop().querySelector('[data-hazard-place]').textContent).toBe('Move the pin');
    const submit=pop().querySelector('[data-hazard-submit]');
    expect(submit.disabled).toBe(false);

    pop().querySelector('[data-hazard-severity] [data-value="Blocks the route"]').click();
    type('[data-hazard-text]','Guardian dogs loose on the pasture crossing');
    submit.click();
    await settle();
    await settle();

    expect(sent).toHaveLength(1);
    expect(sent[0][0].id).toBe('giro-del-bulacia');
    expect(sent[0][1]).toBe('livestock');
    expect(sent[0][2]).toBe('Seriousness: Blocks the route · Guardian dogs loose on the pasture crossing');
    expect(sent[0][3]).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    const location=sent[0][4];
    expect(location.km).toBeGreaterThan(0);
    expect(location.onRoute).toBe(true);
    expect(location.offRouteM).toBeLessThanOrEqual(1);
    expect(document.querySelector('[data-hazard-pending]').textContent).toContain('being checked');
    expect(pop().querySelector('.orma-pop__sent').textContent).toContain('Report sent');
  });

  test('a tap far from the trail is refused until the reader cancels', async () => {
    pop().querySelector('[data-hazard-kind="route-damage"]').click();
    pop().querySelector('[data-hazard-place]').click();
    map.fire('click',{lngLat:{lat:46.9,lng:12.2}});

    const hint=document.querySelector('.orma-hazard-placing [data-hazard-where]');
    expect(hint.classList.contains('is-off')).toBe(true);
    expect(hint.textContent).toContain('from this trail');
    expect(document.querySelector('.orma-pop-scrim').hidden).toBe(true);

    document.querySelector('[data-hazard-place-cancel]').click();
    expect(document.querySelector('.orma-pop-scrim').hidden).toBe(false);
    expect(pop().querySelector('[data-hazard-submit]').disabled).toBe(true);
    type('[data-hazard-where-text]','By the ford');
    pop().querySelector('[data-hazard-submit]').click();
    await settle();
    await settle();
    expect(sent[0][4]).toBeNull();
    expect(sent[0][2]).toBe('Seriousness: Moderate · By the ford');
  });

  test('words alone are enough: the report goes without a position', async () => {
    pop().querySelector('[data-hazard-kind="route-damage"]').click();
    const submit=pop().querySelector('[data-hazard-submit]');
    expect(submit.disabled).toBe(true);
    expect(pop().querySelector('[data-hazard-why]').hidden).toBe(false);
    type('[data-hazard-where-text]','Bridge plank is broken near the ford');
    expect(submit.disabled).toBe(false);
    submit.click();
    await settle();
    await settle();
    expect(sent).toHaveLength(1);
    expect(sent[0][4]).toBeNull();
  });

  test('a half-written report is still there after closing by accident', () => {
    pop().querySelector('[data-hazard-kind="water"]').click();
    type('[data-hazard-where-text]','Trough at km 2');
    window.OrmaPopup.current().close();
    expect(pop()).toBeNull();
    document.getElementById('addReportBtn').click();
    expect(pop().querySelector('.orma-pop__picked').textContent).toContain('Water source dried up');
    expect(pop().querySelector('[data-hazard-where-text]').value).toBe('Trough at km 2');
  });
});

describe('where there is no map', () => {
  test('the pop-up still opens, without the map pin', async () => {
    jest.resetModules();
    document.body.innerHTML='<button id="addReportBtn">Report a hazard</button><div id="ormaHazardMount"></div>';
    window.OrmaHazardLocation=require('./hazard-location.js');
    delete window.DoloPawsTrailMapContext;
    require('./trail-popups.js');
    global.fetch=()=>Promise.resolve({ok:true,json:()=>({hazards:[]})});
    require('./trail-hazards.js');
    await new Promise(resolve=>setTimeout(resolve,0));

    document.getElementById('addReportBtn').click();
    const pop=document.querySelector('.orma-hazard-report');
    expect(pop).not.toBeNull();
    pop.querySelector('[data-hazard-kind="other"]').click();
    expect(pop.querySelector('[data-hazard-place-row]').hidden).toBe(true);
    expect(pop.querySelector('[data-hazard-where-text]')).not.toBeNull();
    window.OrmaPopup.current().close();
  });
});
