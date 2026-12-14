'use strict';

const fs = require('fs');
const path = require('path');
const { collectAppFiles, APP_WELCOME_TAG } = require('./scripts/build-app');

const root = __dirname;
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const source = read('app-welcome.js');

const DOG_KEY = 'dolopaws-pending-dog-profile';
const SEEN_KEY = 'orma-app-welcomed';

function setup({ user = null } = {}){
  document.body.className = '';
  document.body.innerHTML = '<button id="accountBtn"></button>';
  delete window.__ormaAppWelcome;
  window.DoloPawsAuth = { currentUser: user };
  new Function(source)();
  return document.querySelector('.app-welcome');
}
const click = selector => document.querySelector(selector).click();
function typeName(value){
  const input = document.querySelector('#appWelcomeName');
  input.value = value;
  input.dispatchEvent(new Event('input'));
}

beforeEach(() => {
  window.localStorage.clear();
  // jsdom cannot reload a page and says so; the reload is checked on the phone.
  jest.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => console.error.mockRestore());

describe('the app first launch', () => {
  test('"Add your dog" (?dog=1) asks again on a phone that has already seen the welcome', () => {
    window.localStorage.setItem(SEEN_KEY, '1');
    expect(setup()).toBeNull();
    window.history.replaceState(null, '', '/index.html?dog=1');
    try {
      const screen = setup();
      expect(screen).not.toBeNull();
      expect(screen.querySelector('#appWelcomeName')).not.toBeNull();
    } finally {
      window.history.replaceState(null, '', '/');
    }
  });

  test('asks the dog\'s name first, with the two other ways in', () => {
    const screen = setup();
    expect(screen.getAttribute('role')).toBe('dialog');
    expect(document.body.classList.contains('app-welcome-open')).toBe(true);
    expect(screen.querySelector('.app-welcome-title').textContent).toBe('Who’s coming on the walk today?');
    expect(screen.querySelector('.app-welcome-sub').textContent).toBe('Tell us your dog’s name and we’ll show you their best walks.');
    expect(screen.querySelector('#appWelcomeName')).not.toBeNull();
    const buttons = [...screen.querySelectorAll('[data-go]')].map(node => node.textContent);
    expect(buttons).toEqual(['Show me walks', 'Look around first', 'I already have an account']);
  });

  test('look around first closes it for good', () => {
    setup();
    click('[data-go="look"]');
    expect(document.querySelector('.app-welcome')).toBeNull();
    expect(document.body.classList.contains('app-welcome-open')).toBe(false);
    expect(window.localStorage.getItem(SEEN_KEY)).toBe('1');
    expect(setup()).toBeNull();
  });

  test('I already have an account closes it and opens the login', () => {
    setup();
    const login = jest.fn();
    document.getElementById('accountBtn').addEventListener('click', login);
    click('[data-go="login"]');
    expect(login).toHaveBeenCalled();
    expect(document.querySelector('.app-welcome')).toBeNull();
  });

  test('the name, then size and age, kept on the phone as the homepage keeps them', () => {
    setup();
    typeName('  Teo ');
    click('[data-go="dog"]');
    expect(document.querySelector('.app-welcome-title').textContent).toBe('Great, Teo’s coming!');
    expect(document.querySelector('#appWelcomeSizeQ').textContent).toBe('What size is Teo?');
    expect(document.querySelector('#appWelcomeAgeQ').textContent).toBe('And Teo’s age?');
    expect(document.querySelector('.app-welcome-small').textContent).toBe('Add more about Teo any time.');
    const save = document.querySelector('[data-go="save"]');
    expect(save.textContent).toBe('Show Teo’s walks');
    click('[data-size="large"]');
    click('[data-age="senior"]');
    expect(document.querySelector('[data-size="large"]').getAttribute('aria-checked')).toBe('true');
    expect(document.querySelector('[data-size="medium"]').getAttribute('aria-checked')).toBe('false');
    expect(document.querySelector('[data-age="senior"]').getAttribute('aria-checked')).toBe('true');
    save.click();
    expect(JSON.parse(window.localStorage.getItem(DOG_KEY))).toEqual({
      name:'Teo', breed:'', fitness:'low', dob:null, ageBand:'9-10',
      weightBand:'30-40', conditions:[], healthNotes:'', jointIssues:false,
      heatIssues:false, behaviour:{}, steepnessLimit:null,
    });
    expect(window.localStorage.getItem(SEEN_KEY)).toBe('1');
  });

  test('the keyboard Go key moves on to size and age', () => {
    setup();
    typeName('Rex');
    document.querySelector('.app-welcome form').dispatchEvent(new Event('submit', { cancelable:true }));
    expect(document.querySelector('.app-welcome-title').textContent).toBe('Great, Rex’s coming!');
  });

  test('with no name it says "your dog" and keeps a medium adult', () => {
    setup();
    click('[data-go="dog"]');
    expect(document.querySelector('.app-welcome-title').textContent).toBe('Great, let’s go!');
    expect(document.querySelector('#appWelcomeSizeQ').textContent).toBe('What size is your dog?');
    click('[data-go="save"]');
    const dog = JSON.parse(window.localStorage.getItem(DOG_KEY));
    expect(dog.name).toBe('Your dog');
    expect(dog.weightBand).toBe('15-20');
    expect(dog.ageBand).toBe('3-4');
  });

  test('back returns to the first screen with the name kept', () => {
    setup();
    typeName('Teo');
    click('[data-go="dog"]');
    click('[data-go="back"]');
    expect(document.querySelector('[data-go="look"]')).not.toBeNull();
    expect(document.querySelector('#appWelcomeName').value).toBe('Teo');
  });

  test('never shows for someone with a dog here or signed in', () => {
    window.localStorage.setItem(DOG_KEY, '{"name":"Rex"}');
    expect(setup()).toBeNull();
    window.localStorage.clear();
    expect(setup({ user:{ uid:'u' } })).toBeNull();
  });

  test('closes when someone signs in while it is open', () => {
    expect(setup()).not.toBeNull();
    window.DoloPawsAuth.currentUser = { uid:'u' };
    window.dispatchEvent(new Event('dolopaws-auth-changed'));
    expect(document.querySelector('.app-welcome')).toBeNull();
  });
});

describe('the first launch is wired into the app only', () => {
  test('ships on the app index.html, never on the website', () => {
    expect(APP_WELCOME_TAG).toBe('<script src="/app-welcome.js" defer></script>');
    expect(collectAppFiles().files.has('app-welcome.js')).toBe(true);
    expect(read('scripts/build-app.js')).toContain("${r === 'index.html' ? `${APP_WELCOME_TAG}\\n` : ''}");
    expect(read('_config.yml')).toMatch(/^\s+- app-welcome\.js$/m);
    expect(read('index.html')).not.toContain('app-welcome.js');
  });

  test('sits above the tab bar', () => {
    const shell = read('app-shell.css');
    const layer = Number(shell.match(/\.app-welcome\{[^}]*z-index:(\d+)/)[1]);
    const tabbar = Number(read('styles.css').match(/\.site-tabbar\{\s*position:fixed;[^}]*z-index:(\d+)/)[1]);
    expect(layer).toBeGreaterThan(tabbar);
  });
});
