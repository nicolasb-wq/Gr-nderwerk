export const FOUNDER_ARCHETYPES = [
  {
    id: 'nacht-architekt',
    name: 'Der Nacht-Architekt',
    tagline: 'Schreibt Code um 2 Uhr nachts. Liebt saubere Systeme.',
    emoji: '💻',
    bg: '#dcd7fe',
    perks: ['Startet auf Produkt-Stufe 2', '-15 % Entwicklungskosten', 'Ruhiger Markenstart'],
    mods: { startProdLvl: 2, devCostMod: 0.85, startHype: 7, hypeMod: 0.94, valMod: 1.0, startKnowledge: 2 }
  },
  {
    id: 'buehnen-magnet',
    name: 'Die Bühnen-Magnetin',
    tagline: 'Überzeugt Kundschaft und Kapitalgeber im ersten Satz.',
    emoji: '🎤',
    bg: '#fce7f3',
    perks: ['+20 Start-Strahlkraft', '+20 % höhere Firmenbewertung', '+15 % Kampagnen-Wirkung'],
    mods: { startProdLvl: 1, devCostMod: 1.04, startHype: 22, hypeMod: 1.18, valMod: 1.2, startKnowledge: 2 }
  },
  {
    id: 'serien-profi',
    name: 'Der Serien-Macher',
    tagline: 'Dritte Firmengründung. Kennt jede Abkürzung und jede Falle.',
    emoji: '🧭',
    bg: '#fef3c7',
    perks: ['+9.000 € eigenes Startpolster', 'Startet mit 5 zahlenden Kunden', '+4 Strategie-Wissen'],
    mods: { extraCash: 9000, startCustomers: 5, startProdLvl: 1, devCostMod: 1.0, startHype: 12, hypeMod: 1.0, valMod: 1.12, startKnowledge: 4 }
  },
  {
    id: 'ideen-wirbel',
    name: 'Die Ideen-Wirbelwindin',
    tagline: 'Zwanzig Geistesblitze vor dem ersten Kaffee.',
    emoji: '🎨',
    bg: '#ffe4e6',
    perks: ['+25 % Trefferquote auf dem Medien-Deck', '+16 Start-Strahlkraft', 'Mehr Forschungs-Durchbrüche'],
    mods: { startProdLvl: 1, devCostMod: 1.0, startHype: 18, hypeMod: 1.2, researchBonus: 0.12, valMod: 1.0, startKnowledge: 1 }
  },
  {
    id: 'bilanz-stratege',
    name: 'Der Bilanz-Stratege',
    tagline: 'Liest Steuerbescheide und Deckungsbeiträge zum Vergnügen.',
    emoji: '📐',
    bg: '#e0e7ff',
    perks: ['-15 % Grundkosten', '-5 % günstigere Hypothekenzinsen', '+5 Strategie-Wissen'],
    mods: { startProdLvl: 1, devCostMod: 0.96, overheadMod: 0.85, startHype: 8, hypeMod: 0.92, valMod: 1.08, startKnowledge: 5, taxSkill: true }
  },
  {
    id: 'wandel-pionierin',
    name: 'Die Wandel-Pionierin',
    tagline: 'Verbindet wirtschaftliche Stärke mit echter Verantwortung.',
    emoji: '🌿',
    bg: '#d1fae5',
    perks: ['Startet mit 1,50x Gemeinwohl-Faktor', 'Naturstrom ab Tag 1 aktiv', '-2 % Kunden-Abwanderung'],
    mods: { startProdLvl: 1, devCostMod: 1.0, startHype: 12, hypeMod: 1.05, startImpact: 1.5, churnBonus: 0.02, freeGreenPower: true, valMod: 1.0, startKnowledge: 3 }
  },
  {
    id: 'reichweiten-profi',
    name: 'Der Reichweiten-Profi',
    tagline: 'Baut erst die Community auf — und dann das Imperium.',
    emoji: '🎥',
    bg: '#ffedd5',
    perks: ['+25 Start-Strahlkraft', '-25 % Creator-Kampagnenkosten', 'Etwas ungeduldigere Kundschaft'],
    mods: { startProdLvl: 1, devCostMod: 1.06, startHype: 25, hypeMod: 1.24, churnBonus: -0.012, valMod: 1.05, startKnowledge: 1 }
  },
  {
    id: 'struktur-profi',
    name: 'Die Struktur-Architektin',
    tagline: 'Klare Prozesse, ruhiger Puls, messbare Ergebnisse.',
    emoji: '📋',
    bg: '#e0f2fe',
    perks: ['+6 Strategie-Wissen', '+15 % Geschäftskunden-Zulauf', 'Weniger Stress im Team'],
    mods: { startProdLvl: 1, devCostMod: 1.0, startHype: 12, hypeMod: 1.05, demandMod: 1.15, valMod: 1.15, startKnowledge: 6 }
  },
  {
    id: 'erfahrungs-anker',
    name: 'Die Erfahrungs-Mentorin',
    tagline: 'Jahrzehnte Branchenpraxis schlagen blinden Aktionismus.',
    emoji: '🏛️',
    bg: '#f3e8ff',
    perks: ['+12.000 € Rücklagen', '-2,5 % Kunden-Abwanderung', 'Hohe Mitarbeiterbindung'],
    mods: { extraCash: 12000, startProdLvl: 2, devCostMod: 0.98, startHype: 9, hypeMod: 0.96, churnBonus: 0.025, valMod: 1.08, startKnowledge: 6 }
  }
];

