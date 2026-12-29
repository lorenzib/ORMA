#!/usr/bin/env node
/**
 * generate-trail-pages.js, ORMA static trail page generator.
 *
 * Reads the three trail datasets plus trail-audits.js, assigns regions via
 * regions-config.js, and emits:
 *
 *   trails/<slug>.html     one crawlable, pre-rendered page per trail
 *   it/trails/<slug>.html  its Italian copy
 *   sitemap.xml          all public pages + every trail page
 *
 * Run at build time only (GitHub Actions or locally). Nothing here ships
 * as client-side JS. Pages reuse styles.css so they match the live site.
 *
 * Usage: node scripts/generate-trail-pages.js
 */

'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { ITALIAN_COPY_BANNER } = require('./italian-copy-banner');
const { italianTrailTemplate, ITALIAN_TRAIL_URL } = require('./italian-main-pages');
const { accessDistanceWords } = require('./start-access-paths');
const { writeItalianMainPages } = require('./italian-main-pages');
const evidenceContract = require('../trust/evidence-v1.js');
const recommendationContract = require('../scoring/recommendation-v1.js');
const photoProvenance = require('../trail-photo-provenance.js');
const { loadProductionTrails } = require('./load-production-trails');
const { buildCanonicalCatalog } = require('./trail-adapter');
const { loadSlugOverrides, allRetiredSlugs, validateSlugOverrides } = require('./trail-slug-overrides');
// The same module the app reads its trail numbers from, so a page and a card
// show the same numbers in the same order for the same walk.
const routeRefs = require('../trail-route-refs.js');
const routeReturn = require('../route-return.js');
const routeGuidanceSources = require('../route-guidance-sources.js');
const italianStart = require('../italian-start.js');
const ormaIcons = require('../orma-icons.js');
// The same season sentences the app shows, from data/trail-seasons.json.
const seasonWords = require('../trail-season-words.js');
const alongTheWay = require('../trail-along-the-way.js');
const readerVoice = require('../trail-reader-voice.js');
const { plainTable } = require('./plain-wording.js');

const ROOT = path.join(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'trails');
// The Italian copies: it/trails/<slug>.html.
const IT_OUT_DIR = path.join(ROOT, 'it', 'trails');

/**
 * The page a retired address serves: a redirect a browser follows and a search
 * engine understands, with a link for anyone who lands on it without either.
 */
function retiredSlugPage(from, to, name, lang = 'en'){
  return inLanguage(lang, null, () => {
    const safeName = String(name).replace(/[&<>"]/g, ch =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
    return `<!doctype html>
<html lang="${lang}"${lang === 'it' ? ' data-orma-lang="it"' : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${safeName} &middot; ORMA</title>
<link rel="canonical" href="${BASE_URL}/${lang === 'it' ? 'it/' : ''}trails/${to}.html">
<meta name="robots" content="noindex, follow">
<meta http-equiv="refresh" content="0; url=./${to}.html">
</head>
<body style="font:16px/1.5 system-ui,sans-serif;margin:3rem auto;max-width:34rem;padding:0 1rem">
<p>${L('This walk is now at {link}.', { link: `<a href="./${to}.html">${safeName}</a>` })}</p>
</body>
</html>
`;
  });
}
const BASE_URL = 'https://www.app-orma.com';

// ---------------------------------------------------------------
// 1a. One trail page
//
// A walk used to have two pages: this generated one, which Google finds, with
// no score, map, Save or Directions; and the app page (trail.html?id=…), which
// arrives empty and writes the walk in with scripts. The pilot of 23 Nov sent
// five walks' Google addresses to the app page; the owner widened it to every
// walk in both languages on 10 Dec 2026.
//
// trails/<slug>.html (and it/trails/<slug>.html) is now the app page itself,
// carrying the generated page's title, description, canonical, hreflang and
// structured data, the walk's name in the heading, and the words of the
// generated page in a block (data-orma-prefill) that trail.js removes once it
// has drawn the walk. Search reads the walk on its first pass; a visitor sees
// the name and description at once, and they stay if the scripts never run.
// ---------------------------------------------------------------
const PREFILL = new Map();
const APP_TRAIL_PAGE = (lang = 'en') => {
  const english = fs.readFileSync(path.join(__dirname, '..', 'trail.html'), 'utf8');
  return lang === 'it' ? italianTrailTemplate(english) : english;
};

function fullTrailPage(staticHtml, slug, t, lang = 'en', app = APP_TRAIL_PAGE(lang)) {
  const it = lang === 'it';
  // The Italian copy is written with root addresses (scripts/italian-main-pages.js),
  // as the Italian main pages are.
  const base = it ? '/' : '../';
  const head = staticHtml.match(/<title>[\s\S]*?<meta name="twitter:card"[^>]*>/);
  const ld = staticHtml.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g) || [];
  if (!head) throw new Error(`trail page: no SEO head found for ${lang}/${slug}`);
  const prefill = PREFILL.get(`${lang}:${slug}`);
  if (prefill == null) throw new Error(`trail page: no words for ${lang}/${slug}`);
  const name = inLanguage(lang, t.id, () => nm(t));
  const id = JSON.stringify(slug);
  // The app's files sit one (or, for Italian, two) folders up. <base> points
  // every relative URL -- markup, fetches, links the scripts build -- there;
  // the address keeps the walk's id so the page's scripts find it, and in-page
  // "#" links stay on this page instead of resolving against the base.
  const boot = `<base href="${base}">
<script>
(function(){
  var p = new URLSearchParams(location.search);
  if (p.get('id') !== ${id}) { p.set('id', ${id}); history.replaceState(history.state, '', location.pathname + '?' + p.toString() + location.hash); }
  document.addEventListener('click', function(e){
    var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var h = a.getAttribute('href');
    e.preventDefault();
    if (h.length < 2) return;
    var el = document.getElementById(h.slice(1));
    // The skip link's own handler would write its base-resolved href into
    // the address; this one moves focus the same way and keeps the path.
    if (a.classList.contains('dp-skip-link')) {
      e.stopImmediatePropagation();
      if (el && !el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
      if (el) el.focus();
    }
    if (el) el.scrollIntoView();
    history.replaceState(history.state, '', location.pathname + location.search + h);
  }, true);
})();
</script>`;
  let html = it ? app.split(ITALIAN_TRAIL_URL).join(`/it/trails/${slug}.html`) : app;
  // Each address keeps the language search indexed it in: the English page
  // stays English whatever the reader's saved language (the banner below
  // offers an Italian reader the Italian copy), the Italian copy Italian.
  if (!it) html = html.replace(/<html lang="en">/, '<html lang="en" data-orma-lang="en">');
  html = html.replace(/<meta charset="UTF-8">/i, m => `${m}\n${boot}`);
  html = html.replace(/<title id="pageTitle">[^<]*<\/title>/, head[0].replace('<title>', '<title id="pageTitle" data-orma-seo-title>'));
  html = html.replace('</head>', `${ld.join('\n')}\n</head>`);
  // What every generated English page carries: the Italian-copy marker. Both
  // carry the scoring version the page was built against.
  if (!it) html = html.replace(/<meta charset="UTF-8">/i, m => `${m}\n${ITALIAN_COPY_BANNER}`);
  html = html.replace(/<body\b([^>]*)>/, (m, attrs) => `<body${attrs} data-scoring-version="${recommendationContract.VERSION}">`);
  html = html.replace(/<h1 id="trailName" aria-busy="true">[\s\S]*?<\/h1>/, `<h1 id="trailName" aria-busy="true">${escapeHtml(name)}</h1>`);
  // The words sit in the About card, where the app writes the walk's own
  // description; before the scripts run, the card reads as the walk's page.
  html = html.replace('<p id="matchDescription" style="margin-top:0;"></p>',
    m => `<div class="orma-prefill" data-orma-prefill>\n${prefill}\n            </div>\n            ${m}`);
  if (!html.includes(`<base href="${base}">`) || !html.includes('rel="canonical"') || !html.includes('data-orma-prefill')
    || !html.includes(`>${escapeHtml(name)}</h1>`)) throw new Error(`trail page: could not build ${lang}/${slug}`);
  return html;
}

// ---------------------------------------------------------------
// 1b. Language
//
// Every trail has an English page at trails/<slug>.html and an Italian one at
// it/trails/<slug>.html, written by the same templates. Fixed wording goes
// through L() with the English sentence and its {vars}: the English is its own key in the
// phrase table i18n-phrases-it.js (window.ORMA_PHRASES_IT), and a sentence
// with no Italian entry stays English. A trail's own words come from
// data/trail-text-it/<id>.js, keyed the same way (scripts/trail-text-it.js).
// The key passed to L() is always a plain string literal so it can be
// collected for translation.
// ---------------------------------------------------------------
const IT_DIR = 'it';
let LANG = 'en';
let TRAIL_TEXT = null;
let TRAIL_PLAIN = null;
let PHRASES_IT = null;
const TRAIL_TEXT_CACHE = new Map();
const hasOwn = (object, key) => !!object && Object.prototype.hasOwnProperty.call(object, key);

function runForWindowTable(file, name){
  if (!fs.existsSync(file)) return {};
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: file });
  return context.window[name] || {};
}

function phrasesIt() {
  if (PHRASES_IT) return PHRASES_IT;
  // ORMA_EXTRA_PHRASES lists JSON {English: Italian} files (path-delimited),
  // for trying out Italian that is not yet in the assembled table. The table
  // wins where both have a sentence.
  const extra = String(process.env.ORMA_EXTRA_PHRASES || '').split(path.delimiter).filter(Boolean)
    .reduce((all, file) => Object.assign(all, JSON.parse(fs.readFileSync(file, 'utf8'))), {});
  PHRASES_IT = Object.assign(extra, runForWindowTable(path.join(ROOT, 'i18n-phrases-it.js'), 'ORMA_PHRASES_IT'));
  return PHRASES_IT;
}

// Each walk's name for Italian readers, by trail id (i18n-trail-names-it.js).
let NAMES_IT = null;
function nm(t) {
  if (LANG !== 'it' || !t) return t && t.name;
  if (!NAMES_IT) NAMES_IT = runForWindowTable(path.join(ROOT, 'i18n-trail-names-it.js'), 'ORMA_TRAIL_NAMES_IT');
  return NAMES_IT[t.id] || t.name;
}

function trailTextIt(id) {
  if (!TRAIL_TEXT_CACHE.has(id)) {
    TRAIL_TEXT_CACHE.set(id, runForWindowTable(path.join(ROOT, 'data', 'trail-text-it', `${id}.js`), 'ORMA_TRAIL_TEXT_IT'));
  }
  return TRAIL_TEXT_CACHE.get(id);
}

// One pass, so a value that happens to contain "{word}" is never filled again.
function fillVars(text, vars) {
  if (!vars) return text;
  return String(text).replace(/\{(\w+)\}/g, (match, key) => (hasOwn(vars, key) ? String(vars[key]) : match));
}

/** The walk-in from the start to the walk, when the owner asked for it to be
 *  named under Where to start (data/start-access-paths.json, overCap). */
function accessStartLine(t) {
  const access = t.accessPath;
  if (!access || !access.startLine || !Number.isFinite(access.lengthM) || !Number.isFinite(access.climbM)) return '';
  const d = accessDistanceWords(access.lengthM);
  return `\n    <p>${L('From the start it’s about {distance} on foot and {climb} m up to the walk. This is not included in the walk’s figures.', { distance: `${num(d.value)} ${d.unit}`, climb: Math.round(access.climbM / 10) * 10 })}</p>`;
}

/** Fixed wording in the page's language. The English sentence is the key. */
function L(text, vars) {
  const table = LANG === 'it' ? phrasesIt() : null;
  const filled = fillVars(hasOwn(table, text) && table[text] ? table[text] : text, vars);
  return LANG === 'it' ? italianEuphony(filled) : filled;
}

/** "a" before a month that starts with a: "da marzo ad aprile". The month
 *  comes in through a {placeholder}; only before the same vowel ("a ottobre").
 *  i18n.js does the same in the app. */
function italianEuphony(text) {
  return String(text).replace(/(^|[^\p{L}])([Aa]) ([Aa](?:prile|gosto|pr|go))\b/gu, '$1$2d $3');
}

/** A trail's own text in the page's language, English when not translated. */
function tr(text) {
  if (typeof text !== 'string') return text;
  // The plain wording (data/trail-plain) wins, as in i18n.js trailText.
  if (TRAIL_PLAIN && hasOwn(TRAIL_PLAIN[LANG], text)) return TRAIL_PLAIN[LANG][text];
  if (LANG !== 'it') return text;
  return (hasOwn(TRAIL_TEXT, text) && TRAIL_TEXT[text]) || text;
}

const IT_NUMBER = new Intl.NumberFormat('it-IT', { maximumFractionDigits: 6 });
/** A number as the page's language writes it: 5.2 in English, 5,2 in Italian. */
// Kilometres read to one decimal: a nearby walk once showed as "9.528 km".
function km(value) {
  const n = Number(value);
  return num(Number.isFinite(n) && typeof value !== 'string' ? Math.round(n * 10) / 10 : value);
}

