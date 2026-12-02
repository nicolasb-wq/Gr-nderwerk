// v15.0: Weltweite Immobilien-Weltkarte, M&A-Beteiligungs-/Fusions-Markt,
// Visionäre Mega-Projekte (bis Billiarde) & tiefe Familien-/Generationen-Interaktionen.
import { nextRandom, pushNews } from './engine.js';
import { ensurePrivateDeep } from './privatelife_deep.js';

// ==================== 1. WELTWEITE IMMOBILIEN-WELTKARTE ====================
export const WORLD_REGIONS = [
  { id: 'eu', emoji: '🇪🇺', name: 'Europa (Berlin · München · London)', x: 52, y: 28, priceMult: 1.0, rentMult: 1.0 },
  { id: 'na', emoji: '🇺🇸', name: 'Nordamerika (New York · Austin)', x: 22, y: 32, priceMult: 1.3, rentMult: 1.35 },
  { id: 'me', emoji: '🇦🇪', name: 'Naher Osten (Dubai · Riad)', x: 61, y: 44, priceMult: 1.45, rentMult: 1.55 },
  { id: 'as', emoji: '🇯🇵', name: 'Asien (Tokio · Singapur)', x: 80, y: 38, priceMult: 1.25, rentMult: 1.3 },
  { id: 'sa', emoji: '🇧🇷', name: 'Südamerika (São Paulo)', x: 33, y: 68, priceMult: 0.72, rentMult: 0.85 },
  { id: 'oc', emoji: '🇦🇺', name: 'Ozeanien (Sydney)', x: 85, y: 74, priceMult: 1.15, rentMult: 1.2 }
];

export const WORLD_PROP_TYPES = [
  { id: 'plot', emoji: '🌿', name: 'Freies Baugrundstück', basePrice: 90000, baseRent: 0, isPlot: true },
  { id: 'house', emoji: '🏡', name: 'Einfamilienhaus', basePrice: 320000, baseRent: 1900 },
  { id: 'mfh', emoji: '🏢', name: 'Mehrfamilienhaus', basePrice: 1200000, baseRent: 7800 },
  { id: 'office', emoji: '🏙️', name: 'Büro-Wolkenkratzer', basePrice: 18000000, baseRent: 135000 },
  { id: 'logistics', emoji: '🚚', name: 'Globaler Logistik-Park', basePrice: 45000000, baseRent: 360000 },
  { id: 'resort', emoji: '🏝️', name: 'Luxus-Hotel & Resort', basePrice: 120000000, baseRent: 980000 },
  { id: 'datacenter', emoji: '⚡', name: 'Gigawatt-KI-Rechenzentrum', basePrice: 850000000, baseRent: 7400000 }
];

// ==================== 2. FIRMEN-BETEILIGUNGEN, AUFKAUF & FUSION (M&A) ====================
export const TARGET_COMPANIES = [
  { id: 'tc_app', emoji: '📱', name: 'KiezPay FinTech', sector: 'FinTech', baseVal: 250000, baseProfit: 4500 },
  { id: 'tc_log', emoji: '🚛', name: 'EuroCargo Express', sector: 'Logistik', baseVal: 2400000, baseProfit: 42000 },
  { id: 'tc_energy', emoji: '☀️', name: 'Helios Megapack AG', sector: 'Energie', baseVal: 28000000, baseProfit: 520000 },
  { id: 'tc_auto', emoji: '⚡', name: 'NovaDrive Motors', sector: 'E-Mobilität', baseVal: 240000000, baseProfit: 4800000 },
  { id: 'tc_ai', emoji: '🤖', name: 'DeepCortex Labs', sector: 'KI & Robotik', baseVal: 2500000000, baseProfit: 55000000 },
  { id: 'tc_orbit', emoji: '🚀', name: 'Stratos Launch Corp', sector: 'Raumfahrt', baseVal: 35000000000, baseProfit: 820000000 },
  { id: 'tc_global', emoji: '🌍', name: 'Aether Global Grid', sector: 'Welt-Infrastruktur', baseVal: 600000000000, baseProfit: 16000000000 }
];