export const STARTUP_IDEAS = [
  {
    id: 'immo-bestand',
    name: 'Bestands-Immobilien (vvGmbH)',
    defaultCompany: 'WohnWert Bestand',
    emoji: '🏘️',
    isRealEstateStartup: true,
    rivalName: 'RenditeHai Wohnbau',
    rivalBoss: 'Gunnar Grundbuch',
    fairPrice: 55,
    varCostPct: 0.16,
    fixedBase: 980,
    multiple: 8.5,
    ratings: { kosten: 4, wachstum: 4, impact: 5, risiko: 2 },
    desc: 'Kaufe Mehrfamilienhäuser nach Due Diligence, senke Leerstand, saniere mit KfW-Zuschuss, baue Dachgeschosse aus & nutze 0 % Gewerbesteuer (§ 9 Nr. 1 GewStG)!'
  },
  {
    id: 'immo-dev',
    name: 'Projektentwickler & Bauträger',
    defaultCompany: 'QuartierBau',
    emoji: '🏗️',
    isRealEstateStartup: true,
    rivalName: 'BetonKlotz Holding',
    rivalBoss: 'Heinrich Mörtel',
    fairPrice: 95,
    varCostPct: 0.2,
    fixedBase: 1150,
    multiple: 8.5,
    ratings: { kosten: 5, wachstum: 5, impact: 5, risiko: 4 },
    desc: '5-Phasen-Bauträger: Grundstück sichern, § 34/B-Plan-Baurecht holen, 30 % MaBV-Vorvertrieb schaffen, Gewerke steuern & als WEG oder Globaldeal verwerten!'
  },
  {
    id: 'proptech-living',
    name: 'Quartiers- & Gewerbe-Umnutzer',
    defaultCompany: 'RaumWandel',
    emoji: '🏠',
    isRealEstateStartup: true,
    rivalName: 'VerwalterKonzern AG',
    rivalBoss: 'Sabine Aktenberg',
    fairPrice: 69,
    varCostPct: 0.14,
    fixedBase: 950,
    multiple: 9.0,
    ratings: { kosten: 3, wachstum: 5, impact: 5, risiko: 3 },
    desc: 'Verwandle leerstehende Büro- & Geschäftshäuser in Ärztehäuser, Boardinghouses & bezahlbare Apartments mit digitaler Verwaltung.'
  },
  {
    id: 'ki-suite',
    name: 'KI-Prozess-Suite',
    defaultCompany: 'KognitivWerk',
    emoji: '🧠',
    rivalName: 'Synthetik Systems',
    rivalBoss: 'Dr. Magnus Takt',
    fairPrice: 79,
    varCostPct: 0.15,
    fixedBase: 1000,
    multiple: 9,
    ratings: { kosten: 3, wachstum: 5, impact: 3, risiko: 4 },
    desc: 'Intelligente Automatisierung für den Büro- und Fachalltag mit hohen Bewertungs-Multiplikatoren.'
  },
  {
    id: 'energie-netz',
    name: 'Quartiers-Energie',
    defaultCompany: 'StromWende',
    emoji: '⚡',
    rivalName: 'KraftBlock AG',
    rivalBoss: 'Dirk Brenner',
    fairPrice: 59,
    varCostPct: 0.18,
    fixedBase: 950,
    multiple: 8,
    ratings: { kosten: 2, wachstum: 4, impact: 5, risiko: 3 },
    desc: 'Vernetzte Solar-, Speicher- und Wärmesteuerung für Gebäude und Gewerbehöfe.'
  },
  {
    id: 'lern-schmiede',
    name: 'Kompetenz-Plattform',
    defaultCompany: 'WissensPfad',
    emoji: '🎓',
    rivalName: 'PaukZentrale',
    rivalBoss: 'Rainer Streng',
    fairPrice: 39,
    varCostPct: 0.12,
    fixedBase: 850,
    multiple: 7.5,
    ratings: { kosten: 2, wachstum: 4, impact: 5, risiko: 2 },
    desc: 'Adaptives Weiterbildungs- und Lernsystem mit starker Weiterempfehlung.'
  },
  {
    id: 'mehrweg-netz',
    name: 'Mehrweg-Logistik',
    defaultCompany: 'KreislaufBox',
    emoji: '♻️',
    rivalName: 'EinwegExpress',
    rivalBoss: 'Udo Karton',
    fairPrice: 69,
    varCostPct: 0.27,
    fixedBase: 1100,
    multiple: 6.8,
    ratings: { kosten: 4, wachstum: 3, impact: 5, risiko: 3 },
    desc: 'Digitale Mehrweg-Behälter im Pfandverbund für Handel und Gastronomie.'
  },
  {
    id: 'gesund-puls',
    name: 'Präventions-Tech',
    defaultCompany: 'VitalPuls',
    emoji: '🩺',
    rivalName: 'KlinikKlick',
    rivalBoss: 'Dr. Eilig',
    fairPrice: 65,
    varCostPct: 0.16,
    fixedBase: 1050,
    multiple: 8.5,
    ratings: { kosten: 3, wachstum: 4, impact: 5, risiko: 3 },
    desc: 'Digitale Vorsorge- und Gesundheitsbegleitung mit langfristig treuen Abonnent:innen.'
  },
  {
    id: 'cyber-abwehr',
    name: 'Cyber-Schutzschild',
    defaultCompany: 'PanzerNetz',
    emoji: '🛡️',
    rivalName: 'TorWächter IT',
    rivalBoss: 'Viktor Riegel',
    fairPrice: 99,
    varCostPct: 0.14,
    fixedBase: 1200,
    multiple: 9.5,
    ratings: { kosten: 3, wachstum: 5, impact: 3, risiko: 4 },
    desc: 'Automatische Angriffs-Erkennung für mittelständische Betriebe mit starker Marge.'
  },
  {
    id: 'kultur-food',
    name: 'Präzisions-Ernährung',
    defaultCompany: 'KulturKorn',
    emoji: '🌾',
    rivalName: 'MassenKost GmbH',
    rivalBoss: 'Bernd Billig',
    fairPrice: 49,
    varCostPct: 0.3,
    fixedBase: 1200,
    multiple: 7.2,
    ratings: { kosten: 4, wachstum: 4, impact: 5, risiko: 4 },
    desc: 'Ressourcenschonende pflanzliche Spezialitäten aus regionaler Fermentation.'
  },
  {
    id: 'pflege-sensorik',
    name: 'Assistenz-Robotik',
    defaultCompany: 'PflegeHand',
    emoji: '🦾',
    rivalName: 'StahlGreif Corp',
    rivalBoss: 'Arno Titan',
    fairPrice: 129,
    varCostPct: 0.24,
    fixedBase: 1400,
    multiple: 10,
    ratings: { kosten: 5, wachstum: 5, impact: 5, risiko: 5 },
    desc: 'Entlastende Robotik-Systeme für Pflege und Kliniken — kapitalintensiv, enormer Werthebel.'
  },
  {
    id: 'gruen-konto',
    name: 'Nachhaltiges Finanzkonto',
    defaultCompany: 'WerteKonto',
    emoji: '💳',
    rivalName: 'ZinsHai FinTech',
    rivalBoss: 'Justus Rendite',
    fairPrice: 45,
    varCostPct: 0.15,
    fixedBase: 1150,
    multiple: 8.5,
    ratings: { kosten: 3, wachstum: 5, impact: 4, risiko: 4 },
    desc: 'Geschäftskonto mit automatischer Steuer-Rücklage und grüner Projektfinanzierung.'
  },
  {
    id: 'logistik-spedition',
    name: 'Logistik & Spedition',
    defaultCompany: 'NordFracht Logistik',
    emoji: '🚚',
    rivalName: 'Schwerlast Imperium',
    rivalBoss: 'Dieter Diesel',
    fairPrice: 95,
    varCostPct: 0.34,
    fixedBase: 1450,
    multiple: 7.5,
    ratings: { kosten: 4, wachstum: 4, impact: 3, risiko: 3 },
    desc: 'Eigene Spedition mit Fuhrpark, Lager-Hubs, Tourenplanung, Maut-Management und E-LKW-Flotte.'
  },
  {
    id: 'bitcoin-mining',
    name: 'Bitcoin-Mining & Rechenzentren',
    defaultCompany: 'HashKraft Mining',
    emoji: '₿',
    rivalName: 'MegaHash Global',
    rivalBoss: 'Viktor Volt',
    fairPrice: 118,
    varCostPct: 0.38,
    fixedBase: 1650,
    multiple: 9.0,
    ratings: { kosten: 5, wachstum: 5, impact: 3, risiko: 5 },
    desc: 'ASIC-Rechenzentren mit Überschuss-Ökostrom, Abwärme-Nutzung, Hosting und Halving-Zyklen.'
  },
  {
    id: 'ecom-marke',
    name: 'E-Commerce & D2C-Marke',
    defaultCompany: 'KiezMarke D2C',
    emoji: '📦',
    rivalName: 'BilligDrop AG',
    rivalBoss: 'Kevin Klick',
    fairPrice: 54,
    varCostPct: 0.32,
    fixedBase: 920,
    multiple: 6.5,
    ratings: { kosten: 2, wachstum: 5, impact: 3, risiko: 3 },
    desc: 'Eigene Produktmarke im Direktvertrieb: Shop-Conversion, Retourenquote, Drops und Fulfillment.'
  },
  {
    id: 'gaming-studio',
    name: 'Indie-Gaming-Studio',
    defaultCompany: 'PixelWerk Studios',
    emoji: '🎮',
    rivalName: 'LootBox Giant',
    rivalBoss: 'Marek Monet',
    fairPrice: 38,
    varCostPct: 0.14,
    fixedBase: 1050,
    multiple: 8.5,
    ratings: { kosten: 3, wachstum: 5, impact: 3, risiko: 4 },
    desc: 'Eigene PC- & Konsolenspiele ohne Pay-to-Win: Steam-Wishlist, Community-Hype und Erweiterungen.'
  },
  {
    id: 'orbital-space',
    name: 'Raumfahrt & Satelliten-Netz',
    defaultCompany: 'AetherOrbit AG',
    emoji: '🚀',
    rivalName: 'VektorAero Corp',
    rivalBoss: 'Dr. Konrad Start',
    fairPrice: 240,
    varCostPct: 0.30,
    fixedBase: 2600,
    multiple: 14.0,
    ratings: { kosten: 5, wachstum: 5, impact: 4, risiko: 5 },
    desc: 'Wiederverwendbare Raketen-Booster, weltweites Satelliten-Internet im Orbit und Mond-/Mars-Fracht.'
  },
  {
    id: 'ev-gigafactory',
    name: 'E-Mobilität & Gigafabrik',
    defaultCompany: 'VoltDrive Werke',
    emoji: '⚡',
    rivalName: 'Verbrenner Union AG',
    rivalBoss: 'Bernd Kolben',
    fairPrice: 175,
    varCostPct: 0.32,
    fixedBase: 2200,
    multiple: 12.0,
    ratings: { kosten: 5, wachstum: 5, impact: 5, risiko: 4 },
    desc: 'Hochautomatisierte E-Auto-Gigafabriken, Batterie-Megapacks, Solardächer und autonome Robotaxi-Flotten.'
  },
  {
    id: 'neuro-link',
    name: 'Neuro-Interface & BioTech',
    defaultCompany: 'Synapsis MedTech',
    emoji: '🧠',
    rivalName: 'BioSignal Labs',
    rivalBoss: 'Prof. Helena Cortex',
    fairPrice: 210,
    varCostPct: 0.22,
    fixedBase: 2400,
    multiple: 15.0,
    ratings: { kosten: 5, wachstum: 5, impact: 5, risiko: 5 },
    desc: 'Medizinische Hirn-Computer-Schnittstellen für gelähmte Menschen, Sensorik und Neuro-Rehabilitation.'
  },
  {
    id: 'tunnel-mobility',
    name: 'Untergrund-Tunnel & Hyperloop',
    defaultCompany: 'TiefenBahn Infrastruktur',
    emoji: '🚇',
    rivalName: 'StauRing Bau AG',
    rivalBoss: 'Lothar Asphalt',
    fairPrice: 155,
    varCostPct: 0.31,
    fixedBase: 1950,
    multiple: 10.5,
    ratings: { kosten: 4, wachstum: 4, impact: 4, risiko: 4 },
    desc: 'Schnelle Elektro-Tunnelbohrer gegen Megacity-Staus, unterirdische Fracht- und Hochgeschwindigkeitsröhren.'
  },
  {
    id: 'humanoid-ai',
    name: 'Humanoide Roboter & KI-Cluster',
    defaultCompany: 'Kinetik AI Labs',
    emoji: '🤖',
    rivalName: 'OmniCore Systems',
    rivalBoss: 'Victor Matrix',
    fairPrice: 225,
    varCostPct: 0.24,
    fixedBase: 2500,
    multiple: 16.0,
    ratings: { kosten: 5, wachstum: 5, impact: 4, risiko: 5 },
    desc: 'Allgemeine humanoide Arbeits- und Haushaltsroboter gekoppelt mit gigantischen KI-Supercomputern.'
  },
  {
    id: 'frisoer-salon',
    name: 'Frisör-Salon & Beauty-Kette',
    defaultCompany: 'SchnittWerk Salon',
    emoji: '✂️',
    rivalName: 'KammKonzern GmbH',
    rivalBoss: 'Sandro Stylo',
    fairPrice: 58,
    varCostPct: 0.26,
    fixedBase: 950,
    multiple: 6.0,
    ratings: { kosten: 2, wachstum: 3, impact: 3, risiko: 2 },
    desc: 'Moderner Meister-Salon mit Bedienstühlen, Online-Buchung, eigener Pflegeserie und Filial-Expansion.'
  },
  {
    id: 'autohandel',
    name: 'Autohändler & Autohaus',
    defaultCompany: 'MotorMarkt Autohaus',
    emoji: '🚗',
    rivalName: 'BlechKönig Cars',
    rivalBoss: 'Ralf Tachostand',
    fairPrice: 185,
    varCostPct: 0.42,
    fixedBase: 1850,
    multiple: 7.5,
    ratings: { kosten: 4, wachstum: 4, impact: 2, risiko: 4 },
    desc: 'Gebraucht- & E-Auto-Handel mit eigener Aufbereitung, Finanzierungs-Provisionen und Gewährleistungs-Management.'
  },
  {
    id: 'taxi-zentrale',
    name: 'Taxi- & Chauffeur-Zentrale',
    defaultCompany: 'StadtBlitz Mobility',
    emoji: '🚕',
    rivalName: 'AppFahrt Global',
    rivalBoss: 'Lukas Surge',
    fairPrice: 68,
    varCostPct: 0.36,
    fixedBase: 1200,
    multiple: 6.5,
    ratings: { kosten: 3, wachstum: 4, impact: 3, risiko: 3 },
    desc: 'E-Taxi-Flotte mit Konzessionen, Krankenkassen-Verträgen, eigener Buchungs-App und VIP-Flughafentransfer.'
  },
  {
    id: 'landwirtschaft',
    name: 'Landwirt & Moderner Agrarbetrieb',
    defaultCompany: 'Sonnenhof Agrar',
    emoji: '🚜',
    rivalName: 'AgroRiese Holding',
    rivalBoss: 'Heinrich Gülletank',
    fairPrice: 92,
    varCostPct: 0.32,
    fixedBase: 1350,
    multiple: 8.0,
    ratings: { kosten: 4, wachstum: 4, impact: 5, risiko: 3 },
    desc: 'Bio-Ackerbau mit GPS-Traktoren, eigenem Hofladen, Abo-Kisten und Agri-PV / Biogasanlage.'
  }
];

