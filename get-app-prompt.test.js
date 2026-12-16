const fs = require('fs');
const path = require('path');
const vm = require('vm');

// On a computer the list offers "Record in the app" in place of "Record a
// walk" (owner, 11 and 14 Dec 2026). No App Store address exists yet, so the
// panel sends people to the phone website until index.html carries one.
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const script = read('script.js');
const index = read('index.html');
const css = read('homepage-editorial.css');

function fn(name){
  const start = script.indexOf(`function ${name}(`);
  let depth = 0;
  for(let i = script.indexOf('{', start); i < script.length; i++){
    if(script[i] === '{') depth++;
    else if(script[i] === '}' && --depth === 0) return script.slice(start, i + 1);
  }
  throw new Error(`${name} not found`);
}

function panelFor(storeUrl){
  document.body.innerHTML = `<button id="liGetAppBtn" data-app-store-url="${storeUrl}"><span id="liGetAppLabel"></span></button><div id="liGetAppMenu"></div>`;
  const run = new Function('tx', 'document', `${fn('liFillGetAppPanel')}; return liFillGetAppPanel;`)(text => text, document);
  const panel = document.getElementById('liGetAppMenu');
  run(document.getElementById('liGetAppBtn'), panel);
  return panel;
}

describe('get the app, on a computer', () => {
  test('the button sits with the create actions and is wired as a menu', () => {
    expect(index).toMatch(/<button type="button" class="li-new li-new-main li-getapp" id="liGetAppBtn" aria-haspopup="true" aria-expanded="false" data-app-store-url="">/);
    expect(index.indexOf('id="liGetAppBtn"')).toBeGreaterThan(index.indexOf('id="liDrawRouteBtn"'));
    expect(script).toContain('wireMenu(getAppBtn, getAppMenu);');
  });

  test('it shows on a computer only, never on a phone or in the app', () => {
    expect(css).toContain('#returningCustomerHomepage #liGetAppBtn,#returningCustomerHomepage #liGetAppMenu{display:none;}');
    expect(css).toMatch(/@media \(min-width:701px\)\{\s*html:not\(\.orma-app\) #returningCustomerHomepage #liGetAppBtn\{display:inline-flex;/);
  });

  test('with no store address the panel says the app is coming soon and shows no store button', () => {
    const panel = panelFor('');
    expect(document.getElementById('liGetAppLabel').textContent).toBe('Record in the app');
    expect(panel.textContent).toContain('Recording is in the ORMA app');
    expect(panel.textContent).toContain('The ORMA app is coming to the App Store soon.');
    // The phone website does not record any more (owner, 16 Dec 2026).
    expect(panel.textContent).not.toContain('app-orma.com');
    expect(panel.querySelector('a')).toBeNull();
  });

  test('an App Store address adds the store button; any other address is ignored', () => {
    const store = panelFor('https://apps.apple.com/app/id1').querySelector('a.li-getapp-store');
    expect(store.getAttribute('href')).toBe('https://apps.apple.com/app/id1');
    expect(store.getAttribute('rel')).toBe('noopener');
    expect(panelFor('https://example.com/app').querySelector('a')).toBeNull();
  });

  test('every sentence has Italian', () => {
    const it = read('i18n-phrases-it.js');
    for(const text of ['Record in the app', 'In the ORMA app', 'Recording is in the ORMA app', 'The ORMA app is coming to the App Store soon.', 'Download on the App Store']){
      expect(it).toContain(`"${text}":`);
    }
  });
});
