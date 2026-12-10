/**
 * @jest-environment jsdom
 */
// A recorded caution can hold its own "; " (Troi da la Tambres, 10 Dec 2026):
// the Italian page showed "About 590 m each way on asphalt lanes" in English
// because the engine's list was split at every "; ".
const decision = require('./recommendation-decision.js');

test('a caution with its own semicolon is translated whole', () => {
  const table = {
    'About 590 m each way on asphalt lanes; the Streda Cuca carries the bus: short lead there': 'Circa 590 m per tratta su stradine asfaltate; sulla Streda Cuca passa l’autobus: guinzaglio corto',
    'Farmed meadows line the path': 'Prati coltivati lungo il sentiero',
  };
  window.DoloPawsI18n = { lang: 'it', trailText: text => table[text] || text };
  const item = { code: 'trail.surface-hazards.present.many', message: 'x',
    vars: { hazards: 'About 590 m each way on asphalt lanes; the Streda Cuca carries the bus: short lead there; Farmed meadows line the path; Something new' } };
  const seen = [];
  decision.translatedMessage(item, (key, vars) => { seen.push(vars.hazards); return key; });
  expect(seen[0]).toBe('Circa 590 m per tratta su stradine asfaltate; sulla Streda Cuca passa l’autobus: guinzaglio corto; Prati coltivati lungo il sentiero; Something new');
  delete window.DoloPawsI18n;
});
