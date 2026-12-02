// v11.0 Erweiterungen: Jahrhundert-Dynastie & Epochen, wählbare Sieg-Ziele,
// sowie echte Spezial-Mechaniken für Logistik & Bitcoin-Mining.
import { computeMetrics, nextRandom, pushNews } from './engine.js';

// ==================== 1. JAHRHUNDERT-DYNASTIE & EPOCHEN ====================
export const ERAS = [
  { minYear: 2026, id: 'ai_energy', icon: '⚡', name: 'KI- & Energiewende-Ära', bonus: 'Tech & erneuerbare Energien boomen.' },
  { minYear: 2050, id: 'autonomous', icon: '🤖', name: 'Autonome Metropolen', bonus: 'E-Logistik, Robotik & Smart-Immobilien dominieren.' },
  { minYear: 2090, id: 'circular', icon: '🌍', name: 'Globale Kreislauf-Ära', bonus: 'Gemeinwohl & Abwärme-Rechenzentren geben den Ton an.' },
  { minYear: 2150, id: 'fusion', icon: '🛰️', name: 'Fusions- & Orbital-Zeitalter', bonus: 'Ultra-günstige Energie und globale Konzerne.' },
  { minYear: 2220, id: 'interplanetary', icon: '🌌', name: 'Interplanetare Dynastie-Ära', bonus: 'Legendäre Jahrhundert-Familien prägen die Zukunft.' }
];

export function getCalendarYear(state) {
  const startYear = state?.engagement?.startYear || 2026;
  return startYear + Math.floor(((state?.month || 1) - 1) / 12);
}

export function getCurrentEra(year) {
  let era = ERAS[0];
  for (const e of ERAS) {
    if (year >= e.minYear) era = e;
  }
  return era;
}

export function recordFamilyTreeMember(state, dyn, storage, saveDynFn) {
  if (!state || !dyn) return;
  dyn.familyTree ||= [];
  const startYear = state.engagement?.startYear || 2026;
  const endYear = getCalendarYear(state);
  const gen = state.lifecycle?.generation || (dyn.familyTree.length + 1);
  const m = computeMetrics(state);
  const era = getCurrentEra(endYear);
  const key = `${gen}-${state.founderName}-${startYear}`;
  if (dyn.familyTree.some((f) => f.key === key)) return;
  dyn.familyTree.push({
    key,
    generation: gen,
    founderName: state.founderName || 'Gründer:in',
    companyName: state.companyName || 'GründerWerk',
    ideaId: state.ideaId,
    years: `${startYear}–${endYear}`,
    endYear,
    eraIcon: era.icon,
    eraName: era.name,
    wealth: Math.round(m.totalFounderWealth || 0)
  });
  dyn.familyTree = dyn.familyTree.slice(-30);
  if (saveDynFn) saveDynFn(dyn, storage);
}

// ==================== 2. WÄHLBARE SIEG-ZIELE / SPIEL-MODI ====================
export const VICTORY_GOALS = [
  { id: 'sandbox', icon: '♾️', name: 'Endlos-Sandbox', desc: 'Kein festes Ende — spiele frei über Jahrhunderte.' },
  { id: 'billionaire', icon: '💎', name: '10-Mio.-Imperium', desc: 'Erreiche 10.000.000 € Gesamtvermögen.' },
  { id: 'century', icon: '🏛️', name: '100-Jahre-Dynastie', desc: 'Führe deine Familie bis ins Jahr 2126 (100 Jahre).' },
  { id: 'market_king', icon: '👑', name: 'Marktführer-Sprint', desc: 'Erreiche Phase 4 (Konzern) & überhole deinen Rivalen.' }
];

