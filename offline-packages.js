(function(){
  'use strict';

  // Every trail with a package under offline/packages/: the two pilots and
  // each Verified trail. Written by scripts/build-offline-packages.js from the
  // manifests; do not edit the block by hand.
  // <offline-package-registry>
  const PACKAGE_NAMES = {
    'ahrntal-escursione-rifugio-ponte-di-ghiaccio': "Lake Neves to the Ponte di Ghiaccio hut",
    'ahrntal-raschtl-waterfall': "To the Raschtl waterfall above Mühlwald",
    'ahrntal-sentiero-del-conte-cadipietra': "Count’s path above Steinhaus",
    'ahrntal-sentiero-panoramico-cadipietra': "Steinhaus panoramic path",
    'albiano-biotopo-monte-barco': "The wetlands of Monte Barco above Albiano",
    'albiano-lago-di-santa-colomba': "Up to the Lago di Santa Colomba from Albiano",
    'alleghe-dolomiti-in-miniatura': "Dolomites in Miniature, San Tomaso Agordino",
    'alpago-natura-candaglia': "Archeton to Ceresera in the Cansiglio forest",
    'alpbachtal-alpbacher-heimatweg': "The Heimatweg loop round Alpbach",
    'alpbachtal-berglsteiner-see': "Up to the Berglsteiner See",
    'alpbachtal-kultour-burgenweg': "The KulTour castles loop from Rattenberg",
    'alpbachtal-reintalersee-kramsach': "Round the Reintaler See",
    'alpe-siusi': "Alpe di Siusi Meadow Loop",
    'alpes-de-haute-provence-canal-de-l-adroit-colmars': "Canal de l’Adroit loop from Colmars",
    'alpes-de-haute-provence-les-metairies': "Les Métairies loop from La Condamine",
    'alpes-de-haute-provence-les-vistes-fouillouse': "Les Vistes loop from Fouillouse",
    'alpes-de-haute-provence-sentier-de-la-rochaille': "Sentier de la Rochaille from Meyronnes",
    'alpes-maritimes-col-d-anelle': "Col d’Anelle from Saint-Dalmas-le-Selvage",
    'altabadia-colfosco-rifugio-puez': "Colfosco to the Rifugio Puez",
    'altabadia-da-furnacia-a-la-crusc': "Furnacia – La Crusc",
    'altabadia-da-la-val-ai-prati-di-rit': "La Val – Prati di Rit",
    'altabadia-da-pederoa-ai-masi-picedac-aiarei-e-costa-fino-a-pederoa': "Pederoa – Picedac – Costa",
    'altabadia-da-san-cassiano-al-pralongia-fino-a-corvara': "San Cassiano – Pralongiá – Corvara",
    'altabadia-escursione-corvara-colfosco': "Corvara – Colfosco",
    'altabadia-escursione-corvara-la-villa': "Corvara – La Villa",
    'altabadia-escursione-da-la-villa-al-lago-lech-da-sompunt': "La Villa – Lech da Sompunt",
    'altabadia-passeggiata-borest-cascate-del-pisciadu': "Borest – Pisciadú waterfall",
    'altabadia-sentiero-degli-artisti-tru-di-artisc': "Tru di artisć",
    'altogarda-alveo-lago-bondo': "Bondo lake-bed loop from Pertica above Vesio",
    'altogarda-nasce-formaggio-tombea': "Cima Rest, where Tombea cheese is made",
    'altogarda-pini-silvestri-armo': "The Scots pines of Armo and the Messane meadows",
    'altogarda-santuario-montecastello': "Tignale to the Montecastello sanctuary",
    'altogarda-valle-cartiere': "Valle delle Cartiere, the paper-mill valley",
    'altopiano-della-vigolana-sat-e429-rifugio-maranza': "Rifugio Maranza from Vigolo Vattaro",
    'altopiano-della-vigolana-sat-e437-piani-di-vigo': "Piani di Vigo from Vigolo Vattaro - Sabbionare",
    'altopiano-della-vigolana-sat-e438-pra-grant': "Prà Grant from Vigolo Vattaro - Sabbionare",
    'amblar-don-sat-o531-ex-malga-di-amblar-bivacco': "Ex Malga di Amblar - Bivacco from Amblar",
    'ampezzo-cai-238-rifugio-tita-piaz': "Sentiero degli Alpini loop from Rifugio Tita Piaz",
    'anniviers-chandolin-lac-noir-illsee': "From Chandolin to the Lac Noir and the Illsee",
    'anniviers-grimentz-giro-di-roua': "The Roua round in Grimentz",
    'anniviers-st-luc-chandolin-sentier-historique': "The historic trail from St-Luc to Chandolin",
    'antholz-mittertaler-hoehenweg-loop': "The Antholz Mittertal high walk loop",
    'antholz-vogelgrand-passo-stalle': "The Vogelgrand from Passo Stalle",
    'aosta-ampaillan-sainte-colombe': "Sainte-Colombe from Ampaillan",
    'aosta-arcesaz-cappella-di-san-giacomo': "Cappella di San Giacomo from Arcésaz",
    'aosta-ayez-genevrey': "Genevrey from Ayez",
    'aosta-bachod-dessus-rumiod': "Rumiod from Bachod Dessus",
    'aosta-barmasc-col-pillonet': "Col Pillonet from Barmasc",
    'aosta-baulin-glacier': "Glacier from Baulin",
    'aosta-baulin-mont-colombo': "Mont-Colombo from Baulin",
    'aosta-blanchard-lago-blu': "Lago Blu from Blanchard (Val d’Ayas)",
    'aosta-bois-de-grillet-chapelle-de-saint-grat': "Chapelle de Saint-Grat from Bois de Grillet",
    'aosta-brengon-lago-pilaz': "Lago Pilaz from Brengon",
    'aosta-brusson-fontaines-de-goillaz': "Fontaines de Goillaz from Brusson",
    'aosta-buillet-colle-della-croce': "Colle della Croce from Buillet",
    'aosta-buillet-testa-d-arpy': "Testa d'Arpy from Buillet",
    'aosta-champagnole-pont-dael': "Pont d’Ael from Champagnole",
    'aosta-champcartanaz-san-pantaleone': "San Pantaleone from Champcartanaz",
    'aosta-champlong-dessous-proraye': "Prorayé from Champlong Dessous",
    'aosta-champoluc-cascata-mascognaz': "Champoluc – Mascognaz waterfall",
    'aosta-champoluc-san-grato': "San Grato from Champoluc",
    'aosta-chateau-cappella-di-santa-maria-maddalena': "Cappella di Santa Maria Maddalena from Château",
    'aosta-chatellair-cappella-di-santa-margherita': "Cappella di Santa Margherita from Châtellair",
    'aosta-chenaux-moulin': "Moulin from Chenaux",
    'aosta-dalley-bou-di-baou': "Bou di Baou from Dalley",
    'aosta-dzoi-severoi-punta-oilletta': "Punta Oilletta from Dzoi Severoi",
    'aosta-echarlod-superiore-cappella-di-santa-maria-maddalena': "Cappella di Santa Maria Maddalena from Echarlod superiore",
    'aosta-echarlod-superiore-vedun': "Vedun from Echarlod superiore",
    'aosta-epinel-cappella-di-saint-pantaleon': "Cappella di Saint Pantaleon from Epinel",
    'aosta-essuez-souches': "Souches from Essuez",
    'aosta-eternod-dessus-monte-paglietta': "Monte Paglietta from Éternod-Dessus",
    'aosta-etroubles-ru-cerisey': "Ru Cerisey from Étroubles",
    'aosta-faucille-san-grato': "San Grato from Faucille",
    'aosta-fontarin-anticima-del-monte-meabe': "Anticima del Monte Meabé from Fontarin",
    'aosta-fossaz-cerlogne': "Cerlogne from Fossaz",
    'aosta-frebouge-giue-damon': "Giué Damon from Frébouge",
    'aosta-frebouge-pas-entre-deux-sauts': "Pas-Entre-Deux-Sauts from Frébouge",
    'aosta-gerbore-lago-di-joux': "Lago di Joux from Gerbore",
    'aosta-gimillan-tsavanis': "Tsavanis from Gimillan",
    'aosta-goilles-dessus-facette': "Facette from Goilles Dessus",
    'aosta-issologne-arlod': "Arlod from Issologne",
    'aosta-kiriaz-arpy': "Arpy from Kiriaz",
    'aosta-l-outre-pont-lyveroulaz': "Lyveroulaz from L'Outre-Pont",
    'aosta-la-barmaz-santuario-di-clavalite': "Santuario di Clavalité from La Barmaz",
    'aosta-la-palud-rifugio-pavillon': "Rifugio Pavillon from La Palud",
    'aosta-la-pissine-ermitage-de-saint-grat': "Ermitage de Saint-Grat from La Pissine",
    'aosta-la-servaz-valtournenche': "Valtournenche from La Servaz",
    'aosta-la-ville-dortoir-alpe-baravex': "Dortoir Alpe Baravex from La Ville",
    'aosta-le-cornu-boussolaz': "Boussolaz from Le Cornu",
    'aosta-le-creton-l-arp-du-bois': "L'Arp-du-Bois from Le Créton",
    'aosta-le-creton-nostra-signora-d-oropa': "Nostra Signora d'Oropa from Le Créton",
    'aosta-le-loz-manda-desot': "Manda Desot from Le Loz",
    'aosta-le-moulin-cortinaz-superiore': "Cortinaz Superiore from Le Moulin",
    'aosta-le-thumel-rifugio-gian-federico-benevolo': "Rifugio Gian Federico Benevolo from Le Thumel",
    'aosta-les-croux-parleaz': "Parléaz from Les Croux",
    'aosta-les-mondanges-col-de-cussunaz': "Col de Cussunaz from Les Mondanges",
    'aosta-les-rus-plan-faudery': "Plan Faudery from Les Rus",
    'aosta-lexert-les-moulins': "Les Moulins from Lexert",
    'aosta-liarey-morgex': "Morgex from Liarey",
    'aosta-lyveroulaz-chaillod': "Chaillod from Lyveroulaz",
    'aosta-mandrou-santuario-de-notre-dame-de-bon-secours': "Santuario de Notre Dame de Bon Secours from Mandrou",
    'aosta-mongnod-col-de-saint-pantaleon': "Col de Saint-Pantaléon from Mongnod",
    'aosta-montroz-colonna': "Colonna from Montroz",
    'aosta-moulin-granges': "Granges from Moulin",
    'aosta-neyron-lechey-damon': "Lechey Damon from Neyron",
    'aosta-neyron-rifugio-bertone': "Rifugio Bertone from Neyron",
    'aosta-obro-dejelo-rifugio-del-lys': "Rifugio del Lys from Obrò Dejelò",
    'aosta-oyace-tour-tornalla': "Tour Tornalla",
    'aosta-peraferta-les-fleurs-dessus': "Les Fleurs Dessus from Peraferta",
    'aosta-periasc-antagnod': "Périasc – Antagnod",
    'aosta-petosan-colle-della-croce': "Colle della Croce from Petosan",
    'aosta-pila-ermitage-de-saint-grat': "Ermitage de Saint-Grat from Pila",
    'aosta-place-moulin-prarayer': "Lago di Place Moulin to Prarayer (Bionaz)",
    'aosta-plan-de-la-glaea-glacier': "Glacier from Plan de la Glaea",
    'aosta-plan-de-la-glaea-gouffre-des-busserailles': "Gouffre-des-Busserailles from Plan de la Glaea",
    'aosta-plan-debat-col-de-champillon': "Col de Champillon from Plan Debat",
    'aosta-plan-prorion-becca-d-aver': "Becca d'Aver from Plan Prorion",
    'aosta-planaval-bonalex': "Bonalex from Planaval",
    'aosta-plante-verconey-dessus': "Verconey-Dessus from Planté",
    'aosta-pompiod-grosse-thule': "Grosse Thule from Pompiod",
    'aosta-pont-pailler-lechey-desot': "Lechey Desot from Pont-Pailler",
    'aosta-pracharbon-praz-charbon': "Praz Charbon from Pracharbon",
    'aosta-praitou-colle-ranzola': "Colle Ranzola from Praitou",
    'aosta-pratone-varasc-san-grato': "San Grato from Pratone Varasc",
    'aosta-praz-becca-d-aver': "Becca d'Aver from Praz",
    'aosta-praz-col-fenetre': "Col Fenêtre from Praz",
    'aosta-pre-saint-didier-paramont': "Paramont from Pré-Saint-Didier",
    'aosta-raffort-rifugio-bertone': "Rifugio Bertone from Raffort",
    'aosta-rognettaz-desot-chapelle-de-saint-grat': "Chapelle de Saint-Grat from Rognettaz Désot",
    'aosta-ru-courtaud': "Rû Courtaud",
    'aosta-saint-oyen-chiesa-di-san-leonardo': "Chiesa di San Leonardo from Saint-Oyen",
    'aosta-saint-oyen-plan-puitz': "Plan Puitz from Saint-Oyen",
    'aosta-sentiero-della-regina': "Sentiero della Regina",
    'aosta-soudara-prima-cascata-del-rutor': "Prima Cascata del Rutor from Soudara",
    'aosta-strada-lombarda': "Strada Lombarda",
    'aosta-surrier-rifugio-chalet-de-lepee': "Rifugio Chalet de L’Épée from Surrier",
    'aosta-surrier-rifugio-mario-bezzi': "Rifugio Mario Bezzi from Surrier",
    'aosta-thoules-plan-puitz': "Plan Puitz from Thoules",
    'aosta-tirivel-costablinaz-desot': "Costablinaz Desot from Tirivel",
    'aosta-tola-bec-pio-merlo': "Bec Pio Merlo from Tola",
    'aosta-toules-dessous-le-treysou': "Le Treysou from Toules-Dessous",
    'aosta-triatel-oratorio-di-gilliarey': "Oratorio di Gilliarey from Triatel",
    'aosta-troil-santuario-di-plout': "Santuario di Plout from Troil",
    'aosta-valmeanaz-rean': "Rean from Valmeanaz",
    'aosta-valpelline-chiesa-parrocchiale-di-san-pantaleone': "Chiesa parrocchiale di San Pantaleone from Valpelline",
    'aosta-valtournenche-lago-di-loz': "Lago di Loz from Valtournenche",
    'aosta-vedun-cappella-dei-santi-leonardo-e-bernardo': "Cappella dei santi Leonardo e Bernardo from Vedun",
    'aosta-vedun-court-de-bard': "Court de Bard from Vedun",
    'aosta-vedun-jovencan': "Jovençan from Vedun",
    'aosta-vedun-pre-andre': "Pré André from Vedun",
    'aosta-velenzana-superiore-confine-comunale-quart': "Confine comunale Quart from Velenzana Superiore",
    'aosta-verrogne-vetan-dessous': "Vetan Dessous from Verrogne",
    'aosta-vetan-dessous-loe': "Loé from Vetan Dessous",
    'aosta-veynes-parleaz': "Parléaz from Veynes",
    'aosta-veynes-voltolanaz': "Voltolanaz from Veynes",
    'aosta-vieu-lago-pilaz': "Lago Pilaz from Vieu",
    'aosta-villaggi-di-alpenzu-piccolo-e-alpenzu-grande': "Alpenzù Piccolo and Alpenzù Grande",
    'aosta-villair-chateau': "Château from Villair",
    'aosta-villair-damon-trou-des-romains': "Trou des Romains from Villair Damon",
    'aosta-villaret-souches': "Souches from Villaret",
    'aosta-vollon-salomon': "Salomon from Vollon",
    'apennines-albergo-del-bosco-round-a11': "Albergo del Bosco round",
    'apennines-balzette-bivacco-ragu-249': "Bivacco Ragu' from Balzette",
    'apennines-belvedere-speranza-r7': "Speranza from Belvedere",
    'apennines-besozzola-chiesa-la-pasqualina-822': "La Pasqualina from Besozzola Chiesa",
    'apennines-besozzola-chiesa-valico-di-sant-antonio-806': "Valico di Sant'Antonio from Besozzola Chiesa",
    'apennines-bisar-casoni-ovest-833e': "Casoni Ovest from Bisar",
    'apennines-buggiano-s-p-20-il-convento-575': "Il Convento from Buggiano",
    'apennines-ca-de-bocchi-torrente-dragone-586': "Torrente Dragone from Cà De' Bocchi",
    'apennines-ca-di-paullo-round-526': "Cà di Paullo round",
    'apennines-ca-il-groppo-caselle-945': "Caselle from Ca' Il Groppo",
    'apennines-ca-petriccio-bivacco-fratta-311': "Bivacco Fratta from Ca' Petriccio",
    'apennines-caberra-round-807': "Caberra round",
    'apennines-caminata-boselli-gavi-163a': "Gavi from Caminata Boselli",
    'apennines-campitello-round-185': "Campitello round",
    'apennines-capanne-mandrioli-di-sopra-267': "Mandrioli di Sopra from Capanne",
    'apennines-cappellazzi-gorro-sud-830a': "Gorro Sud from Cappellazzi",
    'apennines-cariseto-casale-135': "Casale from Cariseto",
    'apennines-casa-bianca-monte-pietranera-806a': "Monte Pietranera from Casa Bianca",
    'apennines-casa-donnini-valbona-835b': "Valbona from Casa Donnini",
    'apennines-casa-valogna-valogna-171a': "Valogna from Casa Valogna",
    'apennines-casa-zucchelli-bergotto-708a': "Bergotto from Casa Zucchelli",
    'apennines-cascata-della-brusia-bocconi-423': "Bocconi from Cascata della Brusia",
    'apennines-casetta-san-benedetto-in-alpe-417': "San Benedetto in Alpe from Casetta",
    'apennines-casone-vaserdi-albareto-846': "Albareto from Casone Vaserdi",
    'apennines-castello-di-castelcorniglio-round-810c': "Castello di Castelcorniglio round",
    'apennines-castello-di-larciano-larciano-167b': "Larciano from Castello di Larciano",
    'apennines-chalet-molinatico-round-am': "Chalet Molinatico round",
    'apennines-chiesa-della-madonna-dell-umilta-ca-telluccio-222': "Ca' Telluccio from Chiesa della Madonna Dell'Umiltà",
    'apennines-chiesa-di-san-michele-tesa-569': "Tesa from Chiesa di San Michele",
    'apennines-chiesa-di-sant-eufemia-in-pietrapazza-passo-di-monte-carpano-209': "Passo di Monte Carpano from Chiesa di Sant'Eufemia in Pietrapazza",
    'apennines-chiesa-di-santa-maria-ad-nives-in-fiumicello-passo-della-bra-309': "Passo della Braccina from Chiesa di Santa Maria Ad Nives in Fiumicello",
    'apennines-chiesa-di-santa-maria-assunta-tre-casoni-131': "Tre Casoni from Chiesa di Santa Maria Assunta",
    'apennines-chiesa-di-santa-maria-dei-miracoli-pianetto-b3i': "Pianetto from Chiesa di Santa Maria dei Miracoli",
    'apennines-chiesa-di-santa-maria-del-carmine-casanova-dell-alpe-231': "Casanova Dell'Alpe from Chiesa di Santa Maria del Carmine",
    'apennines-chiesa-di-santa-maria-del-carmine-chiesa-di-sant-eufemia-in-221': "Chiesa di Sant'Eufemia in Pietrapazza from Chiesa di Santa Maria del Carmine",
    'apennines-chiesa-di-sopra-san-paolo-in-alpe-233': "San Paolo in Alpe from Chiesa di Sopra",
    'apennines-chiesa-parr-s-pietro-in-valestra-passo-della-regina-618a': "Passo della Regina from Valestra",
    'apennines-chiesa-parrocchiale-di-molino-round-415': "Chiesa Parrocchiale di Molino round",
    'apennines-cicogni-costa-della-rasa-203': "Costa della Rasa from Cicogni",
    'apennines-cicogni-praticchia-207': "Praticchia from Cicogni",
    'apennines-cisterna-storica-antico-lavatoio-869a': "Antico Lavatoio from Cisterna Storica",
    'apennines-croce-di-petrella-poncema-624a': "Poncema from Croce di Petrella",
    'apennines-dragodena-vedettola-422c': "Vedettola from Dragodena",
    'apennines-due-bandiere-passo-pia-171': "Passo Pia from Due Bandiere",
    'apennines-fiumana-mandrioli-di-sopra-269': "Mandrioli di Sopra from Fiumana",
    'apennines-fiumari-poggio-squilla-283': "Poggio Squilla from Fiumari",
    'apennines-fontana-della-piazza-di-roncole-frassineto-841b': "Frassineto from Fontana di Roncole",
    'apennines-fontanachiosa-casaleto-825f': "Casaleto from Fontanachiosa",
    'apennines-fontanavento-montelana-041': "Montelana from Fontanavento",
    'apennines-il-pittore-rivoloni-10351432': "Rivoloni from Il Pittore",
    'apennines-isola-lago-di-ponte-563': "Lago di Ponte from Isola",
    'apennines-isola-tesa-567': "Tesa from Isola",
    'apennines-la-cammina-madonnina-del-moro-845a': "Madonnina del Moro from La Cammina",
    'apennines-la-casella-maesta-valbonesi-b7': "Maestà Valbonesi from La Casella",
    'apennines-la-caserma-pineta-di-scurano-762a': "Pineta di Scurano from La Caserma",
    'apennines-la-rasola-montecreto-455': "Montecreto from La Rasola",
    'apennines-la-villa-round-516': "La Villa round",
    'apennines-lago-pontini-verghereto-169': "Verghereto from Lago Pontini",
    'apennines-le-valli-i-poggioli-339': "I Poggioli from Le Valli",
    'apennines-levaglie-tarsogno-localita-la-breva-853a': "Tarsogno (Località La Breva) from Levaglie",
    'apennines-maesta-di-varone-ca-pittori-822a': "Ca' Pittori from Maestà di Varone",
    'apennines-martiri-di-legoreccio-casalecchio-660d': "Casalecchio from Martiri di Legoreccio",
    'apennines-mazzi-beo-del-morgallo-865d': "Beo del Morgallo from Mazzi",
    'apennines-metteglia-marsaglia-137': "Marsaglia from Metteglia",
    'apennines-moiazze-chiesa-arcipretale-di-sant-antonio-martire-825c': "Chiesa Arcipretale di Sant'Antonio Martire from Moiazze",
    'apennines-molinaccio-monte-piano-213': "Monte Piano from Molinaccio",
    'apennines-molino-di-sopra-pratalino-239': "Pratalino from Molino di Sopra",
    'apennines-molino-pratovecchio-ca-di-veroli-203': "Cà di Veroli from Molino Pratovecchio",
    'apennines-mulino-della-piagna-pineto-670a': "Pineto from Mulino della Piagna",
    'apennines-mutti-dadomo-921': "Dadomo from Mutti",
    'apennines-noveglia-bergazzi-817': "Bergazzi from Noveglia",
    'apennines-olina-round-528': "Olina round",
    'apennines-palazzo-saitta-premilcuore-313': "Premilcuore from Palazzo Saitta",
    'apennines-panigaro-lago-di-faggio-801c': "Lago di Faggio from Panigaro",
    'apennines-passo-serre-ca-d-albino-451': "Cà D'Albino from Passo Serre",
    'apennines-passo-serre-la-rasola-453': "La Rasola from Passo Serre",
    'apennines-pellegrino-parmense-monte-santa-cristina-804': "Monte Santa Cristina from Pellegrino Parmense",
    'apennines-piastra-di-varsi-round-813': "Piastra di Varsi round",
    'apennines-poggiolino-corniolo-257': "Corniolo from Poggiolino",
    'apennines-prati-di-sopra-round-vbt14': "Prati di Sopra round",
    'apennines-premilcuore-ca-petriccio-gorgolaio-317': "Ca' Petriccio - Gorgolaio from Premilcuore",
    'apennines-rifugio-prato-bovi-casa-valdanda-433': "Casa Valdanda from Rifugio Prato Bovi",
    'apennines-rigolo-chiesa-costa-029': "Costa from Rigolo Chiesa",
    'apennines-rigoso-rifugio-albergo-prato-spilla-703': "Rifugio Albergo Prato Spilla from Rigoso",
    'apennines-riti-di-sotto-round-vbt12': "Riti di Sotto round",
    'apennines-rocca-di-monte-battaglia-chiesa-di-santa-maria-assunta-in-ba-623': "Chiesa di Santa Maria Assunta in Baffadi from Rocca di Monte Battaglia",
    'apennines-roccaccia-poggio-pian-delle-riti-10351437': "Poggio Pian delle Riti from Roccaccia",
    'apennines-rullato-monte-mescolino-113': "Monte Mescolino from Rullato",
    'apennines-san-giovanni-battista-perotti-053': "Perotti from San Giovanni Battista",
    'apennines-san-lorenzo-round-181': "San Lorenzo round",
    'apennines-san-nicolo-beata-vergine-del-rosario-9': "Beata Vergine del Rosario from San Nicolò",
    'apennines-san-piero-in-bagno-macchia-del-cacio-193': "Macchia del Cacio from San Piero in Bagno",
    'apennines-sant-agata-in-montalto-monte-tiravento-331': "Monte Tiravento from Sant'Agata in Montalto",
    'apennines-sant-agata-in-montalto-paretaio-baldella-333': "Paretaio Baldella from Sant'Agata in Montalto",
    'apennines-sant-urbano-i-casa-alfieri-480': "Casa Alfieri from Sant'Urbano I",
    'apennines-santa-maria-del-taro-la-rocchetta-alta-via-dei-monti-liguri-867': "La Rocchetta (Alta Via dei Monti Liguri) from Santa Maria del Taro",
    'apennines-santa-maria-in-fantella-fantella-335': "Fantella from Santa Maria in Fantella",
    'apennines-santa-sofia-chiesa-di-san-giovanni-battista-in-camposonaldo-277': "Chiesa di San Giovanni Battista in Camposonaldo from Santa Sofia",
    'apennines-santa-sofia-settegalli-208': "Settegalli from Santa Sofia",
    'apennines-santuario-della-nativita-di-maria-vergine-pianlavagnolo-13740816': "Pianlavagnolo from Santuario della Natività di Maria Vergine",
    'apennines-savini-round-vbt13': "Savini round",
    'apennines-seggio-round-b20': "Seggio round",
    'apennines-torre-piezometrica-campeggi-865b': "Campeggi from Torre Piezometrica",
    'apennines-tosini-il-canarino-853': "Il Canarino from Tosini",
    'apennines-tre-croci-round-141': "Tre Croci round",
    'apennines-tugo-monte-valoria-733': "Monte Valoria from Tugo",
    'apennines-valditacca-torrente-cedra-di-trefiumi-pfv': "Torrente Cedra di Trefiumi from Valditacca",
    'apennines-vallombraia-baracca-costa-di-malanotte-859': "Baracca (Costa di Malanotte) from Vallombraia",
    'apennines-verano-san-lorenzo-155': "San Lorenzo from Verano",
    'apennines-vezzolacca-chiesa-di-san-lorenzo-martire-923': "Chiesa di San Lorenzo Martire from Vezzolacca",
    'apuane-osm-basati-minazzana': "Basati to Minazzana",
    'apuane-osm-basati-terrinca': "Basati to Terrinca",
    'apuane-osm-colle-della-tecchia-passo-della-greppia': "Colle della Tecchia to Passo della Greppia",
    'apuane-osm-equi-terme-ugliancaldo': "Equi Terme to Ugliancaldo",
    'apuane-osm-fabbiano-minazzana': "Fabbiano to Minazzana",
    'apuane-osm-farnocchia-sant-anna-di-stazzema': "Farnocchia to Sant’Anna di Stazzema",
    'apuane-osm-fornovolasco-foce-di-valli': "Fornovolasco to Foce di Valli",
    'apuane-osm-fornovolasco-le-rocchette': "Fornovolasco to Le Rocchette",
    'apuane-osm-gabellaccia-case-respettolo': "Gabellaccia to Case Respettolo",
    'apuane-osm-gramolazzo-poggio-baldozzana': "Gramolazzo to Poggio Baldozzana",
    'apuane-osm-groppa-foce-del-crocione': "Groppa to Foce del Crocione",
    'apuane-osm-isola-santa-foce-di-mosceta': "Isola Santa to Foce di Mosceta",
    'apuane-osm-levigliani-foce-di-mosceta': "Levigliani to Foce di Mosceta",
    'apuane-osm-mazzola-turlago': "Mazzola to Turlago",
    'apuane-osm-palagnana-foce-del-pallone': "Palagnana to Foce del Pallone",
    'apuane-osm-pascoso-casoli': "Pascoso to Casoli",
    'apuane-osm-pizzorno-piglionico': "Pizzorno to Piglionico",
    'apuane-osm-ponte-merletti-fociomboli': "Ponte Merletti to Fociomboli",
    'apuane-osm-pruno-passo-dell-alpino': "Pruno to Passo dell’Alpino",
    'apuane-osm-retignano-levigliani': "Retignano to Levigliani",
    'apuane-osm-stazzema-alpe-della-grotta': "Stazzema to Alpe della Grotta",
    'apuane-osm-stazzema-farnocchia': "Stazzema to Farnocchia",
    'apuane-osm-terrinca-levigliani': "Terrinca to Levigliani",
    'apuane-osm-turlago-fivizzano': "Turlago to Fivizzano",
    'apuane-osm-val-seranaia-orto-di-donna': "Val Seranaia to Orto di Donna",
    'apuane-osm-vergemoli-le-rocchette-loop': "Vergemoli and Le Rocchette loop",
    'apuane-osm-vinca-foce-di-giovo': "Vinca to Foce di Giovo",
    'apuane-osm-virolo-chiesina-tergagliana': "Virolo to Chiesina Tergagliana",
    'arabba-castello-di-andraz-passeggiata-per-famiglie': "Castello di Andraz",
    'arabba-passo-campolongo-cherz': "Passo Campolongo to the Cherz plateau",
    'arco-sat-o609-monte-velo': "Monte Velo from Salve Regina",
    'arco-sentiero-dell-olivo': "The Sentiero dell’Olivo in Arco",
    'aschau-baernsee-naturerlebnisweg': "The Bärnsee nature trail near Aschau im Chiemgau",
    'aschau-bankerlweg': "The Bankerlweg bench path above Aschau im Chiemgau",
    'ascona-locarno-arcegno-energy-places': "Energy places of Arcegno",
    'ascona-locarno-foroglio-calnegia-foroglio': "Val Calnègia from Foroglio and back",
    'asiago-osmcai-830-malga-galmarara': "Malga Galmarara loop from Malga Galmarara",
    'auronzo-bersaglio': "Path 8 to the Bersaglio above Auronzo",
    'auronzo-costa-davante': "Path 5 by the Costa Davante to Malon Basso",
    'auronzo-di-cadore-osmcai-105a-sotto-forcella-dellarghena': "Sotto Forcella dell’Arghena from Malga Rinbianco",
    'auronzo-di-cadore-osmcai-120a-bus-de-pogofa': "Bus de Pogofa from Misurina",
    'auronzo-larieto': "Path 12 to Larieto above Auronzo",
    'auronzo-namos': "Santa Caterina to Pian de Namos",
    'auronzo-pian-di-barco': "Santa Caterina to Pian di Barco",
    'auronzo-piates': "Path 10 to Piates above Auronzo",
    'auronzo-pospiza': "Path 7a from Ambata to Pospiza",
    'auronzo-pre-ciaurin-malon-basso': "Path 21 from Pre Ciaurin to Malon Basso",
    'auronzo-proazei': "Proazei loop above Lake Auronzo",
    'auronzo-rivalonga': "Path 13 up the Val Ostera to Passo Sant’Antonio",
    'auronzo-ronce-somazea': "Path 14 by Ronce and Somazea to Passo Sant’Antonio",
    'auronzo-stabin': "Path 26a from Somprade to Stabin",
    'auronzo-tabia-da-rin': "Path 21a to the Tabià da Rin",
    'auronzo-zamberlan': "Cima Gogna to Zamberlan",
    'aviano-cai-971-casera-montelonga': "Casera Montelonga from Pian delle More",
    'avio-patriarca-del-baldo': "From Pian della Cenere to the Patriarca del Baldo",
    'barcis-cai-974a-san-daniele-del-monte': "San Daniele del Monte from Roppe",
    'barcis-osmcai-980-bivacco-val-di-zea': "Bivacco Val di Zea from Palazzo del Prescudin",
    'bayrischzell-bayrischzeller-hoehenweg': "The Bayrischzell high path over the Seeberg and round the Sillberg",
    'bayrischzell-soinsee-ursprungtal': "From the Ursprungtal up to the Soinsee",
    'bedollo-percorso-multisensoriale': "Multisensory path from Centrale to the Lago delle Buse",
    'bedollo-sat-e443b-malga-stramaiolo-bassa': "Malga Stramaiolo Bassa from Passo del Redebus",
    'belalp-kugelbahnenweg-rischinerwald': "The marble-run path through the Rischinerwald at Blatten",
    'belalp-mund-finnen': "From Mund over the Chastler to Finnen",
    'belalp-mund-kapelle-gstein': "From Mund down to the rock chapel of Gstein",
    'belalp-salwald-brischeru': "Up to the Brischeru alp from the Salwald above Mund",
    'belalp-veronikas-urwald': "Through Veronika’s old-growth forest to the Burgen viewpoint at Blatten",
    'belalp-veros-hexenweg-blindtal': "Down into the Blindtal on Vero’s witch path from Blatten",
    'bellwald-egga-fieschertal-st-anna': "From Bellwald down to the Fieschertal and back up by St. Anna",
    'berg-drautal-17-kraeuter-rundweg': "The 17-herbs round from Berg im Drautal",
    'bern-adelboden-buetschi-hahnenmoos': "Hahnenmoos pass from Bergläger by Bütschi",
    'bern-gasterntal-selden-gandboedeli': "Gasterntal loop from Selden to Gantbödeli",
    'bern-gsteig-chastalet': "Chastalet loop from Gsteig",
    'bern-interlaken-harder-kulm': "Harder Kulm from Interlaken Ost",
    'bern-leissigen-panoramabruecke-meielisalp': "Leissigen suspension bridge and Meielisalp loop",
    'bern-wimmis-oey-maerzenbecher': "Wimmis to Oey snowdrop walk",
    'bern-zweisimmen-burgenweg': "Zweisimmen castles trail",
    'biacesa-san-giovanni-bivacco-arcioni': "San Giovanni and the Bivacco Arcioni above Biacesa",
    'bindesi-rifugio-maranza': "Rifugio Maranza from the Rifugio Bindesi",
    'bocenago-cascata-masanel': "The Masanel waterfall above Bocenago",
    'bondone-viote-bocca-dei-vaioni': "Bocca dei Vaioni from the Viote del Bondone",
    'boniprati-malga-baite': "Boniprati and Malga Baite loop",
    'bordano-cai-838-monte-san-simeone': "Monte San Simeone from Interneppo",
    'borgo-d-anaunia-sat-o508-monte-penegal': "Monte Penegal from Malosco",
    'borgo-valsugana-sat-e208a-baite-lanzola': "Baite Lanzola from Sella",
    'borgo-valsugana-sat-e210-eremo-di-san-lorenzo-al-monte': "Eremo di San Lorenzo al Monte from Sella",
    'bormio-da-arnoga-al-rifugio-federico': "Arnoga – Rifugio Federico, Val Viola",
    'borso-del-grappa-osmcai-190-localita-busa': "Località Busa from Località Campocroce",
    'bosentino-castel-vigolo': "From Bosentino to Castel Vigolo",
    'bosentino-madonna-del-feles': "The Madonna del Feles walk in the Parco delle Fratte",
    'bramberg-smaragdweg-habachtal': "The Smaragdweg up the Habachtal to the Moa Alm",
    'breggia-gole-castel-san-pietro-morbio': "Breggia gorge from Castel San Pietro to Morbio Inferiore",
    'breguzzo-rifugio-trivena': "Rifugio Trivena from Ponte Pianone",
    'brembana-monte-molinasco-san-pellegrino': "Monte Molinasco from San Pellegrino Terme",
    'brentonico-cazzano': "Brentonico to Cazzano through the vineyards",
    'brentonico-polsa-corno-della-paura': "The Monte Baldo peace path from Polsa: Corno della Paura and Monte Vignola",
    'bresimo-castello-altaguardia': "From Bresimo to the Castello d’Altaguardia",
    'bresimo-sat-bordolona-passo-alplaner': "Passo Alplaner from Malga Bordolona (Val di Bresimo)",
    'bresimo-sat-o112-passo-di-val-clapa': "Passo di Val Clapa from Malga Bordolona di Sotto",
    'bresimo-sat-o115b-val-malgazza': "Val Malgazza from Malga Preghena di Sotto",
    'bresimo-sat-preghena-sella-di-zoccolo': "Sella di Zoccolo from Malga Preghena (Val di Bresimo)",
    'brixen-alto-sentiero-di-lazfons': "Latzfons high trail",
    'brixen-da-rio-di-pusteria-al-bunker-di-spinga-escursione-per-famigl': "Mühlbach to Spinges",
    'brixen-escursione-al-rifugio-bressanone': "Fane Alm to the Brixner Hütte",
    'brixen-la-valle-daltafossa-unescursione-per-tutta-la-famiglia': "Altfasstal to the Wieserhütte",
    'brixen-pertinger': "Devil’s Stone and Pertinger Alm above Terenten",
    'brixen-tschiffernaun': "From the Fane Alm car park to the Tschiffernaun Alm",
    'cadore-zoppe-cai-471-rifugio-venezia': "Rifugio Venezia under the Pelmo from Zoppè di Cadore",
    'caldonazzo-sat-e220-monte-cimone': "Monte Cimone from Fratesele",
    'camonica-rifugio-baita-fontaneto': "Campolaro to the Rifugio Baita Fontaneto (CAI 790–785)",
    'camonica-rifugio-bozzi': "Rifugio Bozzi from Case di Viso",
    'camonica-sentiero-dei-cervi-dosso-turicla': "The Deer Path from Mola to the Dosso Turicla (CAI 171)",
    'camonica-val-brandet': "Val Brandet from Sant’Antonio",
    'camonica-val-grande-vezza': "Vezza d’Oglio up the Val Grande to Caret (CAI 102)",
    'camonica-val-malza': "Rifugio Val Malza from Sant’Apollonia",
    'campel-cima-calisio': "From the Campel to Cima Calisio above Trento",
    'campiglio-bissina-passo-campo': "From the Malga Bissina dam to Passo Campo by the Lago di Campo",
    'campiglio-carisolo-centro-storico': "Carisolo old village",
    'campiglio-condino-san-lorenzo': "San Lorenzo above Condino, by the paths of the Great War",
    'campiglio-escursione-a-malga-ritort-da-madonna-di-campiglio': "Madonna di Campiglio – Malga Ritort",
    'campiglio-laghi-di-san-giuliano-garzone-e-vacarsa': "San Giuliano, Garzonè and Vacarsa lakes",
    'campiglio-lago-ritorto-nel-blu-dipinto-di-blu': "Lago Ritorto",
    'campiglio-madonna-di-campiglio-monte-spinale': "Madonna di Campiglio – Monte Spinale",
    'campiglio-masi-di-clemp': "From Madonna di Campiglio to the Masi di Clemp and its war forts",
    'campiglio-monte-spinale-rifugio-graffer': "Monte Spinale – Rifugio Graffer",
    'campiglio-sat-vallesinella-groste': "Rifugio Graffer (Grostè) from Vallesinella",
    'campiglio-sat-vallesinella-tuckett': "Rifugio Tuckett from Vallesinella",
    'campiglio-trekking-al-lago-di-nambino': "Lago di Nambino",
    'campiglio-trekking-al-rifugio-segantini': "Rifugio Segantini loop",
    'campiglio-val-d-algone-malga-movlina': "Val d’Algone: from Malga Nambi to Malga Movlina",
    'campiglio-valina-d-amola-rifugio-segantini-cornisello': "Valina d’Amola – Segantini – Cornisello",
    'campiglio-vallesinella-malga-brenta-bassa': "Vallesinella: the Middle and Lower Falls and Malga Brenta Bassa",
    'campodenno-dercolo-castel-belasi': "The castle road from Dercolo to Castel Belasi",
    'canavese-oa-305312972': "The Brosso mines along the Assa",
    'canazei-osmsat-627-rifugio-boe': "Rifugio Boè from Passo Pordoi",
    'canazei-sat-e605-fedaia-rifugio-ettore-castiglioni': "Fedaia Rifugio Ettore Castiglioni from Penìa Pènt de la Sia",
    'canazei-sat-e698-rifugio-luigi-gorza': "Rifugio Luigi Gorza from Fedaia - Rifugio Ettore Castiglioni",
    'capriana-sat-e482-malga-monte-corno': "Malga Monte Corno from Capriana - Chiesa",
    'capriana-sat-e483-monte-corno': "Monte Corno from Capriana - Chiesa",
    'carano-passeggiata-dei-pini': "The Passeggiata dei Pini above Carano",
    'carbonare-giro-del-diaol': "Giro del Diaol from Carbonare",
    'casentino-177-gualchiere-passo-di-serra': "From Gualchiere up the Mulattiera del Granduca, CAI path 177, through the forest to the Passo di Serra",
    'casentino-211-molinaccio-casanova-dell-alpe': "From Molinaccio up CAI path 211 through the forest to the mountain hamlet of Casanova dell’Alpe",
    'casentino-243-campigna-rifugio-villaneta': "From Campigna along CAI path 243 past the Villaneta and Ballatoio huts to Le Cullacce",
    'casentino-255-fiumari-san-paolo-in-alpe': "From Fiumari up CAI path 255 to the abandoned village of San Paolo in Alpe",
    'casentino-271-gorgomaggio-poggio-montironi': "From Gorgomaggio near Spescia up path 271 through the woods to the Poggio Montironi",
    'casentino-289-tre-faggi-poggio-palaio': "From the Passo dei Tre Faggi up park path 289 past Secchiete to the Poggio Palaio",
    'casentino-303-fiumicello-poggio-coloreto': "From Fiumicello up park path 303 over Monte Pozzone to the Poggio di Coloreto",
    'casentino-307-fiumicello-colla-pian-di-mezzano': "From Fiumicello up park path 307 past the Mengozzi mill to the Pian di Mezzano pass",
    'casentino-323-premilcuore-piansegni': "From Premilcuore up park path 323 through the woods of the Rabbi valley to Piansegni",
    'casentino-405-osteria-nuova-crocione': "From Osteria Nuova on the Muraglione road up CAI path 405 through the woods to Il Crocione",
    'casentino-407-san-benedetto-acquacheta': "From San Benedetto in Alpe along CAI path 407 up the Acquacheta valley to the waterfall and the Romiti",
    'casentino-421-bocconi-monte-mandria': "From Bocconi past the Brusia waterfall up park path 421 to Monte Mandria",
    'casentino-917-borbotto-sorgente-arno': "From the Fonte del Borbotto along CAI path 917 to the spring of the Arno under Monte Falterona",
    'casentino-920-gamberali-colla-del-pretagnolo': "From Gamberali above San Godenzo up CAI path 920 past Casale to the Colla del Pretagnolo",
    'castel-condino-boniprati': "From Castel Condino up to the Boniprati plateau",
    'castelfondo-lez-di-dovena': "The Lez di Dovena from the Rifugio Arnica",
    'castelir-forte-dossaccio': "Forte Dossaccio from Castelir",
    'castellano-sentiero-dei-serbi': "Sentiero dei Serbi to Cima Bassa above Castellano",
    'castello-molina-di-fiemme-sat-e322a-pian-delle-fave': "Pian delle Fave from Lago Cadinello presso Passo del Mànghen",
    'castello-tesino-percorso-fradea': "The Fradea loop above Castello Tesino",
    'cavallina-santa-maria-del-misma-cenate-sopra': "Santa Maria del Misma from Sant’Ambrogio",
    'cavareno-sat-o527-passo-mendola': "Passo Mendola from Cavareno - Sentiero Dria al Fos",
    'cei-caverne-austro-ungariche': "The Austro-Hungarian caverns above Lago di Cei",
    'cei-malga-cimana': "From Lago di Cei to Malga Cimana",
    'cembra-castello-segonzano': "Il Castello di Segonzano e il canyon del Prà",
    'cembra-coast-to-coast': "Val di Cembra coast to coast",
    'cembra-dos-paion': "Passeggiata al belvedere del Dos Paion sul Monte Corona",
    'cembra-erbe-della-salute': "Le erbe della salute",
    'cembra-giro-masi-grumes': "Il Giro dei Masi di Grumes",
    'cembra-giro-monte-corona': "Giro panoramico sul Monte Corona",
    'cembra-lago-lases-buse-giaz': "Il Lago di Lases e le buse del giaz",
    'cembra-lago-santo': "Il Lago Santo",
    'cembra-monte-pat-malga-vernera': "Dalla Baita Monte Pat a Malga Vernera",
    'cembra-paese-beghei': "Il paese dei “Beghei”",
    'cembra-pascoli-malga-vernera': "Sui Pascoli di Malga Vernera",
    'cembra-pietra-del-futuro': "La pietra del futuro - Percorso con audioguida dei ragazzi della scuola elementare di Lona Lases",
    'cembra-piramidi-di-segonzano-terrazzo': "Up to the viewing terrace over the Piramidi di Segonzano",
    'cembra-piz-de-le-agole': "Il Piz de le Agole, balcone sulla valle",
    'cembra-rifugio-potzmauer': "Al Rifugio Potzmauer",
    'cembra-san-leonardo-lisignago': "San Leonardo e le campagne di Lisignago",
    'cembra-vecchi-mestieri-grumes': "Il Sentiero dei vecchi mestieri – da Grumes",
    'chies-d-alpago-osmcai-934-dente-di-venal': "Dente di Venal from Casera Crosetta",
    'chiusaforte-cai-623-casera-larice': "Casera Larice from Rifugio Divisione Julia",
    'cimana-cimarte-land-art': "CimArte land art in the Cimana woods",
    'cimirlo-chegul': "Chegul loop from the Passo Cimirlo",
    'cimolais-cai-352-1-belvedere-del-campanile-di-val-montanaia': "1° Belvedere del Campanile di Val Montanaia from Parcheggio Rifugio Pordenone",
    'civezzano-sat-e471-montepiano': "Montepiano from Civezzano",
    'claut-cai-901-ricovero-casera-feron': "Ricovero Casera Feron from Ponte Feron",
    'claut-cai-960a-rifugio-pradut': "Rifugio Pradut from Lesis",
    'colle-passeggiata-intorno-al-colle': "Walk round the Colle di Santa Lucia",
    'comano-terme-sat-o333-passo-del-gotro': "Passo del Gotro from Rifugio Ghedina",
    'comano-terme-sat-o410-ex-malga-lomasone': "Ex Malga Lomasone from Calino",
    'como-intelvi-rifugio-prabello': "Rifugio Prabello on the Swiss border",
    'como-nesso-budanchen-waterfall': "Nesso to the Budanchen waterfall",
    'corio-sentiero-del-redio': "Sentiero del Redìo, Corio",
    'cortina-anello-dei-tre-rifugi': "Three-hut loop from Malga Ra Stua",
    'cortina-castello-di-botestagno': "Castello di Botestagno",
    'cortina-forcella-lerosa': "Passo Cimabanche to Forcella Lerosa",
    'cortina-malga-ra-stua': "Malga Ra Stua",
    'cortina-mortisa-e-le-grotte-di-volpera': "Mortisa e le Grotte di Volpera",
    'cortina-passeggiata-gourmet': "Passeggiata gourmet",
    'cortina-sotecordes': "Escursione di Sotecordes",
    'cortina-zumeles-val-padeon': "Forcella Zumeles and Val Padeon",
    'dambel-lez-di-dambel': "The Lez di Dambel, from Dambel towards Fondo",
    'daone-val-danerba': "Val Danerba from the Malga Boazzo dam",
    'dents-du-midi-champoussin-frachette': "Légende de Frâchette loop above Champoussin",
    'dents-du-midi-morgins-sentier-des-abeilles': "Bee trail along the Vièze from Morgins",
    'dmo-belluno-anello-monte-pezza': "The Monte Pezza loop from Malga Van",
    'dmo-belluno-pian-de-le-femene': "From Malga Montegal to Pian de le Femene",
    'dmo-belluno-sentiero-delle-creste': "The Sentiero delle Creste on the Nevegal to the Col Visentin",
    'dogna-cai-651-rifugio-grego': "Rifugio Grego from Area dei Plans - Fortificazioni della I guerra mondiale",
    'dolomitiunesco-lavaze-malga-costa': "Passo Lavazè to Malga Costa",
    'dolomitiunesco-pecol-malga-pioda': "Pecòl to Malga Pioda",
    'dolomitiunesco-val-san-nicolo': "Val San Nicolò to the Jonta waterfalls",
    'duino-aurisina-devin-nabrezina-cai-1a-castello-di-duino-devinski-grad': "Castello di Duino / Devinski Grad from San Giovanni di Duino / Štivan",
    'duino-aurisina-devin-nabrezina-cai-3a-grotta-di-coisce': "Grotta di Coisce from Medeazza / Medjevas",
    'eggental-dal-passo-costalunga-al-lago-di-carezza': "Passo Costalunga to Lake Carezza",
    'eggental-escursione-per-famiglie-dal-lago-di-carezza-alla-malga-stadl': "Lake Carezza to the Stadlalm",
    'eggental-frommer-alm-piazza-walther': "The Piazza Walther mountain cinema from the Frommer Alm",
    'eggental-frommer-ochsenhuette': "Malga Frommer to the Baita Ochsenhütte",
    'eggental-jolanda-baita-messnerjoch': "Jolanda to the Baita Messnerjoch",
    'eggental-kaiserstein-baita-masare': "Kaiserstein to the Baita Masarè",
    'eggental-lago-di-carezza-anello-lungo': "The long loop at the Lago di Carezza",
    'eggental-lago-di-carezza-baita-haeusler-sam': "From the Lago di Carezza to the Häusler Sam hut",
    'eggental-malga-laab-loop': "Laab Alm and Petersberger Leger Alm loop",
    'eggental-nova-levante-anello-maso-jocher': "The Jocher farm loop above Nova Levante",
    'eggental-passo-nigra-baita-messnerjoch': "Passo Nigra to the Baita Messnerjoch",
    'eggental-passo-nigra-malga-hagner': "Passo Nigra to the Malga Hagner Alm",
    'eggental-pietralba-petersberger-leger': "Pietralba to the Petersberger Leger",
    'eisacktal-raas-raiermoos': "From Raas to the Raiermoos biotope",
    'emilia-017-selva-cascate-pertuso': "From Selva along CAI path 017 past the Selva waterfalls through the woods to Pertuso",
    'emilia-045-gambaro-monte-carevolo': "From Gambaro below its Malaspina castle up CAI path 045 to Monte Carevolo and the Pian del Lupo",
    'emilia-123-segavecchia-sboccata-dei-bagnadori': "From the Rifugio Segavecchia along CAI path 123 through the forest to the Sboccata dei Bagnadori",
    'emilia-129a-vidiciatico-croce-dei-colli': "From Vidiciatico past the Fontana d’Affrico up CAI path 129A to the Croce dei Colli",
    'emilia-133-granaglione-monte-granaglione': "From Granaglione up CAI path 133 past an old lime kiln to the beech woods",
    'emilia-151-pianaccio-bocca-delle-tese': "From Pianaccio up CAI path 151 past Fiammineda through the beech woods to the Bocca delle Tese",
    'emilia-323-pian-d-ivo-sboccata-dei-bagnadori': "From Pian d’Ivo along CAI path 323 through the beech woods to the Sboccata dei Bagnadori hut",
    'emilia-413-ospitale-croce-arcana': "From Ospitale up CAI path 413 over the Schiena dell’Asino to the Passo della Croce Arcana",
    'emilia-419-ospitale-passo-del-colombino': "From Ospitale up CAI path 419 through the beech woods to the Passo del Colombino and Monte Lancio",
    'emilia-583-barigazzo-monte-cantiere': "From Barigazzo up path 583 through the beech woods to Monte Cantiere",
    'emilia-667a-borra-scura-lago-calamone': "From Borra Scura up CAI path 667A through the beech woods to the Lago Calamone below Monte Ventasso",
    'emilia-677a-ramiseto-monte-segalari': "From Ramiseto up CAI path 677A to Monte Segalari and the Bandita",
    'emilia-723b-cancelli-lago-santo': "From the Cancelli above Lagdei up CAI path 723B to the Lago Santo Parmense",
    'emilia-725-lagdei-bocchetta-del-tavola': "From the Rifugio Lagdei up CAI path 725 past the Chiastra and Gramigneto springs to the Bocchetta del Tavola",
    'emilia-727-lagdei-sella-del-braiola': "From the Rifugio Lagdei up CAI path 727 to the Capanna and Sella del Braiola",
    'emilia-730-schia-monte-nocellara': "From Schia along path 730 over the Monte Caio slopes to Monte Nocellara",
    'emilia-736-capriglio-monte-di-botta': "From Capriglio over Monte Lasarino on path 736 to the Croce del Cardinale and Monte di Botta",
    'emilia-804a-careno-monte-santa-cristina': "From Careno up CAI path 804A through the oak woods to Monte Santa Cristina and its hermitage",
    'emilia-831-passo-del-chiodo-sella-del-penna': "From the Passo del Chiodo along path 831 through the beech forest of Monte Penna to the Sella del Penna",
    'emilia-835-corchia-termine-del-gatto': "From Corchia up path 835 over the Groppo dell’Asino and the Pian della Faggeta to the Termine del Gatto",
    'emilia-839b-molinatico-monte-borraccia': "From the Chalet Molinatico along CAI path 839B on forest tracks to Monte Borraccia",
    'emilia-907-pelizzone-monte-lama': "From the Passo del Pelizzone along CAI path 907 over the Groppo di Gora to Monte Lama",
    'emilia-917-monte-moria-fontana-delle-croci': "From the Rifugio Monte Moria along CAI path 917 past Ca’ il Groppo to the Fontana delle Croci",
    'emilia-925-dadomo-monte-lucchi-luneto': "From Dadomo up CAI path 925 through the woods over Monte Lucchi to Case Luneto",
    'engadin-around-lake-st-moritz': "Lake St. Moritz shore loop",
    'engadin-chapella-val-susauna': "Val Susauna from Chapella",
    'engadin-corvatsch-hahnensee-st-moritz': "Hahnensee from Murtèl to St. Moritz",
    'engadin-corvatsch-murtel-fuorcla-surlej': "Fuorcla Surlej from Murtèl",
    'engadin-diavolezza-sass-queder': "Sass Queder from Diavolezza",
    'engadin-eulalia-and-gian-plaiv': "Eulalia and Gian Plaiv trail, Zuoz",
    'engadin-mid-station-murtel-alpetta-valley-station-corvatsch-surlej': "Murtèl to Surlej via Alpetta",
    'engadin-morteratsch-glacier-route': "Morteratsch glacier path",
    'engadin-nature-trail-la-senda-samedan-smartrail': "La Senda nature trail, Samedan",
    'engadin-sils-chaste-peninsula-sils': "Chastè peninsula loop from Sils",
    'engadin-surlej-waterfall-lake-silvaplana-surlej': "Surlej waterfall and Lake Silvaplana loop",
    'entlebuch-bramboden-napf': "Along the ridges from Bramboden up to the Napf",
    'entlebuch-chaes-chessi-weg-tannigsboden': "The Chäs-Chessi path from the Mürebach bridge up to the Tannigsboden alp",
    'entlebuch-eremitenweg-gfellen-bruedere': "The hermits’ path from Gfellen along the Grosse Entle to the Brüedere alp",
    'entlebuch-fluehli-chessiloch': "From Flühli to the Chessiloch waterfall and back along the Waldemme",
    'entlebuch-heiligkreuz-farneren-first': "From Heiligkreuz over the Farneren to the First and back",
    'entlebuch-hirsegg-bodenhuetten': "Below the Schrattenflue from Hirsegg to the Bodenhütten and back",
    'entlebuch-soerenberg-rossweid': "Through forest and moor from Sörenberg up to the Rossweid and back",
    'erterle-malga-masi-fravort': "Malga Masi and the Fravort ridge from the Rifugio Erterle",
    'faak-burgarena-finkenstein': "From Faak round the Kanzianiberg to the Finkenstein castle ruins",
    'fassa-alpe-di-fuciade': "Alpe di Fuciade",
    'fassa-antichi-bagnes': "Agli antichi Bagnes",
    'fassa-borgo-dei-patins': "Vigo, borgo dei patins",
    'fassa-borgo-di-tamion': "Alla scoperta del borgo ladino di Tamion",
    'fassa-cammino-dei-pitores': "Il cammino dei pitores",
    'fassa-campitello-pian': "Pian above Campitello",
    'fassa-ciajeole-malga-roncac': "Passi nella storia: da Ciajeole a Malga Roncac",
    'fassa-da-alba-a-penia': "Da Alba a Penìa",
    'fassa-da-canazei-a-penia': "Da Canazei a Penìa",
    'fassa-dipinti-del-giotto': "Sulle tracce dei dipinti del Giotto della Val di Fassa",
    'fassa-malga-aloch': "Malga Aloch e Masc Aloch",
    'fassa-moena-soraga-someda': "Da Moena a Soraga, la natura a due passi da casa",
    'fassa-molin-de-pezol': "Molin de Pèzol",
    'fassa-passato-ritrovato': "Il passato ritrovato",
    'fassa-pastori-erranti': "Sulla via degli antichi pastori erranti",
    'fassa-penia-ega-te-cuna': "L’ega te cuna water trail at Penìa",
    'fassa-pozza-pra-repe': "Prà Repe, the hidden meadow above Pera",
    'fassa-prato-di-sorte': "Prato di Sorte",
    'fassa-santuario-dei-pellegrini': "Al santuario di Santa Giuliana",
    'fassa-sat-alba-rifugio-contrin': "Rifugio Contrin from Alba (Canazei)",
    'fassa-sat-canazei-passo-sella': "Passo Sella and Rifugio Valentini from Canazei",
    'fassa-sat-passo-costalunga-paolina-hirzelweg': "Rifugio Paolina and the Hirzelweg from Passo Costalunga",
    'fassa-sat-san-pellegrino-passo-valles': "Passo Valles from Passo San Pellegrino",
    'fassa-sat-vigo-ciampedie': "Ciampedìe from Vigo di Fassa",
    'fassa-segreti-di-una-volta': "I segreti di una volta",
    'fassa-sentiero-della-foresta': "Sentiero della Foresta",
    'feltre-cai-resistenza': "Percorso della Resistenza above Croce d’Aune",
    'feltre-castelli-perduti': "Sentiero dei castelli perduti at Roncoi",
    'ferrara-di-monte-baldo-osmcai-652a-baito-novezza': "Baito Novezza from Novezza",
    'ferrari-biotopo-laghestel': "The Laghestel biotope from località Ferrari",
    'fiave-sat-o406-rifugio-monte-san-pietro': "Rifugio Monte San Pietro from Ballino - Chiesa",
    'fiemme-cascata-di-cavalese-salanzada': "From Masi di Cavalese to the Cascata di Cavalese by Malga Salanzada",
    'fiemme-cascatelle-di-ziano': "Le Cascatelle di Ziano di Fiemme",
    'fiemme-cavalese-passeggiata-panoramica': "Cavalese - Passeggiata panoramica",
    'fiemme-cristo-pensante': "Cristo Pensante on Monte Castellazzo",
    'fiemme-giro-cavalese-castello': "Giro ad anello Cavalese - Castello di Fiemme",
    'fiemme-giro-larici-pra-del-manz': "Larch loop of the Prà del Manz above Capriana",
    'fiemme-lago-juribrutto': "Lago di Juribrutto from Malga Vallazza",
    'fiemme-larici-verso-anterivo': "Passeggiata col passeggino tra i larici verso Anterivo",
    'fiemme-malga-fraul-belvedere-anterivo': "Malga Fraul and the viewpoint over Anterivo",
    'fiemme-masi-comunicanti': "Masi Comunicanti",
    'fiemme-passeggiata-insolita': "Passeggiata insolita lungo il Rio Gambis",
    'fiemme-passo-oclini': "Passo Oclini, tra il Corno Nero e il Corno Bianco",
    'fiemme-pradi-da-le-fior': "I Pradi da le Fior",
    'fiemme-sat-bancoline-monte-cucal': "Monte Cucal from Bancoline (Passo di Lavazè road)",
    'fiemme-sat-lavaze-pala-di-santa': "Pala di Santa from the Passo di Lavazè",
    'fiemme-scalata-alle-malghette': "La “scalata” alle Malghette",
    'fiemme-scritte-dei-pastori-tesero': "The shepherds’ inscriptions above Tesero",
    'fiemme-sentiero-botanico': "Sentiero botanico naturalistico",
    'fiemme-varena-spianez': "Col passeggino tra Varena e Spianez",
    'fogliano-redipuglia-cai-80-sella-monte-cosici-e-monte-debeli': "Sella Monte Cosici e Monte Debeli from Redipuglia",
    'folgaria-giro-dell-orrido': "Giro dell’Orrido, Folgaria",
    'folgaria-guardia-paese-dipinto': "From Folgaria to Guardia, the painted village",
    'folgaria-osmsat-295-baiti-dei-sordi': "Baiti dei Sordi from Dazio",
    'folgaria-salt-dela-volp': "From Folgaria up to the Salt dela Volp",
    'folgaria-sat-e104-rifugio-finonchio-fratelli-filzi': "Rifugio Finonchio Fratelli Filzi from Serrada",
    'folgaria-sat-e136-bus-de-la-nef-de-la-coe': "Bus de la Nef de la Coe from Serrada",
    'folgaria-sentiero-dei-faggi': "Sentiero dei Faggi, Folgaria",
    'fondo-sentiero-erica-lago-smeraldo': "The Sentiero dell’Erica above Lago Smeraldo, Fondo",
    'forni-avoltri-osmcai-144-passo-volaia': "Passo Volaia from Rifugio Tolazzi",
    'forni-avoltri-osmcai-150-forcella-plumbs': "Forcella Plumbs from Località Edelweiss",
    'forni-avoltri-osmcai-168a-giogo-del-chiadin': "Giogo del Chiadin from Pierabech",
    'forte-belvedere-strada-nuova-val-d-astico': "From Forte Belvedere down the Strada Nuova above the Val d’Astico",
    'foza-osmcai-860-meletta': "Foza and Meletta loop from Località Cruni di Foza",
    'fregona-osmcai-982a-passo-crosetta': "Passo Crosetta from Villa Natalia",
    'fvg-anello-casera-vas-monte-buoi': "Anello Casera Vas - Casera Monte Buoi",
    'fvg-anello-lago-di-verzegnis': "Anello del Lago di Verzegnis",
    'fvg-anello-malga-confin-ungarina': "L'anello di malga Confin e malga Ungarina",
    'fvg-bellavista': "Colle Bellavista from Cima Sappada",
    'fvg-borgo-stavoli-moggio': "Il borgo isolato di Stavoli di Moggio",
    'fvg-casavento': "Casera Casavento and the dinosaur footprints",
    'fvg-col-de-post': "Col de Post loop from the Rifugio Pussa",
    'fvg-col-dei-piais': "Col dei Piais",
    'fvg-faggi-secolari-pustot-dordolla': "I faggi secolari di Pustot a Dordolla",
    'fvg-fontanon-di-goriuda': "Fontanon di Goriuda",
    'fvg-laghi-di-fusine': "Laghi di Fusine",
    'fvg-lago-di-sella-sompdogna': "Il laghetto di sella Sompdogna",
    'fvg-mirabila-sentiero-botanico-bila-pec': "MIRABILA - Sentiero botanico del Bila Pec",
    'fvg-monte-rest-da-passo-rest': "Dal Passo Rest al Monte Rest",
    'fvg-monte-talm-da-piani-di-vas': "Monte Talm dai Piani di Vas",
    'fvg-raunis-cascate-belepeit': "Borgo Raunis e le cascate del rio Belepeit",
    'fvg-salita-casera-canin': "Salita a Casera Canin: balcone panoramico sulla val Resia",
    'fvg-sappada-rifugio-calvi': "Rifugio Calvi",
    'fvg-sappada-rifugio-siera-longrone': "Cima Sappada to Rifugio Siera through the Longrone forest",
    'fvg-senons': "Casera Senons from the Rifugio Pussa",
    'fvg-ta-lipa-pot-corto': "Ta Lipa Pot - Percorso breve",
    'fvg-troi-dal-von': "Troi dal Von loop at Forni di Sopra",
    'fvg-venzone-anello-delle-chiesette': "Sentiero Natura - Anello delle chiesette di Venzone",
    'gailtal-almkaese-sonnenalpe': "Alpine cheese walk, Sonnenalpe Nassfeld",
    'gailtal-auernig-hoehenweg': "Auernig ridge walk, Nassfeld",
    'gantrisch-alp-selibuehl-stierenhuette': "From the Stierenhütte on the Gurnigel to the Alp Selibühl and back",
    'gantrisch-guerbequelle-wasserscheide': "Round the source of the Gürbe from the Gurnigel Wasserscheide",
    'gantrisch-guggersbach-senseauen-duetschbachfall': "Through the Sense floodplain at Guggersbach to the Dütschbach waterfall",
    'gantrisch-ochsen-schwefelbergbad': "Up the Ochsen, the highest peak of the Gantrisch park, from Schwefelbergbad",
    'garniga-terme-sat-o692-sella-del-monte-parolet': "Sella del Monte Parolet from Garniga Vecchia",
    'gemona-piana-silans-scluses': "The plain of Gemona: from the Silans spring to the Sclusés basin",
    'gionghi-baita-belem-belvedere': "From Gionghi through the Belém woods to the Belvedere",
    'giro-dei-piani-di-bosentino': "The Piani di Bosentino loop",
    'giro-del-bulacia': "Giro della Bullaccia",
    'giro-del-sasso-lungo': "Giro del Sasso Lungo",
    'giro-del-tomazol-lanzino': "The Giro del Tomazol from Lanzino",
    'giudicarie-san-martino-bosco-scolpito': "San Martino – Bosco Scolpito",
    'giudicarie-san-vigilio-senter-dei-cavai': "San Vigilio and the Senter dei Cavai",
    'giudicarie-senter-dei-popi-madonna-del-lares': "Senter dei Popi – Madonna del Lares",
    'giudicarie-tione-bolbeno-madonna-del-lares': "Tione – Bolbeno – Madonna del Lares",
    'glarnerland-braunwald-nussbuel': "From Braunwald to the Nussbüel and back",
    'goms-kneippweg-blitzingen': "The Kneipp path above Blitzingen by Wiler and Ammere",
    'grezzana-osmcai-273-croce-di-romagnano': "Croce di Romagnano from Tenda di Azzago",
    'grindelwald-aellfluh-bort': "From Grindelwald over the Aellfluh to Bort and back",
    'grindelwald-bussalp-bort': "From the Bussalp to Bort above Grindelwald and back",
    'guardia-monte-finonchio': "From Guardia up towards Monte Finonchio",
    'hall-wattens-baumkirchner-tal': "Through the Baumkirchner Tal",
    'hall-wattens-besinnungsweg-absam-gnadenwald': "The Besinnungsweg from Absam to St. Martin in Gnadenwald",
    'hall-wattens-gnadenwald-baumpfad': "The Gnadenwald tree trail along the forest edge",
    'hall-wattens-piepmatzweg-wattens': "The Piepmatzweg up the Vögelsberg above Wattens",
    'hall-wattens-runstboden-runde': "The Runstboden round above the Halltal from Absam",
    'hall-wattens-st-magdalena-halltal': "Up the Halltal to St. Magdalena by the Fluchtsteig",
    'hall-wattens-walderalm-krokus': "Up to the Walderalm from St. Michael in Gnadenwald",
    'haslital-bruenig-halgenfluh-hohfluh': "From the Brünig pass over the Halgenfluh to Hohfluh and back",
    'haslital-innertkirchen-urbachtal-loibalp': "From Innertkirchen up to Unterstock and the Loibalp above the Urbachtal",
    'haslital-kugelweg-reuti-bidmi': "The Kugelweg from Reuti up to Bidmi and back",
    'hausham-huberspitz-gindelalm': "From Hausham over the Huberspitz to the Gindelalm",
    'haut-giffre-chatillon-sur-cluses-to-cluses': "Châtillon-sur-Cluses down to Cluses and back",
    'haute-savoie-chalets-de-doran': "Chalets de Doran loop from Plan Chevallier",
    'haute-savoie-charmes-de-seythenex': "Les Charmes de Seythenex loop",
    'haute-savoie-lac-d-armancette': "Lac d’Armancette from La Frasse",
    'haute-savoie-lac-de-gers-from-samoens': "Lac de Gers from the Pont de Lédédian",
    'haute-savoie-pierre-fendue-from-lintre': "La Pierre Fendue loop from Lintre",
    'haute-savoie-plateau-des-pres-par-la-balme': "Plateau des Prés by La Balme from Notre-Dame-de-la-Gorge",
    'haute-savoie-rochebrune-crests': "Rochebrune crests loop from Le Leutaz",
    'haute-savoie-sentier-de-lornaz-verchaix': "Sentier de Lornaz loop from Verchaix",
    'hautes-alpes-balcons-de-rambaud': "Balcons de Rambaud",
    'hautes-alpes-clos-raffin': "Clos Raffin loop from Le Chazelet",
    'hautes-alpes-forts-dauphin-trois-tetes': "Fort Dauphin and Fort des Trois Têtes from La Vachette",
    'hautes-alpes-hameaux-de-vallouise': "The hamlets of Vallouise and Pelvoux",
    'hautes-alpes-lac-de-roue': "Lac de Roue belvederes from Arvieux",
    'hautes-alpes-lac-de-souliers': "Lac de Souliers from the Casse Déserte",
    'hautes-alpes-lac-des-beraudes': "Lac des Béraudes from Laval",
    'hautes-alpes-lac-des-chiens': "Lac des Chiens from Le Bourget",
    'hautes-alpes-lac-du-crachet': "Lac du Crachet from Crévoux",
    'hautes-alpes-lac-lavoir': "Lac Lavoir from the Granges de la Vallée Étroite",
    'hautes-alpes-lacs-long-et-rond': "Lac Long and Lac Rond loop from Laval",
    'hautes-alpes-laval-drayeres': "Laval to the Refuge des Drayères",
    'hautes-alpes-les-terrassettes': "Les Terrassettes from Boscodon Abbey",
    'hautes-alpes-port-st-pierre': "Port Saint-Pierre from Le Sauze-du-Lac",
    'hautes-alpes-tour-du-bois': "Tour du Bois from La Bâtie-Vieille",
    'heidiland-sargans-mels-wine-route': "Sargans – Mels vineyard path",
    'heidiland-wangs-pfarrer-kuenzle': "Pastor Künzle trail at Wangs",
    'heiligenblut-haritzersteig-bricciuskapelle': "The Haritzersteig to the Bricciuskapelle above Heiligenblut",
    'heiligenblut-jungfernsprung': "Heiligenblut to the Jungfernsprung waterfall",
    'il-rifugio-alpe-granda': "Our di Fondo to the Rifugio Alpe Granda",
    'il-val-sanguigno-rifugio-gianpace': "Val Sanguigno to the Rifugio Gianpace",
    'imagna-la-passata-brumano': "La Passata from Brumano",
    'imagna-roccoli-della-passata-strozza': "Roccoli della Passata from Strozza",
    'imer-sat-e346-chiesa-di-san-gottardo': "Chiesa di San Gottardo from Masi d'Imer",
    'interlaken-axalp-woodcarvers-trail': "Woodcarvers’ trail from Axalp to the Hinterburgseeli",
    'interlaken-iseltwald-muoschbachweg': "Muoschbachweg from Iseltwald",
    'interlaken-iseltwald-panorama': "Iseltwald panorama loop",
    'interlaken-iseltwald-senggflueweg': "Senggflueweg from Iseltwald",
    'interlaken-schwanden-blueme-loop': "Blueme tower loop from Schwanden",
    'interlaken-sigriswil-blueme': "Blueme lookout tower from Sigriswil",
    'iseo-colmi': "Santa Maria del Giogo to I Colmi",
    'iseo-piramidi-zone': "The earth pyramids of Zone",
    'iseo-riva-di-solto': "Riva di Solto panoramic loop",
    'iseo-sarnico-croce-predore': "Sarnico to the Croce di Predore by path 701",
    'isera-sat-o642-malga-somator': "Malga Somator from Patone",
    'isere-boucle-du-couzon': "Couzon loop from Saint-Pierre-de-Chartreuse",
    'isere-circuit-pedestre-alpage-des-cloutons': "Alpage des Cloutons loop from Saint-Honoré 1500",
    'isere-de-st-pierre-dentremont-a-corbel': "Saint-Pierre-d’Entremont to Corbel loop",
    'isere-la-vallee-de-la-gresse': "Gresse valley loop from Miribel-Lanchâtre",
    'isere-le-canal-de-clelles': "Clelles canal loop",
    'isere-le-fort-du-murier': "Fort du Murier loop above Gières",
    'isere-le-plateau-de-la-moliere': "Molière plateau loop above Autrans",
    'isere-tour-de-chichilianne': "Tour de Chichilianne",
    'katschberg-herzerlweg': "The Herzerlweg from the Katschberg to the Gamskogelhütte",
    'kiens-hofern-rundweg': "Circular walk at Hofern",
    'kiens-murmeltierweg-gruensee': "Marmot trail to the Grünsee",
    'kiens-st-sigmund-issinger-weiher': "From St. Sigmund to the Issinger Weiher",
    'kitzbuehel-lebenberg-runde': "The Lebenberg round from Kitzbühel by the Schwarzsee",
    'krimml-finkau-leitenkammerklamm-plattenkogel': "From the Finkau through the Leitenkammerklamm to the Plattenkogel",
    'kronplatz-attraverso-il-sentiero-panoramico-a-brunico': "Panoramic path from Olang to Bruneck",
    'kronplatz-erdpyramiden-platten': "Earth pyramids of Platten",
    'kronplatz-escursione-da-antermoia-attraverso-colac-val-a-rina': "Antermoia to Rina",
    'kronplatz-passeggiata-leggendaria-sul-kienberg': "The Kienberg legends loop",
    'kronplatz-passeggiata-san-vigilio-le-dla-creda': "San Vigilio to Lé dla Creda",
    'kronplatz-passeggiata-senza-barriere-brach-pieve-di-marebbe': "Brach to Pieve di Marebbe",
    'kronplatz-passeggiata-valdaora-monguelfo': "Olang to Welsberg by the reservoir",
    'kronplatz-san-lorenzo-maria-sares': "San Lorenzo to Maria Sares",
    'kronplatz-sentiero-della-roggia-a-gais-sentieri-degli-elementi': "The Gais channel path loop",
    'kronplatz-sentiero-tematico-tru-dles-liondes': "Tru dles Liondes",
    'kronplatz-sorafurcia-plan-de-corones': "Sorafurcia to Plan de Corones",
    'kronplatz-steinmeile': "Steinmeile stone trail",
    'kronplatz-sulle-tracce-della-lacerta-prima': "Lacerta Prima theme trail at Valdaora di Sopra",
    'kronplatz-talbodenweg-gais': "Valley-floor path from Gais towards Mühlen",
    'kronplatz-valdaora-di-sopra-goste': "Valdaora di Sopra to the Alte Goste",
    'kronplatz-valdaora-di-sotto-casola-bagni-di-pervalle': "Valdaora di Sotto to Bad Bergfall",
    'kufsteinerland-winterspaziergang-um-den-thiersee': "Around the Thiersee",
    'laghi-ameno-anello-azzurro': "Ameno Anello Azzurro, the mills of the Agogna",
    'laghi-mergozzo-montorfano': "Mergozzo to Montorfano along the Sentiero Azzurro",
    'lago-braies': "Lago di Braies Seeweg circuit",
    'lago-carezza': "Lago di Carezza Loop",
    'lago-sorapis': "Lago di Sorapis Trail",
    'lanzo-anello-mulino-turcin': "Mulino Turcin Loop, Lanzo Torinese",
    'lanzo-balme-lago-afframont': "Lake Afframont from Villaggio Albaron",
    'lario-alla-ricerca-di-un-panorama-unico': "Brogno to the Nuvolone viewpoint",
    'lario-anello-ai-piedi-del-monte-oriolo': "Lasnigo, Barni and the Crezzo lake",
    'lario-asso-funghi-di-terra': "Asso to the earth pyramids of Rezzago",
    'lario-brunate-e-le-sue-chiese': "Brunate churches loop",
    'lario-caslino-sullacqua': "Caslino d’Erba and the Lambro",
    'lario-dal-passo-del-giovo-al-rifugio-sommafiume': "Passo del Giovo to the Rifugio Sommafiume",
    'lario-eupilio-tra-segrino-e-cornizzolo': "Eupilio and the Madonna della Neve",
    'lario-il-sentiero-del-viandante': "Sentiero del Viandante: Varenna – Bellano",
    'lario-nel-cuore-del-triangolo-lariano': "Campoè to Cassina Enco",
    'lario-salendo-al-monte-scioscia-ad-ammirare-la-brianza': "Monte Scioscia viewpoint loop",
    'lavarone-sat-e298-sella-del-cavallo': "Sella del Cavallo from Masetti",
    'lavaux-cully-epesses-rivaz': "Lavaux vineyards from Cully to Rivaz",
    'le-quadre-monte-casale': "Monte Casale from Le Quadre",
    'lecco-cernusco-montevecchia-curone': "Montevecchia hills loop from Cernusco station",
    'lecco-curone-sant-ambrogio-al-monte': "Valle del Curone loop from Sant’Ambrogio al Monte",
    'lecco-valgreghentino-monte-di-brianza': "Monte di Brianza loop from Valgreghentino",
    'ledro-land-art-pur': "Ledro Land Art in the Pur pine wood",
    'ledro-sat-o403-bocca-di-trat': "Bocca di Trat from Lenzumo",
    'ledro-sat-o435-bocca-di-saval': "Bocca di Saval from Malga Trat",
    'ledro-sat-o452b-baita-vesi': "Baita Vesì from Ponte dei Carri",
    'ledro-sat-o459b-bochet-de-zori': "Bochet de Zori from Lenzumo",
    'ledro-trek-low-pieve-mezzolago': "The Ledro Trek Low from Pieve to Mezzolago",
    'lesachtal-spazierweg-maria-luggau-gailweg': "Gail river walk, Maria Luggau",
    'lesachtal-tuffbad': "Tuffbad loop, Lesachtal",
    'levico-forte-delle-benne': "Forte delle Benne above Levico Terme",
    'levico-rio-maggiore': "Along the Rio Maggiore in Levico Terme",
    'levico-strada-dei-pescatori': "The Strada dei Pescatori on Lake Levico",
    'levico-terme-sat-e235-busa-delle-scandole': "Busa delle Scandole from Luserna",
    'lienz-ederplan-runde-stronach': "Ederplan round from Stronach",
    'liguria-arenzano-aguetta-lago-tina': "Agueta and the Lago della Tina",
    'liguria-av-colle-di-nava-passo-di-prale': "Colle di Nava to Passo di Prale",
    'liguria-beactive-antola-casa-del-romano': "Casa del Romano to Monte Antola",
    'liguria-beactive-biassa-monesteroli': "Biassa to Monesteroli by the great stairway",
    'liguria-beactive-montenero-riomaggiore': "Montenero sanctuary to Riomaggiore",
    'liguria-beactive-sestri-punta-manara': "Sestri Levante to Punta Manara",
    'liguria-beactive-velva-monte-alpe': "Velva sanctuary to Monte Alpe di Maissana",
    'liguria-beigua-foresta-deiva': "The Foresta della Deiva loop",
    'liguria-beigua-piampaludo-monte-rama': "Piampaludo to Monte Rama",
    'liguria-beigua-vara-monte-argentea': "Vara Inferiore to Monte Argentea",
    'liguria-beigua-vara-monte-rama': "Vara Inferiore to Monte Rama",
    'liguria-cinque-terre-manarola-marvede': "Manarola to the Sella del Monte Marvede (path 506)",
    'liguria-cinque-terre-telegrafo-cigoletta': "Colle del Telegrafo to Cigoletta on the Cinque Terre ridge (AV5T)",
    'liguria-finale-balcone-sul-mare': "Balcone sul Mare above Varigotti",
    'liguria-genova-righi-trensasco': "Righi to Trensasco",
    'liguria-masone-forte-geremia': "Cascata del Serpente and Forte Geremia loop from Masone",
    'liguria-osm-acquabianca-ca-batin': "Acquabianca to Ca’ Batin",
    'liguria-osm-acquasanta-cappellina-baiarda': "Acquasanta to Cappellina Baiarda",
    'liguria-osm-acquasanta-passo-del-turchino': "Acquasanta to Passo del Turchino",
    'liguria-osm-airole-fanghetto': "Airole to Fanghetto",
    'liguria-osm-apricale-perinaldo': "Apricale to Perinaldo",
    'liguria-osm-arenzano-sentiero-inglesi-loop': "Sentiero degli Inglesi loop from Arenzano",
    'liguria-osm-bardineto-bric-agnellino': "Bardineto to Bric Agnellino",
    'liguria-osm-bardineto-bric-schenasso': "Bardineto to Bric Schenasso",
    'liguria-osm-bardineto-casa-forestale': "Bardineto to Casa Forestale",
    'liguria-osm-bardineto-giogo-di-giustenice': "Bardineto to Giogo di Giustenice",
    'liguria-osm-bardineto-giogo-di-giustenice-pianfieno': "Bardineto to Giogo di Giustenice via Pianfieno",
    'liguria-osm-bardineto-pianfieno': "Bardineto to Pianfieno",
    'liguria-osm-bastia-bric-ciappe-loop': "Bastia and Bric Ciappe loop",
    'liguria-osm-bastremoli-sella-del-monte-croce': "Bastremoli to Sella del Monte Croce",
    'liguria-osm-bavastrelli-monte-antola': "Bavastrelli to Monte Antola",
    'liguria-osm-bavastri-passo-del-colletto': "Bavastri to Passo del Colletto",
    'liguria-osm-beverone-rocchetta-vara': "Beverone to Rocchetta Vara",
    'liguria-osm-bonassola-montaretto': "Bonassola to Montaretto",
    'liguria-osm-bonassola-scernio': "Bonassola to Scernio",
    'liguria-osm-borgo-fornari-case-novella-superiore': "Borgo Fornari to Case Novella Superiore",
    'liguria-osm-bormida-madonna-della-neve': "Bormida to Madonna della Neve",
    'liguria-osm-bovecchio-baccadore': "Bovecchio to Baccadore",
    'liguria-osm-cabanne-passo-del-bozale': "Cabanne to Passo del Bozale",
    'liguria-osm-caffarella-scorticata': "Caffarella to Scorticata",
    'liguria-osm-caffarena-cappella-di-san-rocco': "Caffarena to Cappella di San Rocco",
    'liguria-osm-caffarena-lago-del-brugneto': "Caffarena to Lago del Brugneto",
    'liguria-osm-calizzano-fonte-della-greppia': "Calizzano to Fonte della Greppia",
    'liguria-osm-calvisio-colla-magnone': "Calvisio to Colla Magnone",
    'liguria-osm-campo-ligure-monte-bellavista': "Campo Ligure to Monte Bellavista",
    'liguria-osm-campo-ligure-monte-pracaban': "Campo Ligure to Monte Pracaban",
    'liguria-osm-campori-monte-bregaceto': "Campori to Monte Bregaceto",
    'liguria-osm-camposilvano-monte-penello': "Camposilvano to Monte Penello",
    'liguria-osm-carozzo-la-pieve': "Carozzo to La Pieve",
    'liguria-osm-carpasio-passo-del-maro': "Carpasio to Passo del Maro",
    'liguria-osm-carpeneto-rondanina': "Carpeneto to Rondanina",
    'liguria-osm-casa-alpe-lungo-borsa': "Casa Alpe to Lungo Borsa",
    'liguria-osm-casali-masso': "Casali to Masso",
    'liguria-osm-casali-prato': "Casali to Prato",
    'liguria-osm-casanova-di-rovegno-monte-montarlone': "Casanova di Rovegno to Monte Montarlone",
    'liguria-osm-cascina-gargassina-monte-calvo': "Cascina Gargassina to Monte Calvo",
    'liguria-osm-cascina-veirera-rossiglione': "Cascina Veirera to Rossiglione",
    'liguria-osm-case-il-pirolo-fontana-del-ratto': "Case il Pirolo to Fontana del Ratto",
    'liguria-osm-case-palazzo-monte-croce-loop': "Monte Croce loop from Case Palazzo",
    'liguria-osm-case-peroni-colli-di-valletti': "Case Peroni to Colli di Valletti",
    'liguria-osm-castiglione-chiavarese-santuario-di-velva': "Castiglione Chiavarese to Santuario di Velva",
    'liguria-osm-casun-du-rissu-case-luxiata': "Casun du Rissu to Case Luxiata",
    'liguria-osm-cerisola-lago-delle-lame': "Cerisola to Lago delle Lame",
    'liguria-osm-chiappa-colletta-delle-cianazze': "Chiappa to Colletta delle Cianazze",
    'liguria-osm-ciappo-dei-ceci-calvisio': "Ciappo dei Ceci to Calvisio",
    'liguria-osm-codeglia-monte-bermego': "Codeglia to Monte Bermego",
    'liguria-osm-colli-di-valletti-sella-del-monte-porcile': "Colli di Valletti to Sella del Monte Porcile",
    'liguria-osm-corniglia-la-cigoletta': "Corniglia to La Cigoletta",
    'liguria-osm-corsiglia-passo-di-stre-biurche': "Corsiglia to Passo di Stre Biurche",
    'liguria-osm-corvara-sant-anna': "Corvara to Sant’Anna",
    'liguria-osm-cravasco-monte-figne': "Cravasco to Monte Figne",
    'liguria-osm-cravasco-via-mea-pizzo-guercio': "Cravasco (Via Mea) to Pizzo Guercio",
    'liguria-osm-curlo-passo-della-gava': "Curlo to Passo della Gava",
    'liguria-osm-deiva-marina-sughere-loop': "Anello delle Sughere from Deiva Marina",
    'liguria-osm-dolceacqua-cima-tramontina': "Dolceacqua to Cima Tramontina",
    'liguria-osm-dolcina-alta-costa-secca': "Dolcina Alta to Costa Secca",
    'liguria-osm-dosso-foce-di-dosso-loop': "Foce di Dosso loop from Dosso",
    'liguria-osm-due-ponti-passo-della-rocca': "Due Ponti to Passo della Rocca",
    'liguria-osm-evigno-la-colla': "Evigno to La Colla",
    'liguria-osm-fascia-pian-della-cavalla': "Fascia to Pian della Cavalla",
    'liguria-osm-fezzano-case-villano': "Fezzano to Case Villano",
    'liguria-osm-foce-di-vaggi-colle-gruzze': "Foce di Vaggi to Colle Gruzze",
    'liguria-osm-fondocrosa-santuario-dell-acquasanta': "Fondocrosa to Santuario dell’Acquasanta",
    'liguria-osm-fontanigorda-monte-roccabruna': "Fontanigorda to Monte Roccabruna",
    'liguria-osm-fornola-santa-maria': "Fornola to Santa Maria",
    'liguria-osm-forte-crocetta-torre-di-granarolo': "Forte Crocetta to Torre di Granarolo",
    'liguria-osm-gallaneto-passo-prato-leone': "Gallaneto to Passo Prato Leone",
    'liguria-osm-ghiaia-costa': "Ghiaia to Costa",
    'liguria-osm-giogo-di-toirano-bardineto': "Giogo di Toirano to Bardineto",
    'liguria-osm-il-frate-monte-croci': "Il Frate to Monte Croci",
    'liguria-osm-il-piano-case-villano': "Il Piano to Case Villano",
    'liguria-osm-l-ago-monte-pistone-loop': "Monte Pistone loop from L’Ago",
    'liguria-osm-la-chiappa-stra': "La Chiappa to Stra",
    'liguria-osm-la-piana-la-madonnetta': "La Piana to La Madonnetta",
    'liguria-osm-la-serra-campo-di-gia': "La Serra to Campo di Già",
    'liguria-osm-lago-delle-lame-cascata-della-ravezza': "Lago delle Lame to Cascata della Ravezza",
    'liguria-osm-le-grazie-la-martina': "Le Grazie to La Martina",
    'liguria-osm-le-grazie-sant-antonio': "Le Grazie to Sant’Antonio",
    'liguria-osm-levanto-campodonia': "Levanto to Campodonia",
    'liguria-osm-levanto-colla-dei-bagari': "Levanto to Colla dei Bagari",
    'liguria-osm-lisorno-groppo': "Lisorno to Groppo",
    'liguria-osm-lorsica-passo-ventarola-nord': "Lorsica to Passo Ventarola Nord",
    'liguria-osm-luceto-pian-del-pero-loop': "Pian del Pero loop from Luceto",
    'liguria-osm-madonna-di-reggio-san-bernardino': "Madonna di Reggio to San Bernardino",
    'liguria-osm-mallare-colla-di-san-giacomo': "Mallare to Colla di San Giacomo",
    'liguria-osm-marola-cave-del-piano': "Marola to Cave del Piano",
    'liguria-osm-masone-pratorondanino': "Masone to Pratorondanino",
    'liguria-osm-mezzema-sella-crocetta': "Mezzema to Sella Crocetta",
    'liguria-osm-molino-del-piano-vallecchia': "Molino del Piano to Vallecchia",
    'liguria-osm-molino-i-boschi-vezzanelli': "Molino i Boschi to Vezzanelli",
    'liguria-osm-montale-san-gottardo': "Montale to San Gottardo",
    'liguria-osm-montemarcello-monte-marana-loop': "Monte Marana loop from Montemarcello",
    'liguria-osm-montoggio-casa-teitin': "Montoggio to Casa Teitin",
    'liguria-osm-montoggio-monte-bano': "Montoggio to Monte Bano",
    'liguria-osm-nervi-monte-cordona': "Nervi to Monte Cordona",
    'liguria-osm-nozarego-molini-di-san-fruttuoso': "Nozarego to Molini di San Fruttuoso",
    'liguria-osm-olmarello-monticello-loop': "Monticello loop from Olmarello",
    'liguria-osm-panaceto-boscaccio-loop': "Boscaccio loop from Panaceto",
    'liguria-osm-pannesi-colle-del-bado': "Pannesi to Colle del Bado",
    'liguria-osm-parazzuolo-monte-ramaceto': "Parazzuolo to Monte Ramaceto",
    'liguria-osm-passo-dei-giovi-pendici-ovest-del-bric-montaldo': "Passo dei Giovi to Pendici ovest del Bric Montaldo",
    'liguria-osm-passo-dell-incisa-monte-buio': "Passo dell’Incisa to Monte Buio",
    'liguria-osm-passo-della-cappelletta-monte-gottero': "Passo della Cappelletta to Monte Gottero",
    'liguria-osm-passo-di-ri-polverara': "Passo di Ri to Polverara",
    'liguria-osm-pian-sottano-tre-abeti': "Pian Sottano to Tre Abeti",
    'liguria-osm-piano-orizzontale-dei-giovi-bric-montaldo': "Piano Orizzontale dei Giovi to Pendici ovest del Bric Montaldo",
    'liguria-osm-piazza-case-ghiara': "Piazza to Case Ghiara",
    'liguria-osm-pietre-rosse-rovereto': "Pietre Rosse to Rovereto",
    'liguria-osm-pignone-prato-di-corno': "Pignone to Prato di Corno",
    'liguria-osm-ponteacqua-fumeri': "Ponteacqua to Fumeri",
    'liguria-osm-ponteacqua-pian-di-reste': "Ponteacqua to Pian di Reste",
    'liguria-osm-ponterosso-torre': "Ponterosso to Torre",
    'liguria-osm-pornassio-forte-bellarasco': "Pornassio to Forte Bellarasco",
    'liguria-osm-pra-cappellina-baiarda': "Prà to Cappellina Baiarda",
    'liguria-osm-priosa-monte-pagliaro': "Priosa to Monte Pagliaro",
    'liguria-osm-quaratica-porcale-superiore': "Quaratica to Porcale Superiore",
    'liguria-osm-quinto-monte-fasce': "Quinto to Monte Fasce",
    'liguria-osm-rebocco-sant-anna': "Rebocco to Sant’Anna",
    'liguria-osm-recco-sant-uberto': "Recco to Sant’Uberto",
    'liguria-osm-romito-magra-san-lorenzo': "Romito Magra to San Lorenzo",
    'liguria-osm-ronco-scrivia-monte-reale': "Ronco Scrivia to Monte Reale",
    'liguria-osm-rondanina-cassingheno': "Rondanina to Cassingheno",
    'liguria-osm-rondanina-fascia': "Rondanina to Fascia",
    'liguria-osm-roviasca-cascina-sarasino': "Roviasca to Cascina Sarasino",
    'liguria-osm-roviasca-colle-del-baraccone': "Roviasca to Colle del Baraccone",
    'liguria-osm-roviasca-colle-del-termine': "Roviasca to Colle del Termine",
    'liguria-osm-s-anna-ponte-negrone': "S. Anna to Ponte Negrone",
    'liguria-osm-san-benedetto-beverino-loop': "San Benedetto and Beverino loop",
    'liguria-osm-san-bernardo-di-mendatica-mendatica': "San Bernardo di Mendatica to Mendatica",
    'liguria-osm-san-carlo-di-cese-monte-penello': "San Carlo di Cese to Monte Penello",
    'liguria-osm-san-carlo-di-cese-monte-proratado': "San Carlo di Cese to Monte Proratado",
    'liguria-osm-san-desiderio-loop': "San Desiderio loop",
    'liguria-osm-san-giacomo-costa-di-san-giacomo': "San Giacomo to Costa di San Giacomo",
    'liguria-osm-san-giacomo-costigliolo': "San Giacomo to Costigliolo",
    'liguria-osm-san-giacomo-san-salvatore': "San Giacomo to San Salvatore",
    'liguria-osm-san-gottardo-forte-diamante': "San Gottardo to Forte Diamante",
    'liguria-osm-san-lorenzo-cambia': "San Lorenzo to Cambia",
    'liguria-osm-san-lorenzo-della-costa-sella-gaixella': "San Lorenzo della Costa to Sella Gaixella",
    'liguria-osm-san-martino-di-paravanico-colle-canile': "San Martino di Paravanico to Colle Canile",
    'liguria-osm-san-nicolo-castellaro-loop': "Castellaro loop from San Nicolò",
    'liguria-osm-san-pietro-di-masone-sella-ovest-del-bric-del-terma': "San Pietro di Masone to Sella ovest del Bric del Terma",
    'liguria-osm-san-rocco-passo-del-barbiere': "San Rocco to Passo del Barbiere",
    'liguria-osm-san-rocco-pietre-strette': "San Rocco to Pietre Strette",
    'liguria-osm-sant-eusebio-forte-ratti': "Sant’Eusebio to Forte Ratti",
    'liguria-osm-santa-margherita-ligure-pietre-strette': "Santa Margherita Ligure to Pietre Strette",
    'liguria-osm-santo-stefano-al-mare-costa-dell-omo': "Santo Stefano al Mare to Costa dell’Omo",
    'liguria-osm-santo-stefano-d-aveto-monte-maggiorasca': "Santo Stefano d’Aveto to Monte Maggiorasca",
    'liguria-osm-santo-stefano-d-aveto-monte-roncalla': "Santo Stefano d’Aveto to Monte Roncalla",
    'liguria-osm-santo-stefano-d-aveto-passo-della-roncalla': "Santo Stefano d’Aveto to Passo della Roncalla",
    'liguria-osm-santuario-dell-acquasanta-pietra-di-issel': "Santuario dell’Acquasanta to Pietra di Issel",
    'liguria-osm-sottocolle-bragalla': "Sottocolle to Bragalla",
    'liguria-osm-suvero-casoni': "Suvero to Casoni",
    'liguria-osm-teglia-cancello-dell-avvocato': "Teglia to Cancello dell’Avvocato",
    'liguria-osm-terisso-gambatesa': "Terisso to Gambatesa",
    'liguria-osm-termine-di-roverano-carrodano-inferiore': "Termine di Roverano to Carrodano Inferiore",
    'liguria-osm-terrizzo-forte-cavour': "Terrizzo to Forte Cavour",
    'liguria-osm-tonno-monte-buio': "Tonno to Monte Buio",
    'liguria-osm-tonno-piancassina': "Tonno to Piancassina",
    'liguria-osm-torpiana-costa-cavallara-loop': "Torpiana and Costa Cavallara loop",
    'liguria-osm-torpiana-foce-di-cavagina': "Torpiana to Foce di Cavagina",
    'liguria-osm-torre-di-vobbia-castello-della-pietra': "Torre di Vobbia to Castello della Pietra",
    'liguria-osm-torriglia-cappella-di-garaventa': "Torriglia to Cappella di Garaventa",
    'liguria-osm-traso-monte-croce-dei-fo': "Traso to Monte Croce dei Fo",
    'liguria-osm-tre-fontane-monte-bano': "Tre Fontane to Monte Bano",
    'liguria-osm-tuvo-monte-focone': "Tuvo to Monte Focone",
    'liguria-osm-upega-colla-bassa': "Upega to Colla Bassa",
    'liguria-osm-valdipino-ponzo': "Valdipino to Ponzò",
    'liguria-osm-valgiuncata-monte-stronzo': "Valgiuncata to Monte Stronzo",
    'liguria-osm-valico-della-foce-grata': "Valico della Foce to Grata",
    'liguria-osm-valle-di-malacqua-foce-di-lavaggio': "Valle di Malacqua to Foce di Lavaggio",
    'liguria-osm-vallesanta-colletto': "Vallesanta to Colletto",
    'liguria-osm-vara-pie-di-foce': "Vara to Pie’ di Foce",
    'liguria-osm-velva-cottarzo': "Velva to Cottarzo",
    'liguria-osm-velva-monte-pietra-di-vasca-west-side': "Velva to Monte Pietra di Vasca (west side)",
    'liguria-osm-venere-azzurra-pugliola': "Venere Azzurra to Pugliola",
    'liguria-osm-ventarola-sella-nord-del-monte-roncazi': "Ventarola to Sella nord del Monte Roncazi",
    'liguria-osm-vezzola-la-debbia': "Vezzola to La Debbia",
    'liguria-osm-viga-molino-acerbi': "Vigà to Molino Acerbi",
    'liguria-osm-villanoce-re-di-coppe': "Villanoce to Re di Coppe",
    'liguria-osm-vobbietta-bric-delle-camere': "Vobbietta to Bric delle Camere",
    'liguria-osm-volastra-case-pianca': "Volastra to Case Pianca",
    'liguria-osm-zanego-ameglia': "Zanego to Ameglia",
    'liguria-portofino-vetta-paraggi-loop': "Portofino Vetta, Paraggi and Portofino loop",
    'limone-cascata-di-sopino': "The Sopino waterfall from the lakefront of Limone sul Garda",
    'limone-sentiero-del-sole': "The Sentiero del Sole and the cycle path above Lake Garda at Limone",
    'livinallongo-del-col-di-lana-osmcai-045-sotto-rifugio-cherz': "Sotto Rifugio Cherz from Varda",
    'livinallongo-del-col-di-lana-osmcai-37-castello-di-andraz': "Castello di Andraz from Agai",
    'lombardia-bergamo-colle-maresana': "Bergamo to the Colle della Maresana",
    'lombardia-reggetto-piani-di-artavaggio': "Reggetto to the Piani di Artavaggio",
    'lombardy-adrara-san-martino-valico-di-san-fermo': "Valico di San Fermo from Adrara San Martino",
    'lombardy-airuno-monte-di-san-genesio': "Monte di San Genesio from Airuno",
    'lombardy-albavilla-rifugio-bolettone': "Rifugio Bolettone from Albavilla",
    'lombardy-albino-forcella-di-pradalunga': "Forcella di Pradalunga from Albino",
    'lombardy-albino-rifugio-santa-maria-di-misma': "Rifugio Santa Maria di Misma from Albino",
    'lombardy-aldea-tre-faggi': "Tre Faggi from Aldea",
    'lombardy-algua-pradai': "Pradai from Algua",
    'lombardy-alpe-boggioni-rifugio-alp-de-volt': "Rifugio Alp de Volt from Alpe Boggioni",
    'lombardy-alpe-del-vicere-pian-della-rovere': "Pian della Rovere from Alpe del Vicerè",
    'lombardy-alpe-di-colonno-alpe-di-sala': "Alpe di Sala from Alpe di Colonno",
    'lombardy-alpe-di-crinco-rifugio-bugone': "Rifugio Bugone from Alpe di Crinco",
    'lombardy-alpe-di-crinco-rifugio-prabello': "Rifugio Prabello from Alpe di Crinco",
    'lombardy-alpe-erba-alpe-logone': "Alpe Logone from Alpe Erba",
    'lombardy-alpe-giumello-alpe-ortighera-san-ulderico': "Alpe Ortighera - San Ulderico from Alpe Giumello",
    'lombardy-alpe-leveja-sant-amate': "Sant'Amate from Alpe Leveja",
    'lombardy-alpe-piazza-alpe-di-mezzo': "Alpe di Mezzo from Alpe Piazza",
    'lombardy-alpe-piella-ca-bossi': "Ca' Bossi from Alpe Piella",
    'lombardy-alpe-premur-cappella-di-san-rocco': "Cappella di San Rocco from Alpe Premur",
    'lombardy-alpetto-caval-di-barni': "Caval di Barni from Alpetto",
    'lombardy-ambriola-chiesa-di-san-pietro-apostolo-e-martire': "Chiesa di San Pietro Apostolo e Martire from Ambriola",
    'lombardy-anfurro-ortighera': "Ortighera from Anfurro",
    'lombardy-artesso-monte-legnoncino': "Monte Legnoncino from Artesso",
    'lombardy-avigeer-porsciil': "Porscìil from Avigèer",
    'lombardy-bagnella-san-pantaleone': "San Pantaleone from Bagnella",
    'lombardy-baita-curtafe-roncola-alta': "Roncola Alta from Baita Curtafe",
    'lombardy-baita-remondaccia-campecc': "Campecc from Baita Remondaccia",
    'lombardy-baite-barresi-passo-del-gandazzo': "Passo del Gandazzo from Baite Barresi",
    'lombardy-baite-dei-forni-rifugio-pizzini-frattola': "Rifugio Pizzini-Frattola from Baite dei Forni",
    'lombardy-baite-paluetta-baita-caricc': "Baita Caricc from Baite Paluetta",
    'lombardy-ballabio-sass-quader': "Sass Quader from Ballabio",
    'lombardy-barnengo-chiesa-di-sant-anna': "Chiesa di Sant'Anna from Barnengo",
    'lombardy-berola-san-bernardo': "San Bernardo from Berola",
    'lombardy-berzo-san-fermo-col-croce': "Col Croce from Berzo San Fermo",
    'lombardy-berzo-san-fermo-il-casino': "Il Casino from Berzo San Fermo",
    'lombardy-bessimo-inferiore-anfurro': "Anfurro from Bessimo Inferiore",
    'lombardy-bistro-pozza-monte-barzena': "Pozza Monte Barzena from Bistro",
    'lombardy-bodone-sella-di-paregna': "Sella di Paregna from Bodone",
    'lombardy-bolla-bocchetta-d-orimento': "Bocchetta d'Orimento from Bolla",
    'lombardy-bondo-petello-cantul': "Cantul from Bondo Petello",
    'lombardy-borno-sentiero-degli-abeti-rossi': "Sentiero degli abeti rossi",
    'lombardy-borno-sentiero-delle-palete': "Sentiero delle Palete",
    'lombardy-bracca-fenii': "Fenii from Bracca",
    'lombardy-brembilla-forcella-di-berbenno': "Forcella di Berbenno from Brembilla",
    'lombardy-bruga-ca-verina': "Ca'Verina from Bruga",
    'lombardy-brunate-santuario-di-santa-rita': "Santuario di Santa Rita from Brunate",
    'lombardy-ca-della-selva-piani-di-barra': "Piani di Barra from Ca' della Selva",
    'lombardy-ca-di-zocc-casina-bianca': "Casina Bianca from Cà di Zocc",
    'lombardy-ca-di-zocc-pian-della-mussa': "Pian della Mussa from Cà di Zocc",
    'lombardy-ca-donzelli-rifugio-lupi-di-brembilla': "Rifugio Lupi di Brembilla from Cà Donzelli",
    'lombardy-ca-fracia-teglio': "Teglio from Ca' Fracia",
    'lombardy-cadalbert-la-pecianeccia': "La Pecianeccia from Cadalbert",
    'lombardy-cadelfoglia-cat': "CAT from Cadelfoglia",
    'lombardy-cagnoletti-i-pizzi': "I Pizzi from Cagnoletti",
    'lombardy-cailina-cascina-quarone-di-sopra': "Cascina Quarone di Sopra from Cailina",
    'lombardy-calchera-sochele': "Söchèle from Calchera",
    'lombardy-cambreceir-di-sotto-mot': "Mot from Cambreceir di sotto",
    'lombardy-cambrembo-passo-di-tartano': "Passo di Tartano from Cambrembo",
    'lombardy-campaccio-passo-foscagno': "Passo Foscagno from Campaccio",
    'lombardy-campelli-baita-del-meriggio': "Baita del Meriggio from Campelli",
    'lombardy-campo-passo-di-varadega': "Passo di Varadega from Campo",
    'lombardy-campolungo-inferiore-passo-del-crestoso': "Passo del Crestoso from Campolungo Inferiore",
    'lombardy-campsirago-crosaccia': "Crosaccia from Campsirago",
    'lombardy-campsirago-monte-di-san-genesio': "Monte di San Genesio from Campsirago",
    'lombardy-cane-corni-della-torre': "Corni della Torre from Canè",
    'lombardy-cane-pe-de-corf': "Pè de corf",
    'lombardy-capanna-bruno-bocchetta-d-orimento': "Bocchetta d'Orimento from Capanna Bruno",
    'lombardy-capo-foppa-passo-baciamorti': "Passo Baciamorti from Capo Foppa",
    'lombardy-caprile-inferiore-alpe-cantedoldo': "Alpe Cantedoldo from Caprile Inferiore",
    'lombardy-caraver-san-bartolomeo': "San Bartolomeo from Caraver",
    'lombardy-carenno-pertus': "Pertüs from Carenno",
    'lombardy-caricatore-crusal': "Crusal from Caricatore",
    'lombardy-caricatore-monte-curto': "Monte Curto from Caricatore",
    'lombardy-caricatore-sentiero-della-valle-gandine': "Sentiero della Valle Gandine",
    'lombardy-carona-passo-della-croce': "Passo della Croce from Carona",
    'lombardy-carosso-la-passata': "La Passata from Carosso",
    'lombardy-casargo-cascata-di-pomaleccio': "Cascata di Pomaleccio from Casargo",
    'lombardy-casciantanee-bocchetta-di-vallunga': "Bocchetta di Vallunga from Casciantanée",
    'lombardy-cascina-barina-sentiero-gruppo-sella-lorenzini': "Sentiero Gruppo Sella Lorenzini",
    'lombardy-cascina-oro-ceppo-della-forcola': "Ceppo della Forcola from Cascina Oro",
    'lombardy-cascina-oro-rifugio-sec-marisa-consigliere': "Rifugio SEC Marisa Consigliere from Cascina Oro",
    'lombardy-casco-ca-muratori': "Cà Muratori from Casco",
    'lombardy-case-saline-cappella-delle-paoline': "Cappella delle Paoline from Case Saline",
    'lombardy-casere-di-maggio-la-foppa': "La Foppa from Casere di Maggio",
    'lombardy-casermetta-di-orimento-monte-generoso': "Monte Generoso from Casermetta di Orimento",
    'lombardy-casette-dossena': "Dossena from Casette",
    'lombardy-casette-miniere-del-paglio': "Miniere del Paglio from Casette",
    'lombardy-casone-giardino-alpino-valcava': "Giardino Alpino Valcava from Casone",
    'lombardy-castellaccio-bertola': "Bertola from Castellaccio",
    'lombardy-castellana-roccolo-delle-pozzette': "Roccolo delle Pozzette from Castellana",
    'lombardy-castello-di-caspoggio-chiesa-in-valmalenco': "Chiesa in Valmalenco from Castello di Caspoggio",
    'lombardy-cavallaro-piazz': "Piazz from Cavallaro",
    'lombardy-caversano-laghetto-del-pertus': "Laghetto del Pertüs from Caversano",
    'lombardy-caversano-pertus': "Pertüs from Caversano",
    'lombardy-cepp-ross-tamon': "Tàmon from Cèpp Ross",
    'lombardy-ceppo-rosso-alpe-di-carella': "Alpe di Carella from Ceppo Rosso",
    'lombardy-ceppo-rosso-chiesa-di-san-miro-al-monte': "Chiesa di San Miro al Monte from Ceppo Rosso",
    'lombardy-ceppo-rosso-savino-giordano': "Savino Giordano from Ceppo Rosso",
    'lombardy-chi-de-aca-chiesa': "Chiesa from Chi Dé Aca",
    'lombardy-chignolo-d-oneta-passo-di-pradaccio': "Passo di Pradaccio from Chignolo d'Oneta",
    'lombardy-cimaschi-quarone-di-sopra': "Quarone di Sopra from Cimaschi",
    'lombardy-civiglio-santuario-di-santa-rita': "Santuario di Santa Rita from Civiglio",
    'lombardy-col-croce-chiesa-di-sant-antonio-abate': "Chiesa di Sant'Antonio Abate from Col Croce",
    'lombardy-coldara-col-fopa': "Col Fopa from Coldara",
    'lombardy-colderol-rifugio-monte-vaccaro': "Rifugio Monte Vaccaro from Colderöl",
    'lombardy-colle-di-caf-foppalupo': "Foppalupo from Colle di Caf",
    'lombardy-comenduno-ganda': "Ganda from Comenduno",
    'lombardy-comia-bocchetta-d-orimento': "Bocchetta d'Orimento from Comia",
    'lombardy-compart-baitel-moton-da-l-al': "Baitel Moton da l'Al from Compart",
    'lombardy-corna-imagna-sentiero-della-cultura-casearia-tra-le-valli-ima': "Sentiero della Cultura Casearia - tra le valli Imagna e Brembilla",
    'lombardy-cornelli-giro-delle-contrade-di-fondra': "Giro delle contrade di Fondra",
    'lombardy-cortebona-bocchetta-di-val-massa': "Bocchetta di Val Massa from Cortebona",
    'lombardy-cortelghe-passabocche': "Passabocche from Cortelghe",
    'lombardy-cortivazzo-gatera': "Gatéra from Cortivazzo",
    'lombardy-costalottiere-capanna-bivacco-monte-magnodeno': "Capanna Bivacco Monte Magnodeno from Costalottiere",
    'lombardy-crandola-valsassina-chiesa-della-madonna-degli-alpini': "Chiesa della Madonna degli Alpini from Crandola Valsassina",
    'lombardy-croce-di-salven-malga-zumella': "Malga Zumella from Croce di Salven",
    'lombardy-croce-monti-nava': "Monti Nava from Croce",
    'lombardy-crocetta-baita-altissimo': "Baita Altissimo from Crocetta",
    'lombardy-crocetta-percorso-dell-acqua': "Percorso dell'acqua",
    'lombardy-cusato-passo-croce-di-zone': "Passo Croce di Zone from Cusato",
    'lombardy-cusio-giro-del-pizzo-di-cusio': "Giro del Pizzo di Cusio",
    'lombardy-deviscio-chiesa-di-san-giovanni-battista': "Chiesa di San Giovanni Battista from Deviscio",
    'lombardy-dicinisio-colma-del-bosco': "Colma del Bosco from Dicinisio",
    'lombardy-disdiroli-tre-faggi': "Tre Faggi from Disdiroli",
    'lombardy-donico-alpeggio-presolana': "Alpeggio Presolana from Donico",
    'lombardy-doss-dei-asegn-quarone-di-sopra': "Quarone di Sopra from Doss dei Asegn",
    'lombardy-dossena-monte-vaccareggio': "Monte Vaccareggio from Dossena",
    'lombardy-dosso-di-plai-pozza-di-guccione': "Pozza di Guccione from Dosso di Plai",
    'lombardy-dosso-ronco': "Ronco from Dosso",
    'lombardy-eira-monte-della-neve': "Monte della Neve from Eira",
    'lombardy-eira-ponte-del-brum': "Ponte del Brum from Eira",
    'lombardy-el-dryz-del-lyn-chiesa-di-san-benedetto-in-val-perlana': "Chiesa di San Benedetto in Val Perlana from el Dryz del Lyn",
    'lombardy-el-dryz-del-lyn-cumulo': "Cumulo from el Dryz del Lyn",
    'lombardy-erbanno-prat-de-sura': "Prat de Sura from Erbanno",
    'lombardy-ermogna-monte-san-zeno': "Monte San Zeno from Ermogna",
    'lombardy-fael-ceppo-della-forcola': "Ceppo della Forcola from Fael",
    'lombardy-fael-rifugio-sec-marisa-consigliere': "Rifugio SEC Marisa Consigliere from Fael",
    'lombardy-federia-chiesa-dell-addolorata-in-val-federia': "Chiesa dell'Addolorata in Val Federia from Federia",
    'lombardy-felisa-santuario-della-madonna-della-cornabusa': "Santuario della Madonna della Cornabusa from Felisa",
    'lombardy-ferrari-carro': "Carro from Ferrari",
    'lombardy-fontane-i-puzz': "I Püzz from Fontàne",
    'lombardy-fontanella-anello-serina': "Anello Serina",
    'lombardy-foppa-rifugio-cesare-mitta': "Rifugio Cesare Mitta from Foppa",
    'lombardy-foppe-ristoro-malga-magnolta': "Ristoro Malga Magnolta from Foppe",
    'lombardy-foppelle-passo-grialeggio': "Passo Grialeggio from Foppelle",
    'lombardy-fraccia-bivacco-zamboni': "Bivacco Zamboni from Fraccia",
    'lombardy-fraciscio-marcadello': "Marcadello from Fraciscio",
    'lombardy-fraine-chiesa-di-san-michele': "Chiesa di San Michele from Fraine",
    'lombardy-frerola-pizzo-rabbioso': "Pizzo Rabbioso from Frerola",
    'lombardy-fugazzi-canto-basso': "Canto Basso from Fugazzi",
    'lombardy-gabbiato-rifugio-alpino-gruppo-di-polaveno': "Rifugio Alpino Gruppo di Polaveno from Gabbiato",
    'lombardy-gaggio-di-monastero-foppa': "Foppa from Gaggio di Monastero",
    'lombardy-galera-alpe-morso-alto': "Alpe Morso Alto from Galera",
    'lombardy-giabbio-sorent': "Sorént from Giabbio",
    'lombardy-gorla-la-forcoletta': "La Forcoletta from Gorla",
    'lombardy-gotrosio-baite-presure': "Baite Presure from Gotrosio",
    'lombardy-gotrosio-trosc': "Trosc from Gotrosio",
    'lombardy-grasso-ponte-di-forcola': "Ponte di Forcola from Grasso",
    'lombardy-gre-san-rocco': "San Rocco from Gré",
    'lombardy-grom-prima-baita-alpe-vaccaro': "Prima Baita Alpe Vaccaro from Grom",
    'lombardy-gronfaleggio-col-pedrino': "Col Pedrino from Gronfaleggio",
    'lombardy-i-ciar-pila': "Pila from I Ciar",
    'lombardy-i-ciar-rifugio-magnolini': "Rifugio Magnolini from I Ciar",
    'lombardy-i-sel-i-marz': "I Marz from I Sel",
    'lombardy-la-forcella-alpe-agoredo': "Alpe Agoredo from La Forcella",
    'lombardy-la-piazza-masone': "Masone from La Piazza",
    'lombardy-la-plagna-cima-di-grom': "Cima di Grom from La Plagna",
    'lombardy-la-radio-baite-bruno': "Baite Brunò from La Radio",
    'lombardy-la-ronca-oga': "Oga from La Ronca",
    'lombardy-la-rovinata-monte-magnodeno': "Monte Magnodeno from La Rovinata",
    'lombardy-la-sella-cerena': "Cerena from La Sella",
    'lombardy-laghetto-passo-del-pertus': "Passo del Pertüs from Laghetto",
    'lombardy-lago-delle-scale-pizzo-della-croce-di-monte-scale': "Pizzo della Croce di Monte Scale from Lago delle Scale",
    'lombardy-laino-bocchetta-di-colonno': "Bocchetta di Colonno from Laino",
    'lombardy-lanzada-cima-sassa': "Cima Sassa from Lanzada",
    'lombardy-lanzo-d-intelvi-bocchetta-d-orimento': "Bocchetta d'Orimento from Lanzo d'Intelvi",
    'lombardy-laorca-monte-melma': "Monte Melma from Laorca",
    'lombardy-lasnigo-chiesa-dei-santi-cosma-e-damiano': "Chiesa dei Santi Cosma e Damiano from Lasnigo",
    'lombardy-lasnigo-chiesa-di-sant-antonio-abate': "Chiesa di Sant'Antonio Abate from Lasnigo",
    'lombardy-lavone-passo-del-santellone': "Passo del Santellone from Lavone",
    'lombardy-lorentino-passo-della-pertulena': "Passo della Pertulena from Lorentino",
    'lombardy-maicco-il-casino': "Il Casino from Maicco",
    'lombardy-maisi-campelli': "Campelli from Maisi",
    'lombardy-malga-dell-alpe-ponte-dell-alpe': "Ponte dell'Alpe from Malga dell'Alpe",
    'lombardy-malga-rosello-di-sopra-passo-delle-sette-crocette': "Passo delle Sette Crocette from Malga Rosello di Sopra",
    'lombardy-marconaga-monte-di-san-genesio': "Monte di San Genesio from Marconaga",
    'lombardy-medega-passo-del-canto': "Passo del Canto from Medega",
    'lombardy-menegotto-passo-del-sabbione': "Passo del Sabbione from Menegotto",
    'lombardy-merla-sentiero-delle-miniere': "Sentiero delle Miniere",
    'lombardy-mezzegra-sasso-di-piazzo': "Sasso di Piazzo from Mezzegra",
    'lombardy-miragolo-san-marco-chiesa-di-san-marco': "Chiesa di San Marco from Miragolo San Marco",
    'lombardy-miravalle-ceisa-di-sopra': "Ceisa di Sopra from Miravalle",
    'lombardy-moia-sasso-della-vecchia': "Sasso della Vecchia from Moia",
    'lombardy-molini-corone': "Corone from Molini",
    'lombardy-mondaro-roccolo-di-san-zeno': "Roccolo di San Zeno from Mondaro",
    'lombardy-monno-sambucc': "Sambùcc",
    'lombardy-montalto-alpe-piazza': "Alpe Piazza from Montalto",
    'lombardy-monte-alpe-zandila-passo-zandila': "Alpe zandila passo zandila from Monte",
    'lombardy-monte-dei-frati-faee-alto': "Faée Alto from Monte dei Frati",
    'lombardy-monte-di-sovere-laghetto-crus': "Laghetto Crus from Monte di Sovere",
    'lombardy-monte-marone-chiesa-di-sant-antonio': "Chiesa di Sant'Antonio from Monte Marone",
    'lombardy-monte-pingiolo-valle-delle-pertiche': "Valle delle Pertiche from Monte Pingiolo",
    'lombardy-monti-di-breglia-rifugio-menaggio': "Rifugio Menaggio from Monti di Breglia",
    'lombardy-mornico-alpe-set': "Alpe Set from Mornico",
    'lombardy-mugnano-ossino': "Ossino from Mugnano",
    'lombardy-mulino-baitel-del-lozz': "Baitel del Lozz from Mulino",
    'lombardy-mulino-ca-rovellasca': "Ca' Rovellasca from Mulino",
    'lombardy-narozz-culcinera': "Culcinera from Naròzz",
    'lombardy-navertino-chalet-lova': "Chalet Lova from Navertino",
    'lombardy-navezze-sentiero-della-valle-di-faidolo': "Sentiero della Valle di Faidolo",
    'lombardy-negrigniana-colle-del-giogo': "Colle del Giogo from Negrigniana",
    'lombardy-neguggio-chiesa-di-san-giovanni-battista': "Chiesa di San Giovanni Battista from Neguggio",
    'lombardy-nembre-malga-aguina': "Malga Aguina from Nembre",
    'lombardy-nespello-rifugio-g-a-m-al-monte-suchello': "Rifugio G.A.M. al monte Suchello from Nespello",
    'lombardy-ogne-bosco-blu-pozze-val-sorda': "Pozze Val Sorda from Ogne Bosco Blu",
    'lombardy-olda-chiesa-di-san-giacomo': "Chiesa di San Giacomo from Olda",
    'lombardy-olda-costa-di-peghera': "Costa di Peghera from Olda",
    'lombardy-olera-monte-di-nese': "Monte di Nese from Olera",
    'lombardy-olgiate-molgora-crosaccia': "Crosaccia from Olgiate Molgora",
    'lombardy-oltre-il-colle-chiesa-di-santa-maria-nascente': "Chiesa di Santa Maria Nascente from Oltre il Colle",
    'lombardy-oltre-il-colle-zambla-bassa': "Zambla Bassa from Oltre il Colle",
    'lombardy-orimento-monte-generoso': "Monte Generoso from Orimento",
    'lombardy-osm-albino-forcella-di-pradalunga': "Albino to Forcella di Pradalunga",
    'lombardy-osm-bratta-colderone': "Bratta to Colderone",
    'lombardy-osm-bratta-colle-cargadura': "Bratta to Colle Cargadura",
    'lombardy-osm-cavaggio-corna-imagna-piazzacava': "Cavaggio (Corna Imagna) to Piazzacava",
    'lombardy-osm-costa-di-serina-passo-barbata': "Costa di Serina to Passo Barbata",
    'lombardy-osm-dossena-costa-villa-val-parina': "Dossena (Costa Villa) to Val Parina",
    'lombardy-osm-forcella-di-olino-monte-resegone': "Forcella di Olino to Monte Resegone",
    'lombardy-osm-gromolo-monte-soresano': "Gromolo to Monte Soresano",
    'lombardy-osm-miniere-del-paglio-santissima-trinita-dossena': "Miniere del Paglio to Santissima Trinità (Dossena)",
    'lombardy-osm-prati-alti-fienile-piazzolo': "Prati Alti to Fienile Piazzolo",
    'lombardy-osm-san-gregorio-colle-del-giogo': "San Gregorio loop",
    'lombardy-osm-scala-della-forcella-rifugio-monte-vaccaro': "Scala della Forcella to Rifugio Monte Vaccaro",
    'lombardy-osm-zogno-casel': "Zogno to Casèl",
    'lombardy-pagnano-chiesetta-della-buona-morte': "Chiesetta della Buona Morte from Pagnano",
    'lombardy-passabocche-monte-agolo': "Monte Agolo from Passabocche",
    'lombardy-pian-della-palla-colle-di-zambla': "Colle di Zambla from Pian della Palla",
    'lombardy-pian-delle-betulle-cima-del-laghetto': "Cima del Laghetto from Pian delle Betulle",
    'lombardy-pian-delle-castagne-rifugio-vincino': "Rifugio Vincino from Pian delle Castagne",
    'lombardy-pianella-bocchetta-d-orimento': "Bocchetta d'Orimento from Pianella",
    'lombardy-piani-d-erna-capanna-alpinisti-monzesi': "Capanna Alpinisti Monzesi from Piani d'Erna",
    'lombardy-piani-d-erna-palazzetto': "Palazzetto from Piani d'Erna",
    'lombardy-piani-d-erna-rifugio-luigi-azzoni': "Rifugio Luigi Azzoni from Piani d'Erna",
    'lombardy-piani-di-artavaggio-rifugio-gherardi': "Rifugio Gherardi from Piani di Artavaggio",
    'lombardy-piani-di-caregno-dos-de-macc': "Dos de Macc from Piani di Caregno",
    'lombardy-piani-di-caregno-malga-stalletti-alti': "Malga Stalletti Alti from Piani di Caregno",
    'lombardy-piano-delle-alpi-capanna-bruno': "Capanna Bruno from Piano delle Alpi",
    'lombardy-piazza-brembana-chiesa-di-san-rocco': "Chiesa di San Rocco from Piazza Brembana",
    'lombardy-piazza-brembana-olmo-al-brembo': "Olmo al Brembo from Piazza Brembana",
    'lombardy-piazza-brembana-roccolo-di-calche': "Roccolo di Calche from Piazza Brembana",
    'lombardy-piazza-del-santuario-chiesa-del-sassello': "Chiesa del Sassello from Piazza del Santuario",
    'lombardy-piazzatorre-torcola-vaga': "Torcola Vaga from Piazzatorre",
    'lombardy-piazzo-chiesa-di-san-rocco': "Chiesa di San Rocco from Piazzo",
    'lombardy-piazzolo-dalco': "Dalco from Piazzolo",
    'lombardy-piazzolo-roccolo-di-calche': "Roccolo di Calche from Piazzolo",
    'lombardy-pigra-alpe-di-colonno': "Alpe di Colonno from Pigra",
    'lombardy-pila-san-fermo': "San Fermo from Pila",
    'lombardy-pila-sette-colli': "Sette Colli from Pila",
    'lombardy-pilzone-punta-dell-orto': "Punta dell'Orto from Pilzone",
    'lombardy-plagna-vivazzo': "Vivazzo from Plagna",
    'lombardy-ponna-superiore-bolla-del-tellero': "Bolla del Tellero from Ponna Superiore",
    'lombardy-ponte-dell-acqua-ca-san-marco': "Ca' San Marco from Ponte dell'Acqua",
    'lombardy-ponte-dell-acqua-dosso-gambetta': "Dosso Gambetta from Ponte dell'Acqua",
    'lombardy-ponte-frera-lago-verde': "Lago Verde from Ponte Frera",
    'lombardy-ponte-giurino-ca-canzo-valpiana': "Cà Canzo - Valpiana from Ponte Giurino",
    'lombardy-pontida-canto': "Canto from Pontida",
    'lombardy-ponzate-baita-fabrizio': "Baita Fabrizio from Ponzate",
    'lombardy-portec-forcella-di-bura': "Forcella di Bura from Portec",
    'lombardy-portec-zucco-di-pralongone': "Zucco di Pralongone from Portec",
    'lombardy-portici-roccolo-di-calche': "Roccolo di Calche from Portici",
    'lombardy-portole-punta-dei-dossi': "Punta dei Dossi from Portole",
    'lombardy-posallo-monte-bedolesso': "Monte Bedolesso from Posallo",
    'lombardy-poscante-forcella-monte-di-nese': "Forcella Monte di Nese from Poscante",
    'lombardy-pra-campo-le-zocche': "Le Zocche from Pra Campo",
    'lombardy-pra-cigolosa-alpe-calchera': "Alpe Calchèra from Pra Cigolosa",
    'lombardy-prati-venzuoli-barchi': "Barchi from Prati Venzuoli",
    'lombardy-prato-piavigin': "Piavigin from Prato",
    'lombardy-prato-valentino-verdomana': "Verdomana from Prato Valentino",
    'lombardy-predazzi-il-canto': "Il Canto from Predazzi",
    'lombardy-predore-pozza-del-colle-d-oregia': "Pozza del Colle d'Oregia from Predore",
    'lombardy-prescedont-bivacco-p-ferrario': "Bivacco P. Ferrario from Prescedont",
    'lombardy-prim-alpe-rifugio-sec-marisa-consigliere': "Rifugio SEC Marisa Consigliere from Prim'Alpe",
    'lombardy-quaj-domand': "Domànd from Quaj",
    'lombardy-ranzanico-chiesa-di-san-rocco': "Chiesa di San Rocco from Ranzanico",
    'lombardy-rasega-percorso-dei-frutti-di-bosco': "Percorso dei frutti di bosco",
    'lombardy-ravoledo-chiesa-di-san-lorenzo': "Chiesa di San Lorenzo from Ravoledo",
    'lombardy-rigosa-la-passata': "La Passata from Rigosa",
    'lombardy-rigosa-santuario-della-madonna-di-perello': "Santuario della Madonna di Perello from Rigosa",
    'lombardy-rigosa-selvino': "Selvino from Rigosa",
    'lombardy-robustello-valle-inganna': "Valle Inganna from Robustello",
    'lombardy-roccolo-del-tino-rifugio-alpe-corte': "Rifugio Alpe Corte from Roccolo del Tino",
    'lombardy-roccolo-di-san-zeno-rifugio-enzo-aldo-in-pontogna': "Rifugio Enzo Aldo in Pontogna from Roccolo di San Zeno",
    'lombardy-roncacci-sentiero-dei-cervi': "Sentiero dei cervi",
    'lombardy-roncalli-bocca-del-grassello': "Bocca del Grassello from Roncalli",
    'lombardy-ronchellino-passo-della-croce': "Passo della Croce from Ronchellino",
    'lombardy-ronchetti-dosso-dei-camosci': "Dosso dei Camosci from Ronchetti",
    'lombardy-ronchi-vignago': "Vignago from Ronchi",
    'lombardy-roncone-passo-barbata': "Passo Barbata from Roncone",
    'lombardy-rovedolo-grassi-vandei': "Grassi Vandei from Rovedolo",
    'lombardy-rovera-baitone-saline': "Baitone Saline from Rovera",
    'lombardy-rovera-lago-dordona': "Lago Dordona from Rovera",
    'lombardy-rovera-lago-moro': "Lago Moro from Rovera",
    'lombardy-ruca-pizzo-mosca': "Pizzo Mosca from Ruca",
    'lombardy-rucca-cornella': "Cornella from Rucca",
    'lombardy-rucca-forcella-di-gasso': "Forcella di Gasso from Rucca",
    'lombardy-sala-al-barro-piani-di-barra': "Piani di Barra from Sala al Barro",
    'lombardy-san-giovanni-dos-de-la-furca': "Dòs de la Furca from San Giovanni",
    'lombardy-san-gottardo-la-pecianeccia': "La Pecianeccia from San Gottardo",
    'lombardy-san-grato-chiesa-di-san-bernardo': "Chiesa di San Bernardo from San Grato",
    'lombardy-san-gregorio-case-del-monte': "Case del Monte from San Gregorio",
    'lombardy-san-gregorio-punta-alta': "Punta Alta from San Gregorio",
    'lombardy-san-michele-chiesa-di-san-rocco': "Chiesa di San Rocco from San Michele",
    'lombardy-san-michele-sopracornola': "Sopracornola from San Michele",
    'lombardy-san-michele-torre-de-busi': "Torre de' Busi from San Michele",
    'lombardy-san-nicolo-chiesa-di-sant-antonio': "Chiesa di Sant'Antonio from San Nicolò",
    'lombardy-san-rocco-baite-val-rogna': "Baite Val Rogna from San Rocco",
    'lombardy-san-rocco-crotto': "Crotto from San Rocco",
    'lombardy-sant-antonio-plazola': "Plazola from Sant'Antonio",
    'lombardy-sant-apollonia-chiesa-di-santa-lucia': "Chiesa di Santa Lucia from Sant'Apollonia",
    'lombardy-santa-margherita-alpe-paglio': "Alpe Paglio from Santa Margherita",
    'lombardy-santissima-trinita-posa-spi': "Posa Spì from Santissima Trinità",
    'lombardy-scalogna-platta': "Platta from Scalogna",
    'lombardy-scengher-bocchetta-di-spessola': "Bocchetta di Spessola from Scengher",
    'lombardy-serina-ca-di-zocc': "Cà di Zocc from Serina",
    'lombardy-serina-cornalba': "Cornalba from Serina",
    'lombardy-serina-corone': "Corone from Serina",
    'lombardy-sopravilla-chiesa-di-san-maurizio': "Chiesa di San Maurizio from Sopravilla",
    'lombardy-sorca-pequeno': "Pequeno from Sorcà",
    'lombardy-sotto-il-monte-giovanni-xxiii-monte-canto': "Monte Canto from Sotto il Monte Giovanni XXIII",
    'lombardy-sovere-bossico': "Bossico from Sovere",
    'lombardy-stabol-cascina-corna-blacca-alta': "Cascina Corna Blacca Alta from Stabol",
    'lombardy-stallino-vestone-di-lodrino': "Vestone di Lodrino from Stallino",
    'lombardy-stavello-naregna': "Naregna from Stavello",
    'lombardy-sulzano-santa-maria-del-giogo': "Santa Maria del Giogo from Sulzano",
    'lombardy-tabbiadello-montalto': "Montalto from Tabbiadello",
    'lombardy-taceno-santa-maria-maddalena': "Santa Maria Maddalena from Taceno",
    'lombardy-tagliata-passo-barbata': "Passo Barbata from Tagliata",
    'lombardy-tavernola-bergamasca-punta-alta': "Punta Alta from Tavernola Bergamasca",
    'lombardy-tavernole-sul-mella-monte-pergua': "Monte Pergua from Tavernole sul Mella",
    'lombardy-teglio-chiesa-parrocchiale-di-sant-eufemia-martire': "Chiesa parrocchiale di Sant'Eufemia Martire from Teglio",
    'lombardy-terza-cantoniera-bocchetta-di-forcola': "Bocchetta di Forcola from Terza Cantoniera",
    'lombardy-tiberio-sambusita-alta': "Sambusita alta from Tiberio",
    'lombardy-torno-montepiatto': "Montepiatto from Torno",
    'lombardy-tremezzo-monti-di-brente': "Monti di Brente from Tremezzo",
    'lombardy-tremonte-monte-di-san-genesio': "Monte di San Genesio from Tremonte",
    'lombardy-tresca-salmezza': "Salmezza from Tresca",
    'lombardy-tresenda-pian-vezzola': "Pian Vezzola from Tresenda",
    'lombardy-trevasco-monte-cereto': "Monte Cereto from Trevasco",
    'lombardy-ua-cima-franscia': "Cima Franscia from Ua",
    'lombardy-val-palot-croce-marino': "Croce Marino from Val Palot",
    'lombardy-val-palot-malghe-in-rete-anello-5-val-palot': "Malghe in Rete - Anello 5 - Val Palot",
    'lombardy-valcava-convento-del-pertus': "Convento del Pertus from Valcava",
    'lombardy-vallascia-prato-degli-uccelli': "Prato degli Uccelli from Vallascia",
    'lombardy-valmoresca-tegge-di-mezzo': "Tegge di Mezzo from Valmoresca",
    'lombardy-valroba-forcolino-di-torcola-vaga': "Forcolino di Torcola Vaga from Valrobà",
    'lombardy-valsecca-capanna-alpinisti-monzesi': "Capanna Alpinisti Monzesi from Valsecca",
    'lombardy-vedeseta-chiesa-di-sant-antonio-abate': "Chiesa di Sant'Antonio Abate from Vedeseta",
    'lombardy-vedeseta-madonna-della-neve': "Madonna della neve from Vedeseta",
    'lombardy-vedeseta-reggetto': "Reggetto from Vedeseta",
    'lombardy-veleso-cresta-nw-m-colmenacco': "Cresta NW M. Colmenacco from Veleso",
    'lombardy-vetto-brusada': "Brusada from Vetto",
    'lombardy-vilmorone-santuario-maria-santissima-assunta-in-monte-oliveto': "Santuario Maria Santissima Assunta in Monte Oliveto from Vilmorone",
    'lombardy-vite-rifugio-alpino-gruppo-di-polaveno': "Rifugio Alpino Gruppo di Polaveno from Vite",
    'lombardy-zambla-bassa-cappella-forcella': "Cappella Forcella from Zambla Bassa",
    'lombardy-zelbio-anello-dei-tre-campanili': "Anello dei tre campanili",
    'lombardy-zelbio-il-dosso': "Il Dosso from Zelbio",
    'lombardy-zocche-alpe-canale': "Alpe Canale from Zocche",
    'lombardy-zogno-passo-di-sant-antonio': "Passo di Sant'Antonio from Zogno",
    'lona-lases-sat-e470-ponte-dei-vasoni': "Ponte dei Vasoni from Malga delle Buse del Sasso",
    'lona-lases-sat-e474a-pian-del-gacc': "Pian del Gacc from Bosch dei Siori",
    'lorenzago-di-cadore-osmcai-325-passo-mauria': "Passo Mauria from Ricovero Miaron",
    'lotschental-alte-suon-buerchen-brandalp': "Along the Alte Suon from Bürchen to the Brandalp",
    'lotschental-haengebruecke-haltsuon-unterbaech': "Over the Milibach suspension bridge and back along the Haltsuon at Unterbäch",
    'lotschental-planetenweg-visp-stalden': "The planet path along the Vispa from Visp to Stalden",
    'luesen-panoramaweg': "Panoramaweg, Lüsen",
    'lugano-carona-san-grato-botanico': "Botanical path in the San Grato park",
    'lugano-melide-carona': "Old path from Melide to Carona",
    'lugano-novaggio-sentiero-meraviglie': "Sentiero delle meraviglie from Novaggio",
    'lugano-passeggiare-in-capriasca': "Passeggiare in Capriasca from Tesserete",
    'lugano-sentiero-olivo': "Olive path from Castagnola to Gandria",
    'lugano-vico-morcote-sentiero-sensi': "Path of the senses at Vico Morcote",
    'lugnacco-antica-val-di-chy': "Old Val di Chy, Lugnacco",
    'madruzzo-roggia-di-calavino': "The Roggia di Calavino gorge",
    'majella-a3-bolognano-musellaro': "From Bolognano to Musellaro on Majella park path A3",
    'majella-c2-macchia-metola-majelletta': "From Macchia Metola up Majella park path C2 past the stone huts to the Majelletta",
    'majella-o2-rifugio-il-majo-bosco-di-sant-antonio': "From the Rifugio Il Majo through the beech woods to the Bosco di Sant’Antonio on Majella park path O2",
    'malborghetto-valbruna-cai-608-malga-stechizza': "Malga Stechizza from Valbruna",
    'malcesine-faigo-san-michele': "Faigo and San Michele above Malcesine",
    'malga-bissina-val-di-fumo': "Val di Fumo: from the Malga Bissina dam to the Rifugio Val di Fumo",
    'malga-di-fondo-monte-macaion': "Monte Macaion loop from Malga di Fondo",
    'maranza-boschi-della-maranza': "Through the Maranza woods on the Marzola",
    'marmolada-davare-col-de-le-casiere': "Davare to the Col de le Casière by Malga Laste",
    'meran-da-malga-taser-a-malga-streitweide-sino-al-maso-haashof': "Taser Höhenweg to the Haashof, Schenna",
    'meran-da-oberkirn-a-verdins-passando-per-prenn-e-talle-di-sotto': "Oberkirn to Verdins via Prenn and Untertall",
    'meran-escursione-ad-anello-da-scena-sul-sentiero-blosegg': "Bloseggweg loop from Schenna",
    'meran-escursione-alla-forst': "Forst and the Marlinger Waalweg from Algund",
    'meran-escursione-alle-malghe-maiser-alm-moschwaldalm': "Maiser and Moschwald alms loop from Falzeben",
    'meran-escursione-sentiero-del-sole-a-stulles': "Sonnenrundweg loop at Stuls",
    'meran-facile-escursione-da-verano-ad-avelengo': "Vöran to Hafling past the Bruggen pond",
    'meran-giro-dei-masi-sul-monte-sole': "Sonnenberg farms loop from Unterstell, Naturns",
    'meran-giro-delle-malghe-monte-tramontana': "Nörderberg alms loop, Naturns",
    'meran-itinerario-raststeinweg': "Raststeinweg loop, Schenna",
    'meran-passeggiata-alpestre-ai-piedi-del-monte-hirzer': "Hirzer alms loop from Klammeben",
    'meran-sentiero-circolare-rio-lagundo-monte-san-vigilio-rio-lagundo': "Terrainkur path 1, Aschbach to St. Vigil",
    'meran-sentiero-della-roggia-brandis-a-lana': "Brandis-Waalweg, Lana to the Brandis waterfall",
    'meran-sull-alta-via-di-merano-da-giggelberg-a-unterstell': "Meraner Höhenweg from the Texelbahn to Unterstell",
    'meran-sull-alta-via-di-merano-ovest-ai-masi-storici-del-monte-sole': "Meraner Höhenweg west and the Sonnenberg farms, Partschins",
    'mezzano-sat-e358b-capitello-di-sant-antonio': "Capitello di Sant'Antonio from Val del Lozen",
    'mezzolombardo-giro-dei-ponti': "Giro dei Ponti along the Noce",
    'mezzolombardo-sat-o602c-al-monte-val-del-ri': "Al Monte - Val del Rì from Ai Piani - Al Castagneto",
    'mezzolombardo-val-del-ri': "SAT 602B up the Val del Ri, from Mezzolombardo towards Fai della Paganella",
    'misurina-cai-115-rifugio-fonda-savio': "Rifugio Fonda Savio in the Cadini di Misurina",
    'moena-sat-e519-passo-carezza': "Passo Carezza from Moena - Piaz Scopol",
    'monfalcone-cai-82-sella-monte-cosici-e-monte-deboli': "Sella Monte Cosici e Monte Deboli from Monfalcone",
    'monferrato-alfiano-natta-colli-pietrosi': "I Colli Pietrosi loop from Alfiano Natta",
    'monferrato-cassinelle-monte-del-ratto': "Cassinelle to Monte del Ratto",
    'monferrato-rocchetta-tanaro-parco': "Rocchetta Tanaro natural park loop",
    'monferrato-treville-balcone-sulle-alpi': "Treville loop, a balcony on the Alps",
    'monterovere-rio-torto': "SAT E299 down the Rio Torto from Monterovere",
    'mori-nagia-grom': "The First World War trenches of the Nagià Grom",
    'nago-monte-corno': "Monte Corno and the Busa dei Capitani above Nago",
    'nago-torbole-sat-o601b-ex-cimitero-di-guerra': "Ex Cimitero di Guerra from Malga Zures",
    'nassfeld-ruine-khuenburg': "Up to the Khünburg ruins above the Pressegger See",
    'neukirchen-trattenbachtal-trattenbachalm': "Up the Trattenbachtal to the Trattenbachalm from the Gasthof Rechtegg",
    'nosellari-lago-di-lavarone': "From Nosellari to the Lago di Lavarone",
    'nuvolau': "Passo Giau to Rifugio Nuvolau",
    'obwalden-haldimattstock': "From Glaubenbielen through the moors and over the Haldimattstock ridge",
    'oetztal-kleblealm-soelden': "From Sölden up the old alpine path to the Kleblealm",
    'oetztal-sattele-runde-ochsengarten': "The Sattele round above Ochsengarten, by Marlstein and the Feldringalm",
    'oetztal-schoenwieshuette-obergurgl': "From Obergurgl through the stone-pine forest to the Schönwieshütte",
    'oetztal-stallwiesalm-winter': "Up the winter forest road from Sölden to the Stallwiesalm",
    'oetztal-waalweg-mooserstegle-soelden': "The Mooserstegle irrigation channel from Sölden into the Windachtal",
    'oetztal-zwoelferkoepfl-issbruecke': "From the Issbrücke up the steep path to the Zwölferköpfl",
    'orobie-baita-camplano-colle-zambla': "Baita Camplano from the Colle di Zambla",
    'orobie-cima-di-grem-plassa-zambla': "Cima di Grem from Plassa di Zambla",
    'orobie-laghi-ponteranica-piani-avaro': "Laghi di Ponteranica from the Piani dell’Avaro",
    'orobie-lago-moro-foppolo': "Lago Moro from Foppolo",
    'orobie-passo-branchino-mezzeno': "Passo Branchino from the Baite di Mezzeno (Sentiero delle Farfalle)",
    'orobie-rifugio-gherardi-regadur-pizzino': "Rifugio Gherardi and the Bocchetta di Regadur from Pizzino (Val Taleggio)",
    'orobie-segherie-le-some': "Segherie to the Le Some pastures (CAI 425A)",
    'osm-10116283': "Itinéraire de découverte historique",
    'osm-10116380': "Itinéraire découverte de la nature",
    'osm-10220399': "Martinsweg",
    'osm-10539302': "Sentier éco-sylve de Poingt-Ravier",
    'osm-1116675': "Familienrundweg",
    'osm-11270309': "Passeggiata delle Sorgenti - Quellenpromenade",
    'osm-11517208': "La Croix des Salles",
    'osm-11764094': "Dörferrunde: Natz, Raas, Schabs and Viums",
    'osm-11768853': "Panoramaweg in Feldthurns",
    'osm-11774783': "Rafeil-Rundweg",
    'osm-11775760': "Carl-Toldt-Weg",
    'osm-11775923': "Törggeleweg",
    'osm-11780502': "Naturerlebnispfad Zans",
    'osm-11791915': "Dorfrundweg Aicha",
    'osm-11795103': "Kranterrunde",
    'osm-11795251': "Dörferrundweg (Vintl)",
    'osm-11814834': "Geotrail Bula - Pufels - Bulla",
    'osm-11815025': "Rundweg Kasserol",
    'osm-11816373': "Bunkerweg",
    'osm-11828233': "Valser Rundweg",
    'osm-11832013': "Seerundweg",
    'osm-11833313': "Römerweg Kiens",
    'osm-11839597': "Fenn Promenade",
    'osm-11855879': "Roda de Cherz",
    'osm-11860429': "Roda dles Viles",
    'osm-12047303': "Lang-Erl-Weg",
    'osm-12118490': "Le Balcon des Plagnes",
    'osm-12121346': "Le tour des hameaux de Montandré, Champessuit et Grenis",
    'osm-12121798': "Le terroir de Serpolière",
    'osm-12132169': "Toblacher Höhenweg",
    'osm-12142337': "Rundweg Peitlerkofel",
    'osm-12150790': "Giro dei Capitelli - Kapellenrunde",
    'osm-12164395': "Dörferrundweg",
    'osm-12172440': "Natur- und Kulturweg",
    'osm-12173549': "Mühlenweg",
    'osm-12173965': "Kleine Schlossrunde",
    'osm-12173984': "Große Schlossrunde",
    'osm-12174210': "Rundweg Reischach",
    'osm-12182895': "Talrundweg",
    'osm-12190538': "Flaaser Rundweg",
    'osm-12190657': "Rundweg Langfenn",
    'osm-12302137': "Dorfrundweg Mittertal",
    'osm-12302182': "Dorfrundweg Niedertal",
    'osm-12302191': "Dorfrundweg Rasen",
    'osm-123162': "Planetenweg - Sentiero dei pianeti",
    'osm-12363235': "Panoramaweg, Oltradige – Bassa Atesina",
    'osm-12371666': "Kastelaz Promenade",
    'osm-12371689': "Kirchensteig",
    'osm-12731853': "Rundweg Laugen Elvas",
    'osm-12736753': "Albeins-Klerant-Milland - Albes-Cleran-Millan",
    'osm-12737724': "Historische Rundwanderung Teis",
    'osm-12745924': "Circuit des escaliers",
    'osm-12953352': "Archeopfad Brixen",
    'osm-13338113': "Lac de Darbon",
    'osm-13491868': "Birmehlweg - Sentiero Birmehl",
    'osm-14095296': "Les Marais d'Albens",
    'osm-14375158': "Crêt de la Parenche",
    'osm-14376573': "Crêt de Talière",
    'osm-14378946': "Lac de Pramol",
    'osm-14379010': "Croix de Pralognan",
    'osm-14381570': "Albanne",
    'osm-14381584': "Beaumollard",
    'osm-14381930': "La Plagne",
    'osm-14864704': "Boucle du Taillefer",
    'osm-1506470': "Sissiweg - Sentiero Sissi",
    'osm-15321049': "Sentier des Écureuils",
    'osm-15591346': "Sentier des Buis",
    'osm-15791408': "Giro di Bedolpian",
    'osm-16180587': "Balade du Plateau d'Assy au Lac Vert",
    'osm-16218739': "Circuit du Ragairon",
    'osm-16322228': "Boucle du Marais des Chassettes",
    'osm-16365005': "La Galoppaz par la Combe Servenne",
    'osm-16395076': "Boucle du Lac de la Thuile",
    'osm-1671736': "Höfeweg",
    'osm-18055492': "Le Mont d'Arbois - Mont Joux",
    'osm-19064561': "Ombres sur l'Alpage",
    'osm-19153189': "Le Belvédère (Saint-Pierre-d'Albigny)",
    'osm-19330972': "Dorfrundweg - Giro del Paese",
    'osm-19541366': "Lac Blanc",
    'osm-19703479': "Rundweg Beimsteinkogel",
    'osm-19855818': "Boucle des cascades",
    'osm-19974724': "Mittlerer Rundweg am Karer See",
    'osm-19974725': "Langer Rundweg am Karer See",
    'osm-20380913': "Hinzlweg",
    'osm-21021130': "Lacs du Chardonnet",
    'osm-2179746': "Ruine Castelfeder - Rovine Castelfeder",
    'osm-2376630': "Rundweg Katharinaberg",
    'osm-3202880': "Rundweg Montiggler Seen",
    'osm-3707731': "Gratschenbergrunde",
    'osm-3885162': "Seeweg, Val d'Ultimo",
    'osm-3982382': "Circuit Béatrice de Savoie",
    'osm-5479112': "Chemin des Diligences",
    'osm-5512443': "Wallburgweg",
    'osm-5597577': "Rundweg Gsindboden",
    'osm-6244965': "Steine erzählen",
    'osm-6250300': "Boucle du Lac Vert",
    'osm-6401355': "Panoramarundweg Concordia 360°",
    'osm-6404258': "Rundweg Salla",
    'osm-6410700': "Dolomitenblickrunde",
    'osm-6453504': "Walderlebnispfad Aschbach",
    'osm-6601608': "Naturerlebnispfad Sand in Taufers",
    'osm-6823031': "Naturlehrpfad",
    'osm-7045225': "Giro del Fausior",
    'osm-7388748': "Anello dei Colli",
    'osm-7424683': "Marlinger Waalweg",
    'osm-7426648': "Algunder Waalweg",
    'osm-7426666': "Maiser Waalweg",
    'osm-7446701': "Waltner Rundweg 18",
    'osm-7546708': "Anello di Soracrode",
    'osm-7547653': "Anello dei Forti",
    'osm-7547983': "Anello di Valzalina",
    'osm-7548201': "Anello di Ciampeviei",
    'osm-7548344': "Anello del Sole",
    'osm-7549783': "Anello del Troi de le Ciaure",
    'osm-7567918': "Seerundweg Antholzer See",
    'osm-7655311': "Sonnenberger Panoramaweg - Sentiero",
    'osm-8396539': "Kulturwanderweg Peter Mitterhofer",
    'osm-9450411': "Poststeig",
    'osm-9492594': "Vogelweider Rundweg",
    'osm-9493733': "Tru di Lëc",
    'osm-9511973': "Roda de Armentara",
    'osm-9511999': "Tru dles Viles",
    'osm-9648632': "Pana Raida",
    'osm-9651462': "Sagenweg - Sentiero delle leggende",
    'osm-9675994': "St. Agatha Rundweg",
    'osm-9937537': "Le Mont Jovet",
    'ossana-sat-o204-lago-di-barco': "Lago di Barco from Sant'Antonio",
    'osttirol-berghaus-aussergschloess': "Berghaus Außergschlöß from the Matreier Tauernhaus",
    'osttirol-karlsbader-huette-normalweg': "Karlsbader Hütte from the Dolomitenhütte",
    'osttirol-kinder-naturerlebnispfad-kals-ag': "Children’s nature trail, Kals",
    'osttirol-kulturweg-koednitz': "Ködnitz culture walk, Kals",
    'osttirol-lucknerhuette-glocknerwinkel': "Lucknerhütte from the Glocknerwinkel",
    'osttirol-naturkraftweg-umbalfaelle': "Umbal Falls nature walk",
    'osttirol-porzehuette-klapfsee': "Porzehütte from the Klapfsee",
    'osttirol-rundwanderung-am-staller-sattel': "Obersee loop at the Staller Sattel",
    'osttirol-rundwanderung-schloss-weissenstein': "Schloss Weißenstein loop, Matrei",
    'osttirol-spazierweg-kreuzweg': "Kreuzweg to Klaunz, Matrei",
    'osttirol-spazierweg-nikolauskirche': "St. Nikolaus church walk, Matrei",
    'osttirol-tessenberger-see': "Tessenberger See from Tessenberg",
    'osttirol-themenweg-kreuzweg-virgen': "Kreuzweg to Maria Schnee, Virgen",
    'osttirol-thurn-friedensweg': "Friedensweg to St. Helena above Thurn",
    'osttirol-tristachersee-runde': "Round the Tristacher See",
    'osttirol-waldpfad-lavant': "Lavant forest trail to the Frauenbach waterfall",
    'osttirol-wassererlebnisweg-st-jakob-i-d': "Water trail, St. Jakob in Defereggen",
    'osttirol-weg-der-sinne-virgen': "Weg der Sinne, Virgen",
    'osttirol-zunigalm-guggenberg': "Zunigalm from Guggenberg",
    'paganella-andalo-tana-ermellino': "Andalo – Tana dell’Ermellino",
    'paganella-fai-sentiero-ardito-alberto': "The Sentiero Ardito Alberto at Fai della Paganella",
    'paganella-giro-del-lago-di-molveno': "Lago di Molveno loop",
    'paganella-giro-della-toresela': "Giro della Toresela",
    'paganella-giro-lago-di-andalo': "Around the Lago di Andalo",
    'paganella-passeggiata-del-ciclamino': "Passeggiata del Ciclamino",
    'paganella-sette-passi-sette-ville': "Sette passi per sette Ville",
    'palu-del-fersina-lago-di-erdemolo': "Lago di Erdemolo from Palù del Fersina",
    'palu-del-fersina-palai-en-bersntol-sat-e325a-maso-lenzi': "Maso Lenzi from Understoll - Palù del Fèrsina",
    'palu-del-fersina-rifugio-sette-selle': "Rifugio Sette Selle from Palù del Fersina",
    'paluat-malga-valmaggiore': "Malga Valmaggiore from Paluat",
    'paluzza-cai-463-malga-promosio': "Malga Promosio from Cleulis di Laipacco",
    'passo-sommo-forte-sommo-alto': "From Passo Sommo to Forte Sommo Alto",
    'paularo-cai-449-sella-meledis': "Sella Meledis from Casera Valbertad Bassa",
    'paularo-cai-449a-casera-meledis-alta-1085-m': "Casera Meledis Alta: 1085 M from .",
    'paularo-cai-451-sella-cordin': "Sella Cordin from Casera Lanza",
    'paularo-cai-454a-casera-lodin': "Casera Lodin from Casera Ramaz",
    'paularo-osmcai-454-passo-pecol-di-chiaula': "Passo Pecol di Chiaula from Casera Ramaz",
    'pecol-cai-556-rifugio-coldai': "Rifugio Coldai under the Civetta from Pecol",
    'pedemonte-osmcai-595-baiti-dei-sordi': "Baiti dei Sordi from Carotte di Pedemonte",
    'pedemonte-osmcai-599-sella-del-cavallo': "Sella del Cavallo from Ponte Rio Torto",
    'peio-fontanino-malga-palu': "Malga Palù from the Fontanino di Celentino",
    'pfyn-finges-huegelweg': "Hills of the Bois de Finges",
    'piancavallo': "Piancavallo Malghe Loop",
    'piedmont-acceglio-chiesa-parrocchiale-maria-vergine-assunta': "Chiesa parrocchiale Maria Vergine Assunta from Acceglio",
    'piedmont-airetta-alboni': "Alboni from Airetta",
    'piedmont-albera-ligure-costa-vendersi': "Costa Vendersi from Albera Ligure",
    'piedmont-albertazzi-alpe-fontane': "Alpe Fontane from Albertazzi",
    'piedmont-alleve-rif': "Rif from Allevè",
    'piedmont-alpe-baitone-cappella-alberina': "Cappella Alberina from Alpe Baitone",
    'piedmont-alpe-balma-raschera': "Raschera from Alpe Balma",
    'piedmont-alpe-barnassa-sorgenti-della-lera': "Sorgenti della Lera from Alpe Barnassa",
    'piedmont-alpe-camasca-alpe-scopello': "Alpe Scopello from Alpe Camasca",
    'piedmont-alpe-casavei-alpe-del-pastore': "Alpe del Pastore from Alpe Casavei",
    'piedmont-alpe-colletta-cappella-fina': "Cappella Fina from Alpe Colletta",
    'piedmont-alpe-colletta-grup-dal-todum': "Grup dal Todum from Alpe Colletta",
    'piedmont-alpe-colletto-rifugio-camparient': "Rifugio Camparient from Alpe Colletto",
    'piedmont-alpe-deccia-inferiore-cristo-in-croce': "Cristo in croce from Alpe Deccia inferiore",
    'piedmont-alpe-deccia-inferiore-deccia': "Deccia from Alpe Deccia inferiore",
    'piedmont-alpe-farfossa-colle-di-cortano': "Colle di Cortano from Alpe Farfossa",
    'piedmont-alpe-fluh-alpe-bill': "Alpe Bill from Alpe Fluh",
    'piedmont-alpe-mastrolino-tre-alberi': "Tre Alberi from Alpe Mastrolino",
    'piedmont-alpe-noveis-cappella-di-san-martino': "Cappella di San Martino from Alpe Noveis",
    'piedmont-alpe-paione-passo-di-variola': "Passo di Variola from Alpe Paione",
    'piedmont-alpe-piana-lago-di-antrona': "Lago di Antrona from Alpe Piana",
    'piedmont-alpe-pra-pian-alpe-soliva-inferiore': "Alpe Soliva Inferiore from Alpe Pra Pian",
    'piedmont-alpe-seccio-alpe-varmaa': "Alpe Varmàa from Alpe Seccio",
    'piedmont-alpe-spanero-boccchetta-frera': "Boccchetta Frera from Alpe Spanero",
    'piedmont-alpe-sponde-madonna': "Madonna from Alpe Sponde",
    'piedmont-alpe-verzasco-bocchetta-di-muino': "Bocchetta di Muino from Alpe Verzasco",
    'piedmont-alpetto-alpe-di-garda': "Alpe di Garda from Alpetto",
    'piedmont-ambruna-coste': "Coste from Ambruna",
    'piedmont-americano-alpe-cascinone': "Alpe Cascinone from Americano",
    'piedmont-andonno-colla-della-croce': "Colla della Croce from Andonno",
    'piedmont-andorno-micca-molinetto': "Molinetto from Andorno Micca",
    'piedmont-angrogna-rifugio-vaccera': "Rifugio Vaccera from Angrogna",
    'piedmont-antronapiana-alpe-corticcio': "Alpe Corticcio from Antronapiana",
    'piedmont-antronapiana-alpe-russi': "Alpe Russi from Antronapiana",
    'piedmont-aranzone-prato-di-francia': "Prato di Francia from Aranzone",
    'piedmont-arboerio-alpe-piano': "Alpe Piano from Arboerio",
    'piedmont-argentera-gias-delle-lose': "Gias delle Lose from Argentera",
    'piedmont-ariundel-buttigliera': "Buttigliera from Ariundel",
    'piedmont-arnodera-san-sebastiano': "San Sebastiano from Arnodera",
    'piedmont-asmara-santuario-di-san-giovanni-d-andorno': "Santuario di San Giovanni d'Andorno from Asmara",
    'piedmont-avale-agro-dentro': "Agro dentro from Avale",
    'piedmont-bagni-santuario-di-graglia': "Santuario di Graglia from Bagni",
    'piedmont-baita-airetta-sart': "Sart from Baita Airetta",
    'piedmont-baita-vindrola-la-volta': "La Volta from Baita Vindrola",
    'piedmont-bale-di-sopra-la-colma': "La Colma from Balè di sopra",
    'piedmont-bale-di-sopra-monte-briasco': "Monte Briasco from Balè di sopra",
    'piedmont-balma-chiesa-dei-santi-rocco-e-grato': "Chiesa dei Santi Rocco e Grato from Balma",
    'piedmont-balmela-chiesa-di-san-bernardo-e-santa-marta': "Chiesa di San Bernardo e Santa Marta from Balmela",
    'piedmont-balmuccia-colma': "Colma from Balmuccia",
    'piedmont-balmuccia-madonna-addolorata': "Madonna Addolorata from Balmuccia",
    'piedmont-bar-cenisio-grangia-d-arpon': "Grangia d'Arpon from Bar Cenisio",
    'piedmont-baratta-passo-della-colmine': "Passo della Colmine from Baratta",
    'piedmont-barbato-bellavista': "Bellavista from Barbato",
    'piedmont-barchi-garei-torre-dei-saraceni': "Torre dei Saraceni from Barchi Garei",
    'piedmont-barro-pregliasca': "Pregliasca from Barro",
    'piedmont-barzeola-monte-casto': "Monte Casto from Barzeola",
    'piedmont-bassura-di-celle-chiotto': "Chiotto from Bassura di Celle",
    'piedmont-beata-panacea-monte-tucri': "Monte Tucri from Beata Panacea",
    'piedmont-belvedere-santuario-di-santa-libera': "Santuario di Santa Libera from Belvedere",
    'piedmont-bergia-meira-cucet': "Meira Cucet from Bergia",
    'piedmont-bertagnina-sorzano': "Sorzano from Bertagnina",
    'piedmont-bertolo-pilone-della-costa': "Pilone della Costa from Bertolo",
    'piedmont-besse-barma-d-aut': "Barma d'Aut from Bessè",
    'piedmont-boale-cima-cucco': "Cima Cucco from Boale",
    'piedmont-boccioleto-beata-panacea': "Beata Panacea from Boccioleto",
    'piedmont-boccioleto-fo-grande': "Fò Grande from Boccioleto",
    'piedmont-bodreri-giusiani': "Giusiani from Bodreri",
    'piedmont-bogliano-lago-di-sumiana-superiore': "Lago di Sumiana superiore from Bogliano",
    'piedmont-bogna-riabella': "Riabella from Bogna",
    'piedmont-boleto-santuario-della-madonna-del-sasso': "Santuario della Madonna del Sasso from Boleto",
    'piedmont-bolim-coate': "Coaté from Bolim",
    'piedmont-bonnet-monte-castlus': "Monte Castlus from Bonnet",
    'piedmont-bonzo-superiore-benne': "Benne from Bonzo Superiore",
    'piedmont-bonzo-superiore-mansonetta': "Mansonetta from Bonzo Superiore",
    'piedmont-borgata-baut-ciarussa': "Ciarussa from Borgata Baut",
    'piedmont-borgata-brughiera-zerbola': "Zerbola from Borgata Brughiera",
    'piedmont-borgata-chiabrandi-bellino': "Bellino from Borgata Chiabrandi",
    'piedmont-borgata-chiabrandi-passo-di-malaura': "Passo di Malaura from Borgata Chiabrandi",
    'piedmont-borgata-colle-braida-croce-rossa': "Croce Rossa from Borgata Colle Braida",
    'piedmont-borgata-grangiasse-rifugio-meira-garneri': "Rifugio Meira Garneri from Borgata Grangiasse",
    'piedmont-borgata-isaia-meira-pilone': "Meira Pilone from Borgata Isaia",
    'piedmont-borgata-ruata-rifugio-mario-bergeretti': "Rifugio Mario Bergeretti from Borgata Ruata",
    'piedmont-borgata-superiore-grance-chiot': "Grance Chiot from Borgata Superiore",
    'piedmont-borgata-vernin-borgata-desertes': "Borgata Desertes from Borgata Vernin",
    'piedmont-borgo-dell-era-chiesa-di-san-marco': "Chiesa di San Marco from Borgo dell'Era",
    'piedmont-borgo-di-valcasotto-cappella-di-san-rocco': "Cappella di San Rocco from Borgo di Valcasotto",
    'piedmont-borgone-alpe-laveggio': "Alpe Laveggio from Borgone",
    'piedmont-boschi-oratorio-di-san-bernardo': "Oratorio di San Bernardo from Boschi",
    'piedmont-botta-santuario-di-valmala': "Santuario di Valmala from Botta",
    'piedmont-bouil-damian': "Damian from Bouil",
    'piedmont-boves-pilone-battaglia': "Pilone Battaglia from Boves",
    'piedmont-bracchiello-chiampernotto': "Chiampernotto from Bracchiello",
    'piedmont-bracchiello-monti-di-voragno': "Monti di Voragno from Bracchiello",
    'piedmont-braida-sant-anna': "Sant'Anna from Braida",
    'piedmont-bricchiolero-alpe-ciurella': "Alpe Ciurella from Bricchiolero",
    'piedmont-brovera-selle-di-pratetto': "Selle di Pratetto from Brovera",
    'piedmont-bugliaga-alpe-balma': "Alpe Balma from Bugliaga",
    'piedmont-bunica-san-vito': "San Vito from Bunica",
    'piedmont-ca-de-rat-torrente-mologna': "Torrente Mologna from Ca' de' Rat",
    'piedmont-ca-di-janzo-cambiaveto': "Cambiaveto from Cà di Janzo",
    'piedmont-ca-giordano-gesu-misericordioso': "Gesù Misericordioso from Cà Giordano",
    'piedmont-cabella-ligure-piuzzo': "Piuzzo from Cabella Ligure",
    'piedmont-cadarafagno-rifugio-primatesta': "Rifugio Primatesta from Cadarafagno",
    'piedmont-cadiano-madonna-del-balmone': "Madonna del Balmone from Cadiano",
    'piedmont-cadvilli-boco-superiore': "Boco Superiore from Cadvilli",
    'piedmont-cagiogno-rifugio-monte-zeus': "Rifugio Monte Zeus from Cagiogno",
    'piedmont-calcinere-meire': "Meire from Calcinere",
    'piedmont-calcinere-parrocchiale-di-sant-antonio-abate': "Parrocchiale di Sant'Antonio Abate from Calcinere",
    'piedmont-calco-superiore-colle-dell-arbolone': "Colle dell'Arbolone from Calco Superiore",
    'piedmont-caldirola-anello-delle-fontane-di-caldirola': "Anello delle fontane di Caldirola",
    'piedmont-calea-alto-chiesa-del-gesu': "Chiesa del Gesù from Calea Alto",
    'piedmont-calma-casa-alpina-sergio-pagliero': "Casa Alpina Sergio Pagliero from Calma",
    'piedmont-camasco-alpe-taponi': "Alpe Taponi from Camasco",
    'piedmont-camasco-passo-del-ranghetto': "Passo del Ranghetto from Camasco",
    'piedmont-camasco-sella-di-rolate': "Sella di Rolate from Camasco",
    'piedmont-camisanca-oratorio-di-sant-uguccione': "Oratorio di Sant' Uguccione from Camisanca",
    'piedmont-campra-oratorio-san-rocco-e-dell-immacolata': "Oratorio San Rocco e dell'Immacolata from Campra",
    'piedmont-canfinello-la-loccia': "La Loccia from Canfinello",
    'piedmont-cangelit-croppo': "Croppo from Cangelit",
    'piedmont-cantone-campri-superiore-santuario-di-graglia': "Santuario di Graglia from Cantone Campri Superiore",
    'piedmont-cappella-del-crocifisso-colma-galmanna': "Colma Galmanna from Cappella del Crocifisso",
    'piedmont-cappella-olocco-seccatoio': "Seccatoio from Cappella Olocco",
    'piedmont-cappella-san-giovanni-ca-d-sout': "Cà d'Sout from Cappella San Giovanni",
    'piedmont-caraglio-chiesa-di-santa-caterina': "Chiesa di Santa Caterina from Caraglio",
    'piedmont-carello-santuario-della-madonna-della-bassa': "Santuario della Madonna della Bassa from Carello",
    'piedmont-cartignano-colle-teje': "Colle Teje from Cartignano",
    'piedmont-casal-colle-della-margherita': "Colle della Margherita from Casal",
    'piedmont-casal-colletto-la-peira': "Colletto la Peira from Casal",
    'piedmont-casate-cappella-del-vago': "Cappella del Vago from Casate",
    'piedmont-cascina-ardivobi-alpe-fontana-fredda': "Alpe Fontana Fredda from Cascina Ardivobi",
    'piedmont-cascina-cucherna-bocchetta-di-pontiggie': "Bocchetta di Pontiggie from Cascina Cucherna",
    'piedmont-cascina-lunga-capanna-volpi': "Capanna Volpi from Cascina Lunga",
    'piedmont-cascina-machetto-cascina-marletto': "Cascina Marletto from Cascina Machetto",
    'piedmont-cascina-san-rocco-san-costanzo': "San Costanzo from Cascina San Rocco",
    'piedmont-case-armeita-grangia-clot-brun': "Grangia Clot Brun from Case Armeita",
    'piedmont-case-bell-bricco-castello': "Bricco Castello from Case Bell",
    'piedmont-case-bergamino-artesina': "Artesina from Case Bergamino",
    'piedmont-case-ciereina-buttigliera': "Buttigliera from Case Ciereina",
    'piedmont-case-cini-oratorio-di-sant-antonio-di-padova': "Oratorio di Sant'Antonio di Padova from Case Cini",
    'piedmont-case-comba-madonna-dei-campi': "Madonna dei Campi from Case Comba",
    'piedmont-case-comba-mole': "Molè from Case Comba",
    'piedmont-case-cota-pilone-del-merlo': "Pilone del Merlo from Case Cota",
    'piedmont-case-d-aggiorgio-fraschei': "Fraschei from Case d'Aggiorgio",
    'piedmont-case-forcola-sant-antonio-di-padova': "Sant'Antonio di Padova from Case Forcola",
    'piedmont-case-gentina-case-galletto': "Case Galletto from Case Gentina",
    'piedmont-case-meccio-grange-foieri': "Grange Foieri from Case Meccio",
    'piedmont-case-mut-case-dottora': "Case Dottora from Case Mut",
    'piedmont-case-preus-pugnetto': "Pugnetto from Case Preus",
    'piedmont-case-ravoira-di-sotto-pian-suffi': "Pian Suffi from Case Ravoira di sotto",
    'piedmont-case-roccreus-colle-matteo': "Colle Matteo from Case Roccreus",
    'piedmont-case-roseto-piandirossa': "Piandirossa from Case Roseto",
    'piedmont-castagnola-cappella-del-crocefisso': "Cappella del Crocefisso from Castagnola",
    'piedmont-castella-alpe-marona': "Alpe Marona from Castella",
    'piedmont-castello-di-pontechianale-lago-artificiale-di-castello': "Lago artificiale di Castello from Castello di Pontechianale",
    'piedmont-celle-rifugio-rocca-sella': "Rifugio Rocca Sella from Celle",
    'piedmont-cereto-oratorio-di-san-marco': "Oratorio di San Marco from Cereto",
    'piedmont-cernesio-cresto': "Cresto from Cernesio",
    'piedmont-cerruti-porchera': "Porchera from Cerruti",
    'piedmont-cervasca-san-pietro': "San Pietro from Cervasca",
    'piedmont-chateau-beaulard-san-michele': "San Michele from Château Beaulard",
    'piedmont-chialamberto-cappella-di-san-filippo-neri': "Cappella di San Filippo Neri from Chialamberto",
    'piedmont-chialvetta-sant-anna': "Sant'Anna from Chialvetta",
    'piedmont-chiappera-colle-greguri': "Colle Greguri from Chiappera",
    'piedmont-chiappi-passo-viridio': "Passo Viridio from Chiappi",
    'piedmont-chiapue-sottano-vallirate': "Vallirate from Chiapue Sottano",
    'piedmont-chiaudieres-san-chiaffredo': "San Chiaffredo from Chiaudieres",
    'piedmont-chiesa-di-san-rocco-monte-san-grato': "Monte San Grato from Chiesa di San Rocco",
    'piedmont-chiodrero-pian-aschiero': "Pian Aschiero from Chiodrero",
    'piedmont-chiotto-castellaro': "Castellaro from Chiotto",
    'piedmont-ciampanesio-madonna-della-neve': "Madonna della Neve from Ciampanesio",
    'piedmont-ciavot-della-vedova-borgata-ivert': "Borgata Ivert from Ciavot della Vedova",
    'piedmont-col-san-giovanni-punta-sourela': "Punta Sourela from Col San Giovanni",
    'piedmont-colle-bicocca-fonte-nera': "Fonte Nera from Colle Bicocca",
    'piedmont-collino-madonna-di-peralba': "Madonna di Peralba from Collino",
    'piedmont-combe-fontana-barale': "Fontana Barale from Combe",
    'piedmont-cornaletto-sottano-saret': "Saret from Cornaletto Sottano",
    'piedmont-cornetti-alpe-pian-sale': "Alpe Pian Salè from Cornetti",
    'piedmont-corte-cappelletta-caduti': "Cappelletta Caduti from Corte",
    'piedmont-costa-san-bernardo-di-mares': "San Bernardo di Mares from Costa",
    'piedmont-costa-tortore': "Tortore from Costa",
    'piedmont-costans-grange-suppas': "Grange Suppas from Costans",
    'piedmont-cottarone-colletto-souiran': "Colletto Souiran from Cottarone",
    'piedmont-cravagliana-alpe-saccora': "Alpe Saccora from Cravagliana",
    'piedmont-cravegna-alpe-agaru': "Alpe Agarù from Cravegna",
    'piedmont-crivella-cappella-di-santa-caterina': "Cappella di Santa Caterina from Crivella",
    'piedmont-croce-rossa-cappella-della-madonna-degli-angeli': "Cappella della Madonna degli Angeli from Croce Rossa",
    'piedmont-crosasso-bivacco-rousset': "Bivacco Rousset from Crosasso",
    'piedmont-croso-del-pe-alpe-selletto': "Alpe Selletto from Croso del Pé",
    'piedmont-cruppi-oratorio-di-san-gaudenzio': "Oratorio di San Gaudenzio from Cruppi",
    'piedmont-cucchietto-locanda-palent': "Locanda Palent from Cucchietto",
    'piedmont-curdumpero-colle-san-giacomo': "Colle San Giacomo from Curdumpero",
    'piedmont-deveys-margheria-inferiore': "Margheria Inferiore from Deveys",
    'piedmont-domobianca-lago-di-casalavera': "Lago di Casalavera from Domobianca",
    'piedmont-dreuza-alpe-dai': "Alpe Dai from Dreuza",
    'piedmont-driagno-cascina-selletto': "Cascina Selletto from Driagno",
    'piedmont-entracque-monte-corno': "Monte Corno from Entracque",
    'piedmont-eremo-case-gisolo': "Case Gisolo from Eremo",
    'piedmont-eremo-colle-della-maddalena': "Colle della Maddalena from Eremo",
    'piedmont-essimonte-piccolo-pian-gelassa': "Pian Gelassa from Essimonte Piccolo",
    'piedmont-exilles-serre-la-garde': "Serre la Garde from Exilles",
    'piedmont-falletti-guelpa': "Guelpa from Falletti",
    'piedmont-fargosa-sopra-alpe-del-vella': "Alpe del Vella from Fargosa Sopra",
    'piedmont-fau-sea-di-torre': "Sea di Torre from Fau",
    'piedmont-favaro-chiavolino': "Chiavolino from Favaro",
    'piedmont-favella-colle-arponetto': "Colle Arponetto from Favella",
    'piedmont-fe-gere-di-sopra': "Gere di Sopra from Fé",
    'piedmont-fenestrelle-pequerel': "Pequerel from Fenestrelle",
    'piedmont-ferrera-vecchia-san-giorgio-martire': "San Giorgio Martire from Ferrera Vecchia",
    'piedmont-ferrere-bassa-di-colombart': "Bassa di Colombart from Ferrere",
    'piedmont-fervento-di-sopra-alpe-le-teste': "Alpe le Teste from Fervento di Sopra",
    'piedmont-fervento-di-sopra-alpe-selletto': "Alpe Selletto from Fervento di Sopra",
    'piedmont-filatoio-di-caraglio-pilon-dei-berge': "Pilon dei bërgé from Filatoio di Caraglio",
    'piedmont-fondo-li-gabbi-le-fornaci': "Le Fornaci from Fondo li Gabbi",
    'piedmont-font-niera-bivacco-fauniera': "Bivacco Fauniera from Font Niera",
    'piedmont-fontana-d-minigin-passo-della-croce': "Passo della Croce from Fontana 'd Minigin",
    'piedmont-forgnengo-bassa-del-campo': "Bassa del Campo from Forgnengo",
    'piedmont-fosseno-giogo-del-cornaggia': "Giogo del Cornaggia from Fosseno",
    'piedmont-fosseno-lavarina': "Lavarina from Fosseno",
    'piedmont-fountaneto-breida': "Brèida from Fountanetò",
    'piedmont-frabosa-sottana-biglietteria-delle-grotte-del-caudano': "Biglietteria delle grotte del Caudano from Frabosa Sottana",
    'piedmont-fubina-colle-pra-lorenzo': "Colle Pra Lorenzo from Fubina",
    'piedmont-funtano-panfilo-case-comba': "Case Comba from Funtano Panfìlo",
    'piedmont-funtano-panfilo-case-seleine': "Case Seleine from Funtano Panfìlo",
    'piedmont-gabbio-ponte-sul-sesia-resiga': "Ponte sul Sesia Resiga from Gabbio",
    'piedmont-gabi-monte-casto': "Monte Casto from Gabi",
    'piedmont-galleria-oratorio-di-san-michele': "Oratorio di San Michele from Galleria",
    'piedmont-garessio-2000-gias-del-roccassone': "Gias del Roccassone from Garessio 2000",
    'piedmont-garessio-2000-monte-berlino': "Monte Berlino from Garessio 2000",
    'piedmont-garino-san-giovanni-battista': "San Giovanni Battista from Garino",
    'piedmont-gena-rua-della-chiesa': "Ruà della Chiesa from Gena",
    'piedmont-genzana-colletto-della-battagliola': "Colletto della Battagliola from Genzana",
    'piedmont-genzana-grange-del-rio': "Grange del Rio from Genzana",
    'piedmont-gera-cappella-di-san-rocco': "Cappella di San Rocco from Gera",
    'piedmont-giasset-colle-battaglia': "Colle Battaglia from Giasset",
    'piedmont-gleise-grange-garnier': "Grange Garnier from Gleise",
    'piedmont-gleise-grange-horres': "Grange Horres from Gleise",
    'piedmont-goletto-orgeri': "Orgeri from Goletto",
    'piedmont-grampa-alpe-valle': "Alpe Vallè from Grampa",
    'piedmont-gran-villard-souberaine': "Souberaine from Gran Villard",
    'piedmont-grange-ciarviera-col-de-mary-colle-del-maurin': "Col de Mary / Colle del Maurin from Grange Ciarviera",
    'piedmont-grange-del-pis-colle-della-gianna': "Colle della Gianna from Grange del Pis",
    'piedmont-grange-mouchecuite-madonna-degli-angeli': "Madonna degli Angeli from Grange Mouchecuite",
    'piedmont-granges-col-bourget': "Col Bourget from Granges",
    'piedmont-grangetta-col-bione': "Col Bione from Grangetta",
    'piedmont-grangetta-colle-ben-mule': "Colle Ben Mule from Grangetta",
    'piedmont-grangia-pratolungo-gias-della-margherina': "Gias della Margherina from Grangia Pratolungo",
    'piedmont-gulo-ca-zaine': "Ca Zaine from Gulo",
    'piedmont-gulo-madonna-della-cintura-tra-santi': "Madonna della Cintura tra Santi from Gulo",
    'piedmont-i-buscaje-passo-ceresole': "Passo Ceresole from I Buscaje",
    'piedmont-il-motto-chiesa-della-madonna-della-neve': "Chiesa della Madonna della Neve from Il Motto",
    'piedmont-indiritti-lago-d-envie': "Lago d'Envie from Indiritti",
    'piedmont-inversa-molino': "Molino from Inversa",
    'piedmont-inverso-cappella-di-sant-anna': "Cappella di Sant'Anna from Inverso",
    'piedmont-iselle-chiesa-della-beata-vergine-annunciata': "Chiesa della Beata Vergine Annunciata from Iselle",
    'piedmont-jouvenceaux-tachier': "Tachier from Jouvenceaux",
    'piedmont-la-cascina-crotte': "Crotte from La Cascina",
    'piedmont-la-fabbrica-alpe-praias': "Alpe Praias from La Fabbrica",
    'piedmont-la-gomba-immacolata-concezione': "Immacolata Concezione from La Gomba",
    'piedmont-la-gomba-vercengio': "Vercengio from La Gomba",
    'piedmont-la-gravella-case-beal': "Case Beal from La Gravella",
    'piedmont-la-gravella-immacolata-concezione-di-maria': "Immacolata Concezione di Maria from La Gravella",
    'piedmont-la-piana-chiesa-di-sant-agostino': "Chiesa di Sant'Agostino from La Piana",
    'piedmont-la-pritta-madonna-di-peralba': "Madonna di Peralba from La Pritta",
    'piedmont-la-rana-madonna-del-rosario': "Madonna del Rosario from La Rana",
    'piedmont-la-volta-tortore': "Tortore from La Volta",
    'piedmont-laietto-alpe-colombardo': "Alpe Colombardo from Laietto",
    'piedmont-lanciano-tre-fontane': "Tre Fontane from Lanciano",
    'piedmont-langer-colle-dell-arpione': "Colle dell'Arpione from Langer",
    'piedmont-lanvario-monte-locala': "Monte Locala from Lanvario",
    'piedmont-lanzo-torinese-colle-momello': "Colle Momello from Lanzo Torinese",
    'piedmont-lavanallo-agro-dentro': "Agro dentro from Lavanallo",
    'piedmont-limone-piemonte-colle-cagera': "Colle Cagera from Limone Piemonte",
    'piedmont-limonetto-colle-arpiola': "Colle Arpiola from Limonetto",
    'piedmont-localita-resga-alpe-colmetto': "Alpe Colmetto from Località Resga",
    'piedmont-lor-dul-vin-cioina-di-fuori': "Cioina di Fuori from Lor dul vin",
    'piedmont-lora-alpe-sparavera': "Alpe Sparavera from Lora",
    'piedmont-lunassi-chiesa-di-san-secondo': "Chiesa di San Secondo from Lunassi",
    'piedmont-lunassi-colle-della-seppa': "Colle della Seppa from Lunassi",
    'piedmont-maccari-rocciaia': "Rocciaia from Maccari",
    'piedmont-machetto-banchette': "Banchette from Machetto",
    'piedmont-macra-sentiero-dei-ciclamini': "Sentiero dei ciclamini",
    'piedmont-maddalena-colletto-del-forno': "Colletto del Forno from Maddalena",
    'piedmont-madonna-degli-arvatti-valmala': "Valmala from Madonna degli Arvatti",
    'piedmont-madonna-della-neve-san-bernardo-di-mares': "San Bernardo di Mares from Madonna della Neve",
    'piedmont-magneronco-madre-della-divina-grazia': "Madre della divina Grazia from Magneronco",
    'piedmont-maisonetta-couloumbata': "Couloumbata from Maisonetta",
    'piedmont-malga-piantacotta-pra-robert': "Pra Robert from Malga Piantacotta",
    'piedmont-maneggio-maire-della-valletta': "Maire della Valletta from Maneggio",
    'piedmont-marmitte-dei-giganti-oratorio-sant-antonio-abate': "Oratorio Sant'Antonio Abate from Marmitte dei Giganti",
    'piedmont-mars-pla-d-mez': "Pla d'mez from Mars",
    'piedmont-martinetti-certosa-di-banda': "Certosa di Banda from Martinetti",
    'piedmont-marzano-periere': "Periere from Marzano",
    'piedmont-masseranga-santuario-della-novareia': "Santuario della Novareia from Masseranga",
    'piedmont-massino-visconti-alpe-cana': "Alpe Canà from Massino Visconti",
    'piedmont-mattonera-col-bione': "Col Bione from Mattonera",
    'piedmont-maulone-di-sotto-salera': "Salera from Maulone di sotto",
    'piedmont-mazza-ferro-alpe-bondale': "Alpe Bondale from Mazza Ferro",
    'piedmont-mecca-marsaglia': "Marsaglia from Mecca",
    'piedmont-meira-cru-san-bernardo-delle-sottole': "San Bernardo delle Sottole from Meira Cru",
    'piedmont-meire-di-fiour-meira-grangia-garnieri': "Meira Grangia Garnieri from Meire di Fiour",
    'piedmont-melle-meira-re': "Meira Re from Melle",
    'piedmont-mergozzo-mont-orfano': "Mont'Orfano from Mergozzo",
    'piedmont-meschie-colletto-artoundu': "Colletto Artoundu from Meschie",
    'piedmont-mezzenile-vana': "Vana from Mezzenile",
    'piedmont-miasino-cappella-del-vago': "Cappella del Vago from Miasino",
    'piedmont-miazzina-runchio': "Runchio from Miazzina",
    'piedmont-michiardi-colle-rivalsa': "Colle Rivalsa from Michiardi",
    'piedmont-michiardi-monte-di-santa-cristina': "Monte di Santa Cristina from Michiardi",
    'piedmont-milanetto-chiesa-di-san-giovanni-battista': "Chiesa di San Giovanni Battista from Milanetto",
    'piedmont-millaures-grange-suppas': "Grange Suppas from Millaures",
    'piedmont-millaures-san-luigi': "San Luigi from Millaures",
    'piedmont-millaures-villards': "Villards from Millaures",
    'piedmont-miroglio-oratorio-santi-pietro-e-paolo': "Oratorio Santi Pietro e Paolo from Miroglio",
    'piedmont-moglia-sella-del-riale-d-acqua': "Sella del Riale d'Acqua from Moglia",
    'piedmont-moia-rotonda-alpe-frera': "Alpe Frera from Moia Rotonda",
    'piedmont-moiola-ciabot-garitto': "Ciabot Garitto from Moiola",
    'piedmont-molar-del-lupo-colle-lunella': "Colle Lunella from Molar del Lupo",
    'piedmont-molaretto-abbazia-di-novalesa': "Abbazia di Novalesa from Molaretto",
    'piedmont-molini-antrogna': "Antrogna from Molini",
    'piedmont-molino-monte-di-santa-cristina': "Monte di Santa Cristina from Molino",
    'piedmont-mollar-dei-franchi-case-galletto': "Case Galletto from Mollar dei Franchi",
    'piedmont-mollieres-solomiac': "Solomiac from Mollieres",
    'piedmont-monastero-santa-brigida': "Santa Brigida from Monastero",
    'piedmont-moncolombone-cappella-di-san-rocco': "Cappella di San Rocco from Moncolombone",
    'piedmont-moncolombone-madonna-della-neve': "Madonna della Neve from Moncolombone",
    'piedmont-montagna-di-mera-bocchetta-della-boscarola': "Bocchetta della Boscarola from Montagna di Mera",
    'piedmont-montata-il-palazzo': "Il Palazzo from Montata",
    'piedmont-monte-madonna-della-cintura': "Madonna della Cintura from Monte",
    'piedmont-montebasso-passo-della-croce': "Passo della Croce from Montebasso",
    'piedmont-montebuglio-chiesa-della-madonna-del-cardello': "Chiesa della Madonna del Cardello from Montebuglio",
    'piedmont-montebuglio-chiesa-parrocchiale-di-san-tommaso-apostolo': "Chiesa parrocchiale di San Tommaso Apostolo from Montebuglio",
    'piedmont-montemale-di-cuneo-passo-della-piatta': "Passo della Piatta from Montemale di Cuneo",
    'piedmont-montesinaro-teggie-viasco': "Teggie Viasco from Montesinaro",
    'piedmont-moresco-col-buchet': "Col Buchet from Moresco",
    'piedmont-mottera-le-mulere': "Le Mulere from Mottera",
    'piedmont-mulino-pianelli-riabella': "Riabella from Mulino Pianelli",
    'piedmont-nocco-alpe-martin': "Alpe Martin from Nocco",
    'piedmont-nova-cappella-san-bernardo': "Cappella San Bernardo from Nova",
    'piedmont-oa-803866943': "Monte Muretto from San Defendente",
    'piedmont-oa-804380804': "The Path of Love and the Pirandello Path, Coazze",
    'piedmont-oa-804474832': "The Bandì loop above Rorà",
    'piedmont-oa-804474838': "From the Piani to the Sonagliette, Prarostino",
    'piedmont-oa-804474855': "The Comba – Pertusel loop above Villar Pellice",
    'piedmont-oa-804506000': "Punta Arbella from Campidaglio",
    'piedmont-oa-804949059': "Colle and Punta Lunelle on the Frassati path from Traves",
    'piedmont-oa-805363206': "The Basilisk Path loop above Cintano",
    'piedmont-oa-806631087': "The Colletto loop from Bigiardi (Sentieri degli Ultimi)",
    'piedmont-oa-808939455': "San Bernardo and Rocche Finestre loop from Lusernetta",
    'piedmont-oa-809202167': "The Truc Castelletto loop from Mocchie",
    'piedmont-oa-809848066': "Alpe Balmafol from Alpe Combe",
    'piedmont-oa-811967766': "Rifugio GEAT Val Gravio from Cortavetto by Travers a Mont",
    'piedmont-ollasca-di-mezzo-colle-ollasca': "Colle Ollasca from Ollasca di Mezzo",
    'piedmont-oncino-paschie': "Paschie from Oncino",
    'piedmont-ostolino-cascina-bricheta': "Cascina Bricheta from Ostolino",
    'piedmont-ostolino-cascina-prit-di-sora': "Cascina Prit di Sora from Ostolino",
    'piedmont-otra-oratorio-della-santissima-trinita': "Oratorio della Santissima Trinità from Otra",
    'piedmont-pagliaro-inferiore-selletta-monte-cravasana': "Selletta Monte Cravasana from Pagliaro Inferiore",
    'piedmont-pagliero-colle-birrone': "Colle Birrone from Pagliero",
    'piedmont-palasot-madena': "Madena from Palasot",
    'piedmont-palent-grange-curbia': "Grange Curbia from Palent",
    'piedmont-pantera-ciargiur-di-sotto': "Ciargiur di Sotto from Pantera",
    'piedmont-parou-colletto-pourachet': "Colletto Pourachet from Paròu",
    'piedmont-patqueso-la-cima': "La Cima from Patqueso",
    'piedmont-pecciola-oratorio-della-visitazione': "Oratorio della Visitazione from Pecciola",
    'piedmont-pedoia-colle-valloriate': "Colle Valloriate from Pedoia",
    'piedmont-peran-pizzo-san-pietro': "Pizzo San Pietro from Peran",
    'piedmont-perini-colle-lunelle': "Colle Lunelle from Perini",
    'piedmont-perini-colle-pra-lorenzo': "Colle Pra Lorenzo from Perini",
    'piedmont-pescivivi-di-corio-case-roccreus': "Case Roccreus from Pescivivi di Corio",
    'piedmont-pescivivi-di-corio-case-ser': "Case Ser from Pescivivi di Corio",
    'piedmont-pessa-cappella-di-san-chiaffredo': "Cappella di San Chiaffredo from Pessa",
    'piedmont-pessinea-tornetti': "Tornetti from Pessinea",
    'piedmont-pestarena-bivacco-amici-della-val-moriana': "Bivacco Amici della Val Moriana from Pestarena",
    'piedmont-peyret-cio-della-vaccia': "Ciò della Vaccia from Peyret",
    'piedmont-pian-della-regina-gias-del-piz': "Gias del Piz from Pian della Regina",
    'piedmont-pian-della-valle-madonna-degli-alpini': "Madonna degli Alpini from Pian della Valle",
    'piedmont-pian-delle-nere-loetto': "Loetto from Pian delle Nere",
    'piedmont-pian-pietro-colle-della-liretta': "Colle della Liretta from Pian Pietro",
    'piedmont-pianaccia-madonna-con-santi': "Madonna con Santi from Pianaccia",
    'piedmont-piancone-alpe-boscosa': "Alpe Boscosa from Piancone",
    'piedmont-piancone-alpe-cevo': "Alpe Cevo from Piancone",
    'piedmont-pianezze-chiesa-parrocchiale-di-san-grato': "Chiesa parrocchiale di San Grato from Pianezze",
    'piedmont-pianezze-molino-azario': "Molino Azario from Pianezze",
    'piedmont-pianezze-oratorio-di-san-rocco-in-luvera': "Oratorio di San Rocco in Luvera from Pianezze",
    'piedmont-piano-audi-case-picat': "Case Picat from Piano Audi",
    'piedmont-piano-dei-morti-grangia-d-etiache': "Grangia d'Etiache from Piano dei Morti",
    'piedmont-piaro-oratorio-di-sant-antonio-abate': "Oratorio di Sant'Antonio Abate from Piaro",
    'piedmont-piazzola-bocchetta-del-tondone': "Bocchetta del Tondone from Piazzola",
    'piedmont-picco-banchette': "Banchette from Picco",
    'piedmont-piedilago-la-colla': "La Colla from Piedilago",
    'piedmont-pierremenaud-colletto-pourachet': "Colletto Pourachet from Pierremenaud",
    'piedmont-pietraporzio-borgata-pontebernardo': "Borgata Pontebernardo from Pietraporzio",
    'piedmont-pioda-chiesa-di-santa-marta': "Chiesa di Santa Marta from Pioda",
    'piedmont-pioi-oratorio-di-san-rocco': "Oratorio di San Rocco from Pioi",
    'piedmont-pizzanco-madonna-del-sangue-di-re': "Madonna del Sangue di Re from Pizzanco",
    'piedmont-poggio-dei-tigli-alpe-del-bosco': "Alpe del Bosco from Poggio dei Tigli",
    'piedmont-ponte-dei-baulei-sella-vaneccio': "Sella Vaneccio from Ponte dei Baulei",
    'piedmont-ponte-di-barmafredda-bagnau': "Bagnau from Ponte di Barmafredda",
    'piedmont-ponte-esigo': "Esigo from Ponte",
    'piedmont-ponte-rosso-colle-della-croce-nera': "Colle della Croce Nera from Ponte Rosso",
    'piedmont-ponte-terribile-cima-del-bosco': "Cima del Bosco from Ponte Terribile",
    'piedmont-ponte-trebbia-albergate': "Albergate from Ponte Trebbia",
    'piedmont-pontebernardo-murenz': "Murenz from Pontebernardo",
    'piedmont-pontecolletto-grange-rubbio': "Grange Rubbio from Pontecolletto",
    'piedmont-porte-di-viu-madona-di-praculot': "Madona di Praculot from Porte di Viù",
    'piedmont-pozzallo-case-sparse-sopra-il-sacro-monte': "Case Sparse sopra il Sacro Monte from Pozzallo",
    'piedmont-pra-claud-colletto-grigio': "Colletto Grigio from Pra Claud",
    'piedmont-pra-palet-cappella-della-maddalena': "Cappella della Maddalena from Prà Palet",
    'piedmont-pradleves-san-bartolomeo-e-san-giovanni': "San Bartolomeo e San Giovanni from Pradleves",
    'piedmont-pradleves-sonvilla': "Sonvilla from Pradleves",
    'piedmont-prarotto-alpe-praburet': "Alpe Praburet from Prarotto",
    'piedmont-prato-sellero-seinera': "Seinera from Prato Sellero",
    'piedmont-pratobotrile-cappella-maria-immacolata': "Cappella Maria Immacolata from Pratobotrile",
    'piedmont-pratolungo-forest-balota': "Forest Balota from Pratolungo",
    'piedmont-prazzo-san-michele': "San Michele from Prazzo",
    'piedmont-prea-roburent': "Roburent from Prea",
    'piedmont-prese-damon-colle-del-besso': "Colle del Besso from Prese Damon",
    'piedmont-prese-damon-prese-di-mezzo': "Prese di Mezzo from Prese Damon",
    'piedmont-prese-gorgiassi-rio-comba-secca': "Rio Comba Secca from Prese Gorgiassi",
    'piedmont-prinardo-borgata-murenz': "Borgata Murenz from Prinardo",
    'piedmont-progno-alpi-di-sogno': "Alpi di Sogno from Progno",
    'piedmont-progno-oratorio-sante-lucia-e-apollonia': "Oratorio Sante Lucia e Apollonia from Progno",
    'piedmont-pugnetto-colle-lunelle': "Colle Lunelle from Pugnetto",
    'piedmont-quarti-sella-del-gavo': "Sella del Gavo from Quarti",
    'piedmont-ravere-rifugio-madonna-della-neve': "Rifugio Madonna della Neve from Ravere",
    'piedmont-riabella-campello': "Campello from Riabella",
    'piedmont-riale-di-sotto-furculti': "Furculti from Riale di sotto",
    'piedmont-rimasco-alpe-le-teste': "Alpe le Teste from Rimasco",
    'piedmont-rio-della-prussa-colle-del-timone': "Colle del Timone from Rio della Prussa",
    'piedmont-ritornato-case-brancot': "Case Brancot from Ritornato",
    'piedmont-riundet-colle-cialmetta': "Colle Cialmetta from Riundet",
    'piedmont-rivo-bivacco-cascinetta': "Bivacco Cascinetta from Rivò",
    'piedmont-roata-vercellone-bersani': "Bersani from Roata Vercellone",
    'piedmont-robilante-cappella-madonna-delle-piagge': "Cappella Madonna delle Piagge from Robilante",
    'piedmont-robilante-colletto-ramonda': "Colletto Ramonda from Robilante",
    'piedmont-rocca-canavese-chiesa-parrocchiale-assunzione-di-maria-vergin': "Chiesa Parrocchiale Assunzione di Maria Vergine from Rocca Canavese",
    'piedmont-roccaforte-pietrabianca': "Pietrabianca from Roccaforte",
    'piedmont-roccapietra-rifugio-primatesta': "Rifugio Primatesta from Roccapietra",
    'piedmont-rochemolles-grange-garnier': "Grange Garnier from Rochemolles",
    'piedmont-ronchetto-domobianca': "Domobianca from Ronchetto",
    'piedmont-ronchi-alpe-lince': "Alpe Lincé from Ronchi",
    'piedmont-ronchi-di-fuori-alpe-albera': "Alpe Albera from Ronchi di Fuori",
    'piedmont-roncole-oratorio-di-san-bernardo-da-mentone': "Oratorio di San Bernardo da Mentone from Roncole",
    'piedmont-rore-lo-collet': "Lo Collet from Rore",
    'piedmont-rosazza-alpe-brengola': "Alpe Brengola from Rosazza",
    'piedmont-rosazza-alpe-fontanamora': "Alpe Fontanamora from Rosazza",
    'piedmont-rossana-madonna': "Madonna from Rossana",
    'piedmont-rossera-alpe-gardinera': "Alpe Gardinera from Rossera",
    'piedmont-rovegro-erfo': "Erfo from Rovegro",
    'piedmont-roy-san-rocco': "San Rocco from Roy",
    'piedmont-rozzo-monte-san-grato': "Monte San Grato from Rozzo",
    'piedmont-rua-meire-del-pian': "Meire del Pian from Ruà",
    'piedmont-rucas-colle-bernardo': "Colle Bernardo from Rucas",
    'piedmont-rusa-madonna-assunta': "Madonna Assunta from Rusa",
    'piedmont-ruspesso-eremo-di-vercio': "Eremo di Vercio from Ruspesso",
    'piedmont-ruspesso-monte-faie': "Monte Faiè from Ruspesso",
    'piedmont-sagliano-micca-cascina-san-martino': "Cascina San Martino from Sagliano Micca",
    'piedmont-sagliano-micca-oratorio-di-sant-andrea': "Oratorio di Sant'Andrea from Sagliano Micca",
    'piedmont-saint-gree-colle-di-prato-rotondo': "Colle di Prato Rotondo from Saint Gréé",
    'piedmont-salbertrand-cappella-di-san-pancrazio': "Cappella di San Pancrazio from Salbertrand",
    'piedmont-salbertrand-cappella-di-sant-ippolito': "Cappella di Sant'Ippolito from Salbertrand",
    'piedmont-salogni-bocca-di-crenna': "Bocca di Crenna from Salogni",
    'piedmont-san-bernardo-alpe-del-frate': "Alpe del Frate from San Bernardo",
    'piedmont-san-bernardo-colle-di-gilba': "Colle di Gilba from San Bernardo",
    'piedmont-san-bernardo-piana-della-sella': "Piana della Sella from San Bernardo",
    'piedmont-san-damiano-macra-molineri-di-pagliero': "Molineri di Pagliero from San Damiano Macra",
    'piedmont-san-damiano-macra-san-mauro': "San Mauro from San Damiano Macra",
    'piedmont-san-didero-santa-brigida': "Santa Brigida from San Didero",
    'piedmont-san-giovanni-monte-mazzaro': "Monte Mazzaro from San Giovanni",
    'piedmont-san-gregorio-breida': "Brèida from San Gregorio",
    'piedmont-san-lorenzo-pra-la-varda': "Prà la Varda from San Lorenzo",
    'piedmont-san-marcellino-sottano-chiaflin': "Chiaflin from San Marcellino sottano",
    'piedmont-san-mauro-superga': "San Mauro Torinese to the Basilica di Superga",
    'piedmont-san-mauro-torinese-superga': "Superga from San Mauro Torinese",
    'piedmont-san-michele-tuffald-alpe-matli': "Alpe Matli from San Michele / Tuffald",
    'piedmont-san-pietro-alpe-cavallo': "Alpe Cavallo from San Pietro",
    'piedmont-san-salvatore-camoglieres': "Camoglieres from San Salvatore",
    'piedmont-sancto-lucio-de-coumboscuro-colle-dell-ortiga': "Colle dell'Ortiga from Sancto Lucio de Coumboscuro",
    'piedmont-sant-antonio-immacolata-concezione-di-maria': "Immacolata Concezione di Maria from Sant'Antonio",
    'piedmont-sant-antonio-raso': "Raso from Sant'Antonio",
    'piedmont-santa-maria-respauro': "Respauro from Santa Maria",
    'piedmont-santuario-di-graglia-chiesa-di-san-carlo': "Chiesa di San Carlo from Santuario di Graglia",
    'piedmont-sassello-sella-vaneccio': "Sella Vaneccio from Sassello",
    'piedmont-sasso-gambello-chiesa-della-madonna-del-cardello': "Chiesa della Madonna del Cardello from Sasso Gambello",
    'piedmont-sauze-di-cesana-bessen-haut': "Bessén Haut from Sauze di Cesana",
    'piedmont-scandosio-alpe-fontana': "Alpe Fontana from Scandosio",
    'piedmont-sciancin-cascine-baolina': "Cascine Baolina from Sciancin",
    'piedmont-serre-elva': "Elva from Serre",
    'piedmont-serre-shafaou-cappella-di-san-clemente': "Cappella di San Clemente from Serre Shafaou",
    'piedmont-serremorello-sant-anna': "Sant'Anna from Serremorello",
    'piedmont-serui-colletto-ramonda': "Colletto Ramonda from Seruì",
    'piedmont-siliodo-superiore-alpe-salto-del-bue': "Alpe Salto del Bue from Siliodo Superiore",
    'piedmont-socraggio-oratorio-di-sant-eurosia': "Oratorio di Sant'Eurosia from Socraggio",
    'piedmont-soi-di-dentro-alpe-ielbi': "Alpe Ielbi from Soi di Dentro",
    'piedmont-sommavilla-bose': "Bose from Sommavilla",
    'piedmont-sonvilla-colle-valloriate': "Colle Valloriate from Sonvilla",
    'piedmont-sorie-del-caudano-rifugio-balma': "Rifugio Balma from Sorie del Caudano",
    'piedmont-sotto-frua-alpe-freghera-di-sopra': "Alpe Freghera di Sopra from Sotto Frua",
    'piedmont-soucheres-basses-faussimagna': "Faussimagna from Soucheres Basses",
    'piedmont-soucheres-hautes-colle-costapiana': "Colle Costapiana from Soucheres Hautes",
    'piedmont-sovazza-alp-di-bosciul': "Alp di Bosciul from Sovazza",
    'piedmont-staffa-macugnaga': "Macugnaga from Staffa",
    'piedmont-stalle-di-salogni-rifugio-ezio-orsi': "Rifugio Ezio Orsi from Stalle di Salogni",
    'piedmont-stramba-cascina-casto': "Cascina Casto from Stramba",
    'piedmont-stramba-trabbia': "Trabbia from Stramba",
    'piedmont-tapone-chiesa-vecchia': "Chiesa Vecchia from Tapone",
    'piedmont-tetti-bertinetti-superga': "Superga from Tetti Bertinetti",
    'piedmont-tetti-fresa-rialpo-col-del-bal': "Col del Bal from Tetti Fresa Rialpo",
    'piedmont-tetti-pra-del-soglio-tetto-luchinet': "Tetto Luchinet from Tetti Pra del Soglio",
    'piedmont-tetti-spa-col-del-bal': "Col del Bal from Tetti Spa",
    'piedmont-tetto-alfonso-marquet-tetto-gianot': "Tetto Gianot from Tetto Alfonso Marquet",
    'piedmont-tetto-cesa-tetto-barat': "Tetto Barat from Tetto Cesa",
    'piedmont-tetto-croce-passo-ceresole': "Passo Ceresole from Tetto Croce",
    'piedmont-tetto-culet-boves': "Boves from Tetto Culet",
    'piedmont-tetto-frere-parrocchiale-sant-antonio-abate': "Parrocchiale Sant'Antonio Abate from Tetto Frere",
    'piedmont-tetto-iot-colla-goderie': "Colla Goderie from Tetto Iot",
    'piedmont-tetto-pertus-colle-cagera': "Colle Cagera from Tetto Pertus",
    'piedmont-tetto-pertus-tetti-goderie': "Tetti Goderie from Tetto Pertus",
    'piedmont-tetto-pilone-ciabot-padela': "Ciabot Padela from Tetto Pilone",
    'piedmont-tetto-rivoira-tetti-polin': "Tetti Polin from Tetto Rivoira",
    'piedmont-tetto-rivoira-tetto-fustin': "Tetto Fustin from Tetto Rivoira",
    'piedmont-tetto-sales-pilone-arnostia': "Pilone Arnostia from Tetto Sales",
    'piedmont-tetto-san-giovanni-pilone-arnostia': "Pilone Arnostia from Tetto San Giovanni",
    'piedmont-tetto-toni-dla-sopa-cappella-del-montasso': "Cappella del Montasso from Tetto Toni dla Sopa",
    'piedmont-tetto-vierm-cappella-sant-anna': "Cappella Sant'Anna from Tetto Vierm",
    'piedmont-thures-cima-del-bosco': "Cima del Bosco from Thures",
    'piedmont-tino-aime-carboneri-frais': "Case Carboneri to Frais on the Sentiero dei Franchi (Sui passi di Tino Aime, stage 2B)",
    'piedmont-tino-aime-gravere-losa': "Gravere to Madonna della Losa (Sui passi di Tino Aime, stage 2)",
    'piedmont-tino-aime-gravere-losa-direct': "Gravere to Madonna della Losa by the direct path (Sui passi di Tino Aime, stage 2A)",
    'piedmont-tino-aime-losa-meana': "Madonna della Losa to Meana di Susa (Sui passi di Tino Aime, stage 3)",
    'piedmont-torrette-san-giovanni': "San Giovanni from Torrette",
    'piedmont-tortore-san-giovanni-evangelista': "San Giovanni Evangelista from Tortore",
    'piedmont-trappa-prati-sopra-le-balze': "Prati Sopra le Balze from Trappa",
    'piedmont-trasquera-ponte-campo': "Ponte Campo from Trasquera",
    'piedmont-traves-pugnetto': "Pugnetto from Traves",
    'piedmont-tsan-routso-pian-suffi': "Pian Suffi from Tsan Routso’",
    'piedmont-urbano-culin': "Culin from Urbano",
    'piedmont-usseglio-cava-di-lose': "Cava di lose from Usseglio",
    'piedmont-ussolo-colletto-serasin': "Colletto Serasin from Ussolo",
    'piedmont-vadi-pian-del-barmo': "Pian del Barmo from Vadi",
    'piedmont-vaglio-chiesa-parrocchiale-di-san-defendente': "Chiesa parrocchiale di San Defendente from Vaglio",
    'piedmont-vaie-chiesa-di-san-rocco': "Chiesa di San Rocco from Vaie",
    'piedmont-vaie-mura': "Mura from Vaie",
    'piedmont-val-della-torre-burlera': "Burlera from Val della Torre",
    'piedmont-valdieri-madonna-del-colletto': "Madonna del Colletto from Valdieri",
    'piedmont-valdinferno-colla-bassa': "Colla Bassa from Valdinferno",
    'piedmont-vallaccia-alpe-lince': "Alpe Lincé from Vallaccia",
    'piedmont-valmaggiore-chiesa-parrocchiale-di-san-lorenzo': "Chiesa parrocchiale di San Lorenzo from Valmaggiore",
    'piedmont-valmaggiore-san-bernardo-di-breia': "San Bernardo di Breia from Valmaggiore",
    'piedmont-vana-cappella-della-consolata': "Cappella della Consolata from Vana",
    'piedmont-vana-sant-anna': "Sant'Anna from Vana",
    'piedmont-varalletto-castellaccio-vallaccia': "Vallaccia from Varalletto Castellaccio",
    'piedmont-vaud-miniere-di-lavanchetto': "Miniere di Lavanchetto from Vaud",
    'piedmont-venasca-maria-vergine-assunta': "Maria Vergine Assunta from Venasca",
    'piedmont-venasca-quaglia': "Quaglia from Venasca",
    'piedmont-vercengio-alpe-agrello': "Alpe Agrello from Vercengio",
    'piedmont-vigino-oratorio-della-madonna-del-carmine': "Oratorio della Madonna del Carmine from Vigino",
    'piedmont-vigliano-mino': "Mino from Vigliano",
    'piedmont-villaggio-albaron-chios': "Chios from Villaggio Albaron",
    'piedmont-villaggio-primavera-rifugio-becchi-rossi': "Rifugio Becchi Rossi from Villaggio Primavera",
    'piedmont-villaggio-residenziale-cascina-del-campanile': "Cascina del Campanile from Villaggio Residenziale",
    'piedmont-virla-selle-di-pratetto': "Selle di Pratetto from Virla",
    'piedmont-viu-colle-cialmetta': "Colle Cialmetta from Viù",
    'piedmont-vocogno-cappella-della-piana': "Cappella della Piana from Vocogno",
    'piedmont-vru-san-grato': "San Grato from Vrù",
    'pieve-tesino-sat-e330-monte-lefre': "Monte Lefre from Passo Forcella",
    'pieve-tesino-sat-e365-malga-ravetta-di-sotto': "Malga Ravetta di Sotto from Spiado",
    'pieve-tesino-sat-e367-malga-val-del-lago': "Malga Val del Lago from Val Malene",
    'pieve-tesino-sat-e397b-pra-castellana': "Pra Castellana from Drio Castello",
    'pine-ferrari-montagnaga-ciclabile': "From Ferrari to Montagnaga on the Piné cycle path",
    'pine-giro-del-ceramont': "Round Monte Ceramont above Rizzolaga",
    'pinzolo-osmsat-307b-malga-bandalors': "Malga Bandalors from Prà Rodont",
    'pinzolo-sat-o277-lago-ritort': "Lago Ritort from Madonna di Campiglio",
    'pinzolo-sat-o355-malga-scale-ruderi': "Malga Scale - Ruderi from Malga Prà del Maza",
    'plazze-di-tret-giro-del-lago': "Lago di Tret from Plazze di Tret, round the lake",
    'pnalm-a9-pescasseroli-valle-di-prato-rosso': "From Pescasseroli up park path A9 into the Valle di Prato Rosso",
    'pnalm-d3-pescasseroli-macchiarvana': "From Pescasseroli up park path D3 to the plateau of Macchiarvana",
    'pnalm-d6-pescasseroli-bellaveduta-colli-alti': "From Pescasseroli up park path D6 to the meadows of the Colli Alti",
    'pnalm-i3-civitella-alfedena-barrea': "From Civitella Alfedena to Barrea on park path I3, above the Lago di Barrea",
    'pnalm-i4-civitella-alfedena-sorgente-iannanghera': "From Civitella Alfedena to the Sorgente Iannanghera on park path I4",
    'pnalm-k1-barrea-alfedena': "From Barrea to Alfedena on park path K1",
    'pnalm-q7-ponte-del-nibbio-valle-lattara': "From the Ponte del Nibbio up park path Q7 to the Valle Lattara",
    'pnalm-r1-villavallelonga-fonte-astuni-vallone-fossate': "From Villavallelonga up park path R1 to the Rifugio Fonte Astuni and the Vallone Fossate",
    'pnalm-s4-il-campo-monna-della-rapanella': "From Il Campo above Lecce nei Marsi up park path S4 to the Monna della Rapanella pass",
    'pnalm-v2-gioia-dei-marsi-torre-di-sperone': "From Gioia dei Marsi up park path V2 to the medieval Torre di Sperone",
    'pnalm-v4-aschi-alto-forca-di-san-sebastiano': "From Aschi Alto on park path V4 across the Giovenco to the Forca di San Sebastiano",
    'pnalm-y8-masseria-parenti-serra-del-campitello': "From Masseria Parenti near Scanno up park path Y8 to the Serra del Campitello",
    'pomarolo-savignano': "The Pomarolo–Savignano loop",
    'ponciach-giro-monte-pincaldo': "Round Monte Pincaldo from Ponciach",
    'ponciach-lago-di-valda': "Round the mountain of Faver to the Lago di Valda",
    'ponte-conseria-passo-cinque-croci': "Passo Cinque Croci from Ponte Conseria",
    'pontedilegno-case-di-viso-scursai': "Case di Viso and the Scursai loop from Pezzo",
    'possagno-osmcai-195-castel-cesil': "Castel Cesil from Tempio di Possagno",
    'prato-carnico-cai-204a-casera-malins': "Casera Malìns from Val Pesarina",
    'prato-carnico-osmcai-201-rifugio-de-gasperi': "Rifugio de Gasperi from Pian di Casa",
    'prato-piazza': "Prato Piazza (Plätzwiese)",
    'predaia-sat-o530-malga-vecchia-di-coredo': "Malga Vecchia di Coredo from Prati Bus da Spin",
    'predaia-sat-o533-sella-di-favogna': "Sella di Favogna from Predaia - Località Lapide",
    'predaia-sat-o539-pra-grant': "Prà Grant from Valle di San Romedio",
    'pregasina-punta-larici': "Punta Larici above Pregasina",
    'primiero-anello-di-valpiana': "Anello di Valpiana",
    'primiero-anello-molaren-via-nova-marine': "Anello Molaren - Via Nova - Marine",
    'primiero-anello-poit-cordogne-san-giovanni': "Anello Poit - Cordognè - San Giovanni",
    'primiero-fiera-pieve': "Fiera-Pieve",
    'primiero-la-guana-di-primiero': "La Guana di Primiero",
    'primiero-laghi-di-colbricon': "Laghi di Colbricon from Malga Rolle",
    'primiero-laghi-di-colbricon-da-malga-ces': "Colbricon lakes from Malga Ces",
    'primiero-malga-ces': "San Martino di Castrozza - Malga Ces",
    'primiero-malga-valcigolera': "San Martino di Castrozza - Malga Valcigolera",
    'primiero-monte-vederna': "Passeggiata a Monte Vederna – Croce degli Alpini",
    'primiero-percorso-verde': "Percorso Verde (I percorsi del benessere)",
    'primiero-ponte-su-funi': "Ponte su Funi Rio San Piero da Mezzano",
    'primiero-rifugio-boz-da-rifugio-fonteghi': "Rifugio Boz from Rifugio Fonteghi in Val Noana",
    'primiero-rifugio-treviso-val-canali': "Rifugio Treviso loop in Val Canali",
    'primiero-san-martino-di-castrozza-sat-e348-malga-rolle': "Malga Rolle from Ristorante Malga Ces",
    'primiero-san-martino-di-castrozza-sat-e355-maso-dei-nanei': "Maso dei Nanei from Nolesca - Ponte sul Torrente Cismon",
    'primiero-san-martino-di-castrozza-sat-e629-sforcela-grana-o-di-iuribrutto': "Sforcela Grana - o di Iuribrutto from Ponte sul Rio di Iuribrutto",
    'primiero-san-martino-di-castrozza-val-di-roda-prati-col': "San Martino di Castrozza - Val di Roda - Prati Col",
    'primiero-siror': "Siror",
    'primiero-tonadico': "Tonadico",
    'primiero-transacqua': "Transacqua",
    'primiero-via-della-frutta-antica': "La via della frutta antica",
    'provence-aiguilles-de-valbelle': "Aiguilles de Valbelle loop from the Abri de Siou Blanc",
    'provence-aiguilles-de-valbelle-montrieux': "Aiguilles de Valbelle loop from Montrieux-le-Jeune",
    'provence-amen-guillaumes': "Amen and the Clue d’Amen loop from Guillaumes",
    'provence-aurel-terre-de-lavande': "Lavender country loop from Aurel",
    'provence-balade-de-l-observatoire': "Tour de Porchères and plateau loop from Saint-Michel-l’Observatoire",
    'provence-barre-de-cuers': "Barre de Cuers from Belgentier",
    'provence-bauxite-les-baux': "Bauxite quarries loop from the Pavillon de la Reine Jeanne",
    'provence-bois-de-cavaillon': "Bois de Cavaillon loop from Garéoult",
    'provence-bois-de-la-lare-auriol': "Bois de la Lare loop from the Encanaux car park",
    'provence-bois-du-defends-sault': "Bois du Défends loop from Sault",
    'provence-boucle-de-louch-isola': "Louch loop from Isola",
    'provence-boucle-des-bergers-allauch': "Pueg Auri on the Boucle des Bergers from the Chemin des Pradeaux",
    'provence-cabredor-les-arcs': "Cabredor loop from the Tournavelle car park",
    'provence-calanque-des-eaux-salees': "Calanque des Eaux Salées from Carry-le-Rouet",
    'provence-cales-lamanon': "Calès loop from Lamanon",
    'provence-camp-romain-le-rouret': "Camp Romain loop from Le Rouret",
    'provence-casteldiaou-les-arcs': "Casteldiaou loop from the Tournavelle car park",
    'provence-chapelle-du-saint-pilon': "Chapelle du Saint-Pilon from the Hostellerie car park",
    'provence-chapelle-saint-auxile': "Chapelle Saint-Auxile loop from Callas",
    'provence-chapelle-saint-jean-villars': "Chapelle Saint-Jean loop from Villars-sur-Var",
    'provence-chapelle-saint-probace-tourves': "Chapelle Saint-Probace loop from Tourves",
    'provence-chateau-de-ners-allauch': "Boucle du Château de Ners loop above Allauch",
    'provence-chateau-de-tourris': "Château de Tourris loop from Le Revest-les-Eaux",
    'provence-chemin-d-engardin': "Chemin d’Engardin loop from La Celle",
    'provence-chemin-des-eveques-lurs': "Chemin des Évêques and Roman bridge loop from Lurs",
    'provence-cime-des-collettes-toudon': "Cime des Collettes loop from Toudon",
    'provence-cime-du-cheiron': "Cime du Cheiron from Gréolières-les-Neiges",
    'provence-circuit-de-l-esquillon-theoule': "Notre-Dame d’Afrique loop from the Col de l’Esquillon",
    'provence-circuit-de-lourquiere-peillon': "Peillon and Pointe de Lourquière loop from La Grave de Peille",
    'provence-circuit-du-grand-duc-mandelieu': "Sentier du Grand Duc loop from Mandelieu-la-Napoule",
    'provence-col-d-anelle-saint-etienne-de-tinee': "Bois d’Anelle and Col d’Anelle loop from Saint-Étienne-de-Tinée",
    'provence-col-de-coursegoules': "Baisse de Viériou and Col de Coursegoules loop from Coursegoules",
    'provence-combe-de-curnier': "Combe de Curnier loop from Bédoin",
    'provence-coursegoules-saint-michel': "Chapelle Saint-Michel from Coursegoules",
    'provence-crepon-rocaledes-saint-mitre': "Du Crépon aux Rocalèdes loop from Saint-Mitre-les-Remparts",
    'provence-dalle-a-empreintes-viens': "Dalle à empreintes loop from the Col de la Colle",
    'provence-defens-des-colettes': "Défens des Colettes loop from Soleilhas",
    'provence-deux-chapelles-riboux': "Sentier des deux chapelles loop from Riboux",
    'provence-elephant-de-pierre-siou-blanc': "Éléphant de pierre loop from La Lébrière",
    'provence-ermitage-de-saint-gens-venasque': "Ermitage de Saint-Gens loop from Venasque",
    'provence-ferme-brulee-demandolx': "Ferme brûlée loop from Demandolx",
    'provence-ferme-de-lausemolan-monieux': "Ferme de Lausemolan loop from the Ferme Saint-Hubert",
    'provence-foret-de-pelicier-manosque': "Forêt de Pélicier loop from the Col de la Mort d’Imbert",
    'provence-foret-du-pelenc': "Forêt du Pélenc loop from Régusse",
    'provence-garagai-de-cagoloup': "Garagaï de Cagoloup from the Col des Portes",
    'provence-gorges-du-caramy-tourves': "Gorges du Caramy and Chapelle Saint-Probace loop from Tourves",
    'provence-grand-cap-siou-blanc': "Grand Cap loop from the Siou Blanc forest road",
    'provence-grand-palier-lieuche': "Baisse du Grand Palier loop from Lieuche",
    'provence-grande-pinede-saint-etienne-du-gres': "Grande pinède and Notre-Dame du Château loop from the Mas de Pommet",
    'provence-gros-cerveau-sanary': "Gros Cerveau loop from the Jardin Exotique",
    'provence-hameaux-de-sauze': "Sauze hamlets loop from Sauze",
    'provence-la-lebriere': "La Lébrière loop from the Abri de Siou Blanc",
    'provence-lagnes-sentier-decouverte': "Sentier découverte loop from Lagnes",
    'provence-le-fayet-comps': "Le Fayet loop from Comps-sur-Artuby",
    'provence-les-charbonnieres': "Les Charbonnières loop from the Bergerie des Cuillerets",
    'provence-les-terriers-les-arcs': "Les Terriers loop from the Tournavelle car park",
    'provence-mairise-libre': "Mairise ruins loop from Libre",
    'provence-massif-du-defends-eyguieres': "Massif du Défends loop from Eyguières",
    'provence-mont-agaisen-sospel': "Mont Agaisen loop from Sospel",
    'provence-mont-chauve-aspremont': "Mont Chauve d’Aspremont loop from Aspremont",
    'provence-mont-d-auvare-croix-sur-roudoule': "Mont d’Auvare and Auvare loop from La Croix-sur-Roudoule",
    'provence-mont-lachens-la-bastide': "Mont Lachens loop from La Bastide",
    'provence-mont-major': "Mont Major from Rians",
    'provence-mont-vial': "Mont-Vial from Revest-les-Roches",
    'provence-montagne-de-thiey': "Montagne de Thiey loop from the Nans car park",
    'provence-moulin-de-gournie-le-muy': "Moulin de Gournié loop from the Vallée de l’Endre car park",
    'provence-mourre-negre-coteau-de-bruny-auribeau': "Mourre Nègre and Coteau de Bruny loop from Auribeau",
    'provence-mur-de-la-peste-cabrieres': "Cédraie and Mur de la Peste loop from Cabrières-d’Avignon",
    'provence-notre-dame-de-consolation-jouques': "Notre-Dame-de-Consolation chapel and the Chemin des Bourgades from Jouques",
    'provence-ocres-des-blaces': "Ochre hills loop from Les Blaces",
    'provence-oratoire-de-malivert': "Oratoire de Malivert from the Parking du Puits d’Auzon",
    'provence-pelenc-moissac': "Forêt du Pélenc loop from Moissac-Bellevue",
    'provence-pie-martin-tourrettes': "Plateau de Pié Martin loop from Tourrettes-sur-Loup",
    'provence-plateau-de-briasq-escragnolles': "Plateau de Briasq loop from Escragnolles",
    'provence-plateau-de-calern-cipieres': "Plateau de Calern loop from Cipières",
    'provence-pointe-grenier-la-madrague': "Pointe Grenier from La Madrague",
    'provence-pointe-siricocca-sainte-agnes': "Pointe Siricocca loop from Sainte-Agnès",
    'provence-pont-de-carajuan-trigance': "Pont de Carajuan from Trigance",
    'provence-pont-des-fees-grimaud': "Vallon du Pont des Fées loop from Grimaud",
    'provence-promenade-des-colles-biot': "Promenade des Colles loop from the Chemin de Vallauris",
    'provence-quatre-freres-decouverte': "Discovery trail loop from the Maison de la Nature des Quatre Frères",
    'provence-quatre-freres-le-beausset': "Vallon de l’Oure loop from the Maison de la nature des Quatre Frères",
    'provence-rocsaliere': "Rocsalière loop from the Aire de Barbe Blanche",
    'provence-saint-amas-viens': "Saint-Amas and the Dalle à empreintes loop from Viens",
    'provence-sentier-botanique-roseliere-sausset': "Sentier botanique de la Roselière loop at Sausset-les-Pins",
    'provence-sentier-de-la-brague-valbonne': "Brague valley to the Piste de la Calanque from Le Bruguet",
    'provence-sentier-des-aiguiers': "Sentier des Aiguiers loop from the Parking des Longuets",
    'provence-sentier-des-chapelles-tarascon': "Sentier des chapelles loop from the Planet car park",
    'provence-sentier-des-muletiers': "Sentier des Muletiers loop from Sainte-Croix-du-Verdon",
    'provence-sentier-des-pitchouns': "Sentier des Pitchouns loop from the Jas des Melettes",
    'provence-sentier-des-sireniens': "Sentier des Siréniens from the Col des Lèques",
    'provence-sentier-geologique-cabrieres-d-aigues': "Sentier géologique loop from Cabrières-d’Aigues",
    'provence-tete-de-cade': "Tête de Cade loop from the Maison de la Nature des Quatre Frères",
    'provence-tete-du-garnier-beuil': "Tête du Garnier and Lac de Beuil loop from Beuil",
    'provence-tour-de-la-marbriere-grasse': "Marbrière loop from the Aire du Chêne de l’Empereur",
    'provence-tour-du-cap-d-antibes': "Tour du Cap d’Antibes from the Plage de la Garoupe",
    'provence-tour-du-faucon-puget-ville': "Tour du Faucon loop from Puget-Ville",
    'provence-tour-du-paty': "Tour du Pâty loop from Limans",
    'provence-tournairet-granges-de-la-brasque': "Tournairet loop from the Granges de la Brasque",
    'provence-val-de-siagne-le-tignet': "Val de Siagne loop from Le Tignet",
    'provence-valcolombe-villecroze': "Valcolombe hillside loop from the Domaine de Valcolombe",
    'provence-valmouriane-saint-remy': "Gaudre de Valmouriane loop from the Lac du Peirou",
    'pulfero-cai-723-chiesa-di-santandrea': "Chiesa di Sant’Andrea from Stupizza",
    'rabbi-sat-o133a-malga-palu': "Malga Palù from Parcheggio Cavalar",
    'rabbi-sat-o172-campo-secco': "Campo Secco from Parcheggio Fontanon",
    'rauris-bucheben-steinalm-feldereralm': "Path 20 from Bucheben to the Steinalm and the Feldereralm",
    'recoaro-terme-osmcai-126-rifugio-la-guardia': "Rifugio la Guardia from Staro Mille",
    'rendena-ciclabile-javre-dare-vigo-pelugo': "Javrè – Pelugo cycle path loop",
    'rendena-giro-del-belvedere-giustino': "Giro del Belvedere",
    'resia-cai-4-belvedere-roberto-buttolo': "Belvedere Roberto Buttolo from Pendici del Piccolo Lanaro",
    'resia-cai-741-monte-guarda': "Monte Guarda from Casera Coot",
    'resia-osmcai-738-forcella-praduline': "Forcella Praduline from Località Ponte sul Torrente Resia",
    'resia-osmcai-739a-ricovero-casera-nischiuarch': "Ricovero Casera Nischiuarch from Casere Taptomalicucon",
    'riva-bastione-santa-maria-maddalena': "Bastione, Santa Maria Maddalena and the Foci di San Giacomo",
    'riva-monte-brione-forti': "The forts of Monte Brione above Riva del Garda",
    'roero-sentiero-del-gioco': "Sentiero del Gioco, Santo Stefano Roero",
    'romagna-119a-falera-balze': "From Falera down path 119A through the woods under Monte Fumaiolo to path 119",
    'romagna-153-lago-pontini-monte-comero': "From the Lago Pontini up CAI path 153 through the forest to the top of Monte Comero",
    'romagna-179-la-strada-metato': "From La Strada along path 179 past Poggio Castellaccio down the forest tracks to Metato",
    'romagna-179a-riti-villa-di-sant-alessio': "From Riti di Sotto up path 179A on forest tracks towards Villa di Sant’Alessio",
    'romagna-299-strabatenza-sentiero-del-partigiano-janosik': "The Partisan Janosik loop on path 299 from Strabatenza through the Foreste Casentinesi woods",
    'romagna-565-scarzana-gigante-del-tramazzo': "From Scarzana in the Tramazzo valley up CAI path 565 past the Gigante del Tramazzo to the ridge",
    'romeno-sat-o535-doss-canestrini-val-verdes': "Doss Canestrini - Val Verdès from Salter",
    'ronzo-chienis-sat-o623-malga-campo-di-arco': "Malga Campo di Arco from Passo Bordala",
    'ronzo-chienis-sat-o678-baita-biaena': "Baita Biaena from Chienis",
    'rovereto-camminando-nella-pace': "Camminando nella Pace, Castel Dante to the Campana dei Caduti",
    'rovereto-orme-dinosauri-panoramico': "Dinosaur footprints of the Lavini di Marco: the panoramic path",
    'rovereto-sat-e103-zom-pra-del-finonchio': "Zom - Prà del Finonchio from Moietto",
    'rumo-sat-o142-malga-cemiglio-di-fuori-ruderi': "Malga Cemiglio di Fuori - Ruderi from Pont dal Vat",
    'rumo-sat-o148-malga-stablei': "Malga Stablei from Fontane - Ponte sul Torrente Lavazzè",
    'saastal-alpentour-saas-balen': "The alp round above Saas-Balen",
    'saastal-carl-zuckmayer-weg': "The Carl Zuckmayer path above Saas-Fee",
    'saastal-dorfrundweg-saas-fee': "The round of Saas-Fee by the Hohenegg and the Stafelwald",
    'saastal-familienweg-hannig': "Up to the Hannig on the family path from Saas-Fee",
    'saastal-im-sengg': "From Bidermatten by the hamlet of Sengg to Saas-Fee",
    'saastal-kapellenweg-saas-fee': "The Kapellenweg past fifteen chapels up to Saas-Fee",
    'saastal-mattmark-rundgang': "Round the Mattmark lake",
    'saastal-saumweg-saas-grund-saas-fee': "The old mule path from Saas-Grund up to Saas-Fee",
    'saastal-schluchtrundweg-saas-fee': "The gorge round below Saas-Fee",
    'saastal-suone-rittmal-saas-balen': "The Rittmal water channel above Saas-Balen",
    'saastal-suone-unnerwasser': "Along the Unnerwasser water channel above Saas-Fee",
    'saastal-suonenrundweg-saas-fee': "The water-channel round of Saas-Fee",
    'saastal-waldweg-bodmen': "Through the Bodmen larch forest from Saas-Fee to Saas-Almagell",
    'saastal-weg-der-stille-saas-grund': "The Path of Silence above Saas-Grund",
    'san-dorligo-della-valle-dolina-cai-28-na-ozeji': "Na Ožeji from Pesek",
    'san-dorligo-della-valle-dolina-cai-46-vedetta-di-crogole': "Vedetta di Crogole from Rifugio Premuda",
    'san-giovanni-di-fassa-sen-jan-sat-e543-rifugio-ciampedie': "Rifugio Ciampedìe from Pera de Sot",
    'san-giovanni-di-fassa-sen-jan-sat-e544b-pra-salorn': "Pra Salorn from Pozza di Fassa / Poza",
    'san-giovanni-di-fassa-sen-jan-sat-e546-rifugio-paul-preuss': "Rifugio Paul Preuss from Gardecia",
    'san-giovanni-di-fassa-sen-jan-sat-e548-rifugio-roda-di-vael': "Rifugio Roda di Vael from Parcheggio Valate",
    'san-martin-vi-goma': "From Vì to the Göma pass",
    'san-pietro-di-cadore-osmcai-154-sella-dei-pradetti': "Sella dei Pradetti from Forcella Zovo",
    'san-sebastiano-giro-del-mulpoch': "Giro del Mülpoch from San Sebastiano",
    'santa-colomba-sentiero-delle-canope': "The Sentiero delle Canope by the Lago di Santa Colomba",
    'santa-maddalena': "Rundweg St. Magdalena",
    'santo-stefano-di-cadore-osmcai-197-malga-chiastellin': "Malga Chiastellin from Pra del Belf",
    'santorso-osmcai-457a-pra-minore': "Prà Minore from Cava di Pietra",
    'sarmede-osmcai-982b-pian-della-loc': "Pian della Loc from Valsalega",
    'sarnonico-sat-o514-bait-del-prinz': "Bait del Prinz from Centro Sci Fondo Regole",
    'sassom-monte-corno-battisti': "Monte Corno Battisti from the Sassom car park",
    'savogna-cai-751-malga-gosgnach': "Malga Gosgnach from Montemaggiore",
    'savogna-cai-755-monte-san-canziano': "Monte San Canziano from Savogna",
    'savoie-areches-beaufort-croix-du-berger-et-lac-des-fees': "Croix du Berger from the Lac des Fées",
    'savoie-areches-beaufort-la-grande-berge': "La Grande Berge from the Plan de la Lai",
    'savoie-boucle-de-la-fullie': "Boucle de la Fullie from Praz-Gelaz",
    'savoie-boucle-du-fornet-par-la-cascade-du-fornet': "Fornet waterfall loop from Le Fornet",
    'savoie-croix-du-nivolet': "Croix du Nivolet along the ridge from La Féclaz",
    'savoie-itineraire-poussette-de-belavoine': "Bel’Avoine road, Le Cernix to Paravy",
    'savoie-itineraire-poussette-des-chalets-brules': "Chalets Brûlés pasture track, Crest-Voland",
    'savoie-lac-des-cerces-trois-lacs': "Lac des Cerces and the three lakes from Plan Lachat",
    'savoie-montbenoit-par-la-barme': "Montbenoit and La Barme loop from Saint-Pierre-d’Albigny",
    'savoie-promenade-confort-lac-et-barrage-de-saint-guerin': "Lac de Saint-Guérin shore path",
    'savoie-sentier-des-cretes-de-val-pelouse-refuge-de-la-perriere': "Val Pelouse crest path and Perrière refuge",
    'seeboden-sueduferweg': "Along the south shore of the Millstätter See from Seeboden",
    'seeboden-tschiernock-hoehenrundweg': "The Tschiernock high round from the Sommereggerhütte",
    'seefeld-rundwanderung-aussichtsplattform-brunschkopf': "From Mösern round the Brunschkopf to its viewing platform",
    'seefeld-rundwanderung-gleirschhoehe': "Over the Gleirschhöhe from Scharnitz",
    'seefeld-rundwanderung-um-den-weidachsee': "Round the Weidachsee",
    'seefeld-rundwanderung-wildmoos-lottenseehuette': "From the Möserer See over the Wildmoos to the Lottenseehütte",
    'seefeld-w18-winterwanderung-wildmoos': "From Ostbach through the Muggenmoos to the Wildmoosalm",
    'seefeld-w30-winterwanderung-friedensweg': "The Path of Peace round the Möserer See to the Friedensglocke",
    'seefeld-wanderung-entlang-dem-achweg': "Along the Achweg in the Leutasch valley",
    'seefeld-wanderung-zum-hochleithenkopf': "From Seefeld past the Wildsee to the Hochleithenkopf",
    'seefeld-wanderung-zur-gaistalalm-und-tillfussalm': "Into the Gaistal to the Gaistalalm and the Tillfussalm",
    'seefeld-wanderung-zur-haemmermoosalm': "To the Hämmermoosalm",
    'seefeld-wanderung-zur-wildmoosalm': "Up to the Wildmoosalm from Seefeld",
    'seefeld-winterrundwanderung-hoelltal': "The Hölltal panorama loop above Reith",
    'seefeld-winterrundwanderung-moeserer-see': "Round the Möserer See from Mösern",
    'seiseralm-alla-volta-della-trappola-d-orso-a-s-michele': "Kastelruth bear-trap loop",
    'seiseralm-compatsch-wiedner-eck': "Compatsch – Wiedner Eck loop",
    'seiseralm-dal-passo-nigra-al-maso-jocher-e-attraverso-la-forcella-del': "Passo Nigra to Tiers by the Jocher farm",
    'seiseralm-escursione-da-umes-alla-malga-hofer-e-a-malga-tuff': "Umes, Hofer Alpl and Malga Tuff loop",
    'seiseralm-escursione-senza-barriere-all-alpe-di-siusi': "Mont Sëuc to the Sporthotel Sonne",
    'seiseralm-fie-laghetto-di-fie-siusi': "Fiè to Siusi by the Laghetto di Fiè",
    'seiseralm-miglio-geologico-siusi': "Siusi geological mile",
    'seiseralm-promenadenweg-tiers': "Promenadenweg, Tiers",
    'seiseralm-umser-rundweg': "Umser Rundweg, Ums",
    'sella-giudicarie-sat-o223b-ponte-pianone': "Ponte Pianone from Malga Acquaforta",
    'sella-giudicarie-sat-o262b-malga-maggiasone': "Malga Maggiasone from Malga d'Arnò",
    'sella-giudicarie-sat-o264a-ponte-pianone': "Ponte Pianone from Malga Coel",
    'selva-di-cadore-cai-bl462-sorgenti-zonia': "Sorgenti Zonia from Forcella Zonia",
    'sentiero-del-trenino': "Sentiero del Trenino",
    'sentiero-hans-e-paula-steger': "Sentiero Hans e Paula Steger",
    'serrada-forra-del-lupo-forte-dosso-delle-somme': "From Serrada through the Forra del Lupo to Forte Dosso delle Somme",
    'setteville-osmcai-839-forcella-d-avien': "Forcella d'Avien from Schievenin",
    'setteville-osmcai-842-malga-sassuma': "Malga Sassumà from Schievenin",
    'settimo-vittone-pergole-castagneti': "Pergolas and Chestnut Woods, Settimo Vittone",
    'sibillini-n11-castelsantangelo-nocelleto-presenze-nascoste': "Sentiero Natura N11 “Presenze Nascoste”: a woodland loop from Nocelleto (Castelsantangelo sul Nera)",
    'sibillini-n14-bolognola-fra-i-camosci': "Sentiero Natura N14 “Passeggiando fra i Camosci”: a loop through the woods above Bolognola",
    'sibillini-n15-san-ginesio-san-liberato-faggio': "Sentiero Natura N15 “Il Faggio”: a short woodland loop at San Liberato (San Ginesio)",
    'sibillini-n16-cessapalombo-tribbio-antico-bosco': "Sentiero Natura N16 “Un Antico Bosco che si Rinnova”: a loop from Tribbio (Cessapalombo)",
    'sibillini-n4-amandola-garulla-fragili-equilibri': "Sentiero Natura N4 “Fragili Equilibri”: a loop from Garulla Superiore above Amandola",
    'sibillini-n5-montefortino-colori-del-vento': "Sentiero Natura N5 “I Colori del Vento”: a loop near Isola San Biagio below Montefortino",
    'sierre-miege-bisse-neuf-venthone': "Bisse-Neuf loop from Miège by Venthône",
    'smarano-passeggiata-della-merlonga': "The Merlonga walk above the lakes of Coredo and Tavon",
    'soraga-di-fassa-sat-e571-col-da-la-polenta': "Col da la Polenta from Sester - Frazione di Soraga",
    'soraga-di-fassa-sat-e639-le-pociace-bivacco-forestale': "Le Pociace - Bivacco Forestale from Soraga - Località Pènt",
    'sover-sat-e469-baita-monte-pat': "Baita Monte Pat from Monte Alto - Piscine",
    'spitzingsee-barrierefreier-wanderweg': "The level path round the Spitzingsee",
    'steinegg-pyramidenrundweg': "Pyramidenrundweg, Steinegg",
    'stenico-cascata-rio-bianco': "The Rio Bianco waterfall and BoscoArteStenico",
    'storo-castagneti-di-darzo': "The chestnut woods of Darzo",
    'storo-sat-o259b-passo-delle-cornelle': "Passo delle Cornelle from Malga Vacil",
    'storo-sat-o443-fienili-di-spessa': "Fienili di Spessa from Ponte Regà",
    'surselva-brigels-la-cuorta': "La Cuorta loop from Brigels to Waltensburg",
    'surselva-brigels-lake-loop': "Brigels lake loop",
    'surselva-brigels-naul': "Naul walk from Brigels",
    'surselva-brigels-plaun-da-plaids': "Plaun da Plaids from Brigels",
    'surselva-brigels-survitg': "Survitg history path from Brigels",
    'surselva-obersaxen-meierhof-pifal': "Meierhof, Miraniga and Pifal loop",
    'surselva-valendas-alix': "Alix puzzle trail at Valendas",
    'surselva-vella-triel': "Vella to Triel loop",
    'taleggio-avolasio-piani-artavaggio': "Piani di Artavaggio from Avolasio (Val Taleggio)",
    'talucco-ecomuseo-carbonaie': "Charcoal Kilns Path, Talucco",
    'tambre-osmcai-984-pozzetto-presso-la-grotta-delle-trine': "Pozzetto presso la Grotta delle Trine from Canaie",
    'tarvisio-cai-522-monte-forno': "Monte Forno from Fusine",
    'tarvisio-cai-612a-malga-lussari': "Malga Lussari from Riofreddo",
    'tarvisio-osmcai-509a-cima-muli': "Cima Muli from Val Bartolo",
    'tegernsee-baumgartenschneid': "From the Alpbachtal up the Baumgartenschneid and down by the Riederstein",
    'tegernsee-riederstein': "Riederstein chapel and the Galaun from Tegernsee",
    'telve-sat-e310a-malga-cadinello-alta': "Malga Cadinello Alta from Malga Valsolero di Sopra",
    'tenna-anello-del-colle': "The Colle di Tenna loop",
    'tenno-lago-di-tenno-canale': "Lago di Tenno to Canale",
    'tenno-sat-o412-malga-di-tenno': "Malga di Tenno from Sella Monte Calino",
    'tenno-sat-o480-bosco-monte-san-pietro': "Bosco Monte San Pietro from Tenno - Revedù",
    'terragnolo-forra-del-lupo': "The Forra del Lupo trench loop from Zencheri",
    'terragnolo-sat-e107-zom-pra-del-finonchio': "Zom - Prà del Finonchio from Pornal",
    'terragnolo-sat-e148-passo-lucco': "Passo Lucco from Malga Borcola",
    'terre-d-adige-sat-o681-molinel': "Molinel from Lago di Lamar",
    'thun-sigriswil-panoramabruecke-gumischlucht': "Sigriswil suspension bridge and Gummi gorge",
    'tolmezzo-cai-459-tolmezzo': "Anello dello Strabut from Tolmezzo",
    'ton-castel-thun': "From Vigo di Ton to Castel Thun",
    'torcegno-sat-e311-forcella-delle-conelle-sensattel': "Forcella delle Conelle - Sensattel from Stalon",
    'trambileno-eremo-lago-san-colombano': "The hermitage and lake of San Colombano",
    'trambileno-sat-e101-rifugio-vincenzo-lancia': "Rifugio Vincenzo Lancia from Giazzera",
    'trambileno-sat-e119-pian-del-cheserle': "Pian del Cheserle from Pozzacchio",
    'traversella-le-miniere': "The Mines of Traversella",
    'traversella-sentiero-delle-anime': "Sentiero delle Anime, Traversella",
    'tre-cime': "Tre Cime di Lavaredo classic circuit",
    'tre-ville-val-manez': "Val Manez to the Passo delle Malghette",
    'trecime-bagni-di-san-candido': "Wildbad Innichen",
    'trecime-bellavista-montecosta': "Niederdorf – Bellavista",
    'trecime-carbonin-rifugio-vallandro': "Schluderbach – Dürrensteinhütte",
    'trecime-cimabanche-prato-piazza': "Cimabanche – Plätzwiese",
    'trecime-circolare-maistatt': "Maistatt loop",
    'trecime-dobbiaco-lago-di-dobbiaco': "Toblach – Lago di Dobbiaco",
    'trecime-gasthof-panorama-rifugio-pendio-monte-elmo': "Fort Mitterberg – Helmhanghütte",
    'trecime-giro-delle-baite-lago-di-braies': "Pragser Wildsee huts circuit",
    'trecime-haus-der-berge-rifugio-larice': "Haus der Berge – Lärchenhütte",
    'trecime-helmjet-waldruhe-sexten': "Helm – Waldruhe – Sexten",
    'trecime-innichen-waldkapelle-sexten': "Innichen – Waldkapelle – Sexten",
    'trecime-lago-di-braies-malga-foresta': "Lago di Braies – Grünwaldalm",
    'trecime-lago-di-braies-malga-rossalm': "Pragser Wildsee – Rossalm",
    'trecime-monte-casella-di-fuori': "Außergsell – Innergsell loop",
    'trecime-monte-elmo-da-moso': "Moos – Helm",
    'trecime-monte-elmo-versciaco': "Helm – Vierschach",
    'trecime-moso-monte-arnese': "Moos to Monte Arnese (Hornischeck)",
    'trecime-rotwandwiesen-moos': "Rotwandwiesen – Moos",
    'trecime-san-candido-costa-dei-nosellari-dobbiaco': "Innichen – Haselsberg – Toblach",
    'trecime-sasso-di-sesto': "Fischleintal – Sextner Stein",
    'trecime-sentiero-gustav-mahler': "Gustav Mahler path",
    'trecime-sesto-alte-saege-val-campo-di-dentro': "Sexten – Innerfeldtal",
    'trecime-sesto-cappella-del-bosco': "Sexten – Waldkapelle",
    'trecime-sesto-chiesa-gasthof-panorama': "Sexten – Gasthof Panorama",
    'trecime-sesto-san-candido': "Sexten – Innichen and back",
    'trecime-villabassa-lanaweg': "Niederdorf – Lanaweg loop",
    'trecime-villabassa-mooskirche': "Niederdorf – Mooskirche",
    'tremosine-monte-bestone-panorami': "Monte Bestone above Tremosine",
    'trento-cadine-sorasas': "Cadine, the Sorasas and its First World War posts",
    'trento-maranza-cima-marzola': "Cima Marzola from the Rifugio Maranza",
    'trento-osmsat-401-monte-calisio': "Monte Calisio from Martignano",
    'trento-osmsat-402-monte-calisio': "Monte Calisio from Cognola",
    'trento-osmsat-419-passo-del-cimirlo': "Passo del Cimirlo from Oltrecastello",
    'trento-sat-e403a-sella-di-val-mistai': "Sella di Val Mistai from Ristorante Campel",
    'trento-sat-e419a-sella-del-celvet': "Sella del Celvet from Celva",
    'trento-sat-e431b-maso-dei-cucchi': "Maso dei Cucchi from Acquaviva",
    'trento-sat-e441-rifugio-maranza': "Rifugio Maranza from Pinara",
    'treppo-ligosullo-cai-447-castel-valdajer': "Castel Valdajer from Casera Ramaz",
    'tret-cascata-punto-panoramico': "To the Tret waterfall viewpoint",
    'tret-lago-di-tret-anello': "Lago di Tret loop from Tret",
    'trieste-cai-18-valico-di-monte-spaccato': "Valico di Monte Spaccato from Sella di Banne",
    'unterengadin-guarda-ardez-hike-between-two-engadin-villages': "Guarda to Ardez",
    'unterengadin-s-charl-alp-sesvenna-return': "S-charl to Alp Sesvenna and back",
    'unterengadin-scuol-ftan': "Scuol to Ftan",
    'unterengadin-vna-ramosch-via-veglia': "Vnà to Ramosch on the old path",
    'unterengadin-vna-sinestra': "Vnà to Val Sinestra",
    'unterengadin-zernez-brail': "Zernez to Brail",
    'unternogg-hohe-bleick': "From Unternogg to the Niederbleick and the Hohe Bleick",
    'val-borbera-monte-giarolo': "Monte Giarolo loop from Volpara",
    'val-campelle-rifugio-caldenave': "Val Campelle to the Rifugio Caldenave",
    'val-campelle-sentiero-dell-acqua': "The Sentiero dell’acqua in the Val Campelle",
    'val-corpassa-cai-555-rifugio-vazzoler': "Rifugio Vazzoler from the Capanna Trieste in Val Corpassa",
    'val-genova-nardis-lares': "Val Genova: from the Cascata Nardis to the Lares waterfalls",
    'val-tanaro-monte-galero': "Monte Galero loop from the Bocchino delle Meraviglie",
    'valchiavenna-ai-laghi-del-baldiscio': "Isola to the Baldiscio lakes",
    'valchiusella-alice-laghi': "Alice and Meugliano Lakes, Val di Chy",
    'valchiusella-cima-bossola': "Cima Bossola, Valchiusella",
    'valchiusella-fondo-tissone-tallorno': "Fondo, Tissone and Tallorno Loop, Valchiusella",
    'valda-lago-di-valda': "Lago di Valda bog from Valda",
    'valdastico-osmcai-631-castelletto-di-rotzo': "Castelletto di Rotzo from Pedescala",
    'valdisole-bivacco-malga-baselga': "Bivacco Malga Baselga",
    'valdisole-cogolo-chiesa-di-santa-lucia': "Cogolo to the Santa Lucia church",
    'valdisole-fazzon-lago-dei-caprioli': "Rifugio Fazzon – Lago dei Caprioli",
    'valdisole-lago-dei-caprioli-malga-alta-di-fazzon': "Lago dei Caprioli – Malga Alta di Fazzon",
    'valdisole-malga-mondent-alta': "Malga Mondent Alta from the Masi di Zora",
    'valdisole-malga-presson-bassa': "Malga Presson Bassa up the Val Meledrio",
    'valdisole-malga-stableti': "Malga Stableti from Rabbi Bagni",
    'valdisole-malga-strino': "Malga Strino",
    'valdisole-marilleva-1400-malga-alta-di-fazzon': "Marilleva 1400 – Malga Alta di Fazzon",
    'valdisole-masi-verniana-bait-de-mezol-malga-saviana': "Forte Strino to Malga Verniana and Malga Saviana",
    'valdisole-monclassico-presson-meridiane': "Monclassico and Presson, the sundial villages",
    'valdisole-ortise-malga-pozze': "Malga Pozze above Ortisè",
    'valdisole-ortise-malga-stabli': "Ortisè – Malga Stabli",
    'valdisole-passo-tonale-forte-mero': "Passo Tonale – Forte Mero",
    'valdisole-passo-tonale-forte-mero-forte-zaccarana': "Passo Tonale – Forte Mero and Forte Zaccarana",
    'valdisole-peio-paese-lago-covel': "Peio Paese to Lago Covel",
    'valdisole-percorso-della-fauna-in-val-di-peio': "Wildlife trail in the Val di Peio",
    'valdisole-percorso-geologico-in-val-di-rabbi': "Geology trail in the Val di Rabbi",
    'valdisole-rifugio-stavel-denza': "Rifugio Stavel – Francesco Denza",
    'valdobbiadene-osmcai-1011-malga-mariech': "Anello di Mariech from Malga Mariech",
    'valfloriana-ischiazza': "Ischiazza ghost village from Pradel",
    'valgardena-arte-e-storia': "Selva Way of the Cross",
    'valgardena-cudan-dumat': "Cudan to Dumat above Ortisei",
    'valgardena-escursione-al-brogles': "Resciesa – Brogles",
    'valgardena-escursione-al-resciesa': "Resciesa summit loop",
    'valgardena-escursione-al-seeurasas': "Ortisei – Sëurasas",
    'valgardena-escursione-al-terrazzo-panoramico-seeurasas': "Sëurasas",
    'valgardena-escursione-da-s-cristina-al-passo-sella': "Santa Cristina – Passo Sella",
    'valgardena-escursione-dalla-cappella-santa-croce-al-brogles': "Santa Croce – Brogles",
    'valgardena-escursione-nella-vallunga': "Vallunga",
    'valgardena-escursione-ortisei-passo-sella': "Ortisei – Passo Sella",
    'valgardena-giro-della-via-crucis': "Via Crucis, Santa Cristina",
    'valgardena-passeggiata-alla-chiesetta-di-san-giacomo': "San Giacomo from Ortisei",
    'valgardena-passeggiata-da-ortisei-a-s-cristina': "Ortisei valley promenade",
    'valgardena-percorso-dei-masi-tradizionali': "Santa Cristina farms path",
    'valgardena-raida-dl-luech-giro-del-paese': "Raida dl luech",
    'valgardena-seceda-da-col-raiser': "Col Raiser – Seceda",
    'valgardena-seceda-da-cristauta-pic': "Cristauta – Seceda over Monte Pic",
    'valgardena-seceda-dal-rifugio-firenze': "Seceda via the Rifugio Firenze",
    'valgardena-tour-alla-volta-del-lech-sant': "Lech Sant",
    'valgardena-troi-da-la-tambres': "Troi da la Tambres, Ortisei",
    'valgardena-troi-unika': "Troi Unika art trail on Monte Pana",
    'valgardena-uciei-de-freeines': "Uciei de Frëines",
    'valgardena-val-danna-percorso-kneipp': "Val d’Anna",
    'vallarsa-arlanch-riva': "From Arlanch to Riva di Vallarsa",
    'vallarsa-sat-e117-passo-buole': "Passo Buole from Riva di Vallarsa",
    'vallarsa-sat-e122a-sella-della-trappola': "Sella della Trappola from Valmorbia",
    'vallarsa-sat-e122b-sella-della-trappola': "Sella della Trappola from Cà d'Austria",
    'vallarsa-sat-e151-rifugio-campogrosso': "Rifugio Campogrosso from Camposilvano",
    'vallarsa-sat-e170-rifugio-campogrosso': "Rifugio Campogrosso from Passo Pian delle Fugazze",
    'vallarsa-sentiero-degli-animali': "The Animal Trail above Parrocchia",
    'valle-di-cadore-osmcai-251-rifugio-antelao': "Rifugio Antelao from Rifugio Costapiana",
    'valle-gesso-colletto-della-lausa': "Colletto della Lausa loop from Entracque",
    'valle-gesso-rifugio-soria-ellena': "Rifugio Soria Ellena from San Giacomo di Entracque",
    'valle-maira-sentiero-dei-ciclamini': "Sentiero dei Ciclamini loop from Macra",
    'valle-pesio-giro-delle-borgate': "Hamlets loop from the Cappella dell’Olocco",
    'valle-po-alpetto-bule-loop': "Rifugio Alpetto and Vallone Bulé loop from Meire Dacant",
    'valle-sabbia-idro-anfo-lakeside-path': "The lakeside path from Idro to the Rocca d’Anfo",
    'valley-view': "Val di Funes Panorama Trail",
    'valposchiavo-alp-grum-cavaglia-via-palu': "Alp Grüm to Cavaglia via Lagh da Palü",
    'valposchiavo-alp-grum-cavaglia-via-stablini': "Alp Grüm to Cavaglia via Stablini",
    'valposchiavo-lago-bianco': "Lago Bianco loop from Ospizio Bernina",
    'valposchiavo-lake-tour': "Lago di Poschiavo loop from Le Prese",
    'valsangone-selvaggio-bagagera': "The Selvaggio loop by Borgata Bagagera",
    'valsangone-sentiero-antica-frontiera': "The Sentiero dell’Antica Frontiera by the Colle del Besso",
    'valsesia-campello-monti-alpe-fornale-di-sopra': "Campello Monti to the Alpe Fornale di Sopra",
    'valsesia-campello-monti-colle-dell-usciolo': "Campello Monti to the Colle dell’Usciolo",
    'valsesia-campello-monti-lago-del-capezzone': "Campello Monti to the Lago del Capezzone",
    'valsesia-carcoforo-alpe-giovanchera-alpe-pianelli-carcoforo': "Giro del Ginepro from Carcoforo",
    'valsesia-cervatto-madonna-del-balmone': "Cervatto to the Madonna del Balmone",
    'valsesia-gta-tappa-21-campello-monti-rimella': "Campello Monti to Rimella over the Bocchetta",
    'valsugana-malghe-alta-val-calamento': "The malghe of the upper Val Calamento, from Malga Valtrighetta",
    'valsugana-riserva-fontanazzo-selva': "The ponds of the Fontanazzo nature reserve at Selva di Grigno",
    'valsugana-vezzena-anello-verle': "The malghe loop around the Verle hill on the Vezzena plateau",
    'valsusa-bruzolo-anello-chiotetti': "Chiotetti Loop, Bruzolo",
    'valsusa-chianocco-orrido-chouque': "Orrido and Chouqué di Margrit, Chianocco",
    'valsusa-condove-sentiero-dei-morti': "The Sentiero dei Morti from Mocchie to Lajetto",
    'valsusa-foresto-sentiero-ginepri': "Juniper Trail, Foresto",
    'valsusa-giaglione-forte-santa-chiara': "Forte di Santa Chiara, Giaglione",
    'valsusa-giaglione-vigne-mandorli': "Vineyards and Almond Trees Loop, Giaglione",
    'valsusa-mattie-alpe-toglie': "Alpe Toglie, Mattie",
    'valsusa-mompantero-sentier8': "Sentier8, Mompantero",
    'valsusa-rifugio-toesca': "Rifugio Toesca from Cortavetto",
    'valsusa-san-giorio-geat-montebenedetto': "Rifugio GEAT and Certosa di Montebenedetto Loop, San Giorio",
    'valsusa-sant-ambrogio-cai-502-sacra-di-san-michele': "The old mule track from Sant’Ambrogio to the Sacra di San Michele",
    'valsusa-venaus-sentiero-gufi-basso': "Lower Owl Trail, Venaus",
    'valsusa-villar-dora-gir-dla-seja': "The Gir d’la Seja round the Seja hill",
    'valsusa-villar-focchiardo-pian-dell-orso': "Pian dell’Orso from Alpe Fumavecchia",
    'valtellina-alpe-federia': "Alpe Federia along the Federia stream",
    'valtellina-lach-da-la-forcola': "Forcola lakes from the Forcola di Livigno",
    'valtellina-passo-di-campagneda': "Campo Moro to the Passo di Campagneda",
    'valtellina-rifugi-porro-e-ventina': "Chiareggio to the Porro and Ventina huts",
    'valtellina-rifugio-cassana-val-federia': "Rifugio Cassana from Val Federia",
    'valtellina-troi-da-li-tea': "Troi da li Tea, the path of the tee above Livigno",
    'valtellina-val-di-rezzalo-san-bernardo': "Val di Rezzalo to the plain of San Bernardo",
    'valtellina-val-zebru-baite-campo': "Val Zebrù to the Baite Campo from Niblogo",
    'velo-d-astico-osmcai-461a-bocca-del-lovo': "Bocca del Lovo from Meda di Sopra",
    'veneto-anello-del-muccion': "Mucciòn Loop above Valdagno",
    'veneto-archeovia-campetto-cima-marana': "Archeovia Campetto to Cima Marana",
    'veneto-percorso-7-santantonio-zauna-tisati': "Sant’Antonio – Zauna – Tisati loop (route 7)",
    'veneto-sentiero-dei-roccoli': "Roccoli Path from the Mucciòn",
    'veneto-sentiero-del-sentinello': "Sentinello path to the Civillina ridge",
    'veneto-sentiero-della-lora': "Rifugio Cesare Battisti to the Passo della Lora (CAI 110)",
    'veneto-sentiero-di-malga-ronchetta': "Vallortigara to Malga Ronchetta and the Busa del Novegno (CAI 411)",
    'veneto-sentiero-di-santa-giuliana': "Santa Giuliana hill loop above Recoaro Terme",
    'veneto-sentiero-forte-enna': "Forte Enna Loop above Torrebelvicino",
    'veneto-tre-croci-bertagnoli-passo-laghetto': "Rifugio Bertagnoli to Passo Laghetto (CAI 204)",
    'veneto-tre-croci-marana-passo-della-porta': "Marana to Passo della Porta (CAI 203)",
    'veneto-trincee-del-novegno-cai-440': "Trenches of the Novegno from Passo Campedello (CAI 440)",
    'vermenagna-bric-berciassa': "Bric Berciassa loop from Tetto Sales",
    'vermenagna-colle-della-boaria': "Colle della Boaria from the Vallone di San Giovanni",
    'vermiglio-sat-o111a-passo-del-tonale': "Passo del Tonale from Ospizio San Bartolomeo",
    'verona-osmcai-268-contrada-maso': "Contrada Maso from Quinzano",
    'viamala-lueschersee-glaspass': "Lüschersee and Glaspass loop",
    'vigolana-anza-rossa': "Anza Rossa path from Campregheri",
    'vigolana-torrente-centa': "Along the Torrente Centa river park",
    'villach-hundsmarhof': "From Heiligengeist to the Hundsmarhof",
    'villach-warmbad-archaeology-trail': "The Warmbad archaeology trail over the Tscheltschnigkogel",
    'villach-warmbad-birkenhain': "The Birkenhain loop at Warmbad",
    'ville-d-anaunia-sat-o311-malga-tassulla': "Malga Tassulla from Malga Tuena",
    'villnoess-da-russis-fino-al-passo-delle-erbe': "Ponte Russis to Passo delle Erbe",
    'villnoess-dolorama-3a-tappa': "Dolorama stage 3: Rifugio Genova to Resciesa",
    'villnoess-ranui-zannes': "Ranui to Zannes",
    'vinschgau-escursione-a-lunga-distanza-4a-tappa-rifugio-sesvenna-malles': "Rifugio Sesvenna to Mals",
    'vinschgau-escursione-al-lago-bergsee-da-burgusio': "Lake Bergsee from Burgeis",
    'vinschgau-piani-di-annenberg': "Annaberger Böden from Latsch",
    'vinschgau-sentiero-della-roggia-kastanienwaal': "Kastanienwaal, Schlanders",
    'vinschgau-sentiero-della-roggia-latschanderwaal-4954': "Latschanderwaal, Latsch to Kastelbell",
    'vinschgau-sentiero-della-roggia-leitenwaal-e-berkwaal': "Leitenwaal and Berkwaal, Schluderns",
    'vinschgau-sentiero-della-roggia-schnalswaal': "Schnalswaal, Kastelbell to Staben",
    'vinschgau-sentiero-della-roggia-stabnerwaal': "Stabnerwaal, Staben to Tschars",
    'weissensee-nordic-5-genoesns-bruendl': "Genösn’s Bründl loop, Weissensee",
    'weissensee-nordic-6-rothns-bichl': "Rothn’s Bichl loop, Weissensee",
    'weissensee-nordic-7-franz-josephs-hoehe': "Franz-Josephs-Höhe loop, Weissensee",
    'weissensee-ortsee-ronacherfels': "Neusach to the east shore by the Kleine Steinwand, Weissensee",
    'weissensee-slow-trail': "Slow Trail Weissensee",
    'wilder-kaiser-asten-runde-going': "Up to the Astberg and the Astbergsee from Going",
    'wilder-kaiser-ellmauer-steinkreis': "To the Ellmau stone circle from the Wochenbrunner Alm",
    'wilder-kaiser-energieweg-soell': "The Energieweg winter walk from Söll along the Weissache",
    'wilder-kaiser-hintersteiner-see-runde': "Round the Hintersteiner See",
    'wilder-kaiser-hintersteiner-see-walleralm': "From the Hintersteiner See up to the Walleralm",
    'wilder-kaiser-hochsoell-runde': "Up to Hochsöll and the Stampfanger chapel from Söll",
    'wilder-kaiser-hollenauer-kreuz-going': "Up to the Hollenauer Kreuz from Going",
    'wilder-kaiser-kaiseralm-runde': "The Kaiseralm round from the Jägerwirt above Scheffau",
    'wilder-kaiser-moor-and-more-rocky': "The Rocky trail through the Moor & More forest above Going",
    'wilder-kaiser-schleierwasserfall-runde': "The Schleierwasserfall round from Hüttling above Going",
    'wilder-kaiser-sonnbichl-runde': "The Sonnbichl round from the Franzlhof above Söll",
    'wilder-kaiser-sonnseit-runde-ellmau': "The Sonnseit round from Ellmau by the Wochenbrunner Alm and the Riedlhütte",
    'wilder-kaiser-sunnseitweg-soell': "The Sunnseitweg above Söll to the Stallhäusl inn",
    'wilder-kaiser-wegscheid-hochalm-runde': "Over the alm meadows to the Wegscheid-Hochalm from the Jägerwirt",
    'wildschoenau-eisstein-sonnberg-runde': "Round the Niederauer Sonnberg to the Eisstein",
    'wildschoenau-franziskusweg-niederau-oberau': "The Franziskusweg from Niederau to Oberau and back",
    'wildschoenau-hoesljoch-holzalm-runde': "Round the Hösljoch and the Brixlegger Holzalm from Hinterthierbach",
    'wildschoenau-kragenjoch-runde': "Round the Kragenjoch from Oberau",
    'wildschoenau-niederau-foisching': "Winter walk from Niederau past Foisching to Little Canada and back",
    'winter-carezza-baita-haeusler-sam': "From the Lago di Carezza to the Häusler Sam hut in winter",
    'winter-carezza-passeggiata-elisabetta': "The Elisabeth Promenade at Carezza in winter",
    'winter-kreuth-schwarzentenn': "From Kreuth Klamm up the Schwarzenbach valley to the Schwarzentenn-Alm",
    'winter-maranza-valle-altafossa': "The Altfass valley to the Wieserhütte in winter",
    'winter-neukirchen-rechtegg-steineralm': "Winter walk from the Rechtegg to the Steineralm",
    'winter-neukirchen-siggen-hopffeldboden': "The Obersulzbach winter path from the Gasthof Siggen to the Hopffeldboden",
    'winter-pozza-canto-acqua': "Pozza along the Avisio in winter",
    'winter-steinegg-osservatorio': "Steinegg to the Gummer observatory in winter",
    'winter-voels-voelser-weiher': "Völs to the Völser Weiher in winter",
    'wipptal-zum-obernbergersee': "To the Obernberger See",
    'zoldo-bosco-secolare': "Astragal to Villa through the old forest",
    'zoldo-casera-la-grava-spiz-zuel': "Spiz Zuel from Casera della Grava",
    'zoldo-passo-duran-rifugio-carestiato': "Passo Duran to the Rifugio Carestiato",
    'zoldo-rifugio-bosconero': "Pontesei to the Rifugio Bosconero",
    'zuglio-cai-157a-chiesa-filiale-di-san-rocco': "Chiesa filiale di San Rocco from San Pietro in Carnia",
  };
  // </offline-package-registry>
  const PACKAGES = Object.freeze(Object.fromEntries(Object.keys(PACKAGE_NAMES).map(trailId => [trailId, Object.freeze({
    name: PACKAGE_NAMES[trailId],
    manifestUrl: `/offline/packages/${trailId}/manifest.json`,
    trailUrl: `/trail.html?id=${trailId}`,
    offlineUrl: `/offline/trail.html?id=${trailId}`,
  })])));
  const CACHE_PREFIX = 'dolopaws-trail-';
  const METADATA_PREFIX = 'dolopaws-offline:';
  const OWNER_SALT_KEY = 'dolopaws-offline-owner-salt';
  const METADATA_DB_NAME = 'dolopaws-offline';
  const METADATA_DB_VERSION = 1;
  const METADATA_STORE = 'packages';
  const STORAGE_SAFETY_BYTES = 1024 * 1024;
  const PACKAGE_STATES = Object.freeze([
    'not-downloaded',
    'downloading',
    'ready',
    'stale',
    'incomplete',
    'update-available',
    'failed',
    'removed',
  ]);

  // Script-written wording goes through i18n.js; the English sentence is its own key.
  function tx(text, vars){
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if(i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
  }

  function tr(key, fallback, vars){
    if(typeof window.t === 'function'){
      const value = window.t(key, vars);
      if(value && value !== key) return value;
    }
    let output = fallback;
    for(const name of Object.keys(vars || {})){
      output = output.split(`{${name}}`).join(vars[name]);
    }
    return output;
  }

  function localizedOwnershipLabel(state){
    return tr(`downloads.owner.${state}`, ownershipLabel(state));
  }

  function bytesToHex(buffer){
    return Array.from(new Uint8Array(buffer))
      .map(value => value.toString(16).padStart(2, '0'))
      .join('');
  }

  async function sha256(buffer){
    if(!(window.crypto && window.crypto.subtle)){
      throw new Error(tr('offlinePanel.error.crypto', 'This browser cannot verify offline packages.'));
    }
    return bytesToHex(await window.crypto.subtle.digest('SHA-256', buffer));
  }

  function deviceOwnerSalt(){
    let salt = localStorage.getItem(OWNER_SALT_KEY);
    if(salt) return salt;
    const bytes = new Uint8Array(16);
    window.crypto.getRandomValues(bytes);
    salt = bytesToHex(bytes);
    localStorage.setItem(OWNER_SALT_KEY, salt);
    return salt;
  }

  // A guest can save a map too (audit finding 12). Its marker names this
  // phone's guest, not a person, so a later sign-in sees "on this phone".
  const GUEST_OWNER = 'guest';
  async function ownerMarkerFor(user){
    const owner = user && user.uid ? user.uid : GUEST_OWNER;
    if(!(window.crypto && window.crypto.subtle && window.crypto.getRandomValues)){
      throw new Error(tr('offlinePanel.error.ownerMetadata', 'This browser cannot create private offline ownership metadata.'));
    }
    const input = new TextEncoder().encode(
      `dolopaws-owner-v1:${deviceOwnerSalt()}:${owner}`
    );
    return `v1:${await sha256(input)}`;
  }

  function metadataKey(trailId){
    return `${METADATA_PREFIX}${trailId}`;
  }

  function readLegacyPackageMetadata(trailId){
    try{
      const value = JSON.parse(localStorage.getItem(metadataKey(trailId)) || 'null');
      return value && typeof value === 'object' ? value : null;
    }catch(error){
      return null;
    }
  }

  function openMetadataDatabase(){
    if(!window.indexedDB) return Promise.reject(new Error('IndexedDB is unavailable.'));
    return new Promise((resolve, reject) => {
      const request = window.indexedDB.open(METADATA_DB_NAME, METADATA_DB_VERSION);
      request.onupgradeneeded = () => {
        const database = request.result;
        if(!database.objectStoreNames.contains(METADATA_STORE)){
          database.createObjectStore(METADATA_STORE, { keyPath:'trailId' });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('IndexedDB could not be opened.'));
      request.onblocked = () => reject(new Error('IndexedDB upgrade is blocked.'));
    });
  }

  async function metadataOperation(mode, operation){
    const database = await openMetadataDatabase();
    try{
      return await new Promise((resolve, reject) => {
        const transaction = database.transaction(METADATA_STORE, mode);
        const store = transaction.objectStore(METADATA_STORE);
        const request = operation(store);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error || new Error('Offline metadata operation failed.'));
        transaction.onabort = () => reject(transaction.error || new Error('Offline metadata transaction was aborted.'));
      });
    }finally{
      database.close();
    }
  }

  async function readPackageMetadata(trailId){
    const legacy = readLegacyPackageMetadata(trailId);
    try{
      const stored = await metadataOperation('readonly', store => store.get(trailId));
      if(stored) return stored;
      if(!legacy) return null;
      const migrated = { ...legacy, trailId };
      await metadataOperation('readwrite', store => store.put(migrated));
      localStorage.removeItem(metadataKey(trailId));
      return migrated;
    }catch(error){
      return legacy;
    }
  }

  async function writePackageMetadata(trailId, metadata){
    const record = { ...metadata, trailId };
    try{
      await metadataOperation('readwrite', store => store.put(record));
      localStorage.removeItem(metadataKey(trailId));
    }catch(error){
      localStorage.setItem(metadataKey(trailId), JSON.stringify(metadata));
    }
    return record;
  }

  async function removePackageMetadata(trailId){
    try{
      await metadataOperation('readwrite', store => store.delete(trailId));
    }catch(error){ /* local cleanup still applies when IndexedDB is unavailable */ }
    localStorage.removeItem(metadataKey(trailId));
  }

  async function deleteMetadataDatabase(){
    if(!window.indexedDB) return false;
    return new Promise(resolve => {
      let request;
      try{ request = window.indexedDB.deleteDatabase(METADATA_DB_NAME); }
      catch(error){ resolve(false); return; }
      request.onsuccess = () => resolve(true);
      request.onerror = () => resolve(false);
      request.onblocked = () => resolve(false);
    });
  }

  function formatInstalledDate(value){
    const date = new Date(value);
    if(!value || Number.isNaN(date.getTime())) return tx('date unavailable');
    try{
      return new Intl.DateTimeFormat(
        document.documentElement.lang || 'en-GB',
        { dateStyle: 'medium' }
      ).format(date);
    }catch(error){
      return date.toISOString().slice(0, 10);
    }
  }

  async function ownershipState(metadata, user){
    if(!(metadata && metadata.ownerMarker)) return 'legacy-owner-unknown';
    if(metadata.ownerMarker === await ownerMarkerFor(null)) return 'this-phone-guest';
    if(!(user && user.uid)) return 'signed-out-owner-retained';
    return metadata.ownerMarker === await ownerMarkerFor(user)
      ? 'current-account'
      : 'another-account';
  }

  function ownershipLabel(state){
    const labels = {
      'current-account': tx('downloaded by this account'),
      'another-account': tx('downloaded by another account on this device'),
      'signed-out-owner-retained': tx('downloaded account retained on this device'),
      'this-phone-guest': tx('downloaded on this phone'),
      'legacy-owner-unknown': tx('download owner not recorded'),
    };
    return labels[state] || labels['legacy-owner-unknown'];
  }

  function resourceUrl(resource, manifestUrl){
    return new URL(resource.url, new URL(manifestUrl, window.location.href)).href;
  }

  function cacheName(manifest){
    return `${CACHE_PREFIX}${manifest.trailId}-${manifest.version}`;
  }

  function resourceIsRequired(resource){
    return !resource || resource.required !== false;
  }

  function contentFreshnessState(manifest){
    const categories = manifest && manifest.evidence && manifest.evidence.categories;
    if(!categories || typeof categories !== 'object') return 'unknown';
    const states = Object.values(categories).map(category =>
      category && category.freshnessState || 'unknown'
    );
    if(states.includes('stale')) return 'stale';
    if(!states.length || states.includes('unknown')) return 'unknown';
    if(states.includes('aging')) return 'aging';
    return states.every(state => state === 'current') ? 'current' : 'unknown';
  }

  function validateManifest(manifest, expectedTrailId){
    if(!manifest || manifest.schemaVersion !== 1) throw new Error(tr('offlinePanel.error.format', 'Unsupported package format.'));
    if(manifest.trailId !== expectedTrailId) throw new Error(tr('offlinePanel.error.wrongTrail', 'Package trail does not match this page.'));
    if(
      !manifest.version ||
      !Number.isFinite(manifest.packageBytes) ||
      manifest.packageBytes <= 0 ||
      !Array.isArray(manifest.resources) ||
      !manifest.resources.length
    ){
      throw new Error(tr('offlinePanel.error.manifestIncomplete', 'Package manifest is incomplete.'));
    }
    for(const resource of manifest.resources){
      if(!resource.url || !resource.sha256 || !Number.isFinite(resource.bytes)){
        throw new Error(tr('offlinePanel.error.resourceInvalid', 'A required package resource is invalid.'));
      }
    }
    if(
      Number.isFinite(manifest.packageBudgetBytes) &&
      manifest.packageBytes > manifest.packageBudgetBytes
    ){
      throw new Error(tr('offlinePanel.error.budget', 'This offline package exceeds its declared storage budget.'));
    }
    return manifest;
  }

  function requiredStorageBytes(packageBytes){
    if(!Number.isFinite(packageBytes) || packageBytes <= 0) return STORAGE_SAFETY_BYTES;
    // Installation briefly holds the staging and committed copies together.
    return Math.ceil(packageBytes * 2) + STORAGE_SAFETY_BYTES;
  }

  async function storageCapacity(packageBytes){
    const requiredBytes = requiredStorageBytes(packageBytes);
    if(!(navigator.storage && typeof navigator.storage.estimate === 'function')){
      return { supported: false, enough: null, requiredBytes };
    }
    try{
      const estimate = await navigator.storage.estimate();
      if(!Number.isFinite(estimate.quota) || !Number.isFinite(estimate.usage)){
        return { supported: false, enough: null, requiredBytes };
      }
      const availableBytes = Math.max(0, estimate.quota - estimate.usage);
      return {
        supported: true,
        enough: availableBytes >= requiredBytes,
        requiredBytes,
        availableBytes,
      };
    }catch(error){
      return { supported: false, enough: null, requiredBytes };
    }
  }

  async function assertStorageCapacity(packageBytes){
    const capacity = await storageCapacity(packageBytes);
    if(capacity.enough !== false) return capacity;
    const error = new Error(
      tr('offlinePanel.error.storage', 'Not enough browser storage for this offline map. It needs about {required} free, but this browser reports {available}. Remove a saved offline map or free device storage, then retry.', {
        required:formatBytes(capacity.requiredBytes),
        available:formatBytes(capacity.availableBytes),
      })
    );
    error.name = 'DoloPawsStorageError';
    throw error;
  }

  function isQuotaError(error){
    return !!(
      error &&
      (
        error.name === 'QuotaExceededError' ||
        error.code === 22 ||
        error.code === 1014
      )
    );
  }

  async function fetchVerifiedResource(resource, manifestUrl){
    const url = resourceUrl(resource, manifestUrl);
    const response = await fetch(url, { cache: 'no-store' });
    if(!response.ok) throw new Error(tr('offlinePanel.error.resourceDownload', 'Could not download {resource}.', { resource:resource.label || resource.url }));
    const buffer = await response.arrayBuffer();
    if(buffer.byteLength !== resource.bytes){
      throw new Error(tr('offlinePanel.error.resourceSize', '{resource} has an unexpected size.', { resource:resource.label || resource.url }));
    }
    if(await sha256(buffer) !== resource.sha256){
      throw new Error(tr('offlinePanel.error.resourceVerification', '{resource} failed verification.', { resource:resource.label || resource.url }));
    }
    return {
      url,
      response: new Response(buffer, {
        status: 200,
        headers: {
          'Content-Type': response.headers.get('Content-Type') || 'application/octet-stream',
          'Content-Length': String(buffer.byteLength),
          'X-ORMA-Verified': 'sha256',
        },
      }),
    };
  }

  async function verifyCachedResource(cache, resource, manifestUrl){
    const url = resourceUrl(resource, manifestUrl);
    const response = await cache.match(url);
    if(!response) throw new Error(tr('offlinePanel.error.resourceMissing', '{resource} is missing from this device.', { resource:resource.label || resource.url }));
    const buffer = await response.arrayBuffer();
    if(buffer.byteLength !== resource.bytes){
      throw new Error(tr('offlinePanel.error.storedSize', '{resource} has an unexpected stored size.', { resource:resource.label || resource.url }));
    }
    if(await sha256(buffer) !== resource.sha256){
      throw new Error(tr('offlinePanel.error.checksum', '{resource} failed its stored checksum.', { resource:resource.label || resource.url }));
    }
    return { url, bytes: buffer.byteLength };
  }

  async function removeOlderVersions(trailId, keepName){
    const names = await caches.keys();
    await Promise.all(names
      .filter(name => name.startsWith(`${CACHE_PREFIX}${trailId}-`) && name !== keepName)
      .map(name => caches.delete(name)));
  }

  async function installPackage(trailId, onProgress, ownerUser){
    if(!('caches' in window)) throw new Error(tr('offlinePanel.error.storageUnsupported', 'Offline storage is not supported in this browser.'));
    const config = PACKAGES[trailId];
    if(!config) throw new Error(tr('offlinePanel.error.unavailable', 'No offline package is available for this trail.'));
    const ownerMarker = await ownerMarkerFor(ownerUser);

    if('serviceWorker' in navigator){
      await navigator.serviceWorker.register('/offline/offline-sw.js', { scope: '/offline/' });
    }else{
      throw new Error(tr('offlinePanel.error.reopenUnsupported', 'Offline reopening is not supported in this browser.'));
    }

    const manifestResponse = await fetch(config.manifestUrl, { cache: 'no-store' });
    if(!manifestResponse.ok) throw new Error(tr('offlinePanel.error.manifestDownload', 'The package manifest could not be downloaded.'));
    const manifest = validateManifest(await manifestResponse.clone().json(), trailId);
    await assertStorageCapacity(manifest.packageBytes);
    const name = cacheName(manifest);
    const temporaryName = `${name}-installing`;
    await caches.delete(temporaryName);
    const temporary = await caches.open(temporaryName);

    try{
      for(let index = 0; index < manifest.resources.length; index += 1){
        const resource = manifest.resources[index];
        if(onProgress) onProgress(index + 1, manifest.resources.length, resource);
        try{
          const verified = await fetchVerifiedResource(resource, config.manifestUrl);
          await temporary.put(verified.url, verified.response);
        }catch(error){
          if(resourceIsRequired(resource)) throw error;
          if(onProgress){
            onProgress(index + 1, manifest.resources.length, resource, 'optional-missing');
          }
        }
      }
      await temporary.put(
        new URL(config.manifestUrl, window.location.href).href,
        manifestResponse
      );

      await caches.delete(name);
      const destination = await caches.open(name);
      const requests = await temporary.keys();
      for(const request of requests){
        const response = await temporary.match(request);
        await destination.put(request, response);
      }
      await caches.delete(temporaryName);
      await removeOlderVersions(trailId, name);
      await writePackageMetadata(trailId, {
        cacheName: name,
        version: manifest.version,
        installedAt: new Date().toISOString(),
        packageBytes: manifest.packageBytes,
        verificationStatus: manifest.verificationStatus,
        ownerMarker,
      });
      return manifest;
    }catch(error){
      await caches.delete(temporaryName);
      if(isQuotaError(error)){
        throw new Error(tr('offlinePanel.error.storageRuntime', 'Your browser ran out of storage while saving this offline map. Remove a saved offline map or free device storage, then retry.'));
      }
      throw error;
    }
  }

  async function inspectPackage(trailId, onProgress){
    if(!('caches' in window)){
      return {
        state: 'failed',
        usable: false,
        hasLocalData: false,
        message: tx('Offline storage is not supported in this browser.'),
      };
    }
    const config = PACKAGES[trailId];
    if(!config){
      return { state: 'not-downloaded', usable: false, hasLocalData: false };
    }
    const names = await caches.keys();
    const incomplete = names.some(name =>
      name.startsWith(`${CACHE_PREFIX}${trailId}-`) && name.endsWith('-installing')
    );
    const candidates = names.filter(name =>
      name.startsWith(`${CACHE_PREFIX}${trailId}-`) && !name.endsWith('-installing')
    );
    const metadata = await readPackageMetadata(trailId);
    if(metadata && metadata.cacheName && candidates.includes(metadata.cacheName)){
      candidates.sort((first, second) =>
        first === metadata.cacheName ? -1 : second === metadata.cacheName ? 1 : 0
      );
    }
    let failureMessage = null;
    for(const name of candidates){
      const cache = await caches.open(name);
      const manifestResponse = await cache.match(new URL(config.manifestUrl, window.location.href).href);
      if(!manifestResponse){
        failureMessage = tx('The stored package manifest is missing.');
        continue;
      }
      try{
        const manifest = validateManifest(await manifestResponse.json(), trailId);
        const required = manifest.resources.filter(resourceIsRequired);
        for(let index = 0; index < required.length; index += 1){
          if(onProgress) onProgress(index + 1, required.length, required[index]);
          await verifyCachedResource(cache, required[index], config.manifestUrl);
        }
        const freshness = contentFreshnessState(manifest);
        return {
          state: incomplete ? 'incomplete' : freshness === 'stale' ? 'stale' : 'ready',
          usable: true,
          hasLocalData: true,
          manifest,
          metadata,
          cacheName: name,
          requiredChecked: required.length,
          contentFreshness: freshness,
          checkedAt: new Date().toISOString(),
          message: incomplete
            ? tx('A previous update was interrupted; the existing verified package remains usable.')
            : null,
        };
      }catch(error){
        failureMessage = error.message || tx('A stored package resource failed verification.');
      }
    }
    if(candidates.length){
      return {
        state: 'failed',
        usable: false,
        hasLocalData: true,
        metadata,
        message: failureMessage || tx('The stored package failed verification.'),
      };
    }
    if(incomplete){
      return {
        state: 'incomplete',
        usable: false,
        hasLocalData: true,
        metadata,
        message: tx('A previous download was interrupted. No partial package is ready offline.'),
      };
    }
    return { state: 'not-downloaded', usable: false, hasLocalData: false, metadata };
  }

  async function verifyInstalledPackage(trailId, onProgress){
    return inspectPackage(trailId, onProgress);
  }

  async function installedPackageRecord(trailId){
    const inspection = await inspectPackage(trailId);
    if(!inspection.usable) return null;
    return {
      manifest: inspection.manifest,
      metadata: inspection.metadata,
      state: inspection.state,
      checkedAt: inspection.checkedAt,
      requiredChecked: inspection.requiredChecked,
      contentFreshness: inspection.contentFreshness,
    };
  }

  async function installedPackage(trailId){
    const record = await installedPackageRecord(trailId);
    return record ? record.manifest : null;
  }

  async function incompleteInstallation(trailId){
    if(!('caches' in window)) return false;
    const names = await caches.keys();
    return names.some(name =>
      name.startsWith(`${CACHE_PREFIX}${trailId}-`) && name.endsWith('-installing')
    );
  }

  async function availablePackage(trailId){
    const config = PACKAGES[trailId];
    if(!config) return null;
    const response = await fetch(config.manifestUrl, { cache: 'no-store' });
    if(!response.ok) return null;
    return validateManifest(await response.json(), trailId);
  }

  async function removePackage(trailId){
    if(!('caches' in window)) return;
    const names = await caches.keys();
    await Promise.all(names
      .filter(name => name.startsWith(`${CACHE_PREFIX}${trailId}-`))
      .map(name => caches.delete(name)));
    await removePackageMetadata(trailId);
  }

  async function removeAllPackages(){
    if('caches' in window){
      const names = await caches.keys();
      await Promise.all(names
        .filter(name => name.startsWith(CACHE_PREFIX))
        .map(name => caches.delete(name)));
    }
    for(const trailId of Object.keys(PACKAGES)){
      await removePackageMetadata(trailId);
    }
    await deleteMetadataDatabase();
    try{
      const keys = [];
      for(let index = 0; index < localStorage.length; index += 1){
        const key = localStorage.key(index);
        if(key && key.startsWith(METADATA_PREFIX)) keys.push(key);
      }
      keys.forEach(key => localStorage.removeItem(key));
      localStorage.removeItem(OWNER_SALT_KEY);
    }catch(error){ /* cache deletion remains the authoritative cleanup */ }
    return true;
  }

  async function listInstalledPackages(user){
    return (await listPackageStates(user)).filter(record => record.usable);
  }

  async function listPackageStates(user){
    const records = [];
    // A trail with no cache under its prefix is 'not-downloaded', which is
    // never listed. With every Verified trail registered, asking each one in
    // turn cost the page one metadata read per trail to list a handful.
    // Without Cache Storage nothing can have been downloaded at all.
    const cacheNames = 'caches' in window ? await caches.keys() : [];
    const stored = Object.keys(PACKAGES).filter(trailId =>
      cacheNames.some(name => name.startsWith(`${CACHE_PREFIX}${trailId}-`)));
    for(const trailId of stored){
      const config = PACKAGES[trailId];
      const inspection = await inspectPackage(trailId);
      if(inspection.state === 'not-downloaded') continue;
      let available = null;
      try{ available = await availablePackage(trailId); }catch(error){ /* offline is expected */ }
      const manifest = inspection.manifest;
      const updateAvailable = !!(
        manifest && available && available.version !== manifest.version
      );
      records.push({
        trailId,
        name: config.name,
        trailUrl: config.trailUrl,
        offlineUrl: config.offlineUrl,
        version: manifest && manifest.version || null,
        packageBytes: manifest && manifest.packageBytes ||
          inspection.metadata && inspection.metadata.packageBytes || null,
        installedAt: inspection.metadata && inspection.metadata.installedAt || null,
        verificationStatus: manifest && manifest.verificationStatus ||
          inspection.metadata && inspection.metadata.verificationStatus || null,
        // What the trail's latest package says, when the network allows reading
        // it: a map downloaded before OFF-08 carries a retired label.
        currentVerificationStatus: available && available.verificationStatus || null,
        ownership: await ownershipState(inspection.metadata, user),
        state: ['ready', 'stale'].includes(inspection.state) && updateAvailable
          ? 'update-available'
          : inspection.state,
        stateMessage: inspection.message,
        usable: inspection.usable,
        hasLocalData: inspection.hasLocalData,
        updateAvailable,
        requiredChecked: inspection.requiredChecked || 0,
        contentFreshness: inspection.contentFreshness || 'unknown',
        checkedAt: inspection.checkedAt || null,
      });
    }
    return records;
  }

  function formatBytes(bytes){
    if(!Number.isFinite(bytes)) return '';
    if(bytes < 1024 * 1024) return `${Math.ceil(bytes / 1024)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function formatPackageVersion(version){
    const beta = String(version || '').match(/beta\.(\d+)$/i);
    if(beta) return tx('Package {version}', { version:beta[1] });
    return version ? tx('Package {version}', { version }) : tx('Package revision unavailable');
  }

  function availabilityForTrail(trailId, trailCollection){
    const trail = Array.isArray(trailCollection)
      ? trailCollection.find(item => item && item.id === trailId)
      : null;
    const packageReady = !!PACKAGES[trailId];
    if(trail && trail.curated === false){
      return { visible:true, enabled:false, reason:'imported' };
    }
    if(packageReady){
      return { visible:true, enabled:true, reason:'verified-package' };
    }
    if(trail){
      return { visible:true, enabled:false, reason:'package-pending' };
    }
    return { visible:false, enabled:false, reason:'unknown-trail' };
  }

  function initPanel(){
    const panel = document.getElementById('offlinePackagePanel');
    const downloadButton = document.getElementById('offlineDownloadBtn');
    const openButton = document.getElementById('offlineOpenBtn');
    const removeButton = document.getElementById('offlineRemoveBtn');
    const status = document.getElementById('offlinePackageStatus');
    if(!panel || !downloadButton || !openButton || !removeButton || !status) return;

    const raw = new URLSearchParams(window.location.search).get('id');
    // Offline packages are keyed by trail id, not by the slug in the URL
    // (lago-carezza's is lago-di-carezza-loop), so an unresolved param hides
    // the panel.
    const trailId = (window.DoloPawsRegionalData && window.DoloPawsRegionalData.resolveTrailId ? window.DoloPawsRegionalData.resolveTrailId(raw) : (raw));
    const trailCollection = typeof trails !== 'undefined' ? trails : null;
    const availability = availabilityForTrail(trailId, trailCollection);
    if(!availability.visible) return;
    panel.hidden = false;

    function setStatus(message, state){
      status.textContent = message;
      status.dataset.state = state || '';
      const busy = ['downloading', 'checking', 'removing'].includes(state);
      status.setAttribute('aria-busy', String(busy));
      panel.setAttribute('aria-busy', String(busy));
    }

    if(!availability.enabled){
      panel.dataset.availability = availability.reason;
      downloadButton.hidden = false;
      downloadButton.disabled = true;
      downloadButton.setAttribute('aria-disabled', 'true');
      downloadButton.textContent = tr(
        'offlinePanel.action.notEnabled',
        'Offline map not enabled yet'
      );
      setStatus(
        availability.reason === 'imported'
          ? tr(
            'offlinePanel.unavailable.imported',
            'Offline map download is not available yet for trails ORMA has not verified.'
          )
          : tr(
            'offlinePanel.unavailable.verified',
            'This verified trail’s offline package is still being prepared.'
          ),
        'unavailable'
      );
      return;
    }
    panel.dataset.availability = availability.reason;
    // trail.html carried a fixed link to the Carezza pilot, which was right
    // while it was the only package; every trail opens its own map.
    openButton.href = PACKAGES[trailId].offlineUrl;

    // A Verified trail's map is the verified line itself, so the panel says so
    // beside the trail page's badge rather than leaving it to be guessed.
    function sameRouteNote(manifest){
      return manifest && manifest.verificationStatus === 'source-verified'
        ? ` ${tr('offlinePanel.sameRoute', 'Same verified route, saved to your phone.')}`
        : '';
    }

    async function refresh(options){
      const failureMessage = options && options.failureMessage;
      const removed = options && options.removed;
      const inspection = await inspectPackage(trailId);
      const manifest = inspection.usable ? inspection.manifest : null;
      const metadata = inspection.metadata;
      let available = null;
      try{ available = await availablePackage(trailId); }catch(error){ /* offline is expected */ }
      const updateAvailable = !!(manifest && available && manifest.version !== available.version);
      const ownership = manifest
        ? await ownershipState(
          metadata,
          window.DoloPawsAuth && window.DoloPawsAuth.currentUser
        )
        : null;
      openButton.hidden = !inspection.usable;
      removeButton.hidden = !inspection.hasLocalData;
      downloadButton.hidden = (
        inspection.state === 'ready' ||
        inspection.state === 'stale'
      ) && !updateAvailable && !failureMessage;
      if(failureMessage){
        downloadButton.textContent = manifest
          ? tr('offlinePanel.action.retryUpdate', 'Retry update')
          : tr('offlinePanel.action.retryDownload', 'Retry download');
        setStatus(
          `${failureMessage} ${
            manifest
              ? tr('offlinePanel.failure.preserved', 'Your existing package remains ready offline.')
              : tr('offlinePanel.failure.notReady', 'No incomplete package has been marked ready.')
          }`,
          'failed'
        );
      }else if(removed){
        downloadButton.textContent = tr('offlinePanel.action.downloadAgain', 'Download again');
        setStatus(tr('offlinePanel.removed', 'Removed from this device. No offline package remains.'), 'removed');
      }else if(inspection.state === 'failed'){
        downloadButton.textContent = tr('downloads.action.repair', 'Repair download');
        setStatus(
          `${inspection.message || tr('offlinePanel.failed.verification', 'The stored package failed verification.')} ` +
          tr('offlinePanel.failed.recovery', 'It is not ready offline. Repair or remove it.'),
          'failed'
        );
      }else if(inspection.state === 'incomplete'){
        downloadButton.textContent = manifest
          ? tr('downloads.action.restartUpdate', 'Restart update')
          : tr('downloads.action.restartDownload', 'Restart download');
        setStatus(
          `${manifest
            ? tr('offlinePanel.interrupted.update', 'A previous update was interrupted.')
            : tr('offlinePanel.interrupted.download', 'A previous download was interrupted.')} ${
            manifest
              ? tr('offlinePanel.failure.preserved', 'Your existing package remains ready offline.')
              : tr('offlinePanel.interrupted.partial', 'The partial package is not available offline.')
          } ${tr('offlinePanel.interrupted.restart', 'Restart to verify every required resource.')}`,
          'incomplete'
        );
      }else if(updateAvailable){
        downloadButton.textContent = tr('offlinePanel.action.update', 'Update offline map');
        setStatus(
          tr('offlinePanel.updateAvailable', 'Update available · current package {size} · downloaded {date} · {owner}. Your existing package remains usable offline.', {
            size:formatBytes(manifest.packageBytes),
            date:formatInstalledDate(metadata && metadata.installedAt),
            owner:localizedOwnershipLabel(ownership),
          }),
          'update-available'
        );
      }else if(inspection.state === 'stale'){
        setStatus(
          tr('offlinePanel.stale', 'Ready offline, but at least one content review is stale · {size} · downloaded {date} · {owner}. Check current notices before hiking.', {
            size:formatBytes(manifest.packageBytes),
            date:formatInstalledDate(metadata && metadata.installedAt),
            owner:localizedOwnershipLabel(ownership),
          }),
          'stale'
        );
      }else if(manifest){
        setStatus(
          tr('offlinePanel.ready', 'Ready offline · {size} · downloaded {date} · {owner} · {count} required resources checked', {
            size:formatBytes(manifest.packageBytes),
            date:formatInstalledDate(metadata && metadata.installedAt),
            owner:localizedOwnershipLabel(ownership),
            count:inspection.requiredChecked,
          }),
          'ready'
        );
      }else{
        // No account needed: a guest saves the map to this phone too.
        setStatus(
          `${tr('offlinePanel.notDownloaded.signedIn', 'Offline map not downloaded.')}${sameRouteNote(available)}`,
          'not-downloaded'
        );
        downloadButton.textContent = tr('offlinePanel.action.download', 'Download offline map');
      }
    }

    async function download(){
      downloadButton.disabled = true;
      setStatus(tr('offlinePanel.download.preparing', 'Preparing a verified offline download…'), 'downloading');
      let failureMessage = null;
      try{
        const manifest = await installPackage(
          trailId,
          (current, total, resource) => {
            setStatus(tr('downloads.update.progress', 'Downloading {current} of {total}: {resource}', {
              current, total, resource:resource.label || resource.url,
            }), 'downloading');
          },
          window.DoloPawsAuth && window.DoloPawsAuth.currentUser
        );
        setStatus(
          tr('offlinePanel.download.verified', 'Verified {count} required resources.', {
            count:manifest.resources.filter(resourceIsRequired).length,
          }),
          'ready'
        );
      }catch(error){
        failureMessage = error.message || tr('offlinePanel.download.failed', 'The package could not be downloaded.');
      }finally{
        downloadButton.disabled = false;
        await refresh(failureMessage ? { failureMessage } : null);
      }
    }

    downloadButton.addEventListener('click', download);
    removeButton.addEventListener('click', async () => {
      removeButton.disabled = true;
      setStatus(tr('offlinePanel.remove.removing', 'Removing this trail from this device…'), 'removing');
      await removePackage(trailId);
      removeButton.disabled = false;
      await refresh({ removed: true });
    });

    // Labels and the owner line follow the account; downloading needs none.
    function authChanged(){
      refresh();
    }
    if(window.DoloPawsAuth) window.DoloPawsAuth.onChange(authChanged);
    else window.addEventListener('dolopaws-auth-ready', () => window.DoloPawsAuth.onChange(authChanged), { once: true });
    refresh();
  }

  function hasPackage(trailId){
    return Object.prototype.hasOwnProperty.call(PACKAGES, trailId);
  }

  window.DoloPawsOffline = {
    hasPackage,
    installPackage,
    installedPackage,
    installedPackageRecord,
    inspectPackage,
    verifyInstalledPackage,
    incompleteInstallation,
    listInstalledPackages,
    listPackageStates,
    availablePackage,
    removePackage,
    removeAllPackages,
    ownerMarkerFor,
    ownershipState,
    ownershipLabel,
    readPackageMetadata,
    writePackageMetadata,
    removePackageMetadata,
    formatInstalledDate,
    validateManifest,
    formatBytes,
    formatPackageVersion,
    requiredStorageBytes,
    storageCapacity,
    assertStorageCapacity,
    isQuotaError,
    resourceIsRequired,
    contentFreshnessState,
    availabilityForTrail,
    verifyCachedResource,
    PACKAGE_STATES,
  };

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initPanel);
  else initPanel();
})();
