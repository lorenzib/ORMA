'use strict';

const path=require('path');
const {loadProductionTrails}=require('../scripts/load-production-trails');
const {isCurrentSiteTrail,currentSiteTrails}=require('./services/public-site-trails');

describe('the existing-site verification boundary',()=>{
  test('includes the 178 trail pages that have artwork, whatever the catalogue holds',()=>{
    // The boundary is artwork, and it is not publication: the catalogue grew
    // from 162 to 163 and the drafts fell from 22 to 2 without either moving
    // this number. The two were equal only while the drafts and the
    // artwork-less records happened to be the same 22 records.
    //
    // 140 until Lago di Carezza gained a heroImage; its photograph had been on
    // disk all along, and this boundary needs both an icon and a hero. Then 144
    // when the Boucle du Taillefer, Les Marais d'Albens and the Sentier des Buis
    // took licensed covers in place of three whose sources grant no reuse.
    // Then 149 after the photo audit: five Savoy walks were already carrying a
    // Wikimedia photograph whose licence was named in the credit text and
    // nowhere else, and were missing only a hero image and alt text. Then 152
    // when Circuit Béatrice de Savoie, Le Belvédère and the Boucle du Lac de la
    // Thuile took licensed photographs in place of ones whose sources grant no
    // reuse. Five more still have an icon and no hero. Then 165 and 154 when
    // the Sissiweg and the Sonnenberger Panoramaweg arrived verified, each with
    // a licensed photograph, then 167 and 156 with the Algunder and Maiser
    // Waalwege, then 171 and 160 with the Marlinger Waalweg, the Aschbach
    // forest trail, the Höfeweg and the Gsindboden loop. Then 163 when La Croix
    // des Salles, Le Mont d'Arbois and La Galoppaz were verified by hand with
    // licensed photographs in place of an illustration and two unlicensed ones,
    // then 174 and 166 with the Mühlenweg, the Katharinaberg loop and the
    // Quellenpromenade, then 177 and 169 with the Törggeleweg and the
    // Niedertal and Mittertal loops in Antholz, then 180 and 172 with the
    // Kulturwanderweg Peter Mitterhofer, the Hinzlweg and the Martinsweg. Then
    // 178 when six walks with no usable picture -- Sentier du Four, the Marais
    // de Pré Lombard, the Anton Schwingshackl Weg, Marmottes, La Plagne and the
    // Demoiselles Coiffées -- gained an ORMA illustration (they stay Reviewed,
    // never Verified), then 184 and 182 with PanaRaida, the Feldthurns
    // Panoramaweg, the Antholzer See loop and the Poststeig, then 188 and 186
    // with the Sand in Taufers nature trail, the Aicha village walk, the
    // Gratschenbergrunde and the Römerweg in Kiens, then 190 and 188 with the
    // history walk in Teis and the Concordia loop on the Kronplatz, then 199
    // and 197 with nine Val di Fassa walks drawn on OSM along the APT's line.
    // Then 196 when Chalets de Salvadon, Alpage de Commune and Rundweg Rotwand
    // were removed outright, and 194 because their photographs went with them:
    // withdrawn, they were drafts with artwork, which this boundary still
    // counted. Then 199 and 197 with three more Val di Fassa walks: the
    // shepherds' walk from Vigo, the meadows above Pozza and the Fuciade alp. Then
    // 205 and 203 with six village walks in Primiero drawn on OSM along the APT
    // San Martino di Castrozza's line. Then 209 and 207 with four more: the Via
    // Nova loop from Mezzano, the Val di Roda from San Martino, the Valpiana
    // forest loop and the Cordognè loop to San Giovanni. Then 214 and 212
    // with five Cortina walks drawn on Cortina Marketing's line. Then 218 and
    // 216 with the first four Val di Fiemme walks: the Parco della Pieve and
    // the Rio Gambis in Cavalese, Cavalese to Castello and back, and the
    // little waterfalls above Roda. Then 220 and 218 with two more: the larch
    // woods from Prà del Manz to Anterivo and the meadows of Spianez. Then 221
    // and 219 with the forest walk from San Martino di Castrozza to Malga Ces. Then 224 and
    // 222 with three more Fiemme walks: the Prai de le Fior above Valfloriana,
    // the Passo Oclini loop and the old farmsteads below Capriana. Then 226 and
    // 224 with the forest walk to Malga Crel and the Croce degli Alpini on Vederna. Then 227 and
    // 225 with the botanical path from Grauno to Capriana. Then 229 and 227
    // with the rope-bridge loop from Mezzano and the old-fruit walk to Passo Gobbera.
    // Then 230 and 228 with the forest walk to Malga Valcigolera. Then 236 and
    // 234 with the first six Val di Cembra walks: the Lago Santo, two walks
    // at the Lago di Lases, San Leonardo above Lisignago, the Dos Paion on
    // Monte Corona and the Rifugio Potzmauer. Then 241 and
    // 239 with five more Val di Cembra walks: the Castello di Segonzano, Sevignano,
    // Grauno, the Monte Corona loop and the Masi di Grumes. Then 244 and
    // 242 with the Malghette, the Piz de le Agole and the old-trades path from Grumes. Then 246 and
    // 244 with the two walks at Malga Vernera above Sover. Then 250 and 248 with
    // four Alta Badia walks: Lech da Sompunt, Corvara – Colfosco, the Tru di artisć
    // and Corvara – La Villa. Then 252 and 250 with two more: the farms loop
    // above Pederoa and Furnacia – La Crusc. Then 255 and 253 with three more: the
    // Rit meadows above La Val, San Cassiano – Pralongiá – Corvara and the Pisciadú
    // waterfall from Corvara. Then 261 and 259 with six Val Gardena walks: the Lech
    // Sant, the Ortisei valley promenade, the Resciesa summit loop, Santa Croce –
    // Brogles, the Via Crucis above Santa Cristina and San Giacomo from Ortisei.
    // Then 268 and 266 with the first seven Hochpustertal walks: the Toblacher See,
    // the Gustav Mahler path, Innichen – Haselsberg – Toblach, Wildbad Innichen, the
    // Maistatt loop, St. Magdalena in Moos and the Grünwaldalm above the Pragser Wildsee.
    // Then 272 and 270 with four more Val di Fassa walks: Soraga to Tamion, Alba to
    // Penìa, Val Freida and Moena to Soraga.
    // Then 275 and 273 with three more Val di Fassa walks: Mazzin to Pera over
    // Ronch, Moena to Malga Roncac and Moena to Soraga over Someda.
    // Then 284 and 282 with the first nine western Trentino walks: five around the
    // Lago dei Caprioli and Rifugio Denza in the Val di Sole, the Javrè – Pelugo
    // cycle path loop, and Madonna del Lares, San Vigilio and San Martino in the
    // Giudicarie.
    // Then 288 and 286 with four more Val Gardena walks: the Vallunga, the Sëurasas,
    // the farms path above Santa Cristina and the Raida dl luech.
    // Then 293 and 291 with five more Hochpustertal walks: Innichen – Waldkapelle –
    // Sexten, Niederdorf – Bellavista, the Pragser Wildsee to the Rossalm, Schluderbach
    // to the Dürrensteinhütte, and down from the Helm to Vierschach.
    // Then 298 and 296 with the first five Lombardy walks, round Lake Como:
    // Brunate's churches, the Pognana Lario sculptures, Brogno to the Nuvolone
    // viewpoint, Lasnigo – Barni – Crezzo and Eupilio's Madonna della Neve.
    // Then 304 and 302 with the first six Valle d'Aosta walks: the Rû Courtaud,
    // Champoluc to the Mascognaz waterfall and Périasc to Antagnod in Ayas, and the
    // Sentiero della Regina, the Strada Lombarda and Alpenzù in Gressoney.
    // Then 309 and 307 with five Sexten walks drawn there and back: Sexten – Innichen,
    // Sexten church – Gasthof Panorama, Haus der Berge – Lärchenhütte, the Mitterberg
    // fort to the Helmhanghütte, and Sexten – Waldkapelle.
    // Then 315 and 313 with six more western Trentino walks: the Senter dei Popi,
    // Giustino's Giro del Belvedere, the Monclassico sundials, Passo del Tonale to
    // Forte Mero and to Forte Zaccarana, and Ortisè to Malga Stabli.
    // Then 320 and 318 with the first five Friuli Venezia Giulia walks: the Fusine
    // lakes, Ta Lipa Pot at Stolvizza, the Pustot beeches above Dordolla, Stavoli di
    // Moggio and the Lago di Verzegnis loop.
    // Then 323 and 321 with three Paganella walks: Andalo to the Tana
    // dell'Ermellino, the Toresela above Mezzolombardo over its suspension bridge,
    // and the hamlets of San Lorenzo in Banale.
    // Then 326 and 324 with three more Lake Como walks: the Sentiero del
    // Viandante from Varenna to Bellano, Caslino d'Erba and the Lambro, and the
    // Monte Scioscia viewpoint loop above the Segrino.
    // Then 328 and 326 with two more Hochpustertal walks: the Lanaweg loop above
    // Niederdorf and the huts circuit above the Pragser Wildsee.
    // Then 335 and 333 with seven more Val Gardena walks: Selva's Way of the Cross,
    // Resciesa – Brogles, Ortisei – Sëurasas, Santa Cristina – Passo Sella, the
    // Uciei de Frëines, the Val d'Anna and historic Ortisei.
    // Then 338 and 336 with three more Val Gardena walks: Col Raiser – Seceda, the
    // Seceda via the Rifugio Firenze and Ortisei – Passo Sella.
    // Then 339 and 337 with one more Val Gardena walk: Cristauta to the Seceda over
    // the Sëurasas and Monte Pic.
    // Then 343 and 341 with four more Friuli Venezia Giulia walks: the Fontanon di
    // Goriuda, the Col dei Piais above Claut, Raunis and the Belepeit falls from
    // Chiusaforte, and the small churches above Venzone.
    // Then 349 and 347 with six more Hochpustertal walks: the Außergsell – Innergsell
    // loop, Rotwandwiesen – Moos, Helm – Waldruhe – Sexten, Fischleintal – Sextner
    // Stein, Moos – Helm and Sexten – Innerfeldtal.
    // Then 350 and 348 with one more Hochpustertal walk: Cimabanche to the Plätzwiese.
    // Then 357 and 355 with seven western Trentino walks in and beside the Adamello
    // Brenta park: Madonna di Campiglio to Malga Ritort, Patascoss to the Lago
    // Ritorto, the San Giuliano lakes, Monte Spinale to the Graffer hut, Carisolo,
    // and round the Lago di Molveno and the Ciclamino walk above it.
    // Then 361 and 359 with the first Austrian walks, in East Tyrol: the Schloss
    // Weißenstein loop at Matrei, the Umbal Falls, the Ködnitz culture walk at Kals
    // and the Obersee loop at the Staller Sattel.
    // Then 365 and 363 with four more Adamello Brenta walks: the Lago di Nambino,
    // Madonna di Campiglio up to Monte Spinale, and two loops to the Rifugio
    // Segantini at the head of the Val Nambrone.
    // Then 366 and 364 with the first Valtellina walk: Arnoga to the Rifugio
    // Federico up the Val Viola, between Bormio and Livigno.
    // Then 372 and 370 with six more East Tyrol walks: the Kreuzweg to Klaunz and
    // the St. Nikolaus church walk at Matrei, the Weg der Sinne and the Kreuzweg to
    // Maria Schnee at Virgen, the children's nature trail at Kals and the water
    // trail at St. Jakob in Defereggen.
    // Then 379 and 377 with seven more Friuli Venezia Giulia walks: the Sella
    // Sompdogna lake, Rifugio Calvi above Sappada, Casera Canin, the Malga Confin loop
    // on Monte Plauris, Monte Talm, the Casera Vas loop from Frassenetto and Monte
    // Rest.
    // Then 380 and 378 with the Mirabila botanical path below Monte Canin, from the
    // top of the Canin cable car.
    // Then 383 and 381 with the first Carinthian walks: the Gail river walk at Maria
    // Luggau, the Tuffbad loop in the Lesachtal and the alpine cheese walk from the
    // Sonnenalpe Nassfeld.
    // Then 392 and 390 with nine Weissensee walks: five Nordic walking trails
    // round Techendorf and Gatschach, the Kreuzwirt walk, the Slow Trail, the
    // north-shore walk from Neusach and the Was(s)erleben nature trail.
    // Then 393 and 391 with the Auernig ridge walk on the border at the Nassfeld.
    // Then 398 and 396 with five Kronplatz walks, and 402 and 400 with four more:
    // Brach to Pieve di Marebbe, Valdaora di Sopra to the Alte Goste, the Gais
    // channel path loop and San Lorenzo to Maria Sares.
    // Then 404 and 402 with two more: Valdaora di Sotto to Bad Bergfall and
    // the Kienberg legends loop. Then 406 and 404 with the first two Eggental
    // walks: Passo Costalunga to Lake Carezza and Lake Carezza to the Stadlalm.
    // Then 410 and 408 with four Seiser Alm walks: Mont Sëuc to the Sporthotel
    // Sonne, Passo Nigra to Tiers, the Umes loop and the Kastelruth bear-trap loop.
    // Then 421 and 419 with three more Vinschgau walks: Leitenwaal and Berkwaal,
    // the Schnalswaal and the Annaberger Böden.
    // Then 418 and 416 with five Vinschgau walks: Rifugio Sesvenna to Mals, the
    // Latschanderwaal, the Kastanienwaal, Lake Bergsee from Burgeis and the Stabnerwaal.
    // Then 413 and 411 with three Villnöss walks: Ranui to Zannes, Ponte Russis to
    // Passo delle Erbe and Dolorama stage 3, Rifugio Genova to Resciesa.
    // Then 425 and 423 with four Brixen-area walks: the Latzfons high trail,
    // Mühlbach to Spinges, the Altfasstal and Fane Alm to the Brixner Hütte.
    // Then 428 and 426 with three Ahrntal walks: the Steinhaus panoramic path, the
    // Count’s path above Steinhaus and Lake Neves to the Ponte di Ghiaccio hut.
    // Then 432 and 430 with four Meran-area walks: the Brandis-Waalweg in Lana,
    // Oberkirn to Verdins, Vöran to Hafling and the Bloseggweg loop from Schenna.
    // Then 435 and 433 with three Beaufortain – Val d’Arly walks: the Lac de
    // Saint-Guérin shore path, the Chalets Brûlés track and the Bel’Avoine road.
    // Then 440 and 438 with five more Meran-area walks: the Meraner Höhenweg west
    // from the Texelbahn, the Sonnenrundweg at Stuls, the Unterstell farms loop,
    // Forst and the Marlinger Waalweg from Algund, and the Hirzer alms loop.
    // Then 442 and 440 with two Valmalenco walks: Chiareggio to the Porro and
    // Ventina huts, and Campo Moro to the Passo di Campagneda.
    // Then 444 and 442 with two more Beaufortain walks: La Grande Berge from the
    // Plan de la Lai and the Croix du Berger from the Lac des Fées.
    // Then 452 and 450 with eight Engadin walks, the first in Switzerland: Lake
    // St. Moritz, the Chastè peninsula, the Morteratsch glacier path, the Surlej
    // waterfall loop, Fuorcla Surlej, Sass Queder, La Senda and Val Susauna.
    // Then 458 and 456 with six more Meran-area walks: the Raststeinweg loop at
    // Schenna, the Taser Höhenweg to the Haashof, the Meraner Höhenweg from the
    // Texelbahn to Unterstell, the Maiser and Moschwald alms from Falzeben, the
    // Terrainkur path from Aschbach to St. Vigil, and the Nörderberg alms loop.
    const catalogue=loadProductionTrails(path.resolve(__dirname,'..'));
    // Then 459 and 457 with the Valchiavenna walk from Isola to the Baldiscio lakes.
    // Then 465 and 463 with six Valsesia walks, the first in Piedmont: GTA stage 21
    // from Campello Monti to Rimella, Cervatto to the Madonna del Balmone, the Giro
    // del Ginepro from Carcoforo, and Campello Monti to the Alpe Fornale, the Colle
    // dell’Usciolo and the Lago del Capezzone.
    // Then 467 and 465 with two Lake Como mountain walks: Campoè to Cassina Enco
    // above Caglio, and the Passo del Giovo to the Rifugio Sommafiume.
    // Then 468 and 466 with the Fornet waterfall loop above Val d’Isère (Tarentaise).
    // Then 469 and 467 with the Val Pelouse crest loop above Arvillard (Belledonne).
    // Then 472 and 470 with three more Engadin walks: Murtèl down to Surlej via
    // Alpetta, Murtèl past Hahnensee to St. Moritz, and the Eulalia and Gian Plaiv
    // story trail in Zuoz.
    // Then 476 and 474 with four Val Poschiavo walks: Alp Grüm down to Cavaglia via
    // Stablini and via Lagh da Palü, the Lago di Poschiavo loop from Le Prese, and
    // the Lago Bianco loop on the Bernina Pass.
    // Then 480 and 478 with four Dolomites walks: the Troi Unika art loop on Monte
    // Pana, Cudan to Dumat above Ortisei, the Siusi geological mile, and Fiè to
    // Siusi by the Laghetto di Fiè.
    // Then 485 and 483 with five Isère walks, the first in the French Alps region:
    // Alpage des Cloutons, the Gresse valley, Saint-Pierre-d’Entremont to Corbel
    // (in Savoy by its nearest town), the Clelles canal and the Tour de Chichilianne.
    // Then 491 and 489 with six Lower Engadin walks: Vnà to Ramosch and to Val
    // Sinestra, Scuol to Ftan, Guarda to Ardez, S-charl to Alp Sesvenna and back,
    // and Zernez to Brail.
    // Then 494 and 492 with three more Isère walks: the Couzon loop from
    // Saint-Pierre-de-Chartreuse, the Molière plateau above Autrans, and the Fort
    // du Murier above Gières.
    // Then 501 and 499 with seven Dolomites walks: six in the Eggental (Passo Nigra
    // to the Malga Hagner Alm and to the Baita Messnerjoch, Kaiserstein to the Baita
    // Masarè, Jolanda to the Baita Messnerjoch, Malga Frommer to the Ochsenhütte,
    // Pietralba to the Petersberger Leger) and the cammino dei pitores in Mazzin.
    // Then 502 and 500 with the Compatsch – Wiedner Eck loop on the Alpe di Siusi.
    // Then 503 and 501 with the Colbricon lakes walk from Malga Rolle below the
    // Passo Rolle (Dolomites batch 3).
    // Then 504 and 502 with the walk from Colfosco over the Forcela Ciampëi to the
    // Rifugio Puez (Dolomites batch 4).
    // Then 505 and 503 with the climb from Moos past the Klammbachalm to the
    // Hornischeck (Monte Arnese) (Dolomites batch 5).
    // Then 508 and 506 with the first winter walks: Völs to the Völser Weiher,
    // Pozza along the Avisio, and Steinegg to the Gummer observatory.
    // Then 515 and 513 with Dolomites batch 6: three Cortina walks (Forcella
    // Zumeles, the three-hut loop from Ra Stua, Forcella Lerosa), two in the
    // Val di Sole (Santa Lucia above Cogolo, Malga Strino) and the first two in
    // the Val di Zoldo (Rifugio Bosconero, the old forest above Forno).
    // Then 519 and 517 with Dolomites batch 7: Cristo Pensante and Lago di
    // Juribrutto in the Paneveggio park, Forte Strino to Malga Verniana, and
    // Peio Paese to Lago Covel in the Stelvio park.
    // Then 521 and 519 with Dolomites batch 8: the geology trail to the Saènt
    // waterfalls in the Val di Rabbi and the wildlife trail in the Val di Peio,
    // both in the Stelvio park.
    // Then 522 and 520 with Dolomites batch 9: the short loop round the
    // Colle di Santa Lucia.
    // Then 521 and 519: the Sassolungo–Sassopiatto Loop retired, the same
    // circuit as the Giro del Sasso Lungo, whose page its addresses now open.
    // Then 522 and 520 with Dolomites batch 10: the Lacerta Prima theme loop
    // at Valdaora di Sopra.
    // Then 520 and 518: GEOWeg and Giro del Zimon removed on 12 November, not
    // walks for dogs (iron stairs and a helmet; an EE path).
    // Then 522 and 520 with Dolomites batch 11: the Proazei loop and Cima
    // Gogna to Zamberlan above Auronzo di Cadore.
    // Then 525 and 523 with the Dolomites one-way walks, sealed there and
    // back on the same path: Castello di Andraz, Sorafurcia to Plan de
    // Corones and the Steinmeile at Valdaora di Sotto.
    // Then 526 and 524 with Pian de Namos above Auronzo, whose page only
    // suggests another way down (owner rule of 16 November 2026).
    // Then 527 and 525 with Dolomites batch 12: the Dolomites in Miniature
    // sculpture loop at Celat, San Tomaso Agordino.
    // Then 530 and 528 with the Dolomiti Accessibili sheets, sealed there and
    // back with an ORMA-measured time: Val San Nicolò, Pecòl to Malga Pioda and
    // Passo Lavazè to Malga Costa.
    // Then 532 and 530 with two South Tyrol trail-register loops, climb and
    // time measured by ORMA: the Umser Rundweg and the Promenadenweg at Tiers.
    // Then 533 and 531 with Pian di Barco above Auronzo, whose page only
    // suggests another way on (owner rule of 16 November 2026).
    // Then 534 and 532 with the first Friulian Dolomites walk (owner decision
    // of 18 November 2026): Cima Sappada to the Rifugio Siera, there and back.
    // Then 537 and 535 with three South Tyrol register walks on quiet hamlet
    // lanes and short mountain-path stretches (owner rules of 18 November
    // 2026): the Pyramidenrundweg at Steinegg, the Panoramaweg at Lüsen and
    // the Troi da la Tambres above Ortisei, walked there and back.
    // Then 540 and 538 with the first Lombardy mountain walks from the
    // in-Lombardia portal (owner decision of 18 November 2026): Reggetto to the
    // Piani di Artavaggio, the Colle della Maresana above Bergamo (both there
    // and back) and the earth-pyramid loop from Asso.
    // Then 544 and 542 with the first Turin valleys walks from Turismo Torino
    // e Provincia (owner decision of 19 November 2026): the Mulino Turcin loop
    // at Lanzo, the Carbonaie path at Talucco, the Sentiero delle Anime at
    // Traversella and the Fondo, Tissone and Tallorno loop.
    // Then 549 and 547 with the first Val Susa walks from Val Susa Outdoor,
    // Turismo Torino e Provincia's Val Susa channel (owner decision of 19
    // November 2026): Giaglione's vineyards, the Sentiero dei Gufi at Venaus,
    // the Sentiero dei Ginepri at Foresto, the Orrido di Chianocco and the
    // Certosa di Montebenedetto loop from San Giorio.
    // Then 553 and 551 with the first Lake Iseo and Alto Garda walks (owner
    // decision of 18 November 2026): I Colmi above Sulzano, the Montecastello
    // sanctuary loop at Tignale, the Valle delle Cartiere and Cima Rest (the
    // one-way walks there and back).
    // Then 551 and 549: Rundweg Schwarzegg removed on 20 November (OSM lacks
    // part of its path) and the 15.3 km Waltner Rundweg variant retired as a
    // duplicate of the Walten loop, whose page its address now opens.
    // Then 553 and 551 with the first Veneto walks from UM.PASUBIO (owner
    // decision of 19 November 2026): the Archeovia from the Campetto to Cima
    // Marana (there and back) and the Mucciòn loop above Valdagno.
    // Then 555 and 553 with the second Lake Iseo batch: the Riva di Solto
    // panoramic loop and the earth pyramids of Zone.
    // Then 557 and 555 with the second Veneto batch from UM.PASUBIO: the
    // Forte Enna loop above Torrebelvicino and the Roccoli path from the
    // Mucciòn church (each walking a stretch twice, as the board's line does).
    // Then 561 and 559 with the second Val Susa batch: the Chiotetti loop at
    // Bruzolo, Alpe Toglie from Mattie, the Sentier8 at Mompantero and the
    // Forte di Santa Chiara from Giaglione.
    // Then 564 and 562 with the first Canavese walks from CANAVESE VILLAGE
    // (Turismo in Canavese): the vineyard loop at Settimo Vittone, Cima
    // Bossola in Valchiusella and the Sentiero del Redìo at Corio.
    // Then 565 and 563 with the first Valle Camonica walk from Turismo
    // Valle Camonica: the Val Brandet from Sant'Antonio, there and back.
    // Then 568 and 566 with the first Liguria walks, from the Beigua park:
    // Vara Inferiore to Monte Argentea, Piampaludo to Monte Rama and Vara
    // Inferiore to Monte Rama (each one way on the park's page, walked there
    // and back).
    // Then 569 and 567 with the first Ticino walk from Ascona-Locarno
    // Tourism: Val Calnègia from Foroglio, there and back.
    // Then 570 and 568 with the first Alta Via dei Monti Liguri stage, from
    // be active LIGURIA: Colle di Nava to Passo di Prale, there and back.
    // Then 573 and 571 with the first three Hautes-Alpes walks from the
    // Communauté de communes de Serre-Ponçon: Port Saint-Pierre, Les
    // Terrassettes and Lac du Crachet, each there and back.
    // Then 575 and 573 with two CAI Sampierdarena walks: Righi to
    // Trensasco on the Genoa aqueduct path, there and back, and the Agueta
    // loop to the Lago della Tina in the Beigua park.
    // Then 577 and 575 with the two Stelvio walks above Ponte di Legno, the
    // Rifugio Bozzi and the Rifugio Val Malza, dogs only 15 July to 15 September.
    // Then 580 and 578 with three more Canavese walks (Lugnacco, the Alice
    // and Meugliano lakes, and the Traversella mines with its loop closed).
    // Then 581 and 579 with the Foresta della Deiva loop above Sassello,
    // from the Beigua park.
    // Then 586 and 584 with five more Hautes-Alpes walks: the Balcons de
    // Rambaud and Tour du Bois loops above Gap, the hamlets of Vallouise
    // and Pelvoux, and the Lac de Roue and Lac de Souliers in the Queyras.
    // Then 591 and 589 with five Hautes Vallées walks in the Briançonnais:
    // Lac des Béraudes and Laval to the Refuge des Drayères in the Clarée,
    // Lac des Chiens above Cervières, Clos Raffin above La Grave and the
    // Fort Dauphin and Fort des Trois Têtes from La Vachette.
    // Then 593 and 591 with two more Hautes Vallées walks above Névache:
    // the Lac Long and Lac Rond loop from Laval in the Clarée, and the Lac
    // Lavoir from the Granges de la Vallée Étroite.
    // Then 599 and 597 with six Turin valley walks (Balme, Giaveno ×2,
    // Villar Focchiardo, Condove, Villar Dora) whose photo holds the 30 Nov
    // Commons hunt cleared.
    // Then 603 and 601 with four Bauges park walks: the Boucle de la Fullie
    // above Aillon-le-Jeune, the Croix du Nivolet from La Féclaz, the
    // Charmes de Seythenex loop and Montbenoit above
    // Saint-Pierre-d’Albigny.
    // Then 604 and 602 with one more Savoie walk from Rando Vanoise: the
    // Lac des Cerces and three lakes loop from Plan Lachat above Valloire.
    // Then 605 and 603 with a Lombardy walk from the in-Lombardia
    // re-screen: the Monte di Brianza loop from Valgreghentino, past Dozio
    // and Consonno.
    // Then 607 and 605 with two Lombardy walks from the in-Lombardia
    // re-screen: Nesso to the Budanchen waterfall and the Montevecchia
    // hills loop from Cernusco station.
    // Then 612 and 610 with the first Asters (CEN 74) walks in
    // Haute-Savoie: the Pierre Fendue above Sallanches, the Rochebrune
    // crests above Megève, the Lac de Gers above Samoëns, the Chalets de
    // Doran and the Lac d’Armancette above Les Contamines-Montjoie.
    // Then 614 and 612 with two more Asters (CEN 74) walks: the Plateau des
    // Prés by La Balme from Notre-Dame-de-la-Gorge, and the Sentier de
    // Lornaz at Verchaix.
    // Then 615 and 613 with one Lombardy walk from the in-Lombardia
    // re-screen: the Rifugio Prabello on the Swiss border.
    // Then 620 and 618 with five walks from the southern French Alps: the
    // Sentier de la Rochaille, Les Métairies, Les Vistes and the Canal de
    // l’Adroit (Alpes-de-Haute-Provence department) and the Col d’Anelle
    // (Parc national du Mercantour).
    // Then 622 and 620 with two walks from the Alpi Marittime park board:
    // the Bric Berciassa loop above Roccavione and the hamlets loop from
    // the Cappella dell’Olocco in the Pesio valley.
    // Then 626 and 624 with four more walks from the Alpi Marittime park
    // board: Monte Galero above Garessio, the Colletto della Lausa loop
    // from Entracque, the Colle della Boaria above Limone Piemonte and the
    // Rifugio Soria Ellena from San Giacomo di Entracque.
    // Then 628 and 626 with two Veneto walks from CAI Vicenza in the Catena
    // delle Tre Croci: Marana to the Passo della Porta and the Rifugio
    // Bertagnoli to the Passo Laghetto (each one way on CAI's page, walked
    // there and back).
    // Then 636 and 634 with the first eight Trentino walks outside the
    // Dolomites box: Garda Trentino, Ledro, Valsugana, Rovereto and Storo.
    // Then 637 and 635 with one Dolomites walk from the Consorzio Val di
    // Zoldo Turismo: Passo Duran to the Rifugio Carestiato.
    // Then 640 and 638 with three more Trentino walks: Stenico, Levico
    // Terme and Cadine above Trento.
    // Then 647 and 645 with the first seven Bernese Oberland walks:
    // Leissigen, Gsteig, the Harder Kulm, Wimmis, Zweisimmen, the
    // Hahnenmoos pass and the Gasterntal.
    // Then 650 and 648 with three more CAI Sampierdarena loops: Portofino
    // Vetta, Paraggi and Portofino, Monte Giarolo from Volpara in Val
    // Borbera, and the Cascata del Serpente and Forte Geremia from Masone.
    // Then 651 and 649 with the Sentiero dell’Olivo through the olive
    // groves of Arco.
    // Then 654 and 652 with three Piedmont walks from Piemonte Outdoor
    // (Regione Piemonte): San Mauro Torinese to the Basilica di Superga,
    // and Gravere to Madonna della Losa and on to Meana di Susa on the Tino
    // Aime trail (each one way on the region's page, walked there and
    // back).
    // Then 656 and 654 with two more winter walks the boards keep cleared
    // or prepared: the Altfass valley above Meransen to the Wieserhütte
    // (Gitschberg Jochtal)
    // Then 658 and 656 with the first Cinque Terre walks, from the national
    // park: Manarola to the Sella del Monte Marvede on path 506 and the
    // AV5T ridge from the Colle del Telegrafo to Cigoletta (each one way on
    // the park's page, walked there and back).
    // Then 661 and 659 with the first North Tyrol walks: around the
    // Thiersee (Kufsteinerland), to the Obernberger See (Wipptal) and to
    // the Hämmermoosalm (Region Seefeld).
    // Then 667 and 665 with six Trentino winter walks: Pomarolo–Savignano,
    // the Rio Maggiore in Levico, Castel Thun, Monte Corno above Nago,
    // Brentonico–Cazzano and the Nagià Grom trenches.
    // Then 672 and 670 with five Trentino walks: Nosellari to the Lago di
    // Lavarone, the Tret waterfall viewpoint, SAT 602B in the Val del Ri,
    // the Madonna del Feles in the Parco delle Fratte and the Lago di Santa
    // Colomba.
    // Then 678 and 676 with six Liguria walks from be active LIGURIA
    // (Agenzia In Liguria) and Finale Outdoor Region: Monte Antola from
    // Casa del Romano, the Velva – Monte Alpe loop, Punta Manara above
    // Sestri Levante, Montenero to Riomaggiore, Biassa to Monesteroli and
    // the Balcone sul Mare above Varigotti.
    // Then 680 and 678 with the first Lake Garda hill walks: Monte Bestone
    // above Tremosine and Faigo above Malcesine.
    // Then 681 and 679 with one walk from the Monviso park website: the
    // Rifugio Alpetto and Vallone Bulé loop from Meire Dacant above Oncino.
    // Then 683 and 681 with two Piedmont walks from VISITPIEMONTE (the
    // Region's tourism agency): Gravere to Madonna della Losa by the direct
    // path and the Case Carboneri to Frais on the Sentiero dei Franchi,
    // stages 2A and 2B of the Tino Aime trail (each one way on the region's
    // page, walked there and back).
    // Then 691 and 689 with the first eight Surselva walks: the Survitg
    // path, La Cuorta, Vella–Triel, Naul, the Brigels lake, Obersaxen,
    // Plaun da Plaids and Valendas.
    // Then 694 and 692 with three Trentino walks: Passo Sommo to Forte
    // Sommo Alto, the Val Genova from the Cascata Nardis to the Lares
    // waterfalls, and SAT E299 down the Rio Torto.
    // Then 698 and 696 with two lake walks above Kramsach (to the
    // Berglsteiner See, round the Reintaler See) and two from the Region
    // Seefeld (round the Weidachsee, over the Gleirschhöhe from Scharnitz).
    // Then 702 and 700 with four north-shore Lake Garda walks: Monte Brione
    // above Riva, the Ledro Trek Low, Punta Larici and San Giovanni above
    // Biacesa.
    // Then 703 and 701 with one walk from the Monferrato Astigiano: the
    // Rocchetta Tanaro natural park loop (Visit LMR).
    // Then 705 and 703 with two winter walks from the lakes of northern
    // Piedmont: Mergozzo to Montorfano along the Sentiero Azzurro and the
    // Anello Azzurro of Ameno (Distretto Turistico dei Laghi).
    // Then 707 and 705 with two Trentino walks: the Val di Fumo from Malga
    // Bissina and the Giro dei Ponti along the Noce.
    // Then 712 and 710 with the Interlaken and Locarno walks: the Blueme
    // tower, the Iseltwald panorama loop, the Muoschbachweg, the
    // Senggflueweg and the energy places of Arcegno.
    // Then 715 and 713 with three walks from the Monferrato wine hills: the
    // Treville loop (Alexala), Cassinelle to Monte del Ratto and the Colli
    // Pietrosi loop from Alfiano Natta (Provincia di Alessandria).
    // Then 716 and 714 with a winter loop in the Roero hills: the Sentiero
    // del Gioco of Santo Stefano Roero over the Rocche del Roero (Visit
    // LMR).
    // Then 722 and 720 with the first Lugano walks: the olive path to
    // Gandria, the old path from Melide to Carona, the path of the senses
    // at Vico Morcote, the San Grato botanical path, the Sentiero delle
    // meraviglie at Novaggio and Passeggiare in Capriasca.
    // Then 723 and 721 with the first Lavaux walk: the vineyards from Cully
    // by Epesses and the Dézaley to Rivaz.
    // Then 724 and 722 with the Sigriswil suspension bridge and Gummi gorge
    // loop on Lake Thun.
    // Then 725 and 723 with the hills loop in the Bois de Finges near
    // Sierre.
    // Then 726 and 724 with the Breggia gorge walk from Castel San Pietro.
    // Then 730 and 728 with four Trentino walks: the Rifugio Caldenave from
    // the Val Campelle, Monte Casale from Le Quadre, the Lago di Tret loop
    // from Tret and the shorter walk round the Lago di Tret from Plazze di
    // Tret.
    // Then 732 and 730 with the first Val d’Illiez walks: the bee trail at
    // Morgins and the Frâchette loop at Champoussin.
    // Then 733 and 731 with the first Haut-Giffre Tourisme walk:
    // Châtillon-sur-Cluses down to Cluses and back.
    // Then 735 and 733 with two Trentino walks from Madonna di Campiglio
    // APT: the Val d’Algone from Malga Nambi to Malga Movlina, and the
    // Malga Bissina dam to Passo Campo by the Lago di Campo (one way on the
    // board’s page, walked there and back).
    // Then 736 and 733 with a day section of the Sentiero Alpago Natura
    // through the Cansiglio forest (Dolomiti Bellunesi).
    // Then 737 and 734 with one Trentino walk: the Chegul loop from the
    // Passo Cimirlo on the Marzola.
    // Then 739 and 736 with two Val di Cembra walks: the coast to coast
    // from Cembra and the Lago di Valda bog from Valda.
    // Then 740 and 737 with the Ischiazza ghost village from Pradel, drawn
    // without the dead-end track to the via ferrata.
    // Then 742 and 739 with two Trentino walks from APT Fiemme Cembra: the
    // loop from Masi di Cavalese past Malga Salanzada to the Cascata di
    // Cavalese, and the short climb to the viewing terrace over the
    // Piramidi di Segonzano.
    // Then 744 and 742 with three Trentino walks from APT Valsugana e
    // Lagorai: the malghe of the upper Val Calamento, the malghe loop
    // around the Verle hill on the Vezzena plateau, and the ponds of the
    // Fontanazzo reserve at Selva di Grigno.
    // Then 745 and 743 with the Lüschersee and Glaspass loop above Thusis.
    // Then 746 and 744 with the Bisse-Neuf loop from Miège by Venthône.
    // Then 748 and 746 with the Blueme tower loop from Schwanden and the
    // woodcarvers’ trail on the Axalp.
    // Then 753 and 751 with five Trentino walks: the Passo Cinque Croci
    // from Ponte Conseria, the Lago di Erdemolo and the Rifugio Sette Selle
    // from Palù del Fersina, Monte Corno Battisti from the Sassom car park
    // and the Rifugio Maranza from the Rifugio Bindesi.
    // Then 757 and 755 with three walks on the Seefeld plateau (round the
    // Möserer See, up to the Wildmoosalm, the Hölltal loop above Reith) and
    // one above Hall (through the Baumkirchner Tal).
    // Then 760 and 758 with three APT Rovereto Vallagarina Monte Baldo
    // walks: the Forra del Lupo trench loop, the Monte Baldo peace path
    // from Polsa and the hermitage and lake of San Colombano.
    // Then 761 and 759 with the first Valle Sabbia walk: the lakeside path
    // from Idro to the Rocca d’Anfo on Lago d’Idro.
    // Then 763 and 761 with the Pastor Künzle trail at Wangs and the
    // Sargans – Mels vineyard path.
    // Then 766 and 764 with the earth pyramids of Platten and the
    // valley-floor path from Gais (Bruneck Kronplatz Tourismus), and the
    // Case di Viso loop from Pezzo above Ponte di Legno (Consorzio
    // Pontedilegno-Tonale).
    // Then 769 and 767 with three Trentino walks: the Boniprati and Malga
    // Baite loop, the Monte Macaion loop from Malga di Fondo and Malga Masi
    // and the Fravort ridge from the Rifugio Erterle.
    // Then 772 and 770 with three APT Trento walks: the Bocca dei Vaioni
    // from the Viote, Cima Marzola from the Rifugio Maranza and the Bedollo
    // multisensory path.
    // Then 776 and 774 with Bruneck batch 2 (Tourismusverein Kiens and San
    // Vigilio Dolomites).
    // Then 768 and 766 after the owner removed eight walks on 3 December
    // 2026 (data/removed-trails.json): four short South Tyrol village loops
    // (Ölberg, Kofelrunde, Schmieden, Timpfler), the Graniteurs, the Sentier
    // du Four and the Pognana Lario sculpture walk, and the curated Geotrail
    // Bulla, retired as a duplicate of osm-11814834.
    // Then 771 and 769 with two South Tyrol walks from the Antholzertal
    // tourism association: the Mittertaler Höhenweg loop above Anterselva
    // di Mezzo, and the Vogelgrand from Passo Stalle; and one Trentino walk
    // from APT Fiemme Cembra, the forest road to Malga Fraul and the
    // viewpoint over Anterivo.
    // Then 772 and 770 with one more winter walk a board keeps prepared:
    // the Lago di Carezza to the Häusler Sam hut (Eggental – Val d’Ega).
    // Then 776 and 774 with four South Tyrol walks from Eggental – Val
    // d’Ega: the forest road from the Lago di Carezza to the Häusler Sam
    // hut, the long loop at the Lago di Carezza, the Jocher farm loop above
    // Nova Levante, and the climb from the Frommer Alm to the Piazza
    // Walther mountain cinema.
    // Then 779 and 777 with two walks in the Alpbachtal (the Heimatweg
    // round Alpbach, the KulTour castles loop from Rattenberg) and one in
    // the Gailtal (up to the Khünburg ruins).
    // Then 780 and 778 with one APT Valli di Sole, Peio e Rabbi walk: Malga
    // Palù from the Fontanino.
    // Then 782 and 780 with two Trentino walks from Visit Paganella: the
    // circuit of the Lago di Andalo and the Sentiero Ardito Alberto at Fai
    // della Paganella.
    // Then 785 and 783 with three Primiero walks from APT San Martino di
    // Castrozza: the Rifugio Treviso loop in Val Canali, Rifugio Boz from
    // Rifugio Fonteghi and the Colbricon lakes from Malga Ces.
    // Then 786 and 784 with one Valle Isarco walk: the nature trail from
    // Raas around the Raiermoos biotope.
    // Then 787 and 785 with the first Gemona walk: the plain of Gemona from
    // the Silans spring to the Sclusés basin, a flat winter walk mostly on
    // quiet lanes.
    // Then 788 and 786 with one APT Val di Non walk: the castle road from
    // Dercolo to Castel Belasi.
    // Then 792 and 790 with four walks from the Tourismusverband Seefeld
    // (along the Achweg in Leutasch, into the Gaistal to the Tillfussalm,
    // past the Wildsee to the Hochleithenkopf, and the W18 forest-road walk
    // to the Wildmoosalm).
    // Then 794 and 792 with the first walks round Lienz: once round the
    // Tristacher See below the Lienz Dolomites, and the Ederplan round from
    // Stronach, which looks across at them.
    // Then 795 and 793 with the Sentiero del Sole at Limone sul Garda, out
    // on the suspended cycle path and back along the slope.
    // Then 799 and 797 with the first walks round Villach and the Faaker
    // See: the Hundsmarhof on the Villacher Alpe, the Birkenhain loop and
    // the archaeology trail at Warmbad, and the Burgarena loop from Faak.
    // Then 800 and 798 with the Sopino waterfall at Limone sul Garda, a
    // short winter walk from the lakefront.
    // Then 806 and 804 with six walks from APT Alpe Cimbra on the Folgaria,
    // Lavarone and Vigolana plateaus: Gionghi – Belvedere, the Forra del
    // Lupo to Forte Dosso delle Somme and Forte Belvedere down the Strada
    // Nuova (one way on the board’s pages, walked there and back), the
    // Piani di Bosentino and Giro del Tomazol loops, and the short
    // year-round loop from Bosentino to Castel Vigolo, mostly on quiet
    // lanes.
    // Then 809 and 807 with three more walks from Mösern on the Seefeld
    // plateau (the W30 Friedensweg winter walk round the Möserer See to the
    // Friedensglocke, the Wildmoos and Lottenseehütte loop, and the
    // Brunschkopf viewing-platform loop).
    // Then 812 and 810 with the first Val d’Anniviers walks: the historic
    // trail from St-Luc to Chandolin, the Lac Noir loop and the Roua round
    // in Grimentz.
    // Then 813 and 811 with the first walk on the Millstätter See: the
    // south-shore path from Seeboden.
    // Then 814 and 812 with the Tschiernock high round above Seeboden,
    // ending at its start (owner, 4 Dec 2026).
    // Then 815 and 813 with the first walk from the Cuneo tourist board’s
    // own site: the Sentiero dei Ciclamini loop from Macra in the Maira
    // valley.
    // Then 821 and 819 with the first walks in the Bavarian Alps (the
    // Schwarzenbach valley to the Schwarzentenn-Alm from Kreuth Klamm, the
    // level path round the Spitzingsee, the Baumgartenschneid from the
    // Alpbachtal, the Huberspitz and Gindelalm loop from Hausham, the
    // Bayrischzell high path, and the Soinsee from the Ursprungtal).
    // Then 822 and 820 with the first walk that crosses into Land Salzburg:
    // the Herzerlweg on the Katschberg.
    // Then 825 and 823 with walks in the Priental and the Ammergau Alps
    // (the Bärnsee nature trail and the Bankerlweg near Aschau im Chiemgau,
    // and the Hohe Bleick from Unternogg).
    // Then 827 and 825 with two Valle d’Aosta walks from the regional path
    // register: the Lago Blu from Blanchard and the Lago di Place Moulin to
    // Prarayer.
    // Then 829 and 827 with two Trentino walks from Madonna di Campiglio
    // APT: the year-round woodland loop to San Lorenzo above Condino in the
    // Valle del Chiese, and the Vallesinella waterfalls to Malga Brenta
    // Bassa.
    // Then 833 and 831 with four Val di Fassa and Val di Fiemme walks from
    // the SAT path register: the Rifugio Contrin from Alba, Ciampedìe from
    // Vigo di Fassa, the Pala di Santa from the Passo di Lavazè and the
    // Passo Sella from Canazei.
    // Then 836 and 834 with three walks from the SAT path register: Passo
    // Valles from Passo San Pellegrino, and the Rifugio Tuckett and the
    // Rifugio Graffer at the Grostè from Vallesinella above Madonna di
    // Campiglio.
    // Then 839 and 837 with three walks from the Hohe Tauern national-park
    // region in Carinthia: the Haritzersteig to the Bricciuskapelle and the
    // Jungfernsprung from Heiligenblut, and the 17-herbs round from Berg im
    // Drautal.
    // Then 843 and 841 with four Orobie walks from the CAI Bergamo path
    // register: the Laghi di Ponteranica, the Passo Branchino, the Rifugio
    // Gherardi and the Cima di Grem.
    // Then 844 and 842 with one walk from the SAT path register: Monte
    // Cucal from Bancoline above the Val di Fiemme.
    // Then 847 and 845 with three walks from the CAI Bergamo path register:
    // the Lago Moro from Foppolo, Monte Molinasco from San Pellegrino Terme
    // and the Piani di Artavaggio from Avolasio.
    // Then 848 and 846 with a forest round from Lavant to the Frauenbach
    // waterfall at the eastern foot of the Lienz Dolomites.
    // Then 849 and 847 with one more Orobie walk from the CAI Bergamo path
    // register: the Baita Camplano from the Colle di Zambla.
    // Then 850 and 848 with the Karlsbader Hütte from the Dolomitenhütte,
    // in the heart of the Lienz Dolomites.
    // Then 852 and 850 with two Belluno Dolomites walks on CAI waymarked
    // paths: the Rifugio Venezia under the Pelmo from Zoppè di Cadore and
    // the Rifugio Vazzoler in the Val Corpassa.
    // Then 855 and 853 with three walks in the Bergamo Prealps from the CAI
    // Bergamo path register: La Passata from Brumano, the Roccoli della
    // Passata from Strozza and Santa Maria del Misma from Sant’Ambrogio.
    // Then 857 and 855 with two Belluno Dolomites walks on CAI waymarked
    // paths: the Rifugio Coldai under the Civetta from Pecol and the
    // Rifugio Fonda Savio in the Cadini di Misurina.
    // Then 861 and 859 with four Livigno walks from Valtellina Outdoor: the
    // Forcola lakes, the Rifugio Cassana and the Alpe Federia in Val
    // Federia, and the Troi da li Tea above the village.
    // Then 862 and 860 with a Piedmont walk on a CAI waymarked path: the
    // old mule track from Sant’Ambrogio di Torino to the Sacra di San
    // Michele.
    // Then 864 and 862 with two valley walks in the Stelvio National Park
    // from Valtellina Outdoor: the Val Zebrù to the Baite Campo and the Val
    // di Rezzalo to the plain of San Bernardo.
    // Then 867 and 865 with three walks from the SAT path register: Passo
    // Alplaner and Sella di Zoccolo in the Val di Bresimo, and the Rifugio
    // Paolina and the Hirzelweg from the Passo Costalunga.
    // Then 870 and 868 with three walks from Sölden and Obergurgl in the
    // Ötztal (the winter forest road to the Stallwiesalm, the stone-pine
    // forest to the Schönwieshütte, and the old alpine path to the
    // Kleblealm).
    // Then 868 and 866 with Herrnsteig and the Tour de l'Armélaz removed
    // (owner, 9 December 2026: half on lanes; exposed and over the climb cap).
    // Then 871 and 869 with three East Tyrol mountain walks: the Zunigalm
    // above Matrei, the Tessenberger See above Heinfels and Außergschlöß in
    // the Gschlösstal.
    // Then 874 and 872 with three walks in the mountains south of Belluno
    // (the year-round Pian de le Femene loop, the Monte Pezza loop above
    // Valmorel, and the Sentiero delle Creste on the Nevegal to the Col
    // Visentin).
    // Then 876 and 874 with two summer mountain walks off the Kühtai road
    // above Oetz (the steep path to the Zwölferköpfl, and the Sattele round
    // by Marlstein and the Feldringalm).
    // Then 881 and 879 with the first Apennines walks, on paths of the
    // Abruzzo, Lazio and Molise National Park that the park opens to dogs
    // on a lead.
    // Then 901 and 899 with the first walks of the new Provence & Côte
    // d’Azur region, from the regional nature parks of the Verdon,
    // Mont-Ventoux, Sainte-Baume and Préalpes d’Azur.
    // Then 906 and 904 with five walks held only for the winter quota:
    // Pian, Penìa and Prà Repe in the Val di Fassa, the Riederstein above
    // Tegernsee and the Friedensweg above Thurn.
    // Then 966 and 964 with 60 walks on waymarked OSM/CAI paths in the
    // Aosta Valley and Piedmont (OSM west lane, batch 1).
    // Then 983 and 981 with photo-held Dolomites walks built with their
    // route map as the picture (owner, 10 December 2026).
    // Then 1043 and 1041 with 60 walks on waymarked OSM/CAI paths in the
    // Aosta Valley and Piedmont (OSM west lane, batch 2).
    // Then 1044 and 1042 with one summer walk from Sölden (the Mooserstegle
    // irrigation channel in the Windachtal).
    // Then 1059 and 1057 with fifteen photo-held Piedmont walks (Turin
    // valleys, Pinerolese, Val Susa, Canavese) published with their route
    // map (owner, 10 Dec).
    // Then 1068 and 1066 with nine walks round Ellmau, Going, Scheffau and
    // Söll below the Wilder Kaiser (one winter walk; seven with the map
    // picture until a photo comes).
    // Then 1100 and 1098 with 32 walks from the SAT path register in
    // Trentino (Vallagarina, Pasubio, Garda Trentino, Ledro, Giudicarie,
    // Vigolana), drawn from the OSM waymarked line with figures measured by
    // ORMA (OSM east lane).
    // Then 1139 and 1137 with 39 walks from the SAT path register in
    // Trentino (Valsugana, Trento and the Bondone, Fiemme, Primiero, Val di
    // Sole, Cembra and the Brenta), drawn from the OSM waymarked line with
    // figures measured by ORMA (OSM east lane).
    // Then 1145 and 1143 with six walks from Absam, Gnadenwald and Wattens
    // at the foot of the Karwendel (all with the map picture until a photo
    // comes).
    // Then 1190 and 1188 with Ligurian walks on the waymarked paths of the
    // regional path register.
    // Then 1216 and 1214 with more walks in Provence & Côte d’Azur: the
    // Luberon and Alpilles regional parks and the Département du Var’s
    // walks in the Var hills.
    // Then 1222 and 1220 with the first walks in the Monti Sibillini
    // National Park, six of the park’s own Sentieri Natura loops: Garulla,
    // Montefortino, Nocelleto, Bolognola, San Liberato and Tribbio.
    // Then 1236 and 1234 with fourteen walks round Saas-Fee, Saas-Grund,
    // Saas-Almagell and Saas-Balen (all with the map picture until a photo
    // comes).
    // Then 1242 and 1240 with six walks round Blatten bei Naters and Mund
    // above Brig (all with the map picture until a photo comes).
    // Then 1302 and 1300 with 60 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 8).
    // Then 1308 and 1306 with 6 photo-held Veneto walks built with their
    // route map (holds-veneto-1): four UM.PASUBIO paths in the Vicenza
    // prealps and two walks above Feltre.
    // Then 1311 and 1309 with three walks round Visp, Unterbäch and Bürchen
    // above the Rhône (all with the map picture until a photo comes).
    // Then 1371 and 1369 with 60 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 9).
    // Then 1374 and 1372 with the first Majella walks, on park paths the
    // Majella National Park opens to dogs on a lead: Bolognano, Macchia
    // Metola and the Rifugio Il Majo.
    // Then 1377 and 1375 with the first walks in the Modena Apennines,
    // three paths of the Emilia-Romagna path register: Ospitale to the
    // Passo della Croce Arcana and to the Passo del Colombino, and
    // Barigazzo to Monte Cantiere.
    // Then 1437 and 1435 with 60 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 10).
    // Then 1439 and 1437 with the first walks in the Piacenza Apennines,
    // two paths of the Emilia-Romagna path register in the upper Nure
    // valley: Gambaro to Monte Carevolo and Selva to Pertuso past the Selva
    // waterfalls.
    // Then 1443 and 1441 with four more paths of the Emilia-Romagna path
    // register in the western Parma Apennines: Lagdei to the Bocchetta del
    // Tavola, the Passo del Chiodo to the Sella del Penna, Careno to Monte
    // Santa Cristina and Corchia to the Termine del Gatto.
    // Then 1450 and 1448 with seven walks in the UNESCO Biosphäre Entlebuch
    // round Sörenberg, Flühli, Bramboden, Gfellen and Heiligkreuz (all with
    // the map picture until a photo comes).
    // Then 1454 and 1452 with four walks in the Gantrisch park: the
    // Gurnigel pass, the Ochsen and the Sense floodplain at Guggersbach
    // (all with the map picture until a photo comes).
    // Then 1461 and 1459 with more Apennines walks on paths of the Abruzzo,
    // Lazio and Molise National Park open to dogs on a lead: Civitella
    // Alfedena, Aschi Alto, Villavallelonga, Gioia dei Marsi, Barrea and
    // Scanno.
    // Then 1467 and 1465 with the first walks in the Parma and Reggio
    // Apennines, six paths of the Emilia-Romagna path register: Lagdei to
    // the Sella del Braiola, the Lago Santo, Schia to Monte Nocellara,
    // Capriglio to Monte di Botta, Ramiseto to Monte Segalari and the Lago
    // Calamone.
    // Then 1527 and 1525 with 60 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 11).
    // Then 1548 and 1546 with 23 photo-held Trentino walks built with their
    // route map (holds-trentino-1).
    // Then 1608 and 1606 with 60 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 12).
    // Then 1612 and 1610 with four paths of the Emilia-Romagna path
    // register in the Ceno, Arda and upper Taro valleys: the Passo del
    // Pelizzone to Monte Lama, Monte Moria to the Fontana delle Croci,
    // Dadomo to Luneto and the Chalet Molinatico to Monte Borraccia.
    // Then 1617 and 1615 with the first walks in the Foreste Casentinesi
    // National Park: the spring of the Arno, the Acquacheta waterfall, the
    // Mulattiera del Granduca, Il Crocione and Casanova dell’Alpe, on CAI
    // paths.
    // Then 1677 and 1675 with 60 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 13).
    // Then 1682 and 1680 with five more walks round Ellmau, Going, Scheffau
    // and Söll below the Wilder Kaiser (all with the map picture until a
    // photo comes).
    // Then 1695 and 1693 with walks on the CAI paths of the Lombard
    // pre-Alps between the lakes.
    // Then 1700 and 1698 with five more walks in the Foreste Casentinesi
    // National Park: Premilcuore to Piansegni, Bocconi past the Brusia
    // waterfall to Monte Mandria, Gamberali to the Colla del Pretagnolo,
    // and Fiumicello to the Poggio di Coloreto and past the Mengozzi mill
    // to the Colla di Pian di Mezzano.
    // Then 1715 and 1713 with 15 walks held for a commune lead-and-muzzle
    // rule and built with a muzzle line (owner, 11 Dec 2026), on CAI and
    // SAT paths in Veneto, Trentino and Friuli, drawn from the OSM
    // waymarked line with figures measured by ORMA.
    // Then 1719 and 1717 with Ligurian walks on the waymarked paths of the
    // regional path register.
    // Then 1723 and 1721 with four more walks in the Foreste Casentinesi
    // National Park, in the upper Bidente valley: Fiumari to San Paolo in
    // Alpe, Campigna past the Villaneta hut, the Passo dei Tre Faggi to the
    // Poggio Palaio and Spescia to the Poggio Montironi.
    // Then 1725 and 1723 with Ligurian walks on the waymarked paths of the
    // regional path register.
    // Then 1733 and 1731 with 8 photo-held Lombardy walks built with their
    // route map (holds-lombardy-1): Sarnico to the Croce di Predore, two in
    // the Alto Garda Bresciano park, three in Valle Camonica, and the Val
    // Sanguigno and Curone walks from in-Lombardia.
    // Then 1735 and 1733 with a loop from Bellwald into the Fieschertal and
    // the Kneipp path at Blitzingen in the Goms (both with the map picture
    // until a photo comes).
    // Then 1741 and 1739 with the first six walks from the Pinzgau in the
    // Hohe Tauern National Park region of Land Salzburg: the
    // Trattenbachtal, the Smaragdweg, two Neukirchen winter walks, the
    // Plattenkogel from the Finkau and the Feldereralm above Rauris (all
    // with the map picture until a photo comes).
    // Then 1746 and 1744 with four walks in the Wildschönau and the
    // Lebenberg round from Kitzbühel (all with the map picture until a
    // photo comes).
    // Then 1754 and 1752 with more photo-held Dolomites walks built with
    // their route map as the picture (owner, 10 December 2026).
    // Then 1758 and 1756 with four walks in the Romagna Apennines: the Lago
    // Pontini to Monte Comero, Riti above Bagno di Romagna, Falera under
    // Monte Fumaiolo, and Scarzana past the Gigante del Tramazzo.
    // Then 1763 and 1761 with the first walks around the Corno alle Scale,
    // five paths of the Emilia-Romagna path register: Pian d’Ivo and the
    // Rifugio Segavecchia to the Sboccata dei Bagnadori, Pianaccio to the
    // Bocca delle Tese, Vidiciatico to the Croce dei Colli, and Granaglione
    // above Porretta Terme.
    // Then 1791 and 1789 with walks on the CAI paths of the Apuan Alps and
    // the Garfagnana.
    // Then 1850 and 1848 with 59 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 3).
    // Then 1906 and 1904 with 56 walks on waymarked OSM/CAI paths in
    // Piedmont and Lombardy (OSM west lane, batch 4).
    // Then 1963 and 1961 with 57 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 5).
    // Then 1986 and 1984 with more walks in Provence & Côte d’Azur, from
    // the Luberon, Alpilles, Sainte-Baume, Verdon, Mont-Ventoux and
    // Préalpes d’Azur regional parks and the Département du Var.
    // Then 2041 and 2039 with 55 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 6).
    // Then 2100 and 2098 with 59 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 7).
    // Then 2149 and 2147 with Ligurian walks on the waymarked paths of the
    // regional path register.
    // Then 2164 and 2162 with more walks in Provence & Côte d’Azur, from
    // the Département des Alpes-Maritimes’ Randoxygène network in the hills
    // behind the Riviera and the upper valleys.
    // Then 2182 and 2180 with more walks in Provence & Côte d’Azur:
    // Randoxygène walks in the Alpes-Maritimes and waymarked routes in the
    // hills and on the coast of the Bouches-du-Rhône, the Var and the Pays
    // de Grasse.
    // Then 2223 and 2221 with 41 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 14).
    // Then 2282 and 2280 with 59 walks on waymarked OSM/CAI paths in
    // Piedmont and Lombardy (OSM west lane, batch 15).
    // Then 2305 and 2303 with 25 walks from the SAT path register in
    // Trentino (Val di Non, Val di Sole and Val di Fassa), drawn from the
    // OSM waymarked line with figures measured by ORMA (OSM east lane).
    // Then 2319 and 2317 with 14 photo-held Veneto and Dolomites walks
    // built with their route map (holds-veneto-2): four in the Vicenza
    // prealps, two on the Asiago plateau, one in the Catena delle Tre
    // Croci, two in Val di Zoldo, four under the Marmolada and one at
    // Arabba.
    // Then 2405 and 2403 with Ligurian walks on the waymarked paths of the
    // regional path register.
    // Then 2453 and 2451 with 48 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 16).
    // Then 2480 and 2478 with 28 walks on CAI Friuli Venezia Giulia paths
    // (Carso, Natisone valleys, Valcellina, Piancavallo, Carnia, Canal del
    // Ferro and Tarvisio), drawn from the OSM waymarked line with figures
    // measured by ORMA and the path pages' own one-way figures (OSM east
    // lane).
    // Then 2515 and 2513 with 35 walks on waymarked OSM/CAI paths in
    // Lombardy (OSM west lane, batch 17).
    // Then 2553 and 2551 with 38 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 18).
    // Then 2554 and 2552 with the first Obwalden walk, the Haldimattstock
    // loop from Glaubenbielen above Giswil (map picture until a photo
    // comes).
    // Then 2557 and 2555 with three walks in the Bernese Oberland: the
    // Bussalp above Grindelwald, the Brünig pass and Hohfluh, and
    // Unterstock above Innertkirchen (all with the map picture until a
    // photo comes).
    // Then 2566 and 2564 with nine photo-held Lombardy walks built with
    // their route map (holds-lombardy-2)
    // Then 2568 and 2566 with two more walks above Bagno di Romagna: the
    // Partisan Janosik loop at Strabatenza and La Strada to Metato.
    // Then 2594 and 2592 with 26 walks on waymarked OSM/CAI paths in
    // Lombardy (OSM west lane, batch 19).
    // Then 2614 and 2612 with 20 photo-held Trentino walks built with their
    // route map (holds-trentino-2).
    // Then 2616 and 2614 with two East Tyrol hut walks: the Porzehütte
    // above Obertilliach and the Lucknerhütte below the Großglockner.
    // Then 2651 and 2649 with 35 walks on CAI and SAT waymarked paths that
    // no published register lists (Trentino, Belluno, Vicenza, Verona,
    // Treviso, Pordenone and Udine), drawn from the OSM waymarked line with
    // all figures measured by ORMA (OSM east lane).
    // Then 2663 and 2661 with 12 photo-held Trentino walks built with their
    // route map (holds-trentino-3).
    // Then 2667 and 2665 with four walks built under the owner’s calls of
    // 14 December: Braunwald – Nussbüel (Glarus), Grindelwald – Aellfluh –
    // Bort and the Kugelweg from Reuti (Bernese Oberland) and the Foisching
    // winter walk from Niederau (Wildschönau), all with the map picture
    // until a photo comes.
    // Then 2685 and 2683 with more photo-held South Tyrol and Trentino
    // walks built with their route map as the picture (owner, 10 December
    // 2026) and three walks the owner released on 14 December 2026.
    // Then 2740 and 2738 with 55 walks on waymarked OSM/CAI paths in the
    // Emilia-Romagna Apennines (Apennines OSM batch 1).
    // Then 2784 and 2782 with more walks in Provence & Côte d’Azur:
    // Randoxygène routes in the Alpes-Maritimes hills and the hills round
    // Digne, the Duyes and Asse valleys, the Annot sandstone country and
    // the Luberon edge of the Alpes-de-Haute-Provence.
    // Then 2791 and 2789 with seven photo-held Piedmont and Aosta Valley
    // walks (Canavese, Monviso park, Monferrato Astigiano, Gressoney)
    // published with their route map (owner, 10 Dec).
    // Then 2829 and 2827 with 38 walks on CAI paths from Veneto's regional
    // list of alpine paths (Pasubio, Val Posina, Val d'Astico, Tonezza,
    // Agordino, Cadore, Ampezzo, Zoldo and Comelico), drawn from the OSM
    // waymarked line with figures measured by ORMA (OSM east lane).
    // Then 2845 and 2843 with more photo-held South Tyrol, Trentino and
    // Belluno walks built with their route map as the picture (owner, 10
    // December 2026), and two walks the coordinator settled on 14 December
    // 2026.
    // Then 2877 and 2875 with more walks in the Alpes-de-Haute-Provence:
    // the hills round Digne and Sisteron, the Montagne de Lure foothills,
    // the Verdon lakes and the Annot sandstone country.
    // Then 2937 and 2935 with 60 walks on waymarked FFRandonnée and
    // département paths in Haute-Savoie, Savoie, Isère, Hautes-Alpes and
    // Alpes-de-Haute-Provence (OSM French Alps lane, batch 1).
    // Then 2944 and 2942 with Ligurian walks on the waymarked paths of the
    // regional path register.
    // Then 2953 and 2951 with more walks in Provence & Côte d’Azur:
    // waymarked routes in the Verdon, the Var hills, the Pays de Grasse and
    // the Bouches-du-Rhône.
    // Then 3013 and 3011 with 60 walks on waymarked FFRandonnée and
    // département paths in Haute-Savoie, Savoie, Isère, Hautes-Alpes and
    // Alpes-de-Haute-Provence (OSM French Alps lane, batch 2).
    // Then 3037 and 3035 with twenty-four photo-held French Alps walks
    // (Hautes-Alpes, Écrins, Bauges, Tarentaise and Maurienne) published
    // with their route map (owner, 10 Dec).
    // Then 3039 and 3037 with more walks in Provence & Côte d’Azur: the
    // routes of the Parc national des Calanques above Marseille and Cassis,
    // and the lavender plateau of Mison.
    // Then 3021 and 3019 after removing 18 walks that duplicated older live walks;
    // each old address now opens the walk it repeated (14 and 16 Dec).
    // Then 3058 and 3056 with walks on the CAI paths of the Lombard
    // pre-Alps between the lakes.
    // Then 3117 and 3115 with 59 walks on waymarked FFRandonnée and
    // département paths in Haute-Savoie, Savoie, Isère and Hautes-Alpes
    // (OSM French Alps lane, batch 4).
    // Then 3139 and 3137 with twenty-two photo-held walks from the French
    // Alps and the Alpi Marittime (Vanoise, Vercors, Haute-Savoie,
    // Haut-Verdon, Ubaye, Valberg, Valle Gesso, Valle Pesio, Val Tanaro)
    // published with their route map (owner, 10 Dec).
    // Then 3192 and 3190 with 53 walks on waymarked FFRandonnée and
    // département paths in Haute-Savoie, Savoie, Isère and Hautes-Alpes
    // (OSM French Alps lane, batch 3b).
    // Then 3275 and 3273 with walks on the CAI paths of the Tuscan
    // Apennines and foothills.
    // Then 3288 and 3286 with more walks in Provence & Côte d’Azur: the
    // wooded hills of the Provence Verte in the Var, from the Sainte-Baume
    // to the Bessillon, and the oak woods of Thèze.
    // Then 3300 and 3298 with twelve photo-held French walks (Hautes-Alpes,
    // Drôme, Vercors, Tarentaise and Maurienne) published with their route
    // map (owner, 10 Dec).
    // Then 3309 and 3307 with nine photo-held Liguria walks built with
    // their route map as the picture (owner, 10 December 2026): Monte
    // Carmo, Passo Fruia, Bric La Masca, the Lische of Prà, the Rampon
    // stele, Creto, Monte Gottero, the Cinque Terre ridge and Monte
    // Bignone.
    // Then 3335 and 3333 with 26 walks on waymarked FFRandonnée and
    // département paths in Savoie, Isère and Hautes-Alpes (OSM French Alps
    // lane, batch 5).
    // Then 3348 and 3346 with more photo-held Trentino walks built with
    // their route map as the picture (owner, 10 December 2026), the Malga
    // Costa winter walk and the Dal Po al Monferrato stage 1B the lane
    // settled on 15 December 2026.
    // Then 3377 and 3375 with 29 walks on waymarked FFRandonnée and
    // département paths in Haute-Savoie, Savoie, Isère and Hautes-Alpes
    // (OSM French Alps lane, batch 6).
    // Then 3374 and 3372 with 39 walks from the SAT path register in
    // Trentino (Valsugana, Trento and the Bondone, Fiemme, Primiero, Val di
    // Sole, Cembra and the Brenta), drawn from the OSM waymarked line with
    // figures measured by ORMA (OSM east lane).
    // Then 3373 and 3371 without Santo Stefano d'Aveto to Passo della Roncalla,
    // a duplicate of the Monte Maggiorasca walk (redirects there).
    // Then 3384 and 3382 with more walks in Provence & Côte d’Azur: the
    // hills of the Vaucluse, from the Luberon and the Monts de Vaucluse to
    // the Dentelles and the foot of the Ventoux.
    // Then 3398 and 3396 with fourteen photo-held Swiss walks built with
    // their route map (holds-switzerland-1): Heiligenschwendi, Saanenmöser,
    // Kandersteg, Trun, Vella, Surcuolm, Rueun, Schwanden, Oberhofen,
    // Bönigen, Mathon, Malvaglia and Nante.
    // Then 3411 and 3409 with thirteen Swiss walks held only for a photo,
    // built with their route map: the Selvasecca reserve on the Lucomagno,
    // four walks at Grimmialp and Riedli in the Diemtigtal, the
    // Montecenerino, the Cascata del Botto and the San Zeno trail in
    // Ticino, Wilerallmi – Oberbärgli above Lake Thun, the Guschachopf and
    // the Chapfensee in Heidiland, and two loops at Chandolin.
    // Then 3412 and 3410 with 1 walk on a CAI waymarked path that no
    // published register lists (OSM east lane)
    // Then 3467 and 3465 with 55 walks on waymarked OSM/CAI paths in the
    // Emilia-Romagna Apennines (Apennines OSM batch 2).
    // Then 3483 and 3481 with walks on the CAI paths of the Tuscan
    // Apennines and foothills.
    // Then 3494 and 3492 with 11 walks on numbered red-and-white CAI paths
    // that carry a CAI grade (owner, 15 Dec: graded paths count as official
    // CAI paths), drawn from the OSM line with all figures measured by ORMA
    // (OSM east lane)
    // Then 3497 and 3495 with 3 walks on the purple-and-white paths of the
    // Attimis and Faedis path map, the communes’ own network (owner rule of
    // 15 Dec: a commune page names the route), drawn from the OSM line with
    // all figures measured by ORMA (OSM east lane)
    // Then 3509 and 3507 with walks on the CAI paths of the Tuscan
    // Apennines and foothills.
    // Then 3510 and 3508 with 1 walk on SAT register paths (OSM east lane)
    // Then 3517 and 3515 with walks on the CAI paths of the Tuscan
    // Apennines and foothills.
    // Then 3518 and 3516 with 1 walk on a path of the Veneto list of alpine
    // paths (DGR 952/2016), drawn from the OSM line with all figures
    // measured by ORMA (OSM east lane)
    // Then 3541 and 3539 with walks on the CAI paths of the Tuscan
    // Apennines and foothills.
    // Then 3556 and 3554 with more walks in Provence & Côte d’Azur: the red
    // rocks of the Estérel above the sea, and the lakes and oak woods of
    // the Pays de Fayence.
    // Then 3558 and 3556 with two photo-held Upper Engadin walks built with
    // their route map (holds-leftovers-1): the Gravatscha floodplain loop
    // at Bever and the La Punt – Madulain forest nature trail.
    // Then 3576 and 3574 with 18 walks on waymarked OSM/CAI paths in the
    // Umbria–Marche Apennines (Apennines OSM batch 3).
    // Then 3582 and 3580 with walks on the CAI paths of the Tuscan
    // Apennines and foothills.
    // Then 3642 and 3640 with 60 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 20).
    // Then 3702 and 3700 with 60 walks on waymarked OSM/CAI paths in
    // Piedmont and Lombardy (OSM west lane, batch 21).
    // Then 3707 and 3705 with more walks in Provence & Côte d’Azur: the
    // cork-oak hills of the Maures and the wild capes of the Saint-Tropez
    // peninsula.
    // Then 3723 and 3721 with 16 photo-held walks in the Austrian and
    // Bavarian Alps built with their route map (holds-austria-bavaria-1):
    // Kitzbühel, the Wipptal, the Alpbachtal, the Ötztal, five in
    // Carinthia, four in East Tyrol and three round Tegernsee and
    // Schliersee.
    // Then 3782 and 3780 with 59 walks on CAI waymarked paths in Lazio,
    // Abruzzo and Molise, measured by ORMA on the OpenStreetMap line
    // Then 3785 and 3783 with more walks in Provence & Côte d’Azur: the
    // perched villages and forest hills of the Pays de Fayence.
    // Then 3809 and 3807 with 24 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 22).
    // Then 3844 and 3842 with 35 walks on waymarked OSM/CAI paths in the
    // Umbria–Marche Apennines (San Vicino, Frasassi, Fabriano) (Apennines
    // OSM batch 4).
    // Then 3850 and 3848 with more walks in Provence & Côte d’Azur: the
    // fire tracks and chestnut woods of the Maures above the Hyères
    // islands.
    // Then 3910 and 3908 with 60 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 23).
    // Then 3970 and 3968 with 60 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 24).
    // Then 4030 and 4028 with 60 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 25).
    // Then 4072 and 4070 with 42 walks on CAI waymarked paths in Abruzzo,
    // Lazio and Molise, measured by ORMA on the OpenStreetMap line
    // Then 4093 and 4091 with walks on the CAI paths of the Tuscan
    // Apennines.
    // Then 4103 and 4101 with walks on the CAI paths of the Apuan Alps, the
    // Lunigiana and the Garfagnana.
    // Then 4162 and 4160 with 59 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 26).
    // Then 4222 and 4220 with 60 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 27).
    // Then 4226 and 4224 with more walks in Provence & Côte d’Azur: the
    // upper Var, the Tinée and the hills behind Nice.
    // Then 4246 and 4244 with 20 walks on CAI waymarked paths in Lazio and
    // the Majella, measured by ORMA on the OpenStreetMap line
    // Then 4251 and 4249 with walks on the CAI paths of the Tuscan
    // mountains.
    // Then 4258 and 4256 with Ligurian walks on the waymarked paths of the
    // regional path register.
    // Then 4283 and 4281 with 25 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 28).
    // Then 4331 and 4329 with 48 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 30).
    // Then 4354 and 4352 with more walks in Provence & Côte d’Azur: day
    // stretches of the GR routes in the Alpes-Maritimes hills and
    // mountains.
    // Then 4414 and 4412 with 60 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 31).
    // Then 4440 and 4438 with 26 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 32).
    // Then 4482 and 4480 with walks on the CAI paths of the Piacenza and
    // Parma Apennines.
    // Then 4504 and 4502 with more walks in Provence & Côte d’Azur: day
    // stretches of the GR routes in Haute-Provence, the Haut-Var, the
    // Verdon and the Sainte-Victoire.
    // Then 4537 and 4535 with 33 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 33).
    // Then 4552 and 4550 with Ligurian walks on the waymarked paths of the
    // regional path register.
    // Then 4606 and 4604 with 54 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 34).
    // Then 4616 and 4614 with 10 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 35).
    // Then 4632 and 4630 with 16 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 36).
    // Then 4657 and 4655 with 25 walks on waymarked OSM/CAI paths in the
    // Aosta Valley, Piedmont and Lombardy (OSM west lane, batch 29).
    // Then 4660 and 4658 with 3 walks on waymarked OSM/CAI paths in
    // Lombardy (OSM west lane, batch 37).
    // Then 4690 and 4688 with more walks in Provence & Côte d’Azur: day
    // stretches of the GR routes in the Roya, the Préalpes d’Azur,
    // Haute-Provence, the Var and the Calanques.
    // Then 4696 and 4694 with 6 walks on CAI waymarked paths in Lazio,
    // measured by ORMA on the OpenStreetMap line
    // Then 4725 and 4723 with 29 walks on waymarked FFRandonnée and
    // département paths in Drôme and Hautes-Alpes (OSM French Alps lane,
    // batch 7).
    // Then 4747 and 4745 with 22 walks on waymarked FFRandonnée and
    // département paths in Haute-Savoie, Savoie and Isère (OSM French Alps
    // lane, batch 8).
    // Then 4752 and 4750 with more walks in Provence & Côte d’Azur: day
    // stretches of the GR routes in the Alpilles and Haute-Provence.
    // Then 4811 and 4809 with 59 walks on waymarked FFRandonnée and
    // département paths in Haute-Savoie, Savoie, Isère and Hautes-Alpes
    // (OSM French Alps lane, batch 9).
    // Then 4834 and 4832 with 23 walks on waymarked OSM/CAI paths in the
    // Emilia-Romagna Apennines (Apennines OSM batch 6).
    // Then 4851 and 4849 with 17 walks on CAI waymarked paths in Lazio,
    // measured by ORMA on the OpenStreetMap line
    // Then 4869 and 4867 with 18 walks on CAI waymarked paths in Lazio,
    // measured by ORMA on the OpenStreetMap line
    // Then 4881 and 4879 with 12 walks on CAI waymarked paths in Lazio,
    // measured by ORMA on the OpenStreetMap line
    // Then 4941 and 4939 with 60 walks on waymarked FFRandonnée and
    // département paths in Haute-Savoie, Savoie, Isère and Hautes-Alpes
    // (OSM French Alps lane, batch 10).
    // Then 5001 and 4999 with 60 walks on waymarked FFRandonnée and
    // département paths in Haute-Savoie, Savoie, Isère and Hautes-Alpes
    // (OSM French Alps lane, batch 11).
    // Then 5061 and 5059 with 60 walks on waymarked FFRandonnée and
    // département paths in Haute-Savoie, Savoie, Isère and Hautes-Alpes
    // (OSM French Alps lane, batch 12).
    // Then 5072 and 5070 with 11 walks on waymarked FFRandonnée and
    // département paths in Savoie and Isère (OSM French Alps lane, batch
    // 13).
    // Then 5086 and 5084 with 14 walks on waymarked paths in the Bavarian
    // Alps, measured by ORMA on the OpenStreetMap line
    // Then 5108 and 5106 with 22 waymarked walks in Valais and Vaud (Swiss
    // batch 1).
    // Then 5141 and 5139 with 33 walks on waymarked paths in Carinthia,
    // measured by ORMA on the OpenStreetMap line
    // Then 5159 and 5157 with 18 walks on waymarked paths in the Tyrol,
    // measured by ORMA on the OpenStreetMap line
    // Then 5184 and 5182 with 25 walks on waymarked OSM/CAI paths in the
    // Umbrian Apennines (Apennines OSM batch 5).
    // Then 5205 and 5203 with 21 walks on waymarked OSM/CAI paths in the
    // northern and central Apennines (Apennines OSM batch 7).
    // Then 5220 and 5218 with Ligurian walks on the waymarked paths of the
    // regional path register.
    // Then 5223 and 5221 with walks on the CAI paths of the Tuscan
    // mountains.
    // Then 5246 and 5244 with 23 walks on waymarked paths in the Lungau,
    // the Pongau and at St. Gilgen, measured by ORMA on the OpenStreetMap
    // line
    // Then 5279 and 5277 with 33 waymarked walks in northern Switzerland
    // (Swiss north batch 1).
    // Then 5330 and 5328 with 51 waymarked walks in Valais, Vaud and
    // Fribourg (Swiss batches 2 and 3).
    // Then 5354 and 5352 with 24 walks on waymarked OSM/CAI paths in the
    // northern and central Apennines (Apennines OSM batches 8 and 9).
    // Then 5382 and 5380 with walks on the waymarked paths of Liguria and
    // Tuscany.
    // Then 5422 and 5420 with 9 walks on waymarked paths in the Tyrol and
    // Carinthia, measured by ORMA on the OpenStreetMap line
    // Then 5460 and 5458 with 38 waymarked walks in northern Switzerland
    // (Swiss batch 2).
    // Then 5479 and 5477 with 19 waymarked walks in Valais, Vaud and
    // Fribourg (Swiss batch 4).
    expect(catalogue).toHaveLength(5479);
    expect(currentSiteTrails(catalogue)).toHaveLength(5477);
  });

  test('requires the artwork the public trail page needs',()=>{
    expect(isCurrentSiteTrail({id:'public',imageIcon:'card.jpg',heroImage:'hero.jpg'})).toBe(true);
    expect(isCurrentSiteTrail({id:'draft',imageIcon:'',heroImage:''})).toBe(false);
    expect(isCurrentSiteTrail({id:'intake',imageIcon:'card.jpg',heroImage:'hero.jpg',publicRecordPresent:false})).toBe(false);
  });
});
