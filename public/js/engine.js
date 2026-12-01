import {
  FOUNDER_ARCHETYPES,
  STARTUP_IDEAS,
  HQ_PROPERTIES,
  BUILDING_UPGRADES,
  INVESTMENT_PROPERTIES,
  TAX_ADVISOR_TIERS,
  STAFF_ROLES,
  SENIORITY_LEVELS,
  EMPLOYEE_GOALS,
  EMPLOYEE_WISHES,
  WORK_MODELS,
  TRAINING_COURSES,
  FIRST_NAMES,
  LAST_NAMES,
  EMPLOYEE_TRAITS,
  ESG_MEASURES,
  MILESTONES,
  RIVAL_RACES,
  ANGEL_STARTUPS,
  LEGACY_PROJECTS,
  ACHIEVEMENTS,
  WORLD_EVENTS
} from './data.js';
import {
  PRIVATE_HOMES,
  PRIVATE_CARS,
  RELATIONSHIP_STAGES,
  PROPTECH_DEALS,
  MARKETING_CHANNELS,
  ASSISTANT_TASKS,
  createInitialJobState,
  createInitialPrivateLifeState,
  createInitialMarketingState,
  createInitialAssistantState,
  computePrivateFinances
} from './life_and_proptech.js';
import {
  FINANCING_MODES,
  DEV_PLOT_TEMPLATES,
  BAUTRAEGER_PHASES,
  generatePropertyMarketDeals,
  computePortfolioSummary,
  recalcBuildingMarketValue
} from './realestate_company.js';
import { isRealEstateSector, getSectorLabels } from './sector_profiles.js';
import {
  INVESTOR_SEARCH_PROFILES,
  getTrainingCoursesForEmployee,
  createEmployeeIdeaProposal,
  AP_RD_TIERS,
  COST_RD_UPGRADES,
  clampReduction
} from './operations_and_growth.js';
import { createRng, clamp } from './prng.js';

export function ensureV6State(state) {
  if (!state.investorState) {
    state.investorState = {
      lastInboundOfferMonth: 0,
      activeSearchCount: 0,
      silentCapitalMonthlyShare: 0
    };
  }
  if (!state.operations) {
    state.operations = {
      apRdLevel: 0,
      lastSprintMonth: -5,
      lastIdeaWorkshopMonth: -5,
      lastAutoIdeaMonth: 0,
      leanOverheadLevel: 0,
      unitEfficiencyLevel: 0,
      extraOverheadCut: 0,
      extraVarCostCut: 0,
      extraRenoDiscount: 0,
      extraLicenseIncomeMonthly: 0
    };
  }
  if (!Array.isArray(state.employeeIdeas)) state.employeeIdeas = [];
  if (!Array.isArray(state.spinoffs)) state.spinoffs = [];
  if (state.lastWorldEventMonth === undefined) state.lastWorldEventMonth = 0;
  return state;
}

export function getProductStageName(lvl, ideaId = '') {
  if (isRealEstateSector(ideaId)) {
    if (lvl <= 1) return 'Basis-Handwerk';
    if (lvl <= 10) return 'Sanierungs-Standard';
    if (lvl <= 20) return 'EH-55-Systembau';
    if (lvl <= 35) return 'Serieller Holz-Hybrid';
    return 'QNG-Plusenergie-Führer';
  }
  if (lvl <= 1) return 'Konzept';
  if (lvl <= 10) return 'Prototyp';
  if (lvl <= 20) return 'Markttest (MVP)';
  if (lvl <= 35) return 'Serienreife';
  return 'Branchenstandard';
}

export function getNextStageInfo(lvl, ideaId = '') {
  if (isRealEstateSector(ideaId)) {
    if (lvl <= 1) return '🧱 Sanierungs-Standard ab Stufe 2';
    if (lvl <= 10) return '☀️ EH-55-Systembau ab Stufe 11';
    if (lvl <= 20) return '🌲 Serieller Holz-Hybrid ab Stufe 21';
    if (lvl <= 35) return '👑 QNG-Plusenergie ab Stufe 36';
    return '🌟 Höchste Bau- & Energiekompetenz';
  }
  if (lvl <= 1) return '🧪 Prototyp ab Stufe 2';
  if (lvl <= 10) return '📦 Markttest (MVP) ab Stufe 11';
  if (lvl <= 20) return '🚀 Serienreife ab Stufe 21';
  if (lvl <= 35) return '👑 Branchenstandard ab Stufe 36';
  return '🌟 Höchste Reifestufe erreicht';
}

export function nextRandom(state) {
  const rng = createRng(`${state.seedBase}#${state.rngCalls}`);
  state.rngCalls += 1;
  return rng();
}

export function generateSingleApplicant(state, roleId, boostSkill = 0) {
  const role = STAFF_ROLES.find((r) => r.id === roleId) || STAFF_ROLES[0];
  const fName = FIRST_NAMES[Math.floor(nextRandom(state) * FIRST_NAMES.length)];
  const lName = LAST_NAMES[Math.floor(nextRandom(state) * LAST_NAMES.length)];
  const traitObj = EMPLOYEE_TRAITS[Math.floor(nextRandom(state) * EMPLOYEE_TRAITS.length)];
  const wishObj = EMPLOYEE_WISHES[Math.floor(nextRandom(state) * EMPLOYEE_WISHES.length)];

  const isExperienced = nextRandom(state) < 0.34 || boostSkill > 0;
  const seniority = isExperienced ? 1 : 0;
  let skill =
    (isExperienced ? 54 + Math.floor(nextRandom(state) * 18) : 36 + Math.floor(nextRandom(state) * 18)) +
    boostSkill;
  if (traitObj.name === 'Schnelldenker:in') skill += 5;

  let salaryFactor = isExperienced ? 1.15 : 0.94 + nextRandom(state) * 0.14;
  if (traitObj.name === 'Kostenbewusst') salaryFactor *= 0.9;
  const salary = Math.round((role.baseSalary * salaryFactor) / 50) * 50;

  return {
    id: `app_${state.month}_${Math.floor(nextRandom(state) * 999999)}`,
    name: `${fName} ${lName}`,
    role: role.id,
    seniority,
    skill: clamp(skill, 25, 92),
    salary,
    trait: traitObj.name,
    traitHint: traitObj.bonusText,
    wishId: wishObj.id,
    wishText: wishObj.text,
    avatarSeed: `${fName}-${lName}-${Math.floor(nextRandom(state) * 999)}`
  };
}

export function refreshApplicantPool(state) {
  const pool = [];
  for (const r of STAFF_ROLES) {
    pool.push(generateSingleApplicant(state, r.id));
    pool.push(generateSingleApplicant(state, r.id));
  }
  state.applicantPool = pool;
  return pool;
}

export function createNewGame(config) {
  const mode = config.mode === 'ceo' ? 'ceo' : 'casual';
  const arch = FOUNDER_ARCHETYPES.find((a) => a.id === config.archetypeId) || FOUNDER_ARCHETYPES[0];
  const idea = STARTUP_IDEAS.find((i) => i.id === config.ideaId) || STARTUP_IDEAS[0];
  const groupCode = String(config.groupCode || '').trim().toUpperCase();
  const seedBase = groupCode || `${Date.now()}-${Math.random()}`;
  const isSideHustle = Boolean(config.sideHustle);
  const serialBonus = Number(config.serialBonus || 0);

  const startCash = config.turnaroundMode
    ? 38000
    : isSideHustle
      ? 10000 + (arch.mods.extraCash || 0) + serialBonus
      : 5000 + Number(config.bankGrant ?? 12000) + (arch.mods.extraCash || 0) + serialBonus;

  const state = {
    version: 6,
    mode,
    groupCode,
    seedBase,
    rngCalls: 0,
    founderName: String(config.founderName || 'Alex').trim() || 'Alex',
    founderMotto: 'Baut Substanz mit Verantwortung.',
    companyName: String(config.companyName || idea.defaultCompany).trim() || idea.defaultCompany,
    archetypeId: arch.id,
    ideaId: idea.id,
    isRealEstateStartup: Boolean(idea.isRealEstateStartup),
    sideHustle: isSideHustle,
    legalForm: config.turnaroundMode ? 'gmbh' : null, // 'ug' | 'gmbh' | 'vvgmbh' | 'holding'
    isPublicIpo: false,
    planGrade: config.planGrade || 'A',
    sixMonthGoal: config.sixMonthGoal || 45,

    month: 1,
    actionsLeft: isSideHustle ? 1 : 2,
    view: 'tower',
    bankSubTab: idea.isRealEstateStartup ? 'immo-hub' : 'funding',
    immoHubSubTab: idea.id === 'immo-dev' ? 'bautraeger' : 'portfolio', // 'market' | 'portfolio' | 'bautraeger'
    gameOver: false,
    gameOverReason: null,

    cash: startCash,
    price: Number(config.chosenPrice) || idea.fairPrice,
    customers: config.turnaroundMode ? 95 : arch.mods.startCustomers || 0,
    demandFunnel: config.turnaroundMode ? 14 : 6,
    productLevel: config.turnaroundMode ? 4 : arch.mods.startProdLvl || 1,
    hype: clamp((arch.mods.startHype || 10) + (config.bpHype || 0), 0, 100),
    knowledge: (arch.mods.startKnowledge || 2) + (config.bpKnowledge || 0),
    baseImpact: arch.mods.startImpact || 1.0,
    extraImpact: 0,

    markets: 1,
    infraLevel: 0,
    baseCapacity: 360,
    hardwareAssetValue: 0,
    pendingHackRisk: false,
    pendingVibeRisk: false,
    demandBonus: (arch.mods.demandMod || 1) * (1 + (config.bpDemandBonus || 0)),
    devCostMod: (arch.mods.devCostMod || 1) * (1 + (config.bpDevPenalty || 0)),
    churnBonus: (arch.mods.churnBonus || 0) + (config.bpChurnBonus || 0),

    employees: [],
    applicantPool: [],
    empCounter: 1,
    marketing: createInitialMarketingState(),
    job: createInitialJobState(isSideHustle),
    privateLife: createInitialPrivateLifeState(Number(config.carryWealth || 15000)),
    assistant: createInitialAssistantState(),

    taxes: {
      advisorTier: 'none',
      autoReserve: true,
      taxReserve: 0,
      iabReserve: 0,
      lossCarryforward: 0,
      accruedTaxDue: 0,
      rndPoolSpend: 0,
      totalRndClaimed: 0,
      totalTaxesPaid: 0,
      soldObjectsCount: 0, // Wichtig fuer die 3-Objekt-Grenze (gewerblicher Grundstueckshandel)!
      lastNotice: null
    },

    realEstate: {
      hqId: config.turnaroundMode ? 'loft' : 'coworking',
      hqOwned: false,
      hqMarketValue: 0,
      mortgageDebt: 0,
      upgrades: [],
      subleaseFreeDesks: false,
      investmentProps: [],
      propProjects: [],
      // Realistische Immobilien-Unternehmens-Module:
      marketDeals: [],
      portfolioBuildings: [],
      devProjects: []
    },

    esg: {
      greenPower: Boolean(arch.mods.freeGreenPower),
      fairWages: false,
      ecoDesign: false,
      cleanSupply: false
    },

    bankDebt: config.turnaroundMode ? 45000 : 0,
    capTable: {
      founderPct: 100,
      esopPct: 0,
      publicFloatPct: 0,
      investors: []
    },
    board: null,
    investorRoundsDone: 0,
    investorState: {
      lastInboundOfferMonth: 0,
      activeSearchCount: 0,
      silentCapitalMonthlyShare: 0
    },
    operations: {
      apRdLevel: 0,
      lastSprintMonth: -5,
      lastIdeaWorkshopMonth: -5,
      lastAutoIdeaMonth: 0,
      leanOverheadLevel: 0,
      unitEfficiencyLevel: 0,
      extraOverheadCut: 0,
      extraVarCostCut: 0,
      extraRenoDiscount: 0,
      extraLicenseIncomeMonthly: 0
    },
    employeeIdeas: [],
    spinoffs: [],
    lastWorldEventMonth: 0,

    career: {
      angelInvestments: [],
      vcFundActive: false,
      vcFundSize: 0,
      legacyPledgePct: 0,
      legacyProjects: [],
      achievements: []
    },

    rival: {
      name: idea.rivalName,
      boss: idea.rivalBoss,
      active: true,
      customers: 8,
      productLevel: 1,
      price: Math.round(idea.fairPrice * 1.08),
      valuation: 120000
    },
    completedMilestones: [],
    raceResults: {},

    unreadNews: 1,
    tickerText: idea.isRealEstateStartup
      ? `+++ 🏘️ Immobilien-Markt geöffnet: Prüfe Ankaufs-Exposés, Mietspiegel, KfW-Förderung & § 9 Nr. 1 GewStG! +++`
      : `+++ 🏛️ Startschuss für ${config.companyName || idea.defaultCompany}! +++ Assistentin Nova überwacht Steuern, Team & Markt +++`,
    newsFeed: [
      {
        month: 1,
        sender: 'Assistentin Nova 🤖',
        text: idea.isRealEstateStartup
          ? `Willkommen bei ${config.companyName || idea.defaultCompany}! Als Immobilienunternehmen liegen erste Ankaufs-Exposés und Bauträger-Grundstücke im Leitstand bereit.`
          : `Willkommen bei ${config.companyName || idea.defaultCompany}! Ich habe den automatischen Burnout-Schutz und Fördermittel-Wächter aktiviert.`
      }
    ],
    cafeQuotes: [],
    pendingReportModal: null,
    pendingInvestorModal: null,
    pendingEventModal: null,
    usedEventIds: [],
    history: []
  };

  // Realistisches Start-Eigenkapital fuer ein Immobilienunternehmen (Gesellschafterdarlehen / Investorenpool fuer den 1. Objektankauf!)
  if (state.isRealEstateStartup && !config.turnaroundMode) {
    state.cash += 235000;
    pushNews(
      state,
      'Immobilien-Eigenkapitalkonto 🏦',
      '+235.000 € Gründungs- & Objekt-Eigenkapital bereitgestellt, damit du dein erstes Mehrfamilienhaus (inkl. Kaufnebenkosten) oder Baugrundstück erwerben kannst!'
    );
  }

  refreshApplicantPool(state);
  refreshPropertyMarket(state);

  if (config.turnaroundMode) {
    const roles = ['dev', 'dev', 'support', 'sales', 'marketer'];
    roles.forEach((rId) => {
      const app = generateSingleApplicant(state, rId);
      state.employees.push({
        id: `emp_${state.empCounter++}`,
        name: app.name,
        customTitle: '',
        role: rId,
        seniority: 0,
        hoursPct: 100,
        goalFocus: 'balanced',
        wishId: app.wishId,
        wishText: app.wishText,
        wishFulfilled: false,
        skill: app.skill,
        morale: 46,
        stress: 68,
        salary: app.salary,
        workModel: 'office',
        esopShares: 0,
        trait: app.trait,
        avatarSeed: app.avatarSeed,
        coursesDone: [],
        lastCoachedMonth: -5,
        monthsInCompany: 6
      });
    });
  }

  if (config.incorporateImmediate && !state.legalForm) {
    incorporateCompany(state, idea.id === 'immo-bestand' ? 'vvgmbh' : 'ug');
  }

  evaluateAchievements(state);
  recordSnapshot(state);
  return state;
}

function syncWealthMirror(state) {
  state.privateWealth = state.privateLife.savings;
}

export function incorporateCompany(state, form = 'ug') {
  if (state.legalForm) return { ok: true };
  if (form === 'holding' && state.cash >= 16000) {
    state.legalForm = 'holding';
    state.cash -= 2400;
    state.hype = clamp(state.hype + 8, 0, 100);
    pushNews(
      state,
      'Notariat · Holding-Struktur 🏛️',
      `${state.companyName} Holding + Tochter-GmbH gegründet (-2.400 €): 0 % Gewerbesteuer auf Bestandsmieten UND 95 % steuerfreie Objekt-Verkäufe (§ 8b KStG)!`
    );
  } else if (form === 'vvgmbh' && state.cash >= 13000) {
    state.legalForm = 'vvgmbh';
    state.cash -= 1400;
    pushNews(
      state,
      'Notariat · vvGmbH 🏘️',
      `${state.companyName} vermögensverwaltende GmbH eingetragen (-1.400 €): Erweiterte Gewerbesteuerkürzung (§ 9 Nr. 1 GewStG = 0 % Gewerbesteuer auf Mieten) aktiv!`
    );
  } else if (form === 'gmbh' && state.cash >= 13000) {
    state.legalForm = 'gmbh';
    state.cash -= 1200;
    state.hype = clamp(state.hype + 6, 0, 100);
    pushNews(state, 'Handelsregister ⚖️', `${state.companyName} GmbH eingetragen (-1.200 € Gebühren).`);
  } else {
    state.legalForm = 'ug';
    state.cash -= 500;
    pushNews(state, 'Handelsregister ⚖️', `${state.companyName} UG (haftungsbeschränkt) eingetragen (-500 € Gebühren).`);
  }
  evaluateAchievements(state);
  return { ok: true };
}

export function pushNews(state, sender, text) {
  state.newsFeed.unshift({ month: state.month, sender, text });
  state.unreadNews += 1;
}

export function getEmployeePower(emp) {
  const sen = SENIORITY_LEVELS[emp.seniority] || SENIORITY_LEVELS[0];
  const wm = WORK_MODELS.find((w) => w.id === emp.workModel) || WORK_MODELS[0];
  const goal = EMPLOYEE_GOALS.find((g) => g.id === (emp.goalFocus || 'balanced')) || EMPLOYEE_GOALS[0];
  const hoursMod = (emp.hoursPct || 100) / 100;
  const skillFactor = 0.6 + (emp.skill / 100) * 0.78;
  const moraleFactor = 0.65 + (emp.morale / 100) * 0.5;
  const stressPenalty = emp.stress >= 80 ? 0.72 : emp.stress >= 65 ? 0.9 : 1.0;
  const traitBonus = emp.trait === 'Qualitäts-Fokus' ? 1.08 : 1.0;
  return +(sen.outputMult * hoursMod * skillFactor * moraleFactor * wm.outputMod * goal.outputMod * stressPenalty * traitBonus).toFixed(2);
}

// ==================== REALISTISCHE IMMOBILIEN-UNTERNEHMENS-FUNKTIONEN ====================
export function refreshPropertyMarket(state) {
  const scoutPwr = state.employees
    .filter((e) => e.role === 'sales')
    .reduce((s, e) => s + getEmployeePower(e), 0);
  state.realEstate.marketDeals = generatePropertyMarketDeals(state, () => nextRandom(state), scoutPwr);
  return { ok: true };
}

