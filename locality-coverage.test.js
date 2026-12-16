'use strict';

/**
 * Every trail's `area` label is picked by a nearest-of-N lookup over a fixed
 * locality table, and that lookup has no upper bound: when the table does not
 * cover a valley it still returns an answer, naming whatever town happens to be
 * closest. A trail at Naturns was labelled "Bolzano / Bozen", 31 km away, and
 * forty trails were in that state before the table was extended.
 *
 * The label is user-facing: it is on the trail card, in the page subtitle, in
 * the "start at ..." copy and in the search index. These tests fail when a new
 * import reaches ground the table does not cover, which is the only warning the
 * lookup itself will ever give.
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { loadProductionTrails } = require('./scripts/load-production-trails');

const ROOT = __dirname;

// The furthest a trail may sit from the place its label names. The failures
// this guards against ran from 10.4 to 31.5 km; the worst legitimate case in
// the catalogue is 9.5 km, so this leaves real headroom without letting the
// old class of error back in.
const MAX_LABEL_KM = 12;

function loadRegions() {
  const context = { window: {}, console };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'regions-config.js'), 'utf8'), context,
    { filename: 'regions-config.js' });
  return context.window.DoloPawsRegions;
}

function kmBetween(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const s = Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

const regions = loadRegions();
const byName = new Map(regions.LOCALITIES.map(([name, lat, lng]) => [name, [lat, lng]]));
const trails = loadProductionTrails(ROOT).filter((t) => typeof t.lat === 'number');

describe('locality table coverage', () => {
  test('Piedmont valley heads are not named after the town over the ridge', () => {
    // Each of these sits a valley away from a Savoy, Aosta or Swiss-side town.
    expect(regions.nearestLocality(45.0780, 6.7040).region).toBe('piedmont'); // Bardonecchia, not Modane
    expect(regions.nearestLocality(45.8540, 7.9380).region).toBe('piedmont'); // Alagna, not Gressoney
    expect(regions.nearestLocality(45.9690, 7.9660).region).toBe('piedmont'); // Macugnaga
    expect(regions.nearestLocality(45.4320, 7.2370).region).toBe('piedmont'); // Ceresole, not Valsavarenche
    expect(regions.nearestLocality(45.2016, 6.6580).region).toBe('savoy'); // Modane stays in Savoy
    expect(regions.nearestLocality(45.5920, 7.2100).region).toBe('aosta'); // Valsavarenche stays in Aosta
    expect(regions.REGIONS.piedmont).toEqual(expect.objectContaining({ countryCode: 'IT' }));
  });

  test('Mont Blanc splits Courmayeur from Chamonix', () => {
    // The two towns share a meridian, so only the nearest locality separates
    // Valle d'Aosta from Savoy, in the Val Veny and the Val Ferret right under
    // the ridge as much as in either town.
    expect(regions.nearestLocality(45.8000, 6.9500).region).toBe('aosta'); // Val Veny
    expect(regions.nearestLocality(45.8400, 7.0300).region).toBe('aosta'); // Val Ferret, Planpincieux
    expect(regions.nearestLocality(45.9200, 6.8700).region).toBe('savoy'); // Chamonix
    expect(regions.REGIONS.aosta).toEqual(expect.objectContaining({ countryCode: 'IT' }));
  });

  test('the import pipeline and the runtime share one locality table', () => {
    const generator = fs.readFileSync(path.join(ROOT, 'scripts/promote-osm-trails.js'), 'utf8');
    // A second copy is what let `area` and `valley` name different places: the
    // two lists drifted by five entries, so a trail could be given "Courchevel"
    // from one and "La Plagne" from the other.
    expect(generator).not.toMatch(/const LOCALITIES\s*=\s*\[/);
    expect(generator).toContain('regions-config.js');
  });

  test('no trail is labelled with a place it is nowhere near', () => {
    const strays = trails
      .filter((t) => byName.has(t.area))
      .map((t) => {
        const [lat, lng] = byName.get(t.area);
        return { id: t.id, name: t.name, area: t.area, km: kmBetween(t.lat, t.lng, lat, lng) };
      })
      .filter((row) => row.km > MAX_LABEL_KM)
      .sort((a, b) => b.km - a.km)
      .map((row) => `${row.id} (${row.name}) is ${row.km.toFixed(1)} km from "${row.area}"`);

    expect(strays).toEqual([]);
  });

  test('every trail has a locality within reach, so the table covers the catalogue', () => {
    const orphans = trails
      .map((t) => ({ id: t.id, name: t.name, nearest: regions.nearestLocality(t.lat, t.lng) }))
      .filter((row) => row.nearest.km > MAX_LABEL_KM * 2)
      .map((row) => `${row.id} (${row.name}): nearest locality ` +
        `"${row.nearest.name}" is ${row.nearest.km.toFixed(1)} km away`);

    expect(orphans).toEqual([]);
  });

  test('a locality never names a valley it does not belong to', () => {
    // Bolzano was filed under "Val di Fiemme – Latemar" and Vipiteno under
    // "Val di Funes – Odle". Both are large enough to win the nearest-locality
    // lookup across a wide area, so each handed its wrong valley to every trail
    // that fell through to it. Check every locality sits closer to the other
    // members of its own valley than the valley's span would suggest.
    const byValley = new Map();
    for (const [name, lat, lng, valley] of regions.LOCALITIES) {
      if (!byValley.has(valley)) byValley.set(valley, []);
      byValley.get(valley).push({ name, lat, lng });
    }

    const outliers = [];
    for (const [valley, members] of byValley) {
      if (members.length < 2) continue;
      for (const member of members) {
        const nearestSibling = Math.min(...members
          .filter((other) => other.name !== member.name)
          .map((other) => kmBetween(member.lat, member.lng, other.lat, other.lng)));
        if (nearestSibling > 40) {
          outliers.push(`"${member.name}" is ${nearestSibling.toFixed(1)} km from anything ` +
            `else in "${valley}"`);
        }
      }
    }

    expect(outliers).toEqual([]);
  });
});

describe('East Tyrol and Carinthia are Austria, and take no Italian trail with them', () => {
  const regions = loadRegions();
  test.each([
    ['Lienz', 46.8299, 12.7681, 'Lienz – Lienz Dolomites'],
    ['Sillian', 46.7473, 12.418, 'Hochpustertal'],
    ['Liesing', 46.6923, 12.818, 'Lesachtal'],
  ])('%s is labelled in its own valley, in Austria', (name, lat, lng, valley) => {
    const n = regions.nearestLocality(lat, lng);
    expect(n.valley).toBe(valley);
    expect(regions.countryForRegion(n.region)).toBe('AT');
  });
  test.each([
    ['Sesto / Sexten', 46.7034, 12.3497],
    ['San Candido / Innichen', 46.7329, 12.2828],
  ])('%s, across the border, stays in Italy', (name, lat, lng) => {
    expect(regions.countryForRegion(regions.nearestLocality(lat, lng).region)).toBe('IT');
  });
});

describe('Graubünden and Ticino are Switzerland, and take no Italian trail with them', () => {
  const regions = loadRegions();
  test.each([
    ['Pontresina', 46.4900, 9.9043, 'Upper Engadin'],
    ['Scuol', 46.7976, 10.2996, 'Lower Engadin – Val Müstair'],
    ['Poschiavo', 46.3264, 10.0581, 'Val Poschiavo'],
    ['Soglio', 46.3421, 9.5399, 'Val Bregaglia'],
    ['Cevio', 46.3170, 8.6018, 'Valle Maggia'],
    ['Sonogno', 46.3503, 8.7863, 'Valle Verzasca'],
  ])('%s is labelled in its own valley, in Switzerland', (name, lat, lng, valley) => {
    const n = regions.nearestLocality(lat, lng);
    expect(n.valley).toBe(valley);
    expect(regions.countryForRegion(n.region)).toBe('CH');
  });
  test.each([
    ['Livigno', 46.5386, 10.1357],
    ['Tirano', 46.2160, 10.1690],
    ['Chiavenna', 46.3195, 9.4010],
    ['Madesimo', 46.4400, 9.3570],
    ['Rifugio Sesvenna', 46.7348, 10.4356],
  ])('%s, across the border, stays in Italy', (name, lat, lng) => {
    expect(regions.countryForRegion(regions.nearestLocality(lat, lng).region)).toBe('IT');
  });
});

describe('The French Alps south of Savoy are their own region, and take nothing from Savoy or Piedmont', () => {
  const regions = loadRegions();
  test.each([
    ['Saint-Pierre-de-Chartreuse', 45.3423, 5.8147, 'Chartreuse'],
    ['Villard-de-Lans', 45.0706, 5.5513, 'Vercors'],
    ['Le Bourg-d\'Oisans', 45.0547, 6.0307, 'Oisans'],
    ['Briançon', 44.8984, 6.6436, 'Briançonnais – Guisane'],
    ['Saint-Véran', 44.7004, 6.8682, 'Queyras – Guillestrois'],
    ['Barcelonnette', 44.3862, 6.6514, 'Ubaye – Haut-Verdon'],
    ['Saint-Martin-Vésubie', 44.0701, 7.2565, 'Vésubie'],
    ['Tende', 44.0889, 7.5934, 'Roya – Bévéra'],
  ])('%s is labelled in its own valley, in the French Alps', (name, lat, lng, valley) => {
    const n = regions.nearestLocality(lat, lng);
    expect(n.valley).toBe(valley);
    expect(n.region).toBe('frenchalps');
    expect(regions.countryForRegion(n.region)).toBe('FR');
  });
  test.each([
    ['Valloire', 45.1650, 6.4300, 'savoy'],
    ['Modane', 45.2016, 6.6580, 'savoy'],
    ['Arvillard / Val Pelouse', 45.4185, 6.1689, 'savoy'],
    ['Les Échelles', 45.4359, 5.7546, 'savoy'],
    ['Bardonecchia', 45.0780, 6.7040, 'piedmont'],
    ['Argentera', 44.3960, 6.9370, 'piedmont'],
    ['Limone Piemonte', 44.2010, 7.5770, 'piedmont'],
  ])('%s, over the pass, stays where it was', (name, lat, lng, region) => {
    expect(regions.nearestLocality(lat, lng).region).toBe(region);
  });
  test('the Vicenza prealps are Veneto, not the Dolomites', () => {
    // Recoaro and the Pasubio sit 40 km south of the nearest Dolomites base
    // town; Belluno province stays in the Dolomites region.
    expect(regions.nearestLocality(45.7050, 11.2240).region).toBe('veneto');
    expect(regions.nearestLocality(45.7900, 11.2610).region).toBe('veneto');
    expect(regions.countryForRegion('veneto')).toBe('IT');
  });
  test('the Beigua park, the Alta Via above Valle Arroscia and the Genoa hills are Liguria', () => {
    expect(regions.nearestLocality(44.4660, 8.6080).region).toBe('liguria');
    expect(regions.nearestLocality(44.5020, 8.7160).region).toBe('liguria');
    expect(regions.nearestLocality(44.0848, 7.8730).region).toBe('liguria');
    expect(regions.nearestLocality(44.0848, 7.8730).province).toBe('imperia');
    expect(regions.nearestLocality(44.4339, 8.9326).region).toBe('liguria');
    expect(regions.nearestLocality(44.4339, 8.9326).province).toBe('genova');
    expect(regions.countryForRegion('liguria')).toBe('IT');
  });
});

describe('The Bavarian Alps are Germany, and take no Tyrolean trail with them', () => {
  const regions = loadRegions();
  test.each([
    ['Tegernsee', 47.7099, 11.7543, 'Tegernseer Tal'],
    ['Spitzingsee', 47.6612, 11.8874, 'Schliersee – Spitzingsee'],
    ['Oberammergau', 47.5973, 11.0641, 'Ammergau'],
    ['Linderhof', 47.5716, 10.9608, 'Graswangtal – Ettal'],
    ['Partnachklamm', 47.4680, 11.1180, 'Werdenfelser Land'],
    ['Lautersee (Mittenwald)', 47.4360, 11.2370, 'Alpenwelt Karwendel'],
    ['Kampenwand', 47.7550, 12.3500, 'Priental – Aschau'],
  ])('%s is labelled in its own valley, in Germany', (name, lat, lng, valley) => {
    const n = regions.nearestLocality(lat, lng);
    expect(n.valley).toBe(valley);
    expect(regions.countryForRegion(n.region)).toBe('DE');
  });
  test.each([
    ['Scharnitz', 47.3880, 11.2640],
    ['Leutasch – Weidach', 47.3700, 11.1700],
    ['Gaistalalm', 47.3800, 11.0700],
    ['Vorderthiersee', 47.5935, 12.1210],
  ])('%s, across the border, stays in Austria', (name, lat, lng) => {
    expect(regions.countryForRegion(regions.nearestLocality(lat, lng).region)).toBe('AT');
  });
});

describe('The Apennines are central Italy, and take no Alpine or Ligurian trail with them', () => {
  const regions = loadRegions();
  test.each([
    ['Castelluccio di Norcia', 42.8288, 13.2077, 'Monti Sibillini – Norcia'],
    ['Campo Imperatore', 42.4430, 13.5587, 'Campo Imperatore'],
    ['Prati di Tivo', 42.4998, 13.5596, 'Gran Sasso – Prati di Tivo'],
    ['Caramanico Terme', 42.1564, 14.0032, 'Majella – Caramanico'],
    ['Pescasseroli', 41.8084, 13.7893, 'Alto Sangro'],
    ['Lagdei', 44.4120, 10.0095, 'Appennino Parmense'],
    ['Camaldoli', 43.7940, 11.8204, 'Casentino'],
    ['Abbadia San Salvatore', 42.8810, 11.6724, 'Monte Amiata'],
  ])('%s is labelled in its own area, in Italy', (name, lat, lng, valley) => {
    const n = regions.nearestLocality(lat, lng);
    expect(n.valley).toBe(valley);
    expect(n.region).toBe('apennines');
    expect(regions.countryForRegion(n.region)).toBe('IT');
  });
  test.each([
    ['Portofino', 44.3036, 9.2097],
    ['Varazze', 44.3600, 8.5770],
  ])('%s stays out of the Apennines', (name, lat, lng) => {
    expect(regions.nearestLocality(lat, lng).region).not.toBe('apennines');
  });
});

describe('The Apuan Alps and the Garfagnana are in the Apennines region, and take no Ligurian trail with them', () => {
  const regions = loadRegions();
  test.each([
    ['Pania della Croce from Piglionico', 44.0300, 10.3300, 'Apuan Alps – Garfagnana'],
    ['Monte Forato from Fornovolasco', 44.0300, 10.3450, 'Apuan Alps – Garfagnana'],
    ['Campocecina', 44.0990, 10.1100, 'Apuan Alps – Massa and Carrara'],
    ['Monte Matanna from Palagnana', 44.0000, 10.3450, 'Apuan Alps – Versilia'],
  ])('%s is labelled in its own valley, in Italy', (name, lat, lng, valley) => {
    const n = regions.nearestLocality(lat, lng);
    expect(n.valley).toBe(valley);
    expect(n.region).toBe('apennines');
    expect(regions.countryForRegion(n.region)).toBe('IT');
  });
  test.each([
    ['Colle del Telegrafo', 44.0930, 9.7667],
    ['Biassa', 44.0954, 9.7753],
  ])('%s, on the Ligurian side, stays in Liguria', (name, lat, lng) => {
    expect(regions.nearestLocality(lat, lng).region).toBe('liguria');
  });
});

describe('Provence & Côte d’Azur is its own French region, and the Alpine valleys stay French Alps', () => {
  const regions = loadRegions();
  test.each([
    ['Cime du Cheiron', 43.830, 6.956, 'Préalpes d\'Azur'],
    ['Gorges du Verdon (La Palud)', 43.785, 6.340, 'Gorges du Verdon'],
    ['Lac de Sainte-Croix (Bauduen)', 43.722, 6.180, 'Lacs du Verdon'],
    ['Mont Ventoux (Bédoin)', 44.150, 5.260, 'Mont Ventoux'],
    ['Bonnieux', 43.823, 5.307, 'Luberon'],
    ['Plan-d\'Aups', 43.330, 5.730, 'Sainte-Baume'],
  ])('%s is in Provence, in its own valley', (name, lat, lng, valley) => {
    const n = regions.nearestLocality(lat, lng);
    expect(n.region).toBe('provence');
    expect(n.valley).toBe(valley);
    expect(regions.countryForRegion(n.region)).toBe('FR');
  });
  test.each([
    ['Saint-Martin-Vésubie', 44.070, 7.256],
    ['Isola', 44.186, 7.052],
    ['Sospel', 43.879, 7.450],
    ['Allos', 44.241, 6.629],
    ['Barcelonnette', 44.386, 6.651],
  ])('%s stays in the French Alps', (name, lat, lng) => {
    expect(regions.nearestLocality(lat, lng).region).toBe('frenchalps');
  });
});