export function evaluateVictoryGoal(state) {
  const goalId = state?.engagement?.victoryGoal || 'sandbox';
  const def = VICTORY_GOALS.find((g) => g.id === goalId) || VICTORY_GOALS[0];
  if (goalId === 'sandbox') return { def, pct: 0, achieved: false, statusText: 'Freies Spiel' };
  const m = computeMetrics(state);
  if (goalId === 'billionaire') {
    const w = Math.max(0, m.totalFounderWealth || 0);
    const pct = Math.min(100, Math.round((w / 10000000) * 100));
    return { def, pct, achieved: w >= 10000000, statusText: `${Math.round(w / 1000).toLocaleString('de-DE')}k / 10.000k €` };
  }
  if (goalId === 'century') {
    const year = getCalendarYear(state);
    const doneYears = Math.max(0, year - 2026);
    const pct = Math.min(100, Math.round((doneYears / 100) * 100));
    return { def, pct, achieved: year >= 2126, statusText: `Jahr ${year} / 2126` };
  }
  if (goalId === 'market_king') {
    const phaseIdx = state.engagement?.phaseIdx || 0;
    const ahead = !state.rival?.active || (state.customers || 0) > (state.rival.customers || 0);
    const pct = Math.min(100, Math.round((phaseIdx / 3) * 75 + (ahead ? 25 : 0)));
    return { def, pct, achieved: phaseIdx >= 3 && ahead, statusText: `Phase ${phaseIdx + 1}/4 · ${ahead ? 'Vor Rivale' : 'Rivale voraus'}` };
  }
  return { def, pct: 0, achieved: false, statusText: '' };
}

// ==================== 3. SPEZIAL-MECHANIKEN: LOGISTIK & BITCOIN-MINING ====================
export function ensureSectorOps(state) {
  if (!state) return null;
  state.sectorOps ||= {};
  if (state.ideaId === 'logistik-spedition' && !state.sectorOps.logistics) {
    state.sectorOps.logistics = {
      dieselTrucks: 2,
      eTrucks: 0,
      hubs: 1,
      routeTech: 1,
      lastNetIncome: 0
    };
  }
  if (state.ideaId === 'bitcoin-mining' && !state.sectorOps.mining) {
    state.sectorOps.mining = {
      racks: 3,
      ctPerKwh: 12,
      heatNetwork: false,
      btcPrice: 68000,
      btcBalance: 0.08,
      halvingIn: 24,
      halvings: 0,
      lastMinedBtc: 0,
      lastPowerCost: 0
    };
  }
  return state.sectorOps;
}

export function computeLogisticsMonthly(log) {
  if (!log) return { gross: 0, maut: 0, net: 0, eSharePct: 0, totalTrucks: 0 };
  const totalTrucks = (log.dieselTrucks || 0) + (log.eTrucks || 0);
  const hubMult = 1 + Math.max(0, (log.hubs || 1) - 1) * 0.18;
  const routeMult = 1 + Math.max(0, (log.routeTech || 1) - 1) * 0.12;
  const gross = Math.round(((log.dieselTrucks || 0) * 2350 + (log.eTrucks || 0) * 2650) * hubMult * routeMult);
  const maut = (log.dieselTrucks || 0) * 700 + (log.eTrucks || 0) * 200; // E-LKW zahlen 0 € CO2-Maut, nur Ladestrom
  return {
    gross,
    maut,
    net: gross - maut,
    totalTrucks,
    eSharePct: totalTrucks > 0 ? Math.round(((log.eTrucks || 0) / totalTrucks) * 100) : 0
  };
}

export function computeMiningMonthly(min) {
  if (!min) return { hashrateTh: 0, minedBtc: 0, powerCost: 0, heatIncome: 0, treasuryEur: 0 };
  const hashrateTh = (min.racks || 0) * 120;
  const halvingDiv = Math.pow(2, min.halvings || 0);
  const minedBtc = +((min.racks || 0) * 0.018 / halvingDiv).toFixed(4);
  const powerCost = Math.round((min.racks || 0) * (min.ctPerKwh || 12) * 48);
  const heatIncome = min.heatNetwork ? 1800 : 0;
  const treasuryEur = Math.round((min.btcBalance || 0) * (min.btcPrice || 68000));
  return { hashrateTh, minedBtc, powerCost, heatIncome, treasuryEur };
}

