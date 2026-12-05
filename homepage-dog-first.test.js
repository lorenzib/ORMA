'use strict';

// Dog first (owner, 4 Dec 2026): the homepage asks a guest the dog's name,
// then size and age, keeps the dog on the device and opens the Trails page.
const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const source = fs.readFileSync(path.join(__dirname, 'homepage-dog-first.js'), 'utf8');
const DOG_KEY = 'dolopaws-pending-dog-profile';

function hero(){
  const start = html.indexOf('<div class="hp-dogfirst" id="hpDogFirst" hidden>');
  const end = html.indexOf('<script>', start);
  return html.slice(start, end);
}

function setup(){
  document.body.innerHTML = '<div id="newCustomerHomepage" class="hp hp--dogfirst"><div class="hp-hero-inner">' + hero() +
    '<input id="hpSearch"></div></div>';
  document.getElementById('hpDogFirst').hidden = false;
  new Function(source)();
}

beforeEach(() => window.localStorage.clear());

describe('homepage dog first', () => {
  test('the first screen asks the name in the owner\'s words', () => {
    setup();
    expect(document.querySelector('#hpDfNameStep h1').textContent).toBe('Who\'s coming on the walk today?');
    expect(document.querySelector('.hp-df-sub').textContent).toBe('Tell us your dog\'s name and we\'ll show you their best walks.');
    expect(document.querySelector('#hpDfNameStep [type="submit"]').textContent).toBe('Show me walks');
    // No second box to switch to (owner, 5 Dec 2026): search is in the top bar.
    expect(document.getElementById('hpDfSearch')).toBeNull();
  });

  test('the name carries into size and age', () => {
    setup();
    document.getElementById('hpDfName').value = ' Teo ';
    document.getElementById('hpDfNameStep').dispatchEvent(new Event('submit', { cancelable:true }));
    expect(document.getElementById('hpDfNameStep').hidden).toBe(true);
    expect(document.getElementById('hpDfAboutStep').hidden).toBe(false);
    expect(document.getElementById('hpDfHello').textContent).toBe('Great, Teo’s coming!');
    expect(document.getElementById('hpDfSizeQ').textContent).toBe('What size is Teo?');
    expect(document.getElementById('hpDfAgeQ').textContent).toBe('And Teo’s age?');
    expect(document.getElementById('hpDfShow').textContent).toBe('Show Teo’s walks');
    expect(document.getElementById('hpDfLater').textContent).toBe('Add more about Teo any time.');
  });

  test('size and age are kept on the device in the guest dog shape', () => {
    setup();
    document.getElementById('hpDfName').value = 'Teo';
    document.getElementById('hpDfNameStep').dispatchEvent(new Event('submit', { cancelable:true }));
    document.querySelector('input[name="hpDfSize"][value="small"]').checked = true;
    document.querySelector('input[name="hpDfAge"][value="puppy"]').checked = true;
    // jsdom cannot navigate and says so; the move to the Trails page is checked in a browser.
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    document.getElementById('hpDfAboutStep').dispatchEvent(new Event('submit', { cancelable:true }));
    spy.mockRestore();
    const dog = JSON.parse(window.localStorage.getItem(DOG_KEY));
    expect(dog).toMatchObject({ name:'Teo', weightBand:'5-10', ageBand:'u1', fitness:'moderate', conditions:[] });
  });

  test('with no name it says "your dog" and stores a medium adult', () => {
    setup();
    document.getElementById('hpDfNameStep').dispatchEvent(new Event('submit', { cancelable:true }));
    expect(document.getElementById('hpDfHello').textContent).toBe('Great, let’s go!');
    expect(document.getElementById('hpDfSizeQ').textContent).toBe('What size is your dog?');
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    document.getElementById('hpDfAboutStep').dispatchEvent(new Event('submit', { cancelable:true }));
    spy.mockRestore();
    const dog = JSON.parse(window.localStorage.getItem(DOG_KEY));
    expect(dog).toMatchObject({ name:'Your dog', weightBand:'15-20', ageBand:'3-4' });
  });

  test('the question has no link that swaps it for a search box', () => {
    const fs = require('fs');
    const path = require('path');
    const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
    expect(html).not.toContain('Or search a place');
    expect(read('homepage-dog-first.js')).not.toContain('hpDfSearch');
    expect(read('i18n.js')).not.toContain('hp.df.orSearch');
  });

  test('only a guest with no dog on the device is asked', () => {
    const gate = html.slice(html.indexOf('/* Decide before the first paint'), html.indexOf('</script>', html.indexOf('/* Decide before the first paint')));
    expect(gate).toContain("!hasDog&&!member");
    expect(gate).toContain("p.get('dog')==='1'");
  });

  // 4 Dec 2026: a guest who already had a dog saw both welcomes stacked,
  // because display:flex beat the hidden attribute.
  test('the hidden dog-first welcome really is hidden', () => {
    const fs = require('fs');
    const path = require('path');
    const css = fs.readFileSync(path.join(__dirname, 'homepage-editorial.css'), 'utf8');
    expect(css).toContain('.hp-dogfirst[hidden]{display:none;}');
    expect(css.indexOf('.hp-dogfirst[hidden]{display:none;}')).toBeGreaterThan(css.indexOf('.hp-dogfirst{width:100%;'));
  });

  // One welcome, no switching (owner, 5 Dec 2026): a guest whose dog is known
  // gets the dog's name in the headline, one button to that dog's walks and a
  // link to change dog. The search box is in the top bar, not on the photo.
  test('a known dog gets one welcome with its name, in both languages', () => {
    const fs = require('fs');
    const path = require('path');
    const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
    const page = read('index.html');
    const controller = read('homepage-search.js');
    const css = read('homepage-editorial.css');
    const words = read('i18n.js');
    expect(page).toContain('<h1 id="hpHeroTitle" data-i18n="hp.df.title">');
    expect(page).toContain('<a class="hp-hero-cta" id="hpHeroBest" href="browse-trails.html" hidden></a>');
    expect(page).toContain('<p class="hp-hero-links" id="hpHeroLinks" hidden><a id="hpHeroChange" href="/?dog=1"></a></p>');
    expect(read('it/index.html')).toContain('id="hpHeroBest"');
    expect(controller).toContain("t('hp.hero.dog.h1', 'Where is {name} walking today?', vars)");
    expect(controller).toMatch(/renderGuestBar\(\);\s*renderHero\(\);/);
    for (const key of ['hp.hero.dog.h1', 'hp.hero.dog.sub', 'hp.hero.dog.sub.anon', 'hp.hero.dog.best', 'hp.hero.dog.best.anon', 'hp.hero.dog.change', 'hp.hero.dog.change.anon', 'hp.hero.nodog.back']) {
      expect(words.split(`'${key}':`).length).toBe(3);
    }
    expect(css).toContain('.hp-hero-cta[hidden]{display:none;}');
    expect(css).toContain('.hp-hero-links[hidden]{display:none;}');
  });

  test('the search box is in the top bar: a field on a wide screen, a magnifier on a phone', () => {
    const fs = require('fs');
    const path = require('path');
    const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
    const page = read('index.html');
    const css = read('homepage-editorial.css');
    expect(page).toContain("card.classList.add('hp-searchcard--nav');");
    expect(page).toContain('nav.insertBefore(card,links);');
    expect(page).toContain("b.id='hpNavSearchBtn'");
    expect(page).toContain("nav.classList.toggle('hp-navsearch-open')");
    expect(css).toContain('.topnav .hp-searchcard--nav{display:flex;flex:0 1 320px;');
    expect(css).toContain('.hp-navsearch-btn{display:none;}');
    expect(css).toContain('.topnav.hp-navsearch-open:not(.mobile-nav-open) .hp-searchcard--nav{display:flex;}');
    // Members and the app have their own search.
    expect(css).toMatch(/html\.early-member \.hp-searchcard--nav,[^{]*html\.orma-app \.hp-navsearch-btn\{display:none !important;\}/);
    // The controller finds the dog icon wherever the card sits.
    expect(read('homepage-search.js')).toContain("dogEmoji: document.querySelector('.hp-dog-emoji'),");
  });
});
