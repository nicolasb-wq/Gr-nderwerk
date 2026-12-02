// Phase D: Dynastie & Hall of Fame, Vermächtnis-Perks, Sammelalbum mit sichtbaren Lücken,
// Saison-Events, Wöchentliche Herausforderung, Rückkehr-Begrüßung & Lebenslauf-Karte.
import { computeMetrics } from './engine.js';
import { PERK_CATALOG, COMPANY_PHASES, getActiveSynergies } from './progression.js';
import { STARTUP_IDEAS } from './data.js';

const DYNASTY_KEY = 'gruenderwerk_dynasty_v1';

// ==================== VERMÄCHTNIS-SHOP (ROGUE-LITE META-PROGRESSION) ====================
export const LEGACY_UPGRADES = [
  { id: 'leg_cash', icon: '💰', name: 'Familien-Startkapital', cost: 20, desc: '+5.000 € Startguthaben in jedem neuen Spiel.', apply: (s) => { s.cash += 5000; } },
  { id: 'leg_fame', icon: '🏆', name: 'Bekannter Nachname', cost: 25, desc: '+25 Start-Ruhm für dein Perk-Deck.', apply: (s) => { s.engagement.fame = (s.engagement.fame || 0) + 25; } },
  { id: 'leg_knowledge', icon: '📚', name: 'Gründer-Bibliothek', cost: 20, desc: '+3 Start-Wissen von Tag 1.', apply: (s) => { s.knowledge = (s.knowledge || 0) + 3; } },
  { id: 'leg_hype', icon: '📣', name: 'Medien-Kontakte', cost: 30, desc: '+12 Start-Hype & +10 Interessenten.', apply: (s) => { s.hype = Math.min(100, (s.hype || 0) + 12); s.demandFunnel = (s.demandFunnel || 0) + 10; } },
  { id: 'leg_perk', icon: '🦊', name: 'Vererbte Sparsamkeit', cost: 40, desc: 'Startet direkt mit dem Perk „Kosten-Fuchs“.', apply: (s) => { s.engagement.perks ||= []; if (!s.engagement.perks.includes('cost_fox')) s.engagement.perks.push('cost_fox'); } },
  { id: 'leg_mentor', icon: '🧓', name: 'Mentor-Empfehlung', cost: 35, desc: 'Mentorin Katja startet mit +20 Vertrauen.', apply: (s) => { if (s.engagement?.mentor) s.engagement.mentor.trust = Math.min(100, (s.engagement.mentor.trust || 50) + 20); } }
];

// ==================== SAMMELALBUM (TROPHÄEN) ====================
export const ALBUM_TROPHIES = [
  { id: 'tr_first_month', icon: '🗓️', name: 'Erster Schritt', hint: 'Schließe deinen ersten Monat ab.' },
  { id: 'tr_100k', icon: '💵', name: 'Sechsstellig', hint: 'Erreiche 100.000 € Gesamtvermögen.' },
  { id: 'tr_1m', icon: '💎', name: 'Millionär:in', hint: 'Erreiche 1.000.000 € Gesamtvermögen.' },
  { id: 'tr_streak6', icon: '🔥', name: 'Unaufhaltsam', hint: '6 Monate in Folge im Plus.' },
  { id: 'tr_synergy1', icon: '⚡', name: 'Erste Synergie', hint: 'Aktiviere deine erste Perk-Synergie.' },
  { id: 'tr_synergy3', icon: '🌟', name: 'Kombo-Meister:in', hint: '3 Synergien gleichzeitig aktiv.' },
  { id: 'tr_rival', icon: '👑', name: 'Marktführer:in', hint: 'Überhole deinen Rivalen bei den Kunden.' },
  { id: 'tr_fear', icon: '🛡️', name: 'Furchtlos', hint: 'Überwinde eine Angst deiner Figur.' },
  { id: 'tr_corp', icon: '🏛️', name: 'Konzern-Spitze', hint: 'Erreiche Phase 4 (Konzern).' },
  { id: 'tr_season', icon: '🎄', name: 'Saison-Profi', hint: 'Erlebe ein Saison-Event.' }
];