export function processSectorOpsMonth(state, report) {
  const lc = state.lifecycle;
  if (lc?.enabled && !lc.hasBigCompany) return;
  const ops = ensureSectorOps(state);
  if (!ops) return;

  if (state.ideaId === 'logistik-spedition' && ops.logistics) {
    const res = computeLogisticsMonthly(ops.logistics);
    state.cash += res.net;
    ops.logistics.lastNetIncome = res.net;
    if (report) report.sectorCash = res.net;
  }

  if (state.ideaId === 'bitcoin-mining' && ops.mining) {
    const min = ops.mining;
    // Realistischer BTC-Kurs-Zyklus (schwankt monatlich ±11 %, Halving-Rückenwind)
    const swing = (nextRandom(state) - 0.485) * 0.22;
    min.btcPrice = Math.max(28000, Math.min(240000, Math.round(min.btcPrice * (1 + swing))));

    min.halvingIn -= 1;
    if (min.halvingIn <= 0) {
      min.halvings += 1;
      min.halvingIn = 36;
      min.btcPrice = Math.min(240000, Math.round(min.btcPrice * 1.28));
      pushNews(state, 'Bitcoin-Halving ₿', `Halving #${min.halvings} erreicht! Block-Ertrag halbiert, BTC-Kurs springt auf ${min.btcPrice.toLocaleString('de-DE')} €!`);
    }

    const res = computeMiningMonthly(min);
    min.btcBalance = +(min.btcBalance + res.minedBtc).toFixed(4);
    min.lastMinedBtc = res.minedBtc;
    min.lastPowerCost = res.powerCost;
    const netEur = res.heatIncome - res.powerCost;
    state.cash += netEur;
    if (report) report.sectorCash = netEur;
  }
}

export function performSectorOpAction(state, action) {
  const ops = ensureSectorOps(state);
  if (!ops) return { ok: false, message: 'Keine Branchen-Aktion verfügbar.' };

  // LOGISTIK (v18.0: progressive Preise + Obergrenzen: max. 50 LKW, 12 Hubs, St. 20 Routen-KI)
  if (state.ideaId === 'logistik-spedition' && ops.logistics) {
    const log = ops.logistics;
    const totalTrucks = (log.dieselTrucks || 0) + (log.eTrucks || 0);
    if (action === 'buy_diesel') {
      if (totalTrucks >= 50) return { ok: false, message: 'Maximale Flottengröße (50 LKW) erreicht! Skaliere weiter über M&A & Weltkarte.' };
      const cost = Math.round(22000 * Math.pow(1.08, Math.max(0, totalTrucks - 2)));
      if (state.cash < cost) return { ok: false, message: `Du brauchst ${cost.toLocaleString('de-DE')} € für einen Diesel-LKW.` };
      state.cash -= cost;
      log.dieselTrucks += 1;
      return { ok: true, message: `🚛 Neuer Diesel-LKW im Fuhrpark (${totalTrucks + 1}/50 · -${cost.toLocaleString('de-DE')} €)!` };
    }
    if (action === 'buy_etruck') {
      if (totalTrucks >= 50) return { ok: false, message: 'Maximale Flottengröße (50 LKW) erreicht!' };
      const cost = Math.round(36000 * Math.pow(1.08, Math.max(0, totalTrucks - 2)));
      if (state.cash < cost) return { ok: false, message: `Du brauchst ${cost.toLocaleString('de-DE')} € für einen E-LKW inkl. Ladesäule.` };
      state.cash -= cost;
      log.eTrucks += 1;
      state.extraImpact = +((state.extraImpact || 0) + 0.05).toFixed(2);
      return { ok: true, confetti: true, message: `⚡ Neuer E-LKW (${totalTrucks + 1}/50 · -${cost.toLocaleString('de-DE')} €)! 0 € CO₂-Maut!` };
    }
    if (action === 'build_hub') {
      if ((log.hubs || 1) >= 12) return { ok: false, message: 'Maximale Hub-Anzahl (12/12) erreicht!' };
      const cost = Math.round(65000 * Math.pow(1.25, Math.max(0, (log.hubs || 1) - 1)));
      if (state.cash < cost) return { ok: false, message: `Du brauchst ${cost.toLocaleString('de-DE')} € für Autobahn-Hub #${(log.hubs || 1) + 1}.` };
      state.cash -= cost;
      log.hubs += 1;
      state.customers += 8;
      return { ok: true, confetti: true, message: `🏗️ Autobahn-Hub #${log.hubs}/12 eröffnet (-${cost.toLocaleString('de-DE')} €)!` };
    }
    if (action === 'upgrade_route') {
      if ((log.routeTech || 1) >= 20) return { ok: false, message: 'Maximale KI-Routen-Stufe (20/20) erreicht!' };
      const cost = Math.round(14000 * Math.pow(1.28, Math.max(0, (log.routeTech || 1) - 1)));
      if (state.cash < cost) return { ok: false, message: `Du brauchst ${cost.toLocaleString('de-DE')} € für KI-Routen-Stufe ${(log.routeTech || 1) + 1}.` };
      state.cash -= cost;
      log.routeTech += 1;
      state.knowledge = (state.knowledge || 0) + 1;
      return { ok: true, message: `🗺️ KI-Routen-Optimierung Stufe ${log.routeTech}/20 (-${cost.toLocaleString('de-DE')} €)!` };
    }
  }

  // BITCOIN-MINING (v18.0: progressive Preise + max. 50 Racks)
  if (state.ideaId === 'bitcoin-mining' && ops.mining) {
    const min = ops.mining;
    if (action === 'buy_rack') {
      if ((min.racks || 0) >= 50) return { ok: false, message: 'Maximale Rechenzentrums-Größe (50 Racks) erreicht!' };
      const cost = Math.round(24000 * Math.pow(1.09, Math.max(0, (min.racks || 3) - 3)));
      if (state.cash < cost) return { ok: false, message: `Du brauchst ${cost.toLocaleString('de-DE')} € für ASIC-Rack #${(min.racks || 0) + 1}.` };
      state.cash -= cost;
      min.racks += 1;
      return { ok: true, message: `⚡ ASIC-Rack #${min.racks}/50 online (-${cost.toLocaleString('de-DE')} € · +120 TH/s)!` };
    }
    if (action === 'sign_ppa') {
      if (min.ctPerKwh <= 4) return { ok: false, message: 'Du hast bereits den günstigsten Direkt-Stromtarif (4 ct/kWh)!' };
      if (state.cash < 28000) return { ok: false, message: 'Du brauchst 28.000 € für den Wind-/Wasser-Stromvertrag (PPA).' };
      state.cash -= 28000;
      min.ctPerKwh = Math.max(4, min.ctPerKwh - 2);
      state.extraImpact = +((state.extraImpact || 0) + 0.06).toFixed(2);
      return { ok: true, confetti: true, message: `🌬️ Ökostrom-PPA unterzeichnet! Strompreis sinkt auf ${min.ctPerKwh} ct/kWh!` };
    }
    if (action === 'build_heat') {
      if (min.heatNetwork) return { ok: false, message: 'Fernwärme-Anschluss ist bereits aktiv!' };
      if (state.cash < 35000) return { ok: false, message: 'Du brauchst 35.000 € für den Abwärme-Anschluss.' };
      state.cash -= 35000;
      min.heatNetwork = true;
      state.extraImpact = +((state.extraImpact || 0) + 0.15).toFixed(2);
      return { ok: true, confetti: true, message: '🌿 Abwärme-Fernwärmenetz aktiv! +1.800 €/Mon. stabile Einnahmen & +0,15 Gemeinwohl!' };
    }
    if (action === 'sell_btc_half' || action === 'sell_btc_all') {
      if (min.btcBalance <= 0.0005) return { ok: false, message: 'Keine BTC im Treasury zum Verkaufen.' };
      const sellAmt = action === 'sell_btc_all' ? min.btcBalance : +(min.btcBalance * 0.5).toFixed(4);
      const eurOut = Math.round(sellAmt * min.btcPrice);
      min.btcBalance = Math.max(0, +(min.btcBalance - sellAmt).toFixed(4));
      state.cash += eurOut;
      return { ok: true, confetti: eurOut >= 10000, message: `💶 ${sellAmt.toFixed(4)} BTC zum Kurs von ${min.btcPrice.toLocaleString('de-DE')} € verkauft → +${eurOut.toLocaleString('de-DE')} €!` };
    }
  }

  return { ok: false, message: 'Aktion nicht verfügbar.' };
}

