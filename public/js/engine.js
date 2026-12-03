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
import {
  getCountryProfile,
  ensureEmigrationState,
  processEmigrationMonth,
  advanceChildrenAndParentsMonth,
  SCALING_CAPS,
  getScalingPricing,
  getCustomerSatisfactionStatus,
  updateCustomerSatisfactionMonth,
  getHardwareTier,
  getSoftwareTier
} from './v18_realism.js';
import { checkSectorQualification } from './v19_features.js';
import { ensureV22State, processV22Monthly } from './v22_onboarding_rivals.js';
import { isRealEstateSector, getSectorLabels } from './sector_profiles.js';
import {
  INVESTOR_SEARCH_PROFILES,
  getTrainingCoursesForEmployee,
  createEmployeeIdeaProposal,
  AP_RD_TIERS,
  COST_RD_UPGRADES,
  clampReduction
} from './operations_and_growth.js';
import {
  LIFECYCLE_DIFFICULTIES,
  SCHOOL_SUBJECTS,
  SCHOOL_DEGREES,
  SCHOOL_CLUBS,
  YOUTH_SIDE_JOBS,
  YOUTH_STARTUPS,
  MODERN_CAREERS,
  CIVIC_ROLES,
  getDifficultyConfig,
  getDegreeObj,
  getAgeYears,
  formatAgeLabel,
  computeGpa,
  checkCareerEligibility,
  createInitialLifecycleState,
  addBiographyEntry,
  bumpInterest,
  computeYouthStartupMetrics,
  createChildProfile
} from './youth_and_lifecycle.js';
import {
  PHONE_TIERS,
  GEAR_SHOP_ITEMS,
  FRIEND_CONTACTS,
  SOCIAL_POST_FORMATS,
  FLIPPING_DEALS,
  FREELANCE_GIGS,
  DIGITAL_PRODUCTS,
  MARKET_WEATHER_PHASES,
  getPhoneTierObj,
  getMarketWeatherObj,
  createInitialSmartphoneState,
  addPhoneMemory,
  computeGearMultipliers,
  computePhonePassiveIncome,
  computeDepotTotal
} from './smartphone.js';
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
  if (!state.lifecycle) {
    state.lifecycle = createInitialLifecycleState(false);
  }
  if (!state.smartphone) {
    state.smartphone = createInitialSmartphoneState(Boolean(state.lifecycle?.enabled), state.month || 1);
  }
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
  // v18.0: Realistischer Arbeitsmarkt — 1–3 unaufgeforderte Initiativbewerbungen statt unbegrenztem Katalog!
  const count = 1 + Math.floor(nextRandom(state) * 3);
  const pool = [];
  for (let i = 0; i < count; i++) {
    const role = STAFF_ROLES[Math.floor(nextRandom(state) * STAFF_ROLES.length)];
    const app = generateSingleApplicant(state, role.id);
    app.unsolicited = true;
    app.receivedMonth = state.month || 1;
    pool.push(app);
  }
  state.applicantPool = pool;
  return pool;
}

export function addMonthlyUnsolicitedApplicants(state) {
  state.applicantPool ||= [];
  const count = 1 + Math.floor(nextRandom(state) * 3); // 1-3 neue Initiativbewerbungen pro Monat
  for (let i = 0; i < count; i++) {
    const role = STAFF_ROLES[Math.floor(nextRandom(state) * STAFF_ROLES.length)];
    const app = generateSingleApplicant(state, role.id);
    app.unsolicited = true;
    app.receivedMonth = state.month || 1;
    state.applicantPool.unshift(app);
  }
  // Max. 4 offene Initiativbewerbungen im Postfach (älteste ziehen sonst weiter)
  state.applicantPool = state.applicantPool.slice(0, 4);
  return state.applicantPool;
}

