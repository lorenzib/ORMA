'use strict';

// "as the board warns", "the APT suggests", "SAT path 602": who said it, and who
// numbers the path, is not what a walker needs. This takes the source out of one
// line of English and its Italian together, and keeps the warning or advice itself.
// Returns null when the pair cannot be changed safely; the line then stays as it is.

const BY = '(?:the )?(?:Arabba |Trentino )?(?:tourist |local |official )*(?:board|office|sheet|page|portal|APT|register)';
const DA = '(?:l[’\']|il |la |lo |le )(?:ente(?: turistico| del turismo| parco)?|consorzio|cartello locale|scheda(?: ufficiale)?|portale|pagina|APT|catasto|ufficio(?: turistico| del turismo)?|sito(?: ufficiale)?)(?: di [A-Z]\\w+)?';
const EN = [
  [/\bCAI-SAT (?=\d)/g, ''],
  [/\b(?:CAI|SAT) (path|route|waymark)(?=s? )/g, '$1'], [/\b(path|route) (?:CAI|SAT) (?=\d)/g, '$1 '], [/\((?:CAI|SAT) (path )?(\d+)\)/g, '(path $2)'], [/\b(?:CAI|SAT) (?=\d{3}\b)/g, 'path '],
  [/\bwaymarked (?=(?:mountain |forest |circular )?(?:path|paths|route|trail|track|loop|Rundweg)\b)/g, 'signed '],
  [new RegExp(`(?:,| \\() ?as ${BY} (?:warns|says|asks|advises|suggests|notes|recommends)(?=[,.;:)]|$)`, 'gi'), ''],
  [new RegExp(`, ${BY} (?:warns|says|notes)(?=[:.,;]|$)`, 'gi'), ''],
  [new RegExp(`(^|[:;.] )${BY} (?:warns|says|notes) (?:that )?([a-z])`, 'gi'), (m, a, b) => a + (/[:;]/.test(a) ? b : b.toUpperCase())],
  [new RegExp(`(^|[:;.] )${BY} (?:suggests|advises|recommends) (?:using |taking )?(walking poles|trekking poles|spikes|an early start and stable weather)`, 'gi'), (m, a, b) => a + (/[:;]/.test(a) ? '' : '') + (/early/.test(b) ? 'start early and go in stable weather' : `take ${b}`)],
  [new RegExp(`(^|[:;.] )${BY} (?:suggests|advises) (care|avoiding|going on|parking)\\b(?! [^.;]* and \\w+ing\\b)`, 'gi'), (m, a, b) => { const v = { care: 'take care', avoiding: 'avoid', 'going on': 'you can go on', parking: 'park' }[b.toLowerCase()]; return a + (/[:;]/.test(a) ? v : v[0].toUpperCase() + v.slice(1)); }],
  [new RegExp(`(^|[:;.] )${BY} gives no way back, so return`, 'gi'), '$1Return'],
];
const IT = [
  [/\bCAI-SAT (?=\d)/g, ''],
  [/\b(sentier[oi]|itinerario|segnavia|percorso) (?:CAI|SAT|S\.A\.T\.)(?= )(?! (?:di|del))/g, '$1'], [/\((?:CAI|SAT) (\d+)\)/g, '(sentiero $1)'], [/\bcartello SAT (?=\d)/g, 'cartello '], [/\bsegnat([ao]) SAT (?=\d)/g, 'segnat$1 '], [/(?<=\b(?:il|sul|del|al|dal) )(?:CAI|SAT) (?=\d{3}\b)/g, 'sentiero '],
  [new RegExp(`(?:,| \\() ?come (?:avverte|avvisa|segnala|ricorda|dice|indica|chiede|consiglia|raccomanda|suggerisce|precisa) ${DA}(?: di [A-Z]\\w+)?(?=[,.;:)]|$)`, 'gi'), ''],
  [new RegExp(`, (?:avverte|avvisa|segnala|dice|ricorda) ${DA}(?=[:.,;]|$)`, 'gi'), ''],
  [new RegExp(`(^|[:;.] )${DA} (?:avverte|avvisa|segnala|dice|ricorda) che (\\p{L})`, 'giu'), (m, a, b) => a + (/[:;]/.test(a) ? b : b.toUpperCase())],
  [new RegExp(`(^|[:;.] )${DA} (?:consiglia|suggerisce|raccomanda) (i |gli |dei |di usare i |di portare i )?(bastoncini(?: da (?:trekking|camminata|passeggio))?|ramponcini)`, 'gi'), (m, a, b, c) => `${a}${/[:;]/.test(a) ? 'p' : 'P'}orta ${/^r/.test(c) ? 'i' : 'i'} ${c}`],
  [new RegExp(`(^|[:;.] )${DA} (?:consiglia|suggerisce|raccomanda) (?:di )?(prestare attenzione|fare attenzione|attenzione|evitare|proseguire|continuare|parcheggiare)\\b`, 'gi'), (m, a, b) => { const v = /attenzione/.test(b) ? 'fai attenzione' : { evitare: 'evita', proseguire: 'puoi proseguire', continuare: 'puoi continuare', parcheggiare: 'parcheggia' }[b]; return a + (/[:;]/.test(a) ? v : v[0].toUpperCase() + v.slice(1)); }],
  [new RegExp(`(^|[:;.] )${DA} non indica (?:un |il |una via di )?ritorno[,:]? (?:quindi|perciò) torna`, 'gi'), '$1Torna'],
];
const NAMED = /\b(?:board(?!s|walk|ed)|APT|register|portal|sheet|CAI|SAT)\b|waymarked|\b[Tt]he page\b/;
const LEFT_EN = /\b[Tt]he (?:tourist |official )*(?:board|APT|register|sheet|portal|page)\b(?! of)/;
const LEFT_IT = /\b(?:l[’']ente|l[’']APT|il sito|il consorzio|la scheda|il portale|il catasto|la pagina)\b/i;