// ==================== 4. KONJUNKTUR-ZYKLEN, PRESTIGE-LIGEN, FLASH-DEALS & CHECK-IN ====================
export const MARKET_CYCLES = [
  { id: 'boom', icon: '🟢', name: 'Boom', desc: 'Starke Nachfrage & hohe Kauflaune (+8 % Kunden-Schwung).' },
  { id: 'stable', icon: '🟡', name: 'Stabil', desc: 'Ausgeglichener Markt mit planbarem Wachstum.' },
  { id: 'crisis', icon: '🔴', name: 'Krise', desc: 'Vorsichtige Kunden — aber beste Zeit für antizyklische Schnäppchen!' }
];

export function getPrestigeLeague(score = 0) {
  const n = Number(score) || 0;
  if (n >= 5000000) return { icon: '👑', name: 'Legende', label: '👑 Legende' };
  if (n >= 1000000) return { icon: '💎', name: 'Platin', label: '💎 Platin' };
  if (n >= 250000) return { icon: '🥇', name: 'Gold', label: '🥇 Gold' };
  if (n >= 50000) return { icon: '🥈', name: 'Silber', label: '🥈 Silber' };
  return { icon: '🥉', name: 'Bronze', label: '🥉 Bronze' };
}

export function getMarketCycle(state) {
  const id = state?.engagement?.marketCycle || 'stable';
  return MARKET_CYCLES.find((c) => c.id === id) || MARKET_CYCLES[1];
}