// Heights and metres over a thousand read "1,301 m" in English, as the app
// page writes them; the page had "1301 m" beside "1,094 m" (4 Dec).
const EN_NUMBER = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 6 });
function num(value) {
  if (LANG !== 'it') {
    const n = typeof value === 'number' ? value : (typeof value === 'string' && /^\d{4,}$/.test(value.trim()) ? Number(value) : NaN);
    return Number.isInteger(n) && n >= 1000 ? EN_NUMBER.format(n) : value;
  }
  if (typeof value === 'number' && Number.isFinite(value)) return IT_NUMBER.format(value);
  if (typeof value === 'string' && /^-?\d+(\.\d+)?$/.test(value.trim())) return IT_NUMBER.format(Number(value));
  return value;
}

/**
 * Renders `fn` in `lang`. The shared modules this page borrows sentences from
 * (route-guidance-sources.js, trail-photo-provenance.js) translate through
 * window.DoloPawsI18n.phrase when it exists, so for an Italian page the
 * generator lends them its own phrase lookup for the length of the call.
 */
function inLanguage(lang, trailId, fn) {
  const previous = { LANG, TRAIL_TEXT };
  LANG = lang === 'it' ? 'it' : 'en';
  TRAIL_TEXT = LANG === 'it' && trailId ? trailTextIt(trailId) : null;
  const hook = LANG === 'it';
  const hadWindow = typeof globalThis.window !== 'undefined';
  const win = hadWindow ? globalThis.window : {};
  const hadI18n = hook && hasOwn(win, 'DoloPawsI18n');
  const previousI18n = hook ? win.DoloPawsI18n : undefined;
  if (hook) {
    win.DoloPawsI18n = { phrase: (text, vars) => L(text, vars) };
    if (!hadWindow) globalThis.window = win;
  }
  try {
    return fn();
  } finally {
    if (hook) {
      if (hadI18n) win.DoloPawsI18n = previousI18n;
      else delete win.DoloPawsI18n;
      if (!hadWindow) delete globalThis.window;
    }
    LANG = previous.LANG;
    TRAIL_TEXT = previous.TRAIL_TEXT;
  }
}

