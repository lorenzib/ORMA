const icons = require('./orma-icons.js');
const fs = require('fs');
const path = require('path');

describe('ORMA icon set', () => {
  // 24 from the approved sheet, plus the smiling dog of the thank-you
  // screens (owner's pick on 4 December).
  test('has the approved 25 print icons and 28 line icons', () => {
    expect(icons.printNames).toHaveLength(25);
    expect(icons.printNames).toContain('dog-happy');
    expect(icons.lineNames).toHaveLength(28);
    expect(icons.printNames).toEqual(expect.arrayContaining(['dog', 'paws', 'heat', 'water', 'shade', 'lead', 'drops', 'wildlife', 'breed-and-build']));
  });

  test.each(icons.printNames)('print icon %s is a decorative svg', name => {
    const svg = icons.print(name);
    expect(svg).toMatch(/^<svg class="orma-icon orma-icon--print"/);
    expect(svg).toContain('aria-hidden="true"');
    expect(svg).toMatch(/<\/svg>$/);
  });

  test('line icons take the text colour', () => {
    icons.lineNames.forEach(name => expect(icons.line(name)).toContain('stroke="currentColor"'));
  });

  test('a verdict mark is drawn only for good, care and stop', () => {
    expect(icons.print('heat', { mark: 'stop' })).toContain('#9C3A25');
    expect(icons.print('shade', { mark: 'good' })).toContain('#2C5C34');
    expect(icons.print('heat', { mark: 'nope' })).toBe(icons.print('heat'));
  });

  test('unknown names give nothing rather than a broken icon', () => {
    expect(icons.print('unicorn')).toBe('');
    expect(icons.line('unicorn')).toBe('');
  });

  test('markup placeholders are filled once', () => {
    document.body.innerHTML = '<span data-orma-icon="print:dog"></span><span data-orma-icon="line:search"></span>';
    icons.upgrade(document);
    const spans = document.querySelectorAll('[data-orma-icon]');
    expect(spans[0].querySelector('svg.orma-icon--print')).not.toBeNull();
    expect(spans[1].querySelector('svg.orma-icon--line')).not.toBeNull();
    expect(spans[0].getAttribute('aria-hidden')).toBe('true');
  });

  test('pages that had emoji for icons no longer do', () => {
    const emoji = /[\u{1F300}-\u{1FAFF}\u{2B50}\u{2600}\u{2699}]/u;
    ['account.html', 'index.html', 'profile.html'].forEach(file => {
      expect(fs.readFileSync(path.join(__dirname, file), 'utf8')).not.toMatch(emoji);
    });
    expect(fs.readFileSync(path.join(__dirname, 'account.js'), 'utf8')).not.toMatch(emoji);
  });
});
