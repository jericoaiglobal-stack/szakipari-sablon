// Egy helyen cserélhető: cégadatok, színek, szakma tartalma.
window.SITE = {
  ceg: { nev: "Mintatető Kft.", telefon: "+36 20 123 4567", email: "info@mintateto.hu", terulet: "Kecskemét és 50 km-es körzete", cim: "6000 Kecskemét, Minta u. 1.", logo: "" /* opcionális: logó kép URL-je, üresen szöveges logó */, urlapMailto: false /* true: az űrlap a fenti e-mail-címre nyit levelet */,
    /* Közösségi média gombok: írd be a vállalkozás saját profil-linkjeit; üres mező = a gomb nem jelenik meg.
       A demóban a Jerico Ai infinity hivatalos profiljaira mutatnak. */
    kozossegiMedia: {
      facebook: "https://www.facebook.com/profile.php?id=61597864265573",
      instagram: "https://www.instagram.com/jerico_ai_infinity",
      youtube: "https://www.youtube.com/@jericoaiinfinity",
      tiktok: "https://www.tiktok.com/@jerico.ai.infinity",
      linkedin: "https://www.linkedin.com/in/john-m-biro-b6a15244a/",
      x: "https://x.com/JericoInfinity",
      threads: "https://www.threads.com/@jerico.ai.infinity",
      pinterest: "https://hu.pinterest.com/jericoaiinfinity/"
    } },
  szinek: { sotet: "#0f2340", kiemelt: "#f28c1b", hatter: "#f5f7fa" },
  szakma: "tetofedo",
  csomagok: {
    tetofedo: {
      cim: "Megbízható tetőfedés, garanciával",
      alcim: "Új tető, felújítás, beázás-javítás és ereszcsatorna – ingyenes helyszíni felméréssel, fix áras ajánlattal.",
      szolgaltatasok: [
        ["Új tető készítése", "Cserép-, lemez- és zsindelyfedés tervezéstől az átadásig."],
        ["Tetőfelújítás", "Régi héjazat cseréje, lécezés, fóliázás, hőszigetelés."],
        ["Beázás-javítás", "Gyors hibafeltárás és tartós javítás, akár sürgősen is."],
        ["Ereszcsatorna", "Csatornák, lefolyók szerelése és cseréje."],
        ["Tetőablak beépítés", "Világos tetőtér szakszerű, vízzáró beépítéssel."],
        ["Bádogos munkák", "Szegélyek, kéménybádogozás, párkányok."]
      ],
      gyik: [
        ["Mennyibe kerül egy felmérés?", "A helyszíni felmérés és az árajánlat ingyenes, kötelezettség nélkül."],
        ["Mennyi idő alatt készül el egy új tető?", "Egy átlagos családi háznál általában 1–2 hét, az időjárástól függően."],
        ["Vállalnak sürgős beázás-javítást?", "Igen, sürgős esetben akár másnap kimegyünk."],
        ["Van garancia a munkára?", "Igen, a kivitelezésre írásos garanciát adunk."]
      ],
      referenciaKepek: ["img/munka1.jpg", "img/munka3.jpg", "img/munka2.jpg"] /* opcionális fotók a Munkáinkhoz; üres = SVG */,
      heroVideo: "video/hero.mp4" /* opcionális videós fejléc (MP4, hang nélkül); üres = állókép */,
      referenciak: ["Családi ház, cseréptető – 180 m²", "Ikerház felújítás – 140 m²", "Állókorcos lemeztető családi házra – 180 m²"]
    },
    festo: {
      cegNev: "Mintafestő Kft.", heroKep: "img/hero-festo.jpg", rolunkKep: "img/rolunk-festo.jpg", rolunkAlt: "Festőcsapatunk egy frissen festett nappaliban", heroVideo: "video/hero-festo.mp4",
      cim: "Precíz festés-mázolás, tiszta munkával",
      alcim: "Lakásfestés, tapétázás, homlokzatfestés – ingyenes felméréssel, fix áras ajánlattal.",
      szolgaltatasok: [
        ["Lakásfestés", "Falak és mennyezetek festése, takarással és takarítással."],
        ["Glettelés", "Sima, egyenletes falfelület festés előtt."],
        ["Tapétázás", "Tapéta eltávolítása és új tapéta felrakása."],
        ["Homlokzatfestés", "Időjárásálló homlokzati festés, állványozással."],
        ["Mázolás", "Ajtók, ablakok, radiátorok, korlátok festése."],
        ["Penészmentesítés", "Penészes felületek kezelése és tartós festése."]
      ],
      gyik: [
        ["Mennyibe kerül egy felmérés?", "A helyszíni felmérés és az árajánlat ingyenes, kötelezettség nélkül."],
        ["Mennyi idő alatt készül el egy lakás?", "Egy átlagos lakás festése általában 2–4 nap."],
        ["Le kell takarnom a bútorokat?", "Nem, a takarást és a takarítást mi végezzük."],
        ["Van garancia a munkára?", "Igen, a kivitelezésre írásos garanciát adunk."]
      ],
      referenciaKepek: ["img/festo-munka1.jpg", "img/festo-munka2.jpg", "img/festo-munka3.jpg"],
      elotteUtana: [{ elotte: "img/festo-elotte1.jpg", utana: "img/festo-utana1.jpg", cim: "Lakószoba festése – előtte / utána" }, { elotte: "img/festo-elotte2.jpg", utana: "img/festo-utana2.jpg", cim: "Lakás és konyha felújító festése – előtte / utána" }, { elotte: "img/festo-elotte3.jpg", utana: "img/festo-utana3.jpg", cim: "Családi ház homlokzatfestése – előtte / utána" }],
      referenciak: ["Háromszobás lakás festése – 85 m²", "Családi ház homlokzat – 210 m²", "Iroda felújító festés – 150 m²"]
    },
    gipszkarton: {
      cegNev: "Mintagipsz Kft.", heroKep: "img/hero-gipsz.jpg", rolunkKep: "img/rolunk-gipsz.jpg", rolunkAlt: "Gipszkartonos csapatunk egy kész tetőtérben", heroVideo: "video/hero-gipsz.mp4",
      elotteUtana: [{ elotte: "img/gipsz-elotte1.jpg", utana: "img/gipsz-utana1.jpg", cim: "Tetőtér-beépítés gipszkartonnal – előtte / utána" }, { elotte: "img/gipsz-elotte2.jpg", utana: "img/gipsz-utana2.jpg", cim: "Válaszfal építése gipszkartonnal – előtte / utána" }, { elotte: "img/gipsz-elotte3.jpg", utana: "img/gipsz-utana3.jpg", cim: "Álmennyezet LED-világítással – előtte / utána" }],
      cim: "Gipszkartonozás gyorsan, tiszta munkával",
      alcim: "Válaszfal, álmennyezet, tetőtér-beépítés – ingyenes felméréssel, fix áras ajánlattal.",
      szolgaltatasok: [
        ["Válaszfalak", "Gyors, száraz építésű falak lakásba, irodába."],
        ["Álmennyezet", "Sík és lépcsős álmennyezet, rejtett világítással is."],
        ["Tetőtér-beépítés", "Szigetelés és burkolás lakható tetőtérhez."],
        ["Falburkolás", "Egyenetlen falak síkba hozása gipszkartonnal."],
        ["Hő- és hangszigetelés", "Csendesebb, melegebb terek ásványgyapottal."],
        ["Glettelés, csiszolás", "Festésre kész, sima felület átadása."]
      ],
      gyik: [
        ["Mennyibe kerül egy felmérés?", "A helyszíni felmérés és az árajánlat ingyenes, kötelezettség nélkül."],
        ["Mennyi idő alatt készül el egy válaszfal?", "Egy átlagos válaszfal általában 1–2 nap alatt elkészül."],
        ["Nagy kosszal jár a munka?", "Száraz technológia, a munkaterületet takarítva adjuk át."],
        ["Van garancia a munkára?", "Igen, a kivitelezésre írásos garanciát adunk."]
      ],
      referenciaKepek: ["img/gipsz-munka2.jpg", "img/gipsz-munka3.jpg", "img/gipsz-munka1.jpg"],
      referenciak: ["Tetőtér-beépítés – 95 m²", "Irodai válaszfalak – 60 fm", "Álmennyezet LED-sávval – 40 m²"]
    },
    villany: {
      cegNev: "Mintavillany Kft.", heroKep: "img/hero-villany.jpg", rolunkKep: "img/rolunk-villany.jpg", rolunkAlt: "Villanyszerelő csapatunk egy új elosztótábla mellett", heroVideo: "video/hero-villany.mp4",
      elotteUtana: [{ elotte: "img/villany-elotte1.jpg", utana: "img/villany-utana1.jpg", cim: "Elosztótábla cseréje és falba süllyesztett vezetékek – előtte / utána" }, { elotte: "img/villany-elotte2.jpg", utana: "img/villany-utana2.jpg", cim: "Nappali teljes felújítása LED-spotokkal – előtte / utána" }, { elotte: "img/villany-elotte3.jpg", utana: "img/villany-utana3.jpg", cim: "Konyha villanyszerelése rejtett vezetékekkel, LED-világítással – előtte / utána" }],
      cim: "Villanyszerelés biztonságosan, szabványosan",
      alcim: "Felújítás, hibaelhárítás, mérőhely-kialakítás – ingyenes felméréssel, fix áras ajánlattal.",
      szolgaltatasok: [
        ["Teljes felújítás", "Lakások, házak elektromos hálózatának cseréje."],
        ["Hibaelhárítás", "Gyors kiszállás áramkimaradás, zárlat esetén."],
        ["Mérőhely-kialakítás", "Szabványos mérőhely, ügyintézéssel együtt."],
        ["Világítástechnika", "LED-es és rejtett világítás tervezése, szerelése."],
        ["Érintésvédelmi mérés", "Felülvizsgálat és jegyzőkönyv kiállítása."],
        ["Okosotthon", "Okos kapcsolók, időzítők, távvezérlés telepítése."]
      ],
      gyik: [
        ["Mennyibe kerül egy felmérés?", "A helyszíni felmérés és az árajánlat ingyenes, kötelezettség nélkül."],
        ["Mennyi idő egy lakás felújítása?", "Egy átlagos lakás teljes felújítása általában 3–5 nap."],
        ["Vállalnak sürgős hibaelhárítást?", "Igen, hibaelhárításra lehetőség szerint még aznap kimegyünk."],
        ["Van garancia a munkára?", "Igen, a kivitelezésre írásos garanciát adunk."]
      ],
      referenciaKepek: ["img/villany-munka2.jpg", "img/villany-munka1.jpg", "img/villany-munka3.jpg"],
      referenciak: ["Családi ház teljes felújítás – 120 m²", "Mérőhely-áthelyezés – 3 fázis", "Üzlethelyiség LED-világítás – 80 m²"]
    },
    burkolo: {
      heroKep: "img/hero-burkolo.jpg", rolunkKep: "img/rolunk-burkolo.jpg", rolunkAlt: "Burkoló csapatunk egy frissen burkolt fürdőszobában", heroVideo: "video/hero-burkolo.mp4",
      elotteUtana: [{ elotte: "img/burkolo-elotte1.jpg", utana: "img/burkolo-utana1.jpg", cim: "Fürdőszoba teljes újraburkolása – előtte / utána" },
        { elotte: "img/burkolo-elotte2.jpg", utana: "img/burkolo-utana2.jpg", cim: "Konyha új csempe és padlóburkolat – előtte / utána" },
        { elotte: "img/burkolo-elotte3.jpg", utana: "img/burkolo-utana3.jpg", cim: "Nappali nagyformátumú padlólap – előtte / utána" }],
      referenciaKepek: ["img/burkolo-munka1.jpg", "img/burkolo-munka2.jpg", "img/burkolo-munka3.jpg"],
      cegNev: "Mintaburkoló Kft.",
      cim: "Burkolás precízen, tartós minőségben",
      alcim: "Fürdőszoba, konyha, terasz – ingyenes felméréssel, fix áras ajánlattal.",
      szolgaltatasok: [
        ["Fürdőszoba-felújítás", "Bontástól a kész burkolatig, vízszigeteléssel."],
        ["Padlóburkolás", "Járólap, nagyformátumú lapok, laminált és vinyl padló."],
        ["Falburkolás", "Csempézés konyhában, fürdőben, mosdóknál."],
        ["Teraszburkolás", "Fagyálló burkolat, lejtésképzéssel."],
        ["Aljzatkiegyenlítés", "Sík, terhelhető alap a tartós burkolathoz."],
        ["Fugázás, javítás", "Régi fugák cseréje, sérült lapok pótlása."]
      ],
      gyik: [
        ["Mennyibe kerül egy felmérés?", "A helyszíni felmérés és az árajánlat ingyenes, kötelezettség nélkül."],
        ["Mennyi idő egy fürdőszoba?", "Egy átlagos fürdőszoba burkolása általában 5–8 munkanap."],
        ["Az anyagot is beszerzik?", "Igen, kérésre segítünk a választásban és a beszerzésben is."],
        ["Van garancia a munkára?", "Igen, a kivitelezésre írásos garanciát adunk."]
      ],
      referenciak: ["Fürdőszoba teljes felújítás – 8 m²", "Nappali nagyformátumú padló – 45 m²", "Fagyálló teraszburkolat – 30 m²"]
    }
  },
  elonyok: [["csapat", "Képzett csapat"], ["felmeres", "Ingyenes felmérés"], ["ar", "Fix áras ajánlat"], ["gyors", "Gyors kivitelezés"]],
  velemenyek: [["Kovács P.", "Pontosak voltak, a tető határidőre elkészült."], ["Nagy E.", "Beázásnál másnap kijöttek, azóta semmi gond."], ["Tóth G.", "Korrekt ár, tiszta munkaterület."]]
};