export function inspectPropertyDeal(state, dealId) {
  const deal = state.realEstate.marketDeals.find((d) => d.dealId === dealId);
  if (!deal) return { ok: false, message: 'Exposé nicht mehr am Markt.' };
  if (deal.inspected) return { ok: false, message: 'Gutachten liegt bereits vor.' };
  if (state.cash < 2800) return { ok: false, message: '2.800 € für Bausachverständigen benötigt.' };

  state.cash -= 2800;
  deal.inspected = true;
  state.knowledge += 1;
  const finding = deal.hasHiddenDefect
    ? `⚠️ Gutachter-Befund: ${deal.possibleDefect.text}! Nutze das jetzt in der Preisverhandlung für massiven Nachlass!`
    : '✅ Gutachter-Befund: Trockene Substanz, Dach & Leitungen in ordentlichem Zustand!';
  return { ok: true, message: finding };
}

export function negotiatePropertyDeal(state, dealId) {
  const deal = state.realEstate.marketDeals.find((d) => d.dealId === dealId);
  if (!deal) return { ok: false };
  if (deal.negotiated) return { ok: false, message: 'Verkäufer hat sein letztes Wort bereits gegeben.' };

  deal.negotiated = true;
  const scoutPwr = state.employees
    .filter((e) => e.role === 'sales')
    .reduce((s, e) => s + getEmployeePower(e), 0);

  let discountPct = 0.03 + Math.min(0.04, state.knowledge * 0.004) + Math.min(0.04, scoutPwr * 0.02);
  if (deal.inspected && deal.hasHiddenDefect) {
    discountPct += deal.possibleDefect.fixDiscount;
  }
  discountPct = clamp(discountPct, 0.03, 0.16);

  deal.negotiatedPrice = Math.round((deal.askingPrice * (1 - discountPct)) / 5000) * 5000;
  if (scoutPwr >= 0.8 && deal.brokerPct > 0) {
    deal.brokerPct = +(deal.brokerPct * 0.5).toFixed(4);
  }
  deal.factor = +(deal.negotiatedPrice / Math.max(1, deal.annualIstRent)).toFixed(1);
  deal.grossYieldPct = +((deal.annualIstRent / deal.negotiatedPrice) * 100).toFixed(2);

  const saved = deal.askingPrice - deal.negotiatedPrice;
  return {
    ok: true,
    message: `🤝 Verhandlungserfolg: Kaufpreis um -${saved.toLocaleString('de-DE')} € auf ${deal.negotiatedPrice.toLocaleString('de-DE')} € gesenkt (Faktor ${deal.factor}x)!`
  };
}

export function acquirePortfolioBuilding(state, dealId, financingModeId = 'balanced') {
  const idx = state.realEstate.marketDeals.findIndex((d) => d.dealId === dealId);
  if (idx === -1) return { ok: false, message: 'Objekt nicht gefunden.' };
  const deal = state.realEstate.marketDeals[idx];
  const fin = FINANCING_MODES.find((f) => f.id === financingModeId) || FINANCING_MODES[1];

  const price = deal.negotiatedPrice;
  const ancillaryPct = deal.grunderwerbsteuerPct + deal.notaryPct + deal.brokerPct;
  const ancillaryCost = Math.round(price * ancillaryPct);
  const equityDown = Math.round(price * fin.ekPct);
  const totalCashNeeded = equityDown + ancillaryCost;

  if (state.cash < totalCashNeeded) {
    return {
      ok: false,
      message: `Benötigt ${totalCashNeeded.toLocaleString('de-DE')} € (${Math.round(fin.ekPct * 100)} % Kaufpreis-EK + ${ancillaryCost.toLocaleString('de-DE')} € Kaufnebenkosten).`
    };
  }

  state.cash -= totalCashNeeded;
  state.taxes.iabReserve = 0;

  const b = {
    id: `bld_${state.month}_${Math.floor(nextRandom(state) * 99999)}`,
    title: deal.title,
    location: deal.location,
    emoji: deal.emoji,
    units: deal.units,
    areaSqm: deal.areaSqm,
    costBasis: price + ancillaryCost,
    marketValue: price,
    debt: price - equityDown,
    interestAnnual: fin.interestAnnual,
    tilgungAnnual: fin.tilgungAnnual,
    rentPerSqm: deal.istRentSqm,
    mietspiegelMaxSqm: deal.mietspiegelMaxSqm,
    vacancyPct: deal.vacancyPct,
    energyClass: deal.energyClass,
    afaRateAnnual: 0.02, // 2% Standard-Gebaeude-AfA (steigerbar per Gutachten / Neubau!)
    renovatedGeg: false,
    atticBuilt: false,
    canAddAtticUnits: deal.canAddAtticUnits,
    atticCost: deal.atticCost,
    renovationCost: deal.renovationCost,
    kfwSubsidyPct: deal.kfwSubsidyPct,
    uninspectedDefectRisk: !deal.inspected && deal.hasHiddenDefect
  };
  recalcBuildingMarketValue(b);
  state.realEstate.portfolioBuildings.push(b);
  state.realEstate.marketDeals.splice(idx, 1);

  // Bei Immobilien-Startups zaehlen verwaltete/eigene Wohneinheiten auch direkt zur operativen Groesse!
  if (state.isRealEstateStartup) {
    state.customers += b.units;
  }

  pushNews(
    state,
    'Notarieller Kaufvertrag 🏘️',
    `„${b.title}“ (${b.units} WE, ${b.areaSqm} m²) für ${price.toLocaleString('de-DE')} € erworben!`
  );
  checkMilestonesAndRaces(state);
  return { ok: true, confetti: true, building: b, message: `🏘️ Objekt „${b.title}“ ins Portfolio aufgenommen!` };
}

export function managePortfolioBuilding(state, buildingId, action, valueParam = 0) {
  const idx = state.realEstate.portfolioBuildings.findIndex((b) => b.id === buildingId);
  if (idx === -1) return { ok: false, message: 'Gebäude nicht gefunden.' };
  const b = state.realEstate.portfolioBuildings[idx];
  const m = computeMetrics(state);

  // 1) Kaltmiete €/m² im Rahmen des Mietspiegels anpassen
  if (action === 'adjust-rent') {
    const delta = Number(valueParam) || 0.6;
    const nextRent = +(b.rentPerSqm + delta).toFixed(2);
    if (nextRent < 4.5) return { ok: false };
    if (nextRent > b.mietspiegelMaxSqm + 0.5) {
      b.vacancyPct = clamp(b.vacancyPct + 0.08, 0, 0.5);
      state.extraImpact = +(state.extraImpact - 0.12).toFixed(2);
      return {
        ok: false,
        message: `⚠️ Mietpreisbremse überschritten (Mietspiegel max. ${b.mietspiegelMaxSqm.toFixed(2)} €/m²)! Mieterverein widerspricht & Fluktuation steigt.`
      };
    }
    b.rentPerSqm = nextRent;
    recalcBuildingMarketValue(b);
    return {
      ok: true,
      message: `💶 Neue Kaltmiete für „${b.title}“: ${b.rentPerSqm.toFixed(2)} €/m² (neuer Ertragswert: ${b.marketValue.toLocaleString('de-DE')} €)!`
    };
  }

  // 2) Leerstand neu vermieten (Exposé + Bonitätsprüfung)
  if (action === 'fill-vacancy') {
    if (b.vacancyPct <= 0.02) return { ok: false, message: 'Das Haus ist bereits voll vermietet!' };
    if (state.cash < 1600) return { ok: false, message: '1.600 € Vermarktungsbudget benötigt.' };
    state.cash -= 1600;
    b.vacancyPct = Math.max(0.01, +(b.vacancyPct - 0.14 - m.rolePower.support * 0.04).toFixed(2));
    recalcBuildingMarketValue(b);
    return { ok: true, confetti: true, message: `🔑 Leerstand in „${b.title}“ auf ${Math.round(b.vacancyPct * 100)} % gesenkt!` };
  }

  // 3) Energetische GEG-/KfW-Sanierung (Wärmepumpe, Dämmung, Mieterstrom-PV)
  if (action === 'geg-renovate') {
    if (b.renovatedGeg) return { ok: false, message: 'Bereits energetisch saniert!' };
    const bauleiterDiscount = Math.min(0.32, m.rolePower.dev * 0.06 + state.productLevel * 0.004 + (state.operations?.extraRenoDiscount || 0));
    const grossCost = Math.round(b.renovationCost * (1 - bauleiterDiscount));
    const denaBonus = Math.min(0.08, m.rolePower.ai * 0.03);
    const kfwGrant = Math.round(grossCost * (b.kfwSubsidyPct + denaBonus));
    const netCost = grossCost - kfwGrant;

    if (state.cash < netCost) {
      return { ok: false, message: `${netCost.toLocaleString('de-DE')} € Netto-Sanierungsbudget (nach ${kfwGrant.toLocaleString('de-DE')} € KfW-Zuschuss) benötigt.` };
    }
    state.cash -= netCost;
    b.renovatedGeg = true;
    b.uninspectedDefectRisk = false;
    b.costBasis += netCost;
    b.energyClass = state.productLevel >= 11 ? 'A+' : 'B';
    // Faire Modernisierungsumlage (§ 559 BGB) + hoeherer Mietspiegel fuer sanierten Wohnraum
    b.mietspiegelMaxSqm = +(b.mietspiegelMaxSqm + 1.8).toFixed(2);
    b.rentPerSqm = +(b.rentPerSqm + 1.25).toFixed(2);
    b.vacancyPct = Math.max(0.01, +(b.vacancyPct - 0.06).toFixed(2));
    recalcBuildingMarketValue(b);
    state.extraImpact = +(state.extraImpact + 0.22).toFixed(2);

    return {
      ok: true,
      confetti: true,
      message: `☀️ GEG-Sanierung auf Klasse ${b.energyClass} fertig! +${kfwGrant.toLocaleString('de-DE')} € KfW-Zuschuss verrechnet, Wert springt auf ${b.marketValue.toLocaleString('de-DE')} €!`
    };
  }

  // 4) Dachgeschoss-Ausbau / Nachverdichtung (+neue Wohneinheiten!)
  if (action === 'build-attic') {
    if (b.atticBuilt || !b.canAddAtticUnits) return { ok: false, message: 'Dachgeschoss bereits ausgebaut.' };
    if (state.cash < b.atticCost) return { ok: false, message: `${b.atticCost.toLocaleString('de-DE')} € Baukosten benötigt.` };
    state.cash -= b.atticCost;
    b.atticBuilt = true;
    const addedSqm = b.canAddAtticUnits * 68;
    b.units += b.canAddAtticUnits;
    b.areaSqm += addedSqm;
    b.costBasis += b.atticCost;
    b.rentPerSqm = +(b.rentPerSqm + 0.55).toFixed(2);
    if (state.isRealEstateStartup) state.customers += b.canAddAtticUnits;
    recalcBuildingMarketValue(b);
    state.extraImpact = +(state.extraImpact + 0.14).toFixed(2);
    return {
      ok: true,
      confetti: true,
      message: `🏗️ +${b.canAddAtticUnits} neue Dachgeschoss-Wohnungen (+${addedSqm} m²) fertiggestellt!`
    };
  }

  // 5) Restnutzungsdauer-Gutachten / Erhoehte AfA (4% statt 2%!)
  if (action === 'afa-gutachten') {
    if (b.afaRateAnnual >= 0.04) return { ok: false, message: 'Erhöhte AfA ist für dieses Gebäude bereits anerkannt.' };
    if (state.cash < 2200) return { ok: false, message: '2.200 € Gutachterkosten benötigt.' };
    state.cash -= 2200;
    b.afaRateAnnual = 0.04;
    return {
      ok: true,
      message: `🧾 Gutachten vom Finanzamt anerkannt: Gebäude-AfA verdoppelt sich von 2 % auf 4 % p.a.!`
    };
  }

  // 6) Objekt verkaufen (mit 3-Objekt-Grenze / Holding-Steuerlogik!)
  if (action === 'sell-building') {
    const netProceedsBeforeTax = Math.max(0, b.marketValue - b.debt);
    const capitalGain = Math.max(0, b.marketValue - b.costBasis);
    state.taxes.soldObjectsCount += 1;

    // In einer Holding (§ 8b KStG Share Deal) sind 95% des Veräußerungsgewinns steuerfrei (~1,5% effektive Steuer)!
    let saleTax = 0;
    if (capitalGain > 0) {
      const rate = state.legalForm === 'holding' ? 0.015 : m.effectiveTaxRate;
      saleTax = Math.round(capitalGain * rate);
    }
    const netCashIn = Math.max(0, netProceedsBeforeTax - saleTax);
    state.cash += netCashIn;
    state.taxes.totalTaxesPaid += saleTax;
    if (state.isRealEstateStartup) {
      state.customers = Math.max(0, state.customers - b.units);
    }
    state.realEstate.portfolioBuildings.splice(idx, 1);

    let warn = '';
    if (state.legalForm === 'vvgmbh' && state.taxes.soldObjectsCount > 3) {
      state.legalForm = 'gmbh';
      warn = ' ⚠️ ACHTUNG: >3 Verkäufe überschreiten die Grenze zum gewerblichen Grundstückshandel — vvGmbH verliert die 0-%-Gewerbesteuerbefreiung!';
    }

    pushNews(
      state,
      'Objekt-Veräußerung 💰',
      `„${b.title}“ verkauft: +${netCashIn.toLocaleString('de-DE')} € Netto-Zufluss (nach Darlehensablösung & ${saleTax.toLocaleString('de-DE')} € Steuer).${warn}`
    );
    return { ok: true, confetti: true, message: `💰 +${netCashIn.toLocaleString('de-DE')} € Nettoerlös verbucht!${warn}` };
  }

  return { ok: false };
}

// ==================== 5-PHASEN-BAUTRÄGER-PROJEKTENTWICKLUNG ====================
export function startBautraegerProject(state, plotId) {
  const tpl = DEV_PLOT_TEMPLATES.find((t) => t.id === plotId);
  if (!tpl) return { ok: false };
  const landEquity = Math.round(tpl.landPrice * 0.3); // 25% EK + Nebenkosten
  if (state.cash < landEquity) {
    return { ok: false, message: `${landEquity.toLocaleString('de-DE')} € Grundstücks-Eigenkapital benötigt.` };
  }

  state.cash -= landEquity;
  const proj = {
    uid: `bt_${state.month}_${Math.floor(nextRandom(state) * 99999)}`,
    tplId: tpl.id,
    title: tpl.title,
    location: tpl.location,
    emoji: tpl.emoji,
    units: tpl.units,
    livingSqm: tpl.livingSqm,
    landPrice: tpl.landPrice,
    constructionBudget: tpl.constructionBudget,
    kfwQngSubsidy: tpl.kfwQngSubsidy,
    targetSaleVolume: tpl.livingSqm * tpl.targetSalePerSqm,
    targetRentPerSqm: tpl.targetRentPerSqm,
    equityInvested: landEquity,
    bankDevDebt: tpl.landPrice - Math.round(tpl.landPrice * 0.25),
    phase: 1, // 1..5
    phaseProgress: 0,
    presalePct: 0, // Ziel >= 30% in Phase 3 (MaBV)!
    soilChecked: false,
    fastTrackPermit: false,
    contractingMode: 'gu', // 'gu' (Generaluebernehmer Festpreis) | 'einzel' (Einzelvergabe +15% Marge, Baukostenrisiko)
    buildMonthsLeft: 3
  };
  state.realEstate.devProjects.push(proj);
  pushNews(state, 'Bauträger-Grundstück 🏗️', `Grundstück für „${tpl.title}“ gesichert — Phase 1 (Baugrundprüfung) gestartet!`);
  return { ok: true, confetti: true, project: proj, message: `🏗️ Bauträger-Projekt „${tpl.title}“ gestartet!` };
}

