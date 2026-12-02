// v13.0: Vollständige Umsetzung des 45er-Suchtfaktor-Masterplans + Offline/Online-Multiplayer-Adapter.
// Reine Logik (JSON-serialisierbar unter state.engagement.mp45).
import { computeMetrics, nextRandom, pushNews } from './engine.js';
import { STARTUP_IDEAS } from './data.js';

function hasBigCo(state) {
  const lc = state.lifecycle;
  return !lc?.enabled || Boolean(lc.hasBigCompany);
}

// ==================== 1. KREDIT-RATING (AAA bis D) ====================
export function computeCreditRating(state) {
  const m = computeMetrics(state);
  let pts = 50;
  if ((state.cash || 0) >= (m.totalCashOutflow || 1000) * 6) pts += 22;
  else if ((state.cash || 0) >= (m.totalCashOutflow || 1000) * 3) pts += 12;
  else if ((state.cash || 0) < 10000) pts -= 20;

  if ((state.engagement?.streak || 0) >= 6) pts += 18;
  else if ((state.engagement?.streak || 0) >= 3) pts += 10;

  if ((m.netCashflow || 0) > 0) pts += 12;
  else pts -= 12;

  if (pts >= 90) return { grade: 'AAA', color: '#059669', discountPct: 1.5, label: 'AAA · Top-Bonität (-1,5 % Zins)' };
  if (pts >= 75) return { grade: 'AA', color: '#10b981', discountPct: 1.0, label: 'AA · Sehr stark (-1,0 % Zins)' };
  if (pts >= 60) return { grade: 'A', color: '#0284c7', discountPct: 0.5, label: 'A · Solide (-0,5 % Zins)' };
  if (pts >= 45) return { grade: 'BBB', color: '#d97706', discountPct: 0, label: 'BBB · Standard' };
  return { grade: 'B', color: '#dc2626', discountPct: 0, label: 'B · Angespannt' };
}

// ==================== 2. MASTERPLAN-STATE INITIALISIEREN ====================
export function ensureMasterplan(state) {
  const e = state.engagement;
  if (!e) return null;
  e.mp45 ||= {
    insurance: false,
    esopActive: false,
    autopilot: false,
    subsidiaries: [],
    acquiredRivals: 0,
    nemesisWins: 0,
    nemesisLosses: 0,
    weeklyTier: 0,
    riskDealMonth: 0,
    lastQuote: ''
  };
  const mp = e.mp45;
  mp.subsidiaries ||= [];
  return mp;
}

// ==================== 3. VERSICHERUNG, ESOP, AUTO-PILOT, HOLDING, M&A, RISIKO-DEAL ====================
export function toggleInsurance(state) {
  const mp = ensureMasterplan(state);
  if (!mp) return { ok: false, message: 'Nicht verfügbar.' };
  mp.insurance = !mp.insurance;
  return {
    ok: true,
    message: mp.insurance
      ? '🛡️ Firmen-Schutzbrief aktiv (-450 €/Mon., schützt vor teuren Krisen-Schäden)!'
      : '🛡️ Firmen-Schutzbrief gekündigt.'
  };
}

export function activateEsop(state) {
  const mp = ensureMasterplan(state);
  if (!mp) return { ok: false, message: 'Nicht verfügbar.' };
  if (mp.esopActive) return { ok: false, message: 'Mitarbeiter-Beteiligung (ESOP) ist bereits aktiv!' };
  mp.esopActive = true;
  (state.employees || []).forEach((emp) => {
    emp.morale = Math.min(100, (emp.morale || 70) + 14);
    emp.salary = Math.max(1800, Math.round((emp.salary || 3000) * 0.88));
  });
  state.engagement.fame = (state.engagement.fame || 0) + 15;
  return { ok: true, confetti: true, message: '🤝 ESOP aktiviert! -12 % Gehaltskosten, +14 Team-Moral & +15 Ruhm!' };
}

