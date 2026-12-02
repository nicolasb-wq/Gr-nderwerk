// Phase C: Mitarbeiter-Geschichten, Mentor mit Gedächtnis, Spiel-Phasen & Weggabelungen, Perk-Synergien (Balatro-Prinzip).
// Reine Logik (kein DOM), vollständig JSON-serialisierbar unter state.engagement.
import { computeMetrics, nextRandom, pushNews } from './engine.js';

function hasBigCo(state) {
  const lc = state.lifecycle;
  return !lc?.enabled || Boolean(lc.hasBigCompany);
}

// ==================== SPIEL-PHASEN & WEGGABELUNGEN ====================
export const COMPANY_PHASES = [
  { id: 'garage', icon: '🛠️', name: 'Garage', desc: 'Erste Kunden, knappe Mittel, maximale Freiheit.' },
  { id: 'office', icon: '🏢', name: 'Büro', desc: 'Das Team wächst, Strukturen entstehen.' },
  { id: 'scale', icon: '🚀', name: 'Skalierung', desc: 'Marktanteile erobern, Prozesse schärfen.' },
  { id: 'corp', icon: '🏛️', name: 'Konzern', desc: 'Branchenführer mit eigenem Vermächtnis.' }
];

export function computeTargetPhaseIndex(state) {
  if (!hasBigCo(state)) return 0;
  const m = computeMetrics(state);
  const val = m.valuation || 0;
  const cust = state.customers || 0;
  const team = state.employees?.length || 0;
  if (val >= 1500000 || cust >= 250 || team >= 10) return 3;
  if (val >= 450000 || cust >= 80 || team >= 4) return 2;
  if (val >= 150000 || cust >= 25 || state.month >= 10) return 1;
  return 0;
}

const PHASE_FORKS = {
  1: {
    id: 'fork-office',
    emoji: '🧭',
    category: 'Weggabelung · Phase 2: Büro',
    title: 'Raus aus der Garage — wohin steuerst du?',
    description: 'Deine Firma ist den Kinderschuhen entwachsen. Diese Richtungsentscheidung prägt deine Strategie und schaltet einen dauerhaften Perk frei.',
    choices: [
      {
        label: '💼 Bootstrapping-Disziplin (Perk: Kosten-Fuchs)',
        text: 'Du wächst aus eigener Kraft. Jeder Euro arbeitet doppelt.',
        fx: { cash: 4000, knowledge: 2, fame: 15, grantPerk: 'cost_fox', mentorTag: 'cautious' }
      },
      {
        label: '📣 Wachstums-Turbo (Perk: Social-Booster)',
        text: 'Volle Sichtbarkeit! Die Branche spricht über euch.',
        fx: { hype: 14, funnelAdd: 25, fame: 15, grantPerk: 'social_boost', mentorTag: 'bold' }
      },
      {
        label: '⚙️ Produkt-Meisterschaft (Perk: Code-Schmiede)',
        text: 'Qualität spricht sich herum. Euer Produkt setzt Maßstäbe.',
        fx: { knowledge: 4, customersAdd: 8, fame: 15, grantPerk: 'code_forge', mentorTag: 'craft' }
      }
    ]
  },
  2: {
    id: 'fork-scale',
    emoji: '🧭',
    category: 'Weggabelung · Phase 3: Skalierung',
    title: 'Jetzt wird skaliert — was ist dein Hebel?',
    description: 'Die nächste Stufe entscheidet über deine Marktstellung. Wähle deinen Schwerpunkt für die Skalierungsphase.',
    choices: [
      {
        label: '⚔️ Marktführer-Offensive (Perk: Kampagnen-Profi)',
        text: 'Ihr geht in die Offensive und nehmt dem Rivalen Marktanteile ab.',
        fx: { hype: 12, rivalCustomersPct: -0.1, fame: 25, grantPerk: 'campaign_pro', mentorTag: 'bold' }
      },
      {
        label: '🌟 Team-Kultur & Talente (Perk: Talent-Magnet)',
        text: 'Die besten Köpfe wollen zu euch. Die Stimmung im Team steigt.',
        fx: { happiness: 10, fame: 25, grantPerk: 'talent_magnet', mentorTag: 'people' }
      },
      {
        label: '📊 Plattform-Effizienz (Perk: Cashflow-Motor)',
        text: 'Wiederkehrende Einnahmen und saubere Prozesse sichern starke Margen.',
        fx: { cash: 10000, knowledge: 2, fame: 25, grantPerk: 'cashflow_engine', mentorTag: 'cautious' }
      }
    ]
  },
  3: {
    id: 'fork-corp',
    emoji: '🧭',
    category: 'Weggabelung · Phase 4: Konzern',
    title: 'An der Spitze — was soll dein Vermächtnis sein?',
    description: 'Du hast ein echtes Schwergewicht aufgebaut. Welche DNA soll deinen Konzern prägen?',
    choices: [
      {
        label: '🔔 Börsen-Kurs (Perk: Kapitalmarkt-Profi)',
        text: 'Transparenz, starke Zahlen und maximale Bewertung.',
        fx: { cash: 25000, fame: 40, grantPerk: 'capital_pro', mentorTag: 'bold' }
      },
      {
        label: '🏡 Familien-Imperium (Perk: Werte-Kompass)',
        text: 'Langfristige Stabilität, zufriedene Menschen und unabhängige Entscheidungen.',
        fx: { happiness: 15, impactAdd: 0.15, fame: 40, grantPerk: 'values_compass', mentorTag: 'people' }
      },
      {
        label: '🔬 Innovations-Konzern (Perk: F&E-Labor)',
        text: 'Ihr erfindet die nächste Generation eurer Branche.',
        fx: { knowledge: 6, customersPct: 0.08, fame: 40, grantPerk: 'rd_lab', mentorTag: 'craft' }
      }
    ]
  }
};

