// Engagement-System (Phase A): Live-Ticker, Monatsziele, Plus-Serie, Onboarding.
// Reine Logik ohne DOM, damit sie testbar bleibt. Zustand liegt in state.engagement (JSON-sicher).
import { computeMetrics } from './engine.js';
import { processDramaAfterMonth, initDrama, wishProgress, getFearInfo, getMarketShare } from './drama.js';
import { ensureProgression, processProgressionAfterMonth } from './progression.js';
import { maybeTriggerSeasonEvent } from './dynasty.js';
import { ensureSectorOps, processSectorOpsMonth, evaluateVictoryGoal, processMarketCycleAndFlash } from './expansions.js';
import { ensureMasterplan, processMasterplanMonth } from './masterplan.js';
import { ensurePrivateDeep, processPrivateDeepMonth } from './privatelife_deep.js';
import { ensureGlobalEmpire, processGlobalEmpireMonth } from './global_empire.js';
import { ensureTaxOffice, processTaxOfficeMonth } from './legal_and_tax.js';
import { ensureBitlife, ensureCraftOps, processBitlifeMonth } from './bitlife_pack.js';

export const ONBOARDING_STEPS = [
  { id: 'month', icon: '🗓️', label: 'Schließe deinen ersten Monat ab', reward: 500 },
  { id: 'phone', icon: '📱', label: 'Öffne dein GründerPhone', reward: 300 },
  { id: 'strategy', icon: '🃏', label: 'Öffne dein Strategie-Deck', reward: 300 }
];

const GOAL_DEADLINE_MONTHS = 4;
const MAX_ACTIVE_GOALS = 2;
const STREAK_MILESTONES = { 3: 400, 6: 1000, 12: 2500, 24: 6000 };

export function ensureEngagement(state) {
  if (!state.engagement || typeof state.engagement !== 'object') {
    state.engagement = {
      goals: [],
      goalSeq: 0,
      completedGoals: 0,
      fame: 0,
      streak: 0,
      bestStreak: 0,
      lastCashDelta: 0,
      flags: {},
      onboardingDone: [],
      lastGoalKind: null
    };
  }
  const e = state.engagement;
  e.goals ||= [];
  e.flags ||= {};
  e.onboardingDone ||= [];
  e.fame ||= 0;
  e.streak ||= 0;
  e.bestStreak ||= 0;
  e.completedGoals ||= 0;
  e.goalSeq ||= 0;
  e.lastCashDelta ||= 0;
  return e;
}

function isSmallScale(state) {
  const lc = state.lifecycle;
  return Boolean(lc?.enabled) && !lc.hasBigCompany;
}

function currentValue(state, kind) {
  if (kind === 'cash') return state.cash || 0;
  if (kind === 'customers') return state.customers || 0;
  if (kind === 'valuation') return computeMetrics(state).valuation || 0;
  return 0;
}

function roundTo(n, step) {
  return Math.max(step, Math.round(n / step) * step);
}

function buildGoal(state, kind) {
  const e = state.engagement;
  const small = isSmallScale(state);
  const id = ++e.goalSeq;
  const base = { id, kind, startMonth: state.month, deadline: state.month + GOAL_DEADLINE_MONTHS };
  if (kind === 'cash') {
    const gain = small ? roundTo((state.cash || 0) * 0.3, 100) + 200 : roundTo(Math.max(2000, (state.cash || 0) * 0.12), 500);
    return { ...base, label: `Steigere dein Guthaben um ${gain.toLocaleString('de-DE')} €`, start: state.cash || 0, target: gain, reward: Math.round(gain * 0.15), fame: 15 };
  }
  if (kind === 'customers') {
    const gain = Math.max(3, Math.round((state.customers || 0) * 0.1));
    return { ...base, label: `Gewinne ${gain} neue Kunden`, start: state.customers || 0, target: gain, reward: gain * 60, fame: 15 };
  }
  if (kind === 'valuation') {
    const start = currentValue(state, 'valuation');
    const gain = roundTo(Math.max(5000, start * 0.15), 1000);
    return { ...base, label: `Steigere deine Bewertung um ${gain.toLocaleString('de-DE')} €`, start, target: gain, reward: Math.round(gain * 0.05), fame: 25 };
  }
  // 'survive': immer machbar, hält das Ziel-Netz nie leer
  return { ...base, kind: 'survive', label: 'Überstehe 3 weitere Monate', start: state.month, target: 3, reward: small ? 150 : 600, fame: 10 };
}

