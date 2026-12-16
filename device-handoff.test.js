'use strict';

const fs=require('fs');
const path=require('path');
const { expectBundled, expectTrailBundleLoaded } = require('./test-support/trail-runtime.js');

const source=fs.readFileSync(path.join(__dirname,'device-handoff.js'),'utf8');

function isolatedWindow({mobile=false}={}){
  const frame=document.createElement('iframe');
  document.body.appendChild(frame);
  const target=frame.contentWindow;
  Object.defineProperty(target.navigator,'userAgentData',{configurable:true,value:{mobile}});
  target.matchMedia=jest.fn(query=>({
    matches:mobile&&query.includes('pointer: coarse'),
    addEventListener:jest.fn(),removeEventListener:jest.fn(),
  }));
  target.document.head.innerHTML='';
  target.document.body.innerHTML='<main><a id="record" href="http://localhost/walk.html">Record a walk</a><button id="start">Start hike</button></main>';
  target.eval(source);
  return target;
}

describe('recording is handed to the app',()=>{
  beforeEach(()=>{document.body.innerHTML='';});

  // Recording is in the ORMA app (owner, 16 Dec 2026): the website does not
  // record, on a computer or on a phone.
  test('a Record link on a laptop opens the sheet: recording is in the app, coming soon',()=>{
    const target=isolatedWindow();
    const link=target.document.getElementById('record');
    const click=new target.MouseEvent('click',{bubbles:true,cancelable:true,button:0});
    link.dispatchEvent(click);

    expect(click.defaultPrevented).toBe(true);
    const dialog=target.document.querySelector('.device-handoff');
    expect(dialog.hidden).toBe(false);
    expect(dialog.querySelector('h2').textContent).toBe('Recording is in the ORMA app');
    expect(dialog.querySelector('.device-handoff__intro').textContent).toContain('A browser stops tracking when the screen locks');
    // No App Store page yet: no code to scan, no button, one line saying so.
    expect(dialog.querySelector('.device-handoff__body').hidden).toBe(true);
    expect(dialog.querySelector('.device-handoff__qr svg')).toBeNull();
    expect(dialog.querySelector('.device-handoff__store').hidden).toBe(true);
    expect(dialog.querySelector('.device-handoff__note').textContent).toBe('The ORMA app is coming to the App Store soon.');
    expect(source).not.toContain('api.qrserver.com');
    expect(target.document.body.style.overflow).toBe('hidden');
  });

  test('on a phone the Record link opens walk.html, which is that message as a screen',()=>{
    const target=isolatedWindow({mobile:true});
    const link=target.document.getElementById('record');
    const click=new target.MouseEvent('click',{bubbles:true,cancelable:true,button:0});
    link.dispatchEvent(click);

    expect(click.defaultPrevented).toBe(false);
    expect(target.document.querySelector('.device-handoff')).toBeNull();
    expect(target.ORMADeviceHandoff.isHandheld()).toBe(true);
    // The phone website is handed to the app as well; only the app records.
    expect(target.ORMADeviceHandoff.shouldHandoff()).toBe(true);
    target.document.documentElement.classList.add('orma-app');
    expect(target.ORMADeviceHandoff.shouldHandoff()).toBe(false);
  });

  test('once the app has an App Store page, a laptop gets its code and a phone its button',()=>{
    const withStore=source.replace("const APP_STORE_URL_RAW='';","const APP_STORE_URL_RAW='https://apps.apple.com/app/id1';");
    expect(withStore).not.toBe(source);
    for(const mobile of [false,true]){
      const frame=document.createElement('iframe');
      document.body.appendChild(frame);
      const target=frame.contentWindow;
      Object.defineProperty(target.navigator,'userAgentData',{configurable:true,value:{mobile}});
      target.matchMedia=jest.fn(()=>({matches:false,addEventListener:jest.fn(),removeEventListener:jest.fn()}));
      target.eval(withStore);
      target.ORMADeviceHandoff.open();
      const dialog=target.document.querySelector('.device-handoff');
      expect(dialog.querySelector('.device-handoff__store').getAttribute('href')).toBe('https://apps.apple.com/app/id1');
      expect(dialog.querySelector('.device-handoff__note').hidden).toBe(true);
      expect(dialog.querySelector('.device-handoff__body').hidden).toBe(mobile);
      expect(!!dialog.querySelector('.device-handoff__qr svg')).toBe(!mobile);
    }
  });

  test('preserves the trail and hike deep link when sending to a phone',()=>{
    const target=isolatedWindow();
    const url=target.ORMADeviceHandoff.mobileUrlFor('http://127.0.0.1:4173/trail.html?id=roda-dles-viles&hike=1#start-hike');
    expect(url).toBe('https://www.app-orma.com/trail.html?id=roda-dles-viles&hike=1#start-hike');
  });

  test('closes with Escape and restores page scrolling',()=>{
    const target=isolatedWindow();
    target.ORMADeviceHandoff.open({url:'http://localhost/walk.html'});
    const dialog=target.document.querySelector('.device-handoff');
    dialog.dispatchEvent(new target.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));
    expect(dialog.hidden).toBe(true);
    expect(target.document.body.style.overflow).toBe('');
  });

  test('a trail page\'s Record button says the same on the website, and records only in the app',()=>{
    const hikeMode=fs.readFileSync(path.join(__dirname,'hike-mode.js'),'utf8');
    const trailPage=fs.readFileSync(path.join(__dirname,'trail.html'),'utf8');
    expect(hikeMode).toContain('else if(window.ORMADeviceHandoff&&window.ORMADeviceHandoff.shouldHandoff()) window.ORMADeviceHandoff.open();');
    expect(hikeMode.match(/window\.ORMADeviceHandoff\.open\(\);/g)).toHaveLength(2);
    expect(hikeMode).not.toContain('Record this walk on your phone');
    expect(hikeMode).toContain("'dolopaws-hike-mode-ready'");
    expect(trailPage).toContain('device-handoff.js?v=');
    expectTrailBundleLoaded();
    expectBundled('hike-mode.js');
  });

  test('a mobile hike deep link starts independently while the map loads in the background',()=>{
    const trail=fs.readFileSync(path.join(__dirname,'trail.js'),'utf8');
    const hikeMode=fs.readFileSync(path.join(__dirname,'hike-mode.js'),'utf8');
    expect(trail).toContain("const hikeDeepLinkRequested = params.get('hike') === '1'");
    expect(trail).toContain('initHikeMode(null, t, { container:hikeModeContainer })');
    expect(trail).toContain('hikeModeController.attachMap(map)');
    expect(trail).toContain('if(hikeDeepLinkRequested && detailMapSchedule && detailMapSchedule.start)');
    expect(trail).toContain('detailMapSchedule.start()');
    expect(trail).not.toContain('Preparing hike guidance…');
    expect(hikeMode).toContain('return { attachMap }');
    expect(hikeMode).toContain('if(map && map.easeTo && map.getZoom)');
  });
});