export function stepBautraegerProject(state, projUid, choice) {
  const idx = state.realEstate.devProjects.findIndex((p) => p.uid === projUid);
  if (idx === -1) return { ok: false, message: 'Projekt nicht gefunden.' };
  const p = state.realEstate.devProjects[idx];
  const m = computeMetrics(state);

  // Phase 1 -> Phase 2 (Baugrund & Altlasten)
  if (p.phase === 1) {
    if (choice === 'soil-report') {
      if (state.cash < 4500) return { ok: false, message: '4.500 € für Baugrundgutachten benötigt.' };
      state.cash -= 4500;
      p.equityInvested += 4500;
      p.soilChecked = true;
    }
    p.phase = 2;
    return { ok: true, message: '📐 Phase 2 erreicht: Architektur & Bauantrag beim Bauamt!' };
  }

  // Phase 2 -> Phase 3 (Bauantrag & §34 / B-Plan)
  if (p.phase === 2) {
    if (choice === 'citizen-dialog') {
      if (state.cash < 5500) return { ok: false, message: '5.500 € für Planungswerkstatt & Bürgerdialog benötigt.' };
      state.cash -= 5500;
      p.equityInvested += 5500;
      p.fastTrackPermit = true;
      p.presalePct += 12;
      state.extraImpact = +(state.extraImpact + 0.15).toFixed(2);
    }
    p.phase = 3;
    return { ok: true, confetti: true, message: '📜 Baugenehmigung erteilt! Jetzt Phase 3: 30 % MaBV-Vorvertrieb für die Bankfreigabe!' };
  }

  // Phase 3 -> Phase 4 (MaBV-Vorvertrieb >= 30 %)
  if (p.phase === 3) {
    if (choice === 'presale-push') {
      if (state.cash < 7500) return { ok: false, message: '7.500 € für 3D-Exposé & Muster-Vermarktung benötigt.' };
      state.cash -= 7500;
      p.equityInvested += 7500;
      const gain = Math.round(18 + m.rolePower.sales * 8 + m.rolePower.marketer * 6);
      p.presalePct = Math.min(100, p.presalePct + gain);
      if (p.presalePct >= 30) {
        return {
          ok: true,
          confetti: true,
          message: `🎯 30-%-MaBV-Hürde geknackt (${p.presalePct} %)! Wähle jetzt GU-Festpreis oder Einzelvergabe für den Baustart!`
        };
      }
      return {
        ok: true,
        message: `📈 Vorverkaufsquote jetzt bei ${p.presalePct} % (Bank verlangt mind. 30 % vor Baustart — starte noch eine Vermarktungsrunde oder warte 1 Monat!).`
      };
    }
    if (p.presalePct < 30) {
      return {
        ok: false,
        message: `Vorverkaufsquote liegt erst bei ${p.presalePct} % — Bank verlangt mindestens 30 % vor Baustart!`
      };
    }
    p.phase = 4;
    p.contractingMode = choice === 'einzel' ? 'einzel' : 'gu';
    p.buildMonthsLeft = p.fastTrackPermit ? 2 : 3;
    return {
      ok: true,
      confetti: true,
      message: `🏦 Bank gibt Baukredit frei — Rohbau startet (${p.contractingMode === 'einzel' ? 'Einzelvergabe' : 'GU-Festpreis'}, ${p.buildMonthsLeft} Monate Bauzeit)!`
    };
  }

  // Phase 5: Abschluss & Verwertung!
  if (p.phase === 5) {
    const bauRabatt = Math.min(0.14, m.rolePower.dev * 0.04 + state.productLevel * 0.003);
    const modeFactor = p.contractingMode === 'einzel' ? 0.91 : 1.0;
    const soilPenalty = !p.soilChecked && nextRandom(state) < 0.35 ? 95000 : 0;
    const finalBuildCost = Math.round(p.constructionBudget * modeFactor * (1 - bauRabatt)) + soilPenalty;
    const totalDebt = p.bankDevDebt + Math.round(finalBuildCost * 0.85) - p.kfwQngSubsidy;
    const extraEqUsed = Math.round(finalBuildCost * 0.15);

    state.realEstate.devProjects.splice(idx, 1);

    if (choice === 'hold-portfolio') {
      const cashEqPaid = Math.min(Math.max(0, state.cash), extraEqUsed);
      const rolledToDebt = Math.max(0, extraEqUsed - cashEqPaid);
      state.cash -= cashEqPaid;
      const newB = {
        id: p.uid,
        title: `${p.title} (Neubau-Bestand)`,
        location: p.location,
        emoji: p.emoji,
        units: p.units,
        areaSqm: p.livingSqm,
        costBasis: p.landPrice + finalBuildCost - p.kfwQngSubsidy,
        marketValue: Math.round(p.targetSaleVolume * 0.96),
        debt: Math.max(0, totalDebt + rolledToDebt),
        interestAnnual: 0.034, // guenstiger KfW-Neubauzins!
        tilgungAnnual: 0.02,
        rentPerSqm: p.targetRentPerSqm,
        mietspiegelMaxSqm: +(p.targetRentPerSqm + 1.5).toFixed(2),
        vacancyPct: 0.02,
        energyClass: 'A+',
        afaRateAnnual: 0.05, // 5 % Sonder-/degressive Neubau-AfA (§ 7b EStG)!
        renovatedGeg: true,
        atticBuilt: true,
        canAddAtticUnits: 0,
        atticCost: 0,
        renovationCost: 0,
        kfwSubsidyPct: 0
      };
      state.realEstate.portfolioBuildings.push(newB);
      if (state.isRealEstateStartup) state.customers += p.units;
      state.extraImpact = +(state.extraImpact + 0.35).toFixed(2);
      return {
        ok: true,
        confetti: true,
        message: `🔑 Neubau mit 5 % Neubau-AfA (§ 7b EStG) ins eigene Portfolio übernommen (+${Math.round(p.livingSqm * p.targetRentPerSqm).toLocaleString('de-DE')} €/Mon. Kaltmiete)!`
      };
    }

    const grossSale = choice === 'weg-single' ? p.targetSaleVolume : Math.round(p.targetSaleVolume * 0.91);
    const grossProfit = Math.max(0, grossSale - p.landPrice - finalBuildCost + p.kfwQngSubsidy);
    const taxRate = state.legalForm === 'holding' && choice === 'global-exit' ? 0.015 : m.effectiveTaxRate;
    const devTax = Math.round(grossProfit * taxRate);
    const cashPayout = Math.max(0, grossSale - totalDebt - extraEqUsed - devTax);

    state.cash += cashPayout;
    state.taxes.totalTaxesPaid += devTax;
    state.extraImpact = +(state.extraImpact + 0.25).toFixed(2);

    return {
      ok: true,
      confetti: true,
      message: `🥂 Bauträger-Exit perfekt! +${cashPayout.toLocaleString('de-DE')} € Netto-Zufluss in die Firmenkasse (Projektgewinn vor Steuer: ${grossProfit.toLocaleString('de-DE')} €)!`
    };
  }

  return { ok: false, message: 'Rohbau läuft noch — schließe den Monat ab, um den Baufortschritt voranzubringen!' };
}

export function computeMetrics(state) {
  ensureV6State(state);
  const arch = FOUNDER_ARCHETYPES.find((a) => a.id === state.archetypeId) || FOUNDER_ARCHETYPES[0];
  const idea = STARTUP_IDEAS.find((i) => i.id === state.ideaId) || STARTUP_IDEAS[0];
  const hq = HQ_PROPERTIES.find((p) => p.id === state.realEstate.hqId) || HQ_PROPERTIES[0];
  const taxAdvisor = TAX_ADVISOR_TIERS.find((t) => t.id === state.taxes.advisorTier) || TAX_ADVISOR_TIERS[0];
  const priv = computePrivateFinances(state);
  const pf = computePortfolioSummary(state.realEstate);

  const hiredCount = state.employees.length;
  const teamCount = 1 + hiredCount;
  const rolePower = { dev: 0, marketer: 0, support: 0, sales: 0, ai: 0 };
  const roleCounts = { dev: 0, marketer: 0, support: 0, sales: 0, ai: 0 };
  let grossSalaries = 0;
  let usedDesks = 1;
  let workModelImpactBonus = 0;
  let executiveCount = 0;
  let mentorCount = 0;

  for (const emp of state.employees) {
    const pwr = getEmployeePower(emp);
    rolePower[emp.role] = (rolePower[emp.role] || 0) + pwr;
    roleCounts[emp.role] = (roleCounts[emp.role] || 0) + 1;
    grossSalaries += Math.round(emp.salary * ((emp.hoursPct || 100) / 100));
    const wm = WORK_MODELS.find((w) => w.id === emp.workModel) || WORK_MODELS[0];
    usedDesks += wm.deskUse;
    if (wm.impactBonus) workModelImpactBonus += wm.impactBonus;
    if (emp.seniority >= 4) executiveCount += 1;
    if (emp.goalFocus === 'mentor' && emp.seniority >= 2) mentorCount += 1;
  }
  usedDesks = Math.ceil(usedDesks);

  const ceoGross = state.privateLife.ceoGrossSalary || 0;
  const companyCarCost = priv.car.companyCar ? priv.car.companyMonthlyCost || 540 : 0;
  const payrollTaxes = Math.round((grossSalaries + ceoGross * 0.5) * 0.2);
  const totalPersonnelCost = grossSalaries + ceoGross + payrollTaxes + companyCarCost;

  // Basis-AP + F&E-Automatisierungsstufen (+1 bis +3 dauerhafte AP!) + Produktreife-Bonus ab Stufe 18
  let baseTeamAp = 2;
  if (state.job.employed) {
    baseTeamAp = state.job.hoursPct <= 60 ? 2 : 1;
  } else {
    if (teamCount >= 8 || executiveCount >= 2) baseTeamAp = 4;
    else if (teamCount >= 4 || executiveCount >= 1) baseTeamAp = 3;
  }
  if (!state.job.employed && state.privateLife.happiness >= 92 && teamCount >= 2 && baseTeamAp < 4) {
    baseTeamAp += 1;
  }
  const rdApBonus = (state.operations.apRdLevel || 0) + (state.productLevel >= 18 ? 1 : 0);
  const maxAp = clamp(baseTeamAp + rdApBonus, 1, 8);

  const freeDesks = Math.max(0, hq.maxDesks - usedDesks);
  const deskOvercrowded = usedDesks > hq.maxDesks;
  let upgradeOpSaving = 0;
  let upgradeCo2Cut = 0;
  let upgradeImpact = 0;
  let upgradeCapAdd = 0;

  for (const upId of state.realEstate.upgrades) {
    const up = BUILDING_UPGRADES.find((u) => u.id === upId);
    if (up) {
      upgradeOpSaving += up.opSaving || 0;
      upgradeCo2Cut += up.co2Cut || 0;
      upgradeImpact += up.impactAdd || 0;
      upgradeCapAdd += up.capacityAdd || 0;
    }
  }

  const hqRent = state.realEstate.hqOwned ? 0 : hq.monthlyRent;
  const hqOperatingCost = Math.max(60, hq.operatingCost - upgradeOpSaving);
  const subleaseIncome = state.realEstate.subleaseFreeDesks ? freeDesks * 180 : 0;
  const spinoffMonthlyIncome =
    state.spinoffs.reduce((s, sp) => s + (sp.monthlyProfitShare || 0), 0) +
    (state.operations.extraLicenseIncomeMonthly || 0);
  const invRentIncome =
    state.realEstate.investmentProps.reduce((s, p) => s + p.monthlyRentIncome, 0) + pf.monthlyColdRent;
  const totalRentalIncome = subleaseIncome + invRentIncome + spinoffMonthlyIncome;

  const hqAndPassiveDebt =
    state.realEstate.mortgageDebt +
    state.realEstate.investmentProps.reduce((s, p) => s + p.mortgageDebt, 0);
  const mortgageRateMonthly = (arch.mods.taxSkill ? 0.039 : 0.042) / 12;
  const mortgageInterest = Math.round(hqAndPassiveDebt * mortgageRateMonthly) + pf.monthlyInterest;
  const mortgagePrincipal = Math.round(hqAndPassiveDebt * (0.018 / 12)) + pf.monthlyTilgung;
  const totalMortgageDebt = hqAndPassiveDebt + pf.totalDebt;

  const devProjectsEquity = (state.realEstate.devProjects || []).reduce((s, p) => s + p.equityInvested, 0);
  const legacyProjectsVal = (state.realEstate.propProjects || [])
    .filter((p) => p.status === 'building')
    .reduce((s, p) => s + p.investedSoFar, 0);

  const totalRealEstateValue =
    (state.realEstate.hqOwned ? state.realEstate.hqMarketValue : 0) +
    state.realEstate.investmentProps.reduce((s, p) => s + p.marketValue, 0) +
    pf.totalMarketValue +
    devProjectsEquity +
    legacyProjectsVal;
  const netRealEstateEquity = Math.max(0, totalRealEstateValue - totalMortgageDebt);
  const spinoffEquityValue = state.spinoffs.reduce(
    (s, sp) => s + Math.round((sp.valuation || 0) * ((sp.equityPct || 45) / 100)),
    0
  );

  const maxCapacity = Math.round((state.baseCapacity + upgradeCapAdd) * Math.pow(2, state.infraLevel));
  const supportCapacity = Math.round(100 + rolePower.support * 155);

  // Kostensenkungs-Entwicklungen (F&E) wirken direkt auf variable Stueckkosten & Basis-Fixkosten!
  const overheadCutPct = clampReduction(
    (state.operations.leanOverheadLevel || 0) * 0.14 + (state.operations.extraOverheadCut || 0),
    0.55
  );
  const varCostCutPct = clampReduction(
    (state.operations.unitEfficiencyLevel || 0) * 0.12 + (state.operations.extraVarCostCut || 0),
    0.5
  );

  const revenue = Math.round(state.customers * state.price);
  const rawVarCostPerCustomer = Math.round(idea.fairPrice * idea.varCostPct);
  const varCostPerCustomer = Math.max(1, Math.round(rawVarCostPerCustomer * (1 - varCostCutPct)));
  const rawVariableCosts = state.customers * rawVarCostPerCustomer + pf.monthlyNonRecovCosts;
  const variableCosts = Math.round(rawVariableCosts * (1 - varCostCutPct));
  const varCostSavedEur = Math.max(0, rawVariableCosts - variableCosts);
  const vatCollected = Math.round(revenue * 0.19);

  let esgFixedCost = 0;
  let esgPerCustCost = 0;
  let co2Reduction = upgradeCo2Cut;
  let esgImpactSum = 0;

  for (const m of ESG_MEASURES) {
    if (state.esg[m.id]) {
      esgFixedCost += m.fixedMonthlyCost;
      esgPerCustCost += m.monthlyCostPerCust;
      co2Reduction += m.co2ReductionPct;
      esgImpactSum += m.impactBonus;
    }
  }
  const esgTotalCost = Math.round(esgFixedCost + state.customers * esgPerCustCost);
  const rawCo2Tons = 0.22 + state.customers * 0.034 + teamCount * 0.08;
  const netCo2Tons = +(rawCo2Tons * clamp(1 - co2Reduction, 0.08, 1)).toFixed(2);
  const co2Tax = Math.round(netCo2Tons * 60);

  const rawFixedOverhead = Math.round(
    (idea.fixedBase + (state.markets - 1) * 2600 + state.infraLevel * 1600) *
      (arch.mods.overheadMod || 1)
  );
  const fixedOverhead = Math.max(120, Math.round(rawFixedOverhead * (1 - overheadCutPct)));
  const overheadSavedEur = Math.max(0, rawFixedOverhead - fixedOverhead);

  const bankLoanInterest = Math.round(state.bankDebt * 0.0075);
  const silentMezzanineFee = state.investorState.silentCapitalMonthlyShare || 0;
  const advisorCost = taxAdvisor.monthlyFee;
  const marketingRecurring = state.marketing.monthlyBudget || 0;
  const abTestingFee = state.marketing.abTestingActive ? 450 : 0;
  const vcManagementIncome = state.career.vcFundActive ? 12000 : 0;

  const hqAndInvVal =
    (state.realEstate.hqOwned ? state.realEstate.hqMarketValue : 0) +
    state.realEstate.investmentProps.reduce((s, p) => s + p.marketValue, 0);
  const buildingAfaMonthly = Math.round((hqAndInvVal * 0.03) / 12) + pf.monthlyAfa;
  const hardwareAfaMonthly = Math.round(state.hardwareAssetValue * 0.02);
  const totalMonthlyAfa = buildingAfaMonthly + hardwareAfaMonthly;

  const kstRate = 0.15825;
  const hasGewStExemption = state.legalForm === 'vvgmbh' || state.legalForm === 'holding';
  const gewstRate = hasGewStExemption ? 0 : 0.035 * (hq.gewerbesteuerHebesatz / 100);
  const effectiveTaxRate = +((kstRate + gewstRate) * (1 - taxAdvisor.taxSavingPct)).toFixed(4);

  const operatingExpenses =
    fixedOverhead +
    variableCosts +
    totalPersonnelCost +
    hqRent +
    hqOperatingCost +
    esgTotalCost +
    co2Tax +
    advisorCost +
    marketingRecurring +
    abTestingFee +
    bankLoanInterest +
    silentMezzanineFee +
    mortgageInterest;

  const operatingPreTaxProfit = revenue + totalRentalIncome + vcManagementIncome - operatingExpenses;
  const taxableBeforeCarry = operatingPreTaxProfit - totalMonthlyAfa;
  let estimatedMonthlyTax = 0;
  if (taxableBeforeCarry > 0) {
    const afterCarry = Math.max(0, taxableBeforeCarry - state.taxes.lossCarryforward - state.taxes.iabReserve);
    estimatedMonthlyTax = Math.round(afterCarry * effectiveTaxRate);
  }

  const totalCashOutflow = operatingExpenses + mortgagePrincipal + estimatedMonthlyTax;
  const netCashflow = revenue + totalRentalIncome + vcManagementIncome - totalCashOutflow;
  const burnRate = netCashflow < 0 ? Math.abs(netCashflow) : 0;
  const runwayMonths = burnRate > 0 ? Math.max(0, Math.floor(state.cash / burnRate)) : 99;

  // Exakte, centgenaue Aufschluesselung fuer das Monatskosten-Cockpit!
  const costBreakdown = {
    rawFixedOverhead,
    overheadCutPct,
    overheadSavedEur,
    fixedOverhead,
    rawVariableCosts,
    varCostCutPct,
    varCostSavedEur,
    variableCosts,
    pfNonRecovCosts: pf.monthlyNonRecovCosts,
    grossSalaries,
    ceoGross,
    payrollTaxes,
    companyCarCost,
    totalPersonnelCost,
    hqRent,
    hqOperatingCost,
    upgradeOpSaving,
    subleaseIncome,
    marketingRecurring,
    abTestingFee,
    esgTotalCost,
    co2Tax,
    bankLoanInterest,
    silentMezzanineFee,
    mortgageInterest,
    mortgagePrincipal,
    advisorCost,
    estimatedMonthlyTax,
    totalCashOutflow
  };

  const totalWeight = Math.max(
    1,
    state.marketing.weights.search +
      state.marketing.weights.social +
      state.marketing.weights.b2b +
      state.marketing.weights.retention
  );
  const retentionShare = state.marketing.weights.retention / totalWeight;
  const retentionMarketingHelp = state.marketing.monthlyBudget >= 1000 ? retentionShare * 0.025 : 0;

  const baseChurnByLvl = Math.max(0.016, 0.148 - state.productLevel * 0.011);
  const priceRatio = state.price / idea.fairPrice;
  const priceChurn = priceRatio > 1.05 ? (priceRatio - 1.05) * 0.13 : (priceRatio - 1) * 0.03;
  const supportOverload = state.customers > supportCapacity ? 0.038 : 0;
  const supportHelp = Math.min(0.06, rolePower.support * 0.012);
  const ecoDesignHelp = state.esg.ecoDesign ? 0.01 : 0;

  const churnRate = clamp(
    baseChurnByLvl + priceChurn + supportOverload - supportHelp - ecoDesignHelp - retentionMarketingHelp - state.churnBonus,
    0.012,
    0.35
  );

  const contributionPerCustomer = Math.max(1, state.price - varCostPerCustomer - esgPerCustCost);
  const ltv = Math.round(contributionPerCustomer / churnRate);

  const devDiscount = Math.min(0.45, rolePower.dev * 0.085);
  const baseDevCost = Math.round(
    1400 * Math.pow(1.31, Math.min(state.productLevel - 1, 13)) * state.devCostMod * (1 - devDiscount)
  );

  const legacyImpact =
    state.career.legacyProjects.reduce((s, lp) => s + lp.impactBonus, 0) +
    (state.career.legacyPledgePct / 100) * 1.2;
  const greenPositioningBonus = state.marketing.positioningFocus === 'green' && esgImpactSum >= 0.35 ? 0.08 : 0;

  const impactMultiplier = +clamp(
    state.baseImpact +
      esgImpactSum +
      (hq.impactBonus || 0) +
      upgradeImpact +
      (priv.car.impactBonus || 0) +
      Math.min(0.28, workModelImpactBonus) +
      greenPositioningBonus +
      state.extraImpact +
      legacyImpact,
    0.3,
    6.0
  ).toFixed(2);

  // Realistische Unternehmensbewertung: Bei Immobilienunternehmen dominiert der NAV (Net Asset Value) + operatives Verwaltungs-Multiple!
  const annualOpRev = revenue * 12;
  const growthMult = clamp(1.0 + Math.min(1.0, (state.demandFunnel + state.customers * 0.25) / 60), 1.0, 2.0);
  const hypeMult = +(1.0 + (state.hype / 100) * 0.35).toFixed(2);
  const prestigeMult = (state.legalForm && state.legalForm !== 'ug' ? 1.08 : 1.0) * (1 + (hq.valBonus || 0));

  const opValuation = annualOpRev * idea.multiple * growthMult * hypeMult * (arch.mods.valMod || 1) * prestigeMult;
  const tractionFloor = 100000 + (state.productLevel - 1) * 28000 + state.customers * 850;
  const valuation =
    Math.round(
      (Math.max(100000, opValuation, tractionFloor) +
        Math.max(0, state.cash) +
        netRealEstateEquity +
        spinoffEquityValue) /
        1000
    ) * 1000;

  const totalLiqPref = state.capTable.investors.reduce(
    (sum, inv) => sum + inv.invested * (inv.liqPrefMultiple || 0),
    0
  );
  const netExitPool = Math.max(0, valuation - state.bankDebt - totalLiqPref);
  const founderStakeValue = Math.round(netExitPool * (state.capTable.founderPct / 100));
  const angelPortfolioValue = state.career.angelInvestments
    .filter((a) => !a.exited)
    .reduce((s, a) => s + a.currentVal, 0);

  const totalFounderWealth =
    state.gameOverReason === 'exit' || state.gameOverReason === 'bankrupt'
      ? priv.privateNetWorth + angelPortfolioValue
      : priv.privateNetWorth + founderStakeValue + angelPortfolioValue;

  const gruenderWerkIndex = Math.round(totalFounderWealth * impactMultiplier);
  const maxCreditLine = Math.max(10000, revenue * 4 + Math.round(netRealEstateEquity * 0.38));
  const availableCredit = Math.max(0, maxCreditLine - state.bankDebt);
  const rndRefundAvailable = Math.round(state.taxes.rndPoolSpend * 0.25);
  const activeMilestone = MILESTONES.find((ms) => !state.completedMilestones.includes(ms.id)) || null;
  const avgMorale =
    hiredCount > 0
      ? Math.round(state.employees.reduce((s, e) => s + e.morale, 0) / hiredCount)
      : 90;

  syncWealthMirror(state);

  return {
    hq,
    priv,
    pf,
    hasGewStExemption,
    teamCount,
    hiredCount,
    mentorCount,
    usedDesks,
    freeDesks,
    deskOvercrowded,
    roleCounts,
    rolePower,
    avgMorale,
    grossSalaries,
    ceoGross,
    companyCarCost,
    payrollTaxes,
    totalPersonnelCost,
    baseTeamAp,
    rdApBonus,
    maxAp,
    maxCapacity,
    supportCapacity,
    revenue,
    vatCollected,
    annualRevenue: (revenue + totalRentalIncome) * 12,
    totalRentalIncome,
    subleaseIncome,
    spinoffMonthlyIncome,
    spinoffEquityValue,
    invRentIncome,
    hqRent,
    hqOperatingCost,
    mortgageInterest,
    mortgagePrincipal,
    totalMortgageDebt,
    totalRealEstateValue,
    netRealEstateEquity,
    costBreakdown,
    varCostPerCustomer,
    variableCosts,
    fixedOverhead,
    esgTotalCost,
    netCo2Tons,
    co2Tax,
    advisorCost,
    marketingRecurring,
    totalMonthlyAfa,
    kstRate,
    gewstRate,
    effectiveTaxRate,
    operatingPreTaxProfit,
    estimatedMonthlyTax,
    operatingExpenses,
    totalCashOutflow,
    netCashflow,
    burnRate,
    runwayMonths,
    churnRate,
    contributionPerCustomer,
    ltv,
    devDiscount,
    baseDevCost,
    impactMultiplier,
    growthMult: +growthMult.toFixed(2),
    marginMult: 1.0,
    hypeMult,
    industryMultiple: idea.multiple,
    valuation,
    totalLiqPref,
    founderStakeValue,
    angelPortfolioValue,
    totalFounderWealth,
    gruenderWerkIndex,
    maxCreditLine,
    availableCredit,
    rndRefundAvailable,
    activeMilestone
  };
}

