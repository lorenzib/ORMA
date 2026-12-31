const fs = require('fs');
const path = require('path');
const vm = require('vm');

// The three intro slides are retired (owner, 14 Dec 2026). The page only
// forwards an old link to the dog questions.
const html = fs.readFileSync(path.join(__dirname, 'onboarding.html'), 'utf8');
const inline = (html.match(/<script\b[^>]*>([\s\S]*?)<\/script[^>]*>/i) || [])[1] || '';

function forwardFrom(search){
  let target = null;
  const window = { location:{ search, replace:url => { if(target === null) target = url; } } };
  vm.runInNewContext(inline, { window, URLSearchParams });
  return target;
}

describe('the retired intro slides', () => {
  test('the page has no slides and loads no script files', () => {
    expect(html).not.toContain('obNext');
    expect(html).not.toMatch(/<script\s[^>]*src=/);
    expect(html).toContain('<meta name="robots" content="noindex">');
  });

  test('an old link goes to the dog questions and keeps a safe way back', () => {
    expect(forwardFrom('')).toBe('/?dog=1');
    expect(forwardFrom('?next=trail.html%3Fid%3Dalpe-siusi')).toBe('/?dog=1&next=trail.html%3Fid%3Dalpe-siusi');
    expect(forwardFrom('?next=https%3A%2F%2Fevil.example')).toBe('/?dog=1');
  });

  test('nothing in the app or the site links to the slides', () => {
    for(const file of ['app-you.js', 'homepage-dog-first.js', 'mobile-nav.js', 'dog-page.js']){
      expect(fs.readFileSync(path.join(__dirname, file), 'utf8')).not.toContain('onboarding.html');
    }
  });
});
