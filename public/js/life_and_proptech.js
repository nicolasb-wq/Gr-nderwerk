// Daten & Logik fuer:
// 1) Angestelltenverhaeltnis (Hauptberuf, Genehmigung, Teilzeit, Befoerderung, Abfindung, Gruendungszuschuss)
// 2) Privatleben (Wohnen, Beziehung, Auto inkl. 0,25% E-Dienstwagen, Familie & Kinder, GF-Gehalt & Dividende)
// 3) Immobilien-Startup Projektentwicklung (Ankauf, Sanierung/Neubau, KfW-Zuschuss, Verkauf vs. Mietbestand)
// 4) Feingranulares Marketing-Steuerpult & Assistentin Nova (Autopilot-Delegation)

import {
  YOUTH_SIDE_JOBS,
  MODERN_CAREERS,
  CIVIC_ROLES,
  getDifficultyConfig,
  getAgeYears,
  computeYouthStartupMetrics
} from './youth_and_lifecycle.js';
import { computePhonePassiveIncome, computeDepotTotal } from './smartphone.js';

export const PRIVATE_HOMES = [
  {
    id: 'parents-home',
    name: 'Zimmer im Elternhaus',
    emoji: '🏠',
    monthlyRent: 0,
    purchasePrice: null,
    happinessBonus: 2,
    minFamilySize: 1,
    maxFamilySize: 1,
    lifecycleOnly: true,
    desc: 'Wohnen bei den Eltern: Unter 18 komplett kostenlos inkl. Essen — ab 18 nur kleines Kostgeld (180 €/Mon.).'
  },
  {
    id: 'student-dorm',
    name: 'Studentenwohnheim / Azubi-Zimmer',
    emoji: '🎓',
    monthlyRent: 380,
    purchasePrice: null,
    happinessBonus: 1,
    minFamilySize: 1,
    maxFamilySize: 1,
    lifecycleOnly: true,
    desc: 'Erste eigene vier Wände ab 18 — günstig, direkt am Campus oder Betrieb, ideal für den Aufbruch!'
  },
  {
    id: 'wg',
    name: 'Gemütliches WG-Zimmer',
    emoji: '🛏️',
    monthlyRent: 520,
    purchasePrice: null,
    happinessBonus: 0,
    minFamilySize: 1,
    maxFamilySize: 2,
    desc: 'Teilt Küche und WLAN — schont dein privates Erspartes am Anfang maximal.'
  },
  {
    id: 'city-apt',
    name: 'Helle 3-Zimmer-Stadtwohnung',
    emoji: '🪴',
    monthlyRent: 1250,
    purchasePrice: 360000,
    happinessBonus: 6,
    maxFamilySize: 4,
    desc: 'Ruhiges Arbeitszimmer, sonniger Balkon und genug Platz für Partnerschaft oder erstes Kind.'
  },
  {
    id: 'penthouse-rent',
    name: 'Panorama-Dachgeschosswohnung',
    emoji: '🌇',
    monthlyRent: 2600,
    purchasePrice: 740000,
    happinessBonus: 12,
    maxFamilySize: 4,
    desc: 'Große Dachterrasse über der Stadt — stärkt Erholung und repräsentiert deinen Erfolg.'
  },
  {
    id: 'townhouse-own',
    name: 'Stadthaus mit Garten & Solar',
    emoji: '🏡',
    monthlyRent: 3200,
    purchasePrice: 680000,
    happinessBonus: 16,
    maxFamilySize: 6,
    desc: 'Perfektes Familiendomizil im Grünen — als Eigentum eine wertstabile private Altersvorsorge!'
  },
  {
    id: 'lake-villa',
    name: 'Architekten-Villa am See',
    emoji: '🏞️',
    monthlyRent: 6400,
    purchasePrice: 1850000,
    happinessBonus: 25,
    maxFamilySize: 8,
    desc: 'Eigener Steg, Wärmepumpe und maximale Lebensqualität für die ganze Familie.'
  }
];

