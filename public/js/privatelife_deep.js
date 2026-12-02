// v14.0: Tiefes Privatleben-Ökosystem (Partner mit Beruf & Work-Life, Kinder-Erziehung für Gen. 2,
// Lebensstil & Haushaltskasse, Zuhause-Upgrades, Stress-Barometer, Routinen, Haustiere, Hobbys,
// Urlaube, Bucket-List, privater ETF-Sparplan, Sachwerte, Versicherungen & Testament).
import { nextRandom, pushNews } from './engine.js';

export const LIFESTYLES = [
  { id: 'frugal', icon: '🥣', name: 'Sparsam', cost: 350, stressDelta: 2, happyDelta: -1, desc: 'Maximaler Spar-Fokus, kaum Luxus.' },
  { id: 'comfort', icon: '☕', name: 'Komfortabel', cost: 750, stressDelta: -1, happyDelta: 1, desc: 'Ausgewogener Alltag ohne Verzicht.' },
  { id: 'upscale', icon: '🥂', name: 'Gehoben', cost: 1600, stressDelta: -4, happyDelta: 3, desc: 'Gutes Essen, entspannte Wochenenden.' },
  { id: 'luxury', icon: '💎', name: 'Luxus', cost: 3800, stressDelta: -8, happyDelta: 5, hypeDelta: 2, desc: 'Erstklassiger Lebensstandard & Ausstrahlung.' }
];

export const HOME_UPGRADES = [
  { id: 'home_office', icon: '🖥️', name: 'Home-Office-Studio', cost: 2800, desc: '+1 Wissen alle 3 Monate & weniger Arbeitsstress.' },
  { id: 'home_gym', icon: '🏋️', name: 'Heim-Fitnessraum', cost: 4500, desc: '-4 Stress & +3 Gesundheit jeden Monat.' },
  { id: 'home_pv', icon: '☀️', name: 'PV & Wärmepumpe', cost: 9500, desc: '+220 €/Mon. Nebenkosten-Ersparnis & +0,10 Gemeinwohl.' },
  { id: 'garden', icon: '🌳', name: 'Garten & Terrasse', cost: 5200, desc: '+3 Glück & +2 Familien-Nähe jeden Monat.' }
];

export const ROUTINES = [
  { id: 'sport', icon: '🏃', name: '3×/Woche Sport', cost: 60, stress: -6, health: 3, energy: 2 },
  { id: 'nutrition', icon: '🥗', name: 'Gesunde Ernährung', cost: 120, stress: -2, health: 4, energy: 3 },
  { id: 'meditation', icon: '🧘', name: 'Tägliche Meditation', cost: 0, stress: -5, health: 1, energy: 1 },
  { id: 'sleep', icon: '😴', name: '7–8h fester Schlaf', cost: 0, stress: -4, health: 2, energy: 5 }
];

export const PETS = [
  { id: 'dog', icon: '🐕', name: 'Hund (Bello)', buyCost: 650, monthlyCost: 95, stress: -6, happy: 4, desc: 'Tägliche Spaziergänge: bester Stresskiller!' },
  { id: 'cat', icon: '🐈', name: 'Katze (Mimi)', buyCost: 280, monthlyCost: 55, stress: -4, happy: 3, desc: 'Entspannte Mitbewohnerin mit Schnurr-Garantie.' },
  { id: 'fish', icon: '🐠', name: 'Riff-Aquarium', buyCost: 420, monthlyCost: 35, stress: -3, happy: 2, desc: 'Beruhigender Blickfang im Wohnzimmer.' },
  { id: 'horse', icon: '🐴', name: 'Reitpferd (Luna)', buyCost: 6800, monthlyCost: 380, stress: -9, happy: 5, hype: 1, desc: 'Kopf frei beim Ausritt + starke Kontakte im Reitclub.' }
];

