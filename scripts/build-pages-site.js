#!/usr/bin/env node
'use strict';

/**
 * build-pages-site.js, assemble the directory GitHub Pages publishes.
 *
 * The repository has a .nojekyll file, so Pages serves it verbatim and never
 * runs Jekyll. That means the `exclude:` list in _config.yml was never
 * honoured: backoffice-data/, the desk pages, the Node test suites and
 * package.json were all fetchable on www.app-orma.com even though the config
 * said otherwise. Two separate commits "excluded" them and changed nothing.
 *
 * This script makes that list real. It copies the repository into an output
 * directory, skipping everything `exclude:` names, and the deploy workflow
 * publishes that directory instead of the repository root. _config.yml stays
 * the single source of truth so the two cannot drift apart again.
 *
 * Usage: node scripts/build-pages-site.js [outDir]   (default: _site)
 */

const fs = require('fs');
const path = require('path');
const { createHash } = require('crypto');
const yaml = require('js-yaml');

const ROOT = path.resolve(__dirname, '..');
// argv[2] is an output directory, but the documented regeneration command is
// 'node scripts/build-pages-site.js --write-manifest'. Without this guard that
// flag is read as the destination and the build lands in a directory literally
// named --write-manifest, which then fails the allowlist test it was meant to fix.
const OUTPUT_ARG = process.argv.slice(2).find(value => !value.startsWith('--'));
const OUT = path.resolve(ROOT, OUTPUT_ARG || '_site');

// Never publishable, and never worth walking into.
const ALWAYS_SKIP = new Set(['.git', 'node_modules', '_site', '.github', 'dist']);

// Dotfiles are skipped by default (Jekyll does the same); these must survive.
const ALWAYS_KEEP = new Set(['.nojekyll', 'CNAME']);

function readConfig() {
  const file = path.join(ROOT, '_config.yml');
  if (!fs.existsSync(file)) return { exclude: [], include: [] };
  const parsed = yaml.load(fs.readFileSync(file, 'utf8')) || {};
  return {
    exclude: Array.isArray(parsed.exclude) ? parsed.exclude.filter(Boolean) : [],
    include: Array.isArray(parsed.include) ? parsed.include.filter(Boolean) : [],
  };
}

/**
 * Jekyll-style pattern matching, limited to what the config actually uses:
 * a bare name (file or whole directory) and a `*` glob.
 */
function patternToTest(pattern) {
  const clean = String(pattern).replace(/^\.\//, '').replace(/\/$/, '');
  if (clean.includes('*')) {
    const source = '^' + clean
      .replace(/[.+^${}()|[\]\\]/g, '\\$&')
      .replace(/\*/g, '[^/]*') + '$';
    const regex = new RegExp(source);
    // A glob matches on the basename as well, so "*.test.js" catches nested
    // suites like backoffice/publication-gate.test.js.
    return relative => regex.test(relative) || regex.test(path.basename(relative));
  }
  // A bare name matches the entry itself and everything beneath it.
  return relative => relative === clean || relative.startsWith(clean + '/');
}

function buildMatchers(patterns) {
  const tests = patterns.map(patternToTest);
  return relative => tests.some(test => test(relative));
}

function copyFile(from, to) {
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
}

function walk(dir, relativeDir, isExcluded, isIncluded, stats) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const relative = relativeDir ? `${relativeDir}/${entry.name}` : entry.name;

    if (ALWAYS_SKIP.has(relative)) { stats.skipped.push(relative); continue; }

    const keep = ALWAYS_KEEP.has(relative) || isIncluded(relative);
    if (!keep) {
      if (entry.name.startsWith('.')) { stats.skipped.push(relative); continue; }
      if (isExcluded(relative)) { stats.excluded.push(relative); continue; }
    }

    const from = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(from, relative, isExcluded, isIncluded, stats);
    } else if (entry.isFile() || entry.isSymbolicLink()) {
      copyFile(from, path.join(OUT, relative));
      stats.copied += 1;
    }
  }
}


// ---------------------------------------------------------------------------
// Cache keys, derived from the file rather than typed.
//
// Every asset reference carried a hand-written ?v=20260917-4. Changing a file
// and not the number beside it leaves browsers on the copy they already have
// until the ten-minute max-age lapses, and the deploy looks like it did
// nothing: #460 shipped a scoring fix whose accessor never loaded, because the
// bundle changed and its number did not. A third of the site's asset
// references were already behind the file they name.
//
// asset-version-from-content.test.js fixed exactly this for the backoffice and
// says why in its own words: "A cache key written by hand goes stale the moment
// somebody forgets it, and forgetting is invisible." Same remedy here, at the
// one point every published page passes through.
//
// The keys in the source pages are left alone. They are what a local server
// hands out, they are what several suites pin, and they are overwritten here
// on the way to Pages, so nothing has to remember them any more.

