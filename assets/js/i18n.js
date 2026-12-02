/* Halden & Co. — bilingual engine (EN / RO)
   - Static markup carries data-i18n="key" (innerHTML) and data-i18n-attr="attr:key; attr:key".
   - English for static markup is read from the HTML itself; Romanian lives in DICT.ro.
   - Strings rendered by JavaScript are defined in both languages below.
   - The choice is stored in localStorage and applied instantly, without a reload. */
(function () {
  "use strict";
  const STORE = "halden:lang";
  const SUPPORTED = ["en", "ro"];

  const roPlural = (n, one, many) =>
    n === 1 ? one : n === 0 || (n % 100 >= 1 && n % 100 <= 19) ? many : `de ${many}`;

  const DICT = {
    /* ---------------- English (JS-rendered strings) ---------------- */
    en: {
      "brand.tag": "Private Real Estate",
      "brand.home": "Halden & Co. — home",
      "nav.primary": "Primary",
      "nav.home": "Home",
      "nav.properties": "Properties",
      "nav.philosophy": "Philosophy",
      "nav.advisors": "Advisors",
      "nav.contact": "Contact",
      "nav.saved": "Saved properties",
      "nav.cta": "Private Consultation",
      "nav.open": "Open menu",
      "nav.close": "Close menu",
      "lang.label": "Language",

      "footer.about": "Representing exceptional homes and the people who live in them since 2004. Discreet advice, international reach.",
      "footer.emailLabel": "Email address",
      "footer.emailPh": "Email for private listings",
      "footer.subscribe": "Subscribe",
      "footer.explore": "Explore",
      "footer.all": "All properties",
      "footer.estates": "Estates",
      "footer.penthouses": "Penthouses",
      "footer.beach": "Beach houses",
      "footer.saved": "Saved",
      "footer.offices": "Offices",
      "footer.contact": "Contact",
      "footer.rights": "© {year} Halden & Co. All rights reserved.",
      "footer.concept": "A portfolio concept · Photography via Unsplash",
      "footer.credit": 'Designed &amp; Developed by <span class="credit__studio">Aurora Studio</span>',
      "footer.creditLabel": "Website credit",

      "newsletter.invalid": "Please enter a valid email address, for example name@domain.com.",
      "newsletter.ok": "Thank you. You're on the private list.",

      "toast.saved": "{title} saved",
      "toast.removed": "{title} removed from saved",
      "toast.link": "Link copied to clipboard",
      "toast.lang": "English",
      "fav.save": "Save {title}",
      "fav.remove": "Remove {title} from saved",

      "status.For Sale": "For Sale",
      "status.New": "New",
      "status.Off-Market": "Off-Market",
      "type.Villa": "Villa",
      "type.Residence": "Residence",
      "type.Estate": "Estate",
      "type.Beach House": "Beach House",
      "type.Penthouse": "Penthouse",
      "region.California": "California",
      "region.Florida": "Florida",
      "region.New York": "New York",
      "region.Colorado": "Colorado",
      "region.Caribbean": "Caribbean",

      "card.beds": ({ n }) => `${n} ${n === 1 ? "Bed" : "Beds"}`,
      "card.baths": ({ n }) => `${n} ${n === 1 ? "Bath" : "Baths"}`,
      "card.open": "View {title}",
      "count.collection": ({ n }) => `${n} ${n === 1 ? "Residence" : "Residences"}`,
      "count.results": ({ n, saved }) =>
        `<em>${n}</em> ${n === 1 ? "residence" : "residences"} ${saved ? "saved" : "available"}`,
      "count.portfolio": ({ n, d }) => `${String(n).padStart(2, "0")} Residences · ${String(d).padStart(2, "0")} Destinations`,
      "empty.saved": "You haven't saved any residences yet. Tap the heart on a property to keep it here.",
      "empty.none": "No residences match these criteria. Try widening your search.",

      "agent.sold": "{v} sold",
      "agent.portrait": "Portrait of {name}",
      "agent.call": "Call {name}",
      "agent.email": "Email {name}",

      "prop.docTitle": "{title}, {location} — Halden & Co.",
      "prop.openPhoto": "Open photo {i} of {n}",
      "prop.viewAll": "View all {n} photos",
      "prop.altExterior": "{title} — exterior",
      "prop.altInterior": "{title} — interior view {i}",
      "prop.altPhoto": "{title} — photo {i}",
      "prop.showPhoto": "Show photo {i}",
      "prop.bedrooms": "Bedrooms",
      "prop.bathrooms": "Bathrooms",
      "prop.interior": "Interior",
      "prop.grounds": "Grounds",
      "prop.completed": "Completed",
      "prop.fullFloor": "Full floor",
      "prop.acres": "{v} acres",
      "prop.years": ({ n }) => `${n} years`,
      "prop.perMonth": "{v} / mo",
      "prop.success": "{agent} will contact you shortly to confirm your private viewing.",

      "form.sending": "Sending…",
    },

    /* ---------------- Romanian (JS strings + all static markup) ---------------- */
    ro: {
      "brand.tag": "Imobiliare private",
      "brand.home": "Halden & Co. — pagina principală",
      "nav.primary": "Navigație principală",
      "nav.home": "Acasă",
      "nav.properties": "Proprietăți",
      "nav.philosophy": "Filozofie",
      "nav.advisors": "Consultanți",
      "nav.contact": "Contact",
      "nav.saved": "Proprietăți salvate",
      "nav.cta": "Consultanță privată",
      "nav.open": "Deschideți meniul",
      "nav.close": "Închideți meniul",
      "lang.label": "Limbă",

      "footer.about": "Reprezentăm locuințe excepționale și oamenii care le dau viață din 2004. Consultanță discretă, anvergură internațională.",
      "footer.emailLabel": "Adresă de email",
      "footer.emailPh": "Emailul dvs. pentru oferte private",
      "footer.subscribe": "Abonare",
      "footer.explore": "Explorați",
      "footer.all": "Toate proprietățile",
      "footer.estates": "Domenii",
      "footer.penthouses": "Penthouse-uri",
      "footer.beach": "Case pe plajă",
      "footer.saved": "Salvate",
      "footer.offices": "Birouri",
      "footer.contact": "Contact",
      "footer.rights": "© {year} Halden & Co. Toate drepturile rezervate.",
      "footer.concept": "Concept de portofoliu · Fotografii Unsplash",
      "footer.credit": 'Design și dezvoltare: <span class="credit__studio">Aurora Studio</span>',
      "footer.creditLabel": "Realizarea site-ului",

      "newsletter.invalid": "Vă rugăm să introduceți o adresă de email validă, de exemplu nume@domeniu.ro.",
      "newsletter.ok": "Vă mulțumim. Adresa dumneavoastră a fost adăugată pe lista privată.",

      "toast.saved": "Proprietatea {title} a fost salvată",
      "toast.removed": "Proprietatea {title} a fost eliminată din selecție",
      "toast.link": "Linkul a fost copiat",
      "toast.lang": "Română",
      "fav.save": "Salvați {title}",
      "fav.remove": "Eliminați {title} din selecție",

      "status.For Sale": "De vânzare",
      "status.New": "Nou",
      "status.Off-Market": "Ofertă privată",
      "type.Villa": "Vilă",
      "type.Residence": "Reședință",
      "type.Estate": "Domeniu",
      "type.Beach House": "Casă pe plajă",
      "type.Penthouse": "Penthouse",
      "region.California": "California",
      "region.Florida": "Florida",
      "region.New York": "New York",
      "region.Colorado": "Colorado",
      "region.Caribbean": "Caraibe",

      "card.beds": ({ n }) => `${n} ${n === 1 ? "dormitor" : roPlural(n, "dormitor", "dormitoare")}`,
      "card.baths": ({ n }) => `${n} ${roPlural(n, "baie", "băi")}`,
      "card.open": "Vedeți {title}",
      "count.collection": ({ n }) => `${n} ${roPlural(n, "reședință", "reședințe")}`,
      "count.results": ({ n, saved }) =>
        `<em>${n}</em> ${roPlural(n, "reședință", "reședințe")} ${
          saved ? (n === 1 ? "salvată" : "salvate") : n === 1 ? "disponibilă" : "disponibile"
        }`,
      "count.portfolio": ({ n, d }) => `${String(n).padStart(2, "0")} reședințe · ${String(d).padStart(2, "0")} destinații`,
      "empty.saved": "Nu ați salvat încă nicio reședință. Atingeți inima de pe o proprietate pentru a o păstra aici.",
      "empty.none": "Nicio reședință nu corespunde acestor criterii. Încercați să lărgiți căutarea.",

      "agent.sold": "{v} în vânzări",
      "agent.portrait": "Portret — {name}",
      "agent.call": "Sunați: {name}",
      "agent.email": "Trimiteți un email: {name}",

      "prop.docTitle": "{title}, {location} — Halden & Co.",
      "prop.openPhoto": "Deschideți fotografia {i} din {n}",
      "prop.viewAll": "Toate cele {n} fotografii",
      "prop.altExterior": "{title} — exterior",
      "prop.altInterior": "{title} — interior, imaginea {i}",
      "prop.altPhoto": "{title} — fotografia {i}",
      "prop.showPhoto": "Afișați fotografia {i}",
      "prop.bedrooms": "Dormitoare",
      "prop.bathrooms": "Băi",
      "prop.interior": "Suprafață utilă",
      "prop.grounds": "Teren",
      "prop.completed": "An finalizare",
      "prop.fullFloor": "Etaj întreg",
      "prop.acres": "{v} ha",
      "prop.years": ({ n }) => `${n} ${roPlural(n, "an", "ani")}`,
      "prop.perMonth": "{v} / lună",
      "prop.success": "{agent} vă va contacta în curând pentru a confirma vizionarea privată.",

      "form.sending": "Se trimite…",

      /* ----- Shared static markup ----- */
      "skip": "Salt la conținut",
      "crumb.aria": "Fir de navigare",
      "crumb.home": "Acasă",
      "crumb.residences": "Reședințe",
      "crumb.contact": "Contact",
      "opt.anywhere": "Oriunde",
      "opt.allTypes": "Toate tipurile",
      "opt.anyPrice": "Orice preț",
      "opt.upTo15": "Până la 15 mil. $",
      "opt.15to25": "15–25 mil. $",
      "opt.over25": "Peste 25 mil. $",
      "form.name": "Nume complet",
      "form.nameErr": "Vă rugăm să ne spuneți numele dumneavoastră.",
      "form.email": "Email",
      "form.emailErr": "Vă rugăm să introduceți o adresă de email validă, de exemplu nume@domeniu.ro.",
      "form.phoneOpt": 'Telefon <span class="muted">(opțional)</span>',
      "form.phoneErr": "Vă rugăm să verificați numărul de telefon (minimum 7 cifre).",
      "form.thanks": "Vă mulțumim.",
      "form.demo": "Site demonstrativ — niciun mesaj nu a fost trimis.",
      "loc.turks": "Turks și Caicos",

      /* ----- Home ----- */
      "meta.home.title": "Halden &amp; Co. — Imobiliare private",
      "meta.home.desc": "Halden & Co. reprezintă reședințe excepționale în California, Florida, New York, Colorado și Caraibe. Consultanță discretă, anvergură internațională.",
      "home.heroAlt": "Reședință contemporană luminată la amurg, încadrată de copaci și de o peluză îngrijită",
      "home.eyebrow": "Imobiliare private · Din 2004",
      "home.h1a": "Locuințe",
      "home.h1b": "excepționale,",
      "home.h1c": '<em class="display-italic">cu discreție.</em>',
      "home.sub": "De la vile pe malul oceanului în Malibu la penthouse-uri care ocupă un etaj întreg deasupra Manhattanului, consiliem un cerc restrâns de clienți în alegerea casei care le definește viața.",
      "search.aria": "Găsiți o reședință",
      "search.location": "Locație",
      "search.residence": "Tip",
      "search.price": "Preț",
      "search.btn": "Căutare",
      "home.featuredMeta": "Recomandat · <strong>The Glasshouse</strong>, Bel Air",
      "home.scroll": "Derulați pentru a descoperi",
      "home.marquee": "Piețele noastre",
      "home.introEyebrow": "Casa Halden",
      "home.intro": "De două decenii reprezentăm locuințe <em>rar văzute</em> și <em>niciodată repetate</em>. Munca noastră este discretă, precisă și profund personală, pentru că locuința potrivită nu este niciodată doar o tranzacție.",
      "home.stat1v": '<span data-count="4.2">4,2</span><sup>mld. $</sup>',
      "home.stat1": "Vânzări rezidențiale",
      "home.stat2v": '<span data-count="20">20</span><sup>de ani</sup>',
      "home.stat2": "În slujba locuințelor excepționale",
      "home.stat3": "Țări din care provin cumpărătorii noștri",
      "home.stat4": "Din vânzări, încheiate în regim privat",
      "home.featEyebrow": "Reședințe recomandate",
      "home.featTitle": 'O colecție <em class="display-italic">atent selectată</em>',
      "home.featLead": "Fiecare casă pe care o reprezentăm este aleasă pentru arhitectura, amplasamentul și stilul de viață pe care îl face posibil.",
      "home.viewAll": "Toate reședințele",
      "home.philAlt": "Domeniu clasic cu ferestre luminate la amurg",
      "home.captionPrice": "31.000.000 $",
      "home.philEyebrow": "Filozofia noastră",
      "home.philTitle": 'Mai puține case.<br /><em class="display-italic">Mult mai multă grijă.</em>',
      "home.philLead": "Limităm numărul de reședințe pe care le reprezentăm în fiecare an, astfel încât fiecare client să beneficieze de atenția deplină a unui partener, de la prima discuție până la semnătura finală.",
      "home.p1t": "Discreție, ca standard",
      "home.p1": "Prezentări în regim privat, vizionări exclusive și acorduri de confidențialitate. Multe dintre tranzacțiile noastre nu sunt listate niciodată public.",
      "home.p2t": "Prezentare editorială",
      "home.p2": "Fotografie de arhitectură, film și monografii tipărite care prezintă fiecare casă drept opera unică pe care o reprezintă.",
      "home.p3t": "O rețea privată globală",
      "home.p3": "Relații cu family offices, consultanți și cumpărători din 38 de țări, cultivate de-a lungul a douăzeci de ani.",
      "home.destEyebrow": "Destinații",
      "home.destTitle": 'Unde <em class="display-italic">activăm</em>',
      "home.destLead": "Parteneri locali pe fiecare piață, lucrând ca o singură firmă.",
      "home.explore": "Descoperiți",
      "home.sellEyebrow": "Vânzarea cu Halden",
      "home.sellTitle": 'Fiecare casă are o poveste. Noi o spunem <em class="display-italic">impecabil.</em>',
      "home.sellAlt": "Piscină în curte interioară și logie luminată de felinare, la amurg",
      "home.mktTitle": 'Marketing,<br /><em class="display-italic">creat cu intenție.</em>',
      "home.mkt": "Film, fotografie, materiale tipărite și evenimente private, gândite pentru acel cumpărător pe care casa dumneavoastră îl așteaptă.",
      "home.requestVal": "Solicitați o evaluare",
      "home.testimonials": "Mărturii ale clienților",
      "home.q1": "Julian ne-a găsit o casă care nu a fost niciodată pe piață, apoi a negociat-o cu un calm pe care nu-l vom uita. Halden ni s-a părut mai puțin o agenție și mai mult o familie.",
      "home.q1c": "Client privat · Malibu",
      "home.q2": "Ne-au vândut proprietatea din Palm Beach în unsprezece zile, complet în regim privat, peste prețul cerut. Doar prezentarea ar fi meritat expusă într-o galerie.",
      "home.q2c": "Vânzători · Palm Beach",
      "home.q3": "Să cumpărăm de peste ocean părea imposibil până am cunoscut-o pe Isabel. Fiecare vizionare, fiecare document, fiecare detaliu era rezolvat înainte să apucăm să întrebăm.",
      "home.q3c": "Cumpărători internaționali · Manhattan",
      "home.qGroup": "Alegeți mărturia",
      "home.qDot1": "Mărturia 1",
      "home.qDot2": "Mărturia 2",
      "home.qDot3": "Mărturia 3",
      "home.advEyebrow": "Consultanții noștri",
      "home.advTitle": 'Oamenii din spatele<br /><em class="display-italic">fiecărei prezentări</em>',
      "home.advLead": "Parteneri, niciodată juniori. Consultantul dumneavoastră vă însoțește de la prima vizionare privată până în ziua în care primiți cheile.",
      "home.ctaEyebrow": "Evaluare confidențială",
      "home.ctaTitle": 'Vă gândiți să vindeți? <em class="display-italic">Totul începe cu o discuție.</em>',
      "home.ctaLead": "Un partener va pregăti o evaluare confidențială a locuinței dumneavoastră, cu o imagine clară asupra cumpărătorilor de astăzi și o strategie onestă, fie că vindeți în acest sezon, fie peste cinci ani.",
      "val.address": "Adresa proprietății",
      "val.addressErr": "Vă rugăm să introduceți adresa proprietății.",
      "val.timeline": "Orizont de timp",
      "val.t1": "Analizez opțiunile",
      "val.t2": "În următoarele 6 luni",
      "val.t3": "6–12 luni",
      "val.t4": "Peste un an",
      "val.submit": "Solicit evaluarea",
      "val.note": "Strict confidențial. Nu vă transmitem niciodată datele.",
      "val.success": "Un partener vă va contacta în cel mult o zi lucrătoare pentru a programa evaluarea.",

      /* ----- Listings ----- */
      "meta.list.title": "Reședințe de vânzare — Halden &amp; Co.",
      "meta.list.desc": "Descoperiți domenii, vile, penthouse-uri și case pe plajă excepționale, reprezentate de Halden & Co.",
      "list.title": 'Reședințe <em class="display-italic">de vânzare</em>',
      "list.lead": "Un portofoliu atent selectat de domenii, vile, penthouse-uri și case pe plajă, unele oferite în regim privat și prezentate doar cu programare.",
      "list.results": "Rezultatele căutării",
      "list.filters": "Filtrați reședințele",
      "list.search": "Căutare",
      "list.searchPh": "Nume, oraș sau facilitate",
      "list.location": "Locație",
      "list.type": "Tip",
      "list.price": "Preț",
      "list.beds": "Dormitoare",
      "list.any": "Oricâte",
      "list.reset": "Resetare",
      "list.savedOnly": "Doar salvate",
      "list.sortBy": "Sortare",
      "list.sortFeatured": "Recomandate",
      "list.sortDesc": "Preț descrescător",
      "list.sortAsc": "Preț crescător",
      "list.sortSize": "Cele mai mari întâi",
      "list.sortNew": "Cele mai noi construcții",
      "list.matching": "Reședințe găsite",
      "list.emptyTitle": 'Nimic <em class="display-italic">deocamdată</em>',
      "list.clear": "Resetați filtrele",
      "list.offEyebrow": "Ofertă privată",
      "list.offTitle": 'Unele dintre cele mai frumoase case ale noastre <em class="display-italic">nu sunt listate niciodată.</em>',
      "list.offLead": "Spuneți-ne ce căutați, iar un partener vă va prezenta, confidențial, reședințele potrivite.",
      "list.offBtn": "Solicitați acces privat",

      /* ----- Property ----- */
      "meta.prop.title": "Reședință — Halden &amp; Co.",
      "meta.prop.desc": "O reședință excepțională reprezentată de Halden & Co.",
      "prop.share": "Distribuiți această reședință",
      "prop.saveBtn": "Salvați reședința",
      "prop.residence": "Reședința",
      "prop.features": "Facilități și dotări",
      "prop.viewEyebrow": "Programați o vizionare privată",
      "prop.viewTitle": 'Vedeți-o <em class="display-italic">în realitate</em>',
      "prop.date": "Data preferată",
      "prop.message": "Mesaj",
      "prop.messagePh": "Ce ar trebui să știm înainte de vizită?",
      "prop.request": "Solicitați vizionarea",
      "prop.note": "Vizionările au loc doar cu programare și pot necesita dovada fondurilor.",
      "prop.received": "Solicitare primită.",
      "prop.aside": "Preț și consultant",
      "prop.offered": "Preț solicitat",
      "prop.book": "Programați o vizionare",
      "prop.calcTitle": "Estimarea ratelor",
      "prop.down": "Avans",
      "prop.rate": "Dobândă",
      "prop.term": "Perioadă",
      "prop.estimate": "Rată lunară estimată (principal și dobândă)",
      "prop.calcNote": "Doar cu titlu orientativ. Nu include taxe, asigurări și comisioane.",
      "prop.similar": 'Ați putea lua în <em class="display-italic">considerare</em>',
      "prop.allRes": "Toate reședințele",
      "prop.gallery": "Galerie foto",
      "prop.closeGallery": "Închideți galeria",
      "prop.prev": "Fotografia anterioară",
      "prop.next": "Fotografia următoare",

      /* ----- Contact ----- */
      "meta.contact.title": "Consultanță privată — Halden &amp; Co.",
      "meta.contact.desc": "Programați o discuție confidențială cu un partener Halden & Co. despre cumpărarea, vânzarea sau investiția în proprietăți excepționale.",
      "contact.title": 'O discuție <em class="display-italic">confidențială</em>',
      "contact.lead": "Fie că doriți să cumpărați, să vindeți sau doar să aflați cât valorează locuința dumneavoastră, un partener vă va răspunde personal în cel mult o zi lucrătoare.",
      "contact.imgA": "Living luminos cu mobilier din piele și lemn",
      "contact.imgB": "Fațadă modernă cu piscină, în lumina după-amiezii",
      "contact.atelier": "Birourile Halden, la cerere",
      "contact.offices": "Birourile noastre",
      "contact.callBH": "Sunați la biroul din Beverly Hills",
      "contact.callPB": "Sunați la biroul din Palm Beach",
      "contact.callAS": "Sunați la biroul din Aspen",
      "contact.callNY": "Sunați la biroul din New York",
      "contact.interest": "Mă interesează",
      "contact.buying": "Cumpărare",
      "contact.selling": "Vânzare",
      "contact.investing": "Investiții",
      "contact.other": "Altceva",
      "contact.budget": "Buget",
      "contact.b0": "Prefer să nu precizez",
      "contact.b1": "5–10 mil. $",
      "contact.b2": "10–20 mil. $",
      "contact.b3": "20–40 mil. $",
      "contact.b4": "Peste 40 mil. $",
      "contact.help": "Cu ce vă putem ajuta?",
      "contact.helpPh": "Spuneți-ne despre casa pe care o căutați sau despre cea pe care o dețineți.",
      "contact.helpErr": "Vă rugăm să adăugați un scurt mesaj.",
      "contact.consent": "Accept ca Halden & Co. să mă contacteze în legătură cu solicitarea mea.",
      "contact.consentErr": "Vă rugăm să confirmați că vă putem contacta.",
      "contact.send": "Trimiteți solicitarea",
      "contact.success": "Mesajul dumneavoastră a ajuns la partenerii noștri. Veți primi un răspuns personal în cel mult o zi lucrătoare.",
      "contact.faqEyebrow": "Întrebări",
      "contact.faqTitle": 'Întrebări <em class="display-italic">frecvente</em>',
      "contact.q1": "Cum funcționează vânzările în regim privat?",
      "contact.a1": "Prezentăm locuința dumneavoastră, în mod privat, cumpărătorilor calificați din rețeaua noastră, fără publicitate. Vizionările au loc doar cu programare, iar detaliile sunt comunicate sub acord de confidențialitate, dacă doriți.",
      "contact.q2": "Reprezentați și cumpărători internaționali?",
      "contact.a2": "Da. Cumpărători din 38 de țări au achiziționat prin Halden. Coordonăm vizionări virtuale, consultanți juridici și fiscali și, la nevoie, fiecare etapă a tranzacției de la distanță.",
      "contact.q3": "Ce include o evaluare confidențială?",
      "contact.a3": "Un partener vizitează locuința, analizează tranzacții comparabile, publice și private, și pregătește o evaluare scrisă, cu strategia și calendarul recomandate. Este gratuită și confidențială.",
      "contact.q4": "Pe ce piețe activați?",
      "contact.a4": "Avem birouri în Beverly Hills, Palm Beach, Aspen și New York și reprezentăm locuințe în California, Florida, Colorado, New York și Caraibe.",
    },
  };

  let lang = "en";
  try {
    const s = localStorage.getItem(STORE);
    if (SUPPORTED.includes(s)) lang = s;
  } catch (e) {}

  const captured = {};

  const fill = (s, vars) =>
    typeof s === "function" ? s(vars || {}) : vars ? String(s).replace(/\{(\w+)\}/g, (m, k) => (vars[k] ?? m)) : s;

  function t(key, vars) {
    let s = DICT[lang][key];
    if (s == null) s = DICT.en[key] != null ? DICT.en[key] : captured[key];
    if (s == null) return key;
    return fill(s, vars);
  }

  const attrPairs = (el) =>
    el.dataset.i18nAttr.split(";").map((p) => p.split(":").map((x) => x.trim())).filter((p) => p[0] && p[1]);

  /* Read the English source text from the markup the first time a key is seen. */
  function capture(root) {
    root.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (DICT.en[k] == null && captured[k] == null) captured[k] = el.innerHTML.trim();
    });
    root.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      attrPairs(el).forEach(([attr, k]) => {
        if (DICT.en[k] == null && captured[k] == null) captured[k] = el.getAttribute(attr) || "";
      });
    });
  }

  function apply(root) {
    root = root || document;
    capture(root);
    root.querySelectorAll("[data-i18n]").forEach((el) => {
      const v = t(el.dataset.i18n, { year: new Date().getFullYear() });
      if (el.innerHTML !== v) el.innerHTML = v;
    });
    root.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      attrPairs(el).forEach(([attr, k]) => {
        const v = t(k);
        if (el.getAttribute(attr) !== v) el.setAttribute(attr, v);
      });
    });
    document.documentElement.lang = lang;
    document.documentElement.classList.remove("i18n-pending");
  }

  function set(next) {
    if (!SUPPORTED.includes(next) || next === lang) return;
    lang = next;
    try { localStorage.setItem(STORE, lang); } catch (e) {}
    apply(document);
    document.dispatchEvent(new CustomEvent("i18n:change", { detail: { lang } }));
  }

  /* Locale-aware formatting */
  const locale = () => (lang === "ro" ? "ro-RO" : "en-US");
  const num = (n, d = 0) => Number(n).toLocaleString(locale(), { minimumFractionDigits: d, maximumFractionDigits: d });
  const money = (n) => (lang === "ro" ? `${num(n)} $` : `$${num(n)}`);
  const moneyShort = (n) => {
    const big = n >= 1e9;
    const v = n / (big ? 1e9 : 1e6);
    const s = Number(v).toLocaleString(locale(), { maximumFractionDigits: 2 });
    if (lang === "ro") return `${s} ${big ? "mld." : "mil."} $`;
    return `$${s}${big ? "B" : "M"}`;
  };
  const area = (sqft) =>
    lang === "ro" ? `${num(Math.round(sqft * 0.092903))} m²` : `${num(sqft)} ft²`;

  window.I18N = {
    get lang() { return lang; },
    t, apply, set, locale, num, money, moneyShort, area,
  };
  document.documentElement.lang = lang;
})();