// ==================== 3. VISIONÄRE MEGA-PROJEKTE (WEG ZUR BILLIARDE) ====================
export const MEGA_PROJECTS = [
  { id: 'mp_satnet', emoji: '🛰️', name: 'Globales Satelliten-Internet', cost: 5000000, monthlyIncome: 1200000, multAdd: 0.25, desc: 'Tausende LEO-Satelliten verbinden jeden Winkel der Erde.' },
  { id: 'mp_giga', emoji: '⚡', name: 'Kontinentales Gigafabrik- & Megapack-Netz', cost: 50000000, monthlyIncome: 14000000, multAdd: 0.4, desc: 'Vollautomatische E-Auto- & Energiespeicher-Fabriken.' },
  { id: 'mp_tunnel', emoji: '🚇', name: 'Transkontinentales Hyperloop-Tunnelnetz', cost: 500000000, monthlyIncome: 150000000, multAdd: 0.6, desc: 'Hochgeschwindigkeits-Vakuumröhren unter Metropolen.' },
  { id: 'mp_bots', emoji: '🤖', name: 'Globale Humanoide Roboter-Flotte', cost: 10000000000, monthlyIncome: 3200000000, multAdd: 1.2, desc: 'Millionen autonome Arbeits- & Haushaltsroboter.' },
  { id: 'mp_mars', emoji: '🪐', name: 'Autarke Mars-Kolonie & Orbital-Werft', cost: 1000000000000, monthlyIncome: 450000000000, multAdd: 3.0, desc: 'Der ultimative Sprung ins Billiarden-Imperium!' }
];

export function ensureGlobalEmpire(state) {
  if (!state) return null;
  state.globalEmpire ||= {
    worldProps: [],
    propSeq: 0,
    investments: {}, // { targetId: { stakePct, merged } }
    megaProjects: [],
    mergeMultiplier: 1.0,
    familyLog: [],
    selfEduLevel: 0,
    partnerEduLevel: 0
  };
  const ge = state.globalEmpire;
  ge.worldProps ||= [];
  ge.investments ||= {};
  ge.megaProjects ||= [];
  ge.familyLog ||= [];
  if (!ge.mergeMultiplier) ge.mergeMultiplier = 1.0;
  return ge;
}

// ==================== WELT-IMMOBILIEN-AKTIONEN ====================
export function buyWorldProperty(state, regionId, typeId, owner = 'company') {
  const ge = ensureGlobalEmpire(state);
  const reg = WORLD_REGIONS.find((r) => r.id === regionId);
  const typ = WORLD_PROP_TYPES.find((t) => t.id === typeId);
  if (!reg || !typ) return { ok: false, message: 'Region oder Objekttyp unbekannt.' };
  const price = Math.round(typ.basePrice * reg.priceMult);
  const wallet = owner === 'private' ? state.privateLife.savings : state.cash;
  if (wallet < price) return { ok: false, message: `Nicht genug Kapital (${owner === 'private' ? 'Privat' : 'Firma'}) — benötigt ${price.toLocaleString('de-DE')} €.` };

  if (owner === 'private') state.privateLife.savings -= price;
  else state.cash -= price;

  const prop = {
    uid: `wp_${++ge.propSeq}_${state.month}`,
    regionId: reg.id,
    regionName: reg.name,
    regionEmoji: reg.emoji,
    typeId: typ.id,
    emoji: typ.emoji,
    name: `${typ.name} (${reg.name.split('(')[0].trim()})`,
    owner, // 'company' | 'private'
    value: price,
    monthlyRent: Math.round(typ.baseRent * reg.rentMult),
    rented: !typ.isPlot,
    renovated: false
  };
  ge.worldProps.unshift(prop);
  return { ok: true, confetti: price >= 1000000, message: `${reg.emoji} ${typ.emoji} ${prop.name} für ${price.toLocaleString('de-DE')} € (${owner === 'private' ? 'Privat' : 'Firma'}) gekauft!` };
}

