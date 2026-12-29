// Lead code per walk. A code is only as wide as the rule; 'none' = no rule beyond "keep control of your dog".
// Codes only: this file must not read data/trail-lead-lines.json, which can hold conflict marks while a train merges (28 Dec 2026).
'use strict';
module.exports = {
  'swiss-horbuelpass-from-suftene': { leadRule: 'schupfenfluh-wildlife-area-1-december-30-june' },
  'swiss-wanigrat-from-matt-schwandital': { leadRule: 'woods-edge-glarus-law-schwandital-rest-zone' },
  'swiss-lochegg-from-matt-schwandital': { leadRule: 'woods-edge-glarus-law-schwandital-rest-zone' },
  'swiss-obstock-from-filzbach': { leadRule: 'woods-along-their-edge-all-year-glarus-law' },
  'swiss-marchtliplanggen-from-nuen': { leadRule: 'woods-along-their-edge-all-year-glarus-law' },
  'swiss-jetzloch-from-nuen': { leadRule: 'woods-along-their-edge-all-year-glarus-law' },
  'swiss-chaibenloch-from-eschen': { leadRule: 'woods-along-their-edge-all-year-glarus-law' },
  'swiss-steinboden-from-schwandi': { leadRule: 'glarus-woods-and-federal-reserve' },
  'swiss-unteres-bortli-from-kies': { leadRule: 'glarus-woods-and-federal-reserve' },
  'swiss-guggershorn-from-riffenmatt': { leadRule: 'any-pasture-where-animals-are-grazing-bern-law' },
  'swiss-pufel-from-wilerallmi': { leadRule: 'justistal-reserve-grazed-pasture-all-year-bern-law' },
  'swiss-obstaldenegg-from-hasle': { leadRule: 'along-forest-from-1-april-31-july-lucerne-law' },
  'swiss-hasli-from-rickenbach': { leadRule: 'public-paths-mythen-reserve-schwyz-federal-law' },
  'swiss-safierberg-from-turrahus': { leadRule: 'none' },
};
