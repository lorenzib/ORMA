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
  return JSON.parse(src.match(/var incoming=(\[[\s\S]*?\]);var current=/)[1]).find(item=>item.id===id);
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

  const key=name=>pop().querySelector('[data-hazard-sketch]').dispatchEvent(new window.KeyboardEvent('keydown',{key:name,bubbles:true}));
  const mode=name=>pop().querySelector(`[data-hazard-where-mode] [data-mode="${name}"]`).click();

  test('a pin on the drawing is submitted as a km along the route and shown as pending', async () => {
    pop().querySelector('[data-hazard-kind="livestock"]').click();
    // With the route line here, picking on the map is the way offered first.
    expect(pop().querySelector('[data-mode="map"]').getAttribute('aria-pressed')).toBe('true');
    expect(pop().querySelector('[data-hazard-sketch] polyline')).not.toBeNull();
    const submit=pop().querySelector('[data-hazard-submit]');
    expect(submit.disabled).toBe(true);
    expect(pop().querySelector('[data-hazard-why]').textContent).toBe('Tap the line to send.');

    key('ArrowRight');key('ArrowRight');key('ArrowRight');
    expect(pop().querySelector('[data-hazard-where]').textContent).toContain('km along the route');
    expect(pop().querySelector('[data-hazard-pin]').getAttribute('display')).toBeNull();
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
    const location=sent[0][4];
    expect(location.km).toBeGreaterThan(0.2);
    expect(location.km).toBeLessThan(0.4);
    expect(location.onRoute).toBe(true);
    expect(location.offRouteM).toBeLessThanOrEqual(1);
    expect(document.querySelector('[data-hazard-pending]').textContent).toContain('being checked');
    expect(pop().querySelector('.orma-pop__sent').textContent).toContain('Report sent');
  });

  test('"Where I am now" uses a position on the trail and refuses one that is not', async () => {
    pop().querySelector('[data-hazard-kind="route-damage"]').click();
    const [lat,lng]=trail.path[10];
    let answer={coords:{latitude:46.9,longitude:12.2}};
    Object.defineProperty(window.navigator,'geolocation',{configurable:true,value:{getCurrentPosition:ok=>ok(answer)}});

    mode('here');
    const status=pop().querySelector('[data-hazard-here-status]');
    expect(status.classList.contains('is-off')).toBe(true);
    expect(status.textContent).toContain('from this trail');
    expect(pop().querySelector('[data-hazard-submit]').disabled).toBe(true);

    answer={coords:{latitude:lat,longitude:lng}};
    mode('words');mode('here');
    expect(status.classList.contains('is-off')).toBe(false);
    expect(status.textContent).toContain('Using your position');
    pop().querySelector('[data-hazard-submit]').click();
    await settle();
    await settle();
    expect(sent[0][4].onRoute).toBe(true);
    expect(sent[0][2]).toBe('Seriousness: Moderate');
    delete window.navigator.geolocation;
  });

  test('words alone are enough: the report goes without a position', async () => {
    pop().querySelector('[data-hazard-kind="route-damage"]').click();
    key('ArrowRight');
    mode('words');
    const submit=pop().querySelector('[data-hazard-submit]');
    expect(submit.disabled).toBe(true);
    expect(pop().querySelector('[data-hazard-why]').textContent).toBe('Say where it is to send.');
    type('[data-hazard-where-text]','Bridge plank is broken near the ford');
    expect(submit.disabled).toBe(false);
    submit.click();
    await settle();
    await settle();
    expect(sent).toHaveLength(1);
    expect(sent[0][2]).toBe('Seriousness: Moderate · Bridge plank is broken near the ford');
    expect(sent[0][4]).toBeNull();
  });

  test('the day it was seen is today unless the reader says otherwise', async () => {
    const iso=offset=>{const d=new Date();d.setDate(d.getDate()-offset);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
    pop().querySelector('[data-hazard-kind="water"]').click();
    expect(pop().querySelector('[data-seen="today"]').getAttribute('aria-pressed')).toBe('true');
    const date=pop().querySelector('[data-hazard-date]');
    expect(date.hidden).toBe(true);
    pop().querySelector('[data-seen="earlier"]').click();
    expect(date.hidden).toBe(false);
    expect(date.max).toBe(iso(0));
    date.value=iso(5);
    date.dispatchEvent(new window.Event('change'));
    mode('words');
    type('[data-hazard-where-text]','Trough at km 2');
    pop().querySelector('[data-hazard-submit]').click();
    await settle();
    await settle();
    expect(sent[0][3]).toBe(iso(5));

    pop().querySelector('[data-pop-again]').click();
    pop().querySelector('[data-hazard-kind="water"]').click();
    pop().querySelector('[data-seen="yesterday"]').click();
    mode('words');
    type('[data-hazard-where-text]','Same trough');
    pop().querySelector('[data-hazard-submit]').click();
    await settle();
    await settle();
    expect(sent[1][3]).toBe(iso(1));
  });

  test('a half-written report is still there after closing by accident', () => {
    pop().querySelector('[data-hazard-kind="water"]').click();
    mode('words');
    type('[data-hazard-where-text]','Trough at km 2');
    window.OrmaPopup.current().close();
    expect(pop()).toBeNull();
    document.getElementById('addReportBtn').click();
    expect(pop().querySelector('.orma-pop__picked').textContent).toContain('Water source dried up');
    expect(pop().querySelector('[data-mode="words"]').getAttribute('aria-pressed')).toBe('true');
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
    // Without the route line, position and pin are not offered: words only.
    expect(pop.querySelector('[data-mode="here"]').hidden).toBe(true);
    expect(pop.querySelector('[data-mode="map"]').hidden).toBe(true);
    expect(pop.querySelector('[data-mode="words"]').getAttribute('aria-pressed')).toBe('true');
    expect(pop.querySelector('[data-hazard-where-words]').hidden).toBe(false);
    window.OrmaPopup.current().close();
  });
});
