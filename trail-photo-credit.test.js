'use strict';

const fs=require('fs');
const path=require('path');
const overrides=require('./data/trail-image-overrides.json');

const root=__dirname;
const escapeHtml=value=>String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

// A photo published under a Creative Commons licence must carry its attribution
// on the page, not merely in the data. Losing the credit is a licence breach, and
// it is the kind of thing that goes unnoticed until someone complains.
describe('every licensed trail photo is credited on its page',()=>{
  const licensed=(overrides.trails||[]).filter(entry=>entry.fields?.imageSourceType==='licensed-source');

  test('there is at least one licensed photo to check',()=>{
    expect(licensed.length).toBeGreaterThan(0);
  });

  // A Creative Commons licence requires the creator and a link to its terms.
  // A public-domain work requires neither, so demanding a licence URL there would
  // reject usable photographs for a condition the licence does not impose.
  const attributionRequired=entry=>/^CC BY/i.test(String(entry.fields.imageLicence||''));

  test.each(licensed.map(entry=>[entry.id,entry]))('%s records a complete rights set',(id,entry)=>{
    const f=entry.fields;
    expect(f.imageCreator).toBeTruthy();
    expect(f.imageLicence).toBeTruthy();
    if(attributionRequired(entry))expect(f.imageLicenceUrl).toMatch(/^https:\/\//);
    else if(f.imageLicenceUrl)expect(f.imageLicenceUrl).toMatch(/^https:\/\//);
    expect(f.imageSourcePage).toMatch(/^https:\/\//);
    expect(f.imageAlt).toBeTruthy();
    // The alt text describes the photograph; it must not be a bare trail name.
    expect(f.imageAlt.trim().length).toBeGreaterThan(10);
  });

  // A walk's address serves the app page, credited by trail.js below; the
  // generated words it carries come from the summary page, checked here.
  const {publishedEntries}=require('./scripts/generate-trail-pages');
  const summaryPage=require('./test-support/trail-summary-page');
  let summaries=null;
  const pageFor=assetRef=>{
    if(!summaries)summaries=publishedEntries().entries.map(({slug})=>[slug,summaryPage(slug)]);
    return summaries.find(([,html])=>html.includes(assetRef));
  };
  // Only 144 of 165 trails have a static page; the rest are served by trail.js,
  // which is covered by its own assertion below.
  test.each(licensed.map(entry=>[entry.id,entry]))('%s renders creator, licence and source wherever it has a page',(id,entry)=>{
    const f=entry.fields;
    const page=pageFor(f.imageIcon);
    if(!page)return;
    const html=page[1];
    const body=html.match(/<div class="sp-photo-credit__body">([\s\S]*?)<\/div>/)?.[1];
    expect(body).toBeDefined();
    expect(body).toContain(escapeHtml(f.imageCreator));
    expect(body).toContain(escapeHtml(f.imageLicence));
    if(f.imageLicenceUrl)expect(body).toContain(f.imageLicenceUrl);
    expect(body).toContain(f.imageSourcePage);
  });

  test('the dynamic trail page credits creator and licence, not just the source',()=>{
    // A trail without a static page is served by trail.js. Crediting it more
    // thinly than a generated page would breach the licence for those trails.
    const script=fs.readFileSync(path.join(root,'trail.js'),'utf8');
    expect(script).toContain('t.imageCreator');
    expect(script).toContain('t.imageLicence');
    expect(script).toContain('t.imageLicenceUrl');
    expect(script).toContain("quiet(t.imageLicenceUrl,t.imageLicence,'license noopener')");
  });

  // The rule is that the file is ours and on disk. `images/trails/` is where
  // the backoffice put the ones it sourced, and asserting the directory read
  // as the rule -- so five photographs uploaded by hand into `images/` in July,
  // committed and not hot-linked, failed a check about hot-linking. The
  // condition is stated directly now: not a URL, and really there.
  test('a licensed photo is committed to the repository, never hot-linked',()=>{
    for(const entry of licensed){
      expect({id:entry.id,hotLinked:/^[a-z]+:\/\//i.test(entry.fields.imageIcon)})
        .toEqual({id:entry.id,hotLinked:false});
      expect({id:entry.id,onDisk:fs.existsSync(path.join(root,entry.fields.imageIcon))})
        .toEqual({id:entry.id,onDisk:true});
    }
  });

  test('no photograph is reused across two trails',()=>{
    const refs=(overrides.trails||[]).map(entry=>entry.fields?.imageIcon).filter(Boolean);
    expect(new Set(refs).size).toBe(refs.length);
  });
});

// Photos are committed by hand now (the backoffice no longer materialises them),
// so this is the ordering rule those manual edits must follow. Keeping the ledger
// in trail-id order sends batches prepared side by side to different parts of the
// file, which git can merge on its own.
const orderedByTrailId=entries=>[...entries].sort((a,b)=>String(a.id).localeCompare(String(b.id)));

describe('the photo ledger stays in trail-id order',()=>{
  test('the committed file is ordered',()=>{
    const ids=(overrides.trails||[]).map(entry=>entry.id);

    expect(ids).toEqual([...ids].sort((a,b)=>String(a).localeCompare(String(b))));
  });

  test('a trail appears once',()=>{
    const ids=(overrides.trails||[]).map(entry=>entry.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  test('the writer orders what it is given',()=>{
    const written=orderedByTrailId([{id:'osm-9'},{id:'alpe-siusi'},{id:'osm-1'}]);

    expect(written.map(entry=>entry.id)).toEqual(['alpe-siusi','osm-1','osm-9']);
  });

  test('ordering does not disturb the entries themselves',()=>{
    const entries=[{id:'b',fields:{heroImage:'b.jpg'}},{id:'a',fields:{heroImage:'a.jpg'}}];
    const written=orderedByTrailId(entries);

    expect(written[0]).toEqual(entries[1]);
    expect(entries.map(entry=>entry.id)).toEqual(['b','a']);
  });
});

// A photograph is only worth sourcing if a reader sees it. Static pages read the
// overrides through load-production-trails, but the runtime data did not, so a
// trail served dynamically showed its route outline however carefully its photo
// was credited in the ledger. Eight trails were in that state, seven of them
// carrying licensed Commons photographs nobody could see.
describe('every override reaches the data the site actually serves',()=>{
  const entries=(overrides.trails||[]).filter(entry=>entry.fields?.heroImage);

  test.each(entries.map(entry=>[entry.id,entry.fields.heroImage]))(
    '%s carries its photo into the runtime detail file',(id,heroImage)=>{
      const detail=path.join(root,'data','trail-details',`${id}.js`);

      expect(fs.existsSync(detail)).toBe(true);
      expect(fs.readFileSync(detail,'utf8')).toContain(heroImage);
    });

  test('the ledger is not empty, so the check above means something',()=>{
    expect(entries.length).toBeGreaterThan(20);
  });

  test('the photo figure reserves its height so the credit never floats over the content above', () => {
    // The image can arrive after the page draws and the credit toggle is pinned to the figure's
    // corner. Without a reserved aspect ratio the figure is 0px tall until the
    // image arrives, and the toggle sits on whatever precedes it (the area
    // warnings, on a page that has them).
    const generator = fs.readFileSync(path.join(__dirname, 'scripts/generate-trail-pages.js'), 'utf8');
    expect(generator).toMatch(/\.sp-photo\{[^}]*aspect-ratio:8\/5[^}]*overflow:hidden[^}]*\}/);
    expect(generator).toMatch(/\.sp-photo \.sp-img\{[^}]*height:100%[^}]*max-height:none[^}]*\}/);
  });

  test('the photo under the title loads at once, and at a phone-sized width', () => {
    // A lazy photo under the title stayed a blank box until the reader
    // scrolled, and the Wikimedia original for Lago di Braies is 5,400px.
    const summaryPage = require('./test-support/trail-summary-page');
    const page = summaryPage('lago-di-braies-seeweg-circuit');
    const img = page.match(/<img class="sp-img"[^>]*>/)[0];
    expect(img).not.toContain('loading="lazy"');
    expect(img).toContain('Special:Redirect/file/Lago_di_Braies_South_Tyrol_5.jpg?width=1200');
    const { publishedEntries } = require('./scripts/generate-trail-pages');
    const lazy = publishedEntries().entries.map(({ slug }) => slug)
      .filter(slug => /<img class="sp-img"[^>]*loading="lazy"/.test(summaryPage(slug)));
    expect(lazy).toEqual([]);
  });
});
