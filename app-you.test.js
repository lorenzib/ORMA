'use strict';

// The app's "You" screen went on 14 Dec 2026 (owner: one Journal page for the
// dog, its numbers and every walk). The script that drew it now forwards the
// plain account address to the Journal and leaves every other one alone.
const fs = require('fs');
const path = require('path');
const { collectAppFiles, APP_YOU_TAG } = require('./scripts/build-app');

const root = __dirname;
const source = fs.readFileSync(path.join(root, 'app-you.js'), 'utf8');

function run(url){
  const replace = jest.fn();
  new Function('window', source)({ location: Object.assign(new URL('https://app.test' + url), { replace }) });
  return replace;
}

describe('the app account address', () => {
  test('opened plainly, it goes to the Journal', () => {
    expect(run('/account.html')).toHaveBeenCalledWith('/journal.html');
  });

  test('Edit, add a dog, log out, #cancel and #notifications still open the account page', () => {
    ['/account.html?next=journal.html', '/account.html?mode=add', '/account.html?logout=1', '/account.html#cancel', '/account.html#notifications']
      .forEach(url => expect(run(url)).not.toHaveBeenCalled());
  });

  test('ships in the app on account.html only, never on the website', () => {
    const build = fs.readFileSync(path.join(root, 'scripts/build-app.js'), 'utf8');
    expect(APP_YOU_TAG).toBe('<script src="/app-you.js" defer></script>');
    expect(collectAppFiles().files.has('app-you.js')).toBe(true);
    expect(build).toContain("${r === 'account.html' ? `${APP_YOU_TAG}\\n` : ''}");
    expect(fs.readFileSync(path.join(root, 'account.html'), 'utf8')).not.toContain('app-you.js');
    expect(source).not.toContain('app-you-hub');
  });
});
