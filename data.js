// Výchozí seznam pražských hospod a souřadnic
var initialPubs = [
  {
    "id": "u-zlateho-tygra",
    "name": "U Zlatého tygra",
    "website": "https://www.uzlatehotygra.cz/",
    "address": "Husova 228/17, 110 00 Praha 1 - Staré Město",
    "lat": 50.085817,
    "lng": 14.418036,
    "district": "Praha 1 - Staré Město",
    "rating": 9.5,
    "beerRating": "Plzeň 9.5/10",
    "beerType": "Pilsner Urquell (hladinka, šnyt, mlíko)",
    "priceLevel": "Střední až vyšší (Plzeň 0,45 l cca 73 Kč)",
    "tags": [
      "Legenda",
      "Tanková Plzeň",
      "Stoják i stoly",
      "Kultovní"
    ],
    "quote": "2x jsme přišli, neuspěli. Přemluvili starýho chlápka, aby nám koupil pivo. Totalitní klasika.",
    "notes": [
      "Plzeň 9.5/10 – při naší návštěvě nám chutnala.",
      "Narvaná hospoda k prasknutí, bez rezervace či štěstí si nesedneš",
      "2x jsme přišli, neuspěli",
      "Přemluvili starýho chlápka, aby nám koupil pivo",
      "Starý interiér, hluk a plno.",
      "Chodil sem Bohumil Hrabal i Václav Havel s Billem Clintonem"
    ],
    "atmosphere": "Hlučná hospoda s tradičním interiérem.",
    "userReviewed": true,
    "venueType": "hospoda",
    "openingHours": "Po–Ne 15:00–23:00"
  },
  {
    "id": "lokal-dlouha",
    "name": "Lokál Dlouhááá",
    "address": "Dlouhá 731/33, 110 00 Praha 1 - Staré Město",
    "lat": 50.090705,
    "lng": 14.425861,
    "district": "Praha 1 - Staré Město",
    "rating": 9,
    "beerRating": "Plzeň 9/10 (80 Kč)",
    "beerType": "Tankový Pilsner Urquell, Černý Kozel",
    "priceLevel": "Vyšší (Plzeň cca 75–85 Kč)",
    "tags": [
      "Dlouhááá",
      "Tanková Plzeň",
      "Ambiente",
      "Klasika"
    ],
    "quote": "Velká hospoda, s atmosférou hospody fakt. Trochu větší, známí od Rosťi, výčepáci v pohodě.",
    "notes": [
      "Dlouhááá nudle – nejznámější podnik ze sítě Lokál",
      "Tanková Plzeň – při návštěvě nám chutnala.",
      "Velká hospoda, s atmosférou hospody fakt",
      "Trochu větší prostor",
      "Známí od Rosťi",
      "Výčepáci v pohodě, točí bleskově"
    ],
    "atmosphere": "Velká a rušná hospoda v Dlouhé ulici.",
    "userReviewed": true,
    "venueType": "hospoda",
    "openingHours": "Po–So 11:00–00:00, Ne 11:00–22:00"
  },
  {
    "id": "cerveny-jelen",
    "name": "Červený jelen",
    "website": "https://www.cervenyjelen.cz/",
    "address": "Hybernská 1034/5, 110 00 Praha 1 - Nové Město",
    "lat": 50.087316,
    "lng": 14.430846,
    "district": "Praha 1 - Nové Město",
    "rating": 9.25,
    "beerRating": "Plzeň tanková 9.25/10",
    "beerType": "Tankový Pilsner Urquell (věž z 12 tanků)",
    "priceLevel": "Vyšší střední (Plzeň cca 75–80 Kč)",
    "tags": [
      "12 tanků",
      "Bývalá banka",
      "Terasa & Salónky",
      "Obří prostor"
    ],
    "quote": "12 tanků = 3 patra hospody. Původní banka – mramor, kámen. Plzeň fakt dobrá, hořká, ale né nepříjemně, avšak jsme nalití.",
    "notes": [
      "Obří, známý a velkolepý podnik ve Šporkovském paláci",
      "12 pivních tanků postavených nad sebou = 3 patra hospody",
      "Patro s terasou a salónky",
      "Původní banka – krásnej prostor, mramor, kámen atd.",
      "I ve větší skupině jsme se rychle dočkali objednávky.",
      "Plzeň tanková – 9.25/10 – fakt dobrý, hořký, ale né nepříjemně, avšak jsme nalití"
    ],
    "atmosphere": "Moderní monumentální pivnice v historické bankovní hale, energická",
    "userReviewed": true,
    "venueType": "hospoda",
    "openingHours": "Po–Pá 11:30–23:00, So 12:00–23:00, Ne 12:00–22:00"
  },
  {
    "id": "kantyna",
    "name": "Kantýna",
    "website": "https://www.kantyna.ambi.cz/",
    "address": "Politických vězňů 1511/5, 110 00 Praha 1 - Nové Město",
    "lat": 50.083384,
    "lng": 14.428757,
    "district": "Praha 1 - Nové Město",
    "rating": 8.5,
    "beerRating": "Plzeň 8.5/10",
    "beerType": "Tankový Pilsner Urquell",
    "priceLevel": "Vyšší (Plzeň cca 85 Kč)",
    "tags": [
      "Jídlo na váhu",
      "Maso & Řeznictví",
      "Bývalá banka",
      "Na stojáka"
    ],
    "quote": "Pěkný prostředí, hodně historický. Společně s jídlem na váhu, lístek při vstupu. I při hodně lidí to jde rychle.",
    "notes": [
      "Pěkný prostředí – hodně historický (bývalá zednářská banka)",
      "Společně s jídlem na váhu (tatarák, pečená žebra, carpaccio, řízek...)",
      "Konzumační lístek při vstupu",
      "Plzeň – 8.5/10 – něco tomu trochu chybí oproti ostatním",
      "Narváno, velký šrumec",
      "Hospodská atmosféra (hluk)",
      "I při hodně lidí to jde rychle díky sehranému personálu"
    ],
    "atmosphere": "Řeznictví spojené s hospodou na stojáka, mramorový stůl uprostřed",
    "userReviewed": true,
    "venueType": "hospoda",
    "openingHours": "Po–So 11:30–23:00, Ne 11:30–22:00"
  },
  {
    "id": "u-dvou-kocek",
    "name": "U dvou koček",
    "website": "https://udvoukocek.cz/",
    "address": "Uhelný trh 415/10, 110 00 Praha 1 - Staré Město",
    "lat": 50.083513,
    "lng": 14.420487,
    "district": "Praha 1 - Staré Město",
    "rating": 9,
    "beerRating": "Plzeň 9/10",
    "beerType": "Pilsner Urquell + vlastní světlé a tmavé Kočka",
    "priceLevel": "Střední (Plzeň / Kočka cca 69 Kč)",
    "tags": [
      "Na stojáka",
      "Vlastní pivo Kočka",
      "Štamgasti",
      "Tradice od 1678"
    ],
    "quote": "\"Na stojáka plzeň loček, nejlepší je u dvou koček.\" Super atmosféra, větší hospoda – nemačkáme se.",
    "notes": [
      "Super atmosféra se staropražskou duší",
      "Větší hospoda – nemačkáme se",
      "Plzeň – 9/10, krásně ošetřená",
      "Příjemný prostředí – část štamgasti, část nálet",
      "Čistý podnik s poctivou péčí o sklo",
      "Heslo podniku: \"na stojáka plzeň loček, nejlepší je u dvou koček\"",
      "Večer často živý harmonikář"
    ],
    "atmosphere": "Poctivá tradiční pivnice na Uhelném trhu, harmonika a družná nálada",
    "userReviewed": true,
    "venueType": "hospoda",
    "openingHours": "Po–Ne 11:00–23:00"
  },
  {
    "id": "u-vejvodu",
    "name": "U Vejvodů",
    "address": "Jilská 110/4, 110 00 Praha 1 - Staré Město",
    "lat": 50.086036,
    "lng": 14.418962,
    "district": "Praha 1 - Staré Město",
    "rating": 7.2,
    "beerRating": "Plzeň 7.2/10",
    "beerType": "Pilsner Urquell",
    "priceLevel": "Střední (Plzeň cca 65–75 Kč)",
    "tags": [
      "Velkokapacitní",
      "Historický dům",
      "Turistické"
    ],
    "quote": "Velkokapacitní, dost místa pro každého. Plzeň 7.2/10 – hořčí. Atmoška nic moc, celkový požitek nic moc.",
    "notes": [
      "Velkokapacitní hospoda v labyrintu staroměstského domu",
      "Dost místa pro každého, snadno se usadí i velká parta",
      "Plzeň – 7.2/10 – znatelně hořčí, méně pitelná než v top podnicích",
      "Atmoška nic moc – příliš orientované na turistické davy",
      "Celkový požitek nic moc, dobré spíš jen jako nouzovka když je jinde plno"
    ],
    "atmosphere": "Obří pivnice s dřevěnými stoly, často plná turistických skupin",
    "userReviewed": true,
    "venueType": "hospoda",
    "openingHours": "Po–Čt 10:00–03:00, Pá–So 10:00–04:00, Ne 10:00–02:00"
  },
  {
    "id": "u-hrocha",
    "name": "U Hrocha",
    "address": "Thunovská 178/10, 118 00 Praha 1 - Malá Strana",
    "lat": 50.089163,
    "lng": 14.403239,
    "district": "Praha 1 - Malá Strana",
    "rating": 9,
    "beerRating": "Plzeň 9/10",
    "beerType": "Pilsner Urquell (hladinka se šlehačkovou pěnou)",
    "priceLevel": "Férová (Plzeň cca 60–65 Kč)",
    "tags": [
      "Malostranská legenda",
      "Hodně pěny",
      "Sněmovna za rohem",
      "Nehipsterský"
    ],
    "quote": "Plzeň 9/10 – hodně pěny, jinak perfektní. Hospoda doslova přecpaná, nejde na stojáka. Nehipsterský, chlapi obsluha dobří.",
    "notes": [
      "Plzeň 9/10 – hodně pěny, chuťově nám sedla.",
      "Hospoda doslova přecpaná, jen pár masivních dřevěných stolů",
      "Nejde na stojáka – buď sedíš, nebo máš smůlu",
      "Hodně hodně místní komunita",
      "Přímo vedle Poslanecké sněmovny pod zámeckými schody",
      "Chlapi obsluha dobří, rázná, ale férová škola",
      "Tradiční hospoda bez moderních designových úprav."
    ],
    "atmosphere": "Klenutý strop, úzký prostor a několik velkých stolů.",
    "userReviewed": true,
    "venueType": "hospoda",
    "openingHours": "Po–Ne 12:00–23:30"
  },
  {
    "id": "u-pinkasu",
    "name": "U Pinkasů",
    "address": "Jungmannovo náměstí 755/15, 110 00 Praha 1 - Nové Město",
    "lat": 50.083233,
    "lng": 14.42332,
    "district": "Praha 1 - Nové Město",
    "rating": 9,
    "beerRating": "Plzeň 9/10 (80 Kč)",
    "beerType": "Pilsner Urquell (čepovaný od roku 1843!), Černý Kozel",
    "priceLevel": "Střední až vyšší (Plzeň cca 65–80 Kč)",
    "tags": [
      "První Plzeň v Praze (1843)",
      "Víc pater",
      "Zelená s pěnou",
      "Zahrádka u chrámu"
    ],
    "quote": "Příjemní výčepáci, plzeň dražší 80 Kč, ale dobrý 9/10. Speciality – kozel v trávě, zelená s pěnou od černého piva. Velká historie úplně v centru!",
    "notes": [
      "Historicky první místo v Praze, kde se 8. dubna 1843 začal čepovat plzeňský ležák",
      "Větší podnik – rozkládá se přes více pater",
      "Příjemní a zkušení výčepáci",
      "Plzeň – dražší 80 Kč, ale chuťově poctivých 9/10",
      "Speciality podniku: \"Kozel v trávě\", zelená zalitá krémovou pěnou z černého piva",
      "Krásná klidná letní zahrádka přímo u zdi gotického chrámu Panny Marie Sněžné",
      "Úplně v centru u Můstku"
    ],
    "atmosphere": "Několik pater a zahrádka u chrámu.",
    "userReviewed": true,
    "venueType": "hospoda",
    "openingHours": "Po–Ne 10:00–22:30"
  },
  {
    "id": "dva-kohouti",
    "name": "Dva kohouti",
    "website": "https://www.dvakohouti.ambi.cz/",
    "address": "Sokolovská 81/55, 186 00 Praha 8 - Karlín",
    "lat": 50.093494,
    "lng": 14.446819,
    "district": "Praha 8 - Karlín",
    "rating": 8,
    "beerRating": "Dva kohouti ležák 8/10",
    "beerType": "Místní piva (např. Místní ležák 12°), speciály, Budvar kolaborace",
    "priceLevel": "Vyšší (cca 70–80 Kč, čepují 0,4 l)",
    "tags": [
      "Karlínský dvůr",
      "Hipster & Craft",
      "Vlastní pivovar",
      "Pivní akce"
    ],
    "quote": "Hipsterský, dražší, skvělý pivo lokální – letní svěží, kalný, hodně chmelený. Velký dvůr, dávaj jen 0.4 l. Akce s Budvarem!",
    "notes": [
      "Projekt sládka Adama Matušky a mistra výčepního Lukáše Svobody",
      "Hipsterský, moderní a dynamický podnik v srdci Karlína",
      "Dražší ceny a dávají sklenice jen o objemu 0.4 litru",
      "Skvělý lokální pivo Dva kohouti – hodnocení 8/10: letní, svěží, nefiltrované kalné, poctivě chmelené a chuťově plné",
      "Velký venkovní dvůr, v podvečer a o víkendech hlava na hlavě",
      "Pravidelné pivní akce a hostující pípy! Ochutnáno např. limitka Budvar Twogether Forever (letní Pale Ale 10° s 4.5% alk., vařeno s dánským Mikkellerem – chuťově jako Lomnice)"
    ],
    "atmosphere": "Industriální karlínský vibe, nerezové tanky za sklem, venkovní foodtrucky a drinky na stojáka",
    "userReviewed": true,
    "venueType": "minipivovar",
    "openingHours": "Po–Pá 15:00–01:00, So 12:00–01:00, Ne 12:00–22:00"
  },
  {
    "id": "u-glaubicu",
    "name": "U Glaubiců",
    "website": "https://uglaubicu.com/",
    "address": "Malostranské náměstí 266/5, 118 00 Praha 1 - Malá Strana",
    "lat": 50.087637,
    "lng": 14.403511,
    "district": "Praha 1 - Malá Strana",
    "rating": 8.8,
    "beerRating": "Plzeň cca 50,- Kč (8.8/10)",
    "beerType": "Tankový Pilsner Urquell za bezkonkurenční cenu",
    "priceLevel": "Příznivá (Plzeň cca 55–65 Kč, dříve 50 Kč)",
    "tags": [
      "Plzeň 50,-!!!",
      "700 let historie",
      "Gotické sklepy",
      "Malostranské nám."
    ],
    "quote": "Hodně plno, ale na pivo se místo +- najde. Plzeň 50,-!!! Přímo u chrámu sv. Mikuláše.",
    "notes": [
      "Pivní zázrak Malé Strany: špičková tanková Plzeň za 50 Kč v naprostém turistickém epicentru!",
      "Hodně plno, ale díky kapacitě se na jedno či dvě místo plus mínus najde",
      "Obrovské gotické klenuté sklepení staré více než 700 let",
      "Rychlý výčep, pivo točené z tanku s parádní pěnou",
      "Zahrádka přímo na Malostranském náměstí s výhledem na chrám sv. Mikuláše"
    ],
    "atmosphere": "Hustá pivní atmosféra, směsice studentů, místních a turistů těšících se z levného piva",
    "userReviewed": true,
    "venueType": "hospoda",
    "openingHours": "Po–Ne 10:30–23:00"
  },
  {
    "id": "u-kocoura",
    "name": "U Kocoura",
    "address": "Nerudova 205/2, 118 00 Praha 1 - Malá Strana",
    "lat": 50.088689,
    "lng": 14.401998,
    "district": "Praha 1 - Malá Strana",
    "rating": 7.2,
    "beerRating": "Plzeň 7.2/10",
    "beerType": "Pilsner Urquell, Budějovický Budvar",
    "priceLevel": "Střední (Kozel ~54 Kč, Plzeň ~66 Kč)",
    "tags": [
      "Nerudova ulice",
      "Jednoduchá hospoda",
      "Švejkaři",
      "Sparta fans"
    ],
    "quote": "Plzeň 7.2/10 – divná hořkost, nepříjemný konec. Narváno, sraz nějakejch švejkařů. Jednoduchá hodně.",
    "notes": [
      "Hospoda přímo v dolní části strmé Nerudovy ulice",
      "Plzeň – 7.2/10 – divná hořkost, nepříjemný konec na patře",
      "Narváno, při naší návštěvě probíhal sraz nějakejch švejkařů",
      "Jednoduchá hodně, žádný komfort nečekejte",
      "Půllitry sice čistý, ač překvapivě kvůli specifickému mytí",
      "Fanděj Spartě teplouši (výrazná sparťanská výzdoba a fanoušci u stolu)"
    ],
    "atmosphere": "Rázovitá hospoda v turistické tepně, kontrast místních fandů a kolemjdoucích",
    "userReviewed": true,
    "venueType": "hospoda",
    "openingHours": "Po–Pá 12:00–23:00, So–Ne zavřeno"
  },
  {
    "id": "u-cerneho-vola",
    "name": "U Černého vola",
    "address": "Loretánské náměstí 107/1, 118 00 Praha 1 - Hradčany",
    "lat": 50.088148,
    "lng": 14.391847,
    "district": "Praha 1 - Hradčany",
    "rating": 8,
    "beerRating": "Plzeň & Kozel černý 8/10",
    "beerType": "Velkopopovický Kozel černý, Pilsner Urquell",
    "priceLevel": "Lidová na Hradčanech (Kozel 42–55 Kč, Plzeň ~65 Kč)",
    "tags": [
      "Hradčanský klenot",
      "Na stojáka",
      "Dobový pajzl",
      "Charitativní tradice"
    ],
    "quote": "Dobrá atmoška, dobový pajzl trochu. Pivo stojka, místní, Plzeň a parádní Kozel na Loretě.",
    "notes": [
      "Jedna z posledních autentických nezkažených hospod v celém hradním areálu",
      "Dobrá atmoška, takový příjemný dobový pajzl se zachovaným interiérem z 60. let",
      "Oblíbené pivo na stojáka u pultu u vchodu",
      "Místní štamgasti, řemeslníci i studenti z okolních kolejí",
      "Výtečný řezaný Kozel s Plzní nebo čistý černý Kozel do těžkého skla",
      "Krásná tradice: Hospodu provozuje sdružení na podporu sousední školy pro nevidomé a zrakově postižené na Hradčanech!"
    ],
    "atmosphere": "Tmavé dřevěné stoly, olovnatá skla, hradčanský klid a poctivý šenk",
    "userReviewed": true,
    "venueType": "hospoda",
    "openingHours": "Po–Ne 10:00–22:00 (pouze hotovost)"
  },
  {
    "id": "zaveseny-kafe",
    "name": "Zavěšený kafe",
    "venueType": "hospoda",
    "address": "Úvoz 169/6, 118 00 Praha 1 - Hradčany",
    "lat": 50.08848,
    "lng": 14.39607,
    "district": "Praha 1 - Hradčany",
    "rating": 7.5,
    "beerRating": "Moucha 12° (7/10), Černá Paka 13° (6.5/10)",
    "beerType": "Moucha 12° z Braníka, Černá Paka 13° z Nové Paky",
    "priceLevel": "Střední (cca 60–75 Kč)",
    "tags": [
      "Václav Havel",
      "Hipster / Hospůdka",
      "Výhled na Prahu",
      "Alternativní piva"
    ],
    "quote": "Restaurace – hipsterský, měl to rád Václav Havel. Pohodový, fotky všude. Moucha 12 letní svěží 7/10, Černá paka sladší 6.5/10.",
    "notes": [
      "Hospůdka a kavárna v prudkém kopci Úvozu těsně pod Strahovským klášterem",
      "Hipsterský nádech, velmi pohodové a útulné prostředí",
      "Měl to tady rád Václav Havel, jeho fotky a disidentská historie visí na zdech",
      "Moucha 12° – velmi letní, příjemná chmelová chuť, nehořký, trochu sladší, lehké pivo na dvanáctku (7/10)",
      "Černá Paka 13° – tmavé pivo, sladké ale dobré, ocas nic výrazného (6.5/10)",
      "Krásný výhled z oken na střechy Malé Strany a Petřínské sady"
    ],
    "atmosphere": "Literární, bohémská, klidná oáza při výšlapu na Hrad nebo ze Strahova",
    "userReviewed": true,
    "openingHours": "Po–Ne 11:00–00:00"
  },
  {
    "id": "dejvicka-nadrazka",
    "name": "Dejvická nádražka",
    "address": "Václavkova 169/1, 160 00 Praha 6 - Dejvice",
    "lat": 50.0972307,
    "lng": 14.4000517,
    "district": "Praha 6 - Dejvice",
    "rating": 8,
    "beerRating": "Staráč 38 Kč!, Plzeň 60,-",
    "beerType": "Staropramen 10° (38 Kč), Pilsner Urquell (60 Kč)",
    "priceLevel": "Ultra levná (Staráč 38–50 Kč, Plzeň ~60 Kč)",
    "tags": [
      "Nádražka",
      "Staráč 38,-",
      "Zahrádka u kolejí",
      "Chlastací hospoda"
    ],
    "quote": "Staráč extra levnej – 38 Kč, Plzeň 60,-. Dobrej výčepní, taková chlastací hospoda. Odpoledne pohodka, večer plno. Pivo hodně dobrýyyyy.",
    "notes": [
      "Kultovní nádražní hospoda na nejstarším pražském nádraží Praha-Dejvice",
      "V poznámkách máme Staropramen za 38 Kč a Plzeň za 60 Kč.",
      "Dobrej a vstřícný výčepní, poctivá nefalšovaná chlastací hospoda",
      "Odpoledne klídek a pohoda se sluníčkem, večer narváno studenty z ČVUT a místními",
      "Štamgasti spíše starší generace, ale večer se prolínají se studenty a hudebníky",
      "Pivo hodně dobrýyyyy a teče proudem",
      "Venkovní zahrádka přímo u nástupiště a projíždějících vlaků na Kladno"
    ],
    "atmosphere": "Kulturní střet generací, cinkot sklenic u kolejí, svoboda a nefalšovaná nádražní romantika",
    "userReviewed": true,
    "venueType": "nadrazka",
    "openingHours": "Po–Ne 09:00–00:00 (pouze hotovost)"
  },
  {
    "id": "mrtva-ryba",
    "name": "Mrtvá ryba",
    "venueType": "bar",
    "address": "Benátská 1965/4, 128 00 Praha 2 - Nové Město",
    "lat": 50.0724184,
    "lng": 14.4230724,
    "district": "Praha 2 - Nové Město",
    "rating": 7.75,
    "beerRating": "Různá piva přibližně 7,5–8/10",
    "beerType": "Různá piva, např. Kořen a Casablanca",
    "priceLevel": "Střední / studentská (cca 45–70 Kč dle piva)",
    "tags": [
      "Studentský klub",
      "Přírodovědecká fakulta",
      "Široký výběr piv",
      "Rušno"
    ],
    "quote": "Studentský klub přírodovědců – bývá tu plno a piva jsou zajímavá, i když kolem 70 Kč.",
    "notes": [
      "Studentský klub Přírodovědecké fakulty UK.",
      "Slivovice je dobrá, cola nic moc (ale kdo by ji pil).",
      "Bývá tu hodně lidí.",
      "Toalety jsou dobré (hodnotil Adam Hámor).",
      "Široký výběr piv, například Kořen a Casablanca; pivo stojí přibližně 70 Kč.",
      "Piva hodnotíme přibližně na 7,5–8/10; zajímavý výběr je ale velké plus."
    ],
    "atmosphere": "Živý studentský klub Přírodovědecké fakulty, často plný lidí.",
    "userReviewed": true,
    "openingHours": "Přes den a večer (dle provozu klubu)"
  },
  {
    "id": "tynska-literarni-kavarna",
    "name": "Týnská literární kavárna",
    "address": "Týnská 630/6, 110 00 Praha 1 - Staré Město",
    "lat": 50.0883709,
    "lng": 14.4234595,
    "district": "Praha 1 - Staré Město",
    "rating": 8,
    "beerRating": "Bernard – 8/10",
    "beerType": "Bernard 10° (55 Kč), Bernard 12° (65 Kč)",
    "priceLevel": "Běžná (Bernard 55–65 Kč)",
    "tags": [
      "Literární kavárna",
      "Vnitroblok",
      "Centrum",
      "Bernard"
    ],
    "quote": "Krásný vnitroblok v centru a pohodová atmosféra. I při plnějším provozu se dalo sednout.",
    "notes": [
      "V centru Prahy, s krásným vnitroblokem.",
      "I ve středu tu bylo hodně lidí, ale místo k sezení se našlo.",
      "Pohodová atmosféra; zavírá ve 23:00.",
      "Bernard 10° za 55 Kč a 12° za 65 Kč.",
      "Pivo mělo ke konci trochu zvláštní dozvuk, jinak ušlo."
    ],
    "atmosphere": "Pohodová literární kavárna s krásným vnitroblokem v centru.",
    "userReviewed": true,
    "venueType": "kavarna",
    "openingHours": "Po–Pá 13:00–23:00, So 15:00–23:00, Ne zavřeno"
  },
  {
    "id": "staroceska-krcma",
    "name": "Staročeská krčma",
    "address": "V. P. Čkalova 15, 160 00 Praha 6 - Dejvice",
    "lat": 50.0994817,
    "lng": 14.399931,
    "district": "Praha 6 - Dejvice",
    "rating": 8.7,
    "beerRating": "Plzeň a Kozel 11° – dobré",
    "beerType": "Plzeň, Velkopopovický Kozel 11°",
    "priceLevel": "Střední (Kozel 53 Kč, Plzeň 67 Kč)",
    "tags": [
      "Restaurace",
      "Na stojáka",
      "Otevřeno do 3:00",
      "Dejvice"
    ],
    "quote": "Spíš restaurace než hospoda, ale dá se i postát. Příjemný hospodský a otevřeno až do 3:00.",
    "notes": [
      "Kousek od Dejvické nádražky.",
      "Otevřeno až do 3:00.",
      "Spíš restaurace než hospoda, ale dá se i na stojáka.",
      "Hospodský byl v pohodě, uvnitř ale bylo dost světla.",
      "Plnička a Kozel byly dobré.",
      "Kozel 11° za 53 Kč, Plzeň za 67 Kč."
    ],
    "atmosphere": "Pozdní restaurace s možností postát u výčepu.",
    "userReviewed": true,
    "venueType": "hospoda",
    "openingHours": "Po–Ne 11:00–22:00"
  },
  {
    "id": "bar-legenda",
    "name": "Bar Legenda",
    "venueType": "bar",
    "address": "Legerova, 121 32 Praha 2",
    "lat": 50.0739007,
    "lng": 14.4301417,
    "district": "Praha 2 - Vyšehrad",
    "rating": 8,
    "beerRating": "Budvar 8/10",
    "beerType": "Budějovický Budvar",
    "priceLevel": "Vyšší (Budvar 68 Kč, speciály 75 Kč)",
    "tags": [
      "Velký prostor",
      "Studenti medicíny",
      "Hlučný",
      "Pařba"
    ],
    "quote": "Velké a hlučné místo, hodně mediků. Pívo je dražší, ale Budvar byl dobrý (8/10). Drinky ujdou a je tu prostor na paření.",
    "notes": [
      "Velké místo, hodně mediků",
      "Hlučno",
      "Pívo dražší, za to dobrý Budvar (8/10)",
      "Drinky ujdou, místo na paření"
    ],
    "atmosphere": "Velký a hlučný bar vhodný na paření.",
    "userReviewed": true,
    "openingHours": "Po–So 10:30–00:00 (bar do 03:00)"
  },
  {
    "id": "bar-waid",
    "name": "Bar Waid",
    "venueType": "bar",
    "address": "Lublaňská 57, 120 00 Praha 2",
    "lat": 50.0745523,
    "lng": 14.4310706,
    "district": "Praha 2 - Vyšehrad",
    "rating": 7,
    "beerRating": "Tankový Kácov 7/10 (55 Kč)",
    "beerType": "Tankový Kácov",
    "priceLevel": "Levná (Kácov 55 Kč, speciály 70–80 Kč)",
    "tags": [
      "Podzemní bar",
      "Tankový Kácov",
      "Levné pivo",
      "Menší setkání"
    ],
    "quote": "Podzemní, docela příjemné místo. Pivo docela ušlo: levný tankový Kácov za 55 Kč (7/10). Spíš na menší setkání, není moc místa.",
    "notes": [
      "Podzemní bar, docela příjemné místo",
      "Pivo docela ušlo",
      "Levný tankový Kácov za 55 Kč (7/10)",
      "Hodně spíš na menší setkání, není moc místa"
    ],
    "atmosphere": "Příjemný podzemní bar s menším prostorem na posezení.",
    "userReviewed": true,
    "openingHours": "Po–Čt, So 12:00–01:00, Pá 12:00–03:00, Ne 12:00–23:00"
  },
  {
    "id": "popocafepetl-michalska",
    "name": "Popocafepetl Michalská",
    "venueType": "bar",
    "website": "https://www.popocafepetl.cz/",
    "address": "Michalská 438/15, 110 00 Praha 1 - Staré Město",
    "lat": 50.0852819,
    "lng": 14.4198708,
    "district": "Praha 1 - Staré Město",
    "rating": 8,
    "beerRating": "Březňák 8/10 (~45 Kč)",
    "beerType": "Březňák (točené)",
    "priceLevel": "Příznivá (~40–50 Kč)",
    "tags": [
      "Studentská zašívárna",
      "Taneční bar",
      "Cizinci i Češi",
      "Březňák"
    ],
    "quote": "Studentská zašívárna par excellence, taneční bar. Hodně i cizinců, ale dost i Čechů. Docela ujde cenově – Březňák 8/10.",
    "notes": [
      "Studentská zašívárna par excellence",
      "Taneční bar",
      "Hodně i cizinců, ale dost i Čechů",
      "Docela ujde cenově – Březňák kolem 40–50 Kč (8/10)"
    ],
    "atmosphere": "Živý podzemní taneční bar a studentská zašívárna v centru Starého Města, mix cizinců a Čechů.",
    "userReviewed": true,
    "openingHours": "Út–So 17:00–04:00, Ne–Po 17:00–02:30"
  }
];

