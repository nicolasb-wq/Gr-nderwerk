// Ultimativer Lebens- & Startup-Weg (14 -> 85+ Jahre)
// Komplettes Lebenszyklus-Modul: Schule, Elternhaus, Nebenjobs, Jugend-Startups,
// Vorlieben, 13 moderne Berufe, Ausbildung/Studium, Gesundheit, mitwachsende Kinder,
// Rente, Unternehmens-Nachfolge, Biografie-Chronik & Naechste Generation.

import { clamp } from './prng.js';

export const LIFECYCLE_DIFFICULTIES = [
  {
    id: 'relaxed',
    name: '🌿 Entspannt (Sandbox)',
    short: 'Entspannt',
    desc: 'Milde Konsequenzen, schnellerer Noten- und Sparfortschritt, kein vorzeitiges Scheitern — ideal zum Ausprobieren.',
    gradeDecay: 0.04,
    payMult: 1.2,
    stressMult: 0.7,
    ncTolerance: 0.3,
    hardFail: false
  },
  {
    id: 'realistic',
    name: '⚖️ Realistisch (Standard)',
    short: 'Realistisch',
    desc: 'Spürbare Konsequenzen (NC, Blauer Brief, Eltern-Regeln, Burnout-Pause), aber immer konstruktive Auswege wie 2. Bildungsweg & TMS.',
    gradeDecay: 0.08,
    payMult: 1.0,
    stressMult: 1.0,
    ncTolerance: 0.0,
    hardFail: false
  },
  {
    id: 'hardcore',
    name: '🔥 Hardcore (Echtes Risiko)',
    short: 'Hardcore',
    desc: 'Strenge Noten, straffer NC, echte Schulden- & Gesundheitsrisiken — falsche Entscheidungen können den Lebensweg hart ausbremsen.',
    gradeDecay: 0.13,
    payMult: 0.88,
    stressMult: 1.35,
    ncTolerance: -0.1,
    hardFail: true
  }
];

export const SCHOOL_SUBJECTS = [
  { id: 'math_it', name: 'Mathe & Informatik', emoji: '🧮', interest: 'tech' },
  { id: 'languages', name: 'Sprachen & Kommunikation', emoji: '🗣️', interest: 'law_science' },
  { id: 'science', name: 'Naturwiss. & Gesundheit', emoji: '🔬', interest: 'health' },
  { id: 'econ_law', name: 'Wirtschaft, Politik & Recht', emoji: '📊', interest: 'business' },
  { id: 'craft_art', name: 'Kunst, Technik & Praxis', emoji: '🎨', interest: 'craft' }
];

export const SCHOOL_DEGREES = [
  { id: 'none', rank: 0, label: 'Noch in der Schule', short: 'Kein Abschluss', minGradeClass: 8 },
  { id: 'hauptschule', rank: 1, label: 'Hauptschulabschluss', short: 'Hauptschule', minGradeClass: 9 },
  { id: 'realschule', rank: 2, label: 'Mittlere Reife (Realschulabschluss)', short: 'Mittlere Reife', minGradeClass: 10 },
  { id: 'fachabi', rank: 3, label: 'Fachabitur (Fachhochschulreife)', short: 'Fachabitur', minGradeClass: 12 },
  { id: 'abitur', rank: 4, label: 'Allgemeine Hochschulreife (Abitur)', short: 'Abitur', minGradeClass: 13 }
];

export const INTEREST_AREAS = [
  { id: 'tech', name: 'Tech & KI', emoji: '💻' },
  { id: 'creative', name: 'Kreativität & Medien', emoji: '🎨' },
  { id: 'health', name: 'Mensch & Gesundheit', emoji: '🩺' },
  { id: 'business', name: 'Wirtschaft & Immobilien', emoji: '💼' },
  { id: 'craft', name: 'Handwerk, Bau & Energie', emoji: '🔧' },
  { id: 'law_science', name: 'Recht, Gesellschaft & Forschung', emoji: '⚖️' }
];

