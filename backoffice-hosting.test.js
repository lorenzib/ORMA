'use strict';

const fs=require('fs');
const path=require('path');
const {build,output}=require('./scripts/build-backoffice-hosting');

describe('separate Firebase backoffice Hosting package',()=>{
  beforeAll(()=>build());

  test('contains only interface assets and no static review data',()=>{
    function walk(directory){return fs.readdirSync(directory,{withFileTypes:true}).flatMap(entry=>entry.isDirectory()?walk(path.join(directory,entry.name)):path.join(directory,entry.name));}
    const files=walk(output).map(file=>path.relative(output,file));
    expect(files.some(file=>file.endsWith('.json'))).toBe(false);
    expect(files.some(file=>file.startsWith('backoffice-data/'))).toBe(false);
    expect(files.some(file=>file.startsWith('data/'))).toBe(false);
  });

  test.each(['backoffice-login.html','trail-verify-desk.html','community-moderation-desk.html'])('%s uses the backoffice-only Firebase client',page=>{
    const html=fs.readFileSync(path.join(output,page),'utf8');
    expect(html).toMatch(/src="backoffice-firebase\.js\?v=[\w-]+"/);
    expect(html).not.toContain('src="firebase-init.js');
  });

  test('the hosted verify desk carries the review work both retired desks did',()=>{
    const html=fs.readFileSync(path.join(output,'trail-verify-desk.html'),'utf8');
    const script=fs.readFileSync(path.join(output,'trail-verify-desk.js'),'utf8');
    expect(html).toContain('trail-verify-desk.js');
    // Route, findings, description and publication now live on one desk.
    expect(script).toContain('submitDossierReview');
    expect(script).toContain('submitPublicationReview');
    expect(script).toContain('submitTrailReview');
  });

  test('Backoffice Home is the trail board, and asks the automation rather than deciding',()=>{
    // Home answers "where is each trail?" for the whole catalogue. The worker
    // writes the board; the page reads it and saves requests, never decisions.
    const html=fs.readFileSync(path.join(output,'backoffice-review.html'),'utf8');
    const script=fs.readFileSync(path.join(output,'backoffice-trail-board.js'),'utf8');
    const client=fs.readFileSync(path.join(output,'backoffice-firebase.js'),'utf8');
    expect(html).toContain('<h1>Trails</h1>');
    expect(html).toContain('id="tbJourney"');
    expect(html).toContain('id="tbRows"');
    expect(html).toMatch(/backoffice-trail-board\.js\?v=[\w-]+/);
    expect(script).toContain("remote.getArtifact('trail-board')");
    expect(script).toContain('remote.submitTrailRequest(');
    expect(client).toContain("collection(db,'backofficeTrailRequests')");
    // A request changes what is worked on, never whether a trail is verified.
    expect(script).not.toMatch(/submit(?:Dossier|Publication|Route)Review/);
  });

  test('the System page keeps the MVP trail lanes prominent and parks the rest',()=>{
    const html=fs.readFileSync(path.join(output,'backoffice-system.html'),'utf8');
    expect(html).toContain('Needs your decision');
    expect(html).toContain('MVP workstreams');
    expect(html).toContain('Trail coverage');
    expect(html).toContain('id="coverageRows"');
    // Half the in-flight trails are sitting at a gate only a human can clear.
    // A count and a filter are what separate this table from a status list.
    expect(html).toContain('id="coverageWaiting"');
    expect(html).toContain('data-coverage-filter="waiting"');
    expect(html).toContain('id="blockingIssuesToggle"');
    expect(html).toContain('Trails with blocking issues');
    expect(html).toContain('id="blockingIssuesList"');
    expect(html).toMatch(/backoffice-review\.css\?v=[\w-]+/);
    expect(html).toContain('id="workerHealth"');
    expect(html).toContain('id="campaignHealth"');
    expect(html).toMatch(/backoffice\/dashboard-model\.js\?v=[\w-]+/);
    expect(html).toMatch(/backoffice-hosted-dashboard\.js\?v=[\w-]+/);
    expect(html).toContain('href="trail-verify-desk.html"');
    expect(html).toContain('href="community-moderation-desk.html"');
    // The retired lanes must be gone from the shell, not merely unlinked. Trail
    // photos are sourced by hand now, so the photo desk is gone too.
    expect(html).not.toContain('href="image-coverage-desk.html"');
    expect(html).not.toMatch(/href="(?:editorial|newsletter|product-ideas|designer|social|content)-desk\.html"/);
    expect(html).not.toContain('One linear trail workflow');
    expect(html).not.toContain('View all six ORMA teams');
    expect(html).not.toMatch(/href="(?:content|social)-desk\.html"/);
  });

  test('blocked-trail headline opens an owner and next-action breakdown',()=>{
    const dashboard=fs.readFileSync(path.join(output,'backoffice-hosted-dashboard.js'),'utf8');
    expect(dashboard).toContain('renderBlockingIssues(model)');
    expect(dashboard).toContain("toggle.setAttribute('aria-expanded',String(opening))");
    expect(dashboard).toContain('item.nextAction');
    expect(dashboard).toContain('item.owner');
  });

  test('dashboard primary navigation contains only active MVP desks',()=>{
    const html=fs.readFileSync(path.join(output,'backoffice-review.html'),'utf8');
    const nav=html.match(/<nav class="bo-primary-nav"[\s\S]*?<\/nav>/)?.[0]||'';
    expect(nav).toContain('aria-current="page">Trails</a>');
    expect(nav).toContain('>Trail desk</a>');
    expect(nav).toContain('href="backoffice-photo-requests.html">Photo requests</a>');
    expect(nav).toContain('>Community</a>');
    expect(nav).toContain('href="backoffice-system.html">System</a>');
    // Hazards and New Trails have no human gate any more: hazards are fully
    // automatic and intake is paused, so neither keeps a desk. Trail photos are
    // sourced by hand, so that desk is gone too.
    expect(nav).not.toMatch(/Editorial|Newsletter|Analyst|Design|Hazards|New Trails|Trail photos/);
  });

  test('dashboard does not fetch parked workstream artifacts',()=>{
    const script=fs.readFileSync(path.join(output,'backoffice-hosted-dashboard.js'),'utf8');
    expect(script).not.toMatch(/editorial-review-packet|strategy-cycle-status|newsletter-review-packet|approved-newsletters|product-ideas|product-investigation-results|product-design-results/);
    // Trail-photo gathering is removed, so the dashboard no longer reads any of
    // its artifacts or the image-review collection.
    expect(script).not.toMatch(/optional\(remote,'image-coverage|getImageReviews|trail-image-publication-requests/);
    expect(script).toContain("optional(remote,'new-trail-scouting'");
    expect(script).toContain("optional(remote,'hazard-review-queue'");
  });

  test('dashboard refreshes conservatively and pauses polling in hidden tabs',()=>{
    const script=fs.readFileSync(path.join(output,'backoffice-hosted-dashboard.js'),'utf8');
    expect(script).toContain('const REFRESH_SECONDS=900');
    // Refocusing the tab must not re-read Firestore unless the view is already stale.
    expect(script).toContain('if(age<REFRESH_SECONDS*1000)');
    expect(script).toContain("document.addEventListener('visibilitychange'");
    expect(script).toContain('if(loading||document.hidden)return');
  });

  test.each([
    ['trail-verify-desk.html','Trail desk'],
    ['community-moderation-desk.html','Community'],
    ['backoffice-photo-requests.html','Photo requests'],
    ['backoffice-system.html','System'],
  ])('%s has persistent navigation and a clear current location',(page,current)=>{
    const html=fs.readFileSync(path.join(output,page),'utf8');
    expect(html).toContain('aria-label="Backoffice navigation"');
    expect(html).toContain('href="backoffice-review.html"');
    expect(html).toContain('href="trail-verify-desk.html"');
    expect(html).toContain('href="community-moderation-desk.html"');
    expect(html).toContain(`aria-current="page">${current}</a>`);
  });

  test('moderator-facing trail pages explain automation without vague worker language',()=>{
    const files=['backoffice-review.html','trail-verify-desk.html','community-moderation-desk.html','backoffice-hosted-dashboard.js','trail-verify-desk.js','moderation-page.js','backoffice/dashboard-model.js','backoffice/content-receipt-model.js'];
    const text=files.map(file=>fs.readFileSync(path.join(output,file),'utf8')).join('\n');
    expect(text).toContain('ORMA automation');
    expect(text).not.toMatch(/waiting for the worker|the worker will|worker processed|independent worker/i);
  });

  test('hosted sign-in accepts only the dedicated moderator credentials',()=>{
    const html=fs.readFileSync(path.join(output,'backoffice-login.html'),'utf8');
    expect(html).toContain('dedicated moderator email and password');
    expect(html).not.toContain('Continue with Google');
  });







  test('Firebase and GitHub deploy only the named backoffice target',()=>{
    const firebase=JSON.parse(fs.readFileSync(path.join(__dirname,'firebase.json'),'utf8'));
    const targets=JSON.parse(fs.readFileSync(path.join(__dirname,'.firebaserc'),'utf8')).targets;
    const workflow=fs.readFileSync(path.join(__dirname,'.github/workflows/deploy-backoffice-hosting.yml'),'utf8');
    expect(firebase.hosting.target).toBe('backoffice');
    expect(targets.dolopaws.hosting.backoffice).toEqual(['dolopaws-backoffice']);
    expect(workflow).toContain('deploy --only hosting:backoffice');
    expect(workflow).toContain('- designer-desk.html');
    expect(workflow).toContain('- designer-desk.js');
    expect(workflow).toContain('- product-prototype.js');
    expect(workflow).toContain('- community-moderation-desk.html');
    expect(workflow).toContain('- moderation-page.js');
  });

  test('scheduled worker records a durable start and always-run completion receipt',()=>{
    const workflow=fs.readFileSync(path.join(__dirname,'.github/workflows/orma-backoffice-worker.yml'),'utf8');
    expect(workflow).toContain('name: Record worker start');
    expect(workflow).toContain('ORMA_WORKER_HEALTH_PHASE=start');
    expect(workflow).toContain('name: Record worker completion');
    expect(workflow).toContain('if: ${{ always() }}');
    expect(workflow).toContain('ORMA_WORKER_HEALTH_PHASE=finish');
    expect(workflow).toContain('ORMA_WORKER_FAILURE_STAGE="$stage"');
    expect(workflow).toContain('force_publication_retry:');
    expect(workflow).toContain("ORMA_PUBLICATION_FORCE_RETRY: ${{ github.event.inputs.force_publication_retry || 'false' }}");
    expect(workflow).toContain("ORMA_CAMPAIGN_AUTOMATION_ENABLED: 'true'");
    expect(workflow).toContain('data/generated/trail-validation-report.json data/trail-details data/trail-text-it it data/regions');
    expect(workflow).toContain('name: Check website publication gate');
    expect(workflow).toContain('npm run backoffice:publication-gate');
    expect(workflow).toMatch(/name: Materialize approved trail publications[\s\S]*?if: steps\.website_gate\.outputs\.publication_allowed == 'true'/);
    // Photos are committed by hand, so the worker no longer materialises them.
    expect(workflow).not.toContain('Materialize approved trail photos');
    expect(workflow).toContain('outcome="blocked"');
    expect(workflow).toContain('ORMA_WORKER_VALIDATION_RUN_URL="$validation_url"');
  });

  test('daily campaign and worker catch-up share one lock and due-only receipts',()=>{
    const campaign=fs.readFileSync(path.join(__dirname,'.github/workflows/orma-trail-campaign.yml'),'utf8');
    expect(campaign).toContain('group: orma-backoffice-worker');
    expect(campaign).toContain('--scheduled');
    const dashboard=fs.readFileSync(path.join(output,'backoffice-hosted-dashboard.js'),'utf8');
    expect(dashboard).toContain("optional(remote,'trail-campaign-health',null)");
  });

  test('hosts community submissions as a distinct protected human gate',()=>{
    const home=fs.readFileSync(path.join(output,'backoffice-system.html'),'utf8');
    const html=fs.readFileSync(path.join(output,'community-moderation-desk.html'),'utf8');
    const client=fs.readFileSync(path.join(output,'backoffice-firebase.js'),'utf8');
    const dashboard=fs.readFileSync(path.join(output,'backoffice-hosted-dashboard.js'),'utf8');
    expect(home).toContain('id="communityProgress"');
    expect(html).toContain('Protected human gate');
    expect(html).toContain('Nothing is published without this gate');
    expect(client).toContain('getModerationQueue');
    expect(client).toContain("collection(db,'moderationAudit')");
    expect(dashboard).toContain('remote.getModerationQueue()');
  });
});
