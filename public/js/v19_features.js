// v19.0: Meisterpflicht & Studienpflicht, Umschulung & Fortbildung,
// Branchenwechsel mit Qualifikationsprüfung & globale Live-Bestenliste mit eigenem Platz #X.
import { STARTUP_IDEAS } from './data.js';
import { ensureBitlife, addTimelineEntry } from './bitlife_pack.js';

// ==================== 1. MEISTERPFLICHT, STUDIENPFLICHT & FACHKUNDE ====================
export const SECTOR_QUALIFICATIONS = {
  // Meisterpflicht (§ 1 HwO)
  'frisoer-salon': { type: 'meister', reqAny: ['meister'], badge: '🏅 Meisterpflicht', label: 'Handwerks-Meisterbrief (Friseurhandwerk)' },
  'energie-netz': { type: 'meister', reqAny: ['meister', 'ing_studium'], badge: '🏅 Meister / 🎓 Ing.', label: 'Meisterbrief (Elektro/SHK) oder Ingenieur-Studium' },
  'immo-dev': { type: 'meister', reqAny: ['meister', 'ing_studium', 'finanz_studium'], badge: '🏅 Meister / 🎓 Bau-Studium', label: 'Bau-Meisterbrief, Bau-Studium oder § 34c-Sachkunde' },

  // IHK-Fachkunde / Konzession
  'taxi-zentrale': { type: 'ihk', reqAny: ['pbefg'], badge: '🪪 PBefG-Fachkunde', label: 'IHK-Fachkunde Personenbeförderung (PBefG)' },
  'logistik-spedition': { type: 'ihk', reqAny: ['pbefg'], badge: '🪪 IHK-Güterkraft', label: 'IHK-Fachkunde Güterkraftverkehr' },
  'landwirtschaft': { type: 'ihk', reqAny: ['agrar_schein'], badge: '🌾 Agrar-Abschluss', label: 'Agrar-Fachwirt / Landwirtschafts-Qualifikation' },

  // Studienpflicht / Akademische Zulassung
  'gesund-puls': { type: 'studium', reqAny: ['med_studium'], badge: '🎓 Studienpflicht', label: 'Medizin- / Gesundheits-Studium' },
  'pflege-sensorik': { type: 'studium', reqAny: ['med_studium', 'it_studium'], badge: '🎓 Studienpflicht', label: 'Gesundheits- oder MedTech-Studium' },
  'neuro-link': { type: 'studium', reqAny: ['med_studium', 'ing_studium'], badge: '🎓 Studienpflicht', label: 'Medizin- oder BioTech-Studium' },
  'gruen-konto': { type: 'studium', reqAny: ['finanz_studium'], badge: '🎓 BaFin / Studium', label: 'Finanz-/BWL-Studium oder Bankfachwirt' },
  'cyber-abwehr': { type: 'studium', reqAny: ['it_studium'], badge: '🎓 IT-Studium / Umschulung', label: 'Informatik-Studium oder IT-Security-Umschulung' },
  'humanoid-ai': { type: 'studium', reqAny: ['it_studium', 'ing_studium'], badge: '🎓 Studienpflicht', label: 'KI- oder Robotik-/Ingenieur-Studium' },
  'orbital-space': { type: 'studium', reqAny: ['ing_studium'], badge: '🎓 Studienpflicht', label: 'Luft- & Raumfahrt- / Ingenieur-Studium' },
  'ev-gigafactory': { type: 'studium', reqAny: ['ing_studium'], badge: '🎓 Studienpflicht', label: 'Maschinenbau- / Ingenieur-Studium' },
  'tunnel-mobility': { type: 'studium', reqAny: ['ing_studium'], badge: '🎓 Studienpflicht', label: 'Bau- / Tiefbau-Ingenieur-Studium' }
};

