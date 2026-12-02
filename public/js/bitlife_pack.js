// v17.0: BitLife-20-Paket (Ribbons, Timeline, Grauzonen & Gericht/Anwalt, Promi-Aktionen,
// Auswandern, Arzt & Vorsorge, 5 Lizenzen) + Spezial-Cockpits für Frisör, Autohandel, Taxi & Landwirt.
import { computeMetrics, nextRandom, pushNews } from './engine.js';
import { WORLD_COUNTRIES } from './global_empire.js';
import { ensurePrivateDeep } from './privatelife_deep.js';

// ==================== 1. 18 SAMMELBARE LEBENS-RIBBONS ====================
export const LIFE_RIBBONS = [
  { id: 'rib_rich', icon: '💎', name: 'Milliardär:in', check: (s, m) => (m.totalFounderWealth || 0) >= 1_000_000_000 },
  { id: 'rib_million', icon: '💵', name: 'Selfmade-Millionär', check: (s, m) => (m.totalFounderWealth || 0) >= 1_000_000 },
  { id: 'rib_family', icon: '❤️', name: 'Familienmensch', check: (s) => (s.privateLife?.children || 0) >= 2 && (s.privateLife?.relationshipStage || 0) >= 3 },
  { id: 'rib_travel', icon: '✈️', name: 'Weltreisender', check: (s) => (s.privateLife?.deep?.vacationsTaken?.length || 0) >= 3 },
  { id: 'rib_scholar', icon: '🎓', name: 'Akademiker:in', check: (s) => (s.knowledge || 0) >= 20 },
  { id: 'rib_hero', icon: '🌿', name: 'Gemeinwohl-Held', check: (s, m) => (m.impactMultiplier || 1) >= 1.5 },
  { id: 'rib_celeb', icon: '🌟', name: 'Medien-Star', check: (s) => (s.bitlife?.booksWritten || 0) >= 1 || (s.hype || 0) >= 90 },
  { id: 'rib_rebel', icon: '🕶️', name: 'Rebell:in', check: (s) => (s.bitlife?.grayDeals || 0) >= 2 },
  { id: 'rib_taxfox', icon: '🦊', name: 'Steuerfuchs', check: (s) => ['vvgmbh', 'holding', 'ggmbh'].includes(s.legalForm) },
  { id: 'rib_tycoon', icon: '🗺️', name: 'Welt-Tycoon', check: (s) => (s.globalEmpire?.worldProps?.length || 0) >= 3 },
  { id: 'rib_merger', icon: '⚡', name: 'M&A-Hai', check: (s) => (s.globalEmpire?.mergeMultiplier || 1) >= 1.4 },
  { id: 'rib_pilot', icon: '✈️', name: 'Überflieger (PPL)', check: (s) => (s.bitlife?.licenses || []).includes('ppl') },
  { id: 'rib_master', icon: '🏆', name: 'Meisterbetrieb', check: (s) => (s.bitlife?.licenses || []).includes('meister') },
  { id: 'rib_expat', icon: '🌍', name: 'Weltbürger:in', check: (s) => (s.bitlife?.residenceCountry || 'de') !== 'de' },
  { id: 'rib_healthy', icon: '💪', name: 'Vorbildlich Fit', check: (s) => (s.privateLife?.deep?.routines?.length || 0) >= 3 },
  { id: 'rib_petlover', icon: '🐾', name: 'Tierfreund:in', check: (s) => (s.privateLife?.deep?.pets?.length || 0) >= 2 },
  { id: 'rib_lawyer', icon: '⚖️', name: 'Gerichts-Sieger', check: (s) => (s.bitlife?.lawsuitsWon || 0) >= 1 },
  { id: 'rib_dynasty', icon: '🌳', name: 'Dynastie-Gründer', check: (s) => (s.lifecycle?.generation || 1) >= 2 }
];

export const LICENSES_CATALOG = [
  { id: 'car_b', icon: '🚗', name: 'Auto-Führerschein (Klasse B)', cost: 1800, desc: 'Pflicht für eigene PKW & Mobilität (+8 Glück).' },
  { id: 'truck_ce', icon: '🚛', name: 'LKW-Führerschein (Klasse CE)', cost: 3400, desc: '+2 Wissen & Bonus für Logistik-Branche.' },
  { id: 'boat_sbf', icon: '⛵', name: 'Sportboot-Führerschein (SBF)', cost: 1200, desc: '-8 Stress & ideal fürs eigene Segelboot.' },
  { id: 'ppl', icon: '🛩️', name: 'Privatpiloten-Lizenz (PPL)', cost: 11500, desc: '+15 Hype, +30 Ruhm & ultimativer Status!' },
  { id: 'meister', icon: '🏅', name: 'Handwerks-Meisterbrief', cost: 4800, desc: '+4 Wissen, +20 Ruhm & Top-Vertrauen bei Kunden.' }
];