// ==================== PERKS & SYNERGIEN (BALATRO-PRINZIP) ====================
export const PERK_TAGS = {
  marketing: { icon: '📣', label: 'Marketing' },
  tech: { icon: '⚙️', label: 'Tech' },
  finance: { icon: '💎', label: 'Finanzen' },
  team: { icon: '👥', label: 'Team' },
  culture: { icon: '🌿', label: 'Kultur' }
};

export const PERK_CATALOG = [
  { id: 'social_boost', icon: '📱', name: 'Social-Booster', cost: 25, tags: ['marketing'], effectText: '+2 Hype & +4 Interessenten/Mon.' },
  { id: 'campaign_pro', icon: '🎯', name: 'Kampagnen-Profi', cost: 40, tags: ['marketing'], effectText: '+3 % Kundenwachstum/Mon.' },
  { id: 'code_forge', icon: '⚙️', name: 'Code-Schmiede', cost: 25, tags: ['tech'], effectText: '+1 Wissen alle 3 Mon. & +800 €/Mon.' },
  { id: 'rd_lab', icon: '🔬', name: 'F&E-Labor', cost: 50, tags: ['tech'], effectText: '+1.800 € Innovations-Ertrag/Mon.' },
  { id: 'cost_fox', icon: '🦊', name: 'Kosten-Fuchs', cost: 25, tags: ['finance'], effectText: '+1.000 € Einsparung/Mon.' },
  { id: 'cashflow_engine', icon: '📊', name: 'Cashflow-Motor', cost: 40, tags: ['finance'], effectText: '+1.800 € Zusatz-Cashflow/Mon.' },
  { id: 'capital_pro', icon: '🔔', name: 'Kapitalmarkt-Profi', cost: 55, tags: ['finance'], effectText: '+1 % Liquiditäts-Rendite/Mon.' },
  { id: 'talent_magnet', icon: '🧲', name: 'Talent-Magnet', cost: 30, tags: ['team'], effectText: '+3 Moral für alle Mitarbeiter/Mon.' },
  { id: 'team_rituals', icon: '🤝', name: 'Team-Rituale', cost: 35, tags: ['team', 'culture'], effectText: '+2 Moral & +2 Zufriedenheit/Mon.' },
  { id: 'values_compass', icon: '🌿', name: 'Werte-Kompass', cost: 35, tags: ['culture'], effectText: '+3 Zufriedenheit & +2 Ruhm/Mon.' },
  { id: 'brand_story', icon: '✨', name: 'Marken-Story', cost: 30, tags: ['marketing', 'culture'], effectText: '+2 Hype & +2 Ruhm/Mon.' },
  { id: 'smart_ops', icon: '🤖', name: 'Smarte Abläufe', cost: 45, tags: ['tech', 'finance'], effectText: '+1.400 € Effizienz-Bonus/Mon.' }
];

