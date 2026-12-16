// Dog rules for the Lombard pre-Alps OSM/CAI batches (coast + pre-Alps lane). Parks first, then the communes the
// line crosses; a walk with neither gets the national rule. Sources read 10 Dec 2026 (shared notes
// coast-prealps/lombardy-park-dog-rules.md).
'use strict';

const NATIONAL_LINK = { label: 'Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)', url: 'https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315' };
const NATIONAL_EN = 'a lead of at most 1.5 m in public places and a muzzle carried';
const NATIONAL_IT = 'guinzaglio di al massimo 1,5 m nei luoghi pubblici e museruola al seguito';

// EUAP or OSM park names → rule. `match` is tested against the protected-area names the line crosses.
const PARKS = [
  { match: /Monte Barro/i, name: 'Parco naturale del Monte Barro', nameIt: 'Parco naturale del Monte Barro',
    source: 'Parco naturale del Monte Barro, PTC (D.C.R. VII/992 of 6 April 2004) art. 7 III b, in the whole parco naturale: no dogs “se non al guinzaglio”',
    link: { label: 'Parco Monte Barro: PTC del Parco naturale 2004 (art. 7: dogs on a lead)', url: 'https://www.parcobarro.lombardia.it/wp-content/uploads/2021/07/PTCPN2004.pdf' } },
  { match: /Colli di Bergamo/i, name: 'Parco dei Colli di Bergamo', nameIt: 'Parco dei Colli di Bergamo',
    source: 'Parco dei Colli di Bergamo, NTA (d.G.R. XI/7067 of 2022) art. 21 c. 1 g: no dogs off the lead in the Parco Naturale; footpath regulation (2025) art. 2 c. 3 f: “sulla rete ciclo-pedonale è fatto obbligo di tenere i cani al guinzaglio”',
    link: { label: 'Parco dei Colli di Bergamo: regolamento della rete ciclo-pedonale (art. 2: dogs on a lead)', url: 'https://www.parcocollibergamo.it/File/Documenti/199/regolamento_ciclopedonale.pdf' } },
  { match: /Spina Verde/i, name: 'Parco regionale Spina Verde', nameIt: 'Parco regionale Spina Verde',
    source: 'Parco regionale Spina Verde, Regolamento (delib. 3/2007) art. 21 c. 3: “I cani devono essere condotti al guinzaglio o, in alternativa, indossare idonea museruola”',
    link: { label: 'Parco Spina Verde: Regolamento (art. 21: dogs on a lead or muzzled on the paths)', url: 'https://enteparco.spinaverde.it/spinaverde/zf/index.php/atti-generali/index/dettaglio-voce/atto/2/voce/24' } },
  { match: /Pineta di Appiano|Appiano Gentile/i, name: 'Parco Pineta di Appiano Gentile e Tradate', nameIt: 'Parco Pineta di Appiano Gentile e Tradate',
    source: 'Parco Pineta di Appiano Gentile e Tradate, Regolamento di fruizione sociale e ricreativa art. 12.1 e: “tenere i cani al guinzaglio”',
    link: { label: 'Parco Pineta: Regolamento di fruizione (art. 12: dogs on a lead)', url: 'https://www.ateinsubriaolona.it/norme-e-regolamenti/regolamento-della-fruizione/attachment/regolamento-di-fruizione-sociale-e-ricreativa-del-parco/' } },
  { match: /Martica|Chiusarella|Monte Campo dei Fiori/i, name: 'Parco del Campo dei Fiori nature reserves', nameIt: 'riserve naturali del Parco del Campo dei Fiori',
    source: 'Parco regionale Campo dei Fiori, PTC variant (D.G.R. X/5622 of 26 September 2016) art. 19.5 m and 20.4 t: in the Monte Campo dei Fiori and Martica–Chiusarella reserves no dogs “se non al guinzaglio”',
    link: { label: 'Parco Campo dei Fiori: PTC documents (transparency page)', url: 'https://parcocampodeifiori.it/campofiori/zf/index.php/trasparenza/index/index/categoria/193' } },
];

// Commune rules found online: name → { en, it, source, link }. Filled from the commune research.
const COMMUNES = require('./dogs-communes.json');

function parkOf(p) {
  const names = Object.values(p.protected || {}).map(v => v[0]).concat(p.parkNames || []);
  return PARKS.filter(k => names.some(n => k.match.test(n)));
}

function rule(p) {
  const parks = parkOf(p);
  const com = p.communes.map(c => [c, COMMUNES[c]]);
  const withRule = com.filter(([, r]) => r && r.lead).sort((a, b) => (a[1].villageOnly ? 1 : 0) - (b[1].villageOnly ? 1 : 0));
  const without = com.filter(([, r]) => !(r && r.lead)).map(([c]) => c);
  const sources = [], links = [];
  let en = '', it = '';
  if (parks.length) {
    const k = parks[0];
    const share = Object.values(p.protected || {}).filter(v => k.match.test(v[0])).map(v => v[1].split('/').map(Number)).map(([a, b]) => a / b);
    const whole = share.length && Math.max(...share) >= 0.99;
    en = `Keep your dog on a lead ${whole ? 'for the whole walk' : 'where the walk is in the park'}: the ${k.name} requires a lead, all year.`;
    it = `Tieni il cane al guinzaglio ${whole ? 'per tutto il percorso' : 'nel tratto dentro il parco'}: il ${k.nameIt} lo richiede, tutto l’anno.`;
    if (/^Parco Nazionale/.test(k.name)) { en = en.replace('the Parco', 'the Parco'); }
    for (const x of parks) { sources.push(x.source); links.push(x.link); }
  }
  for (const [c, r] of withRule) {
    if (!en) { en = `${r.en}`; it = `${r.it}`; }
    sources.push(`Comune di ${c}: ${r.source}`); if (r.link) links.push(r.link);
    if (r.villageOnly) links.push(NATIONAL_LINK);
  }
  if (without.length) {
    const list = without.length > 1 ? `${without.slice(0, -1).join(', ')} and ${without[without.length - 1]}` : without[0];
    const listIt = without.length > 1 ? `${without.slice(0, -1).join(', ')} e ${without[without.length - 1]}` : without[0];
    sources.push(`No commune dog rule found online for ${list}, so the national rule applies: Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in public places and a muzzle carried`);
    links.push(NATIONAL_LINK);
    if (!en) {
      en = `${list} ${without.length > 1 ? 'publish' : 'publishes'} no dog rule of ${without.length > 1 ? 'their' : 'its'} own online, so the national rule applies: ${NATIONAL_EN}.`;
      it = `${listIt} non ${without.length > 1 ? 'pubblicano' : 'pubblica'} online un proprio regolamento sui cani, quindi vale la regola nazionale: ${NATIONAL_IT}.`;
    }
  }
  const short = parks.length ? `${parks.map(k => k.name).join(', ')}: lead` : withRule.some(([, r]) => !r.villageOnly) ? 'commune lead rule' : withRule.length ? 'commune lead rule in the village only; national rule on the paths' : 'no commune rule found: national rule';
  return { en, it, sources, links: dedupe(links), short };
}
function dedupe(a) { const s = new Set(); return a.filter(x => !s.has(x.url) && s.add(x.url)); }

module.exports = { rule, PARKS };
