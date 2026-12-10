const fs = require('fs');
const path = require('path');

const GUIDE_FILES = [
  'breed-group-caveats.html',
];

function read(name) {
  return fs.readFileSync(path.join(__dirname, 'guides', name), 'utf8');
}

describe('scan-first safety guide layouts', () => {
  test.each(GUIDE_FILES)('%s presents its key guidance as cards', name => {
    const html = read(name);
    document.body.innerHTML = html;

    expect(html).toContain('guide-scan-cards.css?v=20260825-1');
    expect(document.querySelector('.scan-intro,.breed-check-experience')).not.toBeNull();
    expect(document.querySelectorAll('.scan-card').length).toBeGreaterThanOrEqual(3);
    expect(document.querySelector('.safety-sources')).not.toBeNull();
    expect(document.body.textContent).toContain('Last reviewed 25 August 2026');
  });

  test('rifugio guide: call first, then the three spaces; side summary (owner 10 Dec)', () => {
    const html = read('dogs-at-rifugi.html');
    document.body.innerHTML = html;
    expect(Array.from(document.querySelectorAll('.water-card h2')).map(h => h.textContent)).toEqual([
      'Call the hut first',
      'Terrace, inside, overnight',
    ]);
    expect(document.querySelectorAll('.water-card__icon svg')).toHaveLength(2);
    expect(document.querySelector('.rifugio-day').textContent).toMatch(/plan B/);
    expect(Array.from(document.querySelectorAll('.rifugio-spaces b')).map(b => b.textContent)).toEqual(['Terrace', 'Inside', 'Overnight']);
    expect(document.querySelector('.rifugio-until').textContent).toMatch(/Until they say yes/);
    expect(document.querySelector('.guide-quick.guide-quick--side')).not.toBeNull();
    expect(document.querySelectorAll('.guide-quick li')).toHaveLength(3);
    expect(document.querySelector('a[href="dogs-on-cable-cars.html"]')).not.toBeNull();
    expect(document.querySelector('h1').textContent).toBe('Dogs at rifugi');
    expect(document.title).toBe('Dogs at rifugi: taking your dog to a mountain hut | ORMA');
    expect(document.body.textContent).toContain('Last reviewed 25 August 2026');
  });

  test('guardian-dog guidance: three short cards by importance and a side summary (owner 9 Dec)', () => {
    const html = read('livestock-guard-dogs.html');
    document.body.innerHTML = html;
    expect(document.querySelector('h1').textContent).toBe('Livestock guardian dogs');
    expect(document.title).toBe('Livestock guardian dogs: meeting one with your dog | ORMA');
    expect(html).toContain('guide-scan-cards.css?v=20260825-1');
    expect(document.querySelector('.guide-quick.guide-quick--side')).not.toBeNull();
    expect(document.querySelectorAll('.guide-quick li')).toHaveLength(3);
    expect(document.querySelector('.safety-sources')).not.toBeNull();
    expect(document.body.textContent).toContain('Last reviewed 5 November 2026');
    expect(Array.from(document.querySelectorAll('.water-card h2')).map(h => h.textContent)).toEqual([
      'See a flock? Lead on, go wide',
      'Stop, then back away',
      'Good to know',
    ]);
    expect(document.querySelectorAll('.water-card__icon svg')).toHaveLength(3);
    expect(Array.from(document.querySelectorAll('.lv-steps > li b')).map(b => b.textContent)).toEqual(['Stop', 'Don’t stare', 'Back away']);
    expect(document.querySelector('.lv-fight strong').textContent).toBe('If it attacks your dog, let go of the lead.');
    expect(document.querySelector('details')).toBe(document.querySelector('.safety-sources'));
    const sign = document.querySelector('.water-card .guardian-sign');
    expect(sign.querySelector('img').getAttribute('src')).toBe('../images/editorial/safety-library/livestock-guardian-dog-sign-v1.jpg');
    expect(sign.querySelector('img').getAttribute('alt')).toMatch(/guardian dog/);
    expect(sign.querySelector('figcaption').textContent).toBe('A sign like this means guardian dogs work here.');
    const italian = fs.readFileSync(path.join(__dirname, 'it', 'guides', 'livestock-guard-dogs.html'), 'utf8');
    expect(italian).toContain('src="../../images/editorial/safety-library/livestock-guardian-dog-sign-v1.jpg"');
    expect(italian).toContain('guide-quick guide-quick--side');
    expect(fs.existsSync(path.join(__dirname, 'images', 'editorial', 'safety-library', 'livestock-guardian-dog-sign-v1.jpg'))).toBe(true);
    expect(html).toContain('Maremmano-Abruzzese');
    expect(html).toContain('French national guidance says to let go of the lead');
    expect(html).not.toContain('guardian-section');
    expect(html).not.toContain('guardian-stage');
    expect(html).not.toContain('scan-grid');
  });;
});
