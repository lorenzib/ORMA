// Dog rules for the lane-4 release batches (custody-only communes add no line; unreadable regulations noted).
// Based on the dog rules for the Liguria OSM/CAI batches (coast + pre-Alps lane). Parks first, then the communes the
// line crosses; a walk with neither gets the national rule. Sources read 10 Dec 2026 (shared notes
// coast-prealps/liguria-park-dog-rules.md and liguria-commune-dog-rules.md).
'use strict';

const NATIONAL_LINK = { label: 'Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)', url: 'https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315' };
const NATIONAL_EN = 'a lead of at most 1.5 m in public places and a muzzle carried';
const NATIONAL_IT = 'guinzaglio di al massimo 1,5 m nei luoghi pubblici e museruola al seguito';

// EUAP or OSM park names → rule. `match` is tested against the protected-area names the line crosses.
const PARKS = [
  { match: /Foreste Casentinesi/i, name: 'Foreste Casentinesi National Park', nameIt: 'Parco Nazionale delle Foreste Casentinesi', asks: true,
    source: 'Parco Nazionale delle Foreste Casentinesi, Monte Falterona e Campigna, "Escursioni nel parco": dogs are welcome and must be kept on a lead ("dovranno essere condotti al guinzaglio"), read 27 December 2026',
    link: { label: 'Parco Nazionale delle Foreste Casentinesi: walking in the park (dogs on a lead)', url: 'https://www.parcoforestecasentinesi.it/it/news/escursioni-nel-parco' } },
  { match: /Beigua/i, name: 'Parco del Beigua', nameIt: 'Parco del Beigua',
    source: 'Ente Parco del Beigua: dogs must always be on a lead throughout the regional park (Piano Integrato del Parco, Misure Regolamentari Gestionali art. 27.1.2 f)',
    link: { label: 'Parco del Beigua: why dogs must be on a lead in the park (PDF)', url: 'https://www.parcobeigua.it/pdf/Perche.cani.guinzaglio.nel.Beigua.pdf' } },
  { match: /Alpi Liguri/i, name: 'Parco naturale regionale delle Alpi Liguri', nameIt: 'Parco naturale regionale delle Alpi Liguri',
    source: 'Parco naturale regionale delle Alpi Liguri, Piano Integrato del Parco, Misure regolamentari art. 29.1.2 f (DCR 9/2019): dogs on a lead all year inside the park ("all’interno del Parco naturale regionale delle Alpi Liguri tale divieto è esteso a tutto l’anno")',
    link: { label: 'Regione Liguria, Piano Integrato del Parco delle Alpi Liguri (approved plan archive)', url: 'https://zsc_amb.regione.liguria.it/Piani_parchi/PIDP_Alpi_approvato.7z' } },
  { match: /Aveto/i, name: 'Parco naturale regionale dell’Aveto', nameIt: 'Parco naturale regionale dell’Aveto',
    source: 'Parco naturale regionale dell’Aveto, Piano Integrato, Norme e indirizzi di gestione (DCR 15 of 28 October 2025) art. 7 c. 2 i: no dogs off the lead in the park ("introdurre cani non tenuti al guinzaglio"); dogs are banned only in the two fenced Riserve Integrali (Pian d’Oneto, Laghetto del Penna), off this walk',
    link: { label: 'Parco dell’Aveto, Piano Integrato: Norme e indirizzi di gestione (art. 7: dogs on a lead)', url: 'https://static.parcoaveto.it/PianoIntegrato/06-NIG-NORME-E-INDIRIZZI-DI-GESTIONE-VAR.pdf' } },
  { match: /Antola/i, name: 'Parco naturale regionale dell’Antola', nameIt: 'Parco naturale regionale dell’Antola',
    source: 'Parco naturale regionale dell’Antola, Piano Integrato del Parco, Misure regolamentari art. 27 c. 2 h (DCR 8 of 21 May 2019): no dogs off the lead on hiking and recreational outings in the park',
    link: { label: 'Parco dell’Antola, Piano Integrato del Parco: Misure regolamentari (Art. 27: dogs on a lead)', url: 'https://static.parcoantola.it/PianoIntegrato/REG.pdf' } },
  { match: /Portofino/i, name: 'Parco naturale regionale di Portofino', nameIt: 'Parco naturale regionale di Portofino',
    source: 'Ente Parco di Portofino, rules of behaviour: dogs on a lead on all the park’s trails ("Tenere i cani al guinzaglio durante la percorrenza dei sentieri del Parco")',
    link: { label: 'Ente Parco di Portofino: rules of behaviour in the park (dogs on a lead on the trails)', url: 'https://www.parcoportofino.it/enparprtfn/zf/index.php/servizi-aggiuntivi/index/index/idtesto/8' } },
  { match: /Cinque Terre/i, name: 'Parco Nazionale delle Cinque Terre', nameIt: 'Parco Nazionale delle Cinque Terre',
    source: 'Parco Nazionale delle Cinque Terre, FAQ item 17: dogs always on a lead in the park ("I cani possono essere condotti sempre al guinzaglio")',
    link: { label: 'Parco Nazionale delle Cinque Terre, FAQ (item 17: dogs always on a lead)', url: 'https://www.parconazionale5terre.it/pagina.php?id=334' } },
  { match: /Montemarcello|Magra/i, name: 'Parco naturale regionale di Montemarcello-Magra-Vara', nameIt: 'Parco naturale regionale di Montemarcello-Magra-Vara',
    source: 'Parco di Montemarcello-Magra-Vara, Regolamento delle norme di comportamento art. 6 c. 2: a lead for every dog ("E’ d’obbligo l’uso del guinzaglio per qualsiasi cane"), and a muzzle in equipped areas and on the main roads; dogs are banned only in areas the park signposts',
    link: { label: 'Parco di Montemarcello-Magra-Vara, Regolamento (art. 6: dogs)', url: 'https://www.parcomagra.it/pianificazione-e-regolamenti/regolamento/' } },
  { match: /Porto ?Venere|Portovenere/i, name: 'Parco naturale regionale di Porto Venere', nameIt: 'Parco naturale regionale di Porto Venere',
    source: 'Parco naturale regionale di Porto Venere, Regolamento – Norme di fruizione (DCC 24 of 31 May 2011) art. 8 c. 1: dogs on a lead everywhere in the park ("I cani devono essere condotti al guinzaglio su tutto il territorio del Parco"), and a muzzle on busy streets and steps',
    link: { label: 'Parco di Porto Venere, Regolamento – Norme di fruizione (art. 8: dogs)', url: 'https://www.parconaturaleportovenere.it/wp-content/uploads/2016/08/Regolamento-fruizione.pdf' } },
  { match: /Alpi Apuane/i, name: 'Parco naturale regionale delle Alpi Apuane', nameIt: 'Parco naturale regionale delle Alpi Apuane', advisory: true,
    source: 'Parco delle Alpi Apuane: park regulation adopted 2010 (Consiglio direttivo deliberation 64 of 17 December 2010, art. 60: dogs on a lead), never approved; ORMA advises a lead inside the park',
    link: { label: 'Parco delle Alpi Apuane, park regulation adopted 2010, never approved (art. 60)', url: 'https://www.parcapuane.toscana.it/DOCUMENTI/TRASPARENZA/pianificazione_governo_territorio/regolamento_2010/regolamento_parco_adottato_2010.pdf' } },
  { match: /Capanne di Marcarolo/i, name: 'Parco naturale delle Capanne di Marcarolo', nameIt: 'Parco naturale delle Capanne di Marcarolo',
    source: 'Aree Protette dell’Appennino Piemontese, Regolamento di fruizione (Council deliberation 39 of 11 September 2023) art. 16: dogs only on a lead, on roads and hiking paths, and not into the streams',
    link: { label: 'Aree Protette dell’Appennino Piemontese, Regolamento di fruizione (art. 16: dogs)', url: 'https://www.areeprotetteappenninopiemontese.it/wp-content/uploads/2024/01/REGOLAMENTO-FRUIZIONE-APAP.pdf' } },
];

