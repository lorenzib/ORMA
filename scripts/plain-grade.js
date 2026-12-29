'use strict';

// "T2" and "T3" are hiking grades a reader need not know. This says the same in
// words, in one sentence of English or Italian. Returns null when the sentence
// cannot be turned safely; it is then written by hand or left as it is.

const GRADE = /\bT[1-6]\b/;
const SOURCE = '(?:,? (?:on|in|su|in base a) (?:OSM|OpenStreetMap))?';

const EN = [
  [/\bis graded T2 \(mountain hiking\)(?: on (?:OSM|OpenStreetMap))?/g, 'is mountain path'],
  [/ \((?:graded )?T2( ?[-–/] ?T3)?(?:, (?:a )?mountain path|: mountain path)?\)(?= mountain)/g, ''],
  [new RegExp(` \\(T[23]${SOURCE}, (about [^()]+|[\\d.,]+ k?m[^()]*)\\)`, 'g'), ' ($1)'],
  [/\((?:about )?([\d.,]+ k?m)(?: of)? T2\)/g, '(about $1)'],
  [/\bgraded T2 \((?:a )?mountain path\)/g, 'mountain path'],
  [/\brates the walk T2, a mountain (?:path|walk|hike)/g, 'rates it a mountain walk'],
  [/\bT2 mountain (path|trail|walk|track|paths|terrain|hike)/g, 'mountain $1'],
  [/\b(mountain|woodland|rocky|stony|narrow|steep|forest) T2 (path|paths|track|trail)/g, (m, a, b) => (a === 'mountain' ? `mountain ${b}` : `${a} mountain ${b}`)],
  [/\bT2 (path|paths|track|trail|trails|tracks|terrain|ground|hike|climb|stretch|stretches|section|sections|descent|steps)\b/g, 'mountain $1'],
  [/\bstretch(es)? of T2\b/g, 'stretch$1 of mountain path'],
  [/\b(km|m) of (narrow |steep |open |rough |stony |rocky )?T2\b/g, (m, u, a) => `${u} of ${a || ''}mountain path`],
  [/\b(km|m|third|half|rest|part|most|all)( of (?:the|this) (?:walk|loop|route|way|path|climb|return|descent)| each way)? (is|are) (?:graded )?T2\b/gi, (m, u, o, v) => `${u}${o || ''} ${v} mountain path`],
  [/\b(is|are) (?:graded )?T2\b/g, '$1 mountain path'],
];
const EN_LATE = [
  [/ ?\((?:graded? )?T2(?: (?:on|in) (?:OSM|OpenStreetMap)| by the board)?\)/g, (m, at, whole) => (/mountain|steep|rough|stony|rocky|cobble|uneven|narrow|rooty|harder|path|track/i.test(whole) ? '' : m)],
  [/ ?\(T2[-–/]T3\)| ?\(T3\)/g, (m, at, whole) => (/steep|rough|rocky|harder|difficult|exposed|scree/i.test(whole) ? '' : m)],
  [/\b([Mm]ostly|[Ll]argely|[Aa]ll|[Pp]artly) T2\b/g, '$1 mountain path'],
  [/^T2\b/, 'Mountain path'],
  [/(?<=\b(?:steep|rocky|stony|rooty|uneven|narrow|rough) )T2\b/g, 'mountain path'],
  [/\(T2 in places\)/g, '(mountain path in places)'],
  [/^About ([\d.,]+ k?m)( each way)? of T2\b/, 'About $1$2 of mountain path'],
  [/, T2(?= in places| at times|,|:|;|\.|$)/g, ', mountain path'],
];
const IT = [
  [/ \((?:grado )?T2(?:, sentiero di montagna|: sentiero di montagna)?\)(?= di montagna)/g, ''],
  [new RegExp(` \\(T[23]${SOURCE}, (circa [^()]+|[\\d.,]+ k?m[^()]*)\\)`, 'g'), ' ($1)'],
  [/\((?:circa )?([\d.,]+ k?m)(?: di)? T2\)/g, '(circa $1)'],
  [/\b(?:classificat[oaie] |di grado |è )?T2 \((?:un )?sentiero di montagna\)/g, m => (/^è /.test(m) ? 'è sentiero di montagna' : 'su sentiero di montagna')],
  [/\bclassificat[oi] T2 \(escursionismo di montagna\)(?: su OpenStreetMap| su OSM)?/g, 'sentiero di montagna'],
  [/\b(sentier[oi]) (?:di montagna )?T2\b/gi, '$1 di montagna'],
  [/^Mulattiere T2\b/, 'Mulattiere di montagna'],
  [/(?<!\p{L})è T2\b/gu, 'è sentiero di montagna'],
  [/\b(sentier[oi]) (stretto|ripido|sassoso|aperto|roccioso|stretti|ripidi|sassosi) T2\b/g, '$1 di montagna $2'],
  [/\b(tratt[oi](?: \p{L}+)?|discesa|salita|mulattiera|traccia|tracciato) T2\b/gu, (m, a) => (/^tratt/.test(a) ? `${a} di sentiero di montagna` : `${a} di montagna`)],
  [/\b(km|m) (?:di|in|su) T2\b/g, '$1 di sentiero di montagna'],
  [/\b(km|m) (sono|è) (?:di |in |su )?(?:grado )?T2\b/g, '$1 $2 su sentiero di montagna'],
  [/\b(è|sono) (?:in gran parte |quasi tutt[oai] )?(?:di |in |su )?(?:grado )?T2\b/g, m => m.replace(/(?:di |in |su )?(?:grado )?T2$/, 'su sentiero di montagna')],
  [/\b(tratt[oi]) (?:di|in) T2\b/g, '$1 di sentiero di montagna'],
];
const IT_LATE = [
  [/ ?\((?:(?:classificat[oaie]|di grado|grado) )?T2(?: (?:su|in) (?:OSM|OpenStreetMap)| secondo la scheda| dalla scheda)?\)/g, (m, at, whole) => (/montagna|ripid|sconness|sasso|roccios|acciottol|irregolar|strett|radic|sentier|mulattiera|traccia/i.test(whole) ? '' : m)],
  [/ ?\(T2[-–/]T3\)| ?\(T3\)/g, (m, at, whole) => (/ripid|sconness|roccios|difficil|espost|ghiaion|impegnativ/i.test(whole) ? '' : m)],
  [/\b([Pp]er lo più|[Ii]n gran parte|[Pp]erlopiù|[Pp]revalentemente|[Tt]utto|[Ss]oprattutto|[Ii]n parte) (?:di |in |su )?T2\b/g, '$1 sentiero di montagna'],
  [/^T2\b/, 'Sentiero di montagna'],
  [/, T2(?= in alcuni| a tratti| in qualche|,|:|;|\.|$)/g, ', sentiero di montagna'],
];

function say(text, lang){
  if(!GRADE.test(text)) return text;
  let out = text;
  for(const [from, to] of lang === 'it' ? [...IT, ...IT_LATE] : [...EN, ...EN_LATE]) out = out.replace(from, to);
  // The swap can say "mountain" or "path" twice in a row.
  out = out.replace(/\bmountain mountain\b/g, 'mountain').replace(/\bmountain path path\b/g, 'mountain path').replace(/\bdi montagna di montagna\b/g, 'di montagna').replace(/ {2,}/g, ' ').replace(/ ([,.;:])/g, '$1');
  // Who drew the map does not matter to the reader; that it is on the map does.
  const map = lang === 'it' ? 'la mappa' : 'the map';
  out = out.replace(/(^|[.] )(?:OSM|OpenStreetMap)\b/g, (m, at) => at + map[0].toUpperCase() + map.slice(1)).replace(/\b(?:su|on) (?:OSM|OpenStreetMap)\b/g, lang === 'it' ? 'sulla mappa' : 'on the map').replace(/\b(?:OSM|OpenStreetMap)\b/g, map);
  return GRADE.test(out) || /\(\)/.test(out) ? null : out;
}

module.exports = { say, GRADE };
