// v18.0: Realismus- & Tiefen-Update
// 1) Auswandern mit Länder-Vor-/Nachteilen, Firmensteuern & Wegzugsbesteuerung (12 % / 7-Jahres-Raten)
// 2) Familienrat beim Auswandern mit Überzeugung, Kompromissen & Trennungsrisiko
// 3) Als Kind weiterspielen (ab 14+ oder Tod) & Erbe erst nach Tod BEIDER Eltern
// 4) Skalierungs-Caps (+30 %/Stufe), dynamische Kundenzufriedenheit, Initiativbewerbungen & teure Zeitarbeit (2,3×)
// 5) Flexibler, 5-stufig upgradebarer Soft- & Hardware-Start

import { WORLD_COUNTRIES } from './global_empire.js';
import { ensurePrivateDeep } from './privatelife_deep.js';
import { ensureBitlife, addTimelineEntry, evaluateLifeRibbons } from './bitlife_pack.js';

// ==================== 1. LÄNDER-PROFILE FÜR AUSWANDERN & STEUERN ====================
export const COUNTRY_PROFILES = {
  de: {
    id: 'de', corpTaxRate: 0.298, incomeTaxRate: 0.35, costOfLivingMult: 1.0, familyAppeal: 72,
    pros: ['Top-Rechtssicherheit & Förderprogramme', 'Kein Wegzugssteuer-Risiko', 'Starker Inlands- & Fachkräftemarkt'],
    cons: ['Hohe Körperschaft- & Gewerbesteuer (~30 %)', 'Spürbare Bürokratie & Prüfungsdichte']
  },
  ch: {
    id: 'ch', corpTaxRate: 0.145, incomeTaxRate: 0.22, costOfLivingMult: 1.55, familyAppeal: 78,
    pros: ['Niedrige Firmensteuern (~14,5 %)', 'Höchste Sicherheit, Top-Schulen & Stabilität', 'Starke Kaufkraft & Finanzplatz'],
    cons: ['Sehr hohe Lebenshaltungskosten (+55 %)', 'Teure Mieten & Fachkräfte-Gehälter']
  },
  ae: {
    id: 'ae', corpTaxRate: 0.05, incomeTaxRate: 0.0, costOfLivingMult: 1.32, familyAppeal: 52,
    pros: ['0 % Einkommensteuer & minimaler Firmensatz (~5 %)', 'Globaler Handels- & Luxus-Hub', 'Schnelle Firmengründung'],
    cons: ['Hohe Lebenshaltungskosten (+32 %) & Privatschulpflicht', 'Heißes Klima & oft Familien-Skepsis']
  },
  sg: {
    id: 'sg', corpTaxRate: 0.17, incomeTaxRate: 0.15, costOfLivingMult: 1.48, familyAppeal: 66,
    pros: ['Attraktive Steuern (17 % Firma / ~15 % Privat)', 'Asiens Top-Finanz- & Tech-Drehscheibe', 'Extrem sicher & modern'],
    cons: ['Sehr hohe Wohn- & Lebenshaltungskosten (+48 %)', 'Große Distanz zu Europa']
  },
  us: {
    id: 'us', corpTaxRate: 0.21, incomeTaxRate: 0.28, costOfLivingMult: 1.36, familyAppeal: 68,
    pros: ['Größter Venture-Capital- & Kundenmarkt der Welt', 'Moderater Bundes-Steuersatz (~21 %)', 'Hohes Skalierungstempo'],
    cons: ['Hohe Gesundheits- & Lebenshaltungskosten (+36 %)', 'Strenges Arbeits- & Haftungsrecht']
  },
  es: {
    id: 'es', corpTaxRate: 0.25, incomeTaxRate: 0.30, costOfLivingMult: 0.86, familyAppeal: 84,
    pros: ['Hohe Lebensqualität, Sonne & beliebt bei Familien', 'Günstigere Lebenshaltungskosten (-14 %)', 'EU-Binnenmarkt'],
    cons: ['Mittlere Steuerlast (~25 %)', 'Langsamere Behördenprozesse']
  },
  gb: {
    id: 'gb', corpTaxRate: 0.25, incomeTaxRate: 0.32, costOfLivingMult: 1.24, familyAppeal: 66,
    pros: ['Starker Finanz- & Tech-Sektor (London)', 'Englischsprachiger Wirtschaftsraum'],
    cons: ['Hohe Lebenshaltungskosten (+24 %)', 'Brexit-Zollhürden zur EU']
  },
  fr: {
    id: 'fr', corpTaxRate: 0.25, incomeTaxRate: 0.34, costOfLivingMult: 1.12, familyAppeal: 74,
    pros: ['Starker Konsum- & Tourismusmarkt', 'Hohe Kultur- & Familienqualität'],
    cons: ['Hohe Lohnnebenkosten & strenge Regulierung', 'Lebenshaltungskosten leicht erhöht (+12 %)']
  },
  jp: {
    id: 'jp', corpTaxRate: 0.297, incomeTaxRate: 0.33, costOfLivingMult: 1.08, familyAppeal: 60,
    pros: ['Extrem sicher, hochmodern & niedrige Zinsen', 'Technik-affiner High-End-Markt'],
    cons: ['Hohe Firmensteuern (~30 %)', 'Sprachbarriere & kulturelle Eingewöhnung']
  },
  au: {
    id: 'au', corpTaxRate: 0.30, incomeTaxRate: 0.32, costOfLivingMult: 1.28, familyAppeal: 82,
    pros: ['Top-Lebensqualität, Natur & sehr familienfreundlich', 'Rohstoff- & Solar-Boom'],
    cons: ['Hohe Firmensteuer (30 %) & Kosten (+28 %)', 'Sehr weit von Europa entfernt']
  },
  br: {
    id: 'br', corpTaxRate: 0.34, incomeTaxRate: 0.27, costOfLivingMult: 0.72, familyAppeal: 50,
    pros: ['Sehr niedrige Lebenshaltungskosten (-28 %)', 'Riesiger Wachstumsmarkt in Südamerika'],
    cons: ['Hohe Firmensteuern (~34 %) & komplexe Bürokratie', 'Sicherheits- & Währungsrisiken']
  }
};

