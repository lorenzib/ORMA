'use strict';

// Add a dog, quick form (owner, 16 Dec 2026): name, size and age, plus one
// optional line, "Anything we should go easy on?", with six health boxes.
// Every box is a condition the score reads, so no answer is asked and ignored.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const html = read('index.html');
const DOG_KEY = 'dolopaws-pending-dog-profile';
// Seven since 17 Dec 2026: joints and back each have their own box. Nine since
// 27 Dec 2026: breathing (heat) and underweight (cold).
const CODES = ['joints', 'back', 'recovering', 'cardiac', 'overweight', 'heat', 'vision', 'breathing', 'underweight'];

function setup(existing){
  window.localStorage.clear();
  if(existing) window.localStorage.setItem(DOG_KEY, JSON.stringify(existing));
  const start = html.indexOf('<div class="hp-dogfirst" id="hpDogFirst" hidden>');
  document.body.innerHTML = '<div id="newCustomerHomepage" class="hp hp--dogfirst"><div class="hp-hero-inner">' +
    html.slice(start, html.indexOf('<script>', start)) + '</div></div>';
  document.getElementById('hpDogFirst').hidden = false;
  new Function(read('homepage-dog-first.js'))();
}
function finish(){
  const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
  document.getElementById('hpDfAboutStep').dispatchEvent(new Event('submit', { cancelable:true }));
  spy.mockRestore();
  return JSON.parse(window.localStorage.getItem(DOG_KEY));
}
function tick(code){
  const box = document.querySelector(`input[name="hpDfCond"][value="${code}"]`);
  box.checked = true;
  document.getElementById('hpDfHealth').dispatchEvent(new Event('change', { bubbles:true }));
}