// Sentences of a trail text, for lining an English value up with its Italian.
function sentencesOf(text) {
  return String(text || '').trim().split(/(?<=[.!?…])\s+(?=[A-ZÀ-ÖØ-Þ“"'(])/u).filter(Boolean);
}

/**
 * The Italian of a directions line whose source sentence the page took off
 * (route-guidance-sources.js splitSources). The trail's table holds the whole
 * value, source sentence included, so the Italian drops the sentence at the
 * same place; when the two do not line up sentence for sentence, English.
 */
function trStripped(original, stripped) {
  if (TRAIL_PLAIN && hasOwn(TRAIL_PLAIN[LANG], original)) return TRAIL_PLAIN[LANG][original];
  if (LANG !== 'it') return stripped;
  const direct = tr(stripped);
  if (direct !== stripped || original === stripped) return direct;
  const whole = tr(original);
  if (whole === original) return stripped;
  const english = sentencesOf(original);
  const italian = sentencesOf(whole);
  if (english.length !== italian.length) return stripped;
  const sourceSentences = new Set(routeGuidanceSources.SOURCES.flatMap(source => source.sentences));
  const kept = italian.filter((sentence, index) => !sourceSentences.has(english[index]));
  return kept.length && kept.length < italian.length ? kept.join(' ') : stripped;
}

// ---------------------------------------------------------------
// 1. Load trail data exactly the way the browser does: concatenate
//    the scripts so they share one scope, then hand back `trails`.
// ---------------------------------------------------------------
function loadTrails() {
  return loadProductionTrails(ROOT);
}

// ---------------------------------------------------------------
// 2. Helpers
// ---------------------------------------------------------------
function escapeHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function slugify(name) {
  return String(name)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // strip accents
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function truncate(s, n) {
  // One line. A published description is two paragraphs joined by a blank line,
  // and a meta tag carrying a literal newline is a meta tag with a line break
  // in the middle of the search snippet.
  s = String(s || '').replace(/\s+/g, ' ').trim();
  if (s.length <= n) return s;
  return s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…';
}

/**
 * The search description of a walk whose own words are short. "A loop from Eno
 * through the woods." is enough on the page, where the figures stand beside it,
 * and too little in a list of search results, so there the figures follow it.
 */
function withSearchFigures(text, t) {
  const words = String(text || '').trim();
  if (!words || words.length >= 80 || !(t.distance > 0)) return words;
  const it = LANG === 'it';
  const time = t.hours > 0 ? routeReturn.formatDuration(t.hours) : '';
  return `${words} ${[
    `${km(t.distance)} km`,
    t.elevation > 0 ? `${num(t.elevation)} m ${it ? 'di salita' : 'of climbing'}` : '',
    time ? `${it ? 'circa' : 'about'} ${time} ${it ? 'a piedi' : 'on foot'}` : '',
  ].filter(Boolean).join(', ')}.`;
}

/**
 * A description as paragraphs.
 *
 * The published copy is "About the trail" and "Why it suits dogs" joined by a
 * blank line. Printed into one `<p>` it ran the two together with a raw newline
 * in the middle, which a browser renders as a single space: two paragraphs of
 * editorial copy arriving as one run-on block.
 */
function paragraphs(text) {
  return String(text || '')
    .split(/\n\s*\n+/)
    .map(part => part.replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .map(part => `<p>${escapeHtml(part)}</p>`)
    .join('\n  ');
}

function safetyClass(level) {
  if (level === 'low-risk') return 'safety-low';
  if (level === 'moderate') return 'safety-moderate';
  return 'safety-caution';
}

function safetyLabel(level) {
  if (level === 'low-risk') return L('Low risk');
  if (level === 'moderate') return L('Moderate risk');
  return L('Higher risk');
}

function displaySafetyLabel(t) {
  return safetyLabel(t.safetyLevel);
}

// These two mirror `waterPointLabel` and `startPointLabel` in trail-trust.js,
// which the app renders with. They keyed off curation instead of off the
// category review, and curation is not a review: a trail published with its
// directions established and its water never researched would have had its
// mapped points titled as reviewed water and the caveat taken off, and its
// start point printed with the raw "(OSM-verified access point)" wording and
// no "check current access" line. A test asserts the two agree for every trail
// in the catalogue, because this is a second copy and second copies drift.
const trailImported = t => !!t && t.curated === false;

// The label is translated first (data/trail-text-it), so the Italian forms of
// the importer's prefix and tag are trimmed too.
const plainStartLabel = label => String(label || 'route start')
  .replace(/^Start here\s*[,.:;—–-]*\s*/i, '')
  .replace(/^(?:Parti da qui|Partenza qui)\s*[,.:;—–-]*\s*/i, '')
  .replace(/^(?:Route start per OpenStreetMap|Partenza del percorso secondo OpenStreetMap)\s*[,.:;—–-]*\s*/i, '')
  .replace(/\s*\((?:OSM-verified access point|punto di accesso verificato su OSM)\)/gi, '')
  .replace(/OSM-verified/gi, 'mapped in OpenStreetMap');

// trail-trust.js `withoutOsmTag`: a reviewed point keeps its name, not the
// importer's "(OSM-verified ...)" tag.
const withoutOsmTag = label => String(label || '')
  .replace(/\s*\((?:OSM-verified|punto di accesso verificato su OSM)[^)]*\)/gi, '')
  .replace(/OSM-verified/gi, 'mapped in OpenStreetMap')
  .trim();

// The page's twin of waterLines in trail-trust.js: nearby fountains rounded
// to the same km print as one line with a count, not as repeats.
function displayWaterLines(t) {
  const lines = new Map();
  for (const point of Array.isArray(t.waterSources) ? t.waterSources : []) {
    if (!point) continue;
    const label = displayWaterLabel(t, point.label || point.name);
    const key = `${point.km}|${label}`;
    if (lines.has(key)) lines.get(key).count += 1;
    else lines.set(key, { km: point.km, label, count: 1 });
  }
  return [...lines.values()];
}

function displayWaterLabel(t, label) {
  const english = String(label || 'Water point')
    .replace(/Drinking water\s*\(OSM-verified location\)/i, 'Water point mapped in OpenStreetMap')
    .replace(/OSM-verified/gi, 'mapped in OpenStreetMap');
  // The two names the generator itself supplies are fixed wording; anything
  // else is the trail's own.
  const base = english === 'Water point' ? L('Water point')
    : english === 'Water point mapped in OpenStreetMap' ? L('Water point mapped in OpenStreetMap')
    : tr(english);
  if (!categoryVerified(t, 'water')) return L('{label}, availability can change', { label: base });
  return trailImported(t) ? base : tr(withoutOsmTag(label));
}

function displayStartLabel(t, label) {
  if (!categoryVerified(t, 'access') && !trailImported(t)) {
    return L('Suggested start, {label}. Check current access before travelling.', { label: tr(plainStartLabel(tr(label))) });
  }
  if (!trailImported(t)) return tr(withoutOsmTag(tr(label)));
  return L('Suggested start from map data, {label}. Check current access before travelling.', { label: tr(plainStartLabel(tr(label))) });
}

const REGION_LABEL = { dolomites: 'Dolomites, Italy', savoy: 'Savoy, France', frenchalps: 'French Alps, France', lombardy: 'Lombardy, Italy', friuli: 'Friuli Venezia Giulia, Italy', aosta: 'Valle d\'Aosta, Italy', piedmont: 'Piedmont, Italy', veneto: 'Veneto, Italy', liguria: 'Liguria, Italy', tyrol: 'Austrian Alps, Austria', switzerland: 'Switzerland', bavaria: 'Bavarian Alps, Germany', apennines: 'Apennines, Italy', provence: 'Provence & Côte d’Azur, France' };
const REGION_COUNTRY = { savoy: 'FR', tyrol: 'AT', switzerland: 'CH', bavaria: 'DE' };

// REGION_LABEL in the page's language (the browse index stays English).
function regionLabelText(region) {
  switch (region) {
    case 'savoy': return L('Savoy, France');
    case 'lombardy': return L('Lombardy, Italy');
    case 'friuli': return L('Friuli Venezia Giulia, Italy');
    case 'aosta': return L('Valle d\'Aosta, Italy');
    case 'piedmont': return L('Piedmont, Italy');
    case 'veneto': return L('Veneto, Italy');
    case 'liguria': return L('Liguria, Italy');
    case 'frenchalps': return L('French Alps, France');
    case 'provence': return L('Provence & Côte d’Azur, France');
    case 'tyrol': return L('Austrian Alps, Austria');
    case 'switzerland': return L('Switzerland');
    case 'bavaria': return L('Bavarian Alps, Germany');
    case 'apennines': return L('Apennines, Italy');
    default: return L('Dolomites, Italy');
  }
}

/**
 * One rule for the badge, shared with the app.
 *
 * This file had its own: "Verified by ORMA" once six categories were reviewed,
 * "Imported trail" otherwise, and no label in between. The app's rule has, since
 * #616, granted the seal only on the full eleven-check graduation. Measured
 * across the catalogue on 18 October 2026, the two disagreed about 22 live
 * pages: each showed a green Verified seal for a trail the app called Reviewed.
 * With the publication lane open the disagreement also ran the other way -- a
 * trail just published would read "Imported trail" on its own page.
 *
 * `evidenceContract.tierOf` is the rule both read now, and these are the words
 * trail-trust.js prints, so a card and a page say the same thing about the same
 * trail. A reviewed trail takes the muted pill and no icon, as it does in the
 * app, because the green tick is the seal.
 */
const TIER_BADGE = Object.freeze({
  verified: { label: 'Verified by ORMA', style: 'verified', icon: 'verified' },
  reviewed: { label: 'Reviewed by ORMA', style: 'neutral', icon: null },
  imported: { label: 'Not yet verified', style: 'imported', icon: 'imported' },
});

/**
 * The badge for a trail, by the same route trail-trust.js takes.
 *
 * `mapped` means "route reviewed", which reads as Reviewed by ORMA on a curated
 * listing and as an imported trail on one nobody has prepared -- two trails in
 * the catalogue are in that state, an uncurated record carrying a route audit,
 * and a table keyed on the contract tier alone called them reviewed.
 */
function badgeForTrail(t) {
  const tier = evidenceContract.tierOf(t);
  if (tier === 'field-verified' || tier === 'route-audited') return TIER_BADGE.verified;
  if (tier === 'mapped' && t && t.curated !== false) return TIER_BADGE.reviewed;
  return TIER_BADGE.imported;
}
// TIER_BADGE's words in the page's language.
function tierLabelText(tier) {
  if (tier === TIER_BADGE.verified) return L('Verified by ORMA');
  if (tier === TIER_BADGE.reviewed) return L('Reviewed by ORMA');
  return L('Not yet verified');
}

const REVIEW_CATEGORIES = ['water', 'heat', 'exposure', 'livestock', 'surfaceHazards', 'access'];
const GRADUATION_CATEGORIES = ['photo', 'route', 'routeNumbers', 'mapPoints', 'elevation', ...REVIEW_CATEGORIES];

function reviewProgress(t) {
  if (!t.verified || !Array.isArray(t.verified.categories)) return null;
  return REVIEW_CATEGORIES.filter(category => t.verified.categories.includes(category));
}

function graduationProgress(t) {
  if (!t.graduation || !Array.isArray(t.graduation.completed)) return null;
  const required = [...new Set([
    ...(Array.isArray(t.graduation.required) ? t.graduation.required : []),
    ...GRADUATION_CATEGORIES,
  ])];
  const completed = required.filter(check => t.graduation.completed.includes(check));
  return {
    completed: completed.length,
    total: required.length,
    verified: t.graduation.status === 'verified' && completed.length === required.length,
  };
}

function categoryVerified(t, category) {
  const progress = reviewProgress(t);
  // No recorded review means nothing is verified. See trail-trust.js.
  return progress !== null && progress.includes(category);
}

const IT_DATE = new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
function formatReviewDate(value) {
  if (LANG !== 'it') return evidenceContract.dateText(value);
  // evidenceContract.dateText's rule for a usable date, written the Italian way.
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return L('date unknown');
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? L('date unknown') : IT_DATE.format(date);
}

/**
 * The directions, on the page a search engine can read.
 *
 * ORMA establishes four answers about following a walk -- where to start, what
 * the numbers are, the order they come in, and where they change -- and they
 * reached only the app. A reader arriving from a search engine got a page that
 * said how far the walk was and nothing about how to walk it, while the answers
 * sat in the same record the page was built from.
 *
 * The title, the labels and the sentences are the app's, from
 * trail-blueprint.js, because this is the same card in a second renderer and
 * two renderers of one card is how a page and an app come to say different
 * things about the same walk. A test compares them for every trail that has
 * guidance.
 *
 * `status` is printed when the record carries one. The five walks published
 * before the pipeline wrote that field have none, and it is the sentence saying
 * whether ORMA confirmed how the numbers appear on local signs -- what a reader
 * standing at a junction needs, and not a thing to drop in silence.
 */
function directionsSection(t) {
  const guidance = t && t.routeNumberGuidance && typeof t.routeNumberGuidance === 'object'
    ? t.routeNumberGuidance : null;
  if (!guidance) {
    // No structured guidance and no trail numbers: the route audit's own
    // sentence, when it is one a walker can follow, in the app's words.
    const written = routeRefs.writtenDirections(t);
    if (!written.written || routeRefs.forTrail(t).length) return '';
    return `<h2>${L('How to follow this route')}</h2>
    <p><b>${L('Directions:')}</b> ${escapeHtml(tr(written.text))}</p>
    <p class="sp-route-source">${escapeHtml(auditDirectionsNote())}</p>`;
  }
  const [start, sequence, switches] = ['start', 'sequence', 'switches']
    .map(field => String(guidance[field] || '').trim());
  // All three or none: half a set of directions is worse than none, because the
  // reader cannot tell which part is missing.
  if (!start || !sequence || !switches) return '';
  const landmarkLed = guidance.mode === 'landmarks';
  const status = String(guidance.status || '').trim();
  const numbers = routeRefs.forTrail(t);
  const shields = numbers.length
    ? `<div class="sp-route-refs" aria-label="${L('Trail numbers in order')}">${numbers.map((ref, index) =>
      `${index ? '<span class="sp-route-ref-arrow" aria-hidden="true">\u2192</span>' : ''}`
      + `<span class="sp-route-ref">${escapeHtml(ref)}</span>`).join('')}</div>`
    : '';
  // A walk with no numbers, turn by turn: the steps take the place of the
  // Route and Key turns lines, each tagged with the source it rests on.
  const stepped = routeGuidanceSources.landmarkSteps(guidance);
  // Each value ends with where it came from; the page says that once, under
  // the lines, instead of after every one of them.
  const given = [
    ['Start', start],
    ...(status && !stepped ? [['Trail numbers', status]] : []),
    ...(stepped ? [] : [
      [landmarkLed ? 'Route' : 'Trail numbers and route', sequence],
      [landmarkLed ? 'Key turns' : 'Where to switch', switches],
    ]),
  ];
  const split = routeGuidanceSources.splitSources(given);
  const lines = split.lines.map(([label, text], index) => [label, trStripped(given[index][1], text)]).filter(([, text]) => text);
  // Styled here rather than in the page head, so only the pages that have
  // steps carry the rules for them.
  const steps = stepped
    ? `\n    <style>.sp-route-badge{display:inline-block;margin:6px 0 2px;padding:3px 10px;border-radius:8px;background:#FBF1DC;color:#6B4A12;font-size:13px;}`
      + '.sp-route-steps{display:grid;gap:8px;margin:10px 0;padding-left:22px;}.sp-route-steps li::marker{color:#B54835;font-weight:800;}'
      + `</style>
    <ol class="sp-route-steps">${stepped.steps.map(step => `<li>${escapeHtml(tr(step.text))}</li>`).join('')}</ol>`
    : '';
  return `<h2>${L('How to follow this route')}</h2>
    ${shields}${stepped ? `<p class="sp-route-badge">${escapeHtml(stepped.badge)}</p>` : ''}
    ${lines.filter(([label]) => !(label === 'Start' && stepped && routeGuidanceSources.startRepeatsFirstStep(start, stepped))).map(([label, text]) => label === 'Start' && /^Start\b/.test(text)
    // "Start: Start at …" read the word twice; the sentence's own first word
    // takes the bold instead (trail-blueprint.js does the same in the app).
    ? `<p><b>Start</b>${escapeHtml(text.slice(5))}</p>`
    : `<p><b>${escapeHtml(guidanceLabelText(label))}:</b> ${escapeHtml(text)}</p>`).join('\n    ')}${steps}`;
}

const ABOUT_ROWS_STYLE = '<style>.sp-about-rows{list-style:none;margin:6px 0 18px;padding:0;}.sp-about-rows li{display:flex;align-items:center;gap:12px;padding:8px 0;border-top:1px solid #EFEDE4;color:#56665A;}.sp-about-rows li b{color:#2E4034;margin-right:4px;}.sp-about-rows .orma-icon{width:28px;height:28px;flex:none;}</style>';

/** The lead or muzzle rule as the first dog row (data/trail-lead-lines.json). */
function leadRuleRow(t) {
  return t.leadRule ? `<li>${ormaIcons.print('lead')}<span><b>${escapeHtml(L(t.leadRule.title))}</b> ${escapeHtml(L(t.leadRule.text))}</span></li>` : '';
}

/** The same row on a walk that has no written guide yet. */
function leadRuleHtml(t) {
  return t.leadRule ? `\n  ${ABOUT_ROWS_STYLE}<h3>${L('Important for your dog')}</h3>\n  <ul class="sp-about-rows">${leadRuleRow(t)}</ul>` : '';
}

/**
 * About this walk and Your walk, step by step (owner's layout B, 9 Dec 2026),
 * for a walk written for that layout (data/trail-about.json). The app page
 * (trail-blueprint.js) draws the same two cards for every walk; a walk not in
 * the file keeps its description and the sections below on this page until it
 * is written.
 */
function aboutHtml(t) {
  if (!t.about) return '';
  const li = row => `<li>${ormaIcons.print(row.icon, row.care ? { mark: 'care' } : undefined)}`
    + `<span><b>${escapeHtml(tr(row.title))}</b> ${escapeHtml(tr(row.text))}</span></li>`;
  // Owner's Overview option B (10 Dec 2026): the summary, then the dog lines
  // in walking order with the km of each stretch (trail-along-the-way.js),
  // then the route's own rows. Snow and ice lines are in "When to go".
  const dogLines = alongTheWay.lines(t, t.about.dog || [], { words: tr, num, phrase: L });
  const placed = dogLines.some(row => row.ranges);
  const dogRows = leadRuleRow(t) + dogLines.map(row => `<li>${ormaIcons.print(row.icon, row.care ? { mark: 'care' } : undefined)}`
    + `<span><b>${row.ranges ? `km ${escapeHtml(alongTheWay.kmShort(row.ranges, num))} · ` : ''}${escapeHtml(row.title)}</b> ${escapeHtml(row.text)}</span></li>`).join('');
  const routeRows = (t.about.rows || []).map(li).join('');
  const section = (title, items) => (items ? `\n  <h3>${L(title)}</h3>\n  <ul class="sp-about-rows">${items}</ul>` : '');
  return `${ABOUT_ROWS_STYLE}\n  ${t.about.summary ? `<p>${escapeHtml(tr(t.about.summary))}</p>` : ''}`
    + section(placed ? 'For your dog, along the way' : 'Important for your dog', dogRows)
    + section('Route details', routeRows);
}

function hasWalkSteps(t) {
  return Boolean(t && (t.startDetails || (Array.isArray(t.walkSteps) && t.walkSteps.length) || t.signs));
}

function walkStepsSection(t) {
  const guidance = t.routeNumberGuidance && typeof t.routeNumberGuidance === 'object' ? t.routeNumberGuidance : null;
  const stepped = guidance ? routeGuidanceSources.landmarkSteps(guidance) : null;
  let steps = [];
  const written = Array.isArray(t.walkSteps) && t.walkSteps.length
    ? t.walkSteps.map(step => (typeof step === 'string' ? { text:step } : step))
    : null;
  // Named signs are part of the step's sentence (owner's option A, 9 Dec).
  if (written) steps = written.map(step => escapeHtml(tr(step.text)));
  else if (stepped) steps = stepped.steps.map(step => escapeHtml(tr(step.text)));
  else if (guidance) {
    const given = [['Route', guidance.sequence], ['Turns', guidance.switches]].filter(([, text]) => String(text || '').trim());
    const split = routeGuidanceSources.splitSources(given);
    steps = split.lines.map(([, text], index) => escapeHtml(trStripped(given[index][1], text))).filter(Boolean);
  } else {
    const written = routeRefs.writtenDirections(t);
    if (written.written) steps = [escapeHtml(tr(written.text))];
  }
  const numbers = routeRefs.forTrail(t);
  const look = numbers.length
    ? `<div class="sp-look"><span class="sp-look-k">${L('Look for')}</span><span class="sp-route-refs" aria-label="${L('Trail numbers in order')}">${numbers.map((ref, index) =>
      `${index ? '<span class="sp-route-ref-arrow" aria-hidden="true">\u2192</span>' : ''}<span class="sp-route-ref">${escapeHtml(ref)}</span>`).join('')}</span></div>`
    : t.signs
      // Drawn as it looks only once confirmed; else words in a plain chip.
      ? `<div class="sp-look"><span class="sp-look-k">${L('Look for')}</span><span class="sp-sign${t.signs.confirmed ? ` sp-sign--${escapeHtml(t.signs.kind)}` : ''}">${escapeHtml(tr(t.signs.text))}</span></div>`
      : written && written.some(step => /\b(?:signs?|signposts?|waymarks?)\b/i.test(step.text))
        ? ''
        : `<p class="sp-signs-gap">${L('We haven’t recorded the signs on this walk yet. Follow the line on the map.')}</p>`;
  const place = t.startDetails ? tr(t.startDetails.place) : displayStartLabel(t, (t.startPoint && t.startPoint.label) || '');
  const lines = t.startDetails ? (t.startDetails.lines || []).map(line => `<p class="sp-start-line"><b>${escapeHtml(tr(line.label))}</b> ${escapeHtml(tr(line.text))}</p>`).join('') : '';
  return `<style>.sp-walk{list-style:none;counter-reset:spstep;margin:8px 0;padding:0;display:grid;gap:10px;}.sp-walk>li{counter-increment:spstep;position:relative;padding-left:36px;}.sp-walk>li::before{content:counter(spstep);position:absolute;left:0;top:0;width:24px;height:24px;border-radius:50%;background:#E4EADF;color:#2E4034;font:800 13px/24px 'Inter',sans-serif;text-align:center;}.sp-walk>li.sp-walk-look{counter-increment:none;}.sp-walk>li.sp-walk-look::before{content:none;}.sp-step-k{margin:0 0 6px;font-weight:800;}.sp-start-line{margin:0 0 4px;color:#56665A;}.sp-start-line b{margin-right:6px;font-size:13px;}.sp-look{display:flex;flex-wrap:wrap;align-items:center;gap:10px;}.sp-look-k{font-size:13px;font-weight:700;color:#56665A;}.sp-sign{display:inline-block;font-weight:800;font-size:15px;}.sp-sign--waymark{padding:6px 12px;border-radius:10px;background:#EAF3F6;}.sp-sign--board{padding:6px 12px;padding-right:26px;border-radius:3px 0 0 3px;background:#F6CF6B;clip-path:polygon(0 0,calc(100% - 14px) 0,100% 50%,calc(100% - 14px) 100%,0 100%);}.sp-signs-gap{margin:0;padding:10px 12px;border:1px solid #DEDDD0;border-left:4px solid #8A5A16;border-radius:12px;background:#fff;}</style>
    <h2>${L('Your walk, step by step')}</h2>
    <ol class="sp-walk"><li><p class="sp-step-k">${escapeHtml(LANG === 'it' ? italianStart.heading(place) : L('Start at {place}', { place }))}</p>${lines}${accessStartLine(t)}</li>
    ${look ? `<li class="sp-walk-look">${look}</li>` : ''}${steps.map(step => `<li>${step}</li>`).join('')}</ol>`;
}

// The audit note is trail-route-refs.js's sentence; the page carries its
// Italian while the sentence is the one translated.
function auditDirectionsNote() {
  const english = routeRefs.AUDIT_DIRECTIONS_NOTE;
  return english === 'Follow the line on the map and the local signs.'
    ? L('Follow the line on the map and the local signs.')
    : english;
}

// The labels of the directions lines (trail-blueprint.js labelText).
function guidanceLabelText(label) {
  switch (label) {
    case 'Start': return L('Start');
    case 'Trail numbers': return L('Trail numbers');
    case 'Trail numbers and route': return L('Trail numbers and route');
    case 'Route': return L('Route');
    case 'Where to switch': return L('Where to switch');
    case 'Key turns': return L('Key turns');
    default: return label;
  }
}

// Valley hub guides (add here as new area guides are published)
const VALLEY_GUIDES = {
  // Val Gardena and Lago di Braies area pages retired 10 Dec 2026 (owner).
};

// ---------------------------------------------------------------
// 2b. Per-trail visuals & computed copy (all derived from data, //     nothing invented; sections skip cleanly when data is absent)
// ---------------------------------------------------------------

// Inline SVG of the route line, same idea as the browse-page cards.
function routeSvg(t) {
  if (!Array.isArray(t.path) || t.path.length < 2) return '';
  const lats = t.path.map((p) => p[0]);
  const lngs = t.path.map((p) => p[1]);
  const minLat = Math.min(...lats), maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs), maxLng = Math.max(...lngs);
  const W = 640, H = 280, pad = 24;
  const spanLat = (maxLat - minLat) || 1e-4;
  const spanLng = (maxLng - minLng) || 1e-4;
  const s = Math.min((W - pad * 2) / spanLng, (H - pad * 2) / spanLat);
  const pts = t.path.map(([lat, lng]) =>
    `${(pad + (lng - minLng) * s + (W - pad * 2 - spanLng * s) / 2).toFixed(1)},${(pad + (maxLat - lat) * s + (H - pad * 2 - spanLat * s) / 2).toFixed(1)}`
  ).join(' ');
  const [sx, sy] = pts.split(' ')[0].split(',');
  return `<svg class="sp-route" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHtml(L('Route shape of {name}', { name: nm(t) }))}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${W}" height="${H}" rx="12" fill="#E7ECE3"/>
    <polyline points="${pts}" fill="none" stroke="#2E4034" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${sx}" cy="${sy}" r="6" fill="#2E4034" stroke="#fff" stroke-width="2"/>
  </svg>`;
}

const RESPONSIVE_PHOTOS = {
  'images/lago-di-braies.webp': { widths:[480, 900], fallback:'images/lago-di-braies.jpg' },
  'images/lago-di-carezza.webp': { widths:[480, 900], fallback:'images/lago-di-carezza.jpg' },
  'images/boucle-du-marais-des-chassettes.webp': { widths:[480, 960, 1280], fallback:'images/boucle-du-marais-des-chassettes.jpg' },
  'images/itineraire-decouverte-de-la-nature.webp': { widths:[480, 960, 1280], fallback:'images/itineraire-decouverte-de-la-nature.jpg' },
};

function remoteAsset(value) {
  return /^https?:\/\//i.test(String(value || '').trim());
}

// From trails/ the site root is one folder up; from it/trails/ it is two.
const rootPrefix = () => (LANG === 'it' ? '../../' : '../');

function trailPageAssetUrl(value) {
  const asset = String(value || '').trim();
  return remoteAsset(asset) ? asset : `${rootPrefix()}${asset.replace(/^\/+/, '')}`;
}

function publicAssetUrl(value) {
  const asset = String(value || '').trim();
  return remoteAsset(asset) ? asset : `${BASE_URL}/${asset.replace(/^\/+/, '')}`;
}

// Wikimedia Commons serves the full original (5,400px for Lago di Braies)
// unless asked for a width; 1200 returns its 1,280px thumbnail.
function sizedRemotePhoto(url) {
  if(!/^https:\/\/commons\.wikimedia\.org\/wiki\/Special:(?:Redirect\/file|FilePath)\//i.test(url)) return url;
  if(/[?&]width=/.test(url)) return url;
  return `${url}${url.includes('?') ? '&' : '?'}width=1200`;
}

// The photo is the first thing under the title, on screen as the page opens,
// so it is not lazy-loaded: a lazy photo there stayed a blank box until the
// reader scrolled.
function photoHtml(t) {
  if(!t.imageIcon) return '';
  const responsive = RESPONSIVE_PHOTOS[t.imageIcon];
  const alt = tr(t.imageAlt) || nm(t);
  if(!responsive) return `<img class="sp-img" src="${escapeHtml(sizedRemotePhoto(trailPageAssetUrl(t.imageIcon)))}" alt="${escapeHtml(alt)}" fetchpriority="high" decoding="async">`;
  const stem = t.imageIcon.replace(/\.webp$/, '');
  const srcset = responsive.widths.map((width, index) => {
    const source = width === 900 ? t.imageIcon : `${stem}-${width}.webp`;
    return `${rootPrefix()}${source} ${width}w`;
  }).join(', ');
  return `<picture>
    <source type="image/webp" srcset="${srcset}" sizes="(max-width: 760px) 100vw, 1100px">
    <img class="sp-img" src="${rootPrefix()}${responsive.fallback}" alt="${escapeHtml(alt)}" fetchpriority="high" decoding="async">
  </picture>`;
}

function photoCreditHtml(t){
  if(!t.imageIcon)return '';
  const credit=photoProvenance.heroCredit(t,tr);if(!credit)return '';
  // "Photo: Martin Kraft · CC BY-SA 4.0" under the photo (4 Dec): the name
  // links to the photo's page and the licence to its terms, as quiet links.
  // Creator and licence stay, as the licence asks.
  const quiet=(href,text,rel)=>`<a class="q-src" href="${escapeHtml(href)}" rel="${rel}">${escapeHtml(text)}</a>`;
  let content=credit.url?quiet(credit.url,credit.label,'noopener nofollow'):escapeHtml(credit.label);
  if(t.imageCreator&&t.imageLicence&&!credit.notAPhoto){
    const creator=credit.url?quiet(credit.url,t.imageCreator,'noopener nofollow'):escapeHtml(t.imageCreator);
    const licence=t.imageLicenceUrl?quiet(t.imageLicenceUrl,t.imageLicence,'license noopener'):escapeHtml(t.imageLicence);
    content=`${L('Photo:')} ${creator} <span aria-hidden="true">·</span> ${licence}`;
  }
  return `<div class="sp-photo-credit"><div class="sp-photo-credit__body">${content}</div></div>`;
}

// Inline SVG of the elevation profile.
function elevSvg(t) {
  const ep = t.elevationProfile;
  if (!Array.isArray(ep) || ep.length < 2) return '';
  const kms = ep.map((p) => p.km), els = ep.map((p) => p.elev);
  const minE = Math.min(...els), maxE = Math.max(...els);
  const maxK = Math.max(...kms) || 1;
  const spanE = (maxE - minE) || 1;
  const W = 640, H = 150, padX = 34, padY = 18;
  const X = (km) => padX + (km / maxK) * (W - padX * 2);
  const Y = (e) => padY + (1 - (e - minE) / spanE) * (H - padY * 2);
  const line = ep.map((p, i) => `${i ? 'L' : 'M'}${X(p.km).toFixed(1)},${Y(p.elev).toFixed(1)}`).join(' ');
  const area = `${line} L${X(maxK).toFixed(1)},${H - padY} L${padX},${H - padY} Z`;
  return `<figure class="sp-elev">
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${L('Elevation profile: {min} to {max} m', { min: num(minE), max: num(maxE) })}" xmlns="http://www.w3.org/2000/svg">
      <path d="${area}" fill="#2E4034" opacity="0.12"/>
      <path d="${line}" fill="none" stroke="#2E4034" stroke-width="2.5" stroke-linejoin="round"/>
      <text x="${padX}" y="${padY - 5}" font-size="12" fill="#666">${L('{m} m', { m: num(maxE) })}</text>
      <text x="${padX}" y="${H - 4}" font-size="12" fill="#666">${L('{m} m', { m: num(minE) })}</text>
      <text x="${W - padX}" y="${H - 4}" font-size="12" fill="#666" text-anchor="end">${L('{km} km', { km: num(maxK) })}</text>
    </svg>
    <figcaption class="sp-src">${L('Elevation profile: lowest {min} m, highest {max} m.', { min: num(minE), max: num(maxE) })}</figcaption>
  </figure>`;
}

function highestPoint(t) {
  const ep = t.elevationProfile;
  if (!Array.isArray(ep) || !ep.length) return null;
  return Math.max(...ep.map((p) => p.elev));
}

// The season at a glance, beside the walk's other tags: its best months, and
// "Out of season" when this month is not one of them. The page is built once
// and read all year, so the tag carries the twelve answers and the script
// under the tags shows it in the reader's month.
function seasonTagsHtml(t) {
  const best = seasonWords.bestTime(t.season);
  if (!best) return '';
  // "Out of season · back in June": one tag per month the walk comes back in,
  // each marked for the months it answers.
  const backs = seasonWords.MONTH_NAMES.map((_, i) => seasonWords.backInSeason(t.season, i + 1));
  const out = [...new Set(backs.filter(Boolean))].map((back) => {
    const months = backs.map((b) => (b === back ? 1 : 0)).join('');
    return `<span class="dp-badge sp-tag sp-tag--out" data-season-out="${months}" hidden><span>${escapeHtml(L('Out of season · back in {month}', { month: seasonWords.monthName(back) }))}</span></span>`;
  }).join('\n    ');
  // Seasonal risks to dogs, each shown only in its months, the same way.
  const dog = ((t.season && t.season.dogSeasons) || []).map((risk) => {
    const months = seasonWords.MONTH_NAMES.map((_, i) => (risk.months.includes(i + 1) ? 1 : 0)).join('');
    return `<span class="dp-badge sp-tag sp-tag--dog" data-season-out="${months}" hidden><span>${escapeHtml(L(seasonWords.DOG_SEASON_TAGS[risk.kind]))}</span></span>`;
  }).join('\n    ');
  // "Sunny in winter" or "Little winter sun", from November to February.
  const sunTag = seasonWords.winterSunTag(t.season, 1);
  const sunMonths = seasonWords.MONTH_NAMES.map((_, i) => (seasonWords.WINTER_SUN_MONTHS.includes(i + 1) ? 1 : 0)).join('');
  const sun = sunTag
    ? `<span class="dp-badge sp-tag sp-tag--sun sp-tag--sun-${sunTag.kind}" data-season-out="${sunMonths}" hidden><span>${escapeHtml(L(sunTag.kind === 'sunny' ? 'Sunny in winter' : 'Little winter sun'))}</span></span>`
    : '';
  // Audit 6: one season chip. In season it reads "In season · June to
  // October", shown only in those months; out of season the tag above says
  // when the walk is back. A walk good all year says so all year.
  const range = seasonWords.bestRange(t.season);
  const inMonths = seasonWords.MONTH_NAMES.map((_, i) => (seasonWords.outOfSeason(t.season, i + 1) ? 0 : 1)).join('');
  const bestChip = range === 'all-year'
    ? `<span class="dp-badge sp-tag sp-tag--best"><span>${escapeHtml(L('Good all year'))}</span></span>`
    : `<span class="dp-badge sp-tag sp-tag--best" data-season-out="${inMonths}" hidden><span>${escapeHtml(L('In season · {range}', { range }))}</span></span>`;
  return `${out}
    ${bestChip}
    ${dog}
    ${sun}
    <script>(function(){var m=new Date().getMonth();document.querySelectorAll('.sp-tag[data-season-out]').forEach(function(tag){if(tag.getAttribute('data-season-out').charAt(m)==='1')tag.hidden=false;});})();</script>`;
}

// Short days: sunset today and the latest start, filled in the reader's
// browser by daylight.js from October to March. Hidden until then.
function daylightHtml(t) {
  if (!Number.isFinite(Number(t.lat)) || !Number.isFinite(Number(t.lng)) || !t.hours) return '';
  const template = L('Short days: sunset today is at {sunset}. To finish in daylight, set off by {start} at the latest; in a deep valley it gets dark sooner.');
  return `<p class="sp-daylight" hidden data-lat="${escapeHtml(String(t.lat))}" data-lng="${escapeHtml(String(t.lng))}" data-hours="${escapeHtml(String(t.hours))}" data-template="${escapeHtml(template)}"></p>`;
}

// "When to go": the walk's months as its board publishes them, or the snowy
// months estimated from its high point, and the stretches mapped as ski runs.
// The page is built once and read all year, so the month a reader is in is
// marked by the script underneath, from notes written here for every month.
// No hidden links (owner, 14 Dec 2026): the sentences are plain text. Only
// the dog sentences cite their sources, openly, in one small line: each
// publisher once, its short name (up to the first comma) as the link, the
// full name and date in the link's title. Same as trail-blueprint.js.
function dogSourcesHtml(risks) {
  const seen = new Set();
  const links = [];
  (risks || []).forEach((risk) => (risk.sources || []).forEach((source) => {
    if (!source || !/^https?:\/\//.test(source.url || '')) return;
    const name = String(source.label || '').split(',')[0].trim();
    if (!name || seen.has(name)) return;
    seen.add(name);
    links.push(`<a href="${escapeHtml(source.url)}" title="${escapeHtml(seasonWords.sourceTitle(source))}" rel="noopener">${escapeHtml(name)}</a>`);
  }));
  return links.length ? `\n    <p class="sp-sources">${L('Sources:')} ${links.join(' · ')}</p>` : '';
}

function seasonHtml(t) {
  const words = seasonWords.describe(t.season, num);
  if (!words || (!words.kind && !words.winter.length && !words.lifts.length && !words.dogSeasons.length)) {
    const rows = (t.about && t.about.when) || [];
    return rows.length ? `<section class="sp-season" id="season">
    <h2>${L('When to go')}</h2>
    ${rows.map((row) => `<p><b>${escapeHtml(tr(row.title))}</b> ${escapeHtml(tr(row.text))}</p>`).join('\n    ')}
  </section>` : '';
  }
  const notes = seasonWords.MONTH_NAMES.map((_, i) => seasonWords.nowNote(t.season, i + 1));
  const warn = seasonWords.MONTH_NAMES.map((_, i) => (seasonWords.outOfSeason(t.season, i + 1) ? 1 : 0));
  const strip = words.strip.length
    ? `<ol class="sp-months" aria-label="${escapeHtml(L('Months of the year'))}">${words.strip
      .map((m) => `<li class="sp-month sp-month--${m.state}" data-month="${m.month}"><span aria-hidden="true">${escapeHtml(m.initial)}</span><span class="sp-vh">${escapeHtml(m.name)}: ${escapeHtml((words.legend.find(([state]) => state === m.state) || [])[1] || '')}</span></li>`)
      .join('')}</ol>
    <p class="sp-month-key" aria-hidden="true">${words.legend.map(([state, label]) => `<span class="sp-key sp-key--${state}"></span>${escapeHtml(label)}`).join(' ')}</p>`
    : '';
  const winter = words.winter.length
    ? `<p>${words.winter.map(escapeHtml).join(' ')} ${escapeHtml(words.winterNote)}</p>`
    : '';
  const lifts = words.lifts.map((lift) => `<p>${escapeHtml(lift.line)}</p>`).join('\n    ');
  const winterSun = words.winterSun
    ? `<p>${escapeHtml(L('Winter sun: '))}${escapeHtml(words.winterSun.line)}</p>`
    : '';
  const written = ((t.about && t.about.when) || []).map((row) => `<p><b>${escapeHtml(tr(row.title))}</b> ${escapeHtml(tr(row.text))}</p>`).join('\n    ');
  const dog = words.dogSeasons.length
    ? `<h3 class="sp-season-dog">${L('For your dog')}</h3>
    ${words.dogSeasons.map((risk) => `<p>${escapeHtml(risk.line)}</p>`).join('\n    ')}${dogSourcesHtml(words.dogSeasons)}`
    : '';
  return `<section class="sp-season" id="season" data-season-notes="${escapeHtml(JSON.stringify(notes))}" data-season-warn="${warn.join('')}">
    <h2>${L('When to go')}</h2>
    <p class="sp-season-now" hidden></p>
    ${daylightHtml(t)}
    ${strip}
    ${words.line ? `<p${words.kind === 'snow' && t.season.snow ? ` class="sp-season-range" data-snow-months="${escapeHtml((t.season.snow.months || []).join(','))}"` : ''}>${escapeHtml(words.line)}</p>` : ''}
    ${lifts}
    ${written}
    ${winter}
    ${winterSun}
    ${dog}
  </section>
  <script>
  (function(){
    var box = document.getElementById('season');
    if(!box) return;
    var m = new Date().getMonth();
    var notes = []; try{ notes = JSON.parse(box.getAttribute('data-season-notes')); }catch(e){}
    var li = box.querySelector('[data-month="' + (m + 1) + '"]');
    if(li) li.classList.add('sp-month--now');
    var note = box.querySelector('.sp-season-now');
    if(note && notes[m]){
      note.textContent = notes[m];
      if((box.getAttribute('data-season-warn') || '').charAt(m) === '1') note.classList.add('sp-season-now--warn');
      note.hidden = false;
      // In a snowy month the note already says it; the range line would repeat it.
      var range = box.querySelector('.sp-season-range');
      if(range && (',' + range.getAttribute('data-snow-months') + ',').indexOf(',' + (m + 1) + ',') !== -1) range.hidden = true;
    }
  })();
  </script>`;
}

function isLoop(t) {
  if (!Array.isArray(t.path) || t.path.length < 3) return null;
  const a = t.path[0], b = t.path[t.path.length - 1];
  const dLat = (a[0] - b[0]) * 111320;
  const dLng = (a[1] - b[1]) * 111320 * Math.cos((a[0] * Math.PI) / 180);
  return Math.sqrt(dLat * dLat + dLng * dLng) < 120;
}

// The one way / there and back switch on a static page: two radio buttons,
// then one facts grid for each version; CSS shows the grid whose button is
// checked, so it works without scripts. Checked first is the version the
// source describes.
function routeViewFactsHtml(t, factsFor) {
  const VIEWS = routeReturn.VIEWS;
  const source = routeReturn.sourceView(t);
  const oneWay = source === VIEWS.ONE_WAY ? t : routeReturn.oneWayLeg(t);
  const back = source === VIEWS.OUT_AND_BACK ? t : routeReturn.outAndBack(t);
  const radio = (id, view, label) => `<input type="radio" class="sp-vh sp-view-input" name="sp-route-view" id="${id}" value="${view}"${view === source ? ' checked' : ''}><label class="sp-view-btn" for="${id}">${label}</label>`;
  return `<div class="sp-route-view" role="radiogroup" aria-label="${escapeHtml(L('Show the figures for'))}">
    ${radio('spViewOneWay', VIEWS.ONE_WAY, L('One way'))}${radio('spViewBack', VIEWS.OUT_AND_BACK, L('There and back'))}
    <div class="sp-facts sp-facts--one-way">
      ${factsFor(oneWay)}
    </div>
    <div class="sp-facts sp-facts--back">
      ${factsFor(back)}
    </div>
    <p class="sp-src sp-view-note sp-view-note--one-way">${L('Ends away from the start: plan a lift, bus or second car back.')}</p>
    <p class="sp-src sp-view-note sp-view-note--back">${L('Back the same way on the same path.')}</p>
  </div>`;
}

// A short, factual "at a glance" paragraph for imported trails, so the 147
// OSM pages read differently from one another. Every clause is computed
// from the trail's own data; sentence choice is keyed to the data, not random.
function atAGlance(t) {
  const bits = [];
  const loop = isLoop(t);
  const gain = typeof t.elevation === 'number' ? t.elevation : null;

  // The stored shape wins over the line's ends: an out-and-back line also
  // closes on its start, and is not a loop.
  if (t.routeShape === 'out-and-back') bits.push(L('This is an out-and-back walk: you come back the same way you went up, so you can turn round at any point'));
  else if (loop === true) bits.push(L('This is a true loop: it closes back on its own start point, so there\'s no return leg to plan'));
  else if (loop === false) bits.push(L('This is a point-to-point route, so plan the return: retrace your steps or check local buses'));

  if (gain !== null) {
    const m = num(gain);
    if (gain < 150) bits.push(L('with only {m} m of climbing, it\'s one of the gentler options in the area for older dogs or hot days', { m }));
    else if (gain < 400) bits.push(L('the {m} m of climbing is steady rather than steep, a fair ask for most fit dogs', { m }));
    else if (gain < 700) bits.push(L('{m} m of gain over {km} km is a real climb: budget rests, and halve expectations for short-legged dogs', { m, km: num(t.distance) }));
    else bits.push(L('{m} m of climbing makes this a big physical day, for conditioned dogs only, with turn-back discipline', { m }));
  }

  // Water/hut counts are NOT repeated here: the dedicated sections below
  // list them. Only the absence of water is called out (no section then).
  const w = Array.isArray(t.waterSources) ? t.waterSources.length : 0;
  if (w === 0) bits.push(L('no water points are mapped on this route, so carry everything your dog will drink'));

  if (!bits.length) return '';
  const text = bits.join('; ') + '.';
  return `<h2>${L('At a glance')}</h2>
    <p>${text.charAt(0).toUpperCase() + text.slice(1)}</p>`;
}

// Up to 4 other trails in the same valley (fill from region if needed).
function nearbySection(t, slug, all) {
  const sameValley = all.filter((o) => o.slug !== slug && o.valley === t.valley);
  const sameRegion = all.filter((o) => o.slug !== slug && o.region === t.region && o.valley !== t.valley);
  const picks = sameValley.slice(0, 4);
  for (const o of sameRegion) { if (picks.length >= 4) break; picks.push(o); }
  if (!picks.length) return '';
  const items = picks.map((o) =>
    `<a class="sp-near" href="${rootPrefix()}trail.html?id=${encodeURIComponent(o.slug || o.id)}">
        <span class="sp-near-name">${escapeHtml(nm(o))}</span>
        <span class="sp-near-meta"><span class="dp-badge dp-badge--${o.safetyLevel}"><span data-dp-icon="${o.safetyLevel === 'low-risk' ? 'verified' : 'warning'}" data-dp-icon-size="13" aria-hidden="true"></span><span>${displaySafetyLabel(o)}</span></span> ${L('{km} km', { km: km(o.distance) })}</span>
      </a>`
  ).join('\n      ');
  const hub = VALLEY_GUIDES[t.valley];
  const hubLine = hub
    ? `\n    <p>${L('Planning a few days here? Read our area guide: {link}.', { link: `<a href="${hub.href}">${escapeHtml(hub.label)}</a>` })}</p>`
    : '';
  return `<h2>${L('Nearby trails')}</h2>
    <div class="sp-near-grid">
      ${items}
    </div>${hubLine}`;
}

// ---------------------------------------------------------------
// 3. Page template
// ---------------------------------------------------------------
/**
 * The page for one trail, in English (trails/<slug>.html) or Italian
 * (it/trails/<slug>.html).
 */
function trailPage(t, slug, all, lang = 'en') {
  TRAIL_PLAIN = t ? plainTable(t) : null;
  try {
    return inLanguage(lang, t && t.id, () => renderTrailPage(t, slug, all));
  } finally {
    TRAIL_PLAIN = null;
  }
}

// A page in the site root that the trail page links to. From it/trails/ the
// Italian copy is ../<page> when it/<page> exists, otherwise the English one.
function sitePageHref(page) {
  if (LANG !== 'it') return `../${page}`;
  return fs.existsSync(path.join(ROOT, IT_DIR, page)) ? `../${page}` : `../../${page}`;
}

/**
 * Imported trails carry a templated English description. Without its own
 * Italian, the Italian page reads the template (i18n.js translateImportedDesc).
 */
function importedDescText(t) {
  return readerVoice.clean(importedDescRaw(t), LANG);
}
function importedDescRaw(t) {
  const text = tr(t.desc);
  if (LANG !== 'it' || text !== t.desc || t.curated !== false || typeof text !== 'string') return text;
  return text
    .replace(/^An? ([\d.]+) km (route|loop) near (.+?), imported from the OpenStreetMap hiking network(?: \(trail ([^)]+)\))?\./,
      (match, km, kind, place, ref) => {
        const vars = { km: num(km), place, ref };
        if (kind === 'loop') {
          return ref ? L('A {km} km loop near {place}, imported from the OpenStreetMap hiking network (trail {ref}).', vars)
            : L('A {km} km loop near {place}, imported from the OpenStreetMap hiking network.', vars);
        }
        return ref ? L('A {km} km route near {place}, imported from the OpenStreetMap hiking network (trail {ref}).', vars)
          : L('A {km} km route near {place}, imported from the OpenStreetMap hiking network.', vars);
      })
    .replace(/Passed automated dog-suitability screening: no via ferrata, no sac scale beyond mountain hiking, no explicit dog bans\./,
      () => L('Passed automated dog-suitability screening: no via ferrata, no sac scale beyond mountain hiking, no explicit dog bans.'))
    .replace(/Not yet individually verified by ORMA\./, () => L('Not yet individually verified by ORMA.'));
}

/**
 * The Italian page's dog-fit script: the English one, with its wording through
 * L(). The sentences are JSON strings, so an apostrophe in the Italian cannot
 * end one early, and the dog's name joins them where {name} was.
 */
function dogFitScriptIt(slug) {
  const NAME = '\u0001name\u0001';
  const marker = JSON.stringify(NAME).slice(1, -1);
  const js = text => JSON.stringify(text).replace(/</g, '\\u003c').split(marker).join('" + n + "');
  const id = encodeURIComponent(slug);
  return `<script>
    (function(){
      try{
        var raw = localStorage.getItem('dolopaws-profile-summary');
        if(!raw) return; // guest: keep the static pitch above
        var p = JSON.parse(raw);
        var box = document.getElementById('dogFit');
        if(!box || !p) return;
        var esc = function(s){ var d = document.createElement('div'); d.textContent = s; return d.innerHTML; };
        if(p.hasProfile){
          var n = p.name ? esc(p.name) : ${js(L('your dog'))};
          box.innerHTML = '<h2>' + ${js(L('Is this trail right for <em>{name}</em>?', { name: NAME }))} + '</h2>'
            + '<p>' + ${js(L('{name}’s profile is saved. Open the interactive trail guide to see their personalised match and any cautions.', { name: NAME }))} + '</p>'
            + '<p><a href="../../trail.html?id=${id}">' + ${js(L('See {name}’s match for this trail →', { name: NAME }))} + '</a></p>';
        } else {
          box.innerHTML = '<h2>' + ${js(L('One step left: save your dog’s profile'))} + '</h2>'
            + '<p>' + ${js(L('You’re signed in, but there’s no dog profile saved yet. Add your dog’s build, age and health once, and every trail, including this one, gets a personal match score.'))} + '</p>'
            + '<p><a href="../../account.html?next=trail.html%3Fid%3D${id}">' + ${js(L('Finish your dog’s profile →'))} + '</a></p>';
        }
      }catch(e){}
    })();
    </script>`;
}

function renderTrailPage(t, slug, all) {
  const it = LANG === 'it';
  const up = rootPrefix();
  const pageDesc = importedDescText(t);
  const title = L('{name}, dog-friendly trail, ORMA', { name: nm(t) });
  const desc = truncate(
    withSearchFigures(pageDesc, t) || L('{name}: a {km} km dog-friendly trail near {area}.', { name: nm(t), km: num(t.distance), area: t.area }),
    155
  );
  const englishUrl = `${BASE_URL}/trails/${slug}.html`;
  const italianUrl = `${BASE_URL}/${IT_DIR}/trails/${slug}.html`;
  const canonical = it ? italianUrl : englishUrl;
  const browseUrl = it && fs.existsSync(path.join(ROOT, IT_DIR, 'browse-trails.html'))
    ? `${BASE_URL}/${IT_DIR}/browse-trails.html` : `${BASE_URL}/browse-trails.html`;
  const regionLabel = regionLabelText(t.region);
  const verified = t.curated !== false; // curated file entries have no `curated` flag
  const badgeTier = badgeForTrail(t);
  // Whether anybody checked the water, not whether the listing is curated.
  // Curation was standing in for it, so a published trail whose water nobody
  // researched would have had its mapped points titled "Water on trail" with
  // the "availability can change" line removed.
  const waterReviewed = categoryVerified(t, 'water');
  const openChairlift = !!(t.liftAccess && t.liftAccess.dependency === 'required' && ['chairlift', 'mixed', 'unknown'].includes(t.liftAccess.type));
  const badge = `<span class="dp-badge dp-badge--${badgeTier.style}">${badgeTier.icon
    ? `<span data-dp-icon="${badgeTier.icon}" data-dp-icon-size="13" aria-hidden="true"></span>`
    : ''}<span>${tierLabelText(badgeTier)}</span></span>`;

  const ogImage = t.imageIcon ? publicAssetUrl(t.imageIcon) : `${BASE_URL}/icon-512.png`;

  // Guard against upstream "NaN%" surface strings (promote-osm-trails.js bug)
  const terrain = !categoryVerified(t, 'surfaceHazards')
    ? (tr(t.terrainType) || L('Variable mountain terrain'))
    : /NaN/.test(String(t.terrainType || ''))
    ? L('Surface data not yet mapped')
    : tr(t.terrainType);

  const highest = highestPoint(t);
  // A walk that is not a loop can be read one way or there and back
  // (route-return.js). The page carries both sets of figures and two radio
  // buttons pick one with CSS alone; it opens on the version the source
  // describes. Worked-out figures carry "≈", and an out-and-back walk's one-way
  // time is never published, so it says so rather than halving the time.
  const factsFor = (shown) => {
    const back = !!(shown !== t && shown.returnLeg);
    const leg = !!(shown !== t && shown.oneWayOf);
    const hours = routeReturn.formatDuration(shown.hours);
    return [
      [L('Distance'), L('{km} km', { km: km(shown.distance) })],
      [back ? L('Up, same down') : L('Elevation gain'), shown.elevation != null ? `${leg ? '≈ ' : ''}${L('{m} m', { m: num(shown.elevation) })}` : null],
      [L('Highest point'), highest !== null ? L('{m} m', { m: num(highest) }) : null],
      [L('Duration'), leg ? L('Not given') : hours ? `${back ? '≈ ' : ''}${hours}` : null],
      [L('Terrain'), terrain],
      [L('Area'), `${t.area} · ${regionLabel}`],
    ]
      .filter(([, v]) => v != null && v !== '')
      .map(
        ([k, v]) =>
          `<div class="sp-fact"><div class="sp-fact-k">${escapeHtml(k)}</div><div class="sp-fact-v">${escapeHtml(v)}</div></div>`
      )
      .join('\n      ');
  };
  const facts = routeReturn.hasChoice(t) ? routeViewFactsHtml(t, factsFor) : `<div class="sp-facts">
      ${factsFor(t)}
  </div>`;

  const waterHtml = !categoryVerified(t, 'water')
    ? `<h2>${L('Bring your own water')}</h2><p>${L('Do not rely on potential water locations being available or drinkable. Carry enough for the full walk.')}</p>`
    :
    Array.isArray(t.waterSources) && t.waterSources.length
      ? `<h2><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style="flex:none;vertical-align:-2.5px;margin-right:2px;"><path d="M12 3c3 3.6 4.8 6.3 4.8 8.8a4.8 4.8 0 11-9.6 0C7.2 9.3 9 6.6 12 3z" fill="#378ADD"></path></svg> ${waterReviewed ? L('Water on trail') : L('Potential water points')}</h2>
    <ul>${displayWaterLines(t)
          .map((w) => `<li>${L('km {km}', { km: escapeHtml(num(w.km)) })} · ${escapeHtml(w.label)}${w.count > 1 ? ` ${L('({count} points)', { count: w.count })}` : ''}</li>`)
          .join('')}</ul>${waterReviewed ? '' : `<p class="sp-src">${L('Availability can change. Carry a full supply.')}</p>`}`
      : '';

  const rifugiHtml =
    Array.isArray(t.rifugi) && t.rifugi.length
      ? `<h2><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style="flex:none;vertical-align:-2.5px;margin-right:2px;"><path d="M4 11l8-7 8 7" fill="none" stroke="#8A5A16" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M6 10v9h12v-9" fill="#D6A038" stroke="#8A5A16" stroke-width="1.6" stroke-linejoin="round"></path><path d="M10 19v-5h4v5" fill="#8A5A16"></path></svg> ${L('Rifugi &amp; refreshment')}</h2>
    <ul>${t.rifugi
          .map((r) => `<li>${L('km {km}', { km: escapeHtml(num(r.km)) })} · ${escapeHtml(r.name || L('Rifugio'))}</li>`)
          .join('')}</ul>`
      : '';

  const tipsHtml = !t.about && (t.tips || !verified)
    ? `<h2>${L('Good to know')}</h2>
    <p>${verified ? escapeHtml(readerVoice.clean(tr(t.tips), LANG)) : L('Use the live forecast, check local access information and be ready for changing mountain conditions.')}</p>`
    : '';

  const startHtml =
    !hasWalkSteps(t) && t.startPoint && t.startPoint.label
      ? `<h2><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style="flex:none;vertical-align:-2.5px;margin-right:2px;"><path d="M7 21V4" stroke="#2E4034" stroke-width="2" stroke-linecap="round"></path><path d="M7 5h10l-2.4 3.5L17 12H7z" fill="#E24B4A"></path></svg> ${L('Where to start')}</h2>
    <p>${escapeHtml(displayStartLabel(t, t.startPoint.label))}</p>${accessStartLine(t)}`
      : '';

  const insightsHtml =
    Array.isArray(t.insights) && t.insights.length
      ? `<h2>${L('Field notes')}</h2>
    ${t.insights
          .map((i) => {
            const srcLabel = i.source ? escapeHtml(i.source) : '';
            const src = i.url
              ? ` <span class="sp-src">· <a href="${escapeHtml(i.url)}" rel="noopener">${srcLabel}</a></span>`
              : srcLabel
                ? ` <span class="sp-src">· ${srcLabel}</span>`
                : '';
            return `<p>${escapeHtml((it && i.it) || tr(i.en || ''))}${src}</p>`;
          })
          .join('\n    ')}`
      : '';

  const reviewDate = t.reviewedAt || (t.verified && t.verified.date);
  // The same words as the badge. This said "Verified by ORMA on <date>" for
  // any curated trail carrying a date, which is how a trail the app calls
  // reviewed signed its own page as verified.
  const reviewRecord = badgeTier.style !== 'imported' && reviewDate
    ? `<p class="sp-review-meta">${L('{badge} on {date}. Check current conditions before setting out.', { badge: tierLabelText(badgeTier), date: escapeHtml(formatReviewDate(reviewDate)) })}</p>`
    : '';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name: nm(t),
    description: desc,
    ...(it ? { inLanguage: 'it' } : {}),
    url: canonical,
    geo: { '@type': 'GeoCoordinates', latitude: t.lat, longitude: t.lng },
    isAccessibleForFree: !t.paid,
    address: { '@type': 'PostalAddress', addressCountry: REGION_COUNTRY[t.region] || 'IT' },
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: L('Trails'), item: browseUrl },
      { '@type': 'ListItem', position: 2, name: regionLabel, item: browseUrl },
      { '@type': 'ListItem', position: 3, name: nm(t), item: canonical },
    ],
  };

  const glanceHtml = !verified ? atAGlance(t) : '';
  const directionsHtml = hasWalkSteps(t) ? walkStepsSection(t) : directionsSection(t);
  const routeHtml = routeSvg(t);
  const elevHtml = elevSvg(t);
  const seasonSection = seasonHtml(t);
  // The words the full trail page carries before its scripts run (see
  // fullTrailPage): what the walk is, where to start, how to follow it, water,
  // huts and notes. The month grid and the route-view switch need this page's
  // own styles, so they stay out; the app draws both once it loads.
  PREFILL.set(`${LANG}:${slug}`, [
    t.about ? aboutHtml(t) : paragraphs(pageDesc) + leadRuleHtml(t),
    startHtml, directionsHtml, waterHtml, rifugiHtml, tipsHtml,
  ].filter(Boolean).join('\n'));
  const nearbyHtml = nearbySection(t, slug, all);

  return `<!DOCTYPE html>
<html lang="${it ? 'it' : 'en'}"${it ? ' data-orma-lang="it"' : ''}>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${it ? '' : ITALIAN_COPY_BANNER + '\n'}<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(desc)}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="en" href="${englishUrl}">
<link rel="alternate" hreflang="it" href="${italianUrl}">
<link rel="alternate" hreflang="x-default" href="${englishUrl}">
<meta name="theme-color" content="#3D5445">
<meta property="og:type" content="article">${it ? '\n<meta property="og:locale" content="it_IT">' : ''}
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${escapeHtml(ogImage)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="32x32" href="${up}favicon-32.png">
<link rel="icon" type="image/png" sizes="16x16" href="${up}favicon-16.png">
<link rel="apple-touch-icon" href="${up}apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${up}styles.css?v=20261214-1">
<style>
  .sp-hero{padding-top:28px;}
  .sp-breadcrumb{font-size:.85rem;color:var(--ink-soft,#666);margin-bottom:14px;}
  .sp-breadcrumb a{color:inherit;}
  /* What the name means, for a reader who does not speak the language it is
     signed in. Quieter than the title: the name is the thing on the signpost. */
  .sp-gloss{margin:6px 0 0;font-size:1rem;color:var(--ink-soft,#666);max-width:60ch;}
  .sp-badges{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0 18px;}
  .sp-lift-warning{margin:0 0 16px;padding:12px 14px;border:1px solid #E7C2B8;border-left:4px solid #9C3A25;border-radius:10px;background:#FBF1EE;color:#4A2A22;font-size:14px;line-height:1.55;}
  .sp-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:18px 0 26px;}
  .sp-fact{background:rgba(0,0,0,.035);border-radius:10px;padding:10px 14px;}
  .sp-route-view{margin:18px 0 26px;}
  .sp-route-view .sp-facts{margin:12px 0 8px;}
  .sp-view-btn{display:inline-block;font-size:13px;font-weight:700;padding:7px 14px;border:1px solid #9AA79C;color:#2E4034;cursor:pointer;}
  .sp-view-btn:first-of-type{border-radius:999px 0 0 999px;}
  .sp-view-btn + .sp-view-input + .sp-view-btn{border-left:none;border-radius:0 999px 999px 0;}
  .sp-view-input:checked + .sp-view-btn{background:#3D5445;border-color:#2E4034;color:#fff;}
  .sp-view-input:focus-visible + .sp-view-btn{outline:2px solid #2C5C34;outline-offset:2px;}
  #spViewOneWay:not(:checked) ~ .sp-facts--one-way,#spViewOneWay:not(:checked) ~ .sp-view-note--one-way,
  #spViewBack:not(:checked) ~ .sp-facts--back,#spViewBack:not(:checked) ~ .sp-view-note--back{display:none;}
  .sp-fact-k{font-size:.72rem;text-transform:uppercase;letter-spacing:.05em;color:var(--ink-soft,#666);}
  .sp-fact-v{font-weight:600;margin-top:2px;}
  .sp-body h2{margin-top:28px;}
  .sp-src{font-size:.85rem;color:var(--ink-soft,#666);}
  .sp-months{display:grid;grid-template-columns:repeat(12,1fr);gap:3px;list-style:none;padding:0;margin:10px 0 6px;max-width:460px;}
  .sp-month{position:relative;text-align:center;font-size:.75rem;font-weight:600;padding:6px 0;border-radius:6px;border:2px solid transparent;}
  .sp-month--good{background:#BFDDB8;color:#1D4523;}
  .sp-month--off{background:rgba(0,0,0,.05);color:#777;}
  .sp-month--snow{background:#C9DAF0;color:#24456E;}
  .sp-month--lift,.sp-month--road,.sp-month--dogs{background:#F1DEC4;color:#6B4416;}
  .sp-month--now{border-color:#1F2A24;}
  .sp-month-key{display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px;font-size:.78rem;color:var(--ink-soft,#666);margin:0 0 10px;}
  .sp-key{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:4px;vertical-align:-1px;}
  .sp-key--good{background:#BFDDB8;}
  .sp-key--off{background:rgba(0,0,0,.08);}
  .sp-key--snow{background:#C9DAF0;}
  .sp-key--lift,.sp-key--road,.sp-key--dogs{background:#F1DEC4;}
  .sp-tag[hidden]{display:none;}
  .sp-tag--out{background:#F6E3DE;color:#7A2E1E;font-weight:700;}
  .sp-tag--dog{background:#F7EBD2;color:#6D4916;font-weight:700;}
  .sp-tag--sun-sunny{background:#FBEFC4;color:#6B5100;font-weight:700;}
  .sp-tag--sun-shady{background:#DDE7F3;color:#24476B;font-weight:700;}
  .sp-season-dog{margin:18px 0 6px;font-size:17px;}
  .sp-tag--best{background:#E3F0E0;color:#24502A;font-weight:700;}
  .sp-daylight{margin:8px 0;padding:10px 12px;border-radius:10px;background:#EEF0F6;color:#2B3550;font-weight:600;}
  .sp-season-now{margin:8px 0;padding:10px 12px;border-radius:10px;background:#EEF4EC;color:#24502A;font-weight:600;}
  .sp-season-now--warn{background:#FBF1EE;color:#4A2A22;border-left:4px solid #9C3A25;}
  .sp-vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;}
  /* The waymark shield, as the app draws it in trail.html: a number a reader
     can match against the paint on a rock without reading a sentence first. */
  .sp-route-refs{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin:10px 0 4px;}
  .sp-route-ref{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:36px;box-sizing:border-box;padding:5px 10px;border:3px solid #B54835;border-radius:8px;background:#fff;color:#202821;font:800 15px/1 'Inter',sans-serif;box-shadow:0 1px 2px rgba(32,40,33,.08);}
  .sp-route-ref-arrow{color:#657369;font-size:17px;font-weight:800;}
  .sp-route-source{margin-top:4px;color:#657369;font-size:13px;line-height:1.5;}
  .sp-route-credit{margin-top:6px;color:#8A968C;font-size:11.5px;line-height:1.45;}
  .sp-route-credit a{color:inherit;text-decoration:underline;text-decoration-color:rgba(138,150,140,.5);}
  /* The photo can arrive after the page draws and the credit toggle is pinned to the figure's
     corner, so the figure reserves its height up front; otherwise the toggle
     floats over whatever sits above until the image arrives. */
  .sp-photo{position:relative;width:480px;max-width:100%;aspect-ratio:8/5;margin:6px 0 14px;overflow:hidden;border-radius:12px;}
  .sp-photo picture{display:block;height:100%;}
  .sp-photo .sp-img{width:100%;height:100%;max-height:none;margin:0;}
  .sp-photo-credit{position:absolute;right:10px;bottom:8px;z-index:2;max-width:calc(100% - 20px);color:#fff;font-size:12px;line-height:1.3;text-shadow:0 1px 2px rgba(0,0,0,.7);}
  .sp-photo-credit__body{display:inline-block;padding:2px 8px;border-radius:6px;background:rgba(20,30,25,.35);}
  .q-src{color:inherit;text-decoration:none;}
  .q-src:hover,.q-src:focus-visible{text-decoration:underline;text-decoration-style:dotted;text-underline-offset:2px;}
  .sp-sources{margin:2px 0 0;font-size:11.5px;line-height:1.35;color:#6B786F;}
  .sp-sources a{color:inherit;text-decoration:underline;text-decoration-color:rgba(107,120,111,.45);text-underline-offset:2px;}
  .sp-review-meta{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:28px 0 0;padding-top:14px;border-top:1px solid var(--paper-line,#ddd);font-size:.8rem;color:var(--ink-soft,#666);}
  .sp-review-meta a{flex:none;color:var(--forest,#2E4034);font-weight:700;text-decoration:none;}
  .sp-review-meta a:hover{text-decoration:underline;}
  .sp-cta{display:inline-block;margin:26px 0;padding:12px 22px;background:#3D5445;color:#fff;border-radius:10px;font-weight:600;text-decoration:none;}
  .sp-img{max-width:100%;width:480px;max-height:300px;object-fit:cover;border-radius:12px;margin:6px 0 14px;display:block;}
  .sp-route{max-width:100%;width:640px;display:block;margin:6px 0 14px;}
  .sp-elev{margin:14px 0;}
  .sp-elev svg{max-width:100%;width:640px;display:block;}
  .sp-near-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;margin:14px 0;}
  .sp-near{display:block;border:1px solid var(--paper-line,#ddd);border-radius:12px;padding:13px 15px;text-decoration:none;color:inherit;background:var(--card,#fff);}
  .sp-near:hover{border-color:#2E4034;}
  .sp-near-name{display:block;font-weight:700;font-size:14.5px;margin-bottom:6px;}
  .sp-near-meta{display:block;font-size:12.5px;color:var(--ink-soft,#666);}
</style>
<script type="application/ld+json">
${JSON.stringify(jsonLd, null, 1)}
</script>
<script type="application/ld+json">
${JSON.stringify(breadcrumbLd, null, 1)}
</script>
</head>
<body data-scoring-version="${recommendationContract.VERSION}">

<div class="topnav">
  <a class="brand" href="/"><img src="${up}logo.svg?v=4" alt="${L('ORMA logo')}">ORMA</a>
  <div class="links">
    <a href="${sitePageHref('browse-trails.html')}" class="active">${L('Trails')}</a>
    <a href="${sitePageHref('browse-trails.html')}#collections">${L('Collections')}</a>
    <a href="../safety-guide.html">${L('Dog safety')}</a>
    <a href="${sitePageHref('journal.html')}">${L('Journal')}</a>
    <a class="account-btn" href="/?view=login&amp;next=${it ? `${IT_DIR}/` : ''}trails/${slug}.html" data-i18n="nav.login">${L('Log in')}</a>
  </div>
</div>

<div class="wrap sp-hero">
  <div class="sp-breadcrumb"><a href="${sitePageHref('browse-trails.html')}">${L('Trails')}</a> › ${escapeHtml(regionLabel)} › ${escapeHtml(t.valley || t.area)}</div>
  <h1>${escapeHtml(nm(t))}</h1>
  ${tr(t.nameGloss) ? `<p class="sp-gloss">${escapeHtml(tr(t.nameGloss))}</p>` : ''}
  <div class="sp-badges">
    ${seasonTagsHtml(t)}
    <span class="dp-badge dp-badge--${t.safetyLevel}"><span data-dp-icon="${t.safetyLevel === 'low-risk' ? 'verified' : 'warning'}" data-dp-icon-size="13" aria-hidden="true"></span><span>${displaySafetyLabel(t)}</span></span>
    ${badge}
    ${t.paid ? `<span class="dp-badge dp-badge--neutral" title="${escapeHtml(L('A toll road, paid parking or a lift ticket on the way to the start'))}"><span>${L('Fee to reach the start')}</span></span>` : ''}
    ${openChairlift ? `<span class="dp-badge dp-badge--caution"><span data-dp-icon="warning" data-dp-icon-size="13" aria-hidden="true"></span><span>${L('Chairlift-assisted · not for most dogs')}</span></span>` : ''}
  </div>
  ${openChairlift ? `<p class="sp-lift-warning">${L('<strong>This route depends on an open chairlift{lift}.</strong> A dog that is not used to one can panic and fall, which can be fatal. ORMA recommends it only for a dog of 8 kg or under that rides calmly held on a lap, harnessed and on a lead; for every other dog it is graded as not recommended.', { lift: t.liftAccess.name ? ` (${escapeHtml(t.liftAccess.name)})` : '' })}</p>` : ''}
  ${t.imageIcon ? `<figure class="sp-photo">${photoHtml(t)}${photoCreditHtml(t)}</figure>` : routeHtml}
  ${!t.imageIcon && t.imagePlaceholder ? `<p class="sp-src" style="display:flex;align-items:center;gap:8px;margin:-6px 0 14px;"><img src="${up}logo.svg" alt="" width="22" height="22" style="flex:none;"> ${L('We\'re working on adding photos of this trail.')}</p>` : ''}
  ${t.about ? aboutHtml(t) : paragraphs(pageDesc) + leadRuleHtml(t)}

  ${facts}

  <a class="sp-cta" href="${up}trail.html?id=${encodeURIComponent(slug)}">${L('Open the full trail guide →')}</a>

  <div class="sp-body">
    ${glanceHtml}
    ${elevHtml}
    ${seasonSection}
    ${startHtml}
    ${directionsHtml}
    ${waterHtml}
    ${rifugiHtml}
    ${tipsHtml}
    ${insightsHtml}
${reviewRecord}
    <div id="dogFit">
    <h2>${L('Is this trail right for <em>your</em> dog?')}</h2>
    <!-- This used to say ORMA "can't tell you" how the route pairs with a
         dog's build, age and health. It can: the interactive guide scores
         every trail against a medium dog for a reader who has not added one,
         and says plainly that is what it has done. Denying the answer and
         asking for an account first made a signup the price of finding out. -->
    <p>${L('The rating above is for the trail itself. <a href="{href}">See how it suits your dog</a>.', { href: `${up}trail.html?id=${encodeURIComponent(slug)}` })}</p>
    </div>
    ${it ? dogFitScriptIt(slug) : `<script>
    (function(){
      try{
        var raw = localStorage.getItem('dolopaws-profile-summary');
        if(!raw) return; // guest: keep the static pitch above
        var p = JSON.parse(raw);
        var box = document.getElementById('dogFit');
        if(!box || !p) return;
        var esc = function(s){ var d = document.createElement('div'); d.textContent = s; return d.innerHTML; };
        if(p.hasProfile){
          var n = p.name ? esc(p.name) : 'your dog';
          box.innerHTML = '<h2>Is this trail right for <em>' + n + '</em>?</h2>'
            + '<p>' + n + '\u2019s profile is saved. Open the interactive trail guide to see their personalised match and any cautions.</p>'
            + '<p><a href="../trail.html?id=${encodeURIComponent(slug)}">See ' + n + '\u2019s match for this trail \u2192</a></p>';
        } else {
          box.innerHTML = '<h2>One step left: save your dog\u2019s profile</h2>'
            + '<p>You\u2019re signed in, but there\u2019s no dog profile saved yet. Add your dog\u2019s build, age and health once, and every trail, including this one, gets a personal match score.</p>'
            + '<p><a href="../account.html?next=trail.html%3Fid%3D${encodeURIComponent(slug)}">Finish your dog\u2019s profile \u2192</a></p>';
        }
      }catch(e){}
    })();
    </script>`}
    <p class="sp-src">${L('Before you go: <a href="{safety}">the dog safety guide</a> · <a href="{water}">water for dogs on trail</a> · <a href="{cableCars}">dogs on cable cars</a> · <a href="{guardianDogs}">meeting a guardian dog</a>', {
      safety: '../safety-guide.html',
      water: '../guides/water-for-dogs-on-trail.html',
      cableCars: '../guides/dogs-on-cable-cars.html',
      guardianDogs: '../guides/livestock-guard-dogs.html',
    })}</p>${String(t.id).startsWith('winter-') ? `\n    <p class="sp-src">${L('A winter walk: read <a href="{winter}">winter walks with your dog</a> on cold, salt on paws and short days.', { winter: '../guides/winter-walks-with-your-dog.html' })}</p>` : ''}
    ${nearbyHtml}
  </div>
</div>

<footer class="site-footer hp-footer">
  <div class="hp-footer-grid">
    <div>
      <div class="hp-footer-brand"><img src="${up}logo.svg?v=6" alt=""><span>ORMA</span></div>
      <p class="hp-footer-blurb">${L('The personalised trail guide for dogs and their humans: what each walk asks of your dog, so you can choose well.')}</p>
      <div class="hp-footer-get">
        <div class="hp-footer-h">${L('Get the app')}</div>
        <div class="hp-footer-apps">
          <button type="button" class="hp-footer-install" data-orma-install hidden>${L('Add ORMA to your home screen')}</button>
        </div>
        <p class="hp-footer-appnote">${L('Add ORMA to your home screen from your browser menu for a full-screen map.')}</p>
      </div>
    </div>
    <div>
      <div class="hp-footer-h">${L('Trails')}</div>
      <div class="hp-footer-links">
        <a href="${sitePageHref('browse-trails.html')}">${L('Browse all trails')}</a>
        <a href="${sitePageHref('collections.html')}">${L('Collections')}</a>
        <a href="${sitePageHref('compare.html')}">${L('Compare trails')}</a>
        <a href="${sitePageHref('how-scoring-works.html')}">${L('How scoring works')}</a>
      </div>
    </div>
    <div>
      <div class="hp-footer-h">${L('Dog safety')}</div>
      <div class="hp-footer-links">
        <a href="../guides/heat-overheating.html">${L('Heat and your dog')}</a>
        <a href="../guides/paw-protection.html">${L('Paw protection')}</a>
        <a href="../guides/breed-group-caveats.html">${L('Your dog’s breed and build')}</a>
        <a href="../guides/alpine-plants-for-dogs.html">${L('Alpine plants and your dog')}</a>
      </div>
    </div>
    <div>
      <div class="hp-footer-h">${L('My walks')}</div>
      <div class="hp-footer-links">
        <a href="${sitePageHref('journal.html')}">${L('Journal')}</a>
        <a href="${sitePageHref('saved.html')}">${L('Saved trails')}</a>
        <a href="${sitePageHref('downloads.html')}">${L('Offline maps')}</a>
      </div>
    </div>
    <div>
      <div class="hp-footer-h">${L('Company')}</div>
      <div class="hp-footer-links">
        <a href="${sitePageHref('about.html')}">${L('About us')}</a>
        <a href="${sitePageHref('contact.html')}">${L('Contact')}</a>
        <a href="${sitePageHref('privacy.html')}">${L('Privacy')}</a>
        <a href="${sitePageHref('terms.html')}">${L('Terms')}</a>
      </div>
    </div>
  </div>
  <div class="hp-footer-connect">
    <div class="hp-footer-connect-main">
      <span class="hp-footer-h">${L('Follow Us')}</span>
      <div class="hp-footer-social-row">
        <a href="https://www.instagram.com/app.orma/" target="_blank" rel="noopener" aria-label="${L('ORMA on Instagram')}"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg></a>
      </div>
    </div>
  </div>
  <div class="hp-footer-base">
    <span>${L('© 2026 ORMA · Rooted in the Italian Dolomites')}</span>
  </div>
</footer>

<script src="${up}icon-system.js?v=20260717" defer></script>
<script src="${up}daylight.js?v=20261126-1" defer></script>
${it ? `<script src="${up}i18n.js"></script>\n` : ''}<script src="${up}mobile-nav.js?v=20261227-1"></script>
</body>
</html>
`;
}

// ---------------------------------------------------------------
// 4. Sitemap
// ---------------------------------------------------------------
// Every guide a search engine may index, read from the guides folder so a new
// guide cannot be left out (four were, until Nov 2026). A guide that says
// noindex, or names another page as canonical, stays out.
function sitemapGuides() {
  return fs.readdirSync(path.join(ROOT, 'guides'))
    .filter(file => file.endsWith('.html'))
    .sort()
    .map(file => `guides/${file}`)
    .filter(page => {
      const html = fs.readFileSync(path.join(ROOT, page), 'utf8');
      if (/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html)) return false;
      const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
      return !canonical || canonical[1] === `${BASE_URL}/${page}`;
    });
}

