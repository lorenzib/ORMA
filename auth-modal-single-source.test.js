const fs = require('fs');
const path = require('path');

const authUi = fs.readFileSync(path.join(__dirname, 'auth-ui.js'), 'utf8');

function pages(){
  return fs.readdirSync(__dirname)
    .filter(name => name.endsWith('.html'))
    .filter(name => !/^(backoffice|community-moderation|trail-verify)/.test(name));
}

describe('the login dialog has one definition', () => {
  test('no page ships its own copy', () => {
    // index.html carried one and auth-ui.js injected the same dialog
    // everywhere else, which is exactly how two copies drift: the homepage's
    // hero grew a responsive <picture> and a cache-busted logo while the other
    // fourteen pages kept a single full-size image and an older logo.
    const shipping = pages().filter(name =>
      fs.readFileSync(path.join(__dirname, name), 'utf8').includes('id="authModal"'));
    expect(shipping).toEqual([]);
  });

  test('every page that offers login loads the script that defines it', () => {
    // Removing the markup only works while the script is there to inject it.
    const offering = pages().filter(name => {
      const html = fs.readFileSync(path.join(__dirname, name), 'utf8');
      return html.includes('id="accountBtn"') || html.includes('DoloPawsAuthUI');
    });
    expect(offering.length).toBeGreaterThan(0);
    // Directly, or inside the trail bundle, which lists auth-ui.js among its
    // ordered sources.
    offering.forEach(name => {
      const html = fs.readFileSync(path.join(__dirname, name), 'utf8');
      expect(html).toMatch(/auth-ui\.js\?v=|trail-app\.bundle\.js\?v=/);
    });
    const bundle = fs.readFileSync(path.join(__dirname, 'scripts/build-trail-page-bundle.js'), 'utf8');
    expect(bundle).toContain("'auth-ui.js'");
  });

  test('a page that somehow has one is not given a second', () => {
    // Duplicate ids would break every getElementById in this file.
    expect(authUi).toContain("if(!document.getElementById('authModal') && document.body){");
  });

  test('the dialog is the slim-bar frame, with no photo to load', () => {
    const markup = authUi.slice(authUi.indexOf('host.innerHTML ='), authUi.indexOf('document.body.appendChild'));
    expect(markup).toContain('class="tf-bar auth-bar"');
    expect(markup).toContain('logo.svg?v=5');
    expect(markup).not.toContain('<picture>');
    expect(markup).not.toMatch(/images\//);
  });
});
