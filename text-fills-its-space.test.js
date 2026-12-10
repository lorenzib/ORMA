// Owner, 9 Dec 2026: text on ORMA must use the space it has. A sentence that
// would fit on one line must not break early because of a balanced or
// "pretty" wrap, or a character cap narrower than the box it sits in.
const fs = require('fs');
const path = require('path');

const root = __dirname;
const publicFiles = () => {
  const out = [];
  const walk = dir => {
    for (const name of fs.readdirSync(path.join(root, dir))) {
      const rel = path.join(dir, name);
      if (/^(node_modules|it|trails|images|backoffice[^/]*|dist|ios|android|_site|coverage|prototypes|experiments|scouting|data|docs|ui-audit)$/.test(rel)) continue;
      const stat = fs.statSync(path.join(root, rel));
      if (stat.isDirectory()) { if (dir === '' || rel === 'guides') walk(rel); continue; }
      if (/\.(css|html)$/.test(name) && !/^backoffice/.test(name) && !/bundle/.test(name)) out.push(rel);
    }
  };
  walk('');
  return out;
};

describe('text fills the space it has', () => {
  const files = publicFiles();

  test('the public pages are found', () => {
    expect(files).toEqual(expect.arrayContaining(['styles.css', 'trail.html', 'guides/heat-overheating.html']));
  });

  test('no balanced or pretty wrapping on public pages', () => {
    const offenders = files.filter(f => /text-wrap\s*:\s*(balance|pretty)/.test(fs.readFileSync(path.join(root, f), 'utf8')));
    expect(offenders).toEqual([]);
  });

  test('the walk-fit lede on the homepage is not capped', () => {
    const css = fs.readFileSync(path.join(root, 'homepage-editorial.css'), 'utf8');
    expect(css).toMatch(/\.hp-route-lede\{[^}]*\}/);
    expect(css.match(/\.hp-route-lede\{[^}]*\}/)[0]).not.toMatch(/max-width/);
  });

  test('guide text follows the shared page canvas, not a narrow centred column', () => {
    for (const g of ['dog-friendly-hikes-lago-di-braies', 'dog-friendly-hikes-val-gardena']) {
      const html = fs.readFileSync(path.join(root, 'guides', g + '.html'), 'utf8');
      expect(html).toContain('<div class="gp-body content-canvas">');
    }
    const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
    expect(css).not.toMatch(/--guide-reading-width,760px/);
    // About is a letter and keeps its narrow column (owner, 9 Dec).
    expect(css).toMatch(/\.guide-article\{max-width:760px/);
  });
});
