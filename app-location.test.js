// Recording a walk and the blue dot on trail maps use navigator.geolocation in
// the app's web view. The web view can only pass that on when the app itself
// may use location: iOS needs a reason in Info.plist, Android the permission
// in the manifest (Capacitor then asks the walker at the first request).
const fs = require('fs');
const path = require('path');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

describe('the apps may use location while open', () => {
  test('the pages that record or show your position ask the browser for it', () => {
    expect(read('walk-page.js')).toContain('navigator.geolocation');
    expect(read('hike-mode.js')).toContain('navigator.geolocation');
  });

  test('iOS gives the walker a reason, for use while the app is in use only', () => {
    const plist = read('ios/App/App/Info.plist');
    const reason = plist.match(/<key>NSLocationWhenInUseUsageDescription<\/key>\s*<string>([^<]+)<\/string>/);
    expect(reason).not.toBeNull();
    expect(reason[1]).toMatch(/record a walk/);
    expect(plist).not.toContain('NSLocationAlwaysAndWhenInUseUsageDescription');
    // A walk started on screen may carry on with the screen locked
    // (OrmaDevicePlugin.swift), so the reason says so.
    expect(reason[1]).toMatch(/screen locked/);
    expect(plist).toMatch(/<string>location<\/string>/);
  });

  test('Android declares fine and coarse location, and not background location', () => {
    const manifest = read('android/app/src/main/AndroidManifest.xml');
    expect(manifest).toContain('<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />');
    expect(manifest).toContain('<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />');
    expect(manifest).not.toContain('ACCESS_BACKGROUND_LOCATION');
  });
});

