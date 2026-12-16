/**
 * @jest-environment jsdom
 */
// One Journal page and one Saved page on every device (owner, 14 Dec 2026).
// Journal: the dog on top, its numbers, then every walk; the short dog page
// and the app's "You" screen forward to it. Saved: the same three tabs and
// the same "Good today / Not today" groups on the website and in the app.
const fs = require('fs');
const path = require('path');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const dogPage = read('dog-page.js');

function drawHeader({ summary, guest, journal } = {}){
  localStorage.clear();
  document.body.innerHTML = '<div id="dogPage" data-dog-part="header"></div>';
  delete window.DoloPawsAuth;
  if(summary) window.DoloPawsAuth = { profileSummary: summary, currentUser: { uid: summary.uid } };
  if(guest) localStorage.setItem('dolopaws-pending-dog-profile', JSON.stringify(guest));
  if(journal) localStorage.setItem(summary ? 'dolopaws-journal-' + summary.uid : 'dolopaws-journal-guest', JSON.stringify(journal));
  window.eval(dogPage);
  return document.getElementById('dogPage');
}
const today = new Date().toISOString();

describe('one Journal page', () => {
  test('the page puts the dog above the title and is called Journal', () => {
    const html = read('journal.html');
    expect(html).toContain('<title>Journal | ORMA</title>');
    expect(html).toContain('data-i18n="journal.title">Journal</h1>');
    expect(html.indexOf('id="dogPage" data-dog-part="header"')).toBeGreaterThan(-1);
    expect(html.indexOf('id="dogPage"')).toBeLessThan(html.indexOf('id="jnTitle"'));
    expect(html).toMatch(/<script src="dog-page\.js\?v=[0-9-]+"><\/script>/);
    expect(html).not.toMatch(/<a [^>]*>My walks<\/a>/);
  });

  test('a member: the dog, with no second walk list and no menu rows', () => {
    const page = drawHeader({
      summary: { uid:'u1', hasProfile:true, activeDogId:'d1', name:'Pippy', breed:'Golden Retriever',
        dogs:[{ id:'d1', name:'Pippy', breed:'Golden Retriever' }, { id:'d2', name:'Bruno' }] },
      journal: [{ id:'a', date: today, trail:'Völs to the Völser Weiher', dist:7.1, dur:120 }],
    });
    expect(page.getAttribute('data-dog-kind')).toBe('member');
    expect(page.querySelector('.dg-who h2').textContent).toBe('Pippy');
    expect(page.querySelector('h1')).toBeNull();
    expect(page.querySelector('.dg-links a').getAttribute('href')).toBe('account.html?dog=d1&next=journal.html');
    expect(page.querySelectorAll('.dg-links a')[1].getAttribute('href')).toBe('account.html?next=journal.html');
    expect(page.querySelector('.dg-walk')).toBeNull();
    expect(page.querySelector('.dg-row')).toBeNull();
    expect(document.title).not.toContain('Journal');
  });

  test('a guest: the dog, what an account keeps, and the walks on this device', () => {
    const page = drawHeader({
      guest: { name:'Luna', weightBand:'10-25', ageBand:'adult', fitness:'moderate' },
      journal: [{ id:'a', date: today, trail:'Lago di Carezza Loop', dist:1.5, dur:30 }],
    });
    expect(page.getAttribute('data-dog-kind')).toBe('guest');
    expect(page.querySelector('[data-dog-save]')).not.toBeNull();
    expect(page.querySelectorAll('.dg-walk').length).toBe(1);
    expect(page.querySelector('.dg-row')).toBeNull();
    // The strip under the top bar would say the same thing twice.
    expect(read('journal.html')).toContain('body:has(#dogPage[data-dog-kind="guest"]) .dog-profile-banner{display:none !important;}');
    // Nor a second title under the dog and its walks.
    expect(read('journal.html')).toContain('body:has(#dogPage[data-dog-kind="guest"]) .section-page-head{display:none;}');
  });

  test('no dog yet: this part stays empty, the strip on top asks', () => {
    const page = drawHeader();
    expect(page.getAttribute('data-dog-kind')).toBe('none');
    expect(page.innerHTML).toBe('');
  });

  test('the old dog page and the app\'s You screen forward to the Journal', () => {
    const dog = read('dog.html');
    expect(dog).toContain("window.location.replace('journal.html' + window.location.search + window.location.hash);");
    expect(dog).not.toContain('dog-page.js');
    const you = read('app-you.js');
    expect(you).toContain('if(window.location.search || window.location.hash) return;');
    expect(you).toContain("window.location.replace('/journal.html');");
  });

  test('tabs, top bar and menu all open the one page, by one name', () => {
    const nav = read('mobile-nav.js');
    expect(nav).toContain("['dog', 'journal.html', 'book', 'topbar.tab.journalTab', 'Journal'],");
    expect(nav).toContain("navItem('Journal', 'journal.html', key === 'dog', 'saved.nav.journal')");
    expect(nav).toContain("item('saved.nav.journal', 'Journal', 'journal.html'");
    expect(nav).not.toContain("item('appTabs.you'");
    expect(read('walk-page.js')).toContain("['dog', 'journal.html',");
    const i18n = read('i18n.js');
    ['account.nav.journal', 'saved.nav.journal', 'journal.title', 'footer.journal'].forEach(key => {
      expect(i18n).toContain(`'${key}': 'Journal',`);
      expect(i18n).toContain(`'${key}': 'Diario',`);
    });
  });

  test('the app\'s menu ends with the About pages the You screen held', () => {
    const nav = read('mobile-nav.js');
    const rows = nav.slice(nav.indexOf('const aboutRows = () => {'), nav.indexOf('if(!loggedIn) aboutRows();'));
    expect(rows).toContain('if(!inApp) return;');
    ['about.html', 'contact.html', 'privacy.html', 'terms.html'].forEach(file => expect(rows).toContain(`'${file}'`));
  });
});

describe('one Saved page', () => {
  test('the website and its Offline maps page name the tabs Trails, My routes, Offline maps', () => {
    ['saved.html', 'downloads.html'].forEach(file => {
      const html = read(file);
      expect(html).toContain('data-i18n="saved.tabs.drafts">My routes</a>');
      expect(html).not.toContain('>Drafts<');
    });
    const i18n = read('i18n.js');
    expect(i18n).toContain("'saved.tabs.drafts': 'My routes',");
    expect(i18n).toContain("'saved.tabs.drafts': 'I miei percorsi',");
  });

  test('the website lists Good today first, then Not today with the reason', () => {
    const html = read('saved.html');
    expect(html).toContain("esc(tx('Good today')) + ' · ' + goodCount");
    expect(html).toContain("esc(tx('Not today')) + ' · ' + (saved.length - goodCount)");
    expect(html).toContain("tx('Out of season. {best}.', { best:best })");
    expect(html).toContain('esc(tr.notToday || whyFits(tr.recommendation, name))');
  });

  test('the app has the same three tabs', () => {
    const app = read('app-saved.js');
    expect(app).toContain("tab('trails', tx('Trails'), count) + tab('routes', tx('My routes'), drafts)");
    expect(app).toContain('<a class="app-saved-tab" href="downloads.html">');
    expect(app).toContain("if(tabButton){ view = tabButton.dataset.view; draw(); return; }");
  });
});