export function toggleAutopilot(state) {
  const mp = ensureMasterplan(state);
  if (!mp) return { ok: false, message: 'Nicht verfügbar.' };
  mp.autopilot = !mp.autopilot;
  return {
    ok: true,
    message: mp.autopilot
      ? '🤖 Auto-Pilot aktiv: Bei Cash > 50k € wird automatisch in Marketing-Schwung & Moral investiert.'
      : '🤖 Auto-Pilot deaktiviert.'
  };
}

export function foundSubsidiary(state, ideaId) {
  const mp = ensureMasterplan(state);
  if (!mp) return { ok: false, message: 'Nicht verfügbar.' };
  if (mp.subsidiaries.length >= 3) return { ok: false, message: 'Maximal 3 Tochterfirmen gleichzeitig.' };
  if (ideaId === state.ideaId || mp.subsidiaries.some((x) => x.ideaId === ideaId)) {
    return { ok: false, message: 'Diese Branche betreibst du bereits!' };
  }
  const cost = 85000;
  if (state.cash < cost) return { ok: false, message: `Du brauchst ${cost.toLocaleString('de-DE')} € für eine Tochterfirma.` };
  const idea = STARTUP_IDEAS.find((i) => i.id === ideaId);
  if (!idea) return { ok: false, message: 'Branche nicht gefunden.' };
  state.cash -= cost;
  const sub = { ideaId: idea.id, name: idea.defaultCompany, emoji: idea.emoji, monthlyDividend: 4200, synergyBonus: 1800 };
  mp.subsidiaries.push(sub);
  state.engagement.fame = (state.engagement.fame || 0) + 30;
  return { ok: true, confetti: true, message: `🏛️ Tochterfirma ${idea.emoji} ${idea.defaultCompany} gegründet! +6.000 €/Mon. Konzern-Dividende & Synergie!` };
}

export function executeHostileTakeover(state) {
  const mp = ensureMasterplan(state);
  if (!mp || !state.rival?.active) return { ok: false, message: 'Kein aktiver Rivale für eine Übernahme.' };
  const cost = Math.max(120000, Math.round((state.rival.customers || 20) * 2800));
  if (state.cash < cost) return { ok: false, message: `Für die M&A-Übernahme von ${state.rival.name} brauchst du ${cost.toLocaleString('de-DE')} €.` };
  state.cash -= cost;
  const gained = Math.max(15, Math.round((state.rival.customers || 20) * 0.75));
  state.customers += gained;
  state.rival.active = false;
  mp.acquiredRivals += 1;
  mp.nemesisWins += 1;
  state.engagement.fame = (state.engagement.fame || 0) + 60;
  pushNews(state, 'M&A-Übernahme 🏛️', `Historischer Deal! Du hast deinen Rivalen ${state.rival.name} übernommen (+${gained} Kunden, +60 Ruhm)!`);
  return { ok: true, confetti: true, message: `🏛️ M&A-Coup perfekt! ${state.rival.name} übernommen (+${gained} Kunden & +60 Ruhm)!` };
}

export function runHighRiskDeal(state) {
  const mp = ensureMasterplan(state);
  if (!mp) return { ok: false, message: 'Nicht verfügbar.' };
  if (mp.riskDealMonth === state.month) return { ok: false, message: 'Diesen Monat wurde der Risiko-Deal bereits gespielt.' };
  mp.riskDealMonth = state.month;
  const win = nextRandom(state) < 0.58;
  const stake = hasBigCo(state) ? 14000 : 120;
  if (win) {
    state.cash += stake;
    state.engagement.fame = (state.engagement.fame || 0) + 15;
    return { ok: true, win: true, confetti: true, message: `🎲 Risiko-Deal gewonnen! +${stake.toLocaleString('de-DE')} € & +15 Ruhm!` };
  }
  const loss = Math.round(stake * 0.5);
  state.cash = Math.max(0, state.cash - loss);
  return { ok: true, win: false, message: `💥 Risiko-Deal geplatzt! Vertragsstrafe -${loss.toLocaleString('de-DE')} €.` };
}