export const KAPITALGESELLSCHAFTEN = ['ug', 'gmbh', 'gmbh_co_kg', 'vvgmbh', 'holding', 'ggmbh', 'ag', 'se', 'kgaa'];

export function getCountryProfile(countryId = 'de') {
  return COUNTRY_PROFILES[countryId] || COUNTRY_PROFILES.de;
}

export function ensureEmigrationState(state) {
  const bl = ensureBitlife(state);
  if (!bl) return null;
  bl.emigration ||= {
    companyTaxCountry: bl.residenceCountry || 'de',
    exitTaxDebt: 0,
    exitTaxMonthly: 0,
    pendingPlan: null,
    totalExitTaxPaid: 0
  };
  return bl.emigration;
}

export function calculateExitTax(state, companyValuation = 0) {
  const em = ensureEmigrationState(state);
  if (!em) return 0;
  // Wegzugsbesteuerung (§ 6 AStG) greift beim Wegzug aus Deutschland mit Kapitalgesellschaft
  if ((em.companyTaxCountry || 'de') !== 'de') return 0;
  if (!KAPITALGESELLSCHAFTEN.includes(state.legalForm)) return 0;
  const val = Math.max(0, Number(companyValuation) || 0);
  return Math.round(val * 0.12);
}

export function startEmigrationCouncil(state, targetCountryId, companyMoveMode = 'move', companyValuation = 0) {
  const bl = ensureBitlife(state);
  const em = ensureEmigrationState(state);
  const d = ensurePrivateDeep(state);
  if (!bl || !em) return { ok: false, message: 'Nicht verfügbar.' };

  const country = WORLD_COUNTRIES.find((c) => c.id === targetCountryId);
  const profile = getCountryProfile(targetCountryId);
  if (!country) return { ok: false, message: 'Zielland unbekannt.' };
  if (bl.residenceCountry === targetCountryId) return { ok: false, message: `Du wohnst bereits in ${country.name}!` };

  const life = state.privateLife;
  const hasPartner = (life?.relationshipStage || 0) >= 2 && Boolean(d?.partner);
  const hasChildren = (life?.children || 0) >= 1;

  const votes = [];
  let approvals = 0;

  if (hasPartner) {
    const closeness = d.partner.closeness || 65;
    const trust = d.partner.trust || 65;
    const score = Math.round(profile.familyAppeal * 0.55 + closeness * 0.25 + trust * 0.2);
    const yes = score >= 68;
    if (yes) approvals += 1;
    votes.push({
      who: `❤️ ${d.partner.name} (Partner:in)`,
      yes,
      score,
      reason: yes
        ? `„${country.name} klingt nach einer tollen Chance für uns!“`
        : `„Ich habe Bedenken wegen Job, Umfeld & Lebenshaltungskosten in ${country.name}.“`
    });
  }

  if (hasChildren) {
    const score = Math.round(profile.familyAppeal * 0.65 + (d.parentingStyle === 'founder' ? 12 : 4) + (life.happiness || 60) * 0.2);
    const yes = score >= 66;
    if (yes) approvals += 1;
    votes.push({
      who: `👶 Kinder (${life.children})`,
      yes,
      score,
      reason: yes
        ? `„Cool! Wir freuen uns auf das Abenteuer in ${country.name}!“`
        : `„Wir wollen unsere Freunde und Schule hier nicht einfach verlassen…“`
    });
  }

  const familyApproved = votes.length === 0 || approvals === votes.length;
  const exitTaxAmount = companyMoveMode === 'move' ? calculateExitTax(state, companyValuation) : 0;

  em.pendingPlan = {
    countryId: targetCountryId,
    companyMoveMode: companyMoveMode === 'stay_de' ? 'stay_de' : 'move',
    votes,
    familyApproved,
    compromised: false,
    exitTaxAmount
  };

  return {
    ok: true,
    plan: em.pendingPlan,
    message: familyApproved
      ? `✅ Familienrat stimmt dem Umzug nach ${country.name} zu!`
      : `⚠️ Familienrat hat Bedenken gegen ${country.name} — überzeuge sie mit einem Kompromiss oder entscheide dich!`
  };
}