export const PRIVATE_CARS = [
  {
    id: 'bike',
    name: 'Lastenrad & Deutschlandticket',
    emoji: '🚲',
    monthlyCost: 58,
    buyPrice: 0,
    companyCar: false,
    happinessBonus: 2,
    impactBonus: 0.08,
    desc: 'Unschlagbar günstig, hält fit und verbessert deinen Gemeinwohl-Faktor (+0,08x).'
  },
  {
    id: 'compact',
    name: 'Zuverlässiger Gebrauchtwagen',
    emoji: '🚗',
    monthlyCost: 310,
    buyPrice: 14000,
    companyCar: false,
    happinessBonus: 4,
    impactBonus: 0,
    desc: 'Flexibel für Einkäufe und Wochenendausflüge, bezahlt vom Privatkonto.'
  },
  {
    id: 'company-ev',
    name: 'E-Dienstwagen über die Firma (0,25 %-Regel!)',
    emoji: '⚡',
    monthlyCost: 95, // nur winziger geldwerter Vorteil privat!
    companyMonthlyCost: 540, // volle Betriebsausgabe in der Firma -> senkt Firmensteuer!
    buyPrice: 0,
    companyCar: true,
    happinessBonus: 9,
    impactBonus: 0.05,
    desc: 'Steuer-Clou: Die Firma setzt 540 €/Mon. voll von der Steuer ab, privat kostet dich die 0,25 %-Versteuerung kaum etwas!'
  },
  {
    id: 'family-suv',
    name: 'Geräumiger Familien-Elektro-Van',
    emoji: '🚐',
    monthlyCost: 690,
    buyPrice: 52000,
    companyCar: false,
    happinessBonus: 11,
    impactBonus: 0.03,
    desc: 'Riesiger Kofferraum für Kinderwagen, Urlaubsreise und Familienalltag.'
  },
  {
    id: 'gt-sport',
    name: 'Elektrischer Gran-Turismo-Sportwagen',
    emoji: '🏎️',
    monthlyCost: 1480,
    buyPrice: 135000,
    companyCar: false,
    happinessBonus: 15,
    impactBonus: -0.04,
    desc: 'Purer Fahrspaß — gönn ihn dir erst, wenn dein Privatvermögen wirklich trägt!'
  }
];

export const RELATIONSHIP_STAGES = [
  { stage: 0, label: 'Single & fokussiert', emoji: '🙂' },
  { stage: 1, label: 'Kennenlern-Phase', emoji: '✨' },
  { stage: 2, label: 'Feste Partnerschaft', emoji: '❤️' },
  { stage: 3, label: 'Gemeinsamer Haushalt (-30 % Wohnkostenanteil)', emoji: '🏠❤️' },
  { stage: 4, label: 'Verheiratet (Ehegattensplitting-Steuervorteil!)', emoji: '💍' }
];

// Immobilien-Startup: Entwicklungs- & Bestands-Projekte (fuer PropTech / Projektentwickler!)
export const PROPTECH_DEALS = [
  {
    id: 'altbau-kiez',
    name: 'Unsanierter Gründerzeit-Altbau (6 Wohnungen)',
    emoji: '🧱',
    acquisitionCost: 75000, // Eigenkapital-Einsatz (Rest Objektfinanzierung der Bank)
    renovationCost: 36000,
    durationMonths: 3,
    kfwGrant: 18000, // Tilgungszuschuss bei gruener Sanierung!
    saleProfitNet: 68000, // Gewinn bei Verkauf (Fix & Flip) nach Fertigstellung
    holdMonthlyRent: 3800, // Dauerhafte Nettomiete bei Behalten (Buy & Hold)
    holdEquityValue: 260000,
    impactAdd: 0.18,
    desc: 'Dämmung, Wärmepumpe & Balkone: In 3 Monaten fertig — danach mit +68.000 € Gewinn verkaufen oder für +3.800 €/Mon. behalten!'
  },
  {
    id: 'holz-modul-reihe',
    name: 'Serielles Holz-Modulquartier (12 Einheiten)',
    emoji: '🌲',
    acquisitionCost: 190000,
    renovationCost: 90000,
    durationMonths: 4,
    kfwGrant: 42000,
    saleProfitNet: 165000,
    holdMonthlyRent: 8400,
    holdEquityValue: 580000,
    impactAdd: 0.32,
    desc: 'Vorproduzierte Holzmodule mit Solardach: Enormer KfW-Zuschuss (+42.000 €) und starker Verkaufserlös oder Mietstrom.'
  },
  {
    id: 'buero-zu-wohnen',
    name: 'Leerstehendes Bürohaus → 24 bezahlbare Apartments',
    emoji: '🏢',
    acquisitionCost: 420000,
    renovationCost: 180000,
    durationMonths: 5,
    kfwGrant: 85000,
    saleProfitNet: 360000,
    holdMonthlyRent: 16800,
    holdEquityValue: 1250000,
    impactAdd: 0.5,
    desc: 'Königsdisziplin der Umnutzung: Schafft dringend benötigten Wohnraum ohne Flächenversiegelung (+0,50x Gemeinwohl!).'
  }
];

