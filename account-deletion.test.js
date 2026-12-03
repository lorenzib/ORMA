const fs = require('fs');
const path = require('path');

const source = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

describe('AUTH-03 account deletion and device cleanup', () => {
  test('private nested outcomes are removed before the profile and authentication identity', () => {
    const firebase = source('firebase-init.js');
    const outcomes = firebase.indexOf('getDocs(collection(db, "users", uid, "outcomes"))');
    const profile = firebase.indexOf('deleteDoc(doc(db, "users", uid))');
    const authentication = firebase.indexOf('deleteUser(currentUser)');
    expect(outcomes).toBeGreaterThan(-1);
    expect(profile).toBeGreaterThan(outcomes);
    expect(authentication).toBeGreaterThan(profile);
    expect(firebase).toContain('retainedForSafetyAndModeration');
    expect(firebase).toContain('stage: "private-data"');
    expect(firebase).toContain('stage: "authentication"');
    expect(firebase).toContain('messageKey: "account.delete.authenticationError"');
    expect(firebase).toContain('"account.delete.partialPrivateData"');
    expect(firebase).toContain('code: e.code || "auth/unknown"');
  });

  test('the destructive confirmation names server deletions, retained records, and device choices', () => {
    const account = source('account.html');
    expect(account).toContain('Deleted from the server:');
    expect(account).toContain('May be retained:');
    expect(account).toContain('journal entries');
    expect(account).not.toContain('analytics queues');
    expect(account).toContain('Keep downloaded public maps');
  });

  test('all logout entry points use the explicit shared-device choice', () => {
    // Settings moved into the account page: both of its Log out buttons open
    // the same dialog, and the old address only forwards there.
    const account = source('account.js');
    expect(account).toContain("$('logOutBtn').addEventListener('click', () => setLogoutOpen(true));");
    expect(account).toContain("document.querySelectorAll('[data-acct-logout]')");
    expect(source('account.html')).toContain('data-acct-logout');
    const settings = source('settings.html');
    expect(settings).toContain("window.location.replace('account.html' + window.location.search + '#details')");
    expect(settings).not.toContain('logOut(');
  });

  test('completion receipt distinguishes removed, retained, and incomplete device cleanup', () => {
    const account = source('account.js');
    const homepage = source('script.js');
    expect(account).toContain("deviceState = removePackages ? 'removed' : 'maps-retained'");
    expect(account).toContain("'/?accountDeleted=1&device='");
    expect(homepage).toContain("device === 'removed'");
    expect(homepage).toContain("device === 'maps-retained'");
    expect(homepage).toContain('device cleanup did not finish');
    expect(homepage).toContain("'account.delete.receipt.removed'");
    expect(homepage).toContain("'account.delete.receipt.cleanupIncomplete'");
  });
});