export const SYNERGIES = [
  {
    id: 'syn_viral', icon: '🔥', name: 'Viral-Maschine', reqText: '2× Marketing',
    match: (c) => (c.marketing || 0) >= 2,
    effectText: '+4 Hype & +4 % Kunden/Mon.',
    apply: (s) => {
      s.hype = Math.min(100, (s.hype || 0) + 4);
      if (hasBigCo(s) && s.customers > 0) s.customers += Math.max(1, Math.round(s.customers * 0.04));
      return 0;
    }
  },
  {
    id: 'syn_auto', icon: '⚡', name: 'Automatisierungs-Boost', reqText: '2× Tech',
    match: (c) => (c.tech || 0) >= 2,
    effectText: '+1.500 € Effizienz/Mon. & +1 Wissen (alle 2 Mon.)',
    apply: (s) => {
      if (s.month % 2 === 0) s.knowledge = (s.knowledge || 0) + 1;
      const bonus = hasBigCo(s) ? 1500 : 200;
      s.cash += bonus;
      return bonus;
    }
  },
  {
    id: 'syn_compound', icon: '💎', name: 'Zinseszins-Effekt', reqText: '2× Finanzen',
    match: (c) => (c.finance || 0) >= 2,
    effectText: '+1,5 % Zinsertrag auf Guthaben (max. 8.000 €/Mon.)',
    apply: (s) => {
      const bonus = s.cash > 0 ? Math.min(8000, Math.round(s.cash * 0.015)) : 0;
      s.cash += bonus;
      return bonus;
    }
  },
  {
    id: 'syn_dreamteam', icon: '🌟', name: 'Dream-Team', reqText: '2× Team',
    match: (c) => (c.team || 0) >= 2,
    effectText: '+4 Moral für alle & +1.000 € Produktivität/Mon.',
    apply: (s) => {
      (s.employees || []).forEach((emp) => { emp.morale = Math.min(100, (emp.morale || 70) + 4); });
      const bonus = hasBigCo(s) ? 1000 : 150;
      s.cash += bonus;
      return bonus;
    }
  },
  {
    id: 'syn_magnet', icon: '🧲', name: 'Magnet-Marke', reqText: '2× Kultur',
    match: (c) => (c.culture || 0) >= 2,
    effectText: '+3 Zufriedenheit & -2 % Rivalen-Kunden/Mon.',
    apply: (s) => {
      if (s.privateLife) s.privateLife.happiness = Math.min(100, (s.privateLife.happiness || 70) + 3);
      if (s.rival?.active && s.rival.customers > 5) s.rival.customers = Math.max(1, Math.round(s.rival.customers * 0.98));
      return 0;
    }
  },
  {
    id: 'syn_growth_hack', icon: '🚀', name: 'Growth-Hacking', reqText: 'Marketing + Tech',
    match: (c) => (c.marketing || 0) >= 1 && (c.tech || 0) >= 1,
    effectText: '+6 Interessenten & +2.000 €/Mon.',
    apply: (s) => {
      s.demandFunnel = (s.demandFunnel || 0) + 6;
      const bonus = hasBigCo(s) ? 2000 : 250;
      s.cash += bonus;
      return bonus;
    }
  },
  {
    id: 'syn_equity', icon: '📈', name: 'Beteiligungs-Kultur', reqText: 'Finanzen + Team',
    match: (c) => (c.finance || 0) >= 1 && (c.team || 0) >= 1,
    effectText: '+2.500 € Bonus & +2 Team-Moral/Mon.',
    apply: (s) => {
      (s.employees || []).forEach((emp) => { emp.morale = Math.min(100, (emp.morale || 70) + 2); });
      const bonus = hasBigCo(s) ? 2500 : 300;
      s.cash += bonus;
      return bonus;
    }
  },
  {
    id: 'syn_lovebrand', icon: '🏆', name: 'Lovebrand', reqText: 'Tech + Kultur',
    match: (c) => (c.tech || 0) >= 1 && (c.culture || 0) >= 1,
    effectText: '+5 Ruhm & +3 Hype/Mon.',
    apply: (s) => {
      s.engagement.fame = (s.engagement.fame || 0) + 5;
      s.hype = Math.min(100, (s.hype || 0) + 3);
      return 0;
    }
  }
];

