// trail.html as one string with its stylesheet trail-page.css written back in
// where the <link> sits. The page's CSS moved out of trail.html on 10 Dec 2026
// so the 1,753 trail pages share one cached file; tests that read the page's
// rules, or load the page with its styles, read it through here.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');

module.exports = function trailPageSource() {
  const html = fs.readFileSync(path.join(root, 'trail.html'), 'utf8');
  const css = fs.readFileSync(path.join(root, 'trail-page.css'), 'utf8');
  const link = /<link rel="stylesheet" href="trail-page\.css\?v=[^"]*">/;
  if (!link.test(html)) throw new Error('trail.html no longer links trail-page.css');
  return html.replace(link, () => `<style>\n${css}</style>`);
};