export const SCHOOL_CLUBS = [
  { id: 'tech-ag', name: 'Robotik- & Coding-AG', emoji: '🤖', interest: 'tech', subject: 'math_it', desc: 'Stärkt Mathe/IT und Tech-Vorliebe jeden Monat.' },
  { id: 'schuelerfirma', name: 'Schülerfirma-AG', emoji: '🚀', interest: 'business', subject: 'econ_law', desc: 'Trainiert Buchhaltung, Kundenkontakt & Gründer-Denken.' },
  { id: 'sani-ag', name: 'Schulsanitätsdienst', emoji: '🩹', interest: 'health', subject: 'science', desc: 'Erste Hilfe, Verantwortung & Bonus für Medizin/Pflege.' },
  { id: 'zeitung-ag', name: 'Schülerzeitung & Podcast-AG', emoji: '🎙️', interest: 'creative', subject: 'languages', desc: 'Stärkt Sprachen, Medienkompetenz und Strahlkraft.' },
  { id: 'maker-ag', name: 'Werkstatt-, Holz- & 3D-Druck-AG', emoji: '🛠️', interest: 'craft', subject: 'craft_art', desc: 'Praktisches Bauen, Solar-Modelle & Handwerkskunst.' },
  { id: 'sprecher', name: 'Klassensprecher:in / SV', emoji: '🗳️', interest: 'law_science', subject: 'econ_law', desc: 'Verhandlungsgeschick, Sozialkompetenz & Stipendien-Plus.' }
];

export const YOUTH_SIDE_JOBS = [
  {
    id: 'dog-walk',
    name: 'Hunde ausführen & Tiersitting',
    emoji: '🐕',
    minAge: 14,
    maxAge: 21,
    zone: 'Nachbarschaft',
    monthlyPay: 120,
    energyCost: 6,
    interest: 'health',
    happinessDelta: 3,
    impactAdd: 0.01,
    desc: 'Bewegung an der frischen Luft bei Nachbar:innen — flexibel nach der Schule.'
  },
  {
    id: 'garden-help',
    name: 'Rasenmähen, Garten & Schneeschippen',
    emoji: '🌿',
    minAge: 14,
    maxAge: 22,
    zone: 'Nachbarschaft',
    monthlyPay: 165,
    energyCost: 10,
    interest: 'craft',
    happinessDelta: 1,
    impactAdd: 0.01,
    desc: 'Körperliche Arbeit in der Nachbarschaft — zahlt sich gut aus und hält fit.'
  },
  {
    id: 'senior-tech',
    name: 'Smartphone- & PC-Hilfe für Senior:innen',
    emoji: '💻',
    minAge: 14,
    maxAge: 24,
    zone: 'Nachbarschaft',
    monthlyPay: 195,
    energyCost: 7,
    interest: 'tech',
    happinessDelta: 3,
    impactAdd: 0.02,
    desc: 'WLAN einrichten, Fotos sichern & Apps erklären — sehr beliebt und gut bezahlt!'
  },
  {
    id: 'newspaper',
    name: 'Wochenblatt & Flyer austragen',
    emoji: '📰',
    minAge: 14,
    maxAge: 19,
    zone: 'Stadtteil',
    monthlyPay: 135,
    energyCost: 9,
    interest: 'business',
    happinessDelta: -1,
    impactAdd: 0,
    desc: 'Fester Verdienst jeden Samstag, egal bei welchem Wetter.'
  },
  {
    id: 'tutoring',
    name: 'Nachhilfe für jüngere Schüler:innen',
    emoji: '📖',
    minAge: 14,
    maxAge: 26,
    zone: 'Schule',
    monthlyPay: 230,
    minGpaMax: 2.5,
    energyCost: 8,
    interest: 'law_science',
    happinessDelta: 2,
    gradeBonus: 0.06,
    impactAdd: 0.02,
    desc: 'Voraussetzung: Gesamtschnitt ≤ 2,5. Festigt gleichzeitig dein eigenes Schulwissen!'
  },
  {
    id: 'bakery-cafe',
    name: 'Aushilfe in Bäckerei / Café / Eisdiele',
    emoji: '🥐',
    minAge: 15,
    maxAge: 26,
    zone: 'Innenstadt',
    monthlyPay: 360,
    energyCost: 13,
    interest: 'business',
    happinessDelta: 0,
    impactAdd: 0,
    desc: 'Ab 15 Jahren: Kundenkontakt, Kasse & Teamarbeit in der Stadt.'
  },
  {
    id: 'bike-shop',
    name: 'Aushilfe Fahrrad- & Technikwerkstatt',
    emoji: '🚲',
    minAge: 15,
    maxAge: 26,
    zone: 'Innenstadt',
    monthlyPay: 410,
    energyCost: 14,
    interest: 'craft',
    happinessDelta: 2,
    impactAdd: 0.02,
    desc: 'Ab 15 Jahren: Bremsen, E-Bikes & Löten — starkes Plus für Handwerk & Technik.'
  },
  {
    id: 'local-social',
    name: 'Social-Media- & Web-Minijob für lokale Läden',
    emoji: '📱',
    minAge: 16,
    maxAge: 28,
    zone: 'Stadt / Digital',
    monthlyPay: 538,
    energyCost: 12,
    interest: 'creative',
    happinessDelta: 3,
    impactAdd: 0.01,
    desc: 'Ab 16 Jahren (volle 538-€-Minijob-Grenze!): Betreue Instagram & Website für lokale Betriebe.'
  },
  {
    id: 'werkstudent',
    name: 'Werkstudenten-Job / Fach-Aushilfe',
    emoji: '🏢',
    minAge: 18,
    maxAge: 32,
    zone: 'Unternehmen',
    monthlyPay: 980,
    energyCost: 16,
    interest: 'business',
    happinessDelta: 1,
    impactAdd: 0.01,
    desc: 'Ab 18 Jahren (in Studium/Ausbildung): Starkes Gehalt & wertvolle Berufserfahrung!'
  }
];