function sitemap(urls) {
  // Filesystem mtimes change when CI copies the repository, so they cannot
  // produce a reproducible sitemap. Trail-data releases carry one explicit,
  // reviewed date instead.
  const releaseFile = path.join(ROOT, 'data', 'trail-data-release.json');
  const release = JSON.parse(fs.readFileSync(releaseFile, 'utf8'));
  if(release.schemaVersion !== 1 || !/^\d{4}-\d{2}-\d{2}$/.test(release.lastModified || '')){
    throw new Error('data/trail-data-release.json must contain a valid lastModified date');
  }
  const lastmod = release.lastModified;
  const items = urls
    .map(
      (u) => `  <url><loc>${u}</loc><lastmod>${lastmod}</lastmod></url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</urlset>
`;
}

// ---------------------------------------------------------------
// 5. Crawlable trail index injected into browse-trails.html
//    (between TRAIL-INDEX-START/END markers)
// ---------------------------------------------------------------
function updateBrowseIndex(entries) {
  const file = path.join(ROOT, 'browse-trails.html');
  if (!fs.existsSync(file)) return console.warn('browse-trails.html not found, skipping index.');
  const html = fs.readFileSync(file, 'utf8');
  const START = '<!-- TRAIL-INDEX-START (auto-generated by scripts/generate-trail-pages.js, do not edit by hand) -->';
  const END = '<!-- TRAIL-INDEX-END -->';
  const a = html.indexOf(START);
  const b = html.indexOf(END);
  if (a === -1 || b === -1) return console.warn('Index markers not found in browse-trails.html, skipping.');

  const byRegion = { dolomites: [], savoy: [], frenchalps: [], lombardy: [], friuli: [], aosta: [], piedmont: [], veneto: [], liguria: [], tyrol: [], switzerland: [], bavaria: [], apennines: [], provence: [] };
  for (const e of entries) (byRegion[e.region] || byRegion.dolomites).push(e);
  for (const k of Object.keys(byRegion)) byRegion[k].sort((x, y) => x.name.localeCompare(y.name));

  const block = ['dolomites', 'savoy', 'frenchalps', 'lombardy', 'friuli', 'aosta', 'piedmont', 'veneto', 'liguria', 'tyrol', 'switzerland', 'bavaria', 'apennines', 'provence']
    .filter((r) => byRegion[r].length)
    .map(
      (r) =>
        `<p style="font-weight:700;color:var(--ink);break-inside:avoid;">${escapeHtml(REGION_LABEL[r])}</p>\n` +
        byRegion[r]
          .map((e) => `<a href="trails/${encodeURIComponent(e.slug || e.id)}.html" style="display:block;color:inherit;">${escapeHtml(e.name)}</a>`)
          .join('\n')
    )
    .join('\n');

  fs.writeFileSync(file, html.slice(0, a + START.length) + '\n' + block + '\n' + html.slice(b), 'utf8');
  console.log(`Updated trail index in browse-trails.html (${entries.length} links).`);
}

// ---------------------------------------------------------------
// 6. Main
// ---------------------------------------------------------------
// The published walks with their slugs, and the short list each page uses for
// its neighbours. main() writes their pages; tests read the words the pages
// carry through summaryPage() below.
function publishedEntries() {
  const sourceTrails = loadTrails();
  const slugOverrides = loadSlugOverrides(ROOT);
  const catalog = buildCanonicalCatalog(sourceTrails, { slugOverrides });
  if (catalog.errors.length) {
    throw new Error(
      `Production trail validation failed:\n${catalog.errors.map(error => `- ${error}`).join('\n')}`
    );
  }
  const publishedIds = new Set(
    catalog.records
      .filter(record => record.lifecycle === 'published')
      .map(record => record.id)
  );
  const canonicalSlug = new Map(catalog.records.map(record => [record.id, record.slug]));
  const slugProblems = validateSlugOverrides(slugOverrides, sourceTrails.map(trail => trail.id),
    Object.fromEntries(sourceTrails.map(trail => [trail.id, trail.name])));
  if (slugProblems.length) {
    throw new Error(`Trail slug overrides are unusable:\n  ${slugProblems.join('\n  ')}`);
  }
  const trails = sourceTrails.filter(trail => publishedIds.has(trail.id));
  const seen = new Set();
  const entries = [];
  for (const t of trails) {
    const slug = canonicalSlug.get(t.id);
    if (seen.has(slug)) throw new Error(`Duplicate validated slug: ${slug}`);
    seen.add(slug);
    entries.push({ t, slug });
  }
  const all = entries.map(({ t, slug }) => ({
    id: t.id, slug, name: t.name, valley: t.valley, region: t.region,
    distance: t.distance, safetyLevel: t.safetyLevel,
  }));
  return { sourceTrails, slugOverrides, canonicalSlug, catalog, trails, entries, all };
}

// The generated page a walk's words come from (title, description, the text in
// the About card), before fullTrailPage puts them into the app page.
let SUMMARY_CACHE = null;
function summaryPage(slug, lang = 'en') {
  if (!SUMMARY_CACHE) SUMMARY_CACHE = publishedEntries();
  const entry = SUMMARY_CACHE.entries.find(e => e.slug === slug);
  if (!entry) throw new Error(`summaryPage: no published walk ${slug}`);
  return trailPage(entry.t, slug, SUMMARY_CACHE.all, lang);
}

function main() {
  const { sourceTrails, slugOverrides, canonicalSlug, catalog, trails, entries, all } = publishedEntries();
  const seen = new Set(entries.map(({ slug }) => slug));
  console.log(
    `Loaded ${sourceTrails.length} trails; ${trails.length} pass publication validation `
    + `and ${catalog.excluded.length} remain drafts.`
  );

  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });
  if (!fs.existsSync(IT_OUT_DIR)) fs.mkdirSync(IT_OUT_DIR, { recursive: true });

  const urls = [
    `${BASE_URL}/`,
    `${BASE_URL}/browse-trails.html`,
    `${BASE_URL}/safety-guide.html`,
    `${BASE_URL}/about.html`,
    `${BASE_URL}/how-scoring-works.html`,
    `${BASE_URL}/contact.html`,
    `${BASE_URL}/privacy.html`,
    `${BASE_URL}/terms.html`,
    ...sitemapGuides().map(page => `${BASE_URL}/${page}`),
  ];

  // Pass 2: write pages.
  let written = 0;
  const indexEntries = [];
  // The pages that have an Italian copy under it/, listed after every English
  // URL so the English part of the sitemap reads as it always has.
  const italianUrls = urls
    .map(url => url.slice(BASE_URL.length + 1))
    .filter(page => fs.existsSync(path.join(ROOT, IT_DIR, page || 'index.html')))
    .map(page => `${BASE_URL}/${IT_DIR}/${page}`);
  const appPage = APP_TRAIL_PAGE('en');
  const appPageIt = APP_TRAIL_PAGE('it');
  for (const { t, slug } of entries) {
    fs.writeFileSync(path.join(OUT_DIR, `${slug}.html`), fullTrailPage(trailPage(t, slug, all), slug, t, 'en', appPage), 'utf8');
    fs.writeFileSync(path.join(IT_OUT_DIR, `${slug}.html`), fullTrailPage(trailPage(t, slug, all, 'it'), slug, t, 'it', appPageIt), 'utf8');
    urls.push(`${BASE_URL}/trails/${slug}.html`);
    italianUrls.push(`${BASE_URL}/${IT_DIR}/trails/${slug}.html`);
    indexEntries.push({ id: t.id, slug, name: t.name, region: t.region });
    written++;
  }

  // A retired address keeps answering.
  //
  // A slug used to be read off the trail's name, so renaming a trail moved its
  // page and left the old URL dead -- which is why seven pages still carried a
  // tourist-office code. The override pins where a page lives; this keeps every
  // address it used to live at pointing there.
  //
  // Deliberately not in the sitemap and not in the browse index: a redirect is
  // not a page to crawl or to list, and `canonical` on the stub tells a search
  // engine which URL is the real one. It carries no stylesheet or script, so it
  // has no local asset to go stale.
  let redirects = 0;
  for (const [from, trailId] of allRetiredSlugs(slugOverrides)) {
    const to = canonicalSlug.get(trailId);
    if (!to || !seen.has(to)) continue;
    const name = (all.find(entry => entry.id === trailId) || {}).name || to;
    fs.writeFileSync(path.join(OUT_DIR, `${from}.html`), retiredSlugPage(from, to, name), 'utf8');
    fs.writeFileSync(path.join(IT_OUT_DIR, `${from}.html`), retiredSlugPage(from, to, name, 'it'), 'utf8');
    // So the stale-page sweep below keeps it rather than treating it as an orphan.
    seen.add(from);
    redirects++;
  }
  if (redirects) console.log(`Wrote ${redirects} retired-address redirect(s).`);

  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemap([...urls, ...italianUrls]), 'utf8');
  updateBrowseIndex(indexEntries);
  // The Italian copies of the main pages, browse included, read the pages just
  // written (scripts/italian-main-pages.js). The walk list names each walk as
  // its Italian page does.
  const italianNames = new Map();
  LANG = 'it';
  for (const { t, slug } of entries) italianNames.set(slug, nm(t));
  LANG = 'en';
  writeItalianMainPages(ROOT, { italianNames });

  // Remove stale pages for trails that no longer exist in the datasets
  // (renamed, or pulled entirely, e.g. routes where dogs turned out to be
  // prohibited on the ground). Keeps GitHub Pages from serving orphans.
  let removed = 0;
  for (const dir of [OUT_DIR, IT_OUT_DIR]) {
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith('.html') || f === 'index.html') continue; // index.html is the directory redirect, not a trail page
      if (!seen.has(f.slice(0, -5))) {
        try { fs.unlinkSync(path.join(dir, f)); removed++; }
        catch (e) { console.warn(`Could not remove stale page ${f}: ${e.message}`); }
      }
    }
  }
  if (removed) console.log(`Removed ${removed} stale trail page(s).`);

  console.log(`Wrote ${written} trail pages, ${written} Italian copies and sitemap.xml (${urls.length + italianUrls.length} URLs).`);
}

if(require.main === module) main();

module.exports = { fullTrailPage, publishedEntries, summaryPage, TIER_BADGE, badgeForTrail, directionsSection, displayStartLabel, displayWaterLabel, displayWaterLines, photoHtml, photoCreditHtml, publicAssetUrl, trailPageAssetUrl, trailPage };