export const RETRAINING_CATALOG = [
  { id: 'meister', icon: '🏅', name: 'Handwerks-Meisterkurs (HWK)', cost: 4800, knowledge: 4, desc: 'Schaltet Meisterpflicht-Branchen (Frisör, Energie, Bau) dauerhaft frei!' },
  { id: 'it_studium', icon: '💻', name: 'IT- & KI-Umschulung / Fernstudium', cost: 5200, knowledge: 5, desc: 'Schaltet KI-Suite, Cyber-Abwehr & Robotik frei.' },
  { id: 'med_studium', icon: '🩺', name: 'Gesundheits- & BioTech-Studium', cost: 6500, knowledge: 6, desc: 'Schaltet Präventions-Tech, Pflege-Robotik & BioTech frei.' },
  { id: 'finanz_studium', icon: '🏦', name: 'BWL-/Finanz-Studium & Bankfachwirt', cost: 5800, knowledge: 5, desc: 'Schaltet Finanzkonto & Bau-Finanzierung frei (+5 % Bonität).' },
  { id: 'ing_studium', icon: '⚙️', name: 'Ingenieur-Fernstudium (M.Eng.)', cost: 7500, knowledge: 6, desc: 'Schaltet Raumfahrt, Gigafabrik, Tunnelbau & Energie frei.' },
  { id: 'pbefg', icon: '🚕', name: 'IHK-Fachkunde Personen- & Güterverkehr', cost: 2400, knowledge: 2, desc: 'Schaltet Taxi-Zentrale & Logistik-Spedition frei.' },
  { id: 'agrar_schein', icon: '🌾', name: 'Agrar-Fachwirt / Landwirtschafts-Schein', cost: 2900, knowledge: 3, desc: 'Schaltet den eigenen Landwirtschafts-Betrieb frei.' }
];

export const FORTBILDUNG_CATALOG = [
  { id: 'fb_leadership', icon: '🤝', name: 'Führungskräfte-Coaching', cost: 1400, knowledge: 2, desc: '+10 Team-Moral für alle Mitarbeitenden & +2 Wissen.' },
  { id: 'fb_sales', icon: '📈', name: 'Verhandlungs- & Vertriebs-Seminar', cost: 1600, knowledge: 2, desc: '+10 % dauerhafter Nachfrage-Bonus & +12 Interessenten.' },
  { id: 'fb_tax', icon: '🧾', name: 'Steuer- & Bilanz-Fortbildung', cost: 1900, knowledge: 3, desc: '+3 Wissen & -10 % Prüfungsrisiko beim Finanzamt.' },
  { id: 'fb_ai', icon: '🤖', name: 'KI-Produktivitäts-Bootcamp', cost: 2200, knowledge: 3, desc: '+3 Wissen & +10 % Hype/Strahlkraft.' }
];

export function ensureQualifications(state) {
  if (!state) return [];
  state.qualifications ||= [];
  // Bestehende Lizenzen & Lifecycle-Abschlüsse automatisch anerkennen!
  const bl = state.bitlife;
  if (bl?.licenses?.includes('meister') && !state.qualifications.includes('meister')) {
    state.qualifications.push('meister');
  }
  const lc = state.lifecycle;
  if (lc?.enabled) {
    const done = lc.education?.completedIds || [];
    if (done.some((id) => /meister|handwerk/i.test(id)) && !state.qualifications.includes('meister')) state.qualifications.push('meister');
    if (done.some((id) => /info|cs|it|tech/i.test(id)) && !state.qualifications.includes('it_studium')) state.qualifications.push('it_studium');
    if (done.some((id) => /med|arzt|pflege|bio/i.test(id)) && !state.qualifications.includes('med_studium')) state.qualifications.push('med_studium');
    if (done.some((id) => /bwl|finanz|vwl|jura/i.test(id)) && !state.qualifications.includes('finanz_studium')) state.qualifications.push('finanz_studium');
    if (done.some((id) => /ing|bau|maschinen|elektro/i.test(id)) && !state.qualifications.includes('ing_studium')) state.qualifications.push('ing_studium');
  }
  // Im Direkt-Start (ohne Lebensweg) bringt der Gründer die Erst-Qualifikation seiner Start-Branche mit
  if (!lc?.enabled && state.ideaId) {
    const startReq = SECTOR_QUALIFICATIONS[state.ideaId];
    if (startReq && !startReq.reqAny.some((q) => state.qualifications.includes(q))) {
      state.qualifications.push(startReq.reqAny[0]);
    }
  }
  return state.qualifications;
}

export function getQualificationInfo(ideaId) {
  return SECTOR_QUALIFICATIONS[ideaId] || { type: 'free', reqAny: [], badge: '✅ Zulassungsfrei', label: 'Kein Pflicht-Abschluss nötig' };
}

export function checkSectorQualification(state, ideaId) {
  const req = SECTOR_QUALIFICATIONS[ideaId];
  if (!req || !req.reqAny?.length) return { allowed: true, req: getQualificationInfo(ideaId) };
  const owned = ensureQualifications(state);
  const ok = req.reqAny.some((q) => owned.includes(q));
  return {
    allowed: ok,
    req,
    missingText: ok ? '' : `Zulassung fehlt: Für diese Branche ist „${req.label}“ vorgeschrieben! Absolviere zuerst die passende Umschulung/Fortbildung.`
  };
}

