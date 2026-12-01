// Realistische deutsche Immobilien-Unternehmensmechanik:
// 1) Ankaufs-Pipeline mit Due Diligence (Baugutachten), Kaufpreis-/Makler-Verhandlung & Finanzierungsstruktur (LTV / Zins / Tilgung)
// 2) Aktives Bestands-Management je Objekt (Mietspiegel, Leerstands-Vermietung, GEG/KfW-Sanierung, Dachgeschoss-Nachverdichtung, Restnutzungsdauer-AfA)
// 3) 5-Phasen-Bauträger-Projektentwicklung (Grundstück -> Baurecht §34/B-Plan -> MaBV-Vorvertrieb -> Vergabe GU vs. Einzelgewerke -> Einzelverkauf/Globalexit/Bestand)

import { clamp } from './prng.js';

export const FINANCING_MODES = [
  {
    id: 'conservative',
    label: '🛡️ Konservativ (30 % Eigenkapital · 3,5 % Zins)',
    ekPct: 0.3,
    interestAnnual: 0.035,
    tilgungAnnual: 0.02,
    desc: 'Niedrige Zinslast und sofort positiver Cashflow selbst bei höheren Baukosten.'
  },
  {
    id: 'balanced',
    label: '⚖️ Klassische Objektfinanzierung (20 % EK · 3,95 % Zins)',
    ekPct: 0.2,
    interestAnnual: 0.0395,
    tilgungAnnual: 0.02,
    desc: 'Marktüblicher Bankstandard mit gesundem Eigenkapital-Hebel.'
  },
  {
    id: 'leveraged',
    label: '🔥 Maximaler Eigenkapital-Hebel (10 % EK + Verkäuferdarlehen · 4,85 % Zins)',
    ekPct: 0.1,
    interestAnnual: 0.0485,
    tilgungAnnual: 0.022,
    desc: 'Schont deine Kasse beim Ankauf enorm, verlangt aber rasche Mietentwicklung oder Sanierung!'
  }
];

const DEAL_TEMPLATES = [
  {
    key: 'mfh-leipzig',
    title: 'Gründerzeit-Mehrfamilienhaus (8 WE)',
    location: 'Leipzig-West (Wachstumslage)',
    kind: 'bestand',
    emoji: '🏘️',
    units: 8,
    areaSqm: 540,
    basePrice: 820000,
    grunderwerbsteuerPct: 0.055,
    notaryPct: 0.02,
    brokerPct: 0.0357,
    istRentSqm: 6.9,
    mietspiegelMaxSqm: 9.8,
    vacancyPct: 0.18,
    energyClass: 'F',
    canAddAtticUnits: 2,
    atticCost: 145000,
    renovationCost: 115000,
    kfwSubsidyPct: 0.22,
    possibleDefect: { text: 'Alte Gas-Zentralheizung (24 Jahre) & feuchter Kellerabschnitt', fixDiscount: 0.09 }
  },
  {
    key: 'wohnblock-ruhr',
    title: 'Solide Nachkriegs-Wohnanlage (14 WE)',
    location: 'Dortmund-Süd (Cashflow-Lage)',
    kind: 'bestand',
    emoji: '🏢',
    units: 14,
    areaSqm: 890,
    basePrice: 1080000,
    grunderwerbsteuerPct: 0.065,
    notaryPct: 0.02,
    brokerPct: 0.0357,
    istRentSqm: 6.8,
    mietspiegelMaxSqm: 8.9,
    vacancyPct: 0.12,
    energyClass: 'E',
    canAddAtticUnits: 3,
    atticCost: 195000,
    renovationCost: 160000,
    kfwSubsidyPct: 0.2,
    possibleDefect: { text: 'Strangsanierung im Badtrakt mittelfristig fällig', fixDiscount: 0.08 }
  },
  {
    key: 'stadthaus-augsburg',
    title: 'Altbau-Eckhaus mit Gewerbe im EG (10 WE)',
    location: 'Augsburg-Zentrumsnah (B+-Lage)',
    kind: 'bestand',
    emoji: '🏛️',
    units: 10,
    areaSqm: 720,
    basePrice: 1490000,
    grunderwerbsteuerPct: 0.035, // Bayern 3,5 %!
    notaryPct: 0.02,
    brokerPct: 0.0357,
    istRentSqm: 9.4,
    mietspiegelMaxSqm: 12.6,
    vacancyPct: 0.08,
    energyClass: 'D',
    canAddAtticUnits: 2,
    atticCost: 175000,
    renovationCost: 135000,
    kfwSubsidyPct: 0.18,
    possibleDefect: { text: 'Bausubstanz überraschend trocken & gepflegt!', fixDiscount: 0.04 }
  },
  {
    key: 'gewerbe-konversion',
    title: 'Ehemaliges Stadtwerk-Verwaltungshaus (Konversion)',
    location: 'Münster-Hafenquartier',
    kind: 'bestand',
    emoji: '🏭',
    units: 18,
    areaSqm: 1250,
    basePrice: 1950000,
    grunderwerbsteuerPct: 0.065,
    notaryPct: 0.02,
    brokerPct: 0.0, // Direktverkauf ohne Makler!
    istRentSqm: 7.2,
    mietspiegelMaxSqm: 13.8,
    vacancyPct: 0.35, // hoher Leerstand = riesiger Hebel nach Umbau!
    energyClass: 'G',
    canAddAtticUnits: 4,
    atticCost: 260000,
    renovationCost: 310000,
    kfwSubsidyPct: 0.25,
    possibleDefect: { text: 'Brandschutz-ertüchtigung im Treppenhaus nötig', fixDiscount: 0.1 }
  }
];

