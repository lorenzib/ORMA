/** @jest-environment jsdom */

const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, 'guides', 'altitude-with-your-dog.html'), 'utf8');
describe('altitude health and safety guide', () => {
  beforeEach(() => {
    document.documentElement.innerHTML = html;
  });

  test('leads with health-first framing and the library image behind the header', () => {
    expect(document.querySelector('h1').textContent).toBe('Your dog at altitude');
    expect(document.querySelector('.safety-photo-header .section-page-subtitle').textContent).toMatch(/ask your vet first/i);
    const hero = document.querySelector('.alt-hero.safety-photo-header .safety-photo-header__image');
    expect(hero.getAttribute('src')).toBe('../images/editorial/safety-library/altitude-with-your-dog-v1.jpg');
    expect(hero.getAttribute('alt')).toBe('');
    expect(hero.getAttribute('width')).toBe('1200');
    expect(hero.getAttribute('height')).toBe('800');
    expect(document.querySelector('.guide-read').textContent).toBe('1 min read');
    expect(document.querySelector('.guide-read').textContent).not.toMatch(/reviewed/i);
    expect(document.querySelector('.alt-jump')).toBeNull();
  });

  test('opens with the vet check and first day, then when to turn back (owner 10 Dec)', () => {
    expect(document.querySelector('.alt-shell > .winter-layout')).not.toBeNull();
    expect(Array.from(document.querySelectorAll('.water-card h2')).map(h => h.textContent)).toEqual([
      'Ask your vet first',
      'Turn back at the first sign',
    ]);
    expect(document.querySelectorAll('.water-card__icon svg')).toHaveLength(2);
    const signs = [...document.querySelectorAll('.alt-signs li b')].map(b => b.textContent);
    expect(signs).toEqual(['New cough, odd breathing or low energy', 'Not settling after rest']);
    expect(document.querySelector('.water-card--signs .alt-med').textContent).toMatch(/Never give human altitude or pain medication/);
    expect(document.querySelector('script[src*="altitude-guide.js"]')).toBeNull();
  });

  test('keeps the vet flags and an easy first day', () => {
    const page = document.querySelector('main').textContent;
    expect(page).toMatch(/heart or lung disease/i);
    expect(page).toMatch(/coughs/i);
    expect(page).toMatch(/Puppies, seniors and flat-faced dogs/i);
    expect(page).toMatch(/Skip the big route/i);
    expect(document.getElementById('altPlanTitle').textContent).toBe('Keep the first day easy');
    expect([...document.querySelectorAll('.alt-steps b')].map(b => b.textContent)).toEqual(['Learn their normal', 'Short route', 'Settle in first']);
    expect(document.querySelectorAll('.guide-quick.guide-quick--side li')).toHaveLength(3);
    expect(document.querySelector('.guide-quick').textContent).toMatch(/Ask your vet first/i);
  });

  test('links supporting references and related safety guides', () => {
    const sources = document.querySelector('.safety-sources');
    expect(sources.open).toBe(false);
    expect(sources.textContent).toMatch(/PetMD and Platt Park Veterinary Hospital/i);
    expect(sources.textContent).toMatch(/published research on hypoxia and pulmonary pressure/i);
    expect(sources.textContent).toMatch(/general information, not a diagnosis/i);
    expect(sources.querySelector('summary').textContent).toMatch(/Last reviewed 23 August 2026/i);
    expect(Array.from(document.querySelectorAll('.safety-continue a')).map(link => link.getAttribute('href'))).toEqual([
      'dogs-at-rifugi.html',
      'breed-group-caveats.html',
    ]);
  });
});