export function ensureProgression(state) {
  const e = state.engagement;
  if (!e) return null;
  if (typeof e.phaseIdx !== 'number') e.phaseIdx = 0;
  e.forkHistory ||= [];
  e.perks ||= [];
  e.mentor ||= { name: 'Katja Bergmann', role: 'Seriengründerin', trust: 50, memory: { risks: 0, people: 0, cautious: 0, bold: 0, craft: 0 }, lastTipMonth: 0 };
  e.mentor.memory ||= { risks: 0, people: 0, cautious: 0, bold: 0, craft: 0 };
  e.lastStaffStoryMonth ||= 0;
  return e;
}

export function getActiveTagCounts(state) {
  const perks = state.engagement?.perks || [];
  const counts = {};
  for (const id of perks) {
    const def = PERK_CATALOG.find((p) => p.id === id);
    if (!def) continue;
    for (const t of def.tags) counts[t] = (counts[t] || 0) + 1;
  }
  return counts;
}

export function getActiveSynergies(state) {
  const counts = getActiveTagCounts(state);
  return SYNERGIES.filter((syn) => syn.match(counts));
}

export function grantPerk(state, perkId) {
  const e = ensureProgression(state);
  if (!e || !PERK_CATALOG.some((p) => p.id === perkId)) return false;
  if (e.perks.includes(perkId)) return false;
  e.perks.push(perkId);
  return true;
}

export function buyPerkWithFame(state, perkId) {
  const e = ensureProgression(state);
  const def = PERK_CATALOG.find((p) => p.id === perkId);
  if (!e || !def) return { ok: false, message: 'Perk nicht gefunden.' };
  if (e.perks.includes(perkId)) return { ok: false, message: 'Du besitzt diesen Perk bereits.' };
  if ((e.fame || 0) < def.cost) return { ok: false, message: `Du brauchst ${def.cost} Ruhm (aktuell ${e.fame || 0}).` };
  const beforeSyn = getActiveSynergies(state).length;
  e.fame -= def.cost;
  e.perks.push(perkId);
  const afterSyn = getActiveSynergies(state);
  const newSynergy = afterSyn.length > beforeSyn ? afterSyn[afterSyn.length - 1] : null;
  return { ok: true, perk: def, newSynergy };
}