// ==================== SAISON-EVENTS (ALTERS- & PHASENABHÄNGIG) ====================
const SEASON_EVENTS_COMPANY = {
  spring: {
    id: 'season-spring',
    emoji: '🌸',
    category: 'Saison-Event · Frühling',
    title: 'Große Gründermesse im Frühling!',
    description: 'Die Branche trifft sich zur Frühjahrsmesse. Investoren, Presse und Neukunden sind vor Ort.',
    choices: [
      { label: '🎪 Messestand buchen (-2.000 €)', text: 'Voller Stand! Du knüpfst wertvolle Kontakte und gewinnst Neukunden.', fx: { cash: -2000, hype: 10, funnelAdd: 22, fame: 12 } },
      { label: '🎤 Spontan beim Pitch-Slam antreten (Risiko)', gamble: { chance: 0.6,
        win: { text: 'Stehende Ovationen! Du gewinnst den Publikumspreis (+3.000 €).', fx: { cash: 3000, hype: 14, fame: 18 } },
        lose: { text: 'Die Technik streikt kurz, aber du sammelst wertvolle Erfahrung.', fx: { knowledge: 2, hype: -2 } } } }
    ]
  },
  summer: {
    id: 'season-summer',
    emoji: '☀️',
    category: 'Saison-Event · Sommer',
    title: 'Sommerloch oder Team-Sommerfest?',
    description: 'Draußen hat es 32 °C — viele Kunden sind im Urlaub, aber die Stimmung im Team ist entspannt.',
    choices: [
      { label: '🍦 Team- & Kunden-Sommerfest (-1.200 €)', text: 'Unvergesslicher Abend! Zufriedenheit und Loyalität steigen spürbar.', fx: { cash: -1200, happiness: 12, hype: 6, fame: 10 } },
      { label: '⚡ Sommer-Sonderaktion starten', text: 'Du füllst das Sommerloch geschickt mit frischer Nachfrage.', fx: { funnelAdd: 16, knowledge: 1, fame: 6 } }
    ]
  },
  autumn: {
    id: 'season-autumn',
    emoji: '🍂',
    category: 'Saison-Event · Herbst',
    title: 'Herbst-Konferenz & Budgetplanung',
    description: 'Im Herbst entscheiden Firmen über ihre Budgets fürs nächste Jahr. Eine starke Chance!',
    choices: [
      { label: '📊 Profi-Präsentation vorbereiten (-1.500 €)', text: 'Deine Zahlen sitzen! Neue Aufträge und hohes Vertrauen sind sicher.', fx: { cash: -1500, customersAdd: 6, knowledge: 2, fame: 12 } },
      { label: '🤝 Bestandskunden persönlich anrufen', text: 'Deine Stammkunden freuen sich über die Wertschätzung.', fx: { happiness: 6, hype: 5, fame: 8 } }
    ]
  },
  winter: {
    id: 'season-winter',
    emoji: '❄️',
    category: 'Saison-Event · Winter',
    title: 'Weihnachtsgeschäft & Jahresendspurt!',
    description: 'Die umsatzstärkste Zeit des Jahres steht vor der Tür. Wie nutzt du den Dezember?',
    choices: [
      { label: '🎁 Große Weihnachtskampagne (Risiko)', gamble: { chance: 0.65,
        win: { text: 'Rekord-Dezember! Die Kasse klingelt und dein Name ist überall.', fx: { cash: 6000, hype: 12, fame: 18 } },
        lose: { text: 'Die Lieferkette klemmt — immerhin bleibt etwas Extra-Aufmerksamkeit.', fx: { cash: -1500, hype: 4 } } } },
      { label: '🎄 Dankeschön-Bonus & ruhiger Ausklang', text: 'Alle starten erholt und motiviert ins neue Jahr.', fx: { happiness: 14, fame: 10 } }
    ]
  }
};