function pickGoalKinds(state) {
  const small = isSmallScale(state);
  const kinds = ['cash', 'survive'];
  if (!small && (state.customers || 0) > 0) kinds.push('customers');
  if (!small) kinds.push('valuation');
  return kinds;
}

export function goalProgress(state, goal) {
  if (goal.kind === 'survive') return Math.min(goal.target, Math.max(0, state.month - goal.start));
  return Math.min(goal.target, Math.max(0, currentValue(state, goal.kind) - goal.start));
}

function fillGoals(state) {
  const e = state.engagement;
  const kinds = pickGoalKinds(state);
  let guard = 0;
  while (e.goals.length < MAX_ACTIVE_GOALS && guard++ < 6) {
    const used = new Set(e.goals.map((g) => g.kind));
    const free = kinds.filter((k) => !used.has(k) && k !== e.lastGoalKind);
    const pool = free.length ? free : kinds.filter((k) => !used.has(k));
    if (!pool.length) break;
    // Deterministisch rotieren statt Zufall, damit Tests und Replays stabil bleiben
    const kind = pool[e.goalSeq % pool.length];
    e.goals.push(buildGoal(state, kind));
    e.lastGoalKind = kind;
  }
}

export function getFlowMultiplier(state) {
  const st = state?.engagement?.streak || 0;
  if (st >= 12) return 2.0;
  if (st >= 6) return 1.5;
  if (st >= 3) return 1.25;
  return 1.0;
}

function grantReward(state, reward, fame) {
  const mult = getFlowMultiplier(state);
  state.cash += Math.round(reward * mult);
  state.engagement.fame += Math.round(fame * mult);
}

/** Vor advanceMonth aufrufen. */
export function snapshotForEngagement(state) {
  return { cash: state.cash || 0, customers: state.customers || 0, month: state.month };
}

/** Nach advanceMonth aufrufen. Liefert einen Bericht für die UI-Effekte. */
export function processEngagementAfterMonth(state, before) {
  const e = ensureEngagement(state);
  const report = { cashDelta: 0, customersDelta: 0, completed: [], expired: [], streak: 0, streakReward: 0, onboarding: [] };
  if (!before) return report;
  report.cashDelta = Math.round((state.cash || 0) - before.cash);
  report.customersDelta = (state.customers || 0) - before.customers;
  e.lastCashDelta = report.cashDelta;

  // Plus-Serie: stille Rücksetzung, keine Bestrafung
  if (report.cashDelta >= 0) {
    e.streak += 1;
    e.bestStreak = Math.max(e.bestStreak, e.streak);
    const bonus = STREAK_MILESTONES[e.streak];
    if (bonus) {
      grantReward(state, bonus, e.streak * 2);
      report.streakReward = bonus;
    }
  } else {
    e.streak = 0;
  }
  report.streak = e.streak;

  const remaining = [];
  for (const goal of e.goals) {
    if (goalProgress(state, goal) >= goal.target) {
      grantReward(state, goal.reward, goal.fame);
      e.completedGoals += 1;
      e.lastAchievementMonth = state.month;
      report.completed.push(goal);
    } else if (state.month >= goal.deadline) {
      report.expired.push(goal);
    } else {
      remaining.push(goal);
    }
  }
  e.goals = remaining;
  fillGoals(state);
  processProgressionAfterMonth(state, report);
  processSectorOpsMonth(state, report);
  processMarketCycleAndFlash(state);
  processMasterplanMonth(state, report);
  processPrivateDeepMonth(state, report);
  processGlobalEmpireMonth(state, report);
  processTaxOfficeMonth(state);
  processBitlifeMonth(state);
  maybeTriggerSeasonEvent(state, report);
  processDramaAfterMonth(state, report);

  if (!e.victoryAchieved && e.victoryGoal && e.victoryGoal !== 'sandbox') {
    const v = evaluateVictoryGoal(state);
    if (v.achieved) {
      e.victoryAchieved = true;
      report.victory = v.def;
    }
  }
  const step = markEngagementFlag(state, 'month');
  if (step) report.onboarding.push(step);
  return report;
}

