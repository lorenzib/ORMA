'use strict';

const DOG_CRITICAL_EVENTS = /avalanche|forest fire|wildfire|thunderstorm|snow|ice|extreme temperature|high temperature|heat|flood/i;
const SEVERITY_RANK = { extreme: 4, severe: 3, moderate: 2, minor: 1, unknown: 0 };

// The last way out for a warning that has no other one.
//
// Removal needs either a complete snapshot that stops listing the warning, or
// the warning's own stated expiry. A warning with no expiry, from a source that
// keeps answering but never hands over a whole document, has neither -- and was
// therefore published for ever. Measured: a severe avalanche warning first seen
// on 10 January was still on the public page in October.
//
// Seven days of a source answering and never once carrying a warning that
// stated no expiry is the backstop. It is deliberately long: every warning ORMA publishes is measured in
// hours or days, an avalanche bulletin is daily, and a week is well past the
// life of any of them. Where the source is in fact broken, a warning nobody can
// reconfirm for a week is not safer for being left up -- it is a stale red
// banner on a walk that may be fine, which is how a hazard lane loses its
// credibility. The removal is recorded with its reason either way.
//
// A source that is failing is still excluded, by `successful` at the call site:
// an unreachable source is not evidence of safety and this does not change that.
const UNCONFIRMED_REMOVAL_DAYS = 7;

/** Days since the source last carried this warning, or 0 when unknowable. */
function daysUnconfirmed(hazard, at){
  const seen = hazard.lastSeenAt || hazard.firstPublishedAt;
  if(!seen) return 0;
  const elapsed = new Date(at).getTime() - new Date(seen).getTime();
  return Number.isFinite(elapsed) ? elapsed / 86400000 : 0;
}

/** Whether a warning's own stated expiry has passed. */
function warningExpired(hazard, at){
  return !!hazard.expiresAt && new Date(hazard.expiresAt).getTime() <= new Date(at).getTime();
}

// The event family a warning belongs to, with its colour/severity prefix and the
// trailing "warning" stripped: "Orange Thunderstorm Warning" -> "thunderstorm".
function warningEventLabel(event){
  return String(event || '')
    .replace(/^(?:red|orange|yellow|moderate|severe|extreme)\s+/i, '')
    .replace(/\s+warning$/i, '').trim().toLowerCase() || 'weather';
}