const SEASON_EVENTS_YOUTH = {
  spring: {
    id: 'season-spring-youth',
    emoji: '🌸',
    category: 'Saison-Event · Frühling (Schulzeit)',
    title: 'Schulfest & Frühlings-Projektwoche!',
    description: 'Die ganze Schule feiert den Frühling. Wofür entscheidest du dich?',
    choices: [
      { label: '🧁 Kuchen- & Waffelstand mit Freunden (+55 €)', text: 'Alle Waffeln ausverkauft! Du teilst dir den Gewinn mit deinen Freunden.', fx: { savings: 55, happiness: 6, fame: 5 } },
      { label: '💡 Technik- & Projekt-AG präsentieren', text: 'Die Lehrer sind beeindruckt! Deine Noten und dein Wissen steigen.', fx: { gradesDelta: -0.15, knowledge: 2, trust: 5, fame: 8 } }
    ]
  },
  summer: {
    id: 'season-summer-youth',
    emoji: '☀️',
    category: 'Saison-Event · Sommerferien!',
    title: 'Endlich Sommerferien — was machst du mit deinen Freunden?',
    description: 'Sonne, Ferien und freie Tage! Wie verbringst du den Sommer?',
    choices: [
      { label: '🏕️ Sommerlager mit Freunden (-45 €)', text: 'Eine unvergessliche Woche im Sommerlager! Du tankst neue Energie und lernst fürs Leben.', fx: { savings: -45, happiness: 16, energy: 15, knowledge: 2, fame: 6 } },
      { label: '🔥 Grillen & Lagerfeuer am See mit Freunden (-20 €)', text: 'Stockbrot, Gitarre und tolle Gespräche am Lagerfeuer — beste Sommererinnerung!', fx: { savings: -20, happiness: 14, energy: 8, hype: 5, fame: 5 } },
      { label: '🏊 Ferienjob im Freibad (+180 €)', text: 'Karten knipsen und Eis verkaufen: Dein Sparschwein freut sich riesig!', fx: { savings: 180, energy: -8, trust: 4, fame: 6 } }
    ]
  },
  autumn: {
    id: 'season-autumn-youth',
    emoji: '🍂',
    category: 'Saison-Event · Herbst (Schulzeit)',
    title: 'Herbstmarkt & erste Klassenarbeiten',
    description: 'Die Tage werden kürzer — im Viertel ist Herbst-Flohmarkt und bald stehen Arbeiten an.',
    choices: [
      { label: '📚 Lern-Wochenende mit Freunden', text: 'Zusammen lernt es sich viel leichter — deine Noten profitieren spürbar!', fx: { gradesDelta: -0.18, knowledge: 2, happiness: 5, fame: 6 } },
      { label: '🧺 Flohmarkt-Stand auf dem Schulhof (+65 €)', text: 'Alte Spiele und Bücher gut verkauft — erstes Verkaufstalent bewiesen!', fx: { savings: 65, hype: 4, fame: 6 } }
    ]
  },
  winter: {
    id: 'season-winter-youth',
    emoji: '❄️',
    category: 'Saison-Event · Winterferien',
    title: 'Schnee, Weihnachtsmarkt & Ferienzeit!',
    description: 'Draußen schneit es und die Ferien starten. Wie nutzt du die Wintertage?',
    choices: [
      { label: '⛄ Nachbarn beim Schneeschippen helfen (+95 €)', text: 'Kalte Finger, aber ein warmes Dankeschön und 95 € für dein Konto!', fx: { savings: 95, trust: 6, fame: 6 } },
      { label: '🎄 Mit Freunden über den Weihnachtsmarkt & ausruhen (-15 €)', text: 'Kinderpunsch, gebrannte Mandeln und richtig ausschlafen — volle Akkus!', fx: { savings: -15, happiness: 15, energy: 18, health: 6 } }
    ]
  }
};