function applyMonthlyPerksAndSynergies(state, report) {
  const e = ensureProgression(state);
  if (!e || !e.perks.length) return;
  let bonusCash = 0;
  const big = hasBigCo(state);
  const scale = big ? 1 : 0.15;

  for (const id of e.perks) {
    if (id === 'social_boost') { state.hype = Math.min(100, (state.hype || 0) + 2); state.demandFunnel = (state.demandFunnel || 0) + 4; }
    else if (id === 'campaign_pro' && big && state.customers > 0) state.customers += Math.max(1, Math.round(state.customers * 0.03));
    else if (id === 'code_forge') { if (state.month % 3 === 0) state.knowledge = (state.knowledge || 0) + 1; bonusCash += Math.round(800 * scale); }
    else if (id === 'rd_lab') bonusCash += Math.round(1800 * scale);
    else if (id === 'cost_fox') bonusCash += Math.round(1000 * scale);
    else if (id === 'cashflow_engine') bonusCash += Math.round(1800 * scale);
    else if (id === 'capital_pro' && state.cash > 0) bonusCash += Math.min(5000, Math.round(state.cash * 0.01));
    else if (id === 'talent_magnet') (state.employees || []).forEach((emp) => { emp.morale = Math.min(100, (emp.morale || 70) + 3); });
    else if (id === 'team_rituals') {
      (state.employees || []).forEach((emp) => { emp.morale = Math.min(100, (emp.morale || 70) + 2); });
      if (state.privateLife) state.privateLife.happiness = Math.min(100, (state.privateLife.happiness || 70) + 2);
    }
    else if (id === 'values_compass') {
      if (state.privateLife) state.privateLife.happiness = Math.min(100, (state.privateLife.happiness || 70) + 3);
      e.fame = (e.fame || 0) + 2;
    }
    else if (id === 'brand_story') { state.hype = Math.min(100, (state.hype || 0) + 2); e.fame = (e.fame || 0) + 2; }
    else if (id === 'smart_ops') bonusCash += Math.round(1400 * scale);
  }
  state.cash += bonusCash;

  const activeSyns = getActiveSynergies(state);
  let synCash = 0;
  for (const syn of activeSyns) synCash += syn.apply(state) || 0;

  report.perkCash = bonusCash + synCash;
  report.synergyCount = activeSyns.length;
  if (report.perkCash > 0 && e.lastReview) {
    e.lastReview.notes.push(`Perks & ${activeSyns.length} Synergie(n): +${report.perkCash.toLocaleString('de-DE')} €`);
  }
}