/** Setzt ein Onboarding-Flag (z. B. 'phone', 'world3d'). Gibt den abgeschlossenen Schritt zurück. */
export function markEngagementFlag(state, flag) {
  const e = ensureEngagement(state);
  e.flags[flag] = true;
  const step = ONBOARDING_STEPS.find((s) => s.id === flag);
  if (step && !e.onboardingDone.includes(step.id)) {
    e.onboardingDone.push(step.id);
    grantReward(state, step.reward, 5);
    return step;
  }
  return null;
}

export function isOnboardingDone(state) {
  const e = ensureEngagement(state);
  return ONBOARDING_STEPS.every((s) => e.onboardingDone.includes(s.id));
}

/** Sorgt dafür, dass aktive Ziele existieren (bei neuem Spiel / altem Spielstand). */
export function initEngagement(state) {
  ensureEngagement(state);
  fillGoals(state);
  ensureProgression(state);
  ensureSectorOps(state);
  ensureMasterplan(state);
  ensurePrivateDeep(state);
  ensureGlobalEmpire(state);
  ensureTaxOffice(state);
  ensureBitlife(state);
  ensureCraftOps(state);
  initDrama(state);
}

/** Bis zu 3 laufende "offene Fäden" für den Live-Ticker. */
export function getLiveTicker(state) {
  const e = ensureEngagement(state);
  const items = [];
  for (const g of e.goals) {
    const left = Math.max(0, g.deadline - state.month);
    const prog = goalProgress(state, g);
    items.push({ icon: '🎯', tone: left <= 1 ? 'urgent' : 'goal', text: `${g.label} · ${Math.round((prog / g.target) * 100)}% · noch ${left} Mon.` });
  }
  const lc = state.lifecycle;
  if (lc?.enabled && Number.isFinite(lc.ageMonths)) {
    const toBirthday = 12 - (lc.ageMonths % 12);
    if (toBirthday <= 3) items.push({ icon: '🎂', tone: 'info', text: `Geburtstag in ${toBirthday} Mon.` });
  }
  if (e.lastCashDelta < 0 && state.cash > 0) {
    const runway = Math.floor(state.cash / Math.abs(e.lastCashDelta));
    if (runway <= 12) items.push({ icon: '⚠️', tone: 'urgent', text: `Bei diesem Tempo reicht das Geld noch ca. ${runway} Mon.` });
  }
  if (e.streak >= 2) {
    const nextMs = Object.keys(STREAK_MILESTONES).map(Number).find((n) => n > e.streak);
    items.push({ icon: '🔥', tone: 'streak', text: `Plus-Serie: ${e.streak} Mon.${nextMs ? ` · Bonus bei ${nextMs}` : ''}` });
  }
  return items.slice(0, 3);
}

/** Persönlichkeit der Figur & Rivale für die zweite Ticker-Zeile. */
export function getCharacterTicker(state) {
  const e = ensureEngagement(state);
  const items = [];
  if (e.wish) {
    const p = wishProgress(state);
    items.push({ icon: '💭', tone: 'wish', text: `Wunsch: ${e.wish.label} · ${Math.round((p / e.wish.target) * 100)}%` });
  }
  const fear = getFearInfo(state);
  if (fear) {
    items.push(
      fear.triggered
        ? { icon: fear.icon, tone: 'urgent', text: `${fear.label}! ${fear.hint}` }
        : { icon: '🛡️', tone: 'calm', text: `${fear.label} im Griff · ${fear.safeMonths}/12 Mon. bis überwunden` }
    );
  }
  const share = getMarketShare(state);
  if (share !== null && (!state.lifecycle?.enabled || state.lifecycle.hasBigCompany)) {
    items.push({ icon: share >= 50 ? '👑' : '⚔️', tone: share >= 50 ? 'streak' : 'goal', text: `Marktanteil vs. ${state.rival.name}: ${share}%` });
  }
  return items;
}