export function convinceFamilyEmigration(state, compromiseType = 'vacation') {
  const em = ensureEmigrationState(state);
  const d = ensurePrivateDeep(state);
  const life = state.privateLife;
  if (!em?.pendingPlan) return { ok: false, message: 'Kein aktiver Auswanderungsplan.' };
  const plan = em.pendingPlan;
  if (plan.familyApproved) return { ok: false, message: 'Deine Familie ist bereits einverstanden!' };

  const cost = compromiseType === 'lifestyle' ? 3200 : 1800;
  const boost = compromiseType === 'lifestyle' ? 36 : 24;
  if (life.savings < cost) return { ok: false, message: `Kompromiss kostet ${cost.toLocaleString('de-DE')} € Privat-Erspartes.` };
  life.savings -= cost;

  let allYes = true;
  plan.votes.forEach((v) => {
    v.score = Math.min(100, v.score + boost);
    if (v.score >= 66) {
      v.yes = true;
      v.reason = compromiseType === 'lifestyle'
        ? '„Mit Privatschule & gutem Startpaket sind wir dabei!“'
        : '„Nach dem Schnupper-Urlaub fühlen wir uns dort wohl — wir kommen mit!“';
    } else {
      allYes = false;
    }
  });
  plan.compromised = true;
  plan.familyApproved = allYes;
  if (d?.partner) d.partner.closeness = Math.min(100, (d.partner.closeness || 65) + 8);

  return {
    ok: true,
    confetti: allYes,
    message: allYes
      ? '🤝 Überzeugt! Deine Familie stimmt dem Umzug jetzt zu!'
      : '💬 Die Stimmung ist besser, aber ein weiterer Kompromiss wäre nötig.'
  };
}

