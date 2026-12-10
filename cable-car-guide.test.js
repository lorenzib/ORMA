/** @jest-environment jsdom */

const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, 'guides', 'dogs-on-cable-cars.html'), 'utf8');
const italian = fs.readFileSync(path.join(__dirname, 'it', 'guides', 'dogs-on-cable-cars.html'), 'utf8');

describe('cable-car guide: three short cards by importance (owner 9 Dec)', () => {
  beforeEach(() => {
    document.documentElement.innerHTML = html;
  });

  test('decision first, then getting ready, then chairlifts', () => {
    expect(Array.from(document.querySelectorAll('.water-card h2')).map(h => h.textContent)).toEqual([
      'Is today a gondola day?',
      'Get ready at home',
      'Open chairlifts are different',
    ]);
    expect(document.querySelectorAll('.water-card__icon svg')).toHaveLength(3);
    expect(Array.from(document.querySelectorAll('.cc-fit b')).map(b => b.textContent)).toEqual(['Go', 'Plan carefully', 'Take another route']);
    expect(document.querySelector('.cc-never strong').textContent).toBe('Never force a frightened dog into the cabin.');
    expect(Array.from(document.querySelectorAll('.lv-steps b')).map(b => b.textContent)).toEqual(['Muzzle = treats', 'Visit first', 'Easiest ride']);
  });

  test('keeps the #chairlifts anchor that trail pages link to, and the side summary', () => {
    expect(document.getElementById('chairlifts').querySelector('h2').textContent).toBe('Open chairlifts are different');
    expect(document.getElementById('chairlifts').textContent).toContain('8 kg or less');
    expect(document.querySelectorAll('.guide-quick.guide-quick--side li')).toHaveLength(3);
    expect(document.querySelector('.cg-shell .winter-layout')).not.toBeNull();
    expect(italian).toContain('id="chairlifts"');
    expect(italian).toContain('guide-quick guide-quick--side');
    expect(italian).toContain('Oggi è una giornata da cabinovia?');
  });
});