// ==================== LEGACY PROPTECH WRAPPER + PERSONAL + STEUERN + PRIVAT + NOVA ====================
export function startPropTechProject(state, dealId) {
  const deal = PROPTECH_DEALS.find((d) => d.id === dealId);
  if (!deal) return { ok: false, message: 'Projekt nicht gefunden.' };
  if (state.cash < deal.acquisitionCost) return { ok: false, message: `${deal.acquisitionCost.toLocaleString('de-DE')} € benötigt.` };
  state.cash -= deal.acquisitionCost;
  state.realEstate.propProjects.push({
    uid: `proj_${state.month}_${Math.floor(nextRandom(state) * 9999)}`,
    dealId: deal.id,
    name: deal.name,
    emoji: deal.emoji,
    monthsTotal: deal.durationMonths,
    monthsDone: 0,
    renovationMonthly: Math.round(deal.renovationCost / deal.durationMonths),
    investedSoFar: deal.acquisitionCost,
    kfwGrant: deal.kfwGrant,
    salePayout: deal.acquisitionCost + deal.renovationCost + deal.saleProfitNet,
    saleProfitNet: deal.saleProfitNet,
    holdMonthlyRent: deal.holdMonthlyRent,
    holdEquityValue: deal.holdEquityValue,
    impactAdd: deal.impactAdd,
    status: 'building'
  });
  return { ok: true, confetti: true, message: `🏗️ Bauprojekt „${deal.name}“ gestartet!` };
}

export function finishPropTechProjectChoice(state, projUid, mode = 'sell') {
  const idx = state.realEstate.propProjects.findIndex((p) => p.uid === projUid && p.status === 'ready');
  if (idx === -1) return { ok: false };
  const proj = state.realEstate.propProjects[idx];
  state.realEstate.propProjects.splice(idx, 1);
  if (mode === 'hold') {
    state.realEstate.investmentProps.push({
      id: proj.uid,
      name: `${proj.name} (Bestand)`,
      emoji: proj.emoji,
      marketValue: proj.holdEquityValue + 120000,
      mortgageDebt: 120000,
      monthlyRentIncome: proj.holdMonthlyRent
    });
    state.extraImpact = +(state.extraImpact + proj.impactAdd).toFixed(2);
    return { ok: true, confetti: true, message: `🔑 +${proj.holdMonthlyRent.toLocaleString('de-DE')} €/Mon. Miete gesichert!` };
  }
  state.cash += proj.salePayout;
  return { ok: true, confetti: true, message: `💰 +${proj.salePayout.toLocaleString('de-DE')} € Verkaufserlös!` };
}

export function notifyEmployer(state, honest = true) {
  if (!state.job.employed) return { ok: false };
  state.job.bossNotified = true;
  state.job.bossApprovalStatus = honest ? 'approved' : 'secret-risk';
  if (honest) state.hype = clamp(state.hype + 3, 0, 100);
  return { ok: true, message: honest ? '✅ Nebentätigkeit offiziell genehmigt!' : '🤫 Vorerst geheim gehalten.' };
}

export function setJobHours(state, hoursPct) {
  if (!state.job.employed || ![100, 80, 60].includes(hoursPct)) return { ok: false };
  state.job.hoursPct = hoursPct;
  return { ok: true, message: `⏱️ Arbeitszeit im Hauptberuf auf ${hoursPct} % angepasst!` };
}

export function performEmployerDuty(state) {
  if (!state.job.employed || state.job.workTaskDoneThisMonth) return { ok: false, message: 'Bereits erledigt.' };
  state.job.workTaskDoneThisMonth = true;
  state.job.jobPerformance = clamp(state.job.jobPerformance + 14, 0, 100);
  if (state.job.jobPerformance >= 90 && state.job.level < 3) {
    state.job.level += 1;
    state.job.grossMonthlySalary += 650;
    state.job.positionTitle = state.job.level === 2 ? 'Abteilungsleiter:in' : 'Bereichsdirektor:in';
    return { ok: true, confetti: true, message: `🎉 Im Hauptberuf befördert (+650 € Brutto/Mon.)!` };
  }
  return { ok: true, message: `💼 Pflicht-Projekt abgeliefert (Leistung ${state.job.jobPerformance}/100)!` };
}

export function quitDayJob(state, withZuschuss = true) {
  if (!state.job.employed) return { ok: false };
  state.job.employed = false;
  state.sideHustle = false;
  state.actionsLeft += 1;
  if (withZuschuss && state.planGrade !== 'C') state.job.gruendungszuschussMonthsLeft = 6;
  return { ok: true, confetti: true, message: '🚀 Hauptberuf beendet — 100 % Vollzeit fürs eigene Unternehmen!' };
}

export function negotiateSeveranceExit(state) {
  if (!state.job.employed || state.job.jobPerformance < 65) return { ok: false, message: 'Mindestens 65 Leistung nötig.' };
  const sev = Math.round(state.job.grossMonthlySalary * (1.5 + state.job.level * 0.6));
  state.privateLife.savings += sev;
  state.job.employed = false;
  state.sideHustle = false;
  state.actionsLeft += 1;
  syncWealthMirror(state);
  return { ok: true, confetti: true, message: `🤝 +${sev.toLocaleString('de-DE')} € Abfindung aufs Privatkonto!` };
}

export function setCeoSalary(state, grossAmount) {
  state.privateLife.ceoGrossSalary = clamp(Math.round(Number(grossAmount) || 0), 0, 25000);
  return { ok: true, message: `💶 Geschäftsführer-Gehalt: ${state.privateLife.ceoGrossSalary.toLocaleString('de-DE')} €/Mon.` };
}

export function payDividendToPrivate(state, grossDividend) {
  const amt = Math.round(Number(grossDividend) || 0);
  if (amt <= 0 || state.cash < amt + 10000) return { ok: false, message: 'Mindestens 10.000 € Kassenpuffer nötig.' };
  const kapEst = Math.round(amt * 0.26375);
  const net = amt - kapEst;
  state.cash -= amt;
  state.taxes.totalTaxesPaid += kapEst;
  state.privateLife.savings += net;
  syncWealthMirror(state);
  return { ok: true, confetti: true, message: `🥂 +${net.toLocaleString('de-DE')} € Netto-Dividende aufs Privatkonto!` };
}

export function changePrivateHome(state, homeId, buy = false) {
  const home = PRIVATE_HOMES.find((h) => h.id === homeId);
  if (!home) return { ok: false };
  if (state.privateLife.homeId === homeId && state.privateLife.homeOwned === Boolean(buy)) {
    return { ok: false, message: 'Das ist bereits dein aktuelles Zuhause.' };
  }
  const famSize = 1 + (state.privateLife.relationshipStage >= 3 ? 1 : 0) + state.privateLife.children;
  if (famSize > home.maxFamilySize) return { ok: false, message: `Zu klein für ${famSize} Personen!` };
  const currentHomeEquity = state.privateLife.homeOwned
    ? Math.max(0, state.privateLife.homeMarketValue - state.privateLife.homeMortgage)
    : 0;
  if (buy) {
    if (!home.purchasePrice) return { ok: false };
    const down = Math.round(home.purchasePrice * 0.2);
    if (state.privateLife.savings + currentHomeEquity < down) {
      return { ok: false, message: `${down.toLocaleString('de-DE')} € Privat-EK benötigt.` };
    }
    if (state.privateLife.homeOwned) state.privateLife.savings += currentHomeEquity;
    state.privateLife.savings -= down;
    state.privateLife.homeId = home.id;
    state.privateLife.homeOwned = true;
    state.privateLife.homeMarketValue = home.purchasePrice;
    state.privateLife.homeMortgage = home.purchasePrice - down;
    state.privateLife.happiness = clamp(state.privateLife.happiness + home.happinessBonus + 10, 0, 100);
    syncWealthMirror(state);
    return { ok: true, confetti: true, message: `🏡 Eigenheim „${home.name}“ privat erworben!` };
  }
  if (state.privateLife.homeOwned) {
    state.privateLife.savings += currentHomeEquity;
    state.privateLife.homeOwned = false;
    state.privateLife.homeMarketValue = 0;
    state.privateLife.homeMortgage = 0;
  }
  state.privateLife.homeId = home.id;
  syncWealthMirror(state);
  return { ok: true, message: `🔑 Umgezogen in: ${home.name}!` };
}

export function selectPrivateCar(state, carId) {
  const car = PRIVATE_CARS.find((c) => c.id === carId);
  if (!car) return { ok: false };
  if (state.privateLife.carId === car.id) return { ok: false, message: 'Bereits dein aktuelles Fahrzeug.' };
  if (car.companyCar && !state.legalForm) return { ok: false, message: 'Kapitalgesellschaft erforderlich.' };

  const prevCar = PRIVATE_CARS.find((c) => c.id === state.privateLife.carId);
  const tradeIn = state.privateLife.carOwned && prevCar?.buyPrice ? Math.round(prevCar.buyPrice * 0.6) : 0;
  const buyCost = car.buyPrice || 0;
  if (buyCost > 0 && state.privateLife.savings + tradeIn < buyCost) {
    return { ok: false, message: `${buyCost.toLocaleString('de-DE')} € Privat-Erspartes für den Fahrzeugkauf benötigt.` };
  }
  if (tradeIn > 0) state.privateLife.savings += tradeIn;
  if (buyCost > 0) state.privateLife.savings -= buyCost;

  state.privateLife.carId = car.id;
  state.privateLife.carOwned = buyCost > 0;
  state.privateLife.happiness = clamp(state.privateLife.happiness + (buyCost > 0 ? 6 : 2), 0, 100);
  syncWealthMirror(state);
  return {
    ok: true,
    message: `${car.emoji} Gewählt: ${car.name}${buyCost > 0 ? ` (-${buyCost.toLocaleString('de-DE')} € privat)` : ''}!`
  };
}

export function advanceRelationshipAction(state, actionType) {
  const life = state.privateLife;
  if (actionType === 'quality-time') {
    const cost = life.relationshipStage >= 2 ? 350 : 120;
    if (life.savings < cost) return { ok: false, message: `${cost} € benötigt.` };
    life.savings -= cost;
    life.relationshipHarmony = clamp(life.relationshipHarmony + 18, 0, 100);
    life.happiness = clamp(life.happiness + 14, 0, 100);
    syncWealthMirror(state);
    return { ok: true, message: '🌹 Gemeinsame Auszeit genossen!' };
  }
  if (actionType === 'next-stage') {
    if (life.relationshipStage >= 4) return { ok: false };
    const home = PRIVATE_HOMES.find((h) => h.id === life.homeId) || PRIVATE_HOMES[0];
    if (life.relationshipStage === 2 && home.id === 'wg') return { ok: false, message: 'Eigene Wohnung für gemeinsamen Haushalt nötig!' };
    if (life.relationshipStage === 3) {
      if (life.savings < 4500) return { ok: false, message: '4.500 € für Hochzeit benötigt.' };
      life.savings -= 4500;
    }
    life.relationshipStage += 1;
    life.happiness = clamp(life.happiness + 16, 0, 100);
    syncWealthMirror(state);
    return { ok: true, confetti: true, message: `${RELATIONSHIP_STAGES[life.relationshipStage].emoji} ${RELATIONSHIP_STAGES[life.relationshipStage].label}!` };
  }
  if (actionType === 'have-child') {
    if (life.relationshipStage < 2) return { ok: false, message: 'Feste Partnerschaft nötig.' };
    const home = PRIVATE_HOMES.find((h) => h.id === life.homeId) || PRIVATE_HOMES[0];
    if (2 + life.children + 1 > home.maxFamilySize) return { ok: false, message: 'Größeres Zuhause nötig!' };
    life.children += 1;
    life.happiness = clamp(life.happiness + 24, 0, 100);
    return { ok: true, confetti: true, message: '👶 Herzlichen Glückwunsch zum Familienzuwachs!' };
  }
  return { ok: false };
}

export function updateMarketingConfig(state, cfg) {
  if (cfg.monthlyBudget !== undefined) state.marketing.monthlyBudget = clamp(Math.round(Number(cfg.monthlyBudget) || 0), 0, 50000);
  if (cfg.weights) {
    for (const k of ['search', 'social', 'b2b', 'retention']) {
      if (cfg.weights[k] !== undefined) state.marketing.weights[k] = clamp(Math.round(Number(cfg.weights[k]) || 0), 0, 100);
    }
  }
  if (cfg.positioningFocus) state.marketing.positioningFocus = cfg.positioningFocus;
  if (cfg.abTestingActive !== undefined) state.marketing.abTestingActive = Boolean(cfg.abTestingActive);
  return { ok: true };
}

export function upgradeAssistant(state) {
  if (state.assistant.level >= 4) return { ok: false };
  const cost = state.assistant.level * 6500;
  if (state.cash < cost) return { ok: false, message: `${cost.toLocaleString('de-DE')} € benötigt.` };
  state.cash -= cost;
  state.assistant.level += 1;
  return { ok: true, confetti: true, message: `🤖 Nova auf Stufe ${state.assistant.level} ausgebaut!` };
}

export function toggleAssistantAutopilot(state, taskId) {
  if (!(taskId in state.assistant.autopilots)) return { ok: false };
  state.assistant.autopilots[taskId] = !state.assistant.autopilots[taskId];
  return { ok: true };
}

export function runAssistantDirectTask(state, taskType) {
  if (state.assistant.directTaskUsedMonth === state.month) return { ok: false, message: 'Diesen Monat bereits genutzt!' };
  state.assistant.directTaskUsedMonth = state.month;
  const lvl = state.assistant.level;

  if (taskType === 'scout-customers') {
    if (state.isRealEstateStartup) {
      refreshPropertyMarket(state);
      const best = state.realEstate.marketDeals[0];
      if (best) {
        best.askingPrice = Math.round((best.askingPrice * 0.94) / 5000) * 5000;
        best.negotiatedPrice = best.askingPrice;
        best.factor = +(best.negotiatedPrice / Math.max(1, best.annualIstRent)).toFixed(1);
        best.grossYieldPct = +((best.annualIstRent / best.negotiatedPrice) * 100).toFixed(2);
      }
      const msg = `🤖 Nova hat Off-Market-Eigentümer kontaktiert: Neue Exposés mit -6 % Vorzugspreis im Ankaufs-Leitstand!`;
      state.assistant.recentActions.unshift(msg);
      return { ok: true, confetti: true, message: msg };
    }
    const custGain = 3 + lvl * 2;
    const funnelGain = 6 + lvl * 4;
    const m = computeMetrics(state);
    state.customers = Math.min(m.maxCapacity, state.customers + custGain);
    state.demandFunnel += funnelGain;
    const msg = `🤖 Nova hat Kontakte akquiriert: +${custGain} Kunden & +${funnelGain} Interessenten (0 AP)!`;
    state.assistant.recentActions.unshift(msg);
    checkMilestonesAndRaces(state);
    return { ok: true, confetti: true, message: msg };
  }
  if (taskType === 'headhunt-star') {
    const star = generateSingleApplicant(state, 'dev', 16 + lvl * 4);
    state.applicantPool.unshift(star);
    const msg = `🤖 Nova hat Top-Fachkraft ${star.name} (Skill ${star.skill}) gewonnen!`;
    state.assistant.recentActions.unshift(msg);
    return { ok: true, message: msg };
  }
  if (taskType === 'team-pulse') {
    state.employees.forEach((e) => {
      e.morale = clamp(e.morale + 10 + lvl * 2, 0, 100);
      e.stress = clamp(e.stress - (10 + lvl * 2), 0, 100);
    });
    state.privateLife.happiness = clamp(state.privateLife.happiness + 6, 0, 100);
    const msg = `🤖 Nova hat das Team entlastet (+Laune & -Stress)!`;
    state.assistant.recentActions.unshift(msg);
    return { ok: true, message: msg };
  }
  if (taskType === 'tax-audit-prep') {
    const saving = 600 + lvl * 450;
    state.cash += saving;
    state.knowledge += 1;
    const msg = `🤖 Nova hat Nebenkosten & Vorsteuer geprüft: +${saving.toLocaleString('de-DE')} € erstattet!`;
    state.assistant.recentActions.unshift(msg);
    return { ok: true, message: msg };
  }
  return { ok: false };
}