export const HOBBIES = [
  { id: 'cooking', icon: '🍳', name: 'Kochen', cost: 45, bonusText: 'Ab Lv.3: +3 Gesundheit & -3 Stress' },
  { id: 'music', icon: '🎸', name: 'Musik', cost: 55, bonusText: 'Ab Lv.3: +4 Zufriedenheit & -4 Stress' },
  { id: 'photo', icon: '📷', name: 'Fotografie', cost: 65, bonusText: 'Ab Lv.3: +2 Hype & +2 Ruhm' },
  { id: 'chess', icon: '♟️', name: 'Schach', cost: 20, bonusText: 'Ab Lv.3: +1 Wissen alle 2 Mon.' },
  { id: 'tennis', icon: '🎾', name: 'Tennis & Golf', cost: 140, bonusText: 'Ab Lv.3: +6 Interessenten (Netzwerk!)' },
  { id: 'garden_hobby', icon: '🪴', name: 'Gärtnern', cost: 30, bonusText: 'Ab Lv.3: +3 Gesundheit & +2 Glück' }
];

export const VACATIONS = [
  { id: 'camping', icon: '🏕️', name: 'Camping-Wochenende', cost: 180, stress: -14, happy: 8, energy: 10, closeness: 6 },
  { id: 'city', icon: '🏙️', name: 'Europa-Städtetrip', cost: 650, stress: -20, happy: 12, energy: 12, closeness: 10 },
  { id: 'tuscany', icon: '🍷', name: 'Toskana-Roadtrip', cost: 1800, stress: -28, happy: 16, energy: 16, closeness: 15 },
  { id: 'japan', icon: '🗾', name: 'Japan-Erlebnisreise', cost: 4500, stress: -36, happy: 22, energy: 20, closeness: 20, knowledge: 2 },
  { id: 'world', icon: '🌍', name: 'Weltreise-Sabbatical', cost: 14000, stress: -55, happy: 32, energy: 30, closeness: 30, knowledge: 4, fame: 25 }
];

export const LUXURY_ASSETS = [
  { id: 'beach_house', icon: '🏖️', name: 'Ferienhaus am Meer', cost: 145000, monthlyGrowth: 450, stress: -4, happy: 4 },
  { id: 'oldtimer', icon: '🏎️', name: 'Klassischer Oldtimer', cost: 48000, monthlyGrowth: 180, hype: 3, happy: 3 },
  { id: 'art', icon: '🖼️', name: 'Kunstsammlung', cost: 32000, monthlyGrowth: 140, fame: 2, happy: 2 },
  { id: 'sailboat', icon: '⛵', name: 'Segelboot', cost: 68000, monthlyGrowth: 50, stress: -6, happy: 4 }
];

export const BUCKET_LIST = [
  { id: 'bl_license', icon: '🚗', name: 'Führerschein machen', check: (s) => Boolean(s.privateLife.deep?.hasLicense || s.privateLife.carId !== 'bike') },
  { id: 'bl_own_flat', icon: '🔑', name: 'Erste eigene Wohnung / Haus', check: (s) => s.privateLife.homeId !== 'parents-home' },
  { id: 'bl_vacation', icon: '✈️', name: 'Erste Traumreise erleben', check: (s) => (s.privateLife.deep?.vacationsTaken?.length || 0) >= 1 },
  { id: 'bl_pet', icon: '🐾', name: 'Ein Haustier adoptieren', check: (s) => (s.privateLife.deep?.pets?.length || 0) >= 1 },
  { id: 'bl_hobby5', icon: '🎸', name: 'Ein Hobby auf Stufe 5 meistern', check: (s) => Object.values(s.privateLife.deep?.hobbies || {}).some((lv) => lv >= 5) },
  { id: 'bl_etf10k', icon: '📈', name: '10.000 € im privaten ETF-Depot', check: (s) => (s.privateLife.deep?.etfBalance || 0) >= 10000 },
  { id: 'bl_luxury', icon: '🏖️', name: 'Ferienhaus oder Sammlerstück besitzen', check: (s) => (s.privateLife.deep?.assets?.length || 0) >= 1 },
  { id: 'bl_world', icon: '🌍', name: 'Weltreise machen', check: (s) => (s.privateLife.deep?.vacationsTaken || []).includes('world') }
];

const PARTNER_POOL = [
  { name: 'Lena', job: 'Ärztin', income: 2900, trait: 'Einfühlsam' },
  { name: 'Jonas', job: 'Architekt', income: 2400, trait: 'Kreativ' },
  { name: 'Mira', job: 'Lehrerin', income: 2100, trait: 'Familienmensch' },
  { name: 'Tobias', job: 'Software-Entwickler', income: 2700, trait: 'Analytisch' },
  { name: 'Sofie', job: 'Physiotherapeutin', income: 1850, trait: 'Sportlich' },
  { name: 'David', job: 'Unternehmer', income: 3100, trait: 'Abenteuerlustig' }
];