export function manageWorldProperty(state, uid, action, buildTypeId = 'mfh') {
  const ge = ensureGlobalEmpire(state);
  const idx = ge.worldProps.findIndex((p) => p.uid === uid);
  if (idx < 0) return { ok: false, message: 'Immobilie nicht gefunden.' };
  const p = ge.worldProps[idx];
  const reg = WORLD_REGIONS.find((r) => r.id === p.regionId) || WORLD_REGIONS[0];

  if (action === 'toggle-rent') {
    if (p.typeId === 'plot') return { ok: false, message: 'Ein freies Grundstück muss zuerst bebaut werden.' };
    p.rented = !p.rented;
    return { ok: true, message: p.rented ? `🔑 ${p.name} ist jetzt vermietet (+${p.monthlyRent.toLocaleString('de-DE')} €/M.)!` : `🚪 Vermietung für ${p.name} pausiert.` };
  }

  if (action === 'renovate') {
    if (p.typeId === 'plot') return { ok: false, message: 'Freie Grundstücke können bebaut, nicht saniert werden.' };
    if (p.renovated) return { ok: false, message: 'Bereits kernsaniert (A+ Standard)!' };
    const cost = Math.round(p.value * 0.18);
    const wallet = p.owner === 'private' ? state.privateLife.savings : state.cash;
    if (wallet < cost) return { ok: false, message: `Sanierung kostet ${cost.toLocaleString('de-DE')} €.` };
    if (p.owner === 'private') state.privateLife.savings -= cost; else state.cash -= cost;
    p.renovated = true;
    p.value = Math.round(p.value * 1.28);
    p.monthlyRent = Math.round(p.monthlyRent * 1.35);
    return { ok: true, confetti: true, message: `🔧 ${p.name} kernsaniert! Wert +28 %, Miete +35 %.` };
  }

  if (action === 'demolish') {
    if (p.typeId === 'plot') return { ok: false, message: 'Ist bereits ein freies Grundstück.' };
    const cost = Math.max(15000, Math.round(p.value * 0.04));
    const wallet = p.owner === 'private' ? state.privateLife.savings : state.cash;
    if (wallet < cost) return { ok: false, message: `Abriss kostet ${cost.toLocaleString('de-DE')} €.` };
    if (p.owner === 'private') state.privateLife.savings -= cost; else state.cash -= cost;
    p.typeId = 'plot';
    p.emoji = '🌿';
    p.name = `Freies Baugrundstück (${reg.name.split('(')[0].trim()})`;
    p.monthlyRent = 0;
    p.rented = false;
    p.renovated = false;
    p.value = Math.round(90000 * reg.priceMult);
    return { ok: true, message: `💥 Gebäude abgerissen! Das Grundstück ist jetzt frei für einen modernen Neubau.` };
  }

  if (action === 'rebuild') {
    if (p.typeId !== 'plot') return { ok: false, message: 'Bitte zuerst abreißen, bevor neu gebaut wird.' };
    const typ = WORLD_PROP_TYPES.find((t) => t.id === buildTypeId && !t.isPlot) || WORLD_PROP_TYPES[2];
    const buildCost = Math.round(typ.basePrice * reg.priceMult * 0.78); // 22 % günstiger als Fertigkauf, weil Grundstück schon gehört!
    const wallet = p.owner === 'private' ? state.privateLife.savings : state.cash;
    if (wallet < buildCost) return { ok: false, message: `Neubau (${typ.name}) kostet ${buildCost.toLocaleString('de-DE')} €.` };
    if (p.owner === 'private') state.privateLife.savings -= buildCost; else state.cash -= buildCost;
    p.typeId = typ.id;
    p.emoji = typ.emoji;
    p.name = `${typ.name} Neubau (${reg.name.split('(')[0].trim()})`;
    p.value = Math.round(typ.basePrice * reg.priceMult * 1.15);
    p.monthlyRent = Math.round(typ.baseRent * reg.rentMult * 1.15);
    p.rented = true;
    p.renovated = true;
    return { ok: true, confetti: true, message: `🏗️ Neubau fertig: ${typ.emoji} ${p.name} (+${p.monthlyRent.toLocaleString('de-DE')} €/M.)!` };
  }

  if (action === 'transfer') {
    const nextOwner = p.owner === 'company' ? 'private' : 'company';
    p.owner = nextOwner;
    return { ok: true, message: nextOwner === 'company' ? `🏢 ${p.name} steueroptimiert in die Firma übertragen!` : `🏡 ${p.name} ins Privatvermögen übertragen!` };
  }

  if (action === 'sell') {
    ge.worldProps.splice(idx, 1);
    const proceeds = Math.round(p.value * 0.96);
    if (p.owner === 'private') state.privateLife.savings += proceeds; else state.cash += proceeds;
    return { ok: true, confetti: proceeds >= 1000000, message: `💶 ${p.name} verkauft → +${proceeds.toLocaleString('de-DE')} € (${p.owner === 'private' ? 'Privat' : 'Firma'})!` };
  }

  return { ok: false, message: 'Unbekannte Immobilien-Aktion.' };
}

