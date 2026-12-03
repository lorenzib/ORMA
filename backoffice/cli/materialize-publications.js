#!/usr/bin/env node
'use strict';

const fs = require('fs/promises');
const path = require('path');
const { FirestoreBackofficeStore } = require('../services/firestore-backoffice-store');
const { materializeApprovedPublications } = require('../workflows/materialize-approved-publications');
const { publicationRequestIsRetryable, recordPublicationFailure } = require('../workflows/publication-failure-receipts');
const { loadProductionTrails } = require('../../scripts/load-production-trails');

async function main(){
  const root = path.resolve(__dirname,'../..'); const store = new FirestoreBackofficeStore();
  const [requests,staging] = await Promise.all([store.getArtifact('publication-requests'),store.getArtifact('publication-staging')]);
  const at=new Date().toISOString();const forceRetry=process.env.ORMA_PUBLICATION_FORCE_RETRY==='true';
  const target = path.join(root,'data','verified-trail-overrides.json');
  const overrides = JSON.parse(await fs.readFile(target,'utf8'));
  const factsTarget = path.join(root,'data','route-operational-facts.json');
  const operationalFacts = JSON.parse(await fs.readFile(factsTarget,'utf8'));
  const approved = (requests?.requests || []).filter(request=>publicationRequestIsRetryable(request,{at,force:forceRetry}));
  const routesByCandidate = {};
  for(const request of approved){
    routesByCandidate[request.candidateId] = await store.getArtifact(`route-proposal-${request.candidateId}`);
  }
  const result = materializeApprovedPublications({
    requests, staging, routesByCandidate, overrides, operationalFacts, at, forceRetry,
    // What each walk already measures, so a disagreement the catalogue already
    // carries is not mistaken for one this publication introduced.
    productionTrails: loadProductionTrails(root),
  });
  // A refusal is a durable receipt, not a dropped request. Without one the walk
  // would be re-approved and refused on every pass with nothing saying why, and
  // the only visible symptom would be a publication that never arrives.
  if(result.refused?.length){
    for(const refusal of result.refused){
      console.log(`[orma-publication] Refused ${refusal.trailId}: ${refusal.message}.`);
    }
    // One receipt per walk, carrying that walk's own reason: a joined message
    // put all twelve refusals on every walk's board row on 2 December.
    let artifact = requests; let recorded = 0;
    for(const refusal of result.refused){
      const failed = recordPublicationFailure(artifact, {
        stage:'publication-materialization',
        message:refusal.message,
        candidateIds:[refusal.candidateId],
        retryMode:'manual',
        failureKind:`refused-${refusal.reason}`,
      }, { at });
      artifact = failed.artifact; recorded += failed.recorded;
    }
    if(recorded) await store.setArtifact('publication-requests', artifact, { lastFailureStage:'publication-materialization' });
  }
  if(!result.materialized){
    console.log('[orma-publication] No new approved publication requests.');
    return;
  }
  await fs.writeFile(target,`${JSON.stringify(result.overrides,null,2)}\n`,'utf8');
  if(result.operationalFactsChanged){
    await fs.writeFile(factsTarget,`${JSON.stringify(result.operationalFacts,null,2)}\n`,'utf8');
  }
  console.log(
    `[orma-publication] Materialized ${result.materialized} approved publication request(s)` +
    `${result.operationalFactsChanged ? `, including ${result.operationalFactsChanged} operational fact(s)` : ''}.`);
}

if(require.main === module) main().catch(error => { console.error(`[orma-publication] ${error.stack || error.message}`); process.exitCode=1; });

module.exports = { main };
