// The app's own location, screen and sign-in (app-device.js, auth-ui.js, the
// native projects). The app could not get a GPS position on either phone, let
// the screen lock mid-walk, and offered a Google sign-in that Google refuses
// inside an app.
const fs = require('fs');
const path = require('path');

const root = __dirname;
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const deviceScript = read('app-device.js');

function fakeCapacitor(platform){
  const calls = [];
  const watchers = {};
  let nextId = 0;
  const answers = {
    keepAwake: () => Promise.resolve({}),
    getPosition: () => Promise.resolve({ timestamp: 1000, coords: { latitude: 46.5, longitude: 11.6, accuracy: 8, altitude: 1800, altitudeAccuracy: 4 } }),
    clearWatch: () => Promise.resolve({}),
    locationPermission: () => Promise.resolve({ state: 'granted' }),
  };
  const cap = {
    getPlatform: () => platform,
    nativePromise: (plugin, method, options) => { calls.push([plugin, method, options]); return answers[method](options); },
    nativeCallback: (plugin, method, options, callback) => {
      const id = String(++nextId);
      calls.push([plugin, method, options]);
      watchers[id] = callback;
      return id;
    },
  };
  return { cap, calls, watchers, answers };
}

function load(platform){
  const fake = fakeCapacitor(platform);
  const realGeo = navigator.geolocation;
  window.Capacitor = fake.cap;
  window.eval(deviceScript);
  return { ...fake, realGeo };
}

afterEach(() => {
  delete window.Capacitor;
  delete navigator.wakeLock;
  delete navigator.geolocation;
  delete navigator.permissions;
});

describe('the screen stays on in the app', () => {
  test('a wake lock keeps the phone awake until every hold is released', async () => {
    const { calls } = load('android');
    const first = await navigator.wakeLock.request('screen');
    const second = await navigator.wakeLock.request('screen');
    expect(calls.filter(c => c[1] === 'keepAwake').map(c => c[2].on)).toEqual([true, true]);
    await first.release();
    expect(calls.filter(c => c[1] === 'keepAwake').length).toBe(2);
    await second.release();
    expect(calls.filter(c => c[1] === 'keepAwake').map(c => c[2].on)).toEqual([true, true, false]);
    expect(second.released).toBe(true);
  });

  test('going to the background ends every hold, as a browser does', async () => {
    const { calls } = load('ios');
    const lock = await navigator.wakeLock.request('screen');
    const onRelease = jest.fn();
    lock.addEventListener('release', onRelease);
    Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));
    delete document.visibilityState;
    expect(lock.released).toBe(true);
    expect(onRelease).toHaveBeenCalled();
    expect(calls.filter(c => c[1] === 'keepAwake').map(c => c[2].on)).toEqual([true, false]);
  });

  test('the website is left alone', () => {
    window.eval(deviceScript);
    expect(navigator.wakeLock).toBeUndefined();
  });
});

describe('location on the iPhone goes through the app', () => {
  test('getCurrentPosition answers with a browser-shaped position', async () => {
    load('ios');
    const position = await new Promise((resolve, reject) => navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 1000 }));
    expect(position.coords).toMatchObject({ latitude: 46.5, longitude: 11.6, accuracy: 8, altitude: 1800, heading: null, speed: null });
    expect(position.timestamp).toBe(1000);
  });

  test('a refusal reads as PERMISSION_DENIED', async () => {
    const { answers } = load('ios');
    answers.getPosition = () => Promise.reject(Object.assign(new Error('Location permission denied'), { code: 'denied' }));
    const error = await new Promise((resolve) => navigator.geolocation.getCurrentPosition(() => {}, resolve));
    expect(error.code).toBe(error.PERMISSION_DENIED);
  });

  test('no answer in time reads as TIMEOUT', async () => {
    const { answers } = load('ios');
    answers.getPosition = () => new Promise(() => {});
    const error = await new Promise((resolve) => navigator.geolocation.getCurrentPosition(() => {}, resolve, { timeout: 5 }));
    expect(error.code).toBe(error.TIMEOUT);
  });

  test('watchPosition streams fixes until it is cleared', () => {
    const { calls, watchers } = load('ios');
    const fixes = [];
    const id = navigator.geolocation.watchPosition((p) => fixes.push(p.coords.latitude));
    const nativeId = Object.keys(watchers)[0];
    watchers[nativeId]({ timestamp: 1, coords: { latitude: 1, longitude: 2, accuracy: 5 } });
    watchers[nativeId]({ timestamp: 2, coords: { latitude: 3, longitude: 4, accuracy: 5 } });
    navigator.geolocation.clearWatch(id);
    watchers[nativeId]({ timestamp: 3, coords: { latitude: 9, longitude: 9, accuracy: 5 } });
    expect(fixes).toEqual([1, 3]);
    expect(calls.find(c => c[1] === 'clearWatch')[2]).toEqual({ id: nativeId });
  });

  test('the permission question reads the phone, not the web view', async () => {
    load('ios');
    const status = await navigator.permissions.query({ name: 'geolocation' });
    expect(status.state).toBe('granted');
  });

  test('Android keeps its web view location, which asks Android itself', () => {
    const { realGeo } = load('android');
    expect(navigator.geolocation).toBe(realGeo);
  });
});

