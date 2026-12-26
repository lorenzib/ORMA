'use strict';

/**
 * The sources added on 10 December 2026: avalanche bulletins for Carinthia,
 * Salzburg, Styria, Vorarlberg, Bavaria and Switzerland, and weather warnings
 * for Austria, Germany and Lombardy. Shapes are those of the documents the
 * services published that day.
 */

const {CONNECTORS,parseAvalancheBulletins,dangerBands}=require('./workflows/hazard-sources');
const {fetchSource}=require('./cli/hazard-watch');
const {alertAppliesToTrail,avalancheAppliesToTrail,publicWarnings,parseAtomFeed}=require('./workflows/dynamic-hazards');

const connector=key=>CONNECTORS.find(item=>item.key===key);
const WINTER='2026-12-10T18:00:00.000Z';
const reply=(body,status=200)=>({ok:status>=200&&status<300,status,text:async()=>body});

const swiss=(regionID,mainValue,problems)=>({
  bulletinID:`b-${regionID}`,validTime:{startTime:'2026-12-10T16:00:00Z',endTime:'2026-12-11T16:00:00Z'},
  regions:[{regionID,name:'Blüemlisalp'}],
  dangerRatings:[{mainValue,validTimePeriod:'all_day'}],
  avalancheProblems:problems,
});

describe('every Alpine service has its own address', () => {
  test('one bulletin source per area, none read twice', () => {
    const areas=CONNECTORS.filter(item=>item.kind==='avalanche-bulletin').flatMap(item=>item.areas);
    expect(areas).toEqual(expect.arrayContaining(['IT-32-BZ','IT-32-TN','AT-07','IT-34','IT-36','IT-25','IT-21','IT-23','AT-02','AT-05','AT-06','AT-08','DE-BY','CH']));
    expect(new Set(areas).size).toBe(areas.length);
  });

  test('the dated files are on each service\'s own host', () => {
    expect(connector('avalanche-carinthia').urls(WINTER))
      .toEqual(['https://avalanche.report/bulletins/2026-12-10/2026-12-10_AT-02_en_CAAMLv6.json','https://avalanche.report/bulletins/2026-12-09/2026-12-09_AT-02_en_CAAMLv6.json']);
    expect(connector('avalanche-salzburg').urls(WINTER)[0])
      .toBe('https://static.at-05.lawinen-warnung.eu/bulletins/2026-12-10/2026-12-10_AT-05_en_CAAMLv6.json');
    expect(connector('avalanche-bavaria').urls(WINTER)[0])
      .toBe('https://static.de-by.lawinen-warnung.eu/bulletins/2026-12-10/2026-12-10_DE-BY_en_CAAMLv6.json');
  });

  test('Switzerland is asked for the bulletin in force now, once', async () => {
    const asked=[];
    const body=JSON.stringify({bulletins:[swiss('CH-1232','high',[{elevation:{lowerBound:'1800'},comment:'<p>New snow.</p>'}])]});
    const run=await fetchSource(connector('avalanche-switzerland'),async url=>{asked.push(url);return reply(body);},{at:WINTER});
    expect(asked).toEqual(['https://aws.slf.ch/api/bulletin/caaml/en/json']);
    expect(run.result).toMatchObject({ok:true,completeSnapshot:true,alertsRead:1});
  });
});

describe('the Swiss bulletin puts no height on its rating', () => {
  const source=connector('avalanche-switzerland');
  const parse=bulletin=>parseAvalancheBulletins({bulletins:[bulletin]},source)[0];
  const walk=highPoint=>({id:`w${highPoint}`,name:'w',region:'switzerland',avalanche:{regions:['CH-1232'],highPoint}});

  test('the level starts where the lowest avalanche problem does', () => {
    const alert=parse(swiss('CH-1232','high',[{elevation:{lowerBound:'2000'}},{elevation:{lowerBound:'1800'}}]));
    expect(alert.bands).toEqual([{level:4,from:1800,below:null}]);
    expect(avalancheAppliesToTrail(alert,walk(2100))).toBe(true);
    expect(avalancheAppliesToTrail(alert,walk(900))).toBe(false);
  });

  test('"treeline" on a problem is read as 1,800 m, as on a rating', () => {
    expect(parse(swiss('CH-1232','considerable',[{elevation:{lowerBound:'treeline'}}])).bands[0].from).toBe(1800);
  });

  test('a problem with no lower bound leaves the level on every height', () => {
    const alert=parse(swiss('CH-1232','considerable',[{elevation:{lowerBound:'2000'}},{}]));
    expect(alert.bands).toEqual([{level:3,from:null,below:null}]);
    expect(avalancheAppliesToTrail(alert,walk(900))).toBe(true);
  });

  test('no problems at all: every height, the cautious reading', () => {
    expect(parse(swiss('CH-1232','considerable',[])).bands[0].from).toBeNull();
  });

  test('the other services keep their own bands and are not read from the problems', () => {
    const bulletin={dangerRatings:[{mainValue:'considerable'}],avalancheProblems:[{elevation:{lowerBound:'2000'}}]};
    expect(dangerBands(bulletin)).toEqual([{level:3,from:null,below:null}]);
    expect(dangerBands(bulletin,{fromProblems:true})).toEqual([{level:3,from:2000,below:null}]);
  });

  test('the summary is the bulletin\'s own first problem text, without markup', () => {
    expect(parse(swiss('CH-1232','high',[{elevation:{lowerBound:'1800'},comment:'<p>New snow and  wind slabs.</p>'}])).summary)
      .toBe('New snow and wind slabs.');
  });

  test('a walk gets one card naming its own area', () => {
    const alert=parse(swiss('CH-1232','high',[{elevation:{lowerBound:'1800'}}]));
    const cards=publicWarnings(alert,[walk(2100),walk(900)],WINTER);
    expect(cards).toHaveLength(1);
    expect(cards[0]).toMatchObject({dangerLevel:4,area:'Blüemlisalp',trailIds:['w2100']});
  });
});

