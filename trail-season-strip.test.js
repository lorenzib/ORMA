const fs = require('fs');
const path = require('path');

const read = (file) => fs.readFileSync(path.join(__dirname, file), 'utf8');

describe('trail header: out-of-season strip, no trail level (owner, 10 Dec)', () => {
  const html = require('./test-support/trail-page-source')();
  const blueprint = read('trail-blueprint.js');

  test('the strip is hidden until the walk is out of season, and moves right under the title', () => {
    expect(html).toContain('<p id="tdSeasonStrip" class="td-season-strip" role="status" hidden></p>');
    const layout = read('trail-layout.js');
    expect(layout).toContain('titleRow.parentNode.insertBefore(seasonStrip, afterName.nextSibling);');
  });

  test('a square-cornered clay tag, not a bright banner', () => {
    expect(html).toMatch(/\.td-season-strip\{[^}]*background:#F3DED6;border-radius:6px;color:#7A2E1C;/);
    expect(html).toContain('.td-season-strip[hidden]{display:none;}');
  });

  test('out of season fills the strip instead of a small tag; in season stays a tag', () => {
    expect(blueprint).toContain("const strip = $('tdSeasonStrip');");
    expect(blueprint).toContain('if (chip.out && strip) {');
    expect(blueprint).toContain('strip.textContent = chip.label;');
    expect(blueprint).toContain("const seasonTag = chip.out && strip ? '' :");
  });

  test('the header no longer writes the trail level', () => {
    expect(blueprint).not.toContain("riskLine.innerHTML");
    expect(blueprint).not.toContain("tx('Moderate trail')");
  });
});

describe('trail header: seal, serif summary, score on phones (owner, 10 Dec)', () => {
  const blueprint = read('trail-blueprint.js');
  const css = read('trail-layout.css');
  const rec = read('trail-recommendation.js');

  test('Verified is a seal after the title, its words on hover or tap', () => {
    expect(blueprint).toContain("el.className = style === 'verified' ? 'td-title-seal' : 'td-title-seal td-title-seal--reviewed';");
    expect(blueprint).toContain("el.setAttribute('aria-label', label);");
    expect(blueprint).toContain("el.setAttribute('data-tip', label);");
    // It follows the name, tied to its last word (15 Dec).
    expect(blueprint).toContain('title.appendChild(el);');
    expect(blueprint).toContain('keep.append(words[2], el);');
    expect(css).toContain('.td-title-seal:hover::after,html.tl-d .td2 #trailName .td-title-seal:focus::after{opacity:1;}');
  });

  test('the summary stays in the plain body font', () => {
    expect(css).toContain('html.tl-d .td2 .td2-hero .trail-name-gloss{max-width:none;margin-top:4px;font-size:16px;line-height:1.4;color:#46564A;}');
  });

  test('the phone verdict is a score card: number, pill, for whom, Why', () => {
    expect(rec).toContain('<span class="td2-verdict-score" data-tone="${esc(view.tone || \'unknown\')}">${esc(String(Math.round(view.score)))}%</span>');
    expect(rec).toContain('<span class="td2-verdict-mid">');
    expect(css).toMatch(/max-width:980px\)\{\s*html.tl-d .td2 .td2-hero #heroVerdict:not\(\[hidden\]\)\{display:flex;[^}]*background:#fff;border:1px solid #DEDDD0;border-radius:12px;\}/);
    expect(css).toContain(".td2-verdict-score{flex:none;min-width:0;height:auto;padding:0;border-radius:0;background:none;font:700 30px/1 'Bricolage Grotesque',sans-serif;");
  });
});