export const MARKETING_CHANNELS = [
  {
    id: 'search',
    name: '🔍 Suchmaschinen & Fachartikel (SEO/SEA)',
    baseCac: 58,
    funnelRatio: 0.35,
    hypeFactor: 0.6,
    desc: 'Günstigste Kundenakquise bei hoher Kaufabsicht, baut Vertrauen nachhaltig auf.'
  },
  {
    id: 'social',
    name: '📱 Kurzvideo & Social-Kampagnen (ClipStrom)',
    baseCac: 76,
    funnelRatio: 0.55,
    hypeFactor: 1.45,
    desc: 'Starker Strahlkraft-Treiber und schneller Zustrom in den Interessenten-Trichter.'
  },
  {
    id: 'b2b',
    name: '🤝 Direktansprache & Branchenmessen',
    baseCac: 95,
    funnelRatio: 0.25,
    hypeFactor: 0.8,
    priceToleranceBonus: 0.2,
    desc: 'Besonders stark bei höheren Abo-Preisen und B2B-/Immobilien-Kundschaft.'
  },
  {
    id: 'retention',
    name: '💌 Empfehlungs- & Bestandskunden-Marketing',
    baseCac: 44,
    funnelRatio: 0.2,
    hypeFactor: 0.7,
    churnCut: 0.015,
    desc: 'Verwandelt Trichter-Kontakte schneller in Käufer und senkt die Kündigungsrate!'
  }
];

export const ASSISTANT_TASKS = [
  {
    id: 'autoCare',
    name: '💚 Personal-Fürsorge & Burnout-Schutz',
    desc: 'Nova führt automatisch fällige 1-on-1-Gespräche und gönnt erschöpften Mitarbeitenden (Stress > 75 %) rechtzeitig Erholung.'
  },
  {
    id: 'autoTrainPromo',
    name: '🎓 Akademie- & Beförderungs-Begleitung',
    desc: 'Bei Kassenpuffer > 35.000 € bucht Nova sinnvoll Weiterbildungen und meldet/vollzieht verdiente Beförderungen.'
  },
  {
    id: 'autoTaxGrants',
    name: '🧾 Steuer- & Fördermittel-Wächter',
    desc: 'Ruft automatisch aufgelaufene Forschungszulagen ab und hält die Quartals-Steuerrücklage im Gleichgewicht.'
  },
  {
    id: 'autoMarketing',
    name: '📡 Kanal-Mix-Optimierung',
    desc: 'Analysiert jeden Monat deinen CAC und gewichtet dein laufendes Marketing-Budget zugunsten der effizientesten Kanäle (+10 % ROAS).'
  },
  {
    id: 'autoSublease',
    name: '🔑 Flächen- & Schreibtisch-Effizienz',
    desc: 'Vermietet ungenutzte Schreibtische automatisch unter und schaltet sie frei, sobald dein Team wächst.'
  }
];

export function createInitialJobState(employed = false) {
  return {
    employed: Boolean(employed),
    employerName: 'Rhein-Main Digitaltechnik AG',
    positionTitle: 'Senior Projektmanager:in',
    level: 1, // 1..3
    hoursPct: 100, // 100 | 80 | 60
    grossMonthlySalary: 4600,
    bossNotified: false,
    bossApprovalStatus: 'unasked', // 'unasked' | 'approved' | 'secret-risk'
    jobPerformance: 76, // 0..100 (sinkt wenn man Hauptjob vernachlaessigt!)
    workTaskDoneThisMonth: false,
    gruendungszuschussMonthsLeft: 0 // 6 Monate je +1.500 € steuerfrei nach sauberer Kuendigung/Foerderantrag!
  };
}

