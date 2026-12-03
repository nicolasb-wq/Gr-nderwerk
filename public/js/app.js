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
  WORK_MODELS,
  TOWER_ROOMS,
  ESG_MEASURES,
  MILESTONES,
  RIVAL_RACES,
  ANGEL_STARTUPS,
  LEGACY_PROJECTS,
  ACHIEVEMENTS,
  GLOSSARY,
  WEEKLY_CHALLENGE
} from './data.js';
import {
  PRIVATE_HOMES,
  PRIVATE_CARS,
  RELATIONSHIP_STAGES,
  MARKETING_CHANNELS,
  ASSISTANT_TASKS
} from './life_and_proptech.js';
import {
  FINANCING_MODES,
  DEV_PLOT_TEMPLATES,
  BAUTRAEGER_PHASES
} from './realestate_company.js';
import {
  getSectorType,
  isRealEstateSector,
  getSectorBusinessPlanSteps,
  getSectorLabels
} from './sector_profiles.js';
import {
  INVESTOR_SEARCH_PROFILES,
  getTrainingCoursesForEmployee,
  AP_RD_TIERS,
  COST_RD_UPGRADES
} from './operations_and_growth.js';
import {
  ensureV6State,
  createNewGame,
  incorporateCompany,
  computeMetrics,
  getEmployeePower,
  getProductStageName,
  getNextStageInfo,
  refreshApplicantPool,
  hireApplicant,
  updateEmployeeProfile,
  careForEmployee,
  trainEmployee,
  promoteEmployee,
  dismissEmployee,
  triggerTeamIdeaWorkshop,
  resolveEmployeeIdea,
  sellSpinoffStake,
  developApUpgrade,
  runAutomationApSprint,
  developCostUpgrade,
  searchForInvestors,
  setTaxAdvisorTier,
  toggleAutoTaxReserve,
  formIabTaxReserve,
  claimResearchTaxCredit,
  upgradeToHoldingOrVvGmbh,
  rentHqProperty,
  buyHqProperty,
  refinanceRealEstate,
  installBuildingUpgrade,
  toggleSubleaseDesks,
  buyInvestmentProperty,
  repayMortgageChunk,
  refreshPropertyMarket,
  inspectPropertyDeal,
  negotiatePropertyDeal,
  acquirePortfolioBuilding,
  managePortfolioBuilding,
  startBautraegerProject,
  stepBautraegerProject,
  notifyEmployer,
  setJobHours,
  performEmployerDuty,
  quitDayJob,
  negotiateSeveranceExit,
  setCeoSalary,
  payDividendToPrivate,
  changePrivateHome,
  selectPrivateCar,
  advanceRelationshipAction,
  updateMarketingConfig,
  upgradeAssistant,
  toggleAssistantAutopilot,
  runAssistantDirectTask,
  getAssistantAdvice,
  adjustPriceByPct,
  toggleEsgMeasure,
  takeCreditLine,
  repayCreditLine,
  executeRoomAction,
  resolveInvestorOffer,
  executeIpo,
  investAsBusinessAngel,
  launchVcFund,
  setLegacyPledgePct,
  fundLegacyProject,
  triggerCompanyExit,
  advanceMonth,
  advanceMonthsBatch,
  resolveWorldEvent,
  buildFounderDiploma,
  performSchoolStudy,
  performSchoolExtraTask,
  joinSchoolClub,
  chooseSchoolGraduation,
  interactWithParents,
  selectYouthSideJob,
  doHolidayJob,
  foundYouthStartup,
  runYouthStartupAction,
  transitionYouthStartup,
  setDreamCareer,
  takeTmsExam,
  startSecondChanceSchool,
  startCareerEducation,
  doEducationAction,
  startCareerJob,
  promoteCareerJob,
  launchBigCompanyFromLifecycle,
  doLifeWellnessAction,
  toggleCivicRole,
  enterRetirement,
  finishLifeLegacy,
  toggleSmartphoneOpen,
  switchSmartphoneApp,
  togglePhoneNightMode,
  interactPhoneContact,
  resolvePhoneChatPrompt,
  publishSocialPost,
  resolveSponsorDeal,
  runOnlineHustleAction,
  buySmartphoneOrGear,
  manageNeoDepot
} from './engine.js';
import {
  LIFECYCLE_DIFFICULTIES,
  formatAgeLabel,
  getAgeYears,
  computeGpa
} from './youth_and_lifecycle.js';
import {
  renderFloatingControlDock,
  renderLifeHubView,
  renderSchoolAndJobsView,
  renderCareerAndEduView
} from './lifecycle_views.js?v=22.0.0';
import { renderSmartphoneDrawer } from './smartphone_views.js?v=22.0.0';
import { formatEUR, formatCompactEUR, formatNumber } from './prng.js';
import { renderCharacterAvatar, getFounderAgeYears, getAgeStageInfo, renderFounderAvatarWithAge } from './avatars.js?v=22.0.0';
import {
  renderPrivateLifeSceneSVG,
  renderEmploymentSceneSVG,
  renderRealEstatePortfolioSceneSVG,
  renderClayDioramaBanner,
  getSeasonTheme
} from './scenes.js';
import { renderCapTablePieSVG, renderHistoryChartSVG } from './charts.js';
import { playTone, isSoundEnabled, toggleSound } from './audio.js';
import {
  ONBOARDING_STEPS,
  initEngagement,
  snapshotForEngagement,
  processEngagementAfterMonth,
  markEngagementFlag,
  isOnboardingDone,
  getCharacterTicker,
  goalProgress,
  getFlowMultiplier
} from './engagement.js';
import { describeFx } from './drama.js';
import {
  COMPANY_PHASES,
  PERK_TAGS,
  PERK_CATALOG,
  SYNERGIES,
  getActiveTagCounts,
  getActiveSynergies,
  getMentorAdvice,
  buyPerkWithFame
} from './progression.js';
import {
  LEGACY_UPGRADES,
  ALBUM_TROPHIES,
  loadDynasty,
  saveDynasty,
  buyLegacyUpgrade,
  applyDynastyBonusesToNewGame,
  recordRunInHallOfFame,
  syncAlbumFromState,
  getAlbumStats,
  getWeeklyChallenge,
  buildWelcomeBackNote,
  buildShareSummaryText,
  renderCareerCardDataUrl
} from './dynasty.js';
import {
  VICTORY_GOALS,
  getCalendarYear,
  getCurrentEra,
  recordFamilyTreeMember,
  evaluateVictoryGoal,
  ensureSectorOps,
  computeLogisticsMonthly,
  computeMiningMonthly,
  performSectorOpAction,
  getMarketCycle,
  getPrestigeLeague,
  claimFlashDeal,
  claimDailyCheckin
} from './expansions.js';
import {
  CURRENT_APP_VERSION,
  RELEASE_NOTES,
  shouldShowChangelogModal,
  markChangelogSeen
} from './changelog.js';
import {
  computeCreditRating,
  ensureMasterplan,
  toggleInsurance,
  activateEsop,
  toggleAutopilot,
  foundSubsidiary,
  executeHostileTakeover,
  runHighRiskDeal,
  claimWeeklyMission,
  localMpRequest
} from './masterplan.js';
import {
  installCrashGuard,
  recordCrashReport,
  getCrashLog,
  clearCrashLog,
  formatCrashReportForChat
} from './crashguard.js';
import {
  LIFESTYLES,
  HOME_UPGRADES,
  ROUTINES,
  PETS,
  HOBBIES,
  VACATIONS,
  LUXURY_ASSETS,
  BUCKET_LIST,
  PARENTING_STYLES,
  ensurePrivateDeep,
  computeHouseholdBudget,
  getPrivateAssetsValue,
  getHeirInheritanceBonuses,
  performPrivateDeepAction
} from './privatelife_deep.js';
import {
  WORLD_COUNTRIES,
  resolveCountryAndCity,
  WORLD_PROP_TYPES,
  TARGET_COMPANIES,
  MEGA_PROJECTS,
  ensureGlobalEmpire,
  buyWorldProperty,
  manageWorldProperty,
  investInCompany,
  mergeCompany,
  fundMegaProject,
  performFamilyInteraction
} from './global_empire.js';
import {
  LEGAL_FORMS_CATALOG,
  getLegalFormDef,
  switchLegalForm,
  ensureTaxOffice,
  runTaxOfficeAction,
  getNoraLegalFormAdvice
} from './legal_and_tax.js?v=22.0.0';
import {
  LIFE_RIBBONS,
  LICENSES_CATALOG,
  ensureBitlife,
  evaluateLifeRibbons,
  performBitlifeAction,
  ensureCraftOps,
  computeCraftMonthly,
  performCraftOpAction
} from './bitlife_pack.js?v=22.0.0';
import {
  getCountryProfile,
  ensureEmigrationState,
  calculateExitTax,
  startEmigrationCouncil,
  convinceFamilyEmigration,
  executeEmigration,
  cancelEmigrationPlan,
  ensureChildrenRoster,
  buildParentLegacyFromState,
  requestParentAllowance,
  hireTempWorker,
  endTempWorker,
  HARDWARE_TIERS,
  SOFTWARE_TIERS,
  getHardwareTier,
  getSoftwareTier,
  upgradeHardwareTier,
  upgradeSoftwareTier
} from './v18_realism.js?v=22.0.0';
import {
  RETRAINING_CATALOG,
  FORTBILDUNG_CATALOG,
  ensureQualifications,
  getQualificationInfo,
  checkSectorQualification,
  performRetraining,
  performFortbildung,
  switchSectorWithQualification,
  buildLiveLeaderboard
} from './v19_features.js?v=22.0.0';
import {
  FEEDBACK_CATEGORIES,
  loadSubmittedFeedback,
  saveFeedbackEntry,
  formatFeedbackText,
  submitFeedbackToServer
} from './feedback.js?v=22.0.0';
import {
  FINANCE_GLOSSARY,
  TUTORIAL_STEPS,
  STORY_CHAPTERS,
  RIVAL_ATTACKS,
  RIVAL_DEFENSES,
  GUILD_CATALOG,
  ensureV22State,
  isPlainMode,
  isBeginnerMode,
  labelPlain,
  getGuildBonuses,
  getCurrentStoryChapter,
  claimStoryChapter,
  runRivalAttack,
  activateRivalDefense,
  joinGuild,
  contributeGuildProject
} from './v22_onboarding_rivals.js?v=22.0.0';
const THEME_KEY = 'gruenderwerk_theme_v1';
function loadDarkMode() {
  try { return localStorage.getItem(THEME_KEY) === 'dark'; } catch { return false; }
}
function saveDarkMode(val) {
  try { localStorage.setItem(THEME_KEY, val ? 'dark' : 'light'); } catch {}
}

const STORAGE_KEY = 'gruenderwerk_save_v6';
const urlParams = new URLSearchParams(window.location.search);

const ui = {
  screen: 'start',
  archIndex: 0,
  ideaSectorFilter: 'all',
  selectedFinancingMode: 'balanced',
  showGroupBox: Boolean(urlParams.get('gruppe')),
  serialBonusNext: 0,
  emigrateTarget: 'ch',
  emigrateCompanyMode: 'move',
  feedbackDraft: { category: 'extension', rating: 5, author: '', text: '' },
  setup: {
    founderName: 'Alex',
    mode: 'ceo',
    sideHustle: false,
    ultimateLifePath: false,
    lifecycleDifficulty: 'realistic',
    groupCode: (urlParams.get('gruppe') || '').trim().toUpperCase(),
    ideaId: STARTUP_IDEAS[0].id,
    companyName: STARTUP_IDEAS[0].defaultCompany,
    hardwareTier: 0,
    softwareTier: 0,
    bpStepIdx: 0,
    bpScore: 0,
    bpFeedback: null,
    bpEffects: {
      chosenPrice: null,
      bpDemandBonus: 0,
      bpKnowledge: 0,
      bpHype: 0,
      bpDevPenalty: 0,
      bpChurnBonus: 0,
      sixMonthGoal: 45
    },
    victoryGoal: 'sandbox',
    planGrade: 'A',
    bankGrant: 12000
  },
  game: null,
  elevatorFloor: 1,
  elevatorMoving: false,
  peopleRoleFilter: 'all',
  selectedEmpId: null,
  showNovaModal: false,
  showQuitConfirmModal: false,
  editingProfile: false,
  roomBubbleOverride: null,
  hideBubble: false,
  inspectContractDeal: null,
  modal: null,
  glossaryKey: 'startup',
  leaderboardEntries: [],
  scoreSubmitted: false,
  dynasty: loadDynasty(),
  welcomeBack: null,
  lastEarnedLegacy: 0,
  darkMode: loadDarkMode(),
  lbFilter: 'global',
  lastCrash: null,
  privTab: 'home',
  worldTab: 'map',
  worldRegion: 'de',
  worldCity: 'berlin',
  mp: {
    token: (() => { try { return localStorage.getItem('gruenderwerk_mp_token_v1') || ''; } catch { return ''; } })(),
    user: null,
    coops: [],
    users: [],
    activeChannel: 'global',
    messages: [],
    authMode: 'login',
    error: '',
    mode: 'checking',
    serverUrl: (() => { try { return localStorage.getItem('gruenderwerk_mp_server_v1') || ''; } catch { return ''; } })()
  },
  deferredInstallPrompt: null,
  update: {
    checking: false,
    applying: false,
    checkedOnce: false,
    serverSupported: false,
    online: false,
    installMode: 'pwa',
    currentVersion: '22.0.0',
    latestVersion: '22.0.0',
    localSha: null,
    latestSha: null,
    latestCommitMsg: null,
    updateAvailable: false,
    updateCommand: 'npm.cmd install -g https://github.com/nicolasb-wq/Gr-nderwerk/archive/refs/heads/main.tar.gz --force',
    statusMessage: null
  },
  customModels: {
    scanning: false,
    exists: false,
    dir: 'C:\\Users\\nicol\\Gruenderwerk-3D',
    zipsExtracted: 0,
    models: [],
    error: ''
  },
  toast: null,
  toastTimer: null
};

async function scanCustom3DModels() {
  ui.customModels.scanning = true;
  ui.customModels.error = '';
  render();
  try {
    const res = await fetch('./api/models/scan', { cache: 'no-store' });
    if (!res.ok) throw new Error('Lokaler Modell-Server nicht erreichbar (nur über Desktop-App/Node-Server verfügbar).');
    const data = await res.json();
    Object.assign(ui.customModels, {
      scanning: false,
      exists: Boolean(data.exists),
      dir: data.dir || ui.customModels.dir,
      zipsExtracted: Number(data.zipsExtracted || 0),
      models: Array.isArray(data.models) ? data.models : [],
      error: data.exists ? '' : `Ordner "${data.dir}" wurde nicht gefunden.`
    });
  } catch (err) {
    ui.customModels.scanning = false;
    ui.customModels.error = err.message;
  }
  render();
}

async function clearAppCachesAndReload() {
  try {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    }
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map((r) => r.unregister()));
    }
  } catch {
    // ignore
  }
  const url = new URL(window.location.href);
  url.searchParams.set('updated', String(Date.now()));
  window.location.replace(url.toString());
}

async function checkForAppUpdates(silent = false) {
  if (ui.update.checking) return;
  ui.update.checking = true;
  if (!silent) {
    ui.update.statusMessage = '🔍 Prüfe auf neue Version auf GitHub...';
    render();
  }
  try {
    const res = await fetch('./api/update/status', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      Object.assign(ui.update, {
        checkedOnce: true,
        serverSupported: true,
        online: Boolean(data.online),
        installMode: data.installMode || 'npm',
        currentVersion: data.currentVersion || '7.0.0',
        latestVersion: data.latestVersion || data.currentVersion || '7.0.0',
        localSha: data.localSha || null,
        latestSha: data.latestSha || null,
        latestCommitMsg: data.latestCommitMsg || null,
        updateAvailable: Boolean(data.updateAvailable),
        updateCommand: data.updateCommand || 'npm install -g github:nicolasb-wq/Gr-nderwerk',
        statusMessage: !data.online
          ? '⚠️ Keine Internetverbindung zur Update-Prüfung.'
          : data.updateAvailable
            ? `✨ Neue Version verfügbar: v${data.latestVersion}${data.latestSha ? ` (${data.latestSha})` : ''}!`
            : `✅ Du nutzt bereits die aktuellste Version (v${data.currentVersion})!`
      });
      ui.update.checking = false;
      render();
      return;
    }
  } catch {
    // Fallback für statisches Hosting (GitHub Pages / PWA)
  }

  try {
    const remoteRes = await fetch(
      `https://raw.githubusercontent.com/nicolasb-wq/Gr-nderwerk/main/package.json?t=${Date.now()}`,
      { cache: 'no-store' }
    );
    if (remoteRes.ok) {
      const pkg = await remoteRes.json();
      const latest = String(pkg.version || ui.update.currentVersion);
      const avail = latest !== ui.update.currentVersion;
      Object.assign(ui.update, {
        checkedOnce: true,
        serverSupported: false,
        online: true,
        installMode: 'pwa',
        latestVersion: latest,
        updateAvailable: avail,
        statusMessage: avail
          ? `✨ Neue Web-/App-Version v${latest} verfügbar! Klicke auf „Jetzt aktualisieren“.`
          : `✅ Du spielst bereits auf dem aktuellen Stand (v${ui.update.currentVersion})!`
      });
    } else {
      ui.update.checkedOnce = true;
      ui.update.statusMessage = '⚠️ Konnte GitHub gerade nicht erreichen.';
    }
  } catch {
    ui.update.checkedOnce = true;
    ui.update.statusMessage = '⚠️ Offline — Update-Prüfung aktuell nicht möglich.';
  }
  ui.update.checking = false;
  render();
}

async function applyAppUpdate() {
  if (ui.update.applying) return;
  saveGame();
  ui.update.applying = true;
  ui.update.statusMessage = '⬇️ Lade & installiere Update von GitHub... (kann einige Sekunden dauern)';
  render();

  if (ui.update.serverSupported) {
    try {
      const res = await fetch('./api/update/apply', { method: 'POST' });
      const data = await res.json();
      if (res.ok && data.ok) {
        ui.update.statusMessage = data.message || '✅ Update installiert — lade Spiel neu...';
        showToast('✅ Update erfolgreich! App wird neu geladen...');
        render();
        setTimeout(() => clearAppCachesAndReload(), 1100);
        return;
      }
      ui.update.applying = false;
      ui.update.statusMessage = data.output
        ? `${data.message || '❌ Update fehlgeschlagen.'} (${String(data.output).slice(0, 220)})`
        : data.message || '❌ Update fehlgeschlagen — nutze bitte den Terminal-Befehl unten.';
      render();
      return;
    } catch {
      ui.update.applying = false;
      ui.update.statusMessage = '❌ Verbindung zum lokalen Server unterbrochen. Führe im Terminal aus: ' + ui.update.updateCommand;
      render();
      return;
    }
  }

  // PWA / GitHub Pages: Cache leeren & neueste Version neu laden
  showToast('🔄 Leere Cache & lade neueste Version...');
  setTimeout(() => clearAppCachesAndReload(), 500);
}

const isEmbeddedItch = (() => {
  try { return window.self !== window.top || /itch\.zone|itch\.io/i.test(location.hostname || ''); } catch { return true; }
})();
if (!isEmbeddedItch && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

const MP_TOKEN_KEY = 'gruenderwerk_mp_token_v1';
const MP_SERVER_KEY = 'gruenderwerk_mp_server_v1';
async function mpApi(path, opts = {}) {
  const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
  if (ui.mp.token) headers['X-Auth-Token'] = ui.mp.token;
  const base = ui.mp.serverUrl ? `${ui.mp.serverUrl.replace(/\/+$/, '')}/api/mp` : './api/mp';
  try {
    const res = await fetch(`${base}${path}`, { ...opts, headers });
    const ct = res.headers.get('content-type') || '';
    if (ct.includes('application/json')) {
      const data = await res.json();
      ui.mp.mode = 'online';
      return data;
    }
  } catch {
    // Kein Online-Server aktiv -> nahtloser lokaler Mehrspieler-Modus (Multi-Tab / Offline)
  }
  ui.mp.mode = 'local';
  return localMpRequest(path, { method: opts.method || 'GET', body: opts.body, token: ui.mp.token });
}
async function syncMpProfile() {
  if (!ui.mp.token) return;
  const data = await mpApi('/me');
  if (data.ok) {
    ui.mp.user = data.user;
    ui.mp.coops = data.coops || [];
    ui.mp.users = data.users || [];
    render();
  } else if (data.status === 401) {
    ui.mp.token = '';
    try { localStorage.removeItem(MP_TOKEN_KEY); } catch {}
  }
}
async function loadMpMessages(channel = ui.mp.activeChannel || 'global') {
  if (!ui.mp.token) return;
  ui.mp.activeChannel = channel;
  const data = await mpApi(`/messages?channel=${encodeURIComponent(channel)}`);
  if (data.ok) {
    ui.mp.messages = data.messages || [];
    render();
  }
}

installCrashGuard({
  getContext: () => ({ version: CURRENT_APP_VERSION, screen: ui.screen, view: ui.game?.view || '' }),
  onCrash: (rep) => {
    ui.lastCrash = rep;
    try { showToast(`🚨 Fehler abgefangen: ${rep.message.slice(0, 70)}`); } catch {}
  }
});

window.addEventListener('load', () => {
  checkForAppUpdates(true);
  syncMpProfile();
  if (shouldShowChangelogModal()) {
    ui.modal = 'changelog';
    markChangelogSeen();
    render();
  }
  setTimeout(() => {
    if (ui.screen === 'play') showToast('☕ Kurze Pause? Du spielst schon 45 Minuten — trink gern einen Schluck Wasser!');
  }, 45 * 60 * 1000);
});

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  ui.deferredInstallPrompt = e;
  render();
});

function saveGame() {
  if (!ui.game) return;
  ui.game.lastSavedAt = Date.now();
  syncAlbumFromState(ui.game, ui.dynasty);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ui.game));
  } catch {
    // ignore
  }
}

function loadGame() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('gruenderwerk_save_v5');
    if (!raw) return null;
    const g = JSON.parse(raw);
    if (g && (g.version === 6 || g.version === 5) && g.companyName) return ensureV6State(g);
  } catch {
    return null;
  }
  return null;
}

function clearSavedGame() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem('gruenderwerk_save_v5');
  } catch {
    // ignore
  }
}

function showToast(msg) {
  ui.toast = msg;
  const live = document.getElementById('live-announcer');
  if (live) live.textContent = msg;
  if (ui.toastTimer) clearTimeout(ui.toastTimer);
  ui.toastTimer = setTimeout(() => {
    ui.toast = null;
    render();
  }, 3400);
}

function spawnConfetti() {
  const emojis = ['✨', '🚀', '🎉', '⭐', '💎', '🌿'];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.textContent = emojis[i % emojis.length];
    el.style.left = `${8 + Math.random() * 84}vw`;
    el.style.animationDuration = `${1.3 + Math.random() * 0.9}s`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2300);
  }
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function lex(key, label) {
  return `<button type="button" class="lex-term" data-action="open-lex" data-key="${esc(key)}">${esc(label)}</button>`;
}

const LOCAL_LB_KEY = 'gruenderwerk_local_leaderboard_v1';

function readLocalLeaderboard(groupCode = '') {
  try {
    const arr = JSON.parse(localStorage.getItem(LOCAL_LB_KEY) || '[]');
    if (!Array.isArray(arr)) return [];
    const filtered = groupCode ? arr.filter((e) => (e.groupCode || '') === groupCode) : arr;
    return filtered.sort((a, b) => (b.finalScore || 0) - (a.finalScore || 0)).slice(0, 25);
  } catch {
    return [];
  }
}

async function fetchLeaderboard(groupCode = '') {
  try {
    const q = groupCode ? `?gruppe=${encodeURIComponent(groupCode)}` : '';
    const res = await fetch(`./api/leaderboard${q}`);
    if (res.ok) {
      const data = await res.json();
      ui.leaderboardEntries = data.entries || [];
      return;
    }
  } catch {
    // Statisches Hosting (z. B. GitHub Pages): Lokale Bestenliste nutzen!
  }
  ui.leaderboardEntries = readLocalLeaderboard(groupCode);
}

async function submitScoreOnce(force = false) {
  if (!ui.game || (ui.scoreSubmitted && !force)) return;
  ui.scoreSubmitted = true;
  const m = computeMetrics(ui.game);
  const dip = buildFounderDiploma(ui.game);
  const payload = {
    companyName: ui.game.companyName,
    founderName: ui.game.founderName,
    archetype: ui.game.archetypeId,
    mode: ui.game.mode,
    groupCode: ui.game.groupCode,
    monthsSurvived: ui.game.month,
    founderWealth: m.totalFounderWealth,
    impactMultiplier: m.impactMultiplier,
    finalScore: m.gruenderWerkIndex,
    rankTitle: dip.rankTitle,
    username: ui.mp.user?.displayName || ui.game.founderName,
    ideaId: ui.game.ideaId,
    league: getPrestigeLeague(m.gruenderWerkIndex).label
  };
  try {
    const arr = readLocalLeaderboard('');
    arr.push(payload);
    localStorage.setItem(LOCAL_LB_KEY, JSON.stringify(arr.slice(0, 50)));
  } catch {
    // ignore
  }
  try {
    await fetch('./api/leaderboard', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  } catch {
    // ignore in static hosting
  }
  await fetchLeaderboard(ui.game.groupCode);
  render();
}

// ==================== 1. START SCREEN ====================
function renderStartScreen() {
  const saved = loadGame();
  const arch = FOUNDER_ARCHETYPES[ui.archIndex];
  const nextArch = FOUNDER_ARCHETYPES[(ui.archIndex + 1) % FOUNDER_ARCHETYPES.length];

  return `
    <div class="start-screen">
      <div class="start-bg-photo" aria-hidden="true"></div>
      <div class="start-bg-veil" aria-hidden="true"></div>

      <main class="start-layout">
        <section>
          <div class="rocket-app-icon" aria-hidden="true">🏛️</div>
          <h1 class="start-brand-title">GründerWerk</h1>
          <p class="start-subtitle">Unternehmens-, Immobilien-, Steuer- &amp; Lebens-Simulation</p>

          <p class="start-copy">
            Gründe ein Tech- oder <strong>Immobilien-Startup</strong>, starte auf Wunsch aus dem ${lex('nebenerwerb', 'Angestelltenverhältnis')},
            gestalte dein <strong>Privatleben</strong> (Wohnen, Beziehung, Auto, Familie) und lass dir von <strong>Assistentin Nora</strong> Aufgaben abnehmen.<br/>
            Dein Gesamtindex = 💰 Vermögen × 🌍 ${lex('impact', 'Gemeinwohl')}.
          </p>

          <div class="info-pills-stack">
            <div class="glass-info-pill">🏘️ <strong>Immobilien-Unternehmen:</strong> vvGmbH/Holding, Objekt-Ankauf, GEG/KfW &amp; 5-Phasen-Bauträger</div>
            <div class="glass-info-pill">🧭 <strong>Maßgeschneiderte Schritte:</strong> Werkstatt, Rechtsform, Räume &amp; Rollen passen sich dem Startup an</div>
            <div class="glass-info-pill">🏡 <strong>Privat, Job &amp; Nora:</strong> Hauptberuf, Eigenheim, Ehegattensplitting &amp; KI-Stabschefin</div>
          </div>

          <div style="margin-top:12px;display:flex;gap:9px;flex-wrap:wrap;align-items:center;">
            <button
              type="button"
              class="btn-soft"
              style="${ui.update.updateAvailable ? 'border-color:#059669;background:#ecfdf5;color:#047857;box-shadow:var(--shadow-soft);' : 'background:#ffffff;box-shadow:var(--shadow-soft);'}"
              data-action="open-update-modal"
            >
              ${
                ui.update.updateAvailable
                  ? `⬆️ Update verfügbar (v${esc(ui.update.latestVersion)}) — Jetzt aktualisieren!`
                  : `🔄 Updates prüfen (v${esc(ui.update.currentVersion)})`
              }
            </button>
            <button type="button" class="btn-soft" style="border-color:#d97706;color:#92400e;background:#fffbeb;box-shadow:var(--shadow-soft);" data-action="open-modal" data-modal="dynasty">
              🏛️ Dynastie &amp; Album (${getAlbumStats(ui.dynasty).done}/${getAlbumStats(ui.dynasty).total} · ✨ ${ui.dynasty.legacyPoints || 0})
            </button>
            <button type="button" class="btn-soft" style="border-color:#4f46e5;color:#3730a3;background:#eef2ff;box-shadow:var(--shadow-soft);" data-action="open-modal" data-modal="multiplayer">
              🌐 ${ui.mp.user ? `${esc(ui.mp.user.avatar)} ${esc(ui.mp.user.displayName)} · Koop (${ui.mp.coops.length})` : 'Multiplayer & Konto'}
            </button>
            <button type="button" class="btn-soft" style="border-color:#0284c7;color:#0369a1;background:#f0f9ff;box-shadow:var(--shadow-soft);" data-action="open-modal" data-modal="feedback">
              💬 Feedback &amp; Erweiterungs-Ideen
            </button>
            <button type="button" class="btn-soft" style="border-color:#059669;color:#047857;background:#ecfdf5;box-shadow:var(--shadow-soft);" data-action="open-leaderboard">
              🏆 Bestenliste
            </button>
            <button type="button" class="btn-soft" data-action="open-modal" data-modal="changelog">
              ✨ Neu in v${CURRENT_APP_VERSION}
            </button>
            <button type="button" class="btn-soft" style="border-color:#0284c7;color:#0369a1;" data-action="quick-start-now">
              ⚡ 1-Klick-Schnellstart
            </button>
            ${
              ui.deferredInstallPrompt
                ? `<button type="button" class="btn-soft" style="border-color:var(--brand-indigo);color:var(--brand-indigo);background:#ffffff;box-shadow:var(--shadow-soft);" data-action="install-pwa">
                    📲 Als Desktop-App installieren
                  </button>`
                : ''
            }
          </div>
          ${(() => {
            const wc = getWeeklyChallenge();
            return `<div class="weekly-card">
              <div>
                <span class="weekly-badge">📅 WÖCHENTLICHE HERAUSFORDERUNG · ${esc(wc.code)}</span>
                <div style="font-weight:800;font-size:0.95rem;margin-top:3px;">${esc(wc.title)}</div>
                <div style="font-size:0.78rem;color:var(--text-muted);">${esc(wc.desc)} · Branche: ${esc(wc.ideaName)}</div>
              </div>
              <button type="button" class="btn-soft" style="border-color:#7c3aed;color:#6d28d9;white-space:nowrap;" data-action="start-weekly-challenge">⚔️ Starten</button>
            </div>`;
          })()}

          ${
            saved && !saved.gameOver
              ? `
            <div style="margin-top:14px;max-width:465px;background:#ffffff;border:2px solid #059669;border-radius:16px;padding:11px 15px;display:flex;justify-content:space-between;align-items:center;gap:10px;box-shadow:var(--shadow-soft);">
              <div style="font-size:0.84rem;">
                <strong>💾 Aktives Spiel: ${esc(saved.companyName)}</strong><br/>
                <span style="color:var(--text-muted);">Monat ${saved.month} · Firma ${formatEUR(saved.cash)} · Privat ${formatEUR(saved.privateLife.savings)}</span>
              </div>
              <button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="resume-saved">▶️ Weiter</button>
            </div>`
              : ''
          }
        </section>

        <section class="setup-card" aria-label="Neues Spiel konfigurieren">
          <h2>Neues Spiel starten ${ui.serialBonusNext > 0 ? `<span class="rank-badge">+${formatEUR(ui.serialBonusNext)} Erfahrungs-Bonus!</span>` : ''}</h2>
          <p class="setup-sub">Drei Schritte bis zum Start in dein Unternehmerleben.</p>

          <div class="step-label"><span class="step-num">1</span> Dein Name:</div>
          <input id="inp-boss-name" class="clean-input" value="${esc(ui.setup.founderName)}" maxlength="26" />

          <div class="step-label" style="margin-top:10px;"><span class="step-num">🎯</span> Spielziel wählen:</div>
          <div class="victory-grid">
            ${VICTORY_GOALS.map((vg) => `<button type="button" class="victory-chip ${ui.setup.victoryGoal === vg.id ? 'active' : ''}" data-action="select-victory-goal" data-goal="${vg.id}" title="${esc(vg.desc)}">${vg.icon} ${esc(vg.name)}</button>`).join('')}
          </div>

          <div class="step-label"><span class="step-num">2</span> Deine Gründer-Persönlichkeit (${ui.archIndex + 1}/9):</div>
          <div class="carousel-row">
            <button type="button" class="carousel-nav" data-action="prev-arch" aria-label="Vorherige Persönlichkeit">‹</button>
            <div class="archetype-showcase">
              <div class="arch-card">
                <div class="arch-avatar-box">${renderCharacterAvatar(arch.id, arch.emoji, arch.bg)}</div>
                <strong style="font-size:0.94rem;display:block;">${esc(arch.name)}</strong>
                <div style="font-size:0.76rem;color:var(--text-body);margin-top:2px;">${esc(arch.tagline)}</div>
                <div style="font-size:0.7rem;color:var(--brand-indigo);font-weight:700;margin-top:4px;">${esc(arch.perks[0])} · ${esc(arch.perks[1])}</div>
              </div>
              <button type="button" class="arch-peek" data-action="next-arch" title="Nächste Persönlichkeit">
                <div class="arch-avatar-box">${renderCharacterAvatar(nextArch.id, nextArch.emoji, nextArch.bg)}</div>
                <strong style="font-size:0.8rem;display:block;">${esc(nextArch.name)}</strong>
                <div style="font-size:0.69rem;color:var(--text-muted);margin-top:2px;">${esc(nextArch.tagline)}</div>
              </button>
            </div>
            <button type="button" class="carousel-nav" data-action="next-arch" aria-label="Nächste Persönlichkeit">›</button>
          </div>

          <div class="step-label"><span class="step-num">3</span> Spielmodus:</div>
          <div class="mode-duo">
            <button type="button" class="mode-choice ${ui.setup.mode === 'casual' ? 'active-casual' : ''}" data-action="pick-mode" data-mode="casual">
              <strong style="display:block;font-size:0.92rem;">🚀 Direktstart</strong>
              <span style="font-size:0.75rem;color:var(--text-body);">Sofort loslegen und Hauptquartier, Immobilien &amp; Privatleben entdecken.</span>
            </button>
            <button type="button" class="mode-choice ${ui.setup.mode === 'ceo' ? 'active-ceo' : ''}" data-action="pick-mode" data-mode="ceo">
              <strong style="display:block;font-size:0.92rem;">🎓 Vorstands-Modus</strong>
              <span style="font-size:0.75rem;color:var(--text-body);">Mit 6-stufiger Finanzplan-Werkstatt, Förderkredit, Handelsregister &amp; Urkunde.</span>
            </button>
          </div>

          <button type="button" class="sidehustle-toggle ${ui.setup.ultimateLifePath ? 'on' : ''}" style="border-color:${ui.setup.ultimateLifePath ? '#059669' : '#a7f3d0'};background:${ui.setup.ultimateLifePath ? '#ecfdf5' : '#f8fafc'};" data-action="toggle-ultimate-life">
            <span>🌱 <strong>Ultimativer Lebens- &amp; Startup-Weg (Optional · Start mit 14):</strong> Schule, Elternhaus, Nebenjobs, Jugend-Startup, 13 moderne Wunschberufe, Familie, Rente &amp; komplettes Leben!</span>
            <span>${ui.setup.ultimateLifePath ? '✅' : '○'}</span>
          </button>

          ${
            ui.setup.ultimateLifePath
              ? `
            <div style="margin-top:8px;padding:10px 12px;border-radius:14px;background:#f5f3ff;border:1.5px solid #c4b5fd;">
              <div style="font-size:0.78rem;font-weight:800;color:var(--brand-indigo);margin-bottom:6px;">🎚️ Schwierigkeitsmodus für dein komplettes Leben:</div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
                ${LIFECYCLE_DIFFICULTIES.map(
                  (d) => `
                  <button type="button" class="mode-choice ${ui.setup.lifecycleDifficulty === d.id ? 'active-casual' : ''}" style="padding:7px 8px;text-align:left;" data-action="pick-lc-diff" data-diff="${d.id}" title="${esc(d.desc)}">
                    <strong style="display:block;font-size:0.78rem;">${esc(d.name.split(' ')[0])} ${esc(d.short)}</strong>
                    <span style="font-size:0.66rem;color:var(--text-muted);">${d.id === 'relaxed' ? 'Milde Folgen' : d.id === 'hardcore' ? 'Echtes Risiko' : 'Ausgewogen'}</span>
                  </button>`
                ).join('')}
              </div>
            </div>
            <button type="button" class="btn-cta" style="background:linear-gradient(135deg,#059669,#10b981);" data-action="start-ultimate-life">🌱 Mit 14 Jahren im Elternhaus starten →</button>`
              : `
            <button type="button" class="sidehustle-toggle ${ui.setup.sideHustle ? 'on' : ''}" data-action="toggle-sidehustle">
              <span>💼 Ich bin angestellt – erst mal nebenbei im Hauptberuf gründen (15.000 € Erspartes, festes Gehalt, Chef-Genehmigung &amp; Teilzeit/Abfindung)</span>
              <span>${ui.setup.sideHustle ? '✅' : '○'}</span>
            </button>
            <button type="button" class="btn-cta" data-action="go-ideas">🚀 Geschäftsmodell wählen →</button>`
          }

          <div style="margin-top:10px;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:0.78rem;">
            <button type="button" class="lex-term" data-action="start-weekly-challenge">
              🏆 Wochen-Meisterschaft (${esc(WEEKLY_CHALLENGE.companyName)})
            </button>
            <button type="button" class="lex-term" data-action="toggle-group-box">
              🏫 Gruppen-Code &amp; Rangliste
            </button>
          </div>

          ${
            ui.showGroupBox
              ? `
            <div style="margin-top:8px;display:flex;gap:8px;align-items:center;">
              <input id="inp-group-code" class="clean-input" style="padding:7px 11px;font-size:0.84rem;" placeholder="Gruppen-Code z. B. GW-2026" value="${esc(ui.setup.groupCode)}" />
              <button type="button" class="btn-soft" data-action="random-group">🎲</button>
              <button type="button" class="btn-soft" data-action="open-leaderboard">🏆 Liste</button>
            </div>`
              : ''
          }
        </section>
      </main>
    </div>
  `;
}

// ==================== 2. GESCHÄFTSMODELL-AUSWAHL (INKL. 2 IMMOBILIEN-STARTUPS!) ====================
function renderDots(count) {
  return `<span class="dots">${[1, 2, 3, 4, 5].map((n) => `<span class="dot-pip ${n <= count ? 'filled' : ''}"></span>`).join('')}</span>`;
}

function renderIdeasScreen() {
  const filteredIdeas = STARTUP_IDEAS.filter((idea) => {
    if (ui.ideaSectorFilter === 'immo') return isRealEstateSector(idea.id);
    if (ui.ideaSectorFilter === 'hw') return getSectorType(idea.id) === 'hardware_green';
    if (ui.ideaSectorFilter === 'saas') return getSectorType(idea.id) === 'software_saas';
    return true;
  });

  const sectorBadgeFor = (idea) => {
    if (idea.id === 'immo-bestand') return '🏘️ vvGmbH · Bestands-Portfolio & AfA';
    if (idea.id === 'immo-dev') return '🏗️ 5-Phasen-Bauträger · MaBV & KfW';
    if (idea.id === 'proptech-living') return '🏭 Gewerbe-Konversion & Quartier';
    if (getSectorType(idea.id) === 'hardware_green') return `⚙️ Serien-Fertigung · ${idea.fairPrice} €/M.`;
    return `💻 SaaS-Plattform · ${idea.fairPrice} €/M.`;
  };

  const selectedIdea = STARTUP_IDEAS.find((i) => i.id === ui.setup.ideaId) || STARTUP_IDEAS[0];
  const selLabels = getSectorLabels(selectedIdea.id);

  return `
    <main class="wizard-wrap">
      <div class="wizard-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <h1 style="margin:0;font-size:1.68rem;">Welches Unternehmen gründest du, ${esc(ui.setup.founderName)}?</h1>
            <p style="margin:4px 0 0;color:var(--text-muted);font-size:0.9rem;">
              Gründungsschritte, Rechtsformen, Hauptquartier-Räume, Fachrollen und Kennzahlen passen sich automatisch an deine Branche an!
            </p>
          </div>
          <button type="button" class="btn-soft" data-action="back-start">← Zurück</button>
        </div>

        <div class="sector-filter-bar" role="tablist" aria-label="Branchenfilter">
          <button type="button" class="btn-soft" style="${ui.ideaSectorFilter === 'all' ? 'background:var(--brand-indigo);color:#fff;' : ''}" data-action="filter-idea-sector" data-sec="all">Alle (${STARTUP_IDEAS.length})</button>
          <button type="button" class="btn-soft" style="${ui.ideaSectorFilter === 'immo' ? 'background:#059669;color:#fff;border-color:#059669;' : ''}" data-action="filter-idea-sector" data-sec="immo">🏘️ Immobilien-Unternehmen (3)</button>
          <button type="button" class="btn-soft" style="${ui.ideaSectorFilter === 'hw' ? 'background:var(--brand-indigo);color:#fff;' : ''}" data-action="filter-idea-sector" data-sec="hw">⚙️ Produktion &amp; GreenTech (4)</button>
          <button type="button" class="btn-soft" style="${ui.ideaSectorFilter === 'saas' ? 'background:var(--brand-indigo);color:#fff;' : ''}" data-action="filter-idea-sector" data-sec="saas">💻 Software &amp; KI (5)</button>
        </div>

        <div style="margin-top:12px;display:flex;justify-content:space-between;gap:12px;align-items:center;flex-wrap:wrap;background:var(--surface-soft);padding:11px 15px;border-radius:14px;">
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
            <label for="inp-company-name" style="font-weight:700;font-size:0.88rem;">🏷️ Firmenname:</label>
            <input id="inp-company-name" class="clean-input" style="max-width:260px;padding:7px 12px;" value="${esc(ui.setup.companyName)}" maxlength="28" />
          </div>
          <div style="font-size:0.79rem;color:var(--text-body);">
            🧭 <strong>Angepasster Pfad für ${esc(selectedIdea.name)}</strong> <span class="rank-badge" style="margin-left:4px;">${esc(getQualificationInfo(selectedIdea.id).badge)}</span>:
            ${
              selLabels.isImmo
                ? 'Immobilien-Kalkulation (Faktor/DSCR) · Notar-Wahl (vvGmbH / Holding / Bauträger-GmbH) · +235.000 € Objekt-EK-Pool'
                : getSectorType(selectedIdea.id) === 'hardware_green'
                  ? 'Stücklisten- & Serienfertigungs-Werkstatt · Ingenieur- & Serviceteam · Forschungszulage'
                  : 'SaaS-Unit-Economics · Produktlabor & Kanal-Steuerpult · VC-Skalierung'
            }
          </div>
        </div>

        <div class="ideas-grid">
          ${filteredIdeas
            .map(
              (idea) => `
            <button type="button" class="idea-card ${ui.setup.ideaId === idea.id ? 'selected' : ''}" data-action="select-idea" data-id="${idea.id}">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:6px;">
                <strong style="font-size:0.98rem;">${idea.emoji} ${esc(idea.name)}</strong>
                <span style="font-size:0.71rem;font-weight:800;color:${idea.isRealEstateStartup ? '#059669' : 'var(--brand-indigo)'};">
                  ${sectorBadgeFor(idea)}
                </span>
              </div>
              <p style="font-size:0.78rem;color:var(--text-body);margin:6px 0 8px;">${esc(idea.desc)}</p>
              <div class="dot-row"><span>Kapitalbedarf</span> ${renderDots(idea.ratings.kosten)}</div>
              <div class="dot-row"><span>Skalierbarkeit</span> ${renderDots(idea.ratings.wachstum)}</div>
              <div class="dot-row"><span>Gemeinwohl</span> ${renderDots(idea.ratings.impact)}</div>
              <div class="dot-row"><span>Marktrisiko</span> ${renderDots(idea.ratings.risiko)}</div>
            </button>`
            )
            .join('')}
        </div>

        <div style="margin-top:20px;display:flex;justify-content:flex-end;">
          <button type="button" class="btn-cta" style="max-width:360px;margin:0;" data-action="confirm-idea">
            ${
              ui.setup.mode === 'ceo'
                ? isRealEstateSector(selectedIdea.id)
                  ? '🏛️ Weiter zur Immobilien-Prüfung (6 Schritte) →'
                  : '🎓 Weiter zur Branchen-Werkstatt (6 Schritte) →'
                : '🚀 Direkt gründen & starten!'
            }
          </button>
        </div>
      </div>
    </main>
  `;
}

// ==================== 3. BRANCHENSPEZIFISCHE WERKSTATT ====================
function renderWorkshopScreen() {
  const idea = STARTUP_IDEAS.find((i) => i.id === ui.setup.ideaId) || STARTUP_IDEAS[0];
  const steps = getSectorBusinessPlanSteps(idea);
  const current = steps[ui.setup.bpStepIdx];
  const sectorTitle = isRealEstateSector(idea.id)
    ? '🏘️ Immobilien-Ankaufs- & Bankenprüfung'
    : getSectorType(idea.id) === 'hardware_green'
      ? '⚙️ Serien- & Fertigungs-Werkstatt'
      : '💻 SaaS- & Plattform-Werkstatt';

  return `
    <main class="wizard-wrap" style="max-width:820px;">
      <div class="wizard-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <span style="font-size:0.8rem;font-weight:800;color:${isRealEstateSector(idea.id) ? '#059669' : 'var(--brand-indigo)'};text-transform:uppercase;">
            ${sectorTitle} · ${esc(current.title)}
          </span>
          <span style="font-size:0.8rem;color:var(--text-muted);">
            ${
              isRealEstateSector(idea.id)
                ? '🏦 +235.000 € Objekt-Eigenkapitalpool bei Freigabe'
                : ui.setup.sideHustle
                  ? '💼 Nebenerwerbs-Start'
                  : '👵 Familien-Startkapital: 5.000 €'
            }
          </span>
        </div>
        <div class="mini-progress" style="height:8px;margin-top:9px;">
          <span style="width:${((ui.setup.bpStepIdx + 1) / steps.length) * 100}%;background:${isRealEstateSector(idea.id) ? '#059669' : 'var(--brand-indigo)'};"></span>
        </div>
        <div class="advisor-banner">
          <div class="advisor-portrait">${renderCharacterAvatar('kanzlei', '🏛️', '#e0e7ff')}</div>
          <div>
            <strong style="display:block;font-size:0.94rem;">Dr. Henrik Thaler · ${isRealEstateSector(idea.id) ? 'Immobilienfinanzierung, Steuerrecht & Kreditausschuss' : 'Kanzlei & Förderbank'}</strong>
            <p style="margin:5px 0 0;font-size:0.96rem;">${esc(current.question)}</p>
          </div>
        </div>
        ${
          ui.setup.bpFeedback
            ? `
          <div style="background:#f0fdf4;border:2px solid #059669;border-radius:16px;padding:15px 18px;">
            <strong style="color:#065f46;">💡 Einschätzung:</strong>
            <p style="margin:6px 0 12px;">${esc(ui.setup.bpFeedback)}</p>
            <button type="button" class="btn-cta" style="margin:0;max-width:220px;padding:10px 16px;" data-action="next-bp-step">Weiter →</button>
          </div>`
            : `<div class="bp-options-stack">${current.options.map((opt, idx) => `<button type="button" class="bp-option-btn" data-action="answer-bp" data-idx="${idx}"><strong style="font-size:0.98rem;display:block;">${esc(opt.label)}</strong><span style="font-size:0.84rem;color:var(--text-body);">${esc(opt.desc)}</span></button>`).join('')}</div>`
        }
      </div>
    </main>
  `;
}

function renderBankResultScreen() {
  const idea = STARTUP_IDEAS.find((i) => i.id === ui.setup.ideaId) || STARTUP_IDEAS[0];
  return `
    <main class="wizard-wrap" style="max-width:700px;">
      <div class="wizard-card" style="text-align:center;">
        <div style="width:96px;height:96px;margin:0 auto 12px;border-radius:22px;overflow:hidden;border:3px solid #c7d2fe;">
          ${renderCharacterAvatar('kanzlei', '🏛️', '#e0e7ff')}
        </div>
        <span style="background:#fef3c7;color:#92400e;padding:5px 14px;border-radius:999px;font-weight:800;font-size:0.84rem;">
          📋 Konzept-Note ${esc(ui.setup.planGrade)}
        </span>
        <h1 style="margin:12px 0 8px;">Bereit zum Start, ${esc(ui.setup.founderName)}!</h1>
        <p style="color:var(--text-body);max-width:540px;margin:0 auto 16px;">
          ${
            isRealEstateSector(idea.id)
              ? `Der Kreditausschuss gibt grünes Licht: ${esc(ui.setup.companyName)} startet inklusive +235.000 € Objekt-Eigenkapital und +${formatEUR(ui.setup.bankGrant)} Zuschuss für deinen ersten Hausankauf oder Bauträger-Start!`
              : ui.setup.sideHustle
                ? 'Du startest sicher aus deinem Angestelltenverhältnis heraus mit 10.000 € Firmenkapital und 15.000 € privatem Erspartem!'
                : `Zu den 5.000 € Familien-Startgeld erhält ${esc(ui.setup.companyName)} +${formatEUR(ui.setup.bankGrant)} Gründerzuschuss!`
          }
        </p>
        <div style="text-align:left;background:var(--surface-soft);border:1px solid var(--border-light);border-radius:14px;padding:12px 14px;margin:12px 0 14px;">
          <div style="font-weight:800;font-size:0.86rem;margin-bottom:8px;">💻 Flexibler Start: Hardware &amp; Software wählen (jederzeit upgradebar!)</div>
          <div style="font-size:0.74rem;color:var(--text-muted);margin-bottom:6px;">🖥️ Hardware-Ausstattung (einmalig, voll AfA-fähig):</div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px;">
            ${HARDWARE_TIERS.slice(0, 3).map((t) => `<button type="button" class="btn-soft" style="font-size:0.74rem;padding:5px 9px;${ui.setup.hardwareTier === t.id ? 'background:var(--brand-indigo);color:#fff;' : ''}" data-action="select-start-hw" data-tier="${t.id}">${t.icon} ${esc(t.name)} (${t.cost === 0 ? '0 €' : formatCompactEUR(t.cost)})</button>`).join('')}
          </div>
          <div style="font-size:0.74rem;color:var(--text-muted);margin-bottom:6px;">☁️ Software-Stack (Setup + laufende Lizenz):</div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            ${SOFTWARE_TIERS.slice(0, 3).map((t) => `<button type="button" class="btn-soft" style="font-size:0.74rem;padding:5px 9px;${ui.setup.softwareTier === t.id ? 'background:#059669;color:#fff;' : ''}" data-action="select-start-sw" data-tier="${t.id}">${t.icon} ${esc(t.name)} (${t.setupCost === 0 ? 'Gratis' : `${formatCompactEUR(t.setupCost)} + ${t.monthlyCost} €/M.`})</button>`).join('')}
          </div>
        </div>
        <button type="button" class="btn-cta" style="max-width:340px;margin:10px auto 0;" data-action="launch-from-workshop">
          🏢 Notariat &amp; Hauptquartier öffnen!
        </button>
      </div>
    </main>
  `;
}

// ==================== 4. TOPBAR & HAUPTQUARTIER ====================
function renderApDots(current, max) {
  return Array.from({ length: max }).map((_, i) => `<span class="ap-dot ${i < current ? 'filled' : ''}"></span>`).join('');
}

function formatLegalFormBadge(g) {
  if (g.isPublicIpo) return 'REIT/AG 🔔';
  if (!g.legalForm) return '';
  return getLegalFormDef(g.legalForm).short;
}

function renderTopGameBar(g, m) {
  const idea = STARTUP_IDEAS.find((i) => i.id === g.ideaId) || STARTUP_IDEAS[0];
  const lc = g.lifecycle;
  const isLc = Boolean(lc?.enabled);
  const hasBigCo = !isLc || Boolean(lc.hasBigCompany);
  const ageLabel = isLc ? formatAgeLabel(lc.ageMonths) : '';
  const netFlow = Math.round(m.netCashflow || 0);
  const unreadPhone = g.smartphone?.unreadCount || 0;
  const companyViews = new Set(['tower', 'immo-hub', 'costs', 'penthouse', 'chef', 'scale', 'studio', 'lab', 'hype', 'people', 'cafe', 'impact', 'bank']);
  const lifeViews = new Set(['life-hub', 'school', 'education', 'privatelife', 'job']);
  const inCompany = companyViews.has(g.view);
  const inLife = lifeViews.has(g.view);

  const v22 = ensureV22State(g);
  const beginner = isBeginnerMode(g);
  const plain = isPlainMode(g);

  const subLinks = [];
  if (hasBigCo && inCompany) {
    subLinks.push(`<button type="button" class="sub-pill ${g.view === 'tower' ? 'active' : ''}" data-action="open-view" data-view="tower">🏛️ Zentrale</button>`);
    if (g.isRealEstateStartup || m.pf.buildingCount > 0 || g.realEstate.devProjects.length > 0) {
      subLinks.push(`<button type="button" class="sub-pill ${g.view === 'immo-hub' ? 'active' : ''}" data-action="open-immo-hub">🏘️ Portfolio (${m.pf.totalUnits})</button>`);
    }
    subLinks.push(`<button type="button" class="sub-pill ${g.view === 'costs' ? 'active' : ''}" data-action="open-view" data-view="costs">💸 ${labelPlain(g, 'Kosten', 'Ausgaben')}</button>`);
    subLinks.push(`<button type="button" class="sub-pill ${g.view === 'people' ? 'active' : ''}" data-action="quick-nav" data-room="people">👥 Team (${g.employees.length}${g.employeeIdeas?.length ? ` · 💡${g.employeeIdeas.length}` : ''})</button>`);
    subLinks.push(`<button type="button" class="sub-pill ${ui.modal === 'rivals' ? 'active' : ''}" data-action="open-modal" data-modal="rivals">⚔️ Rivalen &amp; Allianz${v22.rivals.defenseMonths > 0 ? ` · 🛡️` : ''}</button>`);
    if (!beginner) {
      subLinks.push(`<button type="button" class="sub-pill ${ui.modal === 'legal-tax' ? 'active' : ''}" data-action="open-modal" data-modal="legal-tax">⚖️ ${labelPlain(g, 'Rechtsform & Finanzamt', 'Firmen-Art & Steuern')} (${(m.effectiveTaxRate * 100).toFixed(0)}%)</button>`);
      subLinks.push(`<button type="button" class="sub-pill ${ui.modal === 'world-empire' ? 'active' : ''}" data-action="open-modal" data-modal="world-empire">🌍 Weltkarte &amp; M&amp;A</button>`);
      subLinks.push(`<button type="button" class="sub-pill ${g.view === 'penthouse' ? 'active' : ''}" data-action="open-view" data-view="penthouse">🏙️ Imperium</button>`);
    } else {
      subLinks.push(`<button type="button" class="sub-pill" style="opacity:0.82;border-style:dashed;" data-action="toggle-ui-mode" title="Alle Experten-Menüs (Steuern, Weltkarte, Börse, Dynastie) einblenden">⚡ Profi-Menüs (+3)</button>`);
    }
  } else if (inLife) {
    if (isLc) {
      subLinks.push(`<button type="button" class="sub-pill ${g.view === 'life-hub' ? 'active' : ''}" data-action="open-view" data-view="life-hub">🌱 Übersicht</button>`);
      if (lc.school.inSchool) subLinks.push(`<button type="button" class="sub-pill ${g.view === 'school' ? 'active' : ''}" data-action="open-view" data-view="school">🎒 Schule (Ø ${computeGpa(lc.school.grades).toFixed(1)})</button>`);
      subLinks.push(`<button type="button" class="sub-pill ${g.view === 'education' ? 'active' : ''}" data-action="open-view" data-view="education">🎓 Karriere &amp; Gründung</button>`);
    }
    if (g.job.employed) subLinks.push(`<button type="button" class="sub-pill ${g.view === 'job' ? 'active' : ''}" data-action="open-view" data-view="job">💼 Beruf</button>`);
    subLinks.push(`<button type="button" class="sub-pill ${g.view === 'privatelife' ? 'active' : ''}" data-action="open-view" data-view="privatelife">🏡 Privat (${formatCompactEUR(g.privateLife.savings)})</button>`);
  }

  const founderAge = getFounderAgeYears(g);
  const ageStage = getAgeStageInfo(founderAge);
  const liveLb = buildLiveLeaderboard(ui.leaderboardEntries, g, m, ui.mp.user);

  return `
    <header class="game-topbar modern-topbar">
      <div class="topbar-brand">
        <button type="button" style="border:none;background:none;padding:0;cursor:pointer;" data-action="back-to-tower" title="${esc(g.founderName)} · ${founderAge} J. (${ageStage.label})">
          ${renderFounderAvatarWithAge(g.archetypeId, founderAge, 40)}
        </button>
        <div>
          ${(() => {
            const yr = getCalendarYear(g);
            const era = getCurrentEra(yr);
            return `<div class="topbar-title">${esc(hasBigCo ? g.companyName : g.founderName)} <span class="topbar-meta" title="${esc(era.name)}: ${esc(era.bonus)}">${era.icon} ${yr} · 🎂 ${founderAge} J. · Mon. ${g.month}</span></div>`;
          })()}
          <div class="topbar-kpis">
            <span class="kpi-cash" title="Dein verfügbares Geld">💶 ${plain ? 'Konto: ' : ''}${formatCompactEUR(hasBigCo ? g.cash : g.privateLife.savings)}</span>
            ${hasBigCo ? `<span class="kpi-flow ${netFlow >= 0 ? 'pos' : 'neg'}" title="${plain ? 'So viel Geld bleibt am Monatsende wirklich übrig' : 'Monatlicher Netto-Cashflow'}">${plain ? (netFlow >= 0 ? '📈 Plus: +' : '📉 Minus: ') : (netFlow >= 0 ? '+' : '')}${formatCompactEUR(netFlow)}/M.</span>` : ''}
          </div>
        </div>
      </div>

      <nav class="topbar-segments" aria-label="Hauptbereiche">
        ${hasBigCo ? `<button type="button" class="seg-btn ${inCompany ? 'active' : ''}" data-action="open-view" data-view="tower">🏢 Firma</button>` : ''}
        <button type="button" class="seg-btn ${inLife ? 'active' : ''}" data-action="open-view" data-view="${isLc ? 'life-hub' : 'privatelife'}">🌱 Leben</button>
        ${hasBigCo ? `<button type="button" class="seg-btn ${ui.modal === 'rivals' ? 'active' : ''}" data-action="open-modal" data-modal="rivals">⚔️ Rivalen</button>` : ''}
        ${!beginner ? `<button type="button" class="seg-btn ${ui.modal === 'strategy' ? 'active' : ''}" data-action="open-modal" data-modal="strategy">🃏 Strategie${(g.engagement?.fame || 0) >= 25 && (g.engagement?.perks?.length || 0) < PERK_CATALOG.length ? ' <span class="tab-dot"></span>' : ''}</button>` : ''}
        ${!beginner ? `<button type="button" class="seg-btn ${ui.modal === 'dynasty' ? 'active' : ''}" data-action="open-modal" data-modal="dynasty">🏛️ Dynastie</button>` : ''}
      </nav>

      <div class="topbar-utils">
        <button type="button" class="util-btn ${beginner ? 'active' : ''}" style="width:auto;padding:0 9px;font-weight:800;font-size:0.74rem;gap:4px;" data-action="toggle-ui-mode" title="${beginner ? 'Einsteiger-Modus aktiv (aufgeräumt) — Klick für Profi-Ansicht' : 'Profi-Modus aktiv — Klick für aufgeräumten Einsteiger-Modus'}">${beginner ? '🌱 Einsteiger' : '⚡ Profi'}</button>
        <button type="button" class="util-btn" style="width:auto;padding:0 8px;font-weight:700;font-size:0.74rem;" data-action="open-modal" data-modal="glossary" title="Finanz-Wörterbuch in Klartext & Nora-Steuer-Autopilot">📖 Klartext</button>
        <button type="button" class="util-btn" data-action="start-tutorial" title="Optionales 60-Sekunden-Tutorial mit Nora starten">🎓</button>
        <button type="button" class="util-btn ${ui.mp.user ? 'active' : ''}" data-action="open-modal" data-modal="multiplayer" title="${ui.mp.user ? `Multiplayer (${ui.mp.user.displayName})` : 'Multiplayer & Konto'}">🌐</button>
        <button type="button" class="util-btn" style="width:auto;padding:0 9px;font-weight:800;font-size:0.76rem;gap:4px;" data-action="open-leaderboard" title="Bestenliste — Dein Platz: #${liveLb.myRank || '-'} von ${liveLb.totalPlayers}">🏆 #${liveLb.myRank || '-'}</button>
        <button type="button" class="util-btn" data-action="open-modal" data-modal="feedback" title="Feedback, Anregungen & Erweiterungs-Vorschläge">💬</button>
        <button type="button" class="util-btn ${g.smartphone?.isOpen ? 'active' : ''}" data-action="toggle-phone" title="GründerPhone & Spieler-Chat">
          📱${unreadPhone > 0 ? `<span class="util-dot">${unreadPhone}</span>` : ''}
        </button>
        <button type="button" class="util-btn" data-action="toggle-theme" title="Hell / Dunkel umschalten">${ui.darkMode ? '☀️' : '🌙'}</button>
        <button type="button" class="util-btn" data-action="toggle-sound" title="Ton an/aus">${isSoundEnabled() ? '🔊' : '🔇'}</button>
        <button type="button" class="util-btn ${ui.update.updateAvailable ? 'update-ready' : ''}" data-action="open-update-modal" title="${ui.update.updateAvailable ? `Update v${ui.update.latestVersion} verfügbar` : `Version ${ui.update.currentVersion}`}">${ui.update.updateAvailable ? '⬆️' : '🔄'}</button>
        <button type="button" class="util-btn" data-action="go-home" title="Startbildschirm">🏠</button>
      </div>
    </header>
    ${subLinks.length > 1 ? `<div class="sub-nav-bar">${subLinks.join('')}</div>` : ''}
    ${renderEngagementStrip(g, m)}
  `;
}

function renderEngagementStrip(g, m) {
  const e = g.engagement;
  const v22 = ensureV22State(g);
  const beginner = isBeginnerMode(g);
  const welcomeHtml = ui.welcomeBack
    ? `<div class="welcome-banner"><span><strong>${esc(ui.welcomeBack.title)}</strong> ${esc(ui.welcomeBack.detail)}</span><button type="button" class="btn-soft" style="padding:2px 8px;font-size:0.75rem;" data-action="dismiss-welcome">OK</button></div>`
    : '';

  // Optionales Tutorial-Angebot im 1. Monat (1 Klick zum Starten oder Überspringen)
  const tutOfferHtml = (g.month <= 2 && !v22.tutorial.dismissed && !v22.tutorial.completed && ui.modal !== 'tutorial')
    ? `<div class="welcome-banner" style="background:linear-gradient(135deg,#eef2ff,#f0fdf4);border-color:#6366f1;">
        <span>👩‍💼 <strong>Nora:</strong> Neu bei GründerWerk? Ich zeige dir in 60 Sekunden alles ganz entspannt ohne Finanzchinesisch!</span>
        <span style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn-primary" style="padding:3px 10px;font-size:0.76rem;" data-action="start-tutorial">🎓 Kurze Führung starten</button>
          <button type="button" class="btn-soft" style="padding:3px 9px;font-size:0.75rem;" data-action="dismiss-tutorial-offer">🚀 Direkt loslegen</button>
        </span>
      </div>`
    : '';

  // ROTER FADEN: 10-Kapitel-Begleitung von Nora (klar, motivierend, 1 Ziel + Belohnung)
  const story = getCurrentStoryChapter(g, m || computeMetrics(g));
  let focusHtml = '';
  if (!story.doneAll && story.chapter) {
    const ch = story.chapter;
    focusHtml = `<div class="focus-goal" style="flex-wrap:wrap;gap:8px;">
      <span class="focus-badge" style="background:${story.ready ? '#16a34a' : '#4f46e5'};color:#fff;">🧭 KAPITEL ${ch.chapter}/${story.total}</span>
      <span>${ch.icon} <strong>${esc(ch.title)}</strong> · <span style="color:var(--text-muted);">${esc(ch.noraTip)}</span></span>
      <span style="font-size:0.76rem;font-weight:800;color:${story.ready ? '#15803d' : '#4338ca'};">(${esc(story.progressText)})</span>
      ${story.ready
        ? `<button type="button" class="btn-primary" style="padding:3px 10px;font-size:0.76rem;background:#16a34a;" data-action="claim-story-chapter" data-chapter="${ch.id}">🎁 +${ch.reward.cash.toLocaleString('de-DE')} € &amp; +${ch.reward.rep} Ruf abholen!</button>`
        : `<button type="button" class="btn-soft" style="padding:2px 9px;font-size:0.74rem;" data-action="story-jump" data-chapter="${ch.id}">👉 Hinbringen</button>`}
    </div>`;
  } else if (e?.goals?.[0]) {
    const goal = e.goals[0];
    const prog = goalProgress(g, goal);
    const pct = Math.min(100, Math.round((prog / Math.max(1, goal.target)) * 100));
    const left = Math.max(0, goal.deadline - g.month);
    focusHtml = `<div class="focus-goal">
      <span class="focus-badge ${left <= 1 ? 'urgent' : ''}">ZIEL · ${left} M.</span>
      <span class="focus-text">${esc(goal.label)}</span>
      <div class="focus-bar"><div class="focus-bar-fill" style="width:${pct}%;"></div></div>
      <span class="focus-pct">${pct}%</span>
    </div>`;
  }

  // Im Einsteiger-Modus nur ruhige Kern-Anzeige (keine 6 blinkenden Profi-Badges!)
  let statusPills = '';
  if (!beginner && e) {
    const rv = e.lastReview;
    const reviewHtml = rv
      ? `<details class="eng-review"><summary>📊 ${rv.cashDelta >= 0 ? '+' : ''}${formatCompactEUR(rv.cashDelta)}</summary>
          <div class="review-pop">
            <div><strong>Monat ${rv.month}</strong> · Einnahmen ${formatEUR(rv.income)} · Ausgaben ${formatEUR(rv.outflow)}</div>
            <ul>${rv.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>
          </div>
        </details>`
      : '';

    const phase = COMPANY_PHASES[e.phaseIdx || 0] || COMPANY_PHASES[0];
    const synCount = getActiveSynergies(g).length;
    const vic = evaluateVictoryGoal(g);
    const vicPill = vic.def.id !== 'sandbox'
      ? `<span class="mini-stat ${e.victoryAchieved ? 'streak' : 'strat'}" title="${esc(vic.def.name)}: ${esc(vic.statusText)}">${vic.def.icon} ${e.victoryAchieved ? 'Geschafft!' : `${vic.pct}%`}</span>`
      : '';
    const cyc = getMarketCycle(g);
    const flowMult = getFlowMultiplier(g);
    const fd = e.flashDeal;
    const flashHtml = fd
      ? `<button type="button" class="mini-stat flash-deal-btn" data-action="claim-flash-deal" title="${esc(fd.desc)}">${fd.icon} Flash-Deal (-${formatCompactEUR(fd.cost)})</button>`
      : '';
    statusPills = [
      flashHtml,
      `<span class="mini-stat" title="Konjunktur: ${esc(cyc.desc)}">${cyc.icon} ${cyc.name}</span>`,
      vicPill,
      e.streak >= 2 ? `<span class="mini-stat streak" title="Plus-Serie · Flow-Multiplikator ${flowMult.toFixed(2)}x auf Prämien">🔥 ${e.streak}${flowMult > 1 ? ` · ×${flowMult}` : ''}</span>` : '',
      g.month >= 3 ? `<button type="button" class="mini-stat strat" data-action="open-modal" data-modal="strategy" title="Phase, Mentor & Synergien">${phase.icon} ${phase.name}${synCount ? ` · ⚡${synCount}` : ''}</button>` : '',
      `<span class="mini-stat fame" title="Ruhmpunkte für Perks">🏆 ${e.fame}</span>`,
      reviewHtml
    ].filter(Boolean).join('');
  } else {
    const gb = getGuildBonuses(g);
    const pills = [
      v22.noraTaxAutopilot ? `<button type="button" class="mini-stat" data-action="open-modal" data-modal="glossary" title="Nora kümmert sich automatisch um Steuer-Kleinigkeiten">🤖 Nora-Autopilot</button>` : '',
      gb.def ? `<button type="button" class="mini-stat strat" data-action="open-modal" data-modal="rivals" title="Deine aktive Gilde">${gb.def.icon} ${esc(gb.def.name)} Lv.${gb.level}</button>` : ''
    ].filter(Boolean).join('');
    statusPills = pills;
  }

  if (!welcomeHtml && !tutOfferHtml && !focusHtml && !statusPills) return '';
  return `<div class="focus-strip">${welcomeHtml}${tutOfferHtml}<div class="focus-row">${focusHtml}<div class="focus-right">${statusPills}</div></div></div>`;
}

function spawnFloatText(text, kind = 'gain') {
  const el = document.createElement('div');
  el.className = `float-text float-${kind}`;
  el.textContent = text;
  el.style.left = `${40 + Math.random() * 20}vw`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1900);
}

function shakeScreen() {
  document.body.classList.add('screen-shake');
  setTimeout(() => document.body.classList.remove('screen-shake'), 450);
}

// Juice: fliegende Zahlen, Konfetti, Sounds und kurzer Monatsbericht
function applyEngagementEffects(report) {
  if (!report) return '';
  const parts = [];
  if (report.cashDelta > 0) spawnFloatText(`+${formatNumber(report.cashDelta)} €`, 'gain');
  else if (report.cashDelta < 0) {
    spawnFloatText(`${formatNumber(report.cashDelta)} €`, 'loss');
    if (report.cashDelta < -20000) shakeScreen();
  }
  report.completed.forEach((goal, i) => {
    setTimeout(() => {
      spawnFloatText(`🎯 Ziel erreicht! +${formatNumber(goal.reward)} €`, 'goal');
      playTone('win');
    }, 500 + i * 700);
    parts.push(`🎯 ${goal.label}`);
  });
  if (report.completed.length) spawnConfetti();
  if (report.streakReward) {
    spawnFloatText(`🔥 ${report.streak} Monate im Plus! +${formatNumber(report.streakReward)} €`, 'goal');
    spawnConfetti();
    parts.push(`🔥 Serie ${report.streak}`);
  }
  if (report.wish) {
    setTimeout(() => spawnFloatText(`💭 Wunsch erfüllt! +${formatNumber(report.wish.reward)} €`, 'goal'), 300);
    playTone('win');
    parts.push(`💭 ${report.wish.label}`);
  }
  if (report.fearConquered) {
    spawnFloatText(`🛡️ ${report.fearConquered.label} überwunden!`, 'goal');
    spawnConfetti();
    parts.push('🛡️ Angst überwunden');
  }
  if (report.rivalOvertake) {
    setTimeout(() => spawnFloatText('👑 Du hast den Rivalen überholt!', 'goal'), 900);
    spawnConfetti();
    parts.push('👑 Rivale überholt');
  }
  if (report.rivalOvertaken) {
    shakeScreen();
    parts.push('⚔️ Rivale zieht vorbei');
  }
  if (report.phaseUp) {
    spawnFloatText(`${report.phaseUp.icon} Neue Phase: ${report.phaseUp.name}!`, 'goal');
    spawnConfetti();
    playTone('win');
    parts.push(`${report.phaseUp.icon} Phase ${report.phaseUp.name}`);
  }
  if (report.victory) {
    ui.dynasty.legacyPoints = (ui.dynasty.legacyPoints || 0) + 50;
    saveDynasty(ui.dynasty);
    spawnFloatText(`🏆 SPIELZIEL ERREICHT: ${report.victory.name}! +50 ✨`, 'goal');
    spawnConfetti();
    playTone('win');
    parts.push(`🏆 Sieg: ${report.victory.name} (+50 ✨)`);
  }
  if (report.drama) setTimeout(() => playTone(report.drama === 'crisis' || report.drama === 'rival' ? 'warn' : 'action'), 400);
  report.onboarding.forEach((s) => {
    spawnFloatText(`${s.icon} Startziel geschafft! +${s.reward} €`, 'goal');
    parts.push(`${s.icon} ${s.label}`);
  });
  return parts.length ? ` · ${parts.join(' · ')}` : '';
}

// Vorschau: zeigt vor der Entscheidung, was eine Option bewirkt
function renderFxPreview(c) {
  const chip = (f) => `<span class="fx-chip ${f.good ? 'good' : 'bad'}">${f.icon} ${esc(f.text)}</span>`;
  if (c.gamble) {
    const pct = Math.round((c.gamble.chance ?? 0.5) * 100);
    return `<div class="fx-preview"><span class="fx-chip risk">🎲 ${pct}% Chance</span>
      <span class="fx-label">Erfolg:</span>${describeFx(c.gamble.win?.fx).map(chip).join('')}
      <span class="fx-label">Fehlschlag:</span>${describeFx(c.gamble.lose?.fx).map(chip).join('')}</div>`;
  }
  const items = describeFx(c.fx);
  return items.length ? `<div class="fx-preview">${items.map(chip).join('')}</div>` : '';
}

function renderRoomFooterHint(room, g, m, labels) {
  switch (room.id) {
    case 'chef':
      return g.isRealEstateStartup
        ? `Verwaltung (${g.price} €) · Kaltmiete <span class="gold">+${formatCompactEUR(m.pf.monthlyColdRent)}/M.</span>`
        : `${esc(labels.priceNoun)} (${g.price} €) ${g.job.employed ? '· <span class="gold">💼 Nebenjob</span>' : '· <span class="gold">gratis</span>'}`;
    case 'scale':
      return g.isRealEstateStartup
        ? `${g.realEstate.marketDeals.length} Exposés · <span class="gold">${m.pf.buildingCount} Häuser / ${g.realEstate.devProjects.length} Bau</span>`
        : `${g.markets} Markt · Auslastung ${Math.min(100, Math.round((g.customers / m.maxCapacity) * 100))}%`;
    case 'studio':
      return g.isRealEstateStartup ? `Richtfest &amp; PR · <span class="gold">-3.000 €</span>` : `Live-Auftritt · <span class="gold">-3.000 €</span>`;
    case 'lab':
      return `${g.isRealEstateStartup ? 'BIM &amp; Sanierung' : 'Entwickeln'} · <span class="gold">ab -${formatNumber(Math.round(m.baseDevCost * 0.45))} €</span>`;
    case 'hype':
      return `Kanal-Pult (${formatEUR(g.marketing.monthlyBudget)}/M.) &amp; ${g.isRealEstateStartup ? 'Exposés' : 'Kampagnen'}`;
    case 'people':
      return `${g.employees.length} Fachkräfte · <span class="gold">Betreuen &amp; Befördern</span>`;
    case 'cafe':
      return `${g.isRealEstateStartup ? 'Off-Market-Kontakte' : 'Kundendialog'} · <span class="gold">gratis</span>`;
    case 'impact':
      return `Gemeinwohl (${m.impactMultiplier.toFixed(2)}x)`;
    case 'bank':
      return `${g.isRealEstateStartup ? 'vvGmbH, AfA &amp; NAV' : 'Steuern, Immo &amp; Wert'}: <span class="gold">${formatCompactEUR(m.valuation)}</span>`;
    default:
      return '';
  }
}

function renderSectorOpsCard(g) {
  const ops = ensureSectorOps(g);
  if (g.ideaId === 'logistik-spedition' && ops?.logistics) {
    const log = ops.logistics;
    const stats = computeLogisticsMonthly(log);
    return `<div class="sector-ops-card">
      <div class="sector-ops-head">
        <strong>🚚 Speditions-Leitstand · Fuhrpark &amp; Hubs</strong>
        <span class="sector-ops-kpi">Netto: <strong class="${stats.net >= 0 ? 'pos' : 'neg'}">+${formatEUR(stats.net)}/M.</strong> · E-Quote ${stats.eSharePct}%</span>
      </div>
      <div class="sector-ops-metrics">
        <span>🚛 Diesel-LKW: <strong>${log.dieselTrucks}</strong></span>
        <span>⚡ E-LKW (0 € Maut): <strong>${log.eTrucks}</strong></span>
        <span>🏗️ Hubs: <strong>${log.hubs}</strong></span>
        <span>🗺️ KI-Routen: <strong>Stufe ${log.routeTech}</strong></span>
      </div>
      <div class="sector-ops-actions">
        <button type="button" class="btn-soft" data-action="sector-op" data-op="buy_diesel">🚛 +Diesel-LKW (-22k €)</button>
        <button type="button" class="btn-soft" style="border-color:#10b981;color:#047857;" data-action="sector-op" data-op="buy_etruck">⚡ +E-LKW (-36k €)</button>
        <button type="button" class="btn-soft" data-action="sector-op" data-op="build_hub">🏗️ +Autobahn-Hub (-65k €)</button>
        <button type="button" class="btn-soft" data-action="sector-op" data-op="upgrade_route">🗺️ KI-Route (-14k €)</button>
      </div>
    </div>`;
  }
  if (g.ideaId === 'bitcoin-mining' && ops?.mining) {
    const min = ops.mining;
    const stats = computeMiningMonthly(min);
    return `<div class="sector-ops-card mining">
      <div class="sector-ops-head">
        <strong>₿ Mining-Rechenzentrum · ${stats.hashrateTh} TH/s</strong>
        <span class="sector-ops-kpi">Kurs: <strong>${formatEUR(min.btcPrice)}/BTC</strong> · Halving in <strong>${min.halvingIn} M.</strong></span>
      </div>
      <div class="sector-ops-metrics">
        <span>⚡ Racks: <strong>${min.racks}</strong></span>
        <span>🔌 Strom: <strong>${min.ctPerKwh} ct/kWh</strong> (-${formatEUR(stats.powerCost)}/M.)</span>
        <span>🌿 Fernwärme: <strong>${min.heatNetwork ? '+1.800 €/M.' : 'Aus'}</strong></span>
        <span>🪙 Treasury: <strong>${min.btcBalance.toFixed(4)} BTC (${formatEUR(stats.treasuryEur)})</strong></span>
      </div>
      <div class="sector-ops-actions">
        <button type="button" class="btn-soft" data-action="sector-op" data-op="buy_rack">⚡ +ASIC-Rack (-24k €)</button>
        <button type="button" class="btn-soft" style="border-color:#0284c7;color:#0369a1;" data-action="sector-op" data-op="sign_ppa" ${min.ctPerKwh <= 4 ? 'disabled' : ''}>🌬️ Öko-PPA -2 ct (-28k €)</button>
        <button type="button" class="btn-soft" style="border-color:#10b981;color:#047857;" data-action="sector-op" data-op="build_heat" ${min.heatNetwork ? 'disabled' : ''}>🌿 Fernwärme (-35k €)</button>
        <button type="button" class="btn-soft" style="border-color:#d97706;color:#92400e;" data-action="sector-op" data-op="sell_btc_half" ${min.btcBalance <= 0.0005 ? 'disabled' : ''}>💶 50 % BTC verkaufen</button>
        <button type="button" class="btn-soft" style="border-color:#d97706;color:#92400e;" data-action="sector-op" data-op="sell_btc_all" ${min.btcBalance <= 0.0005 ? 'disabled' : ''}>💰 Alle BTC verkaufen</button>
      </div>
    </div>`;
  }
  const craft = ensureCraftOps(g);
  const craftInc = computeCraftMonthly(g);
  if (g.ideaId === 'frisoer-salon' && craft?.salon) {
    const sl = craft.salon;
    return `<div class="sector-ops-card">
      <div class="sector-ops-head"><strong>✂️ Salon-Leitstand · ${sl.branches} Filiale(n) · ${sl.chairs} Stühle</strong><span class="sector-ops-kpi">Ertrag: <strong class="pos">+${formatEUR(craftInc)}/M.</strong></span></div>
      <div class="sector-ops-actions">
        <button type="button" class="btn-soft" data-action="craft-op" data-op="salon_chair">✂️ +Bedienstuhl (-4,5k €)</button>
        <button type="button" class="btn-soft" data-action="craft-op" data-op="salon_branch">🏪 +Filiale (-32k €)</button>
        <button type="button" class="btn-soft" data-action="craft-op" data-op="salon_products" ${sl.productLine ? 'disabled' : ''}>🧴 ${sl.productLine ? 'Pflegeserie ✅' : 'Pflegeserie (-8,5k €)'}</button>
        <button type="button" class="btn-soft" data-action="craft-op" data-op="salon_booking" ${sl.onlineBooking ? 'disabled' : ''}>📱 ${sl.onlineBooking ? 'Online-Buchung ✅' : 'Online-Buchung (-2,8k €)'}</button>
      </div>
    </div>`;
  }
  if (g.ideaId === 'autohandel' && craft?.autohandel) {
    const au = craft.autohandel;
    return `<div class="sector-ops-card">
      <div class="sector-ops-head"><strong>🚗 Autohaus-Platz · ${au.carsInStock} Fahrzeuge im Bestand</strong><span class="sector-ops-kpi">Ertrag: <strong class="pos">+${formatEUR(craftInc)}/M.</strong></span></div>
      <div class="sector-ops-actions">
        <button type="button" class="btn-soft" data-action="craft-op" data-op="auto_buy_lot">🚗 +2 Leasing-Rückläufer (-18k €)</button>
        <button type="button" class="btn-soft" data-action="craft-op" data-op="auto_detail" ${au.detailingHall ? 'disabled' : ''}>✨ ${au.detailingHall ? 'Aufbereitungs-Halle ✅' : 'Aufbereitung (-22k €)'}</button>
        <button type="button" class="btn-soft" data-action="craft-op" data-op="auto_finance" ${au.financePartner ? 'disabled' : ''}>🏦 ${au.financePartner ? 'Bank-Partner ✅' : 'Finanzierung (-9,5k €)'}</button>
      </div>
    </div>`;
  }
  if (g.ideaId === 'taxi-zentrale' && craft?.taxi) {
    const tx = craft.taxi;
    return `<div class="sector-ops-card">
      <div class="sector-ops-head"><strong>🚕 Taxi-Zentrale · ${tx.eTaxis} E-Taxis &amp; Konzessionen</strong><span class="sector-ops-kpi">Ertrag: <strong class="pos">+${formatEUR(craftInc)}/M.</strong></span></div>
      <div class="sector-ops-actions">
        <button type="button" class="btn-soft" data-action="craft-op" data-op="taxi_buy">🚕 +E-Taxi &amp; Konzession (-21k €)</button>
        <button type="button" class="btn-soft" data-action="craft-op" data-op="taxi_health" ${tx.healthContract ? 'disabled' : ''}>🏥 ${tx.healthContract ? 'Krankenkassen ✅' : 'Krankenkassen-Vertrag (-11k €)'}</button>
        <button type="button" class="btn-soft" data-action="craft-op" data-op="taxi_app" ${tx.ownApp ? 'disabled' : ''}>📱 ${tx.ownApp ? 'Eigene App ✅' : 'Buchungs-App (-14k €)'}</button>
        <button type="button" class="btn-soft" data-action="craft-op" data-op="taxi_vip" ${tx.vipFleet ? 'disabled' : ''}>🥂 ${tx.vipFleet ? 'VIP-Chauffeur ✅' : 'VIP-Sparte (-26k €)'}</button>
      </div>
    </div>`;
  }
  if (g.ideaId === 'landwirtschaft' && craft?.farm) {
    const fm = craft.farm;
    return `<div class="sector-ops-card">
      <div class="sector-ops-head"><strong>🚜 Sonnenhof-Leitstand · ${fm.hectares} ha Acker · ${fm.gpsTractors} GPS-Traktor(en)</strong><span class="sector-ops-kpi">Ertrag: <strong class="pos">+${formatEUR(craftInc)}/M.</strong></span></div>
      <div class="sector-ops-actions">
        <button type="button" class="btn-soft" data-action="craft-op" data-op="farm_land">🌾 +15 ha pachten (-16k €)</button>
        <button type="button" class="btn-soft" data-action="craft-op" data-op="farm_tractor">🚜 +GPS-Traktor (-24k €)</button>
        <button type="button" class="btn-soft" data-action="craft-op" data-op="farm_shop" ${fm.farmShop ? 'disabled' : ''}>🧺 ${fm.farmShop ? 'Hofladen ✅' : 'Hofladen & Abo (-12k €)'}</button>
        <button type="button" class="btn-soft" data-action="craft-op" data-op="farm_pv" ${fm.agriPv ? 'disabled' : ''}>☀️ ${fm.agriPv ? 'Agri-PV & Biogas ✅' : 'Agri-PV/Biogas (-29k €)'}</button>
      </div>
    </div>`;
  }
  return '';
}

function renderTowerOverview(g, m) {
  const elevatorTopByFloor = { 3: 54, 2: 246, 1: 438 };
  const elevTop = elevatorTopByFloor[ui.elevatorFloor] || 438;
  const targetRoomId = m.activeMilestone?.targetRoom || null;
  const labels = getSectorLabels(g.ideaId);

  return `
    <div class="play-shell">
      ${renderTopGameBar(g, m)}

      <div class="tower-workspace">
        <aside class="left-hud" aria-label="Kennzahlen">
          <div class="kpi-sidebar-card">
            <div class="hud-stat ${m.burnRate > 0 && m.runwayMonths < 4 ? 'alert' : ''}">
              <span class="hud-stat-icon">💵</span>
              <div class="hud-stat-body">
                <div class="hud-stat-lbl">FIRMENKASSE · ${lex('runway', m.burnRate > 0 ? `${m.runwayMonths} MON.` : 'PROFITABEL')}</div>
                <div class="hud-stat-val">${formatEUR(g.cash)}</div>
              </div>
            </div>

            <div class="hud-stat">
              <span class="hud-stat-icon">📈</span>
              <div class="hud-stat-body">
                <div class="hud-stat-lbl">${g.isRealEstateStartup ? 'MIET- & VERWALTUNGSERLÖS' : 'EINNAHMEN / MON.'}</div>
                <div class="hud-stat-val" style="color:var(--emerald);">${formatEUR(m.revenue + m.totalRentalIncome)}</div>
              </div>
            </div>

            <div role="button" tabindex="0" class="hud-stat" style="cursor:pointer;border:1px solid #fecdd3;background:#fff1f2;" data-action="open-view" data-view="costs" title="Klicken: Monatskosten einzeln aufschlüsseln & senken!">
              <span class="hud-stat-icon">💸</span>
              <div class="hud-stat-body">
                <div class="hud-stat-lbl">KOSTEN / MON. · DETAILS ↗</div>
                <div class="hud-stat-val" style="color:var(--coral);">${formatEUR(m.totalCashOutflow)}</div>
              </div>
            </div>

            ${
              g.isRealEstateStartup
                ? `<div role="button" tabindex="0" class="hud-stat" style="cursor:pointer;background:#ecfdf5;border:1px solid #a7f3d0;" data-action="open-immo-hub" title="Immobilien-Portfolio & Bauträger öffnen">
                    <span class="hud-stat-icon">🏘️</span>
                    <div class="hud-stat-body">
                      <div class="hud-stat-lbl">PORTFOLIO · ${lex('dscr', `DSCR ${m.pf.dscr}x`)}</div>
                      <div class="hud-stat-val" style="color:#065f46;">${m.pf.buildingCount} ${m.pf.buildingCount === 1 ? 'Haus' : 'Häuser'} (${m.pf.totalUnits} WE)</div>
                    </div>
                  </div>`
                : `<div class="hud-stat">
                    <span class="hud-stat-icon">👥</span>
                    <div class="hud-stat-body">
                      <div class="hud-stat-lbl">${esc(labels.customerNoun.toUpperCase())}</div>
                      <div class="hud-stat-val">${formatNumber(g.customers)}</div>
                    </div>
                  </div>`
            }

            <div class="hud-stat">
              <span class="hud-stat-icon">⚙️</span>
              <div class="hud-stat-body">
                <div class="hud-stat-lbl">${esc(labels.productNoun.toUpperCase())}</div>
                <div class="hud-stat-val">Stufe ${g.productLevel} <span style="font-size:0.68rem;color:var(--text-muted);">(${getProductStageName(g.productLevel, g.ideaId)})</span></div>
                <div class="mini-progress"><span style="width:${Math.min(100, g.productLevel * 5)}%;background:#10b981;"></span></div>
              </div>
            </div>

            <div class="hud-stat">
              <span class="hud-stat-icon">🔥</span>
              <div class="hud-stat-body">
                <div class="hud-stat-lbl">STRAHLKRAFT</div>
                <div class="hud-stat-val">${Math.round(g.hype)}</div>
                <div class="mini-progress"><span style="width:${g.hype}%;background:#f59e0b;"></span></div>
              </div>
            </div>

            <div class="hud-stat ${m.deskOvercrowded ? 'alert' : ''}">
              <span class="hud-stat-icon">🤝</span>
              <div class="hud-stat-body">
                <div class="hud-stat-lbl">TEAM · PLÄTZE ${m.usedDesks}/${m.hq.maxDesks}</div>
                <div class="hud-stat-val">${m.teamCount === 1 ? '1 Person' : `${m.teamCount} Köpfe`} <span style="font-size:0.7rem;color:var(--text-muted);">(😊 ${m.avgMorale}%)</span></div>
              </div>
            </div>

            <div class="hud-stat">
              <span class="hud-stat-icon">🌿</span>
              <div class="hud-stat-body">
                <div class="hud-stat-lbl">${lex('impact', 'GEMEINWOHL')}</div>
                <div class="hud-stat-val" style="color:#059669;">${m.impactMultiplier.toFixed(2)}x</div>
              </div>
            </div>

            <div role="button" tabindex="0" class="hud-stat" style="cursor:pointer;" data-action="open-view" data-view="privatelife" title="Privatleben & Erspartes öffnen">
              <span class="hud-stat-icon">🏡</span>
              <div class="hud-stat-body">
                <div class="hud-stat-lbl">ERSPARTES · ${g.job.employed ? 'JOB LÄUFT' : `GLÜCK ${g.privateLife.happiness}%`}</div>
                <div class="hud-stat-val">${formatEUR(g.privateLife.savings)}</div>
              </div>
            </div>
          </div>

          <div class="navy-control-card">
            <div class="month-pill-dark">🗓️ Monat ${g.month} · Wissen ${g.knowledge} 🧠</div>
            <div role="button" tabindex="0" class="ap-dots-bar" style="cursor:pointer;" data-action="open-view" data-view="costs" title="Durch F&E weitere AP freischalten!">
              ${renderApDots(g.actionsLeft, m.maxAp)}
              <span style="font-size:0.74rem;color:#cbd5e1;margin-left:4px;">${g.actionsLeft}/${m.maxAp} AP ${m.rdApBonus > 0 ? `(+${m.rdApBonus}⚡)` : '(+⚡F&E)'}</span>
            </div>

            <button type="button" class="quest-gold-btn" data-action="open-modal" data-modal="milestones">
              🎯 ${m.activeMilestone ? esc(m.activeMilestone.title) : 'Alle Etappen gemeistert — baue dein Imperium aus!'}
            </button>

            <div class="navy-mini-duo">
              <button type="button" class="navy-mini-btn" data-action="open-modal" data-modal="news">
                📱 Mitteilungen
                ${g.unreadNews > 0 ? `<span class="unread-dot">${g.unreadNews}</span>` : ''}
              </button>
              <button type="button" class="navy-mini-btn" data-action="open-modal" data-modal="races">
                🏁 Marktrennen
              </button>
            </div>

            <div class="ticker-box">${esc(g.tickerText)}</div>

            <button type="button" class="btn-end-month" data-action="end-month">
              🗓️ Monat abschließen
            </button>
          </div>
        </aside>

        <section class="building-exterior" aria-label="Unternehmenszentrale">
          ${renderSectorOpsCard(g)}
          <div class="building-roof">
            <span class="roof-location-badge">
              ${m.hq.emoji} ${esc(m.hq.name)} (${g.realEstate.hqOwned ? 'Eigentum 🔑' : `${formatEUR(m.hqRent)}/Mon.`})
            </span>
            <div class="neon-company-sign">${esc(g.companyName)}</div>
            <span class="roof-location-badge">
              🧾 ${m.hasGewStExemption ? '0 % GewSt (§ 9 Nr. 1)' : `Hebesatz ${m.hq.gewerbesteuerHebesatz} %`} · Immo-Netto ${formatCompactEUR(m.netRealEstateEquity)}
            </span>
          </div>

          <div class="building-body">
            <div class="elevator-shaft" aria-hidden="true">
              <div class="elevator-cable"></div>
              <div class="elevator-cabin" style="top:${elevTop}px;"></div>
            </div>

            <div class="floors-stack">
              ${[3, 2, 1]
                .map((floorNum) => {
                  const roomsOnFloor = TOWER_ROOMS.filter((r) => r.floor === floorNum);
                  const floorEmp = g.employees[3 - floorNum] || null;
                  return `
                    <div class="floor-row">
                      <div class="rooms-grid-3">
                        ${roomsOnFloor
                          .map((room) => {
                            const isQuest = targetRoomId === room.id;
                            const roomTitle = labels.rooms[room.id]?.name || room.name;
                            return `
                              <div
                                role="button"
                                tabindex="0"
                                class="room-diorama-card ${isQuest ? 'quest-target' : ''}"
                                data-action="enter-room"
                                data-room="${room.id}"
                                data-floor="${room.floor}"
                                aria-label="${esc(roomTitle)}"
                              >
                                <img src="${room.image}" alt="${esc(roomTitle)}" class="room-card-img" style="object-position:${room.cropPos || '50% 54%'};" />
                                <div class="room-card-sheen"></div>
                                <span class="room-pill-tag" style="background:${room.pillColor};">${room.icon} ${esc(roomTitle)}</span>
                                ${isQuest ? `<span class="quest-pin">🎯</span>` : ''}
                                <div class="room-card-footer">${renderRoomFooterHint(room, g, m, labels)}</div>
                              </div>
                            `;
                          })
                          .join('')}
                      </div>
                      ${
                        floorEmp
                          ? `<button type="button" class="floor-staff-chip" style="left:${floorNum === 2 ? '52%' : '20%'};" data-action="open-emp-dossier" data-emp="${floorEmp.id}">
                              <span class="floor-staff-mini-av">${renderCharacterAvatar(floorEmp.avatarSeed, '🙂', '#e0e7ff')}</span>
                              <span>${floorEmp.morale >= 70 ? '😊' : floorEmp.stress >= 70 ? '😓' : '🙂'} ${esc(floorEmp.name.split(' ')[0])} (Skill ${floorEmp.skill})</span>
                            </button>`
                          : ''
                      }
                    </div>
                  `;
                })
                .join('')}
            </div>
          </div>
        </section>
      </div>
    </div>
  `;
}

// ==================== 5. PRIVATLEBEN-ZENTRUM (WOHNEN, BEZIEHUNG, AUTO, FAMILIE) ====================
function renderPrivateLifeView(g, m) {
  const life = g.privateLife;
  const priv = m.priv;
  const lc = g.lifecycle;
  const isLc = Boolean(lc?.enabled);
  const hasBigCo = !isLc || Boolean(lc.hasBigCompany);
  const ageYears = isLc ? getAgeYears(lc.ageMonths) : 28;
  const relObj = RELATIONSHIP_STAGES[life.relationshipStage] || RELATIONSHIP_STAGES[0];
  const nextRel = RELATIONSHIP_STAGES[life.relationshipStage + 1] || null;
  const homesToShow = PRIVATE_HOMES.filter((h) => !h.lifecycleOnly || isLc);

  return `
    <div class="play-shell">
      ${renderTopGameBar(g, m)}

      <div class="room-detail-wrap">
        <div class="room-topbar">
          <div>
            <h2 style="margin:0;">🏡 Dein Privatleben &amp; Vermögensaufbau</h2>
            <span style="font-size:0.84rem;color:var(--text-muted);">
              ${isLc ? `🎂 ${formatAgeLabel(lc.ageMonths)} · ` : ''}${relObj.emoji} ${esc(relObj.label)} · ${life.children} Kind(er) · Lebensglück <strong>${life.happiness}%</strong>
            </span>
          </div>
          <button type="button" class="btn-soft" data-action="back-to-tower">← ${hasBigCo ? 'Hauptquartier' : 'Lebens-Zentrale'}</button>
        </div>

        ${renderClayDioramaBanner({
          imgSrc:
            life.homeId === 'parents-home'
              ? './assets/scene_teen_room.jpg'
              : life.homeId === 'student-dorm' || life.homeId === 'wg'
                ? './assets/scene_campus_edu.jpg'
                : './assets/scene_home_villa.jpg',
          badgeLeft: `${priv.home.emoji} ${priv.home.name}`,
          title: `🏡 Zuhause, Familie & Vermögensaufbau`,
          subtitle: `${relObj.emoji} ${relObj.label} · ${life.children} Kind(er) · Glück ${life.happiness}%`,
          seasonLabel: getSeasonTheme(g.month).label,
          nightMode: Boolean(g.smartphone?.nightMode)
        })}

        ${(() => {
          const d = ensurePrivateDeep(g);
          const tab = ui.privTab || 'home';
          return `<div class="priv-tabs">
            <button type="button" class="seg-btn ${tab === 'home' ? 'active' : ''}" data-action="priv-tab" data-tab="home">🏠 Zuhause &amp; Haushalt</button>
            <button type="button" class="seg-btn ${tab === 'family' ? 'active' : ''}" data-action="priv-tab" data-tab="family">❤️ Familie &amp; Tiere</button>
            <button type="button" class="seg-btn ${tab === 'lifestyle' ? 'active' : ''}" data-action="priv-tab" data-tab="lifestyle">💪 Alltag, Hobbys &amp; Reisen</button>
            <button type="button" class="seg-btn ${tab === 'wealth' ? 'active' : ''}" data-action="priv-tab" data-tab="wealth">💰 ETF, Besitz &amp; Erbe</button>
            <button type="button" class="seg-btn ${tab === 'bitlife' ? 'active' : ''}" data-action="priv-tab" data-tab="bitlife">🌍 Auswandern, BitLife &amp; Lizenzen</button>
            <span class="mini-stat ${d.stress >= 75 ? 'streak' : ''}" style="margin-left:auto;" title="Privates Stress-Barometer (unter 70 halten!)">🧠 Stress: ${Math.round(d.stress)}%</span>
          </div>`;
        })()}
        ${ui.privTab !== 'home' ? renderPrivateDeepSubTab(g, ui.privTab) : `
        ${renderPrivateHomeExtras(g)}
        <div class="room-columns">
          <!-- Linke Spalte: Private Einnahmen/Ausgaben, GF-Gehalt & Dividende -->
          <div style="display:flex;flex-direction:column;gap:16px;">
            <div class="white-panel">
              <h3>💰 Private Monatsbilanz &amp; Erspartes</h3>
              <div class="stat-line"><span>🏦 Privates Bankguthaben (Erspartes)</span><strong style="font-size:1.1rem;color:var(--brand-indigo);">${formatEUR(life.savings)}</strong></div>
              ${priv.depotTotal > 0 ? `<div class="stat-line"><span>📈 NeoDepot (ETF, Aktien &amp; Tagesgeld)</span><strong style="color:#4f46e5;">${formatEUR(priv.depotTotal)}</strong></div>` : ''}
              <div class="stat-line"><span>🏡 Privates Gesamtvermögen (inkl. Depot &amp; Haus)</span><strong>${formatEUR(priv.privateNetWorth)}</strong></div>
              ${priv.netEarnedIncome > 0 || !isLc ? `<div class="stat-line"><span>Netto-Erwerbseinkommen (Steuersatz ${(priv.personalTaxAndSocialRate * 100).toFixed(0)}%)</span><strong style="color:var(--emerald);">+${formatEUR(priv.netEarnedIncome)}</strong></div>` : ''}
              ${priv.onlinePassiveIncome > 0 ? `<div class="stat-line"><span>📱 Online-Einkommen (ClipStrom &amp; Shop)</span><strong style="color:var(--emerald);">+${formatEUR(priv.onlinePassiveIncome)}</strong></div>` : ''}
              ${priv.allowanceIncome > 0 ? `<div class="stat-line"><span>🏠 Taschengeld von den Eltern</span><strong style="color:var(--emerald);">+${formatEUR(priv.allowanceIncome)}</strong></div>` : ''}
              ${priv.sideJobIncome > 0 ? `<div class="stat-line"><span>💶 Nebenjob / Minijob</span><strong style="color:var(--emerald);">+${formatEUR(priv.sideJobIncome)}</strong></div>` : ''}
              ${priv.youthStartupProfit !== 0 ? `<div class="stat-line"><span>🚀 Jugend-Startup Gewinn</span><strong style="color:${priv.youthStartupProfit >= 0 ? 'var(--emerald)' : 'var(--coral)'};">${priv.youthStartupProfit >= 0 ? '+' : ''}${formatEUR(priv.youthStartupProfit)}</strong></div>` : ''}
              ${priv.educationIncome > 0 ? `<div class="stat-line"><span>🎓 Ausbildungsgehalt / BAföG</span><strong style="color:var(--emerald);">+${formatEUR(priv.educationIncome)}</strong></div>` : ''}
              ${priv.scholarshipIncome > 0 ? `<div class="stat-line"><span>🏆 Stipendium</span><strong style="color:var(--emerald);">+${formatEUR(priv.scholarshipIncome)}</strong></div>` : ''}
              ${priv.pensionIncome > 0 ? `<div class="stat-line"><span>🌅 Gesetzliche &amp; Stiftungs-Rente</span><strong style="color:var(--emerald);">+${formatEUR(priv.pensionIncome)}</strong></div>` : ''}
              ${priv.kindergeld > 0 ? `<div class="stat-line"><span>👶 Kindergeld (${life.children}×)</span><strong style="color:var(--emerald);">+${formatEUR(priv.kindergeld)}</strong></div>` : ''}
              ${priv.zuschuss > 0 ? `<div class="stat-line"><span>🚀 ${lex('gruendungszuschuss', 'Gründungszuschuss')} (${g.job.gruendungszuschussMonthsLeft} Mon.)</span><strong style="color:var(--emerald);">+1.500 €</strong></div>` : ''}
              <div class="stat-line"><span>🏠 Wohnen (${esc(priv.home.name)})</span><strong style="color:var(--coral);">-${formatEUR(priv.housingOutflow)}</strong></div>
              <div class="stat-line"><span>🚗 Mobilität (${esc(priv.car.name)})</span><strong style="color:var(--coral);">-${formatEUR(priv.carPrivateOutflow)}</strong></div>
              <div class="stat-line"><span>🛒 Alltag, Gesundheit &amp; Familie</span><strong style="color:var(--coral);">-${formatEUR(priv.familyAndLiving)}</strong></div>
              <div class="stat-line"><span><strong>= Monatliche Privat-Sparrate</strong></span><strong style="color:${priv.monthlySavingsDelta >= 0 ? 'var(--emerald)' : 'var(--coral)'}">${priv.monthlySavingsDelta >= 0 ? '+' : ''}${formatEUR(priv.monthlySavingsDelta)} / Mon.</strong></div>

              ${
                hasBigCo
                  ? `
              <!-- Geschäftsführer-Gehalt & Dividende -->
              <div style="margin-top:14px;padding:12px;background:var(--surface-soft);border-radius:14px;">
                <strong style="font-size:0.86rem;display:block;margin-bottom:6px;">💶 Geschäftsführer-Gehalt aus ${esc(g.companyName)} (Betriebsausgabe!):</strong>
                <div class="slider-control-row">
                  <span>Brutto: <strong id="lbl-ceo-sal">${formatEUR(life.ceoGrossSalary)}</strong>/Mon.</span>
                  <input id="rng-ceo-salary" type="range" min="0" max="15000" step="250" value="${life.ceoGrossSalary}" />
                  <button type="button" class="btn-soft" data-action="apply-ceo-salary">Speichern</button>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                  <button type="button" class="btn-soft" data-action="pay-dividend" data-amt="10000" ${g.cash < 20000 ? 'disabled' : ''}>🥂 10.000 € Dividende ausschütten</button>
                  <button type="button" class="btn-soft" data-action="pay-dividend" data-amt="50000" ${g.cash < 60000 ? 'disabled' : ''}>🥂 50.000 € Dividende ausschütten</button>
                </div>
              </div>`
                  : ''
              }
            </div>

            <!-- Beziehung & Familie -->
            <div class="white-panel">
              <h3>❤️ Beziehung, Hochzeit &amp; Familie</h3>
              <div class="stat-line"><span>Aktueller Status</span><strong>${relObj.emoji} ${esc(relObj.label)}</strong></div>
              <div class="stat-line"><span>Beziehungs-Harmonie</span><strong>${life.relationshipHarmony}%</strong></div>
              <div class="stat-line"><span>Kinder im Haushalt</span><strong>${life.children} 👶</strong></div>
              <p style="font-size:0.8rem;color:var(--text-muted);margin:8px 0;">
                Zusammenziehen spart 30 % deiner Wohnkosten; eine Hochzeit aktiviert das <strong>Ehegattensplitting</strong> (-5,5 % Einkommensteuer)!
              </p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn-soft" data-action="rel-act" data-type="quality-time">
                  🌹 Gemeinsame Auszeit (-${isLc && ageYears < 18 ? 25 : life.relationshipStage >= 2 ? 350 : 120} €)
                </button>
                ${
                  nextRel
                    ? `<button type="button" class="btn-soft" style="border-color:var(--brand-indigo);color:var(--brand-indigo);" data-action="rel-act" data-type="next-stage">
                        ${nextRel.emoji} Nächster Schritt: ${esc(nextRel.label.split(' ')[0])}
                      </button>`
                    : ''
                }
                <button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="rel-act" data-type="have-child" ${life.relationshipStage < 2 || (isLc && ageYears < 20) ? 'disabled' : ''}>
                  👶 Familienzuwachs planen ${isLc && ageYears < 20 ? '(ab 20)' : ''}
                </button>
              </div>
            </div>
          </div>

          <!-- Rechte Spalte: Wohnen & Auto -->
          <div style="display:flex;flex-direction:column;gap:16px;">
            <div class="white-panel">
              <h3>🏠 Privates Wohnen (Mieten oder Kaufen)</h3>
              <div style="display:flex;flex-direction:column;gap:9px;">
                ${homesToShow.map((h) => {
                  const isCurr = life.homeId === h.id;
                  const ekNeed = h.purchasePrice ? Math.round(h.purchasePrice * 0.2) : 0;
                  const lockedAge = isLc && ageYears < 18 && h.id !== 'parents-home';
                  const rentShown = h.id === 'parents-home' ? (ageYears < 18 ? 0 : 180) : h.monthlyRent;
                  return `
                    <div style="padding:10px 13px;border-radius:14px;border:2px solid ${isCurr ? 'var(--brand-indigo)' : 'var(--border-light)'};background:${isCurr ? '#f5f3ff' : 'var(--surface-soft)'};opacity:${lockedAge ? '0.62' : '1'};">
                      <div style="display:flex;justify-content:space-between;">
                        <strong>${h.emoji} ${esc(h.name)}</strong>
                        <span style="font-size:0.75rem;color:var(--text-muted);">bis ${h.maxFamilySize} Pers.</span>
                      </div>
                      <div style="font-size:0.76rem;color:var(--text-body);margin:3px 0 7px;">${esc(h.desc)}</div>
                      <div style="display:flex;gap:7px;flex-wrap:wrap;">
                        <button type="button" class="btn-soft" data-action="priv-home" data-id="${h.id}" data-buy="false" ${(isCurr && !life.homeOwned) || lockedAge ? 'disabled' : ''}>
                          ${isCurr && !life.homeOwned ? '📍 Aktuelles Zuhause' : lockedAge ? '🔒 Auszug ab 18' : `Einziehen (${formatEUR(rentShown)}/Mon.)`}
                        </button>
                        ${
                          h.purchasePrice
                            ? `<button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="priv-home" data-id="${h.id}" data-buy="true" ${(isCurr && life.homeOwned) || life.savings < ekNeed || lockedAge ? 'disabled' : ''}>
                                ${isCurr && life.homeOwned ? '🔑 Dein Eigenheim' : `Kaufen (ab ${formatCompactEUR(ekNeed)} Privat-EK)`}
                              </button>`
                            : ''
                        }
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="white-panel">
              <h3>🚗 Auto &amp; Mobilität (inkl. ${lex('dienstwagen', '0,25-%-E-Dienstwagen')})</h3>
              <div style="display:flex;flex-direction:column;gap:8px;">
                ${PRIVATE_CARS.map((c) => {
                  const isCurr = life.carId === c.id;
                  const lockedCar = isLc && c.id !== 'bike' && (ageYears < 18 || !lc.hasDriversLicense);
                  return `
                    <button type="button" class="mode-choice ${isCurr ? 'active-casual' : ''}" data-action="priv-car" data-id="${c.id}" ${lockedCar ? 'disabled' : ''}>
                      <div style="display:flex;justify-content:space-between;">
                        <strong>${c.emoji} ${esc(c.name)} ${lockedCar ? '🔒' : ''}</strong>
                        <span style="font-weight:800;color:var(--coral);">-${isLc && ageYears < 18 && c.id === 'bike' ? 0 : c.monthlyCost} € privat/Mon.</span>
                      </div>
                      <div style="font-size:0.75rem;color:var(--text-body);margin-top:2px;">${lockedCar ? 'Benötigt 18. Geburtstag & Führerschein (in Lebens-Zentrale ab 17)!' : esc(c.desc)}</div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        </div>
        `}
      </div>
    </div>
  `;
}

function renderPrivateHomeExtras(g) {
  const d = ensurePrivateDeep(g);
  const bud = computeHouseholdBudget(g);
  return `<div class="room-columns" style="margin-bottom:14px;">
    <div class="white-panel">
      <h3 style="margin-top:0;">🧾 Private Haushaltskasse &amp; Lebensstil</h3>
      <div style="font-size:0.82rem;display:flex;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
        <span>Einnahmen (Partner/Kindergeld/PV): <strong style="color:#059669;">+${formatEUR(bud.income)}/M.</strong></span>
        <span>Ausgaben (Lebensstil/Kinder/Tiere/ETF): <strong style="color:#dc2626;">-${formatEUR(bud.expenses)}/M.</strong></span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;">
        ${LIFESTYLES.map((ls) => `<button type="button" class="btn-soft" style="text-align:left;${d.lifestyle === ls.id ? 'border-color:#4f46e5;background:#eef2ff;color:#312e81;' : ''}" data-action="priv-deep" data-op="set-lifestyle" data-arg="${ls.id}">
          <strong>${ls.icon} ${esc(ls.name)} (${ls.cost} €/M.)</strong><div style="font-size:0.72rem;opacity:0.8;">${esc(ls.desc)}</div>
        </button>`).join('')}
      </div>
    </div>
    <div class="white-panel">
      <h3 style="margin-top:0;">🛠️ Zuhause-Upgrades (${d.homeUpgrades.length}/${HOME_UPGRADES.length})</h3>
      <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;">
        ${HOME_UPGRADES.map((u) => {
          const has = d.homeUpgrades.includes(u.id);
          return `<button type="button" class="btn-soft" style="text-align:left;${has ? 'border-color:#10b981;background:#ecfdf5;color:#065f46;' : ''}" data-action="priv-deep" data-op="buy-home-upgrade" data-arg="${u.id}" ${has ? 'disabled' : ''}>
            <strong>${u.icon} ${esc(u.name)} ${has ? '✅' : `(-${formatCompactEUR(u.cost)})`}</strong><div style="font-size:0.72rem;opacity:0.85;">${esc(u.desc)}</div>
          </button>`;
        }).join('')}
      </div>
    </div>
  </div>`;
}

function renderPrivateDeepSubTab(g, tab) {
  const d = ensurePrivateDeep(g);
  const life = g.privateLife;
  const m = computeMetrics(g);
  if (tab === 'family') {
    return `<div class="room-columns">
      <div class="white-panel">
        <h3 style="margin-top:0;">❤️ Partnerschaft &amp; Work-Life</h3>
        ${d.partner
          ? `<div style="padding:10px 12px;border-radius:12px;background:var(--surface-soft);margin-bottom:10px;">
              <strong>${esc(d.partner.name)}</strong> · ${esc(d.partner.job)} (${esc(d.partner.trait)})
              <div style="font-size:0.8rem;color:var(--text-muted);margin-top:4px;">Haushalts-Beitrag ab Zusammenleben: <strong>+${formatEUR(d.partner.income)}/Mon.</strong></div>
              <div style="display:flex;gap:12px;font-size:0.82rem;margin-top:6px;">
                <span>💞 Nähe: <strong>${Math.round(d.partner.closeness)}%</strong></span>
                <span>🤝 Vertrauen: <strong>${Math.round(d.partner.trust)}%</strong></span>
                <span>📑 <strong>${d.prenup ? 'Ehevertrag' : 'Zugewinn'}</strong></span>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn-primary" data-action="priv-deep" data-op="quality-time" ${d.lastQualityMonth === g.month ? 'disabled' : ''}>❤️ Date-Night (0 €)</button>
              <button type="button" class="btn-soft" data-action="family-act" data-op="talk-partner">💬 Gespräch (+8 Nähe)</button>
              <button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="family-act" data-op="edu-partner">🎓 Weiterbildung Partner:in (-1.500 € · +600 €/M.)</button>
              <button type="button" class="btn-soft" data-action="priv-deep" data-op="toggle-prenup">📑 ${d.prenup ? 'Auf Zugewinn' : 'Ehevertrag'}</button>
            </div>`
          : `<p style="font-size:0.84rem;color:var(--text-muted);">Starte im Tab „Zuhause &amp; Haushalt“ eine Beziehung, dann zieht dein:e Partner:in mit eigenem Beruf und Persönlichkeit ein!</p>`}

        <h3 style="margin:16px 0 8px;">👶 Kinder-Erziehung (prägt deine Generation 2!)</h3>
        <div style="font-size:0.8rem;margin-bottom:8px;">Anlagen deiner Kinder: 🧠 Kopf <strong>${d.childStats.head}</strong> · 💛 Herz <strong>${d.childStats.heart}</strong> · 🚀 Macher <strong>${d.childStats.maker}</strong></div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
          ${PARENTING_STYLES.map((ps) => `<button type="button" class="btn-soft" style="${d.parentingStyle === ps.id ? 'border-color:#4f46e5;background:#eef2ff;color:#312e81;' : ''}" data-action="priv-deep" data-op="set-parenting" data-arg="${ps.id}" title="${esc(ps.bonus)}">${ps.icon} ${esc(ps.name)}</button>`).join('')}
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn-soft" data-action="priv-deep" data-op="foster-child" data-arg="sport_club" ${life.children < 1 ? 'disabled' : ''}>⚽ Sportverein (-120 €)</button>
          <button type="button" class="btn-soft" data-action="priv-deep" data-op="foster-child" data-arg="music_school" ${life.children < 1 ? 'disabled' : ''}>🎹 Musikschule (-180 €)</button>
          <button type="button" class="btn-soft" data-action="priv-deep" data-op="foster-child" data-arg="coding_camp" ${life.children < 1 ? 'disabled' : ''}>💻 Coding-Camp (-280 €)</button>
          <button type="button" class="btn-soft" data-action="priv-deep" data-op="foster-child" data-arg="exchange_year" ${life.children < 1 ? 'disabled' : ''}>🌍 Auslandsjahr (-1.200 €)</button>
          <button type="button" class="btn-soft" data-action="family-act" data-op="play-child" ${life.children < 1 ? 'disabled' : ''}>🧸 Spielen &amp; Vorlesen (0 €)</button>
          <button type="button" class="btn-soft" style="border-color:#4f46e5;color:#3730a3;" data-action="family-act" data-op="edu-child" ${life.children < 1 ? 'disabled' : ''}>🎓 Kinder-Weiterbildung (-800 €)</button>
        </div>
        ${(() => {
          const roster = ensureChildrenRoster(g);
          if (!roster.length) return '';
          return `<div style="margin-top:10px;display:flex;flex-direction:column;gap:6px;">
            <div style="font-size:0.78rem;font-weight:800;">👧👦 Deine Kinder (ab 14 Jahren kannst du als Kind weiterspielen — Erbe erst nach Tod beider Eltern!):</div>
            ${roster.map((ch) => {
              const yrs = Math.floor((ch.ageMonths || 0) / 12);
              const canPlay = yrs >= 14;
              return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 10px;border-radius:10px;background:var(--surface-soft);border:1px solid var(--border-light);font-size:0.78rem;">
                <div><strong>${esc(ch.name)}</strong> · ${yrs} Jahre alt</div>
                <button type="button" class="btn-soft" style="${canPlay ? 'border-color:#059669;background:#ecfdf5;color:#065f46;font-weight:800;' : ''}" data-action="play-as-child" data-child="${esc(ch.id)}" ${canPlay ? '' : 'disabled'}>${canPlay ? `🔄 Als ${esc(ch.name)} weiterspielen` : `Ab 14 J. (${14 - yrs} J.)`}</button>
              </div>`;
            }).join('')}
          </div>`;
        })()}

        ${(() => {
          const pl = g.parentLegacy;
          if (!pl) return '';
          const p1 = pl.parent1;
          const p2 = pl.parent2;
          return `<div style="margin-top:12px;padding:10px 12px;border-radius:12px;background:#fefce8;border:1.5px solid #facc15;color:#713f12;">
            <div style="font-weight:800;font-size:0.84rem;margin-bottom:4px;">🏛️ Eltern-Status &amp; Gebundenes Familienerbe</div>
            <div style="font-size:0.76rem;line-height:1.45;">
              <div>• ${esc(p1.name)}: <strong>${p1.alive ? `Lebend (${p1.ageYears} J. · Gesundh. ${p1.health}%)` : '🕯️ Verstorben'}</strong></div>
              ${p2 ? `<div>• ${esc(p2.name)}: <strong>${p2.alive ? `Lebend (${p2.ageYears} J. · Gesundh. ${p2.health}%)` : '🕯️ Verstorben'}</strong></div>` : ''}
              <div style="margin-top:4px;">${pl.estateTransferred
                ? `<strong style="color:#047857;">✅ Erbe vollständig übertragen (+${formatCompactEUR(pl.transferredNet || 0)} netto)!</strong>`
                : `Gebundenes Vermögen: <strong>${formatCompactEUR(pl.estateGross || 0)}</strong> — geht erst nach dem Tod <strong>beider</strong> Eltern über!`}</div>
            </div>
            ${!pl.estateTransferred && (p1.alive || p2?.alive) ? `<button type="button" class="btn-soft" style="margin-top:7px;font-size:0.75rem;" data-action="request-parent-allowance">💶 Eltern um Starthilfe bitten (1×/Jahr)</button>` : ''}
          </div>`;
        })()}

        <h3 style="margin:16px 0 8px;">✈️ Familienurlaub, eigene Weiterbildung &amp; Vorherige Generation</h3>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
          <button type="button" class="btn-soft" style="border-color:#0284c7;color:#0369a1;" data-action="family-act" data-op="family-vacation">✈️ Familienurlaub (-1.400 €)</button>
          <button type="button" class="btn-soft" style="border-color:#7c3aed;color:#5b21b6;" data-action="family-act" data-op="edu-self">🎓 Eigene Weiterbildung (-1.200 € · +4 Wissen)</button>
        </div>
        ${(() => {
          const prevGen = ui.dynasty?.familyTree?.length ? ui.dynasty.familyTree[ui.dynasty.familyTree.length - 1] : null;
          const prevLabel = prevGen ? `${prevGen.founderName} (Gen. ${prevGen.generation})` : 'Deine Eltern';
          const ge = ensureGlobalEmpire(g);
          return `<div style="padding:9px 11px;border-radius:12px;background:var(--surface-soft);border:1px solid var(--border-light);">
            <div style="font-size:0.8rem;font-weight:700;margin-bottom:6px;">👵👴 Vorherige Generation: ${esc(prevLabel)}</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn-soft" data-action="family-act" data-op="visit-prev-gen">🏡 Besuchen (0 €)</button>
              <button type="button" class="btn-soft" data-action="family-act" data-op="advice-prev-gen">🧠 Rat einholen (+2 Wissen)</button>
              <button type="button" class="btn-soft" data-action="family-act" data-op="trip-prev-gen">✈️ Generationen-Urlaub (-900 €)</button>
            </div>
            ${ge.familyLog.length ? `<div style="margin-top:8px;font-size:0.74rem;color:var(--text-muted);">${ge.familyLog.slice(0, 3).map((l) => `<div>• Mon. ${l.month}: ${esc(l.text)}</div>`).join('')}</div>` : ''}
          </div>`;
        })()}
      </div>

      <div class="white-panel">
        <h3 style="margin-top:0;">🐾 Haustiere (${d.pets.length}/${PETS.length})</h3>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${PETS.map((pet) => {
            const has = d.pets.includes(pet.id);
            return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 11px;border-radius:12px;background:${has ? '#ecfdf5' : 'var(--surface-soft)'};border:1px solid ${has ? '#6ee7b7' : 'var(--border-light)'};">
              <div><strong>${pet.icon} ${esc(pet.name)}</strong> <span style="font-size:0.74rem;color:var(--text-muted);">(${pet.monthlyCost} €/M. · ${pet.stress} Stress)</span><div style="font-size:0.75rem;color:var(--text-muted);">${esc(pet.desc)}</div></div>
              ${has ? '<span class="perk-owned-badge">✅ Bei dir</span>' : `<button type="button" class="btn-soft" data-action="priv-deep" data-op="adopt-pet" data-arg="${pet.id}">Adoptieren (-${formatEUR(pet.buyCost)})</button>`}
            </div>`;
          }).join('')}
        </div>
      </div>
    </div>`;
  }

  if (tab === 'lifestyle') {
    return `<div class="room-columns">
      <div class="white-panel">
        <h3 style="margin-top:0;">💪 Dauerhafte Routinen &amp; Stress-Schutz</h3>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-bottom:14px;">
          ${ROUTINES.map((r) => {
            const on = d.routines.includes(r.id);
            return `<button type="button" class="btn-soft" style="text-align:left;${on ? 'border-color:#10b981;background:#ecfdf5;color:#065f46;' : ''}" data-action="priv-deep" data-op="toggle-routine" data-arg="${r.id}">
              <strong>${r.icon} ${esc(r.name)} ${on ? '✅' : ''}</strong><div style="font-size:0.72rem;opacity:0.85;">${r.cost ? `-${r.cost} €/M.` : 'Gratis'} · ${r.stress} Stress · +${r.health} Gesund.</div>
            </button>`;
          }).join('')}
        </div>

        <h3 style="margin:8px 0;">🎸 Hobbys leveln (Stufe 3+ bringt Dauer-Boni!)</h3>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;">
          ${HOBBIES.map((h) => {
            const lv = d.hobbies[h.id] || 0;
            return `<button type="button" class="btn-soft" style="text-align:left;" data-action="priv-deep" data-op="practice-hobby" data-arg="${h.id}" ${lv >= 10 ? 'disabled' : ''}>
              <strong>${h.icon} ${esc(h.name)} (Lv.${lv}/10)</strong><div style="font-size:0.71rem;opacity:0.82;">-${h.cost} € · ${esc(h.bonusText)}</div>
            </button>`;
          }).join('')}
        </div>
      </div>

      <div class="white-panel">
        <h3 style="margin-top:0;">✈️ Urlaube &amp; Auszeiten</h3>
        <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:14px;">
          ${VACATIONS.map((v) => `<button type="button" class="btn-soft" style="display:flex;justify-content:space-between;align-items:center;" data-action="priv-deep" data-op="take-vacation" data-arg="${v.id}">
            <span><strong>${v.icon} ${esc(v.name)}</strong> ${d.vacationsTaken.includes(v.id) ? '✅' : ''} <small>(${v.stress} Stress · +${v.happy} Glück)</small></span>
            <strong>-${formatEUR(v.cost)}</strong>
          </button>`).join('')}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;margin:10px 0 6px;">
          <h3 style="margin:0;">✨ Persönliche Bucket-List (${d.bucketDone.length}/${BUCKET_LIST.length})</h3>
          ${!d.hasLicense ? `<button type="button" class="btn-soft" style="font-size:0.74rem;" data-action="priv-deep" data-op="get-license">🚗 Führerschein (-1.800 €)</button>` : ''}
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:5px;">
          ${BUCKET_LIST.map((bl) => {
            const done = d.bucketDone.includes(bl.id);
            return `<div style="padding:6px 8px;border-radius:9px;font-size:0.76rem;background:${done ? '#ecfdf5' : 'var(--surface-soft)'};border:1px solid ${done ? '#6ee7b7' : 'var(--border-light)'};">${done ? '✅' : bl.icon} ${esc(bl.name)}</div>`;
          }).join('')}
        </div>
      </div>
    </div>`;
  }

  if (tab === 'bitlife') {
    try {
      const bl = ensureBitlife(g) || { residenceCountry: 'de', licenses: [], timeline: [], ribbons: [] };
      const ribbons = evaluateLifeRibbons(g) || [];
      const resC = WORLD_COUNTRIES.find((c) => c.id === bl.residenceCountry) || WORLD_COUNTRIES[0];
      const healthVal = g.lifecycle?.enabled ? Math.round(g.lifecycle.health || 80) : Math.max(20, 100 - Math.round((d?.stress || 20) * 0.6));
      const blLicenses = Array.isArray(bl.licenses) ? bl.licenses : [];
      const blRibbons = Array.isArray(bl.ribbons) ? bl.ribbons : [];
      const blTimeline = Array.isArray(bl.timeline) ? bl.timeline : [];
      return `<div class="room-columns">
      <div class="white-panel">
        <h3 style="margin-top:0;">🎭 Charakter-Werte, Arzt, Promi &amp; Gericht</h3>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:12px;text-align:center;">
          <div style="padding:7px;border-radius:10px;background:var(--surface-soft);">❤️ Gesund.<br/><strong>${healthVal}%</strong></div>
          <div style="padding:7px;border-radius:10px;background:var(--surface-soft);">😊 Glück<br/><strong>${Math.round(life?.happiness || 70)}%</strong></div>
          <div style="padding:7px;border-radius:10px;background:var(--surface-soft);">🧠 Wissen<br/><strong>${g.knowledge || 0}</strong></div>
          <div style="padding:7px;border-radius:10px;background:var(--surface-soft);">✨ Ruf<br/><strong>${Math.round(g.hype || 0)}</strong></div>
        </div>

        ${bl.pendingLawsuit ? `<div style="padding:10px 12px;border-radius:12px;background:#fef2f2;border:1.5px solid #ef4444;color:#991b1b;margin-bottom:10px;">
          <strong>⚖️ Offener Gerichtsprozess: ${esc(bl.pendingLawsuit.title)}</strong> (Strafe: ${formatEUR(bl.pendingLawsuit.penalty || 18000)})
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
            <button type="button" class="btn-soft" data-action="bitlife-act" data-op="resolve-lawsuit" data-arg="settle">🤝 Vergleich (-${formatCompactEUR(Math.round((bl.pendingLawsuit.penalty || 18000) * 0.4))})</button>
            <button type="button" class="btn-soft" data-action="bitlife-act" data-op="resolve-lawsuit" data-arg="public">⚖️ Pflichtanwalt (-1,2k €)</button>
            <button type="button" class="btn-primary" data-action="bitlife-act" data-op="resolve-lawsuit" data-arg="star-lawyer">🏛️ Star-Kanzlei (-6k € · 84 % Sieg!)</button>
          </div>
        </div>` : ''}

        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
          <button type="button" class="btn-soft" data-action="bitlife-act" data-op="doctor-check">🩺 Arzt-Checkup (-140 €)</button>
          <button type="button" class="btn-soft" data-action="bitlife-act" data-op="doctor-reha">🏥 Reha-Kur (-950 €)</button>
          <button type="button" class="btn-soft" style="border-color:#d97706;color:#92400e;" data-action="bitlife-act" data-op="fame-book">📖 Buch schreiben (+650 €/M.)</button>
          <button type="button" class="btn-soft" style="border-color:#7c3aed;color:#5b21b6;" data-action="bitlife-act" data-op="fame-tv">📺 TV-Talkshow (+1.800 €)</button>
          <button type="button" class="btn-soft" style="border-color:#dc2626;color:#b91c1c;" data-action="bitlife-act" data-op="gray-deal">🕶️ Grauzonen-Deal (+14k € · Risiko!)</button>
        </div>

        ${(() => {
          const em = ensureEmigrationState(g) || { companyTaxCountry: 'de', exitTaxDebt: 0, exitTaxMonthly: 0, pendingPlan: null };
          const targetId = ui.emigrateTarget && ui.emigrateTarget !== bl.residenceCountry ? ui.emigrateTarget : (WORLD_COUNTRIES.find((c) => c.id !== bl.residenceCountry)?.id || 'ch');
          const tC = WORLD_COUNTRIES.find((c) => c.id === targetId) || WORLD_COUNTRIES[1];
          const tProf = getCountryProfile(targetId);
          const taxC = WORLD_COUNTRIES.find((c) => c.id === (em.companyTaxCountry || 'de')) || WORLD_COUNTRIES[0];
          const previewExitTax = ui.emigrateCompanyMode === 'move' ? calculateExitTax(g, m?.valuation || 0) : 0;
          const plan = em.pendingPlan;
          const planVotes = Array.isArray(plan?.votes) ? plan.votes : [];
          return `<div style="padding:10px 12px;border-radius:12px;background:var(--surface-soft);border:1px solid var(--border-light);margin-bottom:12px;">
            <h3 style="margin:0 0 6px;">🌍 Auswandern, Steuern &amp; Familienrat</h3>
            <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:8px;">
              Wohnsitz: <strong>${resC.emoji} ${esc(resC.name)}</strong> · Firmensitz (Steuer): <strong>${taxC.emoji} ${esc(taxC.name)}</strong> (${Math.round((m?.effectiveTaxRate || 0.3) * 100)} % eff.)
              ${em.exitTaxDebt > 0 ? ` · <span style="color:#b91c1c;font-weight:700;">Wegzugssteuer-Rest: ${formatCompactEUR(em.exitTaxDebt)} (${formatCompactEUR(em.exitTaxMonthly || 0)}/M.)</span>` : ''}
            </div>
            <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px;">
              ${WORLD_COUNTRIES.map((c) => `<button type="button" class="btn-soft" style="padding:4px 7px;font-size:0.72rem;${c.id === bl.residenceCountry ? 'background:#059669;color:#fff;' : c.id === targetId ? 'background:var(--brand-indigo);color:#fff;' : ''}" data-action="emigrate-select-country" data-country="${c.id}">${c.emoji} ${esc(c.name)}</button>`).join('')}
            </div>
            <div style="padding:8px 10px;border-radius:10px;background:var(--surface-card);border:1px solid var(--border-light);font-size:0.76rem;margin-bottom:8px;">
              <div style="font-weight:800;margin-bottom:4px;">${tC.emoji} ${esc(tC.name)} · Firmensteuer ~${Math.round((tProf.corpTaxRate || 0.25) * 100)} % · Lebenshaltung ${Math.round((tProf.costOfLivingMult || 1) * 100)} %</div>
              <div style="color:#047857;">✅ Vorteile: ${(tProf.pros || []).map((p) => esc(p)).join(' · ')}</div>
              <div style="color:#b91c1c;margin-top:2px;">⚠️ Nachteile: ${(tProf.cons || []).map((p) => esc(p)).join(' · ')}</div>
              <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:7px;">
                <button type="button" class="btn-soft" style="font-size:0.72rem;padding:4px 8px;${ui.emigrateCompanyMode === 'move' ? 'background:#4f46e5;color:#fff;' : ''}" data-action="emigrate-company-mode" data-mode="move">🏢 Firma mitnehmen (${previewExitTax > 0 ? `12 % Wegzugssteuer: ${formatCompactEUR(previewExitTax)}` : '0 € Wegzugssteuer'})</button>
                <button type="button" class="btn-soft" style="font-size:0.72rem;padding:4px 8px;${ui.emigrateCompanyMode === 'stay_de' ? 'background:#4f46e5;color:#fff;' : ''}" data-action="emigrate-company-mode" data-mode="stay_de">🇩🇪 Firma in DE belassen (0 € Wegzugssteuer)</button>
              </div>
            </div>
            ${!plan
              ? `<button type="button" class="btn-primary" style="font-size:0.78rem;" data-action="emigrate-council" data-country="${tC.id}">🗳️ Familienrat befragen &amp; Umzug nach ${esc(tC.name)} planen (-3.500 €)</button>`
              : `<div style="padding:9px 11px;border-radius:10px;background:${plan.familyApproved ? '#ecfdf5' : '#fffbeb'};border:1.5px solid ${plan.familyApproved ? '#10b981' : '#f59e0b'};font-size:0.76rem;">
                  <div style="font-weight:800;margin-bottom:5px;">🗳️ Ergebnis Familienrat (${esc((WORLD_COUNTRIES.find((x) => x.id === plan.countryId) || tC).name)}): ${plan.familyApproved ? '✅ Zustimmung!' : '⚠️ Bedenken / Widerspruch!'}</div>
                  ${planVotes.length === 0
                    ? `<div>Du bist ungebunden — freie Entscheidung!</div>`
                    : planVotes.map((v) => `<div>${v.yes ? '✅' : '❌'} <strong>${esc(v.who)}:</strong> ${esc(v.reason)}</div>`).join('')}
                  ${plan.exitTaxAmount > 0 ? `<div style="margin-top:4px;color:#991b1b;font-weight:700;">🏛️ Deutsche Wegzugsbesteuerung (§ 6 AStG): ${formatCompactEUR(plan.exitTaxAmount)} (Einmalig oder 7-Jahres-Raten)</div>` : ''}
                  <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:8px;">
                    ${!plan.familyApproved ? `
                      <button type="button" class="btn-soft" style="font-size:0.72rem;" data-action="emigrate-convince" data-kind="vacation">🏖️ Schnupper-Urlaub (-1.800 €)</button>
                      <button type="button" class="btn-soft" style="font-size:0.72rem;" data-action="emigrate-convince" data-kind="lifestyle">🏫 Privatschule &amp; Komfort (-3.200 €)</button>
                      <button type="button" class="btn-soft" style="font-size:0.72rem;border-color:#dc2626;color:#b91c1c;" data-action="emigrate-exec" data-pay="installment" data-force="1">⚠️ Gegen Willen umziehen (Trennungsrisiko!)</button>
                    ` : `
                      <button type="button" class="btn-primary" style="font-size:0.74rem;" data-action="emigrate-exec" data-pay="installment" data-force="0">✈️ Jetzt auswandern${plan.exitTaxAmount > 0 ? ' (7-Jahres-Raten)' : ''}</button>
                      ${plan.exitTaxAmount > 0 ? `<button type="button" class="btn-soft" style="font-size:0.72rem;" data-action="emigrate-exec" data-pay="lump" data-force="0">💶 Sofort zahlen (-${formatCompactEUR(plan.exitTaxAmount)})</button>` : ''}
                    `}
                    <button type="button" class="btn-soft" style="font-size:0.72rem;" data-action="emigrate-cancel">✖ Abbrechen</button>
                  </div>
                </div>`}
          </div>`;
        })()}

        <h3 style="margin:10px 0 6px;">🪪 Führerscheine &amp; Lizenzen (${blLicenses.length}/${LICENSES_CATALOG.length})</h3>
        <div style="display:flex;flex-direction:column;gap:6px;">
          ${LICENSES_CATALOG.map((lic) => {
            const has = blLicenses.includes(lic.id);
            return `<div style="display:flex;justify-content:space-between;align-items:center;padding:7px 10px;border-radius:10px;background:${has ? '#ecfdf5' : 'var(--surface-soft)'};border:1px solid ${has ? '#6ee7b7' : 'var(--border-light)'};font-size:0.78rem;">
              <div><strong>${lic.icon} ${esc(lic.name)}</strong><div style="font-size:0.72rem;color:var(--text-muted);">${esc(lic.desc)}</div></div>
              ${has ? '<span class="perk-owned-badge">✅ Bestanden</span>' : `<button type="button" class="btn-soft" data-action="bitlife-act" data-op="buy-license" data-arg="${lic.id}">-${formatCompactEUR(lic.cost)}</button>`}
            </div>`;
          }).join('')}
        </div>

        ${(() => {
          const quals = ensureQualifications(g) || [];
          const fbs = Array.isArray(g.fortbildungenDone) ? g.fortbildungenDone : [];
          return `<h3 style="margin:14px 0 6px;">🎓 Umschulung, Meisterkurs &amp; Studien-Zulassung (${quals.length}/${RETRAINING_CATALOG.length})</h3>
          <div style="font-size:0.74rem;color:var(--text-muted);margin-bottom:6px;">Für zulassungspflichtige Branchen (Meisterpflicht, Studienpflicht, IHK-Fachkunde) brauchst du den passenden Abschluss!</div>
          <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:12px;">
            ${RETRAINING_CATALOG.map((c) => {
              const has = quals.includes(c.id);
              return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 10px;border-radius:10px;background:${has ? '#ecfdf5' : 'var(--surface-soft)'};border:1px solid ${has ? '#6ee7b7' : 'var(--border-light)'};font-size:0.77rem;">
                <div><strong>${c.icon} ${esc(c.name)}</strong><div style="font-size:0.71rem;color:var(--text-muted);">${esc(c.desc)}</div></div>
                ${has ? '<span class="perk-owned-badge">✅ Qualifiziert</span>' : `<button type="button" class="btn-soft" data-action="retrain-course" data-course="${c.id}">-${formatCompactEUR(c.cost)}</button>`}
              </div>`;
            }).join('')}
          </div>
          <h3 style="margin:10px 0 6px;">📚 Berufliche Fortbildungen (${fbs.length}/${FORTBILDUNG_CATALOG.length})</h3>
          <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:12px;">
            ${FORTBILDUNG_CATALOG.map((f) => {
              const has = fbs.includes(f.id);
              return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 10px;border-radius:10px;background:${has ? '#eef2ff' : 'var(--surface-soft)'};border:1px solid ${has ? '#818cf8' : 'var(--border-light)'};font-size:0.77rem;">
                <div><strong>${f.icon} ${esc(f.name)}</strong><div style="font-size:0.71rem;color:var(--text-muted);">${esc(f.desc)}</div></div>
                ${has ? '<span class="perk-owned-badge">✅ Erledigt</span>' : `<button type="button" class="btn-soft" data-action="take-fortbildung" data-fb="${f.id}">-${formatCompactEUR(f.cost)}</button>`}
              </div>`;
            }).join('')}
          </div>
          ${(!g.lifecycle?.enabled || g.lifecycle?.hasBigCompany) ? `<h3 style="margin:10px 0 6px;">🔄 Branchenwechsel mit deinen Abschlüssen (-5.000 €)</h3>
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            ${STARTUP_IDEAS.slice(0, 12).map((idea) => {
              const qInfo = getQualificationInfo(idea.id);
              const qCheck = checkSectorQualification(g, idea.id);
              const cur = g.ideaId === idea.id;
              return `<button type="button" class="btn-soft" style="font-size:0.71rem;padding:4px 8px;${cur ? 'background:#059669;color:#fff;' : !qCheck.allowed ? 'opacity:0.6;' : ''}" data-action="switch-sector" data-idea="${idea.id}" title="${esc(qInfo.label)}" ${cur ? 'disabled' : ''}>${idea.emoji} ${esc(idea.name.slice(0, 18))} ${qCheck.allowed ? '' : '🔒'}</button>`;
            }).join('')}
          </div>` : ''}`;
        })()}
      </div>

      <div class="white-panel">
        <h3 style="margin-top:0;">🎗️ Lebens-Ribbons (${ribbons.length}/${LIFE_RIBBONS.length})</h3>
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:14px;">
          ${LIFE_RIBBONS.map((r) => {
            const got = blRibbons.includes(r.id);
            return `<span class="album-pill ${got ? 'got' : 'locked'}">${got ? `${r.icon} ${esc(r.name)}` : '🔒 ???'}</span>`;
          }).join('')}
        </div>

        <h3 style="margin:10px 0 6px;">📜 Lebens-Timeline (${blTimeline.length} Stationen)</h3>
        ${blTimeline.length === 0
          ? `<p style="font-size:0.82rem;color:var(--text-muted);">Deine großen Lebens-Meilensteine werden hier automatisch chronologisch gesammelt.</p>`
          : `<div style="max-height:280px;overflow-y:auto;display:flex;flex-direction:column;gap:5px;">${blTimeline.map((t) => `<div style="padding:6px 9px;border-radius:9px;background:var(--surface-soft);font-size:0.78rem;"><strong>Mon. ${t.month} · ${t.emoji}</strong> ${esc(t.text)}</div>`).join('')}</div>`}
      </div>
    </div>`;
    } catch (err) {
      console.error('BitLife tab error:', err);
      return `<div class="white-panel" style="border:2px solid #f59e0b;"><h3>⚠️ Ansicht wurde geschützt geladen</h3><p style="font-size:0.82rem;">Fehlerdetail: <code>${esc(err?.message || String(err))}</code></p><button type="button" class="btn-soft" data-action="priv-tab" data-tab="home">Zurück zu Zuhause</button></div>`;
    }
  }

  return `<div class="room-columns">
    <div class="white-panel">
      <h3 style="margin-top:0;">📈 Privater ETF-Sparplan (sicher getrennt von der Firma!)</h3>
      <div style="padding:10px 12px;border-radius:12px;background:var(--surface-soft);margin-bottom:10px;">
        <div>Geschütztes Privat-ETF-Depot: <strong style="font-size:1.1rem;color:#059669;">${formatEUR(d.etfBalance || 0)}</strong></div>
        <div style="font-size:0.78rem;color:var(--text-muted);">Laufender Sparplan: <strong>${formatEUR(d.etfMonthly || 0)}/Mon.</strong> (~7 % Jahresrendite durch Zinseszins)</div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;">
        ${[0, 100, 300, 1000, 2500].map((amt) => `<button type="button" class="btn-soft" style="${(d.etfMonthly || 0) === amt ? 'background:#4f46e5;color:#fff;' : ''}" data-action="priv-deep" data-op="set-etf" data-arg="${amt}">${amt === 0 ? 'Aus' : `${amt} €/M.`}</button>`).join('')}
      </div>

      <h3 style="margin:10px 0 6px;">🛡️ Private Absicherung &amp; Testament</h3>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
        <button type="button" class="btn-soft" style="${d.buInsurance ? 'border-color:#059669;color:#047857;' : ''}" data-action="priv-deep" data-op="toggle-ins" data-arg="bu">🛡️ BU-Versicherung ${d.buInsurance ? '(Aktiv ✅)' : '(-85 €/M.)'}</button>
        <button type="button" class="btn-soft" style="${d.healthPlus ? 'border-color:#059669;color:#047857;' : ''}" data-action="priv-deep" data-op="toggle-ins" data-arg="health">🏥 Privat-Zusatz ${d.healthPlus ? '(Aktiv ✅)' : '(-65 €/M.)'}</button>
      </div>
      <div style="font-size:0.78rem;font-weight:700;margin-bottom:5px;">📜 Testament für die nächste Generation:</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button type="button" class="btn-soft" style="${d.willMode === 'kids' ? 'background:#4f46e5;color:#fff;' : ''}" data-action="priv-deep" data-op="set-will" data-arg="kids">👶 100 % an Kinder</button>
        <button type="button" class="btn-soft" style="${d.willMode === 'split' ? 'background:#4f46e5;color:#fff;' : ''}" data-action="priv-deep" data-op="set-will" data-arg="split">⚖️ 50/50 Kinder &amp; Stiftung</button>
        <button type="button" class="btn-soft" style="${d.willMode === 'foundation' ? 'background:#4f46e5;color:#fff;' : ''}" data-action="priv-deep" data-op="set-will" data-arg="foundation">🌿 Gemeinnützige Stiftung</button>
      </div>
    </div>

    <div class="white-panel">
      <h3 style="margin-top:0;">🏖️ Liebhaberei &amp; Sachwerte (${formatEUR(getPrivateAssetsValue(g))} gesamt)</h3>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${LUXURY_ASSETS.map((item) => {
          const owned = d.assets.find((a) => a.id === item.id);
          return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 11px;border-radius:12px;background:${owned ? '#ecfdf5' : 'var(--surface-soft)'};border:1px solid ${owned ? '#6ee7b7' : 'var(--border-light)'};">
            <div><strong>${item.icon} ${esc(item.name)}</strong><div style="font-size:0.74rem;color:var(--text-muted);">${owned ? `Aktueller Wert: ${formatEUR(owned.value)}` : `+${item.monthlyGrowth} €/M. Wertzuwachs`}</div></div>
            ${owned ? '<span class="perk-owned-badge">✅ Im Besitz</span>' : `<button type="button" class="btn-soft" data-action="priv-deep" data-op="buy-luxury" data-arg="${item.id}">Kaufen (-${formatCompactEUR(item.cost)})</button>`}
          </div>`;
        }).join('')}
      </div>
    </div>
  </div>`;
}

// ==================== 6. ANGESTELLTENVERHÄLTNIS / HAUPTBERUF ====================
function renderJobView(g, m) {
  const job = g.job;
  const isLc = Boolean(g.lifecycle?.enabled);
  const hasBigCo = !isLc || Boolean(g.lifecycle.hasBigCompany);
  job.NettoText = `${formatEUR(m.priv.netEarnedIncome)} Netto`;

  return `
    <div class="play-shell">
      ${renderTopGameBar(g, m)}

      <div class="room-detail-wrap">
        <div class="room-topbar">
          <div>
            <h2 style="margin:0;">💼 Dein Angestelltenverhältnis (${esc(job.employerName)})</h2>
            <span style="font-size:0.84rem;color:var(--text-muted);">
              Position: <strong>${esc(job.positionTitle)}</strong> · ${job.hoursPct} % Arbeitszeit · Brutto ${formatEUR(Math.round(job.grossMonthlySalary * (job.hoursPct / 100)))}/Mon.
            </span>
          </div>
          <button type="button" class="btn-soft" data-action="back-to-tower">← ${hasBigCo ? 'Hauptquartier' : 'Lebens-Zentrale'}</button>
        </div>

        ${renderEmploymentSceneSVG(job)}

        <div class="room-columns">
          <div class="white-panel">
            <h3>📋 Pflichten, Leistung &amp; Arbeitsrecht im Hauptberuf</h3>
            <div class="stat-line"><span>Leistungs-Bewertung der Chefin</span><strong style="color:${job.jobPerformance < 45 ? 'var(--coral)' : 'var(--emerald)'}">${job.jobPerformance} / 100</strong></div>
            <div class="stat-line"><span>Nebentätigkeits-Genehmigung</span><strong>${job.bossApprovalStatus === 'approved' ? '✅ Schriftlich genehmigt' : job.bossApprovalStatus === 'secret-risk' ? '⚠️ Heimlich (Abmahn-Risiko!)' : '⏳ Noch ungeklärt'}</strong></div>
            <div class="stat-line"><span>Sparrate aufs Privatkonto</span><strong style="color:var(--emerald);">+${formatEUR(m.priv.monthlySavingsDelta)} / Mon.</strong></div>
            <div class="stat-line"><span>Aktionspunkte</span><strong>${m.maxAp} AP / Monat</strong></div>

            <div style="margin-top:14px;display:flex;flex-direction:column;gap:9px;">
              ${
                !job.bossNotified
                  ? `<button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="boss-notify" data-honest="true">
                      ✅ Nebentätigkeit offiziell bei Vorgesetzter anzeigen (empfohlen!)
                    </button>`
                  : ''
              }
              <button type="button" class="btn-cta" style="margin:0;" data-action="do-job-duty" ${job.workTaskDoneThisMonth ? 'disabled' : ''}>
                ${job.workTaskDoneThisMonth ? '✅ Monats-Projekt beim Arbeitgeber erledigt' : '💼 Pflicht-Projekt im Hauptjob abliefern (+14 Leistung, Chance auf Beförderung!)'}
              </button>
              ${
                isLc && g.lifecycle.activeCareerId && job.level < 4
                  ? `<button type="button" class="btn-soft" style="border-color:var(--brand-indigo);color:var(--brand-indigo);" data-action="promote-career-job" ${job.jobPerformance < 82 || g.actionsLeft < 1 ? 'disabled' : ''}>
                      📈 Karriere-Beförderung beantragen (Stufe ${job.level}/4 · ab 82 Leistung · 1 AP)
                    </button>`
                  : ''
              }
            </div>
          </div>

          <div class="white-panel">
            <h3>⏱️ Teilzeit-Brücke, Abfindung oder Vollzeit-Sprung</h3>
            <p style="font-size:0.83rem;color:var(--text-body);margin-top:0;">
              Tipp: Reduzierst du im Hauptberuf auf <strong>60 % Teilzeit</strong>, gewinnst du bereits <strong>+1 vollen Aktionspunkt</strong> fürs eigene Unternehmen, behältst aber 60 % deines sicheren Gehalts!
            </p>
            <div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap;">
              ${[100, 80, 60]
                .map(
                  (pct) => `
                <button type="button" class="btn-soft" style="${job.hoursPct === pct ? 'background:var(--brand-indigo);color:#fff;' : ''}" data-action="set-job-hours" data-pct="${pct}">
                  ${pct} % (${pct === 60 ? '2 AP!' : '1 AP'})
                </button>`
                )
                .join('')}
            </div>

            <div style="padding-top:12px;border-top:1px solid var(--border-light);display:flex;flex-direction:column;gap:9px;">
              <button type="button" class="btn-soft" style="border-color:#d97706;color:#92400e;" data-action="negotiate-severance" ${job.jobPerformance < 65 ? 'disabled' : ''}>
                🤝 Aufhebungsvertrag mit Abfindung verhandeln (ab 65 Job-Leistung)
              </button>
              <button type="button" class="btn-cta" style="margin:0;background:linear-gradient(135deg,#059669,#10b981);" data-action="open-quit-modal">
                🚀 Job kündigen – 100 % Vollzeit gründen (inkl. Gründungszuschuss-Prüfung)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ==================== 7. IMPERIUMS-PENTHOUSE (INKL. VERMÄCHTNIS-SPENDENQUOTE & SERIEN-BONUS!) ====================
function renderPenthouseView(g, m) {
  return `
    <div class="play-shell">
      ${renderTopGameBar(g, m)}

      <div class="room-detail-wrap">
        <div class="white-panel" style="margin-bottom:16px;background:linear-gradient(135deg,#fffbeb,#f3f0ff);border:2px solid #fde68a;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
            <div>
              <span style="font-size:0.78rem;font-weight:800;color:#92400e;text-transform:uppercase;">🏙️ GründerWerk Imperiums-Penthouse</span>
              <h1 style="margin:4px 0;">Deine unternehmerische Freiheit, ${esc(g.founderName)}!</h1>
            </div>
            <button type="button" class="btn-soft" data-action="back-to-tower">← Hauptquartier</button>
          </div>

          <div class="report-kpi-grid" style="margin-top:12px;margin-bottom:0;">
            <div class="report-kpi-box" style="background:#fff;"><div style="font-size:0.73rem;color:var(--text-muted);">Privat-Erspartes</div><strong style="font-size:1.12rem;color:var(--emerald);">${formatEUR(g.privateLife.savings)}</strong></div>
            <div class="report-kpi-box" style="background:#fff;"><div style="font-size:0.73rem;color:var(--text-muted);">Gesamtvermögen</div><strong style="font-size:1.12rem;">${formatCompactEUR(m.totalFounderWealth)}</strong></div>
            <div class="report-kpi-box" style="background:#fff;"><div style="font-size:0.73rem;color:var(--text-muted);">Gemeinwohl-Faktor</div><strong style="font-size:1.12rem;color:#059669;">${m.impactMultiplier.toFixed(2)}x</strong></div>
            <div class="report-kpi-box" style="background:#fff;"><div style="font-size:0.73rem;color:var(--text-muted);">GründerWerk-Index</div><strong style="font-size:1.18rem;color:var(--brand-indigo);">${formatNumber(m.gruenderWerkIndex)}</strong></div>
          </div>
        </div>

        <div class="penthouse-grid">
          <div style="display:flex;flex-direction:column;gap:16px;">
            <div class="empire-cards-grid">
              <div class="white-panel">
                <h3>🏛️ ${esc(g.companyName)} (${g.capTable.founderPct.toFixed(1)} %)</h3>
                <p style="font-size:0.83rem;color:var(--text-body);">Bewertung: <strong>${formatCompactEUR(m.valuation)}</strong></p>
                <button type="button" class="btn-cta" style="margin-top:6px;" data-action="execute-ipo" ${g.isPublicIpo || m.valuation < 5_000_000 ? 'disabled' : ''}>
                  🔔 ${g.isPublicIpo ? 'Börsennotiert ✅' : 'Börsengang (ab 5 Mio. €)'}
                </button>
                <button type="button" class="btn-soft" style="width:100%;margin-top:7px;border-color:#059669;color:#047857;" data-action="trigger-exit">
                  🥂 Firma verkaufen &amp; Urkunde
                </button>
                <button type="button" class="btn-soft" style="width:100%;margin-top:7px;color:var(--coral);" data-action="abandon-serial">
                  🧑‍🚀 Aufgeben &amp; Serien-Neustart (+25.000 € Bonus)
                </button>
              </div>

              <div class="white-panel">
                <h3>🏦 Eigener Beteiligungs-Fonds</h3>
                <p style="font-size:0.83rem;color:var(--text-body);">15 Mio. € Fondsvolumen („2 und 20“). Ab 1 Mio. € Vermögen &amp; 100k € Eigenanteil.</p>
                <button type="button" class="btn-cta" data-action="launch-vc-fund" ${g.career.vcFundActive ? 'disabled' : ''}>
                  ${g.career.vcFundActive ? '✅ Fonds aktiv (+12.000 €/Mon.)' : '🏦 15-Mio.-€-Fonds starten'}
                </button>
              </div>

              <div class="white-panel">
                <h3>🛠️ Sanierungs-Mission</h3>
                <p style="font-size:0.83rem;color:var(--text-body);">Übernimm eine Krisenfirma mit 95 Kunden, Schulden &amp; 5 gestressten Mitarbeitenden!</p>
                <button type="button" class="btn-soft" style="width:100%;margin-top:6px;" data-action="start-turnaround">🚨 Sanierung übernehmen</button>
              </div>
            </div>

            <div class="white-panel">
              <h3>👼 Business-Angel-Club</h3>
              <div class="method-grid-2">
                ${ANGEL_STARTUPS.map((st) => {
                  const ex = g.career.angelInvestments.find((a) => a.id === st.id);
                  return `<div class="method-card" style="text-align:left;"><div style="display:flex;justify-content:space-between;"><strong>${st.emoji} ${esc(st.name)}</strong><span class="rank-badge">${st.equityPct} %</span></div><div style="font-size:0.76rem;color:var(--text-body);margin:4px 0 8px;">${esc(st.pitch)}</div>${ex ? `<strong style="font-size:0.8rem;color:var(--emerald);">${ex.exited ? '🥂 Exit realisiert!' : `📈 Wert: ${formatEUR(ex.currentVal)}`}</strong>` : `<button type="button" class="btn-soft" style="width:100%;" data-action="angel-invest" data-id="${st.id}">💶 ${formatEUR(st.ticket)} investieren</button>`}</div>`;
                }).join('')}
              </div>
            </div>

            <div class="white-panel">
              <h3>💜 Dein Vermächtnis &amp; Stiftungs-Versprechen</h3>
              <p style="font-size:0.82rem;color:var(--text-body);margin-top:0;">
                Welchen Teil deines Vermögens widmest du dauerhaft dem Gemeinwohl?
              </p>
              <div style="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:12px;">
                ${[0, 10, 25, 50, 90]
                  .map(
                    (pct) => `
                  <button type="button" class="btn-soft" style="${g.career.legacyPledgePct === pct ? 'background:var(--brand-indigo);color:#fff;' : ''}" data-action="set-pledge" data-pct="${pct}">
                    ${pct} % Versprechen
                  </button>`
                  )
                  .join('')}
              </div>
              <div style="display:flex;flex-direction:column;gap:8px;">
                ${LEGACY_PROJECTS.map((lp) => {
                  const done = g.career.legacyProjects.some((p) => p.id === lp.id);
                  return `<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 13px;background:var(--surface-soft);border-radius:13px;"><div><strong>${esc(lp.name)}</strong> <span style="color:#059669;font-weight:700;">(+${lp.impactBonus}x)</span><div style="font-size:0.75rem;color:var(--text-body);">${esc(lp.desc)}</div></div><button type="button" class="btn-soft" data-action="fund-legacy" data-id="${lp.id}" ${done ? 'disabled' : ''}>${done ? '✅ Gestiftet' : `${formatCompactEUR(lp.minDonation)} stiften`}</button></div>`;
                }).join('')}
              </div>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:16px;">
            <div class="white-panel">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <h3 style="margin:0;">👤 Dein Profil</h3>
                <button type="button" class="btn-soft" style="white-space:nowrap;padding:4px 10px;font-size:0.78rem;" data-action="toggle-edit-profile">${ui.editingProfile ? 'Fertig' : '✏️ Bearbeiten'}</button>
              </div>
              <div style="display:flex;align-items:center;gap:12px;margin-top:12px;">
                <div style="width:60px;height:60px;border-radius:16px;overflow:hidden;flex-shrink:0;">${renderCharacterAvatar(g.archetypeId, '🚀', '#dcd7fe')}</div>
                <div style="flex:1;">
                  ${
                    ui.editingProfile
                      ? `<input id="inp-edit-founder" class="clean-input" style="padding:6px 9px;margin-bottom:5px;" value="${esc(g.founderName)}" />
                         <input id="inp-edit-motto" class="clean-input" style="padding:6px 9px;font-size:0.8rem;" value="${esc(g.founderMotto)}" />`
                      : `<strong>${esc(g.founderName)}</strong><div style="font-size:0.8rem;color:var(--text-muted);font-style:italic;">„${esc(g.founderMotto)}“</div>`
                  }
                </div>
              </div>
            </div>

            <div class="white-panel">
              <h3>🏅 Ehren-Abzeichen (${g.career.achievements.length}/${ACHIEVEMENTS.length})</h3>
              <div style="display:flex;flex-direction:column;gap:7px;">
                ${ACHIEVEMENTS.map((ach) => {
                  const unlocked = g.career.achievements.includes(ach.id);
                  return `<div style="display:flex;align-items:center;gap:9px;padding:7px 10px;border-radius:11px;background:${unlocked ? '#ecfdf5' : 'var(--surface-soft)'};opacity:${unlocked ? '1' : '0.55'};"><span>${unlocked ? ach.icon : '🔒'}</span><div><strong style="font-size:0.82rem;display:block;">${esc(ach.title)}</strong><span style="font-size:0.72rem;color:var(--text-body);">${esc(ach.desc)}</span></div></div>`;
                }).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ==================== 7B. REALISTISCHES IMMOBILIEN-PORTFOLIO & 5-PHASEN-BAUTRÄGER-ZENTRUM ====================
function renderEnergyBadge(cls) {
  const safeClass = cls === 'A+' ? 'Aplus' : cls || 'E';
  return `<span class="energy-badge energy-${esc(safeClass)}">Energie ${esc(cls)}</span>`;
}

function renderImmoCompanyHubContent(g, m) {
  const sub = g.immoHubSubTab || 'market';
  const fin = FINANCING_MODES.find((f) => f.id === ui.selectedFinancingMode) || FINANCING_MODES[1];

  const kpiStrip = `
    <div class="immo-kpi-strip">
      <div class="immo-kpi-card">
        <span>🏘️ Eigener Hausbestand</span>
        <strong>${m.pf.buildingCount} ${m.pf.buildingCount === 1 ? 'Haus' : 'Häuser'} · ${m.pf.totalUnits} WE</strong>
      </div>
      <div class="immo-kpi-card">
        <span>💶 Nettokaltmiete / Mon.</span>
        <strong style="color:var(--emerald);">+${formatEUR(m.pf.monthlyColdRent)}</strong>
      </div>
      <div class="immo-kpi-card">
        <span>🏦 Zins + Tilgung / Mon.</span>
        <strong style="color:var(--coral);">-${formatEUR(m.pf.monthlyInterest + m.pf.monthlyTilgung)}</strong>
      </div>
      <div class="immo-kpi-card">
        <span>⚖️ ${lex('dscr', 'DSCR (Kapitaldienst)')}</span>
        <strong style="color:${m.pf.dscr >= 1.2 ? 'var(--emerald)' : 'var(--coral)'};">${m.pf.dscr}x</strong>
      </div>
      <div class="immo-kpi-card">
        <span>🧾 ${lex('sonderafa', 'Gebäude-AfA / Mon.')}</span>
        <strong style="color:var(--brand-indigo);">${formatEUR(m.pf.monthlyAfa)} steuerfrei</strong>
      </div>
      <div class="immo-kpi-card">
        <span>💎 Netto-Substanz (NAV)</span>
        <strong>${formatCompactEUR(m.pf.netPortfolioEquity)}</strong>
      </div>
    </div>
  `;

  const subNav = `
    <div class="subtab-bar" role="tablist" style="margin-bottom:14px;">
      <button type="button" class="subtab-pill ${sub === 'market' ? 'active' : ''}" data-action="set-immo-subtab" data-sub="market">
        🔍 Ankaufs-Exposés &amp; Due Diligence (${g.realEstate.marketDeals.length})
      </button>
      <button type="button" class="subtab-pill ${sub === 'portfolio' ? 'active' : ''}" data-action="set-immo-subtab" data-sub="portfolio">
        🏘️ Eigener Hausbestand &amp; Sanierung (${m.pf.buildingCount})
      </button>
      <button type="button" class="subtab-pill ${sub === 'bautraeger' ? 'active' : ''}" data-action="set-immo-subtab" data-sub="bautraeger">
        🏗️ 5-Phasen-Bauträger &amp; Neubau (${g.realEstate.devProjects.length})
      </button>
    </div>
  `;

  // 1) ANKAUFS-EXPOSÉS & DUE DILIGENCE
  if (sub === 'market') {
    return `
      ${kpiStrip}
      ${subNav}
      <div class="white-panel" style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:8px;">
          <div>
            <strong style="font-size:0.92rem;">🏦 Bank-Finanzierungsstruktur (LTV, Zins &amp; Tilgung) für deinen nächsten Ankauf:</strong>
            <div style="font-size:0.77rem;color:var(--text-muted);">${esc(fin.desc)}</div>
          </div>
          <button type="button" class="btn-soft" data-action="immo-refresh-market">🔄 Neue Exposés anfordern</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:8px;">
          ${FINANCING_MODES.map(
            (fm) => `
            <button type="button" class="mode-choice ${ui.selectedFinancingMode === fm.id ? 'active-ceo' : ''}" data-action="pick-fin-mode" data-mode="${fm.id}">
              <strong style="font-size:0.82rem;display:block;">${esc(fm.label)}</strong>
              <span style="font-size:0.72rem;color:var(--text-muted);">Tilgung ${(fm.tilgungAnnual * 100).toFixed(1)} % p.a.</span>
            </button>`
          ).join('')}
        </div>
      </div>

      <div class="immo-deals-grid">
        ${g.realEstate.marketDeals
          .map((d) => {
            const ancPct = d.grunderwerbsteuerPct + d.notaryPct + d.brokerPct;
            const ancCost = Math.round(d.negotiatedPrice * ancPct);
            const eqDown = Math.round(d.negotiatedPrice * fin.ekPct);
            const totalCash = eqDown + ancCost;
            const estInterest = Math.round(((d.negotiatedPrice - eqDown) * fin.interestAnnual) / 12);
            const estRent = Math.round(d.annualIstRent / 12);
            return `
            <div class="immo-deal-card ${d.offMarket ? 'featured' : ''}">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                <div>
                  <strong style="font-size:1rem;display:block;">${d.emoji} ${esc(d.title)}</strong>
                  <span style="font-size:0.76rem;color:var(--text-muted);">📍 ${esc(d.location)} · ${d.units} WE · ${d.areaSqm} m²</span>
                </div>
                <div style="display:flex;gap:5px;flex-wrap:wrap;justify-content:flex-end;">
                  ${d.offMarket ? `<span class="rank-badge" style="background:#dcfce7;color:#065f46;">🤫 Off-Market (0 % Makler)</span>` : ''}
                  ${renderEnergyBadge(d.energyClass)}
                </div>
              </div>

              <div class="stat-line">
                <span>Kaufpreis (Faktor <strong>${d.factor}x</strong> · Rendite <strong>${d.grossYieldPct}%</strong>)</span>
                <strong>${d.negotiated ? `<s style="color:var(--text-muted);font-weight:500;">${formatEUR(d.askingPrice)}</s> ` : ''}${formatEUR(d.negotiatedPrice)}</strong>
              </div>
              <div class="stat-line">
                <span>Ist-Miete → Mietspiegel-Potenzial</span>
                <strong>${d.istRentSqm.toFixed(2)} € → <span style="color:var(--emerald);">${d.mietspiegelMaxSqm.toFixed(2)} €/m²</span> (Leerstand ${Math.round(d.vacancyPct * 100)}%)</strong>
              </div>
              <div class="stat-line">
                <span>Nebenkosten (${(ancPct * 100).toFixed(2)}% GrESt/Notar/Makler)</span>
                <span style="color:var(--coral);">+${formatEUR(ancCost)}</span>
              </div>
              <div class="stat-line">
                <span><strong>Benötigtes Eigenkapital (${Math.round(fin.ekPct * 100)}% EK + NK)</strong></span>
                <strong style="color:var(--brand-indigo);">${formatEUR(totalCash)}</strong>
              </div>
              <div style="font-size:0.74rem;color:var(--text-muted);">
                Monats-Vorschau ab Tag 1: Kaltmiete +${formatEUR(estRent)} vs. Bankzins -${formatEUR(estInterest)} · Ausbaupotenzial: +${d.canAddAtticUnits} DG-Wohnungen &amp; ${(d.kfwSubsidyPct * 100).toFixed(0)} % KfW-Zuschuss
              </div>

              ${
                d.inspected
                  ? `<div style="padding:8px 10px;border-radius:10px;font-size:0.76rem;background:${d.hasHiddenDefect ? '#fffbeb' : '#ecfdf5'};border:1px solid ${d.hasHiddenDefect ? '#fbbf24' : '#86efac'};">
                      ${d.hasHiddenDefect ? `⚠️ <strong>Baugutachten:</strong> ${esc(d.possibleDefect.text)} (jetzt Preis stark nachverhandeln!)` : '✅ <strong>Baugutachten:</strong> Trockene Substanz, kein versteckter Sanierungsstau!'}
                    </div>`
                  : ''
              }

              <div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:4px;">
                <button type="button" class="btn-soft" data-action="immo-inspect" data-id="${d.dealId}" ${d.inspected || g.cash < 2800 ? 'disabled' : ''}>
                  ${d.inspected ? '✅ Geprüft' : '🔍 Gutachten (-2.800 €)'}
                </button>
                <button type="button" class="btn-soft" style="border-color:#d97706;color:#92400e;" data-action="immo-negotiate" data-id="${d.dealId}" ${d.negotiated ? 'disabled' : ''}>
                  ${d.negotiated ? '🤝 Verhandelt' : '🤝 Preis verhandeln'}
                </button>
                <button type="button" class="btn-cta" style="margin:0;flex:1;min-width:170px;padding:9px 12px;" data-action="immo-buy" data-id="${d.dealId}" ${g.cash < totalCash ? 'disabled' : ''}>
                  ✍️ Notariell kaufen (-${formatCompactEUR(totalCash)})
                </button>
              </div>
            </div>`;
          })
          .join('')}
      </div>
    `;
  }

  // 2) EIGENER HAUSBESTAND & AKTIVES ASSET-MANAGEMENT
  if (sub === 'portfolio') {
    return `
      ${kpiStrip}
      ${subNav}
      <div class="white-panel" style="margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div style="font-size:0.82rem;">
          ⚖️ <strong>Steuerstatus &amp; 3-Objekt-Grenze:</strong> Verkaufte Bestandsobjekte: <strong>${g.taxes.soldObjectsCount} / 3</strong> ·
          Rechtsform: <strong>${formatLegalFormBadge(g)}</strong>
          ${
            g.legalForm === 'holding'
              ? '<span style="color:var(--emerald);font-weight:700;"> (95 % steuerfreie Objekt-Exits nach § 8b KStG &amp; 0 % GewSt aktiv!)</span>'
              : g.legalForm === 'vvgmbh'
                ? '<span style="color:var(--emerald);font-weight:700;"> (0 % Gewerbesteuer nach § 9 Nr. 1 GewStG — Vorsicht ab dem 4. Objektverkauf!)</span>'
                : '<span style="color:var(--text-muted);"> (Tipp: Im Steuer-Cockpit auf vvGmbH oder Holding upgraden!)</span>'
          }
        </div>
        <button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="refinance-re" ${m.pf.buildingCount === 0 && !g.realEstate.hqOwned ? 'disabled' : ''}>
          🏦 Wertzuwachs steuerfrei nachbeleihen (72 % LTV)
        </button>
      </div>

      ${
        g.realEstate.portfolioBuildings.length === 0
          ? `<div class="white-panel" style="text-align:center;padding:28px;">
              <h3 style="margin-top:0;">🏘️ Dein Immobilien-Portfolio ist bereit für das erste Haus</h3>
              <p style="color:var(--text-body);max-width:520px;margin:6px auto 16px;">
                Sichte im Ankaufs-Markt realistische Mehrfamilienhäuser, beauftrage ein Baugutachten, verhandle den Kaufpreis herunter und hebe über GEG-Sanierung &amp; Dachgeschoss-Ausbau stille Reserven!
              </p>
              <button type="button" class="btn-cta" style="max-width:320px;margin:0 auto;" data-action="set-immo-subtab" data-sub="market">
                🔍 Jetzt Ankaufs-Exposés prüfen →
              </button>
            </div>`
          : `<div class="immo-deals-grid">
              ${g.realEstate.portfolioBuildings
                .map((b) => {
                  const coldRent = Math.round(b.areaSqm * (1 - b.vacancyPct) * b.rentPerSqm);
                  const interest = Math.round((b.debt * b.interestAnnual) / 12);
                  const tilgung = Math.round((b.debt * b.tilgungAnnual) / 12);
                  const bauDiscount = Math.min(0.25, m.rolePower.dev * 0.06 + g.productLevel * 0.004);
                  const grossReno = Math.round(b.renovationCost * (1 - bauDiscount));
                  const denaBonus = Math.min(0.08, m.rolePower.ai * 0.03);
                  const kfwGrant = Math.round(grossReno * (b.kfwSubsidyPct + denaBonus));
                  const netReno = Math.max(0, grossReno - kfwGrant);
                  const netEquity = Math.max(0, b.marketValue - b.debt);

                  return `
                  <div class="immo-deal-card ${b.renovatedGeg ? 'featured' : ''}">
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                      <div>
                        <strong style="font-size:1rem;display:block;">${b.emoji} ${esc(b.title)}</strong>
                        <span style="font-size:0.76rem;color:var(--text-muted);">📍 ${esc(b.location)} · ${b.units} WE · ${b.areaSqm} m²</span>
                      </div>
                      ${renderEnergyBadge(b.energyClass)}
                    </div>

                    <div class="stat-line">
                      <span>Kaltmiete (Mietspiegel max. ${b.mietspiegelMaxSqm.toFixed(2)} €/m²)</span>
                      <strong style="color:var(--emerald);">${b.rentPerSqm.toFixed(2)} €/m² (+${formatEUR(coldRent)}/M.)</strong>
                    </div>
                    <div class="stat-line">
                      <span>Leerstand / Kapitaldienst (Zins + Tilgung)</span>
                      <span><strong>${Math.round(b.vacancyPct * 100)} %</strong> · <span style="color:var(--coral);">-${formatEUR(interest + tilgung)}/M.</span></span>
                    </div>
                    <div class="stat-line">
                      <span>Ertragswert / Restschuld (Netto-EK ${formatCompactEUR(netEquity)})</span>
                      <strong>${formatCompactEUR(b.marketValue)} / -${formatCompactEUR(b.debt)}</strong>
                    </div>
                    <div class="stat-line">
                      <span>Steuerfreie Gebäude-AfA</span>
                      <strong style="color:var(--brand-indigo);">${(b.afaRateAnnual * 100).toFixed(0)} % p.a. (${formatEUR(Math.round((b.costBasis * 0.8 * b.afaRateAnnual) / 12))}/M.)</strong>
                    </div>

                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:4px;">
                      <button type="button" class="btn-soft" data-action="immo-manage" data-id="${b.id}" data-act="adjust-rent" data-val="0.6">
                        💶 Miete +0,60 €/m²
                      </button>
                      <button type="button" class="btn-soft" data-action="immo-manage" data-id="${b.id}" data-act="fill-vacancy" ${b.vacancyPct <= 0.02 || g.cash < 1600 ? 'disabled' : ''}>
                        ${b.vacancyPct <= 0.02 ? '✅ Vollvermietet' : '🔑 Neu vermieten (-1,6k €)'}
                      </button>
                      <button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="immo-manage" data-id="${b.id}" data-act="geg-renovate" ${b.renovatedGeg || g.cash < netReno ? 'disabled' : ''}>
                        ${b.renovatedGeg ? '☀️ GEG saniert ✅' : `☀️ GEG/KfW (-${formatCompactEUR(netReno)})`}
                      </button>
                      <button type="button" class="btn-soft" style="border-color:var(--brand-indigo);color:var(--brand-indigo);" data-action="immo-manage" data-id="${b.id}" data-act="build-attic" ${b.atticBuilt || !b.canAddAtticUnits || g.cash < b.atticCost ? 'disabled' : ''}>
                        ${b.atticBuilt || !b.canAddAtticUnits ? '🏗️ DG ausgebaut ✅' : `🏗️ +${b.canAddAtticUnits} DG-WE (-${formatCompactEUR(b.atticCost)})`}
                      </button>
                      <button type="button" class="btn-soft" data-action="immo-manage" data-id="${b.id}" data-act="afa-gutachten" ${b.afaRateAnnual >= 0.04 || g.cash < 2200 ? 'disabled' : ''}>
                        ${b.afaRateAnnual >= 0.04 ? '🧾 4%-AfA aktiv ✅' : '🧾 4%-AfA-Gutachten (-2,2k €)'}
                      </button>
                      <button type="button" class="btn-soft" style="border-color:#d97706;color:#92400e;" data-action="immo-manage" data-id="${b.id}" data-act="sell-building">
                        💰 Verkaufen (~+${formatCompactEUR(netEquity)})
                      </button>
                    </div>
                  </div>`;
                })
                .join('')}
            </div>`
      }
    `;
  }

  // 3) 5-PHASEN-BAUTRÄGER & PROJEKTENTWICKLUNG
  return `
    ${kpiStrip}
    ${subNav}

    ${
      g.realEstate.devProjects.length > 0
        ? `<div style="display:flex;flex-direction:column;gap:12px;margin-bottom:16px;">
            ${g.realEstate.devProjects
              .map((p) => {
                const phaseInfo = BAUTRAEGER_PHASES.find((bp) => bp.phase === p.phase) || BAUTRAEGER_PHASES[0];
                return `
                <div class="white-panel" style="border:2px solid var(--brand-indigo);">
                  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                    <div>
                      <strong style="font-size:1.04rem;">${p.emoji} ${esc(p.title)}</strong>
                      <span style="font-size:0.8rem;color:var(--text-muted);"> · 📍 ${esc(p.location)} · ${p.units} WE (${p.livingSqm} m²) · Ziel-Volumen ${formatCompactEUR(p.targetSaleVolume)}</span>
                    </div>
                    <span class="rank-badge">Phase ${p.phase}/5 · ${lex('mabv', `Vorvertrieb ${p.presalePct}%`)}</span>
                  </div>

                  <div class="phase-stepper">
                    ${BAUTRAEGER_PHASES.map(
                      (st) => `
                      <div class="phase-step ${p.phase > st.phase ? 'done' : p.phase === st.phase ? 'active' : ''}">
                        ${p.phase > st.phase ? '✅ ' : ''}${esc(st.name)}
                      </div>`
                    ).join('')}
                  </div>

                  <p style="font-size:0.83rem;color:var(--text-body);margin:6px 0 10px;">
                    🧭 <strong>Aktueller Projektschritt:</strong> ${esc(phaseInfo.hint)}
                  </p>

                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    ${
                      p.phase === 1
                        ? `<button type="button" class="btn-cta" style="margin:0;max-width:340px;" data-action="step-bautraeger" data-uid="${p.uid}" data-choice="soil-report" ${g.cash < 4500 ? 'disabled' : ''}>
                            🧪 Baugrundgutachten beauftragen (-4.500 € · schützt vor Nachträgen!)
                          </button>
                          <button type="button" class="btn-soft" data-action="step-bautraeger" data-uid="${p.uid}" data-choice="skip">
                            🎲 Ohne Gutachten direkt zum Bauantrag
                          </button>`
                        : p.phase === 2
                          ? `<button type="button" class="btn-cta" style="margin:0;max-width:380px;" data-action="step-bautraeger" data-uid="${p.uid}" data-choice="citizen-dialog" ${g.cash < 5500 ? 'disabled' : ''}>
                              🤝 Bürgerdialog &amp; §34-Abstimmung (-5.500 € · schnellere Bauzeit &amp; +12% Vorvertrieb)
                            </button>
                            <button type="button" class="btn-soft" data-action="step-bautraeger" data-uid="${p.uid}" data-choice="standard">
                              📄 Regulären Bauantrag einreichen (0 €)
                            </button>`
                          : p.phase === 3
                            ? `<button type="button" class="btn-soft" style="border-color:var(--brand-indigo);color:var(--brand-indigo);" data-action="step-bautraeger" data-uid="${p.uid}" data-choice="presale-push" ${g.cash < 7500 ? 'disabled' : ''}>
                                📣 3D-Exposé &amp; MaBV-Vorvertriebs-Push (-7.500 € · aktuell ${p.presalePct}% / 30%)
                              </button>
                              <button type="button" class="btn-cta" style="margin:0;max-width:270px;" data-action="step-bautraeger" data-uid="${p.uid}" data-choice="gu" ${p.presalePct < 30 ? 'disabled' : ''}>
                                🛡️ Baustart: GU-Festpreis (ab 30%)
                              </button>
                              <button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="step-bautraeger" data-uid="${p.uid}" data-choice="einzel" ${p.presalePct < 30 ? 'disabled' : ''}>
                                ⚙️ Baustart: Einzelvergabe (-9% Baukosten)
                              </button>`
                            : p.phase === 4
                              ? `<div style="padding:8px 14px;background:#eef2ff;border-radius:12px;font-weight:700;color:var(--brand-indigo);">
                                  🏗️ Rohbau &amp; Innenausbau laufen (${p.contractingMode === 'einzel' ? 'Einzelvergabe' : 'GU-Festpreis'}) — noch <strong>${p.buildMonthsLeft} Monat(e)</strong> bis zur Abnahme!
                                </div>`
                              : `<button type="button" class="btn-cta" style="margin:0;max-width:270px;" data-action="step-bautraeger" data-uid="${p.uid}" data-choice="weg-single">
                                  🏢 WEG-Einzelverkauf (~${formatCompactEUR(p.targetSaleVolume)})
                                </button>
                                <button type="button" class="btn-soft" style="border-color:var(--brand-indigo);color:var(--brand-indigo);" data-action="step-bautraeger" data-uid="${p.uid}" data-choice="global-exit">
                                  🏛️ Global-Exit (~${formatCompactEUR(Math.round(p.targetSaleVolume * 0.91))}${g.legalForm === 'holding' ? ' · §8b steuerfrei!' : ''})
                                </button>
                                <button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="step-bautraeger" data-uid="${p.uid}" data-choice="hold-portfolio">
                                  🔑 Eigenbestand (${p.units} WE · 5% §7b Neubau-AfA!)
                                </button>`
                    }
                  </div>
                </div>`;
              })
              .join('')}
          </div>`
        : ''
    }

    <div class="white-panel">
      <h3 style="margin-top:0;">📐 Verfügbare Baugrundstücke &amp; Konversions-Areale (25 % Grundstücks-EK + 5 % Nebenkosten)</h3>
      <div class="immo-deals-grid">
        ${DEV_PLOT_TEMPLATES.map((tpl) => {
          const landEq = Math.round(tpl.landPrice * 0.3);
          const targetVol = tpl.livingSqm * tpl.targetSalePerSqm;
          return `
            <div class="immo-deal-card">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;">
                <div>
                  <strong style="font-size:0.98rem;display:block;">${tpl.emoji} ${esc(tpl.title)}</strong>
                  <span style="font-size:0.75rem;color:var(--text-muted);">📍 ${esc(tpl.location)} · ${tpl.units} WE · ${tpl.livingSqm} m² Wohnfläche</span>
                </div>
                <span class="rank-badge" style="background:#dcfce7;color:#065f46;">KfW +${formatCompactEUR(tpl.kfwQngSubsidy)}</span>
              </div>
              <p style="font-size:0.78rem;color:var(--text-body);margin:2px 0;">${esc(tpl.desc)}</p>
              <div class="stat-line"><span>Grundstück / Baukosten (85% Bankfinanziert)</span><strong>${formatCompactEUR(tpl.landPrice)} / ${formatCompactEUR(tpl.constructionBudget)}</strong></div>
              <div class="stat-line"><span>Erwartetes Verkaufsvolumen / Zielmiete</span><strong style="color:var(--emerald);">~${formatCompactEUR(targetVol)} (${tpl.targetRentPerSqm} €/m²)</strong></div>
              <button type="button" class="btn-cta" style="margin:4px 0 0;padding:9px;" data-action="start-bautraeger" data-id="${tpl.id}" ${g.cash < landEq ? 'disabled' : ''}>
                🏗️ Grundstück ankaufen &amp; Phase 1 starten (-${formatEUR(landEq)} EK)
              </button>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderImmoCompanyView(g, m) {
  return `
    <div class="play-shell">
      ${renderTopGameBar(g, m)}
      <div class="room-detail-wrap">
        <div class="room-topbar">
          <div>
            <h2 style="margin:0;">🏘️ Immobilien-Portfolio, Ankauf &amp; 5-Phasen-Bauträger</h2>
            <span style="font-size:0.84rem;color:var(--text-muted);">
              ${esc(g.companyName)} (${formatLegalFormBadge(g)}) · Kasse <strong>${formatEUR(g.cash)}</strong> · Netto-Immobilienvermögen <strong>${formatEUR(m.netRealEstateEquity)}</strong>
            </span>
          </div>
          <button type="button" class="btn-soft" data-action="back-to-tower">← Hauptquartier</button>
        </div>

        ${renderRealEstatePortfolioSceneSVG(g.realEstate.portfolioBuildings, g.realEstate.devProjects, m.pf)}
        ${renderImmoCompanyHubContent(g, m)}
      </div>
    </div>
  `;
}

function renderEmployeeIdeasPanel(g) {
  const ideas = g.employeeIdeas || [];
  const spinoffs = g.spinoffs || [];
  const wsCooldownLeft = Math.max(0, 3 - (g.month - (g.operations?.lastIdeaWorkshopMonth || -5)));
  const workshopReady = g.employees.length > 0 && wsCooldownLeft === 0 && ideas.length < 4;

  return `
    <div class="white-panel" style="margin-top:14px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
        <div>
          <h3 style="margin:0;">💡 Mitarbeiter-Ideenschmiede &amp; Tochter-Ausgründungen</h3>
          <span style="font-size:0.77rem;color:var(--text-muted);">Mitarbeitende entwickeln eigene Produktfunktionen, Tochterfirmen (Spin-offs) &amp; neue Geschäftsideen!</span>
        </div>
        <button type="button" class="btn-soft" style="border-color:var(--brand-indigo);color:var(--brand-indigo);" data-action="team-idea-workshop" ${!workshopReady || g.cash < 1400 ? 'disabled' : ''}>
          ${wsCooldownLeft > 0 ? `⏳ Ideen-Werkstatt in ${wsCooldownLeft} Mon. bereit` : '💡 Ideen-Werkstatt anstoßen (-1.400 € · 0 AP)'}
        </button>
      </div>

      ${
        ideas.length === 0
          ? `<p style="font-size:0.82rem;color:var(--text-muted);margin:6px 0;">
              Aktuell keine offenen Einreichungen — gib Mitarbeitenden in der Personalakte den Fokus <strong>„💡 Ideen- &amp; Spin-off-Fokus“</strong>, buche Fach-Weiterbildungen oder starte oben eine Ideen-Werkstatt!
            </p>`
          : ideas
              .map(
                (idObj) => `
              <div class="idea-proposal-card">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <span class="rank-badge">${esc(idObj.badge)}</span>
                  <span style="font-size:0.76rem;color:var(--text-muted);">Eingereicht von <strong>${esc(idObj.empName)}</strong></span>
                </div>
                <strong style="display:block;font-size:0.96rem;margin:5px 0 3px;">${esc(idObj.title)}</strong>
                <p style="font-size:0.8rem;color:var(--text-body);margin:0 0 8px;">„${esc(idObj.pitch)}“</p>
                <div style="display:flex;gap:7px;flex-wrap:wrap;">
                  ${
                    idObj.kind === 'feature'
                      ? `<button type="button" class="btn-cta" style="margin:0;padding:7px 12px;max-width:340px;font-size:0.82rem;" data-action="resolve-emp-idea" data-id="${idObj.id}" data-dec="implement" ${g.cash < idObj.implementCost ? 'disabled' : ''}>
                          🚀 Funktion umsetzen (-${formatEUR(idObj.implementCost)} · ${esc(idObj.effectSummary)})
                        </button>`
                      : idObj.kind === 'spinoff'
                        ? `<button type="button" class="btn-cta" style="margin:0;padding:7px 12px;max-width:330px;font-size:0.82rem;" data-action="resolve-emp-idea" data-id="${idObj.id}" data-dec="spinoff-launch" ${g.cash < idObj.spinoffSeedCost ? 'disabled' : ''}>
                            🚀 Tochterfirma ausgründen (-${formatEUR(idObj.spinoffSeedCost)} · 45% Anteil · +${formatEUR(idObj.monthlyProfitShare)}/M.)
                          </button>
                          <button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="resolve-emp-idea" data-id="${idObj.id}" data-dec="spinoff-internal" ${g.cash < idObj.internalCost ? 'disabled' : ''}>
                            🏢 Intern als Sparte (-${formatEUR(idObj.internalCost)})
                          </button>`
                        : `<button type="button" class="btn-cta" style="margin:0;padding:7px 12px;max-width:310px;font-size:0.82rem;" data-action="resolve-emp-idea" data-id="${idObj.id}" data-dec="venture-license" ${g.cash < idObj.licenseCost ? 'disabled' : ''}>
                            📜 Lizenzmodell starten (-${formatEUR(idObj.licenseCost)} → +${formatEUR(idObj.monthlyLicenseIncome)}/M.)
                          </button>
                          <button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="resolve-emp-idea" data-id="${idObj.id}" data-dec="venture-sell">
                            💰 Konzept verkaufen (+${formatEUR(idObj.instantSaleBonus)} sofort!)
                          </button>`
                  }
                  <button type="button" class="btn-soft" data-action="resolve-emp-idea" data-id="${idObj.id}" data-dec="archive">🙏 400 € Prämie &amp; ablehnen</button>
                </div>
              </div>`
              )
              .join('')
      }

      ${
        spinoffs.length > 0
          ? `<div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border-light);">
              <strong style="font-size:0.84rem;display:block;margin-bottom:6px;">🏢 Aktive Tochterfirmen / Spin-offs im Konzernverbund:</strong>
              ${spinoffs
                .map(
                  (sp) => `
                <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 11px;background:#ecfdf5;border-radius:12px;margin-bottom:6px;gap:8px;flex-wrap:wrap;">
                  <div style="font-size:0.82rem;">
                    <strong>🚀 ${esc(sp.name)}</strong> (${sp.equityPct}% Anteil · GF ${esc(sp.founderName)})<br/>
                    <span style="color:#065f46;">Gewinnabführung: <strong>+${formatEUR(sp.monthlyProfitShare)}/Mon.</strong> · Firmenwert: ${formatEUR(sp.valuation)}</span>
                  </div>
                  <button type="button" class="btn-soft" style="border-color:#d97706;color:#92400e;" data-action="sell-spinoff" data-id="${sp.id}">
                    🥂 Anteil verkaufen (~+${formatCompactEUR(Math.round(sp.valuation * (sp.equityPct / 100)))})
                  </button>
                </div>`
                )
                .join('')}
            </div>`
          : ''
      }
    </div>
  `;
}

function renderApAndCostRdPanel(g, m) {
  const nextApTier = AP_RD_TIERS.find((t) => t.level === (g.operations?.apRdLevel || 0) + 1) || null;
  const effApCost = nextApTier
    ? Math.round(nextApTier.cost * (1 - Math.min(0.3, m.rolePower.ai * 0.08 + m.devDiscount * 0.5)))
    : 0;
  const sprintWait = Math.max(0, 2 - (g.month - (g.operations?.lastSprintMonth || -5)));
  const sprintReady = sprintWait === 0;
  const sprintCost = Math.max(1600, Math.round(3600 * (1 - Math.min(0.45, m.rolePower.ai * 0.12))));

  return `
    <div class="white-panel">
      <h3>⚡ Zusätzliche Aktionspunkte (AP) durch Entwicklung generieren</h3>
      <div class="stat-line">
        <span>Aktuelles monatliches AP-Kontingent</span>
        <strong style="color:var(--brand-indigo);font-size:1.05rem;">${m.maxAp} AP / Monat (${m.baseTeamAp} Basis + ${m.rdApBonus} F&amp;E)</strong>
      </div>

      ${
        nextApTier
          ? `<div style="padding:11px 13px;background:#eef2ff;border:1.5px solid #a5b4fc;border-radius:14px;margin:10px 0;">
              <div style="display:flex;justify-content:space-between;gap:8px;">
                <strong>${esc(nextApTier.name)}</strong>
                <span class="rank-badge">ab Stufe ${nextApTier.minProductLevel}</span>
              </div>
              <p style="font-size:0.78rem;color:var(--text-body);margin:4px 0 8px;">${esc(nextApTier.desc)}</p>
              <button type="button" class="btn-cta" style="margin:0;padding:9px;" data-action="dev-ap-tier" ${g.actionsLeft < 1 || g.productLevel < nextApTier.minProductLevel || g.cash < effApCost ? 'disabled' : ''}>
                ⚡ Dauerhaft +1 AP/Monat entwickeln (-${formatEUR(effApCost)} · 1 AP)
              </button>
            </div>`
          : `<div style="padding:9px 12px;background:#ecfdf5;border-radius:12px;color:#065f46;font-weight:700;font-size:0.82rem;margin:10px 0;">
              👑 Maximale F&amp;E-Automatisierung erreicht (+3 dauerhafte Zusatz-AP jeden Monat aktiv)!
            </div>`
      }

      <button type="button" class="btn-soft" style="width:100%;border-color:#059669;color:#047857;" data-action="dev-ap-sprint" ${!sprintReady || g.cash < sprintCost ? 'disabled' : ''}>
        ${sprintReady ? `🚀 Entwicklungs- & Automatisierungs-Sprint starten (-${formatEUR(sprintCost)} · 0 AP → sofort +1 AP!)` : `⏳ Automatisierungs-Sprint in ${sprintWait} Mon. wieder bereit`}
      </button>

      <h3 style="margin-top:16px;">🔧 Dauerhafte Kostensenkung durch F&amp;E (0 AP)</h3>
      <div style="display:flex;flex-direction:column;gap:9px;">
        ${COST_RD_UPGRADES.map((up) => {
          const key = up.id === 'lean_overhead' ? 'leanOverheadLevel' : 'unitEfficiencyLevel';
          const lvl = g.operations?.[key] || 0;
          const cost = Math.round(up.baseCost * Math.pow(1.65, lvl) * (1 - m.devDiscount * 0.5));
          return `
            <div style="padding:10px 12px;background:var(--surface-soft);border-radius:13px;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong style="font-size:0.85rem;">${esc(up.name)}</strong>
                <span class="rank-badge">Stufe ${lvl}/${up.maxLevel} (-${Math.round(lvl * up.savingPerLevelPct * 100)}%)</span>
              </div>
              <div style="font-size:0.75rem;color:var(--text-body);margin:3px 0 7px;">${esc(up.desc)}</div>
              <button type="button" class="btn-soft" style="border-color:var(--brand-indigo);color:var(--brand-indigo);" data-action="dev-cost-rd" data-id="${up.id}" ${lvl >= up.maxLevel || g.cash < cost ? 'disabled' : ''}>
                ${lvl >= up.maxLevel ? '✅ Maximal optimiert' : `🔧 Stufe ${lvl + 1} entwickeln (-${formatEUR(cost)})`}
              </button>
            </div>`;
        }).join('')}
      </div>
    </div>
  `;
}

// ==================== 7C. INTERAKTIVES MONATSKOSTEN- & EFFIZIENZ-COCKPIT ====================
function renderCostsView(g, m) {
  const cb = m.costBreakdown;
  const totalInflow = m.revenue + m.totalRentalIncome + (g.career.vcFundActive ? 12000 : 0);
  const totalOut = Math.max(1, cb.totalCashOutflow);
  const pct = (v) => +((v / totalOut) * 100).toFixed(1);

  const officeTotal = cb.hqRent + cb.hqOperatingCost;
  const mktTotal = cb.marketingRecurring + cb.abTestingFee;
  const esgTotal = cb.esgTotalCost + cb.co2Tax;
  const debtTotal = cb.bankLoanInterest + cb.silentMezzanineFee + cb.mortgageInterest + cb.mortgagePrincipal;
  const taxTotal = cb.advisorCost + cb.estimatedMonthlyTax;

  return `
    <div class="play-shell">
      ${renderTopGameBar(g, m)}

      <div class="room-detail-wrap">
        <div class="room-topbar">
          <div>
            <h2 style="margin:0;">💸 Monatskosten-Aufschlüsselung &amp; Direkt-Steuerung</h2>
            <span style="font-size:0.84rem;color:var(--text-muted);">
              Einnahmen <strong style="color:var(--emerald);">+${formatEUR(totalInflow)}</strong> − Gesamtabfluss <strong style="color:var(--coral);">-${formatEUR(cb.totalCashOutflow)}</strong> = Netto-Cashflow <strong style="color:${m.netCashflow >= 0 ? 'var(--emerald)' : 'var(--coral)'};">${m.netCashflow >= 0 ? '+' : ''}${formatEUR(m.netCashflow)}/Mon.</strong>
            </span>
          </div>
          <button type="button" class="btn-soft" data-action="back-to-tower">← Hauptquartier</button>
        </div>

        <div class="white-panel" style="margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <strong>📊 Prozentuale Zusammensetzung deiner ${formatEUR(cb.totalCashOutflow)} Monatsausgaben:</strong>
            <span style="font-size:0.78rem;color:var(--emerald);font-weight:700;">
              Durch F&amp;E &amp; Gebäude-Upgrades bereits gespart: -${formatEUR(cb.overheadSavedEur + cb.varCostSavedEur + cb.upgradeOpSaving)} / Monat!
            </span>
          </div>
          <div class="cost-bar-track" aria-hidden="true">
            <div class="cost-bar-seg" style="width:${pct(cb.totalPersonnelCost)}%;background:#6366f1;" title="Personal"></div>
            <div class="cost-bar-seg" style="width:${pct(cb.fixedOverhead)}%;background:#f59e0b;" title="Basis-Fixkosten"></div>
            <div class="cost-bar-seg" style="width:${pct(cb.variableCosts)}%;background:#ec4899;" title="Variable Stück-/Objektkosten"></div>
            <div class="cost-bar-seg" style="width:${pct(officeTotal)}%;background:#0ea5e9;" title="Büro & Betrieb"></div>
            <div class="cost-bar-seg" style="width:${pct(mktTotal)}%;background:#8b5cf6;" title="Marketing"></div>
            <div class="cost-bar-seg" style="width:${pct(debtTotal)}%;background:#ef4444;" title="Zins & Tilgung"></div>
            <div class="cost-bar-seg" style="width:${pct(esgTotal + taxTotal)}%;background:#10b981;" title="Steuern & ESG"></div>
          </div>
        </div>

        <div class="room-columns">
          <!-- Linke Spalte: Alle Kostenblöcke einzeln erklärt & direkt anpassbar! -->
          <div>
            <div class="white-panel">
              <h3 style="margin-top:0;">🔍 Alle Kostenpositionen einzeln prüfen &amp; sofort anpassen</h3>

              <!-- 1. Personal -->
              <div class="cost-row-card">
                <div class="cost-row-head">
                  <strong>👥 1. Personal, GF-Gehalt &amp; Lohnnebenkosten (${pct(cb.totalPersonnelCost)}%)</strong>
                  <strong style="color:var(--coral);">-${formatEUR(cb.totalPersonnelCost)} / Mon.</strong>
                </div>
                <div style="font-size:0.76rem;color:var(--text-body);margin-top:3px;">
                  Team-Brutto: ${formatEUR(cb.grossSalaries)} · GF-Gehalt: ${formatEUR(cb.ceoGross)} · Arbeitgeber-Abgaben (20%): ${formatEUR(cb.payrollTaxes)}${cb.companyCarCost > 0 ? ` · E-Dienstwagen: ${formatEUR(cb.companyCarCost)}` : ''}
                </div>
                ${
                  g.employees.length > 0
                    ? `<div style="margin-top:8px;display:flex;flex-direction:column;gap:5px;">
                        ${g.employees
                          .map((emp) => {
                            const empFullCost = Math.round(emp.salary * ((emp.hoursPct || 100) / 100) * 1.2);
                            const sev = Math.round(emp.salary * 0.5);
                            return `
                            <div style="display:flex;justify-content:space-between;align-items:center;background:#fff;padding:6px 9px;border-radius:10px;font-size:0.77rem;gap:6px;flex-wrap:wrap;">
                              <span><strong>${esc(emp.name)}</strong> (${emp.hoursPct || 100}%) · inkl. AG-Anteil <strong>-${formatEUR(empFullCost)}/M.</strong></span>
                              <div style="display:flex;gap:4px;">
                                ${[100, 80, 60]
                                  .map(
                                    (h) => `<button type="button" class="btn-soft" style="padding:2px 7px;font-size:0.71rem;${(emp.hoursPct || 100) === h ? 'background:var(--brand-indigo);color:#fff;' : ''}" data-action="cost-emp-hours" data-emp="${emp.id}" data-hours="${h}">${h}%</button>`
                                  )
                                  .join('')}
                                <button type="button" class="btn-soft" style="padding:2px 8px;font-size:0.71rem;color:var(--coral);border-color:#fecaca;" data-action="emp-dismiss" data-emp="${emp.id}" ${g.cash < sev ? 'disabled' : ''}>🚪 Entlassen (Abf. ${formatEUR(sev)})</button>
                              </div>
                            </div>`;
                          })
                          .join('')}
                      </div>`
                    : ''
                }
                ${
                  cb.ceoGross > 0
                    ? `<div class="cost-row-actions">
                        <button type="button" class="btn-soft" data-action="cost-cut-ceo" data-val="${Math.max(0, cb.ceoGross - 1000)}">↘️ GF-Gehalt -1.000 €</button>
                        <button type="button" class="btn-soft" data-action="cost-cut-ceo" data-val="0">⏸️ GF-Gehalt auf 0 € setzen</button>
                      </div>`
                    : ''
                }
              </div>

              <!-- 2. Basis-Fixkosten -->
              <div class="cost-row-card">
                <div class="cost-row-head">
                  <strong>⚙️ 2. Basis-Fixkosten &amp; Regionale Infrastruktur (${pct(cb.fixedOverhead)}%)</strong>
                  <strong style="color:var(--coral);">-${formatEUR(cb.fixedOverhead)} / Mon.</strong>
                </div>
                <div style="font-size:0.76rem;color:var(--text-body);margin-top:3px;">
                  Roh-Fixkosten (${g.markets} Region(en), Infra-Stufe ${g.infraLevel}): ${formatEUR(cb.rawFixedOverhead)} · F&amp;E-Ersparnis: <strong style="color:var(--emerald);">-${formatEUR(cb.overheadSavedEur)} (-${Math.round(cb.overheadCutPct * 100)}%)</strong>
                </div>
              </div>

              <!-- 3. Variable Stück- & Objektkosten -->
              <div class="cost-row-card">
                <div class="cost-row-head">
                  <strong>📦 3. Variable Stück- &amp; Objektbewirtschaftung (${pct(cb.variableCosts)}%)</strong>
                  <strong style="color:var(--coral);">-${formatEUR(cb.variableCosts)} / Mon.</strong>
                </div>
                <div style="font-size:0.76rem;color:var(--text-body);margin-top:3px;">
                  ${g.customers} Einheiten × ${m.varCostPerCustomer} €${cb.pfNonRecovCosts > 0 ? ` + Haus-Instandhaltung ${formatEUR(cb.pfNonRecovCosts)}` : ''} · F&amp;E-Ersparnis: <strong style="color:var(--emerald);">-${formatEUR(cb.varCostSavedEur)} (-${Math.round(cb.varCostCutPct * 100)}%)</strong>
                </div>
              </div>

              <!-- 4. Büro & Gebäude-Upgrades -->
              <div class="cost-row-card">
                <div class="cost-row-head">
                  <strong>🏢 4. Büromiete &amp; Standort-Nebenkosten (${pct(officeTotal)}%)</strong>
                  <strong style="color:var(--coral);">-${formatEUR(officeTotal)} / Mon.</strong>
                </div>
                <div style="font-size:0.76rem;color:var(--text-body);margin-top:3px;">
                  Miete: ${formatEUR(cb.hqRent)} + Betriebskosten: ${formatEUR(cb.hqOperatingCost)} ${cb.subleaseIncome > 0 ? `· Gegenrechnung Untervermietung: <strong style="color:var(--emerald);">+${formatEUR(cb.subleaseIncome)}/M.</strong>` : ''}
                </div>
                <div class="cost-row-actions">
                  ${
                    m.freeDesks > 0
                      ? `<button type="button" class="btn-soft" style="${g.realEstate.subleaseFreeDesks ? 'background:#ecfdf5;border-color:#059669;color:#065f46;' : ''}" data-action="toggle-sublease">
                          🔑 ${g.realEstate.subleaseFreeDesks ? `Untervermietung aktiv (+${m.freeDesks * 180} €)` : `${m.freeDesks} freie Plätze untervermieten (+${m.freeDesks * 180} €/M.)`}
                        </button>`
                      : ''
                  }
                  ${
                    !g.realEstate.hqOwned && g.realEstate.hqId !== 'coworking' && m.usedDesks <= 5
                      ? `<button type="button" class="btn-soft" data-action="rent-hq" data-id="coworking">🏢 Zurück ins Co-Working (650 €/M.)</button>`
                      : ''
                  }
                  ${BUILDING_UPGRADES.filter((u) => u.opSaving > 0 && !g.realEstate.upgrades.includes(u.id))
                    .map(
                      (up) => `
                    <button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="buy-upgrade" data-id="${up.id}" ${!g.realEstate.hqOwned || g.cash < up.cost ? 'disabled' : ''}>
                      ${esc(up.name)} (-${up.opSaving} €/M. sparen · ${g.realEstate.hqOwned ? formatCompactEUR(up.cost) : 'Eigentums-HQ nötig'})
                    </button>`
                    )
                    .join('')}
                </div>
              </div>

              <!-- 5. Marketing -->
              <div class="cost-row-card">
                <div class="cost-row-head">
                  <strong>📡 5. Dauer-Marketing &amp; Konversions-Tests (${pct(mktTotal)}%)</strong>
                  <strong style="color:var(--coral);">-${formatEUR(mktTotal)} / Mon.</strong>
                </div>
                <div class="cost-row-actions">
                  ${
                    cb.marketingRecurring > 0
                      ? `<button type="button" class="btn-soft" data-action="cost-cut-mkt" data-val="${Math.floor(cb.marketingRecurring / 2)}">↘️ Budget halbieren (${formatEUR(Math.floor(cb.marketingRecurring / 2))})</button>
                         <button type="button" class="btn-soft" data-action="cost-cut-mkt" data-val="0">⏸️ Auf 0 € pausieren</button>`
                      : `<button type="button" class="btn-soft" data-action="quick-nav" data-room="hype">📡 Marketing-Pult öffnen</button>`
                  }
                  ${cb.abTestingFee > 0 ? `<button type="button" class="btn-soft" data-action="toggle-ab-test">🧪 Tests ausschalten (-450 €/M. sparen)</button>` : ''}
                </div>
              </div>

              <!-- 6. Zins, Tilgung & Steuern -->
              <div class="cost-row-card" style="margin-bottom:0;">
                <div class="cost-row-head">
                  <strong>🏦 6. Kapitaldienst (${formatEUR(debtTotal)}) + Steuern &amp; ESG (${formatEUR(taxTotal + esgTotal)})</strong>
                  <strong style="color:var(--coral);">-${formatEUR(debtTotal + taxTotal + esgTotal)} / Mon.</strong>
                </div>
                <div style="font-size:0.76rem;color:var(--text-body);margin-top:3px;">
                  Kreditzins: ${formatEUR(cb.bankLoanInterest)} · Hypothek Zins+Tilgung: ${formatEUR(cb.mortgageInterest + cb.mortgagePrincipal)}${cb.silentMezzanineFee > 0 ? ` · Stille Beteiligung: ${formatEUR(cb.silentMezzanineFee)}` : ''} · Kanzlei &amp; Ertragsteuer: ${formatEUR(taxTotal)} · ESG &amp; CO₂: ${formatEUR(esgTotal)}
                </div>
                <div class="cost-row-actions">
                  ${g.bankDebt > 0 ? `<button type="button" class="btn-soft" data-action="repay-loan">🏦 Bankkredit tilgen (${formatEUR(g.bankDebt)})</button>` : ''}
                  ${g.realEstate.mortgageDebt > 0 ? `<button type="button" class="btn-soft" data-action="repay-mortgage" ${g.cash < 5000 ? 'disabled' : ''}>🏠 15.000 € Hypothek sondertilgen</button>` : ''}
                  <button type="button" class="btn-soft" data-action="quick-bank-tab" data-tab="taxes">🧾 Steuer-Hebel anpassen</button>
                </div>
              </div>
            </div>
          </div>

          <!-- Rechte Spalte: F&E-AP-Generierung, Kostensenkungs-Entwicklung & Mitarbeiter-Ideen -->
          <div>
            ${renderApAndCostRdPanel(g, m)}
            ${renderEmployeeIdeasPanel(g)}
          </div>
        </div>
      </div>
    </div>
  `;
}

// ==================== 8. DETAIL-RÄUME (BRANCHEN-ANGEPASST!) ====================
function renderRoomDetailView(g, m) {
  const room = TOWER_ROOMS.find((r) => r.id === g.view) || TOWER_ROOMS[0];
  const labels = getSectorLabels(g.ideaId);
  const roomTitle = labels.rooms[room.id]?.name || room.name;
  const bubbleText = ui.roomBubbleOverride || room.quote;

  return `
    <div class="play-shell">
      ${renderTopGameBar(g, m)}

      <div class="room-detail-wrap">
        <div class="room-topbar">
          <div style="display:flex;align-items:center;gap:12px;">
            <button type="button" class="btn-soft" data-action="back-to-tower">← Hauptquartier</button>
            <h2 style="margin:0;font-size:1.25rem;">${room.icon} ${esc(roomTitle)}</h2>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="font-weight:800;">💵 ${formatEUR(g.cash)}</span>
            <div style="background:var(--navy-dark);padding:6px 11px;border-radius:10px;display:flex;gap:5px;">
              ${renderApDots(g.actionsLeft, m.maxAp)}
            </div>
          </div>
        </div>

        <section class="room-panorama">
          <img src="${room.image}" alt="${esc(roomTitle)}" class="room-panorama-img" style="object-position:${room.cropPos || '50% 54%'};" />
          ${room.hotspots.map((hs) => `<button type="button" class="hotspot-btn" style="left:${hs.x}%;top:${hs.y}%;" data-action="hotspot-tip" data-tip="${esc(hs.tip)}">${hs.emoji}</button>`).join('')}
          <div class="room-character-overlay">
            <div class="room-char-portrait" data-action="show-bubble" style="cursor:pointer;">${renderCharacterAvatar(room.leadKey, room.leadEmoji, room.leadBg)}</div>
            ${!ui.hideBubble ? `<div class="room-speech-bubble"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;"><strong style="font-size:0.88rem;">${esc(room.leadName)} · <span style="color:var(--text-muted);">${esc(room.leadRole)}</span></strong><button type="button" style="border:none;background:#f1f5f9;border-radius:50%;width:22px;height:22px;font-size:0.75rem;" data-action="hide-bubble">✕</button></div><p style="margin:5px 0 0;font-size:0.92rem;">${esc(bubbleText)}</p></div>` : ''}
          </div>
        </section>

        ${room.id === 'bank' ? renderBankAndTaxAndRealtySection(g, m) : `<div class="room-columns">${renderOtherRoomColumns(room.id, g, m, labels)}</div>`}
      </div>
    </div>
  `;
}

function renderBankAndTaxAndRealtySection(g, m) {
  const tab = g.bankSubTab || (g.isRealEstateStartup ? 'immo-hub' : 'funding');
  const subTabsHtml = `
    <div class="subtab-bar" role="tablist">
      <button type="button" class="subtab-pill ${tab === 'immo-hub' ? 'active' : ''}" data-action="set-bank-tab" data-tab="immo-hub">🏘️ Immobilien-Portfolio &amp; Bauträger</button>
      <button type="button" class="subtab-pill ${tab === 'taxes' ? 'active' : ''}" data-action="set-bank-tab" data-tab="taxes">🧾 Steuern, vvGmbH &amp; Holding</button>
      <button type="button" class="subtab-pill ${tab === 'funding' ? 'active' : ''}" data-action="set-bank-tab" data-tab="funding">🍰 Beteiligungen &amp; Kredit</button>
      <button type="button" class="subtab-pill ${tab === 'realestate' ? 'active' : ''}" data-action="set-bank-tab" data-tab="realestate">🏢 Büro-Standorte (HQ)</button>
    </div>
  `;

  if (tab === 'immo-hub' || tab === 'proptech') {
    return `
      ${subTabsHtml}
      ${renderRealEstatePortfolioSceneSVG(g.realEstate.portfolioBuildings, g.realEstate.devProjects, m.pf)}
      ${renderImmoCompanyHubContent(g, m)}
    `;
  }

  if (tab === 'taxes') {
    return `
      ${subTabsHtml}
      <div class="room-columns">
        <div class="white-panel">
          <h3>🧾 Steuer- &amp; Finanzamts-Cockpit</h3>
          <div class="stat-line"><span>Rechtsform &amp; Privileg</span><strong>${formatLegalFormBadge(g)} ${m.hasGewStExemption ? '· 0 % GewSt (§ 9 Nr. 1) ✅' : ''}</strong></div>
          <div class="stat-line"><span>Standort &amp; ${lex('gewerbesteuer', 'Gewerbesteuer-Hebesatz')}</span><strong>${esc(m.hq.city)} (${m.hasGewStExemption ? 'befreit!' : `${m.hq.gewerbesteuerHebesatz} %`})</strong></div>
          <div class="stat-line"><span>Effektiver Ertragsteuersatz</span><strong style="color:var(--brand-indigo);">${(m.effectiveTaxRate * 100).toFixed(2)} %</strong></div>
          <div class="stat-line"><span>Monatliche ${lex('afa', 'Gebäude- & Hardware-AfA')}</span><strong style="color:var(--emerald);">-${formatEUR(m.totalMonthlyAfa)} steuerfrei</strong></div>
          <div class="stat-line"><span>Aktiver ${lex('verlustvortrag', 'Verlustvortrag')}</span><strong style="color:var(--emerald);">${formatEUR(g.taxes.lossCarryforward)}</strong></div>
          <div class="stat-line"><span>Gebildeter ${lex('iab', 'Investitionsabzugsbetrag (IAB)')}</span><strong style="color:var(--emerald);">${formatEUR(g.taxes.iabReserve)}</strong></div>
          <div class="stat-line"><span>3-Objekt-Zähler (Grundstückshandel)</span><strong>${g.taxes.soldObjectsCount} / 3 Verkäufe</strong></div>
          <div class="stat-line"><span>Aufgelaufene Quartals-Zahllast / Rücklage</span><span><strong style="color:var(--coral);">${formatEUR(g.taxes.accruedTaxDue)}</strong> / <strong style="color:var(--emerald);">${formatEUR(g.taxes.taxReserve)}</strong></span></div>

          <div style="margin-top:12px;padding:11px 13px;background:var(--surface-soft);border-radius:14px;">
            <strong style="font-size:0.84rem;display:block;margin-bottom:6px;">🏛️ Gesellschaftsstruktur steuerlich umwandeln:</strong>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="upgrade-legal" data-form="vvgmbh" ${g.legalForm === 'vvgmbh' || g.legalForm === 'holding' || g.cash < 1800 ? 'disabled' : ''}>
                🏘️ ${lex('vvgmbh', 'vvGmbH (§ 9 Nr. 1: 0% GewSt)')} · -1.800 €
              </button>
              <button type="button" class="btn-soft" style="border-color:var(--brand-indigo);color:var(--brand-indigo);" data-action="upgrade-legal" data-form="holding" ${g.legalForm === 'holding' || g.cash < 3200 ? 'disabled' : ''}>
                🏛️ Holding-Struktur (§ 8b: 95% Exit steuerfrei) · -3.200 €
              </button>
            </div>
          </div>
        </div>

        <div class="white-panel">
          <h3>⚖️ Legale Steuer-Hebel &amp; Kanzlei</h3>
          <button type="button" class="sidehustle-toggle ${g.taxes.autoReserve ? 'on' : ''}" style="margin-top:0;margin-bottom:10px;" data-action="toggle-tax-reserve">
            <span>🛡️ Automatische monatliche Steuerrücklage</span>
            <span>${g.taxes.autoReserve ? '✅' : '⬜'}</span>
          </button>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="claim-rnd" ${m.rndRefundAvailable < 250 ? 'disabled' : ''}>
              🧪 ${formatEUR(m.rndRefundAvailable)} Forschungs-/Planungszulage abrufen
            </button>
            <button type="button" class="btn-soft" data-action="form-iab" ${g.taxes.iabReserve >= 60000 ? 'disabled' : ''}>
              📉 +15.000 € IAB-Steuerrücklage (§ 7g)
            </button>
          </div>

          <div style="display:flex;flex-direction:column;gap:8px;">
            ${TAX_ADVISOR_TIERS.map((tier) => `<button type="button" class="mode-choice ${g.taxes.advisorTier === tier.id ? 'active-casual' : ''}" data-action="set-tax-advisor" data-tier="${tier.id}"><div style="display:flex;justify-content:space-between;"><strong>${esc(tier.name)}</strong><span style="font-weight:800;">${tier.monthlyFee > 0 ? `-${formatEUR(tier.monthlyFee)}/M.` : '0 €'}</span></div><div style="font-size:0.76rem;color:var(--text-body);">${esc(tier.desc)}</div></button>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  if (tab === 'realestate') {
    return `
      ${subTabsHtml}
      <div class="room-columns">
        <div class="white-panel">
          <h3>🏢 Dein Hauptquartier &amp; Nachbeleihung</h3>
          <div class="stat-line"><span>Aktuelles Objekt</span><strong>${m.hq.emoji} ${esc(m.hq.name)} (${g.realEstate.hqOwned ? 'Eigentum 🔑' : 'Miete'})</strong></div>
          <div class="stat-line"><span>Belegte Plätze</span><strong>${m.usedDesks} / ${m.hq.maxDesks}</strong></div>
          <div class="stat-line"><span>Immobilienwert / Hypothek</span><strong>${formatCompactEUR(m.totalRealEstateValue)} / -${formatCompactEUR(m.totalMortgageDebt)}</strong></div>
          <div class="stat-line"><span>Laufende Mieteinnahmen</span><strong style="color:var(--emerald);">+${formatEUR(m.totalRentalIncome)} / Mon.</strong></div>

          <button type="button" class="sidehustle-toggle ${g.realEstate.subleaseFreeDesks ? 'on' : ''}" data-action="toggle-sublease">
            <span>🔑 Freie Schreibtische (${m.freeDesks}) untervermieten (+${m.freeDesks * 180} €/Mon.)</span>
            <span>${g.realEstate.subleaseFreeDesks ? '✅' : '⬜'}</span>
          </button>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            ${g.realEstate.hqOwned ? `<button type="button" class="btn-soft" data-action="repay-mortgage" ${g.cash < 5000 || g.realEstate.mortgageDebt <= 0 ? 'disabled' : ''}>🏦 15.000 € Sondertilgung</button>` : ''}
            ${g.realEstate.hqOwned || m.pf.buildingCount > 0 ? `<button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="refinance-re">💶 Wertzuwachs nachbeleihen</button>` : ''}
          </div>

          <h4 style="margin:14px 0 7px;">☀️ Energetischer &amp; sozialer Gebäude-Ausbau:</h4>
          <div style="display:flex;flex-direction:column;gap:7px;">
            ${BUILDING_UPGRADES.map((up) => {
              const inst = g.realEstate.upgrades.includes(up.id);
              return `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 11px;background:var(--surface-soft);border-radius:12px;"><div><strong style="font-size:0.83rem;">${esc(up.name)}</strong><div style="font-size:0.74rem;color:var(--text-body);">${esc(up.desc)}</div></div><button type="button" class="btn-soft" data-action="buy-upgrade" data-id="${up.id}" ${!g.realEstate.hqOwned || inst || g.cash < up.cost ? 'disabled' : ''}>${inst ? '✅' : formatCompactEUR(up.cost)}</button></div>`;
            }).join('')}
          </div>
        </div>

        <div class="white-panel">
          <h3>🏗️ Gewerbe-Standorte (Mieten oder kaufen · 20 % EK + 5 % Nebenkosten)</h3>
          <div style="display:flex;flex-direction:column;gap:9px;">
            ${HQ_PROPERTIES.map((p) => {
              const isCurr = g.realEstate.hqId === p.id;
              const downNeed = p.purchasePrice ? Math.round(p.purchasePrice * 0.25) : 0;
              return `<div style="padding:10px 13px;border-radius:14px;border:2px solid ${isCurr ? 'var(--brand-indigo)' : 'var(--border-light)'};background:${isCurr ? '#f5f3ff' : 'var(--surface-soft)'};"><div style="display:flex;justify-content:space-between;"><strong>${p.emoji} ${esc(p.name)} (${p.maxDesks} Pl.)</strong><span class="rank-badge">Hebesatz ${p.gewerbesteuerHebesatz}%</span></div><div style="font-size:0.76rem;color:var(--text-body);margin:3px 0 7px;">${esc(p.desc)}</div><div style="display:flex;gap:7px;flex-wrap:wrap;"><button type="button" class="btn-soft" data-action="rent-hq" data-id="${p.id}" ${isCurr && !g.realEstate.hqOwned ? 'disabled' : ''}>${isCurr && !g.realEstate.hqOwned ? '📍 Gemietet' : `Mieten (${formatEUR(p.monthlyRent)}/M.)`}</button>${p.purchasePrice ? `<button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="buy-hq" data-id="${p.id}" ${(isCurr && g.realEstate.hqOwned) || g.cash < downNeed ? 'disabled' : ''}>${isCurr && g.realEstate.hqOwned ? '🔑 Eigentum' : `Kaufen (ab ${formatCompactEUR(downNeed)})`}</button>` : ''}</div></div>`;
            }).join('')}
          </div>

          <h4 style="margin:14px 0 7px;">🏘️ Kleine Beikauf-Einheiten:</h4>
          <div style="display:flex;flex-direction:column;gap:7px;">
            ${INVESTMENT_PROPERTIES.map((ip) => {
              const owned = g.realEstate.investmentProps.some((o) => o.id === ip.id);
              const ek = Math.round(ip.price * 0.3);
              return `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 11px;background:var(--surface-soft);border-radius:12px;"><div><strong>${ip.emoji} ${esc(ip.name)}</strong> <span style="color:var(--emerald);font-weight:700;">+${formatEUR(ip.monthlyRentIncome)}/M.</span></div><button type="button" class="btn-soft" data-action="buy-inv-prop" data-id="${ip.id}" ${owned || g.cash < ek ? 'disabled' : ''}>${owned ? '✅' : `Ab ${formatCompactEUR(ek)}`}</button></div>`;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  const noAp = g.actionsLeft <= 0;
  const nextInboundEarliest = Math.max(12, (g.investorState?.lastInboundOfferMonth || 0) + 12);
  return `
    ${subTabsHtml}
    <div class="white-panel" style="margin-bottom:14px;background:#f8fafc;border:1.5px solid #cbd5e1;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <div style="font-size:0.83rem;">
          📬 <strong>Ruhiger Investoren-Rhythmus:</strong> Unaufgeforderte Anfragen von Investoren treffen <strong>maximal 1× im Jahr</strong> ein (frühestens ab Monat ${nextInboundEarliest} &amp; 200.000 € Bewertung). Du kannst hier aber jederzeit <strong>aktiv gezielt nach Investoren suchen</strong>:
        </div>
      </div>
    </div>

    <div class="room-columns">
      <div class="white-panel">
        <h3>🔍 Aktiv nach Investoren &amp; Beteiligungskapital suchen (1 AP)</h3>
        <div style="display:flex;flex-direction:column;gap:9px;margin-bottom:14px;">
          ${INVESTOR_SEARCH_PROFILES.map((prof) => {
            const lockedVal = m.valuation < prof.minValuation;
            return `
              <div style="padding:10px 13px;background:var(--surface-soft);border:1.5px solid var(--border-light);border-radius:14px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                  <strong>${prof.emoji} ${esc(prof.name)}</strong>
                  <span class="rank-badge">${prof.isSilent ? '0 % Anteilsabgabe!' : `Ticket ab ${formatCompactEUR(prof.minTicket)}`}</span>
                </div>
                <div style="font-size:0.76rem;color:var(--text-body);margin:4px 0 8px;">${esc(prof.desc)}</div>
                <button type="button" class="btn-soft" style="border-color:var(--brand-indigo);color:var(--brand-indigo);" data-action="search-investor" data-profile="${prof.id}" ${noAp || lockedVal || g.cash < prof.searchCost || g.investorRoundsDone >= 5 ? 'disabled' : ''}>
                  ${lockedVal ? `🔒 Ab ${formatCompactEUR(prof.minValuation)} Bewertung` : `🔍 Ansprache starten (-${formatEUR(prof.searchCost)} · 1 AP)`}
                </button>
              </div>`;
          }).join('')}
        </div>

        <h3>🍰 Gesellschafter-Struktur (${lex('captable', 'Cap Table')})</h3>
        ${renderCapTablePieSVG(g.capTable)}
        <button type="button" class="btn-soft" style="width:100%;margin-top:10px;border-color:#059669;color:#047857;padding:10px;" data-action="trigger-exit">🥂 Unternehmen verkaufen (${formatCompactEUR(m.founderStakeValue)})</button>
      </div>
      <div class="white-panel">
        <h3>📊 Bewertung (inkl. Immobilien &amp; Spin-offs) &amp; Kreditlinie</h3>
        <div class="stat-line"><span>${lex('bewertung', 'Unternehmensbewertung')}</span><strong style="font-size:1.1rem;">${formatCompactEUR(m.valuation)}</strong></div>
        <div class="stat-line"><span>🏘️ Davon Netto-Immobilienvermögen</span><strong style="color:#059669;">${formatEUR(m.netRealEstateEquity)}</strong></div>
        ${m.spinoffEquityValue > 0 ? `<div class="stat-line"><span>🚀 Davon Tochter-Spin-offs (45%)</span><strong style="color:var(--brand-indigo);">${formatEUR(m.spinoffEquityValue)}</strong></div>` : ''}
        <div class="stat-line"><span>💰 Dein Anteilswert</span><strong style="color:var(--brand-indigo);">${formatEUR(m.founderStakeValue)}</strong></div>
        <div class="stat-line"><span>🎯 GründerWerk-Index</span><strong style="color:#d97706;">${formatNumber(m.gruenderWerkIndex)} Pkt.</strong></div>
        <div style="margin-top:10px;padding:10px 12px;background:#f5f3ff;border:1px solid #ddd6fe;border-radius:12px;font-size:0.75rem;color:var(--text-body);">
          <strong style="color:var(--brand-indigo);display:block;margin-bottom:3px;">📐 Transparente Bewertungs-Formel:</strong>
          Operativ (${formatCompactEUR(m.revenue * 12)}/J. × ${m.industryMultiple}x Multiple × ${m.growthMult}x Wachstum × ${m.hypeMult}x Strahlkraft) + Kasse (${formatCompactEUR(Math.max(0, g.cash))}) + Immo-Netto (${formatCompactEUR(m.netRealEstateEquity)})${m.spinoffEquityValue > 0 ? ` + Spin-offs (${formatCompactEUR(m.spinoffEquityValue)})` : ''} = <strong>${formatCompactEUR(m.valuation)}</strong>
        </div>
        <div style="margin-top:12px;background:var(--surface-soft);border-radius:14px;padding:12px;">
          <strong>🏦 Betriebsmittel- &amp; Objektkreditlinie (Verfügbar: ${formatEUR(m.availableCredit)})</strong>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
            <button type="button" class="btn-soft" data-action="take-loan" data-amt="10000" ${m.availableCredit < 10000 ? 'disabled' : ''}>+10.000 €</button>
            <button type="button" class="btn-soft" data-action="take-loan" data-amt="50000" ${m.availableCredit < 50000 ? 'disabled' : ''}>+50.000 €</button>
            ${m.availableCredit > 0 && m.availableCredit < 50000 ? `<button type="button" class="btn-soft" data-action="take-loan" data-amt="${m.availableCredit}">Restrahmen (+${formatEUR(m.availableCredit)})</button>` : ''}
            ${g.bankDebt > 0 ? `<button type="button" class="btn-soft" data-action="repay-loan">Tilgen (${formatEUR(g.bankDebt)})</button>` : ''}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderOtherRoomColumns(roomId, g, m, labels) {
  const noAp = g.actionsLeft <= 0;

  // FEINGRANULARES MARKETING- / VERMARKTUNGS-STEUERPULT!
  if (roomId === 'hype') {
    const mk = g.marketing;
    const creatorCost = g.archetypeId === 'reichweiten-profi' ? 7500 : 10000;
    return `
      <div class="white-panel">
        <h3>🎛️ ${g.isRealEstateStartup ? 'Vermarktungs- & Deal-Sourcing-Steuerpult' : 'Präzises Marketing-Steuerpult'} (0 AP · monatlich)</h3>
        <div style="background:var(--surface-soft);padding:12px;border-radius:14px;margin-bottom:12px;">
          <div class="slider-control-row">
            <strong>Monatsbudget: <span id="lbl-mkt-budget">${formatEUR(mk.monthlyBudget)}</span></strong>
            <input id="rng-mkt-budget" type="range" min="0" max="30000" step="500" value="${mk.monthlyBudget}" />
            <span style="font-size:0.75rem;color:var(--text-muted);">${lex('roas', 'ROAS')}</span>
          </div>

          <strong style="font-size:0.8rem;display:block;margin:8px 0 4px;">Kanal-Gewichtung:</strong>
          ${MARKETING_CHANNELS.map(
            (ch) => `
            <div class="slider-control-row">
              <span title="${esc(ch.desc)}">${esc(labels.channels?.[ch.id] || ch.name.split(' (')[0])}</span>
              <input class="rng-mkt-weight" data-ch="${ch.id}" type="range" min="0" max="100" step="5" value="${mk.weights[ch.id]}" />
              <strong id="lbl-w-${ch.id}">${mk.weights[ch.id]}</strong>
            </div>`
          ).join('')}

          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
            ${[
              { id: 'value', label: g.isRealEstateStartup ? '🏷️ Bezahlbarer Wohnraum' : '🏷️ Preis-Leistung' },
              { id: 'quality', label: g.isRealEstateStartup ? '⭐ Neubau-/Altbau-Qualität' : '⭐ Qualitätsführer' },
              { id: 'green', label: g.isRealEstateStartup ? '🌿 KfW-Klimaquartier' : '🌿 Grünes Gewissen' }
            ]
              .map(
                (pos) => `
              <button type="button" class="btn-soft" style="font-size:0.76rem;${mk.positioningFocus === pos.id ? 'background:var(--brand-indigo);color:#fff;' : ''}" data-action="set-mkt-pos" data-pos="${pos.id}">
                ${pos.label}
              </button>`
              )
              .join('')}
            <button type="button" class="btn-soft" style="font-size:0.76rem;${mk.abTestingActive ? 'background:#059669;color:#fff;' : ''}" data-action="toggle-ab-test">
              🧪 ${g.isRealEstateStartup ? '3D-Staging' : 'A/B-Tests'} (${mk.abTestingActive ? (mk.abConversionBonus > 0 ? `+${Math.round(mk.abConversionBonus * 100)}% Konv.` : 'aktiv · +2,5%/M.') : '450 €/M.'})
            </button>
          </div>

          <button type="button" class="btn-cta" style="margin-top:10px;padding:9px;" data-action="save-mkt-config">
            💾 Kanal-Mix &amp; Monatsbudget aktivieren
          </button>
        </div>

        ${
          mk.lastMonthReport
            ? `
          <div style="font-size:0.78rem;background:#f0fdf4;border:1px solid #86efac;padding:10px 12px;border-radius:12px;">
            <strong>📊 Letzte Monats-Auswertung (ROAS ${mk.lastMonthReport.roas}x):</strong><br/>
            +${mk.lastMonthReport.directCust} Direktabschlüsse · +${mk.lastMonthReport.funnelLeads} Interessenten
          </div>`
            : ''
        }
      </div>

      <div class="white-panel">
        <h3>📡 Sofort-Kampagnen (1 AP · Interessenten: ${g.demandFunnel}${g.isRealEstateStartup ? ' · +16% MaBV-Vorvertrieb!' : ''})</h3>
        <div class="method-grid-2">
          <button type="button" class="method-card" data-action="room-act" data-room="hype" data-id="social" ${noAp || g.cash < 2000 ? 'disabled' : ''}><strong>${g.isRealEstateStartup ? '🏠 3D-Exposé & Portal-Boost' : '📱 ClipStrom-Impuls'}</strong><div class="method-cost">-2.000 €</div><div style="font-size:0.74rem;">Schnelle Reichweite &amp; +12 Strahlkraft</div></button>
          <button type="button" class="method-card" data-action="room-act" data-room="hype" data-id="ki-ads" ${noAp || g.cash < 8000 ? 'disabled' : ''}><strong>${g.isRealEstateStartup ? '✉️ Eigentümer-Ankaufsbriefe' : '🎯 Performance-Sprint'}</strong><div class="method-cost">-8.000 €</div><div style="font-size:0.74rem;">Starker Abschluss-Schub</div></button>
          <button type="button" class="method-card" data-action="room-act" data-room="hype" data-id="influencer" ${noAp || g.cash < creatorCost ? 'disabled' : ''}><strong>${g.isRealEstateStartup ? '🏛️ Architektur-Reportage' : '🤳 Creator-Deal'}</strong><div class="method-cost">-${formatEUR(creatorCost)}</div><div style="font-size:0.74rem;">+22 Strahlkraft &amp; Vertrauen</div></button>
          <button type="button" class="method-card" data-action="room-act" data-room="hype" data-id="global" ${noAp || g.cash < 35000 || g.markets < 2 ? 'disabled' : ''}><strong>🌐 Überregionale Offensive</strong><div class="method-cost">-35.000 €</div><div style="font-size:0.74rem;">${g.markets < 2 ? '🔒 Ab 2 Regionen' : 'Große Marktwelle'}</div></button>
        </div>
      </div>
    `;
  }

  // TALENT- / BAU- & HAUSVERWALTUNGS-TEAM
  if (roomId === 'people') {
    const filteredApps = ui.peopleRoleFilter === 'all' ? g.applicantPool : g.applicantPool.filter((a) => a.role === ui.peopleRoleFilter);
    const devTarget = Math.max(1, Math.ceil(g.productLevel / 8));
    const roleLabel = (rId) => labels.roles?.[rId] || STAFF_ROLES.find((x) => x.id === rId) || STAFF_ROLES[0];
    const satInfo = m.satisfactionInfo || { sat: 78, trend: 0, label: 'Stabil' };
    const satColor = satInfo.sat >= 80 ? '#10b981' : satInfo.sat >= 55 ? '#f59e0b' : '#ef4444';
    return `
      <div class="white-panel">
        <h3>👥 Dein Team (${g.employees.length} Mitarbeitende · Plätze ${m.usedDesks}/${m.hq.maxDesks})</h3>
        <div style="background:var(--surface-soft);padding:10px 12px;border-radius:13px;margin-bottom:12px;">
          <div class="ratio-row"><div style="display:flex;justify-content:space-between;"><span>😊 Kundenzufriedenheit <small style="color:var(--text-muted);">(${esc(satInfo.label)} · ${satInfo.trend >= 0 ? '+' : ''}${satInfo.trend}%/M.)</small></span><strong style="color:${satColor};">${satInfo.sat}%</strong></div><div class="ratio-track"><div class="ratio-fill" style="width:${satInfo.sat}%;background:${satColor};"></div></div></div>
          <div class="ratio-row"><div style="display:flex;justify-content:space-between;"><span>🎧 ${esc(roleLabel('support').short)} (Kundenservice-Deckung)</span><strong>${m.supportCapacity} / ${g.customers}</strong></div><div class="ratio-track"><div class="ratio-fill" style="width:${Math.min(100, Math.round((m.supportCapacity / Math.max(1, g.customers)) * 50))}%;"></div></div></div>
          <div class="ratio-row" style="margin-bottom:0;"><div style="display:flex;justify-content:space-between;"><span>👷 ${esc(roleLabel('dev').short)} (~1 je 8 Stufen)</span><strong>${m.roleCounts.dev} / ${devTarget}</strong></div><div class="ratio-track"><div class="ratio-fill" style="width:${Math.min(100, (m.roleCounts.dev / devTarget) * 100)}%;"></div></div></div>
        </div>
        ${
          g.employees.length === 0
            ? `<p style="color:var(--text-muted);font-size:0.86rem;">Prüfe rechts eingegangene Initiativbewerbungen oder buche sofort Zeitarbeit (2,3× Gehalt), wenn du dringend Personal brauchst!</p>`
            : `<div class="emp-roster-list">${g.employees
                .map((emp) => {
                  const baseRole = STAFF_ROLES.find((r) => r.id === emp.role) || STAFF_ROLES[0];
                  const rTitle = emp.customTitle || roleLabel(emp.role).name;
                  const senObj = SENIORITY_LEVELS[emp.seniority] || SENIORITY_LEVELS[0];
                  return `<div class="emp-card"><div class="emp-avatar">${renderCharacterAvatar(emp.avatarSeed, baseRole.emoji, emp.isTemp ? '#fef3c7' : '#e0e7ff')}</div><div class="emp-body"><div><strong>${esc(emp.name)}</strong> ${emp.isTemp ? `<span class="rank-badge" style="background:#fef3c7;color:#92400e;">⏱️ Zeitarbeit · ${formatCompactEUR(emp.salary)}/M.</span>` : `<span class="rank-badge">${esc(senObj.title)}</span>`} <span style="font-size:0.72rem;color:var(--text-muted);">${esc(rTitle)} (${emp.hoursPct || 100}%)</span></div><div style="font-size:0.75rem;">Skill <strong>${emp.skill}</strong> · Laune <strong>${emp.morale}%</strong> · Stress <strong>${emp.stress}%</strong> · Kraft <strong>${getEmployeePower(emp)}x</strong></div><div style="font-size:0.71rem;color:${emp.wishFulfilled ? '#059669' : 'var(--text-muted)'};">${emp.wishFulfilled ? '💚 Wunsch erfüllt!' : `💭 ${esc(emp.wishText || '')}`}</div></div><div style="display:flex;gap:4px;">${emp.isTemp ? `<button type="button" class="btn-soft" style="border-color:#dc2626;color:#b91c1c;" data-action="end-temp" data-emp="${emp.id}">✖ Beenden</button>` : ''}<button type="button" class="btn-soft" style="border-color:var(--brand-indigo);color:var(--brand-indigo);" data-action="open-emp-dossier" data-emp="${emp.id}">✏️ Akte</button></div></div>`;
                })
                .join('')}</div>`
        }
        ${renderEmployeeIdeasPanel(g)}
      </div>

      <div class="white-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <h3 style="margin:0;">📬 Initiativbewerbungen (${g.applicantPool.length} im Postfach · 1 AP · 900 €)</h3>
        </div>
        <div style="font-size:0.74rem;color:var(--text-muted);margin-bottom:8px;">Jeden Monat treffen 1–3 unaufgeforderte Bewerbungen automatisch ein (keine endlose Katalog-Auswahl!).</div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px;">
          <button type="button" class="btn-soft" style="${ui.peopleRoleFilter === 'all' ? 'background:var(--brand-indigo);color:#fff;' : ''}" data-action="filter-role" data-role="all">Alle</button>
          ${STAFF_ROLES.map((r) => `<button type="button" class="btn-soft" style="${ui.peopleRoleFilter === r.id ? 'background:var(--brand-indigo);color:#fff;' : ''}" data-action="filter-role" data-role="${r.id}">${r.emoji} ${esc(roleLabel(r.id).short)}</button>`).join('')}
        </div>
        <div class="emp-roster-list">
          ${filteredApps.length === 0
            ? `<div style="padding:10px;border-radius:10px;background:var(--surface-soft);font-size:0.78rem;color:var(--text-muted);">Aktuell keine passende Initiativbewerbung im Postfach. Warte auf den nächsten Monat oder nutze unten die Zeitarbeitsfirma!</div>`
            : filteredApps
                .slice(0, 5)
                .map((app) => {
                  const baseRole = STAFF_ROLES.find((r) => r.id === app.role) || STAFF_ROLES[0];
                  return `<div class="emp-card"><div class="emp-avatar">${renderCharacterAvatar(app.avatarSeed, baseRole.emoji, '#fae8ff')}</div><div class="emp-body"><strong>${esc(app.name)}</strong> <span class="rank-badge">${esc(SENIORITY_LEVELS[app.seniority].title)}</span><div style="font-size:0.76rem;">${baseRole.emoji} ${esc(roleLabel(app.role).name)} · Skill <strong>${app.skill}</strong></div><div style="font-size:0.72rem;color:var(--brand-indigo);font-weight:700;">✨ ${esc(app.trait)} · ${formatEUR(app.salary)}/M.</div></div><button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="hire-applicant" data-id="${app.id}" ${noAp || g.cash < 900 ? 'disabled' : ''}>+ Einstellen</button></div>`;
                })
                .join('')}
        </div>

        <div style="margin-top:14px;padding:10px 12px;border-radius:12px;background:#fffbeb;border:1.5px solid #f59e0b;">
          <div style="font-weight:800;font-size:0.84rem;color:#92400e;margin-bottom:4px;">⏱️ Zeitarbeitsfirma (Sofort &amp; Unbegrenzt · 2,3× Gehalt · 600 € Vermittlung)</div>
          <div style="font-size:0.73rem;color:#78350f;margin-bottom:8px;">Sehr teuer im Vergleich zu Festangestellten, dafür sofort ohne Wartezeit &amp; jederzeit abmeldbar!</div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            ${STAFF_ROLES.map((r) => {
              const tempSal = Math.round((r.baseSalary * 2.3) / 50) * 50;
              return `<button type="button" class="btn-soft" style="font-size:0.72rem;padding:5px 8px;border-color:#d97706;color:#92400e;" data-action="hire-temp" data-role="${r.id}" ${g.cash < 600 || m.usedDesks >= m.hq.maxDesks ? 'disabled' : ''}>${r.emoji} ${esc(roleLabel(r.id).short)} (${formatCompactEUR(tempSal)}/M.)</button>`;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // VORSTANDS-ATELIER / MIET- & BESTANDSSTEUERUNG
  if (roomId === 'chef') {
    return `
      <div style="display:flex;flex-direction:column;gap:14px;">
        ${
          g.job.employed
            ? `<div class="white-panel" style="border:2px solid #fbbf24;background:#fffbeb;">
                <h3>💼 Gründen neben dem Hauptberuf</h3>
                <p style="font-size:0.83rem;color:var(--text-body);margin-top:0;">
                  Du bist aktuell noch bei <strong>${esc(g.job.employerName)}</strong> (${g.job.hoursPct} %) angestellt: Dein Gehalt speist dein Erspartes (aktuell <strong>${formatEUR(g.privateLife.savings)}</strong>).
                </p>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <button type="button" class="btn-soft" data-action="open-view" data-view="job">📋 Hauptberuf verwalten</button>
                  <button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="open-quit-modal">🚀 Job kündigen – Vollzeit gründen</button>
                </div>
              </div>`
            : ''
        }
        ${
          g.isRealEstateStartup
            ? `<div class="white-panel" style="border:2px solid #10b981;background:#f0fdf4;">
                <h3>🏘️ Direkter Objekt-Mietspiegel &amp; Hausbestand</h3>
                <p style="font-size:0.83rem;color:var(--text-body);margin-top:0;">
                  Eigene Nettokaltmieten: <strong>+${formatEUR(m.pf.monthlyColdRent)}/Mon.</strong> aus <strong>${m.pf.totalUnits} Wohneinheiten</strong> (DSCR ${m.pf.dscr}x). Passe Mieten pro Haus im Portfolio-Zentrum an!
                </p>
                <button type="button" class="btn-cta" style="margin:0;max-width:300px;background:#059669;" data-action="open-immo-hub">
                  🏘️ Hausbestand &amp; Mieten je Objekt steuern →
                </button>
              </div>`
            : ''
        }
        <div class="white-panel">
          <h3>📊 ${g.isRealEstateStartup ? 'Hausverwaltungs- & Service-Mandate' : `Deine ${esc(labels.priceNoun)}-Mathematik`}</h3>
          <div class="stat-line"><span>Aktueller ${esc(labels.priceNoun)}</span><strong>${g.price} €/Monat</strong></div>
          <div class="stat-line"><span>Operativer Erlös (${g.customers} × ${g.price} €)</span><strong style="color:var(--brand-indigo);">${formatEUR(m.revenue)}/Mon.</strong></div>
          <div class="stat-line"><span>Variable Stückkosten</span><strong style="color:var(--coral);">-${m.varCostPerCustomer} €</strong></div>
          <div class="stat-line"><span>= Deckungsbeitrag je Einheit</span><strong style="color:var(--emerald);">+${m.contributionPerCustomer} €</strong></div>
          <div class="stat-line"><span>Langzeitwert (${lex('ltv', 'LTV')})</span><strong>${formatEUR(m.ltv)}</strong></div>
          <div class="stat-line"><span>Mitbewerber (${esc(g.rival.name)})</span><strong>${g.rival.active ? `${g.rival.price} € · Stufe ${g.rival.productLevel}` : 'Übernommen 🏆'}</strong></div>
        </div>
      </div>

      <div class="white-panel">
        <h3>🏷️ ${esc(labels.priceNoun)} anpassen (gratis · 0 AP!)</h3>
        <div class="method-grid-2">
          <button type="button" class="method-card" data-action="price-pct" data-pct="-0.2"><strong>📉 -20 % Einstieg</strong><div class="method-cost free">gratis</div></button>
          <button type="button" class="method-card" data-action="price-pct" data-pct="-0.1"><strong>↘️ -10 % Nachlass</strong><div class="method-cost free">gratis</div></button>
          <button type="button" class="method-card" data-action="price-pct" data-pct="0.1"><strong>↗️ +10 % Anhebung</strong><div class="method-cost free">gratis</div></button>
          <button type="button" class="method-card" data-action="price-pct" data-pct="0.2"><strong>💎 +20 % Premium</strong><div class="method-cost free">gratis</div></button>
        </div>
      </div>
    `;
  }

  // PLANUNGS- & SANIERUNGSBÜRO / SERIEN-WERKSTATT / INNOVATIONS-LABOR
  if (roomId === 'lab') {
    const cQuick = Math.round(m.baseDevCost * 0.7);
    const cSolid = m.baseDevCost;
    const cRes = Math.round(m.baseDevCost * 1.5);
    const cVibe = Math.round(m.baseDevCost * 0.45);
    const lm = labels.labMethods || {
      'quick-hack': { title: 'Schnellschuss', desc: '+1 Stufe, 25 % Fehlerrisiko' },
      'solid-build': { title: 'Saubere Architektur', desc: '+1 Stufe, null Risiko' },
      research: { title: 'Forschung', desc: 'Chance auf +2 Stufen!' },
      vibecoding: { title: 'KI-Paarprogrammierung', desc: 'Günstig & +6 Strahlkraft' }
    };
    return `
      <div>
        <div class="white-panel">
          <h3>📊 ${esc(labels.productNoun)} &amp; F&amp;E</h3>
          <div class="stat-line"><span>⭐ Aktuelle Reife</span><strong style="color:var(--emerald);">${getProductStageName(g.productLevel, g.ideaId)} · Stufe ${g.productLevel}</strong></div>
          <div class="mini-progress" style="height:8px;margin:8px 0;"><span style="width:${Math.min(100, (g.productLevel % 10) * 10 || 10)}%;background:linear-gradient(90deg,#ec4899,#6366f1);"></span></div>
          <div style="font-size:0.78rem;color:var(--text-muted);margin-bottom:8px;">${getNextStageInfo(g.productLevel, g.ideaId)}</div>
          <div class="stat-line"><span>Abwanderungsrate (${lex('churn', 'Churn')})</span><strong>${Math.round(m.churnRate * 100)} % / Mon.</strong></div>
          <div class="stat-line"><span>Team-Effizienzrabatt</span><strong style="color:var(--brand-indigo);">-${Math.round(m.devDiscount * 100)} %</strong></div>
        </div>
        ${renderEmployeeIdeasPanel(g)}
      </div>
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div class="white-panel">
          <h3>⚙️ Methode wählen (1 AP)</h3>
          <div class="method-grid-2">
            <button type="button" class="method-card" data-action="room-act" data-room="lab" data-id="quick-hack" ${noAp || g.cash < cQuick ? 'disabled' : ''}><strong>⚡ ${esc(lm['quick-hack'].title)}</strong><div class="method-cost">-${formatEUR(cQuick)}</div><div style="font-size:0.74rem;">${esc(lm['quick-hack'].desc)}</div></button>
            <button type="button" class="method-card" data-action="room-act" data-room="lab" data-id="solid-build" ${noAp || g.cash < cSolid ? 'disabled' : ''}><strong>🧱 ${esc(lm['solid-build'].title)}</strong><div class="method-cost">-${formatEUR(cSolid)}</div><div style="font-size:0.74rem;">${esc(lm['solid-build'].desc)}</div></button>
            <button type="button" class="method-card" data-action="room-act" data-room="lab" data-id="research" ${noAp || g.cash < cRes ? 'disabled' : ''}><strong>🔬 ${esc(lm.research.title)}</strong><div class="method-cost">-${formatEUR(cRes)}</div><div style="font-size:0.74rem;">${esc(lm.research.desc)}</div></button>
            <button type="button" class="method-card" data-action="room-act" data-room="lab" data-id="vibecoding" ${noAp || g.cash < cVibe ? 'disabled' : ''}><strong>🤖 ${esc(lm.vibecoding.title)}</strong><div class="method-cost">-${formatEUR(cVibe)}</div><div style="font-size:0.74rem;">${esc(lm.vibecoding.desc)}</div></button>
          </div>
        </div>
        ${renderApAndCostRdPanel(g, m)}
      </div>
    `;
  }

  if (roomId === 'cafe') {
    return `
      <div class="white-panel">
        <h3>☕ ${g.isRealEstateStartup ? 'Stimmen von Eigentümern & Mieter:innen' : 'Stimmen deiner Kundschaft'}</h3>
        ${g.cafeQuotes.length === 0 ? `<p style="color:var(--text-muted);font-size:0.86rem;">${g.isRealEstateStartup ? 'Knüpfe gratis Kontakte für provisionsfreie Off-Market-Häuser!' : 'Sprich gratis mit Gästen für deine ersten echten Kunden!'}</p>` : g.cafeQuotes.slice(0, 4).map((q) => `<div style="padding:9px 12px;background:var(--surface-soft);border-radius:12px;margin-bottom:7px;font-size:0.85rem;font-style:italic;">🗣️ ${esc(q)}</div>`).join('')}
      </div>
      <div class="white-panel" style="text-align:center;">
        <h3>💬 ${g.isRealEstateStartup ? 'Eigentümer- & Mieter-Dialog' : 'Kundendialog starten'}</h3>
        <button type="button" class="btn-cta" data-action="room-act" data-room="cafe" data-id="talk-customers" ${noAp ? 'disabled' : ''}>☕ ${g.isRealEstateStartup ? 'Off-Market-Gespräch führen · gratis (1 AP)' : 'Mit Kundschaft sprechen · gratis (1 AP)'}</button>
      </div>
    `;
  }

  if (roomId === 'impact') {
    return `
      <div class="white-panel">
        <h3>🌿 Gemeinwohl &amp; Klimabilanz</h3>
        <div class="stat-line"><span>Gemeinwohl-Faktor</span><strong style="color:#059669;font-size:1.1rem;">${m.impactMultiplier.toFixed(2)}x</strong></div>
        <div class="stat-line"><span>CO₂-Ausstoß / Abgabe</span><strong>${m.netCo2Tons} t (-${formatEUR(m.co2Tax)}/M.)</strong></div>
        <button type="button" class="btn-cta" style="margin-top:12px;" data-action="room-act" data-room="impact" data-id="impact-day" ${noAp || g.cash < 1500 ? 'disabled' : ''}>🌻 ${g.isRealEstateStartup ? 'Nachbarschafts- & Mieterstrom-Tag (-1.500 € · 1 AP)' : 'Gemeinwohl-Initiative (-1.500 € · 1 AP)'}</button>
      </div>
      <div class="white-panel">
        <h3>🌱 Betriebs-Standards (0 AP)</h3>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${ESG_MEASURES.map((esg) => `<button type="button" class="sidehustle-toggle ${g.esg[esg.id] ? 'on' : ''}" style="margin:0;text-align:left;" data-action="toggle-esg" data-id="${esg.id}"><div><strong style="display:block;">${esc(esg.name)}</strong><span style="font-size:0.74rem;color:var(--text-muted);">${esc(esg.desc)}</span></div><span>${g.esg[esg.id] ? '✅' : '⬜'}</span></button>`).join('')}
        </div>
      </div>
    `;
  }

  if (roomId === 'scale') {
    return `
      <div class="white-panel">
        <h3>🌐 ${g.isRealEstateStartup ? 'Objekt-Pipeline & Regionale Präsenz' : 'Märkte & Infrastruktur'}</h3>
        <div class="stat-line"><span>Aktive Regionen / Märkte</span><strong>${g.markets} ×</strong></div>
        <div class="stat-line"><span>${esc(labels.capacityNoun)}</span><strong>${g.customers} / ${m.maxCapacity}</strong></div>
        ${
          g.isRealEstateStartup
            ? `<div style="margin-top:12px;padding:12px;background:#ecfdf5;border:1.5px solid #10b981;border-radius:14px;">
                <strong style="color:#065f46;display:block;margin-bottom:6px;">🏘️ Ankaufs-Exposés, Hausbestand &amp; 5-Phasen-Bauträger:</strong>
                <div style="font-size:0.8rem;color:var(--text-body);margin-bottom:9px;">
                  Aktuell ${g.realEstate.marketDeals.length} Exposés am Markt · ${m.pf.buildingCount} eigene Häuser (${m.pf.totalUnits} WE) · ${g.realEstate.devProjects.length} Bauträger-Projekte.
                </div>
                <button type="button" class="btn-cta" style="margin:0;background:#059669;" data-action="open-immo-hub">
                  🏗️ Immobilien-Leitstand öffnen (0 AP) →
                </button>
              </div>`
            : ''
        }
      </div>
      <div class="white-panel">
        <h3>🚀 Skalierungs-Schritte (1 AP · Progressive Preise &amp; Caps)</h3>
        ${(() => {
          const sp = m.scalingPricing || { infraSmallCost: 18000, infraSmallCount: 0, infraSmallMax: 20, infraBigCost: 120000, infraBigCount: 0, infraBigMax: 12, newMarketCost: 150000, marketsCount: g.markets || 1, marketsMax: 12 };
          const hw = getHardwareTier(g);
          const sw = getSoftwareTier(g);
          return `<div class="method-grid-2">
            <button type="button" class="method-card" data-action="room-act" data-room="scale" data-id="infra-small" ${noAp || sp.infraSmallCount >= sp.infraSmallMax || g.cash < sp.infraSmallCost ? 'disabled' : ''}><strong>${g.isRealEstateStartup ? '🖧 Digitales Hausverwaltungs-ERP' : '🖧 Kapazitäts-Ausbau'} (${sp.infraSmallCount}/${sp.infraSmallMax})</strong><div class="method-cost">${sp.infraSmallCount >= sp.infraSmallMax ? 'MAX ✅' : `-${formatCompactEUR(sp.infraSmallCost)}`}</div></button>
            <button type="button" class="method-card" data-action="room-act" data-room="scale" data-id="infra-big" ${noAp || sp.infraBigCount >= sp.infraBigMax || g.cash < sp.infraBigCost ? 'disabled' : ''}><strong>${g.isRealEstateStartup ? '🏗️ Eigenes Modul- & Bauwerk' : '🏗️ Groß-Infrastruktur'} (${sp.infraBigCount}/${sp.infraBigMax})</strong><div class="method-cost">${sp.infraBigCount >= sp.infraBigMax ? 'MAX ✅' : `-${formatCompactEUR(sp.infraBigCost)}`}</div></button>
            <button type="button" class="method-card" data-action="room-act" data-room="scale" data-id="new-market" ${noAp || sp.marketsCount >= sp.marketsMax || g.cash < sp.newMarketCost ? 'disabled' : ''}><strong>🌐 Neue Region (${sp.marketsCount}/${sp.marketsMax})</strong><div class="method-cost">${sp.marketsCount >= sp.marketsMax ? 'MAX ✅' : `-${formatCompactEUR(sp.newMarketCost)}`}</div></button>
            <button type="button" class="method-card" data-action="room-act" data-room="scale" data-id="mega-campaign" ${noAp || g.cash < 80000 ? 'disabled' : ''}><strong>📣 Groß-Offensive</strong><div class="method-cost">-80.000 €</div></button>
          </div>
          <button type="button" class="btn-cta" style="margin-top:10px;" data-action="room-act" data-room="scale" data-id="buy-rival" ${noAp || !g.rival.active || g.cash < 1_000_000 ? 'disabled' : ''}>🏆 ${g.rival.active ? `${esc(g.rival.name)} übernehmen (-1 Mio. €)` : 'Übernommen ✅'}</button>

          <div style="margin-top:14px;padding:10px 12px;border-radius:12px;background:var(--surface-soft);border:1px solid var(--border-light);">
            <div style="font-weight:800;font-size:0.84rem;margin-bottom:6px;">💻 Hardware &amp; ☁️ Software aufrüsten (0 AP · voll AfA-fähig)</div>
            <div style="font-size:0.74rem;color:var(--text-muted);margin-bottom:6px;">Aktuelle Hardware: <strong>${hw.icon} ${esc(hw.name)}</strong> (${esc(hw.desc)})</div>
            <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:10px;">
              ${HARDWARE_TIERS.map((t) => {
                const owned = (g.hardwareTier || 0) >= t.id;
                const diffCost = Math.max(0, t.cost - Math.round((hw.cost || 0) * 0.4));
                return `<button type="button" class="btn-soft" style="font-size:0.71rem;padding:4px 8px;${owned ? 'background:#ecfdf5;border-color:#10b981;color:#065f46;' : ''}" data-action="upgrade-hw" data-tier="${t.id}" ${owned || g.cash < diffCost ? 'disabled' : ''}>${t.icon} ${esc(t.name)} ${owned ? '✅' : `(-${formatCompactEUR(diffCost)})`}</button>`;
              }).join('')}
            </div>
            <div style="font-size:0.74rem;color:var(--text-muted);margin-bottom:6px;">Aktuelle Software: <strong>${sw.icon} ${esc(sw.name)}</strong> (${sw.monthlyCost > 0 ? `${formatEUR(sw.monthlyCost)}/M. · ` : ''}${esc(sw.desc)})</div>
            <div style="display:flex;gap:5px;flex-wrap:wrap;">
              ${SOFTWARE_TIERS.map((t) => {
                const owned = (g.softwareTier || 0) >= t.id;
                return `<button type="button" class="btn-soft" style="font-size:0.71rem;padding:4px 8px;${owned ? 'background:#eef2ff;border-color:#6366f1;color:#312e81;' : ''}" data-action="upgrade-sw" data-tier="${t.id}" ${owned || g.cash < t.setupCost ? 'disabled' : ''}>${t.icon} ${esc(t.name)} ${owned ? '✅' : `(-${formatCompactEUR(t.setupCost)} + ${t.monthlyCost} €/M.)`}</button>`;
              }).join('')}
            </div>
          </div>`;
        })()}
      </div>
    `;
  }

  return `
    <div class="white-panel">
      <h3>🎬 Quoten auf dem Medien-Deck</h3>
      <div class="stat-line"><span>🎆 Viraler Hit</span><strong style="color:var(--emerald);">${g.archetypeId === 'ideen-wirbel' ? '65 %' : '50 %'}</strong></div>
      <div class="stat-line"><span>📰 Fachpresse / 🙈 Panne</span><strong>30 % / 20 %</strong></div>
    </div>
    <div class="white-panel" style="text-align:center;">
      <h3>🎬 Live-Inszenierung</h3>
      <button type="button" class="btn-cta" data-action="room-act" data-room="studio" data-id="pr-stunt" ${noAp || g.cash < 3000 ? 'disabled' : ''}>🎬 Live-Stunt produzieren · -3.000 € (1 AP)</button>
    </div>
  `;
}

// ==================== 9. GAMEOVER ====================
function renderGameOverScreen() {
  const g = ui.game;
  const m = computeMetrics(g);
  const dip = buildFounderDiploma(g);
  const rec = recordRunInHallOfFame(g, dip, ui.dynasty);
  recordFamilyTreeMember(g, ui.dynasty, undefined, saveDynasty);
  if (rec.earnedPoints > 0) ui.lastEarnedLegacy = rec.earnedPoints;
  const isLc = Boolean(g.lifecycle?.enabled);
  return `
    <main class="wizard-wrap">
      <div class="wizard-card">
        <div style="text-align:center;">
          <span style="background:#ede9fe;color:var(--brand-indigo);padding:6px 16px;border-radius:999px;font-weight:800;">${dip.emoji} ${isLc ? 'Lebens-Biografie-Urkunde' : 'GründerWerk-Urkunde'} · ${esc(dip.grade)}</span>
          <h1 style="font-size:2.1rem;margin:12px 0 8px;">${esc(dip.rankTitle)}</h1>
          <p style="color:var(--text-body);max-width:680px;margin:0 auto 20px;">${esc(dip.summary)}</p>
        </div>
        <div style="background:linear-gradient(135deg,#f3f0ff,#ecfdf5);border:2px solid #c4b5fd;border-radius:20px;padding:18px;display:grid;grid-template-columns:1fr auto 1fr auto 1.2fr;align-items:center;text-align:center;gap:10px;margin-bottom:20px;">
          <div><div style="font-size:1.3rem;font-weight:900;">${formatEUR(m.totalFounderWealth)}</div><div style="font-size:0.75rem;color:var(--text-muted);">Gesamtvermögen</div></div>
          <div style="font-size:1.3rem;font-weight:900;">×</div>
          <div><div style="font-size:1.3rem;font-weight:900;color:#059669;">${m.impactMultiplier.toFixed(2)}x</div><div style="font-size:0.75rem;color:var(--text-muted);">Gemeinwohl</div></div>
          <div style="font-size:1.3rem;font-weight:900;">=</div>
          <div><div style="font-size:1.55rem;font-weight:900;color:var(--brand-indigo);">${formatNumber(m.gruenderWerkIndex)}</div><div style="font-size:0.75rem;color:var(--text-muted);">GründerWerk-Index</div></div>
        </div>
        <div class="room-columns">
          <div class="white-panel" style="background:var(--surface-soft);"><h3>🎓 Deine Bilanz</h3><ul style="padding-left:18px;display:flex;flex-direction:column;gap:8px;">${dip.insights.map((ins) => `<li>${esc(ins)}</li>`).join('')}</ul></div>
          <div class="white-panel" style="background:var(--surface-soft);">
            ${
              isLc
                ? `<h3>📖 Lebens-Chronik (${g.lifecycle.biographyLog.length} Stationen)</h3>
                   <div style="max-height:240px;overflow-y:auto;display:flex;flex-direction:column;gap:7px;">
                     ${g.lifecycle.biographyLog
                       .slice(0, 14)
                       .map(
                         (ev) => `<div style="padding:7px 10px;border-radius:10px;background:#fff;border-left:3px solid var(--brand-indigo);font-size:0.78rem;"><strong>${ev.emoji} ${esc(ev.age)}: ${esc(ev.title)}</strong><div style="color:var(--text-muted);">${esc(ev.detail)}</div></div>`
                       )
                       .join('')}
                   </div>`
                : `<h3>📈 Wertentwicklung</h3>${renderHistoryChartSVG(g.history, [{ key: 'valuation', color: '#5546f2' }, { key: 'realEstateEquity', color: '#059669' }])}`
            }
          </div>
        </div>
        ${ui.lastEarnedLegacy > 0 ? `<div class="legacy-earned-banner">✨ <strong>+${ui.lastEarnedLegacy} Vermächtnispunkte</strong> für deine Dynastie gesichert! (Gesamt: ${ui.dynasty.legacyPoints || 0} ✨)</div>` : ''}
        <div style="margin-top:20px;display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn-soft" data-action="download-career-card">📸 Lebenslauf-Karte (PNG)</button>
          <button type="button" class="btn-soft" data-action="copy-career-text">📋 Bilanz kopieren</button>
          <button type="button" class="btn-soft" style="border-color:#d97706;color:#92400e;" data-action="open-modal" data-modal="dynasty">🏛️ Dynastie &amp; Vermächtnis</button>
          <button type="button" class="btn-soft" data-action="open-leaderboard">🏆 Bestenliste</button>
          <button type="button" class="btn-soft" style="border-color:#0284c7;color:#0369a1;background:#f0f9ff;" data-action="open-modal" data-modal="feedback">💬 Feedback &amp; Erweiterung vorschlagen</button>
        </div>
        ${(() => {
          const roster = ensureChildrenRoster(g);
          const hasChild = roster.length > 0 || (g.privateLife?.children || 0) >= 1 || (g.lifecycle?.childrenProfiles?.length || 0) >= 1;
          const childName = roster[0]?.name || g.lifecycle?.childrenProfiles?.[0]?.name || `${g.founderName} Jr.`;
          if (!hasChild && !isLc) {
            return `<div style="margin-top:14px;display:flex;justify-content:center;"><button type="button" class="btn-cta" style="max-width:300px;margin:0;" data-action="restart-fresh">🚀 Komplett neues Spiel starten</button></div>`;
          }
          return `<div style="margin-top:16px;padding:14px 16px;border-radius:16px;background:#ecfdf5;border:2px solid #10b981;text-align:center;">
            <div style="font-weight:800;font-size:0.95rem;color:#065f46;margin-bottom:8px;">🌳 Wie möchtest du weitermachen?</div>
            <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
              <button type="button" class="btn-cta" style="max-width:340px;margin:0;background:linear-gradient(135deg,#059669,#10b981);" data-action="play-as-child-gameover">👶 Als dein Kind (${esc(childName)}) weiterspielen</button>
              <button type="button" class="btn-cta" style="max-width:280px;margin:0;" data-action="restart-fresh">🆕 Komplett neues Spiel starten</button>
            </div>
          </div>`;
        })()}
      </div>
    </main>
  `;
}

// ==================== 10. MODALS (INKL. NOVA-DELEGATION, KÜNDIGUNGS-DIALOG & PERSONALAKTE!) ====================
function renderOverlays() {
  const g = ui.game;

  // -1) SCHWERE KRANKHEIT MIT KIND -> WAHL: THERAPIE, ALS KIND WEITERSPIELEN ODER NEUES SPIEL!
  if (ui.screen === 'play' && g?.pendingIllnessChoice) {
    const ill = g.pendingIllnessChoice;
    const roster = ensureChildrenRoster(g);
    const childName = roster[0]?.name || g.lifecycle?.childrenProfiles?.[0]?.name || `${g.founderName} Jr.`;
    return `
      <div class="overlay-backdrop" role="dialog" aria-modal="true">
        <div class="modal-box" style="max-width:560px;text-align:center;">
          <div style="font-size:2.4rem;">🏥</div>
          <h2 style="margin:6px 0 8px;color:#b91c1c;">${esc(ill.title)}</h2>
          <p style="font-size:0.9rem;color:var(--text-body);margin-bottom:16px;">
            Dein Gesundheitszustand ist kritisch (<strong>${ill.health}%</strong>). Da du ein Kind (<strong>${esc(childName)}</strong>) hast, kannst du jetzt frei entscheiden:
          </p>
          <div style="display:flex;flex-direction:column;gap:9px;">
            <button type="button" class="btn-primary" data-action="illness-treat">🩺 Intensiv-Therapie &amp; weiterkämpfen (+30 % Gesundheit · -1.200 €)</button>
            <button type="button" class="btn-cta" style="margin:0;background:linear-gradient(135deg,#059669,#10b981);" data-action="illness-play-child">👶 Als dein Kind (${esc(childName)}) weiterspielen</button>
            <button type="button" class="btn-soft" style="border-color:#dc2626;color:#b91c1c;" data-action="restart-fresh">🆕 Komplett neues Spiel starten</button>
          </div>
        </div>
      </div>
    `;
  }

  // 0) ASSISTENTIN NOVA DELEGATIONS- & BERATUNGS-MODAL
  if (ui.showNovaModal && g) {
    const tips = getAssistantAdvice(g);
    const freeTaskReady = g.assistant.directTaskUsedMonth !== g.month;
    const upCost = g.assistant.level * 6500;

    return `
      <div class="overlay-backdrop" role="dialog" aria-modal="true">
        <div class="modal-box" style="max-width:740px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;gap:14px;">
              <div style="width:68px;height:68px;border-radius:18px;overflow:hidden;border:3px solid #c7d2fe;">
                ${renderCharacterAvatar('nova-ai-chief', '🤖', '#ddd6fe')}
              </div>
              <div>
                <span class="rank-badge">Stabschefin &amp; KI-Assistentin · Stufe ${g.assistant.level}/4</span>
                <h2 style="margin:3px 0 0;">Assistentin Nora</h2>
              </div>
            </div>
            <button type="button" class="btn-soft" data-action="close-nova">✕ Schließen</button>
          </div>

          <!-- Proaktive Lage-Analyse -->
          <div style="margin:14px 0;background:#f5f3ff;border:1.5px solid #c4b5fd;border-radius:15px;padding:12px 14px;">
            <strong style="font-size:0.84rem;color:var(--brand-indigo);display:block;margin-bottom:6px;">🧭 Noras aktuelle Lage-Empfehlungen:</strong>
            ${tips
              .map(
                (t) => `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:5px 0;font-size:0.84rem;">
                <span>${esc(t.text)}</span>
                <button type="button" class="btn-soft" style="padding:4px 9px;font-size:0.75rem;" data-action="nova-jump" data-target="${t.targetView}">Öffnen →</button>
              </div>`
              )
              .join('')}
          </div>

          <!-- 1x pro Monat kostenloser Direkt-Auftrag (0 AP!) -->
          <div style="margin-bottom:14px;">
            <strong style="font-size:0.86rem;display:block;margin-bottom:7px;">
              ⚡ Sofort-Auftrag an Nora delegieren (1× pro Monat · 0 Aktionspunkte!):
            </strong>
            <div class="method-grid-2">
              <button type="button" class="btn-soft" data-action="nova-task" data-task="scout-customers" ${!freeTaskReady ? 'disabled' : ''}>${g.isRealEstateStartup ? '🏠 Off-Market-Exposés aufspüren (-6 %)' : '🧲 Kunden &amp; Leads akquirieren'}</button>
              <button type="button" class="btn-soft" data-action="nova-task" data-task="headhunt-star" ${!freeTaskReady ? 'disabled' : ''}>🌟 Top-Fachkraft abwerben</button>
              <button type="button" class="btn-soft" data-action="nova-task" data-task="team-pulse" ${!freeTaskReady ? 'disabled' : ''}>💚 Team-Entlastung (+Laune / -Stress)</button>
              <button type="button" class="btn-soft" data-action="nova-task" data-task="tax-audit-prep" ${!freeTaskReady ? 'disabled' : ''}>🧾 Beleg- &amp; Vorsteuer-Optimierung</button>
            </div>
          </div>

          <!-- Dauerhafte Autopilot-Aufgaben -->
          <div style="margin-bottom:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <strong style="font-size:0.86rem;">🔄 Dauerhafte Autopilot-Delegation (erledigt Nora jeden Monat selbstständig):</strong>
              ${
                g.assistant.level < 4
                  ? `<button type="button" class="btn-soft" style="border-color:var(--brand-indigo);color:var(--brand-indigo);" data-action="upgrade-nova" ${g.cash < upCost ? 'disabled' : ''}>⬆️ Nora ausbauen (-${formatEUR(upCost)})</button>`
                  : ''
              }
            </div>
            <div style="display:flex;flex-direction:column;gap:7px;">
              ${ASSISTANT_TASKS.map(
                (t) => `
                <button type="button" class="sidehustle-toggle ${g.assistant.autopilots[t.id] ? 'on' : ''}" style="margin:0;text-align:left;" data-action="toggle-nova-auto" data-id="${t.id}">
                  <div>
                    <strong style="display:block;">${esc(t.name)}</strong>
                    <span style="font-size:0.74rem;color:var(--text-muted);">${esc(t.desc)}</span>
                  </div>
                  <span>${g.assistant.autopilots[t.id] ? '✅ Aktiv' : '⬜ Aus'}</span>
                </button>`
              ).join('')}
            </div>
          </div>

          <div style="background:var(--surface-soft);padding:10px 12px;border-radius:12px;font-size:0.76rem;color:var(--text-body);">
            <strong>📋 Zuletzt von Nora erledigt:</strong> ${esc(g.assistant.recentActions[0] || '')}
          </div>
        </div>
      </div>
    `;
  }

  // 0b) KÜNDIGUNGS-BESTÄTIGUNG FÜR HAUPTBERUF (WIE IM ORIGINAL MIT SPERRZEIT & GRÜNDUNGSZUSCHUSS!)
  if (ui.showQuitConfirmModal && g) {
    const priv = computeMetrics(g).priv;
    const monthsPrivateRunway = Math.max(1, Math.floor(g.privateLife.savings / Math.max(1, priv.totalPrivateOutflow)));
    return `
      <div class="overlay-backdrop" role="dialog" aria-modal="true">
        <div class="modal-box" style="max-width:580px;">
          <span style="font-size:0.78rem;font-weight:800;color:#92400e;text-transform:uppercase;">💼 Schritt in die Vollzeit-Selbstständigkeit</span>
          <h2 style="margin:6px 0 10px;">Hauptberuf wirklich kündigen?</h2>
          <ul style="padding-left:18px;color:var(--text-body);font-size:0.88rem;display:flex;flex-direction:column;gap:7px;">
            <li>Du gewinnst ab sofort <strong>+1 vollen Aktionspunkt pro Monat</strong> fürs eigene Unternehmen, erhältst aber kein Angestellten-Gehalt mehr.</li>
            <li>Deine privaten Lebenshaltungskosten (aktuell <strong>${formatEUR(priv.totalPrivateOutflow)}/Monat</strong>) gehen von deinem Ersparten (<strong>${formatEUR(g.privateLife.savings)}</strong> ≈ <strong>${monthsPrivateRunway} Monate</strong> Puffer) ab — danach muss deine Firma dir ein Geschäftsführer-Gehalt zahlen!</li>
            <li>Mit gutem Konzept (Note A/B) überbrückt der steuerfreie ${lex('gruendungszuschuss', 'Gründungszuschuss')} (6 Monate je +1.500 €) die Startphase nach der Eigenkündigung!</li>
          </ul>
          <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:16px;">
            <button type="button" class="btn-soft" data-action="close-quit-modal">Noch angestellt bleiben</button>
            <button type="button" class="btn-cta" style="margin:0;max-width:260px;" data-action="confirm-quit-job">🚀 Ja, kündigen &amp; durchstarten!</button>
          </div>
        </div>
      </div>
    `;
  }

  // 1) MITARBEITER-PERSONALAKTE (INKL. STUNDEN, ZIELFOKUS, WUNSCH & C-LEVEL-BEFÖRDERUNG!)
  if (ui.selectedEmpId && g) {
    const emp = g.employees.find((e) => e.id === ui.selectedEmpId);
    if (emp) {
      const labels = getSectorLabels(g.ideaId);
      const roleObj = STAFF_ROLES.find((r) => r.id === emp.role) || STAFF_ROLES[0];
      const sectorRoleName = labels.roles?.[emp.role]?.name || roleObj.name;
      const senObj = SENIORITY_LEVELS[emp.seniority] || SENIORITY_LEVELS[0];
      const nextSen = SENIORITY_LEVELS[emp.seniority + 1] || null;
      const pwr = getEmployeePower(emp);

      return `
        <div class="overlay-backdrop" role="dialog" aria-modal="true">
          <div class="modal-box" style="max-width:780px;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
              <div style="display:flex;gap:14px;align-items:center;">
                <div style="width:72px;height:72px;border-radius:18px;overflow:hidden;border:3px solid #e0e7ff;flex-shrink:0;">
                  ${renderCharacterAvatar(emp.avatarSeed, roleObj.emoji, '#e0e7ff')}
                </div>
                <div>
                  <span class="rank-badge">${esc(senObj.title)} · Wirkkraft ${pwr}x</span>
                  <h2 style="margin:3px 0 2px;">${esc(emp.name)}</h2>
                  <div style="font-size:0.8rem;color:${emp.wishFulfilled ? '#059669' : 'var(--brand-indigo)'};font-weight:700;">
                    ${emp.wishFulfilled ? '💚 Persönlicher Wunsch erfüllt (+Loyalitäts-Bonus aktiv!)' : `💭 Persönlicher Wunsch: ${esc(emp.wishText || 'Gute Zusammenarbeit')}`}
                  </div>
                </div>
              </div>
              <button type="button" class="btn-soft" data-action="close-emp-dossier">✕ Schließen</button>
            </div>

            <div class="report-kpi-grid" style="margin:11px 0;">
              <div class="report-kpi-box"><div style="font-size:0.72rem;color:var(--text-muted);">Skill</div><strong style="color:var(--brand-indigo);">${emp.skill} / 100</strong><div class="mini-progress"><span style="width:${emp.skill}%;background:var(--brand-indigo);"></span></div></div>
              <div class="report-kpi-box"><div style="font-size:0.72rem;color:var(--text-muted);">Zufriedenheit</div><strong style="color:var(--emerald);">${emp.morale} / 100</strong><div class="mini-progress"><span style="width:${emp.morale}%;background:var(--emerald);"></span></div></div>
              <div class="report-kpi-box"><div style="font-size:0.72rem;color:var(--text-muted);">Belastung</div><strong style="color:${emp.stress > 70 ? 'var(--coral)' : 'inherit'};">${emp.stress} / 100</strong><div class="mini-progress"><span style="width:${emp.stress}%;background:${emp.stress > 70 ? 'var(--coral)' : '#f59e0b'};"></span></div></div>
            </div>

            <div style="background:var(--surface-soft);padding:12px;border-radius:15px;margin-bottom:11px;">
              <strong style="font-size:0.84rem;display:block;margin-bottom:7px;">✏️ Vertrag, Arbeitszeit, Schwerpunkt &amp; Rolle individuell bearbeiten:</strong>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px;">
                <div><label style="font-size:0.7rem;color:var(--text-muted);">Name</label><input id="emp-inp-name" class="clean-input" style="padding:6px 8px;font-size:0.82rem;" value="${esc(emp.name)}" /></div>
                <div><label style="font-size:0.7rem;color:var(--text-muted);">Titel</label><input id="emp-inp-title" class="clean-input" style="padding:6px 8px;font-size:0.82rem;" placeholder="${esc(sectorRoleName)}" value="${esc(emp.customTitle || '')}" /></div>
                <div><label style="font-size:0.7rem;color:var(--text-muted);">Abteilung</label><select id="emp-sel-role" class="clean-input" style="padding:6px 8px;font-size:0.82rem;">${STAFF_ROLES.map((r) => `<option value="${r.id}" ${r.id === emp.role ? 'selected' : ''}>${r.emoji} ${esc(labels.roles?.[r.id]?.short || r.short)}</option>`).join('')}</select></div>
                <div><label style="font-size:0.7rem;color:var(--text-muted);">Arbeitsmodell</label><select id="emp-sel-wm" class="clean-input" style="padding:6px 8px;font-size:0.82rem;">${WORK_MODELS.map((w) => `<option value="${w.id}" ${w.id === emp.workModel ? 'selected' : ''}>${esc(w.label)}</option>`).join('')}</select></div>
                <div><label style="font-size:0.7rem;color:var(--text-muted);">Stundenumfang</label><select id="emp-sel-hours" class="clean-input" style="padding:6px 8px;font-size:0.82rem;"><option value="100" ${(emp.hoursPct || 100) === 100 ? 'selected' : ''}>100 % Vollzeit</option><option value="80" ${emp.hoursPct === 80 ? 'selected' : ''}>80 % Teilzeit</option><option value="60" ${emp.hoursPct === 60 ? 'selected' : ''}>60 % Teilzeit</option></select></div>
                <div><label style="font-size:0.7rem;color:var(--text-muted);">Zielvereinbarung</label><select id="emp-sel-goal" class="clean-input" style="padding:6px 8px;font-size:0.82rem;">${EMPLOYEE_GOALS.map((gl) => `<option value="${gl.id}" ${gl.id === (emp.goalFocus || 'balanced') ? 'selected' : ''}>${esc(gl.label.split(' (')[0])}</option>`).join('')}</select></div>
              </div>
              <button type="button" class="btn-soft" style="margin-top:8px;border-color:var(--brand-indigo);color:var(--brand-indigo);" data-action="save-emp-profile" data-emp="${emp.id}">💾 Personalakte speichern</button>
            </div>

            <div style="margin-bottom:11px;">
              <strong style="font-size:0.84rem;display:block;margin-bottom:6px;">💚 Betreuen &amp; Wertschätzen (0 AP):</strong>
              <div style="display:flex;gap:7px;flex-wrap:wrap;">
                <button type="button" class="btn-soft" data-action="emp-care" data-emp="${emp.id}" data-care="coaching">💬 1-on-1 Gespräch (gratis)</button>
                <button type="button" class="btn-soft" data-action="emp-care" data-emp="${emp.id}" data-care="sabbatical">🏖️ Erholungswoche (-600 €)</button>
                <button type="button" class="btn-soft" data-action="emp-care" data-emp="${emp.id}" data-care="bonus">🎁 Prämie (-1.500 €)</button>
                <button type="button" class="btn-soft" data-action="emp-care" data-emp="${emp.id}" data-care="raise">💶 +8 % Gehalt</button>
                <button type="button" class="btn-soft" data-action="emp-care" data-emp="${emp.id}" data-care="esop">🤝 +0,5 % Firmenanteile</button>
              </div>
            </div>

            <div class="mode-duo">
              <div style="background:var(--surface-soft);padding:11px;border-radius:14px;">
                <strong style="font-size:0.84rem;display:block;margin-bottom:6px;">🎓 Positions- &amp; Fach-Weiterbildungen (0 AP):</strong>
                <div style="display:flex;flex-direction:column;gap:6px;">
                  ${getTrainingCoursesForEmployee(emp, g.ideaId).map((c) => {
                    const done = emp.coursesDone.includes(c.id);
                    return `<button type="button" class="btn-soft" style="text-align:left;" data-action="emp-train" data-emp="${emp.id}" data-course="${c.id}" ${done || g.cash < c.cost ? 'disabled' : ''}><div style="display:flex;justify-content:space-between;gap:6px;"><strong>${esc(c.name)}</strong><strong>${done ? '✅' : `-${formatEUR(c.cost)}`}</strong></div><div style="font-size:0.71rem;color:var(--text-muted);font-weight:500;">${esc(c.desc)}</div></button>`;
                  }).join('')}
                </div>
              </div>

              <div style="background:#f5f3ff;padding:11px;border-radius:14px;display:flex;flex-direction:column;justify-content:space-between;">
                <div>
                  <strong style="font-size:0.84rem;display:block;margin-bottom:5px;">🎖️ Karriereleiter (bis C-Level):</strong>
                  ${
                    nextSen
                      ? `<p style="font-size:0.79rem;margin:0 0 8px;">Nächste Stufe: <strong>${esc(nextSen.title)}</strong> (${nextSen.outputMult}x) · ab Skill <strong>${nextSen.minSkill}</strong> · Prämie <strong>${formatEUR(nextSen.promoCost)}</strong></p>
                         <button type="button" class="btn-cta" style="margin:0;padding:8px;" data-action="emp-promote" data-emp="${emp.id}" ${emp.skill < nextSen.minSkill || g.cash < nextSen.promoCost ? 'disabled' : ''}>🎖️ Zu „${esc(nextSen.title)}“ befördern</button>`
                      : `<p style="font-size:0.8rem;color:var(--emerald);font-weight:700;">👑 Mitglied der Geschäftsleitung (C-Level)!</p>`
                  }
                </div>
                <button type="button" class="btn-soft" style="margin-top:8px;color:var(--coral);" data-action="emp-dismiss" data-emp="${emp.id}">🚪 Trennung (${formatEUR(Math.round(emp.salary * 0.5))} Abfindung)</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }
  }

  // 2) Branchenspezifisches Notariat & Rechtsform-Wahl (inkl. Noras situativer Empfehlung!)
  if (ui.screen === 'play' && g && !g.legalForm) {
    const mNotar = computeMetrics(g);
    const noraAdvice = getNoraLegalFormAdvice(g, mNotar);
    const noraBox = `<div style="display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:14px;background:linear-gradient(135deg,#eef2ff,#ecfdf5);border:1.5px solid #6366f1;margin:10px 0 12px;text-align:left;">
      <div style="width:46px;height:46px;border-radius:12px;overflow:hidden;border:2px solid #818cf8;flex-shrink:0;">${renderCharacterAvatar('nova-ai-chief', '🤖', '#ddd6fe')}</div>
      <div style="font-size:0.78rem;line-height:1.45;">
        <div style="font-weight:800;color:var(--brand-indigo);">🤖 ${esc(noraAdvice.title)}</div>
        <div style="color:var(--text-body);margin-top:2px;">${esc(noraAdvice.reason)}</div>
        <div style="font-size:0.72rem;color:var(--text-muted);margin-top:3px;">💡 ${esc(noraAdvice.alternative)}</div>
      </div>
    </div>`;
    if (g.isRealEstateStartup) {
      return `
        <div class="overlay-backdrop" role="dialog" aria-modal="true">
          <div class="modal-box" style="max-width:720px;">
            <span style="font-size:0.8rem;font-weight:800;color:#059669;text-transform:uppercase;">⚖️ Notariat &amp; Handelsregister · Immobilien-Struktur</span>
            <h2 style="margin:6px 0 6px;">Gesellschafts- &amp; Steuerstruktur für ${esc(g.companyName)} wählen</h2>
            ${noraBox}
            <div class="method-grid-2">
              <button type="button" class="mode-choice active-ceo" style="border-color:#059669;background:#f0fdf4;" data-action="incorporate" data-form="vvgmbh" ${g.cash < 13000 ? 'disabled' : ''}>
                <strong>🏘️ Vermögensverwaltende GmbH (vvGmbH) ${noraAdvice.recommendedId === 'vvgmbh' ? '⭐' : ''}</strong>
                <div style="color:#059669;font-weight:800;">-1.400 € Notar · 0 % Gewerbesteuer (§ 9 Nr. 1)</div>
                <span style="font-size:0.76rem;color:var(--text-body);">Mietgewinne nur mit ~15,8 % Körperschaftsteuer versteuern! (Vorsicht ab &gt;3 Objektverkäufen).</span>
              </button>
              <button type="button" class="mode-choice active-ceo" data-action="incorporate" data-form="holding" ${g.cash < 16000 ? 'disabled' : ''}>
                <strong>🏛️ Holding + Objekt-GmbH Struktur ${noraAdvice.recommendedId === 'holding' ? '⭐' : ''}</strong>
                <div style="color:var(--brand-indigo);font-weight:800;">-2.400 € Notar · 0 % GewSt + 95 % Exit steuerfrei!</div>
                <span style="font-size:0.76rem;color:var(--text-body);">Königsklasse: Steuerfreie Mieten UND Objekt-Share-Deals nach § 8b KStG fast steuerfrei (~1,5 %)!</span>
              </button>
              <button type="button" class="mode-choice active-casual" data-action="incorporate" data-form="gmbh" ${g.cash < 13000 ? 'disabled' : ''}>
                <strong>🏗️ Operative Bauträger-GmbH ${noraAdvice.recommendedId === 'gmbh' ? '⭐' : ''}</strong>
                <div style="color:var(--coral);font-weight:800;">-1.200 € Notar</div>
                <span style="font-size:0.76rem;color:var(--text-body);">Klassische Handels- &amp; Bauträgergesellschaft für unbegrenzte WEG-Einzelverkäufe.</span>
              </button>
              <button type="button" class="mode-choice" data-action="incorporate" data-form="ug">
                <strong>🐣 Schlanke Immobilien-UG ${noraAdvice.recommendedId === 'ug' ? '⭐' : ''}</strong>
                <div style="color:var(--coral);font-weight:800;">-500 € Notar</div>
                <span style="font-size:0.76rem;color:var(--text-body);">Minimaler Gründungsaufwand; später im Steuer-Cockpit in vvGmbH/Holding umwandelbar.</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }
    return `
      <div class="overlay-backdrop" role="dialog" aria-modal="true">
        <div class="modal-box" style="max-width:640px;">
          <span style="font-size:0.8rem;font-weight:800;color:var(--brand-indigo);">⚖️ Handelsregister</span>
          <h2 style="margin:6px 0 8px;">Rechtsform für ${esc(g.companyName)} wählen</h2>
          ${noraBox}
          <div class="mode-duo" style="margin-top:12px;">
            <button type="button" class="mode-choice active-casual" data-action="incorporate" data-form="ug"><strong>🐣 UG (haftungsbeschränkt) ${noraAdvice.recommendedId === 'ug' ? '⭐' : ''}</strong><div style="color:var(--coral);font-weight:800;">-500 €</div><span style="font-size:0.78rem;">Schont dein Startkapital optimal.</span></button>
            <button type="button" class="mode-choice active-ceo" data-action="incorporate" data-form="gmbh" ${g.cash < 13000 ? 'disabled' : ''}><strong>🏛️ GmbH ${noraAdvice.recommendedId === 'gmbh' ? '⭐' : ''}</strong><div style="color:var(--coral);font-weight:800;">-1.200 € (ab 13k €)</div><span style="font-size:0.78rem;">+6 Strahlkraft &amp; +8 % Bewertungs-Vertrauen.</span></button>
          </div>
        </div>
      </div>
    `;
  }

  // 3) Report Modal
  if (ui.screen === 'play' && g && g.pendingReportModal) {
    const rep = g.pendingReportModal;
    return `
      <div class="overlay-backdrop" role="dialog" aria-modal="true">
        <div class="modal-box" style="max-width:560px;text-align:center;">
          <div style="font-size:2.3rem;">${rep.emoji}</div>
          <h2 style="margin:6px 0 8px;">${esc(rep.title)}</h2>
          <p style="color:var(--text-body);margin:0 0 12px;">${esc(rep.summary)}</p>
          <div class="report-kpi-grid">${rep.kpis.map((k) => `<div class="report-kpi-box"><div style="font-size:0.73rem;color:var(--text-muted);">${esc(k.label)}</div><strong style="color:var(--brand-indigo);">${esc(k.value)}</strong></div>`).join('')}</div>
          ${rep.quote ? `<blockquote style="background:var(--surface-soft);padding:11px;border-radius:12px;font-style:italic;margin:10px 0;">${esc(rep.quote)}</blockquote>` : ''}
          <button type="button" class="btn-cta" data-action="close-report">Weiter 👍</button>
        </div>
      </div>
    `;
  }

  // 4) Term Sheet Modal
  if (ui.screen === 'play' && g && g.pendingInvestorModal) {
    const inv = g.pendingInvestorModal;
    if (ui.inspectContractDeal) {
      const deal = ui.inspectContractDeal === 'turbo' ? inv.turboDeal : inv.cleanDeal;
      const isClean = ui.inspectContractDeal === 'clean';
      const newFounderPct = +(g.capTable.founderPct * ((100 - deal.equityPct) / 100)).toFixed(1);
      return `
        <div class="overlay-backdrop" role="dialog" aria-modal="true">
          <div class="modal-box" style="max-width:620px;">
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--text-dark);padding-bottom:10px;margin-bottom:14px;">
              <div><strong style="font-size:1.2rem;">BETEILIGUNGSVERTRAG (TERM SHEET)</strong><div style="font-size:0.76rem;color:var(--text-muted);">${esc(inv.investorRole)} · ${esc(g.companyName)}</div></div>
              <span class="contract-stamp">ENTWURF</span>
            </div>
            <div style="padding:11px 13px;border-radius:12px;margin-bottom:12px;background:${isClean ? '#ecfdf5' : '#fffbeb'};border:1.5px solid ${isClean ? '#10b981' : '#f59e0b'};font-size:0.83rem;">
              <strong>${isClean ? '✅ Gründerfreundlich' : '⚠️ Vorzugsklausel beachten!'}</strong><br/>${esc(deal.note)}
            </div>
            <div style="display:flex;flex-direction:column;gap:10px;font-size:0.85rem;">
              <div><strong style="color:var(--brand-indigo);">§1 Investment &amp; Bewertung:</strong> ${formatEUR(deal.investment)} bei Pre-Money ${formatEUR(deal.preMoney)} → Post-Money ${formatEUR(deal.postMoney)}.</div>
              <div><strong style="color:var(--brand-indigo);">§2 Anteile &amp; Vergütung:</strong> ${inv.isSilent ? `0 % Anteilsabgabe (Stille Beteiligung · laufend -${formatEUR(deal.monthlySilentFee)}/Monat)` : `${esc(inv.investorName)} erhält ${deal.equityPct} % (Dein Anteil: ${g.capTable.founderPct.toFixed(1)} % → ${newFounderPct} %)`}.</div>
              <div><strong style="color:var(--brand-indigo);">§3 Erlösvorzug:</strong> ${deal.liqPrefMultiple > 0 ? `${deal.liqPrefMultiple}x Vorab (${formatEUR(deal.investment * deal.liqPrefMultiple)})` : 'Keiner (0x)'}.</div>
            </div>
            <div style="margin-top:16px;display:flex;flex-direction:column;gap:8px;align-items:center;">
              <button type="button" class="btn-cta" style="max-width:280px;margin:0;" data-action="pick-investor" data-deal="${ui.inspectContractDeal}">✍️ Vertrag annehmen</button>
              <button type="button" class="btn-soft" data-action="close-contract-detail">← Zurück</button>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="overlay-backdrop" role="dialog" aria-modal="true">
        <div class="modal-box" style="max-width:740px;">
          <span class="rank-badge">${inv.emoji} ${esc(inv.investorRole)} ${inv.inbound ? '· 📬 Jahres-Anfrage (max. 1×/Jahr)' : '· 🔍 Aktive Suche'}</span>
          <h2 style="margin:8px 0 12px;">${esc(inv.investorName)} legt zwei Konditionen vor</h2>
          <div class="mode-duo">
            <div class="white-panel" style="background:#f0fdf4;border:2px solid #10b981;">
              <strong>🌱 ${esc(inv.cleanDeal.title)}</strong>
              <div class="stat-line"><span>Investment</span><strong style="color:#059669;">+${formatEUR(inv.cleanDeal.investment)}</strong></div>
              <div class="stat-line"><span>${inv.isSilent ? 'Stimmrechts-/Anteilsabgabe' : 'Anteilsabgabe'}</span><strong>${inv.isSilent ? `0 % (-${formatEUR(inv.cleanDeal.monthlySilentFee)}/M.)` : `${inv.cleanDeal.equityPct} % (0x Vorzug)`}</strong></div>
              <button type="button" class="btn-soft" style="width:100%;margin-top:8px;" data-action="inspect-contract" data-deal="clean">📜 Vertrag (§1–§5) lesen</button>
              <button type="button" class="btn-cta" style="background:#059669;margin-top:7px;" data-action="pick-investor" data-deal="clean">✅ Annehmen</button>
            </div>
            <div class="white-panel" style="background:#fffbeb;border:2px solid #f59e0b;">
              <strong>🚀 ${esc(inv.turboDeal.title)}</strong>
              <div class="stat-line"><span>Investment</span><strong style="color:#d97706;">+${formatEUR(inv.turboDeal.investment)}</strong></div>
              <div class="stat-line"><span>${inv.isSilent ? 'Stimmrechts-/Anteilsabgabe' : 'Anteilsabgabe'}</span><strong>${inv.isSilent ? `0 % (-${formatEUR(inv.turboDeal.monthlySilentFee)}/M.)` : `${inv.turboDeal.equityPct} % (${inv.turboDeal.liqPrefMultiple}x Vorzug!)`}</strong></div>
              <button type="button" class="btn-soft" style="width:100%;margin-top:8px;" data-action="inspect-contract" data-deal="turbo">📜 Vertrag (§1–§5) lesen</button>
              <button type="button" class="btn-cta" style="background:#f59e0b;color:#1e1b4b;margin-top:7px;" data-action="pick-investor" data-deal="turbo">🔥 Große Tranche wählen</button>
            </div>
          </div>
          <div style="margin-top:10px;text-align:right;"><button type="button" class="btn-soft" data-action="pick-investor" data-deal="decline">🙅 Ablehnen</button></div>
        </div>
      </div>
    `;
  }

  // 5) Events
  if (ui.screen === 'play' && g && g.pendingEventModal) {
    const ev = g.pendingEventModal;
    return `
      <div class="overlay-backdrop" role="dialog" aria-modal="true">
        <div class="modal-box" style="max-width:600px;">
          <span style="font-size:0.76rem;font-weight:800;color:var(--brand-indigo);text-transform:uppercase;">${esc(ev.category)} · Monat ${g.month}</span>
          <h2 style="margin:8px 0;">${ev.emoji} ${esc(ev.title)}</h2>
          <p style="color:var(--text-body);">${esc(ev.description)}</p>
          <div class="bp-options-stack" style="margin-top:14px;">
            ${ev.choices.map((c, i) => `<button type="button" class="bp-option-btn" data-action="resolve-event" data-idx="${i}"><strong>${esc(c.label)}</strong>${renderFxPreview(c)}</button>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // 6) Lexikon / News / Races / Milestones / Leaderboard
  if (ui.modal === 'glossary') {
    const item = GLOSSARY[ui.glossaryKey] || GLOSSARY.startup;
    return `<div class="overlay-backdrop" role="dialog" aria-modal="true"><div class="modal-box" style="max-width:650px;"><div style="display:flex;justify-content:space-between;align-items:center;"><h2 style="margin:0;">📖 GründerWerk-Wissenskompass</h2><button type="button" class="btn-soft" data-action="close-modal">✕</button></div><div style="background:#f3f0ff;border:2px solid var(--brand-indigo);border-radius:16px;padding:15px;margin:14px 0;"><strong style="color:var(--brand-indigo);">💡 ${esc(item.term)}</strong><p style="margin:6px 0 0;">${esc(item.text)}</p></div><div style="display:flex;flex-wrap:wrap;gap:6px;">${Object.entries(GLOSSARY).map(([k, v]) => `<button type="button" class="btn-soft" style="${k === ui.glossaryKey ? 'background:var(--brand-indigo);color:#fff;' : ''}" data-action="open-lex" data-key="${k}">${esc(v.term.split(' ')[0])}</button>`).join('')}</div></div></div>`;
  }
  if (ui.modal === 'news' && g) {
    g.unreadNews = 0;
    return `<div class="overlay-backdrop" role="dialog" aria-modal="true"><div class="modal-box" style="max-width:640px;"><div style="display:flex;justify-content:space-between;align-items:center;background:var(--navy-dark);color:#fff;padding:11px 15px;border-radius:14px;margin-bottom:12px;"><strong>📱 #betriebs-ticker</strong><button type="button" class="btn-soft" data-action="close-modal">✕</button></div><div style="display:flex;flex-direction:column;gap:8px;max-height:55vh;overflow-y:auto;">${g.newsFeed.map((n) => `<div style="padding:9px 12px;background:var(--surface-soft);border-radius:12px;"><div style="font-size:0.74rem;color:var(--text-muted);"><strong>${esc(n.sender)}</strong> · Monat ${n.month}</div><div style="font-size:0.86rem;">${esc(n.text)}</div></div>`).join('')}</div></div></div>`;
  }
  if (ui.modal === 'races' && g) {
    const m = computeMetrics(g);
    return `<div class="overlay-backdrop" role="dialog" aria-modal="true"><div class="modal-box" style="max-width:640px;"><div style="display:flex;justify-content:space-between;align-items:center;"><h2 style="margin:0;">🏁 Marktrennen gegen ${esc(g.rival.name)}</h2><button type="button" class="btn-soft" data-action="close-modal">✕</button></div><div style="display:flex;flex-direction:column;gap:8px;margin-top:12px;">${RIVAL_RACES.map((r) => { const st = g.raceResults[r.id]; const myV = r.metric === 'valuation' ? m.valuation : g[r.metric]; const rv = g.rival.active ? g.rival[r.metric] : 0; return `<div style="padding:10px 13px;background:var(--surface-soft);border-radius:12px;display:flex;justify-content:space-between;"><div><strong>${esc(r.label)}</strong> (+${formatEUR(r.rewardCash)})<div style="font-size:0.75rem;color:var(--text-muted);">Du: ${formatNumber(myV)} · Rivale: ${formatNumber(rv)} / ${formatNumber(r.goal)}</div></div><strong>${st === 'won' ? '🏆 Sieg' : st === 'lost' ? '😤 Zweiter' : '⏳ Offen'}</strong></div>`; }).join('')}</div></div></div>`;
  }
  if (ui.modal === 'legal-tax' && g) {
    const to = ensureTaxOffice(g);
    const curForm = getLegalFormDef(g.legalForm);
    const shieldLeft = Math.max(0, (to.shieldUntilMonth || 0) - g.month);
    const mTax = computeMetrics(g);
    const noraAdvice = getNoraLegalFormAdvice(g, mTax);
    return `<div class="overlay-backdrop" role="dialog" aria-modal="true"><div class="modal-box" style="max-width:960px;max-height:90vh;overflow-y:auto;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <div>
          <h2 style="margin:0;">⚖️ Gesellschaftsformen &amp; Finanzamt</h2>
          <span style="font-size:0.8rem;color:var(--text-muted);">Aktuelle Rechtsform: <strong>${curForm.emoji} ${esc(curForm.name)}</strong> · Kasse: <strong>${formatCompactEUR(g.cash)}</strong></span>
        </div>
        <button type="button" class="btn-soft" data-action="close-modal">✕</button>
      </div>

      <div style="display:flex;gap:10px;align-items:flex-start;padding:10px 13px;border-radius:14px;background:linear-gradient(135deg,#eef2ff,#ecfdf5);border:1.5px solid #6366f1;margin:12px 0 10px;">
        <div style="width:46px;height:46px;border-radius:12px;overflow:hidden;border:2px solid #818cf8;flex-shrink:0;">${renderCharacterAvatar('nova-ai-chief', '🤖', '#ddd6fe')}</div>
        <div style="font-size:0.79rem;line-height:1.45;">
          <div style="font-weight:800;color:var(--brand-indigo);">🤖 ${esc(noraAdvice.title)}</div>
          <div style="color:var(--text-body);margin-top:2px;">${esc(noraAdvice.reason)}</div>
          <div style="font-size:0.73rem;color:var(--text-muted);margin-top:3px;">💡 ${esc(noraAdvice.alternative)}</div>
        </div>
      </div>

      <div style="margin:12px 0;padding:12px 14px;border-radius:14px;background:linear-gradient(135deg,#fffbeb,#eff6ff);border:1.5px solid #f59e0b;color:#0f172a;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <strong>🧾 Finanzamt &amp; Betriebsprüfungen</strong>
          <span style="font-size:0.82rem;">Compliance: <strong style="color:${to.compliance >= 75 ? '#047857' : to.compliance >= 50 ? '#b45309' : '#dc2626'};">${to.compliance}%</strong>${shieldLeft > 0 ? ` · 🛡️ Rechtssicherheit: ${shieldLeft} Mon.` : ''}</span>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn-soft" data-action="tax-office-act" data-op="self-audit">📋 Beleg- &amp; Vorab-Steuercheck (-600 € · +18 % Compliance)</button>
          <button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="tax-office-act" data-op="binding-ruling">⚖️ Verbindliche Auskunft (-1.500 € · 12 M. Schutz)</button>
          <button type="button" class="btn-soft" style="border-color:#d97706;color:#92400e;" data-action="tax-office-act" data-op="trigger-voluntary-audit">🧾 Finanzamt-Prüfung jetzt anstoßen</button>
          <button type="button" class="btn-soft" data-action="quick-bank-tab" data-tab="taxes">📊 Steuer-Cockpit (AfA/IAB)</button>
        </div>
      </div>

      <h3 style="margin:12px 0 8px;font-size:0.98rem;">🏛️ Alle 13 deutschen Gesellschaftsformen (mit allen Vor- &amp; Nachteilen)</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(360px,100%),1fr));gap:10px;">
        ${LEGAL_FORMS_CATALOG.map((lf) => {
          const isCur = g.legalForm === lf.id;
          const isRec = noraAdvice.recommendedId === lf.id;
          return `<div class="legal-card ${isCur ? 'current' : ''}" style="${isRec && !isCur ? 'border:2px solid #6366f1;background:#f5f3ff;' : ''}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
              <strong>${lf.emoji} ${esc(lf.name)} ${isRec ? '<span class="rank-badge" style="background:#4f46e5;color:#fff;">⭐ NORAS TIPP</span>' : ''}</strong>
              ${isCur ? '<span class="focus-badge" style="background:#d1fae5;color:#065f46;">AKTIV</span>' : `<button type="button" class="btn-soft" style="padding:4px 9px;font-size:0.74rem;" data-action="switch-legal-form" data-form="${lf.id}">Wechseln (-${formatCompactEUR(lf.setupFee)})</button>`}
            </div>
            <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:6px;">
              Mindestkapital: <strong>${formatCompactEUR(lf.minCash)}</strong> · Gebühren: <strong>${formatCompactEUR(lf.setupFee)}</strong> · Haftung: <strong>${esc(lf.liability)}</strong>
            </div>
            <div style="font-size:0.74rem;margin-bottom:4px;">
              <strong style="color:#047857;">✅ Vorteile:</strong>
              <ul style="margin:2px 0 4px;padding-left:16px;">${lf.pros.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
            </div>
            <div style="font-size:0.74rem;">
              <strong style="color:#b91c1c;">⚠️ Nachteile:</strong>
              <ul style="margin:2px 0 0;padding-left:16px;">${lf.cons.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
            </div>
          </div>`;
        }).join('')}
      </div>
    </div></div>`;
  }
  if (ui.modal === 'world-empire' && g) {
    const ge = ensureGlobalEmpire(g);
    const wTab = ui.worldTab || 'map';
    const { country: selCountry, city: selCity } = resolveCountryAndCity(ui.worldRegion, ui.worldCity);
    return `<div class="overlay-backdrop" role="dialog" aria-modal="true"><div class="modal-box" style="max-width:920px;max-height:92vh;overflow-y:auto;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <div>
          <h2 style="margin:0;">🌍 Welt-Imperium: Immobilien-Weltkarte, M&amp;A &amp; Mega-Projekte</h2>
          <span style="font-size:0.8rem;color:var(--text-muted);">Firma: <strong>${formatCompactEUR(g.cash)}</strong> · Privat: <strong>${formatCompactEUR(g.privateLife.savings)}</strong> · Konzern-Multiplikator: <strong>${ge.mergeMultiplier.toFixed(2)}x</strong></span>
        </div>
        <button type="button" class="btn-soft" data-action="close-modal">✕</button>
      </div>

      <div class="priv-tabs" style="margin-top:10px;">
        <button type="button" class="seg-btn ${wTab === 'map' ? 'active' : ''}" data-action="world-tab" data-tab="map">🗺️ Weltkarte &amp; Immobilien (${ge.worldProps.length})</button>
        <button type="button" class="seg-btn ${wTab === 'ma' ? 'active' : ''}" data-action="world-tab" data-tab="ma">🤝 Investieren, Aufkaufen &amp; Fusion</button>
        <button type="button" class="seg-btn ${wTab === 'mega' ? 'active' : ''}" data-action="world-tab" data-tab="mega">🚀 Mega-Projekte (${ge.megaProjects.length}/${MEGA_PROJECTS.length})</button>
      </div>

      ${wTab === 'map' ? `
        <div class="world-map-box">
          <img src="./assets/world-map.svg" alt="Realistische Weltkarte" class="world-map-svg" />
          ${WORLD_COUNTRIES.map((c) => {
            const cnt = ge.worldProps.filter((p) => (p.countryId || p.regionId) === c.id).length;
            return `<button type="button" class="map-pin ${c.id === selCountry.id ? 'active' : ''}" style="left:${c.x}%;top:${c.y}%;" data-action="world-region" data-region="${c.id}" title="${esc(c.name)} (${c.cities.length} Städte)">${c.emoji}${cnt ? ` <b>${cnt}</b>` : ''}</button>`;
          }).join('')}
        </div>

        <div style="display:flex;gap:5px;flex-wrap:wrap;margin:10px 0 6px;">
          ${WORLD_COUNTRIES.map((c) => `<button type="button" class="btn-soft" style="padding:4px 9px;font-size:0.76rem;${c.id === selCountry.id ? 'background:#4f46e5;color:#fff;border-color:#4f46e5;' : ''}" data-action="world-region" data-region="${c.id}">${c.emoji} ${esc(c.name)}</button>`).join('')}
        </div>

        <div style="padding:10px 12px;border-radius:12px;background:var(--surface-soft);border:1px solid var(--border-light);margin-bottom:10px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
            <div>
              <strong style="font-size:0.95rem;">${selCountry.emoji} ${esc(selCountry.name)}</strong>
              <span style="font-size:0.78rem;color:var(--text-muted);margin-left:6px;">${esc(selCountry.taxHint)}</span>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
            ${selCountry.cities.map((ct) => `<button type="button" class="btn-soft" style="padding:5px 11px;font-size:0.8rem;${ct.id === selCity.id ? 'background:#059669;color:#fff;border-color:#059669;' : ''}" data-action="world-city" data-city="${ct.id}">📍 ${esc(ct.name)}</button>`).join('')}
          </div>
          <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:8px;">
            <strong>📍 ${esc(selCity.name)}:</strong> ${esc(selCity.hint)} · Preis-Niveau <strong>${selCity.priceMult}x</strong> · Miet-Niveau <strong>${selCity.rentMult}x</strong>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(265px,1fr));gap:8px;">
            ${WORLD_PROP_TYPES.map((t) => {
              const pr = Math.round(t.basePrice * selCity.priceMult);
              const rt = Math.round(t.baseRent * selCity.rentMult);
              const yieldPct = pr > 0 && rt > 0 ? ((rt * 12 / pr) * 100).toFixed(1) : '0.0';
              const statusColor = t.initialStatus === 'rented' ? '#047857' : t.initialStatus === 'vacant' ? '#b45309' : '#0369a1';
              const statusBg = t.initialStatus === 'rented' ? '#ecfdf5' : t.initialStatus === 'vacant' ? '#fffbeb' : '#eff6ff';
              return `<div class="world-prop-card">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <strong>${t.emoji} ${esc(t.name)}</strong>
                  <strong style="color:#4f46e5;">${formatCompactEUR(pr)}</strong>
                </div>
                <div style="margin:5px 0;padding:3px 8px;border-radius:8px;font-size:0.72rem;font-weight:700;background:${statusBg};color:${statusColor};">${esc(t.statusLabel)}</div>
                <div style="font-size:0.75rem;margin-bottom:4px;">
                  ${rt > 0 ? `💶 Miete: <strong>+${formatCompactEUR(rt)}/M.</strong> · 📊 Rendite: <strong>${yieldPct} % p.a.</strong>` : '🏗️ Nach Neubau: bis +15 % höhere Miete als Bestand!'}
                </div>
                <div style="font-size:0.72rem;color:#475569;margin-bottom:6px;"><strong>Mehrwert:</strong> ${esc(t.benefit)}</div>
                <div style="display:flex;flex-wrap:wrap;gap:3px;margin-bottom:8px;">
                  ${(t.options || []).map((opt) => `<span style="font-size:0.67rem;padding:2px 6px;border-radius:999px;background:#f1f5f9;color:#334155;border:1px solid #cbd5e1;">${esc(opt)}</span>`).join('')}
                </div>
                <div style="display:flex;gap:5px;margin-top:auto;">
                  <button type="button" class="btn-soft" style="flex:1;padding:5px 6px;font-size:0.74rem;" data-action="world-buy" data-region="${selCountry.id}" data-city="${selCity.id}" data-type="${t.id}" data-owner="company">🏢 Firma kaufen</button>
                  <button type="button" class="btn-soft" style="flex:1;padding:5px 6px;font-size:0.74rem;" data-action="world-buy" data-region="${selCountry.id}" data-city="${selCity.id}" data-type="${t.id}" data-owner="private">🏡 Privat kaufen</button>
                </div>
              </div>`;
            }).join('')}
          </div>
        </div>

        <h3 style="margin:12px 0 6px;font-size:0.95rem;">🏗️ Dein globales Immobilien-Portfolio (${ge.worldProps.length})</h3>
        ${ge.worldProps.length === 0
          ? `<p style="font-size:0.82rem;color:var(--text-muted);">Wähle oben ein Land und eine Stadt, um dein erstes Grundstück oder Gebäude zu kaufen!</p>`
          : `<div style="display:flex;flex-direction:column;gap:8px;">${ge.worldProps.map((p) => `<div style="padding:10px 12px;border-radius:12px;background:var(--surface-soft);border:1px solid var(--border-light);">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
                <strong>${p.regionEmoji} ${p.emoji} ${esc(p.name)} <span class="focus-badge">${p.owner === 'private' ? '🏡 Privat' : '🏢 Firma'}</span> <span class="focus-badge" style="background:${p.typeId === 'plot' ? '#eff6ff' : p.rented ? '#ecfdf5' : '#fffbeb'};color:${p.typeId === 'plot' ? '#0369a1' : p.rented ? '#047857' : '#b45309'};">${p.typeId === 'plot' ? '🌿 Unbebaut' : p.rented ? '🔑 Vermietet' : '🚪 Leerstand'}</span> ${p.renovated ? '<span class="focus-badge">A+</span>' : ''}</strong>
                <span style="font-size:0.8rem;">Wert: <strong>${formatCompactEUR(p.value)}</strong> · Miete: <strong>${p.rented ? `+${formatCompactEUR(p.monthlyRent)}/M.` : '0 €/M.'}</strong></span>
              </div>
              <div style="display:flex;gap:5px;flex-wrap:wrap;">
                ${p.typeId === 'plot'
                  ? `<button type="button" class="btn-soft" data-action="world-manage" data-uid="${p.uid}" data-op="rebuild" data-build="mfh">🏗️ Neubau MFH</button>
                     <button type="button" class="btn-soft" data-action="world-manage" data-uid="${p.uid}" data-op="rebuild" data-build="office">🏙️ Neubau Wolkenkratzer</button>
                     <button type="button" class="btn-soft" data-action="world-manage" data-uid="${p.uid}" data-op="rebuild" data-build="datacenter">⚡ Neubau Rechenzentrum</button>`
                  : `<button type="button" class="btn-soft" data-action="world-manage" data-uid="${p.uid}" data-op="toggle-rent">${p.rented ? '🚪 Leerstand setzen' : '🔑 Jetzt vermieten'}</button>
                     <button type="button" class="btn-soft" data-action="world-manage" data-uid="${p.uid}" data-op="renovate" ${p.renovated ? 'disabled' : ''}>🔧 Sanieren</button>
                     <button type="button" class="btn-soft" style="border-color:#dc2626;color:#b91c1c;" data-action="world-manage" data-uid="${p.uid}" data-op="demolish">💥 Abreißen</button>`}
                <button type="button" class="btn-soft" data-action="world-manage" data-uid="${p.uid}" data-op="transfer">${p.owner === 'private' ? '🏢 In Firma übertragen' : '🏡 Ins Private übertragen'}</button>
                <button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="world-manage" data-uid="${p.uid}" data-op="sell">💶 Verkaufen (${formatCompactEUR(Math.round(p.value * 0.96))})</button>
              </div>
            </div>`).join('')}</div>`}
      ` : wTab === 'ma' ? `
        <p style="font-size:0.82rem;color:var(--text-muted);margin:6px 0 10px;">Investiere in andere Unternehmen für laufende Dividenden, kaufe sie zu 100 % auf oder <strong>fusioniere</strong> sie für einen dauerhaften Konzern-Multiplikator!</p>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${TARGET_COMPANIES.map((tc) => {
            const rec = ge.investments[tc.id] || { stakePct: 0, merged: false };
            return `<div style="padding:11px 13px;border-radius:12px;background:${rec.merged ? '#ecfdf5' : 'var(--surface-soft)'};border:1.5px solid ${rec.merged ? '#10b981' : 'var(--border-light)'};">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
                <strong>${tc.emoji} ${esc(tc.name)} <span style="font-size:0.75rem;color:var(--text-muted);">(${esc(tc.sector)})</span></strong>
                <span style="font-size:0.8rem;">Wert: <strong>${formatCompactEUR(tc.baseVal)}</strong> · Gewinn: <strong>+${formatCompactEUR(tc.baseProfit)}/M.</strong> · Dein Anteil: <strong>${rec.stakePct}%</strong></span>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                ${rec.merged
                  ? '<span class="perk-owned-badge">⚡ Erfolgreich mit deinem Konzern fusioniert (+0,45x Multiplikator)</span>'
                  : `${rec.stakePct < 100 ? `<button type="button" class="btn-soft" data-action="ma-invest" data-id="${tc.id}" data-pct="10">📈 +10 % (${formatCompactEUR(Math.round(tc.baseVal * 0.1))})</button>
                     <button type="button" class="btn-soft" data-action="ma-invest" data-id="${tc.id}" data-pct="25">📈 +25 % (${formatCompactEUR(Math.round(tc.baseVal * 0.25))})</button>
                     <button type="button" class="btn-soft" style="border-color:#4f46e5;color:#3730a3;" data-action="ma-invest" data-id="${tc.id}" data-pct="100">🏛️ Komplett aufkaufen (${formatCompactEUR(Math.round(tc.baseVal * ((100 - rec.stakePct) / 100)))})</button>` : `<button type="button" class="btn-primary" data-action="ma-merge" data-id="${tc.id}">⚡ Jetzt mit Konzern fusionieren (+0,45x Multiplikator!)</button>`}`}
              </div>
            </div>`;
          }).join('')}
        </div>
      ` : `
        <p style="font-size:0.82rem;color:var(--text-muted);margin:6px 0 10px;">Visionäre Zukunfts-Projekte katapultieren deinen Konzern von Millionen über Milliarden und Billionen bis in die <strong>Billiarde</strong>!</p>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${MEGA_PROJECTS.map((mp) => {
            const done = ge.megaProjects.includes(mp.id);
            return `<div style="padding:11px 13px;border-radius:12px;background:${done ? '#ecfdf5' : 'var(--surface-soft)'};border:1.5px solid ${done ? '#10b981' : '#a5b4fc'};display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <div>
                <strong>${mp.emoji} ${esc(mp.name)}</strong>
                <div style="font-size:0.78rem;color:var(--text-muted);">${esc(mp.desc)}</div>
                <div style="font-size:0.78rem;margin-top:3px;">Ertrag: <strong style="color:#059669;">+${formatCompactEUR(mp.monthlyIncome)}/M.</strong> · Multiplikator: <strong>+${mp.multAdd}x</strong></div>
              </div>
              ${done ? '<span class="perk-owned-badge">✅ Aktiv im Betrieb</span>' : `<button type="button" class="btn-primary" data-action="mega-fund" data-id="${mp.id}">🚀 Bauen (${formatCompactEUR(mp.cost)})</button>`}
            </div>`;
          }).join('')}
        </div>
      `}
    </div></div>`;
  }
  if (ui.modal === 'changelog') {
    return `<div class="overlay-backdrop" role="dialog" aria-modal="true"><div class="modal-box" style="max-width:660px;max-height:86vh;overflow-y:auto;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <h2 style="margin:0;">✨ Was ist neu in GründerWerk?</h2>
        <button type="button" class="btn-soft" data-action="close-modal">✕</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:12px;margin-top:14px;">
        ${RELEASE_NOTES.map((rn, idx) => `<div style="padding:12px 14px;border-radius:14px;background:${idx === 0 ? 'linear-gradient(135deg,#eef2ff,#ecfdf5)' : 'var(--surface-soft)'};border:1.5px solid ${idx === 0 ? '#6366f1' : 'var(--border-light)'};">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong style="font-size:0.95rem;color:#312e81;">v${esc(rn.version)} — ${esc(rn.title)}</strong>
            ${idx === 0 ? '<span class="focus-badge">AKTUELL</span>' : ''}
          </div>
          <ul style="margin:0;padding-left:18px;font-size:0.84rem;display:flex;flex-direction:column;gap:4px;">
            ${rn.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}
          </ul>
        </div>`).join('')}
      </div>
      <div style="margin-top:14px;text-align:right;">
        <button type="button" class="btn-primary" data-action="close-modal">🚀 Los geht’s!</button>
      </div>
    </div></div>`;
  }
  if (ui.modal === 'multiplayer') {
    const mp = ui.mp;
    if (!mp.user) {
      const isReg = mp.authMode === 'register';
      return `<div class="overlay-backdrop" role="dialog" aria-modal="true"><div class="modal-box" style="max-width:520px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h2 style="margin:0;">🌐 Multiplayer-Konto</h2>
          <button type="button" class="btn-soft" data-action="close-modal">✕</button>
        </div>
        <div style="font-size:0.78rem;padding:7px 10px;border-radius:10px;background:var(--surface-soft);margin:8px 0 10px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <span>${mp.mode === 'online' ? '🟢 <strong>Online-Server verbunden</strong>' : '🟡 <strong>Lokaler Mehrspieler-Modus</strong> (funktioniert sofort ohne Server!)'}</span>
          <span style="display:flex;gap:4px;align-items:center;"><input id="mp-server-url" value="${esc(mp.serverUrl || '')}" placeholder="Optional: http://IP:4173" style="padding:3px 7px;border-radius:8px;border:1px solid var(--border-light);font-size:0.74rem;width:155px;" /><button type="button" class="btn-soft" style="padding:3px 7px;font-size:0.72rem;" data-action="mp-save-server">Verbinden</button></span>
        </div>
        <p style="font-size:0.82rem;color:var(--text-muted);margin:0 0 10px;">Mit einem Nutzerkonto kannst du gemeinsame Koop-Unternehmen gründen, im GründerPhone chatten und deinen Namen in der Bestenliste sichern.</p>
        <div style="display:flex;gap:6px;margin-bottom:12px;">
          <button type="button" class="btn-soft" style="${!isReg ? 'background:#4f46e5;color:#fff;' : ''}" data-action="mp-switch-auth" data-mode="login">🔑 Einloggen</button>
          <button type="button" class="btn-soft" style="${isReg ? 'background:#4f46e5;color:#fff;' : ''}" data-action="mp-switch-auth" data-mode="register">✨ Neu registrieren</button>
        </div>
        ${mp.error ? `<div style="padding:8px 10px;border-radius:10px;background:#fef2f2;color:#b91c1c;font-size:0.82rem;margin-bottom:10px;">⚠️ ${esc(mp.error)}</div>` : ''}
        <div style="display:flex;flex-direction:column;gap:8px;">
          <input id="mp-auth-user" class="clean-input" placeholder="Benutzername (mind. 3 Zeichen)" maxlength="22" />
          <input id="mp-auth-pw" class="clean-input" type="password" placeholder="Passwort (mind. 4 Zeichen)" maxlength="40" />
          ${isReg ? `<input id="mp-auth-avatar" class="clean-input" value="🚀" placeholder="Avatar-Emoji (z. B. 🚀, 🦁, 🦊)" maxlength="4" />` : ''}
          <button type="button" class="btn-primary" data-action="mp-submit-auth">${isReg ? '✨ Konto erstellen & starten' : '🔑 Einloggen'}</button>
        </div>
      </div></div>`;
    }
    return `<div class="overlay-backdrop" role="dialog" aria-modal="true"><div class="modal-box" style="max-width:740px;max-height:88vh;overflow-y:auto;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <h2 style="margin:0;">🌐 Multiplayer &amp; Gemeinsame Unternehmen</h2>
        <div style="display:flex;gap:6px;align-items:center;">
          <span class="eng-chip eng-goal">${esc(mp.user.avatar)} ${esc(mp.user.displayName)}</span>
          <button type="button" class="btn-soft" data-action="mp-logout">Abmelden</button>
          <button type="button" class="btn-soft" data-action="close-modal">✕</button>
        </div>
      </div>
      ${mp.error ? `<div style="padding:8px 10px;border-radius:10px;background:#fef2f2;color:#b91c1c;font-size:0.82rem;margin-top:8px;">⚠️ ${esc(mp.error)}</div>` : ''}
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;margin-top:12px;">
        <div style="padding:12px;border-radius:14px;background:var(--surface-soft);border:1px solid var(--border-light);">
          <strong style="display:block;margin-bottom:6px;">🤝 Gemeinsames Unternehmen gründen</strong>
          <input id="mp-coop-name" class="clean-input" placeholder="Firmenname (z. B. Allianz Tech)" maxlength="36" style="margin-bottom:6px;" />
          <select id="mp-coop-idea" class="clean-input" style="margin-bottom:8px;">
            ${STARTUP_IDEAS.map((id) => `<option value="${id.id}">${id.emoji} ${esc(id.name)}</option>`).join('')}
          </select>
          <button type="button" class="btn-primary" style="width:100%;" data-action="mp-create-coop">🚀 Koop-Firma gründen (+10k €)</button>
        </div>
        <div style="padding:12px;border-radius:14px;background:var(--surface-soft);border:1px solid var(--border-light);">
          <strong style="display:block;margin-bottom:6px;">🔑 Bestehender Firma beitreten</strong>
          <p style="font-size:0.78rem;color:var(--text-muted);margin:0 0 8px;">Gib den Beitritts-Code deiner Mitgründer ein (z. B. COOP-4821):</p>
          <input id="mp-coop-code" class="clean-input" placeholder="COOP-1234" maxlength="16" style="margin-bottom:8px;text-transform:uppercase;" />
          <button type="button" class="btn-soft" style="width:100%;border-color:#4f46e5;color:#3730a3;" data-action="mp-join-coop">🤝 Als Co-Founder beitreten</button>
        </div>
      </div>

      <h3 style="margin:14px 0 6px;font-size:0.95rem;">🏢 Deine gemeinsamen Unternehmen (${mp.coops.length})</h3>
      ${mp.coops.length === 0
        ? `<p style="font-size:0.83rem;color:var(--text-muted);">Noch keine Koop-Firma — gründe oben eine oder tritt per Code bei!</p>`
        : `<div style="display:flex;flex-direction:column;gap:10px;">${mp.coops.map((c) => `<div style="padding:12px;border-radius:14px;background:var(--surface-soft);border:1.5px solid #a5b4fc;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
              <strong>🏢 ${esc(c.name)} <span class="focus-badge">CODE: ${esc(c.joinCode)}</span></strong>
              <span style="font-size:0.82rem;font-weight:700;">💶 Kasse ${formatEUR(c.cash)} · 📈 Wert ${formatEUR(c.valuation)} · 🤝 ${c.customers} Kunden</span>
            </div>
            <div style="font-size:0.78rem;color:var(--text-muted);margin:5px 0 8px;">Mitgründer (${c.members.length}): ${c.members.map((m) => `${esc(m.avatar)} ${esc(m.displayName)}`).join(', ')}</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
              <button type="button" class="btn-soft" data-action="mp-coop-act" data-coop="${c.id}" data-act="deposit">💶 +5.000 € einzahlen</button>
              <button type="button" class="btn-soft" data-action="mp-coop-act" data-coop="${c.id}" data-act="campaign">📣 Koop-Kampagne (-8k €)</button>
              <button type="button" class="btn-soft" data-action="mp-coop-act" data-coop="${c.id}" data-act="upgrade">🚀 Ausbau Stufe ${c.level + 1} (-15k €)</button>
              <button type="button" class="btn-soft" style="border-color:#4f46e5;color:#3730a3;" data-action="mp-open-coop-chat" data-coop="${c.id}">💬 Firmen-Chat im Handy</button>
            </div>
            <div style="font-size:0.74rem;color:var(--text-muted);">${(c.log || []).slice(0, 3).map((l) => `<div>• ${esc(l.text)}</div>`).join('')}</div>
          </div>`).join('')}</div>`}
    </div></div>`;
  }
  if (ui.modal === 'dynasty') {
    const dyn = ui.dynasty;
    const st = getAlbumStats(dyn);
    const unlocked = new Set(dyn.unlockedUpgrades || []);
    const gotTrophies = new Set(dyn.album?.trophies || []);
    const gotPerks = new Set(dyn.album?.perks || []);
    const gotIdeas = new Set(dyn.album?.ideas || []);
    return `<div class="overlay-backdrop" role="dialog" aria-modal="true"><div class="modal-box" style="max-width:780px;max-height:88vh;overflow-y:auto;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <h2 style="margin:0;">🏛️ Dynastie, Hall of Fame &amp; Sammelalbum</h2>
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="eng-chip eng-streak">✨ ${dyn.legacyPoints || 0} Vermächtnispunkte</span>
          <button type="button" class="btn-soft" data-action="close-modal">✕</button>
        </div>
      </div>

      <h3 style="margin:14px 0 6px;font-size:0.95rem;">✨ Vermächtnis-Shop (dauerhafte Boni für jedes neue Spiel)</h3>
      <div class="perk-grid">
        ${LEGACY_UPGRADES.map((u) => {
          const has = unlocked.has(u.id);
          const canBuy = !has && (dyn.legacyPoints || 0) >= u.cost;
          return `<div class="perk-card ${has ? 'owned' : ''}">
            <div class="perk-top"><strong>${u.icon} ${esc(u.name)}</strong></div>
            <div style="font-size:0.78rem;color:var(--text-body);margin:4px 0 8px;">${esc(u.desc)}</div>
            ${has ? `<span class="perk-owned-badge">✅ Dauerhaft aktiv</span>` : `<button type="button" class="btn-soft perk-buy-btn" data-action="buy-legacy" data-upgrade="${u.id}" ${canBuy ? '' : 'disabled'}>✨ ${u.cost} Punkte</button>`}
          </div>`;
        }).join('')}
      </div>

      <h3 style="margin:16px 0 6px;font-size:0.95rem;">📖 Sammelalbum (${st.done}/${st.total} · ${st.pct} %)</h3>
      <div class="album-bar"><div class="album-bar-fill" style="width:${st.pct}%;"></div></div>
      <div class="album-section-title">🏆 Trophäen (${gotTrophies.size}/${ALBUM_TROPHIES.length})</div>
      <div class="album-grid">
        ${ALBUM_TROPHIES.map((t) => {
          const has = gotTrophies.has(t.id);
          return `<div class="album-slot ${has ? 'got' : 'locked'}" title="${esc(t.hint)}"><span>${has ? t.icon : '🔒'}</span><div><strong>${has ? esc(t.name) : '???'}</strong><small>${esc(t.hint)}</small></div></div>`;
        }).join('')}
      </div>
      <div class="album-section-title">🃏 Entdeckte Perks (${gotPerks.size}/${PERK_CATALOG.length})</div>
      <div class="album-pills">
        ${PERK_CATALOG.map((pk) => `<span class="album-pill ${gotPerks.has(pk.id) ? 'got' : 'locked'}">${gotPerks.has(pk.id) ? `${pk.icon} ${esc(pk.name)}` : '🔒 ???'}</span>`).join('')}
      </div>
      <div class="album-section-title">🏢 Gespielte Branchen (${gotIdeas.size}/${STARTUP_IDEAS.length})</div>
      <div class="album-pills">
        ${STARTUP_IDEAS.map((id) => `<span class="album-pill ${gotIdeas.has(id.id) ? 'got' : 'locked'}">${gotIdeas.has(id.id) ? `${id.emoji} ${esc(id.name)}` : '🔒 ???'}</span>`).join('')}
      </div>

      <h3 style="margin:16px 0 6px;font-size:0.95rem;">🌳 Familien-Stammbaum über Jahrhunderte (${(dyn.familyTree || []).length} Generationen)</h3>
      ${(dyn.familyTree || []).length === 0
        ? `<p style="font-size:0.82rem;color:var(--text-muted);">Starte im Ultimativen Lebensweg und gib dein Erbe an Generation 2, 3, 4… weiter — hier wächst deine Jahrhundert-Chronik von 2026 bis 2200+!</p>`
        : `<div class="family-tree-list">${dyn.familyTree.map((ft) => `<div class="family-tree-item"><strong>Gen. ${ft.generation} · ${esc(ft.founderName)}</strong> <span class="ft-years">${ft.eraIcon} ${esc(ft.years)}</span><div style="font-size:0.78rem;color:var(--text-muted);">${esc(ft.companyName)} · ${esc(ft.eraName)} · Vermögen: <strong>${formatEUR(ft.wealth)}</strong></div></div>`).join('')}</div>`}

      <h3 style="margin:16px 0 6px;font-size:0.95rem;">🏅 Hall of Fame (${dyn.hallOfFame.length} abgeschlossene Leben)</h3>
      ${dyn.hallOfFame.length === 0
        ? `<p style="font-size:0.84rem;color:var(--text-muted);">Schließe dein erstes Leben ab (Exit, Rente oder Neubeginn), um dich hier zu verewigen und Vermächtnispunkte zu sammeln!</p>`
        : `<div style="display:flex;flex-direction:column;gap:6px;">${dyn.hallOfFame.slice(0, 8).map((r, i) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;border-radius:10px;background:var(--surface-soft);font-size:0.83rem;"><div><strong>#${i + 1} ${esc(r.founderName)} · ${esc(r.companyName)}</strong> <span style="color:var(--text-muted);">(${esc(r.rankTitle)} · ${r.months} Mon. · ${esc(r.phase)})</span></div><strong>${formatEUR(r.wealth)}</strong></div>`).join('')}</div>`}
      <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap;">${g ? `<button type="button" class="btn-soft" data-action="download-career-card">📸 Aktuelle Lebenslauf-Karte (PNG)</button><button type="button" class="btn-soft" data-action="copy-career-text">📋 Aktuelle Bilanz kopieren</button>` : ''}<button type="button" class="btn-soft" data-action="export-backup">💾 Backup exportieren</button><button type="button" class="btn-soft" data-action="import-backup">📥 Backup importieren</button></div>
    </div></div>`;
  }
  if (ui.modal === 'strategy' && g && g.engagement) {
    const e = g.engagement;
    const phaseIdx = e.phaseIdx || 0;
    const advice = getMentorAdvice(g);
    const activeSyns = getActiveSynergies(g);
    const activeSynIds = new Set(activeSyns.map((x) => x.id));
    const tagCounts = getActiveTagCounts(g);
    const owned = new Set(e.perks || []);
    return `<div class="overlay-backdrop" role="dialog" aria-modal="true"><div class="modal-box" style="max-width:740px;max-height:86vh;overflow-y:auto;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <h2 style="margin:0;">🃏 Strategie, Mentor &amp; Synergien</h2>
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="eng-chip eng-streak">🏆 ${e.fame || 0} Ruhm</span>
          <button type="button" class="btn-soft" data-action="close-modal">✕</button>
        </div>
      </div>

      <div class="strat-phases">${COMPANY_PHASES.map((ph, i) => `<div class="strat-phase ${i === phaseIdx ? 'active' : i < phaseIdx ? 'done' : ''}"><span>${ph.icon} ${esc(ph.name)}</span></div>`).join('')}</div>

      ${(() => {
        const ct = getCharacterTicker(g);
        return ct.length ? `<div class="strat-status-row">${ct.map((t) => `<span class="eng-chip eng-${t.tone}">${t.icon} ${esc(t.text)}</span>`).join('')}</div>` : '';
      })()}
      <div class="mentor-card mentor-${advice.tone}">
        <div class="mentor-head"><strong>🧓 ${esc(e.mentor?.name || 'Katja Bergmann')}</strong> <span>${esc(e.mentor?.role || 'Mentor')} · Vertrauen ${e.mentor?.trust ?? 50}%</span></div>
        <p style="margin:4px 0 0;font-size:0.86rem;">„${esc(advice.text)}“</p>
      </div>

      ${(() => {
        const mp45 = ensureMasterplan(g);
        const rating = computeCreditRating(g);
        const subOpts = STARTUP_IDEAS.filter((id) => id.id !== g.ideaId && !(mp45.subsidiaries || []).some((x) => x.ideaId === id.id));
        return `<div class="mp45-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
            <span class="eng-chip" style="border-color:${rating.color};color:${rating.color};">💳 Bonität: ${esc(rating.label)}</span>
            <span style="font-size:0.76rem;color:var(--text-muted);font-style:italic;">${esc(mp45.lastQuote || '„Jede Legende beginnt mit einem mutigen Schritt.“')}</span>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <button type="button" class="btn-soft" data-action="mp45-act" data-act="weekly">🏅 Wochen-Mission (${mp45.weeklyTier}/3)</button>
            <button type="button" class="btn-soft" data-action="mp45-act" data-act="risk-deal" ${mp45.riskDealMonth === g.month ? 'disabled' : ''}>🎲 Monats-Risiko-Deal</button>
            <button type="button" class="btn-soft" style="${mp45.insurance ? 'border-color:#059669;color:#047857;' : ''}" data-action="mp45-act" data-act="insurance">🛡️ Schutzbrief ${mp45.insurance ? '(Aktiv)' : '(-450 €/M.)'}</button>
            <button type="button" class="btn-soft" data-action="mp45-act" data-act="esop" ${mp45.esopActive ? 'disabled' : ''}>🤝 ${mp45.esopActive ? 'ESOP aktiv ✅' : 'Mitarbeiter-ESOP'}</button>
            <button type="button" class="btn-soft" style="${mp45.autopilot ? 'border-color:#4f46e5;color:#3730a3;' : ''}" data-action="mp45-act" data-act="autopilot">🤖 Auto-Pilot ${mp45.autopilot ? '(An)' : '(Aus)'}</button>
            ${g.rival?.active ? `<button type="button" class="btn-soft" style="border-color:#d97706;color:#92400e;" data-action="mp45-act" data-act="takeover">🏛️ M&amp;A: ${esc(g.rival.name)} übernehmen</button>` : ''}
            <button type="button" class="btn-soft" data-action="copy-seed">🎲 Seed kopieren</button>
          </div>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;font-size:0.78rem;">
            <strong>🏢 Multi-Branchen-Holding (${(mp45.subsidiaries || []).length}/3):</strong>
            ${(mp45.subsidiaries || []).map((sb) => `<span class="eng-chip eng-calm">${sb.emoji} ${esc(sb.name)} (+6k €/M.)</span>`).join('')}
            ${(mp45.subsidiaries || []).length < 3 && subOpts.length ? `<select id="mp45-sub-idea" style="padding:4px 7px;border-radius:8px;border:1px solid var(--border-light);font-size:0.76rem;">${subOpts.map((o) => `<option value="${o.id}">${o.emoji} ${esc(o.name)}</option>`).join('')}</select><button type="button" class="btn-soft" data-action="mp45-act" data-act="subsidiary">+ Tochterfirma (-85k €)</button>` : ''}
          </div>
        </div>`;
      })()}

      <h3 style="margin:14px 0 6px;font-size:0.95rem;">⚡ Synergien (${activeSyns.length}/${SYNERGIES.length} aktiv)</h3>
      <div class="syn-grid">
        ${SYNERGIES.map((syn) => {
          const on = activeSynIds.has(syn.id);
          return `<div class="syn-card ${on ? 'active' : ''}">
            <div><strong>${syn.icon} ${esc(syn.name)}</strong> <span class="syn-req">${esc(syn.reqText)}</span></div>
            <div style="font-size:0.78rem;color:var(--text-muted);">${esc(syn.effectText)}</div>
          </div>`;
        }).join('')}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 6px;align-items:center;">
        <strong style="font-size:0.95rem;">🃏 Perk-Deck</strong>
        ${Object.entries(PERK_TAGS).map(([k, t]) => `<span class="perk-tag">${t.icon} ${t.label}: ${tagCounts[k] || 0}</span>`).join('')}
      </div>
      <div class="perk-grid">
        ${PERK_CATALOG.map((pk) => {
          const has = owned.has(pk.id);
          const canBuy = !has && (e.fame || 0) >= pk.cost;
          return `<div class="perk-card ${has ? 'owned' : ''}">
            <div class="perk-top"><strong>${pk.icon} ${esc(pk.name)}</strong><span>${pk.tags.map((t) => PERK_TAGS[t]?.icon || '').join(' ')}</span></div>
            <div style="font-size:0.78rem;color:var(--text-body);margin:4px 0 8px;">${esc(pk.effectText)}</div>
            ${has ? `<span class="perk-owned-badge">✅ Aktiv</span>` : `<button type="button" class="btn-soft perk-buy-btn" data-action="buy-perk" data-perk="${pk.id}" ${canBuy ? '' : 'disabled'}>🏆 ${pk.cost} Ruhm</button>`}
          </div>`;
        }).join('')}
      </div>
    </div></div>`;
  }
  if (ui.modal === 'milestones' && g) {
    return `<div class="overlay-backdrop" role="dialog" aria-modal="true"><div class="modal-box" style="max-width:640px;"><div style="display:flex;justify-content:space-between;align-items:center;"><h2 style="margin:0;">🎯 Deine Aufbau-Etappen</h2><button type="button" class="btn-soft" data-action="close-modal">✕</button></div><div style="display:flex;flex-direction:column;gap:8px;margin-top:12px;">${MILESTONES.map((ms) => { const done = g.completedMilestones.includes(ms.id); return `<div style="padding:9px 13px;border-radius:12px;background:${done ? '#ecfdf5' : 'var(--surface-soft)'};"><strong>${done ? '✅' : '🎯'} ${esc(ms.title)}</strong><div style="font-size:0.74rem;color:var(--text-muted);">Prämie: ${esc(ms.rewardText)}</div></div>`; }).join('')}</div></div></div>`;
  }
  if (ui.modal === 'tutorial' && g) {
    const v22 = ensureV22State(g);
    const stepIdx = Math.max(0, Math.min(TUTORIAL_STEPS.length - 1, v22.tutorial.step || 0));
    const step = TUTORIAL_STEPS[stepIdx];
    const isLast = stepIdx === TUTORIAL_STEPS.length - 1;
    return `<div class="overlay-backdrop" role="dialog" aria-modal="true"><div class="modal-box" style="max-width:560px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <span class="rank-badge">🎓 Optionales Kurz-Tutorial</span>
        <button type="button" class="btn-soft" data-action="tutorial-finish">Überspringen ✕</button>
      </div>
      <div style="text-align:center;margin:16px 0 12px;">
        <div style="font-size:2.6rem;margin-bottom:6px;">${step.icon}</div>
        <h2 style="margin:0 0 8px;">${esc(step.title)}</h2>
        <p style="font-size:0.94rem;line-height:1.55;color:var(--text-body);margin:0;">${esc(step.text)}</p>
      </div>
      <div style="display:flex;gap:5px;justify-content:center;margin:12px 0 16px;">
        ${TUTORIAL_STEPS.map((_, idx) => `<span style="width:28px;height:6px;border-radius:99px;background:${idx <= stepIdx ? '#4f46e5' : 'var(--border-light)'};"></span>`).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;gap:8px;">
        <button type="button" class="btn-soft" data-action="tutorial-prev" ${stepIdx === 0 ? 'disabled' : ''}>← Zurück</button>
        ${isLast
          ? `<button type="button" class="btn-primary" style="background:#16a34a;" data-action="tutorial-finish">🚀 Alles klar, los geht's!</button>`
          : `<button type="button" class="btn-primary" data-action="tutorial-next">Weiter →</button>`}
      </div>
    </div></div>`;
  }
  if (ui.modal === 'glossary' && g) {
    const v22 = ensureV22State(g);
    const beginner = isBeginnerMode(g);
    const plain = isPlainMode(g);
    return `<div class="overlay-backdrop" role="dialog" aria-modal="true"><div class="modal-box" style="max-width:720px;max-height:88vh;overflow-y:auto;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <div>
          <span class="rank-badge">📖 Ohne Finanzchinesisch</span>
          <h2 style="margin:4px 0 0;">Klartext-Hilfe, Fokus-Modus &amp; Nora-Autopilot</h2>
        </div>
        <button type="button" class="btn-soft" data-action="close-modal">✕</button>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin:12px 0 14px;">
        <div style="padding:10px 12px;border-radius:12px;background:var(--surface-soft);border:1px solid var(--border-light);">
          <div style="font-weight:800;font-size:0.82rem;">${beginner ? '🌱 Einsteiger-Modus' : '⚡ Profi-Modus'}</div>
          <div style="font-size:0.75rem;color:var(--text-muted);margin:3px 0 8px;">${beginner ? 'Aufgeräumte Oberfläche gegen Reizüberflutung.' : 'Alle Experten-Menüs (Börse, Weltkarte, Steuern) aktiv.'}</div>
          <button type="button" class="btn-soft" style="font-size:0.76rem;width:100%;" data-action="toggle-ui-mode">${beginner ? 'Auf ⚡ Profi umschalten' : 'Auf 🌱 Einsteiger umschalten'}</button>
        </div>
        <div style="padding:10px 12px;border-radius:12px;background:var(--surface-soft);border:1px solid var(--border-light);">
          <div style="font-weight:800;font-size:0.82rem;">📖 Klartext-Sprache: ${plain ? 'AN' : 'AUS'}</div>
          <div style="font-size:0.75rem;color:var(--text-muted);margin:3px 0 8px;">Ersetzt BWL-Begriffe (z. B. Cashflow → Monats-Plus).</div>
          <button type="button" class="btn-soft" style="font-size:0.76rem;width:100%;" data-action="toggle-plain-mode">${plain ? 'BWL-Fachbegriffe zeigen' : 'Klartext einschalten'}</button>
        </div>
        <div style="padding:10px 12px;border-radius:12px;background:var(--surface-soft);border:1px solid var(--border-light);">
          <div style="font-weight:800;font-size:0.82rem;">🤖 Nora-Steuer-Autopilot: ${v22.noraTaxAutopilot ? 'AN' : 'AUS'}</div>
          <div style="font-size:0.75rem;color:var(--text-muted);margin:3px 0 8px;">Nora erledigt Steuer-Kleinigkeiten automatisch (+3% Spar-Bonus).</div>
          <button type="button" class="btn-soft" style="font-size:0.76rem;width:100%;" data-action="toggle-nora-autopilot">${v22.noraTaxAutopilot ? 'Autopilot ausschalten' : 'Autopilot einschalten'}</button>
        </div>
      </div>

      <h3 style="margin:6px 0 8px;font-size:0.9rem;">📚 12 Begriffe in einem Satz erklärt</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:8px;">
        ${FINANCE_GLOSSARY.map((item) => `<div style="padding:9px 11px;border-radius:10px;background:var(--surface-soft);border:1px solid var(--border-light);">
          <div style="font-size:0.82rem;font-weight:800;">${esc(item.term)} <span style="color:#4f46e5;">= ${esc(item.plain)}</span></div>
          <div style="font-size:0.76rem;color:var(--text-body);margin-top:3px;line-height:1.4;">${esc(item.desc)}</div>
        </div>`).join('')}
      </div>
    </div></div>`;
  }
  if (ui.modal === 'rivals' && g) {
    const v22 = ensureV22State(g);
    const rv = v22.rivals;
    const gb = getGuildBonuses(g);
    const guildCost = 3500 + (v22.guild.level || 1) * 2000;
    return `<div class="overlay-backdrop" role="dialog" aria-modal="true"><div class="modal-box" style="max-width:780px;max-height:88vh;overflow-y:auto;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <div>
          <span class="rank-badge">⚔️ Attack &amp; Defend · Gilden</span>
          <h2 style="margin:4px 0 0;">Rivalen-Arena &amp; Wirtschafts-Allianz</h2>
        </div>
        <button type="button" class="btn-soft" data-action="close-modal">✕</button>
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 14px;">
        <span class="mini-stat">⚡ AP: <strong>${g.actionsLeft || 0}</strong></span>
        <span class="mini-stat">💶 Konto: <strong>${formatCompactEUR(g.cash)}</strong></span>
        <span class="mini-stat ${rv.defenseMonths > 0 ? 'streak' : ''}">🛡️ Schild: <strong>${rv.defenseMonths > 0 ? `+${rv.defenseShield}% (${rv.defenseMonths} Mon.)` : 'Kein Schild aktiv'}</strong></span>
        <span class="mini-stat">🏆 Bilanz: <strong>${rv.wins || 0} Siege / ${rv.losses || 0} abgewehrt</strong></span>
        <span class="mini-stat strat">${gb.def ? `${gb.def.icon} ${esc(gb.def.name)} Lv.${gb.level}` : '🏰 Noch keine Gilde'}</span>
      </div>

      <h3 style="margin:4px 0 8px;font-size:0.92rem;">⚔️ 1. Rivalen angreifen (Kunden &amp; Beute erobern)</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;margin-bottom:14px;">
        ${rv.list.map((r) => `<div style="padding:11px;border-radius:12px;background:var(--surface-soft);border:1px solid var(--border-light);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <strong>${r.icon} ${esc(r.name)}</strong>
            <span class="rank-badge" style="font-size:0.68rem;">${esc(r.tier)}</span>
          </div>
          <div style="font-size:0.75rem;color:var(--text-muted);margin:4px 0 8px;">Stärke: <strong>${r.power}/100</strong> · Marktanteil: <strong>${r.marketShare}%</strong></div>
          <div style="display:flex;flex-direction:column;gap:5px;">
            ${RIVAL_ATTACKS.map((a) => `<button type="button" class="btn-soft" style="font-size:0.74rem;text-align:left;justify-content:space-between;display:flex;" data-action="rival-attack" data-rival="${r.id}" data-attack="${a.id}" title="${esc(a.desc)}">
              <span>${a.icon} ${esc(a.name)}</span>
              <strong>${a.cost.toLocaleString('de-DE')} € · ${a.ap} AP</strong>
            </button>`).join('')}
          </div>
        </div>`).join('')}
      </div>

      <h3 style="margin:4px 0 8px;font-size:0.92rem;">🛡️ 2. Verteidigung aufbauen (schützt vor Rivalen-Gegenangriffen)</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;margin-bottom:14px;">
        ${RIVAL_DEFENSES.map((d) => `<div style="padding:10px;border-radius:12px;background:var(--surface-soft);border:1px solid var(--border-light);">
          <div style="font-weight:800;font-size:0.82rem;">${d.icon} ${esc(d.name)}</div>
          <div style="font-size:0.74rem;color:var(--text-muted);margin:3px 0 8px;">${esc(d.desc)}</div>
          <button type="button" class="btn-primary" style="width:100%;font-size:0.76rem;padding:5px 8px;" data-action="rival-defend" data-defense="${d.id}">Aktivieren (${d.cost.toLocaleString('de-DE')} €)</button>
        </div>`).join('')}
      </div>

      <h3 style="margin:4px 0 8px;font-size:0.92rem;">🏰 3. Wirtschafts-Allianz (Gilde mit Dauer-Boni)</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;margin-bottom:12px;">
        ${GUILD_CATALOG.map((guild) => {
          const isMine = v22.guild.id === guild.id;
          return `<div style="padding:10px;border-radius:12px;background:${isMine ? 'linear-gradient(135deg,#eef2ff,#ecfdf5)' : 'var(--surface-soft)'};border:1.5px solid ${isMine ? '#4f46e5' : 'var(--border-light)'};">
            <div style="font-weight:800;font-size:0.84rem;">${guild.icon} ${esc(guild.name)} ${isMine ? `· Lv.${gb.level}` : ''}</div>
            <div style="font-size:0.73rem;color:var(--text-muted);margin:2px 0 5px;">${esc(guild.tagline)}</div>
            <div style="font-size:0.74rem;font-weight:700;color:#4338ca;margin-bottom:8px;">${esc(guild.perkLabel)}</div>
            ${isMine
              ? `<button type="button" class="btn-primary" style="width:100%;font-size:0.75rem;padding:5px 8px;background:#16a34a;" data-action="guild-contribute">🏗️ Gilden-Projekt fördern (${guildCost.toLocaleString('de-DE')} € · XP ${v22.guild.xp || 0}/${(v22.guild.level || 1) * 100})</button>`
              : `<button type="button" class="btn-soft" style="width:100%;font-size:0.75rem;" data-action="guild-join" data-guild="${guild.id}">Beitreten (kostenlos)</button>`}
          </div>`;
        }).join('')}
      </div>

      ${rv.log.length > 0 ? `<div style="border-top:1px solid var(--border-light);padding-top:8px;">
        <div style="font-size:0.78rem;font-weight:800;margin-bottom:5px;">📜 Kampf- &amp; Abwehr-Protokoll</div>
        <div style="display:flex;flex-direction:column;gap:4px;max-height:130px;overflow-y:auto;">
          ${rv.log.slice(0, 6).map((item) => `<div style="font-size:0.74rem;padding:5px 8px;border-radius:8px;background:var(--surface-soft);"><strong>Mon. ${item.month}:</strong> ${esc(item.text)}</div>`).join('')}
        </div>
      </div>` : ''}
    </div></div>`;
  }
  if (ui.modal === 'feedback') {
    const draft = ui.feedbackDraft || { category: 'extension', rating: 5, author: '', text: '' };
    const defaultAuthor = draft.author || ui.mp.user?.displayName || g?.founderName || '';
    const savedList = loadSubmittedFeedback();
    return `<div class="overlay-backdrop" role="dialog" aria-modal="true"><div class="modal-box" style="max-width:680px;max-height:88vh;overflow-y:auto;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <div>
          <span class="rank-badge">💬 Community &amp; Mitgestalten</span>
          <h2 style="margin:4px 0 0;">Feedback, Anregungen &amp; Erweiterungs-Vorschläge</h2>
        </div>
        <button type="button" class="btn-soft" data-action="close-modal">✕</button>
      </div>
      <div style="margin:10px 0 12px;padding:10px 13px;border-radius:12px;background:linear-gradient(135deg,#eef2ff,#ecfdf5);border:1.5px solid #818cf8;font-size:0.82rem;color:var(--text-body);">
        🚀 <strong>Deine Ideen bauen GründerWerk weiter!</strong> Welche neue Branche, Spielmechanik, Erweiterung oder Verbesserung wünschst du dir als Nächstes? Wir freuen uns über jede Anregung und jeden Erweiterungs-Vorschlag!
      </div>

      <div style="font-size:0.78rem;font-weight:800;margin-bottom:6px;">1. Worum geht es?</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
        ${FEEDBACK_CATEGORIES.map((c) => `<button type="button" class="btn-soft" style="font-size:0.76rem;${draft.category === c.id ? 'background:#4f46e5;color:#fff;border-color:#4f46e5;' : ''}" data-action="fb-cat" data-cat="${c.id}" title="${esc(c.hint)}">${c.icon} ${esc(c.label)}</button>`).join('')}
      </div>

      <div style="font-size:0.78rem;font-weight:800;margin-bottom:6px;">2. Wie gefällt dir GründerWerk aktuell?</div>
      <div style="display:flex;gap:6px;margin-bottom:12px;">
        ${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="btn-soft" style="font-size:0.86rem;padding:5px 10px;${draft.rating === n ? 'background:#fef3c7;border-color:#f59e0b;color:#92400e;font-weight:800;' : ''}" data-action="fb-rate" data-stars="${n}">${'⭐'.repeat(n)}</button>`).join('')}
      </div>

      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;">
        <input id="inp-fb-author" class="clean-input" placeholder="Dein Spielername / Kontakt (optional)" value="${esc(defaultAuthor)}" maxlength="40" />
        <textarea id="inp-fb-text" class="clean-input" rows="4" style="resize:vertical;font-family:inherit;" placeholder="Beschreibe hier deine Idee, deinen Erweiterungs-Vorschlag, eine Anregung oder einen Fehler..." maxlength="1500">${esc(draft.text || '')}</textarea>
      </div>

      <div style="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:14px;">
        <button type="button" class="btn-primary" data-action="submit-feedback">📨 Feedback &amp; Vorschlag absenden</button>
        <button type="button" class="btn-soft" style="border-color:#0284c7;color:#0369a1;" data-action="copy-feedback">📋 Text für itch.io-Kommentare kopieren</button>
        <button type="button" class="btn-soft" data-action="download-feedback">💾 Als .txt exportieren</button>
      </div>

      ${savedList.length > 0 ? `<div style="border-top:1px solid var(--border-light);padding-top:10px;">
        <div style="font-size:0.8rem;font-weight:800;margin-bottom:6px;">📬 Deine eingereichten Vorschläge (${savedList.length})</div>
        <div style="display:flex;flex-direction:column;gap:6px;max-height:170px;overflow-y:auto;">
          ${savedList.slice(0, 8).map((item) => {
            const cat = FEEDBACK_CATEGORIES.find((c) => c.id === item.category) || FEEDBACK_CATEGORIES[0];
            return `<div style="padding:7px 10px;border-radius:10px;background:var(--surface-soft);font-size:0.76rem;">
              <div style="display:flex;justify-content:space-between;gap:6px;"><strong>${cat.icon} ${esc(cat.label)} · ${'⭐'.repeat(item.rating || 5)}</strong><span style="color:var(--text-muted);">${esc(item.author)}</span></div>
              <div style="color:var(--text-body);margin-top:3px;">${esc(item.text)}</div>
            </div>`;
          }).join('')}
        </div>
      </div>` : ''}
    </div></div>`;
  }
  if (ui.modal === 'leaderboard') {
    const wcCode = getWeeklyChallenge().code;
    const myGroup = g?.groupCode || ui.setup.groupCode || '';
    const liveLb = buildLiveLeaderboard(ui.leaderboardEntries, g, g ? computeMetrics(g) : null, ui.mp.user);
    return `<div class="overlay-backdrop" role="dialog" aria-modal="true"><div class="modal-box" style="max-width:720px;max-height:86vh;overflow-y:auto;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <h2 style="margin:0;">🏆 Globale Bestenliste (Alle Spieler)</h2>
        <div style="display:flex;gap:6px;">
          ${g ? `<button type="button" class="btn-soft" style="border-color:#059669;color:#047857;" data-action="submit-live-score">📤 Stand speichern</button>` : ''}
          <button type="button" class="btn-soft" data-action="close-modal">✕</button>
        </div>
      </div>
      ${liveLb.myEntry ? `<div style="margin:10px 0;padding:10px 14px;border-radius:12px;background:linear-gradient(135deg,#eef2ff,#ecfdf5);border:1.5px solid #6366f1;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <div><strong>📍 Dein aktueller Platz: #${liveLb.myRank} von ${liveLb.totalPlayers}</strong> · Spieler: <strong>${esc(liveLb.myEntry.username)}</strong></div>
        <div style="font-weight:800;color:var(--brand-indigo);">${formatNumber(liveLb.myEntry.finalScore)} Pkt. (${formatCompactEUR(liveLb.myEntry.founderWealth)})</div>
      </div>` : ''}
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0;">
        <button type="button" class="btn-soft" style="${ui.lbFilter === 'global' ? 'background:#4f46e5;color:#fff;' : ''}" data-action="lb-filter" data-filter="global">🌍 Global (${liveLb.totalPlayers})</button>
        <button type="button" class="btn-soft" style="${ui.lbFilter === 'weekly' ? 'background:#4f46e5;color:#fff;' : ''}" data-action="lb-filter" data-filter="weekly">📅 Woche (${esc(wcCode)})</button>
        ${myGroup ? `<button type="button" class="btn-soft" style="${ui.lbFilter === 'group' ? 'background:#4f46e5;color:#fff;' : ''}" data-action="lb-filter" data-filter="group">👥 Gruppe (${esc(myGroup)})</button>` : ''}
      </div>
      <div style="margin-top:8px;display:flex;flex-direction:column;gap:7px;">
        ${liveLb.entries.slice(0, 30).map((e, idx) => {
          const isMe = Boolean(e.isCurrentPlayer);
          const league = e.league || getPrestigeLeague(e.finalScore).label;
          return `<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;background:${isMe ? '#eef2ff' : 'var(--surface-soft)'};border:${isMe ? '2px solid #6366f1' : '1px solid transparent'};border-radius:12px;">
            <div><strong>#${idx + 1} ${esc(e.username || e.founderName)}</strong> ${isMe ? '<span class="rank-badge" style="background:#4f46e5;color:#fff;">👤 DU</span>' : ''} <span style="font-size:0.78rem;color:var(--text-muted);">· ${esc(e.companyName)} (${esc(league)})</span></div>
            <div style="text-align:right;"><strong style="color:var(--brand-indigo);">${formatNumber(e.finalScore)} Pkt.</strong><div style="font-size:0.72rem;color:var(--text-muted);">${formatCompactEUR(e.founderWealth || 0)}</div></div>
          </div>`;
        }).join('')}
      </div>
    </div></div>`;
  }
  if (ui.modal === 'update') {
    const u = ui.update;
    const modeLabel =
      u.installMode === 'git'
        ? 'Lokales Git-Repository'
        : u.installMode === 'npm'
          ? 'Installierte Desktop-App (npm)'
          : 'Browser / PWA-Modus';
    return `
      <div class="overlay-backdrop" role="dialog" aria-modal="true">
        <div class="modal-box" style="max-width:600px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <span class="rank-badge">🔄 GründerWerk Update-Center</span>
              <h2 style="margin:4px 0 0;">Spiel aktuell halten</h2>
            </div>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn-soft" data-action="open-modal" data-modal="changelog">✨ Was ist neu?</button>
              <button type="button" class="btn-soft" data-action="close-modal" ${u.applying ? 'disabled' : ''}>✕</button>
            </div>
          </div>

          <div style="margin-top:14px;padding:13px 15px;border-radius:15px;background:var(--surface-soft);border:1.5px solid var(--border-light);">
            <div class="stat-line"><span>Installationsart</span><strong>${esc(modeLabel)}</strong></div>
            <div class="stat-line"><span>Installierte Version</span><strong>v${esc(u.currentVersion)}${u.localSha ? ` (${esc(u.localSha)})` : ''}</strong></div>
            <div class="stat-line"><span>Neueste Version auf GitHub</span><strong style="color:${u.updateAvailable ? '#059669' : 'var(--brand-indigo)'};">v${esc(u.latestVersion)}${u.latestSha ? ` (${esc(u.latestSha)})` : ''}</strong></div>
            ${u.latestCommitMsg ? `<div style="font-size:0.77rem;color:var(--text-muted);margin-top:6px;">📝 Letzte Änderung: <strong>${esc(u.latestCommitMsg)}</strong></div>` : ''}
          </div>

          ${
            u.statusMessage
              ? `<div style="margin-top:12px;padding:10px 13px;border-radius:13px;background:${u.updateAvailable ? '#ecfdf5' : '#f5f3ff'};border:1.5px solid ${u.updateAvailable ? '#10b981' : '#c4b5fd'};font-size:0.83rem;font-weight:700;color:#1e293b;">
                  ${esc(u.statusMessage)}
                </div>`
              : ''
          }

          <div style="display:flex;gap:9px;flex-wrap:wrap;margin-top:14px;">
            <button type="button" class="btn-soft" data-action="check-update" ${u.checking || u.applying ? 'disabled' : ''}>
              ${u.checking ? '⏳ Prüfe...' : '🔍 Jetzt nach Updates suchen'}
            </button>
            <button type="button" class="btn-cta" style="margin:0;width:auto;padding:10px 18px;background:linear-gradient(135deg,#059669,#10b981);" data-action="apply-update" ${u.applying ? 'disabled' : ''}>
              ${u.applying ? '⏳ Installiere Update...' : u.serverSupported ? '⬆️ Update jetzt installieren & neu laden' : '⬆️ Cache leeren & neueste Version laden'}
            </button>
          </div>

          <div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--border-light);">
            <div style="font-size:0.76rem;color:var(--text-muted);margin-bottom:6px;">💻 Alternativ jederzeit im Terminal / PowerShell updaten (dein Spielstand bleibt erhalten!):</div>
            <div style="display:flex;gap:8px;align-items:center;">
              <code style="flex:1;padding:8px 11px;border-radius:10px;background:#0f172a;color:#e2e8f0;font-size:0.78rem;overflow-x:auto;">${esc(u.updateCommand)}</code>
              <button type="button" class="btn-soft" style="padding:7px 11px;font-size:0.78rem;" data-action="copy-update-cmd">📋 Kopieren</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  return '';
}

function render() {
  const root = document.getElementById('app');
  if (!root) return;
  try {
    renderInner(root);
  } catch (err) {
    const rep = recordCrashReport({
      kind: 'render-crash',
      version: CURRENT_APP_VERSION,
      screen: ui.screen,
      view: ui.game?.view || '',
      message: err?.message || String(err),
      stack: err?.stack || ''
    });
    ui.lastCrash = rep;
    root.innerHTML = `<div style="max-width:620px;margin:48px auto;padding:22px;border-radius:18px;background:#fff;border:2px solid #ef4444;color:#0f172a;font-family:system-ui,sans-serif;box-shadow:0 12px 30px rgba(0,0,0,.12);">
      <h2 style="margin:0 0 8px;color:#b91c1c;">🛡️ GründerWerk hat einen Absturz abgefangen</h2>
      <p style="font-size:0.9rem;color:#334155;">Dein Spielstand ist sicher. Der Fehler wurde automatisch im Server-Log (<code>data/crash-reports.log</code>) protokolliert:</p>
      <pre style="background:#fef2f2;padding:10px;border-radius:10px;font-size:0.78rem;overflow:auto;color:#991b1b;">${esc(rep.message)}</pre>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
        <button type="button" class="btn-primary" data-action="recover-safe">🔄 Sicher wiederherstellen</button>
        <button type="button" class="btn-soft" data-action="copy-crash-report">📋 Fehlerbericht kopieren</button>
        <button type="button" class="btn-soft" data-action="hard-reload">🧹 Cache leeren &amp; neu laden</button>
      </div>
    </div>`;
  }
}

function renderInner(root) {
  let html = '';
  let playMetrics = null;
  if (ui.screen === 'start') html = renderStartScreen();
  else if (ui.screen === 'ideas') html = renderIdeasScreen();
  else if (ui.screen === 'workshop') html = renderWorkshopScreen();
  else if (ui.screen === 'bank-result') html = renderBankResultScreen();
  else if (ui.screen === 'play' && ui.game) {
    initEngagement(ui.game);
    const m = computeMetrics(ui.game);
    playMetrics = m;
    if (ui.game.view === 'world3d') ui.game.view = ui.game.lifecycle?.enabled && !ui.game.lifecycle.hasBigCompany ? 'life-hub' : 'tower';
    if (ui.game.view === 'life-hub' && ui.game.lifecycle?.enabled) html = renderLifeHubView(ui.game, m, renderTopGameBar);
    else if (ui.game.view === 'school' && ui.game.lifecycle?.enabled) html = renderSchoolAndJobsView(ui.game, m, renderTopGameBar);
    else if (ui.game.view === 'education' && ui.game.lifecycle?.enabled) html = renderCareerAndEduView(ui.game, m, renderTopGameBar);
    else if (ui.game.view === 'tower') html = renderTowerOverview(ui.game, m);
    else if (ui.game.view === 'costs') html = renderCostsView(ui.game, m);
    else if (ui.game.view === 'immo-hub') html = renderImmoCompanyView(ui.game, m);
    else if (ui.game.view === 'penthouse') html = renderPenthouseView(ui.game, m);
    else if (ui.game.view === 'privatelife') html = renderPrivateLifeView(ui.game, m);
    else if (ui.game.view === 'job') html = renderJobView(ui.game, m);
    else html = renderRoomDetailView(ui.game, m);
  } else if (ui.screen === 'gameover' && ui.game) {
    html = renderGameOverScreen();
  }

  // Jahreszeiten- & Nachtschicht-Lichtstimmung auf dem gesamten Spiel
  if (ui.screen === 'play' && ui.game) {
    const season = getSeasonTheme(ui.game.month);
    document.body.dataset.season = season.id;
    document.body.classList.toggle('night-atmosphere', Boolean(ui.game.smartphone?.nightMode));
  } else {
    delete document.body.dataset.season;
    document.body.classList.remove('night-atmosphere');
  }
  document.body.classList.toggle('dark-mode', Boolean(ui.darkMode));

  // Dauerhaftes GründerPhone rechts am Rand + Schwebende Monats-Kontrollleiste unten rechts!
  const phoneDrawerHtml = ui.screen === 'play' && ui.game && playMetrics ? renderSmartphoneDrawer(ui.game, playMetrics, ui.mp) : '';
  const floatingDockHtml = ui.screen === 'play' && ui.game && playMetrics ? renderFloatingControlDock(ui.game, playMetrics) : '';

  const crashBanner = ui.lastCrash
    ? `<div class="crash-banner" role="alert"><span>🚨 <strong>Fehler/Hänger erkannt:</strong> ${esc(ui.lastCrash.message.slice(0, 90))}</span><span style="display:flex;gap:6px;"><button type="button" class="btn-soft" style="padding:3px 9px;font-size:0.75rem;" data-action="copy-crash-report">📋 Bericht kopieren</button><button type="button" class="btn-soft" style="padding:3px 9px;font-size:0.75rem;" data-action="dismiss-crash">OK</button></span></div>`
    : '';
  const toastHtml = ui.toast ? `<div class="floating-toast" role="status">${esc(ui.toast)}</div>` : '';
  root.innerHTML = `${crashBanner}${html}${phoneDrawerHtml}${floatingDockHtml}${renderOverlays()}${toastHtml}`;

  bindDynamicInputs();
}

function bindDynamicInputs() {
  const bossInp = document.getElementById('inp-boss-name');
  if (bossInp) bossInp.addEventListener('input', (e) => (ui.setup.founderName = e.target.value));

  const groupInp = document.getElementById('inp-group-code');
  if (groupInp) groupInp.addEventListener('input', (e) => (ui.setup.groupCode = e.target.value.toUpperCase()));

  const compInp = document.getElementById('inp-company-name');
  if (compInp) compInp.addEventListener('input', (e) => (ui.setup.companyName = e.target.value));

  const ceoRng = document.getElementById('rng-ceo-salary');
  if (ceoRng) {
    ceoRng.addEventListener('input', (e) => {
      const lbl = document.getElementById('lbl-ceo-sal');
      if (lbl) lbl.textContent = formatEUR(Number(e.target.value));
    });
  }

  const mktBudgetRng = document.getElementById('rng-mkt-budget');
  if (mktBudgetRng) {
    mktBudgetRng.addEventListener('input', (e) => {
      const lbl = document.getElementById('lbl-mkt-budget');
      if (lbl) lbl.textContent = formatEUR(Number(e.target.value));
    });
  }

  document.querySelectorAll('.rng-mkt-weight').forEach((rng) => {
    rng.addEventListener('input', (e) => {
      const ch = e.target.dataset.ch;
      const lbl = document.getElementById(`lbl-w-${ch}`);
      if (lbl) lbl.textContent = e.target.value;
    });
  });

  const editFounderInp = document.getElementById('inp-edit-founder');
  if (editFounderInp && ui.game) {
    editFounderInp.addEventListener('input', (e) => {
      ui.game.founderName = e.target.value;
      saveGame();
    });
  }
  const editMottoInp = document.getElementById('inp-edit-motto');
  if (editMottoInp && ui.game) {
    editMottoInp.addEventListener('input', (e) => {
      ui.game.founderMotto = e.target.value;
      saveGame();
    });
  }
}

function startGameFromSetup(incorporateImmediate = false, turnaroundMode = false, carryWealth = 15000) {
  const arch = FOUNDER_ARCHETYPES[ui.archIndex];
  ui.game = createNewGame({
    mode: ui.setup.mode,
    founderName: ui.setup.founderName,
    companyName: turnaroundMode ? `${ui.setup.companyName} Sanierung` : ui.setup.companyName,
    archetypeId: arch.id,
    ideaId: ui.setup.ideaId,
    sideHustle: ui.setup.sideHustle,
    groupCode: ui.setup.groupCode,
    chosenPrice: ui.setup.bpEffects.chosenPrice,
    bpDemandBonus: ui.setup.bpEffects.bpDemandBonus,
    bpKnowledge: ui.setup.bpEffects.bpKnowledge,
    bpHype: ui.setup.bpEffects.bpHype,
    bpDevPenalty: ui.setup.bpEffects.bpDevPenalty,
    bpChurnBonus: ui.setup.bpEffects.bpChurnBonus,
    sixMonthGoal: ui.setup.bpEffects.sixMonthGoal,
    planGrade: ui.setup.planGrade,
    bankGrant: ui.setup.bankGrant,
    incorporateImmediate,
    turnaroundMode,
    carryWealth,
    hardwareTier: ui.setup.hardwareTier || 0,
    softwareTier: ui.setup.softwareTier || 0,
    serialBonus: ui.serialBonusNext
  });
  ui.serialBonusNext = 0;
  ui.lastEarnedLegacy = 0;
  ui.welcomeBack = null;
  initEngagement(ui.game);
  ui.game.engagement.victoryGoal = ui.setup.victoryGoal || 'sandbox';
  applyDynastyBonusesToNewGame(ui.game, ui.dynasty);
  ui.elevatorFloor = 1;
  ui.scoreSubmitted = false;
  ui.screen = 'play';
  saveGame();
  spawnConfetti();
}

document.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const act = el.dataset.action;
  try {
  switch (act) {
    case 'install-pwa':
      if (ui.deferredInstallPrompt) {
        const promptEvent = ui.deferredInstallPrompt;
        ui.deferredInstallPrompt = null;
        promptEvent.prompt();
        const choice = await promptEvent.userChoice.catch(() => ({ outcome: 'dismissed' }));
        if (choice?.outcome === 'accepted') showToast('📲 GründerWerk wird als Desktop-App installiert!');
        render();
      }
      break;
    case 'prev-arch':
      playTone('click');
      ui.archIndex = (ui.archIndex - 1 + FOUNDER_ARCHETYPES.length) % FOUNDER_ARCHETYPES.length;
      render();
      break;
    case 'next-arch':
      playTone('click');
      ui.archIndex = (ui.archIndex + 1) % FOUNDER_ARCHETYPES.length;
      render();
      break;
    case 'pick-mode':
      playTone('click');
      ui.setup.mode = el.dataset.mode;
      render();
      break;
    case 'toggle-sidehustle':
      playTone('click');
      ui.setup.sideHustle = !ui.setup.sideHustle;
      render();
      break;
    case 'toggle-group-box':
      playTone('click');
      ui.showGroupBox = !ui.showGroupBox;
      render();
      break;
    case 'random-group':
      playTone('click');
      ui.setup.groupCode = `GW-${Math.floor(100 + Math.random() * 900)}`;
      render();
      break;
    case 'start-weekly-challenge':
      playTone('win');
      ui.setup.groupCode = WEEKLY_CHALLENGE.code;
      ui.setup.ideaId = WEEKLY_CHALLENGE.ideaId;
      ui.setup.companyName = WEEKLY_CHALLENGE.companyName;
      ui.archIndex = Math.max(0, FOUNDER_ARCHETYPES.findIndex((a) => a.id === WEEKLY_CHALLENGE.archetypeId));
      startGameFromSetup(true);
      showToast(`🏆 ${WEEKLY_CHALLENGE.title} gestartet!`);
      render();
      break;
    case 'resume-saved': {
      const saved = loadGame();
      if (saved) {
        playTone('action');
        ui.game = saved;
        initEngagement(ui.game);
        const checkin = claimDailyCheckin(ui.game);
        if (checkin) showToast(`🎁 Täglicher Check-in: +${checkin.fame} 🏆 Ruhm!`);
        ui.welcomeBack = saved.gameOver ? null : buildWelcomeBackNote(ui.game, saved.lastSavedAt);
        ui.screen = saved.gameOver ? 'gameover' : 'play';
        render();
      }
      break;
    }
    case 'go-ideas':
      playTone('action');
      ui.screen = 'ideas';
      render();
      break;
    case 'back-start':
      playTone('click');
      ui.screen = 'start';
      render();
      break;
    case 'filter-idea-sector':
      playTone('click');
      ui.ideaSectorFilter = el.dataset.sec || 'all';
      render();
      break;
    case 'select-idea': {
      playTone('click');
      const idea = STARTUP_IDEAS.find((i) => i.id === el.dataset.id);
      if (idea) {
        ui.setup.ideaId = idea.id;
        ui.setup.companyName = idea.defaultCompany;
      }
      render();
      break;
    }
    case 'confirm-idea':
      playTone('month');
      if (ui.setup.mode === 'ceo') {
        ui.setup.bpStepIdx = 0;
        ui.setup.bpScore = 0;
        ui.setup.bpFeedback = null;
        ui.setup.bpEffects = { chosenPrice: null, bpDemandBonus: 0, bpKnowledge: 0, bpHype: 0, bpDevPenalty: 0, bpChurnBonus: 0, sixMonthGoal: 45 };
        ui.screen = 'workshop';
      } else {
        ui.setup.bankGrant = 12000;
        startGameFromSetup(true);
      }
      render();
      break;
    case 'answer-bp': {
      playTone('action');
      const idea = STARTUP_IDEAS.find((i) => i.id === ui.setup.ideaId) || STARTUP_IDEAS[0];
      const opt = getSectorBusinessPlanSteps(idea)[ui.setup.bpStepIdx].options[Number(el.dataset.idx)];
      if (!opt) break;
      ui.setup.bpScore += opt.score;
      ui.setup.bpFeedback = opt.feedback;
      const fx = opt.effects || {};
      if (fx.chosenPrice) ui.setup.bpEffects.chosenPrice = fx.chosenPrice;
      if (fx.demandBonus) ui.setup.bpEffects.bpDemandBonus += fx.demandBonus;
      if (fx.knowledge) ui.setup.bpEffects.bpKnowledge += fx.knowledge;
      if (fx.hype) ui.setup.bpEffects.bpHype += fx.hype;
      if (fx.devCostPenalty) ui.setup.bpEffects.bpDevPenalty += fx.devCostPenalty;
      if (fx.churnBonus) ui.setup.bpEffects.bpChurnBonus += fx.churnBonus;
      if (fx.sixMonthGoal) ui.setup.bpEffects.sixMonthGoal = fx.sixMonthGoal;
      render();
      break;
    }
    case 'next-bp-step':
      playTone('click');
      ui.setup.bpFeedback = null;
      if (ui.setup.bpStepIdx < 5) ui.setup.bpStepIdx += 1;
      else {
        ui.setup.planGrade = ui.setup.bpScore >= 9 ? 'A' : ui.setup.bpScore >= 6 ? 'B' : 'C';
        ui.setup.bankGrant = ui.setup.bpScore >= 9 ? 12000 : ui.setup.bpScore >= 6 ? 8000 : 4000;
        playTone('win');
        spawnConfetti();
        ui.screen = 'bank-result';
      }
      render();
      break;
    case 'launch-from-workshop':
      playTone('month');
      startGameFromSetup(false);
      render();
      break;
    case 'incorporate':
      if (ui.game) {
        playTone('win');
        incorporateCompany(ui.game, el.dataset.form);
        saveGame();
        spawnConfetti();
        render();
      }
      break;

    // NAVIGATION
    case 'enter-room': {
      if (!ui.game || ui.elevatorMoving) break;
      const targetFloor = Number(el.dataset.floor) || 1;
      const roomId = el.dataset.room;
      playTone('click');
      ui.roomBubbleOverride = null;
      ui.hideBubble = false;
      if (ui.elevatorFloor !== targetFloor) {
        ui.elevatorFloor = targetFloor;
        ui.elevatorMoving = true;
        render();
        setTimeout(() => {
          ui.elevatorMoving = false;
          if (ui.game) ui.game.view = roomId;
          render();
        }, 340);
      } else {
        ui.game.view = roomId;
        render();
      }
      break;
    }
    case 'search-investor':
      if (ui.game) {
        const res = searchForInvestors(ui.game, el.dataset.profile);
        playTone(res.ok ? 'win' : 'warn');
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'dev-ap-tier':
      if (ui.game) {
        const res = developApUpgrade(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'dev-ap-sprint':
      if (ui.game) {
        const res = runAutomationApSprint(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'dev-cost-rd':
      if (ui.game) {
        const res = developCostUpgrade(ui.game, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'team-idea-workshop':
      if (ui.game) {
        const res = triggerTeamIdeaWorkshop(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'resolve-emp-idea':
      if (ui.game) {
        const res = resolveEmployeeIdea(ui.game, el.dataset.id, el.dataset.dec);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'sell-spinoff':
      if (ui.game) {
        const res = sellSpinoffStake(ui.game, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'cost-emp-hours':
      if (ui.game) {
        updateEmployeeProfile(ui.game, el.dataset.emp, { hoursPct: Number(el.dataset.hours || 100) });
        playTone('action');
        saveGame();
        showToast(`⏱️ Stundenumfang auf ${el.dataset.hours}% angepasst!`);
        render();
      }
      break;
    case 'cost-cut-mkt':
      if (ui.game) {
        updateMarketingConfig(ui.game, { monthlyBudget: Number(el.dataset.val || 0) });
        playTone('action');
        saveGame();
        showToast(`📡 Monats-Marketingbudget angepasst!`);
        render();
      }
      break;
    case 'cost-cut-ceo':
      if (ui.game) {
        const res = setCeoSalary(ui.game, Number(el.dataset.val || 0));
        playTone('action');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'open-immo-hub':
      if (ui.game) {
        playTone('click');
        ui.game.view = 'immo-hub';
        if (ui.game.realEstate.portfolioBuildings.length === 0 && ui.game.realEstate.devProjects.length === 0 && ui.game.ideaId !== 'immo-dev') {
          ui.game.immoHubSubTab = 'market';
        }
        render();
      }
      break;
    case 'set-immo-subtab':
      if (ui.game) {
        playTone('click');
        ui.game.immoHubSubTab = el.dataset.sub || 'market';
        render();
      }
      break;
    case 'pick-fin-mode':
      playTone('click');
      ui.selectedFinancingMode = el.dataset.mode || 'balanced';
      render();
      break;
    case 'immo-refresh-market':
      if (ui.game) {
        playTone('click');
        refreshPropertyMarket(ui.game);
        saveGame();
        showToast('🔄 Neue Immobilien-Exposés eingetroffen!');
        render();
      }
      break;
    case 'immo-inspect':
      if (ui.game) {
        const res = inspectPropertyDeal(ui.game, el.dataset.id);
        playTone(res.ok ? 'action' : 'warn');
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'immo-negotiate':
      if (ui.game) {
        const res = negotiatePropertyDeal(ui.game, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'immo-buy':
      if (ui.game) {
        const res = acquirePortfolioBuilding(ui.game, el.dataset.id, ui.selectedFinancingMode);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        if (res.ok) ui.game.immoHubSubTab = 'portfolio';
        saveGame();
        render();
      }
      break;
    case 'immo-manage':
      if (ui.game) {
        const res = managePortfolioBuilding(ui.game, el.dataset.id, el.dataset.act, Number(el.dataset.val || 0));
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'start-bautraeger':
      if (ui.game) {
        const res = startBautraegerProject(ui.game, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'step-bautraeger':
      if (ui.game) {
        const res = stepBautraegerProject(ui.game, el.dataset.uid, el.dataset.choice);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'upgrade-legal':
      if (ui.game) {
        const res = upgradeToHoldingOrVvGmbh(ui.game, el.dataset.form);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'open-view':
      if (ui.game) {
        playTone('click');
        ui.game.view = el.dataset.view;
        render();
      }
      break;
    case 'toggle-theme':
      ui.darkMode = !ui.darkMode;
      saveDarkMode(ui.darkMode);
      playTone('click');
      render();
      break;
    case 'quick-nav':
      if (ui.game) {
        playTone('click');
        ui.game.view = el.dataset.room;
        render();
      }
      break;
    case 'quick-bank-tab':
      if (ui.game) {
        playTone('click');
        ui.game.view = 'bank';
        ui.game.bankSubTab = el.dataset.tab;
        render();
      }
      break;
    case 'set-bank-tab':
      if (ui.game) {
        playTone('click');
        ui.game.bankSubTab = el.dataset.tab;
        render();
      }
      break;
    case 'back-to-tower':
      if (ui.game) {
        playTone('click');
        ui.game.view = ui.game.lifecycle?.enabled && !ui.game.lifecycle.hasBigCompany ? 'life-hub' : 'tower';
        render();
      }
      break;

    // NOVA ASSISTENTIN
    case 'open-nova':
      playTone('click');
      ui.showNovaModal = true;
      render();
      break;
    case 'close-nova':
      playTone('click');
      ui.showNovaModal = false;
      render();
      break;
    case 'nova-jump':
      if (ui.game) {
        playTone('click');
        ui.showNovaModal = false;
        const t = el.dataset.target;
        if (t === 'taxes' || t === 'realestate') {
          ui.game.view = 'bank';
          ui.game.bankSubTab = t;
        } else if (t === 'immo-hub') {
          ui.game.view = 'immo-hub';
          if (ui.game.realEstate.portfolioBuildings.length === 0) ui.game.immoHubSubTab = 'market';
        } else {
          ui.game.view = t;
        }
        render();
      }
      break;
    case 'nova-task':
      if (ui.game) {
        const res = runAssistantDirectTask(ui.game, el.dataset.task);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'toggle-nova-auto':
      if (ui.game) {
        playTone('click');
        toggleAssistantAutopilot(ui.game, el.dataset.id);
        saveGame();
        render();
      }
      break;
    case 'upgrade-nova':
      if (ui.game) {
        const res = upgradeAssistant(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;

    // HAUPTBERUF & PRIVATLEBEN
    case 'boss-notify':
      if (ui.game) {
        const res = notifyEmployer(ui.game, el.dataset.honest === 'true');
        playTone('action');
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'do-job-duty':
      if (ui.game) {
        const res = performEmployerDuty(ui.game);
        playTone(res.ok ? 'action' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'set-job-hours':
      if (ui.game) {
        const res = setJobHours(ui.game, Number(el.dataset.pct));
        playTone('action');
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'open-quit-modal':
      playTone('click');
      ui.showQuitConfirmModal = true;
      render();
      break;
    case 'close-quit-modal':
      playTone('click');
      ui.showQuitConfirmModal = false;
      render();
      break;
    case 'confirm-quit-job':
      if (ui.game) {
        ui.showQuitConfirmModal = false;
        const res = quitDayJob(ui.game, true);
        playTone('win');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        ui.game.view = 'tower';
        saveGame();
        render();
      }
      break;
    case 'negotiate-severance':
      if (ui.game) {
        const res = negotiateSeveranceExit(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        if (res.ok) ui.game.view = 'tower';
        saveGame();
        render();
      }
      break;
    case 'apply-ceo-salary':
      if (ui.game) {
        const val = document.getElementById('rng-ceo-salary')?.value || 0;
        const res = setCeoSalary(ui.game, Number(val));
        playTone('action');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'pay-dividend':
      if (ui.game) {
        const res = payDividendToPrivate(ui.game, Number(el.dataset.amt));
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'priv-home':
      if (ui.game) {
        const res = changePrivateHome(ui.game, el.dataset.id, el.dataset.buy === 'true');
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'priv-car':
      if (ui.game) {
        const res = selectPrivateCar(ui.game, el.dataset.id);
        playTone(res.ok ? 'action' : 'warn');
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'rel-act':
      if (ui.game) {
        const res = advanceRelationshipAction(ui.game, el.dataset.type);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;

    // MARKETING-STEUERPULT
    case 'save-mkt-config':
      if (ui.game) {
        const b = Number(document.getElementById('rng-mkt-budget')?.value || 0);
        const weights = {};
        document.querySelectorAll('.rng-mkt-weight').forEach((inp) => {
          weights[inp.dataset.ch] = Number(inp.value);
        });
        updateMarketingConfig(ui.game, { monthlyBudget: b, weights });
        playTone('action');
        saveGame();
        showToast(`📡 Dauer-Marketing aktiviert: ${formatEUR(b)}/Monat!`);
        render();
      }
      break;
    case 'set-mkt-pos':
      if (ui.game) {
        updateMarketingConfig(ui.game, { positioningFocus: el.dataset.pos });
        playTone('click');
        saveGame();
        render();
      }
      break;
    case 'toggle-ab-test':
      if (ui.game) {
        updateMarketingConfig(ui.game, { abTestingActive: !ui.game.marketing.abTestingActive });
        playTone('click');
        saveGame();
        render();
      }
      break;

    // STEUERN & NACHBELEIHUNG
    case 'form-iab':
      if (ui.game) {
        const res = formIabTaxReserve(ui.game, 15000);
        playTone(res.ok ? 'action' : 'warn');
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'refinance-re':
      if (ui.game) {
        const res = refinanceRealEstate(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;

    // PERSONAL
    case 'filter-role':
      playTone('click');
      ui.peopleRoleFilter = el.dataset.role;
      render();
      break;
    case 'refresh-applicants':
      if (ui.game) {
        playTone('click');
        refreshApplicantPool(ui.game);
        saveGame();
        showToast('🔄 Neue Bewerberprofile eingetroffen!');
        render();
      }
      break;
    case 'hire-applicant':
      if (ui.game) {
        const res = hireApplicant(ui.game, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        else if (res.employee) showToast(`🤝 ${res.employee.name} eingestellt!`);
        saveGame();
        render();
      }
      break;
    case 'open-emp-dossier':
      playTone('click');
      ui.selectedEmpId = el.dataset.emp;
      render();
      break;
    case 'close-emp-dossier':
      playTone('click');
      ui.selectedEmpId = null;
      render();
      break;
    case 'save-emp-profile':
      if (ui.game) {
        const res = updateEmployeeProfile(ui.game, el.dataset.emp, {
          name: document.getElementById('emp-inp-name')?.value,
          customTitle: document.getElementById('emp-inp-title')?.value,
          role: document.getElementById('emp-sel-role')?.value,
          workModel: document.getElementById('emp-sel-wm')?.value,
          hoursPct: Number(document.getElementById('emp-sel-hours')?.value || 100),
          goalFocus: document.getElementById('emp-sel-goal')?.value
        });
        playTone('action');
        saveGame();
        showToast(res.wishTriggered ? '💚 Gespeichert & persönlicher Mitarbeiterwunsch erfüllt!' : '💾 Personalakte aktualisiert!');
        render();
      }
      break;
    case 'emp-care':
      if (ui.game) {
        const res = careForEmployee(ui.game, el.dataset.emp, el.dataset.care);
        playTone(res.ok ? 'action' : 'warn');
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'emp-train':
      if (ui.game) {
        const res = trainEmployee(ui.game, el.dataset.emp, el.dataset.course);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'emp-promote':
      if (ui.game) {
        const res = promoteEmployee(ui.game, el.dataset.emp);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'emp-dismiss':
      if (ui.game) {
        const res = dismissEmployee(ui.game, el.dataset.emp);
        if (res.ok) {
          ui.selectedEmpId = null;
          saveGame();
          showToast('Arbeitsverhältnis beendet.');
        } else if (res.message) showToast(res.message);
        render();
      }
      break;

    // STEUERN, IMMOBILIEN & PENTHOUSE
    case 'toggle-tax-reserve':
      if (ui.game) {
        toggleAutoTaxReserve(ui.game);
        saveGame();
        render();
      }
      break;
    case 'set-tax-advisor':
      if (ui.game) {
        setTaxAdvisorTier(ui.game, el.dataset.tier);
        saveGame();
        render();
      }
      break;
    case 'claim-rnd':
      if (ui.game) {
        const res = claimResearchTaxCredit(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'rent-hq':
      if (ui.game) {
        const res = rentHqProperty(ui.game, el.dataset.id);
        playTone(res.ok ? 'action' : 'warn');
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'buy-hq':
      if (ui.game) {
        const res = buyHqProperty(ui.game, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'buy-upgrade':
      if (ui.game) {
        const res = installBuildingUpgrade(ui.game, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'toggle-sublease':
      if (ui.game) {
        toggleSubleaseDesks(ui.game);
        saveGame();
        render();
      }
      break;
    case 'repay-mortgage':
      if (ui.game) {
        const res = repayMortgageChunk(ui.game, 15000);
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'buy-inv-prop':
      if (ui.game) {
        const res = buyInvestmentProperty(ui.game, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'execute-ipo':
      if (ui.game) {
        const res = executeIpo(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'angel-invest':
      if (ui.game) {
        const res = investAsBusinessAngel(ui.game, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'launch-vc-fund':
      if (ui.game) {
        const res = launchVcFund(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'set-pledge':
      if (ui.game) {
        setLegacyPledgePct(ui.game, Number(el.dataset.pct));
        playTone('action');
        saveGame();
        render();
      }
      break;
    case 'fund-legacy':
      if (ui.game) {
        const res = fundLegacyProject(ui.game, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        if (res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'abandon-serial':
      playTone('action');
      ui.serialBonusNext = 25000;
      clearSavedGame();
      ui.screen = 'ideas';
      showToast('🧑‍🚀 Serien-Gründer-Bonus (+25.000 € Startkapital) für deinen nächsten Anlauf aktiviert!');
      render();
      break;
    case 'start-turnaround':
      if (ui.game) {
        const carry = ui.game.privateLife.savings;
        startGameFromSetup(true, true, carry);
        showToast('🚨 Sanierungs-Mission gestartet!');
        render();
      }
      break;
    case 'toggle-edit-profile':
      ui.editingProfile = !ui.editingProfile;
      render();
      break;

    // BASIS-AKTIONEN
    case 'hotspot-tip':
      playTone('click');
      ui.hideBubble = false;
      ui.roomBubbleOverride = el.dataset.tip;
      render();
      break;
    case 'hide-bubble':
      ui.hideBubble = true;
      render();
      break;
    case 'show-bubble':
      ui.hideBubble = false;
      ui.roomBubbleOverride = null;
      render();
      break;
    case 'price-pct':
      if (ui.game) {
        const res = adjustPriceByPct(ui.game, Number(el.dataset.pct));
        playTone('action');
        saveGame();
        showToast(`🏷️ Abo-Preis: ${res.price} €/Monat`);
        render();
      }
      break;
    case 'toggle-esg':
      if (ui.game) {
        toggleEsgMeasure(ui.game, el.dataset.id);
        playTone('action');
        saveGame();
        render();
      }
      break;
    case 'take-loan':
      if (ui.game) {
        takeCreditLine(ui.game, Number(el.dataset.amt));
        playTone('action');
        saveGame();
        render();
      }
      break;
    case 'repay-loan':
      if (ui.game) {
        repayCreditLine(ui.game);
        playTone('click');
        saveGame();
        render();
      }
      break;
    case 'room-act':
      if (ui.game) {
        const res = executeRoomAction(ui.game, el.dataset.room, el.dataset.id);
        playTone(res.ok ? 'action' : 'warn');
        if (res.confetti) spawnConfetti();
        if (!res.ok && res.message) showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'close-report':
      if (ui.game) {
        ui.game.pendingReportModal = null;
        saveGame();
        render();
      }
      break;
    case 'inspect-contract':
      ui.inspectContractDeal = el.dataset.deal;
      render();
      break;
    case 'close-contract-detail':
      ui.inspectContractDeal = null;
      render();
      break;
    case 'pick-investor':
      if (ui.game) {
        const res = resolveInvestorOffer(ui.game, el.dataset.deal);
        playTone('win');
        if (res.confetti) spawnConfetti();
        ui.inspectContractDeal = null;
        saveGame();
        render();
      }
      break;
    case 'toggle-ultimate-life':
      playTone('click');
      ui.setup.ultimateLifePath = !ui.setup.ultimateLifePath;
      if (ui.setup.ultimateLifePath) ui.setup.sideHustle = false;
      render();
      break;
    case 'pick-lc-diff':
      playTone('click');
      ui.setup.lifecycleDifficulty = el.dataset.diff || 'realistic';
      render();
      break;
    case 'start-ultimate-life': {
      playTone('win');
      const arch = FOUNDER_ARCHETYPES[ui.archIndex];
      ui.game = createNewGame({
        mode: ui.setup.mode,
        founderName: ui.setup.founderName,
        archetypeId: arch.id,
        groupCode: ui.setup.groupCode,
        ultimateLifePath: true,
        lifecycleDifficulty: ui.setup.lifecycleDifficulty,
        generation: 1
      });
      ui.scoreSubmitted = false;
      ui.screen = 'play';
      saveGame();
      spawnConfetti();
      showToast('🌱 Willkommen mit 14 Jahren im Elternhaus! Dein komplettes Leben beginnt!');
      render();
      break;
    }
    case 'start-next-generation': {
      if (ui.game?.lifecycle?.enabled) {
        playTone('win');
        const prev = ui.game;
        const mPrev = computeMetrics(prev);
        const nextGen = (prev.lifecycle.generation || 1) + 1;
        recordFamilyTreeMember(prev, ui.dynasty, undefined, saveDynasty);
        const nextStartYear = getCalendarYear(prev);
        const prevVictoryGoal = prev.engagement?.victoryGoal || 'sandbox';
        const heirBonuses = getHeirInheritanceBonuses(prev);
        const heirName = prev.lifecycle.childrenProfiles?.[0]?.name || `${prev.founderName} Jr.`;
        const parentLegacy = buildParentLegacyFromState(prev, mPrev, true);
        // Nur eigenes Start-Sparkonto — das volle Eltern-Erbe geht erst beim Tod BEIDER Eltern über!
        const startYouthCash = Math.max(400, 600 + (heirBonuses.extraSavings || 0));
        ui.game = createNewGame({
          mode: prev.mode,
          founderName: heirName,
          archetypeId: prev.archetypeId,
          groupCode: prev.groupCode,
          ultimateLifePath: true,
          lifecycleDifficulty: prev.lifecycle.difficulty,
          generation: nextGen,
          carryWealth: startYouthCash,
          parentLegacy,
          familyLegacyNote: parentLegacy.parent2?.alive
            ? `Als Generation ${nextGen} startest du mit eigenem Sparkonto (${startYouthCash.toLocaleString('de-DE')} €). ${parentLegacy.parent2.name} verwaltet das Familienvermögen weiter — das Erbe geht erst nach dem Tod beider Eltern über!`
            : `Als Generation ${nextGen} übernimmst du das Familienerbe!`
        });
        initEngagement(ui.game);
        ui.game.engagement.startYear = nextStartYear;
        ui.game.engagement.victoryGoal = prevVictoryGoal;
        if (heirBonuses.extraKnowledge) ui.game.knowledge = (ui.game.knowledge || 0) + heirBonuses.extraKnowledge;
        if (heirBonuses.extraFame) ui.game.engagement.fame = (ui.game.engagement.fame || 0) + heirBonuses.extraFame;
        applyDynastyBonusesToNewGame(ui.game, ui.dynasty);
        ui.scoreSubmitted = false;
        ui.screen = 'play';
        saveGame();
        spawnConfetti();
        showToast(`🔄 Generation ${nextGen} (${nextStartYear}): Du spielst jetzt als ${heirName}!`);
        render();
      }
      break;
    }
    case 'play-as-child': {
      if (ui.game) {
        const prev = ui.game;
        const roster = ensureChildrenRoster(prev);
        const child = roster.find((c) => c.id === el.dataset.child) || roster[0];
        if (!child || Math.floor((child.ageMonths || 0) / 12) < 14) {
          showToast('Dein Kind muss mindestens 14 Jahre alt sein, um zu übernehmen!');
          break;
        }
        playTone('win');
        const mPrev = computeMetrics(prev);
        const nextGen = (prev.lifecycle?.generation || 1) + 1;
        recordFamilyTreeMember(prev, ui.dynasty, undefined, saveDynasty);
        const nextStartYear = getCalendarYear(prev);
        const prevVictoryGoal = prev.engagement?.victoryGoal || 'sandbox';
        const heirBonuses = getHeirInheritanceBonuses(prev);
        const parentLegacy = buildParentLegacyFromState(prev, mPrev, false);
        const childStartCash = Math.max(500, 800 + (heirBonuses.extraSavings || 0));
        ui.game = createNewGame({
          mode: prev.mode,
          founderName: child.name,
          archetypeId: prev.archetypeId,
          groupCode: prev.groupCode,
          ultimateLifePath: true,
          lifecycleDifficulty: prev.lifecycle?.difficulty || 'realistic',
          generation: nextGen,
          carryWealth: childStartCash,
          parentLegacy,
          familyLegacyNote: `Du spielst jetzt als ${child.name} (Gen. ${nextGen})! Beide Eltern leben noch und verwalten das Familienvermögen (${formatCompactEUR(parentLegacy.estateGross)}) — das Erbe geht erst über, sobald BEIDE Eltern verstorben sind!`
        });
        if (ui.game.lifecycle?.enabled && child.ageMonths > 168) {
          ui.game.lifecycle.ageMonths = child.ageMonths;
        }
        initEngagement(ui.game);
        ui.game.engagement.startYear = nextStartYear;
        ui.game.engagement.victoryGoal = prevVictoryGoal;
        if (heirBonuses.extraKnowledge) ui.game.knowledge = (ui.game.knowledge || 0) + heirBonuses.extraKnowledge;
        if (heirBonuses.extraFame) ui.game.engagement.fame = (ui.game.engagement.fame || 0) + heirBonuses.extraFame;
        applyDynastyBonusesToNewGame(ui.game, ui.dynasty);
        ui.scoreSubmitted = false;
        ui.screen = 'play';
        saveGame();
        spawnConfetti();
        showToast(`👶 Du spielst jetzt als ${child.name}! Eltern-Erbe geht erst beim Tod beider Eltern über.`);
        render();
      }
      break;
    }
    case 'request-parent-allowance': {
      if (ui.game) {
        const res = requestParentAllowance(ui.game);
        playTone(res.ok ? 'cash' : 'warn');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    }
    case 'select-start-hw':
      ui.setup.hardwareTier = Number(el.dataset.tier || 0);
      render();
      break;
    case 'select-start-sw':
      ui.setup.softwareTier = Number(el.dataset.tier || 0);
      render();
      break;
    case 'upgrade-hw':
      if (ui.game) {
        const res = upgradeHardwareTier(ui.game, Number(el.dataset.tier || 0));
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'upgrade-sw':
      if (ui.game) {
        const res = upgradeSoftwareTier(ui.game, Number(el.dataset.tier || 0));
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'hire-temp':
      if (ui.game) {
        const res = hireTempWorker(ui.game, el.dataset.role, STAFF_ROLES, computeMetrics);
        playTone(res.ok ? 'action' : 'warn');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'end-temp':
      if (ui.game) {
        const res = endTempWorker(ui.game, el.dataset.emp);
        playTone(res.ok ? 'action' : 'warn');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'emigrate-select-country':
      ui.emigrateTarget = el.dataset.country || 'ch';
      if (ui.game) cancelEmigrationPlan(ui.game);
      render();
      break;
    case 'emigrate-company-mode':
      ui.emigrateCompanyMode = el.dataset.mode === 'stay_de' ? 'stay_de' : 'move';
      if (ui.game) cancelEmigrationPlan(ui.game);
      render();
      break;
    case 'emigrate-council':
      if (ui.game) {
        const mCur = computeMetrics(ui.game);
        const res = startEmigrationCouncil(ui.game, el.dataset.country || ui.emigrateTarget, ui.emigrateCompanyMode, mCur.valuation);
        playTone(res.ok ? 'action' : 'warn');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'emigrate-convince':
      if (ui.game) {
        const res = convinceFamilyEmigration(ui.game, el.dataset.kind || 'vacation');
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'emigrate-exec':
      if (ui.game) {
        const res = executeEmigration(ui.game, {
          paymentMode: el.dataset.pay === 'lump' ? 'lump' : 'installment',
          forceAgainstFamily: el.dataset.force === '1'
        });
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'emigrate-cancel':
      if (ui.game) {
        const res = cancelEmigrationPlan(ui.game);
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'school-study':
      if (ui.game) {
        const res = performSchoolStudy(ui.game, el.dataset.subject || 'weakest');
        playTone(res.ok ? 'action' : 'warn');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'school-extra':
      if (ui.game) {
        const res = performSchoolExtraTask(ui.game, el.dataset.type || 'presentation');
        playTone(res.ok ? (res.confetti ? 'win' : 'action') : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'join-club':
      if (ui.game) {
        const res = joinSchoolClub(ui.game, el.dataset.id);
        playTone(res.ok ? 'action' : 'warn');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'school-graduate':
      if (ui.game) {
        const res = chooseSchoolGraduation(ui.game, 'graduate');
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        if (res.ok) ui.game.view = 'education';
        saveGame();
        render();
      }
      break;
    case 'parent-act':
      if (ui.game) {
        const res = interactWithParents(ui.game, el.dataset.type);
        playTone(res.ok ? (res.confetti ? 'win' : 'action') : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'pick-sidejob':
      if (ui.game) {
        const res = selectYouthSideJob(ui.game, el.dataset.id || null);
        playTone(res.ok ? 'action' : 'warn');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'holiday-job':
      if (ui.game) {
        const res = doHolidayJob(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'found-youth-startup':
      if (ui.game) {
        const res = foundYouthStartup(ui.game, el.dataset.id, '', el.dataset.secret === 'true');
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'youth-startup-act':
      if (ui.game) {
        const res = runYouthStartupAction(ui.game, el.dataset.type);
        playTone(res.ok ? 'action' : 'warn');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'transition-youth-startup':
      if (ui.game) {
        const res = transitionYouthStartup(ui.game, el.dataset.mode || 'scale-big');
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'set-dream-career':
      if (ui.game) {
        const res = setDreamCareer(ui.game, el.dataset.id);
        playTone('click');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'take-tms':
      if (ui.game) {
        const res = takeTmsExam(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'second-chance':
      if (ui.game) {
        const res = startSecondChanceSchool(ui.game, el.dataset.degree || 'abitur');
        playTone(res.ok ? 'action' : 'warn');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'start-career-edu':
      if (ui.game) {
        const res = startCareerEducation(ui.game, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'edu-act':
      if (ui.game) {
        const res = doEducationAction(ui.game, el.dataset.type);
        playTone(res.ok ? (res.confetti ? 'win' : 'action') : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'start-career-job':
      if (ui.game) {
        const res = startCareerJob(ui.game, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'promote-career-job':
      if (ui.game) {
        const res = promoteCareerJob(ui.game);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'launch-big-co':
      if (ui.game) {
        const res = launchBigCompanyFromLifecycle(ui.game, el.dataset.id, '', Number(el.dataset.invest || 2500));
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'life-wellness':
      if (ui.game) {
        const res = doLifeWellnessAction(ui.game, el.dataset.type);
        playTone(res.ok ? (res.confetti ? 'win' : 'action') : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'toggle-civic':
      if (ui.game) {
        const res = toggleCivicRole(ui.game, el.dataset.id);
        playTone(res.ok ? 'action' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'enter-retirement':
      if (ui.game) {
        const res = enterRetirement(ui.game, el.dataset.succ || 'none');
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'finish-life-legacy':
      if (ui.game) {
        const res = finishLifeLegacy(ui.game);
        if (!res.ok) showToast(res.message);
        else {
          playTone('win');
          spawnConfetti();
          clearSavedGame();
          ui.screen = 'gameover';
          await submitScoreOnce();
        }
        render();
      }
      break;
    case 'fast-forward':
      if (ui.game) {
        const months = Number(el.dataset.months || 3);
        const engBefore = snapshotForEngagement(ui.game);
        const res = advanceMonthsBatch(ui.game, months);
        const engReport = processEngagementAfterMonth(ui.game, engBefore);
        saveGame();
        if (res.gameOver) {
          playTone('warn');
          clearSavedGame();
          ui.screen = 'gameover';
          await submitScoreOnce();
        } else {
          playTone('month');
          const engTxt = applyEngagementEffects(engReport);
          const yrsLabel = res.monthsAdvanced >= 12 && res.monthsAdvanced % 12 === 0
            ? `+${res.monthsAdvanced / 12} ${res.monthsAdvanced === 12 ? 'Jahr' : 'Jahre'}`
            : `+${res.monthsAdvanced} Mon.`;
          const ageTxt = ` · 🎂 ${getFounderAgeYears(ui.game)} J.${engTxt}`;
          showToast(
            res.stoppedForEvent
              ? `⏩ ${yrsLabel} (gestoppt für wichtiges Ereignis!)${ageTxt}`
              : `⏩ ${yrsLabel} vorgespult (Monat ${ui.game.month}${ageTxt})!`
          );
        }
        render();
      }
      break;
    case 'retrain-course':
      if (ui.game) {
        const res = performRetraining(ui.game, el.dataset.course);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'take-fortbildung':
      if (ui.game) {
        const res = performFortbildung(ui.game, el.dataset.fb);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'switch-sector':
      if (ui.game) {
        const res = switchSectorWithQualification(ui.game, el.dataset.idea);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'illness-treat':
      if (ui.game) {
        const cost = 1200;
        if (ui.game.privateLife.savings >= cost) ui.game.privateLife.savings -= cost;
        else ui.game.cash = Math.max(0, ui.game.cash - cost);
        if (ui.game.lifecycle?.enabled) ui.game.lifecycle.health = Math.min(100, (ui.game.lifecycle.health || 25) + 32);
        if (ui.game.privateLife?.deep) ui.game.privateLife.deep.stress = Math.max(10, (ui.game.privateLife.deep.stress || 80) - 38);
        ui.game.pendingIllnessChoice = null;
        playTone('win');
        showToast('🩺 Intensiv-Therapie erfolgreich! Gesundheit stabilisiert (+32 %).');
        saveGame();
        render();
      }
      break;
    case 'illness-play-child':
    case 'play-as-child-gameover': {
      if (ui.game) {
        playTone('win');
        const prev = ui.game;
        const mPrev = computeMetrics(prev);
        const roster = ensureChildrenRoster(prev);
        const child = roster[0];
        const nextGen = (prev.lifecycle?.generation || 1) + 1;
        recordFamilyTreeMember(prev, ui.dynasty, undefined, saveDynasty);
        const nextStartYear = getCalendarYear(prev);
        const prevVictoryGoal = prev.engagement?.victoryGoal || 'sandbox';
        const heirBonuses = getHeirInheritanceBonuses(prev);
        const heirName = child?.name || prev.lifecycle?.childrenProfiles?.[0]?.name || `${prev.founderName} Jr.`;
        const isDead = action === 'play-as-child-gameover';
        const parentLegacy = buildParentLegacyFromState(prev, mPrev, isDead);
        const startYouthCash = Math.max(500, 800 + (heirBonuses.extraSavings || 0));
        ui.game = createNewGame({
          mode: prev.mode,
          founderName: heirName,
          archetypeId: prev.archetypeId,
          groupCode: prev.groupCode,
          ultimateLifePath: true,
          lifecycleDifficulty: prev.lifecycle?.difficulty || 'realistic',
          generation: nextGen,
          carryWealth: startYouthCash,
          parentLegacy,
          familyLegacyNote: `Du spielst jetzt als ${heirName} (Gen. ${nextGen})! Das Eltern-Erbe geht erst nach dem Tod beider Eltern über.`
        });
        initEngagement(ui.game);
        ui.game.engagement.startYear = nextStartYear;
        ui.game.engagement.victoryGoal = prevVictoryGoal;
        if (heirBonuses.extraKnowledge) ui.game.knowledge = (ui.game.knowledge || 0) + heirBonuses.extraKnowledge;
        if (heirBonuses.extraFame) ui.game.engagement.fame = (ui.game.engagement.fame || 0) + heirBonuses.extraFame;
        applyDynastyBonusesToNewGame(ui.game, ui.dynasty);
        ui.scoreSubmitted = false;
        ui.screen = 'play';
        saveGame();
        spawnConfetti();
        showToast(`👶 Generation ${nextGen}: Du spielst jetzt als ${heirName} weiter!`);
        render();
      }
      break;
    }
    case 'end-month':
      if (ui.game) {
        // Aktuelle Seite bleibt erhalten, damit man auf jeder Ansicht nahtlos den Monat abschließen kann!
        const engBefore = snapshotForEngagement(ui.game);
        const res = advanceMonth(ui.game);
        const engReport = processEngagementAfterMonth(ui.game, engBefore);
        saveGame();
        if (res.gameOver) {
          playTone('warn');
          clearSavedGame();
          ui.screen = 'gameover';
          await submitScoreOnce();
        } else {
          playTone('month', ui.game.engagement?.streak || 0);
          const ageTxt = ui.game.lifecycle?.enabled ? ` · 🎂 ${formatAgeLabel(ui.game.lifecycle.ageMonths)}` : '';
          const engTxt = applyEngagementEffects(engReport);
          showToast(`🗓️ Monat ${ui.game.month} gestartet${ageTxt}${engTxt}!`);
        }
        render();
      }
      break;
    case 'resolve-event':
      if (ui.game) {
        const res = resolveWorldEvent(ui.game, Number(el.dataset.idx));
        saveGame();
        if (res.gameOver) {
          playTone('warn');
          clearSavedGame();
          ui.screen = 'gameover';
          await submitScoreOnce();
        } else {
          if (res.gambleWin === true) {
            playTone('win');
            spawnConfetti();
          } else if (res.gambleWin === false) {
            playTone('warn');
            shakeScreen();
          } else playTone('action');
          showToast(res.text);
        }
        render();
      }
      break;
    case 'trigger-exit':
      if (ui.game) {
        const res = triggerCompanyExit(ui.game);
        if (!res.ok) showToast(res.message);
        else {
          playTone('win');
          spawnConfetti();
          clearSavedGame();
          ui.screen = 'gameover';
          await submitScoreOnce();
        }
        render();
      }
      break;
    case 'open-lex':
      ui.glossaryKey = el.dataset.key || 'startup';
      ui.modal = 'glossary';
      render();
      break;
    case 'open-modal':
      ui.modal = el.dataset.modal;
      if (ui.modal === 'strategy' && ui.game && markEngagementFlag(ui.game, 'strategy')) {
        spawnFloatText('🃏 Startziel geschafft! +300 €', 'goal');
        saveGame();
      }
      render();
      break;
    case 'craft-op':
      if (ui.game) {
        const res = performCraftOpAction(ui.game, el.dataset.op);
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else { if (res.confetti) { playTone('win'); spawnConfetti(); } else playTone('action'); saveGame(); showToast(res.message); render(); }
      }
      break;
    case 'bitlife-act':
      if (ui.game) {
        const res = performBitlifeAction(ui.game, el.dataset.op, el.dataset.arg);
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else { if (res.confetti) { playTone('win'); spawnConfetti(); } else playTone('action'); saveGame(); showToast(res.message); render(); }
      }
      break;
    case 'switch-legal-form':
      if (ui.game) {
        const res = switchLegalForm(ui.game, el.dataset.form);
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else { playTone('win'); spawnConfetti(); saveGame(); showToast(res.message); render(); }
      }
      break;
    case 'tax-office-act':
      if (ui.game) {
        const res = runTaxOfficeAction(ui.game, el.dataset.op);
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else {
          if (el.dataset.op === 'trigger-voluntary-audit') ui.modal = null;
          if (res.confetti) { playTone('win'); spawnConfetti(); } else playTone('action');
          saveGame();
          showToast(res.message);
          render();
        }
      }
      break;
    case 'world-tab':
      ui.worldTab = el.dataset.tab || 'map';
      playTone('click');
      render();
      break;
    case 'world-region': {
      const cid = el.dataset.region || 'de';
      ui.worldRegion = cid;
      const c = WORLD_COUNTRIES.find((x) => x.id === cid) || WORLD_COUNTRIES[0];
      ui.worldCity = c.cities[0]?.id || 'berlin';
      playTone('click');
      render();
      break;
    }
    case 'world-city':
      ui.worldCity = el.dataset.city || 'berlin';
      playTone('click');
      render();
      break;
    case 'world-buy':
      if (ui.game) {
        const res = buyWorldProperty(ui.game, el.dataset.region, el.dataset.type, el.dataset.owner, el.dataset.city);
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else { if (res.confetti) { playTone('win'); spawnConfetti(); } else playTone('action'); saveGame(); showToast(res.message); render(); }
      }
      break;
    case 'world-manage':
      if (ui.game) {
        const res = manageWorldProperty(ui.game, el.dataset.uid, el.dataset.op, el.dataset.build);
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else { if (res.confetti) { playTone('win'); spawnConfetti(); } else playTone('action'); saveGame(); showToast(res.message); render(); }
      }
      break;
    case 'ma-invest':
      if (ui.game) {
        const res = investInCompany(ui.game, el.dataset.id, Number(el.dataset.pct || 10));
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else { if (res.confetti) { playTone('win'); spawnConfetti(); } else playTone('action'); saveGame(); showToast(res.message); render(); }
      }
      break;
    case 'ma-merge':
      if (ui.game) {
        const res = mergeCompany(ui.game, el.dataset.id);
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else { playTone('win'); spawnConfetti(); saveGame(); showToast(res.message); render(); }
      }
      break;
    case 'mega-fund':
      if (ui.game) {
        const res = fundMegaProject(ui.game, el.dataset.id);
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else { playTone('win'); spawnConfetti(); saveGame(); showToast(res.message); render(); }
      }
      break;
    case 'family-act':
      if (ui.game) {
        const res = performFamilyInteraction(ui.game, el.dataset.op, ui.dynasty);
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else { if (res.confetti) { playTone('win'); spawnConfetti(); } else playTone('action'); saveGame(); showToast(res.message); render(); }
      }
      break;
    case 'priv-tab':
      ui.privTab = el.dataset.tab || 'home';
      playTone('click');
      render();
      break;
    case 'priv-deep':
      if (ui.game) {
        const res = performPrivateDeepAction(ui.game, el.dataset.op, el.dataset.arg);
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else {
          if (res.confetti) { playTone('win'); spawnConfetti(); } else playTone('action');
          saveGame();
          showToast(res.message);
          render();
        }
      }
      break;
    case 'select-victory-goal':
      ui.setup.victoryGoal = el.dataset.goal || 'sandbox';
      playTone('click');
      render();
      break;
    case 'sector-op':
      if (ui.game) {
        const res = performSectorOpAction(ui.game, el.dataset.op);
        if (!res.ok) {
          playTone('warn');
          showToast(res.message);
        } else {
          if (res.confetti) { playTone('win'); spawnConfetti(); } else playTone('action');
          saveGame();
          showToast(res.message);
          render();
        }
      }
      break;
    case 'recover-safe':
      ui.modal = null;
      ui.showNovaModal = false;
      ui.lastCrash = null;
      if (ui.game) {
        ui.game.pendingEventModal = null;
        ui.game.pendingInvestorModal = null;
        ui.game.view = ui.game.lifecycle?.enabled && !ui.game.lifecycle.hasBigCompany ? 'life-hub' : 'tower';
        ui.screen = 'play';
        saveGame();
      } else {
        ui.screen = 'start';
      }
      showToast('🛡️ Sicher wiederhergestellt!');
      render();
      break;
    case 'copy-crash-report': {
      const rep = ui.lastCrash || getCrashLog()[0];
      const txt = formatCrashReportForChat(rep);
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(txt).catch(() => {});
      showToast('📋 Fehlerbericht kopiert — füge ihn direkt im Chat ein!');
      break;
    }
    case 'hard-reload':
      try {
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map((k) => caches.delete(k)));
        }
        if ('serviceWorker' in navigator) {
          const regs = await navigator.serviceWorker.getRegistrations();
          await Promise.all(regs.map((r) => r.unregister()));
        }
      } catch {}
      location.reload();
      break;
    case 'dismiss-crash':
      ui.lastCrash = null;
      render();
      break;
    case 'clear-crash-log':
      clearCrashLog();
      ui.lastCrash = null;
      showToast('🧹 Fehlerprotokoll geleert.');
      render();
      break;
    case 'dismiss-welcome':
      ui.welcomeBack = null;
      render();
      break;
    case 'buy-legacy': {
      const res = buyLegacyUpgrade(ui.dynasty, el.dataset.upgrade);
      if (!res.ok) {
        playTone('warn');
        showToast(res.message);
      } else {
        playTone('win');
        spawnConfetti();
        showToast(`✨ Vermächtnis „${res.upgrade.name}“ dauerhaft freigeschaltet!`);
        render();
      }
      break;
    }
    case 'start-weekly-challenge': {
      const wc = getWeeklyChallenge();
      playTone('win');
      ui.game = createNewGame({
        mode: wc.mode || 'ceo',
        ultimateLifePath: Boolean(wc.ultimateLifePath),
        turnaroundMode: Boolean(wc.turnaroundMode),
        founderName: ui.setup.founderName || 'Gründer:in',
        companyName: `${ui.setup.companyName || 'GründerWerk'} (${wc.code})`,
        ideaId: wc.ideaId,
        archetypeId: ui.setup.archetypeId || 'visionary',
        groupCode: wc.code
      });
      initEngagement(ui.game);
      applyDynastyBonusesToNewGame(ui.game, ui.dynasty);
      ui.welcomeBack = null;
      ui.lastEarnedLegacy = 0;
      ui.scoreSubmitted = false;
      ui.screen = 'play';
      saveGame();
      showToast(`⚔️ Wöchentliche Herausforderung ${wc.code}: ${wc.title}!`);
      render();
      break;
    }
    case 'download-career-card':
      if (ui.game) {
        const dip = buildFounderDiploma(ui.game);
        const url = renderCareerCardDataUrl(ui.game, dip);
        if (url) {
          const a = document.createElement('a');
          a.href = url;
          a.download = `gruenderwerk-${(ui.game.companyName || 'karte').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
          a.click();
          playTone('win');
          showToast('📸 Lebenslauf-Karte als PNG gespeichert!');
        }
      }
      break;
    case 'copy-career-text':
      if (ui.game) {
        const dip = buildFounderDiploma(ui.game);
        const txt = buildShareSummaryText(ui.game, dip);
        if (navigator.clipboard?.writeText) navigator.clipboard.writeText(txt).catch(() => {});
        playTone('action');
        showToast('📋 Lebenslauf-Bilanz in die Zwischenablage kopiert!');
      }
      break;
    case 'buy-perk':
      if (ui.game) {
        const res = buyPerkWithFame(ui.game, el.dataset.perk);
        if (!res.ok) {
          playTone('warn');
          showToast(res.message);
        } else {
          saveGame();
          if (res.newSynergy) {
            playTone('win');
            spawnConfetti();
            spawnFloatText(`⚡ Synergie aktiv: ${res.newSynergy.name}!`, 'goal');
            showToast(`🃏 ${res.perk.name} geholt · ⚡ Synergie „${res.newSynergy.name}“ aktiviert!`);
          } else {
            playTone('action');
            spawnFloatText(`🃏 ${res.perk.name} aktiv!`, 'gain');
            showToast(`🃏 Perk „${res.perk.name}“ freigeschaltet!`);
          }
          render();
        }
      }
      break;
    case 'open-leaderboard':
      ui.lbFilter = 'global';
      await fetchLeaderboard('');
      ui.modal = 'leaderboard';
      render();
      break;
    case 'lb-filter': {
      ui.lbFilter = el.dataset.filter || 'global';
      const code = ui.lbFilter === 'weekly' ? getWeeklyChallenge().code : ui.lbFilter === 'group' ? (ui.game?.groupCode || ui.setup.groupCode || '') : '';
      await fetchLeaderboard(code);
      render();
      break;
    }
    case 'submit-live-score':
      if (ui.game) {
        await submitScoreOnce(true);
        const code = ui.lbFilter === 'weekly' ? getWeeklyChallenge().code : ui.lbFilter === 'group' ? (ui.game?.groupCode || '') : '';
        await fetchLeaderboard(code);
        playTone('win');
        spawnConfetti();
        showToast('🏆 Dein aktueller Stand wurde in die Bestenliste eingetragen!');
        render();
      }
      break;
    case 'claim-flash-deal':
      if (ui.game) {
        const res = claimFlashDeal(ui.game);
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else { playTone('win'); spawnConfetti(); saveGame(); showToast(res.message); render(); }
      }
      break;
    case 'mp-save-server': {
      const val = (document.getElementById('mp-server-url')?.value || '').trim();
      ui.mp.serverUrl = val;
      try { localStorage.setItem(MP_SERVER_KEY, val); } catch {}
      showToast(val ? `🌐 Server-URL gesetzt: ${val}` : '🌐 Standard-Server aktiv.');
      await syncMpProfile();
      render();
      break;
    }
    case 'quick-start-now':
      playTone('win');
      startGameFromSetup(false);
      render();
      break;
    case 'copy-seed': {
      const seed = ui.game?.groupCode || ui.game?.seedBase || 'GRW-SEED';
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(String(seed)).catch(() => {});
      playTone('action');
      showToast(`🎲 Spiel-Seed „${seed}“ kopiert — teile ihn für identische Duelle!`);
      break;
    }
    case 'mp45-act':
      if (ui.game) {
        const act = el.dataset.act;
        let res = { ok: false, message: 'Unbekannt.' };
        if (act === 'insurance') res = toggleInsurance(ui.game);
        else if (act === 'esop') res = activateEsop(ui.game);
        else if (act === 'autopilot') res = toggleAutopilot(ui.game);
        else if (act === 'takeover') res = executeHostileTakeover(ui.game);
        else if (act === 'risk-deal') res = runHighRiskDeal(ui.game);
        else if (act === 'weekly') res = claimWeeklyMission(ui.game, ui.dynasty, saveDynasty);
        else if (act === 'subsidiary') {
          const sid = document.getElementById('mp45-sub-idea')?.value || STARTUP_IDEAS[0].id;
          res = foundSubsidiary(ui.game, sid);
        }
        if (!res.ok) { playTone('warn'); showToast(res.message); }
        else {
          if (res.confetti) { playTone('win'); spawnConfetti(); }
          else if (res.win === false) { playTone('warn'); shakeScreen(); }
          else playTone('action');
          saveGame();
          showToast(res.message);
          render();
        }
      }
      break;
    case 'import-backup': {
      const inp = document.createElement('input');
      inp.type = 'file';
      inp.accept = 'application/json';
      inp.onchange = async () => {
        const f = inp.files?.[0];
        if (!f) return;
        try {
          const parsed = JSON.parse(await f.text());
          if (parsed.dynasty) { ui.dynasty = parsed.dynasty; saveDynasty(ui.dynasty); }
          if (parsed.game && parsed.game.companyName) {
            ui.game = ensureV6State(parsed.game);
            initEngagement(ui.game);
            ui.screen = ui.game.gameOver ? 'gameover' : 'play';
            saveGame();
          }
          ui.modal = null;
          playTone('win');
          showToast('📥 Backup erfolgreich wiederhergestellt!');
          render();
        } catch {
          playTone('warn');
          showToast('⚠️ Ungültige Backup-Datei.');
        }
      };
      inp.click();
      break;
    }
    case 'export-backup': {
      const payload = JSON.stringify({ exportedAt: new Date().toISOString(), version: CURRENT_APP_VERSION, game: ui.game, dynasty: ui.dynasty }, null, 2);
      const blob = new Blob([payload], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `gruenderwerk-backup-v${CURRENT_APP_VERSION}.json`;
      a.click();
      playTone('action');
      showToast('💾 Spielstand & Dynastie als JSON-Backup gespeichert!');
      break;
    }
    case 'toggle-ui-mode': {
      if (!ui.game) break;
      const v22 = ensureV22State(ui.game);
      v22.uiMode = v22.uiMode === 'pro' ? 'beginner' : 'pro';
      saveGame();
      playTone('click');
      showToast(v22.uiMode === 'pro' ? '⚡ Profi-Ansicht aktiv — alle Experten-Menüs sind sichtbar!' : '🌱 Einsteiger-Modus aktiv — übersichtlich & ohne Reizüberflutung!');
      render();
      break;
    }
    case 'toggle-plain-mode': {
      if (!ui.game) break;
      const v22 = ensureV22State(ui.game);
      v22.plainLanguage = !v22.plainLanguage;
      saveGame();
      playTone('click');
      showToast(v22.plainLanguage ? '📖 Klartext-Sprache AN (ohne Finanzchinesisch)!' : '📊 BWL-Fachbegriffe aktiviert.');
      render();
      break;
    }
    case 'toggle-nora-autopilot': {
      if (!ui.game) break;
      const v22 = ensureV22State(ui.game);
      v22.noraTaxAutopilot = !v22.noraTaxAutopilot;
      saveGame();
      playTone('click');
      showToast(v22.noraTaxAutopilot ? '🤖 Nora-Steuer-Autopilot AN — Nora optimiert automatisch für dich!' : '🤖 Nora-Steuer-Autopilot AUS.');
      render();
      break;
    }
    case 'start-tutorial': {
      if (!ui.game) break;
      const v22 = ensureV22State(ui.game);
      v22.tutorial.step = 0;
      v22.tutorial.active = true;
      ui.modal = 'tutorial';
      playTone('click');
      render();
      break;
    }
    case 'dismiss-tutorial-offer': {
      if (!ui.game) break;
      const v22 = ensureV22State(ui.game);
      v22.tutorial.dismissed = true;
      saveGame();
      playTone('click');
      showToast('🚀 Direkt los! Du kannst das Tutorial jederzeit oben über 🎓 starten.');
      render();
      break;
    }
    case 'tutorial-next': {
      if (!ui.game) break;
      const v22 = ensureV22State(ui.game);
      v22.tutorial.step = Math.min(TUTORIAL_STEPS.length - 1, (v22.tutorial.step || 0) + 1);
      playTone('click');
      render();
      break;
    }
    case 'tutorial-prev': {
      if (!ui.game) break;
      const v22 = ensureV22State(ui.game);
      v22.tutorial.step = Math.max(0, (v22.tutorial.step || 0) - 1);
      playTone('click');
      render();
      break;
    }
    case 'tutorial-finish': {
      if (!ui.game) break;
      const v22 = ensureV22State(ui.game);
      v22.tutorial.active = false;
      v22.tutorial.completed = true;
      v22.tutorial.dismissed = true;
      ui.modal = null;
      saveGame();
      playTone('win');
      showToast('🎓 Tutorial abgeschlossen — dein Roter Faden begleitet dich oben weiter!');
      render();
      break;
    }
    case 'story-jump': {
      if (!ui.game) break;
      const ch = STORY_CHAPTERS.find((c) => c.id === el.dataset.chapter);
      if (!ch) break;
      if (ch.jump?.modal) {
        ui.modal = ch.jump.modal;
      } else if (ch.jump?.view) {
        ui.modal = null;
        ui.game.view = ch.jump.view;
      }
      playTone('click');
      render();
      break;
    }
    case 'claim-story-chapter': {
      if (!ui.game) break;
      const mNow = computeMetrics(ui.game);
      const res = claimStoryChapter(ui.game, mNow, el.dataset.chapter);
      if (res.ok) {
        saveGame();
        playTone('win');
        spawnConfetti();
        showToast(res.message);
      } else {
        playTone('warn');
        showToast(res.message);
      }
      render();
      break;
    }
    case 'rival-attack': {
      if (!ui.game) break;
      const res = runRivalAttack(ui.game, el.dataset.rival, el.dataset.attack);
      if (res.ok) {
        saveGame();
        playTone(res.won ? 'win' : 'warn');
        if (res.won) spawnConfetti();
        showToast(res.message);
      } else {
        playTone('warn');
        showToast(res.message);
      }
      render();
      break;
    }
    case 'rival-defend': {
      if (!ui.game) break;
      const res = activateRivalDefense(ui.game, el.dataset.defense);
      if (res.ok) {
        saveGame();
        playTone('win');
        showToast(res.message);
      } else {
        playTone('warn');
        showToast(res.message);
      }
      render();
      break;
    }
    case 'guild-join': {
      if (!ui.game) break;
      const res = joinGuild(ui.game, el.dataset.guild);
      if (res.ok) {
        saveGame();
        playTone('win');
        spawnConfetti();
        showToast(res.message);
      } else {
        playTone('warn');
        showToast(res.message);
      }
      render();
      break;
    }
    case 'guild-contribute': {
      if (!ui.game) break;
      const res = contributeGuildProject(ui.game);
      if (res.ok) {
        saveGame();
        playTone('win');
        if (res.leveledUp) spawnConfetti();
        showToast(res.message);
      } else {
        playTone('warn');
        showToast(res.message);
      }
      render();
      break;
    }
    case 'fb-cat': {
      const aInp = document.getElementById('inp-fb-author');
      const tInp = document.getElementById('inp-fb-text');
      if (aInp) ui.feedbackDraft.author = aInp.value;
      if (tInp) ui.feedbackDraft.text = tInp.value;
      ui.feedbackDraft.category = el.dataset.cat || 'extension';
      playTone('click');
      render();
      break;
    }
    case 'fb-rate': {
      const aInp = document.getElementById('inp-fb-author');
      const tInp = document.getElementById('inp-fb-text');
      if (aInp) ui.feedbackDraft.author = aInp.value;
      if (tInp) ui.feedbackDraft.text = tInp.value;
      ui.feedbackDraft.rating = Number(el.dataset.stars || 5);
      playTone('click');
      render();
      break;
    }
    case 'submit-feedback': {
      const author = document.getElementById('inp-fb-author')?.value || ui.feedbackDraft.author || '';
      const text = document.getElementById('inp-fb-text')?.value || ui.feedbackDraft.text || '';
      const ctx = ui.game ? `${ui.game.companyName} · Mon. ${ui.game.month} · ${ui.game.ideaId}` : 'Startbildschirm';
      const saved = saveFeedbackEntry({
        category: ui.feedbackDraft.category,
        rating: ui.feedbackDraft.rating,
        author,
        text,
        version: CURRENT_APP_VERSION,
        context: ctx
      });
      if (!saved.ok) {
        playTone('warn');
        showToast(saved.message);
        break;
      }
      const delivery = await submitFeedbackToServer(saved.entry);
      ui.feedbackDraft = { category: ui.feedbackDraft.category, rating: ui.feedbackDraft.rating, author, text: '' };
      playTone('win');
      spawnConfetti();
      showToast(
        delivery?.ok
          ? '🙏 Vielen Dank! Dein Feedback & Erweiterungs-Vorschlag wurde direkt an uns übermittelt!'
          : '🙏 Danke! Dein Feedback wurde lokal gespeichert (offline — du kannst es auch kopieren oder als .txt exportieren).'
      );
      render();
      break;
    }
    case 'copy-feedback': {
      const author = document.getElementById('inp-fb-author')?.value || ui.feedbackDraft.author || 'Spieler:in';
      const text = document.getElementById('inp-fb-text')?.value || ui.feedbackDraft.text || '';
      const list = loadSubmittedFeedback();
      const target = text.trim().length >= 4
        ? { category: ui.feedbackDraft.category, rating: ui.feedbackDraft.rating, author, text, version: CURRENT_APP_VERSION }
        : list[0];
      if (!target) {
        playTone('warn');
        showToast('Schreibe zuerst dein Feedback oder deinen Vorschlag ins Textfeld!');
        break;
      }
      const formatted = formatFeedbackText(target);
      try {
        await navigator.clipboard.writeText(formatted);
        playTone('action');
        showToast('📋 Feedback-Text kopiert — einfach auf itch.io in die Kommentare einfügen!');
      } catch {
        showToast('Bitte kopiere den Text manuell aus dem Textfeld.');
      }
      break;
    }
    case 'download-feedback': {
      const author = document.getElementById('inp-fb-author')?.value || ui.feedbackDraft.author || 'Spieler:in';
      const text = document.getElementById('inp-fb-text')?.value || ui.feedbackDraft.text || '';
      const list = loadSubmittedFeedback();
      const entries = text.trim().length >= 4
        ? [{ category: ui.feedbackDraft.category, rating: ui.feedbackDraft.rating, author, text, version: CURRENT_APP_VERSION }, ...list]
        : list;
      if (!entries.length) {
        playTone('warn');
        showToast('Noch kein Feedback zum Exportieren vorhanden.');
        break;
      }
      const content = entries.map(formatFeedbackText).join('\n\n==============================\n\n');
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `gruenderwerk-feedback-v${CURRENT_APP_VERSION}.txt`;
      a.click();
      playTone('action');
      showToast('💾 Feedback als .txt-Datei heruntergeladen!');
      break;
    }
    case 'mp-switch-auth':
      ui.mp.authMode = el.dataset.mode === 'register' ? 'register' : 'login';
      ui.mp.error = '';
      render();
      break;
    case 'mp-submit-auth': {
      const username = document.getElementById('mp-auth-user')?.value || '';
      const password = document.getElementById('mp-auth-pw')?.value || '';
      const avatar = document.getElementById('mp-auth-avatar')?.value || '🚀';
      const ep = ui.mp.authMode === 'register' ? '/register' : '/login';
      const res = await mpApi(ep, { method: 'POST', body: JSON.stringify({ username, password, avatar }) });
      if (!res.ok) {
        ui.mp.error = res.error || 'Anmeldung fehlgeschlagen.';
        playTone('warn');
        render();
      } else {
        ui.mp.token = res.token;
        ui.mp.user = res.user;
        ui.mp.error = '';
        try { localStorage.setItem(MP_TOKEN_KEY, res.token); } catch {}
        await syncMpProfile();
        await loadMpMessages('global');
        playTone('win');
        showToast(`🌐 Willkommen, ${res.user.displayName}!`);
        render();
      }
      break;
    }
    case 'mp-logout':
      ui.mp.token = '';
      ui.mp.user = null;
      ui.mp.coops = [];
      ui.mp.messages = [];
      try { localStorage.removeItem(MP_TOKEN_KEY); } catch {}
      showToast('👋 Abgemeldet.');
      render();
      break;
    case 'mp-create-coop': {
      const name = document.getElementById('mp-coop-name')?.value || '';
      const ideaId = document.getElementById('mp-coop-idea')?.value || 'ki-suite';
      const res = await mpApi('/coop/create', { method: 'POST', body: JSON.stringify({ name, ideaId, initialDeposit: 10000 }) });
      if (!res.ok) { ui.mp.error = res.error; playTone('warn'); render(); }
      else {
        ui.mp.error = '';
        await syncMpProfile();
        playTone('win');
        spawnConfetti();
        showToast(`🤝 Koop-Firma „${res.coop.name}“ gegründet! Code: ${res.coop.joinCode}`);
        render();
      }
      break;
    }
    case 'mp-join-coop': {
      const joinCode = document.getElementById('mp-coop-code')?.value || '';
      const res = await mpApi('/coop/join', { method: 'POST', body: JSON.stringify({ joinCode, deposit: 5000 }) });
      if (!res.ok) { ui.mp.error = res.error; playTone('warn'); render(); }
      else {
        ui.mp.error = '';
        await syncMpProfile();
        playTone('win');
        spawnConfetti();
        showToast(`🤝 Du bist „${res.coop.name}“ beigetreten!`);
        render();
      }
      break;
    }
    case 'mp-coop-act': {
      const res = await mpApi('/coop/action', { method: 'POST', body: JSON.stringify({ coopId: el.dataset.coop, action: el.dataset.act, amount: 5000 }) });
      if (!res.ok) { ui.mp.error = res.error; playTone('warn'); render(); }
      else {
        ui.mp.error = '';
        await syncMpProfile();
        playTone('action');
        showToast(`🤝 Koop-Aktion in „${res.coop.name}“ ausgeführt!`);
        render();
      }
      break;
    }
    case 'mp-open-coop-chat':
      ui.modal = null;
      if (ui.game) {
        if (!ui.game.smartphone?.isOpen) toggleSmartphoneOpen(ui.game);
        switchSmartphoneApp(ui.game, 'mpchat');
        await loadMpMessages(`coop:${el.dataset.coop}`);
        saveGame();
        render();
      }
      break;
    case 'mp-select-channel':
      await loadMpMessages(el.dataset.channel || 'global');
      break;
    case 'mp-refresh-chat':
      await syncMpProfile();
      await loadMpMessages(ui.mp.activeChannel || 'global');
      break;
    case 'mp-send-msg': {
      const inp = document.getElementById('mp-chat-input');
      const text = inp?.value || '';
      if (!text.trim()) break;
      const res = await mpApi('/messages', { method: 'POST', body: JSON.stringify({ channel: ui.mp.activeChannel || 'global', text }) });
      if (res.ok) {
        if (inp) inp.value = '';
        await loadMpMessages(ui.mp.activeChannel || 'global');
        playTone('click');
      } else {
        showToast(res.error || 'Senden fehlgeschlagen.');
      }
      break;
    }
    case 'open-update-modal':
      playTone('click');
      ui.modal = 'update';
      render();
      checkForAppUpdates(false);
      break;
    case 'check-update':
      playTone('click');
      await checkForAppUpdates(false);
      break;
    case 'apply-update':
      playTone('action');
      await applyAppUpdate();
      break;
    case 'copy-update-cmd':
      try {
        await navigator.clipboard.writeText(ui.update.updateCommand);
        playTone('action');
        showToast('📋 Update-Befehl in die Zwischenablage kopiert!');
      } catch {
        showToast(`Befehl: ${ui.update.updateCommand}`);
      }
      render();
      break;
    case 'toggle-phone':
      if (ui.game) {
        playTone('click');
        toggleSmartphoneOpen(ui.game);
        if (ui.game.smartphone?.isOpen && markEngagementFlag(ui.game, 'phone')) {
          spawnFloatText('📱 Startziel geschafft! +300 €', 'goal');
        }
        saveGame();
        render();
      }
      break;
    case 'phone-app':
      if (ui.game) {
        playTone('click');
        switchSmartphoneApp(ui.game, el.dataset.app || 'home');
        saveGame();
        render();
      }
      break;
    case 'toggle-phone-night':
      if (ui.game) {
        playTone('click');
        const res = togglePhoneNightMode(ui.game);
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'phone-select-contact':
      if (ui.game) {
        playTone('click');
        switchSmartphoneApp(ui.game, 'chat', el.dataset.id);
        saveGame();
        render();
      }
      break;
    case 'phone-contact-act':
      if (ui.game) {
        const res = interactPhoneContact(ui.game, el.dataset.id, el.dataset.type || 'call');
        playTone(res.ok ? (res.confetti ? 'win' : 'action') : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'phone-scam':
      if (ui.game) {
        const res = resolvePhoneChatPrompt(ui.game, el.dataset.choice);
        playTone(res.confetti ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'phone-post':
      if (ui.game) {
        const res = publishSocialPost(ui.game, el.dataset.id, el.dataset.promo === 'true');
        playTone(res.ok ? (res.confetti ? 'win' : 'action') : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'phone-sponsor':
      if (ui.game) {
        const res = resolveSponsorDeal(ui.game, el.dataset.accept === 'true');
        playTone(res.confetti ? 'win' : 'action');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'phone-hustle':
      if (ui.game) {
        const res = runOnlineHustleAction(ui.game, el.dataset.mode, el.dataset.id);
        playTone(res.ok ? (res.confetti ? 'win' : 'action') : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'phone-buy':
      if (ui.game) {
        const res = buySmartphoneOrGear(ui.game, el.dataset.kind, el.dataset.id);
        playTone(res.ok ? 'win' : 'warn');
        if (res.confetti) spawnConfetti();
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'phone-depot':
      if (ui.game) {
        const res = manageNeoDepot(ui.game, el.dataset.type, el.dataset.asset, Number(el.dataset.amt || 0));
        playTone(res.ok ? 'action' : 'warn');
        showToast(res.message);
        saveGame();
        render();
      }
      break;
    case 'close-modal':
      ui.modal = null;
      render();
      break;
    case 'toggle-sound':
      toggleSound();
      render();
      break;
    case 'go-home':
      saveGame();
      ui.screen = 'start';
      render();
      break;
    case 'restart-fresh':
      ui.screen = 'start';
      render();
      break;
  }
  } catch (err) {
    const rep = recordCrashReport({
      kind: 'action-crash',
      version: CURRENT_APP_VERSION,
      screen: ui.screen,
      view: ui.game?.view || '',
      action: act,
      message: err?.message || String(err),
      stack: err?.stack || ''
    });
    ui.lastCrash = rep;
    showToast(`🛡️ Aktion „${act}“ abgefangen — Bericht protokolliert.`);
    try { render(); } catch {}
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    ui.showNovaModal = false;
    ui.showQuitConfirmModal = false;
    ui.selectedEmpId = null;
    ui.inspectContractDeal = null;
    ui.modal = null;
    if (ui.game?.smartphone?.isOpen) ui.game.smartphone.isOpen = false;
    render();
    return;
  }
  if (e.key === 'Enter' || e.key === ' ') {
    const active = document.activeElement;
    if (active && active.matches('[role="button"][data-action]')) {
      e.preventDefault();
      active.click();
    }
  }
});

render();

// ==================== TASTATUR-SHORTCUTS (FLOW) ====================
document.addEventListener('keydown', (e) => {
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (['1', '2', '3', '4'].includes(e.key) && ui.screen === 'play' && ui.game && !ui.modal && !ui.game.pendingEventModal) {
    const btns = document.querySelectorAll('.topbar-segments .seg-btn');
    const target = btns[Number(e.key) - 1];
    if (target) target.click();
  }
});