export function performRetraining(state, qualId) {
  const course = RETRAINING_CATALOG.find((c) => c.id === qualId);
  if (!course) return { ok: false, message: 'Umschulung unbekannt.' };
  const owned = ensureQualifications(state);
  if (owned.includes(course.id)) return { ok: false, message: `Du besitzt „${course.name}“ bereits!` };

  const payFromPrivate = (state.privateLife?.savings || 0) >= course.cost;
  const payFromCash = !payFromPrivate && (state.cash || 0) >= course.cost;
  if (!payFromPrivate && !payFromCash) {
    return { ok: false, message: `Benötigt ${course.cost.toLocaleString('de-DE')} € (Privat-Erspartes oder Firmenkonto).` };
  }
  if (payFromPrivate) state.privateLife.savings -= course.cost;
  else state.cash -= course.cost;

  owned.push(course.id);
  if (course.id === 'meister') {
    const bl = ensureBitlife(state);
    if (bl && !bl.licenses.includes('meister')) bl.licenses.push('meister');
  }
  state.knowledge = (state.knowledge || 0) + course.knowledge;
  if (state.engagement) state.engagement.fame = (state.engagement.fame || 0) + 15;
  addTimelineEntry(state, course.icon, `Umschulung/Abschluss bestanden: ${course.name}!`);
  return { ok: true, confetti: true, message: `${course.icon} ${course.name} bestanden! (+${course.knowledge} Wissen & Branchen-Zulassung freigeschaltet!)` };
}

export function performFortbildung(state, fbId) {
  const fb = FORTBILDUNG_CATALOG.find((f) => f.id === fbId);
  if (!fb) return { ok: false, message: 'Fortbildung unbekannt.' };
  state.fortbildungenDone ||= [];
  if (state.fortbildungenDone.includes(fb.id)) return { ok: false, message: 'Fortbildung bereits absolviert!' };

  const payFromPrivate = (state.privateLife?.savings || 0) >= fb.cost;
  const payFromCash = !payFromPrivate && (state.cash || 0) >= fb.cost;
  if (!payFromPrivate && !payFromCash) {
    return { ok: false, message: `Benötigt ${fb.cost.toLocaleString('de-DE')} €.` };
  }
  if (payFromPrivate) state.privateLife.savings -= fb.cost;
  else state.cash -= fb.cost;

  state.fortbildungenDone.push(fb.id);
  state.knowledge = (state.knowledge || 0) + fb.knowledge;
  if (fb.id === 'fb_leadership') {
    (state.employees || []).forEach((e) => { e.morale = Math.min(100, (e.morale || 75) + 10); });
  } else if (fb.id === 'fb_sales') {
    state.demandBonus = +((state.demandBonus || 1) + 0.1).toFixed(2);
    state.demandFunnel = (state.demandFunnel || 0) + 12;
  } else if (fb.id === 'fb_tax') {
    if (state.taxOffice) state.taxOffice.auditRisk = Math.max(5, (state.taxOffice.auditRisk || 20) - 10);
  } else if (fb.id === 'fb_ai') {
    state.hype = Math.min(100, (state.hype || 10) + 10);
  }
  addTimelineEntry(state, fb.icon, `Fortbildung abgeschlossen: ${fb.name}.`);
  return { ok: true, confetti: true, message: `${fb.icon} ${fb.name} erfolgreich abgeschlossen!` };
}

export function switchSectorWithQualification(state, newIdeaId) {
  const idea = STARTUP_IDEAS.find((i) => i.id === newIdeaId);
  if (!idea) return { ok: false, message: 'Branche unbekannt.' };
  if (state.ideaId === newIdeaId) return { ok: false, message: 'Du bist bereits in dieser Branche tätig!' };
  const check = checkSectorQualification(state, newIdeaId);
  if (!check.allowed) return { ok: false, message: check.missingText };
  const switchCost = 5000;
  if (state.cash < switchCost) return { ok: false, message: `Branchen-Umstellung kostet ${switchCost.toLocaleString('de-DE')} € Firmenkapital.` };
  state.cash -= switchCost;
  state.ideaId = newIdeaId;
  state.price = idea.fairPrice;
  addTimelineEntry(state, '🔄', `Branchenwechsel dank Qualifikation: Jetzt in „${idea.name}“!`);
  return { ok: true, confetti: true, message: `🔄 Branchenwechsel erfolgreich! Dein Unternehmen ist jetzt in „${idea.name}“ aktiv!` };
}

