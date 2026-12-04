(function (global) {
  'use strict';

  // A walk's own words, as a reader gets them (4 Dec). The record keeps how
  // ORMA knows each fact -- "as measured by ORMA", "Rodeneck publishes no dog
  // regulation of its own, so the national rule applies" -- because audits
  // read it. A walker wants the fact: "5.3 km, about 250 m of up and down",
  // "Dogs: a lead of at most 1.5 m and a muzzle carried." Applied where the
  // description and tips are printed, in English and in Italian.

  // "…, so the national rule applies (ordinance…): a lead of at most 1.5 m…"
  // as the opening of a sentence. "St. Ulrich" keeps its full stop.
  const EN_RULE = /(^|[.!?]\s+|\n)((?:[^.\n]|\b(?:St|Sta|S)\.\s)*?),? so the national rule applies(?: there)?(?: \([^)]*\))?: (?:Italian national rule \([^)]*\): )?(\S)/g;
  const IT_RULE = /(^|[.!?]\s+|\n)((?:[^.\n]|\b(?:S|St)\.\s)*?),? quindi vale la norma nazionale(?: \([^)]*\))?: (\S)/g;

  function ruleSentence(lead, first, dogs) {
    // "keep your dog on a lead…" / "tieni il cane…" already reads as advice.
    return (match, start, before, letter, offset, whole) => {
      const rest = whole.slice(offset + match.length - 1);
      if (/^(keep|tieni|dogs\b|i cani)/i.test(rest)) return start + letter.toUpperCase();
      return start + dogs + letter;
    };
  }

  function clean(text, lang) {
    if (typeof text !== 'string' || !text) return text;
    let out = text;
    if (lang === 'it') {
      out = out
        .replace(/Nessun dato ufficiale:\s*/g, '')
        .replace(/,?\s*misurat[ioae] da ORMA(?:\s*\([^)]*\))?/g, '')
        .replace(IT_RULE, ruleSentence(null, null, 'Cani: '))
        .replace(/Cani: guinzaglio((?:[^.]|\.\d)*?) e museruola al seguito/g, 'Tieni il cane al guinzaglio$1 e porta la museruola')
        .replace(/Cani: guinzaglio/g, 'Tieni il cane al guinzaglio');
    } else {
      out = out
        .replace(/No official figures?:\s*/g, '')
        .replace(/,?\s*as measured by ORMA(?:\s*\([^)]*\))?/g, '')
        .replace(EN_RULE, ruleSentence(null, null, 'Dogs: '))
        .replace(/Dogs: a lead of((?:[^.]|\.\d)*?)(,?) and a muzzle carried/g, 'Keep your dog on a lead of$1$2 and carry a muzzle');
    }
    return out.replace(/ {2,}/g, ' ').replace(/(^|[.!?]\s+)([a-zà-ü])/g, (m, lead, letter) => lead + letter.toUpperCase());
  }

  const api = { clean };
  global.DoloPawsReaderVoice = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