describe('the quick form\'s health line', () => {
  test('is optional, closed, and holds the nine boxes the score reads', () => {
    setup();
    const line = document.getElementById('hpDfHealth');
    expect(line.open).toBe(false);
    expect(line.querySelector('summary b').textContent).toBe('Anything we should go easy on?');
    expect([...line.querySelectorAll('input[name="hpDfCond"]')].map(i => i.value)).toEqual(CODES);
    expect(finish().conditions).toEqual([]);
  });

  test('a tick is saved as the dog\'s condition and says what it changes', () => {
    setup();
    tick('joints'); tick('heat');
    const note = document.getElementById('hpDfEffect');
    expect(note.hidden).toBe(false);
    expect(note.textContent).toBe('Shorter, gentler walks; long descents count more. Hot, shadeless walks score lower.');
    expect(finish()).toMatchObject({ conditions:['joints', 'heat'], jointIssues:true, heatIssues:true });
  });

  test('a dog that already has conditions comes back ticked, and unticking removes them', () => {
    setup({ name:'Teo', ageBand:'3-4', weightBand:'15-20', conditions:['cardiac'] });
    expect(document.getElementById('hpDfHealth').open).toBe(true);
    const box = document.querySelector('input[name="hpDfCond"][value="cardiac"]');
    expect(box.checked).toBe(true);
    box.checked = false;
    document.getElementById('hpDfName').value = 'Teo';
    expect(finish().conditions).toEqual([]);
  });

  test('the boxes are a little shorter than the size and age tiles', () => {
    expect(read('homepage-editorial.css')).toMatch(/\.hp-df-conds span\{[^}]*min-height:38px/);
    expect(read('app-shell.css')).toMatch(/\.app-welcome-cond\{min-height:38px/);
    expect(read('styles.css')).toMatch(/\.hp-wiz-conds span\{[^}]*min-height:38px/);
  });

  test('the app\'s first launch and the floating card ask the same seven', () => {
    const app = read('app-welcome.js');
    const card = read('homepage-search.js');
    CODES.forEach(code => {
      expect(app).toContain(`v:'${code}', key:'hp.df.cond.${code}'`);
      expect(card).toContain(`['${code}', `);
    });
    expect(app).toContain("conditions: conditions.slice(),");
    expect(card).toContain("conditions: conditions,");
  });

  // Owner, 17 Dec 2026: one list of words in the quick form, the full form and Account.
  test('the quick form, the full form and Account name the seven the same way', () => {
    const WORDS = ['Joints or hips', 'Back or discs', 'Recovering from injury or surgery', 'Heart condition', 'Overweight', 'Struggles in heat, flat-nosed', 'Poor sight or hearing'];
    const home = read('index.html'), full = read('dog-wizard.js'), account = read('account.html'), app = read('app-welcome.js'), it = read('i18n-phrases-it.js');
    WORDS.forEach(word => {
      expect(home).toContain(`>${word}</span>`);
      expect(account).toContain(`>${word}</span>`);
      expect(full).toContain(`tx('${word}')`);
      expect(app).toContain(`text:'${word}'`);
      expect(it).toContain(`"${word}":`);
    });
    expect(full).toContain("tx('Low: short flat walks, up to 5 km')");
    expect(account).toContain('>Short flat walks, up to 5 km<');
  });

  test('every word has an Italian line', () => {
    const i18n = read('i18n.js');
    ['healthQ', 'healthSub', 'healthOpenSub', 'fx.joints', 'fx.heart', 'fx.heat', 'fx.vision']
      .concat(CODES.map(code => 'cond.' + code))
      .forEach(key => expect(i18n.split(`'hp.df.${key}':`).length).toBe(3));
    expect(i18n.split("'recommendation.gap.tellMore':").length).toBe(3);
  });
});

describe('every health answer moves the score', () => {
  const context = { window:{}, console };
  context.window.window = context.window;
  vm.createContext(context);
  ['breeds-data.js', 'scoring/recommendation-v1.js', 'scoring/recommendation-adapters-v1.js'].forEach(file => {
    try { vm.runInContext(read(file), context); } catch(error){}
  });
  vm.runInContext('window.DoloPawsRecommendationV1 = window.DoloPawsRecommendationV1 || this.DoloPawsRecommendationV1;', context);
  vm.runInContext(read('scoring.js'), context);
  const limits = profile => {
    context.__p = profile;
    return vm.runInContext('effectiveOverrides(__p, null)', context);
  };
  const dog = { name:'Teo', breed:'', fitness:'moderate', ageBand:'3-4', weightBand:'15-20', conditions:[] };
  const healthy = limits(dog);

  test('a healthy adult is the starting point', () => {
    expect(healthy).toMatchObject({ distance:'10', terrain:'1', heatSensitive:false, exposureExtra:0 });
  });

  test.each(CODES)('%s changes at least one limit', code => {
    const withIt = limits({ ...dog, conditions:[code] });
    const same = ['distance', 'terrain', 'heatSensitive', 'coldSensitive', 'hazardMult', 'exposureExtra'].every(key => withIt[key] === healthy[key]);
    expect(same).toBe(false);
  });

  test('underweight and breathing reach the score through the page\'s own route', () => {
    const verdict = (code, day) => {
      context.__p = { ...dog, conditions:code ? [code] : [] };
      context.__day = { status:'known', ...day };
      return vm.runInContext("recommendTrail({ id:'x', distance:4, elevation:100 }, effectiveOverrides(__p, null), __day).category", context);
    };
    const bitter = { feelsLikeMinC:-15, dayMaxC:-8 };
    const hot = { walkMaxC:29, dayMaxC:29 };
    expect(verdict('underweight', bitter)).toBe('not-recommended-today');
    expect(verdict('', bitter)).not.toBe('not-recommended-today');
    expect(verdict('breathing', hot)).toBe('not-recommended-today');
    expect(verdict('', hot)).not.toBe('not-recommended-today');
  });

  test('recovering from injury shortens the day like joints do', () => {
    expect(limits({ ...dog, conditions:['recovering'] }).distance).toBe('7.5');
    expect(limits({ ...dog, conditions:['joints'] }).distance).toBe('7.5');
  });

  test('a low heat tolerance from the older form is no longer switched off', () => {
    expect(limits({ ...dog, behaviour:{ heatTolerance:'low' } }).heatSensitive).toBe(true);
    expect(limits({ ...dog, behaviour:{ heatTolerance:'average' } }).heatSensitive).toBe(false);
  });
});

describe('after log-in the trail page asks for the rest', () => {
  const source = read('trail-recommendation.js');
  test('only for a logged-in person whose dog has no breed yet', () => {
    expect(source).toContain("const tellMore = !!(signedIn && view.dogName && profile && !String(profile.breed || '').trim());");
    expect(source).toContain("'Tell us more about {name} to sharpen this score →'");
    expect(source).toContain('<a class="td2-verdict-add" href="account.html">${tellMoreText}</a>');
  });
});

describe('the fuller profile', () => {
  test('age and weight start empty: nothing is saved that nobody chose', () => {
    const account = read('account.html');
    expect(account).toContain('<select id="profileAge"><option value="" selected data-i18n="acct.choose">Choose…</option>');
    expect(account).toContain('<select id="profileWeight"><option value="" selected data-i18n="acct.choose">Choose…</option>');
    expect(account).not.toMatch(/<option value="(3-4|20-30)" selected>/);
  });

  test('its explanation follows the score: 18 km for a fit dog, shorter for age and health', () => {
    const design = read('profile-design.js');
    expect(design).toContain("const base=fitness==='low'?5:fitness==='high'?18:10;");
    expect(design).toContain("if(conds.includes('cardiac')){km*=.6;");
    expect(design).not.toContain("'account.impact.noCap'");
    expect(read('account.html')).not.toContain('no cap');
  });

  test('the five-step form no longer asks what the score ignores', () => {
    const wizard = read('dog-wizard.js');
    expect(wizard).not.toContain("{ id: 'behaviour', label: tx('Behaviour') },");
    expect(wizard).toContain("{ id: 'health', label: tx('Health') },");
  });
});