// Scripts and stylesheets get a key whether or not they had one: they are the
// files that change often and break a page when a stale copy loads.
const KEYED = 'js|css';

// Pictures are only ever re-keyed, never newly keyed. An image with no key is
// not broken -- it revalidates on its ETag once the ten-minute max-age lapses,
// and the bytes only move again when the picture actually changes. A *wrong*
// key is the defect worth fixing: logo.svg shipped as ?v=5 on 197 pages and
// ?v=3 on 140, one file split across two cache entries with one group pinned
// to whichever was staler. Adding query strings to the other 941 image
// references would change URLs that feeds, caches and analytics have already
// recorded, and buy nothing.
const REKEYED = 'png|jpe?g|webp|avif|svg|gif|ico';

// Skip anything already absolute or protocol-relative: not ours to key.
const EXTERNAL = /^(?:[a-z]+:)?\/\//i;

function contentHash(file) {
  return createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

function contentKey(file) {
  return contentHash(file).slice(0, 10);
}

// build-regional-runtime-data.js already keys every trail-details file by the
// same sha256, sliced to twelve rather than ten. A second stamper rewriting
// those would shorten a correct key for no reason and leave two systems
// disagreeing about the same file. An existing key that is a prefix of the
// file's real hash is already right, whatever length its author chose.
function alreadyKeyed(existing, file) {
  if (!existing || !/^[0-9a-f]{8,}$/.test(existing)) return false;
  return contentHash(file).startsWith(existing);
}

// Where a page's relative addresses resolve: its own folder, or its <base href>,
// which for a root address ("/", the Italian walk pages) is the built site's
// root rather than the disk's.
function baseDir(file, baseHref, outDir) {
  if (!baseHref) return path.dirname(file);
  return baseHref.startsWith('/') ? path.join(outDir, baseHref.slice(1)) : path.resolve(path.dirname(file), baseHref);
}

/**
 * Rewrite every local .js/.css reference in one page to carry its file's hash.
 * Paths resolve against the page, so ../styles.css from trails/x.html and
 * styles.css from index.html reach the same file and get the same key.
 */
function stampPage(pageFile, outDir, keys) {
  const html = fs.readFileSync(pageFile, 'utf8');
  // A <base href> (every walk's page) moves where relative links point.
  const baseHref = (html.match(/<base\s+href=["']([^"']+)["']/i) || [])[1];
  const pageDir = baseDir(pageFile, baseHref, outDir);
  let changed = 0;
  const stamped = html.replace(
    new RegExp(`(src|href)="([^"?#]+\\.(?:${KEYED}))(\\?[^"]*)?"`, 'g'),
    (match, attribute, reference, query) => {
      if (EXTERNAL.test(reference)) return match;
      // A leading slash is this site's root, not somebody else's.
      const target = reference.startsWith('/')
        ? path.join(outDir, reference.slice(1))
        : path.resolve(pageDir, reference);
      // Never key a path that escaped the built site, or one that is not there.
      if (!target.startsWith(outDir) || !fs.existsSync(target)) return match;
      const existing = query && /^\?v=([\w.-]+)$/.exec(query);
      if (existing && alreadyKeyed(existing[1], target)) return match;
      if (!keys.has(target)) keys.set(target, contentKey(target));
      changed += 1;
      return `${attribute}="${reference}?v=${keys.get(target)}"`;
    },
  );
  if (stamped !== html) fs.writeFileSync(pageFile, stamped);
  return changed;
}

/**
 * Every key that is already written down, wherever it sits: in a srcset entry,
 * in an og:image, or in script -- mobile-nav builds `new URL('device-handoff.js?v=...')`
 * and a page assigns `.src` from a string. None of those is an attribute an
 * attribute pass can see, and all of them go stale the same way.
 *
 * This only ever *replaces* a key that is already there, so it cannot invent a
 * reference out of a sentence that happens to mention a filename, and it never
 * gives a picture a key it did not already have.
 */
function stampEmbeddedKeys(file, outDir, keys) {
  const source = fs.readFileSync(file, 'utf8');
  const baseHref = /\.html$/.test(file) ? (source.match(/<base\s+href=["']([^"']+)["']/i) || [])[1] : null;
  const fileDir = baseDir(file, baseHref, outDir);
  let changed = 0;
  const stamped = source.replace(
    new RegExp(`([\\w./-]+\\.(?:${KEYED}|${REKEYED}))\\?v=([\\w.-]+)`, 'g'),
    (match, reference, existing) => {
      if (EXTERNAL.test(reference)) return match;
      const target = reference.startsWith('/')
        ? path.join(outDir, reference.slice(1))
        : path.resolve(fileDir, reference);
      if (!target.startsWith(outDir) || !fs.existsSync(target)) return match;
      if (alreadyKeyed(existing, target)) return match;
      if (!keys.has(target)) keys.set(target, contentKey(target));
      changed += 1;
      return `${reference}?v=${keys.get(target)}`;
    },
  );
  if (stamped !== source) fs.writeFileSync(file, stamped);
  return changed;
}

function eachFile(dir, matches, visit) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) eachFile(full, matches, visit);
    else if (entry.isFile() && matches(entry.name)) visit(full);
  }
}