export const YOUTH_STARTUPS = [
  {
    id: 'indie-apps',
    name: 'Indie-Game & Mini-App-Studio',
    emoji: '🎮',
    setupCost: 350,
    basePrice: 12,
    interest: 'tech',
    mapsToBigIdea: 'ki-suite',
    defaultCompany: 'PixelSchmiede Labs',
    desc: 'Entwickle kleine Games, Schulplaner-Apps, Discord-Bots & nützliche KI-Lernhilfen.'
  },
  {
    id: 'creator-studio',
    name: 'Creator-, Schnitt- & Design-Werkstatt',
    emoji: '🎨',
    setupCost: 400,
    basePrice: 45,
    interest: 'creative',
    mapsToBigIdea: 'lern-schmiede',
    defaultCompany: 'KlickWerk Studio',
    desc: 'Produziere Thumbnails, Kurzvideos, Logos & Websites für Creator:innen und lokale Läden.'
  },
  {
    id: 'repair-3d',
    name: '3D-Druck-, Handy-Repair- & Sneaker-Lab',
    emoji: '🔧',
    setupCost: 550,
    basePrice: 38,
    interest: 'craft',
    mapsToBigIdea: 'mehrweg-netz',
    defaultCompany: 'ReForm Werkstatt',
    desc: 'Repariere Displays, drucke Ersatzteile in 3D oder restauriere Vintage-Sneaker.'
  },
  {
    id: 'kiez-snacks',
    name: 'Kiez-Snack-, Limo- & Event-Stand',
    emoji: '🍪',
    setupCost: 450,
    basePrice: 9,
    interest: 'business',
    mapsToBigIdea: 'kultur-food',
    defaultCompany: 'KiezGenuss Manufaktur',
    desc: 'Verkaufe gesunde Snacks & handgemachte Limos auf Schulfesten, Märkten & Sport-Events.'
  },
  {
    id: 'tutor-net',
    name: 'Schüler-Nachhilfe- & Lernzettel-Netz',
    emoji: '📚',
    setupCost: 250,
    basePrice: 18,
    interest: 'law_science',
    mapsToBigIdea: 'lern-schmiede',
    defaultCompany: 'LernFunk Akademie',
    desc: 'Vermittle Schüler-Nachhilfe und verkaufe geprüfte Lernpakete & digitale Karteikarten.'
  },
  {
    id: 'kiez-eco',
    name: 'Kiez-Eco & Balkonkraftwerk-Check',
    emoji: '🌱',
    setupCost: 420,
    basePrice: 35,
    interest: 'craft',
    mapsToBigIdea: 'energie-netz',
    defaultCompany: 'KiezSolar & Grün',
    desc: 'Biete E-Bike-Checks, Garten-Abos & Stromspar-/Balkonkraftwerk-Beratung im Viertel an.'
  }
];