// Hauptquartier-Immobilien (Mieten vs. Kaufen + Gewerbesteuer-Hebesatz!)
export const HQ_PROPERTIES = [
  {
    id: 'coworking',
    name: 'Werkbank Co-Working',
    city: 'Gründer-Kiez',
    emoji: '🪑',
    maxDesks: 5,
    monthlyRent: 650,
    purchasePrice: null, // nur zur Miete
    operatingCost: 150,
    gewerbesteuerHebesatz: 410, // ~14,35 % GewSt
    hypeBonus: 0,
    impactBonus: 0,
    desc: 'Flexibler Startplatz an geteilten Schreibtischen. Günstig, aber ab 5 Personen wird es zu eng.'
  },
  {
    id: 'loft',
    name: 'Backstein-Fabriketage',
    city: 'Altes Werksviertel',
    emoji: '🧱',
    maxDesks: 12,
    monthlyRent: 2400,
    purchasePrice: 420000,
    operatingCost: 480,
    gewerbesteuerHebesatz: 400, // ~14,0 % GewSt
    hypeBonus: 4,
    impactBonus: 0.05,
    desc: 'Charmantes Industrie-Loft mit Besprechungsräumen. Ideal als erste eigene Firmenimmobilie!'
  },
  {
    id: 'campus',
    name: 'Grüner Technologie-Campus',
    city: 'Innovations-Gemeinde (Niedrigsteuer)',
    emoji: '🌳',
    maxDesks: 22,
    monthlyRent: 4400,
    purchasePrice: 860000,
    operatingCost: 750,
    gewerbesteuerHebesatz: 310, // nur ~10,85 % GewSt! Spart massiv Gewerbesteuer!
    hypeBonus: 6,
    impactBonus: 0.2,
    desc: 'Holz-Hybrid-Bau im Grünen mit niedrigem Gewerbesteuer-Hebesatz (310 %) und hoher Team-Zufriedenheit.'
  },
  {
    id: 'harbor',
    name: 'Hafen-Kontorhaus',
    city: 'Handels-Metropole',
    emoji: '⚓',
    maxDesks: 35,
    monthlyRent: 8200,
    purchasePrice: 1650000,
    operatingCost: 1350,
    gewerbesteuerHebesatz: 460, // ~16,1 % GewSt, aber starkes Prestige
    hypeBonus: 14,
    impactBonus: 0.1,
    valBonus: 0.08,
    desc: 'Repräsentatives Wassergrundstück: beeindruckt Großkunden und Kapitalgeber (+8 % Bewertungs-Prestige).'
  },
  {
    id: 'solar-tower',
    name: 'Autarker Zukunftsturm',
    city: 'Zukunfts-Bogen',
    emoji: '🏙️',
    maxDesks: 60,
    monthlyRent: 15500,
    purchasePrice: 3400000,
    operatingCost: 1900,
    gewerbesteuerHebesatz: 350, // ~12,25 % GewSt
    hypeBonus: 22,
    impactBonus: 0.45,
    valBonus: 0.15,
    desc: 'Eigenes Wahrzeichen mit Fassaden-Photovoltaik, Konferenzdeck und Platz für bis zu 60 Köpfe.'
  }
];

export const BUILDING_UPGRADES = [
  {
    id: 'pv-heatpump',
    name: '☀️ Solar-Dach & Wärmepumpe',
    cost: 28000,
    valueIncrease: 36000,
    opSaving: 420,
    co2Cut: 0.3,
    impactAdd: 0.2,
    desc: 'Senkt laufende Gebäudekosten um 420 €/Mon., reduziert CO₂ um 30 % und erhöht den Immobilienwert um +36.000 €.'
  },
  {
    id: 'wellbeing-floor',
    name: '🧘 Fokus-Kabinen, Sportraum & Eltern-Kind-Bereich',
    cost: 22000,
    valueIncrease: 25000,
    moraleMonthly: 3,
    stressCut: 4,
    impactAdd: 0.15,
    desc: 'Hebt jeden Monat die Zufriedenheit aller Mitarbeitenden (+3) und senkt Stress (-4).'
  },
  {
    id: 'smart-automation',
    name: '🔐 Intelligente Gebäude- & Serverkühlung',
    cost: 19000,
    valueIncrease: 22000,
    opSaving: 310,
    capacityAdd: 180,
    desc: 'Spart 310 €/Mon. Nebenkosten und liefert +180 zusätzliche Server-Kundenkapazität.'
  }
];

// Zusaetzliche Rendite-Gewerbeimmobilien zur Kapitalanlage & Vermietung
export const INVESTMENT_PROPERTIES = [
  {
    id: 'nahversorgung',
    name: 'Quartiers-Handwerkszeile',
    emoji: '🏪',
    price: 260000,
    monthlyRentIncome: 1450,
    afaAnnualPct: 0.03,
    impactAdd: 0.1,
    desc: 'Vermietet an lokale Betriebe: +1.450 €/Mon. Mieteinnahmen & 3 % jährliche Steuer-Abschreibung (AfA).'
  },
  {
    id: 'med-zentrum',
    name: 'Regionales Gesundheits- & Therapiehaus',
    emoji: '🏥',
    price: 680000,
    monthlyRentIncome: 3900,
    afaAnnualPct: 0.03,
    impactAdd: 0.25,
    desc: 'Langfristige Ankermieter: +3.900 €/Mon. stabile Mieteinnahmen & starker sozialer Beitrag.'
  },
  {
    id: 'gruender-hof',
    name: 'Nachhaltiger Gewerbe- & Werkstatthof',
    emoji: '🏭',
    price: 1250000,
    monthlyRentIncome: 7400,
    afaAnnualPct: 0.03,
    impactAdd: 0.3,
    desc: 'Großes Rendite-Objekt mit +7.400 €/Mon. Nettomiete, Steuer-AfA und solider Wertsteigerung.'
  }
];

export const TAX_ADVISOR_TIERS = [
  {
    id: 'none',
    name: 'Keine Kanzlei (Selbstbucher)',
    monthlyFee: 0,
    taxSavingPct: 0,
    auditProtection: false,
    desc: 'Spart Gebühren, birgt aber Risiko für Nachzahlungen und Verspätungszuschläge bei Prüfungen.'
  },
  {
    id: 'digital',
    name: 'Digitale Buchhaltungs-Kanzlei',
    monthlyFee: 350,
    taxSavingPct: 0.05,
    auditProtection: true,
    desc: 'Saubere USt-Voranmeldung, -5 % Steuerlast durch Pauschalen und Schutz vor Verspätungsstrafen.'
  },
  {
    id: 'strategisch',
    name: 'Strategische Steuer- & Holding-Kanzlei',
    monthlyFee: 1200,
    taxSavingPct: 0.14,
    auditProtection: true,
    desc: 'Optimiert Verlustvorträge, Gebäude-AfA & Holding-Struktur: -14 % effektive Ertragsteuerlast!'
  }
];

// Mitarbeiter-System: Rollen, Stufen, Arbeitsmodelle, Weiterbildungen & Eigenschaften
export const STAFF_ROLES = [
  {
    id: 'dev',
    name: 'Software-Architekt:in',
    short: 'Entwicklung',
    emoji: '👩‍💻',
    baseSalary: 4000,
    benefit: 'Senkt Entwicklungskosten (je nach Skill & Stufe bis -45 %)'
  },
  {
    id: 'marketer',
    name: 'Marken- & Kampagnen-Profi',
    short: 'Marketing',
    emoji: '📡',
    baseSalary: 3900,
    benefit: 'Steigert Reichweite & Interessenten in allen Kampagnen'
  },
  {
    id: 'support',
    name: 'Kundenbetreuungs-Profi',
    short: 'Betreuung',
    emoji: '🎧',
    baseSalary: 3400,
    benefit: 'Senkt monatliche Kündigungsrate & betreut ~150–240 Kunden'
  },
  {
    id: 'sales',
    name: 'Geschäftskunden-Vertrieb',
    short: 'Vertrieb',
    emoji: '🤝',
    baseSalary: 4800,
    benefit: 'Gewinnt jeden Monat eigenständig zahlende Direktkunden'
  },
  {
    id: 'ai',
    name: 'KI- & Prozess-Spezialist:in',
    short: 'KI & Systeme',
    emoji: '🤖',
    baseSalary: 5600,
    benefit: 'Hebt Gesamtproduktivität & halbiert Fehler bei KI-Entwicklung'
  }
];

export const SENIORITY_LEVELS = [
  { level: 0, title: 'Junior', minSkill: 0, outputMult: 0.88, salaryRaisePct: 0, promoCost: 0 },
  { level: 1, title: 'Fachkraft', minSkill: 52, outputMult: 1.08, salaryRaisePct: 0.08, promoCost: 1200 },
  { level: 2, title: 'Senior', minSkill: 68, outputMult: 1.32, salaryRaisePct: 0.12, promoCost: 2500 },
  { level: 3, title: 'Team-Lead', minSkill: 80, outputMult: 1.6, salaryRaisePct: 0.15, promoCost: 4000 },
  { level: 4, title: 'Direktor:in', minSkill: 90, outputMult: 1.95, salaryRaisePct: 0.18, promoCost: 6500 },
  { level: 5, title: 'Geschäftsleitung (C-Level)', minSkill: 96, outputMult: 2.35, salaryRaisePct: 0.22, promoCost: 9500 }
];

