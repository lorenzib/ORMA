/** @jest-environment jsdom */

const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, 'guides', 'paw-protection.html'), 'utf8');
const script = fs.readFileSync(path.join(__dirname, 'paw-protection-guide.js'), 'utf8');

describe('paw protection question-led guide', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.innerHTML = html;
    window.history.replaceState({}, '', '/');
  });

  test('leads with the selected question-led concept and Safety Library return CTA', () => {
    expect(document.querySelector('h1').textContent.trim()).toBe('Paw protection for mountain trails');
    expect(document.title).toBe('Paw protection for mountain trails | ORMA');
    expect(document.querySelector('.section-page-subtitle').textContent).toMatch(/main surface/i);
    const returnLink = document.querySelector('.safety-back-link');
    expect(returnLink.getAttribute('href')).toBe('../safety-guide.html');
    expect(returnLink.textContent.trim()).toBe('← Dog safety');
    expect(document.querySelector('.safety-topic').textContent.trim()).toBe('Dog safety / Terrain & paws');
  });

  test('uses the Safety Library card image behind the compact page header', () => {
    const image = document.querySelector('.paw2-hero.safety-photo-header .safety-photo-header__image');
    expect(image.getAttribute('src')).toContain('safety-library/paw-protection-forest-dog-v4.jpg');
    expect(image.getAttribute('alt')).toBe('');
    expect(html).not.toContain('class="paw2-hero-image"');
    // The section is named by the page and the lit Dog safety link, not
    // beside the logo (top bar, owner 5 Dec).
    expect(document.querySelector('.topnav-page')).toBeNull();
  });

  test('shows every surface, the paw check and boots advice as open cards (owner 8 Dec: visible, short)', () => {
    const surfaces = document.querySelectorAll('.paw-surfaces > .water-card');
    expect(Array.from(surfaces).map(card => card.id)).toEqual(['hot-ground', 'sharp-rock', 'snow-grit']);
    surfaces.forEach(card => {
      expect(card.querySelector('.water-card__icon svg')).not.toBeNull();
      expect(card.querySelector('.paw-stop').textContent).toMatch(/^Stop if/);
    });
    expect(document.getElementById('sharp-rock').textContent).toMatch(/shorten the distance/i);
    expect(document.querySelectorAll('#paw-check .paw-check li')).toHaveLength(6);
    expect(document.getElementById('boots').textContent).toMatch(/Practise at home first/);
    expect(document.querySelectorAll('[role="tab"], .paw2-detail')).toHaveLength(0);
    expect(document.querySelectorAll('main details:not(.safety-sources)')).toHaveLength(0);
    const quick = document.querySelector('.guide-quick--side');
    expect(quick.querySelector('.guide-quick__icon svg')).not.toBeNull();
    expect(quick.querySelectorAll('li')).toHaveLength(3);
    expect(html).not.toContain('help, and');
    expect(html).not.toContain('protect, and');
  });

  test('keeps urgent medical thresholds, references and end actions', () => {
    const firstAid = document.getElementById('first-aid').textContent;
    expect(firstAid).toMatch(/10 to 15 minutes of steady pressure/i);
    expect(firstAid).toMatch(/deep or gaping wound/i);
    expect(firstAid).toMatch(/deeply embedded object/i);
    expect(firstAid).toMatch(/cannot stand or walk/i);
    const sources = document.querySelector('.safety-sources');
    expect(sources.tagName).toBe('DETAILS');
    expect(sources.open).toBe(false);
    expect(sources.textContent).toMatch(/VCA Animal Hospitals/i);
    expect(document.querySelector('#call-vet a')).toBeNull();
    expect(document.querySelector('#call-vet .paw2-first-aid-icon')).toBeNull();
    const firstAidAlert = document.getElementById('call-vet');
    expect(firstAidAlert.classList.contains('paw-aid')).toBe(true);
    expect(firstAidAlert.textContent).toMatch(/see a vet urgently/i);
    expect(firstAidAlert.textContent).toMatch(/cannot stand or walk/i);
    expect(html).not.toContain('text-align:right');
    const recommendations = document.querySelectorAll('.safety-continue a');
    expect(recommendations).toHaveLength(2);
    expect(Array.from(recommendations).map(link => link.getAttribute('href'))).toEqual([
      'water-for-dogs-on-trail.html',
      'winter-walks-with-your-dog.html'
    ]);
    expect(document.querySelector('.safety-sources__heading span').textContent.trim()).toBe('Last reviewed 19 August 2026');
    expect(document.querySelector('.safety-continue__cta')).toBeNull();
    expect(html).not.toContain('src="../breeds-data.js');
    expect(html).not.toContain('src="../firebase-init.js');
    expect(html).toContain('@media(max-width:560px)');
  });
});