const SEASON_EVENTS_EMPLOYEE = {
  spring: {
    id: 'season-spring-emp',
    emoji: '🌸',
    category: 'Saison-Event · Frühling (Berufsleben)',
    title: 'Weiterbildungstag in der Firma',
    description: 'Dein Arbeitgeber bietet im Frühling einen spannenden Workshop-Tag für das Team an.',
    choices: [
      { label: '🎓 Intensiv-Workshop besuchen', text: 'Du nimmst wertvolles Praxiswissen mit und fällst positiv auf.', fx: { knowledge: 3, happiness: 4, fame: 8 } },
      { label: '🤝 Mit Kollegen & Abteilungsleitern netzwerken', text: 'Wertvolle Kontakte geknüpft — dein Ruf in der Firma steigt!', fx: { hype: 6, happiness: 6, fame: 8 } }
    ]
  },
  summer: {
    id: 'season-summer-emp',
    emoji: '☀️',
    category: 'Saison-Event · Sommer (Berufsleben)',
    title: 'Firmen-Sommerfest & Urlaubszeit',
    description: 'Deine Firma lädt alle Mitarbeiter zum Sommerfest ein — gleichzeitig sucht ein Projekt noch Hilfe.',
    choices: [
      { label: '🍻 Am Firmen-Sommerfest teilnehmen (als Mitarbeiter)', text: 'Entspannter Abend mit den Kollegen — tolle Stimmung und frische Energie!', fx: { happiness: 14, energy: 8, fame: 6 } },
      { label: '💼 Urlaubsvertretung übernehmen (+550 € Prämie)', text: 'Anstrengend, aber dein Einsatz wird mit einer starken Prämie belohnt.', fx: { savings: 550, energy: -10, fame: 8 } }
    ]
  },
  autumn: {
    id: 'season-autumn-emp',
    emoji: '🍂',
    category: 'Saison-Event · Herbst (Berufsleben)',
    title: 'Jahresgespräch mit deiner Chefin',
    description: 'Dein jährliches Feedback-Gespräch steht an. Was ist dir am wichtigsten?',
    choices: [
      { label: '💶 Leistungsbonus ansprechen (Risiko)', gamble: { chance: 0.65,
        win: { text: 'Überzeugend argumentiert! Du bekommst +750 € Sonderprämie.', fx: { savings: 750, happiness: 8, fame: 10 } },
        lose: { text: 'Diesmal kein Bonus, aber wertvolles Feedback für nächstes Jahr.', fx: { knowledge: 2 } } } },
      { label: '📚 Bezahlten Weiterbildungskurs wünschen', text: 'Genehmigt! Du baust gezielt deine Fähigkeiten aus.', fx: { knowledge: 3, happiness: 5, fame: 6 } }
    ]
  },
  winter: {
    id: 'season-winter-emp',
    emoji: '❄️',
    category: 'Saison-Event · Winter (Berufsleben)',
    title: 'Weihnachtsfeier & Jahresausklang',
    description: 'Das Arbeitsjahr neigt sich dem Ende zu und das Weihnachtsgeld ist da.',
    choices: [
      { label: '🏦 Weihnachtsgeld direkt zurücklegen (+600 €)', text: 'Solide Entscheidung — dein Startkapital für spätere Pläne wächst.', fx: { savings: 600, fame: 6 } },
      { label: '🎿 Erholungsurlaub über die Feiertage (-200 €)', text: 'Du kommst tiefenentspannt und voller Tatendrang ins neue Jahr zurück!', fx: { savings: -200, happiness: 16, energy: 20, health: 8 } }
    ]
  }
};

function getSeasonEventsForState(state) {
  const lc = state.lifecycle;
  const hasBigCo = !lc?.enabled || Boolean(lc.hasBigCompany);
  if (hasBigCo) return SEASON_EVENTS_COMPANY;
  const employed = Boolean(state.job?.employed || lc?.career?.activeCareerId);
  return employed ? SEASON_EVENTS_EMPLOYEE : SEASON_EVENTS_YOUTH;
}

export function getSeasonIdForMonth(month) {
  const m = ((month - 1) % 12) + 1;
  if (m >= 3 && m <= 5) return 'spring';
  if (m >= 6 && m <= 8) return 'summer';
  if (m >= 9 && m <= 11) return 'autumn';
  return 'winter';
}

// ==================== WÖCHENTLICHE HERAUSFORDERUNG ====================
const WEEKLY_THEMES = [
  { title: 'Krise als Chance', desc: 'Knappes Startbudget, hoher Druck — zeig dein Können!', mode: 'ceo', turnaroundMode: true },
  { title: 'Bootstrapping-Sprint', desc: 'Ohne Investor an die Spitze — jeder Euro zählt.', mode: 'casual', turnaroundMode: false },
  { title: 'Immo-Woche', desc: 'Baue in derselben Woche wie alle anderen ein Immobilien-Imperium auf.', mode: 'ceo', forceIdeaIndex: 0 },
  { title: 'Vom Jugendzimmer zum Konzern', desc: 'Ultimativer Lebensweg ab 14 mit gemeinsamem Wochen-Seed.', ultimateLifePath: true }
];

export function getWeeklyChallenge(date = new Date()) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  const code = `KW${d.getUTCFullYear()}-${String(weekNo).padStart(2, '0')}`;
  const theme = WEEKLY_THEMES[(d.getUTCFullYear() * 53 + weekNo) % WEEKLY_THEMES.length];
  const idea = typeof theme.forceIdeaIndex === 'number'
    ? STARTUP_IDEAS[theme.forceIdeaIndex]
    : STARTUP_IDEAS[(d.getUTCFullYear() + weekNo) % STARTUP_IDEAS.length];
  return { code, weekNo, year: d.getUTCFullYear(), ...theme, ideaId: idea.id, ideaName: idea.name };
}