// Pěší trasy mezi podniky
var pubCrawlRoutes = [
  {
    "id": "route-staromestska",
    "title": "Staré Město",
    "description": "Tygra, Dvě kočky, Pinkasy a Kantýna.",
    "stops": [
      "u-zlateho-tygra",
      "u-dvou-kocek",
      "u-pinkasu",
      "kantyna"
    ],
    "badge": "4 zastávky"
  },
  {
    "id": "route-malostranska",
    "title": "Hradčany a Malá Strana",
    "description": "Od Černého vola přes Úvoz a Nerudovu ulici k Malostranskému náměstí.",
    "stops": [
      "u-cerneho-vola",
      "zaveseny-kafe",
      "u-hrocha",
      "u-glaubicu"
    ],
    "badge": "4 zastávky"
  },
  {
    "id": "route-alternativni",
    "title": "Karlín a centrum",
    "description": "Dva kohouti a Červený jelen.",
    "stops": [
      "dva-kohouti",
      "cerveny-jelen"
    ],
    "badge": "2 zastávky"
  },
  {
    "id": "route-pivni-poklady",
    "title": "Dejvice a Malá Strana",
    "description": "Dejvická nádražka, Černý vůl a U Glaubiců.",
    "stops": [
      "dejvicka-nadrazka",
      "u-cerneho-vola",
      "u-glaubicu"
    ],
    "badge": "3 zastávky"
  }
];

if (typeof window !== 'undefined') {
  window.initialPubs = initialPubs;
  window.pubCrawlRoutes = pubCrawlRoutes;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initialPubs, pubCrawlRoutes };
}