export const PARENTING_STYLES = [
  { id: 'loving', icon: '💛', name: 'Liebevoll-Frei', bonus: 'Stärkt Herz & Lebensglück der Kinder' },
  { id: 'ambitious', icon: '📚', name: 'Fordernd', bonus: 'Stärkt Kopf & Start-Wissen für Gen. 2' },
  { id: 'founder', icon: '🚀', name: 'Unternehmerisch', bonus: 'Stärkt Macher-Geist & Start-Ruhm für Gen. 2' }
];

export function ensurePrivateDeep(state) {
  if (!state?.privateLife) return null;
  if (!state.privateLife.deep || typeof state.privateLife.deep !== 'object') {
    state.privateLife.deep = {
      lifestyle: 'comfort',
      stress: 22,
      routines: [],
      pets: [],
      hobbies: {},
      homeUpgrades: [],
      vacationsTaken: [],
      bucketDone: [],
      etfMonthly: 0,
      etfBalance: 0,
      assets: [],
      buInsurance: false,
      healthPlus: false,
      prenup: false,
      parentalLeaveMonths: 0,
      parentingStyle: 'loving',
      childStats: { head: 10, heart: 10, maker: 10 },
      childActivities: [],
      partner: null,
      willMode: 'kids',
      hasLicense: false,
      lastQualityMonth: 0
    };
  }
  const d = state.privateLife.deep;
  d.routines ||= [];
  d.pets ||= [];
  d.hobbies ||= {};
  d.homeUpgrades ||= [];
  d.vacationsTaken ||= [];
  d.bucketDone ||= [];
  d.assets ||= [];
  d.childActivities ||= [];
  d.childStats ||= { head: 10, heart: 10, maker: 10 };

  // Partner automatisch mit Charakter ausstatten, sobald Beziehung besteht
  if ((state.privateLife.relationshipStage || 0) >= 1 && !d.partner) {
    const pick = PARTNER_POOL[Math.floor(nextRandom(state) * PARTNER_POOL.length)];
    d.partner = { ...pick, closeness: 75, trust: 78 };
  }
  return d;
}

export function computeHouseholdBudget(state) {
  const d = ensurePrivateDeep(state);
  const life = state.privateLife;
  const isParents = life.homeId === 'parents-home';
  const ls = LIFESTYLES.find((l) => l.id === d.lifestyle) || LIFESTYLES[1];
  const livingCost = isParents ? 0 : ls.cost;
  const partnerIncome = d.partner && (life.relationshipStage || 0) >= 2 ? d.partner.income : 0;
  const kindergeld = (life.children || 0) * 250;
  const childCost = (life.children || 0) * 320;
  const petCost = d.pets.reduce((s, id) => s + (PETS.find((p) => p.id === id)?.monthlyCost || 0), 0);
  const routineCost = d.routines.reduce((s, id) => s + (ROUTINES.find((r) => r.id === id)?.cost || 0), 0);
  const insCost = (d.buInsurance ? 85 : 0) + (d.healthPlus ? 65 : 0);
  const pvSaving = d.homeUpgrades.includes('home_pv') ? 220 : 0;
  const etfMonthly = d.etfMonthly || 0;
  const income = partnerIncome + kindergeld + pvSaving;
  const expenses = livingCost + childCost + petCost + routineCost + insCost + etfMonthly;
  return { income, expenses, net: income - expenses, partnerIncome, kindergeld, livingCost, childCost, petCost, routineCost, insCost, pvSaving, etfMonthly };
}

export function getPrivateAssetsValue(state) {
  const d = ensurePrivateDeep(state);
  if (!d) return 0;
  const assetSum = d.assets.reduce((s, a) => s + (a.value || 0), 0);
  return Math.round((d.etfBalance || 0) + assetSum);
}