export const MODERN_CAREERS = [
  {
    id: 'solar-elektroniker',
    name: 'Elektroniker:in für Energie & Solar',
    emoji: '⚡',
    pathType: 'ausbildung',
    minDegree: 'hauptschule',
    maxGpa: 3.4,
    keySubjects: ['math_it', 'craft_art'],
    interest: 'craft',
    trainingMonths: 36,
    traineeSalary: 1180,
    entrySalary: 3500,
    topSalary: 5900,
    canMeister: true,
    perkLabel: '-15 % Sanierungs- & Baukosten in Immobilien & GreenTech',
    perkCode: 'craft_reno_discount',
    recommendedIdea: 'energie-netz',
    desc: 'Photovoltaik, Wärmepumpen & Smart-Grids — enorm gefragt, krisensicher und super Sprungbrett zum Meisterbetrieb.'
  },
  {
    id: 'fachinformatiker',
    name: 'KI- & Software-Entwickler:in',
    emoji: '💻',
    pathType: 'ausbildung_or_uni',
    minDegree: 'realschule',
    maxGpa: 2.6,
    keySubjects: ['math_it'],
    interest: 'tech',
    trainingMonths: 36,
    traineeSalary: 1280,
    entrySalary: 4400,
    topSalary: 8200,
    canMeister: false,
    perkLabel: 'Startet Tech-Startups auf Produktstufe 3 & -15 % Entwicklungskosten',
    perkCode: 'tech_dev_boost',
    recommendedIdea: 'ki-suite',
    desc: 'Ob über Fachinformatik-Ausbildung oder Informatik-Studium: Baue Apps, Cloud-Systeme & KI-Agenten.'
  },
  {
    id: 'pflegefachkraft',
    name: 'Pflegefachkraft / Notfallsanitäter:in',
    emoji: '🩺',
    pathType: 'ausbildung',
    minDegree: 'realschule',
    maxGpa: 3.1,
    keySubjects: ['science'],
    interest: 'health',
    trainingMonths: 36,
    traineeSalary: 1380,
    entrySalary: 3750,
    topSalary: 5400,
    canMeister: false,
    givesMedBonus: true,
    perkLabel: '+0,25x Gemeinwohl-Faktor & +0,5 Notenbonus für späteres Medizinstudium',
    perkCode: 'health_impact_boost',
    recommendedIdea: 'pflege-sensorik',
    desc: 'Sinnstiftender Kernberuf unserer Gesellschaft — direkt stark vergütet in der Ausbildung und ideales Sprungbrett für Medizin.'
  },
  {
    id: 'medizin',
    name: 'Ärztin / Arzt (Humanmedizin)',
    emoji: '🏥',
    pathType: 'uni',
    minDegree: 'abitur',
    maxGpa: 1.3,
    tmsHelps: true,
    keySubjects: ['science', 'math_it'],
    interest: 'health',
    trainingMonths: 60,
    traineeSalary: 0,
    entrySalary: 5600,
    topSalary: 11800,
    canMeister: false,
    perkLabel: '+25 % Nachfrage & Vertrauensbonus bei Gesundheits-Startups',
    perkCode: 'med_trust_boost',
    recommendedIdea: 'gesund-puls',
    desc: 'Strenger NC (≤ 1,3) — aber auch mit TMS-Test (+0,6) oder vorheriger Pflege-Ausbildung (+0,5) realistisch erreichbar!'
  },
  {
    id: 'immobilienkauf',
    name: 'Immobilienkauffrau / -mann',
    emoji: '🏘️',
    pathType: 'ausbildung',
    minDegree: 'realschule',
    maxGpa: 2.7,
    keySubjects: ['econ_law', 'math_it'],
    interest: 'business',
    trainingMonths: 36,
    traineeSalary: 1220,
    entrySalary: 3650,
    topSalary: 7200,
    canMeister: true,
    perkLabel: 'Bessere Bankkonditionen & Off-Market-Zugang im Immobilien-Unternehmen',
    perkCode: 'immo_pro_boost',
    recommendedIdea: 'immo-bestand',
    desc: 'Lerne Mietrecht, Objektbewertung, Finanzierung & Verwaltung von der Pike auf — perfekt fürs eigene Immobilien-Imperium.'
  },
  {
    id: 'architektur-bau',
    name: 'Architekt:in / Nachhaltiges Bauen',
    emoji: '🏗️',
    pathType: 'uni',
    minDegree: 'fachabi',
    maxGpa: 2.4,
    keySubjects: ['craft_art', 'math_it'],
    interest: 'craft',
    trainingMonths: 48,
    traineeSalary: 0,
    entrySalary: 4300,
    topSalary: 8100,
    canMeister: false,
    perkLabel: '+12 % Bauträger-Marge & höherer Vorvertrieb bei Neubauprojekten',
    perkCode: 'arch_dev_boost',
    recommendedIdea: 'immo-dev',
    desc: 'Entwirf klimaneutrale Holz-Hybrid-Quartiere, saniere Altbauten und gestalte lebenswerte Städte.'
  },
  {
    id: 'ux-game-design',
    name: 'UX-/Game-Designer:in & Digital Media',
    emoji: '🎨',
    pathType: 'ausbildung_or_uni',
    minDegree: 'realschule',
    maxGpa: 2.9,
    keySubjects: ['craft_art', 'languages'],
    interest: 'creative',
    trainingMonths: 36,
    traineeSalary: 1080,
    entrySalary: 3500,
    topSalary: 6600,
    canMeister: false,
    perkLabel: '+25 % Strahlkraft & Marketing-Effizienz in eigenen Unternehmen',
    perkCode: 'creative_hype_boost',
    recommendedIdea: 'lern-schmiede',
    desc: 'Gestalte Interfaces, Spielewelten, Marken und virale Kampagnen für digitale Produkte.'
  },
  {
    id: 'wirtschaftsrecht',
    name: 'Wirtschafts- & IT-Jurist:in',
    emoji: '⚖️',
    pathType: 'uni',
    minDegree: 'abitur',
    maxGpa: 1.9,
    keySubjects: ['languages', 'econ_law'],
    interest: 'law_science',
    trainingMonths: 54,
    traineeSalary: 0,
    entrySalary: 5300,
    topSalary: 10800,
    canMeister: false,
    perkLabel: '-40 % Rechts-/Gründungskosten & stärkerer Schutz bei Vertragsfallen',
    perkCode: 'law_shield_boost',
    recommendedIdea: 'cyber-abwehr',
    desc: 'Begleite Verträge, Datenschutz, KI-Regulierung und Millionen-Deals als Volljurist:in.'
  },
  {
    id: 'psychologie',
    name: 'Psycholog:in & Organisations-Coach',
    emoji: '🧠',
    pathType: 'uni',
    minDegree: 'abitur',
    maxGpa: 1.6,
    tmsHelps: true,
    keySubjects: ['science', 'languages'],
    interest: 'health',
    trainingMonths: 48,
    traineeSalary: 0,
    entrySalary: 4200,
    topSalary: 7400,
    canMeister: false,
    perkLabel: '-30 % Team-Stress & deutlich höhere Mitarbeiter-Motivation',
    perkCode: 'psych_team_boost',
    recommendedIdea: 'gesund-puls',
    desc: 'Verstehe Menschen, begleite Therapie oder führe Teams gesund durch starke Wachstumsphasen.'
  },
  {
    id: 'steuer-fintech',
    name: 'Steuerberater:in / FinTech-Analyst:in',
    emoji: '📊',
    pathType: 'dual',
    minDegree: 'fachabi',
    maxGpa: 2.4,
    keySubjects: ['econ_law', 'math_it'],
    interest: 'business',
    trainingMonths: 36,
    traineeSalary: 1480,
    entrySalary: 4900,
    topSalary: 9800,
    canMeister: false,
    perkLabel: '-15 % Fixkosten & eingebautes Profi-Steuerwissen für eigene Firmen',
    perkCode: 'tax_master_boost',
    recommendedIdea: 'gruen-konto',
    desc: 'Duales Studium mit Gehalt ab Tag 1: Meistere Bilanzen, Holding-Strukturen und moderne Finanzprodukte.'
  },
  {
    id: 'food-innovation',
    name: 'Food-Entwickler:in & Grüne Gastronomie',
    emoji: '🍳',
    pathType: 'ausbildung',
    minDegree: 'hauptschule',
    maxGpa: 3.6,
    keySubjects: ['craft_art', 'science'],
    interest: 'craft',
    trainingMonths: 36,
    traineeSalary: 1120,
    entrySalary: 3250,
    topSalary: 6100,
    canMeister: true,
    perkLabel: '-15 % Stückkosten & höhere Kundenbindung bei Food- & Kiez-Konzepten',
    perkCode: 'food_margin_boost',
    recommendedIdea: 'kultur-food',
    desc: 'Verbinde Kochkunst mit pflanzlicher Innovation, Fermentation und nachhaltigen Restaurant-Konzepten.'
  },
  {
    id: 'klimawissenschaft',
    name: 'Umwelt- & Klimawissenschaftler:in',
    emoji: '🌱',
    pathType: 'uni',
    minDegree: 'abitur',
    maxGpa: 2.4,
    keySubjects: ['science', 'math_it'],
    interest: 'law_science',
    trainingMonths: 48,
    traineeSalary: 0,
    entrySalary: 4100,
    topSalary: 7100,
    canMeister: false,
    perkLabel: '+0,30x Gemeinwohl-Faktor & stärkere Förder- & ESG-Effekte',
    perkCode: 'climate_esg_boost',
    recommendedIdea: 'energie-netz',
    desc: 'Erforsche Klimaschutz, Kreislaufwirtschaft und Energiewende — mit maximalem Gemeinwohl-Hebel.'
  },
  {
    id: 'digital-creator',
    name: 'Content-Creator & E-Sports-Manager:in',
    emoji: '🎬',
    pathType: 'quereinstieg',
    minDegree: 'none',
    maxGpa: 6.0,
    keySubjects: ['languages', 'craft_art'],
    interest: 'creative',
    trainingMonths: 12,
    traineeSalary: 650,
    entrySalary: 2900,
    topSalary: 9500,
    canMeister: false,
    perkLabel: '+30 Start-Strahlkraft & riesige Community für eigene Marken',
    perkCode: 'creator_reach_boost',
    recommendedIdea: 'lern-schmiede',
    desc: 'Jeder Schulabschluss möglich! Hohes Risiko am Anfang, aber gewaltiges Potenzial durch eigene Reichweite.'
  }
];