// One row per sentence that no rule fits: English, new English, Italian, new Italian.
const PHRASES = require('node:fs').readFileSync(require('node:path').join(__dirname, 'plain-source-phrases.txt'), 'utf8')
  .split('\n').filter(Boolean).map(row => row.split('|'));
// "APT Trento grades the walk Media: the track climbs…" keeps what follows the grade.
const RATED = /^(?:APT [^,.;:]+?|[^,.;:]+ APT|The board) (?:grades|rates) the (?:walk|path) (?:Media|T2)(?:; |: |,? and |, a )/;
const RATED_IT = /^(?:L[’']APT [^,.;:]+?|Il portale) classifica il (?:percorso|sentiero) (?:Media|T2)(?:; |: |,? e |, )/;
const MAPPED = [[/^the map marks (.+?) as a mountain path(?=:)/, '$1 is mountain path'], [/^(about [\d.,]+ k?m) is mapped as a mountain path/, '$1 is a mountain path'], [/^a?\s*mountain path(?=:)/, 'This is a mountain path']];
const MAPPED_IT = [[/^la mappa segna (.+?) come sentiero di montagna(?=:)/, '$1 è sentiero di montagna'], [/^(circa [\d.,]+ k?m) sono segnati come sentiero/, '$1 sono sentiero'], [/^sentiero di montagna(?=:)/, 'È un sentiero di montagna']];
const capital = text => text.replace(/^\p{L}/u, c => c.toUpperCase());

function source(en, it){
  if(!en || !it || !NAMED.test(en + (/region gives|on record|official route|asks|sheet/.test(en) ? ' APT' : ''))) return null;
  const first = [en, it];
  if(RATED.test(en) && RATED_IT.test(it)){
    const cut = (text, a, rows) => capital(rows.reduce((x, [p, q]) => x.replace(p, q), text.replace(a, '')));
    en = cut(en, RATED, MAPPED); it = cut(it, RATED_IT, MAPPED_IT);
  }
  for(const [a, b, c, d] of PHRASES) if(en.includes(a) && it.includes(c)){ en = capital(en.replace(a, b)); it = capital(it.replace(c, d)); }
  const changed = en !== first[0];
  const run = (text, rows) => rows.reduce((x, [a, b]) => x.replace(a, b), text);
  const a = run(en, EN), b = run(it, IT);
  if(a === en && !changed) return null;
  if(/^[a-z]/.test(a) && !/^[a-z]/.test(en)) return null;
  // Both languages lose the source, or neither does.
  if(LEFT_EN.test(first[0]) && (LEFT_EN.test(a) !== LEFT_IT.test(b))) return null;
  return [a, b];
}
module.exports = { source, NAMED, LEFT_EN, LEFT_IT };