/** Vererbungs-Boni für Generation 2 basierend auf Kinder-Erziehung & Privat-ETF. */
export function getHeirInheritanceBonuses(state) {
  const d = ensurePrivateDeep(state);
  if (!d) return { extraSavings: 0, extraKnowledge: 0, extraFame: 0, note: '' };
  const mult = d.willMode === 'foundation' ? 0.1 : d.willMode === 'split' ? 0.5 : 1.0;
  const etfShare = Math.min(25000, Math.round((d.etfBalance || 0) * 0.25 * mult));
  const extraKnowledge = Math.min(8, Math.floor((d.childStats.head || 10) / 12));
  const extraFame = Math.min(40, Math.floor((d.childStats.maker || 10) * 0.6));
  const note = `Erziehung (${PARENTING_STYLES.find((p) => p.id === d.parentingStyle)?.name || 'Liebevoll'}): +${extraKnowledge} Start-Wissen, +${extraFame} Start-Ruhm${etfShare > 0 ? `, +${etfShare.toLocaleString('de-DE')} € ETF-Erbe` : ''}!`;
  return { extraSavings: etfShare, extraKnowledge, extraFame, note };
}

export function performPrivateDeepAction(state, action, arg) {
  const d = ensurePrivateDeep(state);
  const life = state.privateLife;
  if (!d) return { ok: false, message: 'Nicht verfügbar.' };

  if (action === 'set-lifestyle') {
    const ls = LIFESTYLES.find((l) => l.id === arg);
    if (!ls) return { ok: false, message: 'Lebensstil unbekannt.' };
    d.lifestyle = ls.id;
    return { ok: true, message: `${ls.icon} Lebensstil auf „${ls.name}“ (${ls.cost} €/Mon.) umgestellt!` };
  }

  if (action === 'toggle-routine') {
    const r = ROUTINES.find((x) => x.id === arg);
    if (!r) return { ok: false, message: 'Routine unbekannt.' };
    const idx = d.routines.indexOf(r.id);
    if (idx >= 0) { d.routines.splice(idx, 1); return { ok: true, message: `${r.icon} Routine „${r.name}“ pausiert.` }; }
    d.routines.push(r.id);
    return { ok: true, message: `${r.icon} Routine „${r.name}“ aktiviert! Wirkt jeden Monat.` };
  }

  if (action === 'adopt-pet') {
    const pet = PETS.find((x) => x.id === arg);
    if (!pet) return { ok: false, message: 'Haustier unbekannt.' };
    if (d.pets.includes(pet.id)) return { ok: false, message: `${pet.name} lebt bereits bei dir!` };
    if (life.savings < pet.buyCost) return { ok: false, message: `Du brauchst ${pet.buyCost.toLocaleString('de-DE')} € Privat-Erspartes.` };
    life.savings -= pet.buyCost;
    d.pets.push(pet.id);
    d.stress = Math.max(0, d.stress - 12);
    life.happiness = Math.min(100, (life.happiness || 70) + 10);
    return { ok: true, confetti: true, message: `${pet.icon} ${pet.name} ist eingezogen! -12 Stress & +10 Glück!` };
  }

  if (action === 'practice-hobby') {
    const h = HOBBIES.find((x) => x.id === arg);
    if (!h) return { ok: false, message: 'Hobby unbekannt.' };
    const lv = d.hobbies[h.id] || 0;
    if (lv >= 10) return { ok: false, message: `${h.name} ist bereits auf Meisterstufe 10!` };
    if (life.savings < h.cost) return { ok: false, message: `Du brauchst ${h.cost} € Privat-Erspartes.` };
    life.savings -= h.cost;
    d.hobbies[h.id] = lv + 1;
    d.stress = Math.max(0, d.stress - 8);
    life.happiness = Math.min(100, (life.happiness || 70) + 4);
    return { ok: true, confetti: lv + 1 === 5, message: `${h.icon} ${h.name} auf Stufe ${lv + 1}/10 verbessert (-8 Stress)!` };
  }

  if (action === 'buy-home-upgrade') {
    const u = HOME_UPGRADES.find((x) => x.id === arg);
    if (!u) return { ok: false, message: 'Upgrade unbekannt.' };
    if (d.homeUpgrades.includes(u.id)) return { ok: false, message: 'Bereits eingebaut!' };
    if (life.savings < u.cost) return { ok: false, message: `Du brauchst ${u.cost.toLocaleString('de-DE')} € Privat-Erspartes.` };
    life.savings -= u.cost;
    d.homeUpgrades.push(u.id);
    if (u.id === 'home_pv') state.extraImpact = +((state.extraImpact || 0) + 0.1).toFixed(2);
    return { ok: true, confetti: true, message: `${u.icon} ${u.name} eingerichtet! ${u.desc}` };
  }

  if (action === 'take-vacation') {
    const v = VACATIONS.find((x) => x.id === arg);
    if (!v) return { ok: false, message: 'Reise unbekannt.' };
    if (life.savings < v.cost) return { ok: false, message: `Du brauchst ${v.cost.toLocaleString('de-DE')} € Privat-Erspartes.` };
    life.savings -= v.cost;
    if (!d.vacationsTaken.includes(v.id)) d.vacationsTaken.push(v.id);
    d.stress = Math.max(0, d.stress + v.stress);
    life.happiness = Math.min(100, (life.happiness || 70) + v.happy);
    if (state.lifecycle?.enabled) state.lifecycle.energy = Math.min(100, (state.lifecycle.energy || 70) + v.energy);
    if (d.partner) d.partner.closeness = Math.min(100, d.partner.closeness + v.closeness);
    if (v.knowledge) state.knowledge = (state.knowledge || 0) + v.knowledge;
    if (v.fame && state.engagement) state.engagement.fame = (state.engagement.fame || 0) + v.fame;
    return { ok: true, confetti: true, message: `${v.icon} Unvergesslich: ${v.name}! Stress ${v.stress}, +${v.happy} Glück!` };
  }

  if (action === 'quality-time') {
    if (!d.partner) return { ok: false, message: 'Du hast aktuell keine feste Partnerschaft.' };
    if (d.lastQualityMonth === state.month) return { ok: false, message: 'Diesen Monat hattet ihr schon Qualitätszeit!' };
    d.lastQualityMonth = state.month;
    d.partner.closeness = Math.min(100, d.partner.closeness + 12);
    d.partner.trust = Math.min(100, d.partner.trust + 6);
    d.stress = Math.max(0, d.stress - 8);
    life.happiness = Math.min(100, (life.happiness || 70) + 6);
    return { ok: true, message: `❤️ Wunderschöner Abend mit ${d.partner.name} (+12 Nähe, -8 Stress)!` };
  }

  if (action === 'toggle-prenup') {
    d.prenup = !d.prenup;
    return { ok: true, message: d.prenup ? '📑 Ehevertrag (Gütertrennung) vereinbart.' : '📑 Zugewinngemeinschaft aktiv.' };
  }

  if (action === 'set-parenting') {
    if (!PARENTING_STYLES.some((p) => p.id === arg)) return { ok: false, message: 'Stil unbekannt.' };
    d.parentingStyle = arg;
    return { ok: true, message: `👶 Erziehungsstil geändert auf „${PARENTING_STYLES.find((p) => p.id === arg).name}“.` };
  }

  if (action === 'foster-child') {
    if ((life.children || 0) < 1) return { ok: false, message: 'Du hast noch keine Kinder.' };
    const map = {
      sport_club: { cost: 120, label: '⚽ Sportverein', stat: 'heart', add: 8 },
      music_school: { cost: 180, label: '🎹 Musikschule', stat: 'heart', add: 10 },
      coding_camp: { cost: 280, label: '💻 Coding-Camp', stat: 'head', add: 12 },
      exchange_year: { cost: 1200, label: '🌍 Auslandsjahr', stat: 'maker', add: 18 }
    };
    const act = map[arg];
    if (!act) return { ok: false, message: 'Förderung unbekannt.' };
    if (life.savings < act.cost) return { ok: false, message: `Du brauchst ${act.cost} € Privat-Erspartes.` };
    life.savings -= act.cost;
    d.childStats[act.stat] = (d.childStats[act.stat] || 10) + act.add;
    if (!d.childActivities.includes(arg)) d.childActivities.push(arg);
    life.happiness = Math.min(100, (life.happiness || 70) + 5);
    return { ok: true, confetti: true, message: `${act.label} für dein Kind gebucht! Stärkt nachhaltig Generation 2.` };
  }

  if (action === 'set-etf') {
    const amt = Math.max(0, Math.min(5000, Math.round(Number(arg) || 0)));
    d.etfMonthly = amt;
    return { ok: true, message: amt > 0 ? `📈 Privater ETF-Sparplan auf ${amt.toLocaleString('de-DE')} €/Mon. gesetzt!` : '📈 ETF-Sparplan pausiert.' };
  }

  if (action === 'buy-luxury') {
    const item = LUXURY_ASSETS.find((x) => x.id === arg);
    if (!item) return { ok: false, message: 'Objekt unbekannt.' };
    if (d.assets.some((a) => a.id === item.id)) return { ok: false, message: 'Du besitzt dieses Objekt bereits!' };
    if (life.savings < item.cost) return { ok: false, message: `Du brauchst ${item.cost.toLocaleString('de-DE')} € Privat-Erspartes.` };
    life.savings -= item.cost;
    d.assets.push({ id: item.id, icon: item.icon, name: item.name, value: item.cost });
    d.stress = Math.max(0, d.stress + (item.stress || 0));
    life.happiness = Math.min(100, (life.happiness || 70) + (item.happy || 4));
    return { ok: true, confetti: true, message: `${item.icon} ${item.name} erworben! Bleibt sicher im Privatvermögen.` };
  }

  if (action === 'toggle-ins') {
    if (arg === 'bu') { d.buInsurance = !d.buInsurance; return { ok: true, message: d.buInsurance ? '🛡️ Berufsunfähigkeitsversicherung aktiv (-85 €/M.).' : '🛡️ BU-Versicherung gekündigt.' }; }
    if (arg === 'health') { d.healthPlus = !d.healthPlus; return { ok: true, message: d.healthPlus ? '🏥 Privat-Zusatzversicherung aktiv (-65 €/M., +3 Gesundheit/M.).' : '🏥 Zusatzversicherung gekündigt.' }; }
  }

  if (action === 'set-will') {
    if (!['kids', 'split', 'foundation'].includes(arg)) return { ok: false, message: 'Testament unbekannt.' };
    d.willMode = arg;
    if (arg === 'foundation') state.extraImpact = +((state.extraImpact || 0) + 0.15).toFixed(2);
    return { ok: true, message: '📜 Testament & Nachfolge-Regelung aktualisiert.' };
  }

  if (action === 'get-license') {
    if (d.hasLicense) return { ok: false, message: 'Du hast deinen Führerschein schon!' };
    if (life.savings < 1800) return { ok: false, message: 'Du brauchst 1.800 € Privat-Erspartes für den Führerschein.' };
    life.savings -= 1800;
    d.hasLicense = true;
    life.happiness = Math.min(100, (life.happiness || 70) + 10);
    return { ok: true, confetti: true, message: '🚗 Führerschein bestanden! Neues Lebensziel auf der Bucket-List abgehakt!' };
  }

  return { ok: false, message: 'Aktion unbekannt.' };
}

