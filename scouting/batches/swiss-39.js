'use strict';
// Swiss batch of train 23: 24 signposted walks in the canton of Bern and 15 joined official sections, built as one batch.
const bern = require('./swiss-bern/spec'), joined = require('./swiss-joined/spec');
const walks = [...bern.walks, ...joined.walks];
const own = new Set(bern.walks.map(w => w.id));
module.exports = { ...joined,
  batch: 'Swiss batch 2 (signposted hiking routes in the canton of Bern, and joined signposted sections in Bern, Glarus, Schwyz, Lucerne and Graubünden)',
  source: { ...joined.source, header: () => 'new-trail Switzerland signposted routes batch 2' },
  countNote: `with ${walks.length} waymarked walks in northern Switzerland (Swiss batch 2).`,
  walks, dogs: (w, ...rest) => (own.has(w.id) ? bern : joined).dogs(w, ...rest),
};
