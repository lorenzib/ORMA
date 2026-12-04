(function (global) {
  'use strict';

  // Script-written wording goes through i18n.js; the English sentence is its own key.
  function tx(text, vars) {
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
  }

  // Where each line of "How to follow this route" came from, said once.
  //
  // Every stored value ends with its own source sentence, because a value is
  // quoted far from its citation (backoffice/OPERATING_STANDARD.md, "Read off
  // the map"). On the card that put the same long sentence after every line,
  // so the card takes the sentence off each line and says it once underneath,
  // naming the lines it covers. Values written before 26 October 2026 carry
  // the old map sentence, and a live record may still hold it, so both are
  // known here.
  const SOURCES = [
    {
      key: 'orma',
      sentences: [
        'This is ORMA’s suggestion, not one published by the trail’s operator.',
        'ORMA’s own suggestion from the walk it recorded, not an operator’s recommendation.',
      ],
      one: 'is ORMA’s suggestion',
      many: 'are ORMA’s suggestion',
    },
    {
      key: 'map',
      sentences: [
        'Read off the map (OpenStreetMap), not from directions the trail’s operator published.',
        'Read from the OpenStreetMap route relations this walk is built from, not from a published route description.',
      ],
      one: 'is read off the map (OpenStreetMap)',
      many: 'are read off the map (OpenStreetMap)',
    },
  ];

  const NAMES = {
    'Start': 'the start',
    'Trail numbers': 'the trail numbers',
    'Trail numbers and route': 'the route',
    'Route': 'the route',
    'Where to switch': 'where to switch',
    'Key turns': 'the key turns',
  };

  // The shown name of a line, in the reader's language.
  function shownName(name) {
    switch (name) {
      case 'the start': return tx('the start');
      case 'the trail numbers': return tx('the trail numbers');
      case 'the route': return tx('the route');
      case 'where to switch': return tx('where to switch');
      case 'the key turns': return tx('the key turns');
      default: return name;
    }
  }

  // What a source covers, as one sentence (SOURCES[].one / .many, translated).
  function sourceSays(key, names, plural) {
    if (key === 'orma') {
      return plural ? tx('{names} are ORMA’s suggestion', { names }) : tx('{names} is ORMA’s suggestion', { names });
    }
    return plural
      ? tx('{names} are read off the map (OpenStreetMap)', { names })
      : tx('{names} is read off the map (OpenStreetMap)', { names });
  }

  function listed(names) {
    return names.length < 2 ? names.join('') : tx('{list} and {last}', { list: names.slice(0, -1).join(', '), last: names[names.length - 1] });
  }

  /**
   * `lines` are [label, text] pairs. Returns the same lines with their source
   * sentence taken off, and the one note that says what each source covers,
   * or '' when no line carried one.
   */
  function splitSources(lines) {
    const found = new Map();
    const stripped = (lines || []).map(([label, text]) => {
      let said = String(text == null ? '' : text);
      SOURCES.forEach(source => source.sentences.forEach(sentence => {
        if (!said.includes(sentence)) return;
        said = said.replace(sentence, '').replace(/\s{2,}/g, ' ').trim();
        if (!found.has(source.key)) found.set(source.key, []);
        const name = NAMES[label] || String(label).toLowerCase();
        if (!found.get(source.key).includes(name)) found.get(source.key).push(name);
      }));
      return [label, said];
    });
    const parts = SOURCES.filter(source => found.has(source.key)).map(source => {
      const names = found.get(source.key);
      const plural = names.length > 1 || /s$/.test(names[0]);
      const text = sourceSays(source.key, listed(names.map(shownName)), plural);
      return text.charAt(0).toUpperCase() + text.slice(1);
    });
    const note = parts.length
      ? tx('{parts}. None of it was published by the trail’s operator.', { parts: parts.join('. ') })
      : '';
    return { lines: stripped, note };
  }

  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];
  function monthName(index) {
    switch (index) {
      case 0: return tx('January');
      case 1: return tx('February');
      case 2: return tx('March');
      case 3: return tx('April');
      case 4: return tx('May');
      case 5: return tx('June');
      case 6: return tx('July');
      case 7: return tx('August');
      case 8: return tx('September');
      case 9: return tx('October');
      case 10: return tx('November');
      case 11: return tx('December');
      default: return MONTHS[index];
    }
  }
  function readOn(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value || ''));
    return match ? `${Number(match[3])} ${monthName(Number(match[2]) - 1)} ${match[1]}` : '';
  }

  const STEPS_BADGE = 'Follow these landmarks';

  /**
   * A walk with no trail numbers, given turn by turn (OPERATING_STANDARD.md,
   * "A walk with no number says how to follow it"). Each step names the
   * sources it rests on by their place in `guidance.sources`, and each source
   * carries a short tag -- "tourist office", "map". When a walk mixes sources
   * the card prints the tag after each step, so a reader can tell the
   * operator's own words from what ORMA read off OpenStreetMap to place them.
   *
   * All or nothing: a step citing no source, or a source with no https link,
   * date or tag, and the card shows the Route and Key turns lines instead,
   * which every landmark record still carries.
   */
  function landmarkSteps(guidance) {
    if (!guidance || guidance.mode !== 'landmarks') return null;
    const sources = Array.isArray(guidance.sources) ? guidance.sources : [];
    const steps = Array.isArray(guidance.steps) ? guidance.steps : [];
    const usable = index => {
      const source = sources[index];
      return Boolean(source && String(source.tag || '').trim() && String(source.label || '').trim()
        && /^https:\/\//.test(source.url || '') && readOn(source.reviewedAt));
    };
    const sourced = step => Boolean(step && String(step.text || '').trim()
      && Array.isArray(step.from) && step.from.length > 0 && step.from.every(usable));
    if (!steps.length || !steps.every(sourced)) return null;
    const used = [...new Set(steps.flatMap(step => step.from))].sort((a, b) => a - b);
    // When every step rests on the same one source, a tag after each step
    // repeats what the single credit line already says, so the tags only
    // appear when a walk mixes sources and a reader needs to tell them apart.
    const mixed = used.length > 1;
    return {
      badge: tx('Follow these landmarks'),
      steps: steps.map(step => ({
        text: String(step.text).trim(),
        tags: mixed ? [...new Set(step.from.map(index => String(sources[index].tag).trim()))] : [],
        // The step's first source, for a quiet link on the step itself.
        source: {
          url: sources[step.from[0]].url,
          title: tx('Directions: {source}, checked {date}.', { source: creditName(sources[step.from[0]]), date: readOn(sources[step.from[0]].reviewedAt) }),
        },
      })),
      // One short line per source: `${before}${label}${after}`, the label
      // linked. The label is who published the directions, not the title of
      // their page, which is often a long marketing line.
      credits: used.map(index => {
        const source = sources[index];
        return {
          before: mixed ? tx('Steps marked “{tag}”:', { tag: String(source.tag).trim() }) + ' ' : tx('Directions:') + ' ',
          label: creditName(source),
          url: source.url,
          after: tx(', checked {date}.', { date: readOn(source.reviewedAt) }),
        };
      }),
    };
  }

  // "Val di Fassa tourist board (APT Val di Fassa), on Outdooractive" reads
  // as "Val di Fassa tourist board". A map source's authority describes what
  // was read off the map, so its label ("OpenStreetMap") names it instead.
  function creditName(source) {
    const authority = String(source.authority || '')
      .replace(/,\s*on\s+[^,]+$/, '').replace(/\s*\([^)]*\)/g, '').trim();
    return source.tag === 'map' || !authority ? String(source.label).trim() : authority;
  }

  // The start line and the first step often say the same walk-in twice
  // ("walk 330 m west along Leitlergasse…" in both). When they share a
  // distance, the step says it and the start line goes.
  function startRepeatsFirstStep(start, stepped) {
    const first = stepped && stepped.steps && stepped.steps[0] ? String(stepped.steps[0].text) : '';
    const figures = text => (String(text || '').match(/\b\d[\d,.]*\s?k?m\b/g) || []).map(f => f.replace(/\s/g, ''));
    const inFirst = new Set(figures(first));
    return figures(start).some(figure => inFirst.has(figure));
  }

  const api = { SOURCES, STEPS_BADGE, splitSources, landmarkSteps, startRepeatsFirstStep };
  global.DoloPawsRouteGuidanceSources = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