// Commune rules found online: name → { en, it, source, link }. Filled from the commune research.
const COMMUNES = require('./dogs-communes.json');

function parkOf(p) {
  const names = Object.values(p.protected || {}).map(v => v[0]).concat(p.parkNames || []);
  return PARKS.filter(k => names.some(n => k.match.test(n)));
}

function rule(p) {
  const parks = parkOf(p);
  const com = (p.dogBy || p.communes).map(c => [c, COMMUNES[c]]);
  const withRule = com.filter(([, r]) => r && r.lead).sort((a, b) => (a[1].villageOnly ? 1 : 0) - (b[1].villageOnly ? 1 : 0));
  const without = com.filter(([, r]) => !(r && (r.lead || r.custody || r.unread))).map(([c]) => c);
  const unread = com.filter(([, r]) => r && r.unread && !r.lead).map(([c]) => c);
  const unreadable = com.filter(([, r]) => r && r.note).map(([c, r]) => `Comune di ${c}: ${r.note}`);
  const sources = [], links = [];
  let en = '', it = '';
  if (parks.length) {
    const k = parks[0];
    const binding = withRule.length > 0;
    if (k.advisory && binding) { /* a commune rule in force gives the line; the park advice goes to sources */ }
    else if (k.advisory) {
      en = 'Keep your dog on a lead inside the park.';
      it = 'Tieni il cane al guinzaglio dentro il parco.';
    }
    if (k.advisory) { for (const x of parks) { sources.push(x.source); links.push(x.link); } }
  }
  if (parks.length && !parks[0].advisory) {
    const k = parks[0];
    const share = Object.values(p.protected || {}).filter(v => k.match.test(v[0])).map(v => v[1].split('/').map(Number)).map(([a, b]) => a / b);
    const whole = share.length && Math.max(...share) >= 0.99;
    if (!p.communeFirst) en = `Keep your dog on a lead ${whole ? 'for the whole walk' : 'where the walk is in the park'}: the ${k.name} requires a lead in the park, all year.`;
    if (!p.communeFirst) it = `Tieni il cane al guinzaglio ${whole ? 'per tutto il percorso' : 'nel tratto dentro il parco'}: il ${k.nameIt} lo richiede nel parco, tutto l’anno.`;
    if (k.asks) { en = en.replace('requires a lead in the park, all year', 'asks for dogs on a lead in the park'); it = it.replace('lo richiede nel parco, tutto l’anno', 'lo chiede nel parco'); }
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
    sources.push(...unreadable);
    links.push(NATIONAL_LINK);
    if (!en) {
      en = `We found no lead rule online for ${list}, so the national rule applies: ${NATIONAL_EN}.`;
      it = `Online non abbiamo trovato una regola comunale sul guinzaglio per ${listIt}, quindi vale la regola nazionale: ${NATIONAL_IT}.`;
    }
  }
  // Communes whose own rules exist or may exist but could not be read: never say they publish none.
  if (unread.length) {
    if (!without.length) { sources.push(...unreadable); links.push(NATIONAL_LINK); }
    if (!withRule.length) sources.push('Where a commune’s own rule is unread, the line gives the Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026)');
    if (!en || (!parks.length && !withRule.length)) {
      const l = unread.length > 1 ? `${unread.slice(0, -1).join(', ')} and ${unread[unread.length - 1]}` : unread[0];
      const li = unread.length > 1 ? `${unread.slice(0, -1).join(', ')} e ${unread[unread.length - 1]}` : unread[0];
      en = `The national rule applies: ${NATIONAL_EN}. We could not read ${l}’s own dog rules, so check the signs on site.`;
      it = `Vale la regola nazionale: ${NATIONAL_IT}. Non abbiamo potuto leggere le regole sui cani di ${li}: controlla i cartelli sul posto.`;
    }
  }
  for (const c of (p.communes || []).filter(x => p.dogBy && !p.dogBy.includes(x))) { const o = COMMUNES[c]; if (o && o.source) { sources.push(`Comune di ${c} (a short part of the walk): ${o.source}`); if (o.link) links.push(o.link); } }
  const short = parks.length && !p.communeFirst ? `${parks.map(k => k.name).join(', ')}: ${parks[0].advisory ? 'lead advised' : 'lead'}` : withRule.some(([, r]) => !r.villageOnly) ? 'commune lead rule' : withRule.length ? 'commune lead rule in the village only; national rule on the paths' : 'no commune rule found: national rule';
  return { en, it, sources, links: dedupe(links), short };
}
function dedupe(a) { const s = new Set(); return a.filter(x => !s.has(x.url) && s.add(x.url)); }

module.exports = { rule, PARKS };
