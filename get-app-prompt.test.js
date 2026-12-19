const fs = require('fs');
const path = require('path');

// The website does not offer Record (owner, 18 Dec 2026): a walk is recorded
// in the app. The "Record in the app" button the list showed on a computer
// (11 and 14 Dec) is gone, and so are the other Record offers on the website.
// The app keeps every one of them.
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

describe('no Record offers on the website', () => {
  test('Explore on a computer shows Draw a route alone', () => {
    const index = read('index.html');
    expect(index).toContain('id="liDrawRouteBtn"');
    expect(index).not.toContain('liGetAppBtn');
    expect(read('script.js')).not.toContain('GetApp');
    expect(read('homepage-editorial.css')).not.toContain('liGetApp');
  });

  test('the footer and the dog menu carry no Record a walk link', () => {
    for(const page of ['index.html', 'trail.html', 'journal.html', 'saved.html', 'guides/paw-protection.html']){
      expect(read(page)).not.toMatch(/walk\.html">Record a walk<\/a>/);
    }
    expect(read('scripts/generate-trail-pages.js')).not.toContain("L('Record a walk')");
    expect(read('mobile-nav.js')).not.toContain("menuItem(copy('footer.record'");
  });

  test('the trail page hides its Record buttons outside the app', () => {
    expect(read('trail-page.css')).toContain('html:not(.orma-app) #heroStartHike,html:not(.orma-app) #tdMoreRecord,html:not(.orma-app) .td2 #mapStartHikeBtn,html:not(.orma-app) .td2 .mobile-map-hike-slot{display:none!important;}');
    // The app's own rules still place the button.
    expect(read('app-shell.css')).toContain('html.orma-app body .td2-actrow>#heroStartHike{position:fixed;');
  });

  test('Journal says where recorded walks come from, in English and Italian', () => {
    expect(read('dog-passport.js')).toContain("classList.contains('orma-app') ? 'journal.passport.next' : 'journal.passport.nextWeb'");
    const i18n = read('i18n.js');
    for(const key of ['journal.passport.nextWeb', 'journal.empty.copyWeb', 'dog.walks.firstCopyWeb']){
      expect(i18n.split(`'${key}': `).length).toBe(3);
    }
    const journal = read('journal.html');
    expect(journal).toContain("document.getElementById('jnEmptyLiveBtn').hidden = true;");
    expect(read('dog-page.js')).toContain("(inApp ? 'walk.html' : 'journal.html')");
  });
});