export const EMPLOYEE_GOALS = [
  { id: 'balanced', label: '⚖️ Ausgewogene Leistung', outputMod: 1.0, qualityMod: 1.0, stressDelta: 0 },
  { id: 'speed', label: '⚡ Maximaler Durchsatz (+15 % Output)', outputMod: 1.15, qualityMod: 0.95, stressDelta: 4 },
  { id: 'precision', label: '🔬 Höchste Sorgfalt (-Fehlerrisiko)', outputMod: 0.96, qualityMod: 1.2, stressDelta: -1 },
  { id: 'mentor', label: '🧭 Nachwuchs-Mentoring (schult Juniors +2 Skill/Mon.)', outputMod: 0.94, qualityMod: 1.05, stressDelta: 0, isMentor: true },
  { id: 'innovation', label: '💡 Ideen- & Spin-off-Fokus (entwickelt neue Funktionen & Firmenideen!)', outputMod: 0.95, qualityMod: 1.1, stressDelta: 0, isInnovator: true }
];

export const EMPLOYEE_WISHES = [
  { id: 'wish_remote', text: 'Wünscht sich Flexibilität (Hybrid oder Remote)', check: (e) => e.workModel === 'hybrid' || e.workModel === 'remote' || e.workModel === 'fourday' },
  { id: 'wish_course', text: 'Möchte eine Weiterbildung absolvieren', check: (e) => (e.coursesDone || []).length >= 1 },
  { id: 'wish_esop', text: 'Träumt von echter Mitarbeiterbeteiligung (ESOP)', check: (e) => e.esopShares > 0 },
  { id: 'wish_fourday', text: 'Wünscht sich 4-Tage-Fokuswoche für mehr Erholung', check: (e) => e.workModel === 'fourday' }
];

export const WORK_MODELS = [
  { id: 'office', label: '🏢 Präsenz im Büro', deskUse: 1.0, outputMod: 1.05, stressDelta: 2, moraleDelta: -2 },
  { id: 'hybrid', label: '🔄 Flexibel Hybrid', deskUse: 0.8, outputMod: 1.03, stressDelta: 0, moraleDelta: 2 },
  { id: 'remote', label: '🏡 100 % Remote', deskUse: 0.35, outputMod: 1.0, stressDelta: -2, moraleDelta: 4 },
  { id: 'fourday', label: '🌿 4-Tage-Fokuswoche', deskUse: 0.75, outputMod: 0.98, stressDelta: -6, moraleDelta: 7, impactBonus: 0.04 }
];

export const TRAINING_COURSES = [
  {
    id: 'craft',
    name: '📚 Fach-Meisterkurs',
    cost: 1800,
    skillGain: 12,
    moraleGain: 6,
    desc: '+12 Fachkompetenz (Skill) & +6 Zufriedenheit.'
  },
  {
    id: 'ai-bootcamp',
    name: '🤖 KI- & Automatisierungs-Zertifikat',
    cost: 2400,
    skillGain: 15,
    moraleGain: 5,
    desc: '+15 Fachkompetenz & effizientere Arbeitsprozesse.'
  },
  {
    id: 'leadership',
    name: '🧭 Führungs- & Mentoring-Akademie',
    cost: 3000,
    skillGain: 11,
    moraleGain: 10,
    stressCut: 12,
    desc: '+11 Skill, -12 Stress & ideale Vorbereitung auf Team-Lead / Direktor:in!'
  }
];

export const FIRST_NAMES = [
  'Lena', 'Malik', 'Hannah', 'Jonas', 'Aylin', 'Matteo', 'Clara', 'Finn', 'Nadia', 'Lukas',
  'Mina', 'David', 'Sora', 'Emil', 'Tabea', 'Karim', 'Paulina', 'Niklas', 'Jana', 'Benjamin'
];
export const LAST_NAMES = [
  'Bergmann', 'Yilmaz', 'Lindner', 'Kowalski', 'Vogel', 'Sommer', 'Albrecht', 'Nguyen', 'Hartmann', 'Richter',
  'Krämer', 'Stein', 'Bauer', 'Santos', 'Beck', 'Hoffmann', 'Schuster', 'Wolf', 'Neumann', 'Brandt'
];
export const EMPLOYEE_TRAITS = [
  { name: 'Qualitäts-Fokus', bonusText: '+8 % Wirkungsgrad' },
  { name: 'Team-Sonne', bonusText: 'Hebt Laune im Büro' },
  { name: 'Schnelldenker:in', bonusText: '+5 Start-Skill' },
  { name: 'Kostenbewusst', bonusText: 'Moderater Gehaltswunsch' },
  { name: 'Kundenversteher:in', bonusText: 'Stärkt Kundenbindung' },
  { name: 'Nervenstark', bonusText: 'Kaum Stressaufbau' }
];

// 6-stufige Gruendungsplan-Werkstatt mit Dr. Henrik Thaler
export function getBusinessPlanSteps(idea) {
  const contrib = Math.round(idea.fairPrice * (1 - idea.varCostPct));
  const exactBreakEven = Math.ceil(idea.fixedBase / Math.max(1, contrib));
  const lowPrice = Math.round(idea.fairPrice * 0.72);
  const highPrice = Math.round(idea.fairPrice * 1.28);

  return [
    {
      step: 1,
      title: 'Schritt 1/6 · Kernproblem & Kundennutzen',
      question: `„Willkommen in der Kanzlei! Ich bin Dr. Henrik Thaler. Welches konkrete Alltagsproblem löst ${idea.defaultCompany}?“`,
      options: [
        {
          id: 'painkiller',
          label: '🎯 Messbarer Engpass-Löser',
          desc: 'Unsere Kundschaft spart ab der ersten Woche direkt Zeit, Energie und Kosten.',
          score: 2,
          feedback: 'Ausgezeichnet! Ein klar bezifferbarer Nutzen überzeugt Einkäufer sofort.',
          effects: { demandBonus: 0.12, knowledge: 1 }
        },
        {
          id: 'feature-overload',
          label: '🧰 Riesiger Bauchladen mit 20 Modulen',
          desc: 'Wir packen alles hinein, was technisch irgendwie machbar klingt.',
          score: 1,
          feedback: 'Vorsicht: Zu viele Baustellen gleichzeitig treiben eure Entwicklungskosten nach oben.',
          effects: { devCostPenalty: 0.08 }
        },
        {
          id: 'hype-only',
          label: '✨ Hauptsache trendige Schlagworte!',
          desc: 'Klingt auf Konferenzen spektakulär — das Geschäftsmodell überlegen wir später.',
          score: 0,
          feedback: 'Dr. Thaler runzelt die Stirn: Schlagworte ersetzen keine tragfähige Kalkulation.',
          effects: { hype: 8, demandBonus: -0.05 }
        }
      ]
    },
    {
      step: 2,
      title: 'Schritt 2/6 · Erste Zielgruppe',
      question: '„Wen sprecht ihr in den ersten sechs Monaten zuerst an?“',
      options: [
        {
          id: 'focused-segment',
          label: '🏢 Klar umrissene Pilot-Branche',
          desc: 'Kurze Entscheidungswege, direkte Weiterempfehlung und präzises Feedback.',
          score: 2,
          feedback: 'Genau richtig! Ein spitzer Zielmarkt senkt eure Akquisekosten deutlich.',
          effects: { demandBonus: 0.15, knowledge: 1 }
        },
        {
          id: 'mass-unfocused',
          label: '🌍 Einfach den gesamten Weltmarkt gleichzeitig',
          desc: 'Maximale Breite ohne Spezialisierung.',
          score: 0,
          feedback: 'Wer alle gleichzeitig anspricht, verbrennt viel Werbebudget durch Streuverluste.',
          effects: { demandBonus: -0.05 }
        },
        {
          id: 'corporates',
          label: '🏛️ Ausschließlich Großkonzerne',
          desc: 'Hohe Auftragswerte, aber zähe Vergabeverfahren.',
          score: 1,
          feedback: 'Anspruchsvoll! Für Konzerne muss die Produktreife schnell mitwachsen.',
          effects: { hype: 4, knowledge: 1 }
        }
      ]
    },
    {
      step: 3,
      title: 'Schritt 3/6 · Preisarchitektur',
      question: `„Der Branchen-Richtwert liegt bei rund ${idea.fairPrice} €/Monat. Mit welchem Abo-Preis geht ihr an den Markt?“`,
      options: [
        {
          id: 'low',
          label: `🏷️ Einstiegspreis (${lowPrice} €/Monat)`,
          desc: 'Niedrige Hürde, aber dünnerer Deckungsbeitrag pro Kunde.',
          score: 1,
          feedback: 'Hilft beim ersten Zulauf, verlangt aber strikte Kostenkontrolle.',
          effects: { chosenPrice: lowPrice }
        },
        {
          id: 'fair',
          label: `⚖️ Wertorientierter Marktpreis (${idea.fairPrice} €/Monat)`,
          desc: `Starke ${contrib} € Deckungsbeitrag je Kunde bei fairer Akzeptanz.`,
          score: 2,
          feedback: 'Solide kaufmännische Basis! Damit finanziert sich euer Wachstum gesund.',
          effects: { chosenPrice: idea.fairPrice, knowledge: 1 }
        },
        {
          id: 'high',
          label: `💎 Premium-Positionierung (${highPrice} €/Monat)`,
          desc: 'Hoher Umsatz pro Kopf — verlangt zügige Qualitätssteigerung.',
          score: 1,
          feedback: 'Mutiger Preis! Sorgt im Innovations-Labor rasch für passende Produktqualität.',
          effects: { chosenPrice: highPrice }
        }
      ]
    },
    {
      step: 4,
      title: 'Schritt 4/6 · Wettbewerbs-Schutzwall',
      question: `„Mitbewerber ${idea.rivalName} (${idea.rivalBoss}) beobachtet den Markt genau. Wie schützt ihr euch?“`,
      options: [
        {
          id: 'deep-workflow',
          label: '🤝 Enge Kundenbindung & tiefe Prozess-Verankerung',
          desc: 'Regelmäßiger Kunden-Dialog und exzellente Betreuung.',
          score: 2,
          feedback: 'Sehr klug: Echte Kundenbeziehungen kann kein Konkurrent über Nacht kopieren.',
          effects: { churnBonus: 0.015, knowledge: 1 }
        },
        {
          id: 'stealth',
          label: '🕵️ Jahrelang heimlich im stillen Kämmerlein entwickeln',
          desc: 'Erst veröffentlichen, wenn jedes Detail vergoldet ist.',
          score: 0,
          feedback: 'Riskant: Ohne echten Marktkontakt entwickelt man leicht am Bedarf vorbei.',
          effects: { hype: -4 }
        },
        {
          id: 'loud-marketing',
          label: '📡 Maximale Werbelautstärke',
          desc: 'Schnell Bekanntheit aufbauen.',
          score: 1,
          feedback: 'Bringt Aufmerksamkeit, muss aber durch Produktreife untermauert werden.',
          effects: { hype: 5 }
        }
      ]
    },
    {
      step: 5,
      title: 'Schritt 5/6 · Gewinnschwelle (Break-Even)',
      question: `„Rechenprobe für den Förderkredit: Eure Basis-Fixkosten betragen ${idea.fixedBase} €/Monat, der Deckungsbeitrag liegt bei rund ${contrib} € je Kunde. Ab wie vielen Kunden sind diese Grundkosten gedeckt?“`,
      options: [
        {
          id: 'too-low',
          label: `🧮 Schon ab ${Math.max(2, Math.round(exactBreakEven * 0.4))} Kunden`,
          desc: 'Optimistische Schätzung aus dem Bauch heraus.',
          score: 0,
          feedback: `Nicht ganz: ${idea.fixedBase} € geteilt durch ${contrib} € ergibt aufgerundet ${exactBreakEven} Kunden.`,
          effects: {}
        },
        {
          id: 'exact',
          label: `✅ Aufgerundet ${exactBreakEven} zahlende Kunden`,
          desc: `${idea.fixedBase} € Fixkosten ÷ ${contrib} € Stück-Deckungsbeitrag.`,
          score: 2,
          feedback: `Punktlandung! Ab ${exactBreakEven} Kunden trägt das Kerngeschäft die Basis-Fixkosten (+2 Wissen).`,
          effects: { knowledge: 2 }
        },
        {
          id: 'too-high',
          label: `📈 Erst ab ${exactBreakEven * 7} Kunden`,
          desc: 'Extrem vorsichtiger Sicherheitspuffer.',
          score: 1,
          feedback: `Für Personal und Wachstum später sinnvoll, für die reinen Grundkosten genügen aber schon ${exactBreakEven} Kunden.`,
          effects: { knowledge: 1 }
        }
      ]
    },
    {
      step: 6,
      title: 'Schritt 6/6 · Steuer- & Wachstums-Etappe',
      question: '„Welches Halbjahresziel tragt ihr in euren Finanz- und Steuerplan ein?“',
      options: [
        {
          id: 'solid-35',
          label: '🌱 Verlässliche 35 Stammkunden & saubere Buchführung',
          desc: 'Realistisch kalkuliert und steuerlich geordnet.',
          score: 2,
          feedback: 'Seriös und belastbar — das gibt Bestnoten im Kreditausschuss!',
          effects: { sixMonthGoal: 35, knowledge: 1 }
        },
        {
          id: 'ambitious-70',
          label: '🚀 Ehrgeizige 70 Kunden in 6 Monaten',
          desc: 'Sportlicher Wachstumskurs mit aktivem Vertrieb.',
          score: 2,
          feedback: 'Ambitioniert, aber stimmig hergeleitet!',
          effects: { sixMonthGoal: 70, hype: 4 }
        },
        {
          id: 'fantasy',
          label: '🦄 1 Million Kunden ohne Marketingbudget!',
          desc: 'Reines Wunschdenken.',
          score: 0,
          feedback: 'Dr. Thaler schmunzelt: Luftschlösser akzeptiert weder die Bank noch das Finanzamt.',
          effects: { sixMonthGoal: 400 }
        }
      ]
    }
  ];
}