// ==================== DYNASTIE-SPEICHER (LOCALSTORAGE-SICHER) ====================
function defaultDynasty() {
  return {
    legacyPoints: 0,
    totalRuns: 0,
    unlockedUpgrades: [],
    hallOfFame: [],
    familyTree: [],
    album: { trophies: [], perks: [], ideas: [] },
    lastSeenAt: null
  };
}

export function loadDynasty(storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  const base = defaultDynasty();
  if (!storage) return base;
  try {
    const raw = storage.getItem(DYNASTY_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    return {
      ...base,
      ...parsed,
      unlockedUpgrades: Array.isArray(parsed.unlockedUpgrades) ? parsed.unlockedUpgrades : [],
      hallOfFame: Array.isArray(parsed.hallOfFame) ? parsed.hallOfFame : [],
      familyTree: Array.isArray(parsed.familyTree) ? parsed.familyTree : [],
      album: {
        trophies: Array.isArray(parsed.album?.trophies) ? parsed.album.trophies : [],
        perks: Array.isArray(parsed.album?.perks) ? parsed.album.perks : [],
        ideas: Array.isArray(parsed.album?.ideas) ? parsed.album.ideas : []
      }
    };
  } catch {
    return base;
  }
}

export function saveDynasty(dyn, storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  if (!storage || !dyn) return;
  try {
    storage.setItem(DYNASTY_KEY, JSON.stringify(dyn));
  } catch {
    // ignore quota errors
  }
}

export function buyLegacyUpgrade(dyn, upgradeId, storage) {
  const up = LEGACY_UPGRADES.find((u) => u.id === upgradeId);
  if (!up) return { ok: false, message: 'Upgrade nicht gefunden.' };
  if (dyn.unlockedUpgrades.includes(upgradeId)) return { ok: false, message: 'Bereits freigeschaltet.' };
  if ((dyn.legacyPoints || 0) < up.cost) return { ok: false, message: `Du brauchst ${up.cost} Vermächtnispunkte.` };
  dyn.legacyPoints -= up.cost;
  dyn.unlockedUpgrades.push(upgradeId);
  saveDynasty(dyn, storage);
  return { ok: true, upgrade: up };
}

export function applyDynastyBonusesToNewGame(state, dyn) {
  if (!dyn?.unlockedUpgrades?.length) return [];
  const applied = [];
  for (const id of dyn.unlockedUpgrades) {
    const up = LEGACY_UPGRADES.find((u) => u.id === id);
    if (up) {
      up.apply(state);
      applied.push(up);
    }
  }
  return applied;
}

export function recordRunInHallOfFame(state, diploma, dyn, storage) {
  if (!state || !dyn) return { earnedPoints: 0, entry: null };
  if (state.engagement?.recordedInHallOfFame) return { earnedPoints: 0, entry: null };
  const m = computeMetrics(state);
  const phase = COMPANY_PHASES[state.engagement?.phaseIdx || 0] || COMPANY_PHASES[0];
  const earnedPoints = Math.max(
    10,
    Math.round(
      (state.month || 1) * 0.6 +
      (state.engagement?.fame || 0) * 0.25 +
      (state.engagement?.completedGoals || 0) * 3 +
      (m.totalFounderWealth >= 1000000 ? 35 : m.totalFounderWealth >= 100000 ? 15 : 0)
    )
  );
  const entry = {
    id: `run_${Date.now()}`,
    founderName: state.founderName || 'Gründer:in',
    companyName: state.companyName || 'GründerWerk',
    ideaId: state.ideaId,
    rankTitle: diploma?.rankTitle || 'Gründer:in',
    grade: diploma?.grade || 'B',
    wealth: Math.round(m.totalFounderWealth || 0),
    index: Math.round(m.gruenderWerkIndex || 0),
    months: state.month || 1,
    phase: phase.name,
    synergies: getActiveSynergies(state).length,
    date: new Date().toLocaleDateString('de-DE')
  };
  dyn.legacyPoints = (dyn.legacyPoints || 0) + earnedPoints;
  dyn.totalRuns = (dyn.totalRuns || 0) + 1;
  dyn.hallOfFame.unshift(entry);
  dyn.hallOfFame.sort((a, b) => b.index - a.index);
  dyn.hallOfFame = dyn.hallOfFame.slice(0, 20);
  if (state.engagement) state.engagement.recordedInHallOfFame = true;
  syncAlbumFromState(state, dyn, storage);
  saveDynasty(dyn, storage);
  return { earnedPoints, entry };
}

/** Aktualisiert das dauerhafte Sammelalbum anhand des laufenden Spielstands. */
export function syncAlbumFromState(state, dyn, storage) {
  if (!state || !dyn) return [];
  const added = [];
  const add = (arr, id) => { if (id && !arr.includes(id)) { arr.push(id); added.push(id); } };
  const m = computeMetrics(state);
  const e = state.engagement || {};

  if (state.ideaId) add(dyn.album.ideas, state.ideaId);
  for (const pk of (e.perks || [])) add(dyn.album.perks, pk);

  if ((state.month || 1) >= 2) add(dyn.album.trophies, 'tr_first_month');
  if ((m.totalFounderWealth || 0) >= 100000) add(dyn.album.trophies, 'tr_100k');
  if ((m.totalFounderWealth || 0) >= 1000000) add(dyn.album.trophies, 'tr_1m');
  if ((e.bestStreak || 0) >= 6) add(dyn.album.trophies, 'tr_streak6');
  const synLen = getActiveSynergies(state).length;
  if (synLen >= 1) add(dyn.album.trophies, 'tr_synergy1');
  if (synLen >= 3) add(dyn.album.trophies, 'tr_synergy3');
  if (e.rivalLeading && state.rival?.active) add(dyn.album.trophies, 'tr_rival');
  if ((e.phaseIdx || 0) >= 3) add(dyn.album.trophies, 'tr_corp');
  if (e.seasonEventsSeen > 0) add(dyn.album.trophies, 'tr_season');
  if (e.fearsConquered > 0) add(dyn.album.trophies, 'tr_fear');

  if (added.length) saveDynasty(dyn, storage);
  return added;
}

export function getAlbumStats(dyn) {
  const a = dyn?.album || { trophies: [], perks: [], ideas: [] };
  const total = ALBUM_TROPHIES.length + PERK_CATALOG.length + STARTUP_IDEAS.length;
  const done = a.trophies.length + a.perks.length + a.ideas.length;
  return { done, total, pct: Math.round((done / Math.max(1, total)) * 100) };
}

// ==================== SAISON-EVENT-AUSLÖSER ====================
export function maybeTriggerSeasonEvent(state, report) {
  const e = state.engagement;
  if (!e || state.gameOver || state.pendingEventModal || state.pendingInvestorModal) return;
  const monthInYear = ((state.month - 1) % 12) + 1;
  // Einmal pro Jahreszeit an festen Saison-Höhepunkten (Monat 4, 7, 10, 12)
  const triggerMonths = { 4: 'spring', 7: 'summer', 10: 'autumn', 12: 'winter' };
  const seasonId = triggerMonths[monthInYear];
  if (!seasonId) return;
  const key = `${seasonId}-${Math.floor((state.month - 1) / 12)}`;
  if (e.lastSeasonKey === key) return;
  const ev = getSeasonEventsForState(state)[seasonId];
  if (!ev) return;
  e.lastSeasonKey = key;
  e.seasonEventsSeen = (e.seasonEventsSeen || 0) + 1;
  state.pendingEventModal = { ...ev, id: `${ev.id}-${state.month}` };
  if (report) report.seasonEvent = seasonId;
}

// ==================== RÜCKBLICK "SEIT DEINEM LETZTEN BESUCH" ====================
export function buildWelcomeBackNote(state, lastSavedAt) {
  if (!state) return null;
  const e = state.engagement || {};
  const phase = COMPANY_PHASES[e.phaseIdx || 0] || COMPANY_PHASES[0];
  const minsAway = lastSavedAt ? Math.floor((Date.now() - lastSavedAt) / 60000) : 0;
  const timeText = minsAway >= 1440
    ? `Schön, dass du nach ${Math.floor(minsAway / 1440)} Tag(en) zurück bist!`
    : minsAway >= 60
      ? `Willkommen zurück nach ${Math.floor(minsAway / 60)} Stunde(n)!`
      : 'Willkommen zurück in deinem GründerWerk!';
  const nextGoal = e.goals?.[0]?.label ? `Nächstes Ziel: ${e.goals[0].label}.` : 'Schließe den nächsten Monat ab!';
  return {
    title: `👋 ${timeText}`,
    detail: `Monat ${state.month} · Phase ${phase.icon} ${phase.name} · 🏆 ${e.fame || 0} Ruhm${e.streak ? ` · 🔥 ${e.streak} Mon. Serie` : ''} — ${nextGoal}`
  };
}

// ==================== LEBENSLAUF-KARTE ZUM TEILEN (TEXT & PNG) ====================
export function buildShareSummaryText(state, diploma) {
  const m = computeMetrics(state);
  const phase = COMPANY_PHASES[state.engagement?.phaseIdx || 0] || COMPANY_PHASES[0];
  const syns = getActiveSynergies(state).map((s) => s.name);
  return [
    `🏆 GründerWerk — ${diploma?.rankTitle || 'Gründer:in'} (${diploma?.grade || 'A'})`,
    `👤 ${state.founderName} · 🏢 ${state.companyName}`,
    `💶 Gesamtvermögen: ${Math.round(m.totalFounderWealth || 0).toLocaleString('de-DE')} € · 📈 Index: ${Math.round(m.gruenderWerkIndex || 0).toLocaleString('de-DE')}`,
    `🗓️ ${state.month} Monate · ${phase.icon} Phase: ${phase.name} · ⚡ Synergien: ${syns.length ? syns.join(', ') : 'keine'}`,
    state.groupCode ? `🎲 Seed: ${state.groupCode}` : ''
  ].filter(Boolean).join('\n');
}

export function renderCareerCardDataUrl(state, diploma) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 820;
  canvas.height = 440;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const m = computeMetrics(state);
  const phase = COMPANY_PHASES[state.engagement?.phaseIdx || 0] || COMPANY_PHASES[0];
  const syns = getActiveSynergies(state);

  // Hintergrund-Verlauf
  const grad = ctx.createLinearGradient(0, 0, 820, 440);
  grad.addColorStop(0, '#1e1b4b');
  grad.addColorStop(0.55, '#312e81');
  grad.addColorStop(1, '#065f46');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 820, 440);

  // Rahmen
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 3;
  ctx.strokeRect(18, 18, 784, 404);

  ctx.fillStyle = '#fde68a';
  ctx.font = 'bold 18px system-ui, sans-serif';
  ctx.fillText('GRÜNDERWERK · LEBENSLAUF-KARTE', 44, 62);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 34px system-ui, sans-serif';
  ctx.fillText(`${diploma?.emoji || '🏆'} ${diploma?.rankTitle || 'Gründer:in'}`, 44, 112);

  ctx.fillStyle = '#c7d2fe';
  ctx.font = '20px system-ui, sans-serif';
  ctx.fillText(`${state.founderName} · ${state.companyName} · Note ${diploma?.grade || 'A'}`, 44, 148);

  // Kennzahlen-Karten
  const stats = [
    ['GESAMTVERMÖGEN', `${Math.round(m.totalFounderWealth || 0).toLocaleString('de-DE')} €`],
    ['GRÜNDERWERK-INDEX', Math.round(m.gruenderWerkIndex || 0).toLocaleString('de-DE')],
    ['PHASE & DAUER', `${phase.name} · ${state.month} Mon.`]
  ];
  stats.forEach(([lbl, val], i) => {
    const x = 44 + i * 250;
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(x, 182, 232, 92);
    ctx.fillStyle = '#a5b4fc';
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.fillText(lbl, x + 14, 210);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px system-ui, sans-serif';
    ctx.fillText(val, x + 14, 248);
  });

  // Synergien & Ruhm
  ctx.fillStyle = '#fef3c7';
  ctx.font = 'bold 16px system-ui, sans-serif';
  ctx.fillText(`⚡ Synergien (${syns.length}): ${syns.length ? syns.map((s) => s.name).join(' · ') : 'Klassischer Aufbau'}`, 44, 322);
  ctx.fillStyle = '#d1fae5';
  ctx.font = '16px system-ui, sans-serif';
  ctx.fillText(`🏆 Ruhm: ${state.engagement?.fame || 0} · 🔥 Beste Serie: ${state.engagement?.bestStreak || 0} Mon.${state.groupCode ? ` · 🎲 Seed: ${state.groupCode}` : ''}`, 44, 356);

  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  ctx.font = '13px system-ui, sans-serif';
  ctx.fillText(`Erstellt am ${new Date().toLocaleDateString('de-DE')} · GründerWerk v9.0`, 44, 398);

  return canvas.toDataURL('image/png');
}