export function createInitialPrivateLifeState(initialSavings = 15000) {
  return {
    savings: initialSavings, // Privates Bankguthaben ("Erspartes")
    ceoGrossSalary: 0, // Geschäftsführergehalt aus der eigenen Firma (sobald Hauptjob beendet oder ergaenzend)
    homeId: 'wg',
    homeOwned: false,
    homeMarketValue: 0,
    homeMortgage: 0,
    carId: 'bike',
    carOwned: false,
    relationshipStage: 0, // 0..4
    partnerName: 'Robin',
    relationshipHarmony: 78, // 0..100
    children: 0,
    happiness: 78, // 0..100 wirkt auf Gruender-Fokus & Gesundheit!
    baseLivingFoodHealth: 880
  };
}

export function createInitialMarketingState() {
  return {
    monthlyBudget: 0, // Laufendes Monatsbudget (0 bis 50.000 €)
    weights: {
      search: 35,
      social: 30,
      b2b: 20,
      retention: 15
    },
    positioningFocus: 'quality', // 'value' | 'quality' | 'green'
    abTestingActive: false,
    abConversionBonus: 0, // waechst mit aktivem A/B-Testing bis +0.30!
    lastMonthReport: null
  };
}

export function createInitialAssistantState() {
  return {
    name: 'Nova',
    level: 1, // Stufe 1..4 (höhere Stufe = mehr gleichzeitige Autopiloten + stärkere Sofort-Aufgabe)
    directTaskUsedMonth: 0,
    autopilots: {
      autoCare: true,
      autoTrainPromo: false,
      autoTaxGrants: true,
      autoMarketing: false,
      autoSublease: true
    },
    recentActions: [
      '👋 Hallo! Ich bin Nova, deine Stabschefin. Ich behalte Steuern, Team, Marketing und deine Work-Life-Balance im Blick!'
    ]
  };
}