// A cycle of scripts quoting each other's keys has no answer: stamping either
// one changes the hash the other just recorded, for ever. Ten rounds is far
// past anything real, and stopping loudly beats publishing keys that name
// nothing.
const MAX_SETTLING_ROUNDS = 10;

// Everything under offline/ is downloaded into a phone's offline storage and
// checked there against the SHA-256 its package manifest recorded. A cache key
// written into offline/trail.html changes those bytes, so every download
// failed its own checksum, and once offline the page would ask for
// `offline.css?v=...`, a URL the stored package does not hold. The packages
// are versioned by their manifests, not by query strings, so the pass leaves
// the directory exactly as committed.
function isOfflinePackageFile(file, outDir) {
  const relative = path.relative(outDir, file).split(path.sep);
  return relative[0] === 'offline';
}

function stampSite(outDir) {
  // Keys inside scripts first, and repeatedly until nothing moves. Stamping a
  // file changes that file's own bytes, so any page quoting it has to be keyed
  // after it has settled -- otherwise the page names a hash the file no longer
  // has. That is not hypothetical: mobile-nav.js carries device-handoff.js's
  // key, and 179 pages carry mobile-nav.js's.
  let rounds = 0;
  for (;;) {
    let moved = 0;
    const round = new Map();
    eachFile(outDir, name => name.endsWith('.js'), file => {
      if (isOfflinePackageFile(file, outDir)) return;
      moved += stampEmbeddedKeys(file, outDir, round);
    });
    if (!moved) break;
    if ((rounds += 1) >= MAX_SETTLING_ROUNDS) {
      throw new Error('Asset cache keys never settled; scripts are quoting each other in a cycle.');
    }
  }

  // Now every file's bytes are final, so a hash taken here stays true.
  const keys = new Map();
  let pages = 0;
  let references = 0;
  eachFile(outDir, name => name.endsWith('.html'), file => {
    if (isOfflinePackageFile(file, outDir)) return;
    // Attributes first, then whatever still carries a key of its own: a
    // srcset entry, a picture, a URL built in an inline script.
    const changed = stampPage(file, outDir, keys) + stampEmbeddedKeys(file, outDir, keys);
    if (changed) { pages += 1; references += changed; }
  });
  return { pages, references, assets: keys.size, settlingRounds: rounds };
}

function build() {
  const { exclude, include } = readConfig();
  const isExcluded = buildMatchers(exclude);
  const isIncluded = buildMatchers(include);

  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });

  const stats = { copied: 0, excluded: [], skipped: [] };
  walk(ROOT, '', isExcluded, isIncluded, stats);

  // Keep Pages serving the artifact verbatim.
  fs.writeFileSync(path.join(OUT, '.nojekyll'), '');

  const stamped = stampSite(OUT);

  return { ...stats, exclude, stamped };
}

const MANIFEST = path.join(ROOT, 'pages-public-manifest.json');

/** Everything the built site exposes at its top level. */
function topLevelOf(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return {
    directories: entries.filter(e => e.isDirectory()).map(e => e.name).sort(),
    files: entries.filter(e => !e.isDirectory()).map(e => e.name).sort(),
  };
}

function readManifest() {
  return JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
}

function writeManifest(site) {
  const listed = topLevelOf(site);
  fs.writeFileSync(MANIFEST, JSON.stringify({
    _comment: [
      'Every top-level entry the public site is allowed to publish.',
      'pages-site-build.test.js compares the built _site against this list in',
      'both directions, so adding a page here is a deliberate, reviewable step',
      'and dropping one by accident fails the build.',
      'Regenerate with: node scripts/build-pages-site.js --write-manifest',
    ],
    ...listed,
  }, null, 2) + '\n');
  return listed;
}

module.exports = { build, readConfig, patternToTest, buildMatchers, topLevelOf, readManifest,
  contentKey, contentHash, alreadyKeyed, stampPage, stampEmbeddedKeys, stampSite, OUT, MANIFEST };

if (require.main === module) {
  const writeMode = process.argv.includes('--write-manifest');
  const stats = build();
  console.log(`Built ${path.relative(ROOT, OUT) || '_site'}, ${stats.copied} files published.`);
  console.log(`Excluded ${stats.excluded.length} top-level entries via _config.yml.`);
  console.log(`Stamped ${stats.stamped.references} asset references across ${stats.stamped.pages} pages from ${stats.stamped.assets} files.`);
  if (writeMode) {
    const listed = writeManifest(OUT);
    console.log(`Wrote pages-public-manifest.json, ${listed.directories.length} directories, ${listed.files.length} files.`);
  }
}
