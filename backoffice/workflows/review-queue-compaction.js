'use strict';

/**
 * Keeping dossier-review-queue under Firestore's 1 MB property limit.
 *
 * (History. Since 14 December 2026 the store keeps the queue's items in pages
 * and the only ceiling left is one review's: see ITEM_BUDGET below.)
 *
 * On 2026-09-10 the worker began failing every pass:
 *
 *   3 INVALID_ARGUMENT: The value of property "data" is longer than
 *   1048487 bytes.
 *
 * The artifact was 960 KB of a 1,024 KB ceiling — under it, so the copy that
 * existed was fine and the next write was not. Two things put it there, and
 * both need fixing or it comes straight back.
 *
 * 1. The queue is append-only. Items are pushed when a gate opens and marked
 *    `processed` when it is decided, but nothing ever removes them, so every
 *    review ever decided still carried its full evidence. 29 of 33 items were
 *    decided, and the desk shows none of them: it renders `awaiting-human`
 *    only. A decided review needs its decision kept, not its evidence — and
 *    the evidence was never unique to the queue anyway. Each specialist output
 *    is already its own document at `trail-specialist-output-<jobId>`; the
 *    queue held a second copy.
 *
 * 2. The copy is full-resolution. Geometry is 92% of a cartographer output —
 *    23.5 KB of 25.6 KB — and the desk's only use for it is a 700x300 SVG
 *    sketch inside "Show the evidence". A few hundred coordinates draw that no
 *    better than eighty do.
 *
 * Those two took it from 94% to 57%, and unblocked the worker. They were not
 * enough on their own, and the measurement said so: a review still waiting is
 * 91-114 KB, eight of them are nearly the whole artifact, and twenty would
 * break it again. Trimming the route only touches the cartographer's share.
 *
 * So a waiting review keeps a summary and not the record. Everything the desk
 * renders without being asked -- the distances, whether the loop closes, the
 * claims, the sketch, the source link -- stays inline. The full agent output,
 * which the desk only shows when someone opens "Show the evidence", is fetched
 * from its own document at that point.
 *
 * And because none of that is a guarantee -- it is a smaller number multiplied
 * by a count nobody bounds -- the queue is fitted to a byte budget on the way
 * out. Over budget, the reviews waiting longest give up their summaries too,
 * newest first, until it fits. Degrading in a stated order beats failing every
 * write, which is what this artifact did for five hours.
 */

/**
 * Enough points to draw the route recognisably at the size it is drawn.
 * The SVG is 700px wide, so thirty-two points is roughly one every twenty-two
 * pixels: the shape, the loop and the turns, not every bend. It was eighty
 * until 14 December 2026, when the catalogue's 1,454 lined trails outgrew the
 * queue budget at about 2.3 KB a review; the preview is most of that, so it got
 * coarser rather than the store bigger. The queue has since changed shape (its
 * items are kept in pages, see ITEM_BUDGET), so the sketch is no longer what
 * bounds the catalogue; it stays coarse because every review the desk loads
 * costs these bytes.
 */
const MAX_PREVIEW_POINTS = 32;

/**
 * Sampled points between the two ends need no more than about ten metres, four
 * decimals of a degree, at twenty-two pixels a point. The ends stay exact,
 * because whether a route closes is read off them. This takes about a third
 * off every preview.
 */
const PREVIEW_DECIMALS = 4;
const roundPreviewPoint = point => (Array.isArray(point)
  ? point.map(value => (typeof value === 'number' ? Number(value.toFixed(PREVIEW_DECIMALS)) : value))
  : point);

/**
 * Evenly spaced samples, keeping the first and last exactly. Keeping the true
 * last point matters: dropping it opens a visible gap in a loop, and whether a
 * route closes is one of the things the reviewer is looking at.
 */
function simplifyCoordinates(coordinates, max = MAX_PREVIEW_POINTS) {
  if (!Array.isArray(coordinates) || coordinates.length <= max || max < 2) return coordinates;
  const step = (coordinates.length - 1) / (max - 1);
  const sampled = [];
  for (let index = 0; index < max; index += 1) sampled.push(roundPreviewPoint(coordinates[Math.round(index * step)]));
  sampled[0] = coordinates[0];
  sampled[sampled.length - 1] = coordinates[coordinates.length - 1];
  return sampled;
}