// ==================== M&A: INVESTIEREN, AUFKAUFEN & FUSIONIEREN ====================
export function investInCompany(state, targetId, addPct = 10) {
  const ge = ensureGlobalEmpire(state);
  const tc = TARGET_COMPANIES.find((t) => t.id === targetId);
  if (!tc) return { ok: false, message: 'Unternehmen nicht gefunden.' };
  const rec = (ge.investments[targetId] ||= { stakePct: 0, merged: false });
  if (rec.merged) return { ok: false, message: `${tc.name} wurde bereits mit deinem Konzern fusioniert!` };
  const buyPct = Math.min(addPct, 100 - rec.stakePct);
  if (buyPct <= 0) return { ok: false, message: `Du besitzt bereits 100 % von ${tc.name}!` };
  const cost = Math.round(tc.baseVal * (buyPct / 100));
  if (state.cash < cost) return { ok: false, message: `Du brauchst ${cost.toLocaleString('de-DE')} € für ${buyPct} % an ${tc.name}.` };
  state.cash -= cost;
  rec.stakePct += buyPct;
  return {
    ok: true,
    confetti: rec.stakePct === 100,
    message: rec.stakePct === 100
      ? `🏛️ 100 %-Übernahme! ${tc.name} gehört jetzt komplett dir — du kannst es jetzt sogar fusionieren!`
      : `📈 ${buyPct} % an ${tc.name} gekauft (jetzt ${rec.stakePct} % Beteiligung)!`
  };
}

export function mergeCompany(state, targetId) {
  const ge = ensureGlobalEmpire(state);
  const tc = TARGET_COMPANIES.find((t) => t.id === targetId);
  const rec = ge.investments[targetId];
  if (!tc || !rec || rec.stakePct < 100) return { ok: false, message: 'Für eine Fusion musst du zuerst 100 % der Anteile besitzen.' };
  if (rec.merged) return { ok: false, message: 'Bereits fusioniert!' };
  rec.merged = true;
  ge.mergeMultiplier = +(ge.mergeMultiplier + 0.45).toFixed(2);
  state.customers += Math.max(25, Math.round(Math.log10(tc.baseVal) * 12));
  state.knowledge = (state.knowledge || 0) + 4;
  if (state.engagement) state.engagement.fame = (state.engagement.fame || 0) + 50;
  pushNews(state, 'Mega-Fusion ⚡', `Historische Fusion mit ${tc.name}! Dein globaler Konzern-Multiplikator steigt auf ${ge.mergeMultiplier.toFixed(2)}x!`);
  return { ok: true, confetti: true, message: `⚡ Mega-Fusion mit ${tc.name} abgeschlossen! Konzern-Multiplikator jetzt ${ge.mergeMultiplier.toFixed(2)}x!` };
}

export function fundMegaProject(state, projectId) {
  const ge = ensureGlobalEmpire(state);
  const mp = MEGA_PROJECTS.find((m) => m.id === projectId);
  if (!mp) return { ok: false, message: 'Mega-Projekt unbekannt.' };
  if (ge.megaProjects.includes(mp.id)) return { ok: false, message: 'Bereits gebaut!' };
  if (state.cash < mp.cost) return { ok: false, message: `Benötigt ${mp.cost.toLocaleString('de-DE')} €.` };
  state.cash -= mp.cost;
  ge.megaProjects.push(mp.id);
  ge.mergeMultiplier = +(ge.mergeMultiplier + mp.multAdd).toFixed(2);
  if (state.engagement) state.engagement.fame = (state.engagement.fame || 0) + 120;
  pushNews(state, `Mega-Projekt vollendet ${mp.emoji}`, `${mp.name} ist online! Monatlicher Ertrag +${mp.monthlyIncome.toLocaleString('de-DE')} €!`);
  return { ok: true, confetti: true, message: `${mp.emoji} ${mp.name} gestartet! Konzern-Multiplikator jetzt ${ge.mergeMultiplier.toFixed(2)}x!` };
}