describe('weather warnings by district and by region', () => {
  const entry=(area,event='Snow-Icewarning',severity='Severe')=>`<entry><cap:identifier>id-${area}</cap:identifier><cap:event>${event}</cap:event><cap:areaDesc>${area}</cap:areaDesc><cap:severity>${severity}</cap:severity><title>${event}</title></entry>`;
  const feed=(key,...areas)=>parseAtomFeed(`<feed>${areas.map(area=>entry(area)).join('')}</feed>`,{key});
  const trail=(region,province)=>({id:`${region}-${province}`,name:'w',region,province});

  test('an Austrian walk is warned under its own district only', () => {
    const [land,stadt,lienz]=feed('meteoalarm-austria','Villach Land','Villach (Stadt)','Lienz');
    expect(alertAppliesToTrail(land,trail('tyrol','villach-land'))).toBe(true);
    expect(alertAppliesToTrail(stadt,trail('tyrol','villach-land'))).toBe(false);
    expect(alertAppliesToTrail(stadt,trail('tyrol','villach'))).toBe(true);
    expect(alertAppliesToTrail(lienz,trail('tyrol','osttirol'))).toBe(true);
    expect(alertAppliesToTrail(lienz,trail('tyrol','imst'))).toBe(false);
  });

  test('a Bavarian walk is warned under its Kreis', () => {
    const [rosenheim,miesbach]=feed('meteoalarm-germany','Kreis und Stadt Rosenheim','Kreis Miesbach');
    expect(alertAppliesToTrail(rosenheim,trail('bavaria','rosenheim'))).toBe(true);
    expect(alertAppliesToTrail(miesbach,trail('bavaria','rosenheim'))).toBe(false);
    expect(alertAppliesToTrail(miesbach,trail('bavaria','miesbach'))).toBe(true);
  });

  test('a district is read only from its own country\'s feed', () => {
    const [italian]=feed('meteoalarm-italy','Imst');
    expect(alertAppliesToTrail(italian,trail('tyrol','imst'))).toBe(false);
    const [austrian]=feed('meteoalarm-austria','Lombardia');
    expect(alertAppliesToTrail(austrian,trail('lombardy','sondrio'))).toBe(false);
  });

  test('a district the list does not know gets no warning, not a neighbour\'s', () => {
    const [imst]=feed('meteoalarm-austria','Imst');
    expect(alertAppliesToTrail(imst,trail('tyrol','somewhere-new'))).toBe(false);
  });

  test('Lombardy and Liguria walks get their region\'s warnings', () => {
    const [lombardia,liguria]=feed('meteoalarm-italy','Lombardia','Liguria');
    expect(alertAppliesToTrail(lombardia,trail('lombardy','sondrio'))).toBe(true);
    expect(alertAppliesToTrail(liguria,trail('liguria','genova'))).toBe(true);
    expect(alertAppliesToTrail(lombardia,trail('liguria','genova'))).toBe(false);
  });

  test('every province with Austrian or Bavarian walks has its district', () => {
    const {loadProductionTrails}=require('../scripts/load-production-trails');
    const path=require('path');
    const [any]=feed('meteoalarm-austria','Imst');
    const missing=loadProductionTrails(path.resolve(__dirname,'..'))
      .filter(item=>['tyrol','bavaria'].includes(item.region))
      .filter(item=>{
        const key=item.region==='tyrol'?'meteoalarm-austria':'meteoalarm-germany';
        // Matches some area of its own feed: probe with every name the list holds.
        return !NAMES[key].some(area=>alertAppliesToTrail({...any,sourceKey:key,area},item));
      }).map(item=>`${item.id} (${item.province})`);
    expect(missing).toEqual([]);
  });
});

// The district names the two feeds used on 10 December 2026, for the walks' provinces.
const NAMES={
  'meteoalarm-austria':['Imst','Innsbruck (Stadt)','Innsbruck (Land)','Kufstein','Kitzbühel','Landeck','Reutte','Schwaz','Lienz',
    'Spittal an der Drau','Hermagor','Villach (Stadt)','Villach Land','Zell am See','Sankt Johann im Pongau','Tamsweg','Hallein','Salzburg-Umgebung',
    // From archived copies of the feed: no warning named them on 10 December.
    'Klagenfurt (Stadt)','Klagenfurt (Land)','Feldkirchen','Sankt Veit an der Glan','Völkermarkt','Wolfsberg'],
  'meteoalarm-germany':['Kreis Garmisch-Partenkirchen','Kreis Miesbach','Kreis und Stadt Rosenheim','Kreis Traunstein',
    'Kreis Berchtesgadener Land','Kreis Bad Tölz-Wolfratshausen','Kreis Weilheim-Schongau','Kreis Oberallgäu','Kreis Ostallgäu'],
};