export const CIVIC_ROLES = [
  { id: 'school-board', name: 'Schul-Förderverein & Jugend-Mentoring', emoji: '🎒', minAge: 28, cost: 150, impactAdd: 0.08, happiness: 4, desc: 'Unterstütze junge Talente an deiner alten Schule.' },
  { id: 'local-council', name: 'Ehrenamt im Stadtrat / Bauausschuss', emoji: '🏛️', minAge: 35, cost: 0, impactAdd: 0.14, happiness: 3, desc: 'Gestalte bezahlbaren Wohnraum und Radwege in deiner Stadt.' },
  { id: 'climate-foundation', name: 'Kuratorium Klimastiftung', emoji: '🌍', minAge: 45, cost: 400, impactAdd: 0.22, happiness: 5, desc: 'Lenke Fördergelder in erneuerbare Quartiere und Bildung.' }
];

const CHILD_NAMES = ['Mia', 'Noah', 'Lina', 'Emil', 'Hannah', 'Leo', 'Clara', 'Jonas', 'Maya', 'Paul', 'Nora', 'Liam'];

export function getDifficultyConfig(diffId = 'realistic') {
  return LIFECYCLE_DIFFICULTIES.find((d) => d.id === diffId) || LIFECYCLE_DIFFICULTIES[1];
}