/**
 * What a summarised output keeps, beyond what the desk draws.
 *
 * Compaction is a size measure and it was deciding verdicts. Seven of the
 * fourteen fields the gate reads off a specialist result were being dropped --
 * `routeGuidance`, `relation`, `routeNumbersAbsent`, `routeNumbersUnmeasured`,
 * `trailRecord`, `routeConformance`, `claimContracts` -- so a walk whose
 * directions the map and ORMA's own record had answered was refused once its
 * queue item had been summarised, for evidence that was never research in the
 * first place but a measurement the cartographer had already made.
 *
 * Every one of them is small. `routeGuidance` is 47 bytes for an ordinary
 * walk, and its segments are written without their point lists for this very
 * reason; `routeConformance` is rounded numbers; `trailRecord` is an id, a
 * name, a start point and a list of refs. None of them is why the artifact
 * reached 960 KB of a 1,024 KB ceiling. Geometry and claim evidence are, and
 * those are still trimmed and still fetched from the output's own document.
 *
 * The rule this encodes: compaction may drop what is bulky; it may not drop
 * what decides. A test reads the gate's own source for every field it takes
 * off a result and fails on any that is neither kept here nor named below.
 *
 * Measured on the Tre Cime survey, the largest in the catalogue: the full
 * output is 20 KB, the summary was 2.4 KB and is now 3.4 KB -- 12% of the
 * record to 17%. That is 308 waiting reviews inside the 1,024 KB ceiling
 * instead of 442, against a catalogue of 163 trails, so every trail in it
 * could wait at the gate at once and the artifact would still be under a
 * third full. A test holds that headroom.
 */
const DECIDING_FIELDS = Object.freeze([
  'summary', 'recommendation', 'comparison', 'assessment', 'source',
  'relation', 'routeGuidance', 'routeNumbersAbsent', 'routeNumbersUnmeasured',
  'trailRecord', 'routeConformance', 'claimContracts',
]);

/**
 * Two lists that decide and can also be long: an open question blocks a trail,
 * and so does a geometry blocker, but both are free text and one dossier
 * reached the gate with 110 of them.
 *
 * Dropping them changed a verdict in the permissive direction -- a trail with
 * an open question read as a trail with none -- which is the worse way for a
 * gate to be wrong. Keeping them whole is what the byte ceiling forbids. So
 * they are kept, bounded, and visibly so: the count that matters survives, the
 * text is cut at a length that still identifies the question, and the tail
 * says how many more are in the output's own document.
 */
const BUDGET_LIST = 12;
const BUDGET_ENTRY = 300;
function boundedList(values) {
  if (!Array.isArray(values)) return values;
  const cut = values.slice(0, BUDGET_LIST).map(value => {
    const text = String(value);
    return text.length > BUDGET_ENTRY ? `${text.slice(0, BUDGET_ENTRY - 1)}…` : text;
  });
  if (values.length > BUDGET_LIST) cut.push(`…and ${values.length - BUDGET_LIST} more, in the full agent output`);
  return cut;
}
const BOUNDED_FIELDS = Object.freeze(['openQuestions', 'blockers']);

/**
 * What the desk draws from an output without being asked, and what the gate
 * decides on. Everything else is behind "Show the evidence", so it can live in
 * the output's own document and be fetched when that is opened.
 */
function summariseOutput(output) {
  if (!output || typeof output !== 'object') return output;
  const result = output.result || {};
  const geometry = result.geometry && Array.isArray(result.geometry.coordinates)
    ? {
      coordinates: simplifyCoordinates(result.geometry.coordinates),
      simplified: result.geometry.coordinates.length > MAX_PREVIEW_POINTS,
      simplifiedFromPointCount: result.geometry.coordinates.length,
    }
    : undefined;
  const summary = {
    agentId: output.agentId,
    jobId: output.jobId,
    // The pointer is the whole contract: without it the detail is unreachable
    // and this is data loss rather than compaction.
    resultRef: output.jobId ? `firestore:trail-specialist-output-${output.jobId}` : undefined,
    result: {
      ...Object.fromEntries(DECIDING_FIELDS
        .filter(field => result[field] !== undefined)
        .map(field => [field, result[field]])),
      ...Object.fromEntries(BOUNDED_FIELDS
        .filter(field => result[field] !== undefined)
        .map(field => [field, boundedList(result[field])])),
      // The checklist reads category and value; a claim's sources and evidence
      // are the part that is large, and the part behind the disclosure.
      claims: Array.isArray(result.claims)
        ? result.claims.map(claim => ({
          id: claim.id, category: claim.category, finding: claim.finding,
          proposedValue: claim.proposedValue,
        }))
        : undefined,
      ...(geometry ? { geometry } : {}),
      detailWithheld: true,
    },
  };
  return JSON.parse(JSON.stringify(summary));
}