// Alle 9 Raeume der Unternehmens-Zentrale (komplett eigene Namen & Charaktere!)
export const TOWER_ROOMS = [
  // 3. Etage
  {
    id: 'chef',
    floor: 3,
    col: 1,
    name: 'Vorstands-Atelier',
    pillColor: '#2563eb',
    icon: '🧭',
    image: './assets/room_chef.jpg',
    cropPos: '50% 54%',
    leadName: 'Klara Kante',
    leadRole: 'Preis- & Strategie-Leitung',
    leadKey: 'stratege',
    leadEmoji: '📊',
    leadBg: '#dbeafe',
    quote: 'Umsatz streichelt das Ego, aber Deckungsbeitrag und Nachsteuer-Gewinn sichern unsere Unabhängigkeit!',
    hotspots: [
      { emoji: '💻', x: 38, y: 52, tip: 'Live-Kalkulation: Schon +10 % Preis heben den Kundenwert (LTV) oft enorm an!' },
      { emoji: '🌿', x: 70, y: 48, tip: 'Ein gesunder Standort mit fairem Gewerbesteuer-Hebesatz spart im Gewinnfall zehntausende Euro.' }
    ]
  },
  {
    id: 'scale',
    floor: 3,
    col: 2,
    name: 'Expansions-Leitstand',
    pillColor: '#059669',
    icon: '🌐',
    image: './assets/room_scale.jpg',
    cropPos: '50% 50%',
    leadName: 'Tariq Tal',
    leadRole: 'Wachstums-Direktor',
    leadKey: 'expansion',
    leadEmoji: '🌐',
    leadBg: '#d1fae5',
    quote: 'Neue Ländermärkte vervielfachen den Zustrom — vergiss aber nie, Server- und Bürokapazitäten rechtzeitig mitzubauen!',
    hotspots: [
      { emoji: '🗺️', x: 35, y: 38, tip: 'Jeder erschlossene Auslandsmarkt erhöht dein organisches Nachfrage-Potenzial dauerhaft.' },
      { emoji: '🖧', x: 76, y: 54, tip: 'Server-Hardware lässt sich steuerlich abschreiben (AfA) und mindert deine Steuerlast!' }
    ]
  },
  {
    id: 'studio',
    floor: 3,
    col: 3,
    name: 'Medien-Deck',
    pillColor: '#7c3aed',
    icon: '🎬',
    image: './assets/room_studio.jpg',
    cropPos: '50% 52%',
    leadName: 'Nora Blitz',
    leadRole: 'Show- & PR-Produzentin',
    leadKey: 'medien',
    leadEmoji: '🎬',
    leadBg: '#ffe4e6',
    quote: 'Wer wagt, gewinnt Schlagzeilen: 50 % viraler Volltreffer, 30 % solider Pressebericht — 20 % charmantes Pannen-Risiko!',
    hotspots: [
      { emoji: '🎥', x: 46, y: 52, tip: 'Große Live-Aktionen bringen für schmales Budget oft mehr Marken-Strahlkraft als klassische Werbung.' },
      { emoji: '🚁', x: 78, y: 28, tip: 'Unsere Live-Drohne überträgt direkt auf ClipStrom und TrendFunk!' }
    ]
  },

  // 2. Etage
  {
    id: 'lab',
    floor: 2,
    col: 1,
    name: 'Innovations-Labor',
    pillColor: '#0284c7',
    icon: '⚙️',
    image: './assets/room_lab.jpg',
    cropPos: '50% 56%',
    leadName: 'Prof. Leo Funke',
    leadRole: 'Chef-Entwickler (CTO)',
    leadKey: 'technik',
    leadEmoji: '⚙️',
    leadBg: '#dcd7fe',
    quote: 'Jede Produktstufe senkt die Kündigungsrate! Und denk dran: Für F&E-Ausgaben kannst du in der Kanzlei 25 % Forschungszulage vom Finanzamt holen!',
    hotspots: [
      { emoji: '🔮', x: 48, y: 46, tip: 'Forschungs-Ausgaben fließen in deinen Fördertopf für die steuerfreie Forschungszulage!' },
      { emoji: '🤖', x: 70, y: 56, tip: 'KI-Paarprogrammierung spart massiv Zeit — mit gut geschulten KI-Spezialist:innen sinkt auch das Fehlerrisiko.' }
    ]
  },
  {
    id: 'hype',
    floor: 2,
    col: 2,
    name: 'Reichweiten-Studio',
    pillColor: '#0ea5e9',
    icon: '📡',
    image: './assets/room_hype.jpg',
    cropPos: '50% 52%',
    leadName: 'Mila Welle',
    leadRole: 'Marken-Chefin (CMO)',
    leadKey: 'reichweite',
    leadEmoji: '📡',
    leadBg: '#fae8ff',
    quote: 'Aufmerksamkeit kühlt jeden Monat um 10 Punkte ab. Gut ausgebildete Marketing-Profis im Team verstärken jede einzelne Kampagne!',
    hotspots: [
      { emoji: '💡', x: 35, y: 48, tip: 'Hohe Marken-Strahlkraft verbessert sowohl den Kundenzulauf als auch deine Firmenbewertung.' },
      { emoji: '📺', x: 66, y: 42, tip: 'Interessenten im Trichter verwandeln sich beim Monatswechsel in zahlende Abonnent:innen.' }
    ]
  },
  {
    id: 'people',
    floor: 2,
    col: 3,
    name: 'Talent- & Kultur-Lounge',
    pillColor: '#d97706',
    icon: '🤝',
    image: './assets/room_people.jpg',
    cropPos: '50% 54%',
    leadName: 'Samir Herz',
    leadRole: 'Personal- & Kultur-Leiter',
    leadKey: 'kultur',
    leadEmoji: '🤝',
    leadBg: '#fef3c7',
    quote: 'Hier ist niemand nur eine Nummer! Wähle Bewerber:innen gezielt aus, führe 1-on-1-Gespräche, bilde sie weiter und befördere sie bis zur Direktion!',
    hotspots: [
      { emoji: '🌱', x: 50, y: 36, tip: 'Weiterbildungen heben den individuellen Skill — ab Stufe Senior und Team-Lead steigt der gesamte Abteilungs-Bonus!' },
      { emoji: '🛋️', x: 76, y: 44, tip: 'Achte auf freie Schreibtische in deiner Immobilie (oder nutze Remote-/Hybrid-Modelle)!' }
    ]
  },

  // 1. Etage
  {
    id: 'cafe',
    floor: 1,
    col: 1,
    name: 'Dialog-Rösterei',
    pillColor: '#b45309',
    icon: '☕',
    image: './assets/room_cafe.jpg',
    cropPos: '50% 54%',
    leadName: 'Matteo Bohne',
    leadRole: 'Gastgeber & Kunden-Flüsterer',
    leadKey: 'roesterei',
    leadEmoji: '☕',
    leadBg: '#ffedd5',
    quote: 'Ein ehrliches Gespräch bei frisch geröstetem Espresso kostet 0 € — und liefert dir sofort echte Erstkunden und wertvolles Marktwissen!',
    hotspots: [
      { emoji: '☕', x: 38, y: 56, tip: 'Gerade in den ersten Monaten der schnellste Weg zu den ersten 10 Kunden.' },
      { emoji: '🥐', x: 64, y: 60, tip: 'Zufriedene Gäste erzählen im ganzen Viertel von eurer Idee.' }
    ]
  },
  {
    id: 'impact',
    floor: 1,
    col: 2,
    name: 'Gemeinwohl-Hof',
    pillColor: '#15803d',
    icon: '🌿',
    image: './assets/room_impact.jpg',
    cropPos: '50% 54%',
    leadName: 'Linnea Grün',
    leadRole: 'Nachhaltigkeits-Leiterin',
    leadKey: 'gemeinwohl',
    leadEmoji: '🌻',
    leadBg: '#dcfce7',
    quote: 'Dein GründerWerk-Index berechnet sich aus Vermögen × Gemeinwohl! Saubere Energie und faire Lieferketten sparen CO₂-Abgaben und heben deinen Multiplikator.',
    hotspots: [
      { emoji: '☀️', x: 42, y: 44, tip: 'Kombiniere grüne Betriebs-Standards mit einer energetisch sanierten eigenen Immobilie!' },
      { emoji: '🐝', x: 68, y: 60, tip: 'Hohe Gemeinwohl-Werte begeistern auch sinnorientierte Fachkräfte im Recruiting.' }
    ]
  },
  {
    id: 'bank',
    floor: 1,
    col: 3,
    name: 'Schatzkammer & Kanzlei',
    pillColor: '#4338ca',
    icon: '🏛️',
    image: './assets/room_bank.jpg',
    cropPos: '50% 54%',
    leadName: 'Dr. Henrik Thaler',
    leadRole: 'Finanz-, Steuer- & Immobilienkanzlei',
    leadKey: 'kanzlei',
    leadEmoji: '🏛️',
    leadBg: '#e0e7ff',
    quote: 'Hier laufen Kapital, Steuern und Immobilien zusammen: Nutze Verlustvorträge, Gebäude-Abschreibungen (AfA), kluge Standorte und saubere Beteiligungsverträge!',
    hotspots: [
      { emoji: '🧾', x: 34, y: 48, tip: 'Prüfe im Reiter „Steuern“ deinen Verlustvortrag, die Quartals-Vorauszahlung und deine Forschungszulage!' },
      { emoji: '🏗️', x: 72, y: 54, tip: 'Im Reiter „Immobilien“ kannst du größere Standorte mieten, per Hypothek kaufen oder Rendite-Objekte erwerben!' }
    ]
  }
];