function warningSlug(value){
  return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

// MeteoAlarm issues a separate CAP alert per validity window (and per severity
// step) for one ongoing event, so the same warning arrives several times with
// distinct identifiers. Keying a published hazard by source + event family +
// area collapses those into a single card instead of stacking near-identical
// duplicates that differ only by expiry.
function canonicalWarningId(sourceKey, event, area){
  return `${sourceKey || 'warning'}:${warningSlug(warningEventLabel(event))}:${warningSlug(area)}`;
}

// When alerts collapse onto the same card, keep the worst severity (its title and
// message) and the latest expiry, and union the affected trails, so the card
// shows the most serious currently-active version of the warning.
function mergeWarnings(a, b){
  const primary = (SEVERITY_RANK[b.severity] || 0) > (SEVERITY_RANK[a.severity] || 0) ? b : a;
  const later = (x, y) => !x ? y : !y ? x : (new Date(x).getTime() >= new Date(y).getTime() ? x : y);
  const earlier = (x, y) => !x ? y : !y ? x : (new Date(x).getTime() <= new Date(y).getTime() ? x : y);
  const union = (x, y) => [...new Set([...(x || []), ...(y || [])])];
  return {
    ...a,
    severity: primary.severity, event: primary.event, title: primary.title, message: primary.message,
    identifier: primary.identifier, sourceUrl: primary.sourceUrl || a.sourceUrl,
    expiresAt: later(a.expiresAt, b.expiresAt),
    effectiveAt: earlier(a.effectiveAt, b.effectiveAt),
    firstPublishedAt: earlier(a.firstPublishedAt, b.firstPublishedAt),
    lastSeenAt: later(a.lastSeenAt, b.lastSeenAt),
    trailIds: union(a.trailIds, b.trailIds),
    trailNames: union(a.trailNames, b.trailNames),
  };
}

// Collapse weather warnings that share a canonical (source + event + area) key
// into one, re-keying them to that canonical id so legacy per-alert duplicates
// heal on the next pass. Community hazards keep their own identity and lifecycle.
function dedupeHazards(hazards = []){
  const order = [];
  const byKey = new Map();
  for(const hazard of hazards){
    if(hazard.origin === 'community'){ order.push({ community: hazard }); continue; }
    const key = warningKey(hazard);
    const normalized = { ...hazard, id: key };
    if(byKey.has(key)) byKey.set(key, mergeWarnings(byKey.get(key), normalized));
    else { byKey.set(key, normalized); order.push({ key }); }
  }
  return order.map(entry => entry.community ? entry.community : byKey.get(entry.key));
}

function decodeXml(value = ''){
  return String(value)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&')
    .replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function tag(block, name){
  const pattern = new RegExp(`<(?:(?:[a-z][\\w.-]*):)?${name}\\b[^>]*>([\\s\\S]*?)<\\/(?:(?:[a-z][\\w.-]*):)?${name}>`, 'i');
  return decodeXml(block.match(pattern)?.[1] || '');
}

function link(block){
  const matches = [...block.matchAll(/<link\b([^>]*)\/?\s*>/gi)];
  const preferred = matches.find(match => /application\/cap\+xml/i.test(match[1])) || matches[0];
  return decodeXml(preferred?.[1].match(/href=["']([^"']+)["']/i)?.[1] || '');
}

/**
 * Whether the body we were handed is the *whole* feed.
 *
 * This decides whether a source may remove warnings. `reconcileHazards` treats
 * a complete successful snapshot as the authoritative list of what is currently
 * active, so absence from it is removal evidence -- and a warning removed from
 * `data/dynamic-hazards.json` disappears from the public page.
 *
 * It was hardcoded `true` for any HTTP 200 whose body parsed. A truncated
 * response, a partial transfer or a feed cut off mid-document would therefore
 * have authorised deleting every live warning for that source, silently. An
 * Atom document that was cut short does not carry its closing tag, so requiring
 * it is the cheap honest test: a genuinely quiet feed closes with no entries,
 * and a truncated one does not close at all.
 */
function feedIsComplete(xml){
  return typeof xml === 'string' && /<\/feed\s*>\s*$/i.test(xml.trim());
}

function parseAtomFeed(xml, source = {}){
  if(typeof xml !== 'string' || !/<feed\b/i.test(xml)) throw new Error('Warning source did not return an Atom feed');
  return [...xml.matchAll(/<entry\b[^>]*>([\s\S]*?)<\/entry>/gi)].map(match => {
    const entry = match[1];
    const identifier = tag(entry, 'identifier') || tag(entry, 'id');
    const event = tag(entry, 'event') || tag(entry, 'title') || 'Weather warning';
    const area = tag(entry, 'areaDesc');
    const severity = (tag(entry, 'severity') || 'unknown').toLowerCase();
    return {
      id: `${source.key || 'warning'}:${identifier || `${event}:${area}:${tag(entry, 'sent')}`}`,
      sourceKey: source.key || 'warning-source', sourceLabel: source.label || 'Official warning source',
      sourceUrl: link(entry) || source.url || '', identifier, event, area, severity,
      certainty: (tag(entry, 'certainty') || 'unknown').toLowerCase(),
      urgency: (tag(entry, 'urgency') || 'unknown').toLowerCase(),
      sentAt: tag(entry, 'sent') || tag(entry, 'updated') || null,
      effectiveAt: tag(entry, 'effective') || tag(entry, 'onset') || null,
      expiresAt: tag(entry, 'expires') || null,
      title: tag(entry, 'title') || `${event} — ${area}`,
      summary: tag(entry, 'summary') || tag(entry, 'content') || '',
    };
  }).filter(alert => alert.area && alert.identifier);
}

// The French Alps region spans five departments; a warning names its own.
const FRENCH_ALPS_DEPARTMENT = Object.freeze({
  isere:'Isère', drome:'Drôme', 'hautes-alpes':'Hautes-Alpes',
  'alpes-de-haute-provence':'Alpes-de-Haute-Provence', 'alpes-maritimes':'Alpes-Maritimes',
  var:'Var', vaucluse:'Vaucluse', 'bouches-du-rhone':'Bouches-du-Rhône',
});

// Austria and Germany warn by district (Bezirk, Kreis), not by region, and the
// feed names each one. A walk's province is its district, so the pair is read
// from here: the walk's province -> the district's name as the feed writes it.
// Read against the feeds of 10 December 2026. A district missing here gets no
// weather warning rather than a neighbour's.
const DISTRICT_WARNING_AREA = Object.freeze({
  'meteoalarm-austria': Object.freeze({
    imst:'Imst', innsbruck:'Innsbruck (Stadt)', 'innsbruck-land':'Innsbruck (Land)', kufstein:'Kufstein',
    kitzbuehel:'Kitzbühel', landeck:'Landeck', reutte:'Reutte', schwaz:'Schwaz', osttirol:'Lienz', lienz:'Lienz',
    spittal:'Spittal an der Drau', hermagor:'Hermagor', villach:'Villach (Stadt)', 'villach-land':'Villach Land',
    // Feed of 24 December 2026 for Klagenfurt (Land) and Völkermarkt; the other four had no warning
    // that day, so their names follow the feed's pattern (a wrong name only means no warning).
    'klagenfurt-land':'Klagenfurt (Land)', voelkermarkt:'Völkermarkt', klagenfurt:'Klagenfurt (Stadt)',
    wolfsberg:'Wolfsberg', feldkirchen:'Feldkirchen', 'st-veit-an-der-glan':'Sankt Veit an der Glan',
    'zell-am-see':'Zell am See', 'st-johann-im-pongau':'Sankt Johann im Pongau', pongau:'Sankt Johann im Pongau',
    tamsweg:'Tamsweg', hallein:'Hallein', 'salzburg-umgebung':'Salzburg-Umgebung',
  }),
  'meteoalarm-germany': Object.freeze({
    'garmisch-partenkirchen':'Kreis Garmisch-Partenkirchen', miesbach:'Kreis Miesbach',
    rosenheim:'Kreis und Stadt Rosenheim', traunstein:'Kreis Traunstein',
    'berchtesgadener-land':'Kreis Berchtesgadener Land', 'bad-toelz-wolfratshausen':'Kreis Bad Tölz-Wolfratshausen',
    'weilheim-schongau':'Kreis Weilheim-Schongau', oberallgaeu:'Kreis Oberallgäu', ostallgaeu:'Kreis Ostallgäu',
  }),
});
const DISTRICT_SOURCE_FOR_REGION = Object.freeze({tyrol:'meteoalarm-austria', bavaria:'meteoalarm-germany'});

/** The district a walk is warned under and the feed that names it, or null. */
function trailWarningDistrict(trail){
  const sourceKey = DISTRICT_SOURCE_FOR_REGION[trail.region];
  const name = sourceKey && DISTRICT_WARNING_AREA[sourceKey][trail.province];
  return name ? {sourceKey, name} : null;
}

function trailWarningArea(trail){
  const text = `${trail.area || ''} ${trail.valley || ''}`.toLowerCase();
  if(trail.region === 'lombardy') return 'Lombardia';
  if(trail.region === 'savoy') return trail.province === 'haute-savoie' ? 'Haute-Savoie' : 'Savoie';
  if(trail.region === 'aosta') return 'Valle d\'Aosta';
  if(trail.region === 'piedmont') return 'Piemonte';
  if(trail.region === 'frenchalps' || trail.region === 'provence') return FRENCH_ALPS_DEPARTMENT[trail.province] || null;
  if(/friuli|carnia|tarvis/.test(text)) return 'Friuli-Venezia Giulia';
  if(trail.region === 'veneto' || trail.province === 'belluno') return 'Veneto';
  if(trail.region === 'liguria') return 'Liguria';
  if(['alto-adige', 'trentino'].includes(trail.province)) return 'Trentino-Alto Adige';
  return null;
}

// An avalanche bulletin is matched by the small areas ("micro-regions") a walk's
// line crosses, not by province, and read at the walk's own high point: the
// same bulletin can say moderate in the valley and high on the ridges.
// `trail.avalanche` = {regions, highPoint}, from data/trail-avalanche-regions.json.
//
// ORMA's walks keep to marked paths, so a moderate level (2) is the normal state
// of a winter and not news for them. From considerable (3) up the bulletin
// speaks of avalanches that can reach paths and the foot of slopes.
const AVALANCHE_PUBLISH_FROM = 3;
const AVALANCHE_DANGER_WORDS = Object.freeze({1:'low', 2:'moderate', 3:'considerable', 4:'high', 5:'very high'});
// The bulletins name a band by "treeline" where its height varies by valley.
// 1,800 m is the low end of the treeline in these mountains, so a walk that
// climbs past it is read against the upper band: the cautious side.
const TREELINE_M = 1800;

function avalancheBoundMetres(bound){
  if(bound === undefined || bound === null || bound === '') return null;
  if(String(bound).toLowerCase() === 'treeline') return TREELINE_M;
  const metres = Number(bound);
  return Number.isFinite(metres) ? metres : null;
}

/** The highest level among the bands that reach this height; any band if unknown. */
function avalancheDangerAt(bands = [], metres){
  const known = Number.isFinite(metres);
  const levels = bands.filter(band => !known
    || ((band.from === null || band.from === undefined || metres >= band.from)
      && (band.below === null || band.below === undefined || metres < band.below)))
    .map(band => band.level);
  return levels.length ? Math.max(...levels) : 0;
}

/** The bulletin's micro-regions this walk crosses, or none. */
function avalancheRegionsForTrail(alert, trail){
  const mine = new Set((trail.avalanche && trail.avalanche.regions) || []);
  return (alert.regions || []).filter(region => mine.has(region.id));
}

function avalancheAppliesToTrail(alert, trail){
  return avalancheRegionsForTrail(alert, trail).length > 0
    && avalancheDangerAt(alert.bands, trail.avalanche.highPoint) >= AVALANCHE_PUBLISH_FROM;
}

function avalancheSeverity(level){
  return level >= 5 ? 'extreme' : level >= 4 ? 'severe' : 'moderate';
}

// One warning per level and set of micro-regions, so every walk on a card has
// the same level at its own height and the card names only its own areas.
function avalancheWarnings(alert, trails, at){
  const groups = new Map();
  for(const trail of trails){
    const regions = avalancheRegionsForTrail(alert, trail);
    if(!regions.length) continue;
    const level = avalancheDangerAt(alert.bands, trail.avalanche.highPoint);
    if(level < AVALANCHE_PUBLISH_FROM) continue;
    const key = `${level}:${regions.map(region => region.id).join('+')}`;
    if(!groups.has(key)) groups.set(key, { level, regions, trails: [] });
    groups.get(key).trails.push(trail);
  }
  return [...groups.values()].map(({ level, regions, trails: matched }) => {
    const word = AVALANCHE_DANGER_WORDS[level];
    // Names can carry their own commas ("Agordino, Zoldano"), so a slash.
    const area = regions.map(region => region.name).join(' / ');
    return {
      // Keyed on the areas and the level, not the bulletin, so tomorrow's
      // bulletin saying the same thing carries the same warning on.
      id: `${alert.sourceKey}:avalanche-${level}:${warningSlug(regions.map(region => region.id).join(' '))}`,
      kind: 'avalanche', state: 'active', severity: avalancheSeverity(level),
      event: 'Avalanche danger', area, dangerLevel: level, dangerWord: word,
      regionIds: regions.map(region => region.id),
      title: `Avalanche danger ${level} of 5, ${word}, for ${area}`,
      message: `The avalanche bulletin gives ${word} danger (${level} of 5) at this walk's height. Keep to the cleared path, stay away from the foot of steep snowy slopes, and turn back where snow covers the way.`,
      summary: alert.summary || '',
      sourceKey: alert.sourceKey, sourceLabel: alert.sourceLabel, sourceUrl: alert.sourceUrl,
      identifier: alert.identifier, effectiveAt: alert.effectiveAt, expiresAt: alert.expiresAt,
      firstPublishedAt: at, lastSeenAt: at, removalRequiresHumanReview: true,
      trailIds: matched.map(trail => trail.id), trailNames: matched.map(trail => trail.name),
    };
  });
}

/** The key two warnings share when they are the same warning. */
function warningKey(hazard){
  return hazard.kind === 'avalanche' ? hazard.id : canonicalWarningId(hazard.sourceKey, hazard.event, hazard.area);
}

function alertAppliesToTrail(alert, trail){
  if(alert.kind === 'avalanche') return avalancheAppliesToTrail(alert, trail);
  // A district is matched by its whole name and only in its own country's feed:
  // "Villach Land" is not "Villach (Stadt)", and Italy has its own Imst-like names.
  const district = trailWarningDistrict(trail);
  if(district) return alert.sourceKey === district.sourceKey && String(alert.area || '').trim() === district.name;
  if(DISTRICT_SOURCE_FOR_REGION[trail.region] || Object.hasOwn(DISTRICT_WARNING_AREA, alert.sourceKey)) return false;
  const target = trailWarningArea(trail);
  if(!target) return false;
  const area = alert.area.toLowerCase();
  if(target === 'Haute-Savoie') return /haute[- ]savoie/.test(area) || /auvergne[- ]rh[oô]ne[- ]alpes/.test(area);
  if(target === 'Savoie') return (!/haute[- ]savoie/.test(area) && /(^|\W)savoie(\W|$)/.test(area)) || /auvergne[- ]rh[oô]ne[- ]alpes/.test(area);
  const alternatives = {
    'Trentino-Alto Adige': /trentino|alto adige|s[uü]dtirol/,
    Veneto: /veneto/,
    Lombardia: /lombardia|lombardy/,
    Liguria: /liguria/,
    'Friuli-Venezia Giulia': /friuli|venezia giulia/,
    "Valle d'Aosta": /aosta|vall[eé]e d.aoste/,
    Piemonte: /piemonte|piedmont/,
    'Isère': /is[eè]re|auvergne[- ]rh[oô]ne[- ]alpes/,
    'Drôme': /dr[oô]me|auvergne[- ]rh[oô]ne[- ]alpes/,
    'Hautes-Alpes': /hautes[- ]alpes|provence[- ]alpes[- ]c[oô]te/,
    'Alpes-de-Haute-Provence': /alpes[- ]de[- ]haute[- ]provence|provence[- ]alpes[- ]c[oô]te/,
    'Alpes-Maritimes': /alpes[- ]maritimes|provence[- ]alpes[- ]c[oô]te/,
    Var: /(^|\W)var(\W|$)|provence[- ]alpes[- ]c[oô]te/,
    Vaucluse: /vaucluse|provence[- ]alpes[- ]c[oô]te/,
    'Bouches-du-Rhône': /bouches[- ]du[- ]rh[oô]ne|provence[- ]alpes[- ]c[oô]te/,
  };
  return alternatives[target]?.test(area) || false;
}

function shouldPublishAlert(alert){
  if(['severe', 'extreme'].includes(alert.severity)) return true;
  return alert.severity === 'moderate' && DOG_CRITICAL_EVENTS.test(alert.event);
}

function publicWarnings(alert, trails, at){
  if(alert.kind === 'avalanche') return avalancheWarnings(alert, trails, at);
  const warning = publicWarning(alert, trails, at);
  return warning ? [warning] : [];
}

function publicWarning(alert, trails, at){
  const matched = trails.filter(trail => alertAppliesToTrail(alert, trail));
  if(!matched.length || !shouldPublishAlert(alert)) return null;
  const eventLabel=warningEventLabel(alert.event);
  return {
    id: canonicalWarningId(alert.sourceKey, alert.event, alert.area), state: 'active', severity: alert.severity, event: alert.event, area: alert.area,
    title: `${eventLabel} warning for ${alert.area}`,
    message: `An official ${alert.severity} ${eventLabel.toLowerCase()} warning applies to this area. Check the source and local conditions before setting out. This is not a trail-closure notice.`,
    sourceKey: alert.sourceKey, sourceLabel: alert.sourceLabel, sourceUrl: alert.sourceUrl,
    identifier: alert.identifier, effectiveAt: alert.effectiveAt, expiresAt: alert.expiresAt,
    firstPublishedAt: at, lastSeenAt: at, removalRequiresHumanReview: true,
    trailIds: matched.map(trail => trail.id), trailNames: matched.map(trail => trail.name),
  };
}

function reconcileHazards(previous = [], observations = [], sourceResults = [], trails = [], options = {}){
  const at = options.at || new Date().toISOString();
  const successful = new Set(sourceResults.filter(source => source.ok).map(source => source.key));
  const complete = new Set(sourceResults.filter(source => source.ok && source.completeSnapshot === true).map(source => source.key));
  const failed = new Map(sourceResults.filter(source => !source.ok).map(source => [source.key, source.error || 'Source unavailable']));
  const observed = new Map();
  observations.forEach(alert => {
    publicWarnings(alert, trails, at).forEach(warning => {
      const existing = observed.get(warning.id);
      observed.set(warning.id, existing ? mergeWarnings(existing, warning) : warning);
    });
  });
  const next = [];
  previous.forEach(old => {
    // Community hazards have their own lifecycle: they are vetted, re-vetted and
    // expired by the Hazard Analyst, never reconciled against the weather feeds.
    if(old.origin === 'community'){ next.push(old); return; }
    const fresh = observed.get(old.id);
    if(fresh){
      next.push({ ...old, ...fresh, firstPublishedAt: old.firstPublishedAt || at, sourceStatus: 'available' });
      observed.delete(old.id);
      return;
    }
    if(failed.has(old.sourceKey)){
      next.push({ ...old, sourceStatus: 'unavailable', sourceError: failed.get(old.sourceKey), lastCheckedAt: at });
      return;
    }
    // A complete successful feed is the authoritative snapshot of currently
    // active warnings. Absence here is upstream removal evidence, not outage.
    if(complete.has(old.sourceKey)) return;
    // A warning whose own stated expiry has passed, on a source that answered
    // successfully, is over. Removal is automatic; there is no human gate.
    const expired = old.expiresAt && new Date(old.expiresAt).getTime() <= new Date(at).getTime();
    if(successful.has(old.sourceKey) && expired) return;
    // Only a warning that never stated an expiry. One that did has a way out
    // already -- the rule above -- and its source has published a validity
    // period, which seven days of silence does not get to overrule: a feed that
    // says "valid until the 20th" is still saying so on the 9th.
    if(successful.has(old.sourceKey) && !old.expiresAt
      && daysUnconfirmed(old, at) >= UNCONFIRMED_REMOVAL_DAYS) return;
    next.push({ ...old, lastCheckedAt: at });
  });
  next.push(...observed.values());
  return dedupeHazards(next).sort((a, b) => String(b.severity).localeCompare(String(a.severity)) || a.title.localeCompare(b.title));
}

function buildHazardArtifacts(previousData, observations, sourceResults, trails, options = {}){
  const at = options.at || new Date().toISOString();
  const hazards = reconcileHazards(previousData?.hazards || [], observations, sourceResults, trails, { at });
  // Compare on the canonical key, not the raw id, so a warning that was merged or
  // re-keyed (legacy per-alert id -> canonical id) is not misreported as removed.
  const remainingKeys = new Set(hazards.map(warningKey));
  const completeSources = new Set(sourceResults.filter(source => source.ok && source.completeSnapshot === true).map(source => source.key));
  const automaticallyRemoved = (previousData?.hazards || []).filter(item => item.origin !== 'community' && !remainingKeys.has(warningKey(item))).map(item => ({
    hazardId:item.id, sourceKey:item.sourceKey, sourceLabel:item.sourceLabel || null,
    title:item.title || null, removedAt:at,
    reason:completeSources.has(item.sourceKey)?'absent-from-complete-authoritative-snapshot'
      :warningExpired(item,at)?'source-warning-expired'
      :`unconfirmed-by-its-source-for-${UNCONFIRMED_REMOVAL_DAYS}-days`,
  }));
  return {
    publicData: { contractVersion: '1.0.0', generatedAt: at, hazards },
    reviewQueue: { contractVersion: '1.0.0', generatedAt: at, items: hazards.filter(item => item.state === 'resolution-review') },
    status: {
      contractVersion: '1.0.0', checkedAt: at,
      summary: { active: hazards.filter(item => item.state === 'active').length, awaitingRemovalReview: hazards.filter(item => item.state === 'resolution-review').length, automaticallyRemoved: automaticallyRemoved.length, sourceFailures: sourceResults.filter(item => !item.ok).length },
      sources: sourceResults,
      automaticRemovals: automaticallyRemoved,
      policy: `Authoritative warnings are added and removed automatically: a warning absent from a complete successful snapshot, past its own stated expiry on a source that answered, or not carried by an answering source for ${UNCONFIRMED_REMOVAL_DAYS} days, is removed without human review. Source failure never means safe. Community reports follow the separate Hazard Analyst vetting lifecycle.`,
    },
  };
}

function applyHazardReview(publicData, ledger, input, options = {}){
  const at = options.at || new Date().toISOString();
  const actions = new Set(['confirm-resolved', 'keep-active']);
  if(!actions.has(input.action)) throw new Error('A valid hazard review action is required');
  const hazard = (publicData.hazards || []).find(item => item.id === input.hazardId);
  if(!hazard) throw new Error('Hazard review item was not found');
  if(input.action === 'confirm-resolved' && hazard.state !== 'resolution-review') throw new Error('Only a resolution candidate can be removed');
  const decision = { hazardId: hazard.id, action: input.action, note: String(input.note || '').trim().slice(0, 1000), reviewedAt: at, reviewedBy: 'local-editor' };
  const hazards = input.action === 'confirm-resolved'
    ? publicData.hazards.filter(item => item.id !== hazard.id)
    : publicData.hazards.map(item => item.id === hazard.id ? { ...item, state: 'active', keptActiveAt: at, nextRemovalReviewAt:new Date(new Date(at).getTime()+24*60*60*1000).toISOString(), resolutionDetectedAt: null } : item);
  return {
    publicData: { ...publicData, generatedAt: at, hazards },
    ledger: { contractVersion: '1.0.0', updatedAt: at, decisions: [...(ledger?.decisions || []), decision] },
    decision,
  };
}

module.exports = { feedIsComplete,UNCONFIRMED_REMOVAL_DAYS,daysUnconfirmed,warningExpired,AVALANCHE_PUBLISH_FROM,AVALANCHE_DANGER_WORDS,TREELINE_M,avalancheBoundMetres,avalancheDangerAt,avalancheAppliesToTrail,avalancheWarnings,warningKey,publicWarnings, parseAtomFeed, trailWarningArea, alertAppliesToTrail, shouldPublishAlert, reconcileHazards, buildHazardArtifacts, applyHazardReview, canonicalWarningId, mergeWarnings, dedupeHazards };
