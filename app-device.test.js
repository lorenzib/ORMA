// The app's screen and sign-in (app-device.js, auth-ui.js, the native
// projects). The app let the screen lock mid-walk and offered a Google sign-in
// that Google refuses inside an app. Location: app-geolocation.test.js.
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
  window.Capacitor = fake.cap;
  window.eval(deviceScript);
  return fake;
}

afterEach(() => {
  delete window.Capacitor;
  delete navigator.wakeLock;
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

describe('location is left to app-geolocation.js', () => {
  test('app-device.js does not touch navigator.geolocation', () => {
    const before = navigator.geolocation;
    load('ios');
    expect(navigator.geolocation).toBe(before);
  });
});

describe('the native projects keep the screen on', () => {
  test('the iPhone app asks for location while open only, in English and Italian', () => {
    const plist = read('ios/App/App/Info.plist');
    expect(plist.match(/NSLocationWhenInUseUsageDescription/g)).toHaveLength(1);
    expect(plist).not.toMatch(/NSLocationAlways/);
    expect(plist).not.toMatch(/<string>armv7<\/string>/);
    expect(read('ios/App/App/it.lproj/InfoPlist.strings')).toContain('"NSLocationWhenInUseUsageDescription" = "ORMA usa la tua posizione');
  });

  test('the iPhone plugin is built and registered', () => {
    const project = read('ios/App/App.xcodeproj/project.pbxproj');
    expect(project).toMatch(/OrmaDevicePlugin\.swift in Sources \*\/,/);
    expect(read('ios/App/App/AppViewController.swift')).toContain('registerPluginInstance(OrmaDevicePlugin())');
    const swift = read('ios/App/App/OrmaDevicePlugin.swift');
    expect(swift).toContain('CAPPluginMethod(name: "keepAwake"');
    expect(swift).toContain('isIdleTimerDisabled');
  });

  test('the Android app declares location once and registers its plugin', () => {
    const manifest = read('android/app/src/main/AndroidManifest.xml');
    expect(manifest.match(/android\.permission\.ACCESS_FINE_LOCATION/g)).toHaveLength(1);
    expect(manifest.match(/android\.permission\.ACCESS_COARSE_LOCATION/g)).toHaveLength(1);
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