export const ESG_MEASURES = [
  {
    id: 'greenPower',
    name: '⚡ 100 % Naturstrom & grüne Rechenzentren',
    monthlyCostPerCust: 0.5,
    fixedMonthlyCost: 120,
    co2ReductionPct: 0.25,
    impactBonus: 0.35,
    desc: 'Senkt Strom-Emissionen deutlich und bringt +0,35 Gemeinwohl-Faktor.'
  },
  {
    id: 'fairWages',
    name: '🤝 Sozialtarif & Weiterbildungsbudget',
    monthlyCostPerCust: 0,
    fixedMonthlyCost: 450,
    co2ReductionPct: 0.05,
    impactBonus: 0.4,
    desc: 'Stärkt soziale Wirkung (+0,40) und hebt jeden Monat die Team-Zufriedenheit.'
  },
  {
    id: 'ecoDesign',
    name: '♻️ Ressourcenschonendes Kreislauf-Design',
    monthlyCostPerCust: 1.1,
    fixedMonthlyCost: 200,
    co2ReductionPct: 0.28,
    impactBonus: 0.45,
    desc: 'Senkt Materialverbrauch und reduziert Kunden-Abwanderung (-1 % Churn).'
  },
  {
    id: 'cleanSupply',
    name: '🌱 Geprüfte regionale Lieferkette',
    monthlyCostPerCust: 1.7,
    fixedMonthlyCost: 300,
    co2ReductionPct: 0.32,
    impactBonus: 0.55,
    desc: 'Reduziert Lieferketten-Emissionen massiv (+0,55 Gemeinwohl-Faktor).'
  }
];

export const MILESTONES = [
  { id: 'm10cust', title: 'Gewinne deine ersten 10 Kunden', targetRoom: 'cafe', check: (s) => s.customers >= 10, rewardText: '+8 Strahlkraft & +1 Wissen', apply: (s) => { s.hype = Math.min(100, s.hype + 8); s.knowledge += 1; } },
  { id: 'm1krev', title: 'Erziele 1.000 € Monatsumsatz', targetRoom: 'hype', check: (s, m) => m.revenue >= 1000, rewardText: '+2.500 € Aufbauprämie', apply: (s) => { s.cash += 2500; } },
  { id: 'mhire1', title: 'Stelle deine erste Fachkraft persönlich ein', targetRoom: 'people', check: (s) => s.employees.length >= 1, rewardText: '+2.500 € Einstellungszuschuss', apply: (s) => { s.cash += 2500; } },
  { id: 'mlvl4', title: 'Entwickle dein Produkt auf Stufe 4', targetRoom: 'lab', check: (s) => s.productLevel >= 4, rewardText: '+10 Strahlkraft & +2 Wissen', apply: (s) => { s.hype = Math.min(100, s.hype + 10); s.knowledge += 2; } },
  { id: 'mpromo1', title: 'Bilde jemanden weiter oder sprich eine Beförderung aus', targetRoom: 'people', check: (s) => s.employees.some((e) => (e.coursesDone || []).length > 0 || e.seniority >= 1), rewardText: '+8 Strahlkraft & Top-Arbeitgeber-Ruf', apply: (s) => { s.hype = Math.min(100, s.hype + 8); } },
  { id: 'mprop', title: 'Beziehe ein größeres Büro oder kaufe eine Immobilie', targetRoom: 'bank', check: (s) => s.realEstate.hqId !== 'coworking' || s.realEstate.investmentProps.length > 0, rewardText: '+5.000 € Standort-Bonus', apply: (s) => { s.cash += 5000; } },
  { id: 'mimpact2', title: 'Erreiche mindestens 1,80x Gemeinwohl-Faktor', targetRoom: 'impact', check: (s, m) => m.impactMultiplier >= 1.8, rewardText: '+12 Strahlkraft', apply: (s) => { s.hype = Math.min(100, s.hype + 12); } },
  { id: 'mmvp', title: 'Erreiche Marktreife-Vorstufe (Produkt Stufe 11)', targetRoom: 'lab', check: (s) => s.productLevel >= 11, rewardText: '+12.000 € Innovationspreis', apply: (s) => { s.cash += 12000; } },
  { id: 'm1mval', title: 'Knacke 1 Mio. € Unternehmensbewertung', targetRoom: 'bank', check: (s, m) => m.valuation >= 1_000_000, rewardText: 'Verkauf & Angel-Club im Penthouse bereit!', apply: (s) => { s.knowledge += 3; } },
  { id: 'm5mval', title: 'Werde 5-Mio.-€-Wachstumschampion (Börsengang möglich!)', targetRoom: 'scale', check: (s, m) => m.valuation >= 5_000_000, rewardText: 'IPO / Börsengang freigeschaltet!', apply: (s) => { s.hype = Math.min(100, s.hype + 20); } }
];

export const RIVAL_RACES = [
  { id: 'r_25cust', label: 'Erste 25 Kunden', metric: 'customers', goal: 25, rewardCash: 3500 },
  { id: 'r_lvl5', label: 'Produkt Stufe 5', metric: 'productLevel', goal: 5, rewardCash: 5500 },
  { id: 'r_100cust', label: '100 aktive Kunden', metric: 'customers', goal: 100, rewardCash: 14000 },
  { id: 'r_lvl11', label: 'Produkt Stufe 11', metric: 'productLevel', goal: 11, rewardCash: 20000 },
  { id: 'r_1m', label: '1 Mio. € Bewertung', metric: 'valuation', goal: 1_000_000, rewardCash: 28000 },
  { id: 'r_500cust', label: 'Marktführerschaft (500 Kunden)', metric: 'customers', goal: 500, rewardCash: 65000 }
];

// Penthouse Meta-Spiel: Business-Angel-Startups & Stiftungs-Projekte
export const ANGEL_STARTUPS = [
  {
    id: 'algen-pack',
    name: 'AlgenFolie BioTech',
    sector: 'Verpackungs-Innovation',
    emoji: '🌿',
    ticket: 50000,
    equityPct: 12,
    riskLabel: 'Mittel · Hoher Gemeinwohl-Hebel',
    pitch: 'Essbare Schutzfolien aus Meeresalgen ersetzen Supermarkt-Plastik.'
  },
  {
    id: 'quanten-log',
    name: 'RoutenFuchs KI',
    sector: 'Logistik-Software',
    emoji: '🚚',
    ticket: 80000,
    equityPct: 10,
    riskLabel: 'Moderat · Starke B2B-Umsätze',
    pitch: 'Verhindert Leerfahrten im europäischen Güterverkehr in Echtzeit.'
  },
  {
    id: 'solar-ziegel',
    name: 'DachGlanz Solar',
    sector: 'Bau- & Energiewende',
    emoji: '🏠',
    ticket: 120000,
    equityPct: 14,
    riskLabel: 'Hoch · Enormes Exit-Potenzial',
    pitch: 'Denkmalgerechte Terrakotta-Dachziegel mit unsichtbaren Hochleistungs-Solarzellen.'
  },
  {
    id: 'lern-avatar',
    name: 'SprachBrücke',
    sector: 'Bildungs-Technologie',
    emoji: '🗣️',
    ticket: 40000,
    equityPct: 15,
    riskLabel: 'Niedrig · Stetige Dividende',
    pitch: 'Sprachtraining für Pflege- und Handwerksberufe mit hoher Vermittlungsquote.'
  }
];