/**
 * The retry ledger, as the desk states it: "water: source exhausted". The
 * attempts themselves carry the model's reasoning and are the bulk of it.
 */
function trimResolution(ledger) {
  if (!ledger || typeof ledger !== 'object') return ledger;
  const entries = Object.entries(ledger).map(([key, entry]) => [key, {
    agentId: entry && entry.agentId,
    claimId: entry && entry.claimId,
    category: entry && entry.category,
    originalFinding: entry && entry.originalFinding,
    state: entry && entry.state,
    attemptCount: entry && Array.isArray(entry.attempts) ? entry.attempts.length : undefined,
  }]);
  return Object.fromEntries(entries.map(([key, entry]) => [key,
    Object.fromEntries(Object.entries(entry).filter(([, value]) => value !== undefined))]));
}

/**
 * A waiting gate's blocking reasons are not reading material -- they are the
 * ballot. Approving requires an accepted entry per blocker, and
 * acceptedBlockerMap keys on the blocker's exact text, which the gate then
 * checks against the full list recomputed from the specialist outputs. So
 * abridging this list does not cost detail, it costs the decision:
 *
 *   - drop entry 41 and that blocker can never be accepted, because nothing
 *     ever shows it to the person who would accept it;
 *   - truncate a long entry and the acceptance is filed under
 *     "<300 chars>…" while the gate looks for the whole sentence, so the tick
 *     matches nothing.
 *
 * Either way the desk offers an approval, the moderator fills in every box it
 * shows, the decision is queued, and the worker's compile refuses it -- out of
 * sight, because decisions are queued. That is the same silent-death shape as
 * the route-guidance regex (#591), arrived at from the other direction.
 *
 * So the ballot is kept whole here. The queue budget is still enforced, by the
 * tiers below, and when one of them does have to abridge a ballot it says so
 * and the desk stops offering an approval it could not complete.
 */

/** A waiting review, small enough to keep every waiting review. */
function summariseWaitingItem(item) {
  return {
    ...item,
    specialistOutputs: Array.isArray(item.specialistOutputs) ? item.specialistOutputs.map(summariseOutput) : item.specialistOutputs,
    claimResolution: trimResolution(item.claimResolution),
  };
}

/** One specialist output, shrunk to what a person reviewing it needs to see. */
function previewOutput(output) {
  const result = output && output.result;
  const coordinates = result && result.geometry && result.geometry.coordinates;
  if (!Array.isArray(coordinates) || coordinates.length <= MAX_PREVIEW_POINTS) return output;
  return {
    ...output,
    result: {
      ...result,
      geometry: {
        ...result.geometry,
        coordinates: simplifyCoordinates(coordinates),
        // Say that this is a sketch, so nothing downstream mistakes it for the
        // surveyed line. The full geometry is in the output's own document.
        simplified: true,
        simplifiedFromPointCount: coordinates.length,
      },
    },
    resultRef: `firestore:trail-specialist-output-${output.jobId}`,
  };
}

function previewOutputs(outputs) {
  return Array.isArray(outputs) ? outputs.map(previewOutput) : outputs;
}

/**
 * A decided review keeps what it decided and drops what it decided from. The
 * evidence stays reachable: every output it held is its own document, and the
 * ids are kept here so the trail from decision back to evidence is unbroken.
 */
function compactDecidedItem(item) {
  if (!item || typeof item !== 'object') return item;
  if (item.state === 'awaiting-human') return summariseWaitingItem(item);
  if (!item.specialistOutputs && !item.claimResolution) return item;
  const { specialistOutputs, claimResolution, ...kept } = item;
  return { ...kept, specialistOutputRefs: outputRefs(item) };
}

/**
 * Applied on every write, so the backlog compacts itself on the first pass
 * that succeeds rather than needing a migration nobody would remember to run.
 */