export function claimWeeklyMission(state, dyn, saveDynFn) {
  const mp = ensureMasterplan(state);
  if (!mp) return { ok: false, message: 'Nicht verfügbar.' };
  const tiers = [
    { req: (s) => (s.month || 1) >= 4, label: 'Stufe 1: Monat 4 erreichen', reward: 10 },
    { req: (s) => (s.engagement?.completedGoals || 0) >= 2, label: 'Stufe 2: 2 Ziele abschließen', reward: 20 },
    { req: (s) => (s.engagement?.fame || 0) >= 60, label: 'Stufe 3: 60 Ruhm sammeln', reward: 35 }
  ];
  const cur = tiers[mp.weeklyTier];
  if (!cur) return { ok: false, message: 'Alle 3 Wochen-Missionen bereits abgeschlossen!' };
  if (!cur.req(state)) return { ok: false, message: `Noch offen: ${cur.label}` };
  mp.weeklyTier += 1;
  if (dyn) {
    dyn.legacyPoints = (dyn.legacyPoints || 0) + cur.reward;
    if (saveDynFn) saveDynFn(dyn);
  }
  state.engagement.fame = (state.engagement.fame || 0) + 10;
  return { ok: true, confetti: true, message: `🏅 ${cur.label} geschafft! +${cur.reward} ✨ Vermächtnispunkte & +10 Ruhm!` };
}

// ==================== 4. MONATS-VERARBEITUNG (SUPERSTARS, HOLDING, VERSICHERUNG, ZITATE, STIPENDIUM) ====================
const MONTH_QUOTES = [
  '„Erfolg ist die Summe kleiner, kluger Entscheidungen — Monat für Monat.“',
  '„Cashflow schlägt Hype. Immer.“',
  '„Wer in der Krise baut, erntet im Boom.“',
  '„Ein starkes Team trägt dich weiter als jede Überstunde.“',
  '„Synergien sind der Zinseszins guter Strategien.“',
  '„Jede Legende begann mit einem einzigen mutigen Klick.“'
];

export function processMasterplanMonth(state, report) {
  const mp = ensureMasterplan(state);
  if (!mp) return;
  const big = hasBigCo(state);

  // 1) Monats-Highlight-Zitat
  mp.lastQuote = MONTH_QUOTES[state.month % MONTH_QUOTES.length];

  // 2) Versicherungskosten & Kredit-Rating-Zinsrabatt
  if (big && mp.insurance) {
    state.cash -= 450;
  }
  const rating = computeCreditRating(state);
  if (big && rating.discountPct > 0 && state.cash > 0) {
    const bonus = Math.round(rating.discountPct * 350);
    state.cash += bonus;
  }

  // 3) Tochterfirmen-Dividenden & Konzern-Synergien
  if (big && mp.subsidiaries.length > 0) {
    const subTotal = mp.subsidiaries.reduce((s, sub) => s + (sub.monthlyDividend || 4000) + (sub.synergyBonus || 1500), 0);
    state.cash += subTotal;
    if (report) report.subCash = subTotal;
  }

  // 4) Mitarbeiter-Superstars (Skill >= 75 -> Superstar-Badge + Extra-Bonus!)
  if (big && Array.isArray(state.employees)) {
    for (const emp of state.employees) {
      if ((emp.skill || 0) >= 75 && !emp.isSuperstar) {
        emp.isSuperstar = true;
        pushNews(state, '⭐ Team-Superstar!', `${emp.name} ist zum ⭐ Superstar aufgestiegen und liefert ab sofort doppelten Schub!`);
      }
      if (emp.isSuperstar) {
        state.demandFunnel = (state.demandFunnel || 0) + 4;
      }
    }
  }

  // 5) Auto-Pilot (bei Cash > 50k € entspanntes Wachstum)
  if (big && mp.autopilot && state.cash > 55000) {
    state.cash -= 2500;
    state.demandFunnel = (state.demandFunnel || 0) + 10;
    (state.employees || []).forEach((emp) => { emp.morale = Math.min(100, (emp.morale || 70) + 2); });
  }

  // 6) Elite-Stipendium in der Schule/Studium (Note <= 1.7 -> +250 €/Mon.!)
  if (state.lifecycle?.enabled && state.lifecycle.school?.inSchool) {
    const grades = Object.values(state.lifecycle.school.grades || {});
    if (grades.length) {
      const avg = grades.reduce((a, b) => a + b, 0) / grades.length;
      if (avg <= 1.7) {
        state.privateLife.savings = (state.privateLife.savings || 0) + 250;
      }
    }
  }

  // 7) Handy-Krypto-Alarm bei starkem BTC-Kurs
  if (state.ideaId === 'bitcoin-mining' && state.sectorOps?.mining && state.smartphone) {
    const p = state.sectorOps.mining.btcPrice || 68000;
    if (p >= 120000 || p <= 38000) {
      state.smartphone.unreadCount = (state.smartphone.unreadCount || 0) + 1;
    }
  }
}