export const LEGACY_PROJECTS = [
  {
    id: 'bildungswerk',
    name: '🎓 Freie Bildungs- & Gründerwerkstätten',
    minDonation: 100000,
    impactBonus: 0.45,
    desc: 'Stipendien und offene Werkstätten für Jugendliche unabhängig vom Elternhaus.'
  },
  {
    id: 'waldklima',
    name: '🌲 Moor- & Klimawald-Stiftung',
    minDonation: 250000,
    impactBonus: 0.75,
    desc: 'Dauerhafter Ankauf und Renaturierung europäischer Moore als natürliche CO₂-Speicher.'
  },
  {
    id: 'wohnraum',
    name: '🏘️ Genossenschaft für bezahlbares Wohnen',
    minDonation: 500000,
    impactBonus: 1.1,
    desc: 'Gemeinnütziger Wohnungsbau mit gedeckelten Mieten und Solar-Quartieren.'
  }
];

export const ACHIEVEMENTS = [
  { id: 'ach_founded', icon: '🐣', title: 'Handelsregister-Debüt', desc: 'Erste Kapitalgesellschaft (UG oder GmbH) eingetragen' },
  { id: 'ach_team5', icon: '🤝', title: 'Echte Führungskraft', desc: 'Mindestens 5 individuelle Mitarbeitende im Team' },
  { id: 'ach_lead', icon: '🎖️', title: 'Karriere-Schmiede', desc: 'Eine Person mindestens zum Team-Lead befördert' },
  { id: 'ach_landlord', icon: '🏗️', title: 'Substanz-Eigentümer:in', desc: 'Erste eigene Firmen- oder Rendite-Immobilie gekauft' },
  { id: 'ach_taxpro', icon: '🧾', title: 'Steuer-Meisterstück', desc: 'Forschungszulage oder Strategie-Steuerkanzlei genutzt' },
  { id: 'ach_million', icon: '💎', title: 'Millionen-Bewertung', desc: 'Unternehmenswert von 1.000.000 € überschritten' },
  { id: 'ach_angel', icon: '👼', title: 'Business Angel', desc: 'Eigenes Vermögen im Penthouse in Jung-Startups investiert' },
  { id: 'ach_green', icon: '🌍', title: 'Gemeinwohl-Vorbild', desc: 'Gemeinwohl-Faktor von mindestens 2,20x erreicht' }
];

export const WORLD_EVENTS = [
  {
    id: 'tax-audit',
    title: 'Ankündigung: Betriebsprüfung vom Finanzamt!',
    emoji: '🧾',
    category: 'Steuern & Buchführung',
    description: 'Eine Prüferin des Finanzamts möchte eure Belege, Bewirtungsquittungen und Vorsteuerabzüge der letzten Monate unter die Lupe nehmen.',
    choices: [
      {
        label: '📑 Steuerkanzlei mit sauberer Aufbereitung beauftragen (-1.800 €)',
        text: 'Alle Belege sitzen lückenlos! Die Prüferin lobt eure Ordnung (+2 Wissen, keine Nachzahlung).',
        fx: { cash: -1800, knowledge: 2 }
      },
      {
        label: '🗃️ Schuhkarton mit Quittungen selbst auf den Tisch stellen (0 €)',
        text: 'Einige Belege werden gestrichen — das Finanzamt setzt 3.200 € Steuernachzahlung fest.',
        fx: { cash: -3200, hype: -3 }
      }
    ]
  },
  {
    id: 'property-bargain',
    title: 'Nachbar-Eigentümer bietet Sonderkonditionen für Büroflächen',
    emoji: '🏢',
    category: 'Immobilien & Standort',
    description: 'Durch einen Auszug im Nachbargebäude könnt ihr euch einen Baukostenzuschuss und Ausbau-Rabatt sichern.',
    choices: [
      {
        label: '🔑 Option sichern & Gemeinschaftsfläche aufwerten (-3.000 €)',
        text: 'Euer Standort gewinnt an Attraktivität: +8 Strahlkraft und zufriedene Gesichter im Team!',
        fx: { cash: -3000, hype: 8, teamMorale: 10 }
      },
      {
        label: '✋ Aktuell kein Bedarf — Liquidität zusammenhalten',
        text: 'Vernünftige Kassen-Disziplin (+1 Wissen).',
        fx: { knowledge: 1 }
      }
    ]
  },
  {
    id: 'headhunter-attack',
    title: 'Abwerbe-Anruf bei euren Leistungsträger:innen!',
    emoji: '🧲',
    category: 'Personal & Bindung',
    description: 'Ein abwerbelustiger Konzern verspricht eurem Team hohe Wechselprämien.',
    choices: [
      {
        label: '🎉 Team-Anerkennungsprämie & Entwicklungs-Tag spendieren (-3.500 €)',
        text: 'Starker Zusammenhalt! Zufriedenheit im gesamten Team steigt um +14 und Stress sinkt!',
        fx: { cash: -3500, teamMorale: 14, teamStress: -10 }
      },
      {
        label: '🤝 1,5 % Mitarbeiter-Beteiligungspool (ESOP) auflegen',
        text: 'Echte Teilhabe wirkt stärker als jedes Abwerbeangebot (+16 Zufriedenheit, +0,12 Gemeinwohl)!',
        fx: { esopGive: 1.5, teamMorale: 16, impactAdd: 0.12 }
      }
    ]
  },
  {
    id: 'platform-clone',
    title: ' Großkonzern kündigt Konkurrenz-Modul an!',
    emoji: '🛡️',
    category: 'Wettbewerb',
    description: 'Ein internationaler Software-Riese stellt auf seiner Jahreskonferenz eine Funktion vor, die eurem Kernangebot ähnelt.',
    choices: [
      {
        label: '⚡ Qualitäts-Offensive & persönliche Kundenbetreuung (-2.200 €)',
        text: 'Eure Stammkundschaft bleibt euch treu und empfiehlt euren Service weiter (+8 Kunden, +2 Wissen)!',
        fx: { cash: -2200, customersAdd: 8, knowledge: 2 }
      },
      {
        label: '⏳ Abwarten, wie heiß die Suppe gegessen wird',
        text: 'Ein Teil der unentschlossenen Kundschaft wechselt (-12 % Kunden).',
        fx: { customersPct: -0.12 }
      }
    ]
  },
  {
    id: 'clipstrom-viral',
    title: 'Organischer viraler Beitrag auf ClipStrom!',
    emoji: '📹',
    category: 'Reichweite',
    description: 'Ein authentischer Einblick in euren Arbeitsalltag erreicht über Nacht hunderttausende Aufrufe!',
    choices: [
      {
        label: '🚀 Server-Kapazität & Onboarding kurzfristig verstärken (-3.200 €)',
        text: 'Ihr nutzt die Welle optimal aus: +20 zahlende Neukunden & +12 Strahlkraft!',
        fx: { cash: -3200, customersAdd: 20, hype: 12 }
      },
      {
        label: '📝 Interessenten geordnet auf Warteliste sammeln (0 €)',
        text: '+8 Direktkunden und +16 Interessenten im Trichter für nächsten Monat.',
        fx: { customersAdd: 8, funnelAdd: 16 }
      }
    ]
  },
  {
    id: 'dirty-contract',
    title: 'Lukrativer Auftrag mit fragwürdiger Ökobilanz',
    emoji: '🛢️',
    category: 'Werte-Kompass',
    description: 'Ein Großabnehmer bietet 30.000 € Sofortzahlung, verlangt dafür aber den Verzicht auf eure Umweltstandards.',
    choices: [
      {
        label: '💶 Auftrag unterschreiben (+30.000 € Umsatz)',
        text: 'Viel frische Liquidität (zu versteuern!), aber -0,28 Gemeinwohl-Faktor und Dämpfer im Team.',
        fx: { cash: 30000, impactAdd: -0.28, teamMorale: -8 }
      },
      {
        label: '🌿 Klar ablehnen und Haltung öffentlich begründen',
        text: '+0,20 Gemeinwohl-Faktor, +10 Strahlkraft und stolze Mitarbeitende!',
        fx: { impactAdd: 0.2, hype: 10, teamMorale: 8 }
      }
    ]
  },
  {
    id: 'immo-kfw-window',
    sector: 'immo',
    title: 'KfW öffnet Sonder-Fördertopf für klimafreundlichen Wohnungsbau!',
    emoji: '☀️',
    category: 'Förderung & Energie',
    description: 'Die KfW stellt kurzfristig zusätzliche Zuschüsse für serielle Wärmepumpen-Sanierungen und Mieterstrom-Dächer bereit.',
    choices: [
      {
        label: '📋 Sofort Förderantrag & Energiekonzept einreichen (-2.500 € Planung)',
        text: 'Antrag bewilligt! +18.000 € Zuschuss-Gutschein in die Kasse, +0,18 Gemeinwohl & +2 Wissen!',
        fx: { cash: 15500, impactAdd: 0.18, knowledge: 2 }
      },
      {
        label: '⏳ Auf das nächste Quartal verschieben (0 €)',
        text: 'Der Fördertopf ist rasch ausgeschöpft — ihr spart Planungskosten, nehmt aber Erfahrung mit (+1 Wissen).',
        fx: { knowledge: 1 }
      }
    ]
  },
  {
    id: 'immo-ezb-rate',
    sector: 'immo',
    title: 'EZB signalisiert Zinsbewegung am Pfandbriefmarkt!',
    emoji: '🏦',
    category: 'Immobilienfinanzierung',
    description: 'Eure Hausbank bietet euch an, ein Forward-Darlehen zu sichern oder freie Liquidität für einen Off-Market-Schnäppchenankauf bereitzuhalten.',
    choices: [
      {
        label: '🛡️ Zins-Sicherungs-Beratung & Bank-Rating schärfen (-1.800 €)',
        text: 'Euer Bank-Rating steigt spürbar: +12 Strahlkraft bei Finanzierern & +2 Wissen!',
        fx: { cash: -1800, hype: 12, knowledge: 2 }
      },
      {
        label: '🤝 Direkt mit lokalen Sparkassen neue Objektlinien aushandeln (0 €)',
        text: 'Die Regionalbank öffnet neue Türen: +10 Interessenten & +1 Wissen!',
        fx: { funnelAdd: 10, knowledge: 1 }
      }
    ]
  },
  {
    id: 'immo-mieter-beirat',
    sector: 'immo',
    title: 'Stadtteil-Initiative lobt bezahlbaren sanierten Wohnraum',
    emoji: '🏘️',
    category: 'Quartier & Mietrecht',
    description: 'Ein lokaler Mieterbeirat und die Stadtverwaltung laden euch zu einem runden Tisch über sozialverträgliche Sanierungen ein.',
    choices: [
      {
        label: '💚 Teilnehmen & transparente Nebenkosten-Garantie zusagen (-1.200 €)',
        text: 'Hervorragender Ruf bei Stadt & Eigentümern: +0,24 Gemeinwohl, +10 Strahlkraft & +6 Verwaltungsmandate!',
        fx: { cash: -1200, impactAdd: 0.24, hype: 10, customersAdd: 6 }
      },
      {
        label: '📄 Schriftliche Stellungnahme senden (0 €)',
        text: 'Sachlich und professionell (+0,08 Gemeinwohl, +1 Wissen).',
        fx: { impactAdd: 0.08, knowledge: 1 }
      }
    ]
  }
];

