/* The Italian heading of the first step: "Parti dalla stazione di Wimmis", not
   "Parti da La stazione". "da" joins the article, and a common noun takes one;
   a place name ("La Thuile", "Piazza Verdi", "San Martino") stays as it is.
   Read by trail-blueprint.js and scripts/generate-trail-pages.js. */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ORMAItalianStart = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const JOIN = { il: 'dal ', lo: 'dallo ', la: 'dalla ', i: 'dai ', gli: 'dagli ', le: 'dalle ' };
  // Common nouns that need the article; written small when more words follow.
  const PLACE = {
    'dal ': 'parcheggio|centro|municipio|punto|bivio|piazzale|chiosco|negozio|tornante|paese|maso|santuario|ristorante|cartello|distributore|termine|portale|monumento|pannello|margine|pontile|sentiero',
    'dallo ': 'slargo|spiazzo',
    'dalla ': 'stazione|chiesa|chiesetta|cappella|fermata|partenza|diga|rotonda|fontana|fontanella|cascata|scuola|caserma|riva|zona|stradina|parte|scalinata|funivia|briglia|centrale|spiaggia|piazzetta',
    'dall’': 'ufficio|inizio|area|imbocco|accesso|ingresso|autostazione|osservatorio|oratorio|imbarcadero',
    'dai ': 'parcheggi',
    'dalle ': 'stazioni',
  };
  // These are part of the place's own name and keep their capital.
  const NAMED = { 'dal ': 'Rifugio|Passo|Colle|Lago|Ponte|Forte|Bivacco|Parco|Lungolago|Camping|Gasthof|Berggasthof|Parkhotel|Kurhaus', 'dalla ': 'Malga|Sella|Baita|Capanna|Casa', 'dallo ': 'Chalet', 'dall’': 'Hotel|Albergo|Alpe' };
  const find = (table, word) => Object.keys(table).find(key => new RegExp(`^(?:${table[key]})$`).test(word));

  function heading(place) {
    const text = String(place || '').trim();
    if (/^Partenza /.test(text)) return text;
    if (/^(?:Sul|Sullo|Sulla|Sui|Sulle|Al|Alla|Allo|Presso|Vicino|Davanti|Accanto|Lungo)\b/.test(text)) return `Partenza: ${text}`;
    if (/^(?:Sotto|Sopra) /.test(text)) return `Parti da ${text[0].toLowerCase()}${text.slice(1)}`;
    const apostrophe = text.match(/^L[’'](?=\p{Ll})/u);
    if (apostrophe) return `Parti dall’${text.slice(2)}`;
    // "La stazione" is an article and a noun; "La Thuile" is a name.
    const article = text.match(/^(Il|Lo|La|I|Gli|Le) (?=\p{Ll})/u) || text.match(/^(Il) /) || text.match(/^(La) (?=Freizeit|Walderkapelle)/);
    if (article) return `Parti ${JOIN[article[1].toLowerCase()]}${text.slice(article[0].length)}`;
    if (/^Ex /.test(text)) return `Parti dall’ex ${text.slice(3)}`;
    // A square described, not named: "piazza del paese", but "Piazza Verdi".
    if (/^(?:Piazza (?:del paese|della chiesa|principale|di)|Strada del maso)(?![\p{L}])/u.test(text)) return `Parti dalla ${text[0].toLowerCase()}${text.slice(1)}`;
    const word = (text.match(/^\p{L}+/u) || [''])[0], small = word.toLowerCase();
    const common = find(PLACE, small);
    // "parcheggio di via Valsecchi", but "Parcheggio Valbiolo" is its name.
    if (common) return `Parti ${common}${/^\p{L}+(?: (?:\p{Ll}|\()|,|$)/u.test(text) ? small : word}${text.slice(word.length)}`;
    const named = find(NAMED, word);
    if (named) return `Parti ${named}${text}`;
    return `Parti da ${text}`;
  }

  return { heading };
});
