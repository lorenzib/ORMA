'use strict';

// Owner, 9 Dec 2026: build the Trails-list compact-cards mock-up on the
// public Trails page too. Tablets and computers get the same compact row as
// phones and the signed-in Trails screen: photo left with the Save heart on
// it, then verdict, name, place, one facts line and one Watch / Why line.
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, 'browse-trails.html'), 'utf8');
const wide = (html.match(/@media\(min-width:701px\)\{[\s\S]*?\n  \}/) || [''])[0];

describe('Trails page compact cards on wider screens', () => {
  test('one compact row per card: 120 px photo beside the words', () => {
    expect(wide).toContain('.browse-list-pane .tcard--tall{display:grid;grid-template-columns:120px minmax(0,1fr);');
    expect(wide).toContain('.browse-list-pane .simple-grid{grid-template-columns:repeat(auto-fill,minmax(440px,1fr));');
  });

  test('verdict is a coloured line with a dot, not a filled pill', () => {
    expect(wide).toMatch(/\.tcard__verdict\{[^}]*background:none;/);
    expect(wide).toMatch(/\.tcard__verdict::before\{content:"";[^}]*border-radius:50%;/);
  });

  test('one reason line, cut with an ellipsis; Save sits on the photo', () => {
    expect(wide).toMatch(/\.tcard__why p\{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;\}/);
    expect(wide).toMatch(/\.browse-card-save\{top:16px;left:96px;/);
  });

  test('Compare stays on the card', () => {
    expect(wide).not.toMatch(/browse-card-compare[^{]*\{[^}]*display:none/);
  });
});