// ==================== 5. LOKALER MULTIPLAYER-FALLBACK (OHNE SERVER / GITHUB PAGES / MULTI-TAB) ====================
const LOCAL_MP_DB_KEY = 'gruenderwerk_local_mp_db_v1';

function loadLocalMpDb(storage) {
  try {
    const raw = storage?.getItem(LOCAL_MP_DB_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return { users: p.users || [], sessions: p.sessions || {}, coops: p.coops || [], messages: p.messages || [] };
    }
  } catch {}
  return { users: [], sessions: {}, coops: [], messages: [] };
}

function saveLocalMpDb(db, storage) {
  try { storage?.setItem(LOCAL_MP_DB_KEY, JSON.stringify(db)); } catch {}
}

export function localMpRequest(path, { method = 'GET', body, token } = {}, storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  const db = loadLocalMpDb(storage);
  const payload = body ? (typeof body === 'string' ? JSON.parse(body || '{}') : body) : {};
  const authUser = () => {
    const uname = db.sessions[token || ''];
    return db.users.find((u) => u.username === uname) || null;
  };
  const cleanUser = (u) => ({ username: u.username, displayName: u.displayName, avatar: u.avatar, motto: u.motto });

  if (path === '/register' && method === 'POST') {
    const clean = String(payload.username || '').trim().replace(/[^a-zA-Z0-9_äöüÄÖÜß-]/g, '').slice(0, 22);
    if (clean.length < 3) return { ok: false, status: 400, error: 'Benutzername muss mind. 3 Zeichen haben.' };
    if (String(payload.password || '').length < 4) return { ok: false, status: 400, error: 'Passwort muss mind. 4 Zeichen haben.' };
    const key = clean.toLowerCase();
    if (db.users.some((u) => u.username === key)) return { ok: false, status: 409, error: 'Benutzername bereits vergeben.' };
    const user = { username: key, displayName: clean, pw: String(payload.password), avatar: String(payload.avatar || '🚀').slice(0, 4), motto: 'GründerWerk-Spieler' };
    db.users.push(user);
    const tok = `local_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    db.sessions[tok] = key;
    saveLocalMpDb(db, storage);
    return { ok: true, status: 201, localMode: true, token: tok, user: cleanUser(user) };
  }
  if (path === '/login' && method === 'POST') {
    const key = String(payload.username || '').trim().toLowerCase();
    const user = db.users.find((u) => u.username === key && u.pw === String(payload.password || ''));
    if (!user) return { ok: false, status: 401, error: 'Benutzername oder Passwort falsch.' };
    const tok = `local_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    db.sessions[tok] = key;
    saveLocalMpDb(db, storage);
    return { ok: true, status: 200, localMode: true, token: tok, user: cleanUser(user) };
  }
  const user = authUser();
  if (!user) return { ok: false, status: 401, error: 'Bitte zuerst einloggen.' };

  if (path === '/me' && method === 'GET') {
    return { ok: true, status: 200, localMode: true, user: cleanUser(user), coops: db.coops.filter((c) => c.members.some((m) => m.username === user.username)), users: db.users.map(cleanUser) };
  }
  if (path === '/coop/create' && method === 'POST') {
    const name = String(payload.name || '').trim().slice(0, 36);
    if (name.length < 2) return { ok: false, status: 400, error: 'Bitte Firmennamen eingeben.' };
    const dep = Math.max(0, Math.round(Number(payload.initialDeposit) || 10000));
    const coop = {
      id: `coop_${Date.now()}`, joinCode: `COOP-${Math.floor(1000 + Math.random() * 9000)}`, name,
      ideaId: String(payload.ideaId || 'ki-suite'), cash: dep, valuation: Math.max(50000, dep * 3), customers: 12, level: 1,
      members: [{ username: user.username, displayName: user.displayName, avatar: user.avatar, contributed: dep, role: 'Mitgründer:in' }],
      log: [{ at: new Date().toISOString(), text: `${user.displayName} hat ${name} gegründet (+${dep.toLocaleString('de-DE')} €).` }]
    };
    db.coops.unshift(coop);
    saveLocalMpDb(db, storage);
    return { ok: true, status: 201, localMode: true, coop };
  }
  if (path === '/coop/join' && method === 'POST') {
    const code = String(payload.joinCode || '').trim().toUpperCase();
    const coop = db.coops.find((c) => c.joinCode === code);
    if (!coop) return { ok: false, status: 404, error: `Keine Firma mit Code „${code}“ gefunden.` };
    if (!coop.members.some((m) => m.username === user.username)) {
      coop.members.push({ username: user.username, displayName: user.displayName, avatar: user.avatar, contributed: 5000, role: 'Co-Founder' });
      coop.cash += 5000; coop.valuation += 25000;
      coop.log.unshift({ at: new Date().toISOString(), text: `${user.displayName} ist beigetreten (+5.000 €)!` });
      saveLocalMpDb(db, storage);
    }
    return { ok: true, status: 200, localMode: true, coop };
  }
  if (path === '/coop/action' && method === 'POST') {
    const coop = db.coops.find((c) => c.id === payload.coopId);
    if (!coop) return { ok: false, status: 404, error: 'Firma nicht gefunden.' };
    if (payload.action === 'deposit') { coop.cash += 5000; coop.valuation += 7000; coop.log.unshift({ at: new Date().toISOString(), text: `💶 ${user.displayName} zahlt +5.000 € ein.` }); }
    else if (payload.action === 'campaign') {
      if (coop.cash < 8000) return { ok: false, status: 400, error: 'Mind. 8.000 € nötig.' };
      coop.cash -= 8000; coop.customers += 20; coop.valuation += 32000;
      coop.log.unshift({ at: new Date().toISOString(), text: `📣 ${user.displayName} startet Koop-Kampagne (+20 Kunden)!` });
    } else if (payload.action === 'upgrade') {
      if (coop.cash < 15000) return { ok: false, status: 400, error: 'Mind. 15.000 € nötig.' };
      coop.cash -= 15000; coop.level += 1; coop.valuation += 65000;
      coop.log.unshift({ at: new Date().toISOString(), text: `🚀 ${user.displayName} baut auf Stufe ${coop.level} aus!` });
    }
    saveLocalMpDb(db, storage);
    return { ok: true, status: 200, localMode: true, coop };
  }
  if (path.startsWith('/messages') && method === 'GET') {
    const ch = decodeURIComponent((path.split('channel=')[1] || 'global').split('&')[0]);
    return { ok: true, status: 200, localMode: true, channel: ch, messages: db.messages.filter((m) => m.channel === ch).slice(-40) };
  }
  if (path === '/messages' && method === 'POST') {
    const text = String(payload.text || '').trim().slice(0, 280);
    if (!text) return { ok: false, status: 400, error: 'Nachricht leer.' };
    const ch = String(payload.channel || 'global');
    const msg = { id: `lm_${Date.now()}`, channel: ch, sender: user.username, senderName: user.displayName, avatar: user.avatar, text, at: new Date().toISOString() };
    db.messages.push(msg);
    saveLocalMpDb(db, storage);
    return { ok: true, status: 201, localMode: true, message: msg };
  }
  return { ok: false, status: 404, error: 'Unbekannte Route.' };
}