// Berechnet die monatliche Privat-Bilanz (Netto-Einkommen aus Hauptjob + GF-Gehalt + Kindergeld + Lebensweg-Quellen - Wohnen - Auto - Familie)
export function computePrivateFinances(state) {
  const job = state.job;
  const life = state.privateLife;
  const lc = state.lifecycle;
  const isLc = Boolean(lc && lc.enabled);
  const ageYears = isLc ? getAgeYears(lc.ageMonths) : 28;
  const diff = isLc ? getDifficultyConfig(lc.difficulty) : null;

  const home = PRIVATE_HOMES.find((h) => h.id === life.homeId) || PRIVATE_HOMES.find((h) => h.id === 'wg') || PRIVATE_HOMES[0];
  const car = PRIVATE_CARS.find((c) => c.id === life.carId) || PRIVATE_CARS[0];

  const activeJobGross = job.employed ? Math.round(job.grossMonthlySalary * (job.hoursPct / 100)) : 0;
  const totalPersonalGross = activeJobGross + (life.ceoGrossSalary || 0);

  // Einkommensteuer-Satz privat (Ehegattensplitting ab Hochzeit Stage 4 + Kinderfreibetrag senken Steuerlast!)
  let personalTaxAndSocialRate = totalPersonalGross > 6500 ? 0.41 : totalPersonalGross > 3500 ? 0.34 : 0.26;
  if (life.relationshipStage >= 4) personalTaxAndSocialRate -= 0.055; // Ehegattensplitting!
  personalTaxAndSocialRate -= Math.min(0.06, life.children * 0.02);
  personalTaxAndSocialRate = Math.max(0.14, personalTaxAndSocialRate);

  const netEarnedIncome = Math.round(totalPersonalGross * (1 - personalTaxAndSocialRate));
  const kindergeld = life.children * 255;
  const zuschuss = job.gruendungszuschussMonthsLeft > 0 ? 1500 : 0;

  // Lebensweg-spezifische Privat-Einnahmen
  let allowanceIncome = 0;
  let sideJobIncome = 0;
  let youthStartupProfit = 0;
  let educationIncome = 0;
  let scholarshipIncome = 0;
  let pensionIncome = 0;
  let civicOutflow = 0;

  if (isLc) {
    if (lc.parents.livingWithParents && (ageYears < 18 || lc.school.inSchool)) {
      allowanceIncome = lc.parents.allowance || 0;
    }
    if (lc.school.scholarshipMonthly > 0 && (lc.school.inSchool || lc.education.active)) {
      scholarshipIncome = lc.school.scholarshipMonthly;
    }
    if (lc.sideJob.activeJobId && !job.employed && !lc.retired) {
      const sj = YOUTH_SIDE_JOBS.find((j) => j.id === lc.sideJob.activeJobId);
      if (sj) sideJobIncome = Math.round(sj.monthlyPay * diff.payMult);
    }
    if (lc.youthStartup && !lc.youthStartup.scaledToBig && !lc.youthStartup.soldFor) {
      youthStartupProfit = computeYouthStartupMetrics(lc.youthStartup).monthlyProfit;
    }
    if (lc.education.active && lc.education.careerId) {
      const c = MODERN_CAREERS.find((x) => x.id === lc.education.careerId);
      if (c && (lc.education.mode === 'ausbildung' || lc.education.mode === 'dual' || lc.education.mode === 'quereinstieg')) {
        educationIncome = Math.round((c.traineeSalary || 0) * 0.8 * diff.payMult);
      } else if (lc.education.mode === 'uni') {
        educationIncome = lc.education.bafoegMonthly || 0;
      }
    }
    if (lc.retired) {
      pensionIncome = lc.pensionMonthly || 0;
    }
    for (const rId of lc.civicRoles || []) {
      const r = CIVIC_ROLES.find((x) => x.id === rId);
      if (r) civicOutflow += r.cost || 0;
    }
  }

  const phonePassive = computePhonePassiveIncome(state.smartphone);
  const onlinePassiveIncome = phonePassive.total;
  const depotTotal = computeDepotTotal(state.smartphone);

  const totalPrivateInflow =
    netEarnedIncome +
    kindergeld +
    zuschuss +
    allowanceIncome +
    sideJobIncome +
    youthStartupProfit +
    educationIncome +
    scholarshipIncome +
    pensionIncome +
    onlinePassiveIncome;

  // Wohnkosten (bei Zusammenleben Stage >= 3 steuert Partner:in 30% zur Miete/Rate bei!)
  const partnerShareFactor = life.relationshipStage >= 3 ? 0.7 : 1.0;
  let rawHousingCost = life.homeOwned
    ? Math.round((life.homeMortgage * 0.052) / 12) + 240 // Zins + Tilgung + Hausgeld
    : home.monthlyRent;
  if (isLc && home.id === 'parents-home') {
    rawHousingCost = ageYears < 18 ? 0 : 180; // Unter 18 frei, ab 18 kleines Kostgeld!
  }
  const housingOutflow = Math.round(rawHousingCost * partnerShareFactor);

  const carPrivateOutflow = isLc && ageYears < 18 && car.id === 'bike' ? 0 : car.monthlyCost;
  let baseLiving = life.baseLivingFoodHealth;
  if (isLc) {
    if (home.id === 'parents-home' && ageYears < 18) baseLiving = 0;
    else if (home.id === 'parents-home') baseLiving = 260;
    else if (ageYears < 25) baseLiving = 490;
  }
  // Nur Kinder unter 20 kosten Unterhalt zu Hause
  const dependentKids = isLc && lc.childrenProfiles.length > 0
    ? lc.childrenProfiles.filter((k) => k.ageMonths < 20 * 12).length
    : life.children;
  const familyAndLiving =
    baseLiving +
    dependentKids * 420 +
    (life.relationshipStage >= 1 && (!isLc || ageYears >= 18) ? 140 : 0) +
    civicOutflow;

  const totalPrivateOutflow = housingOutflow + carPrivateOutflow + familyAndLiving;
  const monthlySavingsDelta = totalPrivateInflow - totalPrivateOutflow;

  const privateNetWorth =
    life.savings +
    depotTotal +
    (life.homeOwned ? Math.max(0, life.homeMarketValue - life.homeMortgage) : 0) +
    (life.carOwned ? Math.round((car.buyPrice || 0) * 0.7) : 0);

  return {
    home,
    car,
    activeJobGross,
    totalPersonalGross,
    personalTaxAndSocialRate,
    netEarnedIncome,
    kindergeld,
    zuschuss,
    allowanceIncome,
    sideJobIncome,
    youthStartupProfit,
    educationIncome,
    scholarshipIncome,
    pensionIncome,
    onlinePassiveIncome,
    depotTotal,
    civicOutflow,
    totalPrivateInflow,
    housingOutflow,
    carPrivateOutflow,
    familyAndLiving,
    totalPrivateOutflow,
    monthlySavingsDelta,
    privateNetWorth
  };
}