// Kész színsémák: írd be a nevét a szinsema mezőbe (pl. "zold"), vagy hagyd üresen a fenti szinek használatához.
window.SITE.szinsema = "";
window.SITE.szinsemak = {
  kek_narancs: { sotet: "#0f2340", kiemelt: "#f28c1b", hatter: "#f5f7fa" },
  zold: { sotet: "#16352a", kiemelt: "#4caf50", hatter: "#f4f8f5" },
  bordo: { sotet: "#3a1020", kiemelt: "#d4a24c", hatter: "#faf6f3" },
  grafit_sarga: { sotet: "#22252a", kiemelt: "#f2c21b", hatter: "#f6f6f4" },
  kek_turkiz: { sotet: "#0d2a4a", kiemelt: "#19b3b1", hatter: "#f3f8fa" }
};
if (window.SITE.szinsemak[window.SITE.szinsema]) window.SITE.szinek = window.SITE.szinsemak[window.SITE.szinsema];
/* Előtte–utána csúszka fotói (cserélhető a vevő saját képeire) */
window.SITE.elotteUtana = [{ elotte: "img/elotte1.jpg", utana: "img/utana1.jpg", cim: "Családi ház tetőcseréje – előtte / utána" },
  { elotte: "img/elotte2.jpg", utana: "img/utana2.jpg", cim: "Régi parasztház új cseréptetővel – előtte / utána" },
  { elotte: "img/elotte3.jpg", utana: "img/utana3.jpg", cim: "Kétszintes családi ház – új cseréptető és ereszcsatorna" }
];