describe('the native projects can ask for location', () => {
  test('the iPhone app says why it wants location, while open only', () => {
    const plist = read('ios/App/App/Info.plist');
    expect(plist).toMatch(/<key>NSLocationWhenInUseUsageDescription<\/key>\s*<string>ORMA uses your location while the app is open/);
    expect(plist).not.toMatch(/NSLocationAlways/);
    expect(plist).not.toMatch(/<string>armv7<\/string>/);
  });

  test('the iPhone plugin is built and registered', () => {
    const project = read('ios/App/App.xcodeproj/project.pbxproj');
    expect(project).toMatch(/OrmaDevicePlugin\.swift in Sources \*\/,/);
    expect(read('ios/App/App/AppViewController.swift')).toContain('registerPluginInstance(OrmaDevicePlugin())');
    const swift = read('ios/App/App/OrmaDevicePlugin.swift');
    for(const method of ['getPosition', 'watchPosition', 'clearWatch', 'locationPermission', 'keepAwake']){
      expect(swift).toContain(`CAPPluginMethod(name: "${method}"`);
    }
    expect(swift).toContain('requestWhenInUseAuthorization');
    expect(swift).not.toContain('allowsBackgroundLocationUpdates');
  });

  test('the Android app declares location and registers its plugin', () => {
    const manifest = read('android/app/src/main/AndroidManifest.xml');
    expect(manifest).toContain('android.permission.ACCESS_FINE_LOCATION');
    expect(manifest).toContain('android.permission.ACCESS_COARSE_LOCATION');
    expect(manifest).not.toContain('ACCESS_BACKGROUND_LOCATION');
    expect(read('android/app/src/main/java/com/apporma/orma/MainActivity.java')).toContain('registerPlugin(OrmaDevicePlugin.class)');
    expect(read('android/app/src/main/java/com/apporma/orma/OrmaDevicePlugin.java')).toContain('@CapacitorPlugin(name = "OrmaDevice")');
  });

  test('every app page loads app-device.js before its own scripts', () => {
    const { APP_DEVICE_TAG, collectAppFiles } = require('./scripts/build-app');
    expect(APP_DEVICE_TAG).toBe('<script src="/app-device.js"></script>');
    expect(collectAppFiles().files.has('app-device.js')).toBe(true);
  });
});

describe('sign-in inside the app is email and password', () => {
  const authScript = read('auth-ui.js');
  function mount(inApp){
    document.documentElement.classList.toggle('orma-app', inApp);
    document.body.innerHTML = '<button id="accountBtn">Log in</button>';
    window.t = (key) => key;
    window.DoloPawsAuthReady = true;
    window.DoloPawsAuth = { currentUser: null, appleSignInReady: true, onChange: jest.fn(), signIn: jest.fn(), signUp: jest.fn(),
      resetPassword: jest.fn(), signInGoogle: jest.fn(), signInApple: jest.fn(),
      getDogProfiles: jest.fn(async () => ({ dogs: [], activeDogId: null })) };
    window.eval(authScript);
    document.getElementById('accountBtn').click();
  }
  afterEach(() => document.documentElement.classList.remove('orma-app'));

  test('the app hides Google and Apple and tells Google users how to get in', () => {
    mount(true);
    expect(document.getElementById('googleBtn').hidden).toBe(true);
    expect(document.getElementById('appleBtn').hidden).toBe(true);
    expect(document.querySelector('.auth-divider').hidden).toBe(true);
    expect(document.getElementById('authAppNote').hidden).toBe(false);
    document.getElementById('authToggleBtn').click();
    expect(document.getElementById('authAppNote').hidden).toBe(true);
    expect(document.getElementById('googleBtn').hidden).toBe(true);
  });

  test('the website keeps Google sign-in', () => {
    mount(false);
    expect(document.getElementById('googleBtn').hidden).toBe(false);
    expect(document.getElementById('authAppNote').hidden).toBe(true);
  });

  test('the note has its Italian', () => {
    expect(read('i18n-phrases-it.js')).toContain('"Used Google on the website? Tap “Forgot password?” to set a password for the app.": "Hai usato Google sul sito?');
  });
});

describe('the recorder note tells the truth in the app', () => {
  test('the app says the screen stays on and ORMA must stay open', () => {
    const walk = read('walk-page.js');
    expect(walk).toContain("document.documentElement.classList.contains('orma-app')");
    expect(walk).toContain("tx('The screen stays on while you record. Keep ORMA open: if you lock the phone or switch apps, your walk isn’t followed until you come back.')");
    expect(read('i18n-phrases-it.js')).toContain('"The screen stays on while you record. Keep ORMA open: if you lock the phone or switch apps, your walk isn’t followed until you come back.": "Lo schermo resta acceso');
  });
});