// ==================== MITARBEITER-GESCHICHTEN ====================
function maybeTriggerStaffStory(state, report) {
  const e = ensureProgression(state);
  if (!hasBigCo(state) || state.gameOver || state.pendingEventModal || state.pendingInvestorModal) return;
  const staff = state.employees || [];
  if (!staff.length) return;
  if (state.month - (e.lastStaffStoryMonth || 0) < 3) return;
  if (nextRandom(state) > 0.45) return;

  const lowMorale = staff.find((emp) => (emp.morale ?? 80) < 55);
  const promotable = staff.find((emp) => (emp.skill ?? 40) >= 55 && (emp.seniority ?? 0) < 2);
  const pick = lowMorale || promotable || staff[Math.floor(nextRandom(state) * staff.length)];

  let ev = null;
  if (lowMorale) {
    ev = {
      id: `staff-quit-${pick.id}-${state.month}`,
      emoji: '😟',
      category: `Team-Geschichte · ${pick.name}`,
      title: `${pick.name} denkt über Kündigung nach`,
      description: `„Ich mag die Idee, aber die Belastung ist mir gerade zu hoch.“ (${pick.trait || 'Teammitglied'}, Moral: ${Math.round(pick.morale)} %)`,
      choices: [
        { label: '💬 Persönliches Gespräch & 2.000 € Anerkennung', text: `${pick.name} fühlt sich gesehen und bleibt voll motiviert!`, fx: { cash: -2000, empId: pick.id, empMorale: 24, fame: 8, mentorTag: 'people' } },
        { label: '🤝 Gemeinsame Vision beschwören (Risiko)', gamble: { chance: 0.55,
          win: { text: `Deine Ehrlichkeit überzeugt. ${pick.name} schöpft neuen Mut.`, fx: { empId: pick.id, empMorale: 16, fame: 10, mentorTag: 'people' } },
          lose: { text: `${pick.name} reicht schweren Herzens die Kündigung ein.`, fx: { empId: pick.id, empQuit: true, hype: -3 } } } }
      ]
    };
  } else if (promotable && nextRandom(state) < 0.5) {
    ev = {
      id: `staff-promo-${pick.id}-${state.month}`,
      emoji: '🌟',
      category: `Team-Geschichte · ${pick.name}`,
      title: `${pick.name} möchte mehr Verantwortung`,
      description: `Mit Skill ${Math.round(pick.skill)} und der Stärke „${pick.trait || 'Einsatz'}“ fühlt sich ${pick.name} bereit für den nächsten Schritt.`,
      choices: [
        { label: '🚀 Befördern (-1.500 € Bonus, +300 € Gehalt)', text: `${pick.name} übernimmt die neue Rolle mit voller Energie!`, fx: { cash: -1500, empId: pick.id, empPromote: true, empMorale: 20, fame: 10, mentorTag: 'people' } },
        { label: '⏳ Später vertrösten', text: `${pick.name} nickt, wirkt aber spürbar enttäuscht.`, fx: { empId: pick.id, empMorale: -12 } }
      ]
    };
  } else {
    ev = {
      id: `staff-spark-${pick.id}-${state.month}`,
      emoji: '💡',
      category: `Team-Geschichte · ${pick.name}`,
      title: `${pick.name} hat einen Geistesblitz!`,
      description: `„Mir ist aufgefallen, wie wir unsere Kunden viel schneller begeistern können. Gibst du mir grünes Licht?“`,
      choices: [
        { label: '✨ Umsetzen & 1.500 € Budget freigeben', text: `Volltreffer! Die Idee von ${pick.name} begeistert sofort.`, fx: { cash: -1500, customersAdd: 6, hype: 7, knowledge: 1, empId: pick.id, empSkill: 5, empMorale: 14, fame: 10, mentorTag: 'craft' } },
        { label: '🛠️ Schlanke Version ohne Budget testen', text: 'Klein, aber fein: ein paar neue Interessenten kommen herein.', fx: { funnelAdd: 10, empId: pick.id, empMorale: 6 } }
      ]
    };
  }

  state.pendingEventModal = ev;
  e.lastStaffStoryMonth = state.month;
  report.staffStory = pick.name;
}

// ==================== MENTOR MIT GEDÄCHTNIS ====================
export function getMentorAdvice(state) {
  const e = ensureProgression(state);
  const m = computeMetrics(state);
  const mem = e.mentor.memory;
  const phase = COMPANY_PHASES[e.phaseIdx] || COMPANY_PHASES[0];

  if (hasBigCo(state) && state.cash < (m.totalCashOutflow || 0) * 2) {
    return { tone: 'warn', text: `Achtung: Dein Puffer reicht kaum für 2 Monate. ${mem.bold > 1 ? 'Du gehst gern ins Risiko — diesmal rette erst die Liquidität!' : 'Prüfe sofort deine Kosten.'}` };
  }
  const lowEmp = (state.employees || []).find((emp) => (emp.morale ?? 80) < 55);
  if (lowEmp) {
    return { tone: 'warn', text: `${lowEmp.name} wirkt ausgebrannt. Wer jetzt ins Team investiert, verhindert teure Abgänge.` };
  }
  if (getActiveSynergies(state).length === 0 && (e.fame || 0) >= 25) {
    return { tone: 'tip', text: `Du hast ${e.fame} Ruhm gesammelt! Hol dir im Strategie-Deck Perks mit passenden Tags — ab 2 gleichen Tags zünden starke Synergien.` };
  }
  if (mem.people >= 2) {
    return { tone: 'praise', text: `Mir gefällt, wie du mit deinem Team umgehst. In der Phase „${phase.name}“ ist eine starke Kultur dein bester Schutz gegen Abwerbung.` };
  }
  if (mem.bold >= 2) {
    return { tone: 'tip', text: `Du spielst mutig auf Angriff! Kombiniere Marketing- und Tech-Perks, damit dein Wachstum sich selbst trägt.` };
  }
  if (mem.cautious >= 2) {
    return { tone: 'praise', text: `Deine Disziplin bei den Zahlen beeindruckt mich. Mit 2 Finanzen-Perks holst du dir sogar den Zinseszins-Effekt.` };
  }
  return { tone: 'tip', text: `Phase „${phase.name}“: Halte 2–3 laufende Ziele im Blick und nutze deinen Ruhm für passende Perk-Kombinationen.` };
}