export function getDegreeObj(degreeId) {
  return SCHOOL_DEGREES.find((d) => d.id === degreeId) || SCHOOL_DEGREES[0];
}

export function getAgeYears(ageMonths) {
  return Math.floor((ageMonths || 168) / 12);
}

export function formatAgeLabel(ageMonths) {
  const m = Math.max(0, Math.floor(ageMonths || 168));
  const y = Math.floor(m / 12);
  const rem = m % 12;
  return rem === 0 ? `${y} Jahre` : `${y} J., ${rem} Mon.`;
}

export function getSeasonLabel(month) {
  const idx = ((month - 1) % 12 + 12) % 12;
  // Start im September (Schuljahresbeginn!)
  const names = ['Sep', 'Okt', 'Nov', 'Dez', 'Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug'];
  const icons = ['🍂', '🍂', '🌧️', '❄️', '❄️', '❄️', '🌱', '🌷', '☀️', '☀️', '🏖️', '🏖️'];
  return `${icons[idx]} ${names[idx]}`;
}

export function computeGpa(grades) {
  const vals = SCHOOL_SUBJECTS.map((s) => Number(grades?.[s.id] ?? 3.0));
  const avg = vals.reduce((a, b) => a + b, 0) / Math.max(1, vals.length);
  return +clamp(avg, 1.0, 6.0).toFixed(2);
}

