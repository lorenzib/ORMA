const fs = require('fs');
const path = require('path');

const root = __dirname;
const trailDirectory = path.join(root, 'trails');
const validationReport = require('./data/generated/trail-validation-report.json');
const html = name => fs.readFileSync(path.join(trailDirectory, name), 'utf8');
const all = fs.readdirSync(trailDirectory)
  .filter(name => name.endsWith('.html') && name !== 'index.html')
  .sort();
// A retired address is a page in this directory and is deliberately not a trail
// page: it redirects to the slug the trail moved to when its name was fixed.
// Both kinds are checked, each against what it is meant to be.
const isRedirect = name => /<meta http-equiv="refresh"/.test(html(name));
const redirects = all.filter(isRedirect);
const pages = all.filter(name => !isRedirect(name));
const italian = name => fs.readFileSync(path.join(root, 'it', 'trails', name), 'utf8');

describe('SEO-01 generated trail handoff', () => {
  test('covers the complete published trail-page set', () => {
    expect(pages.length).toBe(validationReport.totals.published);
  });

  test('a retired address redirects rather than competing with the page', () => {
    // A fixed name moves the URL, and the old one keeps answering. It must not
    // read as a second page for the same walk: no index, a canonical pointing
    // at the real one, and a target that exists.
    for(const name of redirects){
      const body = html(name);
      const target = (body.match(/url=\.\/([a-z0-9-]+\.html)/) || [])[1];
      expect(target).toBeTruthy();
      expect(pages).toContain(target);
      expect(body).toContain(`<link rel="canonical" href="https://www.app-orma.com/trails/${target}">`);
      expect(body).toContain('<meta name="robots" content="noindex, follow">');
      // Not a trail page wearing a redirect: it carries no handoff of its own.
      expect(body).not.toContain('<a class="sp-cta"');
    }
  });

  // One page per walk (owner, 10 Dec 2026; pilot of five walks, 23 Nov): the
  // address search finds is the app trail page itself, carrying the words
  // search reads on its first pass.
  test.each(pages)('%s is the app trail page, findable as the same address', filename => {
    const slug = filename.replace(/\.html$/, '');
    for (const [lang, body] of [['en', html(filename)], ['it', italian(filename)]]) {
      const address = `https://www.app-orma.com/${lang === 'it' ? 'it/' : ''}trails/${filename}`;
      // Search reads it as the same page as before...
      expect(body).toContain(`<link rel="canonical" href="${address}">`);
      expect(body).toContain(`<link rel="alternate" hreflang="it" href="https://www.app-orma.com/it/trails/${filename}">`);
      expect(body).toMatch(/<title id="pageTitle" data-orma-seo-title>[^<]+, (?:dog-friendly trail|sentiero adatto ai cani), ORMA<\/title>/);
      expect(body).toMatch(/<meta name="description" content="[^"]{40,}">/);
      expect(body).toContain('<script type="application/ld+json">');
      expect(body).toContain(`<html lang="${lang}" data-orma-lang="${lang}">`);
      // ...with the walk's name and words before any script runs...
      expect(body).toMatch(/<h1 id="trailName" aria-busy="true">[^<]+<\/h1>/);
      const words = (body.match(/<div class="orma-prefill" data-orma-prefill>([\s\S]*?)\n {12}<\/div>/) || [])[1] || '';
      expect(words.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length).toBeGreaterThan(15);
      // ...and a visitor gets the app page: verdict, map, Save and Directions.
      expect(body).toContain(`<base href="${lang === 'it' ? '/' : '../'}">`);
      expect(body).toContain(`p.set('id', ${JSON.stringify(slug)})`);
      for (const id of ['trailName', 'recommendationDecision', 'detailSaveBtn', 'getDirectionsBtn', 'td2WhenCard']) {
        expect(body).toContain(`id="${id}"`);
      }
      expect(body).not.toContain('<a class="sp-cta"');
      expect(body).not.toMatch(/http-equiv="refresh"|location\.replace\s*\(/i);
    }
  });
});