export function getAssistantAdvice(state) {
  const m = computeMetrics(state);
  const tips = [];
  if (state.isRealEstateStartup && state.realEstate.portfolioBuildings.length === 0 && state.realEstate.devProjects.length === 0) {
    tips.push({ text: '🏘️ Prüfe im Immobilien-Zentrum dein erstes Mehrfamilienhaus-Exposé (inkl. Gutachten & Preisverhandlung)!', targetView: 'immo-hub' });
  }
  if (state.isRealEstateStartup && state.legalForm === 'ug' && state.cash >= 15000) {
    tips.push({ text: '🏛️ Tipp: Mit einer vvGmbH oder Holding sparst du nach § 9 Nr. 1 GewStG die komplette Gewerbesteuer auf Mieten!', targetView: 'taxes' });
  }
  if (state.job.employed && !state.job.bossNotified) {
    tips.push({ text: '⚠️ Kläre im Hauptberuf deine Nebentätigkeits-Genehmigung!', targetView: 'job' });
  }
  if (m.rndRefundAvailable >= 500) {
    tips.push({ text: `💶 ${m.rndRefundAvailable.toLocaleString('de-DE')} € Forschungszulage abrufbar!`, targetView: 'taxes' });
  }
  const stressedEmp = state.employees.find((e) => e.stress >= 70 || e.morale <= 45);
  if (stressedEmp) {
    tips.push({ text: `💚 ${stressedEmp.name} braucht Betreuung (Stress ${stressedEmp.stress}%)!`, targetView: 'people' });
  }
  if (tips.length === 0) {
    tips.push({ text: `✨ Alles auf Kurs! Nächstes Ziel: ${m.activeMilestone?.title || 'Portfolio skalieren'}.`, targetView: 'tower' });
  }
  return tips.slice(0, 3);
}

// Personal-Funktionen
export function hireApplicant(state, applicantId) {
  if (state.actionsLeft <= 0) return { ok: false, message: 'Keine Aktionspunkte mehr frei!' };
  const idx = state.applicantPool.findIndex((a) => a.id === applicantId);
  if (idx === -1) return { ok: false };
  const app = state.applicantPool[idx];
  const m = computeMetrics(state);
  if (m.usedDesks + 1 > m.hq.maxDesks) return { ok: false, message: `Alle ${m.hq.maxDesks} Büroplätze belegt!` };
  if (state.cash < 900) return { ok: false, message: '900 € benötigt.' };
  state.cash -= 900;
  state.actionsLeft -= 1;

  const emp = {
    id: `emp_${state.empCounter++}`,
    name: app.name,
    customTitle: '',
    role: app.role,
    seniority: app.seniority,
    hoursPct: 100,
    goalFocus: 'balanced',
    wishId: app.wishId,
    wishText: app.wishText,
    wishFulfilled: false,
    skill: app.skill,
    morale: 84,
    stress: 16,
    salary: app.salary,
    workModel: 'hybrid',
    esopShares: 0,
    trait: app.trait,
    avatarSeed: app.avatarSeed,
    coursesDone: [],
    lastCoachedMonth: -5,
    monthsInCompany: 0
  };
  state.employees.push(emp);
  state.applicantPool.splice(idx, 1, generateSingleApplicant(state, app.role));
  checkEmployeeWishFulfillment(emp);
  checkMilestonesAndRaces(state);
  return { ok: true, employee: emp, confetti: true };
}

function checkEmployeeWishFulfillment(emp) {
  if (emp.wishFulfilled || !emp.wishId) return false;
  const w = EMPLOYEE_WISHES.find((x) => x.id === emp.wishId);
  if (w && w.check(emp)) {
    emp.wishFulfilled = true;
    emp.morale = clamp(emp.morale + 15, 0, 100);
    emp.skill = clamp(emp.skill + 4, 1, 100);
    return true;
  }
  return false;
}

export function updateEmployeeProfile(state, empId, updates) {
  const emp = state.employees.find((e) => e.id === empId);
  if (!emp) return { ok: false };
  if (updates.name !== undefined && String(updates.name).trim()) emp.name = String(updates.name).trim().slice(0, 32);
  if (updates.customTitle !== undefined) emp.customTitle = String(updates.customTitle).trim().slice(0, 34);
  if (updates.workModel && WORK_MODELS.some((w) => w.id === updates.workModel)) emp.workModel = updates.workModel;
  if (updates.hoursPct && [60, 80, 100].includes(Number(updates.hoursPct))) emp.hoursPct = Number(updates.hoursPct);
  if (updates.goalFocus && EMPLOYEE_GOALS.some((g) => g.id === updates.goalFocus)) emp.goalFocus = updates.goalFocus;
  if (updates.role && STAFF_ROLES.some((r) => r.id === updates.role) && updates.role !== emp.role) {
    emp.role = updates.role;
    emp.skill = Math.max(30, emp.skill - 4);
  }
  const wishTriggered = checkEmployeeWishFulfillment(emp);
  return { ok: true, employee: emp, wishTriggered };
}

export function careForEmployee(state, empId, careType) {
  const emp = state.employees.find((e) => e.id === empId);
  if (!emp) return { ok: false };
  if (careType === 'coaching') {
    if (state.month - emp.lastCoachedMonth < 2) return { ok: false, message: 'Kürzlich bereits gecoacht.' };
    emp.lastCoachedMonth = state.month;
    emp.morale = clamp(emp.morale + 14, 0, 100);
    emp.stress = clamp(emp.stress - 14, 0, 100);
    emp.skill = clamp(emp.skill + 2, 1, 100);
    return { ok: true, message: `💬 1-on-1 mit ${emp.name}: +14 Laune & +2 Skill!` };
  }
  if (careType === 'sabbatical') {
    if (state.cash < 600) return { ok: false, message: '600 € benötigt.' };
    state.cash -= 600;
    emp.stress = clamp(emp.stress - 38, 0, 100);
    emp.morale = clamp(emp.morale + 16, 0, 100);
    return { ok: true, message: `🏖️ Erholungswoche für ${emp.name}!` };
  }
  if (careType === 'bonus') {
    if (state.cash < 1500) return { ok: false, message: '1.500 € benötigt.' };
    state.cash -= 1500;
    emp.morale = clamp(emp.morale + 20, 0, 100);
    return { ok: true, message: `🎁 1.500 € Prämie an ${emp.name}!` };
  }
  if (careType === 'raise') {
    emp.salary = Math.round((emp.salary * 1.08) / 50) * 50;
    emp.morale = clamp(emp.morale + 18, 0, 100);
    return { ok: true, message: `💶 Gehalt auf ${emp.salary.toLocaleString('de-DE')} € erhöht!` };
  }
  if (careType === 'esop') {
    if (state.capTable.founderPct < 20) return { ok: false };
    state.capTable.founderPct = +(state.capTable.founderPct - 0.5).toFixed(2);
    state.capTable.esopPct = +(state.capTable.esopPct + 0.5).toFixed(2);
    emp.esopShares = +(emp.esopShares + 0.5).toFixed(2);
    emp.morale = clamp(emp.morale + 25, 0, 100);
    state.extraImpact = +(state.extraImpact + 0.04).toFixed(2);
    checkEmployeeWishFulfillment(emp);
    return { ok: true, message: `🤝 ${emp.name} hält jetzt ${emp.esopShares} % Anteile!` };
  }
  return { ok: false };
}

export function trainEmployee(state, empId, courseId) {
  ensureV6State(state);
  const emp = state.employees.find((e) => e.id === empId);
  if (!emp) return { ok: false, message: 'Mitarbeiter:in nicht gefunden.' };
  const dynamicCourses = getTrainingCoursesForEmployee(emp, state.ideaId);
  const course = dynamicCourses.find((c) => c.id === courseId) || TRAINING_COURSES.find((c) => c.id === courseId);
  if (!course || emp.coursesDone.includes(course.id) || state.cash < course.cost) return { ok: false, message: 'Nicht möglich.' };

  state.cash -= course.cost;
  emp.coursesDone.push(course.id);
  emp.skill = clamp(emp.skill + course.skillGain, 1, 100);
  emp.morale = clamp(emp.morale + course.moraleGain, 0, 100);
  if (course.stressCut) emp.stress = clamp(emp.stress - course.stressCut, 0, 100);

  const fx = course.fx || {};
  if (fx.overheadCut) state.operations.extraOverheadCut = clampReduction(state.operations.extraOverheadCut + fx.overheadCut);
  if (fx.varCostCut) state.operations.extraVarCostCut = clampReduction(state.operations.extraVarCostCut + fx.varCostCut);
  if (fx.renoCostBonus) state.operations.extraRenoDiscount = clampReduction(state.operations.extraRenoDiscount + fx.renoCostBonus, 0.3);
  if (fx.convBonus) state.marketing.abConversionBonus = clamp(+(state.marketing.abConversionBonus + fx.convBonus).toFixed(3), 0, 0.35);
  if (fx.churnCut) state.churnBonus = +(state.churnBonus + fx.churnCut).toFixed(3);
  if (fx.impactAdd) state.extraImpact = +(state.extraImpact + fx.impactAdd).toFixed(2);

  let ideaNote = '';
  if (state.employeeIdeas.length < 4 && (fx.guaranteedIdea || (fx.ideaSpark && nextRandom(state) < 0.65))) {
    const newIdea = createEmployeeIdeaProposal(state, emp, () => nextRandom(state));
    state.employeeIdeas.unshift(newIdea);
    ideaNote = ` 💡 ${emp.name} hat dabei eine eigene Idee entwickelt („${newIdea.title}“)!`;
  }

  checkEmployeeWishFulfillment(emp);
  checkMilestonesAndRaces(state);
  return { ok: true, confetti: true, message: `🎓 ${emp.name} steigt auf Skill ${emp.skill}!${ideaNote}` };
}

// ==================== MITARBEITER-IDEEN, SPIN-OFFS & ZUSÄTZLICHE AP / KOSTEN-F&E ====================
export function triggerTeamIdeaWorkshop(state) {
  ensureV6State(state);
  if (state.employees.length === 0) return { ok: false, message: 'Stelle zuerst mindestens eine Fachkraft ein!' };
  if (state.employeeIdeas.length >= 4) return { ok: false, message: 'Entscheide zuerst über die vorliegenden Team-Ideen.' };
  if (state.month - state.operations.lastIdeaWorkshopMonth < 3) {
    return { ok: false, message: 'Ideen-Werkstatt ist maximal alle 3 Monate möglich.' };
  }
  if (state.cash < 1400) return { ok: false, message: '1.400 € Workshop-Budget benötigt.' };

  state.cash -= 1400;
  state.operations.lastIdeaWorkshopMonth = state.month;
  const sorted = [...state.employees].sort((a, b) => b.skill - a.skill);
  const author = sorted[0];
  author.morale = clamp(author.morale + 10, 0, 100);
  const proposal = createEmployeeIdeaProposal(state, author, () => nextRandom(state));
  state.employeeIdeas.unshift(proposal);
  pushNews(state, 'Team-Ideenschmiede 💡', `${author.name} stellt vor: „${proposal.title}“ (${proposal.badge})!`);
  return { ok: true, confetti: true, idea: proposal, message: `💡 ${author.name} präsentiert: „${proposal.title}“!` };
}

export function resolveEmployeeIdea(state, ideaId, decision) {
  ensureV6State(state);
  const idx = state.employeeIdeas.findIndex((i) => i.id === ideaId);
  if (idx === -1) return { ok: false, message: 'Vorschlag nicht mehr offen.' };
  const idea = state.employeeIdeas[idx];
  const author = state.employees.find((e) => e.id === idea.empId);

  if (decision === 'archive') {
    const bonus = Math.min(state.cash, 400);
    state.cash -= bonus;
    if (author) author.morale = clamp(author.morale + 6, 0, 100);
    state.employeeIdeas.splice(idx, 1);
    return { ok: true, message: `🙏 Idee mit ${bonus} € Innovationsprämie gewürdigt.` };
  }

  // 1) Produkt-/Objekt-Feature umsetzen
  if (idea.kind === 'feature' && decision === 'implement') {
    if (state.cash < idea.implementCost) return { ok: false, message: `${idea.implementCost.toLocaleString('de-DE')} € benötigt.` };
    state.cash -= idea.implementCost;
    state.taxes.rndPoolSpend += idea.implementCost;
    const fx = idea.fx || {};
    if (fx.prodLvl) state.productLevel = Math.min(50, state.productLevel + fx.prodLvl);
    if (fx.varCostCut) state.operations.extraVarCostCut = clampReduction(state.operations.extraVarCostCut + fx.varCostCut);
    if (fx.overheadCut) state.operations.extraOverheadCut = clampReduction(state.operations.extraOverheadCut + fx.overheadCut);
    if (fx.churnCut) state.churnBonus = +(state.churnBonus + fx.churnCut).toFixed(3);
    if (fx.impact) state.extraImpact = +(state.extraImpact + fx.impact).toFixed(2);
    if (fx.custAdd) state.customers = Math.min(computeMetrics(state).maxCapacity, state.customers + fx.custAdd);
    if (author) {
      author.morale = clamp(author.morale + 16, 0, 100);
      author.skill = clamp(author.skill + 3, 1, 100);
    }
    state.employeeIdeas.splice(idx, 1);
    checkMilestonesAndRaces(state);
    return { ok: true, confetti: true, message: `🚀 Mitarbeiter-Innovation „${idea.title}“ erfolgreich umgesetzt!` };
  }

  // 2) Tochterfirma (Spin-off) ausgruenden ODER intern integrieren
  if (idea.kind === 'spinoff') {
    if (decision === 'spinoff-launch') {
      if (state.cash < idea.spinoffSeedCost) return { ok: false, message: `${idea.spinoffSeedCost.toLocaleString('de-DE')} € Startkapital benötigt.` };
      state.cash -= idea.spinoffSeedCost;
      const sp = {
        id: `sp_${state.month}_${Math.floor(nextRandom(state) * 9999)}`,
        name: idea.spinoffName || idea.title,
        founderName: idea.empName,
        equityPct: 45,
        monthlyProfitShare: idea.monthlyProfitShare,
        valuation: idea.initialSpinoffVal,
        monthsActive: 0
      };
      state.spinoffs.push(sp);
      if (author) {
        author.morale = 100;
        author.skill = clamp(author.skill + 5, 1, 100);
      }
      state.employeeIdeas.splice(idx, 1);
      pushNews(state, 'Tochter-Ausgründung 🚀', `Spin-off „${sp.name}“ gegründet (${sp.equityPct} % Holding-Anteil, +${sp.monthlyProfitShare.toLocaleString('de-DE')} €/Mon. Ergebnisbeitrag)!`);
      return { ok: true, confetti: true, spinoff: sp, message: `🚀 Tochterfirma „${sp.name}“ ausgegründet (+${sp.monthlyProfitShare.toLocaleString('de-DE')} €/Mon.)!` };
    }
    if (decision === 'spinoff-internal') {
      if (state.cash < idea.internalCost) return { ok: false, message: `${idea.internalCost.toLocaleString('de-DE')} € benötigt.` };
      state.cash -= idea.internalCost;
      state.productLevel = Math.min(50, state.productLevel + 2);
      state.customers = Math.min(computeMetrics(state).maxCapacity, state.customers + 12);
      if (author) author.morale = clamp(author.morale + 14, 0, 100);
      state.employeeIdeas.splice(idx, 1);
      return { ok: true, confetti: true, message: `🏢 „${idea.title}“ als interne Geschäftssparte integriert!` };
    }
  }

  // 3) Neue Markt-/Schwester-Firmenidee lizenzieren oder direkt verkaufen
  if (idea.kind === 'new_venture') {
    if (decision === 'venture-license') {
      if (state.cash < idea.licenseCost) return { ok: false, message: `${idea.licenseCost.toLocaleString('de-DE')} € benötigt.` };
      state.cash -= idea.licenseCost;
      state.operations.extraLicenseIncomeMonthly += idea.monthlyLicenseIncome;
      if (author) author.morale = clamp(author.morale + 14, 0, 100);
      state.employeeIdeas.splice(idx, 1);
      return { ok: true, confetti: true, message: `📜 Lizenzmodell gestartet: Dauerhaft +${idea.monthlyLicenseIncome.toLocaleString('de-DE')} €/Monat!` };
    }
    if (decision === 'venture-sell') {
      state.cash += idea.instantSaleBonus;
      if (author) author.morale = clamp(author.morale + 10, 0, 100);
      state.employeeIdeas.splice(idx, 1);
      return { ok: true, confetti: true, message: `💰 Konzept an Partner veräußert: +${idea.instantSaleBonus.toLocaleString('de-DE')} € Soforterlös!` };
    }
  }

  return { ok: false };
}

export function sellSpinoffStake(state, spinoffId) {
  ensureV6State(state);
  const idx = state.spinoffs.findIndex((s) => s.id === spinoffId);
  if (idx === -1) return { ok: false };
  const sp = state.spinoffs[idx];
  const grossProceeds = Math.round(sp.valuation * (sp.equityPct / 100));
  // § 8b KStG: Verkauf von Kapitalgesellschafts-Anteilen durch GmbH/Holding zu 95% steuerfrei (~1,5% Steuer)!
  const tax = state.legalForm ? Math.round(grossProceeds * 0.015) : Math.round(grossProceeds * 0.25);
  const netProceeds = grossProceeds - tax;
  state.cash += netProceeds;
  state.taxes.totalTaxesPaid += tax;
  state.spinoffs.splice(idx, 1);
  return { ok: true, confetti: true, message: `🥂 45-%-Beteiligung an „${sp.name}“ verkauft: +${netProceeds.toLocaleString('de-DE')} € Netto-Zufluss!` };
}