export function getPhaseMeta(phase) {
  const map = {
    youth: { label: 'Jugend & Schule', emoji: '🎒', badge: 'Phase 1 · Schule' },
    education: { label: 'Ausbildung & Studium', emoji: '🎓', badge: 'Phase 2 · Aufbruch' },
    career: { label: 'Beruf, Gründung & Familie', emoji: '🚀', badge: 'Phase 3 · Aufbau' },
    mature: { label: 'Reife, Imperium & Familie', emoji: '🏛️', badge: 'Phase 4 · Reife' },
    retirement: { label: 'Ruhestand & Vermächtnis', emoji: '🌅', badge: 'Phase 5 · Lebenswerk' }
  };
  return map[phase] || map.youth;
}

export function getTopInterests(interests = {}) {
  return [...INTEREST_AREAS]
    .map((a) => ({ ...a, score: Math.round(interests[a.id] || 0) }))
    .sort((a, b) => b.score - a.score);
}

export function checkCareerEligibility(lc, career) {
  const diff = getDifficultyConfig(lc.difficulty);
  const userDeg = getDegreeObj(lc.school.highestDegree);
  const reqDeg = getDegreeObj(career.minDegree);
  const effectiveGpa = Math.max(
    1.0,
    +(
      (lc.school.finalGpa || computeGpa(lc.school.grades)) -
      (career.tmsHelps && lc.education.tmsPassed ? 0.6 : 0) -
      (career.id === 'medizin' && lc.education.completedCareers.includes('pflegefachkraft') ? 0.5 : 0) -
      (lc.education.hasMeister && reqDeg.rank <= 4 ? 0.2 : 0) -
      diff.ncTolerance
    ).toFixed(2)
  );
  // Meisterbrief berechtigt in Deutschland zum Hochschulstudium!
  const degreeOk = userDeg.rank >= reqDeg.rank || (lc.education.hasMeister && reqDeg.rank <= 4);
  const gpaOk = effectiveGpa <= career.maxGpa;
  const reasons = [];
  if (!degreeOk) reasons.push(`Abschluss benötigt: ${reqDeg.short} (oder Meisterbrief)`);
  if (!gpaOk) {
    const hint = career.tmsHelps && !lc.education.tmsPassed ? ' — Tipp: TMS-Test verbessert Schnitt um 0,6!' : '';
    reasons.push(`Notenschnitt ≤ ${career.maxGpa.toFixed(1)} nötig (aktuell effektiv ${effectiveGpa.toFixed(2)})${hint}`);
  }
  return { eligible: degreeOk && gpaOk, degreeOk, gpaOk, effectiveGpa, reqDeg, reasons };
}

