/**
 * regions-config.js, ORMA region & valley taxonomy.
 *
 * Assigns every trail (curated AND imported, identically) a `region` and
 * `valley` at page load, from the nearest known locality, the same
 * nearest-locality logic the import pipeline uses. trails-data.js is never
 * modified. Load AFTER all trail data files and BEFORE script.js.
 */
(function () {
  'use strict';

  // [locality, lat, lng, valley, region, province]
  const LOCALITIES = [
    // ---- Dolomites ----
    ['Cortina d\'Ampezzo', 46.5405, 12.1357, 'Cortina – Ampezzo', 'dolomites', 'belluno'],
    ['Ortisei / Val Gardena', 46.5747, 11.6717, 'Val Gardena', 'dolomites', 'alto-adige'],
    ['Selva di Val Gardena', 46.5551, 11.7605, 'Val Gardena', 'dolomites', 'alto-adige'],
    ['Canazei / Val di Fassa', 46.4770, 11.7714, 'Val di Fassa', 'dolomites', 'trentino'],
    ['Passo San Pellegrino', 46.3790, 11.7870, 'Val di Fassa', 'dolomites', 'trentino'],
    ['Corvara / Alta Badia', 46.5504, 11.8746, 'Val Badia', 'dolomites', 'alto-adige'],
    ['San Cassiano / Alta Badia', 46.5687, 11.9312, 'Val Badia', 'dolomites', 'alto-adige'],
    ['Dobbiaco / Toblach', 46.7357, 12.2210, 'Alta Pusteria – Tre Cime', 'dolomites', 'alto-adige'],
    ['San Candido / Innichen', 46.7327, 12.2800, 'Alta Pusteria – Tre Cime', 'dolomites', 'alto-adige'],
    ['Sesto / Sexten', 46.7025, 12.3500, 'Alta Pusteria – Tre Cime', 'dolomites', 'alto-adige'],
    ['Braies / Prags', 46.7207, 12.1350, 'Alta Pusteria – Tre Cime', 'dolomites', 'alto-adige'],
    ['Villabassa / Niederdorf', 46.7378, 12.1724, 'Alta Pusteria – Tre Cime', 'dolomites', 'alto-adige'],
    ['Carbonin / Schluderbach (Dobbiaco)', 46.6214, 12.2120, 'Alta Pusteria – Tre Cime', 'dolomites', 'alto-adige'],
    ['Auronzo di Cadore', 46.5527, 12.4419, 'Alta Pusteria – Tre Cime', 'dolomites', 'belluno'],
    ['Alpe di Siusi / Seiser Alm', 46.5402, 11.6181, 'Alpe di Siusi – Sciliar', 'dolomites', 'alto-adige'],
    ['Castelrotto / Kastelruth', 46.5670, 11.5599, 'Alpe di Siusi – Sciliar', 'dolomites', 'alto-adige'],
    ['Val di Funes / Villnöss', 46.6440, 11.6810, 'Val di Funes – Odle', 'dolomites', 'alto-adige'],
    ['Bressanone / Brixen', 46.7151, 11.6570, 'Valle Isarco – Eisacktal', 'dolomites', 'alto-adige'],
    ['Nova Levante / Carezza', 46.4300, 11.5380, 'Val di Fiemme – Latemar', 'dolomites', 'alto-adige'],
    ['Predazzo / Val di Fiemme', 46.3110, 11.6010, 'Val di Fiemme – Latemar', 'dolomites', 'trentino'],
    ['Cavalese', 46.2910, 11.4600, 'Val di Fiemme – Latemar', 'dolomites', 'trentino'],
    // The lower Val di Fiemme and its South Tyrol neighbour. Without them
    // Capriana fell through to Montan and Altrei to Cavalese, each across the
    // provincial border.
    ['Capriana', 46.2620, 11.3390, 'Val di Fiemme – Latemar', 'dolomites', 'trentino'],
    ['Valfloriana', 46.2500, 11.3430, 'Val di Fiemme – Latemar', 'dolomites', 'trentino'],
    ['Anterivo / Altrei', 46.2780, 11.3670, 'Oltradige – Bassa Atesina', 'dolomites', 'alto-adige'],
    ['San Martino di Castrozza', 46.2612, 11.8022, 'Primiero – Pale', 'dolomites', 'trentino'],
    ['Passo Valles', 46.3390, 11.7990, 'Primiero – Pale', 'dolomites', 'trentino'],
    ['Fiera di Primiero', 46.1770, 11.8290, 'Primiero – Pale', 'dolomites', 'trentino'],
    ['Falcade / Val Biois', 46.3576, 11.8712, 'Belluno – Agordino', 'dolomites', 'belluno'],
    ['Arabba', 46.4977, 11.8747, 'Val Badia', 'dolomites', 'belluno'],
    ['Alleghe', 46.4066, 12.0209, 'Belluno – Agordino', 'dolomites', 'belluno'],
    ['Agordo', 46.2820, 12.0330, 'Belluno – Agordino', 'dolomites', 'belluno'],
    ['Zoppè di Cadore', 46.3865, 12.1707, 'Cadore – Zoppè di Cadore', 'dolomites', 'belluno'],
    ['Pecol (Val di Zoldo)', 46.3933, 12.0974, 'Val di Zoldo', 'dolomites', 'belluno'],
    ['Misurina', 46.5826, 12.2545, 'Cadore – Misurina', 'dolomites', 'belluno'],
    ['Capanna Trieste / Val Corpassa', 46.3441, 12.0316, 'Agordino – Val Corpassa', 'dolomites', 'belluno'],
    ['Belluno', 46.1420, 12.2167, 'Belluno – Agordino', 'dolomites', 'belluno'],
    // Valbelluna (DMO Dolomiti Bellunesi batch 1, 8 Dec 2026): OSM place nodes.
    ['Nevegal', 46.0927, 12.2810, 'Valbelluna – Nevegal', 'dolomites', 'belluno'],
    ['Valmorel (Limana)', 46.0543, 12.2281, 'Valbelluna – Valmorel', 'dolomites', 'belluno'],
    ['Pieve di Cadore', 46.4276, 12.3730, 'Belluno – Agordino', 'dolomites', 'belluno'],
    ['Forno di Zoldo / Val di Zoldo', 46.3486, 12.1846, 'Val di Zoldo', 'dolomites', 'belluno'],
    // Bolzano sat in 'Val di Fiemme – Latemar' and Vipiteno in 'Val di Funes –
    // Odle'; neither city is in the valley it named. Because both are big
    // enough to be the nearest entry for a wide area, they handed that wrong
    // valley to every trail that fell through to them.
    ['Bolzano / Bozen', 46.4983, 11.3548, 'Conca di Bolzano', 'dolomites', 'alto-adige'],
    ['Collalbo / Klobenstein (Renon / Ritten)', 46.5397, 11.4597, 'Conca di Bolzano', 'dolomites', 'alto-adige'],
    ['Brunico / Bruneck', 46.7966, 11.9376, 'Val Pusteria – Pustertal', 'dolomites', 'alto-adige'],
    ['Vipiteno / Sterzing', 46.8977, 11.4331, 'Valle Isarco – Eisacktal', 'dolomites', 'alto-adige'],
    ['Madonna di Campiglio', 46.2295, 10.8269, 'Brenta', 'dolomites', 'trentino'],

    // Valleys the OSM import reached that the original 56-entry list did not
    // cover. Without them every trail here fell through to the nearest big
    // town, up to 31 km away.
    ['Naturno / Naturns', 46.6499, 11.0042, 'Val Venosta – Vinschgau', 'dolomites', 'alto-adige'],
    ['Malles Venosta / Mals', 46.6887, 10.5466, 'Val Venosta – Vinschgau', 'dolomites', 'alto-adige'],
    // The Sesvenna hut walks start 8 km from S-charl, across the border; this
    // keeps them in Vinschgau.
    ['Schlinig / Slingia', 46.7062, 10.4732, 'Val Venosta – Vinschgau', 'dolomites', 'alto-adige'],
    ['Campo Tures / Sand in Taufers', 46.9206, 11.9547, 'Valle Aurina – Ahrntal', 'dolomites', 'alto-adige'],
    ['Cadipietra / Steinhaus', 46.9937, 11.9727, 'Valle Aurina – Ahrntal', 'dolomites', 'alto-adige'],
    ['Lappago / Lappach', 46.9264, 11.8136, 'Valle Aurina – Ahrntal', 'dolomites', 'alto-adige'],
    ['Ultimo / Ulten', 46.5486, 11.0042, 'Val d\'Ultimo – Ultental', 'dolomites', 'alto-adige'],
    ['Merano / Meran', 46.6714, 11.1646, 'Burgraviato – Merano', 'dolomites', 'alto-adige'],
    ['Avelengo / Hafling', 46.6626, 11.2542, 'Burgraviato – Merano', 'dolomites', 'alto-adige'],
    ['Verano / Vöran', 46.6224, 11.2444, 'Burgraviato – Merano', 'dolomites', 'alto-adige'],
    ['San Leonardo in Passiria / St. Leonhard', 46.7877, 11.2751, 'Val Passiria – Passeier', 'dolomites', 'alto-adige'],
    ['Sarentino / Sarnthein', 46.6430, 11.3566, 'Val Sarentino – Sarntal', 'dolomites', 'alto-adige'],
    ['Valdurna / Durnholz', 46.7397, 11.4392, 'Val Sarentino – Sarntal', 'dolomites', 'alto-adige'],
    ['Meltina / Mölten', 46.5930, 11.2503, 'Salto – Tschögglberg', 'dolomites', 'alto-adige'],
    ['San Genesio / Jenesien', 46.5671, 11.3280, 'Salto – Tschögglberg', 'dolomites', 'alto-adige'],
    ['Caldaro / Kaltern', 46.4135, 11.2469, 'Oltradige – Bassa Atesina', 'dolomites', 'alto-adige'],
    ['Termeno / Tramin', 46.3415, 11.2423, 'Oltradige – Bassa Atesina', 'dolomites', 'alto-adige'],
    ['Montagna / Montan', 46.3308, 11.3046, 'Oltradige – Bassa Atesina', 'dolomites', 'alto-adige'],
    ['Salorno / Salurn', 46.2457, 11.2029, 'Oltradige – Bassa Atesina', 'dolomites', 'alto-adige'],
    ['Lauregno / Laurein', 46.4795, 11.0465, 'Val di Non – Nonsberg', 'dolomites', 'alto-adige'],
    ['Vandoies / Vintl', 46.8758, 11.7209, 'Val Pusteria – Pustertal', 'dolomites', 'alto-adige'],
    ['Terento / Terenten', 46.8515, 11.7820, 'Val Pusteria – Pustertal', 'dolomites', 'alto-adige'],
    ['Chienes / Kiens', 46.8226, 11.8326, 'Val Pusteria – Pustertal', 'dolomites', 'alto-adige'],
    ['Valle di Casies / Gsies', 46.8241, 12.2325, 'Val Pusteria – Pustertal', 'dolomites', 'alto-adige'],
    ['Anterselva / Antholz', 46.8640, 12.1180, 'Val Pusteria – Pustertal', 'dolomites', 'alto-adige'],
    ['Lago di Anterselva / Antholzer See', 46.8870, 12.1720, 'Val Pusteria – Pustertal', 'dolomites', 'alto-adige'],
    ['Valles / Vals', 46.8698, 11.6202, 'Valle Isarco – Eisacktal', 'dolomites', 'alto-adige'],
    ['San Martino in Badia / St. Martin', 46.6509, 11.8417, 'Val Badia', 'dolomites', 'alto-adige'],
    ['Andalo', 46.1617, 11.0076, 'Paganella', 'dolomites', 'trentino'],
    ['Fai della Paganella', 46.1793, 11.0689, 'Paganella', 'dolomites', 'trentino'],
    ['Baselga di Piné', 46.1313, 11.2568, 'Valsugana', 'dolomites', 'trentino'],
    ['Centrale (Bedollo)', 46.1616, 11.3031, 'Valsugana', 'dolomites', 'trentino'],
    ['Pieve Tesino', 46.1986, 11.5441, 'Valsugana', 'dolomites', 'trentino'],
    // The Val di Cembra. Without it Lases and Lisignago fell through to
    // Baselga di Piné, Giovo to Fai della Paganella and Cembra to Salorno.
    ['Cembra', 46.1745, 11.2190, 'Val di Cembra', 'dolomites', 'trentino'],
    ['Lisignago', 46.1630, 11.1870, 'Val di Cembra', 'dolomites', 'trentino'],
    ['Lases', 46.1430, 11.2210, 'Val di Cembra', 'dolomites', 'trentino'],
    ['Verla di Giovo', 46.1550, 11.1530, 'Val di Cembra', 'dolomites', 'trentino'],
    ['Segonzano', 46.1890, 11.2640, 'Val di Cembra', 'dolomites', 'trentino'],
    ['Faver (Altavalle)', 46.1880, 11.2350, 'Val di Cembra', 'dolomites', 'trentino'],
    ['Grumes (Altavalle)', 46.2210, 11.2930, 'Val di Cembra', 'dolomites', 'trentino'],
    ['Montesover (Sover)', 46.2232, 11.3376, 'Val di Cembra', 'dolomites', 'trentino'],
    ['Valda (Altavalle)', 46.2071, 11.2651, 'Val di Cembra', 'dolomites', 'trentino'],
    // Keeps the walks above Valfloriana in Fiemme now Montesover is listed.
    ['Malga Sass (Valfloriana)', 46.2009, 11.3787, 'Val di Fiemme – Latemar', 'dolomites', 'trentino'],
    ['Tambre / Alpago', 46.0973, 12.4389, 'Alpago', 'dolomites', 'belluno'],

    // Western Trentino. Without them a walk anywhere from the Val di Sole to
    // Lake Garda fell through to Madonna di Campiglio or Andalo, up to 40 km off.
    ['Malè', 46.3530, 10.9130, 'Val di Sole', 'dolomites', 'trentino'],
    ['Dimaro', 46.3260, 10.8720, 'Val di Sole', 'dolomites', 'trentino'],
    ['Vermiglio', 46.2970, 10.6910, 'Val di Sole', 'dolomites', 'trentino'],
    // The Trentino side of the pass; without it the forts walks fell to Ponte di Legno.
    ['Passo del Tonale (Vermiglio)', 46.2600, 10.6100, 'Val di Sole', 'dolomites', 'trentino'],
    ['Cogolo (Peio)', 46.3570, 10.6710, 'Val di Sole', 'dolomites', 'trentino'],
    ['Fontanino di Celentino (Peio)', 46.3394, 10.6181, 'Val di Sole', 'dolomites', 'trentino'],
    ['San Bernardo (Rabbi)', 46.4010, 10.8480, 'Val di Sole', 'dolomites', 'trentino'],
    ['Cles', 46.3640, 11.0350, 'Val di Non', 'dolomites', 'trentino'],
    ['Coredo (Predaia)', 46.3480, 11.0910, 'Val di Non', 'dolomites', 'trentino'],
    ['Vigo di Ton (Ton)', 46.2653, 11.0879, 'Val di Non', 'dolomites', 'trentino'],
    ['Dercolo (Campodenno)', 46.2476, 11.0489, 'Val di Non', 'dolomites', 'trentino'],
    ['Fondo (Borgo d\'Anaunia)', 46.4370, 11.1380, 'Val di Non', 'dolomites', 'trentino'],
    ['Tret (Borgo d\'Anaunia)', 46.4786, 11.1368, 'Val di Non', 'dolomites', 'trentino'],
    ['Ponte Conseria (Val Campelle, Scurelle)', 46.1611, 11.5289, 'Valsugana', 'dolomites', 'trentino'],
    ['Palù del Fersina', 46.1295, 11.3539, 'Valsugana', 'dolomites', 'trentino'],
    ['Sassom (Trambileno)', 45.8303, 11.1189, 'Vallagarina', 'dolomites', 'trentino'],
    ['Rifugio Bindesi (Trento)', 46.0363, 11.1542, 'Trento – Monte Bondone', 'dolomites', 'trentino'],
    ['Pinzolo', 46.1600, 10.7650, 'Val Rendena', 'dolomites', 'trentino'],
    ['Val Genova – Cascata Nardis', 46.1682, 10.7139, 'Val Rendena', 'dolomites', 'trentino'],
    ['Villa Rendena (Porte di Rendena)', 46.0640, 10.7120, 'Val Rendena', 'dolomites', 'trentino'],
    ['Tione di Trento', 46.0360, 10.7260, 'Giudicarie', 'dolomites', 'trentino'],
    ['Ponte Arche (Comano Terme)', 46.0360, 10.8730, 'Giudicarie', 'dolomites', 'trentino'],
    ['Pieve di Bono', 45.9440, 10.6380, 'Giudicarie', 'dolomites', 'trentino'],
    ['Storo', 45.8490, 10.5800, 'Giudicarie', 'dolomites', 'trentino'],
    ['Riva del Garda', 45.8850, 10.8410, 'Garda Trentino', 'dolomites', 'trentino'],
    ['Arco', 45.9180, 10.8860, 'Garda Trentino', 'dolomites', 'trentino'],
    ['Pieve di Ledro', 45.8880, 10.7310, 'Garda Trentino', 'dolomites', 'trentino'],
    ['Stenico', 46.0510, 10.8560, 'Garda Trentino', 'dolomites', 'trentino'],
    ['Cadine (Trento)', 46.0880, 11.0700, 'Trento – Monte Bondone', 'dolomites', 'trentino'],
    ['Viote (Monte Bondone)', 46.0174, 11.0469, 'Trento – Monte Bondone', 'dolomites', 'trentino'],
    ['Passo Cimirlo (Trento)', 46.0676, 11.1846, 'Trento – Monte Bondone', 'dolomites', 'trentino'],
    ['Tenno', 45.9190, 10.8320, 'Garda Trentino', 'dolomites', 'trentino'],
    ['Calavino (Madruzzo)', 46.0450, 10.9800, 'Valle dei Laghi', 'dolomites', 'trentino'],
    ['Rovereto', 45.8900, 11.0400, 'Vallagarina', 'dolomites', 'trentino'],
    ['Pomarolo', 45.9266, 11.0460, 'Vallagarina', 'dolomites', 'trentino'],
    ['Brentonico', 45.8176, 10.9555, 'Vallagarina', 'dolomites', 'trentino'],
    ['Polsa (Brentonico)', 45.7793, 10.9435, 'Vallagarina', 'dolomites', 'trentino'],
    ['Zencheri (Terragnolo)', 45.8824, 11.1570, 'Vallagarina', 'dolomites', 'trentino'],
    ['Manzano (Mori)', 45.8647, 10.9499, 'Vallagarina', 'dolomites', 'trentino'],
    ['Nago (Nago-Torbole)', 45.8787, 10.8893, 'Garda Trentino', 'dolomites', 'trentino'],
    ['Levico Terme', 46.0120, 11.3030, 'Valsugana', 'dolomites', 'trentino'],
    ['Tenna', 46.0150, 11.2640, 'Valsugana', 'dolomites', 'trentino'],
    ['Nosellari (Folgaria)', 45.9296, 11.2498, 'Alpe Cimbra', 'dolomites', 'trentino'],
    ['Passo Sommo (Folgaria)', 45.9188, 11.2040, 'Alpe Cimbra', 'dolomites', 'trentino'],
    ['Monterovere (Caldonazzo)', 45.9614, 11.2974, 'Alpe Cimbra', 'dolomites', 'trentino'],
    ['Bosentino (Altopiano della Vigolana)', 46.0047, 11.2126, 'Altopiano della Vigolana', 'dolomites', 'trentino'],
    ['Mezzolombardo', 46.2100, 11.0908, 'Piana Rotaliana', 'dolomites', 'trentino'],
    ['Albiano', 46.1403, 11.1939, 'Val di Cembra', 'dolomites', 'trentino'],
    ['Malga Bissina (Valdaone)', 46.0517, 10.5131, 'Giudicarie', 'dolomites', 'trentino'],
    ['Boniprati (Pieve di Bono-Prezzo)', 45.9364, 10.6042, 'Giudicarie', 'dolomites', 'trentino'],
    ['Malga di Fondo (Borgo d\'Anaunia)', 46.4887, 11.1764, 'Val di Non', 'dolomites', 'trentino'],
    ['Rifugio Erterle (Roncegno Terme)', 46.0526, 11.3593, 'Valsugana', 'dolomites', 'trentino'],
    ['Val Campelle – Ponte Rio Caserine (Scurelle)', 46.1488, 11.5195, 'Valsugana', 'dolomites', 'trentino'],
    ['Monte Casale – Le Quadre (Comano Terme)', 46.0290, 10.9150, 'Giudicarie', 'dolomites', 'trentino'],

    // ---- Savoy ----
    ['Chamonix-Mont-Blanc', 45.9237, 6.8694, 'Chamonix – Mont Blanc', 'savoy', 'haute-savoie'],
    ['Les Houches', 45.8906, 6.7986, 'Chamonix – Mont Blanc', 'savoy', 'haute-savoie'],
    ['Saint-Gervais-les-Bains', 45.8926, 6.7130, 'Chamonix – Mont Blanc', 'savoy', 'haute-savoie'],
    ['Passy', 45.9236, 6.6980, 'Chamonix – Mont Blanc', 'savoy', 'haute-savoie'],
    ['Les Contamines-Montjoie', 45.8217, 6.7270, 'Chamonix – Mont Blanc', 'savoy', 'haute-savoie'],
    ['Megève', 45.8567, 6.6176, 'Aravis – Annecy', 'savoy', 'haute-savoie'],
    ['Annecy', 45.8992, 6.1294, 'Aravis – Annecy', 'savoy', 'haute-savoie'],
    ['Arbusigny', 46.0860, 6.2080, 'Aravis – Annecy', 'savoy', 'haute-savoie'],
    ['Talloires / Lac d\'Annecy', 45.8410, 6.2140, 'Aravis – Annecy', 'savoy', 'haute-savoie'],
    ['Duingt', 45.8274, 6.2020, 'Aravis – Annecy', 'savoy', 'haute-savoie'],
    ['La Clusaz', 45.9045, 6.4237, 'Aravis – Annecy', 'savoy', 'haute-savoie'],
    ['Le Grand-Bornand', 45.9410, 6.4280, 'Aravis – Annecy', 'savoy', 'haute-savoie'],
    ['Plateau des Glières', 45.9615, 6.3345, 'Aravis – Annecy', 'savoy', 'haute-savoie'],
    ['Morzine', 46.1791, 6.7090, 'Chablais – Portes du Soleil', 'savoy', 'haute-savoie'],
    ['Avoriaz', 46.1912, 6.7742, 'Chablais – Portes du Soleil', 'savoy', 'haute-savoie'],
    ['Samoëns', 46.0826, 6.7266, 'Chablais – Portes du Soleil', 'savoy', 'haute-savoie'],
    ['Châtillon-sur-Cluses', 46.0850, 6.5839, 'Chablais – Portes du Soleil', 'savoy', 'haute-savoie'],
    ['Thonon-les-Bains', 46.3705, 6.4784, 'Chablais – Portes du Soleil', 'savoy', 'haute-savoie'],
    ['Évian-les-Bains', 46.4009, 6.5877, 'Chablais – Portes du Soleil', 'savoy', 'haute-savoie'],
    ['Chambéry', 45.5646, 5.9178, 'Chambéry – Bauges', 'savoy', 'savoie'],
    ['Aix-les-Bains', 45.6886, 5.9151, 'Chambéry – Bauges', 'savoy', 'savoie'],
    ['Arvillard / Val Pelouse', 45.4185, 6.1689, 'Chambéry – Bauges', 'savoy', 'savoie'],
    ['Faverges-Seythenex', 45.7500, 6.2930, 'Chambéry – Bauges', 'savoy', 'haute-savoie'],
    ['Albertville', 45.6754, 6.3925, 'Beaufortain', 'savoy', 'savoie'],
    ['Beaufort / Beaufortain', 45.7192, 6.5735, 'Beaufortain', 'savoy', 'savoie'],
    ['Crest-Voland / Val d\'Arly', 45.7930, 6.5050, 'Beaufortain', 'savoy', 'savoie'],
    ['Bourg-Saint-Maurice', 45.6180, 6.7690, 'Tarentaise – Vanoise', 'savoy', 'savoie'],
    ['Val d\'Isère', 45.4489, 6.9797, 'Tarentaise – Vanoise', 'savoy', 'savoie'],
    ['Tignes', 45.4685, 6.9060, 'Tarentaise – Vanoise', 'savoy', 'savoie'],
    ['Courchevel', 45.4154, 6.6340, 'Tarentaise – Vanoise', 'savoy', 'savoie'],
    ['La Plagne', 45.5073, 6.6765, 'Tarentaise – Vanoise', 'savoy', 'savoie'],
    ['Méribel', 45.3966, 6.5654, 'Tarentaise – Vanoise', 'savoy', 'savoie'],
    ['Pralognan-la-Vanoise', 45.3810, 6.7220, 'Tarentaise – Vanoise', 'savoy', 'savoie'],
    ['Modane / Maurienne', 45.2016, 6.6580, 'Maurienne', 'savoy', 'savoie'],
    ['Valloire', 45.1650, 6.4300, 'Maurienne', 'savoy', 'savoie'],
    ['Saint-Jean-de-Maurienne', 45.2760, 6.3460, 'Maurienne', 'savoy', 'savoie'],
    ['Vallorcine', 46.0340, 6.9325, 'Chamonix – Mont Blanc', 'savoy', 'haute-savoie'],
    ['La Chapelle-d\'Abondance', 46.2957, 6.7883, 'Chablais – Portes du Soleil', 'savoy', 'haute-savoie'],
    ['Habère-Poche', 46.2486, 6.4735, 'Chablais – Portes du Soleil', 'savoy', 'haute-savoie'],
    ['Valmorel / Les Avanchers', 45.4782, 6.4562, 'Tarentaise – Vanoise', 'savoy', 'savoie'],
    ['Saint-Martin-de-Belleville', 45.3798, 6.5046, 'Tarentaise – Vanoise', 'savoy', 'savoie'],
    ['Les Échelles / Chartreuse', 45.4359, 5.7546, 'Chambéry – Bauges', 'savoy', 'savoie'],
    ['Val Thorens', 45.2979, 6.5823, 'Tarentaise – Vanoise', 'savoy', 'savoie'],
    // ---- Lombardy ----
    ['Sondrio', 46.1699, 9.8715, 'Valtellina', 'lombardy', 'sondrio'],
    ['Morbegno', 46.1356, 9.5714, 'Valtellina', 'lombardy', 'sondrio'],
    ['Val Masino', 46.2430, 9.6380, 'Valtellina', 'lombardy', 'sondrio'],
    ['Teglio', 46.1717, 10.0640, 'Valtellina', 'lombardy', 'sondrio'],
    ['Tirano', 46.2160, 10.1690, 'Valtellina', 'lombardy', 'sondrio'],
    ['Aprica', 46.1540, 10.1500, 'Valtellina', 'lombardy', 'sondrio'],
    ['Sondalo', 46.3303, 10.3267, 'Bormio – Livigno', 'lombardy', 'sondrio'],
    ['Valfurva', 46.4630, 10.4110, 'Bormio – Livigno', 'lombardy', 'sondrio'],
    ['Chiesa in Valmalenco', 46.2667, 9.8500, 'Valmalenco', 'lombardy', 'sondrio'],
    ['Bormio', 46.4669, 10.3705, 'Bormio – Livigno', 'lombardy', 'sondrio'],
    ['Valdidentro', 46.4980, 10.2600, 'Bormio – Livigno', 'lombardy', 'sondrio'],
    ['Santa Caterina Valfurva', 46.4120, 10.4950, 'Bormio – Livigno', 'lombardy', 'sondrio'],
    ['Livigno', 46.5386, 10.1357, 'Bormio – Livigno', 'lombardy', 'sondrio'],
    ['Forcola di Livigno', 46.4418, 10.0554, 'Bormio – Livigno', 'lombardy', 'sondrio'],
    ['Chiavenna', 46.3195, 9.4010, 'Valchiavenna', 'lombardy', 'sondrio'],
    ['Madesimo', 46.4400, 9.3570, 'Valchiavenna', 'lombardy', 'sondrio'],
    ['Villa di Chiavenna', 46.3310, 9.4800, 'Valchiavenna', 'lombardy', 'sondrio'],
    ['Como', 45.8081, 9.0852, 'Lake Como', 'lombardy', 'como'],
    ['Brunate', 45.8193, 9.0960, 'Lake Como', 'lombardy', 'como'],
    ['Cerano d\'Intelvi / Val d\'Intelvi', 45.9213, 9.0723, 'Lake Como', 'lombardy', 'como'],
    ['Nesso', 45.9116, 9.1557, 'Lake Como', 'lombardy', 'como'],
    ['Canzo / Triangolo Lariano', 45.8481, 9.2722, 'Lake Como', 'lombardy', 'como'],
    ['Bellagio', 45.9870, 9.2610, 'Lake Como', 'lombardy', 'como'],
    ['Menaggio', 46.0200, 9.2390, 'Lake Como', 'lombardy', 'como'],
    ['Dongo / Alto Lario', 46.1230, 9.2810, 'Lake Como', 'lombardy', 'como'],
    ['Lecco', 45.8566, 9.3977, 'Lake Como – Grigne', 'lombardy', 'lecco'],
    ['Mandello del Lario', 45.9170, 9.3190, 'Lake Como – Grigne', 'lombardy', 'lecco'],
    ['Varenna', 46.0100, 9.2840, 'Lake Como – Grigne', 'lombardy', 'lecco'],
    ['Pasturo / Valsassina', 45.9520, 9.4430, 'Lake Como – Grigne', 'lombardy', 'lecco'],
    ['Colico', 46.1360, 9.3720, 'Lake Como – Grigne', 'lombardy', 'lecco'],
    ['Valgreghentino / Monte di Brianza', 45.7737, 9.4100, 'Brianza hills', 'lombardy', 'lecco'],
    ['Darfo Boario Terme', 45.8800, 10.1820, 'Val Camonica', 'lombardy', 'brescia'],
    ['Breno', 45.9570, 10.3040, 'Val Camonica', 'lombardy', 'brescia'],
    ['Capo di Ponte', 46.0310, 10.3450, 'Val Camonica', 'lombardy', 'brescia'],
    ['Edolo', 46.1780, 10.3330, 'Val Camonica', 'lombardy', 'brescia'],
    ['Ponte di Legno', 46.2590, 10.5100, 'Val Camonica', 'lombardy', 'brescia'],
    ['Vedeseta / Val Taleggio', 45.8920, 9.5390, 'Val Taleggio', 'lombardy', 'bergamo'],
    // Val Brembana and its side valley, the Val Serina: without them the Orobie
    // walks above Foppolo and Cusio were labelled Valtellina and Lake Como.
    ['Foppolo', 46.0430, 9.7590, 'Val Brembana', 'lombardy', 'bergamo'],
    ['Cusio / Piani dell\'Avaro', 45.9900, 9.6030, 'Val Brembana', 'lombardy', 'bergamo'],
    ['Piazza Brembana', 45.9480, 9.6740, 'Val Brembana', 'lombardy', 'bergamo'],
    ['Roncobello', 45.9560, 9.7520, 'Val Brembana', 'lombardy', 'bergamo'],
    ['San Pellegrino Terme', 45.8400, 9.6660, 'Val Brembana', 'lombardy', 'bergamo'],
    ['Oltre il Colle / Val Serina', 45.8890, 9.7690, 'Val Serina', 'lombardy', 'bergamo'],
    ['Bergamo', 45.6983, 9.6773, 'Bergamo hills', 'lombardy', 'bergamo'],
    ['Sant\'Omobono Terme / Valle Imagna', 45.8090, 9.5370, 'Valle Imagna', 'lombardy', 'bergamo'],
    ['Brumano / Valle Imagna', 45.8550, 9.5010, 'Valle Imagna', 'lombardy', 'bergamo'],
    ['Strozza / Valle Imagna', 45.7740, 9.5790, 'Valle Imagna', 'lombardy', 'bergamo'],
    ['Cenate Sopra / Val Cavallina', 45.7130, 9.8220, 'Val Cavallina', 'lombardy', 'bergamo'],
    ['Trescore Balneario / Val Cavallina', 45.6940, 9.8450, 'Val Cavallina', 'lombardy', 'bergamo'],
    ['Montevecchia / Cernusco Lombardone', 45.7050, 9.3800, 'Brianza hills', 'lombardy', 'lecco'],
    ['Sulzano / Lake Iseo', 45.6890, 10.1000, 'Lake Iseo', 'lombardy', 'brescia'],
    ['Zone / Lake Iseo', 45.7630, 10.1160, 'Lake Iseo', 'lombardy', 'brescia'],
    ['Riva di Solto / Lake Iseo', 45.7710, 10.0400, 'Lake Iseo', 'lombardy', 'bergamo'],
    ['Tignale', 45.7390, 10.7180, 'Alto Garda Bresciano', 'lombardy', 'brescia'],
    ['Tremosine sul Garda', 45.7730, 10.7560, 'Alto Garda Bresciano', 'lombardy', 'brescia'],
    ['Limone sul Garda', 45.8130, 10.7930, 'Alto Garda Bresciano', 'lombardy', 'brescia'],
    ['Corteno Golgi / Valle Camonica', 46.1670, 10.2440, 'Valle Camonica', 'lombardy', 'brescia'],
    ['Ponte di Legno / Valle Camonica', 46.2600, 10.5100, 'Valle Camonica', 'lombardy', 'brescia'],
    ['Toscolano Maderno', 45.6400, 10.6070, 'Alto Garda Bresciano', 'lombardy', 'brescia'],
    ['Magasa / Valvestino', 45.7800, 10.6170, 'Alto Garda Bresciano', 'lombardy', 'brescia'],
    ['Idro / Lago d\'Idro', 45.7400, 10.4730, 'Lago d\'Idro – Valle Sabbia', 'lombardy', 'brescia'],
    ['Anfo / Lago d\'Idro', 45.7660, 10.4930, 'Lago d\'Idro – Valle Sabbia', 'lombardy', 'brescia'],
    // ---- Friuli Venezia Giulia ----
    // Carnia, Sappada, the Tarvisio and Julian Alps valleys, the Friulian
    // Dolomites and Piancavallo.
    ['Sappada', 46.5667, 12.6847, 'Sappada', 'friuli', 'udine'],
    ['Sorgenti del Piave (Sappada)', 46.6100, 12.7120, 'Sappada', 'friuli', 'udine'],
    ['Forni di Sopra', 46.4236, 12.5839, 'Dolomiti Friulane', 'friuli', 'udine'],
    ['Forni di Sotto', 46.3929, 12.6716, 'Dolomiti Friulane', 'friuli', 'udine'],
    ['Sauris', 46.4665, 12.7080, 'Carnia', 'friuli', 'udine'],
    ['Ampezzo (Carnia)', 46.4168, 12.7966, 'Carnia', 'friuli', 'udine'],
    ['Ovaro / Val Degano', 46.4836, 12.8656, 'Carnia', 'friuli', 'udine'],
    ['Forni Avoltri', 46.5865, 12.7754, 'Carnia', 'friuli', 'udine'],
    ['Ravascletto / Zoncolan', 46.5237, 12.9226, 'Carnia', 'friuli', 'udine'],
    ['Paluzza / Timau', 46.5326, 13.0155, 'Carnia', 'friuli', 'udine'],
    ['Arta Terme', 46.4797, 13.0177, 'Carnia', 'friuli', 'udine'],
    ['Paularo', 46.5310, 13.1186, 'Carnia', 'friuli', 'udine'],
    ['Tolmezzo', 46.4057, 13.0131, 'Carnia', 'friuli', 'udine'],
    ['Pontebba', 46.5058, 13.3060, 'Tarvisio – Alpi Giulie', 'friuli', 'udine'],
    ['Malborghetto-Valbruna', 46.5072, 13.4405, 'Tarvisio – Alpi Giulie', 'friuli', 'udine'],
    ['Tarvisio', 46.5054, 13.5785, 'Tarvisio – Alpi Giulie', 'friuli', 'udine'],
    ['Fusine in Valromana', 46.4794, 13.6655, 'Tarvisio – Alpi Giulie', 'friuli', 'udine'],
    ['Sella Nevea', 46.3893, 13.4752, 'Tarvisio – Alpi Giulie', 'friuli', 'udine'],
    ['Dogna', 46.4482, 13.3155, 'Canal del Ferro – Val Resia', 'friuli', 'udine'],
    ['Chiusaforte / Canal del Ferro', 46.4073, 13.3089, 'Canal del Ferro – Val Resia', 'friuli', 'udine'],
    ['Moggio Udinese', 46.4090, 13.1993, 'Canal del Ferro – Val Resia', 'friuli', 'udine'],
    ['Resia / Val Resia', 46.3741, 13.3050, 'Canal del Ferro – Val Resia', 'friuli', 'udine'],
    ['Venzone', 46.3326, 13.1383, 'Gemonese – Prealpi Giulie', 'friuli', 'udine'],
    ['Gemona del Friuli', 46.2757, 13.1385, 'Gemonese – Prealpi Giulie', 'friuli', 'udine'],
    ['Claut / Valcellina', 46.2690, 12.5140, 'Dolomiti Friulane', 'friuli', 'pordenone'],
    ['Cimolais', 46.2884, 12.4382, 'Dolomiti Friulane', 'friuli', 'pordenone'],
    ['Erto e Casso', 46.2755, 12.3713, 'Dolomiti Friulane', 'friuli', 'pordenone'],
    // Piancavallo stays in the Dolomites region: its curated loop is part of the
    // Dolomites lake-loops collection, and a collection holds one region.
    ['Barcis', 46.1908, 12.5605, 'Valcellina – Piancavallo', 'dolomites', 'pordenone'],
    ['Piancavallo', 46.1060, 12.5230, 'Valcellina – Piancavallo', 'dolomites', 'pordenone'],
    // ---- Austrian Alps (Austria: Tyrol, Carinthia, Salzburg) ----
    ['Lienz', 46.8299, 12.7681, 'Lienz – Lienz Dolomites', 'tyrol', 'osttirol'],
    ['Tristach', 46.8171, 12.7881, 'Lienz – Lienz Dolomites', 'tyrol', 'osttirol'],
    ['Dölsach', 46.8257, 12.8410, 'Lienz – Lienz Dolomites', 'tyrol', 'osttirol'],
    ['Nußdorf-Debant', 46.8370, 12.7900, 'Lienz – Lienz Dolomites', 'tyrol', 'osttirol'],
    ['Ainet', 46.8661, 12.6902, 'Iseltal', 'tyrol', 'osttirol'],
    ['Assling', 46.7862, 12.6399, 'Hochpustertal', 'tyrol', 'osttirol'],
    ['Anras', 46.7724, 12.5562, 'Hochpustertal', 'tyrol', 'osttirol'],
    ['Strassen', 46.7505, 12.4871, 'Hochpustertal', 'tyrol', 'osttirol'],
    ['Sillian', 46.7473, 12.4180, 'Hochpustertal', 'tyrol', 'osttirol'],
    ['Innervillgraten', 46.8078, 12.3721, 'Villgratental', 'tyrol', 'osttirol'],
    ['Außervillgraten', 46.7865, 12.4291, 'Villgratental', 'tyrol', 'osttirol'],
    ['Kartitsch', 46.7254, 12.4975, 'Tiroler Gailtal', 'tyrol', 'osttirol'],
    ['Obertilliach', 46.7100, 12.6147, 'Tiroler Gailtal', 'tyrol', 'osttirol'],
    ['St. Jakob in Defereggen', 46.9178, 12.3313, 'Defereggental', 'tyrol', 'osttirol'],
    ['Staller Sattel / Obersee', 46.8960, 12.2090, 'Defereggental', 'tyrol', 'osttirol'],
    ['St. Veit in Defereggen', 46.9248, 12.4236, 'Defereggental', 'tyrol', 'osttirol'],
    ['Hopfgarten in Defereggen', 46.9218, 12.5209, 'Defereggental', 'tyrol', 'osttirol'],
    ['Matrei in Osttirol', 47.0011, 12.5387, 'Matrei – Tauerntal', 'tyrol', 'osttirol'],
    ['Virgen', 46.9995, 12.4305, 'Virgental', 'tyrol', 'osttirol'],
    ['Prägraten am Großvenediger', 47.0168, 12.3786, 'Virgental', 'tyrol', 'osttirol'],
    ['Kals am Großglockner', 47.0024, 12.6458, 'Kals am Großglockner', 'tyrol', 'osttirol'],
    ['Maria Luggau / Lesachtal', 46.7056, 12.7348, 'Lesachtal', 'tyrol', 'hermagor'],
    ['Liesing / Lesachtal', 46.6923, 12.8180, 'Lesachtal', 'tyrol', 'hermagor'],
    ['Kötschach-Mauthen', 46.6617, 12.9712, 'Gailtal', 'tyrol', 'hermagor'],
    ['Sonnenalpe Nassfeld', 46.5639, 13.2745, 'Gailtal – Nassfeld', 'tyrol', 'hermagor'],
    ['Hermagor', 46.6268, 13.3702, 'Gailtal', 'tyrol', 'hermagor'],
    ['Techendorf / Weissensee', 46.7140, 13.2950, 'Weissensee', 'tyrol', 'spittal'],
    ['Neusach / Weissensee', 46.7085, 13.3480, 'Weissensee', 'tyrol', 'spittal'],
    ['Villach – Warmbad', 46.5887, 13.8282, 'Villach – Warmbad', 'tyrol', 'villach'],
    ['Heiligengeist / Villacher Alpe', 46.6152, 13.7477, 'Villacher Alpe – Dobratsch', 'tyrol', 'villach'],
    ['Faak am See', 46.5662, 13.9081, 'Faaker See', 'tyrol', 'villach-land'],
    ['Sommereggerhütte / Tschiernock', 46.8539, 13.5652, 'Millstätter See – Tschiernock', 'tyrol', 'spittal'],
    ['Seeboden am Millstätter See', 46.8190, 13.5186, 'Millstätter See', 'tyrol', 'spittal'],
    ['Heiligenblut am Großglockner', 47.0397, 12.8424, 'Mölltal – Heiligenblut', 'tyrol', 'spittal'],
    ['Berg im Drautal', 46.7491, 13.1458, 'Drautal – Berg', 'tyrol', 'spittal'],
    ['Vorderthiersee', 47.5935, 12.1210, 'Kufsteinerland – Thiersee', 'tyrol', 'kufstein'],
    ['Obernberg am Brenner', 47.0136, 11.4207, 'Wipptal – Obernbergtal', 'tyrol', 'innsbruck-land'],
    ['Leutasch', 47.3713, 11.1386, 'Seefeld plateau – Leutasch', 'tyrol', 'innsbruck-land'],
    ['Kramsach', 47.4597, 11.8884, 'Alpbachtal – Kramsach lakes', 'tyrol', 'kufstein'],
    ['Scharnitz', 47.3880, 11.2640, 'Seefeld plateau – Scharnitz', 'tyrol', 'innsbruck-land'],
    ['Seefeld in Tirol', 47.3297, 11.1878, 'Seefeld plateau – Seefeld', 'tyrol', 'innsbruck-land'],
    ['Mösern', 47.3113, 11.1466, 'Seefeld plateau – Mösern', 'tyrol', 'innsbruck-land'],
    ['Reith bei Seefeld', 47.3010, 11.2010, 'Seefeld plateau – Reith', 'tyrol', 'innsbruck-land'],
    ['Baumkirchen', 47.3017, 11.5650, 'Hall-Wattens – Baumkirchen', 'tyrol', 'innsbruck-land'],
    ['Alpbach', 47.3986, 11.9435, 'Alpbachtal – Alpbach', 'tyrol', 'kufstein'],
    ['Rattenberg', 47.4394, 11.8976, 'Alpbachtal – Rattenberg', 'tyrol', 'kufstein'],
    ['Khünburg', 46.6312, 13.4080, 'Gailtal – Khünburg', 'tyrol', 'hermagor'],
    // Ötztal (queue row 14, owner "Yes, queue Ötztal", 8 Dec 2026): village
    // centres from the OSM place nodes.
    ['Sölden', 46.9686, 11.0076, 'Ötztal – Sölden', 'tyrol', 'imst'],
    ['Obergurgl', 46.8705, 11.0272, 'Ötztal – Obergurgl', 'tyrol', 'imst'],
    // Katschberghöhe straddles the Carinthia–Salzburg border; the pass village is
    // in Rennweg am Katschberg (Carinthia), the slopes north of it in the Lungau.
    ['Katschberghöhe', 47.0581, 13.6144, 'Katschberg', 'tyrol', 'spittal'],

    // ---- Bavarian Alps (Germany) ----
    // In scope from 4 Dec 2026 (owner: "Yes, Bavarian Alps"). The places of the
    // first four pools: the Tegernsee and Schliersee valleys, the Ammergau Alps,
    // the Zugspitz Region and Aschau im Chiemgau. Village centres are the OSM
    // place nodes, or the commune's admin centre where it has one (Nominatim and
    // Photon, 4 Dec 2026). Mittenwald stays nearer than Scharnitz to the walks
    // on its own side of the border, and Leutasch and Scharnitz stay in Tyrol.
    ['Tegernsee', 47.7099, 11.7543, 'Tegernseer Tal', 'bavaria', 'miesbach'],
    ['Rottach-Egern', 47.6910, 11.7707, 'Tegernseer Tal', 'bavaria', 'miesbach'],
    ['Bad Wiessee', 47.7128, 11.7255, 'Tegernseer Tal', 'bavaria', 'miesbach'],
    ['Gmund am Tegernsee', 47.7508, 11.7390, 'Tegernseer Tal', 'bavaria', 'miesbach'],
    ['Kreuth', 47.6445, 11.7449, 'Tegernseer Tal', 'bavaria', 'miesbach'],
    ['Schliersee', 47.7346, 11.8620, 'Schliersee – Spitzingsee', 'bavaria', 'miesbach'],
    ['Neuhaus (Schliersee)', 47.7031, 11.8775, 'Schliersee – Spitzingsee', 'bavaria', 'miesbach'],
    ['Spitzingsee (Schliersee)', 47.6612, 11.8874, 'Schliersee – Spitzingsee', 'bavaria', 'miesbach'],
    ['Hausham', 47.7507, 11.8394, 'Schliersee – Spitzingsee', 'bavaria', 'miesbach'],
    ['Fischbachau', 47.7196, 11.9518, 'Leitzachtal – Bayrischzell', 'bavaria', 'miesbach'],
    ['Bayrischzell', 47.6737, 12.0149, 'Leitzachtal – Bayrischzell', 'bavaria', 'miesbach'],
    ['Oberammergau', 47.5973, 11.0641, 'Ammergau', 'bavaria', 'garmisch-partenkirchen'],
    ['Unterammergau', 47.6155, 11.0274, 'Ammergau', 'bavaria', 'garmisch-partenkirchen'],
    ['Bad Kohlgrub', 47.6659, 11.0519, 'Ammergau', 'bavaria', 'garmisch-partenkirchen'],
    ['Ettal', 47.5687, 11.0936, 'Graswangtal – Ettal', 'bavaria', 'garmisch-partenkirchen'],
    ['Graswang (Ettal)', 47.5723, 11.0263, 'Graswangtal – Ettal', 'bavaria', 'garmisch-partenkirchen'],
    ['Linderhof (Ettal)', 47.5716, 10.9608, 'Graswangtal – Ettal', 'bavaria', 'garmisch-partenkirchen'],
    ['Garmisch-Partenkirchen', 47.4924, 11.0963, 'Werdenfelser Land', 'bavaria', 'garmisch-partenkirchen'],
    ['Grainau', 47.4753, 11.0259, 'Werdenfelser Land', 'bavaria', 'garmisch-partenkirchen'],
    ['Farchant', 47.5307, 11.1128, 'Werdenfelser Land', 'bavaria', 'garmisch-partenkirchen'],
    ['Oberau', 47.5601, 11.1357, 'Werdenfelser Land', 'bavaria', 'garmisch-partenkirchen'],
    ['Eschenlohe', 47.5984, 11.1855, 'Werdenfelser Land', 'bavaria', 'garmisch-partenkirchen'],
    ['Mittenwald', 47.4418, 11.2614, 'Alpenwelt Karwendel', 'bavaria', 'garmisch-partenkirchen'],
    ['Krün', 47.5062, 11.2787, 'Alpenwelt Karwendel', 'bavaria', 'garmisch-partenkirchen'],
    ['Wallgau', 47.5215, 11.2819, 'Alpenwelt Karwendel', 'bavaria', 'garmisch-partenkirchen'],
    ['Aschau im Chiemgau', 47.7765, 12.3234, 'Priental – Aschau', 'bavaria', 'rosenheim'],
    ['Sachrang (Aschau im Chiemgau)', 47.6911, 12.2631, 'Priental – Aschau', 'bavaria', 'rosenheim'],
    // ---- Switzerland ----
    // Graubünden: the Engadin, Val Poschiavo and Val Bregaglia lie beside
    // Livigno and Valchiavenna, so these are village centres, not commune
    // centroids (a commune centroid can sit in the next valley).
    ['St. Moritz', 46.4983, 9.8390, 'Upper Engadin', 'switzerland', 'graubuenden'],
    ['Celerina', 46.5120, 9.8590, 'Upper Engadin', 'switzerland', 'graubuenden'],
    ['Pontresina', 46.4906, 9.9010, 'Upper Engadin', 'switzerland', 'graubuenden'],
    ['Samedan', 46.5340, 9.8720, 'Upper Engadin', 'switzerland', 'graubuenden'],
    ['Silvaplana', 46.4590, 9.7950, 'Upper Engadin', 'switzerland', 'graubuenden'],
    ['Sils / Segl Maria', 46.4290, 9.7640, 'Upper Engadin', 'switzerland', 'graubuenden'],
    ['Maloja', 46.4040, 9.6950, 'Upper Engadin', 'switzerland', 'graubuenden'],
    ['Zuoz', 46.6020, 9.9590, 'Upper Engadin', 'switzerland', 'graubuenden'],
    ['S-chanf', 46.6120, 9.9870, 'Upper Engadin', 'switzerland', 'graubuenden'],
    ['Ospizio Bernina', 46.4100, 10.0220, 'Upper Engadin', 'switzerland', 'graubuenden'],
    ['Zernez', 46.6980, 10.0930, 'Lower Engadin – Val Müstair', 'switzerland', 'graubuenden'],
    ['Guarda', 46.7750, 10.1510, 'Lower Engadin – Val Müstair', 'switzerland', 'graubuenden'],
    ['Ftan', 46.7950, 10.2490, 'Lower Engadin – Val Müstair', 'switzerland', 'graubuenden'],
    ['Scuol', 46.7960, 10.2980, 'Lower Engadin – Val Müstair', 'switzerland', 'graubuenden'],
    ['Sent', 46.8160, 10.3380, 'Lower Engadin – Val Müstair', 'switzerland', 'graubuenden'],
    ['S-charl', 46.7130, 10.3370, 'Lower Engadin – Val Müstair', 'switzerland', 'graubuenden'],
    ['Santa Maria Val Müstair', 46.6010, 10.4240, 'Lower Engadin – Val Müstair', 'switzerland', 'graubuenden'],
    ['Müstair', 46.6300, 10.4470, 'Lower Engadin – Val Müstair', 'switzerland', 'graubuenden'],
    ['Poschiavo', 46.3240, 10.0590, 'Val Poschiavo', 'switzerland', 'graubuenden'],
    ['Le Prese', 46.2970, 10.0790, 'Val Poschiavo', 'switzerland', 'graubuenden'],
    ['Brusio', 46.2590, 10.1240, 'Val Poschiavo', 'switzerland', 'graubuenden'],
    ['Vicosoprano', 46.3530, 9.6270, 'Val Bregaglia', 'switzerland', 'graubuenden'],
    ['Stampa', 46.3440, 9.5900, 'Val Bregaglia', 'switzerland', 'graubuenden'],
    ['Soglio', 46.3420, 9.5380, 'Val Bregaglia', 'switzerland', 'graubuenden'],
    ['Davos', 46.7918, 9.8210, 'Davos – Klosters', 'switzerland', 'graubuenden'],
    ['Klosters', 46.8829, 9.8751, 'Davos – Klosters', 'switzerland', 'graubuenden'],
    ['Arosa', 46.7790, 9.6790, 'Arosa – Lenzerheide', 'switzerland', 'graubuenden'],
    ['Lenzerheide', 46.7280, 9.5580, 'Arosa – Lenzerheide', 'switzerland', 'graubuenden'],
    ['Bergün', 46.6300, 9.7470, 'Albula – Surses', 'switzerland', 'graubuenden'],
    ['Savognin', 46.5960, 9.5960, 'Albula – Surses', 'switzerland', 'graubuenden'],
    ['Flims', 46.8350, 9.2840, 'Flims – Laax', 'switzerland', 'graubuenden'],
    ['Laax', 46.8070, 9.2580, 'Flims – Laax', 'switzerland', 'graubuenden'],
    ['Disentis', 46.7030, 8.8520, 'Surselva', 'switzerland', 'graubuenden'],
    ['Breil/Brigels', 46.7690, 9.0640, 'Surselva', 'switzerland', 'graubuenden'],
    ['Trun', 46.7420, 8.9880, 'Surselva', 'switzerland', 'graubuenden'],
    ['Rueun', 46.7770, 9.1460, 'Surselva', 'switzerland', 'graubuenden'],
    ['Surcuolm', 46.7570, 9.1480, 'Surselva', 'switzerland', 'graubuenden'],
    ['Obersaxen Meierhof', 46.7480, 9.1020, 'Surselva', 'switzerland', 'graubuenden'],
    ['Vella (Val Lumnezia)', 46.7170, 9.1720, 'Surselva', 'switzerland', 'graubuenden'],
    ['Valendas', 46.7880, 9.2830, 'Surselva', 'switzerland', 'graubuenden'],
    ['Splügen', 46.5510, 9.3220, 'Rheinwald – Splügen', 'switzerland', 'graubuenden'],
    ['Tschappina', 46.6900, 9.3650, 'Heinzenberg – Glaspass', 'switzerland', 'graubuenden'],
    ['Mesocco', 46.3930, 9.2330, 'Mesolcina', 'switzerland', 'graubuenden'],
    // Ticino
    ['Fusio', 46.4450, 8.6620, 'Valle Maggia', 'switzerland', 'ticino'],
    // Val Bavona runs north-west from Bignasco towards the Ossola (Piedmont),
    // so its hamlets need their own rows.
    ['Foroglio', 46.3735, 8.5481, 'Valle Maggia', 'switzerland', 'ticino'],
    ['San Carlo (Val Bavona)', 46.4040, 8.5130, 'Valle Maggia', 'switzerland', 'ticino'],
    ['Cavergno', 46.3460, 8.6040, 'Valle Maggia', 'switzerland', 'ticino'],
    ['Bignasco', 46.3380, 8.6080, 'Valle Maggia', 'switzerland', 'ticino'],
    ['Schwanden (Sigriswil)', 46.7400, 7.7290, 'Lake Thun – Interlaken', 'switzerland', 'bern'],
    ['Axalp', 46.7190, 8.0380, 'Lake Brienz – Axalp', 'switzerland', 'bern'],
    ['Avegno', 46.2040, 8.7460, 'Valle Maggia', 'switzerland', 'ticino'],
    ['Ponte Brolla', 46.1880, 8.7530, 'Valle Maggia', 'switzerland', 'ticino'],
    ['Cevio', 46.3170, 8.6020, 'Valle Maggia', 'switzerland', 'ticino'],
    ['Bosco Gurin', 46.3170, 8.4910, 'Valle Maggia', 'switzerland', 'ticino'],
    ['Maggia', 46.2470, 8.7070, 'Valle Maggia', 'switzerland', 'ticino'],
    ['Sonogno', 46.3500, 8.7870, 'Valle Verzasca', 'switzerland', 'ticino'],
    ['Brione Verzasca', 46.2960, 8.7910, 'Valle Verzasca', 'switzerland', 'ticino'],
    ['Lavertezzo', 46.2590, 8.8380, 'Valle Verzasca', 'switzerland', 'ticino'],
    ['Locarno', 46.1690, 8.7950, 'Locarno – Lake Maggiore', 'switzerland', 'ticino'],
    ['Ascona', 46.1570, 8.7710, 'Locarno – Lake Maggiore', 'switzerland', 'ticino'],
    ['Arcegno', 46.1626, 8.7429, 'Locarno – Lake Maggiore', 'switzerland', 'ticino'],
    ['Intragna', 46.1770, 8.7000, 'Centovalli – Onsernone', 'switzerland', 'ticino'],
    ['Bellinzona', 46.1950, 9.0230, 'Bellinzona', 'switzerland', 'ticino'],
    ['Airolo', 46.5280, 8.6100, 'Leventina', 'switzerland', 'ticino'],
    ['Faido', 46.4770, 8.7990, 'Leventina', 'switzerland', 'ticino'],
    ['Olivone', 46.5300, 8.9430, 'Valle di Blenio', 'switzerland', 'ticino'],
    ['Lugano', 46.0040, 8.9510, 'Lugano', 'switzerland', 'ticino'],
    ['Mendrisio', 45.8700, 8.9810, 'Mendrisiotto', 'switzerland', 'ticino'],
    ['Miège', 46.3110, 7.5470, 'Sierre – Noble-Contrée', 'switzerland', 'valais'],
    ['Venthône', 46.3070, 7.5300, 'Sierre – Noble-Contrée', 'switzerland', 'valais'],
    ['Saint-Luc', 46.2205, 7.5975, 'Val d’Anniviers', 'switzerland', 'valais'],
    ['Chandolin', 46.2522, 7.5973, 'Val d’Anniviers', 'switzerland', 'valais'],
    ['Grimentz', 46.1805, 7.5763, 'Val d’Anniviers', 'switzerland', 'valais'],
    // Bern (Bernese Oberland): village centres, so each walk lands in its own valley.
    ['Interlaken', 46.6863, 7.8632, 'Lake Thun – Interlaken', 'switzerland', 'bern'],
    ['Leissigen', 46.6550, 7.7749, 'Lake Thun – Interlaken', 'switzerland', 'bern'],
    ['Spiez', 46.6880, 7.6800, 'Lake Thun – Interlaken', 'switzerland', 'bern'],
    ['Sigriswil', 46.7170, 7.7110, 'Lake Thun – Interlaken', 'switzerland', 'bern'],
    ['Sierre', 46.2920, 7.5350, 'Sierre – Pfyn-Finges', 'switzerland', 'valais'],
    ['Salgesch', 46.3110, 7.5710, 'Sierre – Pfyn-Finges', 'switzerland', 'valais'],
    ['Iseltwald', 46.7115, 7.9640, 'Lake Thun – Interlaken', 'switzerland', 'bern'],
    ['Wimmis', 46.6757, 7.6358, 'Simmental – Diemtigtal', 'switzerland', 'bern'],
    ['Oey (Diemtigtal)', 46.6593, 7.5763, 'Simmental – Diemtigtal', 'switzerland', 'bern'],
    ['Zweisimmen', 46.5536, 7.3745, 'Saanenland – Upper Simmental', 'switzerland', 'bern'],
    ['Gstaad', 46.4750, 7.2860, 'Saanenland – Upper Simmental', 'switzerland', 'bern'],
    ['Gsteig b. Gstaad', 46.3853, 7.2674, 'Saanenland – Upper Simmental', 'switzerland', 'bern'],
    ['Frutigen', 46.5880, 7.6480, 'Adelboden – Frutigen', 'switzerland', 'bern'],
    ['Adelboden', 46.4925, 7.5595, 'Adelboden – Frutigen', 'switzerland', 'bern'],
    ['Bergläger (Adelboden)', 46.4688, 7.5332, 'Adelboden – Frutigen', 'switzerland', 'bern'],
    ['Kandersteg', 46.4947, 7.6745, 'Kandersteg – Gasterntal', 'switzerland', 'bern'],
    ['Selden (Gasterntal)', 46.4451, 7.7249, 'Kandersteg – Gasterntal', 'switzerland', 'bern'],
    ['Cully', 46.4888, 6.7298, 'Lavaux', 'switzerland', 'vaud'],
    ['Epesses', 46.4911, 6.7484, 'Lavaux', 'switzerland', 'vaud'],
    ['Rivaz', 46.4767, 6.7787, 'Lavaux', 'switzerland', 'vaud'],
    ['Wangs', 47.0314, 9.4311, 'Heidiland – Sarganserland', 'switzerland', 'st-gallen'],
    ['Sargans', 47.0489, 9.4394, 'Heidiland – Sarganserland', 'switzerland', 'st-gallen'],
    ['Morgins', 46.2373, 6.8568, 'Val d\'Illiez – Dents du Midi', 'switzerland', 'valais'],
    ['Champoussin', 46.2050, 6.8640, 'Val d\'Illiez – Dents du Midi', 'switzerland', 'valais'],
    ['Val-d\'Illiez', 46.2030, 6.8900, 'Val d\'Illiez – Dents du Midi', 'switzerland', 'valais'],
    ['Champéry', 46.1776, 6.8700, 'Val d\'Illiez – Dents du Midi', 'switzerland', 'valais'],

    // ---- Valle d'Aosta ----
    // Courmayeur and Chamonix are 15 km apart through the Mont Blanc tunnel,
    // so both sides need listing or a walk above Courmayeur is called Savoy.
    ['Courmayeur', 45.7967, 6.9690, 'Courmayeur – Mont Blanc', 'aosta', 'aosta'],
    ['La Thuile', 45.7139, 6.9500, 'Courmayeur – Mont Blanc', 'aosta', 'aosta'],
    ['Morgex / La Salle', 45.7570, 7.0380, 'Courmayeur – Mont Blanc', 'aosta', 'aosta'],
    ['Aosta', 45.7372, 7.3206, 'Aosta – Plaine', 'aosta', 'aosta'],
    ['Cogne', 45.6085, 7.3567, 'Cogne – Gran Paradiso', 'aosta', 'aosta'],
    ['Valsavarenche', 45.5920, 7.2100, 'Cogne – Gran Paradiso', 'aosta', 'aosta'],
    ['Rhêmes-Notre-Dame', 45.5700, 7.1180, 'Valgrisenche – Rhêmes', 'aosta', 'aosta'],
    ['Valgrisenche', 45.6300, 7.0640, 'Valgrisenche – Rhêmes', 'aosta', 'aosta'],
    ['Valtournenche', 45.8760, 7.6230, 'Valtournenche – Cervinia', 'aosta', 'aosta'],
    ['Breuil-Cervinia', 45.9330, 7.6300, 'Valtournenche – Cervinia', 'aosta', 'aosta'],
    ['Champoluc (Ayas)', 45.8300, 7.7270, 'Ayas – Gressoney', 'aosta', 'aosta'],
    ['Gressoney-Saint-Jean', 45.7760, 7.8260, 'Ayas – Gressoney', 'aosta', 'aosta'],
    ['Gressoney-La-Trinité', 45.8290, 7.8240, 'Ayas – Gressoney', 'aosta', 'aosta'],
    ['Valpelline', 45.8260, 7.3290, 'Valpelline – Ollomont', 'aosta', 'aosta'],
    ['Ollomont', 45.8490, 7.3110, 'Valpelline – Ollomont', 'aosta', 'aosta'],
    ['Bionaz', 45.8740, 7.4240, 'Valpelline – Ollomont', 'aosta', 'aosta'],

    // ---- Piedmont ----
    // The Ossola and the Valsesia run up to the Swiss and Aosta borders, and
    // the Susa and Cuneo valleys to the French one, so each valley head needs
    // its own row or a walk there is named after the town over the ridge.
    ['Domodossola', 46.1150, 8.2920, 'Ossola', 'piedmont', 'verbano-cusio-ossola'],
    ['Varzo / Val Divedro', 46.2070, 8.2520, 'Ossola', 'piedmont', 'verbano-cusio-ossola'],
    ['Baceno / Valle Antigorio', 46.2620, 8.3180, 'Val Formazza – Antigorio', 'piedmont', 'verbano-cusio-ossola'],
    ['Alpe Devero', 46.3080, 8.2560, 'Val Formazza – Antigorio', 'piedmont', 'verbano-cusio-ossola'],
    ['Formazza', 46.3760, 8.4260, 'Val Formazza – Antigorio', 'piedmont', 'verbano-cusio-ossola'],
    ['Santa Maria Maggiore', 46.1340, 8.4610, 'Valle Vigezzo', 'piedmont', 'verbano-cusio-ossola'],
    // Lake Mergozzo and the hills above Lake Orta (Distretto Turistico dei Laghi
    // walks, 2 Dec 2026; village centres from OSM).
    ['Mergozzo', 45.9617, 8.4434, 'Lago di Mergozzo – Lake Maggiore', 'piedmont', 'verbano-cusio-ossola'],
    ['Ameno', 45.7889, 8.4395, 'Lago d\'Orta', 'piedmont', 'novara'],
    ['Re / Valle Vigezzo', 46.1280, 8.5480, 'Valle Vigezzo', 'piedmont', 'verbano-cusio-ossola'],
    ['Macugnaga', 45.9690, 7.9660, 'Macugnaga – Valle Anzasca', 'piedmont', 'verbano-cusio-ossola'],
    ['Bannio Anzino', 46.0020, 8.1520, 'Macugnaga – Valle Anzasca', 'piedmont', 'verbano-cusio-ossola'],
    ['Alagna Valsesia', 45.8540, 7.9380, 'Valsesia', 'piedmont', 'vercelli'],
    ['Rima / Carcoforo', 45.8950, 8.0300, 'Valsesia', 'piedmont', 'vercelli'],
    ['Rimella', 45.9090, 8.1830, 'Valsesia', 'piedmont', 'vercelli'],
    ['Cervatto / Fobello', 45.8830, 8.1620, 'Valsesia', 'piedmont', 'vercelli'],
    ['Campello Monti', 45.9356, 8.2367, 'Valle Strona', 'piedmont', 'verbano-cusio-ossola'],
    ['Varallo', 45.8180, 8.2570, 'Valsesia', 'piedmont', 'vercelli'],
    ['Oropa', 45.6286, 7.9790, 'Biella valleys', 'piedmont', 'biella'],
    ['Piedicavallo / Valle Cervo', 45.6910, 7.9580, 'Biella valleys', 'piedmont', 'biella'],
    ['Bielmonte', 45.6630, 8.1260, 'Biella valleys', 'piedmont', 'biella'],
    ['Ceresole Reale', 45.4320, 7.2370, 'Canavese – Gran Paradiso', 'piedmont', 'torino'],
    ['Noasca', 45.4540, 7.3160, 'Canavese – Gran Paradiso', 'piedmont', 'torino'],
    ['Locana', 45.4160, 7.4590, 'Canavese – Gran Paradiso', 'piedmont', 'torino'],
    ['Ronco Canavese / Valle Soana', 45.5000, 7.5460, 'Canavese – Gran Paradiso', 'piedmont', 'torino'],
    ['Traversella / Valchiusella', 45.5090, 7.7500, 'Canavese – Gran Paradiso', 'piedmont', 'torino'],
    ['Balme / Val d\'Ala', 45.3020, 7.2190, 'Valli di Lanzo', 'piedmont', 'torino'],
    ['Usseglio', 45.2330, 7.2180, 'Valli di Lanzo', 'piedmont', 'torino'],
    ['Groscavallo / Val Grande', 45.3680, 7.2600, 'Valli di Lanzo', 'piedmont', 'torino'],
    ['Lanzo Torinese', 45.2740, 7.4810, 'Valli di Lanzo', 'piedmont', 'torino'],
    ['Bardonecchia', 45.0780, 6.7040, 'Val di Susa', 'piedmont', 'torino'],
    ['Sauze d\'Oulx', 45.0270, 6.8590, 'Val di Susa', 'piedmont', 'torino'],
    ['Cesana / Claviere', 44.9540, 6.7520, 'Val di Susa', 'piedmont', 'torino'],
    ['Susa', 45.1370, 7.0500, 'Val di Susa', 'piedmont', 'torino'],
    ['Sant\'Ambrogio di Torino / Sacra di San Michele', 45.0975, 7.3600, 'Val di Susa', 'piedmont', 'torino'],
    ['San Mauro Torinese / Superga', 45.1021, 7.7648, 'Turin hills', 'piedmont', 'torino'],
    ['Pragelato', 45.0145, 6.9415, 'Val Chisone – Pellice', 'piedmont', 'torino'],
    ['Fenestrelle', 45.0360, 7.0500, 'Val Chisone – Pellice', 'piedmont', 'torino'],
    ['Bobbio Pellice', 44.8080, 7.1170, 'Val Chisone – Pellice', 'piedmont', 'torino'],
    ['Crissolo / Monviso', 44.6990, 7.1550, 'Valle Po – Varaita', 'piedmont', 'cuneo'],
    ['Pontechianale', 44.6210, 7.0310, 'Valle Po – Varaita', 'piedmont', 'cuneo'],
    ['Sampeyre', 44.5780, 7.1880, 'Valle Po – Varaita', 'piedmont', 'cuneo'],
    ['Acceglio', 44.4760, 6.9910, 'Valle Maira', 'piedmont', 'cuneo'],
    ['Elva', 44.5390, 7.0900, 'Valle Maira', 'piedmont', 'cuneo'],
    ['Dronero', 44.4660, 7.3640, 'Valle Maira', 'piedmont', 'cuneo'],
    ['Argentera', 44.3960, 6.9370, 'Valle Stura', 'piedmont', 'cuneo'],
    ['Vinadio', 44.3070, 7.1760, 'Valle Stura', 'piedmont', 'cuneo'],
    ['Terme di Valdieri', 44.2080, 7.2700, 'Valle Gesso – Marittime', 'piedmont', 'cuneo'],
    ['Valdieri', 44.2780, 7.3910, 'Valle Gesso – Marittime', 'piedmont', 'cuneo'],
    ['Entracque', 44.2400, 7.3980, 'Valle Gesso – Marittime', 'piedmont', 'cuneo'],
    // Valle Vermenagna (Limone, Vernante, Roccavione) and Valle Pesio, east of
    // the Gesso; Garessio in the Val Tanaro (Monte Galero).
    ['Limone Piemonte', 44.2010, 7.5770, 'Valle Vermenagna', 'piedmont', 'cuneo'],
    ['Vernante', 44.2450, 7.5340, 'Valle Vermenagna', 'piedmont', 'cuneo'],
    ['Roccavione', 44.3140, 7.4830, 'Valle Vermenagna', 'piedmont', 'cuneo'],
    ['Chiusa di Pesio', 44.3230, 7.6730, 'Valle Pesio', 'piedmont', 'cuneo'],
    ['Certosa di Pesio', 44.2730, 7.6750, 'Valle Pesio', 'piedmont', 'cuneo'],
    ['Garessio', 44.2040, 8.0150, 'Val Tanaro', 'piedmont', 'cuneo'],
    ['Santo Stefano Roero', 44.7901, 7.9388, 'Roero', 'piedmont', 'cuneo'],
    // Veneto outside the Belluno Dolomites: the Vicenza prealps (Pasubio,
    // Piccole Dolomiti, Val Leogra, Val Posina, Novegno). Belluno stays in the
    // Dolomites region.
    ['Recoaro Terme', 45.7050, 11.2240, 'Piccole Dolomiti – Recoaro', 'veneto', 'vicenza'],
    ['Campogrosso', 45.7280, 11.1730, 'Piccole Dolomiti – Recoaro', 'veneto', 'vicenza'],
    ['Valdagno', 45.6480, 11.3010, 'Piccole Dolomiti – Recoaro', 'veneto', 'vicenza'],
    ['Valli del Pasubio', 45.7400, 11.2600, 'Pasubio – Val Leogra', 'veneto', 'vicenza'],
    ['Sant\'Antonio / Pian delle Fugazze', 45.7570, 11.2160, 'Pasubio – Val Leogra', 'veneto', 'vicenza'],
    ['Staro', 45.7250, 11.2230, 'Pasubio – Val Leogra', 'veneto', 'vicenza'],
    ['Torrebelvicino', 45.7150, 11.3100, 'Pasubio – Val Leogra', 'veneto', 'vicenza'],
    ['Schio', 45.7130, 11.3570, 'Pasubio – Val Leogra', 'veneto', 'vicenza'],
    ['Posina', 45.7900, 11.2610, 'Val Posina – Novegno', 'veneto', 'vicenza'],
    ['Laghi', 45.8240, 11.2720, 'Val Posina – Novegno', 'veneto', 'vicenza'],
    ['Monte Novegno', 45.7700, 11.3150, 'Val Posina – Novegno', 'veneto', 'vicenza'],
    ['Crespadoro / La Piatta', 45.6730, 11.1650, 'Piccole Dolomiti – Valle del Chiampo', 'veneto', 'vicenza'],
    // Lake Garda, Verona shore: Monte Baldo and its foothills. Without it Malcesine fell
    // across the lake to Tignale (Lombardy).
    ['Malcesine', 45.7640, 10.8090, 'Lake Garda – Monte Baldo', 'veneto', 'verona'],
    // Liguria: the Beigua park above the Riviera di Ponente (Varazze to
    // Arenzano) and the Valle Stura and Orba villages behind it.
    ['Varazze', 44.3600, 8.5770, 'Beigua – Riviera', 'liguria', 'savona'],
    ['Cogoleto', 44.3890, 8.6460, 'Beigua – Riviera', 'liguria', 'genova'],
    ['Arenzano', 44.4030, 8.6820, 'Beigua – Riviera', 'liguria', 'genova'],
    ['Sassello', 44.4810, 8.4930, 'Beigua – Sassello and Urbe', 'liguria', 'savona'],
    ['Piampaludo', 44.4680, 8.5800, 'Beigua – Sassello and Urbe', 'liguria', 'savona'],
    ['Vara Inferiore (Urbe)', 44.4660, 8.6080, 'Beigua – Sassello and Urbe', 'liguria', 'savona'],
    ['Masone', 44.5020, 8.7160, 'Beigua – Valle Stura and Orba', 'liguria', 'genova'],
    ['Campo Ligure', 44.5360, 8.7000, 'Beigua – Valle Stura and Orba', 'liguria', 'genova'],
    ['Rossiglione', 44.5630, 8.6690, 'Beigua – Valle Stura and Orba', 'liguria', 'genova'],
    ['Tiglieto', 44.5230, 8.6190, 'Beigua – Valle Stura and Orba', 'liguria', 'genova'],
    // The Alta Via dei Monti Liguri above Valle Arroscia (Imperia), at the
    // Colle di Nava pass to the Alta Val Tanaro.
    ['Colle di Nava', 44.0850, 7.8730, 'Alta Via – Valle Arroscia', 'liguria', 'imperia'],
    ['Pornassio', 44.0700, 7.8700, 'Alta Via – Valle Arroscia', 'liguria', 'imperia'],
    ['Armo', 44.0870, 7.9140, 'Alta Via – Valle Arroscia', 'liguria', 'imperia'],
    ['Pieve di Teco', 44.0480, 7.9160, 'Alta Via – Valle Arroscia', 'liguria', 'imperia'],
    // The hills above Genoa: the Righi, at the top of the Zecca–Righi funicular,
    // above Val Bisagno.
    ['Genova – Righi', 44.4340, 8.9330, 'Genova hills – Val Bisagno', 'liguria', 'genova'],
    // The Portofino promontory: Portofino Vetta above Camogli and the village
    // of Portofino (Nominatim, 1 Dec 2026).
    ['Portofino Vetta', 44.3356, 9.1707, 'Portofino promontory', 'liguria', 'genova'],
    ['Portofino', 44.3036, 9.2096, 'Portofino promontory', 'liguria', 'genova'],
    ['Manarola (Riomaggiore)', 44.1068, 9.7285, 'Cinque Terre', 'liguria', 'la-spezia'],
    ['Colle del Telegrafo', 44.0930, 9.7667, 'Cinque Terre', 'liguria', 'la-spezia'],
    // Liguria batch 5 (be active LIGURIA and Finale Outdoor Region, 1 Dec 2026):
    // the walks' published starts.
    ['Montenero (Riomaggiore)', 44.0945, 9.7502, 'Cinque Terre', 'liguria', 'la-spezia'],
    ['Biassa (La Spezia)', 44.0954, 9.7753, 'Cinque Terre – Tramonti', 'liguria', 'la-spezia'],
    ['Sestri Levante', 44.2703, 9.3952, 'Tigullio', 'liguria', 'genova'],
    ['Colle di Velva', 44.2840, 9.5578, 'Val Petronio – Val di Vara', 'liguria', 'genova'],
    ['Casa del Romano (Antola)', 44.5911, 9.2038, 'Antola – Val Trebbia', 'liguria', 'genova'],
    ['Varigotti (Finale Ligure)', 44.1822, 8.4000, 'Finalese', 'liguria', 'savona'],
    // The Monferrato Astigiano: the village of Rocchetta Tanaro, beside its
    // natural park (Nominatim, 2 Dec 2026).
    ['Rocchetta Tanaro', 44.8587, 8.3457, 'Monferrato Astigiano', 'piedmont', 'asti'],
    // The Piedmont side of the Ligurian Apennines: Volpara at the head of Val
    // Borbera, below Monte Giarolo (Albera Ligure, province of Alessandria).
    ['Volpara (Albera Ligure)', 44.7140, 9.1226, 'Val Borbera – Monte Giarolo', 'piedmont', 'alessandria'],
    // The Monferrato wine hills (owner, 1 Dec 2026: in scope), Piedmont batch 10
    // (2 Dec 2026): the walks' published starts.
    ['Treville (Monferrato)', 45.0972, 8.3614, 'Monferrato Casalese', 'piedmont', 'alessandria'],
    ['Alfiano Natta', 45.0496, 8.2063, 'Monferrato Casalese', 'piedmont', 'alessandria'],
    ['Cassinelle', 44.6022, 8.5639, 'Alto Monferrato – Ovadese', 'piedmont', 'alessandria'],
    // The French Alps south of Savoy (#1235): Isère's massifs, the Hautes-Alpes,
    // the Ubaye and the Mercantour valleys. Village centres checked against
    // Nominatim on 4 Nov 2026.
    ['Saint-Pierre-de-Chartreuse', 45.3423, 5.8147, 'Chartreuse', 'frenchalps', 'isere'],
    ['Saint-Laurent-du-Pont', 45.3876, 5.7345, 'Chartreuse', 'frenchalps', 'isere'],
    ['Le Sappey-en-Chartreuse', 45.2599, 5.7772, 'Chartreuse', 'frenchalps', 'isere'],
    ['Grenoble', 45.1876, 5.7358, 'Grenoble – Belledonne', 'frenchalps', 'isere'],
    ['Chamrousse', 45.1108, 5.8748, 'Grenoble – Belledonne', 'frenchalps', 'isere'],
    ['Allevard', 45.3935, 6.0744, 'Grenoble – Belledonne', 'frenchalps', 'isere'],
    ['Theys / Col du Barioz', 45.3015, 5.9957, 'Grenoble – Belledonne', 'frenchalps', 'isere'],
    ['Villard-de-Lans', 45.0706, 5.5513, 'Vercors', 'frenchalps', 'isere'],
    ['Autrans-Méaudre', 45.1760, 5.5442, 'Vercors', 'frenchalps', 'isere'],
    ['Corrençon-en-Vercors', 45.0318, 5.5273, 'Vercors', 'frenchalps', 'isere'],
    ['Gresse-en-Vercors', 44.9011, 5.5662, 'Vercors', 'frenchalps', 'isere'],
    ['Mens / Trièves', 44.8171, 5.7509, 'Trièves – Matheysine', 'frenchalps', 'isere'],
    ['La Mure', 44.9038, 5.7872, 'Trièves – Matheysine', 'frenchalps', 'isere'],
    ['Le Bourg-d\'Oisans', 45.0547, 6.0307, 'Oisans', 'frenchalps', 'isere'],
    ['Alpe d\'Huez', 45.0821, 6.0596, 'Oisans', 'frenchalps', 'isere'],
    ['Les Deux Alpes', 45.0100, 6.1238, 'Oisans', 'frenchalps', 'isere'],
    ['La Bérarde', 44.9327, 6.2921, 'Oisans', 'frenchalps', 'isere'],
    ['Vaujany', 45.1576, 6.0784, 'Oisans', 'frenchalps', 'isere'],
    ['La Chapelle-en-Vercors', 44.9682, 5.4161, 'Vercors', 'frenchalps', 'drome'],
    ['La Grave', 45.0455, 6.3067, 'Briançonnais – Guisane', 'frenchalps', 'hautes-alpes'],
    ['Le Monêtier-les-Bains', 44.9761, 6.5099, 'Briançonnais – Guisane', 'frenchalps', 'hautes-alpes'],
    ['Briançon', 44.8984, 6.6436, 'Briançonnais – Guisane', 'frenchalps', 'hautes-alpes'],
    ['Névache', 45.0190, 6.6041, 'Briançonnais – Guisane', 'frenchalps', 'hautes-alpes'],
    ['Montgenèvre', 44.9312, 6.7218, 'Briançonnais – Guisane', 'frenchalps', 'hautes-alpes'],
    ['Vallouise', 44.8230, 6.3958, 'Vallouise – Écrins', 'frenchalps', 'hautes-alpes'],
    ['Ailefroide', 44.8874, 6.4458, 'Vallouise – Écrins', 'frenchalps', 'hautes-alpes'],
    ['L\'Argentière-la-Bessée', 44.7897, 6.5589, 'Vallouise – Écrins', 'frenchalps', 'hautes-alpes'],
    ['Guillestre', 44.6598, 6.6494, 'Queyras – Guillestrois', 'frenchalps', 'hautes-alpes'],
    ['Ceillac', 44.6683, 6.7780, 'Queyras – Guillestrois', 'frenchalps', 'hautes-alpes'],
    ['Château-Ville-Vieille', 44.7625, 6.8115, 'Queyras – Guillestrois', 'frenchalps', 'hautes-alpes'],
    ['Abriès-Ristolas', 44.8122, 6.9463, 'Queyras – Guillestrois', 'frenchalps', 'hautes-alpes'],
    ['Saint-Véran', 44.7004, 6.8682, 'Queyras – Guillestrois', 'frenchalps', 'hautes-alpes'],
    ['Embrun', 44.5642, 6.4958, 'Embrunais – Serre-Ponçon', 'frenchalps', 'hautes-alpes'],
    ['Savines-le-Lac', 44.5258, 6.4050, 'Embrunais – Serre-Ponçon', 'frenchalps', 'hautes-alpes'],
    // Serre-Ponçon communes of the first Hautes-Alpes batch (Nominatim, 28 Nov 2026).
    ['Le Sauze-du-Lac', 44.4783, 6.3147, 'Embrunais – Serre-Ponçon', 'frenchalps', 'hautes-alpes'],
    ['Crots', 44.5329, 6.4710, 'Embrunais – Serre-Ponçon', 'frenchalps', 'hautes-alpes'],
    ['Crévoux', 44.5302, 6.6289, 'Embrunais – Serre-Ponçon', 'frenchalps', 'hautes-alpes'],
    // Communes of the second Hautes-Alpes batch (Nominatim, 28 Nov 2026); Vallouise-Pelvoux is the village, not the commune centroid.
    ['Rambaud', 44.5455, 6.1330, 'Champsaur – Valgaudemar', 'frenchalps', 'hautes-alpes'],
    ['La Bâtie-Vieille', 44.5541, 6.1621, 'Champsaur – Valgaudemar', 'frenchalps', 'hautes-alpes'],
    ['Vallouise-Pelvoux', 44.8463, 6.4879, 'Vallouise – Écrins', 'frenchalps', 'hautes-alpes'],
    ['Arvieux', 44.7681, 6.7393, 'Queyras – Guillestrois', 'frenchalps', 'hautes-alpes'],
    ['Gap', 44.5612, 6.0821, 'Champsaur – Valgaudemar', 'frenchalps', 'hautes-alpes'],
    ['Saint-Bonnet-en-Champsaur', 44.6827, 6.0746, 'Champsaur – Valgaudemar', 'frenchalps', 'hautes-alpes'],
    ['Orcières', 44.6845, 6.3246, 'Champsaur – Valgaudemar', 'frenchalps', 'hautes-alpes'],
    ['La Chapelle-en-Valgaudemar', 44.8169, 6.1959, 'Champsaur – Valgaudemar', 'frenchalps', 'hautes-alpes'],
    ['Barcelonnette', 44.3862, 6.6514, 'Ubaye – Haut-Verdon', 'frenchalps', 'alpes-de-haute-provence'],
    ['Jausiers', 44.4194, 6.7340, 'Ubaye – Haut-Verdon', 'frenchalps', 'alpes-de-haute-provence'],
    ['Pra-Loup / Uvernet-Fours', 44.3607, 6.6250, 'Ubaye – Haut-Verdon', 'frenchalps', 'alpes-de-haute-provence'],
    ['Larche', 44.4512, 6.8463, 'Ubaye – Haut-Verdon', 'frenchalps', 'alpes-de-haute-provence'],
    ['Allos', 44.2409, 6.6289, 'Ubaye – Haut-Verdon', 'frenchalps', 'alpes-de-haute-provence'],
    ['Saint-Étienne-de-Tinée', 44.2564, 6.9249, 'Tinée', 'frenchalps', 'alpes-maritimes'],
    ['Isola', 44.1861, 7.0520, 'Tinée', 'frenchalps', 'alpes-maritimes'],
    ['Saint-Sauveur-sur-Tinée', 44.0833, 7.1047, 'Tinée', 'frenchalps', 'alpes-maritimes'],
    ['Valberg / Beuil', 44.0945, 6.9900, 'Tinée – Valberg', 'frenchalps', 'alpes-maritimes'],
    ['Saint-Martin-Vésubie', 44.0701, 7.2565, 'Vésubie', 'frenchalps', 'alpes-maritimes'],
    ['Valdeblore / La Colmiane', 44.0707, 7.1719, 'Vésubie', 'frenchalps', 'alpes-maritimes'],
    ['Tende', 44.0889, 7.5934, 'Roya – Bévéra', 'frenchalps', 'alpes-maritimes'],
    ['Casterino', 44.0985, 7.5064, 'Roya – Bévéra', 'frenchalps', 'alpes-maritimes'],
    ['Sospel', 43.8786, 7.4498, 'Roya – Bévéra', 'frenchalps', 'alpes-maritimes'],
    // Provence & Côte d'Azur (region provence, 10 Dec 2026): the communes where the Chemins des Parcs
    // (Luberon, Verdon, Mont-Ventoux, Sainte-Baume, Alpilles, Préalpes d'Azur) and Sport Nature Var walks start;
    // commune centres from geo.api.gouv.fr.
    ['Castellane', 43.8485, 6.4871, 'Gorges du Verdon', 'provence', 'alpes-de-haute-provence'],
    ['La Palud-sur-Verdon', 43.8010, 6.3230, 'Gorges du Verdon', 'provence', 'alpes-de-haute-provence'],
    ['Moustiers-Sainte-Marie', 43.8370, 6.2289, 'Gorges du Verdon', 'provence', 'alpes-de-haute-provence'],
    ['Aiguines', 43.7365, 6.3197, 'Gorges du Verdon', 'provence', 'var'],
    ['Trigance', 43.7365, 6.4380, 'Gorges du Verdon', 'provence', 'var'],
    ['Comps-sur-Artuby', 43.7075, 6.5060, 'Gorges du Verdon', 'provence', 'var'],
    ['La Bastide', 43.7464, 6.6327, 'Gorges du Verdon', 'provence', 'var'],
    ['La Martre', 43.7631, 6.5914, 'Gorges du Verdon', 'provence', 'var'],
    ['Brenon', 43.7691, 6.5365, 'Gorges du Verdon', 'provence', 'var'],
    ['Le Bourguet', 43.7798, 6.5017, 'Gorges du Verdon', 'provence', 'var'],
    ['Châteauvieux', 43.7874, 6.5959, 'Gorges du Verdon', 'provence', 'var'],
    ['Soleilhas', 43.8611, 6.6521, 'Gorges du Verdon', 'provence', 'alpes-de-haute-provence'],
    ['Demandolx', 43.8685, 6.5768, 'Gorges du Verdon', 'provence', 'alpes-de-haute-provence'],
    ['Peyroules', 43.8168, 6.6495, 'Gorges du Verdon', 'provence', 'alpes-de-haute-provence'],
    ['Allons', 43.9769, 6.5929, 'Gorges du Verdon', 'provence', 'alpes-de-haute-provence'],
    ['Saint-André-les-Alpes', 43.9711, 6.5043, 'Gorges du Verdon', 'provence', 'alpes-de-haute-provence'],
    ['Saint-Julien-du-Verdon', 43.9122, 6.5472, 'Gorges du Verdon', 'provence', 'alpes-de-haute-provence'],
    ['Saint-Jurs', 43.8972, 6.1987, 'Gorges du Verdon', 'provence', 'alpes-de-haute-provence'],
    ['Puimoisson', 43.8687, 6.1216, 'Gorges du Verdon', 'provence', 'alpes-de-haute-provence'],
    ['Quinson', 43.7048, 6.0236, 'Lacs du Verdon', 'provence', 'alpes-de-haute-provence'],
    ['Esparron-de-Verdon', 43.7400, 5.9948, 'Lacs du Verdon', 'provence', 'alpes-de-haute-provence'],
    ['Saint-Laurent-du-Verdon', 43.7210, 6.0702, 'Lacs du Verdon', 'provence', 'alpes-de-haute-provence'],
    ['Sainte-Croix-du-Verdon', 43.7620, 6.1502, 'Lacs du Verdon', 'provence', 'alpes-de-haute-provence'],
    ['Montagnac-Montpezat', 43.7631, 6.0944, 'Lacs du Verdon', 'provence', 'alpes-de-haute-provence'],
    ['Allemagne-en-Provence', 43.7921, 6.0257, 'Lacs du Verdon', 'provence', 'alpes-de-haute-provence'],
    ['Valensole', 43.8386, 5.9392, 'Lacs du Verdon', 'provence', 'alpes-de-haute-provence'],
    ['Saint-Martin-de-Brômes', 43.7820, 5.9622, 'Lacs du Verdon', 'provence', 'alpes-de-haute-provence'],
    ['Bauduen', 43.7203, 6.2048, 'Lacs du Verdon', 'provence', 'var'],
    ['Aups', 43.6283, 6.2139, 'Lacs du Verdon', 'provence', 'var'],
    ['Moissac-Bellevue', 43.6487, 6.1666, 'Lacs du Verdon', 'provence', 'var'],
    ['Régusse', 43.6630, 6.1220, 'Lacs du Verdon', 'provence', 'var'],
    ['Tourtour', 43.5940, 6.3098, 'Lacs du Verdon', 'provence', 'var'],
    ['Villecroze', 43.5649, 6.2855, 'Lacs du Verdon', 'provence', 'var'],
    ['Saint-Julien', 43.7045, 5.9143, 'Lacs du Verdon', 'provence', 'var'],
    ['La Verdière', 43.6529, 5.9374, 'Lacs du Verdon', 'provence', 'var'],
    ['Céreste-en-Luberon', 43.8530, 5.5883, 'Luberon', 'provence', 'alpes-de-haute-provence'],
    ['Manosque', 43.8293, 5.7896, 'Luberon', 'provence', 'alpes-de-haute-provence'],
    ['Montfuron', 43.8289, 5.6901, 'Luberon', 'provence', 'alpes-de-haute-provence'],
    ['Oppedette', 43.9304, 5.5906, 'Luberon', 'provence', 'alpes-de-haute-provence'],
    ['Volx', 43.8677, 5.8252, 'Luberon', 'provence', 'alpes-de-haute-provence'],
    ['Ansouis', 43.7338, 5.4682, 'Luberon', 'provence', 'vaucluse'],
    ['Apt', 43.8815, 5.3814, 'Luberon', 'provence', 'vaucluse'],
    ['Auribeau', 43.8275, 5.4444, 'Luberon', 'provence', 'vaucluse'],
    ['Beaumettes', 43.8632, 5.2020, 'Luberon', 'provence', 'vaucluse'],
    ['Beaumont-de-Pertuis', 43.7372, 5.6978, 'Luberon', 'provence', 'vaucluse'],
    ['Bonnieux', 43.8327, 5.3172, 'Luberon', 'provence', 'vaucluse'],
    ['Buoux', 43.8207, 5.3745, 'Luberon', 'provence', 'vaucluse'],
    ['Cabrières-d\'Aigues', 43.7882, 5.4891, 'Luberon', 'provence', 'vaucluse'],
    ['Cadenet', 43.7299, 5.3860, 'Luberon', 'provence', 'vaucluse'],
    ['Caseneuve', 43.8859, 5.4833, 'Luberon', 'provence', 'vaucluse'],
    ['Cavaillon', 43.8485, 5.0333, 'Luberon', 'provence', 'vaucluse'],
    ['Cheval-Blanc', 43.7875, 5.1204, 'Luberon', 'provence', 'vaucluse'],
    ['Cucuron', 43.7801, 5.4401, 'Luberon', 'provence', 'vaucluse'],
    ['Gignac', 43.9283, 5.5260, 'Luberon', 'provence', 'vaucluse'],
    ['Goult', 43.8675, 5.2448, 'Luberon', 'provence', 'vaucluse'],
    ['Grambois', 43.7581, 5.6022, 'Luberon', 'provence', 'vaucluse'],
    ['La Bastidonne', 43.6927, 5.5791, 'Luberon', 'provence', 'vaucluse'],
    ['Lauris', 43.7611, 5.3019, 'Luberon', 'provence', 'vaucluse'],
    ['Lourmarin', 43.7785, 5.3625, 'Luberon', 'provence', 'vaucluse'],
    ['Maubec', 43.8384, 5.1357, 'Luberon', 'provence', 'vaucluse'],
    ['Mérindol', 43.7648, 5.1884, 'Luberon', 'provence', 'vaucluse'],
    ['Oppède', 43.8331, 5.1707, 'Luberon', 'provence', 'vaucluse'],
    ['Puget', 43.7699, 5.2572, 'Luberon', 'provence', 'vaucluse'],
    ['Robion', 43.8429, 5.1066, 'Luberon', 'provence', 'vaucluse'],
    ['Saignon', 43.8680, 5.4405, 'Luberon', 'provence', 'vaucluse'],
    ['Taillades', 43.8312, 5.0965, 'Luberon', 'provence', 'vaucluse'],
    ['Viens', 43.9000, 5.5595, 'Luberon', 'provence', 'vaucluse'],
    ['Forcalquier', 43.9582, 5.7842, 'Montagne de Lure', 'provence', 'alpes-de-haute-provence'],
    ['Limans', 43.9860, 5.7188, 'Montagne de Lure', 'provence', 'alpes-de-haute-provence'],
    ['Lurs', 43.9674, 5.8780, 'Montagne de Lure', 'provence', 'alpes-de-haute-provence'],
    ['Saint-Michel-l\'Observatoire', 43.9135, 5.7276, 'Montagne de Lure', 'provence', 'alpes-de-haute-provence'],
    ['Saint-Étienne-les-Orgues', 44.0648, 5.7798, 'Montagne de Lure', 'provence', 'alpes-de-haute-provence'],
    ['Gordes', 43.9074, 5.2040, 'Monts de Vaucluse', 'provence', 'vaucluse'],
    ['Murs', 43.9650, 5.2432, 'Monts de Vaucluse', 'provence', 'vaucluse'],
    ['Lioux', 43.9782, 5.3122, 'Monts de Vaucluse', 'provence', 'vaucluse'],
    ['Venasque', 43.9866, 5.1684, 'Monts de Vaucluse', 'provence', 'vaucluse'],
    ['Méthamis', 44.0153, 5.2483, 'Monts de Vaucluse', 'provence', 'vaucluse'],
    ['Malemort-du-Comtat', 44.0171, 5.1646, 'Monts de Vaucluse', 'provence', 'vaucluse'],
    ['Saint-Saturnin-lès-Apt', 43.9610, 5.3566, 'Monts de Vaucluse', 'provence', 'vaucluse'],
    ['Villars', 43.9573, 5.4340, 'Monts de Vaucluse', 'provence', 'vaucluse'],
    ['Roussillon', 43.8959, 5.2906, 'Monts de Vaucluse', 'provence', 'vaucluse'],
    ['Gargas', 43.8939, 5.3435, 'Monts de Vaucluse', 'provence', 'vaucluse'],
    ['Rustrel', 43.9315, 5.4759, 'Monts de Vaucluse', 'provence', 'vaucluse'],
    ['Lagnes', 43.9044, 5.1181, 'Monts de Vaucluse', 'provence', 'vaucluse'],
    ['Cabrières-d\'Avignon', 43.9034, 5.1494, 'Monts de Vaucluse', 'provence', 'vaucluse'],
    ['Bédoin', 44.1337, 5.2342, 'Mont Ventoux', 'provence', 'vaucluse'],
    ['Malaucène', 44.1804, 5.1559, 'Mont Ventoux', 'provence', 'vaucluse'],
    ['Flassan', 44.0995, 5.2613, 'Mont Ventoux', 'provence', 'vaucluse'],
    ['Mormoiron', 44.0686, 5.1918, 'Mont Ventoux', 'provence', 'vaucluse'],
    ['Villes-sur-Auzon', 44.0658, 5.2572, 'Mont Ventoux', 'provence', 'vaucluse'],
    ['Mazan', 44.0528, 5.1333, 'Mont Ventoux', 'provence', 'vaucluse'],
    ['Aubignan', 44.0962, 5.0331, 'Mont Ventoux', 'provence', 'vaucluse'],
    ['Brantes', 44.1861, 5.3315, 'Mont Ventoux', 'provence', 'vaucluse'],
    ['Savoillan', 44.1778, 5.3707, 'Mont Ventoux', 'provence', 'vaucluse'],
    ['Saint-Léger-du-Ventoux', 44.2027, 5.2749, 'Mont Ventoux', 'provence', 'vaucluse'],
    ['Puyméras', 44.2883, 5.1240, 'Mont Ventoux', 'provence', 'vaucluse'],
    ['Blauvac', 44.0356, 5.2418, 'Mont Ventoux', 'provence', 'vaucluse'],
    ['Sault', 44.0774, 5.3892, 'Pays de Sault – Albion', 'provence', 'vaucluse'],
    ['Aurel', 44.1357, 5.3906, 'Pays de Sault – Albion', 'provence', 'vaucluse'],
    ['Monieux', 44.0520, 5.3450, 'Pays de Sault – Albion', 'provence', 'vaucluse'],
    ['Saint-Trinit', 44.0913, 5.4747, 'Pays de Sault – Albion', 'provence', 'vaucluse'],
    ['Saint-Christol', 44.0216, 5.4923, 'Pays de Sault – Albion', 'provence', 'vaucluse'],
    ['Aureille', 43.6983, 4.9420, 'Alpilles', 'provence', 'bouches-du-rhone'],
    ['Eygalières', 43.7638, 4.9554, 'Alpilles', 'provence', 'bouches-du-rhone'],
    ['Eyguières', 43.7005, 5.0132, 'Alpilles', 'provence', 'bouches-du-rhone'],
    ['Fontvieille', 43.7278, 4.7128, 'Alpilles', 'provence', 'bouches-du-rhone'],
    ['Lamanon', 43.7073, 5.0898, 'Alpilles', 'provence', 'bouches-du-rhone'],
    ['Les Baux-de-Provence', 43.7491, 4.8050, 'Alpilles', 'provence', 'bouches-du-rhone'],
    ['Maussane-les-Alpilles', 43.7158, 4.8380, 'Alpilles', 'provence', 'bouches-du-rhone'],
    ['Mouriès', 43.7053, 4.8781, 'Alpilles', 'provence', 'bouches-du-rhone'],
    ['Orgon', 43.7844, 5.0294, 'Alpilles', 'provence', 'bouches-du-rhone'],
    ['Paradou', 43.7071, 4.7756, 'Alpilles', 'provence', 'bouches-du-rhone'],
    ['Saint-Martin-de-Crau', 43.6074, 4.8688, 'Alpilles', 'provence', 'bouches-du-rhone'],
    ['Saint-Rémy-de-Provence', 43.7815, 4.8455, 'Alpilles', 'provence', 'bouches-du-rhone'],
    ['Saint-Étienne-du-Grès', 43.7870, 4.7352, 'Alpilles', 'provence', 'bouches-du-rhone'],
    ['Sénas', 43.7402, 5.0730, 'Alpilles', 'provence', 'bouches-du-rhone'],
    ['Tarascon', 43.7972, 4.6852, 'Alpilles', 'provence', 'bouches-du-rhone'],
    ['Plan-d\'Aups-Sainte-Baume', 43.3336, 5.7472, 'Sainte-Baume', 'provence', 'var'],
    ['Nans-les-Pins', 43.3808, 5.7874, 'Sainte-Baume', 'provence', 'var'],
    ['Riboux', 43.3063, 5.7530, 'Sainte-Baume', 'provence', 'var'],
    ['Saint-Zacharie', 43.3749, 5.7164, 'Sainte-Baume', 'provence', 'var'],
    ['Auriol', 43.3594, 5.6559, 'Sainte-Baume', 'provence', 'bouches-du-rhone'],
    ['Roquevaire', 43.3452, 5.5980, 'Sainte-Baume', 'provence', 'bouches-du-rhone'],
    ['Gémenos', 43.2969, 5.6518, 'Sainte-Baume', 'provence', 'bouches-du-rhone'],
    ['Signes', 43.2759, 5.8498, 'Sainte-Baume', 'provence', 'var'],
    ['Méounes-lès-Montrieux', 43.2699, 5.9790, 'Sainte-Baume', 'provence', 'var'],
    ['Belgentier', 43.2416, 5.9972, 'Sainte-Baume', 'provence', 'var'],
    ['Solliès-Toucas', 43.2097, 5.9836, 'Sainte-Baume', 'provence', 'var'],
    ['Néoules', 43.2912, 6.0267, 'Sainte-Baume', 'provence', 'var'],
    ['Garéoult', 43.3397, 6.0426, 'Sainte-Baume', 'provence', 'var'],
    ['La Roquebrussanne', 43.3384, 5.9787, 'Sainte-Baume', 'provence', 'var'],
    ['La Celle', 43.3843, 6.0016, 'Sainte-Baume', 'provence', 'var'],
    ['Tourves', 43.4108, 5.9281, 'Sainte-Baume', 'provence', 'var'],
    ['Pourcieux', 43.4626, 5.7894, 'Sainte-Baume', 'provence', 'var'],
    ['Pourrières', 43.4870, 5.7432, 'Sainte-Baume', 'provence', 'var'],
    ['Rians', 43.6026, 5.7340, 'Sainte-Baume', 'provence', 'var'],
    ['Le Beausset', 43.2050, 5.8239, 'Mont Caume – Gros Cerveau', 'provence', 'var'],
    ['Le Castellet', 43.2148, 5.7561, 'Mont Caume – Gros Cerveau', 'provence', 'var'],
    ['La Cadière-d\'Azur', 43.2026, 5.7231, 'Mont Caume – Gros Cerveau', 'provence', 'var'],
    ['Évenos', 43.1876, 5.8702, 'Mont Caume – Gros Cerveau', 'provence', 'var'],
    ['Le Revest-les-Eaux', 43.1878, 5.9453, 'Mont Caume – Gros Cerveau', 'provence', 'var'],
    ['Sanary-sur-Mer', 43.1374, 5.7951, 'Mont Caume – Gros Cerveau', 'provence', 'var'],
    ['Cuers', 43.2429, 6.0654, 'Maures – Argens', 'provence', 'var'],
    ['Puget-Ville', 43.2809, 6.1646, 'Maures – Argens', 'provence', 'var'],
    ['Grimaud', 43.2822, 6.5097, 'Maures – Argens', 'provence', 'var'],
    ['Vidauban', 43.4071, 6.4599, 'Maures – Argens', 'provence', 'var'],
    ['Les Arcs', 43.4533, 6.4862, 'Maures – Argens', 'provence', 'var'],
    ['Le Muy', 43.4680, 6.5844, 'Maures – Argens', 'provence', 'var'],
    ['La Motte', 43.5091, 6.5506, 'Maures – Argens', 'provence', 'var'],
    ['Lorgues', 43.4734, 6.3588, 'Maures – Argens', 'provence', 'var'],
    ['Pontevès', 43.5509, 6.0687, 'Maures – Argens', 'provence', 'var'],
    ['Bagnols-en-Forêt', 43.5328, 6.7089, 'Esterel – Fayence', 'provence', 'var'],
    ['Callas', 43.5687, 6.5735, 'Esterel – Fayence', 'provence', 'var'],
    ['Amirat', 43.8973, 6.8108, 'Préalpes d\'Azur', 'provence', 'alpes-maritimes'],
    ['Caille', 43.7686, 6.7544, 'Préalpes d\'Azur', 'provence', 'alpes-maritimes'],
    ['Cipières', 43.7665, 6.9229, 'Préalpes d\'Azur', 'provence', 'alpes-maritimes'],
    ['Courmes', 43.7514, 7.0196, 'Préalpes d\'Azur', 'provence', 'alpes-maritimes'],
    ['Coursegoules', 43.7898, 7.0384, 'Préalpes d\'Azur', 'provence', 'alpes-maritimes'],
    ['Escragnolles', 43.7236, 6.7758, 'Préalpes d\'Azur', 'provence', 'alpes-maritimes'],
    ['Le Bar-sur-Loup', 43.6993, 6.9674, 'Préalpes d\'Azur', 'provence', 'alpes-maritimes'],
    ['Gréolières', 43.7953, 6.9447, 'Préalpes d\'Azur', 'provence', 'alpes-maritimes'],
    ['Revest-les-Roches', 43.8823, 7.1693, 'Préalpes d\'Azur', 'provence', 'alpes-maritimes'],
    ['Saint-Auban', 43.8319, 6.7367, 'Préalpes d\'Azur', 'provence', 'alpes-maritimes'],
    ['Saint-Vallier-de-Thiey', 43.6994, 6.8516, 'Préalpes d\'Azur', 'provence', 'alpes-maritimes'],
    ['Sallagriffon', 43.8805, 6.9117, 'Préalpes d\'Azur', 'provence', 'alpes-maritimes'],
    ['Sigale', 43.8742, 6.9652, 'Préalpes d\'Azur', 'provence', 'alpes-maritimes'],
    ['Séranon', 43.7655, 6.6892, 'Préalpes d\'Azur', 'provence', 'alpes-maritimes'],
    ['Toudon', 43.8857, 7.1094, 'Préalpes d\'Azur', 'provence', 'alpes-maritimes'],
    ['Vence', 43.7373, 7.0995, 'Préalpes d\'Azur', 'provence', 'alpes-maritimes']
  ];

  const REGIONS = {
    dolomites: { label: 'Dolomites', country: 'Italy', countryCode: 'IT' },
    savoy: { label: 'Savoy', country: 'France', countryCode: 'FR' },
    frenchalps: { label: 'French Alps', country: 'France', countryCode: 'FR' },
    lombardy: { label: 'Lombardy', country: 'Italy', countryCode: 'IT' },
    friuli: { label: 'Friuli Venezia Giulia', country: 'Italy', countryCode: 'IT' },
    aosta: { label: 'Valle d\'Aosta', country: 'Italy', countryCode: 'IT' },
    piedmont: { label: 'Piedmont', country: 'Italy', countryCode: 'IT' },
    veneto: { label: 'Veneto', country: 'Italy', countryCode: 'IT' },
    liguria: { label: 'Liguria', country: 'Italy', countryCode: 'IT' },
    tyrol: { label: 'Austrian Alps', country: 'Austria', countryCode: 'AT' },
    bavaria: { label: 'Bavarian Alps', country: 'Germany', countryCode: 'DE' },
    provence: { label: 'Provence & Côte d’Azur', country: 'France', countryCode: 'FR' },
    switzerland: { label: 'Switzerland', country: 'Switzerland', countryCode: 'CH' }
  };

  function countryForRegion(region) {
    return REGIONS[region] ? REGIONS[region].countryCode : null;
  }

  function regionForCountry(countryCode) {
    return Object.keys(REGIONS).find(region => REGIONS[region].countryCode === countryCode) || null;
  }

  const VALLEY_PROVINCE = new Map();
  for (const [, , , valley, , province] of LOCALITIES) {
    if (province && !VALLEY_PROVINCE.has(valley)) {
      VALLEY_PROVINCE.set(valley, province);
    }
  }

  function provinceFromTrail(trail) {
    if (!trail || !trail.valley) return null;
    return VALLEY_PROVINCE.get(trail.valley) || null;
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

  // Returns the nearest locality AND how far away it is. The distance is the
  // part that matters: this lookup has no cap, so when the table does not cover
  // a valley it still answers, with whatever town happens to be closest. That
  // is how a trail at Naturns came to be labelled Bolzano, 31 km away.
  // locality-coverage.test.js asserts the distance stays small.
  function nearestLocality(lat, lng) {
    let best = null;
    let bestD = Infinity;
    for (const [name, la, ln, valley, region, province] of LOCALITIES) {
      const d = kmBetween(lat, lng, la, ln);
      if (d < bestD) {
        bestD = d;
        best = { name, valley, region, province: province || null, km: d };
      }
    }
    return best;
  }

  function nearest(lat, lng) {
    return nearestLocality(lat, lng);
  }

  function assign(list) {
    if (!Array.isArray(list)) return;
    for (const t of list) {
      if (!t.province) {
        const inferredProvince = provinceFromTrail(t);
        if (inferredProvince) t.province = inferredProvince;
      }
      if (t.region && t.valley && t.province) continue;
      if (t.region && t.valley) continue;
      if (typeof t.lat !== 'number' || typeof t.lng !== 'number') {
        t.region = t.region || 'dolomites'; // safe default for coordinate-less entries
        t.valley = t.valley || 'Other';
        continue;
      }
      const n = nearest(t.lat, t.lng);
      t.region = t.region || n.region;
      t.valley = t.valley || n.valley;
      if (!t.province && n.province) t.province = n.province;
      if (!t.area) t.area = n.name;
    }
  }

  function valleysFor(list, region, province) {
    const counts = new Map();
    for (const t of list) {
      if (t.region !== region) continue;
      if (province && province !== 'all' && t.province !== province) continue;
      counts.set(t.valley, (counts.get(t.valley) || 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }

  function provincesFor(list, region) {
    const counts = new Map();
    for (const t of list) {
      if (t.region !== region || !t.province) continue;
      counts.set(t.province, (counts.get(t.province) || 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }

  window.DoloPawsRegions = {
    REGIONS,
    // The import pipeline used to carry its own copy of this table. The two
    // drifted, so a trail could be given an `area` from one list and a `valley`
    // from the other, naming different places. This is now the only copy.
    LOCALITIES,
    nearestLocality,
    assign,
    valleysFor,
    provincesFor,
    countryForRegion,
    regionForCountry
  };
})();