function compactReviewQueue(queue) {
  if (!queue || !Array.isArray(queue.items)) return queue;
  return { ...queue, items: queue.items.map(compactDecidedItem) };
}

/**
 * The most one review may hold. There is no budget for the queue as a whole.
 *
 * Until 14 December 2026 there was: the queue was one artifact, written whole,
 * and QUEUE_BUDGET bounded it -- 700 KB, then 2.7 MB, then 3.5 MB, which was
 * the last raise the store allowed (half its MAX_ARTIFACT_BYTES, and a single
 * Firestore commit tops out near 10 MiB). At about 1.4 KB a review that held
 * roughly 2,570 lined trails, and the catalogue is aiming at 10,000.
 *
 * The store now keeps the queue's items in pages (firestore-backoffice-store.js,
 * item-pages-v1): each page its own document of at most PAGE_BYTES, as many
 * pages as the list needs, and a write sends only the pages that changed. So
 * the only size that still has a ceiling is one review's, which must fit one
 * page with room to spare. Nothing realistic comes near it -- a waiting review
 * is a few kilobytes, the heaviest ever seen about 114 KB -- so the tiers below
 * now only ever touch a pathological review, and never because of how many
 * other reviews are waiting. That matters for verdicts as much as for size:
 * every degradation a whole-queue budget used to force on the oldest reviews
 * (their summaries, then their ballots) is gone.
 */
const ITEM_BUDGET = 600_000;

function itemBytes(item) {
  return Buffer.byteLength(JSON.stringify(item) || '', 'utf8');
}

function queueBytes(queue) {
  return Buffer.byteLength(JSON.stringify(queue) || '', 'utf8');
}

/** Oldest first by when the gate opened, so "longest waiting" is well defined. */
function openedAt(item) {
  const value = item && (item.openedAt || item.updatedAt);
  const parsed = value ? new Date(value).valueOf() : NaN;
  return Number.isNaN(parsed) ? 0 : parsed;
}

/** The evidence pointers an item keeps whenever it gives its evidence up. */
function outputRefs(item) {
  // One pointer per document. Several outputs can share a job id, and a list
  // repeating the same reference forty times is noise, not provenance.
  return [...new Set((item.specialistOutputs || [])
    .map(output => output && output.jobId).filter(Boolean)
    .map(jobId => `firestore:trail-specialist-output-${jobId}`))];
}

/** Tier 2: a waiting review gives up its summaries, keeping the pointers. */
function stripWaiting(item) {
  const { specialistOutputs, claimResolution, ...kept } = item;
  return { ...kept, specialistOutputRefs: outputRefs(item), detailWithheld: 'queue-budget' };
}

/**
 * Tier 3: the reasons themselves, cut to the few that lead.
 *
 * This is the point where a ballot stops being complete, so it says so.
 * blockingReasonsAbridged is what the desk reads to stop offering an approval
 * whose boxes it can no longer all show -- an incomplete ballot is a decision
 * that would be refused after it was queued, which the moderator never sees.
 */
const BUDGET_REASONS = 6;
function trimReasons(item) {
  const reasons = Array.isArray(item.blockingReasons) ? item.blockingReasons : [];
  if (reasons.length <= BUDGET_REASONS) return item;
  return {
    ...item,
    blockingReasons: [...reasons.slice(0, BUDGET_REASONS),
      `…and ${reasons.length - BUDGET_REASONS} more, in the full agent output`],
    blockingReasonsAbridged: true,
  };
}

/**
 * Tier 3b: the count and nothing else. A review that reaches here still
 * appears, still says it is blocked, and still points at its evidence -- a
 * trail waiting on a person must never vanish from the queue to save bytes.
 */
function countReasons(item) {
  const reasons = Array.isArray(item.blockingReasons) ? item.blockingReasons : [];
  if (!reasons.length) return item;
  return {
    ...item,
    blockingReasons: [`${reasons.length} blocking ${reasons.length === 1 ? 'reason' : 'reasons'}, in the full agent output`],
    blockingReasonsAbridged: true,
    detailWithheld: 'queue-budget',
  };
}

/** Tier 4: a decided review is already a stub; the decision itself is on the trail. */
function isProcessedStub(item) {
  return item && item.state !== 'awaiting-human';
}

