(function(root, factory){
  const api = factory();
  if(typeof module === 'object' && module.exports) module.exports = api;
  if(root) root.DoloPawsCollections = api;
})(typeof window !== 'undefined' ? window : globalThis, function(){
  'use strict';

  // Collections are deliberately editorial and geographically scoped. A
  // collection may cover one ORMA region in one country only, so it can work
  // as a practical multi-day shortlist rather than a cross-border theme.
  const COLLECTIONS = [
    {
      id:'lake-loops', title:'Dolomites lake-loop days', subtitle:'Lake walks for a short Dolomites stay',
      description:'A three-day Dolomites shortlist built around Lago di Braies, Lago di Carezza and Montiggler Seen. Use each trail page to compare the drive, climb, water and terrain before choosing the order.',
      coverImage:'images/lago-di-carezza.webp', chips:['Circular routes','Lakeside scenery','Compare distance and climb'],
      countryCode:'IT', country:'Italy', region:'dolomites', regionLabel:'Dolomites', tripLength:'3 days',
      months:[5,6,7,8,9,10],
      trailIds:['lago-braies','lago-carezza','osm-3202880'],
    },
    {
      id:'rifugio-days', title:'Dolomites rifugio days', subtitle:'Walks with a mapped hut or mountain stop',
      description:'A Dolomites week built around routes where a rifugio or mountain stop is part of the day. Opening dates and dog rules can change, so confirm them directly before relying on a stop.',
      coverImage:'images/trails/nuvolau-commons.jpg', chips:['Mapped mountain stops','Long-lunch potential','Check current opening'],
      countryCode:'IT', country:'Italy', region:'dolomites', regionLabel:'Dolomites', tripLength:'5 days',
      months:[6,7,8,9],
      trailIds:['tre-cime','lago-braies','osm-11814834','giro-del-bulacia','sentiero-hans-e-paula-steger'],
    },
    {
      id:'short-flat', title:'Gentler Dolomites week', subtitle:'A flexible week of shorter, lower-climb walks',
      description:'A Dolomites base for easier days: the selected routes are under 5 km, use gentle or mixed terrain and keep recorded ascent modest. Choose four to seven according to weather and recovery.',
      coverImage:'images/trails/alpe-siusi-awdy0ikcoo8dud0tseoi.jpg', chips:['Under 5 km','Up to 200 m climb','Gentle or mixed terrain'],
      countryCode:'IT', country:'Italy', region:'dolomites', regionLabel:'Dolomites', tripLength:'4–7 days',
      months:[4,5,6,9,10,11],
      trailIds:['santa-maddalena','lago-braies','lago-carezza','valley-view','osm-3202880','osm-6244965','osm-6404633','osm-7546708'],
    },
    {
      id:'hot-day', title:'Warmer Dolomites days', subtitle:'Alternatives with selected shade and mapped water',
      description:'A Dolomites shortlist with recorded shade and at least one mapped water point. This is a planning aid, not a heat-safety guarantee: carry water and adjust every day for the forecast and your dog.',
      coverImage:'images/lago-di-carezza.webp', chips:['Recorded shade','Mapped water','Early starts still recommended'],
      countryCode:'IT', country:'Italy', region:'dolomites', regionLabel:'Dolomites', tripLength:'3–5 days',
      months:[6,7,8],
      trailIds:['prato-piazza','lago-braies','lago-carezza','lago-sorapis','piancavallo'],
    },
    {
      id:'cable-car-days', title:'Lift-assisted Dolomites week', subtitle:'High-level options with a lift near the start',
      description:'A Dolomites week of walks that can begin with a cable car, gondola or lift. Services and dog policies are seasonal, so use each trail’s access notes and verify the operator timetable.',
      coverImage:'images/trails/giro-del-sasso-lungo-friedrich-august-weg.jpg', chips:['Lift-assisted access','High-level starts','Verify dog policy'],
      countryCode:'IT', country:'Italy', region:'dolomites', regionLabel:'Dolomites', tripLength:'4–7 days',
      months:[6,7,8,9],
      trailIds:['alpe-siusi','seceda','sentiero-hans-e-paula-steger','osm-1116675','osm-11828233','osm-11855879','osm-19697977'],
    },
    {
      id:'winter-walks', title:'Winter walks with your dog', subtitle:'Cleared winter paths in the Dolomites',
      description:'Walks the tourist boards publish for winter and keep clear, away from ski runs and cross-country tracks. Paths can still be icy: take spikes, walk in daylight and check each trail page before you go.',
      coverImage:'images/trails/winter-voels-voelser-weiher-snowy-path.jpg', chips:['Cleared winter paths','Off ski runs and ski tracks','Under 350 m climb'],
      countryCode:'IT', country:'Italy', region:'dolomites', regionLabel:'Dolomites', tripLength:'3–5 days',
      months:[12,1,2,3],
      trailIds:['winter-voels-voelser-weiher','winter-pozza-canto-acqua','winter-steinegg-osservatorio','winter-carezza-passeggiata-elisabetta','winter-maranza-valle-altafossa','winter-carezza-baita-haeusler-sam','fassa-moena-soraga-someda','fassa-ciajeole-malga-roncac'],
    },
    {
      id:'savoy-lake-loops', title:'Savoy lake-loop week', subtitle:'Lake walks across a single French alpine region',
      description:'A Savoy week of lakeside circuits, from short outings to longer mountain loops. Use the individual trail pages to group nearby valleys and balance distance and climb across the stay.',
      coverImage:'images/boucle-du-lac-vert.webp', chips:['Circular routes','Lakeside scenery','Week-long shortlist'],
      countryCode:'FR', country:'France', region:'savoy', regionLabel:'Savoy', tripLength:'5–7 days',
      months:[5,6,7,8,9,10],
      trailIds:['osm-6250300','osm-9933643','osm-16395076','osm-13338113','osm-14377007','osm-14378946','osm-19541366'],
    },
    {
      id:'shady-woodland', title:'Shady Savoy weekend', subtitle:'Woodland options for a short French Alps stay',
      description:'A two-day Savoy pairing for times when exposed ground is less appealing. Shade changes with season and time of day, so check each trail and the forecast before setting out.',
      coverImage:'images/trails/osm-3982382-guiers-les-echelles.jpg', chips:['Recorded shade','Woodland character','Weekend pairing'],
      countryCode:'FR', country:'France', region:'savoy', regionLabel:'Savoy', tripLength:'2 days',
      months:[6,7,8,9],
      trailIds:['osm-3982382','osm-6250300'],
    },
    {
      id:'savoy-rifugio-days', title:'Savoy mountain-stop days', subtitle:'Walks with a mapped hut or mountain stop',
      description:'A Savoy shortlist where a hut or mountain stop can anchor the day. Opening dates and dog rules can change, so confirm them directly before relying on a stop.',
      coverImage:'images/trails/osm-18055492-pointe-percee.jpg', chips:['Mapped mountain stops','Long-lunch potential','Check current opening'],
      countryCode:'FR', country:'France', region:'savoy', regionLabel:'Savoy', tripLength:'3–5 days',
      months:[6,7,8,9],
      trailIds:['osm-6250300','osm-9933643','osm-18055492','osm-14864704','osm-16322228'],
    },
    {
      id:'savoy-short-flat', title:'Gentler Savoy week', subtitle:'Compact walks with modest recorded climb',
      description:'A Savoy base for easier days: each route is under 5 km, uses gentle or mixed terrain and keeps recorded ascent modest. Pick the nearest options rather than crossing the whole region each day.',
      coverImage:'images/boucle-du-marais-des-chassettes.webp', chips:['Under 5 km','Up to 200 m climb','Gentle or mixed terrain'],
      countryCode:'FR', country:'France', region:'savoy', regionLabel:'Savoy', tripLength:'4–6 days',
      months:[4,5,6,9,10,11],
      trailIds:['osm-3982382','osm-6250300','osm-10116283','osm-10116380','osm-16322228','osm-16395076'],
    },
    {
      id:'savoy-hot-day', title:'Warmer Savoy days', subtitle:'Alternatives with selected shade and mapped water',
      description:'A Savoy shortlist with recorded shade and at least one mapped water point. This is a planning aid, not a heat-safety guarantee: carry water and adjust every day for the forecast and your dog.',
      coverImage:'images/trails/osm-14864704-lac-annecy-taillefer.jpg', chips:['Recorded shade','Mapped water','Early starts still recommended'],
      countryCode:'FR', country:'France', region:'savoy', regionLabel:'Savoy', tripLength:'3–4 days',
      months:[6,7,8],
      trailIds:['osm-3982382','osm-6250300','osm-11517208','osm-14864704'],
    },
    {
      id:'savoy-cable-car-days', title:'Lift-assisted Savoy days', subtitle:'High-level options with a lift near the start',
      description:'A Savoy shortlist of walks that can begin with a cable car, gondola or lift. Services and dog policies are seasonal, so use each trail’s access notes and verify the operator timetable.',
      coverImage:'images/trails/osm-11517208-beauregard-track.jpg', chips:['Lift-assisted access','High-level starts','Verify dog policy'],
      countryCode:'FR', country:'France', region:'savoy', regionLabel:'Savoy', tripLength:'3–5 days',
      months:[6,7,8,9],
      trailIds:['osm-11517208','osm-9937537','osm-12745924','osm-14375158','osm-14376573'],
    },
  ];

  // Shown words go through i18n.js; the English sentence is its own key.
  function tx(text){
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    return i18n && typeof i18n.phrase === 'function' ? i18n.phrase(text) : text;
  }
  // The same collection in the reader's language. Ids, regions and trail lists
  // are unchanged; only the words a reader sees are swapped.
  function shown(collection){
    if(!collection) return null;
    return {
      ...collection,
      title:tx(collection.title), subtitle:tx(collection.subtitle), description:tx(collection.description),
      chips:collection.chips.map(chip => tx(chip)), country:tx(collection.country),
      regionLabel:tx(collection.regionLabel), tripLength:tx(collection.tripLength),
    };
  }

  function all(){ return COLLECTIONS.map(shown); }
  // A collection's months are when its idea fits the year: lake loops while
  // the lakes are open, warm-day shade in summer, cleared paths in winter
  // (audit finding 6: "Warmer Savoy days" was featured in November). Months
  // are 1–12; a collection without months fits any time.
  function fitsMonth(collection, month){
    return !!collection && (!Array.isArray(collection.months) || collection.months.indexOf(month) !== -1);
  }
  function get(id){ return shown(COLLECTIONS.find(collection => collection.id === id) || null); }
  // A walk whose picture is its route map or an ORMA drawing stays out of
  // collections until a real photo arrives (owner, 10 Dec 2026). The one
  // test is trail-photo-provenance.js needsPhoto().
  function photoProvenance(){
    if(typeof globalThis !== 'undefined' && globalThis.DoloPawsPhotoProvenance) return globalThis.DoloPawsPhotoProvenance;
    if(typeof module === 'object' && module.exports && typeof require === 'function'){
      try{ return require('./trail-photo-provenance.js'); }catch(error){ return null; }
    }
    return null;
  }
  function needsPhoto(trail){
    const provenance = photoProvenance();
    return !!(provenance && typeof provenance.needsPhoto === 'function' && provenance.needsPhoto(trail));
  }
  function trailsFor(collectionOrId, trails){
    const collection = typeof collectionOrId === 'string' ? get(collectionOrId) : collectionOrId;
    if(!collection) return [];
    const byId = new Map((Array.isArray(trails) ? trails : []).map(trail => [trail.id, trail]));
    return collection.trailIds.map(id => byId.get(id)).filter(trail => trail && !needsPhoto(trail));
  }

  return Object.freeze({ all, get, trailsFor, fitsMonth });
});