export function executeEmigration(state, { paymentMode = 'installment', forceAgainstFamily = false } = {}) {
  const bl = ensureBitlife(state);
  const em = ensureEmigrationState(state);
  const d = ensurePrivateDeep(state);
  const life = state.privateLife;
  if (!em?.pendingPlan) return { ok: false, message: 'Starte zuerst den Familienrat für dein Zielland.' };

  const plan = em.pendingPlan;
  const country = WORLD_COUNTRIES.find((c) => c.id === plan.countryId);
  if (!country) return { ok: false, message: 'Zielland ungültig.' };

  if (!plan.familyApproved && !forceAgainstFamily) {
    return { ok: false, message: 'Deine Familie widerspricht! Überzeuge sie zuerst oder wähle „Gegen Willen umziehen“.' };
  }

  const moveCost = 3500;
  if (life.savings < moveCost) return { ok: false, message: 'Umzug kostet 3.500 € Privat-Erspartes.' };

  // Wegzugsbesteuerung abrechnen
  let taxNote = 'Keine Wegzugssteuer fällig.';
  if (plan.companyMoveMode === 'move' && plan.exitTaxAmount > 0) {
    if (paymentMode === 'lump') {
      if (state.cash >= plan.exitTaxAmount) {
        state.cash -= plan.exitTaxAmount;
      } else if (life.savings >= moveCost + plan.exitTaxAmount) {
        life.savings -= plan.exitTaxAmount;
      } else {
        return { ok: false, message: `Für Einmalzahlung fehlen ${plan.exitTaxAmount.toLocaleString('de-DE')} €. Wähle 7-Jahres-Raten!` };
      }
      em.totalExitTaxPaid = (em.totalExitTaxPaid || 0) + plan.exitTaxAmount;
      taxNote = `Wegzugssteuer sofort bezahlt (-${plan.exitTaxAmount.toLocaleString('de-DE')} €).`;
    } else {
      em.exitTaxDebt = (em.exitTaxDebt || 0) + plan.exitTaxAmount;
      em.exitTaxMonthly = Math.max(100, Math.ceil(em.exitTaxDebt / 84));
      taxNote = `Wegzugssteuer gestundet: ${plan.exitTaxAmount.toLocaleString('de-DE')} € in 84 Monatsraten (${em.exitTaxMonthly.toLocaleString('de-DE')} €/M.).`;
    }
  } else if (plan.companyMoveMode === 'stay_de') {
    taxNote = 'Firma bleibt steuerlich in Deutschland (0 € Wegzugssteuer).';
  }

  life.savings -= moveCost;
  bl.residenceCountry = plan.countryId;
  em.companyTaxCountry = plan.companyMoveMode === 'stay_de' ? 'de' : plan.countryId;

  let familyNote = '';
  if (!plan.familyApproved && forceAgainstFamily) {
    life.happiness = Math.max(10, life.happiness - 14);
    if (d?.partner) {
      d.partner.closeness = Math.max(0, (d.partner.closeness || 65) - 35);
      d.partner.trust = Math.max(0, (d.partner.trust || 65) - 28);
      if (d.partner.closeness < 25) {
        life.relationshipStage = 0;
        d.partner = null;
        familyNote = ' 💔 Trennung! Dein:e Partner:in hat den Umzug gegen den eigenen Willen nicht mitgetragen.';
        addTimelineEntry(state, '💔', `Trennung wegen erzwungener Auswanderung nach ${country.name}.`);
      } else {
        familyNote = ' ⚠️ Schwere Familienkrise (-35 Nähe, -28 Vertrauen)!';
      }
    }
  } else {
    life.happiness = Math.min(100, life.happiness + 10);
  }

  em.pendingPlan = null;
  addTimelineEntry(state, country.emoji, `Ausgewandert nach ${country.name}! ${taxNote}`);
  evaluateLifeRibbons(state);

  return {
    ok: true,
    confetti: !familyNote,
    message: `${country.emoji} Umzug nach ${country.name} abgeschlossen! ${taxNote}${familyNote}`
  };
}

export function cancelEmigrationPlan(state) {
  const em = ensureEmigrationState(state);
  if (em) em.pendingPlan = null;
  return { ok: true, message: 'Auswanderungsplan verworfen.' };
}

export function processEmigrationMonth(state) {
  const em = ensureEmigrationState(state);
  if (!em || (em.exitTaxDebt || 0) <= 0) return 0;
  const pay = Math.min(em.exitTaxDebt, em.exitTaxMonthly || Math.ceil(em.exitTaxDebt / 84));
  state.cash -= pay;
  em.exitTaxDebt = Math.max(0, em.exitTaxDebt - pay);
  em.totalExitTaxPaid = (em.totalExitTaxPaid || 0) + pay;
  if (em.exitTaxDebt <= 0) em.exitTaxMonthly = 0;
  return pay;
}

// ==================== 2. ALS KIND WEITERSPIELEN & ERBE ERST BEI TOD BEIDER ELTERN ====================
const CHILD_FIRST_NAMES = ['Mia', 'Noah', 'Lina', 'Leon', 'Emma', 'Paul', 'Hannah', 'Elias', 'Clara', 'Finn', 'Sofia', 'Ben'];