// ==================== 2. GLOBALE LIVE-BESTENLISTE FÜR ALLE SPIELER ====================
const GLOBAL_BENCHMARK_PLAYERS = [
  { username: 'Clara Lindner', companyName: 'Lindner Solar Holding AG', founderWealth: 85_000_000, finalScore: 148_000_000, league: '👑 Titan-Liga' },
  { username: 'Maximilian Berg', companyName: 'Berg Orbital Systems SE', founderWealth: 42_000_000, finalScore: 68_500_000, league: '👑 Titan-Liga' },
  { username: 'Sophie Albers', companyName: 'Albers Bestand vvGmbH', founderWealth: 18_500_000, finalScore: 29_400_000, league: '💎 Platin-Liga' },
  { username: 'Lukas Weber', companyName: 'Weber Logistik GmbH', founderWealth: 7_400_000, finalScore: 11_200_000, league: '💎 Platin-Liga' },
  { username: 'Hannah Köhler', companyName: 'Köhler KI-Suite GmbH', founderWealth: 3_200_000, finalScore: 4_850_000, league: '🥇 Gold-Liga' },
  { username: 'Felix Richter', companyName: 'Richter Autohaus KG', founderWealth: 1_450_000, finalScore: 2_100_000, league: '🥇 Gold-Liga' },
  { username: 'Miriam Novak', companyName: 'Novak Bio-Hof & PV', founderWealth: 680_000, finalScore: 920_000, league: '🥈 Silber-Liga' },
  { username: 'Jonas Brandt', companyName: 'Brandt Meister-Salon', founderWealth: 310_000, finalScore: 410_000, league: '🥈 Silber-Liga' },
  { username: 'Lea Hoffmann', companyName: 'Hoffmann E-Taxi', founderWealth: 145_000, finalScore: 185_000, league: '🥉 Bronze-Liga' },
  { username: 'Tim Schäfer', companyName: 'Schäfer Indie Games', founderWealth: 62_000, finalScore: 78_000, league: '🥉 Bronze-Liga' },
  { username: 'Nina Krüger', companyName: 'Krüger D2C UG', founderWealth: 24_000, finalScore: 29_000, league: '🌱 Starter-Liga' }
];

export function buildLiveLeaderboard(rawEntries = [], gameState = null, metrics = null, mpUser = null) {
  const byPlayer = new Map();

  // 1) Benchmark-Spieler als Basis, damit die Rangliste immer lebendig & vergleichbar ist
  for (const b of GLOBAL_BENCHMARK_PLAYERS) {
    byPlayer.set(b.username.toLowerCase(), { ...b, founderName: b.username, isBenchmark: true, isCurrentPlayer: false });
  }

  // 2) Echte Server-/Lokal-Einträge einmischen (überschreiben ggf. Benchmarks)
  for (const e of (Array.isArray(rawEntries) ? rawEntries : [])) {
    const name = String(e.username || e.founderName || 'Unbekannt').trim();
    if (!name) continue;
    const key = name.toLowerCase();
    const prev = byPlayer.get(key);
    if (!prev || (Number(e.finalScore) || 0) >= (Number(prev.finalScore) || 0)) {
      byPlayer.set(key, {
        ...e,
        username: name,
        founderName: e.founderName || name,
        finalScore: Math.round(Number(e.finalScore) || 0),
        founderWealth: Math.round(Number(e.founderWealth) || 0),
        isBenchmark: false,
        isCurrentPlayer: false
      });
    }
  }

  // 3) Aktuellen Spieler IMMER live mit seinem Spielernamen & aktuellem Stand aufnehmen!
  let meKey = null;
  if (gameState && metrics) {
    const myName = String(mpUser?.displayName || gameState.founderName || 'Gründer:in').trim();
    meKey = myName.toLowerCase();
    const prev = byPlayer.get(meKey);
    const liveScore = Math.max(0, Math.round(metrics.gruenderWerkIndex || 0));
    const liveWealth = Math.max(0, Math.round(metrics.totalFounderWealth || 0));
    byPlayer.set(meKey, {
      username: myName,
      founderName: gameState.founderName || myName,
      companyName: gameState.companyName || 'GründerWerk',
      finalScore: prev && !prev.isBenchmark ? Math.max(liveScore, prev.finalScore) : liveScore,
      founderWealth: prev && !prev.isBenchmark ? Math.max(liveWealth, prev.founderWealth) : liveWealth,
      league: '',
      isBenchmark: false,
      isCurrentPlayer: true
    });
  }

  const sorted = [...byPlayer.values()].sort((a, b) => (b.finalScore || 0) - (a.finalScore || 0));
  const myIndex = meKey ? sorted.findIndex((x) => x.isCurrentPlayer) : -1;
  return {
    entries: sorted,
    myRank: myIndex >= 0 ? myIndex + 1 : null,
    totalPlayers: sorted.length,
    myEntry: myIndex >= 0 ? sorted[myIndex] : null
  };
}