export function ensureBitlife(state) {
  if (!state) return null;
  state.bitlife ||= {
    residenceCountry: 'de',
    licenses: [],
    booksWritten: 0,
    bookRoyaltyMonthly: 0,
    grayDeals: 0,
    lawsuitsWon: 0,
    pendingLawsuit: null,
    timeline: [],
    ribbons: []
  };
  const bl = state.bitlife;
  bl.licenses ||= [];
  bl.timeline ||= [];
  bl.ribbons ||= [];
  return bl;
}

export function addTimelineEntry(state, emoji, text) {
  const bl = ensureBitlife(state);
  if (!bl) return;
  bl.timeline.unshift({ month: state.month, emoji, text });
  bl.timeline = bl.timeline.slice(0, 40);
}

export function evaluateLifeRibbons(state) {
  const bl = ensureBitlife(state);
  if (!bl) return [];
  const m = computeMetrics(state);
  for (const r of LIFE_RIBBONS) {
    if (!bl.ribbons.includes(r.id) && r.check(state, m)) {
      bl.ribbons.push(r.id);
      addTimelineEntry(state, r.icon, `Lebens-Band freigeschaltet: „${r.name}“!`);
    }
  }
  return bl.ribbons.map((id) => LIFE_RIBBONS.find((r) => r.id === id)).filter(Boolean);
}

