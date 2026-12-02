/* Halden & Co. — listing and agent data.
   Photography: Unsplash (https://unsplash.com/license), served from images.unsplash.com. */
(function () {
  const IMG = {
    hero: "1600585154340-be6161a56a0c",
    dusk: "1505843513577-22bb7d21e455",
    pool: "1613553507747-5f8d62ad5904",
  };

  const img = (id, w = 1200, h) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=80`;

  const srcset = (id, ratio) =>
    [480, 800, 1200, 1800]
      .map((w) => `${img(id, w, ratio ? Math.round(w * ratio) : undefined)} ${w}w`)
      .join(", ");

  const agents = {
    hale: {
      id: "hale",
      name: "Julian Hale",
      role: "Founding Partner",
      region: "California",
      phone: "+1 (310) 555-0142",
      email: "julian@halden.example",
      photo: "1519085360753-af0119f7cbe7",
      sold: "$1.4B",
    },
    moreau: {
      id: "moreau",
      name: "Céline Moreau",
      role: "Partner, Coastal Estates",
      region: "Florida & Caribbean",
      phone: "+1 (305) 555-0187",
      email: "celine@halden.example",
      photo: "1573496359142-b8d87734a5a2",
      sold: "$920M",
    },
    lindqvist: {
      id: "lindqvist",
      name: "Marcus Lindqvist",
      role: "Director, Mountain & Ranch",
      region: "Colorado & Montana",
      phone: "+1 (970) 555-0119",
      email: "marcus@halden.example",
      photo: "1560250097-0b93528c311a",
      sold: "$610M",
    },
    ortega: {
      id: "ortega",
      name: "Isabel Ortega",
      role: "Director, New York",
      region: "Manhattan & The Hamptons",
      phone: "+1 (212) 555-0163",
      email: "isabel@halden.example",
      photo: "1580489944761-15a19d654956",
      sold: "$780M",
    },
  };

  const properties = [
    {
      id: "villa-serein",
      title: "Villa Serein",
      location: "Malibu, California",
      region: "California",
      type: "Villa",
      status: "For Sale",
      price: 18750000,
      beds: 6, baths: 8, area: 9840, lot: "1.2 acres", year: 2021,
      images: ["1600596542815-ffad4c1539a9", "1600607687939-ce8a6c25118c", "1600573472550-8090b5e0745e", "1600566752355-35792bedcfea"],
      summary: "A whitewashed oceanfront villa set above a private cove, with an infinity pool that dissolves into the Pacific.",
      description: [
        "Villa Serein was conceived as a single gesture toward the water. Floor-to-ceiling glass folds away along the entire western elevation, so the living spaces, terrace and infinity pool read as one continuous plane facing the horizon.",
        "Inside, the palette is quiet and tactile: limestone floors, white oak joinery and hand-troweled plaster. The primary suite occupies its own wing with a sunrise terrace, two dressing rooms and a spa bath carved from a single block of travertine.",
      ],
      features: ["Infinity-edge saltwater pool", "Private beach access", "Wine room for 1,200 bottles", "Screening room", "Wellness suite with sauna", "Four-car gallery garage"],
      agent: "hale",
      featured: true,
    },
    {
      id: "the-glasshouse",
      title: "The Glasshouse",
      location: "Bel Air, California",
      region: "California",
      type: "Residence",
      status: "New",
      price: 24500000,
      beds: 7, baths: 9, area: 12300, lot: "1.8 acres", year: 2023,
      images: ["1613490493576-7fde63acd811", "1618221195710-dd6b41faaea6", "1507089947368-19c1da9775ae", "1616594039964-ae9021a400a0"],
      summary: "A cantilevered glass residence above the canyon, with city-to-ocean views from every principal room.",
      description: [
        "Suspended over a landscaped canyon, The Glasshouse layers three floating volumes of glass and travertine around a central courtyard pool. The result is a home that feels private at its core and limitless at its edges.",
        "An entertaining level opens to a 70-foot pool deck; below, a lower gallery holds a gym, spa and a guest apartment with its own entrance.",
      ],
      features: ["70-foot pool and spa", "Chef's and catering kitchens", "Gym and spa level", "Guest apartment", "Smart home and security", "Motor court for 10 cars"],
      agent: "hale",
      featured: true,
    },
    {
      id: "maison-clair",
      title: "Maison Clair",
      location: "Montecito, California",
      region: "California",
      type: "Estate",
      status: "For Sale",
      price: 31000000,
      beds: 8, baths: 11, area: 15600, lot: "4.6 acres", year: 2019,
      images: ["1505843513577-22bb7d21e455", "1617806118233-18e1de247200", "1600210492486-724fe5c67fb0", "1600607687644-c7171b42498f"],
      summary: "A French-inspired estate amid mature oaks and formal gardens, minutes from the Montecito village.",
      description: [
        "Approached through an allée of olive trees, Maison Clair pairs classical proportion with a relaxed, sunlit interior. Every reception room opens onto terraces that step down to lawns, a rose garden and a reflecting pool.",
        "The grounds include a guest cottage, a tennis court and a working citrus orchard, all within a gated 4.6 acres.",
      ],
      features: ["Gated 4.6-acre grounds", "Guest cottage", "Tennis court", "Citrus orchard", "Formal and rose gardens", "Library with mezzanine"],
      agent: "hale",
      featured: true,
    },
    {
      id: "casa-linea",
      title: "Casa Linea",
      location: "Miami Beach, Florida",
      region: "Florida",
      type: "Villa",
      status: "For Sale",
      price: 12900000,
      beds: 5, baths: 6, area: 7200, lot: "0.5 acres", year: 2022,
      images: ["1580587771525-78b9dba3b914", "1493809842364-78817add7ffb", "1600585152220-90363fe7e115", "1600566753086-00f18fb6b3ea"],
      summary: "A crisp modernist villa on the bay, with a 75-foot dock and sunset views across Biscayne.",
      description: [
        "Casa Linea is defined by long horizontal lines: deep roof planes shade the glass, and a pool runs the length of the garden to the water's edge.",
        "A double-height living room connects to an open kitchen and covered loggia, made for long evenings by the bay.",
      ],
      features: ["75-foot private dock", "Bayfront pool", "Summer kitchen", "Rooftop terrace", "Impact glass throughout", "Elevator"],
      agent: "moreau",
      featured: false,
    },
    {
      id: "ridge-pavilion",
      title: "Ridge Pavilion",
      location: "Aspen, Colorado",
      region: "Colorado",
      type: "Residence",
      status: "Off-Market",
      price: 16400000,
      beds: 5, baths: 7, area: 8100, lot: "2.1 acres", year: 2020,
      images: ["1600566753376-12c8ab7fb75b", "1600121848594-d8644e57abab", "1613545325278-f24b0cae1224", "1600585154526-990dced4db0d"],
      summary: "A ski-in mountain pavilion of stone, steel and cedar, framed toward the Maroon Bells.",
      description: [
        "Ridge Pavilion sits lightly on its ridge, with stone walls anchoring the home into the slope and a glazed great room cantilevered toward the peaks.",
        "Radiant-heated floors, a boot room with direct trail access and a heated outdoor pool make this as practical in January as it is beautiful in July.",
      ],
      features: ["Ski-in / ski-out access", "Heated pool and spa", "Boot and gear room", "Radiant heating", "Fire terrace", "Bunk room"],
      agent: "lindqvist",
      featured: true,
    },
    {
      id: "lumiere-house",
      title: "Lumière House",
      location: "Palm Beach, Florida",
      region: "Florida",
      type: "Estate",
      status: "For Sale",
      price: 21750000,
      beds: 6, baths: 8, area: 10450, lot: "1.1 acres", year: 2018,
      images: ["1613553507747-5f8d62ad5904", "1600607688969-a5bfcd646154", "1616594039964-ae9021a400a0", "1600607687939-ce8a6c25118c"],
      summary: "An intimate courtyard estate where the pool, loggias and living rooms glow at dusk.",
      description: [
        "Lumière House turns inward around a lantern-lit courtyard pool, creating a private world just steps from the ocean.",
        "Pale stone, bronze detailing and soft indirect lighting give the home its name: it is at its most beautiful as the sun goes down.",
      ],
      features: ["Courtyard pool", "Covered loggias", "Two primary suites", "Staff quarters", "Wine cellar", "Steps to the beach"],
      agent: "moreau",
      featured: true,
    },
    {
      id: "cove-house",
      title: "Cove House",
      location: "The Hamptons, New York",
      region: "New York",
      type: "Beach House",
      status: "New",
      price: 14250000,
      beds: 5, baths: 6, area: 6900, lot: "1.5 acres", year: 2024,
      images: ["1602343168117-bb8ffe3e2e9f", "1522708323590-d24dbb6b0267", "1617806118233-18e1de247200", "1600566752355-35792bedcfea"],
      summary: "A new-build beach house of glass and white cedar, with a 60-foot pool and dune-top views.",
      description: [
        "Completed this year, Cove House reimagines the classic Hamptons summer home with a lighter, more open plan and walls of glass toward the dunes.",
        "A pool pavilion, outdoor kitchen and sunken fire pit extend the living space well into autumn.",
      ],
      features: ["60-foot heated pool", "Pool pavilion", "Sunken fire pit", "Outdoor kitchen", "Home office", "Two-car garage"],
      agent: "ortega",
      featured: false,
    },
    {
      id: "azure-key",
      title: "Azure Key",
      location: "Turks & Caicos",
      region: "Caribbean",
      type: "Beach House",
      status: "For Sale",
      price: 9800000,
      beds: 4, baths: 5, area: 5400, lot: "0.9 acres", year: 2017,
      images: ["1499793983690-e29da59ef1c2", "1502672260266-1c1ef2d93688", "1600607687644-c7171b42498f", "1507089947368-19c1da9775ae"],
      summary: "A thatched beach retreat directly on powder sand and turquoise water.",
      description: [
        "Azure Key is pure island living: shaded verandas, cooling breezes and a lagoon at the end of the garden path.",
        "Offered fully furnished, with a strong vacation rental history and on-island management available.",
      ],
      features: ["Direct beach frontage", "Fully furnished", "Rental history", "Outdoor showers", "Kayaks and paddleboards", "Managed service available"],
      agent: "moreau",
      featured: false,
    },
    {
      id: "meridian-penthouse",
      title: "The Meridian Penthouse",
      location: "Manhattan, New York",
      region: "New York",
      type: "Penthouse",
      status: "Off-Market",
      price: 27900000,
      beds: 4, baths: 5, area: 6200, lot: "Full floor", year: 2022,
      images: ["1477959858617-67f85cf4f1df", "1600573472550-8090b5e0745e", "1618221195710-dd6b41faaea6", "1616594039964-ae9021a400a0"],
      summary: "A full-floor penthouse 900 feet above Manhattan, with 360-degree views from Central Park to the harbor.",
      description: [
        "Occupying the entire 72nd floor, The Meridian Penthouse is wrapped in glass on all four sides, so the city becomes a living artwork that changes by the hour.",
        "Private elevator landing, a 40-foot great room and a wraparound terrace make this one of the most significant residences in the city.",
      ],
      features: ["Full-floor residence", "Private elevator landing", "Wraparound terrace", "24-hour concierge", "Building spa and pool", "Two private storage rooms"],
      agent: "ortega",
      featured: false,
    },
  ];

  /* ---------- Romanian content layer ---------- */
  const RO = {
    "villa-serein": {
      summary: "O vilă albă pe malul oceanului, deasupra unui golf privat, cu o piscină infinită care se contopește cu Pacificul.",
      description: [
        "Villa Serein a fost concepută ca un singur gest către apă. Pereții de sticlă de la podea la tavan se pliază de-a lungul întregii fațade de vest, astfel încât spațiile de zi, terasa și piscina infinită devin un singur plan continuu, orientat spre orizont.",
        "În interior, paleta este discretă și tactilă: pardoseli din calcar, tâmplărie din stejar alb și tencuieli aplicate manual. Dormitorul principal ocupă o aripă proprie, cu terasă spre răsărit, două dressinguri și o baie spa sculptată dintr-un singur bloc de travertin.",
      ],
      features: ["Piscină infinită cu apă sărată", "Acces privat la plajă", "Cramă pentru 1.200 de sticle", "Sală de proiecție", "Zonă wellness cu saună", "Garaj-galerie pentru patru mașini"],
    },
    "the-glasshouse": {
      summary: "O reședință din sticlă, în consolă deasupra canionului, cu priveliști de la oraș până la ocean din fiecare încăpere principală.",
      description: [
        "Suspendată deasupra unui canion amenajat peisagistic, The Glasshouse suprapune trei volume plutitoare din sticlă și travertin în jurul unei piscine centrale. Rezultatul este o casă intimă în miezul ei și fără limite la margini.",
        "Nivelul de recepție se deschide spre o terasă cu piscină de 21 de metri; dedesubt, o galerie inferioară găzduiește o sală de fitness, un spa și un apartament pentru oaspeți, cu intrare separată.",
      ],
      features: ["Piscină de 21 m și spa", "Bucătărie de chef și bucătărie de catering", "Nivel dedicat fitness și spa", "Apartament pentru oaspeți", "Smart home și securitate", "Curte de acces pentru 10 mașini"],
    },
    "maison-clair": {
      summary: "Un domeniu de inspirație franceză, între stejari seculari și grădini formale, la câteva minute de centrul localității Montecito.",
      description: [
        "Accesibilă printr-o alee de măslini, Maison Clair îmbină proporțiile clasice cu un interior relaxat, scăldat în lumină. Fiecare salon se deschide spre terase care coboară în trepte spre peluze, o grădină de trandafiri și un bazin-oglindă.",
        "Proprietatea include o casă pentru oaspeți, un teren de tenis și o livadă de citrice, toate pe un teren împrejmuit de 1,9 hectare.",
      ],
      features: ["Teren împrejmuit de 1,9 ha", "Casă pentru oaspeți", "Teren de tenis", "Livadă de citrice", "Grădini formale și de trandafiri", "Bibliotecă cu mezanin"],
    },
    "casa-linea": {
      summary: "O vilă modernistă, cu linii pure, pe malul golfului, cu ponton de 23 de metri și apusuri spectaculoase peste Biscayne.",
      description: [
        "Casa Linea este definită de linii orizontale lungi: planuri adânci ale acoperișului umbresc vitrajele, iar o piscină se întinde pe toată lungimea grădinii, până la malul apei.",
        "Un living cu dublă înălțime se leagă de bucătăria deschisă și de o logie acoperită, gândite pentru serile lungi de pe malul golfului.",
      ],
      features: ["Ponton privat de 23 m", "Piscină la malul golfului", "Bucătărie de vară", "Terasă pe acoperiș", "Vitraje rezistente la impact", "Lift"],
    },
    "ridge-pavilion": {
      summary: "Un pavilion montan cu acces direct la pârtie, din piatră, oțel și cedru, orientat spre Maroon Bells.",
      description: [
        "Ridge Pavilion se așază ușor pe creastă: zidurile din piatră ancorează casa în pantă, iar sala mare, vitrată, se avântă în consolă spre culmi.",
        "Pardoselile încălzite, o cameră pentru echipament cu acces direct la trasee și o piscină exterioară încălzită o fac la fel de practică în ianuarie pe cât de frumoasă este în iulie.",
      ],
      features: ["Acces direct la pârtie", "Piscină încălzită și spa", "Cameră pentru echipament de schi", "Încălzire prin pardoseală", "Terasă cu foc deschis", "Dormitor cu paturi suprapuse"],
    },
    "lumiere-house": {
      summary: "Un domeniu intim, organizat în jurul unei curți, unde piscina, logiile și saloanele strălucesc la apus.",
      description: [
        "Lumière House se întoarce spre interior, în jurul unei piscine luminate de felinare, creând o lume privată la doar câțiva pași de ocean.",
        "Piatra deschisă la culoare, detaliile din bronz și iluminatul indirect, delicat, îi dau numele: casa este cea mai frumoasă în clipa în care soarele apune.",
      ],
      features: ["Piscină în curte interioară", "Logii acoperite", "Două dormitoare principale", "Locuințe pentru personal", "Cramă", "La câțiva pași de plajă"],
    },
    "cove-house": {
      summary: "O casă de plajă nou construită, din sticlă și cedru alb, cu piscină de 18 metri și priveliște de pe dune.",
      description: [
        "Finalizată în acest an, Cove House reinterpretează clasica reședință de vară din Hamptons printr-un plan mai aerisit și pereți de sticlă orientați spre dune.",
        "Un pavilion lângă piscină, o bucătărie exterioară și o vatră de foc îngropată prelungesc spațiul de locuit până târziu în toamnă.",
      ],
      features: ["Piscină încălzită de 18 m", "Pavilion lângă piscină", "Vatră de foc îngropată", "Bucătărie exterioară", "Birou", "Garaj pentru două mașini"],
    },
    "azure-key": {
      location: "Turks și Caicos",
      summary: "Un refugiu pe plajă, cu acoperiș din stuf, direct pe nisip fin și ape turcoaz.",
      description: [
        "Azure Key înseamnă viață pe insulă în forma ei cea mai pură: verande umbrite, briză răcoroasă și o lagună la capătul aleii din grădină.",
        "Oferită complet mobilată, cu un istoric solid de închiriere în regim de vacanță și servicii de administrare disponibile pe insulă.",
      ],
      features: ["Acces direct la plajă", "Complet mobilată", "Istoric de închiriere", "Dușuri exterioare", "Caiace și plăci SUP", "Servicii de administrare"],
    },
    "meridian-penthouse": {
      summary: "Un penthouse care ocupă un etaj întreg, la 275 de metri deasupra Manhattanului, cu priveliști de 360 de grade, din Central Park până în port.",
      description: [
        "Ocupând întregul etaj 72, The Meridian Penthouse este îmbrăcat în sticlă pe toate cele patru laturi, astfel încât orașul devine o operă de artă vie, care se schimbă de la o oră la alta.",
        "Un palier privat al liftului, o sală mare de 12 metri și o terasă care înconjoară apartamentul îl fac una dintre cele mai importante reședințe din oraș.",
      ],
      features: ["Reședință pe un etaj întreg", "Palier privat al liftului", "Terasă perimetrală", "Concierge non-stop", "Spa și piscină în clădire", "Două spații private de depozitare"],
    },
  };

  const AGENTS_RO = {
    hale: { role: "Partener fondator", region: "California" },
    moreau: { role: "Partener, proprietăți de coastă", region: "Florida și Caraibe" },
    lindqvist: { role: "Director, proprietăți montane", region: "Colorado și Montana" },
    ortega: { role: "Director, New York", region: "Manhattan și The Hamptons" },
  };
  const SOLD = { hale: 1.4e9, moreau: 9.2e8, lindqvist: 6.1e8, ortega: 7.8e8 };

  properties.forEach((p) => {
    p.lotAcres = parseFloat(p.lot) || null; // null = "Full floor"
    p.ro = RO[p.id] || {};
  });
  Object.values(agents).forEach((a) => {
    a.ro = AGENTS_RO[a.id];
    a.soldValue = SOLD[a.id];
  });

  /* Localised field accessor: tr(item, "summary") */
  const tr = (item, field) => {
    const lang = window.I18N ? window.I18N.lang : "en";
    return (lang === "ro" && item.ro && item.ro[field]) || item[field];
  };

  window.HALDEN = { IMG, img, srcset, agents, properties, tr };
})();