export function ensureChildrenRoster(state) {
  if (!state?.privateLife) return [];
  const life = state.privateLife;
  life.childrenRoster ||= [];
  const targetCount = Math.max(life.children || 0, state.lifecycle?.childrenProfiles?.length || 0);
  while (life.childrenRoster.length < targetCount) {
    const idx = life.childrenRoster.length;
    const lcChild = state.lifecycle?.childrenProfiles?.[idx];
    life.childrenRoster.push({
      id: `child_${idx + 1}_${state.month}`,
      name: lcChild?.name || CHILD_FIRST_NAMES[(idx + (state.month || 1)) % CHILD_FIRST_NAMES.length],
      ageMonths: lcChild?.ageMonths ?? Math.max(0, (idx === 0 ? 12 : 0)),
      bornMonth: state.month || 1
    });
  }
  return life.childrenRoster;
}

export function advanceChildrenAndParentsMonth(state, rngFn) {
  const roster = ensureChildrenRoster(state);
  roster.forEach((ch) => {
    ch.ageMonths = (ch.ageMonths || 0) + 1;
  });

  const pl = state.parentLegacy;
  if (!pl) return { inherited: false };

  const alerts = [];
  const roll = () => (typeof rngFn === 'function' ? rngFn(state) : Math.random());

  const ageParent = (p) => {
    if (!p || !p.alive) return;
    p.ageMonths = (p.ageMonths || (p.ageYears || 45) * 12) + 1;
    p.ageYears = Math.floor(p.ageMonths / 12);
    // Ab 65 sinkt Gesundheit leicht; ab 76 realistische Sterbewahrscheinlichkeit pro Monat
    if (p.ageYears >= 65 && p.ageMonths % 12 === 0) {
      p.health = Math.max(15, (p.health || 78) - (2 + Math.floor(roll() * 4)));
    }
    if (p.ageYears >= 75) {
      const monthlyDeathChance = p.ageYears >= 95 ? 0.35 : p.ageYears >= 85 ? 0.045 : 0.014;
      if (roll() < monthlyDeathChance || p.ageYears >= 101) {
        p.alive = false;
        addTimelineEntry(state, '🕯️', `${p.name} ist im Alter von ${p.ageYears} Jahren friedlich verstorben.`);
        alerts.push(`🕯️ ${p.name} ist im Alter von ${p.ageYears} Jahren verstorben.`);
      }
    }
  };

  ageParent(pl.parent1);
  if (pl.parent2) ageParent(pl.parent2);

  // Solange mindestens ein Elternteil lebt, wächst das Elternvermögen moderat (Zinsen/Verwaltung)
  const bothDead = !pl.parent1?.alive && (!pl.parent2 || !pl.parent2.alive);
  if (!bothDead && !pl.estateTransferred) {
    pl.estateGross = Math.round((pl.estateGross || 0) * 1.0018);
  }

  // ERBE GEHT ERST ÜBER, WENN BEIDE ELTERN VERSTORBEN SIND!
  if (bothDead && !pl.estateTransferred) {
    pl.estateTransferred = true;
    const gross = Math.max(0, Math.round(pl.estateGross || 0));
    const taxable = Math.max(0, gross - 400000); // 400.000 € Erbschaftsteuer-Freibetrag pro Kind
    const inheritanceTax = Math.round(taxable * 0.15);
    const netInheritance = Math.max(0, gross - inheritanceTax);
    state.privateLife.savings = (state.privateLife.savings || 0) + netInheritance;
    pl.transferredNet = netInheritance;
    pl.inheritanceTaxPaid = inheritanceTax;
    addTimelineEntry(
      state,
      '🏛️',
      `Nach dem Tod beider Eltern geht das Familienerbe über: +${netInheritance.toLocaleString('de-DE')} € (nach ${inheritanceTax.toLocaleString('de-DE')} € Erbschaftsteuer).`
    );
    alerts.push(
      `🏛️ Familienerbe übertragen! Nach dem Tod beider Eltern erhältst du +${netInheritance.toLocaleString('de-DE')} € auf dein Privatkonto!`
    );
    return { inherited: true, netInheritance, inheritanceTax, alerts };
  }

  return { inherited: false, alerts };
}