// ==================== 2. BITLIFE-AKTIONEN (ARZT, LIZENZEN, PROMI, AUSWANDERN, GRAUZONE, GERICHT) ====================
export function performBitlifeAction(state, action, arg) {
  const bl = ensureBitlife(state);
  const d = ensurePrivateDeep(state);
  const life = state.privateLife;
  if (!bl) return { ok: false, message: 'Nicht verfügbar.' };

  if (action === 'buy-license') {
    const lic = LICENSES_CATALOG.find((l) => l.id === arg);
    if (!lic) return { ok: false, message: 'Lizenz unbekannt.' };
    if (bl.licenses.includes(lic.id)) return { ok: false, message: 'Bereits erworben!' };
    if (life.savings < lic.cost) return { ok: false, message: `Du brauchst ${lic.cost.toLocaleString('de-DE')} € Privat-Erspartes.` };
    life.savings -= lic.cost;
    bl.licenses.push(lic.id);
    if (lic.id === 'car_b') { d.hasLicense = true; life.happiness = Math.min(100, life.happiness + 8); }
    if (lic.id === 'truck_ce') state.knowledge = (state.knowledge || 0) + 2;
    if (lic.id === 'boat_sbf') d.stress = Math.max(0, d.stress - 8);
    if (lic.id === 'ppl') { state.hype = Math.min(100, (state.hype || 0) + 15); if (state.engagement) state.engagement.fame += 30; }
    if (lic.id === 'meister') { state.knowledge = (state.knowledge || 0) + 4; if (state.engagement) state.engagement.fame += 20; }
    addTimelineEntry(state, lic.icon, `${lic.name} bestanden!`);
    evaluateLifeRibbons(state);
    return { ok: true, confetti: true, message: `${lic.icon} ${lic.name} bestanden!` };
  }

  if (action === 'doctor-check') {
    if (life.savings < 140) return { ok: false, message: 'Vorsorge-Check kostet 140 €.' };
    life.savings -= 140;
    d.stress = Math.max(0, d.stress - 10);
    if (state.lifecycle?.enabled) state.lifecycle.health = Math.min(100, (state.lifecycle.health || 75) + 12);
    life.happiness = Math.min(100, life.happiness + 5);
    addTimelineEntry(state, '🩺', 'Arzt-Checkup & Vorsorge: Top-Werte!');
    return { ok: true, message: '🩺 Arzt-Checkup erledigt: +12 Gesundheit & -10 Stress!' };
  }

  if (action === 'doctor-reha') {
    if (life.savings < 950) return { ok: false, message: 'Reha-Kur kostet 950 €.' };
    life.savings -= 950;
    d.stress = Math.max(0, d.stress - 32);
    if (state.lifecycle?.enabled) {
      state.lifecycle.health = Math.min(100, (state.lifecycle.health || 75) + 25);
      state.lifecycle.energy = Math.min(100, (state.lifecycle.energy || 70) + 25);
    }
    life.happiness = Math.min(100, life.happiness + 12);
    addTimelineEntry(state, '🏥', 'Erholsame Reha-Kur abgeschlossen.');
    return { ok: true, confetti: true, message: '🏥 Reha-Kur wirkt Wunder: -32 Stress, +25 Gesundheit & +25 Energie!' };
  }

  if (action === 'emigrate') {
    const c = WORLD_COUNTRIES.find((x) => x.id === arg);
    if (!c) return { ok: false, message: 'Zielland unbekannt.' };
    if (bl.residenceCountry === c.id) return { ok: false, message: `Du wohnst bereits in ${c.name}!` };
    if (life.savings < 3500) return { ok: false, message: 'Umzug ins Ausland kostet 3.500 € Privat-Erspartes.' };
    life.savings -= 3500;
    bl.residenceCountry = c.id;
    life.happiness = Math.min(100, life.happiness + 10);
    addTimelineEntry(state, c.emoji, `Ausgewandert nach ${c.name}!`);
    evaluateLifeRibbons(state);
    return { ok: true, confetti: true, message: `${c.emoji} Umzug nach ${c.name} geschafft! (${c.taxHint})` };
  }

  if (action === 'fame-book') {
    if ((state.engagement?.fame || 0) < 25) return { ok: false, message: 'Du brauchst mindestens 25 Ruhm für einen Buch-Deal.' };
    bl.booksWritten += 1;
    bl.bookRoyaltyMonthly += 650;
    life.savings += 2200;
    state.hype = Math.min(100, (state.hype || 0) + 10);
    addTimelineEntry(state, '📖', `Bestseller-Buch #${bl.booksWritten} veröffentlicht (+650 €/Mon. Tantiemen)!`);
    evaluateLifeRibbons(state);
    return { ok: true, confetti: true, message: `📖 Buch #${bl.booksWritten} veröffentlicht! +2.200 € Vorschuss & +650 €/Mon. Tantiemen!` };
  }

  if (action === 'fame-tv') {
    if ((state.engagement?.fame || 0) < 20) return { ok: false, message: 'Du brauchst mindestens 20 Ruhm für TV-Talkshows.' };
    life.savings += 1800;
    state.hype = Math.min(100, (state.hype || 0) + 12);
    state.demandFunnel = (state.demandFunnel || 0) + 16;
    addTimelineEntry(state, '📺', 'Auftritt in der Abend-Talkshow (+12 Hype, +1.800 € Honorar)!');
    return { ok: true, confetti: true, message: '📺 Starker TV-Auftritt! +1.800 € Honorar, +12 Hype & +16 Interessenten!' };
  }

  if (action === 'gray-deal') {
    if (bl.pendingLawsuit) return { ok: false, message: 'Löse zuerst deinen offenen Gerichtsprozess!' };
    bl.grayDeals += 1;
    const caught = nextRandom(state) < 0.36;
    if (!caught) {
      const gain = 14000;
      state.cash += gain;
      addTimelineEntry(state, '🕶️', `Grauzonen-Deal durchgezogen (+${gain.toLocaleString('de-DE')} €).`);
      evaluateLifeRibbons(state);
      return { ok: true, confetti: true, message: `🕶️ Grauzonen-Deal gelungen: +${gain.toLocaleString('de-DE')} € — aber pass auf das Finanzamt auf!` };
    }
    bl.pendingLawsuit = { title: 'Anklage wegen Steuer-/Wirtschaftsverstoß!', penalty: 18000 };
    addTimelineEntry(state, '⚖️', 'Aufgeflogen! Ein Gerichtsverfahren wurde eröffnet.');
    return { ok: true, message: '🚨 Aufgeflogen! Ein Gerichtsverfahren wurde eröffnet — wähle jetzt deine Verteidigung!' };
  }

  if (action === 'resolve-lawsuit') {
    if (!bl.pendingLawsuit) return { ok: false, message: 'Kein offener Gerichtsprozess.' };
    const pen = bl.pendingLawsuit.penalty || 18000;
    if (arg === 'settle') {
      const cost = Math.round(pen * 0.4);
      state.cash = Math.max(0, state.cash - cost);
      bl.pendingLawsuit = null;
      addTimelineEntry(state, '🤝', `Gerichtsverfahren per Vergleich beendet (-${cost.toLocaleString('de-DE')} €).`);
      return { ok: true, message: `🤝 Vergleich gezahlt (-${cost.toLocaleString('de-DE')} €) — Akte geschlossen.` };
    }
    const isStar = arg === 'star-lawyer';
    const fee = isStar ? 6000 : 1200;
    if (state.cash < fee) return { ok: false, message: `Anwaltskosten betragen ${fee.toLocaleString('de-DE')} €.` };
    state.cash -= fee;
    const win = nextRandom(state) < (isStar ? 0.84 : 0.42);
    bl.pendingLawsuit = null;
    if (win) {
      bl.lawsuitsWon += 1;
      state.cash += 10000;
      if (state.engagement) state.engagement.fame += 20;
      addTimelineEntry(state, '⚖️', 'Prozess gewonnen (+10.000 € Schadensersatz)!');
      evaluateLifeRibbons(state);
      return { ok: true, confetti: true, message: '⚖️ Freispruch & Prozess gewonnen! +10.000 € Schadensersatz & +20 Ruhm!' };
    }
    state.cash = Math.max(0, state.cash - pen);
    state.hype = Math.max(0, (state.hype || 0) - 10);
    addTimelineEntry(state, '💥', `Prozess verloren (-${pen.toLocaleString('de-DE')} € Strafe).`);
    return { ok: true, message: `💥 Prozess verloren! Strafe -${pen.toLocaleString('de-DE')} € & -10 Hype.` };
  }

  return { ok: false, message: 'Unbekannte BitLife-Aktion.' };
}

