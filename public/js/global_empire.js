// v15.0: Weltweite Immobilien-Weltkarte, M&A-Beteiligungs-/Fusions-Markt,
// Visionäre Mega-Projekte (bis Billiarde) & tiefe Familien-/Generationen-Interaktionen.
import { nextRandom, pushNews } from './engine.js';
import { ensurePrivateDeep } from './privatelife_deep.js';

// ==================== 1. WELTWEITE IMMOBILIEN-WELTKARTE (LÄNDER -> STÄDTE) ====================
export function gpsToMapPct(lon, lat) {
  return {
    x: +(((lon + 180) / 360) * 100).toFixed(2),
    y: +(((90 - lat) / 180) * (500 / 440) * 100).toFixed(2)
  };
}

export const WORLD_COUNTRIES = [
  {
    id: 'de', emoji: '🇩🇪', name: 'Deutschland', lon: 10.4, lat: 51.1,
    taxHint: 'Starker Mietmarkt, 5 % Neubau-AfA & solide Rechtssicherheit',
    cities: [
      { id: 'berlin', name: 'Berlin', priceMult: 1.05, rentMult: 1.08, hint: 'Wachstums-Metropole & Startup-Hauptstadt' },
      { id: 'munich', name: 'München', priceMult: 1.45, rentMult: 1.38, hint: 'Premium-Lage, extrem geringe Leerstandsquote' },
      { id: 'hamburg', name: 'Hamburg', priceMult: 1.18, rentMult: 1.16, hint: 'Hafen-, Logistik- & Medienstandort' },
      { id: 'frankfurt', name: 'Frankfurt', priceMult: 1.28, rentMult: 1.32, hint: 'Finanz- & Rechenzentrums-Knotenpunkt' }
    ]
  },
  {
    id: 'ch', emoji: '🇨🇭', name: 'Schweiz', lon: 8.2, lat: 46.8,
    taxHint: 'Niedrige Steuern, extrem wertstabile Premium-Immobilien',
    cities: [
      { id: 'zurich', name: 'Zürich', priceMult: 1.65, rentMult: 1.55, hint: 'Globales Finanz- & Tech-Zentrum' },
      { id: 'geneva', name: 'Genf', priceMult: 1.55, rentMult: 1.48, hint: 'Internationale Organisationen & Luxus-Mieten' },
      { id: 'basel', name: 'Basel', priceMult: 1.32, rentMult: 1.28, hint: 'Pharma- & Life-Science-Cluster' }
    ]
  },
  {
    id: 'gb', emoji: '🇬🇧', name: 'Großbritannien', lon: -1.5, lat: 53.0,
    taxHint: 'Hohe internationale Nachfrage & starke Gewerbe-Renditen',
    cities: [
      { id: 'london', name: 'London', priceMult: 1.6, rentMult: 1.58, hint: 'Europas größte Finanz- & Büro-Metropole' },
      { id: 'manchester', name: 'Manchester', priceMult: 0.95, rentMult: 1.12, hint: 'Starke Mietrendite & Tech-Wachstum' }
    ]
  },
  {
    id: 'fr', emoji: '🇫🇷', name: 'Frankreich', lon: 2.2, lat: 46.6,
    taxHint: 'Weltstadt-Tourismus & starker Einzelhandels-/Hotelmarkt',
    cities: [
      { id: 'paris', name: 'Paris', priceMult: 1.52, rentMult: 1.45, hint: 'Luxus-, Büro- & Tourismus-Hotspot' },
      { id: 'lyon', name: 'Lyon', priceMult: 1.0, rentMult: 1.06, hint: 'Solide B-Metropole mit guter Rendite' }
    ]
  },
  {
    id: 'es', emoji: '🇪🇸', name: 'Spanien', lon: -3.7, lat: 40.4,
    taxHint: 'Top-Standort für Ferien-Resorts, Sonne & Remote-Worker',
    cities: [
      { id: 'madrid', name: 'Madrid', priceMult: 1.05, rentMult: 1.14, hint: 'Wachsende Wirtschaftsmetropole' },
      { id: 'barcelona', name: 'Barcelona', priceMult: 1.18, rentMult: 1.26, hint: 'Tech-Hub & Mittelmeer-Tourismus' },
      { id: 'mallorca', name: 'Palma de Mallorca', priceMult: 1.35, rentMult: 1.42, hint: 'Premium-Ferienimmobilien & Resorts' }
    ]
  },
  {
    id: 'us', emoji: '🇺🇸', name: 'USA', lon: -98.5, lat: 39.8,
    taxHint: 'Größter Immobilien- & Rechenzentrumsmarkt der Welt',
    cities: [
      { id: 'nyc', name: 'New York', priceMult: 1.75, rentMult: 1.72, hint: 'Wolkenkratzer- & Weltfinanz-Zentrum' },
      { id: 'austin', name: 'Austin', priceMult: 1.15, rentMult: 1.34, hint: 'Boomende Tech- & Gigafabrik-Region' },
      { id: 'sf', name: 'San Francisco', priceMult: 1.65, rentMult: 1.62, hint: 'KI-Welthauptstadt mit Top-Gewerbemieten' },
      { id: 'miami', name: 'Miami', priceMult: 1.35, rentMult: 1.45, hint: 'Luxus-Resorts & internationale Käufer' }
    ]
  },
  {
    id: 'ae', emoji: '🇦🇪', name: 'VAE', lon: 54.3, lat: 24.2,
    taxHint: 'Steuerfreies Umfeld & rasanter Luxus- & Logistik-Boom',
    cities: [
      { id: 'dubai', name: 'Dubai', priceMult: 1.48, rentMult: 1.68, hint: 'Spitzen-Mietrenditen, Luxus & globaler Hub' },
      { id: 'abudhabi', name: 'Abu Dhabi', priceMult: 1.35, rentMult: 1.48, hint: 'Staatsfonds, Energie & Infrastruktur' }
    ]
  },
  {
    id: 'jp', emoji: '🇯🇵', name: 'Japan', lon: 138.2, lat: 36.2,
    taxHint: 'Extrem günstige Zinsen & hochmoderne Metropolen',
    cities: [
      { id: 'tokyo', name: 'Tokio', priceMult: 1.4, rentMult: 1.36, hint: 'Größte Metropolregion der Welt' },
      { id: 'osaka', name: 'Osaka', priceMult: 1.05, rentMult: 1.15, hint: 'Handels-, Industrie- & Tourismus-Zentrum' }
    ]
  },
  {
    id: 'sg', emoji: '🇸🇬', name: 'Singapur', lon: 103.8, lat: 1.35,
    taxHint: 'Asiens Finanz- & Rechenzentrums-Drehscheibe',
    cities: [
      { id: 'singapore', name: 'Singapur-City', priceMult: 1.68, rentMult: 1.65, hint: 'Knapper Boden, maximale Nachfrage' }
    ]
  },
  {
    id: 'br', emoji: '🇧🇷', name: 'Brasilien', lon: -51.9, lat: -14.2,
    taxHint: 'Günstige Einstiegspreise & hohes Aufholpotenzial',
    cities: [
      { id: 'saopaulo', name: 'São Paulo', priceMult: 0.72, rentMult: 0.92, hint: 'Südamerikas Wirtschaftsmotor' },
      { id: 'rio', name: 'Rio de Janeiro', priceMult: 0.78, rentMult: 0.96, hint: 'Tourismus- & Küsten-Resorts' }
    ]
  },
  {
    id: 'au', emoji: '🇦🇺', name: 'Australien', lon: 133.7, lat: -25.2,
    taxHint: 'Starker Wohnungs- & Rohstoff-Logistik-Markt',
    cities: [
      { id: 'sydney', name: 'Sydney', priceMult: 1.38, rentMult: 1.34, hint: 'Pazifik-Metropole mit hohem Wertzuwachs' },
      { id: 'melbourne', name: 'Melbourne', priceMult: 1.15, rentMult: 1.2, hint: 'Lebenswerte Wachstumsstadt' }
    ]
  }
].map((c) => ({ ...c, ...gpsToMapPct(c.lon, c.lat) }));