export const DEV_PLOT_TEMPLATES = [
  {
    id: 'baufeld-lücke',
    title: 'Baulücke § 34 BauGB · 10 Holz-Hybrid-Wohnungen',
    location: 'Freiburg-Umland',
    emoji: '🌲',
    units: 10,
    livingSqm: 740,
    landPrice: 420000,
    constructionBudget: 1680000,
    kfwQngSubsidy: 140000,
    targetSalePerSqm: 4150, // ~3,07 Mio. € Verkaufsvolumen!
    targetRentPerSqm: 14.2,
    desc: 'Baurecht nach § 34 (Nachbarschaftsbebauung) — schnelles Genehmigungsverfahren und starke Nachfrage.'
  },
  {
    id: 'quartier-spinnerei',
    title: 'Bebauungsplan „Alte Spinnerei“ · 24 Wohnungen + Kita',
    location: 'Rhein-Neckar-Metropolregion',
    emoji: '🏗️',
    units: 24,
    livingSqm: 1820,
    landPrice: 890000,
    constructionBudget: 3950000,
    kfwQngSubsidy: 340000,
    targetSalePerSqm: 3950, // ~7,19 Mio. € Verkaufsvolumen!
    targetRentPerSqm: 13.5,
    desc: 'Großes Bauträger-Quartier mit 25 % gefördertem Wohnungsbau, MaBV-Vorvertrieb und hohem Projektgewinn.'
  },
  {
    id: 'aerzte-boarding',
    title: 'Revitalisierung „Gesundheits- & Boarding-Haus“ (16 Einheiten)',
    location: 'Hannover-List',
    emoji: '🩺',
    units: 16,
    livingSqm: 1180,
    landPrice: 640000,
    constructionBudget: 2150000,
    kfwQngSubsidy: 210000,
    targetSalePerSqm: 3650,
    targetRentPerSqm: 15.4,
    desc: 'Gewerbliche Ankermieter (Praxen im EG) plus möblierte Apartments in den Obergeschossen.'
  }
];

export const BAUTRAEGER_PHASES = [
  { phase: 1, name: '1. Ankauf & Baugrundgutachten', hint: 'Grundstück gesichert — prüfe Altlasten & Bodengutachten.' },
  { phase: 2, name: '2. Architektur & Bauantrag', hint: 'Einreichung beim Bauamt (Nachbarschafts-Dialog beschleunigt!).' },
  { phase: 3, name: '3. MaBV-Vorvertrieb (30 %-Quote)', hint: 'Bank verlangt Vorverkaufs-/Vorvermietungsnachweis vor Baustart.' },
  { phase: 4, name: '4. Rohbau & Innenausbau', hint: 'Gewerke-Steuerung (GU-Festpreis vs. Einzelvergabe) & TÜV-Kontrolle.' },
  { phase: 5, name: '5. Abnahme & Verwertung', hint: 'Bezugsfertig! Wähle WEG-Einzelverkauf, Global-Exit oder Eigenbestand!' }
];

