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

  test('iOS gives the walker a reason, for use while the app is open only', () => {
    const plist = read('ios/App/App/Info.plist');
    const reason = plist.match(/<key>NSLocationWhenInUseUsageDescription<\/key>\s*<string>([^<]+)<\/string>/);
    expect(reason).not.toBeNull();
    expect(reason[1]).toMatch(/record a walk/);
    expect(plist).not.toContain('NSLocationAlwaysAndWhenInUseUsageDescription');
    expect(plist).not.toMatch(/<string>location<\/string>/);
  });

  test('Android declares fine and coarse location, and not background location', () => {
    const manifest = read('android/app/src/main/AndroidManifest.xml');
    expect(manifest).toContain('<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />');
    expect(manifest).toContain('<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />');
    expect(manifest).not.toContain('ACCESS_BACKGROUND_LOCATION');
  });
});