export function buildParentLegacyFromState(prevState, prevMetrics, founderDied = false) {
  const d = ensurePrivateDeep(prevState);
  const p1Age = prevState.lifecycle?.enabled
    ? Math.floor((prevState.lifecycle.ageMonths || 480) / 12)
    : Math.min(82, 28 + Math.floor((prevState.month || 1) / 12));
  const hasPartner = (prevState.privateLife?.relationshipStage || 0) >= 2 && Boolean(d?.partner);
  const grossEstate = Math.max(
    0,
    Math.round(
      (prevMetrics?.totalFounderWealth || 0) +
      (prevState.privateLife?.deep?.etfBalance || 0)
    )
  );

  return {
    parent1: {
      name: prevState.founderName || 'Elternteil 1',
      ageYears: p1Age,
      ageMonths: p1Age * 12,
      health: founderDied ? 0 : 78,
      alive: !founderDied
    },
    parent2: hasPartner
      ? {
          name: d.partner.name || 'Elternteil 2',
          ageYears: Math.max(24, p1Age - 1),
          ageMonths: Math.max(24, p1Age - 1) * 12,
          health: 80,
          alive: true
        }
      : null,
    estateGross: grossEstate,
    estateCompanyName: prevState.companyName || 'Familienunternehmen',
    estateTransferred: false,
    transferredNet: 0,
    inheritanceTaxPaid: 0,
    lastAllowanceMonth: -12
  };
}

export function requestParentAllowance(state) {
  const pl = state.parentLegacy;
  if (!pl) return { ok: false, message: 'Keine Eltern-Dynastie hinterlegt.' };
  const anyAlive = Boolean(pl.parent1?.alive || pl.parent2?.alive);
  if (!anyAlive) return { ok: false, message: 'Beide Eltern sind bereits verstorben.' };
  if (state.month - (pl.lastAllowanceMonth || -12) < 12) {
    return { ok: false, message: 'Du kannst deine Eltern einmal pro Jahr um Starthilfe bitten.' };
  }
  const amount = Math.min(5000, Math.max(400, Math.round((pl.estateGross || 10000) * 0.005)));
  pl.lastAllowanceMonth = state.month;
  pl.estateGross = Math.max(0, (pl.estateGross || 0) - amount);
  state.privateLife.savings += amount;
  return { ok: true, message: `💶 Deine Eltern unterstützen dich mit ${amount.toLocaleString('de-DE')} € Starthilfe!` };
}

// ==================== 3. SKALIERUNGS-CAPS, KUNDENZUFRIEDENHEIT & ZEITARBEIT ====================
export const SCALING_CAPS = {
  productLevel: 20,
  infraSmall: 20,
  infraBig: 12,
  markets: 12,
  fleetMax: 50,
  branchesMax: 12,
  routeTechMax: 20,
  hectaresMax: 750,
  tractorsMax: 20
};

export function getScalingPricing(state) {
  const infraSmallCount = state.infraSmallCount || 0;
  const infraLevel = state.infraLevel || 0;
  const markets = state.markets || 1;
  return {
    infraSmallCost: Math.round(18000 * Math.pow(1.30, infraSmallCount)),
    infraSmallCount,
    infraSmallMax: SCALING_CAPS.infraSmall,
    infraBigCost: Math.round(120000 * Math.pow(1.32, infraLevel)),
    infraBigCount: infraLevel,
    infraBigMax: SCALING_CAPS.infraBig,
    newMarketCost: Math.round(150000 * Math.pow(1.30, Math.max(0, markets - 1))),
    marketsCount: markets,
    marketsMax: SCALING_CAPS.markets,
    productMax: SCALING_CAPS.productLevel
  };
}

export function getCustomerSatisfactionStatus(state, supportCapacity) {
  const sat = typeof state.customerSatisfaction === 'number' ? state.customerSatisfaction : 78;
  const customers = Math.max(0, state.customers || 0);
  const ratio = customers <= 0 ? 1.5 : +(supportCapacity / customers).toFixed(2);
  let trend = 0;
  let label = 'Stabil';
  if (customers > 0) {
    if (ratio < 0.65) { trend = -10; label = 'Kritisch unterbesetzt'; }
    else if (ratio < 0.95) { trend = -4; label = 'Unterbesetzt'; }
    else if (ratio < 1.30) { trend = +3; label = 'Gut betreut'; }
    else { trend = +6; label = 'VIP-Überbesetzung'; }
  } else {
    trend = +2;
    label = 'Bereit';
  }
  return { sat: Math.round(sat), ratio, trend, label };
}

