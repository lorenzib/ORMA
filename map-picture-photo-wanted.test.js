/**
 * Owner, 10 Dec 2026: a walk with no photo is published "with its route map
 * as the picture and a small 'Photo wanted' note; it stays out of the home
 * page and collections until a real photo arrives." Browse, search, the map
 * and Nearby still list it. The one test for "this picture is not a real
 * photo" is trail-photo-provenance.js needsPhoto(): the route-map type and
 * the two illustration types.
 */
const fs = require('fs');
const path = require('path');

const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
const provenance = require('./trail-photo-provenance');
const collections = require('./collections-data');

const mapWalk = {
  id:'fixture-map-walk', name:'Fixture map walk', imageSourceType:'orma-route-map',
  imageIcon:'images/trails/fixture-map-walk-route-map.jpg', heroImage:'images/trails/fixture-map-walk-route-map.jpg',
  imageCredit:'ORMA route map of this walk, not a photograph', imageCreator:'ORMA', imageLicence:'ORMA-owned',
};
const drawnWalk = { ...mapWalk, id:'fixture-drawn-walk', imageSourceType:'orma-illustration' };
const photoWalk = {
  id:'fixture-photo-walk', name:'Fixture photo walk', imageSourceType:'licensed-source',
  imageIcon:'images/trails/fixture-photo-walk.jpg', imageCredit:'A photographer · CC BY 4.0',
};

describe('a walk whose picture is not a real photo', () => {
  test('needsPhoto covers the route map and both illustration types, nothing else', () => {
    expect(provenance.needsPhoto(mapWalk)).toBe(true);
    expect(provenance.isRouteMap(mapWalk)).toBe(true);
    expect(provenance.isIllustration(mapWalk)).toBe(false);
    expect(provenance.needsPhoto(drawnWalk)).toBe(true);
    expect(provenance.needsPhoto({ imageSourceType:'ai-illustration' })).toBe(true);
    expect(provenance.needsPhoto(photoWalk)).toBe(false);
    expect(provenance.needsPhoto({})).toBe(false);
  });

  test('a route map is captioned as itself, not headed "Photo:"', () => {
    const credit = provenance.heroCredit(mapWalk, text => text);
    expect(credit).toMatchObject({ label:'ORMA route map of this walk, not a photograph', url:'', notAPhoto:true, isIllustration:false });
    expect(provenance.heroCredit(drawnWalk, text => text)).toMatchObject({ notAPhoto:true, isIllustration:true });
  });

  test('collections leave it out until a real photo arrives', () => {
    const collection = collections.all()[0];
    const ids = collection.trailIds;
    const trails = ids.map(id => ({ id, imageSourceType:'licensed-source', imageIcon:`images/trails/${id}.jpg` }));
    expect(collections.trailsFor(collection, trails).map(t => t.id)).toEqual(ids);
    trails[0] = { ...trails[0], imageSourceType:'orma-route-map' };
    trails[1] = { ...trails[1], imageSourceType:'orma-illustration' };
    expect(collections.trailsFor(collection, trails).map(t => t.id)).toEqual(ids.slice(2));
  });

  test('cards carry a small "Photo wanted" chip; a real photo carries none', () => {
    window.DoloPawsPhotoProvenance = provenance;
    const visual = require('./trail-card-visual');
    expect(visual.render(mapWalk)).toContain('<span class="trail-photo-wanted">Photo wanted</span>');
    expect(visual.render(drawnWalk)).toContain('trail-photo-wanted');
    expect(visual.render(photoWalk)).not.toContain('trail-photo-wanted');
    // Nearby trails on the trail page use the same chip.
    expect(read('trail-blueprint.js')).toContain('window.DoloPawsTrailVisual.photoWanted(o)');
  });

  test('the trail page puts "Photo wanted" after the picture caption, leading to Add a photo', () => {
    const page = read('trail.js');
    expect(page).toContain('window.DoloPawsPhotoProvenance.needsPhoto(t)');
    expect(page).toContain("wanted.href='#td2PhotosCard'");
    expect(page).toContain("tx('Photo wanted')");
    expect(read('trail-page.css')).toContain('.td2-hero-credit a.td2-photo-wanted{');
  });

  test('the home page leaves it out of every featured place', () => {
    const home = read('homepage-search.js');
    expect(home).toContain('return selected.filter(realPhoto)');
    expect(home).toContain('realPhoto(e.t) && !used[e.t.imageIcon]');
    expect(home).toContain('withChip(idea.chip, rankedList).filter(function (entry) { return realPhoto(entry.t); })');
    expect(home).toContain('(walks || []).filter(function (entry) { return realPhoto(entry.t); })');
    expect(home).toContain('pool.filter(hasLine).filter(realPhoto)');
    expect(home).toMatch(/function realPhoto\(t\) \{[\s\S]*?provenance\.needsPhoto\(t\)/);
    expect(read('script.js')).toContain('window.DoloPawsPhotoProvenance.needsPhoto(t)');
  });

  test('every page that decides it loads trail-photo-provenance.js first', () => {
    for (const [page, user] of [['index.html', 'collections-data.js'], ['index.html', 'trail-card-visual.js'],
      ['collections.html', 'collections-data.js'], ['saved.html', 'trail-card-visual.js']]) {
      const html = read(page);
      const at = html.indexOf('trail-photo-provenance.js?v=');
      expect([page, at]).not.toEqual([page, -1]);
      expect(at).toBeLessThan(html.indexOf(`${user}?v=`));
    }
  });

  test('the trail page asks for the first photo, in the box and on the map, until one is shown', () => {
    const reports = read('trail-reports.js');
    expect(reports).toContain('paintFirstPhoto(visible.length === 0);');
    expect(reports).toContain('noPhotos && provenance && provenance.needsPhoto(trail)');
    expect(reports).toContain("add.addEventListener('click', () => openPhotoModal(add))");
    // In the page's script, not in trail.html: 9,000 static pages are
    // generated from that file.
    expect(reports).toContain("box.id = 'tpFirstPhoto';");
    expect(read('trail.html')).not.toContain('tpFirstPhoto');
    expect(read('trail-layout.css')).toContain('.tl-phototile:has(+ .tl-add-photo) .tl-photo-wanted{display:none;}');
    const words = read('i18n.js');
    expect(words).toContain("'page.trail.firstPhotoTitle': 'Walked this? Add the first photo.'");
    expect(words).toContain("'page.trail.firstPhotoTitle': 'Hai fatto questa passeggiata? Aggiungi la prima foto.'");
  });

  test('the note is in Italian', () => {
    const context = { window:{} };
    new Function('window', read('i18n-phrases-it.js'))(context.window);
    expect(context.window.ORMA_PHRASES_IT['Photo wanted']).toBe('Cercasi foto');
  });
});