/**
 * Fitted on the way out, in tiers, stopping the moment it fits.
 *
 * Every review is held to ITEM_BUDGET on its own: an oversized one gives up its
 * summaries, then the tail of its ballot, then all but the count, and says so.
 * A review that reaches the last tier still appears, still says it is blocked,
 * and still points at its evidence -- a trail waiting on a person must never
 * vanish from the queue to save bytes.
 *
 * A caller may also pass a budget for the whole queue (options.budget), for a
 * copy written somewhere that does have one ceiling. Then the review that has
 * waited longest gives way first, because the newest gates are the ones being
 * worked now and an old one can be re-read from the agent outputs, which are
 * never touched by any of this; and the last tier drops decided stubs, whose
 * decision lives on the trail in trail-orchestration. The store needs no such
 * budget since the queue moved to pages, so the worker passes none.
 *
 * Degrading in a stated order beats failing every write, which is what this
 * artifact did for five hours on 2026-09-10.
 */
function fitReviewQueue(queue, options = {}) {
  const budget = options.budget || Infinity;
  const itemBudget = options.itemBudget || ITEM_BUDGET;
  const compacted = compactReviewQueue(queue);
  if (!compacted || !Array.isArray(compacted.items)) return compacted;

  let items = compacted.items.slice();
  const withheld = [];
  const label = item => (item && (item.reviewId || item.candidateId)) || 'unnamed review';

  // Each review on its own first: this is the only ceiling the store has.
  items = items.map(item => {
    if (!item || itemBytes(item) <= itemBudget) return item;
    let next = item;
    let recorded = false;
    const tiers = [
      [entry => entry.state === 'awaiting-human' && entry.specialistOutputs, stripWaiting, true],
      [entry => Array.isArray(entry.blockingReasons), trimReasons, false],
      [entry => Array.isArray(entry.blockingReasons) && entry.blockingReasons.length > 1, countReasons, true],
    ];
    for (const [applies, transform, record] of tiers) {
      if (itemBytes(next) <= itemBudget) break;
      if (!applies(next)) continue;
      const shrunk = transform(next);
      if (shrunk === next) continue;
      next = shrunk;
      if (record && !recorded) { withheld.push(label(item)); recorded = true; }
    }
    return next;
  });

  if (queueBytes({ ...compacted, items }) > budget) {
    const oldestFirst = predicate => items
      .map((item, index) => ({ index, item }))
      .filter(entry => predicate(entry.item))
      .sort((a, b) => openedAt(a.item) - openedAt(b.item));

    const applyTier = (predicate, transform, record) => {
      for (const entry of oldestFirst(predicate)) {
        if (queueBytes({ ...compacted, items }) <= budget) return;
        const next = transform(entry.item);
        if (next === entry.item) continue;
        items[entry.index] = next;
        if (record && !withheld.includes(label(entry.item))) withheld.push(label(entry.item));
      }
    };

    applyTier(item => item && item.state === 'awaiting-human' && item.specialistOutputs, stripWaiting, true);
    applyTier(item => item && Array.isArray(item.blockingReasons), trimReasons, false);
    applyTier(item => item && Array.isArray(item.blockingReasons) && item.blockingReasons.length > 1, countReasons, true);

    // Last resort: drop decided stubs entirely, oldest first.
    if (queueBytes({ ...compacted, items }) > budget) {
      const droppable = oldestFirst(isProcessedStub);
      for (const entry of droppable) {
        if (queueBytes({ ...compacted, items }) <= budget) break;
        items[entry.index] = null;
      }
      items = items.filter(Boolean);
    }
  }

  return {
    ...compacted,
    items,
    // Never silently: the desk has to be able to say why a card is thin.
    ...(withheld.length ? { detailWithheldFor: withheld, detailWithheldReason: 'queue-budget' } : {}),
  };
}

module.exports = {DECIDING_FIELDS,BOUNDED_FIELDS,BUDGET_LIST,BUDGET_ENTRY,boundedList,
  MAX_PREVIEW_POINTS,
  ITEM_BUDGET,
  summariseOutput,
  trimResolution,
  fitReviewQueue,
  BUDGET_REASONS,
  simplifyCoordinates,
  previewOutput,
  previewOutputs,
  compactDecidedItem,
  compactReviewQueue,
};