// ==================== TIEFE FAMILIEN- & GENERATIONEN-INTERAKTIONEN ====================
export function performFamilyInteraction(state, action, dyn = null) {
  const ge = ensureGlobalEmpire(state);
  const d = ensurePrivateDeep(state);
  const life = state.privateLife;
  const log = (txt) => {
    ge.familyLog.unshift({ month: state.month, text: txt });
    ge.familyLog = ge.familyLog.slice(0, 15);
  };

  if (action === 'talk-partner') {
    if (!d.partner) return { ok: false, message: 'Starte zuerst eine Partnerschaft.' };
    d.partner.closeness = Math.min(100, d.partner.closeness + 8);
    d.partner.trust = Math.min(100, d.partner.trust + 5);
    d.stress = Math.max(0, d.stress - 6);
    life.happiness = Math.min(100, (life.happiness || 70) + 5);
    log(`💬 Tiefes Gespräch mit ${d.partner.name} (+8 Nähe, -6 Stress).`);
    return { ok: true, message: `💬 Schönes Gespräch mit ${d.partner.name} (+8 Nähe, +5 Vertrauen, -6 Stress)!` };
  }

  if (action === 'edu-partner') {
    if (!d.partner) return { ok: false, message: 'Starte zuerst eine Partnerschaft.' };
    const cost = 1500;
    if (life.savings < cost) return { ok: false, message: `Du brauchst ${cost} € Privat-Erspartes für die Weiterbildung.` };
    life.savings -= cost;
    ge.partnerEduLevel = (ge.partnerEduLevel || 0) + 1;
    d.partner.income = Math.round(d.partner.income + 600);
    d.partner.trust = Math.min(100, d.partner.trust + 10);
    life.happiness = Math.min(100, (life.happiness || 70) + 7);
    log(`🎓 Weiterbildung für ${d.partner.name} abgeschlossen (+600 €/Mon. Einkommen)!`);
    return { ok: true, confetti: true, message: `🎓 ${d.partner.name} schließt Weiterbildung ab! Haushaltseinkommen steigt um +600 €/Mon.!` };
  }

  if (action === 'edu-self') {
    const cost = 1200;
    if (life.savings < cost) return { ok: false, message: `Du brauchst ${cost} € Privat-Erspartes für deine Weiterbildung.` };
    life.savings -= cost;
    ge.selfEduLevel = (ge.selfEduLevel || 0) + 1;
    state.knowledge = (state.knowledge || 0) + 4;
    if (state.engagement) state.engagement.fame = (state.engagement.fame || 0) + 15;
    log(`🎓 Eigene Weiterbildung (Stufe ${ge.selfEduLevel}): +4 Wissen & +15 Ruhm.`);
    return { ok: true, confetti: true, message: `🎓 Eigene Weiterbildung (Stufe ${ge.selfEduLevel}) gemeistert! +4 Wissen & +15 Ruhm!` };
  }

  if (action === 'edu-child') {
    if ((life.children || 0) < 1) return { ok: false, message: 'Du hast noch keine Kinder.' };
    const cost = 800;
    if (life.savings < cost) return { ok: false, message: `Du brauchst ${cost} € Privat-Erspartes.` };
    life.savings -= cost;
    d.childStats.head += 10;
    d.childStats.maker += 6;
    life.happiness = Math.min(100, (life.happiness || 70) + 6);
    log('🎓 Weiterbildung & Talent-Akademie für deine Kinder (+10 Kopf, +6 Macher).');
    return { ok: true, confetti: true, message: '🎓 Deine Kinder machen riesige Fortschritte (+10 Kopf, +6 Macher für Gen. 2)!' };
  }

  if (action === 'play-child') {
    if ((life.children || 0) < 1) return { ok: false, message: 'Du hast noch keine Kinder.' };
    d.childStats.heart += 6;
    d.stress = Math.max(0, d.stress - 9);
    life.happiness = Math.min(100, (life.happiness || 70) + 8);
    log('🧸 Spielen & Vorlesen mit den Kindern (+6 Herz, -9 Stress).');
    return { ok: true, message: '🧸 Wundervolle Familienzeit mit deinen Kindern (+6 Herz, -9 Stress, +8 Glück)!' };
  }

  if (action === 'family-vacation') {
    const cost = 1400;
    if (life.savings < cost) return { ok: false, message: `Ein Familienurlaub kostet ${cost} € Privat-Erspartes.` };
    life.savings -= cost;
    d.stress = Math.max(0, d.stress - 28);
    life.happiness = Math.min(100, (life.happiness || 70) + 18);
    if (d.partner) d.partner.closeness = Math.min(100, d.partner.closeness + 18);
    if ((life.children || 0) > 0) d.childStats.heart += 8;
    if (!d.vacationsTaken.includes('family')) d.vacationsTaken.push('family');
    log('✈️ Gemeinsamer Familienurlaub: alle Akkus voll aufgeladen!');
    return { ok: true, confetti: true, message: '✈️ Traumhafter Familienurlaub! -28 Stress, +18 Glück & riesiger Bindungs-Schub!' };
  }

  // INTERAKTION MIT DER VORHERIGEN GENERATION (Eltern / Ahnen aus familyTree)
  const prevGenName = dyn?.familyTree?.length
    ? dyn.familyTree[dyn.familyTree.length - 1].founderName
    : 'Deine Eltern';

  if (action === 'visit-prev-gen') {
    d.stress = Math.max(0, d.stress - 8);
    life.happiness = Math.min(100, (life.happiness || 70) + 9);
    if (state.lifecycle?.parents) state.lifecycle.parents.trust = Math.min(100, (state.lifecycle.parents.trust || 70) + 8);
    log(`👵👴 ${prevGenName} besucht — warmherziges Familientreffen (+9 Glück).`);
    return { ok: true, message: `👵👴 Du hast ${prevGenName} besucht (+9 Glück, -8 Stress)!` };
  }

  if (action === 'advice-prev-gen') {
    state.knowledge = (state.knowledge || 0) + 2;
    if (state.engagement) state.engagement.fame = (state.engagement.fame || 0) + 10;
    log(`🧠 Wertvollen Rat von ${prevGenName} eingeholt (+2 Wissen, +10 Ruhm).`);
    return { ok: true, message: `🧠 ${prevGenName} teilt wertvolle Lebenserfahrung (+2 Wissen, +10 Ruhm)!` };
  }

  if (action === 'trip-prev-gen') {
    const cost = 900;
    if (life.savings < cost) return { ok: false, message: `Ein Generationen-Urlaub kostet ${cost} € Privat-Erspartes.` };
    life.savings -= cost;
    d.stress = Math.max(0, d.stress - 18);
    life.happiness = Math.min(100, (life.happiness || 70) + 16);
    if (state.lifecycle?.parents) state.lifecycle.parents.trust = Math.min(100, (state.lifecycle.parents.trust || 70) + 12);
    log(`✈️ Generationen-Urlaub mit ${prevGenName} (-18 Stress, +16 Glück)!`);
    return { ok: true, confetti: true, message: `✈️ Unvergesslicher Generationen-Urlaub mit ${prevGenName} (-18 Stress, +16 Glück)!` };
  }

  return { ok: false, message: 'Familien-Aktion unbekannt.' };
}