export function generatePropertyMarketDeals(state, randomFn, scoutPower = 0) {
  return DEAL_TEMPLATES.map((tpl, idx) => {
    const variance = 0.92 + randomFn() * 0.16 - Math.min(0.08, scoutPower * 0.025);
    const askingPrice = Math.round((tpl.basePrice * variance) / 5000) * 5000;
    const offMarket = scoutPower >= 1 && idx % 2 === 0;
    const brokerPct = offMarket ? 0 : tpl.brokerPct;
    const annualIstRent = Math.round(tpl.areaSqm * tpl.istRentSqm * (1 - tpl.vacancyPct) * 12);
    const annualSollRent = Math.round(tpl.areaSqm * tpl.mietspiegelMaxSqm * 0.97 * 12);
    const factor = +(askingPrice / Math.max(1, annualIstRent)).toFixed(1);
    const grossYieldPct = +((annualIstRent / askingPrice) * 100).toFixed(2);

    return {
      dealId: `${tpl.key}_m${state.month}`,
      ...tpl,
      offMarket,
      askingPrice,
      negotiatedPrice: askingPrice,
      brokerPct,
      annualIstRent,
      annualSollRent,
      factor,
      grossYieldPct,
      inspected: false,
      negotiated: false,
      hasHiddenDefect: randomFn() < 0.55
    };
  });
}

export function computePortfolioSummary(reState) {
  const buildings = reState.portfolioBuildings || [];
  let totalUnits = 0;
  let totalSqm = 0;
  let monthlyColdRent = 0;
  let monthlyNonRecovCosts = 0; // nicht umlagefaehige Bewirtschaftung + Instandhaltungsruecklage
  let monthlyInterest = 0;
  let monthlyTilgung = 0;
  let monthlyAfa = 0;
  let totalMarketValue = 0;
  let totalDebt = 0;

  for (const b of buildings) {
    totalUnits += b.units;
    totalSqm += b.areaSqm;
    const occupiedSqm = b.areaSqm * (1 - b.vacancyPct);
    const coldRent = Math.round(occupiedSqm * b.rentPerSqm);
    const maintenanceReserve = Math.round(b.areaSqm * (b.energyClass <= 'C' ? 0.9 : 1.45));
    const adminCost = b.units * 28;
    const interest = Math.round((b.debt * b.interestAnnual) / 12);
    const tilgung = Math.round((b.debt * b.tilgungAnnual) / 12);
    // Gebaeudeanteil ~80% des Kaufpreises * AfA-Satz (2%, 3% oder 5% Sonder-AfA / Gutachten)
    const afa = Math.round((b.costBasis * 0.8 * b.afaRateAnnual) / 12);

    monthlyColdRent += coldRent;
    monthlyNonRecovCosts += maintenanceReserve + adminCost;
    monthlyInterest += interest;
    monthlyTilgung += tilgung;
    monthlyAfa += afa;
    totalMarketValue += b.marketValue;
    totalDebt += b.debt;
  }

  const netCashflowAfterDebt = monthlyColdRent - monthlyNonRecovCosts - monthlyInterest - monthlyTilgung;
  const dscr =
    monthlyInterest + monthlyTilgung > 0
      ? +((monthlyColdRent - monthlyNonRecovCosts) / (monthlyInterest + monthlyTilgung)).toFixed(2)
      : 9.9;

  return {
    buildingCount: buildings.length,
    totalUnits,
    totalSqm,
    monthlyColdRent,
    monthlyNonRecovCosts,
    monthlyInterest,
    monthlyTilgung,
    monthlyAfa,
    netCashflowAfterDebt,
    totalMarketValue,
    totalDebt,
    netPortfolioEquity: Math.max(0, totalMarketValue - totalDebt),
    dscr
  };
}

export function recalcBuildingMarketValue(b) {
  // Realistische Ertragswert-Logik: Jahresnettokaltmiete * Standort-/Energiemultiple!
  const energyMultBonus =
    b.energyClass === 'A+'
      ? 4.2
      : b.energyClass === 'B'
        ? 3.0
        : b.energyClass === 'C'
          ? 1.8
          : b.energyClass === 'D'
            ? 0.6
            : b.energyClass === 'G'
              ? -1.5
              : 0;
  const effectiveMultiple = clamp(15.5 + energyMultBonus - b.vacancyPct * 10, 11.5, 23.5);
  const annualNetRent = b.areaSqm * (1 - b.vacancyPct) * b.rentPerSqm * 12;
  b.marketValue = Math.round(Math.max(b.costBasis * 0.88, annualNetRent * effectiveMultiple) / 5000) * 5000;
  return b.marketValue;
}