export const WORLD_REGIONS = WORLD_COUNTRIES;

export const WORLD_PROP_TYPES = [
  {
    id: 'plot', emoji: '🌿', name: 'Freies Baugrundstück', basePrice: 90000, baseRent: 0, isPlot: true,
    initialStatus: 'unbuilt', statusLabel: '🌿 Unbebaut (bereit für Neubau)',
    benefit: '22 % günstigere Baukosten beim eigenen Neubau (MFH, Wolkenkratzer oder Rechenzentrum).',
    options: ['🏗️ Neubau errichten', '🏢 Firma ↔ Privat übertragen', '💶 Mit Wertzuwachs verkaufen']
  },
  {
    id: 'house', emoji: '🏡', name: 'Einfamilienhaus', basePrice: 320000, baseRent: 1950,
    initialStatus: 'vacant', statusLabel: '🚪 Aktuell leerstehend (direkt vermietbar)',
    benefit: 'Solide Einstiegs-Immobilie: sofort vermietbar oder durch Sanierung (+35 % Miete) aufwertbar.',
    options: ['🔑 Sofort vermieten', '🔧 Kernsanieren (+35 % Miete)', '💥 Abreißen & neu bebauen', '🏢 Übertragen']
  },
  {
    id: 'mfh', emoji: '🏢', name: 'Mehrfamilienhaus', basePrice: 1200000, baseRent: 8400,
    initialStatus: 'rented', statusLabel: '🔑 Voll vermietet (sofortiger Cashflow)',
    benefit: 'Stabile monatliche Mieteinnahmen ab Tag 1 + starker Wertzuwachs (+4,9 %/Jahr).',
    options: ['🔑 Läuft vermietet', '🔧 Sanieren (A+ Standard)', '💥 Abriss & Wolkenkratzer-Neubau', '🏢 Übertragen']
  },
  {
    id: 'office', emoji: '🏙️', name: 'Büro-Wolkenkratzer', basePrice: 18000000, baseRent: 142000,
    initialStatus: 'rented', statusLabel: '🔑 Vermietet an Konzern-Mieter',
    benefit: 'Hoher gewerblicher Cashflow & starkes Prestige-Landmark im Stadtzentrum.',
    options: ['🔑 Gewerbe-Mieteinnahmen', '🔧 ESG-Sanierung (+28 % Wert)', '💥 Abriss/Neubau', '🏢 Übertragen']
  },
  {
    id: 'logistics', emoji: '🚚', name: 'Globaler Logistik-Park', basePrice: 45000000, baseRent: 385000,
    initialStatus: 'rented', statusLabel: '🔑 Langfristig vermietet (10J-Vertrag)',
    benefit: 'Überdurchschnittliche Rendite durch boomenden Welthandel & E-Commerce.',
    options: ['🔑 Top-Cashflow', '🔧 PV & Automatisierung', '💥 Umbau/Abriss', '🏢 Übertragen']
  },
  {
    id: 'resort', emoji: '🏝️', name: 'Luxus-Hotel & Resort', basePrice: 120000000, baseRent: 1050000,
    initialStatus: 'vacant', statusLabel: '🚪 Leerstand (Wiedereröffnung nach Kauf)',
    benefit: 'Enormes Ertragspotenzial in Top-Reisezielen — nach Aktivierung & Sanierung eine Cash-Maschine.',
    options: ['🔑 Eröffnen & vermieten', '🔧 5-Sterne-Sanierung', '💥 Neubau', '🏢 Übertragen']
  },
  {
    id: 'datacenter', emoji: '⚡', name: 'Gigawatt-KI-Rechenzentrum', basePrice: 850000000, baseRent: 7800000,
    initialStatus: 'rented', statusLabel: '🔑 Voll ausgelastet (KI-Hyperscaler)',
    benefit: 'Maximale Rendite pro Objekt — das Rückgrat für dein Milliarden- & Billionen-Imperium.',
    options: ['🔑 Millionen-Miete/Mon.', '🔧 Flüssigkühlung-Upgrade', '🏢 Übertragen', '💶 Verkaufen']
  }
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
export function resolveCountryAndCity(countryId, cityId) {
  const legacyMap = { eu: 'de', na: 'us', me: 'ae', as: 'jp', sa: 'br', oc: 'au' };
  const cid = legacyMap[countryId] || countryId || 'de';
  const country = WORLD_COUNTRIES.find((c) => c.id === cid) || WORLD_COUNTRIES[0];
  const city = country.cities.find((ct) => ct.id === cityId) || country.cities[0];
  return { country, city };
}

export function buyWorldProperty(state, countryId, typeId, owner = 'company', cityId = null) {
  const ge = ensureGlobalEmpire(state);
  const { country, city } = resolveCountryAndCity(countryId, cityId);
  const typ = WORLD_PROP_TYPES.find((t) => t.id === typeId);
  if (!country || !city || !typ) return { ok: false, message: 'Land, Stadt oder Objekttyp unbekannt.' };
  const price = Math.round(typ.basePrice * city.priceMult);
  const wallet = owner === 'private' ? state.privateLife.savings : state.cash;
  if (wallet < price) return { ok: false, message: `Nicht genug Kapital (${owner === 'private' ? 'Privat' : 'Firma'}) — benötigt ${price.toLocaleString('de-DE')} €.` };

  if (owner === 'private') state.privateLife.savings -= price;
  else state.cash -= price;

  const prop = {
    uid: `wp_${++ge.propSeq}_${state.month}`,
    regionId: country.id,
    countryId: country.id,
    cityId: city.id,
    cityName: city.name,
    regionName: `${city.name}, ${country.name}`,
    regionEmoji: country.emoji,
    typeId: typ.id,
    emoji: typ.emoji,
    name: `${typ.name} · ${city.name}`,
    owner,
    value: price,
    monthlyRent: Math.round(typ.baseRent * city.rentMult),
    rented: typ.initialStatus === 'rented',
    renovated: false
  };
  ge.worldProps.unshift(prop);
  const stTxt = typ.isPlot ? 'Unbebautes Grundstück' : prop.rented ? 'Vermietet' : 'Leerstand (jetzt vermietbar)';
  return { ok: true, confetti: price >= 1000000, message: `${country.emoji} ${typ.emoji} ${prop.name} (${stTxt}) für ${price.toLocaleString('de-DE')} € gekauft!` };
}

export function manageWorldProperty(state, uid, action, buildTypeId = 'mfh') {
  const ge = ensureGlobalEmpire(state);
  const idx = ge.worldProps.findIndex((p) => p.uid === uid);
  if (idx < 0) return { ok: false, message: 'Immobilie nicht gefunden.' };
  const p = ge.worldProps[idx];
  const { country: reg, city: propCity } = resolveCountryAndCity(p.countryId || p.regionId, p.cityId);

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
    p.name = `Freies Baugrundstück (${propCity.name})`;
    p.monthlyRent = 0;
    p.rented = false;
    p.renovated = false;
    p.value = Math.round(90000 * propCity.priceMult);
    return { ok: true, message: `💥 Gebäude abgerissen! Das Grundstück ist jetzt frei für einen modernen Neubau.` };
  }

  if (action === 'rebuild') {
    if (p.typeId !== 'plot') return { ok: false, message: 'Bitte zuerst abreißen, bevor neu gebaut wird.' };
    const typ = WORLD_PROP_TYPES.find((t) => t.id === buildTypeId && !t.isPlot) || WORLD_PROP_TYPES[2];
    const buildCost = Math.round(typ.basePrice * propCity.priceMult * 0.78); // 22 % günstiger als Fertigkauf, weil Grundstück schon gehört!
    const wallet = p.owner === 'private' ? state.privateLife.savings : state.cash;
    if (wallet < buildCost) return { ok: false, message: `Neubau (${typ.name}) kostet ${buildCost.toLocaleString('de-DE')} €.` };
    if (p.owner === 'private') state.privateLife.savings -= buildCost; else state.cash -= buildCost;
    p.typeId = typ.id;
    p.emoji = typ.emoji;
    p.name = `${typ.name} Neubau (${propCity.name})`;
    p.value = Math.round(typ.basePrice * propCity.priceMult * 1.15);
    p.monthlyRent = Math.round(typ.baseRent * propCity.rentMult * 1.15);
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
