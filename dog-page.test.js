/**
 * @jest-environment jsdom
 */
// The dog's tab (owner, 7 Dec 2026: four tabs, Explore · Saved · Record ·
// the dog). dog-page.js draws it from what the device holds.
const fs = require('fs');
const path = require('path');
const source = fs.readFileSync(path.join(__dirname, 'dog-page.js'), 'utf8');

function draw({ summary, guest, journal } = {}){
  localStorage.clear();
  document.body.innerHTML = '<main id="dogPage"></main>';
  delete window.DoloPawsAuth;
  if(summary){
    window.DoloPawsAuth = { profileSummary: summary, currentUser: { uid: summary.uid } };
  }
  if(guest) localStorage.setItem('dolopaws-pending-dog-profile', JSON.stringify(guest));
  if(journal) localStorage.setItem(summary ? 'dolopaws-journal-' + summary.uid : 'dolopaws-journal-guest', JSON.stringify(journal));
  window.eval(source);
  return document.getElementById('dogPage');
}

const today = new Date().toISOString();

describe('the dog tab', () => {
  test('an account dog: name, breed, switch dog, its walks and the account rows', () => {
    const page = draw({
      summary: { uid:'u1', hasProfile:true, activeDogId:'d1', name:'Pippy', breed:'Golden Retriever', fitness:'low',
        dogs:[{ id:'d1', name:'Pippy', breed:'Golden Retriever', fitness:'low' }, { id:'d2', name:'Bruno' }] },
      journal: [{ id:'a', date: today, trail:'Völs to the Völser Weiher', dist:7.1, dur:120 }],
    });
    expect(page.querySelector('h1').textContent).toBe('Pippy');
    expect(page.querySelector('.dg-facts').textContent).toBe('Golden Retriever');
    expect([...page.querySelectorAll('.dg-links a')].map(a => a.getAttribute('href'))).toEqual(['account.html?dog=d1&next=journal.html', 'account.html?next=journal.html']);
    expect(page.querySelector('[data-dog-save]')).toBeNull();
    expect(page.querySelector('.dg-week').textContent).toContain('1 walk · 7.1 km');
    expect(page.querySelector('.dg-walk b').textContent).toBe('Völs to the Völser Weiher');
    expect([...page.querySelectorAll('.dg-row')].map(a => a.getAttribute('href')))
      .toEqual(['downloads.html', 'safety-guide.html', 'account.html#notifications', 'settings.html']);
    expect([...page.querySelectorAll('.dg-chip')].map(c => c.textContent)).toEqual(['Takes it easy']);
  });

  test('a guest dog: what the match uses, and what a free account keeps', () => {
    const page = draw({ guest: { name:'Pippy', weightBand:'30-40', ageBand:'11-12', fitness:'moderate', conditions:['heat'], steepnessLimit:1, behaviour:{ chairlift:'never' } } });
    expect(page.querySelector('.dg-facts').textContent).toBe('Large · senior · on this phone only');
    expect([...page.querySelectorAll('.dg-chip')].map(c => c.textContent))
      .toEqual(['Takes heat badly', 'Up to moderate climbs', 'Moderate fitness', 'No chairlifts']);
    expect(page.querySelector('.dg-keep b').textContent).toBe('Keep Pippy with a free account');
    expect(page.querySelector('[data-dog-save]').textContent).toBe('Save Pippy’s profile');
    // No walks yet: the empty card, and no week strip saying it again.
    expect(page.querySelector('.dg-week')).toBeNull();
    expect(page.querySelector('.dg-walk--empty').getAttribute('href')).toBe('journal.html');
    expect([...page.querySelectorAll('.dg-row')].map(a => a.getAttribute('href'))).toEqual(['safety-guide.html', 'settings.html', 'about.html']);
  });

  test('Save opens the sign-up and comes back to the dog', () => {
    const page = draw({ guest: { name:'Pippy' } });
    const openSignup = jest.fn();
    window.DoloPawsAuthUI = { openSignup };
    page.querySelector('[data-dog-save]').click();
    expect(openSignup).toHaveBeenCalledWith({ next:'journal.html' });
    delete window.DoloPawsAuthUI;
  });

  test('no dog yet: the four questions on the homepage', () => {
    const page = draw();
    expect(page.querySelector('h1').textContent).toBe('Your dog');
    expect(page.querySelector('.dg-keep .dg-btn').getAttribute('href')).toBe('/?dog=1');
  });

  test('every word has an Italian line', () => {
    const i18n = fs.readFileSync(path.join(__dirname, 'i18n.js'), 'utf8');
    const keys = [...new Set([...source.matchAll(/tr\('(dog\.[\w.]+)'/g)].map(m => m[1]))];
    expect(keys.length).toBeGreaterThan(20);
    keys.forEach(key => expect([key, i18n.split(`'${key}':`).length - 1]).toEqual([key, 2]));
  });
});