export function updateCustomerSatisfactionMonth(state, supportCapacity) {
  const hw = getHardwareTier(state);
  const sw = getSoftwareTier(state);
  const info = getCustomerSatisfactionStatus(state, supportCapacity);
  const techBonus = Math.round(((hw.satBonus || 0) + (sw.satBonus || 0)) * 0.25);
  const cur = typeof state.customerSatisfaction === 'number' ? state.customerSatisfaction : 78;
  const next = Math.max(5, Math.min(100, cur + info.trend + (info.trend >= 0 ? techBonus : 0)));
  state.customerSatisfaction = next;
  return { sat: next, delta: next - cur, ratio: info.ratio, label: info.label };
}

export const TEMP_AGENCY_SALARY_MULT = 2.3;
export const TEMP_AGENCY_FEE = 600;

export function hireTempWorker(state, roleId, staffRoles, computeMetricsFn) {
  const role = staffRoles.find((r) => r.id === roleId);
  if (!role) return { ok: false, message: 'Rolle unbekannt.' };
  const m = computeMetricsFn(state);
  if (m.usedDesks + 1 > m.hq.maxDesks) return { ok: false, message: `Alle ${m.hq.maxDesks} Büroplätze belegt!` };
  if (state.cash < TEMP_AGENCY_FEE) return { ok: false, message: `Zeitarbeits-Vermittlung kostet ${TEMP_AGENCY_FEE} €.` };

  state.cash -= TEMP_AGENCY_FEE;
  const tempSalary = Math.round((role.baseSalary * TEMP_AGENCY_SALARY_MULT) / 50) * 50;
  const emp = {
    id: `temp_${state.empCounter++}`,
    name: `Zeitarbeit #${state.empCounter - 1} (${role.short})`,
    customTitle: `Zeitarbeit · ${role.name}`,
    role: role.id,
    seniority: 1,
    hoursPct: 100,
    goalFocus: 'balanced',
    wishId: null,
    wishText: 'Befristeter Zeitarbeits-Einsatz (jederzeit kündbar)',
    wishFulfilled: false,
    skill: 56,
    morale: 68,
    stress: 22,
    salary: tempSalary,
    isTemp: true,
    workModel: 'hybrid',
    esopShares: 0,
    trait: 'Zeitarbeit (2,3× Gehalt)',
    avatarSeed: `temp-${role.id}-${state.empCounter}`,
    coursesDone: [],
    lastCoachedMonth: -5,
    monthsInCompany: 0
  };
  state.employees.push(emp);
  return {
    ok: true,
    employee: emp,
    message: `⏱️ Zeitarbeitskraft (${role.name}) sofort eingestellt — ${tempSalary.toLocaleString('de-DE')} €/M. (2,3× Gehalt)!`
  };
}

export function endTempWorker(state, empId) {
  const idx = state.employees.findIndex((e) => e.id === empId && e.isTemp);
  if (idx === -1) return { ok: false, message: 'Keine Zeitarbeitskraft gefunden.' };
  const [removed] = state.employees.splice(idx, 1);
  return { ok: true, message: `✅ Zeitarbeits-Einsatz von ${removed.name} beendet (0 € Abfindung).` };
}

// ==================== 4. FLEXIBLER, 5-STUFIG UPGRADEBARER SOFT- & HARDWARE-START ====================
export const HARDWARE_TIERS = [
  { id: 0, icon: '💻', name: 'Gebrauchter Laptop', cost: 0, capBonus: 0, efficiencyPct: 0, satBonus: 0, desc: 'Minimal-Start ohne Anschaffungskosten.' },
  { id: 1, icon: '🖥️', name: 'Office-Workstations', cost: 4500, capBonus: 120, efficiencyPct: 0.08, satBonus: 1, desc: '+120 Kapazität, -8 % Stückkosten, AfA.' },
  { id: 2, icon: '🗄️', name: 'Eigene Server & Maschinen', cost: 22000, capBonus: 420, efficiencyPct: 0.16, satBonus: 3, desc: '+420 Kapazität, -16 % Stückkosten, +3 % Zufriedenheit.' },
  { id: 3, icon: '🏢', name: 'Enterprise-Cluster', cost: 95000, capBonus: 1400, efficiencyPct: 0.24, satBonus: 6, desc: '+1.400 Kapazität, -24 % Stückkosten, +6 % Zufriedenheit.' },
  { id: 4, icon: '🤖', name: 'KI-Rechenzentrum & Robotik', cost: 420000, capBonus: 4200, efficiencyPct: 0.34, satBonus: 10, desc: '+4.200 Kapazität, -34 % Stückkosten, +10 % Zufriedenheit.' }
];