// ==================== DURCH ENTWICKLUNG ZUSÄTZLICHE AP & KOSTENSENKUNGEN GENERIEREN ====================
export function developApUpgrade(state) {
  ensureV6State(state);
  const nextLvl = (state.operations.apRdLevel || 0) + 1;
  const tier = AP_RD_TIERS.find((t) => t.level === nextLvl);
  if (!tier) return { ok: false, message: 'Höchste AP-Automatisierungsstufe bereits erreicht!' };
  if (state.actionsLeft < tier.apCost) return { ok: false, message: '1 Aktionspunkt benötigt.' };
  if (state.productLevel < tier.minProductLevel) {
    return { ok: false, message: `Erfordert mindestens Kompetenz-/Produkt-Stufe ${tier.minProductLevel}.` };
  }
  const m = computeMetrics(state);
  const effCost = Math.round(tier.cost * (1 - Math.min(0.3, m.rolePower.ai * 0.08 + m.devDiscount * 0.5)));
  if (state.cash < effCost) return { ok: false, message: `${effCost.toLocaleString('de-DE')} € benötigt.` };

  state.cash -= effCost;
  state.actionsLeft = state.actionsLeft - tier.apCost + 1; // gibt den neuen Zusatz-AP auch sofort frei!
  state.operations.apRdLevel = nextLvl;
  state.taxes.rndPoolSpend += effCost;
  state.knowledge += 2;
  pushNews(state, 'AP-Durchbruch ⚡', `${tier.name} fertiggestellt: Ab sofort dauerhaft +1 Aktionspunkt jeden Monat!`);
  return { ok: true, confetti: true, message: `⚡ ${tier.name} entwickelt: Dauerhaft +1 AP pro Monat!` };
}

export function runAutomationApSprint(state) {
  ensureV6State(state);
  if (state.month - state.operations.lastSprintMonth < 2) {
    return { ok: false, message: 'Automatisierungs-Sprint ist alle 2 Monate nutzbar.' };
  }
  const m = computeMetrics(state);
  const sprintCost = Math.max(1600, Math.round(3600 * (1 - Math.min(0.45, m.rolePower.ai * 0.12))));
  if (state.cash < sprintCost) return { ok: false, message: `${sprintCost.toLocaleString('de-DE')} € benötigt.` };

  state.cash -= sprintCost;
  state.taxes.rndPoolSpend += sprintCost;
  state.operations.lastSprintMonth = state.month;
  state.actionsLeft += 1;
  state.knowledge += 1;
  return { ok: true, confetti: true, message: `⚡ Entwicklungs-Sprint abgeschlossen: Sofort +1 Aktionspunkt für diesen Monat gewonnen!` };
}

export function developCostUpgrade(state, upgradeId) {
  ensureV6State(state);
  const cfg = COST_RD_UPGRADES.find((u) => u.id === upgradeId);
  if (!cfg) return { ok: false };
  const key = upgradeId === 'lean_overhead' ? 'leanOverheadLevel' : 'unitEfficiencyLevel';
  const currLvl = state.operations[key] || 0;
  if (currLvl >= cfg.maxLevel) return { ok: false, message: 'Maximale Effizienzstufe bereits erreicht!' };

  const mBefore = computeMetrics(state);
  const cost = Math.round(cfg.baseCost * Math.pow(1.65, currLvl) * (1 - mBefore.devDiscount * 0.5));
  if (state.cash < cost) return { ok: false, message: `${cost.toLocaleString('de-DE')} € F&E-Budget benötigt.` };

  state.cash -= cost;
  state.taxes.rndPoolSpend += cost;
  state.operations[key] = currLvl + 1;
  const mAfter = computeMetrics(state);
  const savedMonthly = Math.max(0, mBefore.totalCashOutflow - mAfter.totalCashOutflow);
  return {
    ok: true,
    confetti: true,
    message: `🔧 ${cfg.name} (Stufe ${currLvl + 1}/${cfg.maxLevel}): Laufende Monatskosten sinken sofort um -${savedMonthly.toLocaleString('de-DE')} €/Monat!`
  };
}

export function promoteEmployee(state, empId) {
  const emp = state.employees.find((e) => e.id === empId);
  if (!emp || emp.seniority >= SENIORITY_LEVELS.length - 1) return { ok: false };
  const nextTier = SENIORITY_LEVELS[emp.seniority + 1];
  if (emp.skill < nextTier.minSkill || state.cash < nextTier.promoCost) return { ok: false, message: `Skill ${nextTier.minSkill} & ${nextTier.promoCost} € nötig.` };
  state.cash -= nextTier.promoCost;
  emp.seniority += 1;
  emp.salary = Math.round((emp.salary * (1 + nextTier.salaryRaisePct)) / 50) * 50;
  emp.morale = clamp(emp.morale + 20, 0, 100);
  checkMilestonesAndRaces(state);
  return { ok: true, confetti: true, message: `🎖️ Befördert zu: ${nextTier.title}!` };
}

export function dismissEmployee(state, empId) {
  const idx = state.employees.findIndex((e) => e.id === empId);
  if (idx === -1) return { ok: false };
  const sev = Math.round(state.employees[idx].salary * 0.5);
  if (state.cash < sev) return { ok: false, message: `${sev} € Abfindung nötig.` };
  state.cash -= sev;
  state.employees.splice(idx, 1);
  return { ok: true };
}

// Steuern & HQ-Immobilien
export function setTaxAdvisorTier(state, tierId) {
  if (!TAX_ADVISOR_TIERS.some((t) => t.id === tierId)) return { ok: false };
  state.taxes.advisorTier = tierId;
  evaluateAchievements(state);
  return { ok: true };
}
export function toggleAutoTaxReserve(state) { state.taxes.autoReserve = !state.taxes.autoReserve; return { ok: true }; }
export function formIabTaxReserve(state, amount = 15000) {
  if (state.taxes.iabReserve >= 45000) return { ok: false, message: 'IAB-Rücklage (max. 45.000 €) bereits ausgeschöpft.' };
  if (state.taxes.lastIabMonth && state.month - state.taxes.lastIabMonth < 6) {
    return { ok: false, message: 'Neue IAB-Rücklage (§ 7g EStG) ist erst wieder in einigen Monaten möglich.' };
  }
  state.taxes.iabReserve += amount;
  state.taxes.lastIabMonth = state.month;
  return { ok: true, message: `🧾 +${amount.toLocaleString('de-DE')} € IAB-Steuerrücklage gebildet (wird mit künftigen Gewinnen verrechnet)!` };
}
export function claimResearchTaxCredit(state) {
  const refund = Math.round(state.taxes.rndPoolSpend * 0.25);
  if (refund < 250) return { ok: false, message: 'Mind. 250 € nötig.' };
  state.cash += refund;
  state.taxes.rndPoolSpend = 0;
  state.taxes.totalRndClaimed = (state.taxes.totalRndClaimed || 0) + refund;
  evaluateAchievements(state);
  return { ok: true, confetti: true, message: `🧾 +${refund.toLocaleString('de-DE')} € Forschungszulage erstattet!` };
}

export function upgradeToHoldingOrVvGmbh(state, targetForm) {
  const fee = targetForm === 'holding' ? 3200 : 1800;
  if (state.cash < fee) return { ok: false, message: `${fee.toLocaleString('de-DE')} € Notar- & Umwandlungskosten benötigt.` };
  state.cash -= fee;
  state.legalForm = targetForm;
  return {
    ok: true,
    confetti: true,
    message: targetForm === 'holding'
      ? '🏛️ Umwandlung in Holding-Struktur perfekt: 0 % GewSt auf Mieten & 95 % steuerfreie Objekt-Share-Deals (§ 8b KStG)!'
      : '🏘️ Satzung auf vermögensverwaltende GmbH (§ 9 Nr. 1 GewStG: 0 % Gewerbesteuer) umgestellt!'
  };
}

export function rentHqProperty(state, propId) {
  const prop = HQ_PROPERTIES.find((p) => p.id === propId);
  const m = computeMetrics(state);
  if (!prop || prop.maxDesks < m.usedDesks || state.cash < 1200) return { ok: false, message: 'Nicht möglich.' };
  if (state.realEstate.hqOwned) {
    state.cash += Math.max(0, state.realEstate.hqMarketValue - state.realEstate.mortgageDebt);
    state.realEstate.hqOwned = false;
    state.realEstate.hqMarketValue = 0;
    state.realEstate.mortgageDebt = 0;
    state.realEstate.upgrades = [];
  }
  state.cash -= 1200;
  state.realEstate.hqId = prop.id;
  checkMilestonesAndRaces(state);
  return { ok: true, message: `🏢 Umzug nach „${prop.name}“!` };
}

export function buyHqProperty(state, propId) {
  const prop = HQ_PROPERTIES.find((p) => p.id === propId);
  if (!prop || !prop.purchasePrice) return { ok: false };
  const down = Math.round(prop.purchasePrice * 0.2);
  const anc = Math.round(prop.purchasePrice * 0.05);
  if (state.cash < down + anc) return { ok: false, message: `${(down + anc).toLocaleString('de-DE')} € benötigt.` };
  if (state.realEstate.hqOwned) {
    state.cash += Math.max(0, state.realEstate.hqMarketValue - state.realEstate.mortgageDebt);
    state.realEstate.upgrades = [];
  }
  state.cash -= down + anc;
  state.realEstate.hqId = prop.id;
  state.realEstate.hqOwned = true;
  state.realEstate.hqMarketValue = prop.purchasePrice;
  state.realEstate.mortgageDebt = prop.purchasePrice - down;
  state.taxes.iabReserve = 0;
  checkMilestonesAndRaces(state);
  return { ok: true, confetti: true, message: `🏗️ „${prop.name}“ gekauft!` };
}

export function refinanceRealEstate(state) {
  const m = computeMetrics(state);
  const realAssetVal =
    (state.realEstate.hqOwned ? state.realEstate.hqMarketValue : 0) + m.pf.totalMarketValue;
  const maxSafeDebt = Math.round(realAssetVal * 0.72);
  const currentDebt = state.realEstate.mortgageDebt + m.pf.totalDebt;
  const cashOut = maxSafeDebt - currentDebt;
  if (cashOut < 15000) {
    return { ok: false, message: 'Noch nicht genug freie Beleihungsreserve (mind. 15.000 € über 72 % LTV-Grenze).' };
  }
  if (state.realEstate.portfolioBuildings.length > 0) {
    state.realEstate.portfolioBuildings[0].debt += cashOut;
  } else {
    state.realEstate.mortgageDebt += cashOut;
  }
  state.cash += cashOut;
  return { ok: true, confetti: true, message: `🏦 +${cashOut.toLocaleString('de-DE')} € steuerfreie Nachbeleihung ausgezahlt!` };
}

export function installBuildingUpgrade(state, upgradeId) {
  if (!state.realEstate.hqOwned || state.realEstate.upgrades.includes(upgradeId)) return { ok: false };
  const up = BUILDING_UPGRADES.find((u) => u.id === upgradeId);
  if (!up || state.cash < up.cost) return { ok: false };
  state.cash -= up.cost;
  state.realEstate.upgrades.push(upgradeId);
  state.realEstate.hqMarketValue += up.valueIncrease;
  return { ok: true, confetti: true, message: `☀️ ${up.name} eingebaut!` };
}
export function toggleSubleaseDesks(state) { state.realEstate.subleaseFreeDesks = !state.realEstate.subleaseFreeDesks; return { ok: true }; }
export function buyInvestmentProperty(state, invPropId) {
  const prop = INVESTMENT_PROPERTIES.find((p) => p.id === invPropId);
  if (!prop || state.realEstate.investmentProps.some((p) => p.id === invPropId)) return { ok: false };
  const need = Math.round(prop.price * 0.3);
  if (state.cash < need) return { ok: false, message: `${need.toLocaleString('de-DE')} € benötigt.` };
  state.cash -= need;
  state.realEstate.investmentProps.push({ id: prop.id, name: prop.name, emoji: prop.emoji, marketValue: prop.price, mortgageDebt: Math.round(prop.price * 0.75), monthlyRentIncome: prop.monthlyRentIncome });
  state.extraImpact = +(state.extraImpact + prop.impactAdd).toFixed(2);
  checkMilestonesAndRaces(state);
  return { ok: true, confetti: true, message: `🏘️ ${prop.name} erworben!` };
}
export function repayMortgageChunk(state, amount = 15000) {
  if (state.realEstate.mortgageDebt <= 0) return { ok: false };
  const pay = Math.min(state.cash, state.realEstate.mortgageDebt, amount);
  state.cash -= pay;
  state.realEstate.mortgageDebt -= pay;
  return { ok: true, message: `🏦 ${pay.toLocaleString('de-DE')} € getilgt!` };
}

export function adjustPriceByPct(state, pctDelta) {
  const idea = STARTUP_IDEAS.find((i) => i.id === state.ideaId) || STARTUP_IDEAS[0];
  state.price = clamp(Math.round(state.price * (1 + pctDelta)), Math.max(9, Math.round(idea.fairPrice * 0.35)), Math.round(idea.fairPrice * 3.2));
  return { ok: true, price: state.price };
}
export function toggleEsgMeasure(state, esgId) {
  if (!(esgId in state.esg)) return { ok: false };
  state.esg[esgId] = !state.esg[esgId];
  checkMilestonesAndRaces(state);
  return { ok: true };
}
export function takeCreditLine(state, amount) {
  const m = computeMetrics(state);
  const take = Math.min(m.availableCredit, Math.max(0, Math.round(Number(amount) || 0)));
  if (take <= 0) return { ok: false };
  state.cash += take;
  state.bankDebt += take;
  return { ok: true };
}
export function repayCreditLine(state) {
  const pay = Math.min(state.cash, state.bankDebt);
  if (pay <= 0) return { ok: false };
  state.cash -= pay;
  state.bankDebt -= pay;
  return { ok: true };
}

export function executeRoomAction(state, roomId, actionId) {
  if (state.gameOver || state.actionsLeft <= 0) return { ok: false, message: 'Keine Aktionspunkte mehr frei!' };
  const m = computeMetrics(state);
  const arch = FOUNDER_ARCHETYPES.find((a) => a.id === state.archetypeId) || FOUNDER_ARCHETYPES[0];
  const labels = getSectorLabels(state.ideaId);

  if (roomId === 'cafe' && actionId === 'talk-customers') {
    state.actionsLeft -= 1;
    const gainedCust = Math.round((3 + Math.floor(nextRandom(state) * 4)) * state.demandBonus);
    if (state.productLevel === 1) state.productLevel = 2;
    state.customers = Math.min(m.maxCapacity, state.customers + gainedCust);
    state.hype = clamp(state.hype + 3, 0, 100);
    state.knowledge += 1;
    // Bei Immobilien-Startups bringt der Eigentümer-Treff zusätzlich frische Off-Market-Kontakte!
    if (state.isRealEstateStartup && state.realEstate.marketDeals[0]) {
      state.realEstate.marketDeals[0].offMarket = true;
      state.realEstate.marketDeals[0].brokerPct = 0;
    }
    const q = state.isRealEstateStartup
      ? '„Mein Nachbar möchte sein 8-Parteien-Haus altersbedingt ohne Makler in gute Hände abgeben!“'
      : '„Genau diese Lösung spart uns jede Woche spürbar Zeit und Geld!“';
    state.cafeQuotes.unshift(q);
    state.pendingReportModal = {
      title: state.isRealEstateStartup ? '☕ Eigentümer- & Mieter-Treff' : '☕ Kundendialog in der Rösterei',
      emoji: '💬',
      summary: state.isRealEstateStartup
        ? 'Wertvolle Kontakte geknüpft — erstes Exposé im Leitstand ist jetzt provisionsfrei (Off-Market)!'
        : 'Direktes Marktfeedback gesammelt!',
      kpis: [
        { label: labels.customerNoun, value: `+${gainedCust}` },
        { label: 'Kompetenz-Stufe', value: `Stufe ${state.productLevel}` },
        { label: 'Wissen', value: '+1 🧠' }
      ],
      quote: q
    };
    checkMilestonesAndRaces(state);
    return { ok: true, confetti: true };
  }

  if (roomId === 'lab') {
    const costMap = {
      'quick-hack': Math.round(m.baseDevCost * 0.7),
      'solid-build': m.baseDevCost,
      research: Math.round(m.baseDevCost * 1.5),
      vibecoding: Math.round(m.baseDevCost * 0.45)
    };
    const cost = costMap[actionId];
    if (cost === undefined || state.cash < cost) return { ok: false, message: `${(cost || 0).toLocaleString('de-DE')} € benötigt.` };
    state.cash -= cost;
    state.actionsLeft -= 1;
    state.taxes.rndPoolSpend += cost;
    let lvlGain = 1;
    if (actionId === 'quick-hack') state.pendingHackRisk = nextRandom(state) < 0.24;
    else if (actionId === 'solid-build') { state.pendingHackRisk = false; state.pendingVibeRisk = false; }
    else if (actionId === 'research') {
      const roll = nextRandom(state);
      if (roll < 0.27 + (arch.mods.researchBonus || 0)) { lvlGain = 2; state.hype = clamp(state.hype + 10, 0, 100); }
      else if (roll < 0.86) { lvlGain = 1; state.hype = clamp(state.hype + 8, 0, 100); }
      else { lvlGain = 0; state.knowledge += 2; }
    } else if (actionId === 'vibecoding') {
      state.hype = clamp(state.hype + 6, 0, 100);
      state.pendingVibeRisk = nextRandom(state) < (m.rolePower.ai >= 0.8 ? 0.1 : 0.25);
    }
    state.productLevel = Math.min(50, state.productLevel + lvlGain);
    const afterM = computeMetrics(state);
    state.pendingReportModal = {
      title: `⚙️ ${labels.productNoun} · Stufe ${state.productLevel}`,
      emoji: '🧪',
      summary: getProductStageName(state.productLevel, state.ideaId),
      kpis: [
        { label: 'Stufe', value: `Stufe ${state.productLevel} (+${lvlGain})` },
        { label: 'Abwanderung', value: `${Math.round(afterM.churnRate * 100)} %/M.` },
        { label: 'Förder-Erstattung +', value: `+${Math.round(cost * 0.25).toLocaleString('de-DE')} €` }
      ]
    };
    checkMilestonesAndRaces(state);
    return { ok: true, confetti: lvlGain > 0 };
  }

  if (roomId === 'hype') {
    const creatorCost = state.archetypeId === 'reichweiten-profi' ? 7500 : 10000;
    const campaigns = {
      social: { name: state.isRealEstateStartup ? '3D-Exposé & Portal-Boost' : 'ClipStrom-Impuls', cost: 2000, baseViews: 34000, cust: 8, funnel: 14, hype: 12 },
      'ki-ads': { name: state.isRealEstateStartup ? 'Eigentümer-Ankaufsbriefe' : 'Performance-Sprint', cost: 8000, baseViews: 98000, cust: 24, funnel: 28, hype: 14 },
      influencer: { name: state.isRealEstateStartup ? 'Architektur- & Fachmedien-Reportage' : 'Creator-Kooperation', cost: creatorCost, baseViews: 165000, cust: 31, funnel: 38, hype: 22 },
      global: { name: 'Überregionale Offensive', cost: 35000, baseViews: 560000, cust: 96, funnel: 112, hype: 30, minMarkets: 2 }
    };
    const camp = campaigns[actionId];
    if (!camp || (camp.minMarkets && state.markets < camp.minMarkets) || state.cash < camp.cost) return { ok: false, message: 'Nicht verfügbar.' };
    state.cash -= camp.cost;
    state.actionsLeft -= 1;
    const mktPower = (1 + m.rolePower.marketer * 0.16 + state.marketing.abConversionBonus) * (arch.mods.hypeMod || 1) * state.demandBonus;
    const instantCust = Math.max(2, Math.round(camp.cust * mktPower));
    const funnelAdded = Math.max(4, Math.round(camp.funnel * mktPower));
    state.customers = Math.min(m.maxCapacity, state.customers + instantCust);
    state.demandFunnel += funnelAdded;
    state.hype = clamp(state.hype + camp.hype, 0, 100);
    // Boostet bei Bauträgern auch laufende MaBV-Vorverkäufe!
    state.realEstate.devProjects.forEach((p) => { if (p.phase === 3) p.presalePct = Math.min(100, p.presalePct + 16); });
    state.pendingReportModal = {
      title: `📡 ${camp.name}`,
      emoji: '📈',
      summary: 'Vermarktungs-Aktion erfolgreich abgeschlossen:',
      kpis: [{ label: 'Abschlüsse', value: `+${instantCust}` }, { label: 'Interessenten', value: `+${funnelAdded}` }]
    };
    checkMilestonesAndRaces(state);
    return { ok: true, confetti: true };
  }

  if (roomId === 'studio' && actionId === 'pr-stunt') {
    if (state.cash < 3000) return { ok: false };
    state.cash -= 3000;
    state.actionsLeft -= 1;
    if (nextRandom(state) < 0.55) {
      state.hype = clamp(state.hype + 22, 0, 100);
      state.customers = Math.min(m.maxCapacity, state.customers + 10);
      state.pendingReportModal = { title: state.isRealEstateStartup ? '🎬 Richtfest begeistert die Stadt!' : '🎬 Viraler Volltreffer!', emoji: '🎆', summary: 'Großartiges Presse-Echo!', kpis: [{ label: 'Strahlkraft', value: '+22 🔥' }] };
    } else {
      state.hype = clamp(state.hype + 8, 0, 100);
      state.pendingReportModal = { title: '📰 Solider Lokalbericht', emoji: '📰', summary: 'Sympathische Sichtbarkeit.', kpis: [{ label: 'Strahlkraft', value: '+8 🔥' }] };
    }
    return { ok: true };
  }

  if (roomId === 'scale') {
    if (actionId === 'infra-small' && state.cash >= 18000) { state.cash -= 18000; state.actionsLeft -= 1; state.baseCapacity += 300; state.hardwareAssetValue += 18000; return { ok: true }; }
    if (actionId === 'infra-big' && state.cash >= 120000) { state.cash -= 120000; state.actionsLeft -= 1; state.infraLevel += 1; state.hardwareAssetValue += 120000; return { ok: true, confetti: true }; }
    if (actionId === 'new-market' && state.cash >= 150000) { state.cash -= 150000; state.actionsLeft -= 1; state.markets += 1; state.demandFunnel += 48; return { ok: true, confetti: true }; }
    if (actionId === 'mega-campaign' && state.cash >= 80000) { state.cash -= 80000; state.actionsLeft -= 1; state.customers = Math.min(m.maxCapacity, state.customers + Math.max(25, Math.round(state.customers * 0.35))); return { ok: true, confetti: true }; }
    if (actionId === 'buy-rival' && state.rival.active && state.cash >= 1_000_000) { state.cash -= 1_000_000; state.actionsLeft -= 1; state.rival.active = false; state.customers += 80; return { ok: true, confetti: true }; }
  }

  if (roomId === 'impact' && actionId === 'impact-day' && state.cash >= 1500) {
    state.cash -= 1500;
    state.actionsLeft -= 1;
    state.extraImpact = +(state.extraImpact + 0.22).toFixed(2);
    return { ok: true, confetti: true };
  }

  if (roomId === 'bank' && actionId === 'pitch-investors') {
    return searchForInvestors(state, 'vc_growth');
  }

  return { ok: false, message: 'Nicht verfügbar.' };
}