export const GLOSSARY = {
  startup: {
    term: 'Wachstums-Unternehmen (Startup)',
    text: 'Ein junges Unternehmen mit skalierbarem Geschäftsmodell, das durch Technologie und kluge Prozesse überproportional wachsen kann.'
  },
  runway: {
    term: 'Liquiditäts-Reichweite (Runway)',
    text: 'Gibt an, wie viele Monate deine flüssigen Mittel bei aktuellem monatlichem Verlust noch ausreichen. Spätestens unter 4 Monaten solltest du gegensteuern!'
  },
  churn: {
    term: 'Kunden-Abwanderung (Churn)',
    text: 'Anteil deiner Kundschaft, der pro Monat kündigt. Höhere Produktreife und gut geschulte Kundenbetreuer:innen senken diese Quote stark.'
  },
  ltv: {
    term: 'Kundenwert (Lifetime Value · LTV)',
    text: 'Der gesamte Deckungsbeitrag, den ein durchschnittlicher Kunde oder eine Mieteinheit über die gesamte Vertragsdauer einbringt (Deckungsbeitrag ÷ Kündigungsrate).'
  },
  gewerbesteuer: {
    term: 'Gewerbesteuer & Hebesatz',
    text: 'Jede Gemeinde legt ihren eigenen Gewerbesteuer-Hebesatz fest (z. B. 310 % im Technologie-Park vs. 460 % in der Metropole). Zusammen mit 15 % Körperschaftsteuer + Soli bestimmt er deine Steuerlast auf Gewinne!'
  },
  verlustvortrag: {
    term: 'Steuerlicher Verlustvortrag',
    text: 'Anlaufverluste deiner Gründungsmonate gehen steuerlich nicht verloren! Sie werden gesammelt und automatisch mit deinen späteren ersten Gewinnen verrechnet, sodass du anfangs 0 € Ertragsteuer zahlst.'
  },
  afa: {
    term: 'Abschreibung (AfA)',
    text: 'Absetzung für Abnutzung: Kaufst du eine eigene Büro- oder Rendite-Immobilie oder Server, mindert der jährliche Wertverzehr (z. B. 3 % Gebäude-AfA) deinen steuerpflichtigen Gewinn — du sparst legal Steuern!'
  },
  forschungszulage: {
    term: 'Steuerliche Forschungszulage',
    text: 'Staatliche Förderung für Forschung & Entwicklung: Bis zu 25 % deiner förderfähigen Entwicklungsausgaben aus dem Innovations-Labor kannst du dir in der Kanzlei erstatten lassen!'
  },
  hypothek: {
    term: 'Immobilien-Hypothek',
    text: 'Beim Immobilienkauf zahlst du meist 20 % Eigenkapital aus der Firmenkasse; 80 % finanziert ein langfristiges Immobiliendarlehen. Du sparst sofort die Miete und baust echtes Sachvermögen auf.'
  },
  captable: {
    term: 'Gesellschafter-Struktur (Cap Table)',
    text: 'Zeigt die Eigentumsverteilung zwischen dir, deinem Mitarbeiter-Pool (ESOP) und externen Kapitalgeber:innen.'
  },
  bewertung: {
    term: 'Unternehmensbewertung',
    text: 'Berechnet sich aus Jahresumsatz × Branchen-Multiple × Wachstumsfaktor × Marge × Strahlkraft zuzüglich Netto-Immobilienvermögen und Kasse.'
  },
  liqpref: {
    term: 'Erlösvorzug (Liquidation Preference)',
    text: 'Vorsicht im Beteiligungsvertrag! Bei einem „1x“ oder „2x“ Erlösvorzug erhält der Investor beim Verkauf zuerst das 1- bzw. 2-Fache seines Einsatzes vorab, bevor der Rest nach Prozenten verteilt wird.'
  },
  impact: {
    term: 'Gemeinwohl-Faktor',
    text: 'Misst deine ökologische und soziale Wirkung (Energie, Lieferkette, faire Arbeitsmodelle, grüne Immobilien & Stiftung). Dein Gesamtindex ist: Vermögen × Gemeinwohl!'
  },
  exit: {
    term: 'Unternehmensverkauf & Börsengang (IPO)',
    text: 'Beim Verkauf (Exit) oder Börsengang (IPO ab 5 Mio. € Bewertung) realisierst du deinen Anteil am Unternehmenswert als persönliches Vermögen — und kannst damit im Penthouse zum Business Angel oder Stifter werden!'
  },
  nebenerwerb: {
    term: 'Nebenerwerbsgründung (Angestelltenverhältnis)',
    text: 'Gründest du neben deinem Hauptberuf, sichert dein Gehalt deine privaten Lebenshaltungskosten und füllt dein Erspartes. Wichtig: Nebentätigkeit beim Arbeitgeber anzeigen, Arbeitszeit strikt trennen und Konkurrenzverbot beachten!'
  },
  gruendungszuschuss: {
    term: 'Gründungszuschuss & Sperrzeit',
    text: 'Beim Wechsel in die Vollzeit-Selbstständigkeit muss dein Privatkonto (oder ein Geschäftsführer-Gehalt) deine Lebenshaltung tragen. Mit tragfähigem Konzept überbrückt ein 6-monatiger Gründungszuschuss (+1.500 €/Mon.) den Übergang!'
  },
  dienstwagen: {
    term: '0,25-%-Regelung beim Elektro-Dienstwagen',
    text: 'Übernimmt deine GmbH/UG das Leasing eines Elektro-Dienstwagens, sind die Kosten volle Betriebsausgabe (steuermindernd!), während du privat nur 0,25 % des Listenpreises als geldwerten Vorteil versteuern musst.'
  },
  iab: {
    term: 'Investitionsabzugsbetrag (IAB · § 7g EStG)',
    text: 'Erlaubt wachsenden Unternehmen, für künftige Investitionen vorab Gewinn steuerfrei in eine Investitionsrücklage einzustellen — senkt sofort deine aktuelle Quartals-Steuerlast!'
  },
  roas: {
    term: 'ROAS & Kanal-Steuerung im Marketing',
    text: 'Return on Ad Spend: Zeigt, wie viel Umsatz jeder investierte Werbe-Euro einspielt. Durch geschickte Verteilung deines Monatsbudgets auf Suche, Social, B2B und Bestandskunden plus A/B-Tests sinkt dein CAC spürbar.'
  },
  vvgmbh: {
    term: 'Vermögensverwaltende Immobilien-GmbH (§ 9 Nr. 1 GewStG)',
    text: 'Riesiger Steuerhebel in der Immobilienwirtschaft: Verwaltet eine GmbH ausschließlich eigenen Grundbesitz, entfällt die Gewerbesteuer komplett (0 % GewSt — nur 15,825 % KSt + Soli!). Achtung: Mehr als 3 Objektverkäufe in 5 Jahren („gewerblicher Grundstückshandel“) gefährden dieses Privileg ohne getrennte Holding-Struktur!'
  },
  mabv: {
    term: 'MaBV-Vorvertrieb & Bauträgerfinanzierung',
    text: 'Nach der Makler- und Bauträgerverordnung (MaBV) zahlen Erwerber nach Baufortschritt. Banken geben den Baukredit für Neubauprojekte in der Praxis meist erst frei, wenn mindestens ~30 % der Einheiten vorverkauft oder fest vorvermietet sind!'
  },
  dscr: {
    term: 'DSCR (Kapitaldienstfähigkeit)',
    text: 'Debt Service Coverage Ratio: Verhältnis aus Netto-Mieteinnahmen (nach Bewirtschaftungskosten) zu Zins + Tilgung. Banken verlangen für neue Objektfinanzierungen in der Regel einen DSCR von mindestens 1,15x bis 1,25x.'
  },
  sonderafa: {
    term: 'Sonder-AfA (§ 7b EStG) & Restnutzungsdauer-Gutachten',
    text: 'Für energieeffizienten Wohnungsneubau (§ 7b EStG: 5 % degressive/Sonder-AfA) oder sanierungsbedürftige Altbauten (Gutachten über kürzere Restnutzungsdauer: z. B. 4 % statt 2 % AfA) lässt sich die Steuerlast legal drastisch senken!'
  }
};

export const WEEKLY_CHALLENGE = {
  code: 'WOCHE-49',
  title: 'Wochen-Meisterschaft: Das grüne Bau- & PropTech-Wunder',
  ideaId: 'immo-dev',
  companyName: 'QuartierZukunft',
  archetypeId: 'bilanz-stratege',
  desc: 'Gleiche Startbedingungen für alle Teilnehmenden: Baue ein Immobilien-Startup mit kluger Steuer- und Standortstrategie zum Marktführer auf!'
};