export function createNewGame(config) {
  const mode = config.mode === 'ceo' ? 'ceo' : 'casual';
  const isUltimateLife = Boolean(config.ultimateLifePath);
  const arch = FOUNDER_ARCHETYPES.find((a) => a.id === config.archetypeId) || FOUNDER_ARCHETYPES[0];
  const idea = STARTUP_IDEAS.find((i) => i.id === config.ideaId) || STARTUP_IDEAS[0];
  const groupCode = String(config.groupCode || '').trim().toUpperCase();
  const seedBase = groupCode || `${Date.now()}-${Math.random()}`;
  const isSideHustle = isUltimateLife ? false : Boolean(config.sideHustle);
  const serialBonus = Number(config.serialBonus || 0);

  const startCash = isUltimateLife
    ? 0
    : config.turnaroundMode
      ? 38000
      : isSideHustle
        ? 10000 + (arch.mods.extraCash || 0) + serialBonus
        : 5000 + Number(config.bankGrant ?? 12000) + (arch.mods.extraCash || 0) + serialBonus;

  const initialPrivateSavings = isUltimateLife
    ? Number(config.carryWealth ?? 180)
    : Number(config.carryWealth || 15000);

  const privateLife = createInitialPrivateLifeState(initialPrivateSavings);
  if (isUltimateLife) {
    privateLife.homeId = 'parents-home';
    privateLife.happiness = 84;
  }

  const state = {
    version: 6,
    mode,
    groupCode,
    seedBase,
    rngCalls: 0,
    founderName: String(config.founderName || 'Alex').trim() || 'Alex',
    founderMotto: isUltimateLife ? 'Vom Jugendzimmer ins eigene Lebenswerk.' : 'Baut Substanz mit Verantwortung.',
    companyName: isUltimateLife
      ? `${String(config.founderName || 'Alex').trim() || 'Alex'}s Lebensweg`
      : String(config.companyName || idea.defaultCompany).trim() || idea.defaultCompany,
    archetypeId: arch.id,
    ideaId: idea.id,
    isRealEstateStartup: isUltimateLife ? false : Boolean(idea.isRealEstateStartup),
    sideHustle: isSideHustle,
    legalForm: isUltimateLife ? null : config.turnaroundMode ? 'gmbh' : null, // 'ug' | 'gmbh' | 'vvgmbh' | 'holding'
    isPublicIpo: false,
    planGrade: config.planGrade || 'A',
    sixMonthGoal: config.sixMonthGoal || 45,

    month: 1,
    actionsLeft: isUltimateLife ? 3 : isSideHustle ? 1 : 2,
    view: isUltimateLife ? 'life-hub' : 'tower',
    bankSubTab: idea.isRealEstateStartup ? 'immo-hub' : 'funding',
    immoHubSubTab: idea.id === 'immo-dev' ? 'bautraeger' : 'portfolio', // 'market' | 'portfolio' | 'bautraeger'
    gameOver: false,
    gameOverReason: null,

    cash: startCash,
    price: Number(config.chosenPrice) || idea.fairPrice,
    customers: isUltimateLife ? 0 : config.turnaroundMode ? 95 : arch.mods.startCustomers || 0,
    demandFunnel: isUltimateLife ? 0 : config.turnaroundMode ? 14 : 6,
    productLevel: isUltimateLife ? 1 : config.turnaroundMode ? 4 : arch.mods.startProdLvl || 1,
    hype: isUltimateLife ? 5 : clamp((arch.mods.startHype || 10) + (config.bpHype || 0), 0, 100),
    knowledge: isUltimateLife ? 1 : (arch.mods.startKnowledge || 2) + (config.bpKnowledge || 0),
    baseImpact: arch.mods.startImpact || 1.0,
    extraImpact: 0,

    markets: 1,
    infraLevel: 0,
    infraSmallCount: 0,
    baseCapacity: 360,
    hardwareTier: isUltimateLife ? 0 : Math.max(0, Math.min(4, Number(config.hardwareTier || 0))),
    softwareTier: isUltimateLife ? 0 : Math.max(0, Math.min(4, Number(config.softwareTier || 0))),
    hardwareAssetValue: 0,
    customerSatisfaction: 78,
    parentLegacy: config.parentLegacy || null,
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
    privateLife,
    assistant: createInitialAssistantState(),
    lifecycle: createInitialLifecycleState(isUltimateLife, config),
    smartphone: createInitialSmartphoneState(isUltimateLife, 1),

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
      active: !isUltimateLife,
      customers: 8,
      productLevel: 1,
      price: Math.round(idea.fairPrice * 1.08),
      valuation: 120000
    },
    completedMilestones: [],
    raceResults: {},

    unreadNews: 1,
    tickerText: isUltimateLife
      ? `+++ 🌱 14 Jahre · 8. Klasse · Wohnst bei deinen Eltern: Verdiene erstes Geld mit Nebenjobs, verbessere deine Noten & träume groß! +++`
      : idea.isRealEstateStartup
        ? `+++ 🏘️ Immobilien-Markt geöffnet: Prüfe Ankaufs-Exposés, Mietspiegel, KfW-Förderung & § 9 Nr. 1 GewStG! +++`
        : `+++ 🏛️ Startschuss für ${config.companyName || idea.defaultCompany}! +++ Assistentin Nora überwacht Steuern, Team & Markt +++`,
    newsFeed: [
      {
        month: 1,
        sender: isUltimateLife ? 'Dein Lebenskompass 🌱' : 'Assistentin Nora 🤖',
        text: isUltimateLife
          ? `Willkommen im Ultimativen Lebensweg! Du bist 14 Jahre alt, wohnst bei deinen Eltern und gehst in die 8. Klasse. Sammle über Nebenjobs Startkapital, entdecke deine Vorlieben, gründe dein erstes Jugend-Startup oder arbeite gezielt auf deinen Wunschberuf hin!`
          : idea.isRealEstateStartup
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
  if (!isUltimateLife && state.isRealEstateStartup && !config.turnaroundMode) {
    state.cash += 235000;
    pushNews(
      state,
      'Immobilien-Eigenkapitalkonto 🏦',
      '+235.000 € Gründungs- & Objekt-Eigenkapital bereitgestellt, damit du dein erstes Mehrfamilienhaus (inkl. Kaufnebenkosten) oder Baugrundstück erwerben kannst!'
    );
  }

  refreshApplicantPool(state);
  refreshPropertyMarket(state);

  // Flexibler Soft- & Hardware-Start (v18.0)
  if (!isUltimateLife) {
    const startHw = getHardwareTier(state);
    if (startHw.cost > 0 && state.cash >= startHw.cost) {
      state.cash -= startHw.cost;
      state.hardwareAssetValue += startHw.cost;
    } else if (startHw.cost > state.cash) {
      state.hardwareTier = 0;
    }
    const startSw = getSoftwareTier(state);
    if (startSw.setupCost > 0 && state.cash >= startSw.setupCost) {
      state.cash -= startSw.setupCost;
    } else if (startSw.setupCost > state.cash) {
      state.softwareTier = 0;
    }
  }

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

  if (!isUltimateLife && config.incorporateImmediate && !state.legalForm) {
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
      // Mindestens 25.000 € (oder 50 % der Kasse) als Liquiditätsreserve behalten; Rest wird über KfW-Endfinanzierung gedeckt
      const keepReserve = Math.max(25000, Math.round(Math.max(0, state.cash) * 0.5));
      const cashEqPaid = Math.min(Math.max(0, state.cash - keepReserve), extraEqUsed);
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
        message: `🔑 Neubau mit 5 % Neubau-AfA (§ 7b EStG) in den Eigenbestand übernommen (+${Math.round(p.livingSqm * p.targetRentPerSqm).toLocaleString('de-DE')} €/Mon. Kaltmiete · Cash-Einsatz ${cashEqPaid.toLocaleString('de-DE')} € · KfW-Finanzierung ${rolledToDebt.toLocaleString('de-DE')} €)!`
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
  const isLc = Boolean(state.lifecycle?.enabled);
  const noBigCo = isLc && !state.lifecycle.hasBigCompany;
  let baseTeamAp = 2;
  if (noBigCo) {
    baseTeamAp = state.lifecycle.retired ? 2 : 3;
    if (state.lifecycle.burnoutMonthsLeft > 0) baseTeamAp = 1;
    else if (state.lifecycle.parents.livingWithParents && state.lifecycle.parents.trust < 35) baseTeamAp = 2;
    else if (
      !state.lifecycle.retired &&
      (state.lifecycle.energy ?? 75) >= 70 &&
      (state.lifecycle.school?.clubId || state.lifecycle.school?.studyPlanActive || (state.privateLife?.happiness ?? 70) >= 80)
    ) {
      baseTeamAp = 4; // Maximal 4 AP als motivierter Jugendlicher
    }
  } else if (state.job.employed) {
    baseTeamAp = state.job.hoursPct <= 60 ? 2 : 1;
  } else {
    if (teamCount >= 8 || executiveCount >= 2) baseTeamAp = 4;
    else if (teamCount >= 4 || executiveCount >= 1) baseTeamAp = 3;
  }
  if (!noBigCo && !state.job.employed && state.privateLife.happiness >= 92 && teamCount >= 2 && baseTeamAp < 4) {
    baseTeamAp += 1;
  }
  const rdApBonus = noBigCo ? 0 : (state.operations.apRdLevel || 0) + (state.productLevel >= 18 ? 1 : 0);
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

  const hwTier = getHardwareTier(state);
  const swTier = getSoftwareTier(state);
  const softwareLicenseCost = swTier.monthlyCost || 0;
  const maxCapacity = Math.round((state.baseCapacity + upgradeCapAdd + (hwTier.capBonus || 0)) * Math.pow(2, state.infraLevel));
  const supportCapacity = Math.round(100 + rolePower.support * 155 + (swTier.supportBonus || 0));

  // Kostensenkungs-Entwicklungen (F&E) & Soft-/Hardware-Effizienz wirken direkt auf Stück- & Fixkosten!
  const overheadCutPct = clampReduction(
    (state.operations.leanOverheadLevel || 0) * 0.14 + (state.operations.extraOverheadCut || 0) + (swTier.efficiencyPct || 0),
    0.65
  );
  const varCostCutPct = clampReduction(
    (state.operations.unitEfficiencyLevel || 0) * 0.12 + (state.operations.extraVarCostCut || 0) + (hwTier.efficiencyPct || 0),
    0.62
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

  const companyTaxCountry = state.bitlife?.emigration?.companyTaxCountry || 'de';
  const taxCountryProf = getCountryProfile(companyTaxCountry);
  const kstRate = companyTaxCountry === 'de' ? 0.15825 : taxCountryProf.corpTaxRate;
  const hasGewStExemption = companyTaxCountry !== 'de' || state.legalForm === 'vvgmbh' || state.legalForm === 'holding' || state.legalForm === 'ggmbh';
  const gewstRate = hasGewStExemption ? 0 : 0.035 * (hq.gewerbesteuerHebesatz / 100);
  const formTaxMult = state.legalForm === 'ggmbh' ? 0.25 : state.legalForm === 'einzel' ? 1.08 : state.legalForm === 'se' || state.legalForm === 'eg' ? 0.90 : state.legalForm === 'gmbh_co_kg' ? 0.92 : 1.0;
  const effectiveTaxRate = +((kstRate + gewstRate) * formTaxMult * (1 - taxAdvisor.taxSavingPct)).toFixed(4);

  const operatingExpenses =
    fixedOverhead +
    variableCosts +
    totalPersonnelCost +
    softwareLicenseCost +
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
  const satisfactionInfo = getCustomerSatisfactionStatus(state, supportCapacity);
  const satChurnDelta = satisfactionInfo.sat < 50 ? ((50 - satisfactionInfo.sat) / 50) * 0.075 : satisfactionInfo.sat >= 85 ? -0.018 : 0;

  const churnRate = clamp(
    baseChurnByLvl + priceChurn + supportOverload + satChurnDelta - supportHelp - ecoDesignHelp - retentionMarketingHelp - state.churnBonus,
    0.012,
    0.38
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
  const ysMetrics = isLc ? computeYouthStartupMetrics(state.lifecycle.youthStartup) : { monthlyRevenue: 0, monthlyCost: 0, monthlyProfit: 0, valuation: 0 };
  const valuation = noBigCo
    ? ysMetrics.valuation
    : Math.round(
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
  const founderStakeValue = noBigCo ? ysMetrics.valuation : Math.round(netExitPool * (state.capTable.founderPct / 100));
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
    ysMetrics,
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
    hwTier,
    swTier,
    softwareLicenseCost,
    satisfactionInfo,
    customerSatisfaction: satisfactionInfo.sat,
    scalingPricing: getScalingPricing(state),
    companyTaxCountry,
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
  const lc = state.lifecycle;
  const ageYears = lc?.enabled ? getAgeYears(lc.ageMonths) : 28;
  if (lc?.enabled && ageYears < 18 && home.id !== 'parents-home') {
    return { ok: false, message: 'Unter 18 wohnst du noch bei deinen Eltern — ab dem 18. Geburtstag kannst du ausziehen!' };
  }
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
    if (lc?.enabled) {
      lc.parents.livingWithParents = false;
      addBiographyEntry(state, '🏡', `Eigenheim gekauft: ${home.name}`, `Du hast dir dein eigenes Zuhause (${home.name}) geleistet!`);
    }
    syncWealthMirror(state);
    return { ok: true, confetti: true, message: `🏡 Eigenheim „${home.name}“ privat erworben!` };
  }
  if (state.privateLife.homeOwned) {
    state.privateLife.savings += currentHomeEquity;
    state.privateLife.homeOwned = false;
    state.privateLife.homeMarketValue = 0;
    state.privateLife.homeMortgage = 0;
  }
  const wasParents = state.privateLife.homeId === 'parents-home';
  state.privateLife.homeId = home.id;
  if (lc?.enabled) {
    lc.parents.livingWithParents = home.id === 'parents-home';
    if (wasParents && home.id !== 'parents-home') {
      addBiographyEntry(state, '🔑', 'Ausgezogen aus dem Elternhaus!', `Erste eigene vier Wände: ${home.name}.`);
    }
  }
  syncWealthMirror(state);
  return { ok: true, message: `🔑 Umgezogen in: ${home.name}!` };
}

export function selectPrivateCar(state, carId) {
  const car = PRIVATE_CARS.find((c) => c.id === carId);
  if (!car) return { ok: false };
  if (state.privateLife.carId === car.id) return { ok: false, message: 'Bereits dein aktuelles Fahrzeug.' };
  const lc = state.lifecycle;
  if (lc?.enabled && car.id !== 'bike') {
    const ageYears = getAgeYears(lc.ageMonths);
    if (ageYears < 18) return { ok: false, message: 'Eigenes Auto erst ab 18 Jahren möglich!' };
    if (!lc.hasDriversLicense) return { ok: false, message: 'Du brauchst zuerst einen Führerschein (im Bereich Leben & Gesundheit ab 17/18)!' };
  }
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
  const lc = state.lifecycle;
  const ageYears = lc?.enabled ? getAgeYears(lc.ageMonths) : 28;
  if (actionType === 'quality-time') {
    const cost = lc?.enabled && ageYears < 18 ? 25 : life.relationshipStage >= 2 ? 350 : 120;
    if (life.savings < cost) return { ok: false, message: `${cost} € benötigt.` };
    life.savings -= cost;
    life.relationshipHarmony = clamp(life.relationshipHarmony + 18, 0, 100);
    life.happiness = clamp(life.happiness + 14, 0, 100);
    syncWealthMirror(state);
    return { ok: true, message: '🌹 Gemeinsame Auszeit genossen!' };
  }
  if (actionType === 'next-stage') {
    if (life.relationshipStage >= 4) return { ok: false };
    if (lc?.enabled && ageYears < 18 && life.relationshipStage >= 2) {
      return { ok: false, message: 'Zusammenziehen und Hochzeit sind erst ab 18 Jahren möglich!' };
    }
    const home = PRIVATE_HOMES.find((h) => h.id === life.homeId) || PRIVATE_HOMES[0];
    if (life.relationshipStage === 2 && (home.id === 'wg' || home.id === 'parents-home' || home.id === 'student-dorm')) {
      return { ok: false, message: 'Eigene Wohnung für gemeinsamen Haushalt nötig!' };
    }
    if (life.relationshipStage === 3) {
      if (life.savings < 4500) return { ok: false, message: '4.500 € für Hochzeit benötigt.' };
      life.savings -= 4500;
    }
    life.relationshipStage += 1;
    life.happiness = clamp(life.happiness + 16, 0, 100);
    if (lc?.enabled && life.relationshipStage === 4) {
      addBiographyEntry(state, '💍', `Hochzeit mit ${life.partnerName}!`, 'Ihr habt geheiratet und profitiert ab sofort vom Ehegattensplitting.');
    }
    syncWealthMirror(state);
    return { ok: true, confetti: true, message: `${RELATIONSHIP_STAGES[life.relationshipStage].emoji} ${RELATIONSHIP_STAGES[life.relationshipStage].label}!` };
  }
  if (actionType === 'have-child') {
    if (lc?.enabled && ageYears < 20) return { ok: false, message: 'Familiengründung erst ab 20 Jahren möglich.' };
    if (life.relationshipStage < 2) return { ok: false, message: 'Feste Partnerschaft nötig.' };
    const home = PRIVATE_HOMES.find((h) => h.id === life.homeId) || PRIVATE_HOMES[0];
    if (2 + life.children + 1 > home.maxFamilySize) return { ok: false, message: 'Größeres Zuhause nötig!' };
    life.children += 1;
    life.happiness = clamp(life.happiness + 24, 0, 100);
    let msg = '👶 Herzlichen Glückwunsch zum Familienzuwachs!';
    if (lc?.enabled) {
      const child = createChildProfile(state, () => nextRandom(state));
      lc.childrenProfiles.push(child);
      addBiographyEntry(state, '👶', `${child.name} wurde geboren!`, `Willkommen auf der Welt, ${child.name}! Dein Kind wächst nun Monat für Monat mit dir mit.`);
      msg = `👶 Herzlichen Glückwunsch! ${child.name} ist da!`;
    }
    return { ok: true, confetti: true, message: msg };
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
  return { ok: true, confetti: true, message: `🤖 Nora auf Stufe ${state.assistant.level} ausgebaut!` };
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
      const msg = `🤖 Nora hat Off-Market-Eigentümer kontaktiert: Neue Exposés mit -6 % Vorzugspreis im Ankaufs-Leitstand!`;
      state.assistant.recentActions.unshift(msg);
      return { ok: true, confetti: true, message: msg };
    }
    const custGain = 3 + lvl * 2;
    const funnelGain = 6 + lvl * 4;
    const m = computeMetrics(state);
    state.customers = Math.min(m.maxCapacity, state.customers + custGain);
    state.demandFunnel += funnelGain;
    const msg = `🤖 Nora hat Kontakte akquiriert: +${custGain} Kunden & +${funnelGain} Interessenten (0 AP)!`;
    state.assistant.recentActions.unshift(msg);
    checkMilestonesAndRaces(state);
    return { ok: true, confetti: true, message: msg };
  }
  if (taskType === 'headhunt-star') {
    const star = generateSingleApplicant(state, 'dev', 16 + lvl * 4);
    state.applicantPool.unshift(star);
    const msg = `🤖 Nora hat Top-Fachkraft ${star.name} (Skill ${star.skill}) gewonnen!`;
    state.assistant.recentActions.unshift(msg);
    return { ok: true, message: msg };
  }
  if (taskType === 'team-pulse') {
    state.employees.forEach((e) => {
      e.morale = clamp(e.morale + 10 + lvl * 2, 0, 100);
      e.stress = clamp(e.stress - (10 + lvl * 2), 0, 100);
    });
    state.privateLife.happiness = clamp(state.privateLife.happiness + 6, 0, 100);
    const msg = `🤖 Nora hat das Team entlastet (+Laune & -Stress)!`;
    state.assistant.recentActions.unshift(msg);
    return { ok: true, message: msg };
  }
  if (taskType === 'tax-audit-prep') {
    const saving = 600 + lvl * 450;
    state.cash += saving;
    state.knowledge += 1;
    const msg = `🤖 Nora hat Nebenkosten & Vorsteuer geprüft: +${saving.toLocaleString('de-DE')} € erstattet!`;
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
  state.applicantPool.splice(idx, 1); // v18.0: Keine unbegrenzten Katalog-Einstellungen — neue Initiativbewerbungen kommen monatlich (oder Zeitarbeit)!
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
    if (state.productLevel >= SCALING_CAPS.productLevel) {
      return { ok: false, message: `Maximale Produkt-Stufe (${SCALING_CAPS.productLevel}/${SCALING_CAPS.productLevel}) erreicht! Skaliere weiter über M&A & Weltkarte.` };
    }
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
    state.productLevel = Math.min(SCALING_CAPS.productLevel, state.productLevel + lvlGain);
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
    const sp = getScalingPricing(state);
    if (actionId === 'infra-small') {
      if (sp.infraSmallCount >= sp.infraSmallMax) return { ok: false, message: `Max. Kapazitäts-Ausbau (${sp.infraSmallMax}/${sp.infraSmallMax}) erreicht!` };
      if (state.cash < sp.infraSmallCost) return { ok: false, message: `${sp.infraSmallCost.toLocaleString('de-DE')} € benötigt.` };
      state.cash -= sp.infraSmallCost; state.actionsLeft -= 1; state.baseCapacity += 300; state.infraSmallCount = (state.infraSmallCount || 0) + 1; state.hardwareAssetValue += sp.infraSmallCost;
      return { ok: true, message: `🖧 Kapazitäts-Ausbau ${state.infraSmallCount}/${sp.infraSmallMax} (+300 Kapazität)!` };
    }
    if (actionId === 'infra-big') {
      if (sp.infraBigCount >= sp.infraBigMax) return { ok: false, message: `Max. Groß-Infrastruktur (${sp.infraBigMax}/${sp.infraBigMax}) erreicht!` };
      if (state.cash < sp.infraBigCost) return { ok: false, message: `${sp.infraBigCost.toLocaleString('de-DE')} € benötigt.` };
      state.cash -= sp.infraBigCost; state.actionsLeft -= 1; state.infraLevel += 1; state.hardwareAssetValue += sp.infraBigCost;
      return { ok: true, confetti: true, message: `🏗️ Groß-Infrastruktur ${state.infraLevel}/${sp.infraBigMax} ausgebaut!` };
    }
    if (actionId === 'new-market') {
      if (sp.marketsCount >= sp.marketsMax) return { ok: false, message: `Max. Regionen (${sp.marketsMax}/${sp.marketsMax}) erreicht! Skaliere weiter über M&A & Weltkarte.` };
      if (state.cash < sp.newMarketCost) return { ok: false, message: `${sp.newMarketCost.toLocaleString('de-DE')} € benötigt.` };
      state.cash -= sp.newMarketCost; state.actionsLeft -= 1; state.markets += 1; state.demandFunnel += 48;
      return { ok: true, confetti: true, message: `🌐 Region #${state.markets}/${sp.marketsMax} erschlossen!` };
    }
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

// ==================== ULTIMATIVER LEBENS- & STARTUP-WEG (14 -> 85+ JAHRE) ====================
function applyCareerPerksToState(state, career) {
  if (!career || !state.lifecycle) return;
  const lc = state.lifecycle;
  if (!lc.careerPerkCodes.includes(career.perkCode)) {
    lc.careerPerkCodes.push(career.perkCode);
  }
  if (career.perkCode === 'craft_reno_discount') {
    state.operations.extraRenoDiscount = Math.max(state.operations.extraRenoDiscount || 0, 0.15);
  } else if (career.perkCode === 'tech_dev_boost') {
    state.devCostMod = Math.min(state.devCostMod, 0.85);
    state.productLevel = Math.max(state.productLevel, 3);
  } else if (career.perkCode === 'health_impact_boost') {
    state.extraImpact = +(state.extraImpact + 0.25).toFixed(2);
  } else if (career.perkCode === 'med_trust_boost') {
    state.demandBonus = +(state.demandBonus * 1.2).toFixed(2);
  } else if (career.perkCode === 'creative_hype_boost') {
    state.hype = clamp(state.hype + 20, 0, 100);
  } else if (career.perkCode === 'tax_master_boost') {
    state.operations.extraOverheadCut = Math.max(state.operations.extraOverheadCut || 0, 0.15);
  } else if (career.perkCode === 'food_margin_boost') {
    state.operations.extraVarCostCut = Math.max(state.operations.extraVarCostCut || 0, 0.15);
  } else if (career.perkCode === 'climate_esg_boost') {
    state.extraImpact = +(state.extraImpact + 0.3).toFixed(2);
  } else if (career.perkCode === 'creator_reach_boost') {
    state.hype = clamp(state.hype + 30, 0, 100);
  }
}

export function performSchoolStudy(state, subjectId = 'weakest') {
  ensureV6State(state);
  const lc = state.lifecycle;
  if (!lc.enabled || !lc.school.inSchool) return { ok: false, message: 'Du bist aktuell nicht in der Schule.' };
  if (state.actionsLeft < 1) return { ok: false, message: 'Keine Aktionspunkte mehr in diesem Monat.' };

  let targetId = subjectId;
  if (targetId === 'weakest') {
    targetId = [...SCHOOL_SUBJECTS].sort((a, b) => (lc.school.grades[b.id] || 3) - (lc.school.grades[a.id] || 3))[0].id;
  }
  const subj = SCHOOL_SUBJECTS.find((s) => s.id === targetId) || SCHOOL_SUBJECTS[0];
  const diff = getDifficultyConfig(lc.difficulty);
  const improve = lc.difficulty === 'relaxed' ? 0.35 : lc.difficulty === 'hardcore' ? 0.22 : 0.28;
  lc.school.grades[subj.id] = +clamp((lc.school.grades[subj.id] || 3.0) - improve, 1.0, 6.0).toFixed(2);
  lc.school.studiedThisMonth = true;
  bumpInterest(lc, subj.interest, 4);
  state.knowledge += 1;
  lc.energy = clamp(lc.energy - Math.round(9 * diff.stressMult), 0, 100);
  state.actionsLeft -= 1;
  return {
    ok: true,
    message: `📚 In ${subj.name} intensiv gelernt — Note jetzt ${lc.school.grades[subj.id].toFixed(1)} (Schnitt ${computeGpa(lc.school.grades).toFixed(2)})!`
  };
}

export function performSchoolExtraTask(state, taskType = 'presentation') {
  ensureV6State(state);
  const lc = state.lifecycle;
  if (!lc.enabled || !lc.school.inSchool) return { ok: false, message: 'Nur während der Schulzeit verfügbar.' };
  const isFreeAp = taskType === 'homework-sprint';
  if (!isFreeAp && state.actionsLeft < 1) return { ok: false, message: 'Keine Aktionspunkte mehr frei.' };
  lc.school.extraTasksCount = lc.school.extraTasksCount || (lc.school.extraTaskDoneThisMonth ? 1 : 0);

  if (isFreeAp) {
    if (lc.school.homeworkSprintDoneThisMonth) return { ok: false, message: 'Hausaufgaben-Turbo diesen Monat schon genutzt.' };
    lc.school.homeworkSprintDoneThisMonth = true;
    lc.energy = clamp(lc.energy - 8, 5, 100);
    const subj = [...SCHOOL_SUBJECTS].sort((a, b) => (lc.school.grades[b.id] || 3) - (lc.school.grades[a.id] || 3))[0];
    lc.school.grades[subj.id] = +clamp(lc.school.grades[subj.id] - 0.22, 1.0, 6.0).toFixed(2);
    lc.school.studiedThisMonth = true;
    return { ok: true, message: `⚡ Hausaufgaben-Turbo (0 AP): ${subj.name} verbessert auf ${lc.school.grades[subj.id].toFixed(1)}!` };
  }

  if (lc.school.extraTasksCount >= 2) return { ok: false, message: 'Du hast diesen Monat bereits 2 Schul-Aufgaben übernommen.' };

  if (taskType === 'tutoring') {
    if (state.privateLife.savings < 35) return { ok: false, message: 'Du brauchst 35 € Taschengeld für die Nachhilfe-Stunde.' };
    state.privateLife.savings -= 35;
    state.actionsLeft -= 1;
    lc.school.extraTasksCount += 1;
    lc.school.extraTaskDoneThisMonth = lc.school.extraTasksCount >= 2;
    lc.school.studiedThisMonth = true;
    const subj = [...SCHOOL_SUBJECTS].sort((a, b) => (lc.school.grades[b.id] || 3) - (lc.school.grades[a.id] || 3))[0];
    lc.school.grades[subj.id] = +clamp(lc.school.grades[subj.id] - 0.45, 1.0, 6.0).toFixed(2);
    state.knowledge += 1;
    syncWealthMirror(state);
    return { ok: true, message: `👩‍🏫 Nachhilfe in ${subj.name} (-35 €): Starker Sprung auf Note ${lc.school.grades[subj.id].toFixed(1)} (+1 Wissen)!` };
  }

  if (taskType === 'exam-prep') {
    state.actionsLeft -= 1;
    lc.school.extraTasksCount += 1;
    lc.school.extraTaskDoneThisMonth = lc.school.extraTasksCount >= 2;
    lc.school.studiedThisMonth = true;
    lc.school.studyPlanActive = true;
    for (const s of SCHOOL_SUBJECTS) {
      lc.school.grades[s.id] = +clamp(lc.school.grades[s.id] - 0.18, 1.0, 6.0).toFixed(2);
    }
    state.knowledge += 1;
    lc.energy = clamp(lc.energy - 6, 5, 100);
    return { ok: true, message: `📝 Probe-Klausur & Lernplan: Alle Fächer um -0,18 verbessert (Schnitt ${computeGpa(lc.school.grades).toFixed(2)}) & 4. AP freigeschaltet (bei Energie ≥ 70 %)!` };
  }

  lc.school.extraTasksCount += 1;
  lc.school.extraTaskDoneThisMonth = lc.school.extraTasksCount >= 2;
  state.actionsLeft -= 1;

  if (taskType === 'presentation') {
    const subj = [...SCHOOL_SUBJECTS].sort((a, b) => (lc.school.grades[b.id] || 3) - (lc.school.grades[a.id] || 3))[0];
    lc.school.grades[subj.id] = +clamp(lc.school.grades[subj.id] - 0.32, 1.0, 6.0).toFixed(2);
    lc.parents.trust = clamp(lc.parents.trust + 4, 0, 100);
    bumpInterest(lc, 'law_science', 4);
    state.knowledge += 1;
    return { ok: true, message: `🎤 Starkes Referat in ${subj.name}! Note verbessert auf ${lc.school.grades[subj.id].toFixed(1)} (+4 Eltern-Vertrauen).` };
  }

  if (taskType === 'study-group') {
    for (const s of SCHOOL_SUBJECTS) {
      lc.school.grades[s.id] = +clamp(lc.school.grades[s.id] - 0.12, 1.0, 6.0).toFixed(2);
    }
    state.privateLife.happiness = clamp(state.privateLife.happiness + 7, 0, 100);
    lc.energy = clamp(lc.energy + 4, 0, 100);
    return { ok: true, message: `👥 Lerngruppe mit Mitschüler:innen: Alle Fächer leicht verbessert & +7 Glück!` };
  }

  if (taskType === 'competition') {
    if (lc.school.competitionDoneYear === lc.school.gradeClass) {
      state.actionsLeft += 1;
      lc.school.extraTaskDoneThisMonth = false;
      return { ok: false, message: 'Du hast in diesem Schuljahr bereits an einem Wettbewerb teilgenommen.' };
    }
    lc.school.competitionDoneYear = lc.school.gradeClass;
    const gpa = computeGpa(lc.school.grades);
    const won = gpa <= 2.7 || nextRandom(state) < 0.58;
    if (won) {
      const prize = gpa <= 2.0 ? 850 : 450;
      state.privateLife.savings += prize;
      lc.parents.trust = clamp(lc.parents.trust + 10, 0, 100);
      if (gpa <= 2.1 && lc.school.scholarshipMonthly < 150) {
        lc.school.scholarshipMonthly = 150;
      }
      if (lc.youthStartup && !lc.youthStartup.scaledToBig && !lc.youthStartup.soldFor) {
        lc.youthStartup.hype = clamp(lc.youthStartup.hype + 18, 0, 100);
        lc.youthStartup.customers += 5;
      }
      bumpInterest(lc, 'tech', 6);
      bumpInterest(lc, 'business', 6);
      addBiographyEntry(state, '🏆', 'Jugend-forscht & Gründer-Preis gewonnen!', `Mit deinem Projekt hast du ${prize} € Preisgeld gewonnen${lc.school.scholarshipMonthly > 0 ? ' und ein Schüler-Stipendium erhalten' : ''}!`);
      syncWealthMirror(state);
      return { ok: true, confetti: true, message: `🏆 Preis bei Jugend forscht / Gründer-Wettbewerb gewonnen! +${prize} € aufs Privatkonto!` };
    }
    state.knowledge += 2;
    return { ok: true, message: '🧪 Knapp am Treppchen vorbei, aber wertvolles Feedback & +2 Wissen gesammelt!' };
  }

  return { ok: false };
}

export function joinSchoolClub(state, clubId) {
  ensureV6State(state);
  const lc = state.lifecycle;
  if (!lc.enabled || !lc.school.inSchool) return { ok: false, message: 'Nur während der Schulzeit möglich.' };
  const club = SCHOOL_CLUBS.find((c) => c.id === clubId);
  if (!club) return { ok: false };
  lc.school.clubId = club.id;
  bumpInterest(lc, club.interest, 6);
  state.privateLife.happiness = clamp(state.privateLife.happiness + 4, 0, 100);
  return { ok: true, message: `${club.emoji} Aktiv in „${club.name}“ — stärkt jeden Monat dein Fach & deine Vorliebe!` };
}

export function chooseSchoolGraduation(state, decision = 'continue') {
  ensureV6State(state);
  const lc = state.lifecycle;
  if (!lc.enabled || !lc.school.inSchool) return { ok: false, message: 'Du bist bereits fertig mit der Schule.' };
  const gpa = computeGpa(lc.school.grades);
  const cls = lc.school.gradeClass;

  let earnedDegree = lc.school.highestDegree;
  if (cls >= 13 && gpa <= 4.0) earnedDegree = 'abitur';
  else if (cls >= 12 && gpa <= 4.0) earnedDegree = 'fachabi';
  else if (cls >= 10 && gpa <= 4.0) earnedDegree = 'realschule';
  else if (cls >= 9 && gpa <= 4.0) earnedDegree = 'hauptschule';

  if (decision === 'graduate') {
    if (earnedDegree === 'none') return { ok: false, message: 'Mindestens 9. Klasse abschließen für den Hauptschulabschluss!' };
    lc.school.highestDegree = earnedDegree;
    lc.school.finalGpa = gpa;
    lc.school.inSchool = false;
    lc.phase = 'education';
    const degObj = getDegreeObj(earnedDegree);
    addBiographyEntry(state, '🎓', `Schulabschluss: ${degObj.label}`, `Abgeschlossen mit Notendurchschnitt ${gpa.toFixed(2)}. Jetzt stehen Ausbildung, Studium oder Gründung offen!`);
    pushNews(state, 'Schulabschluss geschafft 🎓', `Herzlichen Glückwunsch zum ${degObj.label} (Schnitt ${gpa.toFixed(2)})! Wähle jetzt deinen nächsten Lebensschritt.`);
    return { ok: true, confetti: true, message: `🎓 ${degObj.label} mit Schnitt ${gpa.toFixed(2)} bestanden!` };
  }

  // Weiter zur naechsten Stufe
  if (cls >= 13) return chooseSchoolGraduation(state, 'graduate');
  if (cls === 10 && gpa > 3.6 && lc.difficulty === 'hardcore') {
    return { ok: false, message: 'Im Hardcore-Modus brauchst du mind. Schnitt 3,6 für die Oberstufe — mach erst den Abschluss oder lerne nach!' };
  }
  lc.school.highestDegree = earnedDegree;
  lc.school.gradeClass += 1;
  lc.school.monthInSchoolYear = 1;
  return { ok: true, message: `📚 Versetzt in die ${lc.school.gradeClass}. Klasse — auf zum nächsthöheren Abschluss!` };
}

export function interactWithParents(state, actionType) {
  ensureV6State(state);
  const lc = state.lifecycle;
  if (!lc.enabled) return { ok: false };

  if (actionType === 'help-home') {
    if (lc.parents.helpedThisMonth) return { ok: false, message: 'Du hast diesen Monat schon kräftig im Haushalt geholfen.' };
    if (state.actionsLeft < 1) return { ok: false, message: 'Kein Aktionspunkt frei.' };
    state.actionsLeft -= 1;
    lc.parents.helpedThisMonth = true;
    lc.parents.trust = clamp(lc.parents.trust + 9, 0, 100);
    if (lc.parents.trust >= 80 && lc.parents.allowance < 110) {
      lc.parents.allowance += 10;
    }
    state.privateLife.happiness = clamp(state.privateLife.happiness + 4, 0, 100);
    return { ok: true, message: `🏡 Zu Hause angepackt! Eltern-Vertrauen ${lc.parents.trust}% (Taschengeld: ${lc.parents.allowance} €/Mon.).` };
  }

  if (actionType === 'ask-startup-consent') {
    if (lc.parents.startupConsent) return { ok: false, message: 'Deine Eltern haben dem Jugend-Startup bereits zugestimmt!' };
    const gpa = computeGpa(lc.school.grades);
    const minTrust = lc.difficulty === 'relaxed' ? 50 : lc.difficulty === 'hardcore' ? 75 : 65;
    const maxGpa = lc.difficulty === 'relaxed' ? 3.8 : lc.difficulty === 'hardcore' ? 2.7 : 3.2;
    if (lc.parents.trust < minTrust) {
      return { ok: false, message: `Eltern-Vertrauen noch zu niedrig (${lc.parents.trust}% / ${minTrust}% benötigt). Hilf im Haushalt oder verbessere Noten!` };
    }
    if (lc.school.inSchool && gpa > maxGpa) {
      return { ok: false, message: `Deine Eltern wünschen erst mindestens Schnitt ${maxGpa.toFixed(1)} (aktuell ${gpa.toFixed(2)}), bevor sie unterschreiben!` };
    }
    lc.parents.startupConsent = true;
    lc.parents.secretStartupRisk = false;
    addBiographyEntry(state, '✍️', 'Eltern geben Grünes Licht (§ 112 BGB)!', 'Deine Eltern glauben an deine Idee und erlauben dir offiziell dein eigenes Jugend-Startup.');
    return { ok: true, confetti: true, message: '✍️ Deine Eltern unterschreiben die Einwilligung — du darfst offiziell dein Jugend-Startup gründen!' };
  }

  if (actionType === 'ask-loan') {
    if (lc.parents.loanTaken > 0) return { ok: false, message: 'Du hast die elterliche Starthilfe bereits genutzt.' };
    if (lc.parents.trust < 75) return { ok: false, message: 'Mindestens 75 % Eltern-Vertrauen für das zinslose 500-€-Startdarlehen nötig.' };
    lc.parents.loanTaken = 500;
    state.privateLife.savings += 500;
    syncWealthMirror(state);
    return { ok: true, message: '🤝 Deine Eltern leihen dir 500 € zinsloses Startkapital fürs Sparen & Gründen!' };
  }

  return { ok: false };
}

export function selectYouthSideJob(state, jobId) {
  ensureV6State(state);
  const lc = state.lifecycle;
  if (!lc.enabled) return { ok: false };
  if (!jobId) {
    lc.sideJob.activeJobId = null;
    return { ok: true, message: '👋 Nebenjob beendet — mehr Zeit & Energie für Schule, Studium oder Startup!' };
  }
  const job = YOUTH_SIDE_JOBS.find((j) => j.id === jobId);
  if (!job) return { ok: false };
  const ageYears = getAgeYears(lc.ageMonths);
  if (ageYears < job.minAge) return { ok: false, message: `Jugendarbeitsschutz: Erst ab ${job.minAge} Jahren erlaubt!` };
  if (job.minGpaMax && lc.school.inSchool && computeGpa(lc.school.grades) > job.minGpaMax) {
    return { ok: false, message: `Mindestens Notenschnitt ${job.minGpaMax.toFixed(1)} erforderlich!` };
  }
  lc.sideJob.activeJobId = job.id;
  bumpInterest(lc, job.interest, 4);
  return { ok: true, message: `${job.emoji} Nebenjob gestartet: ${job.name} (+${Math.round(job.monthlyPay * getDifficultyConfig(lc.difficulty).payMult)} €/Mon.)!` };
}

export function doHolidayJob(state) {
  ensureV6State(state);
  const lc = state.lifecycle;
  if (!lc.enabled) return { ok: false };
  const ageYears = getAgeYears(lc.ageMonths);
  if (ageYears < 15) return { ok: false, message: 'Ferienjobs in Betrieben sind erst ab 15 Jahren erlaubt.' };
  const mInYear = ((state.month - 1) % 12) + 1;
  // Monat 11/12 = Jul/Aug (Sommerferien), Monat 2 = Okt (Herbstferien)
  if (![2, 11, 12].includes(mInYear)) {
    return { ok: false, message: 'Ferienjobs sind nur in den Sommerferien (Jul/Aug) oder Herbstferien (Okt) verfügbar!' };
  }
  const currentYear = Math.floor((state.month - 1) / 12) + 1;
  if (lc.sideJob.holidayJobDoneYear === currentYear) {
    return { ok: false, message: 'Du hast in diesem Jahr bereits einen Ferienjob absolviert.' };
  }
  if (state.actionsLeft < 1) return { ok: false, message: 'Mindestens 1 Aktionspunkt benötigt.' };
  state.actionsLeft -= 1;
  lc.sideJob.holidayJobDoneYear = currentYear;
  const pay = Math.round((980 + Math.floor(nextRandom(state) * 380)) * getDifficultyConfig(lc.difficulty).payMult);
  state.privateLife.savings += pay;
  lc.sideJob.totalEarned += pay;
  lc.energy = clamp(lc.energy - 16, 0, 100);
  syncWealthMirror(state);
  return { ok: true, confetti: true, message: `🏭 Ferienjob durchgezogen! +${pay.toLocaleString('de-DE')} € direkt aufs Privatkonto!` };
}

export function foundYouthStartup(state, templateId, customName = '', secret = false) {
  ensureV6State(state);
  const lc = state.lifecycle;
  if (!lc.enabled) return { ok: false };
  if (lc.youthStartup && !lc.youthStartup.scaledToBig && !lc.youthStartup.soldFor) {
    return { ok: false, message: 'Dein Jugend-Startup läuft bereits!' };
  }
  const tpl = YOUTH_STARTUPS.find((t) => t.id === templateId);
  if (!tpl) return { ok: false };
  const ageYears = getAgeYears(lc.ageMonths);
  if (ageYears < 18 && !lc.parents.startupConsent && !secret) {
    return { ok: false, message: 'Unter 18 brauchst du erst das Einverständnis deiner Eltern (oder riskierst einen heimlichen Start)!' };
  }
  if (state.privateLife.savings < tpl.setupCost) {
    return { ok: false, message: `Du brauchst ${tpl.setupCost} € Startkapital aus deinen Ersparnissen / Nebenjobs!` };
  }
  state.privateLife.savings -= tpl.setupCost;
  if (ageYears < 18 && secret && !lc.parents.startupConsent) {
    lc.parents.secretStartupRisk = true;
  }
  const cname = String(customName || tpl.defaultCompany).trim() || tpl.defaultCompany;
  lc.youthStartup = {
    id: tpl.id,
    name: tpl.name,
    companyName: cname,
    emoji: tpl.emoji,
    level: 1,
    customers: 4,
    hype: 15,
    helpers: 0,
    monthsActive: 0,
    scaledToBig: false,
    soldFor: 0
  };
  bumpInterest(lc, tpl.interest, 10);
  bumpInterest(lc, 'business', 8);
  addBiographyEntry(state, tpl.emoji, `Erstes Jugend-Startup: ${cname}`, `Mit ${ageYears} Jahren hast du „${cname}“ (${tpl.name}) für ${tpl.setupCost} € Eigenkapital gestartet!`);
  syncWealthMirror(state);
  return { ok: true, confetti: true, message: `${tpl.emoji} Jugend-Startup „${cname}“ gegründet! Jetzt Kunden & Produkt ausbauen!` };
}

export function runYouthStartupAction(state, actionType) {
  ensureV6State(state);
  const lc = state.lifecycle;
  const ys = lc?.youthStartup;
  if (!lc?.enabled || !ys || ys.scaledToBig || ys.soldFor) return { ok: false, message: 'Kein aktives Jugend-Startup vorhanden.' };
  if (state.actionsLeft < 1) return { ok: false, message: 'Keine Aktionspunkte mehr in diesem Monat.' };

  if (actionType === 'improve') {
    const cost = 120 + ys.level * 90;
    if (state.privateLife.savings < cost) return { ok: false, message: `${cost} € Privat-Erspartes benötigt.` };
    state.privateLife.savings -= cost;
    state.actionsLeft -= 1;
    ys.level += 1;
    ys.customers += 2;
    state.knowledge += 1;
    lc.energy = clamp(lc.energy - 8, 0, 100);
    bumpInterest(lc, 'business', 3);
    syncWealthMirror(state);
    return { ok: true, message: `🛠️ „${ys.companyName}“ auf Stufe ${ys.level} verbessert (+2 neue Kunden)!` };
  }

  if (actionType === 'promote') {
    const cost = 60;
    if (state.privateLife.savings < cost) return { ok: false, message: `${cost} € für Flyer/Clips benötigt.` };
    state.privateLife.savings -= cost;
    state.actionsLeft -= 1;
    const gain = 3 + Math.floor(ys.level * 0.9) + (ys.helpers || 0) * 2;
    ys.customers += gain;
    ys.hype = clamp(ys.hype + 16, 0, 100);
    lc.energy = clamp(lc.energy - 7, 0, 100);
    bumpInterest(lc, 'creative', 3);
    syncWealthMirror(state);
    return { ok: true, message: `📣 Werbung in Schule & Kiez zündet: +${gain} neue Kunden!` };
  }

  if (actionType === 'hire-friend') {
    if (ys.helpers >= 3) return { ok: false, message: 'Maximal 3 Schulfreund:innen im Jugend-Mini-Team!' };
    state.actionsLeft -= 1;
    ys.helpers += 1;
    ys.customers += 3;
    return { ok: true, message: `🤝 Schulfreund:in #${ys.helpers} steigt ein (-95 €/Mon. Taschengeld-Anteil, stärkt Wachstum)!` };
  }

  return { ok: false };
}

export function transitionYouthStartup(state, mode = 'scale-big') {
  ensureV6State(state);
  const lc = state.lifecycle;
  const ys = lc?.youthStartup;
  if (!lc?.enabled || !ys || ys.scaledToBig || ys.soldFor) return { ok: false, message: 'Kein aktives Jugend-Startup.' };
  const ageYears = getAgeYears(lc.ageMonths);
  if (ageYears < 18) return { ok: false, message: 'Offizielle Umwandlung oder Verkauf erst ab dem 18. Geburtstag!' };

  const ym = computeYouthStartupMetrics(ys);
  if (mode === 'sell-exit') {
    ys.soldFor = ym.valuation;
    state.privateLife.savings += ym.valuation;
    addBiographyEntry(state, '💰', `Mini-Exit: ${ys.companyName} verkauft!`, `Du hast dein Jugend-Startup für ${ym.valuation.toLocaleString('de-DE')} € verkauft — perfektes Polster für die Zukunft!`);
    syncWealthMirror(state);
    return { ok: true, confetti: true, message: `💰 „${ys.companyName}“ für +${ym.valuation.toLocaleString('de-DE')} € verkauft!` };
  }

  if (mode === 'scale-big') {
    const tpl = YOUTH_STARTUPS.find((t) => t.id === ys.id) || YOUTH_STARTUPS[0];
    const invest = Math.min(state.privateLife.savings, Math.max(0, Math.round(state.privateLife.savings * 0.5)));
    ys.scaledToBig = true;
    const res = launchBigCompanyFromLifecycle(state, tpl.mapsToBigIdea, ys.companyName, invest, {
      bonusCash: Math.round(ym.valuation * 0.65) + 12000,
      bonusCustomers: Math.max(12, Math.round(ys.customers * 0.8)),
      bonusProdLvl: Math.min(6, Math.max(2, ys.level)),
      bonusHype: Math.min(45, ys.hype + 10)
    });
    return res;
  }

  return { ok: true, message: '⏸️ Dein Jugend-Projekt läuft einfach entspannt nebenbei weiter!' };
}

export function setDreamCareer(state, careerId) {
  ensureV6State(state);
  const lc = state.lifecycle;
  if (!lc?.enabled) return { ok: false };
  const c = MODERN_CAREERS.find((x) => x.id === careerId);
  if (!c) return { ok: false };
  lc.dreamCareerId = c.id;
  return { ok: true, message: `🎯 Neuer Wunschberuf gesetzt: ${c.emoji} ${c.name}!` };
}

export function takeTmsExam(state) {
  ensureV6State(state);
  const lc = state.lifecycle;
  if (!lc?.enabled) return { ok: false };
  if (lc.education.tmsPassed) return { ok: false, message: 'Du hast den TMS-Eignungstest bereits erfolgreich bestanden!' };
  if (getAgeYears(lc.ageMonths) < 17) return { ok: false, message: 'Der TMS-Test ist erst ab 17 Jahren (Oberstufe) möglich.' };
  if (state.privateLife.savings < 180) return { ok: false, message: '180 € Prüfungs- & Vorbereitungsgebühr benötigt.' };
  if (state.actionsLeft < 1) return { ok: false, message: 'Kein Aktionspunkt frei.' };
  state.privateLife.savings -= 180;
  state.actionsLeft -= 1;
  lc.education.tmsPassed = true;
  addBiographyEntry(state, '🧪', 'TMS-Eignungstest mit Bravour bestanden!', 'Dein effektiver NC-Schnitt für Medizin & Psychologie verbessert sich um ganze 0,6 Notenpunkte!');
  syncWealthMirror(state);
  return { ok: true, confetti: true, message: '🧪 TMS-Test bestanden! Dein effektiver NC für Medizin & Psychologie verbessert sich um -0,6!' };
}

export function startSecondChanceSchool(state, targetDegree = 'abitur') {
  ensureV6State(state);
  const lc = state.lifecycle;
  if (!lc?.enabled) return { ok: false };
  if (lc.school.inSchool) return { ok: false, message: 'Du gehst noch regulär zur Schule — bleib einfach bis zum Wunschabschluss dabei!' };
  if (lc.education.active) return { ok: false, message: 'Schließe erst deine laufende Ausbildung / dein Studium ab.' };
  const curRank = getDegreeObj(lc.school.highestDegree).rank;
  const tgt = getDegreeObj(targetDegree);
  if (tgt.rank <= curRank) return { ok: false, message: 'Diesen oder einen höheren Abschluss hast du bereits!' };

  lc.education.active = true;
  lc.education.mode = 'second_chance';
  lc.education.careerId = null;
  lc.education.targetDegree = tgt.id;
  lc.education.monthsDone = 0;
  lc.education.monthsTotal = (tgt.rank - curRank) * 12;
  lc.education.bafoegMonthly = 420;
  lc.education.examScore = 76;
  lc.phase = 'education';
  addBiographyEntry(state, '🌙', `2. Bildungsweg gestartet: ${tgt.short}`, `Du holst dein ${tgt.short} über Abendgymnasium / FOS nach (${lc.education.monthsTotal} Monate).`);
  return { ok: true, message: `🌙 2. Bildungsweg gestartet! In ${lc.education.monthsTotal} Monaten erreichst du ${tgt.short}.` };
}

export function startCareerEducation(state, careerId) {
  ensureV6State(state);
  const lc = state.lifecycle;
  if (!lc?.enabled) return { ok: false };
  if (lc.school.inSchool) return { ok: false, message: 'Mach zuerst deinen Schulabschluss im Bereich 🎒 Schule!' };
  if (lc.education.active) return { ok: false, message: 'Du absolvierst bereits eine Ausbildung oder ein Studium.' };
  const career = MODERN_CAREERS.find((c) => c.id === careerId);
  if (!career) return { ok: false };

  const check = checkCareerEligibility(lc, career);
  if (!check.eligible) {
    return { ok: false, message: `Voraussetzung noch nicht erfüllt: ${check.reasons.join(' · ')}` };
  }

  let mode = career.pathType;
  if (mode === 'ausbildung_or_uni') {
    mode = getDegreeObj(lc.school.highestDegree).rank >= 3 ? 'uni' : 'ausbildung';
  }
  lc.education.active = true;
  lc.education.mode = mode;
  lc.education.careerId = career.id;
  lc.education.targetDegree = null;
  lc.education.monthsDone = 0;
  lc.education.monthsTotal = career.trainingMonths;
  lc.education.bafoegMonthly = mode === 'uni' ? (lc.parents.livingWithParents ? 510 : 810) : 0;
  lc.education.examScore = 78;
  lc.education.abroadDone = false;
  lc.dreamCareerId = career.id;
  lc.phase = 'education';
  bumpInterest(lc, career.interest, 6);

  const modeLabel = mode === 'uni' ? 'Studium' : mode === 'dual' ? 'Duales Studium' : mode === 'quereinstieg' ? 'Praxis-Aufbau' : 'Ausbildung';
  addBiographyEntry(state, career.emoji, `${modeLabel} gestartet: ${career.name}`, `Dauer: ${Math.round(career.trainingMonths / 12)} Jahre — dein Weg in den Wunschberuf beginnt!`);
  return { ok: true, confetti: true, message: `${career.emoji} ${modeLabel} „${career.name}“ gestartet (${career.trainingMonths} Monate)!` };
}

export function doEducationAction(state, actionType) {
  ensureV6State(state);
  const lc = state.lifecycle;
  if (!lc?.enabled) return { ok: false };

  if (actionType === 'meister') {
    if (lc.education.hasMeister) return { ok: false, message: 'Du besitzt bereits den Meisterbrief!' };
    const hasAusb = lc.education.completedCareers.some((cid) => MODERN_CAREERS.find((c) => c.id === cid)?.canMeister);
    if (!hasAusb) return { ok: false, message: 'Erst eine abgeschlossene Handwerks-/Fach-Ausbildung erforderlich!' };
    if (state.privateLife.savings < 3500) return { ok: false, message: '3.500 € für Meisterschule (nach Aufstiegs-BAföG) benötigt.' };
    if (state.actionsLeft < 1) return { ok: false, message: 'Kein Aktionspunkt frei.' };
    state.privateLife.savings -= 3500;
    state.actionsLeft -= 1;
    lc.education.hasMeister = true;
    if (state.job.employed) state.job.grossMonthlySalary = Math.round(state.job.grossMonthlySalary * 1.22);
    addBiographyEntry(state, '🏅', 'Meisterbrief erworben!', 'Gleichwertig mit Bachelor: +22 % Gehalt & Hochschulzugang für jedes Studium freigeschaltet!');
    syncWealthMirror(state);
    return { ok: true, confetti: true, message: '🏅 Meisterbrief bestanden! +22 % Gehalt & allgemeine Hochschulberechtigung!' };
  }

  if (!lc.education.active) return { ok: false, message: 'Aktuell läuft keine Ausbildung und kein Studium.' };
  if (state.actionsLeft < 1) return { ok: false, message: 'Kein Aktionspunkt frei.' };

  if (actionType === 'study-exam') {
    if (lc.education.actionDoneThisMonth) return { ok: false, message: 'Du hast diesen Monat bereits für Prüfungen gepaukt.' };
    state.actionsLeft -= 1;
    lc.education.actionDoneThisMonth = true;
    lc.education.examScore = clamp(lc.education.examScore + 9, 0, 100);
    lc.energy = clamp(lc.energy - 10, 0, 100);
    state.knowledge += 1;
    return { ok: true, message: `📖 Intensiv gelernt! Prüfungsstand jetzt ${lc.education.examScore}/100 (+1 Wissen).` };
  }

  if (actionType === 'abroad') {
    if (lc.education.abroadDone) return { ok: false, message: 'Auslandssemester bereits absolviert!' };
    if (state.privateLife.savings < 2400) return { ok: false, message: '2.400 € Eigenanteil fürs Auslandssemester benötigt.' };
    state.privateLife.savings -= 2400;
    state.actionsLeft -= 1;
    lc.education.abroadDone = true;
    lc.education.examScore = clamp(lc.education.examScore + 12, 0, 100);
    state.privateLife.happiness = clamp(state.privateLife.happiness + 18, 0, 100);
    state.knowledge += 3;
    bumpInterest(lc, 'law_science', 8);
    addBiographyEntry(state, '✈️', 'Auslandssemester absolviert!', 'Unvergessliche Erfahrungen, neue Kontakte und +3 Strategie-Wissen gesammelt.');
    syncWealthMirror(state);
    return { ok: true, confetti: true, message: '✈️ Auslandssemester gestartet! +18 Glück, +12 Prüfungsbonus & +3 Wissen!' };
  }

  return { ok: false };
}

export function startCareerJob(state, careerId) {
  ensureV6State(state);
  const lc = state.lifecycle;
  if (!lc?.enabled) return { ok: false };
  if (!lc.education.completedCareers.includes(careerId)) {
    return { ok: false, message: 'Schließe zuerst die Ausbildung oder das Studium für diesen Beruf ab!' };
  }
  const career = MODERN_CAREERS.find((c) => c.id === careerId);
  if (!career) return { ok: false };

  lc.activeCareerId = career.id;
  lc.sideJob.activeJobId = null;
  lc.retired = false;
  if (lc.phase === 'education' || lc.phase === 'youth') lc.phase = 'career';

  const bonusMult = (lc.education.hasMeister ? 1.18 : 1.0) * (lc.education.abroadDone ? 1.06 : 1.0);
  state.job.employed = true;
  state.job.employerName = `${career.name.split(' ')[0]}-Zentrum & Partner`;
  state.job.positionTitle = `${career.name} (Einstieg)`;
  state.job.level = 1;
  state.job.hoursPct = 100;
  state.job.grossMonthlySalary = Math.round((career.entrySalary * bonusMult) / 50) * 50;
  state.job.bossNotified = true;
  state.job.bossApprovalStatus = 'approved';
  state.job.jobPerformance = 82;
  applyCareerPerksToState(state, career);
  addBiographyEntry(state, career.emoji, `Berufseinstieg: ${career.name}`, `Du startest in deinem Wunschberuf mit ${state.job.grossMonthlySalary.toLocaleString('de-DE')} € Brutto/Monat!`);
  return { ok: true, confetti: true, message: `${career.emoji} Willkommen im Beruf als ${career.name} (${state.job.grossMonthlySalary.toLocaleString('de-DE')} € Brutto/Mon.)!` };
}

export function promoteCareerJob(state) {
  ensureV6State(state);
  const lc = state.lifecycle;
  if (!lc?.enabled || !state.job.employed || !lc.activeCareerId) return { ok: false, message: 'Kein aktiver Karriere-Hauptberuf.' };
  const career = MODERN_CAREERS.find((c) => c.id === lc.activeCareerId);
  if (!career) return { ok: false };
  if (state.job.level >= 4) return { ok: false, message: 'Du bist bereits auf der höchsten Karrierestufe!' };
  if (state.job.jobPerformance < 82) return { ok: false, message: 'Mindestens 82/100 Leistung nötig — liefere erst Monats-Projekte ab!' };
  if (state.actionsLeft < 1) return { ok: false, message: 'Kein Aktionspunkt frei.' };

  state.actionsLeft -= 1;
  state.job.level += 1;
  const titles = ['Einstieg', 'Senior', 'Teamleitung', 'Partner / Leitung'];
  const frac = (state.job.level - 1) / 3;
  const targetSal = Math.round((career.entrySalary + (career.topSalary - career.entrySalary) * frac) / 50) * 50;
  state.job.grossMonthlySalary = Math.max(state.job.grossMonthlySalary + 450, targetSal);
  state.job.positionTitle = `${career.name} (${titles[state.job.level - 1]})`;
  state.privateLife.happiness = clamp(state.privateLife.happiness + 8, 0, 100);
  addBiographyEntry(state, '📈', `Beförderung: ${state.job.positionTitle}`, `Neues Gehalt: ${state.job.grossMonthlySalary.toLocaleString('de-DE')} € Brutto/Monat!`);
  return { ok: true, confetti: true, message: `📈 Befördert zu ${state.job.positionTitle} (${state.job.grossMonthlySalary.toLocaleString('de-DE')} € Brutto/Mon.)!` };
}

export function launchBigCompanyFromLifecycle(state, ideaId, companyName = '', investFromSavings = 5000, extras = {}) {
  ensureV6State(state);
  const lc = state.lifecycle;
  if (!lc?.enabled) return { ok: false };
  if (lc.hasBigCompany) return { ok: false, message: 'Dein großes Unternehmen existiert bereits!' };
  const ageYears = getAgeYears(lc.ageMonths);
  if (ageYears < 18) return { ok: false, message: 'Ein vollwertiges Unternehmen (UG/GmbH) kannst du ab dem 18. Geburtstag gründen!' };

  const idea = STARTUP_IDEAS.find((i) => i.id === ideaId) || STARTUP_IDEAS[0];
  const qualCheck = checkSectorQualification(state, idea.id);
  if (!qualCheck.allowed) {
    return { ok: false, message: qualCheck.missingText };
  }
  const invest = clamp(Math.round(Number(investFromSavings) || 0), 0, Math.max(0, state.privateLife.savings));
  const minCapital = idea.isRealEstateStartup ? 15000 : 2500;
  const effectiveSeed = invest + (extras.bonusCash || 0);
  if (effectiveSeed < minCapital && state.privateLife.savings < minCapital && !extras.bonusCash) {
    return { ok: false, message: `Mindestens ${minCapital.toLocaleString('de-DE')} € Startkapital aus Ersparnissen (oder Jugend-Startup-Skalierung) nötig!` };
  }

  state.privateLife.savings -= invest;
  lc.hasBigCompany = true;
  if (lc.phase === 'youth' || lc.phase === 'education') lc.phase = 'career';

  state.ideaId = idea.id;
  state.isRealEstateStartup = Boolean(idea.isRealEstateStartup);
  state.companyName = String(companyName || idea.defaultCompany).trim() || idea.defaultCompany;
  state.price = idea.fairPrice;
  state.cash = invest + (extras.bonusCash || 10000) + (idea.isRealEstateStartup ? 210000 : 0);
  state.customers = Math.max(state.customers, extras.bonusCustomers || 6);
  state.demandFunnel = Math.max(state.demandFunnel, 10);
  state.productLevel = Math.max(state.productLevel, extras.bonusProdLvl || 1);
  state.hype = clamp(Math.max(state.hype, extras.bonusHype || 16), 0, 100);
  state.rival.name = idea.rivalName;
  state.rival.boss = idea.rivalBoss;
  state.rival.active = true;
  state.bankSubTab = idea.isRealEstateStartup ? 'immo-hub' : 'funding';
  state.immoHubSubTab = idea.id === 'immo-dev' ? 'bautraeger' : 'portfolio';

  // Bestehende Berufs-Perks auf die neue Firma anwenden
  for (const cid of lc.education.completedCareers) {
    const c = MODERN_CAREERS.find((x) => x.id === cid);
    if (c) applyCareerPerksToState(state, c);
  }
  if (lc.activeCareerId) {
    const c = MODERN_CAREERS.find((x) => x.id === lc.activeCareerId);
    if (c) applyCareerPerksToState(state, c);
  }

  incorporateCompany(state, idea.id === 'immo-bestand' ? 'vvgmbh' : 'ug');
  refreshApplicantPool(state);
  refreshPropertyMarket(state);
  state.view = 'tower';
  syncWealthMirror(state);
  addBiographyEntry(state, idea.emoji, `Unternehmen gegründet: ${state.companyName}`, `Branche: ${idea.name} — dein komplettes Firmen-Hauptquartier im GründerWerk-Tower ist jetzt geöffnet!`);
  pushNews(state, 'Assistentin Nora 🤖', `Willkommen im Hauptquartier von ${state.companyName}! Du kannst jederzeit oben zwischen deiner Lebens-Zentrale und dem Firmen-HQ wechseln.`);
  return { ok: true, confetti: true, message: `🏛️ „${state.companyName}“ (${idea.name}) gegründet! Dein GründerWerk-Tower ist jetzt geöffnet!` };
}

export function doLifeWellnessAction(state, actionType) {
  ensureV6State(state);
  const lc = state.lifecycle;
  if (!lc?.enabled) return { ok: false };

  if (actionType === 'drivers-license') {
    if (lc.hasDriversLicense) return { ok: false, message: 'Du hast den Führerschein bereits in der Tasche!' };
    if (getAgeYears(lc.ageMonths) < 17) return { ok: false, message: 'Begleitetes Fahren / Führerschein ab 17 Jahren möglich!' };
    if (state.privateLife.savings < 2400) return { ok: false, message: '2.400 € Erspartes für die Fahrschule benötigt.' };
    if (state.actionsLeft < 1) return { ok: false, message: 'Kein Aktionspunkt frei.' };
    state.privateLife.savings -= 2400;
    state.actionsLeft -= 1;
    lc.hasDriversLicense = true;
    state.privateLife.happiness = clamp(state.privateLife.happiness + 12, 0, 100);
    addBiographyEntry(state, '🚗', 'Führerschein bestanden!', 'Endlich mobil: Ab 18 kannst du dir dein eigenes Auto oder später einen E-Dienstwagen holen!');
    syncWealthMirror(state);
    return { ok: true, confetti: true, message: '🚗 Führerschein bestanden! Freiheit auf vier Rädern freigeschaltet!' };
  }

  if (state.actionsLeft < 1) return { ok: false, message: 'Kein Aktionspunkt frei.' };

  if (actionType === 'sport') {
    const cost = getAgeYears(lc.ageMonths) < 18 ? 20 : 65;
    if (state.privateLife.savings < cost) return { ok: false, message: `${cost} € benötigt.` };
    state.privateLife.savings -= cost;
    state.actionsLeft -= 1;
    lc.health = clamp(lc.health + 10, 0, 100);
    lc.energy = clamp(lc.energy + 18, 0, 100);
    state.privateLife.happiness = clamp(state.privateLife.happiness + 6, 0, 100);
    syncWealthMirror(state);
    return { ok: true, message: `🏃 Sport & Ausgleich: Gesundheit ${lc.health}%, Energie ${lc.energy}%!` };
  }

  if (actionType === 'vacation') {
    const cost = getAgeYears(lc.ageMonths) < 18 ? 150 : 1200;
    if (state.privateLife.savings < cost) return { ok: false, message: `${cost} € für Urlaub / Auszeit benötigt.` };
    state.privateLife.savings -= cost;
    state.actionsLeft -= 1;
    lc.health = clamp(lc.health + 14, 0, 100);
    lc.energy = clamp(lc.energy + 35, 0, 100);
    lc.burnoutMonthsLeft = 0;
    state.privateLife.happiness = clamp(state.privateLife.happiness + 16, 0, 100);
    syncWealthMirror(state);
    return { ok: true, message: `🏖️ Erholsame Auszeit genossen! Energie ${lc.energy}%, Glück ${state.privateLife.happiness}%!` };
  }

  if (actionType === 'checkup') {
    const cost = 180;
    if (state.privateLife.savings < cost) return { ok: false, message: `${cost} € für Vorsorge benötigt.` };
    state.privateLife.savings -= cost;
    state.actionsLeft -= 1;
    lc.health = clamp(lc.health + 16, 0, 100);
    syncWealthMirror(state);
    return { ok: true, message: `🩺 Gesundheits-Checkup absolviert — Gesundheit jetzt ${lc.health}%!` };
  }

  return { ok: false };
}

export function toggleCivicRole(state, roleId) {
  ensureV6State(state);
  const lc = state.lifecycle;
  if (!lc?.enabled) return { ok: false };
  const role = CIVIC_ROLES.find((r) => r.id === roleId);
  if (!role) return { ok: false };
  if (getAgeYears(lc.ageMonths) < role.minAge) return { ok: false, message: `Dieses Ehrenamt steht ab ${role.minAge} Jahren offen.` };
  const idx = lc.civicRoles.indexOf(role.id);
  if (idx >= 0) {
    lc.civicRoles.splice(idx, 1);
    return { ok: true, message: `Ehrenamt „${role.name}“ beendet.` };
  }
  lc.civicRoles.push(role.id);
  state.extraImpact = +(state.extraImpact + role.impactAdd).toFixed(2);
  state.privateLife.happiness = clamp(state.privateLife.happiness + role.happiness, 0, 100);
  addBiographyEntry(state, role.emoji, `Ehrenamt übernommen: ${role.name}`, `Du engagierst dich für das Gemeinwohl (+${role.impactAdd.toFixed(2)}x Gemeinwohl-Faktor).`);
  return { ok: true, confetti: true, message: `${role.emoji} Ehrenamt „${role.name}“ übernommen (+${role.impactAdd.toFixed(2)}x Gemeinwohl)!` };
}

export function enterRetirement(state, successionChoice = 'none') {
  ensureV6State(state);
  const lc = state.lifecycle;
  if (!lc?.enabled) return { ok: false };
  const ageYears = getAgeYears(lc.ageMonths);
  if (ageYears < 63) return { ok: false, message: 'Regulärer Ruhestand ist ab 63 Jahren möglich!' };

  lc.retired = true;
  lc.phase = 'retirement';
  state.job.employed = false;
  lc.sideJob.activeJobId = null;

  // Gesetzliche Rente aus Beitragsjahren berechnen
  const yearsContrib = Math.min(45, Math.round((lc.careerContributionMonths || 0) / 12));
  lc.pensionMonthly = Math.max(980, Math.round(980 + yearsContrib * 58));

  let succText = 'Du genießt deinen wohlverdienten Ruhestand!';
  if (lc.hasBigCompany && successionChoice && !lc.successionChoice) {
    const m = computeMetrics(state);
    lc.successionChoice = successionChoice;
    if (successionChoice === 'family') {
      const adultChild = lc.childrenProfiles.find((c) => c.ageMonths >= 20 * 12);
      if (!adultChild) return { ok: false, message: 'Für die Familien-Nachfolge brauchst du mindestens ein erwachsenes Kind (ab 20)!' };
      state.privateLife.ceoGrossSalary = 0;
      const divShare = Math.round(m.founderStakeValue * 0.15);
      state.privateLife.savings += divShare;
      state.extraImpact = +(state.extraImpact + 0.35).toFixed(2);
      succText = `👨‍👩‍👧 Dein Kind ${adultChild.name} übernimmt die Führung von ${state.companyName}! (+${divShare.toLocaleString('de-DE')} € Abfindung & +0,35x Gemeinwohl)`;
    } else if (successionChoice === 'mbo') {
      const payout = Math.round(m.founderStakeValue * 0.72);
      state.privateLife.savings += payout;
      lc.hasBigCompany = false;
      succText = `🤝 Management-Buyout abgeschlossen: Dein Team führt ${state.companyName} weiter (+${payout.toLocaleString('de-DE')} € aufs Privatkonto)!`;
    } else if (successionChoice === 'foundation') {
      state.extraImpact = +(state.extraImpact + 0.9).toFixed(2);
      lc.pensionMonthly += 1800;
      lc.hasBigCompany = false;
      succText = `🌍 ${state.companyName} lebt als Gemeinwohl-Stiftung ewig weiter (+0,90x Gemeinwohl & +1.800 €/Mon. Stiftungsrente)!`;
    }
    addBiographyEntry(state, '🌅', 'Ruhestand & Unternehmens-Nachfolge', succText);
  } else {
    addBiographyEntry(state, '🌅', `Eintritt in den Ruhestand (${ageYears} J.)`, `Gesetzliche Rente: ${lc.pensionMonthly.toLocaleString('de-DE')} €/Monat plus dein aufgebautes Vermögen!`);
  }
  syncWealthMirror(state);
  return { ok: true, confetti: true, message: `🌅 Ruhestand gestartet! Rente: ${lc.pensionMonthly.toLocaleString('de-DE')} €/Mon. ${succText}` };
}

export function finishLifeLegacy(state) {
  ensureV6State(state);
  const lc = state.lifecycle;
  if (!lc?.enabled) return { ok: false };
  if (getAgeYears(lc.ageMonths) < 65) return { ok: false, message: 'Du kannst dein Lebenswerk ab 65 Jahren feierlich abschließen.' };
  state.gameOver = true;
  state.gameOverReason = 'life-complete';
  addBiographyEntry(state, '👑', 'Lebenswerk vollendet', `Mit ${formatAgeLabel(lc.ageMonths)} blickst du auf ein reiches, erfülltes Leben zurück.`);
  recordSnapshot(state);
  return { ok: true, gameOver: true };
}

function tickLifecycleMonth(state) {
  const lc = state.lifecycle;
  if (!lc?.enabled) return;
  const diff = getDifficultyConfig(lc.difficulty);
  const prevAgeYears = getAgeYears(lc.ageMonths);
  lc.ageMonths += 1;
  const ageYears = getAgeYears(lc.ageMonths);

  // Monatliche Reset-Flags
  lc.school.studiedThisMonth = false;
  lc.school.extraTaskDoneThisMonth = false;
  lc.school.extraTasksCount = 0;
  lc.school.homeworkSprintDoneThisMonth = false;
  lc.parents.helpedThisMonth = false;
  lc.education.actionDoneThisMonth = false;

  // Wichtige Geburtstage & Phasen-Meilensteine
  if (ageYears !== prevAgeYears) {
    if (ageYears === 15) {
      pushNews(state, '🎂 15. Geburtstag!', 'Neue Nebenjobs in der Stadt (Bäckerei, Fahrradwerkstatt & Ferienjobs) sind jetzt freigeschaltet!');
      lc.parents.allowance = Math.max(lc.parents.allowance, 65);
    } else if (ageYears === 16) {
      pushNews(state, '🎂 16. Geburtstag!', 'Der 538-€-Social-Media-Minijob in der Stadt steht dir jetzt offen!');
      lc.parents.allowance = Math.max(lc.parents.allowance, 80);
    } else if (ageYears === 17) {
      pushNews(state, '🎂 17. Geburtstag!', 'Du kannst jetzt im Bereich Gesundheit & Leben deinen Führerschein machen!');
    } else if (ageYears === 18) {
      lc.parents.startupConsent = true;
      lc.parents.secretStartupRisk = false;
      addBiographyEntry(state, '🎉', '18. Geburtstag — Volljährigkeit!', 'Du bist voll geschäftsfähig: Ausziehen, eigenes Auto, großes GründerWerk-Unternehmen & freie Wahl stehen dir offen!');
      pushNews(state, '🎉 18. Geburtstag — Volljährig!', 'Du kannst jetzt ausziehen, dein Jugend-Startup in eine echte UG/GmbH umwandeln oder direkt dein großes GründerWerk-Unternehmen gründen!');
    } else if (ageYears === 45 && lc.phase === 'career') {
      lc.phase = 'mature';
      addBiographyEntry(state, '🏛️', 'Lebensmitte erreicht (45 Jahre)', 'Gesundheit, Familie und langfristiger Vermögensaufbau rücken noch stärker in den Mittelpunkt.');
    } else if (ageYears === 67 && !lc.retired && !state.pendingEventModal) {
      state.pendingEventModal = {
        id: `retire-67-${state.month}`,
        title: 'Mit 67 Jahren: Zeit für den Ruhestand?',
        emoji: '🌅',
        category: 'Lebensabschnitt · Ruhestand',
        description: 'Du hast das reguläre Rentenalter erreicht! Möchtest du jetzt in den Ruhestand wechseln oder noch ein paar Jahre aktiv weitermachen?',
        choices: [
          { label: '🌅 Ja, jetzt in den Ruhestand gehen', text: 'Willkommen im wohlverdienten Ruhestand!', specialRetire: true, fx: { happiness: 12 } },
          { label: '🔥 Noch aktiv weitermachen', text: 'Du bleibst noch aktiv — den Ruhestand kannst du jederzeit im Lebens-Hub starten!', fx: { energy: -4 } }
        ]
      };
    }
  }

  // Schul-Fortschritt (Phase 1)
  if (lc.school.inSchool) {
    // Leichter natuerlicher Noten-Drift ohne Lernen
    for (const s of SCHOOL_SUBJECTS) {
      let drift = diff.gradeDecay * (lc.sideJob.activeJobId ? 1.15 : 1.0);
      if (lc.school.clubId) {
        const club = SCHOOL_CLUBS.find((c) => c.id === lc.school.clubId);
        if (club && club.subject === s.id) {
          drift -= 0.14;
          bumpInterest(lc, club.interest, 2);
        }
      }
      if (lc.sideJob.activeJobId === 'tutoring') drift -= 0.06;
      lc.school.grades[s.id] = +clamp(lc.school.grades[s.id] + drift, 1.0, 6.0).toFixed(2);
    }

    lc.school.monthInSchoolYear += 1;
    const gpa = computeGpa(lc.school.grades);

    // Halbjahreszeugnis (Monat 6)
    if (lc.school.monthInSchoolYear === 6) {
      if (gpa > 3.7) {
        lc.school.blueLetterWarning = true;
        lc.parents.trust = clamp(lc.parents.trust - 12, 0, 100);
        if (!state.pendingEventModal) {
          state.pendingEventModal = {
            id: `blue-letter-${lc.school.gradeClass}-${state.month}`,
            title: 'Blauer Brief & Eltern-Gespräch!',
            emoji: '📩',
            category: 'Schule & Elternhaus',
            description: `Dein Halbjahresschnitt liegt bei ${gpa.toFixed(2)}. Deine Eltern machen sich Sorgen um deine Versetzung in der ${lc.school.gradeClass}. Klasse!`,
            choices: [
              { label: '📚 Versprechen, jetzt mehr zu lernen (+Notenboost)', text: 'Deine Eltern sind erleichtert und unterstützen dich!', fx: { gradesDelta: -0.25, trust: 8, energy: -8 } },
              { label: '🤝 Kompromiss aushandeln (Nebenjob pausieren)', text: 'Du pausierst kurz, holst auf und behältst dein Startup.', specialPauseSideJob: true, fx: { gradesDelta: -0.35, trust: 10 } }
            ]
          };
        }
      } else if (gpa <= 2.0) {
        lc.parents.trust = clamp(lc.parents.trust + 6, 0, 100);
        state.privateLife.savings += 60;
        pushNews(state, 'Halbjahreszeugnis 🌟', `Top-Halbjahreszeugnis (${gpa.toFixed(2)})! Deine Eltern schenken dir +60 € Anerkennung.`);
      }
    }

    // Jahreszeugnis & Abschluss-Wahl (Monat 12)
    if (lc.school.monthInSchoolYear > 12) {
      lc.school.monthInSchoolYear = 1;
      lc.school.blueLetterWarning = false;
      if (gpa > 4.4 && lc.difficulty !== 'relaxed') {
        lc.school.repeatedYears += 1;
        lc.parents.trust = clamp(lc.parents.trust - 15, 0, 100);
        pushNews(state, 'Ehrenrunde in der Schule ⚠️', `Mit Schnitt ${gpa.toFixed(2)} musst du die ${lc.school.gradeClass}. Klasse wiederholen — nutze die Chance zum Aufholen!`);
      } else {
        const cls = lc.school.gradeClass;
        if (cls === 9 || cls === 10 || cls === 12 || cls >= 13) {
          const degId = cls >= 13 ? 'abitur' : cls === 12 ? 'fachabi' : cls === 10 ? 'realschule' : 'hauptschule';
          const degObj = getDegreeObj(degId);
          lc.school.highestDegree = degId;
          if (cls >= 13) {
            chooseSchoolGraduation(state, 'graduate');
          } else if (!state.pendingEventModal) {
            state.pendingEventModal = {
              id: `grad-choice-${cls}-${state.month}`,
              title: `${cls}. Klasse geschafft — ${degObj.short} erreicht!`,
              emoji: '🎓',
              category: 'Schulabschluss & Zukunft',
              description: `Dein Jahreszeugnis-Schnitt beträgt ${gpa.toFixed(2)}. Du hast den ${degObj.label} sicher! Möchtest du weitermachen für den nächsthöheren Abschluss oder jetzt in Ausbildung / Startup starten?`,
              choices: [
                { label: `📚 Weiter zur ${cls + 1}. Klasse (höherer Abschluss!)`, text: `Du gehst in die ${cls + 1}. Klasse — für noch mehr Wunschberufe!`, specialSchoolContinue: true, fx: {} },
                { label: `🎓 Mit ${degObj.short} abgehen & durchstarten`, text: `${degObj.label} in der Tasche! Jetzt stehen Ausbildung & Praxis offen!`, specialSchoolGraduate: true, fx: {} }
              ]
            };
          } else {
            lc.school.gradeClass += 1;
          }
        } else {
          lc.school.gradeClass += 1;
          pushNews(state, `Versetzt in Klasse ${lc.school.gradeClass} 📚`, `Jahreszeugnis Schnitt ${gpa.toFixed(2)} — willkommen in der ${lc.school.gradeClass}. Klasse!`);
        }
      }
    }
  }

  // Nebenjob-Effekte
  if (lc.sideJob.activeJobId && !state.job.employed && !lc.retired) {
    const sj = YOUTH_SIDE_JOBS.find((j) => j.id === lc.sideJob.activeJobId);
    if (sj) {
      lc.sideJob.monthsWorked += 1;
      lc.sideJob.totalEarned += Math.round(sj.monthlyPay * diff.payMult);
      lc.energy = clamp(lc.energy - Math.round(sj.energyCost * 0.55 * diff.stressMult), 0, 100);
      state.privateLife.happiness = clamp(state.privateLife.happiness + sj.happinessDelta, 0, 100);
      bumpInterest(lc, sj.interest, 1);
      if (sj.impactAdd) state.extraImpact = +(state.extraImpact + sj.impactAdd * 0.2).toFixed(2);
    }
  }

  // Jugend-Startup Wachstum & Heimlich-Risiko
  if (lc.youthStartup && !lc.youthStartup.scaledToBig && !lc.youthStartup.soldFor) {
    const ys = lc.youthStartup;
    ys.monthsActive += 1;
    const organic = Math.max(0, Math.round(ys.hype * 0.08 + ys.helpers * 0.8) - (nextRandom(state) < 0.25 ? 1 : 0));
    ys.customers = clamp(ys.customers + organic, 1, 180);
    ys.hype = clamp(ys.hype - 4, 5, 100);
    if (lc.parents.secretStartupRisk && ageYears < 18 && nextRandom(state) < 0.22 && !state.pendingEventModal) {
      lc.parents.secretStartupRisk = false;
      lc.parents.trust = clamp(lc.parents.trust - 22, 0, 100);
      state.pendingEventModal = {
        id: `secret-startup-caught-${state.month}`,
        title: 'Eltern entdecken dein heimliches Jugend-Startup!',
        emoji: '😬',
        category: 'Elternhaus & Recht (§ 112 BGB)',
        description: `Ein Kunde hat bei euch zu Hause angerufen! Deine Eltern sind sauer, dass du „${ys.companyName}“ ohne Einwilligung gestartet hast.`,
        choices: [
          { label: '🤝 Ehrlich entschuldigen & Businessplan zeigen', text: 'Deine Eltern respektieren deine Offenheit und erlauben es unter Auflagen!', specialParentApprove: true, fx: { trust: 10, savings: -120 } },
          { label: '😤 Trotzdem durchziehen', text: 'Starke Spannungen zu Hause (-15 Vertrauen, weniger Freizeit).', fx: { trust: -15, happiness: -10 } }
        ]
      };
    }
  }

  // Ausbildung / Studium / 2. Bildungsweg Fortschritt
  if (lc.education.active) {
    lc.education.monthsDone += 1;
    lc.energy = clamp(lc.energy - Math.round(7 * diff.stressMult), 0, 100);
    if (lc.education.monthsDone >= lc.education.monthsTotal) {
      lc.education.active = false;
      if (lc.education.mode === 'second_chance' && lc.education.targetDegree) {
        lc.school.highestDegree = lc.education.targetDegree;
        lc.school.finalGpa = Math.min(lc.school.finalGpa || 2.5, +(2.8 - (lc.education.examScore - 60) * 0.03).toFixed(2));
        const degObj = getDegreeObj(lc.education.targetDegree);
        addBiographyEntry(state, '🎓', `2. Bildungsweg geschafft: ${degObj.short}!`, `Neuer Abschluss: ${degObj.label} (Schnitt ${lc.school.finalGpa.toFixed(2)}).`);
        pushNews(state, '2. Bildungsweg bestanden 🎓', `Du hast erfolgreich das ${degObj.short} nachgeholt!`);
      } else if (lc.education.careerId) {
        const c = MODERN_CAREERS.find((x) => x.id === lc.education.careerId);
        if (c && !lc.education.completedCareers.includes(c.id)) {
          lc.education.completedCareers.push(c.id);
          applyCareerPerksToState(state, c);
        }
        lc.phase = 'career';
        if (c) {
          addBiographyEntry(state, '🏆', `Abschluss geschafft: ${c.name}!`, `Du bist ab sofort qualifizierte:r ${c.name} — dein Berufs-Perk (${c.perkLabel}) ist freigeschaltet!`);
          pushNews(state, `Abschluss bestanden: ${c.name} 🎓`, `Glückwunsch! Starte jetzt deinen Hauptberuf als ${c.name} oder gründe mit deinem Fach-Bonus!`);
        }
      }
    }
  }

  // Renten-Beitragsmonate sammeln
  if (state.job.employed || lc.hasBigCompany) {
    lc.careerContributionMonths += 1;
  }

  // Gesundheit, Energie & Burnout
  const workloadDrain = (state.job.employed ? 7 : 0) + (lc.hasBigCompany ? 8 : 0) + (lc.education.active ? 5 : 0);
  const ageHealthDrift = ageYears >= 72 ? -1.4 : ageYears >= 58 ? -0.6 : 0.2;
  lc.energy = clamp(Math.round(lc.energy + 12 - workloadDrain * diff.stressMult), 0, 100);
  if (lc.energy < 20) {
    lc.health = clamp(Math.round(lc.health - 5 * diff.stressMult), 0, 100);
    if (lc.burnoutMonthsLeft === 0 && lc.difficulty !== 'relaxed') {
      lc.burnoutMonthsLeft = 2;
      pushNews(state, 'Erschöpfungs-Warnung 🩺', 'Deine Energie ist am Limit — gönn dir Sport, Urlaub oder reduziere Arbeit, sonst droht Burnout!');
    }
  } else {
    lc.health = clamp(Math.round(lc.health + ageHealthDrift + (state.privateLife.happiness > 75 ? 1 : 0)), 0, 100);
    if (lc.burnoutMonthsLeft > 0) lc.burnoutMonthsLeft -= 1;
  }

  // Hardcore-Gesundheits- oder Schuldenkrise
  if (lc.difficulty === 'hardcore' && lc.health <= 0) {
    state.gameOver = true;
    state.gameOverReason = 'health-crisis';
    addBiographyEntry(state, '🩺', 'Schwere Gesundheitskrise', 'Im Hardcore-Modus hat jahrelange Überlastung zu einem vorzeitigen Karriere-Ende geführt.');
    return;
  }
  if (!lc.hasBigCompany && state.privateLife.savings < -3500 && lc.difficulty === 'hardcore') {
    state.gameOver = true;
    state.gameOverReason = 'private-debt';
    addBiographyEntry(state, '💸', 'Privatinsolvenz (Hardcore)', 'Die privaten Schulden sind außer Kontrolle geraten.');
    return;
  }

  // Mitwachsende Kinder!
  for (const child of lc.childrenProfiles) {
    child.ageMonths += 1;
    const cYears = Math.floor(child.ageMonths / 12);
    if (cYears === 6 && !child.schoolLogged) {
      child.schoolLogged = true;
      addBiographyEntry(state, '🎒', `${child.name} wird eingeschult!`, `Ein stolzer Familienmoment: ${child.name} startet in die 1. Klasse!`);
    } else if (cYears === 15 && !child.startupAsked && !state.pendingEventModal) {
      child.startupAsked = true;
      state.pendingEventModal = {
        id: `child-startup-${child.id}`,
        title: `${child.name} (15) möchte ein eigenes Jugend-Startup gründen!`,
        emoji: '🚀',
        category: 'Familie · Neue Generation',
        description: `Genau wie du früher! Dein Kind ${child.name} hat eine eigene Idee und fragt dich um 800 € Startkapital und dein Mentoring.`,
        choices: [
          { label: '💚 Unterstützen & 800 € Startkapital geben', text: `${child.name} strahlt vor Begeisterung! (+15 Glück, +0,15x Gemeinwohl)`, fx: { savings: -800, happiness: 15, impactAdd: 0.15 } },
          { label: '🧭 Coaching geben, aber selbst ansparen lassen', text: `${child.name} lernt Eigenverantwortung durch deinen Rat! (+8 Glück)`, fx: { happiness: 8, knowledge: 1 } }
        ]
      };
    } else if (cYears === 19 && !child.graduatedLogged) {
      child.graduatedLogged = true;
      addBiographyEntry(state, '🎓', `${child.name} macht Abitur & zieht aus!`, `Dein Kind ${child.name} steht jetzt auf eigenen Beinen (und könnte später sogar deine Firma übernehmen!).`);
    }
  }

  // Natuerliches Lebensende im hohen Alter (84-91 Jahre)
  if (ageYears >= lc.naturalEndAge) {
    state.gameOver = true;
    state.gameOverReason = 'life-complete';
    addBiographyEntry(state, '🌟', `Ein erfülltes Leben (${ageYears} Jahre)`, 'Du blickst voller Stolz auf alle Etappen von der 8. Klasse bis ins hohe Alter zurück.');
  }
}

// ==================== MONATSWECHSEL ====================
export function advanceMonth(state, opts = {}) {
  const suppressMinorEvents = Boolean(opts?.suppressMinorEvents);
  ensureV6State(state);
  if (state.gameOver) return { ok: false };

  const lc = state.lifecycle;
  const isLc = Boolean(lc?.enabled);
  const runBigCompany = !isLc || lc.hasBigCompany;
  const alerts = [];

  if (runBigCompany) {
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

    // Kundenzufriedenheit (v18.0: sinkt bei zu wenig Kundenservice, steigt bei guter/Überbesetzung)
    const satRes = updateCustomerSatisfactionMonth(state, mBefore.supportCapacity);
    const satOrganicMult = satRes.sat >= 85 ? 1.25 : satRes.sat < 50 ? 0.65 : 1.0;

    // Kundenzulauf & Churn
    const priceAppeal = clamp(idea.fairPrice / Math.max(10, state.price), 0.45, 1.45);
    const funnelConv = Math.round(state.demandFunnel * 0.48 * priceAppeal);
    state.demandFunnel = Math.max(2, Math.round(state.demandFunnel * 0.35));
    const organicNew = Math.round((state.hype * 0.18 + state.productLevel * 1.4) * state.markets * state.demandBonus * priceAppeal * satOrganicMult);
    const salesNew = Math.round(mBefore.rolePower.sales * (9 + nextRandom(state) * 5));
    const totalNew = Math.max(0, mktInstantCust + funnelConv + organicNew + salesNew);

    let churned = Math.min(state.customers, Math.round(state.customers * mBefore.churnRate));
    state.customers = Math.min(mBefore.maxCapacity, Math.max(0, state.customers + totalNew - churned));

    // Monatlich 1–3 neue unaufgeforderte Bewerbungen im Postfach
    addMonthlyUnsolicitedApplicants(state);
    // Wegzugssteuer-Rate abbuchen (falls gestundet)
    const exitPay = processEmigrationMonth(state);
    if (exitPay > 0) {
      alerts.push(`🌍 Wegzugssteuer-Rate abgebucht: -${exitPay.toLocaleString('de-DE')} €.`);
    }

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

    // 5-Phasen-Bautraeger-Fortschritt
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
    const psychBonus = isLc && lc.careerPerkCodes.includes('psych_team_boost') ? 1 : 0;
    state.employees.forEach((emp) => {
      emp.monthsInCompany += 1;
      if (mentors > 0 && emp.seniority <= 1 && emp.skill < 86) emp.skill += 2;
      const wm = WORK_MODELS.find((w) => w.id === emp.workModel) || WORK_MODELS[0];
      emp.stress = clamp(emp.stress + 2 + wm.stressDelta - (emp.hoursPct < 100 ? 3 : 0) - psychBonus, 0, 100);
      emp.morale = clamp(emp.morale + wm.moraleDelta + psychBonus - (emp.stress > 75 ? 5 : 0), 5, 100);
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

    state.hype = clamp(state.hype - 10, 0, 100);
    if (state.rival.active) state.rival.customers += Math.round(4 + state.month * 2.5);
  }

  // Eigenheim-Wertentwicklung (auch ohne grosse Firma!)
  if (state.privateLife.homeOwned && state.privateLife.homeMortgage > 0) {
    state.privateLife.homeMarketValue = Math.round(state.privateLife.homeMarketValue * 1.0025);
    state.privateLife.homeMortgage = Math.max(
      0,
      state.privateLife.homeMortgage - Math.round(state.privateLife.homeMortgage * (0.018 / 12))
    );
  }

  // Privatleben & Hauptberuf
  const priv = computePrivateFinances(state);
  state.privateLife.savings += priv.monthlySavingsDelta;
  if (state.job.gruendungszuschussMonthsLeft > 0) state.job.gruendungszuschussMonthsLeft -= 1;
  if (state.job.employed) state.job.workTaskDoneThisMonth = false;
  if (runBigCompany && state.privateLife.savings < 0) {
    const diff = Math.abs(state.privateLife.savings) + 500;
    state.privateLife.savings = 500;
    state.cash -= diff;
  } else if (!runBigCompany && state.privateLife.savings < 0 && lc.difficulty !== 'hardcore') {
    state.privateLife.savings = 0;
  }
  syncWealthMirror(state);

  alerts.forEach((a) => pushNews(state, 'Wichtiger Hinweis ⚠️', a));

  if (runBigCompany && state.cash < 0) {
    state.gameOver = true;
    state.gameOverReason = 'bankrupt';
    recordSnapshot(state);
    return { ok: true, gameOver: true, reason: 'bankrupt' };
  }

  state.month += 1;

  // Lebenszyklus-Tick (Alter, Schule, Nebenjobs, Ausbildung/Studium, Kinder, Gesundheit, Rente)
  if (isLc) {
    tickLifecycleMonth(state);
    if (state.gameOver) {
      recordSnapshot(state);
      return { ok: true, gameOver: true, reason: state.gameOverReason };
    }
  }

  // GründerPhone-Tick (MarktWetter, ETF-Sparplan & Zinseszins, Sponsoren, Freunde & Online-Flips)
  tickSmartphoneMonth(state);

  if (runBigCompany) {
    if (state.month % 6 === 0) refreshApplicantPool(state);
    if (state.month % 12 === 0) refreshPropertyMarket(state);

    for (const sp of state.spinoffs) {
      sp.monthsActive += 1;
      sp.valuation = Math.round(sp.valuation * 1.025);
      if (sp.monthsActive % 6 === 0) sp.monthlyProfitShare = Math.round(sp.monthlyProfitShare * 1.08);
    }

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
  }

  // v18.0: Kinder & Eltern altern jeden Monat; Eltern-Erbe geht erst über, wenn BEIDE Eltern verstorben sind!
  const legacyTick = advanceChildrenAndParentsMonth(state, nextRandom);
  if (legacyTick?.alerts?.length) {
    legacyTick.alerts.forEach((a) => pushNews(state, 'Familie & Generationen 🌳', a));
  }

  const mNext = computeMetrics(state);
  state.actionsLeft = mNext.maxAp;
  if (isLc && !lc.hasBigCompany) {
    const gpaTxt = lc.school.inSchool ? ` · ${lc.school.gradeClass}. Klasse (Schnitt ${computeGpa(lc.school.grades).toFixed(2)})` : '';
    state.tickerText = `+++ 🎂 ${formatAgeLabel(lc.ageMonths)}${gpaTxt} · Erspartes ${state.privateLife.savings.toLocaleString('de-DE')} € · Gesundheit ${lc.health}% +++`;
  } else {
    state.tickerText = state.isRealEstateStartup
      ? `+++ 📅 Monat ${state.month}: ${mNext.pf.totalUnits} eigene Wohneinheiten · Kaltmiete ${mNext.pf.monthlyColdRent.toLocaleString('de-DE')} €/M. · DSCR ${mNext.pf.dscr}x +++`
      : `+++ 📅 Monat ${state.month}: ${state.customers} Kunden · Kosten ${mNext.totalCashOutflow.toLocaleString('de-DE')} €/M. · ${mNext.maxAp} AP +++`;
  }

  if (runBigCompany) {
    checkMilestonesAndRaces(state);
    processV22Monthly(state, mNext);
  }
  recordSnapshot(state);

  // v19.0: Schwere Krankheit mit Kind -> Wahl: Therapie, Als Kind weiterspielen oder Komplett neues Spiel!
  const hasAnyChild = (state.privateLife?.children || 0) >= 1 || (state.privateLife?.childrenRoster?.length || 0) >= 1 || (state.lifecycle?.childrenProfiles?.length || 0) >= 1;
  const curHealth = isLc ? (lc.health ?? 80) : Math.max(0, 100 - Math.round((state.privateLife?.deep?.stress || 20) * 0.85));
  if (hasAnyChild && curHealth <= 25 && !state.pendingIllnessChoice && !state.gameOver && state.month - (state.lastIllnessPromptMonth || -24) >= 12) {
    state.lastIllnessPromptMonth = state.month;
    state.pendingIllnessChoice = {
      title: isLc ? 'Schwere Erkrankung — kritischer Gesundheitszustand!' : 'Schwere Gesundheitskrise & Burnout!',
      health: Math.round(curHealth)
    };
    return { ok: true, gameOver: false };
  }

  if (!suppressMinorEvents && runBigCompany && state.job.employed && !state.job.bossNotified && state.month === 2) {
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

  if (
    !suppressMinorEvents &&
    runBigCompany &&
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

  if (!suppressMinorEvents && runBigCompany && !state.pendingEventModal) {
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
  }

  return { ok: true, gameOver: false };
}

export function advanceMonthsBatch(state, count = 3) {
  const steps = clamp(Math.round(Number(count) || 1), 1, 120);
  const isYearlyJump = steps >= 12;
  let monthsAdvanced = 0;
  let stoppedForEvent = false;
  let lastRes = { ok: true, gameOver: false };

  for (let i = 0; i < steps; i++) {
    if (state.gameOver || state.pendingIllnessChoice) {
      stoppedForEvent = Boolean(state.pendingIllnessChoice);
      break;
    }
    if (!isYearlyJump && (state.pendingEventModal || state.pendingInvestorModal)) {
      stoppedForEvent = true;
      break;
    }
    lastRes = advanceMonth(state, { suppressMinorEvents: isYearlyJump });
    monthsAdvanced += 1;
    if (lastRes.gameOver || state.pendingIllnessChoice) {
      stoppedForEvent = Boolean(state.pendingIllnessChoice);
      break;
    }
    if (!isYearlyJump && (state.pendingEventModal || state.pendingInvestorModal)) {
      stoppedForEvent = true;
      break;
    }
    // Bei Jahres-Vorspulen nur bei echten Lebens-Meilensteinen (Schulabschluss) stoppen
    if (isYearlyJump && state.pendingEventModal && state.lifecycle?.enabled && !state.lifecycle.hasBigCompany) {
      stoppedForEvent = true;
      break;
    }
  }
  return { ok: true, monthsAdvanced, stoppedForEvent, gameOver: Boolean(state.gameOver), reason: state.gameOverReason };
}

export function resolveWorldEvent(state, choiceIdx) {
  const ev = state.pendingEventModal;
  if (!ev) return { ok: false };
  const c = ev.choices[choiceIdx];
  if (!c) return { ok: false };
  if (c.specialBossApprove) { state.job.bossNotified = true; state.job.bossApprovalStatus = 'approved'; }
  if (c.specialBossSecret) { state.job.bossNotified = true; state.job.bossApprovalStatus = 'secret-risk'; }
  if (c.specialSchoolContinue && state.lifecycle?.enabled) chooseSchoolGraduation(state, 'continue');
  if (c.specialSchoolGraduate && state.lifecycle?.enabled) chooseSchoolGraduation(state, 'graduate');
  if (c.specialPauseSideJob && state.lifecycle?.enabled) state.lifecycle.sideJob.activeJobId = null;
  if (c.specialParentApprove && state.lifecycle?.enabled) {
    state.lifecycle.parents.startupConsent = true;
    state.lifecycle.parents.secretStartupRisk = false;
  }
  if (c.specialRetire && state.lifecycle?.enabled) enterRetirement(state, 'none');

  // Risiko-Optionen (Glücks- & Krisenmomente): Ausgang per Seed-Zufall
  let resultText = c.text;
  let gambleWin = null;
  let fxSource = c.fx;
  if (c.gamble) {
    gambleWin = nextRandom(state) < (c.gamble.chance ?? 0.5);
    const out = gambleWin ? c.gamble.win : c.gamble.lose;
    fxSource = out?.fx;
    resultText = `${gambleWin ? '🍀' : '💥'} ${out?.text || ''}`;
  }
  const fx = fxSource || {};
  if (fx.fame && state.engagement) state.engagement.fame = (state.engagement.fame || 0) + fx.fame;
  if (fx.rivalCustomersPct && state.rival?.active) {
    state.rival.customers = Math.max(1, Math.round(state.rival.customers * (1 + fx.rivalCustomersPct)));
  }
  if (fx.grantPerk && state.engagement) {
    state.engagement.perks ||= [];
    if (!state.engagement.perks.includes(fx.grantPerk)) state.engagement.perks.push(fx.grantPerk);
  }
  if (state.engagement?.mentor) {
    const mem = (state.engagement.mentor.memory ||= {});
    if (gambleWin !== null) {
      mem.risks = (mem.risks || 0) + 1;
      state.engagement.mentor.trust = clamp((state.engagement.mentor.trust || 50) + (gambleWin ? 3 : 1), 0, 100);
    }
    if (fx.mentorTag) {
      mem[fx.mentorTag] = (mem[fx.mentorTag] || 0) + 1;
      state.engagement.mentor.trust = clamp((state.engagement.mentor.trust || 50) + 4, 0, 100);
    }
  }
  if (fx.empId && Array.isArray(state.employees)) {
    const idx = state.employees.findIndex((emp) => emp.id === fx.empId);
    if (idx >= 0) {
      const emp = state.employees[idx];
      if (fx.empQuit) {
        state.employees.splice(idx, 1);
      } else {
        if (fx.empMorale) emp.morale = clamp((emp.morale ?? 75) + fx.empMorale, 0, 100);
        if (fx.empSkill) emp.skill = clamp((emp.skill ?? 40) + fx.empSkill, 0, 100);
        if (fx.empPromote) {
          emp.seniority = Math.min(2, (emp.seniority ?? 0) + 1);
          emp.salary = Math.round((emp.salary || 3000) + 300);
        }
      }
    }
  }
  if (fx.cash) state.cash += fx.cash;
  if (fx.savings) state.privateLife.savings += fx.savings;
  if (fx.hype) state.hype = clamp(state.hype + fx.hype, 0, 100);
  if (fx.knowledge) state.knowledge += fx.knowledge;
  if (fx.impactAdd) state.extraImpact = +(state.extraImpact + fx.impactAdd).toFixed(2);
  if (fx.customersAdd) state.customers += fx.customersAdd;
  if (fx.customersPct) state.customers = Math.max(0, Math.round(state.customers * (1 + fx.customersPct)));
  if (fx.funnelAdd) state.demandFunnel += fx.funnelAdd;
  if (fx.happiness) state.privateLife.happiness = clamp(state.privateLife.happiness + fx.happiness, 0, 100);
  if (state.lifecycle?.enabled) {
    if (fx.trust) state.lifecycle.parents.trust = clamp(state.lifecycle.parents.trust + fx.trust, 0, 100);
    if (fx.energy) state.lifecycle.energy = clamp(state.lifecycle.energy + fx.energy, 0, 100);
    if (fx.health) state.lifecycle.health = clamp(state.lifecycle.health + fx.health, 0, 100);
    if (fx.gradesDelta) {
      for (const s of SCHOOL_SUBJECTS) {
        state.lifecycle.school.grades[s.id] = +clamp(state.lifecycle.school.grades[s.id] + fx.gradesDelta, 1.0, 6.0).toFixed(2);
      }
    }
  }
  syncWealthMirror(state);
  state.pendingEventModal = null;
  if ((!state.lifecycle?.enabled || state.lifecycle.hasBigCompany) && state.cash < 0) {
    state.gameOver = true;
    state.gameOverReason = 'bankrupt';
  }
  return { ok: true, text: resultText, gameOver: state.gameOver, gambleWin };
}

export function buildFounderDiploma(state) {
  const m = computeMetrics(state);
  const lc = state.lifecycle;
  if (lc?.enabled && (state.gameOverReason === 'life-complete' || state.gameOverReason === 'health-crisis' || state.gameOverReason === 'private-debt')) {
    const ageLabel = formatAgeLabel(lc.ageMonths);
    const deg = getDegreeObj(lc.school.highestDegree);
    const careerNames = lc.education.completedCareers
      .map((id) => MODERN_CAREERS.find((c) => c.id === id)?.name)
      .filter(Boolean);
    const isCrisis = state.gameOverReason === 'health-crisis' || state.gameOverReason === 'private-debt';
    const score = m.gruenderWerkIndex;
    const rankTitle = isCrisis
      ? state.gameOverReason === 'health-crisis'
        ? 'Harte Gesundheits-Lektion (Hardcore)'
        : 'Finanzielle Kehrtwende (Hardcore)'
      : score >= 8_000_000
        ? 'Lebenswerk-Legende & Generationen-Vorbild'
        : score >= 1_000_000
          ? 'Erfülltes Unternehmer- & Familienleben'
          : 'Reiches, selbstbestimmtes Lebenswerk';
    return {
      rankTitle,
      grade: isCrisis ? 'C' : score >= 8_000_000 ? 'A+' : score >= 1_000_000 ? 'A' : 'B+',
      emoji: isCrisis ? '🩺' : '🌟',
      summary: `Lebens-Chronik von 14 bis ${ageLabel} (Generation ${lc.generation}): Gesamtvermögen ${m.totalFounderWealth.toLocaleString('de-DE')} € × Gemeinwohl ${m.impactMultiplier}x!`,
      insights: [
        `Schulabschluss: ${deg.label}${lc.school.finalGpa ? ` (Schnitt ${lc.school.finalGpa.toFixed(2)})` : ''}`,
        `Erlernte Berufe: ${careerNames.length > 0 ? careerNames.join(', ') : 'Direkt-Gründer:in'}`,
        `Familie & Wohnen: ${m.priv.home.name} · ${lc.childrenProfiles.length} Kind(er) · Rente ${lc.pensionMonthly.toLocaleString('de-DE')} €/Mon.`,
        `Unternehmen: ${lc.hasBigCompany || lc.successionChoice ? state.companyName : lc.youthStartup ? lc.youthStartup.companyName : 'Fokus auf Beruf & Privatvermögen'}`
      ]
    };
  }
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

// ==================== GRÜNDERPHONE v8 (CHAT, TELEFON, SOCIAL MEDIA, ONLINE-HUSTLE, SHOP & NEODEPOT) ====================
function recalcPhoneUnread(phone) {
  let u = (phone.parentChat?.unread || 0) + (phone.pendingChatPrompt ? 1 : 0) + (phone.social?.pendingSponsor ? 1 : 0);
  for (const f of phone.friends || []) u += f.unread || 0;
  phone.unreadCount = u;
}

function consumePhoneCost(state, apCost = 0, freeSlotCost = 0, energyCost = 0) {
  const ph = state.smartphone;
  if (apCost > 0 && state.actionsLeft < apCost) {
    return { ok: false, message: `Dafür wird ${apCost} Aktionspunkt (AP) benötigt!` };
  }
  if (freeSlotCost > 0 && ph.freeActionsLeft < freeSlotCost) {
    return { ok: false, message: 'Deine Handy-Zeit für diesen Monat ist aufgebraucht — schließe den Monat ab oder upgrade dein Phone!' };
  }
  if (apCost > 0) state.actionsLeft -= apCost;
  if (freeSlotCost > 0) ph.freeActionsLeft -= freeSlotCost;
  if (energyCost > 0 && state.lifecycle?.enabled) {
    state.lifecycle.energy = clamp(state.lifecycle.energy - energyCost, 0, 100);
  }
  return { ok: true };
}

export function toggleSmartphoneOpen(state, forceOpen = null, targetApp = null) {
  ensureV6State(state);
  const ph = state.smartphone;
  ph.isOpen = forceOpen !== null ? Boolean(forceOpen) : !ph.isOpen;
  if (targetApp) ph.activeApp = targetApp;
  if (ph.isOpen && ph.activeApp === 'chat') {
    if (ph.selectedContactId === 'parents') ph.parentChat.unread = 0;
    else {
      const fr = ph.friends.find((f) => f.id === ph.selectedContactId);
      if (fr) fr.unread = 0;
    }
    recalcPhoneUnread(ph);
  }
  return { ok: true, isOpen: ph.isOpen };
}

export function switchSmartphoneApp(state, appId, contactId = null) {
  ensureV6State(state);
  const ph = state.smartphone;
  ph.activeApp = appId || 'home';
  if (contactId) ph.selectedContactId = contactId;
  if (ph.activeApp === 'chat') {
    if (ph.selectedContactId === 'parents') ph.parentChat.unread = 0;
    else {
      const fr = ph.friends.find((f) => f.id === ph.selectedContactId);
      if (fr) fr.unread = 0;
    }
    recalcPhoneUnread(ph);
  }
  return { ok: true };
}

export function togglePhoneNightMode(state) {
  ensureV6State(state);
  state.smartphone.nightMode = !state.smartphone.nightMode;
  return {
    ok: true,
    message: state.smartphone.nightMode ? '🌙 Nachtschicht-Atmosphäre aktiviert!' : '☀️ Tageslicht-Atmosphäre aktiviert!'
  };
}

export function interactPhoneContact(state, contactId, actionType = 'chat') {
  ensureV6State(state);
  const ph = state.smartphone;
  const isLc = Boolean(state.lifecycle?.enabled);
  const ageYears = isLc ? getAgeYears(state.lifecycle.ageMonths) : 28;

  if (contactId === 'parents') {
    const chk = consumePhoneCost(state, 0, 1, 0);
    if (!chk.ok) return chk;
    ph.parentChat.unread = 0;
    if (actionType === 'sunday-dinner') {
      state.privateLife.happiness = clamp(state.privateLife.happiness + 8, 0, 100);
      if (isLc) {
        state.lifecycle.parents.trust = clamp(state.lifecycle.parents.trust + 7, 0, 100);
        state.lifecycle.energy = clamp(state.lifecycle.energy + 8, 0, 100);
        if (!state.lifecycle.parents.livingWithParents) state.privateLife.savings += 45;
      }
      ph.parentChat.messages.push(
        { from: 'me', month: state.month, text: 'Ich komm Sonntag gern zum Essen vorbei! 🍝❤️' },
        { from: 'them', month: state.month, text: 'Wie schön! Wir kochen dein Lieblingsessen und packen dir noch Vorräte ein! 🥰' }
      );
      syncWealthMirror(state);
      recalcPhoneUnread(ph);
      return { ok: true, message: '🍝 Sonntagsessen bei den Eltern: +8 Glück, +7 Vertrauen & frische Energie!' };
    }
    if (actionType === 'junior-depot') {
      if (ph.depot.unlocked) return { ok: false, message: 'Dein NeoDepot ist bereits freigeschaltet!' };
      if (isLc && state.lifecycle.parents.trust < 60) {
        ph.freeActionsLeft += 1;
        return { ok: false, message: 'Mindestens 60 % Eltern-Vertrauen nötig, damit deine Eltern das Junior-Depot eröffnen!' };
      }
      ph.depot.unlocked = true;
      ph.depot.etfValue += 50;
      ph.depot.etfInvested += 50;
      ph.parentChat.messages.push(
        { from: 'me', month: state.month, text: 'Dürfen wir ein Junior-ETF-Depot zum langfristigen Sparen eröffnen? 📈' },
        { from: 'them', month: state.month, text: 'Super vernünftige Idee! Wir haben unterschrieben und 50 € Start-Anteil draufgelegt! 💚' }
      );
      addPhoneMemory(state, '📈', 'Erstes eigenes Junior-Depot mit 50 € Startgeschenk eröffnet!');
      syncWealthMirror(state);
      recalcPhoneUnread(ph);
      return { ok: true, confetti: true, message: '📈 Junior-Depot eröffnet (+50 € ETF-Startgeschenk der Eltern)!' };
    }
    // Standard-Anruf bei den Eltern
    state.privateLife.happiness = clamp(state.privateLife.happiness + 5, 0, 100);
    if (isLc) state.lifecycle.parents.trust = clamp(state.lifecycle.parents.trust + 5, 0, 100);
    ph.parentChat.messages.push(
      { from: 'me', month: state.month, text: 'Kurzer Anruf zwischendurch — hoffe euch geht’s super! 📞' },
      { from: 'them', month: state.month, text: 'Danke fürs Durchklingeln! Wir sind richtig stolz auf dich! ❤️' }
    );
    recalcPhoneUnread(ph);
    return { ok: true, message: '📞 Warmes Telefonat mit deinen Eltern (+5 Glück & Vertrauen)!' };
  }

  // Feste Freunde (Tariq, Zoey, Lukas, Elena)
  const frState = ph.friends.find((f) => f.id === contactId);
  const frMeta = FRIEND_CONTACTS.find((f) => f.id === contactId);
  if (!frState || !frMeta) return { ok: false };
  frState.unread = 0;

  if (actionType === 'recruit-cofounder') {
    if (frState.coFounderJoined) return { ok: false, message: `${frMeta.name} ist bereits als Co-Founder an Bord!` };
    if (isLc && ageYears < 18) return { ok: false, message: 'Offizielles Co-Founder-Equity erst ab 18 Jahren möglich!' };
    if (isLc && !state.lifecycle.hasBigCompany) {
      return { ok: false, message: 'Gründe zuerst dein großes GründerWerk-Unternehmen, um Co-Founder mit Anteilen ins Team zu holen!' };
    }
    if (frState.affinity < 72) {
      return { ok: false, message: `Freundschaft noch nicht eng genug (${frState.affinity}/72 benötigt) — telefoniere oder triff dich öfter!` };
    }
    if (state.capTable.founderPct < frMeta.equityAskPct + 25) {
      return { ok: false, message: 'Nicht genug eigene Gründer-Anteile für ein Co-Founder-Paket übrig.' };
    }

    frState.coFounderJoined = true;
    state.capTable.founderPct = +(state.capTable.founderPct - frMeta.equityAskPct).toFixed(2);
    state.capTable.esopPct = +(state.capTable.esopPct + frMeta.equityAskPct).toFixed(2);
    state.employees.push({
      id: `emp_${state.empCounter++}`,
      name: frMeta.name,
      customTitle: `Co-Founder (${frMeta.nickname.split('(')[1].replace(')', '')})`,
      role: frMeta.roleIfHired,
      seniority: 3,
      hoursPct: 100,
      goalFocus: 'innovation',
      wishId: 'purpose',
      wishText: 'Gemeinsam Großes aufbauen',
      wishFulfilled: true,
      skill: 86,
      morale: 96,
      stress: 18,
      salary: frMeta.discountedSalary,
      workModel: 'hybrid',
      esopShares: frMeta.equityAskPct,
      trait: 'Mitgründer-Herzblut',
      avatarSeed: `friend-${frMeta.id}`,
      coursesDone: [],
      lastCoachedMonth: state.month,
      monthsInCompany: 1
    });

    if (frMeta.id === 'lukas') {
      state.operations.extraRenoDiscount = Math.max(state.operations.extraRenoDiscount || 0, 0.1);
    } else if (frMeta.id === 'tariq') {
      state.devCostMod = Math.min(state.devCostMod, 0.88);
    } else if (frMeta.id === 'zoey') {
      state.hype = clamp(state.hype + 22, 0, 100);
    } else if (frMeta.id === 'elena') {
      state.knowledge += 4;
    }

    frState.messages.push(
      { from: 'me', month: state.month, text: `Wollen wir offiziell zusammen durchstarten? ${frMeta.equityAskPct} % Co-Founder-Anteil für dich! 🤝🚀` },
      { from: 'them', month: state.month, text: `JA MANN! Darauf warte ich seit Jahren — lass uns Geschichte schreiben! 🔥` }
    );
    addPhoneMemory(state, '🤝', `${frMeta.name} ist als Co-Founder (${frMeta.equityAskPct} %) eingestiegen!`);
    if (isLc) addBiographyEntry(state, '🤝', `Co-Founder gewonnen: ${frMeta.name}`, `Aus Schulfreundschaft wurde ein echtes Gründer-Duo!`);
    recalcPhoneUnread(ph);
    return { ok: true, confetti: true, message: `🤝 ${frMeta.name} steigt als Co-Founder (Skill 86, nur ${frMeta.discountedSalary} € Gehalt) ein!` };
  }

  // Chat / Telefonat / Treffen (0 AP, 1 Handy-Slot!)
  const chk = consumePhoneCost(state, 0, 1, 2);
  if (!chk.ok) return chk;
  frState.lastContactMonth = state.month;

  if (actionType === 'call') {
    frState.affinity = clamp(frState.affinity + 9, 0, 100);
    state.privateLife.happiness = clamp(state.privateLife.happiness + 7, 0, 100);
    if (isLc) {
      state.lifecycle.energy = clamp(state.lifecycle.energy + 6, 0, 100);
      bumpInterest(state.lifecycle, frMeta.specialty, 3);
    }
    let perkBonusText = '';
    if (frMeta.id === 'zoey') {
      ph.social.followers += Math.round(25 * computeGearMultipliers(ph).socialMult);
      perkBonusText = ' (+Follower durch Zoeys Story-Shoutout!)';
    } else if (frMeta.id === 'tariq') {
      state.knowledge += 1;
      perkBonusText = ' (+1 Tech-Wissen!)';
    } else if (frMeta.id === 'lukas' && isLc && state.lifecycle.school.inSchool) {
      state.lifecycle.school.grades.craft_art = +clamp(state.lifecycle.school.grades.craft_art - 0.12, 1.0, 6.0).toFixed(2);
      perkBonusText = ' (+Praxis-Tipp für Technik/Kunst!)';
    } else if (frMeta.id === 'elena') {
      state.knowledge += 1;
      perkBonusText = ' (+1 Finanz-Wissen!)';
    }
    frState.messages.push(
      { from: 'me', month: state.month, text: '📞 20 Min. telefoniert & Ideen ausgetauscht!' },
      { from: 'them', month: state.month, text: `Hat mega gutgetan zu quatschen! Sag Bescheid, wenn das nächste Projekt startet! 🙌` }
    );
    recalcPhoneUnread(ph);
    return { ok: true, message: `📞 Tolles Telefonat mit ${frMeta.name} (Freundschaft ${frState.affinity}/100)${perkBonusText}` };
  }

  // Hangout / Treffen in der Stadt
  const meetCost = isLc && ageYears < 18 ? 15 : 40;
  if (state.privateLife.savings < meetCost) {
    ph.freeActionsLeft += 1;
    return { ok: false, message: `${meetCost} € für Café/Kino-Treffen benötigt.` };
  }
  state.privateLife.savings -= meetCost;
  frState.affinity = clamp(frState.affinity + 14, 0, 100);
  state.privateLife.happiness = clamp(state.privateLife.happiness + 11, 0, 100);
  if (isLc && state.lifecycle.school.inSchool) {
    const subjMap = { tech: 'math_it', creative: 'languages', craft: 'craft_art', business: 'econ_law' };
    const sid = subjMap[frMeta.specialty] || 'math_it';
    state.lifecycle.school.grades[sid] = +clamp(state.lifecycle.school.grades[sid] - 0.16, 1.0, 6.0).toFixed(2);
  }
  frState.messages.push(
    { from: 'me', month: state.month, text: `Lass uns in der Stadt treffen (Café & Lern-/Projekt-Session)! ☕` },
    { from: 'them', month: state.month, text: `Bester Nachmittag! Unsere Ideen werden immer konkreter! 🚀` }
  );
  syncWealthMirror(state);
  recalcPhoneUnread(ph);
  return { ok: true, message: `☕ Treffen mit ${frMeta.name}: Freundschaft ${frState.affinity}/100 & +11 Glück!` };
}

export function resolvePhoneChatPrompt(state, choice = 'ignore') {
  ensureV6State(state);
  const ph = state.smartphone;
  const prompt = ph.pendingChatPrompt;
  if (!prompt) return { ok: false };
  ph.pendingChatPrompt = null;

  if (prompt.type === 'scam') {
    if (choice === 'report') {
      state.knowledge += 2;
      ph.social.credibility = clamp(ph.social.credibility + 4, 0, 100);
      recalcPhoneUnread(ph);
      return { ok: true, confetti: true, message: '🛡️ Phishing-/Scam-Falle sofort erkannt & gemeldet! +2 Strategie-Wissen!' };
    }
    // Reingefallen!
    const loss = Math.min(state.privateLife.savings, prompt.lossAmount || 180);
    state.privateLife.savings -= loss;
    state.privateLife.happiness = clamp(state.privateLife.happiness - 8, 0, 100);
    syncWealthMirror(state);
    recalcPhoneUnread(ph);
    return { ok: true, message: `😬 Autsch — das war eine „Schnell-Reich“-Falle! -${loss} € Lehrgeld bezahlt.` };
  }

  recalcPhoneUnread(ph);
  return { ok: true, message: 'Nachricht beantwortet!' };
}

export function publishSocialPost(state, formatId = 'daily-clip', promoteStartup = false) {
  ensureV6State(state);
  const ph = state.smartphone;
  const fmt = SOCIAL_POST_FORMATS.find((f) => f.id === formatId) || SOCIAL_POST_FORMATS[0];
  const chk = consumePhoneCost(state, fmt.apCost, fmt.freeSlotCost, fmt.energyCost);
  if (!chk.ok) return chk;

  const gear = computeGearMultipliers(ph);
  const zoey = ph.friends.find((f) => f.id === 'zoey');
  const zoeyBoost = zoey && zoey.affinity >= 70 ? 1.25 : 1.0;
  const isViral = nextRandom(state) < fmt.viralChance;
  const viralMult = isViral ? 3.4 : 1.0;

  const gained = Math.max(8, Math.round(fmt.baseFollowers * gear.socialMult * zoeyBoost * viralMult * (0.85 + nextRandom(state) * 0.35)));
  ph.social.followers += gained;
  ph.social.totalPosts += 1;
  if (fmt.trustGain) ph.social.credibility = clamp(ph.social.credibility + fmt.trustGain, 0, 100);
  if (fmt.cashTips) {
    const tips = Math.round(fmt.cashTips * gear.socialMult * (isViral ? 2.5 : 1));
    state.privateLife.savings += tips;
    ph.hustle.totalOnlineEarned += tips;
  }

  if (state.lifecycle?.enabled) {
    bumpInterest(state.lifecycle, 'creative', 3);
  }

  // Optional: Eigenes Jugend-Startup oder großes Unternehmen kostenlos pushen!
  let bizText = '';
  if (promoteStartup) {
    const reachPower = Math.min(25, Math.max(2, Math.round(Math.log10(Math.max(10, ph.social.followers)) * 4)));
    if (state.lifecycle?.enabled && state.lifecycle.youthStartup && !state.lifecycle.youthStartup.scaledToBig && !state.lifecycle.youthStartup.soldFor) {
      const addCust = Math.max(1, Math.round(reachPower * 0.45));
      state.lifecycle.youthStartup.customers += addCust;
      state.lifecycle.youthStartup.hype = clamp(state.lifecycle.youthStartup.hype + 10, 0, 100);
      bizText = ` · +${addCust} Kunden für ${state.lifecycle.youthStartup.companyName}!`;
    } else if (!state.lifecycle?.enabled || state.lifecycle.hasBigCompany) {
      state.hype = clamp(state.hype + reachPower, 0, 100);
      state.demandFunnel += Math.round(reachPower * 0.8);
      bizText = ` · +${reachPower} Strahlkraft für ${state.companyName}!`;
    }
  }

  if (isViral) {
    ph.social.lastViralMonth = state.month;
    addPhoneMemory(state, '🔥', `Viraler Hit auf ClipStrom (+${gained.toLocaleString('de-DE')} Follower auf einen Schlag)!`);
  }
  syncWealthMirror(state);
  return {
    ok: true,
    confetti: isViral,
    message: `${isViral ? '🔥 VIRALER HIT! ' : '📸 Gepostet: '}+${gained.toLocaleString('de-DE')} Follower (jetzt ${ph.social.followers.toLocaleString('de-DE')})${bizText}`
  };
}

export function resolveSponsorDeal(state, accept = true) {
  ensureV6State(state);
  const ph = state.smartphone;
  const sp = ph.social.pendingSponsor;
  if (!sp) return { ok: false };
  ph.social.pendingSponsor = null;
  recalcPhoneUnread(ph);

  if (!accept) {
    ph.social.credibility = clamp(ph.social.credibility + 5, 0, 100);
    return { ok: true, message: '🛡️ Sponsoring abgelehnt — deine Community feiert deine Glaubwürdigkeit (+5 Vertrauen)!' };
  }

  state.privateLife.savings += sp.payout;
  ph.hustle.totalOnlineEarned += sp.payout;
  if (sp.shady) {
    ph.social.credibility = clamp(ph.social.credibility - 26, 0, 100);
    ph.social.followers = Math.max(20, Math.round(ph.social.followers * 0.84));
    state.extraImpact = +(state.extraImpact - 0.08).toFixed(2);
    syncWealthMirror(state);
    return {
      ok: true,
      message: `💸 +${sp.payout.toLocaleString('de-DE')} € kassiert — aber Shitstorm wegen fragwürdiger Werbung (-16 % Follower & -Glaubwürdigkeit)!`
    };
  }

  ph.social.credibility = clamp(ph.social.credibility + 3, 0, 100);
  syncWealthMirror(state);
  return { ok: true, confetti: true, message: `🤝 Seriöser Marken-Deal mit „${sp.brand}“: +${sp.payout.toLocaleString('de-DE')} € aufs Privatkonto!` };
}

export function runOnlineHustleAction(state, mode, itemId) {
  ensureV6State(state);
  const ph = state.smartphone;
  const gear = computeGearMultipliers(ph);
  const weather = getMarketWeatherObj(ph.marketWeather.currentId);
  const isLc = Boolean(state.lifecycle?.enabled);
  const ageYears = isLc ? getAgeYears(state.lifecycle.ageMonths) : 28;

  if (mode === 'flip') {
    if (!ph.hustle.availableFlips.includes(itemId)) return { ok: false, message: 'Dieses Schnäppchen ist bereits weg!' };
    const deal = FLIPPING_DEALS.find((d) => d.id === itemId);
    if (!deal) return { ok: false };
    if (state.privateLife.savings < deal.buyCost) return { ok: false, message: `${deal.buyCost} € zum Ankauf auf KiezKleinanzeigen benötigt!` };
    const chk = consumePhoneCost(state, 0, 1, 5);
    if (!chk.ok) return chk;

    ph.hustle.availableFlips = ph.hustle.availableFlips.filter((id) => id !== itemId);
    const skillBoost = isLc ? 1 + (state.lifecycle.interests[deal.skillType] || 0) / 250 : 1.15;
    const sellPrice = Math.round(deal.baseSell * gear.flipMult * skillBoost);
    const netProfit = sellPrice - deal.buyCost;
    state.privateLife.savings += netProfit;
    ph.hustle.totalOnlineEarned += netProfit;
    if (isLc) bumpInterest(state.lifecycle, deal.skillType, 3);
    syncWealthMirror(state);
    return {
      ok: true,
      message: `${deal.emoji} Gekauft (${deal.buyCost} €), aufbereitet & für ${sellPrice} € verkauft → +${netProfit} € Reingewinn!`
    };
  }

  if (mode === 'freelance') {
    const gig = FREELANCE_GIGS.find((g) => g.id === itemId);
    if (!gig) return { ok: false };
    if (ageYears < gig.minAge) return { ok: false, message: `Erst ab ${gig.minAge} Jahren verfügbar.` };
    const chk = consumePhoneCost(state, gig.apCost, gig.freeSlotCost, gig.energyCost);
    if (!chk.ok) return chk;

    const tariq = ph.friends.find((f) => f.id === 'tariq');
    const friendBoost = tariq && tariq.affinity >= 70 && gig.interest === 'tech' ? 1.2 : 1.0;
    const skillMult = isLc ? 1 + (state.lifecycle.interests[gig.interest] || 0) / 180 : 1.25;
    const pay = Math.round(gig.basePay * gear.onlineMult * skillMult * weather.onlineDemandMult * friendBoost);
    state.privateLife.savings += pay;
    ph.hustle.totalOnlineEarned += pay;
    if (isLc) bumpInterest(state.lifecycle, gig.interest, 4);
    syncWealthMirror(state);
    return { ok: true, confetti: gig.apCost > 0, message: `${gig.emoji} Online-Auftrag abgeliefert: +${pay.toLocaleString('de-DE')} € direkt aufs Konto!` };
  }

  if (mode === 'digital-product') {
    const prod = DIGITAL_PRODUCTS.find((p) => p.id === itemId);
    if (!prod) return { ok: false };
    const existing = ph.hustle.digitalProducts.find((p) => p.id === itemId);
    const cost = existing ? Math.round(prod.buildCost * (1 + existing.level * 0.6)) : prod.buildCost;
    if (state.privateLife.savings < cost) return { ok: false, message: `${cost} € Produktionsbudget benötigt.` };
    const chk = consumePhoneCost(state, prod.apCost, 0, 10);
    if (!chk.ok) return chk;

    state.privateLife.savings -= cost;
    if (existing) {
      existing.level += 1;
      existing.monthlyIncome = Math.round(existing.monthlyIncome * 1.45 + 18);
    } else {
      ph.hustle.digitalProducts.push({
        id: prod.id,
        level: 1,
        monthlyIncome: prod.baseMonthlyPassive
      });
      addPhoneMemory(state, prod.emoji, `Erstes digitales Produkt veröffentlicht: ${prod.name}!`);
    }
    if (isLc) bumpInterest(state.lifecycle, prod.interest, 5);
    syncWealthMirror(state);
    const passiveNow = computePhonePassiveIncome(ph).digitalShop;
    return {
      ok: true,
      confetti: true,
      message: `${prod.emoji} „${prod.name}“ live! Dein Shop bringt jetzt passiv +${passiveNow} €/Monat im Schlaf!`
    };
  }

  return { ok: false };
}

export function buySmartphoneOrGear(state, kind, idOrTier) {
  ensureV6State(state);
  const ph = state.smartphone;
  const ageYears = state.lifecycle?.enabled ? getAgeYears(state.lifecycle.ageMonths) : 28;

  if (kind === 'phone') {
    const targetTier = Number(idOrTier);
    const tObj = PHONE_TIERS.find((t) => t.tier === targetTier);
    if (!tObj) return { ok: false };
    if (ph.tier >= targetTier) return { ok: false, message: 'Du besitzt dieses oder ein besseres Smartphone bereits!' };
    if (ageYears < tObj.minAge) return { ok: false, message: `Erst ab ${tObj.minAge} Jahren verfügbar.` };
    if (state.privateLife.savings < tObj.price) return { ok: false, message: `${tObj.price} € Erspartes benötigt.` };

    state.privateLife.savings -= tObj.price;
    ph.tier = tObj.tier;
    ph.freeActionsLeft = Math.max(ph.freeActionsLeft, tObj.freeActionsMax);
    state.privateLife.happiness = clamp(state.privateLife.happiness + 10, 0, 100);
    addPhoneMemory(state, tObj.emoji, `Neues Smartphone gegönnt: ${tObj.name}!`);
    syncWealthMirror(state);
    return { ok: true, confetti: true, message: `${tObj.emoji} Upgrade auf ${tObj.name}! Mehr Reichweite & ${tObj.freeActionsMax} Gratis-Handy-Aktionen/Mon.!` };
  }

  if (kind === 'gear') {
    const item = GEAR_SHOP_ITEMS.find((g) => g.id === idOrTier);
    if (!item) return { ok: false };
    if (ph.gearOwned.includes(item.id)) return { ok: false, message: 'Bereits in deinem Zimmer aufgebaut!' };
    if (state.privateLife.savings < item.price) return { ok: false, message: `${item.price} € Erspartes benötigt.` };

    state.privateLife.savings -= item.price;
    ph.gearOwned.push(item.id);
    state.privateLife.happiness = clamp(state.privateLife.happiness + (item.happiness || 5), 0, 100);
    addPhoneMemory(state, item.emoji, `${item.name} fürs Zimmer gekauft!`);
    syncWealthMirror(state);
    return { ok: true, confetti: true, message: `${item.emoji} ${item.name} steht jetzt sichtbar in deinem Raum!` };
  }

  return { ok: false };
}

export function manageNeoDepot(state, actionType, assetKey = 'etf', amount = 250) {
  ensureV6State(state);
  const ph = state.smartphone;
  const d = ph.depot;
  const ageYears = state.lifecycle?.enabled ? getAgeYears(state.lifecycle.ageMonths) : 28;
  if (ageYears >= 18) d.unlocked = true;
  if (!d.unlocked) {
    return { ok: false, message: 'Unter 18 brauchst du erst die Junior-Depot-Freigabe deiner Eltern (in FunkChat → Eltern)!' };
  }

  const amt = Math.max(0, Math.round(Number(amount) || 0));

  if (actionType === 'set-sparplan') {
    d.etfMonthlySavingsPlan = clamp(amt, 0, 5000);
    return {
      ok: true,
      message: d.etfMonthlySavingsPlan > 0
        ? `📈 Monatlicher Welt-ETF-Sparplan auf ${d.etfMonthlySavingsPlan.toLocaleString('de-DE')} €/Mon. gesetzt!`
        : '⏸️ ETF-Sparplan pausiert.'
    };
  }

  if (actionType === 'invest') {
    if (amt <= 0 || state.privateLife.savings < amt) {
      return { ok: false, message: `Nicht genug Privat-Guthaben (${amt.toLocaleString('de-DE')} € benötigt).` };
    }
    if (assetKey === 'coins' && ageYears < 18) {
      return { ok: false, message: 'Hochrisiko-Coins sind im Junior-Depot unter 18 gesperrt!' };
    }
    state.privateLife.savings -= amt;
    if (assetKey === 'tagesgeld') d.tagesgeld += amt;
    else if (assetKey === 'etf') {
      d.etfValue += amt;
      d.etfInvested += amt;
    } else if (assetKey === 'stocks') d.stocksValue += amt;
    else if (assetKey === 'coins') d.coinsValue += amt;
    syncWealthMirror(state);
    return { ok: true, message: `📈 ${amt.toLocaleString('de-DE')} € in ${assetKey.toUpperCase()} angelegt!` };
  }

  if (actionType === 'withdraw') {
    let available = 0;
    if (assetKey === 'tagesgeld') available = d.tagesgeld;
    else if (assetKey === 'etf') available = d.etfValue;
    else if (assetKey === 'stocks') available = d.stocksValue;
    else if (assetKey === 'coins') available = d.coinsValue;
    const take = amt === 0 ? available : Math.min(available, amt);
    if (take <= 0) return { ok: false, message: 'Keine Anteile in dieser Anlageklasse vorhanden.' };

    if (assetKey === 'tagesgeld') d.tagesgeld -= take;
    else if (assetKey === 'etf') {
      const ratio = take / Math.max(1, d.etfValue);
      d.etfValue -= take;
      d.etfInvested = Math.max(0, Math.round(d.etfInvested * (1 - ratio)));
    } else if (assetKey === 'stocks') d.stocksValue -= take;
    else if (assetKey === 'coins') d.coinsValue -= take;

    state.privateLife.savings += Math.round(take);
    syncWealthMirror(state);
    return { ok: true, message: `💶 +${Math.round(take).toLocaleString('de-DE')} € zurück aufs Privatkonto ausgezahlt!` };
  }

  return { ok: false };
}

function tickSmartphoneMonth(state) {
  const ph = state.smartphone;
  if (!ph) return;
  const gear = computeGearMultipliers(ph);
  const ageYears = state.lifecycle?.enabled ? getAgeYears(state.lifecycle.ageMonths) : 28;
  if (ageYears >= 18) ph.depot.unlocked = true;

  // Gratis-Handy-Aktionen für den neuen Monat aufladen
  ph.freeActionsLeft = gear.freeActionsMax;

  // Ergonomie-/Fitness-Gear regeneriert Gesundheit & Energie
  if (gear.healthMonthly > 0 && state.lifecycle?.enabled) {
    state.lifecycle.health = clamp(state.lifecycle.health + gear.healthMonthly, 0, 100);
    state.lifecycle.energy = clamp(state.lifecycle.energy + 3, 0, 100);
  }

  // MarktWetter-Zyklus (wechselt alle 12-18 Monate)
  ph.marketWeather.monthsLeft -= 1;
  if (ph.marketWeather.monthsLeft <= 0) {
    const others = MARKET_WEATHER_PHASES.filter((w) => w.id !== ph.marketWeather.currentId);
    const nextW = others[Math.floor(nextRandom(state) * others.length)] || MARKET_WEATHER_PHASES[0];
    ph.marketWeather.currentId = nextW.id;
    ph.marketWeather.monthsLeft = 12 + Math.floor(nextRandom(state) * 7);
    pushNews(state, `MarktWetter: ${nextW.name}`, nextW.desc);
  }
  const weather = getMarketWeatherObj(ph.marketWeather.currentId);

  // NeoDepot: Automatischer ETF-Sparplan + monatlicher Zinseszins / Kursschwankung!
  const d = ph.depot;
  if (d.unlocked && d.etfMonthlySavingsPlan > 0 && state.privateLife.savings >= d.etfMonthlySavingsPlan) {
    state.privateLife.savings -= d.etfMonthlySavingsPlan;
    d.etfValue += d.etfMonthlySavingsPlan;
    d.etfInvested += d.etfMonthlySavingsPlan;
  }

  const tgRate = (weather.tagesgeldAnnual || 0.024) / 12;
  const etfRate = weather.etfMonthlyMean + (nextRandom(state) - 0.48) * 0.024;
  const stockRate = weather.stockMonthlyMean + (nextRandom(state) - 0.48) * 0.055;
  const coinRate = weather.coinMonthlyMean + (nextRandom(state) - 0.49) * 0.19;

  const beforeDepot = computeDepotTotal(ph);
  d.tagesgeld = Math.max(0, Math.round(d.tagesgeld * (1 + tgRate)));
  d.etfValue = Math.max(0, Math.round(d.etfValue * (1 + etfRate)));
  d.stocksValue = Math.max(0, Math.round(d.stocksValue * (1 + stockRate)));
  d.coinsValue = Math.max(0, Math.round(d.coinsValue * (1 + coinRate)));
  d.lastMonthReturnEur = computeDepotTotal(ph) - beforeDepot;

  // Neue Flohmarkt-Flipping-Angebote (3 zufällige Schnäppchen jeden Monat)
  const shuffled = [...FLIPPING_DEALS].sort(() => nextRandom(state) - 0.5);
  ph.hustle.availableFlips = shuffled.slice(0, 3).map((x) => x.id);

  // Social Media: Organisches Wachstum & gelegentliche Marken-Sponsorings ab 1.200 Followern
  ph.social.monthlyAffiliateIncome = computePhonePassiveIncome(ph).affiliate;
  if (ph.social.followers >= 1200 && !ph.social.pendingSponsor && state.month % 5 === 0) {
    const isShady = nextRandom(state) < 0.35;
    const baseOffer = Math.max(180, Math.round((ph.social.followers / 1000) * (isShady ? 190 : 95)));
    ph.social.pendingSponsor = isShady
      ? {
          brand: 'MoonCoin Turbo-Dropshipping',
          payout: baseOffer,
          shady: true,
          desc: 'Zahlt extrem viel, wirkt aber super zwielichtig (Risiko: Shitstorm & Follower-Verlust!).'
        }
      : {
          brand: 'KiezTech & Öko Trinkflaschen',
          payout: baseOffer,
          shady: false,
          desc: 'Sympathischer Marken-Partner — stärkt dein Konto und deine Glaubwürdigkeit!'
        };
  }

  // Medienkompetenz: Gelegentlicher Scam-/Phishing-Test im Chat (alle ~14 Monate)
  if (!ph.pendingChatPrompt && state.month % 14 === 7) {
    ph.pendingChatPrompt = {
      type: 'scam',
      sender: 'Unbekannte Nummer (+44 7911)',
      text: '🚨 HERZLICHEN GLÜCKWUNSCH! Überweise nur 180 € Freischaltgebühr für dein garantiertes 5.000-€-Paket!',
      lossAmount: 180
    };
  }

  // Freundschaften: Kühlen leicht ab, wenn man > 10 Monate gar nichts von sich hören lässt; gelegentliche Check-in-Pings
  for (const fr of ph.friends) {
    if (state.month - fr.lastContactMonth >= 12 && !fr.coFounderJoined) {
      fr.affinity = clamp(fr.affinity - 2, 15, 100);
    }
    if (state.month % 9 === 0 && nextRandom(state) < 0.35) {
      fr.unread = 1;
      fr.messages.push({
        from: 'them',
        month: state.month,
        text: 'Lange nichts gehört! Lass mal wieder telefonieren oder auf einen Kaffee treffen! ☕📱'
      });
    }
  }

  syncWealthMirror(state);
  recalcPhoneUnread(ph);
}
