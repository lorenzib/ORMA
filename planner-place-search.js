// Find a place on the Draw a route map. The places are the ones ORMA already
// knows: the valleys and areas its walks are filed under, and the walks' own
// starts. No outside geocoder, so nothing typed here leaves the page.
(function(root, factory){
  const api = factory();
  if(typeof module === 'object' && module.exports) module.exports = api;
  else root.ORMAPlannerPlaces = api;
})(typeof window !== 'undefined' ? window : globalThis, function(){
  function fold(value){
    return String(value == null ? '' : value)
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/ß/g, 'ss')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function usable(trail){
    return trail && Number.isFinite(trail.lat) && Number.isFinite(trail.lng);
  }

  // One row per valley and per area (the middle of their walks' starts), then
  // one per walk. Valleys and areas zoom out a little further than a walk.
  function build(trails){
    const groups = new Map();
    const rows = [];
    (Array.isArray(trails) ? trails : []).filter(usable).forEach(trail => {
      [['valley', trail.valley], ['area', trail.area]].forEach(pair => {
        const label = String(pair[1] || '').trim();
        if(!label) return;
        const key = fold(label);
        if(!groups.has(key)) groups.set(key, { label, kind:pair[0], lat:0, lng:0, count:0 });
        const group = groups.get(key);
        group.lat += trail.lat; group.lng += trail.lng; group.count += 1;
      });
      if(trail.name) rows.push({ label:String(trail.name), detail:String(trail.area || trail.valley || ''), kind:'walk', lat:trail.lat, lng:trail.lng, zoom:14 });
    });
    const places = [];
    groups.forEach(group => places.push({
      label:group.label, detail:'', kind:group.kind,
      lat:group.lat / group.count, lng:group.lng / group.count,
      zoom:group.kind === 'valley' ? 11.5 : 13,
    }));
    return places.concat(rows).map(row => Object.assign(row, { folded:fold(row.label) }));
  }

  const KIND_ORDER = { valley:0, area:1, walk:2 };

  // Every typed word must be in the name. A name that starts with what was
  // typed comes first, then valleys before areas before single walks.
  function find(query, places, limit){
    const tokens = fold(query).split(' ').filter(Boolean);
    if(!tokens.length || tokens.join('').length < 2) return [];
    const typed = tokens.join(' ');
    return (Array.isArray(places) ? places : [])
      .filter(place => tokens.every(token => place.folded.indexOf(token) !== -1))
      .map(place => ({
        place,
        rank:(place.folded.indexOf(typed) === 0 ? 0 : place.folded.split(' ').some(word => word.indexOf(tokens[0]) === 0) ? 1 : 2) * 10
          + KIND_ORDER[place.kind],
      }))
      .sort((a, b) => a.rank - b.rank || a.place.label.length - b.place.label.length || a.place.label.localeCompare(b.place.label))
      .slice(0, limit || 6)
      .map(entry => entry.place);
  }

  return { fold, build, find };
});
