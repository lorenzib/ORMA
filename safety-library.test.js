const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, 'safety-guide.html'), 'utf8');

describe('Safety library', () => {
  beforeEach(() => {
    document.documentElement.innerHTML = html;
  });

  test('uses the approved guide-first structure with photo-led links', () => {
    expect(document.querySelector('h1').textContent).toBe('Dog safety');
    expect(document.querySelectorAll('.sg-category .sg-guide-card')).toHaveLength(12);
    expect(document.querySelectorAll('.sg-category .sg-guide-card img')).toHaveLength(12);
    expect([...document.querySelectorAll('.sg-guide-card')].every(card => card.getAttribute('href'))).toBe(true);
    expect(document.querySelectorAll('.sg-category')).toHaveLength(3);
    // Owner's pick D (8 Dec 2026): each group is one row of four photo
    // tiles across the laptop, two per row on smaller screens.
    expect(html).toMatch(/\.sg-col\{max-width:1240px;\}/);
    expect(document.querySelector('.sg-col').closest('main')).not.toBeNull();
    expect(html).toMatch(/\.sg-guide-list\{[^}]*grid-template-columns:repeat\(4,minmax\(0,1fr\)\)/s);
    expect(html).toMatch(/@media\(max-width:1100px\)\{\s*\.sg-guide-list\{grid-template-columns:repeat\(2,minmax\(0,1fr\)\);\}/);
    document.querySelectorAll('.sg-category').forEach(group => {
      expect(group.querySelectorAll('.sg-guide-card')).toHaveLength(4);
    });
  });

  test('lists each guide as a white tappable tile: a photo, a title and one line', () => {
    // White only for what you tap: the guide tiles, the 112 button and the quiz.
    expect(html).toMatch(/\.sg-guide-title\{[^}]*font:700 17px\/1\.25/s);
    expect(html).toMatch(/\.sg-guide-card\{[^}]*border-radius:15px;[^}]*background:var\(--card\)/s);
    expect(html).not.toMatch(/\.sg-guide-card\{[^}]*box-shadow/s);
    expect(html).not.toContain('.sg-panel{');
    expect(document.querySelector('.sg-panel')).toBeNull();
    // No small category label or arrow repeating what the title already says.
    expect(document.querySelectorAll('.sg-guide-card .cat')).toHaveLength(0);
    expect(document.querySelectorAll('.sg-guide-arrow')).toHaveLength(0);
  });

  test('opens on a plain title, one short line and a tappable 112 button', () => {
    const hero = document.querySelector('.sg-hero');
    expect(hero.classList.contains('section-page-head')).toBe(true);
    // No photo header: the owner turned it down for this page.
    expect(hero.querySelector('img')).toBeNull();
    expect(html).not.toContain('safety-guide-system.css');
    expect(document.querySelector('.sg-hero-copy').textContent).toBe('Short guides for safe mountain days with your dog.');
    const sos = hero.querySelector('a.sg-sos');
    expect(sos.getAttribute('href')).toBe('tel:112');
    expect(sos.textContent.replace(/\s+/g, ' ').trim()).toBe('In an emergency, call 112');
    expect(html).toMatch(/\.sg-sos\{[^}]*background:var\(--card\)/s);
    expect(html).toMatch(/\.sg-hero-copy\{[^}]*width:100%;[^}]*max-width:none/s);
    expect(html).not.toContain('ORMA mountain guidance');
    expect(html).not.toMatch(/\.sg-hero h1\{[^}]*font-size:/s);
  });

  test('does not show the dog-profile promotion or a divider above the disclaimer', () => {
    expect(document.body.classList.contains('safety-library-page')).toBe(true);
    expect(html).not.toContain('Find a trail that fits your dog');
    expect(html).not.toContain('Your next walk');
    expect(html).toMatch(/\.safety-library-page \.hp-prefooter\{[^}]*display:none!important/s);
    expect(html).not.toMatch(/\.sg-disclaimer\{[^}]*border-top:/s);
    expect(html).toMatch(/\.sg-disclaimer\{[^}]*font-size:13px/s);
  });

  test('follows the guides with the five rules in a dark summary box, 112 and the quiz', () => {
    const overview = document.querySelector('.sg-side');
    // Guides first; the rules, the full 112 note and the quiz come after
    // them (112 is also a button under the title).
    expect(overview.previousElementSibling.classList.contains('sg-layout')).toBe(true);
    expect(overview.querySelector('#openReadinessQuiz')).not.toBeNull();
    expect(document.querySelectorAll('.sg-rules li')).toHaveLength(5);
    expect(document.querySelector('#rulesHeading').textContent).toBe('Before every walk');
    expect(html).toMatch(/\.sg-rules\{[^}]*background:#26402F/s);
    expect(document.querySelector('.sg-rules li').textContent).toBe('Check conditions. Forecast, trail status and heat exposure.');
    expect(document.body.textContent).not.toMatch(/Every mountain day/i);
    expect(document.querySelector('.sg-emergency').textContent).toContain('European emergency');
    expect(document.querySelector('.sg-emergency').textContent).toContain('Veterinary ambulance');
    expect(document.querySelector('.sg-emergency a').getAttribute('href')).toBe('tel:112');
    // 112 is the one coloured thing in the overview.
    expect(html).toMatch(/\.sg-emergency-call strong\{[^}]*color:var\(--safety-stop\)/s);
    expect(html).not.toContain('background:var(--emergency-bg)');
    expect(html).not.toMatch(/\.sg-rules\{[^}]*background:var\(--success\)/s);
    expect(html).toMatch(/\.sg-rules li\{[^}]*font-size:16px;[^}]*line-height:1\.5/s);
  });

  test('uses the same content canvas as Collections', () => {
    expect(document.querySelector('.sg-hero').classList.contains('content-canvas')).toBe(true);
    expect(document.querySelector('.sg-wrap').classList.contains('content-canvas')).toBe(true);
    expect(html).not.toContain('max-width:1520px');
    expect(html).not.toContain('clamp(20px,3vw,36px)');
  });

  test('offers the five-question readiness questionnaire from a card in the page', () => {
    const opener = document.querySelector('#openReadinessQuiz');
    expect(opener.classList.contains('sg-readiness-fab')).toBe(true);
    expect(opener.closest('main')).not.toBeNull();
    expect(opener.textContent).toMatch(/Paws ready\?/i);
    const icon = opener.querySelector('.sg-readiness-fab-icon img');
    expect(icon).not.toBeNull();
    expect(icon.getAttribute('src')).toBe('images/editorial/safety-library/inquisitive-dog-quiz-v1.png');
    expect(icon.getAttribute('alt')).toBe('');
    expect(html).toMatch(/\.sg-readiness-fab\{[^}]*background:var\(--card\)/s);
    expect(html).toMatch(/\.sg-readiness-fab-icon\{[^}]*border-radius:50%/s);
    expect(html).toMatch(/\.sg-readiness-fab-icon img\{[^}]*width:100%;[^}]*height:100%;[^}]*border-radius:50%;[^}]*object-fit:cover/s);
    expect(html).not.toMatch(/\.sg-readiness-fab\{[^}]*position:fixed/s);
    expect(html).toMatch(/\.sg-readiness-fab\{[^}]*width:100%;[^}]*border-radius:15px/s);
    expect(document.querySelectorAll('#readinessQuiz .sg-question')).toHaveLength(5);
    expect(document.querySelector('#readinessQuizResult').getAttribute('aria-live')).toBe('polite');
    expect(html).toContain("dialog.showModal()");
    expect(html).toContain('recommendationByQuestion');
    expect(html).toContain("form.addEventListener('change'");
  });

  test('uses the original photographic safety-library imagery with a coherent UI treatment', () => {
    const guideImages = [...document.querySelectorAll('.sg-category .sg-guide-card img')];
    const sources = guideImages.map(image => image.getAttribute('src'));
    expect(sources).toEqual(expect.arrayContaining([
      'images/editorial/safety-library/altitude-with-your-dog-v1.jpg',
      'images/editorial/safety-library/breed-group-considerations-dogs-v3.jpg',
      'images/editorial/safety-library/dogs-on-cable-cars-v6.jpg',
      'images/editorial/safety-library/heat-hydration-stream-dog-v1.jpg',
      'images/editorial/safety-library/dog-hydration-lake-unbranded-v1.jpg',
      'images/editorial/safety-library/paw-protection-forest-dog-v4.jpg',
      'images/editorial/safety-library/flowers-plants-dogs.jpg',
      'images/editorial/safety-library/livestock-guardian-dogs-v1.jpg',
      'images/editorial/safety-library/dogs-at-rifugi.jpg'
    ]));
    expect(guideImages.every(image => image.getAttribute('alt').trim().length > 0)).toBe(true);
    expect(guideImages.every(image => image.hasAttribute('width') && image.hasAttribute('height'))).toBe(true);
    expect(guideImages.every(image => image.getAttribute('decoding') === 'async')).toBe(true);
    expect(guideImages.every(image => !image.hasAttribute('loading'))).toBe(true);
    const pawImage = document.querySelector('a[href="guides/paw-protection.html"] img');
    expect(pawImage.classList.contains('sg-guide-image-paw')).toBe(true);
    expect(pawImage.getAttribute('alt')).toMatch(/dog.*off-lead.*forest trail/i);
    expect(html).toMatch(/\.sg-guide-card img\{[^}]*aspect-ratio:4\/3;[^}]*object-fit:cover/s);
    expect(html).not.toMatch(/\.sg-guide-card img\{[^}]*filter:/s);
    expect(html).toContain('.sg-guide-card img.sg-guide-image-paw{object-position:center 72%;}');
    expect(document.body.textContent).toContain('Alpine plants and your dog');
  });

  test('puts this season\'s three guides in a band above the groups, picked from the month', () => {
    const bands = [...document.querySelectorAll('.sg-season[data-months]')];
    // Owner's pick S1 (8 Dec 2026): one band at a time, switched by the date.
    expect(bands.map(band => band.dataset.months)).toEqual(['12,1,2,3', '4,5,6', '7,8', '9,10,11']);
    const months = bands.flatMap(band => band.dataset.months.split(',').map(Number)).sort((a, b) => a - b);
    expect(months).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    bands.forEach(band => {
      expect(band.hidden).toBe(true);
      expect(band.querySelectorAll('.sg-guide-card')).toHaveLength(3);
      band.querySelectorAll('.sg-guide-card img').forEach(img => expect(img.getAttribute('loading')).toBe('lazy'));
      band.querySelectorAll('.sg-guide-card').forEach(card => {
        expect(document.querySelector(`.sg-category a[href="${card.getAttribute('href')}"]`)).not.toBeNull();
      });
    });
    expect(bands[0].querySelector('.sg-guide-card').getAttribute('href')).toBe('guides/winter-walks-with-your-dog.html');
    expect(bands[2].querySelector('.sg-guide-card').getAttribute('href')).toBe('guides/heat-overheating.html');
    expect(bands[0].nextElementSibling.nextElementSibling.nextElementSibling.nextElementSibling.tagName).toBe('SCRIPT');

    const script = [...document.querySelectorAll('script')].find(item => item.textContent.includes('.sg-season[data-months]'));
    const RealDate = Date;
    global.Date = class extends RealDate { constructor(){ super(2026, 11, 8); } };
    try { window.eval(script.textContent); } finally { global.Date = RealDate; }
    expect(bands.map(band => band.hidden)).toEqual([false, true, true, true]);
  });

  test('shows a tailored recommendation as soon as all five answers are complete', () => {
    const script = [...document.querySelectorAll('script')]
      .find(item => item.textContent.includes("const openButton = document.getElementById('openReadinessQuiz')"));
    const dialog = document.querySelector('#readinessQuiz');
    dialog.showModal = jest.fn();
    dialog.close = jest.fn();
    const scrollIntoView = jest.fn();
    document.querySelector('#readinessQuizResult').scrollIntoView = scrollIntoView;
    window.eval(script.textContent);

    ['yes','no','yes','yes','no'].forEach((answer, index) => {
      const input = document.querySelector(`input[name="q${index + 1}"][value="${answer}"]`);
      input.checked = true;
      input.dispatchEvent(new Event('change', { bubbles:true }));
    });

    const result = document.querySelector('#readinessQuizResult');
    expect(result.hidden).toBe(false);
    expect(result.dataset.level).toBe('caution');
    expect(document.querySelector('#readinessResultTitle').textContent).toContain('Almost ready');
    expect(document.querySelector('#readinessResultSummary').textContent).toContain('3 of 5 checks');
    expect(document.querySelector('#readinessRecommendations').textContent).toContain('Carry enough water');
    expect(document.querySelector('#readinessRecommendations').textContent).toContain('Save the route');
    expect(scrollIntoView).toHaveBeenCalled();
  });
});
