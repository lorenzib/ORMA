const fs = require('fs');
const path = require('path');

// 11 Dec: logging in in the iPhone app hung. getAuth() waits for Firebase's
// hidden sign-in page from auth.app-orma.com, which never loads inside the
// app (capacitor://), so auth never said who was signed in. The app sets up
// auth without that helper; the website keeps getAuth() for Google/Apple.
describe('Firebase auth in the iPhone app', () => {
  const src = fs.readFileSync(path.join(__dirname, 'firebase-init.js'), 'utf8');

  test('the app uses initializeAuth with on-device storage, no pop-up helper', () => {
    expect(src).toMatch(/const IN_NATIVE_APP = [^;]*location\.protocol === 'capacitor:'/);
    const setup = src.slice(src.indexOf('const auth = IN_NATIVE_APP'), src.indexOf('const db ='));
    expect(setup).toContain('initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] })');
    expect(setup).not.toContain('popupRedirectResolver');
    expect(setup).toContain(': getAuth(app)');
  });

  test('there is only one auth instance', () => {
    expect(src.match(/getAuth\(app\)/g)).toHaveLength(1);
    expect(src.match(/initializeAuth\(/g)).toHaveLength(1);
  });
});