export function recordDecisionForMentor(state, fx = {}, gambleWin = null) {
  const e = ensureProgression(state);
  if (!e) return;
  const mem = e.mentor.memory;
  if (gambleWin !== null) {
    mem.risks = (mem.risks || 0) + 1;
    e.mentor.trust = Math.min(100, e.mentor.trust + (gambleWin ? 3 : 1));
  }
  if (fx.mentorTag) {
    mem[fx.mentorTag] = (mem[fx.mentorTag] || 0) + 1;
    e.mentor.trust = Math.min(100, e.mentor.trust + 4);
  }
  if (fx.grantPerk) {
    grantPerk(state, fx.grantPerk);
  }
  // Mitarbeiter-Effekte aus Team-Geschichten anwenden
  if (fx.empId && Array.isArray(state.employees)) {
    const idx = state.employees.findIndex((emp) => emp.id === fx.empId);
    if (idx >= 0) {
      const emp = state.employees[idx];
      if (fx.empQuit) {
        state.employees.splice(idx, 1);
      } else {
        if (fx.empMorale) emp.morale = Math.max(0, Math.min(100, (emp.morale ?? 75) + fx.empMorale));
        if (fx.empSkill) emp.skill = Math.min(100, (emp.skill ?? 40) + fx.empSkill);
        if (fx.empPromote) {
          emp.seniority = Math.min(2, (emp.seniority ?? 0) + 1);
          emp.salary = Math.round((emp.salary || 3000) + 300);
        }
      }
    }
  }
}

// ==================== MONATS-VERARBEITUNG ====================
export function processProgressionAfterMonth(state, report) {
  const e = ensureProgression(state);
  if (!e) return;

  // 1) Phasen-Fortschritt & Weggabelung prüfen (hat Vorrang vor kleinen Events)
  const targetIdx = computeTargetPhaseIndex(state);
  if (targetIdx > e.phaseIdx && !state.gameOver && !state.pendingEventModal && !state.pendingInvestorModal) {
    const nextIdx = e.phaseIdx + 1;
    e.phaseIdx = nextIdx;
    const fork = PHASE_FORKS[nextIdx];
    if (fork && !e.forkHistory.includes(fork.id)) {
      e.forkHistory.push(fork.id);
      state.pendingEventModal = { ...fork };
      report.phaseUp = COMPANY_PHASES[nextIdx];
      pushNews(state, `${e.mentor.name} 🧭`, `Glückwunsch! Du erreichst Phase „${COMPANY_PHASES[nextIdx].name}“. Überleg dir deine Richtung gut!`);
    }
  }

  // 2) Laufende Perks & Balatro-Synergien anwenden
  applyMonthlyPerksAndSynergies(state, report);

  // 3) Mitarbeiter-Geschichte auslösen (wenn kein anderes Event offen ist)
  maybeTriggerStaffStory(state, report);

  // 4) Gelegentliche Mentor-Nachricht mit Bezug auf frühere Entscheidungen
  if (state.month >= 4 && state.month - (e.mentor.lastTipMonth || 0) >= 5) {
    e.mentor.lastTipMonth = state.month;
    const tip = getMentorAdvice(state);
    pushNews(state, `${e.mentor.name} (Mentor) 🧓`, tip.text);
  }
}
