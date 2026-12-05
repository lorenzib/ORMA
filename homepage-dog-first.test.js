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
    expect(document.getElementById('hpDfSearch').textContent).toBe('Or search a place');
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

  test('"Or search a place" brings the search back', () => {
    setup();
    document.getElementById('hpDfSearch').click();
    expect(document.getElementById('newCustomerHomepage').classList.contains('hp--dogfirst')).toBe(false);
    expect(document.getElementById('hpDogFirst').hidden).toBe(true);
    expect(document.activeElement.id).toBe('hpSearch');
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

  // One welcome (owner, 4 Dec 2026): a guest whose dog is known gets the dog's
  // name in the headline, one field, one button and two links. No guest strip,
  // dog picker, filters or season chips on the photo.
  test('a known dog gets one welcome with its name, in both languages', () => {
    const fs = require('fs');
    const path = require('path');
    const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
    const page = read('index.html');
    const controller = read('homepage-search.js');
    const css = read('homepage-editorial.css');
    const words = read('i18n.js');
    expect(page).toContain('<h1 id="hpHeroTitle" data-i18n="hero.h1">');
    expect(page).toContain('<p class="hp-hero-links" id="hpHeroLinks" hidden>');
    expect(read('it/index.html')).toContain('id="hpHeroLinks"');
    expect(controller).toContain("t('hp.hero.dog.h1', 'Where is {name} walking today?', vars)");
    expect(controller).toMatch(/renderGuestBar\(\);\s*renderHero\(\);/);
    for (const key of ['hp.hero.dog.h1', 'hp.hero.dog.sub', 'hp.hero.dog.sub.anon', 'hp.hero.dog.best', 'hp.hero.dog.best.anon', 'hp.hero.dog.change', 'hp.hero.dog.change.anon']) {
      expect(words.split(`'${key}':`).length).toBe(3);
    }
    expect(css).toMatch(/#newCustomerHomepage \.hp-guestbar--homepage,\s*#newCustomerHomepage \.hp-search-row > \.hp-menuwrap,\s*#newCustomerHomepage \.hp-filt-wrap,\s*#newCustomerHomepage \.hp-popular\{display:none;\}/);
    // The search card must not show through the dog-first question.
    expect(css).toContain('#newCustomerHomepage:not(.hp--dogfirst) .hp-searchcard{display:flex;');
    expect(css).toContain('.hp-hero-links[hidden]{display:none;}');
  });
});