export const SOFTWARE_TIERS = [
  { id: 0, icon: '📊', name: 'Open-Source & Tabellen', setupCost: 0, monthlyCost: 0, supportBonus: 0, efficiencyPct: 0, satBonus: 0, desc: 'Gratis-Start ohne Lizenzkosten.' },
  { id: 1, icon: '☁️', name: 'Cloud-SaaS-Suite', setupCost: 1200, monthlyCost: 290, supportBonus: 60, efficiencyPct: 0.06, satBonus: 2, desc: '+60 Support-Kapazität, -6 % Fixkosten.' },
  { id: 2, icon: '🧩', name: 'ERP & CRM Professional', setupCost: 8500, monthlyCost: 1450, supportBonus: 200, efficiencyPct: 0.14, satBonus: 4, desc: '+200 Support-Kapazität, -14 % Fixkosten, +4 % Zufriedenheit.' },
  { id: 3, icon: '⚙️', name: 'Eigene Enterprise-Plattform', setupCost: 45000, monthlyCost: 4800, supportBonus: 550, efficiencyPct: 0.22, satBonus: 7, desc: '+550 Support-Kapazität, -22 % Fixkosten, +7 % Zufriedenheit.' },
  { id: 4, icon: '🧠', name: 'Autonome KI-Suite', setupCost: 180000, monthlyCost: 14500, supportBonus: 1400, efficiencyPct: 0.32, satBonus: 12, desc: '+1.400 Support-Kapazität, -32 % Fixkosten, +12 % Zufriedenheit.' }
];

export function getHardwareTier(state) {
  const id = Math.max(0, Math.min(HARDWARE_TIERS.length - 1, Number(state?.hardwareTier || 0)));
  return HARDWARE_TIERS[id];
}

export function getSoftwareTier(state) {
  const id = Math.max(0, Math.min(SOFTWARE_TIERS.length - 1, Number(state?.softwareTier || 0)));
  return SOFTWARE_TIERS[id];
}

export function upgradeHardwareTier(state, targetTierId) {
  const curId = Number(state.hardwareTier || 0);
  const target = HARDWARE_TIERS.find((t) => t.id === Number(targetTierId));
  if (!target) return { ok: false, message: 'Hardware-Stufe unbekannt.' };
  if (target.id <= curId) return { ok: false, message: 'Du nutzt bereits diese oder eine höhere Hardware-Stufe.' };
  const cur = HARDWARE_TIERS[curId] || HARDWARE_TIERS[0];
  const diffCost = Math.max(0, target.cost - Math.round(cur.cost * 0.4));
  if (state.cash < diffCost) return { ok: false, message: `Du brauchst ${diffCost.toLocaleString('de-DE')} € Firmenkapital.` };
  state.cash -= diffCost;
  state.hardwareTier = target.id;
  state.hardwareAssetValue = (state.hardwareAssetValue || 0) + diffCost;
  return { ok: true, confetti: true, message: `${target.icon} Hardware aufgerüstet auf „${target.name}“ (-${diffCost.toLocaleString('de-DE')} € · voll AfA-fähig)!` };
}

export function upgradeSoftwareTier(state, targetTierId) {
  const curId = Number(state.softwareTier || 0);
  const target = SOFTWARE_TIERS.find((t) => t.id === Number(targetTierId));
  if (!target) return { ok: false, message: 'Software-Stufe unbekannt.' };
  if (target.id <= curId) return { ok: false, message: 'Du nutzt bereits diese oder eine höhere Software-Stufe.' };
  if (state.cash < target.setupCost) return { ok: false, message: `Einrichtung kostet ${target.setupCost.toLocaleString('de-DE')} €.` };
  state.cash -= target.setupCost;
  state.softwareTier = target.id;
  return { ok: true, confetti: true, message: `${target.icon} Software-Stack auf „${target.name}“ umgestellt (-${target.setupCost.toLocaleString('de-DE')} € Setup, ${target.monthlyCost.toLocaleString('de-DE')} €/M.)!` };
}