// ==================== 3. SPEZIAL-COCKPITS FÜR FRISÖR, AUTOHANDEL, TAXI & LANDWIRT ====================
export function ensureCraftOps(state) {
  if (!state) return null;
  state.sectorOps ||= {};
  if (state.ideaId === 'frisoer-salon' && !state.sectorOps.salon) {
    state.sectorOps.salon = { chairs: 2, branches: 1, productLine: false, onlineBooking: false };
  }
  if (state.ideaId === 'autohandel' && !state.sectorOps.autohandel) {
    state.sectorOps.autohandel = { carsInStock: 4, detailingHall: false, financePartner: false };
  }
  if (state.ideaId === 'taxi-zentrale' && !state.sectorOps.taxi) {
    state.sectorOps.taxi = { eTaxis: 2, healthContract: false, ownApp: false, vipFleet: false };
  }
  if (state.ideaId === 'landwirtschaft' && !state.sectorOps.farm) {
    state.sectorOps.farm = { hectares: 25, gpsTractors: 1, farmShop: false, agriPv: false };
  }
  return state.sectorOps;
}

export function computeCraftMonthly(state) {
  const ops = ensureCraftOps(state);
  if (!ops) return 0;
  if (state.ideaId === 'frisoer-salon' && ops.salon) {
    const s = ops.salon;
    return Math.round((s.chairs * 1150 * s.branches) * (s.onlineBooking ? 1.18 : 1) + (s.productLine ? 1400 : 0));
  }
  if (state.ideaId === 'autohandel' && ops.autohandel) {
    const a = ops.autohandel;
    return Math.round(a.carsInStock * (a.detailingHall ? 1450 : 950) + (a.financePartner ? a.carsInStock * 380 : 0));
  }
  if (state.ideaId === 'taxi-zentrale' && ops.taxi) {
    const t = ops.taxi;
    return Math.round(t.eTaxis * 1650 * (t.ownApp ? 1.2 : 1) + (t.healthContract ? 2400 : 0) + (t.vipFleet ? 2900 : 0));
  }
  if (state.ideaId === 'landwirtschaft' && ops.farm) {
    const f = ops.farm;
    return Math.round(f.hectares * 95 * (1 + (f.gpsTractors - 1) * 0.16) + (f.farmShop ? 1900 : 0) + (f.agriPv ? 2800 : 0));
  }
  return 0;
}

