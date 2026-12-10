const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, 'guides', 'heat-overheating.html'), 'utf8');

describe('Heat and hydration safety guide', () => {
  beforeEach(() => {
    document.documentElement.innerHTML = html;
    const script = [...document.querySelectorAll('script')]
      .find(item => item.textContent.includes("const checks = [...document.querySelectorAll('[data-heat-check]')];"));
    window.eval(script.textContent);
  });

  test('signs and cooling first, then the check with a side summary (owner 9 Dec)', () => {
    expect(document.querySelector('h1').textContent).toBe('Heat and your dog');
    expect(document.querySelector('main').id).toBe('mainContent');
    expect(Array.from(document.querySelectorAll('.water-card h2')).map(h => h.textContent)).toEqual([
      'Overheating? Stop and cool',
      'Is it cool enough today?',
    ]);
    expect(document.querySelector('.water-card--signs h3').textContent).toBe('How to cool your dog');
    expect(document.querySelectorAll('.water-card__icon svg')).toHaveLength(2);
    expect(document.querySelectorAll('[data-heat-check]')).toHaveLength(4);
    expect(document.querySelectorAll('.guide-quick.guide-quick--side li')).toHaveLength(3);
    expect(document.querySelector('.ht-note').textContent).toContain('turn back earlier');
    expect(html).not.toContain('wet the belly and paw pads');
    expect(html).not.toContain('not ice-cold');
  });

  test('keeps the wet-towel warning in the cooling steps', () => {
    const steps = [...document.querySelectorAll('.lv-steps b')].map(b => b.textContent);
    expect(steps).toEqual(['Shade', 'Wet them down', 'Vet']);
    expect(document.querySelector('.lv-steps').textContent).toContain('Never a wet towel on top');
  });

  test('makes the next-guide action prominent', () => {
    const nextGuide = document.querySelector('.safety-continue__next');
    expect(nextGuide.classList.contains('hs-next-cta')).toBe(false);
    expect(html).toContain('safety-guide-system.css?v=20261209-1');
    expect(nextGuide.getAttribute('href')).toBe('water-for-dogs-on-trail.html');
  });

  test('updates the pre-walk readiness result as checks are completed', () => {
    const checks = [...document.querySelectorAll('[data-heat-check]')];
    const status = document.getElementById('heatChecklistStatus');
    expect(status.textContent).toContain('0 of 4 ticked');
    checks.forEach(check => {
      check.checked = true;
      check.dispatchEvent(new Event('change', { bubbles:true }));
    });
    expect(status.dataset.state).toBe('ready');
    expect(status.textContent).toContain('Start slowly');
  });

  test('shows every sign and what to do without requiring a selection', () => {
    const rows = [...document.querySelectorAll('.ht-signs li')];
    expect(rows.map(row => row.querySelector('b').textContent)).toEqual([
      'Hard panting, slowing, seeking shade',
      'Weak, wobbly, odd gums or collapse',
    ]);
    expect(document.getElementById('heatResponse')).toBeNull();
    expect(rows[0].textContent).toContain('Stop.');
    expect(rows[1].textContent).toContain('Emergency: cool now and call a vet');
  });

  test('names the consulted veterinary and primary-research sources', () => {
    const sources = document.querySelector('.safety-sources');
    expect(sources.textContent).toContain('PDSA guidance on heatstroke in dogs');
    expect(sources.textContent).toContain('Carter et al. (2024)');
    expect(sources.textContent).toContain('Last reviewed 23 August 2026');
  });
});