export function createInitialLifecycleState(enabled = false, config = {}) {
  const difficulty = config.lifecycleDifficulty || 'realistic';
  const generation = Number(config.generation || 1);
  const familyLegacyNote = config.familyLegacyNote || null;

  return {
    enabled: Boolean(enabled),
    difficulty,
    generation,
    ageMonths: 14 * 12, // Start exakt mit 14 Jahren!
    phase: 'youth', // 'youth' | 'education' | 'career' | 'mature' | 'retirement'
    hasBigCompany: !enabled, // Im klassischen Spiel sofort grosse Firma; im Lebensweg erst ab Gruendung/Skalierung ab 18!
    health: 92,
    energy: 88,
    burnoutMonthsLeft: 0,
    hasDriversLicense: false,
    civicRoles: [],
    retirementAgeTarget: 67,
    retired: false,
    careerContributionMonths: 0,
    pensionMonthly: 0,
    successionChoice: null, // 'family' | 'mbo' | 'foundation'
    naturalEndAge: 84 + Math.floor(Math.random() * 8), // 84..91

    parents: {
      livingWithParents: Boolean(enabled),
      trust: 74, // 0..100
      allowance: 55, // monatliches Taschengeld in EUR
      startupConsent: false, // § 112 BGB / Eltern-OK fuer Jugend-Startup
      secretStartupRisk: false,
      loanTaken: 0,
      helpedThisMonth: false
    },

    school: {
      inSchool: Boolean(enabled),
      gradeClass: 8, // 8..13
      monthInSchoolYear: 1, // 1..12
      grades: {
        math_it: 2.7,
        languages: 2.8,
        science: 2.9,
        econ_law: 2.6,
        craft_art: 2.5
      },
      finalGpa: null,
      highestDegree: 'none',
      clubId: null,
      studiedThisMonth: false,
      extraTaskDoneThisMonth: false,
      competitionDoneYear: 0,
      repeatedYears: 0,
      blueLetterWarning: false,
      scholarshipMonthly: 0
    },

    interests: {
      tech: 18,
      creative: 18,
      health: 15,
      business: 22,
      craft: 18,
      law_science: 15
    },
    dreamCareerId: 'fachinformatiker',
    activeCareerId: null,
    careerPerkCodes: [],

    sideJob: {
      activeJobId: null,
      monthsWorked: 0,
      holidayJobDoneYear: 0,
      totalEarned: 0
    },

    youthStartup: null,
    // Struktur wenn gegruendet:
    // { id, name, companyName, emoji, level, customers, hype, monthlyRevenue, monthlyProfit, helpers, cash, monthsActive, scaledToBig, soldFor }

    education: {
      active: false,
      mode: null, // 'ausbildung' | 'dual' | 'uni' | 'quereinstieg' | 'second_chance'
      careerId: null,
      targetDegree: null,
      monthsDone: 0,
      monthsTotal: 0,
      bafoegMonthly: 0,
      abroadDone: false,
      examScore: 76,
      tmsPassed: false,
      hasMeister: false,
      completedCareers: [],
      actionDoneThisMonth: false
    },

    childrenProfiles: [],
    // { id, name, ageMonths, interest, startupAsked, adultCareer }

    biographyLog: enabled
      ? [
          {
            age: '14 Jahre',
            month: 1,
            emoji: '🌱',
            title: generation > 1 ? `Generation ${generation} beginnt!` : 'Start ins eigene Leben',
            detail:
              familyLegacyNote ||
              'Mit 14 Jahren im Elternhaus in der 8. Klasse: Zeit für erste Nebenjobs, gute Noten, eigene Vorlieben und große Träume!'
          }
        ]
      : []
  };
}

export function addBiographyEntry(state, emoji, title, detail) {
  if (!state.lifecycle?.enabled) return;
  state.lifecycle.biographyLog.unshift({
    age: formatAgeLabel(state.lifecycle.ageMonths),
    month: state.month,
    emoji,
    title,
    detail
  });
  if (state.lifecycle.biographyLog.length > 80) state.lifecycle.biographyLog.length = 80;
}

export function bumpInterest(lc, interestId, delta = 4) {
  if (!lc || !interestId || lc.interests[interestId] === undefined) return;
  lc.interests[interestId] = clamp(Math.round(lc.interests[interestId] + delta), 0, 100);
}

export function computeYouthStartupMetrics(ys) {
  if (!ys || ys.scaledToBig || ys.soldFor) {
    return { monthlyRevenue: 0, monthlyCost: 0, monthlyProfit: 0, valuation: 0 };
  }
  const tpl = YOUTH_STARTUPS.find((t) => t.id === ys.id) || YOUTH_STARTUPS[0];
  const rev = Math.round(ys.customers * tpl.basePrice * (1 + ys.level * 0.14));
  const helperCost = (ys.helpers || 0) * 95;
  const matCost = Math.round(rev * 0.24) + 25;
  const monthlyCost = helperCost + matCost;
  const monthlyProfit = rev - monthlyCost;
  const valuation = Math.max(800, Math.round(Math.max(250, monthlyProfit) * 26 + ys.level * 1400 + ys.customers * 45));
  return { monthlyRevenue: rev, monthlyCost, monthlyProfit, valuation };
}

export function createChildProfile(state, rngFn) {
  const existing = state.lifecycle?.childrenProfiles || [];
  const used = new Set(existing.map((c) => c.name));
  const pool = CHILD_NAMES.filter((n) => !used.has(n));
  const name = pool.length > 0 ? pool[Math.floor(rngFn() * pool.length)] : `Kind ${existing.length + 1}`;
  const interest = INTEREST_AREAS[Math.floor(rngFn() * INTEREST_AREAS.length)].id;
  return {
    id: `child_${state.month}_${existing.length + 1}`,
    name,
    ageMonths: 0,
    interest,
    schoolLogged: false,
    startupAsked: false,
    graduatedLogged: false
  };
}