const FLASH_DEALS = [
  { id: 'fd_leads', icon: '⚡', title: 'Flash-Deal: Messe-Restplätze', desc: '+18 Interessenten & +8 Hype für nur 1.200 €!', cost: 1200, apply: (s) => { s.demandFunnel = (s.demandFunnel || 0) + 18; s.hype = Math.min(100, (s.hype || 0) + 8); } },
  { id: 'fd_fame', icon: '🏆', title: 'Flash-Deal: Podcast-Gastauftritt', desc: '+20 Ruhm & +6 Hype für nur 800 €!', cost: 800, apply: (s) => { s.engagement.fame = (s.engagement.fame || 0) + 20; s.hype = Math.min(100, (s.hype || 0) + 6); } },
  { id: 'fd_know', icon: '📚', title: 'Flash-Deal: Masterclass-Restplatz', desc: '+4 Wissen & +5 Zufriedenheit für nur 600 €!', cost: 600, apply: (s) => { s.knowledge = (s.knowledge || 0) + 4; if (s.privateLife) s.privateLife.happiness = Math.min(100, (s.privateLife.happiness || 70) + 5); } }
];

export function processMarketCycleAndFlash(state) {
  const e = state.engagement;
  if (!e) return;
  if (!e.marketCycle) e.marketCycle = 'stable';
  if (!e.marketCycleLeft) e.marketCycleLeft = 6;
  e.marketCycleLeft -= 1;
  if (e.marketCycleLeft <= 0) {
    const r = nextRandom(state);
    e.marketCycle = r < 0.36 ? 'boom' : r < 0.78 ? 'stable' : 'crisis';
    e.marketCycleLeft = 6 + Math.floor(nextRandom(state) * 6);
    const cyc = getMarketCycle(state);
    pushNews(state, `Konjunktur-Wetter ${cyc.icon}`, `Die Wirtschaft wechselt in die Phase „${cyc.name}“: ${cyc.desc}`);
  }
  // Boom gibt kleinen Nachfrage-Schwung
  const hasBig = !state.lifecycle?.enabled || Boolean(state.lifecycle.hasBigCompany);
  if (hasBig && e.marketCycle === 'boom' && state.customers > 0) {
    state.demandFunnel = (state.demandFunnel || 0) + Math.max(2, Math.round(state.customers * 0.04));
  }
  // Flash-Deal alle 5 Monate (nur 1 Monat gültig!)
  if (hasBig && state.month >= 4 && state.month % 5 === 0) {
    const d = FLASH_DEALS[Math.floor(nextRandom(state) * FLASH_DEALS.length)];
    e.flashDeal = { id: d.id, icon: d.icon, title: d.title, desc: d.desc, cost: d.cost, expiresMonth: state.month };
  } else if (e.flashDeal && e.flashDeal.expiresMonth < state.month) {
    e.flashDeal = null;
  }
}

export function claimFlashDeal(state) {
  const fd = state?.engagement?.flashDeal;
  if (!fd) return { ok: false, message: 'Kein aktiver Flash-Deal.' };
  if (state.cash < fd.cost) return { ok: false, message: `Du brauchst ${fd.cost.toLocaleString('de-DE')} € für diesen Flash-Deal.` };
  const def = FLASH_DEALS.find((d) => d.id === fd.id);
  if (!def) return { ok: false, message: 'Deal abgelaufen.' };
  state.cash -= fd.cost;
  def.apply(state);
  state.engagement.flashDeal = null;
  return { ok: true, message: `⚡ ${def.title} geschnappt! (${def.desc})` };
}

export function claimDailyCheckin(state, storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  if (!state?.engagement || !storage) return null;
  const today = new Date().toISOString().slice(0, 10);
  try {
    if (storage.getItem('gruenderwerk_checkin_day') === today) return null;
    storage.setItem('gruenderwerk_checkin_day', today);
    state.engagement.fame = (state.engagement.fame || 0) + 10;
    return { fame: 10, day: today };
  } catch {
    return null;
  }
}
