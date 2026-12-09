const fs = require('fs');
const path = require('path');
const guide = require('./alpine-plants-guide.js');
const data = require('./data/alpine-plants.json');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

describe('Alpine plants guide', () => {
  test('opens on season tabs, each season with its own In 20 seconds box, in both languages (owner 8 Dec)', () => {
    for (const [file, title] of [['guides/alpine-plants-for-dogs.html', 'In 20 seconds'], ['it/guides/alpine-plants-for-dogs.html', 'In 20 secondi']]) {
      const html = read(file);
      const main = html.slice(html.indexOf('<main'));
      expect(main.indexOf('id="plant-seasons"')).toBeLessThan(main.indexOf('id="plantFindHeading"'));
      for (const season of ['winter', 'spring', 'summer', 'autumn']) {
        expect(html).toContain(`id="season-tab-${season}" aria-controls="season-${season}"`);
        const panel = html.match(new RegExp(`<div class="apg-season-panel" id="season-${season}"[\\s\\S]*?</aside>`))[0];
        expect(panel).toContain(`id="guideQuickTitle-${season}">${title}</h2>`);
        expect((panel.match(/<li>/g) || []).length).toBe(3);
        expect((panel.match(/class="apg-season-card"/g) || []).length).toBe(6);
        expect((panel.match(/class="apg-season-flag"/g) || []).length).toBe(3);
      }
    }
  });

  test('season tabs open on the season of today and switch panels', () => {
    document.body.innerHTML = ['winter', 'spring', 'summer', 'autumn'].map(k => `<button class="apg-season-tab" id="season-tab-${k}" aria-controls="season-${k}" data-season="${k}"><span class="apg-season-now" hidden></span></button><div id="season-${k}"></div>`).join('');
    guide.initSeasons(new Date(2026, 6, 10));
    expect(document.getElementById('season-summer').hidden).toBe(false);
    expect(document.getElementById('season-winter').hidden).toBe(true);
    expect(document.querySelector('#season-tab-summer .apg-season-now').hidden).toBe(false);
    document.getElementById('season-tab-autumn').click();
    expect(document.getElementById('season-autumn').hidden).toBe(false);
    expect(document.getElementById('season-summer').hidden).toBe(true);
    expect(document.getElementById('season-tab-autumn').getAttribute('aria-selected')).toBe('true');
    guide.initSeasons(new Date(2026, 11, 8));
  });

  test('imports all 37 stable plant records without claiming approval', () => {
    expect(data.plants).toHaveLength(37);
    expect(new Set(data.plants.map(plant => plant.id)).size).toBe(37);
    expect(data.meta.editorialStatus).toBe('draft');
    expect(data.plants.every(plant => plant.reviewStatus === 'veterinary_review_required')).toBe(true);
    expect(data.plants.filter(plant => plant.safety === 'dangerous')).toHaveLength(20);
  });

  test('search is case- and diacritic-insensitive across names and aliases', () => {
    const yarrow = data.plants.find(plant => plant.id === 'common-yarrow');
    expect(guide.matches(yarrow, { query:'ACHILLÉA', safety:'', season:'', habitat:'' })).toBe(true);
    expect(guide.matches(yarrow, { query:'not-a-plant', safety:'', season:'', habitat:'' })).toBe(false);
    const monkshood = data.plants.find(plant => plant.id === 'monkshood');
    expect(guide.matches(monkshood, { query:'violet helmet', safety:'', season:'', habitat:'' })).toBe(true);
    const yew = data.plants.find(plant => plant.id === 'european-yew');
    expect(guide.matches(yew, { query:'red fruit', safety:'', season:'', habitat:'' })).toBe(true);
    const nettle = data.plants.find(plant => plant.id === 'stinging-nettle');
    expect(guide.matches(nettle, { query:'ortica', safety:'', season:'', habitat:'' })).toBe(true);
  });

  test('filter categories combine with AND and habitat facets preserve source copy', () => {
    const monkshood = data.plants.find(plant => plant.id === 'monkshood');
    const state = { query:'monk', safety:'dangerous', season:'summer', habitat:'meadow' };
    expect(guide.matches(monkshood, state)).toBe(true);
    expect(guide.matches(monkshood, { ...state, safety:'safe' })).toBe(false);
    expect(monkshood.habitats.length).toBeGreaterThan(0);
  });

  test('cards lead with concise avoid and monitor guidance', () => {
    const card = guide.plantCard(data.plants.find(plant => plant.id === 'european-yew'));
    expect(card).toContain('Toxic if eaten');
    expect(card).not.toContain('mouth');
    expect(card).toContain('<b>Avoid:</b>');
    expect(card).toContain('<b>Monitor for:</b>');
    expect(card).toContain('class="apg-card-label apg-card-label--dangerous"');
    expect(card).toContain('class="apg-photo-expand"');
    expect(card).toContain('aria-label="Expand European yew photograph"');
    expect(card).toContain('data-plant-image="../images/editorial/alpine-plants/european-yew.jpg"');
    expect(card).not.toContain('<details id="plant-detail-');
    expect(card).not.toContain('class="apg-card-status');
    expect(card).not.toContain('View larger photo');
    expect(card).not.toContain('Suspected ingestion');
    expect(card).toContain('class="apg-more" type="button" aria-expanded="false" aria-controls="plant-more-european-yew"');
    expect(card).toContain('<div class="apg-card-more" id="plant-more-european-yew" hidden>');
    expect(card).toContain('<h3>Look for</h3>');
    expect(card).toContain('aria-label="Flowers in March, April"');
    expect(card).not.toContain('See identification, symptoms and what to do');
    expect(card).not.toContain('stinging-nettle.jpg');
    expect(card).toContain('european-yew.jpg');
    expect(card).toContain('CC BY-SA 2.0');
    expect(card).toContain('commons.wikimedia.org');
    expect(card).toContain('class="apg-photo-credit"');
    expect(card).toContain('aria-label="Show photo credit"');
    expect(card).toContain('title="Photo credit">C</summary>');
    const css = read('alpine-plants-guide.css');
    expect(css).toContain('.apg-photo-credit{right:4px;bottom:4px}');
    expect(css).toContain('.apg-photo-credit summary{width:18px;height:18px;');
    expect(card).not.toContain('Veterinary review required');
    expect(card).not.toContain('Where you may meet it');
    expect(card).not.toContain('class="apg-detail-copy"');
    expect(card).not.toContain('class="apg-chips"');
    expect(guide.floweringMonths([6, 7, 8])).toBe('June, July, August');
  });

  test('every plant has a local, licensed and attributed reference photograph', () => {
    const pictured = data.plants.filter(plant => plant.image && plant.image.src);
    const pending = data.plants.filter(plant => !plant.image || !plant.image.src);
    expect(pictured).toHaveLength(37);
    expect(pending).toHaveLength(0);
    pictured.forEach(plant => {
      expect(plant.image.src).toMatch(/^\.\.\/images\/editorial\/alpine-plants\//);
      expect(fs.existsSync(path.join(__dirname, 'guides', plant.image.src))).toBe(true);
      expect(plant.image.alt.length).toBeGreaterThan(15);
      expect(plant.image.credit).toBeTruthy();
      expect(plant.image.license).toMatch(/^(CC|Public domain)/);
      expect(() => new URL(plant.image.sourceUrl)).not.toThrow();
    });
    expect(read('alpine-plants-guide.js')).not.toContain('View safety notes');
  });

  test('opened cards add severity, other names, habitat and the checked source', () => {
    const plant = id => data.plants.find(entry => entry.id === id);
    const nettle = guide.plantCard(plant('stinging-nettle'));
    expect(nettle).toContain('If eaten: mild');
    expect(nettle).toContain('<h3>Also called</h3><p>Ortica, Ortica comune, Common nettle</p>');
    expect(nettle).toContain('<h3>Where it grows</h3>');
    expect(nettle).toContain('class="apg-source">Source: <a href="https://');
    expect(guide.plantCard(plant('monkshood'))).toContain('If eaten: emergency');
    expect(guide.plantCard(plant('giant-hogweed'))).toContain('Avoid touching it too');
    expect(guide.plantCard(plant('monkshood'))).toContain('Safe to walk past');
  });

  test('a month shows plants in flower then plus those still around that season', () => {
    const plant = id => data.plants.find(entry => entry.id === id);
    const base = { query:'', safety:'', season:'', habitat:'' };
    expect(guide.seasonOfMonth(1)).toBe('winter');
    expect(guide.seasonOfMonth(10)).toBe('autumn');
    expect(guide.inFlower(plant('autumn-crocus'), 10)).toBe(true);
    expect(guide.matches(plant('autumn-crocus'), { ...base, month:'10' })).toBe(true);
    expect(guide.matches(plant('european-yew'), { ...base, month:'10' })).toBe(true);
    expect(guide.matches(plant('daffodil'), { ...base, month:'10' })).toBe(false);
    expect(guide.plantCard(plant('autumn-crocus'), '10')).toContain('In flower in October');
    expect(guide.plantCard(plant('european-yew'), '10')).not.toContain('In flower in');
    expect(guide.stateFromUrl({ search:'?month=7' }).month).toBe('7');
    expect(guide.stateFromUrl({ search:'?month=13' }).month).toBe('');
  });

  test('page puts emergency guidance before filters and results', () => {
    const html = read('guides/alpine-plants-for-dogs.html');
    expect(html.indexOf('id="plant-emergency"')).toBeLessThan(html.indexOf('id="plantFindHeading"'));
    expect(html.indexOf('id="plantFindHeading"')).toBeLessThan(html.indexOf('id="plantResults"'));
    expect(html).not.toContain('Editorial review draft');
    expect(html).toContain('class="apg-hero safety-photo-header section-page-head content-canvas"');
    expect(html).toContain('images/editorial/safety-library/flowers-plants-dogs.jpg');
    expect(html).not.toContain('apg-hero-mosaic');
    expect(html).not.toContain('apg-emergency-mark');
    expect(html).not.toContain('class="apg-emergency"');
    expect(html).toContain('<aside class="apg-help" id="plant-emergency" aria-labelledby="plantEmergencyHeading">');
    expect(html).toContain('<h2 id="plantEmergencyHeading">If your dog eats a plant</h2>');
    expect(html).not.toMatch(/your dog.s mouth/);
    expect(html).toContain('id="plantSafety"');
    expect(html).toContain('id="plantMonths"');
    expect(html).toContain('id="plantHabitat"');
    expect(html).toContain('Don’t make your dog vomit');
    expect(html).toContain('aria-live="polite"');
    expect(html).toContain('numberOfItems":37');
    expect(html).toContain('Last reviewed: 5 November 2026');
    expect(html).toContain('<h3>About the cards and photographs</h3>');
    expect(html).toContain('not an identification guarantee');
    expect(html).toContain('All card photographs are reusable Commons references');
    expect(html).not.toContain('Verified image pending');
    expect(html).not.toContain('Suspected ingestion');
    expect(html).not.toContain('See identification, symptoms and what to do');
    expect(html).not.toContain('What did it look like?');
    expect(html).not.toContain('Open the wider ORMA emergency guide');
  });

  test('every record retains evidence and safe never means edible', () => {
    expect(data.plants.every(plant => plant.evidence.length > 0)).toBe(true);
    expect(guide.PRESENTATION.safe.meaning).toMatch(/does not mean edible/i);
    data.plants.flatMap(plant => plant.evidence).forEach(source => {
      expect(() => new URL(source.url)).not.toThrow();
    });
  });

  test('new source-backed records carry a dated source check', () => {
    const newRecords = data.plants.filter(plant => plant.lastReviewed === '2026-08-26');
    expect(newRecords).toHaveLength(14);
    expect(newRecords.every(plant => plant.evidence.every(source => source.accessed === '2026-08-26'))).toBe(true);
  });

  test('November records cite a dated source for every new card', () => {
    const added = data.plants.filter(plant => plant.lastReviewed === '2026-11-05');
    expect(added.map(plant => plant.id)).toEqual(['wall-barley', 'white-false-hellebore', 'mezereon', 'wild-mushrooms']);
    expect(added.every(plant => plant.evidence.length && plant.evidence.every(source => source.accessed === '2026-11-05'))).toBe(true);
  });

  test('grass seeds lead spring and summer, in English and Italian, and their card does not say "if eaten"', () => {
    ['guides/alpine-plants-for-dogs.html', 'it/guides/alpine-plants-for-dogs.html'].forEach(file => {
      const html = read(file);
      const summer = html.match(/<div class="apg-season-panel" id="season-summer"[\s\S]*?<\/aside>/)[0];
      expect(summer.indexOf('wall-barley.jpg')).toBeLessThan(summer.indexOf('monkshood.jpg'));
      expect(html.match(/<div class="apg-season-panel" id="season-spring"[\s\S]*?<\/aside>/)[0]).toContain('wall-barley.jpg');
    });
    expect(read('guides/alpine-plants-for-dogs.html')).toContain('See a vet the same day. Don’t dig one out');
    expect(read('it/guides/alpine-plants-for-dogs.html')).toContain('<h4>Forasacchi</h4>');
    const awns = data.plants.find(plant => plant.id === 'wall-barley');
    const card = guide.plantCard(awns);
    expect(card).toContain('Lodged in the body: see a vet');
    expect(card).not.toContain('If eaten:');
    expect(card).toContain('Avoid touching it too');
    expect(guide.matches(awns, { query:'forasacchi', safety:'', season:'', habitat:'' })).toBe(true);
    const italian = require('./data/alpine-plants-it.json');
    expect(guide.localizePlant(awns, italian).commonName).toBe('Forasacchi');
    expect(guide.localizePlant(awns, italian).severityLabel).toBe('Se si conficca: dal veterinario');
  });

  test('every season card uses a catalogue plant and photo, and the emergency card comes before the filters', () => {
    const ids = new Set(data.plants.map(plant => plant.id));
    ['guides/alpine-plants-for-dogs.html', 'it/guides/alpine-plants-for-dogs.html'].forEach(file => {
      const html = read(file);
      const photos = [...html.matchAll(/class="apg-season-card">(?:<span class="apg-season-flag">[^<]*<\/span>)?<img src="[^"]*alpine-plants\/([a-z-]+)\.jpg"/g)].map(m => m[1]);
      expect(photos).toHaveLength(24);
      photos.forEach(id => expect(ids.has(id)).toBe(true));
      const order = ['id="plant-seasons"', 'id="plant-emergency"', 'id="plantFindHeading"'].map(marker => html.indexOf(marker));
      expect([...order].sort((a, b) => a - b)).toEqual(order);
    });
    expect(guide.stateFromUrl({ search:'?safety=dangerous' }).safety).toBe('dangerous');
  });

  test('cards open photographs in a dismissible modal lightbox', () => {
    const css = read('alpine-plants-guide.css');
    const script = read('alpine-plants-guide.js');
    expect(css).toContain('.apg-card{position:relative;display:grid;grid-template-columns:minmax(0,1fr)');
    expect(css).toContain('.apg-photo-expand{position:absolute');
    expect(css).toContain('.apg-lightbox::backdrop');
    expect(css).toContain('.apg-lightbox__image{display:block;max-width:calc(92vw - 20px)');
    expect(script).toContain("document.createElement('dialog')");
    expect(script).toContain('lightbox.showModal()');
    expect(script).toContain("!event.target.closest('.apg-lightbox__image, .apg-lightbox__close')");
    expect(script).toContain("lightbox.querySelector('.apg-lightbox__close').addEventListener('click', closeLightbox)");
    expect(css).not.toContain('.apg-detail');
    expect(css).toContain('.apg-card-label--dangerous');
    expect(css).not.toContain('.apg-card-status{');
  });
});