export function processPrivateDeepMonth(state, report) {
  const d = ensurePrivateDeep(state);
  if (!d) return;
  const life = state.privateLife;

  // 1) Haushaltskasse & ETF-Sparplan (mit Zinseszins ~0,6 %/Mon.)
  const bud = computeHouseholdBudget(state);
  life.savings = Math.max(0, Math.round((life.savings || 0) + bud.income - (bud.expenses - bud.etfMonthly)));
  if (bud.etfMonthly > 0 && life.savings >= bud.etfMonthly) {
    life.savings -= bud.etfMonthly;
    d.etfBalance = Math.round((d.etfBalance || 0) + bud.etfMonthly);
  }
  if ((d.etfBalance || 0) > 0) {
    d.etfBalance = Math.round(d.etfBalance * 1.006);
  }

  // 2) Sachwerte wachsen langsam mit
  for (const a of d.assets) {
    const def = LUXURY_ASSETS.find((x) => x.id === a.id);
    if (def?.monthlyGrowth) a.value = Math.round((a.value || def.cost) + def.monthlyGrowth);
  }

  // 3) Stress-Barometer & Routinen / Haustiere / Upgrades / Lebensstil
  let stressDelta = (!state.lifecycle?.enabled || state.lifecycle.hasBigCompany) ? 7 : 3;
  let healthDelta = 0;
  let happyDelta = 0;
  const ls = LIFESTYLES.find((l) => l.id === d.lifestyle) || LIFESTYLES[1];
  stressDelta += ls.stressDelta || 0;
  happyDelta += ls.happyDelta || 0;
  if (ls.hypeDelta) state.hype = Math.min(100, (state.hype || 0) + ls.hypeDelta);

  for (const rId of d.routines) {
    const r = ROUTINES.find((x) => x.id === rId);
    if (r) { stressDelta += r.stress; healthDelta += r.health; }
  }
  for (const pId of d.pets) {
    const pet = PETS.find((x) => x.id === pId);
    if (pet) { stressDelta += pet.stress; happyDelta += pet.happy; }
  }
  if (d.homeUpgrades.includes('home_gym')) { stressDelta -= 4; healthDelta += 3; }
  if (d.homeUpgrades.includes('home_office') && state.month % 3 === 0) state.knowledge = (state.knowledge || 0) + 1;
  if (d.homeUpgrades.includes('garden')) { happyDelta += 3; if (d.partner) d.partner.closeness = Math.min(100, d.partner.closeness + 2); }
  if (d.healthPlus) healthDelta += 3;

  // Hobby-Boni ab Stufe 3
  if ((d.hobbies.cooking || 0) >= 3) { healthDelta += 3; stressDelta -= 3; }
  if ((d.hobbies.music || 0) >= 3) { happyDelta += 4; stressDelta -= 4; }
  if ((d.hobbies.photo || 0) >= 3) { state.hype = Math.min(100, (state.hype || 0) + 2); if (state.engagement) state.engagement.fame = (state.engagement.fame || 0) + 2; }
  if ((d.hobbies.chess || 0) >= 3 && state.month % 2 === 0) state.knowledge = (state.knowledge || 0) + 1;
  if ((d.hobbies.tennis || 0) >= 3) state.demandFunnel = (state.demandFunnel || 0) + 6;
  if ((d.hobbies.garden_hobby || 0) >= 3) { healthDelta += 3; happyDelta += 2; }

  d.stress = Math.max(0, Math.min(100, (d.stress || 20) + stressDelta));
  if (d.stress >= 85) {
    happyDelta -= 5;
    if (state.month % 2 === 0) pushNews(state, 'Stress-Warnung 🥵', 'Dein privates Stress-Barometer ist im roten Bereich! Gönn dir Sport, ein Hobby oder Urlaub.');
  }
  life.happiness = Math.max(0, Math.min(100, (life.happiness || 70) + Math.round(happyDelta * 0.5)));
  if (state.lifecycle?.enabled) {
    state.lifecycle.health = Math.max(10, Math.min(100, (state.lifecycle.health || 80) + Math.round(healthDelta * 0.5)));
  }

  // 4) Partner-Nähe & Kinder-Entwicklung
  if (d.partner) {
    d.partner.closeness = Math.max(10, Math.min(100, d.partner.closeness - (d.stress >= 70 ? 3 : 1)));
    if (d.partner.closeness <= 25 && state.month % 3 === 0) {
      pushNews(state, `${d.partner.name} ❤️`, '„Wir sehen uns kaum noch — lass uns bald wieder einen gemeinsamen Abend oder Urlaub planen!“');
    }
  }
  if ((life.children || 0) > 0) {
    if (d.parentingStyle === 'ambitious') d.childStats.head += 1;
    else if (d.parentingStyle === 'founder') d.childStats.maker += 1;
    else d.childStats.heart += 1;
  }

  // 5) Bucket-List automatisch prüfen
  for (const bl of BUCKET_LIST) {
    if (!d.bucketDone.includes(bl.id) && bl.check(state)) {
      d.bucketDone.push(bl.id);
      if (state.engagement) state.engagement.fame = (state.engagement.fame || 0) + 15;
      life.happiness = Math.min(100, (life.happiness || 70) + 6);
      pushNews(state, 'Bucket-List abgehakt ✨', `Lebensziel erreicht: ${bl.icon} „${bl.name}“ (+15 Ruhm & +6 Glück)!`);
      if (report) report.bucketItem = bl;
    }
  }
}