export function searchForInvestors(state, profileId = 'angel') {
  ensureV6State(state);
  if (!state.legalForm) return { ok: false, message: 'Wähle zuerst deine Rechtsform.' };
  if (state.investorRoundsDone >= 5) return { ok: false, message: 'Maximale Finanzierungsrunden abgeschlossen.' };
  const profile = INVESTOR_SEARCH_PROFILES.find((p) => p.id === profileId) || INVESTOR_SEARCH_PROFILES[0];
  const m = computeMetrics(state);

  if (state.actionsLeft < profile.apCost) return { ok: false, message: 'Keine Aktionspunkte mehr frei!' };
  if (m.valuation < profile.minValuation) {
    return { ok: false, message: `Erfordert mindestens ${profile.minValuation.toLocaleString('de-DE')} € Unternehmensbewertung.` };
  }
  if (state.cash < profile.searchCost) {
    return { ok: false, message: `${profile.searchCost.toLocaleString('de-DE')} € für Pitch-Deck & Investoren-Ansprache benötigt.` };
  }

  state.cash -= profile.searchCost;
  state.actionsLeft -= profile.apCost;
  state.investorState.activeSearchCount += 1;
  state.pendingInvestorModal = createInvestorRoundOffers(state, profile.id);
  return { ok: true, message: `🔍 Investorensuche erfolgreich: ${state.pendingInvestorModal.investorName} legt Konditionen vor!` };
}

export function createInvestorRoundOffers(state, modeOrProfile = 'angel') {
  ensureV6State(state);
  const m = computeMetrics(state);
  const inbound = modeOrProfile === 'inbound';
  const profile =
    INVESTOR_SEARCH_PROFILES.find((p) => p.id === modeOrProfile) ||
    (m.valuation >= 450000 ? INVESTOR_SEARCH_PROFILES[2] : INVESTOR_SEARCH_PROFILES[0]);

  const personaByProfile = {
    angel: { name: 'Helene Falkenberg', role: 'Branchen-Business-Angel', emoji: '👼' },
    vc_growth: { name: 'Alpenblick Wachstumskapital', role: state.isRealEstateStartup ? 'PropTech- & Immobilien-Fonds' : 'Wachstums-VC', emoji: '🌱' },
    family_office: { name: 'Nordstern Family Office & Versorgungswerk', role: 'Langfrist-Investor', emoji: '🏛️' },
    silent_mezzanine: { name: 'Mittelstands-Beteiligungsgesellschaft', role: 'Stille Beteiligung / Mezzanine', emoji: '🤝' }
  };
  const persona = personaByProfile[profile.id] || personaByProfile.angel;

  // Spezialfall: Stille Beteiligung / Mezzanine (0 % Anteilsabgabe!)
  if (profile.isSilent) {
    const silentTicket = clamp(Math.round((m.valuation * profile.mult) / 5000) * 5000, profile.minTicket, profile.maxTicket);
    const monthlyFee = Math.round(silentTicket * 0.0065);
    const bigSilent = Math.round(silentTicket * 1.45);
    const bigFee = Math.round(bigSilent * 0.0075);
    return {
      inbound: false,
      isSilent: true,
      investorName: persona.name,
      investorRole: persona.role,
      emoji: persona.emoji,
      targetCustomers: state.customers + 15,
      deadlineMonths: 12,
      cleanDeal: {
        id: 'clean',
        title: 'Solide Stille Beteiligung (0 % Anteilsverlust!)',
        investment: silentTicket,
        preMoney: m.valuation,
        postMoney: m.valuation + silentTicket,
        equityPct: 0,
        monthlySilentFee: monthlyFee,
        liqPrefMultiple: 0,
        note: `Du behältst 100 % deiner Stimmrechte & Anteile — laufende Gewinnbeteiligung -${monthlyFee.toLocaleString('de-DE')} €/Monat.`
      },
      turboDeal: {
        id: 'turbo',
        title: 'Große Mezzanine-Tranche (0 % Anteilsverlust)',
        investment: bigSilent,
        preMoney: m.valuation,
        postMoney: m.valuation + bigSilent,
        equityPct: 0,
        monthlySilentFee: bigFee,
        liqPrefMultiple: 0,
        note: `Höherer Kapitalzufluss ohne Verwässerung — laufende Vergütung -${bigFee.toLocaleString('de-DE')} €/Monat.`
      }
    };
  }

  const cleanPre = Math.max(180000, Math.round(m.valuation / 10000) * 10000);
  const cleanInv = clamp(Math.round((cleanPre * profile.mult) / 5000) * 5000, profile.minTicket, profile.maxTicket);
  const cleanPost = cleanPre + cleanInv;
  const cleanEq = +((cleanInv / cleanPost) * 100).toFixed(1);
  const turboPre = Math.round((cleanPre * 1.25) / 10000) * 10000;
  const turboInv = clamp(Math.round((cleanInv * 1.55) / 5000) * 5000, profile.minTicket, profile.maxTicket * 1.35);
  const turboPost = turboPre + turboInv;
  const turboEq = +((turboInv / turboPost) * 100).toFixed(1);
  const turboLiq = profile.id === 'family_office' ? 1 : state.investorRoundsDone >= 1 ? 2 : 1;

  return {
    inbound,
    isSilent: false,
    investorName: persona.name,
    investorRole: inbound ? `${persona.role} · Jahres-Anfrage` : persona.role,
    emoji: persona.emoji,
    targetCustomers: Math.max(state.customers + 24, Math.round((state.customers + 12) * 1.7)),
    deadlineMonths: profile.id === 'family_office' ? 18 : 12,
    cleanDeal: {
      id: 'clean',
      title: 'Partnerschaftlicher Vertrag (0x Vorzug)',
      investment: cleanInv,
      preMoney: cleanPre,
      postMoney: cleanPost,
      equityPct: cleanEq,
      liqPrefMultiple: 0,
      note: 'Kein Erlösvorzug (0x) — faire Verteilung im Verkaufsfall.'
    },
    turboDeal: {
      id: 'turbo',
      title: 'Großes Ticket (mit Erlösvorzug)',
      investment: turboInv,
      preMoney: turboPre,
      postMoney: turboPost,
      equityPct: turboEq,
      liqPrefMultiple: turboLiq,
      note: `${turboLiq}x Erlösvorzug (${(turboInv * turboLiq).toLocaleString('de-DE')} € Vorabanspruch beim Exit)!`
    }
  };
}

export function resolveInvestorOffer(state, dealType) {
  ensureV6State(state);
  const modal = state.pendingInvestorModal;
  if (!modal) return { ok: false };
  if (dealType === 'decline') {
    state.pendingInvestorModal = null;
    return { ok: true, message: 'Investoren-Angebot freundlich abgelehnt.' };
  }
  const deal = dealType === 'turbo' ? modal.turboDeal : modal.cleanDeal;

  if (modal.isSilent || deal.equityPct === 0) {
    state.cash += deal.investment;
    state.investorState.silentCapitalMonthlyShare += deal.monthlySilentFee || 0;
    state.investorRoundsDone += 1;
    state.pendingInvestorModal = null;
    pushNews(state, 'Stille Beteiligung 🤝', `+${deal.investment.toLocaleString('de-DE')} € Mezzanine-Kapital ohne Anteilsabgabe aufgenommen!`);
    return { ok: true, confetti: true };
  }

  const keep = (100 - deal.equityPct) / 100;
  state.capTable.founderPct = +(state.capTable.founderPct * keep).toFixed(1);
  state.capTable.esopPct = +(state.capTable.esopPct * keep).toFixed(1);
  state.capTable.publicFloatPct = +(state.capTable.publicFloatPct * keep).toFixed(1);
  state.capTable.investors.forEach((i) => (i.pct = +(i.pct * keep).toFixed(1)));
  state.capTable.investors.push({
    name: modal.investorName,
    emoji: modal.emoji,
    pct: deal.equityPct,
    invested: deal.investment,
    liqPrefMultiple: deal.liqPrefMultiple
  });
  state.cash += deal.investment;
  state.investorRoundsDone += 1;
  if (modal.investorRole.includes('Angel')) state.knowledge += 2;
  state.board = {
    investorName: modal.investorName,
    targetCustomers: modal.targetCustomers,
    deadlineMonth: state.month + modal.deadlineMonths,
    pressure: dealType === 'turbo' ? 28 : 14
  };
  state.pendingInvestorModal = null;
  return { ok: true, confetti: true };
}

export function executeIpo(state) {
  const m = computeMetrics(state);
  if (state.isPublicIpo || m.valuation < 5_000_000) return { ok: false, message: 'Ab 5 Mio. € Bewertung!' };
  const cashout = Math.round(m.valuation * 0.12 * (state.capTable.founderPct / 100));
  const raise = Math.round(m.valuation * 0.12);
  state.capTable.founderPct = +(state.capTable.founderPct * 0.8).toFixed(1);
  state.capTable.publicFloatPct = +(100 - state.capTable.founderPct - state.capTable.esopPct - state.capTable.investors.reduce((s, i) => s + i.pct, 0)).toFixed(1);
  state.privateLife.savings += cashout;
  state.cash += raise;
  state.isPublicIpo = true;
  syncWealthMirror(state);
  return { ok: true, confetti: true, message: `🔔 Börsengang (REIT / AG) erfolgreich: +${cashout.toLocaleString('de-DE')} € aufs Privatkonto!` };
}

export function investAsBusinessAngel(state, startupId) {
  const target = ANGEL_STARTUPS.find((s) => s.id === startupId);
  if (!target || state.career.angelInvestments.some((a) => a.id === startupId)) return { ok: false };
  if (state.privateLife.savings >= target.ticket) state.privateLife.savings -= target.ticket;
  else if (state.cash >= target.ticket + 60000) state.cash -= target.ticket;
  else return { ok: false, message: `${target.ticket.toLocaleString('de-DE')} € benötigt.` };
  state.career.angelInvestments.push({ id: target.id, name: target.name, emoji: target.emoji, invested: target.ticket, currentVal: target.ticket, monthsHeld: 0, exited: false });
  syncWealthMirror(state);
  evaluateAchievements(state);
  return { ok: true, confetti: true, message: `👼 Beteiligung an ${target.name} aktiv!` };
}

export function launchVcFund(state) {
  const m = computeMetrics(state);
  if (state.career.vcFundActive || m.totalFounderWealth < 1_000_000) return { ok: false, message: 'Ab 1 Mio. € Vermögen.' };
  if (state.privateLife.savings >= 100000) state.privateLife.savings -= 100000;
  else if (state.cash >= 150000) state.cash -= 100000;
  else return { ok: false, message: '100.000 € Eigenanteil nötig.' };
  state.career.vcFundActive = true;
  state.career.vcFundSize = 15_000_000;
  syncWealthMirror(state);
  return { ok: true, confetti: true, message: '🏦 15-Mio.-€-Fonds gestartet!' };
}
export function setLegacyPledgePct(state, pct) { state.career.legacyPledgePct = Number(pct) || 0; return { ok: true }; }
export function fundLegacyProject(state, projectId) {
  const proj = LEGACY_PROJECTS.find((p) => p.id === projectId);
  if (!proj || state.career.legacyProjects.some((p) => p.id === projectId)) return { ok: false };
  if (state.privateLife.savings >= proj.minDonation) state.privateLife.savings -= proj.minDonation;
  else if (state.cash >= proj.minDonation + 50000) state.cash -= proj.minDonation;
  else return { ok: false, message: `${proj.minDonation.toLocaleString('de-DE')} € benötigt.` };
  state.career.legacyProjects.push({ id: proj.id, name: proj.name, impactBonus: proj.impactBonus });
  syncWealthMirror(state);
  return { ok: true, confetti: true, message: `💜 ${proj.name} gestiftet!` };
}

export function triggerCompanyExit(state) {
  const m = computeMetrics(state);
  if (m.valuation < 280000 && state.month < 6) return { ok: false, message: 'Mind. Monat 6 oder 280.000 € Wert nötig.' };
  state.privateLife.savings += m.founderStakeValue;
  syncWealthMirror(state);
  state.gameOver = true;
  state.gameOverReason = 'exit';
  recordSnapshot(state);
  return { ok: true };
}

export function evaluateAchievements(state) {
  const m = computeMetrics(state);
  const grant = (id) => { if (!state.career.achievements.includes(id)) state.career.achievements.push(id); };
  if (state.legalForm) grant('ach_founded');
  if (state.employees.length >= 5) grant('ach_team5');
  if (state.employees.some((e) => e.seniority >= 3)) grant('ach_lead');
  if (state.realEstate.hqOwned || state.realEstate.investmentProps.length > 0 || state.realEstate.portfolioBuildings.length > 0) grant('ach_landlord');
  if (state.taxes.advisorTier === 'strategisch' || state.taxes.totalRndClaimed > 0 || state.legalForm === 'vvgmbh' || state.legalForm === 'holding') grant('ach_taxpro');
  if (m.valuation >= 1_000_000) grant('ach_million');
  if (state.career.angelInvestments.length > 0) grant('ach_angel');
  if (m.impactMultiplier >= 2.2) grant('ach_green');
}

export function checkMilestonesAndRaces(state) {
  const m = computeMetrics(state);
  for (const ms of MILESTONES) {
    if (!state.completedMilestones.includes(ms.id) && ms.check(state, m)) {
      state.completedMilestones.push(ms.id);
      ms.apply(state);
      pushNews(state, 'Meilenstein 🏆', `🎯 „${ms.title}“ erreicht (${ms.rewardText})!`);
    }
  }
  for (const race of RIVAL_RACES) {
    if (state.raceResults[race.id]) continue;
    const pv = race.metric === 'valuation' ? m.valuation : state[race.metric];
    const rv = state.rival.active ? state.rival[race.metric] : -1;
    if (pv >= race.goal) { state.raceResults[race.id] = 'won'; state.cash += race.rewardCash; }
    else if (rv >= race.goal) state.raceResults[race.id] = 'lost';
  }
  evaluateAchievements(state);
}

export function recordSnapshot(state) {
  const m = computeMetrics(state);
  state.history.push({
    month: state.month,
    cash: Math.round(state.cash),
    revenue: m.revenue + m.totalRentalIncome,
    customers: state.customers,
    valuation: m.valuation,
    realEstateEquity: m.netRealEstateEquity,
    score: m.gruenderWerkIndex
  });
}

