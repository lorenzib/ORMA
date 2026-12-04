const fs = require('fs');
const path = require('path');

const source = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

describe('full design handoff routes', () => {
  test.each([
    ['account.html', 'Mark all as read'],
  ])('%s implements its designed full-screen flow', (file, copy) => {
    expect(source(file)).toContain(copy);
    expect(source(file)).toContain('styles.css');
  });

  test('trail actions open as pop-ups over the trail page', () => {
    const reports = source('trail-reports.js');
    expect(reports).toContain('window.OrmaTrailPopups.photo(trail');
    expect(reports).toContain('window.OrmaTrailPopups.review(trail');
    expect(source('trail-popups.js')).toContain('Choose from library');
    expect(source('trail-popups.js')).toContain('Write a review');
    expect(source('trail-hazards.js')).toContain('What did you find');
  });

  test('the app header notification bell opens the notification centre', () => {
    expect(source('script.js')).toContain("window.location.href = 'account.html#notifications'");
    expect(source('mobile-nav.js')).toContain("prefix + 'account.html#notifications'");
    expect(source('notifications.html')).toContain("'#notifications'");
  });

  test('the account page says what a dog profile means on trails', () => {
    const account = source('account.html');
    expect(account).toContain('What this means on trails');
    expect(account).toContain('Health conditions always outrank breed assumptions');
    expect(account).toContain('profile-design.js');
  });
});