export function performCraftOpAction(state, op) {
  const ops = ensureCraftOps(state);
  if (!ops) return { ok: false, message: 'Nicht verfügbar.' };

  // 1) FRISÖR (v18.0: progressive Preise + Caps: max. 50 Stühle, 12 Filialen)
  if (state.ideaId === 'frisoer-salon' && ops.salon) {
    const s = ops.salon;
    if (op === 'salon_chair') {
      if (s.chairs >= 50) return { ok: false, message: 'Maximale Stuhlanzahl (50/50) erreicht!' };
      const cost = Math.round(4500 * Math.pow(1.1, Math.max(0, s.chairs - 2)));
      if (state.cash < cost) return { ok: false, message: `Benötigt ${cost.toLocaleString('de-DE')} €.` };
      state.cash -= cost; s.chairs += 1; return { ok: true, message: `✂️ Bedienstuhl #${s.chairs}/50 eingerichtet (-${cost.toLocaleString('de-DE')} €)!` };
    }
    if (op === 'salon_branch') {
      if (s.branches >= 12) return { ok: false, message: 'Maximale Filialanzahl (12/12) erreicht!' };
      const cost = Math.round(32000 * Math.pow(1.28, Math.max(0, s.branches - 1)));
      if (state.cash < cost) return { ok: false, message: `Benötigt ${cost.toLocaleString('de-DE')} €.` };
      state.cash -= cost; s.branches += 1; state.customers += 18; return { ok: true, confetti: true, message: `🏪 Salon-Filiale #${s.branches}/12 eröffnet (-${cost.toLocaleString('de-DE')} €)!` };
    }
    if (op === 'salon_products') { if (s.productLine) return { ok: false, message: 'Schon aktiv!' }; if (state.cash < 8500) return { ok: false, message: 'Benötigt 8.500 €.' }; state.cash -= 8500; s.productLine = true; return { ok: true, confetti: true, message: '🧴 Eigene Bio-Pflegeserie gelauncht (+1.400 €/M.)!' }; }
    if (op === 'salon_booking') { if (s.onlineBooking) return { ok: false, message: 'Schon aktiv!' }; if (state.cash < 2800) return { ok: false, message: 'Benötigt 2.800 €.' }; state.cash -= 2800; s.onlineBooking = true; return { ok: true, message: '📱 Online-Terminbuchung aktiv (+18 % Auslastung)!' }; }
  }
  // 2) AUTOHANDEL (max. 50 Fahrzeuge auf dem Hof)
  if (state.ideaId === 'autohandel' && ops.autohandel) {
    const a = ops.autohandel;
    if (op === 'auto_buy_lot') {
      if (a.carsInStock >= 50) return { ok: false, message: 'Maximale Hof-Kapazität (50 Fahrzeuge) erreicht!' };
      const cost = Math.round(18000 * Math.pow(1.08, Math.max(0, Math.floor((a.carsInStock - 4) / 2))));
      if (state.cash < cost) return { ok: false, message: `Benötigt ${cost.toLocaleString('de-DE')} €.` };
      state.cash -= cost; a.carsInStock = Math.min(50, a.carsInStock + 2); return { ok: true, message: `🚗 +2 Fahrzeuge eingekauft (Bestand: ${a.carsInStock}/50 · -${cost.toLocaleString('de-DE')} €)!` };
    }
    if (op === 'auto_detail') { if (a.detailingHall) return { ok: false, message: 'Schon gebaut!' }; if (state.cash < 22000) return { ok: false, message: 'Benötigt 22.000 €.' }; state.cash -= 22000; a.detailingHall = true; return { ok: true, confetti: true, message: '✨ Eigene Aufbereitungs- & Smart-Repair-Halle aktiv!' }; }
    if (op === 'auto_finance') { if (a.financePartner) return { ok: false, message: 'Schon aktiv!' }; if (state.cash < 9500) return { ok: false, message: 'Benötigt 9.500 €.' }; state.cash -= 9500; a.financePartner = true; return { ok: true, confetti: true, message: '🏦 Bank-Finanzierungs-Partner angebunden (+380 €/Fahrzeug Provision)!' }; }
  }
  // 3) TAXI (max. 50 E-Taxis)
  if (state.ideaId === 'taxi-zentrale' && ops.taxi) {
    const t = ops.taxi;
    if (op === 'taxi_buy') {
      if (t.eTaxis >= 50) return { ok: false, message: 'Maximale Flottengröße (50 E-Taxis) erreicht!' };
      const cost = Math.round(21000 * Math.pow(1.09, Math.max(0, t.eTaxis - 2)));
      if (state.cash < cost) return { ok: false, message: `Benötigt ${cost.toLocaleString('de-DE')} €.` };
      state.cash -= cost; t.eTaxis += 1; return { ok: true, message: `🚕 E-Taxi #${t.eTaxis}/50 auf der Straße (-${cost.toLocaleString('de-DE')} €)!` };
    }
    if (op === 'taxi_health') { if (t.healthContract) return { ok: false, message: 'Schon aktiv!' }; if (state.cash < 11000) return { ok: false, message: 'Benötigt 11.000 €.' }; state.cash -= 11000; t.healthContract = true; return { ok: true, confetti: true, message: '🏥 Krankenkassen-Rahmenvertrag abgeschlossen (+2.400 €/M. planbare Fahrten)!' }; }
    if (op === 'taxi_app') { if (t.ownApp) return { ok: false, message: 'Schon aktiv!' }; if (state.cash < 14000) return { ok: false, message: 'Benötigt 14.000 €.' }; state.cash -= 14000; t.ownApp = true; return { ok: true, message: '📱 Eigene Taxi-Buchungs-App live (+20 % Flotten-Ertrag)!' }; }
    if (op === 'taxi_vip') { if (t.vipFleet) return { ok: false, message: 'Schon aktiv!' }; if (state.cash < 26000) return { ok: false, message: 'Benötigt 26.000 €.' }; state.cash -= 26000; t.vipFleet = true; return { ok: true, confetti: true, message: '🥂 VIP-Flughafen- & Chauffeur-Sparte eröffnet (+2.900 €/M.)!' }; }
  }
  // 4) LANDWIRT (max. 750 ha, max. 20 GPS-Traktoren)
  if (state.ideaId === 'landwirtschaft' && ops.farm) {
    const f = ops.farm;
    if (op === 'farm_land') {
      if (f.hectares >= 750) return { ok: false, message: 'Maximale Betriebsfläche (750 ha) erreicht!' };
      const cost = Math.round(16000 * Math.pow(1.08, Math.max(0, Math.floor((f.hectares - 25) / 15))));
      if (state.cash < cost) return { ok: false, message: `Benötigt ${cost.toLocaleString('de-DE')} €.` };
      state.cash -= cost; f.hectares = Math.min(750, f.hectares + 15); return { ok: true, message: `🌾 +15 Hektar Ackerland gepachtet (${f.hectares}/750 ha · -${cost.toLocaleString('de-DE')} €)!` };
    }
    if (op === 'farm_tractor') {
      if (f.gpsTractors >= 20) return { ok: false, message: 'Maximale Traktor-Flotte (20/20) erreicht!' };
      const cost = Math.round(24000 * Math.pow(1.18, Math.max(0, f.gpsTractors - 1)));
      if (state.cash < cost) return { ok: false, message: `Benötigt ${cost.toLocaleString('de-DE')} €.` };
      state.cash -= cost; f.gpsTractors += 1; return { ok: true, message: `🚜 GPS-Traktor #${f.gpsTractors}/20 im Einsatz (-${cost.toLocaleString('de-DE')} €)!` };
    }
    if (op === 'farm_shop') { if (f.farmShop) return { ok: false, message: 'Schon offen!' }; if (state.cash < 12000) return { ok: false, message: 'Benötigt 12.000 €.' }; state.cash -= 12000; f.farmShop = true; state.customers += 14; return { ok: true, confetti: true, message: '🧺 Hofladen & Bio-Abo-Kiste eröffnet (+1.900 €/M.)!' }; }
    if (op === 'farm_pv') { if (f.agriPv) return { ok: false, message: 'Schon gebaut!' }; if (state.cash < 29000) return { ok: false, message: 'Benötigt 29.000 €.' }; state.cash -= 29000; f.agriPv = true; state.extraImpact = +((state.extraImpact || 0) + 0.2).toFixed(2); return { ok: true, confetti: true, message: '☀️ Agri-PV & Biogasanlage online (+2.800 €/M. wetterunabhängiger Strom-Cashflow)!' }; }
  }
  return { ok: false, message: 'Aktion nicht verfügbar.' };
}

export function processBitlifeMonth(state) {
  const bl = ensureBitlife(state);
  if (!bl) return;
  if (bl.bookRoyaltyMonthly > 0) state.privateLife.savings += bl.bookRoyaltyMonthly;
  const lc = state.lifecycle;
  if (!lc?.enabled || lc.hasBigCompany) {
    const craftCash = computeCraftMonthly(state);
    if (craftCash > 0) state.cash += craftCash;
  }
  evaluateLifeRibbons(state);
}