// ==================== MONATSWECHSEL ====================
export function advanceMonth(state) {
  if (state.gameOver) return { ok: false };

  // Nova Autopilots
  const ap = state.assistant.autopilots;
  if (ap.autoSublease) state.realEstate.subleaseFreeDesks = computeMetrics(state).freeDesks > 0;
  if (ap.autoTaxGrants && Math.round(state.taxes.rndPoolSpend * 0.25) >= 400) claimResearchTaxCredit(state);
  if (ap.autoCare) {
    state.employees.forEach((emp) => {
      if (state.month - emp.lastCoachedMonth >= 3 && emp.morale < 75) careForEmployee(state, emp.id, 'coaching');
      else if (emp.stress >= 78 && state.cash > 8000) careForEmployee(state, emp.id, 'sabbatical');
    });
  }
  if (ap.autoTrainPromo && state.cash > 35000) {
    state.employees.forEach((emp) => {
      const ns = SENIORITY_LEVELS[emp.seniority + 1];
      if (ns && emp.skill >= ns.minSkill && state.cash > ns.promoCost + 25000) promoteEmployee(state, emp.id);
    });
  }
  if (ap.autoMarketing) {
    if (state.marketing.monthlyBudget > 0) {
      state.marketing.abConversionBonus = clamp(+(state.marketing.abConversionBonus + 0.008).toFixed(3), 0, 0.35);
    } else if (state.cash > 25000) {
      state.demandFunnel += 4 + state.assistant.level;
    }
  }

  const mBefore = computeMetrics(state);
  const idea = STARTUP_IDEAS.find((i) => i.id === state.ideaId) || STARTUP_IDEAS[0];
  const alerts = [];

  // Dauer-Marketing
  let mktInstantCust = 0;
  let mktFunnelAdd = 0;
  if (state.marketing.abTestingActive) {
    state.marketing.abConversionBonus = Math.min(0.3, +(state.marketing.abConversionBonus + 0.025).toFixed(3));
  }
  if (state.marketing.monthlyBudget > 0) {
    const w = state.marketing.weights;
    const wSum = Math.max(1, w.search + w.social + w.b2b + w.retention);
    for (const ch of MARKETING_CHANNELS) {
      const spend = Math.round(state.marketing.monthlyBudget * ((w[ch.id] || 0) / wSum));
      if (spend <= 0) continue;
      const effCac = Math.max(18, Math.round(ch.baseCac / (1 + mBefore.rolePower.marketer * 0.14 + state.marketing.abConversionBonus)));
      const leads = spend / effCac;
      mktInstantCust += Math.round(leads * (1 - ch.funnelRatio));
      mktFunnelAdd += Math.round(leads * ch.funnelRatio * 1.35);
      state.hype = clamp(state.hype + Math.round((spend / 1800) * ch.hypeFactor), 0, 100);
    }
    state.demandFunnel += mktFunnelAdd;
    const estRev = (mktInstantCust + Math.round(mktFunnelAdd * 0.45)) * state.price * 6;
    state.marketing.lastMonthReport = {
      budget: state.marketing.monthlyBudget,
      directCust: mktInstantCust,
      funnelLeads: mktFunnelAdd,
      roas: +(estRev / Math.max(1, state.marketing.monthlyBudget)).toFixed(2)
    };
  }

  // Kundenzulauf & Churn
  const priceAppeal = clamp(idea.fairPrice / Math.max(10, state.price), 0.45, 1.45);
  const funnelConv = Math.round(state.demandFunnel * 0.48 * priceAppeal);
  state.demandFunnel = Math.max(2, Math.round(state.demandFunnel * 0.35));
  const organicNew = Math.round((state.hype * 0.18 + state.productLevel * 1.4) * state.markets * state.demandBonus * priceAppeal);
  const salesNew = Math.round(mBefore.rolePower.sales * (9 + nextRandom(state) * 5));
  const totalNew = Math.max(0, mktInstantCust + funnelConv + organicNew + salesNew);

  let churned = Math.min(state.customers, Math.round(state.customers * mBefore.churnRate));
  state.customers = Math.min(mBefore.maxCapacity, Math.max(0, state.customers + totalNew - churned));

  // Bestands-Immobilien: Tilgung, unerkannte Maengel & Wertentwicklung
  for (const b of state.realEstate.portfolioBuildings) {
    const monthlyTilg = Math.round((b.debt * b.tilgungAnnual) / 12);
    b.debt = Math.max(0, b.debt - monthlyTilg);
    b.marketValue = Math.round(b.marketValue * 1.003);
    if (b.uninspectedDefectRisk && nextRandom(state) < 0.28) {
      b.uninspectedDefectRisk = false;
      const repair = 14000;
      state.cash -= repair;
      alerts.push(`🔧 Versteckter Baumangel in „${b.title}“ (kein Ankaufsgutachten!): -${repair.toLocaleString('de-DE')} € Not-Reparatur!`);
    }
  }

  // 5-Phasen-Bautraeger-Fortschritt (Phase 3 Vorvertrieb & Phase 4 Bauzeit!)
  for (const dp of state.realEstate.devProjects) {
    if (dp.phase === 3) {
      dp.presalePct = Math.min(100, dp.presalePct + Math.round(6 + mBefore.rolePower.sales * 4));
    } else if (dp.phase === 4) {
      dp.buildMonthsLeft -= 1;
      if (dp.buildMonthsLeft <= 0) {
        dp.phase = 5;
        pushNews(state, 'Richtfest & Baufertigstellung 🏗️', `Bauträger-Projekt „${dp.title}“ ist fertiggestellt! Wähle jetzt Einzelverkauf, Global-Exit oder Eigenbestand!`);
      }
    }
  }

  // Legacy PropTech-Deals
  for (const proj of state.realEstate.propProjects) {
    if (proj.status === 'building') {
      state.cash -= proj.renovationMonthly;
      proj.investedSoFar += proj.renovationMonthly;
      proj.monthsDone += 1;
      if (proj.monthsDone >= proj.monthsTotal) {
        proj.status = 'ready';
        state.cash += proj.kfwGrant;
      }
    }
  }

  // Mitarbeitende
  const mentors = mBefore.mentorCount;
  state.employees.forEach((emp) => {
    emp.monthsInCompany += 1;
    if (mentors > 0 && emp.seniority <= 1 && emp.skill < 86) emp.skill += 2;
    const wm = WORK_MODELS.find((w) => w.id === emp.workModel) || WORK_MODELS[0];
    emp.stress = clamp(emp.stress + 2 + wm.stressDelta - (emp.hoursPct < 100 ? 3 : 0), 0, 100);
    emp.morale = clamp(emp.morale + wm.moraleDelta - (emp.stress > 75 ? 5 : 0), 5, 100);
  });

  // Finanzen & Steuern
  const mNow = computeMetrics(state);
  if (state.realEstate.hqOwned) {
    state.realEstate.hqMarketValue = Math.round(state.realEstate.hqMarketValue * 1.0035);
    state.realEstate.mortgageDebt = Math.max(0, state.realEstate.mortgageDebt - Math.round(state.realEstate.mortgageDebt * (0.018 / 12)));
  }
  for (const ip of state.realEstate.investmentProps) {
    ip.marketValue = Math.round(ip.marketValue * 1.003);
    ip.mortgageDebt = Math.max(0, ip.mortgageDebt - Math.round(ip.mortgageDebt * (0.018 / 12)));
  }
  if (state.privateLife.homeOwned && state.privateLife.homeMortgage > 0) {
    state.privateLife.homeMarketValue = Math.round(state.privateLife.homeMarketValue * 1.0025);
    state.privateLife.homeMortgage = Math.max(
      0,
      state.privateLife.homeMortgage - Math.round(state.privateLife.homeMortgage * (0.018 / 12))
    );
  }
  const cashBeforeTax =
    mNow.revenue +
    mNow.totalRentalIncome +
    (state.career.vcFundActive ? 12000 : 0) -
    mNow.operatingExpenses -
    mNow.mortgagePrincipal;
  state.cash += cashBeforeTax;

  const taxableMonth = mNow.operatingPreTaxProfit - mNow.totalMonthlyAfa;
  if (taxableMonth < 0) {
    state.taxes.lossCarryforward += Math.abs(Math.round(taxableMonth));
  } else if (taxableMonth > 0) {
    const usedCarry = Math.min(state.taxes.lossCarryforward, Math.round(taxableMonth));
    state.taxes.lossCarryforward -= usedCarry;
    const remAfterCarry = Math.max(0, Math.round(taxableMonth) - usedCarry);
    const usedIab = Math.min(state.taxes.iabReserve, remAfterCarry);
    state.taxes.iabReserve -= usedIab;
    const afterCarry = Math.max(0, remAfterCarry - usedIab);
    const monthTax = Math.round(afterCarry * mNow.effectiveTaxRate);
    state.taxes.accruedTaxDue += monthTax;
    if (state.taxes.autoReserve && monthTax > 0 && state.cash > monthTax) {
      state.cash -= monthTax;
      state.taxes.taxReserve += monthTax;
    }
  }

  if (state.month % 3 === 0) {
    const due = state.taxes.accruedTaxDue;
    const fromRes = Math.min(state.taxes.taxReserve, due);
    state.taxes.taxReserve -= fromRes;
    state.cash -= due - fromRes;
    state.taxes.totalTaxesPaid += due;
    state.taxes.accruedTaxDue = 0;
    state.taxes.lastNotice = {
      quarter: Math.ceil(state.month / 3),
      paid: due,
      remainingLossCarry: state.taxes.lossCarryforward,
      afaShield: mNow.totalMonthlyAfa * 3,
      effectiveRatePct: +(mNow.effectiveTaxRate * 100).toFixed(1)
    };
  }

  // Privatleben & Hauptberuf
  const priv = computePrivateFinances(state);
  state.privateLife.savings += priv.monthlySavingsDelta;
  if (state.job.gruendungszuschussMonthsLeft > 0) state.job.gruendungszuschussMonthsLeft -= 1;
  if (state.job.employed) state.job.workTaskDoneThisMonth = false;
  if (state.privateLife.savings < 0) {
    const diff = Math.abs(state.privateLife.savings) + 500;
    state.privateLife.savings = 500;
    state.cash -= diff;
  }
  syncWealthMirror(state);

  state.hype = clamp(state.hype - 10, 0, 100);
  if (state.rival.active) state.rival.customers += Math.round(4 + state.month * 2.5);
  alerts.forEach((a) => pushNews(state, 'Wichtiger Hinweis ⚠️', a));

  if (state.cash < 0) {
    state.gameOver = true;
    state.gameOverReason = 'bankrupt';
    recordSnapshot(state);
    return { ok: true, gameOver: true, reason: 'bankrupt' };
  }

  state.month += 1;
  // Ruhigerer, realistischer Marktrhythmus: Bewerber halbjährlich, Immobilienmarkt nur 1x jährlich automatisch!
  if (state.month % 6 === 0) refreshApplicantPool(state);
  if (state.month % 12 === 0) refreshPropertyMarket(state);

  // Tochter-Spin-offs wachsen organisch im Wert & liefern Gewinnabführung
  for (const sp of state.spinoffs) {
    sp.monthsActive += 1;
    sp.valuation = Math.round(sp.valuation * 1.025);
    if (sp.monthsActive % 6 === 0) sp.monthlyProfitShare = Math.round(sp.monthlyProfitShare * 1.08);
  }

  // Organische Mitarbeiter-Ideen (neue Features, Spin-offs oder Geschäftsideen — kontrolliert max. alle 4 Monate!)
  if (
    state.employees.length > 0 &&
    state.employeeIdeas.length < 4 &&
    state.month - (state.operations.lastAutoIdeaMonth || 0) >= 4
  ) {
    const innovators = state.employees.filter((e) => e.goalFocus === 'innovation' || (e.skill >= 62 && e.morale >= 68));
    if (innovators.length > 0) {
      const chance = innovators.some((e) => e.goalFocus === 'innovation') ? 0.65 : 0.35;
      if (nextRandom(state) < chance) {
        const author = innovators[Math.floor(nextRandom(state) * innovators.length)];
        const ideaProp = createEmployeeIdeaProposal(state, author, () => nextRandom(state));
        state.employeeIdeas.unshift(ideaProp);
        state.operations.lastAutoIdeaMonth = state.month;
        pushNews(
          state,
          `Eigeninitiative von ${author.name} 💡`,
          `Neue Idee eingereicht: „${ideaProp.title}“ (${ideaProp.badge}) — prüfe sie im Team oder Labor!`
        );
      }
    }
  }

  const mNext = computeMetrics(state);
  state.actionsLeft = mNext.maxAp;
  state.tickerText = state.isRealEstateStartup
    ? `+++ 📅 Monat ${state.month}: ${mNext.pf.totalUnits} eigene Wohneinheiten · Kaltmiete ${mNext.pf.monthlyColdRent.toLocaleString('de-DE')} €/M. · DSCR ${mNext.pf.dscr}x +++`
    : `+++ 📅 Monat ${state.month}: ${state.customers} Kunden · Kosten ${mNext.totalCashOutflow.toLocaleString('de-DE')} €/M. · ${mNext.maxAp} AP +++`;

  checkMilestonesAndRaces(state);
  recordSnapshot(state);

  if (state.job.employed && !state.job.bossNotified && state.month === 2) {
    state.pendingEventModal = {
      id: 'boss-know-event',
      title: 'Weiß deine Führungskraft im Hauptberuf Bescheid?',
      emoji: '💼',
      category: 'Arbeitsrecht & Nebenerwerb',
      description: 'Arbeitsverträge verlangen regelmäßig die Anzeige einer Nebentätigkeit.',
      choices: [
        { label: '✅ Nebentätigkeit offen anzeigen', text: 'Schriftlich genehmigt (+3 Strahlkraft)!', specialBossApprove: true, fx: { hype: 3, customersAdd: 2 } },
        { label: '🤫 Heimlich weitermachen', text: 'Vorerst unbemerkt, aber riskant.', specialBossSecret: true, fx: {} }
      ]
    };
    return { ok: true, gameOver: false };
  }

  // MAXIMAL EINMAL IM JAHR (>= 12 Monate Abstand!) kommt von selbst ein Investoren-Angebot herein!
  if (
    state.legalForm &&
    state.month >= 12 &&
    state.month - (state.investorState.lastInboundOfferMonth || 0) >= 12 &&
    state.investorRoundsDone < 4 &&
    mNext.valuation >= 200000 &&
    !state.pendingInvestorModal &&
    !state.pendingEventModal
  ) {
    state.investorState.lastInboundOfferMonth = state.month;
    state.pendingInvestorModal = createInvestorRoundOffers(state, 'inbound');
    pushNews(
      state,
      'Jahres-Investorenanfrage 📬',
      `${state.pendingInvestorModal.investorName} ist auf euer Jahresergebnis aufmerksam geworden und legt ein unverbindliches Beteiligungsangebot vor!`
    );
    return { ok: true, gameOver: false };
  }

  // Auch Markt-Ereignisse kommen ruhig (frühestens Monat 8, danach mind. 10 Monate Abstand — keine monatliche Flut!)
  const openEvents = WORLD_EVENTS.filter((ev) => {
    if (state.usedEventIds.includes(ev.id)) return false;
    if (state.isRealEstateStartup) {
      return ev.sector === 'immo' || ev.id === 'dirty-contract';
    }
    return ev.sector !== 'immo';
  });
  if (openEvents.length > 0 && state.month >= 8 && state.month - (state.lastWorldEventMonth || 0) >= 10) {
    const chosen = openEvents[Math.floor(nextRandom(state) * openEvents.length)];
    state.usedEventIds.push(chosen.id);
    state.lastWorldEventMonth = state.month;
    state.pendingEventModal = chosen;
  }

  return { ok: true, gameOver: false };
}

export function resolveWorldEvent(state, choiceIdx) {
  const ev = state.pendingEventModal;
  if (!ev) return { ok: false };
  const c = ev.choices[choiceIdx];
  if (!c) return { ok: false };
  if (c.specialBossApprove) { state.job.bossNotified = true; state.job.bossApprovalStatus = 'approved'; }
  if (c.specialBossSecret) { state.job.bossNotified = true; state.job.bossApprovalStatus = 'secret-risk'; }
  const fx = c.fx || {};
  if (fx.cash) state.cash += fx.cash;
  if (fx.hype) state.hype = clamp(state.hype + fx.hype, 0, 100);
  if (fx.knowledge) state.knowledge += fx.knowledge;
  if (fx.impactAdd) state.extraImpact = +(state.extraImpact + fx.impactAdd).toFixed(2);
  if (fx.customersAdd) state.customers += fx.customersAdd;
  if (fx.customersPct) state.customers = Math.max(0, Math.round(state.customers * (1 + fx.customersPct)));
  if (fx.funnelAdd) state.demandFunnel += fx.funnelAdd;
  state.pendingEventModal = null;
  if (state.cash < 0) { state.gameOver = true; state.gameOverReason = 'bankrupt'; }
  return { ok: true, text: c.text, gameOver: state.gameOver };
}

export function buildFounderDiploma(state) {
  const m = computeMetrics(state);
  if (state.gameOverReason === 'bankrupt') {
    return {
      rankTitle: 'Lehrreiche Insolvenz-Erfahrung',
      grade: 'Zahlungsunfähig',
      emoji: '💥',
      summary: `In Monat ${state.month} reichte die Liquidität nicht mehr aus — dein Privatvermögen bleibt geschützt!`,
      insights: [
        `Immobilienbestand: ${m.pf.buildingCount} Objekte (${m.pf.totalUnits} Wohneinheiten)`,
        `Gezahlte Unternehmenssteuern: ${state.taxes.totalTaxesPaid.toLocaleString('de-DE')} €`
      ]
    };
  }
  const score = m.gruenderWerkIndex;
  const rankTitle = score >= 12_000_000 ? 'Jahrhundert-Pionier:in & Gemeinwohl-Ikone' : score >= 2_500_000 ? 'Nachhaltiger Wachstums-Champion' : 'Substanzstarker Mittelstands-Profi';
  const grade = score >= 12_000_000 ? 'A+' : score >= 2_500_000 ? 'A' : 'B+';
  return {
    rankTitle,
    grade,
    emoji: '👑',
    summary: `Abschluss in Monat ${state.month}: Gesamtvermögen ${m.totalFounderWealth.toLocaleString('de-DE')} € × Gemeinwohl ${m.impactMultiplier}x!`,
    insights: [
      `Immobilien-Nettovermögen: ${m.netRealEstateEquity.toLocaleString('de-DE')} € (${m.pf.totalUnits} eigene Wohneinheiten)`,
      `Rechtsform: ${(state.legalForm || 'ug').toUpperCase()} · Steuern gezahlt: ${state.taxes.totalTaxesPaid.toLocaleString('de-DE')} €`,
      `Privatleben: ${m.priv.home.name} · Team: ${state.employees.length} Mitarbeitende`
    ]
  };
}