describe('app-geolocation.js sends the pages\' location requests to the native plugin', () => {
  const { install, positionError } = require('./app-geolocation.js');

  function fakeWindow(plugin, native = true){
    return { navigator:{ geolocation:'browser' }, Capacitor:{
      isNativePlatform:() => native, isPluginAvailable:name => name === 'Geolocation', Plugins:{ Geolocation:plugin },
    } };
  }
  const flush = () => new Promise(resolve => setTimeout(resolve, 0));

  test('the website, with no native app around it, keeps the browser\'s own', () => {
    const win = fakeWindow({}, false);
    expect(install(win)).toBe(false);
    expect(win.navigator.geolocation).toBe('browser');
    expect(install({ navigator:{ geolocation:'browser' } })).toBe(false);
  });

  test('getCurrentPosition answers with the plugin\'s position, shaped like the browser\'s', async () => {
    const plugin = { getCurrentPosition:jest.fn(async () => ({ timestamp:5, coords:{ latitude:46.41, longitude:11.577, accuracy:8 } })) };
    const win = fakeWindow(plugin);
    expect(install(win)).toBe(true);
    const success = jest.fn();
    win.navigator.geolocation.getCurrentPosition(success, null, { enableHighAccuracy:true, timeout:60000, maximumAge:0 });
    await flush();
    expect(plugin.getCurrentPosition).toHaveBeenCalledWith({ enableHighAccuracy:true, timeout:60000, maximumAge:0 });
    expect(success).toHaveBeenCalledWith({ timestamp:5, coords:{ latitude:46.41, longitude:11.577, accuracy:8,
      altitude:null, altitudeAccuracy:null, heading:null, speed:null } });
  });

  test('a refusal reaches the page as PERMISSION_DENIED, so its own words for it still show', async () => {
    const plugin = { getCurrentPosition:jest.fn(async () => { throw { code:'OS-PLUG-GLOC-0003', message:'Location permission request was denied.' }; }) };
    const win = fakeWindow(plugin);
    install(win);
    const failure = jest.fn();
    win.navigator.geolocation.getCurrentPosition(null, failure);
    await flush();
    expect(failure.mock.calls[0][0]).toMatchObject({ code:1, PERMISSION_DENIED:1 });
    expect(positionError({ code:'OS-PLUG-GLOC-0010' }).code).toBe(3);
    expect(positionError({ code:'OS-PLUG-GLOC-0002' }).code).toBe(2);
  });

  test('watchPosition gives the page a number at once, streams positions, and clearWatch stops the plugin', async () => {
    let send;
    const plugin = {
      watchPosition:jest.fn(async (options, callback) => { send = callback; return 'native-7'; }),
      clearWatch:jest.fn(async () => {}),
    };
    const win = fakeWindow(plugin);
    install(win);
    const success = jest.fn();
    const id = win.navigator.geolocation.watchPosition(success, null, { enableHighAccuracy:true });
    expect(typeof id).toBe('number');
    await flush();
    send({ timestamp:1, coords:{ latitude:1, longitude:2 } });
    send({ timestamp:2, coords:{ latitude:3, longitude:4 } });
    expect(success).toHaveBeenCalledTimes(2);
    win.navigator.geolocation.clearWatch(id);
    expect(plugin.clearWatch).toHaveBeenCalledWith({ id:'native-7' });
    send({ timestamp:3, coords:{ latitude:5, longitude:6 } });
    expect(success).toHaveBeenCalledTimes(2);
  });

  test('a watch cleared before the plugin answers is still stopped', async () => {
    let answer;
    const plugin = {
      watchPosition:jest.fn(() => new Promise(resolve => { answer = resolve; })),
      clearWatch:jest.fn(async () => {}),
    };
    const win = fakeWindow(plugin);
    install(win);
    const id = win.navigator.geolocation.watchPosition(() => {});
    await flush();
    expect(plugin.watchPosition).toHaveBeenCalled();
    win.navigator.geolocation.clearWatch(id);
    answer('native-9');
    await flush();
    expect(plugin.clearWatch).toHaveBeenCalledWith({ id:'native-9' });
  });

  test('a watch cleared before permission is settled never starts', async () => {
    const plugin = { watchPosition:jest.fn(async () => 'native-9'), clearWatch:jest.fn(async () => {}) };
    const win = fakeWindow(plugin);
    install(win);
    const id = win.navigator.geolocation.watchPosition(() => {});
    win.navigator.geolocation.clearWatch(id);
    await flush(); await flush();
    expect(plugin.watchPosition).not.toHaveBeenCalled();
    expect(plugin.clearWatch).not.toHaveBeenCalled();
  });

  test('it asks for precise location once before the first request, not approximate only', async () => {
    const plugin = {
      checkPermissions:jest.fn(async () => ({ location:'prompt', coarseLocation:'prompt' })),
      requestPermissions:jest.fn(async () => ({ location:'granted', coarseLocation:'granted' })),
      getCurrentPosition:jest.fn(async () => ({ timestamp:1, coords:{ latitude:1, longitude:2 } })),
    };
    const win = fakeWindow(plugin);
    install(win);
    const success = jest.fn();
    win.navigator.geolocation.getCurrentPosition(success, null, { enableHighAccuracy:false });
    await flush(); await flush();
    expect(plugin.requestPermissions).toHaveBeenCalledWith({ permissions:['location', 'coarseLocation'] });
    expect(plugin.requestPermissions.mock.invocationCallOrder[0]).toBeLessThan(plugin.getCurrentPosition.mock.invocationCallOrder[0]);
    expect(success).toHaveBeenCalled();
  });

  test('when the walker refuses both, the page hears PERMISSION_DENIED and the plugin is not asked for a position', async () => {
    const plugin = {
      checkPermissions:jest.fn(async () => ({ location:'prompt', coarseLocation:'prompt' })),
      requestPermissions:jest.fn(async () => ({ location:'denied', coarseLocation:'denied' })),
      getCurrentPosition:jest.fn(),
    };
    const win = fakeWindow(plugin);
    install(win);
    const failure = jest.fn();
    win.navigator.geolocation.getCurrentPosition(null, failure);
    await flush(); await flush();
    expect(failure.mock.calls[0][0].code).toBe(1);
    expect(plugin.getCurrentPosition).not.toHaveBeenCalled();
  });

  test('every app page loads it first in <head>, and the website never does', () => {
    const build = read('scripts/build-app.js');
    expect(build).toContain("'app-geolocation.js'");
    expect(build).toContain('.replace(HEAD_OPEN, match => `${match}\\n${APP_GEOLOCATION_TAG}`)');
    for(const page of ['index.html', 'walk.html', 'trail.html', 'journal.html']){
      expect(read(page)).not.toContain('app-geolocation.js');
    }
    expect(JSON.parse(read('package.json')).dependencies['@capacitor/geolocation']).toMatch(/^\^8\./);
  });
});