// ==================== MONATLICHE SIMULATION ====================
export function processGlobalEmpireMonth(state, report) {
  const ge = ensureGlobalEmpire(state);
  if (!ge) return;
  const mult = ge.mergeMultiplier || 1;

  // 1) Weltweite Immobilien: Miete & sanfte Wertsteigerung
  let compRent = 0;
  let privRent = 0;
  for (const p of ge.worldProps) {
    p.value = Math.round(p.value * 1.004);
    if (p.rented && p.monthlyRent > 0) {
      if (p.owner === 'private') privRent += p.monthlyRent;
      else compRent += p.monthlyRent;
    }
  }
  state.cash += Math.round(compRent * mult);
  state.privateLife.savings += privRent;

  // 2) Dividenden aus Firmen-Beteiligungen & Übernahmen
  let divTotal = 0;
  for (const tc of TARGET_COMPANIES) {
    const rec = ge.investments[tc.id];
    if (!rec || rec.stakePct <= 0) continue;
    const share = rec.merged ? 1.35 : (rec.stakePct / 100);
    divTotal += Math.round(tc.baseProfit * share * mult);
  }
  state.cash += divTotal;

  // 3) Mega-Projekte (Skalierung bis in die Billiarden!)
  let megaTotal = 0;
  for (const id of ge.megaProjects) {
    const mp = MEGA_PROJECTS.find((m) => m.id === id);
    if (mp) megaTotal += Math.round(mp.monthlyIncome * mult);
  }
  state.cash += megaTotal;

  if (report) report.globalCash = Math.round(compRent * mult) + divTotal + megaTotal;
}
